/* Vinten Pro-Ped pedestal, Studio (3983-3C) and OB (3983-3B). Sizes in mm, scaled by 1/64. y = up from the floor (studio version), x and z 0 = column axis, z towards the viewer of the drawing.
   Solved from Fig 6.1 of the maintenance manual (PDF p. 42) as a parallel projection seen from 15.3 degrees above: scale from the 534 mm steering ring. Checks: the three wheel posts come out 120 degrees apart, 500 mm from the axis, their housings at the same height within 3 mm, and the track width within 1 cm of the 97 cm in the specification. Backs and undersides of parts come from the exploded views Fig 6.2 to 6.5 (PDF p. 44 to 54). */
window.PRO_BUILD=(k,id)=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,star,sm,arc}=Q,{A,B,R,G,W,S}=Q,PI=Math.PI,OB=id=='ob',rise=OB?19:0,wr=OB?75:62.5,RED='#b3261e',BLK='#1b1d1f';
 const root=k.group(null,0,-9,0);root.scale.setScalar(1/64);const base=k.group(root,0,rise,0),mid=k.group(base,0,0,0),up=k.group(base,0,0,0),U=root.userData;
 const rd=PI/180,F=-82,LEG={F,B:38,C:158},at=(p,a)=>{const g=k.group(p,0,0,0);g.rotation.y=-a*rd;return g}, /* local +x = outward, +z = to the right seen from outside */
 P=(a,r)=>[Math.cos(a*rd)*r,Math.sin(a*rd)*r];
 const flat=(pts,h,mt,y,b=2,holes)=>{const o=k.plate(pts.map(([x,z])=>[x,-z]).reverse(),h,mt,b);o.rotation.x=-PI/2;o.position.y=y;return o};
 const rod=(p,q,r,mt,r2,seg)=>{const a=new T.Vector3(...p),b=new T.Vector3(...q),o=k.cyl(r,a.distanceTo(b),mt,{top:r2||r,...(seg?{seg}:{})});o.position.copy(a);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),b.clone().sub(a).normalize());const w=new T.Group;w.add(o);return w};
 const bar=(p,q,w,h,mt)=>{const a=new T.Vector3(...p),b=new T.Vector3(...q),L=a.distanceTo(b),g=new T.Group,o=k.rbox(w,h,L,4,mt,1);o.position.set(0,0,0);const i=new T.Group;i.add(o);i.position.copy(a);const Z=b.clone().sub(a).normalize(),X=new T.Vector3(0,0,1),Y=Z.clone().cross(X);i.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));g.add(i);return g};
 const sect=(r0,r1,a0,a1,h,mt,y,b=1)=>{const p=[...arc(0,0,r1,-a0*rd,-a1*rd,24),...arc(0,0,r0,-a1*rd,-a0*rd,24)];let s=0;p.forEach(([x,y],i)=>{const [u,v]=p[(i+1)%p.length];s+=x*v-u*y});const o=k.plate(s<0?p.reverse():p,h,mt,b);o.rotation.x=-PI/2;o.position.y=y;return o};
 /* ---- skid: centre casting with its handle slot ---- */
 {const cst=k.group(base,0,0,0),tri=(r,w)=>{const p=[];for(const a of [F,38,158]){const [x,z]=P(a,r),[u,v]=P(a+90,w);p.push([x-u,z-v],[x+u,z+v])}return p};
  const ring=(pts,h,y,mt,hs)=>{const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));for(const h2 of hs){s.holes.push(new T.Path(h2.map(([x,z])=>new T.Vector2(x,-z))))}const g=new T.ExtrudeGeometry(s,{depth:h-3,bevelEnabled:true,bevelThickness:1.5,bevelSize:1.5,bevelSegments:2,curveSegments:24});const o=k.mesh(g,mt);o.rotation.x=-PI/2;o.position.y=y+1.5;cst.add(o)};
  /* slot under the front edge: the carrying handle */
  const slot=(a=>{const [cx,cz]=P(a,98),[u,v]=P(a+90,1),[n,o]=P(a,1),q=[];for(const [s,t] of [[-56,-5],[-50,-9],[50,-9],[56,-5],[48,7],[43,9],[-43,9],[-48,7]])q.push([cx+u*s+n*t,cz+v*s+o*t]);return q})(98),hole=arc(0,0,57.4,0,PI*2,48);
  ring(tri(150,60),6,188,m(B,.7),[slot,hole]);ring(tri(151,62),44,194,m(A,.7),[slot,hole]);ring(tri(132,54),8,238,m(A,.7),[slot,hole]);cst.add(lathe([[57,262],[74,262],[78,246],[78,240]],m(A)));
  const g=at(cst,F);k.put(g,k.rbox(46,26,1.6,3,m(B),.5),0,0,0).rotation.x=-PI/2;g.children.at(-1).position.set(112,246.4,0);
  k.part('casting',cst,{at:[...P(98,121)].reduce((a,v,i)=>i?[a[0],214,v]:[v],[]),n:[-.1,.5,.9],zoom:15})}
 /* ---- legs ---- */
 const cas=[],pin=[],brk=[];
 for(const [q,a] of Object.entries(LEG)){const fx=q=='F',g=at(base,a),l=k.group(g,0,0,0),e=fx?395:362;
  k.put(l,k.box(390,43,43,m(A,.55)),325,210.5,0);k.put(l,k.rbox(45,45,6,3,m(B),1),0,0,0).rotation.y=PI/2;l.children.at(-1).position.set(520,210.5,0);
  if(!fx){const c=k.cyl(13,4,m(B));c.rotation.x=-PI/2;k.put(l,c,146,244,34);k.part('plunger',c,{n:[0,0,1],at:[0,0,4],zoom:8})}
  k.part(fx?'fixedleg':'foldleg',l,{at:[230,233,0],n:[0,1,0],zoom:13});
  /* foot support with ball joint and rubber strap */
  const f=k.group(g,e-362,0,0);for(const s of [1,-1])k.put(f,k.plate([[312,0],[420,0],[420,8],[398,14],[372,40],[352,40],[338,16],[312,7]],8,m(B),1.4),0,232,s*17-4);k.put(f,k.box(104,8,30,m(B)),366,236,0);k.put(f,rod([0,0,-24],[0,0,24],9,m(S,.4)),376,258,0);
  const st=k.group(f,376,258,0);for(const s of [1,-1]){k.put(st,k.plate(sm([[-13,0],[-9,11],[0,14],[14,34],[24,50],[33,44],[25,28],[13,6],[8,-10],[-6,-12]],40),7,m(R,.9),1.5),0,0,s*21-3.5)}for(let i=0;i<4;i++)k.put(st,rod([17+i*4.4,36+i*6,-19],[17+i*4.4,36+i*6,19],4.6,m(R,.9)),0,0,0);k.put(st,rod([37,62,-14],[37,62,14],9,m(R,.9)),0,0,0);k.put(st,k.box(10,16,26,m(R,.9)),34,56,0).rotation.z=-.62;U.st=U.st||[];U.st.push(st);k.part('foot',f,{at:[390,304,0],n:[.5,1,.2],zoom:9});
  /* strut */
  const t=k.group(g,0,0,0),p0=[108,415,0],p1=[e,248,0],d=new T.Vector3(p1[0]-p0[0],p1[1]-p0[1],0).normalize(),pt=u=>[p0[0]+d.x*u,p0[1]+d.y*u,0],L=Math.hypot(e-108,167);t.add(rod(pt(-4),pt(30),11,m(S,.45)));t.add(bar(pt(22),pt(L-34),30,36,m(A,.5)));t.add(bar(pt(L-46),pt(L-16),36,42,m(B)));k.put(t,k.mesh(new T.SphereGeometry(14,20,14),m(S,.35)),...pt(L));
  k.part(fx?'longstrut':'strut',t,{at:[...pt(140).slice(0,2).map((v,i)=>v+(i?18:8)),0],n:[.4,1,.3],zoom:14});
  if(fx){const v=k.group(g,...pt(92)),X=m('#101112',.95);v.add(bar([-d.x*14,-d.y*14,0],[d.x*14,d.y*14,0],33,40,X));for(const [z,h] of [[20,58],[-20,44]])k.put(v,k.box(16,h,2,X),0,-h/2+6,z);k.part('velcro',v,{at:[4,18,14],n:[0,.6,1],zoom:8})}
  /* castor */
  const c=k.group(g,500,0,0);
  if(!OB){c.add(lathe([[41,166],[41,187],[39,189],[0,189],[0,166]],m(A)));const p=k.group(c,0,0,0);p.rotation.y=(a-98)*rd;const n=k.group(p,46,0,0);n.add(lathe([[9.5,166],[9.5,196],[8,198],[0,198]],m(A)));k.put(p,k.box(20,23,19,m(A)),36,177.5,0);const h=k.group(n,0,0,0);h.add(rod([0,190,0],[0,208,0],4,m(S,.4)));h.add(rod([-8,200,0],[8,200,0],1.8,m(S,.4)));k.put(h,k.mesh(new T.SphereGeometry(10.5,24,16),m(fx?RED:'#17191a',.4)),0,215,0);pin.push([h,fx]);k.part(fx?'lockred':'lockblack',n,{at:[0,226,0],n:[.2,1,0],zoom:7})}
  const w=k.group(c,0,0,0);cas.push([w,a]);const top=OB?189-0:166,cy=wr-rise,ox=34;
  w.add(lathe([[30,top-17],[30,top-2],[27,top],[0,top]],m(S,.4)));w.add(lathe([[34,top-22],[34,top-15],[0,top-15]],m(S,.4)));
  /* fork: local +x = trailing side */
  for(const s of [1,-1])k.put(w,k.plate(sm([[-22,top-18],[34,top-18],[44,top-34],[ox+14,cy-6],[ox,cy-14],[ox-14,cy-6],[-8,cy+34]],60),3.4,m(S,.45),.6),0,0,s*20-1.7);
  const ty=k.group(w,ox,cy,0);k.put(ty,k.cyl(wr,26,m('#4a4e50',.9),{seg:48}),0,0,-13);for(const s of [1,-1]){const y=k.group(ty,0,0,0);y.rotation.y=s>0?0:PI;k.put(y,k.ring(wr-6,wr-9,.6,m(R)),0,0,13);k.put(y,k.cyl(wr*.74,1.2,m(B)),0,0,13);k.put(y,k.cyl(wr*.34,2.4,m(A)),0,0,13.6)}ty.add(rod([0,0,-30],[0,0,30],6,m(S,.4)));k.part('wheel',ty,{at:[wr*.5,wr*.6,14],n:[.5,.4,.8],zoom:8});
  /* brake pedal over the wheel with the pop-up lever in it */
  const b=k.group(w,ox+wr*.42,cy+wr+13,0),pl=k.group(b,0,0,0);{const s=new T.Shape([[-26,-23],[30,-27],[30,27],[-26,23]].map(v=>new T.Vector2(...v)));s.holes.push(new T.Path([[2,-10],[20,-10],[20,10],[2,10]].map(v=>new T.Vector2(...v))));const o=k.mesh(new T.ExtrudeGeometry(s,{depth:3,bevelEnabled:true,bevelThickness:.8,bevelSize:.8,bevelSegments:1}),m(S,.45));o.rotation.x=-PI/2;pl.add(o)}k.put(pl,k.box(5,10,46,m(S,.45)),29,-4,0);k.put(pl,k.box(24,20,40,m(S,.45)),-26,-6,0);
  const pp=k.group(b,-2,0,0);k.put(pp,k.box(24,3,17,m('#2b2f31')),13,2,0);brk.push([pl,pp]);k.part('brake',b,{at:[28,3,0],n:[.6,1,0],zoom:7});
  if(!OB){const gd=k.group(w,ox,0,0),y0=8;const wall=(x,z,w2,d2)=>k.put(gd,k.box(w2,40,d2,m(B)),x,y0+20,z);const pts=[[-75,-37],[64,-37],[75,-26],[75,26],[64,37],[-75,37]],s=new T.Shape(pts.map(v=>new T.Vector2(...v)));s.holes.push(new T.Path([[-72,-34],[62.8,-34],[72,-24.8],[72,24.8],[62.8,34],[-72,34]].map(v=>new T.Vector2(...v))));const o=k.mesh(new T.ExtrudeGeometry(s,{depth:39,bevelEnabled:false}),m(B));o.rotation.x=-PI/2;o.position.y=y0;gd.add(o);for(const s of [1,-1])k.put(gd,k.rbox(28,78,3,4,m(B),.6),0,y0+46,s*32.6-1.5);k.part('guard',gd,{at:[75,30,0],n:[1,.3,0],zoom:8});
   for(const s of [1,-1]){const n=k.group(w,ox,cy,s*35);n.rotation.y=s>0?0:PI;if(s<0)n.add(k.cyl(8,4,m(S,.4)));else{const r=k.plate(sm(arc(0,0,1,0,PI*2,60).map(([x,y])=>{const t=Math.atan2(y,x),q=17+6*Math.cos(3*t);return[q*Math.cos(t),q*Math.sin(t)]}).slice(0,-1),60),10,m('#1b1d1f'),2);k.put(n,k.cyl(9,5,m(S)),0,0,0);k.put(n,r,0,0,4);k.part('guardknob',n,{at:[0,0,14],zoom:6})}}}
 }
 /* ---- outer tube, skid clamp ---- */
 {const o=lathe([[56.8,470],[56.8,44],[54,41],[20,41]],m(BLK,.4),80);base.add(o);const pg=k.group(base,0,0,0);pg.add(lathe([[20,41],[17,41],[17,32],[0,32]],m(S,.5),6));k.part('endplug',pg,{at:[0,32,0],n:[0,-1,0],zoom:9});k.part('outer',o,{at:[0,320,57],n:[0,0,1],zoom:14});
  const c=k.group(base,0,0,0);c.add(lathe([[57,300],[62,300],[68,290],[68,263],[57,263]],m(A)));for(const z of [0])k.put(c,k.box(1,26,6,m(R)),0,0,0).visible=false;
  const l=at(c,102);k.put(l,k.box(22,38,56,m(A)),70,280,0);k.put(l,k.box(24,40,4,m(R)),70.4,280,0);k.put(l,rod([72,274,-32],[72,274,36],5,m(S)),0,0,0);const h=k.group(l,74,274,34);k.put(h,k.cyl(11,16,m('#2b2f31'),{top:9}),0,0,0);h.add(rod([0,-1,8],[0,-14,62],7,m('#2b2f31'),5.5));k.put(h,k.cyl(4.4,1.4,m(S)),0,0,16);U.sk=h;k.part('skidclamp',h,{at:[0,-8,40],n:[-.2,.6,.8],zoom:8})}
 /* ---- top housing on the outer tube ---- */
 {const h=k.group(base,0,0,0),oct=(r,c,n=0)=>{const p=[];for(let i=0;i<120;i++){const t=i*3,d=((t-F+360)%120),e=Math.min(d,120-d);let q=r;const f=((t-F+60+360)%120)-60;q=Math.min(r,c/Math.max(.2,Math.cos((((t-F+390)%60)-30)*rd)));p.push(P(t,q))}return p};
  h.add(flat(oct(78,72),100,m(A,.65),462,2));h.add(flat(oct(86,79),7,m(A,.65),556,1.5));h.add(flat(oct(80,74),16,m(A,.65),563,3));h.add(lathe([[52,592],[66,592],[74,580],[76,576]],m(A,.65),6));h.add(flat(oct(84,77),24,m(A,.65),446,3));
  for(const a of [F,38,158]){const g=at(h,a);for(const s of [1,-1])k.put(g,k.plate([[60,398],[122,398],[132,410],[122,438],[92,470],[60,472]],10,m(A,.65),2),0,0,s*27-5);k.put(g,k.plate([[60,452],[78,466],[94,466],[124,436],[132,412],[126,412],[116,432],[60,436]],46,m(A,.65),2),0,0,-23);for(const s of [1,-1])k.put(g,k.cyl(6,1,m(S)),108,415,0).position.set(108,415,s>0?32:-33);
   /* hinged covers over the roller housings' slots */
   const c=k.group(h,0,0,0);const cv=at(c,a);k.put(cv,k.plate([[60,566],[88,566],[84,584],[70,598],[60,598]],44,m(B,.6),2),0,0,-22);if(a==38)k.part('cover',cv,{at:[82,584,0],n:[.7,1,0],zoom:9})}
  k.put(at(h,98),k.rbox(34,16,1.4,4,m(B),.5),0,0,0).rotation.y=PI/2;h.children.at(-1).children[0].position.set(79,574,0);
  k.part('housing',h,{at:P(70,76).reduce((a,v,i)=>i?[a[0],510,v]:[v],[]),n:[.3,.2,1],zoom:12});
  /* safety catch: a slide with a hook */
  const g=at(h,112),s=k.group(g,74,0,0);k.put(s,k.box(5,88,22,m(R)),0,518,0);const hk=k.group(s,2,0,0);k.put(hk,k.plate([[0,476],[8,476],[9,510],[7,514],[7,546],[14,556],[14,566],[2,572],[-4,566],[0,546]],19,m('#4c5154'),1.4),0,0,-9.5);k.put(hk,k.rbox(14,26,1.6,3,m(W),.5),0,0,0).rotation.y=PI/2;hk.children.at(-1).position.set(9,494,0);U.hk=hk;k.part('safety',hk,{at:[12,530,0],n:[1,.3,0],zoom:8});
  /* bottom clamp: large red knob */
  const b=at(h,207),n=k.group(b,72,528,0);n.rotation.y=PI/2;k.put(n,k.cyl(32,8,m(A)),0,0,0);const kn=k.group(n,0,0,8),egg=lathe([[29,0],[31,8],[30,20],[25,32],[16,40],[8,42],[0,42]],m(RED,.4),40);egg.rotation.x=PI/2;egg.scale.x=.86;kn.add(egg);k.put(kn,k.cyl(7,1,m(R)),0,0,41.6);k.put(kn,k.plate([[-6,0],[6,0],[0,-9]].reverse(),2,m(R),.3),0,33,2);U.bc=kn;k.part('bottomclamp',n,{at:[0,0,50],n:[0,.1,1],zoom:8});
  /* trim weight pockets, studio only */
  U.stw=[];if(!OB)for(const a of [98,218,-22]){const g=k.group(h,0,0,0);g.add(sect(60,120,a-32,a+32,5,m(A),386));for(const s of [1,-1]){g.add(sect(84,122,a+s*32-3,a+s*32+3,56,m(A),386))}g.add(sect(74,84,a-28,a+28,66,m(A),386));for(const s of [1,-1])for(const y of [414,440]){const c=k.group(at(g,a+s*15),84,y,0);c.rotation.y=PI/2;c.add(k.cyl(4,1.4,m(S)))}
    for(let i=0;i<2;i++){const w=sect(87,119,a-27,a+27,12,m('#4a5053',.5),392+i*15);g.add(w);U.stw.push(w)}
    const pn=k.group(at(g,a+2),94,0,0);pn.add(rod([0,392,0],[0,436,0],5,m(S)));pn.add(rod([0,434,0],[0,452,0],8,m('#2b2f31')));k.put(pn,k.rbox(24,8,10,3,m('#2b2f31'),1),12,438,-5);if(a==98)k.part('stowage',g,{at:[...P(98,122)].reduce((a,v,i)=>i?[a[0],410,v]:[v],[]),n:[0,.4,1],zoom:9})}}
 /* ---- bottom stage: elevation tube, clamp housing, roller covers, drag, top clamp ---- */
 {const t=lathe([[50.6,800],[50.6,300]],m('#24272a',.4),80);mid.add(t);for(const a of [98,218])k.put(at(mid,a),k.box(1,480,5,m(R)),50.4,550,0);k.part('bottomstage',t,{at:[14,720,48],n:[0,0,1],zoom:14});
  const h=k.group(mid,0,0,0);h.add(lathe([[45.4,816],[45.4,828],[64,828],[67.5,825],[67.5,802],[64,800],[50,800]],m(A,.6),80));for(const a of [8,128,248]){const c=k.group(at(h,a+30),57,828,0);c.rotation.x=-PI/2;c.add(k.cyl(4.6,1,m(R)))}
  for(const a of [F,38,158]){const g=at(h,a);k.put(g,k.plate([[46,812],[69,812],[69,690],[52,676],[46,676]].reverse(),33,m(B,.6),2),0,0,-16.5);k.put(g,k.box(24.5,.8,33.6,m(R)),58,716,0)}k.part('rollers',at(h,38),{at:[70,745,0],n:[1,.1,0],zoom:10});
  const d=at(h,-5);k.put(d,k.rbox(38,26,26,4,m(A),1.5),74,814,-13);const n=k.group(d,88,814,0);n.rotation.y=PI/2;n.add(k.cyl(12,8,m(B)));const kb=k.group(n,0,0,6);kb.add(k.cyl(16,17,m('#1b1d1f'),{top:15}));k.put(kb,k.box(2,10,.6,m(W)),0,8,17);U.dk=kb;k.part('drag',n,{at:[0,0,24],n:[0,.2,1],zoom:8});
  const c=k.group(at(h,202),78,0,0);for(const y of [806,824])k.put(c,k.rbox(26,26,5,3,m(A),1),0,0,0).rotation.x=-PI/2,c.children.at(-1).position.set(0,y,0);k.put(c,rod([4,804,0],[4,832,0],3,m(S)),0,0,0);const lv=k.group(c,4,815,0);k.put(lv,k.rbox(56,15,12,6,m('#2b2f31'),2),0,0,0);lv.children.at(-1).position.set(16,0,-6);U.tc=lv;k.part('topclamp',c,{at:[30,826,0],n:[.5,.8,0],zoom:8})}
 /* ---- top stage ---- */
 {const p=[];for(let i=0;i<180;i++){const t=i*2,d=Math.abs(((t-98+420)%120)-60),e=Math.abs(60-d);p.push(P(t,Math.min(45,42/Math.cos(Math.min(24,Math.min(d,99))*rd))))}
  const c=flat(p,620,m('#2a2e30',.4),535,1);up.add(c);for(const a of [38,158,F])k.put(at(up,a),k.box(1.6,612,20,m('#7d8486',.35)),42.4,846,0);k.part('topstage',c,{at:[0,940,44],n:[0,0,1],zoom:15});
  /* steering ring with its dish and four spokes */
  const rg=k.group(up,0,0,0);rg.add(lathe([[74,1150],[74,1154],[148,1154],[168,1148],[184,1134],[189,1118],[186,1118],[180,1132],[164,1144],[148,1150],[74,1150]],m('#2b2e30',.6),100));const t=k.mesh(new T.TorusGeometry(254,13,18,130),m(BLK,.5));t.rotation.x=PI/2;k.put(rg,t,0,1084,0);
  for(const a of [148,58,-32,238]){const s=at(rg,a);const o=k.plate([[180,1138],[190,1130],[250,1088],[246,1078],[182,1120]].reverse(),34,m('#2b2e30',.6),2);k.put(s,o,0,0,-17);const w=k.plate([[-34,0],[34,0],[17,34],[-17,34]],4,m('#2b2e30',.6),1);const q=k.group(s,184,1131,0);q.rotation.set(0,PI/2,0);const z=k.group(q,0,0,0);z.rotation.x=PI-.62;z.add(w)}
  k.part('ring',rg,{at:[0,1084,254],n:[0,.6,.8],zoom:15});
  /* top plate */
  const mp=k.group(up,0,0,0);mp.add(lathe([[45,1155],[96,1155],[99.5,1158],[99.5,1187],[97,1190],[0,1190]],m('#33373a',.5),90));for(let i=0;i<4;i++){const [x,z]=P(i*90+61,59),s=k.group(mp,x,1190,z);s.add(lathe([[9.6,.2],[9.6,.7],[0,.7]],m(R)));s.add(rod([0,-4,0],[0,12,0],6.4,m(S,.3)));for(let j=0;j<4;j++)s.add(lathe([[6.4,2+j*2.6],[7,3+j*2.6],[6.4,4+j*2.6]],m(S,.3),20))}
  for(let i=0;i<6;i++){const [x,z]=P(i*60+8,89),b=k.cyl(4.4,.6,m('#050606'));b.rotation.x=-PI/2;k.put(mp,b,x,1190,z)}for(const a of [111,123,135]){const [x,z]=P(a,a==123?50:48),b=k.cyl(4,.6,m('#050606'));b.rotation.x=-PI/2;k.put(mp,b,x,1190,z)}k.part('mount',mp,{at:[0,1191,0],n:[0,1,0],zoom:10});
  /* control valve and Schrader valve in the edge of the plate */
  const v=k.group(at(up,10),99,1173,0);v.rotation.y=PI/2;v.add(k.cyl(8,12,m(S,.4)));const vl=k.group(v,0,0,10);vl.add(k.cyl(9.5,12,m('#2b2f31')));k.put(vl,k.rbox(26,11,10,4,m('#2b2f31'),1.4),9,0,1);U.cv=vl;k.part('ctrl',v,{at:[10,6,16],n:[.2,.8,1],zoom:7});
  const sv=k.group(at(up,190),99,1173,0);sv.rotation.y=PI/2;sv.add(k.cyl(6,10,m(S,.4)));const cp=k.group(sv,0,0,8);cp.add(k.cyl(9,14,m('#2b2f31'),{seg:18}));for(let i=0;i<12;i++){const a=i*30;k.put(cp,k.box(1.6,3,12,m(R)),...P(a,9),7).rotation.z=a*rd}k.part('valve',sv,{at:[0,6,18],n:[0,.6,1],zoom:6});
  /* gauge below the front tray, read through its window, on the bracket that catches the safety hook */
  const g=k.group(at(up,105),125,0,0);g.add(lathe([[21,1100],[21,1154],[19,1156],[17,1154]],m(S,.4)));const gf=k.face(g,'top',0,1152.6,0);gf.add(k.cyl(19,1,m('#eef0ee')));gf.rotation.z=PI/2+15*rd;const z=b=>(225-270*b/12)*rd,sec=k.plate(((a,b)=>[...arc(0,0,18,b,a,14),...arc(0,0,13,a,b,14)])(z(9.65),z(12)),.2,m('#cf2f25'),.02);k.put(gf,sec,0,0,1);for(let i=0;i<=12;i+=2){const a=z(i),t=k.box(3.4,.8,.2,m('#17191a'));t.position.set(Math.cos(a)*15.6,Math.sin(a)*15.6,1.2);t.rotation.z=a;gf.add(t)}const n=k.group(gf,0,0,1.4),nb=k.box(16,1.4,.4,m('#17191a'));nb.position.x=6;n.add(nb);n.add(k.cyl(2.2,.8,m('#17191a')));U.gz=z;U.gn=n;k.part('gauge',g,{n:[0,1,0],at:[0,1156,0],zoom:7});
  const cb=k.group(at(up,112),0,0,0);k.put(cb,k.rbox(34,34,30,4,m(A),1),98,1136,-15);k.put(cb,k.plate([[86,1124],[104,1124],[108,1084],[116,1068],[108,1064],[100,1076],[92,1080]].reverse(),20,m(A),1.4),0,0,-10);
  /* weight trays, studio only: two halves with three places each */
  U.tw=[];if(!OB)for(const a0 of [40,212]){const tr=k.group(up,0,0,0);const win=a0==40;
    const s=new T.Shape([...arc(0,0,153,-a0*rd,-(a0+128)*rd,60),...arc(0,0,100,-(a0+128)*rd,-a0*rd,60)].map(v=>new T.Vector2(...v)));if(win)s.holes.push(new T.Path(arc(P(105,125)[0],-P(105,125)[1],18,0,PI*2,30).map(v=>new T.Vector2(...v))));const fl=k.mesh(new T.ExtrudeGeometry(s,{depth:4,bevelEnabled:false,curveSegments:30}),m(B));fl.rotation.x=-PI/2;fl.position.y=1157.5;tr.add(fl);
    tr.add(sect(148,153,a0,a0+128,20,m(B),1156,.8));tr.add(sect(100,104,a0,a0+128,24,m(B),1156,.6));for(const f of [0,43,87,128])tr.add(sect(100,153,a0+f-1.4,a0+f+1.4,f%128?20:22,m(B),1156,.5));
    if(win){const [x,z]=P(105,125),c=k.cyl(18,1,k.T?new T.MeshStandardMaterial({color:'#cfe3e6',transparent:true,opacity:.22,roughness:.1}):0);c.rotation.x=-PI/2;k.put(tr,c,x,1160,z);k.part('window',c,{n:[0,0,1],zoom:7})}
    for(const f of [win?107.5:21.5,win?21.5:107.5,64])if(!(win&&f==64)){const w=sect(105,147,a0+f-17,a0+f+17,12,m('#4a5053',.5),1160.5);tr.add(w);U.tw.push(w)}if(!win){}
    k.part(win?'tray':'tray',tr,win?{at:P(80,150).reduce((a,v,i)=>i?[a[0],1176,v]:[v],[]),n:[0,1,.3],zoom:11}:{at:P(290,150).reduce((a,v,i)=>i?[a[0],1176,v]:[v],[]),n:[0,1,-.3],zoom:11})}
  if(!OB){const w=sect(105,147,40+4.5,40+38.5,12,m('#4a5053',.5),1173);up.add(w);U.tw.push(w);k.part('weight',U.tw[0],{at:[0,0,12],n:[0,0,1],zoom:9})}}
 /* ---- working ---- heights in the drawing are 320 of 410 mm (top) and 204 of 395 mm (bottom) */
 k.screens.push(s=>{const x=(s&&s.x)||{},b=(x.lo??.52)*395-204,t=(x.h??.78)*410-320;mid.position.y=b;up.position.y=b+t;
  const mode=x.tl??1,hd=(x.st||0);for(const [w,a] of cas){const fx=a==F,al=mode==0?hd:(mode==2&&fx?hd:0);w.rotation.y=(a-98)*rd-al*rd}
  for(const [h,fx] of pin){const inn=mode==1||(mode==2&&!fx);h.position.y=inn?0:9;h.rotation.y=inn?0:PI/2}
  for(const [p,pp] of brk){const on=x.br??1;p.rotation.z=on?-.16:0;pp.rotation.z=on?.38:0}
  U.hk.rotation.z=0;U.hk.position.y=x.sc?8:0;U.bc.rotation.z=(x.bc??1)?0:1.2;U.dk.rotation.z=-(x.dr||0)*.7;U.tc.rotation.y=x.tc?-.9:.9;U.cv.rotation.z=[2.2,1.1,0][x.cv??2];U.gn.rotation.z=U.gz(Math.max(0,Math.min(11.8,x.p??7)));const n=x.tw??3;U.tw.forEach((w,i)=>w.visible=i<n);U.stw.forEach((w,i)=>w.visible=i<6-n)});k.screens.at(-1)({});
 return root;
};
