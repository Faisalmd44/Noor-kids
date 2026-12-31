export interface HijriDate {
  year: number;
  /** 1 = Muharram … 9 = Ramadan … 12 = Dhul Hijjah */
  month: number;
  day: number;
}

/** Arithmetical (tabular / "Kuwaiti") Islamic calendar. Accurate to about ±1 day. */
export function tabularHijri(date: Date): HijriDate {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  // Gregorian -> Julian Day Number
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  const jd =
    d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  // JDN -> Hijri
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { year, month, day };
}

let formatter: Intl.DateTimeFormat | null | undefined;

function umalquraFormatter(): Intl.DateTimeFormat | null {
  if (formatter !== undefined) return formatter;
  try {
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });
    formatter = f.resolvedOptions().calendar === 'islamic-umalqura' ? f : null;
  } catch {
    formatter = null;
  }
  return formatter;
}

/** Umm al-Qura date via Intl when the WebView supports it, tabular calculation otherwise. */
export function toHijri(date: Date, offsetDays = 0): HijriDate {
  const shifted = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offsetDays);
  const f = umalquraFormatter();
  if (f) {
    // Format the local calendar day as a UTC instant so the time zone cannot shift it.
    const utc = new Date(Date.UTC(shifted.getFullYear(), shifted.getMonth(), shifted.getDate(), 12));
    const parts = f.formatToParts(utc);
    const get = (type: string) => parseInt(parts.find((p) => p.type === type)?.value ?? '', 10);
    const h = { year: get('year'), month: get('month'), day: get('day') };
    if ([h.year, h.month, h.day].every(Number.isFinite) && h.month >= 1 && h.month <= 12) return h;
  }
  return tabularHijri(shifted);
}

export type SpecialDayId = 'muharram' | 'ramadan' | 'eid-fitr' | 'eid-adha';

/** Which special period (if any) a Hijri date falls in. Eid days take priority over their month. */
export function specialDayFor(h: HijriDate): SpecialDayId | null {
  if (h.month === 10 && h.day <= 3) return 'eid-fitr';
  if (h.month === 12 && h.day >= 10 && h.day <= 13) return 'eid-adha';
  if (h.month === 9) return 'ramadan';
  if (h.month === 1) return 'muharram';
  return null;
}

/** Start of each special period, as Hijri month/day. */
export const SPECIAL_DAY_START: Record<SpecialDayId, { month: number; day: number }> = {
  muharram: { month: 1, day: 1 },
  ramadan: { month: 9, day: 1 },
  'eid-fitr': { month: 10, day: 1 },
  'eid-adha': { month: 12, day: 10 },
};

/** Approximate number of days until a special period starts (0 if it is happening today). */
export function daysUntil(id: SpecialDayId, from: Date, offsetDays = 0, convert = toHijri): number {
  const start = SPECIAL_DAY_START[id];
  for (let i = 0; i <= 400; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    const h = convert(d, offsetDays);
    if (i === 0 && specialDayFor(h) === id) return 0;
    if (h.month === start.month && h.day === start.day) return i;
  }
  return -1;
}

export const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  "Rabi' al-Awwal",
  "Rabi' al-Thani",
  'Jumada al-Ula',
  'Jumada al-Akhirah',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhul Qa'dah",
  'Dhul Hijjah',
] as const;
