/* 3D models of the first ATEM Television Studio, 1 M/E and 2 M/E Production Switcher. Units: millimeters. */
window.AF_BUILD=m=>k=>{
 const s=11/482.6,b=BM(k,s),W=482.6,H=m.H,T=THREE,io=b.io(1),P=b.map(0,0,W,H),root=k.group(null,0,0,0),D=m.D,Q=.3645,fin=13,CD=D-fin,rc=m.front?'#414b4d':'#4a5254',fc=m.front?'#38414d':'#3b4244',[X0,X1]=m.body,BW=X1-X0,cx=(X0+X1)/2;
 const F=k.group(k.face(root,'left',0,0,0),0,0,CD/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,CD/2*s);
 /* rack plate with oval holes */
 {const a=W/2*s,h=H/2*s,r=5*s,sh=new T.Shape;sh.moveTo(-a+r,-h);sh.lineTo(a-r,-h);sh.absarc(a-r,-h+r,r,-Math.PI/2,0);sh.lineTo(a,h-r);sh.absarc(a-r,h-r,r,0,Math.PI/2);sh.lineTo(-a+r,h);sh.absarc(-a+r,h-r,r,Math.PI/2,Math.PI);sh.lineTo(-a,-h+r);sh.absarc(-a+r,-h+r,r,Math.PI,Math.PI*1.5);
  for(const x of [9.6,W-9.6])for(const y of m.holes){const [c,d]=P(x,y),p=new T.Path,w=1.7*s,q=3.4*s;p.moveTo(c-w,d-q);p.lineTo(c+w,d-q);p.absarc(c+w,d,q,-Math.PI/2,Math.PI/2);p.lineTo(c-w,d+q);p.absarc(c-w,d,q,Math.PI/2,Math.PI*1.5);sh.holes.push(p)}
  const g=k.group(F,0,0,-3.4*s);g.add(k.ext(sh,2.6*s,b.body(fc),.4*s));k.part('ears',g,{zoom:12})}
 if(m.front){const g=new T.Group,a=k.text('ATEM',{h:8.4*s,w:700,color:'#f4f6f6',align:'left'}),c=k.text('Television Studio',{h:8.4*s,w:400,color:'#f4f6f6',align:'left'}),wa=a.geometry.parameters.width,wc=c.geometry.parameters.width,gap=2.2*s;const i=new T.Group;c.position.x=wa+gap;i.add(a,c);i.scale.x=95*s/(wa+gap+wc);g.add(i);b.put(F,g,P(78.8,22),.3)}
 /* chassis behind the plate */
 {const c=k.group(root,0,0,0);k.put(k.group(R,0,0,0),k.box(BW*s,(H-1.2)*s,(CD-3)*s,b.body(rc)),(cx-W/2)*s,0,-(CD-3)/2*s)}
 const q=k.group(R,0,0,.1*s),wt='#e9eded',tx=(t,x,y,h=1.9,o={})=>b.text(q,t,P(x,y),h,{c:wt,z:.25,w:600,...o}),up=(t,x,y,h=1.9)=>{const g=k.text(t,{h:h*s,w:600,color:wt});g.rotation.z=Math.PI/2;b.put(q,g,P(x,y),.25)},sc=(o,f=Q)=>{const g=new T.Group;o.scale.setScalar(f);g.add(o);return g},pt=(o,x,y,i,p={})=>{b.put(q,o,P(x,y),0);if(i)k.part(i,o,{zoom:4,...p})};
 /* heat sink: rows of thin fins on a plate */
 {const {x:[a,c],y:[d,e],col,row,bolts}=m.sink,w=c-a,h=e-d,g=k.group(q,...P((a+c)/2,(d+e)/2),0),bk=b.body('#1d2022'),pl=k.box(w*s,h*s,2*s,b.body('#0c0d0e'));k.put(g,pl,0,0,1*s);const L=[],pw=w/col,rh=h/row,FH=rh*(m.front?.92:.86);for(let r=0;r<row;r++)for(let i=0;i<col;i++){const x=(-w/2+(i+.5)*pw)*s,y=(h/2-(r+.5)*rh)*s;if(bolts.some(([u,v])=>Math.abs(u-(a+c)/2-x/s)<3.6&&Math.abs((d+e)/2-v-y/s)<3.6+FH/2*.4))continue;L.push([b.bx(pw*(m.front?.42:.46),FH,fin-2),x,y,2*s])}g.add(b.merge(L,bk));
  const ed=[[-w/2+.6,0,1.2,h],[w/2-.6,0,1.2,h]].map(([x,y,W2,H2])=>[b.bx(W2,H2,fin-3),x*s,y*s,2*s]);g.add(b.merge(ed,bk));for(const [u,v] of bolts)k.put(g,k.mesh(b.lathe([[2.6,0],[2.6,3],[1.9,4.4],[0,4.8]],22),b.nickel()),(u-(a+c)/2)*s,((d+e)/2-v)*s,2*s);k.part('sink',g,{zoom:9})}
 /* connectors */
 const HD=()=>{const g=new T.Group,c=io.hdmi();c.rotation.z=Math.PI/2;g.add(c);for(const d of [-1,1])k.put(g,b.screw(2.9,1,'#17191a'),0,d*m.hy*s,.05*s);return g},
  U3=()=>{const g=new T.Group;g.add(k.rbox(13*s,14.4*s,.4*s,.6*s,b.black(),0));g.add(k.frame(12*s,13.4*s,2.6*s,.7*s,.8*s,b.nickel()));k.put(g,k.box(10.4*s,11.8*s,.3*s,b.body('#1a1d1f')),0,0,.5*s);const h=k.shape([[-4.2,-5],[4.2,-5],[4.2,1.4],[3,2.4],[3,5.4],[-3,5.4],[-3,2.4],[-4.2,1.4]].map(p=>p.map(v=>v*s)));k.put(g,k.ext(h,.2*s,b.black(),0),0,0,.8*s);k.put(g,k.box(4.8*s,3.4*s,1.4*s,b.body('#5c6163')),0,-1.6*s,1.4*s);k.put(g,k.box(4.4*s,1*s,1.4*s,b.body('#33383a')),0,3.6*s,1.4*s);return g},
  U2=()=>{const g=new T.Group;g.add(k.rbox(12.8*s,12.4*s,.4*s,.5*s,b.black(),0));g.add(k.frame(12*s,11.4*s,2.4*s,.8*s,.6*s,b.nickel()));const h=k.shape([[-4.2,-3.8],[4.2,-3.8],[4.2,2],[2.6,3.8],[-2.6,3.8],[-4.2,2]].map(p=>p.map(v=>v*s)));k.put(g,k.box(10.6*s,10*s,.3*s,b.body('#c3c8c9')),0,0,.4*s);k.put(g,k.ext(h,.2*s,b.black(),0),0,0,.7*s);k.put(g,k.box(4.6*s,2.4*s,1.6*s,b.body('#d8dcdc')),0,0,1.4*s);return g},
  RJ=()=>{const g=new T.Group;k.put(g,sc(b.rj45(47,42,{})),0,3.2*s,0);k.put(g,k.box(17.2*s,6.6*s,2*s,k.mat('#c9cccc',{metalness:.55,roughness:.35,envMapIntensity:.5})),0,-7.7*s,1*s);return g};
 const B={},H1={};for(const [t,i,x,y,l,e,e2] of m.parts){
  if(t=='b'){(B[i]??=[]).push(P(x,y));if(e=='r')tx('AES/EBU IN',x+12.4,y,1.5);else tx(l,x+(l.length>14?.8:0),y+7.5,1.75)}
  if(t=='h'){m.hy=e;pt(HD(),x,y,i,{zoom:4.4});up(l,x+4.9,y,1.8)}
  if(t=='u3'){pt(U3(),x,y,i);tx(l,x,y+8.3,1.75)}if(t=='u2'){pt(U2(),x,y,i);tx(l,x-.6,y+7.8,1.6)}
  if(t=='rj'){pt(RJ(),x,y-1,i);tx(l,x,y+12,1.75)}
  if(t=='d9'||t=='d15'){pt(sc(b.dsub(48,t=='d9'?'f9':'v15',36,24)),x,y,i);tx(l,x,y+7.7,1.75)}
  if(t=='p3'){pt(sc(b.dsub(63,'p3',45,26)),x,y,i);tx(l,x-.6,y+7.6,1.75);const g=k.group(q,...P(e,y),.1*s);g.add(b.hole(1.1));k.part('led'+(i=='power2'?2:''),g,{zoom:3})}
  if(t=='dc'){const g=new T.Group;g.add(k.rbox(10.6*s,11.6*s,1.6*s,.6*s,b.body('#101213'),.2*s));k.put(g,b.dc(3.4),0,.6*s,1.6*s);pt(g,x,y,i);tx(l,x+12.2,y+.2,1.5);const h=k.group(q,...P(e,e2),.1*s);h.add(b.hole(1));k.part('led',h,{zoom:3})}}
 for(const i in B){const g=b.bncs(B[i],.3);q.add(g);k.part(i,g,{zoom:B[i].length>1?5:3.6})}
 {const [x,y,l]=m.note;l.forEach((t,i)=>tx(t,x,y+i*2.1,1.5,{align:'left',w:500}))}
};
