// AJA UDC-4K, 3D model. 127 x 190.5 x 41.8 mm (manual p. 8). s = scene units per millimetre.
// The front is measured in AJA's large product photo (7.53 photo pixels per mm), the back in AJA's photos of the connections, the top in AJA's photo from above, the underside in the drawing on p. 9.
const UDC4_BUILD=k=>{
 const s=.075,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,u=P.u,W=127,D=190.5,H=41.8,INK='#e6e8e9',root=k.group(null,0,0,0),G=()=>new T.Group;
 const coat=P.paint('#3f4144',.62),groove=P.paint('#1b1c1e',.8),pan=P.dk('#111214',.72),blk=P.dk('#0c0d0e',.45),part=(i,g,q={})=>k.part(i,g,{zoom:3.6,...q}),wid=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s};
 const tx=(f,t,x,y,h,w,q={})=>{const o=P.text(t,h,{color:INK,w:700,...q}),g=G();if(w)o.scale.x*=w/wid(o);g.add(o);return put(f,P.flat(g),x,y,.05)};
 // ---- case: two halves that meet halfway up the sides, with a groove between them
 const cs=G(),o=k.face(cs,'left',0,0,u(-D/2)),wall=2.9;root.add(cs);
 const half=(up)=>{const a=W/2,b=H/2,r=3.4,i=r-1,A=[];const q=(cx,cy,R,f,t)=>{for(let n=0;n<=6;n++){const w=(f+(t-f)*n/6)*Math.PI/180;A.push([cx+R*Math.cos(w),cy+R*Math.sin(w)])}};A.push([a,.35]);q(a-r,b-r,r,0,90);q(-a+r,b-r,r,90,180);A.push([-a,.35],[-a+wall,.35]);q(-a+wall+i,b-wall-i,i,180,90);q(a-wall-i,b-wall-i,i,90,0);A.push([a-wall,.35]);return up?A:A.map(([x,y])=>[x,-y]).reverse()};
 for(const up of [1,0])o.add(pl(half(up),D,coat,.35));
 for(const e of [-1,1])put(cs,bx(1.2,1.4,D-1.2,groove),e*(W/2-1.4),0,0);
 const F=k.face(root,'left',0,0,u(D/2-1.2)),R=k.face(root,'right',0,0,u(-D/2+1.2)),U=k.face(cs,'top',0,u(H/2),0),B=G();B.rotation.x=Math.PI/2;B.position.y=u(-H/2);root.add(B);
 // top: 25 grooves from front to back, five of them stop at a smooth field in the middle
 for(let i=0;i<25;i++){const x=(12-i)*4.75,g=(a,b)=>{put(U,rb(1.05,b-a,.05,.5,groove,0),x,-(a+b)/2,-.01);put(U,rb(.35,b-a-.5,.04,.17,P.paint('#66686c',.6),0),x+.62,-(a+b)/2,.02)};if(i>9&&i<15){g(-90,-50.1);g(49.6,90.5)}else g(-90,90.5)}
 // ---- front and back plates
 const hole=(pts,r=1.18)=>pts.map(([x,y])=>P.rr(2*r,2*r,r,x,y,3));
 const plate=(f,pts)=>{put(f,P.holed(P.rr(W-2*wall-.1,H-2*wall-.1,2.3),hole(pts),1.2,pan,.12),0,0,-1.2);put(f,bx(W-2*wall+.2,H-2*wall+.2,.2,HOLE),0,0,-1.7)};
 const X=x=>(x-1798)/7.53,Y=y=>(525-y)/7.53,fh=[],rh=[],add=(a,y,L)=>L.forEach(x=>a.push([X(x),Y(y)]));
 {const a=[1396,1422,1448],b=[1383,1409.5,1436],c=[1370,1396,1422,1448];[[418,a],[440,b],[463,c],[484,b],[507,c],[529,b],[551,c],[573,b],[595,c],[617,b],[639,a]].forEach(([y,L])=>add(fh,y,L));
  const d=[2157,2184,2211],e=[2145,2171,2198,2225],n=(x,q)=>Array.from({length:q},(_,i)=>x+i*26.5);[[440,d],[462,e],[485,d],[507,e],[530,d],[552,e],[575,d],[597,n(2013,9)],[620,n(2026,8)],[642,n(2013,8)]].forEach(([y,L])=>add(fh,y,L))}
 {const p=2.98,q=2.563,ev=i=>-4.25+p*i,od=i=>-2.76+p*i,span=(j,A)=>A.forEach(([a,b])=>{for(let i=a;i<=b;i++)rh.push([(j%2?od:ev)(i),16.5-q*j])});
  span(0,[[1,14]]);span(1,[[0,14]]);span(2,[[0,21]]);span(3,[[0,20]]);span(4,[[0,15],[19,21]]);span(5,[[0,14],[19,20]]);span(6,[[0,14],[20,21]]);span(7,[[0,13],[20,20]]);span(8,[[0,1],[6,8],[20,21]]);span(9,[[20,20]]);span(10,[[20,21]]);span(11,[[20,20]]);for(let i=0;i<21;i++)rh.push([-5.9+p*i,-15.3]);rh.push([16.8,-7.2],[16.8,-9.9]);
  for(const [x,y] of [[-57.9,10.8],[-56.3,8.1],[-57.9,5.6],[-54.9,5.6],[-56.3,3],[-57.9,.5],[-54.9,.5],[-56.3,-2],[-57.9,-4.6],[-54.9,-4.6],[-56.3,-7.1],[-57.9,-9.7]])rh.push([x,y]);
  for(const d of [0,16.9])for(const [x,y] of [[-40.05,16.1],[-37.1,16.1],[-38.6,13.5],[-38.6,6.5],[-40.05,3.95],[-37.1,3.95],[-38.6,1.5],[-40.05,-1],[-37.1,-1],[-38.6,-3.5],[-38.6,-10.6],[-40.05,-13.1],[-37.1,-13.1],[-38.6,-15.6]])rh.push([x+d,y])}
 plate(F,fh);plate(R,rh);
 const scr=(f,x,y)=>{const g=G();g.add(rg(1.75,1.25,.15,P.dk('#2a2b2d',.5)));g.add(cy(1.3,.1,P.dk('#1b1c1e',.5)));put(g,pl(Array.from({length:6},(_,i)=>[.72*Math.cos(i*Math.PI/3),.72*Math.sin(i*Math.PI/3)]),.03,HOLE),0,0,.1);put(f,g,x,y,0)};
 for(const [x,y] of [[1364,408],[1365,639],[2232,406],[2230,638]])scr(F,X(x),Y(y));for(const [x,y] of [[-58,14.9],[-57.8,-15.5],[58,15],[57.8,-15.6]])scr(R,x,y);
 // ---- front
 tx(F,'UDC-4K',X(2156.5),Y(405),2.75,14.7);
 {const g=G();g.add(rb(45.4,34.6,.5,.6,blk,.1));const c=k.screen(u(44.4),u(33.3),960,(c,a,b,st)=>UDC4_LCD(c,a,b,st.lcd));put(g,c,0,0,.56);part('lcd',put(F,g,X(1651.5),Y(523),0),{zoom:3.4,az:0,el:0})}
 const glow=[];
 for(const [id,x,y,t] of [['back',1955,459.5,'BACK'],['enter',1955,551.5,'ENTER'],['up',2075.5,459.5,1],['down',2075.5,551.5,-1]]){const g=G();put(F,rb(14.1,9.1,.06,1.7,HOLE,0),X(x),Y(y),0);g.add(rb(12.6,7.7,1.5,1.3,blk,.35));let o;if(t===1||t===-1){o=k.mesh(new T.ShapeGeometry(k.shape([[-1.7,-1.95*t],[1.7,-1.95*t],[0,1.95*t]].map(p=>p.map(u)))),P.ink(INK));o.material.side=T.DoubleSide;P.flat(o);put(g,o,0,0,1.56)}else{o=P.text(t,1.85,{color:'#ffffff',w:700});const w=G();o.scale.x*=(t=='BACK'?5.7:6.9)/wid(o);w.add(o);put(g,P.flat(w),0,0,1.56)}o.traverse(m=>m.material&&glow.push(m.material));part(id,put(F,g,X(x),Y(y),0),{press:.7,zoom:3})}
 {const g=G();g.add(rb(9.2,3.5,.12,1.7,HOLE,0));g.add(P.holed(P.rr(8.9,3.2,1.6),[P.rr(8.2,2.5,1.25)],.7,NI,.08));put(g,rb(6.4,.75,.6,.3,P.dk('#3a3b3d',.5),.05),0,0,.05);part('usb',put(F,g,X(1955),Y(619.5),0),{zoom:2.8})}
 // ---- back, x as seen from behind
 const hex=(r,h,m,a=0)=>pl(Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3+a),r*Math.sin(i*Math.PI/3+a)]),h,m,.35),thread=(g,r,a,b,m)=>{for(let z=a;z<b-.3;z+=.7)put(g,rg(r,r-.6,.4,m),0,0,z);put(g,rg(r-.32,r-1.4,b-a,m),0,0,a)};
 // BNC: 15 mm beyond the case (205.5 - 190.5, p. 8), so 16.2 from the plate
 const bnc=()=>{const g=G(),L=16.2;g.add(rg(6.95,5,.7,NI2));g.add(cy(6.9,.05,HOLE));put(g,P.holed(P.rr(12.4,12.4,3.4),[P.rr(9,9,4.5)],2,NI,.3),0,0,.7);thread(g,5.8,2.7,4.6,NI);put(g,rg(4.85,4.15,L-4.6,NI),0,0,4.6);put(g,rg(5,4.15,.6,NI),0,0,L-.6);put(g,cy(4.2,6,P.dk('#4d473b',.5)),0,0,3);put(g,rg(4.15,3.6,8,NI2),0,0,6);put(g,cy(1.6,2,P.dk('#5a5242',.5)),0,0,8.8);put(g,cy(.8,3.6,GOLD),0,0,9);put(g,cy(.36,.05,HOLE),0,0,12.6);for(const q of [1,-1]){const h=G();h.add(cy(.95,1.1,NI,{seg:16}));h.rotation.x=-q*Math.PI/2;put(g,h,0,q*4.7,L-4)}return g};
 [['ref',0,1],['o2',1,1],['o2a',2,1],['sdi',0,0],['o1',1,0],['o1a',2,0]].forEach(([id,i,t])=>part(id,put(R,bnc(),-46.9+16.8*i,t?10.9:-7,0)));
 const L=(t,a,b,y,h=1.5)=>tx(R,t,((a+b)/2-652.5)/9.05,(289-y)/9.05,h,(b-a)/9.05);
 L('REF IN',197,259,277);L('SDI 2 OUT',334,427,277);L('SDI 2a OUT',481,583,277);L('SDI IN',201,257,429);L('SDI 1 OUT',334,428,429);L('SDI 1a OUT',482,584,429);L('HDMI IN',673,744,328);L('HDMI OUT',857,951,328);L('POWER',1032,1104,241);L('10-18 VDC',1020,1114,263);L('UDC-4K',1016,1155,151,2.9);
 for(const [id,x] of [['hin',6],['hout',27.7]]){const g=P.hdmi();g.scale.set(.95,.87,1);part(id,put(R,g,x,-8.8,0),{zoom:3})}
 // power: male 4-pin mini XLR in a hex nut
 {const g=G();g.add(P.holed(Array.from({length:6},(_,i)=>[8*Math.cos(i*Math.PI/3),8*Math.sin(i*Math.PI/3)]),[P.rr(9.8,9.8,4.9)],2.6,NI,.4));put(g,rg(5.2,4.5,4.6,NI),0,0,1.4);g.add(cy(4.75,1.2,P.dk('#17181a',.6)));for(const [x,y] of [[-2.25,.45],[2.25,.45],[0,-.3],[0,-2.5]])put(g,cy(.6,3.6,GOLD,{top:.42}),x,y,1);put(g,bx(1.6,.8,4,NI2),0,4.3,1.2);part('dc',put(R,g,45.9,-5,0),{zoom:3})}
 // ---- underside: four 4-40 holes, four round openings and the label field (drawing p. 9)
 for(const e of [-1,1]){for(const z of [69.85,120.65]){const g=G();g.add(rg(2.1,1.35,.12,NI2));g.add(cy(1.35,.06,HOLE));part('holes',put(B,g,e*54.61,D/2-z,.01),{zoom:4})}for(const z of [49.5,141])put(B,(()=>{const g=G();g.add(rg(2.75,1.5,.1,groove));g.add(cy(1.5,.05,HOLE));return g})(),e*54.61,D/2-z,.01)}
 put(B,rb(71.6,46.3,.12,.6,P.dk('#3a3936',.8),0),0,0,.01);
 part('case',cs,{zoom:9,at:[0,u(H/2),0]});
 root.add(k.screen(.001,.001,5,(g,w,h,st)=>{const l=.4+(st.lcd?.l||6)*.075,c=new T.Color(INK).convertSRGBToLinear().multiplyScalar(l*l);glow.forEach(m=>m.color.copy(c))}));
 P.backlight(root);{const l=new T.PointLight('#ffffff',.5,0,0);l.position.set(3,-16,2);root.add(l)}};
