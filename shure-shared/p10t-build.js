// Shure P10T, 3D model. Front, back and side: Shure's product photos (positions measured on the straight-on photos) and the drawings in the guide. Size: guide, Specifications.
const build=k=>{
 const s=.0215,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,rr=P.rr,INK='#e6e9ea',part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q}),G=()=>new T.Group;
 const W=411,H=44,D=343,blk=P.paint('#121314',.75),alu=P.paint('#2f3133',.55),rec=P.dk('#1d1f20',.6),root=k.group(null,0,0,0),SI=new PtSim,m=.1515,X=x=>(x-1348)*m,Y=y=>(149-y)*m;
 put(root,rb(W,H-.6,D-12,.8,blk,.3),0,0,-(D-12)/2);
 {const t=k.face(root,'top',0,u(H/2-.3),0);for(const x of [-1,1])for(const y of [-1,0,1])put(t,P.screw(2.6,.6),x*(W/2-9),y*(D/2-24),0)}
 // sides: oval opening near the back, screws near the front, rack ears
 for(const q of [1,-1]){const e=k.face(root,q>0?'rear':'front',u(q*W/2),0,0);put(e,pl(rr(13,19,6.4),.12,HOLE),q*(D/2-62),0,0);for(const [x,y] of [[-9,13],[-9,-13],[-24,13],[-24,-13]])put(e,P.screw(2.4,.5),q*(-D/2-x*1),y,0)}
 const F=k.face(root,'left',0,0,u(D/2-5)),Z=5;put(F,rb(W,H,5,1.2,alu,.4),0,0,0);
 // brushed look of the front: fine lines, a little lighter and darker
 {const ln=[P.ink('#3a3c3e'),P.ink('#2b2d2f')];for(let i=0;i<85;i++)put(F,P.flat(bx(W-3,.05,.012,ln[i%2])),0,H/2-1.6-i*.49+(i*7%5)*.05,Z+.006)}
 for(const q of [-1,1]){const e=P.holed(rr(36,H,1.6),[rr(10.5,6.6,3.2,q*8.5,14.2),rr(10.5,6.6,3.2,q*8.5,-14.2)],5,blk,.3);put(F,e,q*(W/2+18),0,-.6);put(F,P.screw(4,1.6),q*(W/2+7),0,4.4)}
 const at=(id,g,x,y,q)=>part(id,put(F,g,X(x),Y(y),Z),q),lab=(t,x,y,h,c={})=>put(F,P.text(t,{h,color:INK,w:500,...c}),X(x),Y(y),Z+.09);
 put(F,P.text('SHURE',{h:4.6,color:INK,w:700,align:'left'}),X(32),Y(43),Z+.09);
 for(const [t,y,h] of [['PSM1000',78,2.9],['P10T',114,2.9],['Dual Wireless Transmitter',138,1.85],['with Audio Reference',161,1.85],['Companding',184,1.85]])lab(t,32,y,h,{align:'left'});
 put(F,rb(233*m,79*m,.5,1,P.dk('#27292a',.55),.1),X(124.5),Y(249.5),Z-.1);{const w=new T.MeshPhysicalMaterial({color:'#3c1022',roughness:.25,metalness:0,envMapIntensity:.6});w.color.convertSRGBToLinear();at('irwin',rb(74*m,35*m,.55,.5,w,.1),63,253.5,{zoom:3.4})}lab('sync',62,277,1.9);put(F,P.text('G10 470-542 MHz',{h:1.95,color:'#a4a8aa',w:400,align:'left'}),X(105),Y(253),Z+.45);
 const rocker=(w,h,o)=>{const g=G();g.add(rb(w,h,3.2,1,P.dk('#0c0d0e',.6),.4));const r=G(),b=rb(w*.62,h*.66,3.4,1.2,P.dk('#1a1b1c',.45),.5);r.add(b);put(r,bx(.42,h*.16,.05,P.ink('#f0f2f2')),0,h*.2,3.42);r.add(put(r,o,0,-h*.18,3.42));put(g,r,0,h*.02,1.2);P.lit.push(L=>{const v=g.userData.on(L);r.rotation.x=v?-.13:.13});return g};
 const zero=(a)=>P.flat(k.mesh(new T.RingGeometry(u(a),u(a+.42),32),P.ink('#f0f2f2')));
 [0,1].forEach(t=>{const o=t*927,n=t+1;put(F,rb(881*m,191*m,.35,1.2,rec,.1),X(700.5+o),Y(149.5),Z-.02);const z=.36;
  for(const [a,x] of [['RF',282],['L',416],['R',465],['navigate',1087]])lab(a,x+o,x>1000?25:28,2.7);
  {const g=rocker(70*m,147*m,zero(1));g.userData.on=L=>L.rf?.[t];put(F,part('rf'+n,g,{press:.02,zoom:4}),X(348+o),Y(148.5),Z+z-.5)}
  const lamp=(x,y,fn,id,r=.95)=>{const l=P.lamp(r,fn,'#5b5e60');put(F,id?part(id,l,{zoom:3}):l,X(x+o),Y(y),Z+z)};
  lamp(281,100,L=>L.rf?.[t]?'b':'','rf'+n+'l');lamp(281,191,()=>'','');
  const lv=G();for(const x of [415,463])[71,92,114,135,157,178,199,220].forEach((y,i)=>put(lv,P.lamp(.95,L=>L.lv?.[t]>=8-i?(i==0?'r':i<3?'a':'g'):'','#4c5052'),X(x)-X(439),Y(y)-Y(145.5),0));put(F,part('lv'+n,lv,{zoom:3.4}),X(439+o),Y(145.5),Z+z);
  const w=451*m,h=159*m;put(F,rb(w,h,.5,.7,P.dk('#050605',.25),.1),X(784.5+o),Y(151.5),Z+z);const S0=new PtSim,g=k.screen(u(434*m),u(147*m),1024,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;Object.assign(S0,r)}S0.draw(c,CW,CH,t);P.setLights(S0.lights())}),q=G();q.add(g);put(F,part('lcd'+n,q,{zoom:4}),X(784.5+o),Y(151.5),Z+z+.56);
  [88,131,175,219].forEach((y,i)=>{const b=G();b.add(rb(9.9,4.7,1.5,.8,k.mat('#8b8c92',{metalness:.3,roughness:.35}),.3));put(b,rb(7.6,3,.2,.4,P.dk('#070708',.3)),0,0,1.42);put(F,part('nav'+n,b,{press:.03,zoom:3.6,act:`nav${n}:${i+1}`}),X(1086+o),Y(y),Z+z)})});
 const cap=(id,t,y,on,off,ink)=>{const g=G(),M=P.dk(off,.35),mt=M.clone();g.add(rb(11.6,7.9,.3,1,HOLE));g.add(P.flat(rb(10.6,6.9,1.7,.9,mt,.35)));const x=P.text(t,{h:2.25,color:'#fff',w:400});put(g,x,0,0,1.78);P.lit.push(L=>{const e=L.ent&&(id=='exit'||1);mt.color.copy(P.C(e?on:off));x.material.color.copy(P.C(e?ink:'#8d9291'))});at(id,g,2123.5,y,{press:.03,zoom:3.4})};
 cap('enter','enter',105,'#094a1d','#0d2715','#b7f3c3');cap('exit','exit',191,'#5a0e14','#2c0d0f','#ffc2b8');
 const knob=(r,h,n,mark)=>{const g=G();g.add(cy(r+.6,.3,HOLE));const M=P.dk('#1b1c1d',.62);put(g,cy(r*.97,h,M,{top:r*.93,seg:64}),0,0,.2);const geo=new T.BoxGeometry(u(r*.05),u(r*.07),u(h*.8)),I=new T.InstancedMesh(geo,M,n),A=new T.Matrix4,q=new T.Quaternion,z=new T.Vector3(0,0,1),one=new T.Vector3(1,1,1);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;q.setFromAxisAngle(z,a);A.compose(new T.Vector3(u(Math.cos(a)*r*.965),u(Math.sin(a)*r*.965),u(h*.45)),q,one);I.setMatrixAt(i,A)}g.add(I);put(g,cy(r*.56,.12,P.dk('#262728',.6),{seg:48}),0,0,h+.2);if(mark){const b=bx(.9,r*.42,.12,P.ink('#d9dcdc'));b.rotation.z=-1;put(g,b,Math.sin(1)*r*.7,Math.cos(1)*r*.7,h+.2)}return g};
 at('wheel',knob(12,14,56),2250,147,{turn:1,press:1,zoom:4});lab('control',2247,22,2.7);lab('push',2247,262,2.7);
 at('mon',knob(7.1,11,44,1),2457,103,{turn:1,press:1,zoom:3.6});lab('monitor',2445,22,2.7);lab('push',2375,100,2);
 at('mclip',P.lamp(1.35,()=>'','#26282a'),2360,64,{zoom:3});lab('clip',2394,62,2);[[1,132],[2,178]].forEach(([n,y])=>{at('mled',P.lamp(1.35,L=>L.mon==n?'a':'','#26282a'),2360,y,{zoom:3});lab(String(n),2388,y-3,2)});
 {const g=G();g.add(cy(3.9,.4,HOLE));put(g,rg(3.7,2.3,1.1,k.mat('#d3d5d5',{metalness:.9,roughness:.25})),0,0,.1);put(g,cy(2.3,.1,HOLE),0,0,.4);at('phones',g,2445,201,{zoom:3.4})}
 {const g=G();g.add(rb(101*m,203*m,.6,1.3,P.dk('#17191a',.5),.2));const sy=G(),i=P.ink('#f0f2f2');sy.add(P.flat(k.mesh(new T.RingGeometry(u(1.15),u(1.6),36,1,2.15,5.12),i)));put(sy,P.flat(bx(.42,1.7,.03,i)),0,1,0);const r=G();r.add(rb(72*m,139*m,3.4,1.6,P.dk('#1c1d1e',.42),.7));put(r,P.flat(bx(.6,4.4,.03,i)),0,5.2,3.45);put(r,sy,0,-5.3,3.47);put(g,r,0,0,-.4);P.lit.push(L=>r.rotation.x=L.on?-.1:.1);at('power',g,2613.5,146.5,{press:.02,zoom:3.8});lab('power',2613,22,2.7)}
 // back
 const R=k.face(root,'right',0,0,u(-D/2+6)),mb=.155,BX=x=>(x-1349)*mb,BY=y=>(140-y)*mb,z=6,WI='#dfe5e6',bt=(id,g,x,y,q)=>part(id,put(R,g,BX(x),BY(y),z),{zoom:3.4,...q}),tx=(t,x,y,h,c={})=>put(R,P.text(t,{h,color:c.color||'#d3d7d8',w:400,...c}),BX(x),BY(y),z+(c.up||.09));
 put(R,rb(W-3,H-3,6,.8,P.paint('#1b1c1d',.85),.3),0,-.4,0);put(R,rb(W,2.6,6.4,.6,blk,.3),0,H/2-1.3,0);
 // handles
 for(const q of [-1,1]){const g=G(),M=P.dk('#0c0d0e',.35);put(g,rb(9,H-1,8,2.6,M,1.6),q*3,0,20);for(const y of [-1,1])put(g,rb(9,8,24,2.4,M,1),q*3,y*(H/2-4.5),-2);put(R,g,q*(W/2-2.5),0,3)}
 const box=(x0,x1,y0=25,y1=258,head=1)=>{const w=(x1-x0)*mb,h=(y1-y0)*mb,x=BX((x0+x1)/2),y=BY((y0+y1)/2);const q=P.holed(rr(w,h,1.2,x,y),[rr(w-.5,h-.5,1,x,y)],.05,P.ink(WI));put(R,P.flat(q),0,0,z+.03);if(head)put(R,P.flat(pl([[x-w/2+1,y+h/2],[x-w/2+.3,y+h/2-.4],[x-w/2,y+h/2-1],[x-w/2,y+h/2-5.4],[x+w/2,y+h/2-5.4],[x+w/2,y+h/2-1],[x+w/2-.3,y+h/2-.4],[x+w/2-1,y+h/2]],.05,P.ink(WI))),0,0,z+.03)};
 const hd=(t,x)=>tx(t,x,43,2.5,{color:'#4b5254'});
 box(783,974);hd('antenna 2 out',877);box(986,1533);hd('transmitter 2 inputs',1300);box(1545,1599,25,258,0);put(R,P.flat(bx(4,35,.05,P.ink(WI))),BX(1571),BY(141),z+.03);{const t=P.text('serial number',{h:1.6,color:'#4b5254',w:400});t.rotation.z=Math.PI/2;put(R,t,BX(1571),BY(195),z+.12)}
 box(1611,1741);box(1820,2370);hd('transmitter 1 inputs',2005);box(2381,2577);hd('antenna 1 out',2480);
 put(R,P.net('#4b5254',.62),BX(1677),BY(43),z+.1);
 put(R,P.text('SHURE',{h:2.3,color:INK,w:700}),BX(157),BY(33),z+.09);tx('P10T',253,33,2.4);{const t=P.text('AC Power',{h:1.9,color:'#d3d7d8',w:400});t.rotation.z=Math.PI/2;put(R,t,BX(307),BY(139),z+.09)}
 {const g=G();g.add(rb(24,30.4,1.6,.8,P.dk('#101112',.5),.3));const M=P.dk('#0a6a40',.35),r=G();r.add(P.flat(rb(18.4,20.6,4.2,1,M,.6)));const i=P.ink('#f0f4f2');put(r,P.flat(bx(.65,5.2,.03,i)),0,5,4.25);put(r,P.flat(k.mesh(new T.RingGeometry(u(2.1),u(2.6),36),i)),0,-5,4.25);put(g,r,0,0,-.6);P.lit.push(L=>{M.color.copy(P.C(L.main?'#077a48':'#0a3a26'));r.rotation.x=L.main?-.12:.12});bt('main',g,192,143,{press:.02})}
 {const g=G(),B=P.dk('#191a1b',.55),o=[[-10.4,8.2],[-6,12.2],[6.6,12.2],[6.6,-12.2],[-6,-12.2],[-10.4,-8.2]].map(p=>[p[0]+1.4,p[1]]);g.add(P.holed(rr(22,29.4,.5),[o],2,B,.3));g.add(pl(o.slice().reverse(),.2,HOLE));for(const [x,y] of [[2.6,7.4],[-2.2,0],[2.6,-7]])put(g,bx(4.4,1.6,1.7,k.mat('#d5d7d6',{metalness:.9,roughness:.3})),x,y,.15);bt('acin',g,403.5,133)}
 put(R,rb(10.6,29.4,2,.4,P.dk('#191a1b',.55),.2),BX(510),BY(133),z);
 {const g=G(),B=P.dk('#191a1b',.55),o=[[-11.6,11],[11.6,11],[14.4,8.4],[14.4,-3],[7,-10.6],[-7,-10.6],[-14.4,-3],[-14.4,8.4]].reverse();g.add(P.holed(rr(32,29.4,.5),[o],2,B,.3));g.add(pl(o,.2,HOLE));const c=[[-10,7.4],[10,7.4],[10.8,6.4],[10.8,-2.6],[6.4,-7.2],[-6.4,-7.2],[-10.8,-2.6],[-10.8,6.4]].reverse();g.add(pl(c,1.9,P.dk('#131415',.6),.3));for(const [x,y] of [[-7,2.2],[7,2.2],[0,-1.8]])put(g,bx(2.5,5,.08,HOLE),x,y,1.95);bt('acout',g,649,133)}
 tx('Input: 100 - 240V ~ 50/60 Hz',359,240,1.55,{align:'left'});tx('0.5A max. (5.5A max outlet loaded)',359,254.5,1.55,{align:'left'});tx('Output: 100V - 240V ~',583,240,1.55,{align:'left'});tx('5A max  50/60 Hz UNSW.',583,254.5,1.55,{align:'left'});
 const chr=k.mat('#8b8c8d',{metalness:.95,roughness:.3}),bnc=(id,x)=>{const g=G(),h=cy(7.9,1.6,chr,{seg:6});g.add(h);put(g,rg(7.4,5,1.2,chr),0,0,1.5);put(g,P.bnc(15),0,0,1.2);bt(id,g,x,195)};bnc('ant2',877);bnc('ant1',2479);
 const loop=(id,x,y)=>{const g=G(),h=cy(7.4,2.2,chr,{seg:6});g.add(h);put(g,rg(6,3.6,2.4,chr),0,0,2);put(g,cy(3.65,.1,HOLE),0,0,2.6);bt(id,g,x,y)};loop('loop2',1082,72);loop('loop2',1082,191);loop('loop1',2279,71);loop('loop1',2279,191);
 for(const [a,x,y] of [['L',1007,73],['R',1008,193],['L',2333,76],['R',2333,195]])tx(a,x,y,2.4);tx('loop out',1079,133,2);tx('loop out',2277,134,2);
 const combo=(id,x,sc)=>{const g=P.xlrf(sc);put(g,cy(3.5,.08,HOLE),0,0,2.64);put(g,rb(11,5.6,.5,1.6,k.mat('#b4b6b7',{metalness:.7,roughness:.4}),.2),0,12.9,1.75);put(g,P.text('PUSH',{h:1.7,color:'#5a5d5f',w:500}),0,12.4,2.32);bt(id,g,x,155)};
 combo('in2',1258,[[-9.8,10],[9,-9.4]]);combo('in2',1446,[[-9.8,10],[9.8,-9.6]]);combo('in1',1909,[[-9.5,10],[9.8,-9.6]]);combo('in1',2101,[[-9.4,10],[9.9,-9.6]]);
 for(const [t,x] of [['L/CH1    input',1254],['R/CH2    input',1443],['L/CH1    input',1907],['R/CH2    input',2099]])tx(t,x,247,2.3);
 {const a=P.rj45(15.6,11.8,'#c9a21a','#2f9a4a');bt('eth',a,1677,112);const b=P.rj45(15.6,11.8,'#2f9a4a','#c9a21a');b.rotation.z=Math.PI;bt('eth',b,1677,193)}
 P.backlight(root);P.setLights(SI.lights())};
