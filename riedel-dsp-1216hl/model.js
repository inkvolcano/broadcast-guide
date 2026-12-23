/* DSP-1216HL in millimeters, 1 unit = 40 mm (S). Official outer size with handle bars 282 x 115 x 174 mm.
   Front, rear and bottom measured from the figures in "Operating Elements" (front and rear 4.25 px per mm, bottom 4.24 px per mm).
   The manual has no side view. The slope of the front (17 degrees) and of the top follow from the difference between the front, rear and bottom figures. */
window.RSP_BUILD=k=>{
 const R=RIEDEL(k),{T,S,b,L,put,body,glow,blk,steel,gold,rb,cyl,ring,text,rrs,flat,lathe,ext,glyph}=R,LEAN=Math.atan2(30,99.5),FH=Math.hypot(30,99.5),Y0=15.5;
 /* front px to mm on the sloped front: x from the middle, y up from the lower edge. The picture narrows a little to the top */
 const F=(x,y)=>{const t=(525-y)/413;return[(x-880)/(4.248-.099*t),t*FH]},Q=(x,y)=>[(x-880)/4.24,(590-y)/4.24],P=(x,y)=>[(x-880)/4.24,(y-48)/4.24];
 const metal=k.mat('#16171b',{roughness:.55,metalness:.2,envMapIntensity:.4}),face=k.mat('#191a1b',{roughness:.45,metalness:.1,envMapIntensity:.35}),light=k.mat('#4a4b4c',{roughness:.5,metalness:.25,envMapIntensity:.45}),panel=glow('#45464b','#404145'),rub=glow('#1c1d1f','#1e1f21'),pol=k.mat('#cfd2d3',{metalness:.7,roughness:.25,envMapIntensity:.8});
 const root=new T.Group;root.position.y=-57.5*S;k.scene.add(root);
 /* ---- housing: rounded outline that runs from the sloped front to the upright rear ---- */
 const outline=(w,h,r,n=8)=>{const p=[],a=w/2;for(const [cx,cy,s] of [[a-r,r,-.5],[a-r,h-r,0],[-a+r,h-r,.5],[-a+r,r,1]])for(let i=0;i<=n;i++){const t=(s+i/n/2)*Math.PI;p.push([cx+Math.cos(t)*r,cy+Math.sin(t)*r])}return p};
 const loft=(A,B,m)=>{const g=new T.BufferGeometry,v=[],ix=[],n=A.p.length,at=(q,[x,y])=>{const t=y/q.h;v.push(x*S,(q.b[1]+(q.t[1]-q.b[1])*t)*S,(q.b[0]+(q.t[0]-q.b[0])*t)*S)};A.p.forEach(p=>at(A,p));B.p.forEach(p=>at(B,p));for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(i,i+n,j,j,i+n,j+n)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material.side=T.DoubleSide;return o};
 const sec=(b0,t0,r,w=282)=>{const h=Math.hypot(t0[0]-b0[0],t0[1]-b0[1]);return{b:b0,t:t0,h,p:outline(w,h,r)}};
 const a0=sec([0,15.5],[-30,115],9.5),a1=sec([-7,13],[-37,113],9.5),a2=sec([-60,3],[-60,104.6],8),a3=sec([-123,1.5],[-123,84],7);
 root.add(loft(a0,a1,metal));root.add(loft(a1,a2,metal));root.add(loft(a2,a3,metal));
 /* base with the long air slot between it and the front */
 k.put(root,k.rbox(273*S,9.6*S,110*S,2.5*S,metal,.6*S),0,6*S,-121.5*S);k.put(root,k.box(246*S,3.4*S,6*S,blk),0,12.6*S,-8.6*S);for(let i=0;i<9;i++)k.put(root,k.box(2.4*S,3.4*S,6.2*S,metal),P(479+i*100.4,0)[0]*S,12.6*S,-8.5*S);
 /* ---- sloped front ---- */
 const hold=new T.Group;hold.position.set(0,Y0*S,0);hold.rotation.x=-LEAN;root.add(hold);const f=k.face(null,'left',0,0,0);hold.add(f);
 const shape=(x0,x1)=>{const s=new T.Shape,pts=outline(279.4,FH-2.6,8.6,12).map(([x,y])=>[x,y+1.3]).filter(q=>q[0]>=x0-.01&&q[0]<=x1+.01);const c=[];if(x0>-139)c.push([x0,FH-1.3],[x0,1.3]);if(x1<139)c.push([x1,1.3],[x1,FH-1.3]);let all=[...pts,...c];const mx=all.reduce((a,p)=>a+p[0],0)/all.length,my=FH/2;all.sort((p,q)=>Math.atan2(p[1]-my,p[0]-mx)-Math.atan2(q[1]-my,q[0]-mx));all.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x*S,y*S));s.closePath();return s};
 for(const [x0,x1,m] of [[-140,-116.2,light],[-116,116,face],[116.2,140,light]])put(f,ext(shape(x0,x1),1,m,.15),[0,0],0);
 {const m=body('#0d0e10');const o=loft({b:[0,0],t:[0,FH],h:FH,p:outline(282,FH,9.5)},{b:[.9,1.3],t:[.9,FH-1.3],h:FH-2.6,p:outline(279.4,FH-2.6,8.6)},m);f.add(o)}
 const Z=1.2,q=(x0,x1,y0,y1)=>[F(x0,300)[0],F(x1,300)[0],F(0,y0)[1],F(0,y1)[1]];
 R.display(f,'keydisp',q(441.5,1159,392,240),q(456.500,1135.5,378,250),1640,(c,W,H,s)=>L.keys(c,W,H,s,0),Z);
 R.display(f,'info',q(1189,1341,393,157),q(1198,1332.5,385,169),620,L.info,Z,{zoom:4});
 R.levers(f,[[506,588,670,753,835,917,999,1081].map(x=>F(x,195)),[499,583,667,750,834,917,1000,1084].map(x=>F(x,440))].flat(),Z);
 f.traverse(o=>{if(o.userData.lever)o.userData.lever.scale.z=.68});
 for(const [id,o,x,y] of [['nfc',()=>R.nfc(1),1173,294],['bt',()=>R.bt(1),1173,348]])k.part(id,put(f,o(),F(x,y),Z),{zoom:3});
 k.part('panelmic',put(f,(()=>{const g=new T.Group;g.add(cyl(1,.12,blk));return g})(),F(1121,143),Z),{zoom:3});k.part('light',put(f,(()=>{const g=new T.Group;g.add(cyl(1.1,.12,k.mat('#4e5052',{roughness:.3})));return g})(),F(1412,187),Z),{zoom:3});
 text(f,'DSP-1216HL',F(1296,137),2.3,{z:Z+.1,c:'#f2f4f4'});
 for(const x of [346,1414])k.part('speaker',put(f,R.grille(19,38,21,i=>i%2?9:8,null,2,1.72,.7),F(x,316),Z),{zoom:3.6});
 {const p=F(386,194);put(f,rb(20,13.8,1.1,6.8,metal,.3),p,Z-.2);const g=new T.Group;g.add(lathe([[6,0],[6,.3],[5.6,.6],[5.2,.1]],body('#3a3b40')));g.add(flat(cyl(5.4,.12,blk)));g.add(ring(4.4,3.3,.3,pol));k.part('micjack',put(f,g,F(374,194),Z+.9),{zoom:3});R.micLight(f,F(414,194),Z+.9);R.goose(f,F(374,194),Z+.9)}
 for(const [x,r] of [[1207,8.2],[1371,10.1]])put(f,(()=>{const g=new T.Group;g.add(ring(r,r-1.1,.5,metal));g.add(flat(cyl(r-1,.15,blk)));return g})(),F(x,461),Z);
 R.encoder(f,'small',F(1207,461),Z,5.5,14,'mic','#8b8d8f');R.encoder(f,'big',F(1371,461),Z,8.4,14.5,'spk','#8e1108');
 /* ---- sloped top with the grille of the woofer ---- */
 {const h=new T.Group,A=Math.atan2(31,93);h.position.set(0,99.8*S,-76.5*S);h.rotation.x=-A;root.add(h);const t=k.face(null,'top',0,0,0);h.add(t);const g=new T.Group,tr=(w0,w1,d,r)=>{const s=new T.Shape,a=w0/2,c=w1/2,e=d/2;s.moveTo((-a+r)*S,-e*S);s.lineTo((a-r)*S,-e*S);s.quadraticCurveTo(a*S,-e*S,a*S,(-e+r)*S);s.lineTo(c*S,(e-r)*S);s.quadraticCurveTo(c*S,e*S,(c-r)*S,e*S);s.lineTo((-c+r)*S,e*S);s.quadraticCurveTo(-c*S,e*S,-c*S,(e-r)*S);s.lineTo(-a*S,(-e+r)*S);s.quadraticCurveTo(-a*S,-e*S,(-a+r)*S,-e*S);return s};
  g.add(ext(tr(149,152,74,9),.5,k.mat('#3a3b40',{roughness:.45,metalness:.3,envMapIntensity:.5}),.2));k.put(g,flat(new T.Mesh(new T.ShapeGeometry(tr(138,140,63,8)),k.mat('#1d1e21',{roughness:.6}))),0,0,.56*S);k.put(g,R.grille(1,1,33,i=>i%2?69:68,null,2,1.85,.62),0,0,.5*S);k.part('woofer',put(t,g,[0,0],.1),{zoom:5})}
 /* ---- underside ---- */
 const bt=k.face(null,'bottom',0,1.4*S,-61.5*S);root.add(bt);const U=(x,y)=>[(x-880)/4.24,(309-y)/4.24];
 for(const x of [388,1371])put(bt,rb(5,15,1.4,2.4,blk,.3),U(x,132),0);
 for(const [x,y] of [[353,135],[353,217],[353,453],[314,310],[1407,131],[1407,213],[1407,448],[1446,310],[880,126]])put(bt,(()=>{const g=new T.Group;g.add(ring(3.6,2.7,.3,blk));g.add(cyl(2.6,.5,pol));return g})(),U(x,y),0);
 /* seam of the cover plate */
 {const pt=[[328,570],[328,190],[337,181],[421,181],[430,190],[430,232]];for(let i=1;i<12;i++){const a=Math.PI*(1+i/12);pt.push([493+Math.cos(a)*63,232-Math.sin(a)*63])}pt.push([556,232],[556,190],[565,181],[1423,181],[1432,190],[1432,570]);const l=[];pt.slice(1).forEach((p,i)=>{const [a,c]=[U(...pt[i]),U(...p)],d=Math.hypot(c[0]-a[0],c[1]-a[1]),g=new T.PlaneGeometry(d*S,.5*S);g.rotateZ(Math.atan2(c[1]-a[1],c[0]-a[0]));l.push([g,(a[0]+c[0])/2*S,(a[1]+c[1])/2*S,.25*S])});bt.add(b.merge(l,body('#050506')))}
 {const g=new T.Group;for(const s of [-1,1]){const m=k.rbox(8.5*S,115*S,.6*S,4*S,k.mat('#2f3037',{roughness:.5,metalness:.2,envMapIntensity:.4}),.1*S);m.rotation.z=s*Math.PI/4;g.add(m)}k.part('vesa',put(bt,g,U(880,358),0),{zoom:5});for(const x of [-37.5,37.5])for(const y of [-37.5,37.5])k.part('vesa',put(bt,(()=>{const o=new T.Group;o.add(ring(2.6,1.9,.4,metal));o.add(flat(cyl(1.9,.2,blk)));return o})(),[U(880,0)[0]+x,U(0,358)[1]+y],.6),{zoom:4});for(const x of [761,999])for(const y of [239,478])put(bt,cyl(3,.5,pol),U(x,y),.6)}
 k.part('thread',put(bt,(()=>{const g=new T.Group;g.add(ring(4.2,3.2,.5,k.mat('#4a4b52')));g.add(flat(cyl(3.2,.25,blk)));return g})(),U(880,358),.7),{zoom:4});
 for(const x of [429,561])k.part('grub',put(bt,(()=>{const g=new T.Group;g.add(ring(3.9,1.7,.5,pol));g.add(flat(cyl(1.7,.2,blk)));return g})(),U(x,507),0),{zoom:4});
 /* ---- rear ---- */
 const r=k.face(null,'right',0,0,-123*S);root.add(r);const z=1.4;
 put(r,ext(rrs(281,82,7),.6,metal,.2),[0,42.7],0);
 put(r,(()=>{const s=rrs(256,77,3);return ext(s,1.2,panel,.2)})(),[0,44.3],0);
 const rt=(t,x,y,h=2.3,o={})=>text(r,t,Q(x,y),h,{z:z+.1,c:'#f2f4f4',...o}),scr=(x,y,q=2.2)=>put(r,(()=>{const g=new T.Group;g.add(lathe([[q,0],[q,.5],[q*.6,1.1],[0,1.2]],k.mat('#77797b',{metalness:.7,roughness:.3,envMapIntensity:.7}),20));k.put(g,flat(cyl(q*.35,.1,blk,{seg:6})),0,0,1.2*S);return g})(),Q(x,y),z);
 for(const [x,y] of [[778,256],[1282,256],[325,400],[325,488],[1262,453],[1408,455],[1434,488],[924,558],[1243,400],[541,278],[625,362],[639,278],[723,362],[737,435],[834,435],[820,519],[917,519],[931,435],[1028,435],[1014,519],[1111,519]])scr(x,y);scr(535,476,3.6);
 {const c=[[[[119,-122],[64,-158],[-6,-163],[-76,-146],[-131,-102],[-151,-59],[-91,26]],[[-91,26],[-89,-14],[-66,-59],[-16,-99],[44,-116],[119,-122]]],[[[-159,-34],[-163,56],[-131,116],[-76,151],[-16,164],[31,162]],[[31,162],[67,68],[34,88],[-16,93],[-76,71],[-126,26],[-159,-34]]],[[[74,-57],[124,-42],[164,-14],[164,46],[134,106],[94,146],[49,163]],[[49,163],[84,106],[97,56],[96,-4],[74,-57]]]].map(q=>q.map(e=>e.map(([x,y])=>[x/8.5,-y/8.5])));k.part('fan',put(r,R.fanSwirl(c),Q(435,323),z),{zoom:3.6})}
 /* round connector frame with the push tab of a latching socket */
 const tab=g=>{const s=rrs(10.6,9.5,4.2);k.put(g,ext(s,1.6,pol,.4),0,12.9*S,.4*S);const a=k.ring(9*S,8*S,.5*S,pol);return g},shell=(R0,lat)=>{const g=new T.Group;g.add(lathe([[R0,0],[R0,1.6],[R0-.7,2.2],[R0-1.9,2.2],[R0-2.2,1.2]],rub,48));g.add(flat(cyl(R0-2,.9,body('#0c0d0e'))));if(lat)tab(g);return g};
 for(const [x,t] of [[583,'ETH 1'],[682,'ETH 2']]){const g=shell(11,1);k.put(g,flat(cyl(8.7,.3,glow('#33353a','#2f3134'))),0,0,.9*S);const p=[[-6.2,3.6],[6.2,3.6],[6.2,-3],[3.4,-3],[3.4,-4.6],[1.700,-4.6],[1.700,-6],[-1.7,-6],[-1.7,-4.6],[-3.4,-4.6],[-3.4,-3],[-6.2,-3]].reverse();k.put(g,flat(ext(R.poly(p),.15,blk,0)),0,0,1.25*S);for(const s of [-1,1])k.put(g,k.box(1.6*S,4*S,.5*S,pol),s*6.7*S,.3*S,1.4*S);k.part('eth',put(r,g,Q(x,323),z),{zoom:3.4});rt(t,x,380)}
 k.part('sd',put(r,(()=>{const g=new T.Group;g.add(rb(19,6.4,1.2,.3,rub,.2));k.put(g,k.box(11.6*S,1*S,.7*S,'#3b3d3f'),0,-1.6*S,1.3*S);k.put(g,flat(cyl(3.4,.3,body('#2a2c2d'))),0,.2*S,1.1*S);return g})(),Q(776,360),z),{zoom:3});rt('SD',775,394);
 k.part('mx2',put(r,b.bncs([[0,0]],.74),Q(1105,279),z),{zoom:3});rt('MATRIX',1053,281);
 k.part('mx1',put(r,R.rj(16.2,14,1,0),Q(1188,280),z),{zoom:3});rt('MATRIX 1',1188,323);k.part('mgnt',put(r,R.rj(16.2,14,1,R.LED),Q(1375,280),z),{zoom:3});rt('MGNT',1375,323);
 k.part('usbc',put(r,R.usbC(),Q(1282,301),z),{zoom:2.8});rt('USB',1282,323);k.part('sfp',put(r,R.sfp(),Q(1087,352),z),{zoom:3.2});k.part('dp',put(r,(()=>{const g=new T.Group,o=R.dport();o.rotation.z=Math.PI;g.add(o);return g})(),Q(1375,360),z),{zoom:2.8});rt('DP',1375,393);
 for(const [x,t,l] of [[1200,'HEADSET A',1200],[1288,'HEADSET B',1284]]){const g=new T.Group;g.add(rb(21.4,14.4,1.6,7.2,rub,.6));k.put(g,flat(k.rbox(16*S,9.6*S,.1*S,4.7*S,body('#0e0f10'),0)),0,0,.85*S);const u=R.usbC();k.put(g,u,0,0,.9*S);k.part('husb',put(r,g,Q(x,366),z),{zoom:3});rt(t,l,413)}
 k.part('power',put(r,R.iec(30,22,1),Q(435,462),z),{zoom:3.6});rt('INPUT 100-240 V AC\n50-60 Hz\nmax 2A',435,536,2.2);
 k.part('gpiin',put(r,R.dsub(false),Q(632,435),z),{zoom:3.2});rt('GPI-IN',631,468);k.part('gpiout',put(r,R.dsub(true),Q(632,501),z),{zoom:3.2});rt('GPI-OUT',635,535);
 const pins3=(g,male)=>{for(const [x,y] of [[-4.2,1],[4.2,1],[0,-3.4]])k.put(g,male?cyl(.95,2.6,gold,{seg:14}):flat(cyl(1.45,.1,blk)),x*S,y*S,(male?1:2.25)*S)};
 for(const [x,m,t] of [[778,0,'AUDIO A\nIN'],[876,1,'AUDIO A\nOUT'],[973,0,'AUDIO B\nIN'],[1070,1,'AUDIO B\nOUT']]){const g=shell(11,!m);if(!m)k.put(g,flat(cyl(8.6,1.300,glow('#33353a','#34363a'))),0,0,.9*S);pins3(g,m);k.part(m?'aout':'ain',put(r,g,Q(x,475),z),{zoom:3.4});rt(t,x,545)}
 for(const [x,t] of [[1197,'HEADSET A'],[1329,'HEADSET B']]){const g=shell(9.7,0);for(const [px,py] of [[-3.8,1],[3.8,1.2],[2.2,-3.2],[-2.2,-3.2]])k.put(g,cyl(.8,2.2,gold,{seg:14}),px*S,py*S,1*S);k.put(g,k.box(3.8*S,.9*S,.6*S,gold),0,4.9*S,1*S);k.part('xlr',put(r,g,Q(x,475),z),{zoom:3.2});rt(t,x,538)}
 /* handle bars, one on each side, also guards for the cables */
 for(const s of [-1,1]){const pts=[[131,78,-120],[132,78,-136],[134.5,74,-150],[137,62,-160],[137.300,40,-161],[137.300,14,-161],[137,6,-157],[136.500,4.500,-146],[136,4.500,-112]].map(([x,y,zz])=>new T.Vector3(s*x*S,y*S,zz*S));const o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'centripetal'),90,3.5*S,16),metal);root.add(o);k.part('bars',o,{zoom:7,n:[0,0,-1]});k.put(root,k.rbox(5*S,1.4*S,27*S,.5*S,blk,.2*S),s*136*S,.7*S,-155*S)}
};
