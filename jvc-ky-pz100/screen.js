/* Picture of the JVC KY-PZ100 with its information display (manual page 69) and its menu (page 52). The scene itself is a plain drawing. */
function drawScreen(g,s){const w=800,h=450,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';g.clearRect(0,0,w,h);
 const T=(t,x,y,z=23,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.6)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 if(s.off||s.menu){g.fillStyle='#050606';g.fillRect(0,0,w,h);if(s.off)return}
 if(!s.menu){
  if(s.bars)['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,0,w/7+1,h)});
  else{g.save();if(s.flip){g.translate(w,h);g.scale(-1,-1)}g.fillStyle='#7fb3c9';g.fillRect(0,0,w,h);const z=1+s.zoom/30;g.translate(w/2,h/2);g.scale(z,z);g.translate(-w/2-s.pan*9,-h/2+s.tilt*7);
   const q=g.createLinearGradient(0,-60,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(-2200,-900,5200,2000);
   g.fillStyle='#8a6f57';g.fillRect(500,160,170,130);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480,165);g.lineTo(585,85);g.lineTo(690,165);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530,190,36,40);g.fillRect(605,190,36,40);
   g.fillStyle='#e6b48e';g.beginPath();g.arc(300,180,48,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(300,335,92,112,0,Math.PI,0);g.fill();g.fillRect(208,333,184,140);g.restore();
   if(s.sat<0||s.mono){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=s.mono?1:-s.sat/6;g.fillStyle='#808080';g.fillRect(0,0,w,h);g.restore()}
   const e=s.ev;if(e){g.fillStyle=e>0?`rgba(255,255,255,${Math.min(.88,e*.17)})`:`rgba(0,0,0,${Math.min(.94,-e*.17)})`;g.fillRect(0,0,w,h)}}
  if(s.info){const X=v=>v*w,Y=v=>v*h,R=X(.988);
   g.fillStyle='#fff';g.beginPath();g.moveTo(14,14);g.lineTo(27,14);g.lineTo(33,20);g.lineTo(33,37);g.lineTo(14,37);g.fill();T('SD',23.5,28,11,'#111','center',0);T('100min',39,Y(.058));
   if(s.loop){g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.ellipse(X(.425),Y(.055),12,7,0,.5,Math.PI);g.stroke();g.beginPath();g.ellipse(X(.425),Y(.055),12,7,0,Math.PI+.5,Math.PI*2);g.stroke()}
   T(s.rec?'●REC':'STBY',X(.449),Y(.058),23,s.rec?'#ff5a5a':'#fff');if(s.live){T('LIVE',X(.6),Y(.058),23,'#fff','center');g.fillStyle='#fff';g.fillRect(X(.565),12,X(.07),2);g.fillRect(X(.565),38,X(.07),2)}
   const tc=s.tc,cw=g.measureText(tc).width;T(tc,R,Y(.058),23,'#fff','right');g.font='600 23px '+F;const k=R-g.measureText(tc).width-32;g.fillStyle='#fff';g.fillRect(k,15,27,22);T(s.ub?'UB':'TC',k+13.5,27,18,'#111','center',0);
   if(s.zbar=='Number')T('Z'+String(s.zoom).padStart(2,'0'),R,Y(.187),23,'#fff','right');else{T('W',X(.845),Y(.187),19);T('T',R,Y(.187),19,'#fff','right');const a=X(.866),b=X(.966);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(a,Y(.187)-9,b-a,18);g.fillStyle='#fff';g.fillRect(a+(b-a-9)*s.zoom/99,Y(.187)-9,9,18)}
   T(s.date,R,Y(.256),23,'#fff','right');T(s.time,R,Y(.327),23,'#fff','right');
   if(s.ois){const x=R-18,y=Y(.535);g.strokeStyle='#fff';g.lineWidth=2.5;for(const d of [-1,1]){g.beginPath();g.arc(x+d*3,y,13,d>0?-.7:Math.PI-.7,d>0?.7:Math.PI+.7);g.stroke()}g.fillStyle='#fff';g.fillRect(x-6,y-3,12,11);for(let i=0;i<4;i++)g.fillRect(x-6+i*3.3,y-10,2.2,9)}
   {const t=s.mf==null?'':String(s.mf);T(t,R,Y(.603),23,'#fff','right');const x=t?X(.876):R-34;g.fillStyle='#fff';g.fillRect(x,Y(.603)-12,34,23);T(t?'MF':'AF',x+17,Y(.603),19,'#111','center',0)}
   const A=(on,t,y)=>{T(t,R,Y(y),23,'#fff','right');if(on){g.font='600 23px '+F;const x=R-g.measureText(t).width-(t?30:22);g.fillStyle='#fff';g.fillRect(x,Y(y)-12,22,22);T('A',x+11,Y(y),19,'#111','center',0)}};
   if(s.ae)A(0,s.ae,.672);A(s.gA,s.gain,.746);A(s.iA,s.iris,.816);A(0,s.shut,.885);T('<'+s.wb+'>',R,Y(.954),23,'#fff','right');
   if(s.audio){[.876,.957].forEach((y,c)=>{T('CH'+(c+1),X(.034),Y(y),14);for(let n=0;n<24;n++){g.fillStyle=n<9?'#fff':'#ffe34a';g.globalAlpha=n<9?1:.35;g.fillRect(X(.085)+n*7.3,Y(y)-3,5,6);g.globalAlpha=1}T('+',X(.313),Y(y),15,'#ff5a5a','center')});[['-∞',.082],['40',.107],['30',.136],['20',.18],['10',.236],['0',.304]].forEach(([t,x])=>T(t,X(x),Y(.917),13,'#fff','center'))}}
  return}
 /* menu: 480 x 365 in the figure */
 const m=s.menu,x0=104,mw=592,rh=53,ry=57,dim=!!m.pop||!!m.ask,B=(x,y,W,H)=>{const q=g.createLinearGradient(0,y,0,y+H);q.addColorStop(0,'#e6f5fd');q.addColorStop(1,'#a5d2ec');g.fillStyle=q;g.fillRect(x,y,W,H)};
 {let q=g.createLinearGradient(0,0,0,50);q.addColorStop(0,'#2b2d31');q.addColorStop(1,'#101114');g.fillStyle=q;g.fillRect(x0,4,mw,50);g.fillStyle=dim?'#55595e':'#3a3fb8';g.fillRect(x0,48,mw,5);T(m.title,x0+mw/2,26,29,dim?'#9a9ea3':'#fff','center',0)}
 for(let i=0;i<6;i++){g.fillStyle=i%2?'#141518':'#1d1f23';g.fillRect(x0,ry+i*rh,mw-14,rh)}
 m.rows.forEach((r,i)=>{const y=ry+i*rh,on=i==m.cur;if(on&&!dim)B(x0,y,mw-14,rh);else if(on){g.fillStyle='#35489a';g.fillRect(x0,y,mw-14,rh)}const c=on&&!dim?'#0b0d10':r[2]||dim?'#74797f':'#fff',v=r[2]&&r[1]?'- - -':r[1]||'';
  T(v,x0+mw-26,y+rh/2,28,on&&!dim?'#0b0d10':r[2]||dim?'#74797f':'#f1eaa0','right',0);g.font='600 28px '+F;const vw=v?g.measureText(v).width:0;let n=r[0];while(g.measureText(n).width>mw-60-vw)n=n.slice(0,-2);T(n==r[0]?n:n+'…',x0+14,y+rh/2,28,c,'left',0)});
 if(m.n>6){g.fillStyle='#fff';g.fillRect(x0+mw-9,ry+6*rh*m.top/m.n,6,6*rh*6/m.n)}
 {const q=g.createLinearGradient(0,378,0,424);q.addColorStop(0,'#3a3d43');q.addColorStop(1,'#707377');g.fillStyle=q;g.fillRect(x0,380,mw,46);g.fillStyle='#fff';g.fillRect(x0+14,390,66,26);T('MENU',x0+47,404,21,'#222','center',0);T(dim?'Cancel':'Back',x0+88,404,26,'#fff','left',0);if(dim)T('●Set',x0+mw-16,404,26,'#fff','right',0)}
 if(m.pop){const p=m.pop,n=Math.min(6,p.opts.length),t=Math.max(0,Math.min(p.opts.length-n,p.i-2));g.font='600 28px '+F;const pw=Math.max(84,Math.max(...p.opts.map(o=>g.measureText(o).width))+34),px=x0+mw-pw-8,py=ry+Math.max(0,Math.min(6-n,m.cur))*rh;g.fillStyle='#c9ced2';g.fillRect(px-3,py-3,pw+6,n*rh+6);g.fillStyle='#0b0d10';g.fillRect(px,py,pw,n*rh);
  for(let i=0;i<n;i++){const o=p.opts[t+i];if(t+i==p.old){g.fillStyle='#35489a';g.fillRect(px,py+i*rh,pw,rh)}if(t+i==p.i)B(px,py+i*rh,pw,rh);T(o,px+14,py+i*rh+rh/2,28,t+i==p.i?'#0b0d10':'#fff','left',0)}
  if(p.opts.length>6){g.fillStyle='#fff';g.fillRect(px+pw-5,py+n*rh*t/p.opts.length,4,n*rh*6/p.opts.length)}}
}
