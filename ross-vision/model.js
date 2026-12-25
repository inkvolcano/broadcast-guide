/* Ross Vision 3D models. Inches; 1 inch = VI_S units.
   Tops: Ross's drawings (see layout.js). Colours, caps, faders, joystick and backs: photos of a Vision 2M and a Vision 3.
   Slope and side: Figure 3.5, back of the Vision 4: Figure 2.15 of the Engineering Manual. Frames: customer sheet 4800DR-501 and Figures 2.10 to 2.14, 3.1 to 3.3. */
const VI_S=.2,VI_DOOR={set(f){const d=VI_DOOR.o;if(!d)return;if(VI_DOOR.k=='fm'){d.rotation.x=f*1.15}else d.rotation.y=-f*1.75}};
function viMats(k){const T=k.T,m={},P=(c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:0,shininess:1,...o});q.color.convertSRGBToLinear();return q})();
 return {P,MET:k.mat('#b4b8ba',{metalness:.85,roughness:.22}),BLK:P('#0b0c0d'),DECK:P('#1d1c1d'),MOD:P('#333335'),BODY:P('#17181a'),CAP:P('#a9aaa7'),LCD:P('#121a12')}}
function viInst(k,geo,pos,m){const T=k.T,q=new T.InstancedMesh(geo,typeof m=='string'?k.mat(m):m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));q.receiveShadow=true;return q}
/* mains inlet, seen from the front, lying (w > h) */
function viIec(k,{MET,BLK,P}){const o=new k.T.Group;o.add(k.plate([[-.98,0],[-.7,.42],[.7,.42],[.98,0],[.7,-.42],[-.7,-.42]],.05,P('#1a1b1c'),.01));const f=k.frame(1.06,.76,.09,.16,.06,BLK);f.position.z=.05;o.add(f);k.put(o,k.box(.98,.68,.02,'#020202'),0,0,.05);for(const [x,y] of [[-.26,-.08],[0,.1],[.26,-.08]])k.put(o,k.box(.06,.2,.09,'#d9dcdd'),x,y,.09);for(const x of [-.8,.8])k.put(o,k.screw(.07),x,0,.05);return o}
function viFan(k,{MET,BLK,P},s=1.95){const o=new k.T.Group;o.add(k.rbox(s,s,.05,.08,P('#141516'),.01));k.put(o,k.cyl(s*.44,.01,'#030303'),0,0,.05);for(let i=-5;i<=5;i++){const y=i*s*.074,w=2*Math.sqrt(Math.max(.01,(s*.44)**2-y*y));k.put(o,k.box(w,.035,.02,P('#2c2e30')),0,y,.06)}k.put(o,k.cyl(s*.15,.02,P('#8f9394')),0,0,.05);for(const x of [-1,1])for(const y of [-1,1])k.put(o,k.screw(.08),x*s*.43,y*s*.43,.05);return o}

