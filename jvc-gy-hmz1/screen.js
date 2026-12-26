/* Screens of the JVC GY-HMZ1, drawn from the figures in JVC's instructions LYT2384-002A:
   pages 26, 33, 123, 124 (marks), 32 and 38 (parallax, brightness), 85 (menus), 14 (clock), 54 (time left), 57 and 58 (playback).
   s.hits, when given, collects the places that react to a tap. */
const START={k:'cam',d3:1,auto:1,fmt:'MP4',v:1};
function drawScreen(g,W,H,s){if(!s||!s.k&&!s.off)s=START;
 g.save();g.scale(W/800,H/450);g.textBaseline='middle';g.lineJoin='round';
 const F='"Barlow Semi Condensed",Barlow,sans-serif',hit=(x,y,w,h,a)=>{s.hits&&s.hits.push([x,y,w,h,a])};
 const T=(t,x,y,z=26,c='#fff',al='left',o=0)=>{g.font='600 '+z+'px '+F;g.textAlign=al;if(o){g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=o;g.strokeText(t,x,y)}g.fillStyle=c;g.fillText(t,x,y)};
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 const btn=(x,y,w,h,a,o={})=>{const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,o.dim?'#3b3b3b':'#4c4c4c');q.addColorStop(.5,'#1d1d1d');q.addColorStop(1,'#101010');rr(x,y,w,h,5);g.fillStyle=o.fill||q;g.fill();g.strokeStyle=o.dim?'#6d6d6d':'#e8e8e8';g.lineWidth=2.4;g.stroke();if(a&&!o.dim)hit(x,y,w,h,a)};
 const bt=(t,x,y,w,h,a,o={})=>{btn(x,y,w,h,a,o);T(t,x+w/2,y+h/2+1,o.z||25,o.dim?'#777':'#fff','center')};
 const film=(x,y,k=1,c='#fff')=>{g.fillStyle=c;for(const [a,r] of [[13,7],[28,7]]){g.beginPath();g.arc(x+a*k,y+8*k,r*k,0,7);g.fill()}g.fillRect(x+6*k,y+14*k,30*k,17*k);g.beginPath();g.moveTo(x+6*k,y+22*k);g.lineTo(x-4*k,y+15*k);g.lineTo(x-4*k,y+31*k);g.fill()};
 const X=(x=712,y=18,a='x')=>{btn(x,y,66,42,a);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(x+22,y+11);g.lineTo(x+44,y+31);g.moveTo(x+44,y+11);g.lineTo(x+22,y+31);g.stroke()};
 const BK=(y=358,a='back',h=64)=>{const x=712;btn(x,y,66,h,a);const c=x+33,m=y+h/2-6;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(c-14,m);g.lineTo(c+8,m);g.quadraticCurveTo(c+18,m+1,c+17,m+10);g.quadraticCurveTo(c+15,m+18,c+4,m+18);g.lineTo(c-6,m+18);g.stroke();g.fillStyle='#fff';g.beginPath();g.moveTo(c-22,m);g.lineTo(c-9,m-10);g.lineTo(c-9,m+10);g.fill()};
 const chev=(x,y,w,h,d,a,o)=>{btn(x,y,w,h,a,o);const cx=x+w/2,cy=y+h/2,v={r:[[-6,-10],[7,0],[-6,10]],l:[[6,-10],[-7,0],[6,10]],u:[[-11,6],[0,-7],[11,6]],d:[[-11,-6],[0,7],[11,-6]]}[d];g.strokeStyle=o?.dim?'#777':'#fff';g.lineWidth=4;g.beginPath();v.forEach((p,i)=>i?g.lineTo(cx+p[0],cy+p[1]):g.moveTo(cx+p[0],cy+p[1]));g.stroke()};
 const trash=(x,y)=>{g.strokeStyle=g.fillStyle='#fff';g.lineWidth=3;g.fillRect(x-14,y-13,28,4);g.fillRect(x-5,y-17,10,4);g.beginPath();g.moveTo(x-11,y-8);g.lineTo(x-8,y+14);g.lineTo(x+8,y+14);g.lineTo(x+11,y-8);g.stroke();g.fillRect(x-4,y-5,2.5,15);g.fillRect(x+2,y-5,2.5,15)};
 const idx=(x,y)=>{g.fillStyle='#fff';for(let i=0;i<4;i++)for(let j=0;j<3;j++)if((i+j)%2==0)g.fillRect(x-16+i*8,y-11+j*8,7,7);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x-18,y-13,36,26)};
 const play=(x,y,k,a)=>{btn(x,y,78,48,a);g.fillStyle='#fff';const c=x+39,m=y+24,t=(d,e)=>{g.beginPath();g.moveTo(c+d,m);g.lineTo(c+d-e*14,m-11);g.lineTo(c+d-e*14,m+11);g.fill()};if(k=='rew'){t(-15,-1);t(-1,-1)}if(k=='ff'){t(15,1);t(1,1)}if(k=='prev'){g.fillRect(c-20,m-11,4,22);t(-16,-1);t(-2,-1)}if(k=='next'){g.fillRect(c+16,m-11,4,22);t(16,1);t(2,1)}if(k=='pause'){g.fillRect(c-9,m-12,6,24);g.fillRect(c+3,m-12,6,24)}if(k=='play')t(8,1);if(k=='sb'){t(-6,-1);g.fillRect(c+4,m-11,5,22)}};
 const card=(x,y,l,k=1)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(x+8*k,y);g.lineTo(x+27*k,y);g.lineTo(x+27*k,y+34*k);g.lineTo(x,y+34*k);g.lineTo(x,y+8*k);g.fill();T(l,x+14*k,y+18.5*k,29*k,'#111','center')};
 const batt=(x,y,k=1)=>{g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x+5*k,y,44*k,22*k);g.fillStyle='#fff';g.fillRect(x,y+6*k,5*k,10*k);for(const e of [10,23,36])g.fillRect(x+e*k,y+4*k,8*k,14*k)};
 const gear=(cx,cy,r)=>{g.save();g.translate(cx,cy);g.fillStyle='#fff';for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillRect(-r*.2,-r,r*.4,r*.5)}g.beginPath();g.arc(0,0,r*.72,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(0,0,r*.3,0,7);g.fill();g.restore()};
 const BLK=()=>{g.fillStyle='#050505';g.fillRect(0,0,800,450)};
 /* example picture, own drawing: a person and a house */
 const scene=(x,y,w,h,v=0,bw,b=0)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);g.scale(w/800,h/450);const q=g.createLinearGradient(0,0,0,285);q.addColorStop(0,['#7bb1cb','#c9a57a','#8f98cf','#6d8fae'][v%4]);q.addColorStop(1,'#e4ebe8');g.fillStyle=q;g.fillRect(0,0,800,285);const r=g.createLinearGradient(0,280,0,450);r.addColorStop(0,['#6f8f68','#8b7a50','#5f8296','#7a8f5a'][v%4]);r.addColorStop(1,'#3d5843');g.fillStyle=r;g.fillRect(0,280,800,170);
  const d=(v*137)%260-130*(v?1:0);if(v%4!=3){g.fillStyle='#8a6f57';g.fillRect(500+d*.4,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480+d*.4,175);g.lineTo(585+d*.4,95);g.lineTo(690+d*.4,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530+d*.4,205,36,40);g.fillRect(605+d*.4,205,36,40)}
  if(v%3!=1){g.fillStyle=['#2d4a78','','#33702f'][v%3];g.beginPath();g.ellipse(300+d*.3,360,92,128,0,0,7);g.fill();g.fillStyle='#e3b18f';g.beginPath();g.arc(300+d*.3,190,48,0,7);g.fill()}
  if(bw){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,800,450);g.globalCompositeOperation='source-over'}
  if(b){g.fillStyle=b>0?`rgba(255,255,255,${Math.min(.75,b*.22)})`:`rgba(0,0,0,${Math.min(.8,-b*.26)})`;g.fillRect(0,0,800,450)}g.restore()};
 const OFF=(x,y,t)=>{rr(x,y,56,34,4);if(t=='OFF'){g.fillStyle='#fff';g.fill();T(t,x+28,y+18,27,'#222','center')}else{g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke();T(t,x+28,y+18,t.length>1?27:29,'#fff','center')}};
 const photo=(x,y,c='#fff')=>{g.fillStyle=c;rr(x,y+8,44,26,4);g.fill();g.fillRect(x+14,y+2,16,8);g.fillStyle='#0b0b0b';g.beginPath();g.arc(x+22,y+21,9,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x+22,y+21,4.5,0,7);g.fill()};
 const kind=(x,y)=>s.v?film(x+4,y,1.15):photo(x,y);
 const par=(x,y)=>{btn(x,y,58,40,'par',{fill:'#2b2b2b'});g.strokeStyle='#ddd';g.lineWidth=2.4;for(const d of [-5,5]){g.beginPath();g.moveTo(x+29+d,y+7);g.lineTo(x+42+d,y+32);g.lineTo(x+16+d,y+32);g.closePath();g.stroke()}};
 const sw=(x,y,w=80,h=44)=>{btn(x,y,w,h,'mode');const m=y+h/2,c=x+w/2;g.strokeStyle=g.fillStyle='#fff';g.lineWidth=2.4;g.strokeRect(c-32,m-9,18,18);g.beginPath();g.arc(c-23,m,5,0,7);g.fill();g.strokeRect(c+14,m-9,18,18);g.beginPath();g.moveTo(c+19,m-6);g.lineTo(c+28,m);g.lineTo(c+19,m+6);g.fill();g.beginPath();g.moveTo(c-9,m);g.lineTo(c+9,m);g.stroke();for(const d of [-1,1]){g.beginPath();g.moveTo(c+d*11,m);g.lineTo(c+d*4,m-6);g.lineTo(c+d*4,m+6);g.fill()}};
 const d23=(x,y,w=102,h=44)=>{btn(x,y,w,h,'disp3');g.strokeStyle='#fff';g.lineWidth=2.4;g.strokeRect(x+7,y+h/2-6,18,12);T('2D↔3D',x+30,y+h/2+1,w>105?24:22)};
 const mn=(x,y,w=84,h=44)=>{btn(x,y,w,h,'menu');T('MENU',x+w/2,y+h/2+1,26,'#5cc4f2','center')};
 const three=(x,y,z=28,al='center')=>T(s.d3?'3D':'2D',x,y,z,s.d3?'#3fae49':'#fff',al);
 const media=(x,y)=>{if(s.sd){g.strokeStyle='#fff';g.lineWidth=2.4;rr(x,y,38,27,4);g.stroke();T('SD',x+19,y+14.5,22,'#fff','center')}else if(s.sd===0){g.fillStyle='#fff';g.fillRect(x+7,y+3,24,21);for(let i=0;i<4;i++){g.fillRect(x+9+i*6,y-1,3,29);g.fillRect(x+3,y+5+i*5,32,2.6)}}};
 const recb=(x,y)=>{if(!s.v){rr(x-14,y,124,46,20);g.strokeStyle='#e8e8e8';g.lineWidth=2.4;g.fillStyle='#161616';g.fill();g.stroke();photo(x+26,y+2);hit(x-14,y,124,46,'snap');return}if(s.rec){btn(x-14,y,124,46,'rec');g.fillStyle='#e0332a';g.beginPath();g.arc(x+26,y+23,11,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x+54,y+11,7,24);g.fillRect(x+68,y+11,7,24)}else{rr(x-4,y,104,46,22);g.fillStyle='#161616';g.fill();g.strokeStyle='#e8e8e8';g.lineWidth=2.4;g.stroke();T('REC',x+48,y+24,28,'#fff','center');hit(x-4,y,104,46,'rec')}};
 const box=(t,x,y,w=26)=>{g.strokeStyle='#fff';g.lineWidth=2.2;g.strokeRect(x,y,w,30);T(t,x+w/2,y+16,25,'#fff','center')};
 BLK();
 if(s.off){g.restore();return}
 if(s.k=='cam'){const A=s.adj;
  if(s.grid){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.beginPath();for(const x of [267,533]){g.moveTo(x,0);g.lineTo(x,450)}for(const y of [150,300]){g.moveTo(0,y);g.lineTo(800,y)}g.stroke()}
  if(A=='par'){T(s.val,62,76,30);X(704,18,'adjx');bt('SET',30,376,122,50,'adjset',{z:28});bt('–',336,376,122,50,'adj-',{z:44});bt('+',490,376,122,50,'adj+',{z:40});g.restore();return}
  if(s.d3)par(28,22);kind(96,26);if(s.d3&&s.v)T(s.fmt,150,46,26);if(s.q)T(s.q,s.d3?234:150,46,24);if(s.sz)T(s.sz,150,46,22);
  T('10:45',420,46,31);three(479,82);
  if(s.dis){g.strokeStyle='#fff';g.lineWidth=2.6;g.strokeRect(582,34,16,24);for(const d of [-1,1]){g.beginPath();g.arc(590,46,18,d>0?-.7:Math.PI-.7,d>0?.7:Math.PI+.7);g.stroke()}if(s.dis==2)T('AIS',590,72,18,'#fff','center')}
  media(618,33);batt(660,35,.8);
  btn(708,22,52,42,'disp',s.lock?{fill:'#5a5a5a'}:{});T('D',734,44,32,'#fff','center');if(s.auto)T('i.A.',734,86,28,'#fff','center');else box('M',720,72);
  const y0=(t,k,y)=>{if(!t)return;const on=A==k;if(on){g.fillStyle='#ffe800';g.fillRect(96,y-17,g.measureText(t).width+26,34)}T(t,104,y,30,on?'#111':'#fff')};
  if(s.sh)y0(s.sh,'sh',146);if(s.br)y0(s.br,'br',108);if(s.ir)y0(s.ir,'ir',184);if(s.par)T(s.par,62,s.br&&!A?146:82,28);
  if(s.scene)T(s.scene,104,222,24);if(s.wb)T(s.wb,104,256,24);
  let ix=250;for(const [k,t] of [['macro','T macro'],['touch','AE/AF'],['back','BACKLIGHT'],['tl',s.tl],['wind','WIND'],['xv','x.v.C'],['timer',s.timer],['cs','CONT.']])if(s[k]){g.font='600 22px '+F;T(t,ix,112,22);ix+=g.measureText(t).width+22}
  if(s.zebra){g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=3;for(let x=330;x<470;x+=14){g.beginPath();g.moveTo(x,250);g.lineTo(x+44,206);g.stroke()}}
  if(s.zoomT){T(s.zoom+'X',452,146,28,'#fff','right');T('W',470,146,26);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(502,136,130,20);g.fillStyle='#fff';g.fillRect(504+118*(s.zoom-1)/(s.zmax-1),138,9,16);T('T',642,146,26)}
  if(A){btn(28,136,60,236,0,{fill:'#141414'});chev(30,140,56,112,'u','adj+');chev(30,256,56,112,'d','adj-');bt('SET',164,388,120,44,'adjset',{z:26})}
  else{btn(26,192,50,82,'wt',{fill:'#1b1b1b'});T('T',51,214,28,'#fff','center');T('W',51,252,28,'#fff','center')}
  if(s.mic){for(const [n,yy] of [['L',300],['R',322]]){T(n,104,yy,20);g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<13;i++)g.fillRect(124+i*9,yy-7,6,14)}}
  if(s.v){T(s.count,578,348,28,'#fff','right');T('[2:04]',668,348,28)}else T('[9999]',668,348,28);
  if(s.note){g.fillStyle='rgba(60,60,60,.95)';g.fillRect(250,160,300,70);T(s.note,400,196,40,'#fff','center')}
  sw(30,388);recb(350,388);d23(515,388);mn(690,388);g.restore();return}
 if(s.k=='parq'){btn(40,186,348,68,'par:auto',{fill:s.pm?'#5a5a5a':undefined});T('AUTO',214,221,31,'#fff','center');btn(410,186,348,68,'par:man',{fill:s.pm?undefined:'#5a5a5a'});T('MANUAL',584,221,31,'#fff','center');BK(358,'back',62);g.restore();return}
 if(s.k=='list'){if(s.gear)gear(76,42,23);else kind(50,20);T(s.title,128,42,32);X();s.rows.forEach(([n,v],i)=>{const y=84+i*90;btn(182,y,438,70,'item:'+n,{fill:n==s.cur?undefined:'#5a5a5a'});T(n,200,y+36,n.length>20?26:n.length>17?28:31);if(v)OFF(550,y+18,v)});
  g.fillStyle='#444';g.fillRect(634,84,10,340);g.fillStyle='#bbb';g.fillRect(634,84+340*s.page/s.pages,10,340/s.pages);if(s.pages>1)T((s.page+1)+'/'+s.pages,59,210,28,'#fff','center');if(s.page)chev(26,86,66,72,'u','prev');if(s.page<s.pages-1)chev(26,256,66,72,'d','next');
  if(!s.gear){btn(712,178,66,64,'gear');gear(745,210,23)}bt('?',26,382,66,42,'help',{z:32});BK();g.restore();return}
 if(s.k=='choice'){T(s.title,128,42,32);X();s.opts.forEach((o,i)=>{const y=84+i*90;btn(178,y,438,70,'opt:'+o.t,{fill:o.on?undefined:'#5a5a5a'});if(o.on){g.fillStyle='#fff';g.beginPath();g.moveTo(188,y+26);g.lineTo(198,y+35);g.lineTo(188,y+44);g.fill()}
   if(o.t=='OFF'||o.t=='ON'){OFF(210,y+18,o.t);T(o.t,280,y+36,32)}else if(o.t=='AUTO'||o.t=='MANUAL'){OFF(210,y+18,o.t[0]);T(o.t,280,y+36,32)}else T(o.t,210,y+36,o.t.length>19?27:31)});
  if(s.pages>1){g.fillStyle='#444';g.fillRect(630,84,10,340);g.fillStyle='#bbb';g.fillRect(630,84+340*s.page/s.pages,10,340/s.pages);T((s.page+1)+'/'+s.pages,59,210,28,'#fff','center');if(s.page)chev(26,86,66,72,'u','prev');if(s.page<s.pages-1)chev(26,256,66,72,'d','next')}bt('?',26,382,66,42,'help',{z:32});BK();g.restore();return}
 if(s.k=='max'){T('MAX RECORDING TIME',122,48,34);X();T('BUILT-IN MEMORY',122,96,28);g.fillStyle='#9a9a9a';g.beginPath();g.ellipse(588,196,114,68,0,0,7);g.fill();g.fillStyle='#dedede';g.beginPath();g.ellipse(588,174,114,58,0,0,7);g.fill();T('0h46m',300,190,36,'#fff','center');g.fillStyle='#e8e8e8';g.fillRect(438,284,26,28);T('FREE',476,299,30);g.fillStyle='#999';g.fillRect(438,328,26,28);T('USED',476,342,30);btn(340,378,122,50,'info');batt(376,391,1);BK();g.restore();return}
 if(s.k=='batt'){T('REMAINING BATTERY',122,48,34);X();const q=g.createLinearGradient(0,150,0,300);q.addColorStop(0,'#444');q.addColorStop(.5,'#ccc');q.addColorStop(1,'#444');g.fillStyle=q;g.fillRect(62,190,30,70);rr(88,150,330,150,14);g.fill();T('MAX TIME',610,184,33,'#fff','center');T('min',650,250,32);BK();g.restore();return}
 if(s.k=='index'){const q=g.createLinearGradient(0,0,0,74);q.addColorStop(0,'#050505');q.addColorStop(1,'#555');g.fillStyle=q;g.fillRect(0,0,800,74);kind(50,24);three(584,46,27);media(620,33);batt(706,35,.8);
  g.strokeStyle='#fff';g.lineWidth=5;for(const [x,d,a] of [[46,-1,'page'],[752,1,'page']]){g.beginPath();g.moveTo(x-d*7,112);g.lineTo(x+d*7,125);g.lineTo(x-d*7,138);g.stroke();hit(x-26,98,52,54,a)}for(const x of [102,565]){rr(x,100,134,50,25);g.fillStyle='#666';g.fill();g.strokeStyle='#ddd';g.lineWidth=2.4;g.stroke();T('2011',x+67,126,28,'#fff','center')}
  g.strokeStyle='#d9c944';g.lineWidth=6;g.beginPath();g.moveTo(245,132);g.lineTo(555,132);g.stroke();g.fillStyle='#ffe23a';g.beginPath();g.arc(498,132,8,0,7);g.fill();
  for(let i=0;i<7;i++){const x=55+(i%4)*176,y=166+Math.floor(i/4)*108;scene(x,y,162,94,i);hit(x,y,162,94,'file:'+i)}
  sw(28,384,112,56);btn(236,384,112,56,'trash');trash(292,412);btn(446,384,112,56,'mediasw');{const o=s.sd;s.sd=o?0:1;media(483,398);s.sd=o}mn(658,384,112,56);g.restore();return}
 if(s.k=='play'){scene(0,0,800,450,s.file);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,800,450);kind(48,28);three(150,48,27);
  if(!s.v){T('100-0001',290,48,26);sw(22,366,106,56);btn(190,366,112,56,'toindex');idx(246,394);btn(344,366,112,56,'trash');trash(400,394);d23(500,366,112,56);mn(660,366,112,56);chev(30,190,60,70,'l','pb:prev');chev(710,190,60,70,'r','pb:next');g.restore();return}
  T(s.t0,48,119,26);T('0:12:34',752,119,26,'#fff','right');g.strokeStyle='#d9c944';g.lineWidth=7;g.beginPath();g.moveTo(180,116);g.lineTo(610,116);g.stroke();hit(172,96,446,40,'seek');g.fillStyle='#ddd';g.beginPath();g.arc(180+430*s.p,116,15,0,7);g.fill();g.fillStyle='#555';g.beginPath();g.arc(180+430*s.p,116,7,0,7);g.fill();
  if(s.d3)par(16,176);[['prev',172],['rew',286],['pp',400],['ff',514],['next',626]].forEach(([k,x])=>{g.fillStyle='#8a8a8a';g.beginPath();g.arc(x,302,38,0,7);g.fill();g.strokeStyle='#eee';g.lineWidth=2.4;g.stroke();g.fillStyle='#fff';const m=302,t=(d,e)=>{g.beginPath();g.moveTo(x+d,m);g.lineTo(x+d-e*14,m-11);g.lineTo(x+d-e*14,m+11);g.fill()};if(k=='rew'){t(-15,-1);t(-1,-1)}if(k=='ff'){t(15,1);t(1,1)}if(k=='prev'){g.fillRect(x-22,m-11,4,22);t(-18,-1);t(-4,-1)}if(k=='next'){g.fillRect(x+18,m-11,4,22);t(18,1);t(4,1)}if(k=='pp'){if(s.pau)t(9,1);else{g.fillRect(x-10,m-12,6,24);g.fillRect(x+4,m-12,6,24)}}hit(x-40,262,80,80,'pb:'+k)});
  sw(22,370,112,56);btn(186,370,112,56,'toindex');idx(242,398);btn(344,370,112,56,'trash');trash(400,398);d23(502,370,112,56);mn(660,370,112,56);
  if(s.info){g.fillStyle='rgba(85,85,85,.97)';g.fillRect(118,92,560,200);[['DATE/TIME',''],['PB TIME','0:12:34'],['QUALITY',''],['PROTECT','']].forEach(([a,b],i)=>{T(a,150,122+i*44,30);T(':',400,122+i*44,30);T(b,430,122+i*44,30)})}g.restore();return}
 if(s.k=='clock'){T('CLOCK SETTING',54,46,32);X();T('DATE',226,120,31,'#fff','center');T('TIME',592,120,31,'#fff','center');const xs=[58,170,290,438,586],w=[92,110,112,112,112];s.val.forEach((t,i)=>{if(i==s.i){g.fillStyle='#777';g.fillRect(xs[i]-9,152,w[i]+18,208);chev(xs[i]-7,158,w[i]+14,60,'u','ck+');chev(xs[i]-7,292,w[i]+14,60,'d','ck-');T(t,xs[i]+w[i]/2,256,31,'#fff','center')}else{btn(xs[i],220,w[i],72,'ck:'+i);T(t,xs[i]+w[i]/2,257,31,'#fff','center')}});T(':',568,254,34,'#fff','center');bt('SET',24,372,164,60,'ckset',{z:33});BK();g.restore();return}
 g.restore();
}
