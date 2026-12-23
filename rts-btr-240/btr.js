/* 1-unit case and connectors for the BTR-240, made from rts-btr-800/btr.js. S = 0.025 units per mm, all sizes in mm. x = right as you look at that side, y = up from the middle.
   191 mm deep (manual); the case behind the panel is 407 mm wide: measured on the maker's photo, and the drawing of the back gives the right size for its XLR sockets at that width. Needs HDParts. */
function BTRKit(k,S=.025){
const T=k.T,P=HDParts(k,S),{rb,rg,cy,put,C}=P,HOLE=new T.MeshBasicMaterial({color:'#050505'}),m=(c,r=.7)=>P.dark(C(c),r);
const BODY=m('#1c1d1f',.78),PLATE=m('#1a1b1d',.82),KEY=m('#0c0d0e',.6),NICK=k.mat('#77777a',{metalness:.85,roughness:.35}),ZN=k.mat('#8b8c8e',{metalness:.75,roughness:.4}),GREY=m('#56585a',.6),WHT=m('#a9aaa8',.6);
const DEP=191,root=k.group(null,0,0,DEP/2*S),bb=(w,h,d,mt)=>rb(w,h,d,.01,mt),X={k,T,S,P,HOLE,m,BODY,PLATE,KEY,NICK,ZN,GREY,WHT,DEP,root,bb};
const pl=X.pl=(pts,d,mt,b=0)=>k.plate(pts.map(p=>p.map(v=>v*S)),d*S,mt,b*S),ccw=(l,cw)=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))==cw?l:l.slice().reverse(),holed=X.holed=(o,h,d,mt,b=0)=>P.holed(P.shape(ccw(o,false)),h.map(l=>ccw(l,true)),d,mt,b);
const circ=X.circ=(x,y,r,n=32)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]),rr=X.rr=(x,y,w,h,r,n=6)=>P.rr(w,h,r,x,y,n);
const lift=q=>{q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});return q};X.lift=lift;
/* front: z = 0 at the face of the panel, back: z = 0 at the rear wall, already turned around */
const F=X.F=new T.Group;put(root,F,0,0,0);const B=X.B=new T.Group;B.rotation.y=Math.PI;put(root,B,0,0,-DEP);
let INK='#ddd3ac';X.ink=c=>INK=c;let G=F,Z=0;X.on=(g,z)=>{G=g;Z=z};
X.tx=(t,h,x,y,o={})=>{const q=lift(P.text(t,h,{color:INK,w:600,...o}));put(G,q,x,y,Z+.12);return q};X.ln=(w,h,x,y)=>put(G,P.flat(bb(w,h,.03,P.ink(INK))),x,y,Z+.05);
X.path=(p,w=.4)=>{const V=[],I=[];p.forEach((q,i)=>{if(!i)return;const a=p[i-1],dx=q[0]-a[0],dy=q[1]-a[1],l=Math.hypot(dx,dy)||1,e=w/2,n=V.length/3,ux=dx/l*e,uy=dy/l*e;for(const [s,c] of [[-1,a],[1,a],[-1,q],[1,q]]){const f=c==a?-1:1;V.push((c[0]+f*ux-uy*s)*S,(c[1]+f*uy+ux*s)*S,0)}I.push(n,n+2,n+1,n+1,n+2,n+3)});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();const o=k.mesh(g,new T.MeshBasicMaterial({color:INK,side:T.DoubleSide}));o.castShadow=false;put(G,o,0,0,Z+.08);return o};
X.put=(id,g,x,y,o={})=>put(G,id?k.part(id,g,{zoom:4,...o}):g,x,y,Z);
/* front panel with rack slots and recessed windows; win = [x0,x1,y0,y1] */
X.front=(wins,holes,screws,sy=16.6)=>{const slots=[[-232.9,sy],[-232.9,-sy],[232.9,sy],[232.9,-sy]].map(([x,y])=>rr(x,y,10.2,6.8,3.3,8)),H=43.7;
 const o=holed(rr(0,0,482.6,H,.6,3),[...slots,...wins.map(([a,b,c,d])=>rr((a+b)/2,(c+d)/2,b-a,d-c,2.4,6)),...holes],2.6,BODY,.3);put(F,o,0,0,-2.6);
 for(const [a,b,c,d] of wins){put(F,rb(b-a+4,d-c+3,.8,1,PLATE,0),(a+b)/2,(c+d)/2,-2.45)}
 for(const [x,y] of screws)X.phil(F,x,y,0,2.75,m('#29292b',.45))};
