"""Cut one multi-beat TTS take into per-beat audio at the right sentence boundaries.
Whisper word timings of the whole take, aligned character by character to the script (difflib), give the
last word of each beat and the first word of the next; the cut goes in the longest pause between them.
Counting characters instead drifted by a whole sentence: whisper writes digits, English and simplified
characters differently from the script, so every beat lost its first sentence to the one before (b31-b35).
opencc (simplified to traditional) tightens the alignment when installed; it works without it. Usage: python3 splitter.py <take.wav> <first_id> <last_id>  (in the video folder)"""
import json, wave, re, os, sys, subprocess, tempfile, shutil, array
SR = 24000
norm = lambda t: re.sub(r'[\s,，。.、：:；;！!？?「」『』（）()…—\-]', '', t.lower())

def words(wav):
    tmp = tempfile.mkdtemp()
    subprocess.run(['npx', '-y', 'hyperframes', 'transcribe', os.path.abspath(wav), '-m', 'small', '-l', 'zh', '--json', '-d'], cwd=tmp, check=True, capture_output=True)
    w = json.load(open(f'{tmp}/transcript.json')); shutil.rmtree(tmp)
    return w if isinstance(w, list) else w['words']

def pauses(pcm):
    x = array.array('h', pcm); hop = SR // 100
    rms = [(sum(v * v for v in x[i:i + hop:4]) / max(1, len(x[i:i + hop:4]))) ** .5 for i in range(0, len(x), hop)]
    floor = sorted(rms)[int(len(rms) * .2)] * 3 + 60
    runs, st = [], None
    for i, r in enumerate(rms + [1e9]):
        if r < floor and st is None: st = i
        elif r >= floor and st is not None:
            if i - st >= 15: runs.append(((st + i) / 2 / 100, (i - st) / 100))
            st = None
    return runs

try:
    import opencc; _s2t = opencc.OpenCC('s2t').convert
except ImportError:
    _s2t = lambda t: t

def cuts(wav, texts):
    import difflib
    W = words(wav); pcm = wave.open(wav).readframes(10 ** 9); runs = pauses(pcm)
    S = ''.join(norm(t) for t in texts)
    T, owner = [], []
    for k, w in enumerate(W):
        for ch in norm(_s2t(w['text'])): T.append(ch); owner.append(k)
    m = {}
    for a, b, n in difflib.SequenceMatcher(None, S, ''.join(T), autojunk=False).get_matching_blocks():
        for i in range(n): m[a + i] = b + i
    out, pos = [], 0
    for t in texts[:-1]:
        pos += len(norm(t))
        before = [m[i] for i in range(max(0, pos - 12), pos) if i in m]   # matched chars at the end of this beat
        after = [m[i] for i in range(pos, min(len(S), pos + 12)) if i in m]  # and at the start of the next
        assert before and after, f'cannot align around script char {pos}'
        k0, k1 = owner[max(before)], owner[min(after)]
        if k1 <= k0: k1 = k0 + 1
        lo, hi = W[k0]['end'] - .15, W[k1]['start'] + .15
        inside = [r for r in runs if lo <= r[0] <= hi]
        t = max(inside, key=lambda r: r[1])[0] if inside else (W[k0]['end'] + W[k1]['start']) / 2
        out.append(int(t * SR))
    assert out == sorted(out), out
    return pcm, out

def split(wav, ids, texts):
    pcm, cs = cuts(wav, texts)
    b = [0] + cs + [len(pcm) // 2]
    for i, a, z in zip(ids, b, b[1:]):
        w = wave.open(f'audio/{i}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm[a * 2:z * 2]); w.close()
        print(i, round((z - a) / SR, 2), 's', flush=True)

if __name__ == '__main__':
    take, a, z = sys.argv[1:4]
    S = json.load(open('scenes.json')); ids = [b['id'] for b in S]
    grp = S[ids.index(a):ids.index(z) + 1]
    split(take, [b['id'] for b in grp], [b['text'] for b in grp])
