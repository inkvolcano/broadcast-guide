/* EVS (formerly Axon) Synapse frames SFR18, SFR08 and SFR04. Scale: u = 0.02 units per mm.
   Outside sizes: SFR04/08/18 manual, page 23 (SFR18G3, SFR08, SFR04). Width of a card place: 20.3 mm.
   Fronts, open fronts and backs: measured from the pictures in EVS's Synapse catalog (January 2026, pages 8 and 9), the frame data sheet (July 2016), the rack controller data sheet (November 2021), the quick setup page, and the drawings on pages 14 to 19 of the manual. */
window.SYNFRAME=(k,m)=>{
 const T=k.T,u=.02,s18=m=='sfr18',s08=m=='sfr08',s04=m=='sfr04',H=s18?176:s08?87:44,HH=H/2,ZF=s18?246.5:s08?246:247,ZR=-ZF,LID=s18?23:s08?45:38,BW=435,B=BW/2,root=k.group(null,0,0,0);
 const M=(c,r,mt,e)=>k.mat(c,{roughness:r,metalness:mt,envMapIntensity:e});
 const grey=M('#303234',.8,.15,.25),inner=M('#8f9192',.5,.35,.5),face=M('#34373a',.5,.35,.4),strip=M('#5b5f62',.42,.5,.6),low=M('#25282a',.55,.3,.3),steel=M('#9a9ea0',.32,.75,.7),nick=M('#a6a9a8',.32,.65,.7),black=M('#101214',.6,.15,.2),dark=M('#040405',.85,0,.05),ctl=M('#4e5963',.5,.25,.4),pw=M('#2b2f35',.5,.25,.3),blank=M('#84888a',.45,.45,.5),pcb=M('#1f7a45',.6,.05,.3),grip=M('#e9571f',.6,.05,.3),gold=M('#c08a2c',.3,.7,.7);
 const box=(w,h,d,q)=>k.box(w*u,h*u,d*u,q),put=(f,q,x,y,z=0)=>k.put(f,q,x*u,y*u,z*u),grp=(f,x,y,z=0)=>k.group(f,x*u,y*u,z*u);
 const poly=p=>p.map(([x,y])=>[x*u,y*u]);
 const text=(f,s,x,y,z,h,o={})=>{const t=k.text(s,{h:h*u,...o});if(o.rot)t.rotation.z=o.rot;return put(f,t,x,y,z)};
 const inside=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[d,e]=P[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
 const F=grp(root,0,0,ZF),R=k.face(root,'right',0,0,ZR*u);

 /* ---- small parts ---- */
 const cross=(r=3)=>{const g=new T.Group;g.add(k.cyl(r*u,1.6*u,steel));for(const a of [0,Math.PI/2]){const b=box(r*1.2,.7,.25,dark);b.rotation.z=a;k.put(g,b,0,0,1.6*u)}return g};
 const bnc=()=>{const g=new T.Group;g.add(k.cyl(6.6*u,1.4*u,nick,{seg:6}));g.add(k.tube(4.8*u,4.8*u,3.7*u,11*u,nick));k.put(g,k.cyl(3.7*u,.3*u,'#e9e2cd'),0,0,5*u);k.put(g,k.cyl(.7*u,4*u,gold),0,0,5*u);for(const s of [-1,1])k.put(g,box(1.8,1.6,1.8,nick),s*5.1*u,0,8*u);return g};
 const rj=v=>{const g=new T.Group;g.add(k.frame(16*u,13.8*u,3*u,1.2*u,.4*u,steel));g.add(box(13.6,11.4,.3,dark));for(let i=0;i<8;i++)k.put(g,box(.5,2.4,.3,gold),(i-3.5)*1.1*u,3.6*u,.3*u);if(v){k.put(g,box(2.6,1.8,.4,'#2f9a4e'),-4.8*u,-4.6*u,2.4*u);k.put(g,box(2.6,1.8,.4,'#c98a1c'),4.8*u,-4.6*u,2.4*u)}return g};
 const usb=()=>{const g=new T.Group;g.add(k.frame(13.6*u,6.2*u,3*u,.6*u,.3*u,steel));g.add(box(12,4.8,.3,dark));k.put(g,box(10.4,1.8,2.2,'#ece9df'),0,-1*u,.3*u);return g};
 const iec=(fuse=1)=>{const g=new T.Group,h=fuse?35:27;g.add(k.rbox(31*u,h*u,3*u,1.6*u,black));const w=fuse?4:0;k.put(g,k.plate(poly([[-12,9],[-12,-4.5],[-7.5,-9],[7.5,-9],[12,-4.5],[12,9]].map(([x,y])=>[x,-y])),.3*u,dark,0),0,w*u,3.05*u);for(const [x,y] of [[-7,1.5],[7,1.5],[0,-3]])k.put(g,box(1.8,5.2,4,steel),x*u,(w+y*-1)*u,1.4*u);if(fuse){k.put(g,k.rbox(26*u,7.5*u,1.2*u,.8*u,M('#1c1f22',.6,.1,.2)),0,-12*u,3*u);k.put(g,k.plate(poly([[-5,2.2],[5,2.2],[3.4,-2.2],[-3.4,-2.2]]),.4*u,dark,0),0,-10.6*u,4.2*u)}return g};
 const fan=r=>{const g=new T.Group;g.add(k.cyl(r*u,.4*u,dark));for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=box(r*.72,r*.42,.5,'#17191b');b.position.set(Math.cos(a)*r*.55*u,Math.sin(a)*r*.55*u,1.4*u);b.rotation.set(.4,0,a);g.add(b)}k.put(g,k.cyl(r*.26*u,2*u,'#22262a'),0,0,.6*u);for(const q of [.42,.68,.95])k.put(g,k.ring(r*q*u,(r*q-.9)*u,.8*u,steel),0,0,3.4*u);for(const a of [Math.PI/4,-Math.PI/4]){const b=box(r*2.2,1.1,.8,steel);b.rotation.z=a;k.put(g,b,0,0,3.2*u)}return g};
 /* flat field of six-sided holes: one black mesh that lies on the plate */
 const honey=(rows,x0,px,P,r)=>{const v=[];rows.forEach((y,n)=>{for(let x=x0+(n%2?px/2:0)-px*60;x<240;x+=px)if(inside(x,y,P))for(let i=0;i<6;i++){const a=(i*60+30)*Math.PI/180,b=a+Math.PI/3;v.push(x*u,y*u,0,(x+Math.cos(a)*r)*u,(y+Math.sin(a)*r)*u,0,(x+Math.cos(b)*r)*u,(y+Math.sin(b)*r)*u,0)}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=new T.Mesh(g,k.mat('#020203',{roughness:1,metalness:0,envMapIntensity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return o};

 /* ---- body: floor, roof, sides. Front and back are open, the panels close them ---- */
 {const L=2*ZF,c=q=>k.part('case',q,{zoom:s18?20:16});
  c(put(root,box(BW,1.5,L,grey),0,-HH+.75,0));c(put(root,box(BW,1.5,L,grey),0,HH-.75,0));
  for(const s of [-1,1])c(put(root,box(1.5,H,L,grey),s*(B-.75),0,0));
  put(root,box(BW-4,H-3,2,dark),0,0,ZF-190);put(root,box(BW-4,H-3,2,dark),0,0,ZR+14);
  if(s18){/* fan units under two plates in the roof, close to the back; air openings in the sides */
   for(const x of [105,-105]){k.part('fan18',put(root,box(150,1.6,130,strip),x,HH+.5,ZR+92),{zoom:12,n:[0,1,0]});for(const [a,b] of [[-68,-58],[68,-58]]){const s=cross(2.6);s.rotation.x=-Math.PI/2;k.part('fan18',put(root,s,x+a,HH+1.2,ZR+92+b),{zoom:12,n:[0,1,0]})}}
   for(const s of [-1,1])for(const y of [41,-41])k.part('vents',put(root,box(1,66,34,dark),s*(B+.2),y,ZR+62),{zoom:12,at:[s*(B+1)*u,y*u,(ZR+62)*u]})}}
 /* ---- rack ears, 483 mm over all ---- */
 for(const s of [-1,1]){const w=241.5-B,sh=k.shape(poly([[-w/2,-HH],[w/2,-HH],[w/2,HH],[-w/2,HH]])),ys=s18?[51,-49]:s08?[38.1,-38.1]:[16,-16];for(const y of ys){const h=new T.Path;h.absarc(-2.6*u,y*u,3.4*u,Math.PI/2,Math.PI*1.5);h.absarc(2.6*u,y*u,3.4*u,-Math.PI/2,Math.PI/2);sh.holes.push(h)}k.part('ears',put(F,k.ext(sh,2.5*u,inner,0),s*(B+w/2),0,-2.5),{zoom:s18?14:10})}

 /* ==== back ==== x and y in mm from the left top corner, seen from behind */
 const X=x=>x-B,Y=y=>(s18?82.25:H/2-1.7)-y;
 const slotPlate=(x,y,w,h,v)=>{const g=grp(R,X(x+w/2),Y(y+h/2),0);const q=box(w-.6,h-.6,1.6,blank);g.add(q);for(const s of [-1,1])k.put(g,cross(2.6),v?0:s*(w/2-5)*u,v?s*(h/2-4)*u:0,.8*u);k.part('slots',g,{zoom:s18?14:10})};
 const lab=(f,s,x,y,h=2.1,o={})=>text(f,s,x,y,1,h,o);
 if(s18){
  for(let i=0;i<18;i++)slotPlate(i*20.32,0,20.32,164.5,1);
  {const w=48.4,g=grp(R,X(365.8+w/2),0,0),y=q=>82.25-q;k.part('psuplate',put(g,box(w-.6,164,1.6,pw),0,0),{zoom:12});
   for(const a of [-15,15])for(const b of [3.5,161])k.put(g,cross(2.6),a*u,y(b)*u,.8*u);
   for(const b of [64.7,117])k.part('mains',put(g,iec(),.4,y(b),1),{zoom:8});for(const b of [42.5,95])put(g,k.cyl(1.9*u,.3*u,dark),0,y(b),.9);
   k.part('earth',put(g,k.cyl(4.6*u,3*u,steel),-9.5,y(147),.8),{zoom:7});k.part('earth',put(g,k.cyl(2.2*u,8*u,steel),-9.5,y(147),3),{zoom:7})}
  {const w=20.3,g=grp(R,X(414.4+w/2),0,0),y=q=>82.25-q;k.part('rackctl',put(g,box(w-.4,164,1.6,ctl),0,0),{zoom:11});for(const b of [3.5,161])k.put(g,cross(2.6),0,y(b)*u,.8*u);
   [['REF 1',19.8,'refin'],['REF 1 LOOP',35.6,'refloop'],['REF 2',51.6,'refin'],['REF 2 LOOP',66.9,'refloop']].forEach(([n,q,id])=>{k.part(id,put(g,bnc(),0,y(q),.8),{zoom:7});lab(g,n,0,y(q-8.2),2.1)});
   const s=usb();s.rotation.z=Math.PI/2;k.part('usb',put(g,s,-1.6,y(95),.8),{zoom:6});lab(g,'USB',4.6,y(95),2.1,{rot:Math.PI/2});
   for(const q of [115.8,131]){const j=rj(1);j.rotation.z=Math.PI/2;k.part('eth',put(g,j,0,y(q),.8),{zoom:6})}lab(g,'ETHERNET',0,y(141.6),1.9);
   k.part('reset',put(g,k.cyl(1.6*u,.4*u,dark),-3.6,y(147),.8),{zoom:6});lab(g,'RST',2.6,y(147),1.9);lab(g,'ERC/ERS',0,y(155),1.9)}
 }else{
  const n=s08?4:2,h=20.3;for(let i=0;i<n;i++){slotPlate(0,i*h+1,169,h);slotPlate(171,i*h+1,166,h)}
  const w=95.7,x0=BW-w,g=grp(R,X(x0),Y(1),0),q=(o,a,b,z=.8)=>put(g,o,a,-b,z);
  if(s08){k.part('rackctl',q(box(w-.6,40.2,1.6,ctl),w/2,20.3,0),{zoom:9});q(cross(2.6),87.9,8.3);q(cross(2.6),3.6,32.6);
   k.part('reset',q(k.cyl(1.5*u,.4*u,dark),8.6,14.4),{zoom:6});lab(g,'RESET',8.6,-10.6,2.1);
   k.part('eth',q(rj(1),25.7,12.4),{zoom:6});k.part('eth',q(rj(1),42,12.4),{zoom:6});lab(g,'ETHERNET2',25,-3.4,2.1);lab(g,'ETHERNET1',42.6,-3.4,2.1);
   k.part('usb',q(usb(),66.7,13.9),{zoom:6});lab(g,'USB',66.7,-8.6,2.1);
   [['REF 2 LOOP',19.9,'refloop'],['REF 2',39.2,'refin'],['REF 1 LOOP',58.7,'refloop'],['REF 1',78.6,'refin']].forEach(([t,x,id])=>{k.part(id,q(bnc(),x,32.8),{zoom:7});lab(g,t,x,-23.8,2.1)});lab(g,'ERC/S08',92.6,-26,2.1,{rot:Math.PI/2});
   k.part('psuplate',q(box(w-.6,40.2,1.6,pw),w/2,61,0),{zoom:9});for(const x of [28.1,73.2])k.part('mains',q(iec(),x,61,.8),{zoom:7});for(const x of [4.6,50.6])q(k.cyl(1.9*u,.3*u,dark),x,59,.9)}
  else{k.part('rackctl',q(box(w-.6,40.2,1.6,ctl),w/2,20.3,0),{zoom:8});q(cross(2.6),91.2,9);q(cross(2.6),6.5,32);
   {const d=new T.Group;d.add(box(24,10.6,.8,steel));k.put(d,k.dsub(15.5*u,7*u,9),0,0,.4*u);for(const s of [-1,1])k.put(d,k.cyl(2*u,3*u,steel,{seg:6}),s*9.8*u,0,.4*u);k.part('gpi',q(d,14.2,10.4),{zoom:6})}lab(g,'G.P.I. I/O',14.2,-3,2.1);
   for(const y of [8.4,13.8])k.part('ethled',q(k.cyl(1.4*u,.8*u,'#d9dcd6'),40.9,y),{zoom:6});k.part('eth',q(rj(),52.3,11),{zoom:6});lab(g,'ETHERNET',52.3,-3,2.1);
   k.part('refin',q(bnc(),19.6,31),{zoom:6});k.part('refloop',q(bnc(),38.1,31),{zoom:6});lab(g,'REF. IN',19.6,-22,2.1);lab(g,'REF. LOOP',38.1,-22,2.1);
   {const f=new T.Group;f.add(k.cyl(5.6*u,3*u,black));k.put(f,k.cyl(4.3*u,1.6*u,'#c9ccca'),0,0,2.6*u);const b=box(7,1.3,.3,dark);b.rotation.z=-Math.PI/4;k.put(f,b,0,0,4.2*u);k.part('fuse',q(f,55,31),{zoom:6})}lab(g,'FUSE',55,-22,2.1);
   const i=iec(0);i.rotation.z=Math.PI/2;k.part('mains',q(i,75.6,20,.8),{zoom:6});lab(g,'RRC/S04',92.4,-28,2.1,{rot:Math.PI/2})}}

 /* ==== control panel on the inside of the lid. f: x to the right, y towards the hinge side, z out of the plate ==== */
 const panel=(f,x,y,w,h)=>{const g=grp(f,x,y,0);k.part('panel',put(g,k.rbox(w*u,h*u,1.6*u,1.5*u,M('#3f4549',.5,.2,.3)),0,0,0),{zoom:7,n:[0,0,1]});
  const dw=78,dh=17,s=k.screen(dw*u,dh*u,936,(c,W,Hh,st)=>{c.fillStyle='#0e3b46';c.fillRect(0,0,W,Hh);c.font='600 78px "Courier New",monospace';c.fillStyle='#bff3f5';c.textBaseline='middle';(st?.lcd||['[No Alarms]','']).forEach((t,i)=>c.fillText(t,24,Hh*(.29+i*.44)))});
  const sx=-12;k.part('display',put(g,s,sx,0,1.75),{zoom:6,n:[0,0,1]});put(g,k.frame((dw+4)*u,(dh+4)*u,2.2*u,1.8*u,.8*u,black),sx,0,.4);
  const a=grp(g,sx+dw/2+22,0,1.6);a.add(k.cyl(12*u,.5*u,M('#8b9093',.5,.2,.3)));[['up',0],['left',1],['down',2],['right',3]].forEach(([id,i])=>{const sh=new T.Shape,r=11*u,t=.12;sh.absarc(0,0,r,Math.PI/4+t,Math.PI*3/4-t);sh.lineTo(0,1.6*u);const b=new T.Group;b.add(k.ext(sh,2*u,M('#d3d6d6',.5,.1,.4),.01));k.put(b,k.plate(poly([[-2.6,-1.8],[2.6,-1.8],[0,2.6]]),.2*u,'#101214',0),0,7.2*u,2.02*u);b.rotation.z=i*Math.PI/2;k.part('k'+id,k.put(a,b,0,0,.5*u),{zoom:5.5,press:.03,n:[0,0,1]})})};

 /* ==== front, closed (SFR18 and SFR08 only) ==== */
 if(!s04){const S=.3076,V=s18?.329:.314,y0=s18?437:160,XX=x=>(x-810)*S,YY=y=>HH-(y-y0)*V,g=k.extra('open',grp(root,0,0,ZF+LID),true),W=241.5,P=p=>p.map(([x,y])=>[XX(x),YY(y)]);
  const nt=s18?[545,562,640,660]:[262,276,336,350],yb=YY(s18?912:405),yt=YY(s18?480:198),N=nt.map(YY);
  const out=[[-W,yb],[W,yb],[W,N[3]],[W-11,N[2]],[W-11,N[1]],[W,N[0]],[W,yt],[-W,yt],[-W,N[0]],[-W+11,N[1]],[-W+11,N[2]],[-W,N[3]]];
  k.part('lid',put(g,k.plate(poly(out),3*u,face,.01),0,0,-3),{zoom:s18?18:15});
  {const t=box(W*2,HH-yt,2.6,strip);t.rotation.x=-.22;k.part('lid',put(g,t,0,(HH+yt)/2,-2.6),{zoom:18})}
  k.part('lid',put(g,box(W*2-5,yb+HH,3,low),0,(yb-HH)/2,-5),{zoom:18});
  for(const s of [-1,1])k.part('lid',put(g,box(3,H-6,LID-4,face),s*(W-14),0,-LID/2-1),{zoom:18});k.part('lid',put(g,box(W*2-30,2,LID-4,face),0,HH-3,-LID/2-1),{zoom:18});
  put(g,box(W*2-30,H-8,1,dark),0,0,-LID+3);
  const poly18=[[180,545],[492,545],[530,622],[1100,622],[1140,545],[1447,545],[1492,625],[1492,800],[1447,882],[180,882],[137,800],[137,625]],poly08=[[180,212],[497,212],[552,312],[1068,312],[1122,212],[1447,212],[1482,300],[1482,330],[1447,395],[1200,395],[1190,374],[420,374],[410,395],[175,395],[140,330],[140,300]];
  const rows=s18?[...Array(17)].map((_,i)=>555+i*19.7):[...Array(9)].map((_,i)=>222+i*20.1);
  k.part('grille',put(g,honey(rows.map(YY),XX(192),23.4*S,P(s18?poly18:poly08),3.35),0,0,.12),{zoom:14,n:[0,0,1]});
  for(const [x,y] of s18?[[110,494],[1507,494],[112,893],[1507,890]]:[[148,236],[1470,234],[148,371],[1470,369]])put(g,k.screw(2.6*u),XX(x),YY(y),0);
  if(s18){const l=new T.Group;l.add(k.cyl(5.4*u,3*u,black));const b=box(9,1.3,.3,dark);b.rotation.z=.8;k.put(l,b,0,0,3*u);k.part('lock',put(g,l,XX(809),YY(461),-.4),{zoom:9})}
  [['ERROR','error'],['PSU1','psuled'],['PSU2','psuled']].forEach(([t,id],i)=>{const y=YY((s18?528:237)+i*21);k.part(id,put(g,k.cyl(1.5*u,.5*u,'#0b0c0d'),XX(611),y,0),{zoom:6});const q=k.text(t,{h:2.5*u});const w=t=='ERROR'?10:7.6;put(g,q,XX(603)-w/2,y,.3)});
  text(g,'SYNAPSE   '+m.toUpperCase(),XX(806),YY(s18?897:391),.3,4.6)}

 /* ==== front, open ==== */
 {const g=s04?grp(root,0,0,ZF):k.extra('open',grp(root,0,0,ZF)),G=(id,q,o={})=>k.part(id,q,{zoom:s18?12:10,...o});
  const card=(x,y,rot)=>{const c=grp(g,x,y,-6);if(rot)c.rotation.z=Math.PI/2;/* length runs along x */const L=s18?136:rot?0:130;c.add(k.put(c,box(L,1.6,170,pcb),0,0,-87*u));const gl=s18?78:92,gx=(L-gl)/2;k.put(c,box(gl,6,7,grip),gx*u,0,0);k.put(c,box(gl*.52,6.2,.4,'#d9dbdb'),(gx-gl*(s18?-.05:.1))*u,0,3.6*u);G('card',c)};
  if(s18){const q=.3086,XX=x=>(x-1031)*q,YY=y=>88-(y-118)*(176/532);
   G('case',put(g,box(BW,YY(122)-YY(167),3,strip),0,YY(144),-2));for(const x of [418,675,1032,1375,1654]){put(g,k.cyl(5*u,2.4*u,x==1032?steel:low),XX(x),YY(146),-.5)}
   G('case',put(g,box(BW,YY(603)-YY(650),3,strip),0,YY(626),-2));
   for(let i=0;i<18;i++){const c=grp(g,-142+i*19.9,(YY(167)+YY(600))/2,-8);k.put(c,box(1.6,YY(167)-YY(600),170,pcb),0,0,-86*u);k.put(c,box(6.6,YY(303)-YY(556),8,grip),0,(YY(430)-(YY(167)+YY(600))/2)*u,0);k.put(c,box(6.8,YY(340)-YY(478),.4,'#d9dbdb'),0,(YY(409)-(YY(167)+YY(600))/2)*u,4.1*u);G('card',c)}
   {const b=grp(g,XX(1136),YY(580),1);k.put(b,k.rbox((1715-557)*q*u,15*u,4*u,1*u,inner),0,0,-3*u);for(const x of [725,1458]){k.put(b,box(17,2.6,3,black),(XX(x)-XX(1136))*u,-6*u,1.4*u);k.put(b,box(6,6,3,black),(XX(x)-XX(1136))*u,-2.4*u,1.4*u)}G('bar',b)}
   [168,386].forEach((y,i)=>{const w=61.7,h=71,c=grp(g,XX(440),YY(y)-h/2,-4),p=(o,x,yy,z=1.5)=>put(c,o,XX(x)-XX(440),(h/2)-(yy-168)*.3308,z);c.add(box(w,h-1,3,M('#24282c',.55,.25,.3)));k.put(c,box(w-2,h-3,200,black),0,0,-103*u);
     p(fan(17),405,243);text(c,'POWER',XX(490)-XX(440),h/2-(194-168)*.3308,1.7,2.4);for(const yy of [219,267])p(k.cyl(1.6*u,.8*u,'#6f7d1c'),496,yy);text(c,'SMP',XX(500)-XX(440),h/2-(313-168)*.3308,1.7,3.6);p(box(33,13,1,M('#3a3f44',.55,.2,.3)),450,362);for(const [x,yy] of [[521,190],[361,366],[526,366]])p(k.screw(2.2*u),x,yy);G('psu',c);
     const kn=new T.Group;kn.add(k.cyl(6.6*u,9*u,black));k.put(kn,k.cyl(5.6*u,1*u,M('#22262a',.6,.1,.2)),0,0,9*u);G('pal',p(kn,365,330),{zoom:8})});
   /* lid, folded down on its hinge */
   const l=grp(g,0,-88+4,6);l.rotation.x=-Math.PI/2;/* y points back to the frame, z up */
   k.part('lid',put(l,box(483,170,2,inner),0,-88,-3),{zoom:18,n:[0,0,1]});for(const s of [-1,1])k.part('lid',put(l,box(3,170,17,inner),s*232,-88,-11),{zoom:18});k.part('lid',put(l,box(483,3,20,face),0,-173,-13),{zoom:18});k.part('lid',put(l,box(483,172,3,face),0,-88,-21),{zoom:18});k.part('lid',put(l,box(440,2,5,inner),0,-160,0),{zoom:18});
   {const c=new T.Group;c.add(box(14,16,4,steel));k.part('lock',put(l,c,0,-166,1),{zoom:9,n:[0,0,1]})}
   panel(l,0,-128,183,30);
   for(const s of [-1,1]){const a=new T.Vector3(s*229*u,YY(487)*u,3*u),b=new T.Vector3(s*233*u,-82*u,122*u),d=b.clone().sub(a),r=k.mesh(new T.CylinderGeometry(1.3*u,1.3*u,d.length(),12),black);r.position.copy(a).addScaledVector(d,.5);r.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());k.part('lid',(g.add(r),r),{zoom:18});put(g,k.cyl(2.6*u,3*u,black),s*229,YY(487),0)}
  }else{
   const q=.3086,XX=x=>(x-1031)*q,ys=s08?[23.5,4,-15.5,-35.5]:[9.5,-11];
   for(const y of ys){card(-42.5,y);card(128,y)}
   for(const x of [674,1112,1229,1662])put(g,box(1.4,H-9,140,inner),XX(x),0,-74);
   if(s08){const c=grp(g,XX(1171),0,-3);k.put(c,box(XX(1228)-XX(1115)-1,H-6,2,black),0,0,0);k.put(c,box(2,H-6,150,M('#34383c',.5,.2,.3)),(XX(1190)-XX(1171))*u,0,-74*u);k.put(c,box(1.6,H-5,1,pcb),(XX(1187)-XX(1171))*u,0,1.4*u);k.put(c,box(9,38,1.4,'#8d9194'),(XX(1171)-XX(1171)-1)*u,0,1.2*u);G('fan08',c)}
   for(const [i,y] of (s08?[[0,21],[1,-19]]:[[0,0]])){const w=XX(668)-XX(360),h=s08?35:39,c=grp(g,XX(514),y,-4);c.add(box(w,h,3,M('#4b5055',.5,.25,.3)));k.put(c,box(w-2,h-2,180,black),0,0,-92*u);
    if(s08){k.put(c,box(19,h,2,'#7f8488'),(-w/2+10)*u,0,1.8*u);text(c,'SMP',-w/2+39,h/2-8,1.7,4);k.put(c,box(42,11,3,'#1d5f80'),(XX(532)-XX(514)+0)*u,-6*u,2*u);k.put(c,box(37,6.5,1,'#c9cccc'),(XX(532)-XX(514))*u,-6*u,3.6*u);for(const x of [617,637])k.put(c,k.cyl(2.2*u,1*u,'#17191b'),(XX(x)-XX(514))*u,-9*u,1.5*u);k.put(c,box(8,26,3,'#d4d6d6'),(XX(652)-XX(514))*u,0,2*u)}G('psu',c)}
   /* lid: pulled out on two rails, then folded flat */
   const zl=LID+2,l=grp(g,0,-HH+3,zl);l.rotation.x=-Math.PI/2;const D=H;
   for(const s of [-1,1])k.part('lid',put(g,box(2,H*.34,zl+30,inner),s*(B-8),-HH+H*.2,zl/2-8),{zoom:16});
   k.part('lid',put(l,box(456,D,2,s08?M('#6d7174',.5,.3,.4):inner),0,-D/2,-2),{zoom:16,n:[0,0,1]});k.part('lid',put(l,box(483,D+2,3,s08?face:grey),0,-D/2,-12),{zoom:16});for(const s of [-1,1])k.part('lid',put(l,box(2.4,D,10,s08?face:inner),s*227,-D/2,-7),{zoom:16});
   panel(l,-14,-D/2-(s08?6:0),150,s08?32:30);
   if(s08){const pts=[[XX(532),15,2],[XX(532),12,14],[XX(528),-22,24],[XX(522),-HH+5,zl-2],[XX(515),-HH+4,zl+14]].map(p=>new T.Vector3(...p.map(v=>v*u))),cv=new T.CatmullRomCurve3(pts),n=40,v=[],id=[];for(let i=0;i<=n;i++){const p=cv.getPoint(i/n);v.push(p.x-16*u,p.y,p.z,p.x+16*u,p.y,p.z);if(i<n){const a=i*2;id.push(a,a+2,a+1,a+1,a+2,a+3)}}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(id);ge.computeVertexNormals();const r=k.mesh(ge,k.mat('#d8dad9',{side:T.DoubleSide,roughness:.7}));g.add(r);G('flat',r,{zoom:8,at:pts[2].toArray()})}
  }}
 return root;
};
