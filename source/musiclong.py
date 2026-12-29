# musiclong.py <folder>: mix.wav, one mood per chapter, from <folder>/moods.json [[first line, "play"|"soft"], ...]
import sys,json,numpy as np,soundfile as sf
D=f'/home/user/{sys.argv[1]}/';T=json.load(open(D+'times.json'));mo=json.load(open(D+'moods.json'));sr=44100;v,vs=sf.read(D+'voice.wav');Ln=len(v)/vs;n=int(sr*Ln);o=np.zeros(n+5*sr);M=lambda k:440*2**((k-69)/12);C={}
def note(k,t,d,a,dec=5,h=((1,1),(2,.3),(4,.1))):
    q=(k,d,dec,h)
    if q not in C:
        x=np.arange(int(sr*d))/sr;C[q]=sum(g*np.sin(2*np.pi*M(k)*f*x) for f,g in h)*np.exp(-dec*x)*np.minimum(1,x/.005)*np.minimum(1,(d-x)/.03)
    i=int(t*sr);o[i:i+len(C[q])]+=a*C[q]
mel=[[67,0,71,74,72,0,69,0,67,64,0,67,69,71,72,0],[72,76,79,76,69,72,76,72,65,69,72,69,67,71,74,71],[64,67,71,72,0,71,67,0,62,66,69,71,0,69,66,0]];bas=[[43,48,40,45],[48,45,41,43],[40,45,38,43]]
ch=[[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]]
for j,(l,m) in enumerate(mo):
    a=max(0,T[l][0]-.3);b=T[mo[j+1][0]][0]-.5 if j+1<len(mo) else Ln-1.5;t=a;i=0;tr=(0,2,-2,3,0)[j//2%5]
    while t<b:
        if m=='play':
            k=mel[j//2%3][i%16]
            if k:note(k+tr,t,.4,.08,8)
            if i%4==0:note(bas[j//2%3][i//4%4]+tr,t,.9,.14,3)
            t+=.26
        elif m=='dark':
            if i%8==0:
                for q in (33,40,48) if i%16 else (32,39,47):note(q,t,3.6,.10,.7,((1,1),(2,.3),(3,.1)))
            if i%8 in(3,6):note((81,80,76,77)[i//8%4],t,1.6,.05,2.5,((1,1),(2.01,.3)))
            t+=.45
        else:
            c=ch[j//2%2][i//8%4];note(c[(0,1,2,3,2,1,2,1)[i%8]]+12+tr,t,1.8,.075,2,((1,1),(2,.18)))
            if i%8==0:note(c[0]-12+tr,t,3.5,.12,.9,((1,1),(2,.2)))
            t+=.42
        i+=1
for l in ((5,19,32,44,57) if sys.argv[1]=='long1' else ()):
    for j,k in enumerate((72,76,79,84)):note(k,T[l][0]-.15+j*.07,.8,.14,6)
m=o[:n];vv=np.interp(np.arange(n)/sr,np.arange(len(v))/vs,v,right=0);w=sr//8;e=np.cumsum(np.abs(vv));e=(np.concatenate([e[w:],np.full(w,e[-1])])-e)/w;y=vv+m*.55*(1-.5*np.clip(e*8,0,1));f=2*sr;y[-f:]*=np.linspace(1,0,f);sf.write(D+'mix.wav',y/np.abs(y).max()*.95,sr)
