/* Trilogy Gemini matrix, 3D model. 1 unit = 25 mm. 483 x 89 x 375 mm (manual page 56).
   Front: measured on the drawing in the datasheet (page 2) and its photo. Rear: measured on the drawing on page 42 of the manual. */
function buildGEM(k){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,txt,shp,rr,circ,ink,line,cs}=L,A=k.scene;
 const W=483,H=89,D=375,BW=436.6,F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;
 const P=(i,o,z=5,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),face=(o={})=>mat('#050607',{roughness:.75,envMapIntensity:.06,...o});
 /* ---- front ---- */
 const u=483/1192,f=(x,y)=>[(x-720)*u,(700-y)*u];
 {const sl=[];for(const s of [-1,1])for(const y of [37.5,-37.5])sl.push(rr(s*232.6,y,10.6,8,3.6));const p=k.ext(shp(rr(0,0,W,H,.8),sl),m(4),face(),m(.3));p.position.z=-m(4);F.add(p);
  for(const [i,s] of [['ear',1],['',-1]]){const g=new T.Group;at(F,g,s*232.6,0);for(const y of [37.5,-37.5])at(g,k.frame(m(10.6),m(8),m(.05),m(.6),m(3.6),mat('#23262c')),0,y,.02);if(i)P(i,g,9)}
  /* raised front plate between the two ears; the right strip carries the name */
  const x0=f(178,0)[0],x1=f(1262,0)[0],xs=f(1176,0)[0];const pl=k.ext(shp(rr((x0+x1)/2,0,x1-x0,H-.6,.6)),m(1.6),face(),m(.4));F.add(pl);line(F,xs,-39,xs,39,.45,'#05070a',1.98);
  /* 1.9 mm: the front of that plate */}
 const Z=2;
 {const g=new T.Group,[x,y]=f(264.5,700);at(F,g,x,y,Z);const o=k.ext(shp(rr(0,0,6.9,77.8,3.45)),m(.5),mat('#12a04a',{roughness:.35}),m(.2));g.add(o);const q=s=>L.glow(o.material,s.pwr===0?null:'#0c9a46','#0f3320',.35);q({});k.screens.push(q)}
 at(F,k.text('Gemini',{h:m(7),color:'#e9edef',w:600}),-162.4,-.4,Z+.1);at(F,k.text('Digital Intercom',{h:m(5.4),color:'#d5dade',w:400}),-125.4,-1,Z+.1);at(F,k.text('trilogy',{h:m(7.4),color:'#d5dade',w:600}),...f(1219,700),Z+.1);
 {const g=new T.Group,[x,y]=f(725.5,701),w=179*u,h=133*u;at(F,g,x,y,Z);g.add(k.frame(m(189*u),m(144*u),m(.8),m(1.7),m(1.6),mat('#1b1e24',{roughness:.4})));const s=k.screen(m(w),m(h),1280,(c,a,b,s)=>GEM.draw(c,a,b,s));s.position.z=m(.35);g.add(s);P('lcd',g,6)}
 {const g=new T.Group,[x,y]=f(894,699);at(F,g,x,y,Z);g.add(turn([[2.7,0],[2.7,.3],[2.2,.5],[1.7,.4]],blk(),30));const o=turn([[1.7,.2],[1.6,.8],[1,1.3],[0,1.4]],mat('#7d8586'),26);g.add(o);const q=s=>L.glow(o.material,null,'#8a9293');q();P('pwl',g,3.6);const [a,b]=f(894,721),n=[],r=[];for(let i=0;i<=30;i++){const t=(125+i*290/30)*Math.PI/180;n.push([a+2.3*Math.cos(t),b+2.3*Math.sin(t)]);r.push([a+1.75*Math.cos(t),b+1.75*Math.sin(t)])}ink(F,[...n,...r.reverse()],'#d5dade',Z+.07);line(F,a,b+.6,a,b+2.9,.55,'#d5dade',Z+.08)}
 {const g=L.xlr5({r:11.8,ring:steel('#b9b1a4')});at(F,g,...f(1001,700),Z);P('hs',g,5);const [a,b]=f(1002,747),n=[],r=[];for(let i=0;i<=24;i++){const t=(-15+i*210/24)*Math.PI/180;n.push([a+2.7*Math.cos(t),b+.6+2.7*Math.sin(t)]);r.push([a+2.2*Math.cos(t),b+.6+2.2*Math.sin(t)])}ink(F,[...n,...r.reverse()],'#d5dade',Z+.07);for(const s of [-1,1])ink(F,rr(a+s*2.2,b-1.3,1.3,2.8,.5),'#d5dade',Z+.07)}
 /* ---- case ---- */
 const shell=()=>mat('#74797b',{metalness:.35,roughness:.6,envMapIntensity:.35}),sb=(w,h,d,x,y,z)=>at(A,k.box(m(w),m(h),m(d),shell()),x,y,z);sb(BW,1.2,D-4,0,H/2-1.1,-2);sb(BW,1.2,D-4,0,-H/2+1.1,-2);for(const s of [-1,1])sb(1.2,H-1.2,D-4,s*(BW/2-.6),0,-2);
 /* ---- rear ---- */
 const q=.1667,r=(x,y)=>[(x-1474.5)*q,(299-y)*q],R=(t,x,y,h=1.9,o={})=>txt(B,t,...r(x,y),h,{color:'#1a1d1f',z:.32,...o}),rl=(x0,y0,x1,y1,w=.35)=>line(B,...r(x0,y0),...r(x1,y1),w,'#1a1d1f',.3),add=(i,o,x,y,z=5)=>{const g=k.group(B,0,0,0);at(g,o,...r(x,y),.3);k.part(i,g,{n:[0,0,1],zoom:z});return g};
 at(B,k.ext(shp(rr(0,0,BW-2.4,H-3.4,.6)),m(1.6),mat('#b9bcbd',{metalness:.3,roughness:.55,envMapIntensity:.4}),m(.1)),0,0,-1.5);
 const slot=(x0,x1,y)=>ink(B,rr(...[(x0+x1)/2,y].map((v,i)=>r(i?0:v,i?v:0)[i]),(x1-x0)*q,18*q,9*q),'#0a0b0c',.28);[88,130,172,214,256,297].forEach(y=>slot(206,465,y));[88,130,172,214].forEach(y=>slot(895,1033,y));
 add('mix2',L.dsub(38.9,25,0),718,95,6);R('MIX / DA 2',512,66,1.5);add('mix1',L.dsub(38.9,25,0),718,192,6);R('MIX / DA 1',512,164,1.5);
 add('gpi',L.dsub(38.9,25,1),688,304,6);R('G.P. INPUTS 1-16',700,251);add('gpo',L.dsub(38.9,25,0),688,420,6);R('G.P. OUTPUTS 1-16',700,361);
 add('fault',L.dsub(16.9,9,0),962,304,4.5);R('FAULT LOOP',970,251);add('com',L.dsub(16.9,9,0),962,420,4.5);R('COM',959,366);
 {const g=new T.Group;g.add(turn([[8.4,0],[8.4,1.2],[7.2,1.6],[7.2,6],[6.7,6.5],[5.9,6.5],[5.7,2.4]],nk(),56));g.add(turn([[5.8,2.4],[0,2.4]],mat('#17191b'),40));for(const [x,y] of [[-2.4,1.7],[2.4,1.7],[0,-2.7]])at(g,k.cyl(m(.85),m(.08),flat('#000')),x,y,2.46);add('aux',g,1086,173,4);R('AUX',1086,113)}
 for(const [i,x,t] of [['hslp',276,'HSL +'],['hslm',430,'HSL -']]){add(i,L.rj(1),x,423,4);R(t,x+5,368)}
 add('lan',L.rj(0,{leds:['#d6a92a','#4aa05a']}),1128,419,4);R('LAN',1128,366);
 {const g=new T.Group;g.add(L.hex(3.6,2.4));g.add(turn([[2,2.4],[2,9],[1.6,9.6],[0,9.7]],nk(),24));for(let i=0;i<8;i++)g.add(at(g,turn([[2.12,0],[2.12,.25]],nk(),20),0,0,3+i*.75));add('earth',g,347,508,3.4);const [a,b]=r(347,543);line(B,a,b+2,a,b,.35,'#1a1d1f',.3);line(B,a-1.6,b,a+1.6,b,.4,'#1a1d1f',.3);for(const s of [-1.4,0,1.4])line(B,a+s,b,a+s-.7,b-1.1,.3,'#1a1d1f',.3)}
 R('GEMINI MATRIX TYPE 700-26',655,533);R('SERIAL No',878,533,1.7);ink(B,rr(...r(1028,534),211*q,38*q,.2),'#1a1d1f',.29);ink(B,rr(...r(1028,534),211*q-.7,38*q-.7,.2),'#e8e9e7',.31);
 {R('LOW',1172,66);R('PORT',1175,88);R('No.',1190,112);rl(1196,122,1196,150);rl(1196,176,1196,276);rl(1196,301,1196,400);rl(1196,426,1196,528);for(const [y,t] of [[163,'25'],[288,'17'],[413,'9'],[540,'1']]){R(t,1190,y);rl(1204,y,1215,y)}}
 const fast=(x,y)=>{const g=new T.Group;g.add(turn([[3.1,0],[3.1,1.8],[2.5,2.8],[0,3]],blk({roughness:.5}),30));at(B,g,...r(x,y),.7)},hole=(x,y)=>ink(B,circ(...r(x,y),1.6,24),'#0a0b0c',.84);
 const board=(i,y0,y1,t,ty,fn)=>{const g=k.group(B,0,0,0),[a,b]=r(1691.5,(y0+y1)/2),w=(2168-1215)*q-.8,h=(y1-y0)*q-.7;at(g,k.ext(shp(rr(0,0,w,h,.4)),m(1),mat('#cfd1d1',{metalness:.25,roughness:.5,envMapIntensity:.4}),m(.12)),a,b,-.3);k.part(i,g,{n:[0,0,1],zoom:10});const yc=(y0+y1)/2;fast(1251,yc-17);fast(2132,yc-17);hole(1300,yc+28);R(t,...ty,1.8,{z:.92});fn((o,x,y)=>at(g,o,...r(x,y),.7),g)};
 const aeb=(ps,p0,yc,put)=>{for(const [x,o] of [[1497,0],[1885,4]]){const g=new T.Group;put(g,x,yc);g.add(k.ext(shp(rr(0,0,359*q,88*q,.5)),m(1.8),steel('#cfcbc1'),m(.15)));for(let j=0;j<4;j++){const s=L.rj(0,{w:14.4,h:12.6,d:.3,mt:mat('#17191b')});at(g,s,(j-1.5)*89.5*q,0,1.9);k.part(ps+(o+j+1),s,{n:[0,0,1],zoom:4});at(g,k.text(String(p0+o+j),{h:m(2),color:'#e9eded',w:600}),(j-1.5)*89.5*q+5.8,-5.1,2.5)}}};
 const e={};
 board('b1',439,563,'OPTION MODULE TYPE 700-26-27',[1845,548],(put)=>aeb('p',1,490,put));
 board('b2',315,439,'OPTION MODULE TYPE 700-26-27',[1845,424],(put)=>aeb('q',9,365,put));
 board('b3',192,315,'OPTION MODULE TYPE 700-26-25',[1845,299],put=>{const s=L.rj(0,{leds:['#d6a92a','#4aa05a']});put(s,1592,240);k.part('ipp',s,{n:[0,0,1],zoom:4});R('IP CONTROL PANEL',1712,229,1.7,{z:.92});R('NETWORK',1684,253,1.7,{z:.92})});
 board('b4',67,192,'OPTION MODULE TYPE 700-26-21',[2045,184],put=>{const f2=new T.Group;put(f2,1365,135);f2.add(k.rbox(m(14.6),m(10.6),m(2),m(.4),steel('#cfcbc1'),m(.2)));at(f2,k.rbox(m(11.6),m(8.6),m(3),m(.4),mat('#23272b'),m(.3)),0,0,2);for(const s of [-1,1]){at(f2,k.box(m(4.5),m(5.6),m(.2),flat('#050607')),s*2.9,0,5.05);at(f2,turn([[1.3,0],[1.3,.5],[.6,.5]],mat('#d8dad6'),20),s*2.9,0,5.1)}k.part('mfib',f2,{n:[0,0,1],zoom:4});for(const [i,x,t] of [['min',1478,'IN'],['mout',1580,'OUT'],['wc',1686,'WC']]){const g=L.bnc();put(g,x,130);k.part(i,g,{n:[0,0,1],zoom:4.5});R(t,x-35,184,1.7,{z:.92})}const d=L.dsub(38.9,25,0);put(d,1906,117);k.part('aes',d,{n:[0,0,1],zoom:5.5});R('AES',1906,166,1.8,{z:.92});R('MADI FIBRE',1364,184,1.5,{z:.92})});
 for(const [i,y0,y1,yc] of [['ps2',47,305,175],['ps1',305,563,433]]){const g=k.group(B,0,0,0),[a,b]=r(2474,(y0+y1)/2);at(g,k.ext(shp(rr(0,0,(2784-2168)*q-.8,(y1-y0)*q-.7,.4)),m(1),mat('#c6c8c8',{metalness:.25,roughness:.5,envMapIntensity:.4}),m(.12)),a,b,-.3);at(g,L.iec(1),...r(2479,yc),.7);for(const x of [2197,2746]){cs(g,...r(x,yc+1),.7,2.7,steel());ink(g,circ(...r(x,yc+61),3,30),'#0a0b0c',.84)}k.part(i,g,{n:[0,0,1],zoom:9});R('PSU TYPE 700-26-17',2329,yc+92,1.9,{z:.92});R('100-240 V 1.8A 50/60Hz',2310,yc-104,1.7,{z:.92})}
 }
