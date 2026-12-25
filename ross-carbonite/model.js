/* Ross Carbonite (original) 3D models. Inches; 1 inch = CO_S units.
   Tops: Ross's drawings (see layout.js). Shape, colours and side: the photos of the C2 on Ross's Carbonite 2 sheet, and the launch photo of the C10.
   Backs of the C2M and C10, and the frame: QuickStart 4802DR-200-17. */
const CO_S=.25,CO_MN=['Status','Option','System','Ref','Config','Reset','User','Pers','Save','Load'];
const CO_DOOR={set(f){const d=CO_DOOR.o;if(!d)return;const a=Math.min(1,f/.4),b=Math.max(0,(f-.4)/.6);d.position.set(0,0,CO_DOOR.z+a*1.6+b*3);d.rotation.x=-b*Math.PI/2}};
function coMats(k){const T=k.T,m={},P=(c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:0,shininess:1,...o});q.color.convertSRGBToLinear();return q})();
 return {P,MET:k.mat('#a5abae',{metalness:.85,roughness:.25}),BLK:P('#0b0c0d'),DECK:P('#211d1b'),EDGE:P('#0f1011',{specular:0x070707,shininess:8}),BODY:P('#1c1d1e')}}

function coPanel(k,id){
 const T=k.T,D=CO_L[id],W=D.w,L=D.d,ten=id=='c10',{P,MET,BLK,DECK,EDGE,BODY}=coMats(k),F={n:[0,-.55,1],az:0,el:.16};
 const tilt=(ten?12:12.5)*Math.PI/180,c=Math.cos(tilt),s=Math.sin(tilt),R=new T.Group;R.scale.setScalar(CO_S);k.scene.add(R);
 const back=ten?3.66:0,dep=ten?D.back+(D.deck-D.back)*c:L*c,rise=ten?(D.deck-D.back)*s:0,low=ten?-(back-rise):-2.3,O=k.put(R,new T.Group,-W/2,.38-low,dep/2);
 const top=k.put(O,new T.Group,0,0,0);top.rotation.x=-Math.PI/2+tilt;const Y=y=>(ten?D.deck:L)-y;   /* x right, y away from you along the top, z out */
 /* ---- top ---- */
 {const g=new T.Group;top.add(g);
  if(ten){k.put(g,k.box(W,D.deck-D.back,.09,DECK),W/2,(D.deck-D.back)/2,-.045);const f=k.put(O,new T.Group,0,rise,-(D.deck-D.back)*c);f.rotation.x=-Math.PI/2;k.put(f,k.box(W,D.back,.09,DECK),W/2,D.back/2,-.045);k.part('deck',g,{at:[W*.6,.6,0],...F});k.part('deck',f)}
  else{const o=D.o.map(([x,y])=>[x,Y(y)]);const e=new T.Group;top.add(e);k.put(e,k.plate(o,.3,EDGE,.07),0,0,-.42);k.part('edge',e,{at:[W*.7,Y(D.deck+.7),0],...F});
   const x0=.98;k.put(g,k.box(W-2*x0,D.deck,.05,DECK),W/2,Y(D.deck/2),-.025);
   for(const [x,y,w,h] of [[x0,D.deck/2,.035,D.deck],[W-x0,D.deck/2,.035,D.deck],[W/2,D.deck,W-2*x0,.035]])k.put(g,k.box(w,h,.012,'#050505'),x,Y(y),.001);
   k.part('deck',g,{at:[W*.62,Y(1.5),0],...F});
   const [lx,ly,lw,lh]=D.logo,q=new T.Group;q.add(k.rbox(lw,lh,.05,.1,MET,.02));k.put(q,k.rbox(lw-.14,lh-.14,.012,.06,'#060606',.003),0,0,.05);k.put(q,k.text('CARBONITE',{h:lh*.42,color:'#f3f4f4',w:900}),0,0,.066);k.part('logo',k.put(top,q,lx,Y(ly),0),F)}}
 /* ---- body ---- */
 const ix=ten?.16:.95,hb=ten?0:L*s;
 {const b=new T.Group;O.add(b);const pts=ten?[[.02,-.09],[.25,low],[dep-.02,low],[dep-.02,rise-.09],[dep-D.back,rise-.09]]:[[1.05,-.2],[1.35,low],[L*c-.1,low],[L*c-.1,hb-.45]];
  const q=k.plate(pts,W-2*ix,BODY,.03);q.rotation.y=Math.PI/2;k.put(b,q,ix,0,0);
  for(const x of [ix+1.4,W-ix-1.4])for(const z of [1.9,dep-1.2])k.put(b,k.box(1.02,.38,.8,'#050606'),x,low-.18,-z);
  k.part('body',b,{at:[W*.3,low+.7,-.6],n:[0,0,1],zoom:9});
  /* slots in the sides, as in the photo of the C2 */
  if(!ten){const g=new T.Group;O.add(g);for(const [x,n] of [[ix-.012,0],[W-ix+.012,1]]){const N=Math.floor((dep-5.4)/1.05);for(let i=0;i<N;i++){const z=2.9+i*1.05;if(Math.abs(i-N*.62)<.5)continue;const h=1.2+(z/dep)*1.1,rows=Math.floor(h/.24);for(let j=0;j<rows;j++)k.put(g,k.box(.02,.1,.82,'#000000'),x,low+.42+j*.24,-z)}
    for(const [z,y] of [[2.1,.5],[2.1,1.35],[dep-1.6,.5],[dep-1.6,2.6]]){const w=k.screw(.1);w.rotation.y=n?Math.PI/2:-Math.PI/2;k.put(g,w,x,low+y,-z)}}
   k.part('slots',g,{at:[W-ix,low+1,-dep/2],n:[1,0,0],zoom:8,az:0})}}
 coRear(k,O,id,W,dep,low,{MET,BLK,P});
 /* ---- buttons ---- */
 const merge=(geo,pos,m)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position.array,n=g.attributes.normal.array,v=new Float32Array(p.length*pos.length),q=new Float32Array(v.length);pos.forEach(([x,y,z],j)=>{const o=j*p.length;for(let i=0;i<p.length;i+=3){v[o+i]=p[i]+x;v[o+i+1]=p[i+1]+y;v[o+i+2]=p[i+2]+z}q.set(n,o)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(v,3));G.setAttribute('normal',new T.BufferAttribute(q,3));const M=k.mesh(G,m);M.receiveShadow=false;return M};
 /* a cap: rounded square, straight sides, rounded top edge */
 const key=(w,d,r,b)=>{const N=7,ring=(z,t)=>{const o=[],R=Math.max(.012,r-t),a=w/2-t-R;for(const [sx,sy,q] of [[1,-1,-1],[1,1,0],[-1,1,1],[-1,-1,2]])for(let i=0;i<=N;i++){const u=(q+i/N)*Math.PI/2;o.push([sx*a+R*Math.cos(u),sy*a+R*Math.sin(u),z])}return o},
  A=[ring(0,0),...[0,.33,.67,1].map(t=>ring(d-b+b*Math.sin(t*Math.PI/2),b*(1-Math.cos(t*Math.PI/2))))],v=[],n=A[0].length,m=A[A.length-1];
  for(let j=0;j<A.length-1;j++)for(let i=0;i<n;i++){const e=(i+1)%n;v.push(...A[j][i],...A[j][e],...A[j+1][e],...A[j][i],...A[j+1][e],...A[j+1][i])}
  for(let i=0;i<n;i++)v.push(0,0,d,...m[i],...m[(i+1)%n]);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g};
 /* colours from the photos: upper rows blue, the row nearest to you yellow, aux white, menu block and banks blue */
 const BL=ten?'#6fa9d6':'#2f74c0',YE=ten?'#d3c587':'#c9b344',WH=ten?'#d2d0dc':'#b9b0dc',RW=D.rows,rowOf=y=>{let r=-1;RW.forEach((v,i)=>{if(y>v-1.5)r=i});return r};
 const col=(i,y)=>i=='menu-mn'||/^[gb]-/.test(i)||i=='u-bank'?BL:i=='u-aux'?WH:ten||rowOf(y)==RW.length-1?YE:BL;
 const geo={},cap=w=>geo[w]??={c:key(w-.045,.24,.09,.06),h:k.rbox(w+.03,w+.03,.03,.05,BLK,.008).geometry},lab=[];
 for(const i in D.b){const by={},all=D.b[i],q=new T.Group;all.forEach(b=>(by[b[2]+'|'+col(i,b[1])]??=[]).push(b));
  for(const u in by){const [w,cc]=u.split('|'),g=cap(+w),p=by[u].map(b=>[b[0],Y(b[1])]);q.add(merge(g.h,p.map(a=>[...a,.008]),BLK));q.add(merge(g.c,p.map(a=>[...a,.03]),P(cc)))}
  all.forEach((b,n)=>{if(b[3]||(ten&&i=='menu-mn'))lab.push([b[3]||'',b[0],b[1],b[2],i,n])});
  const f=all[Math.floor((all.length-1)/2)];top.add(q);k.part(i,q,{...F,at:[f[0],Y(f[1]),.24]})}
 /* ---- small displays ---- */
 const mn=(i,l,cc,s)=>{if(!l.length)return;const q=new T.Group,g=k.rbox(s[0],s[1],.13,.03,BLK,.01).geometry,h=new T.BoxGeometry(s[2],s[3],.01),A={};q.add(merge(g,l.map(a=>[a[0],Y(a[1]),.008]),BLK));l.forEach((a,n)=>(A[cc(a,n)]??=[]).push([a[0],Y(a[1]),.143]));for(const e in A)q.add(merge(h,A[e],new T.MeshBasicMaterial({color:new T.Color(e).convertSRGBToLinear(),toneMapped:false})));const f=l[Math.floor((l.length-1)/2)];top.add(q);k.part(i,q,{...F,at:[f[0],Y(f[1]),.15]})};
 mn('menu-mn',D.m.menu,()=>'#7fc7a4',[.79,.75,.58,.45]);mn('mnem',D.m.bus,()=>'#b4c94b',[.71,.72,.54,.42]);mn('k-mnem',D.m.key,()=>'#b4c94b',[.71,.72,.54,.42]);
 D.m.menu.forEach((a,n)=>lab.push([CO_MN[n],a[0],a[1],.5,'mn',n]));
 const disp=(i,[x,y,w,h],txt)=>{const q=new T.Group;q.add(k.rbox(w,h,.07,.05,'#080909',.02));k.put(q,k.screen(w-.42,h-.5,Math.round(w*130),(d,a,b)=>{d.fillStyle='#0a100c';d.fillRect(0,0,a,b);if(txt){d.fillStyle='#c6d84a';d.font=`${b*.24}px "DejaVu Sans Mono",monospace`;d.textAlign='center';d.textBaseline='middle';d.fillText(txt,a/2,b/2,a*.9)}}),0,0,.074);k.part(i,k.put(top,q,x,Y(y),.004),F)};
 disp('menu-disp',D.menu,'Please Select a Menu');D.em.forEach(e=>disp('em-disp',e));
 D.kn.forEach(([x,y])=>{const q=new T.Group;q.add(k.cyl(.36,.03,'#0c0d0e'));q.add(k.knob(.3,.72,{n:28,mark:0,m:P('#121314')}));k.part('menu-knobs',k.put(top,q,x,Y(y),.004),{...F,turn:1})});
 /* ---- positioner ---- */
 {const q=new T.Group,r=ten?1.07:1.13;q.add(k.ring(r,r-.3,.09,P('#17181a')));for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;k.put(q,k.screw(.07),Math.cos(a)*(r-.13),Math.sin(a)*(r-.13),.08)}q.add(k.cyl(r-.3,.02,'#070808'));
  const pr=ten?[[0,0],[.72,0],[.68,.12],[.5,.24],[.3,.34],[.15,.4],[.13,1.25],[.19,1.33],[.19,1.42],[.1,1.48],[0,1.49]]:[[0,0],[.8,0],[.78,.1],[.6,.24],[.4,.34],[.3,.42],[.3,.78],[.56,.9],[.6,1.0],[.6,1.62],[.56,1.7],[.42,1.72],[.42,2.0],[.24,2.04],[.2,2.2],[0,2.22]];
  const l=new T.LatheGeometry(pr.map(p=>new T.Vector2(...p)),48);l.rotateX(Math.PI/2);k.put(q,k.mesh(l,P('#141517')),0,0,.03);
  if(!ten)for(let i=0;i<30;i++){const a=i/30*Math.PI*2;const b=k.box(.03,.05,.6,'#222426');b.rotation.z=a;k.put(q,b,Math.cos(a)*.605,Math.sin(a)*.605,1.34)}
  k.part('pos',k.put(top,q,D.joy[0],Y(D.joy[1]),.004),{...F,at:[0,0,1.6]})}
 /* ---- faders ---- */
 D.fd.forEach(([x,y],j)=>{const C=k.put(top,new T.Group,x,Y(y),.004);C.add(k.box(.36,3.2,.012,P('#000000')));
  const a=k.plate([[1.38,-.05],[1.6,-.05],[1.62,.55],[1.72,1.32],[1.5,1.36],[1.4,.6]],.19,MET,.015);a.rotation.set(0,-Math.PI/2,-Math.PI/2);a.rotation.order='XYZ';a.matrixAutoUpdate=false;
  /* the arm: profile in the y-z plane, thickness along x */
  a.matrix.set(0,0,1,-.095,1,0,0,0,0,1,0,0,0,0,0,1);C.add(a);
  const g=new T.LatheGeometry([[0,-1.02],[.2,-1.02],[.27,-.98],[.27,-.86],[.31,-.84],[.33,0],[.31,.84],[.27,.86],[.27,.98],[.2,1.02],[0,1.02]].map(p=>new T.Vector2(...p)),36);g.rotateZ(Math.PI/2);k.put(C,k.mesh(g,MET),.2,1.62,1.5);
  k.part('fader',C,{...F,at:[0,.4,.5]});
  const [tx,ty]=D.tb[j],b=new T.Group;b.add(k.box(.24,ten?3:3.15,.02,'#050607'));for(let i=0;i<30;i++)k.put(b,k.box(.18,.07,.012,P('#7f9a26')),0,-1.42+i*.098,.012);k.part('t-bar',k.put(top,b,tx,Y(ty),.004),F)});
 /* ---- on-air lights ---- */
 D.oa.forEach(([x,y])=>{const q=new T.Group,n=ten?3:4,w=ten?1.92:2.56;q.add(k.rbox(w,.31,.015,.03,'#050606',.004));for(let i=0;i<n;i++)k.put(q,k.box(.42,.22,.012,P('#430b0b')),(i-(n-1)/2)*(ten?.64:.66),0,.012);k.part('onair',k.put(top,q,x,Y(y),.004),F)});
 /* ---- printed texts ---- */
 const N=W>20?2:1,all=ten?D.deck:L,cuts=ten?[all]:[RW[0]-1.6,...RW.slice(1).map(v=>v-1.6),all];let y0=ten?D.back:0;
 for(const y1 of cuts){for(let n=0;n<N;n++){const x0=W*n/N,w=W/N,h=y1-y0,px=Math.min(150,4096/w),Q=y0,
   sheet=(z,fn)=>{const e=document.createElement('canvas');e.width=Math.round(w*px);e.height=Math.round(h*px);const d=e.getContext('2d');d.textAlign='center';d.textBaseline='middle';fn(d,x=>(x-x0)*px,y=>(y-Q)*px,px);const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=2;m.raycast=()=>{};k.put(top,m,x0+w/2,Y(Q+h/2),z)};
   const inn=l=>l[1]>=x0-.4&&l[1]<x0+w+.4&&l[2]>Q-.3&&l[2]<y1+.3,ft=(d,z,wt=700)=>d.font=`${wt} ${z}px "Barlow Semi Condensed",Arial Narrow,Arial,sans-serif`;
   sheet(.276,(d,X,Yy,p)=>lab.filter(inn).filter(l=>l[4]!='mn').forEach(([l,x,y,sz,i,j])=>{const a=l.split('|'),two=!ten&&/^b-/.test(i),mw=(sz-.09)*p,u=X(x),v=Yy(y);
     if(ten&&i=='menu-mn')return coPat(d,u,v,(sz-.16)*p,j);
     if(two){d.fillStyle='#0b0c0d';d.fillRect(u-(sz/2-.07)*p,v,(sz-.14)*p,(sz/2-.07)*p)}
     const big=/^\d$/.test(l);a.forEach((t,m)=>{ft(d,(big?.24:sz>.65?.15:sz>.58?.14:.12)*p);d.fillStyle=two&&m?'#f4f6f7':'#15181b';d.fillText(t,u,v+(a.length>1?(m?.09:-.09)*p:0),mw)})}));
   sheet(.165,(d,X,Yy,p)=>lab.filter(inn).filter(l=>l[4]=='mn').forEach(([l,x,y])=>{ft(d,.17*p,600);d.fillStyle='#0d2a1c';d.fillText(l,X(x),Yy(y),.5*p)}));
   sheet(.012,(d,X,Yy,p)=>{d.fillStyle='#e8eaeb';D.ln.forEach(([x,y,w])=>d.fillRect(X(x),Yy(y)-.012*p,w*p,.024*p));d.textAlign='left';D.tx.forEach(([x,y,w,h,t])=>{ft(d,h*.95*p,600);const m=d.measureText(t).width;d.save();d.translate(X(x),Yy(y));d.scale(w*p/m,1);d.fillText(t,0,0);d.restore()})})}
  y0=y1}
}
/* C10: wipe pattern signs on the ten menu buttons, from the drawing */
function coPat(d,x,y,s,n){const h=s/2,B='#24282b',r=(a,b,c,e)=>{d.fillStyle=B;d.fillRect(x+a*s-h,y+b*s-h,c*s,e*s)},f=(...p)=>{d.fillStyle=B;d.beginPath();p.forEach(([a,b],i)=>d[i?'lineTo':'moveTo'](x+a*s,y+b*s));d.fill()};
 d.fillStyle='#dff0fa';d.fillRect(x-h,y-h,s,s);
 if(n==0)r(0,0,.5,1);if(n==1)r(0,0,1,.5);if(n==2)r(.3,0,.4,1);if(n==3)r(0,.3,1,.4);if(n==4)f([-.5,-.5],[.5,-.5],[-.5,.5]);if(n==5)r(.5,0,.5,.5);if(n==6)r(0,0,.5,.5);if(n==7)r(.25,.25,.5,.5);if(n==8){d.fillStyle=B;d.beginPath();d.arc(x,y,s*.27,0,7);d.fill()}if(n==9)f([0,-.36],[.36,0],[0,.36],[-.36,0])}
