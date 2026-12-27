// Route canonical URLs and static pages without fetching weather data.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Collapse URL aliases in one permanent redirect, retaining the query.
    const canonical = new URL(url);
    if (['arkasvobodyukrayinskohonarodu.com', 'www.arkasvobodyukrayinskohonarodu.com'].includes(url.hostname)) {
      canonical.protocol = 'https:';
      canonical.hostname = 'www.arkasvobodyukrayinskohonarodu.com';
    }
    if (canonical.pathname === '/') canonical.pathname = '/uk';
    if (/^\/(uk|ru|en|zh)(?:\/|\.html|$)/.test(canonical.pathname)) {
      canonical.pathname = canonical.pathname.replace(/\/+$/, '').replace(/\.html$/, '');
    }
    if (canonical.href !== url.href) return Response.redirect(canonical.href, 308);

    // Error-page aliases must retain an actual 404 status, including direct visits.
    if (/^\/(?:404|_not-found)(?:\.html)?\/?$/.test(url.pathname)) {
      const page = await env.ASSETS.fetch(new Request(new URL('/404', url), request));
      const headers = new Headers(page.headers);
      headers.set('X-Robots-Tag', 'noindex');
      return new Response(page.body, { status: 404, headers });
    }

    if (url.pathname === '/api/weather') {
      return new Response(null, {
        status: 410,
        headers: { 'Cache-Control': 'no-store' },
      });
    }

    return serveStatic(request, env);
  },
};

async function serveStatic(request, env) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // 无扩展名路径 → 同名的 .html 产物（/uk/ -> /uk.html，/uk/a/ -> /uk/a.html）
  if (pathname !== '/' && !/\.\w+$/.test(pathname)) {
    const base = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const candidate = new URL(base + '.html', url.origin);
    const res = await env.ASSETS.fetch(new Request(candidate.toString(), request));
    if (res.ok) return res;
  }

  // 其余走 Assets 默认逻辑（含 index.html、静态资源与 404.html 兜底）
  return env.ASSETS.fetch(request);
}

