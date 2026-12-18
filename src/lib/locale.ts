import * as fr from '../content/site';
import * as en from '../content/en';

export const isEnglish = (url: URL) => /^\/en(?:\/|$)/.test(url.pathname);
export const contentFor = (url: URL) => isEnglish(url) ? en : fr;
