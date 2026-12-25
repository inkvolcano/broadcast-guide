// 3D model of the SLXD1 and SLXD1+ bodypack transmitters, millimetres. Size: guide. Shape: Shure's photos (front, back, top) and the drawings on p. 8 (SLX-D+) and p. 20 (SLX-D) of the guides.
const build=k=>{
 const s=.06,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,INK='#dfe3e4',G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q});
 const blk=P.paint('#1a1b1c',.5),deep=P.dk('#0b0c0d',.7),in_=P.dk('#1c1d1f',.65),chr=k.mat('#7f8183',{metalness:.95,roughness:.3}),wire=k.mat('#55575a',{metalness:.9,roughness:.4}),root=k.group(null,0,0,0);
 const glass=(c,r=.15)=>{const w=new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:0,envMapIntensity:.6});w.color.convertSRGBToLinear();return w};
 const L=(z,a,b,n=3.4,y=0)=>SHSuper(a,b,n,144,0,y).map(p=>[u(p[0]),u(p[1]),u(z)]),loft=(m,...r)=>SHLoft(k,r,m);
 // shell: front dome, side band, rounded back with the opening for the battery
 root.add(loft(blk,L(6.3,34,46.7),L(7.6,33.6,46.3),L(9,32.6,45.4),L(10.4,31,43.8),L(11.6,28.4,41),L(12.3,25,37.4),L(12.7,20,31.5),L(12.85,12,20),L(12.9,.01,.01)));
 root.add(loft(blk,L(5.9,34,46.7),L(.4,34,46.7)),loft(HOLE,L(6.3,33.6,46.3),L(5.9,33.6,46.3)),loft(HOLE,L(.4,33.6,46.3),L(0,33.6,46.3)));
 root.add(loft(blk,L(0,33.8,46.5),L(-2.4,33,46),L(-5,31.4,44.9),L(-7.6,29.2,43.2),L(-9.8,26.6,40.8),L(-11.2,24.4,38.6),L(-12,22.6,36.4,5)));
 root.add(loft(deep,L(-12,22.6,36.4,5),L(-.6,21.6,35.4,6)),loft(in_,L(-.6,21.6,35.4,6),L(-.6,.01,.01,2)));
 const F=k.face(root,'left',0,0,0),R=k.face(root,'right',0,0,0);
 // front: window with the display, screws, charging contacts
 put(F,rb(26.9,24.7,1.2,8.6,P.dk('#26282a',.4),.5),-.6,14.1,12);put(F,rb(25.5,23.3,.5,8,glass('#050607',.12),.2),-.6,14.1,12.95);
 put(F,P.text('SHURE',{h:2.6,color:INK,w:700}),-.6,23,13.5);{const t=P.text(TM,{h:2.4,color:INK,w:500});put(F,t,-.6,5.1,13.5)}
 {const S0=new TxSim,g=k.screen(u(15),u(11.25),800,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;Object.assign(S0,r)}S0.draw(c,CW,CH);P.setLights(S0.lights())}),q=G();q.add(rb(15.4,11.7,.03,.3,P.dk('#020304',.3)));put(q,g,0,0,.05);put(F,part('lcd',q,{zoom:3.4}),-.6,14.2,13.47)}
 for(const [x,y] of [[-23.2,37.2],[23.2,37.2],[-23.2,-35.6],[23.2,-35.6]]){const g=G();g.add(cy(2.9,.25,HOLE,{seg:36}));put(g,P.screw(2,.6,'#1d1f21'),0,0,.15);g.rotation.set(-Math.sign(y)*.42,Math.sign(x)*.36,0);const w=G();w.add(g);put(F,w,x,y,10.75)}
 {const g=G();g.add(rb(16.6,9.2,.5,1.2,P.dk('#121314',.5),.2));put(g,rb(14.2,7,.1,.5,HOLE),0,0,.5);for(let i=0;i<5;i++)put(g,bx(1.9,6,.3,GOLD),-5.2+i*2.6,0,.65);g.rotation.x=.1;const w=G();w.add(g);part('chg',put(F,w,0,-38,11.85),{zoom:3.4})}
 // top: antenna, input, switch, light
 const U0=k.face(root,'top',0,0,0),U=G();U.rotation.z=Math.PI;U0.add(U);
 {const g=G();g.add(cy(9.6,3.4,blk,{seg:72,top:8.9}));put(g,rg(8.2,5.6,1.7,chr),0,0,3.4);put(g,cy(8.2,1.7,chr,{seg:6}),0,0,3.35);put(g,rg(5.9,4.6,6.4,chr),0,0,4.6);for(let i=0;i<7;i++)put(g,rg(6.15,5.7,.35,NI2),0,0,6.3+i*.65);put(g,cy(4.7,.1,P.dk('#2a2018',.7)),0,0,5.4);put(g,bx(1.9,1.1,4.6,chr),0,-4.1,8);for(const [a,b] of [[0,2.5],[0,.2],[-2.2,-.7],[2.2,-.7]])put(g,cy(.5,4,GOLD,{seg:14}),a,b,5.4);part('jack',put(U,g,0,-.6,42.6),{zoom:3.6})}
 {const g=G(),B=P.dk('#131416',.5);g.add(cy(3,5,B,{top:2.6,seg:32}));put(g,cy(2.2,8.4,B,{top:1.7,seg:24}),0,0,5);put(g,cy(.75,78,B,{seg:14}),0,0,13);put(g,k.mesh(new T.SphereGeometry(u(.9),14,10),B),0,0,91);put(U,g,17,3.4,44.4);part('ant',g,{zoom:9})}
 {const b=pl([[-1.15,0],[1.15,0],[1.15,5.4],[-1.15,5.4]],1,P.dk('#1f3a25',.4),.3),w=G(),l=P.lamp(1.25,q=>q.led?.p||'','#253a28');l.scale.y=2;put(w,l,0,0,.05);w.rotation.x=.42;const o=G();o.add(w);part('led',put(U,o,-16.1,7.6,44.7),{zoom:3})}
 {const g=G();g.add(rb(5,4.4,.3,1.2,HOLE));const n=G();n.add(cy(1.15,4,P.dk('#55595c',.5),{top:1,seg:24}));put(g,n,0,0,0);P.lit.push(q=>n.position.x=u(q.sw?1.2:-1.2));part('sw',put(U,g,-15.6,3.2,45.4),{press:.01,zoom:3})}
 put(U,P.flat(k.mesh(new T.RingGeometry(u(1.15),u(1.65),32),P.ink(INK))),-21.7,3.4,44.7);put(U,P.flat(bx(2.1,.55,.05,P.ink(INK))),-11.3,3.4,46.35);
 // sides
 const side=d=>{const g=G(),w=G();g.rotation.y=d*Math.PI/2;w.add(g);root.add(w);return g},RS=side(1),LS=side(-1);
 for(const [id,y] of [['menu',30.6],['enter',14.8]]){const g=G();g.add(rb(4.2,10.8,.3,1.7,HOLE));g.add(rb(3.6,10,1,1.5,P.dk('#2a2c2e',.5),.4));const t=P.text(id,{h:2.3,color:INK,w:400});t.rotation.z=-Math.PI/2;put(g,t,0,0,1.06);const x=33.9*Math.pow(1-Math.pow(y/46.7,3.4),1/3.4);part(id,put(RS,(g.rotation.x=y>20?-.32:-.05,g),-3.1,y,x-.1),{press:.01,zoom:3})}
 {const g=G();g.add(rb(4.4,11,.3,1.8,HOLE));g.add(rb(3.8,10.2,.7,1.6,glass('#120204',.2),.2));part('irp',put(LS,g,3.1,-1.2,33.75),{zoom:3});const t=P.text('IR',{h:2,color:'#8d9294',w:500});t.rotation.z=-Math.PI/2;put(LS,t,3.1,-9.4,34.02)}
 for(const d of [RS,LS])put(d,rb(2.2,27,.4,1,HOLE),(d==RS?1:-1)*6.6,11,31.2);
 // belt clip
 {const V=a=>a.map(p=>new T.Vector3(...p.map(u))),w=V([[-31.6,-2,-6],[-31.8,14,-6.4],[-31.2,28.6,-7.6],[-29.4,31.6,-9],[-25.4,31.9,-11.8],[-23.6,29.6,-13.2],[-23.3,4,-14.3],[-23.5,-24,-14.8],[-21.2,-33.4,-15],[-14,-38,-15.1],[0,-38.3,-15.1]]),c=new T.CatmullRomCurve3([...w,...w.slice(0,-1).reverse().map(v=>new T.Vector3(-v.x,v.y,v.z))],false,'catmullrom',.25),g=G();g.add(k.mesh(new T.TubeGeometry(c,240,u(.85),10),wire));root.add(g);part('clip',g,{zoom:6})}
 // latch above the door
 {const g=G();g.add(rb(18.8,15,1.6,3.6,P.dk('#151617',.35),.4));put(g,rb(14.2,7.6,1.1,2.4,P.dk('#26282a',.3),.4),0,-1.4,1.5);put(g,P.flat(pl([[-2.2,-1.1],[0,.5],[2.2,-1.1]],.04,P.ink('#6f7477'))),0,-1.2,2.64);g.rotation.x=.06;const w=G();w.add(g);part('latch',put(R,w,0,33,12.4),{zoom:3.4})}
 // door: closed, or open below the case
 const door=()=>{const g=G();g.add(loft(blk,L(-11.4,22,35.8,5),L(-12.4,21.8,35.6,5),L(-13.1,20.8,34.6,5),L(-13.5,18,31.6,4.6),L(-13.6,.01,.01,2)));g.add(loft(in_,L(-11.4,22,35.8,5),L(-11.6,20,33.6,5),L(-12.2,19.6,33.2,5),L(-12.2,.01,.01,2)));
  const r=k.face(g,'right',0,0,0),l=G();l.add(rb(21.4,41.6,.1,1.2,P.paint('#c9cbcb',.7)));const t=(a,x,y,h,w=600)=>{const q=P.text(a,{h,color:'#1b1c1d',w,align:'left'});q.rotation.z=-Math.PI/2;put(l,q,x,y,.14)};t(TM,8.6,18.6,2.2,700);t('SHURE',-8.6,18.6,2.6,700);put(r,l,0,-1.4,13.6);const cu=rb(24,12,.6,2,in_,.2);put(k.face(g,'left',0,0,0),cu,0,-4,-12.4);return g};
 const CL=G();root.add(CL);CL.add(part('door',door(),{zoom:7}));k.extra('lid',CL);
 const OP=G();root.add(OP);k.extra('lid',OP,true);
 {const h=G(),i=G();i.position.set(0,u(35),u(12));i.add(part('door',door(),{zoom:8}));h.position.set(0,u(-35.6),u(-12.2));h.rotation.x=-2.05;h.add(i);OP.add(h);const q=k.face(OP,'right',0,0,0);
  part('bay',put(q,rb(42,69,.3,5,P.dk('#26282a',.6)),0,0,.8),{zoom:5});const g=G();for(const d of [-1,1]){const S=k.mat('#9da1a3',{metalness:.9,roughness:.3}),c=G(),m=cy(7.1,36,P.dk('#2b2d30',.4),{seg:40}),n=cy(7.12,12.5,k.mat('#a98a4d',{metalness:.7,roughness:.4}),{seg:40}),t=cy(2.6,1.1,NI,{seg:24});for(const [o,z] of [[m,-24.5],[n,11.5],[t,24.2]]){o.rotation.x=-Math.PI/2;const w=G();w.add(o);put(c,w,0,z,0)}const t2=P.text('AA  1.5 V',{h:2.8,color:'#d8dbdc',w:600});t2.rotation.z=-Math.PI/2;put(c,t2,0,-6,7.16);if(d>0)c.rotation.z=Math.PI;put(g,c,d*11.6,-2.6,0)}part('batt',put(q,g,0,0,5),{zoom:5});put(q,rb(4.6,52,3.4,1.4,P.dk('#1b1d1e',.5),.3),0,-2,1);for(const y of [-1,1])for(const x of [-1,1])put(q,rb(8,2,5,.5,NI2,.3),x*11.6,-2.6+y*26.4,1.4)}
 P.backlight(root);P.setLights(new TxSim().lights())};
const TX_VIEWS=()=>({dist:21,center:[0,.9,0],floor:-3.2,extras:[{id:'lid',n:'Battery door closed',on:true}],
 views:{front:{n:'Front',az:-24,el:14,d:18,t:[0,1.3,0]},face:{n:'Straight on',az:0,el:3,d:10.5,t:[0,.2,0]},disp:{n:'Display',az:0,el:3,d:5.6,t:[0,.85,.7]},side:{n:'Buttons',az:78,el:14,d:9,t:[1,.6,0]},top:{n:'Top',az:0,el:62,d:7,t:[0,2.6,0]},back:{n:'Back',az:160,el:8,d:12,t:[0,.1,0]}},
 groups:[{id:'main',n:'Front and side'},{id:'btn',n:'Buttons on the side'},{id:'top',n:'Top'},{id:'bat',n:'Battery'},{id:'back',n:'Back'}],
 unsure:['The space for the batteries and the inside of the door follow the drawings in the guide. No photo shows them.']});
