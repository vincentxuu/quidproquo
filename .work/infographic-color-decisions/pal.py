import numpy as np, matplotlib
from matplotlib.colors import to_rgb
tab10=[matplotlib.colors.to_hex(c) for c in matplotlib.colormaps['tab10'].colors]
D=np.array([[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]])
P=np.array([[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]])
def lin(c): c=np.array(c); return np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
def enc(c): c=np.clip(c,0,1); return np.where(c<=0.0031308,12.92*c,1.055*c**(1/2.4)-0.055)
def sim(h,M): return matplotlib.colors.to_hex(enc(M@lin(to_rgb(h))))
def lab(h):
    c=lin(to_rgb(h)); M=np.array([[0.4124,0.3576,0.1805],[0.2126,0.7152,0.0722],[0.0193,0.1192,0.9505]])
    xyz=M@c/np.array([0.95047,1,1.08883]); f=np.where(xyz>0.008856,np.cbrt(xyz),7.787*xyz+16/116)
    return np.array([116*f[1]-16,500*(f[0]-f[1]),200*(f[1]-f[2])])
def de(a,b): return float(np.linalg.norm(lab(a)-lab(b)))
