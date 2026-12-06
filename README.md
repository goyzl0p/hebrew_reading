# Hebrew · Reading — Reading Speed Trainer

[Open the app](https://websamurai01.github.io/hebrew_reading) · [Русская версия](README_RU.md)

An offline trainer for reading Hebrew sentences and writing their transliteration in Latin letters. It measures reading speed, checks the answer with tolerance for different transliteration habits, and keeps a list of mistakes that closes itself after two clean passes.

---

## Quick start

1. [Open the app](https://websamurai01.github.io/hebrew_reading)
2. Open the **Reading** tab and press **Start**.
3. Read the vocalised sentence and type its transliteration in Latin letters.
4. Press **Enter** or **Check**.
5. A clean answer moves the sentence into the **Training** pool, where the same sentence appears without niqqud.
6. Open **Progress → Mistakes** to repeat what went wrong.

No installation, no build step, no internet connection is required. The interface starts in Russian; switch to English with the 🇺🇸 flag.

---

## Tabs

### Reading

- The card shows one sentence with full niqqud.
- The stopwatch starts when the card appears and stops on submit. The time is not shown while you read.
- After the answer the card flips: the sentence, your answer, the reference transliteration, the translation, and a word-by-word glossary.
- A clean answer unlocks the sentence in **Training**.
- The 🔊 button speaks the sentence with the system Hebrew voice.

### Training

- Contains only the sentences already passed in Reading.
- The same sentence is shown without niqqud: you have to recall the vowels yourself.
- Same task, same scoring, same stopwatch.

### Translation

- A Hebrew sentence and four translations. One is correct, three are taken from other sentences of the same level.
- No timer and no typing: this tab checks that you understood the sentence, not only decoded it.
- The result is counted separately and does not affect reading progress.

### Progress

- **Mistakes** — every sentence that is still failing, with the mode, the failure count and two buttons: repeat one or remove.
- **Statistics** — a time chart, sentences read, sentences passed in training, accuracy, average and best time, error types, and the five hardest sentences.

### Time chart

- Shows the average time of a clean first attempt per day for the last 30 days.
- Two lines: reading with niqqud and training without it. Training is slower, so the lines are kept apart.
- Days without attempts are skipped, so the line connects only days with data.
- The chart starts with the first new attempt. Attempts made before this version are in the totals but not on the chart.
- The attempt log keeps the last 800 clean first attempts.

---

## Answer scoring

The answer is compared with the reference transliteration after normalisation.

### What is forgiven

| You write | Treated as |
|---|---|
| `kh` | `ch` |
| `ts` | `tz` |
| `th` | `t` |
| `ph` | `f` |
| `q` | `k` |
| `w` | `v` |
| `ee` | `i` |
| `oo` | `u` |
| `ey` | `ei` |
| `ay` | `ai` |
| `oy` | `oi` |
| a doubled letter | one letter |
| a final `h` after a vowel | dropped (`tora` = `torah`) |
| case, hyphens, apostrophes, punctuation | ignored |

### What is not forgiven

Confusing different sounds is a real reading error and is never accepted:

- `h` against `ch` (ה against ח or כ);
- `k` against `ch`;
- `z` against `tz`;
- `s` against `sh`;
- `t` against `tz`;
- `b` against `v`;
- `p` against `f`;
- one vowel against another.

### Three outcomes

- **Correct** — every word matches exactly after normalisation.
- **Almost** — every word is within a small edit distance: 0 for words up to 3 letters, 1 up to 6 letters, 2 for longer words. The card shows which letters differ and asks you to choose **Accept** or **Repeat**. An accepted answer is marked as almost in the statistics.
- **Wrong** — at least one word is too far. The sentence returns later in the session.

A different number of words is compared as one string, so a missing or extra space does not produce a false failure.

Cyrillic input is rejected with a hint and is not scored.

---

## Sessions

- The session size is set in **Settings**: 5, 10, 15, 20, 25 or 30 sentences. The default is 10.
- A new session starts with up to three mistakes, then new sentences, then a review if nothing new is left.
- A wrong answer returns two to four cards later, not at the end of the session.
- A third failure removes the sentence from the session and adds it to the result list.
- The session ends when every chosen sentence is passed.
- Time is recorded for every attempt, but only clean first attempts count for the average and the record.
- Time stops while the browser tab is hidden.

---

## Mistakes

- A sentence enters the list after a failure and leaves it after two clean passes in a row.
- **Repeat all** starts a session from the list in the mode where the mistakes happened.
- **Remove** clears the record by hand.
- **Clear mistakes** in Settings clears the whole list and keeps the passed sentences.

### Error types

Every failure is classified:

| Type | Meaning |
|---|---|
| Vowels | a vowel letter differs |
| Consonants | a consonant letter differs |
| Typos | letters swapped, one letter added or missing |
| Words | the word is not recognised at all |

Typos still return the sentence, but they are counted separately, so the statistics show real reading errors.

---

## Transliteration scheme

The dictionaries use this scheme. The app accepts the variations listed above.

| Letter | Latin |
|---|---|
| א | not written |
| ב | b, or v without dagesh |
| ג | g |
| ד | d |
| ה | h, not written at the end of a word |
| ו | v, or u / o as a vowel |
| ז | z |
| ח | ch |
| ט | t |
| י | y, or i as a vowel |
| כ / ך | k with dagesh, ch without |
| ל | l |
| מ / ם | m |
| נ / ן | n |
| ס | s |
| ע | not written |
| פ / ף | p with dagesh, f without |
| צ / ץ | tz |
| ק | k |
| ר | r |
| ש | sh; שׂ is s |
| ת | t |

Vowels: ַ a, ָ a (o for kamatz katan), ֵ e, ֶ e, ִ i, ֹ o, ֻ u, ְ e or nothing, ֲ a, ֱ e, ֳ o. Dagesh hazak is not doubled.

Prefixes are part of the word: הַבַּיִת is `habayit`.

---

## Fonts

The **Print / Cursive** chips above the card switch the Hebrew typeface. The choice is saved.

- Print uses Noto Serif Hebrew.
- Cursive uses Gveret Levin, with Playpen Sans Hebrew and Noto Serif Hebrew as fallbacks.

---

## Interface language

The 🇷🇺 and 🇺🇸 flags switch the interface and the language of the translations and glosses. The choice is saved.

---

## Dark theme

The 🌙 / ☀️ button switches the theme. The theme is saved under the shared key `hebrew_theme_v1`, so the other Hebrew apps use the same setting. It follows the system theme on first launch.

---

## Saving and reset

Saved data:

- per-sentence progress for reading and training;
- failure counters, streaks and error types;
- best and average times;
- the attempt log behind the time chart;
- translation statistics;
- session size, font, language and the mistake-first setting.

### `localStorage` keys

| Key | Purpose |
|---|---|
| `hebrew_reading_v1` | settings, progress, statistics and the attempt log |
| `hebrew_theme_v1` | theme (shared with the other Hebrew apps) |

**Reset progress** in Settings clears everything except the settings. **Clear mistakes** clears only the mistake records. Both ask for confirmation.

---

## Adding sentences

Dictionaries live in `js/`:

- `js/sentences_easy.js` → `window.SENTENCES_EASY`
- `js/sentences_normal.js` → `window.SENTENCES_NORMAL`
- `js/sentences_hard.js` → `window.SENTENCES_HARD`

Each entry:

```js
{
  id: 'easy-001',
  level: 'easy',
  he: 'הוּא צָמֵא.',
  tr: 'hu tzame',
  ru: 'Он хочет пить.',
  en: 'He is thirsty.',
  words: [
    { he: 'הוּא', tr: 'hu', ru: 'он', en: 'he' },
    { he: 'צָמֵא', tr: 'tzame', ru: 'хочет пить', en: 'thirsty' }
  ]
}
```

Rules:

- `he` holds full niqqud; the training view strips it at runtime;
- `words[].he` joined by spaces equals `he` without the final punctuation;
- `tr` equals the `words[].tr` values joined by spaces;
- `id` is unique across all files.

Run the checker after editing a dictionary:

```sh
node tests/check-data.mjs
```

The script tag for every dictionary is already in `index.html`, so a new file only needs to be dropped into `js/`.

---

## Tips

- Read the sentence once, then type. Do not translate word by word.
- Switch to Cursive after the print form feels easy: real texts are often handwritten.
- Do not accept almost-answers that were really a different word.
- Repeat mistakes before starting a new session; they are the cheapest progress.
- Use the translation tab after a reading session to check that the meaning landed.

---

## FAQ

**Why is there no live timer?**
A ticking clock pulls attention away from reading. The time is measured and shown in the result and in the statistics.

**Why was a correct answer marked as almost?**
The transliteration differs from the reference by one or two letters. If the meaning is the same, press Accept; the answer is counted with a note.

**Why is my answer rejected although the pronunciation is right?**
Check the pairs that are never merged: h against ch, z against tz, s against sh. They are different letters and different sounds.

**The training tab is empty.**
It only shows sentences already passed in Reading. Pass a few sentences first.

**Does it work offline?**
Yes, except the web fonts. Without a network the system Hebrew font is used.

**No speech on desktop.**
The browser or system has no Hebrew voice. On Linux, `speech-dispatcher` is often required. The app works without speech.

**Progress disappeared in a private window.**
`localStorage` is blocked there, so progress does not survive closing the tab.

---

## Technical notes

- No dependencies, no build step: `index.html`, `css/style.css`, `js/*.js`.
- Vanilla JavaScript, modern Chrome, Edge, Firefox, Safari and mobile browsers.
- `js/normalize.js` holds the scoring, `js/store.js` the storage, `js/app.js` the UI and the session engine.
- Checks: `node tests/check-data.mjs` for dictionaries, `node tests/check-scoring.mjs` for the scoring rules.
