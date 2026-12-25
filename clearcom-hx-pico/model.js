/* Clear-Com Eclipse HX-PiCo, 3D model. 1 unit = 25 mm. 482 x 44 x 300 mm (user guide page 63).
   Front and rear measured on Clear-Com's straight product photos: 2.94 and 3.30 pixels per mm. Case, slots and screws from the two photos at an angle. */
function buildPico(k){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line,cs,glow,txt}=L,A=k.scene;
 const W=482,H=43.6,D=300,BW=439,BL='#2a3650',WH='#f2f5f8';
 const F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;
 const paint=(o={})=>mat(BL,{roughness:.55,envMapIntensity:.14,...o}),P=(i,o,z=4,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),G=p=>k.group(p||F,0,0,0);
 const xa=X=>(X/2.4407-735.3)/2.942,ya=Y=>(116-Y/2.4407)/2.942,xb=X=>(2.2+X/2.4407)/2.942,yb=Y=>ya(Y-410);
 const slant=(o,s=.2)=>{o.geometry=o.geometry.clone();o.geometry.applyMatrix4(new T.Matrix4().set(1,s,0,0,0,1,0,0,0,0,1,0,0,0,0,1));return o};
 const wd=o=>{o.geometry.computeBoundingBox();const q=o.geometry.boundingBox;return q.max.x-q.min.x};
 /* ---- front: blue frame with two ribbed ends, black window ---- */
 const Zf=9,wx0=xa(312),wx1=xb(1477),wy0=-15.8,wy1=ya(172),win=rr((wx0+wx1)/2,(wy0+wy1)/2,wx1-wx0,wy1-wy0,3);
 {const h=H/2,xe=xa(205),xn=xa(299),o=[[xe,h],[-xe,h],[-xe,13.4],[-xn,8.6],[-xn,-8.6],[-xe,-13.4],[-xe,-h],[xe,-h],[xe,-13.4],[xn,-8.6],[xn,8.6],[xe,13.4]];
  const p=k.ext(shp(o,[win]),m(Zf),paint(),m(1));F.add(p);
  /* sloping lip round the window */
  const ring=(a,b,z0,z1,mt)=>{const n=a.length,v=[],ix=[];for(let i=0;i<n;i++){v.push(m(a[i][0]),m(a[i][1]),m(z0),m(b[i][0]),m(b[i][1]),m(z1))}for(let i=0;i<n;i++){const q=2*i,r=2*((i+1)%n);ix.push(q,r,q+1,q+1,r,r+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mt)};
  const cxw=(wx0+wx1)/2,cyw=(wy0+wy1)/2;F.add(ring(rr(cxw,cyw,wx1-wx0,wy1-wy0,3),rr(cxw,cyw,wx1-wx0+3,wy1-wy0+3,4.4),Zf-1.6,Zf+.15,paint()));
  at(F,k.ext(shp(win),m(1),mat('#0a0c10',{roughness:.16,envMapIntensity:.4}),0),0,0,Zf-2.8);
  for(const s of [-1,1]){const g=G(),q=[[W/2,h],[-xe+.7,h],[-xe+.7,14],[-xn+.8,9],[-xn+.8,-9],[-xe+.7,-14],[-xe+.7,-h],[W/2,-h]].map(([x,y])=>[s*x,y]);
   g.add(k.ext(shp(q),m(Zf-.8),paint(),m(.7)));for(let j=0;j<11;j++){const y=11.4-j*2.28;at(g,k.ext(shp(rr(0,0,Math.abs(y)>9?-xe+W-W/2-4>0?W/2+xe-3:36:W/2+xn-2.5,1.1,.5)),m(.7),paint({roughness:.45}),m(.25)),s*(Math.abs(y)>9?(W/2-xe)/2+1:(W/2-xn)/2+1),y,Zf-.6)}
   /* metal ear behind it */
   at(g,k.box(m(23),m(H),m(2),steel('#d9d6ce')),s*(W/2-11),0,-1);if(s>0)P('ear',g,9);}}
 const Zw=Zf-1.7,lb=(p,t,x,y,h=2.3,o={})=>txt(p,t,x,y,h,{color:WH,z:Zw+.06,...o});
 /* RS-232 jack */
 {const g=k.group(F,m(xa(700)),m(ya(285)),m(Zw));g.add(turn([[8.4,0],[8.4,1],[7.9,1.3],[5.6,1.3],[4.6,.5],[2.6,.45]],blk({roughness:.4}),60));g.add(turn([[2.6,.4],[2.6,1.1],[1.8,1.1],[1.75,.2]],steel('#e6e2d8'),32));at(g,k.cyl(m(1.75),m(.05),flat('#020203')),0,0,.3);P('rs232',g,4.4);lb(F,'RS 232',xa(616),ya(381),2.3)}
 for(const [i,x,t,lx] of [['reset',880,'Reset',873],['config',983,'Config',980]]){const g=k.group(F,m(xa(x)),m(ya(358)),m(Zw));g.add(turn([[4.6,0],[4.6,.25],[4.3,.3]],blk(),44));g.add(turn([[4.2,.1],[4.2,1.9],[3.8,2.4],[2.6,2.1],[0,1.9]],mat('#4f9bf0',{roughness:.4,envMapIntensity:.3}),44));P(i,g,3.2,{press:m(1)});lb(F,t,xa(lx),ya(306),1.95)}
 const COL={g:'#54ff6a',y:'#ffc62e',r:'#ff3a26'},led=(g,i,X,Y,off)=>{const h=k.group(g,m(xa(X)),m(ya(Y)),m(Zw));const o=turn([[1.45,.02],[1.35,.45],[.8,.8],[0,.9]],mat(off,{roughness:.4}),24);h.add(o);const q=s=>glow(o.material,COL[s.l?.[i]],off,.85);q({});k.screens.push(q)};
 lb(F,'OK',xa(920),ya(306),1.95);{const g=G();led(g,'ok',930,350,'#1f2a22');line(g,xa(927),ya(321),xa(927),ya(334),.4,WH,Zw+.06);P('ok',g,2.4)}
 {const g=G();[1040,1074,1109,1144].forEach((x,j)=>{led(g,'c'+(j+1),x,350,'#1f2a22');line(g,xa(x-1),ya(321),xa(x-1),ya(334),.4,WH,Zw+.06);lb(F,String(j+1),xa(x-1),ya(304),2)});P('cled',g,2.8)}
 {const g=G();led(g,'a1',1194,332,'#38191b');led(g,'a2',1194,367,'#38191b');P('psu',g,3);lb(F,'PSU  Alarm',xa(1130),ya(219),2.1);lb(F,'1',xa(1216),ya(336),2.3);lb(F,'2',xa(1216),ya(373),2.3);line(F,xa(1185),ya(221),xa(1194),ya(221),.4,WH,Zw+.06);line(F,xa(1194),ya(221),xa(1194),ya(317),.4,WH,Zw+.06)}
 {const g=G();led(g,'lk',1248,332,'#1c2a24');led(g,'rx',1248,367,'#35301a');P('lanled',g,3);lb(F,'LAN',xa(1281),ya(219),2.1);lb(F,'Link',xa(1282),ya(336),2.3);lb(F,'Rx',xa(1276),ya(373),2.3);line(F,xa(1248),ya(221),xa(1255),ya(221),.4,WH,Zw+.06);line(F,xa(1248),ya(221),xa(1248),ya(317),.4,WH,Zw+.06)}
 {const x0=xb(208),x1=xb(1062),y1=yb(610),y0=yb(742),g=k.group(F,m((x0+x1)/2),m((y0+y1)/2),m(Zw));at(g,k.box(m(x1-x0+1.4),m(y1-y0+1.4),m(.1),flat('#1a1f34')),0,0,.02);const q=k.screen(m(x1-x0),m(y1-y0),1040,(c,w,h,s)=>PICO.draw(c,w,h,s));at(g,q,0,0,.14);P('lcd',g,6.4)}
 {const o=slant(k.text('Clear-Com',{h:m(6),color:WH,w:700}),.18),w=wd(o);at(F,o,xb(1252),yb(612),Zw+.06);o.scale.x=m(26.4)/w;const e=slant(k.text('Eclipse HX-PiCo',{h:m(3.9),color:WH,w:600}));e.scale.x=m(26)/wd(e);at(F,e,xb(1246),yb(658),Zw+.06)}
 lb(F,'Set up / Enter',xb(1150),yb(767),2);
 {const g=k.group(F,m(xb(1265)),m(yb(740)),m(Zw)),lobe=[];for(let j=0;j<72;j++){const a=j/72*6.28318;lobe.push([(6.35-.75*Math.pow(Math.abs(Math.sin(a*2.5)),1.5))*Math.cos(a),(6.35-.75*Math.pow(Math.abs(Math.sin(a*2.5)),1.5))*Math.sin(a)])}
  g.add(turn([[6.9,0],[6.9,.4],[6.2,.6]],blk({roughness:.4}),50));at(g,k.ext(shp(lobe),m(13),mat('#23272e',{roughness:.5}),m(.9)),0,0,.6);P('knob',g,4,{turn:1,press:m(1)})}
 /* ---- case ---- */
 const ST=(o={})=>mat('#8d8d8b',{roughness:.7,metalness:.35,envMapIntensity:.3,...o}),cz=-1;
 {const o=[[-BW/2,-H/2],[BW/2,-H/2]],r=3.6;for(let j=0;j<=8;j++){const a=j/8*Math.PI/2;o.push([BW/2-r+r*Math.cos(a),H/2-r+r*Math.sin(a)])}for(let j=0;j<=8;j++){const a=(1+j/8)*Math.PI/2;o.push([-BW/2+r+r*Math.cos(a),H/2-r+r*Math.sin(a)])}
  const p=k.ext(shp(o),m(D-3),ST(),0);at(A,p,0,0,-D/2+1.5)}
 for(const s of [-1,1]){const g=G(A);for(let q=0;q<6;q++)for(let j=0;j<5;j++){const z=-D/2+68+q*40+j*6;at(g,k.box(m(.3),m(24),m(1.7),flat('#17191a')),s*(BW/2),H/2-3.6-12,z);at(g,k.box(m(30),m(.3),m(1.1),flat('#2a2c2d')),s*(BW/2-3.6-15),H/2,z);const c=k.box(m(6),m(.4),m(1.5),flat('#17191a'));c.rotation.z=-s*Math.PI/4;at(g,c,s*(BW/2-1),H/2-1,z)}if(s>0)k.part('vent',g,{n:[1,.4,0],zoom:12});
  for(const z of [18,196]){const h=new T.Group;cs(h,0,0,0,2.7,steel('#dedbd3'));h.rotation.y=s*Math.PI/2;at(A,h,s*BW/2,-10,-D/2+z)}}
 for(const z of [8,D-10])for(const x of [-196,0,196]){const h=new T.Group;cs(h,0,0,0,2.7,steel('#dedbd3'));h.rotation.x=-Math.PI/2;at(A,h,x,H/2,-D/2+z)}
 /* ---- rear ---- */
 const ra=X=>(X/2.3256-775.7)/3.3,rb=X=>(X/2.3256-1.7)/3.3,INK='#1d1f21',R=(t,x,y,h=2.4,o={})=>txt(B,t,x,y,h,{color:INK,w:500,z:.1,...o});
 const back=mat('#a9a7a2',{metalness:.5,roughness:.5,envMapIntensity:.42});at(B,k.ext(shp(rr(0,0,BW-.4,H-.6,.6)),m(1.4),back,0),0,0,-1.4);
 {const e=slant(k.text('Eclipse HX-PiCo',{h:m(3.4),color:INK,w:700}));e.scale.x=m(26.4)/wd(e);at(B,e,ra(260),16.6,.1)}
 [['ac1',240,'PSU 1'],['ac2',436,'PSU 2']].forEach(([i,x,t])=>{const g=k.group(B,m(ra(x)),m(-.4),0),c=L.iec(0,0);c.rotation.z=-Math.PI/2;c.scale.set(29/31,1,1);g.add(c);P(i,g,4);R(t,ra(x),-17.9)});
 {const xs=[...Array(6).keys()].map(j=>ra(627+107*j)).concat([...Array(6).keys()].map(j=>ra(1348+107*j)),[...Array(6).keys()].map(j=>rb(262+107*j))),ga=G(B),gb=G(B);
  for(let q=0;q<3;q++){const c=(xs[q*6]+xs[q*6+5])/2;at(B,k.ext(shp(rr(0,0,87.6,25.6,.4)),m(.9),steel('#cbc8c1'),m(.1)),c,-1.6,0)}
  xs.forEach((x,j)=>{const up=L.rj(1,{w:13.4,h:12,d:.3,y:-.3}),dn=L.rj(0,{w:13.4,h:12,d:.3,y:.3});at(j<16?ga:ga,up,x,5.3,.8);at(j+19>32?gb:ga,dn,x,-8.4,.8);R(String(j+1),x,13.6,2.5);R(String(j+19),x,-17.9,2.5)});
  P('ports',ga,12);P('ports4',gb,6)}
 for(const [i,y,male] of [['gpout',8.4,1],['gpin',-7.5,0]]){const g=k.group(B,m(rb(1090)),m(y),0);g.add(L.dsub(38.9,25,male));P(i,g,5)}R('GP - OUT',rb(1092),17.9,2.8);R('GP - IN',rb(1092),-17.9,2.8);
 at(B,k.box(m(17.4),m(29),m(.5),steel('#cbc8c1')),rb(1388),-.6,.2);
 {const g=k.group(B,m(rb(1390)),m(6.5),m(.4));g.add(L.rj(1,{w:15.4,h:13,d:.4,y:-.3}));P('rly',g,3.4)}{const g=k.group(B,m(rb(1390)),m(-7.9),m(.4));g.add(L.rj(0,{w:15.4,h:13,d:.4,y:.3}));P('plink',g,3.4)}
 R('GPI/RLY',rb(1390),16,2.8);R('PiCo-Link',rb(1390),-17.3,2.6);
 {const g=k.group(B,m(rb(1555)),m(-5),0);g.add(L.rj(1,{w:16.8,h:15.6,d:2,leds:['#d8a81e','#3f9a55'],mt:steel('#d2cec6')}));P('lan',g,3.6);R('LAN',rb(1555),-17.3,2.6)}
 {const o=slant(k.text('Clear-Com',{h:m(5.4),color:INK,w:700}),.18);o.scale.x=m(18.8)/wd(o);at(B,o,rb(1600),14.6,.1);R('www.clearcom.com',rb(1607),8,1.4)}
}
