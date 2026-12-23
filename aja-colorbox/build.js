// AJA ColorBox, 3D model. 104.1 x 193 x 42.1 mm (manual p. 72; the drawing on p. 10 says 191.6 deep). s = scene units per millimetre.
// Front and back are measured in AJA's photo of both sides (about 26 photo pixels per mm). The top print is straightened out of the same photo.
const CB_BUILD=k=>{
 const s=.075,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,u=P.u,W=104.1,D=191.6,H=42.1,INK='#eef1f2',root=k.group(null,0,0,0);
 const coat=P.paint('#1c1d1f',.88),lid=P.paint('#1c1d1f',.88),blk=P.dk('#0c0d0f',.4),part=(i,g,q={})=>k.part(i,g,{zoom:3.4,...q}),wid=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s};
 // text drawn to a measured width
 const tx=(f,t,x,y,h,w,q={})=>{const o=P.text(t,h,{color:INK,w:700,...q}),g=new T.Group;if(w)o.scale.x*=w/wid(o);g.add(o);return put(f,P.flat(g),x,y,.06)};
 const pill=(x,y,w=8.2,h=4.25)=>P.rr(w,h,h/2,x,y,8);
 // ---- case: a tray with bottom, front and back, and a cover over the top and the sides
 const cs=new T.Group;root.add(cs);
 put(cs,rb(W-2.6,D-3,1.2,.6,coat,.2),0,0,0);cs.children[0].rotation.x=-Math.PI/2;cs.children[0].position.set(0,u(-H/2),u(D/2-1.5-(D-3)/2));
 {const g=new T.Group;g.add(rb(W,D,1.3,1.6,lid,.6));g.rotation.x=-Math.PI/2;put(cs,g,0,H/2-1.3,0);for(const e of [-1,1]){const h=new T.Group;h.add(rb(D,H-1.2,1.1,.7,lid,.35));h.rotation.y=e*Math.PI/2;put(cs,h,e*(W/2-1.1),-.4,0)}}
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2)),U=k.face(cs,'top',0,u(H/2),0),B=new T.Group;B.rotation.x=Math.PI/2;B.position.y=u(-H/2);root.add(B);
 const X=x=>(x-964.5)/17.28,Y=y=>(556-y)/16.8,x2=x=>(x-951)/17.4,y2=y=>(560-y)/16.95;
 const plate=(f,holes)=>{const g=P.holed(P.rr(W-2.3,H-1.4,.5),holes,1.3,coat,.15);put(f,g,0,-.5,-1.6);const d=bx(W-3.4,H-3,.2,HOLE);put(f,d,0,-.4,-3)};
 const vf=[],vr=[];for(const y of [309,413,516,619,720,823])for(const x of [703,873,1044,1215])vf.push(pill(X(x),Y(y)+.5));for(const [y,L] of [[332,[167,343,517,691,866,1039,1212,1385]],[437,[167,343,517,691,866,1039,1212,1385]],[543,[1039,1211,1385]]])for(const x of L)vr.push(pill(x2(x),y2(y)+.5,8.05,4.2));
 plate(F,vf);plate(R,vr);
 // ---- top print, x from the left and z from the back edge in mm
 const tp=(t,x,z,w,h=1.75)=>tx(U,t,x-W/2,D/2-z,h,w),ar=(x,z,up)=>put(U,P.flat(pl(up?[[-2.1,-3.2],[2.1,-3.2],[0,3.2]]:[[0,-3.2],[2.1,3.2],[-2.1,3.2]],.04,P.ink(INK))),x-W/2,D/2-z,.03);
 tp('POWER',15.1,9.2,9.2);tp('10-18 VDC',15.1,12.2,9.8,1.4);tp('LAN',15.1,20.6,4.6);tp('HDMI OUT',37.2,21.4,12.2);tp('SDI OUT',56.8,22,9.8);tp('SDI LOOP',74.2,22.4,11.6);tp('SDI IN',91.6,22.8,7.4);ar(37.2,13.2,1);ar(56.8,14.2,1);ar(74.2,14.2,1);ar(91.6,14.6,0);
 tp('ColorBox',52.2,103,28.7,5.2);tp('IN-LINE COLOR TRANSFORM',52.2,110,45.4,2.5);tp('USB',9.9,170.6,5.2);tp('OTG',9.9,173.6,5.4);tp('SELECT',23.3,174.6,10);tp('ON/OFF',81.2,172.9,9.2);
 // ---- front
 const fl=(t,x0,x1,y,h)=>tx(F,t,X((x0+x1)/2),Y(y),h,(x1-x0)/17.28);
 fl('ColorBox',1343,1789,306,4.3);fl('USB',201,290,610,1.95);fl('OTG',199,293,658,1.95);fl('SELECT',380,550,661,1.95);fl('SDI LOCK',1658,1835,680,1.65);fl('STATUS',1660,1793,767,1.65);
 const lamps=[];
 const led=(y,key)=>{const g=new T.Group;g.add(cy(1.3,.05,HOLE));const d=k.mesh(new T.SphereGeometry(u(1.1),20,10,0,Math.PI*2,0,Math.PI/2),k.mat('#1a1c1e',{roughness:.3,metalness:0}).clone());d.rotation.x=Math.PI/2;d.scale.y=.5;put(g,d,0,0,.04);const f=P.flat(cy(1,.05,P.ink('#fff'))),h=P.flat(cy(2.2,.02,P.ink('#fff')));h.material.transparent=true;h.material.opacity=.3;h.material.depthWrite=false;put(g,h,0,0,.06);put(g,f,0,0,.56);lamps.push([key,f,h]);return put(F,g,X(1620),Y(y),0)};
 part('lock',led(678,'lock'),{zoom:2.6});part('status',led(766,'st'),{zoom:2.6});
 part('reset',put(F,cy(.9,.06,HOLE),X(259),Y(399),.02),{zoom:2.6});
 const sb=new T.Group;sb.add(cy(3.3,.05,HOLE));{const c=new T.Group;c.add(cy(2.45,1,blk,{seg:44}));put(c,cy(2.45,.3,blk,{top:2.2,seg:44}),0,0,1);put(sb,c,0,0,0);lamps.push(['hw',c])}part('select',put(F,sb,X(460),Y(752),0),{press:.5,zoom:3});
 {const g=new T.Group,G='#cfe07a';g.add(rg(5.1,4.4,.35,P.dk('#08090a',.4)));g.add(cy(4.4,.05,HOLE));put(g,cy(4.3,1.3,k.mat('#b9c95a',{roughness:.45,metalness:0}),{seg:48}),0,0,0);const f=P.flat(cy(4.15,.06,P.ink('#c3d95a')));put(g,f,0,0,1.3);put(g,P.flat(cy(3.2,.05,P.ink(G))),0,0,1.33);const y=P.sym('power','#5d6330',.95);put(g,y,0,-.1,1.42);part('power',put(F,g,X(1440),Y(716),0),{press:.4,zoom:3})}
 const o5=[[-3.75,2],[-3.75,-.35],[-3.1,-.95],[-3.1,-1.95],[3.1,-1.95],[3.1,-.95],[3.75,-.35],[3.75,2]],i5=o5.map(p=>[p[0]*.86,p[1]*.78]);
 {const g=new T.Group;g.add(P.holed(o5,[i5],.45,NI,.08));g.add(pl(i5,.1,HOLE));put(g,bx(4.6,1.1,.35,P.dk('#2a2c2e',.6)),0,.25,.08);for(let i=0;i<5;i++)put(g,bx(.34,.55,.4,GOLD),-1.6+i*.8,-.1,.1);part('usb',put(F,g,X(244),Y(778),0),{zoom:2.8})}
 // ---- back, x as seen from behind
 const rl=(t,x0,x1,y,h=1.85)=>tx(R,t,x2((x0+x1)/2),y2(y),h,(x1-x0)/17.4);
 rl('SDI IN',215,345,517);rl('SDI LOOP',483,671,516);rl('SDI OUT',794,953,515);rl('HDMI OUT',1115,1307,641);rl('LAN',1551,1628,568);rl('POWER',1680,1826,265);rl('10-18',1731,1824,368,1.7);rl('VDC',1737,1813,411,1.7);
 const hex=(r,h,m,a=0)=>pl(Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3+a),r*Math.sin(i*Math.PI/3+a)]),h,m,.35),thread=(g,r,a,b,m)=>{for(let z=a;z<b-.3;z+=.7)put(g,rg(r,r-.6,.4,m),0,0,z);put(g,rg(r-.32,r-1.4,b-a,m),0,0,a)};
 // BNC: round washer, nut, thread, barrel with two bayonet pins, gold contact. 18 mm long (drawing p. 10)
 const bnc=a=>{const g=new T.Group;g.add(rg(7.8,5,.7,NI2));put(g,hex(7.6,2.2,NI,a),0,0,.7);thread(g,6.2,2.9,5.4,NI);put(g,rg(5,4.25,12,NI),0,0,5.4);put(g,rg(5.15,4.25,.6,NI),0,0,17.4);put(g,cy(4.3,6.5,P.dk('#24211d',.55)),0,0,3);put(g,rg(4.25,3.7,9,NI2),0,0,7);put(g,cy(1.6,2,P.dk('#2c2822',.5)),0,0,9.5);put(g,cy(.8,3.4,GOLD),0,0,10);put(g,cy(.38,.05,HOLE),0,0,13.4);for(const q of [1,-1]){const h=new T.Group;h.add(cy(1,1.1,NI,{seg:16}));h.rotation.x=-q*Math.PI/2;put(g,h,0,q*4.8,13.6)}return g};
 part('sdiin',put(R,bnc(.45),x2(276),y2(721),0));part('loop',put(R,bnc(.52),x2(571),y2(719),0));part('sdiout',put(R,bnc(.2),x2(868),y2(716),0));
 {const g=P.hdmi();g.scale.set(.94,.9,1);part('hdmi',put(R,g,x2(1206),y2(765),0),{zoom:3})}
 {const g=new T.Group,op=[[-6,-4.7],[6,-4.7],[6,2.2],[4.2,2.2],[4.2,3.3],[2.2,3.3],[2.2,4.6],[-2.2,4.6],[-2.2,3.3],[-4.2,3.3],[-4.2,2.2],[-6,2.2]],w=P.rr(2.3,3.4,.15,0,0,2),at=q=>w.map(p=>[p[0]+q*7.55,p[1]+2.95]);g.add(bx(18.6,12.8,.05,HOLE));g.add(P.holed(P.rr(17.8,11.9,.4),[op,at(-1),at(1)],1.3,NI,.12));put(g,bx(12.2,9.4,.15,HOLE),0,0,.06);for(let i=0;i<8;i++){put(g,bx(.55,2.4,.05,P.ink('#c79a3e')),-3.57+i*1.02,-3.1,.9);put(g,bx(.45,3,.05,P.dk('#5a4a26',.5)),-3.57+i*1.02,-.6,.4)}for(const q of [-1,1])put(g,bx(2.3,3.4,.95,P.dk('#77787d',.4)),q*7.55,2.95,.1);for(const q of [-5.2,5.1])put(g,rb(1.6,1,.5,.2,NI,.05),q,6.25,.3);part('lan',put(R,g,x2(1590),y2(725),0),{zoom:3.2})}
 // power: 4-pin mini XLR in a hex nut, 5.8 mm deep (drawing p. 10)
 {const g=new T.Group;g.add(P.holed(Array.from({length:6},(_,i)=>[7.9*Math.cos(i*Math.PI/3+Math.PI/2+.06),7.9*Math.sin(i*Math.PI/3+Math.PI/2+.06)]),[P.rr(9.6,9.6,4.8)],2.3,NI,.35));thread(g,6,2.3,4.6,NI);put(g,rg(5.7,4.7,3.4,NI),0,0,2.4);g.add(cy(4.75,1.1,P.dk('#1a1613',.6)));for(const [x,y] of [[-1.4,2.6],[1.6,.05],[-1.55,-1.85],[-.65,.3]])put(g,cy(.72,3.4,GOLD,{top:.5}),x,y,1);put(g,bx(1.1,2.1,4,NI2),-4.3,.2,1.1);part('dc',put(R,g,x2(1607),y2(405),0),{zoom:3.4})}
 // ---- underside: two holes with 4-40 thread and a square that the drawing shows without a name
 for(const z of [55.4,157]){const g=new T.Group;g.add(rg(2.2,1.45,.15,NI2));g.add(cy(1.45,.1,HOLE));part('holes',put(B,g,0,D/2-z,.02),{zoom:4})}
 {const o=P.outline(51,51,1.5,0,D/2-93.7,.18);o.material.color.set('#4a4c4f').convertSRGBToLinear();put(B,o,0,0,.05)}
 part('case',cs,{zoom:9,at:[0,u(H/2),0]});
 root.add(k.screen(.001,.001,5,(g,w,h,st)=>{const L=st.L||{lock:'#4dff5e',st:'#4dff5e'};for(const [key,f,q] of lamps){if(key=='hw'){f.position.z=st.hw?u(-.5):0;continue}const on=!!L[key];f.visible=q.visible=on;if(on){f.material.color.set(L[key]).convertSRGBToLinear();q.material.color.copy(f.material.color)}}}));
 P.backlight(root)};
