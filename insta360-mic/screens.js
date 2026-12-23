/* Touchscreen of the Insta360 Mic receiver, redrawn from Insta360's own pictures (1280 x 498, black glass around the picture included).
   Only screens that Insta360 shows: main page in stereo and mono, page for all and for one transmitter, Control Center, Power Button Function and About Device. */
const MPS=(()=>{
const W=1280,H=498,CC=[['rxset','RX Settings'],['txset','TX Settings'],['mon','Monitoring Settings'],['conn','Connection'],['tc','Timecode'],['app','Connection APP'],['gen','General']];
const w='#ffffff',R='#d81920',G1='#74f0ae',G2='#00ff5c',DIM='#6a6a6a';
let g;const f=(s,b=500)=>g.font=`${b} ${s}px Arial,Helvetica,sans-serif`;
const tx=(t,x,y,s,c=w,al='left',b=600,mw)=>{f(s,b);g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.save();g.translate(x,y);g.scale(.8,1);g.fillText(t,0,0,mw&&mw/.8);g.restore()};
const rr=(x,y,ww,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+h,r);g.arcTo(x+ww,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+ww,y,r);g.closePath()};
const box=(x,y,ww,h,r,c)=>{rr(x,y,ww,h,r);g.fillStyle=c;g.fill()},fr=(x,y,ww,h,r,c,l)=>{rr(x,y,ww,h,r);g.strokeStyle=c;g.lineWidth=l;g.stroke()};
const dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()},cir=(x,y,r,c,l)=>{g.beginPath();g.arc(x,y,r,0,7);g.strokeStyle=c;g.lineWidth=l;g.stroke()};
const ln=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.stroke()};
/* icons: middle x, middle y, size, color */
const mic=(x,y,s,c,l=.1)=>{g.lineCap='round';box(x-.16*s,y-.5*s,.32*s,.62*s,.16*s,c);g.beginPath();g.arc(x,y-.04*s,.33*s,.1,Math.PI-.1);g.strokeStyle=c;g.lineWidth=l*s;g.stroke();ln([[x,y+.3*s],[x,y+.46*s]],c,l*s)};
const micO=(x,y,s,c)=>{fr(x-.17*s,y-.5*s,.34*s,.62*s,.17*s,c,.07*s);g.beginPath();g.arc(x,y-.06*s,.36*s,0,Math.PI);g.stroke();ln([[x,y+.3*s],[x,y+.48*s]],c,.07*s);ln([[x-.18*s,y+.48*s],[x+.18*s,y+.48*s]],c,.07*s)};
const mute=(x,y,s,c)=>{mic(x,y,s,c);ln([[x-.4*s,y-.42*s],[x+.42*s,y+.38*s]],R,.13*s)};
const wave=(x,y,s,c)=>{[.36,.62,.92,.62,.36].forEach((h,i)=>box(x+(i-2)*.24*s-.06*s,y-h*s/2,.12*s,h*s,.05*s,c))};
const phones=(x,y,s,c,l=.13)=>{g.beginPath();g.arc(x,y,.38*s,Math.PI,0);g.strokeStyle=c;g.lineWidth=l*s;g.lineCap='butt';g.stroke();for(const q of [-1,1]){box(x+q*.38*s-.065*s,y-.02*s,.13*s,.42*s,.03*s,c);box(x+q*.3*s-.12*s,y+.1*s,.24*s,.32*s,.05*s,c)}};
const phonesO=(x,y,s,c)=>{g.beginPath();g.arc(x,y,.42*s,Math.PI,0);g.strokeStyle=c;g.lineWidth=.07*s;g.stroke();for(const q of [-1,1])fr(q<0?x-.42*s:x+.2*s,y+.04*s,.22*s,.4*s,.07*s,c,.07*s)};
const clock=(x,y,s,c,l=.12)=>{cir(x,y,.42*s,c,l*s);ln([[x,y-.22*s],[x,y+.02*s],[x+.18*s,y+.02*s]],c,l*.9*s)};
const cam=(x,y,s,c)=>{g.lineJoin='round';ln([[x-.48*s,y-.24*s],[x-.24*s,y-.24*s],[x-.18*s,y-.4*s],[x+.18*s,y-.4*s],[x+.24*s,y-.24*s],[x+.48*s,y-.24*s],[x+.48*s,y+.4*s],[x-.48*s,y+.4*s],[x-.48*s,y-.24*s]],c,.1*s);cir(x,y+.06*s,.18*s,c,.1*s)};
const lock=(x,y,s,c)=>{box(x-.36*s,y-.06*s,.72*s,.5*s,.08*s,c);g.beginPath();g.arc(x,y-.14*s,.22*s,Math.PI,0);g.lineTo(x+.22*s,y);g.moveTo(x-.22*s,y-.14*s);g.lineTo(x-.22*s,y);g.strokeStyle=c;g.lineWidth=.11*s;g.stroke()};
const batH=(x,y,s,c)=>{box(x-.38*s,y-.32*s,.9*s,.64*s,.1*s,c);box(x-.5*s,y-.15*s,.07*s,.3*s,.03*s,c)},batV=(x,y,s,c)=>{box(x-.29*s,y-.36*s,.58*s,.8*s,.09*s,c);box(x-.13*s,y-.48*s,.26*s,.08*s,.03*s,c);box(x-.21*s,y-.28*s,.42*s,.13*s,.02*s,'#000')};
const sig=(x,y,s,c)=>[.22,.42,.7,1].forEach((h,i)=>box(x+(i-1.5)*.26*s-.07*s,y+.45*s-h*.9*s,.15*s,h*.9*s,.05*s,c));
const rec=(x,y,r,s)=>{dot(x,y,r,R);if(s){dot(x+.45*r,y+.45*r,.72*r,'#000');tx('S',x+.55*r,y+.98*r,1.5*r,w,'center')}};
const pw=(x,y,s,c)=>{cir(x,y,.46*s,c,.07*s);g.beginPath();g.arc(x,y+.02*s,.2*s,-Math.PI/2+.6,Math.PI*1.5-.6);g.strokeStyle=c;g.lineWidth=.07*s;g.stroke();ln([[x,y-.24*s],[x,y-.02*s]],c,.07*s)};
const ICON={rxset:(x,y,s,c)=>{fr(x-.5*s,y-.2*s,1*s,.52*s,.13*s,c,.07*s);dot(x+.3*s,y-.08*s,.3*s,'#000');cir(x+.3*s,y-.08*s,.22*s,c,.07*s);dot(x+.3*s,y-.08*s,.07*s,c)},txset:micO,mon:phonesO,conn:(x,y,s,c)=>{fr(x-.42*s,y-.42*s,.5*s,.56*s,.15*s,c,.07*s);fr(x-.08*s,y-.14*s,.5*s,.56*s,.15*s,c,.07*s)},tc:(x,y,s,c)=>clock(x,y,s,c,.07),app:(x,y,s,c)=>{fr(x-.3*s,y-.46*s,.6*s,.92*s,.09*s,c,.07*s);ln([[x-.1*s,y+.28*s],[x+.1*s,y+.28*s]],c,.07*s)},gen:(x,y,s,c)=>{const p=[...Array(7)].map((_,i)=>[x+.46*s*Math.sin(i*Math.PI/3),y-.46*s*Math.cos(i*Math.PI/3)]);ln(p,c,.07*s);cir(x,y,.16*s,c,.07*s)},pow:pw};
const bar=(x,y)=>box(x-84,y-5,168,10,5,'#8c8c8c');
const main=m=>{const T=136,s=60;box(253,102,60,64,10,w);tx('1',283,155,58,'#000','center',700);
 const X=m?[['t','M',355],['t','32',429],['c',0,506],['k',0,586],['h',0,662],['t','+4',734]]:[['t','S',351],['t','32b',435],['k',0,537],['h',0,615],['t','+4',690]];
 for(const [q,v,x] of X)q=='t'?tx(v,x,T+24,66,w,'center',600):({c:clock,k:cam,h:phones})[q](x,T,72,w);lock(m?912:912,T,66,w);batH(988,T,62,w);
 for(let x=250;x<1030;x+=8){g.fillStyle='#4a4a4a';g.fillRect(x,170,4,2)}
 for(const [x,n,mu] of [[250,m?'1':'L',!m],[652,m?'2':'R',0]]){fr(x,180,380,230,14,'#3a3a3a',4);rec(x+45,227,29);sig(x+282,227,58,w);batV(x+346,227,62,w);tx(n,x+14,336,72,w);mu?mute(x+92,310,60,w):wave(x+96,310,60,w);tx('+2',x+362,336,66,DIM,'right');g.fillStyle='#3a3a3a';g.fillRect(x+14,376,348,5);g.fillRect(x+358,354,5,48);if(mu)g.fillRect(x+14,354,5,48);else{const q=g.createLinearGradient(x+14,0,x+150,0);q.addColorStop(0,G1);q.addColorStop(1,G2);box(x+14,354,136,48,4,q);box(x+186,354,5,48,1,'#19e070')}}};
