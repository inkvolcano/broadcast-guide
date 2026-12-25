/* 3D model of the RTS BP300 (a), BP300L (b) and BP317 (c) beltpacks. S = 0.05 units per mm.
   BP300: outline drawing OD3415 (manual p. 20), figures 3-1A and 3-1B (p. 12), assembly drawing AS1786 (p. 31), all scaled to the dimensions in them.
   BP317: outline drawing OD5435 (p. 13), figures 3-1A and 3-1B (p. 10), cover drawing. Colors of the BP300 from photos of used units.
   Control end toward +z, clip side = -y. Needs HDParts. */
function BP300Model(k,id){
const T=k.T,S=.05,P=HDParts(k,S),c=id=='c',{cy,rb,rg,put}=P;
const mt=(q,o={})=>new T.MeshPhysicalMaterial({color:P.C(q).convertSRGBToLinear(),reflectivity:.3,metalness:0,roughness:.6,...o});
const ALU=k.mat('#6d6f71',{metalness:.45,roughness:.5}),PLT=k.mat('#66645d',{metalness:.7,roughness:.45}),SCR=k.mat('#626363',{metalness:.8,roughness:.4}),CHR=k.mat('#8f9192',{metalness:.85,roughness:.25}),HOLE=new T.MeshBasicMaterial({color:'#050505'}),INS=mt('#17181a'),KNOB=mt('#85888a'),DOT=new T.MeshBasicMaterial({color:'#1a1b1c'}),BLK=mt('#1b1c1d',{roughness:.5}),CLIP=k.mat('#5b5c5a',{metalness:.6,roughness:.55}),INK='#1b1c1e';
const W=c?76.2:88.9,H=c?38.1:44.5,L=c?101.6:120.7,F=L/2,HH=H/2,R=k.group(),bk=k.group(R,0,0,-F*S);bk.rotation.y=Math.PI;
const face=(x,z,out)=>{const g=k.group(R),m=new T.Matrix4();m.makeBasis(new T.Vector3(...x),new T.Vector3(...z),new T.Vector3(...out));g.quaternion.setFromRotationMatrix(m);return g};
const DN=face([1,0,0],[0,0,1],[0,-1,0]);DN.position.y=-HH*S;const UP=face([-1,0,0],[0,0,1],[0,1,0]);UP.position.y=HH*S;
const tx=(g,t,h,x,y,z,o={})=>{const q=P.text(t,h,{color:INK,w:600,...o});q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});put(g,q,x,y,z);return q};
const cross=(r,m=SCR,a=0)=>{const g=new T.Group;put(g,cy(r+.25,.05,HOLE));put(g,cy(r,.45,m,{top:r*.8}));for(const b of [a,a+Math.PI/2]){const q=rb(r*1.25,r*.27,.05,.05,HOLE);q.rotation.z=b;put(g,q,0,0,.44)}return g};
/* ---------- case tube and the two end plates ---------- */
const PT=2.8;{const g=new T.Group;put(g,rb(W,H,L-2*PT-.3,2.6,ALU,.05),0,0,-F+PT+.15);put(g,rb(W-1,H-1,L-2*PT+.1,2.2,HOLE,0),0,0,-F+PT-.05);for(const z of [F-PT,-F])put(g,rb(W,H,PT,2.6,ALU,.35),0,0,z);R.add(k.part('case',g,{zoom:15,at:[0,HH*S,0],n:[0,1,.2]}))}
const sx=c?33.75:40,sy=c?14.8:18,sr=c?3.9:3.95;for(const G of [R,bk]){const g=new T.Group;let i=0;for(const x of [-sx,sx])for(const y of [-sy,sy])put(g,cross(sr,SCR,(i++*.7)%1.5),x,y,0);put(G,k.part('screws',g,{zoom:9,at:[sx*S,sy*S,0]}),0,0,G==R?F:0)}
/* ---------- controls ---------- */
const part=(pid,g,x,y,o={})=>put(R,k.part(pid,g,{zoom:6,...o}),x,y,F);
/* knob: nut cover, tapered body with flutes, cap with a dot */
{const g=new T.Group,q=new T.Group,r1=c?8.9:8.7,h=17.2,v=[],ix=[],n=72,rad=(i,t)=>{const a=i%6;return (7.9-t*.95)-(a==0||a==1?.55*(1-t*.2):0)};put(g,cy(r1,c?4:5.1,KNOB,{top:r1-.15}));
 for(let l=0;l<2;l++)for(let i=0;i<n;i++){const a=i/n*6.28318,r=rad(i,l);v.push(Math.cos(a)*r*S,Math.sin(a)*r*S,(l?h-1:4)*S)}for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(i,j,n+i,j,n+j,n+i)}
 let b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(ix);b=b.toNonIndexed();b.computeVertexNormals();q.add(k.mesh(b,KNOB));put(q,cy(6.95,1,KNOB,{top:6.4}),0,0,h-1.02);put(q,cy(6.3,.06,HOLE),0,0,h-.06);put(q,cy(6.1,.35,KNOB,{top:5.9}),0,0,h-.1);put(q,cy(.85,.05,DOT),-3,-3.8,h+.26);g.add(q);
 part('vol',g,c?17.8:-26.8,c?1.5:-7,{turn:1})}
