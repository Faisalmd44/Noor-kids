import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import type { QuizKind } from '../state/routes';
import { LETTERS } from '../content/letters';
import { DUAS } from '../content/duas';
import { TRIVIA } from '../content/trivia';
import { recordMatchWin, recordQuiz } from '../lib/progress';
import { buildOptions, pickQuestions, scoreQuiz, shuffle } from '../lib/quiz';
import { audio } from '../lib/audioService';
import { letterClip, quizDuaClip, quizTriviaClip } from '../lib/clips';
import type { Lang, T4 } from '../i18n/types';
import { sfx } from '../lib/sfx';
import { AudioButton, Button, Screen, StarRow, Tile, useStopOnLeave } from '../components/ui';
import { Icon, type IconName } from '../components/art/Icon';
import { Glyph } from '../components/art/Glyph';
import { Mascot } from '../components/art/Mascot';

export function Play() {
  const { tr, settings, progress } = useStore();
  const nav = useNav();
  const little = settings.age === 'little';
  const best = (k: string) => progress.quizBest[k];
  const games: { route: Parameters<typeof nav.push>[0]; icon: IconName; label: string; sub: string; color: string; show: boolean }[] = [
    { route: { name: 'match' }, icon: 'letters', label: tr('gMatch'), sub: tr('gMatchDesc'), color: '#fff1a8', show: true },
    { route: { name: 'quiz', kind: 'letters' }, icon: 'sparkle', label: tr('gLetter'), sub: tr('gLetterDesc'), color: '#cdeaff', show: true },
    { route: { name: 'quiz', kind: 'duas' }, icon: 'hands', label: tr('gDua'), sub: tr('gDuaDesc'), color: '#ddd5ff', show: true },
    { route: { name: 'quiz', kind: 'trivia' }, icon: 'trophy', label: tr('gTrivia'), sub: tr('gTriviaDesc'), color: '#c9f2d9', show: true },
  ];
  return (
    <Screen title={tr('playTitle')}>
      <div className="grid grid-cols-2 gap-3.5">
        {games
          .filter((g) => g.show)
          .map((g) => {
            const key = g.route.name === 'quiz' ? g.route.kind : 'match';
            const score = key === 'match' ? undefined : best(key);
            return (
              <Tile
                key={key}
                icon={g.icon}
                label={g.label}
                sub={score !== undefined ? `★ ${score}%` : little ? undefined : g.sub}
                color={g.color}
                big
                onClick={() => nav.push(g.route)}
              />
            );
          })}
      </div>
    </Screen>
  );
}

interface MatchCard {
  key: string;
  pair: string;
  face: string;
  latin: boolean;
}

