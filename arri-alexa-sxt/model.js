/* ALEXA SXT EV, Plus, W, Studio and EVF-1. All sizes in millimetres, measured from ARRI's size drawings on pages 193 to 208 of the ALEXA SXT manual SUP 2.0.
   x = distance in front of the image plane, y = height above the base, z = to the camera's right (the side with the display). */
const SXT=(()=>{
const WH='#eceeed',GOLD='#c9a95a';
function tools(k,s){const T=k.T,root=k.group(null,0,0,0);root.scale.setScalar(s);
 const metal=k.mat('#b9bfc1',{metalness:.8,roughness:.32}),dark=k.mat('#3a3f42',{metalness:.6,roughness:.4}),gold=k.mat('#9a9fa1',{metalness:.5,roughness:.45}),brass=k.mat(GOLD,{metalness:.8,roughness:.3})/* sockets inside: plain gray where no color photo shows them */;
 const at=(p,o,x=0,y=0,z=0)=>k.put(p,o,x,y,z),grp=(p,x=0,y=0,z=0)=>k.group(p,x,y,z);
 /* smooth body from cross-sections along x: rings[i]=[[x,y,z],...], all of the same length. Normals are averaged only where faces bend less than 35 degrees. */
 const skin=(R,m)=>{const v=[],n=R[0].length,tri=(a,b,c)=>v.push(a,b,c);for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=R[r][i],b=R[r][j],c=R[r+1][i],d=R[r+1][j];tri(a,c,b);tri(b,c,d)}
  for(const [r,f] of [[R[0],1],[R.at(-1),0]]){const q=r.map(p=>new T.Vector2(p[2],p[1])),t=T.ShapeUtils.triangulateShape(q,[]);for(const [a,b,c] of t)f?tri(r[a],r[b],r[c]):tri(r[a],r[c],r[b])}
  const V=v.map(p=>new T.Vector3(...p)),FN=[],key=p=>p.map(q=>q.toFixed(2)).join(),M=new Map;for(let i=0;i<v.length;i+=3){const f=V[i+1].clone().sub(V[i]).cross(V[i+2].clone().sub(V[i]));FN.push(f);for(let j=0;j<3;j++){const K=key(v[i+j]);(M.get(K)||M.set(K,[]).get(K)).push(f)}}
  const N=[];v.forEach((p,i)=>{const f=FN[i/3|0],L=f.length()||1,o=new T.Vector3;for(const g of M.get(key(p)))if(g.lengthSq()>1e-9&&g.dot(f)/(g.length()*L)>.82)o.add(g);o.normalize();N.push(o.x,o.y,o.z)});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 const shape=(pts,holes=[])=>{const q=k.shape(pts);for(const h of holes){const c=new T.Path;h.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();q.holes.push(c)}return q};
 const rr=(w,h,r,cx=0,cy=0,n=6)=>{const o=[];for(const [sx,sy,a] of [[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]])for(let i=0;i<=n;i++){const t=(a+i*90/n)*Math.PI/180;o.push([cx+sx*(w/2-r)+Math.cos(t)*r,cy+sy*(h/2-r)+Math.sin(t)*r])}return o};
 const plate=(pts,d,m,holes,b=.25)=>k.ext(shape(pts,holes),d,m,b),line=(pts,w,m='#0a0b0c')=>{const g=grp(null);k.scene.remove(g);pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.01)return;const b=k.box(L+w,w,.12,m);b.castShadow=false;b.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,.04);b.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);g.add(b)});return g};
 const torx=(r=1.9)=>{const g=new T.Group;g.add(k.cyl(r,.7,metal));at(g,k.cyl(r*.5,.75,'#0c0d0e',{seg:6}));return g};
 /* round multi-pin sockets: r = outer radius, pins = [[x,y],...] as fractions, seen by the user */
 const lemo=(r,pins,o={})=>{const g=new T.Group;g.add(k.cyl(r,o.f||1.2,dark));g.add(k.tube(r*.86,r*.82,r*.62,o.h||3.4,metal));at(g,k.cyl(r*.62,o.in||1.6,o.ins||'#4c4f51'));if(o.key!==0)at(g,k.box(r*.2,r*.12,o.h||3.4,metal),Math.cos(o.key??2.3)*r*.58,Math.sin(o.key??2.3)*r*.58,(o.h||3.4)/2).rotation.z=o.key??2.3;for(const [x,y] of pins)at(g,k.cyl(r*(o.pr||.065),.5,o.pin||gold,{seg:12}),x*r*.5,y*r*.5,o.in||1.6);return g};
 const sma=(h=9.4)=>{const g=new T.Group;g.add(k.cyl(4.5,1.6,metal,{seg:6}));at(g,k.tube(2.9,2.9,1.9,h-1.6,k.mat('#c9a95a',{metalness:.8,roughness:.35})),0,0,1.6);at(g,k.cyl(1.9,h-3,'#17191b'),0,0,1);at(g,k.cyl(.5,.4,gold),0,0,h-2);return g};
 const bnc=(L=12.5)=>{const g=new T.Group;g.add(k.cyl(7,1.3,dark));g.add(k.tube(5,5,3.9,L,metal));at(g,k.cyl(3.9,L-3.5,'#7c8082'));at(g,k.cyl(.9,L-1.5,gold));for(const y of [-1,1])at(g,k.box(1.6,1.6,1.6,metal),y*5.4,0,L-2.9);return g};
 const btn=(w,h,s,o={})=>{const g=new T.Group;at(g,plate(rr(w+1.6,h+1.6,(h+1.6)/2.6),.35,'#0b0c0d',[],.05));at(g,plate(rr(w,h,h/2.6),1,'#2d3133',[],.3),0,0,.2);if(o.led!=null)at(g,k.cyl(.75,.2,'#dfe5e6'),o.led,0,1.15);at(g,k.text(s,{h:o.h||4,color:WH}),o.tx||0,0,1.3);return g};
 const wifi=(h=4,c=WH)=>{const g=new T.Group,m=()=>new T.MeshBasicMaterial({color:c});at(g,new T.Mesh(new T.CircleGeometry(h*.12,16),m()));for(const r of [.38,.66,.94])at(g,new T.Mesh(new T.RingGeometry(h*(r-.08),h*(r+.05),24,1,Math.PI*.25,Math.PI*.5),m()));g.traverse(q=>q.userData.ink=1);return g};
 return {T,root,metal,dark,gold,brass,at,grp,skin,shape,rr,plate,line,torx,lemo,sma,bnc,btn,wifi}}
