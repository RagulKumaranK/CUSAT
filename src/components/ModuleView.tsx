import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Circle,
  Trophy,
} from 'lucide-react';
import type { Module, UserProgress } from '../types';
import {
  getOrderedTopics,
  getTopicScorableQuestions,
  priorityBadgeClasses,
  priorityLabel,
} from '../utils/dataset';

interface ModuleViewProps {
  module: Module;
  progress: UserProgress;
  onBack: () => void;
  onOpenTopic: (topicId: string) => void;
  onStartModuleTest: (moduleId: string) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  progress,
  onBack,
  onOpenTopic,
  onStartModuleTest,
}) => {
  const orderedTopics = getOrderedTopics(module);
  const completedSet = new Set(progress.completedTopics);
  const completedCount = orderedTopics.filter((t) => completedSet.has(t.id)).length;

  const moduleAttempts = progress.moduleTestHistory[module.id] || [];
  const bestAccuracy =
    moduleAttempts.length > 0
      ? Math.max(...moduleAttempts.map((a) => a.accuracy))
      : null;

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 py-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Modules</span>
      </button>

      {/* Module Header */}
      <section className="bg-blue-50/60 border border-blue-200 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2.5 py-1 rounded-full">
            {module.id}
          </span>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${priorityBadgeClasses(
              module.priority
            )}`}
          >
            {priorityLabel(module.priority)} Priority
          </span>
          <span className="text-xs font-medium text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200">
            {completedCount} / {orderedTopics.length} Topics Done
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{module.title}</h1>
        <p className="text-sm text-slate-600 mt-2">
          Recommended learning order below (High-priority topics first).
        </p>
      </section>

      {/* Topic List */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          Topics ({orderedTopics.length})
        </h2>

        {orderedTopics.map((topic, index) => {
          const isCompleted = completedSet.has(topic.id);
          const scorableCount = getTopicScorableQuestions(topic).length;
          const totalCount = topic.question_ids.length;
          const topicAttempts = progress.topicTestHistory[topic.id] || [];
          const bestTopicScore =
            topicAttempts.length > 0
              ? Math.max(...topicAttempts.map((a) => a.accuracy))
              : null;

          return (
            <div
              key={topic.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">
                    Topic {index + 1}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${priorityBadgeClasses(
                      topic.priority
                    )}`}
                  >
                    {priorityLabel(topic.priority)}
                  </span>
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      <Circle className="w-3 h-3" />
                      Not Completed
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 capitalize">
                  {topic.title}
                </h3>

                <p className="text-sm text-slate-600">
                  {scorableCount} scorable test questions • {totalCount} total questions
                  {bestTopicScore !== null && (
                    <span className="text-emerald-700 font-medium">
                      {' '}
                      • Best test: {bestTopicScore}%
                    </span>
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenTopic(topic.id)}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-base shrink-0 transition-colors ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <span>{isCompleted ? 'Review Topic' : 'Start Learning'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </section>

      {/* Module Test Card after Topic List */}
      <section className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800">
              <ClipboardCheck className="w-4 h-4" />
              <span>Module Assessment</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {module.id} Module Test ({module.module_test.question_count} Questions)
            </h3>
            <p className="text-sm text-slate-700">
              Mixed & shuffled questions across all topics in this module. Answers are shown after
              submission.
            </p>
            {bestAccuracy !== null && (
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 pt-1">
                <Trophy className="w-4 h-4" />
                <span>
                  Highest Score: {bestAccuracy}% ({moduleAttempts.length}{' '}
                  {moduleAttempts.length === 1 ? 'attempt' : 'attempts'})
                </span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onStartModuleTest(module.id)}
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base px-6 py-3.5 rounded-xl shadow-sm transition-colors shrink-0"
          >
            <span>{moduleAttempts.length > 0 ? 'Retry Module Test' : 'Start Module Test'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
