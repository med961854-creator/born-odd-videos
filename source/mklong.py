# mklong.py <folder>: page.html for a 1920x1080 long video from the shared library and <folder>/scene.js
import sys
n=sys.argv[1];s=open('/home/user/octopus/page.html',encoding='utf-8').read();lib=s[:s.index("const PINK=")]
for a,b in(('width=1080 height=1920','width=1920 height=1080'),('OF.width=1080;OF.height=1920','OF.width=1920;OF.height=1080'),('W=1080,H=1920','W=1920,H=1080')):assert a in lib;lib=lib.replace(a,b)
open(f'/home/user/{n}/page.html','w',encoding='utf-8').write(lib+open(f'/home/user/{n}/scene.js',encoding='utf-8').read())
