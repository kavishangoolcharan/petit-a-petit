# Petit à petit

A French learning app with no ads, no purchases and no account. It installs on a phone from the browser and works offline.

## What's inside

- **Cartes**: spaced repetition flashcards using FSRS, the scheduler Anki offers. 482 core words in frequency order, nouns coloured by gender (blue masculine, pink feminine), example sentences with audio, and English → French cards once a word sticks.
- **Regarder**: 11 short scenes (A1 to B1) voiced like a film, with tappable subtitles, hidden-by-default English, slow playback, line-by-line shadowing and a comprehension check. A YouTube tab plays any video with French captions, slow-down and A–B loop, and saves phrases you hear as cards.
- **Pratiquer**: gender guessing from noun endings, conjugation (5 tenses, 50 verbs), dictation, speaking practice with speech recognition, a word rain game, English → French word patterns, and tips (pronunciation, false friends, Canadian French).
- **Moi**: progress, settings (accent, voice, speed, daily new words, target retention) and backup/restore.

All progress is stored on the device. Use **Moi › Save backup** before changing phones.

## Install on your phone

Open the site's address on your phone, then:

- **Android (Chrome)**: menu ⋮ › *Add to Home screen* › *Install*.
- **iPhone (Safari)**: Share button › *Add to Home Screen*.

Audio uses the phone's built-in French voice. If you hear no sound, install a French voice:

- Android: Settings › System › Languages › Text-to-speech output › install French.
- iPhone: Settings › Accessibility › Spoken Content › Voices › French.

## Run it locally

Any static file server works, for example:

```
python -m http.server 5180
```

Then open http://localhost:5180. After changing files, bump `VERSION` in `sw.js` so installed copies update.
