/* The housing that the Sennheiser EW-D and EW-DX rack receivers share: a dark steel case with a light front, a curved step
   and a dark panel. Millimetres, y = 0 on the line through the headphone socket, the dial and the power button.
   All sizes come from the dimension drawings in Sennheiser's product specifications.
   o: W, D width and depth of the case; bay [x where the curve starts, x where it ends]; panel [x0,x1,y0,y1]; pc panel colour */
function ewCase(k,N,o){
 const {W,D}=o,T=k.T,zf=D/2,top=20.9,H=42,C='#2a2a29',L='#b4b5b3',g=N.root(),cy=top-H/2,z1=zf-5;
 /* front frame: 11.4 mm deep, its sides lean in by 2 mm; the left bay lies 5 mm behind the front plane */
 const slab=k.rbox(W,H,6.4,2.8,L,.5);k.put(g,slab,0,cy,zf-11.4);
 const s=new T.Shape,[a,b]=o.bay,x1=W/2-2;s.moveTo(a,-.6);s.lineTo(a,0);s.bezierCurveTo(a+(b-a)*.55,.1,a+(b-a)*.75,2,b,5);s.lineTo(x1-1,5);s.lineTo(x1,4.2);s.lineTo(W/2-.6,-.6);
 const e=k.ext(s,H-1.4,L,.7);e.rotation.x=Math.PI/2;e.position.set(0,top-.7,z1);g.add(e);
 /* case, open lines of the top cover, side screws, feet */
 k.put(g,k.rbox(W-.4,H-.4,D-11.6,1.6,N.paint(C),.4),0,cy,-zf);
 for(const q of o.screws||[])for(const m of [1,-1]){const c=N.screw(4.1,'#3a3b3b');c.rotation.y=m*Math.PI/2;c.position.set(m*(W/2-.4),q[1],-zf+q[0]);g.add(c)}
 if(o.feet)for(const [x,zz] of [[72.5,zf-28],[80.5,-zf+20.5]])for(const m of [1,-1]){const c=k.cyl(5.9,2.2,'#171717',{top:7.5});c.rotation.x=-Math.PI/2;c.position.set(m*x,top-H-2.2,zz);g.add(c)}
 const f=N.face('left',0,0,zf),r=N.face('right',0,0,-zf),[px0,px1,py0,py1]=o.panel,pw=px1-px0,ph=py1-py0,px=(px0+px1)/2,py=(py0+py1)/2;
 k.put(f,k.rbox(pw,ph,.8,1.6,N.paint(o.pc||'#31312f'),.1),px,py,-.55);k.put(f,k.frame(pw+1.5,ph+1.5,.35,.9,2.2,'#d8d9d8'),px,py,0);
 const F={f,r,g,zf,z:.28,cy,
  part:(id,ob,x,y,opt={})=>k.part(id,k.put(f,ob,x,y,opt.z??.28),{zoom:5,...opt}),
  bay:(id,ob,x,y,opt={})=>k.part(id,k.put(f,ob,x,y,-5),{zoom:5,...opt}),
  t:(s,x,y,h,q={})=>N.t(f,s,x,y,q.z??.32,h,q),
  led:(id,x,y,pick)=>F.part(id,N.led(.95,pick),x,y,{zoom:4}),
  key:(id,x,y,s,q={})=>F.part(id,N.key(q.r||4.1,1.6,s,{h:q.h||2.2}),x,y,{press:1}),
  power:(x,y=0)=>{const q=N.key(4.1,1.6);N.power(q,0,-.2,1.66,1.6);F.part('power',q,x,y,{press:1})},
  phones:(x,vx)=>{F.bay('phones',N.jack(5.3,{h:1.4}),x,0);F.bay('volume',N.knob(5.2,13.4,'#1f2020',{mark:-2.1}),vx,0,{turn:1});N.t(f,'HEADPHONES',x,-9.8,-4.92,1.7,{color:'#3c3c3c'});N.t(f,'VOLUME',vx,-9.8,-4.92,1.7,{color:'#3c3c3c'})},
  lcd:(id,x,draw,w=59)=>{const q=new T.Group,h=w*EM2H/EM2W+1.6;q.add(k.box(w+1.6,h,.5,'#111'));k.put(q,k.screen(w,w*EM2H/EM2W,1180,draw),0,0,.3);F.part(id,q,x,0,{zoom:6.5,n:[0,0,1]})},
  dial:(id,x)=>{F.part(id,N.knob(8.2,14.6,'#1f2020',{n:60}),x,0,{turn:1,zoom:6});const q=k.group(f,x,0,.3),ln=(a,b)=>{const m=new T.Mesh(new T.RingGeometry(10.9,11.2,24,1,a,b-a),new T.MeshBasicMaterial({color:'#ecefee'}));m.userData.ink=1;q.add(m)};
   ln(Math.PI*.72,Math.PI*.94);ln(Math.PI*1.06,Math.PI*1.28);k.put(q,k.cyl(.75,.05,'#ecefee'),-11.05,0,0);for(const s of [1,-1]){const m=new T.Mesh(new T.ShapeGeometry(k.shape([[-1,-s*.9],[.9,s*.9],[-1.2,s*1.1]])),new T.MeshBasicMaterial({color:'#ecefee',side:2}));m.userData.ink=1;k.put(q,m,-7.4,s*8.6,0)}}};
 /* back: a dark panel sunk 1 mm into the case; Q turns a point on the drawing into mm */
 k.put(r,k.rbox(W-8,H-5.4,.6,.5,N.paint('#1d1d1c'),.1),0,cy-1.3,-.25);
 {const c=new T.Group;c.add(k.cyl(4.6,.7,N.paint(C)));k.put(c,N.screw(2.7,'#8d9091'),0,0,.7);k.put(r,c,...o.cover)}
 F.R=Q=>{const R={part:(id,ob,x,y,opt)=>k.part(id,k.put(r,ob,x,y,.35),{zoom:6,...opt}),box:(a,b,c,d)=>N.box(r,...Q(a,b),...Q(c,d),.36),t:(s,x,y,h=1.7)=>N.t(r,s,...Q(x,y),.46,h),screw:l=>{for(const [x,y] of l)k.put(r,N.screw(2.7),...Q(x,y),.35)},
  dcs:(x,y)=>{const [a,b]=Q(x,y),W='#e9eceb',q=k.group(r,a,b,.42);k.put(q,k.ring(1,.75,.05,W),0,0,0);k.put(q,k.cyl(.4,.05,W),0,0,0);k.put(q,k.box(2,.2,.05,W),2,0,0);k.put(q,k.box(1.4,.2,.05,W),-1.7,0,0);N.t(q,'+',-3.3,0,.05,1.7);N.t(q,'-',3.7,0,.05,1.7)},
  dash:(x,y)=>{const [a,b]=Q(x,y),q=k.group(r,a,b,.42);k.put(q,k.box(3.6,.22,.05,'#e9eceb'),0,.4,0);for(const i of [-1.3,0,1.3])k.put(q,k.box(1,.22,.05,'#e9eceb'),i,-.3,0)},
  label:(a,b,c,d,l,h=1.4)=>{R.box(a,b,c,d);const [x,y]=Q(a,b),[x1,y1]=Q(c,d);l.forEach((s,i)=>N.t(r,s,(x+x1)/2,y-(y-y1)*(i+1)/(l.length+1),.46,h))},
  relief:(id,x,y,m=1)=>{const q=new T.Group;q.add(k.rbox(8.4,14,14,.8,'#191919',.3));k.put(q,k.rbox(3,12.4,6.4,.6,'#191919',.3),m*2.6,0,14);k.put(q,k.rbox(10.8,5,2,.6,'#202020',.2),-m*9.4,0,12);k.put(q,k.rbox(1.6,5,4.6,.5,'#202020',.2),-m*14,0,9.4);R.part(id,q,x,y,{az:m*.35})}};return R};
 return F}
