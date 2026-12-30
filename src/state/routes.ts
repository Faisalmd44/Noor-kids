export type QuizKind = 'letters' | 'duas' | 'trivia';

export type Route =
  | { name: 'home' }
  | { name: 'qaida' }
  | { name: 'trace'; id: string }
  | { name: 'surahs' }
  | { name: 'surah'; id: string; bedtime?: boolean }
  | { name: 'duas' }
  | { name: 'dua'; id: string; bedtime?: boolean }
  | { name: 'adab' }
  | { name: 'stories' }
  | { name: 'story'; id: string; bedtime?: boolean }
  | { name: 'guides' }
  | { name: 'guide'; id: 'wudu' | 'salah' }
  | { name: 'play' }
  | { name: 'match' }
  | { name: 'quiz'; kind: QuizKind }
  | { name: 'coloring' }
  | { name: 'color'; id: string }
  | { name: 'deeds' }
  | { name: 'rewards' }
  | { name: 'bedtime' }
  | { name: 'special' }
  | { name: 'parents' };

export type RouteName = Route['name'];
