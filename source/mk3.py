# mk3.py <video folder> <mp4 name>: joins the shared drawing library with <folder>/scene.js
import sys,wave
n,f=sys.argv[1:3];s=open('/home/user/octopus/page.html',encoding='utf-8').read()
lib=s[:s.index("const PINK=")];cap=s[s.index("function cap("):]
open(f'/home/user/{n}/page.html','w',encoding='utf-8').write(lib+open(f'/home/user/{n}/scene.js',encoding='utf-8').read()+cap)
w=wave.open(f'/home/user/{n}/voice.wav');d=int(w.getnframes()/w.getframerate()*30)/30
open(f'/home/user/{n}/render.js','w').write(open('/home/user/lie/render.js').read().replace('Math.floor(45.2*fps)',f'Math.floor({d:.3f}*fps)').replace('you-can-only-lie-once',f))
