// Shared parts of the FOR-A UFM-30 cards. Scale .018 units per mm. x = 0 is the middle, z runs from the grip in front to the connectors behind, y = 0 is the underside of the board.
// U = positions in FOR-A's photo of the card seen from above (points per mm, middle line and front edge are given per card). Sizes, heights, front and rear: drawings in the operation manuals.
const UFM=(k,{sc,cy,px0,green,gold,lift=8})=>{
 const S=.018,T=k.T,L0=188,INK='#141617',HOLE='#070808',ST=k.mat('#8a8f91',{metalness:.55,roughness:.4}),AL='#8c9094',BLACK='#121314',CHIP='#1b1d1f',SILK='#b9c4bd';
 const matte=c=>{const m=new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();return m},mt=c=>c&&c.isMaterial?c:matte(c);
 const M=v=>v*S,at=(p,o,x,y,z=0)=>k.put(p,o,M(x),M(y),z),grp=(p,x,y,z=0)=>k.group(p,M(x),M(y),z);
 const TC={},txt=(s,o)=>{const q=s+JSON.stringify(o);const t=TC[q]??=k.text(s,o);return t.clone()};
 const tx=(p,s,x,y,h=2.2,o={})=>{const {al,z,sx=1,...r}=o,t=txt(String(s),{h:M(h),color:INK,...r});t.scale.x=sx;if(al){t.geometry.computeBoundingBox();x+=al*sx*(t.geometry.boundingBox.max.x/S)}return k.put(p,t,M(x),M(y),z??.005)};
 const quads=(p,L,col,z)=>{const v=[];for(const [x,y,w,h] of L){const a=M(x-w/2),b=M(x+w/2),c=M(y-h/2),d=M(y+h/2);v.push(a,c,0,b,c,0,b,d,0,a,c,0,b,d,0,a,d,0)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,mt(col));k.put(p,m,0,0,z);return m};
 const screw=(p,x,y,r=2.4,z=0)=>{const g=grp(p,x,y,z);g.add(k.cyl(M(r),M(1),ST));for(const a of [0,Math.PI/2]){const b=k.box(M(r*1.3),M(.55),M(.2),INK);b.rotation.z=a;k.put(g,b,0,0,M(1))}return g};
 const logo=(p,n,x,y,w,c,z=.005)=>{const [src,pw,ph]=LOGO[n],t=new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,visible:false});if(typeof Image!='undefined'){const im=new Image;im.onload=()=>{const e=document.createElement('canvas');e.width=pw;e.height=ph;e.getContext('2d').drawImage(im,0,0);const q=new T.CanvasTexture(e);for(const m of [o.material]){m.alphaMap=q;m.visible=true;m.needsUpdate=true}k.redraw&&k.redraw()};im.src=src}t.color.convertSRGBToLinear();const o=new T.Mesh(new T.PlaneGeometry(M(w),M(w*ph/pw)),t);o.userData.ink=1;k.put(p,o,M(x),M(y),z);return o};
 const C=new T.Group;C.position.y=M(lift);k.scene.add(C);
 // photo point -> place on a face that looks up
 const X=py=>(py-cy)/sc,Y=px=>(px-px0)/sc-L0,Z=px=>-Y(px),TP=k.face(C,'top',0,M(1.6),0);
 const poly=(p,L,h,m,y=0)=>{const o=k.ext(k.shape(L.map(([a,b])=>[M(X(b)),M(Y(a))])),M(h),mt(m),.002);o.rotation.x=-Math.PI/2;o.position.y=M(y);p.add(o);return o};
 const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
 const box=(p,x0,y0,x1,y1,h,c,o={})=>at(p,k.rbox(M((y1-y0)/sc),M((x1-x0)/sc),M(h),M(o.r??.25),mt(c)),X((y0+y1)/2),Y((x0+x1)/2),M(o.y||0));
 const flat=(p,L,c,z=.004)=>quads(p,L.map(([x0,y0,x1,y1])=>[X((y0+y1)/2),Y((x0+x1)/2),(y1-y0)/sc,(x1-x0)/sc]),c,z);
 // text as on the photo: a = 0 reads along the card, a = 1 reads from the front
 const sk=(p,s,px,py,h,a=0,o={})=>{const m=tx(p,s,X(py),Y(px),h,{color:SILK,w:600,z:.006,...o});m.rotation.z=a?0:Math.PI/2;return m};
 const pins=(p,x0,y0,x1,y1,sides,n,len=4)=>{const L=[];for(const s of sides)for(let i=0;i<n;i++){const f=(i+.5)/n;if(s=='l'||s=='r'){const y=y0+(y1-y0)*f,w=(y1-y0)/n*.45,x=s=='l'?x0-len:x1;L.push([x,y-w/2,x+len,y+w/2])}else{const x=x0+(x1-x0)*f,w=(x1-x0)/n*.45,y=s=='t'?y0-len:y1;L.push([x-w/2,y,x+w/2,y+len])}}return flat(p,L,'#8f9596',.012)};
 const chip=(p,x0,y0,x1,y1,sides='',n=8,o={})=>{box(p,x0,y0,x1,y1,o.h||1.5,o.c||CHIP,{r:.3});if(sides)pins(p,x0,y0,x1,y1,sides,n,o.len)};
 const cap=(p,px,py,r,h=6,c='#80868a')=>{const g=grp(p,X(py),Y(px));g.add(k.box(M(r*2/sc),M(r*2/sc),M(1.2),matte(BLACK)));at(g,k.cyl(M(r*.93/sc),M(h),mt(c)),0,0,M(.6));const b=k.box(M(r*1.1/sc),M(r*.55/sc),.003,matte(BLACK));b.position.set(0,M(r*.6/sc),M(h+.6)+.002);g.add(b)};
 const coil=(p,px,py,r,t,h=6)=>{const g=grp(p,X(py),Y(px));g.add(k.box(M(r*2/sc),M(r*2/sc),M(1.4),matte(BLACK)));at(g,k.cyl(M(r*.98/sc),M(h-1),matte('#143f76')),0,0,M(1));at(g,k.cyl(M(r*.72/sc),M(.3),matte('#20262c')),0,0,M(h));const q=tx(g,t,0,0,r*.5/sc,{color:'#9fb6c6',z:M(h+.3)+.004});q.rotation.z=Math.PI/2};
 const reg=(p,x0,y0,x1,y1,dir='l',n=7)=>{const w=x1-x0,h=y1-y0;box(p,x0,y0,x1,y1,.8,ST);if(dir=='l'){box(p,x0+w*.14,y0,x1,y1,4,CHIP);pins(p,x0,y0+2,x1,y1-2,'r',n,16)}else if(dir=='t'){box(p,x0,y0+h*.14,x1,y1,4,CHIP);pins(p,x0+2,y0,x1-2,y1,'b',n,16)}else{box(p,x0,y0,x1,y1-h*.14,4,CHIP);pins(p,x0+2,y0,x1-2,y1,'t',n,14)}};
 const head=(p,x0,y0,x1,y1,nx,ny,h=2.4,c='#141516')=>{box(p,x0,y0,x1,y1,h,c);const L=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)L.push([X(y0+(y1-y0)*(j+.5)/ny),Y(x0+(x1-x0)*(i+.5)/nx)]);const im=new T.InstancedMesh(new T.BoxGeometry(M(.6),M(.6),M(4)),matte('#8d6c22'),L.length),m4=new T.Matrix4;L.forEach(([a,b],i)=>{m4.setPosition(M(a),M(b),M(h+1));im.setMatrixAt(i,m4)});p.add(im)};
 const dip=(p,x0,y0,x1,y1,n,on=()=>0)=>{box(p,x0,y0,x1,y1,2.6,'#191b1d');const w=(x1-x0)/n,L=[],q=[];for(let i=0;i<n;i++){const a=x0+w*(i+.5);L.push([a-w*.3,y0+(y1-y0)*.22,a+w*.3,y1-(y1-y0)*.22]);const u=on(i+1),b=y0+(y1-y0)*(u?.3:.6);q.push([a-w*.24,b,a+w*.24,b+(y1-y0)*.12])}flat(p,L,'#050505',M(2.6)+.003);flat(p,q,'#b9bcbc',M(2.6)+.006);pins(p,x0+1,y0,x1-1,y1,'tb',n)};
 // little parts: places and colors read from the photo
 const small=(p,L)=>{const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial({color:'#ffffff'}),L.length),m=new T.Matrix4,q=new T.Quaternion,c=['#8b9191','#5d412f','#1a1c1e'].map(v=>new T.Color(v).convertSRGBToLinear());L.forEach(([x,y,w,h,t],i)=>{const a=w*h/sc/sc,H=a>.9?.9:a>.35?.5:.12;m.compose(new T.Vector3(M(X(y)),M(Y(x)),M(H/2)),q,new T.Vector3(M(h/sc),M(w/sc),M(H)));im.setMatrixAt(i,m);im.setColorAt(i,c[t])});p.add(im);return im};
 // screw on the board with its bare metal ring
 const bs=(p,px,py,r=19)=>{const g=grp(p,X(py),Y(px));g.add(k.cyl(M(r/sc),.004,matte(gold)));at(g,k.cyl(M(r*.72/sc),M(.7),ST),0,0,.004);screw(g,0,0,r*.5/sc,M(.7))};
 // board with a bare edge along the sides, screws and the metal plate under it
 const board=(id,out,plate,edges,scr,o)=>{const g=k.group(C,0,0,0);poly(g,out,1.6,green);const t=k.face(g,'top',0,M(1.6),0);if(edges.length)flat(t,edges,gold,.003);poly(g,plate,.8,'#6d7176',-3.4);const u=k.face(g,'bottom',0,0,0);for(const [a,b] of scr){bs(t,a,b);at(u,k.cyl(M(2.6),M(2.6),ST),X(b),-Y(a))}(o.x||(()=>0))(t,g);k.part(id,g,{zoom:o.zoom||17,az:o.az??-26,el:50,at:[0,M(9),M(Z(o.mid))]})};
 // light: round lens on a panel or a small part on the board
 const lamp=(mesh,on,off,f)=>{mesh.userData.ink=1;const a=new T.Color(on).convertSRGBToLinear(),b=new T.Color(off).convertSRGBToLinear(),r=s=>mesh.material.color.copy(f(s&&s.ufm)?a:b);r();k.screens.push(r)};
 const basic=c=>new T.MeshBasicMaterial({color:c});
 // connector 13.6 mm long: nut, body and two lugs
 const bnc=()=>{const g=new T.Group;g.add(k.cyl(M(5.7),M(2.3),ST,{seg:8}));at(g,k.cyl(M(4.8),M(11.3),ST),0,0,M(2.3));for(const s of [-1,1]){const b=k.cyl(M(1.1),M(1.1),ST);b.rotation.y=s*Math.PI/2;k.put(g,b,s*M(4.7),0,M(9.2))}at(g,k.cyl(M(3.9),.004,k.mat('#101112',{roughness:.8})),0,0,M(13.6));at(g,k.ring(M(4.8),M(3.9),M(.2),ST),0,0,M(13.6));at(g,k.cyl(M(1.8),.002,k.mat('#6a6a62',{roughness:.7})),0,0,M(13.6)+.005);at(g,k.cyl(M(.7),M(.2),k.mat('#a07c34',{metalness:.6,roughness:.4})),0,0,M(13.6)+.007);return g};
 // rear plate 108.5 x 20 mm: v(q) and w(q) turn points of the drawing into mm from the left and from the top
 const rearPlate=(zmm,{q0,q1,y0,y1},o={})=>{const dy=o.dy||0,sx=(q1-q0)/108.5,sy=(y1-y0)/20,g=k.face(C,'right',0,M(dy),M(zmm)),v=q=>(q-q0)/sx-54.25,w=q=>16.6-(q-y0)/sy,PM=()=>k.mat('#7f858a',{metalness:.35,roughness:.5});
  const pl=k.group(g,0,0,0);at(pl,k.rbox(M(108.5),M(20),M(1.2),M(.8),PM()),0,6.6,-M(1.2));for(const q of o.corner)screw(pl,v(q[0]),w(q[1]),2.7,M(0));
  // folded top edge, with springs that touch the next module
  const f=k.shape([[-47,0],[47,0],[47,8.6],[43.6,11.6],[-43.6,11.6],[-47,8.6]].map(a=>a.map(M))),e=k.ext(f,M(1),matte('#8d9297'),.003);e.rotation.x=Math.PI/2;e.position.y=M(1);const q=new T.Group;q.add(e);if(o.spring){for(let i=0;i<o.spring[2];i++){const a=o.spring[0]+(o.spring[1]-o.spring[0])*(i+.5)/o.spring[2];const b=k.box(M((o.spring[1]-o.spring[0])/o.spring[2]-.4),M(.5),M(9.6),matte('#9a6247'));k.put(q,b,M(a),M(1.35),M(8.2))}}
  if(o.slot){const b=k.box(M(o.slot[1]-o.slot[0]),.004,M(2.6),matte('#0a0b0b'));k.put(q,b,M((o.slot[0]+o.slot[1])/2),M(1.02),M(5.6))}q.rotation.y=Math.PI;q.position.y=M(15.6);pl.add(q);
  k.part(o.id||'plate',pl,{zoom:7,az:180,el:8,at:[0,M(lift+dy+6),M(zmm)]});
  const K={color:INK,w:600,sx:.86},ln=(a,b,c,d)=>at(g,k.box(M(Math.max(.22,Math.abs(c-a)/sx)),M(Math.max(.22,Math.abs(d-b)/sy)),.002,INK),(v(a)+v(c))/2,(w(b)+w(d))/2,.005),fr=(a,b,c,d)=>{ln(a,b,c,b);ln(a,d,c,d);ln(a,b,a,d);ln(c,b,c,d)},lab=(s,a,b,h=1.7,o={})=>tx(g,s,v(a),w(b),h,{...K,z:.007,...o}),
   put=(i,ob,a,b,z=3.6)=>{const h=grp(g,v(a),w(b),.004);h.add(ob);k.part(i,h,{zoom:z,az:180,el:8,at:[-M(v(a)),M(lift+dy+w(b)),M(zmm)]})},ss=(a,b)=>screw(g,v(a),w(b),1.7,.004);
  return {g,ln,fr,lab,put,ss,v,w}};
 const dsub=(w,h,n)=>{const g=new T.Group;g.add(k.dsub(M(w),M(h),n));for(const s of [-1,1]){const q=grp(g,s*(w/2+3.4),0);q.add(k.cyl(M(2.6),M(5),ST,{seg:6}));k.put(q,k.cyl(M(1.2),M(.2),HOLE),0,0,M(5))}return g};
 // display with eight characters
 const display=(p,x,y,w,h,s0)=>{const g=grp(p,x,y);g.add(k.box(M(w),M(h),M(.6),matte('#060707')));const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(M(w*.97),M(h*.94)),new T.MeshBasicMaterial({map:t}));m.userData.ink=1;k.put(g,m,0,0,M(.3)+.004);
  const f=s=>{const v=((s&&s.ufm&&s.ufm.txt)??s0).padEnd(8).slice(0,8);q.fillStyle='#050807';q.fillRect(0,0,512,c.height);q.font='600 '+Math.round(c.height*.66)+'px "Roboto Mono",monospace';q.textAlign='center';q.textBaseline='middle';for(let i=0;i<8;i++){q.fillStyle='#0d1712';q.fillRect(i*64+9,c.height*.13,46,c.height*.74);q.fillStyle='#6dff7a';q.fillText(v[i],i*64+32,c.height*.53)}t.needsUpdate=true;k.redraw&&k.redraw()};f();k.screens.push(f);return g};
 return {S,T,M,L0,at,grp,tx,quads,screw,logo,C,X,Y,Z,TP,poly,rect,box,flat,sk,pins,chip,cap,coil,reg,head,dip,small,bs,board,lamp,basic,bnc,rearPlate,dsub,display,matte,mt,lift,INK,HOLE,ST,AL,BLACK,CHIP,SILK}
};
