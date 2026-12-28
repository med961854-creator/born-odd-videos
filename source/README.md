# Born Odd Stories: video source

Vertical 1080x1920 videos drawn in code, with a Kokoro voice and generated music.

Needs Python 3, Node with Playwright and Chromium, and ffmpeg.

```
bash setup.sh /home/user
cd /home/user
venv/bin/python voice2.py kokoro       # octopus and countdown: voice.wav, times.json
python3 mk.py                          # writes their page.html and render.js
venv/bin/python music2.py octopus      # mix.wav
node octopus/render.js                 # final mp4
node octopus/render.js 1,5,9 out.png   # preview frames only
```

`lie` and `shadow` have their own `voice.py`, `music.py` and `render.js`; run them in that order.
New videos follow `wombat`: a folder with `lines.json` (narration), `voice.json` (gaps, voices), `scene.js` (drawing) and `fonts/`, then:

```
venv/bin/python voice3.py kokoro wombat
python3 mk3.py wombat why-wombats-poop-cubes
venv/bin/python music2.py wombat
node wombat/render.js
```

The fonts, Baloo 2 and Patrick Hand, are under the SIL Open Font License.
