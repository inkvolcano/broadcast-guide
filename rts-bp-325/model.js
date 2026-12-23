/* 3D model of the RTS BP-325 beltpack, black (blk) and gray (gry).
   Scale: S = 0.05 units per mm. 95.25 mm (3.75 in) wide, 127 mm long.
   Outline and positions measured from figure 1 of the manual (p. 4) and the maker's photos: the black one from the front corner and square on
   the connector panel, the gray one from the data sheet. x right, y up and z toward you when you look at the buttons. Needs HDParts. */
function BP325Model(k,id){
const T=k.T,S=.05,P=HDParts(k,S),gry=id=='gry',{cy,bx,rb,rg,put}=P;
const mt=(c,o)=>new T.MeshPhysicalMaterial({color:c.clone().convertSRGBToLinear(),reflectivity:.35,...o});
const BODY=gry?mt(P.C('#aeb0b1'),{metalness:0,roughness:.55}):P.dark(P.C('#17181a'),.62),PLATE=BODY,BTN=gry?mt(P.C('#2d4384'),{metalness:0,roughness:.5}):P.dark(P.C('#232527'),.7),KNOB=mt(P.C(gry?'#54585b':'#7a7e80'),{metalness:0,roughness:.6}),TAB=mt(P.C('#8f9294'),{metalness:0,roughness:.5}),CLIP=P.dark(P.C(gry?'#2a2c2f':'#141517'),.5),
 HOLE=new T.MeshBasicMaterial({color:'#040404'}),INK=P.dark(P.C('#121315'),.5),SEAM=new T.MeshBasicMaterial({color:gry?'#3a3c3e':'#020202'}),SILV=k.mat('#c2c4c5',{metalness:.9,roughness:.25}),INS=mt(P.C('#8b9092'),{metalness:0,roughness:.6}),ZINC=k.mat('#cfd4d6',{metalness:.75,roughness:.32}),PRT=gry?'#33457f':'#8d8ca0';
const C=k.group(),HW=47.6,Tp=18.9,F=63.5;
const loft=(L,mat)=>{const g=new T.Group,n=L[0].length;let a=0;for(let e=1;e<=L.length;e++)if(e==L.length||L[e]===L[e-1]){if(e-a>1){const R=L.slice(a,e),v=[],ix=[];R.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));for(let q=0;q<R.length-1;q++)for(let i=0;i<n;i++){const j=(i+1)%n,b=q*n;ix.push(b+i,b+j,b+n+i,b+n+i,b+j,b+n+j)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();const m=k.mesh(ge,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;g.add(m)}a=e}return g};
/* ---------- cross section: a box with cut corners and a deeper middle at the bottom ---------- */
const COR=[[47.6,-11.5],[47.5,-13],[47,-14.3],[45.8,-15.5],[44.2,-17],[42.7,-18.1],[41.2,-18.75],[39.5,-18.9]],XS=[];for(let x=38;x>=-38;x-=1)XS.push(x);
const K1=[-20.9,-8.16,16],K2=[10.65,-8.16,16.1],smo=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const bRear=x=>-Tp-5.2*smo((29.8-Math.abs(x+4.9))/8.6),bFront=x=>{let y=-Tp;for(const [cx,cy,r] of [K1,K2]){const d=Math.abs(x-cx);if(d<r)y=Math.min(y,cy-Math.sqrt(r*r-d*d))}if(x>K1[0]&&x<K2[0])y=K1[1]-K1[2];return y};
/* q = extra depth of the flat bottom, f = 0 connector end, 1 button end, u = how far the top stands up */
const sec=(q=0,f=0,u=0)=>{const R=[[39.5,Tp+u],[41.8,Tp-1.2+u*.9],[46.2,Tp-5.2+u*.4],[47.2,Tp-6.6],[47.6,Tp-8.4]],bot=[...COR.map(([x,y])=>[x,y-q*Math.min(1,(-y-11.5)/3+.4)]),...XS.map(x=>[x,Math.min(-Tp-q,bRear(x)*(1-f)+bFront(x)*f)]),...COR.slice().reverse().map(([x,y])=>[-x,y-q*Math.min(1,(-y-11.5)/3+.4)])];
 return [...R,...bot,...R.slice().reverse().map(([x,y])=>[-x,y])]};
const at=(o,z,d=0)=>o.map(([x,y])=>[x*(1-d/HW),y>0?y-d*Math.min(1,y/12):y+d*Math.min(1,-y/12),z]);
const capz=(o,z,mat)=>{const m=k.mesh(new T.ShapeGeometry(new T.Shape(o.map(([x,y])=>new T.Vector2(x*S,y*S)))),mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.position.z=z*S;return m};
/* ---------- case ---------- */
const zc=-F+14,R0=sec(0,0);
{const g=new T.Group,e=[at(R0,-F,1.1),at(R0,-F+.3,.5),at(R0,-F+1.1,0),at(R0,zc-.25,0)];g.add(loft(e,BODY));g.add(loft([at(R0,zc-.4,.45),at(R0,zc+.4,.45)],SEAM));g.add(capz(at(R0,0,1.1).map(p=>[p[0],p[1]]),-F,BODY));C.add(k.part('case',g,{zoom:17}))}
{const g=new T.Group,L=[[zc+.25,.2,0,0],[-20,1.9,0,0],[15,3.6,0,0],[44,5,0,0],[51,5,.3,0],[54.5,3,.8,.2],[57.6,.4,1,.8]].map(([z,q,f,u])=>at(sec(q,f,u),z,0));g.add(loft(L,BODY));
 /* joint between the case and its bottom cover: along both sides, up at the button end */
 for(const s of [1,-1]){const pts=[[zc,-9.6],[40,-11.6],[51,-3.6]];for(let i=0;i<2;i++){const [a,b]=[pts[i],pts[i+1]],dz=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dz,dy),m=bx(.12,.55,l+.4,SEAM);m.rotation.x=-Math.atan2(dy,dz);put(g,m,s*47.6,(a[1]+b[1])/2,(a[0]+b[0])/2)}}
 C.add(k.part('case',g,{zoom:17}))}
/* ---------- button end: rim, raised side parts, channel for the talk buttons ---------- */
const fo=sec(0,1,.9),Z0=60.6,Zf=63.5;
{const g=new T.Group;g.add(loft([at(fo,57.4,.5),at(fo,58,.5)],SEAM));g.add(loft([at(fo,57.9,0),at(fo,Z0-.6,0),at(fo,Z0,.6)],BODY));g.add(capz(at(fo,0,.6).map(p=>[p[0],p[1]]),Z0,BODY));
 const arc=(c,a0,a1,n=26)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [c[0]+Math.cos(a)*c[2],c[1]+Math.sin(a)*c[2]]}),A=(c,x,y)=>Math.atan2(y-c[1],x-c[0]);
 const top=Tp+.9,L=[[-34.3,top],[-39.5,top],[-41.8,Tp-.4],[-46.2,Tp-4.9],[-47.2,Tp-6.6],[-47.6,Tp-8.4],...COR.map(([x,y])=>[-x,y]),[-32.8,-Tp],...(()=>{const a=A(K1,-32.8,-Tp),b=A(K1,-34.0,1.3);return arc(K1,a+2*Math.PI,b,20)})(),[-34.3,1.3]];
 const R=[[24.9,top],[24.9,1.3],...(()=>arc(K2,A(K2,23.9,1.3),A(K2,22.5,-Tp),20))(),...COR.slice().reverse(),[47.6,Tp-8.4],[47.2,Tp-6.6],[46.2,Tp-4.9],[41.8,Tp-.4],[39.5,top]];
 for(const p of [L,R.slice().reverse()])put(g,P.pl(p,Zf-Z0,PLATE,.55),0,0,Z0-.05);
 /* pillar between the two talk buttons with its foot */
 put(g,P.pl([[-6.9,top],[-6.9,1.5],[-7.9,1.2],[-8.1,.4],[-7.5,-.2],[-1.9,-.2],[-1.3,.4],[-1.5,1.2],[-2.5,1.5],[-2.5,top]],Zf-Z0,PLATE,.35),0,0,Z0-.05);
 /* dark gap behind and beside the talk buttons, open at the top */
 for(const [a,b] of [[-34.3,-6.9],[-2.5,24.9]]){put(g,P.pl([[a,top+.03],[a,1.6],[(a*3+b)/4,3],[(a+b)/2,3.4],[(a+b*3)/4,3],[b,1.6],[b,top+.03]],.25,HOLE),0,0,Z0);put(g,bx(b-a,.05,9.6,HOLE),(a+b)/2,top+.03,Zf-4.95)}
 C.add(k.part('case',g,{zoom:17}))}
