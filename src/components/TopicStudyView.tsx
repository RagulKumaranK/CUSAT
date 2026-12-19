import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  HelpCircle,
  Languages,
  Lightbulb,
  Repeat,
  Sparkles,
  Table as TableIcon,
} from 'lucide-react';
import type { Module, Topic, UserProgress } from '../types';
import { STUDY_NOTES } from '../data/studyNotes';
import {
  getTopicPyqQuestions,
  getTopicScorableQuestions,
  priorityBadgeClasses,
  priorityLabel,
} from '../utils/dataset';
import { QuestionCard } from './QuestionCard';

interface TopicStudyViewProps {
  module: Module;
  topic: Topic;
  progress: UserProgress;
  onBackToModule: () => void;
  onToggleComplete: (topicId: string) => void;
  onStartTopicTest: (topicId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onRecordPracticeAnswer: (questionId: string, isCorrect: boolean) => void;
}

type PyqFilter = 'all' | 'repeated' | 'official' | 'unverified';

export const TopicStudyView: React.FC<TopicStudyViewProps> = ({
  module,
  topic,
  progress,
  onBackToModule,
  onToggleComplete,
  onStartTopicTest,
  onToggleBookmark,
  onRecordPracticeAnswer,
}) => {
  const [activeTab, setActiveTab] = useState<'study' | 'pyq'>('study');
  const [showThanglish, setShowThanglish] = useState(false);
  const [pyqFilter, setPyqFilter] = useState<PyqFilter>('all');
  const [pyqSelections, setPyqSelections] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});

  const notes = STUDY_NOTES[topic.id];
  const isCompleted = progress.completedTopics.includes(topic.id);
  const scorableQuestions = getTopicScorableQuestions(topic);
  const allPyqs = getTopicPyqQuestions(topic);

  const filteredPyqs = allPyqs.filter((q) => {
    if (pyqFilter === 'repeated') return q.repeat_years && q.repeat_years.length > 1;
    if (pyqFilter === 'official') return q.scorable && q.answer !== null;
    if (pyqFilter === 'unverified') return !q.scorable;
    return true;
  });

  const repeatedCount = allPyqs.filter((q) => q.repeat_years && q.repeat_years.length > 1).length;
  const checklistItems = topic.study_focus
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Top navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToModule}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 py-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {module.id}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleComplete(topic.id)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
            isCompleted
              ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Completed' : 'Mark as Completed'}</span>
        </button>
      </div>

      {/* Topic Header */}
      <section className="bg-blue-50/60 border border-blue-200 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2.5 py-1 rounded-full">
            {module.title}
          </span>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${priorityBadgeClasses(
              topic.priority
            )}`}
          >
            {priorityLabel(topic.priority)} Priority
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 capitalize">
          {topic.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1.5">
          {scorableQuestions.length} scorable test questions • {allPyqs.length} previous-year
          questions ({repeatedCount} repeated)
        </p>

        {/* Sub-tabs: Study Notes vs PYQs */}
        <div className="flex flex-wrap gap-2 mt-4">
          <button
            type="button"
            onClick={() => setActiveTab('study')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
              activeTab === 'study'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Study Material</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pyq')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
              activeTab === 'pyq'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Previous-Year Questions ({allPyqs.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onStartTopicTest(topic.id)}
            disabled={scorableQuestions.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors ml-auto"
          >
            <span>Start Topic Test ({scorableQuestions.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {activeTab === 'study' ? (
        <div className="space-y-5">
          {/* 1. What to study (Supplied checklist) */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-blue-600" />
                <span>What to Study</span>
              </h2>
              <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                Supplied Study Checklist
              </span>
            </div>
            <ul className="space-y-2">
              {checklistItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-base text-slate-800">
                  <span className="w-2 h-2 rounded-full bg-blue-600 mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {notes && (
            <>
              {/* Source distinction notice */}
              <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
                <strong>Note:</strong> The sections below are original exam-prep study notes
                created for clarity (not official CUSAT syllabus text).
              </div>

              {/* 2. Important Definitions */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-3">Important Definitions</h2>
                <div className="space-y-3">
                  {notes.definitions.map((def, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                      <p className="font-bold text-slate-900 text-base">{def.term}</p>
                      <p className="text-sm sm:text-base text-slate-700 mt-1">{def.meaning}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Core Concepts (Simple English) */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-emerald-600" />
                  <span>Core Concepts (Simple English)</span>
                </h2>
                <ul className="space-y-2.5">
                  {notes.coreConcepts.map((concept, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-base text-slate-800">
                      <span className="text-emerald-600 font-bold mt-0.5">•</span>
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>

                {/* 4. Optional Thanglish Explanation */}
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowThanglish((v) => !v)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    <Languages className="w-4 h-4" />
                    <span>
                      {showThanglish
                        ? 'Hide Simple Thanglish Explanation'
                        : 'Show Simple Thanglish Explanation (Optional)'}
                    </span>
                  </button>

                  {showThanglish && (
                    <div className="mt-3 p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-base text-slate-800 leading-relaxed">
                      <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-1">
                        Simple Thanglish Summary
                      </p>
                      <p>{notes.thanglishNote}</p>
                    </div>
                  )}
                </div>
              </section>

              {/* 5. Important Scientific Names (if applicable) */}
              {notes.scientificNames && notes.scientificNames.length > 0 && (
                <section className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <FlaskConical className="w-5 h-5 text-blue-600" />
                    <span>Important Scientific Names</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {notes.scientificNames.map((item, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="font-semibold italic text-slate-900">{item.name}</p>
                        <p className="text-sm text-slate-600 mt-0.5">{item.common}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 6. Important Formulas (if applicable) */}
              {notes.formulas && notes.formulas.length > 0 && (
                <section className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h2 className="text-lg font-bold text-slate-900 mb-3">Important Formulas</h2>
                  <div className="space-y-3">
                    {notes.formulas.map((f, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200"
                      >
                        <p className="text-sm font-bold text-emerald-900">{f.name}</p>
                        <p className="font-mono text-sm sm:text-base text-slate-900 mt-1 break-words">
                          {f.formula}
                        </p>
                        {f.note && <p className="text-xs text-slate-600 mt-1">{f.note}</p>}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 7. Comparison Table (if applicable) */}
              {notes.comparisonTable && (
                <section className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <TableIcon className="w-5 h-5 text-blue-600" />
                    <span>Quick Comparison Table</span>
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm sm:text-base">
                      <thead>
                        <tr className="bg-slate-100 text-slate-800">
                          {notes.comparisonTable.headers.map((h, i) => (
                            <th key={i} className="p-3 font-semibold border border-slate-200">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {notes.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="even:bg-slate-50/60">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3 border border-slate-200 text-slate-800">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* 8. Key Facts & 9. PYQ Concepts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <section className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h2 className="text-lg font-bold text-slate-900 mb-3">Key Facts to Remember</h2>
                  <ul className="space-y-2">
                    {notes.keyFacts.map((fact, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm sm:text-base text-slate-800">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h2 className="text-lg font-bold text-slate-900 mb-3">
                    Previous-Year Question Concepts
                  </h2>
                  <ul className="space-y-2">
                    {notes.pyqConcepts.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm sm:text-base text-slate-800">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 10. Quick Revision Notes */}
              <section className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5">
                <h2 className="text-lg font-bold text-emerald-950 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-700" />
                  <span>Quick Revision Notes</span>
                </h2>
                <ul className="space-y-2">
                  {notes.quickRevision.map((rev, i) => (
                    <li key={i} className="flex items-start gap-2 text-base font-medium text-emerald-950">
                      <span>✓</span>
                      <span>{rev}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}

          {/* Start Topic Test CTA at end */}
          <section className="bg-blue-600 text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">Ready to test this topic?</h3>
              <p className="text-blue-100 text-sm mt-1">
                Practise {scorableQuestions.length} scorable questions one by one with instant
                explanations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartTopicTest(topic.id)}
              disabled={scorableQuestions.length === 0}
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-bold text-base px-6 py-3.5 rounded-xl transition-colors shrink-0 disabled:opacity-50"
            >
              <span>Start Topic Test</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </div>
      ) : (
        /* PYQ Practice Section within Topic */
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-slate-700 mr-1">Filter PYQs:</span>
            {(
              [
                { id: 'all', label: `All (${allPyqs.length})` },
                { id: 'repeated', label: `Repeated Only (${repeatedCount})`, icon: true },
                {
                  id: 'official',
                  label: `Official Keyed (${allPyqs.filter((q) => q.scorable).length})`,
                },
                {
                  id: 'unverified',
                  label: `Verification Required (${allPyqs.filter((q) => !q.scorable).length})`,
                },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setPyqFilter(f.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  pyqFilter === f.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {'icon' in f && f.icon && <Repeat className="w-3.5 h-3.5" />}
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          {filteredPyqs.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center text-slate-600">
              No previous-year questions match this filter for this topic.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPyqs.map((q, idx) => {
                const selected = pyqSelections[q.id] || null;
                return (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    questionNumberLabel={`PYQ ${idx + 1} of ${filteredPyqs.length}`}
                    selectedOption={selected}
                    showFeedback={Boolean(selected && q.scorable)}
                    isBookmarked={progress.bookmarkedQuestionIds.includes(q.id)}
                    onToggleBookmark={() => onToggleBookmark(q.id)}
                    onSelectOption={(opt) => {
                      setPyqSelections((prev) => ({ ...prev, [q.id]: opt }));
                      if (q.scorable && q.answer) {
                        onRecordPracticeAnswer(q.id, opt === q.answer);
                      }
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
