/* Builds the one site from every guide folder that has a site.json.
   node site/build.cjs [out folder] [--force]   build
   node site/build.cjs [out folder] --published   run after a publish that succeeded
   Opens each new or changed guide in a browser, checks that it runs, reads its controls for the search and takes its picture.
   Needs playwright, and three@0.128.0 (three.min.js) in $THREE_JS or downloaded with npm. See README.md. */
const fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto'),{execFileSync}=require('child_process');
const pw=require('playwright');
const SRC=path.resolve(__dirname,'..'),args=process.argv.slice(2),FORCE=args.includes('--force'),OUT=path.resolve(args.find(a=>!a.startsWith('--'))||path.join(__dirname,'../../broadcast-site')),CACHE=path.join(__dirname,'cache');
const TYPES=['camera','lens','support','prompter','switcher','panel','recorder','router','converter','audio','wireless','intercom','monitor','measure','streaming','link','graphics','accessory'];
const RETYPE=Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'types.json'),'utf8'))).filter(x=>x[0]),retype=e=>RETYPE.find(([k])=>k.endsWith('*')?e.id.startsWith(k.slice(0,-1)):e.id==k)?.[1];
const lib=path.join(require('os').homedir(),'.cache/broadcast-guide');fs.mkdirSync(lib,{recursive:true});fs.mkdirSync(CACHE,{recursive:true});
const npm=(name,file)=>{const to=path.join(lib,path.basename(file));if(!fs.existsSync(to)){const d=fs.mkdtempSync(path.join(lib,'x'));const t=execFileSync('npm',['pack',name,'--silent'],{cwd:d}).toString().trim().split('\n').pop();execFileSync('tar',['xzf',t],{cwd:d});fs.copyFileSync(path.join(d,'package',file),to);fs.rmSync(d,{recursive:true})}return to};
const THREE_JS=process.env.THREE_JS||npm('three@0.128.0','build/three.min.js');
const face=(p,n,w)=>`@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(npm(p,`files/${p.split('/')[1]}-latin-${w}-normal.woff2`)).toString('base64')})}`;
const FONT=face('@fontsource/barlow','Barlow',400)+face('@fontsource/barlow','Barlow',600)+face('@fontsource/barlow-semi-condensed','Barlow Semi Condensed',600);
const sha=b=>crypto.createHash('sha1').update(b).digest('hex'),warn=[];

const LIVE=path.join(__dirname,'published.json'),PENDING=path.join(path.dirname(OUT),'broadcast-site-hashes.json'),COPIED=path.join(path.dirname(OUT),'broadcast-site-copied.txt');
/* after a publish: remember what is live */
if(args.includes('--published')){fs.copyFileSync(PENDING,LIVE);global.window={};require(path.resolve(OUT,'catalog.js'));fs.writeFileSync(path.join(__dirname,'LIVE.md'),'# In the combined site\n\nMade by site/build.cjs --published, last update '+new Date().toISOString().slice(0,16).replace('T',' ')+' UTC, with the guides as they were at '+fs.readFileSync(COPIED,'utf8')+' UTC. The site takes in every folder with a site.json. Changes saved after that second time come with the next batch.\n\n'+window.CATALOG.map(c=>'- '+c.id+': '+c.name).join('\n')+'\n');console.log('noted as published');process.exit()}

/* 1. copy the guides */
fs.writeFileSync(COPIED,new Date().toISOString().slice(0,16).replace('T',' '));
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
/* forty folders at a time: the shared drive is slow. A folder that someone is saving in is copied again. */
{const no=['kit','check','_build','thumbs','node_modules','site','site.json','*.md','*.sh','*.py','*.cjs','*.mjs','*.png','*.psd','*.pdf','*.zip'].map(n=>`--exclude='*/${n}'`).join(' ');
 require('child_process').execFileSync('bash',['-c',`set -o pipefail;cd "$0"&&find . -mindepth 1 -maxdepth 1 -type d ! -name kit ! -name site -printf '%P\\0'|xargs -0 -P 40 -I{} bash -c 'set -o pipefail;for i in 1 2 3 4;do tar cf - ${no.replace(/'/g,'"')} "$1" 2>/dev/null|tar xf - -C "$2" && exit 0;sleep 3;done;echo "$1 could not be copied" >&2;exit 1' _ {} "$1"`,SRC,OUT],{stdio:'inherit'})}
