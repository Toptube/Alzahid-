import { spawn } from 'child_process';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';

const STREAM_USER_AGENT =
  'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

const ALLOWED_STREAM_HOSTS = new Set([
  'qurango.net',
  'backup.qurango.net',
  'stream.radiojar.com',
  'download.quranicaudio.com',
  'archive.org',
  'islamicbulletin.site',
  'cdn.jsdelivr.net',
  'raw.githubusercontent.com',
  'live.trtel.vip',
  'radio.xecod.com',
  'hisnmuslim.com',
  'www.hisnmuslim.com',
  'everyayah.com',
  'cdn.islamic.network',
]);

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h === '::1' ||
    h === '0.0.0.0' ||
    h.startsWith('127.') ||
    h.startsWith('10.') ||
    h.startsWith('192.168.') ||
    h.startsWith('169.254.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(h) ||
    h.endsWith('.local') ||
    h.endsWith('.internal')
  ) {
    return true;
  }
  return false;
}

function isAllowedStreamUrl(rawUrl: string): URL | null {
  try {
    if (!rawUrl || rawUrl.length > 1024) return null;
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    const host = parsed.hostname.toLowerCase();
    if (isPrivateOrLoopbackHost(host)) return null;
    for (const allowed of ALLOWED_STREAM_HOSTS) {
      if (host === allowed || host.endsWith(`.${allowed}`)) {
        return parsed;
      }
    }
    return null;
  } catch {
    return null;
  }
}

function isFiniteAudioFile(url: URL): boolean {
  const lower = url.pathname.toLowerCase();
  return lower.endsWith('.mp3') || lower.endsWith('.m4a') || lower.endsWith('.ogg');
}

async function fetchWithConnectTimeout(
  url: string,
  opts: RequestInit & { clientSignal: AbortSignal; connectTimeoutMs?: number }
): Promise<Response> {
  const { clientSignal, connectTimeoutMs = 12000, ...rest } = opts;
  const connectAc = new AbortController();
  const timer = setTimeout(() => connectAc.abort(), connectTimeoutMs);
  const onClientAbort = () => connectAc.abort();
  if (clientSignal.aborted) connectAc.abort();
  else clientSignal.addEventListener('abort', onClientAbort, { once: true });
  try {
    const response = await fetch(url, {
      ...rest,
      signal: connectAc.signal,
      redirect: 'follow',
    });
    clearTimeout(timer);
    if (response.url) {
      try {
        const finalUrl = new URL(response.url);
        if (
          (finalUrl.protocol !== 'https:' && finalUrl.protocol !== 'http:') ||
          isPrivateOrLoopbackHost(finalUrl.hostname)
        ) {
          await response.body?.cancel().catch(() => {});
          throw new Error('Blocked redirect destination');
        }
      } catch (e) {
        if (e instanceof Error && e.message === 'Blocked redirect destination') {
          throw e;
        }
      }
    }
    return response;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  } finally {
    clientSignal.removeEventListener('abort', onClientAbort);
  }
}

let transcribeQueue: Promise<unknown> = Promise.resolve();

function pcmFloat32ToWavBuffer(pcm: Float32Array, sampleRate = 16000): Buffer {
  const numSamples = pcm.length;
  const dataBytes = numSamples * 2;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); // PCM chunk size
  buf.writeUInt16LE(1, 20); // PCM format
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, pcm[i]));
    buf.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  return buf;
}

async function transcribeWavViaGeminiRest(
  wavBuf: Buffer,
  promptText: string
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 14000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ac.signal,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: promptText },
                {
                  inline_data: {
                    mime_type: 'audio/wav',
                    data: wavBuf.toString('base64'),
                  },
                },
              ],
            },
          ],
          generationConfig: { temperature: 0 },
        }),
      }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = json.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join(' ')
      .trim();
    return text || '';
  } catch {
    clearTimeout(timer);
    return null;
  }
}

