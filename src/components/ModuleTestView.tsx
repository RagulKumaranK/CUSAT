import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import type { Module, ModuleTestAttempt, Question, UserProgress } from '../types';
import { questionMap, shuffleArray, topicMap } from '../utils/dataset';
import { QuestionCard } from './QuestionCard';

interface ModuleTestViewProps {
  module: Module;
  progress: UserProgress;
  onBackToModule: () => void;
  onOpenTopic: (topicId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onSaveModuleTestAttempt: (attempt: ModuleTestAttempt) => void;
  onRecordQuestionBatch: (results: { questionId: string; isCorrect: boolean }[]) => void;
}

export const ModuleTestView: React.FC<ModuleTestViewProps> = ({
  module,
  progress,
  onBackToModule,
  onOpenTopic,
  onToggleBookmark,
  onSaveModuleTestAttempt,
  onRecordQuestionBatch,
}) => {
  const [attemptSeed, setAttemptSeed] = useState(0);
  const questions = useMemo(() => {
    const list = module.module_test.question_ids
      .map((id) => questionMap.get(id))
      .filter((q): q is Question => Boolean(q && q.scorable && q.answer));
    return shuffleArray(list);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module.id, attemptSeed]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const pastAttempts = progress.moduleTestHistory[module.id] || [];
  const highestScore =
    pastAttempts.length > 0 ? Math.max(...pastAttempts.map((a) => a.accuracy)) : null;

  const handleSubmit = () => {
    let correct = 0;
    let incorrect = 0;
    const topicStats: Record<string, { correct: number; total: number }> = {};
    const batch: { questionId: string; isCorrect: boolean }[] = [];

    for (const q of questions) {
      if (!topicStats[q.topic_id]) topicStats[q.topic_id] = { correct: 0, total: 0 };
      topicStats[q.topic_id].total++;

      const sel = answers[q.id];
      if (sel) {
        const isCorrect = sel === q.answer;
        batch.push({ questionId: q.id, isCorrect });
        if (isCorrect) {
          correct++;
          topicStats[q.topic_id].correct++;
        } else {
          incorrect++;
        }
      }
    }

    const unattempted = questions.length - correct - incorrect;
    const score = correct * 4 - incorrect * 1;
    const maxScore = questions.length * 4;
    const accuracy = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;

    const weakTopicIds = Object.entries(topicStats)
      .filter(([, st]) => st.correct / st.total < progress.masteryTarget / 100)
      .map(([tid]) => tid);

    onRecordQuestionBatch(batch);
    onSaveModuleTestAttempt({
      moduleId: module.id,
      date: new Date().toISOString(),
      total: questions.length,
      correct,
      incorrect,
      unattempted,
      score,
      maxScore,
      accuracy,
      weakTopicIds,
      });
    setSubmitted(true);
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    setAttemptSeed((s) => s + 1);
  };

  if (submitted) {
    const latest = pastAttempts[pastAttempts.length - 1];
    const correct = latest?.correct ?? 0;
    const incorrect = latest?.incorrect ?? 0;
    const unattempted = latest?.unattempted ?? 0;
    const score = latest?.score ?? 0;
    const maxScore = latest?.maxScore ?? questions.length * 4;
    const accuracy = latest?.accuracy ?? 0;
    const weakTopicIds = latest?.weakTopicIds ?? [];

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={onBackToModule}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {module.title}</span>
        </button>

        <section className="bg-blue-50/70 border border-blue-200 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h1 className="text-2xl font-bold text-slate-900">
              {module.id} Module Test Results
            </h1>
            {highestScore !== null && (
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                <Trophy className="w-4 h-4" />
                Best Accuracy: {highestScore}%
              </span>
            )}
          </div>
          <p className="text-xs text-slate-600">
            Provisional +4 / -1 marking scheme (2026 baseline). Previous attempts saved:{' '}
            {pastAttempts.length}.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Score (+4/-1)</p>
              <p className="text-2xl font-bold text-slate-900">
                {score} / {maxScore}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Accuracy</p>
              <p className="text-2xl font-bold text-blue-600">{accuracy}%</p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Correct / Wrong</p>
              <p className="text-xl font-bold text-slate-900">
                <span className="text-emerald-600">{correct}</span> /{' '}
                <span className="text-rose-600">{incorrect}</span>
              </p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500">Unattempted</p>
              <p className="text-2xl font-bold text-slate-600">{unattempted}</p>
            </div>
          </div>

          {weakTopicIds.length > 0 && (
            <div className="mt-5 bg-white rounded-xl p-4 border border-amber-200">
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                Weak Topics — Recommended Study Materials
              </h3>
              <div className="flex flex-wrap gap-2">
                {weakTopicIds.map((tid) => {
                  const info = topicMap.get(tid);
                  if (!info) return null;
                  return (
                    <button
                      key={tid}
                      type="button"
                      onClick={() => onOpenTopic(tid)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold px-3.5 py-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 capitalize"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Revise: {info.topic.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Module Test (Shuffled)</span>
            </button>
          </div>
        </section>

        {/* Full Answer Review */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Answer Review & Explanations</h2>
          {questions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              questionNumberLabel={`Q.${idx + 1} of ${questions.length}`}
              selectedOption={answers[q.id] || null}
              showFeedback={true}
              isBookmarked={progress.bookmarkedQuestionIds.includes(q.id)}
              onToggleBookmark={() => onToggleBookmark(q.id)}
            />
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToModule}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Module Test</span>
        </button>

        <span className="text-sm font-bold text-slate-700">
          Question {currentIndex + 1} of {questions.length}
        </span>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs sm:text-sm text-blue-900">
        <strong>{module.id} Module Test:</strong> Answers are hidden until you submit the test.
        Answered: {Object.keys(answers).length} / {questions.length}
      </div>

      {/* Question palette */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q, i) => {
          const isAnswered = Boolean(answers[q.id]);
          const isCurrent = i === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIndex(i)}
              className={`w-9 h-9 rounded-lg text-xs font-bold border transition-colors ${
                isCurrent
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : isAnswered
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {currentQuestion && (
        <QuestionCard
          question={currentQuestion}
          questionNumberLabel={`Question ${currentIndex + 1} of ${questions.length}`}
          selectedOption={answers[currentQuestion.id] || null}
          onSelectOption={(opt) =>
            setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }))
          }
          showFeedback={false}
          isBookmarked={progress.bookmarkedQuestionIds.includes(currentQuestion.id)}
          onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
        />
      )}

      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold disabled:opacity-40"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <div className="flex gap-2">
          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => i + 1)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Submit Module Test</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
