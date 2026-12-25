/* CCU-890 in millimetres from the dimension drawing (manual page 7), the front views (pages 11 and 14) and the rear view (page 17). Made from ../ikegami-ccu970/body.js: the case, control panel and connector panel are the same. Scale: 1 unit = 36 mm.
   Front: x from the left ear, y from the top. Rear: the same, seen from the rear. Depth: 0 is the back of the rack ears, + is forwards. */
window.CCU890_BODY=k=>{
 const T=k.T,q=1/36,W=482.6,H=132.6,Z0=214,RP=RackParts(k,q),{G,NI,GOLD,at:put,bx,rb,cy,ring,tx,screw,bnc,ds}=RP;
 const CASE=k.mat('#6d716f',{roughness:.42,metalness:.6}),LID=k.mat('#747876',{roughness:.4,metalness:.6}),IVO=k.mat('#a8a69a',{roughness:.6}),PAN=k.mat('#6f7577',{roughness:.6}),SUB=k.mat('#646a6d',{roughness:.6}),BLK=k.mat('#0a0b0c',{roughness:.65}),PLT=k.mat('#7d817e',{roughness:.42,metalness:.55}),PWR=k.mat('#5f686b',{roughness:.6}),YEL=k.mat('#857a45',{roughness:.45,metalness:.5}),INK='#101315',DIM='#d5dbd8';
 const F=k.face(null,'left',-W/2*q,H/2*q,Z0*q),R=k.face(null,'right',W/2*q,H/2*q,(Z0-453.6)*q),TOP=k.face(null,'top',-W/2*q,H/2*q,Z0*q);
 const at=(f,o,x,y,z=0)=>put(f,o,x,-y,z),mid=(f,o,x0,x1,y0,y1,z=0)=>at(f,o,(x0+x1)/2,(y0+y1)/2,z);
 const path=(p,x0,y0,x1,y1)=>{p.moveTo(x0*q,-y0*q);p.lineTo(x1*q,-y0*q);p.lineTo(x1*q,-y1*q);p.lineTo(x0*q,-y1*q);p.closePath()},hole=(s,...a)=>{const p=new T.Path;path(p,...a);s.holes.push(p)},poly=(l,d,m)=>RP.pl(l.map(([x,y])=>[x,-y]),d,m);
 const world=(w,h,d,m,x,y,z)=>{const o=k.box(w*q,h*q,d*q,m);k.put(k.scene,o,(x-W/2)*q,(H/2-y)*q,(Z0+z)*q);return o};
 const lab=(f,s,x,y,h=2,z=.1,o)=>at(f,tx(s,h,{color:INK,...o}),x,y,z),line=(f,x0,x1,y0,y1,z=.02,m=INK)=>mid(f,bx(Math.max(.35,x1-x0),Math.max(.35,y1-y0),.06,m),x0,x1,y0,y1,z);
 /* ---- case ---- */
 world(433,1.4,453,CASE,W/2,131.6,-227);for(const x of [24.8,457.8])world(1.4,129,453,CASE,x,66.5,-227);
 {const p=(a,b)=>put(TOP,bx(433,b-a-.6,1.5,LID),W/2,(a+b)/2,-2);p(0,30.8);p(30.8,421.6);p(421.6,453.6);for(const x of [31,452])for(const y of [55.9,226.4,396.6])put(TOP,screw(3.2,NI,1.6),x,y,-.6)}
 for(const m of [0,1]){const X=x=>m?W-x:x,side=m?'rear':'front';world(1.6,123,440,PLT,X(16.9),69,-232);world(8,1.4,440,PLT,X(20.6),7.6,-232);world(8,1.4,440,PLT,X(20.6),130.4,-232);
  /* fixed rail and the sliding bracket for the back of the rack */
  const f=k.face(null,side,(X(16)-W/2)*q,H/2*q,Z0*q),u=z=>m?z:-z;
  const rail=new T.Shape,A=(z,y)=>[u(z)*q,-y*q];const pl=(l,d,mt,holes)=>{const s=new T.Shape;l.forEach((p,i)=>i?s.lineTo(...A(...p)):s.moveTo(...A(...p)));s.closePath();for(const [a,b,y] of holes||[]){const h=new T.Path,r=2.5;h.moveTo(...A(a+r,y-r));h.lineTo(...A(b-r,y-r));h.lineTo(...A(b,y-r*.3));h.lineTo(...A(b,y+r*.3));h.lineTo(...A(b-r,y+r));h.lineTo(...A(a+r,y+r));h.lineTo(...A(a,y+r*.3));h.lineTo(...A(a,y-r*.3));h.closePath();s.holes.push(h)}return k.ext(s,d*q,mt,.004)};
  f.add(pl([[50.4,38.8],[330,38.8],[330,98.8],[50.4,98.8]],.6,CASE));const o=pl([[237,37],[479,37],[479,106.4],[237,106.4],[232,101.5],[232,42]],1.6,PLT,[244.6,315,385].flatMap((a,i)=>[49,93.8].map(y=>[a,[309.7,380,449.5][i],y])));f.add(o);o.position.z=.7*q;
  for(const z of [318,378.4,438.2])for(const y of [34.8,108.4])at(f,rb(20,3.4,4,.6,NI),u(z),y,0);for(const y of [49,93.8])at(f,cy(3.4,2.4,NI),u(438.6),y,2.4);at(f,bx(8,68,1,NI),u(438.6),71.6,2.2);
  {const n=[[0,37.5],[16,37.5],[16,107],[0,107],[0,97.6],[10.2,97.6],[13.7,95.6],[13.7,93],[10.2,90.8],[0,90.8],[0,53.4],[10.2,53.4],[13.7,51.2],[13.7,48.6],[10.2,46.6],[0,46.6]].map(([a,b])=>[X(a),b]);at(F,poly(m?n:n.reverse(),1.6,PLT),0,0,-480)}
 }
 k.part('rails',world(.1,.1,.1,PLT,14,71,-356),{n:[-1,0,0],zoom:14});
 /* ---- rack ears ---- */
 {const e=G();for(const m of [0,1]){const X=x=>m?W-x:x,s=new T.Shape;path(s,X(.4),.4,X(18.8),132.2);for(const y of [37.7,94.9]){const h=new T.Path;h.absarc((X(8.8)-1.5)*q,-y*q,3.5*q,Math.PI/2,Math.PI*1.5);h.absarc((X(8.8)+1.5)*q,-y*q,3.5*q,-Math.PI/2,Math.PI/2);h.closePath();s.holes.push(h)}for(const [y,r] of [[50.4,3.5],[82.1,2.6]]){const h=new T.Path;h.absarc(X(8.8)*q,-y*q,r*q,0,Math.PI*2);s.holes.push(h)}
   at(e,k.ext(s,4*q,IVO,.01),0,0,2);at(e,rb(18.2,40.2,17,2.5,IVO,.04),X(9.5),66,5.4);const kn=k.knob(7.9*q,8.6*q,{n:40,m:NI,mark:0});at(e,kn,X(8.8),66,22.2);at(e,bx(1.8,14.4,.4,'#1c1f21'),X(8.8),66,30.7)}
   F.add(e);k.part('ears',e,{at:[8.8*q,-66*q,22*q],zoom:9})}
 /* ---- front cover, comes straight off ---- */
 const D=G();F.add(D);{const C=G();D.add(C);const s=new T.Shape;path(s,19,1,463.6,131.4);{const h=new T.Path,[a,b,c,d]=[288,433,37.7,113.4],r=4;h.moveTo((a+r)*q,-c*q);h.lineTo((b-r)*q,-c*q);h.quadraticCurveTo(b*q,-c*q,b*q,-(c+r)*q);h.lineTo(b*q,-(d-r)*q);h.quadraticCurveTo(b*q,-d*q,(b-r)*q,-d*q);h.lineTo((a+r)*q,-d*q);h.quadraticCurveTo(a*q,-d*q,a*q,-(d-r)*q);h.lineTo(a*q,-(c+r)*q);h.quadraticCurveTo(a*q,-c*q,(a+r)*q,-c*q);s.holes.push(h)}
  for(let j=0;j<13;j++)for(let i=0;i<29;i++){const x=35.2+8*i,y=15+7.99*j;if(j<2&&i<18)continue;hole(s,x,y,x+4.6,y+4.5)}
  at(C,k.ext(s,1.6*q,IVO,.004),0,0,23);
  for(const [a,b,c,d] of [[19,463.6,1,2.4],[19,463.6,130,131.4],[19,20.4,1,131.4],[462.2,463.6,1,131.4]])mid(C,bx(b-a,d-c,18.4,IVO),a,b,c,d,13.8);
  for(const [a,b,c,d] of [[287,434,36.5,37.7],[287,434,113.4,114.6],[286.8,288,37,114],[433,434.2,37,114]])mid(C,bx(b-a,d-c,13,IVO),a,b,c,d,16.5);
  {const p=new T.Shape;path(p,34.8,8.8,175.8,54.7);for(let j=2;j<5;j++)for(let i=0;i<18;i++){const x=35.2+8*i,y=15+7.99*j;hole(p,Math.max(x,35),y,Math.min(x+4.6,175.6),y+4.5)}at(C,k.ext(p,.3*q,k.mat('#59666d',{roughness:.6}),0),0,0,24.7)}lab(C,'C C U - 8 9 0',75.8,19.8,8.6,25.2,{color:'#eef1ef',bold:1});
  mid(C,bx(240,108,.4,'#0c0e10'),30,270,12,122,8);k.part('cover',C,{at:[160*q,-80*q,25*q],zoom:17})}
 /* ---- control panel behind the cover ---- */
 const PZ=12.5,P=G();at(F,P,0,0,PZ);
 {const s=new T.Shape;path(s,266.8,9.5,456.8,124.4);for(const x of [279.2,439.5])hole(s,x,74.4,x+4.7,107.2);at(P,k.ext(s,2*q,PAN,.004),0,0,-2);for(const x of [281.6,441.8])at(P,bx(6,36,.4,BLK),x,91,-3);
  mid(F,bx(1.4,114,170,CASE),266,266,9,123,-76);mid(F,bx(191,1.4,14,CASE),266,457,9,9,5);mid(F,bx(191,1.4,14,CASE),266,457,125,125,5);
  const sp=[[285,30.4],[336,30.4],[336,59.7],[340.4,63.6],[352.3,63.6],[356.5,67.8],[356.5,122.8],[285,122.8]];at(P,poly(sp.slice().reverse(),1,SUB),0,0,0);
  for(const [x,y,r] of [[270.6,28.2,3.9],[280.7,22.2,3.5],[443.8,22.2,3.5],[452.8,28.2,3.9],[270.6,116.6,3.9],[280.7,112.4,3.5],[443.8,112.4,3.5],[452.8,116.6,3.9]])at(P,screw(r,NI),x,y,0);for(const [x,y] of [[289.2,34.4],[332.5,34.4],[289.2,119.3],[352.7,119.3]])at(P,screw(2.7,NI),x,y,1);
  const z=.1,zs=1.1;
  lab(P,'TALLY',311.2,42.2,2.6,zs);for(const [id,x,c] of [['tr',301.8,'#7c2f2c'],['tg',320.8,'#2f5e42']]){const g=G();at(g,rb(6.4,3.8,1.2,.3,BLK),0,0);at(g,rb(5.6,3,.5,.2,c,.004),0,0,1);at(P,g,x,47.6,1);k.part(id,g,{zoom:5})}
  const led=(id,xs,c,r=1.75,y=52.1)=>{const g=G(),mx=xs.reduce((a,b)=>a+b,0)/xs.length;xs.forEach((x,i)=>{at(g,cy(r,.8,[].concat(c)[i]||c[0],{top:r*.7}),x-mx,0);at(g,ring(r+.35,r,.5,'#3a4042'),x-mx,0)});at(P,g,mx,y,0);k.part(id,g,{zoom:xs.length>1?6:4.5});return g};
  led('opt',[343.2,350.2,357.2,364.2],['#74403c','#75683a','#3d6249','#3d6249']);led('norm',[381.2],['#3d6249']);led('open',[391.7],['#74403c']);led('short',[402.2],['#74403c']);led('fanal',[419.2],['#74403c']);
  lab(P,'CABLE',373,42.2,2.4,z);line(P,343.2,365.2,42,42.4);line(P,380.2,402,42,42.4);lab(P,'FAN ALARM',419.3,42.2,2.4,z);lab(P,'OPTICAL LEVEL',353.7,47.2,2.4,z);lab(P,'NORMAL',379.2,47.2,2.4,z);lab(P,'OPEN',391.7,47.2,2.4,z);lab(P,'SHORT',403.4,47.2,2.4,z);
  const tog=(id,x,y,g0)=>{const g=G();at(g,rb(4.2,8.2,.6,2,BLK),0,0);const l=cy(1.3,6.4,k.mat('#bfc4c3',{metalness:.6,roughness:.35}),{top:1.7});l.rotation.x=g0;at(g,l,0,0,.3);at(P,g,x,y,1);k.part(id,g,{press:1,zoom:5})};
  tog('mic',301.7,62.1,0);tog('priv',320.7,62.1,-.35);lab(P,'MIC',301.7,55.8,2.4,zs);lab(P,'INCOM',320.6,55.8,2.4,zs);lab(P,'ON',307.4,59.4,1.9,zs);lab(P,'OFF',308,62.2,1.9,zs);lab(P,'PTT',307.8,64.9,1.9,zs);lab(P,'PRIV',327.3,59.4,1.9,zs);lab(P,'COMM',328.4,64.9,1.9,zs);
  lab(P,'CALL',301.7,69.1,2.4,zs);{const g=G();at(g,cy(6.4,2,'#17191a',{top:6}),0,0);at(g,cy(4.8,3.4,'#0d0e0f',{top:4.4}),0,0,1);at(P,g,301.8,77.6,1);k.part('call',g,{press:1,zoom:5})}
  lab(P,'PHONE',320.6,69.4,2.4,zs);{const g=G();g.add(k.knob(5.4*q,9*q,{n:16,m:'#15171a'}));at(P,g,320.7,77.6,1);k.part('phone',g,{turn:1,zoom:5})}
  {const g=G(),m=k.mat('#8b8f8d',{metalness:.55,roughness:.4});at(g,rb(29.9,25,2,1.4,m),0,0);at(g,ring(9.9,8.2,3,m),-.1,0,1.8);at(g,ring(7.5,7,4,'#1a1d1f'),-.1,0,1.8);at(g,cy(7,.4,'#07080a'),-.1,0,2);at(g,bx(4,4.4,3.4,m),11.4,0,1.8);at(g,rb(5.8,10,4.4,1.6,m,.02),16.3,0,1.8);at(g,screw(2.4,NI),11.7,-9,2);at(g,screw(2.4,NI),-11.5,9,2);at(P,g,311.2,99.6,1);k.part('incom',g,{zoom:7})}
  /* power */
  lab(P,'POWER',384.4,65.1,2.5,z);line(P,392.3,411.4,64.8,65.2);lab(P,'MAIN',414.2,60.2,2.5,z);line(P,383.9,384.4,67.8,73);lab(P,'HEAD',374.1,77.6,2.5,z);line(P,383.9,384.4,82,84.2);
  {const lamp=(id,x,y,r)=>{const g=G();at(g,ring(r+.6,r,1,NI),0,0);at(g,cy(r,2,'#3d6249',{top:r*.75}),0,0);at(P,g,x,y,0);k.part(id,g,{zoom:5})};lamp('mainl',414.3,65,2.75);lamp('headl',384.2,77.6,4.3)}
  mid(P,rb(31.1,26,1.2,3,BLK),361.2,392.3,84.2,110.2,0);for(const [id,x,a,b] of [['lr',369.3,'REMOTE','LOCAL'],['headsw',384.3,'ON','OFF']]){const g=G();at(g,rb(12.1,18.2,.4,3.6,'#24282a'),0,0);at(g,rb(4.2,8.2,.4,2,'#050506'),0,0,.3);const l=cy(1.5,8,k.mat('#c3c8c7',{metalness:.6,roughness:.35}),{top:2});l.rotation.x=.3;at(g,l,0,.4,.4);at(P,g,x,97.1,1.2);k.part(id,g,{press:1,zoom:5});lab(P,a,x,86.4,1.9,1.4,{color:'#eef1ef'});lab(P,b,x,108,1.9,1.4,{color:'#eef1ef'})}
  {mid(P,rb(30.2,40,2,2,BLK),399.2,429.4,72.2,112.2,0);const g=G();at(g,k.frame(22*q,26.2*q,2*q,1.2*q,.6*q,'#1d2022'),0,0);const a=bx(19.4,3.2,3.4,'#26292b');at(g,a,0,-10.6,0);const b=bx(19.4,20.6,5,'#121415');b.rotation.x=.12;at(g,b,0,1.4,-1);at(P,g,414.3,92.1,2);k.part('main',g,{press:1,zoom:7});lab(P,'ON',414.3,75.8,3.4,2.2,{color:'#eef1ef'});lab(P,'OFF',414.3,108.2,3.4,2.2,{color:'#eef1ef'})}
  /* fuses, hidden by the cover */
  lab(P,'AC250V T5A',366,18,1.9,z);lab(P,'HEAD',373,20.8,2.4,z);line(P,348.6,367,20.3,20.7);line(P,379,393,20.3,20.7);lab(P,'AC220-240V : AC250V T5A',408,17.6,1.9,z);lab(P,'AC100-117V : AC250V T10A',408,20,1.9,z);lab(P,'CCU',409,22.6,2.2,z);lab(P,'MAIN',409,25.2,2.2,z);
  const fuse=(g,x,y,r,r2)=>{at(g,cy(r,2,'#17191b',{top:r*.94}),x,y);at(g,cy(r2,4.6,'#0e1011',{top:r2*.94}),x,y,1.6);at(g,bx(r2*1.35,1.3,.3,'#4a5053'),x,y,6.1)};
  {const g=G();[[348.6,30.5,6.8,4.5,'4',348.4,22.4],[365.2,30.5,6.8,4.5,'3',365.2,22.4],[379.6,31.8,5.3,4.6,'2',379.8,25.2],[392.9,31.8,5.3,4.6,'1',392.8,25.2]].forEach(([x,y,r,r2,n,a,b])=>{fuse(g,x-371,31-y,r,r2);lab(P,n,a,b,2.2,z)});at(P,g,371,31,0);k.part('fhead',g,{zoom:7});const m=G();fuse(m,0,0,5.3,4.6);at(P,m,409,31.8,0);k.part('fmain',m,{zoom:5})}}
 /* ---- modules behind the cover ---- */
 {const pcb='#2d4434',HD=k.mat('#8f9795',{roughness:.5}),cage=k.mat('#606564',{roughness:.45,metalness:.55});
  mid(F,bx(242,120,1,BLK),25,266,6,126,-320);mid(F,bx(240,8.2,3,cage),25.6,265,10,18.2,4);mid(F,bx(240,5,3,cage),25.6,265,121.2,126,4);mid(F,bx(1.4,112,300,cage),26,26,10,122,-150);
  const id=['pulse','sdret','hdret','trx','hdproc','sdproc','auxa'],nm=['PULSE','SDTV RET','HDTV RET','TRX','HDTV PROC','SDTV PROC','AUX-A'],bd=[43.9,63.2,82.8,102.3,122,141.7,161.3];
  [33.45,52.8,72.4,91.9,111.5,131,150.9].forEach((x,i)=>{const g=G(),X=v=>v-x,p=(o,x0,x1,y0,y1,z)=>put(g,o,(x0+x1)/2-x,71-(y0+y1)/2,z);
   const b=bd[i];p(bx(1.6,95,290,pcb),b-.8,b-.8,24,119,-146);for(let j=0;j<4;j++)p(bx(3.4,14,30,'#17191b'),b-3.2,b-3.2,40+j*18,54+j*18,-60-(j*47)%120);p(bx(4.4,75,3,cage),b-6.5,b-1.8,34.2,109,-4);
   p(rb(7.3,45.4,9,1,HD,.02),x-3.65,x+3.65,18.2,63.6,1);p(bx(7.3,.4,.1,'#4c5351'),x-3.65,x+3.65,52,52,10);p(rb(4.3,60.6,6,1,HD,.02),x-1.9,x+2.4,63.8,124.3,1);
   const t=tx(nm[i],2.6,{color:INK});t.rotation.z=-Math.PI/2;p(t,x+.25,x+.25,nm[i].length>9?108:110,nm[i].length>9?108:110,7.2);
   at(F,g,x,71,5);k.part(id[i],g,{at:[0,20*q,10*q],zoom:13,az:-.1});g.userData.p=p});
  const box=(id,x0,x1,y0,y1,f,o={})=>{const g=G();f(g,x1-x0,y1-y0);mid(F,g,x0,x1,y0,y1,5);k.part(id,g,{zoom:4.5,az:.24,...o})};
  /* positions from the drawing of the module group, page 14 */
  box('genl',37.4,43.5,45,48.8,(g,w,h)=>{at(g,bx(w,h,3,'#dcdad0'),0,0);at(g,cy(1.5,1.4,'#3d6249'),.9,0,3)});
  box('netid',37.4,44.9,50.9,73.2,(g,w)=>{for(const s of [6.05,-6.05]){at(g,rb(w,10.2,6,.4,'#dcdad0'),0,s);at(g,ring(3,2.6,.2,INK),-.5,s,6);at(g,cy(2.4,.5,'#c9c4b4'),-.5,s,6);at(g,bx(4,.6,.2,INK),-.5,s,6.5);for(let i=0;i<16;i++){const a=i/16*Math.PI*2,t=bx(.9,.2,.1,INK);t.rotation.z=a;at(g,t,-.5+Math.cos(a)*3.55*(Math.cos(a)<-.95?.8:1),s+Math.sin(a)*3.9,6)}}});
  for(const [i,y] of [['msw',74],['ssw',85.2]])box(i,37,42.1,y,y+9.1,(g,w,h)=>{at(g,rb(w,h,4,.3,'#202426'),0,0);at(g,cy(2.2,3,'#c9c4b4'),0,0,3.8)},{press:1});
  box('cpsw',37,39.4,95.6,106.2,(g,w,h)=>{at(g,bx(w,h,4,'#1d2022'),0,0);at(g,bx(2,1.3,1.6,'#d9d7cc'),.9,6.6,4)});
  box('tp',37.4,39.2,109.4,115.1,g=>{for(const s of [-1.85,1.85])at(g,ring(1,.55,3,GOLD),0,s)});
  for(const [i,x] of [['sdtp',55.9],['hdtp',75.4]])box(i,x,x+1.6,78,99.6,g=>{for(let j=0;j<6;j++)at(g,bx(1.6,2.2,3,GOLD),0,9.45-j*3.78)});
  for(const [i,y] of [['trxhd',48.6],['trxfd',53.6]])box(i,95.8,98,y-1,y+1,g=>{at(g,bx(2.2,1,3,GOLD),0,0)});
  box('trxdc',95.8,98.8,57.4,79,g=>{for(let j=0;j<5;j++)at(g,bx(3,1,3,GOLD),0,9.65-j*4.82)});
  box('qtvv',95.1,99.7,82.8,107.4,(g,w)=>{for(const y of [85.2,91.1,99.1,105]){const m=95.1-y;at(g,bx(w,4.6,3,'#3f6fa0'),0,m);at(g,cy(1.5,1,'#d9d7cc'),0,m,3);at(g,bx(2,.4,.2,INK),0,m,4)}});
  box('dcind',115.8,120.6,69.3,97.2,(g,w)=>{for(let j=0;j<6;j++){at(g,bx(w,4.3,2.6,'#dcdad0'),0,11.65-j*4.66);at(g,cy(1.7,1,'#3d6249'),0,11.65-j*4.66,2.6)}});
  box('incs',153.9,159.1,69.8,79.8,(g,w,h)=>{at(g,bx(w,h,4,'#7a2b26'),0,0);for(let j=0;j<4;j++){at(g,bx(3.4,1.3,.2,'#0a0b0c'),0,3.4-j*2.3,4);at(g,bx(1.2,1.2,.8,'#e6e4da'),1.1,3.4-j*2.3,4)}});
  box('low',153.9,159.1,83.4,107,(g,w)=>{for(const s of [6.7,-6.7]){at(g,bx(w,9.6,4,'#d9d7cc'),0,s);at(g,bx(3,6.6,.2,'#0a0b0c'),0,s,4);at(g,bx(2.8,3,1,'#c9c4b4'),0,s+1.7,4)}})}

 /* E/O&O/E module: optical parts on the left of its two boards, connectors as drawn on page 14 */
 {const g=G(),P=(o,x0,x1,y0,y1,z)=>put(g,o,(x0+x1)/2-177,71-(y0+y1)/2,z),bd=k.mat('#2d4434'),cag=k.mat('#8d9391',{roughness:.45,metalness:.5}),wh=k.mat('#d9d7cc',{roughness:.6});
  P(bx(1.4,102,240,bd),181.1,182.5,20,122,-122);P(bx(2,82,200,cag),182.8,185.4,30,113,-104);P(bx(2,98,240,BLK),187.1,189.3,24,122,-122);for(const y of [27,118])P(cy(1.6,4,NI),184,187,y-1,y+1,-3);
  P(bx(5.1,17.9,8,BLK),166.6,171.7,31.8,49.7,-12);for(let i=0;i<7;i++)for(const x of [167.9,170.2])P(bx(1.1,1.3,1,GOLD),x-.5,x+.5,33+i*2.45,34.3+i*2.45,-3.8);
  for(const [a,b] of [[36.7,45.5],[96.7,105.8]]){P(bx(7.6,b-a,9,wh),173,180.6,a,b,-12);P(bx(4,(b-a)*.45,.4,BLK),173,177,a+2.6,b-2.6,-2.9)}
  P(bx(2.4,34.5,60,cag),166.9,169.2,53.9,88.4,-34);P(bx(9.4,16,50,cag),171.3,180.7,54.8,70.8,-32);P(bx(9.4,15.6,50,cag),171.3,180.7,72.6,88.2,-32);P(bx(5.3,11.2,10,BLK),176.8,182,65.7,76.9,-5);P(bx(5,13.4,10,cag),177,182,83,96.4,-6);
  at(F,g,177,71,5);k.part('eoe',g,{at:[0,10*q,-4*q],zoom:13,az:-.1})}
 /* ---- rear ---- */
 const zz='#7d817e';{const s=new T.Shape;path(s,25,1.6,458,131.4);hole(s,176,18.8,273,65);at(R,k.ext(s,1.4*q,PLT,.004),0,0,-1.4);for(const [x,y] of [[43,5.4],[29.2,66.8],[43,128.7],[180.5,5.4],[180.5,128.7],[318,5.4],[318,128.7],[187,13.4],[262,13.4],[187,85.8],[262,85.8]])at(R,screw(3.1,NI),x,y,0)}
 mid(R,rb(129.8,97.9,1.2,4,PWR,.01),36,165.8,17.3,115.2,0);
 const L=(s,x,y,h=2.2,z=.08,o)=>lab(R,s,x,y,h,z,o);
 {const g=G();at(g,rb(23,45,2,6,'#17191b'),0,0);at(g,rb(22.4,30.5,6,4,'#121416'),0,0,1);at(g,rb(16,24,.3,3,'#030404'),0,0,7);for(const [x,y] of [[2,7.3],[-2,0],[2,-7]])at(g,bx(4,2,1.6,NI),x,y,7.1);for(const s of [-20,20])at(g,cy(3.4,3,NI,{seg:6}),0,s,2);
  const w=(x0,y0,z0,x1,y1,z1)=>{const a=new T.Vector3(x0,y0,z0).multiplyScalar(q),b=new T.Vector3(x1,y1,z1).multiplyScalar(q),d=b.clone().sub(a),m=k.cyl(.95*q,d.length(),NI,{seg:12}),o=G();const h=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),d.clone().normalize());o.quaternion.copy(h);o.position.copy(a);o.add(m);g.add(o)};
  for(const s of [-1,1]){w(0,s*19,4,0,s*10,30);w(0,s*10,30,0,s*9.3,30);w(0,s*9.3,30,-14,s*9.3,50)}w(-14,-9.3,50,-14,9.3,50);
  mid(R,rb(34.2,52,1,.6,'#878d8b'),37.6,71.8,60.2,112.2,1.1);at(R,g,54.7,86.2,2);k.part('ac',g,{zoom:9,at:[4*q,0,8*q]});L('INPUT',54.7,57.4,2.4,1.3)}
 {const g=G();at(g,cy(5.4,.8,NI,{seg:12}),0,0);at(g,cy(4,3,NI,{seg:6}),0,0,.8);at(g,cy(2.4,9,NI),0,0);at(R,g,42.7,47.9,1.2);k.part('gnd',g,{zoom:5});for(const [y,w] of [[56.2,5.8],[57.4,3.8],[58.4,1.6]])at(R,bx(w,.4,.1,INK),42.7,y,1.25);at(R,bx(.4,2.8,.1,INK),42.7,54.8,1.25)}
 const rnd=(r,pins,o={})=>{const g=G(),h=o.h||5,ri=o.ri||r*.72;if(o.fl)at(g,cy(o.fl,1.6,NI),0,0);at(g,k.tube(r*q,r*q,ri*q,h*q,NI),0,0,.6);at(g,cy(ri+.1,.6,'#101214'),0,0,1);if(o.key)put(g,bx(ri*.3,ri*.22,h-1.6,NI),0,o.key*ri*.9,1.4);for(const [x,y] of pins)put(g,cy(o.p||.7,o.male?h-1.6:.5,o.male?NI:GOLD),x*ri*.72,y*ri*.72,1.6);return g};
 const P8=[[-.38,.78],[.38,.78],[-.9,.15],[0,.15],[.9,.15],[-.55,-.45],[.55,-.45],[0,-.85]],P7=[[-.45,.8],[.45,.8],[-.95,0],[0,0],[.95,0],[-.45,-.8],[.45,-.8]],P5=[[0,.85],[-.8,-.1],[.8,-.1],[-.5,-.75],[.5,-.75]],P12=[[-.3,.88],[.3,.88],[-.9,.3],[-.3,.3],[.3,.3],[.9,.3],[-.9,-.3],[-.3,-.3],[.3,-.3],[.9,-.3],[-.3,-.88],[.3,-.88]],P24=[4,5,5,5,5].flatMap((n,j)=>Array.from({length:j==4?5:n},(_,i)=>[(i-(n-1)/2)*.42,.84-.42*j])).slice(0,24);
 {const g=rnd(7.7,P8,{ri:5.7,key:1});at(R,g,58.8,29.6,1.2);k.part('pcont',g,{zoom:5});L('POWER CONT',58.8,19.8,2.4,1.3);at(R,cy(8,.5,'#7f8583'),62.8,48,1)}
 /* fan */
 {const g=G();const s=new T.Shape;path(s,-46,-46,46,46);const h=new T.Path;h.absarc(0,0,44.5*q,0,Math.PI*2);s.holes.push(h);at(g,k.ext(s,25*q,k.mat('#17191b',{roughness:.6}),.01),0,0,0);at(g,cy(20,17,'#14171a'),0,0,1);at(g,bx(91,91,.6,BLK),0,0,.1);for(let i=0;i<7;i++){const w=rb(25,15,.8,5,'#1b1f22'),a=i/7*Math.PI*2;w.rotation.set(.5,0,a);w.position.set(Math.cos(a)*32*q,Math.sin(a)*32*q,9*q);g.add(w)}
  for(const r of [44.7,35.2,25.4,15.9]){const t=k.mesh(new T.TorusGeometry(r*q,1.25*q,10,72),NI);at(g,t,0,0,27)}for(let i=0;i<4;i++){const a=(i*2+1)*Math.PI/4;for(const d of [-4.4,4.4]){const w=k.cyl(1.25*q,(d>0?50:44)*q,NI,{seg:12}),o=G();w.rotation.set(0,Math.PI/2,0);o.add(w);o.rotation.z=a;const s0=d>0?8:14;o.position.set((Math.cos(a)*s0-Math.sin(a)*d)*q,(Math.sin(a)*s0+Math.cos(a)*d)*q,28.6*q);g.add(o)}const c=Math.cos(a)*58.3,e=Math.sin(a)*58.3;at(g,k.ring(5.7*q,3.6*q,2.4*q,NI),c,e,27.4);at(g,screw(4.1,NI,1.6),c,e,27.6);at(g,cy(4.4,26,'#17191b'),c,e,1)}
  at(R,g,118.2,66,1.2);k.part('fan',g,{zoom:11,at:[0,0,26*q]})}
 /* camera connector, tilted down in a recess */
 L('CAMERA(OPTICAL)',202.7,14.8,1.9);{const g=G(),th=22*Math.PI/180;at(R,g,224.5,19,0);at(g,bx(97,.8,37,'#5a5230'),0,.6,-19);at(g,bx(97,64,.6,'#4d4a38'),0,31,-38);const back=G();back.position.set(0,0,-17.5*q);back.rotation.x=th;g.add(back);at(back,bx(97,50,1.2,YEL),0,24,-1);
  for(const s of [-1,1])at(g,bx(1,62,37,YEL),s*48.5,31,-19);const fl=bx(97,15.3,1.2,PLT);at(g,bx(97,1,37,YEL),0,46.5,-19);at(R,fl,224.5,72.6,0);
  const plate=(w,x)=>{at(back,rb(w,47,1.4,1.6,YEL),x,24,.2);for(const a of [-w/2+6,w/2-6])for(const y of [5,42.6])at(back,screw(3.1,NI),x+a,y,1.6)};plate(42,-21.4);plate(42,22);
  const c=G();at(back,c,-22,24,1.6);at(c,cy(19.1,4,k.mat('#a5aaa8',{metalness:.6,roughness:.4})),0,0);for(const x of [-10.4,10.4])for(const y of [-10,10])at(c,screw(3.1,NI),x,y,4);at(c,RP.cam(9,30),0,0,4);at(c,k.ring(9.4*q,8.9*q,1.6*q,'#7a1f1a'),0,0,9);k.part('cam',c,{zoom:9,at:[0,0,26*q]});
  const b=G();at(back,b,22,24,1.6);for(const y of [6.4,-12]){const n=cy(7.7,3.4,NI,{seg:6});n.rotation.z=Math.PI/6;at(b,n,.4,y);at(b,bnc(),.4,y,3)}k.part('cbif',b,{zoom:9,at:[0,0,10*q]})}
 /* sockets between the camera connector and the plug-in modules */
 const two=(x,y,a,b,r)=>{at(R,screw(r,NI,1),x+a,y-b,.6);at(R,screw(r,NI,1),x-a,y+b,.6)};
 {const g=ds(17,8.6,9,12.5);at(R,g,299,14.7,0);k.part('trk',g,{zoom:5.5});L('RS422 TRUNK',299,7.2,2.2);const a=ds(25,8.6,15,16.7);at(R,a,299,30.7,0);k.part('aux',a,{zoom:6});L('AUX',299,23.2,2.2)}
 {const g=rnd(6.5,P7,{ri:5,fl:9,key:-1,male:1});at(R,g,287,51,0);k.part('tin',g,{zoom:5});two(287,51,8,8,2.8);L('TALLY IN',286.8,39,2.2);const w=rnd(6.5,P7,{ri:5,fl:9,key:1});at(R,w,311,51,0);k.part('wrem',w,{zoom:5});two(311,51,8,8,2.8);L('WFM REMOTE',311.2,39.1,2.2)}
 {const g=rnd(5.2,P5,{ri:4.1,fl:6,key:1,p:.6});at(R,g,287,75,0);k.part('tout',g,{zoom:4.5});two(287,75,5.7,5.8,2.1);L('TALLY OUT',286.9,63.1,2.2);const s=rnd(9,P12,{ri:7.4,key:1});at(R,s,311,75,0);k.part('scan',s,{zoom:5});two(311,75,8.5,8.5,2.7);L('SCAN CONT',311,63.1,2.2)}
 {const g=G();at(g,cy(8,1.6,NI,{seg:6}),0,0);at(g,bnc(),0,0,.6);at(R,g,311,97.3,0);k.part('aes',g,{zoom:5});L('DIGITAL AUDIO',310.9,87.9,2.1);mid(R,rb(26,19,1.2,1.4,PLT),298,324,105.3,124.3,0);at(R,screw(2.1,NI,1),320.9,110.2,1.2);at(R,screw(2.1,NI,1),301,121.3,1.2)}
 {const g=G();at(g,rb(35,35,2,3,'#989d9b'),0,0);for(const x of [-14.6,14.6])for(const y of [-14.6,14.6])at(g,screw(3.1,NI),x,y,2);at(g,rnd(15,P24,{ri:13,h:12,male:1,p:.8,key:1}),0,0,1.6);at(R,g,280.1,106.6,0);k.part('ic',g,{zoom:7});L('INTERCOM',280,85.7,2.3)}
 {const pl=[[172.5,91.3],[258.5,91.3],[260.5,93.3],[260.5,121.2],[258.5,123.2],[172.5,123.2],[170.5,121.2],[170.5,93.3]];at(R,poly(pl.slice().reverse(),1.4,'#878d8c'),0,0,0);for(const x of [174.5,256.5])for(const y of [96.6,118.2])at(R,screw(3.1,NI),x,y,1.4);
  {const g=G();for(const x of [-12,12]){const c=G();c.add(cy(10.8,1.6,'#17191b'));at(c,RP.xlr3m(9.7),0,0,1.4);at(g,c,x,0);for(const s of [-1,1])at(g,screw(2.7,NI,1),x+s*7.8,s*10.8,1)}at(R,g,202.5,107.4,1.4);k.part('mic12',g,{zoom:7})}
  L('MIC1 OUT',196.4-10,120.4,2.2,1.5);L('MIC2 OUT',210.4,120.4,2.2,1.5);{const g=G();g.add(cy(10.8,1.6,'#17191b'));at(g,k.tube(9.7*q,9.7*q,8.4*q,3*q,'#1d2022'),0,0,1.4);at(g,cy(8.4,1.6,'#0c0e0f'),0,0,1.4);for(const [x,y] of [[-4,-2],[4,-2],[0,4]]){at(g,ring(1.5,1,.4,GOLD),x,y,3)}at(g,rb(10,6.4,5,1.6,'#a5aaa8',.02),0,-14.2,1);at(g,bx(4.4,3,3,'#a5aaa8'),0,-10,1);at(R,g,240.5,107.4,1.4);k.part('atrk',g,{zoom:6});two(240.5,107.4,-7.8,10.8,2.7);L('AUD TRUNK',236.4,120.4,2.2,1.5)}}
 /* plug-in modules at the rear */
 {mid(R,bx(121,9,1.2,PLT),324.8,445.8,1.9,10.9,0);for(const x of [329.9,440.7])at(R,screw(3.1,NI),x,6.4,1.2);[[340.8,'SDTV\nOUT'],[359.8,'HDTV\nOUT'],[379.7,'VIDEO\nOUT'],[399,'HD RET\nIN'],[431.7,'CONT\n/REF']].forEach(([x,s])=>L(s,x,6.6,1.9,1.3));for(const x of [345.4,364.8,384.3,403.7,423.3])line(R,x-.1,x+.1,2.8,10,1.25);
  const pan=(x0,x1)=>{const e=[[x0+1,11.4],[x1-1,11.4],[x1,12.4],[x1,130.4],[x1-1,131.4],[x0+1,131.4],[x0,130.4],[x0,12.4]];at(R,poly(e.slice().reverse(),1.4,'#83827a'),0,0,0);const c=x1>440?432.2:(x0+x1)/2-1.3;for(const y of [15.5,127.4])at(R,screw(3.2,NI),c,y,1.4)};
  const xs=[[326,344.6],[345.5,364.1],[365.2,383.8],[384.7,403.3],[404.3,422.9],[424,446]];xs.forEach(x=>pan(...x));const Y=[26,44.2,62.4,80.6,98.8,117],Z=1.5;
  const set=(id,x,l)=>{const g=G(),m=l.reduce((a,i)=>a+Y[i],0)/l.length;for(const i of l){at(g,cy(6.5,.8,NI),0,m-Y[i]);at(g,bnc(),0,m-Y[i],.3)}at(R,g,x,m,1.4);k.part(id,g,{zoom:3.6+l.length})},N=(x,y,s,h=2)=>L(s,x,y,h,Z),br=(x,a,b,X)=>{line(R,x,x+.3,Y[a],Y[b],Z);for(const i of [a,b])line(R,x,X-6.2,Y[i],Y[i]+.1,Z)};
  let x=334.8;set('sdsdi',x,[0,1]);set('enc',x,[2,3]);set('sdpm',x,[4,5]);br(327.8,0,1,x);br(327.8,2,3,x);N(341.4,15.6,'SDTV\nOUT',1.8);N(341.4,21,'1');N(341.4,49.3,'2');N(341.4,57.6,'1');N(341.4,85.7,'2');N(x,35.2,'SD-SDI OUT');N(x,71.6,'ENC OUT');N(x,89.7,'SD-PM OUT1');N(x,106.8,'SD-PM OUT2');N(x,109,'SD-WFM OUT');N(341,127.5,'CCU\nBS',1.7);
  x=354.4;set('hdsdi1',x,[0,1]);set('hdsdi2',x,[2,3]);set('hdpm',x,[4,5]);br(347.4,0,1,x);br(347.4,2,3,x);N(361,15.6,'HDTV\nOUT',1.8);N(360.6,20,'1');N(360.6,50.4,'2');N(360.6,56.3,'1');N(360.6,86.7,'2');N(x,35.2,'HD-SDI OUT');N(x,71.4,'HD-SDI OUT2');N(x,89.7,'HD-PM OUT1');N(x,106.8,'HD-PM OUT2');N(x,109,'HD-WFM OUT');N(360.6,128,'CCU\nBS',1.7);
  x=374;set('comp',x,[0,1,2]);set('sync',x,[3]);set('wfm',x,[4,5]);br(367,4,5,x);N(379.9,15.6,'VIDEO\nOUT',1.7);N(380.6,20,'G/Y');N(380.4,38.2,'B/Pb');N(380.4,56.4,'R/Pr');N(x,72.8,'SYNC OUT');N(380,92.9,'1');N(380,123.2,'2');N(374.4,108,'WFM OUT');
  x=393.6;set('ret',x,[0,1,2,3]);set('qtv',x,[4,5]);br(386.6,0,3,x);br(386.6,4,5,x);N(387.3,14.6,'HD',1.7);N(399.8,15.6,'RET\nIN',1.7);N(393.8,35.2,'HD-SDI IN');['1','2','3','4'].forEach((s,i)=>N(399.8,32.3+18.1*i,s));N(393.8,108,'QTV IN');N(399.8,92.9,'1');N(399.8,123.2,'2');
  x=413.2;set('sdin',x,[0,1,2,3]);set('fld',x,[4,5]);br(406.2,0,3,x);br(406.2,4,5,x);N(407,14.6,'SD',1.7);N(419.4,15.6,'RET\nIN',1.7);N(x,35.2,'SDI IN');['1','2','3','4'].forEach((s,i)=>N(419.7,31+18.1*i,s));N(407.1,93.8,'1');N(406.9,122,'2');N(409.2,108,'QTV\nIN',1.8);N(418.2,108,'SYNC\n10FLD',1.8);line(R,413,413.3,105.4,110.4,Z);N(419,127.5,'CCU\nBS',1.7);
  x=435.5;N(440,15.6,'CONT\n/REF',1.7);N(428.5,35.8,'ARC');{const g=G();at(g,cy(7.8,1.4,NI),0,0);at(g,cy(7.9,3,NI,{seg:6}),0,0,1.2);at(g,bnc(),0,0,2.4);at(R,g,x,44.4,1.4);k.part('arc',g,{zoom:4.5})}
  for(const [id,y,s,a] of [['ocp',61.9,'OCP/CCP',53.5],['mcp',81.1,'MCP/CCP',72.5]]){const g=rnd(6,P8,{ri:5,fl:7.5,key:1,p:.55});at(R,g,434.4,y,1.4);k.part(id,g,{zoom:4.5});at(R,screw(2.1,NI,1),441.1,y-6.8,1.6);at(R,screw(2.1,NI,1),427.7,y+6.8,1.6);N(430.4,a,s)}
  set('ref',x,[4,5]);N(430.5,108,'REF');line(R,435.4,435.7,105.4,110.4,Z)}
 for(const [t,z] of [['UNDERSIDE',12],['NOT DOCUMENTED',-12]]){const o=tx(t,14);o.rotation.x=Math.PI/2;k.put(k.scene,o,0,-(H/2+.8)*q,z*q)}
 return t=>{D.position.set(0,-t*134*q,t*48*q);D.rotation.x=-t*Math.PI/2}
};
