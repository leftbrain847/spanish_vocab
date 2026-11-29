# Builder brief: one group of words, end to end

You build ONE group from `config/groups.json`: its words, two sentences per word, and a paper-cut scene for every sentence. J reviews by looking at the scenes on his phone. Earlier rounds were rejected as **lazy**: bare stick chairs on an empty wall, food drawn as coloured circles. The bar below is the job.

## Files you own (touch nothing else)
- `data/groups/<id>.json`
- `scenes/<id>.mjs`
Do not edit `src/kit.mjs`, config, tests, the app or workflows. If you need a helper the kit lacks, write it at the top of your own scenes file.

## Words
- Take the words in your group's `scope`, then add closely related A1–A2 words until you reach `target` (±5).
- **No duplicates across groups.** A word belongs to the FIRST group in `config/groups.json` whose scope lists it. Skip words listed in an earlier group's scope. Before adding a word that is not in your own scope, check that no other group's scope lists it.
- Cover the parts of speech your group naturally has (nouns, verbs, adjectives, adverbs, pronouns, prepositions, conjunctions, articles, determiners, numbers, question words, interjections, set phrases). Do not make a nouns-only group.
- Spain or Latin American Spanish is fine; keep it neutral where you can (e.g. `el coche` vs `el carro`: pick one and stay consistent).

`data/groups/<id>.json`:
```json
{ "words": [
  { "id": "debajo_de", "w": "debajo de", "pos": "preposition", "level": "A1", "en": "under, below",
    "s": [
      { "es": "El gato está debajo de la mesa.", "en": "The cat is under the table.", "key": "debajo de" },
      { "es": "Mis zapatos están debajo de la cama.", "en": "My shoes are under the bed.", "key": "debajo de" } ] } ] }
```
- `id`: lowercase_with_underscores, ASCII (ñ → n, accents dropped), unique.
- `w`: the headword as taught. Nouns WITH article (`el pan`, `la mano`). Verbs as infinitive.
- `pos`: one of the keys in `config/app.json` → `pos`.
- `s`: exactly 2 sentences, both short (4–10 words), A1–A2, natural, correct. `key` is the exact text in `es` to highlight (a conjugated form is fine: `come` for comer). Sentence 2 must show a **different situation** from sentence 1 (another place, person or object), not a rewording.

## Scenes
`scenes/<id>.mjs` exports one function per sentence, keyed `<wordId>_1` and `<wordId>_2`:
```js
export default {
  debajo_de_1: (k) => ({
    bg: k.bg.kitchen(),
    subj: k.table(40, 120, 220, 108) + k.cat(150, 236, .95, k.PAL.orange) + k.cup(90, 120, k.PAL.red2),
  }),
  ...
};
```
- `bg` is the setting (never part of the sticker). `subj` is what the learner keeps as the sticker for sentence 1: the thing that carries the meaning, plus what it needs to make sense (a cat under a table keeps the table).
- Draw with the kit in `src/kit.mjs`: `k.P / C / E / R / L` (paper pieces), `k.D(...)` and `k.line(...)` for details that must not appear in the sticker border, `k.person({...})` (moods, arms, legs, hair, age, glasses...), `k.head`, `k.cat`, `k.dog`, `k.bird`, `k.fish`, `k.table`, `k.chair`, `k.sofa`, `k.bed`, `k.door`, `k.lamp`, `k.plant`, `k.tree`, `k.clock`, `k.book`, `k.cup`, `k.plate`, `k.ball`, `k.car`, `k.food.*`, and backgrounds `k.bg.room / living / kitchen / bedroom / outdoor / street / park / beach / classroom / store / night / halo`. Read the file once before you start.
- Colours from `k.PAL` only. Canvas is 300×300; the floor line is about y=236.

### The quality bar (every scene)
1. **The meaning is obvious without the text.** Someone who sees only the picture should guess the sentence. Test it on your contact sheet.
2. **A real setting:** a background plus at least 2–3 props that belong there. No subject floating on a blank wall.
3. **Objects look like themselves:** a chair has a seat, back and legs; bread has a crust and score marks; a glass of water is a glass with water. Build a helper for anything you draw twice.
4. **Subject large and central**, nothing important cropped, nothing overlapping a face.
5. **Contrast where the word is relational:** adjectives and comparisons show both sides (big next to small), prepositions show the reference object clearly, numbers are countable at a glance, pronouns use pointing and speech-bubble-free staging (a person pointing at self for `yo`, at the viewer for `tú`).
6. **Abstract words** (articles, conjunctions, `que`, `si`): depict the whole sentence as clearly as possible; the learner can tap "?" for the translation. Never leave it blank.
7. **Everyone is clothed.** Shower and bath scenes show head and shoulders only (a frosted screen, curtain or foam covers the rest); beach scenes use swimsuits with a top. No logos, crests or brands.
8. Only text in a scene when text IS the meaning (a sign, a price tag, a page): use `k.text`.

## Check your work (required)
```
npm test
node scripts/build.mjs --group <id>
python3 scripts/sheet.py <id> --chrome /usr/bin/google-chrome   # writes sheets/<id>_1.png, _2.png ...
```
Open every sheet image with the Read tool and look at every scene. Fix anything that fails the bar, rebuild, look again. Do at least two full passes. List in your report any scene you are still unsure about.

## Deliver
- Commit on a branch named `group/<id>` with message `Add <id> group (<n> words)`, ending with:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
- `git push -u origin group/<id>`. If the push gets HTTP 429, sleep 5 s and retry once. Do NOT open a PR and do NOT push to main; the orchestrator merges.
- Never commit `dist/`, `sheets/` or anything generated.
- Report: word count by part of speech, the branch name, and scenes you're unsure about.