/* ---------- talk buttons, lights, knobs ---------- */
const emb=(g,t,h,x,y,z)=>put(g,P.text(t,h,{color:gry?'#6f82b8':'#74787b',w:700}),x,y,z);
const lite=(g,w,h,key,z,off)=>{put(g,rb(w,h,.5,.35,off,.1));const s=k.screen(w*.94*S,h*.96*S,40,(c,W,H,st)=>{c.clearRect(0,0,W,H);const v=st.leds&&st.leds[key];if(!v)return;c.fillStyle=v;c.fillRect(0,0,W,H)});s.material.transparent=true;put(g,s,0,0,z)};
const LOFF=mt(P.C('#b3b7a2'),{metalness:0,roughness:.35});
[[-20.6,'talk1','led1',-36.1,1],[11,'talk2','led2',-4.7,2]].forEach(([x,t,l,lx,n])=>{const g=new T.Group,w=26.2,yT=20,yB=2.2,o=[[-w/2,yT],[-w/2,yB]];for(let i=1;i<20;i++){const u=i/20;o.push([-w/2+w*u,yB+1.75*(1-(2*u-1)**2)])}o.push([w/2,yB],[w/2,yT]);
 const yo=11;put(g,P.pl(o.map(([a,b])=>[a,b-yo]),11.4,BTN,.7),0,0,-8.6);
 const ZT=2.88;for(const dx of n==1?[0]:[-2.1,2.1]){const m=rb(2.3,7.4,.3,1.15,BTN,.12);m.rotation.z=-.17;put(g,m,.35+dx,12.1-yo,ZT)}
 [['T',-9.9,4.75],['A',-3.1,5.5],['L',2.9,5.5],['K',9.6,4.8]].forEach(([c,a,b])=>emb(g,c,1.9,a,b-yo,ZT+.03));
 put(C,g,x,yo,Zf);k.part(t,g,{press:1,zoom:8.5});
 const e=new T.Group;put(e,bx(1.9,5,.06,HOLE));lite(e,1.65,4.7,t=='talk1'?'t1':'t2',.56,LOFF);put(C,k.part(l,e,{zoom:8}),lx,6.5,Zf+.0)});
