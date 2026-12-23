/* What the LCD monitor and viewfinder show on the GY-HM790, GY-HM750 and GY-HM700. Shared by the 3D model and the working menu.
   Positions follow the figures in the GY-HM790 instructions: status screens p. 18, 102 to 107, enlarged status p. 18 and 110, menu p. 70 and 71,
   format screens p. 33, time code preset p. 50, favorites p. 99, white balance p. 42, spot meter p. 55, markers p. 112 and 113.
   The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=800,h=450;g.setTransform(W/w,0,0,H/h,0,0);const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
 const T=(t,x,y,z=27,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.6)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 const wide=(t,z)=>{g.font='600 '+z+'px '+F;return g.measureText(t).width};
 g.clearRect(0,0,w,h);
 if(s.off||s.dark){g.fillStyle='#050606';g.fillRect(0,0,w,h);if(s.off)T('POFF',14,425,27,'#8b9095');return}
 const m=s.menu,info=!m&&(s.st==2||s.st==3)&&!s.big;
 if(s.big&&!m){enlarged();return}
 if(m){g.fillStyle='#000';g.fillRect(0,0,w,h)}else picture();
 const chip=(t,x,y,on=1,z=25)=>{const b=Math.max(20,wide(t,z-3)+8);if(on){g.fillStyle='#fff';g.fillRect(x,y-z/2,b,z);T(t,x+b/2,y+1,z-3,'#111','center',0)}else{g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x+1,y-z/2+1,b-2,z-2);T(t,x+b/2,y+1,z-4,'#fff','center')}return x+b+4};
 const batt=(x,y,k=1)=>{g.strokeStyle='#fff';g.lineWidth=2.5*k;g.strokeRect(x+5*k,y-10*k,40*k,20*k);g.fillStyle='#fff';g.fillRect(x,y-5*k,5*k,10*k);for(let i=0;i<3;i++)g.fillRect(x+(9+i*12)*k,y-7*k,9*k,14*k)};
 const mode=()=>{const c=s.rec?'#ff5a5a':s.pause?'#ffe34a':'#fff';T(s.modeText,14,425,27,c)};
 if(!m)status();else menu();
 if(s.tcp&&!m)tcPop(100,0);

 function picture(){
  if(info){g.fillStyle='#1b2a3a';g.fillRect(0,0,w,h);g.globalAlpha=.55}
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
  g.globalAlpha=1;if(info)return;
  if(s.marker){const k=s.marker;g.strokeStyle='#fff';g.lineWidth=3;let aw=w,ah=h,ay=0;const q=/([\d.]+):([\d.]+)/.exec(k.ar),r=q[1]/q[2];if(r>w/h+.01){ah=w/r;ay=/Head/.test(k.ar)?0:(h-ah)/2}else aw=h*r;
   if(!/^16:9/.test(k.ar)){if(/Half/.test(k.am)){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,0,w,ay);g.fillRect(0,ay+ah,w,h-ay-ah);g.fillRect(0,ay,(w-aw)/2,ah);g.fillRect(w-(w-aw)/2,ay,(w-aw)/2,ah)}if(/Line/.test(k.am))g.strokeRect(400-aw/2,ay,aw,ah)}
   if(k.safe){const f=k.safe/100;g.strokeRect(400-aw*f/2,ay+ah*(1-f)/2,aw*f,ah*f)}
   if(k.centre){const cy=ay+ah/2;g.beginPath();g.moveTo(382,cy);g.lineTo(418,cy);g.moveTo(400,cy-18);g.lineTo(400,cy+18);g.stroke()}}
 }
 function status(){const R=785;
  if(info){T(s.st==2?'CAMERA INFORMATION':'SWITCH ASSIGN',400,24,28,'#fff','center');
   s.rows.forEach(([a,b],i)=>{const y=95+i*37;T(a,s.st==2?165:135,y,26);const x=s.st==2?400:404;if(Array.isArray(b)){let q=x;for(const [t,c] of b){if(c)q=chip(t,q,y,c>1,25);else{T(t,q,y,26);q+=wide(t,26)+6}}}else T(b,x,y,26)});
   mode();batt(180,425);T(s.battery,232,425,26);T(s.date,R,425,26,'#fff','right');return}
  if(s.st==4){if(s.vfr)T(s.vfr,110,22);spot();mode();ev();return}
  if(s.st==1){if(s.fmt){T(s.fmt[0],14,22);T(s.fmt[1],14,57)}if(s.ok)chip('OK',14,92);
   if(s.tc){const z=wide(s.tc,27);chip(s.ub?'UB':'TC',R-z-42,22,1,27);T(s.tc,R,22,27,'#fff','right')}
   if(s.media)for(const [k,y] of [['A',349],['B',385]]){const x=chip(k,14,y,s.slot==k,27);T('100min',x+2,y)}
   batt(182,425);T(s.battery,232,425,26);
   if(s.meter)for(let c=0;c<2;c++){const y=372+c*25;T('CH '+(c+1),256,y,17);if(s.meter=='x')continue;for(let n=0;n<20;n++){const on=n<9;g.fillStyle=on?'#fff':'rgba(255,255,255,.4)';if(n==9||n==14)g.fillRect(302+n*9,y-4,7,8);else g.fillRect(302+n*9,y-(on?8:1),6,on?16:3)}}
   if(s.meter=='x'){g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(390,384,16,0,7);g.moveTo(379,373);g.lineTo(401,395);g.stroke()}
   if(s.nd)T(s.nd,R-wide(s.wb||'',27)-14,387,27,'#fff','right')}
  if(s.vfr)T(s.vfr,s.st==1?190:110,22);
  spot();if(s.fn)T(s.fn,R,278,27,'#fff','right');if(s.sdtl)T('S.DTL',R,314,27,'#fff','right');if(s.black)T(s.black,R,351,27,'#fff','right');if(s.wb)T(s.wb,R,387,27,'#fff','right');
  let x=R;T(s.shut||'',x,425,27,'#fff','right');T(s.gain||'',668,425,27,'#fff','right');T(s.ae||'',587,425,27,'#fff','right');if(s.iris){T(s.iris,474,425,27,'#fff','right');if(s.irisMark){const a=474-wide(s.iris,27)-20;g.fillStyle='#fff';g.beginPath();if(s.irisMark=='o')g.arc(a,425,7,0,7);else{const d=s.irisMark=='u'?1:-1;g.moveTo(a-9,425+7*d);g.lineTo(a+9,425+7*d);g.lineTo(a,425-9*d)}g.fill()}}
  mode();ev();if(s.awb){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(w*.3,h*.3,w*.4,h*.4)}}
 function ev(){if(s.event)T(s.event,350,76,29,'#fff','center')}
 function spot(){(s.spot||[]).forEach(([t,x,y,c])=>{const k={g:'#4be06a',y:'#ffe34a',r:s.blink?'rgba(0,0,0,0)':'#ff4a4a'}[c];g.strokeStyle=k;g.lineWidth=4;g.strokeRect(x-22,y-15,44,30)});let y=204;for(const [t,,,c] of s.spot||[])if(t){const [a,b]=t.split(' ');T(a,632,t[2]=='N'?241:y,27);T(b,785,t[2]=='N'?241:y,27,'#fff','right')}}
 function enlarged(){g.fillStyle='#000';g.fillRect(0,0,w,h);const chipB=(t,x,y,on,z)=>{const b=wide(t,z-6)+10;if(on){g.fillStyle='#fff';g.fillRect(x,y-z/2,b,z);T(t,x+b/2,y+2,z-6,'#111','center',0)}else{g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x+1,y-z/2+1,b-2,z-2);T(t,x+b/2,y+2,z-7,'#fff','center',0)}return x+b+6};
  if(s.meter){for(let c=0;c<2;c++){const y=44+c*82;T('CH'+(c+1),50,y,32);if(s.meter!='x')for(let n=0;n<17;n++){g.fillStyle=n<7?'#fff':'#5b6166';g.fillRect(208+n*28,y-18,22,36)}g.fillStyle='#5b6166';g.fillRect(684,y-18,76,36);T('OVER',722,y+1,27,'#fff','center',0)}chipB('48k',50,85,1,30);[['-∞',190],['40',262],['30',318],['20',412],['10',520],['0',660],['dB',742]].forEach(([t,x])=>T(t,x,86,28,'#fff','center',0));if(s.meter=='x'){g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(440,86,30,0,7);g.moveTo(419,65);g.lineTo(461,107);g.stroke()}}
  g.fillStyle='#d5dadd';g.fillRect(0,150,w,3);g.fillRect(0,290,w,3);
  T(s.drop?'DF':'NDF',88,200,32,'#fff','center',0);T(s.genText,88,242,32,'#fff','center',0);
  if(s.tc){let x=chipB(s.ub?'UB':'TC',150,222,1,66);if(s.ub){T(s.tc,x+20,222,78,'#fff','left',0)}else{const p=s.tc.split(/[:.]/);p.forEach((v,i)=>{T(v,x+4,222,88,'#fff','left',0);x+=wide(v,88)+8;T('HMSF'[i],x,240,40,'#fff','left',0);x+=wide('HMSF'[i],40)+8})}}
  T(s.modeText,40,328,34,s.rec?'#ff5a5a':s.pause?'#ffe34a':'#fff','left',0);
  if(s.media){const A=s.slot;let x=chipB(A,170,348,1,62);T('100',x,348,78,'#fff','left',0);T('min',x+wide('100',78)+6,362,30,'#fff','left',0);x=chipB(A=='A'?'B':'A',270,414,0,34);T('100 min',x,415,32,'#fff','left',0)}
  if(s.ok)T('OK',690,318,30,'#fff','left',0);
  if(s.fmt){T(s.fmt[0].replace('x',' x '),455,326,32,'#fff','left',0);T(s.fmt[1],455,364,32,'#fff','left',0)}batt2(585,414);T(s.battery,652,415,32,'#fff','left',0)}
 function batt2(x,y){g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(x+6,y-13,50,26);g.fillStyle='#fff';g.fillRect(x,y-6,6,12);for(let i=0;i<3;i++)g.fillRect(x+11+i*15,y-9,11,18)}
 function tcPop(x0,y0){const t=s.tcp,dx=x0+18,dw=564;g.fillStyle='#3a3d40';g.fillRect(dx,y0+128,dw,150);g.fillStyle='#575c60';g.fillRect(dx,y0+128,dw,26);T(t.ub?'UB Preset':'TC Preset',dx+dw/2,y0+142,24,'#fff','center',0);
  const n=t.v.length;t.v.forEach((v,i)=>{const bw=t.ub?52:100,x=t.ub?dx+48+i*62+Math.floor(i/2)*0:dx+44+i*128;g.fillStyle=i==t.i?'#fff':'#6b7175';g.fillRect(x,y0+172,bw,84);T(t.ub?v.toString(16).toUpperCase():String(v).padStart(2,'0'),x+bw/2,y0+217,64,i==t.i?'#111':'#fff','center',0);if(!t.ub&&i<n-1)T(i==2&&t.drop?'.':':',x+bw+14,y0+214,56,'#fff','center',0)})}
 function menu(){g.save();g.translate(100,0); /* 600 x 450, the 4:3 shape of the figures */
  const mw=600,hd=34,rh=37.4,dim=m.pop||m.ask||m.msg||s.tcp,fg=dim?'#8b9095':'#fff',grad=(a,b,y,H2)=>{const q=g.createLinearGradient(0,y,0,y+H2);q.addColorStop(0,a);q.addColorStop(1,b);return q};
  g.fillStyle=grad('#4a4d50','#0b0c0d',0,hd);g.fillRect(0,0,mw,hd);g.fillStyle='rgba(120,125,130,.55)';g.beginPath();g.roundRect(8,5,64,22,11);g.fill();T(s.modeText,40,17,19,s.rec?'#ff8a8a':'#fff','center',0);T(m.title,300,17,25,'#fff','center',0);batt(552,17,.75);
  g.fillStyle=m.edit?'#d63ad0':m.fav?'#33b04a':'#4b62e0';g.fillRect(0,hd-3,mw,4);
  for(let i=0;i<10;i++){g.fillStyle=i%2?'#1c1d1f':'#060606';g.fillRect(0,hd+1+i*rh,mw,rh)}
  if(m.format)format();
  m.rows.forEach((r,i)=>{const y=hd+1+i*rh,on=i==m.cur,cy=y+rh/2+1;if(on){g.fillStyle=dim?'#55595d':'#f4f5f5';g.fillRect(0,y,mw-14,rh)}const c=on&&!dim?'#111':r[2]?'#74797f':fg;if(r[4])T('✗',10,cy,24,c,'left',0);let x=r[4]!=null?30:r[3]?30:10;if(r[5]){g.strokeStyle=c;g.lineWidth=2;g.strokeRect(11,cy-11,20,22);T(r[5],21,cy+1,19,c,'center',0);x=40};let n=r[0];while(wide(n,28)>(r[1]?330-x:560-x))n=n.slice(0,-1);T(n,x,cy,28,c,'left',0);T(r[2]&&r[1]!==''?'——':r[1]||'',342,cy,28,c,'left',0)});
  g.fillStyle='#2b2e31';g.fillRect(mw-10,hd+1,7,10*rh);if(m.n>10){g.fillStyle='#fff';g.fillRect(mw-10,hd+1+10*rh*m.top/m.n,7,10*rh*10/m.n)}
  g.fillStyle=grad('#6d7276','#15171a',hd+3+10*rh,40);g.fillRect(0,hd+3+10*rh,mw,40);let x=10;for(const [k,t,off] of m.guide||[]){const y=431,c=off?'#7d8387':'#fff';if(k.length>2){const b=wide(k,17)+8;g.fillStyle=off?'#7d8387':'#e8eaeb';g.fillRect(x,y-11,b,22);T(k,x+b/2,y+1,17,'#111','center',0);x+=b+4}else{T(k,x,y,19,c,'left',0);x+=wide(k,19)+3}T(t,x,y,23,c,'left',0);x+=wide(t,23)+14}
  if(m.pop){const p=m.pop,n=Math.min(10,p.opts.length),t=Math.max(0,Math.min(p.opts.length-n,p.i-4)),py=hd+1+Math.max(0,Math.min(10-n,m.cur-0))*rh;g.fillStyle='#9ba1a5';g.fillRect(308,py-2,282,n*rh+4);g.fillStyle='#0b0c0d';g.fillRect(311,py,276,n*rh);
   for(let i=0;i<n;i++){const o=p.opts[t+i],y=py+i*rh;if(t+i==p.i){g.fillStyle='#f4f5f5';g.fillRect(311,y,266,rh)}const c=t+i==p.i?'#111':'#fff';if(t+i==p.old){g.fillStyle=c;g.beginPath();g.arc(324,y+rh/2,5,0,7);g.fill()}T(o,342,y+rh/2+1,o.length>18?23:28,c,'left',0)}
   if(p.opts.length>n){g.fillStyle='#fff';g.fillRect(580,py+n*rh*t/p.opts.length,5,Math.max(12,n*rh*n/p.opts.length))}}
  if(m.ask&&!m.format){const a=m.ask,bh=44,hh=42+a.opts.length*(bh+6)+(a.sub?40:0),y0=Math.max(60,220-hh/2);g.fillStyle='#3a3d40';g.fillRect(100,y0,400,hh);g.fillStyle='#575c60';g.fillRect(100,y0,400,30);if(a.t)T(a.t,300,y0+16,23,'#fff','center',0);let y=y0+38;if(a.sub){T(a.sub,300,y+16,27,'#fff','center',0);y+=40}a.opts.forEach((o,i)=>button(o,130,y+i*(bh+6),340,bh,i==a.i))}
  if(s.tcp)tcPop(0,0);
  if(m.msg){g.fillStyle='#3a3d40';g.fillRect(75,175,450,84);g.strokeStyle='#8b9095';g.lineWidth=2;g.strokeRect(75,175,450,84);T(m.msg,300,218,28,'#fff','center',0)}
  g.restore();
  function button(o,x,y,W2,H2,on){g.fillStyle=on?'#f4f5f5':grad('#6d7276','#33373a',y,H2);g.fillRect(x,y,W2,H2);T(o,x+W2/2,y+H2/2+1,27,on?'#111':'#fff','center',0)}
  function format(){const y=hd+30;chip(m.format,30,y,0,26);g.fillStyle=grad('#c8ccce','#6d7276',y-12,24);g.fillRect(72,y-12,440,24);g.fillStyle='#fff';g.fillRect(72,y-12,88,24);T('32GB',518,y+1,24,'#fff','left',0);
   [['Use','QuickTime (HD)','4 Clips'],['','QuickTime (SD)','1 Clip'],['','Setup File','3 Files'],['Remain','(1920x1080 60i HQ)','80 min']].forEach(([a,b,c],i)=>{const q=y+46+i*31;if(a){g.fillStyle=a=='Use'?'#fff':'#6d7276';g.fillRect(24,q-11,44,22);T(a,74,q,24,'#fff','left',0)}T(b,166,q,24,'#fff','left',0);T(c,560,q,24,'#fff','right',0)});
   m.ask.opts.forEach((o,i)=>button(o,216,306+i*42,168,36,i==m.ask.i))}}
}
