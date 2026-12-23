/* Ross Carbonite Black 3D models. Inches; 1 inch = CB_S units.
   Top of the panels: Ross's dimension drawings. Side and back: the Panel QuickStart. Colours and shapes: the brochure photos.
   Frame: the Hardware QuickStart and the published sizes. */
const CB_S=.25,CB_TILT=9.9*Math.PI/180;
/* names on the ten menu buttons, from the picture in the panel manual */
const CB_MN=['Status','Option','System','Ref','Config','Reset','User','Pers','Save','Load'];
/* CB9: names above the key bus as pictured in the 2026 panel manual (its user buttons are in layout.js) */
const CB_9K=['ME 1','','MiniME 1','MiniME 2','','MS 1','','',''];
const CB_DOOR={set(f){const d=CB_DOOR.o;if(!d)return;const a=Math.min(1,f/.4),b=Math.max(0,(f-.4)/.6);d.position.set(0,CB_DOOR.y*(1),CB_DOOR.z+a*1.6+b*3);d.rotation.x=-b*Math.PI/2}};

function cbMats(k){const T=k.T,m={},P=(c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:0,shininess:1,...o});q.color.convertSRGBToLinear();return q})();
 return {P,MET:k.mat('#969ca0',{metalness:.85,roughness:.25}),SIL:k.mat('#d3d7d9',{metalness:.35,roughness:.4}),BLK:P('#0b0c0d'),DECK:P('#141618'),BODY:P('#1d1f21')}}

