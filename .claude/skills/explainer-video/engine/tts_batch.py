"""Gemini TTS for scenes.json, several beats per request to save quota (free tier = 20 requests/day/model).
Each batch is synthesized as one take (beats joined by paragraph breaks), then cut back into per-beat wavs by
splitter.py (whisper word timings + nearest pause). Cuts are verified afterwards by
check.py (whisper per beat must match that beat's text). Resumable: beats with an existing wav are skipped.
Usage (in the video folder): GEMINI_KEY_FILE=... python3 $E/tts_batch.py [--model M] [--per 6] [--only b07]"""
import sys; sys.dont_write_bytecode = True  # see build.py
import splitter, json, base64, wave, urllib.request, urllib.error, os, time, sys, array, re
A = sys.argv[1:]
opt = lambda k, d: A[A.index(k) + 1] if k in A else d
MODEL, PER, ONLY = opt('--model', 'gemini-3.8-flash-tts'), int(opt('--per', '6')), opt('--only', None)
K = open(os.environ['GEMINI_KEY_FILE']).read().strip()
os.makedirs('audio', exist_ok=True); os.makedirs('audio_raw', exist_ok=True)
S = [b for b in json.load(open('scenes.json')) if (b['id'] == ONLY if ONLY else not os.path.exists(f"audio/{b['id']}.wav"))]
SR = 24000

def synth(text):
    body = {"contents": [{"parts": [{"text": text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"languageCode": "cmn-TW", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Kore"}}}}}
    for a in range(5):
        try:
            req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent", data=json.dumps(body).encode(),
                                         headers={"Content-Type": "application/json", "x-goog-api-key": K})
            res = json.load(urllib.request.urlopen(req, timeout=600)); break
        except urllib.error.HTTPError as e:
            m = e.read().decode(); print(e.code, m[:200].replace('\n', ' '), flush=True)
            if e.code == 429 and ('PerDay' in m or 'per_day' in m.lower()): print('daily quota used up for', MODEL); sys.exit(2)
            if e.code in (429, 500, 503): time.sleep(20 * (a + 1)); continue
            raise
    else:
        sys.exit('gave up after 5 tries')
    pcm = base64.b64decode(res["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    return pcm[44:] if pcm[:4] == b'RIFF' else pcm

def save(fn, pcm):
    w = wave.open(fn, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm); w.close()

for k in range(0, len(S), PER):
    grp = S[k:k + PER]
    pcm = synth('\n\n'.join(b['text'] for b in grp))
    tag = f"{grp[0]['id']}-{grp[-1]['id']}"
    save(f'audio_raw/batch_{tag}_{int(time.time())}.wav', pcm)
    take = sorted(f for f in os.listdir('audio_raw') if f.startswith(f'batch_{tag}_'))[-1]
    splitter.split(f'audio_raw/{take}', [b['id'] for b in grp], [b['text'] for b in grp])
