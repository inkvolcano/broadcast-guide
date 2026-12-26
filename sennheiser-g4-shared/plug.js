/* Plug-on transmitters SKP 100 G4 and SKP 500 G4. Sizes in mm from the dimension drawing in Sennheiser's product specifications (SP 1128, SP 1121).
   y = 0 at the control end, XLR up; display to the front (+z), battery cover to the back. o:{s:1|5} */
function buildPlug(k,o){
 const U=.08,N=SN(k,U),T=k.T,old=o.s==1,r=k.group(null,0,-51.75*U,0);r.scale.setScalar(U);const Y=a=>103.5-a;
 const blk=k.mat('#18191a',{roughness:.62,metalness:.15,envMapIntensity:.36}),body=old?k.mat('#2b3b46',{roughness:.6,metalness:.2,envMapIntensity:.38}):blk,dk=k.mat('#08090a',{roughness:.85,metalness:0,envMapIntensity:.2}),key=k.mat('#2c2e30',{roughness:.75,envMapIntensity:.3});
 /* turned square: half width h, corner radius c */
 const sq=(h,c)=>{const p=[],n=10;for(const [sx,sz,a0] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2;p.push([sx*(h-c)+c*Math.cos(a),sz*(h-c)+c*Math.sin(a)])}return p};
 const shell=(L,mat)=>{const v=[],ix=[],M=44;for(const [y,h,c] of L)for(const [x,z] of sq(h,c))v.push(x,y,z);for(let i=0;i<L.length-1;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M;ix.push(a,a+M,b,b,a+M,b+M)}
  for(const [i,up] of [[0,0],[L.length-1,1]]){const s=v.length/3;for(const [x,z] of sq(L[i][1],L[i][2]))v.push(x,L[i][0],z);for(let j=1;j<M-1;j++)up?ix.push(s,s+j+1,s+j):ix.push(s,s+j,s+j+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mat)};
 const hb=y=>20.7+(y-1.5)*.5/62.7;
 r.add(shell([[0,19.2,6.2],[.45,20.1,7],[1.5,20.7,7.5],[64.2,21.2,7.5]],body));r.add(shell([[64.2,21.2,7.5],[66.3,20.6,8.4],[68.4,19.7,9.5],[73,17.3,15],[73.6,16.8,16.6]],blk));
 /* display */
 {const F=k.face(null,'left',0,0,0);r.add(F);const g=new T.Group;g.add(k.rbox(22.7,39.8,.3,.7,k.mat('#040505',{roughness:.3,envMapIntensity:.4}),.05));const s=k.screen(28,13.4,1100,(c,w,h,st)=>{c.fillStyle=st.on===false?globalThis.LCDOFF||'#8b9a90':globalThis.LCDBG||'#b3cfbd';c.fillRect(0,0,w,h);const q=h/GH*.98;c.save();c.translate((w-GW*q)/2,h*.01);(o.lcd||g4Lcd)(c,q,st.v?st:PK0);c.restore()});s.rotation.z=-Math.PI/2;k.put(g,s,0,0,.34);g.rotation.x=.008;k.put(F,g,2.3,Y(75.6),hb(28)-.24);k.part('display',g,{zoom:6.6,n:[0,0,1],az:-.12});
  const w=new T.Group;w.add(k.rbox(9,3,.2,.5,'#1d1015',.02));k.put(g,w,0,16.9,.32);k.part('ir',w,{zoom:6,n:[0,0,1]})}
 /* control end */
 {const E=k.face(null,'bottom',0,0,0);r.add(E);k.put(E,k.rbox(32.4,18,.5,1.6,k.mat('#0f1011',{roughness:.75,envMapIntensity:.25}),.15),0,11.4,-.1);const wh='#e9ebec';
  const K=(id,x,y,m)=>{const g=new T.Group;g.add(k.rbox(5.2,3.8,.9,.6,m||key,.2));k.put(E,g,x,y,.35);k.part(id,g,{zoom:5.4,n:[0,0,1],press:.35})};
  K('set',-11,13.7);K('down',0,13.7);K('up',11,13.7);K('power',5.5,9.3,k.mat('#a81c24',{roughness:.6,envMapIntensity:.3}));
  N.t(E,'SET',-11,17,.42,1.6);k.put(E,txIcon4(k,'d',1.5,wh),0,17,.42);k.put(E,txIcon4(k,'u',1.5,wh),11,17,.42);N.t(E,'ON/OFF',5.6,5.4,.42,1.5);N.t(E,'MUTE',-12.6,5.3,.42,1.5);
  /* small drawing of the slide next to the print */k.put(E,k.frame(3.5,1.5,.05,.2,.1,wh),-13.2,8.5,.42);k.put(E,k.box(1.6,1.3,.05,wh),-14,8.5,.45);k.put(E,k.box(.25,1.4,.05,wh),-14.2,7.1,.43);
  const g=new T.Group;g.add(k.rbox(10.6,6.8,.15,3.4,dk,.03));const n=k.rbox(4,5.6,1.5,1.2,key,.3);k.put(g,n,0,0,.1);for(const x of [-1,0,1])k.put(g,k.box(.3,3.6,.3,'#4d5153'),x,0,1.65);k.put(E,g,-5.5,8.5,.35);k.part('mute',g,{zoom:5.4,n:[0,0,1]});
  k.screens.push(s=>{const m=s.led?s.led.sw||s.led.mute:0;n.position.x=m?-2.6:2.6;g.children.slice(2).forEach((c,i)=>c.position.x=n.position.x+i-1)});
  const l=new T.Group,lm=k.cyl(1.7,.5,'#3a1212');lm.material=new T.MeshBasicMaterial({color:'#ff2d20'});k.screens.push(s=>lm.material.color.set(s.led&&!s.led.on?'#4a1515':'#ff2d20').convertSRGBToLinear());l.add(lm);k.put(E,l,10.9,8.5,.35);k.part('led',l,{zoom:5.4,n:[0,0,1]});
  for(const s of [1,-1])k.put(E,N.screw(3.1,'#1d1f20'),s*16.4,0,-.75)}
 {const L=k.face(null,'front',0,0,0);const S=new T.Group;S.rotation.y=-Math.PI/2;r.add(S);k.put(S,N.screw(2.4,'#1d1f20'),0,Y(43.5),hb(60)-.8)}
 {const R=new T.Group;R.rotation.y=Math.PI/2;r.add(R);const t=k.text(o.k2?'SKP 2000':'ew G4',{h:2.6,w:500,color:'#c9cdce'});k.put(R,t,0,11,hb(11)+.04)}
 /* battery cover, slides towards the arrow and opens at the XLR side */
 {const B=k.face(null,'right',0,0,0);r.add(B);const mk=real=>{const g=new T.Group;g.add(k.rbox(32,55,.35,.4,body,.1));k.put(g,k.rbox(32,.6,12,.2,body,.1),0,-27.4,-11.6);const tr=k.ext(k.shape([[-9.3,0],[9.3,0],[0,-16.2]]),.25,k.mat(old?'#1f2c35':'#0e0f10',{roughness:.8,envMapIntensity:.2}),.05);k.put(g,tr,0,-8.9,.3);if(real){k.part('door',g,{zoom:9,n:[0,0,1]})}return g};
  const g=mk(1);g.rotation.x=.008;k.put(B,g,0,27.5,hb(27)-.22);k.extra('open',g,true);const h=new T.Group,q=mk(0);k.put(h,q,0,-29.5,.2);h.position.set(0,55,hb(54));h.rotation.x=-1.85;B.add(h);k.extra('open',h);
  const b=new T.Group;b.add(k.rbox(30.4,53.6,.2,1,'#0a0b0c',.03));for(const x of [-7.4,7.4]){k.put(b,k.rbox(13.6,51,.12,5,'#202325',.03),x,0,.18);k.put(b,k.box(8,.5,1,N.met('#a7acae')),x,25.4,.5);k.put(b,k.box(8,.5,1,N.met('#a7acae')),x,-25.4,.5)}k.put(B,b,0,27.5,hb(27)-.02);k.extra('open',b);k.part('batt',b,{zoom:9,n:[0,0,1]})}
 /* XLR and locking ring */
 {const g=new T.Group;g.add(txTurn(k,[[73,12],[74.6,12.1],[74.8,12.3],[82.8,12.3],[83,12],[85.6,12],[85.9,11.6],[85.9,9]],blk));for(let i=0;i<64;i++){const a=i/64*2*Math.PI,q=k.box(.6,7.6,.6,'#232526');q.position.set(Math.sin(a)*12.35,78.8,Math.cos(a)*12.35);q.rotation.y=a;g.add(q)}r.add(g);k.part('ring',g,{zoom:6.4,n:[0,0,1],y:79});
  const x=new T.Group;x.add(txTurn(k,[[85.8,9.3],[89.3,9.4],[89.5,9.2],[89.5,7.4],[90.4,7.4],[90.6,7.8],[91.4,7.8],[91.5,8],[102.9,8],[103.5,7.6],[103.5,6.5]],blk));k.put(x,k.face(null,'top',0,0,0),0,0,0);const t=k.face(null,'top',0,102.9,0);x.add(t);t.add(k.cyl(6.6,.2,'#0c0d0d'));k.put(t,k.box(5.2,3.4,.2,'#000000'),0,5.1,.25);for(const [px,py] of [[4,0],[-4,0],[0,-4]]){k.put(t,k.cyl(1.05,.1,'#000000'),px,py,.2);k.put(t,k.ring(1.3,1.05,.12,N.met('#c9b98a')),px,py,.2)}
  k.put(x,k.box(2.8,11.8,1,dk),0,91.6,-7.7);r.add(x);k.part('xlr',x,{zoom:6.6,n:[0,0,1],y:94});
  /* print on the shoulder, along the ring */const s=k.face(null,'top',0,73.64,0);r.add(s);const arc=(w,a0)=>[...w].forEach((c,i)=>{const a=a0+i*.118,m=k.text(c,{h:1.75,w:700,color:'#dfe2e3'});m.rotation.z=a;k.put(s,m,Math.sin(a)*14.7,-Math.cos(a)*14.7,.05)});if(!o.k2){arc('◂UNFIX',-.76);arc('FIX▸',.22)}}
 return r}
