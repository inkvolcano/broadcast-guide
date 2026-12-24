/* VR-50HD (first version): the 7-inch touch screen (800 x 480), the picture outputs and the lights of the buttons, drawn from plain data.
   The menu pages follow the pictures in the Owner's Manual (pages 9 to 41). Those pictures show 384 of the 480 rows;
   page 26 shows a menu page on the whole screen, which gives the height of the title bar (48 dots from the top). */
window.VR50=(()=>{
const F='Arial,Helvetica,"Liberation Sans",sans-serif',MF='"Noto Sans Mono","DejaVu Sans Mono",Menlo,Consolas,monospace';
const C={off:'#96999b',dark:'#7d8082',white:'#ffffff',green:'#1cc95a',red:'#ff3f45',blue:'#2f9bff',magenta:'#ff52d6',yellow:'#ffd21c',orange:'#ff961c'};
let g,hot;const hit=(x,y,w,h,a)=>{a&&hot&&hot.push([x,y,w,h,a])};
const t=(s,x,y,h,c='#fff',al='left',f=F,w=400)=>{g.fillStyle=c;g.font=`${w} ${h}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)},fit=(s,x,y,h,c,al,mw,f=F,w=400)=>{g.font=`${w} ${h}px ${f}`;const q=g.measureText(s).width;if(q>mw){g.save();g.translate(x,y);g.scale(Math.max(.62,mw/q),1);const r=q*Math.max(.62,mw/q);t(s,0,0,r>mw+1?h*mw/r:h,c,al,f,w);g.restore()}else t(s,x,y,h,c,al,f,w)},R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
/* ---------- pictures: plain tiles with a name instead of cameras ---------- */
const hue={'SDI 1':214,'SDI 2':12,'SDI 3':268,'SDI 4':120,'HDMI 1':190,'HDMI 2':38,'HDMI 3':330,'HDMI 4':222,'CVBS 1':80,'CVBS 2':58,'RGB 1':160,'RGB 2':300};
const back={'HDMI 4':'#1f49d8','SDI 4':'#14b045'};/* blue and green backdrops, to try the chroma key */
const man=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.arc(x+w*.5,y+h*.4,h*.17,0,7);g.fill();g.beginPath();g.arc(x+w*.5,y+h*1.02,h*.36,Math.PI,0);g.fill()};
/* k = kind of key, a = how much of the key colour stays (1 = all) */
const tile=(x,y,w,h,s,k,a=1)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const G=g.globalAlpha;
 if(!s)R(x,y,w,h,'#000');else if(s.still!=null){const lum=k=='Lumi Black';g.globalAlpha=G*(lum?a:1);R(x,y,w,h,'#000');g.globalAlpha=G*(k=='Lumi White'?a:1);fit(s.still,x+w/2,y+h/2,h*.2,'#fff','center',w*.9,F,700);g.globalAlpha=G}
 else{const b=back[s.n],key=b&&(k=='Chroma Blue'&&s.n=='HDMI 4'||k=='Chroma Green'&&s.n=='SDI 4');g.globalAlpha=G*(key?a:1);R(x,y,w,h,b||`hsl(${hue[s.n]} 34% 38%)`);if(!b){g.fillStyle=`hsl(${hue[s.n]} 36% 50%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.36,y+h*.4);g.lineTo(x+w*.6,y+h*.74);g.lineTo(x+w*.8,y+h*.5);g.lineTo(x+w,y+h*.8);g.lineTo(x+w,y+h);g.fill()}g.globalAlpha=G;if(b)man(x,y,w,h,'#e9d9c5');fit(s.n,x+w*.05,y+h*.13,Math.max(9,h*.13),'#fff','left',w*.6,F,700)}
 g.restore()};
