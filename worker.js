// Solo atiende la música de fondo: Safari (iPhone) pide el audio por partes
// (cabecera Range) y los archivos estáticos de Cloudflare no lo permiten.
export default {
  async fetch(request, env) {
    const rango = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
    const archivo = await env.ASSETS.fetch(new Request(request.url, { method: request.method === 'HEAD' ? 'HEAD' : 'GET' }));
    const cabeceras = new Headers(archivo.headers);
    cabeceras.set('Accept-Ranges', 'bytes');
    if (archivo.status !== 200 || request.method === 'HEAD' || !rango || (!rango[1] && !rango[2])) {
      return new Response(archivo.body, { status: archivo.status, headers: cabeceras });
    }

    const datos = await archivo.arrayBuffer();
    const total = datos.byteLength;
    let inicio, fin;
    if (rango[1]) {
      inicio = Number(rango[1]);
      fin = rango[2] ? Math.min(Number(rango[2]), total - 1) : total - 1;
    } else {
      inicio = Math.max(total - Number(rango[2]), 0);
      fin = total - 1;
    }
    if (inicio > fin) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
    }
    cabeceras.set('Content-Range', `bytes ${inicio}-${fin}/${total}`);
    cabeceras.set('Content-Length', String(fin - inicio + 1));
    return new Response(datos.slice(inicio, fin + 1), { status: 206, headers: cabeceras });
  }
};
