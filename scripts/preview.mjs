import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('out');
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml','.woff2':'font/woff2','.png':'image/png'};
const server=http.createServer(async(req,res)=>{
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file=resolve(root,`.${pathname}`);
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  // Next.js requests prefetch data as `__next.a.b.__PAGE__.txt`, but the export stores it as `__next.a/b/__PAGE__.txt`.
  const name=pathname.split('/').pop();
  if(name.startsWith('__next.')&&!(await stat(file).catch(()=>null))){const parts=name.slice(7).split('.');if(parts.length>2){const nested=resolve(root,`.${pathname.slice(0,-name.length)}__next.${parts[0]}`,...parts.slice(1,-2),parts.slice(-2).join('.'));if(nested.startsWith(root+sep))file=nested;}}
  if((await stat(file)).isDirectory())file=resolve(file,'index.html');
  const body=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(body);
 } catch {res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(resolve(root,'404.html')).catch(()=>'<h1>Page not found</h1>'));}
});
const port = Number(process.env.PORT || 3007);
server.on('error', error => { console.error(`NammaDesk preview could not start on port ${port}: ${error.message}`); process.exitCode = 1; });
server.listen(port,'127.0.0.1',()=>console.log(`NammaDesk preview: http://127.0.0.1:${port}`));
