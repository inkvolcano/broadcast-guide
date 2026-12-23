/* Ikegami VFL912HD viewfinder in millimetres, from the external view on PDF page 43 and the rear view without covers on PDF page 22; colors from the product photos.
   X is depth from the front of the screen frame (0) to the rear (50, tally 54), Y is height above the housing (0 to 155; the feet go down to -4), across (u) runs from left to right as seen from the front (-129.5 to 129.5).
   Models: open = connectors in view, closed = rubber caps and cable cover on. */
window.VF9_BODY=(k,model)=>{
 const T=k.T,q=1/38,OX=25,OY=77,K=BodyKit(k,q,OX,OY,k.scene),{add,v3,sh,hole,ex,rod,L,R,F,Rr,at,poly,tx,cy,bx,rb,ring,screw,S}=K,OPEN=model!='closed';
 const G1=k.mat('#25282a',{roughness:.8}),G2=k.mat('#1c1f20',{roughness:.78}),C1=k.mat('#14171a',{roughness:.7}),B2=k.mat('#08090a',{roughness:.85}),RB=k.mat('#111314',{roughness:.9}),RC=k.mat('#1d2021',{roughness:.92}),MT=k.mat('#6d7375',{metalness:.7,roughness:.4}),SM='#34393b',INK='#e6eae9';
 const V=(x,y,u)=>[(x-OX)*q,(y-OY)*q,u*q],put=(o,x,y,u)=>k.put(k.scene,o,...V(x,y,u)),P=(id,o,opt)=>k.part(id,o,opt),box=(x0,x1,y0,y1,u0,u1,m,r=0)=>put(r?rb(x1-x0,y1-y0,u1-u0,r,m):bx(x1-x0,y1-y0,u1-u0,m),(x0+x1)/2,(y0+y1)/2,r?u0:(u0+u1)/2);
 const rr=(u0,u1,y0,y1,r)=>[[u0,y0,r],[u0,y1,r],[u1,y1,r],[u1,y0,r]],ccw=l=>l.reduce((s,p,i)=>{const n=l[(i+1)%l.length];return s+p[0]*n[1]-n[0]*p[1]},0)<0?l.slice().reverse():l;
 // plate between depth x0 and x1; the outline is [u, y, r]
 const pt=(pts,x0,x1,m,{b=0,hs=[],r=0}={})=>{const f=F(x1),s=sh(ccw(pts.map(p=>[p[0],p[1]-OY,p[2]??r])),0);for(const h of hs)hole(s,h.map(p=>[p[0],p[1]-OY,p[2]??0]),0);const o=ex(s,x1-x0,m,0,b);f.add(o);return o};
 const gp=(g,o)=>g.add(o.parent);// a plate goes into a group together with its face
 const bend=(o,f)=>{const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+f(p.getX(i)/q,p.getY(i)/q+OY,p.getZ(i)/q)*q);p.needsUpdate=true;o.geometry.computeVertexNormals();return o};
 const W=k.mat('#e9ecea',{roughness:.4});

 // ---- front frame, middle and rear part of the frame
 const O=6.2,out=rr(-115.5,115.5,.5,155,O),op=rr(-103,103,14.2,141,1);
 pt(out,3,8,G1,{b:.7,hs:[op]});pt(rr(-113.2,113.2,5,150.5,4.5),0,4,G1,{b:.6,hs:[op]});pt(out,7,17.5,G1);
 pt([[-115.5,.5,O],[-115.5,146.6],[-110.6,146.6],[-110.6,155],[110.6,155],[110.6,146.6],[115.5,146.6],[115.5,.5,O]],17.5,22.1,G1);pt(rr(-115,115,1,154.5,O),22,22.6,B2);pt(out,22.5,28,G1,{b:.7});
 for(const s of [-1,1])P('sidetally',pt([[s*110.7,146.7],[s*115.4,146.7],[s*115.4,154.9,O],[s*110.7,154.9]],17.6,22.1,W,{b:.2}),{zoom:5,n:[-.2,.8,s*.8]});
 // screen in its opening: grey inner frame, black glass
 pt(rr(-103,103,14.2,141,1),6.6,7.2,B2);pt(rr(-102.6,102.6,14.6,140.6,1),2.6,7,G2,{b:.5,hs:[rr(-98.6,98.6,18,138.8,.5)]});
 {const g=new T.Group;put(g,6.5,78.4,0);g.rotation.y=-Math.PI/2;g.add(bx(197,120.6,.1,'#020303'));const s=k.screen(195.6*q,117.4*q,1280,(x,w,h,st)=>V9_DRAW(x,w,h,st.m));s.position.z=.2*q;g.add(s);P('lcd',g,{zoom:13})}
 // plates of the hood groove, strip with the camera lights
 for(const s of [-1,1]){pt([[54.2,150.7],[54.2,144.6,.6],[67.5,141.4],[67.5,139.6],[82.4,139.6],[82.4,141.4],[96,144.6,.6],[96,150.7]].map(([a,b,r])=>[a*s,b,r??0]),-.7,.3,G2,{b:.2});for(const u of [58,92.5])at(F(-.7),screw(2.1,'#2b2f31',0),[s*u,147.3],-1.3);
  P('groove',box(-.2,.6,139.2,141.4,s>0?68:-82,s>0?82:-68,B2),{zoom:7});pt([[67.5,14.2],[67.5,15.4],[82.4,15.4],[82.4,14.2]].map(([a,b])=>[a*s,b]),0,3,G2)}
 pt(rr(-50,50.4,143.2,149.3,.8),-.1,.3,B2,{b:.05});{const f=F(-.15);const led=(id,t,lu,tu)=>{const g=new T.Group;at(g,cy(.75,.35,'#b9c0c0'),[lu-tu,.3],0);at(g,k.text(t,{h:2*q,color:INK}),[0,0],.15);P(id,at(f,g,[tu,146.2],0),{zoom:5})};led('awb','AWB OFF',-37.6,-28.8);led('gain','GAIN',-12.4,-7);led('sext','S/EXT',13.2,7.6);led('eff','EFF',38,34)}
 for(const s of [-1,1]){P('tally1',at(F(0),ex(rr(-1.5,1.5,-6.6,6.6,1.45).map(p=>p),.7,W,0,.15),[s*108.8,103.8],-.32),{zoom:6});P('tally2',at(F(0),ex(rr(-1.5,1.5,-6.6,6.6,1.45),.7,W,0,.15),[s*108.8,52],-.32),{zoom:6});for(const y of [103.8,52])at(F(0),ex(rr(-2,2,-7.1,7.1,1.9),.2,B2,0,0),[s*108.8,y],-.05)}

 // ---- side columns: front layer with the notches, rear layer
 const slope=(u,y,z)=>-Math.max(0,Math.abs(u)-115.5)/14*1.9,edge=s=>[[115.2,146.6],[127.4,144.2,2.6],[129.4,142,1.6]].map(([u,y,r])=>[u*s,y,r??0]),base=s=>[[129.4,13.4,1.6],[127.4,11.6,2],[115.2,9.8]].map(([u,y,r])=>[u*s,y,r??0]);
 const V9=(s,cy0,r,cu,h0,h1)=>{const l=[[129.4,cy0+h1,1.6]];for(let i=0;i<=14;i++){const a=(118-(118+118)*i/14)*Math.PI/180;l.push([cu-Math.cos(a)*r*(1),cy0+Math.sin(a)*r])}l.push([129.4,cy0-h0,1.6]);return l.map(([a,b,c])=>[a*s,b,c??0])};
 const NL=[119.2,100.8,82.3,63.8,36.8],NR=[115,90,65];
 const colL=[...edge(-1),...NL.flatMap(y=>V9(-1,y,4.7,121.6,7.6,7.9)),...base(-1)],colR=[...edge(1),...NR.flatMap(y=>V9(1,y,4,122.4,10,10)),[129.4,53.6,.4],[125.6,53.6,.6],[125.6,22.6,.6],[129.4,22.6,.4],...base(1)];
 for(const [s,l] of [[-1,colL],[1,colR]]){bend(pt(l,3.4,17,C1,{b:.5}),(u,y,z)=>z>6?slope(u):0);pt(s<0?[...edge(s),...base(s)]:[...edge(s),[129.4,53.6],[125.6,53.6],[125.6,22.6],[129.4,22.6],...base(s)],16.6,22.2,C1);const mid=[140,130,118,104,91,78,65,52,38,26,16],bk=l=>bend(pt(l,22.6,47,G1),(u,y,z)=>z<12?Math.max(0,Math.abs(u)-115.5)/14*(1.6+((y-78)/68)**2*3.4):0);
  bk([...edge(s),[129.4*s,140],[115.2*s,140]]);bk([[115.2*s,16],[129.4*s,16],...base(s)]);for(let i=1;i<mid.length;i++)bk([[115.2*s,mid[i-1]],[129.4*s,mid[i-1]],[129.4*s,mid[i]],[115.2*s,mid[i]]]);// in bands, because the back is curved
  pt([...edge(s),...base(s)].map(([u,y,r])=>[u-s*.5,y<70?y+.4:y-.4,r]),22,22.8,B2)}
 // sloping faces that carry the texts
 const cf=s=>{const f=k.face(k.scene,'front',(4.35-OX)*q,(0-OY)*q,s*122.4*q),i=k.group(f,0,0,0);i.rotation.y=s*.135;i.userData.mp=p=>[p[0]-s*122.4,p[1]];return i},cl=cf(-1),cr=cf(1),dot=(f,u,y,c='#9aa2a3')=>at(f,cy(.75,.35,c),[u,y],.15);
 for(const [id,t,y] of [['mono','MON',119.2],['mrk','MRK',100.8],['f1','F1',82.3],['f2','F2',63.8]]){dot(cl,-121.6,y+9.6);tx(cl,t,[-121,y+6.7],2,.2,{color:INK});const g=new T.Group;g.add(cy(4.1,8.6,RB,{top:3.9*q}));{const d=new T.Mesh(new T.SphereGeometry(3.9*q,28,10,0,Math.PI*2,0,Math.PI/2),RB);d.rotation.x=Math.PI/2;d.scale.y=.38;at(g,d,[0,0],8.6)}P(id,at(F(16.6),g,[-121.4,y],0),{press:.8,zoom:5})}
 {const g=new T.Group;g.add(cy(4.1,8.6,RB,{top:3.9*q}));const d=new T.Mesh(new T.SphereGeometry(3.9*q,28,10,0,Math.PI*2,0,Math.PI/2),RB);d.rotation.x=Math.PI/2;d.scale.y=.38;at(g,d,[0,0],8.6);P('power',at(F(16.6),g,[-121.4,36.8],0),{press:.8,zoom:5});
  dot(cl,-123.4,44.4,'#5fae5a');dot(cl,-118.2,44.4,'#c99536');tx(cl,'POWER',[-122.2,27.6],2,.2,{color:INK});const i=new T.Group,c=new T.Mesh(new T.TorusGeometry(1.35*q,.17*q,8,30),k.mat(INK));i.add(c);k.put(i,bx(.32,1.5,.1,INK),0,0,0);at(cl,i,[-121.4,31.2],.3)}
 for(const [id,t,y,ty,ly] of [['peak','PEAK',115,125.4,126.6],['cont','CONT',90,100.4,101.6],['bright','BRIGHT',65,75.4,76.6]]){dot(cr,118.6,ly);tx(cr,t,[124.4-(t.length>5?.4:0),ty],2,.2,{color:INK});
  const g=new T.Group;g.add(cy(5.7,5.8,RB));{const l=[];for(let i=0;i<30;i++){const a=i/15*Math.PI;l.push({p:[Math.cos(a)*5.7*q,Math.sin(a)*5.7*q,2.9*q],r:[0,0,a]})}g.add(K.inst(new T.BoxGeometry(.5*q,.55*q,5.7*q),RB,l))}at(g,cy(3,2.4,'#0d0f10'),[0,0],5.8);at(g,ring(3.05,2.5,.4,SM),[0,0],8);P(id,at(F(15.2),g,[123.7,y],0),{turn:1,zoom:5,at:V(3.5,y,123)})}
 tx(cr,'VFL912HD',[122.4,138.2],2,.2,{color:INK});tx(cr,'MENU',[121.2,38.4],2,.2,{color:INK});tx(cr,'HD',[122.6,16.8],4.2,.2,{color:'#aecbdc',w:700});
 // MENU switch in its hollow at the side
 {box(5,21.4,23,53.4,124.6,125.65,B2);const f=L(125.6),o=new T.Group;add(o);const h=k.face(o,'left',(13-OX)*q,(38-OY)*q,125.6*q);h.add(ring(4.7,3.6,.8,RB));at(h,cy(3.5,.5,'#1a1d1f'),[0,0],0);at(h,rb(4.2,4.2,2.6,.6,'#1b1e20'),[0,0],.5);at(h,rb(2.2,2.2,.6,.4,'#0c0e0f'),[0,0],3);P('menu',o,{press:.8,zoom:5,n:[-.5,.1,.9]});
  // the wall around the hollow, open to the front
  const a=[...Array(15)].map((_,i)=>{const t=(80-160*i/14)*Math.PI/180;return [12.2+Math.cos(t)*8.6,38.2+Math.sin(t)*9.7]});poly(L(125.6),[[22.1,53.6],[4.9,53.6],[4.9,51.4],[8,48.6],...a,[8,27.8],[4.9,25],[4.9,22.6],[22.1,22.6]],3.75,C1,0,0)}
 // screw holes for the mounts on both sides
 for(const s of [-1,1])for(const y of [106.3,49.4]){const f=s>0?L(129.5):R(129.5),l=[[23.2,-3.1,0],[23.2,3.1,0],[37.4,3.1,3],[37.4,-3.1,3]].map(([a,b,r])=>[a,y+b,r]);const g=new T.Group;add(g);const h=k.face(g,s>0?'left':'right',0,0,s*129.42*q),mp=p=>s>0?[p[0]-OX,p[1]-OY]:[OX-p[0],p[1]-OY];h.userData.mp=mp;poly(h,l,.12,B2,0,0);at(h,ring(1.9,1.2,.3,MT),[34,y],.1);P('mounthole',g,{zoom:6})}

 // ---- rear housing in three parts: left (connectors), center, right
 const rear=(l,hs=[],x0=28)=>{const o=pt(l,x0,50.4,G1,{hs});return bend(o,(u,y,z)=>z<14?Math.max(0,Math.abs(u)-32)/83.5*3.4+Math.max(0,y-TB)/20.6*4:0)},vents=s=>[[138,143.6],[130,135.6]].map(([a,b])=>ccw(rr(s*103.4,s*42.4,a,b,1.6)));
 const TB=126.2;for(const s of [1,-1]){rear(s>0?[[115.4,14],[115.4,TB],[80.8,TB],[80.8,14]]:[[-115.4,14],[-115.4,TB],[-31.4,TB],[-31.4,33],[-64,33],[-64,14]]);rear([[s*115.4,TB],[s*115.4,146.8],[s*31.4,146.8],[s*31.4,TB]],vents(s))}
 for(const s of [-1,1])box(36,37,128,146,s>0?41:-104,s>0?104:-41,B2);
 box(28,47,14,103.6,-31.6,31.6,G2);
 // lower ledge with its slots
 {const Z=u=>1.2;pt([[-115.4,1,5],[-115.4,14.2],[115.4,14.2],[115.4,1,5]],27.8,46.4,G1,{b:.7,hs:[ccw(rr(43.6,104,5,10,1)),ccw(rr(-30.4,30.4,5,10,1)),ccw(rr(-104,-43.6,5,10,1))]});box(38,39,4,11,-105,105,B2);
  for(const s of [-1,1]){const f=Rr(46.4),g=new T.Group;at(f,cy(5.4,1,G1),[s*37.8,11],0);at(f,screw(3,SM),[s*37.8,11],1)}
  for(const s of [-1,1]){poly(Rr(28),[[s*75.4,155],[s*75.4,148.6,3.6],[s*84.6,148.6,3.6],[s*84.6,155]],.12,B2,0,0);at(Rr(28),screw(3.1,SM,0),[s*80,151.8],-1.2);at(Rr(28),ex([[0,-.9],[0,.9],[2.6,0]].map(([a,b])=>[a*-s,b]).sort(()=>0),.2,k.mat(INK),0,0),[s*85,152.2],0)}}
 // tally light at the back
 {const g=new T.Group;add(g);const b=(...a)=>{const o=box(...a);g.add(o);return o};b(27.9,53.4,110,154,-30.8,30.8,W,2.2);b(28,42,103.6,111,-31,31,G2);
  const u=[[-31,103.6,.8],[-31,133.6,.8],[-24,133.6,.6],[-24,110],[24,110],[24,133.6,.6],[31,133.6,.8],[31,103.6,.8]];gp(g,pt(u,42,54.4,G2,{b:.4}));for(const s of [-1,1])at(Rr(54.4),screw(2,SM),[s*27.8,128.6],-.3);b(51,53.6,151,154.2,-8,8,B2);P('fronttally',g,{zoom:7})}
 // cooling fins with the name
 {const gr=[-24.5,-17.6,-10.7,-3.8,3.8,10.9,18,25.1],f=Rr(47);let a=-31;for(const g of [...gr,32.1]){const b=g-1.1;box(47,50.6,33.4,102.8,Math.min(-a,-b),Math.max(-a,-b),G1);a=g+1.1}at(f,bx(62.4,1.2,3.8,G1),[0,32.8],1.9);
  for(const s of [-1,1])for(const y of [73,39.4])at(Rr(50.6),cy(1.3,.5,'#9aa2a3'),[s*28,y],0);at(Rr(50.6),rb(57,12.4,1.4,1.4,B2),[0,89],0);tx(Rr(50.6),'Ikegami',[0,89.4],10.8,1.6,{color:'#f2f4f3',w:700})}

 // ---- connector side (left as seen from the back; there u is mirrored)
 const Z=(x)=>{const f=k.face(k.scene,'rear',(x-OX)*q,0,0);f.userData.mp=p=>[p[0],p[1]-OY];return f};// p[0] = to the right as seen from the back
 const pn=(l,x0,x1,m,o={})=>pt(l.map(([a,b,r])=>[-a,b,r??0]),x0,x1,m,o);
 const yaw=(c,x)=>{const f=k.face(k.scene,'rear',(x-OX)*q,-OY*q,-c*q),i=k.group(f,0,0,0);i.rotation.y=-.0407;i.userData.mp=p=>[p[0]-c,p[1]];return i},yf=yaw(-98,47.75);
 poly(yf,rr(-114.8,-81.6,47.6,90.4,1.4),.7,G2,1.4,.15);poly(yf,rr(-114.8,-81.6,14.6,46.6,1.4),.7,G2,1.4,.15);
 at(yf,screw(2.5,SM),[-91.4,59.4],.5);at(yf,cy(1.4,.5,B2),[-84.4,58.6],.6);
 tx(yf,'HD/SD',[-108.2,88],1.9,.8,{color:INK});tx(yf,'SDI',[-109.8,84.6],1.9,.8,{color:INK});tx(yf,'DC IN',[-109.6,16.8],1.9,.8,{color:INK});tx(yf,'12V',[-85,16.8],1.9,.8,{color:INK});
 {const u=new T.Group,m=k.mat(INK);for(const [w,h,x,y] of [[12,.35,0,0],[.35,2.6,-1.2,1.1],[.35,2.4,1.4,-1.1]])k.put(u,bx(w,h,.1,m),x*q,y*q,0);k.put(u,cy(.8,.1,m),-6*q,0,0);k.put(u,cy(.6,.1,m),-1.2*q,2.4*q,0);k.put(u,bx(1.1,1.1,.1,m),1.4*q,-2.4*q,0);k.put(u,ex([[0,-.7],[0,.7],[1.5,0]],.1,m,0,0),6*q,0,0);at(yf,u,[-102.6,63],.8)}
 if(OPEN){
  {const g=new T.Group;g.add(ring(9.8,8.6,1.6,B2));g.add(ring(7.6,5.6,4.6,S));for(const s of [-1,1])at(g,cy(1.2,4,S),[s*7.6,0],0);g.add(cy(5.6,1,'#dfe3e1'));g.add(ring(4.6,2.2,3.4,k.mat('#d9ddd8')));at(g,cy(.8,3,'#d9b45a'),[0,0],.6);P('sdi',at(yf,g,[-97,77.4],.5),{zoom:6})}
  {const g=new T.Group;g.add(rb(16.4,11,1,1,B2));at(g,ex(rr(-7,7,-3.6,3.6,.5),1.6,S,0,.2),[0,0],.4);at(g,rb(12.4,5.6,.2,.3,'#050606'),[0,0],2);at(g,bx(11,2.2,.5,'#e7e9e6'),[0,1],2);P('usb',at(yf,g,[-105.4,53.6],.5),{zoom:6})}
  {const g=new T.Group;g.add(ring(12,10,1.6,S));g.add(ring(10.2,8.8,2.6,MT));g.add(cy(8.9,.8,'#0b0c0d'));for(const [x,y] of [[-5,2],[5,2.6],[-3.4,-1.8],[3.4,-1.6],[0,-4]])at(g,cy(.8,3.4,'#d9b45a'),[x,y],.6);at(g,bx(3.4,2.6,2.6,MT),[0,11.6],0);P('dcin',at(yf,g,[-96.8,30],.5),{zoom:6})}}
 else{const cap=(id,w,c)=>{const g=new T.Group;w(g);P(id,at(yf,g,c,.6),{zoom:6})};
  cap('sdi',g=>{g.add(cy(10,5,RC,{top:9.4*q}));at(g,rb(7,4.6,1.6,1,RC),[7,-7],2)},[-97,78]);cap('usb',g=>{g.add(rb(17.6,11.4,3.6,1,RC));at(g,rb(6,3.6,2,.8,RC),[11,-.2],.6)},[-105.6,53.8]);cap('dcin',g=>{g.add(cy(14.2,5,RC,{top:13.6*q}));at(g,cy(2.4,.6,G2),[-11,0],4.6)},[-97,31]);
  for(const l of [[[52,71,-90],[52.6,66,-86],[52,58,-85.6],[51,50,-85.4],[51.4,44,-88]],[[51,53.6,-97],[51,53.6,-90],[51,50,-86.4]]])add(K.pipe(l.map(([x,y,u])=>[x,y,-u]),.9,RC));at(yf,screw(1.5,SM),[-84.6,59],1.6)}
 // plate above the cable connector
 pn(rr(-80.6,-31.8,99.6,126.4,.8),34,51,G2,{b:.4});at(Rr(51),screw(3.1,SM),[39.5,120],-.4);at(Rr(51),ex([[0,-.9],[-2.6,0],[0,.9]],.2,k.mat(INK),0,0),[44.6,120],0);
 // bay for the cable
 box(30,34,14,99.6,31.6,80.8,B2);box(30,47,55.6,99.6,80.2,80.9,G2);
 if(OPEN){
  pn([[-80.4,14.4],[-80.4,55.4],[-31.6,55.4],[-31.6,14.4]],34,41,C1,{b:.3});pn([[-80.4,25.4],[-80.4,55.4],[-53.4,55.4],[-53.4,25.4,1.5]],41,43.4,G2,{b:.3});box(28,38,14.4,33,-63.6,31.6,C1);box(28,41,14.4,31.6,-31.6,31.6,C1);
  {const g=new T.Group;g.add(rb(16,17.6,.8,1,B2));g.add(ring(7.2,5.8,3.4,MT));g.add(cy(5.8,1.2,'#0b0c0d'));P('remote',at(Z(43.4),g,[-67.4,44],0),{zoom:6});tx(Z(43.4),'REMOTE',[-67.4,29.4],2.1,.2,{color:INK})}
  {const g=new T.Group;add(g);const a=pn([[-74,99],[-39.6,99],[-39.6,84.4],[-43,80],[-43,67.6],[-70.4,67.6],[-70.4,80],[-74,84.4]],35,47,k.mat('#17191b',{roughness:.9}),{b:.6});gp(g,a);for(const x of [-64.7,-48.6]){const c=at(Z(47),screw(1.7,'#8c9294',0),[x,77.2],-.7);}
   for(const s of [-1,1])g.add(put(bx(8,7,2.4,MT),42,77,-(-56.7+s*14.6)*1));
   const w=add(K.pipe([[41,68,56.2],[42,60,56.2],[43,50,56.2],[43.4,38,56.2],[43.6,29,54],[43.8,23.4,46],[44,22,34],[44,22,0],[44,22,-30],[44,22.6,-50],[47,23.4,-62],[54,24,-74],[60,25,-90]],3,RB,120));g.add(w);P('vfcable',g,{zoom:8,at:V(47,85,56.7)})}
  {const g=new T.Group;add(g);gp(g,pn(rr(-72,-41,57.4,65.4,3.8),34,46.4,G2,{b:.5}));P('holder',g,{zoom:6});for(const x of [-67.4,-45.6])at(Z(46.4),screw(2.6,'#8c9294',0),[x,61.4],-.7)}
  for(const x of [-22.2,2.8,27.8]){const g=new T.Group;add(g);const h=k.face(g,'rear',(41-OX)*q,-OY*q,0);h.userData.mp=p=>p;for(const y of [27.2,17.6])at(h,rb(13.6,2.6,7.4,.6,'#1a1d1e'),[x,y],0);at(h,rb(13.6,12.6,1.2,.6,'#1a1d1e'),[x,22.4],0);P('clamp',g,{zoom:6})}
 }else{
  const g=new T.Group;add(g);gp(g,pn([[-80.4,14.6,.6],[-80.4,99,.6],[-32.2,99,.6],[-32.2,31.4],[33.6,31.4],[33.6,14.6]],46.4,50.6,C1,{b:.5}));
  {const p=pn(rr(-77,-46,23.2,54.6,6),50,54.6,RB,{b:1.6});gp(g,p)}
  for(const x of [-70.6,-42.2]){const c=new T.Group;c.add(rb(14.4,13,1.4,.6,C1));for(const y of [-5.4,-2.2,1,4.6])at(c,bx(14,.7,.4,B2),[0,y],1.4);at(c,rb(14.4,2.6,7,.8,C1),[0,5.2],0);at(c,rb(14.4,2.6,7,.8,C1),[0,-5.2],0);at(Z(50.6),c,[x,74],0);P('covclip',c,{zoom:6})}
  P('cover',g,{zoom:9});
  add(K.pipe([[45,23,-36],[46,23.4,-50],[48,24,-60],[54,24.6,-74],[60,25,-90]],3,RB,40)).traverse(o=>o.isMesh&&P('vfcable',o,{zoom:8}))}
 // clamp where the cable leaves the housing
 box(28,36,14.4,33,-64,-32,B2);{const g=new T.Group;add(g);gp(g,pn([[33.8,15.4],[33.8,31.4],[33.6,38,3],[36,41.6,3],[40,41.6,3],[42.4,38,3],[42.4,15.4]],45,52,G1,{b:.4}));at(Z(52),screw(2.5,SM),[38,36.2],-.4);P('exit',g,{zoom:6})}

 // ---- below: feet, opening for the hood screw, drain holes
 for(const s of [-1,1]){const f=k.face(k.scene,'bottom',(0-OX)*q,(-4-OY)*q,0),l=[[12,-9.6,2],[43,-9.6,1.4],[43,-3.6],[24.6,-3.6],[24.6,3.6],[43,3.6],[43,9.6,1.4],[12,9.6,2]].map(([a,b,r])=>[a,b+s*80,r??0]);const sp=sh(ccw(l.map(p=>[p[0],-p[1]*-1,p[2]])),0),o=ex(sp,5,G2,0,.4);const h=new T.Group;h.add(o);h.rotation.x=0;const e=k.face(k.scene,'bottom',(0-OX)*q,(1-OY)*q,0);e.add(h);for(const x of [26.4,36])k.put(e,cy(1.1,.1,'#000'),x*q,s*86.4*q,5.02*q);at(Rr(43),screw(3.2,SM),[s*80,1],-14)}
 {const f=k.face(k.scene,'bottom',(0-OX)*q,(.5-OY)*q,0);for(const u of [-105.6,-100,-94.6,-5.4,0,5.4,94.6,100,105.6])k.put(f,cy(1.7,.1,'#000'),22.3*q,u*q,.02*q)}
 {const g=new T.Group;add(g);g.add(K.slab([[.6,4.8],[14,4.8],[14,-1.8,.5],[7.4,-1.8,.5]],-10,10,G2,0,.3));const h=new T.Group;put(h,3.8,1.6,0);h.rotation.set(0,-Math.PI/2,0);const i=new T.Group;h.add(i);i.rotation.x=.77;i.add(ring(2.2,1.5,.9,MT));i.add(cy(1.5,.5,'#000'));g.add(h);P('hoodhole',g,{zoom:6,n:[-.8,-.5,0]})}
};
