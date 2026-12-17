
const DAY_MS = 86_400_000;
/** Duration of pregnancy counted from the last menstrual period: 280 days (40 weeks). */
export const PREGNANCY_DAYS = 280;
/** Above this the dates are almost certainly wrong, so no result is shown. */
export const MAX_PLAUSIBLE_DAYS = 44 * 7;

export type GestationalError =
  | "invalid_date"
  | "future_date"
  | "invalid_age"
  | "implausible";

export interface GestationalAge {
  totalDays: number;
  weeks: number;
  days: number;
  /** Estimated due date as YYYY-MM-DD. */
  dueDate: string;
}

export type GestationalOutcome =
  | { ok: true; result: GestationalAge }
  | { ok: false; error: GestationalError };

/** Parses YYYY-MM-DD as a calendar day (UTC midnight), rejecting impossible dates. */
export function parseIsoDate(text: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim());
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const time = Date.UTC(year, month - 1, day);
  const date = new Date(time);
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return time;
}

export function toIsoDate(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

/** YYYY-MM-DD to DD/MM/AAAA. */
export function formatDateBr(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}/${month}/${year}`;
}

function build(totalDays: number, dueTime: number): GestationalOutcome {
  if (totalDays > MAX_PLAUSIBLE_DAYS) return { ok: false, error: "implausible" };
  return {
    ok: true,
    result: {
      totalDays,
      weeks: Math.floor(totalDays / 7),
      days: totalDays % 7,
      dueDate: toIsoDate(dueTime),
    },
  };
}

/** By last menstrual period: age = today − LMP; due date = LMP + 280 days. */
export function gestationalAgeByLmp(lmpIso: string, todayIso: string): GestationalOutcome {
  const lmp = parseIsoDate(lmpIso);
  const today = parseIsoDate(todayIso);
  if (lmp === null || today === null) return { ok: false, error: "invalid_date" };
  if (lmp > today) return { ok: false, error: "future_date" };
  return build(Math.round((today - lmp) / DAY_MS), lmp + PREGNANCY_DAYS * DAY_MS);
}

/** By ultrasound: age = age at the exam + days since the exam; due date = exam + (280 − age at exam). */
export function gestationalAgeByUltrasound(
  examIso: string,
  weeksAtExam: number,
  daysAtExam: number,
  todayIso: string,
): GestationalOutcome {
  const exam = parseIsoDate(examIso);
  const today = parseIsoDate(todayIso);
  if (exam === null || today === null) return { ok: false, error: "invalid_date" };
  if (exam > today) return { ok: false, error: "future_date" };
  if (
    !Number.isInteger(weeksAtExam) ||
    !Number.isInteger(daysAtExam) ||
    weeksAtExam < 0 ||
    weeksAtExam > 42 ||
    daysAtExam < 0 ||
    daysAtExam > 6 ||
    weeksAtExam * 7 + daysAtExam === 0
  ) {
    return { ok: false, error: "invalid_age" };
  }
  const atExam = weeksAtExam * 7 + daysAtExam;
  const elapsed = Math.round((today - exam) / DAY_MS);
  return build(atExam + elapsed, exam + (PREGNANCY_DAYS - atExam) * DAY_MS);
}