function viPanel(k,id){
 const T=k.T,D=VI_L[id],W=D.w,L=D.h,M=viMats(k),{P,MET,BLK,DECK,MOD,BODY,CAP,LCD}=M,F={n:[0,-.5,1],az:0,el:.2};
 const H={v4:7.9,v3:6.7,v3m:6.7}[id]||6,tilt=10.3*Math.PI/180,c=Math.cos(tilt),s=Math.sin(tilt),dep=L*c,rise=L*s,low=rise-H;
 const R=new T.Group;R.scale.setScalar(VI_S);k.scene.add(R);
 const O=k.put(R,new T.Group,-W/2,-low,dep/2),top=k.put(O,new T.Group,0,0,0);top.rotation.x=-Math.PI/2+tilt;const Y=y=>L-y;
 /* ---- top plate, module plates ---- */
 {const g=new T.Group;top.add(g);k.put(g,k.box(W,L,.12,DECK),W/2,L/2,-.06);k.part('deck',g,{at:[W*.3,Y(.8),0],...F});
  D.mods.forEach(([x,y,w,h,t])=>{const q=new T.Group;q.add(k.rbox(w,h,.05,.03,MOD,.012));if(!t.length)k.part('blank',k.put(top,q,x,Y(y),.002),F);else{const nm=t.map(a=>a[2]).join(' ');k.part({'TRANSITION':'m-tr','KEYERS':'m-k','MEMORY SYSTEM':'m-em','GLOBAL MEMORY':'m-gm','POSITIONER':'m-ps','FADE TO BLACK':'m-fb','PREVIEW OVERLAY':t.length>1?'m-pv':'m-ov'}[nm]||'m-pv',k.put(top,q,x,Y(y),.002),{...F,zoom:5})}});
  if(id=='v3'||id=='v2m'){const x=D.b['cp-key'][0][0]+(id=='v3'?2.3:2.4),q=new T.Group;q.add(k.rbox(3.7,1.12,.05,.02,P('#5b5a5c'),.012));q.add(k.plate([[-.62,.36],[0,.12],[.62,.36],[0,.02]].map(p=>[p[0]*1.15,p[1]]),.06,MET,.004));k.put(q,k.text('V  I  S  I  O  N',{h:.22,color:'#eceeee',w:500}),0,-.28,.056);k.part('logo',k.put(top,q,x,Y(1.0),0),F)}}
 /* ---- tub ---- */
 {const b=new T.Group;O.add(b);const ix=.55,q=k.plate([[.45,-.1],[.95,low],[dep-.12,low],[dep-.02,rise-1.7],[dep-.3,rise-.16]],W-2*ix,BODY,.03);q.rotation.y=Math.PI/2;k.put(b,q,ix,0,0);
  for(const x of [2.2,W-2.2])for(const z of [2.2,dep-1.6])k.put(b,k.box(1.1,.2,1.1,'#050606'),x,low-.08,-z);
  k.part('body',b,{at:[W*.3,low+1,-.9],n:[0,0,1],zoom:12});
  const g=k.put(O,new T.Group,0,rise-.16,-dep+.12);g.add(k.put(g,k.box(W-1.4,.1,.1,'#050606'),W/2,.02,-.02));const n=Math.round(W/5);for(let i=0;i<n;i++){const w=k.cyl(.13,.2,MET);w.rotation.y=Math.PI;k.put(g,w,1.6+i*(W-3.2)/(n-1),-.5,-.02)}k.part('hinge',g,{at:[W/2,0,0],n:[0,.3,-1],zoom:10})}
 viBack(k,O,id,W,dep,low,rise,M);
 /* ---- buttons ---- */
 const merge=(geo,pos,m)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position.array,n=g.attributes.normal.array,v=new Float32Array(p.length*pos.length),q=new Float32Array(v.length);pos.forEach(([x,y,z],j)=>{const o=j*p.length;for(let i=0;i<p.length;i+=3){v[o+i]=p[i]+x;v[o+i+1]=p[i+1]+y;v[o+i+2]=p[i+2]+z}q.set(n,o)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(v,3));G.setAttribute('normal',new T.BufferAttribute(q,3));const Q=k.mesh(G,m);Q.receiveShadow=false;return Q};
 const key=(w,d,r,b)=>{const N=5,ring=(z,t)=>{const o=[],q=Math.max(.012,r-t),a=w/2-t-q;for(const [sx,sy,e] of [[1,-1,-1],[1,1,0],[-1,1,1],[-1,-1,2]])for(let i=0;i<=N;i++){const u=(e+i/N)*Math.PI/2;o.push([sx*a+q*Math.cos(u),sy*a+q*Math.sin(u),z])}return o},
  A=[ring(0,0),...[0,.5,1].map(t=>ring(d-b+b*Math.sin(t*Math.PI/2),b*(1-Math.cos(t*Math.PI/2)))),ring(d-.012,b+.03)],v=[],n=A[0].length,m=A[A.length-1];
  for(let j=0;j<A.length-1;j++)for(let i=0;i<n;i++){const e=(i+1)%n;v.push(...A[j][i],...A[j][e],...A[j+1][e],...A[j][i],...A[j+1][e],...A[j+1][i])}
  for(let i=0;i<n;i++)v.push(0,0,d-.012,...m[i],...m[(i+1)%n]);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g};
 const geo={},cap=w=>geo[w]??={c:key(w-.035,.27,.08,.07),h:k.rbox(w+.02,w+.02,.03,.06,BLK,.008).geometry},lab=[],Z=.05;
 for(const i in D.b){const by={},q=new T.Group,z=/^c[pc]/.test(i)?0:Z;D.b[i].forEach(b=>{(by[Math.round(b[2]*20)/20]??=[]).push([b[0],Y(b[1])]);if(b[3])lab.push([b[3],b[0],b[1],b[2],z])});
  for(const w in by){const g=cap(+w);q.add(merge(g.h,by[w].map(a=>[...a,z+.004]),BLK));q.add(merge(g.c,by[w].map(a=>[...a,z+.025]),CAP))}
  const f=D.b[i][Math.floor(D.b[i].length/2)];top.add(q);k.part(i,q,{...F,at:[f[0],Y(f[1]),.3],zoom:/^c[pc]/.test(i)?7:3})}
 /* ---- small name displays, lit orange as on the photos ---- */
 for(const i in D.mn){const l=D.mn[i],z=i=='k-mn'?Z:0,w=W/L>2.9&&0?.7:.7,q=new T.Group;if(!l.length)continue;q.add(merge(new T.BoxGeometry(w,.68,.12),l.map(a=>[a[0],Y(a[1]),z+.06]),BLK));q.add(merge(new T.BoxGeometry(.54,.42,.012),l.map(a=>[a[0],Y(a[1]),z+.124]),new T.MeshBasicMaterial({color:new T.Color('#e8a11c').convertSRGBToLinear(),toneMapped:false})));const f=l[Math.floor(l.length/2)];top.add(q);k.part(i,q,{...F,at:[f[0],Y(f[1]),.15],zoom:i=='k-mn'?3:7})}
 /* ---- displays ---- */
 D.disp.forEach(([i,x,y,w,h])=>{const q=new T.Group,seg=/tr-|fb-/.test(i),z=i=='cp-disp'?.004:Z;q.add(k.rbox(w,h,.09,.04,BLK,.02));if(seg)k.put(q,k.screen(w-.2,h-.16,360,(d,a,b)=>{d.fillStyle='#0a0705';d.fillRect(0,0,a,b);viSeg(d,'015',a,b)}),0,0,.094);else k.put(q,k.box(w-.5,h-.42,.012,LCD),0,0,.094);k.part(i,k.put(top,q,x,Y(y),z),{...F,zoom:3})});
 /* ---- faders ---- */
 D.mods.filter(m=>m[4][0]&&m[4][0][2]=='TRANSITION').forEach(([x,y,w])=>{const e=w/6.25,C=k.put(top,new T.Group,x+1.62*e,Y(y),Z);C.add(k.box(.3,3.5,.012,P('#000000')));C.children[0].position.y=.32;
  const hy=2.18*e;
  k.put(C,k.box(.2,.32,1.35,MET),0,hy-.32,.66);k.put(C,k.box(.2,.7,.2,MET),0,hy-.15,1.35);
  const g=new T.LatheGeometry([[0,-.9],[.2,-.9],[.24,-.86],[.33,-.03],[.33,.03],[.24,.86],[.2,.9],[0,.9]].map(p=>new T.Vector2(...p)),36);g.rotateZ(Math.PI/2);k.put(C,k.mesh(g,MET),0,hy,1.5);for(const a of [-1,1])k.put(C,k.box(.03,.34,.34,BLK),a*.9,hy,1.5);
  k.part('fader',C,{...F,at:[0,hy,1.6],zoom:5});
  const b=new T.Group;b.add(k.box(.26,3.05,.02,'#050607'));for(let i=0;i<24;i++)k.put(b,k.box(.2,.085,.012,P('#3a3c3d')),0,-1.44+i*.125,.012);k.part('tr-bar',k.put(top,b,x+.81*e,Y(y+.2*e),Z),{...F,zoom:4});
  const l=new T.Group;l.add(k.rbox(2.46,.28,.02,.06,'#060607',.004));for(let i=0;i<4;i++)k.put(l,k.box(.33,.18,.012,P('#8d9090')),-.9+.62*i+.18-.18+.0,0,.03);k.part('tr-leds',k.put(top,l,x-.84*e,Y(y-2.2*e),Z),{...F,zoom:4})});
 /* ---- joystick ---- */
 {const [x,y,w]=D.joy,q=new T.Group,r=w/2;q.add(k.ring(r,r-.16,.07,P('#101112')));q.add(k.cyl(r-.14,.03,'#070808'));const pr=[[0,0],[r-.2,0],[r-.26,.12],[.62,.3],[.44,.5],[.34,.72],[.34,.95],[.5,1.02],[.52,1.1],[.52,1.55],[.46,1.62],[.42,1.64],[.42,2.05],[.36,2.12],[.2,2.13],[.2,2.2],[.16,2.24],[0,2.25]],l=new T.LatheGeometry(pr.map(p=>new T.Vector2(...p)),48);l.rotateX(Math.PI/2);k.put(q,k.mesh(l,P('#17181a')),0,0,.03);
  for(let i=0;i<28;i++){const a=i/28*Math.PI*2;const b=k.box(.03,.05,.42,'#26282a');b.rotation.z=a;k.put(q,b,Math.cos(a)*.525,Math.sin(a)*.525,1.36)}
  k.part('joy',k.put(top,q,x,Y(y),Z),{...F,at:[0,0,1.7],zoom:5})}
 if(D.usb){const o=new T.Group;o.add(k.rbox(.34,.62,.03,.02,MET,.006));k.put(o,k.box(.2,.48,.012,'#030303'),0,0,.03);k.put(o,k.box(.07,.42,.012,'#e2e3e0'),.03,0,.036);k.part('usb',k.put(top,o,D.usb[0],Y(D.usb[1]),Z),{...F,zoom:2.5})}
 /* ---- printed texts ---- */
 const nx=Math.ceil(W/26),ny=Math.ceil(L/14);
 for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){const w=W/nx,h=L/ny,x0=a*w,y0=b*h,px=Math.min(140,4096/w),
  sheet=(z,fn)=>{let used=0;const e=document.createElement('canvas');e.width=Math.round(w*px);e.height=Math.round(h*px);const d=e.getContext('2d');d.textAlign='center';d.textBaseline='middle';fn(d,x=>(x-x0)*px,y=>(y-y0)*px,(x,y)=>{const v=x>x0-.6&&x<x0+w+.6&&y>y0-.6&&y<y0+h+.6;if(v)used=1;return v});if(!used)return;const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=2;m.raycast=()=>{};k.put(top,m,x0+w/2,Y(y0+h/2),z)},
  ft=(d,z,wt=700,f='Barlow Semi Condensed')=>d.font=`${wt} ${z*px}px "${f}",Arial Narrow,Arial,sans-serif`;
  sheet(Z+.292,(d,X,V,on)=>lab.forEach(([l,x,y,sz])=>{if(!on(x,y))return;const q=l.split('|'),big=/^\d$/.test(l);d.fillStyle='#16181a';q.forEach((t,m)=>{ft(d,big?.27:.15);d.fillText(t,X(x),V(y)+(q.length>1?(m?.09:-.09)*px:0),(sz-.1)*px)});
    const tri={'AUTO|SELECT':[-1,-1],'SELF|KEY':[1,-1],'PST|PATT':[-1,1],'CHROMA|KEY':[1,1]}[l];if(tri){const h2=(sz/2-.06)*px,u=X(x)+tri[0]*h2,v=V(y)+tri[1]*h2;d.beginPath();d.moveTo(u,v);d.lineTo(u-tri[0]*.15*px,v);d.lineTo(u,v-tri[1]*.15*px);d.fill()}}));
  sheet(Z+.006,(d,X,V,on)=>{d.fillStyle='#e6e8e8';D.mods.forEach(m=>m[4].forEach(([x,y,t])=>{if(!on(x+.6,y))return;d.textAlign='left';let u=X(x);t.split(' ').forEach(q=>{ft(d,.29,800);d.fillText(q[0],u,V(y));u+=d.measureText(q[0]).width+.01*px;ft(d,.225,800);d.fillText(q.slice(1),u,V(y)+.02*px);u+=d.measureText(q.slice(1)).width+.1*px})}));d.textAlign='center';D.num.forEach(([x,y,t])=>{if(on(x,y)){ft(d,.24,700);d.fillText(t,X(x),V(y))}});D.sml.forEach(([x,y,t])=>{if(on(x,y)){ft(d,.17,700);d.fillText(t,X(x),V(y))}})})}
}
function viSeg(d,t,w,h){const S={0:'abcdef',1:'bc',5:'afgcd'},H=h*.72,W=H*.5,g=W*.62;let x=w/2-(t.length*W+(t.length-1)*g)/2;const y=(h-H)/2,b=H*.09;d.fillStyle='#ff9d2e';for(const c of t){const r=(a,e,u,v)=>d.fillRect(x+a,y+e,u,v),q=S[c];if(q.includes('a'))r(b,0,W-2*b,b);if(q.includes('g'))r(b,H/2-b/2,W-2*b,b);if(q.includes('d'))r(b,H-b,W-2*b,b);if(q.includes('f'))r(0,b,b,H/2-1.5*b);if(q.includes('b'))r(W-b,b,b,H/2-1.5*b);if(q.includes('e'))r(0,H/2+b/2,b,H/2-1.5*b);if(q.includes('c'))r(W-b,H/2+b/2,b,H/2-1.5*b);x+=W+g}}
/* back of a panel. u = inches from the left as you look at the back */
function viBack(k,O,id,W,dep,low,rise,M){
 if(!['v4','v3','v2m'].includes(id))return;
 const T=k.T,{P,MET,BLK}=M,g=k.put(O,new T.Group,W,low,-dep+.1);g.rotation.y=Math.PI;g.rotation.x=0;
 const e=.0338,U=x=>(x-156)*e,V=y=>(408-y)*e,Q=(i,o,u,v,x={})=>k.part(i,k.put(g,o,u,v,.02),{az:-.12,el:.12,zoom:3.4,...x}),tx=(s,u,v,h=.15)=>k.put(g,k.text(s,{h,color:'#e6e9ea',w:800}),u,v,.03);
 /* where the groups start: V4 from the drawing, V3 and V2M from photos */
 const dx={v4:0,v3:-3,v2m:-7}[id],X=x=>U(x)+dx;
 /* I/O plate of the panel's computer */
 {const w=6,u=X(697),v=V(373);k.put(g,k.box(w,1.62,.02,P('#a9adae')),u,v,.01);
  const ps=c=>{const o=new T.Group;o.add(k.cyl(.17,.08,MET));k.put(o,k.cyl(.14,.02,c),0,0,.075);k.put(o,k.box(.07,.05,.02,BLK),0,-.03,.09);return o};
  Q('r-mouse',ps('#2f9a6a'),X(627),V(365),{zoom:2.5});Q('r-kbd',ps('#6d4fa8'),X(627),V(383),{zoom:2.5});
  const lpt=k.dsub(1.55,.33,25,{});Q('r-other',lpt,X(675),V(361));const vga=k.dsub(.68,.33,15,{});Q('r-other',vga,X(734),V(361));for(const x of [656,696])Q('r-other',k.dsub(.68,.33,9,{}),X(x),V(384));
  ['#c86f9b','#79a84b','#4f86c6'].forEach((c,i)=>{const o=new T.Group;o.add(k.cyl(.12,.06,c));k.put(o,k.cyl(.06,.012,'#050505'),0,0,.06);Q('r-other',o,X(723+i*11.5),V(384))});
  const rj=k.rj45();Q('r-lan',rj,X(766),V(362));const us=new T.Group;for(const y of [.17,-.17]){k.put(us,k.box(.56,.27,.05,MET),0,y,.02);k.put(us,k.box(.46,.17,.02,'#050505'),0,y,.04);k.put(us,k.box(.4,.05,.02,'#ececea'),0,y+.03,.05)}Q('r-usb',us,X(766),V(381))}
 {const o=k.dsub(1.0,.36,24,{});Q('r-dvi',o,X(807),V(360));tx('DVI',X(807),V(346));const q=new T.Group;for(let i=0;i<5;i++)for(let j=0;j<3;j++)k.put(q,k.box(.24,.24,.01,'#010101'),(i-2)*.31,(j-1)*.3,0);k.put(g,q,X(807),V(383),.02)}
 {for(const x of [903,922])for(const y of [370,384])Q('r-link',k.rj45(),X(x),V(y)+(y<375?.06:-.06),{zoom:3});tx('EXTERNAL PANEL',X(912),V(346));tx('LINKS',X(912),V(351)-.03)}
 [961,1002,1042,1082].forEach((x,i)=>{for(const y of [361,384])Q('r-rem',k.dsub(.68,.33,9,{}),X(x),V(y),{zoom:4});tx(2*i+1+'',X(x),V(353)+.02,.12);tx(2*i+2+'',X(x),V(394)-.02,.12)});tx('REMOTE PORTS',X(1021),V(346));
 const nt=id=='v4'?4:1;for(let i=0;i<nt;i++)for(const y of [364,386])Q('r-tally',k.dsub(1.55,.33,25,{}),X(1162+75*i),V(y),{zoom:4});tx('TALLY',X(1162+75*(nt-1)/2),V(352));
 const fx=id=='v4'?[1496,1571,1654,1729].map(U):id=='v3'?[W-11.6,W-9,W-6.3,W-3.7]:[W-8];
 fx.forEach(u=>Q('r-fan',viFan(k,M),u,V(336)+(id=='v4'?0:.1),{zoom:5}));
 (id=='v4'?[1576,1734].map(U):id=='v3'?[fx[1],fx[3]]:[fx[0]]).forEach(u=>Q('r-ac',viIec(k,M),u,V(385)-.06,{zoom:4}));
}

