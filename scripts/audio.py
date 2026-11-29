#!/usr/bin/env python3
"""Audio for every sentence, in every voice in config/app.json: the word, then the sentence, then the sentence slower.
Writes <out>/<voice id>/<word id>_<n>.mp3. Clips are cached by a hash of their text and settings, so a rerun only
makes what changed. The Pages workflow runs this once per group in parallel.

    python3 scripts/audio.py [--group ID ...] [--out dist/audio] [--cache .audio_cache] [--models models]
"""
import argparse, hashlib, json, pathlib, shutil, subprocess, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODELS = {  # pinned by hash; downloaded once into --models
    "kokoro-v1.0.onnx": ("https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx", "7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5"),
    "voices-v1.0.bin": ("https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin", "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d"),
}

def sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""): h.update(b)
    return h.hexdigest()

def models(folder):
    folder.mkdir(parents=True, exist_ok=True)
    for name, (url, want) in MODELS.items():
        p = folder / name
        if not p.exists() or sha(p) != want:
            print(f"downloading {name}", flush=True)
            urllib.request.urlretrieve(url, p)
            if sha(p) != want: sys.exit(f"{name}: hash mismatch")
    return folder / "kokoro-v1.0.onnx", folder / "voices-v1.0.bin"

def clips(groups):
    for g in groups:
        for w in json.loads((ROOT / "data/groups" / f"{g}.json").read_text())["words"]:
            for n, s in enumerate(w["s"], 1):
                yield w, n, s

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--group", nargs="*"); ap.add_argument("--out", default="dist/audio")
    ap.add_argument("--cache", default=".audio_cache"); ap.add_argument("--models", default="models")
    a = ap.parse_args()
    cfg = json.loads((ROOT / "config/app.json").read_text()); A = cfg["audio"]
    groups = a.group or sorted(p.stem for p in (ROOT / "data/groups").glob("*.json"))
    cache, out = pathlib.Path(a.cache), pathlib.Path(a.out); cache.mkdir(parents=True, exist_ok=True)
    k = None; made = reused = 0
    import numpy as np, soundfile as sf
    for w, n, s in clips(groups):
        for v in cfg["voices"].values():
            key = hashlib.sha256(json.dumps([v["id"], w["w"], s["es"], A, [h for _, h in MODELS.values()]], sort_keys=True).encode()).hexdigest()[:20]
            hit = cache / f"{key}.mp3"
            if not hit.exists():
                if k is None:
                    from kokoro_onnx import Kokoro
                    k = Kokoro(*map(str, models(pathlib.Path(a.models))))
                say = lambda t, sp: k.create(t, voice=v["id"], speed=sp, lang=A["lang"])
                word, sr = say(w["w"] + ".", A["wordSpeed"]); sent, _ = say(s["es"], A["sentenceSpeed"]); slow, _ = say(s["es"], A["slowSpeed"])
                gap = lambda sec: np.zeros(int(sr * sec), dtype=word.dtype)
                wav = cache / f"{key}.wav"
                sf.write(wav, np.concatenate([word, gap(A["gapAfterWord"]), sent, gap(A["gapAfterSentence"]), slow]), sr)
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-ac", "1", "-b:a", A["bitrate"], str(hit)], check=True)
                wav.unlink(); made += 1
            else:
                reused += 1
            dst = out / v["id"] / f"{w['id']}_{n}.mp3"; dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(hit, dst)
    print(f"audio: {made} made, {reused} from cache -> {out}")

if __name__ == "__main__":
    main()
