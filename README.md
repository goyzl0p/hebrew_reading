# Hebrew · Reading

A reading speed trainer for Hebrew sentences with transliteration checking.

[Open the app](https://goyzl0p.github.io/hebrew_reading) · [Русская версия](README_RU.md)

<img src="screenshot.png" width="320" alt="Reading trainer">

## What is inside

- Reading with niqqud, practice without niqqud, translation, progress.
- A timer, transliteration checking, a mistake list.
- Three sentence levels.

## Quick start

1. Open **Reading** and press **Start**.
2. Read the sentence and type its transliteration in Latin letters.
3. Press **Enter** or **Check**.
4. A clean answer opens the sentence in **Practice**.
5. Open **Progress → Mistakes** to repeat failures.

## Tabs

- **Reading:** niqqud, timer, answer breakdown and translation.
- **Practice:** the same sentence without niqqud.
- **Translation:** four choices, no timer.
- **Progress:** mistakes, statistics, time chart.

## Answer checking

- Accepted: `kh/ch`, `ts/tz`, `th/t`, `ph/f`, `q/k`, `w/v`, `ee/i`, `oo/u`, `ey/ei`, `ay/ai`, `oy/oi`, doubled letters, final `h`, case and punctuation.
- Not accepted: sound confusion `h/ch`, `k/ch`, `z/tz`, `s/sh`, `t/tz`, `b/v`, `p/f`, and one vowel instead of another.
- Three outcomes: **correct**, **almost** (accept or repeat), **wrong**.
- Cyrillic is not accepted.

## Sessions and mistakes

- Session size: 5–30 sentences, 10 by default.
- A mistake returns after 2–4 cards. The third failure removes the sentence from the session.
- A mistake closes after two clean passes in a row.
- **Repeat all** starts a session from the mistake list.

## Settings

- Session size, font, language, theme, start with mistakes.
- Reset progress and clear mistakes.

## For developers

<details>
<summary>Data, transliteration, storage</summary>

Dictionaries live in `js/sentences_easy.js`, `js/sentences_normal.js`, `js/sentences_hard.js`. Fields: `id`, `level`, `he`, `tr`, `ru`, `en`, `words`.

Checks:

```sh
node tests/check-data.mjs
node tests/check-scoring.mjs
```

`localStorage` keys: `hebrew_reading_v1` (progress and settings), `hebrew_theme_v1` (theme).

Transliteration scheme:

| Letter | Latin |
|---|---|
| א, ע | not written |
| ב | b, v without dagesh |
| ג, ד, ז, ט, ל, ס, ק, ר, ת | g, d, z, t, l, s, k, r, t |
| ה | h, not written at the end of a word |
| ו | v; as a vowel u / o |
| ח | ch |
| י | y; as a vowel i |
| כ / ך | k with dagesh, ch without |
| מ / ם, נ / ן | m, n |
| פ / ף | p with dagesh, f without |
| צ / ץ | tz |
| ש | sh; שׂ is s |

Vowels: ַ a, ָ a (o for qamats qatan), ֵ e, ֶ e, ִ i, ֹ o, ֻ u, ְ e or nothing. Dagesh hazaq is not doubled. Prefixes are part of the word: הַבַּיִת → `habayit`.

</details>

## Limits

- Practice shows only sentences passed in reading.
- Speech depends on a system Hebrew voice.
- Progress lives only in the browser.