const cc=(k,pk)=>{const i=Math.max(0,CC.findIndex(c=>c[0]==k));tx(CC[i][1],640,148,56,w,'center');ICON[CC[i][0]](640,271,128,w);if(CC[i-1])ICON[CC[i-1][0]](392,271,96,'#4d4d4d');if(CC[i+1])ICON[CC[i+1][0]](888,271,96,'#4d4d4d');bar(640,403)};
const D={main:()=>main(0),mono:()=>main(1),
 all:()=>{bar(640,86);for(const [i,x] of [[0,250],[1,514],[2,782]]){box(x,112,250,278,22,w);g.save();rr(x+4,116,102,54,14);g.fillStyle='#000';g.fill();g.restore();tx('ALL',x+54,160,46,w,'center',600)}dot(307,252,29,R);tx('REC',354,277,68,'#000');mute(640,252,82,'#000');wave(907,228,80,'#000');tx('STRONG',907,345,62,'#000','center',600);[w,DIM,DIM].forEach((c,i)=>dot(611+i*29,411,7,c))},
 tx1:()=>{bar(640,86);tx('TX1 (L)',252,146,56,DIM);tx('Gain',838,146,56,DIM,'right');fr(878-24,88,84,64,14,w,4);tx('+2',896,141,50,w,'center');g.save();g.beginPath();g.rect(955,80,40,80);g.clip();g.fillStyle=w;for(let i=0;i<14;i++){const a=i/14*6.283;g.beginPath();g.arc(955+27*Math.cos(a),120+27*Math.sin(a),5.5,0,7);g.fill()}cir(955,120,21,w,9);g.restore();
  box(250,166,250,208,18,w);box(514,166,250,208,18,w);box(782,166,250,208,18,'#202020');fr(782,166,250,208,18,'#3a3a3a',3);dot(303,270,29,R);tx('REC',352,295,68,'#000');mute(640,270,82,'#000');wave(907,270,80,'#6f6f6f');[DIM,w,DIM].forEach((c,i)=>dot(611+i*29,411,7,c))},
 cc:s=>cc(s.pick||'txset'),
 pbf:()=>{fr(291,96,126,294,28,'#3a3a3a',4);ln([[366,216],[340,242],[366,268]],w,9);tx('Power Button Function',683,148,52,w,'center',600,490);pw(666,271,150,w);g.strokeStyle='#4d4d4d';ln([[425,250],[452,250],[462,262],[462,298],[425,298]],'#4d4d4d',6);ln([[430,266],[448,266]],'#4d4d4d',5);ln([[430,281],[448,281]],'#4d4d4d',5);const x=918,y=271;ln([[x-34,y+22],[x+34,y+22]],'#4d4d4d',6);g.beginPath();g.arc(x,y+4,24,Math.PI,0);g.stroke();ln([[x-38,y-36],[x+38,y+38]],'#4d4d4d',6);bar(666,403)},
 about:s=>{const t=s.pick=='txv',q=.672,X=v=>245+v*q,Y=v=>80+v*q;fr(X(4),Y(24),196*q,454*q,40*q,'#3a3a3a',4);for(const d of [0,46])ln([[X(98+d),Y(212)],[X(56+d),Y(256)],[X(98+d),Y(300)]],w,8);tx((t?'TX':'RX')+' Version: V0.0.0.1',X(289),Y(207),64);tx('SN: IATEF240XXXXXX',X(289),Y(366),64);[0,1,2].forEach(i=>dot(X(546+i*44),Y(10),6,i==(t?1:0)?w:DIM));bar(X(588),Y(494))}};
