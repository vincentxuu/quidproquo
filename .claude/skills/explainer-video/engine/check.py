"""Round-trip TTS check (then poly.py for 破音字): transcribe each narration segment with whisper and confirm every term in
pron.json was spoken as expected. Whisper is a screen, not ground truth: a miss means "listen to it",
and only terms marked fix=true get auto-regenerated with --fix N.
Usage (in the video folder): python3 $E/check.py [--fix N] [--model gemini-3.8-flash-lite-tts]   (needs GEMINI_KEY_FILE for --fix)"""
import json, os, re, subprocess, sys, tempfile, shutil, time
E = os.path.dirname(os.path.abspath(__file__)); D = os.getcwd()
P = json.load(open(f'{E}/pron.json')); S = [b for b in json.load(open(f'{D}/scenes.json')) if os.path.exists(f"{D}/audio/{b['id']}.wav")]  # beats with audio so far
args = sys.argv[1:]
fix = int(args[args.index('--fix') + 1]) if '--fix' in args else 0
model = args[args.index('--model') + 1] if '--model' in args else 'gemini-3.8-flash-lite-tts'
os.makedirs(f'{D}/tr', exist_ok=True)

def transcript(sid):
    wav, tj = f'{D}/audio/{sid}.wav', f'{D}/tr/{sid}.json'
    if not (os.path.exists(tj) and os.path.getmtime(tj) >= os.path.getmtime(wav)):
        tmp = tempfile.mkdtemp()
        subprocess.run(['npx', '-y', 'hyperframes', 'transcribe', wav, '-m', 'small', '-l', 'zh', '--json', '-d'],
                       cwd=tmp, check=True, capture_output=True)
        shutil.copy(f'{tmp}/transcript.json', tj); shutil.rmtree(tmp)
    return json.load(open(tj))

def norm(t): return re.sub(r'[\s,，。.、：:；;！!？?「」]', '', t.lower()).replace('．', '')

def check(seg):
    words = transcript(seg['id']); raw = ''.join(w['text'] for w in words)
    flat = re.sub(r'[\s,，。、：:；;！!？?「」]', '', raw.lower())  # keep '.' for URL terms
    bad = []
    for t in P['terms']:
        if t['say'] in seg['text'] and not any(re.search(e, flat) or re.search(e, norm(raw)) for e in t['expect']):
            bad.append(t)
    return bad, raw

rc = 0
for seg in S:
    for a in P['avoid']:
        if re.search(a, seg['text']):
            print(f"✗ {seg['id']} 講稿含已知會念錯的寫法：{a}"); rc = 1
for seg in json.load(open(f'{D}/scenes.json')):  # 用語：台灣不這樣說的詞（全稿檢查，不只有音檔的段）
    blob = json.dumps(seg, ensure_ascii=False)
    for w in P.get('wording', []):
        if w['bad'] in blob:
            print(f"△ {seg['id']} 用語「{w['bad']}」→ 看語境，建議：{w['use']}")
for seg in S:
    for attempt in range(fix + 1):
        bad, raw = check(seg)
        if not bad: break
        auto = [t for t in bad if t['fix']]
        if attempt == fix or not auto: break
        print(f"↻ {seg['id']} 重生（{', '.join(t['term'] for t in auto)}）第 {attempt + 1} 次")
        os.makedirs(f'{D}/audio_raw', exist_ok=True)
        shutil.move(f"{D}/audio/{seg['id']}.wav", f"{D}/audio_raw/{seg['id']}_fail_{int(time.time())}.wav")
        subprocess.run([sys.executable, f'{E}/tts_batch.py', '--model', model, '--only', seg['id']], check=True)
    if bad:
        rc = 1
        for t in bad:
            print(f"✗ {seg['id']} 「{t['term']}」轉寫對不上 → 請人工聽（轉寫：…{raw[-60:]}）")
    else:
        print(f"✓ {seg['id']}")
# 批次切段檢查：每段轉寫要最像自己的講稿（勝過前後兩段），語速要在合理範圍，否則是切錯位置
import difflib, wave
for i, seg in enumerate(S):
    raw = norm(''.join(w['text'] for w in transcript(seg['id'])))
    sim = lambda t: difflib.SequenceMatcher(None, raw, norm(t)).ratio()
    own = sim(seg['text']); nb = max([sim(S[j]['text']) for j in (i - 1, i + 1) if 0 <= j < len(S)] or [0])
    w = wave.open(f"{D}/audio/{seg['id']}.wav"); dur = w.getnframes() / w.getframerate()
    rate = len(norm(seg['text'])) / dur
    n = 8; tx = norm(seg['text'])
    head = difflib.SequenceMatcher(None, raw[:n + 4], tx[:n]).find_longest_match(0, n + 4, 0, n).size
    tail = difflib.SequenceMatcher(None, raw[-(n + 4):], tx[-n:]).find_longest_match(0, n + 4, 0, n).size
    # whisper may answer in simplified characters, so a weak head/tail alone is not proof; flag it only when
    # the missing sentence turns up at the neighbouring beat's edge (that is what a mis-cut looks like)
    def edge(j, at_end):
        if not 0 <= j < len(S): return 0
        r = norm(''.join(w['text'] for w in transcript(S[j]['id'])))
        r = r[-(n + 4):] if at_end else r[:n + 4]
        part = tx[:n] if at_end else tx[-n:]
        return difflib.SequenceMatcher(None, r, part).find_longest_match(0, len(r), 0, len(part)).size
    moved = (head < 3 and edge(i - 1, True) >= 4) or (tail < 3 and edge(i + 1, False) >= 4)
    if own <= nb or not 3.5 <= rate <= 8 or moved:
        rc = 1; print(f"✗ {seg['id']} 切段可疑：相似度 自己 {own:.2f}/鄰段 {nb:.2f}，語速 {rate:.1f}，開頭吻合 {head}、結尾吻合 {tail} 字（<3 = 頭尾句被切到鄰段）")
# 破音字二選一（poly.py，另一個 Python 環境跑）
UV = ['uv', 'run', '-q'] + sum((['--with', d] for d in ('torch', 'transformers', 'librosa', 'soundfile', 'phonemizer', 'espeakng-loader')), [])
r = subprocess.run(UV + ['python', f'{E}/poly.py', '--script', f'{D}/scenes.json', '--audio', f'{D}/audio', '--table', f'{E}/pron_poly.json'], capture_output=True, text=True)
print('\n'.join(l for l in r.stdout.splitlines() if l[:1] in '✓✗?·'))
if r.returncode not in (0, 1): print(r.stderr[-800:])
rc |= r.returncode != 0
sys.exit(rc)
