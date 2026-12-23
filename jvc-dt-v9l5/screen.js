/* Draws the monitor's screen. The menus follow the figures on pages 30, 31 and 41, the readings page 30, the meters page 35, the scopes page 36.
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
const small=document.createElement('canvas');small.width=200;small.height=112;
function scope(g,v,x,y,w,h){const s=small.getContext('2d',{willReadFrequently:true});s.drawImage(pic,0,0,200,112);const d=s.getImageData(0,0,200,112).data;g.save();g.globalAlpha=v.scope.clear?.6:1;g.fillStyle='#1b1d1e';g.fillRect(x,y,w,h);g.globalAlpha=1;g.beginPath();g.rect(x,y,w,h);g.clip();
 const luma=i=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2],Cb=i=>(d[i+2]-luma(i))/1.8556,Cr=i=>(d[i]-luma(i))/1.5748;
 if(v.scope.t=='Histogram'){const B=(f,c)=>{const n=new Array(100).fill(0);for(let i=0;i<d.length;i+=4)n[Math.min(99,Math.max(0,Math.floor(f(i)/2.56)))]++;const m=n.slice().sort((a,b)=>b-a)[2]||1;g.fillStyle=c;n.forEach((q,i)=>{const t=Math.min(1,q/m)*(h-22);g.fillRect(x+4+i*(w-8)/100,y+h-14-t,(w-8)/100+.4,t)})};const k=v.scope.comp||'Y';if(k=='RGB'){g.globalCompositeOperation='lighter';B(i=>d[i],'#c83030');B(i=>d[i+1],'#30a040');B(i=>d[i+2],'#3050c8');g.globalCompositeOperation='source-over'}else B({Y:luma,R:i=>d[i],G:i=>d[i+1],B:i=>d[i+2]}[k],'#fff');
  if(v.scope.bar){const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#000');q.addColorStop(1,'#fff');g.fillStyle=q;g.fillRect(x+4,y+h-12,w-8,8)}}
 if(v.scope.t=='Wave'){const X=x+24,W=w-28,y0=y+h-18,y1=y+16,k=v.scope.wave||'Y',f={Y:luma,Pb:i=>128+Cb(i),Pr:i=>128+Cr(i),R:i=>d[i],G:i=>d[i+1],B:i=>d[i+2]}[k]||luma;g.strokeStyle='#fff';g.lineWidth=1;for(let i=0;i<6;i++){const Y=y0+(y1-y0)*i/5;g.globalAlpha=.7;g.beginPath();g.moveTo(X,Y);g.lineTo(X+W,Y);g.stroke()}g.globalAlpha=.55;const G=1+(v.scope.gain||0)/20;for(let r=0;r<112;r+=1)for(let c=0;c<200;c++){const q=f((r*200+c)*4)/2.55*G;g.fillStyle=v.scope.over&&q>v.scope.over?'#ff4a4a':'#f2f4f3';g.fillRect(X+c*W/200,y0+(y1-y0)*q/100,1.4,1.4)}g.globalAlpha=1;g.fillStyle='#fff';g.font='600 11px '+F;g.textAlign='right';g.textBaseline='middle';g.fillText('100',X-3,y1);g.fillText('0',X-3,y0);g.textAlign='left';g.fillText(k,x+5,y+h-7)}
 if(v.scope.t=='Vector'){const cx=x+w/2,cy=y+h/2,R=Math.min(w,h)*.47;g.strokeStyle='#fff';g.lineWidth=1.3;g.fillStyle='#fff';g.font='600 11px '+F;g.textAlign='right';g.fillText('PbPr',x+w-5,y+13);g.beginPath();g.arc(cx,cy,R,0,7);g.moveTo(cx-R,cy);g.lineTo(cx+R,cy);g.moveTo(cx,cy-R);g.lineTo(cx,cy+R);g.stroke();const G=R/145*(1+(v.scope.gain||0)/20);g.fillStyle='#fff';g.globalAlpha=.5;for(let i=0;i<d.length;i+=12)g.fillRect(cx+Cb(i)*G,cy-Cr(i)*G,1.5,1.5);g.globalAlpha=1;g.font='600 11px '+F;g.textAlign='center';g.textBaseline='middle';
  for(const [n,r,q,b] of [['R',1,0,0],['M',1,0,1],['B',0,0,1],['C',0,1,1],['G',0,1,0],['Y',1,1,0]]){const Y=.2126*r+.7152*q+.0722*b,a=(b-Y)/1.8556*255*R/145,e=(r-Y)/1.5748*255*R/145;for(const t of [.75]){g.strokeRect(cx+a*t-2.5,cy-e*t-2.5,5,5)}g.globalAlpha=1;g.fillText(n,cx+a*.75*1.22,cy-e*.75*1.22)}}
 g.restore()}
const corner=(p,W,H,w,h,m=18)=>{p=p||'Lower Right';return [/Left/.test(p)?m:W-w-m,/Upper/.test(p)?m+14:H-h-m]};
const LV=[-30,-18,-52,-20,-18,-50,-6,-36,-42,-54,-19,-20,-32,-12,-56,-9];/* bar lengths of the example meter, chosen for this guide */
function box(g,x,y,w,h,st,half,W,X0,Y0,X1,Y1){if(half){g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.rect(x,y,w,h);g.fill('evenodd')}if(st){g.strokeStyle=W;g.lineWidth=2;g.strokeRect(x,y,w,h)}}
function drawScreen(g0,cw,ch,v){const g=g0,k=cw/800,H=ch/k;g.save();g.setTransform(k,0,0,k,0,0);g.fillStyle='#000';g.fillRect(0,0,800,H);
 if(v.off||v.black){g.fillStyle='#050607';g.fillRect(0,0,800,H);g.restore();return}
 const y0=(H-450)/2;let X0=0,Y0=y0,X1=800,Y1=y0+450;
 if(v.gray){g.fillStyle='#8a8d8e';g.fillRect(0,0,800,H)}else if(v.sync){sceneOf(v);if(v.four){X0=100;X1=700}v.four?g.drawImage(pic,100,0,600,450,X0,Y0,600,450):g.drawImage(pic,0,Y0)}
 const cx=(X0+X1)/2,cy=y0+225,lc=v.lineHigh?'#fff':'#c9cdcc';
 const T=(s,x,y,z=20,a='left',c='#fff',w=600)=>{g.font=`${w} ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
 if(v.sync){
  if(v.area){const [a,b]=v.areaAsp.split(':').map(Number),r=a/b,w=r<16/9?450*r:X1-X0,h=r<16/9?450:(X1-X0)/r;box(g,cx-w/2,cy-h/2,w,h,/Line/.test(v.area),/Half/.test(v.area),lc,X0,Y0,X1,Y1)}
  if(v.safety){let w=X1-X0,h=450;if(v.area){const [a,b]=v.areaAsp.split(':').map(Number);if(a/b<16/9)w=450*a/b;else h=w*b/a}const q=v.safeSize/100;box(g,cx-w*q/2,cy-h*q/2,w*q,h*q,/Line/.test(v.safety),/Half/.test(v.safety),lc,X0,Y0,X1,Y1)}
  if(v.frame){g.strokeStyle=lc;g.lineWidth=2;g.strokeRect(X0+1,Y0+1,X1-X0-2,448)}
  if(v.center){g.strokeStyle=lc;g.lineWidth=2;g.beginPath();g.moveTo(cx-16,cy);g.lineTo(cx+16,cy);g.moveTo(cx,cy-16);g.lineTo(cx,cy+16);g.stroke()}}
 if(v.scope&&v.sync){const L=v.scope.big?1.45:1,w=(v.scope.t=='Vector'?172:220)*L,h=172*L,[x,y]=corner(v.scope.pos,800,H,w,h);scope(g,v,x,y,w,h)}
 if(v.meter&&v.sync){const m=v.meter,ch=m.ch,col=(d)=>m.white?'#eef0ef':d>m.over?'#e23b3b':d>m.ref?'#e6c93a':'#38b24a';
  if(m.t=='Vertical'){const w=ch.length*15+40,h=170,[x,y]=corner(m.pos,800,H,w,h);g.globalAlpha=m.clear?.55:1;g.fillStyle='#111';g.fillRect(x,y,w,h);g.globalAlpha=1;const Y=d=>y+h-24+(-60-d)/60*(h-34);ch.forEach((c,i)=>{const X=x+34+i*15;for(const [a,b] of [[-60,m.ref],[m.ref,m.over],[m.over,0]]){const e=Math.min(b,LV[c-1]);if(e>a){g.fillStyle=col((a+e)/2);g.fillRect(X,Y(e),9,Y(a)-Y(e))}}g.fillStyle='#fff';g.font='600 10px '+F;g.textAlign='center';g.fillText(c,X+4,y+h-10)});g.strokeStyle='#9aa09f';g.lineWidth=1;for(const d of [m.ref,m.over]){g.beginPath();g.moveTo(x+30,Y(d));g.lineTo(x+w-4,Y(d));g.stroke();g.textAlign='right';g.fillText(d+'dB',x+29,Y(d))}}
  else{const n=Math.max(1,Math.ceil(ch.length/2)),w=190,h=n*13+10,y=m.low?H-h-8:8;[[ch.slice(0,n),10,1],[ch.slice(n),790-w,-1]].forEach(([l,x,s])=>{if(!l.length)return;g.globalAlpha=m.clear?.55:1;g.fillStyle='#111';g.fillRect(x,y,w,h);g.globalAlpha=1;const X=d=>s>0?x+18+(d+60)/60*(w-24):x+w-18-(d+60)/60*(w-24);l.forEach((c,i)=>{const Y=y+5+i*13;for(const [a,b] of [[-60,m.ref],[m.ref,m.over],[m.over,0]]){const e=Math.min(b,LV[c-1]);if(e>a){g.fillStyle=col((a+e)/2);g.fillRect(Math.min(X(a),X(e)),Y+2,Math.abs(X(e)-X(a)),8)}}g.fillStyle='#fff';g.font='600 11px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText(c,s>0?x+9:x+w-9,Y+6)});g.strokeStyle='#9aa09f';g.lineWidth=1;for(const d of [m.ref,m.over]){g.beginPath();g.moveTo(X(d),y+3);g.lineTo(X(d),y+h-3);g.stroke()}})}}
 if(v.imd){const im=v.imd,h={Small:26,Middle:34,Large:44}[im.size]||34,y=H-h-14,bg=im.bg=='Transparent'?null:im.bg=='Translucent'?'rgba(0,0,0,.5)':'#000',B=(x,w)=>{if(bg){g.fillStyle=bg;g.fillRect(x,y,w,h)}g.strokeStyle='#8b9090';g.lineWidth=1.5;g.strokeRect(x,y,w,h)};B(30,84);B(686,84);B(178,436);T('CAM-01',396,y+h/2+1,h*.62,'center',im.col||'#fff');for(const [x,c] of [[30,im.t1],[686,im.t2]])if(c){g.fillStyle=c;g.fillRect(x+4,y+4,76,h-8)}}
 /* readings along the top, page 30 */
 if(v.info){const i=v.info,p=[];if(i.src)p.push([i.src,i.srcCol]);if(i.crc)p.push(['CRC:']);if(i.tc)p.push(['TC '+i.tc]);let x=230;const z=i.big?28:17;if(i.src){T(i.src,x,22,z,'left',i.srcCol||'#fff');x+=g.measureText(i.src).width+18}if(i.crc){T('CRC:',x,22,17);x+=g.measureText('CRC:').width+20}if(i.tc)T('TC '+i.tc,x,22,17);if(i.fmt)T(i.fmt,230,46,17);if(i.fa){g.fillStyle='#000';g.fillRect(544,35,34,22);T('FA',561,47,17,'center')}}
 if(v.status)v.status.forEach((s,i)=>T(s,20,26+i*28,21));
 if(v.msg)T(v.msg,400,H-40,24,'center');
 if(v.menu)menu(g,v.menu,H);
 /* volume with an input other than SDI, page 30 */
 if(v.vol!=null){g.fillStyle='#000';g.fillRect(200,H/2-42,400,84);T('Volume',225,H/2-16,20,'left','#fff',400);T(': '+v.vol,520,H/2-16,20,'left','#fff',400);bar(g,400,H/2+18,300,+v.vol/30)}
 g.restore()}
/* the arrow bar under Volume, page 30 */
function bar(g,cx,y,w,q){g.strokeStyle=g.fillStyle='#fff';g.lineWidth=2;const a=cx-w/2+22,b=cx+w/2-22;g.beginPath();g.moveTo(a,y);g.lineTo(b,y);g.stroke();for(const [x,s] of [[a,-1],[b,1]]){g.beginPath();g.moveTo(x+s*2,y);g.lineTo(x-s*10,y-5);g.lineTo(x-s*10,y+5);g.fill()}g.fillRect(a+12+(b-a-24)*q-1,y-7,2,14);g.font='400 18px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText('-',a-12,y);g.fillText('+',b+12,y)}
/* menu page, as in the figures on page 31: title in angle brackets, black page, grey bar on the chosen row, operation guide at the bottom */
function menu(g,m,H){const w=470,n=Math.max(m.rows.length,m.min||0),rh=26,h=Math.max(230,n*rh+88),x=(800-w)/2,y=Math.max(8,(H-h)/2);g.fillStyle='#000';g.fillRect(x,y,w,h);g.strokeStyle='#dfe3e2';g.lineWidth=2;g.strokeRect(x,y,w,h);const t=(s,X,Y,z,a,c)=>{g.font=`400 ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,X,Y)};
 t('< '+m.title+' >',400,y+22,21,'center','#fff');
 if(m.chars){const s=m.chars;t('▶',x+28,y+66,15,'center','#fff');g.font='400 22px '+F;for(let i=0;i<10;i++){const X=x+58+i*22;t(i==s.i?(s.t[i]&&s.t[i]!=' '?s.t[i]:'↑'):s.t[i]&&s.t[i]!=' '?s.t[i]:'_',X,y+66,22,'center','#fff');if(i==s.i&&s.t[i]&&s.t[i]!=' ')t('↑',X,y+88,16,'center','#fff')}}
 m.rows.forEach((r,i)=>{const Y=y+54+i*rh,on=i==m.cur;if(on){g.fillStyle='#6d7173';g.fillRect(x+44,Y-rh/2+1,w-70,rh-2);t('▶',x+28,Y,14,'center','#fff')}const c=r.grey?'#7d8284':'#fff';t(r.n,x+50,Y,19,'left',c);if(r.sub)t('▶',x+w-42,Y,14,'center',c);else if(r.v!=null){t(':',x+300,Y,19,'center',c);t(r.v,x+w-34,Y,19,'right',c)}});
 if(m.bar!=null)bar(g,400,y+54+3*rh,330,m.bar);
 if(m.up)t('▲',x+w-14,y+50,12,'center','#fff');if(m.down)t('▼',x+w-14,y+h-48,12,'center','#fff');
 t(m.guide,x+44,y+h-20,17,'left','#fff')}
window.drawScreen=drawScreen;
}
