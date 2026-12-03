import React, { useEffect, useState } from 'react';
import {
  fetchQuestionFlags,
  updateFlagStatus,
  FLAG_REASONS
} from './questionFlags';

const REASON_LABELS = Object.fromEntries(
  (FLAG_REASONS || []).map((r) => [r.id, r.label])
);

const STATUS_TABS = [
  { id: 'open', label: 'Open' },
  { id: 'resolved', label: 'Resolved' },
  { id: 'dismissed', label: 'Dismissed' },
  { id: 'all', label: 'All' }
];

function formatTimestamp(ts) {
  if (!ts) return 'Just now';
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleString();
}

function getQuestionText(snap, liveQuestion) {
  const candidates = [
    snap?.stem,
    snap?.question,
    snap?.text,
    snap?.body,
    snap?.content,
    snap?.prompt,
    snap?.title,
    snap?.q,
    snap?.questionText,
    snap?.statement,
    snap?.data?.stem,
    snap?.data?.question,
    liveQuestion?.stem,
    liveQuestion?.question,
    liveQuestion?.text,
    liveQuestion?.body,
    liveQuestion?.content,
    liveQuestion?.prompt,
    liveQuestion?.title,
    liveQuestion?.q,
    liveQuestion?.questionText,
    liveQuestion?.statement,
    liveQuestion?.data?.stem,
    liveQuestion?.data?.question
  ];

  const found = candidates.find(
    (val) => typeof val === 'string' && val.trim().length > 0
  );

  return found ? found.trim() : '(Question stem unavailable)';
}

function getOptionsList(snap, liveQuestion) {
  if (Array.isArray(snap?.options) && snap.options.length > 0) {
    return snap.options;
  }
  if (Array.isArray(liveQuestion?.options) && liveQuestion.options.length > 0) {
    return liveQuestion.options;
  }
  return [];
}

function getCorrectIndex(snap, liveQuestion, options) {
  if (typeof snap?.correctIndex === 'number' && snap.correctIndex >= 0) {
    return snap.correctIndex;
  }
  if (typeof liveQuestion?.correctIndex === 'number' && liveQuestion.correctIndex >= 0) {
    return liveQuestion.correctIndex;
  }

  const ans =
    snap?.correctAnswer !== undefined && snap?.correctAnswer !== ''
      ? snap.correctAnswer
      : liveQuestion?.correctAnswer ?? liveQuestion?.answer;

  if (ans !== undefined && ans !== '' && Array.isArray(options)) {
    const idx = options.findIndex((opt) => String(opt) === String(ans));
    if (idx !== -1) return idx;
  }

  return -1;
}

export default function AdminFlaggedTab({ questions = [] }) {
  const [statusFilter, setStatusFilter] = useState('open');
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notesById, setNotesById] = useState({});
  const [busyId, setBusyId] = useState('');

  async function loadFlags(targetStatus = statusFilter) {
    setLoading(true);
    setError('');
    try {
      const items = await fetchQuestionFlags(targetStatus);
      setFlags(Array.isArray(items) ? items : []);
      setNotesById((prev) => {
        const next = { ...prev };
        for (const item of items || []) {
          if (next[item.id] === undefined) {
            next[item.id] = item.adminNote || '';
          }
        }
        return next;
      });
    } catch (err) {
      setError(err?.message || 'Failed to load flagged questions.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFlags(statusFilter);
  }, [statusFilter]);

  async function handleStatusChange(flagId, nextStatus) {
    setBusyId(flagId);
    setError('');
    try {
      await updateFlagStatus(flagId, nextStatus, notesById[flagId] ?? '');
      await loadFlags(statusFilter);
    } catch (err) {
      setError(err?.message || 'Failed to update flag status.');
    } finally {
      setBusyId('');
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Flagged Questions Review</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Review user-reported question issues, inspect the marked answer, add admin notes, and update flag status.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => loadFlags(statusFilter)}
            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm break-words">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-sm text-slate-500 font-medium">
          Loading flagged questions...
        </div>
      ) : flags.length === 0 ? (
        <div className="py-12 text-center rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
          No flags found for <span className="font-bold capitalize">{statusFilter}</span>.
        </div>
      ) : (
        <div className="space-y-4">
          {flags.map((flag) => {
            const snap = flag.questionSnapshot || {};
            const liveQuestion = Array.isArray(questions)
              ? questions.find((q) => String(q?.id) === String(flag.questionId))
              : null;

            const questionText = getQuestionText(snap, liveQuestion);
            const options = getOptionsList(snap, liveQuestion);
            const correctIdx = getCorrectIndex(snap, liveQuestion, options);
            const explanation = snap.explanation || liveQuestion?.explanation || '';
            const subject = snap.subject || liveQuestion?.subject || '';
            const isBusy = busyId === flag.id;

            return (
              <div
                key={flag.id}
                className="rounded-2xl border border-slate-200 p-5 space-y-4 bg-slate-50/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800">
                      {REASON_LABELS[flag.reason] || flag.reason || 'Reported Issue'}
                    </span>
                    <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-200 text-slate-800">
                      {flag.status || 'open'}
                    </span>
                    {subject && (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-700">
                        {subject}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">
                    {flag.flaggedByName || flag.flaggedByEmail || flag.flaggedBy || 'Anonymous User'} · {formatTimestamp(flag.createdAt)}
                  </span>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                  <div className="text-[11px] font-mono text-slate-400">
                    ID: {flag.questionId}
                  </div>
                  <p className="text-sm font-bold text-slate-900 break-words">
                    {questionText}
                  </p>

                  {options.length > 0 && (
                    <div className="space-y-1.5">
                      {options.map((opt, i) => {
                        const isCorrect = i === correctIdx;
                        return (
                          <div
                            key={i}
                            className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs border ${
                              isCorrect
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                                : 'bg-slate-50/70 border-slate-200 text-slate-700'
                            }`}
                          >
                            <span className="break-words">{opt}</span>
                            {isCorrect && (
                              <span className="shrink-0 text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-emerald-600 text-white">
                                Marked Correct
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {explanation && (
                    <p className="text-xs text-slate-600 pt-2 border-t border-slate-100">
                      <span className="font-bold text-slate-800">Explanation:</span> {explanation}
                    </p>
                  )}
                </div>

                {flag.note && (
                  <div className="text-xs sm:text-sm text-slate-700 bg-amber-50/70 border border-amber-200 rounded-xl p-3">
                    <span className="font-bold text-amber-900">Reporter Note: </span>
                    <span>{flag.note}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-600">
                    Admin Note
                  </label>
                  <input
                    type="text"
                    value={notesById[flag.id] ?? ''}
                    onChange={(e) =>
                      setNotesById((prev) => ({ ...prev, [flag.id]: e.target.value }))
                    }
                    placeholder="Optional note on fix or reason for dismissal..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex items-center gap-2 flex-wrap pt-1">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleStatusChange(flag.id, 'resolved')}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold"
                  >
                    Mark Resolved
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleStatusChange(flag.id, 'dismissed')}
                    className="px-3.5 py-2 rounded-xl bg-slate-700 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold"
                  >
                    Dismiss
                  </button>
                  {flag.status !== 'open' && (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleStatusChange(flag.id, 'open')}
                      className="px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 disabled:opacity-50 text-amber-900 text-xs font-bold"
                    >
                      Reopen
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}