const entries=[],dirs=[];
for(const d of fs.readdirSync(SRC).sort()){const p=path.join(SRC,d);if(!fs.statSync(p).isDirectory()||/^(kit|site)$/.test(d))continue;
 dirs.push(d);
 const j=path.join(p,'site.json');if(!fs.existsSync(j)){if(fs.existsSync(path.join(p,'index.html')))warn.push(`${d}: has a page but no site.json, so it is not in the site`);continue}
 try{for(const e of [].concat(JSON.parse(fs.readFileSync(j,'utf8')))){const id=e.id||d;if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))throw Error('bad id '+id);if(!e.name||!e.maker)throw Error('name or maker is missing');if(e.class&&e.class!='consumer')throw Error('unknown class '+e.class);e.type=!['camera','lens','support','prompter','wireless','measure','link'].includes(e.type)&&retype({...e,id})||{controller:'panel'}[e.type]||e.type;if(!TYPES.includes(e.type))throw Error('unknown type '+e.type);if(entries.some(x=>x.id==id))throw Error('id used twice: '+id);
  entries.push({...e,id,dir:d,pages:(e.pages||[['','']]).map(([v,n])=>({v,n,url:d+(v?'/'+v:'')+'/index.html'}))})}}catch(x){warn.push(`${d}/site.json: ${x.message}`)}}
