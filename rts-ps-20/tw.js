/* Shared housing and parts of the half-rack RTS two-wire units: PS-20, MRT-327 and DSI-2008. S = 0.05 units per mm, all sizes in mm.
   Outline from the dimensioned drawings in the MRT-327 manual (sheets OD6916 and AS6593): front 8.5 in wide, 7.98 in from front to rear panel, raised middle with grooves top and bottom.
   Body 207.9 x 44 mm: size in the PS-20 manual. z = 0 at the face of the front panel. Needs HDParts. */
/* o.dep = other depth; o.case, o.face = other colors for the metal and the plastic front */
function TWKit(k,S=.05,O={}){
const T=k.T,P=HDParts(k,S),{rb,rg,cy,put,C}=P,HOLE=new T.MeshBasicMaterial({color:'#050505'}),m=(c,r=.75)=>P.dark(C(c),r);
const CASE=m(O.case||'#8a8984',.86),FACE=m(O.face||'#918f8b',.84),KNOB=m(O.knob||'#4b5563',.62),BLACK=m('#131416',.6),ZN=k.mat('#a9aaab',{metalness:.75,roughness:.38}),GROOVE=m('#3c3c3a',.9);
const DEP=O.dep||202.7,FW=215.9,FH=43,PD=22,root=k.group(null,0,0,DEP/2*S),bb=(w,h,d,mt)=>rb(w,h,d,.01,mt),X={k,T,S,P,HOLE,m,CASE,FACE,KNOB,BLACK,ZN,DEP,root,bb};
const ccw=(l,cw)=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))==cw?l:l.slice().reverse(),holed=X.holed=(o,h,d,mt,b=0)=>P.holed(P.shape(ccw(o,false)),h.map(l=>ccw(l,true)),d,mt,b);
const circ=X.circ=(x,y,r,n=40)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]),rr=X.rr=(x,y,w,h,r,n=6)=>P.rr(w,h,r,x,y,n);
const lift=X.lift=q=>{q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});return q};
const F=X.F=new T.Group;put(root,F,0,0,0);const B=X.B=new T.Group;B.rotation.y=Math.PI;put(root,B,0,0,-DEP);
let INK='#2a2b2e';X.ink=c=>INK=c;let G=F,Z=0;X.on=(g,z=0)=>{G=g;Z=z};
/* it = slanted letters */
X.tx=(t,h,x,y,o={})=>{const q=lift(P.text(t,h,{color:INK,w:600,...o}));if(o.it)q.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));put(G,q,x,y,Z+.12);return q};
X.path=(p,w=.4)=>{const V=[],I=[];p.forEach((q,i)=>{if(!i)return;const a=p[i-1],dx=q[0]-a[0],dy=q[1]-a[1],l=Math.hypot(dx,dy)||1,e=w/2,n=V.length/3,ux=dx/l*e,uy=dy/l*e;for(const [s,c] of [[-1,a],[1,a],[-1,q],[1,q]]){const f=c==a?-1:1;V.push((c[0]+f*ux-uy*s)*S,(c[1]+f*uy+ux*s)*S,0)}I.push(n,n+2,n+1,n+1,n+2,n+3)});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();const o=k.mesh(g,new T.MeshBasicMaterial({color:INK,side:T.DoubleSide}));o.castShadow=false;put(G,o,0,0,Z+.08);return o};
X.put=(id,g,x,y,o={})=>put(G,id?k.part(id,g,{zoom:4,...o}):g,x,y,Z);
/* front panel: two rounded end caps, middle with holes. cuts = more dark grooves [x] */
X.front=(holes,cuts=[])=>{const g=new T.Group,cap=14.7,mid=184.4;for(const s of [-1,1])put(g,rb(cap,FH,PD,2.6,FACE,1.3),s*(FW-cap)/2,0,-PD);
 put(g,holed(rr(-.05,0,mid,FH,.5,2),holes,3,FACE,.35),0,0,-3);for(const y of [1,-1])put(g,bb(mid-.6,2.6,PD-3,FACE),-.05,y*(FH/2-1.35),-PD);put(g,bb(FW-8,FH-2.4,.3,GROOVE),0,0,-PD);for(const s of [-1,1])put(g,bb(2.4,FH-1.6,PD-1.6,GROOVE),s*92.9,0,-PD);
 for(const x of cuts)put(g,bb(.9,FH-.7,.06,GROOVE),x,0,.01);put(g,bb(mid-1,FH-3,.1,HOLE),0,0,-13);F.add(g);return g};