function captureStreamPcm(
  streamUrl: string,
  offsetSec: number,
  durationSec = 5
): Promise<Float32Array> {
  return new Promise((resolve, reject) => {
    const args: string[] = ['-nostdin', '-loglevel', 'error'];
    if (offsetSec > 0) {
      args.push('-ss', String(Math.floor(offsetSec)));
    }
    args.push(
      '-i',
      streamUrl,
      '-t',
      String(durationSec),
      '-ar',
      '16000',
      '-ac',
      '1',
      '-f',
      'f32le',
      'pipe:1'
    );
    const ff = spawn('ffmpeg', args, { stdio: ['ignore', 'pipe', 'ignore'] });
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const maxBytes = 16000 * 4 * (durationSec + 2);
    const timer = setTimeout(() => {
      ff.kill('SIGKILL');
    }, 12000);
    ff.stdout.on('data', (chunk: Buffer) => {
      if (totalBytes < maxBytes) {
        chunks.push(chunk);
        totalBytes += chunk.length;
      }
    });
    ff.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    ff.on('close', () => {
      clearTimeout(timer);
      const buf = Buffer.concat(chunks);
      const usableLen = buf.length - (buf.length % 4);
      if (usableLen < 16000 * 4 * 0.5) {
        reject(new Error('Insufficient audio captured'));
        return;
      }
      const view = new Float32Array(
        buf.buffer,
        buf.byteOffset,
        usableLen / 4
      );
      resolve(new Float32Array(view));
    });
  });
}

function decodeBufferToPcm(audioBuffer: Buffer): Promise<Float32Array> {
  return new Promise((resolve, reject) => {
    const args = [
      '-loglevel',
      'error',
      '-i',
      'pipe:0',
      '-t',
      '20',
      '-ar',
      '16000',
      '-ac',
      '1',
      '-f',
      'f32le',
      'pipe:1',
    ];
    const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'pipe', 'ignore'] });
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const maxBytes = 16000 * 4 * 22;
    const timer = setTimeout(() => {
      ff.kill('SIGKILL');
    }, 12000);
    ff.stdout.on('data', (chunk: Buffer) => {
      if (totalBytes < maxBytes) {
        chunks.push(chunk);
        totalBytes += chunk.length;
      }
    });
    ff.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    ff.on('close', () => {
      clearTimeout(timer);
      const buf = Buffer.concat(chunks);
      const usableLen = buf.length - (buf.length % 4);
      if (usableLen < 16000 * 4 * 0.25) {
        reject(new Error('Insufficient voice recording'));
        return;
      }
      const view = new Float32Array(buf.buffer, buf.byteOffset, usableLen / 4);
      resolve(new Float32Array(view));
    });
    ff.stdin.on('error', () => {
      // ignore EPIPE if ffmpeg closes early
    });
    ff.stdin.end(audioBuffer);
  });
}

function cleanTranscript(raw: string): string {
  const text = raw.replace(/\s+/g, ' ').trim();
  if (!text) return '';
  const hallucinations = [
    'اشتركوا في القناة',
    'اشترك في القناة',
    'شكراً للمشاهدة',
    'شكرا للمشاهدة',
    'ترجمة نانسي',
    'سبحان الله وبحمده سبحان الله العظيم',
    'لا تنسوا الاشتراك',
    'الموسيقى',
  ];
  for (const h of hallucinations) {
    if (text === h || (text.length < 40 && text.includes(h))) {
      return '';
    }
  }
  return text;
}