X.WZ=-1.65;
X.phil=(g,x,y,z,r=2.45,mt=ZN)=>{const q=new T.Group,d=cy(r,.7,mt,{top:r*.72});q.add(d);const a=bb(r*1.05,r*.24,.05,HOLE),b=bb(r*.24,r*1.05,.05,HOLE),t=.35+(x*7%1.3);a.rotation.z=b.rotation.z=t;put(q,a,0,0,.7);put(q,b,0,0,.7);put(g,q,x,y,z);return q};
/* case: sides, top, bottom and the rear wall with its holes */
X.chassis=slots=>{const W=407,H=41,t=1.5,D=DEP-2.6,g=new T.Group;put(g,bb(W,t,D,BODY),0,H/2-t/2,-DEP);put(g,bb(W,t,D,BODY),0,-H/2+t/2,-DEP);put(g,bb(t,H-.02,D,BODY),W/2-t/2,0,-DEP);put(g,bb(t,H-.02,D,BODY),-W/2+t/2,0,-DEP);
 root.add(k.part('case',g,{zoom:17,at:[0,H/2*S,-DEP*.42*S],n:[0,.8,.6]}));const r=holed(rr(0,0,W-3,H-3,.2,2),slots,1.2,BODY,0);put(B,r,0,0,-1.4);put(root,bb(W-4,H-4,.2,HOLE),0,0,-DEP+4)};
