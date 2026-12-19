export type PriorityCode = 'P1' | 'P2' | 'P3';

export type QuestionKind =
  | 'previous_year'
  | 'original_practice'
  | 'original_advanced_practice';

export type AnswerStatus =
  | 'official_key_from_uploaded_paper'
  | 'author_generated_practice_key'
  | 'inferred_from_matching_key_recheck'
  | 'unverified_no_key';

export interface DatasetMetadata {
  title: string;
  updated: string;
  scope: string;
  official_2026_scope: string;
  '2027_status': string;
  eligibility_note: string;
  priority_method: string;
  answer_policy: string;
  repeat_method: string;
  ocr_note: string;
  sources: { title: string; url: string }[];
}

export interface DatasetSummary {
  historical_questions: number;
  original_practice_questions: number;
  all_questions: number;
  official_keyed: number;
  inferred_review: number;
  unverified_no_key: number;
  repeat_groups: number;
  repeat_occurrences: number;
  study_modules: number;
  study_topics: number;
  module_tests: number;
  reserved_test_questions: number;
}

export interface Paper {
  source_file: string;
  year_label: number;
  question_count: number;
  official_keyed_count: number;
  ocr_or_manual_review_count: number;
  question_ids: string[];
  year_note: string | null;
}

export interface Topic {
  id: string;
  title: string;
  historical_count: number;
  years: number[];
  recent_count: number;
  question_ids: string[];
  priority: PriorityCode;
  study_focus: string;
  year_counts: Record<string, number>;
  practice_ids: string[];
  review_ids: string[];
  repeat_group_ids: string[];
  practice_count: number;
}

export interface ModuleTestSpec {
  id: string;
  question_ids: string[];
  question_count: number;
  format: string;
}

export interface Module {
  id: string;
  title: string;
  topics: Topic[];
  historical_count: number;
  years: number[];
  recent_count: number;
  question_ids: string[];
  priority: PriorityCode;
  study_focus: string;
  review_ids: string[];
  module_test: ModuleTestSpec;
}

export interface Question {
  id: string;
  kind: QuestionKind;
  year: number | null;
  number: number | null;
  page: number | null;
  source_file: string | null;
  stem: string;
  options: string[];
  answer: 'A' | 'B' | 'C' | 'D' | null;
  answer_text: string | null;
  source_answer: string | null;
  inferred_answer?: 'A' | 'B' | 'C' | 'D' | null;
  answer_status: AnswerStatus;
  scorable: boolean;
  module_id: string;
  topic_id: string;
  classification_status: string;
  question_review_required: boolean;
  repeat_group: string | null;
  repeat_years: number[];
  explanation: string | null;
  quality?: string;
  source_year_label?: string | null;
  source_question_number?: number | null;
  source_year_note?: string | null;
}

export interface RepeatGroup {
  id: string;
  representative_id: string;
  stem: string;
  years: number[];
  question_ids: string[];
  match_type: string;
}

export interface Dataset {
  metadata: DatasetMetadata;
  summary: DatasetSummary;
  papers: Paper[];
  modules: Module[];
  questions: Question[];
  repeat_groups: RepeatGroup[];
}

export interface TopicStudyNote {
  topicId: string;
  definitions: { term: string; meaning: string }[];
  coreConcepts: string[];
  thanglishNote: string;
  scientificNames?: { name: string; common: string }[];
  formulas?: { name: string; formula: string; note?: string }[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  keyFacts: string[];
  pyqConcepts: string[];
  quickRevision: string[];
}

export interface TopicTestAttempt {
  topicId: string;
  date: string;
  total: number;
  correct: number;
  incorrect: number;
  accuracy: number;
}

export interface ModuleTestAttempt {
  moduleId: string;
  date: string;
  total: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  score: number;
  maxScore: number;
  accuracy: number;
  weakTopicIds: string[];
}

export interface MockExamConfig {
  questionCount: number;
  durationMinutes: number;
  marksCorrect: number;
  marksWrong: number;
}

export interface MockExamAttempt {
  id: string;
  title: string;
  mode: 'full_mock' | 'year_paper';
  yearLabel?: number;
  date: string;
  config: MockExamConfig;
  questionIds: string[];
  answers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  markedForReview: string[];
  totalScorable: number;
  unverifiedCount: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  score: number;
  maxScore: number;
  accuracy: number;
  moduleBreakdown: Record<
    string,
    { correct: number; incorrect: number; unattempted: number; total: number }
  >;
  weakTopicIds: string[];
  durationUsedSeconds: number;
}

export interface UserProgress {
  version: number;
  masteryTarget: number; // default 70
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  activeDates: string[];
  completedTopics: string[];
  lastVisitedTopicId: string | null;
  lastVisitedModuleId: string | null;
  bookmarkedQuestionIds: string[];
  incorrectQuestionIds: string[];
  practisedQuestionIds: string[];
  totalAttemptsCount: number;
  totalCorrectCount: number;
  topicTestHistory: Record<string, TopicTestAttempt[]>;
  moduleTestHistory: Record<string, ModuleTestAttempt[]>;
  mockExamHistory: MockExamAttempt[];
  mockConfig: MockExamConfig;
}
