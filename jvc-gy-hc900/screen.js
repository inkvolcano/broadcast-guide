/* What the LCD monitor and viewfinder of the JVC GY-HC900 show. Shared by the 3D model and the working menu.
   Positions follow the figures in the manual: display and enlarged display p. 170, menu p. 108, 166 and 167, format screen p. 52,
   colour temperature list p. 66, white balance p. 67, markers p. 181, status screens p. 179 to 181.
   The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=800,h=450;g.setTransform(W/w,0,0,H/h,0,0);const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
 const T=(t,x,y,z=26,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.6)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 const X=v=>(v-155)*.6154,Y=v=>(v-133)*.657;                               /* figure on page 170 to screen */
 g.clearRect(0,0,w,h);
 if(s.off){g.fillStyle='#050606';g.fillRect(0,0,w,h);return}
 const m=s.menu,st=s.status,big=s.disp==2&&!m&&!st&&!s.ct;
 if(!m&&!st&&!big){
 if(s.bars){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,0,w/7+1,h)})}
 else{g.save();if(s.expand){g.translate(w/2,h/2);g.scale(2.4,2.4);g.translate(-w*.4,-h*.42)}
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle='#8a6f57';g.fillRect(500,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530,205,36,40);g.fillRect(605,205,36,40);
  g.fillStyle='#e6b48e';g.beginPath();g.arc(300,190,48,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(300,345,92,112,0,Math.PI,0);g.fill();g.fillRect(208,343,184,110);
  const e=s.ev||0;if(e){g.fillStyle=e>0?`rgba(255,255,255,${Math.min(.85,e*.17)})`:`rgba(0,0,0,${Math.min(.9,-e*.17)})`;g.fillRect(0,0,w,h)}
  if(s.zebra){g.save();g.beginPath();g.rect(0,120,w,182);g.clip();g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=3;for(let x=-200;x<w;x+=14){g.beginPath();g.moveTo(x,310);g.lineTo(x+190,120);g.stroke()}g.restore()}
  if(s.assist){g.save();g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,w,h);g.restore();g.strokeStyle=s.assist;g.lineWidth=3;g.beginPath();g.arc(300,190,48,0,7);g.stroke();g.strokeRect(500,175,170,135);g.strokeRect(530,205,36,40);g.strokeRect(605,205,36,40)}
  else if(s.mono||s.sat<0){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=s.mono?1:Math.min(1,-s.sat/60);g.fillStyle='#808080';g.fillRect(0,0,w,h);g.restore()}
  g.restore()}
 /* framing marks, as in the figures on page 141 */
 if(s.marker&&!s.expand){const k=s.marker;g.strokeStyle='#fff';g.lineWidth=3;let aw=w,ah=h,ay=0;
  if(k.grid){g.beginPath();for(const f of [1/3,2/3]){g.moveTo(w*f,0);g.lineTo(w*f,h);g.moveTo(0,h*f);g.lineTo(w,h*f)}g.stroke()}
  else{const q=/([\d.]+):([\d.]+)/.exec(k.ar),r=q[1]/q[2];if(r>w/h+.01){ah=w/r;ay=/Top/.test(k.ar)?0:(h-ah)/2}else aw=h*r;
   if(!/^16:9/.test(k.ar)){if(/Half/.test(k.am)){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,0,w,ay);g.fillRect(0,ay+ah,w,h-ay-ah);g.fillRect(0,ay,(w-aw)/2,ah);g.fillRect(w-(w-aw)/2,ay,(w-aw)/2,ah)}if(/Line/.test(k.am))g.strokeRect(400-aw/2,ay,aw,ah)}
   if(k.safe){const f=k.safe/100,x0=400-aw*f/2,x1=400+aw*f/2,y0=ay+ah*(1-f)/2,y1=ay+ah*(1+f)/2,l=28,ym=(y0+y1)/2;g.beginPath();
    for(const [x,d] of [[x0,1],[x1,-1]]){for(const [y,e] of [[y0,1],[y1,-1]]){g.moveTo(x+d*l,y);g.lineTo(x,y);g.lineTo(x,y+e*l)}g.moveTo(x,ym);g.lineTo(x+d*l,ym)}for(const [y,e] of [[y0,1],[y1,-1]]){g.moveTo(400,y);g.lineTo(400,y+e*l)}g.stroke()}}
  if(k.centre){const cy=ay+ah/2;g.beginPath();g.moveTo(382,cy);g.lineTo(418,cy);g.moveTo(400,cy-18);g.lineTo(400,cy+18);g.stroke()}}
 }else{g.fillStyle='#000';g.fillRect(0,0,w,h)}
 const chip=(t,x,y,on=1,z=24)=>{g.font='600 '+(z-3)+'px '+F;const b=Math.max(20,g.measureText(t).width+8);if(on){g.fillStyle='#fff';g.fillRect(x,y-z/2,b,z);T(t,x+b/2,y+1,z-3,'#111','center',0)}else{g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x+1,y-z/2+1,b-2,z-2);T(t,x+b/2,y+1,z-4,'#fff','center')}return x+b+2};
 const zebra=(x,y)=>{g.fillStyle='#fff';g.fillRect(x+4,y+4,22,11);for(const i of [4,10,17,22])g.fillRect(x+i,y+13,4,9);g.beginPath();g.moveTo(x+8,y+9);g.lineTo(x+4,y-5);g.lineTo(x-6,y+2);g.lineTo(x-4,y+6);g.lineTo(x+3,y+6);g.fill();g.fillStyle='#111';for(let i=7;i<26;i+=5)g.fillRect(x+i,y+4,2,9)};

 const lk=(x,y)=>{g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y-3,6,Math.PI,0);g.stroke();g.fillStyle='#fff';g.fillRect(x-9,y-3,18,14)};
 const lan=(x,y)=>{g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x-11,y-9,22,17);g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(x-8+i*4.6,y-5,2,6)};
 const auto=(a,t,x,y)=>T(t,a?chip(a,x,y,a=='A'):x+22,y+1,25);
 const live=(x,y,on)=>{T('LIVE',x,y,24,'#ff5a5a','center');g.fillStyle='#ff5a5a';g.fillRect(x-25,y-15,50,2);g.fillRect(x-25,y+12,50,2)};
 const batt=(x,y)=>{g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x+5,y-12,36,24);g.fillStyle='#fff';g.fillRect(x,y-6,5,12);for(let i=0;i<3;i++)g.fillRect(x+10+i*10,y-9,7,18)};
 /* the normal display, page 170. d: which lines Display On/Off leaves on */
 if(!m&&!st&&!big&&!s.ct){const d=s.d||{},n=s.disp>0;
  if(n){
  if(d.bat){batt(X(172),Y(163));T(s.battery||'',X(247),Y(163),25)}
  if(d.media){chip('A',X(172),Y(208),s.slot!='B',24);T('100min',X(334),Y(208),25,'#fff','right');chip('B',X(172),Y(252),s.slot=='B',24);T('50min',X(334),Y(252),25,'#fff','right')}
  if(s.ok&&d.ok)chip('OK',X(446),Y(162),1,28);
  if(s.input)T(s.input,X(506),Y(160),25);
  if(d.vfmt)T(s.fmt||'',X(473),Y(210),25);
  if(d.status)T(s.review?'REVIEW':(s.rec?'●REC':'STBY')+(s.mode||''),X(742),Y(159),25,s.rec?'#ff5a5a':'#fff');
  if(s.trig)T(s.rec?'REC➡':'STBY➡',X(925),Y(159),25);
  if(s.live){live(X(1210),Y(209))}
  if(d.time)T('12:34:56AM',X(1447),Y(354),25,'#fff','right');
  if(s.zoomN!=null)T('Z'+s.zoomN,X(1447),Y(258),25,'#fff','right');else if(s.zoom!=null){const x0=X(1301),x1=X(1420);T('W',X(1278),Y(258),19);T('T',X(1426),Y(258),19);g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x0,Y(238),x1-x0,26);g.fillStyle='#fff';g.fillRect(x0+(x1-x0-9)*s.zoom,Y(238),9,26)}
  if(s.focus)T(s.focus,X(1444),Y(307),25,'#fff','right');
  if(s.oplock&&d.lock)lk(X(229),Y(405));
  if(s.angle)T(s.angle,X(202),Y(453),25);
  if(s.assist&&d.fa)T(s.accu?'ACCU':'FA',X(1370),Y(402),24,'#fff','right');
  if(s.zebra&&d.zeb)zebra(X(1390),Y(398));
  if(s.toe)T(s.toe,X(165),Y(550),25);if(s.skin)chip('SKIN',X(163),Y(598),1,24);if(s.cs)T(s.cs,X(165),Y(648),25);
  if(d.nd&&s.nd)T(s.nd,X(573),Y(742),25);if(d.iris)auto(s.irisA,s.iris,X(573),Y(791));
  }
  if(s.spot){const q=(c,x,y,l,v,yy,z)=>{g.strokeStyle=c;g.lineWidth=3;g.strokeRect(x,y,44,34);T(l,X(1272),Y(yy),24,c);T(v,X(1444),Y(yy),24,c,'right')};if(s.spot!='Min')q('#3fe06a',400,60,'MAX','123%',454);if(s.spot!='Max')q('#ffe34a',240,345,'MIN','45%',498)}
  if(n&&d.ae||s.sel=='AE')if(s.ae){const x=X(772),y=Y(741);if(s.sel=='AE'){g.font='600 25px '+F;g.fillStyle='#fff';g.fillRect(x-4,y-14,g.measureText(s.ae).width+8,28);T(s.ae,x,y+1,25,'#111','left',0)}else T(s.ae,x,y+1,25)}
  if(n&&d.shut||s.sel=='SH'){const x=X(743),y=Y(791);if(s.sel=='SH'&&!s.shutA){g.font='600 25px '+F;g.fillStyle='#fff';g.fillRect(x+18,y-14,g.measureText(s.shut).width+8,28);T(s.shut,x+22,y+1,25,'#111','left',0)}else auto(s.shutA,s.shut||'',x,y)}
  if(n&&d.gain){let x=X(938);if(s.lux){T('LUX',x,Y(791)+1,20);x+=20}auto(s.gainA,s.gain||'',x,Y(791))}
  if(s.awb){T(s.awb,X(1183),Y(791));if(!s.blink){const x=X(1183)+38,y=Y(791);g.fillStyle='#fff';g.beginPath();g.arc(x,y-5,6,0,7);g.fill();for(const e of [-1,1]){g.beginPath();g.moveTo(x,y+2);g.lineTo(x+e*13,y+9);g.lineTo(x+e*13,y-1);g.fill()}}g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(w*.21,h*.16,w*.57,h*.5)}
  else if(n&&d.wb){if(s.wbA)T('FAW',chip(s.wbA,X(1183),Y(791),s.wbA=='A')+4,Y(791)+1,25);else{T(s.wb[0],X(1183),Y(791)+1,25);T(s.wb[1],X(1346),Y(791)+1,25,'#fff','right')}}
  if(n&&d.meter)[693,726,759,791].forEach((y,c)=>{const v=[11,9,11,9][c],x0=X(258);if(s.audA)chip('A',X(170),Y(y),1,20);T('CH'+(c+1),X(204),Y(y),17);for(let i=0;i<20;i++){const l=i<v+(c%2?0:3),k=i<12?'#fff':i<19?'#ffe34a':'#ff5a5a',H=l?16:6;g.fillStyle=k;g.globalAlpha=l?1:.75;g.fillRect(x0+i*8,Y(y)-H/2,5.5,H)}g.globalAlpha=1});
  if(s.expand&&n){g.strokeStyle='#fff';g.lineWidth=2;g.fillStyle='rgba(120,125,130,.8)';g.fillRect(X(1105),Y(577),X(1456)-X(1105),Y(766)-Y(577));g.strokeRect(X(1240),Y(640),62,38)}
 }
 /* time code line, also used by TC PRESET, page 78 */
 const tcv=s.tcp?s.tcp.v.map(n=>String(n).padStart(2,'0')):(s.tc||'').split(/[:.]/);
 if(!m&&!st&&!big&&!s.ct&&(s.tcp||s.disp>0&&s.d?.tc&&(s.tc||s.ub))){chip(s.ub?'UB':'TC',X(1157),Y(162),1,28);const x0=X(1212),cw=30,sep=s.drop?'.':':';if(!s.ub)tcv.forEach((t,i)=>{const x=x0+i*(cw+7.5);if(s.tcp?.i==i){g.fillStyle='#fff';g.fillRect(x-1,Y(162)-14,cw,28);T(t,x+cw/2-1,Y(162)+1,25,'#111','center',0)}else T(t,x+cw/2-1,Y(162)+1,25,'#fff','center');if(i<3)T(i==2?sep:':',x+cw+2.5,Y(162),25,'#fff','center')})}
 /* the enlarged display of the LCD monitor, page 170 */
 if(big){const ex=v=>(v-171)*1.774,ey=v=>(v-1071)*1.807,ln=(a,b,c,d)=>{g.fillStyle='#8d9295';g.fillRect(ex(a),ey(b),ex(c)-ex(a),ey(d)-ey(b))};g.fillStyle='#000';g.fillRect(0,0,w,h);
  [[1081,'1',s.src?.[0],24],[1099,'2',s.src?.[1],33],[1134,'3',s.src?.[2],1],[1152,'4',s.src?.[3],20]].forEach(([y,n,t,v],c)=>{chip(n,ex(172),ey(y),0,24);T(t||'',ex(189),ey(y),26,'#fff','left',0);if(s.audA)chip('A',ex(246),ey(y),1,22);for(let i=0;i<35;i++){const l=i<v,H=l?24:6;g.fillStyle=i<16?'#fff':i<34?'#f0c020':'#ff4a4a';g.globalAlpha=l?1:.55;g.fillRect(ex(266)+i*17.5,ey(y)-H/2,11,H)}g.globalAlpha=1});
  [['-∞',269],['-40',303],['-30',345],['-20',430],['-10',514],['0dB',607]].forEach(([t,x])=>T(t,ex(x),ey(1116),24,'#fff','center',0));
  ln(171,1169,622,1170.5);ln(171,1220,622,1221.5);ln(171,1263,535,1264.5);ln(171,1292,622,1293.5);ln(315,1221,316,1293);ln(460,1221,461,1293);ln(535,1221,536,1293);
  chip(s.ub?'UB':'TC',ex(189),ey(1185),1,26);T(s.drop?'DF':'NDF',ex(206),ey(1186),24,'#fff','left',0);T(s.gen||'',ex(189),ey(1205),24,'#fff','left',0);
  if(!s.ub)tcv.forEach((t,i)=>{const x=ex(250+i*93);if(s.tcp?.i==i){g.fillStyle='#fff';g.fillRect(x,ey(1175),112,74)}T(t,x+56,ey(1197),86,s.tcp?.i==i?'#111':'#fff','center',0);T('HMSF'[i],x+120,ey(1204),38,'#fff','left',0)});
  [['A','100',191,1],['B','50',335,0]].forEach(([k,t,x,on])=>{chip(k,ex(x),ey(1238),(s.slot=='B')!=!!on,26);T(t,ex(x+80),ey(1248),58,'#fff','right',0);T('min',ex(x+82),ey(1256),30,'#fff','left',0);T(s.big||'',ex(x+54),ey(1276),24,'#fff','center',0)});
  T(s.review?'REVIEW':(s.rec?'●REC':'STBY')+(s.mode||''),ex(498),ey(1239),28,s.rec?'#ff5a5a':'#fff','center',0);T(s.slotMode||'',ex(485),ey(1275),25,'#fff','center',0);
  batt(ex(546),ey(1239));if(s.battery){T('120',ex(593),ey(1270),58,'#fff','right',0);T('min',ex(595),ey(1277),28,'#fff','left',0)}
  if(s.oplock)lk(ex(190),ey(1309));if(s.trig)T(s.rec?'REC➡':'STBY➡',ex(222),ey(1309),26,'#fff','left',0);if(s.input)T(s.input,ex(290),ey(1309),26,'#fff','left',0);if(s.live)live(ex(425),ey(1309));}
 /* colour temperature list on the right of the picture, page 66 */
 if(s.ct){const c=s.ct,n=5,t=Math.max(0,Math.min(c.opts.length-n,c.i-2)),x=640,rh=46;g.fillStyle='#0b0d10';g.fillRect(x,16,148,rh*6);g.strokeStyle='#c9ced2';g.lineWidth=2;g.strokeRect(x,16,148,rh*6);
  for(let i=0;i<n;i++){const o=c.opts[t+i];if(!o)continue;if(t+i==c.i){g.fillStyle='#bfe3f4';g.fillRect(x+2,16+i*rh,130,rh)}T(o.replace('K',' K'),x+122,16+i*rh+rh/2,29,t+i==c.i?'#0b0d10':'#fff','right',0)}
  const q=g.createLinearGradient(0,16,0,16+rh*5);q.addColorStop(0,'#e0602a');q.addColorStop(1,'#cfe6f5');g.fillStyle=q;g.fillRect(x+136,18,10,rh*5-4);T('▶'+(c.more?'Fewer':'More'),x+10,16+rh*5.5,27,'#fff','left',0)}
 /* status screens, pages 179 to 181 */
 if(st){g.fillStyle='#000';g.fillRect(0,0,w,h);const x0=112,ww=576,xr=x0+ww-14;g.fillStyle='#17191b';g.fillRect(x0,0,ww,420);T('◀',x0+26,28,26,'#fff','center',0);T('▶',x0+ww-26,28,26,'#fff','center',0);T(st.t,400,28,30,'#fff','center',0);g.fillStyle='#777';g.fillRect(x0+6,56,ww-12,2);
  const rh=51;st.rows.forEach((r,i)=>{const [n,v='',k]=r,y=59+i*rh;if(k!='-'){g.fillStyle='#55595c';g.fillRect(x0+6,y+rh-2,ww-12,1.5)}
   if(k=='bar'){g.fillStyle='#26402a';g.fillRect(x0+90,y+8,390,34);g.fillStyle='#40201e';g.fillRect(x0+370,y+8,110,34);g.fillStyle='#55d43a';g.fillRect(x0+90,y+8,390*v,34);return}
   let q=n,xx=x0+16;if(/^[AB]Format$/.test(n)){xx=chip(n[0],x0+16,y+rh/2,1,28)+2;q=n.slice(1)}T(q,xx,y+rh/2,28,'#fff','left',0);let z=28;g.font='600 28px '+F;if(g.measureText(v).width>330)z=22;T(v,xr,y+rh/2,z,'#ffe99a','right',0)});
  for(let i=0;i<st.n;i++){g.beginPath();g.arc(400+(i-(st.n-1)/2)*18,435,i==st.i?6:4.5,0,7);if(i==st.i){g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}else{g.fillStyle='#c9ced2';g.fill()}}}
 if(m){g.save();g.translate(25,0);g.scale(.9375,.9375); /* the menu alone, 4:3 as in the figures */
  const x0=80,mw=640,rh=61,ry=54,bar=(x,y,W2,H2)=>{const q=g.createLinearGradient(0,y,0,y+H2);q.addColorStop(0,'#e9f6fd');q.addColorStop(1,'#a9d3ea');g.fillStyle=q;g.fillRect(x,y,W2,H2)};
  const dim=m.pop||m.ask;
  T(m.title,400,24,30,dim?'#8b8f94':'#fff','center',0);g.strokeStyle=dim?'#777':'#fff';g.lineWidth=2;g.strokeRect(x0+mw-66,14,40,18);g.fillStyle=g.strokeStyle;for(let i=0;i<3;i++)g.fillRect(x0+mw-61+i*11,18,8,10);
  g.fillStyle=m.edit?'#d63ad0':m.fav?'#33b04a':'#3b4fd0';g.fillRect(x0,46,mw,5);
  if(m.format){chip('A',x0+30,110,1,34);g.strokeStyle='#888';g.strokeRect(x0+30,150,mw-60,50)}
  m.rows.forEach((r,i)=>{const y=ry+i*rh,on=i==m.cur;if(on&&!dim)bar(x0,y,mw-16,rh-4);else if(on){g.fillStyle='#34508f';g.fillRect(x0,y,mw-16,rh-4)}
   const c=on&&!dim?'#0b0d10':r[2]||dim?'#74797f':'#fff',vc=on&&!dim?'#0b0d10':r[2]||dim?'#74797f':'#ffe34a';let n=r[0];g.font='600 31px '+F;let v=r[1]||'';const vw=v?Math.min(300,g.measureText(v).width):0;while(g.measureText(n).width>mw-70-vw)n=n.slice(0,-2);T(n+(n!=r[0]?'…':''),x0+16,y+rh/2-1,31,c,'left',0);let q=v;while(g.measureText(q).width>300)q=q.slice(0,-2);T(q+(q!=v?'…':''),x0+mw-28,y+rh/2-1,31,vc,'right',0)});
  if(m.n>6){g.fillStyle='#2a2e34';g.fillRect(x0+mw-10,ry,6,6*rh);g.fillStyle='#fff';g.fillRect(x0+mw-10,ry+6*rh*m.top/m.n,6,6*rh*6/m.n)}
  g.fillStyle='#16181c';g.fillRect(x0,430,mw,50);{let x=x0+14;for(const [k,t,off] of m.guide||[]){if(k.length>1){g.font='600 21px '+F;const b=g.measureText(k).width+12;g.fillStyle=off?'#666':'#d8dcdf';g.fillRect(x,440,b,28);T(k,x+b/2,455,21,'#111','center',0);x+=b+8}else{T(k,x,455,25,'#fff','left',0);x+=30}T(t,x,455,25,off?'#74797f':'#fff','left',0);g.font='600 25px '+F;x+=g.measureText(t).width+26}}
  if(m.pop){const p=m.pop,n=Math.min(6,p.opts.length),t=Math.max(0,Math.min(p.opts.length-n,p.i-2));g.font='600 31px '+F;const pw=Math.max(84,Math.min(420,Math.max(...p.opts.map(o=>g.measureText(o).width))+36)),px=x0+mw-pw-12,py=ry+Math.max(0,Math.min(6-n,m.cur))*rh;g.fillStyle='#fff';g.fillRect(px-2,py-2,pw+4,n*rh+4);g.fillStyle='#0b0d10';g.fillRect(px,py,pw,n*rh);
   for(let i=0;i<n;i++){const o=p.opts[t+i];if(t+i==p.old){g.fillStyle='#34508f';g.fillRect(px,py+i*rh,pw,rh)}if(t+i==p.i)bar(px,py+i*rh,pw,rh);T(o,px+pw/2,py+i*rh+rh/2,o.length>24?24:31,t+i==p.i?'#0b0d10':'#fff','center',0)}
   if(p.opts.length>6){g.fillStyle='#fff';g.fillRect(px+pw-5,py+n*rh*t/p.opts.length,4,n*rh*6/p.opts.length)}}
  if(m.ask){const a=m.ask,B=a.opts.length,hh=(a.t?70:20)+(a.sub?52:0)+B*60+(m.format?0:20),yy=m.format?230:Math.max(60,(430-hh)/2+24);if(!m.format){g.fillStyle='#05070c';g.fillRect(170,yy,460,hh);g.strokeStyle='#c9ced2';g.lineWidth=2;g.strokeRect(170,yy,460,hh)}let y=yy+16;if(a.t){T(a.t,400,y+22,29,'#fff','center',0);y+=54}if(a.sub){T(a.sub,400,y+18,29,'#ffe34a','center',0);y+=48}
   a.opts.forEach((o,i)=>{const bw=m.format?270:B>2?370:230,yq=y+i*60;if(i==a.i)bar(400-bw/2,yq,bw,50);else{g.fillStyle='#05070c';g.fillRect(400-bw/2,yq,bw,50);g.strokeStyle='#8b9095';g.strokeRect(400-bw/2,yq,bw,50)}T(o,400,yq+26,29,i==a.i?'#0b0d10':'#fff','center',0)})}
  g.restore()}
}
