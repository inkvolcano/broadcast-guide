/* 3D model of the RTS BP-319 (a) and BP-351 (b) beltpacks. S = 0.05 units per mm, 88.9 mm wide (manual p. 2).
   Outline, buttons and connectors measured from the line drawings in the maker's data sheet (17.33 px/mm), lengths, grooves, screws and clip from figure 3 and 6 of the manual (isometric), colors from the photos in the data sheet.
   Button end toward +z, y up = side with the grooves, -y = side with the clip. Needs HDParts. */
function BP319Model(k,id){
const T=k.T,S=.05,P=HDParts(k,S),two=id=='b',{cy,bx,rb,rg,put,pl}=P;
const mt=(c,o={})=>new T.MeshPhysicalMaterial({color:P.C(c).convertSRGBToLinear(),reflectivity:.3,metalness:0,roughness:.6,...o});
const BODY=mt('#a3a5a6',{roughness:.75}),KNOB=mt('#4a4c4e'),KEY=mt('#2e3032',{roughness:.5}),GRO=new T.MeshBasicMaterial({color:'#2c2e30'}),HOLE=new T.MeshBasicMaterial({color:'#050505'}),ZINC=k.mat('#cfd4d6',{metalness:.75,roughness:.32}),SILV=k.mat('#c2c4c5',{metalness:.9,roughness:.25}),INS=mt('#17181a'),CLIP=mt('#1c1d1f',{roughness:.45});
const C=k.group(),X=p=>(p-834.5)/17.33,Y=p=>(347.5-p)/17.33,F=55.5,E1=F-9.9,E2=E1-104.5,Z=E2-4.6;
/* outline, clockwise in the drawing = here from the lower right, counterclockwise */
const HW=44.45,TOP=15.95,FL=Y(585),LO=-15.95;
const sec=(d=0)=>{const o=[],arc=(cx,cy,rx,ry,a0,a1,n=9)=>{for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;o.push([cx+Math.cos(a)*(rx-d),cy+Math.sin(a)*(ry-d)])}};
 arc(36.7,-7.2,7.75,8.75,-90,0);arc(35.8,8.4,8.65,7.55,0,90);arc(-35.8,8.4,8.65,7.55,90,180);arc(-35.7,-7.2,8.75,8.75,180,270);o.push([-17.6,FL+d],[19,FL+d]);return o};
const loft=(L,mat)=>{const v=[],ix=[],n=L[0].length;L.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));for(let q=0;q<L.length-1;q++)for(let i=0;i<n;i++){const j=(i+1)%n,b=q*n;ix.push(b+i,b+n+i,b+j,b+n+i,b+n+j,b+j)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=k.mesh(g,mat);m.material=mat.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;return m};
const at=(z,d=0)=>sec(d).map(([x,y])=>[x,y,z]),cap=(z,d,mat=BODY)=>{const m=k.mesh(new T.ShapeGeometry(new T.Shape(sec(d).map(([x,y])=>new T.Vector2(x*S,y*S)))),mat);m.material=mat.clone();m.material.side=T.DoubleSide;m.position.z=z*S;return m};
const cas=g=>C.add(k.part('case',g,{zoom:16}));
/* ---------- extruded middle with its grooves, and the joints ---------- */
{const g=new T.Group,L=E1-E2;g.add(loft([at(E1-.15),at(E2+.15)],BODY));for(const z of [E1,E2])g.add(loft([at(z+.3,.35),at(z-.3,.35)],GRO));
 for(const x of [-33.4,-27.9,-10,10,27.9,33.4])put(g,bx(.9,.14,L-.3,GRO),x,TOP,(E1+E2)/2);
 for(const s of [-1,1])for(const y of [7.2,-6.4])put(g,bx(.14,.9,L-.3,GRO),s*HW,y,(E1+E2)/2);
 for(const x of [-17.6,19])put(g,bx(.9,.14,L-.3,GRO),x,FL,(E1+E2)/2);
 for(const [x,a] of [[-33,-.122],[33.6,.136]]){const y=x<0?LO+(-35.7-x)/(-35.7+17.6)*(FL-LO):LO+(36.7-x)/(36.7-19)*(FL-LO),b=bx(.9,.14,L-.3,GRO);put(g,b,x,y-.02,(E1+E2)/2);b.rotation.z=a}
 cas(g)}
