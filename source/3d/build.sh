#!/bin/bash
# build.sh <film number>: bundles film<N>.js into ../bolt<N>/page.html
cd "$(dirname "$0")"; n=$1; npx esbuild film$n.js --bundle --minify --outfile=../bolt$n/film.js --log-level=warning && mkdir -p ../bolt$n/fonts && cp -n ../octopus/fonts/baloo* ../bolt$n/fonts/
echo '<!doctype html><meta charset=utf-8><style>@font-face{font-family:B;src:url(fonts/baloo-2-latin-800-normal.woff2)}*{margin:0}</style><canvas id=c width=1080 height=1920></canvas><script>let LN=[],TM=[]</script><script src=film.js></script>' > ../bolt$n/page.html
