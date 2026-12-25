#!/bin/sh
# Copia a dist/ solo los archivos públicos del sitio (lo usa Cloudflare al publicar).
# Las guías .md, pruebas y reportes se quedan fuera.
set -e
rm -rf dist
mkdir dist
cp *.html *.css *.js *.ico *.png *.jpg *.webp *.svg *.mp3 dist/
cp manifest.json browserconfig.xml sitemap.xml robots.txt llms.txt humans.txt _headers _redirects dist/
cp -r images js en .well-known dist/
rm -f dist/playwright.config.js
