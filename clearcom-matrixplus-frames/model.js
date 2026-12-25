/* Matrix Plus 3 System 200, Compact 72 and BAL-8, 3D models. 1 unit = 25 mm; sizes below are in mm from the middle of the front.
   Positions measured on the line drawings: operation manual pages 137 and 148, installation manual page 229. */
function buildMXF(k,id){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,at,turn,shp,rr,ink}=L,A=k.scene,W='#101010',PC='#8a8a8a';
 const box=(w,h,d,mt)=>k.box(m(w),m(h),m(d),mt),P=()=>mat(PC,{roughness:.8,envMapIntensity:.12}),TOP=()=>mat('#555555',{roughness:1,envMapIntensity:.06});
 const IT=new T.Matrix4().set(1,.22,0,0,0,1,0,0,0,0,1,0,0,0,0,1),tx=(g,t,x,y,h,o={})=>{const q=k.text(t,{h:m(h*1.27),color:W,w:600,...o});q.geometry.applyMatrix4(IT);return at(g,q,x,y,o.z??.08)};
 const part=(i,o,z=6,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),dark=()=>mat('#07080a',{roughness:1,envMapIntensity:.02});
 /* a light: f(state) gives a colour, or nothing for off */
 const led=(g,x,y,z,f,r=1.25)=>{const o=turn([[r,0],[r,.5],[r*.7,1.1],[0,1.3]],mat('#3b3f3c',{roughness:.4}),14);at(g,o,x,y,z);const q=s=>{const c=f({pwr:1,act:1,lit:[1,2,3],fd:1,top:1,bot:1,...s});L.glow(o.material,c||null,'#33373a',.9)};q({});k.screens.push(q);return o};
 const G='#4dff4a',R='#ff2a2a',O='#ffc53a';
 const ears=(hw,hh,ex,ys,sw,sh,op)=>k.ext(shp(rr(0,0,hw*2,hh*2,.5),[...[-1,1].flatMap(s=>ys.map(y=>rr(s*ex,y,sw,sh,sh/2-.01))),...(op?[op]:[])]),m(3),P(),m(.3));
 /* screw with one slot and a raised ring */
 const fast=(g,x,y,z,r,a,mt=steel('#cfcac0'))=>{const o=new T.Group;o.add(turn([[r,0],[r,1.8],[r*.9,2.4],[0,2.4]],mt,30));const s=box(r*1.8,r*.32,.2,flat('#0c0d0f'));s.rotation.z=a;at(o,s,0,0,2.42);return at(g,o,x,y,z)};
 if(id=='bal8'){
  const Q=.338,X=p=>(p-801)*Q,Y=p=>(108-p)*Q,g=k.group(A,0,0,0);at(g,ears(241.3,22.2,233.4,[Y(61),Y(155)],9.6,6.8),0,0,-3);part('plate',g,24);
  {const n=k.group(A,0,0,0);tx(n,'BAL-8',X(135),Y(90),3.4);tx(n,'Matrix',X(135),Y(107),4);tx(n,'Plus',X(140),Y(124),4)}
  const D=100,c=k.group(A,0,0,0);at(c,box(419,1.4,D-3,TOP()),0,19,-(D+3)/2);at(c,box(419,1.4,D-3,P()),0,-19,-(D+3)/2);for(const s of [-1,1]){at(c,box(1.4,38,D-3,P()),s*209,0,-(D+3)/2);at(c,box(1.6,43,3,P()),s*209.6,-.6,-D+1.4)}part('case',c,20);
  const B=k.group(A,0,0,-m(D));B.rotation.y=Math.PI;const xr=p=>(p-814.5)*Q,yr=p=>(329-p)*Q;at(B,k.ext(shp(rr(0,0,417,38,.4)),m(2),P(),0),0,0,-2.4);
  for(const [a,b] of [[216,803],[824,1411]]){const w=(b-a)*Q,x=xr((a+b)/2);ink(B,rr(x,yr(328),w,29.4,.3),W,.02);ink(B,rr(x,yr(328),w-1,28.4,.2),PC,.04)}
  for(let i=0;i<8;i++){const x0=(i<4?216:824)+(i%4)*146.7,g=k.group(B,0,0,0),v=(t,x,y)=>{const q=k.text(t,{h:m(2.2*1.27),color:W,w:600});q.rotation.z=Math.PI/2;at(g,q,xr(x),yr(y),.08)};
   if(i%4)L.line(g,xr(x0),yr(286),xr(x0),yr(371),.5,W);L.line(g,xr(x0+54.5),yr(286),xr(x0+54.5),yr(306),.5,W);
   at(g,k.text('INPUT',{h:m(2.9),color:W,w:600}),xr(x0+30),yr(300),.08);at(g,k.text('OUTPUT',{h:m(2.9),color:W,w:600}),xr(x0+79),yr(300),.08);
   const j=k.group(g,0,0,0);at(j,k.ext(shp(rr(0,0,33,14.5,.4)),m(1.4),blk({roughness:.6}),m(.2)),xr(x0+54.3),yr(332.5),0);const q=k.group(B,0,0,0);
   [[31,'in'],[77.5,'out']].forEach(([d])=>at(j,L.rj(0,{w:14.6,h:13,d:.4,mt:blk({roughness:.6})}),xr(x0+d),yr(332.5),1.5));part('rj'+i,j,5);
   v('INTERFACE',x0+110.5,325);v('NORMAL',x0+138.5,331);
   at(q,box(4.6,3,1,steel('#c9c5bb')),xr(x0+125.8),yr(342),.4);at(q,box(3.8,2,.2,flat('#08090a')),xr(x0+125.8),yr(342),.95);const n=box(1.9,1.8,1.6,mat('#e8e6df',{roughness:.5}));at(q,n,xr(x0+125.8)-.85,yr(342),1.6);
   k.screens.push(s=>{n.position.x=m(xr(x0+125.8)+((s.sw||[])[i]?.85:-.85))});
   const y=yr(357);ink(q,[[xr(x0+112),y],[xr(x0+123),y+1.4],[xr(x0+123),y-1.4]],W,.08);ink(q,[[xr(x0+138.5),y],[xr(x0+127.5),y+1.4],[xr(x0+127.5),y-1.4]],W,.08);part('sw'+i,q,3)}
  {const f=k.group(A,0,0,0);for(const x of [231,340,490,640,787,840,949,1099,1249,1395])for(const z of [-D+7]){const o=k.cyl(m(2.6),m(2.2),blk({roughness:.9}),{seg:20});o.rotation.x=Math.PI/2;at(f,o,-xr(x),-20.8,z)}part('feet',f,20)}
  return}
 const sys=id=='sys200',Q=sys?.2934:.308,cx=sys?883.5:887.5,cy=sys?770.5:538.5,X=p=>(p-cx)*Q,Y=p=>(cy-p)*Q,U=v=>v*Q,D=348,HH=sys?199.3:132.6;
 {const g=k.group(A,0,0,0);at(g,ears(241.3,HH,sys?232.6:232.2,sys?[Y(218),Y(1321)]:[Y(229),Y(846)],10.4,sys?8.2:7.6,rr(sys?0:.4,0,sys?424:425,HH*2-5,.5)),0,0,-4.4);part('ears',g,26)}
 {const c=k.group(A,0,0,0),h=HH*2-3,z=-(D+4)/2;at(c,box(428,1.6,D-5,TOP()),0,h/2-.8,z);at(c,box(428,1.6,D-5,P()),0,-h/2+.8,z);for(const s of [-1,1])at(c,box(1.6,h-3,D-5,P()),s*213.2,0,z);part('case',c,30)}
 {const b=k.group(A,0,0,-m(D));b.rotation.y=Math.PI;at(b,box(426,HH*2-6,2,P()),0,0,-1);part('back',b,28)}
 /* the windows of one door, with the lights behind */
 const wall=(d)=>{const {cxs,cfg,x1,yn,yp,yf,ys,xe,w}=d,g=k.group(A,0,0,0),y=ys.map(Y);
  const lab=(t,yy,to)=>{tx(g,t,0,0,2,{align:'left'}).position.set(m(X(x1)+.8),m(Y(yy)+2.4),m(.08));let a=x1;for(const p of [cfg,...cxs]){if(p>to)break;for(const e of [-3,3])L.line(g,X(a),Y(yy+e),X(p-8),Y(yy+e),.18,W,.06);a=p+8}for(const e of [-3,3])if(a<to)L.line(g,X(a),Y(yy+e),X(to),Y(yy+e),.18,W,.06)};
  lab('Power',yp,xe);lab('Frame Data',yf,xe);['Clock Fault','Over Temp','Computer I/O','GPI/RLY Active','Configuration 1','Configuration 2','Configuration 3','Configuration 4'].forEach((t,i)=>lab(t,ys[i],cfg+w));
  tx(g,'Configuration',X(cfg),Y(yn),2);cxs.forEach((p,i)=>{tx(g,i+1+'',X(p),Y(yn),2.9);for(let j=0;j<8;j++)tx(g,i*8+j+1+'',X(p)-U(sys?18:16.5),y[j],2)});part('labels',g,14);
  /* dark inside of a window: hides the lines of the print */
  const zz=-3,cd=(f)=>s=>s.pwr&&f(s);
  const one=(i,yy,f)=>{const c=k.group(A,0,0,0);[].concat(yy).forEach((q,j)=>led(c,X(cfg),q,zz,cd(s=>f(s,j+1))));part(i,c,3)};
  one('lpow',Y(yp),()=>G);one('lclk',y[0],s=>s.clk&&R);one('ltmp',y[1],s=>s.temp&&R);one('lio',y[2],s=>s.io&&O);one('lgpi',y[3],s=>s.gpi&&O);one('lcfg',y.slice(4),(s,i)=>(s.act==i||s.fl==i)&&G);one('lfd',Y(yf),s=>s.fd&&O);
  const row=(i,f)=>{const M=k.group(A,0,0,0);cxs.forEach((p,n)=>f(M,X(p),n));part(i,M,12)};
  row('mpow',(M,p)=>led(M,p,Y(yp),zz,cd(()=>G)));row('mport',(M,p,n)=>y.forEach((q,j)=>led(M,p,q,zz,cd(s=>s.lit.includes(n*8+j+1)&&s.tk!=n*8+j+1&&G))));row('mfd',(M,p)=>led(M,p,Y(yf),zz,cd(s=>s.fd&&O)))};
 const wins=(cxs,cfg,w,[a,b],[p0,p1],[c0,c1],[f0,f1])=>[...cxs.map(p=>rr(X(p),Y((a+b)/2),U(w),U(b-a),U(w)/2-.01)),...[[p0,p1],[c0,c1],[f0,f1]].map(([q,r])=>rr(X(cfg),Y((q+r)/2),U(w),U(r-q),U(w)/2-.01))];
 const box4=([a,b,c,d])=>rr(X((a+c)/2),Y((b+d)/2),U(c-a),U(d-b),.3),door=(i,x0,y0,x1,y1,holes,z,open)=>{const g=k.group(A,0,0,0);at(g,k.ext(shp(box4([x0+2,y0+2,x1-2,y1-2]),open.map(box4)),m(.4),P(),0),0,0,-2.42);at(g,k.ext(shp(rr(X((x0+x1)/2),Y((y0+y1)/2),U(x1-x0),U(y1-y0),.6),holes),m(2),P(),0),0,0,-2);part(i,g,z);return g};
 at(A,box(U(sys?40:36),HH*2-6,.5,P()),X(sys?173:213),0,-2.6);
 const behind=(x0,y0,x1,y1)=>at(A,box(U(x1-x0),U(y1-y0),.6,dark()),X((x0+x1)/2),Y((y0+y1)/2),-3.6);
 if(sys){
  behind(158,95,1608,1446);const cxs=Array.from({length:25},(_,i)=>367+i*49.08),ys=[0,1,2,3,4,5,6,7].map(i=>525+i*20.45);
  const slot=(x0,n,y)=>Array.from({length:n},(_,i)=>rr(X(x0+5.5+i*18),Y(y+21.5),U(11),U(43),U(5.4))),ro=[130,181,232,282],f=[[1088,2],[1139,0],[1190,0],[1241,0],[1291,0],[1342,2]];
  door('door1',191,97,1610,991,[...wins(cxs,318,13,[431,741],[432,454],[514,679],[718,740]),...ro.flatMap(y=>slot(311,63,y))],26,[[304,122,1446,333],[304,424,1553,748]]);
  /* dark plate behind the slots, so that the slots can be picked */
  const vent=(i,x0,y0,x1,y1,z)=>{const g=k.group(A,0,0,0);at(g,box(U(x1-x0),U(y1-y0),.6,dark()),X((x0+x1)/2),Y((y0+y1)/2),-2.9);part(i,g,z)};
  vent('vent',300,120,1450,335,18);door('door2',191,1003,1610,1443,[rr(X(448),Y(1179.5),U(13),U(36),U(6.4)),...[575,1098].flatMap(x=>f.flatMap(([y,e])=>slot(x+(e?54:0),e?11:17,y)))],22,[[568,1080,881,1392],[1091,1080,1404,1392],[438,1158,458,1201]]);
  [['fan1',575],['fan2',1098]].forEach(([i,x])=>vent(i,x-8,1080,x+310,1392,10));
  wall({cxs,cfg:318,x1:238,yn:423,yp:443,yf:730,ys,w:11,xe:1556});
  {const g=k.group(A,0,0,0);ink(g,rr(X(390.5),Y(1180),U(149),U(74),.2),W,.04,[rr(X(390.5),Y(1180),U(146.5),U(71.5),.2)]);[['System Fault',1170],['Power Supply Fault',1190.5]].forEach(([t,y])=>{tx(g,t,0,0,2.1,{align:'left'}).position.set(m(X(326)),m(Y(y)+2.4),m(.08));for(const e of [-3,3])L.line(g,X(323),Y(y+e),X(440),Y(y+e),.18,W,.06)});led(g,X(448),Y(1170),-3,s=>s.pwr&&s.sys&&R);led(g,X(448),Y(1190.5),-3,s=>s.pwr&&s.ps&&R);part('alarm',g,5)}
  {const g=k.group(A,0,0,0);tx(g,'Matrix',X(352),Y(898),7);tx(g,'Plus',X(362),Y(928),7);tx(g,'3',X(424),Y(914),17);[...'SYSTEM'].forEach((c,i)=>tx(g,c,X([1084,1131,1178,1225,1270,1320][i]),Y(935),7.6,{w:400}));tx(g,'200',X(1433),Y(935),7.6,{w:400})}
  {const g=k.group(A,0,0,0);[[92,188,107],[898,991,974],[1003,1097,1017],[1353,1449,1432]].forEach(([a,b,s])=>{at(g,k.ext(shp(rr(X(173),Y((a+b)/2),U(35),U(b-a),.4)),m(3),P(),m(.3)),0,0,-2);at(g,k.cyl(m(2.4),m(.3),steel('#a9a59c')),X(171.5),Y(s),1.3)});part('hinge',g,20)}
  {const g=k.group(A,0,0,0);[107,978,1013,1432].forEach(y=>fast(g,X(1523),Y(y),0,3.1,.8));part('lock',g,20)}
 }else{
  behind(198,112,1576,965);const cxs=Array.from({length:9},(_,i)=>434+i*63.5),ys=[0,1,2,3,4,5,6,7].map(i=>510+i*19.9);
  {const g=k.group(A,0,0,0);[212,217,222,227].forEach(x=>at(g,box(U(3),U(850),1.4,P()),X(x),Y(538),-1.6));part('hinge',g,20);
   [[116,203,130],[873,962,943]].forEach(([a,b,s],i)=>{at(g,k.ext(shp(rr(X(246.5),Y((a+b)/2),U(33),U(b-a),.3)),m(1.4),P(),m(.2)),0,0,.02);L.cs(g,X(245),Y(s),1.5,2,steel('#cfcac0'))})}
  door('door1',230,115,971,963,[...wins(cxs,370,13,[420,720],[420,442],[499,661],[697,720]),...[123,952].map(y=>rr(X(904.5),Y(y),U(19),U(10),U(4.9)))],20,[[360,414,950,727],...[123,952].map(y=>[893,y-6,916,y+6])]);
  wall({cxs,cfg:370,x1:277,yn:412,yp:432,yf:709.5,ys,w:10,xe:952});
  {const g=k.group(A,0,0,0);tx(g,'Matrix',X(341),Y(873),7);tx(g,'Plus',X(351),Y(902),7);tx(g,'3',X(412),Y(888),17);[...'COMPACT'].forEach((c,i)=>tx(g,c,X([552,596,640,683,726,769,813][i]),Y(910),6.6,{w:400}));tx(g,'72',X(873),Y(908),7.4,{w:400})}
  {const g=k.group(A,0,0,0);at(g,k.ext(shp(rr(X(987),Y(539),U(30),U(848),.3)),m(1.6),P(),m(.2)),0,0,-1.7);for(const y of [123,952])fast(g,X(996),Y(y),0,2.4,0);part('strip',g,14)}
  [['top',112,530,0],['bot',545,965,433.5]].forEach(([i,a,b,d])=>{const g=k.group(A,0,0,0);at(g,k.ext(shp(rr(X(1291.5),Y((a+b)/2),U(572),U(b-a),.5)),m(3),P(),m(.4)),0,0,-2.6);
   for(const x of [1029,1292,1555])for(const y of [122,518.5])fast(g,X(x),Y(y+d),.4,3.3,Math.PI/2);
   const yy=v=>Y(v+d);at(g,k.ext(shp(rr(X(1288.5),yy(482.5),U(487),U(48),.6)),m(22),P(),m(1.2)),0,0,.4);for(const e of [461.5,503])L.line(g,X(1047),yy(e),X(1530),yy(e),.3,'#23262a',22.5);
   [['Buzzer',1248,264],['Reset',1248,274.5],['Alarm',1256,317],['Digital',1256,363],['+15V Analog',1339,340],['-15V Analog',1339,363.5]].forEach(([t,x,y])=>tx(g,t,0,0,t[2]=='5'?2.5:2.8,{align:'right'}).position.set(m(X(x)),m(yy(y)),m(.5)));at(g,turn([[4.7,0],[4.7,1.6],[4,2],[3.8,1.6]],steel('#cfcac0'),36),X(1267.5),yy(268),.4);part(i+'mod',g,12);
   const c=k.group(A,0,0,0);at(c,turn([[3.6,0],[3.6,3.4],[3.2,3.9],[0,3.9]],mat('#1b1d20'),30),X(1267.5),yy(268),.4);part(i+'bz',c,3,{press:.04});
   const l=k.group(A,0,0,0),f=(x,y,fn)=>{at(l,turn([[2.6,0],[2.6,.7],[2.1,1],[1.6,.8]],blk(),28),X(x),yy(y),.4);led(l,X(x),yy(y),.6,fn,1.5)};const on=s=>s.pwr&&s[i];f(1267,317,s=>on(s)&&i=='top'&&s.sys&&R);f(1267,363,s=>on(s)&&!(s.ps&&i=='bot')&&G);f(1350,340,s=>on(s)&&G);f(1350,364,s=>on(s)&&G);part(i+'led',l,4)})
 }
}
