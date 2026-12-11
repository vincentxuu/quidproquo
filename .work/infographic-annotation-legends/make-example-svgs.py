import sys
out=sys.argv[1]
W,H=640,420
L,R,T,B=70,520,92,350
A=[2000,2050,1980,2100,2020,1950,1500,1200,1100,1050,1020,1000]
Bs=[820,840,800,830,850,820,800,790,810,780,800,780]
C=[400,450,520,600,680,760,850,930,1020,1100,1180,1240]
ymax=2400
def x(i): return L+(R-L)*i/11
def y(v): return B-(B-T)*v/ymax
cols={'A':'#b85a17','B':'#3f5f86','C':'#1d6b4c'}
FONT='PingFang TC, Noto Sans TC, Helvetica, Arial, sans-serif'
T_={'zh':dict(t1='各方案每月客服工單數',s1='2025 年，單位：件（虛構資料）',
  t2='說明頁上線後，A 方案工單少了一半',s2='每月客服工單數，2025 年（虛構資料）',
  names={'A':'A 方案','B':'B 方案','C':'C 方案'},
  months=['1月','','3月','','5月','','7月','','9月','','11月',''],
  ev='6 月上線自助說明頁',num='12 月 1,240 件，全年最高',leg='圖例'),
 'en':dict(t1='Monthly support tickets by plan',s1='2025, tickets (fictional data)',
  t2='Tickets on Plan A halved after the help page launched',s2='Monthly support tickets, 2025 (fictional data)',
  names={'A':'Plan A','B':'Plan B','C':'Plan C'},
  months=['Jan','','Mar','','May','','Jul','','Sep','','Nov',''],
  ev='Self-service help page, June',num='Dec: 1,240, the high',leg='Legend')}
def base(lang,title,sub,tsize):
    t=T_[lang];s=[]
    s.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">')
    s.append(f'<rect width="{W}" height="{H}" fill="#fbfaf7"/>')
    s.append(f'<text x="24" y="40" font-size="{tsize}" font-weight="700" fill="#1a1918">{title}</text>')
    s.append(f'<text x="24" y="66" font-size="15" fill="#5c5853">{sub}</text>')
    for v in [0,500,1000,1500,2000]:
        s.append(f'<line x1="{L}" y1="{y(v):.1f}" x2="{R}" y2="{y(v):.1f}" stroke="#e2ded6" stroke-width="1"/>')
        s.append(f'<text x="{L-8}" y="{y(v)+5:.1f}" font-size="14" fill="#5c5853" text-anchor="end">{v:,}</text>')
    for i,m in enumerate(t['months']):
        if m: s.append(f'<text x="{x(i):.1f}" y="{B+22}" font-size="14" fill="#5c5853" text-anchor="middle">{m}</text>')
    for k,d in (('B',Bs),('C',C),('A',A)):
        pts=' '.join(f'{x(i):.1f},{y(v):.1f}' for i,v in enumerate(d))
        s.append(f'<polyline points="{pts}" fill="none" stroke="{cols[k]}" stroke-width="3" stroke-linejoin="round"/>')
    return s
for lang in ('zh','en'):
    t=T_[lang]
    # legend version
    s=base(lang,t['t1'],t['s1'],22)
    lx=L; ly=H-24
    for k in 'ABC':
        s.append(f'<rect x="{lx}" y="{ly-11}" width="22" height="4" fill="{cols[k]}"/>')
        s.append(f'<text x="{lx+30}" y="{ly}" font-size="15" fill="#1a1918">{t["names"][k]}</text>')
        lx+=130
    s.append('</svg>')
    open(f'{out}/legend-version{"-en" if lang=="en" else ""}.svg','w').write('\n'.join(s))
    # direct label version
    s=base(lang,t['t2'],t['s2'],21 if lang=='en' else 22)
    for k,d in (('A',A),('B',Bs),('C',C)):
        yy=y(d[-1])+5
        s.append(f'<text x="{R+10}" y="{yy:.1f}" font-size="16" font-weight="700" fill="{cols[k]}">{t["names"][k]}</text>')
    # event annotation at June
    ex=x(5)
    s.append(f'<line x1="{ex:.1f}" y1="{T+6}" x2="{ex:.1f}" y2="{B}" stroke="#8a847b" stroke-width="1.2" stroke-dasharray="4 4"/>')
    s.append(f'<text x="{ex+8:.1f}" y="{T+12}" font-size="14" fill="#3d3a36">{t["ev"]}</text>')
    # number at C's last point
    cx,cy=x(11),y(C[-1])
    s.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="5" fill="{cols["C"]}"/>')
    s.append(f'<line x1="{cx-4:.1f}" y1="{cy-6:.1f}" x2="{cx-24:.1f}" y2="{cy-30:.1f}" stroke="#8a847b" stroke-width="1.2"/>')
    s.append(f'<text x="{cx-28:.1f}" y="{cy-34:.1f}" font-size="14" fill="#3d3a36" text-anchor="end">{t["num"]}</text>')
    s.append('</svg>')
    open(f'{out}/direct-label-version{"-en" if lang=="en" else ""}.svg','w').write('\n'.join(s))
