import numpy as np,soundfile as sf,json
sr=44100;D=46.88;n=int(sr*D);o=np.zeros(n+3*sr);rng=np.random.default_rng(1)
M=lambda k:440*2**((k-69)/12)
def note(k,t,d,a,dec=5,h=((1,1),(2,.3),(4,.1))):
    x=np.arange(int(sr*d))/sr;s=sum(g*np.sin(2*np.pi*M(k)*q*x) for q,g in h)*np.exp(-dec*x)*np.minimum(1,x/.005);i=int(t*sr);o[i:i+len(s)]+=a*s
seq=[57,64,60,64,56,64,59,64]
t=0;i=0
while t<22.6: note(seq[i%8]+12,t,.5,.09,7); (i%4==0) and note(seq[i%8]-12,t,1,.12,3); t+=.375;i+=1
x=np.arange(n)/sr;env=np.clip((x-22.6)/4,0,1)*(x<45.1);o[:n]+=env*(.09*np.sin(2*np.pi*55*x)+.06*np.sin(2*np.pi*58.3*x)+.03*np.sin(2*np.pi*116.5*x)*(1+np.sin(2*np.pi*.3*x)))
t=29.8
while t<45: 
    for d,a in((0,.4),(.22,.28)): note(29,t+d,.3,a,14,((1,1),))
    t+=1.0 if t<38 else .72
for q in(25.8,26.74,27.69): note(88,q,.25,.12,20)
def noise(t,d,a,dec): m=int(sr*d);i=int(t*sr);s=np.convolve(rng.normal(size=m),np.ones(12)/12,'same');o[i:i+m]+=a*s*np.exp(-dec*np.arange(m)/sr)
for a,b in((39,41.4),(42.2,44.1)):
    q=a
    while q<b: noise(q,.13,.12,16); q+=.17
noise(45.15,1.6,1.0,3); note(24,45.15,1.6,.9,2.5,((1,1),(1.5,.5)))
m=o[:n];v,vs=sf.read('/home/user/shadow/voice.wav');v=np.interp(np.arange(n)/sr,np.arange(len(v))/vs,v,right=0)
e=np.convolve(np.abs(v),np.ones(6000)/6000,'same');y=v*.85+m*.55*(1-.5*np.clip(e*8,0,1));y[-900:]*=np.linspace(1,0,900);sf.write('/home/user/shadow/mix.wav',y/np.abs(y).max()*.95,sr)