function cbPanel(k,id){
 const T=k.T,D=CB_L[id],W=D.w,L=D.d,nine=id=='cb9',{P,MET,SIL,BLK,DECK,BODY}=cbMats(k),F={n:[0,-.55,1],az:0,el:.16};
 const R=new T.Group;R.scale.setScalar(CB_S);k.scene.add(R);
 const c=Math.cos(CB_TILT),s=Math.sin(CB_TILT),low=nine?-1:-1.33,base=-low+.19,dep=nine?L:L*c;
 const O=k.put(R,new T.Group,-W/2,base,dep/2);
 const top=k.put(O,new T.Group,0,0,0);top.rotation.x=nine?-Math.PI/2:-Math.PI/2+CB_TILT;   /* x right, y away from you along the top, z out */
 const Y=y=>L-y;
 /* ---- top plate and body ---- */
 if(nine){
  const o=(w,h,r)=>[[-w/2+r,-h/2],[w/2-r,-h/2],[w/2,-h/2+r],[w/2,h/2-r],[w/2-r,h/2],[-w/2+r,h/2],[-w/2,h/2-r],[-w/2,-h/2+r]];
  const g=new T.Group;top.add(g);k.put(g,k.plate(o(W,L,.45),.35,P('#54585b'),.05),W/2,L/2,-.35);
  for(const [y,h] of [[2.52,4.05],[7.24,4.64]]){k.put(g,k.plate(o(15.21,h,.12),.03,BLK,.01),8.11,Y(y),0);k.put(g,k.box(15,.08,.01,'#e9ebec'),8.11,Y(y)-h/2+.1,.03);k.put(g,k.box(.09,h-.2,.01,'#e9ebec'),8.11+7.45,Y(y),.03)}
  k.put(g,k.box(.09,4.4,.01,'#e9ebec'),8.51,Y(7.25),.03);
  k.part('deck',g,{at:[W*.3,L*.6,.05],n:F.n,az:0,el:.16});
  const b=k.put(O,k.box(W-1,.85,L-1,BODY),W/2,-.6,-L/2);k.part('body',b,{at:[0,-.2,L/2-.5],zoom:9});
 }else{
  const g=new T.Group;top.add(g);k.put(g,k.rbox(W,L,.12,.35,DECK,.03),W/2,L/2,-.12);
  /* gloss inlays with a thin light line under and to the right of them, as in the brochure */
  const bx=Math.max(...D.b['bus-key'].map(b=>b[0]))+.52,GL=P('#060708'),LN=k.mat('#c9ced1'),r=D.rows,ys=[.55,...r.map(v=>v-.42),L-.55];
  for(let i=0;i<ys.length-1;i++)for(const [a,b] of [[.62,bx],[bx+.1,W-.6]]){const y0=ys[i]+(i?.04:0),y1=ys[i+1]-.06;k.put(g,k.rbox(b-a,y1-y0,.012,.02,GL,.002),(a+b)/2,Y((y0+y1)/2),0);k.put(g,k.box(b-a,.025,.006,LN),(a+b)/2,Y(y1)-.01,.01);k.put(g,k.box(.025,y1-y0,.006,LN),b,Y((y0+y1)/2),.01)}
  k.part('deck',g,{at:[W*.55,Y(1.2),.02],n:F.n,az:0,el:.16});
  /* silver strip: along the front and tapering along both sides */
  const t=new T.Group;top.add(t);k.put(t,k.rbox(W-.02,.16,.13,.03,SIL,.02),W/2,.06,-.25);
  for(const x of [.05,W-.05])k.put(t,k.plate([[0,-.25],[L*.68,-.12],[0,-.12]],.08,SIL,.01),x-.04,0,0).rotation.set(Math.PI/2,Math.PI/2,0);
  k.part('trim',t,{at:[W*.4,0,-.2],n:[0,-1,.4],az:0,el:.1});
  /* body: side view from the desk mounting drawing */
  const e=L*c-.1,h=L*s,pts=[[.35,-.22],[.53,low],[e+.2,low],[e+.2,h-1.55],[e,h-.24]],b=new T.Group;O.add(b);
  const q=k.plate(pts,W-1,BODY,.03);q.rotation.y=Math.PI/2;k.put(b,q,.5,0,0);
  for(const x of [1.2,W-1.2])for(const z of [1.6,L*c-1.4])k.put(b,k.box(.85,.19,.8,'#050606'),x,low-.09,-z);
  k.part('body',b,{at:[W*.72,-.75,-.4],n:[0,0,1],zoom:9});
  if(id=='cb3x'){const g=k.put(O,new T.Group,.49,0,0),S=[];for(let i=0;i<11;i++){const z=i==0?1.5:i<8?3.9+(i-1)*1.75:17.2+(i-8)*1.5;for(let j=0;j<8;j++)S.push([z,low+.42+j*.21])}
   for(const [z,y] of S)k.put(g,k.box(.03,.09,i0(z),'#000000'),0,y,-z);function i0(z){return z>17?1.15:z<2?.9:1.35}k.part('slots',g,{at:[0,-.6,-9],n:[-1,0,0],zoom:8,az:0})}
  cbRear(k,O,id,W,L*c,h,low,{MET,BODY,P});
 }
 /* ---- buttons: one merged mesh per control ---- */
 const merge=(geo,pos,m)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position.array,n=g.attributes.normal.array,v=new Float32Array(p.length*pos.length),q=new Float32Array(v.length);pos.forEach(([x,y,z],j)=>{const o=j*p.length;for(let i=0;i<p.length;i+=3){v[o+i]=p[i]+x;v[o+i+1]=p[i+1]+y;v[o+i+2]=p[i+2]+z}q.set(n,o)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(v,3));G.setAttribute('normal',new T.BufferAttribute(q,3));const M=k.mesh(G,m);M.receiveShadow=false;return M};
 /* A button cap: rounded square, straight sides, rounded top edge. */
 const key=(w,d,r,b)=>{const N=8,ring=(z,t)=>{const o=[],R=Math.max(.012,r-t),a=w/2-t-R;for(const [sx,sy,q] of [[1,-1,-1],[1,1,0],[-1,1,1],[-1,-1,2]])for(let i=0;i<=N;i++){const u=(q+i/N)*Math.PI/2;o.push([sx*a+R*Math.cos(u),sy*a+R*Math.sin(u),z])}return o},
  A=[ring(0,0),...[0,.25,.5,.75,1].map(t=>ring(d-b+b*Math.sin(t*Math.PI/2),b*(1-Math.cos(t*Math.PI/2))))],v=[],n=A[0].length,m=A[A.length-1];
  for(let j=0;j<A.length-1;j++)for(let i=0;i<n;i++){const e=(i+1)%n;v.push(...A[j][i],...A[j][e],...A[j+1][e],...A[j][i],...A[j+1][e],...A[j+1][i])}
  for(let i=0;i<n;i++)v.push(0,0,d,...m[i],...m[(i+1)%n]);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g};
 const geo={},cap=w=>geo[w]??={c:key(w-.06,nine?.14:.2,nine?.05:.14,nine?.03:.065),h:k.rbox(w+.03,w+.03,.03,.08,BLK,.01).geometry},CAP=nine?P('#e6e8e9'):P('#7fb0d6'),lab=[];
 for(const i in D.b){const by={},all=D.b[i],q=new T.Group;all.forEach(b=>(by[b[2]]??=[]).push(b));
  for(const w in by){const g=cap(+w),p=by[w].map(b=>[b[0],Y(b[1])]);q.add(merge(g.h,p.map(a=>[...a,.012]),BLK));q.add(merge(g.c,p.map(a=>[...a,.035]),CAP))}
  all.forEach((b,n)=>{const t=b[3]||'';if(t||nine)lab.push([t,b[0],b[1],b[2],i,n])});
  const f=all[Math.floor((all.length-1)/2)];top.add(q);k.part(i,q,{...F,at:[f[0],Y(f[1]),.24]})}
 /* ---- small displays ---- */
 const MNW=.56,MNH=.42,mn=(id,l,col)=>{const q=new T.Group,g=k.rbox(.72,.71,.1,.03,BLK,.01).geometry,h=new T.BoxGeometry(MNW,MNH,.01);const A={};q.add(merge(g,l.map(a=>[a[0],Y(a[1]),.012]),BLK));l.forEach((a,n)=>(A[col(n)]??=[]).push([a[0],Y(a[1]),.118]));for(const c in A)q.add(merge(h,A[c],new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false})));const f=l[Math.floor((l.length-1)/2)];top.add(q);k.part(id,q,{...F,at:[f[0],Y(f[1]),.13]})};
 if(!nine){mn('menu-mn',D.m.menu,n=>n==4?'#1f9a3a':'#c65a12');mn('mnem',D.m.bus,()=>'#c65a12');mn('k-mnem',D.m.key,()=>'#c65a12');D.m.menu.forEach((a,n)=>lab.push([CB_MN[n],a[0],a[1],.5,'mn',n]))}
 const disp=(i,[x,y,w,h],txt)=>{const q=new T.Group;q.add(k.rbox(w+.06,h+.06,.03,.03,'#050607',.005));k.put(q,k.screen(w-.06,h-.06,Math.round(w*110),(c,a,b)=>{c.fillStyle='#0a130a';c.fillRect(0,0,a,b)}),0,0,.034);k.part(i,k.put(top,q,x,Y(y),.012),F)};
 disp('menu-disp',D.menu);D.em.forEach(e=>disp('em-disp',e));
 D.kn.slice(0,3).forEach(([x,y])=>{const q=new T.Group;q.add(k.cyl(.35,.04,'#0c0d0e'));q.add(k.knob(nine?.22:.27,nine?.5:.75,{n:14,mark:0,m:P('#141618')}));k.part('menu-knobs',k.put(top,q,x,Y(y),.012),{...F,turn:1})});
 /* ---- positioner ---- */
 if(nine){const q=new T.Group;q.add(k.ring(.54,.42,.05,MET));q.add(k.cyl(.44,.04,BLK));const l=new T.LatheGeometry([[0,0],[.33,0],[.27,.25],[.12,.4],[.1,.9],[.23,1],[.23,1.12],[0,1.14]].map(p=>new T.Vector2(...p)),36);l.rotateX(Math.PI/2);k.put(q,k.mesh(l,P('#141618')),0,0,.04);k.part('pos',k.put(top,q,14.25,Y(3.68),.03),{...F,at:[0,0,1]});
  const n=new T.Group;n.add(k.cyl(.25,.04,'#0c0d0e'));n.add(k.knob(.22,.5,{n:14,mark:0,m:P('#141618')}));k.part('pos-knob',k.put(top,n,14.83,Y(2.66),.03),{...F,turn:1})}
 else{const q=new T.Group;q.add(k.ring(1.12,.84,.08,P('#202224')));for(let i=0;i<4;i++){const a=i*Math.PI/2;k.put(q,k.screw(.08),Math.cos(a)*.97,Math.sin(a)*.97,.07)}
  const l=new T.LatheGeometry([[0,0],[.84,0],[.82,.12],[.72,.2],[.66,.32],[.52,.42],[.4,.56],[.32,.9],[.56,1.12],[.62,1.35],[.62,2],[.5,2.2],[0,2.24]].map(p=>new T.Vector2(...p)),56);l.rotateX(Math.PI/2);k.put(q,k.mesh(l,P('#141618')),0,0,.04);k.part('pos',k.put(top,q,D.joy[0],Y(D.joy[1]),.012),{...F,at:[0,0,1.8]})}
 /* ---- faders ---- */
 if(nine){const q=new T.Group;q.add(k.box(.28,2.84,.02,'#000000'));const g=new T.LatheGeometry([[0,-.78],[.22,-.78],[.3,0],[.22,.78],[0,.78]].map(p=>new T.Vector2(...p)),30);g.rotateZ(Math.PI/2);k.put(q,k.box(.16,.1,.9,MET),0,.06,.45);k.put(q,k.mesh(g,MET),.02,.06,1);k.part('fader',k.put(top,q,14.06,Y(7.59),.035),{...F,at:[0,0,.6]})}
 else D.fd.forEach(([x,y],j)=>{const C=k.put(top,new T.Group,x-.8,Y(y)-1.66,.012);C.add(k.put(new T.Group,k.box(1.6,3.32,.02,BLK),.8,1.66,.01));
  const s2=[],n=22,R=2.83,z0=-2.24;for(let i=0;i<=n;i++){const v=-1.64+3.28*i/n;s2.push([v+1.66,z0+Math.sqrt(R*R-v*v)])}const hr=v=>.36+.4*Math.pow(Math.abs(v-1.66)/1.66,1.6),V=[],I=[];
  s2.forEach(([v,z])=>{const h=hr(v);V.push(.8-h,v,z,.8+h,v,z,.8-h,v,0,.8+h,v,0)});for(let i=0;i<n;i++){const a=i*4,b=a+4;I.push(a,a+1,b,b,a+1,b+1,a+2,a,b+2,b+2,a,b,a+1,a+3,b+1,b+1,a+3,b+3)}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(V,3));q.setIndex(I);const w=q.toNonIndexed();w.computeVertexNormals();const m=k.mesh(w,P('#121315',{side:T.DoubleSide}));m.material.shadowSide=T.BackSide;C.add(m);
  C.add(k.cable([[.08,2.4,.1],[.02,2.75,.75],[-.05,3.15,1.35]],.075,MET));
  const g=new T.LatheGeometry([[0,-1.14],[.24,-1.14],[.3,-1.05],[.3,-.92],[.33,-.85],[.36,0],[.33,.85],[.3,.92],[.3,1.05],[.24,1.14],[0,1.14]].map(p=>new T.Vector2(...p)),36);g.rotateZ(Math.PI/2);k.put(C,k.mesh(g,MET),.72,3.15,1.35);
  k.part('fader',C,{...F,at:[.8,1.66,.7]});
  const [tx,ty]=D.tb[j],b=new T.Group;b.add(k.box(.2,3.15,.02,'#050607'));for(let i=0;i<30;i++)k.put(b,k.box(.17,.075,.02,P('#29c13a')),0,-1.52+i*.105,.012);k.part('t-bar',k.put(top,b,tx+.02,Y(ty),.012),F)});
 /* ---- on-air lights ---- */
 if(nine){const q=new T.Group;for(const x of [9.71,10.32,10.92,11.53]){k.put(q,k.cyl(.12,.02,'#050606'),x,0,0);k.put(q,k.cyl(.07,.05,P('#560f0d')),x,0,0)}k.part('onair',k.put(top,q,0,Y(6.1),.03),{...F,at:[10.6,0,0]})}
 else D.oa.forEach(([x,y])=>{const q=new T.Group;q.add(k.rbox(2.56,.31,.02,.05,'#050606',.005));for(let i=0;i<4;i++)k.put(q,k.rbox(.42,.24,.02,.03,P('#560f0d'),.004),-1+i*.667,0,.02);k.part('onair',k.put(top,q,x,Y(y),.012),F)});
 /* ---- USB ---- */
 {const q=new T.Group;q.add(k.frame(.62,.35,.04,.05,.02,MET));q.add(k.box(.52,.25,.02,'#050606'));k.put(q,k.box(.42,.08,.03,'#e8e8e4'),0,.03,.01);if(nine)q.rotation.z=Math.PI/2;const u=nine?[5.49,3.03]:D.usb;k.part('usb',k.put(top,q,u[0],Y(u[1]),nine?.03:.012),F)}
 /* ---- printed texts ---- */
 const N=W>20?2:1,rs=nine?[L]:[...D.rows.slice(0).map(v=>v-.4),L];let y0=0;
 for(const y1 of rs){for(let n=0;n<N;n++){const x0=W*n/N,w=W/N,h=y1-y0,px=Math.min(150,4096/w),Q=y0,
   sheet=(z,fn)=>{const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);const d=c.getContext('2d');d.textAlign='center';d.textBaseline='middle';fn(d,x=>(x-x0)*px,y=>(y-Q)*px,px);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=2;m.raycast=()=>{};k.put(top,m,x0+w/2,Y(Q+h/2),z)};
   const inn=l=>l[1]>=x0-.4&&l[1]<x0+w+.4&&l[2]>Q-.3&&l[2]<y1+.3,ft=(d,s,wt=700)=>d.font=`${wt} ${s}px "Barlow Semi Condensed",Arial Narrow,Arial,sans-serif`;
   sheet(nine?.19:.248,(d,X,Yy,p)=>lab.filter(inn).filter(l=>l[4]!='mn').forEach(([l,x,y,sz,i,j])=>{const a=l.split('|'),two=/^b-/.test(i),mw=(sz-.1)*p,u=X(x),v=Yy(y);
     if(nine&&i=='menu-mn')return cb9pat(d,u,v,sz*p-.07*p,j);
     if(nine&&(i=='g-store'||i=='g-recall')){d.fillStyle='#0b0c0d';d.fillRect(u-.21*p,v-.21*p,.42*p,.42*p)}
     if(nine&&i=='bus-key'){d.fillStyle='#0b0c0d';d.fillRect(u-.21*p,v-.21*p,.42*p,.2*p);d.fillStyle='#f4f6f7';ft(d,.1*p);d.fillText(CB_9K[j],u,v-.1*p,mw);d.fillStyle='#0b0c0d';ft(d,(l.length>1?.13:.2)*p);d.fillText(l,u,v+.115*p,mw);return}
     if(two){d.fillStyle='#0b0c0d';d.fillRect(u-(sz/2-.09)*p,v,(sz-.18)*p,(sz/2-.09)*p)}
     if(nine&&i.startsWith('u-')&&(a[0]=='ME'||a[0]=='MiniME')){d.fillStyle='#0b0c0d';d.fillRect(u-.21*p,v-.21*p,.42*p,.42*p)}
     const inv=nine&&(i=='g-store'||i=='g-recall'||(i.startsWith('u-')&&(a[0]=='ME'||a[0]=='MiniME'))),big=/^\d$/.test(l);
     a.forEach((t,n)=>{ft(d,(big?(sz>.55?.32:.26):sz>.6?.155:sz>.55?.145:.125)*p);d.fillStyle=inv||(two&&n)?'#f4f6f7':'#0b0c0d';d.fillText(t,u,v+(a.length>1?(n?.095:-.095)*p:0),mw)})}));
   sheet(.142,(d,X,Yy,p)=>{lab.filter(inn).filter(l=>l[4]=='mn').forEach(([l,x,y])=>{ft(d,.17*p);d.fillStyle='#150800';d.fillText(l,X(x),Yy(y),.5*p)})});
   sheet(nine?.036:.02,(d,X,Yy,p)=>{d.fillStyle='#e8eaeb';D.ln.forEach(([x,y,w])=>d.fillRect(X(x),Yy(y)-.015*p,w*p,(nine?.05:.03)*p));d.textAlign='left';D.tx.forEach(([x,y,w,h,t])=>{ft(d,h*.86*p,600);const m=d.measureText(t).width;d.save();d.translate(X(x),Yy(y));d.scale(w*p/m,1);d.fillText(t,0,0);d.restore()})})}
  y0=y1}
}
/* CB9: wipe pattern signs with a number, on the ten menu buttons */
function cb9pat(d,x,y,s,n){const h=s/2,B='#0b0c0d',W='#f7f8f8',r=(a,b,c,e)=>{d.fillStyle=B;d.fillRect(x+a*s-h,y+b*s-h,c*s,e*s)};let t=[x,y],c=W;d.fillStyle=W;d.fillRect(x-h,y-h,s,s);
 if(n==0){r(0,0,.5,1);t=[x-h/2,y]}if(n==1){r(0,0,1,.5);t=[x,y-h/2]}if(n==2)r(.25,0,.5,1);if(n==3)r(0,.25,1,.5);if(n==4){d.fillStyle=B;d.beginPath();d.moveTo(x-h,y-h);d.lineTo(x+h,y-h);d.lineTo(x-h,y+h);d.fill();t=[x-h/2,y-h/2]}
 if(n==5){r(.5,0,.5,.5);t=[x+h/2,y-h/2]}if(n==6){r(0,0,.5,.5);t=[x-h/2,y-h/2]}if(n==7)r(.25,.25,.5,.5);if(n==8){d.fillStyle=B;d.beginPath();d.arc(x,y,s*.3,0,7);d.fill()}if(n==9){d.fillStyle=B;d.beginPath();d.moveTo(x,y-s*.4);d.lineTo(x+s*.4,y);d.lineTo(x,y+s*.4);d.lineTo(x-s*.4,y);d.fill()}
 d.fillStyle=c;d.font=`700 ${s*.42}px Arial`;d.fillText(n,...t)}

