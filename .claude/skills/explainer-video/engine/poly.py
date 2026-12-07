"""Polyphone check (破音字二選一): for each word in pron_poly.json that appears in a narration segment,
score the segment audio against two phoneme transcriptions of the whole segment that differ only in that
word (read-correct vs read-wrong, each written as homophone characters), using the CTC phoneme model
facebook/wav2vec2-xlsr-53-espeak-cv-ft. margin = logP(ok) - logP(bad); below THRESH means "probably read
wrong, go listen". Only catches readings that differ in initials/finals; pairs differing only in tone or in
retroflex aspiration (zh/ch: 重 傳 長) are reported as not covered — the model barely emits either.
Only use same-length pairs: when ok/bad differ in syllable count (e.g. "CS 三二九 Z" vs "CS 三二 Z") the shorter
target wins even on correct audio (verified on the v2 s1 take, margin -18.7), so it cannot judge dropped syllables.
Run: uv run -q --with torch --with transformers --with librosa --with soundfile --with phonemizer \
       --with espeakng-loader python poly.py [--script script.json] [--audio audio] [--table pron_poly.json]"""
import json, os, sys, warnings
warnings.filterwarnings('ignore')
import torch, librosa, espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path())
EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
from phonemizer.backend import EspeakBackend
from transformers import Wav2Vec2ForCTC, Wav2Vec2FeatureExtractor
from huggingface_hub import hf_hub_download

D = os.path.dirname(os.path.abspath(__file__))
A = sys.argv[1:]
opt = lambda k, d: A[A.index(k) + 1] if k in A else d
SCRIPT, AUDIO, TABLE = opt('--script', f'{D}/script.json'), opt('--audio', f'{D}/audio'), opt('--table', f'{D}/pron_poly.json')
THRESH = float(opt('--thresh', '0'))
BORDER = float(opt('--border', '1.5'))  # 0..BORDER = too close to call

M = 'facebook/wav2vec2-xlsr-53-espeak-cv-ft'
fe, model = Wav2Vec2FeatureExtractor.from_pretrained(M), Wav2Vec2ForCTC.from_pretrained(M).eval()
vocab = json.load(open(hf_hub_download(M, 'vocab.json')))
TOK = sorted((k for k in vocab if not k.startswith('<')), key=len, reverse=True)
esp = EspeakBackend('cmn', preserve_punctuation=False)

TONES = '12ɜ4'
# The model almost never emits tones other than 5 or the aspirated retroflex ts.h, so targets are
# normalized the same way; pairs that then become identical are reported as not covered.
def norm_tok(t):
    if t and t[-1] in TONES and (t[:-1] + '5') in vocab: t = t[:-1] + '5'
    return 'ts.' if t == 'ts.h' else t

def ids(text):
    ipa = esp.phonemize([text], strip=True)[0].replace(' ', '')
    out, i = [], 0
    while i < len(ipa):
        t = next((t for t in TOK if ipa.startswith(t, i)), None)
        if t is None: i += 1; continue
        out.append(vocab[norm_tok(t)]); i += len(t)
    return out

def logp(lp, target):
    tgt = torch.tensor([target])
    return -torch.nn.functional.ctc_loss(lp.unsqueeze(1), tgt, torch.tensor([lp.shape[0]]), torch.tensor([len(target)]),
                                         blank=vocab['<pad>'], reduction='sum', zero_infinity=True).item()

table = json.load(open(TABLE))['words']
rc = 0
for seg in json.load(open(SCRIPT)):
    hits = [w for w in table if w['word'] in seg['text']]
    if not hits or not os.path.exists(f"{AUDIO}/{seg['id']}.wav"): continue
    y, _ = librosa.load(f"{AUDIO}/{seg['id']}.wav", sr=16000, mono=True)
    with torch.no_grad():
        lp = torch.log_softmax(model(fe(y, sampling_rate=16000, return_tensors='pt').input_values).logits[0], -1)
    for w in hits:
        to, tb = (ids(seg['text'].replace(w['word'], w[k])) for k in ('ok', 'bad'))
        if to == tb:
            print(f"· {seg['id']} 「{w['word']}」兩種讀法只差聲調或捲舌送氣，這個模型分不出，靠人耳"); continue
        ok, bad = logp(lp, to), logp(lp, tb)
        m = ok - bad
        mark, note = ('✗', '  → 疑似念錯，請人工聽') if m < THRESH else ('?', '  → 邊界，建議聽一下') if m < BORDER else ('✓', '')
        rc |= mark != '✓'
        print(f"{mark} {seg['id']} 「{w['word']}」 對={w['ok']} 錯={w['bad']}  margin={m:+.1f}{note}")
sys.exit(int(rc))
