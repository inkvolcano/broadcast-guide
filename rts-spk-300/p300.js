/* Shared parts of the RTS 300 series TW stations: switches, knob, push button, XLR on a metal plate, jack. All sizes in mm, S = units per mm. Needs HDParts. */
function P300(k,S=.05){
const T=k.T,P=HDParts(k,S),{cy,rb,rg,put}=P,X={k,T,S,P,...P};
const mt=X.mt=(q,o={})=>new T.MeshPhysicalMaterial({color:P.C(q).convertSRGBToLinear(),reflectivity:.3,metalness:0,roughness:.6,...o});
const PLT=X.PLT=k.mat('#66645d',{metalness:.7,roughness:.45}),SCR=X.SCR=k.mat('#626363',{metalness:.8,roughness:.4}),CHR=X.CHR=k.mat('#8f9192',{metalness:.85,roughness:.25}),HOLE=X.HOLE=new T.MeshBasicMaterial({color:'#050505'}),INS=X.INS=mt('#17181a'),KNOB=X.KNOB=mt('#7b8084'),DOT=new T.MeshBasicMaterial({color:'#1a1b1c'}),BLK=X.BLK=mt('#1b1c1d',{roughness:.5});X.INK='#1b1c1e';
X.tx=(g,t,h,x,y,z,o={})=>{const q=P.text(t,h,{color:X.INK,w:600,...o});q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});put(g,q,x,y,z);return q};
X.cross=(r,m=SCR,a=0)=>{const g=new T.Group;put(g,cy(r+.25,.05,HOLE));put(g,cy(r,.45,m,{top:r*.8}));for(const b of [a,a+Math.PI/2]){const q=rb(r*1.25,r*.27,.05,.05,HOLE);q.rotation.z=b;put(g,q,0,0,.44)}return g};
/* fluted knob with nut cover (r1), height h; dot at angle a in degrees */
X.knob=(r1,rr,h,h0,a)=>{const g=new T.Group,v=[],ix=[],n=96,rad=(i,t)=>(rr-t*.06*rr)-(i%8<2?.07*rr*(1-t*.2):0);if(h0)put(g,cy(r1,h0,KNOB,{top:r1-.15}));
 for(let l=0;l<2;l++)for(let i=0;i<n;i++){const q=i/n*6.28318,r=rad(i,l);v.push(Math.cos(q)*r*S,Math.sin(q)*r*S,(l?h-1:h0)*S)}for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(i,j,n+i,j,n+j,n+i)}
 let b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(ix);b=b.toNonIndexed();b.computeVertexNormals();g.add(k.mesh(b,KNOB));put(g,cy(rr*.94,1,KNOB,{top:rr*.88}),0,0,h-1.02);put(g,cy(rr*.87,.06,HOLE),0,0,h-.06);put(g,cy(rr*.85,.35,KNOB,{top:rr*.82}),0,0,h-.1);const q=a*Math.PI/180;put(g,cy(rr*.11,.05,DOT),Math.cos(q)*rr*.64,Math.sin(q)*rr*.64,h+.26);return g};
/* toggle switch on a round bushing, or in a slot (slot=[w,h]); pos(state) = -1, 0 or 1 */
X.toggle=(pos,slot,flat)=>{const g=new T.Group,h=new T.Group;if(slot){put(g,rb(slot[0],slot[1],.06,slot[1]/2-.05,HOLE));put(h,cy(1.1,11,CHR,{top:1.25}),0,0,-1);put(h,k.mesh(new T.SphereGeometry(1.25*S,18,12),CHR),0,0,10)}else{put(g,rg(4.4,2.6,1.6,CHR));put(g,rg(3.5,2.2,1.7,CHR),0,0,1.6);put(g,cy(2.2,.2,HOLE),0,0,2.6);put(h,cy(1.05,6.4,CHR,{top:1.45}),0,0,2.4);flat?put(h,rb(2.2,5.4,4.6,.6,CHR,.4),0,0,6.4):put(h,k.mesh(new T.SphereGeometry(1.45*S,20,12),CHR),0,0,8.8)}g.add(h);
 const s=st=>{const p=pos(st||{});if(slot)h.position.x=p*slot[0]*.24*S;h.rotation.y=p*(slot?.2:.36)};k.screens.push(s);s();return g};
/* square push button; col = cap color, lit(state) lights the cap */
X.button=(w,lines,col,lit)=>{const g=new T.Group,c=w*.76;put(g,rb(w,w,1.3,.3,BLK,.5));put(g,rb(w*.86,w*.86,.9,.3,BLK,.2),0,0,1.3);put(g,rb(c,c,5,.5,mt(col,{roughness:.4}),.35),0,0,1.8);const f=new T.Mesh(new T.PlaneGeometry(c*.95*S,c*.95*S),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.85}));f.visible=false;put(g,f,0,0,6.83);lines.forEach(([t,h,y])=>X.tx(g,t,h,0,y,6.87));if(lit)k.screens.push(st=>{f.visible=!!lit(st||{})});return g};
/* XLR on its metal plate. pins = 3 or 4; screws [[x,y],[x,y]] */
const P3=[[-3.9,0],[3.9,0],[0,-3.6]],P4=[[-3.8,1],[3.8,1],[-2.4,-3.5],[2.4,-3.5]];
X.xl=(w,h,n,male,sc,ty=h/2-2.7)=>{const g=new T.Group,pins=n==3?P3:P4;put(g,rb(w,h,2.4,.4,PLT,.9));(sc||(male?[[0,h/2-4.3],[0,4.3-h/2]]:[[-w/2+4,h/2-4.3],[w/2-4.4,4.3-h/2]])).forEach(([x,y],i)=>put(g,X.cross(2.5,SCR,i?.3:.9),x,y,2.4));const q=new T.Group;
 if(male){put(q,rg(7.6,7.05,.35,PLT));put(q,cy(7.05,.04,HOLE));put(q,cy(6.6,.06,INS));for(const [x,y] of pins)put(q,cy(1.15,1.2,CHR,{top:.8}),x,y,.1)}
 else{put(q,rg(10,7.9,1.5,PLT));put(q,rg(7.9,7.2,1.1,INS));put(q,cy(7.2,.08,HOLE));const s=new T.Shape,a0=.55;for(let i=0;i<=40;i++){const a=Math.PI-a0+(Math.PI+2*a0)*i/40;s[i?'lineTo':'moveTo'](Math.cos(a)*6.5*S,Math.sin(a)*6.5*S)}q.add(k.ext(s,.7*S,INS,0));for(const [x,y] of pins){put(q,rg(1.55,1.15,.06,CHR),x,y,.7);put(q,cy(1.15,.05,HOLE),x,y,.71)}
  put(q,rb(4.4,4.6,1,.3,PLT,.15),0,11.4,.4);put(q,rb(1.1,3,4,.2,PLT,0),0,12.6,1);put(q,rb(9.8,5.8,.9,.8,PLT,.2),0,ty,4.2);X.tx(q,'PUSH',2.4,0,ty,5.14,{color:'#4b4a46'})}
 put(g,q,0,0,2.4);return g};
X.jack=(r=8.2)=>{const g=new T.Group;put(g,cy(r,2,CHR,{seg:6}));put(g,rg(5.6,3.4,3.2,CHR));put(g,rg(5.9,5.5,.4,CHR),0,0,2);put(g,cy(3.4,.1,HOLE),0,0,2.4);return g};
X.done=()=>{for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)};
return X}