[[K1[0],'vol1'],[K2[0]-.02,'vol2']].forEach(([x,i])=>{const y=-8.9;put(C,cy(12.45,.08,HOLE),x,y,Z0+.02);const g=new T.Group;g.add(cy(11.4,1.2,KNOB,{top:11.4}));put(g,cy(11.4,4.4,KNOB,{top:11.1}),0,0,1);put(g,cy(11.1,.5,KNOB,{top:10.6}),0,0,5.4);const m=rb(3.2,12.6,2,1.6,KNOB,.4),a=.5;m.rotation.z=a;put(g,m,-Math.sin(a)*4.6,Math.cos(a)*4.6,5.7);put(C,g,x,y,Z0);k.part(i,g,{turn:1,zoom:8.5})});
/* ---------- call ---------- */
put(C,rb(14.7,22.9,.1,.4,HOLE),37.25,.85,Zf);
{const g=new T.Group;lite(g,13.2,6.9,'call',.62,k.mat('#eceef0',{metalness:0,roughness:.35}));put(C,k.part('callled',g,{zoom:8}),37.2,8.2,Zf+.05);
 const b=new T.Group;put(b,rb(13.5,14.2,1.4,.6,BTN,.35));for(const [c,x] of [['C',-5.1],['A',-1.7],['L',1.6],['L',4.8]])emb(b,c,1.75,x,.6,1.43);put(C,b,37.25,-3.15,Zf);k.part('call',b,{press:1,zoom:8})}
