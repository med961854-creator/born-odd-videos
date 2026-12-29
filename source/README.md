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

## Long horizontal videos (1920x1080), like `long1`
1. Write `lines.json`, `voice.json` and `moods.json` (first line of each music part, "play" or "soft"), then `scene.js`.
2. `voice3.py <kokoro folder> <folder>`, `python3 mklong.py <folder>`, `musiclong.py <folder>`.
3. Preview: `node renderlong.js <folder> stills "2.5,10,20" out.png`.
4. Render in parallel: `node renderlong.js <folder> part <k> 4` for k = 0 to 3, then join the parts and `mix.wav` with ffmpeg.

Short videos can start from `common.js` (shared scene helpers): copy it to the top of `scene.js`, then add the scenes. `musiclong.py` also makes their music from `moods.json` ("play", "soft" or "dark").
