/* 3D model of the RTS AP-1800 access point. S = 0.045 units per mm. x = right seen from the front, y = up from the bottom plate, z = to the front.
   All places are measured from the line drawings in the maker's data sheet (top, front, bottom, rear), finish from its photos. Needs HDParts. */
function AP1800Model(k){
const T=k.T,S=.045,P=HDParts(k,S),{rb,rg,cy,put,C}=P,HOLE=new T.MeshBasicMaterial({color:'#050505'}),m=(c,r=.7)=>P.dark(C(c),r);
const CASE=m('#212223',.85),PAN=m('#232425',.88),ANT=m('#1a1b1c',.75),NICK=k.mat('#707274',{metalness:.9,roughness:.32}),SILV=k.mat('#7e8082',{metalness:.85,roughness:.4}),BLK=m('#0c0d0e',.6),INK='#c9cbcc',PG=m('#868686',.85),PG2=m('#6a6a6a',.85);/* PG: plain gray for the underside, whose colours no source shows */
const root=k.group(null,0,-1.9,0),bb=(w,h,d,mt)=>rb(w,h,d,.01,mt);
const pl=(pts,d,mt,b=0)=>k.plate(pts.map(p=>p.map(v=>v*S)),d*S,mt,b*S),holed=(o,h,d,mt,b=0)=>P.holed(P.shape(o),h.map(l=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))?l:l.slice().reverse()),d,mt,b);
const arc=(cx,cy0,r,a0,a1,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a0+(a1-a0)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cy0+Math.sin(t)*r]}),circ=(x,y,r)=>arc(x,y,r,0,350,27);
const lift=q=>{q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});return q},label=(t,h,o={})=>lift(P.text(t,h,{color:INK,...o}));
const F=new T.Group;put(root,F,0,0,64.6);/* front plate */
/* ---------- folded metal case ---------- */
{const g=new T.Group,W=79.2,t=1.6,H=38.4,one=s=>s;
 const o=[[80.3,.9],...arc(80.1,2,1.1,-90,-180,5).map(([x,y])=>[x+.2,y]),...arc(W-2.4,H-2.4,2.4,0,90,8),...arc(-W+2.4,H-2.4,2.4,90,180,8),...arc(-80.1,2,1.1,0,-90,5).map(([x,y])=>[x-.2,y]),[-80.3,.9],[-80.3,0],...arc(-80.1,2.4,2.4,-90,0,5),...arc(-W+2.4,H-2.4,.8,180,90,5),...arc(W-2.4,H-2.4,.8,90,0,5),...arc(80.1,2.4,2.4,180,270,5),[80.3,0]];
 put(g,pl(o,130,CASE,0),0,0,-65);
 /* mounting flanges with two round holes and one long hole each */
 for(const s of [1,-1]){const f=[[80,-65],...arc(91.2,-59,6,-90,0,7),...arc(91.2,59,6,0,90,7),[80,65]].map(([x,y])=>[x*s,y]),h=[circ(s*89,38,3.75),circ(s*89,-38,3.75),[...arc(s*89,12.75,3.75,0,180,12),...arc(s*89,-12.75,3.75,180,360,12)]];const q=holed(f,h,.9,CASE);q.rotation.x=-Math.PI/2;put(g,q,0,0,0)}
 /* rear wall, bent down from the top */
 {const q=pl([[-66,0],[-66,H-1.9],...arc(-64.1,H-1.9,1.9,180,90,6),[-63,H],[-63,H-1.4],[-64.4,H-1.9],[-64.4,0]],155,CASE,0);q.rotation.y=-Math.PI/2;put(g,q,77.5,0,0)}
 const h=new T.Group;h.add(g);root.add(k.part('case',h,{zoom:15,at:[0,H*S,22*S],n:[0,.55,.83]}));
 const b=new T.Group;put(b,bb(155.2,1.5,129,PG),0,.85,-64.5);root.add(b);
 const fp=new T.Group;put(fp,bb(154.8,35.5,1.4,PAN),0,17.9,-1.4);put(fp,bb(155.6,1.5,1,BLK),0,36.2,-2.6);F.add(fp);
 /* inside is dark */
 put(root,bb(152,34,126,HOLE),0,19,-63.6)}
