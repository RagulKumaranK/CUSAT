import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Cloud,
  Download,
  Flame,
  Play,
  RefreshCw,
  Repeat,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type { Question, UserProgress } from '../types';
import { dataset, questionMap, topicMap } from '../utils/dataset';
import { validateImportedProgress } from '../utils/storage';
import {
  isCloudSyncConfigured,
  pullProgressFromCloud,
  pushProgressToCloud,
  saveSyncCode,
} from '../utils/cloudSync';
import { StudyCalendar } from './StudyCalendar';

interface ProgressViewProps {
  progress: UserProgress;
  onUpdateMasteryTarget: (target: number) => void;
  onStartCustomPractice: (title: string, questions: Question[]) => void;
  onOpenTopic: (topicId: string) => void;
  onImportProgress: (imported: UserProgress) => void;
  onResetProgress: () => void;
  syncCode: string;
  onSyncCodeChange: (code: string) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  onUpdateMasteryTarget,
  onStartCustomPractice,
  onOpenTopic,
  onImportProgress,
  onResetProgress,
  syncCode,
  onSyncCodeChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState(syncCode);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetPassword, setResetPassword] = useState('');
  const [resetError, setResetError] = useState<string | null>(null);

  const cloudReady = isCloudSyncConfigured();

  const handleConnectSync = async () => {
    const clean = codeInput.trim().toLowerCase();
    if (!clean) {
      setSyncStatus('Please enter a Sync Code (for example: ragul2027).');
      return;
    }
    setSyncing(true);
    setSyncStatus('Connecting...');
    const res = await pullProgressFromCloud(clean);
    if (!res.ok) {
      setSyncStatus(res.error || 'Could not connect.');
      setSyncing(false);
      return;
    }
    saveSyncCode(clean);
    onSyncCodeChange(clean);
    if (res.data) {
      onImportProgress(res.data);
      setSyncStatus(`Synced! Loaded progress for "${clean}".`);
    } else {
      const pushRes = await pushProgressToCloud(clean, progress);
      setSyncStatus(
        pushRes.ok
          ? `Connected "${clean}" and saved current progress to cloud.`
          : pushRes.error || 'Saved locally, cloud save failed.'
      );
    }
    setSyncing(false);
  };

  const completedTopicsCount = progress.completedTopics.length;
  const totalTopics = dataset.summary.study_topics;
  const completedSet = new Set(progress.completedTopics);

  const completedModulesCount = dataset.modules.filter((m) =>
    m.topics.every((t) => completedSet.has(t.id))
  ).length;

  const overallAccuracy =
    progress.totalAttemptsCount > 0
      ? Math.round((progress.totalCorrectCount / progress.totalAttemptsCount) * 100)
      : 0;

  // Revision pools
  const incorrectQuestions = progress.incorrectQuestionIds
    .map((id) => questionMap.get(id))
    .filter((q): q is Question => Boolean(q && q.scorable && q.answer));

  const bookmarkedQuestions = progress.bookmarkedQuestionIds
    .map((id) => questionMap.get(id))
    .filter((q): q is Question => Boolean(q && q.scorable && q.answer));

  const repeatedScorablePyqs = dataset.questions.filter(
    (q) => q.kind === 'previous_year' && q.repeat_years.length > 1 && q.scorable && q.answer
  );

  // Weak topics: topics whose latest test accuracy < masteryTarget OR flagged in module tests
  const weakTopicIdsSet = new Set<string>();
  for (const [tid, attempts] of Object.entries(progress.topicTestHistory)) {
    const latest = attempts[attempts.length - 1];
    if (latest && latest.accuracy < progress.masteryTarget) {
      weakTopicIdsSet.add(tid);
    }
  }
  for (const attempts of Object.values(progress.moduleTestHistory)) {
    const latest = attempts[attempts.length - 1];
    if (latest) {
      for (const tid of latest.weakTopicIds) {
        weakTopicIdsSet.add(tid);
      }
    }
  }
  const weakTopicIds = Array.from(weakTopicIdsSet);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cusat-prep-2027-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const valid = validateImportedProgress(parsed);
        if (!valid) {
          setImportMessage('Invalid backup file format.');
          return;
        }
        onImportProgress(valid);
        setImportMessage('Progress restored successfully!');
      } catch {
        setImportMessage('Could not read JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Overall Progress Summary */}
      <section className="bg-gradient-to-br from-blue-50 to-emerald-50 border border-blue-200 rounded-2xl p-5 sm:p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">My Progress & Revision</h1>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <p className="text-xs text-slate-500 font-medium">Completed Topics</p>
            <p className="text-2xl font-bold text-slate-900">
              {completedTopicsCount} / {totalTopics}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <p className="text-xs text-slate-500 font-medium">Completed Modules</p>
            <p className="text-2xl font-bold text-emerald-700">
              {completedModulesCount} / {dataset.summary.study_modules}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <p className="text-xs text-slate-500 font-medium">Questions Practised</p>
            <p className="text-2xl font-bold text-blue-700">
              {progress.practisedQuestionIds.length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <p className="text-xs text-slate-500 font-medium">Overall Accuracy</p>
            <p className="text-2xl font-bold text-emerald-700">{overallAccuracy}%</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 bg-white rounded-xl px-4 py-3 border border-slate-200">
          <Flame className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0" />
          <span className="text-sm font-semibold text-slate-900">
            Daily Streak: {progress.currentStreak || 1}{' '}
            {(progress.currentStreak || 1) === 1 ? 'Day' : 'Days'}
          </span>
          <span className="text-xs text-slate-500">
            (Best: {progress.longestStreak || 1} days)
          </span>
        </div>

        {/* Configurable Learning Mastery Target */}
        <div className="mt-5 pt-4 border-t border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-slate-900">
              Learning Mastery Target: {progress.masteryTarget}%
            </p>
            <p className="text-xs text-slate-600">
              Personal study goal for topic tests (not an official CUSAT admission cutoff).
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={50}
              max={95}
              step={5}
              value={progress.masteryTarget}
              onChange={(e) => onUpdateMasteryTarget(Number(e.target.value))}
              className="w-36 accent-blue-600"
            />
            <span className="text-sm font-bold text-blue-700 w-10">{progress.masteryTarget}%</span>
          </div>
        </div>
      </section>

      {/* Study Streak Calendar */}
      <StudyCalendar
        activeDates={progress.activeDates || []}
        currentStreak={progress.currentStreak || 1}
        longestStreak={progress.longestStreak || 1}
      />

      {/* Personal Revision Section */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Personal Revision Practice</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Incorrect Questions */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-rose-700 font-bold mb-1">
                <AlertCircle className="w-5 h-5" />
                <span>Incorrect Questions</span>
              </div>
              <p className="text-3xl font-bold text-slate-900">{incorrectQuestions.length}</p>
              <p className="text-xs text-slate-600 mt-1">
                Automatically saved when you answer wrongly.
              </p>
            </div>
            <button
              type="button"
              disabled={incorrectQuestions.length === 0}
              onClick={() =>
                onStartCustomPractice('Incorrect Questions Revision', incorrectQuestions)
              }
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100 font-semibold text-sm disabled:opacity-40"
            >
              <Play className="w-4 h-4" />
              <span>Practise Weak Questions</span>
            </button>
          </div>

          {/* Bookmarked Questions */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-amber-700 font-bold mb-1">
                <Bookmark className="w-5 h-5" />
                <span>Bookmarked Questions</span>
              </div>
              <p className="text-3xl font-bold text-slate-900">
                {progress.bookmarkedQuestionIds.length}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {bookmarkedQuestions.length} scorable ready for quiz practice.
              </p>
            </div>
            <button
              type="button"
              disabled={bookmarkedQuestions.length === 0}
              onClick={() =>
                onStartCustomPractice('Bookmarked Questions Practice', bookmarkedQuestions)
              }
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 font-semibold text-sm disabled:opacity-40"
            >
              <Play className="w-4 h-4" />
              <span>Practise Bookmarked</span>
            </button>
          </div>

          {/* Repeated PYQs */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-700 font-bold mb-1">
                <Repeat className="w-5 h-5" />
                <span>Repeated PYQs</span>
              </div>
              <p className="text-3xl font-bold text-slate-900">
                {dataset.summary.repeat_groups} Groups
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {repeatedScorablePyqs.length} official-keyed repeated questions ready.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartCustomPractice(
                  'Repeated Previous-Year Questions (Sample 30)',
                  repeatedScorablePyqs.slice(0, 30)
                )
              }
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 font-semibold text-sm"
            >
              <Play className="w-4 h-4" />
              <span>Practise Repeated PYQs</span>
            </button>
          </div>
        </div>
      </section>

      {/* Weak Topics */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5">
        <h2 className="text-lg font-bold text-slate-900 mb-3">
          Weak Topics Requiring Revision ({weakTopicIds.length})
        </h2>
        {weakTopicIds.length === 0 ? (
          <p className="text-sm text-slate-600">
            No weak topics flagged yet. Take Topic Tests or Module Tests to identify areas to
            revise.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {weakTopicIds.map((tid) => {
              const info = topicMap.get(tid);
              if (!info) return null;
              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => onOpenTopic(tid)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 text-sm font-semibold capitalize"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{info.topic.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Topic & Module Test Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="bg-white border border-slate-200 rounded-2xl p-5">
          <h2 className="text-lg font-bold text-slate-900 mb-3">Topic Test Scores</h2>
          {Object.keys(progress.topicTestHistory).length === 0 ? (
            <p className="text-sm text-slate-600">No topic tests attempted yet.</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {Object.entries(progress.topicTestHistory).map(([tid, attempts]) => {
                const info = topicMap.get(tid);
                const best = Math.max(...attempts.map((a) => a.accuracy));
                const latest = attempts[attempts.length - 1];
                return (
                  <div
                    key={tid}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm"
                  >
                    <span className="font-medium text-slate-800 capitalize">
                      {info?.topic.title || tid}
                    </span>
                    <span className="font-bold text-blue-700">
                      Best: {best}% ({latest.correct}/{latest.total})
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-5">
          <h2 className="text-lg font-bold text-slate-900 mb-3">Module Test Scores</h2>
          {Object.keys(progress.moduleTestHistory).length === 0 ? (
            <p className="text-sm text-slate-600">No module tests attempted yet.</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {Object.entries(progress.moduleTestHistory).map(([mid, attempts]) => {
                const best = Math.max(...attempts.map((a) => a.accuracy));
                return (
                  <div
                    key={mid}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm"
                  >
                    <span className="font-medium text-slate-800">{mid} Module Test</span>
                    <span className="font-bold text-emerald-700">
                      Best: {best}% ({attempts.length} attempts)
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Cloud Sync Across Phones */}
      <section className="bg-[#F6FAFD] border border-[#D4E3EF] rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-1">
          <Cloud className="w-5 h-5 text-[#1D5B8C]" />
          <h2 className="text-lg font-bold text-[#132238]">Auto-Sync Across Any Phone</h2>
        </div>
        <p className="text-sm text-[#4A5D73] mb-4">
          Enter the same Sync Code on any phone to automatically share your completed topics,
          scores, and bookmarks.
        </p>

        {!cloudReady ? (
          <div className="bg-white border border-[#DCE4EC] rounded-xl p-3.5 text-xs sm:text-sm text-[#4A5D73]">
            Cloud sync is ready in code — add <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> in your Vercel Environment Variables to activate it.
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Enter a Sync Code (e.g. ragul2027)"
                className="flex-1 rounded-xl border border-[#CBD6E2] bg-white px-4 py-2.5 text-base"
              />
              <button
                type="button"
                disabled={syncing}
                onClick={handleConnectSync}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D5B8C] hover:bg-[#174A73] text-white font-semibold text-sm disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
                <span>{syncCode ? 'Sync Now' : 'Connect & Sync'}</span>
              </button>
            </div>
            {syncCode && (
              <p className="text-xs text-[#18794E] font-semibold">
                Active Sync Code: <code>{syncCode}</code> (auto-syncing changes)
              </p>
            )}
            {syncStatus && <p className="text-xs text-[#1D5B8C] font-medium">{syncStatus}</p>}
          </div>
        )}
      </section>

      {/* Export / Import for Device Migration */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
        <h2 className="text-lg font-bold text-slate-900 mb-1">
          Backup & Device Migration (Optional)
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Progress is automatically saved in this browser. Export a file to move your progress to
          another phone or computer.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export Progress</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-sm"
          >
            <Upload className="w-4 h-4" />
            <span>Import Progress</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => {
              setShowResetConfirm((v) => !v);
              setResetPassword('');
              setResetError(null);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-semibold text-sm ml-auto"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset Progress</span>
          </button>
        </div>

        {showResetConfirm && (
          <div className="mt-4 p-4 rounded-xl bg-white border border-rose-200 space-y-3">
            <p className="text-sm font-semibold text-rose-700">
              Enter password to reset all progress, scores, and bookmarks:
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="password"
                value={resetPassword}
                onChange={(e) => {
                  setResetPassword(e.target.value);
                  setResetError(null);
                }}
                placeholder="Enter password"
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-base"
              />
              <button
                type="button"
                onClick={() => {
                  if (resetPassword.trim() === '12345') {
                    onResetProgress();
                    setShowResetConfirm(false);
                    setResetPassword('');
                    setResetError(null);
                  } else {
                    setResetError('Incorrect password. Progress was not reset.');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetConfirm(false);
                  setResetPassword('');
                  setResetError(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm"
              >
                Cancel
              </button>
            </div>
            {resetError && <p className="text-xs font-medium text-rose-600">{resetError}</p>}
          </div>
        )}

        {importMessage && (
          <p className="mt-3 text-sm font-medium text-blue-700 flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4" />
            <span>{importMessage}</span>
          </p>
        )}
      </section>
    </div>
  );
};