/* back of a panel. Ross draws it for the CB1S only; there the parts are shown, on the other sizes the back is left plain */
function cbRear(k,O,id,W,dep,h,low,{MET,P}){
 if(id!='cb1s')return;
 const T=k.T,g=k.put(O,new T.Group,W-.5,low,-dep-.13);g.rotation.y=Math.PI;const IV='#dcdad0';   /* u from the left of the back view, v up from the lower edge */
 const Q=(i,o,u,v,x={})=>k.part(i,k.put(g,o,u-.5,v,x.z||0),{az:-.12,el:.12,zoom:3,...x}),tx=(s,u,v,h=.1)=>k.put(g,k.text(s,{h,color:'#e6e9ea'}),u-.5,v,.012);
 {const o=new T.Group;o.rotation.x=0;o.add(k.rbox(.68,.44,.06,.03,'#2b2e30',.01));const r=k.put(o,k.rbox(.42,.3,.1,.02,'#0c0d0e',.02),0,0,.04);r.rotation.y=.12;k.put(o,k.box(.1,.26,.01,'#7d8386'),.22,0,.1);Q('r-power',o,3.37,2.2,{z:-.12});const t=k.put(g,k.text('POWER',{h:.1,color:'#e6e9ea'}),3.37-.5,1.87,-.02)}
 const psu=()=>{const o=new T.Group;o.add(k.rbox(.44,.33,.22,.02,IV,.01));k.put(o,k.box(.15,.14,.16,IV),0,.23,.08);for(let i=0;i<3;i++)for(let j=0;j<2;j++){k.put(o,k.box(.1,.11,.01,'#050606'),-.125+i*.125,-.065+j*.13,.22);k.put(o,k.box(.04,.04,.012,'#d9b45a'),-.125+i*.125,-.065+j*.13,.222)}return o};
 for(const [u,n] of [[4.52,'PS1'],[5.22,'PS2']]){Q('r-psu',psu(),u,.5);tx(n,u+.02,.2)}
 {const o=new T.Group;o.add(k.rbox(.46,.24,.1,.02,'#050606',.01));for(let i=0;i<4;i++)k.put(o,k.box(.05,.06,.04,'#e9ebec'),-.165+i*.11,.04,.09);Q('r-dip',o,5.92,.44);tx('1 2 3 4',5.92,.67);tx('MODE',5.92,.2)}
 {const o=new T.Group;o.add(k.ring(.3,.26,.02,MET));o.add(k.cyl(.27,.015,'#101112'));k.put(o,k.box(.66,.16,.05,'#0a0b0c'),0,-.14,0);Q('r-card',o,6.5,.43)}
 const two=()=>{const o=new T.Group;for(const v of [-.19,.19]){const j=k.rj45();j.scale.set(.86,.64,1);k.put(o,j,0,v,0)}return o};
 Q('r-pmc',two(),7.25,.71);tx('PMC link',7.25,.2);Q('r-net',two(),8.03,.71);tx('ETHERNET',8.03,.2);tx('1',7.67,.9);tx('2',7.67,.5);
 {const o=new T.Group;for(const u of [4.82,5.52,6.88,7.1,7.38,7.62,8.4])k.put(o,k.box(.07,.07,.02,'#dfe4e6'),u-7.1,0,0);Q('r-leds',o,7.1,.31)}
 {const o=k.jack(.09);Q('r-reset',o,8.6,.36);tx('RESET',8.6,.2)}
}

