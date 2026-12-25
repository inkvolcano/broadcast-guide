/* Ikegami VFL701A viewfinder in millimetres, from the exterior drawings on PDF pages 49 (main unit) and 51 (studio hood and bracket XVF701D-018) of its manual; colors from the product photo. The VFE741D and VFL701D have the same drawing: options name, strip (color behind the name), lcd (screen size in mm), low (mm that the lower row of lights sits lower); model 'arm' takes its bracket from VF7_ARM.
   X is depth from the tip of the knobs (0) to the rear (87.5), Y is height above the bottom of the frame (0 to 140), across (u) runs from left to right as seen from the front (-117.5 to 117.5). */
window.VF7_BODY=(k,model,o={name:'VFL701A',lcd:[155.52,87.48]})=>{
 const T=k.T,q=1/38,OX=45,OY=70,K=BodyKit(k,q,OX,OY,k.scene),{add,v3,sh,hole,ex,slab,rod,L,R,F,Rr,Tp,lean,at,poly,tx,cy,bx,rb,ring,screw,hex,S}=K;
 const B=k.mat('#17191a',{roughness:.72,metalness:.08}),B1=k.mat('#1c1f21',{roughness:.66}),B2=k.mat('#0b0c0d',{roughness:.8}),BL=k.mat('#26333d',{roughness:.55}),DK=k.mat('#202427',{metalness:.3,roughness:.5}),RB=k.mat('#101213',{roughness:.85}),SV=k.mat('#7f8484',{metalness:.5,roughness:.45}),W='#c9cfcf',INK='#e9eceb';
 const V=(x,y,u)=>[(x-OX)*q,(y-OY)*q,u*q],put=(o,x,y,u)=>k.put(k.scene,o,...V(x,y,u)),P=(id,o,opt)=>k.part(id,o,opt);
 // plate seen from the front, its face at depth x and d thick to the rear
 const fr=(pts,x,d,m,r=1,b=.6,hs=[])=>{const f=F(x+d),l=pts.map(p=>[p[0],p[1]-OY,p[2]??r]),a=l.reduce((s,p,i)=>{const n=l[(i+1)%l.length];return s+p[0]*n[1]-n[0]*p[1]},0),s=sh(a<0?l.slice().reverse():l,r);for(const h of hs)hole(s,h.map(p=>[p[0],p[1]-OY,p[2]]),1);f.add(ex(s,d,m,r,b));return f};
 const box=(x0,x1,y0,y1,u0,u1,m,r=0)=>put(r?rb(x1-x0,y1-y0,u1-u0,r,m):bx(x1-x0,y1-y0,u1-u0,m),(x0+x1)/2,(y0+y1)/2,r?u0:(u0+u1)/2);
 const pl=(pts,u0,u1,m,r=2,b=.5)=>slab(pts,u0,u1,m,r,b);
 const rr=(u0,u1,y0,y1,r,n=7)=>{const o=[];[[u1-r,y0+r,-90],[u1-r,y1-r,0],[u0+r,y1-r,90],[u0+r,y0+r,180]].forEach(([a,b,s])=>{for(let i=0;i<=n;i++){const t=(s+90*i/n)*Math.PI/180;o.push([a+Math.cos(t)*r,b+Math.sin(t)*r])}});return o};
 const dd=l=>l.filter((p,i)=>{const n=l[(i+1)%l.length];return Math.hypot(p[0]-n[0],p[1]-n[1])>1e-3});
 const loft=(rs,m,cap=1)=>{const p=[],t=(...a)=>a.forEach(([x,[u,y]])=>p.push(...V(x,y,u))),n=rs[0][1].length;for(let j=0;j<rs.length-1;j++)for(let i=0;i<n;i++){const [x,a]=rs[j],[z,b]=rs[j+1],i2=(i+1)%n;t([x,a[i]],[z,b[i]],[z,b[i2]]);t([x,a[i]],[z,b[i2]],[x,a[i2]])}
  if(cap){const [x,a]=rs[rs.length-1];for(let i=1;i<n-1;i++)t([x,a[0]],[x,a[i]],[x,a[i+1]])}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();const o=add(k.mesh(g,m));o.material=m.clone();o.material.side=T.DoubleSide;return o};
 const lean2=(x,y,a)=>{const f=k.face(k.scene,'front',(x-OX)*q,(y-OY)*q,0),i=k.group(f,0,0,0);i.rotation.x=a;i.userData.mp=p=>p;return i};
 const stad=(w,h,d,m)=>ex(rr(-w/2,w/2,-h/2,h/2,h/2-.05,8),d,m,0,.2);
 const flute=(r,h,m,n,g=new T.Group)=>{g.add(cy(r*.95,h,m,{top:r*.92*q}));const l=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;l.push({p:[Math.cos(a)*r*.955*q,Math.sin(a)*r*.955*q,h*.48*q],r:[0,0,a]})}g.add(K.inst(new T.BoxGeometry(r*.09*q,r*.17*q,h*.94*q),k.mat(m),l));return g};

 // ---- frame
 const out=[[-117.5,3,9],[-117.5,138,8],[-92,140.5,1],[92,140.5,1],[117.5,138,8],[117.5,3,9],[92,.5,1],[-92,.5,1]];
 fr(out,41.8,7.2,B,2,1);fr(out,42,-.0001+.5,B2,2,0);fr(out,19,22.6,B,2,1);
 // columns with the switches and the knobs
 for(const [s,x] of [[-1,12.3],[1,11]])pl([[21,11],[21,130.8],[x+1.5,128.5,1],[x,127,1],[x,14.5,1],[x+1.5,13.5,1]],s<0?-117.2:92.4,s<0?-92.4:117.2,B1,1,.9);
 // rim around the screen, light strips above and below lean back to the screen
 fr([[-89.3,6.7],[-89.3,136.7],[89.3,136.7],[89.3,6.7]],14,5.2,B1,3.5,.6,[[[-85.3,11.5,.5],[85.3,11.5,.5],[85.3,130,.5],[-85.3,130,.5]]]);
 loft([[14.2,rr(-85.6,85.6,11.2,130.2,.6)],[19.4,rr(-83,83,23.5,117.6,.6)]],B1,0);
 {const g=new T.Group;put(g,19.4,70.55,0);g.rotation.y=-Math.PI/2;g.add(bx(165.6,94,.2,'#040505'));const s=k.screen(o.lcd[0]*q,o.lcd[1]*q,1280,(x,w,h,st)=>VF_DRAW(x,w,h,st.m));s.position.z=.25*q;g.add(s);P('lcd',g,{zoom:13})}
 for(const u of [-81.2,81.2])for(const y of [25.2,115.7])at(F(19.2),screw(1.3,'#8c9294',0),[u,y],0);
 for(const top of [1,0]){const y0=top?130:11.4,y1=top?117.6:23.5,a=Math.atan2(5.2,Math.abs(y1-y0))*(top?1:-1),f=lean2(16.8,(y0+y1)/2,a),yc=(top?123.6:17.4)-(y0+y1)/2;
  at(f,stad(152,7.4,.5,BL),[0,yc],.2);
  const w=(id,u,wd,t)=>{const g=new T.Group;g.add(wd<5?cy(1.95,.5,W):stad(wd,3.4,.5,W));if(t)at(g,k.text(t,{h:1.7*q,w:700,color:'#111'}),[0,0],.55);P(id,at(f,g,[u,yc-(top?0:o.low||0)],.6),{zoom:5})};
  if(top){w('ext',-56.5,14);w('eff',56.5,14)}else{w('status',-72.3,4);at(f,k.text('STATUS',{h:1.15*q,color:INK}),[-67,yc-(o.low||0)],.75);w('ex',-56.5,14,'!');w('gain',56.5,14,'GAIN')}
  w('ytally',-39,4);w('ytally',39,4);w('rgtally',-21.8,13.8);w('rgtally',0,20);w('rgtally',21.8,13.8);
  const c=new T.Group;c.add(ex([[-.9,top?.8:-.8],[.9,top?.8:-.8],[0,top?-.9:.9]].sort(()=>0),.1,k.mat(INK),0,0));P('cmark',at(f,c,[0,yc+(top?-3:3)],.7),{zoom:4})}

 // ---- left column: F1 to F4 and POWER
 {const x=12.3,f=F(x),pk=(y,h)=>{const r=h/2;return dd(rr(-116,-95.4,y-r,y+r,r-.05,10).map(([a,b])=>a<-106?[-116.4,b<y?y-r:y+r]:[a,b]))},ys=[113.4,92.4,71.4,50.4];
  poly(f,[[-116.2,41],[-116.2,128.4],[-94,128.4],[-94,41]],.5,BL,.8,.1);at(f,bx(21.8,3.1,.2,o.strip||'#dfe2e1'),[-105.1,126.6],.45);tx(f,o.name,[-105.1,126.6],1.9,.58,{color:'#22282b'});
  ys.forEach((y,i)=>{poly(f,pk(y,14.8),.35,B1,0,.05,.5);poly(f,pk(y,12.6),.3,B2,0,.05,.65);tx(f,'F'+(i+1),[-103,y+10.5],2.2,.6);const g=new T.Group;g.add(ring(5,4.2,1.2,RB));g.add(cy(4.3,1.6,RB));g.add(ring(3.2,1.8,2.2,RB));g.add(cy(1.7,2,'#2a2e30'));P('f'+(i+1),at(f,g,[-103,y],.9),{press:1,zoom:5})});
  poly(f,[[-115.6,13.6],[-115.6,38],[-94,38],[-94,13.6]],.5,BL,.8,.1);
  const pw=(r,e)=>dd(rr(-103-r,-90,25-r,25+r,r-.05,10).map(([a,b])=>a>-100?[-93.6+e,b<25?25-r:25+r]:[a,b]));poly(f,pw(8.8,0),.35,B1,0,.05,.5);poly(f,pw(7.6,0),.3,B2,0,.05,.65);
  {const g=k.group(f,-103*q,(35.7-OY)*q,.62*q),c=new T.Mesh(new T.TorusGeometry(1.05*q,.17*q,8,30,Math.PI*1.55),k.mat(INK));c.rotation.z=Math.PI*.725;g.add(c);k.put(g,bx(.34,1.3,.1,INK),0,.75*q,0)}
  const g=new T.Group;g.add(cy(3.6,1.8,RB));g.add(cy(3.1,2,'#24282a'));P('power',at(f,g,[-103,25],.9),{press:1,zoom:6})}
 // ---- right column: knobs
 {const x=11,f=F(x);[['peak','PEAK',109.3],['cont','CONT',79.3],['bright','BRIGHT',49.3]].forEach(([id,t,y])=>{poly(f,[[93.6,y+11.7],[93.6,y+17.4],[115.6,y+17.4],[115.6,y+11.7]],.5,BL,.4,.1);tx(f,t,[104.8,y+14.5],2.1,.6);
   at(f,cy(10.6,.6,B2),[104.8,y],0);const g=new T.Group;g.add(ring(10.4,8.4,1.6,RB));at(g,flute(10,3.6,'#141617',26),[0,0],.4);at(g,cy(.7,.2,INK),[0,7.5],4);at(g,flute(5.3,7,'#17191a',15),[0,0],4);at(g,cy(3.1,.15,'#0d0f10'),[0,0],11);P(id,at(f,g,[104.8,y],0),{turn:1,press:1,zoom:6});
   const n=ex([[113.8,y-9.5],[117,y-10.5],[117,y+10.5],[113.8,y+9.5],[114.9,y]].map(([a,b])=>[a-117,b-y]),.35,k.mat('#24282a'),.4,.05);at(f,n,[117,y],.2)});
  poly(f,[[93.6,14],[93.6,37.4],[115.6,37.4],[115.6,14]],.4,B2,.4,.1);tx(f,'MENU',[104.4,36.1],2,.5);tx(f,'UNICAM XE',[104.6,16.2],2.2,.5);
  const g=new T.Group;g.add(cy(8.3,.6,B2));at(g,flute(7.9,2.4,'#141617',22),[0,0],.4);at(g,flute(5,7,'#17191a',18),[0,0],2.8);at(g,cy(3.2,.15,'#0d0f10'),[0,0],9.8);P('menu',at(f,g,[104.8,26.7],0),{turn:1,press:1,zoom:6})}

 // ---- bottom edge: feet, tray with the opening for the hood screw
 for(const s of [-1,1])box(19.5,48.5,-3,3,s<0?-92.3:77.3,s<0?-77.3:92.3,B1,.8);
 for(const s of [-1,1])box(18.6,49,-2.5,3,s<0?-77:20.5,s<0?-20.5:77,B);box(36,49,-2.5,3,-20.5,20.5,B);box(18.8,36,-.6,6,-20.5,20.5,B2);
 {const f=k.face(k.scene,'bottom',0,(-2.5-OY)*q,0);const b=(o,x,u,z=0)=>k.put(f,o,(x-OX)*q,u*q,z*q);const at2=(o,u,x,z)=>b(o,x,u,z);
  for(const s of [-1,1]){at2(screw(3.2,'#2b2f31'),s*54.5,35,0);for(const [u,w] of [[67.5,17],[39,22]])at2(rb(8,w,.3,3,'#0a0b0c'),s*u,26,0);for(const y of [26.5,36.5])at2(cy(1.2,.2,'#000'),s*87,y,.5)}
  const h=new T.Group;h.add(ring(1.8,1.2,1,S));h.add(cy(1.2,.2,'#000'));P('hoodhole',k.put(f,h,(20.4-OX)*q,0,-1.7*q),{zoom:6})}

 // ---- rear housing
 loft([[48.8,rr(-105.6,105.6,4,139,13)],[62,rr(-105.6,105.6,21,125.6,11)],[74,rr(-105.4,105.4,20,125.6,10)],[77.6,rr(-104.6,104.6,20.8,124.8,9.4)],[79.2,rr(-103,103,22.6,123.2,8)],[79.8,rr(-100,100,25.5,120.4,6)]],B);
 const rx=79.8,Z=Rr(rx);
 for(const s of [-1,1])for(const y of [7.6,133.5])at(Rr(49),screw(3.4,'#3a3f42'),[s*112.2,y],0);
 for(const s of [-1,1]){const v=lean(55.4,132.2,-Math.atan2(13.4,13.2));for(const u of [48.5,67,85.5]){at(v,rb(17,15.6,.3,.8,'#060707'),[s*u,0],0);for(const y of [-7,-2.2,2.6,7.2])at(v,bx(16.6,1.8,.9,B1),[s*u,y],.1)}
  const w=lean(55.4,12.4,Math.atan2(17,13.2));at(w,rb(54,14.6,.25,1,B2),[s*62.5,1],0)}
 {const w=lean(55.4,12.4,Math.atan2(17,13.2));for(const u of [-12.3,-4.2,4.2,12.3])for(const y of [-3.8,4.6])at(w,rb(3,6.8,.3,1.4,'#050606'),[u,y],0)}
 // lower ledge
 poly(Z,[[-93.6,19],[-93.6,30,3],[-71.5,39.6,3],[-40.5,39.6,2],[-38,34,1],[38,34,1],[40.5,39.6,2],[71.5,39.6,3],[93.6,30,3],[93.6,19]],1,B1,1,.4);box(64,80.8,18.3,24,-93.4,93.4,B1,1.2);
 {const f=k.face(k.scene,'bottom',0,(18.3-OY)*q,0);for(const s of [-1,1])k.put(f,screw(3,'#2b2f31'),(70-OX)*q,s*69.5*q,0);for(const u of [-12.3,-4.2,4.2,12.3])k.put(f,rb(12,3,.2,1.2,'#050606'),(69.5-OX)*q,u*q,0)}
 // block in the middle with the cover on top, cooling fins, name plate
 box(48,82,87,138.7,-30.5,30.5,B,1.6);poly(Z,[[-33,84.5,8],[-33,124,3],[33,124,3],[33,84.5,8]],2.4,B,3,1);
 {const g=new T.Group;add(g);const f=k.face(g,'rear',(81.6-OX)*q,0,0);f.userData.mp=p=>[-p[0],p[1]-OY];poly(f,[[-27.4,91.2,5],[-27.4,143.4,4],[27.4,143.4,4],[27.4,91.2,5]],6,SV,4,1.2);poly(f,[[-21.4,97.4],[-21.4,137.5],[21.4,137.5],[21.4,97.4]],.3,k.mat('#6b7070',{metalness:.4,roughness:.55}),1.5,.1,5.9);for(const s of [-1,1])at(f,rb(3.6,10,.9,.4,'#4a4f51'),[s*22.6,117.4],6);
  const c=ex([[73.6-81.6,138.8],[76.4-81.6,143.4],[82.4-81.6,143.4],[82.4-81.6,138.8]].map(p=>[p[0],p[1]-OY]),54.4,SV,.8,.4);c.position.set((81.6-OX)*q,0,-27.2*q);g.add(c);P('cover',g,{zoom:10,n:[1,.3,0]})}
 for(let u=-29;u<=29;u+=5.8)at(Z,bx(2.3,50,1.3,B1),[u,59.5],.6);poly(Z,[[-31,34],[-31,85],[31,85],[31,34]],.3,B2,.5,.1);
 poly(Z,[[-37.2,52.4],[-37.2,71],[-30,71],[-29,67],[29,67],[30,71],[37.2,71],[37.2,52.4]],2.4,B1,1,.5);tx(Z,'IKEGAMI',[0,59.6],8,2.5);
 for(const u of [-28.4,28.4])for(const y of [43.4,77.4])at(Z,screw(2.8,'#3a3f42'),[u,y],1.2);
 // connector cover
 {const g=new T.Group;add(g);const f=k.face(g,'rear',(rx-OX)*q,0,0);f.userData.mp=p=>[-p[0],p[1]-OY];poly(f,[[-98.4,42],[-98.4,50,1],[-104.6,50,.5],[-104.6,98,.5],[-98.4,98,1],[-98.4,114.4],[-41,114.4],[-41,42]].map(p=>[p[0],p[1],p[2]??5]),1,DK,5,.4);for(const u of [-93,-50.5])for(const y of [46.2,110.2])at(f,hex(2.4),[u,y],.9);at(f,rb(4,14.6,.8,.5,B2),[-101.6,78],.9);P('concov',g,{zoom:11,n:[1,0,0]})}
 // sockets with their rubber caps on one strap
 {const g=new T.Group;add(g);const f=k.face(g,'rear',(rx-OX)*q,0,0);f.userData.mp=p=>[-p[0],p[1]-OY];const st=(pts)=>poly(f,pts,1.6,RB,3,.4,.4);
  st([[78,104.6,.5],[76,100.6,.5],[59,92.6,4],[58.4,82,3],[53.4,82,.5],[53.4,93.4,5]]);st([[53.4,82.5,.2],[58.4,82.5,.2],[58.4,80.4,2],[69.5,80.4,.4],[69.5,75.4,.4],[58.4,75.4,2],[58.4,59,4],[61,53.4,2],[69.5,53.4,.4],[69.5,48.4,.4],[58.5,48.4,3],[53.4,60,4]]);
  at(f,screw(1.2,'#5a6063',0),[56,82.4],2);for(const [a,y,t] of [[70,100,-.42],[65.5,78,0],[65.5,50.8,0]])for(const e of [-1.6,0,1.6]){const b=bx(.5,5.2,.6,B2);b.rotation.z=t;at(f,b,[a+e,y+(t?e*-.4:0)],1.8)}
  const c=(id,u,y,r,h,ex0)=>{const o=new T.Group;o.add(cy(r,h,RB,{top:(r-.8)*q}));o.add(ring(r+.5,r-.4,.8,B2));ex0?.(o);P(id,at(f,o,[u,y],0),{zoom:6,az:1.57})};
  c('sdi',82.7,105.7,9.6,2.6,o=>{const t=rb(6.4,9.4,2.8,1,RB);t.rotation.z=.62*-1*-1;const h=k.group(o,-9.6*q*-1*-1,9.6*q,0);t.rotation.z=-.75*-1;h.position.x=9.6*q;t.rotation.z=-.72;h.add(t);for(const e of [-2.4,-.8,.8,2.4]){const b=bx(.5,8.6,.4,B2);b.rotation.z=-.72;b.position.set(e*Math.cos(.72)*q,-e*Math.sin(.72)*q,2.9*q);h.add(b)}});
  const u=new T.Group;u.add(rb(8.8,17,2.2,.8,RB));at(u,rb(6,6.4,2.2,2.6,RB),[-6.4,0],0);P('usb',at(f,u,[73.9,77.9],0),{zoom:6,az:1.57});
  c('dcin',82.7,50.8,13.8,1.6,o=>{at(o,rb(5,4.8,.5,2,B2),[-11.2,0],1.6);for(const [a,b] of [[10.4,10.2],[-10.4,-10.2]])at(o,rb(5.4,5.4,1.8,2,RB),[a,b],0)});
  tx(f,'SDI',[93.4,114.8],2.6,.1);tx(f,'DC IN 12V',[87,67.2],2.6,.1);
  const us=k.group(f,-73.6*q,(90.8-OY)*q,.1*q),ln=(x,y,w,h,r=0)=>{const b=bx(w,h,.08,INK);b.rotation.z=r;k.put(us,b,x*q,y*q,0)};ln(0,0,9,.3);k.put(us,cy(.9,.08,INK),-4.6*q,0,0);k.put(us,ex([[4.4,-.7],[5.8,0],[4.4,.7]],.08,k.mat(INK),0,0),0,0,0);ln(-1.2,.8,2.2,.3,.8);ln(.8,1.6,2.4,.3);k.put(us,cy(.6,.08,INK),2*q,1.6*q,0);ln(1,-.8,2,.3,-.8);ln(2.2,-1.6,2,.3);ln(3.4,-1.6,1.1,1.1);
  const ar=(u,y,a)=>{const h=k.group(f,-u*q,(y-OY)*q,.1*q);h.rotation.z=a;k.put(h,bx(3,.4,.08,INK),0,0,0);k.put(h,ex([[.6,-1],[2,0],[.6,1]],.08,k.mat(INK),0,0),0,0,0)};ar(84.8,77.9,0);ar(66.5,112.4,Math.PI);ar(69,65,Math.PI*1.25);ar(97,37.2,Math.PI*.25);
 }
 // lugs with the screw holes for the bracket, both sides
 for(const s of [1,-1]){const f=s>0?L(105.6):R(105.6);for(const y of [104.2,40.4]){poly(f,[[49,y-3],[49,y+3],[69,y+3,3],[69,y-3,3]],.9,B1,.2,.2);const g=new T.Group;g.add(ring(1.7,1.1,.3,S));g.add(cy(1.1,.1,'#000'));P('bhole',at(f,g,[66,y],.9),{zoom:6})}}
 if(model!='set'&&model!='arm')return;

 // ---- studio hood
 {const H=k.mat('#16181a',{roughness:.7}),HF=k.mat('#1b1e20',{roughness:.7}),n0=k.scene.children.length,G=new T.Group;
  for(const s of [-1,1]){const a=s<0?-91.8:89.8,b=s<0?-89.8:91.8;pl([[-71.6,75.2],[-71.6,120.6],[-22.4,120.6],[-12,134],[-12,139.4],[18.4,139.4],[18.4,2.6],[-1.6,2.6],[-69.4,70.4,3]].map(p=>[...p.slice(0,2),p[2]??1]),a,b,H,1,.3);pl([[-71.6,121.6],[-71.6,141.6],[-9,141.6],[-12.2,134],[-22.6,121.6]],a,b,HF,1.2,.3);
   const f=s>0?L(91.8):R(91.8);for(const y of [120,19.6])at(f,screw(1.5,'#8c9294',0),[6.7,y],0)}
  box(-9,18.4,139.8,141.6,-91.8,91.8,H);box(-71.6,-10,139.8,141.6,-91.8,91.8,HF);
  for(const s of [-1,1]){at(Tp(141.6),screw(1.7,'#8c9294',0),[4.8,s*80],0);at(Tp(141.6),rb(8,3.4,0+.8,.4,HF),[-7,s*88],0)}
  box(-1.4,18.4,2.6,4.4,-89.8,89.8,H);{const c=bx(19.5,1.6,179.6,H);c.rotation.z=-Math.PI/4;put(c,-8.4,10.6,0)}
  k.scene.children.slice(n0).forEach(o=>G.add(o));add(G);P('hood',G,{zoom:15,n:[-.6,.8,0]});
  for(const s of [-1,1]){const o=new T.Group;add(o);const f=k.face(o,s>0?'left':'right',(-7-OX)*q,(139.4-OY)*q,s*91.8*q);f.add(cy(5,2,B2));const b=bx(8,1.2,.4,'#3a3f42');b.rotation.z=-.6*s;at(f,b,[0,0],2);P('flapscr',o,{zoom:6})}
  const o=new T.Group;add(o);o.add(rod(v3(14,3,0),v3(14,-4.4,0),4,RB));o.add(rod(v3(14,4,0),v3(14,9,0),1.6,S));P('hoodscr',o,{zoom:7,n:[-.8,-.5,0]})}

 if(model=='arm')return VF7_ARM(k,{...K,q,OX,OY,V,put,P,box,pl,flute,B,B1,B2,RB,S});

 // ---- bracket XVF701D-018
 {const A=k.mat('#131516',{roughness:.6,metalness:.25}),A2=k.mat('#1a1d1f',{roughness:.5,metalness:.3}),n0=k.scene.children.length;
  const arc=(x,y,r,a,b,n=14)=>[...Array(n+1)].map((_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+Math.cos(t)*r,y+Math.sin(t)*r,0]});
  const plA=[...arc(-47,-11,7.3,130,290,8),[-12,-3.6,3],[78.4,-3.6,2],[78.4,112.3,2],[60.4,112.3,5],[60.4,99.6,2],[15.4,99.6,8],[15.4,28,6],[8,18.4,6],[-11,18.4,6]];
  const plB=[...arc(30.5,77,22.4,100,205,16),[17,58,3],[28.8,53,6],[28.8,16,3],[24,14.4,0],...arc(24,2.2,11.4,90,262,12),[44,-9.2,3],[78.4,-9.2,3],[78.4,99.6,21]];
  const plU=[...arc(24,2.2,11.4,95,262,12),[31.8,-10.4,6],[31.8,-21.4,.1],[78.4,-21.4,.1],[78.4,35.8,10],[31.6,35.8,10],[30.6,15.4,3]];
  for(const s of [-1,1]){const S1=(p,a,b,m)=>s>0?pl(p,a,b,m,0,.4):pl(p,-b,-a,m,0,.4),X=(x,y,a,b,r,m,r2)=>add(rod(v3(x,y,s*a),v3(x,y,s*b),r,m,r2,48));
   S1(plA,119.4,122.6,A);S1(plB,s>0?129.6:124.8,s>0?132.8:128,A);S1(plU,s>0?135:130,s>0?138.4:133.4,A);
   X(30.5,77,122.6,s>0?129.6:124.8,20.8,A2);X(24,2.2,122.6,s>0?140.6:135.4,8,A2);X(24,2.2,s>0?138.4:133.4,s>0?141.4:136.4,10.4,A2,9.8);
   const f=s>0?L(122.6):R(122.6);for(const y of [104.4,40.6]){at(f,ring(5,3.4,1.4,A2),[66.5,y],0);const t=new T.Group;t.add(cy(3.6,1.8,S));at(t,screw(2.6,'#8c9294',0),[0,0],.6);P('setscr',at(f,t,[66.5,y],0),{zoom:6});add(rod(v3(66.5,y,s*105.6),v3(66.5,y,s*119.4),3,A2))}
   for(const [x,y] of [[-44.5,-9.2],[-48.8,-13.4]])at(f,screw(1.7,'#8c9294',0),[x,y],0);}
  add(rod(v3(30.5,77,132.8),v3(30.5,77,138.8),20.8,A2));at(L(138.8),ring(18,8.5,.6,A),[30.5,77],0);at(L(138.4),screw(2.4,'#8c9294',0),[46.4,10.6],0);
  at(R(122.6+5.4),cy(20.2,8,A2,{top:19.4*q}),[30.5,77],0);at(R(136),cy(4,1,A),[30.5,77],0);
  // base plate with its holes
  {const s=new T.Shape,pts=[[31.6,-119.6],[31.6,-95],[25.4,-46],[25.4,-43.4],[9.4,-43.4],[9.4,43.4],[25.4,43.4],[25.4,46],[31.6,95],[31.6,124.6],[78.4,124.6],[78.4,58],[84,45],[...'']].filter(p=>p.length);pts.push(...[...Array(25)].map((_,i)=>{const t=(68-136*i/24)*Math.PI/180;return [107.6+Math.cos(t)*34,Math.sin(t)*34]}),[84,-45],[78.4,-58],[78.4,-119.6]);
   const m=pts.map(([x,u])=>[(x-OX)*q,-u*q]);const cc=m.reduce((a,p,i)=>{const n=m[(i+1)%m.length];return a+p[0]*n[1]-n[0]*p[1]},0)<0?m.slice().reverse():m;cc.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();for(const [x,u] of [[41.4,63.4],[59.6,51],[59.6,75.6]])for(const g of [-1,1]){const h=new T.Path;h.absarc((x-OX)*q,g*u*q,5*q,0,Math.PI*2);s.holes.push(h)}
   const o=k.mesh(new T.ExtrudeGeometry(s,{depth:3.3*q,bevelEnabled:false,curveSegments:24}),A);o.rotation.x=-Math.PI/2;o.position.y=(-34.8-OY)*q;add(o);
   // the bends between the base plate and the uprights
   for(const [g,u] of [[1,124.6],[-1,119.6]]){const pr=[...arc(0,0,13.8,-90,0,10),...arc(0,0,10.4,0,-90,10)].map(([a,b])=>[a*q,b*q]);const z=new T.Shape;pr.forEach((p,i)=>i?z.lineTo(...p):z.moveTo(...p));z.closePath();const e=k.mesh(new T.ExtrudeGeometry(z,{depth:46.8*q,bevelEnabled:false}),A),h=new T.Group;h.add(e);
    e.rotation.y=g>0?-Math.PI/2:Math.PI/2;e.position.x=g>0?46.8*q:0;put(h,31.6,-21,g*u);add(h)}}
  // channel, rails and the front lip that goes to the camera
  for(const g of [-1,1])pl([[9.6,-52,0],[9.6,-35,0],[119.4,-35,0],[119.4,-50.4,10],[20,-50.4,0]],g<0?-43.4:40.6,g<0?-40.6:43.4,A,0,.3);box(9.6,119,-37.6,-35,-43,43,A);
  for(const g of [-1,1]){const u=g*37,f=[[-14.6,-61.4,2],[-14.6,-50.6,1],[106.4,-50.6,1],[106.4,-61.4,3]];pl(f,u-4.2,u+4.2,A2,1,.6);const h=g>0?L(u+4.2):R(-(u-4.2)+0);const o=rb(25,5,.2,2.4,'#050606');at(g>0?L(41.2):R(41.2),o,[91,-56.2],0);for(const x of [25,95.4])at(g>0?L(43.4):R(43.4),screw(2.5,'#5a6063'),[x,-41.4],0)}
  box(9.2,12,-54,-36,-43,43,A);box(-17,12,-54.4,-52.4,-42.6,42.6,A);box(-26,-16,-54.4,-52.4,-25.4,25.4,A);{const c=bx(2.2,18.4,50.8,A);c.rotation.z=-.17;put(c,-27.4,-62.4,0);const e=bx(2,12.4,45,RB);e.rotation.z=-.17;put(e,-24.6,-65,0)}
  box(17,67,-58,-52,-21,21,A2);for(const g of [-1,1]){const f=k.face(k.scene,'bottom',0,(-58-OY)*q,0);k.put(f,screw(3,'#8c9294'),(45.6-OX)*q,g*12.6*q,0)}
  box(79,86,-31.4,-24.4,-42.4,-28,A2,1);box(79,86,-31.4,-24.4,28,44,A2,2.5);
  // pivot at the rear
  add(rod(v3(107.6,-31.4,0),v3(107.6,-25,0),21,A2,20));add(rod(v3(107.6,-25,0),v3(107.6,-19,0),8,A));add(rod(v3(107.6,-37,0),v3(107.6,-45,0),20.6,A2));
  const g=new T.Group;add(g);k.scene.children.slice(n0).filter(o=>o!=g).forEach(o=>g.add(o));P('bracket',g,{zoom:17,n:[-.2,.8,.5]});
  // knob with three lobes
  const lobe=a=>{const c=(b,d,n=5)=>[...Array(n+1)].map((_,i)=>{const t=(b+(d-b)*i/n)*Math.PI/180;return [Math.cos(t)*19.2,Math.sin(t)*19.2,0]}),one=[...c(-25,5),[11,7.6,0],[4.6,13.6,0]],p=[0,120,240].flatMap(w=>one.map(([x,y])=>{const t=w*Math.PI/180;return [x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t),0]})),o=new T.Group,h=new T.Group;o.add(cy(8,6.4,A2));at(h,ex(p,12.6,RB,0,1.6),[0,0],6);at(h,ring(7.4,4.2,.5,A2),[0,0],18.6);h.rotation.z=a;o.add(h);return o};
  P('brake',at(L(138.8),lobe(0),[30.5,77],0),{turn:1,zoom:8});
  {const t=k.face(k.scene,'top',(107.6-OX)*q,(-25-OY)*q,0);P('panknob',k.put(t,lobe(-Math.PI/6),0,0,0),{turn:1,zoom:9})}
  {const f=L(138.4),o=new T.Group;add(o);const h=k.face(o,'left',(61.4-OX)*q,(16-OY)*q,138.4*q);at(h,rb(15.4,35.4,3.6,5,A2),[0,0],0);for(const y of [-12.6,12.6])at(h,screw(2.9,'#5a6063'),[0,y],3.6);const n=new T.Group;n.add(cy(7,9.4,A2));at(n,flute(10.5,5,'#101213',40),[0,0],9.4);at(n,cy(2,.2,'#5a6063'),[0,0],14.5);P('tiltlock',at(h,n,[0,0],4),{turn:1,zoom:8});k.part('tiltlock',o,{zoom:8})}
  {const o=new T.Group;add(o);o.add(rod(v3(-47.4,-12,-119.4),v3(-47.4,-12,119.4),6,A2));for(const u of [-35.4,35.4])o.add(rod(v3(-47.4,-12,u-1.4),v3(-47.4,-12,u+1.4),7.2,RB));P('handle',o,{zoom:12,at:[(-53-OX)*q,(-11-OY)*q,60*q]})}}
};