/* side screws and names */
const scr=(r=2.6)=>{const g=new T.Group;put(g,cy(r+.35,.05,HOLE));put(g,cy(r,.35,ZINC,{top:r*.9}));for(const a of [.3,.3+Math.PI/2]){const b=bx(r*1.15,.5,.05,GRO);b.rotation.z=a;put(g,b,0,0,.35)}return g};
for(const s of [1,-1]){const G=k.group(C,s*HW*S,0,0);G.rotation.y=s*Math.PI/2;const u=z=>-s*z,g=new T.Group;for(const z of [E1-5.6,E2+5.6])put(g,scr(),u(z),.4,.02);put(G,k.part('screws',g,{zoom:9,at:[u(E1-5.6)*S,0,0],n:[0,0,1]}),0,0,0);
 const t=(q,h,z)=>{const m=P.text(q,h,{color:'#3a3c3e',w:700});put(G,m,u(z),.4,.06)};t('RTS',4.4,s>0?E1-16:E2+17);t(two?'BP-351':'BP-319',3.2,s>0?E2+18:E1-18)}
/* ---------- button end: rounded piece with the hollow for the knob ---------- */
const kx=X(260),ky=Y(267),PR=11.55;
{const g=new T.Group,b=F-4.6;g.add(loft([at(b),at(E1+.15)],BODY));g.add(cap(b,0));
 const s=sec(0),pt=[],a0=Math.atan2(Y(110)-ky,X(400)-kx),a1=Math.atan2(Y(370)-ky,X(76)-kx)-2*Math.PI*0;
 /* face outline: the hollow replaces the upper left corner */
 const out=s.filter(([x,y])=>!(x<X(400)&&y>Y(365)));let done=false;const arc=[];const A=a0,B=a1;for(let i=0;i<=30;i++){const t=A+(B-A)*i/30;arc.push([kx+Math.cos(t)*PR,ky+Math.sin(t)*PR])}
 for(let i=0;i<out.length;i++){pt.push(out[i]);const n=out[(i+1)%out.length];if(!done&&out[i][1]>15.9&&n[0]<-35){done=true;pt.push([X(400),TOP],...arc,[-HW,Y(365)])}}
 const q=pl(pt,4.6,BODY,1.5);put(g,q,0,0,b);cas(g)}
{const g=new T.Group,h=new T.Group;put(C,cy(10.9,.08,HOLE),kx,ky,F-4.55);g.add(cy(10.45,7,KNOB,{top:10.3}));put(g,cy(10.3,.6,KNOB,{top:9.7}),0,0,7);const b=rb(3.4,12.4,2,1.7,mt('#606365'),.4);b.rotation.z=-1.05;put(g,b,4.3,2.5,7.4);put(C,k.part('vol',g,{turn:1,zoom:7}),kx,ky,F-4.4)}
/* lights */
const light=(key,w,h,px,py,off,round)=>{const g=new T.Group;put(g,round?cy(w/2+.35,.06,HOLE):rb(w+.5,h+.5,.06,.4,HOLE));put(g,round?cy(w/2,.35,mt(off,{roughness:.3})):rb(w,h,.35,.3,mt(off,{roughness:.3}),.08));const s=k.screen(w*S,h*S,48,(c,a,b,st)=>{c.clearRect(0,0,a,b);const v=st.leds&&st.leds[key];if(!v)return;c.fillStyle=v;if(round){c.beginPath();c.arc(a/2,b/2,a*.47,0,7);c.fill()}else c.fillRect(0,0,a,b)});s.material.transparent=true;put(g,s,0,0,.38);put(C,k.part(key,g,{zoom:6}),X(px),Y(py),F+.02)};
const lab=(g,t,x,y,h,z)=>{const m=P.text(t,h,{color:'#d8dadb',w:600,it:1});put(g,m,x,y,z)};
const sq=(pid,px,py,L)=>{const g=new T.Group;put(g,rb(12.6,12.6,.06,.5,HOLE));put(g,rb(12.2,12.2,2.6,.5,KEY,.3),0,0,0);for(const [t,x,y,h] of L)lab(g,t,x,y,h,2.64);put(C,k.part(pid,g,{press:1,zoom:6}),X(px),Y(py),F)};
if(two){light('ch1',2,5.2,555,265,'#566038');light('ch2',2,5.2,555,382,'#566038');sq('chan',690,328,[['Chan',1.1,.2,3],['1',-4.2,4,2.8],['2',-4.2,-3.7,2.8]])}
light('call',2,5.2,848,259,'#4a1218');sq('callb',995,321,[['Call',.2,.2,3.2]]);light('talk',2.9,2.9,1190,231,'#33402f',1);
{const g=new T.Group;put(g,cy(6.9,.06,HOLE));put(g,cy(6.6,2.4,KEY,{top:6.5}));put(g,cy(6.5,.4,KEY,{top:6}),0,0,2.4);lab(g,'Talk',0,0,3.2,2.84);put(C,k.part('talkb',g,{press:1,zoom:6}),X(1331),Y(309),F)}
/* ---------- connector end ---------- */
const G=k.group(C,0,0,Z*S);G.rotation.y=Math.PI;const u=p=>(p-860)/17.33,v=p=>(848.5-p)/17.33;
{const g=new T.Group;g.add(loft([at(E2-.15),at(Z+1),at(Z+.3,.3),at(Z,1)],BODY));g.add(cap(Z,1));cas(g);
 /* raised rim line inside the edge: grey line in the drawing */
 const o=sec(1.45).map(([x,y])=>[-x,y]),i=sec(1.95).map(([x,y])=>[-x,y]);const r=P.holed(P.shape(o.slice().reverse()),[i],.12,GRO,0);put(G,r,0,0,0)}
