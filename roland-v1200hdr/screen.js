/* V-1200HDR: draws the two touch screens from a list of parts. Sizes in the pixels of the manual pictures: 597 x 328 for a menu, plus the cross point strip below it. */
{
let g,hot=null;
const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',CY='#8fdbea',BG='#171e2d',LN='#2c5f94',W='#f2f4f5';
const COL={blue:'#235787',pale:'#345782',dark:'#151b29',red:'#862227',redon:'#ee3b34',green:'#2a8259',greenon:'#0c954b',orange:'#f34a44',violet:'#613198',lit:'#5c90c2',off:'#22324b'};
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},box=(x,y,w,h,c=LN,l=1)=>{g.strokeStyle=c;g.lineWidth=l;g.strokeRect(x+.5,y+.5,w-1,h-1)};
const T=(s,x,y,z=11.5,al='left',c=CY,mw=1e4)=>{s=String(s);g.fillStyle=c;g.font=`600 ${z}px ${F}`;g.textAlign=al;g.textBaseline='middle';const q=g.measureText(s).width;if(q>mw){g.save();g.translate(x,y);g.scale(mw/q,1);g.fillText(s,0,0);g.restore()}else g.fillText(s,x,y)};
const hit=(e,x=e.x,y=e.y,w=e.w,h=e.h,a=e.a)=>{if(hot&&a)hot.push([x,y,w,h,a])};
const lines=(s,x,y,z,c,mw)=>{const L=String(s).split('\n'),d=z*1.02;L.forEach((t,i)=>T(t,x,y+(i-(L.length-1)/2)*d,z,'center',c,mw))};
/* ---- practice pictures: plain tiles, no real cameras ---- */
const HUE=[214,24,0,268,0,0,168,330,46,196],bars=(x,y,w,h,c)=>c.forEach((q,i)=>R(x+w/c.length*i,y,w/c.length+1,h,q));
const man=(x,y,w,h)=>{g.fillStyle='#e9d9c5';g.beginPath();g.arc(x+w*.5,y+h*.42,h*.16,0,7);g.fill();g.beginPath();g.arc(x+w*.5,y+h*1.02,h*.36,Math.PI,0);g.fill()};
/* s: name of a source or a small picture list q. k = colour that is taken away, a = how much of it stays */
const tile=(x,y,w,h,s,k,a=1,q={})=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const G=g.globalAlpha,[t,n]=String(s||'').split(' '),sm=Math.max(6,h*.12);
 if(s&&typeof s=='object'){pic(x,y,w,h,s)}
 else if(!s||s=='N/A'||s=='BLACK')R(x,y,w,h,'#000');
 else if(t=='PATTERN'){const p=s.slice(8);if(/BAR/.test(p))bars(x,y,w,h,p[0]=='7'?['#bfbfbf','#bfbf00','#00bfbf','#00bf00','#bf00bf','#bf0000','#0000bf','#000']:['#fff','#ff0','#0ff','#0f0','#f0f','#f00','#00f','#000']);else if(p[0]=='#'||p[0]=='h')R(x,y,w,h,p);else if(p=='RAMP'){const r=g.createLinearGradient(x,0,x+w,0);r.addColorStop(0,'#000');r.addColorStop(1,'#fff');R(x,y,w,h,r)}else if(p=='STEP')bars(x,y,w,h,Array.from({length:10},(_,i)=>`rgb(${[0,0,0].map(()=>Math.round(i*28.3))})`));else{R(x,y,w,h,'#000');g.strokeStyle='#fff';g.lineWidth=1;if(p=='HATCH')for(let i=0;i<=16;i++){g.strokeRect(x+w*i/16,y,.01,h);if(i<10)g.strokeRect(x,y+h*i/9,w,.01)}else box(x,y,w,h,'#fff',Math.max(1,h*.01))}}
 else if(s=='SDI 3'){g.globalAlpha=G*(k=='GREEN'?a:1);R(x,y,w,h,'#20b34a');g.globalAlpha=G;man(x,y,w,h);T('SDI 3, green backdrop',x+w*.04,y+h*.92,sm,'left',k=='GREEN'?'#fff':'#06210e',w*.9)}
 else if(s=='SDI 5'){R(x,y,w,h,'#c02a2a');T('Title from SDI 5',x+w/2,y+h*.8,h*.13,'center','#fff',w*.7)}
 else if(s=='SDI 6'){g.globalAlpha=G*(k=='BLACK'?a:1);R(x,y,w,h,'#000');g.globalAlpha=G*(k=='WHITE'?a:1);R(x+w*.1,y+h*.7,w*.8,h*.2,'#fff');g.globalAlpha=G;if(!k)T('SDI 6, key shape',x+w*.04,y+h*.12,sm,'left','#fff',w*.9)}
 else if(t=='HDMI'){const u=[205,285,140,35][n-1];R(x,y,w,h,`hsl(${u} 30% 24%)`);R(x+w*.1,y+h*.14,w*.8,h*.6,'#eef2f2');R(x+w*.1,y+h*.14,w*.8,h*.1,`hsl(${u} 45% 45%)`);for(let i=0;i<3;i++)R(x+w*.16,y+h*(.34+.11*i),w*(.6-.12*i),h*.045,'#8a979b');T(s,x+w*.05,y+h*.9,sm,'left','#fff',w*.9)}
 else if(t=='STILL'||t=='EXP'||t=='RE-ENTRY'){R(x,y,w,h,t=='STILL'?'#5a4a7a':'#4a5560');T(s+(q.l?': '+q.l:''),x+w/2,y+h/2,h*.13,'center','#fff',w*.9)}
 else{const i=+n-1,u=HUE[i]||200;R(x,y,w,h,`hsl(${u} 34% 38%)`);g.fillStyle=`hsl(${u} 36% 50%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.36,y+h*.4);g.lineTo(x+w*.6,y+h*.74);g.lineTo(x+w*.8,y+h*.5);g.lineTo(x+w,y+h*.8);g.lineTo(x+w,y+h);g.fill();man(x+((i%3)-1)*w*.22,y,w,h);R(x,y+h-sm*1.5,w*.34,sm*1.5,'rgba(0,0,0,.6)');T(s,x+w*.04,y+h-sm*.72,sm,'left','#fff',w*.28)}
 g.restore()};
/* wipes: only the nine shapes that the manual draws; the light part is the new picture */
const wipe=(n,x,y,w,h,p)=>{const c=n%3,r=n/3|0,W_=c==1&&(n==1||n==7||n==4)?w:w,X=[[0,0,p,p],[0,.5-p/2,1,p],[1-p,0,p,p],[0,0,p,1],[.5-p/2,.5-p/2,p,p],[0,0,1,p],[0,1-p,p,p],[.5-p/2,0,p,1],[1-p,1-p,p,p]][n];return [x+X[0]*w,y+X[1]*h,X[2]*w,X[3]*h]};
/* a mixed picture: {b: background, t: next, p, fx, wp, rv, bw, bc, c:[{s,key,k,a,r:[x,y,w,h],bw,bc,vx,vy,vz,o,wp}], f: fade to black, z: frozen} */
const pic=(x,y,w,h,q)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();tile(x,y,w,h,q.b);
 if(q.t){if(q.fx!='WIPE'){const G=g.globalAlpha;if(q.fx=='NAM')g.globalCompositeOperation='lighten';if(q.fx=='FAM'){g.globalAlpha=G*Math.min(1,2-2*q.p);R(x,y,w,h,'#000');tile(x,y,w,h,q.b);g.globalCompositeOperation='lighter';g.globalAlpha=G*Math.min(1,2*q.p);if(q.p>.5){g.globalCompositeOperation='source-over';R(x,y,w,h,'#000');g.globalAlpha=G*(2-2*q.p);tile(x,y,w,h,q.b);g.globalCompositeOperation='lighter';g.globalAlpha=G}}else g.globalAlpha=G*q.p;tile(x,y,w,h,q.t);g.globalAlpha=G;g.globalCompositeOperation='source-over'}
  else{const [a,b,c,d]=wipe(q.wp,x,y,w,h,q.rv?1-q.p:q.p),e=q.bw*w/1920;g.save();if(!q.rv){if(e&&c>0&&d>0)R(a-e,b-e,c+2*e,d+2*e,q.bc);g.beginPath();g.rect(a,b,c,d);g.clip();tile(x,y,w,h,q.t)}else{tile(x,y,w,h,q.t);if(e&&c>0&&d>0)R(a-e,b-e,c+2*e,d+2*e,q.bc);g.beginPath();g.rect(a,b,c,d);g.clip();tile(x,y,w,h,q.b)}g.restore()}}
 for(const n of q.c||[]){if(!n.o)continue;g.save();g.globalAlpha*=n.wp==null?n.o:1;if(n.wp!=null&&n.o<1){const [a,b,c,d]=wipe(n.wp,x,y,w,h,n.o);g.beginPath();g.rect(a,b,c,d);g.clip()}
  if(n.r){const [a,b,c,d]=n.r,X=x+a*w,Y=y+b*h,Q=c*w,H=d*h,e=n.bw*w/1920;if(e)R(X-e,Y-e,Q+2*e,H+2*e,n.bc);g.beginPath();g.rect(X,Y,Q,H);g.clip();const z=n.vz||c,zw=n.vz?w*z:Q,zh=n.vz?h*z:H;layer(X+Q/2-zw/2+(n.vx||0)*w,Y+H/2-zh/2+(n.vy||0)*h,zw,zh,n)}else layer(x,y,w,h,n);g.restore()}
 if(q.f){g.globalAlpha=q.f;R(x,y,w,h,'#000');g.globalAlpha=1}g.restore()};
const layer=(x,y,w,h,n)=>{if(n.ext){/* external key: the white part of KEY shows FILL */if(n.ext=='SDI 6'){g.save();g.beginPath();g.rect(x+w*.1,y+h*.7,w*.8,h*.2);g.clip();tile(x,y,w,h,n.s);g.restore()}else tile(x,y,w,h,n.s)}else tile(x,y,w,h,n.s,n.k,n.a)};
/* ---- parts of the menu screens ---- */
const fit=(t,z,mw)=>{g.font=`600 ${z}px ${F}`;return Math.min(1,mw/Math.max(...String(t).split('\n').map(s=>g.measureText(s).width)))};
const E={
 W:e=>{R(e.x,e.y,e.w,e.h,BG);if(e.x||e.y||e.w<597)box(e.x-1,e.y-1,e.w+2,e.h+2,'#4a7fb0');T(e.t,e.x+3,e.y+6.8,12);R(e.x,e.y+13,e.w,1,'#5f93a8');if(e.c){const X=e.x+e.w-7,Y=e.y+6.5;g.strokeStyle=CY;g.lineWidth=1.2;g.beginPath();g.moveTo(X-3,Y-3);g.lineTo(X+3,Y+3);g.moveTo(X+3,Y-3);g.lineTo(X-3,Y+3);g.stroke();hit(e,e.x+e.w-34,e.y,34,20,e.c)}},
 B:e=>{const c=COL[e.f||'blue']||e.f;R(e.x,e.y,e.w,e.h,c);if(e.f=='dark')box(e.x,e.y,e.w,e.h);if(e.s)box(e.x-.5,e.y-.5,e.w+1,e.h+1,'#bfe9f2',1.4);if(e.t)lines(e.t,e.x+e.w/2,e.y+e.h/2+(e.dy||0),e.z||12,e.dim||e.dimf||e.f=='red'||e.f=='green'?'#0c1220':e.f=='redon'||e.f=='greenon'||e.f=='orange'||e.f=='violet'||e.wh?W:CY,e.w-3);hit(e)},
 V:e=>{const H=e.hh||14;box(e.x,e.y,e.w,e.h);R(e.x+1,e.y+1,e.w-2,H-1,e.pale?COL.pale:COL.blue);if(e.n)T(e.l,e.x+3,e.y+H/2+.5,8,'left');if(e.s)box(e.x-.5,e.y-.5,e.w+1,e.h+1,'#bfe9f2',1.4);if(!e.n)T(e.l,e.x+2,e.y+H/2+.8,11.5,'left',CY,e.w-4-(e.led!=null?12:0));if(e.led!=null){R(e.x+e.w-12,e.y+2,10,10,'#0f1522');R(e.x+e.w-11,e.y+3,8,8,e.led==1?'#23823f':e.led==2?'#c02020':'#101725')}
  R(e.x+2,e.y+H+1,e.w-4,e.h-H-3,e.c?'#e23a34':BG);const Y=e.y+H+(e.h-H)/2;if(e.v2!=null){T(e.v,e.x+3,Y-6,11,'left',W,e.w-6);T(e.v2,e.x+e.w-3,Y+6,11,'right',W,e.w-6)}else{T(e.v,e.al=='l'?e.x+4:e.x+e.w-4-(e.u?10:0),Y,13,e.al=='l'?'left':'right',W,e.w-8-(e.u?10:0));if(e.u)T(e.u,e.x+e.w-2,e.y+e.h-6,7.5,'right',W)}hit(e)},
 H:e=>{box(e.x,e.y,e.w,e.h);if(e.al&&String(e.t).includes('\n'))lines(e.t,e.x+e.w/2,e.y+e.h/2,e.z||11.5,CY,e.w-6);else T(e.t,e.x+(e.al?e.w/2:4),e.y+e.h/2+.5,e.z||11.5,e.al?'center':'left',CY,e.w-6)},
 F:e=>{box(e.x,e.y,e.w,e.h);hit(e)},
 R:e=>R(e.x,e.y,e.w,e.h,e.f),
 T:e=>T(e.t,e.x,e.y,e.z||11.5,e.al||'left',e.c||CY,e.mw||1e4),
 L:e=>{g.strokeStyle=e.c||CY;g.lineWidth=1;g.beginPath();e.p.forEach((q,i)=>i%2||(i?g.lineTo(q+.5,e.p[i+1]+.5):g.moveTo(q+.5,e.p[1]+.5)));g.stroke()},
 /* a field of crossings: col[i] = row that is on (or -1) */
 M:e=>{e.on.forEach((r,c)=>{for(let i=0;i<e.n;i++){const x=e.x+e.pw*c,y=e.y+e.ph*i;R(x,y,e.pw-1.4,e.ph-1.4,i==r?'#4a8bbb':COL.blue);hit(e,x,y,e.pw,e.ph,`${e.a}:${c}:${i}`)}})},
 /* wipe patterns */
 I:e=>{R(e.x,e.y,e.w,e.h,COL.dark);if(e.n<0)T('CUT',e.x+e.w/2,e.y+e.h/2+.5,11.5,'center');else{const [a,b,c,d]=wipe(e.n,e.x,e.y,e.w,e.h,.5);R(a,b,c,d,CY)}if(e.b)box(e.x,e.y,e.w,e.h,CY)},
 /* small drawing of an M/E mode or a multi-view layout */
 Y:e=>{if(e.s){g.save();g.translate(e.x,e.y);g.scale(e.s,e.s);E.Y({...e,x:0,y:0,s:0});g.restore();return}const b=(x,y,w,h,t,al,z)=>{R(e.x+x,e.y+y,w,h,'#101624');box(e.x+x,e.y+y,w,h,CY);if(t)T(t,al?e.x+x+w-1.5:e.x+x+w/2,e.y+y+(al?4:h/2+.5),z||(al?6:7),al?'right':'center',CY,w-2)};
  if(e.me!=null){const [,m,sk,ek,ax]=e.me;const q=(x,y,s,k,ty)=>{for(let i=0;i<s;i++)b(x+6*i,y+4.5*i,i==s-1&&ty?14:12,8,i==s-1&&ty?'S.K.':'');for(let i=0;i<k;i++)b(x+(s?6*s+2:k>1?1+13*i:4),y+(s?5*s:0)+(k>1?13:11)*i,26,9,'EXT.KEY')};
   if(m==1){b(0,0,50,30);q(3,3,sk,ek,1);b(54,0,25,14,'AUX',1);b(54,16,25,14,'AUX',1)}else{b(0,0,43,27,'M/E1',1);b(48,0,43,27,'M/E2',1);if(m==2){sk==4?(q(2,5,2,0,1),q(50,5,2,0,1)):sk?(q(2,5,2,0,1),q(58,14,0,1)):(q(8,14,0,1),q(56,14,0,1))}else q(2,2,sk,ek,1)}}
  else if(e.m4!=null){if(e.m4==2){b(18,0,38,22);b(20,2,12,9)}else{b(0,0,28,16);b(33,0,28,16);if(e.m4==1)T('x',e.x+30.5,e.y+8,9,'center')}}
  else e.mv.forEach(([x,y,w,h],i)=>b(x*57,y*32,w*57,h*32,i+1,0,h<.3?6:7.5))},
 K:e=>{const {x,y}=e,n=9;for(let i=0;i<=n;i++){const a=(-140+280*i/n)*Math.PI/180;R(x+Math.sin(a)*15-1,y-Math.cos(a)*15-1,2.4,2.4,'#dfe3e4')}g.fillStyle='#e9ecec';g.beginPath();g.arc(x,y,12,0,7);g.fill();g.fillStyle=e.f=='g'?'#12973f':'#e0322a';g.beginPath();g.arc(x,y,9.6,0,7);g.fill();const a=(-140+280*e.v)*Math.PI/180;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a)*10,y-Math.cos(a)*10);g.stroke();hit(e,x-16,y-17,32,34)},
 /* the window of the EDIT screen */
 P:e=>{const {x,y,w,h}=e;R(x,y,w,h,'#111413');g.strokeStyle='#1f2a24';g.lineWidth=1;g.beginPath();for(let i=1;i<28;i++){g.moveTo(x+w*i/28,y);g.lineTo(x+w*i/28,y+h)}for(let i=1;i<16;i++){g.moveTo(x,y+h*i/16);g.lineTo(x+w,y+h*i/16)}g.stroke();const L=(a,b,c,d)=>{g.strokeStyle='#4f86a8';g.beginPath();g.moveTo(x+a,y+b);g.lineTo(x+c,y+d);g.stroke()};L(w/2-14,h/2,w/2+14,h/2);L(w/2,h/2-20,w/2,h/2+20);for(const X of [w*.13,w*.87]){L(X-14,h/2,X+14,h/2);L(X,h/2-20,X,h/2+20)}for(const X of [w*.13,w/2,w*.87]){L(X,0,X,22);L(X,h-22,X,h)}
  R(x+e.sp[0]*w,y+e.sp[1]*h,18,17,'#5f2f96');const [a,b,c,d]=e.r,X=x+a*w,Y=y+b*h,Q=c*w,H=d*h;box(X,Y,Q,H,'#cfd3d2');const s=Math.min(17,Q/3,H/3);[[X,Y],[X+Q-s,Y],[X,Y+H-s],[X+Q-s,Y+H-s],[X+Q/2-s/2,Y+H/2-s/2]].forEach(([p,q])=>R(p,q,s,s,'#f34a44'));hit(e)},
 U:e=>{g.font=`600 14px ${F}`;const a=g.measureText(e.s.slice(0,e.i)).width,b=g.measureText(e.s[e.i]||'0').width;R(e.x+a,e.y,b,1.4,W)},
 N:e=>{R(e.x,e.y,e.w,e.h,BG);['The manual does not picture this screen.','Use the list below the screens.'].forEach((s,i)=>T(s,e.x+e.w/2,e.y+e.h/2-9+18*i,13,'center',W,e.w-10))}
};
const strip=(s,m)=>s.forEach((q,i)=>{const w=597/8,x=w*i;R(x,328,w,30.2,q.c||'#0d0d1e');box(x,328,w,30.2,'#3a3f55');T(q.l,x+w/2,336.5,12,'center',W,w-4);if(q.t)T(q.t,x+w/2,349.5,11,'center',W,w-4);if(hot)hot.push([x,328,w,30,'back'])});
const draw=(c,X,Y,w,h,M,L)=>{g=c;hot=L||null;g.save();g.translate(X,Y);g.scale(w/597,h/358.2);g.beginPath();g.rect(0,0,597,358.2);g.clip();if(!M)R(0,0,597,359,'#050607');else{if(M.v){tile2(M.v);if(hot)hot.push([0,0,597,358,'gui'])}else{R(0,0,597,359,BG);for(const e of M.e){if(e.k=='W'&&e.w<597&&hot)hot.push([0,0,597,328,'back']),hot.push([e.x,e.y,e.w,e.h,'none']);E[e.k](e)}strip(M.s)}if(M.d)R(0,0,597,359,`rgba(0,0,0,${M.d})`)}g.restore()};
/* multi-view on the HDMI inputs of the panel */
const tile2=v=>{R(0,0,597,359,'#000');v.forEach(([x,y,w,h,q,l])=>{const X=x*597,Y=11+y*336,Q=w*597,H=h*336;if(q)typeof q=='string'?tile(X+1,Y+1,Q-2,H-2,q):pic(X+1,Y+1,Q-2,H-2,q);if(l){R(X+1,Y+H-15,Q-2,14,'rgba(0,0,0,.6)');T(l,X+Q/2,Y+H-7.5,11,'center',W,Q-6)}})};
const picture=(c,x,y,w,h,q)=>{g=c;hot=null;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();!q?R(x,y,w,h,'#000'):typeof q=='string'?tile(x,y,w,h,q):pic(x,y,w,h,q);g.restore()};
const C={C1:'#3d4fb5',C2:'#29a0e0',C3:'#bd3fb0',C4:'#dcc21f',PGM:'#d8221f',PST:'#1f9a45',AUX:'#d8221f'};
window.V12S={draw,picture,wipe,C};
}
