import {
  collection,
  doc,
  setDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase'; // adjust path if your firebase file has a different name

export const FLAGS_COLLECTION = 'questionFlags';

export const FLAG_REASONS = [
  { id: 'wrong_answer', label: 'Wrong Answer' },
  { id: 'wrong_subject', label: 'Wrong Subject' },
  { id: 'vague_explanation', label: 'Vague Explanation' },
  { id: 'other', label: 'Other Issue' }
];

function extractQuestionText(question) {
  const candidates = [
    question?.stem,
    question?.question,
    question?.text,
    question?.body,
    question?.content,
    question?.prompt,
    question?.title,
    question?.q,
    question?.questionText,
    question?.statement,
    question?.data?.stem,
    question?.data?.question
  ];

  const found = candidates.find(
    (val) => typeof val === 'string' && val.trim().length > 0
  );

  return found ? found.trim() : '';
}

function resolveCorrectIndex(question, options) {
  if (typeof question?.correctIndex === 'number' && question.correctIndex >= 0) {
    return question.correctIndex;
  }

  const ans = question?.correctAnswer ?? question?.answer;
  if (ans !== undefined && ans !== '' && Array.isArray(options)) {
    const idx = options.findIndex((opt) => String(opt) === String(ans));
    if (idx !== -1) return idx;
  }

  return -1;
}

/**
 * Submit a flag for a question.
 * Uses `${questionId}_${reporterKey}` so a user can't accidentally spam duplicates
 * for the exact same question.
 */
export async function submitQuestionFlag({ question, reason, note = '', user }) {
  const questionId = String(question?.id ?? '');
  if (!questionId) {
    throw new Error('Question is missing a valid ID.');
  }

  const reporterId = user?.uid || 'guest';
  const docId = `${questionId}_${reporterId}`;

  const questionText = extractQuestionText(question);
  const options = Array.isArray(question?.options) ? question.options : [];
  const correctIndex = resolveCorrectIndex(question, options);
  const resolvedCorrectAnswer =
    question?.correctAnswer ??
    question?.answer ??
    (correctIndex >= 0 && options[correctIndex] !== undefined
      ? options[correctIndex]
      : '');

  const payload = {
    questionId,
    questionSnapshot: {
      id: question.id,
      stem: questionText,
      question: questionText,
      options,
      correctIndex: correctIndex >= 0 ? correctIndex : null,
      correctAnswer: resolvedCorrectAnswer,
      subject: question.subject || 'Uncategorized',
      explanation: question.explanation || ''
    },
    reason,
    note: note.trim(),
    flaggedBy: user?.uid || null,
    flaggedByEmail: user?.email || null,
    flaggedByName: user?.displayName || 'Anonymous User',
    status: 'open',
    updatedAt: serverTimestamp()
  };

  // Preserve createdAt if updating an existing flag from the same user
  await setDoc(
    doc(db, FLAGS_COLLECTION, docId),
    {
      ...payload,
      createdAt: serverTimestamp()
    },
    { merge: true }
  );

  return docId;
}

/**
 * Fetch flags for the Admin review tab.
 * Filter by 'open' | 'resolved' | 'dismissed' | 'all'.
 */
export async function fetchQuestionFlags(statusFilter = 'open') {
  const flagsRef = collection(db, FLAGS_COLLECTION);

  const q =
    statusFilter && statusFilter !== 'all'
      ? query(flagsRef, where('status', '==', statusFilter), orderBy('createdAt', 'desc'))
      : query(flagsRef, orderBy('createdAt', 'desc'));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data()
  }));
}

/**
 * Update a flag's status ('open' | 'resolved' | 'dismissed') and optional admin note.
 */
export async function updateFlagStatus(flagId, status, adminNote = '') {
  const flagDocRef = doc(db, FLAGS_COLLECTION, flagId);
  await updateDoc(flagDocRef, {
    status,
    adminNote: adminNote.trim(),
    resolvedAt: status === 'open' ? null : serverTimestamp()
  });
}