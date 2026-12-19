import type { MockExamConfig, UserProgress } from '../types';
import { getLocalDateString } from '../data/dailyQuotes';

const STORAGE_KEY = 'cusat_prep_2027_progress_v1';

export const DEFAULT_MOCK_CONFIG: MockExamConfig = {
  questionCount: 150,
  durationMinutes: 120,
  marksCorrect: 4,
  marksWrong: -1,
};

export function createInitialProgress(): UserProgress {
  const today = getLocalDateString();
  return {
    version: 1,
    masteryTarget: 70,
    currentStreak: 1,
    longestStreak: 1,
    lastActiveDate: today,
    activeDates: [today],
    completedTopics: [],
    lastVisitedTopicId: null,
    lastVisitedModuleId: null,
    bookmarkedQuestionIds: [],
    incorrectQuestionIds: [],
    practisedQuestionIds: [],
    totalAttemptsCount: 0,
    totalCorrectCount: 0,
    topicTestHistory: {},
    moduleTestHistory: {},
    mockExamHistory: [],
    mockConfig: { ...DEFAULT_MOCK_CONFIG },
  };
}

export function updateDailyStreak(progress: UserProgress): UserProgress {
  const today = getLocalDateString();
  const existingDates = Array.isArray(progress.activeDates) ? progress.activeDates : [];
  const activeDates = existingDates.includes(today) ? existingDates : [...existingDates, today];

  if (progress.lastActiveDate === today) {
    if ((progress.currentStreak || 0) >= 1 && existingDates.includes(today)) return progress;
    return {
      ...progress,
      currentStreak: Math.max(1, progress.currentStreak || 0),
      longestStreak: Math.max(1, progress.longestStreak || 0),
      activeDates,
    };
  }

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getLocalDateString(yesterdayDate);

  const nextStreak =
    progress.lastActiveDate === yesterday ? (progress.currentStreak || 0) + 1 : 1;
  const nextLongest = Math.max(nextStreak, progress.longestStreak || 0);

  return {
    ...progress,
    currentStreak: nextStreak,
    longestStreak: nextLongest,
    lastActiveDate: today,
    activeDates,
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const base = createInitialProgress();
    return {
      ...base,
      ...parsed,
      mockConfig: {
        ...DEFAULT_MOCK_CONFIG,
        ...(parsed.mockConfig || {}),
      },
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      activeDates: Array.isArray(parsed.activeDates) ? parsed.activeDates : [],
      bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
        ? parsed.bookmarkedQuestionIds
        : [],
      incorrectQuestionIds: Array.isArray(parsed.incorrectQuestionIds)
        ? parsed.incorrectQuestionIds
        : [],
      practisedQuestionIds: Array.isArray(parsed.practisedQuestionIds)
        ? parsed.practisedQuestionIds
        : [],
      topicTestHistory: parsed.topicTestHistory || {},
      moduleTestHistory: parsed.moduleTestHistory || {},
      mockExamHistory: Array.isArray(parsed.mockExamHistory) ? parsed.mockExamHistory : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function validateImportedProgress(data: unknown): UserProgress | null {
  if (!data || typeof data !== 'object') return null;
  const obj = data as Partial<UserProgress>;
  if (typeof obj.version !== 'number') return null;
  const base = createInitialProgress();
  return {
    ...base,
    ...obj,
    mockConfig: {
      ...DEFAULT_MOCK_CONFIG,
      ...(obj.mockConfig || {}),
    },
    completedTopics: Array.isArray(obj.completedTopics) ? obj.completedTopics : [],
    bookmarkedQuestionIds: Array.isArray(obj.bookmarkedQuestionIds)
      ? obj.bookmarkedQuestionIds
      : [],
    incorrectQuestionIds: Array.isArray(obj.incorrectQuestionIds)
      ? obj.incorrectQuestionIds
      : [],
    practisedQuestionIds: Array.isArray(obj.practisedQuestionIds)
      ? obj.practisedQuestionIds
      : [],
    topicTestHistory: obj.topicTestHistory || {},
    moduleTestHistory: obj.moduleTestHistory || {},
    mockExamHistory: Array.isArray(obj.mockExamHistory) ? obj.mockExamHistory : [],
  };
}
