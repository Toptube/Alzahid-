import React, { useEffect, useRef, useState } from 'react';
import { Film, Gift, Mic, Pause, Play, Square, Trash2, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDigits } from '../../lib/arabicDigits';
import {
  deleteStoryVoiceNote,
  getStoryVoiceNote,
  isVoiceRecordingSupported,
  pickBestAudioMimeType,
  saveStoryVoiceNote,
  type StoredStoryVoiceNote,
} from '../../lib/storyVoiceRecorderService';
import { acquireSharedMicStream, muteSharedMicStream } from '../../lib/persistentMic';

interface StoryVoiceRecorderBarProps {
  storyId: string;
  storyTitle?: string;
  onOpenExportHub?: () => void;
}

const NARRATOR_PRESETS_AR = ['بصوت جدو', 'بصوت بابا', 'بصوت ماما', 'بصوت تيتة'];
const NARRATOR_PRESETS_EN = ["Grandpa's Voice", "Dad's Voice", "Mom's Voice", "Grandma's Voice"];

function formatSec(totalSec: number, isAr: boolean): string {
  const s = Math.max(0, Math.round(totalSec));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  const raw = `${mm}:${String(ss).padStart(2, '0')}`;
  return formatDigits(raw, isAr);
}

export const StoryVoiceRecorderBar: React.FC<StoryVoiceRecorderBarProps> = ({
  storyId,
  storyTitle,
  onOpenExportHub,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [savedNote, setSavedNote] = useState<StoredStoryVoiceNote | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [showStudio, setShowStudio] = useState(false);
  const [narratorLabel, setNarratorLabel] = useState(() =>
    isAr ? NARRATOR_PRESETS_AR[0] : NARRATOR_PRESETS_EN[0]
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [giftSavedNotice, setGiftSavedNotice] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const supported = isVoiceRecordingSupported();

  // Load saved recording whenever storyId changes
  useEffect(() => {
    let active = true;
    setIsPlaying(false);
    setErrorMsg(null);
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }

    (async () => {
      const note = await getStoryVoiceNote(storyId);
      if (!active) return;
      setSavedNote(note);
      setAudioUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return note ? URL.createObjectURL(note.blob) : null;
      });
    })();

    return () => {
      active = false;
    };
  }, [storyId]);

  // Cleanup object URL, active audio playback, & active recording on unmount or route change
  useEffect(() => {
    const onStopPageAudio = () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.currentTime = 0;
      }
      setIsPlaying(false);
    };
    window.addEventListener('zahed:stop-page-audio', onStopPageAudio);
    return () => {
      window.removeEventListener('zahed:stop-page-audio', onStopPageAudio);
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.currentTime = 0;
      }
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (streamRef.current) {
        muteSharedMicStream();
        streamRef.current = null;
      }
      setAudioUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, []);

  const startRecording = async () => {
    setErrorMsg(null);
    if (!supported) {
      setErrorMsg(
        isAr
          ? 'المتصفح الحالي لا يدعم التسجيل الصوتي.'
          : 'Voice recording is not supported in this browser.'
      );
      return;
    }
    try {
      if (audioElRef.current && isPlaying) {
        audioElRef.current.pause();
        setIsPlaying(false);
      }
      const stream = await acquireSharedMicStream();
      streamRef.current = stream;
      const mime = pickBestAudioMimeType();
      const recorder = mime
        ? new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 32000 })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        muteSharedMicStream();
        streamRef.current = null;

        const durationSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
        const finalMime = recorder.mimeType || mime || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: finalMime });
        if (blob.size < 200) return;

        const note: StoredStoryVoiceNote = {
          storyId,
          narratorLabel: narratorLabel.trim() || (isAr ? 'بصوت العائلة' : 'Family Voice'),
          mimeType: finalMime,
          durationSec,
          recordedAt: Date.now(),
          blob,
        };
        const ok = await saveStoryVoiceNote(note);
        if (ok) {
          setSavedNote(note);
          setAudioUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setShowStudio(false);
        }
      };

      mediaRecorderRef.current = recorder;
      startTimeRef.current = Date.now();
      setRecordSeconds(0);
      setIsRecording(true);
      recorder.start();

      timerRef.current = window.setInterval(() => {
        setRecordSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 500);
    } catch {
      setIsRecording(false);
      setErrorMsg(
        isAr
          ? 'يرجى السماح بصلاحية الميكروفون لتسجيل الحدوتة بصوتك.'
          : 'Please allow microphone access to record the story in your voice.'
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const togglePlay = () => {
    const el = audioElRef.current;
    if (!el || !audioUrl) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      void el.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      );
    }
  };

  const handleDelete = async () => {
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    await deleteStoryVoiceNote(storyId);
    setSavedNote(null);
    setAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  const handleShareVoiceGift = async () => {
    if (!savedNote) return;
    const mime = savedNote.mimeType || 'audio/webm';
    const ext = mime.includes('mp4') || mime.includes('aac')
      ? 'm4a'
      : mime.includes('ogg')
        ? 'ogg'
        : mime.includes('wav')
          ? 'wav'
          : 'webm';
    const fileName = `al-zahid-voice-gift-${storyId}.${ext}`;
    const file = new File([savedNote.blob], fileName, { type: mime });
    const giftTitle = storyTitle
      ? isAr
        ? `هدية صوتية (${savedNote.narratorLabel}) — ${storyTitle}`
        : `Voice Gift (${savedNote.narratorLabel}) — ${storyTitle}`
      : isAr
        ? `هدية صوتية من براعم الزاهد (${savedNote.narratorLabel})`
        : `Alzahed Buds Voice Gift (${savedNote.narratorLabel})`;

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title: giftTitle,
          text: isAr
            ? `حدوتة مسجلة ${savedNote.narratorLabel} من عالم الزاهد`
            : `Story recorded by ${savedNote.narratorLabel} on Alzahed`,
        });
        setGiftSavedNotice(true);
        window.setTimeout(() => setGiftSavedNotice(false), 2600);
        return;
      } catch {
        // Fall back to direct offline download
      }
    }

    const dlUrl = URL.createObjectURL(savedNote.blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);
    setGiftSavedNotice(true);
    window.setTimeout(() => setGiftSavedNotice(false), 2600);
  };

  const presets = isAr ? NARRATOR_PRESETS_AR : NARRATOR_PRESETS_EN;

  return (
    <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-3.5 py-2.5 space-y-2.5">
      {audioUrl && (
        <audio
          ref={audioElRef}
          src={audioUrl}
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        {savedNote && !isRecording ? (
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
            <button
              type="button"
              onClick={togglePlay}
              className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Play className="w-3.5 h-3.5 shrink-0 fill-current" />
              )}
              <span>
                {isAr
                  ? isPlaying
                    ? `إيقاف مؤقت (${savedNote.narratorLabel})`
                    : `اسمع الحدوتة ${savedNote.narratorLabel}`
                  : isPlaying
                    ? `Pause (${savedNote.narratorLabel})`
                    : `Listen (${savedNote.narratorLabel})`}
              </span>
            </button>
            <span className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums inline-flex items-center gap-1">
              <Volume2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
              {formatSec(savedNote.durationSec, isAr)}
            </span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
            <Mic className="w-4 h-4 text-[#2D5A27] dark:text-[var(--zahed-gold)] shrink-0" />
            <span>
              {isRecording
                ? isAr
                  ? `جاري التسجيل ${narratorLabel}... ${formatSec(recordSeconds, true)}`
                  : `Recording (${narratorLabel})... ${formatSec(recordSeconds, false)}`
                : isAr
                  ? 'سجّل الحدوتة بصوتك للطفل (تُحفظ على جهازك أوفلاين)'
                  : 'Record this story in your own voice (saved privately offline)'}
            </span>
          </div>
        )}

        <div className="flex items-center gap-1.5">
          {isRecording ? (
            <button
              type="button"
              onClick={stopRecording}
              className="min-h-[34px] px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer animate-pulse"
            >
              <Square className="w-3 h-3 fill-current shrink-0" />
              <span>{isAr ? 'إيقاف وحفظ' : 'Stop & Save'}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowStudio((v) => !v)}
                className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {savedNote
                    ? isAr
                      ? 'إعادة التسجيل'
                      : 'Re-record'
                    : isAr
                      ? 'سجّل بصوتك'
                      : 'Record Voice'}
                </span>
              </button>
              {savedNote && (
                <>
                  {onOpenExportHub && (
                    <button
                      type="button"
                      onClick={onOpenExportHub}
                      title={
                        isAr
                          ? 'تصدير الحدوتة كفيديو بصوتك مع الصور والكتابة أو كـ PDF'
                          : 'Export story as a video with your voice, illustrations, and text or as PDF'
                      }
                      className="min-h-[34px] px-3 py-1 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Film className="w-3.5 h-3.5 shrink-0" />
                      <span>{isAr ? 'فيديو بصوتك' : 'Video + Voice'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleShareVoiceGift}
                    title={
                      isAr
                        ? 'مشاركة أو حفظ التسجيل الصوتي كهدية أوفلاين للأولاد والأحفاد'
                        : 'Share or save this voice recording as an offline audio gift'
                    }
                    className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
                  >
                    <Gift className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {giftSavedNotice
                        ? isAr
                          ? 'تم حفظ الهدية ✓'
                          : 'Gift Saved ✓'
                        : isAr
                          ? 'إهداء صوتي'
                          : 'Voice Gift'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    aria-label={isAr ? 'حذف التسجيل الصوتي' : 'Delete voice recording'}
                    className="min-h-[34px] w-[34px] rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300 inline-flex items-center justify-center cursor-pointer hover:bg-rose-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {showStudio && !isRecording && (
        <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {presets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setNarratorLabel(preset)}
                className={`min-h-[30px] px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                  narratorLabel === preset
                    ? 'border-[#2D5A27] bg-[#2D5A27] text-white dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={startRecording}
            className="min-h-[34px] px-3.5 py-1 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'ابدأ التسجيل الآن' : 'Start Recording'}</span>
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-300">{errorMsg}</div>
      )}
    </div>
  );
};
