/**
 * Word goals and auto-save (browser-local only).
 *
 * - Auto-save: the counter text is saved to localStorage as the user types
 *   (debounced in the component). It never leaves the device — there is no
 *   server — and the Clear button deletes the saved copy. The privacy page
 *   and the home FAQ say exactly this.
 * - Word goals: the user sets a target word count; progress is shown as a
 *   percentage and a "words to go" count. The goal is saved to localStorage
 *   too, so it survives a reload.
 *
 * Storage access goes through the tiny `TextStore` interface (a subset of
 * the DOM Storage API) so these helpers are testable in Node with a plain
 * object — see goals.test.ts. All access is guarded: a storage that throws
 * (private mode, disabled storage) is treated as empty, never as a crash.
 */

export const TEXT_STORAGE_KEY = 'jwc:counter-text-v1';
export const GOAL_STORAGE_KEY = 'jwc:word-goal-v1';
/** Goals above this are rejected as input mistakes, not real targets. */
export const MAX_GOAL_WORDS = 1_000_000;

export interface TextStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function safeGet(store: TextStore | null | undefined, key: string): string | null {
  if (!store) return null;
  try {
    return store.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(
  store: TextStore | null | undefined,
  key: string,
  value: string,
): void {
  if (!store) return;
  try {
    store.setItem(key, value);
  } catch {
    // Storage full or unavailable (private mode): auto-save is best-effort.
  }
}

function safeRemove(store: TextStore | null | undefined, key: string): void {
  if (!store) return;
  try {
    store.removeItem(key);
  } catch {
    // Best-effort.
  }
}

/** The saved counter text, or '' when nothing was saved. */
export function loadSavedText(store: TextStore | null | undefined): string {
  return safeGet(store, TEXT_STORAGE_KEY) ?? '';
}

/** Save the counter text (empty text clears the saved copy). */
export function saveText(
  store: TextStore | null | undefined,
  text: string,
): void {
  if (text === '') safeRemove(store, TEXT_STORAGE_KEY);
  else safeSet(store, TEXT_STORAGE_KEY, text);
}

/** Delete the saved counter text. */
export function clearSavedText(store: TextStore | null | undefined): void {
  safeRemove(store, TEXT_STORAGE_KEY);
}

/** The saved word goal, or null when none was saved (or it is invalid). */
export function loadSavedGoal(
  store: TextStore | null | undefined,
): number | null {
  const raw = safeGet(store, GOAL_STORAGE_KEY);
  if (raw === null) return null;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= MAX_GOAL_WORDS ? n : null;
}

/** Save a word goal, or clear it when null. */
export function saveGoal(
  store: TextStore | null | undefined,
  goal: number | null,
): void {
  if (goal === null) safeRemove(store, GOAL_STORAGE_KEY);
  else safeSet(store, GOAL_STORAGE_KEY, String(goal));
}

/**
 * Parse a goal typed into the goal input: whole digits only, 1 to
 * MAX_GOAL_WORDS. Returns null for empty, non-numeric or out-of-range input.
 */
export function parseGoalInput(value: string): number | null {
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const n = Number(trimmed);
  if (!Number.isInteger(n) || n < 1 || n > MAX_GOAL_WORDS) return null;
  return n;
}

export interface GoalProgress {
  words: number;
  goal: number;
  /** Whole percent, capped at 100. */
  percent: number;
  /** Words still to go (0 once the goal is reached). */
  remaining: number;
  reached: boolean;
}

/** Progress towards a word goal. Returns null for an invalid goal. */
export function goalProgress(words: number, goal: number): GoalProgress | null {
  if (!Number.isFinite(words) || !Number.isFinite(goal)) return null;
  if (goal < 1 || words < 0) return null;
  const reached = words >= goal;
  return {
    words,
    goal,
    percent: Math.min(100, Math.floor((words / goal) * 100)),
    remaining: reached ? 0 : goal - words,
    reached,
  };
}