/* ---- the switcher frame: 2RU. id fb = Carbonite Black, fp = Black+ and Black+ 12G ---- */
function cbFrame(k,id){
 const T=k.T,{P,MET,BLK}=cbMats(k),W=17.46,FW=18.93,H=3.44,L=17.21,pl=id=='fp',G=CB_F,ST=k.mat('#8a9093',{metalness:.35,roughness:.5}),DK=P('#26282a');
 const R=new T.Group;R.scale.setScalar(CB_S*1.35);k.scene.add(R);const O=k.put(R,new T.Group,0,H/2,0),zf=L/2,zr=-L/2;
 const mm=(geo,pos,m)=>{const q=new T.InstancedMesh(geo,typeof m=='string'?k.mat(m):m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));q.receiveShadow=true;return q};
 const hex=(l,x0,m=P('#010101'))=>{const g=new T.CylinderGeometry(.13,.13,.012,6);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/6);return mm(g,l.map(p=>[p[0]-x0,p[1]-H/2,.004]),m)};
 /* body: open at the front */
 {const g=new T.Group;O.add(g);k.put(g,k.box(W,.06,L-1.2,ST),0,H/2-.03,-.6);k.put(g,k.box(W,.06,L-1.2,ST),0,-H/2+.03,-.6);for(const x of [-1,1])k.put(g,k.box(.06,H,L-1.2,ST),x*(W/2-.03),0,-.6);k.put(g,k.box(W,H,.06,ST),0,0,zr+.03);
  for(const x of [-1,1])k.put(g,k.box((FW-W)/2+.1,H,.08,DK),x*(FW+W)/4,0,zf-1.2);k.part('f-body',g,{at:[W*.2,H/2,-2],n:[0,1,0],zoom:22})}
 /* behind the door */
 {const g=k.put(O,new T.Group,0,0,zf-1.35),X=x=>x-W/2;k.put(g,k.box(12.5,H-.15,.05,ST),X(6.25),0,0);k.put(g,k.box(4.9,H-.15,.05,P('#84898c')),X(14.98),0,0);
  for(const x of [3.86,9.4]){const f=new T.Group;f.add(k.rbox(3.24,3.24,.12,.1,P('#5b6063'),.01));k.put(f,k.cyl(1.47,.01,'#050606'),0,0,.12);const bl=new T.Group;k.put(f,bl,0,0,.13);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=k.box(.75,1,.02,P('#15171a'));b.position.set(Math.cos(a)*.85,Math.sin(a)*.85,0);b.rotation.set(.35,0,a);bl.add(b)}for(const r of [.52,.89,1.22])k.put(f,k.ring(r+.035,r-.035,.03,MET),0,0,.3);k.put(f,k.cyl(.3,.05,P('#5b6063')),0,0,.29);for(const a of [-1,1])for(const b of [-1,1])k.put(f,k.screw(.09),a*1.42,b*1.42,.11);k.part('f-fans',k.put(g,f,X(x),1.74-H/2,.03),{zoom:5})}
  const sw=(h2,on)=>{const o=new T.Group;o.add(k.rbox(.51,h2,.06,.02,'#2b2e30',.01));const r=k.put(o,k.rbox(.37,.52,.12,.02,'#0c0d0e',.02),0,-.02,.04);r.rotation.x=on?-.14:.14;return o};
  k.part('f-power',k.put(g,sw(.77,1),X(6.65),1.08-H/2,.03),{zoom:3});k.put(g,k.text('POWER',{h:.12,color:'#111'}),X(6.65),1.62-H/2,.035);
  k.part('f-upg',k.put(g,sw(.76),X(12.02),.89-H/2,.03),{zoom:3});k.put(g,k.text('UPGRADE',{h:.12,color:'#111'}),X(12.02),1.45-H/2,.035);
  {const u=new T.Group;u.add(k.frame(.36,.64,.05,.05,.02,MET));u.add(k.box(.26,.55,.02,'#050606'));k.put(u,k.box(.1,.44,.03,'#e8e8e4'),.03,0,.01);k.part('f-usb',k.put(g,u,X(12.03),2.35-H/2,.03),{zoom:3});for(const y of [1.78,2.93])k.put(g,k.screw(.09),X(12.04),y-H/2,.03)}
  {const o=new T.Group;o.add(k.box(2.54,.1,.03,'#050606'));for(let i=0;i<14;i++)k.put(o,k.box(.09,.07,.02,P('#4f6b57')),-1.21+i*.186,0,.02);k.part('f-leds',k.put(g,o,X(14.31),.74-H/2,.03),{zoom:3.4});
   ['FRM|UPGD','1','2','3','4','5','6','7','8','PANEL','MC','POWER','PS1','PS2'].forEach((t,i)=>t.split('|').reverse().forEach((s,n)=>{const m=k.text(s,{h:.1,color:'#0a0b0c'});const up=s.length>1;if(up)m.rotation.z=Math.PI/2;k.put(g,m,X(13.1+i*.186),(up?(n?1.5:s.length>4?1.12:s.length>3?1.06:1):.9)-H/2,.035)}))}
  {const o=new T.Group;o.add(k.box(.87,.33,.06,'#0a0b0c'));for(let i=0;i<8;i++)k.put(o,k.box(.05,.09,.03,'#e9ebec'),-.36+i*.103,-.05,.04);k.part('f-dip',k.put(g,o,X(16.08),.85-H/2,.03),{zoom:3})}}
 /* door */
 {const d=k.group(R,0,0,zf),g=k.put(d,new T.Group,0,H/2,0),X=x=>x-FW/2;k.put(g,k.rbox(FW,H,.35,.06,DK,.03),0,0,-.35);const D=G.door;k.put(g,hex(D,FW/2),0,0,.002);
  const sc=H/(1);for(const x of [1.93,17]){const q=new T.Group;q.add(k.rbox(1.67,1,.05,.03,P('#1b1d1f'),.015));k.put(q,k.frame(1.2,.95,.1,.1,.04,P('#141618')),0,0,.03);k.put(q,k.box(.99,.77,.02,'#030304'),0,0,.045);k.part('f-latch',k.put(g,q,X(x),1.7-H/2,0),{zoom:4})}
  k.part('f-door',g,{at:[0,0,.05],zoom:9});CB_DOOR.o=d;CB_DOOR.y=0;CB_DOOR.z=zf}
 /* rear: u from the left as you look at the back */
 const g=k.put(O,new T.Group,W/2,-H/2,zr);g.rotation.y=Math.PI;const tx=(s,u,v,h=.12,c='#111')=>k.put(g,k.text(s,{h,color:c}),u,v,.02),Q=(i,o,u,v,x={})=>k.part(i,k.put(g,o,u,v,0),{az:-.1,el:.1,zoom:4,...x});
 k.put(g,hex(pl?G.hexp:G.hexb,0),0,H/2,0);
 k.put(g,k.box(12.61,1.26,.006,P('#55595c')),6.64,2.51,0);k.put(g,k.box(4.16,1.26,.006,P('#8d9295')),15.1,2.51,0);k.put(g,k.box(6.97,.57,.006,P('#8d9295')),10.84,.72,0);if(pl)k.put(g,k.box(2.05,.57,.006,P('#8d9295')),10.84,1.54,0);
 {const nut=new T.CylinderGeometry(.33,.33,.12,6);nut.rotateX(Math.PI/2);nut.translate(0,0,.06);const bar=new T.CylinderGeometry(.25,.25,.5,28);bar.rotateX(Math.PI/2);bar.translate(0,0,.25);const lug=new T.CylinderGeometry(.045,.045,.66,10);lug.rotateZ(Math.PI/2);lug.translate(0,0,.38);const hole=new T.CylinderGeometry(.19,.19,.01,24);hole.rotateX(Math.PI/2);hole.translate(0,0,.502);const di=new T.CylinderGeometry(.13,.13,.012,20);di.rotateX(Math.PI/2);di.translate(0,0,.504);const pin=new T.CylinderGeometry(.045,.045,.02,12);pin.rotateX(Math.PI/2);pin.translate(0,0,.512);const GO=k.mat('#cfa24e',{metalness:.65,roughness:.35});
  /* the Black+ photo shows gold coloured connectors, the QuickStart draws them grey */
  const set=(i,l,x)=>{const q=new T.Group;for(const [ge,m] of [[nut,GO],[bar,GO],[lug,GO],[hole,'#050606'],[di,'#e9ebec'],[pin,GO]]){const a=mm(ge,l,m);a.castShadow=ge==bar;q.add(a)}g.add(q);const c=l.reduce((s,p)=>[s[0]+p[0]/l.length,s[1]+p[1]/l.length],[0,0]);k.part(i,q,{at:[c[0],c[1],.4],az:-.1,el:.1,zoom:7,...x})};
  const B=pl?G.bncp:G.bncb,up=B.filter(p=>p[1]>2),lo=B.filter(p=>p[1]<1),mid=B.filter(p=>p[1]>1.2&&p[1]<1.9);
  set('f-in',up.filter(p=>p[0]<12.9),{zoom:11});set('f-outb',up.filter(p=>p[0]>12.9),{zoom:6});set('f-mv',lo.filter(p=>p[0]<(8.6)),{zoom:4});set('f-out',lo.filter(p=>p[0]>8.6&&p[0]<14.4),{zoom:7});if(mid.length)set('f-mv3',mid,{zoom:4});
  const rf=lo.filter(p=>p[0]>14.4);set('f-refout',rf.slice(0,2),{zoom:4});set('f-refin',rf.slice(2),{zoom:4});
  const us=[...new Set(up.map(p=>Math.round(p[0]*10)))].sort((a,b)=>a-b).map(v=>v/10).filter((v,i,a)=>!i||v-a[i-1]>.3);us.forEach((u,i)=>{const o=u>12.9,j=i<18?i+1:i-7;tx((o?i-1:i+19)+'',u-.36,3.08,.1,'#f4f6f7');tx((o?i-7:i+1)+'',u-.36,1.98,.1,'#f4f6f7')});
  lo.filter(p=>p[0]<14.4).forEach((p,i)=>tx(i+1+'',p[0],.27,.12));tx('OUT',7.0,.27);tx('OUT1',rf[0][0],.27,.11);tx('OUT2',rf[1][0],.27,.11);tx('IN',rf[2][0],.27,.11);tx('REF',16.6,.27,.11);if(mid.length)mid.forEach((p,i)=>tx(23+i+'',p[0],1.14,.1));tx('IN',.24,2.5);tx('OUT',14.9,1.78)}
 for(const [v,n] of [[1.53,'PS2'],[.88,'PS1']]){const o=new T.Group;o.add(k.rbox(1.12,.36,.3,.03,'#e2e0d6',.01));for(let i=0;i<4;i++){k.put(o,k.cyl(.075,.01,'#050606'),-.33+i*.22,0,.3);k.put(o,k.cyl(.03,.012,'#d9b45a'),-.33+i*.22,0,.302)}Q('f-psu',o,1.12,v);tx(n,.35,v,.12)}
 for(const [v,n,i] of [[1.5,'TALLY','f-tally'],[.88,'GPIO','f-gpio']]){const o=k.dsub(2.26,.35,37,{});Q(i,o,3.54,v);tx(n,2.62,v+.3,.1);for(const u of [2.27,4.81])k.put(g,k.cyl(.12,.12,MET,{seg:6}),u,v,0)}
 for(const [v,n,i] of [[1.39,'PANEL','f-panel'],[.87,'SERIAL','f-serial']]){const o=k.rj45();o.scale.set(1.08,.86,1);Q(i,o,5.49,v,{zoom:3})}tx('PANEL',5.49,1.71,.1);tx('SERIAL',5.49,.54,.1);
 for(const [v,n] of [[1.45,'2'],[.94,'1']]){const o=k.rj45();o.scale.set(1.08,.86,1);Q('f-net',o,6.4,v,{zoom:3});tx(n,6.82,v+.1,.1)}
 {const sym=new T.Group;for(const [x,y] of [[0,.08],[-.1,-.08],[0,-.08],[.1,-.08]])k.put(sym,k.frame(.08,.07,.006,.015,.005,'#111111'),x,y,0);k.put(sym,k.box(.2,.01,.006,'#111111'),0,0,0);k.put(g,sym,6.4,.52,.004)}
 [['f-ltc',2.86],['f-aes',3.42],['f-aes',3.98]].forEach(([i,u])=>{const o=new T.Group;o.add(k.rbox(.47,.4,.25,.02,'#0c0d0e',.01));for(let n=0;n<3;n++)k.put(o,k.cyl(.035,.012,'#d9b45a'),-.13+n*.13,-.06,.25);k.put(o,k.box(.25,.05,.06,'#1f2224'),0,.13,.22);Q(i,o,u,.35,{zoom:3})});tx('LTC',2.42,.4,.1);tx('AES\n1 2',4.52,.36,.1);
}
function cbBuild(k,id){return CB_L[id]?cbPanel(k,id):cbFrame(k,id)}