/* the picture of a mix: q = {bg, to, p, fx, L:[{s, b:[x,y,w,h], k, a, o, e}]} ; o = how visible, e = border */
const pic=(x,y,w,h,q)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();tile(x,y,w,h,q.bg);if(q.to!==undefined&&q.fx=='MIX'){g.globalAlpha=q.p;tile(x,y,w,h,q.to);g.globalAlpha=1}else if(q.to!==undefined&&q.fx=='WIPE'){g.save();g.beginPath();q.rv?g.rect(x+w*(1-q.p),y,w*q.p,h):g.rect(x,y,w*q.p,h);g.clip();tile(x,y,w,h,q.to);g.restore();if(q.e&&q.p>0&&q.p<1)R(x+w*(q.rv?1-q.p:q.p)-w*q.e[0]/2,y,w*q.e[0],h,q.e[1])}
 for(const l of q.L||[]){if(!l.o)continue;const [a,b,c,d]=l.b,X=x+a*w,Y=y+b*h,W=c*w,H=d*h;g.globalAlpha=l.o;if(l.e&&l.e[0]){const e=l.e[0]*w;R(X-e,Y-e,W+2*e,e,l.e[1]);R(X-e,Y+H,W+2*e,e,l.e[1]);R(X-e,Y,e,H,l.e[1]);R(X+W,Y,e,H,l.e[1])}tile(X,Y,W,H,l.s,l.k,l.a);g.globalAlpha=1}
 if(q.f){g.globalAlpha=q.f;R(x,y,w,h,q.fc);g.globalAlpha=1}g.restore()};
const box=(x,y,w,h,c,l=3)=>{g.strokeStyle=c;g.lineWidth=l;g.strokeRect(x+l/2,y+l/2,w-l,h-l)};
const tag=(s,x,y)=>{R(x-56,y-13,112,26,'rgba(96,98,102,.75)');fit(s,x,y+1,19,'#fff','center',106,MF)};
/* ---------- the four views of the monitor (page 9) ---------- */
const chip=(s,x,y,w)=>{R(x,y,w,30,'rgba(96,98,102,.9)');fit(s,x+w/2,y+16,20,'#fff','center',w-6)};
const view=S=>{const m=S.mon,I=S.vin,B=S.lb,st=S.sts;if(m=='PGM'){pic(0,0,800,480,S.pgm);return tag(B[4],400,464)}if(m=='STILL'){tile(0,0,800,480,st);return tag(B[6],400,464)}
 const red=i=>S.on==i||S.to===i;
 if(m=='MULTI-VIEW'){pic(0,0,400,240,S.pvw);tag(B[5],200,222);pic(400,0,400,240,S.pgm);tag(B[4],600,222);for(let i=0;i<4;i++){const x=200*(i%2),y=240+120*(i>>1);tile(x,y,200,120,{n:I[i].n});tag(B[i],x+100,y+103);if(red(i))box(x,y,200,120,'#e3202a',4);hit(x,y,200,120,'touch:'+i)}
  tile(400,240,400,240,st);tag(B[6],600,463);if(red(4))box(400,240,400,240,'#e3202a',4);hit(400,240,400,240,'touch:4');return}
 for(let i=0;i<4;i++){const x=400*(i%2),y=240*(i>>1);tile(x,y,400,240,{n:I[i].n});R(x,y+198,400,42,'rgba(70,72,76,.65)');t(B[i],x+22,y+219,20,'#fff','left',MF);chip('1080p',x+231,y+204,80);chip(I[i].k,x+315,y+204,80);if(red(i))box(x,y,400,240,'#e3202a',5);hit(x,y,400,240,'touch:'+i)}};