/* ---------- print on the case, upside down for someone looking at the buttons ---------- */
{const G=k.group(C,0,(Tp+.03)*S,0);G.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));const w=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/S},fit=(t,W,h,xr,y)=>{const m=P.text(t,h,{color:PRT,w:600});m.scale.x=W/w(m);put(G,m,xr-W/2,y,0)};
 fit('BP325 PORTABLE HEADSET STATION',32.5,1.7,34.7,-39.8);if(gry)fit('RTS SYSTEMS',15.9,2,34.7,-36.3);else{const m=P.text('RTS',4.2,{color:PRT,w:700});put(G,m,19.6,-35.4,0)}}
/* ---------- connector end: x to the right when you look at the connectors ---------- */
const BG=k.group(C,0,0,-F*S);BG.rotation.y=Math.PI;const X=p=>(p-972)/20.41,Y=p=>Tp-(p-37)/20.41;
const bp=(id,o,px,py,h=0,q={})=>put(BG,id?k.part(id,o,{zoom:8,...q}):o,X(px),Y(py),h);
const circ=(r,z,n=48)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*6.28318)*r,Math.sin(i/n*6.28318)*r,z]);
const female=(n,pins,tab)=>{const g=new T.Group;put(g,cy(10,.05,HOLE));put(g,rg(10.1,9.75,.12,BODY));g.add(loft([circ(8,.05),circ(8,.75),circ(7.75,1),circ(7.25,1),circ(7,.75),circ(7,.1)],SILV));put(g,cy(7,.12,SILV));
 const o=[];for(let i=0;i<=40;i++){const a=.72-i/40*(Math.PI+1.44);o.push([Math.cos(a)*6.7,Math.sin(a)*6.7])}put(g,P.pl(o.reverse(),.45,INS,.12),0,0,.08);
 pins.forEach(([x,y,tx,ty],i)=>{const q=n==3?1.45:1.05;put(g,rg(q+.18,q-.02,.06,INK),x,y,.56);put(g,cy(q,.06,HOLE),x,y,.56);put(g,P.text(String(i+1),1.5,{color:'#a7b0b4',w:600}),tx,ty,.6)});
 const t=new T.Group;put(t,cy(5.15,.06,HOLE));put(t,cy(4.8,1.3,TAB,{top:4.8}));put(t,cy(4.8,.35,TAB,{top:4.45}),0,0,1.3);put(g,t,tab[0],tab[1],0);put(g,bx(3.2,3,.5,HOLE),0,9.1,.05);return g};
