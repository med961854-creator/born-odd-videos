import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D='/home/user/lie/';K=sys.argv[1];k=Kokoro(K+'/model.onnx',K+'/voices.bin');L=json.load(open(D+'lines.json'))
gap=[.3,.4,.25,.45,.35,.4,.45,.5,.45,.3,.7,.5,.7,1.0,.4,.8,.5,.55,1.7]
out=[np.zeros(2900,'f4')];pos=2900;T=[]
for i,l in enumerate(L):
    kid=i in(10,16,17,18)
    a,sr=k.create(l,voice='af_sky' if kid else 'am_michael',speed=(.92 if kid else .95 if i>=11 else 1.08),lang='en-us')
    if kid: a=np.interp(np.arange(0,len(a),1.13),np.arange(len(a)),a)
    e=np.where(np.abs(a)>.01)[0];a=a[max(0,e[0]-300):e[-1]+1500].astype('f4');a*=.8/np.abs(a).max()
    T.append([round(pos/sr,3),round((pos+len(a))/sr,3)]);g=np.zeros(int(gap[i]*sr),'f4');out+=[a,g];pos+=len(a)+len(g)
v=np.concatenate(out);sf.write(D+'voice.wav',v,sr);json.dump(T,open(D+'times.json','w'));print(len(v)/sr)
for t,l in zip(T,L):print(t,l)
