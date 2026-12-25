/* Spectera SKM. Outline measured from Sennheiser's product photos, scaled to the length (196 mm) in the manual. x to the right, y up from the end of the antenna, z to the front (the side of the display). */
function buildSPK(k){
 const U=.04,N=SN(k,U),T=k.T,r=k.group(null,0,-131*U,0);r.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.74,metalness:.08,envMapIntensity:.32,side:2,...o}),body=M('#232527'),low=M('#141516'),dk=M('#0a0b0b',{envMapIntensity:.2}),steel=k.mat('#8b8f91',{roughness:.4,metalness:.5,envMapIntensity:.5}),gold=k.mat('#c9a04a',{metalness:.6,roughness:.35});
 const F=k.group(r,0,0,0),B=k.group(r,0,0,0);B.rotation.y=Math.PI;
 /* upper body with the hollow for the display, and the socket for the microphone */
 r.add(txTurn(k,[[145.6,16.4],[145.6,17.2],[146,17.4],[181.7,17.6],[184.8,18.05],[186.4,18.5],[187.5,18.95],[188.6,19.35],[195.4,19.4],[196,19]],body,[{s:1,y0:147.6,y1:187,hw:7.5,z:()=>16.4}]),txTurn(k,[[196,19],[196,17.6],[190,17.5],[190,0]],body));
 for(let i=0;i<4;i++)r.add(txTurn(k,[[191+i*1.2,17.6],[191.4+i*1.2,17.1],[191.8+i*1.2,17.6]],steel));
 {const P=k.face(null,'top',0,0,0);P.position.set(0,190.1,0);r.add(P);P.add(k.cyl(17.4,.2,'#5d6163'));for(const a of [90,210,330]){const q=a*Math.PI/180;k.put(P,N.screw(1.5,'#c3c7c9'),Math.cos(q)*13.6,Math.sin(q)*13.6,.2)}for(const [x,y] of [[-6,-3],[5,-6]]){k.put(P,k.rbox(8,4.4,.5,.5,dk),x,y,.2);for(let i=-1;i<2;i++)k.put(P,k.box(1.2,3,.5,gold),x+i*2.2,y,.6)}}
 {const g=new T.Group;g.add(k.rbox(10.6,27.9,.5,2,M('#040505',{roughness:.6,envMapIntensity:.15}),.15));const s=k.screen(23,6.5,1060,(c,w,h,st)=>skDraw(c,w/SKW,st.v?st:{on:true,k:'home'}));s.rotation.z=-Math.PI/2;k.put(g,s,0,0,.56);k.put(F,g,0,167,16.3);k.part('display',g,{zoom:4.6,n:[0,0,1]})}
 /* microphone module, as in the photo */
 const mic=()=>{const g=new T.Group,gr=M('#0f1011',{roughness:.9}),P=[[196.2,19.4],[197.6,20],[199.4,20.4],[203.5,21.6],[207.3,22.5],[210.9,22.9],[214.6,23.3]],Q=[[227.4,23.9],[232.7,23.4],[238.5,22.9],[244.2,22.4],[248.6,21.9],[252.8,21.2],[256.2,20.3],[258.4,19.8],[259.8,18.6],[260.8,17.4],[261.5,16],[262.1,13.5],[262.6,9],[263,4],[263.1,0]];
  g.add(txTurn(k,P,gr),txTurn(k,Q,gr),txTurn(k,[[214.6,23.3],[215,24],[216,24.3],[226.4,24.6],[227.2,24.2],[227.4,23.9]],low));
  const at=(L,y)=>{for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return 0},wm=k.mat('#3a3d3f',{roughness:.6,metalness:.3});
  const R=y=>y<215?at(P,y):at(Q,y),rows=[];for(let y=198.4;y<214.4;y+=2.1)rows.push(y);for(let y=228.6;y<261.6;y+=2.1)rows.push(y);
  for(const y of rows){const t=new T.Mesh(new T.TorusGeometry(R(y)+.05,.3,5,80),wm);t.rotation.x=Math.PI/2;t.position.y=y;g.add(t)}
  const n=56;for(const [a,b] of [[197,214.6],[227.4,262.4]])for(let i=0;i<n;i++){const p=[];for(let y=a;y<=b;y+=(b-a)/10){const q=i/n*Math.PI*2+(y-a)*.012;p.push(new T.Vector3(Math.cos(q)*(R(y)+.05),y,Math.sin(q)*(R(y)+.05)))}g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),12,.24,4),wm))}return g};
 const m=new T.Group;m.add(mic());r.add(m);k.part('mic',m,{zoom:8,n:[0,.1,1],y:229});k.extra('nomic',m,true);k.extra('com',m,true);
 /* SKM COM ring */
 {const g=new T.Group,c=new T.Group;c.add(txTurn(k,[[196.2,16],[196.2,19.4],[196.6,19.8],[212.6,20],[213,19.6],[213,17.6]],body));const b=new T.Group;b.add(k.cyl(4.7,.5,M('#5f6466',{roughness:.4})));k.put(b,k.cyl(4.3,1.1,M('#0c0d0e',{roughness:.3})),0,0,0);k.put(b,k.cyl(.9,.1,'#a9bcc4'),0,0,1.1);k.put(c,b,0,201.4,19.5);g.add(c);const m2=mic();m2.position.y=17;g.add(m2);r.add(g);k.extra('com',g);k.part('com',c,{zoom:6,n:[0,0,1],y:204.5})}
 /* lower part: fixed base with the buttons and the antenna, and the grip that slides down over them */
 {const P=k.face(null,'bottom',0,0,0);P.position.set(0,40.4,0);r.add(P);P.add(k.cyl(15,1,low));P.position.y=41;
  const pw=new T.Group;pw.add(k.ring(3.4,2.9,.15,dk));pw.add(k.cyl(2.5,1.5,'#b3141d'));k.put(pw,k.box(.35,1.6,.1,'#5d0a0f'),0,.6,1.5);k.put(P,pw,5.2,-7,1);k.part('power',pw,{zoom:4.5,el:-.1,n:[0,-.5,.87],press:.4});
  const cb=new T.Group;cb.add(k.ring(3.4,2.9,.15,dk));cb.add(k.cyl(2.5,1.2,M('#25272a')));k.put(P,cb,-5.3,-7,1);k.part('ctrl',cb,{zoom:4.5,el:-.1,n:[0,-.5,.87],press:.4});
  const l=new T.Group;l.add(seLed(k,.8,.3));l.add(k.ring(1.1,.8,.12,dk));k.put(P,l,0,-5.4,1);k.part('led',l,{zoom:4,el:-.1,n:[0,-.5,.87]});
  const sh=(w,z0,z1,q)=>{const p=[],m=6;for(let i=0;i<=m;i++){const t=Math.PI/2*(1-i/m);p.push([w-q+q*Math.cos(t),z0-q+q*Math.sin(t)])}for(let i=1;i<=12;i++){const t=i/13*Math.PI;p.push([w*Math.cos(t),z1+2.6-2.6*Math.sin(t)])}for(let i=0;i<=m;i++){const t=Math.PI/2+Math.PI/2*(1-i/m);p.push([-w+q+q*Math.cos(t),z0-q+q*Math.sin(t)])}return p},ring=(y,w,a,b,q=2.2)=>({x:y,pts:sh(w,a,b,q)});
  const L=k.loft([ring(0,8.8,2.8,-14.1),ring(13.5,8.3,2.3,-13.7),ring(27,7.9,1.8,-13.3),ring(31,7.8,.4,-13.2),ring(38,7.4,-6.6,-13,1.6),ring(40,6.6,-8.6,-12.5,1)],low);L.applyMatrix4(new T.Matrix4().set(0,1,0,0,-1,0,0,0,0,0,1,0,0,0,0,1));const a=new T.Group;L.position.set(0,0,0);const w=new T.Group;w.add(L);w.rotation.y=Math.PI;a.add(w);k.put(r,a,0,40,0);k.part('ant',a,{zoom:6,n:[0,0,1],y:-18})}
 const grip=()=>{const g=new T.Group;g.add(txTurn(k,[[39.7,14.9],[39.7,15.2],[40.6,15.6],[42,16.2],[42.6,16.6],[54.6,16.75],[54.9,16.6]],low),txTurn(k,[[54.9,16.6],[55.2,16.8],[100,17.05],[144.8,17.3],[145.3,17],[145.3,15.6],[55,15.4],[40,14.9]],body));
  const q=k.group(g,0,0,0);q.rotation.y=Math.PI;for(const e of [1,-1])k.put(q,k.ext(k.shape([[0,54],[e*4.4,54],[e*6.4,44],[e*4.6,42.4],[0,42.4]]),1.6,low,.5),0,0,15.5);return g};
 const g1=grip();r.add(g1);k.part('grip',g1,{zoom:11,n:[0,0,1],y:98});k.extra('open',g1,true);
 {const o=new T.Group,g2=grip();g2.position.y=-63;o.add(g2);o.add(txTurn(k,[[42,14],[78,14],[88,14.6],[89,14.6]],low));for(const e of [1,-1])k.put(o,k.box(1.6,58,20,steel),e*15.4,117,0);k.put(o,k.box(29,3,20,steel),0,143.2,0);k.put(o,k.cyl(15.6,1.4,steel),0,0,0).visible=false;
  const b=new T.Group;b.add(k.rbox(29.4,49.5,9,2.4,M('#17181a'),1.4));k.put(b,k.rbox(22,40,.1,1,M('#0e0f10')),0,0,9);const t=k.text('BA 70',{h:2.6,w:600,color:'#d4d8d9'});t.rotation.z=Math.PI/2;k.put(b,t,-6,-8,9.2);k.put(o,b,0,115.4,2);k.part('batt',b,{zoom:7,n:[0,0,1]});
  const f=k.rbox(26,8,3,3,dk,.6);k.put(o,f,0,86,11);r.add(o);k.extra('open',o)}
 return r}
