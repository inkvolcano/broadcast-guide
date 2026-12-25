/* What the LCD monitor and viewfinder show on the GY-DV300. Shared by the 3D model and the working menu.
   Positions are measured in the figures of JVC's instructions LWT0017-001C: status screens pages 23 to 30, white balance page 67,
   gain page 73, menus pages 86 and 87. The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=640,h=480,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';g.setTransform(W/w,0,0,H/h,0,0);
 const T=(t,x,y,z=28,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=5;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.65)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 /* spaced characters, as in the figures */
 const G=(t,x,y,p=22,z=28,c)=>[...String(t)].forEach((q,i)=>{if(q!=' ')T(q,x+(i+.5)*p,y,z,c,'center')}),GR=(t,y,p=24,z,c)=>G(t,638-t.length*p,y,p,z,c),GC=(t,y,p=20.5,z=28)=>G(t,320-t.length*p/2,y,p,z);
 const chip=(t,x,y,b=34,z=32,c='#fff',f='#101213')=>{g.fillStyle=f;g.fillRect(x,y-z/2,b,z);T(t,x+b/2,y+1,z*.8,c,'center',0)},frame=(t,x,y,b=48,z=32)=>{g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x,y-z/2,b,z);g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x,y-z/2,b,z);T(t,x+b/2,y+1,24,'#fff','center')};
 g.clearRect(0,0,w,h);
 if(s.off||s.dark&&!s.evf){g.fillStyle='#050606';g.fillRect(0,0,w,h);return}
 const m=s.menu;
 if(m){g.fillStyle='#0a0c0e';g.fillRect(0,0,w,h);menu();return}
 picture();if(!s.plain)status();
 function picture(){g.fillStyle='#000';g.fillRect(0,0,w,h);if(s.black)return;g.save();
  if(s.bars)bars();else{const z=1+((s.zoom||1)-1)*.17;g.translate(320,250);g.scale(z,z);g.translate(-320,-250);scene()}g.restore();
  if(!s.bars){if(s.ev){g.fillStyle=s.ev>0?`rgba(255,255,255,${Math.min(.85,s.ev*.17)})`:`rgba(0,0,0,${Math.min(.92,-s.ev*.17)})`;g.fillRect(0,0,w,h)}if(s.zebra)zeb()}
  if(s.wide){g.fillStyle='#000';g.fillRect(0,0,w,60);g.fillRect(0,420,w,60)}
  if(s.centre){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(298,240);g.lineTo(342,240);g.moveTo(320,218);g.lineTo(320,262);g.stroke()}}
 /* pattern of page 61: seven bars, a narrow strip, and white and black below */
 function bars(){const b=w/7;['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*b,0,b+1,322)});['#0000c0','#111','#c000c0','#111','#00c0c0','#111','#c0c0c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*b,322,b+1,40)});
  g.fillStyle='#111';g.fillRect(0,362,w,118);g.fillStyle='#fff';g.fillRect(b*1.25,362,b*1.25,118)}
 function scene(){const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle='#8a6f57';g.fillRect(426,181,181,150);g.fillStyle='#b5483c';g.beginPath();g.moveTo(405,187);g.lineTo(517,101);g.lineTo(629,187);g.fill();g.fillStyle='#e9e2c8';g.fillRect(458,219,38,43);g.fillRect(538,219,38,43);
  g.fillStyle='#e6b48e';g.beginPath();g.arc(213,203,51,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(213,368,98,120,0,Math.PI,0);g.fill();g.fillRect(115,366,196,120)}
 function zeb(){g.save();g.beginPath();g.rect(0,150,w,152);g.clip();g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=3;for(let x=-200;x<w;x+=14){g.beginPath();g.moveTo(x,330);g.lineTo(x+200,130);g.stroke()}g.restore()}
 function level(x,y,b,f,a){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x,y-11,b,22);g.fillStyle='#fff';if(a)g.fillRect(x,y-11,b*f,22);else g.fillRect(x+f*(b-5),y-11,5,22);g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x,y-11,b,22)}
 function battery(n,y){if(!n)return;const x=567;g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=6;const p=()=>{g.beginPath();g.moveTo(x+12,y-15);g.lineTo(x+62,y-15);g.lineTo(x+62,y+15);g.lineTo(x+12,y+15);g.lineTo(x+12,y+8);g.lineTo(x+3,y+8);g.lineTo(x+3,y-8);g.lineTo(x+12,y-8);g.closePath()};p();g.stroke();g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke();g.fillStyle='#fff';for(let i=0;i<n;i++)g.fillRect(x+47-i*14,y-9,10,18)}
 function hand(x,y){g.save();g.translate(x,y);g.strokeStyle='rgba(0,0,0,.6)';for(const [lw,c] of [[7,'rgba(0,0,0,.6)'],[3,'#fff']]){g.lineWidth=lw;g.strokeStyle=c;g.beginPath();g.moveTo(-8,-13);g.lineTo(-20,-13);g.lineTo(-20,14);g.lineTo(-10,14);g.moveTo(-6,16);g.lineTo(-6,-15);g.lineTo(0,-15);g.lineTo(6,6);g.moveTo(1,-10);g.lineTo(9,-14);g.lineTo(13,8);g.quadraticCurveTo(11,17,4,17);g.moveTo(17,15);g.quadraticCurveTo(22,14,23,7);g.stroke()}g.restore()}
 function status(){
  if(s.vtr)T('VOL.',8,24,18),level(44,24,72,s.vol/10,1);
  else if(s.zooming){T('W',10,24,28);level(39,24,86,(s.zoom-1)/13);T('T',133,24,28);G('x'+s.zoom,58,66,22)}
  if(s.tc){chip('TC',636-s.tc.length*24-36,24,33,32,'#fff','#4d5254');GR(s.tc,24)}
  const y2=66;if(s.remain){if(s.sp)T(s.sp,531,y2,24,'#fff','right');G(s.remain,548,y2,22);T('min',636,y2+3,20,'#fff','right')}else if(s.sp)T(s.sp,632,y2,24,'#fff','right');
  battery(s.batt,99);if(s.ois)hand(600,178);
  [[s.mf,223],[s.sh,259],[s.gn,300],[s.wb,343]].forEach(([t,y])=>t&&GR(t,y,t.length>3?17:20));
  if(s.am)chip(s.am,591,379,36,34);if(s.nd)T('ND',12,378,26);
  if(s.iris||s.comp){const f=s.iris||'',x=f=='CLOSE'?f.length*18:f?16+(f.length-1)*16:0;if(f)f=='CLOSE'?G(f,8,417,18,26):(T('F',10,417,27),G(f.slice(1),28,417,16,27));if(s.comp)chip(s.comp,x+14,417,38,34)}
  if(s.mode)G(s.mode,10,457,s.mode.length>5?17:22,28,s.mode=='REC'?'#ff6a6a':'#fff');
  const mx=s.mode&&s.mode.length>5?122:108;if(s.fade)frame('BK',mx,457);if(s.dv)frame('DV',mx,457);if(s.khz)T(s.khz,182,458,21);
  if(s.meter)for(let c=0;c<2;c++){const q=449+c*17;T('CH '+(c+1),253,q,13);g.fillStyle='#fff';for(let n=0;n<4;n++)g.fillRect(292+n*14,q-6,12,12);for(let n=0;n<4;n++)g.fillRect(349+n*12,q-1.5,9,3);g.fillRect(396,q-1.5,11,3);g.fillRect(400,q-6,3,12)}
  if(s.date)GR(s.date,414);if(s.time){const t=s.time.replace(/^[AP]M/,'');GR(t,457);if(t!=s.time)T(s.time.slice(0,2),634-t.length*24,457,24,'#fff','right')}
  if(s.event)GC(s.event,257,Math.min(22,500/s.event.length));
  if(s.awb){GC(s.awb[0],196);GC(s.awb[1],262)}}
 function menu(){const X=92,P=20.5,Y=k=>66+33.2*k;GC('--- '+m.title+' ---',Y(0));
  m.rows.forEach(r=>{const y=Y(r.y);if(r.cur){g.strokeStyle='#fff';g.fillStyle='#fff';g.beginPath();g.moveTo(X-20,y-10);g.lineTo(X-3,y);g.lineTo(X-20,y+10);g.closePath();g.fill()}
   if(r.t)G(r.t,X,y,P,27);if(r.v!=null){const x=X+(r.x||16.1)*P;if(r.dig){let q=0;r.dig.forEach((v,j)=>{if(!(s.bl&&j==r.i))G(v,x+q*P,y,P,27);q+=v.length;const c=r.sep[j]||'';G(c,x+q*P,y,P,27);q+=c.length})}else if(!(r.ed&&s.bl))G(r.v,x,y,Math.min(P,(636-x)/String(r.v).length),27)}})}
}
