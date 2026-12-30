# longprev.sh <folder> <first line> <last line> <out.png>: one still per line, late in the line
cd /home/user; T=$(python3 -I -c "
import json;t=json.load(open('$1/times.json'))[$2:$3+1];print(','.join('%.2f'%(a+.8*(b-a)) for a,b in t))"); node renderlong.js $1 stills $T $4
