# Petit à petit

A French course and practice app with no ads, no purchases and no account. It installs on a phone from the browser and works offline.

## What's inside

- **Leçons**: 26 short lessons from zero to B1, following *The Complete French Guide: A1 to C1 for TCF Canada*. Each lesson teaches first (explanations, tables, examples you can hear), then asks questions on exactly what it taught. Missed questions come back at the end of the lesson. Lessons unlock in order; you can open one early if you want.
- **Native audio**: single words and set phrases play real recordings by native speakers (Québécois or French, to match your accent setting), from Lingua Libre and Wiktionary volunteers on Wikimedia Commons. About 80% of the course's words have one. Sentences use the phone's own French voice.
- **Cartes**: spaced repetition flashcards (FSRS). Words enter your cards when you finish the lesson that teaches them.
- **Regarder**: 11 short voiced scenes (A1 to B1) with tap-to-translate subtitles and a comprehension check, each marked with the lesson that prepares you for it. A YouTube tab plays any video with French captions and lets you save phrases as cards.
- **Pratiquer**: gender, conjugation, dictation, speaking, a word game and English → French word patterns. Each drill opens after the lesson that teaches what it needs; the conjugation drill only uses the tenses and verbs you've been taught.
- **Moi** (gear icon on the home screen): progress, settings, voice help, backup/restore and credits for the recordings.

All progress is stored on the device. Use **Moi › Save backup** before changing phones.

## Install on your phone

Open the site's address on your phone, then:

- **Android (Chrome)**: menu ⋮ › *Add to Home screen* › *Install*.
- **iPhone (Safari)**: Share button › *Add to Home Screen*.

For natural-sounding sentences, install a good French voice:

- iPhone: Settings › Accessibility › Spoken Content › Voices › French, then a Premium or Enhanced voice.
- Android: Settings › search “Text-to-speech” › Google › Install voice data › French.

## Credits

Word recordings: Lingua Libre and Wiktionary contributors, via Wikimedia Commons, under CC0, CC BY and CC BY-SA licences. The full list of speakers is in the app under Moi.

## Run it locally

Any static file server works, for example:

```
python -m http.server 5180
```

Then open http://localhost:5180. After changing files, bump `VERSION` in `sw.js` so installed copies update.
