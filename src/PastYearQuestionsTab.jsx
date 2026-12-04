// src/PastYearQuestionsTab.jsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Brain,
  ChevronRight,
  Clock,
  Play,
  RotateCcw
} from 'lucide-react';
import { PYQ_SETS } from './pastQuestionsData';

const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const getMissedEntry = (missed, qId) => {
  if (!missed || qId === undefined || qId === null) return null;
  return missed[qId] || missed[String(qId)] || null;
};

const isQuestionBookmarked = (bookmarks, qId) => {
  if (!Array.isArray(bookmarks) || qId === undefined || qId === null) return false;
  return bookmarks.some((id) => String(id) === String(qId));
};

export default function PastYearQuestionsTab({
  renderOptionCard,
  bookmarks = [],
  missed = {},
  flaggedQuestionIds = [],
  toggleBookmark,
  setFlagTargetQuestion,
  setStats,
  setMissed,
  currentUserId,
  currentUserName
}) {
  const [selectedSetId, setSelectedSetId] = useState(PYQ_SETS[0]?.id || '');
  const [subMode, setSubMode] = useState('practice'); // 'practice' | 'timed'
  const [questionFilter, setQuestionFilter] = useState('all'); // 'all' | 'missed' | 'bookmarked'

  const activeSet = useMemo(
    () => PYQ_SETS.find((s) => s.id === selectedSetId) || PYQ_SETS[0] || null,
    [selectedSetId]
  );

  const filteredQuestions = useMemo(() => {
    const qs = activeSet?.questions || [];
    if (questionFilter === 'missed') {
      return qs.filter((q) => (getMissedEntry(missed, q.id)?.count || 0) > 0);
    }
    if (questionFilter === 'bookmarked') {
      return qs.filter((q) => isQuestionBookmarked(bookmarks, q.id));
    }
    return qs;
  }, [activeSet, questionFilter, missed, bookmarks]);

  const missedCountInSet = useMemo(
    () =>
      (activeSet?.questions || []).filter(
        (q) => (getMissedEntry(missed, q.id)?.count || 0) > 0
      ).length,
    [activeSet, missed]
  );

  const bookmarkedCountInSet = useMemo(
    () =>
      (activeSet?.questions || []).filter((q) =>
        isQuestionBookmarked(bookmarks, q.id)
      ).length,
    [activeSet, bookmarks]
  );

  // --- PYQ PRACTICE STATE (loads filtered questions in selected set in random order) ---
  const [shuffledPracticePool, setShuffledPracticePool] = useState([]);
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceSelected, setPracticeSelected] = useState(null);
  const [practiceAnswersMap, setPracticeAnswersMap] = useState({}); // { [qId]: chosenIdx }
  const [practiceStreak, setPracticeStreak] = useState(0);

  const initPracticeSet = (questionsList) => {
    if (!questionsList || questionsList.length === 0) {
      setShuffledPracticePool([]);
      setPracticeIdx(0);
      setPracticeSelected(null);
      setPracticeAnswersMap({});
      return;
    }
    const randomized = shuffleArray(questionsList);
    setShuffledPracticePool(randomized);
    setPracticeIdx(0);
    setPracticeSelected(null);
    setPracticeAnswersMap({});
  };

  useEffect(() => {
    if (subMode === 'practice') {
      initPracticeSet(filteredQuestions);
    }
  }, [selectedSetId, subMode, questionFilter, activeSet]);

  const currentPracticeQ = shuffledPracticePool[practiceIdx] || null;

  const handleSelectPracticeOption = (optIdx) => {
    if (!currentPracticeQ || practiceSelected !== null) return;
    if (practiceAnswersMap[currentPracticeQ.id] !== undefined) {
      setPracticeSelected(practiceAnswersMap[currentPracticeQ.id]);
      return;
    }

    setPracticeSelected(optIdx);
    setPracticeAnswersMap((prev) => ({ ...prev, [currentPracticeQ.id]: optIdx }));

    const isCorrect = optIdx === currentPracticeQ.correctIndex;
    setPracticeStreak((s) => (isCorrect ? s + 1 : 0));

    if (!isCorrect && setMissed) {
      setMissed((m) => {
        const existing = getMissedEntry(m, currentPracticeQ.id);
        return {
          ...m,
          [currentPracticeQ.id]: {
            count: (existing?.count || 0) + 1,
            last: Date.now()
          }
        };
      });
    }

    if (setStats) {
      setStats((prev) => {
        const subj = currentPracticeQ.subject || 'General';
        const prevSubj = prev.bySubject?.[subj] || { attempted: 0, correct: 0 };
        return {
          ...prev,
          attempted: (prev.attempted || 0) + 1,
          correct: (prev.correct || 0) + (isCorrect ? 1 : 0),
          wrong: (prev.wrong || 0) + (isCorrect ? 0 : 1),
          bySubject: {
            ...(prev.bySubject || {}),
            [subj]: {
              attempted: prevSubj.attempted + 1,
              correct: prevSubj.correct + (isCorrect ? 1 : 0)
            }
          }
        };
      });
    }
  };
