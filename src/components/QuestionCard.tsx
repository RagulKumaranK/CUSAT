import React, { useState } from 'react';
import { Bookmark, CheckCircle2, XCircle, AlertTriangle, Repeat } from 'lucide-react';
import type { Question } from '../types';
import {
  formatRepeatedYears,
  getQuestionSourceBadge,
  getYearLabelDisplay,
} from '../utils/dataset';

interface QuestionCardProps {
  question: Question;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
  onSelectOption?: (option: 'A' | 'B' | 'C' | 'D') => void;
  showFeedback: boolean;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  questionNumberLabel?: string;
}

const LETTERS: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onSelectOption,
  showFeedback,
  isBookmarked,
  onToggleBookmark,
  questionNumberLabel,
}) => {
  const [showInferredHint, setShowInferredHint] = useState(false);

  const sourceBadge = getQuestionSourceBadge(question);
  const repeatText = formatRepeatedYears(question.repeat_years);
  const yearBadge = getYearLabelDisplay(question.year, question.source_year_note);

  const badgeColors: Record<typeof sourceBadge.tone, string> = {
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-300',
  };

  const isScorable = question.scorable && question.answer !== null;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
      {/* Top badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          {questionNumberLabel && (
            <span className="text-sm font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
              {questionNumberLabel}
            </span>
          )}
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full border ${badgeColors[sourceBadge.tone]}`}
          >
            {sourceBadge.label}
          </span>
          {question.year && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {yearBadge}
            </span>
          )}
          {repeatText && (
            <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Repeat className="w-3.5 h-3.5" />
              {repeatText}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
            isBookmarked
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
          <span>{isBookmarked ? 'Saved' : 'Bookmark'}</span>
        </button>
      </div>

      {/* Unverified warning banner */}
      {!isScorable && (
        <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-sm text-amber-900">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Answer Verification Required</p>
            <p className="text-xs text-amber-800 mt-0.5">
              This historical paper (2011–2017) has no extracted official answer key and is excluded
              from automatic scoring.
            </p>
          </div>
        </div>
      )}

      {/* Question stem */}
      <h3 className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed mb-4">
        {question.stem}
      </h3>

      {/* Options */}
      <div className="space-y-2.5">
        {question.options.map((optText, idx) => {
          const letter = LETTERS[idx];
          const isSelected = selectedOption === letter;
          const isCorrectOption = isScorable && question.answer === letter;

          let optionStyle =
            'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';

          if (showFeedback && isScorable) {
            if (isCorrectOption) {
              optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
            } else if (isSelected && !isCorrectOption) {
              optionStyle = 'border-rose-400 bg-rose-50 text-rose-950';
            } else {
              optionStyle = 'border-slate-200 bg-slate-50/60 text-slate-500';
            }
          } else if (isSelected) {
            optionStyle = 'border-blue-600 bg-blue-50 text-blue-950 font-medium';
          }

          return (
            <button
              key={letter}
              type="button"
              disabled={!onSelectOption || (showFeedback && isScorable)}
              onClick={() => onSelectOption && onSelectOption(letter)}
              className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-colors flex items-start gap-3 min-h-[52px] ${optionStyle}`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                  showFeedback && isScorable && isCorrectOption
                    ? 'bg-emerald-600 text-white'
                    : showFeedback && isScorable && isSelected && !isCorrectOption
                    ? 'bg-rose-600 text-white'
                    : isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {letter}
              </span>
              <span className="text-base leading-snug flex-1">{optText}</span>
              {showFeedback && isScorable && isCorrectOption && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {showFeedback && isScorable && isSelected && !isCorrectOption && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback & Explanation for scorable questions */}
      {showFeedback && isScorable && (
        <div
          className={`mt-4 p-4 rounded-xl border ${
            selectedOption === question.answer
              ? 'bg-emerald-50/70 border-emerald-200'
              : 'bg-blue-50/70 border-blue-200'
          }`}
        >
          <p className="text-sm font-semibold text-slate-900">
            {selectedOption === question.answer
              ? 'Correct!'
              : selectedOption
              ? `Incorrect — Correct Answer: ${question.answer}`
              : `Correct Answer: ${question.answer}`}
          </p>
          {question.answer_text && (
            <p className="text-sm text-slate-800 mt-1">
              <span className="font-medium">Answer:</span> {question.answer_text}
            </p>
          )}
          {question.explanation ? (
            <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
              <span className="font-medium">Explanation:</span> {question.explanation}
            </p>
          ) : (
            <p className="text-xs text-slate-600 mt-1.5">
              Verified from supplied official CUSAT Paper 608 answer key
              {question.year ? ` (${question.year}, Q.${question.number})` : ''}.
            </p>
          )}
        </div>
      )}

      {/* Feedback for unverified historical questions when user selects an option */}
      {!isScorable && selectedOption && (
        <div className="mt-4 p-4 rounded-xl border bg-amber-50 border-amber-200 text-sm text-amber-900">
          <p className="font-semibold">
            You selected Option {selectedOption} — Answer Verification Required
          </p>
          <p className="text-xs text-amber-800 mt-1">
            No official CUSAT answer key was extracted for this {question.year ?? 'older'} paper,
            so it cannot be automatically marked right or wrong. Please verify against your study
            notes or textbooks.
          </p>
        </div>
      )}

      {/* Optional unverified inferred hint */}
      {!isScorable && question.inferred_answer && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowInferredHint((v) => !v)}
            className="text-sm font-medium text-amber-800 underline hover:text-amber-900"
          >
            {showInferredHint
              ? 'Hide unverified inferred hint'
              : 'Show unverified inferred hint (cross-check recommended)'}
          </button>
          {showInferredHint && (
            <p className="mt-2 text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3">
              Inferred Option: <strong>{question.inferred_answer}</strong> (matched from repeated
              keyed question; not an official key for this year — verify independently).
            </p>
          )}
        </div>
      )}
    </div>
  );
};
