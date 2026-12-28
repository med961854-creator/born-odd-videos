import numpy as np,soundfile as sf,json
D='/home/user/lie/';T=json.load(open(D+'times.json'));sr=44100;v,vs=sf.read(D+'voice.wav');L=len(v)/vs;n=int(sr*L);o=np.zeros(n+4*sr);rng=np.random.default_rng(2);M=lambda k:440*2**((k-69)/12)
def note(k,t,d,a,dec=5,h=((1,1),(2,.3),(4,.1))):
    x=np.arange(int(sr*d))/sr;s=sum(g*np.sin(2*np.pi*M(k)*q*x) for q,g in h)*np.exp(-dec*x)*np.minimum(1,x/.005);i=int(t*sr);o[i:i+len(s)]+=a*s
end=T[8][0]-.3;t=0;i=0;s1=[72,76,79,76,69,72,76,72,65,69,72,69,67,71,74,71];b=[48,45,41,43]
while t<end: note(s1[i%16],t,.4,.09,9);(i%4==0) and note(b[i//4%4],t,.9,.15,3);t+=.27;i+=1
t=T[8][0];i=0;ch=[[57,64,69,72],[53,60,65,69],[48,55,64,67],[55,62,67,71]]
while t<L-1.2:
    c=ch[i//4%4];note(c[i%4]+12,t,1.8,.085,2,((1,1),(2,.18)));(i%4==0) and note(c[0]-12,t,3,.13,1,((1,1),(2,.2)));t+=.52;i+=1
def ding(t,down):
    for j,k in enumerate([88,83,76] if down else [76,83,88]): note(k,t+j*.07,.6,.16,8)
ding(.2,0);ding(T[1][0]+.95,1);ding(T[2][0]+2.9,1);ding(T[13][0]+.15,1);ding(T[17][0]+.05,1)
m=o[:n];v=np.interp(np.arange(n)/sr,np.arange(len(v))/vs,v,right=0);e=np.convolve(np.abs(v),np.ones(6000)/6000,'same');y=v+m*.6*(1-.5*np.clip(e*8,0,1));y[-9000:]*=np.linspace(1,0,9000);sf.write(D+'mix.wav',y/np.abs(y).max()*.95,sr);print(L)
