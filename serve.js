const http=require('http'),fs=require('fs'),path=require('path');
const PORT=3008,ROOT=path.join(__dirname,'public');
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
http.createServer((req,res)=>{
  let f=path.join(ROOT,req.url==='/'?'index.html':req.url);
  try{const d=fs.readFileSync(f);res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});res.end(d);}
  catch(e){res.writeHead(404);res.end('404');}
}).listen(PORT,()=>console.log('GRANCANINO at http://localhost:'+PORT));
