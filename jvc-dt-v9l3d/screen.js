/* Draws the monitor's screen. The menus follow the figures on pages 7 and 10 to 15, the readings page 7, the level meter page 12, the waveform page 13.
   v: state from sim.js. The picture itself is an example made for this guide. */
{
const F='"Barlow",Arial,sans-serif',pic=document.createElement('canvas');pic.width=800;pic.height=450;let picKey='';
const sceneOf=v=>{const key=[v.mono,v.check,v.sat,v.bri,v.con,v.hue,v.nopic].join();if(key==picKey)return;picKey=key;const g=pic.getContext('2d',{willReadFrequently:true});g.filter='none';
 const s=g.createLinearGradient(0,0,0,290);s.addColorStop(0,'#5f9fc9');s.addColorStop(1,'#dbe9e6');g.fillStyle=s;g.fillRect(0,0,800,290);g.fillStyle='#5f8a55';g.fillRect(0,280,800,170);g.fillStyle='#436b45';g.fillRect(0,350,800,100);
 g.fillStyle='#8c6a4c';g.fillRect(500,175,170,135);g.fillStyle='#b5452f';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#ece4c4';g.fillRect(530,205,36,36);g.fillRect(604,205,36,36);
 g.fillStyle='#2f4d86';g.beginPath();g.moveTo(205,450);g.lineTo(205,310);g.quadraticCurveTo(205,235,297,235);g.quadraticCurveTo(390,235,390,310);g.lineTo(390,450);g.fill();g.fillStyle='#dcae8b';g.beginPath();g.arc(297,185,48,0,7);g.fill();g.fillStyle='#f4f4ee';g.fillRect(60,60,70,26);
 const D=g.getImageData(0,0,800,450),d=D.data,c=Math.cos(v.hue||0),n=Math.sin(v.hue||0),sat=v.mono?0:v.sat??1;
 for(let i=0;i<d.length;i+=4){let r=d[i],G=d[i+1],b=d[i+2];if(v.check){const q=v.check=='R'?r:v.check=='G'?G:b;d[i]=v.check=='R'?q:0;d[i+1]=v.check=='G'?q:0;d[i+2]=v.check=='B'?q:0;continue}
  const y=.2126*r+.7152*G+.0722*b;let cb=(b-y)/1.8556*sat,cr=(r-y)/1.5748*sat;[cb,cr]=[cb*c-cr*n,cb*n+cr*c];const Y=y*(v.con??1)+(v.bri||0);d[i]=Y+1.5748*cr;d[i+1]=Y-.1873*cb-.4681*cr;d[i+2]=Y+1.8556*cb}
 g.putImageData(D,0,0)};
const LV=[-30,-18,-52,-20,-18,-50,-6,-36,-42,-54,-19,-20,-32,-12,-56,-9];/* bar lengths of the example meter, chosen for this guide */
const small=document.createElement('canvas');small.width=200;small.height=112;
/* waveform: measured from the test picture. The grid and the figures 100 and 0 follow page 13 */
function wave(g,v,x,y,w,h){const c0=small.getContext('2d',{willReadFrequently:true});c0.drawImage(pic,0,0,200,112);const d=c0.getImageData(0,0,200,112).data,q=v.wave,y1=y+18,y0=y+h-14,X=x+18,W=w-36;g.save();g.fillStyle='#141616';g.fillRect(x,y,w,h);g.beginPath();g.rect(x,y,w,h);g.clip();const G=1+q.gain/20;
 for(let r=0;r<112;r++)for(let c=0;c<200;c++){const i=(r*200+c)*4,L=(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])/2.55*G;g.fillStyle=q.over&&L>q.over?'rgba(255,64,64,.7)':'rgba(242,244,243,.55)';g.fillRect(X+c*W/200,y0+(y1-y0)*L/100,1.5,1.5)}
 g.strokeStyle='#fff';g.lineWidth=1;for(let i=0;i<6;i++){const Y=y0+(y1-y0)*i/5;g.beginPath();g.moveTo(x,Y);g.lineTo(x+w,Y);g.stroke()}g.setLineDash([3,3]);for(const Y of [y1-8,y0+6]){g.beginPath();g.moveTo(x,Y);g.lineTo(x+w,Y);g.stroke()}g.fillStyle='#fff';g.font='600 12px '+F;g.textAlign='left';g.textBaseline='alphabetic';g.fillText('100',x+4,y1-1);g.fillText('0',x+4,y0-2);g.restore()}
