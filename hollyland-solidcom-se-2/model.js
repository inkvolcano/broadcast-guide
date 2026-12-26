/* Hollyland Solidcom SE 2. The quick guide gives a size for the charging base only (135 x 64 x 30.5 mm, p. 13). The headset follows Hollyland's product photos and the drawings on
   pages 5 and 6; its scale comes from the battery, which is as wide as the slots of the charging base (about 44 mm). 1 unit = 14 mm. */
function buildSE2(k,id){return id=='base'?se2Base(k):se2Head(k,id=='master')}
const se2M=k=>(c,r=.6,o={})=>k.mat(c,{roughness:r,...o});
function se2Head(k,master){
 const H=HL(k,1/14),T=k.T,m=H.m,Pi=Math.PI,M=se2M(k),root=H.group(null),body=()=>M('#17191b',.5),dk=()=>M('#0c0d0e',.55),ink='#c3c9cb',blk='#060707',CX=74;
 const sm=(p,n=140)=>new T.CatmullRomCurve3(p.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal').getSpacedPoints(n).slice(0,n).map(q=>[q.x,q.y]),mir=l=>[...l,...l.slice().reverse().filter(p=>p[0]).map(([x,y])=>[-x,y])];
 const A=H.frame(root,[-CX,0,0],[0,0,1],[0,1,0]);
 /* cushion and cup */
 const O=H.ccw(sm(mir([[0,35],[13,34.4],[24,29],[31,19],[32.6,9],[32.6,-3],[30.5,-14],[24,-24.5],[13,-32],[0,-34.6]]))),sc=(q,d=0)=>O.map(([x,y])=>[x*q,y*q+d]);
 {const g=H.group(A);g.add(H.loft([[-19,sc(.45)],[-19.4,sc(.6)],[-18.4,sc(.78)],[-14.6,sc(.94)],[-9,sc(1)],[-3,sc(.985)],[-1,sc(.95)]],M('#0a0a0b',1))[0]);H.put(g,H.plate(sc(.46),.4,M('#050506',1),.05),0,0,-19.2);k.part('speaker',g,{zoom:12,n:[0,0,-1]})}
 {const g=H.group(A);g.add(H.loft([[-2,sc(.965)],[-1.2,sc(1)],[13.4,sc(.995)],[14.4,sc(.98)],[19.6,sc(.8,-1.5)],[21.4,sc(.745,-1.8)],[22,sc(.7,-1.9)]],body())[0]);
  /* fine diagonal lines of the rim */
  const L=k.T;k.part('cup',g,{zoom:13,n:[0,0,1]})}
 /* stem that carries the band and the black strip */
 {const g=H.group(A),S=mir([[0,56],[10,56],[11.4,52],[11.6,44],[13,36],[15,28],[15,10],[0,8]]);g.add(H.loft([[1,H.ccw(S)],[17,H.ccw(S)],[20.5,H.inset(H.ccw(S),1.2)],[22.6,H.inset(H.ccw(S),2.8)]],body())[0]);
  const P=H.ccw([...Array.from({length:19},(_,i)=>{const a=i/18*Pi;return [Math.cos(a)*7.6,46+Math.sin(a)*7.6]}),[-7.6,-17],[7.6,-17]]);H.put(g,H.plate(P,1.1,M('#070809',.3),.3),0,0,22);k.part('strip',g,{zoom:12,n:[0,0,1]})}
 {const g=H.group(A,0,15.5,23.15);g.add(H.box(1.8,4,.2,.8,'#1b2020',.05));H.put(g,k.screen(m(1.4),m(3.4),32,(c,w,h,s)=>{c.fillStyle={green:'#35d07a',red:'#ff3b30'}[(s.head||{}).led||'green'];c.fillRect(0,0,w,h)}),0,0,.23);k.part('led',g,{zoom:4.6,n:[0,0,1]})}
 {const g=H.group(A,0,2.5,23.1);g.add(H.ring(6.2,5.6,.4,blk));g.add(H.lathe([[0,1.5],[4.4,1.7],[5.3,1.3],[5.5,0]].reverse(),M('#1d2022',.5),40));H.put(g,H.text('PTT',3.2,'#6d7476',{w:700}),0,0,1.75);k.part('talk',g,{press:.03,zoom:5,n:[0,0,1]})}
 {const g=H.group(A,15.4,-1.5,22.05);[[-5,1.6],[-2.6,2.6],[0,4],[2.6,2.6],[5,1.6]].forEach(([x,h])=>H.put(g,H.box(1.2,h,.25,.55,'#000000',.02),x,0,0));H.put(g,H.box(2.2,3.6,.3,1,'#26292b',.05),0,0,0);k.part('envmic',g,{zoom:5,n:[0,0,1]})}
 /* controls in the rim. s = -1: battery lock side, 1: volume side; local x runs from the cushion to the outside on the lock side */
 const rim=(s,x,y,nx,ny)=>H.frame(A,[s*x,y,6],[0,0,-s],[-ny,nx]. map((v,i)=>i?v*1:v*s*1).concat(0));
 {const R=rim(-1,32.7,4,1,0),g=H.group(R,-4.4,0,-.5);g.add(H.box(9.4,18,.8,4,'#070808',.2));const b=H.group(g,0,0,.6);b.add(H.box(7.6,13,2.4,3.2,M('#1c1f21',.5),.7));for(let i=-5;i<=5;i++)H.put(b,H.box(6.4,.5,.35,.2,'#3a3f41',.1),0,i*1.05,2.3);for(const q of [1,-1]){const a=[];for(let i=0;i<=16;i++){const t=(.18+.64*i/16)*Pi;a.push([Math.cos(t)*5.6,q*(4+Math.sin(t)*5.6),1.4,.9,1.5])}g.add(H.sweep(a,[0,0,1],body(),10))}k.part('release',g,{press:.03,zoom:5.5,n:[0,0,1]});
  const t=H.text('UNLOCK',2.2,ink,{w:600});t.rotation.z=Pi/2;H.put(R,t,2,0,.12);for(const q of [1,-1]){for(const [w,h,x,y] of [[.35,3.4,2,q*8.2],[3.4,.35,.4,q*9.8]])H.put(R,H.box(w,h,.08,.05,ink,.01),x,y,.05)}
  const p=H.group(R,5.6,0,-.4);p.add(H.box(4.2,11.6,.7,2.1,blk,.1));const kn=H.box(3.2,6.4,1.7,1.6,M('#33383a',.45),.5);H.put(p,kn,0,2,.3);for(const [w,y] of [['ON',8.4],['OFF',-8.6]]){const q=H.text(w,1.9,ink,{w:600});q.rotation.z=Pi/2;H.put(p,q,0,y,.55)}H.put(R,H.cyl(.75,.1,'#000000',{seg:14}),5.6,14.5,-.4);k.part('power',p,{zoom:5,n:[0,0,1]})}
 {const R=rim(-1,28.6,-18.6,.86,-.51),j=H.group(R,5,0,-.2);j.add(H.ring(2.7,2,.5,body()));j.add(H.cyl(2,.25,'#000000'));{const c=H.group(R,5.2,-5.2,.05);H.put(c,k.screen(m(4),m(4),64,(x,w,h)=>{x.fillStyle='#17191b';x.fillRect(0,0,w,h);x.strokeStyle=ink;x.fillStyle=ink;x.lineWidth=w*.07;x.beginPath();x.arc(w*.4,h*.4,w*.2,Pi,0);x.stroke();x.fillRect(w*.15,h*.4,w*.12,h*.2);x.fillRect(w*.53,h*.4,w*.12,h*.2);x.fillRect(w*.68,h*.62,w*.16,h*.28)}),0,0,.05)}k.part('jack',j,{zoom:4.6,n:[0,0,1]})}
 {const R=rim(1,32.7,4,1,0),g=H.group(R,-1,0,-.5);g.add(H.box(7.6,21,.8,3.7,'#070808',.2));for(const [p,y,t] of [['volup',4.9,1],['voldn',-4.9,0]]){const b=H.group(g,0,y,.6);b.add(H.box(6.2,8.6,1.7,3,M('#1f2325',.5),.6));H.put(b,H.box(3,.6,.08,.1,ink,.01),0,0,1.7);if(t)H.put(b,H.box(.6,3,.08,.1,ink,.01),0,0,1.7);k.part(p,b,{press:.03,zoom:5,n:[0,0,1]})}
  const hs=H.group(R,-1,12.6,.1);{const a=[];for(let i=0;i<=12;i++){const t=i/12*Pi;a.push([Math.cos(t)*1.4,Math.sin(t)*1.4,0,.18,.08])}hs.add(H.sweep(a,[0,0,1],M(ink),6));for(const q of [-1.4,1.4])H.put(hs,H.box(.7,1.2,.08,.2,ink,.01),q,-.4,0)}}
 {const R=rim(1,28.6,-18.6,.86,-.51),g=H.group(R,-5.4,-1,-.35);g.rotation.z=Pi/2;g.add(H.box(10.4,4.6,.5,2,body(),.15));H.put(g,H.usbc(8.6,3.1),0,0,.42);k.part('usbc',g,{zoom:4.6,n:[0,0,1]})}
 /* battery: tray that slides in from below, between the cushion and the electronics */
 const tray=()=>{const g=new T.Group,W=22,b=[[-W,21],[W-2,21],[W,19],[W,-26.4],[13,-31.8],[0,-34.2],[-13,-31.8],[-W,-26.4]];g.add(H.plate(H.ccw(b),6.6,M('#0b0c0d',.7),.3));return g};
 {const g=H.group(A);for(const s of [-1,1]){const R=rim(s,28.6,-18.6,.86,-.51),b=H.group(R,s*5*-1*-1*(s<0?-1:-1)*-1,0,-.35);b.position.x=m(s<0?-4.6:4.6);b.add(H.box(7,9,.7,1.4,M('#101213',.6),.2));H.put(b,H.plate(H.ccw([[-1.2,1.1],[1.2,1.1],[0,-1.3]]),.06,'#060707',0),0,0,.7);g.add((()=>new T.Group)())
   k.part('battery',b,{zoom:7,n:[0,0,1]})}
  const e=H.group(A);const pts=O.filter(([x,y])=>y<-22.5&&Math.abs(x)<25).sort((a,b)=>a[0]-b[0]).map(([x,y])=>[x*1.004,y*1.006,2]);e.add(H.sweep(pts.map(p=>[...p,4,.5]),[0,0,1],M('#0b0c0d',.6),12));e.add(H.sweep(pts.map(p=>[p[0]*1.004,p[1]*1.008,6.1,.25,.18]),[0,0,1],M('#000000'),6));k.part('battery',e,{zoom:9,n:[0,-1,.2]});
  const out=H.group(A,0,-52,-1.4);out.add(tray());H.put(out,H.plate(H.rr(33,36,2,0,1),.1,M('#3c4144',.6),.02),0,0,6.6);H.put(out,H.box(40,.4,.1,.1,'#000000',.02),0,-24,6.6);k.part('battery',out,{zoom:10,n:[0,0,1]});k.extra('batt',out)}
 /* microphone arm */
 const arm=()=>{const g=new T.Group;g.add(H.lathe([[0,8.6],[6.4,8.6],[7.4,7.8],[7.8,6],[7.8,0]].reverse(),body(),44));H.put(g,H.cyl(5.4,.25,M('#1b1e20',.45)),0,0,8.6);
  g.add(H.loft([[1.2,H.ccw([[-5.4,4],[5.4,4],[4.7,52],[-4.7,52]])],[7,H.ccw([[-5.4,4],[5.4,4],[4.7,52],[-4.7,52]])],[8,H.ccw([[-4.4,4.6],[4.4,4.6],[3.8,51.2],[-3.8,51.2]])]],body())[0]);
  H.put(g,H.plate(H.ccw([[-3,10],[3,10],[2.7,49],[-2.7,49]]),.3,M(master?'#c3211c':'#0a0b0c',.45),.08),0,0,7.9);{const t=H.text('Microphone',2.5,W0,{w:700});t.rotation.z=-Pi/2;H.put(g,t,0,18,8.25)}
  g.add(H.goose([[0,50,4.4],[0,72,4],[0,98,1],[0,126,-5]],1.95,M('#0c0d0e'),k.mat('#1c1f20',{metalness:.4,roughness:.5}),58));const f=H.frame(g,[0,125,-4.8],[1,0,0],[0,.975,-.22]);const n=H.lathe([[0,0],[3,0],[3,3],[0,3]],dk(),24);n.rotation.x=-Pi/2;f.add(n);const c=H.lathe([[0,1.4],[6,1.4],[9.4,3],[11.4,6],[12,10],[12.1,19],[11.8,23],[10,27.4],[6.4,29.8],[0,30.4]],M('#070707',1),44);c.rotation.x=-Pi/2;f.add(c);k.part('mic',f,{zoom:9,n:[0,0,1]});k.part('boom',g,{zoom:15,n:[0,0,1]});return g},W0='#e9edee';
 {const mk=a=>{const p=H.group(A,0,-17,21.6);p.rotation.z=a;p.add(arm());return p};k.extra('up',mk(-1.95),true);k.extra('up',mk(-.1))}
 /* band */
 const cy=52,rx=76.5,ry=72,at=t=>[-Math.cos(t)*rx,cy+Math.sin(t)*ry,0],c1=[],c2=[],c3=[];for(let i=0;i<=26;i++)c1.push(at(-.02+i/26*.5));for(let i=0;i<=60;i++)c2.push(at(.46+i/60*2.1));for(let i=0;i<=34;i++)c3.push(at(2.5+i/34*1.02));
 const st=(p,w,d,mt)=>H.sweep(p.map(q=>[...q,d,w]),[0,0,1],mt,14),B=H.group(root);
 const sl=(p,w,d,mt)=>{const n=p.map((a,i)=>{const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],l=Math.hypot(b[0]-c[0],b[1]-c[1]);return [(b[1]-c[1])/l,-(b[0]-c[0])/l]}),o=p.map((a,i)=>[a[0]-n[i][0]*d,a[1]-n[i][1]*d]),u=p.map((a,i)=>[a[0]+n[i][0]*d,a[1]+n[i][1]*d]),g=H.plate(H.ccw([...o,...u.reverse()]),w,mt,.8);g.position.z=m(-w/2);return g};
 B.add(sl([[-CX-3,44,0],[-CX-2.9,50,0],...c1],19,3,body()));B.add(sl(c2,12.5,1.9,body()));B.add(sl(c2.slice(3,57).map(([x,y])=>[x*.965,cy+(y-cy)*.965]),7,.5,M('#0b0c0d',.8)));k.part('band',B,{zoom:16,n:[0,1,0]});
 const S=H.group(root);S.add(sl(c3,18,3,body()));k.part('slider',S,{zoom:11,n:[.4,0,1]});
 /* pad that curls inwards */
 {const e=c3[c3.length-1],g=H.group(root),P=H.curve([[e[0]+1,e[1]+6,0],[e[0]-1,e[1]-3,0],[e[0]-9,e[1]-13,0],[e[0]-20,e[1]-19,0],[e[0]-32,e[1]-21,0]],40);g.add(H.sweep(P.map((p,i)=>{const t=i/(P.length-1),w=t<.12?9+t/.12*3:t>.8?12*Math.sqrt(Math.max(.02,1-((t-.8)/.2)**2)):12;return [...p,w,4.2]}),[0,0,1],M('#0f1112',.75),24));k.part('rest',g,{zoom:10,n:[0,1,.6]})}
 return root}
