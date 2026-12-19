import subprocess, os, re, concurrent.futures

root = '/Users/xiaoxu/Projects/quidproquo'
slugs = ['minto-pyramid','huff-how-to-lie','wong-wsj-guide','smith-how-charts-work','schwabish-better-dataviz','monmonier-lie-with-maps','tversky-mind-in-motion','meirelles-design-for-information','lima-trees-networks','roam-back-of-napkin','mccandless-information-beautiful','wurman-information-anxiety','mccloud-understanding-comics','rosling-factfulness','yau-visualize-this','cleveland-elements-of-graphing-data','bertin-semiology-of-graphics','munzner-visualization-analysis-design','ware-information-visualization','few-show-me-the-numbers','tufte-visual-display','tufte-envisioning-information','knaflic-storytelling-with-data','kosslyn-graph-design','gigerenzer-risk-savvy','tufte-visual-explanations','mayer-multimedia-learning','sato-new-wakari-kata','font-walk-next','japan-zukai-books','relab-infographic-book']
cold = os.path.join(root, '.work/research/infographic-design/codex-cold')
os.makedirs(cold + '/ans', exist_ok=True)
prompt = '''你是第一次讀這篇文章的讀者（冷讀）。以下 <stdin> 是文章的渲染後正文，只根據正文回答，不要查任何檔案或網路。請用繁體中文簡短編號回答：
1. 這篇講的事件、論點或這本書是什麼？（時間、地點、主角、結果）
2. 作者怎麼說，和後來的研究差在哪？
3. 讀完我能做什麼？這篇對整個系列的問題多說了什麼？
4. 哪些詞或句子看不懂？哪些詞像中國用語、翻譯腔或規劃筆記用語（如 order、範圍卡、弧線、這篇先講、系列後面會）？如果第 1–3 題有答不出的地方，直接說答不出。'''

def run(slug):
    src = open(os.path.join(root, 'src/content/posts/design/2026-12-10-infographic-' + slug + '.md')).read()
    body = re.sub(r'^---\n.*?\n---\n', '', src, count=1, flags=re.S)
    bp = os.path.join(cold, slug + '.md')
    open(bp, 'w').write(body)
    out = os.path.join(cold, 'ans', slug + '.md')
    if os.path.exists(out) and os.path.getsize(out) > 200:
        return slug + ' skip'
    try:
        subprocess.run([
            'codex', 'exec', '-C', '/tmp', '--skip-git-repo-check', '--ephemeral',
            '--dangerously-bypass-approvals-and-sandbox', '-o', out, prompt,
        ], stdin=open(bp), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=600, check=False)
        return slug + ' done ' + str(os.path.getsize(out) if os.path.exists(out) else 0)
    except Exception as e:
        return slug + ' ERR ' + str(e)

with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
    for r in ex.map(run, slugs):
        print(r, flush=True)
