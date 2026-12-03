import React, { useState } from 'react';
import { FLAG_REASONS, submitQuestionFlag } from './questionFlags';

export default function FlagQuestionModal({ question, user, onClose, onSuccess }) {
  const [reason, setReason] = useState('wrong_answer');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!question) return null;

  const questionText = question.question || question.text || 'Untitled Question';
  const currentSubject = question.subject || 'Uncategorized';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await submitQuestionFlag({ question, reason, note, user });
      if (onSuccess) onSuccess(String(question.id));
      onClose();
    } catch (err) {
      setError(err?.message || 'Could not submit flag. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl text-slate-900">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">Flag Question for Review</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Subject: <span className="font-semibold text-slate-700">{currentSubject}</span> • ID:{' '}
              <span className="font-mono">{String(question.id)}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            ✕
          </button>
        </div>

        <p className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 line-clamp-3">
          {questionText}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              What is the issue?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {FLAG_REASONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setReason(item.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                    reason === item.id
                      ? 'border-amber-500 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Details / Correction Note (optional)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Correct option should be B, or belongs under Pediatrics..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Flag'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