const rel=(cx,cy)=>(px,py)=>[(px-cx)/20.41,-(py-cy)/20.41],pin=(r,l)=>l.map(([a,b,c,d])=>[...r(a,b),...r(c,d)]);
{const r=rel(320,560);bp('mono',female(4,pin(r,[[388,563,388,518],[345,638,348,592],[258,622,286,582],[215,545,258,518]]),r(296,273)),320,560)}
{const r=rel(1200,650);bp('linein',female(3,pin(r,[[1283,645,1262,606],[1115,648,1155,610],[1200,730,1208,684]]),r(1197,362)),1200,650)}
{const r=rel(1656,558);bp('stereo',female(5,pin(r,[[1742,540,1712,518],[1725,612,1698,584],[1658,648,1662,604],[1590,618,1618,584],[1572,538,1610,518]]),r(1651,270)),1656,558)}
{const g=new T.Group,r=rel(735,650);put(g,rg(9.7,9.45,.12,BODY));put(g,rg(9.45,8.15,.35,INK));put(g,cy(8.15,.06,HOLE));put(g,cy(7.75,.1,INK),0,0,.02);const kx=bx(1.6,1.5,.3,HOLE);kx.rotation.z=.25;put(g,kx,8,2,.12);
 [[667,612,688,572],[806,695,828,656],[696,722,736,740]].forEach(([a,b,c,d],i)=>{const p=r(a,b),q=r(c,d);put(g,cy(1.15,.9,SILV,{top:.75}),...p,.1);put(g,P.text(String(i+1),1.4,{color:'#4d5054',w:600}),...q,.14)});bp('loop',g,735,650)}
{const g=new T.Group;put(g,rg(5.65,5.4,.1,HOLE));put(g,rg(5.4,3.3,.9,INK));put(g,cy(3.35,.06,HOLE));bp('carb',g,733,342)}
{const g=new T.Group;put(g,cy(6,.06,HOLE));put(g,cy(4.7,1.2,TAB));for(let i=0;i<8;i++){const a=i/8*6.28318+.2,o=[];for(let j=0;j<=6;j++){const b=(j/6-.5)*.62;o.push([Math.cos(b)*5.8,Math.sin(b)*5.8])}o.push([1.9,.35],[1.9,-.35]);const m=P.pl(o,3.4,TAB,.35);m.rotation.z=a;put(g,m,0,0,.4)}put(g,cy(1.7,3.9,TAB,{top:1.6}),0,0,.4);bp('pgm',g,1430,290,0,{turn:1})}
const scr=()=>{const g=new T.Group;put(g,cy(3.05,.05,HOLE));put(g,cy(2.72,.55,ZINC,{top:2.45}));for(const a of [0,Math.PI/2]){const b=bx(2.9,.62,.06,INK);b.rotation.z=a+.12;put(g,b,0,0,.56)}return g};
bp('screwA',scr(),118,332);bp('screwA',scr(),1824,330);bp('screwB',scr(),946,840);
/* print of the connector panel, with the lines that point to each connector */
{const tx=(t,px,py,w,h=1.75)=>{const m=P.text(t,h,{color:PRT,w:700}),b=new T.Box3().setFromObject(m);m.scale.x=w/20.41*S/(b.max.x-b.min.x);bp(null,m,px,py,.04)},ln=(...p)=>{for(let i=0;i<p.length-1;i++){const a=[X(p[i][0]),Y(p[i][1])],b=[X(p[i+1][0]),Y(p[i+1][1])],l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=P.flat(new T.Mesh(new T.PlaneGeometry((l+.3)*S,.42*S),P.ink(P.C(PRT))));m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(BG,m,(a[0]+b[0])/2,(a[1]+b[1])/2,.03)}};
 tx('MONO',306,99,112);tx('HEADSET',307,146,176);tx('LINE LOOP',580,98,202);tx('AUX I/O',573,151,146);tx('CARB-MIC',902,97,190);tx('HEADSET',902,143,176);tx('LINE',1198,96,82);tx('INPUT',1199,141,114);tx('PGM',1417,95,84);tx('VOL',1418,140,72);tx('STEREO',1646,92,150);tx('HEADSET',1647,138,176);tx('REMOVE',956,459,120,1.45);tx('COVER',956,499,96,1.45);
 ln([482,125],[680,125]);ln([540,178],[540,470],[604,540]);ln([909,170],[909,352],[868,352]);ln([1202,168],[1202,232]);ln([957,520],[957,745])}
/* ---------- belt clip, open at the button end ---------- */
{const zs=[[62.5,20,-29.6],[61.8,20.2,-29.9],[55,20,-29.6],[30,18,-28],[0,15.8,-26.6],[-30,14.4,-25.6],[-47,14.2,-25.1]],v=[],n=zs.length,q=[];for(const o of [0,-1.4])for(const [z,w,y] of zs)for(const s of [-1,1])v.push((-4.9+s*w)*S,(y+(o?-1.4:0))*S,z*S);const id4=(a,b,c,d)=>q.push(a,b,c,a,c,d),N=2*n;for(let i=0;i<n-1;i++){const a=2*i;id4(a,a+2,a+3,a+1);id4(N+a,N+a+1,N+a+3,N+a+2);id4(a,N+a,N+a+2,a+2);id4(a+1,a+3,N+a+3,N+a+1)}id4(0,1,N+1,N);id4(N-2,2*N-2,2*N-1,N-1);
 const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(q);const fg=ge.toNonIndexed();fg.computeVertexNormals();const g=new T.Group,m=k.mesh(fg,CLIP);m.material=m.material.clone();m.material.side=T.DoubleSide;g.add(m);put(g,bx(28,2.4,12,CLIP),-4.9,-24.6,-41);C.add(k.part('clip',g,{zoom:15}))}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