/* ---------- parts of a menu page; numbers in dots of the pictures (920 wide) ---------- */
const RED='#d8202a',GRN='#0f9a48';
const key=(x,y,w,h,b='#525359')=>{R(x,y,w,h,'#17181a');R(x,y,w-3,h-3,'#a3a5aa');R(x+3,y+3,w-6,h-6,b)};
const lab=(s,x,y,w,h,o={})=>{const L=String(s).split('\n'),n=L.length,f=o.f||20,q=f*1.08;L.forEach((l,i)=>fit(l,x+w/2,y+h/2+(i-(n-1)/2)*q+1,l=='ANALOG/'?14:f,o.c||'#fff','center',w-6))};
const val=(s,x,y,w,h,c,o={})=>{R(x,y,w,h,c||'#0b0b0c');if(!s)return;const num=/\d/.test(s)||/Inf|Center|Left|Right|Bottom|Middle|Top|Pre|Post/.test(s);fit(s,o.l?x+5:x+w-7,y+h/2+1,num?19:20,'#fff',o.l?'left':'right',w-9,num?MF:F)};
const dial=(x,y,a,c)=>{g.save();g.translate(x,y);g.fillStyle='#0b0b0c';for(let i=0;i<11;i++){g.save();g.rotate((-150+30*i)*Math.PI/180);g.fillRect(-2.5,-26,5,7);g.restore()}g.fillStyle='#dadbdd';g.beginPath();g.arc(0,0,20,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(0,0,16.5,0,7);g.fill();g.rotate(a*Math.PI/180);R(-2,-15,4,14,'#fff');g.restore()};
const tri=(x,y,d,r=15)=>{g.beginPath();const P=d=='up'?[[0,-r],[r,r],[-r,r]]:d=='down'?[[0,r],[r,-r],[-r,-r]]:d=='left'?[[-r,0],[r,-r],[r,r]]:[[r,0],[-r,-r],[-r,r]];P.forEach(([a,b],i)=>i?g.lineTo(x+a,y+b):g.moveTo(x+a,y+b));g.fill()};
const arrow=(x,y,d,a,s=53)=>{key(x,y,s,s);g.fillStyle='#fff';tri(x+s/2,y+s/2,d,s>60?14:13);hit(x,y,s,s,a)};
const led=(x,y,on,l,a,o={})=>{key(x,y,71,71);R(x+2,y+3,67,14,on?GRN:'#0b0b0c');lab(l,x,y+15,71,54,{c:o.c,f:o.f});hit(x,y,71,71,a);if(o.cur)box(x-3,y-3,77,77,'#fff',2)};
const E={
 title:e=>{if(!e.s)return;g.font=`400 28px ${F}`;const w=Math.max(257,g.measureText(e.s).width+12);R(0,0,w,36,'#0b0b0c');t(e.s,4,19,28)},
 head:e=>{R(e.x,e.y,e.w,36,'#0b0b0c');t(e.s,e.x+8,e.y+19,27)},
 l:e=>t(e.s,e.x,e.y+1,20),c:e=>t(e.s,e.x,e.y+1,20,'#fff','center'),n:e=>{e.s.split('\n').forEach((s,i)=>t(s,e.x,e.y+30*i,22,'#fff','center'))},
 v:e=>R(e.x,e.y,4,e.h,'#0b0b0c'),d:e=>R(e.x,e.y,e.w,e.h||28,'#0b0b0c'),t:e=>{g.fillStyle='#0b0b0c';tri(e.x,e.y,e.d,14)},a:e=>arrow(e.x,e.y,e.d,e.a,e.w),
 m:e=>{R(e.x,e.y,73,73,'#0b0b0c');[['OVER','#f2f2f0'],['-6','#f2e31c'],['-18','#f2e31c'],['-30','#12a04c'],['-48','#12a04c']].forEach(([n,c],i)=>{const y=e.y+8+14*i;const on=v=>v!=null&&v>=[0,-6,-18,-30,-48][i];R(e.x+7,y-4,13,8,on(e.L)?c:'#4b4d50');if(e.st)R(e.x+53,y-4,13,8,on(e.L)?c:'#4b4d50');t(n,e.st?e.x+36:e.x+44,y+1,12,'#fff','center');if(!e.st&&i)t('dB',e.x+62,y+1,9,'#fff','center')})},
 f:e=>{const kn=e.ang!=null,w=e.w||108;key(e.x,e.y,w,71);const L=e.l.split('\n');L.length>1?L.forEach((s,i)=>fit(s,e.x+5,e.y+10+14*i,15,'#fff','left',w-9)):fit(e.l,e.x+5,e.y+19,20,e.dim?'#9b9da1':'#fff','left',(kn?112:w)-9);val(e.v,e.x+3,e.y+36,(kn?107:w)-6,31,e.cur&&!e.on?RED:e.on?GRN:e.on===-1?RED:0,{l:e.left});if(e.dim){g.globalAlpha=.45;R(e.x+3,e.y+3,w-6,65,'#525359');g.globalAlpha=1}if(kn)dial(e.x+146,e.y+36,e.ang,e.kc);hit(e.x,e.y,w,71,e.a)},
 ip:e=>{key(e.x,e.y,218,71);t(e.l,e.x+5,e.y+19,20,e.dim?'#9b9da1':'#fff');R(e.x+3,e.y+36,212,31,'#0b0b0c');e.v.split('.').forEach((p,i)=>{const x=e.x+4+53*i;if(e.cur&&e.seg==i)R(x,e.y+36,42,31,RED);t(p,x+40,e.y+53,19,e.dim?'#8b8d91':'#fff','right',MF);if(i<3)t('.',x+42,e.y+53,19,'#fff','left',MF);hit(x,e.y+36,52,31,e.a+':'+i)});hit(e.x,e.y,218,36,e.a+':0')},
 g:e=>{const n=e.o.length,w=82.5*Math.min(n,e.per||9)-9;if(e.s!=null){R(e.x,e.y,w+1,e.bh||28,'#0b0b0c');t(e.s,e.x+3,e.y+15,20)}const y0=e.y+(e.s!=null?28:0);if(e.s!=null)R(e.x,y0,w+1,72+(n>(e.per||9)?e.dy||92:0),'#0b0b0c');e.o.forEach((l,i)=>{const r=i/(e.per||9)|0,c=i%(e.per||9);if(l==null)return;led(e.x+1+82.5*c,y0+r*(e.dy||92),e.on.includes(i),l,e.a+':'+i,{c:e.cl&&e.cl[i],f:e.f,cur:0})});if(e.cur)box(e.x-4,e.y-4,w+9,(e.s!=null?28:0)+79,'#fff',2)},
 s:e=>{R(e.x,e.y,e.w,36,'#0b0b0c');fit(e.l,e.x+6,e.y+19,20,'#fff','left',e.w-74);R(e.x+e.w-59,e.y+4,54,28,e.on?GRN:'#54565b');t(e.on?'ON':'OFF',e.x+e.w-32,e.y+19,20,'#fff','center');hit(e.x,e.y,e.w,36,e.a)},
 o:e=>led(e.x,e.y,e.on,e.l,e.a),b:e=>{key(e.x,e.y,e.w,e.h||71);lab(e.l,e.x,e.y,e.w,e.h||71,{f:e.f});hit(e.x,e.y,e.w,e.h||71,e.a)},
 e:e=>{R(e.x,e.y,73,33,'#0b0b0c');t('Edit',e.x+36,e.y+17,20,'#fff','center');hit(e.x,e.y,73,33,e.a)},
 x:e=>{R(e.x,e.y,e.w||184,e.h||37,e.on?GRN:'#0b0b0c');if(e.n)t(e.n,e.x-28,e.y+(e.h||37)/2+1,21,'#fff','center');if(e.v)fit(e.v,e.x+10,e.y+(e.h||37)/2+1,19,'#fff','left',(e.w||184)-16,MF);hit(e.x,e.y,e.w||184,e.h||37,e.a)},
 T:e=>{R(e.x,e.y,184,37,'#0b0b0c');t(e.l,e.x+5,e.y+20,20,'#fff','left')},
 w:e=>{R(e.x,e.y,184,37,'#0b0b0c');g.font=`400 19px ${MF}`;const c=g.measureText('0').width,x=e.x+92-c*Math.max(e.s.length,1)/2;R(x+c*e.i-.5,e.y+6,c+1,25,RED);[...e.s].forEach((l,i)=>t(l,x+c*(i+.5),e.y+20,19,'#fff','center',MF))},
 r:e=>e.s.split('\n').forEach((s,i,a)=>t(s,e.x,e.y+(i-(a.length-1)/2)*18,20,'#fff','right')),
 p:e=>{R(258,129,405,73,'#0b0b0c');t(e.s,460,167,27,'#fff','center')}
};
const mat=(S,M)=>{if(M.full)return;g.fillStyle='rgba(116,118,126,.8)';g.fillRect(0,0,800,480)};
const menu=(S,M)=>{if(M.id=='assign'){const m=S.mon;view({...S,mon:'INPUT'})}else if(M.full)pic(0,0,800,480,S.pvw);else view(S);if(hot)hot.length=0;mat(S,M);g.save();g.scale(1/1.15,1/1.15);g.translate(0,55.2);if(M.id=='assign')for(const e of M.els)if(e.k=='g')R(e.x-3,e.y-4,82.5*e.o.length-2,80,'rgba(110,112,118,.85)');if(M.band)R(0,360,920,137,'rgba(80,82,88,.5)');for(const e of M.els)E[e.k](e);g.restore()};
const draw=(c,X,Y,W,H,S,L)=>{g=c;hot=L||null;g.save();g.translate(X,Y);g.scale(W/800,H/480);g.beginPath();g.rect(0,0,800,480);g.clip();if(!S||!S.pw)R(0,0,800,480,'#050607');else if(S.menu)menu(S,S.menu);else view(S);g.restore();
 if(L)for(const q of L)if(S&&S.menu){q[0]/=1.15;q[1]=(q[1]+55.2)/1.15;q[2]/=1.15;q[3]/=1.15}};
const outs=(c,W,H,S)=>{g=c;hot=null;g.setTransform(1,0,0,1,0,0);R(0,0,W,H,'#1d2021');const w=(W-20)/2;[['PGM',S.o1],['AUX',S.o2]].forEach(([n,q],i)=>{const x=i*(w+20);S.pw?pic(x,0,w,H,q):R(x,0,w,H,'#050607')})};
/* ---------- lights ---------- */
const NO='#4d5052';
const lights=S=>{const L={},p=S.pw,on=(k,v,c)=>{L[k]=!p?C.dark:v?c:C.off},bl=(k,c)=>{if(p)L[k]=[c,C.off]};for(let i=0;i<9;i++)on('se'+i,S.pgid==(i<8?'ch'+(i+1):'out'),C.white);
 ['MULTI-VIEW','INPUT','STILL','PGM'].forEach((n,i)=>on('mo'+i,S.mon==n,C.green));['CUT','MIX','WIPE'].forEach((n,i)=>on('tr'+i,S.fx==n,C.green));on('trs',S.pgid=='tr',C.white);on('ias',S.pgid=='assign',C.white);on('cos',S.pgid=='comp',C.white);on('frz',S.frz,C.white);on('fade',S.fd>=1,C.white);if(S.fd>0&&S.fd<1)bl('fade',C.white);
 for(let i=0;i<5;i++){on('vi'+i,S.on==i,C.red);if(S.to!=null&&(S.to===i||S.on===i))bl('vi'+i,C.red)}for(let i=0;i<3;i++)on('co'+i,S.lay[i],C.white);
 const lamp=(k,v,c)=>L[k]=p&&v?c:NO;for(let i=0;i<4;i++){['LINE','VIDEO'].forEach(n=>lamp('in'+i+n,S.ip[i]==n,C.orange));lamp('fo'+i,S.fo[i],S.fo[i]==2?C.red:C.green);if(p&&S.fo[i]==3)L['fo'+i]=[C.red,NO]}
 for(let i=0;i<8;i++)lamp('l'+i,S.lv[i]!=null,S.lv[i]>=0?C.red:C.green);[0,-6,-18,-30,-48].forEach((d,j)=>lamp('m'+j,S.lm!=null&&S.lm>=d,j?j<2?C.orange:C.green:C.red));lamp('sig',S.lu!=null&&S.lu>=-48,S.lu>=0?C.red:C.green);L.hdcp=NO;if(p&&S.hd)L.hdcp=[C.red,NO];return L};
/* the state at the start, used until the practice panel has sent its own */
const base=/*BASE*/{"pw":1,"si":0,"sl":0,"sc":0,"sb":0,"sts4":[null,null,null,null],"mon":"MULTI-VIEW","fx":"MIX","on":0,"to":null,"p":0,"lay":[0,0,0],"lo":[0,0,0],"frz":0,"fd":0,"lv":[null,null,null,null,null,null,null,null],"lc":[null,null,null,null,null,null,null,null],"lm":null,"la":[null,null],"lu":null,"pvw":{"bg":{"n":"SDI 1"},"L":[{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":1,"e":[0.0023809523809523807,"rgb(128,128,128)"]},{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":1,"e":[0.0023809523809523807,"rgb(128,128,128)"],"k":"Chroma Blue","a":0},{"s":null,"b":[0,0,1,1],"o":0,"k":"Chroma Blue","a":0}]},"pgm":{"bg":{"n":"SDI 1"},"L":[{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":0,"e":[0.0023809523809523807,"rgb(128,128,128)"]},{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":0,"e":[0.0023809523809523807,"rgb(128,128,128)"],"k":"Chroma Blue","a":0},{"s":null,"b":[0,0,1,1],"o":0,"k":"Chroma Blue","a":0}],"f":0,"fc":"#000"},"aux":{"bg":{"n":"SDI 1"},"L":[]},"o1":{"bg":{"n":"SDI 1"},"L":[{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":0,"e":[0.0023809523809523807,"rgb(128,128,128)"]},{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":0,"e":[0.0023809523809523807,"rgb(128,128,128)"],"k":"Chroma Blue","a":0},{"s":null,"b":[0,0,1,1],"o":0,"k":"Chroma Blue","a":0}],"f":0,"fc":"#000"},"o2":{"bg":{"n":"SDI 1"},"L":[{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":1,"e":[0.0023809523809523807,"rgb(128,128,128)"]},{"s":{"n":"HDMI 3"},"b":[0.07500000000000001,0.125,0.25,0.25],"o":1,"e":[0.0023809523809523807,"rgb(128,128,128)"],"k":"Chroma Blue","a":0},{"s":null,"b":[0,0,1,1],"o":0,"k":"Chroma Blue","a":0}]},"sts":null,"lb":["INPUT 1","INPUT 2","INPUT 3","INPUT 4","PGM","PVW","STILL"],"vin":[{"n":"SDI 1","k":"SDI"},{"n":"SDI 2","k":"SDI"},{"n":"SDI 3","k":"SDI"},{"n":"SDI 4","k":"SDI"}],"ip":["LINE","LINE","LINE","LINE"],"fo":[0,0,0,0],"pgid":"","hd":0,"fdr":[0,0,0,0,0,0,0,0,0],"kn":{"usb":0,"rev":0,"time":0.25,"k1":0.12549019607843137,"k2":0.12549019607843137,"g0":0,"g1":0,"g2":0,"g3":0},"menu":null,"bl":1}/*END*/,st=S=>S&&S.vin?S:{...base,pw:S&&S.pw!=null?S.pw:1};
return {draw:(c,X,Y,W,H,S,h)=>draw(c,X,Y,W,H,st(S),h),outs:(c,W,H,S)=>outs(c,W,H,st(S)),lights:S=>lights(st(S)),st,C};
})();
