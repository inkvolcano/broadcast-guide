/* Vinten Pozi-Loc tripods. Sizes in mm. y = up from the floor, x and z 0 = middle of the bowl.
   Solved from the drawings on PDF p. 7 and 8 as parallel projections: the three feet come out 120 degrees apart (sum of the arms within 13 px of zero). Scale: greatest height of the two-stage 100 mm type (156.2 cm), which gives a 94 mm bowl opening. Checks: legs fully in give 42.9 cm (the manual says 41.6) and a 71 cm transport length fits. Clamps come from p. 15 and 16, the Spread-Loc and the carpet foot from p. 11. */
window.POZ_BUILD=(k,id)=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,G,W,S}=Q,PI=Math.PI,BABY=id=='baby',MID=id=='mid',rd=PI/180;
 const TUBE='#5c6366',root=k.group(null,0,-9,0);root.scale.setScalar(BABY?1/34:1/86);
 /* leg: u = distance along the leg from its hinge */
 const D=BABY?{full:507,e1:105,e2:101,R:311,tc:168,mo:205,bc:345}:{full:1587,e1:455,e2:500,R:590,tc:490,mo:553,bc:1045};
 const at=(p,a)=>{const g=k.group(p,0,0,0);g.rotation.y=-a*rd;return g},P=(a,r)=>[Math.cos(a*rd)*r,Math.sin(a*rd)*r];
 const flat=(pts,h,mt,y,b=1.5,hole)=>{const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));if(hole)s.holes.push(new T.Path(hole.map(([x,z])=>new T.Vector2(x,-z))));const o=k.mesh(new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:20}),mt);o.rotation.x=-PI/2;o.position.y=y+b;const w=new T.Group;w.add(o);return w};
 const rod=(p,q,r,mt,r2,seg)=>{const a=new T.Vector3(...p),b=new T.Vector3(...q),o=k.cyl(r,a.distanceTo(b),mt,{top:r2||r,...(seg?{seg}:{})});o.position.copy(a);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),b.clone().sub(a).normalize());const w=new T.Group;w.add(o);return w};
 const tube=(pts,r,mt)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),60,r,10,false),mt);
 const stad=(w,d,bow=0)=>{const p=[];for(let i=0;i<=12;i++){const t=-PI/2+PI*i/12;p.push([Math.cos(t)*d/2,w/2-d/2+Math.sin(t)*d/2+0])}p.length=0;for(let i=0;i<=10;i++){const t=PI*i/10;p.push([Math.cos(t)*d/2,(w-d)/2+Math.sin(t)*d/2])}if(bow)for(let i=1;i<8;i++){const q=1-2*i/8;p.push([-d/2-bow*(1-q*q),(w-d)/2*q])}for(let i=0;i<=10;i++){const t=PI+PI*i/10;p.push([Math.cos(t)*d/2,-(w-d)/2+Math.sin(t)*d/2])}return p};
 const U=root.userData,top=k.group(root,0,0,0);U.legs=[];
 /* ---- bowl ---- */
 const AZ=BABY?[105.4,-14.6,225.4]:[133.7,13.7,253.7];
 {const b=k.group(top,0,0,0),o=[];for(let i=0;i<180;i++){const t=i*2,d=Math.min(...AZ.map(a=>Math.abs(((t-a+540)%360)-180)));o.push(P(t,Math.min(77,61/Math.cos(Math.min(d,70)*rd))))}
  b.add(flat(o,44,m(A,.6),-45,3,arc(0,0,47.4,0,PI*2,60)));b.add(lathe([[47.2,-.6],[46,-4],[43,-14],[38,-22],[38,-24],[34,-30],[31,-31],[29,-37],[19.5,-41],[19.5,-45],[22,-45]],m('#565c5f',.45),70));
  b.add(lathe([[50.5,-.8],[50.5,-.4],[47.4,-.4]],m(R),70));
  for(const a of AZ){const g=at(b,a);k.put(g,k.box(3,32,82,m(B)),60.6,-21,0)}
  k.part('bowl',b,{at:[0,0,60],n:[0,1,.4],zoom:BABY?9:7});
  const h=k.group(b,0,-46,0);h.add(rod([0,0,0],[0,-10,0],3,m(S)));const pts=[];for(let i=0;i<=20;i++){const t=PI/2+i/20*PI*1.6;pts.push([Math.cos(t)*9,-19+Math.sin(t)*9,0])}h.add(tube(pts,2.6,m(S,.4)));k.part('hook',h,{at:[9,-19,0],n:[.4,-.3,1],zoom:5})}
 /* ---- clamp knob: a long kite, flat with the clamp when locked ---- */
 const knob=(p,big)=>{const g=k.group(p,0,0,0),pts=sm([[-37,13],[-36,15.4],[0,16.4],[36,15.4],[37,13],[33,-1],[8,-17],[0,-18.6],[-8,-17],[-33,-1]],60),o=k.plate(pts,15,m('#1b1d1f',.55),3);k.put(g,o,0,0,4);g.add(k.cyl(11,5,m(S)));if(big){const c=k.cyl(12.6,1.2,m('#2f3437',.4));k.put(g,c,0,0,18.6)}else{k.put(g,k.box(40,2,1,m('#33383b')),0,5,18.6)}return g};
 AZ.forEach((a,i)=>{const o=at(top,a),L=k.group(o,60,-30,0),mid=k.group(L,0,0,0),low=k.group(L,0,0,0),z0=i==0;
  L.add(rod([0,0,-56],[0,0,56],7,m(S,.4)));
  /* yoke below the bowl */
  {const y=k.group(L,2,0,0);for(const s of [1,-1])k.put(y,k.rbox(28,40,24,6,m(B),2),0,-14,s*52-12);k.put(y,k.rbox(98,26,20,3,m(B),1.5),0,0,0).rotation.y=PI/2;y.children.at(-1).position.set(-6,-22,0);k.part('yoke',y,{at:[14,-22,0],n:[1,.2,0],zoom:7})}
  for(const s of [1,-1]){const t=rod([0,-20,s*52],[0,-D.mo-10,s*52],11.5,m(TUBE,.45));L.add(t);k.part('uppertube',t,{at:[8,-D.tc*.55,s*60],n:[1,0,s],zoom:10})}
  /* top clamp */
  {const c=k.group(L,0,-D.tc,0);c.add(flat(stad(136,36,8),42,m(B,.7),-21,2.5));for(const s of [1,-1])k.put(c,k.box(1,24,34,m(R)),-25,0,s*32).rotation.y=s*.12;const n=k.group(c,-27,0,0);n.rotation.y=-PI/2;const nt=[];for(let j=0;j<16;j++){const t=j/16*PI*2;for(const d of [-.11,.11])nt.push([Math.cos(t+d)*(j%2?11:8.6),Math.sin(t+d)*(j%2?11:8.6)])}k.put(n,k.cyl(14,1.4,m(R)),0,0,-.4);k.put(n,k.plate(nt,4,m(S,.4),.5),0,0,0);k.put(n,k.cyl(5,.5,m(R)),0,0,4);const sc=k.cyl(3.4,1.4,m(S));k.put(n,sc,14,2,1);k.part('insert',n,{at:[0,0,4],zoom:5});
   k.put(c,k.box(6,26,70,m(B)),19,0,0);const kb=k.group(c,22,0,0);kb.rotation.y=PI/2;const kn=knob(kb);(U.k1=U.k1||[]).push(kn);k.part('knob1',kn,{at:[0,0,20],zoom:6})}
  /* lower moulding at the end of the upper tubes, with the lugs for the Spread-Loc */
  {const c=k.group(L,0,-D.mo,0);for(const s of [1,-1]){k.put(c,k.cyl(16.5,38,m(B)),0,-19,s*52).rotation.x=-PI/2}k.put(c,k.rbox(100,16,16,3,m(B),1.5),0,0,0).rotation.y=PI/2;c.children.at(-1).position.set(5,-12,0);k.put(c,k.rbox(100,16,10,3,m(B),1.5),0,0,0).rotation.y=PI/2;c.children.at(-1).position.set(-17,-12,0);k.part('moulding',c,{at:[17,4,52],n:[1,.1,.4],zoom:7});
   const lg=k.group(c,-20,-12,0);for(const s of [1,-1]){k.put(lg,k.rbox(18,15,9,3,m(B),1),0,0,0).position.set(-8,0,s*26-4.5);k.put(lg,k.cyl(3.4,9.6,m(R)),-10,0,s*26-4.8)}k.part('lugs',lg,{at:[-16,0,26],n:[-1,.2,.2],zoom:6});
   if(z0&&!BABY){const st=k.group(c,0,-10,72);const pts=[];for(let j=0;j<=16;j++){const t=-PI*.6+j/16*PI*1.15;pts.push([Math.cos(t)*0+2,Math.sin(t)*13+8,14-Math.cos(t)*13])}st.add(tube([[0,-8,-8],[1,-7,2],[2,-5,8],[2,-4,16],[2,2,23],[2,10,26],[2,20,24]],3.6,m('#17191a',.8)));k.put(st,k.box(12,5,12,m('#17191a',.8)),0,-6,-4);k.part('strap',st,{at:[2,12,26],n:[.3,0,1],zoom:5})}}
  /* middle stage: two tubes close together, ending in the bottom clamp */
  {const t0=BABY?-165:-482;for(const s of [1,-1])mid.add(rod([0,t0,s*28],[0,-D.bc,s*28],10.6,m(TUBE,.45)));k.put(mid,k.box(18,14,52,m(B)),0,t0,0);k.part('middle',mid.children[0],{at:[4,-(D.mo+D.bc)/2-20,37],n:[1,0,.6],zoom:10});
   const c=k.group(mid,0,-D.bc,0);for(const s of [1,-1])k.put(c,k.cyl(15,40,m(B)),0,-20,s*28).rotation.x=-PI/2;k.put(c,k.rbox(62,50,34,3,m(B),1.5),0,0,0).rotation.y=PI/2;c.children.at(-1).position.set(-13,-5,0);k.put(c,k.rbox(38,14,26,3,m(B),1.5),0,0,0).rotation.y=PI/2;c.children.at(-1).position.set(-12,40,0);
   const kb=k.group(c,20,-4,0);kb.rotation.y=PI/2;const kn=knob(kb,1);(U.k2=U.k2||[]).push(kn);k.part('knob2',kn,{at:[0,0,20],zoom:6});k.part('bottomclamp',c,{at:[4,10,43],n:[.6,.3,1],zoom:7})}
  /* bottom stage with its foot */
  {const t=rod([0,-(BABY?338:1030),0],[0,-D.full+2,0],BABY?13:13.6,m(TUBE,.45));low.add(t);k.part('lower',t,{at:[14,-D.full+(BABY?70:200),0],n:[1,0,0],zoom:10});
   const f=k.group(low,0,-D.full,0);U.legs.push({o,L,mid,low,f});f.add(lathe([[14,38],[18,36],[18.6,10],[15,2],[0,2]],m(B)));k.put(f,k.plate(sm([[-14,30],[16,34],[30,30],[33,14],[30,-24],[20,-24],[17,-14],[8,-10],[2,-14],[0,-24],[-10,-24],[-15,-6]],60),22,m(B),2),0,0,-11);for(const x of [25,-5])f.add(rod([x,-22,0],[x,-38,0],5,m(S,.35),.6));k.part('foot',f,{at:[32,10,0],n:[1,.2,.3],zoom:6})}
 });
 /* rubber strap of a foot rest: fork, ribs, round grip */
 const strap=(p)=>{const g=k.group(p,0,0,0);for(const s of [1,-1]){k.put(g,k.cyl(10,8,m('#17191a',.85)),0,0,s*20-4);k.put(g,k.plate(sm([[-6,4],[-7,16],[0,34],[14,46],[20,40],[10,28],[6,14],[7,2]],40),7,m('#17191a',.85),1.4),0,0,s*18-3.5)}for(let i=0;i<4;i++)g.add(rod([14+i*3,40+i*6,-13],[14+i*3,40+i*6,13],4.4,m('#17191a',.85)));g.add(rod([28,68,-16],[28,68,16],8,m('#17191a',.85)));return g};
 /* ---- floor spreader ---- */
 U.arm=[];if(!BABY&&!MID){const sp=k.group(root,0,0,0);AZ.forEach((a,i)=>{const g=at(sp,a),o=k.group(g,0,0,0),s=k.group(g,0,0,0);
   k.put(o,k.box(318,12,44,m(B)),195,14,0);k.put(o,k.plate([[8,6],[42,6],[42,24],[30,26],[8,18]],44,m(B),1.5),0,0,-22);for(const q of [1,-1])k.put(o,k.box(318,3,1,m(R)),195,20.4,q*20);
   /* window at the end, through which the scale is read */
   k.put(o,k.rbox(26,20,46,3,m(B),1.5),0,0,0).position.set(345,16,-23);for(const q of [1,-1])k.put(o,k.box(18,1,16,m('#d9dcda')),345,26.2,q*10);k.part('window',o.children.at(-1),{at:[0,.6,0],n:[0,1,0],zoom:6});
   const n=k.group(o,242,20,0);const r=[];for(let j=0;j<72;j++){const t=j/72*PI*2;r.push([Math.cos(t)*(28-(j%4<2?0:1.6)),Math.sin(t)*(28-(j%4<2?0:1.6))])}const d=k.plate(r,13,m('#1b1d1f',.6),2);d.rotation.x=-PI/2;n.add(d);const ar=k.group(n,0,13.2,0);ar.rotation.x=-PI/2;ar.add(k.plate([...arc(0,0,20,.5,2.6,16),...arc(0,0,17,2.6,.5,16)],.5,m(W),.05));k.put(ar,k.plate([[0,0],[8,3],[1,8]],.5,m(W),.05),15,6,0);for(const q of [1,-1])for(const z of [-9,9]){const w=k.box(22,2,4,m(R));k.put(o,w,242+q*40,20.6,z).rotation.y=q*z*.02}k.part('adjuster',n,{at:[0,14,0],n:[0,1,0],zoom:6});
   k.put(s,k.box(330,7,33,m('#8d9497',.4)),410,13,0);k.put(s,k.box(300,.6,4,m(R)),400,16.8,0);for(const [j,x] of [[1,512],[2,466],[3,420],[4,374],[5,328],[6,282]]){for(const q of [1,-1]){k.put(s,k.box(1,.5,10,m(R)),x+12,16.8,q*11.4);const t=k.text(String(j),{h:7,color:'#17191a'});const h=k.group(s,x,17.2,q*9.5);h.rotation.set(-PI/2,0,0);const tt=k.group(h,0,0,0);tt.rotation.z=q>0?0:PI;tt.add(t)}}
   k.part('scale',s,{at:[470,17,0],n:[0,1,0],zoom:9});
   const f=k.group(s,590,0,0);k.put(f,k.rbox(30,18,50,3,m(B),1.5),0,0,0).position.set(-32,14,-25);k.put(f,k.plate([[-20,3],[44,3],[44,10],[30,30],[22,30],[16,18],[-20,16]],46,m('#1b1d1f',.8),2),0,0,-23);k.put(f,k.box(16,1,14,m(R)),35,24,0).rotation.z=-.95;f.add(rod([-6,20,-26],[-6,20,26],6,m(S)));const h=strap(f);h.position.set(-6,20,0);k.part('rest',f,{at:[24,30,16],n:[.6,1,.3],zoom:7});
   U.arm.push([o,s])});
  const c=k.group(sp,0,0,0);c.add(lathe([[14,6],[14,20],[0,20]],m(A)));c.add(k.put(c,tube([0,1,2,3,4,5,6,7,8,9,10,11,12].map(j=>{const t=-PI/2+j/12*PI*2;return[Math.cos(t)*12,34+Math.sin(t)*13,0]}),2.2,m(S,.4)),0,0,0));k.part('ringpull',c,{at:[0,47,0],n:[.3,1,.6],zoom:7});k.part('floorspreader',U.arm[1][0],{at:[130,21,0],n:[0,1,0],zoom:11})}
 /* ---- Spread-Loc mid-level spreader and carpet feet ---- */
 if(MID){const c=k.group(root,0,0,0);U.hub=c;c.add(lathe([[25,-34],[29,-28],[29,0],[0,0]],m(B)));const n=k.group(c,0,1,0);n.add(lathe([[27,0],[30,3],[30,20],[27,25],[22,27],[0,27]],m('#1b1d1f',.6)));for(let j=0;j<18;j++){const t=j/18*PI*2;k.put(n,k.box(3,17,7,m('#33383b',.6)),Math.cos(t)*29.6,11,Math.sin(t)*29.6).rotation.y=-t}const ar=k.group(n,0,27.2,0);ar.rotation.x=-PI/2;for(const t of [0,PI]){const g=k.group(ar,0,0,0);g.rotation.z=t;g.add(k.plate([...arc(0,0,17,.4,2.2,14),...arc(0,0,14,2.2,.4,14)],.5,m(W),.05));k.put(g,k.plate([[-2,-4],[7,3],[-3,5]],.5,m(W),.05),14,4,0)}k.part('midknob',n,{at:[0,27,0],n:[0,1,0],zoom:6});
  U.ma=AZ.map(a=>{const g=at(c,a),p=k.group(g,24,-20,0),X=(x0,x1,r,c1)=>rod([x0,0,0],[x1,0,0],r,m(c1,.5));k.put(g,k.box(20,22,20,m(B)),24,-20,0);p.add(rod([0,0,-14],[0,0,14],5,m(S)));p.add(rod([-4,0,0],[128,0,0],15,m(B),15,8));for(const z of [1])k.put(p,k.box(56,1,14,m(R)),60,14.4,0);const m2=k.group(p,0,0,0);m2.add(X(-110,80,11,TUBE));m2.add(rod([66,0,0],[100,0,0],15,m(B),15,8));k.put(m2,k.cyl(4,4,m(S)),84,0,14);const m3=k.group(p,0,0,0);m3.add(X(-180,-22,8.6,TUBE));m3.add(rod([-60,0,0],[-26,0,0],13,m(B),17,24));k.part('midarm',p,{at:[90,15,0],n:[0,1,.2],zoom:9});
   const e=k.group(p,0,0,0);k.put(e,k.plate(sm([[-34,8],[-20,11],[-4,8],[4,-6],[0,-14],[-14,-14],[-26,-9],[-36,-6]],50),24,m(B),2),0,0,-12);e.add(rod([-2,-8,-26],[-2,-8,26],3.2,m(S)));for(const s of [1,-1])k.put(e,k.cyl(5,5,m(S)),-14,-2,s>0?12:-17);k.part('release',e,{at:[-14,-2,17],n:[0,.4,1],zoom:5});return{p,m2,m3,e}});
  U.cf=AZ.map(a=>{const g=at(root,a),f=k.group(g,590,0,0),d=lathe([[46,0],[48,3],[48,8],[40,16],[20,24],[0,26]],m('#1b1d1f',.8),50);d.scale.z=.78;f.add(d);for(const s of [1,-1])k.put(f,k.plate([[-14,14],[14,14],[8,38],[-8,38]],7,m('#1b1d1f',.8),1.5),0,0,s*17-3.5);f.add(rod([0,30,-26],[0,30,26],6,m(S)));const h=strap(f);h.position.set(0,30,0);k.part('carpet',f,{at:[30,16,20],n:[.5,1,.4],zoom:6});return f})}
 /* ---- baby legs: cleat rope ---- */
 if(BABY){const rope=k.group(root,0,0,0);U.rope=rope;U.cleat=k.group(root,0,0,0);const c=U.cleat;k.put(c,k.plate([[-30,-20],[30,-20],[33,14],[-26,20],[-31,6]],15,m('#1b1d1f',.7),2),0,0,-7.5);k.put(c,k.plate([[-22,12],[30,6],[30,-2],[-24,-6]],4,m('#33383b',.7),1),0,0,7);k.put(c,k.cyl(7,8,m('#2f3437')),-18,3,7);c.add(tube([[-30,2,13],[-10,5,13],[20,8,13],[44,6,12],[58,20,8],[72,16,4],[84,-20,0],[92,-46,0]],2.4,m('#d5d9d6',.8)));c.add(rod([92,-44,0],[95,-58,0],4,m('#17191a')));k.part('cleat',c,{at:[0,8,16],n:[0,.3,1],zoom:5})}
 k.part(BABY?'rope':'none',BABY?U.rope:k.group(root,0,0,0),{at:[0,28,200],n:[0,.6,1],zoom:12});
 /* ---- working ---- */
 const ank=40;k.screens.push(s=>{const x=(s&&s.x)||{},a=x.a??1,b=x.b??1,R0=BABY?D.R:(x.r??1)*170+420,fold=0,L=D.full-(1-a)*D.e1-(1-b)*D.e2,ph=Math.asin(Math.min(.97,(R0-60)/L)),H=30+ank+L*Math.cos(ph);top.position.y=H;U.H=H;
  for(const q of U.legs){q.L.rotation.z=ph;q.mid.position.y=(1-a)*D.e1;q.low.position.y=(1-a)*D.e1+(1-b)*D.e2;q.f.rotation.z=-ph}
  U.k1.forEach(n=>n.rotation.z=(x.c1??1)?0:PI/2);U.k2.forEach(n=>n.rotation.z=(x.c2??1)?0:PI/2);
  for(const [o,sl] of U.arm)sl.position.x=R0-590;
  if(U.hub){const r=60+D.mo*Math.sin(ph)-34*Math.cos(ph),y=H-30-(D.mo+12)*Math.cos(ph)-34*Math.sin(ph),rr=Math.max(120,r-24),dn=Math.min(.5*rr,190),ln=Math.hypot(rr,dn);U.hub.position.y=y+dn+20;for(const q of U.ma){q.p.rotation.z=-Math.atan2(dn,rr);q.e.position.x=ln;q.m3.position.x=ln;q.m2.position.x=Math.max(40,(ln-60)*.52-20)}U.cf.forEach(f=>f.position.x=R0);}
  if(U.rope){const g=U.rope;while(g.children.length)g.remove(g.children[0]);const F=AZ.map(z=>{const [u,v]=P(z,R0+18);return[u,48,v]});for(let i=0;i<3;i++)g.add(rod(F[i],F[(i+1)%3],2.4,m('#d5d9d6',.8)));const p=F[1],q=F[2];U.cleat.position.set(p[0]*.6+q[0]*.4,48,p[2]*.6+q[2]*.4);U.cleat.rotation.y=-Math.atan2(p[2]-q[2],p[0]-q[0])}});k.screens.at(-1)({});
 return root;
};
