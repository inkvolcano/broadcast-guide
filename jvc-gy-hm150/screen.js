/* What the LCD monitor and viewfinder show on the GY-HM150. Shared by the 3D model and the working menu.
   Positions follow the figures in the instructions (printed pages): status screens 23, 80 to 84, menu 58, 59 and 76 to 79, card format 21,
   Program AE 30, photometry area 36, time code preset 40, markers 87. The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=800,h=450;g.setTransform(W/w,0,0,H/h,0,0);const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
 const T=(t,x,y,z=27,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.6)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 const wide=(t,z)=>{g.font='600 '+z+'px '+F;return g.measureText(t).width};
 g.clearRect(0,0,w,h);
 if(s.off||s.dark){g.fillStyle='#050606';g.fillRect(0,0,w,h);return}
 const m=s.menu;if(m){g.fillStyle='#000';g.fillRect(0,0,w,h)}else picture();
 const chip=(t,x,y,on=1,z=25,c='#fff')=>{const b=Math.max(20,wide(t,z-3)+8);if(on){g.fillStyle=c;g.fillRect(x,y-z/2,b,z);T(t,x+b/2,y+1,z-3,c=='#fff'?'#111':'#fff','center',0)}else{g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x+1,y-z/2+1,b-2,z-2);T(t,x+b/2,y+1,z-4,'#fff','center')}return x+b+4};
 /* sign for the AC adapter, as in the figures */
 const plug=(x,y,k=1)=>{g.strokeStyle=g.fillStyle='#fff';g.lineWidth=3*k;g.beginPath();g.moveTo(x-6*k,y);g.lineTo(x+8*k,y);g.moveTo(x+30*k,y-5*k);g.lineTo(x+42*k,y-5*k);g.moveTo(x+30*k,y+5*k);g.lineTo(x+42*k,y+5*k);g.stroke();g.beginPath();g.moveTo(x+8*k,y-7*k);g.lineTo(x+20*k,y-11*k);g.lineTo(x+30*k,y-11*k);g.lineTo(x+30*k,y+11*k);g.lineTo(x+20*k,y+11*k);g.lineTo(x+8*k,y+7*k);g.fill()};
 const R=788;
 if(!m)status();else menu();

 function status(){const st=s.st,info=st==2||st==3,yel='#ffe34a',red='#ff5a5a';
  if(s.area){const a=s.area;g.lineWidth=4;if(!a.lock)[210,400,590].forEach((x,i)=>{g.strokeStyle=a.i==i?'#4be06a':'rgba(200,205,208,.75)';if(a.set||a.i==i)g.strokeRect(x-34,200,68,50)});
   if(a.set){g.fillStyle='rgba(10,11,12,.75)';g.fillRect(110,390,580,32);T('AE Area',124,407,23,'#fff','left',0);T('▲▼Whole/Spot   ◀▶Select Spot',676,407,23,'#fff','right',0);return}}
  if(info){T(st==2?'CAMERA INFORMATION':'SWITCH ASSIGN',400,24,27,'#fff','center');s.rows.forEach(([a,b],i)=>{const y=98+i*37;T(a+':',387,y,27,'#fff','right');T(b,401,y,27)});T(s.date,R,432,27,'#fff','right')}
  T(s.modeText,16,432,27,s.modeC=='r'?red:s.modeC=='y'?yel:'#fff');
  if(st==4){vol();zoom();ev();return}
  if(st!=0&&!info||info){plug(150,432)}
  if(info){ev();return}
  chip(s.full?'A':'M',388,24,1,30);
  if(st==1){if(s.fmt){T(s.fmt[0],16,24);T(s.fmt[1],16,62)}if(s.ok)chip('OK',16,102,1,30);
   if(s.tc){chip(s.ub?'UB':'TC',R-wide(s.tc,27)-38,24,1,27);T(s.tc,R,24,27,'#fff','right')}if(s.time)T(s.time,R,62,27,'#fff','right');
   if(s.media){if(s.slotMode)T(s.slotMode,16,306,27,s.bk&&s.slotMode=='BACKUP'?red:'#fff');for(const [k,y] of [['A',349],['B',390]]){const on=k=='A'?s.recA:s.recB,x=on?chip(k,16,y,1,27,'#c8202a'):chip(k,16,y,s.slot==k,27);T('13min',x+3,y)}}
   if(s.meter)[398,415].forEach((y,c)=>{T('CH'+(c+1),268,y,17);for(let n=0;n<14;n++){g.fillStyle=n<10?'#5fe070':n<12?yel:red;g.fillRect(306+n*17,y-3,9,5)}});
   if(s.nd)T(s.nd,R,321,27,'#fff','right')}
  zoom();vol();
  if(s.assist)T('FOCUS',R,242,27,'#fff','right');if(s.prog)T(s.prog,R,280,27,'#fff','right');T(s.af,R,358,27,'#fff','right');if(s.macro)flower(716,358);T(s.wb,R,395,27,'#fff','right');
  if(s.oisoff){g.save();g.translate(622,392);g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.roundRect(-8,-4,16,15,5);for(let i=0;i<4;i++){g.moveTo(-6+i*4,-3);g.lineTo(-6+i*4,-12+Math.abs(i-1.5))}for(const e of [-1,1]){g.moveTo(e*15,-10);g.lineTo(e*18,0);g.lineTo(e*15,10)}g.moveTo(-18,13);g.lineTo(18,-13);g.stroke();g.restore()}
  if(s.iris)T(s.iris,362,432);if(s.ae){T(s.ae,452,432);if(s.aesel){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(446,416,wide(s.ae,27)+12,32)}}if(s.area&&!s.area.set&&s.area.i<3)face(520,398);if(s.lock)chip('L',528,432,1,26);
  if(s.lolux)T('Lolux',R-12,432,27,'#fff','right');else{if(s.gain)T(s.gain,636,432,27,'#fff','right');if(s.shut){T(s.shut,653,432);if(s.shsel){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(647,416,wide(s.shut,27)+12,32)}}}
  ev();if(s.prog_){const p=s.prog_,x=270,y=110,n=5,t=Math.max(0,Math.min(1,p.i-4));g.fillStyle='#050607';g.beginPath();g.roundRect(x,y,260,220,8);g.fill();g.strokeStyle='#9ba1a5';g.lineWidth=2;g.stroke();T('Program AE',400,y+20,27,'#fff','center',0);
   for(let i=0;i<n;i++){const o=p.opts[t+i],q=y+40+i*35,on=t+i==p.i;if(on){g.fillStyle='#f4f5f5';g.fillRect(x+6,q,238,34)}const c=on?'#111':'#fff';if(t+i==p.old){g.fillStyle=c;g.beginPath();g.arc(x+18,q+18,5,0,7);g.fill()}T(o,x+34,q+18,27,c,'left',0)}g.fillStyle='#fff';g.fillRect(x+249,y+42+t*29,5,146)}
  if(s.awb){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(w*.3,h*.3,w*.4,h*.4)}}
 function face(x,y){g.fillStyle='#fff';g.beginPath();g.arc(x,y,11,0,7);g.fill();g.fillStyle='#111';for(const e of [-4,4]){g.beginPath();g.arc(x+e,y-3,1.7,0,7);g.fill()}g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.arc(x,y,6,.4,2.7);g.stroke()}
 function flower(x,y){g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(x-10,y-11);g.lineTo(x-10,y);g.quadraticCurveTo(x-10,y+7,x,y+7);g.quadraticCurveTo(x+10,y+7,x+10,y);g.lineTo(x+10,y-11);g.lineTo(x+4,y-4);g.lineTo(x,y-12);g.lineTo(x-4,y-4);g.closePath();g.moveTo(x,y+7);g.lineTo(x,y+14);g.stroke()}
 function ev(){if(s.event)s.event.split('\n').forEach((t,i,l)=>T(t,400,170+i*34-(l.length-1)*17,28,'#fff','center'))}
 function zoom(){if(s.zoom==null)return;T(Math.round(s.zoom)+'x',300,66,26,'#fff','center');T('W',352,66,26,'#fff','center');g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(366,54,124,24);g.fillStyle='#fff';g.fillRect(369+(s.zoom-1)/9*108,56,10,20);T('T',504,66,26,'#fff','center')}
 function vol(){if(s.vol==null)return;g.fillStyle='#fff';g.fillRect(288,360,8,12);g.beginPath();g.moveTo(296,360);g.lineTo(306,352);g.lineTo(306,380);g.lineTo(296,372);g.fill();g.strokeStyle='#fff';g.lineWidth=2.5;for(const r of [6,12]){g.beginPath();g.arc(308,366,r,-.9,.9);g.stroke()}g.strokeRect(334,354,166,24);g.fillRect(337,357,160*s.vol/15,18)}
 function picture(){
  if(s.bars){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,0,w/7+1,h)});g.globalAlpha=1;return}
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle='#8a6f57';g.fillRect(500,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530,205,36,40);g.fillRect(605,205,36,40);
  g.fillStyle='#e6b48e';g.beginPath();g.arc(300,190,48,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(300,345,92,112,0,Math.PI,0);g.fill();g.fillRect(208,343,184,110);
  const e=s.ev||0;if(e){g.fillStyle=e>0?`rgba(255,255,255,${Math.min(.85,e*.17)})`:`rgba(0,0,0,${Math.min(.9,-e*.17)})`;g.fillRect(0,0,w,h)}
  if(s.zebra){g.save();g.beginPath();g.rect(0,120,w,182);g.clip();g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=3;for(let x=-200;x<w;x+=14){g.beginPath();g.moveTo(x,310);g.lineTo(x+190,120);if(s.zebra>1){g.moveTo(x+190,310);g.lineTo(x,120)}g.stroke()}g.restore()}
  const grey=a=>{g.save();g.globalCompositeOperation='saturation';g.globalAlpha=a;g.fillStyle='#808080';g.fillRect(0,0,w,h);g.restore()};
  if(s.skin){grey(1);g.fillStyle='#e6b48e';g.beginPath();g.arc(300,190,48,0,7);g.fill()}
  else if(s.assist){grey(1);g.strokeStyle=s.assist;g.lineWidth=3;g.beginPath();g.arc(300,190,48,0,7);g.stroke();g.strokeRect(500,175,170,135);g.strokeRect(530,205,36,40);g.strokeRect(605,205,36,40)}
  else if(s.mono||s.sat<0)grey(s.mono?1:Math.min(1,-s.sat/12));
  
  if(s.marker){const k=s.marker;g.strokeStyle='#fff';g.lineWidth=3;let aw=w,ah=h;const q=k.ar.split(':'),r=q[0]/q[1],ay=r>w/h+.01?(h-(ah=w/r))/2:(aw=Math.min(w,h*r),0);
   if(k.am){g.beginPath();if(ay)for(const y of [ay,ay+ah]){g.moveTo(0,y);g.lineTo(w,y)}else if(aw<w-1)for(const x of [400-aw/2,400+aw/2]){g.moveTo(x,0);g.lineTo(x,h)}g.stroke()}
   if(k.safe){const f=k.safe/100,x0=400-aw*f/2,x1=400+aw*f/2,y0=225-ah*f/2,y1=225+ah*f/2,l=40;g.beginPath();for(const [x,d] of [[x0,1],[x1,-1]]){for(const [y,e] of [[y0,1],[y1,-1]]){g.moveTo(x+d*l,y);g.lineTo(x,y);g.lineTo(x,y+e*l)}g.moveTo(x,225);g.lineTo(x+d*l,225)}for(const [y,e] of [[y0,1],[y1,-1]]){g.moveTo(400,y);g.lineTo(400,y+e*l)}g.stroke()}
   if(k.centre){g.beginPath();g.moveTo(380,225);g.lineTo(420,225);g.moveTo(400,205);g.lineTo(400,245);g.stroke()}}
 }
 function tcPop(x0,y0){const t=s.tcp,dx=x0+18,dw=564;g.fillStyle='#3a3d40';g.fillRect(dx,y0+128,dw,150);g.fillStyle='#575c60';g.fillRect(dx,y0+128,dw,26);T(t.ub?'UB Preset':'TC Preset',dx+dw/2,y0+142,24,'#fff','center',0);
  const n=t.v.length;t.v.forEach((v,i)=>{const bw=t.ub?52:100,x=t.ub?dx+48+i*62+Math.floor(i/2)*0:dx+44+i*128;g.fillStyle=i==t.i?'#fff':'#6b7175';g.fillRect(x,y0+172,bw,84);T(t.ub?v.toString(16).toUpperCase():String(v).padStart(2,'0'),x+bw/2,y0+217,64,i==t.i?'#111':'#fff','center',0);if(!t.ub&&i<n-1)T(i==2&&t.drop?'.':':',x+bw+14,y0+214,56,'#fff','center',0)})}
 function menu(){g.save();g.translate(100,0); /* 600 x 450, the 4:3 shape of the figures */
  const mw=600,hd=34,rh=37.4,dim=m.pop||m.ask||m.msg||s.tcp,fg=dim?'#8b9095':'#fff',grad=(a,b,y,H2)=>{const q=g.createLinearGradient(0,y,0,y+H2);q.addColorStop(0,a);q.addColorStop(1,b);return q};
  g.fillStyle=grad('#4a4d50','#0b0c0d',0,hd);g.fillRect(0,0,mw,hd);T(m.title,300,17,25,'#fff','center',0);plug(552,17,.8);
  g.fillStyle=m.edit?'#d63ad0':m.fav?'#33b04a':'#4b62e0';g.fillRect(0,hd-3,mw,4);
  for(let i=0;i<10;i++){g.fillStyle=i%2?'#1c1d1f':'#060606';g.fillRect(0,hd+1+i*rh,mw,rh)}
  if(m.format)format();
  m.rows.forEach((r,i)=>{const y=hd+1+i*rh,on=i==m.cur,cy=y+rh/2+1;if(on){g.fillStyle=dim?'#55595d':'#f4f5f5';g.fillRect(0,y,mw-14,rh)}const c=on&&!dim?'#111':r[2]?'#74797f':fg;if(r[4])T('✗',10,cy,24,c,'left',0);let x=r[4]!=null?30:r[3]?30:10;if(r[5]){g.strokeStyle=c;g.lineWidth=2;g.strokeRect(11,cy-11,20,22);T(r[5],21,cy+1,19,c,'center',0);x=40};let n=r[0];while(wide(n,28)>(r[1]?330-x:560-x))n=n.slice(0,-1);T(n,x,cy,28,c,'left',0);T(r[2]&&r[1]!==''?'——':r[1]||'',342,cy,28,c,'left',0)});
  g.fillStyle='#2b2e31';g.fillRect(mw-10,hd+1,7,10*rh);if(m.n>10){g.fillStyle='#fff';g.fillRect(mw-10,hd+1+10*rh*m.top/m.n,7,10*rh*10/m.n)}
  g.fillStyle=grad('#6d7276','#15171a',hd+3+10*rh,40);g.fillRect(0,hd+3+10*rh,mw,40);{let x=10;for(const [t,off,right] of m.guide||[]){T(t,right?588:x,431,23,off?'#7d8387':'#fff',right?'right':'left',0);x+=wide(t,23)+22}}
  if(m.pop){const p=m.pop,n=Math.min(10,p.opts.length),t=Math.max(0,Math.min(p.opts.length-n,p.i-4)),py=hd+1+Math.max(0,Math.min(10-n,m.cur-0))*rh;g.fillStyle='#9ba1a5';g.fillRect(308,py-2,282,n*rh+4);g.fillStyle='#0b0c0d';g.fillRect(311,py,276,n*rh);
   for(let i=0;i<n;i++){const o=p.opts[t+i],y=py+i*rh;if(t+i==p.i){g.fillStyle='#f4f5f5';g.fillRect(311,y,266,rh)}const c=t+i==p.i?'#111':'#fff';if(t+i==p.old){g.fillStyle=c;g.beginPath();g.arc(324,y+rh/2,5,0,7);g.fill()}T(o,342,y+rh/2+1,o.length>18?23:28,c,'left',0)}
   if(p.opts.length>n){g.fillStyle='#fff';g.fillRect(580,py+n*rh*t/p.opts.length,5,Math.max(12,n*rh*n/p.opts.length))}}
  if(m.ask&&!m.format){const a=m.ask,bh=44,hh=42+a.opts.length*(bh+6)+(a.sub?40:0),y0=Math.max(60,220-hh/2);g.fillStyle='#3a3d40';g.fillRect(100,y0,400,hh);g.fillStyle='#575c60';g.fillRect(100,y0,400,30);if(a.t)T(a.t,300,y0+16,23,'#fff','center',0);let y=y0+38;if(a.sub){T(a.sub,300,y+16,27,'#fff','center',0);y+=40}a.opts.forEach((o,i)=>button(o,130,y+i*(bh+6),340,bh,i==a.i))}
  if(s.tcp)tcPop(0,0);
  if(m.msg){g.fillStyle='#3a3d40';g.fillRect(75,175,450,84);g.strokeStyle='#8b9095';g.lineWidth=2;g.strokeRect(75,175,450,84);T(m.msg,300,m.bar?200:218,28,'#fff','center',0);if(m.bar){g.fillStyle='#6d7276';g.fillRect(95,222,410,22);g.fillStyle='#6fd040';g.fillRect(95,222,237,22)}}
  g.restore();
  function button(o,x,y,W2,H2,on){g.fillStyle=on?'#f4f5f5':grad('#6d7276','#33373a',y,H2);g.fillRect(x,y,W2,H2);T(o,x+W2/2,y+H2/2+1,27,on?'#111':'#fff','center',0)}
  function format(){const y=hd+30;chip(m.format,30,y,0,26);g.fillStyle=grad('#c8ccce','#6d7276',y-12,24);g.fillRect(72,y-12,440,24);g.fillStyle='#6fd040';g.fillRect(72,y-12,66,24);T('4GB',518,y+1,24,'#fff','left',0);
   [['Use','MP4','1 Clip'],['','Other Clips','20 Clips'],['Remain','','11 min']].forEach(([a,b,c],i)=>{const q=y+52+i*32;if(a){g.fillStyle=a=='Use'?'#6fd040':'#6d7276';g.fillRect(24,q-11,38,22);T(a=='Remain'?'Remain on Current Settings':a,68,q,24,'#fff','left',0)}T(b,166,q,24,'#fff','left',0);T(c,582,q,24,'#fff','right',0)});
   m.ask.opts.forEach((o,i)=>button(o,216,306+i*42,168,36,i==m.ask.i))}}
}
