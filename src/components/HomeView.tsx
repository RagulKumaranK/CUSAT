import React from 'react';
import { ArrowRight, CheckCircle2, Flame, Info, PlayCircle, Sparkles } from 'lucide-react';
import type { Module, UserProgress } from '../types';
import {
  dataset,
  getOrderedModules,
  getOrderedTopics,
  priorityBadgeClasses,
  priorityLabel,
  topicMap,
} from '../utils/dataset';
import { getDailyQuote } from '../data/dailyQuotes';

interface HomeViewProps {
  progress: UserProgress;
  onOpenModule: (moduleId: string) => void;
  onContinueLearning: (moduleId: string, topicId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  onOpenModule,
  onContinueLearning,
}) => {
  const orderedModules = getOrderedModules();
  const totalTopics = dataset.summary.study_topics;
  const completedSet = new Set(progress.completedTopics);
  const completedTopicsCount = progress.completedTopics.length;
  const overallPercent =
    totalTopics > 0 ? Math.round((completedTopicsCount / totalTopics) * 100) : 0;

  const getContinueTarget = (): { moduleId: string; topicId: string; label: string } => {
    if (progress.lastVisitedTopicId && topicMap.has(progress.lastVisitedTopicId)) {
      const entry = topicMap.get(progress.lastVisitedTopicId)!;
      return {
        moduleId: entry.module.id,
        topicId: entry.topic.id,
        label: entry.topic.title,
      };
    }
    for (const mod of orderedModules) {
      for (const top of getOrderedTopics(mod)) {
        if (!completedSet.has(top.id)) {
          return { moduleId: mod.id, topicId: top.id, label: top.title };
        }
      }
    }
    const firstMod = orderedModules[0];
    const firstTop = getOrderedTopics(firstMod)[0];
    return { moduleId: firstMod.id, topicId: firstTop.id, label: firstTop.title };
  };

  const continueTarget = getContinueTarget();

  const getModuleCompletedCount = (mod: Module): number =>
    mod.topics.filter((t) => completedSet.has(t.id)).length;

  const todayQuote = getDailyQuote();
  const streak = progress.currentStreak || 1;
  const bestStreak = progress.longestStreak || streak;

  return (
    <div className="space-y-6">
      {/* Daily Streak & Daily Motivation Quote */}
      <section className="bg-white border border-[#DCE4EC] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#55697E] mb-0.5">Today&apos;s Motivation</p>
            <p className="text-sm sm:text-base font-medium text-[#132238] leading-snug">
              &ldquo;{todayQuote.text}&rdquo;
            </p>
            <p className="text-xs text-[#55697E] mt-1">— {todayQuote.author}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-[#FFF8EB] border border-amber-200 rounded-xl px-4 py-2.5 shrink-0 self-start sm:self-center">
          <Flame className="w-6 h-6 text-amber-500 fill-amber-500 shrink-0" />
          <div>
            <p className="text-base font-bold text-[#132238] leading-tight">
              {streak} {streak === 1 ? 'Day' : 'Days'} Streak
            </p>
            <p className="text-xs text-[#6B5B3E]">Best: {bestStreak} days</p>
          </div>
        </div>
      </section>

      {/* Study Desk Header */}
      <section className="bg-[#F6FAFD] border border-[#D4E3EF] rounded-2xl p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <p className="text-xs font-semibold text-[#1D5B8C] mb-1">
              CUSAT CAT Fisheries • Paper Code 608
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#132238]">
              Your 2027 Study Plan
            </h1>
            <p className="text-sm sm:text-base text-[#4A5D73] mt-1">
              {dataset.summary.all_questions.toLocaleString()} practice &amp; past-paper questions
              across 13 modules.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onContinueLearning(continueTarget.moduleId, continueTarget.topicId)}
            className="inline-flex items-center justify-center gap-2 bg-[#1D5B8C] hover:bg-[#174A73] text-white font-semibold text-base px-5 py-3.5 rounded-xl border-b-2 border-[#113857] transition-colors shrink-0"
          >
            <PlayCircle className="w-5 h-5" />
            <span>Continue Learning</span>
          </button>
        </div>

        {/* Clean Progress Bar */}
        <div className="mt-6 pt-5 border-t border-[#DCE8F2]">
          <div className="flex items-center justify-between text-sm text-[#314559] mb-2">
            <span>
              Completed{' '}
              <strong className="text-[#132238]">
                {completedTopicsCount} of {totalTopics}
              </strong>{' '}
              topics
            </span>
            <span className="font-bold text-[#18794E]">{overallPercent}%</span>
          </div>
          <div className="w-full h-3 bg-white border border-[#D4E3EF] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#18794E] rounded-full transition-all"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <p className="text-xs text-[#55697E] mt-2">
            Up next:{' '}
            <span className="font-semibold text-[#132238] capitalize">{continueTarget.label}</span>
          </p>
        </div>
      </section>

      {/* Provisional 2027 Notice */}
      <div className="bg-white border-l-4 border-l-[#1D5B8C] border border-[#DCE4EC] rounded-r-xl p-3.5 flex items-start gap-3 text-sm text-[#314559]">
        <Info className="w-4 h-4 text-[#1D5B8C] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong>2027 Status (Provisional):</strong> {dataset.metadata['2027_status']}. Priority
          labels reflect observed past-paper frequency, not official weights.
        </p>
      </div>

      {/* 13 Modules Ordered by Priority */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-bold text-[#132238]">All 13 Modules</h2>
          <span className="text-xs sm:text-sm text-[#55697E]">Sorted by study priority</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orderedModules.map((mod, idx) => {
            const doneCount = getModuleCompletedCount(mod);
            const total = mod.topics.length;
            const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
            const isComplete = doneCount === total && total > 0;
            const hasStarted = doneCount > 0;

            return (
              <div
                key={mod.id}
                className="bg-white border border-[#DCE4EC] rounded-2xl p-5 flex flex-col justify-between hover:border-[#9CC0DC] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-bold text-[#55697E]">
                      {String(idx + 1).padStart(2, '0')} • {mod.id}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-md border ${priorityBadgeClasses(
                        mod.priority
                      )}`}
                    >
                      {priorityLabel(mod.priority)} Priority
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#132238] leading-snug mb-3">
                    {mod.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs sm:text-sm text-[#4A5D73] mb-1.5">
                    <span>
                      {doneCount} / {total} topics
                    </span>
                    <span className="font-semibold text-[#18794E]">{pct}%</span>
                  </div>

                  <div className="w-full h-2 bg-[#EEF3F7] rounded-full overflow-hidden mb-4">
                    <div
                      className={`h-full rounded-full ${
                        isComplete ? 'bg-[#18794E]' : 'bg-[#1D5B8C]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModule(mod.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm sm:text-base transition-colors ${
                    isComplete
                      ? 'bg-[#EEFBF3] text-[#14643F] border border-[#BDE5CC] hover:bg-[#E1F7EA]'
                      : hasStarted
                      ? 'bg-[#1D5B8C] text-white hover:bg-[#174A73]'
                      : 'bg-[#F4F8FB] text-[#1D5B8C] border border-[#CBE0EF] hover:bg-[#E8F1F8]'
                  }`}
                >
                  {isComplete ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Review Module</span>
                    </>
                  ) : hasStarted ? (
                    <>
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Start</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
