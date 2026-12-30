import { describe, expect, it } from 'vitest';
import { LANGS, type T4 } from '../src/i18n/types';
import { BADGE_TEXT, S } from '../src/i18n/strings';
import { BADGE_RULES } from '../src/lib/badges';
import { SURAHS, AYAT_UL_KURSI } from '../src/content/surahs';
import { DUAS } from '../src/content/duas';
import { ADAB, DEEDS, deedsForAge } from '../src/content/adab';
import { STORIES } from '../src/content/stories';
import { WUDU, SALAH } from '../src/content/guides';
import { TRIVIA } from '../src/content/trivia';
import { SPECIAL_DAYS } from '../src/content/specialDays';
import { COLORING_PAGES } from '../src/content/coloring';

const complete = (t: T4, where: string) => {
  for (const l of LANGS) expect(t[l]?.trim().length, `${where} [${l}]`).toBeGreaterThan(0);
};

describe('translations are complete in all four languages', () => {
  it('UI strings', () => {
    for (const [k, v] of Object.entries(S)) complete(v, `S.${k}`);
  });
  it('every badge has a name and description', () => {
    for (const b of BADGE_RULES) {
      complete(BADGE_TEXT[b.id].name, b.id);
      complete(BADGE_TEXT[b.id].desc, b.id);
    }
  });
  it('surahs, duas, stories, guides, adab, deeds, trivia, special days', () => {
    for (const s of [...SURAHS, AYAT_UL_KURSI]) {
      complete(s.title, s.id);
      expect(s.ayahs.length).toBeGreaterThan(0);
      s.ayahs.forEach((a, i) => {
        expect(a.ar.length).toBeGreaterThan(0);
        expect(a.tr.length).toBeGreaterThan(0);
        complete(a.meaning, `${s.id}:${i + 1}`);
      });
    }
    for (const d of DUAS) [d.title, d.when, d.meaning].forEach((t) => complete(t, d.id));
    for (const st of STORIES) {
      complete(st.title, st.id);
      complete(st.moral, st.id);
      st.pages.forEach((p, i) => complete(p.text, `${st.id} p${i + 1}`));
    }
    for (const g of [WUDU, SALAH]) {
      complete(g.title, g.id);
      g.steps.forEach((s, i) => [s.title, s.text].forEach((t) => complete(t, `${g.id} step ${i + 1}`)));
    }
    for (const c of ADAB) [c.title, c.text].forEach((t) => complete(t, c.id));
    for (const d of DEEDS) complete(d.label, d.id);
    for (const q of TRIVIA) {
      complete(q.prompt, q.id);
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      q.options.forEach((o) => complete(o, q.id));
    }
    for (const d of SPECIAL_DAYS) [d.title, d.when, ...d.points].forEach((t) => complete(t, d.id));
  });
});

describe('content shape', () => {
  it('has the expected surahs with correct ayah counts', () => {
    const counts = Object.fromEntries(SURAHS.map((s) => [s.id, s.ayahs.length]));
    expect(counts).toEqual({ fatiha: 7, ikhlas: 4, falaq: 5, nas: 6, kawthar: 3, asr: 3, kafirun: 6, nasr: 3 });
  });
  it('ids are unique', () => {
    for (const list of [SURAHS, DUAS, STORIES, ADAB, DEEDS, TRIVIA, COLORING_PAGES]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
  it('includes the required duas and special days', () => {
    const ids = DUAS.map((d) => d.id);
    for (const id of ['wake', 'sleep', 'eat-before', 'eat-after', 'toilet-in', 'toilet-out', 'travel']) expect(ids).toContain(id);
    expect(SPECIAL_DAYS.map((d) => d.id).sort()).toEqual(['eid-adha', 'eid-fitr', 'muharram', 'ramadan']);
  });
  it('every age group has content and deeds', () => {
    for (const age of ['little', 'young'] as const) {
      expect(SURAHS.filter((s) => s.ages.includes(age)).length).toBeGreaterThan(0);
      expect(STORIES.filter((s) => s.ages.includes(age)).length).toBeGreaterThan(0);
      expect(STORIES.filter((s) => s.bedtime && s.ages.includes(age)).length).toBeGreaterThan(0);
      expect(TRIVIA.filter((q) => q.ages.includes(age)).length).toBeGreaterThanOrEqual(5);
      expect(deedsForAge(age).length).toBeGreaterThanOrEqual(4);
    }
  });
});