fs.cpSync(path.join(SRC,'kit'),path.join(OUT,'kit'),{recursive:true});fs.copyFileSync(path.join(__dirname,'bridge.js'),path.join(OUT,'kit/bridge.js'));
for(const f of ['index.html','site.css','site.js'])fs.copyFileSync(path.join(__dirname,f),path.join(OUT,f));
/* known quirks: kit/quirks.js and the quirks.js of the guide's folder, or of the folder above it */
const quirk=(f,h,up)=>{if(/kit\/quirks\.js/.test(h)||!fs.existsSync(path.join(OUT,'kit/quirks.js')))return '';const q=['quirks.js','../quirks.js'].find(x=>{const p=path.resolve(path.dirname(f),x);return path.dirname(p)!=OUT&&fs.existsSync(p)});return q?`<script src="${up}kit/quirks.js"></script><script src="${q}"></script>`:''};
/* problem solver: kit/fixes.js and the fixes.js of the guide's folder, or of the folder above it */
const fixes=(f,h,up)=>{if(/kit\/fixes\.js/.test(h)||!fs.existsSync(path.join(OUT,'kit/fixes.js')))return '';const q=['fixes.js','../fixes.js'].find(x=>{const p=path.resolve(path.dirname(f),x);return path.dirname(p)!=OUT&&fs.existsSync(p)});return q?`<script src="${up}kit/fixes.js"></script><script src="${q}"></script>`:''};
/* one kit for all: fix the path and add the task search, the bridge and the quirks */
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(path.join(d,f.name)):[path.join(d,f.name)]);
for(const f of walk(OUT))if(/index\.html$/.test(f)&&path.dirname(f)!=OUT){const up=path.relative(path.dirname(f),OUT).split(path.sep).join('/')+'/';let h=fs.readFileSync(f,'utf8').replace(/(src|href)="(?:\.\.\/)*kit\//g,`$1="${up}kit/`);h=h.replace(/<script src="[^"]*kit\/kit\.js"><\/script>/,m=>m+`<script src="${up}kit/ask.js"></script><script src="${up}kit/bridge.js"></script>`+quirk(f,h,up)+fixes(f,h,up));fs.writeFileSync(f,h)}

/* put each page's own scripts and styles inside it, so that a device is a few files and not ten. The sources stay in the guide folders. */
const gone={};for(const f of walk(OUT))if(/\.html$/.test(f)&&path.dirname(f)!=OUT){const at=u=>path.resolve(path.dirname(f),u.split('?')[0]),own=u=>!/^(https?:|data:|\/\/)/.test(u)&&!at(u).startsWith(path.join(OUT,'kit')+path.sep);
 const get=u=>{try{return fs.readFileSync(at(u),'utf8')}catch(e){(gone[path.relative(OUT,f)]??=[]).push(path.relative(OUT,at(u)));return null}};
 let h=fs.readFileSync(f,'utf8');h=h.replace(/<script([^>]*?)\ssrc="([^"]+)"([^>]*)><\/script>/g,(m,a,u,b)=>{if(!own(u)||/type="module"|defer|async/.test(a+b))return m;const s=get(u);return s==null?m:`<script${a}${b}>/* ${path.basename(u)} */\n${s.replace(/<\/script/gi,'<\\/script').replace(/<!--/g,'<\\!--')}\n</script>`}).replace(/<link([^>]*?)\shref="([^"]+\.css)"([^>]*)>/g,(m,a,u)=>{if(!own(u))return m;const s=get(u);return s==null?m:`<style>${s}</style>`});fs.writeFileSync(f,h)}

/* read what the page explains, the way the kit filters it per model */
function read(){const D=window.__siteGuide;if(!D)return null;const cut=(s,n=150)=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n).replace(/\s\S*$/,'')+' …':s},rows={},man={},page=location.pathname.split('/').slice(-2)[0];
 const V=D.models||[{id:'',n:''}];for(const m of V){const o=m.over||{};
  for(const x of [o.manual||D.manual,...(o.sources||D.sources||[]).map(s=>({url:s.url,name:s.n}))])if(x?.url)man[x.url]??=[x.name,x.date||''];
  for(const r of ASK.rows(D,m.id||page))(rows[r.id+r.n]??={r:[r.n,r.label,r.g,cut(r.what),r.id,cut([r.k,r.use].filter(Boolean).join(' '),200),{t:r.kind,...(r.pos?.length?{pos:r.pos.map(p=>p.map(x=>cut(x,90)))}:{}),...(r.steps?{steps:r.steps}:{})}],m:[]}).m.push(m.id)}
 const drawn=Object.keys(window.__guide?.parts||{});return {title:D.title,intro:D.intro,models:(D.models||[]).map(m=>[m.id,m.n]),man:[D.manual.url,D.manual.name,D.manual.date||''],mans:Object.entries(man).map(([u,[n,d]])=>[u,n,d]),drawn:drawn.length,rows:Object.values(rows).map(x=>[...x.r,x.m.length==V.length?0:x.m])}}
function shot(){const c=document.querySelector('#gl'),t=document.createElement('canvas');t.width=c.width;t.height=c.height;const g=t.getContext('2d');g.drawImage(c,0,0);const d=g.getImageData(0,0,t.width,t.height).data;let a=t.width,b=t.height,x1=0,y1=0;for(let y=0;y<t.height;y+=2)for(let x=0;x<t.width;x+=2)if(d[(y*t.width+x)*4+3]>22){a=Math.min(a,x);b=Math.min(b,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
 const w=x1-a+2,h=y1-b+2,s=Math.min(1,640/w,420/h),o=document.createElement('canvas');o.width=w*s;o.height=h*s;const q=o.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(t,a,b,w,h,0,0,o.width,o.height);return [o.toDataURL('image/webp',.86),o.width,o.height]}

(async()=>{
 const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
 const srv=http.createServer((q,r)=>{const f=path.join(OUT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})}).listen(0);
 const base=`http://localhost:${srv.address().port}/`,kitHash=sha(String(read)) /* a new kit does not change what a guide says; use --force to test every page again */;
 const jobs=entries.flatMap(e=>e.pages.map((p,i)=>({e,p,i})));fs.mkdirSync(path.join(OUT,'pics'),{recursive:true});
 const depHash=l=>sha(l.map(f=>{try{return f+sha(fs.readFileSync(path.join(OUT,f)))}catch(e){return f+'gone'}}).join());
 async function one({e,p,i},w){
  const key=(e.id+(p.v?'--'+p.v:'')),cf=path.join(CACHE,key+'.json'),pic=path.join(CACHE,e.id+'.webp');
  if(!FORCE&&fs.existsSync(cf)&&(i||fs.existsSync(pic))){const c=JSON.parse(fs.readFileSync(cf));if(c.kit==kitHash&&c.view==(e.view||'')&&c.hash==depHash(c.deps)){p.data=c.data;p.deps=c.deps;if(!i)e.pic=c.pic;return}}
  const launch=()=>pw.chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});w.b??=launch();
  if(!(await w.b).isConnected())w.b=launch(); /* a crashed browser must not end the build */
  const pg=await (await w.b).newPage({viewport:{width:1300,height:820},reducedMotion:'reduce'}),deps=new Set,err=[];
  await pg.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return g.call(this,t,/webgl/.test(t)?{...o,preserveDrawingBuffer:true}:o)}});
  pg.on('pageerror',x=>err.push(x.message));pg.on('response',r=>{if(r.url().startsWith(base)){const f=decodeURIComponent(new URL(r.url()).pathname.slice(1));if(f=='favicon.ico')return;if(r.status()==404)err.push('missing file '+f);else if(!f.startsWith('kit/'))deps.add(f)}});
  await pg.route(/cdnjs/,r=>r.fulfill({path:THREE_JS,contentType:'text/javascript'}));await pg.route(/fonts\.g/,r=>r.fulfill({contentType:'text/css',body:FONT}));
  try{await pg.goto(base+p.url,{timeout:120000,waitUntil:'load'});await pg.waitForFunction(()=>window.__guide&&window.__siteGuide,null,{timeout:120000});await pg.waitForTimeout(700);
   const data=await pg.evaluate(read);{const c=data.rows.filter(r=>r[6]?.t=='part');if(c.length<2||c.some(r=>!r[0]||r[0]=='undefined'))throw Error('looks unfinished: '+c.length+' controls explained')}{const t=await pg.evaluate(()=>{const D=window.__siteGuide,l=[];for(const c of [...(D.controls||[]),...(D.models||[]).flatMap(m=>m.over?.controls||[])])for(const k of ['spec','pos'])if(c[k]&&(!Array.isArray(c[k])||c[k].some(x=>!Array.isArray(x))))l.push(c.id+'.'+k);return l});if(t.length)throw Error('must be a list of [name, text] rows, or the card breaks on a click: '+t.slice(0,8).join(', '))}if(err.some(x=>x.startsWith('missing file')))throw Error(err.join('; '));if(err.length)warn.push(`${key}: is in the site, but the page gives an error: ${err.join('; ').slice(0,200)}`);
   if(!i){await pg.evaluate(()=>window.__guide.names?.(false));if(e.view){const v=await pg.evaluate(v=>{const G=window.__siteGuide,on=document.querySelector('[data-model][aria-pressed=true]')?.dataset.model,V=(G.models||[]).find(m=>m.id==on)?.over?.views||G.views||{};const ok=!!V[v];if(ok)window.__guide.view(v);return ok?'':Object.keys(V).join(', ')},e.view);if(v)warn.push(`${key}: view "${e.view}" does not exist, so the first view is on the card. Choose from: ${v}`)}await pg.waitForTimeout(1500);const [u,w,h]=await pg.evaluate(shot);const old=fs.existsSync(pic)?fs.readFileSync(pic):null,same=old&&await pg.evaluate(async([a,b])=>{const L=async u=>{const i=new Image;i.src=u;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);return g.getImageData(0,0,c.width,c.height)};const x=await L(a),y=await L(b);if(x.width!=y.width||x.height!=y.height)return false;let n=0;for(let i=0;i<x.data.length;i++)if(Math.abs(x.data[i]-y.data[i])>24)n++;return n/x.data.length<.004},['data:image/webp;base64,'+old.toString('base64'),u]);if(!same)fs.writeFileSync(pic,Buffer.from(u.split(',')[1],'base64'));e.pic=[w,h]}
   p.data=data;const l=p.deps=[...deps].sort();fs.writeFileSync(cf,JSON.stringify({kit:kitHash,view:e.view||'',deps:l,hash:depHash(l),pic:e.pic,data}));console.log('read',key,data.rows.length)}
  catch(x){warn.push(`${key}: left out, ${(err.join('; ')||x.message).slice(0,300)}`)}finally{await pg.close().catch(()=>{})}}
 let n=0;await Promise.all([1,2,3,4].map(async()=>{const w={};/* a browser each: one browser draws all its pages on one core */while(n<jobs.length)await one(jobs[n++],w);if(w.b)await (await w.b).close()}));srv.close();

 /* 2. the lists the site reads */
 const cat=[],search=[];
 for(const e of entries){const pages=e.pages.filter(p=>p.data);if(!pages.length||!e.pic)continue;fs.copyFileSync(path.join(CACHE,e.id+'.webp'),path.join(OUT,'pics',e.id+'.webp'));
  const D=pages[0].data,multi=!!e.pages[0].v,variants=multi?pages.map(p=>[p.v,p.n]):D.models,rows=new Map,mans={};
  for(const p of pages){for(const [u,n,d] of p.data.mans)mans[u]??=[u,n,d];for(const r of p.data.rows){const k=r[4]+r[0],m=multi?[p.v]:r[7]||null;if(!rows.has(k))rows.set(k,{r,m});else if(multi)rows.get(k).m.push(p.v)}}
  const list=[...rows.values()].map(({r,m})=>{const part=m&&m.length<variants.length;return [r[0],r[1],r[2],r[3],r[4],r[5],part?m[0]:'',part?m.length:0,r[6]]});
  cat.push({id:e.id,name:e.name,maker:e.maker,type:e.type,...(e.class=='consumer'?{consumer:1}:{}),dir:e.dir,multi,variants,n:list.filter(r=>r[8].t!='quirk').length,pic:e.pic,intro:D.intro,man:Object.values(mans),main:[...new Set(pages.map(p=>p.data.man[0]))]});search.push([e.id,list])}
 cat.sort((a,b)=>a.maker.localeCompare(b.maker)||TYPES.indexOf(a.type)-TYPES.indexOf(b.type)||a.name.localeCompare(b.name));
 /* card pictures: one file per maker, and one with those the home page starts with. One version of the site may hold 512 files at most. */
 {const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),kept={},b64=c=>kept[c.id]??='data:image/webp;base64,'+fs.readFileSync(path.join(OUT,'pics',c.id+'.webp')).toString('base64'),home=new Set;
  for(const m of new Set(cat.map(c=>c.maker)))home.add(cat.filter(c=>c.maker==m).sort((a,b)=>b.n-a.n)[0]);
  for(const c of cat)b64(c);fs.rmSync(path.join(OUT,'pics'),{recursive:true,force:true});fs.mkdirSync(path.join(OUT,'pics'));
  const put=(n,l)=>{if(l.length)fs.writeFileSync(path.join(OUT,'pics',n+'.json'),JSON.stringify(Object.fromEntries(l.map(c=>[c.id,b64(c)]))))};put('_home',[...home]);/* makers with few devices share a file; c.p is the file */
  {let few=[],size=0,n=0;const flush=()=>{put('_few-'+ ++n,few);few=[];size=0};for(const m of new Set(cat.map(c=>c.maker))){const l=cat.filter(c=>c.maker==m&&!home.has(c));if(!l.length)continue;const z=l.reduce((n,c)=>n+b64(c).length,0);if(z>4e5){for(const c of l)c.p=slug(m);put(slug(m),l);continue}if(size+z>8e5)flush();few.push(...l);size+=z;for(const c of l)c.p='_few-'+(n+1)}if(few.length)flush()}for(const c of home)c.home=1}
 /* everyday words that are also in a name of a device: they stand in the texts of many other devices. The search does not take them for a model. */
 const plain=(()=>{const sp=t=>String(t).toLowerCase().split(/[^\p{L}\p{N}]+/u),nm=new Map,n={},mk=new Set(cat.flatMap(c=>sp(c.maker)));for(const c of cat)for(const x of sp(c.maker+' '+c.name+' '+c.variants.map(v=>v[1]).join(' ')))if(x.length>1&&!/\d/.test(x))(nm.get(x)||nm.set(x,new Set).get(x)).add(c.id);
  for(const [id,l] of search){const has=new Set;for(const r of l)for(const y of (r[0]+' '+r[3]).split(/[^\p{L}\p{N}]+/u)){const x=y.toLowerCase();if(nm.has(x)&&(x==y||!mk.has(x)))has.add(x)/* "red" is an everyday word, "Sony" is always the brand */}for(const x of has)if(!nm.get(x).has(id))n[x]=(n[x]||0)+1}
  return Object.keys(n).filter(x=>n[x]>cat.length*.04).sort()})();
 const putCatalog=()=>fs.writeFileSync(path.join(OUT,'catalog.js'),'/* Made by site/build.cjs from the site.json files. Do not edit. */\nwindow.CATALOG=[\n'+cat.map(c=>JSON.stringify(c).replace(/</g,'\\u003c')).join(',\n')+'\n];\nwindow.PLAIN='+JSON.stringify(plain)+';\n');
 putCatalog(); /* so that it is in the list of files; written again below with the packs */
 /* the problems view: the makers' fixes per device, from each fixes.js. [device, manuals, note when there is nothing, fixes] */
 {const vm=require('vm'),l=[];for(const c of cat){const f=path.join(SRC,c.dir,'fixes.js');if(!fs.existsSync(f))continue;let F=null;try{vm.runInNewContext(fs.readFileSync(f,'utf8'),{Fixes:x=>F=x})}catch(x){warn.push(`${c.dir}/fixes.js: ${x.message}`)}if(!F)continue;
   const vs=c.variants.map(v=>v[0]),items=F.items.filter(x=>!x.m||!c.multi||x.m.some(m=>vs.includes(m)));l.push([c.id,F.man.map(m=>m[0]),F.none||'',items.map(({id,n,msg,m,k,do:d})=>({id,n,do:d,...(msg?{msg}:{}),...(m?{m}:{}),...(k?{k}:{})}))])}
  fs.writeFileSync(path.join(OUT,'problems.json'),'[\n'+l.map(x=>JSON.stringify(x)).join(',\n')+'\n]');console.log(`problem solver: ${l.length} devices, ${l.reduce((n,x)=>n+x[3].length,0)} fixes`)}
 /* the search list, in parts of about 5 MB: a file on the site may be 32 MB. Devices of one maker stay together, so a question with a brand in it needs one or two parts. c.s in the catalog is the number of the part. */
 {const at=Object.fromEntries(search.map(x=>[x[0],x]));let part=[],size=0,n=0;fs.mkdirSync(path.join(OUT,'find'),{recursive:true});const flush=()=>{if(part.length)fs.writeFileSync(path.join(OUT,'find',n+++'.json'),'[\n'+part.join(',\n')+'\n]');part=[];size=0};
  for(const c of cat){const t=JSON.stringify(at[c.id]);if(size+t.length>5e6)flush();c.s=n;part.push(t);size+=t.length}flush()}
 /* only files of guides that are in the site, or that such a guide loads */
 const used=new Set(cat.map(c=>c.dir)),deps=new Set;for(const j of jobs)if(j.p.data)for(const f of j.p.deps)deps.add(f);
 /* the practice menu of a guide goes inside the guide's own page. The page opens itself again in the menu frame, sees the frame's name and shows the menu instead. */
 {const pages=walk(OUT).filter(f=>/\.html$/.test(f)&&path.dirname(f)!=OUT),txt=Object.fromEntries(pages.map(f=>[f,fs.readFileSync(f,'utf8')])),every=Object.values(txt).join('\n');
  for(const f of pages)if(/[\\/]index\.html$/.test(f)){const dir=path.dirname(f),sims=pages.filter(m=>path.dirname(m)==dir&&m!=f&&txt[f].includes(path.basename(m))&&!every.includes('../'+path.basename(dir)+'/'+path.basename(m)));if(!sims.length)continue;
   const js=JSON.stringify(Object.fromEntries(sims.map(m=>[path.basename(m),txt[m]]))).replace(/<\//g,'<\\/').replace(/<!--/g,'<\\!--').replace(/<script/gi,'<\\u0073cript');
   fs.writeFileSync(f,txt[f].replace(/<head[^>]*>/i,h=>h+`<script>window.__sims=${js};{const n=/^sim:([^@]+)/.exec(window.name)?.[1];if(n&&__sims[n])document.write(__sims[n]+'<plaintext hidden style="display:none">')}</script>`));for(const m of sims)fs.rmSync(m)}
  const k=path.join(OUT,'kit','kit.js'),was=fs.readFileSync(k,'utf8'),now=was.replace('<iframe id="sim" src="${esc(D.menus.frame)}"','<iframe id="sim" ${(f=>{const m=/^([\\w-]+\\.html)(\\?[^#]*)?(.*)$/.exec(f);return m&&window.__sims?.[m[1]]?`name="sim:${m[1]}@${window.__dir||""}" src="${esc((window.__dir?location.pathname.split("/").pop():"index.html")+(m[2]||"?sim")+m[3])}"`:`src="${esc(f)}"`})(D.menus.frame)}');if(now==was)throw Error('kit.js draws the menu frame in another way now: look at the packing of menus in build.cjs');fs.writeFileSync(k,now)}
 const all=walk(OUT).map(p=>({as:path.relative(OUT,p).split(path.sep).join('/'),path:p})).sort((a,b)=>a.as<b.as?-1:1),listed=all.filter(f=>{const d=f.as.split('/');return d.length==1||/^(kit|pics|find)$/.test(d[0])||deps.has(f.as)||used.has(d[0])&&!/\.(js|css)$/.test(f.as)&&!/\/index\.html$/.test(f.as)&&!/(^|\/)\./.test(f.as)});
 /* Guides that are one page and nothing else share a file, about eight to a file and per maker: a version may hold 512 files. The file writes the page that the frame's name asks for: g:<folder> for a guide, sim:<menu>@<folder> for its practice menu. */
 const packed=new Set,packs=[];{const own={};for(const f of listed)(own[f.as.split('/')[0]]??=[]).push(f);const by={};
  for(const c of cat){const l=own[c.dir]||[];if(!c.multi&&l.length==1&&l[0].as==c.dir+'/index.html'&&!cat.some(x=>x!=c&&x.dir==c.dir))(by[c.maker]??=[]).push([c,l[0]])}
  fs.mkdirSync(path.join(OUT,'g'));for(const [maker,l] of Object.entries(by)){let cur=null,n=0;l.sort((a,b)=>a[0].dir<b[0].dir?-1:1);
   const flush=()=>{if(!cur)return;const as='g/'+cur.name+'.html',f=path.join(OUT,as);fs.writeFileSync(f,`<!DOCTYPE html><meta charset="utf-8"><script>window.__dir=/^g:/.test(window.name)?window.name.slice(2):window.name.split('@')[1];{const p=${JSON.stringify(cur.pages).replace(/<\//g,'<\\/').replace(/<!--/g,'<\\!--').replace(/<script/gi,'<\\u0073cript')}[__dir];document.write(p||'<p>This guide could not be opened. Go back and pick it again.</p>')}</script>`);packs.push({as,path:f});cur=null};
   for(const [c,f] of l){const h=fs.readFileSync(f.path,'utf8');if(cur&&(cur.n>=8||cur.size+h.length>2.5e6))flush();cur??={name:maker.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+ ++n,pages:{},n:0,size:0};cur.pages[c.dir]=h;cur.n++;cur.size+=h.length;c.pack=cur.name;packed.add(f.as)}flush()}
  putCatalog()}
 const files=[...listed.filter(f=>!packed.has(f.as)),...packs].sort((a,b)=>a.as<b.as?-1:1);
 for(const f of ['index.html','site.js','site.css','catalog.js','find/0.json','problems.json','kit/kit.js'])if(!files.some(x=>x.as==f))throw Error(f+' is missing from the list of files');
 if(files.length>440)warn.unshift(`${files.length} files: a version of the site may hold 512`);
 {const size=files.map(f=>[fs.statSync(f.path).size,f.as]).sort((a,b)=>b[0]-a[0]),all=size.reduce((n,x)=>n+x[0],0);if(size[0][0]>25e6)warn.unshift(`${size[0][1]} is ${(size[0][0]/1e6).toFixed(1)} MB: a file may be 32 MB`);if(all>7e8)warn.unshift(`${(all/1e6).toFixed(0)} MB in all: the online copy may be 1 GB`)}
 /* what differs from the last publish */
 const live=fs.existsSync(LIVE)?JSON.parse(fs.readFileSync(LIVE)):{},next=Object.fromEntries(files.map(f=>[f.as,sha(fs.readFileSync(f.path))]));
 fs.writeFileSync(PENDING,JSON.stringify(next));fs.writeFileSync(path.join(path.dirname(OUT),'broadcast-site-publish.json'),JSON.stringify({files:files.filter(f=>live[f.as]!=next[f.as]),remove:Object.keys(live).filter(f=>!next[f])}));
 console.log(`${cat.length} devices, ${search.reduce((n,s)=>n+s[1].length,0)} explanations, ${files.length} files, ${(files.reduce((n,f)=>n+fs.statSync(f.path).size,0)/1e6).toFixed(1)} MB, in ${OUT}`);
 for(const w of warn)console.log('CHECK',w);
})();