const clearMissedId = (missedObj, id) => {
    const target = String(id);
    const next = { ...missedObj };
    Object.keys(next).forEach((k) => {
      if (String(k) === target) delete next[k];
    });
    return next;
  };

  const goToPracticeIndex = (nextIdx) => {
    const mastered =
      questionFilter === 'missed' &&
      currentPracticeQ &&
      practiceSelected === currentPracticeQ.correctIndex;

    if (mastered) {
      const masteredId = String(currentPracticeQ.id);
      if (setMissed) {
        setMissed((m) => clearMissedId(m, masteredId));
      }

      const remainingPool = shuffledPracticePool.filter(
        (q) => String(q.id) !== masteredId
      );
      setShuffledPracticePool(remainingPool);

      if (remainingPool.length === 0) {
        setPracticeIdx(0);
        setPracticeSelected(null);
        return;
      }

      const isGoingBack = nextIdx === practiceIdx - 1;
      const safeIdx = isGoingBack
        ? Math.max(0, practiceIdx - 1)
        : practiceIdx % remainingPool.length;

      const targetQ = remainingPool[safeIdx];
      setPracticeIdx(safeIdx);
      setPracticeSelected(practiceAnswersMap[targetQ.id] ?? null);
      return;
    }

    if (nextIdx < 0 || nextIdx >= shuffledPracticePool.length) return;
    const targetQ = shuffledPracticePool[nextIdx];
    setPracticeIdx(nextIdx);
    setPracticeSelected(practiceAnswersMap[targetQ.id] ?? null);
  };
  
  // --- PYQ TIMED STATE (loads filtered questions in selected set in random order) ---
  const [pyqExamNeg, setPyqExamNeg] = useState(0.25);
  const [pyqSecPerQ, setPyqSecPerQ] = useState(54);
  const [pyqExamStatus, setPyqExamStatus] = useState('idle'); // 'idle' | 'running' | 'submitted'
  const [pyqExamQuestions, setPyqExamQuestions] = useState([]);
  const [pyqExamAnswers, setPyqExamAnswers] = useState({}); // { qIdx: chosenIdx }
  const [pyqExamIdx, setPyqExamIdx] = useState(0);
  const [pyqTimeLeft, setPyqTimeLeft] = useState(0);

  useEffect(() => {
    if (subMode === 'timed') {
      setPyqExamStatus('idle');
      setPyqExamQuestions([]);
      setPyqExamAnswers({});
      setPyqExamIdx(0);
      setPyqTimeLeft(0);
    }
  }, [selectedSetId, subMode, questionFilter]);

  const startPyqTimedExam = () => {
    if (!filteredQuestions || filteredQuestions.length === 0) return;
    const randomized = shuffleArray(filteredQuestions);
    setPyqExamQuestions(randomized);
    setPyqExamAnswers({});
    setPyqExamIdx(0);
    setPyqTimeLeft(Math.round(randomized.length * pyqSecPerQ));
    setPyqExamStatus('running');
  };

  const submitPyqTimedExam = () => {
    setPyqExamStatus('submitted');

    if (setMissed) {
      setMissed((m) => {
        const copy = { ...m };
        pyqExamQuestions.forEach((q, idx) => {
          const ans = pyqExamAnswers[idx];
          if (ans !== undefined && ans !== q.correctIndex) {
            const existing = getMissedEntry(copy, q.id);
            copy[q.id] = {
              count: (existing?.count || 0) + 1,
              last: Date.now()
            };
          }
        });
        return copy;
      });
    }

    if (setStats) {
      let addCorrect = 0;
      let addWrong = 0;

      setStats((prev) => {
        const nextBySubj = { ...(prev.bySubject || {}) };
        pyqExamQuestions.forEach((q, idx) => {
          const ans = pyqExamAnswers[idx];
          if (ans !== undefined) {
            const isCorrect = ans === q.correctIndex;
            if (isCorrect) addCorrect++;
            else addWrong++;
            const subj = q.subject || 'General';
            const s = nextBySubj[subj] || { attempted: 0, correct: 0 };
            nextBySubj[subj] = {
              attempted: s.attempted + 1,
              correct: s.correct + (isCorrect ? 1 : 0)
            };
          }
        });

        if (addCorrect + addWrong === 0) return prev;
        return {
          ...prev,
          attempted: (prev.attempted || 0) + addCorrect + addWrong,
          correct: (prev.correct || 0) + addCorrect,
          wrong: (prev.wrong || 0) + addWrong,
          bySubject: nextBySubj
        };
      });
    }
  };

  useEffect(() => {
    if (subMode !== 'timed' || pyqExamStatus !== 'running') return;
    const timer = setInterval(() => {
      setPyqTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitPyqTimedExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [subMode, pyqExamStatus, pyqExamQuestions, pyqExamAnswers]);

  // --- KEYBOARD SHORTCUTS (A-D / 1-4, ArrowLeft / ArrowRight, Enter in practice) ---
  useEffect(() => {
    const isPracticeActive = subMode === 'practice' && !!currentPracticeQ;
    const isTimedRunning = subMode === 'timed' && pyqExamStatus === 'running' && !!pyqExamQuestions[pyqExamIdx];
    if (!isPracticeActive && !isTimedRunning) return;

    const handleKey = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const optIdx =
        e.key.length === 1 && 'abcd1234'.includes(e.key.toLowerCase())
          ? 'abcd1234'.indexOf(e.key.toLowerCase()) % 4
          : -1;

      if (isPracticeActive) {
        if (optIdx >= 0) {
          handleSelectPracticeOption(optIdx);
        } else if (e.key === 'ArrowLeft') {
          goToPracticeIndex(practiceIdx - 1);
        } else if ((e.key === 'Enter' || e.key === 'ArrowRight') && practiceSelected !== null) {
          goToPracticeIndex((practiceIdx + 1) % shuffledPracticePool.length);
        }
      } else if (isTimedRunning) {
        const curQ = pyqExamQuestions[pyqExamIdx];
        if (optIdx >= 0 && optIdx < (curQ.options?.length || 0)) {
          setPyqExamAnswers((prev) => ({ ...prev, [pyqExamIdx]: optIdx }));
        } else if (e.key === 'ArrowLeft') {
          setPyqExamIdx((prev) => Math.max(0, prev - 1));
        } else if (e.key === 'ArrowRight') {
          setPyqExamIdx((prev) => Math.min(pyqExamQuestions.length - 1, prev + 1));
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const pyqScoreSummary = useMemo(() => {
    if (pyqExamStatus !== 'submitted') return null;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    pyqExamQuestions.forEach((q, idx) => {
      const ans = pyqExamAnswers[idx];
      if (ans === undefined) unattempted++;
      else if (ans === q.correctIndex) correct++;
      else wrong++;
    });
    const netScore = correct * 1.0 - wrong * pyqExamNeg;
    const maxScore = pyqExamQuestions.length * 1.0;
    return { correct, wrong, unattempted, netScore, maxScore };
  }, [pyqExamStatus, pyqExamQuestions, pyqExamAnswers, pyqExamNeg]);

  const renderQuestionBadges = (q) => (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg">
        {q.pyqLabel || activeSet?.label || 'PYQ'}
      </span>
      {q.subject && (
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
          {q.subject}
        </span>
      )}
      <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-lg">
        {q.createdByName || (q.createdBy === currentUserId ? currentUserName : q.createdBy) || 'Past Paper Archive'}
      </span>
    </div>
  );

  const renderCardActions = (q, extraNode = null) => {
    const alreadyFlagged =
      Array.isArray(flaggedQuestionIds) &&
      flaggedQuestionIds.some((id) => String(id) === String(q.id));
    const bookmarked = isQuestionBookmarked(bookmarks, q.id);

    return (
      <div className="flex items-center gap-2.5 flex-wrap">
        <button
          type="button"
          onClick={() => toggleBookmark && toggleBookmark(q.id)}
          title={bookmarked ? 'Remove bookmark' : 'Bookmark question'}
          className={bookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}
        >
          <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
        </button>

        <button
          type="button"
          onClick={() => setFlagTargetQuestion && setFlagTargetQuestion(q)}
          title="Flag question for admin review"
          className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold transition ${
            alreadyFlagged
              ? 'border-amber-300 bg-amber-50 text-amber-800'
              : 'border-slate-300 bg-white text-slate-600 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800'
          }`}
        >
          <span>🚩</span>
          <span>{alreadyFlagged ? 'Flagged' : 'Flag'}</span>
        </button>

        {extraNode}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Top Bar: Select Year/Board Set + Question Filter + Sub-Mode (Practice / Timed) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-1 flex-wrap">
          <Clock className="w-5 h-5 text-indigo-600 shrink-0" />
          <select
            value={selectedSetId}
            onChange={(e) => setSelectedSetId(e.target.value)}
            className="bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {PYQ_SETS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label} ({s.questions.length} Qs)
              </option>
            ))}
          </select>

          {/* Filter: All / Missed / Bookmarked */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setQuestionFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                questionFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({activeSet?.questions?.length || 0})
            </button>
            <button
              type="button"
              onClick={() => setQuestionFilter('missed')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                questionFilter === 'missed'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-rose-700 hover:bg-rose-50'
              }`}
            >
              Missed ({missedCountInSet})
            </button>
            <button
              type="button"
              onClick={() => setQuestionFilter('bookmarked')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                questionFilter === 'bookmarked'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-amber-700 hover:bg-amber-50'
              }`}
            >
              Bookmarked ({bookmarkedCountInSet})
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubMode('practice')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              subMode === 'practice'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Practice Mode
          </button>
          <button
            type="button"
            onClick={() => setSubMode('timed')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              subMode === 'timed'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Timed Mode
          </button>
        </div>
      </div>

      {/* Empty Set / Filter Guard */}
      {filteredQuestions.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
          <p className="text-slate-700 font-semibold">
            {questionFilter === 'missed'
              ? `No missed questions recorded yet in ${activeSet?.label || 'this set'}.`
              : questionFilter === 'bookmarked'
              ? `No bookmarked questions in ${activeSet?.label || 'this set'} yet.`
              : `No questions added yet for ${activeSet?.label || 'this past paper'}.`}
          </p>
          {questionFilter !== 'all' ? (
            <button
              type="button"
              onClick={() => setQuestionFilter('all')}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
            >
              Show All Questions in Set
            </button>
          ) : (
            <p className="text-xs text-slate-500">
              Add questions for this year in <code className="font-mono">src/pastQuestionsData.js</code>.
            </p>
          )}
        </div>
      )}

      {/* ================= PYQ PRACTICE SUB-MODE ================= */}
      {subMode === 'practice' && currentPracticeQ && (
        <div className="space-y-4">
          <div className="bg-white px-4 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-2 flex-wrap text-sm">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-700">
                Question {practiceIdx + 1} of {shuffledPracticePool.length} ({activeSet.label}
                {questionFilter !== 'all' ? ` • ${questionFilter}` : ''})
              </span>
              {practiceStreak > 0 && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  Streak: {practiceStreak}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToPracticeIndex(practiceIdx - 1)}
                disabled={practiceIdx <= 0}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-xs hover:bg-slate-50 disabled:opacity-40"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => initPracticeSet(filteredQuestions)}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-xs hover:bg-slate-50"
              >
                Reshuffle Set
              </button>
              <button
                type="button"
                onClick={() => goToPracticeIndex((practiceIdx + 1) % shuffledPracticePool.length)}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 flex items-center gap-1"
              >
                <span>Skip / Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
              {renderQuestionBadges(currentPracticeQ)}
              <div className="flex items-center gap-3">
                {getMissedEntry(missed, currentPracticeQ.id) && (
                  <span className="text-[11px] font-bold text-rose-600">
                    Missed ×{getMissedEntry(missed, currentPracticeQ.id).count}
                  </span>
                )}
                <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                  ⌨ A–D · ←/→ · Enter
                </span>
                {renderCardActions(currentPracticeQ)}
              </div>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                {currentPracticeQ.stem}
              </p>

              <div className="space-y-3">
                {currentPracticeQ.options.map((opt, idx) =>
                  renderOptionCard(
                    opt,
                    idx,
                    practiceSelected,
                    currentPracticeQ.correctIndex,
                    handleSelectPracticeOption,
                    true
                  )
                )}
              </div>

              {practiceSelected !== null && (
                <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                  <div
                    className={`p-4 rounded-xl border ${
                      practiceSelected === currentPracticeQ.correctIndex
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-amber-50/70 border-amber-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-sm mb-1.5 text-slate-900">
                      <Brain className="w-4 h-4 text-indigo-600" />
                      <span>High-Yield Concept & Explanation</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {currentPracticeQ.explanation}
                    </p>
                  </div>

                  {currentPracticeQ.distractors && (
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        Why Other Options Are Incorrect
                      </h4>
                      <div className="space-y-2">
                        {currentPracticeQ.options.map((opt, idx) => {
                          if (idx === currentPracticeQ.correctIndex) return null;
                          const letters = ['A', 'B', 'C', 'D'];
                          const reason =
                            currentPracticeQ.distractors[idx] ||
                            'Does not fit the primary clinical presentation.';
                          return (
                            <div key={idx} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                              <span className="font-bold text-rose-600 shrink-0">
                                Option {letters[idx]}:
                              </span>
                              <span>{reason}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => goToPracticeIndex((practiceIdx + 1) % shuffledPracticePool.length)}
                      className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm flex items-center gap-2"
                    >
                      <span>Next Question</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= PYQ TIMED SUB-MODE ================= */}
      {subMode === 'timed' && filteredQuestions.length > 0 && (
        <>
          {pyqExamStatus === 'idle' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 max-w-2xl mx-auto text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {activeSet.label} — Timed Past Paper
                </h2>
                <p className="text-sm text-slate-600">
                  Loads all <strong>{filteredQuestions.length}</strong> {questionFilter !== 'all' ? `${questionFilter} ` : ''}questions from{' '}
                  <strong>{activeSet.label}</strong> in random order with no core/user question mixing.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-left max-w-md mx-auto">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Negative Marking
                  </label>
                  <select
                    value={pyqExamNeg}
                    onChange={(e) => setPyqExamNeg(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold bg-slate-50"
                  >
                    <option value={0}>None (0)</option>
                    <option value={0.25}>−0.25 (MECEE)</option>
                    <option value={0.33}>−0.33 (1/3)</option>
                    <option value={0.5}>−0.5</option>
                    <option value={1}>−1 (Hardcore)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Time / Question
                  </label>
                  <select
                    value={pyqSecPerQ}
                    onChange={(e) => setPyqSecPerQ(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold bg-slate-50"
                  >
                    <option value={54}>54 s (real exam pace)</option>
                    <option value={60}>60 s</option>
                    <option value={90}>90 s</option>
                    <option value={30}>30 s (rapid fire)</option>
                  </select>
                </div>
              </div>

              <p className="text-xs font-semibold text-indigo-600">
                Total Questions: {filteredQuestions.length} • Duration:{' '}
                {formatTime(Math.round(filteredQuestions.length * pyqSecPerQ))}
              </p>

              <button
                type="button"
                onClick={startPyqTimedExam}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-md flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                <span>Start {activeSet.label} Timed Set</span>
              </button>
            </div>
          )}

          {pyqExamStatus === 'running' && pyqExamQuestions[pyqExamIdx] && (() => {
            const curQ = pyqExamQuestions[pyqExamIdx];
            const clearBtn =
              pyqExamAnswers[pyqExamIdx] !== undefined ? (
                <button
                  type="button"
                  onClick={() => {
                    const copy = { ...pyqExamAnswers };
                    delete copy[pyqExamIdx];
                    setPyqExamAnswers(copy);
                  }}
                  className="text-xs text-slate-500 hover:text-rose-600 font-semibold"
                >
                  Clear Selection
                </button>
              ) : null;

            return (
              <div className="space-y-4">
                <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase bg-indigo-600 px-2.5 py-1 rounded-lg">
                      {activeSet.label} • Q {pyqExamIdx + 1} / {pyqExamQuestions.length}
                    </span>
                    <span className="text-xs text-slate-300 hidden sm:inline">
                      Answered: {Object.keys(pyqExamAnswers).length} of {pyqExamQuestions.length}
                    </span>
                  </div>

                  <div
                    className={`flex items-center gap-2 font-mono text-lg font-extrabold px-3 py-1 rounded-xl ${
                      pyqTimeLeft < 60 ? 'bg-rose-600 animate-pulse' : 'bg-slate-800 text-amber-400'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span>{formatTime(pyqTimeLeft)}</span>
                  </div>

                  <button
                    type="button"
                    onClick={submitPyqTimedExam}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow"
                  >
                    Submit Exam
                  </button>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {pyqExamQuestions.map((_, i) => {
                    const isAnswered = pyqExamAnswers[i] !== undefined;
                    const isCurrent = i === pyqExamIdx;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setPyqExamIdx(i)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold shrink-0 border transition-all ${
                          isCurrent
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : isAnswered
                            ? 'border-indigo-200 bg-indigo-100 text-indigo-800'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    {renderQuestionBadges(curQ)}
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                        ⌨ A–D · ←/→
                      </span>
                      {renderCardActions(curQ, clearBtn)}
                    </div>
                  </div>

                  <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                    {curQ.stem}
                  </p>

                  <div className="space-y-3">
                    {curQ.options.map((opt, idx) =>
                      renderOptionCard(
                        opt,
                        idx,
                        pyqExamAnswers[pyqExamIdx],
                        curQ.correctIndex,
                        (chosen) => setPyqExamAnswers((prev) => ({ ...prev, [pyqExamIdx]: chosen })),
                        false
                      )
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setPyqExamIdx((prev) => Math.max(0, prev - 1))}
                      disabled={pyqExamIdx === 0}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold disabled:opacity-40"
                    >
                      Previous
                    </button>

                    {pyqExamIdx < pyqExamQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setPyqExamIdx((prev) => prev + 1)}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold flex items-center gap-1"
                      >
                        <span>Save & Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={submitPyqTimedExam}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold"
                      >
                        Finish & Submit Exam
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {pyqExamStatus === 'submitted' && pyqScoreSummary && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      {activeSet.label} Scorecard
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      Net Score: {pyqScoreSummary.netScore.toFixed(2)} / {pyqScoreSummary.maxScore.toFixed(2)}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPyqExamStatus('idle')}
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold flex items-center gap-2 self-start"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Take Another Set</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 text-center">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <span className="text-2xl font-extrabold text-emerald-700">{pyqScoreSummary.correct}</span>
                    <span className="block text-xs font-bold text-emerald-800 mt-1">
                      Correct (+{pyqScoreSummary.correct})
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200">
                    <span className="text-2xl font-extrabold text-rose-700">{pyqScoreSummary.wrong}</span>
                    <span className="block text-xs font-bold text-rose-800 mt-1">
                      Wrong (-{(pyqScoreSummary.wrong * pyqExamNeg).toFixed(2)})
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-2xl font-extrabold text-slate-700">{pyqScoreSummary.unattempted}</span>
                    <span className="block text-xs font-bold text-slate-600 mt-1">Skipped (0.00)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Detailed Solution & Distractor Review</h3>
                {pyqExamQuestions.map((q, idx) => {
                  const userAns = pyqExamAnswers[idx];
                  const letters = ['A', 'B', 'C', 'D'];
                  const scoreBadge = (
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                        userAns === undefined
                          ? 'bg-slate-100 text-slate-600'
                          : userAns === q.correctIndex
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {userAns === undefined
                        ? 'Unattempted (0)'
                        : userAns === q.correctIndex
                        ? 'Correct (+1.0)'
                        : `Your Ans: ${letters[userAns]} (-${pyqExamNeg})`}
                    </span>
                  );

                  return (
                    <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                            Q{idx + 1}
                          </span>
                          {renderQuestionBadges(q)}
                        </div>
                        {renderCardActions(q, scoreBadge)}
                      </div>

                      <p className="font-semibold text-slate-900 text-sm sm:text-base">{q.stem}</p>

                      <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                        {q.options.map((opt, oIdx) => (
                          <div
                            key={oIdx}
                            className={`p-3 rounded-xl border ${
                              oIdx === q.correctIndex
                                ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-950'
                                : oIdx === userAns
                                ? 'bg-rose-50 border-rose-400 text-rose-950'
                                : 'bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            <span className="font-bold mr-1.5">{letters[oIdx]}.</span>
                            {opt}
                          </div>
                        ))}
                      </div>

                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1.5">
                        <p>
                          <strong className="text-slate-900">Explanation:</strong> {q.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}