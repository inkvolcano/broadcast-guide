/* What the LCD monitor and viewfinder show. Shared by the 3D model and the working menu.
   Positions follow the figures in the manual: display screen p. 159 and 160, menu p. 108, 155 and 156, format screens p. 51,
   magnified focus p. 62, white balance p. 71. The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=800,h=480;g.setTransform(W/w,0,0,H/h,0,0);const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
 const T=(t,x,y,z=26,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.6)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 const X=v=>(v-110)*.858,Y=v=>(v-170)*.983;                                /* figure on page 159 to screen */
 g.clearRect(0,0,w,h);
 if(s.off){g.fillStyle='#050606';g.fillRect(0,0,w,h);return}
 const m=s.menu;
 if(!m){
 if(s.bars){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,0,w/7+1,h)})}
 else{g.save();if(s.expand){g.translate(w/2,h/2);g.scale(2.4,2.4);g.translate(-w*.4,-h*.42)}
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle='#8a6f57';g.fillRect(500,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530,205,36,40);g.fillRect(605,205,36,40);
  g.fillStyle='#e6b48e';g.beginPath();g.arc(300,190,48,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(300,345,92,112,0,Math.PI,0);g.fill();g.fillRect(208,343,184,140);
  const e=s.ev||0;if(e){g.fillStyle=e>0?`rgba(255,255,255,${Math.min(.85,e*.17)})`:`rgba(0,0,0,${Math.min(.9,-e*.17)})`;g.fillRect(0,0,w,h)}
  if(s.zebra){g.save();g.beginPath();g.rect(0,120,w,182);g.clip();g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=3;for(let x=-200;x<w;x+=14){g.beginPath();g.moveTo(x,310);g.lineTo(x+190,120);g.stroke()}g.restore()}
  if(s.assist){g.save();g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,w,h);g.restore();g.strokeStyle=s.assist;g.lineWidth=3;g.beginPath();g.arc(300,190,48,0,7);g.stroke();g.strokeRect(500,175,170,135);g.strokeRect(530,205,36,40);g.strokeRect(605,205,36,40)}
  else if(s.mono||s.sat<0){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=s.mono?1:Math.min(1,-s.sat/60);g.fillStyle='#808080';g.fillRect(0,0,w,h);g.restore()}
  g.restore()}
 /* framing marks, from their description on pages 127 and 128. The 800 x 480 screen is taller than 16:9, so the picture is 450 lines high. */
 if(s.marker&&!s.expand){const k=s.marker,ph=450,py=15;g.strokeStyle='#fff';g.lineWidth=2;let aw=w,ah=ph,ay=py;
  if(k.grid){g.beginPath();for(const f of [1/3,2/3]){g.moveTo(w*f,py);g.lineTo(w*f,py+ph);g.moveTo(0,py+ph*f);g.lineTo(w,py+ph*f)}g.stroke()}
  else{const q=/([\d.]+):([\d.]+)/.exec(k.ar),r=q[1]/q[2];if(r>w/ph){ah=w/r;ay=/Top/.test(k.ar)?py:py+(ph-ah)/2}else aw=ph*r;
   if(!/^16:9/.test(k.ar)){if(/Half/.test(k.am)){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,py,w,ay-py);g.fillRect(0,ay+ah,w,py+ph-ay-ah);g.fillRect(0,ay,(w-aw)/2,ah);g.fillRect(w-(w-aw)/2,ay,(w-aw)/2,ah)}if(/Line/.test(k.am))g.strokeRect(400-aw/2,ay,aw,ah)}
   if(k.safe){const f=k.safe/100;g.strokeRect(400-aw*f/2,ay+ah*(1-f)/2,aw*f,ah*f)}}
  if(k.centre){const cy=ay+ah/2;g.beginPath();g.moveTo(385,cy);g.lineTo(415,cy);g.moveTo(400,cy-15);g.lineTo(400,cy+15);g.stroke()}}
 }else{g.fillStyle='#000';g.fillRect(0,0,w,h)}
 const chip=(t,x,y,on=1,z=24)=>{g.font='600 '+(z-3)+'px '+F;const b=Math.max(20,g.measureText(t).width+8);if(on){g.fillStyle='#fff';g.fillRect(x,y-z/2,b,z);T(t,x+b/2,y+1,z-3,'#111','center',0)}else{g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x+1,y-z/2+1,b-2,z-2);T(t,x+b/2,y+1,z-4,'#fff','center')}return x+b+2};
 const autoTxt=(a,t,x,y)=>T(t,a?chip(a,x,y,a=='A'):x+22,y+1,26);
 if(!m&&(s.info!==false||s.brief)){
  g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(X(128),Y(176),X(172)-X(128),24);g.fillStyle='#fff';g.fillRect(X(121),Y(182),5,12);for(let i=0;i<3;i++)g.fillRect(X(132)+i*11,Y(180),8,17);
  T(s.battery??'282min',X(180),Y(190));chip('A',X(120),Y(222));T('100min',X(150),Y(222));chip('B',X(120),Y(253),0);T('50min',X(163),Y(253));
  const [a,b]=(s.fmt??'1080/30p').split('\n').reverse();if(b)T(b,X(362),Y(189));T(a,X(337),Y(223));
  T(s.rec?'●REC':'STBY',X(541),Y(188),26,s.rec?'#ff5a5a':'#fff');
  if(s.live){T('LIVE',X(864),Y(226),25,'#fff','center');g.fillStyle='#fff';g.fillRect(X(834),Y(211),X(894)-X(834),2);g.fillRect(X(834),Y(238),X(894)-X(834),2)}
  chip(s.ub?'UB':'TC',X(826),Y(190));T(s.tc||'00:00:00.00',X(1034),Y(190),26,'#fff','right');
  {const [k,d]=(s.focus??'AF 5.6ft').split(' ');T(d||'',X(1032),Y(293),26,'#fff','right');chip(k,X(918),Y(292));if(s.focusLock)chip('L',X(890),Y(292),0)}
  T('12:34:56',X(1032),Y(327),26,'#fff','right');
  if(s.assist)T('FA',X(945),Y(361),25);
  if(s.zebra){g.save();g.beginPath();g.rect(X(990),Y(346),34,24);g.clip();g.fillStyle='#fff';g.fillRect(X(990),Y(346),34,24);g.strokeStyle='#111';g.lineWidth=4;for(let i=-20;i<40;i+=9){g.beginPath();g.moveTo(X(990)+i,Y(346)+24);g.lineTo(X(990)+i+16,Y(346));g.stroke()}g.restore()}
  if(s.lock){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(X(158),Y(356),7,Math.PI,0);g.stroke();g.fillStyle='#fff';g.fillRect(X(158)-10,Y(356),20,15)}
  if(s.cs!==false)T(s.cs||'ITU709',X(118),Y(576));
  if(s.toe)T(s.toe,X(118),Y(540));
  [604,643].forEach((y,c)=>{chip('A',X(120),Y(y),1,20);T('CH'+(c+1),X(145),Y(y),16);for(let n=0;n<24;n++){g.fillStyle=n<(c?15:13)?(n<9?'#fff':'#ffe34a'):'rgba(255,255,255,.3)';g.fillRect(X(182)+n*6.6,Y(y)-3,5,6)}T('+',X(364),Y(y),17,'#ff5a5a','center')});
  [['-∞',184],['40',202],['30',222],['20',255],['10',300],['0',354]].forEach(([t,x])=>T(t,X(x),Y(624),14,'#fff','center'));
  T(s.nd??'ND1/64',X(409),Y(604));T(s.ae??'AE±0',X(551),Y(604));
  if(s.ois){const x=X(655),y=Y(604);g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x-6,y-9,12,18);for(const d of [-1,1]){g.beginPath();g.arc(x+d*3,y,13,d>0?-.7:Math.PI-.7,d>0?.7:Math.PI+.7);g.stroke()}}
  autoTxt(s.irisA,s.iris??'F2.8',X(409),Y(640));autoTxt(s.shutA,s.shut??'1/60',X(531),Y(640));autoTxt(s.gainA,s.gain??'0dB',X(670),Y(640));
  const wx=X(845);if(s.awb){T(s.awb,wx,Y(640));if(!s.blink){const x=wx+36,y=Y(640);g.fillStyle='#fff';g.beginPath();g.arc(x,y-4,7,0,7);g.fill();for(const d of [-1,1]){g.beginPath();g.moveTo(x,y+3);g.lineTo(x+d*15,y+10);g.lineTo(x+d*15,y);g.fill()}}}
  else if(s.wbA)T('FAW',chip(s.wbA,wx,Y(640),s.wbA=='A'),Y(640)+1);else{const [k,v='']=(s.wb||'P 3200K').split(' ');T(k,wx,Y(640));T(v,X(888),Y(640))}
  if(s.awb){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(w*.21,h*.25,w*.57,h*.45)}
  if(s.expand){g.fillStyle='#8b8f92';g.fillRect(X(800),Y(505),X(1040)-X(800),110);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X(885),Y(535),62,40)}}
 if(m){ /* the menu alone, 4:3 as in the figures */
  const x0=80,mw=640,rh=61,ry=54,bar=(x,y,W2,H2)=>{const q=g.createLinearGradient(0,y,0,y+H2);q.addColorStop(0,'#e9f6fd');q.addColorStop(1,'#a9d3ea');g.fillStyle=q;g.fillRect(x,y,W2,H2)};
  const dim=m.pop||m.ask;
  T(m.title,w/2,24,30,dim?'#8b8f94':'#fff','center',0);g.strokeStyle=dim?'#777':'#fff';g.lineWidth=2;g.strokeRect(x0+mw-66,14,40,18);g.fillStyle=g.strokeStyle;for(let i=0;i<3;i++)g.fillRect(x0+mw-61+i*11,18,8,10);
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
 }
}
