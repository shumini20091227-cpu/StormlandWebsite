import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { zh } from "./dictionaries/zh";

const dictionaries = { zh, en };

export type Dictionary = typeof zh;
export type AuthCopy = Dictionary["auth"];
export type NewsletterCopy = Dictionary["newsletter"];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