async function readIcyMetadata(
  streamUrl: string
): Promise<{ title: string; next: string }> {
  const ac = new AbortController();
  const timeout = setTimeout(() => ac.abort(), 5000);
  try {
    const res = await fetch(streamUrl, {
      headers: {
        'Icy-MetaData': '1',
        'User-Agent': STREAM_USER_AGENT,
      },
      signal: ac.signal,
    });
    const metaintRaw = res.headers.get('icy-metaint');
    if (!metaintRaw || !res.body) {
      await res.body?.cancel().catch(() => {});
      clearTimeout(timeout);
      return { title: '', next: '' };
    }
    const metaint = parseInt(metaintRaw, 10);
    if (!Number.isFinite(metaint) || metaint <= 0 || metaint > 262144) {
      await res.body.cancel().catch(() => {});
      clearTimeout(timeout);
      return { title: '', next: '' };
    }
    const reader = res.body.getReader();
    let buf = Buffer.alloc(0);
    const needed = metaint + 1 + 4080;
    while (buf.length < needed) {
      const { value, done } = await reader.read();
      if (done || !value) break;
      buf = Buffer.concat([buf, Buffer.from(value)]);
    }
    await reader.cancel().catch(() => {});
    clearTimeout(timeout);
    if (buf.length <= metaint) return { title: '', next: '' };
    const metaLen = buf[metaint] * 16;
    if (metaLen <= 0) return { title: '', next: '' };
    const rawMeta = buf
      .subarray(metaint + 1, metaint + 1 + metaLen)
      .toString('utf8')
      .replace(/\0/g, '');
    const titleMatch = rawMeta.match(/StreamTitle='([^']*)'/);
    const nextMatch = rawMeta.match(/StreamNext='([^']*)'/);
    const clean = (s: string) =>
      s
        .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
        .replace(/^www\.alssunnah\.com\s*-\s*/i, '')
        .replace(/^-\s*$/, '')
        .trim();
    return {
      title: clean(titleMatch?.[1] || ''),
      next: clean(nextMatch?.[1] || ''),
    };
  } catch {
    clearTimeout(timeout);
    return { title: '', next: '' };
  }
}

interface RouteOgMeta {
  title: string;
  description: string;
  image: string;
}

const DEFAULT_OG: RouteOgMeta = {
  title: 'الزاهد | Al-Zahid — موسوعة المعرفة الإسلامية',
  description:
    'موسوعة إسلامية ومعرفية موثّقة بـ ٩ لغات: المصحف الشريف، الراديو الإسلامي المباشر، التفسير، السنة النبوية، حاسبة المواريث والزكاة، اليقين والبراهين، ومكتبة كبار العلماء.',
  image: '/og/home.jpg',
};

