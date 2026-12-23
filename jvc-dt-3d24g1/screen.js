/* Draws the monitor's screen. The menus follow the figures of JVC's manual on pages 14 and 18, the readings pages 10 and 11, the camera assist views page 15,
   the scopes pages 16 and 22, and the 3D cursor pages 16 and 17. v: state from sim.js.
   The picture itself, a left and a right image with a small difference, is an example made for this guide. */
{
const F='"Barlow",Arial,sans-serif',mk=()=>{const c=document.createElement('canvas');c.width=800;c.height=450;return c},EYE={L:mk(),R:mk()},tmpA=mk(),tmpB=mk();let picKey='',pic=EYE.L;
const sceneOf=v=>{const key=[v.mono,v.check,v.sat,v.bri,v.con].join();if(key==picKey)return;picKey=key;for(const e of ['L','R'])paint(EYE[e],e=='L'?1:-1,v)};
/* near things (the person) sit further to the right in the left image, far things (the white board in the sky) further to the left */
const paint=(cv,e,v)=>{const g=cv.getContext('2d',{willReadFrequently:true});
 const s=g.createLinearGradient(0,0,0,290);s.addColorStop(0,'#5f9fc9');s.addColorStop(1,'#dbe9e6');g.fillStyle=s;g.fillRect(0,0,800,290);g.fillStyle='#5f8a55';g.fillRect(0,280,800,170);g.fillStyle='#436b45';g.fillRect(0,350,800,100);
 g.fillStyle='#8c6a4c';g.fillRect(500,175,170,135);g.fillStyle='#b5452f';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#ece4c4';g.fillRect(530,205,36,36);g.fillRect(604,205,36,36);
 g.fillStyle='#f4f4ee';g.fillRect(60-7*e,60,70,26);g.save();g.translate(11*e,0);g.fillStyle='#2f4d86';g.beginPath();g.moveTo(205,450);g.lineTo(205,310);g.quadraticCurveTo(205,235,297,235);g.quadraticCurveTo(390,235,390,310);g.lineTo(390,450);g.fill();g.fillStyle='#dcae8b';g.beginPath();g.arc(297,185,48,0,7);g.fill();g.restore();
 const D=g.getImageData(0,0,800,450),d=D.data,sat=v.mono?0:v.sat??1;
 for(let i=0;i<d.length;i+=4){let r=d[i],G=d[i+1],b=d[i+2];if(v.check){const q=v.check=='R'?r:v.check=='G'?G:b;d[i]=v.check=='R'?q:0;d[i+1]=v.check=='G'?q:0;d[i+2]=v.check=='B'?q:0;continue}
  const y=.2126*r+.7152*G+.0722*b,cb=(b-y)/1.8556*sat,cr=(r-y)/1.5748*sat,Y=y*(v.con??1)+(v.bri||0);d[i]=Y+1.5748*cr;d[i+1]=Y-.1873*cb-.4681*cr;d[i+2]=Y+1.8556*cb}
 g.putImageData(D,0,0)};
/* one image, flipped or turned by RIG SETTING. e: {s:'L'|'R', f:'h'|'v'|'r'|''} */
const eye=(g,e,x,y,w,h)=>{g.save();g.translate(x+w/2,y+h/2);g.scale(/h|r/.test(e.f)?-1:1,/v|r/.test(e.f)?-1:1);g.drawImage(EYE[e.s],-w/2,-h/2,w,h);g.restore()};
const tint=(cv,e,col)=>{const c=cv.getContext('2d');c.globalCompositeOperation='source-over';c.filter='grayscale(1)';eye(c,e,0,0,800,450);c.filter='none';c.globalCompositeOperation='multiply';c.fillStyle=col;c.fillRect(0,0,800,450);c.globalCompositeOperation='source-over'};
const small=document.createElement('canvas');small.width=200;small.height=112;const dif=new Float32Array(200*112*4);
function scope(g,v,x,y,w,h,e,e2){const s=small.getContext('2d',{willReadFrequently:true});eye(s,e,0,0,200,112);const d=s.getImageData(0,0,200,112).data;if(e2){eye(s,e2,0,0,200,112);const q=s.getImageData(0,0,200,112).data;for(let i=0;i<d.length;i+=4){const D=[0,1,2].map(k=>d[i+k]-q[i+k]),m=v.scope.t=='Wave'?128:0;for(let k=0;k<3;k++)dif[i+k]=D[k]+m}}const src=e2?dif:d;g.save();g.globalAlpha=v.scope.clear?.6:1;g.fillStyle='#1b1d1e';g.fillRect(x,y,w,h);g.globalAlpha=1;g.beginPath();g.rect(x,y,w,h);g.clip();
 const luma=i=>.2126*src[i]+.7152*src[i+1]+.0722*src[i+2],Cb=i=>(src[i+2]-luma(i))/1.8556,Cr=i=>(src[i]-luma(i))/1.5748;
 if(v.scope.t=='Wave'){const X=x+24,W=w-28,y0=y+h-18,y1=y+16,k=v.scope.wave||'Y',f={Y:luma,Pb:i=>128+Cb(i),Pr:i=>128+Cr(i),R:i=>src[i],G:i=>src[i+1],B:i=>src[i+2]}[k]||luma;g.strokeStyle='#fff';g.lineWidth=1;for(let i=0;i<6;i++){const Y=y0+(y1-y0)*i/5;g.globalAlpha=.7;g.beginPath();g.moveTo(X,Y);g.lineTo(X+W,Y);g.stroke()}g.globalAlpha=.55;const G=1+(v.scope.gain||0)/20;for(let r=0;r<112;r+=1)for(let c=0;c<200;c++){const q=f((r*200+c)*4)/2.55*G;g.fillStyle=v.scope.over&&q>v.scope.over?'#ff4a4a':'#f2f4f3';g.fillRect(X+c*W/200,y0+(y1-y0)*q/100,1.4,1.4)}g.globalAlpha=1;g.fillStyle='#fff';g.font='600 11px '+F;g.textAlign='right';g.textBaseline='middle';if(!e2){g.fillText('100',X-3,y1);g.fillText('0',X-3,y0)}g.textAlign='left';g.fillText(k,x+5,y+h-7)}
 if(v.scope.t=='Vector'){const cx=x+w/2,cy=y+h/2,R=Math.min(w,h)*.47;g.strokeStyle='#fff';g.lineWidth=1.3;g.fillStyle='#fff';g.font='600 11px '+F;g.textAlign='right';g.fillText(v.scope.lab,x+w-5,y+13);g.beginPath();g.arc(cx,cy,R,0,7);g.moveTo(cx-R,cy);g.lineTo(cx+R,cy);g.moveTo(cx,cy-R);g.lineTo(cx,cy+R);g.stroke();const G=R/145*(1+(v.scope.gain||0)/20);g.fillStyle='#fff';g.globalAlpha=.5;for(let i=0;i<d.length;i+=12)g.fillRect(cx+Cb(i)*G,cy-Cr(i)*G,1.5,1.5);g.globalAlpha=1;g.font='600 11px '+F;g.textAlign='center';g.textBaseline='middle';
  for(const [n,r,q,b] of [['R',1,0,0],['M',1,0,1],['B',0,0,1],['C',0,1,1],['G',0,1,0],['Y',1,1,0]]){const Y=.2126*r+.7152*q+.0722*b,a=(b-Y)/1.8556*255*R/145,e=(r-Y)/1.5748*255*R/145;for(const t of [.75]){g.strokeRect(cx+a*t-2.5,cy-e*t-2.5,5,5)}g.globalAlpha=1;g.fillText(n,cx+a*.75*1.22,cy-e*.75*1.22)}}
 g.restore()}
const corner=(p,W,H,w,h,m=18)=>[p=='2'||p=='3'?m:W-w-m,p=='3'||p=='4'?m:H-h-m];
const LV=[-30,-18,-52,-20,-18,-50,-6,-36,-42,-54,-19,-20,-32,-12,-56,-9];/* bar lengths of the example meter, chosen for this guide */
function box(g,x,y,w,h,s,W,X0,Y0,X1,Y1){const st=/LINE|\+L/.test(s);if(/HALF|BLK/.test(s)){g.fillStyle=/BLK/.test(s)?'#000':'rgba(0,0,0,.5)';g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.rect(x,y,w,h);g.fill('evenodd')}if(st){g.strokeStyle=W;g.lineWidth=2;g.strokeRect(x,y,w,h)}}
function drawScreen(g0,cw,ch,v){const g=g0,k=cw/800,H=ch/k;g.save();g.setTransform(k,0,0,k,0,0);g.fillStyle='#000';g.fillRect(0,0,800,H);
 if(v.off||v.black){g.fillStyle='#050607';g.fillRect(0,0,800,H);g.restore();return}
 const ph=450,y0=(H-ph)/2,X0=0,Y0=y0,X1=800,Y1=y0+ph,q=v.pic||{t:'one',a:{s:'L',f:''}};
 if(v.gray){g.fillStyle='#8a8d8e';g.fillRect(0,0,800,H)}else if(v.sync){sceneOf(v);const blend=(a,b,dx)=>{eye(g,a,0,y0,800,ph);g.save();g.beginPath();g.rect(0,y0,800,ph);g.clip();g.globalAlpha=.5;eye(g,b,dx||0,y0,800,ph);g.restore()};
  if(q.t=='one')eye(g,q.a,0,y0,800,ph);if(q.t=='sbs'){eye(g,q.a,0,y0,400,ph);eye(g,q.b,400,y0,400,ph)}if(q.t=='3d')blend(q.a,q.b,0);
  if(q.t=='shift')blend(q.a,q.b,q.x*800/1920);
  if(q.t=='split'){const X=q.v*800;eye(g,q.a,0,y0,800,ph);g.save();g.beginPath();g.rect(X,y0,800-X,ph);g.clip();eye(g,q.b,0,y0,800,ph);g.restore()}
  if(q.t=='ana'){tint(tmpA,q.a,'#f00');tint(tmpB,q.b,'#00f');g.save();g.beginPath();g.rect(0,y0,800,ph);g.clip();g.globalCompositeOperation='lighter';g.drawImage(tmpA,0,y0);g.drawImage(tmpB,q.x*800/1920,y0);g.restore()}
  g.strokeStyle=g.fillStyle='#fff';g.globalAlpha=q.dim?.5:1;g.lineWidth=2;g.beginPath();if(q.t=='split'){g.moveTo(q.v*800,y0);g.lineTo(q.v*800,Y1)}if(q.h!=null){g.moveTo(0,y0+q.h*ph);g.lineTo(800,y0+q.h*ph)}g.stroke();g.globalAlpha=1;if(q.mark)g.fillRect(q.mark=='L'?24:760,y0+18,16,16)}
 const cx=400,cy=y0+ph/2,lc=v.lineHigh?'#fff':'#c9cdcc';
 const T=(s,x,y,z=20,a='left',c='#fff',w=600)=>{g.font=`${w} ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
 if(v.sync){
  if(v.area){const [a,b]=v.areaAsp.split(':').map(Number),r=a/b,w=r<16/9?ph*r:X1-X0,h=r<16/9?ph:(X1-X0)/r;box(g,cx-w/2,cy-h/2,w,h,v.area,lc,X0,Y0,X1,Y1)}
  if(v.safety){let w=X1-X0,h=ph;if(v.area){const [a,b]=v.areaAsp.split(':').map(Number);if(a/b<16/9)w=ph*a/b;else h=w*b/a}const q=v.safeSize/100;box(g,cx-w*q/2,cy-h*q/2,w*q,h*q,v.safety,lc,X0,Y0,X1,Y1)}
  if(v.frame){const [a,b]=v.areaAsp.split(':').map(Number),r=a/b,W=X1-X0,w=Math.min(W,ph*r),h=Math.min(ph,W/r);g.strokeStyle=lc;g.lineWidth=2;g.strokeRect(cx-w/2+1,cy-h/2+1,w-2,h-2)}
  if(v.center){g.strokeStyle=lc;g.lineWidth=2;g.beginPath();g.moveTo(cx-16,cy);g.lineTo(cx+16,cy);g.moveTo(cx,cy-16);g.lineTo(cx,cy+16);g.stroke()}}
 if(v.scope&&v.sync){const S=v.scope,L=S.big?1.9:1,n=S.b&&!S.diff?2:1,w=(S.t=='Vector'?172:220)*L,h=172*L,[x,y]=S.big?[400-w/2,H/2-h/2]:corner(S.pos,800,H,w*n,h);scope(g,v,x,y,w,h,S.a,S.diff?S.b:0);if(n>1)scope(g,v,x+w,y,w,h,S.b)}
 if(v.sync&&q.t=='ana')T((q.x<0?'-':'+')+String(Math.abs(q.x)).padStart(3,'0')+'p',780,Y1-24,20,'right');
 if(v.cur&&v.sync)cursor(g,v.cur,y0,ph,H,T);
 if(v.meter&&v.sync&&!v.status&&!v.audio){const m=v.meter,ch=m.ch,col=(d)=>m.white?'#eef0ef':d>m.over?'#e23b3b':d>m.ref?'#e6c93a':'#38b24a';
  {const LL=m.div?ch.filter(c=>c%2):ch.filter(c=>c<=m.half),RR=m.div?ch.filter(c=>c%2==0):ch.filter(c=>c>m.half),n=Math.max(1,LL.length,RR.length),w=190,h=n*13+10,y=m.low?H-h-8:8;[[LL,10,1],[RR,790-w,-1]].forEach(([l,x,s])=>{if(!l.length)return;g.globalAlpha=m.clear?.55:1;g.fillStyle='#111';g.fillRect(x,y,w,h);g.globalAlpha=1;const X=d=>s>0?x+18+(d+60)/60*(w-24):x+w-18-(d+60)/60*(w-24);l.forEach((c,i)=>{const Y=y+5+i*13;for(const [a,b] of [[-60,m.ref],[m.ref,m.over],[m.over,0]]){const e=Math.min(b,LV[c-1]);if(e>a){g.fillStyle=col((a+e)/2);g.fillRect(Math.min(X(a),X(e)),Y+2,Math.abs(X(e)-X(a)),8)}}g.fillStyle='#fff';g.font='600 11px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText(c,s>0?x+9:x+w-9,Y+6)});g.strokeStyle='#9aa09f';g.lineWidth=1;for(const d of [m.ref,m.over]){g.beginPath();g.moveTo(X(d),y+3);g.lineTo(X(d),y+h-3);g.stroke()}})}}
 /* readings, information display figure: name and time code on the first line, format and CRC on the second */
 if(v.info){const i=v.info,Y=i.low?H-46:22,z=i.big&&i.src?28:17;if(i.src)T(i.src,335,Y,z,'left',i.srcCol||'#fff');if(i.tc)T('TC '+i.tc,470,Y,17);if(i.fmt)T(i.fmt,215,Y+24,17);if(i.crc)T('CRC:',470,Y+24,17);if(i.tcs)i.tcs.forEach((s,n)=>T(s,300,(i.low?Y-62:Y+50)+n*20,17))}
 if(v.status)v.status.forEach((s,i)=>T(s,20,26+i*28,21));
 if(v.msg)T(v.msg,400,H-40,24,'center');
 if(v.menu)menu(g,v.menu,H);
 /* audio channel selection screen: upper left */
 if(v.audio){const A=v.audio;[['E.AUDIO L ch: ',A.l],['E.AUDIO R ch: ',A.r]].forEach(([n,q],i)=>{const Y=34+i*28;if(A.cur==i)T('▶',26,Y,14);T(n+q,46,Y,20)})}
 /* sub menu: one setting in a small display at the bottom or the top */
 if(v.sub){const u=v.sub,w=560,h=u.bar==null?46:78,x=400-w/2,y=u.up?14:H-h-14;g.fillStyle='#000';g.fillRect(x,y,w,h);g.strokeStyle='#dfe3e2';g.lineWidth=2;g.strokeRect(x,y,w,h);g.font='400 20px '+F;g.textBaseline='middle';g.fillStyle='#fff';g.textAlign='left';icon(g,u.ic,x+28,y+24);g.fillText(u.n,x+50,y+24);g.fillText(': '+(u.v??''),x+390,y+24);if(u.bar!=null)bar(g,400,y+56,430,u.bar)}
 g.restore()}
/* 3D cursor: two groups of lines, or a grid. Numbers are pixels of the 1920 pixel wide panel */
function cursor(g,c,y0,ph,H,T){const s=800/1920,pct=n=>{const p=Math.trunc(Math.abs(n)/1920*1e4)/100;return p.toFixed(2)};g.save();g.beginPath();g.rect(0,y0,800,ph);g.clip();g.globalAlpha=c.dim?.5:1;g.lineWidth=2;
 if(c.t=='grid'){g.strokeStyle='#fff';if(c.win){g.beginPath();g.rect(0,y0,800,ph);g.rect(224,y0+ph*.26,352,ph*.5);g.clip('evenodd')}g.beginPath();for(let x=0;x<800;x+=c.w*s){g.moveTo(x,y0);g.lineTo(x,y0+ph)}for(let y=0;y<ph;y+=c.w*s){g.moveTo(0,y0+y);g.lineTo(800,y0+y)}g.stroke()}
 else for(const G of c.g){g.strokeStyle=G.col;const ln=(a,b,d,e,dash,on)=>{g.setLineDash(on?[]:dash);g.beginPath();g.moveTo(a,b);g.lineTo(d,e);g.stroke()};ln(G.L*s,y0,G.L*s,y0+ph,[2,4],/L/.test(G.sel));ln(G.R*s,y0,G.R*s,y0+ph,[9,6],/R/.test(G.sel));ln(0,y0+G.H*ph,800,y0+G.H*ph,[2,4],/H/.test(G.sel))}
 g.restore();const Y=c.low?H-52:y0+22;if(c.t=='grid'){T('ΔX= '+c.w+'[p]',785,Y,17,'right');T(pct(c.w)+'[%]',785,Y+22,17,'right')}else c.g.forEach((G,i)=>{const X=785-(c.g.length-1-i)*150,d=G.L-G.R;T(G.n+':ΔX= '+Math.abs(d)+'[p]',X,Y,17,'right',G.col);T((d<0?'-':'+')+pct(d)+'[%]',X,Y+22,17,'right',G.col)})}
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
 g.strokeStyle='#fff';g.lineWidth=1.5;g.strokeRect(x+12,y+h-36,w-24,28);t(m.guide[0],x+30,y+h-21,17,'left');keyb(g,m.guide[0]=='ADJUST:'?'◀▶':'▶',x+116,y+h-21,m.guide[0]=='ADJUST:'?34:24);t('SELECT:',x+176,y+h-21,17,'left');keyb(g,'▲▼',x+260,y+h-21,36);t('EXIT:',x+340,y+h-21,17,'left');keyb(g,'MENU',x+418,y+h-21,62)}
function keyb(g,s,x,y,w){g.strokeStyle=g.fillStyle='#fff';g.lineWidth=1.4;g.strokeRect(x-w/2,y-10,w,20);g.font='400 '+(s.length>2?16:12)+'px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+1)}
window.drawScreen=drawScreen;
}