/* a 6-pin power inlet */
function coPsu(k){const o=new k.T.Group,W='#e8e8e4';o.add(k.rbox(.72,.55,.26,.02,W,.01));k.put(o,k.box(.24,.26,.18,W),0,.38,.09);for(let i=0;i<3;i++)for(let j=0;j<2;j++){k.put(o,k.box(.17,.18,.01,'#0a0a0a'),-.2+i*.2,-.11+j*.21,.26);k.put(o,k.box(.06,.06,.012,'#d9b45a'),-.2+i*.2,-.11+j*.21,.263)}return o}
/* back of a panel: Ross draws it for the C2M and the C10 only */
function coRear(k,O,id,W,dep,low,{MET,BLK,P}){
 if(id!='c2m'&&id!='c10')return;
 const T=k.T,g=k.put(O,new T.Group,W,low,-dep+(id=='c2m'?.1-.012:.02-.012));g.rotation.y=Math.PI;
 const Q=(i,o,u,v,x={})=>k.part(i,k.put(g,o,u,v,0),{az:-.12,el:.12,zoom:3,...x}),tx=(s,u,v,h=.16)=>k.put(g,k.text(s,{h,color:'#e6e9ea'}),u,v,.014),rj=()=>{const j=k.rj45();j.scale.set(1.05,.9,1);return j};
 if(id=='c2m'){for(const u of [3.62,4.82])Q('r-psu',coPsu(k),u,.57);Q('r-frame',rj(),6.82,.6);Q('r-next',rj(),7.72,.6);tx('FRAME',6.82,1.06);tx('NEXT',7.72,1.06)}
 else{const o=new T.Group;o.add(k.rbox(.64,.88,.05,.02,'#2b2e30',.01));const r=k.put(o,k.rbox(.48,.62,.12,.02,'#0c0d0e',.02),0,0,.03);r.rotation.x=-.14;Q('r-power',o,1.15,2.8);tx('POWER',1.15,3.42);tx('12 V',.62,1.95,.15);tx('4A',.88,1.7,.15);
  for(const [u,n] of [[.575,'PS 1'],[1.65,'PS 2']]){const q=new T.Group;q.add(k.ring(.17,.12,.05,MET));q.add(k.cyl(.12,.01,'#050606'));q.add(k.cyl(.035,.05,MET));Q('r-psu',q,u,.93);tx(n,u,1.31)}
  Q('r-frame',rj(),5.52,.81);Q('r-next',rj(),6.49,.81);tx('FRAME',5.52,1.31);tx('LINK',6.49,1.31);tx('EXT',6.49,1.54)}
}