export function MatchGame() {
  const { tr, settings, award } = useStore();
  const little = settings.age === 'little';
  const pairs = little ? 4 : 6;
  const [round, setRound] = useState(0);
  const cards = useMemo<MatchCard[]>(() => {
    const letters = shuffle(LETTERS).slice(0, pairs);
    return shuffle(
      letters.flatMap((l) => [
        { key: `${l.id}-a`, pair: l.id, face: l.glyph, latin: false },
        little ? { key: `${l.id}-b`, pair: l.id, face: l.glyph, latin: false } : { key: `${l.id}-b`, pair: l.id, face: l.name, latin: true },
      ]),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pairs, little]);
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const won = matched.length === pairs;
  const busy = useRef(false);
  useStopOnLeave();

  useEffect(() => {
    setOpen([]);
    setMatched([]);
    setMoves(0);
  }, [round]);

  useEffect(() => {
    if (won) award((p) => recordMatchWin(p), { message: tr('pairsFound') });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [won]);

  const flip = (c: MatchCard) => {
    if (busy.current || open.includes(c.key) || matched.includes(c.pair)) return;
    sfx.flip();
    const letter = LETTERS.find((l) => l.id === c.pair)!;
    void audio.play(letterClip(letter), { id: 'match' });
    const next = [...open, c.key];
    setOpen(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((k) => cards.find((x) => x.key === k)!);
      busy.current = true;
      if (a.pair === b.pair) {
        window.setTimeout(() => {
          sfx.star();
          setMatched((m) => [...m, a.pair]);
          setOpen([]);
          busy.current = false;
        }, 450);
      } else {
        window.setTimeout(() => {
          sfx.wrong();
          setOpen([]);
          busy.current = false;
        }, 1000);
      }
    }
  };

  return (
    <Screen title={tr('gMatch')}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-lg font-extrabold text-teal">{tr('moves', { n: moves })}</p>
        <Button variant="soft" className="min-h-12 px-4" onClick={() => setRound((r) => r + 1)}>
          <Glyph name="shuffle" size={20} /> {tr('playAgain')}
        </Button>
      </div>
      <div className={`grid gap-3 ${little ? 'grid-cols-2 min-[380px]:grid-cols-4' : 'grid-cols-3 min-[400px]:grid-cols-4'}`}>
        {cards.map((c) => {
          const face = open.includes(c.key) || matched.includes(c.pair);
          const done = matched.includes(c.pair);
          return (
            <button
              key={c.key + round}
              type="button"
              onClick={() => flip(c)}
              aria-label={face ? c.face : '?'}
              className="relative aspect-[3/4] [perspective:800px]"
            >
              <span
                className="absolute inset-0 rounded-[22px] transition-transform duration-300 [transform-style:preserve-3d]"
                style={{ transform: face ? 'rotateY(180deg)' : 'none' }}
              >
                <span className="absolute inset-0 grid place-items-center rounded-[22px] bg-gradient-to-br from-teal to-night shadow-[0_5px_0_rgba(15,34,64,0.35)] [backface-visibility:hidden]">
                  <Icon name="moon" size={44} />
                </span>
                <span
                  className={`absolute inset-0 grid place-items-center rounded-[22px] shadow-[0_5px_0_rgba(43,58,103,0.12)] [backface-visibility:hidden] ${
                    done ? 'bg-mint' : 'bg-white'
                  }`}
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  {c.latin ? (
                    <span className="text-xl font-extrabold">{c.face}</span>
                  ) : (
                    <span className="arabic text-5xl font-bold" style={{ lineHeight: 1.3 }}>
                      {c.face}
                    </span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {won && (
        <div className="mt-6 flex flex-col items-center text-center animate-pop">
          <Mascot mood="cheer" size={120} />
          <p className="text-2xl font-extrabold">{tr('pairsFound')}</p>
          <Button variant="gold" className="mt-3" onClick={() => setRound((r) => r + 1)}>
            {tr('playAgain')}
          </Button>
        </div>
      )}
    </Screen>
  );
}

interface Q {
  id: string;
  prompt: string;
  speak: () => void;
  options: { id: string; label: string; arabic?: boolean; icon?: IconName }[];
  answerId: string;
}

function buildQuiz(kind: QuizKind, age: 'little' | 'young', l: (t: T4) => string, tr: ReturnType<typeof useStore>['tr'], lang: Lang): Q[] {
  const little = age === 'little';
  if (kind === 'letters') {
    const n = little ? 3 : 4;
    return shuffle(LETTERS)
      .slice(0, little ? 5 : 8)
      .map((letter) => ({
        id: letter.id,
        prompt: tr('findLetter', { name: letter.name }),
        speak: () => void audio.play(letterClip(letter), { id: 'quiz' }),
        answerId: letter.id,
        options: buildOptions(letter, LETTERS, n).map((o) => ({ id: o.id, label: o.glyph, arabic: true })),
      }));
  }
  if (kind === 'duas') {
    const pool = DUAS.filter((d) => d.ages.includes(age));
    return shuffle(pool)
      .slice(0, little ? 4 : 6)
      .map((d) => ({
        id: d.id,
        prompt: tr('whichDua', { when: l(d.when) }),
        speak: () => void audio.play(quizDuaClip(d, lang, tr('whichDua', { when: l(d.when) })), { id: 'quiz' }),
        answerId: d.id,
        options: buildOptions(d, pool, 3).map((o) => ({ id: o.id, label: little ? l(o.title) : o.tr, icon: o.icon })),
      }));
  }
  return pickQuestions(TRIVIA, age, little ? 5 : 8).map((q) => {
    const prompt = l(q.prompt);
    return {
      id: q.id,
      prompt,
      speak: () => void audio.play(quizTriviaClip(q.id, lang, prompt), { id: 'quiz' }),
      answerId: '0',
      options: shuffle(q.options.map((o, i) => ({ id: String(i), label: l(o) }))),
    };
  });
}

export function Quiz({ kind }: { kind: QuizKind }) {
  const { tr, l, lang, settings, award } = useStore();
  const [round, setRound] = useState(0);
  const questions = useMemo(
    () => buildQuiz(kind, settings.age, l, tr, lang),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kind, settings.age, lang, round],
  );
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState<ReturnType<typeof scoreQuiz> | null>(null);
  useStopOnLeave();
  const q = questions[i];

  useEffect(() => {
    setI(0);
    setAnswers({});
    setPicked(null);
    setFinished(null);
  }, [round]);

  useEffect(() => {
    if (!q || finished) return;
    const t = window.setTimeout(q.speak, 350);
    return () => window.clearTimeout(t);
  }, [q, finished]);

  const choose = (id: string) => {
    if (picked) return;
    setPicked(id);
    const correct = id === q.answerId;
    if (correct) sfx.success();
    else sfx.wrong();
    const nextAnswers = { ...answers, [q.id]: id };
    setAnswers(nextAnswers);
    window.setTimeout(
      () => {
        setPicked(null);
        if (i + 1 < questions.length) setI(i + 1);
        else {
          const result = scoreQuiz(questions, nextAnswers);
          setFinished(result);
          award((p) => recordQuiz(p, kind, result.percent), {
            message: tr('youGot', { n: result.correct, total: result.total }),
          });
        }
      },
      correct ? 900 : 1600,
    );
  };

  const title = tr(kind === 'letters' ? 'gLetter' : kind === 'duas' ? 'gDua' : 'gTrivia');

  if (finished) {
    return (
      <Screen title={title}>
        <div className="mt-6 flex flex-col items-center rounded-[34px] bg-white p-6 text-center shadow-[0_8px_0_rgba(43,58,103,0.08)]">
          <Mascot mood={finished.stars >= 2 ? 'cheer' : 'happy'} size={150} />
          <StarRow count={finished.stars} size={52} />
          <p className="mt-3 text-2xl font-extrabold">{tr('youGot', { n: finished.correct, total: finished.total })}</p>
          <p className="mt-1 text-lg font-bold text-teal">{finished.stars >= 2 ? tr('buddyCheer1') : tr('buddyTry')}</p>
          <Button variant="gold" className="mt-5 w-full" onClick={() => setRound((r) => r + 1)}>
            <Glyph name="repeat" size={22} /> {tr('playAgain')}
          </Button>
        </div>
      </Screen>
    );
  }

  if (!q) return <Screen title={title}>{null}</Screen>;

  return (
    <Screen title={title}>
      <div className="mb-3 h-3 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      <p className="text-center font-extrabold text-teal">{tr('question', { n: i + 1, total: questions.length })}</p>
      <div key={q.id} className="mt-3 flex items-center gap-3 rounded-[30px] bg-white p-4 shadow-[0_6px_0_rgba(43,58,103,0.08)] animate-slide-up">
        <Mascot mood="think" size={76} />
        <p className="flex-1 text-xl font-extrabold leading-snug">{q.prompt}</p>
        <AudioButton id="quiz" size={52} label={tr('play')} onPlay={q.speak} />
      </div>
      <div className={`mt-4 grid gap-3 ${q.options.length === 4 || q.options[0]?.arabic ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {q.options.map((o) => {
          const isAnswer = o.id === q.answerId;
          const state = picked ? (isAnswer ? 'right' : o.id === picked ? 'wrong' : 'idle') : 'idle';
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => choose(o.id)}
              className={`flex min-h-[76px] items-center justify-center gap-3 rounded-[26px] px-4 py-3 text-center font-extrabold tactile transition-colors ${
                state === 'right' ? 'bg-[#7fe0b0] animate-pop' : state === 'wrong' ? 'bg-[#ffc2c7] animate-wiggle' : 'bg-white'
              }`}
            >
              {o.icon && <Icon name={o.icon} size={44} />}
              {o.arabic ? (
                <span className="arabic text-6xl" style={{ lineHeight: 1.3 }}>
                  {o.label}
                </span>
              ) : (
                <span className="text-lg leading-snug" dir="auto">
                  {o.label}
                </span>
              )}
              {state === 'right' && <Glyph name="check" size={26} className="text-[#1d7a52]" />}
            </button>
          );
        })}
      </div>
      <p className="mt-4 h-8 text-center text-xl font-extrabold" aria-live="polite">
        {picked ? (picked === q.answerId ? tr('correct') : tr('oops')) : ''}
      </p>
    </Screen>
  );
}
