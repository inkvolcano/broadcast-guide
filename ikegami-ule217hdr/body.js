/* ULE-217-HDR in millimetres from the drawings on pages 5 (back, underside) and 6 (front) of the user manual, scaled to the 516 x 330 x 43.6 of page 11. The feet follow the photo on page 1.
   x from the left of the side you look at, y down from the top, d = depth behind the front. 1 unit = 40 mm. */
window.UHDR_BODY=k=>{
 const T=k.T,q=1/40,RP=RackParts(k,q),{G,NI,at:put,bx,rb,cy,ring}=RP,HOLE=new T.MeshBasicMaterial({color:'#000000',toneMapped:false}),W='#d9dcdc',F=k.face(null,'left'),R=k.face(null,'right'),BL=k.mat('#0c0c0e',{roughness:.82,metalness:.05}),B2=k.mat('#060607',{roughness:.75,metalness:0}),SC=k.mat('#2c2e30',{metalness:.5,roughness:.4});
 const X=x=>(x-258)*q,Y=y=>(165-y)*q,at=(f,o,x,y,z=0)=>put(f,o,x-258,165-y,z),box=(f,x0,x1,y0,y1,z0,z1,m,r=0)=>at(f,r?rb(x1-x0,y1-y0,z1-z0,r,m,.008):bx(x1-x0,y1-y0,z1-z0,m),(x0+x1)/2,(y0+y1)/2,r?z0:(z0+z1)/2),tx=(f,s,x,y,h,z,o={})=>at(f,k.text(s,{h:h*q,w:600,color:W,...o}),x,y,z);
 const rect=(P,a,b,c,d)=>{[[a,c],[b,c],[b,d],[a,d]].forEach(([x,y],i)=>P[i?'lineTo':'moveTo'](X(x),Y(y)));P.closePath();return P},phil=(r=3,m=SC)=>{const g=G();g.add(cy(r,.9,m,{top:r*.8}));put(g,bx(r,r*.28,.2,'#020202'),0,0,.9);put(g,bx(r*.28,r,.2,'#020202'),0,0,.9);return g};
 {const s=rect(new T.Shape,0,516,0,330);s.holes.push(rect(new T.Path,19.5,496.5,20,288.2));const o=k.ext(s,18.4*q,BL,.03);o.position.z=-18.4*q;F.add(o);box(F,1.4,514.6,1.4,328.6,-19.8,-18.2,BL)}
 {const S=G();S.add(k.screen(477*q,268.2*q,512,(c,w,h)=>{c.fillStyle='#050607';c.fillRect(0,0,w,h)}));at(F,S,258,154.1,-2);k.part('screen',S,{zoom:14})}
 tx(F,'Ikegami',42.5,12,8.4,.08);
 [['source','SOURCE'],['menu','MENU'],['arrows','<'],['arrows','>'],['exit','EXIT'],['fn','FN'],['power','POWER']].forEach(([id,s],i)=>{const x=349.8+i*16,g=G();g.add(ring(4,3.4,.12,B2));g.add(cy(3.4,1.8,B2,{top:3.2}));at(F,g,x,318,0);k.part(id,g,{press:1,zoom:5});if(s.length>1)tx(F,s,x,310,2.2,.08);else{const d=s=='<'?1:-1,o=k.plate([[-1.7*d,0],[1.6*d,1.5],[.7*d,0],[1.6*d,-1.5]].map(p=>p.map(v=>v*q)),.04*q,W,0);o.material=o.material.clone();o.material.side=T.DoubleSide;at(F,o,x,310,.05)}});
 {const g=G();g.add(cy(1.8,.35,'#7a1c1c'));at(F,g,461.8,318);k.part('led',g,{zoom:4})}
 /* housing on the back */
 box(R,83,433,34.4,264,19.8,43.6,BL,.8);
 {const g=G(),grp=G();for(const cx of [146,369.6])[3,4,5,4,3].forEach((n,r)=>{for(let i=0;i<n;i++)at(g,rb(6,1.8,.1,.9,HOLE,0),cx+(i-(n-1)/2)*8.5,75+(r-2)*4.25,43.62)});R.add(g);k.part('speakers',g,{zoom:9,at:[X(146),Y(75),43.7*q]})}
 {const g=G();for(const x of [208,308])for(const y of [114.4,214.2]){const h=G();h.add(ring(3.1,2.1,.5,SC));h.add(cy(2.1,.1,HOLE));at(g,h,x,y,43.6)}R.add(g);k.part('vesa',g,{zoom:10,at:[X(208),Y(114.4),44*q]})}
 [['SDI IN',163.7],['SDI OUT',188.2],['USB',214.4],['HDMI',240.3],['VGA',276.4],['AUDIO IN',305],['EAR',324.6],['DC 15V',347]].forEach(([s,x])=>tx(R,s,x,257,2.7,43.7));
 /* sockets facing down; seen from below and behind, x runs the same way as on the back */
 {const B=k.face(null,'bottom',0,Y(264),0),S=(id,x,d,o,z=4.6)=>{const g=G();g.add(o);put(B,g,258-x,-d,0);k.part(id,g,{zoom:z})};
  {const g=G();for(const x of [-12.25,12.25])put(g,RP.bnc(),x,0);S('sdi',176,30.8,g,5)}
  {const g=G();g.add(k.frame(15.6*q,8*q,1*q,1*q,.4*q,NI));g.add(rb(14,6.2,.15,.2,HOLE,0));put(g,bx(11.5,1.9,.7,'#c9ccc9'),0,-1,.4);S('usb',214.4,30,g)}
  {const g=G();g.add(k.plate([[-7.8,3],[7.8,3],[7.8,-.6],[5.6,-3],[-5.6,-3],[-7.8,-.6]].map(p=>p.map(v=>v*q)),1.4*q,NI,.004));put(g,k.plate([[-7,2.3],[7,2.3],[7,-.4],[5.2,-2.3],[-5.2,-2.3],[-7,-.4]].map(p=>p.map(v=>v*q)),.1*q,HOLE,0),0,0,1.4);put(g,bx(11,.9,.5,'#222425'),0,.4,1.6);S('hdmi',240,29.6,g)}
  {const g=G(),p=[[-8.4,4.2],[8.4,4.2],[7,-4.2],[-7,-4.2]].map(a=>a.map(v=>v*q));g.add(k.plate(p,5*q,NI,.02));put(g,k.plate(p.map(([x,y])=>[x*.92,y*.84]),.2*q,'#1b3f8f',.001),0,0,4.95);for(let r=0;r<3;r++)for(let i=0;i<5;i++)put(g,cy(.55,.1,HOLE,{seg:10}),-4.6+i*2.3+(r==1?-.6:.5),2.1-r*2.1,5.2);for(const x of [-12.5,12.5]){put(g,cy(2.7,4.8,NI,{seg:6}),x,0);put(g,cy(1.5,.1,HOLE),x,0,4.8)}S('vga',275.5,32,g)}
  for(const [id,x] of [['ain',304.8],['ear',324.6]]){const g=G();g.add(k.tube(3.5*q,3.3*q,1.8*q,1.6*q,B2));g.add(ring(2.3,1.75,1.7,NI));put(g,cy(1.8,.1,HOLE),0,0,.2);S(id,x,33,g,4)}
  {const g=G();g.add(ring(3.2,2.7,.6,NI));g.add(cy(2.7,.1,HOLE));put(g,cy(.8,.8,NI),0,0,0);S('dc',347,29.4,g,4)}
  const U=k.face(null,'bottom',0,Y(330),0);for(const x of [12.2,201,340,503.6])put(U,phil(3.2),258-x,-9.6,0)}
 for(const s of ['front','rear']){const f=k.face(null,s,(s=='front'?-1:1)*258*q,0,0);for(const y of [47,157,266])put(f,phil(2.6),(s=='front'?-1:1)*9.6,165-y,0)}
 /* feet: a block under the frame with an upright behind it, held by two screws */
 for(const [i,x] of [48.2,467.6].entries()){const g=G(),o=k.ext(k.shape([[-68,331],[19.9,331],[19.9,304],[26,304],[28,306],[28,352],[-70,352],[-70,333]].map(([d,y])=>[d*q,Y(y)])),62*q,BL,.02);o.rotation.y=-Math.PI/2;g.add(o);o.position.x=X(x+31);for(const s of [-9.6,9.6])at(g,phil(2.8),x+s,319,28);R.add(g);k.part('feet',g,{zoom:8,n:[-.6,.3,-1],at:[X(x),Y(341),-70*q]})}
};