const port=(pid,g,px,py)=>put(G,k.part(pid,g,{zoom:7}),u(px),v(py),.02),hole=(g,L,ox,oy,r)=>L.forEach(([a,b])=>{put(g,rg(r+.35,r,.1,SILV),(a-ox)/17.33,(oy-b)/17.33,.32);put(g,cy(r,.06,HOLE),(a-ox)/17.33,(oy-b)/17.33,.33)});
{const g=new T.Group;put(g,rg(8.3,7.65,.25,INS));put(g,cy(7.65,.3,INS));hole(g,[[411,691],[303,749],[438,749],[336,811],[403,811]],369,759,.95);port('headset',g,369,759)}
{const g=new T.Group;put(g,cy(7.05,.08,HOLE));put(g,rg(7.35,7,.3,SILV));put(g,cy(6.6,.1,INS),0,0,.05);for(const [a,b] of [[805,727],[725,793],[805,851]])put(g,cy(1.2,1.3,SILV,{top:.8}),(a-802)/17.33,(784-b)/17.33,.1);port('loop',g,802,784)}
{const g=new T.Group;put(g,rg(9.7,6.9,.6,INS));put(g,cy(6.9,.3,INS));hole(g,[[1272,738],[1201,800],[1267,864]],1273,796,1.4);
 put(g,bx(1.6,5.6,.5,INS),10,0,0);const t=pl([[0,3.4],[2.3,3.4],[2.75,0],[2.3,-3.4],[0,-3.4]],1.5,ZINC,.25);put(g,t,9.5,0,.1);port('line',g,1273,796)}
for(const [t,px] of [['HEADSET',405],['LINE',1031]])put(G,P.text(t,2.5,{color:'#1d1f20',w:700}),u(px),v(972),.05);
/* ---------- clip: folded strip, held by two screws, fold toward the buttons ---------- */
{const g=new T.Group,z0=E1-18.5,w=37.6,pr=[[0,0],[-19,0]],B=k.group(C,0,FL*S,0);
 put(g,bx(w,.9,19,CLIP),0,-.5,z0-9.5);const f=k.mesh(new T.CylinderGeometry(1.75*S,1.75*S,w*S,28,1,false),CLIP);f.rotation.z=Math.PI/2;put(g,f,0,-1.75,z0);
 const bl=bx(w,.9,43,CLIP);put(g,bl,0,-3.25+.1,z0-21.5);bl.rotation.x=-.018;const lip=bx(w,.9,5,CLIP);lip.rotation.x=.55;put(g,lip,0,-4.3,z0-45);
 B.add(k.part('clip',g,{zoom:14}));const h=new T.Group,H=k.group(C,0,(FL-.95)*S,0);H.rotation.x=Math.PI/2;for(const x of [-10,10])put(h,scr(2.3),x,z0-9.5,0);put(H,k.part('trim',h,{zoom:7,at:[0,(z0-9.5)*S,.3],n:[0,0,1]}),0,0,0)}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