/* ---- touchscreen, from Figure 3.1 of the Operator's Manual; size from the 100 mm mounting holes in Ross's drawing ---- */
function viTouch(k){
 const T=k.T,M=viMats(k),{P,MET,BLK,CAP}=M,W=16.3,H=13,e=W/977,X=x=>(x-245)*e-W/2,Y=y=>(910-y)*e;
 const R=new T.Group;R.scale.setScalar(VI_S*2);k.scene.add(R);const st=k.put(R,new T.Group,0,3.2,0),O=k.put(st,new T.Group,0,0,0);O.rotation.x=-.32;
 const AL=P('#8f9294'),DK=P('#6b6e70'),Q=(i,o,x,y,z=.0,q={})=>k.part(i,k.put(O,o,x,y,z),{n:[0,.1,1],zoom:3,...q});
 {const g=new T.Group;k.put(g,k.rbox(W,H,.55,.06,AL,.04),0,H/2,-.55);k.put(g,k.box(W-.12,(910-846)*e-.06,.03,DK),0,(910-846)*e/2,0);k.put(g,k.box(W-.12,.3,.02,DK),0,H-.17,0);const b=k.plate([[-W/2+.15,.15],[W/2-.15,.15],[W/2-.15,H-.15],[-W/2+.15,H-.15]],1.2,P('#26272a'),.12);k.put(g,b,0,0,-1.72);k.part('t-body',O.add(g)&&g,{at:[-W*.38,H-.9,0],n:[0,.1,1],zoom:12});
  const lg=new T.Group;lg.add(k.text('ROSS',{h:.34,color:'#c0392b',w:900}));k.part('t-logo',k.put(O,lg,0,H-.9,.012),{n:[0,0,1],zoom:3})}
 const sw=656*e,sh=490*e,scr=new T.Group;k.put(scr,k.frame(sw+.16,sh+.16,.03,.08,.05,BLK),0,0,0);k.put(scr,k.screen(sw,sh,1312,viScreen),0,0,.012);Q('t-screen',scr,X(727),Y(463),.002,{zoom:8});
 const lb=[],b=(i,x,y,t,w=.66)=>{const o=new T.Group;o.add(k.rbox(w+.05,w+.05,.03,.06,BLK,.008));o.add(k.rbox(w,w,.24,.08,CAP,.05));k.put(o,k.text(t,{h:t.length>4?.14:.16,color:'#15181a',w:800}),0,0,.246);Q(i,o,X(x),Y(y),0)};
 ['HOME','UP ONE','HOLD','HOME','UP ONE','HOLD'].forEach((t,i)=>b(['t-home','t-up','t-hold'][i%3],312,234+91.3*i,t));
 for(let i=0;i<6;i++){const g=k.knob(.33,.62,{n:24,mark:0,m:P('#17181a')});Q('t-knobs',g,X(1158),Y(234+91.3*i),0,{turn:1})}
 b('t-qnext',414,761,'↓',.52);for(let i=0;i<6;i++)b('t-f',500+90.7*i,761,'F'+(i+1));b('t-more',1041,761,'MORE',.52);
 [[311,'SYSTEM','POWER','t-power'],[413,'FRAME','FAIL','t-frame'],[606,'MENU','','t-adj'],[707,'−','','t-adj'],[808,'+','','t-adj'],[909,'SELECT','','t-adj'],[1041,'PANEL','FAIL','t-panel'],[1155,'','DISPLAY','t-disp']].forEach(([x,a,c,i])=>{const o=new T.Group;o.add(k.rbox(1.02,.3,.07,.02,i=='t-adj'?P('#2a2c2e'):P('#d9d6bd'),.015));if(a)k.put(o,k.text(a,{h:.14,color:'#0c0d0e',w:800}),0,.3,.034);else{k.put(o,k.ring(.1,.075,.01,P('#0c0d0e')),0,.31,.034);k.put(o,k.box(.025,.13,.01,P('#0c0d0e')),0,.39,.036)}if(c)k.put(o,k.text(c,{h:.14,color:'#0c0d0e',w:800}),0,-.29,.034);Q(i,o,X(x),Y(881),.03)});
 /* back: photo of a V-100A, and the customer sheet */
 {const g=k.put(O,new T.Group,0,0,-1.73);g.rotation.y=Math.PI;const q=(i,o,x,y,z=0,p={})=>k.part(i,k.put(g,o,x,y,z),{az:-.12,el:.1,zoom:3.4,...p}),tx=(s,x,y)=>k.put(g,k.text(s,{h:.18,color:y>1.6&&y<3.2&&s!='PREV'&&s!='NEXT'?'#101214':'#e9ebec',w:800}),x,y,.04),f=W/326,A=x=>(x-1400)*f,B=y=>(1535-y)*f;
  const hx=new T.CylinderGeometry(.1,.1,.012,6);hx.rotateX(Math.PI/2);const L=[];for(let r=0;r<4;r++)for(let i=0;i<46;i++)L.push([(i-22.5)*.27+(r%2)*.135-.07,B(1291)+(r-1.5)*.23]);for(let r=0;r<2;r++)for(const [a,n] of [[-W/2+.45,3],[A(1446),21]])for(let i=0;i<n;i++)L.push([a+i*.26+(r%2)*.13,.45+r*.23]);g.add(viInst(k,hx,L,'#000000'));
  for(const s of [1.97,1.48])for(const x of [-1,1])for(const y of [-1,1])k.put(g,k.screw(.12),x*s,B(1382)+y*s,.01);const v=new T.Group;v.add(k.box(.01,.01,.01,BLK));
  {const m=new T.Group;for(const a of [Math.PI/4,-Math.PI/4]){const z=k.box(5.8,.6,.14,BLK);z.rotation.z=a;k.put(m,z,0,0,.09)}k.put(m,k.cyl(.95,.5,BLK),0,0,.1);q('t-vesa',m,0,B(1382),.02,{zoom:6})}
  const w=(1442-1260)*f,cx=A(1351);k.put(g,k.box(w,2.0,.03,P('#8d9193')),cx,1.75,.002);
  q('t-dvi',k.dsub(1.0,.36,24,{}),A(1328),B(1493),.03);q('t-vga',k.dsub(.7,.34,15,{}),A(1287),B(1493),.03);tx('DVI',A(1328),B(1485));tx('VGA',A(1287),B(1485));
  for(const [x,t] of [[1372,'PS1'],[1396,'PS2']]){const o=new T.Group;o.add(k.cyl(.22,.24,MET));k.put(o,k.cyl(.15,.01,'#060606'),0,0,.24);k.put(o,k.cyl(.04,.05,MET),0,0,.24);q('t-ps',o,A(x),B(1493),.03);tx(t,A(x),B(1485))}
  {const o=new T.Group;o.add(k.box(.5,.44,.14,MET));k.put(o,k.box(.36,.3,.01,'#e9eae8'),0,0,.075);k.put(o,k.box(.2,.13,.01,'#101112'),0,0,.082);q('t-usb',o,A(1421),B(1493),.06);tx('USB',A(1421),B(1485))}
  q('t-prev',k.rj45(),A(1454),B(1459),.01);q('t-next',k.rj45(),A(1475),B(1459),.01);tx('PREV',A(1454),B(1447));tx('NEXT',A(1475),B(1447))}
}
/* the picture on the screen: photo of a Vision menu (software 16.1), words as they stand there */
function viScreen(d,w,h){const L=w*.09,m=h*.5,F=(s,b)=>d.font=`${b?700:400} ${s}px "Barlow",Arial,sans-serif`;const g=d.createLinearGradient(0,0,0,h);g.addColorStop(0,'#eceeef');g.addColorStop(1,'#d5d9dc');d.fillStyle=g;d.fillRect(0,0,w,h);d.fillStyle='#fafafa';d.fillRect(L,0,w-L,m);d.fillStyle='#8f959a';d.fillRect(L,0,2,h);d.fillRect(L,m,w-L,2);
 d.textAlign='center';d.fillStyle='#111';F(h*.022);['Home','Up One','Hold','Next'].forEach((t,i)=>{const y=h*(.6+i*.11);d.fillStyle='#4a78ab';d.beginPath();d.moveTo(L/2,y-h*.05);d.lineTo(L/2+h*.022,y-h*.022);d.lineTo(L/2-h*.022,y-h*.022);d.fill();d.fillStyle='#111';d.fillText(t,L/2,y+h*.012)});
 const cx=(w+L)/2;d.fillStyle='#8d9296';d.beginPath();d.moveTo(cx-w*.2,h*.12);d.lineTo(cx,h*.23);d.lineTo(cx+w*.2,h*.12);d.lineTo(cx,h*.205);d.fill();d.fillStyle='#17191b';F(h*.075);'VISION'.split('').forEach((t,i)=>d.fillText(t,cx+(i-2.5)*w*.13,h*.38));
 d.textAlign='left';F(h*.03,1);d.fillText('Main Menu (1-2)',L+12,m+h*.045);F(h*.022);['Master Panel','System Information','Remote Enables:','Editor:      Disabled','GPI:         Disabled'].forEach((t,i)=>{F(h*.022,i==1||i==2);d.fillText(t,L+14,m+h*(.09+i*.035))});
 const btn=(t,x,y,W2,H2)=>{const q=d.createLinearGradient(0,y,0,y+H2);q.addColorStop(0,'#f6f7f8');q.addColorStop(1,'#b9c0c6');d.fillStyle=q;d.strokeStyle='#7d868d';d.beginPath();d.roundRect?d.roundRect(x,y,W2,H2,5):d.rect(x,y,W2,H2);d.fill();d.stroke();d.fillStyle='#111';d.textAlign='center';F(h*.022);t.split('|').forEach((s,i,a)=>d.fillText(s,x+W2/2,y+H2/2+h*.008+(i-(a.length-1)/2)*h*.022,W2-6))};
 ['Back','Forward','Copy Up','Swap'].forEach((t,i)=>btn(t,L+w*(.33+i*.11),m+h*.015,w*.1,h*.04));['Custom|Controls','Disk','Attributes','Clips','Status','Setup','More'].forEach((t,i)=>btn(t,L+w*(.01+i*.131),h*.935-h*.012,i==6?w*.09:w*.12,h*.062))}

