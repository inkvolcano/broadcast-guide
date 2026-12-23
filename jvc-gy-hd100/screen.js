/* What the LCD monitor and viewfinder show on the GY-HD110/HD111 and GY-HD100/HD101. Shared by the 3D model and the working menu.
   Positions follow the figures in the GY-HD110/111 instructions: status screens pages 19, 20, 22, 24 and 25, large readings page 26, white balance page 45,
   safety zones page 27, format pages 46 and 64, menus page 61, files pages 83 to 85, skin colour page 86.
   The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=640,h=480,P=22.4,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',Y=k=>27+38.45*k;g.setTransform(W/w,0,0,H/h,0,0);
 const T=(t,x,y,z=30,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=5;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.65)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 /* spaced characters, as in the figures */
 const G=(t,x,k,c,z)=>[...String(t)].forEach((q,i)=>{if(q!=' ')T(q,x+(i+.5)*(P-0),Y(k),z||30,c,'center')}),GC=(t,k,c)=>G(t,320-t.length*P/2,k,c),GR=(t,k,c)=>G(t,634-t.length*P,k,c);
 const chip=(t,x,y,b=26,z=28)=>{g.fillStyle='#fff';g.fillRect(x,y-z/2,b,z);T(t,x+b/2,y+1,t.length>1?z*.62:z*.9,'#111','center',0)};
 g.clearRect(0,0,w,h);
 if(s.off||s.dark){g.fillStyle='#050606';g.fillRect(0,0,w,h);if(s.off)G('POFF',14,11,'#8b9095');return}
 if(s.msgs){g.fillStyle='#0a0c0e';g.fillRect(0,0,w,h);if(s.mtitle)GC('--- '+s.mtitle+' ---',0);s.msgs.forEach(([t,k])=>GC(t,k));return}
 const m=s.menu;
 if(s.big&&!m){enlarged();return}
 if(m&&!m.box){g.fillStyle='#0a0c0e';g.fillRect(0,0,w,h)}else picture();
 if(m)menu();else if(!s.plain)status();
 function picture(){
  g.fillStyle='#000';g.fillRect(0,0,w,h);if(s.black)return;
  g.save();const hd=s.hdv||s.wide;if(s.hdv){g.beginPath();g.rect(0,60,w,360);g.clip();g.translate(-0,60);g.scale(.8,.8)}else if(s.wide)g.scale(.8,480/450);else{g.translate(-107,0);g.scale(480/450,480/450)}
  scene(800,450,s);g.restore();zone()}
 function scene(w,h,s){
  if(s.bars){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,0,w/7+1,h)});if(s.zebra)zeb(w,h);return}
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle='#8a6f57';g.fillRect(500,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530,205,36,40);g.fillRect(605,205,36,40);
  const cx=m&&m.box?400:300;g.fillStyle='#e6b48e';g.beginPath();g.arc(cx,190,48,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(cx,345,92,112,0,Math.PI,0);g.fill();g.fillRect(cx-92,343,184,110);
  const e=s.ev||0;if(e){g.fillStyle=e>0?`rgba(255,255,255,${Math.min(.85,e*.17)})`:`rgba(0,0,0,${Math.min(.9,-e*.17)})`;g.fillRect(0,0,w,h)}
  if(s.zebra)zeb(w,h);
  const grey=a=>{g.save();g.globalCompositeOperation='saturation';g.globalAlpha=a;g.fillStyle='#808080';g.fillRect(0,0,w,h);g.restore()};
  if(s.skin||m&&m.box){grey(1);g.fillStyle='#e6b48e';g.beginPath();g.arc(cx,190,48,0,7);g.fill()}
  else if(s.assist){if(s.mono)grey(1);g.strokeStyle=s.assist;g.lineWidth=4;g.beginPath();g.arc(300,190,48,0,7);g.stroke();g.strokeRect(500,175,170,135);g.strokeRect(530,205,36,40);g.strokeRect(605,205,36,40)}
  else if(s.mono||s.sat<0)grey(s.mono?1:Math.min(1,-s.sat/12))}
 function zeb(w,h){g.save();g.beginPath();g.rect(0,140,w,142);g.clip();g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=3;for(let x=-200;x<w;x+=14){g.beginPath();g.moveTo(x,310);g.lineTo(x+190,120);g.stroke()}g.restore()}
 function zone(){if(!s.zone||m)return;const sh=s.hdv?360:480,oy=s.hdv?60:0,pw=s.hdv||s.wide?16/9:4/3; /* the picture area and its true shape */
  const L=(r,top)=>{let a=w,b=sh,y=oy;if(r>pw)b=sh*pw/r;else a=w*r/pw;y+=top?0:(sh-b)/2;const x=(w-a)/2+a*.05,X=w-x,k=26,y0=y+b*(top?.02:.05),y1=y+b*(top?.96:.95);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();for(const [p,q,i,j] of [[x,y0,1,1],[X,y0,-1,1],[x,y1,1,-1],[X,y1,-1,-1]]){g.moveTo(p+i*k,q);g.lineTo(p,q);g.lineTo(p,q+j*k)}for(const q of [y0,y1]){g.moveTo(w/2-14,q);g.lineTo(w/2+14,q)}g.stroke();return (y0+y1)/2};
  let c=oy+sh/2;const z=s.zone;if(z=='16:9+4:3'){L(16/9);L(4/3)}else if(z=='2.35:1 CE')L(2.35);else if(z=='2.35:1 CH')c=L(2.35,1);else{const [a,b]=z.split(':');L(a/b)}
  if(s.centre){g.lineWidth=3;g.beginPath();g.moveTo(w/2-16,c);g.lineTo(w/2+16,c);g.moveTo(w/2,c-16);g.lineTo(w/2,c+16);g.stroke()}}
 function meters(x,y,k){if(s.old){for(let c=0;c<2;c++){const q=y+c*15;T('CH '+(c+1),x,q,14);g.fillStyle='#fff';for(let n=0;n<8;n++)if(n<4)g.fillRect(x+34+n*13,q-5,11,10);else g.fillRect(x+34+n*13,q-1.5,10,3);g.fillRect(x+139,q-1.5,11,3);g.fillRect(x+143,q-5,3,10)}g.fillRect(x+34+3*13+(s.ref12?13:0),y-17,10,8);return}
  for(let c=0;c<2;c++){const q=y+c*15;T('CH '+(c+1),x,q,14);for(let n=0;n<15;n++){const on=n<8;g.fillStyle='#fff';if(on)g.fillRect(x+34+n*8,q-6,5,12);else g.fillRect(x+34+n*8,q-1.5,5,3)}g.beginPath();g.arc(x+34+15*8+5,q,3.5,0,7);g.fill()}g.beginPath();g.arc(x+34+8*8-2+(s.ref12?16:0),y-11,3.5,0,7);g.fill()}
 function status(){
  const last=()=>{if(s.mode)G(s.mode,14,11,s.mode=='REC'?'#ff5a5a':'#fff');if(s.bright!=null){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,Y(11)-19,w,38);G('BRIGHT '+s.bright,14,11);return}
   if(s.date)G(s.date,192,11);if(s.time){const t=s.time.replace(/^[AP]M/,'');GR(t,11);if(t!=s.time)T(s.time.slice(0,2),634-t.length*P-4,Y(11),24,'#fff','right')}};
  const box=(t,k)=>{if(t)GC(t,k)};
  if(s.st==2||s.st==3){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,w,h);s.rows.forEach(([a,b],i)=>{G(a,38-(s.st==3?22:0),i);G(b,s.st==2?289:336,i)});last();return}
  if(s.st==1||s.vtr){if(s.fmt)G(s.fmt,14,0);if(s.tc){const z=s.tc.length*P;if(s.lock)chip('L',634-z-62,Y(0));chip(s.ub?'UB':'TC',634-z-32,Y(0));GR(s.tc,0)}if(s.remain)T(s.remain,632,Y(1),28,'#fff','right');
   if(s.nd)G(s.nd,14,9);if(s.iris){G(s.iris,14,10);if(s.imark){const x=14+s.iris.length*P+12,y=Y(10);g.fillStyle='#fff';g.beginPath();if(s.imark=='o')g.arc(x,y,7,0,7);else{const d=s.imark=='u'?1:-1;g.moveTo(x-9,y+8*d);g.lineTo(x+9,y+8*d);g.lineTo(x,y-9*d)}g.fill()}}
   if(s.meter){meters(208,Y(10)-8);g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(438,Y(10)-16,58,32);T(s.khz,467,Y(10)+1,26,'#fff','center')}
   if(s.alock)chip('L',508,Y(10),32,32);if(s.batt)T(s.batt,632,Y(10),29,'#fff','right')}
  if(!s.vtr&&s.st<2)[[s.fn,3],[s.auto,4],[s.gain,5],[s.faw,6],[s.ae,7],[s.sd,8],[s.blk,9]].forEach(([t,k])=>t&&T(t,632-(k>6?10:0),Y(k),29,'#fff','right'));
  box(s.event,s.st==1?6:6);last();
  if(s.awb){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(135,175,370,115);if(s.awb[1]=='OPERATION'){g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(135,175,370,115)}s.awb.forEach((t,i)=>GC(t,5+i))}}
 function enlarged(){g.fillStyle='#000';g.fillRect(0,0,w,h);const n=(t,x,y,z,a)=>T(t,x,y,z,'#fff',a||'left',0);
  if(s.meter){for(let c=0;c<2;c++){const y=c?142:72;n('CH'+(c+1),8,y,40);for(let i=0;i<16;i++){g.fillStyle=i<8?'#fff':'#4d5358';g.fillRect(160+i*25,y-15,19,30)}g.strokeStyle='#8b9095';g.lineWidth=2;g.strokeRect(562,y-15,72,30);n('OVER',598,y+1,26,'center')}
   chip(s.khz.replace('K','k'),38,107,50,30);if(s.alock)chip('L',108,107,22,30);[['-∞',160],['40',212],['30',262],['20',360],['10',456],['0',552],['dB',604]].forEach(([t,x])=>n(t,x,108,27,'center'))}
  g.fillStyle='#d5dadd';g.fillRect(0,172,w,3);g.fillRect(0,300,w,3);
  n(s.drop?'DF':'NDF',50,214,38,'center');n(s.gen||'',50,254,36,'center');
  chip(s.ub?'UB':'TC',104,235,46,72);
  if(s.ub){const v=[...(s.tcv||'').replace(/ /g,'')];v.forEach((x,i)=>{n(x,184+i*54+Math.floor(i/2)*8,235,74,'center')})}
  else{const v=(s.tcv||'').split(/[:.]/);v.forEach((x,i)=>{n(x,198+i*118,235,86,'center');n('HMSF'[i]||'',250+i*118,260,32,'center')})}
  if(s.lock)chip('L',612,215,24,28);
  n(s.mode||'',8,330,38);const y=380;g.fillStyle='#fff';if(s.mode=='PLAY'){g.beginPath();g.moveTo(36,y-24);g.lineTo(76,y);g.lineTo(36,y+24);g.fill()}
  if(s.tape){n('SP',152,362,38);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(152,386,96,28);n('MiniDV',200,401,25,'center')}
  if(s.remain){n(s.remain.replace('min',''),300,385,78);n('min',396,400,32)}if(s.batt)n(s.batt,634,402,40,'right')}
 function menu(){const X=m.x||17;GC(m.title,0);
  if(m.box){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();for(const [p,q,i,j] of [[208,72,1,1],[432,72,-1,1],[208,268,1,-1],[432,268,-1,-1]]){g.moveTo(p+34*i,q);g.lineTo(p,q);g.lineTo(p,q+34*j)}g.stroke()}
  m.rows.forEach((r,i)=>{if(!r)return;const k=i+(m.box?8:1);if(r.cur){const y=Y(k),x=12;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(x,y-10);g.lineTo(x+17,y);g.lineTo(x,y+10);g.closePath();g.stroke()}
   if(r.t){const z=37+(r.d||0)*P,avail=r.v?X*P+2-z:600,L=r.t.length*P;if(L<=avail)G(r.t,z,k);else T(r.t,z+2,Y(k),30)}
   if(r.v!=null){const x=X*P+6;if(r.dig){let q=0;r.dig.forEach((v,j)=>{if(!(s.bl&&j==r.i))G(v,x+q*P,k);q+=v.length;const c=r.sep[j]||'';G(c,x+q*P,k);q+=c.length})}else if(!(r.ed&&s.bl)){const t=String(r.v);if(x+t.length*P<642)G(t,x,k);else{g.font='600 30px '+F;T(t,x+2,Y(k),30)}}}});
  if(m.note)GC(m.note,5)}
}