/* toggle switch; pos(state) = -1, 0 or 1 */
const toggle=(pid,x,y,pos,big)=>{const g=new T.Group,h=new T.Group;
 if(big){const s=new T.Shape;for(let i=0;i<=40;i++){const a=i/40*6.28318;s[i?'lineTo':'moveTo'](Math.max(-7.1,Math.min(7.1,Math.cos(a)*8.3))*S,Math.sin(a)*8.3*S)}const e=k.ext(s,3.6*S,CHR,.3*S);g.add(e);put(g,rg(5.9,3.1,1.3,CHR),0,0,3.6);put(g,cy(3.1,.2,HOLE),0,0,4);put(h,cy(1.45,11.6,CHR,{top:2.5}));put(h,k.mesh(new T.SphereGeometry(2.5*S,24,14),CHR),0,0,11.6);put(g,h,0,0,3.6)}
 else{put(g,rg(5,2.7,1.6,CHR));put(g,rg(3.7,2.3,1.7,CHR),0,0,1.6);put(g,cy(2.3,.2,HOLE),0,0,2.6);put(h,cy(1.05,6.4,CHR,{top:1.45}));put(h,k.mesh(new T.SphereGeometry(1.45*S,20,12),CHR),0,0,6.4);put(g,h,0,0,2.4)}
 const s=st=>{h.rotation.y=pos(st||{})*(big?.3:.36)};k.screens.push(s);s();part(pid,g,x,y)};
if(c)toggle('mic',-13,1.5,s=>s.mic===undefined?0:s.mic,1);else{toggle('mic',-26.8,10.3,s=>s.mic?-1:1);toggle('ch',-6.4,10.3,s=>s.ch==2?1:-1);
 /* push button: MIC ON (BP300) or CALL (BP300L), with a lamp behind the CALL cap */
 const g=new T.Group,col=id=='a'?'#b98f00':'#8a8983',m=mt(col,{roughness:.4});m.emissive=new T.Color(0);put(g,rb(17.8,17.8,1.3,.3,BLK,.5));put(g,rb(15.2,15.2,.9,.3,BLK,.2),0,0,1.3);put(g,rb(13.4,13.4,5,.5,m,.35),0,0,1.8);
 (id=='a'?[['MIC',2],['ON',-2.4]]:[['CALL',0]]).forEach(([t,y])=>tx(g,t,id=='a'?2.9:3,0,y,6.86));const f=new T.Mesh(new T.PlaneGeometry(12.6*S,12.6*S),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.8}));f.visible=false;if(id=='b'){put(g,f,0,0,6.84);k.screens.push(st=>{f.visible=!!(st.leds&&st.leds.call)})}
 part(id=='a'?'micb':'call',g,-6.4,-7,{press:1})}
/* ---------- connectors: metal plate with bevelled edge, two screws ---------- */
const xl=(w,h,cyy,scr,pins,male)=>{const g=new T.Group;put(g,rb(w,h,2.4,.4,PLT,.9));scr.forEach(([x,y],i)=>put(g,cross(2.5,SCR,i?.3:.9),x,y,2.4));const q=new T.Group;
 if(male){put(q,rg(7.6,7.05,.35,PLT));put(q,cy(7.05,.04,HOLE));put(q,cy(6.6,.06,INS));for(const [x,y] of pins)put(q,cy(1.15,1.2,CHR,{top:.8}),x,y,.1)}
 else{put(q,rg(10,7.9,1.5,PLT));put(q,rg(7.9,7.2,1.1,INS));put(q,cy(7.2,.08,HOLE));const s=new T.Shape,a0=.55;for(let i=0;i<=40;i++){const a=Math.PI-a0+(Math.PI+2*a0)*i/40;s[i?'lineTo':'moveTo'](Math.cos(a)*6.5*S,Math.sin(a)*6.5*S)}q.add(k.ext(s,.7*S,INS,0));for(const [x,y] of pins){put(q,rg(1.55,1.15,.06,CHR),x,y,.7);put(q,cy(1.15,.05,HOLE),x,y,.71)}
  put(q,rb(4.4,4.6,1,.3,PLT,.15),0,11.4,.4);put(q,rb(1.1,3,4,.2,PLT,0),0,12.6,1);const t=rb(9.8,6.5,.9,.8,PLT,.2);put(q,t,0,15.6,4.2);tx(q,'PUSH',2.5,0,15.6,5.14,{color:'#4b4a46'})}
 put(g,q,0,cyy,2.4);return g};