/* tap areas: id, x, y, width, height */
const bars=[['rec',250,176,120,90],['link',480,176,132,90],['id',250,270,130,76],['gain',520,270,100,76],['level',250,350,372,64]],b2=bars.map(b=>[b[0]+'2',b[1]+402,...b.slice(2)]);
const spots={main:[['rxid',246,96,74,76],['ch',322,96,58,76],['f32',382,96,108,76],['cam',492,96,84,76],['ear',578,96,72,76],['rxgain',652,96,78,76],['lock',874,96,72,76],['rxbat',948,96,80,76],...bars.map(b=>b[0]=='id'?['muted',...b.slice(1)]:b),...b2],mono:[['rxid',246,96,74,76],['ch',322,96,68,76],['f32',392,96,72,76],['clock',466,96,78,76],['cam',546,96,78,76],['ear',626,96,70,76],['rxgain',698,96,74,76],['lock',874,96,72,76],['rxbat',948,96,80,76],...bars,...b2],
 all:[['rec',250,112,250,278],['mute',514,112,250,278],['nc',782,112,250,278]],tx1:[['name',246,90,160,68],['gain',730,84,270,76],['rec',250,166,250,208],['mute',514,166,250,208],['nc',782,166,250,208]],
 cc:[['prev',330,190,150,170],['open',500,90,280,300],['next',800,190,170,170]],pbf:[['back',291,96,126,294],['open',560,90,230,300]],about:[['back',246,94,136,310],['ver',430,160,400,70],['sn',430,266,420,70]]};
const draw=(c,cw,ch,s)=>{g=c;s=s||{};g.save();g.setTransform(cw/W,0,0,ch/H,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);(D[s.screen]||D.main)({pick:s.pg});g.restore()};
return {W,H,CC,spots,draw}})();