/* ---- the frame. fs = Carbonite and Carbonite+, fm = Carbonite MultiMedia ---- */
function coFrame(k,id){
 const T=k.T,{P,MET,BLK}=coMats(k),W=17.46,FW=18.93,H=3.44,L=17.2,mm=id=='fm',ST=k.mat('#868c90',{metalness:.35,roughness:.55}),DK=P('#7d8184'),GR=P('#3c3e40');
 const R=new T.Group;R.scale.setScalar(CO_S*1.35);k.scene.add(R);const O=k.put(R,new T.Group,0,H/2,0),zf=L/2,zr=-L/2;
 const inst=(geo,pos,m)=>{const q=new T.InstancedMesh(geo,typeof m=='string'?k.mat(m):m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));q.receiveShadow=true;return q};
 const hex=(l,x0)=>{const g=new T.CylinderGeometry(.13,.13,.012,6);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/6);return inst(g,l.map(p=>[p[0]-x0,p[1]-H/2,.004]),P('#010101'))};
 {const g=new T.Group;O.add(g);k.put(g,k.box(W,.06,L-1.2,ST),0,H/2-.03,-.6);k.put(g,k.box(W,.06,L-1.2,ST),0,-H/2+.03,-.6);for(const x of [-1,1])k.put(g,k.box(.06,H,L-1.2,ST),x*(W/2-.03),0,-.6);k.put(g,k.box(W,H,.06,ST),0,0,zr+.03);
  for(const x of [-1,1]){k.put(g,k.box((FW-W)/2+.1,H,.08,ST),x*(FW+W)/4,0,zf-1.2);for(const y of [-1,1])k.put(g,k.box(.42,.24,.01,'#050505'),x*(FW/2-.3),y*1.2,zf-1.155)}k.part('f-body',g,{at:[W*.2,H/2,-2],n:[0,1,0],zoom:22})}
 /* behind the door: 1 px in the drawing = .00984 in */
 {const K=.00984,X=x=>(x-21)*K-W/2,Yy=y=>(368-y)*K-H/2,g=k.put(O,new T.Group,0,0,zf-1.35);k.put(g,k.box(12.48,H-.15,.05,ST),X(655),0,0);k.put(g,k.box(4.95,H-.15,.05,P('#8d9194')),X(1543),0,0);
  for(const x of [461,868]){const f=new T.Group;f.add(k.rbox(3.2,3.2,.14,.12,P('#6c7073'),.01));k.put(f,k.cyl(1.48,.01,'#050606'),0,0,.14);const bl=new T.Group;k.put(f,bl,0,0,.15);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=k.box(.75,1,.02,P('#15171a'));b.position.set(Math.cos(a)*.85,Math.sin(a)*.85,0);b.rotation.set(.35,0,a);bl.add(b)}
    for(const r of [.48,.84,1.18])k.put(f,k.ring(r+.04,r-.04,.03,MET),0,0,.32);k.put(f,k.cyl(.12,.05,P('#6c7073')),0,0,.31);
    for(let i=0;i<5;i++){const a=i*Math.PI*2/5+.4;k.put(f,k.cable([[Math.cos(a)*.1,Math.sin(a)*.1,.34],[Math.cos(a+.35)*.75,Math.sin(a+.35)*.75,.34],[Math.cos(a+.25)*1.46,Math.sin(a+.25)*1.46,.3]],.035,MET),0,0,0)}
    for(const a of [-1,1])for(const b of [-1,1])k.put(f,k.screw(.09),a*1.41,b*1.41,.13);k.part('f-fans',k.put(g,f,X(x),Yy(196),.03),{zoom:5})}
  for(const [y,e] of [[147,60],[249,325]]){const o=new T.Group;k.put(o,k.box(.19,.54,.2,'#e8e8e4'),0,0,0);k.put(g,o,X(105),Yy(y),.03);for(const d of [0,.12])k.put(g,k.cable([[X(105),Yy(y-(y<200?10:-0))-d,.26],[X(200),Yy((y+e)/2),.36],[X(300),Yy(e)-d*(y<200?1:-1),.1]],.045,BLK),0,0,0)}
  const sw=(h2,on)=>{const o=new T.Group;o.add(k.rbox(.53,h2,.06,.02,'#4b4f52',.01));const r=k.put(o,k.rbox(.38,.52,.12,.02,'#121314',.02),0,0,.04);r.rotation.x=on?-.14:.14;return o};
  k.part('f-power',k.put(g,sw(.78,1),X(1239),Yy(101),.03),{zoom:3});k.put(g,k.text('POWER',{h:.12,color:'#111'}),X(1239),Yy(50),.035);
  k.part('f-upg',k.put(g,sw(.78),X(1239),Yy(247),.03),{zoom:3});k.put(g,k.text('UPGRADE',{h:.12,color:'#111'}),X(1189),Yy(162),.035);
  {const u=new T.Group;u.add(k.frame(.58,.3,.05,.05,.02,MET));u.add(k.box(.48,.2,.02,'#050606'));k.put(u,k.box(.42,.07,.03,'#e8e8e4'),0,.05,.01);k.part('f-usb',k.put(g,u,X(1134),Yy(232),.03),{zoom:3});for(const x of [1076,1192])k.put(g,k.screw(.09),X(x),Yy(232),.03);
   const c=k.put(g,k.plate([[-.22,-.24],[-.12,-.35],[.12,-.35],[.22,-.24],[.22,.35],[-.22,.35]],.04,MET,.01),X(1131),Yy(300),.03);k.put(g,k.screw(.09),X(1131),Yy(304),.075);k.part('f-clip',c,{zoom:3})}
  {const o=new T.Group;o.add(k.box(2.72,.1,.03,'#050606'));for(let i=0;i<14;i++)k.put(o,k.box(.09,.07,.02,P('#4f6b57')),-1.3+i*.2,0,.02);k.part('f-leds',k.put(g,o,X(1463),Yy(300),.03),{zoom:3.4});
   [['FRM UPGD',1331,246],['1',1351,285],['2',1372,285],['3',1392,285],['4',1412,285],['5',1433,285],['6',1453,285],['7',1474,285],['8',1494,285],['PANEL',1515,263],['MC',1535,277],['POWER',1555,260],['PS1',1576,276],['PS2',1596,276]].forEach(([s,x,y])=>{const m=k.text(s,{h:.13,color:'#0a0b0c'});m.rotation.z=Math.PI/2;k.put(g,m,X(x),Yy(y),.035)})}
  {const o=new T.Group;o.add(k.box(.85,.39,.06,'#0a0b0c'));for(let i=0;i<8;i++)k.put(o,k.box(.05,.1,.03,'#e9ebec'),-.36+i*.103,-.05,.04);k.part('f-dip',k.put(g,o,X(1667),Yy(285),.03),{zoom:3});k.put(g,k.text('12345678',{h:.13,color:'#0a0b0c'}),X(1667),Yy(256),.035)}}
 /* door, with the dust filter on its inside */
 {const d=k.group(R,0,0,zf),g=k.put(d,new T.Group,0,H/2,0),X=x=>(x-34)*.01083-FW/2,Yy=y=>(364-y)*.01015-H/2;k.put(g,k.rbox(FW,H,.12,.04,DK,.03),0,0,-.12);for(const y of [-1,1])k.put(g,k.box(17.2,.06,1.02,DK),0,y*(H/2-.08),-.62);for(const x of [-1,1])k.put(g,k.box(.06,H-.16,1.02,DK),x*8.57,0,-.62);
  const h=hex(CO_F.door,FW/2);h.scale.y=.937;h.position.set(0,-.02,.002);k.put(g,h,0,-.01,.002);
  for(const [x,m] of [[172,1],[1643,-1]]){const q=new T.Group;q.add(k.plate([[-.52*m,-.34],[.3*m,-.34],[.52*m,-.12],[.52*m,.12],[.3*m,.34],[-.52*m,.34]],.04,P('#1b1c1d'),.01));for(let i=0;i<3;i++)k.put(q,k.box(.045,.44,.05,'#a4a8ab'),(-.4+i*.1)*m,0,.05);k.part('f-latch',k.put(g,q,X(x),Yy(195),0),{zoom:4})}
  k.put(g,k.box(2.28,.33,.01,'#060606'),X(229),Yy(302),.003);k.put(g,k.text('CARBONITE',{h:.22,color:'#f2f3f3',w:900}),X(229),Yy(302),.012);
  k.part('f-door',g,{at:[0,0,.05],zoom:9});const f=k.put(g,k.box(14.4,2.5,.18,P('#d7d9d6')),0,0,-.26);k.part('f-filter',f,{n:[0,0,-1],zoom:8});CO_DOOR.o=d;CO_DOOR.z=zf}
 /* rear: u from the left as you look at the back; 1 px in the drawing = .00984 in */
 const ox=mm?19:23,U=x=>(x-ox)*.00984,V=y=>(364-y)*.00984+.02,g=k.put(O,new T.Group,W/2,-H/2,zr);g.rotation.y=Math.PI;
 const tx=(s,x,y,h=.13,c='#111',w)=>k.put(g,k.text(s,{h,color:c,w}),U(x),V(y),.022),Q=(i,o,x,y,q={})=>k.part(i,k.put(g,o,U(x),V(y),0),{az:-.1,el:.1,zoom:4,...q});
 k.put(g,hex(mm?CO_F.mm:CO_F.std,0),0,H/2,0);
 {const nut=new T.CylinderGeometry(.31,.31,.12,6);nut.rotateX(Math.PI/2);nut.translate(0,0,.06);const bar=new T.CylinderGeometry(.25,.25,.5,28);bar.rotateX(Math.PI/2);bar.translate(0,0,.25);const lug=new T.CylinderGeometry(.045,.045,.66,10);lug.rotateZ(Math.PI/2);lug.translate(0,0,.38);const hole=new T.CylinderGeometry(.19,.19,.01,24);hole.rotateX(Math.PI/2);hole.translate(0,0,.502);const di=new T.CylinderGeometry(.13,.13,.012,20);di.rotateX(Math.PI/2);di.translate(0,0,.504);const pin=new T.CylinderGeometry(.045,.045,.02,12);pin.rotateX(Math.PI/2);pin.translate(0,0,.512);
  const set=(i,l,x)=>{l=l.map(([a,b])=>[U(a),V(b)]);const q=new T.Group;for(const [ge,m] of [[nut,MET],[bar,MET],[lug,MET],[hole,'#050606'],[di,'#e9ebec'],[pin,'#d9b45a']]){const a=inst(ge,l,m);a.castShadow=ge==bar;q.add(a)}g.add(q);const e=l.reduce((s,p)=>[s[0]+p[0]/l.length,s[1]+p[1]/l.length],[0,0]);k.part(i,q,{at:[e[0],e[1],.4],az:-.1,el:.1,zoom:7,...x})};
  const a=(x0,n,y,p=71.8)=>[...Array(n)].map((_,i)=>[x0+p*i,y]);
  if(mm){const TB=[[34,471,398],[495,901,829],[927,1333,1261],[1357,1764,1692]];for(const [x0,x1,t] of TB){k.put(g,k.rbox((x1-x0)*.00984,.62,.012,.06,GR,.002),U((x0+x1)/2),V(63),.004);k.put(g,k.rbox((x1-t)*.00984,1.38,.012,.06,GR,.002),U((x1+t)/2),V(102),.004)}
   k.put(g,hex(CO_F.mm.filter(p=>p[1]>2.45),0),0,H/2,.015);
   const an=[117,547,980,1411].flatMap(x=>a(x,3,65,71.9));set('f-an',an,{zoom:9});['Y','Pb','Pr'].forEach((t,i)=>[117,547,980,1411].forEach(x=>tx(t,x+i*71.9-(i?35:31),41,.13,'#f3f4f4')));
   for(const x of [350,781,1213,1644]){const o=new T.Group;o.add(k.plate([[-.3,.11],[.3,.11],[.3,-.03],[.21,-.11],[-.21,-.11],[-.3,-.03]],.05,MET,.01));k.put(o,k.box(.46,.1,.01,'#050606'),0,.015,.051);k.put(o,k.box(.34,.03,.02,'#1d1f20'),0,.015,.056);Q('f-hdmi',o,x,53,{zoom:7});tx('HDMI',x,80,.14,'#f3f4f4')}}
  const x0=mm?81:85,on=mm?800:804,all=a(x0,24,132);set('f-in',mm?all.filter((_,i)=>i%6!=5):all,{zoom:12});if(mm)set('f-in6',all.filter((_,i)=>i%6==5),{zoom:12});
  for(let i=0;i<24;i++)tx(i+1+'',x0+71.8*i-22,164,.13,mm&&i%6==5?'#f3f4f4':'#111');
  const o=a(on,13,293);set('f-out',o.slice(0,8),{zoom:8});set('f-pv',o.slice(8,10),{zoom:4});set('f-refout',o.slice(10,12),{zoom:4});set('f-refin',o.slice(12),{zoom:4});set('f-ltc',[[mm?139:143,203]],{zoom:4});
  o.forEach((p,i)=>tx(i<8?i+1+'':['PV','PGM','OUT1','OUT2','IN'][i-8],p[0],335));tx('REF',on+71.8*13,335);tx('INPUTS',ox+50,200);tx('OUTPUTS',mm?691:812,mm?342:232);tx('LTC',(mm?208:0)||207,203)}
 for(const x of mm?[90,187]:[95,191])Q('f-psu',coPsu(k),x,279);tx('PS 1',mm?57:72,247);tx('PS 2',mm?219:215,247);
 for(const [y,n,i] of [[210,'TALLY','f-tally'],[274,'GPIO','f-gpio']]){const x=mm?379:383;Q(i,k.dsub(2.26,.35,37,{}),x,y);tx(n,x,y+31);for(const d of [-129,129])k.put(g,k.cyl(.12,.12,MET,{seg:6}),U(x+d),V(y+1),0)}
 {const x=mm?577:581,n=mm?670:674;for(const [y,i,t] of [[222,'f-panel','PSL'],[275,'f-serial','SERIAL']]){const o=k.rj45();o.scale.set(.98,.84,1);Q(i,o,x,y,{zoom:3})}tx('PSL',x,188);tx('SERIAL',x,313);
  for(const [y,t] of [[217,'2'],[270,'1']]){const o=k.rj45();o.scale.set(.98,.84,1);Q('f-net',o,n,y,{zoom:3});tx(t,n+47,y)}
  const q=new T.Group;for(const [a,b] of [[0,.08],[-.11,-.08],[0,-.08],[.11,-.08]])k.put(q,k.frame(.08,.07,.006,.015,.005,'#111111'),a,b,0);k.put(q,k.box(.22,.01,.006,'#111111'),0,0,0);k.put(g,q,U(n),V(310),.004)}
 {const [x,y]=mm?[417,331]:[150,70];k.put(g,k.box(2.1,.33,.008,'#060606'),U(x),V(y),.004);k.put(g,k.text('CARBONITE',{h:.21,color:'#f2f3f3',w:900}),U(x),V(y),.012)}
}
function coBuild(k,id){return CO_L[id]?coPanel(k,id):coFrame(k,id)}
