import http from 'node:http'
import {createReadStream,statSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const folder=fileURLToPath(new URL('../dist/',import.meta.url))
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',jpg:'image/jpeg',webp:'image/webp',png:'image/png',svg:'image/svg+xml',mp4:'video/mp4',m4a:'audio/mp4',woff2:'font/woff2',txt:'text/plain',xml:'application/xml'}
const port=Number(process.env.PORT||4321)
http.createServer((req,res)=>{
  try{
    let uri=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    if(uri==='/zh'){res.writeHead(308,{Location:'/zh/'});return res.end()}
    if(uri.endsWith('/'))uri+='index.html'
    if(uri.endsWith('/life'))uri+='.html'
    const file=path.resolve(folder,'.'+uri)
    if(!file.startsWith(folder))throw Error('Invalid path')
    const stat=statSync(file)
    if(!stat.isFile())throw Error('File not found')
    const type=mime[path.extname(file).slice(1)]||'application/octet-stream'
    const headers={'Content-Type':type,'Cache-Control':'no-store','X-Robots-Tag':'noindex','Accept-Ranges':'bytes'}
    const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start=range?Number(range[1]):0,end=Math.min(Number(range?.[2]||stat.size-1),stat.size-1)
    if(start>end){res.writeHead(416);return res.end()}
    if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+stat.size
    res.writeHead(range?206:200,{...headers,'Content-Length':end-start+1})
    if(req.method==='HEAD')return res.end()
    createReadStream(file,{start,end}).pipe(res)
  }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log('LXT local preview http://127.0.0.1:'+port+'/'))
