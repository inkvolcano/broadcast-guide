/* EM 9046. Outside size 449 x 177 x 496 mm (W x H x D, without handles) from the specifications. There is no size drawing: the front is measured in the pictures
   on PDF pages 18 and 50 of the manual, the back in the picture on page 19. Local x to the right and y up from the middle, z out of the panel. */
function buildEM9(k){
 const U=.02,N=SN(k,U),T=k.T,g=k.group(null,0,0,0);g.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.7,metalness:.2,envMapIntensity:.4,...o}),alu=M('#54575a',{metalness:.45,roughness:.5}),dark=M('#26282a'),ear=M('#1b1d1f'),silver=M('#8d9092',{metalness:.3,roughness:.55}),blk=M('#0c0d0e'),gloss=M('#050607',{roughness:.22}),rubber=M('#101112',{metalness:0}),ink='#1b1d1e',w='#e8ebec';
 const FZ=248,BZ=-248,box=(x,y,z,a,b,c,m)=>{const q=k.box(a,b,c,m);q.position.set(x,y,z);g.add(q);return q};
 /* housing */
 box(0,0,-6,447,176,470,alu);
 const F=k.group(g,0,0,FZ-12),fx=x=>(x-889)*.3838,fy=y=>(766-y)*.3865,on=(o,x,y,z=0)=>k.put(F,o,fx(x),fy(y),z),part=(id,o,x,y,z=0,q={})=>{on(o,x,y,z);return k.part(id,o,{zoom:4,n:[0,0,1],...q})};
 /* bars at the top and bottom, with screws */
 for(const [y,h,n] of [[554.5,35,[348,685,1103,1434]],[975,40,[355,691,1095,1421]]]){on(k.rbox(449,h*.3865,12,1,alu,.6),889,y,0);for(const x of n)on(N.screw(2.7,'#8c9092'),x,y,12)}
 on(k.box(449,148,2,dark),889,764,0);
 /* ventilation fins */
 {const v=new T.Group;for(const [a,b] of [[330,462],[1316,1448]])for(let i=0;i<13;i++){const f=k.box((b-a)*.3838,1.8,11,alu);f.position.set(fx((a+b)/2),fy(585+i*27.6),5);f.rotation.x=.42;v.add(f)}F.add(v);k.part('vent',v,{zoom:22,n:[0,0,1]})}
 /* centre panel with the sloping top and the tab below */
 {const s=k.shape([[fx(452),fy(588)],[fx(1322),fy(588)],[fx(1322),fy(932)],[fx(1187),fy(932)],[fx(1172),fy(947)],[fx(610),fy(947)],[fx(595),fy(932)],[fx(452),fy(932)]]);on(k.ext(s,16,silver,.5),889,766,0);const t=k.box((1322-452)*.3838,6.5,16,silver);t.rotation.x=-.5;on(t,887,582,6.5)}
 const Z=16.1;on(k.rbox((1174-608)*.3838,(899-622)*.3865,.5,2,gloss,.1),891,760.5,Z);
 const scr=k.screen(174.6,104.9,1600,(c,W,H,s)=>e9Draw(c,W/E9W,s.v?s:E9ST,H/E9H));part('display',scr,891.5,761,Z+.65,{zoom:11});
 /* names on the glass, which light up */
 const tag=(id,t,x,y,pick,x2)=>{const o=new T.Group,q=k.text(t,{h:2.6,w:700,color:'#dfe5e7'});o.add(q);const l=N.led(1,pick,{off:'#23282b'});k.put(o,l,0,-4,0);part(id,o,x,y,Z+.7,{zoom:2.4})};
 {const o=new T.Group;o.add(k.text('clock',{h:2.6,w:700,color:'#dfe5e7'}));o.add(k.cable([[-3,-5.4,.1],[-1.5,-5.4,.1],[-1.5,-3.2,.1],[0,-3.2,.1],[0,-5.4,.1],[1.5,-5.4,.1],[1.5,-3.2,.1],[3,-3.2,.1]],.22,k.mat('#dfe5e7')));const l=N.led(.9,s=>s.led?.clock,{off:'#23282b'});k.put(o,l,6.5,0,0);part('clock',o,621,644,Z+.7,{zoom:2.4})}
 tag('net','net',622,696,s=>'');
 for(const [t,y] of [['live',746],['ch',808],['sys',870]]){const o=new T.Group;o.add(k.text(t,{h:2.6,w:700,color:'#dfe5e7'}));k.put(o,N.led(.9,s=>s.on===false?'':s.mode?(s.mode==t?'blue':''):t=='live'?'blue':'',{off:'#23282b'}),0,-3.6,0);on(o,622,y,Z+.7)}
 for(const [t,y] of [['save',648],['esc',746],['sync',809]])on(k.text(t,{h:2.6,w:700,color:'#dfe5e7'}),1159,y,Z+.7);on(k.text('+',{h:4.4,w:700,color:'#dfe5e7'}),1159,872,Z+.7);
 k.put(F,N.led(.9,s=>s.sync?'blue!':'',{off:'#23282b'}),fx(1159),fy(819),Z+.7);
 {const o=new T.Group;o.add(k.frame(12,20,2.4,.25,.15,'#3b4246'));k.put(o,k.rbox(11,19,.1,2,M('#120a0c',{roughness:.3}),.01),0,0,-.05);part('ir',o,1155.5,698,Z+.6,{zoom:3})}
 /* square buttons */
 const btn=(id,x,y,lit)=>{const o=new T.Group;o.add(k.rbox(14.2,11.4,.6,1.6,blk,.2));k.put(o,k.rbox(12.6,9.8,4.2,1.5,rubber,.7),0,0,.3);if(lit){const l=k.box(8.8,3.4,.3,'#333');l.material=new T.MeshBasicMaterial({color:'#333'});k.put(o,l,0,-1,4.5);k.screens.push(s=>l.material.color.set(s.on===false?'#e02a1c':'#3a3f42').convertSRGBToLinear())}part(id,o,x,y,Z,{zoom:3,press:1.4})};
 btn('standby',515,877,1);btn('live',581,750);btn('ch',581,813);btn('sys',581,877);btn('save',1207,646);btn('esc',1207,750);btn('sync',1207,813);btn('plus',1207,877);
 {const o=new T.Group;for(let i=0;i<8;i++){const x=690+i*57.5,b=k.group(o,fx(x),fy(922),Z);b.add(k.rbox(19.4,5.4,.5,1.6,blk,.15));k.put(b,k.rbox(17.8,4,2,1.4,rubber,.4),0,0,.3);k.put(b,k.box(13.8,1.1,.15,'#c9cfd1'),0,0,2.35);N.t(o,String(i+1),fx(x),fy(908),Z+.1,2.6,{color:ink})}F.add(o);k.part('chan',o,{zoom:11,n:[0,0,1]})}
 N.t(F,'Digital 9000',fx(539),fy(651),Z+.1,3,{color:ink,w:600});N.t(F,'EM 9046',fx(1206),fy(912),Z+.1,2.5,{color:ink,w:600});
 /* USB, standby sign, knobs, headphones */
 {const o=new T.Group;o.add(k.rbox(16.5,5.6,.4,.5,M('#5c6062'),.1));k.put(o,k.box(13.4,3.6,.2,'#050505'),0,0,.35);k.put(o,k.box(12,1.2,.3,'#d9d9d4'),0,.7,.4);part('usb',o,513,812,Z,{zoom:3});const c=k.mat(ink);const u=k.group(F,fx(513),fy(797),Z+.15);u.add(k.cable([[-3.4,0,0],[3.4,0,0]],.22,c),k.cable([[-1.8,0,0],[-.6,1.3,0],[1,1.3,0]],.2,c),k.cable([[-.8,0,0],[.4,-1.3,0],[1.6,-1.3,0]],.2,c));k.put(u,k.cyl(.65,.1,c),-3.4,0,0)}
 N.power(F,fx(515),fy(854),Z+.12,1.8,ink);
 {const o=new T.Group;o.add(k.cyl(15.5,1,blk));k.put(o,N.knob(14,18,'#1d1f20',{n:60,cap:'#131415'}),0,0,1);k.put(o,k.ring(12.5,11.8,.2,M('#6c7072')),0,0,19);k.part('jog',o,{zoom:5,n:[0,0,1],press:1.5});on(o,1263,700,Z);k.put(F,k.cyl(.8,.1,ink),fx(1260),fy(653),Z+.1);for(const e of [1,-1]){k.put(F,k.ext(k.shape([[e*7.2,-1],[e*4.8,.9],[e*4.4,-1.1]]),.1,k.mat(ink),0),fx(1260),fy(653),Z+.05);F.add(k.cable([[fx(1260)+e*1.4,fy(653),Z+.15],[fx(1260)+e*5.2,fy(653)-.3,Z+.15]],.2,k.mat(ink)))}}
 {const o=new T.Group;o.add(k.cyl(8,1,blk));k.put(o,N.knob(7,13,'#1d1f20',{n:36,cap:'#131415',mark:Math.PI*1.25}),0,0,1);part('vol',o,1274,814,Z,{zoom:3.4})}
 {const o=N.jack(6.3,{h:2.4,c:'#a2a6a8'});part('phones',o,1274,871,Z,{zoom:3.4});const c=k.mat(ink),u=k.group(F,fx(1273),fy(847),Z+.15);u.add(k.cable([[-1.8,-.6,0],[-1.7,1,0],[0,2.1,0],[1.7,1,0],[1.8,-.6,0]],.24,c));for(const e of [1,-1])k.put(u,k.box(.8,1.8,.1,ink),e*1.8,-.9,0)}
 /* rack ears with handles */
 {const o=new T.Group;for(const e of [1,-1]){const s=k.group(o,0,0,0);k.put(s,k.rbox(17,177,6,1,ear,.6),e*233,0,FZ-10);const h=k.group(s,e*236,0,FZ-6);const p=k.ext(k.shape([[0,86],[30,74],[36,68],[36,-72],[32,-80],[0,-88],[0,-76],[24,-68],[26,-64],[26,62],[23,66],[0,76]]),10,ear,1.2);p.rotation.y=-Math.PI/2;p.position.x=5;h.add(p);for(const y of [52,-52]){k.put(h,k.cyl(7,2,blk),e*-1,y,1);k.put(h,N.screw(5,'#4a4d50'),e*-1,y,2.4)}}g.add(o);k.part('ears',o,{zoom:24,n:[0,0,1]})}
 /* back: 0.329 mm for each dot of the picture */
 const B=N_f9(k,g,BZ),bx=x=>(x-972)*.329,by=y=>(473-y)*.3296,bp=(id,o,x,y,z=0,q={})=>{k.put(B,o,bx(x),by(y),z);return id?k.part(id,o,{zoom:4,n:[0,0,1],...q}):o},bt=(s,x,y,h=2.2,o={})=>N.t(B,s,bx(x),by(y),.72,h,{color:ink,...o});
 k.put(B,k.box(449,177,2,alu),0,0,-1);
 const pf=M('#4c4f52');const strip=(y0,y1,id)=>{const o=new T.Group,h=(y1-y0)*.3296,W=440;o.add(k.box(449,h,8,pf));const q=k.cyl(1.85,.2,'#040404',{seg:6});const gm=q.geometry||q.children?.[0]?.geometry,n=[];const rows=Math.floor((h-3)/4.1);for(let r=0;r<rows;r++)for(let c=0;c<Math.floor(W/4.7);c++)n.push([-W/2+3+c*4.7+(r%2)*2.35,h/2-3.4-r*4.1]);const im=new T.InstancedMesh(gm,k.mat('#040404',{roughness:1,envMapIntensity:.05}),n.length),m=new T.Matrix4;n.forEach(([x,y],i)=>{m.copy(q.matrix).setPosition(x,y,4.02);q.updateMatrix();m.multiplyMatrices(new T.Matrix4().makeTranslation(x,y,4.0),q.matrix);im.setMatrixAt(i,m)});o.add(im);k.put(B,o,0,by((y0+y1)/2),4);return o};
 {const v=new T.Group;B.add(v);for(const [a,b] of [[206,272],[678,742]]){const s=strip(a,b);v.add(s)}k.part('fan',v,{zoom:22,n:[0,0,1]})}
 for(const e of [1,-1])k.put(B,k.box(7,146,8,alu),e*221,0,4);
 const pan=(a,b,m=silver)=>{k.put(B,k.rbox((b-a)*.329-.5,126,.6,.4,m,.05),bx((a+b)/2),by(469),0);for(const x of [a+17,b-17])for(const y of [288,649]){const s=k.group(B,bx(x),by(y),.6);s.add(k.cyl(2.7,1,M('#9a9ea0',{metalness:.6})));const q=k.box(4.4,.6,.2,'#151515');q.rotation.z=.6;k.put(s,q,0,0,1)}},star=(x,y,r=2.6)=>k.put(B,N.screw(r,'#8b8f91'),bx(x),by(y),.4),grip=x=>{const o=new T.Group;o.add(k.rbox(16,26,1,.8,blk,.2));k.put(o,k.rbox(16,4,9,.8,blk,.4),0,-11,0);bp(0,o,x,626,.6)};
 pan(322,475);pan(479,616);pan(620,734);pan(738,1089);pan(1093,1449);pan(1453,1613);
 /* PSU */
 for(const [x,y] of [[362,352],[439,352],[408,411],[409,528],[364,592],[452,592]])star(x,y);bt('POWER',347,412);bt('OFF',341,454);bt('ON',341,489);bt('EM 9046 PSU',403,568);grip(406);
 k.put(B,k.frame(108*.329,96*.329,1,.4,.12,ink),bx(404),by(469),.65);
 {const o=new T.Group;o.add(k.rbox(12,25,.8,.8,blk,.2));const r=k.box(9.4,21,3,rubber);r.rotation.x=.12;k.put(o,r,0,0,1.8);k.put(o,k.box(.8,3.6,.3,w),0,-5.4,3.9);k.put(o,k.ring(1.7,1.2,.3,w),0,5.6,2.9);bp('mainsw',o,376,472,.6)}
 {const o=new T.Group,s=(a,b,f)=>k.shape([[-a,b],[a-3,b],[a,b-3],[a,-b+3],[a-3,-b],[-a,-b]]);o.add(k.ext(s(9.6,12.6),1.4,blk,.3));k.put(o,k.ext(s(8.2,11.2),.2,k.mat('#020202'),0),0,0,1.45);for(const [x,y] of [[-1,-6.5],[3,0],[-1,6.5]])k.put(o,k.box(5.4,1.7,4,N.met('#b9bdbf')),x,y,2.4);bp('mains',o,428,470,.6)}
 /* CCC */
 bt('SERVICE',547,289,2);{const o=new T.Group;const d=(a,b)=>k.shape([[-a,b],[a,b-1.3],[a,-b+1.3],[-a,-b]]);o.add(k.ext(d(4.6,9.6),1,N.met('#a7abad'),.3));k.put(o,k.ext(d(3.6,8.4),4,N.met('#c0c4c5'),.2),0,0,1);k.put(o,k.ext(d(3,7.8),.1,blk,0),0,0,5.05);for(let i=0;i<9;i++)k.put(o,k.cyl(.45,.3,'#d9b45a'),i<5?-1.3:1.3,i<5?5.4-i*2.7:4-(i-5)*2.7,5.1);for(const y of [13.4,-13.4])k.put(o,k.cyl(2.3,2,N.met('#a7abad'),{seg:6}),0,y,0);bp('service',o,565,346,.6)}
 const ether=(id,y)=>{const o=new T.Group;o.add(k.ring(12.6,9.4,1.8,blk));k.put(o,k.cyl(9.5,.3,'#0b0c0d'),0,0,0);k.put(o,N.rj45(13.2,11.2),0,0,.3);const p=k.rbox(4.6,10,2.4,2,ear,.3);k.put(o,p,-13.4,0,.2);k.put(o,k.text('PUSH',{h:1.3,w:700,color:w}),-13.4,0,2.75);bp(id,o,549,y,.6)};
 ether('lanup',441);ether('landown',517);bt('LAN',497,403);bt('UP',496,413);bt('LAN',497,484);bt('DOWN',501,494);
 {const o=new T.Group;for(const y of [471,548]){const l=k.cyl(1.1,.5,'#26352a');k.put(o,l,bx(584),by(y),.6)}B.add(o);k.part('lanled',o,{zoom:4,n:[0,0,1]})}
 bp('wcin',N.bnc(),509,590,.6);bp('wcout',N.bnc(),561,588,.6);bt('IN',492,612);bt('OUT',538,612);bt('WORD',600,585,1.9);bt('CLOCK',600,595,1.9);bt('EM 9046 CCC',550,650,2);
 {const o=k.rbox(36,124,.4,.4,silver,.05);bp('aux',o,677,469,.3,{zoom:9})}
 /* audio modules */
 const mod=(x0,t,L,id,mc,mt,nm)=>{const c=x0+175;bt(t,c,288,2.3);const o=new T.Group;for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=x0+54+i*79,y=390+r*106;k.put(o,N.xlrM({c:'#3b3d3f',r:11}),bx(x),by(y),.6);N.t(o,L[r*4+i],bx(x),by(y-42),.75,2.3,{color:ink});k.put(o,N.screw(1.9,'#9a9ea0'),bx(x-29),by(y-35),.4);k.put(o,N.screw(1.9,'#9a9ea0'),bx(x+30),by(y+34),.4)}B.add(o);k.part(id,o,{zoom:9,n:[0,0,1]});
  const q=new T.Group,d=(a,b)=>k.shape([[-a,b],[a,b],[a-2,-b],[-a+2,-b]]);q.add(k.ext(d(20.4,5.6),1,N.met('#a7abad'),.3));k.put(q,k.ext(d(19,4.4),4,N.met('#c0c4c5'),.2),0,0,1);k.put(q,k.ext(d(18.4,3.8),.1,blk,0),0,0,5.05);for(let i=0;i<25;i++)k.put(q,k.cyl(.45,.3,'#d9b45a'),i<13?-16.5+i*2.75:-15.1+(i-13)*2.75,i<13?1.4:-1.4,5.1);for(const e of [1,-1])k.put(q,k.cyl(2.3,2,N.met('#a7abad'),{seg:6}),e*23.6,0,0);bp(mc,q,c-4,584,.6,{zoom:5});bt(mt,c-4,609,2.3);bt(nm,c-4,650,2.2);grip(x0+55);grip(x0+295)};
 mod(737,'DIGITAL AUDIO OUT',['1/2','3/4','5/6','7/8','1/2','3/4','5/6','7/8'],'dao','dmc','DIGITAL MULTICORE','EM 9046 DAO');mod(1097,'ANALOG AUDIO OUT',['1','2','3','4','5','6','7','8'],'aao','amc','ANALOG MULTICORE','EM 9046 AAO');
 /* antennas */
 const nn=()=>{const g2=new T.Group;g2.add(k.cyl(11.4,2,N.met('#a9adaf'),{seg:6}));k.put(g2,k.cyl(9.2,1,N.met('#b9bdbf')),0,0,2);k.put(g2,k.ring(7.9,6.3,10,N.met('#b4b8ba')),0,0,3);for(let i=0;i<6;i++)k.put(g2,k.ring(8.1,7.8,.4,N.met('#8f9395')),0,0,5+i*1.3);k.put(g2,k.cyl(6.35,.2,'#1a1a1a'),0,0,3.2);k.put(g2,k.cyl(3.6,6,'#e5e2d8'),0,0,3.2);k.put(g2,k.ring(1.7,.9,8,N.met('#d9b45a')),0,0,3.2);return g2};
 for(const [id,t,x,y,s] of [['rfa','RF IN A',1494,412,1],['rfb','RF IN B',1570,341,1],['rfob','RF OUT B',1569,482,0],['rfoa','RF OUT A',1492,543,0]]){bp(id,nn(),x,y,.6);bt(t,x+2,y-42,2.1);if(s)bt('12 V ⎓ OUT  max. 200 mA',x,y+42,1.3)}bt('EM 9046 ASP',1574,548,2);bt('470-934 MHz',1574,568,1.8);for(const [x,y] of [[1497,338],[1571,413],[1491,589],[1568,589]])star(x,y);grip(1531);
 return g}
function N_f9(k,g,z){const f=k.group(g,0,0,z);f.rotation.y=Math.PI;return f}
const E9ST=(()=>{const d=EM9046();return d.state()})();
