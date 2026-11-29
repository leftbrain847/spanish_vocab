# spanish_vocab

Learn every A1–A2 Spanish word through pictures: practical groups, two sentences per word, each drawn as a paper-cut scene, read by Dora or Santa (Kokoro). Tap **¡Lo sé!** and the word locks into a sticker in your album (sorted by level, part of speech or group); stickers come back for spaced review.

## Run
```
node scripts/build.mjs                       # dist/: app, data.json, svg/ scenes, sticker/
pip install -r scripts/audio_requirements.txt && python3 scripts/audio.py   # dist/audio/<voice>/ (needs ffmpeg)
cd dist && python3 -m http.server            # open http://localhost:8000
```

## Test
```
node --test
```

## Add words
Follow `docs/BUILDER_BRIEF.md`: one group = `data/groups/<id>.json` + `scenes/<id>.mjs`, planned in `config/groups.json`. Review with `python3 scripts/sheet.py <id>`.

## Settings
Voices, speeds, review intervals, parts of speech: `config/app.json`. Look (palette, shadows): `PAL` and `STYLE` in `src/kit.mjs`.

## Deployed
- Live: https://leftbrain847.github.io/spanish_vocab/ (`.github/workflows/pages.yml` on every merge to main; audio is built there per group, cached)
- Day snapshot: `2026-11-28 - Spanish Vocab` (frozen; never edited)
