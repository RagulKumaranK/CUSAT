import { useEffect, useState } from 'react';
import { BarChart3, BookOpen, ClipboardCheck, GraduationCap, Moon, Sun } from 'lucide-react';
import type {
  MockExamAttempt,
  MockExamConfig,
  ModuleTestAttempt,
  Question,
  TopicTestAttempt,
  UserProgress,
} from './types';
import { moduleMap, topicMap } from './utils/dataset';
import {
  createInitialProgress,
  loadProgress,
  saveProgress,
  updateDailyStreak,
} from './utils/storage';
import {
  getSavedSyncCode,
  isCloudSyncConfigured,
  pullProgressFromCloud,
  pushProgressToCloud,
} from './utils/cloudSync';
import { HomeView } from './components/HomeView';
import { ModuleView } from './components/ModuleView';
import { TopicStudyView } from './components/TopicStudyView';
import { TopicTestView } from './components/TopicTestView';
import { ModuleTestView } from './components/ModuleTestView';
import { MockExamsView } from './components/MockExamsView';
import { ProgressView } from './components/ProgressView';

type MainTab = 'learn' | 'mock' | 'progress';

type SubView =
  | { kind: 'home' }
  | { kind: 'module'; moduleId: string }
  | { kind: 'topic'; moduleId: string; topicId: string }
  | { kind: 'topic_test'; moduleId: string; topicId: string }
  | { kind: 'module_test'; moduleId: string }
  | { kind: 'custom_practice'; title: string; questions: Question[] };

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => updateDailyStreak(loadProgress()));
  const [syncCode, setSyncCode] = useState<string>(() => getSavedSyncCode());
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('cusat_prep_2027_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });
  const [mainTab, setMainTab] = useState<MainTab>('learn');
  const [subView, setSubView] = useState<SubView>({ kind: 'home' });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('cusat_prep_2027_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  // Pull latest cloud progress on load if Sync Code is set
  useEffect(() => {
    if (!syncCode || !isCloudSyncConfigured()) return;
    pullProgressFromCloud(syncCode).then((res) => {
      if (res.ok && res.data) {
        setProgress(updateDailyStreak(res.data));
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-save locally and debounced auto-push to cloud
  useEffect(() => {
    saveProgress(progress);
    if (!syncCode || !isCloudSyncConfigured()) return;
    const timer = window.setTimeout(() => {
      pushProgressToCloud(syncCode, progress);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [progress, syncCode]);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const openModule = (moduleId: string) => {
    setMainTab('learn');
    setSubView({ kind: 'module', moduleId });
    setProgress((p) => ({ ...p, lastVisitedModuleId: moduleId }));
    scrollTop();
  };

  const openTopic = (topicId: string) => {
    const entry = topicMap.get(topicId);
    if (!entry) return;
    setMainTab('learn');
    setSubView({ kind: 'topic', moduleId: entry.module.id, topicId });
    setProgress((p) => ({
      ...p,
      lastVisitedModuleId: entry.module.id,
      lastVisitedTopicId: topicId,
    }));
    scrollTop();
  };

  const toggleTopicComplete = (topicId: string) => {
    setProgress((p) => {
      const exists = p.completedTopics.includes(topicId);
      return {
        ...p,
        completedTopics: exists
          ? p.completedTopics.filter((id) => id !== topicId)
          : [...p.completedTopics, topicId],
      };
    });
  };

  const markTopicComplete = (topicId: string) => {
    setProgress((p) =>
      p.completedTopics.includes(topicId)
        ? p
        : { ...p, completedTopics: [...p.completedTopics, topicId] }
    );
  };

  const toggleBookmark = (questionId: string) => {
    setProgress((p) => {
      const exists = p.bookmarkedQuestionIds.includes(questionId);
      return {
        ...p,
        bookmarkedQuestionIds: exists
          ? p.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [...p.bookmarkedQuestionIds, questionId],
      };
    });
  };

  const recordPracticeAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((p) => {
      const practised = p.practisedQuestionIds.includes(questionId)
        ? p.practisedQuestionIds
        : [...p.practisedQuestionIds, questionId];

      let incorrectIds = p.incorrectQuestionIds;
      if (isCorrect) {
        incorrectIds = incorrectIds.filter((id) => id !== questionId);
      } else if (!incorrectIds.includes(questionId)) {
        incorrectIds = [...incorrectIds, questionId];
      }

      return {
        ...p,
        practisedQuestionIds: practised,
        incorrectQuestionIds: incorrectIds,
        totalAttemptsCount: p.totalAttemptsCount + 1,
        totalCorrectCount: p.totalCorrectCount + (isCorrect ? 1 : 0),
      };
    });
  };

  const recordQuestionBatch = (results: { questionId: string; isCorrect: boolean }[]) => {
    if (results.length === 0) return;
    setProgress((p) => {
      const practisedSet = new Set(p.practisedQuestionIds);
      const incorrectSet = new Set(p.incorrectQuestionIds);
      let correctDelta = 0;

      for (const r of results) {
        practisedSet.add(r.questionId);
        if (r.isCorrect) {
          incorrectSet.delete(r.questionId);
          correctDelta++;
        } else {
          incorrectSet.add(r.questionId);
        }
      }

      return {
        ...p,
        practisedQuestionIds: Array.from(practisedSet),
        incorrectQuestionIds: Array.from(incorrectSet),
        totalAttemptsCount: p.totalAttemptsCount + results.length,
        totalCorrectCount: p.totalCorrectCount + correctDelta,
      };
    });
  };

  const saveTopicTestAttempt = (attempt: TopicTestAttempt) => {
    setProgress((p) => ({
      ...p,
      topicTestHistory: {
        ...p.topicTestHistory,
        [attempt.topicId]: [...(p.topicTestHistory[attempt.topicId] || []), attempt],
      },
    }));
  };

  const saveModuleTestAttempt = (attempt: ModuleTestAttempt) => {
    setProgress((p) => ({
      ...p,
      moduleTestHistory: {
        ...p.moduleTestHistory,
        [attempt.moduleId]: [...(p.moduleTestHistory[attempt.moduleId] || []), attempt],
      },
    }));
  };

  const saveMockAttempt = (attempt: MockExamAttempt) => {
    setProgress((p) => ({
      ...p,
      mockExamHistory: [...p.mockExamHistory, attempt],
    }));
  };

  const updateMockConfig = (mockConfig: MockExamConfig) => {
    setProgress((p) => ({ ...p, mockConfig }));
  };

  const switchMainTab = (tab: MainTab) => {
    setMainTab(tab);
    if (tab === 'learn') {
      setSubView({ kind: 'home' });
    }
    scrollTop();
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Top Header with strictly 3 main navigation options */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => switchMainTab('learn')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1D5B8C] text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base sm:text-lg text-[#132238] block leading-tight">
                CUSAT Prep 2027
              </span>
              <span className="text-xs text-[#55697E] hidden sm:block">
                Fisheries • Paper Code 608
              </span>
            </div>
          </button>

          {/* Desktop 3-tab navigation */}
          <nav className="hidden sm:flex items-center gap-1.5" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => switchMainTab('learn')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-colors ${
                mainTab === 'learn'
                  ? 'bg-[#1D5B8C] text-white'
                  : 'text-[#314559] hover:bg-[#F4F8FB]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Learn</span>
            </button>

            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Mock Tests are currently disabled"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm text-[#8FA1B3] bg-slate-100 cursor-not-allowed opacity-60"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Mock Tests</span>
            </button>

            <button
              type="button"
              onClick={() => switchMainTab('progress')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-colors ${
                mainTab === 'progress'
                  ? 'bg-[#1D5B8C] text-white'
                  : 'text-[#314559] hover:bg-[#F4F8FB]'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>My Progress</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            title={darkMode ? 'Light Theme' : 'Dark Theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#DCE4EC] bg-white text-[#314559] hover:bg-[#F4F8FB] transition-colors shrink-0"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 pb-24 sm:pb-10">
        {mainTab === 'learn' && subView.kind === 'home' && (
          <HomeView
            progress={progress}
            onOpenModule={openModule}
            onContinueLearning={(_, tid) => openTopic(tid)}
          />
        )}

        {mainTab === 'learn' && subView.kind === 'module' && moduleMap.has(subView.moduleId) && (
          <ModuleView
            module={moduleMap.get(subView.moduleId)!}
            progress={progress}
            onBack={() => {
              setSubView({ kind: 'home' });
              scrollTop();
            }}
            onOpenTopic={openTopic}
            onStartModuleTest={(mid) => {
              setSubView({ kind: 'module_test', moduleId: mid });
              scrollTop();
            }}
          />
        )}

        {mainTab === 'learn' && subView.kind === 'topic' && topicMap.has(subView.topicId) && (
          <TopicStudyView
            module={topicMap.get(subView.topicId)!.module}
            topic={topicMap.get(subView.topicId)!.topic}
            progress={progress}
            onBackToModule={() => openModule(subView.moduleId)}
            onToggleComplete={toggleTopicComplete}
            onStartTopicTest={(tid) => {
              setSubView({ kind: 'topic_test', moduleId: subView.moduleId, topicId: tid });
              scrollTop();
            }}
            onToggleBookmark={toggleBookmark}
            onRecordPracticeAnswer={recordPracticeAnswer}
          />
        )}

        {mainTab === 'learn' &&
          subView.kind === 'topic_test' &&
          topicMap.has(subView.topicId) && (
            <TopicTestView
              module={topicMap.get(subView.topicId)!.module}
              topic={topicMap.get(subView.topicId)!.topic}
              progress={progress}
              onBack={() => openTopic(subView.topicId)}
              onReviseTopic={(tid) => openTopic(tid)}
              onMarkTopicComplete={markTopicComplete}
              onToggleBookmark={toggleBookmark}
              onRecordPracticeAnswer={recordPracticeAnswer}
              onSaveTopicTestAttempt={saveTopicTestAttempt}
            />
          )}

        {mainTab === 'learn' &&
          subView.kind === 'module_test' &&
          moduleMap.has(subView.moduleId) && (
            <ModuleTestView
              module={moduleMap.get(subView.moduleId)!}
              progress={progress}
              onBackToModule={() => openModule(subView.moduleId)}
              onOpenTopic={openTopic}
              onToggleBookmark={toggleBookmark}
              onSaveModuleTestAttempt={saveModuleTestAttempt}
              onRecordQuestionBatch={recordQuestionBatch}
            />
          )}

        {mainTab === 'learn' && subView.kind === 'custom_practice' && (
          <TopicTestView
            customTitle={subView.title}
            customQuestions={subView.questions}
            progress={progress}
            onBack={() => {
              setMainTab('progress');
              setSubView({ kind: 'home' });
              scrollTop();
            }}
            onReviseTopic={openTopic}
            onToggleBookmark={toggleBookmark}
            onRecordPracticeAnswer={recordPracticeAnswer}
          />
        )}

        {mainTab === 'mock' && (
          <MockExamsView
            progress={progress}
            onUpdateMockConfig={updateMockConfig}
            onSaveMockAttempt={saveMockAttempt}
            onRecordQuestionBatch={recordQuestionBatch}
            onToggleBookmark={toggleBookmark}
            onOpenTopic={openTopic}
          />
        )}

        {mainTab === 'progress' && (
          <ProgressView
            progress={progress}
            onUpdateMasteryTarget={(target) =>
              setProgress((p) => ({ ...p, masteryTarget: target }))
            }
            onStartCustomPractice={(title, questions) => {
              setMainTab('learn');
              setSubView({ kind: 'custom_practice', title, questions });
              scrollTop();
            }}
            onOpenTopic={openTopic}
            onImportProgress={(imported) => setProgress(imported)}
            onResetProgress={() => setProgress(createInitialProgress())}
            syncCode={syncCode}
            onSyncCodeChange={setSyncCode}
          />
        )}
      </main>

      <footer className="max-w-5xl w-full mx-auto px-4 py-4 pb-20 sm:pb-6 text-center text-xs text-[#55697E] border-t border-slate-100">
        Created by <span className="font-semibold text-[#132238]">monksss</span>
      </footer>

      {/* Mobile-First Bottom Navigation (3 main options) */}
      <nav
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 grid grid-cols-3 h-16"
        aria-label="Mobile navigation"
      >
        <button
          type="button"
          onClick={() => switchMainTab('learn')}
          className={`flex flex-col items-center justify-center gap-0.5 text-xs font-semibold ${
            mainTab === 'learn' ? 'text-blue-600' : 'text-slate-500'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Learn</span>
        </button>

        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Mock Tests are currently disabled"
          className="flex flex-col items-center justify-center gap-0.5 text-xs font-semibold text-slate-400 bg-slate-50 cursor-not-allowed opacity-60"
        >
          <ClipboardCheck className="w-5 h-5" />
          <span>Mock Tests</span>
        </button>

        <button
          type="button"
          onClick={() => switchMainTab('progress')}
          className={`flex flex-col items-center justify-center gap-0.5 text-xs font-semibold ${
            mainTab === 'progress' ? 'text-blue-600' : 'text-slate-500'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span>My Progress</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
