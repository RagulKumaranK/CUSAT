import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  Settings,
  SlidersHorizontal,
} from 'lucide-react';
import type { MockExamAttempt, MockExamConfig, UserProgress } from '../types';
import {
  buildFullMockQuestionIds,
  moduleMap,
  questionMap,
  topicMap,
} from '../utils/dataset';
import { QuestionCard } from './QuestionCard';

interface MockExamsViewProps {
  progress: UserProgress;
  onUpdateMockConfig: (config: MockExamConfig) => void;
  onSaveMockAttempt: (attempt: MockExamAttempt) => void;
  onRecordQuestionBatch: (results: { questionId: string; isCorrect: boolean }[]) => void;
  onToggleBookmark: (questionId: string) => void;
  onOpenTopic: (topicId: string) => void;
}

interface ActiveExamState {
  title: string;
  mode: 'full_mock' | 'year_paper';
  yearLabel?: number;
  questionIds: string[];
  config: MockExamConfig;
  answers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  markedForReview: string[];
  currentIndex: number;
  secondsLeft: number;
  totalSeconds: number;
}

function formatTimer(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  return `${pad(mins)}:${pad(secs)}`;
}

export const MockExamsView: React.FC<MockExamsViewProps> = ({
  progress,
  onUpdateMockConfig,
  onSaveMockAttempt,
  onRecordQuestionBatch,
  onToggleBookmark,
  onOpenTopic,
}) => {
  const [activeExam, setActiveExam] = useState<ActiveExamState | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<MockExamAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'marked'>('all');
  const [showConfig, setShowConfig] = useState(false);

  const activeExamRef = useRef(activeExam);
  activeExamRef.current = activeExam;

  const submitExam = (exam: ActiveExamState) => {
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    let totalScorable = 0;
    let unverifiedCount = 0;

    const moduleBreakdown: MockExamAttempt['moduleBreakdown'] = {};
    const topicWrongCounts: Record<string, number> = {};
    const batch: { questionId: string; isCorrect: boolean }[] = [];

    for (const qid of exam.questionIds) {
      const q = questionMap.get(qid);
      if (!q) continue;

      if (!q.scorable || !q.answer) {
        unverifiedCount++;
        continue;
      }

      totalScorable++;
      if (!moduleBreakdown[q.module_id]) {
        moduleBreakdown[q.module_id] = { correct: 0, incorrect: 0, unattempted: 0, total: 0 };
      }
      moduleBreakdown[q.module_id].total++;

      const sel = exam.answers[qid];
      if (!sel) {
        unattempted++;
        moduleBreakdown[q.module_id].unattempted++;
      } else if (sel === q.answer) {
        correct++;
        moduleBreakdown[q.module_id].correct++;
        batch.push({ questionId: qid, isCorrect: true });
      } else {
        incorrect++;
        moduleBreakdown[q.module_id].incorrect++;
        topicWrongCounts[q.topic_id] = (topicWrongCounts[q.topic_id] || 0) + 1;
        batch.push({ questionId: qid, isCorrect: false });
      }
    }

    const score =
      correct * exam.config.marksCorrect + incorrect * exam.config.marksWrong;
    const maxScore = totalScorable * exam.config.marksCorrect;
    const accuracy = totalScorable > 0 ? Math.round((correct / totalScorable) * 100) : 0;

    const weakTopicIds = Object.entries(topicWrongCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tid]) => tid);

    const attempt: MockExamAttempt = {
      id: `MOCK-${Date.now()}`,
      title: exam.title,
      mode: exam.mode,
      yearLabel: exam.yearLabel,
      date: new Date().toISOString(),
      config: exam.config,
      questionIds: exam.questionIds,
      answers: exam.answers,
      markedForReview: exam.markedForReview,
      totalScorable,
      unverifiedCount,
      correct,
      incorrect,
      unattempted,
      score,
      maxScore,
      accuracy,
      moduleBreakdown,
      weakTopicIds,
      durationUsedSeconds: exam.totalSeconds - exam.secondsLeft,
    };

    if (batch.length > 0) onRecordQuestionBatch(batch);
    onSaveMockAttempt(attempt);
    setActiveExam(null);
    setReviewAttempt(attempt);
    setReviewFilter('all');
  };

  // Countdown timer with automatic submission on 0
  useEffect(() => {
    if (!activeExam) return;
    const id = window.setInterval(() => {
      const curr = activeExamRef.current;
      if (!curr) return;
      if (curr.secondsLeft <= 1) {
        window.clearInterval(id);
        submitExam({ ...curr, secondsLeft: 0 });
      } else {
        setActiveExam((prev) => (prev ? { ...prev, secondsLeft: prev.secondsLeft - 1 } : null));
      }
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(activeExam)]);

  const startCommonMock = (questionCount: number, durationMinutes: number, label: string) => {
    const cfg = progress.mockConfig;
    const qids = buildFullMockQuestionIds(questionCount);
    const totalSeconds = durationMinutes * 60;
    setActiveExam({
      title: `${label} (${qids.length} Questions)`,
      mode: 'full_mock',
      questionIds: qids,
      config: { ...cfg, questionCount: qids.length, durationMinutes },
      answers: {},
      markedForReview: [],
      currentIndex: 0,
      secondsLeft: totalSeconds,
      totalSeconds,
    });
  };

  // 1. ACTIVE EXAM INTERFACE (No answers shown!)
  if (activeExam) {
    const currentQid = activeExam.questionIds[activeExam.currentIndex];
    const currentQ = questionMap.get(currentQid);
    const isMarked = activeExam.markedForReview.includes(currentQid);
    const answeredCount = Object.keys(activeExam.answers).length;
    const letters: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

    const toggleMarkReview = () => {
      setActiveExam((prev) => {
        if (!prev) return null;
        const exists = prev.markedForReview.includes(currentQid);
        return {
          ...prev,
          markedForReview: exists
            ? prev.markedForReview.filter((id) => id !== currentQid)
            : [...prev.markedForReview, currentQid],
        };
      });
    };

    const selectAnswer = (opt: 'A' | 'B' | 'C' | 'D') => {
      setActiveExam((prev) =>
        prev ? { ...prev, answers: { ...prev.answers, [currentQid]: opt } } : null
      );
    };

    const clearAnswer = () => {
      setActiveExam((prev) => {
        if (!prev) return null;
        const next = { ...prev.answers };
        delete next[currentQid];
        return { ...prev, answers: next };
      });
    };

    return (
      <div className="space-y-4">
        {/* Sticky Exam Header with Countdown Timer */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase text-blue-700">{activeExam.title}</p>
            <p className="text-sm text-slate-600">
              Question {activeExam.currentIndex + 1} of {activeExam.questionIds.length} • Answered:{' '}
              {answeredCount}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono font-bold text-base border ${
                activeExam.secondsLeft < 300
                  ? 'bg-rose-50 text-rose-700 border-rose-300'
                  : 'bg-blue-50 text-blue-800 border-blue-200'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(activeExam.secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    `Submit exam now? You answered ${answeredCount} of ${activeExam.questionIds.length} questions.`
                  )
                ) {
                  submitExam(activeExam);
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-xl text-sm"
            >
              Submit Exam
            </button>
          </div>
        </div>

        {/* Question Card (Strictly no answers revealed during exam) */}
        {currentQ && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-sm font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">
                Question {activeExam.currentIndex + 1}
              </span>

              <button
                type="button"
                onClick={toggleMarkReview}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold border ${
                  isMarked
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className={`w-4 h-4 ${isMarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                <span>{isMarked ? 'Marked for Review' : 'Mark for Review'}</span>
              </button>
            </div>

            {!currentQ.scorable && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 mb-3">
                Note: This older paper question has no official key and will be excluded from
                automatic scoring.
              </p>
            )}

            <h3 className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed mb-4">
              {currentQ.stem}
            </h3>

            <div className="space-y-2.5">
              {currentQ.options.map((optText, idx) => {
                const letter = letters[idx];
                const isSelected = activeExam.answers[currentQid] === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => selectAnswer(letter)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 flex items-start gap-3 min-h-[52px] transition-colors ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-blue-950 font-medium'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-base leading-snug">{optText}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={clearAnswer}
                disabled={!activeExam.answers[currentQid]}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                Clear Response
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={activeExam.currentIndex === 0}
                  onClick={() =>
                    setActiveExam((p) =>
                      p ? { ...p, currentIndex: Math.max(0, p.currentIndex - 1) } : null
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold disabled:opacity-40"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={activeExam.currentIndex === activeExam.questionIds.length - 1}
                  onClick={() =>
                    setActiveExam((p) =>
                      p
                        ? {
                            ...p,
                            currentIndex: Math.min(p.questionIds.length - 1, p.currentIndex + 1),
                          }
                        : null
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold disabled:opacity-40"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Question Navigation Palette */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="text-sm font-bold text-slate-900">Question Palette</h4>
            <div className="flex flex-wrap gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Answered
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Marked
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-slate-200 inline-block" /> Unanswered
              </span>
            </div>
          </div>

          <div className="grid grid-cols-10 sm:grid-cols-15 gap-1.5 max-h-56 overflow-y-auto p-1">
            {activeExam.questionIds.map((qid, idx) => {
              const isAns = Boolean(activeExam.answers[qid]);
              const isRev = activeExam.markedForReview.includes(qid);
              const isCurr = idx === activeExam.currentIndex;

              let cls = 'bg-slate-100 text-slate-700 border-slate-200';
              if (isRev) cls = 'bg-amber-100 text-amber-900 border-amber-400';
              else if (isAns) cls = 'bg-emerald-100 text-emerald-900 border-emerald-400';
              if (isCurr) cls = 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-300';

              return (
                <button
                  key={qid}
                  type="button"
                  onClick={() => setActiveExam((p) => (p ? { ...p, currentIndex: idx } : null))}
                  className={`h-8 rounded-lg text-xs font-bold border ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 2. POST-EXAM RESULTS & REVIEW
  if (reviewAttempt) {
    const filteredIds = reviewAttempt.questionIds.filter((qid) => {
      const q = questionMap.get(qid);
      if (!q) return false;
      if (reviewFilter === 'incorrect') {
        const sel = reviewAttempt.answers[qid];
        return q.scorable && q.answer && sel && sel !== q.answer;
      }
      if (reviewFilter === 'marked') {
        return reviewAttempt.markedForReview.includes(qid);
      }
      return true;
    });

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setReviewAttempt(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Mock Exams</span>
        </button>

        <section className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <h1 className="text-2xl font-bold text-slate-900">{reviewAttempt.title} — Report</h1>
          </div>
          <p className="text-xs text-slate-600">
            Marking: +{reviewAttempt.config.marksCorrect} / {reviewAttempt.config.marksWrong}{' '}
            (Provisional pattern) • Scorable questions: {reviewAttempt.totalScorable}
            {reviewAttempt.unverifiedCount > 0
              ? ` • Excluded unverified: ${reviewAttempt.unverifiedCount}`
              : ''}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-5">
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Final Score</p>
              <p className="text-2xl font-bold text-slate-900">
                {reviewAttempt.score} / {reviewAttempt.maxScore}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Accuracy</p>
              <p className="text-2xl font-bold text-blue-600">{reviewAttempt.accuracy}%</p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Correct</p>
              <p className="text-2xl font-bold text-emerald-600">{reviewAttempt.correct}</p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Incorrect</p>
              <p className="text-2xl font-bold text-rose-600">{reviewAttempt.incorrect}</p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Unattempted</p>
              <p className="text-2xl font-bold text-slate-600">{reviewAttempt.unattempted}</p>
            </div>
          </div>

          {/* Module-wise performance */}
          <div className="mt-5 bg-white rounded-xl p-4 border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Module-wise Performance</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-700">
                    <th className="p-2.5 border border-slate-200">Module</th>
                    <th className="p-2.5 border border-slate-200">Correct</th>
                    <th className="p-2.5 border border-slate-200">Wrong</th>
                    <th className="p-2.5 border border-slate-200">Skipped</th>
                    <th className="p-2.5 border border-slate-200">Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(reviewAttempt.moduleBreakdown).map(([mid, st]) => {
                    const mod = moduleMap.get(mid);
                    const acc = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                    return (
                      <tr key={mid}>
                        <td className="p-2.5 border border-slate-200 font-medium">
                          {mid} — {mod?.title}
                        </td>
                        <td className="p-2.5 border border-slate-200 text-emerald-700 font-semibold">
                          {st.correct}
                        </td>
                        <td className="p-2.5 border border-slate-200 text-rose-700 font-semibold">
                          {st.incorrect}
                        </td>
                        <td className="p-2.5 border border-slate-200 text-slate-600">
                          {st.unattempted}
                        </td>
                        <td className="p-2.5 border border-slate-200 font-bold">{acc}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recommended topics to revise */}
          {reviewAttempt.weakTopicIds.length > 0 && (
            <div className="mt-4 bg-white rounded-xl p-4 border border-amber-200">
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                Recommended Topics to Revise
              </h3>
              <div className="flex flex-wrap gap-2">
                {reviewAttempt.weakTopicIds.map((tid) => {
                  const info = topicMap.get(tid);
                  if (!info) return null;
                  return (
                    <button
                      key={tid}
                      type="button"
                      onClick={() => onOpenTopic(tid)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 capitalize"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{info.topic.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Answer Review Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-slate-700">Review Questions:</span>
          {(
            [
              { id: 'all', label: `All (${reviewAttempt.questionIds.length})` },
              { id: 'incorrect', label: `Incorrect (${reviewAttempt.incorrect})` },
              { id: 'marked', label: `Marked (${reviewAttempt.markedForReview.length})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setReviewFilter(f.id)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold border ${
                reviewFilter === f.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredIds.map((qid, i) => {
            const q = questionMap.get(qid);
            if (!q) return null;
            return (
              <QuestionCard
                key={qid}
                question={q}
                questionNumberLabel={`Q.${i + 1}`}
                selectedOption={reviewAttempt.answers[qid] || null}
                showFeedback={true}
                isBookmarked={progress.bookmarkedQuestionIds.includes(qid)}
                onToggleBookmark={() => onToggleBookmark(qid)}
              />
            );
          })}
        </div>
      </div>
    );
  }

  // 3. MOCK EXAMS HUB
  const cfg = progress.mockConfig;

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-950">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Provisional 2027 Exam Pattern</p>
          <p className="text-xs sm:text-sm text-amber-900 mt-0.5">
            150 questions, {cfg.durationMinutes} minutes, +{cfg.marksCorrect} / {cfg.marksWrong}{' '}
            marking is provisional based on prior CUSAT CAT baseline until the official CUSAT 2027
            prospectus confirms it.
          </p>
        </div>
      </div>

      {/* Full-Length Common Mock Card */}
      <section className="bg-[#F6FAFD] border border-[#D4E3EF] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#132238]">Common Full-Length Mock Exam</h1>
            <p className="text-sm text-[#4A5D73] mt-1">
              {cfg.questionCount} mixed questions across all 13 modules • {cfg.durationMinutes}{' '}
              mins • +{cfg.marksCorrect} / {cfg.marksWrong} marking
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowConfig((v) => !v)}
              className="inline-flex items-center gap-2 bg-white border border-[#CBE0EF] text-[#132238] font-semibold px-4 py-3 rounded-xl hover:bg-[#F4F8FB]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Settings</span>
            </button>

            <button
              type="button"
              onClick={() =>
                startCommonMock(cfg.questionCount, cfg.durationMinutes, 'Common Full Mock')
              }
              className="inline-flex items-center gap-2 bg-[#1D5B8C] hover:bg-[#174A73] text-white font-semibold px-6 py-3 rounded-xl border-b-2 border-[#113857]"
            >
              <Play className="w-4 h-4" />
              <span>Start Full Mock</span>
            </button>
          </div>
        </div>

        {showConfig && (
          <div className="mt-5 pt-4 border-t border-[#DCE8F2] grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="text-xs font-bold text-[#314559]">Duration (Minutes)</span>
              <input
                type="number"
                min={15}
                max={240}
                value={cfg.durationMinutes}
                onChange={(e) =>
                  onUpdateMockConfig({
                    ...cfg,
                    durationMinutes: Math.max(15, Number(e.target.value) || 120),
                  })
                }
                className="mt-1 w-full rounded-xl border border-[#CBD6E2] bg-white px-3 py-2 text-base"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-[#314559]">Marks for Correct</span>
              <input
                type="number"
                min={1}
                max={10}
                value={cfg.marksCorrect}
                onChange={(e) =>
                  onUpdateMockConfig({
                    ...cfg,
                    marksCorrect: Math.max(1, Number(e.target.value) || 4),
                  })
                }
                className="mt-1 w-full rounded-xl border border-[#CBD6E2] bg-white px-3 py-2 text-base"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-[#314559]">
                Negative Marking (e.g. -1 or 0)
              </span>
              <input
                type="number"
                min={-5}
                max={0}
                value={cfg.marksWrong}
                onChange={(e) =>
                  onUpdateMockConfig({
                    ...cfg,
                    marksWrong: Math.min(0, Number(e.target.value) || 0),
                  })
                }
                className="mt-1 w-full rounded-xl border border-[#CBD6E2] bg-white px-3 py-2 text-base"
              />
            </label>
          </div>
        )}
      </section>

      {/* Additional Common Mock Formats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-[#DCE4EC] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#132238]">Quick Common Mock (50 Qs)</h2>
            <p className="text-sm text-[#4A5D73] mt-1">
              50 mixed questions across all 13 modules • 45 mins • Great for daily timed practice.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startCommonMock(50, 45, 'Quick Common Mock')}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F4F8FB] text-[#1D5B8C] border border-[#CBE0EF] hover:bg-[#E8F1F8] font-semibold text-sm"
          >
            <Play className="w-4 h-4" />
            <span>Start 50-Question Mock</span>
          </button>
        </div>

        <div className="bg-white border border-[#DCE4EC] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#132238]">Half-Length Common Mock (75 Qs)</h2>
            <p className="text-sm text-[#4A5D73] mt-1">
              75 mixed questions across all 13 modules • 60 mins • Balanced mid-length timed test.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startCommonMock(75, 60, 'Half-Length Common Mock')}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#EEFBF3] text-[#14643F] border border-[#BDE5CC] hover:bg-[#E1F7EA] font-semibold text-sm"
          >
            <Play className="w-4 h-4" />
            <span>Start 75-Question Mock</span>
          </button>
        </div>
      </section>

      {/* Completed Mock History */}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
          <Settings className="w-5 h-5 text-emerald-600" />
          <span>Completed Mock Examinations ({progress.mockExamHistory.length})</span>
        </h2>

        {progress.mockExamHistory.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center text-slate-600 text-sm">
            No mock examinations completed yet. Start a Common Mock above to test your preparation!
          </div>
        ) : (
          <div className="space-y-2.5">
            {[...progress.mockExamHistory].reverse().map((attempt) => (
              <div
                key={attempt.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <h3 className="font-bold text-slate-900">{attempt.title}</h3>
                  <p className="text-sm text-slate-600">
                    Score: <strong>{attempt.score}</strong> / {attempt.maxScore} • Accuracy:{' '}
                    <strong className="text-emerald-700">{attempt.accuracy}%</strong> •{' '}
                    {new Date(attempt.date).toLocaleDateString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setReviewAttempt(attempt);
                    setReviewFilter('all');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shrink-0"
                >
                  Review Answers
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