function box(g,x,y,w,h,s,W,X0,Y0,X1,Y1){const st=/LINE|\+L/.test(s);if(/HALF|BLK/.test(s)){g.fillStyle=/BLK/.test(s)?'#000':'rgba(0,0,0,.5)';g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.rect(x,y,w,h);g.fill('evenodd')}if(st){g.strokeStyle=W;g.lineWidth=2;g.strokeRect(x,y,w,h)}}
function drawScreen(g0,cw,ch,v){const g=g0,k=cw/800,H=ch/k;g.save();g.setTransform(k,0,0,k,0,0);g.fillStyle='#000';g.fillRect(0,0,800,H);
 if(v.off||v.black){g.fillStyle='#050607';g.fillRect(0,0,800,H);g.restore();return}
 let ph=450;if(v.four&&v.sync)ph=H;const y0=(H-ph)/2;let X0=0,Y0=y0,X1=800,Y1=y0+ph;
 if(v.gray){g.fillStyle='#8a8d8e';g.fillRect(0,0,800,H)}else if(v.sync){sceneOf(v);if(v.four){const w=ph*4/3;X0=400-w/2;X1=400+w/2}else if(v.squeeze){X0=100;X1=700}v.four?g.drawImage(pic,100,0,600,450,X0,Y0,X1-X0,ph):g.drawImage(pic,X0,Y0,X1-X0,450)}
 const cx=(X0+X1)/2,cy=y0+ph/2,lc=v.lineHigh?'#fff':'#c9cdcc';
 const T=(s,x,y,z=20,a='left',c='#fff',w=600)=>{g.font=`${w} ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
 if(v.sync){
  if(v.area){const [a,b]=v.areaAsp.split(':').map(Number),r=a/b,w=r<16/9?ph*r:X1-X0,h=r<16/9?ph:(X1-X0)/r;box(g,cx-w/2,cy-h/2,w,h,v.area,lc,X0,Y0,X1,Y1)}
  if(v.safety){let w=X1-X0,h=ph;if(v.area){const [a,b]=v.areaAsp.split(':').map(Number);if(a/b<16/9)w=ph*a/b;else h=w*b/a}const q=v.safeSize/100;box(g,cx-w*q/2,cy-h*q/2,w*q,h*q,v.safety,lc,X0,Y0,X1,Y1)}
  if(v.frame){const only=v.sd;const [a,b]=v.areaAsp.split(':').map(Number),r=a/b,W=X1-X0,w=Math.min(W,ph*r),h=Math.min(ph,W/r);g.strokeStyle=lc;g.lineWidth=2;if(only){g.beginPath();for(const X of [cx-w/2+1,cx+w/2-1]){g.moveTo(X,cy-h/2);g.lineTo(X,cy+h/2)}g.stroke()}else g.strokeRect(cx-w/2+1,cy-h/2+1,w-2,h-2)}
  if(v.center){g.strokeStyle=lc;g.lineWidth=2;g.beginPath();g.moveTo(cx-16,cy);g.lineTo(cx+16,cy);g.moveTo(cx,cy-16);g.lineTo(cx,cy+16);g.stroke()}}
 if(v.wave&&v.sync){const w=250,h=160;wave(g,v,'14'.includes(v.wave.pos)?800-w-8:8,'34'.includes(v.wave.pos)?8:H-h-8,w,h)}
 if(v.meter&&v.sync&&!v.status&&!v.audio){const m=v.meter,ch=m.ch,col=d=>m.white||(d>m.over?'#e23b3b':d>m.ref?'#e6c93a':'#38b24a'),half=ch.length/2,LL=m.div?ch.filter(c=>c%2):ch.slice(0,half),RR=m.div?ch.filter(c=>c%2==0):ch.slice(half),n=half,len=170,t=11;
  const L=m.vert&&m.div?LL.slice().reverse():LL;g.globalAlpha=m.high?1:.72;
  const seg=(d,f)=>{for(const [a,b] of [[-60,m.ref],[m.ref,m.over],[m.over,0]]){const e=Math.min(b,d);if(e>a){g.fillStyle=col((a+e)/2);f((a+60)/60*len,(e+60)/60*len)}}},marks=m.white?[m.ref]:[m.ref,m.over];
  [[L,0],[RR,1]].forEach(([l,s])=>{const w=n*t+6;g.fillStyle='rgba(0,0,0,.6)';if(m.vert){const x=s?800-w-6:6,y=H-len-14;g.fillRect(x,y,w,len+8);l.forEach((c,i)=>seg(LV[c-1],(a,b)=>g.fillRect(x+4+i*t,y+len+4-b,t-3,b-a)));g.fillStyle='#fff';for(const d of marks)g.fillRect(x,y+len+4-(d+60)/60*len,w,1)}
   else{const x=s?800-len-14:6,y=6;g.fillRect(x,y,len+8,w);l.forEach((c,i)=>seg(LV[c-1],(a,b)=>g.fillRect(s?x+len+4-b:x+4+a,y+4+i*t,b-a,t-3)));g.fillStyle='#fff';for(const d of marks)g.fillRect(s?x+len+4-(d+60)/60*len:x+4+(d+60)/60*len,y,1,w)}});g.globalAlpha=1}
 /* readings, information display figure on page 7: format and name at the top, time code and CRC at the bottom */
 if(v.info){const i=v.info,z=i.big&&i.src?28:18;if(i.fmt)T(i.fmt,262,24,18);if(i.src)T(i.src,420,24,z);if(i.tc)T('TC '+i.tc,225,H-24,18);if(i.crc){T('CRC:',495,H-24,18);if(i.err){g.fillStyle='#e23b3b';g.fillRect(541,H-31,13,13)}}}
 if(v.status)v.status.forEach((s,i)=>T(s,20,26+i*28,21));
 if(v.msg)T(v.msg,400,H-40,24,'center');
 if(v.menu)menu(g,v.menu,H);
 /* audio channel selection screen: upper left */
 if(v.audio){const A=v.audio;[['E.AUDIO OUT1/SP: ',A.l],['E.AUDIO OUT2: ',A.r]].forEach(([n,q],i)=>{const Y=34+i*28;if(A.cur==i)T('▶',26,Y,14);T(n+q,46,Y,20)})}
 /* sub menu: one setting in a small display at the bottom or the top */
 if(v.sub){const u=v.sub,w=560,h=u.bar==null?46:78,x=400-w/2,y=u.up?14:H-h-14;g.fillStyle='#000';g.fillRect(x,y,w,h);g.strokeStyle='#dfe3e2';g.lineWidth=2;g.strokeRect(x,y,w,h);g.font='400 20px '+F;g.textBaseline='middle';g.fillStyle='#fff';g.textAlign='left';icon(g,u.ic,x+28,y+24);g.fillText(u.n,x+50,y+24);g.fillText(': '+(u.v??''),x+390,y+24);if(u.bar!=null)bar(g,400,y+56,430,u.bar)}
 g.restore()}
/* the adjustment bar with its two arrow keys */
function bar(g,cx,y,w,q){g.strokeStyle=g.fillStyle='#fff';g.lineWidth=2;const a=cx-w/2+22,b=cx+w/2-22;g.beginPath();g.moveTo(a+12,y);g.lineTo(b-12,y);g.stroke();for(const [x,s] of [[a,-1],[b,1]]){g.strokeRect(x-9,y-8,18,16);g.beginPath();g.moveTo(x+s*5,y);g.lineTo(x-s*4,y-5);g.lineTo(x-s*4,y+5);g.fill()}g.fillRect(a+18+(b-a-36)*q-3,y-8,6,16);g.font='400 18px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText('-',a-18,y);g.fillText('+',b+18,y)}
/* small signs before some items, as in the figures */
function icon(g,k,x,y){if(!k)return;g.save();g.translate(x,y);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=1.6;g.beginPath();
 if(k=='CO'){g.arc(0,0,7,0,7);g.stroke();g.beginPath();g.arc(0,0,7,-Math.PI/2,Math.PI/2);g.fill()}
 else if(k=='BR'){g.arc(0,0,3.6,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Math.cos(a)*5.6,Math.sin(a)*5.6);g.lineTo(Math.cos(a)*8.4,Math.sin(a)*8.4);g.stroke()}}
 else if(k=='CH'){g.arc(0,0,7,0,7);g.stroke();for(let i=0;i<3;i++){const a=i*2.09-1.57;g.beginPath();g.arc(Math.cos(a)*3.4,Math.sin(a)*3.4,2.1,0,7);g.fill()}}
 else if(k=='PH'){g.moveTo(-9,5);g.lineTo(-2,5);g.lineTo(-9,-4);g.closePath();g.moveTo(9,5);g.lineTo(2,5);g.lineTo(9,-4);g.closePath();g.stroke();g.fillRect(-1,-5,2,3)}
 else if(k=='HS'||k=='VS'){g.strokeRect(-9,-6,18,12);if(k=='VS')g.rotate(Math.PI/2);const L=k=='HS'?6:4;g.beginPath();g.moveTo(-L,0);g.lineTo(L,0);for(const s of [-1,1]){g.moveTo(s*(L-3),-3);g.lineTo(s*L,0);g.lineTo(s*(L-3),3)}g.stroke()}
 else if(k=='HP'){g.strokeRect(-9,-6,13,12);g.strokeRect(4,-3.5,5,7)}else if(k=='VP'){g.strokeRect(-9,-2,18,8);g.strokeRect(-6,-7,12,5)}
 else if(k=='sub'){g.moveTo(-9,3);g.lineTo(9,3);g.stroke();g.fillRect(-4,-4,4,10)}
 else if(k=='reset'){g.arc(0,2,5,Math.PI*.95,Math.PI*2.1);g.stroke();g.beginPath();g.moveTo(-9,-1);g.lineTo(-1,0);g.lineTo(-6,5);g.fill()}
 g.restore()}
/* menu page: title in angle brackets, a pointer before the chosen row, and the operation guide in a frame at the bottom */
function menu(g,m,H){const w=520,n=m.min||m.rows.length,rh=27,h=Math.max(230,n*rh+96),x=(800-w)/2,y=Math.max(6,(H-h)/2);g.fillStyle='#000';g.fillRect(x,y,w,h);g.strokeStyle='#dfe3e2';g.lineWidth=2;g.strokeRect(x,y,w,h);const t=(s,X,Y,z,a,c)=>{g.font=`400 ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';g.fillStyle=c||'#fff';g.fillText(s,X,Y)};
 t('< '+m.title+' >'+(m.of?'  '+m.of:''),400,y+22,21,'center');
 if(m.ask){t('⚠  Are you sure?',x+70,y+72,20,'left');t('“YES” then',x+110,y+108,20,'left');t('“NO” then',x+110,y+140,20,'left');keyb(g,'▶',x+290,y+108,34);keyb(g,'MENU',x+290,y+140,70);t('key.',x+345,y+108,20,'left');t('key.',x+345,y+140,20,'left')}
 if(m.chars){const s=m.chars;t('▶',x+28,y+66,15,'center');for(let i=0;i<10;i++){const X=x+58+i*22,c=s.t[i]&&s.t[i]!=' '?s.t[i]:'';t(i==s.i?c||'⬆':c||'_',X,y+66,22,'center');if(i==s.i&&c)t('⬆',X,y+88,16,'center')}}
 m.rows.forEach((r,i)=>{const Y=y+56+i*rh;if(i==m.cur)t('▶',x+24,Y,15,'center');const c=r.grey?'#7d8284':'#fff';icon(g,r.ic,x+52,Y);t(r.n,x+(m.icons?72:46),Y,19,'left',c);if(r.v!=null)t(': '+r.v,x+345,Y,19,'left',c)});
 if(m.bar!=null)bar(g,400,y+h-62,330,m.bar);
 g.strokeStyle='#fff';g.lineWidth=1.5;g.strokeRect(x+12,y+h-36,w-24,28);t(m.guide[0],x+30,y+h-21,17,'left');keyb(g,'▶',x+116,y+h-21,24);t('SELECT:',x+176,y+h-21,17,'left');keyb(g,'▲▼',x+260,y+h-21,36);t('EXIT:',x+340,y+h-21,17,'left');keyb(g,'MENU',x+418,y+h-21,62)}
function keyb(g,s,x,y,w){g.strokeStyle=g.fillStyle='#fff';g.lineWidth=1.4;g.strokeRect(x-w/2,y-10,w,20);g.font='400 '+(s.length>2?16:12)+'px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+1)}
window.drawScreen=drawScreen;
}