const ROUTE_OG_MAP: Record<string, RouteOgMeta> = {
  quran: {
    title: 'المصحف الشريف والقراءة والتدبّر | الزاهد',
    description:
      'اقرأ وتدبّر القرآن الكريم بالرسم العثماني مع الاستماع، التفسير الموثّق بـ ٩ لغات، فهرس السور الـ ١١٤، وخطة ختم القرآن الذكية.',
    image: '/og/mushaf.jpg',
  },
  radio: {
    title: 'الراديو الإسلامي المباشر | الزاهد',
    description:
      'بث حي لأكثر من ١٥٠ إذاعة إسلامية معتمدة من مصر والسعودية (القرآن الكريم، الحديث، الأذكار، الابتهالات) مع التسجيل الصوتي المباشر والتفريغ النصي الداخلي.',
    image: '/og/radio.jpg',
  },
  inheritance: {
    title: 'حاسبة المواريث الشرعية (علم الفرائض) | الزاهد',
    description:
      'احسب أنصبة الورثة الشرعية بدقة وفق القرآن الكريم والسنة مع بيان الفروض والتعصيب والحجب والعول والرد والمسألة العمرية.',
    image: '/og/inheritance.jpg',
  },
  zakah: {
    title: 'حاسبة الزكاة الشرعية حسب بلدك | الزاهد',
    description:
      'احسب زكاة المال والذهب والمدخرات وعروض التجارة فوراً وفق نصاب بلدك والجهة الإفتائية المعتمدة.',
    image: '/og/zakah.jpg',
  },
  tafsir: {
    title: 'التفسير وعلوم القرآن بـ ٩ لغات | الزاهد',
    description:
      'تفاسير موثّقة ومقارنة بين أمهات كتب التفسير وخواطر الشيخ الشعراوي مرتبطة بالآيات القرآنية.',
    image: '/og/mushaf.jpg',
  },
  hadith: {
    title: 'السنة النبوية وعلوم الحديث | الزاهد',
    description:
      'دواوين السنة المعتمدة وتخريج الأحاديث ودرجاتها الموثّقة وشروحها بـ ٩ لغات.',
    image: '/og/hadith.jpg',
  },
  fiqh: {
    title: 'الفقه الإسلامي وفقه السنّة والعبادات | الزاهد',
    description:
      'فقه السنّة الميسّر، دليل المسافر والمغترب، حاسبة الزكاة والمواريث، ومناسك الحج والعمرة.',
    image: '/og/inheritance.jpg',
  },
  yaqeen: {
    title: 'اليقين والبراهين وشهادات الإتمام | الزاهد',
    description:
      'حوار فكري وعقلي رصين، براهين الإيمان، ومسارات قراءة موجهة بشهادات إتمام رسمية من موسوعة الزاهد.',
    image: '/og/scholars.jpg',
  },
  library: {
    title: 'مكتبة كبار العلماء والموسوعات المعتمدة | الزاهد',
    description:
      'موسوعات كبار علماء الأزهر والأمة الموثّقة مع المقارنة المنهجية والبحث المباشر وبطاقات الاقتباس.',
    image: '/og/scholars.jpg',
  },
  scholar: {
    title: 'مكتبة كبار العلماء الأزهريين | الزاهد',
    description:
      'موسوعات ١٣ من كبار علماء الأزهر والأمة مع تتبّع القراءة والاقتباسات والمقارنة المنهجية.',
    image: '/og/scholars.jpg',
  },
  audio: {
    title: 'نوادر الحفلات والابتهالات والتواشيح | الزاهد',
    description:
      'أندر التسجيلات القرآنية والابتهالات والتواشيح لكبار قرّاء ومبتهلين مصر والعالم الإسلامي.',
    image: '/og/radio.jpg',
  },
  adhkar: {
    title: 'الأذكار ومواقيت الصلاة والقبلة | الزاهد',
    description:
      'أذكار الصباح والمساء وحصن المسلم ومواقيت الصلاة الدقيقة وبوصلة القبلة والتقويم الهجري.',
    image: '/og/adhkar.jpg',
  },
  aqidah: {
    title: 'العقيدة الإسلامية وأسماء الله الحسنى | الزاهد',
    description:
      'تعرّف على أسماء الله الحسنى ومعانيها وأصول العقيدة الإسلامية الصافية بأسلوب مطمئن وموثّق.',
    image: '/og/scholars.jpg',
  },
  seerah: {
    title: 'السيرة النبوية الشريفة | الزاهد',
    description:
      'الخط الزمني التفاعلي للسيرة النبوية والدروس المستفادة من هدي النبي ﷺ.',
    image: '/og/hadith.jpg',
  },
  buds: {
    title: 'براعم الزاهد — قصص وألعاب تربوية للأطفال | الزاهد',
    description:
      'مساحة آمنة وممتعة للأطفال تجمع قصص الأنبياء، الألعاب التعليمية الهادفة، والتربية الإيمانية.',
    image: '/og/buds.jpg',
  },
  studio: {
    title: 'ستوديو الزاهد — تصميم بطاقات الآيات والحكم | الزاهد',
    description:
      'صمّم وشارك بطاقات دعوية راقية للآيات والأحاديث والحكم بأعلى دقة بضغطة زر.',
    image: '/og/family.jpg',
  },
  memorization: {
    title: 'مدرّب الحفظ والتكرار والتسميع الصوتي | الزاهد',
    description:
      'اختبر حفظك للقرآن الكريم بالتسميع الصوتي المجاني وتقييم دقة الكلمات وأحكام التجويد مع إخفاء الكلمات والتكرار الذكي.',
    image: '/og/memorization.jpg',
  },
  companion: {
    title: 'رفيق الصباح والنوم — أذكار وسكينة ومؤقّت نوم ذكي | الزاهد',
    description:
      'تجميعة هادئة بضغطة واحدة لأذكار الصباح والنوم مع تلاوة سورة الملك ويس ومؤقّت إغلاق تلقائي للصوت.',
    image: '/og/adhkar.jpg',
  },
  'family-challenge': {
    title: 'تحدّي الأسرة الأسبوعي وشهادة التقدير | الزاهد',
    description:
      'حلقة أسبوعية دافئة تجمع الوالدين والأبناء في مسابقة معرفية وورد قرآني مشترك مع شهادة تقدير باسم الأسرة.',
    image: '/og/family.jpg',
  },
  'promo-cards': {
    title: 'بطاقات الدعاية الجاهزة للنشر — فيسبوك وواتساب | الزاهد',
    description:
      'ولّد بطاقات دعائية عالية الدقة مع نص منشور ورابط مباشر لأي قسم في منصة الزاهد بضغطة زر.',
    image: '/og/family.jpg',
  },
  'group-khatmah': {
    title: 'الختمة الجماعية للقرآن الكريم بالرابط | الزاهد',
    description:
      'أنشئ ختمة جماعية لأسرتك أو أصدقائك أو صدقة جارية وشارك الرابط على واتساب وفيسبوك ليحجز كل شخص جزءاً ويتابع الإنجاز لحظياً (٣٠ جزءاً).',
    image: '/og/memorization.jpg',
  },
  'my-library': {
    title: 'إنجازاتي وعاداتي وأورادي اليومية | الزاهد',
    description:
      'تابع عاداتك الإيمانية الخمس وحصادك الأسبوعي والشهري وختمتك ومراجعات حفظك من لوحة واحدة.',
    image: '/og/memorization.jpg',
  },
  community: {
    title: 'مجتمع الزاهد وحلقات الخير | الزاهد',
    description:
      'حلقات ختم القرآن والمنافسة في الخير والمساحة المجتمعية الملتزمة بضوابط الأدب الإسلامي.',
    image: '/og/family.jpg',
  },
  family: {
    title: 'موسوعة الأسرة والزواج والتربية السوية | الزاهد',
    description:
      'مبادئ السكينة الأسرية وبناء البيت المسلم وتربية الأبناء بالحكمة والرحمة.',
    image: '/og/family.jpg',
  },
  'human-relations': {
    title: 'موسوعة العلاقات الإنسانية | الزاهد',
    description:
      'فقه التعامل الإنساني والرحمة وصلة الرحم وحسن الجوار وفق الهدي النبوي.',
    image: '/og/family.jpg',
  },
  manhood: {
    title: 'موسوعة الرجولة وبناء الشخصية | الزاهد',
    description:
      'قيم الشهامة والمسؤولية والقوامة الحقيقية والقدوة الحسنة في الإسلام.',
    image: '/og/family.jpg',
  },
  woman: {
    title: 'موسوعة المرأة المسلمة وتكريمها | الزاهد',
    description:
      'مكانة المرأة المسلمة ودورها الحضاري والأسري والعلمي في الإسلام.',
    image: '/og/family.jpg',
  },
  youth: {
    title: 'موسوعة الشباب والوعي والهمة | الزاهد',
    description:
      'بناء الوعي والهوية والهمة العالية للشباب المسلم في العصر الحديث.',
    image: '/og/family.jpg',
  },
  ambassador: {
    title: 'موسوعة السفير — الدعوة بالحكمة والقدوة | الزاهد',
    description:
      'تمثيل قيم الإسلام السمحة بالخلق الحسن والحوار الراقي مع العالم.',
    image: '/og/scholars.jpg',
  },
};

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getOgMetaForPath(pathname: string): RouteOgMeta {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return DEFAULT_OG;
  const first = segments[0].toLowerCase();
  const second = segments[1]?.toLowerCase() || '';

  if (first === 'quran' && second === 'mushaf') {
    return {
      title: 'المصحف الشريف المرتل والمفسّر مباشرة | الزاهد',
      description:
        'افتح المصحف الشريف بالرسم العثماني مباشرة مع الاستماع لكبار القرّاء، التفسير الميسّر وخواطر الشعراوي، والتحميل أوفلاين مجاناً.',
      image: '/og/mushaf.jpg',
    };
  }
  if (first === 'quran' && second === 'khatmah') {
    return {
      title: 'خطة ختم القرآن الكريم الذكية | الزاهد',
      description:
        'نظّم وردك اليومي لختم القرآن الكريم بسهولة مع متابعة الأجزاء والصفحات والتنبيه اليومي.',
      image: '/og/memorization.jpg',
    };
  }
  if (first === 'quran' && second === 'thematic') {
    return {
      title: 'الشجرة الموضوعية للتدبّر القرآني | الزاهد',
      description:
        'تصفّح موضوعات القرآن الكريم مرتّبة في شجرة تدبّرية تفاعلية تنقلك للآيات وتفسيرها مباشرة.',
      image: '/og/mushaf.jpg',
    };
  }
  if (first === 'quran' && second === 'surah-index') {
    return {
      title: 'فهرس سور القرآن الكريم (١١٤ سورة) | الزاهد',
      description:
        'فهرس شامل لجميع سور القرآن الكريم الـ ١١٤ مع عدد الآيات والمكي والمدني والتشغيل الفوري.',
      image: '/og/mushaf.jpg',
    };
  }
  if (first === 'buds' && second === 'yalla-nalab') {
    return {
      title: 'يلا نلعب — ألعاب براعم الزاهد التربوية | الزاهد',
      description:
        'عالم ألعاب إسلامية هادف وآمن للأطفال بنظام مستويات ومراحل وأوسمة وشهادة بطل قابلة للطباعة.',
      image: '/og/buds.jpg',
    };
  }
  if (first === 'yaqeen' && second === 'tracks') {
    return {
      title: 'مسارات اليقين وشهادات الإتمام | الزاهد',
      description:
        'أكمل مسارات اليقين والبراهين الموجهة واحصل على شهادة إتمام رسمية عالية الدقة باسمك من موسوعة الزاهد.',
      image: '/og/scholars.jpg',
    };
  }
  if (first === 'library' && second === 'compare') {
    return {
      title: 'المقارنة المنهجية بين كبار العلماء | الزاهد',
      description:
        'قارن بين مناهج ومؤلفات كبار علماء الأزهر والأمة في العقيدة والفقه والتفسير والرد على الشبهات.',
      image: '/og/scholars.jpg',
    };
  }
  if (first === 'encyclopedia' && second) {
    return ROUTE_OG_MAP[second] || DEFAULT_OG;
  }
  return ROUTE_OG_MAP[first] || DEFAULT_OG;
}

