import { en } from './en';
import { de } from './de';

export const dictionaries = { en, de };
export type Lang = keyof typeof dictionaries;

export const t = (lang: Lang) => dictionaries[lang];

/** Path prefix for a language: "" for English, "/de" for German. */
export const prefix = (lang: Lang) => (lang === 'en' ? '' : '/de');

/** Same page in the other language, e.g. "/imprint" <-> "/de/imprint". */
export const localePath = (path: string, lang: Lang) => {
  const clean = path.replace(/^\/de(?=\/|$)/, '') || '/';
  return lang === 'en' ? clean : `/de${clean === '/' ? '/' : clean}`;
};