/* body: section with the raised, grooved middle, extruded to the rear panel */
X.body=(id='case')=>{const L=DEP-PD-1.6,h=22,e=17.7,sl=90.9,w=207.9/2,gr=[...Array(11)].map((_,i)=>(i-5)*16.53),top=[];for(const x of gr.slice().reverse())top.push([x+.45,h],[x+.45,h-.9],[x-.45,h-.9],[x-.45,h]);
 const up=[[w,.35],[w,e-.5],[w-.5,e],[sl+.7,e],[sl,e+.6],[sl,h-.7],[sl-.7,h],...top,[-sl+.7,h],[-sl,h-.7],[-sl,e+.6],[-sl-.7,e],[-w+.5,e],[-w,e-.5],[-w,.35],[-w+.6,.35]],dn=up.slice().map(([x,y])=>[-x,-y]);
 const o=k.ext(P.shape([[w-.6,.35],...up,...dn.filter((_,i)=>i>0)].filter((p,i,a)=>!i||p[0]!=a[i-1][0]||p[1]!=a[i-1][1])),L*S,CASE,0),g=new T.Group;put(g,o,0,0,-DEP+1.6);root.add(k.part(id,g,{zoom:13,at:[0,22*S,-110*S],n:[0,.9,.45]}))};
/* rear panel with ears, holes and its six screws */
X.rear=(holes,screws)=>{const o=[[-90.9,-21.7],[90.9,-21.7],[90.9,-17.3],[103.7,-17.3],[103.7,17.5],[90.9,17.5],[90.9,21.7],[-90.9,21.7],[-90.9,17.5],[-103.7,17.5],[-103.7,-17.3],[-90.9,-17.3]];put(B,holed(o,holes,1.6,CASE,.15),0,0,-1.6);if(holes.length)put(B,bb(176,40,.04,HOLE),0,0,-1.6);
 for(const [x,y,r] of screws)X.phil(B,x,y,0,r||3.2)};
X.phil=(g,x,y,z=0,r=2.6,mt=ZN)=>{const q=new T.Group,d=cy(r,.9,mt,{top:r*.7});q.add(d);const a=bb(r*1.05,r*.24,.05,HOLE),b=bb(r*.24,r*1.05,.05,HOLE),t=.35+(Math.abs(x)*7%1.3);a.rotation.z=b.rotation.z=t;put(q,a,0,0,.9);put(q,b,0,0,.9);put(g,q,x,y,z);return q};
/* knob with a raised line; ang(state) turns it on the practice panel */
X.knob=(id,x,y,ang,o={})=>{const g=new T.Group,q=new T.Group,r=o.r||8.3;put(g,cy(r+.5,.05,HOLE),0,-.2,.02);put(q,cy(r,6.6,KNOB,{seg:64,top:r*.96}),0,0,.2);put(q,cy(r*.96,.9,KNOB,{seg:64,top:r*.85}),0,0,6.8);put(q,rb(1.7,6.2,.7,.8,m(O.mark||'#76828f',.6),.2),0,r*.4,7.6);g.add(q);const s=st=>{q.rotation.z=-ang(st||{})*Math.PI/180};k.screens.push(s);s();X.put(id,g,x,y,{zoom:4,...o.part});return g};
/* light in a slot; col(state) gives a color or nothing */
X.lamp=(id,x,y,w,h,off,col,o={})=>{const g=new T.Group;put(g,rb(w+.5,h+.5,.05,o.r||.2,HOLE),0,0,.01);put(g,rb(w,h,.3,o.r||.15,m(off,.45),.08),0,0,.02);const f=new T.Mesh(new T.PlaneGeometry(w*.92*S,h*.96*S),new T.MeshBasicMaterial({color:'#fff',toneMapped:false}));if(o.r)f.geometry=new T.CircleGeometry(w*.46*S,28);put(g,f,0,0,.36);const s=st=>{const c=col(st||{});f.visible=!!c;if(c)f.material.color.copy(C(c))};k.screens.push(s);s();X.put(id,g,x,y,{zoom:3.4,...o.part});return g};
/* chassis XLR without screws of its own */
X.shell=kind=>{const q=P.xlr(kind);q.remove(q.children[4],q.children[3]);return q};
X.foot=(x,z)=>{const g=cy(5.1,5.3,m('#1b1c1d',.9));g.rotation.x=Math.PI/2;return [g,x,z]};
X.feet=()=>{const g=new T.Group;for(const x of [-83,84])for(const z of [-16,-178]){const [f]=X.foot();put(g,f,x,z>-20?-21.4:-22,z)}root.add(k.part('feet',g,{zoom:9,at:[-83*S,-24*S,-16*S],n:[-.3,-.2,1]}));k.extra('feet',g)};
X.done=()=>{for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)};
return X}