/* small round button in a dark ring */
X.btn=(id,x,y,o={})=>{const g=new T.Group,r=o.r||2.45;put(g,cy(r+.5,.05,HOLE),0,0,.02);put(g,cy(r,o.h||1.5,o.mt||KEY,{top:r*.93}),0,0,0);X.put(id,g,x,y,{press:1,...o.part});return g};
/* light: glows in state.leds[key] */
X.led=(id,key,x,y,o={})=>{const r=o.r||2.25,g=new T.Group;put(g,cy(r+.3,.05,HOLE),0,0,.02);const d=k.mesh(new T.SphereGeometry(r*S,24,10,0,6.2832,0,Math.PI/2),m(o.c||'#5d5e63',.35));d.rotation.x=Math.PI/2;d.scale.y=.4;g.add(d);const w=r*5.4,s=k.screen(w*S,w*S,96,(c,a,b,st)=>{c.clearRect(0,0,a,b);const q=st&&st.leds&&st.leds[key];if(!q)return;const e=c.createRadialGradient(a/2,b/2,1,a/2,b/2,a/2);e.addColorStop(0,q);e.addColorStop(.36,q);e.addColorStop(.44,q+'58');e.addColorStop(1,q+'00');c.fillStyle=e;c.fillRect(0,0,a,b)});s.material.transparent=true;s.material.depthWrite=false;put(g,s,0,0,r*.4+.12);X.put(id,g,x,y,o.part);return g};
/* small level control with a flat side and a slot, as pictured */
X.trim=(id,x,y)=>{const g=new T.Group;put(g,cy(3.15,.05,HOLE),0,0,.02);put(g,cy(2.75,3.2,WHT,{top:2.6}),0,0,0);put(g,bb(2,2.4,3.1,WHT),0,-2.5,0);put(g,bb(.65,5.4,.06,m('#3a3b3c')),0,-.9,3.2);g.rotation.z=.04;X.put(id,g,x,y,{turn:1});return g};
/* plastic jack for a modular plug */
X.rj=(w,n)=>{const g=new T.Group,H=14.6,a=n>6?5.5:4.2,o=[[-a,2.2],[-a+1.2,3.3],[-2,3.3],[-2,5.6],[2,5.6],[2,3.3],[a-1.2,3.3],[a,2.2],[a,-5],[-a,-5]];put(g,bb(w+.9,H+.8,.05,HOLE),0,0,.02);put(g,holed(rr(0,0,w,H,.3,2),[o],1.6,GREY),0,0,.05);put(g,bb(a*2,10.6,.05,HOLE),0,.3,.06);for(let i=0;i<n;i++)put(g,bb(.42,4.8,.1,k.mat('#a98a45',{metalness:.9,roughness:.35})),(i-(n-1)/2)*1.02,-1.6,.12);return g};
/* two-way socket for a screw plug */
X.relay=()=>{const g=new T.Group;put(g,bb(12.2,9,.06,HOLE),0,0,.02);put(g,bb(3.6,1.6,.06,HOLE),0,5,.02);put(g,P.fr(11.6,8.4,1.2,1,.3,KEY),0,0,.05);for(const x of [-2.4,2.4]){put(g,rg(2.2,1.7,.8,KEY),x,-.6,.05);put(g,cy(.5,1.2,NICK),x,-.6,.1)}return g};
/* chassis XLR, mounted from behind, with its two screws */
X.shell=kind=>{const q=P.xlr(kind);q.remove(q.children[4],q.children[3]);return q};X.xlr=kind=>{const g=new T.Group;g.add(X.shell(kind));X.phil(g,-9.8,9.9,0);X.phil(g,9.8,-9.9,0);return g};
X.tnc=()=>{const g=new T.Group,h=cy(8.7,1.8,NICK,{seg:6});h.rotation.z=.5;g.add(h);put(g,cy(7.4,.9,ZN),0,0,1.8);for(let i=0;i<11;i++)put(g,rg(i%2?5.25:5.55,4.2,.65,NICK),0,0,2.7+i*.65);put(g,cy(4.2,.1,GREY),0,0,3);put(g,cy(2.6,5,m('#c9c5b8',.6)),0,0,3);put(g,rg(.9,.45,.6,P.GOLD),0,0,8);put(g,cy(.45,.05,HOLE),0,0,8.02);return g};
/* supplied half-wave antenna, after the drawings in the manual. They break it off in two places because its length is not given; so does this one. */
X.ant=()=>{const g=new T.Group,M=m('#17181a',.6),arm=new T.Group,a=new T.Group,z=40;put(arm,rg(9.4,7.9,11,X.NICK),0,0,1);for(let i=0;i<20;i++){const q=bb(.9,.5,10,ZN);q.rotation.z=i/20*6.2832+Math.PI/2;put(arm,q,Math.cos(i/20*6.2832)*9.4,Math.sin(i/20*6.2832)*9.4,1.5)}put(arm,cy(7.6,z-10,M),0,0,10);for(const q of [15,20,24])put(arm,cy(8,1,X.GREY),0,0,q);g.add(arm);
 const up=(r,y,h,t)=>{const c=cy(r,h,M,{top:t});c.rotation.x=0;const q=new T.Group;q.add(c);q.rotation.x=-Math.PI/2;put(a,q,0,y,0);return q};const cut=(r,y)=>{for(const s of [0,3.4]){const d=k.mesh(new T.CylinderGeometry(r*S,r*S,.5*S,32),X.GREY);d.rotation.z=.35;put(a,d,0,y+s,0)}};
 const D=k.mesh(new T.SphereGeometry(8.6*S,28,18),M);D.scale.y=.5;put(a,D,0,-10,0);up(8.6,-10,56);for(const y of [15,18.5])up(8.85,y,1.4);cut(8.8,47);up(8.6,50.5,28);up(8.6,78.5,29,3.6);up(3.6,107.5,34);cut(3.8,142.5);up(3.6,146,26);up(4.8,172,16);for(const y of [176,179])up(5,y,1);put(g,a,0,0,z);return g};
/* mains inlet, earth pin up */
X.iec=()=>{const g=new T.Group,o=[[-11.6,-6.6],[-11.6,3.6],[-7.2,8],[7.2,8],[11.6,3.6],[11.6,-6.6],[10.6,-7.8],[-10.6,-7.8]];g.add(holed(rr(0,0,30,21.6,3,6),[o.map(([x,y])=>[x,y+.2])],2.2,m('#131415',.5)));put(g,bb(25,17.4,.05,HOLE),0,0,.05);for(const [x,y] of [[0,2.8],[-6.9,-3],[6.9,-3]])put(g,bb(1.9,4,2,NICK),x,y,.1);return g};
/* rocker, top pressed in = on */
X.rocker=()=>{const g=new T.Group;put(g,P.fr(15.2,21.6,1.2,2.1,.8,KEY),0,0,.05);put(g,bb(11.6,18,.05,HOLE),0,0,.05);const r=new T.Group,b=rb(9.8,15.6,5,.8,m('#2c2b2e',.45),.5);put(r,b,0,0,-2.6);r.rotation.x=-.2;put(g,r,0,.4,1);return g};
X.done=()=>{for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)};
return X}
