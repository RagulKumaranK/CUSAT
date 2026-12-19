import rawData from '../../data/CUSAT_608_2027_Software_Data.json';
import pdfQuestionsRaw from '../data/pdfPracticeQuestions.json';
import type {
  Dataset,
  Module,
  Paper,
  PriorityCode,
  Question,
  RepeatGroup,
  Topic,
} from '../types';

const baseDataset = rawData as unknown as Dataset;
const pdfQuestions = pdfQuestionsRaw as unknown as Question[];

// Merge PDF practice questions into dataset without mutating the base JSON file
const mergedModules: Module[] = baseDataset.modules.map((m) => ({
  ...m,
  question_ids: [...m.question_ids],
  topics: m.topics.map((t) => ({
    ...t,
    question_ids: [...t.question_ids],
    practice_ids: [...t.practice_ids],
  })),
}));

const modLookup = new Map(mergedModules.map((m) => [m.id, m]));
const topLookup = new Map<string, Topic>();
for (const m of mergedModules) {
  for (const t of m.topics) {
    topLookup.set(t.id, t);
  }
}

for (const pq of pdfQuestions) {
  const m = modLookup.get(pq.module_id);
  if (m && !m.question_ids.includes(pq.id)) {
    m.question_ids.push(pq.id);
  }
  const t = topLookup.get(pq.topic_id);
  if (t) {
    if (!t.question_ids.includes(pq.id)) t.question_ids.push(pq.id);
    if (!t.practice_ids.includes(pq.id)) t.practice_ids.push(pq.id);
    t.practice_count = t.practice_ids.length;
  }
}

export const dataset: Dataset = {
  ...baseDataset,
  modules: mergedModules,
  questions: [...baseDataset.questions, ...pdfQuestions],
  summary: {
    ...baseDataset.summary,
    original_practice_questions:
      baseDataset.summary.original_practice_questions + pdfQuestions.length,
    all_questions: baseDataset.summary.all_questions + pdfQuestions.length,
  },
};

export const questionMap = new Map<string, Question>(
  dataset.questions.map((q) => [q.id, q])
);

export const moduleMap = new Map<string, Module>(
  dataset.modules.map((m) => [m.id, m])
);

export const topicMap = new Map<string, { module: Module; topic: Topic }>();
for (const mod of dataset.modules) {
  for (const top of mod.topics) {
    topicMap.set(top.id, { module: mod, topic: top });
  }
}

export const repeatGroupMap = new Map<string, RepeatGroup>(
  dataset.repeat_groups.map((rg) => [rg.id, rg])
);

export const paperMap = new Map<number, Paper>(
  dataset.papers.map((p) => [p.year_label, p])
);

const PRIORITY_RANK: Record<PriorityCode, number> = {
  P1: 1,
  P2: 2,
  P3: 3,
};

export function priorityLabel(code: PriorityCode): 'High' | 'Medium' | 'Low' {
  if (code === 'P1') return 'High';
  if (code === 'P2') return 'Medium';
  return 'Low';
}

export function priorityBadgeClasses(code: PriorityCode): string {
  if (code === 'P1') return 'bg-rose-50 text-rose-700 border-rose-200';
  if (code === 'P2') return 'bg-amber-50 text-amber-700 border-amber-200';
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

export function getOrderedModules(): Module[] {
  return [...dataset.modules].sort(
    (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  );
}

export function getOrderedTopics(mod: Module): Topic[] {
  return [...mod.topics].sort(
    (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  );
}

export function getTopicScorableQuestions(topic: Topic): Question[] {
  const fromPractice = topic.practice_ids
    .map((id) => questionMap.get(id))
    .filter((q): q is Question => Boolean(q && q.scorable && q.answer));

  if (fromPractice.length > 0) return fromPractice;

  return topic.question_ids
    .map((id) => questionMap.get(id))
    .filter((q): q is Question => Boolean(q && q.scorable && q.answer));
}

export function getTopicPyqQuestions(topic: Topic): Question[] {
  return topic.question_ids
    .map((id) => questionMap.get(id))
    .filter((q): q is Question => Boolean(q && q.kind === 'previous_year'));
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function formatRepeatedYears(years: number[]): string | null {
  if (!years || years.length <= 1) return null;
  const sorted = [...new Set(years)].sort((a, b) => a - b);
  if (sorted.length <= 1) return null;
  if (sorted.length === 2) {
    return `Repeated in ${sorted[0]} and ${sorted[1]}`;
  }
  const head = sorted.slice(0, -1).join(', ');
  const tail = sorted[sorted.length - 1];
  return `Repeated in ${head} and ${tail}`;
}

export function getQuestionSourceBadge(q: Question): {
  label: string;
  tone: 'blue' | 'green' | 'amber' | 'slate';
} {
  if (q.answer_status === 'official_key_from_uploaded_paper') {
    return { label: 'Official Key', tone: 'green' };
  }
  if (q.id.startsWith('PDF-')) {
    return { label: 'Practice Bank', tone: 'blue' };
  }
  if (q.answer_status === 'author_generated_practice_key') {
    return { label: 'Original Practice', tone: 'blue' };
  }
  if (q.answer_status === 'inferred_from_matching_key_recheck') {
    return { label: 'Inferred (Verification Required)', tone: 'amber' };
  }
  return { label: 'Answer Verification Required', tone: 'slate' };
}

export function buildFullMockQuestionIds(count = 150): string[] {
  const scorablePool = dataset.questions.filter((q) => q.scorable && q.answer);
  const shuffled = shuffleArray(scorablePool);
  return shuffled.slice(0, Math.min(count, shuffled.length)).map((q) => q.id);
}

export function getYearLabelDisplay(year: number | null, note?: string | null): string {
  if (!year) return 'Practice Question';
  if (note) return `PYQ ${year} (Note: ${note})`;
  return `PYQ ${year}`;
}