function se2Base(k){
 const H=HL(k,1/10),m=H.m,M=se2M(k),root=H.group(null),up=H.group(root,0,-15.25,0),body=()=>M('#121516',.55);up.rotation.x=-Math.PI/2;
 const p=13.3,xs=Array.from({length:8},(_,i)=>(i-3.5)*p),R=(d,r)=>H.rr(135-2*d,64-2*d,r,0,0,10),holes=xs.map(x=>H.rr(8.2,46,1.2,x,1.5,4));
 up.add(H.loft([[0,R(2.4,15)],[2.6,R(1.4,16)],[3,R(0,17)],[17,R(.2,17)],[25.5,R(2.4,15)]],body(),{front:false})[0]);{const t=H.plate(R(2.4,15),4.2,body(),.9,holes);t.position.z=m(25.4);up.add(t);const c=H.plate(R(3,14),16,body(),.05,holes);c.position.z=m(9.4);up.add(c)}
 {const f=H.rr(114,50,6,0,1.5,8),l=[...f,f[0]].map(([x,y])=>[x,y,29.75,.35,.2]);up.add(H.sweep(l,[0,0,1],M('#2c3133',.5),6))}
 {const g=H.group(up);xs.forEach(x=>{H.put(g,H.box(8.2,46,.3,1.2,'#050606',.02),x,1.5,9.4);const c=H.group(g,x,6,9.6);c.add(H.box(3,15,1,.5,'#1b2022',.2));for(let i=0;i<5;i++)H.put(c,H.cyl(.75,1.3,H.gold(),{seg:14}),0,(i-2)*2.6,.9)});k.part('slots',g,{zoom:12,n:[0,0,1]})}
 {const g=H.group(up);xs.forEach(x=>{const s=k.screen(m(1.1),m(2.2),16,(c,w,h)=>{c.fillStyle='#ff9a2e';c.fillRect(0,0,w,h)}),q=H.group(g,x,-27.2,29.7);H.put(q,s,0,0,.06)});k.part('lamps',g,{zoom:12,n:[0,0,1]})}
 for(const s of [1,-1])for(const x of [-29,29]){const f=H.frame(up,[x,s*-32.05,9],[s,0,0],[0,0,1]);f.add(H.box(38,3.6,.3,1.7,'#050606',.05))}
 {const f=H.frame(up,[67.45,0,13],[0,1,0],[0,0,1]),g=H.group(f);g.add(H.box(13,17,.5,1.6,'#0b0e0f',.1));H.put(g,H.usbc(9,3.4),0,-3.6,.5);k.part('dcin',g,{zoom:7,n:[0,0,1]})}
 return root}
