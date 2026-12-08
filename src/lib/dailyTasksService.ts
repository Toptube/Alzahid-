/**
 * Al-Zahid Daily Worship Tasks & Reminders Store (100% Offline)
 * -------------------------------------------------------------
 * - Persists user's daily tasks & optional HH:MM reminder times in localStorage
 * - Automatically resets completion checkmarks each new calendar day
 * - Tracks daily commitment streak
 */

export interface DailyWorshipTask {
  id: string;
  titleAr: string;
  titleEn: string;
  done: boolean;
  reminderTime?: string; // Optional "HH:MM" (24h format, e.g. "07:30")
  isDefault?: boolean;
}

export interface DailyTasksState {
  day: string;
  streak: number;
  lastCompletedDay: string | null;
  tasks: DailyWorshipTask[];
}

const TASKS_STORAGE_KEY = 'zahed_daily_tasks_v1';

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DEFAULT_DAILY_TASKS: DailyWorshipTask[] = [
  {
    id: 'task_prayers_5',
    titleAr: 'الصلوات الخمس في وقتها',
    titleEn: 'All five daily prayers on time',
    done: false,
    isDefault: true,
  },
  {
    id: 'task_quran_wird',
    titleAr: 'ورد القرآن الكريم اليومي (صفحة أو أكثر)',
    titleEn: 'Daily Quran reading portion',
    done: false,
    reminderTime: '08:00',
    isDefault: true,
  },
  {
    id: 'task_adhkar_morning',
    titleAr: 'أذكار الصباح',
    titleEn: 'Morning Adhkar',
    done: false,
    reminderTime: '06:30',
    isDefault: true,
  },
  {
    id: 'task_adhkar_evening',
    titleAr: 'أذكار المساء',
    titleEn: 'Evening Adhkar',
    done: false,
    reminderTime: '17:30',
    isDefault: true,
  },
  {
    id: 'task_duha_witr',
    titleAr: 'سنة الضحى أو ركعة الوتر قبل النوم',
    titleEn: 'Duha prayer or Witr before sleep',
    done: false,
    reminderTime: '21:30',
    isDefault: true,
  },
  {
    id: 'task_kindness',
    titleAr: 'صدقة أو برّ والدين أو كلمة طيبة',
    titleEn: 'Charity, kindness to parents, or good word',
    done: false,
    isDefault: true,
  },
];

export function loadDailyTasksState(): DailyTasksState {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DailyTasksState>;
      const existingTasks =
        Array.isArray(parsed.tasks) && parsed.tasks.length > 0
          ? parsed.tasks
          : DEFAULT_DAILY_TASKS;

      if (parsed.day === today) {
        return {
          day: today,
          streak: Number(parsed.streak || 0),
          lastCompletedDay: parsed.lastCompletedDay || null,
          tasks: existingTasks,
        };
      }

      // New day rollover: preserve custom tasks & reminder times, reset completion flags
      return {
        day: today,
        streak: Number(parsed.streak || 0),
        lastCompletedDay: parsed.lastCompletedDay || null,
        tasks: existingTasks.map((t) => ({ ...t, done: false })),
      };
    }
  } catch {
    // ignore
  }
  return {
    day: today,
    streak: 0,
    lastCompletedDay: null,
    tasks: DEFAULT_DAILY_TASKS,
  };
}

export function saveDailyTasksState(state: DailyTasksState): void {
  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(state));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:tasks-changed', { detail: state }));
    }
  } catch {
    // ignore
  }
}
