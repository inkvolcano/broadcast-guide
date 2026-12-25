/* What the LCD monitor and viewfinder show on the GY-HM100. Shared by the 3D model and the working menu.
   Positions follow the figures in the instructions LYT2089-001D: shooting displays pages 15 to 17, playback 15 and 17, menu 57, slide bar 34, 36 and 39,
   Program AE 32, photometry area 38, time code 42, clock 21, battery 20, recording time 27, thumbnails 43, dates 45, delete 51, copy 52, setting files 54 and 55, reset 56.
   The picture itself and the thumbnails are plain drawings, not from the manual. */
function drawScreen(g,W,H,s){
 const w=800,h=450;g.setTransform(W/w,0,0,H/h,0,0);const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
 const T=(t,x,y,z=30,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.6)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 const wide=(t,z)=>{g.font='600 '+z+'px '+F;return g.measureText(t).width},rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
 g.clearRect(0,0,w,h);
 if(s.off||!s.k){rect(0,0,w,h,'#050606');return}
 const R=764,Y=i=>42+i*36.8;
 /* text in a frame (o=1) or on a filled block (o=2) */
 const chip=(t,x,y,o=1,z=26,c='#fff')=>{const b=Math.max(24,wide(t,z-2)+10);if(o==2){rect(x,y-z/2-1,b,z+2,c);T(t,x+b/2,y+1,z-2,'#111','center',0)}else{rect(x-1,y-z/2-2,b+2,z+4,'rgba(0,0,0,.55)');g.strokeStyle=c;g.lineWidth=2.5;g.strokeRect(x+1,y-z/2,b-2,z);T(t,x+b/2,y+1,z-3,c,'center',0)}return x+b+6};
 const cine=(x,y,k=1)=>{g.fillStyle='#fff';g.beginPath();g.arc(x+15*k,y-9*k,6*k,0,7);g.arc(x+30*k,y-9*k,7*k,0,7);g.fill();g.fillRect(x+9*k,y-2*k,30*k,15*k);g.beginPath();g.moveTo(x+9*k,y+5*k);g.lineTo(x,y-1*k);g.lineTo(x,y+12*k);g.fill()};
 const still=(x,y,k=1)=>{g.fillStyle='#fff';g.fillRect(x+2*k,y-7*k,36*k,21*k);g.fillRect(x+13*k,y-12*k,14*k,6*k);g.fillStyle='#111';g.beginPath();g.arc(x+20*k,y+3*k,7*k,0,7);g.fill()};
 const mark=(x,y,k)=>s.still?still(x,y,k):cine(x,y,k);
 const batt=(y,c='#fff')=>{g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(690,y-13,72,26);rect(682,y-6,8,12,'#fff');rect(696,y-8,60,16,c)};
 const swap=(x,y)=>{g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y-14);g.lineTo(x+26,y-14);g.lineTo(x+36,y-6);g.lineTo(x+36,y+14);g.lineTo(x,y+14);g.closePath();g.moveTo(x+6,y+1);g.lineTo(x+28,y+1);g.moveTo(x+21,y-6);g.lineTo(x+28,y+1);g.lineTo(x+21,y+8);g.stroke()};
 const slots=()=>{if(s.auto)swap(s.still?478:428,Y(1))};
 const lever=x=>{g.fillStyle='#b9bec1';g.beginPath();g.arc(x,415,7,0,7);g.fill();for(let i=0;i<4;i++){g.save();g.translate(x,415);g.rotate(i*Math.PI/2);g.beginPath();g.moveTo(-6,-9);g.lineTo(0,-15);g.lineTo(6,-9);g.fill();g.restore()}};
 const foot=(l,r)=>{rect(0,380,w,70,'#2a2a2a');let x=400-(l.reduce((a,t)=>a+wide(t,31)+44,0)+(r?wide(r,31)+20:0))/2;for(const t of l){lever(x+14);T(t,x+34,416,31,'#fff','left',0);x+=wide(t,31)+44}if(r)T(r,x+20,416,31,'#fff','left',0)};
 const btn=(t,x,y,W2,H2,on,z=29)=>{rect(x-3,y-3,W2+6,H2+6,on?'#fff':'#c9cbcd');rect(x,y,W2,H2,on?'#55585b':'#8d9194');T(t,x+W2/2,y+H2/2+1,z,'#fff','center',0)};
 const BLK=()=>rect(0,0,w,h,'#161616');
 ({cam,menu,batt:battery,max:maxrec,index,date,play,clock,tc:tcode,file:filescr,keys:keyboard,reset,copy})[s.k]();
 if(s.del)askDel();
 if(s.note)T(s.note,400,s.k=='cam'||s.k=='play'?210:225,32,'#fff','center');

 function cam(){picture();
  const c=s.fc,full=s.st==1;mark(36,Y(0));chip(s.full?'A':'M',100,Y(0));
  if(s.bar)return bar();
  if(s.st==2){slots();mode();batt(Y(8));prog();return}
  T(s.af,38,Y(1),32);
  if(s.ae!=null){T(s.ae,38,Y(2),32);if(s.lock)chip('L',44+wide(s.ae,32)+6,Y(2),2)}
  if(s.area)area();
  if(s.iris)T(s.iris,38,Y(3),32);if(s.shut)T(s.shut,38,Y(4),32);if(s.gain)T(s.gain,38,Y(5),32);
  if(s.still){const n=s.size;T(n,400,Y(0)-2,30,'#fff','center');g.strokeStyle='#fff';g.lineWidth=2.5;const b=wide(n,30)/2+7;g.beginPath();g.moveTo(400-b+6,Y(0)-2);g.lineTo(400-b,Y(0)-2);g.lineTo(400-b,Y(0)+14);g.lineTo(400+b,Y(0)+14);g.lineTo(400+b,Y(0)-2);g.lineTo(400+b-6,Y(0)-2);g.stroke();T(s.qual,450,Y(0),30);
   if(s.focus){g.fillStyle=s.focus=='g'?'#46e05e':'#ffe34a';g.beginPath();g.arc(400,Y(1)-4,8,0,7);g.fill();g.beginPath();g.ellipse(400,Y(1)+14,13,12,0,Math.PI,0);g.fill()}
   if(s.timer)timer(610,Y(3));if(s.smode)stackIcon(722,Y(2)+8,s.smode)}
  else if(s.fmt){let x=191;x=chip(s.fmt[0],x,Y(0),1,27,c);x=chip(s.fmt[1],x,Y(0),1,24,c);T(s.fmt[2],x,Y(0),31,c);x+=wide(s.fmt[2],31)+7;chip(s.fmt[3],x,Y(0),1,26,c)}
  s.remain.forEach((t,i)=>{const L='AB'[i],on=s.slot==L;T(t,R,Y(i),32,'#fff','right');const sx=s.still?540:491;if(on)chip(L,sx,Y(i),1,28);else T(L,sx+14,Y(i),24,'#fff','center')});slots();
  if(!s.still&&s.tc){T(s.tc,R,Y(2),32,'#fff','right');chip(s.ub?'UB':'TC',R-wide(s.tc,32)-48,Y(2),1,26)}
  mode();if(s.photo)T('PHOTO',R,s.still?Y(3):Y(6),32,'#fff','right');
  if(s.lolux)T('Lolux',R,Y(5),30,'#fff','right');
  if(full){if(s.macro){flower(146,Y(1));}
   if(s.nd)T('ND',38,Y(6),32);if(s.wb)T(s.wb,38,Y(7),32);if(s.prog)T(s.prog,38,Y(8),32);if(s.oisoff)hand(56,Y(9));if(s.wind)waves(40,Y(10));
   if(s.assist)T('FOCUS',R,Y(7),32,'#fff','right');T(s.time,R,Y(9),32,'#fff','right');T(s.day,R,Y(10),32,'#fff','right');if(s.vol!=null)volume(1)}
  if(s.zoom!=null){T(Math.round(s.zoom)+'x',340,Y(3),32,'#fff','right');T('W',392,Y(3),32,'#fff','right');g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(402,Y(3)-14,100,28);rect(405+(s.zoom-1)/9*82,Y(3)-11,12,22,'#fff');T('T',508,Y(3),32)}
  if(!full&&s.vol!=null)volume(1);batt(Y(8));if(s.meter&&!s.still)meter();prog()}
 function mode(){if(s.still)return;const c=s.mode=='r'?'#ff4a4a':s.mode=='y'?'#ffe34a':'#fff';g.fillStyle=c;if(s.mode=='r'){T('REC',R,Y(3),32,c,'right');g.fillStyle=c;g.beginPath();g.arc(R-wide('REC',32)-14,Y(3),11,0,7);g.fill()}else{g.beginPath();g.arc(708,Y(3),11,0,7);g.fill();g.fillRect(728,Y(3)-12,9,24);g.fillRect(745,Y(3)-12,9,24)}
  if(s.ccont)chip('C.CONT',R-wide('C.CONT',24)-10,Y(4),1,26)}
 function meter(){[397,416].forEach((y,c)=>{g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(214,y-8,44,16);T('CH'+(c+1),236,y+1,14,'#fff','center',0);g.lineWidth=1.5;for(let n=0;n<10;n++)g.strokeRect(262+n*15.6,y-7,12.5,14);rect(419,y-8,10,16,'#fff')})}
 function volume(b){const y=Y(8);g.strokeStyle='#fff';g.lineWidth=2.5;if(b){g.strokeRect(226,y-13,52,26);T('−|−',252,y,24,'#fff','center',0);T('−',306,y-1,44,'#fff','center');T('+',560,y-1,42,'#fff','center')}else{const x=292;rect(x,y-8,14,16,'#fff');for(const r of [8,14,20]){g.beginPath();g.arc(x+12,y,r,-.8,.8);g.stroke()}}g.strokeStyle='#fff';g.strokeRect(341,y-14,192,28);rect(345,y-10,Math.max(4,184*s.vol/15),20,'#fff')}
 function flower(x,y){g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(x-10,y-11);g.lineTo(x-10,y);g.quadraticCurveTo(x-10,y+7,x,y+7);g.quadraticCurveTo(x+10,y+7,x+10,y);g.lineTo(x+10,y-11);g.lineTo(x+4,y-4);g.lineTo(x,y-12);g.lineTo(x-4,y-4);g.closePath();g.moveTo(x,y+7);g.lineTo(x,y+15);g.stroke();chip('T',x+16,y,1,22)}
 function hand(x,y){g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.roundRect(x-8,y-4,16,15,5);for(let i=0;i<4;i++){g.moveTo(x-6+i*4,y-3);g.lineTo(x-6+i*4,y-12+Math.abs(i-1.5))}for(const e of [-1,1]){g.moveTo(x+e*13,y-9);g.quadraticCurveTo(x+e*17,y,x+e*13,y+10);g.moveTo(x+e*18,y-9);g.quadraticCurveTo(x+e*22,y,x+e*18,y+10)}g.stroke()}
 function waves(x,y){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();for(const d of [-4,4,12]){g.moveTo(x,y+d);g.bezierCurveTo(x+10,y+d-8,x+14,y+d+8,x+34,y+d-1)}g.moveTo(x+24,y-16);g.lineTo(x+24,y-8);g.stroke()}
 function timer(x,y){g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(x,y,13,-1.2,3.9);g.moveTo(x,y);g.lineTo(x-7,y-7);g.moveTo(x,y-14);g.lineTo(x,y-19);g.stroke();T(s.timer,x+15,y+8,22)}
 function stackIcon(x,y,m){g.strokeStyle='#fff';g.lineWidth=2.5;for(const d of [12,6,0]){rect(x+d,y+d-12,30,20,'rgba(30,32,33,.9)');g.strokeRect(x+d,y+d-12,30,20)}if(m=='b'){g.beginPath();for(const d of [4,13,22]){g.moveTo(x+d,y+4);g.lineTo(x+d+7,y-8)}g.stroke()}else rect(x,y-12,30,20,'#fff')}
 function area(){const a=s.area;g.strokeStyle=a.set?'#4c8dff':'#fff';g.lineWidth=2.5;g.strokeRect(39,Y(2)+(s.ae!=null?22:0)-11,36,22);rect(52,Y(2)+(s.ae!=null?22:0)-5,10,10,a.set?'#4c8dff':'#fff');if(a.lock){chip('L',84,Y(2)+(s.ae!=null?22:0),2);return}const x=[165,400,635][a.i];g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.roundRect(x-34,206,68,56,12);g.stroke()}
 function prog(){if(!s.prog_)return;const p=s.prog_,x=50,y=205,t=Math.max(0,Math.min(2,p.i-3));rect(x-4,y-4,404,238,'#d8dadb');rect(x,y,396,230,'#111');for(let i=0;i<4;i++){const q=y+4+i*56,on=t+i==p.i;if(on)rect(x+2,q,392,52,'#6a6e71');T(p.opts[t+i],x+16,q+28,34,'#fff','left',0)}}
 function bar(){const b=s.bar,x=188,W2=421,y=351;
  if(b.z){T(b.z,400,334,26,'#fff','center');rect(127,349,54,40,'#111');T(b.t,154,370,24,'#fff','center',0);g.fillStyle='#fff';for(const e of [-1,1]){g.beginPath();g.moveTo(140,369+e*24);g.lineTo(168,369+e*24);g.lineTo(154,369+e*36);g.fill()}}
  else{if(b.ic)chip(b.ic,190,326,2,28);else T(b.n,190,326,28);T(b.v,400,332,24,'#fff','center');T('−',168,368,46,'#fff','center');T('+',632,368,46,'#fff','center')}
  const q=g.createLinearGradient(x,0,x+W2,0);q.addColorStop(0,'#555');q.addColorStop(1,'#fafafa');g.fillStyle=q;g.fillRect(x,y,W2,36);g.strokeStyle='#ddd';g.lineWidth=2;g.strokeRect(x,y,W2,36);if(b.f!=null)rect(x+b.f*(W2-14),y,14,36,'#101010')}
 function picture(){
  if(s.bars){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>rect(i*w/7,0,w/7+1,h,c));return}
  scene(0,0,w,h);const e=s.ev||0;if(e)rect(0,0,w,h,e>0?`rgba(255,255,255,${Math.min(.85,e*.17)})`:`rgba(0,0,0,${Math.min(.9,-e*.17)})`);
  if(s.zebra){g.save();g.beginPath();g.rect(0,120,w,182);g.clip();g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=3;for(let x=-200;x<w;x+=14){g.beginPath();g.moveTo(x,310);g.lineTo(x+190,120);g.stroke()}g.restore()}
  const grey=a=>{g.save();g.globalCompositeOperation='saturation';g.globalAlpha=a;rect(0,0,w,h,'#808080');g.restore()};
  if(s.assist){grey(1);g.strokeStyle=s.assist;g.lineWidth=3;g.beginPath();g.arc(300,190,48,0,7);g.stroke();g.strokeRect(500,175,170,135);g.strokeRect(530,205,36,40);g.strokeRect(605,205,36,40)}
  else if(s.mono||s.sat<0)grey(s.mono?1:Math.min(1,-s.sat/12))}
 function scene(X,Y0,A,B2,v=0){g.save();g.beginPath();g.rect(X,Y0,A,B2);g.clip();g.translate(X,Y0);g.scale(A/w,B2/h);const sky=['#7fb3c9','#c9a57f','#8f9fd0'][v%3],land=[['#6c8a6a','#3f5a45'],['#8a7f5a','#5a4f38'],['#5f7f8f','#37505c']][v%3];const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,sky);q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,land[0]);q.addColorStop(1,land[1]);g.fillStyle=q;g.fillRect(0,0,w,h);
  const d=(v*137)%260-130*(v?1:0);if(v%4!=3){g.fillStyle='#8a6f57';g.fillRect(500+d*.4,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480+d*.4,175);g.lineTo(585+d*.4,95);g.lineTo(690+d*.4,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530+d*.4,205,36,40);g.fillRect(605+d*.4,205,36,40)}
  if(v%2==0){g.fillStyle='#e6b48e';g.beginPath();g.arc(300+d,190,48,0,7);g.fill();g.fillStyle=['#2d4a78','#78402d','#3d6a3a'][v%3];g.beginPath();g.ellipse(300+d,345,92,112,0,Math.PI,0);g.fill();g.fillRect(208+d,343,184,110)}g.restore()}

 function menu(){const m=s.menu;BLK();mark(38,44,.95);T(m.title,101,45,33,'#fff','left',0);const top=78,rh=60.5;
  m.rows.forEach((r,i)=>{const y=top+i*rh,on=i==m.cur;rect(98,y-3,576,58,on?'#d9dbdc':'#b9bcbe');rect(102,y,568,52,on?'#55585b':'#8d9194');let z=33;while(wide(r[0],z)>(r[1]?380:540)&&z>20)z--;T(r[0],109,y+27,z,r[2]?'#c4c7c9':'#fff','left',0);
   if(r[1]&&!r[2]){const v=Array.isArray(r[1])?r[1]:[r[1]];if(v.length>1){rect(606,y+3,60,46,'#fff');rect(606,y+3,60,25,'#111');T(v[0],636,y+17,23,'#fff','center',0);T(v[1],636,y+40,16,'#111','center',0)}else if(/^(MOV|MP4|ON|OFF)$/.test(v[0])){const on2=v[0]!='OFF';rect(606,y+9,58,35,'#111');T(v[0],635,y+27,25,'#fff','center',0)}else{let q=26;while(wide(v[0],q)>250&&q>16)q--;T(v[0],662,y+27,q,'#fff','right',0)}}});
  if(m.n>4){rect(690,75,13,300,'#6c6c6c');rect(690,75+300*m.top/m.n,13,300*4/m.n,'#fff')}
  T(m.help||'',109,349,31,'#fff','left',0);
  if(m.pop){const p=m.pop,n=Math.min(4,p.opts.length),t=Math.max(0,Math.min(p.opts.length-n,p.i-2)),y0=88,ph=n*54+14;rect(178,y0-4,500,ph+8,'#e2e3e4');rect(182,y0,492,ph,'#7b7f82');for(let i=0;i<n;i++){const o=p.opts[t+i],q=y0+7+i*54,on=t+i==p.i;if(on)rect(186,q,484,52,'#111');let x=200;if(/^(ON|OFF)$/.test(o)){rect(192,q+6,48,40,'#fff');T(o,216,q+27,24,'#111','center',0);x=248}let z=32;while(wide(o,z)>660-x&&z>18)z--;T(o,x,q+27,z,'#fff','left',0)}if(p.opts.length>n){g.fillStyle='#fff';if(t){g.beginPath();g.moveTo(416,y0+1);g.lineTo(440,y0+1);g.lineTo(428,y0-9);g.fill()}if(t+n<p.opts.length){g.beginPath();g.moveTo(416,y0+ph-1);g.lineTo(440,y0+ph-1);g.lineTo(428,y0+ph+9);g.fill()}}}
  foot(m.deep?['RETURN','SET']:['SET'],'MENU:QUIT')}
 function battery(){BLK();T('BATTERY CONDITION',100,48,36,'#fff','left',0);[['100%',118],['50%',252],['0%',382]].forEach(([t,y])=>T(t,222,y,28,'#fff','right',0));for(let i=0;i<9;i++)rect(236,112+i*31,124,26,i<1?'#6c6f71':'#cfd3d5');T('MAX TIME',390,205,36,'#fff','left',0);T('70',588,262,46,'#fff','right',0);T('min',606,264,32,'#fff','left',0);rect(395,292,285,3,'#fff')}
 function maxrec(){BLK();T('MAX RECORDING TIME',100,46,34,'#fff','left',0);chip(s.file,356,92,2,30,s.fc);chip(s.vres,424,92,2,30,s.fc);s.list.forEach((r,i)=>{const y=148+i*67,on=i==s.cur;if(on){rect(68,y-30,392,60,'#d9dbdc');rect(71,y-27,386,54,'#55585b')}let x=80;x=chip(r[0],x,y,1,28);x=chip(r[1],x,y,1,28);chip(r[2],x,y,2,28);T(r[3],280,y,34,'#fff','left',0)});
  T('SD '+s.sd,618,104,34,'#fff','center',0);if(s.pie){g.fillStyle='#8d9194';g.beginPath();g.ellipse(618,212,112,58,0,0,7);g.fill();g.fillStyle='#d5d8d9';g.beginPath();g.ellipse(618,194,112,58,0,0,7);g.fill();g.fillStyle='#55585b';g.beginPath();g.moveTo(618,194);g.ellipse(618,194,112,58,0,-Math.PI/2,-Math.PI/4);g.fill()}
  rect(505,290,30,30,'#d5d8d9');T('FREE',555,306,34,'#fff','left',0);rect(505,336,30,30,'#6c6f71');T('USED',555,352,34,'#fff','left',0);foot([],'INDEX:SORT')}
 function side4(){[s.file,s.vres,s.rate].filter(Boolean).forEach((t,i)=>{rect(66,185+i*50,56,40,'#fff');T(t,94,206+i*50,24,'#111','center',0)});chip(s.slot,76,352,1,34)}
 function thumbs(x0){for(let i=0;i<9;i++){const x=142+(i%3)*182,y=78+Math.floor(i/3)*98,f=s.files[i];if(!f)continue;const on=i==s.i;rect(x-4,y-4,178,98,on?'#fff':'#2a2a2a');g.save();scene(x,y,170,90,f.v);g.restore();if(on){g.strokeStyle='#ffb648';g.lineWidth=4;g.strokeRect(x-2,y-2,174,94)}if(f.ok){rect(x+4,y+64,46,24,'#111');T('OK',x+27,y+77,20,'#fff','center',0)}if(f.sel){rect(x+56,y+20,58,52,'#fff');if(s.pick=='del'){g.strokeStyle='#111';g.lineWidth=3;g.strokeRect(x+72,y+38,26,28);g.beginPath();g.moveTo(x+68,y+33);g.lineTo(x+102,y+33);for(const d of [80,85,90]){g.moveTo(x+d,y+42);g.lineTo(x+d,y+62)}g.stroke()}else T('✓',x+85,y+48,40,'#111','center',0)}}}
 function index(){BLK();mark(38,42,.95);T(s.title,101,43,34,'#fff','left',0);T(s.page,720,43,34,'#fff','right',0);thumbs();side4();rect(702,78,12,292,'#6c6c6c');rect(702,78,12,120,'#fff');foot(['SELECT','SET'],s.pick?'MENU:QUIT':'INDEX:SORT')}
 function date(){BLK();mark(38,42,.95);T('SEARCH DATE',101,43,34,'#fff','left',0);T('1/1',720,43,34,'#fff','right',0);s.dates.forEach((d,i)=>{const y=92+i*50;if(i==s.i){rect(130,y-24,390,48,'#d9dbdc');rect(133,y-21,384,42,'#55585b')}T(d,142,y+1,31,'#fff','left',0)});side4();rect(542,70,8,300,'#e8e8e8');for(let i=0;i<3;i++)scene(558,72+i*102,176,96,i+1+s.i);foot(['SELECT','SET'],'INDEX:SORT')}
 function play(){scene(0,0,w,h,s.file_.v);const c=s.fc;if(s.osd==2){mark(36,Y(0));
   if(!s.still){let x=193;x=chip(s.fmt[0],x,Y(0),1,27,c);x=chip(s.fmt[1],x,Y(0),1,24,c);T(s.fmt[2],x,Y(0),31,c);chip(s.fmt[3],x+wide(s.fmt[2],31)+7,Y(0),1,26,c);T(s.sign,R-14,Y(0),30,'#fff','right');T(s.num,R,Y(1),32,'#fff','right');T(s.tc,R,Y(2),32,'#fff','right');chip('TC',R-wide(s.tc,32)-48,Y(2),1,26);if(s.auto)swap(428,Y(1));chip(s.slot,491,Y(1),1,28)}
   else{T(s.num,R,Y(0),34,'#fff','right');chip(s.slot,R-wide(s.num,34)-44,Y(0),1,28);if(s.auto)swap(468,Y(1));if(s.sign)T(s.sign,R-14,Y(1),30,'#fff','right')}
   if(s.vol!=null)volume(0);batt(Y(8))}
  if(s.osd){T(s.time,R,Y(9),32,'#fff','right');T(s.day,R,Y(10),32,'#fff','right')}}
 function askDel(){const a=s.del;scene(0,0,w,h,s.del.v||0);rect(130,40,540,340,'#161616');T('DELETE?',400,100,33,'#fff','center',0);if(a.n)T(a.n,400,165,31,'#fff','center',0);['YES','NO'].forEach((t,i)=>btn(t,190,250+i*58,420,48,a.i==i));foot(['SELECT','SET'],'MENU:QUIT')}
 function clock(){BLK();T('CLOCK ADJUST',101,45,33,'#fff','left',0);T('DATE',114,162,30,'#fff','left',0);T('TIME',497,162,30,'#fff','left',0);[[114,108],[240,97],[349,120],[497,57],[560,51],[623,63]].forEach(([x,b],i)=>{const on=s.i==i;rect(x-3,199,b+6,81,on?'#fff':'#3a3d3f');rect(x,202,b,75,on?'#8d9194':'#55585b');T(s.v[i],x+b/2,241,34,'#fff','center',0);if(on)arrows(x+b/2,199,280)});foot(['SELECT','SET'],'MENU:STOP')}
 function arrows(x,y0,y1){g.fillStyle='#fff';g.beginPath();g.moveTo(x-11,y0-4);g.lineTo(x+11,y0-4);g.lineTo(x,y0-16);g.moveTo(x-11,y1+4);g.lineTo(x+11,y1+4);g.lineTo(x,y1+16);g.fill()}
 function tcode(){BLK();T('TC PRESET',101,43,33,'#fff','left',0);s.v.forEach((v,i)=>{const x=72+i*111,on=s.i==i;rect(x-3,196,86,81,on?'#fff':'#3a3d3f');rect(x,199,80,75,'#8d9194');T(v,x+40,238,44,'#fff','center',0);if(on)arrows(x+40,196,277);if(i<3)T(i==2&&s.drop?'.':':',x+96,236,40,'#fff','center',0)});btn('RESET',549,199,179,75,s.i==4,38);foot(['SELECT','SET'],'MENU:STOP')}
 function filescr(){BLK();T(s.title,100,40,32,'#fff','left',0);T('FILE SELECT',128,102,31,'#fff','left',0);T('SUB NAME',128,158,31,'#fff','left',0);btn(s.ext,430,82,250,42,s.i==0);if(s.i==0){g.fillStyle='#fff';for(const e of [-1,1]){g.beginPath();g.moveTo(555+e*137,90);g.lineTo(555+e*137,116);g.lineTo(555+e*152,103);g.fill()}}if(s.load)T(s.name,555,158,31,'#fff','center',0);else btn(s.name,430,137,250,42,s.i==1);btn(s.go,205,242,385,46,s.i==2);btn('CANCEL',205,304,385,46,s.i==3);foot(['SELECT','SET'],'MENU:QUIT')}
 function keyboard(){BLK();rect(66,26,570,48,'#8d9194');T('SUB NAME',76,51,28,'#fff','left',0);T(s.name,300,51,30,'#fff','left',0);T(s.name.length+'/10',740,51,32,'#fff','right',0);s.keys.forEach((r,j)=>r.forEach((c,i)=>{const n=r.length,b=n>5?64:134,x=66+i*(b+(n>5?4:6));btn(c,x,88+j*56,b-4,46,s.x==i&&s.y==j,n>5?32:c.length>1?26:32)}));foot(['SELECT','SET'],'MENU:QUIT')}
 function reset(){BLK();T('RETURN SETTINGS TO',400,82,33,'#fff','center',0);T('DEFAULT SETTINGS?',400,128,33,'#fff','center',0);['EXECUTE','CANCEL'].forEach((t,i)=>btn(t,190,254+i*58,430,46,s.i==i));foot(['SELECT','SET'],'MENU:QUIT')}
 function copy(){BLK();mark(38,42,.95);T(s.title,101,43,34,'#fff','left',0);T('MEDIA',330,112,33,'#fff','right',0);T('FILE UNIT',330,164,33,'#fff','right',0);T('NO. OF FILES',330,216,33,'#fff','right',0);btn(s.dir,428,92,265,42,s.i==0);btn(s.unit,428,146,265,42,s.i==1);T(s.n,424,216,33,'#fff','left',0);btn('EXECUTE',184,250,440,48,s.i==2);btn('CANCEL',184,312,440,48,s.i==3);if(s.i<2){g.fillStyle='#fff';const y=s.i?167:113;for(const e of [-1,1]){g.beginPath();g.moveTo(560+e*140,y-12);g.lineTo(560+e*140,y+12);g.lineTo(560+e*154,y);g.fill()}}foot(['SELECT','SET'],'MENU:QUIT')}
}
