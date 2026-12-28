import sys,json,numpy as np,soundfile as sf
n0=sys.argv[1];D=f'/home/user/{n0}/';T=json.load(open(D+'times.json'));sr=44100;v,vs=sf.read(D+'voice.wav');L=len(v)/vs;n=int(sr*L);o=np.zeros(n+4*sr);M=lambda k:440*2**((k-69)/12)
def note(k,t,d,a,dec=5,h=((1,1),(2,.3),(4,.1))):
    x=np.arange(int(sr*d))/sr;s=sum(g*np.sin(2*np.pi*M(k)*q*x) for q,g in h)*np.exp(-dec*x)*np.minimum(1,x/.005);i=int(t*sr);o[i:i+len(s)]+=a*s
def play(mel,bass,a,b,st):
    t=a;i=0
    while t<b:
        k=mel[i%len(mel)]
        if k:note(k,t,.4,.085,8)
        if i%4==0:note(bass[i//4%4],t,.9,.15,3)
        t+=st;i+=1
def pad(a,b,ch):
    t=a;i=0
    while t<b:
        c=ch[i//4%4];note(c[i%4]+12,t,1.8,.085,2,((1,1),(2,.18)))
        if i%4==0:note(c[0]-12,t,3,.13,1,((1,1),(2,.2)))
        t+=.5;i+=1
if n0 not in('countdown',):
    play([67,0,71,74,72,0,69,0,67,64,0,67,69,71,72,0],[43,48,40,45],0,L-1,.25)
    for t in((T[1][0]+.75,T[5][0]+1.45) if n0=='octopus' else ()):
        for j,k in enumerate((64,60,55)):note(k,t+j*.09,.6,.18,7)
else:
    play([69,72,76,72,67,71,74,71,65,69,72,69,64,68,71,68],[45,43,41,40],0,T[8][0]-.4,.27)
    for t in np.arange(T[8][0]-.2,T[12][0]-.8,.5):note(84,t,.08,.13,40);note(38,t,.3,.2,12)
    for q in(9,10,11):note(33+0,T[q][0]-.05,1.0,.3,4)
    pad(T[13][0],L-1.2,[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67]])
    for j,k in enumerate((72,76,79,84)):note(k,T[17][0]+.5+j*.08,.9,.15,5)
m=o[:n];v=np.interp(np.arange(n)/sr,np.arange(len(v))/vs,v,right=0);e=np.convolve(np.abs(v),np.ones(6000)/6000,'same');y=v+m*.6*(1-.5*np.clip(e*8,0,1));y[-9000:]*=np.linspace(1,0,9000);sf.write(D+'mix.wav',y/np.abs(y).max()*.95,sr)
