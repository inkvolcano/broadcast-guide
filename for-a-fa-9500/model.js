// FOR-A FA-9500 signal processor. Scale .018 units per mm.
// Places come from the outline drawing in FOR-A's specification (page 5) and the manual (pages 18 to 21), colors from the photos in FOR-A's datasheet.
const FA_BUILD=(k,id)=>{
 const S=.018,T=k.T,INK='#141617',LT='#c4c6ca',HOLE='#070808',ST=k.mat('#c3c8c9',{metalness:.7,roughness:.32}),PLASTIC='#1b1c1e';
 const matte=c=>{const m=new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();return m};
 const M=v=>v*S,at=(p,o,x,y,z=0)=>k.put(p,o,M(x),M(y),z),grp=(p,x,y,z=0)=>k.group(p,M(x),M(y),z);
 const TC={},txt=(s,o)=>{const q=s+JSON.stringify(o);const t=TC[q]??=k.text(s,o);return t.clone()};
 const tx=(p,s,x,y,h=2.2,o={})=>{const {al,z,...r}=o,t=txt(String(s),{h:M(h),color:LT,...r});if(al){t.geometry.computeBoundingBox();x+=al*(t.geometry.boundingBox.max.x/S)}return k.put(p,t,M(x),M(y),z??.005)};
 const quads=(p,L,col,z)=>{const v=[];for(const [x,y,w,h] of L){const a=M(x-w/2),b=M(x+w/2),c=M(y-h/2),d=M(y+h/2);v.push(a,c,0,b,c,0,b,d,0,a,c,0,b,d,0,a,d,0)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,matte(col));k.put(p,m,0,0,z);return m};
 const holes=(p,pts,r,col=HOLE,n=8)=>{const v=[],o=n==6?Math.PI/6:0;for(const [x,y] of pts)for(let i=0;i<n;i++){const a=o+i/n*Math.PI*2,b=o+(i+1)/n*Math.PI*2;v.push(M(x),M(y),0,M(x+Math.cos(a)*r),M(y+Math.sin(a)*r),0,M(x+Math.cos(b)*r),M(y+Math.sin(b)*r),0)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,matte(col));k.put(p,m,0,0,.004);return m};
 const screw=(p,x,y,r=2.4,z=0)=>{const g=grp(p,x,y,z);g.add(k.cyl(M(r),M(1),ST));for(const a of [0,Math.PI/2]){const b=k.box(M(r*1.3),M(.55),M(.2),INK);b.rotation.z=a;k.put(g,b,0,0,M(1))}return g};
 const bnc=()=>{const g=new T.Group,b=k.bnc();b.scale.set(.36,.36,.56);g.add(b);return g};
 const dsub=(w,h,n)=>{const g=new T.Group;g.add(k.dsub(M(w),M(h),n));for(const s of [-1,1]){const q=grp(g,s*(w/2+3.6),0);q.add(k.cyl(M(2.7),M(4),ST,{seg:6}));k.put(q,k.cyl(M(1.2),M(.2),HOLE),0,0,M(4))}return g};
 const inlet=v=>{const g=new T.Group,Q=(w,h,c)=>(v?[[-w/2,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2,h/2]]:[[-h/2,-w/2],[h/2,-w/2],[h/2,w/2-c],[h/2-c,w/2],[-h/2+c,w/2],[-h/2,w/2-c]]).map(a=>a.map(M));g.add(k.plate(Q(21,28,5),M(3),PLASTIC,.008));k.put(g,k.plate(Q(16.5,23.5,4.4),M(.2),HOLE,0),0,0,M(3));for(const [a,b] of [[-2.3,6.8],[1.8,0],[-2.3,-6.8]])k.put(g,v?k.box(M(4.6),M(2),M(1.6),ST):k.box(M(2),M(4.6),M(1.6),ST),M(v?a:b),M(v?b:a),M(3.2));return g};
 const rocker=(w,h)=>{const g=new T.Group;g.add(k.frame(M(w),M(h),M(3),M(2.2),M(1),PLASTIC));g.add(k.box(M(w-4),M(h-4),M(.6),HOLE));const r=k.group(g,0,0,M(2.4));r.add(k.rbox(M(w*.64),M(h*.74),M(4),M(.8),'#26282a'));k.put(r,k.box(M(.7),M(3.4),M(.2),'#eee'),0,M(h*.12),M(4.1));k.put(r,k.ring(M(1.7),M(1.1),M(.2),'#eee'),0,-M(h*.2),M(4.1));r.rotation.x=.1;return g};
 const rj=()=>{const g=new T.Group,b=k.rj45();b.scale.set(.46,.46,.8);g.add(b);return g};
 const hdmi=()=>{const hd=new T.Group;hd.add(k.plate([[-7.6,2.8],[7.6,2.8],[7.6,-.6],[5.6,-2.8],[-5.6,-2.8],[-7.6,-.6]].map(a=>a.map(M)),M(1.6),ST,.004));k.put(hd,k.plate([[-6.7,2],[6.7,2],[6.7,-.4],[5,-2],[-5,-2],[-6.7,-.4]].map(a=>a.map(M)),M(.2),HOLE,0),0,0,M(1.5));k.put(hd,k.box(M(10),M(.8),M(.4),'#2a2c2e'),0,M(.6),M(1.8));return hd};
 const usba=(c='#e8e8e8',w=13.4,h=5.8)=>{const g=new T.Group;g.add(k.frame(M(w),M(h),M(1.2),M(.6),M(.4),ST));g.add(k.box(M(w-1),M(h-1),M(.3),HOLE));k.put(g,k.box(M(w-3),M(1.8),M(.8),c),0,M(.9),M(.3));return g};
 const glow=(m,hex,i=.9)=>{m.material.emissive.set(hex||'#000000').convertSRGBToLinear();m.material.emissiveIntensity=i};
 const led=(p,pid,x,y,on,off,r=1.6,z=4.5,f)=>{const g=grp(p,x,y);g.add(k.ring(M(r+.8),M(r),M(.8),matte('#2b2d31')));const m=k.cyl(M(r),M(1),off);g.add(m);if(pid)k.part(pid,g,{zoom:z});k.screens.push(s=>glow(m,f(s)?on:0));return g};
 const line=(p,x0,x1,y,s,h=2.2,c=LT)=>{const w=s?String(s).length*h*.24+2:0,m=(x0+x1)/2;for(const [a,b] of s?[[x0,m-w],[m+w,x1]]:[[x0,x1]])if(b>a)at(p,k.box(M(b-a),M(.4),.004,c),(a+b)/2,y,.004);if(s)tx(p,s,m,y,h,{color:c})};
 const logo=(p,n,x,y,w,c='#9a9da3',z=.005)=>{const [src,pw,ph]=LOGO[n],t=new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,visible:false});if(typeof Image!='undefined'){const im=new Image;im.onload=()=>{const e=document.createElement('canvas');e.width=pw;e.height=ph;e.getContext('2d').drawImage(im,0,0);const q=new T.CanvasTexture(e);for(const m of [o.material]){m.alphaMap=q;m.visible=true;m.needsUpdate=true}k.redraw&&k.redraw()};im.src=src}t.color.convertSRGBToLinear();const o=new T.Mesh(new T.PlaneGeometry(M(w),M(w*ph/pw)),t);o.userData.ink=1;k.put(p,o,M(x),M(y),z);return o};

 const hexes=(x0,x1,y0,y1,r)=>{const o=[],s=r*1.9,v=s*.87;for(let y=y0,j=0;y<=y1;y+=v,j++)for(let x=x0+(j%2?s/2:0);x<=x1;x+=s)o.push([x,y]);return o};
 const DARK=()=>matte('#141216'),GAL=()=>k.mat('#7d8285',{metalness:.35,roughness:.5}),LAV=()=>k.mat('#4d4f5c',{metalness:.3,roughness:.5});
 // a ring of light around nothing: small DC socket with a lock
 const dc=()=>{const g=new T.Group;g.add(k.ring(M(4.2),M(2.6),M(5),ST));g.add(k.cyl(M(2.6),M(.6),HOLE));k.put(g,k.cyl(M(.8),M(4),ST),0,0,0);return g};
 /* ------------------------------------------------ case: 430 wide, 44 high, 350 deep; y = 0 is the underside */
 const H=44,W=430,zr=-175,zf=175,GRAY=()=>k.mat('#505665',{metalness:.3,roughness:.5}),BRN=()=>matte('#1b1214'),CAP='#777574',B=new T.Group;k.scene.add(B);
 k.put(B,k.box(M(W),M(H-.4),M(zf-zr-6),GRAY()),0,M(H/2),-M(3));
 {const t=k.face(B,'top',0,M(H-.2),0);for(const [x,y] of [[-15.5,160],[-90,-138],[100,-138]])screw(t,x,y,2.8);k.part('case',B,{zoom:22,az:-28,el:30,at:[0,M(H),0]})}
 for(const s of [-1,1]){const f=k.face(B,s<0?'left':'right',0,0,0);const g=k.face(null,s<0?'front':'rear',s*M(W/2),0,0),X=v=>(s<0?-1:1)*(v-175);for(const v of [9,160])screw(g,X(350-v)*-1,36,2.6);k.part('case',g,{zoom:12,az:s*75,el:8,at:[0,M(22),0]})}
 // feet
 {const g=new T.Group;for(const x of [-174,174])for(const z of [-135,115]){const c=k.cyl(M(8.5),M(12),matte('#0e0f10'),{});c.rotation.x=Math.PI/2;k.put(g,c,M(x),0,M(z))}k.scene.add(g);k.part('feet',g,{zoom:9,el:-14,az:-25,at:[M(-174),0,M(115)]});k.extra('ears',g,1)}
 // rack brackets, used in place of the feet
 for(const s of [-1,1]){const g=grp(null,s*227.7,0,M(zf-6)),f=k.shape([[-12.5,0],[12.5,0],[12.5,H],[-12.5,H]].map(a=>a.map(M)));for(const y of [6,38]){const e=new T.Path;e.absellipse(M(s*3.3),M(y),M(6),M(3.2),0,Math.PI*2);f.holes.push(e)}g.add(k.ext(f,M(2.3),GRAY(),.004));at(g,k.box(M(2.3),M(H),M(61),GRAY()),-s*11.4,22,-M(28));const q=k.face(g,s<0?'front':'rear',s*M(-10.2),0,-M(28));for(const x of [-9,9])for(const y of [13,33])screw(q,x,y,3.4);k.part('ears',g,{zoom:7,az:s*28,el:10,at:[0,M(22),0]});k.extra('ears',g)}
 /* ------------------------------------------------ front */
 const R0=k.face(null,'left',0,0,M(zf)),px=v=>(v-817.5)/1.9395,py=v=>H-(v-1090.5)/1.9395;
 const G=k.group(R0,0,0,0);at(G,k.box(M(W),M(H),M(6),BRN()),0,H/2,-M(3));
 {const v=new T.Group;G.add(v);for(let i=0;i<24;i++)for(const y of [1095,1170])at(v,k.rbox(M(12.4),M(1.8),.004,M(.9),matte('#050505'),0),px(438+i*32.6),py(y),.002);k.part('vent',v,{zoom:9,at:[0,M(41),0]})}
 for(const y of [1100,1165.5])at(G,k.box(M(W),M(.35),.004,matte('#080506')),0,py(y),.004);
 const cap=(w,h,t,sz)=>{const g=new T.Group;g.add(k.rbox(M(w+1.2),M(h+1.2),.006,M(1.4),matte('#070506'),0));const b=k.rbox(M(w),M(h),M(1.6),M(1.1),CAP);g.add(b);t.forEach((s,i)=>{const n=txt(s,{h:M(sz),color:'#17181a',w:600});n.geometry.computeBoundingBox();const wd=n.geometry.boundingBox.max.x*2,mx=M(w-1.2);if(wd>mx)n.scale.x=mx/wd;k.put(g,n,0,M(t.length>1?(i?-1.75:1.75):0),M(1.6)+.006)});return g};
 const btn=(pid,t,x,y,w,h,sz,on)=>{const g=grp(G,px(x),py(y));const c=cap(w,h,t,sz);g.add(c);const m=c.children[1];k.screens.push(s=>{const [col,i]=on(s?.fa?.q)||[0,0];glow(m,col,i)});k.part(pid,g,{press:1,zoom:4});return g};
 const LG='#58d020',LO='#ff7a10',LW='#e8e0c8',LR='#ff2a1c';
 // power switch in its plate
 {const g=grp(G,px(445),py(1132));g.add(k.rbox(M(27),M(31),M(.8),M(1),matte('#0c090a')));const r=rocker(15.6,18.5);r.position.z=M(.8);g.add(r);k.part('power',g,{zoom:4.4});tx(G,'POWER',px(445),py(1109.5),1.7,{z:M(.9)+.006});tx(G,'ON',px(415),py(1118.5),1.6);tx(G,'OFF',px(414),py(1146),1.6)}
 btn('lock',['LOCK'],499,1110,12.6,7,2,q=>q?.lock&&[LW,.75]);btn('bypass',['BY-PASS'],499,1133,12.6,7,2,q=>q?.byp&&[LW,.75]);btn('event',['EVENT'],499,1155.5,12.6,7,2,q=>q?.ev&&[{g:LG,r:LR,o:LO}[q.ev],.7]);
 // status lights, printed on a dark window
 {at(G,k.box(M(30),M(33),M(.4),matte('#070a08')),px(549),py(1133),M(.2));[['vin','VIDEO IN',531,1110,1],['ain','AUDIO IN',531,1126,1],['gen','GENLOCK',531,1141.5,1],['rem','REMOTE',531,1157,1],['fan','FAN ALARM',561,1110,0],['dc','DC POWER',561,1126,0]].forEach(([i,s,x,y,gr])=>{const g=grp(G,px(x)+(gr?1:0),py(y),M(.4)+.004);const h=k.box(M(gr?12:13),M(5),.002,matte('#070a08'));g.add(h);const t=k.text(s,{h:M(1.75),color:'#6e7a5e'});t.material=t.material.clone();k.put(g,t,0,0,.006);const c0=t.material.color.clone(),c1=new T.Color('#55ff60');k.part('l-'+i,g,{zoom:3.4});const tt=g.children.length>1?g.children[1]:t;k.screens.push(q=>{const v=q?.fa?.q??{vin:1,gen:1};tt.material.color.copy(v[i]?c1:c0)})})}
 // display behind a curved window with a bright frame
 {const g=grp(G,px(697),py(1132.5));g.add(k.rbox(M(121),M(34.5),M(2.4),M(.6),matte('#050607')));for(const s of [-1,1]){at(g,k.box(M(1.3),M(34.5),M(.6),ST),s*60,0,M(2.6));at(g,k.plate([[0,17.2],[1.2,17.2],[1.2,8],[4.4,4.6],[4.4,-4.6],[1.2,-8],[1.2,-17.2],[0,-17.2]].map(a=>[M(s*-a[0]),M(a[1])]),M(.5),k.mat('#8d9197',{metalness:.5,roughness:.4}),.003),s*59.6,0,M(2.4))}k.part('win',g,{zoom:5.4});
  const s=k.screen(M(84),M(21),1200,(c,w,h,st)=>FA_LCD(c,w,h,st?.fa?st.fa.l:{t:'VIDEO IN STATUS',n:502,r:['SDI1:1080/59i','SDI2:525/60','COMPOSITE:525/60','REFERENCE:525/60']}));const l=grp(G,px(697),py(1128.5),M(2.4)+.008);l.add(s);k.part('lcd',l,{zoom:4.4});
  ['F1','F2','F3','F4'].forEach((t,i)=>tx(G,t,px(605.5),py(1121.5+i*7.7),1.9,{z:M(2.4)+.01,color:'#b9bcc0'}));logo(G,'fora',px(627),py(1161),13,'#c9ccd1',M(2.4)+.01);tx(G,'HD/SD FRAME SYNCHRONIZER',px(688),py(1161.5),1.5,{z:M(2.4)+.01});tx(G,'FA-9500',px(760),py(1161),2.6,{z:M(2.4)+.01,w:700})}
 // four knobs with a lit ring that runs down to the UNITY button
 [852,895,937.5,980].forEach((x,i)=>{const n=i+1,col=['#ff2418','#26e23a','#2a58ff','#fff4dc'][i],X=px(x),g=grp(G,X,py(1119));const sh=new T.Shape(),r=7.4,q=4.4,d=18.6;sh.absarc(0,0,M(r),-Math.PI*.32,Math.PI*1.32,false);sh.quadraticCurveTo(M(-1.6),M(-10),M(-2.6),M(-d+3.2));sh.absarc(0,M(-d),M(q),Math.PI*.78,Math.PI*2.22,false);sh.quadraticCurveTo(M(1.6),M(-10),M(r*Math.cos(-Math.PI*.32)),M(r*Math.sin(-Math.PI*.32)));
  const hm=k.ext(sh,M(.6),matte('#4a4444'),.003),kg=new T.Group;kg.add(hm);k.screens.push(s=>{const z=s?.fa?.q;glow(hm,!z||z.k?.[i]?col:0,z?.pend==n?.95:.5)});g.add(kg);k.part('ring',kg,{zoom:4});
  const kn=grp(g,0,0,M(.6));kn.add(k.cyl(M(5.2),M(1),matte('#0a0a0b')));k.put(kn,k.knob(M(4.5),M(8),{m:matte('#0b0b0c'),mark:0}),0,0,M(.8));k.put(kn,k.cyl(M(4.1),M(.6),matte('#141416')),0,0,M(8.6));k.part('f'+n,kn,{turn:.7,zoom:4});
  tx(g,'F'+n,0,-8.2,1.9,{z:M(.6)+.008,color:'#1c1a1a'});tx(g,'UNITY',0,-12,1.15,{z:M(.6)+.008,color:'#1c1a1a'});
  const u=grp(g,0,-18.6,M(.6));u.add(k.ring(M(3.7),M(3.1),M(.7),matte('#8a7f7c')));const um=k.cyl(M(3.1),M(1.4),'#8d8482');u.add(um);k.screens.push(s=>{const z=s?.fa?.q;glow(um,z?.u?.[i]?'#ff5a1a':0,.7)});k.part('u'+n,u,{press:1,zoom:4})});
 // arrow buttons
 const tri=(p,y,d)=>k.put(p,k.plate([[-1.5,-1.3*d],[1.5,-1.3*d],[0,1.4*d]].map(a=>a.map(M)),.004,matte('#17181a'),0),0,M(y),M(1.6)+.004);
 [['up',1017,1119,1,1],['dup',1040,1119,1,2],['down',1017,1146,-1,1],['ddown',1040,1146,-1,2]].forEach(([i,x,y,d,n])=>{const g=btn('a-'+i,[],x,y,7.2,9.8,2,q=>q&&(q[i]||(q.pend||q.cons)&&i.length<5&&i!='dup')?[LW,.75]:0);if(n==1)tri(g,0,d);else{tri(g,2,d);tri(g,-1.8,d)}});
 // twelve menu buttons
 const NM=[['PROCESS','PROCESS','SDI AUDIO'],['CC','C C','AES AUDIO'],['CONV1','CONV1','ANALOG'],['CONV2','CONV2','MASTER'],['AVO','A V O','MAPPING'],['CLIP','CLIP','DELAY'],['INSEL','IN SEL','DOWNMIX'],['OUTSEL','OUT SEL','MODE'],['VIDEOOP','VIDEO OP','AUDIO OP'],['VIDEOSYS','VIDEO SYS','AUDIO SYS'],['STATUS','STATUS','OTHER'],['MODE','VIDEO','AUDIO']];
 NM.forEach(([n,a,b],i)=>btn('b-'+n,[a,b],1076+i%4*33,1110+Math.floor(i/4)*22.6,12.8,7.2,1.9,q=>q?.btn?[q.btn[n]=='o'?LO:LG,q.cur==n?.8:.22]:0));
 /* ------------------------------------------------ rear */
 const R=k.face(null,'right',0,0,M(zr)),rx=v=>-(v-817.5)/1.9395,ry=v=>(v-256.5)/1.9395+22,K={color:INK};
 at(R,k.box(M(W-1),M(H-1),M(.4),GRAY()),0,22,-M(.1));
 const put=(i,o,x,y,z=4.6,d=.2)=>{const g=grp(R,x,y,M(d));g.add(o);k.part(i,g,{zoom:z});return g},lab=(s,x,y,h=1.9,o={})=>tx(R,s,x,y,h,{...K,z:M(.2)+.006,...o}),ln=(x0,y0,x1,y1)=>at(R,k.box(M(Math.abs(x1-x0)||.25),M(Math.abs(y1-y0)||.25),.002,INK),(x0+x1)/2,(y0+y1)/2,M(.2)+.002);
 const jack=(i,s,x,y=12)=>{put(i,bnc(),x,y);if(s)lab(s,x,y+6.6,1.8)};
 [['sdiin1','IN1',1058],['sdiout12','OUT1',1026.5],['sdiout12','OUT2',994.5],['sdiin2','IN2',963],['sdiout34','OUT3',931],['sdiout34','OUT4',899],['compin','IN',868],['compout','OUT1',837],['compout','OUT2',806]].forEach(([i,s,x])=>jack(i,s,rx(x)));
 [['1/2',741.5],['3/4',710.5],['5/6',679.5],['7/8',648.5]].forEach(([s,x])=>jack('aes',s,rx(x)));
 for(const x of [1045,1012,981,948.5,916,885,852.5,821.5,725,695,664])screw(R,rx(x),14.6,1.9,M(.2));
 jack('genlock','',rx(774.5),30.8);jack('genlock','',rx(774.5),13.6);screw(R,rx(760),22.6,2.4,M(.2));
 {const y0=2,y1=5.2,a=rx(1073);ln(a,y0,rx(635.5),y0);ln(a,y1,rx(635.5),y1);ln(a,20.3,rx(790),20.3);for(const v of [1073,883,789.5,758.5,635.5])ln(rx(v),y0,rx(v),v==1073?20.3:y1);lab('SDI',rx(978),3.6,2);lab('COMPOSITE',rx(831),3.6,2);lab('GENLOCK IN',rx(774),3.6,1.6);lab('DIGITAL AUDIO IN / OUT',rx(688),3.6,2)}
 // slots
 const slot=(pid,s,x0,x1)=>{const g=grp(R,(x0+x1)/2,29.2,M(.2));k.put(g,k.box(M(x1-x0+.9),M(17.9),M(.5),matte('#24272e')),0,0,M(.12));const pl=k.box(M(x1-x0-.3),M(16.8),M(1),GRAY());k.put(g,pl,0,0,M(.5));for(const [x,y] of [[-(x1-x0)/2-1,5.6],[(x1-x0)/2+1,-5.6]])screw(g,x,y,2.6,M(.6));k.part(pid,g,{zoom:5.6});lab(s,(x0+x1)/2,40.4,2.2)};
 const ax=[-134.4,-66.3];slot('slota','A',...ax);slot('slotb','B',-60.2,8);
 const oz=1.25;
 if(id=='dolby'){for(const [i,s,x] of [['dolbyin','IN',-123],['dolbyout','OUT',-106.7],['dolbyref','REF IN',-79]]){put(i,bnc(),x,27.2,4.6,oz);tx(R,s,x,33.6,1.8,{...K,z:M(oz)+.006})}tx(R,'Dolby E',-98,36.4,1.7,{...K,z:M(oz)+.006})}
 if(id=='aio'){put('aio',dsub(26,8.6,15),-101.5,28,4.6,oz);tx(R,'ANALOG COMPONENT I/O',-101.5,36.2,1.6,{...K,z:M(oz)+.006})}
 if(id=='dac'){[['1/2',-128],['3/4',-111.4],['5/6',-94.8],['7/8',-78.2]].forEach(([s,x])=>{put('dacout',bnc(),x,30.6,4.6,oz);tx(R,s,x+7.2,35.8,1.6,{...K,z:M(oz)+.006})});tx(R,'DIGITAL AUDIO OUT',-101,22.6,1.9,{...K,z:M(oz)+.006})}
 // audio, remote and network
 put('analog',dsub(41,9.6,25),rx(694.5),31,4.8);lab('ANALOG AUDIO',rx(694.5),39,2);
 put('remote',dsub(18,9.4,9),rx(597.5),31,4.6);lab('REMOTE',rx(594),39.3,2);
 for(const [n,x] of [[1,616],[2,578]]){put('lan'+n,rj(),rx(x),14,4.4);lab('LAN'+n,rx(x),23.8,1.7)}
 {const x=rx(555.5);ln(x-2.2,9,x-2.2,34);ln(x+2.2,9,x+2.2,34);ln(x-2.2,9,x+2.2,9);ln(x-2.2,34,x+2.2,34);lab('SER. NO.',x,22,1.7).rotation.z=-Math.PI/2}
 // fans: four curved openings each
 for(const [n,v] of [[1,1128],[2,513]]){const g=grp(R,rx(v),22,M(.2));for(let q=0;q<4;q++){const s=new T.Shape(),a=q*Math.PI/2+.2,b=(q+1)*Math.PI/2-.2,r0=11.2,r1=17,c=(r1-r0)/2,m=(r0+r1)/2;s.absarc(0,0,M(r1),a,b,false);s.absarc(M(Math.cos(b)*m),M(Math.sin(b)*m),M(c),b,b+Math.PI,false);s.absarc(0,0,M(r0),b,a,true);s.absarc(M(Math.cos(a)*m),M(Math.sin(a)*m),M(c),a+Math.PI,a+Math.PI*2,false);g.add(k.ext(s,.004,matte('#08090a'),0))}tx(g,'FAN'+n,0,0,2,{...K,z:.006});for(const [x,y] of [[-15.6,15.6],[15.6,-15.6]])screw(g,x,y,2.8);k.part('fan'+n,g,{zoom:5})}
 // power inlets
 put('ac1',inlet(1),rx(439),22,5);lab('AC100 - 240V  50/60 Hz  IN 1',rx(468),20,1.6).rotation.z=-Math.PI/2;lab('AC100 - 240V  50/60 Hz  IN 2',rx(1168.5),22,1.6).rotation.z=-Math.PI/2;
 {const g=put('ac2',inlet(1),rx(1196),22,5);k.extra('ps',g)}
 {const b=k.plate([[-6,-10],[-6,10],[0,16],[10,16],[10,13],[13,10],[13,-10],[10,-13],[10,-16],[0,-16]].map(a=>[M(a[0]-3),M(a[1])]),M(.8),k.mat('#5b5f68',{metalness:.3,roughness:.5}),.004);const g=put('ac2b',b,rx(1196),22,5);k.extra('ps',g,1)}
 for(const v of [411,1223])for(const y of [6.2,37.8])at(R,k.cyl(M(2.2),.004,HOLE),rx(v),y,M(.2));
 {const g=grp(R,rx(467),6.4,M(.2));g.add(k.ring(M(3.6),M(2.4),M(.5),ST));screw(g,0,0,2.8,M(.4));k.part('gnd',g,{zoom:4})}
};
