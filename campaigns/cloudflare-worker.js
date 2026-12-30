const origin = 'https://test.mediamanagerpro.com';
const pages = {'aivisibility.aiconsultancy.org.uk':'/ai-visibility-snapshot','aireadiness.aiconsultancy.org.uk':'/ai-readiness-snapshot'};
const headers = {'X-Robots-Tag':'noindex, nofollow, noarchive','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
export default { async fetch(request) {
  const url = new URL(request.url);
  if (!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed',{status:405,headers});
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n',{headers:{...headers,'Content-Type':'text/plain'}});
  let page = pages[url.hostname];
  if (url.hostname === 'mediamanagerpro-funnels.mark-fenty.workers.dev') page = {'/visibility':pages['aivisibility.aiconsultancy.org.uk'],'/readiness':pages['aireadiness.aiconsultancy.org.uk']}[url.pathname];
  else if (!['/','/index.html'].includes(url.pathname)) page = null;
  if (!page) return new Response('Not found',{status:404,headers});
  const response = await fetch(origin + page);
  if (!response.ok) return new Response('Preview temporarily unavailable',{status:503,headers});
  const html = await response.text();
  const fixed = html.replace(/(href|src)="\/(?!\/)/g,'$1="'+origin+'/');
  return new Response(request.method === 'HEAD' ? null : fixed,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
}};
