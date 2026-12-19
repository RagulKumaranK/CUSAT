import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import type { Module, Question, Topic, TopicTestAttempt, UserProgress } from '../types';
import { getTopicScorableQuestions, topicMap } from '../utils/dataset';
import { QuestionCard } from './QuestionCard';

interface TopicTestViewProps {
  module?: Module;
  topic?: Topic;
  customTitle?: string;
  customQuestions?: Question[];
  progress: UserProgress;
  onBack: () => void;
  onReviseTopic?: (topicId: string) => void;
  onMarkTopicComplete?: (topicId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onRecordPracticeAnswer: (questionId: string, isCorrect: boolean) => void;
  onSaveTopicTestAttempt?: (attempt: TopicTestAttempt) => void;
}

export const TopicTestView: React.FC<TopicTestViewProps> = ({
  module,
  topic,
  customTitle,
  customQuestions,
  progress,
  onBack,
  onReviseTopic,
  onMarkTopicComplete,
  onToggleBookmark,
  onRecordPracticeAnswer,
  onSaveTopicTestAttempt,
}) => {
  const [useFullBank, setUseFullBank] = useState(false);

  const allScorable = useMemo(() => {
    if (customQuestions) return customQuestions.filter((q) => q.scorable && q.answer);
    if (topic) return getTopicScorableQuestions(topic);
    return [];
  }, [customQuestions, topic]);

  const questions = useMemo(() => {
    if (customQuestions || useFullBank || allScorable.length <= 15) return allScorable;
    return allScorable.slice(0, 15);
  }, [allScorable, customQuestions, useFullBank]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedForCurrent = currentQuestion ? answers[currentQuestion.id] || null : null;
  const answeredCount = Object.keys(answers).length;

  const handleSelectOption = (opt: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQuestion || answers[currentQuestion.id]) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }));
    const isCorrect = opt === currentQuestion.answer;
    onRecordPracticeAnswer(currentQuestion.id, isCorrect);
  };

  const handleFinish = () => {
    setFinished(true);
    if (topic && onSaveTopicTestAttempt && questions.length > 0) {
      let correct = 0;
      for (const q of questions) {
        if (answers[q.id] === q.answer) correct++;
      }
      const incorrect = answeredCount - correct;
      const accuracy = Math.round((correct / questions.length) * 100);
      onSaveTopicTestAttempt({
        topicId: topic.id,
        date: new Date().toISOString(),
        total: questions.length,
        correct,
        incorrect,
        accuracy,
      });
      if (accuracy >= progress.masteryTarget && onMarkTopicComplete) {
        onMarkTopicComplete(topic.id);
      }
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentIndex(0);
    setFinished(false);
  };

  if (questions.length === 0) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center">
          <p className="text-lg font-semibold text-slate-800">
            No scorable questions available in this set.
          </p>
        </div>
      </div>
    );
  }

  if (finished) {
    let correct = 0;
    const weakTopicIds = new Set<string>();
    for (const q of questions) {
      if (answers[q.id] === q.answer) {
        correct++;
      } else if (q.topic_id) {
        weakTopicIds.add(q.topic_id);
      }
    }
    const incorrect = answeredCount - correct;
    const unattempted = questions.length - answeredCount;
    const accuracy = Math.round((correct / questions.length) * 100);
    const metTarget = accuracy >= progress.masteryTarget;

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{topic ? `Back to ${topic.title}` : 'Back'}</span>
        </button>

        <section
          className={`rounded-2xl p-6 border ${
            metTarget
              ? 'bg-emerald-50/70 border-emerald-200'
              : 'bg-blue-50/70 border-blue-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            {metTarget ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            ) : (
              <AlertCircle className="w-6 h-6 text-blue-600" />
            )}
            <h1 className="text-2xl font-bold text-slate-900">
              {customTitle || `${topic?.title} — Topic Test Results`}
            </h1>
          </div>

          <p className="text-sm text-slate-700 mt-1">
            {metTarget
              ? `Great work! You reached your ${progress.masteryTarget}% learning mastery target.`
              : `You scored ${accuracy}%, which is below your ${progress.masteryTarget}% learning mastery target. We recommend revising the notes and retrying. (Note: ${progress.masteryTarget}% is a personal learning target, not an official CUSAT admission cutoff.)`}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500 font-medium">Total Marks</p>
              <p className="text-2xl font-bold text-slate-900">
                {correct} / {questions.length}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500 font-medium">Correct</p>
              <p className="text-2xl font-bold text-emerald-600">{correct}</p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500 font-medium">Incorrect</p>
              <p className="text-2xl font-bold text-rose-600">
                {incorrect}
                {unattempted > 0 ? ` (+${unattempted} skipped)` : ''}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200">
              <p className="text-xs text-slate-500 font-medium">Accuracy</p>
              <p className="text-2xl font-bold text-blue-600">{accuracy}%</p>
            </div>
          </div>

          {weakTopicIds.size > 0 && (
            <div className="mt-5 bg-white rounded-xl p-4 border border-slate-200">
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                Topics Requiring Revision
              </h3>
              <div className="flex flex-wrap gap-2">
                {Array.from(weakTopicIds).map((tid) => {
                  const info = topicMap.get(tid);
                  if (!info) return null;
                  return (
                    <button
                      key={tid}
                      type="button"
                      onClick={() => onReviseTopic && onReviseTopic(tid)}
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

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Test</span>
            </button>

            {topic && onReviseTopic && (
              <button
                type="button"
                onClick={() => onReviseTopic(topic.id)}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-5 py-3 rounded-xl"
              >
                <BookOpen className="w-4 h-4" />
                <span>Revise Study Notes</span>
              </button>
            )}

            {topic && onMarkTopicComplete && !progress.completedTopics.includes(topic.id) && (
              <button
                type="button"
                onClick={() => {
                  onMarkTopicComplete(topic.id);
                  onBack();
                }}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-3 rounded-xl"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark Completed & Continue</span>
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  const pct = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Test</span>
        </button>

        <span className="text-sm font-bold text-slate-700">
          Question {currentIndex + 1} of {questions.length}
        </span>
      </div>

      {/* Header & Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          {customTitle || `${module?.id} • ${topic?.title}`}
        </p>
        {!customQuestions && allScorable.length > 15 && answeredCount === 0 && (
          <button
            type="button"
            onClick={() => {
              setUseFullBank((v) => !v);
              setCurrentIndex(0);
            }}
            className="text-xs font-semibold text-blue-700 underline hover:text-blue-900"
          >
            {useFullBank
              ? 'Switch to Quick 15-Question Test'
              : `Practise All ${allScorable.length} Questions`}
          </button>
        )}
      </div>
      <div>
        <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <QuestionCard
        question={currentQuestion}
        questionNumberLabel={`Question ${currentIndex + 1} of ${questions.length}`}
        selectedOption={selectedForCurrent}
        onSelectOption={handleSelectOption}
        showFeedback={Boolean(selectedForCurrent)}
        isBookmarked={progress.bookmarkedQuestionIds.includes(currentQuestion.id)}
        onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
      />

      {/* Bottom Controls */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold disabled:opacity-40 hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {currentIndex < questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => i + 1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            <span>Next Question</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>View Results</span>
          </button>
        )}
      </div>
    </div>
  );
};
