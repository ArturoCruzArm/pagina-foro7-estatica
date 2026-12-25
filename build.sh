#!/bin/sh
# Copia a dist/ solo los archivos públicos del sitio (lo usa Cloudflare al publicar).
# Las guías .md, pruebas y reportes se quedan fuera.
set -e
rm -rf dist
mkdir dist
cp *.html *.css *.js *.ico *.png *.jpg *.webp *.svg *.mp3 dist/
cp manifest.json browserconfig.xml sitemap.xml robots.txt llms.txt humans.txt _headers _redirects dist/
cp -r images js en .well-known dist/
rm -f dist/playwright.config.js dist/worker.js

# Comprime los mismos archivos que comprimía GitHub al publicar (solo dentro de dist/).
H="npx --yes html-minifier-terser@7.2.0 --collapse-whitespace --remove-comments --minify-css true --minify-js true"
npx --yes clean-css-cli@5.6.3 -o dist/styles.min.css dist/styles.css && mv dist/styles.min.css dist/styles.css
for f in script.js service-worker.js; do
  npx --yes terser@5.51.4 "dist/$f" -c -m -o dist/tmp.js && mv dist/tmp.js "dist/$f"
done
$H --remove-redundant-attributes --remove-script-type-attributes --remove-style-link-type-attributes --use-short-doctype -o dist/tmp.html dist/index.html && mv dist/tmp.html dist/index.html
for f in offline.html en/index.html; do
  $H -o dist/tmp.html "dist/$f" && mv dist/tmp.html "dist/$f"
done
