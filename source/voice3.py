# voice3.py <kokoro folder> <video folder>: reads lines.json and voice.json, writes voice.wav and times.json
import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
K,n=sys.argv[1:3];D=f'/home/user/{n}/';k=Kokoro(K+'/model.onnx',K+'/voices.bin');L=json.load(open(D+'lines.json'));c=json.load(open(D+'voice.json'))
out=[np.zeros(2900,'f4')];pos=2900;T=[]
for i,l in enumerate(L):
    a,sr=k.create(l,voice='af_heart' if i in c['fem'] else 'am_michael',speed=.95 if i in c['slow'] else 1.1,lang='en-us');e=np.where(np.abs(a)>.01)[0];a=a[max(0,e[0]-300):e[-1]+1500].astype('f4');a*=.8/np.abs(a).max()
    T.append([round(pos/sr,3),round((pos+len(a))/sr,3)]);g=np.zeros(int(c['gap'][i]*sr),'f4');out+=[a,g];pos+=len(a)+len(g)
v=np.concatenate(out);sf.write(D+'voice.wav',v,sr);json.dump(T,open(D+'times.json','w'));print(n,len(v)/sr);[print(t,l) for t,l in zip(T,L)]
