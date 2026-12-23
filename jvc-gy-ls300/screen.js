/* What the LCD monitor and viewfinder show. Shared by the 3D model and the working menu.
   Positions follow the figures in the manual: display screens p. 129, menu p. 93, 125 and 126, format screens p. 41,
   colour temperature list p. 62, white balance p. 63, time code p. 70, markers p. 138, status screens p. 35 and 137.
   The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=800,h=450;g.setTransform(W/w,0,0,H/h,0,0);const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
 const T=(t,x,y,z=26,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.6)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 const X=v=>(v-157)*1.0127,Y=v=>(v-272)*1.0045;                               /* figure on page 129 to screen */
 g.clearRect(0,0,w,h);
 if(s.off){g.fillStyle='#050606';g.fillRect(0,0,w,h);return}
 const m=s.menu,st0=s.status;
 if(!m&&!st0){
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
 /* framing marks, as in the figures on page 138 */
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
 /* a value on the right with the white A (automatic) or L (locked) in front of it, page 131 */
 const aut=(k,t,y)=>{T(t||'',X(937),y,26,'#fff','right');if(k){g.font='600 26px '+F;chip(k,X(937)-g.measureText(t||'').width-27,y,1,22)}};
 const st=s.status;
 /* d: 0, 1 or 2, the three screens that DISPLAY steps through */
 if(!m&&!st&&!s.ct){const d=s.disp,all=d>0,most=d==2;
  if(most&&s.battery!=null){g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(X(173),Y(281),X(217)-X(173),24);g.fillStyle='#fff';g.fillRect(X(168),Y(287),5,12);for(let i=0;i<3;i++)g.fillRect(X(178)+i*13,Y(284),10,18);T(s.battery,X(222),Y(294))}
  if(most&&s.media){for(const [k,t,y] of [['A','100min',325],['B','50min',357]]){chip(k,X(170),Y(y),s.slot==k,24);T(t,X(282),Y(y),26,'#fff','right')}if(s.slotMode)T(s.slotMode,X(418),Y(296),25,s.backup&&s.slotMode=='BACKUP'?'#ff5a5a':'#fff')}
  if(all)T(s.review?'REVIEW':s.rec?'●REC'+(s.mode||''):'STBY'+(s.mode||''),X(511),Y(296),26,s.rec?'#ff5a5a':'#fff');
  if(s.oplock){g.fillStyle='#fff';g.fillRect(X(400),Y(285),18,14);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(X(400)+9,Y(284),6,Math.PI,0);g.stroke()}
  if(all&&s.trig)T(s.trig+' ➡',X(632),Y(329),25,'#fff','center');
  if(s.expand)T('EXPANDED',X(450),Y(329),25,'#ffe34a');
  if(s.live){T('LIVE',X(632),Y(296),25,'#ff5a5a','center');g.fillStyle='#ff5a5a';g.fillRect(X(604),Y(281),X(661)-X(604),2);g.fillRect(X(604),Y(307),X(661)-X(604),2)}
  if(all&&s.tc){chip(s.ub?'UB':'TC',X(739),Y(295),1,26);T(s.tc,X(939),Y(295),26,'#fff','right')}
  if(s.zoom){if(s.zoom.n!=null)T('Z'+s.zoom.n,X(937),Y(357),26,'#fff','right');else{const x0=X(836),x1=X(917);T('W',X(820),Y(358),19);T('T',X(922),Y(358),19);g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x0,Y(346),x1-x0,22);g.fillStyle='#fff';g.fillRect(x0+(x1-x0-9)*s.zoom.v,Y(346),9,22)}}
  if(all&&s.date){T(s.date[0],X(938),Y(388),26,'#fff','right');T(s.date[1],X(938),Y(419),26,'#fff','right')}
  if(most&&s.fmt){T(s.fmt[0],X(169),Y(480));T(s.fmt[1],X(169),Y(514))}
  if(all){let x=X(938);if(s.zebra){zebra(X(906),Y(504));x=X(898)}if(s.assist)T(s.accu?'ACCU-FOCUS':'FOCUS',x,Y(513),24,'#fff','right')}
  if(all){if(s.mf)chip('MF',X(818),Y(545),1,28);T(s.focus||'',X(937),Y(545),26,'#fff','right');T(s.nd||'',X(937),Y(576),26,'#fff','right');aut(s.gA,s.gain,Y(639));aut(s.iA,s.iris,Y(670))}
  if(all||s.sel=='AE'){if(s.ae&&s.sel=='AE'){g.fillStyle='#fff';g.fillRect(X(870),Y(594),X(940)-X(870),28);T(s.ae,X(937),Y(609),26,'#111','right',0)}else T(s.ae||'',X(937),Y(609),26,'#fff','right')}
  if(all||s.sel=='SH'){if(s.shut&&s.sel=='SH'){g.font='600 26px '+F;const b=g.measureText(s.shut).width+8;g.fillStyle='#fff';g.fillRect(X(940)-b,Y(686),b,28);T(s.shut,X(937),Y(701),26,'#111','right',0)}else aut(s.sA,s.shut,Y(701))}
  const pers=(x,y)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y-5,6,0,7);g.fill();for(const e of [-1,1]){g.beginPath();g.moveTo(x,y+2);g.lineTo(x+e*13,y+9);g.lineTo(x+e*13,y-1);g.fill()}};
  if(s.awb){T(s.awb+'<',X(690),Y(701));if(!s.blink)pers(X(733),Y(701));T('>',X(752),Y(701));g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(w*.3,h*.3,w*.4,h*.4)}
  else if(all&&s.wb){T(s.wb,X(812),Y(701),26,'#fff','right');if(s.wA){g.font='600 26px '+F;chip(s.wA,X(812)-g.measureText(s.wb).width-28,Y(701),1,22)}}
  if(all&&s.ois){const x=X(475),y=Y(695);g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.roundRect(x-8,y-4,16,15,5);for(let i=0;i<4;i++){g.moveTo(x-6+i*4,y-3);g.lineTo(x-6+i*4,y-12+Math.abs(i-1.5))}g.stroke();for(const e of [-1,1])for(const r of s.ois>1?[15,20]:[15]){g.beginPath();g.arc(x,y,r,e>0?-.6:Math.PI-.6,e>0?.6:Math.PI+.6);g.stroke()}}
  if(all&&s.meter){[664,705].forEach((y,c)=>{T('CH'+(c+1),X(188),Y(y),16);g.fillStyle='#fff';g.fillRect(X(226),Y(y)-8,6,15);for(let n=0;n<24;n++){g.fillStyle=n<(c?15:13)?(n<9?'#fff':'#ffe34a'):'rgba(255,255,255,.3)';g.fillRect(X(233)+n*7.2,Y(y)-3,5.4,6)}T('+',X(406),Y(y),17,'#ff5a5a','center')});
   [['-∞',224],['40',245],['30',267],['20',300],['10',345],['0',397]].forEach(([t,x])=>T(t,X(x),Y(684),16,'#fff','center'))}
  if(s.vol!=null){const x=X(551),y=Y(608);g.fillStyle='#fff';g.beginPath();g.moveTo(X(492),y-5);g.lineTo(X(500),y-5);g.lineTo(X(513),y-13);g.lineTo(X(513),y+13);g.lineTo(X(500),y+5);g.lineTo(X(492),y+5);g.fill();g.strokeStyle='#fff';g.lineWidth=3;for(const r of [8,15]){g.beginPath();g.arc(X(515),y,r,-.8,.8);g.stroke()}g.strokeRect(x,y-13,90,26);g.fillRect(x+3,y-10,84*s.vol/15,20);T(String(s.vol),X(668),y,28,'#fff','center')}
  if(s.expand&&all){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(16,h-150,120,68);g.strokeRect(58,h-130,40,24)}
  if(s.tcp){const t=s.tcp;g.fillStyle='rgba(20,22,26,.92)';g.fillRect(250,150,300,130);g.strokeStyle='#c9ced2';g.strokeRect(250,150,300,130);T('TC Preset',400,178,27,'#fff','center',0);t.v.forEach((n,i)=>{const x=292+i*72;if(i==t.i){g.fillStyle='#bfe3f4';g.fillRect(x-28,212,56,46)}T(String(n).padStart(2,'0'),x,236,36,i==t.i?'#111':'#fff','center',0);if(i<3)T(i==2&&t.drop?'.':':',x+36,234,36,'#fff','center',0)})}
 }
 /* colour temperature list on the right of the picture, page 62 */
 if(s.ct){const c=s.ct,n=5,t=Math.max(0,Math.min(c.opts.length-n,c.i-2)),x=640,rh=46;g.fillStyle='#0b0d10';g.fillRect(x,16,148,rh*6);g.strokeStyle='#c9ced2';g.lineWidth=2;g.strokeRect(x,16,148,rh*6);
  for(let i=0;i<n;i++){const o=c.opts[t+i];if(!o)continue;if(t+i==c.i){g.fillStyle='#bfe3f4';g.fillRect(x+2,16+i*rh,130,rh)}T(o.replace('K',' K'),x+122,16+i*rh+rh/2,29,t+i==c.i?'#0b0d10':'#fff','right',0)}
  const q=g.createLinearGradient(0,16,0,16+rh*5);q.addColorStop(0,'#e0602a');q.addColorStop(1,'#cfe6f5');g.fillStyle=q;g.fillRect(x+136,18,10,rh*5-4);T('▶'+(c.more?'Fewer':'More'),x+10,16+rh*5.5,27,'#fff','left',0)}
 /* status screens, page 137 */
 if(st){g.fillStyle='#000';g.fillRect(0,0,w,h);T('◀',60,34,28,'#fff','center',0);T('▶',740,34,28,'#fff','center',0);T(st.t,400,34,31,'#fff','center',0);g.fillStyle='#777';g.fillRect(40,62,720,2);
  const rh=54;st.rows.forEach(([n,v],i)=>{const y=66+i*rh;g.fillStyle='#2b2f35';g.fillRect(40,y+rh-2,720,2);T(n,54,y+rh/2,30,'#fff','left',0);let z=30;g.font='600 30px '+F;if(g.measureText(v).width>420)z=24;T(v,742,y+rh/2,z,'#ffe34a','right',0)})}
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