function injectRouteSeoIntoHtml(
  html: string,
  req: express.Request
): string {
  const rawUrl = req.originalUrl || req.url || '/';
  const cleanPath = rawUrl.split('?')[0].split('#')[0] || '/';
  const meta = getOgMetaForPath(cleanPath);
  const proto =
    (typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim()
      : req.protocol) || 'https';
  const host =
    (typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host'].split(',')[0].trim()
      : req.get('host')) || 'localhost:3000';
  const safePath = cleanPath.replace(/[^a-zA-Z0-9/_-]/g, '');
  const cleanHost = host.toLowerCase().split(':')[0];
  const isPreviewHost =
    !cleanHost ||
    cleanHost === 'localhost' ||
    cleanHost === '127.0.0.1' ||
    cleanHost.startsWith('ais-dev-') ||
    cleanHost.startsWith('ais-pre-') ||
    cleanHost.endsWith('.run.app');
  const publicOrigin = isPreviewHost ? 'https://alzahed.ai.studio' : `${proto}://${host}`;
  const canonicalUrl = `${publicOrigin}${safePath || '/'}`;
  const ogImagePath = meta.image || '/og/home.jpg';
  const ogImageUrl = `${publicOrigin}${ogImagePath}`;
  const ogImageType = ogImagePath.endsWith('.png') ? 'image/png' : 'image/jpeg';

  const escTitle = escapeHtmlAttr(meta.title);
  const escDesc = escapeHtmlAttr(meta.description);
  const escUrl = escapeHtmlAttr(canonicalUrl);
  const escImg = escapeHtmlAttr(ogImageUrl);

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escImg}" />\n    <meta property="og:image:secure_url" content="${escImg}" />\n    <meta property="og:image:type" content="${ogImageType}" />\n    <meta property="og:locale" content="ar_EG" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escImg}" />`
  );

  // Inject og:url, exact 1200x630 dimensions, and canonical cleanly before </head>
  const extraMeta = `    <meta property="og:url" content="${escUrl}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <link rel="canonical" href="${escUrl}" />\n  </head>`;
  out = out.replace(/<\/head>/i, extraMeta);
  return out;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // 1. Live ICY Metadata Endpoint (currently playing Surah / program)
  app.get('/api/stream-meta', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const meta = await readIcyMetadata(parsed.toString());
    res.json(meta);
  });

  // 2. Allowlisted Audio Stream Proxy (for client-side live MP3 recording across CORS)
  app.get('/api/record-stream', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const ac = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) ac.abort();
    });
    try {
      const upstream = await fetchWithConnectTimeout(parsed.toString(), {
        clientSignal: ac.signal,
        headers: { 'User-Agent': STREAM_USER_AGENT },
      });
      if (!upstream.ok || !upstream.body) {
        res.status(502).end();
        return;
      }
      res.setHeader(
        'Content-Type',
        upstream.headers.get('content-type') || 'audio/mpeg'
      );
      res.setHeader('Cache-Control', 'no-store');
      res.flushHeaders?.();
      const nodeStream = Readable.fromWeb(
        upstream.body as unknown as import('stream/web').ReadableStream
      );
      res.on('close', () => {
        if (!res.writableFinished) nodeStream.destroy();
      });
      nodeStream.on('error', () => {
        if (!res.writableEnded) res.end();
      });
      nodeStream.pipe(res);
    } catch {
      if (!res.headersSent) res.status(502).end();
      else if (!res.writableEnded) res.end();
    }
  });

  // 3. Same-origin Stream Proxy for reliable playback (HTTPS iframe & mobile safe)
  app.get('/api/stream-proxy', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const ac = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) ac.abort();
    });
    const finiteFile = isFiniteAudioFile(parsed);
    const rangeHeader =
      finiteFile && typeof req.headers.range === 'string'
        ? req.headers.range
        : undefined;
    try {
      const buildHeaders = (withRange?: string): Record<string, string> => {
        const h: Record<string, string> = { 'User-Agent': STREAM_USER_AGENT };
        if (withRange) h.Range = withRange;
        return h;
      };
      let upstream = await fetchWithConnectTimeout(parsed.toString(), {
        clientSignal: ac.signal,
        headers: buildHeaders(rangeHeader),
      });
      if (rangeHeader && !upstream.ok && upstream.status !== 206) {
        await upstream.body?.cancel().catch(() => {});
        upstream = await fetchWithConnectTimeout(parsed.toString(), {
          clientSignal: ac.signal,
          headers: buildHeaders(undefined),
        });
      }
      if ((!upstream.ok && upstream.status !== 206) || !upstream.body) {
        res.status(502).end();
        return;
      }
      const contentType = upstream.headers.get('content-type') || 'audio/mpeg';
      if (contentType.toLowerCase().includes('text/html')) {
        await upstream.body.cancel().catch(() => {});
        res.status(502).end();
        return;
      }
      res.status(upstream.status);
      res.setHeader('Content-Type', contentType);
      if (finiteFile) {
        const acceptRanges = upstream.headers.get('accept-ranges');
        const contentRange = upstream.headers.get('content-range');
        const contentLength = upstream.headers.get('content-length');
        if (acceptRanges) res.setHeader('Accept-Ranges', acceptRanges);
        if (contentRange) res.setHeader('Content-Range', contentRange);
        if (contentLength) res.setHeader('Content-Length', contentLength);
      } else {
        res.setHeader('Accept-Ranges', 'none');
      }
      res.setHeader('Cache-Control', 'no-store');
      res.flushHeaders?.();
      const nodeStream = Readable.fromWeb(
        upstream.body as unknown as import('stream/web').ReadableStream
      );
      res.on('close', () => {
        if (!res.writableFinished) nodeStream.destroy();
      });
      nodeStream.on('error', () => {
        if (!res.writableEnded) res.end();
      });
      nodeStream.pipe(res);
    } catch {
      if (!res.headersSent) res.status(502).end();
      else if (!res.writableEnded) res.end();
    }
  });

  // 4. Internal Audio Stream Speech-to-Text (ZERO microphone — ffmpeg capture + lightweight REST/client ASR)
  app.get('/api/transcribe-stream', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const offsetRaw = Number(req.query.offset || 0);
    const offsetSec = Number.isFinite(offsetRaw) && offsetRaw > 0 ? offsetRaw : 0;
    try {
      const result = await new Promise<{
        text: string;
        silent?: boolean;
        useClientAsr?: boolean;
        wavBase64?: string;
      }>((resolve, reject) => {
        transcribeQueue = transcribeQueue
          .catch(() => {})
          .then(async () => {
            try {
              const audio = await captureStreamPcm(
                parsed.toString(),
                offsetSec,
                5
              );
              let sumSq = 0;
              for (let i = 0; i < audio.length; i++) {
                sumSq += audio[i] * audio[i];
              }
              const rms = Math.sqrt(sumSq / audio.length);
              if (rms < 0.004) {
                resolve({ text: '', silent: true });
                return;
              }
              const wavBuf = pcmFloat32ToWavBuffer(audio, 16000);
              const geminiText = await transcribeWavViaGeminiRest(
                wavBuf,
                'Transcribe this short Arabic Islamic radio/Quran audio verbatim in Arabic script only. Output nothing but the spoken Arabic words (or empty string if silent/music only).'
              );
              if (geminiText !== null) {
                resolve({ text: cleanTranscript(geminiText) });
                return;
              }
              resolve({
                text: '',
                useClientAsr: true,
                wavBase64: wavBuf.toString('base64'),
              });
            } catch (err) {
              reject(err);
            }
          });
      });
      res.json(result);
    } catch {
      res.status(502).json({ error: 'Unable to transcribe stream audio' });
    }
  });

  // 5. Quran Voice Recitation Check (Itqan engine — lightweight REST / client Whisper fallback)
  app.post(
    '/api/verify-recitation',
    express.raw({ type: ['audio/*', 'application/octet-stream'], limit: '4mb' }),
    async (req, res) => {
      const audioBuf = req.body;
      if (!Buffer.isBuffer(audioBuf) || audioBuf.length < 1000) {
        res.status(400).json({ error: 'Empty or invalid voice recording' });
        return;
      }
      try {
        const result = await new Promise<{
          ok: boolean;
          transcript: string;
          silent?: boolean;
          useClientAsr?: boolean;
        }>((resolve, reject) => {
          transcribeQueue = transcribeQueue
            .catch(() => {})
            .then(async () => {
              try {
                const pcm = await decodeBufferToPcm(audioBuf);
                let sumSq = 0;
                for (let i = 0; i < pcm.length; i++) {
                  sumSq += pcm[i] * pcm[i];
                }
                const rms = Math.sqrt(sumSq / pcm.length);
                if (rms < 0.003) {
                  resolve({ ok: true, transcript: '', silent: true });
                  return;
                }
                const wavBuf = pcmFloat32ToWavBuffer(pcm, 16000);
                const geminiText = await transcribeWavViaGeminiRest(
                  wavBuf,
                  'Transcribe this Arabic Quran recitation verbatim in Arabic script without commentary or translation. Return only the recited Arabic words.'
                );
                if (geminiText !== null) {
                  resolve({ ok: true, transcript: cleanTranscript(geminiText) });
                  return;
                }
                resolve({ ok: false, transcript: '', useClientAsr: true });
              } catch (err) {
                reject(err);
              }
            });
        });
        res.json(result);
      } catch {
        res.json({ ok: false, transcript: '', useClientAsr: true });
      }
    }
  );

  // Mount static dist in production (or automatically if vite dev server is not installed), else Vite dev middleware
  const distDir = path.resolve(process.cwd(), 'dist');
  const hasDist = fs.existsSync(path.join(distDir, 'index.html'));
  let serveStaticDist = process.env.NODE_ENV === 'production' && hasDist;

  if (!serveStaticDist) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'custom',
      });
      app.use(vite.middlewares);
      app.get('*', async (req, res, next) => {
        if (req.originalUrl.startsWith('/api/')) {
          next();
          return;
        }
        try {
          const rawHtml = fs.readFileSync(
            path.resolve(process.cwd(), 'index.html'),
            'utf-8'
          );
          const seoHtml = injectRouteSeoIntoHtml(rawHtml, req);
          const transformed = await vite.transformIndexHtml(req.originalUrl, seoHtml);
          res
            .status(200)
            .setHeader('Content-Type', 'text/html; charset=utf-8')
            .send(transformed);
        } catch (err) {
          vite.ssrFixStacktrace(err as Error);
          next(err);
        }
      });
    } catch {
      if (hasDist) {
        serveStaticDist = true;
      } else {
        throw new Error('Production dist/ directory is missing and Vite is not installed.');
      }
    }
  }

  if (serveStaticDist) {
    const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    app.use(express.static(distDir, { index: false, maxAge: '7d' }));
    app.get('*', (req, res) => {
      const html = injectRouteSeoIntoHtml(templateHtml, req);
      res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Al-Zahid server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