/* ---- frames. fx = Octane / QMD-X (8RU), fq = QMD (3RU), fm = MD (3RU) ---- */
function viFrame(k,id){
 const T=k.T,M=viMats(k),{P,MET,BLK}=M,big=id=='fx',W=17.5,FW=19,H=big?14.13:5.25,L=26,ST=P('#8b8e90'),LT=P('#b9bcbd'),DK=P('#5d6062');
 const R=new T.Group;R.scale.setScalar(VI_S*1.1);k.scene.add(R);const O=k.put(R,new T.Group,0,H/2,0),zf=L/2,zr=-L/2;
 {const g=new T.Group;O.add(g);k.put(g,k.box(W,.06,L-.1,ST),0,H/2-.03,0);k.put(g,k.box(W,.06,L-.1,ST),0,-H/2+.03,0);for(const x of [-1,1])k.put(g,k.box(.06,H,L-.1,ST),x*(W/2-.03),0,0);k.put(g,k.box(W,H,.06,LT),0,0,zr+.03);
  const sl=[],n=big?5:2;for(let r=0;r<n;r++)for(let c=0;c<6;c++)for(let i=0;i<4;i++)sl.push([0,(r-(n-1)/2)*(H/n)+(i-1.5)*.24,-9+c*3.7]);for(const x of [-1,1]){const q=viInst(k,new T.BoxGeometry(.012,.09,2.5),sl,'#050505');q.position.x=x*(W/2+.004);g.add(q)}
  for(const x of [-1,1]){k.put(g,k.box((FW-W)/2+.02,H,.1,LT),x*(FW+W)/4,0,zf-.05);for(const y of big?[.985,.336,-.336,-.985]:[.93,-.93])k.put(g,k.rbox(.5,.26,.012,.12,'#030303',.002),x*(FW/2-.38),y*(H/2-.28),zf)}
  k.part('f-body',g,{at:[W*.2,H/2,2],n:[0,1,.2],zoom:22})}
 /* front, behind the door: px of the customer sheet */
 {const fx=big?19/827:19/814,x0=big?-10:879,y0=big?251:431,sy=H/(big?610:226),X=x=>(x-x0)*fx-FW/2,V=y=>H/2-(y-y0)*sy,z=zf-1.3,g=k.put(O,new T.Group,0,0,z);
  const Q=(i,o,x,y,zz=0,q={})=>k.part(i,k.put(g,o,X(x),V(y),zz),{az:.1,el:.12,zoom:5,...q}),tx=(s,x,y,h=.16,c='#101112')=>k.put(g,k.text(s,{h,color:c,w:700}),X(x),V(y),.06);
  k.put(g,k.box(W-.1,H-.1,.04,P('#2a2c2e')),0,0,-2.2);
  /* slot 0, fan board */
  const a=big?[43,102]:[933,987],m=(a[0]+a[1])/2,w=(a[1]-a[0])*fx,o=new T.Group;o.add(k.rbox(w,H-.45,.12,.08,DK,.02));k.put(o,k.box(.3,H-.4,.08,P('#7b7e80')),-w/2-.25,0,0);
  if(big){const q=k.put(o,k.rbox(.72,2.45,.7,.1,P('#4c4f51'),.04),-w/2+.36,V(623),0);for(let i=0;i<4;i++){const s=k.box(.24,.05,.02,BLK);s.rotation.z=-.7;k.put(o,s,-w/2+.36,V(585+i*12),.72)}}
  Q('f-fan',o,m,y0+(big?305:113),0,{zoom:9});
  if(big){const s=new T.Group;s.add(k.rbox(.14,1.9,.03,.05,'#0a0b0b',.006));for(let i=0;i<7;i++)k.put(s,k.cyl(.035,.02,P(i==6?'#7a3a30':'#4d7a52')),0,.8-i*.26,.03);Q('f-stat',s,97,420,.12,{zoom:3});'STATUS'.split('').forEach((t,i)=>tx(t,86,381+i*9.4,.13));tx('FAN',82,450,.11);tx('FAIL',82,457,.11);tx('MAIN',75,776,.16);tx('POWER',75,784,.16)}
  {const s=new T.Group;s.add(k.rbox(.68,1.12,.06,.03,'#0b0c0d',.01));const r=k.put(s,k.rbox(.54,.96,.14,.03,'#1a1b1d',.03),0,0,.03);r.rotation.x=-.12;if(big)Q('f-main',s,75,820,.12,{zoom:3});else{s.scale.set(1,.5,1);Q('f-main',s,960,636,.12,{zoom:3})}}
  /* boards */
  const bl=big?[104,545]:[991,1427],bw=(bl[1]-bl[0])*fx,S=big?[[1,338,''],[2,401,'v'],[3,464,'q'],[4,527,'v'],[5,590,'x'],[6,653,'q'],[7,716,'v'],[8,779,'q'],[9,843,'v']]:[[1,487,'v'],[2,558,'q'],[3,639,'v']];
  for(const [n,y,t] of S){const q=new T.Group;for(const s of [-1,1])k.put(q,k.box(.12,.22,1.9,P('#d9dbd8')),s*(bw/2-.08),0,-.9);if(t){k.put(q,k.box(bw-.3,.07,2.1,P('#1f5a3a')),0,.02,-1.0);for(const s of [-1,1])k.put(q,k.box(.7,.16,.12,P('#c9ccca')),s*(bw/2-.55),.02,.1)}k.part({v:'f-vp',q:'f-st',x:'f-xp','':'f-slots'}[t],k.put(g,q,X((bl[0]+bl[1])/2),V(y),0),{az:0,el:.2,zoom:8,at:[0,0,.1]})}
  S.forEach(([n,y])=>k.put(g,k.text('Slot '+n,{h:.2,color:'#c9cccd',w:600}),X(bl[1]-40),V(y-12),-2.1));
  k.put(g,k.box(.06,H-.1,2.1,LT),X(bl[1]+2),0,-1.1);k.put(g,k.box(.06,H-.1,2.1,LT),X(bl[0]-3),0,-1.1);
  /* power supplies */
  const pl=big?[454,572,690,808]:[474,591],pw=(big?219:216)*fx,ph=(big?68:67)*sy,pc=big?665:1543;
  pl.forEach((y,i)=>{const q=new T.Group;q.add(k.rbox(pw,ph,.14,.1,DK,.03));k.put(q,k.box(pw-.1,ph-.1,2,P('#3b3d3f')),0,0,-1);k.put(q,k.rbox(pw*.5,ph*.46,.12,.12,P('#4c4f51'),.03),pw*.22,-ph*.25,.13);for(const [n,xx] of [[3,-.2],[4,.02]])for(let j=0;j<n;j++){const s=k.box(.04,.24,.012,BLK);s.rotation.z=-.7;k.put(q,s,pw*xx+j*.22,-ph*.28,xx>0?.26:.146)}
   k.put(q,k.text('Power Supply',{h:.2,color:'#101112'}),0,ph*.22,.146);const r=new T.Group;r.add(k.rbox(.54,.72,.05,.02,'#0b0c0d',.01));k.put(r,k.rbox(.44,.6,.1,.02,'#e4e4e0',.02),0,0,.03);k.put(q,r,-pw*.38,-ph*.12,.14);
   const l=new T.Group;l.add(k.rbox(1.18,.3,.06,.03,MET,.01));for(const s of [-.1,.3])k.put(l,k.screw(.09),s,0,.06);k.put(q,l,-pw/2+.42,ph/2-.24,.16);Q('f-ps',q,pc,y,0,{zoom:7});k.put(g,k.box(pw+.3,.07,2,BLK),X(pc),V(y)-ph/2-.05,-1)})}
 /* doors: drawn by Ross for the QMD (Figure 3.1) and the MD (Figures 3.2 and 3.3) */
 VI_DOOR.o=null;VI_DOOR.k=id;
 if(id=='fq'){const d=k.group(R,-FW/2+.2,0,zf+.12),g=k.put(d,new T.Group,FW/2-.2,H/2,0),D=P('#9a9da0');k.put(g,k.box(FW,H-.1,.1,D),0,0,.05);for(const y of [-1,1])k.put(g,k.box(FW-.6,.08,.5,D),0,y*(H/2-.1),-.18);
   const v=k.plate([[-9.2,2.35],[-1.2,-1.35],[8.9,.75],[-1.2,-.25]],.03,BLK,.004);k.put(g,v,0,0,.1);const dots=[];for(let i=0;i<3;i++)for(let j=0;j<6;j++)dots.push([-7.55+i*.24,-.15-j*.3,.105]);const cg=new T.CylinderGeometry(.07,.07,.012,12);cg.rotateX(Math.PI/2);g.add(viInst(k,cg,dots,'#050505'));
   const q=k.rbox(.62,1.25,.08,.06,P('#d5d7d6'),.02);k.part('f-latch',k.put(g,q,8.1,-.25,.1),{zoom:4});k.put(g,k.text('ROSS',{h:.36,color:'#c0392b',w:900}),7.9,1.15,.106);k.part('f-door',g,{at:[0,.6,.12],zoom:10});VI_DOOR.o=d}
 if(id=='fm'){const d=k.group(R,0,.05,zf+.12),g=k.put(d,new T.Group,0,H/2-.05,0),D=P('#7e8890'),pts=[];for(let i=0;i<=24;i++){const x=-FW/2+FW*i/24;pts.push([x,.55+.5*Math.cos((x/FW)*Math.PI)])}pts.push([FW/2,0],[-FW/2,0]);const q=k.plate(pts.map(p=>[p[0],-p[1]]).reverse(),H-.1,D,.02);q.rotation.x=-Math.PI/2;k.put(g,q,0,-H/2+.05,0);
   const f=k.put(g,new T.Group,0,.5,1.06);f.add(k.cyl(.95,.05,P('#b9bec2')));k.put(f,k.ring(.85,.72,.05,P('#4a5157')),0,0,.05);const a=k.plate([[-.6,-.2],[.35,-.2],[.6,.22],[-.35,.22]],.06,P('#4a5157'),.01);k.put(f,a,0,0,.05);k.part('f-latch',f,{zoom:4});
   const t=k.put(g,k.text('MD',{h:1.15,color:'#2f353a',w:900}),-5.4,.2,1.0);t.rotation.y=-.09;const u=k.put(g,k.text('ROSS',{h:.62,color:'#2f353a',w:900}),6,.5,.92);u.rotation.y=.12;
   k.part('f-door',g,{at:[0,.6,1],zoom:10});VI_DOOR.o=d}
 /* rear: px of the customer sheet, u from the left as you look at the back */
 const e=W/726,sy=H/(big?586:224),oy=big?676:208,U=x=>(x-281)*e,V=y=>H-(y-oy)*sy,g=k.put(O,new T.Group,W/2,-H/2,zr);g.rotation.y=Math.PI;
 const tx=(s,x,y,h=.15,c='#111',r)=>{const m=k.put(g,k.text(s,{h,color:c,w:800}),U(x),V(y),.05);if(r)m.rotation.z=r},Q=(i,o,x,y,q={})=>k.part(i,k.put(g,o,U(x),V(y),.03),{az:-.1,el:.1,zoom:4,...q});
 const rows=big?[['A',718,'cpu'],['B',759,''],['C',811,'ref'],['D',846,'in'],['E',881,'in'],['F',933,'in'],['G',968,'in'],['H',1003,'in'],['I',1055,'out'],['J',1091,'out'],['K',1126,'out'],['L',1176,''],['M',1212,'']]:[['A',249,'cpu'],['B',289,'out'],['C',324,'ref'],['D',359,'in'],['E',394,id=='fm'?'':'inout']];
 const all={in:[],out:[],ref:[],io:[]},PL=P('#dfe1df');
 for(const [n,y,t] of rows){const h=(n=='A'?39:33)*sy;const q=new T.Group;q.add(k.box(572*e,h,.03,PL));for(const x of [-1,1]){const s=k.cyl(.24,.09,MET);k.put(s,k.box(.36,.05,.02,'#2b2d2f'),0,0,.09).rotation.z=.8;k.put(q,s,x*564*e/2,0,.015)}k.part(t=='cpu'?'f-cpu':t==''?'f-blank':t=='out'?'f-outb':t=='inout'?'f-e':'f-inb',k.put(g,q,U(635),V(y),.012),{az:-.1,el:.1,zoom:12,at:[-5.2,0,.1]});tx(n,big?932:932,y,.17,'#111');
  const w={cpu:'CPU',out:'OUT',ref:'IN',in:'IN',inout:'IN'}[t];if(w)tx(w,369,y,.15,'#111',Math.PI/2);
  if(['out','ref','in','inout'].includes(t)){for(let i=0;i<16;i++){(t=='out'?all.out:t=='inout'?all.io:all.in).push([U(464+28*i),V(y)+.0]);tx(i+1+'',454+28*i,y-(big?13:13),.12)}}
  if(t=='ref'){all.ref.push([U(386),V(y)],[U(415),V(y)]);const l=k.cyl(.06,.03,P('#7fb06a'));Q('f-lock',l,441,y-2,{zoom:2.5});tx('REF',400,y-14,.12);tx('LOOP',400,y+14,.1);tx('LOCK',441,y+8,.1)}}
 {const nut=new T.CylinderGeometry(.3,.3,.12,6);nut.rotateX(Math.PI/2);nut.translate(0,0,.06);const bar=new T.CylinderGeometry(.21,.21,.46,28);bar.rotateX(Math.PI/2);bar.translate(0,0,.23);const lug=new T.CylinderGeometry(.04,.04,.56,10);lug.rotateZ(Math.PI/2);lug.translate(0,0,.36);const hole=new T.CylinderGeometry(.165,.165,.01,24);hole.rotateX(Math.PI/2);hole.translate(0,0,.462);const di=new T.CylinderGeometry(.11,.11,.012,20);di.rotateX(Math.PI/2);di.translate(0,0,.464);const pin=new T.CylinderGeometry(.04,.04,.02,12);pin.rotateX(Math.PI/2);pin.translate(0,0,.472);
  const set=(i,l,x)=>{if(!l.length)return;l=l.map(p=>[p[0],p[1],.03]);const q=new T.Group;for(const [ge,m] of [[nut,MET],[bar,MET],[lug,MET],[hole,'#050606'],[di,'#e9ebec'],[pin,'#d9b45a']]){const a=viInst(k,ge,l,m);a.castShadow=ge==bar;q.add(a)}g.add(q);const c=l[Math.floor(l.length/2)];k.part(i,q,{at:[c[0],c[1],.4],az:-.1,el:.1,zoom:9,...x})};
  set('f-in',all.in);set('f-out',all.out);set('f-io',all.io);set('f-ref',all.ref,{zoom:3.4});const y=rows[0][1];set('f-ltc',[[U(868),V(y)]],{zoom:3.4});tx('LTC',893,y,.14);
  for(const [x,t] of [[400,'LAN1'],[435,'LAN2']]){Q('f-lan',k.rj45(),x,y,{zoom:3});tx(t,x,y-16,.13);tx('10/100',x,y+16,.11)}
  Q('f-gpi',k.dsub(1.6,.34,25,{}),497,y+3);tx('GP I/O',497,y-9,.13);[574,632,690,748].forEach((x,i)=>{Q('f-per',k.dsub(.72,.34,9,{}),x,y+3);tx('PERIPH'+(i+1),x,y-9,.13)});
  Q('f-panel',k.rj45(),795,y+4,{zoom:3});tx('PANEL',795,y-12,.12);const us=new T.Group;for(const v of [.16,-.16]){k.put(us,k.box(.56,.27,.06,MET),0,v,.02);k.put(us,k.box(.46,.17,.02,'#050505'),0,v,.045);k.put(us,k.box(.4,.05,.02,'#ececea'),0,v+.03,.055)}Q('f-usb',us,827,y,{zoom:3});tx('USB',827,y+17,.12)}
 (big?[784,908,1032,1156]:[271,359]).forEach((y,i)=>{const q=viIec(k,M);q.rotation.z=Math.PI/2;Q('f-ac',q,319,y,{zoom:4});if(big)tx('PS '+(i+1),319,y+49,.16);else tx('PS '+(i+1),341,y,.16,'#111',Math.PI/2)});
 {const l=[];for(const x of [353,499,644,789,934])for(const y of big?[687,1250]:[216,424])l.push([x,y]);for(const y of big?[700,834,967,1099,1232]:[234,367])l.push([big?293:287,y],[big?995:999,y]);l.forEach(([x,y])=>k.put(g,k.screw(.11),U(x),V(y),.002));if(big)for(const y of [785,905,1028,1150,1237]){k.put(g,k.box(572*e,.2,.03,LT),U(635),V(y),.012);for(const x of [354,916])k.put(g,k.screw(.09),U(x),V(y),.03)}}
}
function viBuild(k,id){return VI_L[id]?viPanel(k,id):id=='ts'?viTouch(k):viFrame(k,id)}
