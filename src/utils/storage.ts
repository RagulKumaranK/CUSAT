import type { MockExamConfig, UserProgress } from '../types';

const STORAGE_KEY = 'cusat_prep_2027_progress_v1';

export const DEFAULT_MOCK_CONFIG: MockExamConfig = {
  questionCount: 150,
  durationMinutes: 120,
  marksCorrect: 4,
  marksWrong: -1,
};

export function createInitialProgress(): UserProgress {
  return {
    version: 1,
    masteryTarget: 70,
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