const ringPins=(n,a0=2.2,r=1,dir=1)=>Array.from({length:n},(_,i)=>{const a=a0+dir*i/n*Math.PI*2;return [Math.cos(a)*r,Math.sin(a)*r]});
let sdoor=null;
const BLUE='#082c78',CYAN='#0d5aa6',OLIVE='#3f5222',RED='#96080c',YEL='#dcae00';
/* HOME screen, after the picture on p. 68 */
const homeS=(g,w,h,s)=>{const V={fps:'23.976',shutter:'172.8',ei:'800',wb:'3200 0',...(s?.V||{})},u=w/400,F='Barlow,Arial',tx=(t,x,y,z,c='#000',al='left',b=600)=>{g.font=`${b} ${z*u}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x*u,y*u);return g.measureText(t).width/u},bx=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x*u,y*u,W*u,H*u)};
 const big=(v,r,y)=>{const [a,b]=String(v).split(/(?=[. ])/);let x=r;if(b){const q=b.trim().replace('.','');x-=tx(q,x,y-9,22,'#000','right')+1}tx(b?.startsWith('.')?a+'.':a,x,y,41,'#000','right')};
 bx(0,0,400,240,'#fff');[['FPS',10],['AUDIO',140],['SHUTTER',270]].forEach(([t,x])=>{bx(x,0,120,23,'#000');tx(t,x+60,12,18,'#fff','center',500)});[['EI',10],['COLOR',140],['WB',270]].forEach(([t,x])=>{bx(x,217,120,23,'#000');tx(t,x+60,229,18,'#fff','center',500)});
 big(V.fps,122,53);big(V.shutter,377,53);[[1,9],[2,17]].forEach(([n,m],j)=>{const y=34+j*20;tx(n,142,y+7,15);for(let i=0;i<m;i++)bx(157+i*6,y,4,14,i==8?'#52acff':i>14?'#e80000':'#000')});
 bx(0,78,400,84,'#000');const G='#999',W='#fff',L=(x,y,t,c=W,z=17.5)=>tx(t,x,89+y*20,z,c);
 L(34,0,'TC INT',G);L(100,0,'00:00:00@'+parseInt(V.prate||23));L(273,0,V.smode||'16:9',W,(V.smode||'').length>5?13:17.5);L(326,0,s?.rec?'●REC':'●STBY',s?.rec?'#ff2020':'#10e010');L(143,1,'REEL',G);L(193,1,'A 001');L(271,1,V.fmt||'ProRes',W,V.fmt=='ARRIRAW'?14.5:17.5);tx(V.res||'HD',382,109,(V.res||'').length>6?11:17.5,W,'right');
 L(34,2,'BAT1',G);L(88,2,'14.8V');L(143,2,'CLIP',G);L(193,2,'C 003');L(273,2,'SXR Drive');L(34,3,'BAT2',G);L(88,3,'50%');L(143,3,'DUR',G);L(193,3,'0:02:35');L(304,3,'00:16:53');g.strokeStyle='#fff';g.lineWidth=2*u;g.strokeRect(10*u,140*u,12*u,17*u);g.strokeStyle='#999';g.beginPath();g.arc(282*u,149*u,7*u,0,7);g.stroke();
 big(V.ei,104,190);tx(V.look||'ARRI 709',138,180,17.5);tx('REC:'+(V.fmt=='ARRIRAW'?'ARRIRAW':V.rproc||'Log C'),138,201,17.5);big(V.wb,383,190)};

function parts(k,Q){const {T,metal,dark,at,rr,plate}=Q,torx=Q.torx;
 const ell=(a,b,n=36)=>Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n)*a,Math.sin(i*2*Math.PI/n)*b]);
 const oval=(t,c,o={})=>{const a=o.a||6.5,b=o.b||3.3,g=new T.Group;g.add(plate(ell(a+1,b+1),.3,'#0a0c10',[],.05));at(g,plate(ell(a,b),1.4,k.mat(c,{roughness:.45}),[],.35),0,0,.1);if(t)at(g,k.text(t,{h:o.h||(t.length>4?2.7:3.3),color:'#fff'}),0,0,1.95);return g};
 const round=(t,r,c,h)=>{const g=new T.Group;g.add(k.cyl(r+1,.35,'#0a0c10'));at(g,k.cyl(r,1.7,k.mat(c,{roughness:.4}),{top:r-.4}),0,0,.2);if(t)at(g,k.text(t,{h:h||4.4,color:'#fff'}),0,0,1.95);return g};
 const arcs=r=>{const g=new T.Group;for(const a of [0,Math.PI]){const m=new T.Mesh(new T.TorusGeometry(r,.75,8,20,1.5),k.mat('#2f3235',{roughness:.6}));m.rotation.z=a+Math.PI/2-.75;m.position.z=.4;g.add(m)}return g};
 const led=(r,c)=>{const g=new T.Group;g.add(k.cyl(r+.35,.25,'#15181a'));g.add(k.cyl(r,.5,k.mat(c||'#cfd6da',{roughness:.2})));return g};
 const knob=(r,h,n=14)=>{const g=new T.Group,m=k.mat('#121314',{roughness:.7});const p=[];for(let i=0;i<n*8;i++){const a=i/(n*8)*2*Math.PI;p.push([Math.cos(a)*(r-.55*Math.abs(Math.cos(a*n/2))),Math.sin(a)*(r-.55*Math.abs(Math.cos(a*n/2)))])}g.add(plate(p,h-1,m,[],.5));for(let i=0;i<n;i++){const a=i/n*2*Math.PI,b=k.box(r*.62,.5,.35,'#2a2c2e');b.position.set(Math.cos(a)*r*.6,Math.sin(a)*r*.6,h);b.rotation.z=a;g.add(b)}return g};
 const lemoG=(r,n,o={})=>Q.lemo(r,o.pins||ringPins(n,n>6?2.7:2.1),{ins:'#6d6242',pin:'#d9b45a',pr:.11,h:4,...o});
 const knurl=(r,h,o={})=>{const g=new T.Group,m=k.mat('#131415',{roughness:.75});g.add(k.cyl(r-.5,h,m));const n=o.n||Math.round(r*2),z=o.rows||Math.round(h/2.4),G=new T.BoxGeometry(.9,o.line?1:1.5,o.line?h*.92:h/z*.62),I=new T.InstancedMesh(G,m,n*(o.line?1:z)),M=new T.Matrix4,q=new T.Quaternion,ax=new T.Vector3(0,0,1),one=new T.Vector3(1,1,1);let c=0;for(let j=0;j<(o.line?1:z);j++)for(let i=0;i<n;i++){const a=i/n*2*Math.PI;q.setFromAxisAngle(ax,a);M.compose(new T.Vector3(Math.cos(a)*(r-.45),Math.sin(a)*(r-.45),o.line?h/2:(j+.5)*h/z),q,one);I.setMatrixAt(c++,M)}g.add(I);return g};
 const rosette=()=>{const g=new T.Group,m=k.mat('#151617',{roughness:.6});g.add(k.cyl(15.6,3.6,m));for(let i=0;i<60;i++){const a=i/60*2*Math.PI,b=k.box(4.6,.6,1,'#1d1f20');b.position.set(Math.cos(a)*13,Math.sin(a)*13,4);b.rotation.z=a;b.castShadow=false;g.add(b)}at(g,k.cyl(9.6,.5,'#202224'),0,0,3.6);at(g,k.ring(3.2,2.4,.4,metal),0,0,4);at(g,k.cyl(2.4,.2,'#050606'),0,0,4.05);for(const a of [.95,3.14,5.33])at(g,torx(1.7),Math.cos(a)*12,Math.sin(a)*12,4.1);return g};
 const side38=()=>{const g=new T.Group,m=k.mat('#141516',{roughness:.6}),p=ell(9.2,9.2).map(([x,y])=>Math.abs(y)<3.4?[Math.sign(x)*(9.9+(1-Math.abs(y)/3.4)*1.6),y]:[x,y]);g.add(plate(p,2.2,m,[],.3));at(g,k.ring(6.3,5.1,1,m),0,0,2.4);at(g,k.ring(5.1,4.76,.6,metal),0,0,2.4);at(g,k.cyl(4.76,.2,'#040505'),0,0,2.5);return g};
 const hook=()=>{const g=new T.Group;g.add(k.cyl(3.6,1.6,'#0d0e0f'));at(g,k.cyl(2,3,'#0d0e0f'),0,0,1.6);at(g,k.cyl(3.3,1.4,'#0d0e0f'),0,0,4.6);at(g,k.ring(1.6,1.25,.1,WH),0,0,6.05);at(g,k.box(.35,5,.1,WH),0,0,6.06);return g};
 /* folding antenna: stands on +y, y = 0 is the middle of its hinge */
 const rod=(L,m='#17181a')=>{const g=new T.Group,c=(r,h,t)=>{const o=k.cyl(r,h,m,{top:t});o.rotation.x=-Math.PI/2;return o};at(g,k.box(8.6,16,8.4,m),0,3,0);at(g,c(4.6,L*.2,3.9),0,11,0);at(g,c(3.95,L*.8-15),0,11+L*.2,0);const s=k.mesh(new T.SphereGeometry(3.95,20,12),k.mat(m));at(g,s,0,L-4,0);at(g,k.cyl(1.1,.4,metal),0,0,4.3);return g};
 /* ALEXA name with the yellow SXT tag, reading upwards */
 const fit=(o,W)=>{o.scale.x=W/o.geometry.parameters.width;return o};
 const name=(L,sub,plateOn)=>{const g=new T.Group,h=L*.145;if(plateOn)at(g,plate(rr(L+3,h+5,2),.6,'#121314',[],.1),0,0,-.5);const e=sub?.62:.7;at(g,fit(k.text('ALEXA',{h:h*1.62,color:WH,w:500}),L*e),-L*(.5-e/2),0,.12);
  const x0=L*(e-.5)-h*.1,x1=sub?x0+L*.24:L*.5;at(g,plate([[x0+h*.05,-h/2],[x1,-h/2],[x1,h/2],[x0+h*.5,h/2]],.1,YEL,[],.01),0,0,.02);at(g,fit(k.text('SXT',{h:h*1.05,color:'#15171a',w:700}),(x1-x0)*.68),(x0+x1)/2+h*.16,0,.2);
  if(sub){const X1=L*.5;at(g,plate([[x1+.3,-h/2],[X1,-h/2],[X1,h/2],[x1+.3,h/2]],.1,WH,[],.01),0,0,.02);const t=k.text(sub,{h:h*(sub.length>2?.5:.8),color:'#5b6064',w:600});at(g,fit(t,Math.min((X1-x1)*.84,t.geometry.parameters.width)),(x1+X1)/2,0,.2)}const o=new T.Group;g.rotation.z=Math.PI/2;o.add(g);return o};
 return {ell,oval,round,arcs,led,knob,lemoG,knurl,rosette,side38,hook,rod,name,fit}}

function camera(k,v){const Q=tools(k,1/26),{T,root,metal,dark,at,grp,skin,shape,rr,plate,line,torx,bnc}=Q,P=parts(k,Q),{ell,oval,round,arcs,led,knob,lemoG,knurl,rosette,side38,hook,rod,name,fit}=P;
 const st=v=='studio',ev=v=='ev',w=v=='w',dy=st?5.2:0,R=grp(root,103,-80,0),B=grp(R,0,dy,0),part=(id,o,q={})=>k.part(id,o,{zoom:4.5,...q});
 const body=k.mat('#272a2d',{roughness:.74,metalness:.1}),blk=k.mat('#141516',{roughness:.6}),slot=k.mat('#060707',{roughness:.9}),fin=k.mat('#6d7275',{metalness:.5,roughness:.5});
 const prism=(p,y0,y1,m=body,b=.6,par=B)=>{const o=plate(p.map(([x,z])=>[x,-z]),y1-y0-2*b,m,[],b);o.rotation.x=-Math.PI/2;return at(par,o,0,y0+b,0)};
 const zpl=(p,z0,z1,m=body,b=.6,par=B,holes)=>at(par,plate(p,z1-z0-2*b,m,holes,b),0,0,z0+b);
 const xpl=(p,x0,x1,m=body,b=.6,par=R,holes=[])=>{const f=q=>q.map(([z,y])=>[-z,y]),o=plate(f(p),x1-x0-2*b,m,holes.map(f),b);o.rotation.y=Math.PI/2;return at(par,o,x0+b,0,0)};
 const arc=(cx,cy,r,a0,a1,n=8)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
 const face=(s,x,y,z,par=B)=>k.face(par,s,x,y,z),bk=(o)=>o;
 /* ---- chassis: middle part with a shell on each side ---- */
 const sil=(x1,x0,r=14)=>[[x1,26],...arc(x0+r,26+r,r,270,180),...arc(x0+r,157.4-r,r,180,90),[x1,157.4]].map(([x,y])=>[x,y]);
 zpl(sil(-30,-263),-43.7,43.7,body,1);zpl(sil(-30,-262,13),43.9,52,body,1.6);zpl(sil(-30,-262,13),-55,-43.9,body,1.8);zpl([[-30,26.6],[-224,26.6],[-224,156.6],[-30,156.6]],-57.4,-52,body,1);
 for(const z of [-44.1,43.5])zpl(sil(-31,-262.2,13.4).map(([x,y])=>[x,y+(y>90?-.7:.7)]),z,z+.6,slot,.01);
 /* shoulder arch and rear foot */
 const arch=[[-30,27],[-30,5.6],[-49,17.4],[-73,23.8],[-96,25.8],[-122,25.6],[-147,21.4],[-160,16],[-160,27]];zpl(arch,-44,44,body,.5);
 for(const [a,b] of [[-27,-20],[19.6,26.8]])zpl([[-150,27],[-150,20.4],[-168,12.3],[-183,2-dy],[-190,.3-dy],[-201,.3-dy],[-207.6,5.9],[-188,24],[-184,27]],a,b,body,.4);
 {const g=new T.Group;at(g,k.box(30,1.8,40,ev||1?'#1a1b1c':blk),0,1.6,0);at(g,k.box(16,2,34,metal),-8,0,0);for(const z of [-13,13])at(g,k.cyl(3,.6,metal),-8,-1,z).rotation.x=Math.PI/2;at(g,k.box(9,2.2,9,slot),-3,-.1,0);part('pin',at(B,g,-184,4,0),{n:[0,-1,0],el:-1,zoom:7})}
 /* ---- top ---- */
 const U=face('top',0,157.5,0);/* local x = x, local y = -z */
 {const g=new T.Group;for(let i=-3;i<4;i++)for(const [a,b] of [[-224.7,-190.8],[-256,-228.7]]){const c=(a+b)/2,L=b-a;at(g,plate(rr(L,8,3.4),.12,slot,[],.01),c,i*11.5,0);for(let q=a+3;q<b-2;q+=3.1)at(g,k.box(.5,6.8,.08,fin),q,i*11.5,.16)}part('vtop',at(U,g),{zoom:8})}
 at(U,line([[-129.7,-29],[-45.5,-29],[-45.5,29],[-129.7,29]],.45));for(const [x,y] of [[-127,26],[-48,26],[-127,-26],[-48,-26]])at(U,torx(1.7),x,y,0);at(U,plate(rr(70,7.3,2),.5,'#17181a',[],.1),-99,-48.4,-.6);
 {const g=new T.Group;for(const [x,y] of [[-55,36],[-89,-36],[-55,-36],[-183,27],[-183,-27]]){at(g,k.ring(1.8,1.2,.25,metal),x,y,0);at(g,k.cyl(1.2,.2,slot),x,y,0)}for(const y of [-43,43])at(g,torx(3),-23,y,st?-.3:-.1);part('mtop',at(U,g),{zoom:9,n:[0,0,1],at:[-55,36,0]})}
 /* ---- underside ---- */
 const D=face('bottom',0,25.9,0);/* local x = x, local y = z */
 {const g=new T.Group;for(let i=-3;i<4;i++){for(const [a,b] of Math.abs(i)==3?[[-255,-211],[-205,-175]]:[[-258,-208]]){const L=b-a;at(g,plate(rr(L,8,3.4),.12,slot,[],.01),(a+b)/2,i*12);for(let q=a+3;q<b-2;q+=3.1)at(g,k.box(.5,6.8,.08,fin),q,i*12,.16)}}part('vbot',at(D,g),{zoom:8,n:[0,0,1],at:[-240,36,0]})}
 at(D,line([[-150,-29],[-106,-29],[-106,-3],[-150,-3]],.4));
 {const g=new T.Group;at(g,line([[-140.8,46.6],[-64,46.6],[-61.7,49],[-61.7,57],[-64,59.4],[-140.8,59.4]],.4));at(g,plate(rr(35,10,4.6),.25,slot),-87.5,53);at(g,k.cyl(3.6,.35,'#232527'),-73,53,0);for(const [x,y] of [[-137,49],[-137,57],[-65,53]])at(g,torx(1.7),x,y,0);part('sd',at(D,g),{zoom:6,n:[0,0,1],at:[-87,53,0]})}
 /* ---- back ---- */
 const back=xx=>face('front',xx,0,0);/* local x = z */
 const K=back(-263.05);
 if(!w){for(const y of [124.6,41])at(K,k.box(87,.6,.2,slot),0,y,0);for(let i=-2;i<3;i++){const e=plate(rr(8,9,3.6),.15,slot,[],.01);at(K,e,i*12,30.1,-4.1);e.rotation.x=Math.PI/4};for(let i=-3;i<4;i++){const e=plate(rr(8,3.4,1.5),.2,slot,[],.01);at(K,e,i*11.5,153.3,-4.1);e.rotation.x=-Math.PI/4}}
 const bmx=xx=>{const F=back(xx),g=new T.Group;for(const [z,y] of [[-36,114.8],[4.8,114.8],[-36,45.9],[22.8,53.7]]){at(g,k.ring(1.9,1.25,.2,metal),z,y);at(g,k.cyl(1.25,.2,slot),z,y)}part('mback',at(F,g),{zoom:8,n:[0,0,1],at:[4.8,114.8,0]});
  const b=new T.Group;b.add(plate(rr(17,30,2.6),.6,w?'#1a1b1c':body,[],.1));for(const y of [-12,12])at(b,torx(1.6),0,y,.7);if(w)for(const [x,y] of [[-4.5,5],[4,3.6],[-4.5,-.3],[-3,-6.8],[4,-6.8]]){at(b,k.ring(2.2,1.6,.3,metal),x,y,.7);at(b,k.cyl(1.6,.2,'#c9a95a'),x,y,.7)}part('bif',at(F,b,18.6,107),{zoom:6});
  for(const y of w?[]:[108.9,83,54])at(F,torx(2),-39.7,y,.05);for(const z of w?[]:[-38.8,0,38.8])at(F,torx(1.6),z,127.7,.05)};
 /* ---- W: transmitter housing behind the body, with four antennas ---- */
 if(w){zpl([[-264,26.6],...arc(-279,41.6,15,270,180),...arc(-279,142.4,15,180,90),[-264,157.4]],-50,44,body,1.2);bmx(-294.05);const F=back(-294.05);at(F,line([[-43,51],[18,51],[20,57],[40,58],[40,90],[-43,90]],.4));for(const [z,y] of [[-40.4,124],[37.2,124],[-40.4,41],[37.2,41]])at(F,torx(2),z,y,0);
  for(const [x,z,H,yb] of [[-225.5,-28,274,157],[-225.5,29,274,157],[-274,-36,266,156.6],[-274,32.5,266,156.6]]){const g=new T.Group,c=(r,h,y,m,t)=>{const o=k.cyl(r,h,m,{top:t});o.rotation.x=-Math.PI/2;at(g,o,0,y,0)};at(g,k.box(13,8,13,body),0,4,0);c(6,3,8,blk);c(5.6,5,11,k.mat('#1a55b5'));c(5.4,4.6,16,k.mat('#e9ebec'));at(g,rod(H-yb-26),0,28,0);part('wva',at(B,g,x,yb,z),{zoom:9})}
  const L=face('right',-279.3,60.2,-50.05),g=new T.Group;g.add(plate(rr(20.6,34.3,2),.35,'#111213',[],.05));for(const [t,y] of [['NETWORK',11.4],['VIDEO',5.4],['POWER',-.6]]){at(g,k.cyl(1.15,.25,'#e6eaec'),-6.4,y,.35);at(g,k.text(t,{h:2.1,color:WH}),1.9,y,.5)}part('wled',at(L,g),{zoom:5});const q=new T.Group;q.add(k.ring(2.9,2.3,.3,WH));q.add(k.cyl(2.2,.5,'#1e2022'));at(q,k.cyl(.7,.2,WH),0,0,.5);part('pair',at(L,q,-3,-8.4,.4),{zoom:4});at(L,k.text('PAIR',{h:2,color:WH}),-3,-13.6,.5)}
 else bmx(-263.05);
 /* ---- connector strip behind the display side ---- */
 prism([[-195,50],[-195,57],[-222,73],[-246,71],[-250,50]],26,157,body,.6);
 {const g=new T.Group;g.add(plate([[-10,6],[10,6],[1.6,-9],[-1.6,-9]],1.2,metal,[],.6));for(const [x,y] of [[-5.6,3],[5.6,3],[0,-4.6]])at(g,torx(1.7),x,y,1.4);at(g,k.cyl(1.7,.2,slot),0,2.4,1.6);part('mtri',at(U,g,-229,-66,-.2),{zoom:6})}
 const N=(y,z=61.8,yaw=.19)=>{const f=grp(B,-248-(z-61.8)*-.19,y,z);f.rotation.y=-Math.PI/2+yaw;return f};
 [['mon1',144],['ret',125],['mon2',82.5],['mon3',63.5]].forEach(([id,y])=>{const g=bnc(14);g.add(k.cyl(8,.8,metal,{seg:6}));at(g,k.tube(4,4,2.4,11,'#26282a'),0,0,1);part(id,at(N(y),g),{az:.55})});
 part('ext',at(N(103.5),lemoG(9.5,0,{pins:[...ringPins(11,1.57),...ringPins(4,.8,.45),[0,0]].map(([x,y])=>[x*1.02,y*1.02]),pr:.075,h:6})),{az:.55});
 {const g=lemoG(11,0,{pins:[],ins:'#1b1c1e',h:7,in:1.5});for(const y of [-3.2,3.2])at(g,k.cyl(1.9,5,k.mat(GOLD,{metalness:.7,roughness:.35})),0,y,1.5);part('bat',at(N(41,60.6),g),{az:.55})}
 prism([[-198,44.5],[-232,44.5],[-234.5,47],[-234.5,69],[-232,71.3],[-204,71.3],[-198,60]],7,26,body,.8);{const f=face('front',-234.6,17,58.5);part('eth',at(f,lemoG(7.7,0,{pins:[...ringPins(8,1.57),[-.28,0],[.28,0]]})),{az:.5})}
 for(const y of [153,114.5,93,73,51,32])at(N(y,53.5),torx(1.5));
 /* ---- display side ---- */
 const px=ev?1377:1372,X=p=>(p-px)/3.911,Y=q=>(1048-q)/3.911,flare=[[-190,65.2],[-200,67],[-210,71.5],[-220,77.4],[-228,79.6],[-240,78.9],[-243,77.4],[-243,72.6],[-236,73.4],[-222,72.6],[-195,57],[-195,46]];
 const zc=ev?65.8:st?84.4:84.2;
 prism([[-30.6,46],[-30.6,65.2],...flare],26.4,154.6,body,.6);
 for(const y of [[120,148],[59,87]])prism([[-242,79.2],[-256.2,77],[-256.2,73],[-242,72.8]],y[0],y[1],body,.5);
 const side=(t,x,y,z,h=2.9,par=B)=>at(k.face(par,'left',x,y,z),k.text(t,{h,color:WH}));
 [['MON OUT 1A',-247.4,144.6],['RET/SYNC IN',-247,124.6],['MON OUT 2',-248,83],['MON OUT 3',-248,63]].forEach(([t,x,y])=>{const f=k.face(B,'left',x,y,78.55);f.rotation.y=-.15;at(f,k.text(t,{h:2.7,color:WH}),0,0,.05)});side('EXT',-237.5,104,79.45,2.8);side('BAT',-237.5,40,79.45,2.8);side('ETHERNET',-219,17,71.45,3);
 const Z=face('left',0,0,zc);
 if(!ev){/* control panel of the Plus module */
  zpl([[615,452],[1205,452],[1205,690],[1120,790],[1100,801],[830,801],[812,808],[705,930],[690,937],[615,937]].map(([a,b])=>[X(a),Y(b)]),64,zc,body,1.4);at(Z,line([[624,461],[1196,461],[1196,686],[1114,782],[1098,791],[826,791],[804,800],[698,922],[688,928],[624,928]].map(([a,b])=>[X(a),Y(b)]),.45),0,0,.02);
  prism([[-192,64],[-192,84.6],[-198,85.6],[-224.2,95.6],[-229.6,81],[-222,73]],28.4,152.4,body,.8);
  prism([[-206,87],[-214,95.8],[-232,102.2],[-238,102.2],[-238,97],[-229,82]],107.7,123.4,body,.6);{const f=k.face(B,'left',-229.5,115.6,102.95);at(f,k.text('MON OUT 1B',{h:2.4,color:WH}),3.4,0,-.1).rotation.y=0;f.rotation.y=-.12;const g=bnc(12);g.add(k.cyl(7,.6,metal,{seg:6}));part('mon4',at(N(115.5,91),g,0,0,-9),{az:.7})}
  const M=y=>{const f=grp(B,-227.2,y,88.3);f.rotation.y=-Math.PI/2+.356;return f};
  {const f=M(138.4),g=new T.Group;g.add(k.cyl(6.8,1.6,'#e9ebec'));at(g,k.cyl(5,12,blk),0,0,1.4);at(g,k.cyl(4.2,11,blk),0,0,13);const a=rod(88);at(g,a,0,0,26);part('ant',at(f,g),{az:.7,zoom:9})}
  const rg=(o,r)=>{const g=new T.Group;g.add(k.cyl(r+1.5,1,'#c0262b'));at(g,o,0,0,.6);return g};
  part('lcs',at(M(95.6),rg(lemoG(7,5),7)),{az:.7});part('lcs',at(M(75.9),rg(lemoG(7,5),7)),{az:.7});part('ldd',at(M(56),lemoG(5.6,7)),{az:.7});part('rs3',at(M(41),lemoG(5.6,3)),{az:.7});
  [['LCS',95.6],['LCS',75.9],['LDD',56],['RS',41]].forEach(([t,y])=>{const f=k.face(B,'left',-218.4,y,93.6);f.rotation.y=-.365;const q=k.text(t,{h:3,color:WH});q.rotation.z=Math.PI/2;at(f,q,0,0,.6)});
  {const f=k.face(B,'left',-209,87,90);f.rotation.y=-.365;at(f,name(74,{plus:'PLUS',w:'W',studio:'STUDIO'}[v]),4,0,.6)}
  [['clmi','IRIS',868],['clmz','ZOOM',973],['clmf','FOCUS',1078]].forEach(([id,t,a])=>{const f=grp(B,X(a),57,67);f.rotation.x=.72;const g=new T.Group;g.add(k.cyl(8.4,1.6,'#2f7d49'));at(g,lemoG(7.4,12,{pins:[...ringPins(9,1.57),...ringPins(3,1.57,.4)],h:7,pr:.09}),0,0,1.4);part(id,at(f,g,0,0,2),{el:-.5});at(Z,k.text(t,{h:3.4,color:WH}),X(a),Y(781)+.3,.1)});
  const f=face('left',0,0,65.9);at(f,fit(k.text('ARRI',{h:11,color:WH,w:700}),25),X(825),Y(905),.05);sdt(f,X(1030),Y(922))}
 else{at(k.face(B,'left',-211.5,91,0),name(80,'EV'),0,0,72.8).rotation.y=0;const f=k.face(B,'left',-211.5,91,0);at(Z,fit(k.text('ARRI',{h:19,color:WH,w:700}),38),X(893),Y(846),.05);sdt(Z,X(1290)-66,30)}
 function sdt(f,x,y){at(f,k.text('SD CARD',{h:3,color:WH}),x-10,y,.05);at(f,line([[-2,-3],[2,-3],[2,1.6],[.6,3],[-2,3]],.4,WH),x,y,.03)}
 const C=(ev?{user:[720,536],menu:[798,536],play:[720,606],info:[798,606],grab:[720,660],tc:[798,660],lock:[720,715],dot:[720,747],lt:[708,779],rec:[763,811],onoff:[720,869],sx:[894,979,1066],lcd:979.5,home:[1181,559],back:[1181,626],jog:[1131,808]}:{user:[677,536],menu:[755,536],play:[677,606],info:[755,606],grab:[677,660],tc:[755,660],lock:[677,715],wrs:[755,715],dot:[677,746],lt:[654,773],rec:[708,804],onoff:[677,869],sx:[850,936,1022],lcd:937,home:[1137,508],back:[1137,574],jog:[1148,678]});
 const pz=(o,[a,b],h=0)=>at(Z,o,X(a),Y(b),h);
 part('user',pz(round('USER',7.4,BLUE,4.6),C.user),{press:.6});at(Z,plate(rr(1.8,6,.9),.9,body,[],.2),X(C.user[0]),Y(C.user[1])+12.4);
 for(const [id,t,c] of [['menu','MENU',CYAN],['play','PLAY',BLUE],['info','INFO',CYAN],['grab','GRAB',BLUE],['tc','TC',CYAN],['lock','LOCK',BLUE],['wrs','WRS',CYAN],['onoff',st?'':'ON/OFF',BLUE],['home','HOME',OLIVE],['back','BACK',OLIVE]])if(C[id]){const g=oval(t,c);if(id=='onoff'&&st){at(g,k.mesh(new T.TorusGeometry(1.5,.22,6,24,4.9),k.mat('#ffffff')),0,0,1.95).rotation.z=2.26;at(g,k.box(.4,1.8,.2,'#fff'),0,1.1,1.95)}part(id,pz(g,C[id]),{press:.6})}
 at(Z,k.cyl(1.4,.8,body),X(C.dot[0]),Y(C.dot[1]));part('rlight',pz(led(1.5,'#9fb0be'),C.lt));{const g=round('REC',7.2,RED,4.8);part('rec',pz(g,C.rec),{press:.6});pz(arcs(10.4),C.rec)}
 for(const [r,b] of [[0,508],[1,743]])for(const a of C.sx){const g=round('',3.4,OLIVE);part('soft',pz(g,[a,b]),{press:.6})}
 {const g=new T.Group;g.add(plate(rr(69,43,1),.5,'#0b0c0d',[],.1));at(g,k.screen(65.3,39.2,800,homeS),0,0,.75);part('lcd',pz(g,[C.lcd,626]),{zoom:6});for(const s of [-1,1]){for(const [x,L] of [[-28,8],[-10,16],[10,16],[28,8]])at(Z,plate(rr(L,1.4,.7),.8,body,[],.2),X(C.lcd)+x,Y(626)+s*24.6);at(Z,plate(rr(1.4,36,.7),.8,body,[],.2),X(C.lcd)+s*37.4,Y(626))}}
 {const g=knob(11,9.6);part('jog',pz(g,C.jog),{turn:1});const m=k.mesh(new T.TorusGeometry(13.6,1,8,20,1.5),body);m.rotation.z=-.75;const h=new T.Group;h.add(m);h.position.z=3;pz(k.ring(12.2,11,.3,slot),C.jog);const a=new T.Group;for(let i=0;i<10;i++){const q=-.72+i*.16,b=k.box(1.8,2.6,6,body);b.position.set(Math.cos(q)*13.6,Math.sin(q)*13.6,3);b.rotation.z=q;a.add(b)}pz(a,C.jog)}
 for(const [a,b] of ev?[[-236,150.5],[-47,150.5],[-42,31],[-236,30.4]]:[[-190,149],[-47.5,149],[-33.4,71],[-190,31]])if(ev||a>-40)at(ev?Z:face('left',0,0,65.9),torx(2),a<-200?-186:a,b,a<-200?0:0);else at(Z,torx(1.9),a+3,b,0);
 /* ---- operator side ---- */
 const XL=p=>(745-p)/3.911,YL=q=>(1048-q)/3.911,Lf=(z,yaw=0)=>face('right',0,0,z);
 prism([[-57,-56],[-57,-75],[-128,-83.4],[-143.6,-84.6],[-143.6,-56]],28,156,body,1);prism([[-58,-60],[-58,-74.4],[-128,-82.8],[-143,-84],[-143,-60]],154.6,157.3,blk,.4);
 for(const [x,y] of [[-62.5,150],[-62.5,33.5]]){const f=face('right',x,y,-76.7);f.rotation.y=Math.PI-.118;at(f,torx(2),0,0,-.05)}
 {const f=face('right',-100,82,-81);f.rotation.y=Math.PI-.118;at(f,fit(k.text('ARRI',{h:18,color:WH,w:700}),36),0,0,.75)}
 /* bay behind the door */
 {const g=new T.Group;at(g,plate(rr(74,116,2),.3,'#1c1d1f'),183,92,0);part('slot',at(face('right',0,0,-57.4),g),{zoom:8});at(g,k.frame(34,72,4,3,2,'#33363a'),180,92,.3);at(g,k.box(27,65,.3,slot),180,92,.4);for(const y of [-24,24])at(g,k.box(20,2,2.2,'#6f7476'),180,92+y,.6);for(const y of [-44,44]){at(g,k.box(8,8,8,'#0e0f10'),214,92+y,3.8);at(g,k.box(5,4,6,metal),213,92+y,6)}for(const [x,y] of [[154,144],[212,144],[154,40],[212,40]])at(g,torx(1.7),x,y,.3)}
 sdoor=grp(B,-144.2,0,-84.6);{const f=([x,z])=>[x+144.2,z+84.6],g=new T.Group;const pr=(p,a,b,m=body,bv=.5)=>{const o=plate(p.map(f).map(([x,z])=>[x,-z]),b-a-2*bv,m,[],bv);o.rotation.x=-Math.PI/2;at(g,o,0,a+bv,0)};
  /* the door: outer skin, both ends and the rear edge */
  pr([[-144.6,-85],[-146.4,-86.3],[-183,-84.1],[-217,-81.6],[-222,-78],[-223.7,-58],[-220.6,-58],[-219,-76],[-215.6,-78.6],[-183,-81],[-146.4,-82.6]],28,156);
  for(const [a,b] of [[28,31],[153,156]])pr([[-144.6,-84],[-216,-80.4],[-221,-77],[-222.6,-58],[-146,-58]],a,b);pr([[-145,-84.4],[-146.6,-85.6],[-216,-80.9],[-220,-78],[-221,-60],[-200,-60]],155,157.3,blk,.4);
  part('door',at(sdoor,g),{zoom:7});
  const s=grp(sdoor,0,0,0),F=k.face(s,'right',-39,0,.55);F.rotation.y=Math.PI+.055;/* outer face of the door */
  for(let i=0;i<23;i++){const y=38+i*4.9,mid=y>60&&y<124,x0=mid?-24+Math.min(6,Math.abs(y-92)*.18-1):y>124||y<56?-16:-20,x1=mid?5:34;at(F,plate(rr(x1-x0,1.8,.85),.7,body,[],.25),(x0+x1)/2+(mid?-2:0),y,-.15)}
  const g2=new T.Group;g2.add(plate(rr(31,77,1.6),.25,'#25282a',[],.05));at(g2,plate(rr(29,58,.6),.15,k.mat('#4c4a45',{roughness:.12,metalness:.3}),[],.02),0,-9,.3);part('window',at(F,g2,19.6,92,.25),{zoom:6})}
 /* latch behind the door */
 {const F=face('right',0,0,-55.05),g=new T.Group;at(F,line([[225,146],[234,141],[243,133],[251,121],[256,107],[258,92],[256,76],[250,60],[240,46],[230,38],[225,36]].concat([[225,36.2]]),.45),0,0,0);
  const s=new T.Group;s.add(plate(rr(11,29.5,5.4),.5,'#7d8386',[],.1));at(s,plate(rr(10.4,20,5.1),1.6,blk,[],.4),0,-4.6,.3);for(const y of [-1,0,1])at(s,k.box(8,.5,.6,'#2c2e30'),0,-4.6+y*1.8,2.2);part('lockl',at(F,s,242,117.2),{zoom:4.5});
  const lk=(o)=>{const q=new T.Group;q.add(k.box(2.6,2.2,.15,WH));const t=new T.Mesh(new T.RingGeometry(.75,1.15,16,1,0,Math.PI),new T.MeshBasicMaterial({color:WH}));t.userData.ink=1;at(q,t,o?-.9:0,1.1,.05);return q};at(F,lk(1),232.4,127,0);at(F,lk(0),232.4,107,0);
  const o=new T.Group;o.add(plate(rr(32,14.4,7),.5,'#8a9093',[],.1));at(o,k.box(4,13,1.6,metal),-14.4,0,.6);at(o,plate(rr(20,12.6,3),2.2,blk,[],.5),-3,0,.4);for(const x of [-4,-2,0])at(o,k.box(.6,9,.6,'#2c2e30'),x,0,3.2);part('openl',at(F,o,242.4,92),{zoom:4.5});at(F,k.text('OPEN',{h:3.4,color:WH}),237.4,80,.05);at(F,plate([[0,-1.5],[3,0],[0,1.5]],.05,WH,[],.01),244,80,.02);
  for(const [x,y] of [[228.5,141],[228.5,102.6],[258,102.6],[228.5,81],[258,81],[228.5,42]])at(F,torx(1.7),x,y,0);for(const y of [153,31])at(F,torx(2),250,y,0)}
 /* ---- operator control panel: position in the drawing of the EV, 5.2 higher on the Studio ---- */
 {const g=grp(B,0,0,0),out=[[14,39],[-57,88.6]];const f=k.face(g,'right',0,0,-62.4);at(f,plate(rr(71,49.6,6,21.5,63.8),5.6,body,[],.8));const F=k.face(g,'right',0,0,-68.95),q=(o,a,b)=>at(F,o,-XL(a),YL(b));
  [['op1','1',762,750],['op2','2',835,750],['op3','3',910,750],['oplay','PLAY',835,828],['olock','LOCK',910,828]].forEach(([id,t,a,b])=>part(id,q(oval(t,'#0b4496',{h:/\d/.test(t)?4:3.1}),a,b),{press:.6}));part('orec',q(round('REC',7.1,RED,4.8),762,828),{press:.6});q(arcs(10.2),762,828);
  part('otal',q(led(1.7,'#e7ebed'),804,857));part('olk',q(led(1.7,'#e7ebed'),931,857));q(led(.8,'#54595c'),912,857);at(F,plate(rr(1.7,5.4,.8),.8,body,[],.2),-XL(835),YL(750)+7.4);for(const [a,b] of [[714,722],[953,789],[714,871]])q(torx(2),a,b)}
 at(face('right',-39.2,118,-57.5),name(52,'',1),0,0,.6);{const F=face('right',0,0,-57.45);for(const [x,y] of [[40.6,151],[50.4,23.2]])at(F,torx(2),x,y,y<26?-13:0)}
 /* ---- front ---- */
 if(st)studioFront();else frontEV();
 function mount(x,y,F){/* PL mount with the port cap off */
  const g=new T.Group,seat=st?52:48.6;at(F,k.tube(38.2,38.2,30,x-seat,blk),0,0,seat);const m=k.mat('#9aa0a3',{metalness:.7,roughness:.35});
  /* throat down to the sensor */at(F,k.tube(30,28,27.4,seat-6,'#0b0c0d'),0,0,6);at(F,k.box(56,56,.4,'#040505'),0,0,3);at(F,k.box(28.25,18.17,.4,k.mat('#17302f',{roughness:.12,metalness:.5})),0,0,3.4);
  g.add(k.tube(33.4,33.4,27,2.2,m));for(const a of [Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4])at(g,k.cyl(2.3,.5,metal),Math.cos(a+.26)*30.4,Math.sin(a+.26)*30.4,2.1);at(F,k.tube(36.9,36.9,33.4,3.6,blk),0,0,x-3.6);part('mount',at(F,g,0,0,x-4.6),{zoom:6,n:[0,0,1],at:[0,-30,2]});
  for(const a of [Math.PI/2,0]){const q=new T.Group;q.add(plate(ell(6.6,2.6),.4,'#33363a',[],.05));for(let i=-1.5;i<2;i++)at(q,k.cyl(.8,.4,GOLD),i*2.4,0,.4);const h=new T.Group;at(h,q,0,30.2,2.3);h.rotation.z=a-Math.PI/2;part('lds',at(F,h,0,0,x-4.6),{zoom:4})}
  /* bayonet ring with two levers */
  const b=new T.Group;for(const [X0,Y0] of st?[[-26,37],[-44,-13]]:[[-24.8,39],[-43.7,-13]]){const a=Math.atan2(Y0,X0),l=k.box(17,8,8,blk);l.position.set(Math.cos(a)*42.5,Math.sin(a)*42.5,3.4);l.rotation.z=a;b.add(l)}b.add(k.tube(38.6,38,36.9,4,blk));part('bayonet',at(F,b,0,0,x-5.4),{zoom:5,n:[0,0,1],at:[-43.7,-13,7]})}
 function sideParts(par,zr,zl,y0,xR){part('mside',at(face('left',-10,128.8+dy,zr,R),side38()));part('mside',at(face('right',-10,128.8+dy,zl,R),side38()));part('plane',at(face('left',0,99.8+dy+6,zr,R),hook()));part('plane',at(face('right',0,99.8+dy+6,zl,R),hook()));part('rosette',at(face('left',xR,17.6+dy,st?66.6:65.2,R),rosette()));part('rosette',at(face('right',xR,17.6+dy,-59.6,R),rosette()))}
 function audio(f,o={}){}
 function jackG(){const g=new T.Group;g.add(k.ring(4.6,2.9,1,'#1fa361'));g.add(k.ring(2.9,1.8,.7,metal));g.add(k.cyl(1.8,.2,slot));return g}
 function xlrG(){const g=new T.Group;g.add(k.cyl(12.6,1,blk));at(g,k.ring(12.4,9.4,3,'#1d1f21'));at(g,k.cyl(9.4,1.4,'#0a0b0c'));for(let i=0;i<5;i++){const a=Math.PI/2+(i-2)*1.02+Math.PI;at(g,k.cyl(1.2,.5,GOLD),Math.cos(a)*5.6,Math.sin(a)*5.6,1.4)}return g}
 function frontEV(){
  xpl([[-52,157.4],[52,157.4],[57,155],[61,151],[64.4,140],[64.8,30],[60,26],[44,24],[44,0],[-44,0],[-44,24],[-57,26],[-58,30],[-58,140],[-56,152],[-54,156]],-29,8.7,body,1);at(R,k.box(1,131,110,slot),-29.6,91.6,0);
  for(const s of [1,-1]){const c=k.cyl(16.4,s>0?20.6:15,body);at(face(s>0?'left':'right',-10,17.6,s*44.6,R),c)}
  const F=face('rear',0,99.8,0,R);at(F,k.cyl(46.6,18,body,{top:44.6}),0,0,8.7);at(F,k.tube(38.4,38.4,30,21.4,blk),0,0,26.7);mount(57.8,0,F);
  for(const [z,y] of [[52,152],[30.4,148.6],[12,148.6],[56.6,87],[-56.4,75.5]])at(face('rear',8.9,y,z,R),torx(2),0,0,0);
  /* lower console with the holes for 15 mm rods */
  const rod15=[30,-30].map(z=>ell(7.55,7.55,28).map(([a,b])=>[a+z,b+14.8]));xpl([[43,8],[43,60],[39,66],[22,67],[-26,67],[-31.8,60],[-31.8,36],[-36,30.6],[-42,27],[-43,22],[-43,8],[-38,4.4],[-20,4.4],[-18,11],[18,11],[20,4.4],[38,4.4]],8,40,body,1,R,rod15);
  for(const z of [30,-30]){const f=face('rear',9.2,14.8,z,R);at(f,k.cyl(7.5,.3,slot));const g=k.tube(8.4,8.4,7.55,1.2,body);part('rods',at(f,g,0,0,30.2),{zoom:5})}
  for(const s of [1,-1]){const g=new T.Group;at(g,k.box(8,25,11,blk));at(g,k.box(5,20,3,blk),1,-8,6);part('rodl',at(R,g,29,19.4,s*49.4),{n:[0,0,s],zoom:5});if(s<0)g.scale.z=-1}
  /* base plate */
  const D0=face('bottom',0,0,0,R);{const g=new T.Group;xpl([[43,0],[43,5],[-43,5],[-43,0],[-34,0],[-34,2],[-28,2],[-28,0],[28,0],[28,2],[34,2],[34,0]],-28.6,38,blk,.3);for(const x of [27.5,-12.5]){at(g,k.ring(6.2,4.76,.5,metal),x,0,-.1);at(g,k.cyl(4.76,.25,slot),x,0,0)}const q=plate(ell(4,3.5),.25,slot,[],.01);at(g,q,2.5,0,.05);part('mbot',at(D0,g),{zoom:7,n:[0,0,1],at:[27.5,0,0]})}
  sideParts(R,65,-58.2,0,-10);
  /* sockets on the right of the front block */
  const G=face('left',0,0,64.9,R),sck=(id,o,x,y)=>part(id,at(G,o,x,y,.1));sck('rs',lemoG(7.4,3,{pins:[[0,.9],[-.8,-.5],[.8,-.5]],pr:.14}),X(1313),Y(747));sck('rs',lemoG(7.4,3,{pins:[[0,.9],[-.8,-.5],[.8,-.5]],pr:.14}),X(1313),Y(812));sck('tcin',lemoG(7.4,5,{pr:.14}),X(1313),Y(879));sck('p12',lemoG(7.4,2,{pins:[[-.75,0],[.75,0]],pr:.14}),X(1379),Y(879));sck('aout',jackG(),X(1370),Y(812));
  [['RS',1282,747],['RS',1282,812],['TC',1282,879]].forEach(([t,a,b])=>at(G,k.text(t,{h:3,color:WH}),X(a)-1,Y(b),.12));for(const [t,y] of [['AUDIO OUT',63],['12 V',43.6]])at(face('rear',8.9,y,54.4,R),k.text(t,{h:3.2,color:WH}),0,0,.05);
  {const g=xlrG();part('ain',at(face('left',23.7,48,43.4,R),g),{zoom:5});at(face('left',23.7,48,43.2,R),k.text('AUDIO IN',{h:2.8,color:WH}),0,-15.6,.3)}
  /* viewfinder socket */
  zpl([[-29,40],[15,40],[15,88.6],[-29,88.6]],-62.4,-31.8,body,.8,R);const e=face('rear',15.2,50.4,-45,R);part('evfc',at(e,lemoG(10,0,{pins:[...ringPins(11,1.57),...ringPins(4,.8,.45),[0,0]],pr:.075,h:6})),{zoom:4.5});at(e,k.text('EVF',{h:3.6,color:WH}),0,14.6,.05)}
 function studioFront(){
  xpl([[-57,160],[60,160],[66,154],[66,2],[-59,2],[-59,140],[-59,156]],-29,51.4,body,1);at(R,k.box(1,133,110,slot),-29.6,94,0);
  prism([[-26,46],[-26,78],[-22,83],[22,83],[42,78],[51.4,66],[51.4,46]],33,157,body,.8,R);prism([[-28.6,-53],[-28.6,53],[79,53],[79,-53]],0,5,blk,.4,R);
  zpl([[48,1.6],[82,1.6],[84.7,10],[91,9],[88,16],[52,56]],-55,55,body,.8,R);
  {const g=grp(R,50,72.8,0);g.rotation.order='YXZ';g.rotation.y=Math.PI/2;g.rotation.x=-Math.asin(.667);const c=k.cyl(74,24,body,{top:74,seg:72});at(g,c,0,0,-27);const e=k.cyl(74,5,body,{top:69.5,seg:72});at(g,e,0,0,-3);part('housing',c,{zoom:9,n:[0,0,1],at:[0,-46,24]});at(g,line(ell(63,63,48),.4),0,0,2.02);/* keep the disc out of the flat front around the lens */}
  xpl([[-57,160],[55.6,160],[55.6,64],[-59,64]],40,52,body,.6);
  const F=face('rear',0,105,0,R);mount(57.7,0,F);for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;at(F,torx(1.9),Math.cos(a)*42,Math.sin(a)*42,52)}at(F,plate([[-1.4,0],[1.4,0],[0,2.4]],.1,WH,[],.01),33,33,52.1);
  const Xs=a=>(a-1076)/3.739,Ys=b=>(1021-b)/3.739;sideParts(R,83,-59.4,0,50);
  const G=face('left',0,0,83.1,R),sck=(id,o,x,y)=>part(id,at(G,o,x,y,.1));sck('rs',lemoG(6.8,3,{pins:[[0,.9],[-.8,-.5],[.8,-.5]],pr:.14}),Xs(1044),Ys(722));sck('rs',lemoG(6.8,3,{pins:[[0,.9],[-.8,-.5],[.8,-.5]],pr:.14}),Xs(1044),Ys(786));sck('tcin',lemoG(6.8,5,{pr:.14}),Xs(1044),Ys(850));sck('p12',lemoG(6.8,2,{pins:[[-.75,0],[.75,0]],pr:.14}),Xs(1108),Ys(850));sck('aout',jackG(),Xs(1145),Ys(925)+8);
  [['RS',1084,722],['RS',1084,786],['TC',1076,850],['12 V',1142,850]].forEach(([t,a,b])=>{const q=k.text(t,{h:3,color:WH});q.rotation.z=Math.PI/2;at(G,q,Xs(a),Ys(b),.12)});at(G,fit(k.text('ARRI',{h:17,color:WH,w:700}),44),Xs(1130),Ys(654),.05);for(const [a,b] of [[1022,442],[1250,492],[1250,721]])at(a<1100?G:face('left',0,0,66.2,R),torx(2),Xs(a),Ys(b),0);
  part('ain',at(face('left',Xs(1058),Ys(925),66.2,R),xlrG()),{zoom:5});
  /* underside */
  const D0=face('bottom',0,0,0,R),g=new T.Group;for(const x of [49,-1]){at(g,plate(rr(17,17,2),.4,'#c4c9cb',[],.1),x,-16);for(const a of [-1,1])for(const b of [-1,1])at(g,torx(1.5),x+a*6,-16+b*6,.4);at(g,k.ring(5.6,4.76,.3,metal),x,-16,.6);at(g,k.cyl(4.76,.2,slot),x,-16,.6)}for(const x of [68,-20]){const q=plate(ell(5,3.6),.3,metal,[],.05);at(g,q,x,-16)}part('mbot',at(D0,g),{zoom:7,n:[0,0,1],at:[49,-16,0]});
  /* block behind the operator panel, and the mirror controls under it */
  zpl([[-29,44],[15,44],[15,93.8],[-29,93.8]],-62.4,-56,body,.6,R);
  {const f=face('right',0,0,-62.4,R),XS=a=>-(665-a)/4.205,YS=b=>(1149-b)/4.205;at(f,plate([[-14,47],[-14,18],[-11,15.4],[31,15.4],[37,21],[37,47]],3.4,body,[],.5));const q=(o,a,b)=>at(f,o,XS(a),YS(b),4.3);part('view',q(oval('VIEW','#0b4496',{h:3}),678,1020),{press:.6});part('gate',q(oval('GATE','#0b4496',{h:3}),758,1020),{press:.6});part('mled',q(led(1.6,'#e7ebed'),699,1053));part('mled',q(led(1.6,'#e7ebed'),737,1053));at(f,k.text('MIRROR PARK',{h:2.6,color:WH}),XS(718),YS(1072),4.4)}
  ovf()}
 function ovf(){const m=k.mat('#1a1b1d',{roughness:.45,metalness:.25}),O=grp(R),X6=a=>(665-a)/4.205,Y6=b=>(1149-b)/4.205;
  /* housings on top of the camera */
  xpl([[58,160.4],[66,167],[70,177],[68,186],[58,194],[-14,194],[-24,184],[-24,160.4]],4,51,m,2,O);
  zpl([[1,177],[51,177],[51.4,143],[14,143],[1,158]],-62.4,-59.6,m,.6,O);zpl([[2,176],[51,176],[51,160.4],[2,160.4]],-60,-24,m,.8,O);
  {const f=k.face(O,'right',0,0,-62.45);const pd=new T.Group;at(pd,plate(rr(12.6,20.4,2),.15,'#101112',[],.02));at(f,pd,-X6(498),Y6(489));for(const [id,b,s] of [['dimmer',466,1],['dimmer',512,-1]]){const g=new T.Group;g.add(plate(rr(10,8,1.4),.5,'#202224',[],.1));at(g,plate([[-2.2,-1.6*s],[2.2,-1.6*s],[0,1.9*s]].sort((a,b)=>s>0?0:0),.1,WH,[],.01),0,0,.6);part(id,at(f,g,-X6(498),Y6(b),.2),{press:.3})}at(f,k.text('DIMMER',{h:2.6,color:WH}),-X6(498),Y6(434),.1);for(const [a,b] of [[566,454],[656,455]])at(f,torx(1.8),-X6(a),Y6(b),0)}
  const top=k.face(O,'top',0,177.1,0);{const g=new T.Group;g.add(plate(rr(13,24,6),.8,'#232527',[],.2));at(g,k.ring(5.4,3.8,.7,metal),0,-4,.9);at(g,k.cyl(3.8,.8,'#e9efe6'),0,-4,.8);at(g,k.ring(2.4,2.1,.1,'#222'),0,-4,1.7);at(g,torx(2),0,7,.8);part('bubble',at(top,g,27,44),{zoom:5});const q=new T.Group;q.add(k.cyl(7.6,2.2,'#202224'));const l=k.box(3.4,15,2.4,blk);l.rotation.z=-.4;at(q,l,3,-5,3);part('contrast',at(top,q,24,14+1.5),{zoom:5})}
  /* tilted neck: silver ring, ball */
  const n=grp(O,50,180,30);n.rotation.y=Math.PI/2;n.rotation.order='YXZ';n.rotation.x=-.3;at(n,k.cyl(28,20,m),0,0,-10);at(n,knurl(28.6,5,{line:1,n:90}),0,0,9);n.children.at(-1).traverse(q=>{if(q.isMesh)q.material=k.mat('#a4aaad',{metalness:.7,roughness:.35})});at(n,k.cyl(27,30,m),0,0,14);
  const ball=k.mesh(new T.SphereGeometry(34,48,32),m);at(O,ball,102,204,44);
  const tz=(o,z)=>{const f=k.face(O,'right',99.3,204.8,z);return at(f,o)};/* local z runs to the camera's left */
  tz(k.cyl(27.6,66,m,{seg:56}),20);part('friction',tz(knurl(29.6,18.7,{n:56,rows:9}),-46),{zoom:6});tz(k.cyl(26.6,5.4,'#2c2e30',{seg:56}),-64.6);part('extring',tz(knurl(28.6,16.6,{line:1,n:80}),-70),{zoom:6});tz(k.cyl(26.6,3.4,m),-86.4);
  const f=k.face(O,'top',99.3,232.6,0);[['LOOSE',40],['FRICTION',30]].forEach(([t,z])=>{});
  /* elbow: square cut at 45 degrees */
  {const g=new T.Group,a=27.4;const pts=[[-27.4,0],[27.4,0],[27.4,16],[-14,60],[-27.4,60]];/* seen from above: x, distance to the left */const o=plate(pts.map(([x,l])=>[x,l]),2*a-8,m,[],4);o.rotation.x=-Math.PI/2;at(g,o,99.3,204.8-a+4,-89.7);/* rounded top and bottom */at(O,g);const c=k.face(O,'rear',0,0,0);c.rotation.y=Math.PI/2+.816;c.position.set(107.4,204.8,-128.4);at(c,k.cyl(22,2,'#222426'),0,0,-.4);for(const q of [.6,2.5,3.7,5.6])at(c,torx(1.7),Math.cos(q)*17,Math.sin(q)*17,1.6)}
  /* eyepiece points to the back */
  const ez=(o,x)=>at(k.face(O,'front',x,204.8,-122),o);ez(k.cyl(27.4,14,m),79);part('locke',ez(knurl(30.5,14,{n:58,rows:6}),77),{zoom:5});ez(k.cyl(27,10,'#2a2c2e'),64);part('odiopter',ez(knurl(30.2,31,{n:58,rows:14}),54),{zoom:6});ez(k.cyl(29.4,9,m),23);ez(k.cyl(25.4,6,'#101112'),15);ez(k.cyl(31.7,8.4,'#17181a'),10.7);
  const cup=new T.Mesh(new T.LatheGeometry([[17,0],[25,1],[25,8],[28,22],[34,34],[33,35],[25,24],[17,8]].map(([r,z])=>new T.Vector2(r,z)),48),k.mat('#3a3c3e',{roughness:.9}));cup.material.side=T.DoubleSide;cup.rotation.x=Math.PI/2;cup.castShadow=true;const ch=new T.Group;ch.add(cup);at(ch,k.cyl(17,2,k.mat('#101820',{roughness:.1,metalness:.4})));part('oeyecup',ez(ch,2.4),{zoom:6});
  /* desqueeze wheel on the ball, image flip next to it */
  const w2=(id,o,x,z,h,ry=0)=>{const g=k.face(O,'top',x,h,z);return part(id,at(g,o),{zoom:4.5})};w2('desq',(()=>{const g=new T.Group;g.add(k.cyl(13.6,2,'#101112'));at(g,knurl(12.6,5,{line:1,n:44}),0,0,1.4);at(g,torx(3),0,0,6.4);return g})(),104,45,235.4);
  w2('flip',(()=>{const g=new T.Group;g.add(k.cyl(7,2,m));at(g,knurl(6.6,5.4,{line:1,n:28}),0,0,2);return g})(),90.6,13,229);w2('flip',(()=>{const g=new T.Group;g.add(k.cyl(7,3,m));at(g,k.cyl(5.6,3,'#232527',{top:5}),0,0,3);return g})(),108,13,229);
  /* bracket on the right */
  {const g=new T.Group;at(g,k.box(12,9,36,m),0,0,0);at(g,k.box(16,18,24,m),6,2,14);at(g,k.box(9,12,9,'#232527'),2,1,34);at(g,k.cyl(2.4,10,metal),0,8,28).rotation.x=-Math.PI/2;part('oholder',at(O,g,42,184,73),{zoom:6,n:[0,0,1]})}
 }
}
/* ================= EVF-1: axis along x, eyepiece at the back (-x) ================= */
function evf(k){const Q=tools(k,1/16),{T,root,metal,dark,at,grp,rr,plate,torx}=Q,P=parts(k,Q),{ell,oval,knob,lemoG,knurl}=P,R=grp(root,-48,-172,126.3),part=(id,o,q={})=>k.part(id,o,{zoom:4.5,...q});
 const m=k.mat('#1b1c1e',{roughness:.7,metalness:.15}),cz=-126.3,ax=(o,x)=>at(k.face(R,'front',x,172,cz),o);/* local z runs to the back */
 /* body: round top, box below, one outline along x */
 const xpl=(p,x0,x1,mt,b=1)=>{const o=plate(p.map(([z,y])=>[-z,y]),x1-x0-2*b,mt,[],b);o.rotation.y=Math.PI/2;return at(R,o,x0+b,0,0)};
 const circ=(a0,a1,r=42.3,n=30)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [cz+Math.cos(a)*r,172+Math.sin(a)*r]});
 xpl([...circ(0,212),[-157,146],[-157,118],[-152,113],[-80,113],[-79,118],[-79,160],[-84,168]],44.5,96.7,m,1.6);xpl(circ(0,354,41.6,48),96.4,102,m,.6);
 {const g=new T.Group;g.add(k.cyl(30,17,'#0c0d0e'));at(R,g,102,172,cz).rotation.y=Math.PI/2;const f=new T.Group;for(let i=-6;i<=6;i++){const z=i*5.6,h=2*Math.sqrt(Math.max(0,36.5**2-z*z))*.94;at(f,k.box(17,h,1.7,'#131415'),8.5,0,z)}at(f,k.box(16.6,44,40,'#161718'),8.6,0,0);part('fins',at(R,f,102,172,cz),{n:[1,0,0],zoom:7})}
 ax(k.cyl(28,8,m),45);{const g=new T.Group;at(g,knurl(30.5,10.4,{n:66,rows:5}),0,0,5.5);const c=k.cyl(27.6,5.8,'#1f2123',{top:30.2,seg:56});g.add(c);['1','2','3','4','5','6','7','8','9','10','11','12'].forEach((t,i)=>{const a=-i/12*2*Math.PI,h=new T.Group,q=k.text(t,{h:4,color:WH});q.rotation.x=-Math.PI/2+.42;q.position.set(0,29.6,2.9);h.add(q);h.rotation.z=a;g.add(h)});part('diopter',ax(g,37.6),{zoom:6})}
 ax(k.cyl(27.5,9,'#17181a',{seg:56}),21.9);for(let i=0;i<8;i++){const g=grp(R,17,172,cz),h=grp(g);g.rotation.x=i*Math.PI/4+.4;at(h,k.cyl(1.4,.5,metal),0,27.3,0).rotation.x=-Math.PI/2}
 {const g=new T.Group,rub=k.mat('#3c3e40',{roughness:.92});rub.side=T.DoubleSide;const pr=[[17,1],[22,0],[24,5],[27,14],[33.6,0],[32.4,0],[25,12],[17,9]];/* flared cup, longer on the outer side */const n=56,v=[],ix=[],prof=[[18,2],[23,2],[24.5,8],[33.6,17],[32.3,18],[23.5,9.4],[18,6]];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,l=1+.75*Math.max(0,Math.cos(a))**1.5;for(const [r,z] of prof){v.push(Math.cos(a)*r,Math.sin(a)*r,z>12?z*l:z)}}const M=prof.length;for(let i=0;i<n;i++)for(let j=0;j<M-1;j++){const a=i*M+j,b=a+M;ix.push(a,b,a+1,b,b+1,a+1)}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setIndex(ix);G.computeVertexNormals();const c=new T.Mesh(G,rub);c.castShadow=true;g.add(c);at(g,k.cyl(18,3,k.mat('#0c1218',{roughness:.08,metalness:.4})));const f=ax(g,14);g.rotation.z=Math.PI;part('eyecup',g,{zoom:7})}
 /* outer side: CAM, wheel, EVF */
 zp([[50,162.6],[93,162.6],[93,181.4],[50,181.4]],-169.6,-160);function zp(p,z0,z1){return at(R,plate(p,z1-z0-1.2,m,[],.6),0,0,z0+.6)}
 const F=k.face(R,'right',0,172,-169.75);const eb=(id,t,x)=>{const g=oval('', '#0b4496',{a:3.5,b:6.4});const q=k.text(t,{h:2.8,color:'#fff'});q.rotation.z=Math.PI/2;at(g,q,0,0,1.95);part(id,at(F,g,-x,0),{press:.6})};eb('cam','CAM',88);eb('evfb','EVF',55);part('ejog',at(F,knob(9.2,8,16),-71.8,0),{turn:1});
 /* facet between the top and the camera side: EXP and ZOOM */
 {const a=.93,g=grp(R,73.4,172+Math.sin(a)*42,cz+Math.cos(a)*42);g.rotation.x=-a;at(g,plate(rr(36,16,2.6),1.4,m,[],.4),0,0,-.8);[['exp','EXP',82],['zoom','ZOOM',64.5]].forEach(([id,t,x])=>{const o=oval(t,'#0b4496',{a:6.2,b:3.4,h:2.7});part(id,at(g,o,x-73.4,0,1),{press:.6})})}
 /* camera side: dovetail and locking lever */
 {const g=new T.Group;at(g,k.box(34,40,5,m),0,0,0);for(const y of [-1,1]){const b=k.box(34,3,5,'#26282a');b.rotation.x=y*.5;at(g,b,0,y*13,4)}at(g,k.box(34,20,2,'#26282a'),0,0,3.4);const l=k.box(3,34,5,'#0f1011');l.rotation.z=.35;at(g,l,-8,36,1);at(g,k.box(3.4,8,9,'#0f1011'),-14,51,1);part('dove',at(R,g,72,172,-81.6),{n:[0,0,1],zoom:7})}
 part('evfs',at(k.face(R,'bottom',66,113,-99),lemoG(10,0,{pins:[...ringPins(11,1.57),...ringPins(4,.8,.45),[0,0]],pr:.075,h:6})),{el:-.4});
 {const f=k.face(R,'right',71,131,-157.1),g=new T.Group;g.add(plate(rr(38,16,1),.2,'#0c0d0e',[],.02));at(g,k.text('EVF-1',{h:6.4,color:WH}),0,1,.3);part('elabel',at(f,g),{zoom:5})}
}
return {build(k,id){sdoor=null;id=='evf'?evf(k):camera(k,id)},door:o=>{if(sdoor)sdoor.rotation.y=-o*1.9}}})();
