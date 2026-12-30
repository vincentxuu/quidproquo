import sys, numpy as np
from pal import *
lang=sys.argv[1]; out=sys.argv[2]
T={'zh':dict(title='同一張折線圖，用 3、6、10 種顏色，再模擬兩種紅綠色盲',
  cols=['3 類','6 類','10 類'],rows=['原色','綠色盲模擬（deuteranopia）','紅色盲模擬（protanopia）'],
  clash='撞色 {n} 組',ok='沒有撞色',
  note='色盤：matplotlib tab10 前 n 色。模擬：Machado 2009 矩陣，嚴重度 1.0。「撞色」＝兩色在 CIELAB 色差小於 15（本圖自訂門檻）。'),
 'en':dict(title='One line chart with 3, 6 and 10 colours, then two red-green simulations',
  cols=['3 categories','6 categories','10 categories'],rows=['Original','Deuteranopia simulation','Protanopia simulation'],
  clash='{n} clashing pairs',ok='No clashing pairs',
  note='Palette: first n colours of matplotlib tab10. Simulation: Machado 2009 matrices, severity 1.0. "Clash" = CIELAB difference below 15 (a threshold chosen for this figure).')}[lang]
if lang=='en': T['clash1']='1 clashing pair'
T['note2']={'zh':['色盤：matplotlib tab10 前 n 色。模擬：Machado 2009 矩陣，嚴重度 1.0。','撞色＝兩色的 CIELAB 色差小於 15（本圖自訂門檻）。'],
 'en':['Palette: first n colours of matplotlib tab10. Simulation: Machado 2009, severity 1.0.','Clash = CIELAB difference below 15 (a threshold chosen for this figure).']}[lang]
rng=np.random.default_rng(7); N=8
series=[np.cumsum(rng.normal(0,1,N))+rng.uniform(-2,2) for _ in range(10)]
PW,PH=210,125; L,TOP=132,84; GX,GY=14,58
W=L+3*PW+2*GX+16
H=TOP+3*(PH+GY)+56
font="font-family:'PingFang TC','Noto Sans TC','Helvetica Neue',Arial,sans-serif"
s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{T["title"]}" style="{font}">',
   f'<rect width="{W}" height="{H}" fill="#ffffff"/>',
   f'<text x="20" y="36" font-size="22" font-weight="700" fill="#222">{T["title"]}</text>']
for ci,k in enumerate((3,6,10)):
    x0=L+ci*(PW+GX)
    s.append(f'<text x="{x0+PW/2}" y="{TOP-12}" font-size="19" font-weight="700" fill="#222" text-anchor="middle">{T["cols"][ci]}</text>')
    data=series[:k]; lo=min(map(min,data)); hi=max(map(max,data))
    for ri,M in enumerate((None,D,P)):
        y0=TOP+ri*(PH+GY)
        cs=tab10[:k] if M is None else [sim(c,M) for c in tab10[:k]]
        s.append(f'<rect x="{x0}" y="{y0}" width="{PW}" height="{PH}" fill="#fafafa" stroke="#e2e2e2"/>')
        for d,c in zip(data,cs):
            pts=' '.join(f'{x0+10+i*(PW-20)/(N-1):.1f},{y0+PH-12-(v-lo)/(hi-lo)*(PH-24):.1f}' for i,v in enumerate(d))
            s.append(f'<polyline points="{pts}" fill="none" stroke="{c}" stroke-width="2.6" stroke-linejoin="round"/>')
        # swatches
        for i,c in enumerate(cs):
            s.append(f'<rect x="{x0+i*(PW/10)}" y="{y0+PH+8}" width="{PW/10-3}" height="10" fill="{c}"/>')
        n=sum(1 for i in range(k) for j in range(i+1,k) if de(cs[i],cs[j])<15)
        lab_=T['ok'] if n==0 else (T.get('clash1') if n==1 and 'clash1' in T else T['clash'].format(n=n))
        col='#555' if n==0 else '#b3261e'
        s.append(f'<text x="{x0+PW}" y="{y0+PH+36}" font-size="17" fill="{col}" text-anchor="end" font-weight="{700 if n else 400}">{lab_}</text>')
for ri in range(3):
    y0=TOP+ri*(PH+GY)
    words=T['rows'][ri]
    if '（' in words: a,b=words.split('（'); lines=[a,'（'+b]
    elif lang=='en' and ' ' in words and ri>0: a,b=words.split(' ',1); lines=[a,b]
    else: lines=[words]
    for li,w in enumerate(lines):
        s.append(f'<text x="{L-14}" y="{y0+PH/2+li*20-(len(lines)-1)*10}" font-size="{17 if li==0 else 14}" font-weight="{700 if li==0 else 400}" fill="#222" text-anchor="end">{w}</text>')
for li,ln in enumerate(T['note2']): s.append(f'<text x="20" y="{H-34+li*20}" font-size="14" fill="#555">{ln}</text>')
s.append('</svg>'); open(out,'w').write('\n'.join(s))
