# Petit à petit

Language courses and practice with no ads, no purchases and no account. It installs on a phone from the browser and works offline, and it can also be built as an Android or iPhone app (see `native/`).

## Languages

French (57 lessons) and Norwegian (52 lessons) both run from A1 to C1, with graded texts and timed speaking and writing tasks. Thirteen more languages have a beginner course of 12 lessons each: Spanish, Portuguese (Brazil), Italian, German, Dutch, Swedish, Danish, Russian, Mandarin Chinese, Japanese, Korean, Arabic (Modern Standard) and Hindi. Each language keeps its own lessons, flashcards, streak and settings; switch with the button at the top of the home screen. Languages with their own script show how to read every word in Latin letters, teach the script early, and accept typed answers in either form.

Each beginner course has about 150 words (64% with a recording by a native speaker, from 9% in Danish to 98% in Russian), 120 questions, two voiced scenes and the drills that make sense for that language. Norwegian has 689 words (39% with a recording), 607 questions, eight scenes and 19 texts; its genders and verb forms were checked against [Bokmålsordboka](https://ord.uib.no). They live in `js/packs/`, one compact file per language; `js/packs/build.js` explains the format and turns a pack into lessons, flashcards and questions. To add a language, add a pack, list it in `js/lang.js`, and add both files to `sw.js`.

## What's inside

Everything below exists for French; the other languages have all of it except the graded texts, the word patterns and tips, and the TCF drill.

- **Leçons**: 57 short lessons in 7 levels, from zero to the edge of C1, following *The Complete French Guide: A1 to C1 for TCF Canada*. Each lesson teaches first (explanations, tables, examples you can hear), then asks questions on exactly what it taught. Missed questions come back at the end of the lesson. Lessons unlock in order; you can open one early if you want. Levels 5 to 7 cover B1 to C1 grammar and style, plus the TCF speaking and writing tasks.
- **Native audio**: single words and set phrases play real recordings by native speakers (Québécois or French, to match your accent setting), from Lingua Libre and Wiktionary volunteers on Wikimedia Commons. Most of the course's words have one. Sentences use the phone's own French voice.
- **Cartes**: spaced repetition flashcards (FSRS). Words enter your cards when you finish the lesson that teaches them.
- **Regarder**: 11 short voiced scenes (A1 to B1) with tap-to-translate subtitles and a comprehension check, each marked with the lesson that prepares you for it. **Lire** has 20 graded texts from A1 to C1 in TCF formats (posters, emails, announcements, articles, editorials, fiction) with questions; « Listen first » hides the text for listening practice. A YouTube tab plays any video with French captions and lets you save phrases as cards.
- **Pratiquer**: gender, conjugation (including the plus-que-parfait and subjunctive), dictation, speaking, a word game, English → French word patterns, and timed TCF Canada speaking and writing prompts with a word counter. Each drill opens after the lesson that teaches what it needs; the conjugation drill only uses the tenses and verbs you've been taught.
- **Settings** (gear icon on the home screen, *Moi* in French): progress, settings, voice help, backup/restore and credits for the recordings.

All progress is stored on the device. Use **Settings › Save backup** before changing phones; one backup holds every language.

## Install on your phone

Open the site's address on your phone, then:

- **Android (Chrome)**: menu ⋮ › *Add to Home screen* › *Install*.
- **iPhone (Safari)**: Share button › *Add to Home Screen*.

For natural-sounding sentences, install a good French voice:

- iPhone: Settings › Accessibility › Spoken Content › Voices › French, then a Premium or Enhanced voice.
- Android: Settings › search “Text-to-speech” › Google › Install voice data › French.

## Android and iPhone apps

`native/` wraps the same files with [Capacitor](https://capacitorjs.com). In the app, speech and the microphone use the phone's own engines through plugins, and backups go through the share sheet. GitHub Actions (`.github/workflows/`) builds both apps on every push and opens them on an Android emulator and an iPhone simulator to check they work.

- **Android**: a signed `petit-a-petit.apk` is published as a GitHub release once the signing key is stored as the repository secrets `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD` and `ANDROID_KEY_ALIAS`. Keep the key itself private: every update must be signed with it.
- **iPhone**: installing on a real iPhone needs an Apple Developer account to sign the app.

## Credits

Word recordings: Lingua Libre and Wiktionary contributors, via Wikimedia Commons, under CC0, CC BY and CC BY-SA licences. The full list of speakers is in the app under Moi.

## Run it locally

Any static file server works, for example:

```
python -m http.server 5180
```

Then open http://localhost:5180. After changing files, bump `VERSION` in `sw.js` so installed copies update.