/* screws */
const scr=(p,x,y,z,mt,rx=0,ry=0)=>{const g=new T.Group;g.add(cy(2.9,.35,mt||m('#1c1d1e',.5),{top:2.7}));const st=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,q=2.9*(.42+.1*Math.cos(a*6));st.push([Math.cos(a)*q,Math.sin(a)*q])}put(g,pl(st,.05,HOLE),0,0,.36);g.rotation.set(rx,ry,0);put(p,g,x,y,z)};
for(const s of [1,-1]){scr(root,s*60.3,38.4,55.6,SILV,-Math.PI/2);scr(root,s*50.7,6.1,-66,0,0,Math.PI);for(const z of [51,-50])scr(root,s*79.2,6,z,0,0,s*Math.PI/2)}
/* ---------- print on the top ---------- */
{const U=new T.Group;U.rotation.x=-Math.PI/2;put(root,U,0,38.4,0);const q=label('RTS',46,{w:900});put(U,q,0,1,.12);const bx3=new T.Box3().setFromObject(q),w=(bx3.max.x-bx3.min.x)/S;q.scale.x*=Math.min(1.45,97/w);
 const cv=new T.CatmullRomCurve3([[29.2,65],[29.3,59],[30.6,51.5],[33.6,45],[37,41],[40.6,37.9],[45,33.3],[49.5,27.3],[53.8,19.2],[56.4,10],[57.2,0]].map(([x,y])=>new T.Vector3(x,y,0)),false,'centripetal').getPoints(60).map(p=>[p.x,p.y]),L=[...cv,...cv.slice(0,-1).reverse().map(([x,y])=>[x,-y])];
 for(const s of [1,-1]){const V=[],X=[];L.forEach(([x,y],i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);for(const e of [-.38,.38])V.push(s*(x-dy/l*e)*S,(y+dx/l*e)*S,0);if(i){const j=2*i;X.push(j-2,j-1,j,j-1,j+1,j)}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(X);g.computeVertexNormals();const o=k.mesh(g,new T.MeshBasicMaterial({color:INK,side:T.DoubleSide}));o.castShadow=false;put(U,o,0,0,.12)}}
/* ---------- front ---------- */
const con=(id,g,x,y,o={})=>put(F,k.part(id,g,{zoom:5,...o}),x,y,0),nl=(t,h,x,y,o)=>put(F,label(t,h,{w:700,...o}),x,y,.12),ln=(w,h,x,y)=>put(F,P.flat(bb(w,h,.04,P.ink(INK))),x,y,.06);
{const q=label('RTS',11.4,{w:900});put(F,q,-62.2,30.4,.12);const b=new T.Box3().setFromObject(q);q.scale.x*=Math.min(1.5,24.4/((b.max.x-b.min.x)/S))}nl('ROAMEO',4.5,66.4,32.7,{w:900});
{const g=new T.Group;g.add(cy(5.9,.5,NICK));const h=cy(5.7,1.9,NICK,{seg:6});h.rotation.z=Math.PI/6;put(g,h,0,0,.5);put(g,rg(4,2.9,6,NICK),0,0,1);put(g,rg(4.15,3.9,.5,SILV),0,0,6.3);put(g,cy(2.9,.2,HOLE),0,0,1.6);put(g,cy(.95,4.6,SILV,{top:.8}),0,0,1.6);con('dc',g,-40.4,23.6)}
nl('POWER',3.9,-33,14.4);nl('12V',3.4,-38.1,9.9);nl('1.5A',3.4,-28,9.9);
{const c=(x,t)=>{put(F,P.flat(rg(1.45,1.15,.04,P.ink(INK))),x,5.8,.06);if(t!='c')ln(1.3,.28,x,5.8);if(t=='+')ln(.28,1.3,x,5.8)};c(-38,'-');c(-32.8,'c');c(-27.8,'+');put(F,P.flat(cy(.62,.04,P.ink(INK))),-32.8,5.8,.06);ln(2.3,.28,-35.4,5.8);ln(3.4,.28,-30.9,5.8)}
{const g=new T.Group;put(g,rg(1.75,1.45,.2,HOLE),0,0,-.02);const d=k.mesh(new T.SphereGeometry(1.45*S,22,10,0,6.2832,0,Math.PI/2),m('#5d6467',.3));d.rotation.x=Math.PI/2;d.scale.y=.4;g.add(d);const s=k.screen(9*S,9*S,96,(G,a,b,st)=>{G.clearRect(0,0,a,b);const c=st&&st.leds&&st.leds.power;if(!c)return;const q=G.createRadialGradient(a/2,b/2,2,a/2,b/2,a/2);q.addColorStop(0,c);q.addColorStop(.31,c);q.addColorStop(.42,c+'60');q.addColorStop(1,c+'00');G.fillStyle=q;G.fillRect(0,0,a,b)});s.material.transparent=true;s.material.depthWrite=false;put(g,s,0,0,.75);con('power',g,-27.8,20.3)}
{const g=new T.Group;put(g,rg(1.95,1.65,.2,HOLE),0,0,-.02);put(g,cy(1.62,.5,m('#6d6f70',.6),{top:1.5}),0,0,-.1);con('reset',g,-15.1,19.2,{press:1})}nl('RESET',3.3,-14.7,14.5);
/* two network connectors in one metal shell, with a small light on each side of each opening */
{const g=new T.Group,cx=14.7,cy0=22.6,X=x=>x-cx,Y=y=>y-cy0,r=(a,b,c,d)=>[[X(a),Y(b)],[X(c),Y(b)],[X(c),Y(d)],[X(a),Y(d)]];
 const op=x=>[[x+0,18.7],[x+2.7,18.7],[x+2.7,17.2],[x+3.8,17.2],[x+3.8,16],[x+8,16],[x+8,17.2],[x+9.2,17.2],[x+9.2,18.7],[x+12,18.7],[x+12,25.6],[x,25.6]].map(([a,b])=>[X(a),Y(b)]);
 put(g,bb(32.8,15.2,.12,HOLE),0,0,-.02);put(g,holed(r(-1.3,15.4,30.7,29.8),[op(1.7),op(15.7)],.8,SILV),0,0,.05);put(g,bb(31.4,13.8,.05,HOLE),0,0,.06);
 for(const x of [1.7,15.7])for(let i=0;i<8;i++)put(g,bb(.45,3.6,.12,P.GOLD),X(x+1.8+i*1.2),Y(21.9),.13);
 const lp=[[.3,3.7],[11.6,14.6],[15,18],[25.5,28.7]],ids=['n1','n2','n3','n4'];lp.forEach(([a,b],i)=>{put(g,bb(b-a,1.7,.12,m('#6d6e66',.6)),X((a+b)/2),Y(17),.83)});con('eth',g,cx,cy0,{zoom:6})}
ln(.28,7.4,-3.2,13.7);ln(.28,7.4,33.5,13.7);ln(9.7,.28,1.6,10);ln(8.9,.28,29.1,10);nl('ETHERNET',3.6,15.1,10);
/* slot for a fibre module */
{const g=new T.Group;put(g,bb(15.8,10.6,.12,HOLE),0,0,-.02);put(g,P.fr(14.8,9.8,1,.6,.7,SILV),0,0,.05);put(g,bb(13.6,8.6,.05,HOLE),0,0,.1);put(g,pl([[-6.8,-4.3],[6.8,-4.3],[5,-2.2],[-5,-2.2]],.04,m('#3c3e40',.6)),0,0,.17);for(const x of [-3.6,0,3.6]){put(g,bb(.35,2,.05,HOLE),x-.7,-3.2,.23);put(g,bb(.35,2,.05,HOLE),x+.7,-3.2,.23)}put(g,bb(4.6,.7,.5,SILV),0,4.5,.7);con('sfp',g,47.8,24.8)}nl('OPTICAL',3.4,48.2,16.4);
/* ---------- aerials on the back, with a joint that bends ---------- */
const ants=[];
for(const s of [1,-1]){const x=s*59,y=21.7,g=new T.Group;/* screw collar and washer */
 const w=cy(7.2,.8,m('#141516',.8));put(g,w,0,0,0);for(let i=0;i<40;i++){const a=i/40*6.2832,b=bb(.5,.35,.8,BLK);b.rotation.z=a;put(g,b,Math.cos(a)*7.2,Math.sin(a)*7.2,0)}
 put(g,cy(6.35,12,ANT),0,0,.9);for(let i=0;i<30;i++){const a=i/30*6.2832,b=bb(.3,.3,5,BLK);b.rotation.z=a;put(g,b,Math.cos(a)*6.3,Math.sin(a)*6.3,1.4)}put(g,bb(6.2,8.4,5,ANT),0,0,12.8);
 const h=new T.Group;const pr=[[0,-6.4],[5.6,-6.4],[6.35,-5.8],[6.3,11.3],[5.35,33.8],[4.95,34],[4.95,34.6],[5.3,34.8],[5.25,35.9],[4.9,36],[4.9,36.7],[5.25,36.9],[5.2,38],[4.85,38.1],[4.85,38.6],[5.05,38.9],[3.65,68.4],[2.85,69.3],[2.85,98],[2.6,98.1],[2.6,98.6],[2.85,98.7],[2.85,99.4],[2.6,99.5],[2.6,99.9],[2.85,100],[2.85,102.4],...arc(0,102.4,2.85,0,90,6)].map(p=>new T.Vector2(Math.max(0,p[0])*S,p[1]*S));
 const l=k.mesh(new T.LatheGeometry(pr,36),ANT);h.add(l);for(const q of [1,-1]){const c=cy(1.1,.12,BLK);c.rotation.y=q*Math.PI/2;put(h,c,q*6.33,0,0)}put(g,h,0,0,19.5);ants.push(h);
 g.rotation.y=Math.PI;put(root,k.part('ant',g,{zoom:15,at:[0,9*S,19.5*S],n:[0,0,1],az:.3}),x,y,-66)}
/* ---------- underside ---------- */
{const N=new T.Group;N.rotation.x=Math.PI/2;put(root,N,0,.1,0);for(const [x,y] of [[60.7,44.3],[-60.7,44.3],[60.7,-44.3],[-60.7,-44.3]]){const h=cy(2.75,.35,PG2,{seg:6});put(N,h,x,y,0);put(N,cy(1.95,.05,HOLE),x,y,.36)}
 const g=new T.Group;for(const [x,y] of [[15,10],[15,-20],[-15,-20]]){put(g,rg(2.75,2.3,.12,PG2),x,y,0);put(g,rg(2.3,1.45,.3,PG2),x,y,0);put(g,cy(1.45,.05,HOLE),x,y,.02)}['COLOURS OF THIS SIDE','NOT CONFIRMED'].forEach((t,i)=>put(N,label(t,6,{color:'#ffffff',w:700}),0,46-i*9,.1));N.add(k.part('clamp',g,{zoom:7,at:[15*S,-13*S,0]}))}
{const g=new T.Group;for(const s of [1,-1]){const h=new T.Group;for(const z of [38,-38])put(h,rg(4.6,3.75,.15,m('#2a2b2c',.7)),0,-z,0);h.rotation.x=-Math.PI/2;put(root,k.part('flange',h,{zoom:8,at:[0,0,0],n:[0,.8,.6]}),s*89,.92,0)}}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position);
return {fold:v=>ants.forEach(h=>h.rotation.x=v*Math.PI/2)};
}