const P3=[[-3.9,0],[3.9,0],[0,-3.6]],P4=[[-3.8,1],[3.8,1],[-2.4,-3.5],[2.4,-3.5]],back=(pid,g,x,y,o={})=>put(bk,k.part(pid,g,{zoom:7,...o}),x,y,0);
if(!c){part('headset',xl(26.7,37.3,-.7,[[-9.2,14.4],[8.6,-14.2]],P4),21.5,-2,{zoom:7});
 back('line',xl(26.7,37.3,-.2,[[-9,14.4],[8.6,-14.2]],P3),-21.9,-1);back('loop',xl(21.8,37.3,0,[[0,14.2],[0,-14.2]],P3,1),7.2,-1);
 {const g=new T.Group;put(g,cy(8.2,2,CHR,{seg:6}));put(g,rg(5.6,3.4,3.2,CHR));put(g,rg(5.9,5.5,.4,CHR),0,0,2);put(g,cy(3.4,.1,HOLE),0,0,2.4);back('carb',g,30,-.3)}
 for(const [t,x,y,h] of [['MIC',-26.8,19.6,2.8],['CH',-6.4,19.6,2.8],['DYN MIC HDST',20.5,19.4,2.6],['ON',-34,5.6,2.8],['OFF',-18,5.6,2.8],['1',-14.6,10.3,2.8],['2',1.8,10.3,2.8],['VOLUME',-26.4,-19.4,2.6]])tx(R,t,h,x,y,F+.06);
 for(const [t,x,y,h] of [['INPUT',-28.5,19.9,2.4],['LOOP/EXT',7.2,19.9,2.4],['CARB MIC',30,-11.1,2.5],['HDST',30,-14.7,2.5]])tx(bk,t,h,t=='INPUT'?-21.9:x,y,.06)}
else{back('headset',xl(27,37,0,[[-9.2,14.4],[8.8,-14.3]],P4),-14.5,.3);back('line',xl(27,37,0,[[-9.2,14.4],[8.8,-14.3]],P3),15.1,.3);
 for(const [t,x,y,h] of [['ON',-22.4,-7.4,2.8],['MIC',-13,-11.7,2.8],['(ON)',-2.8,-7.4,2.8],['VOLUME',17.8,-11.9,2.8]])tx(R,t,h,x,y,F+.06);
 for(const [t,x] of [['DYNAMIC',-36.4],['HEADSET',-33.2],['J102',-30],['J101',30.2],['INTERCOM',33.4],['INPUT',36.6]]){const q=tx(bk,t,2.1,x,0,.06);q.rotation.z=Math.PI/2}}
/* ---------- clip side: strip from its side profile [from the control end, height, half width] ---------- */
{const t=.9,st=c?[[8,0,20.2],[18,0,20.2],[22,8.4,20.2],[59,5.2,18.3]]:[[31.9,0,20.3],[43.6,0,20.3],[55.1,8.5,20.3],[86,4.8,15.5]],v=[],ix=[],n=st.length;
 for(const [z,d,w] of st)for(const [x,o] of [[-w,0],[w,0],[w,t],[-w,t]])v.push(x*S,(F-z)*S,(d+o)*S);for(let i=0;i<n-1;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;ix.push(a,a+4,b,b,a+4,b+4)}ix.push(0,1,2,0,2,3);const e=(n-1)*4;ix.push(e,e+2,e+1,e,e+3,e+2);
 let b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(ix);b=b.toNonIndexed();b.computeVertexNormals();const m=k.mesh(b,CLIP);m.material=CLIP.clone();m.material.side=T.DoubleSide;const g=new T.Group;g.add(m);
 if(c)for(const x of [-10.9,10.9])put(g,cross(2.9,SCR,.4),x,F-12,t);else for(const x of [-12.6,12.6]){put(g,cy(3.2,1.3,SCR,{top:2.7}),x,F-36.5,t);put(g,cy(1.4,.06,HOLE),x,F-36.5,t+1.3)}
 DN.add(k.part('clip',g,{zoom:13,at:[0,(F-(c?40:65))*S,.4],n:[0,-.3,1]}))}
/* name plate; the drawings show a serial number in the middle line, left empty here */
{const w=c?44:32.8,h=c?15:13.1,x=c?.5:0,y=c?-F+14:F-24.6,g=new T.Group;put(g,rb(w,h,.2,1.5,mt('#0d0e10')));tx(g,'RTS SYSTEMS',c?3.6:2.9,0,h*.27,.24,{color:'#e4e5e6'});tx(g,'BURBANK',c?2.6:2.2,0,-h*.3,.24,{color:'#e4e5e6'});DN.add(k.part('plate',g,{zoom:9}));g.parent&&g.position.set(x*S,y*S,0)}
if(c){put(DN,cross(2.9,SCR,.9),-21.9,F-70.8,0);put(DN,cy(1.9,.05,HOLE),19.8,F-71.3,0)}
else for(const [t,y,h] of [['RTS BY TELEX',24,5.2],['TW INTERCOM SYSTEM',17,3.4],['USER STATION',11.8,3.4],['MODEL BP300',6.6,3.4]])tx(UP,t,h,0,y,.05);
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
