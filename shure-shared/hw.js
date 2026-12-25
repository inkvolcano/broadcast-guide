// Hardware shared by the Shure guides, on top of AJAParts (millimetres). SHParts(k,s) returns those parts plus the ones below.
function SHParts(k,s){
 const P=AJAParts(k,s),T=k.T,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,G=()=>new T.Group,rr=P.rr;
 P.text=(t,o={},q)=>typeof o=='number'?k.text(t,{h:P.u(o),...q}):k.text(t,{...o,h:P.u((o.h||2)*1.18)});
 P.C=c=>new T.Color(c).convertSRGBToLinear();
 // small round light behind the panel. led(name) gives the letter of its colour in the state from the practice panel
 P.LC={b:'#2f9bff',r:'#ff2a2a',g:'#35e05a',a:'#ffa21c',y:'#ffd21c',w:'#ffffff'};
 P.lamp=(r,fn,off='#8d9296')=>{const g=G();g.add(cy(r+.25,.08,HOLE,{seg:20}));const m=P.ink(off).clone(),o=P.flat(cy(r,.16,m,{seg:20}));o.material=m;g.add(o);P.lit.push(L=>m.color.copy(P.C(P.LC[fn(L)]||off)));return g};
 // rubber or plastic button with a print that lights up. on(L) = lit
 P.button=(w,h,t,o={})=>{const g=G();g.add(rb(w+.9,h+.9,.2,(o.r??1)+.3,HOLE));g.add(rb(w,h,o.d||1.6,o.r??1,o.m||P.dk('#1b1c1e',.6),.3));if(t){const x=P.text(t,{h:o.h||2,color:'#ffffff',w:o.w||500});const off=o.off||'#777b7e',on=o.c||'#ffffff';put(g,x,0,0,(o.d||1.6)+.06);P.lit.push(L=>x.material.color.copy(P.C(o.on?.(L)?on:off)))}return g};
 // knob with fine vertical grooves and a turned metal cap
 P.grip=(r,h,o={})=>{const g=G(),m=P.dk('#121315',.5),n=o.n||48;g.add(cy(r+.8,.6,P.dk('#0a0b0c',.6)));put(g,cy(r*.965,h,m,{seg:48}),0,0,.4);const geo=new T.BoxGeometry(P.u(r*.05),P.u(r*.075),P.u(h*.86)),I=new T.InstancedMesh(geo,m,n),M=new T.Matrix4,q=new T.Quaternion,z=new T.Vector3(0,0,1);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;q.setFromAxisAngle(z,a);M.compose(new T.Vector3(P.u(Math.cos(a)*r*.98),P.u(Math.sin(a)*r*.98),P.u(h*.5)),q,new T.Vector3(1,1,1));I.setMatrixAt(i,M)}g.add(I);put(g,cy(r*.9,.5,k.mat(o.cap||'#5b5f63',{metalness:.85,roughness:.34}),{seg:48}),0,0,h+.4);if(o.mark)put(g,bx(.5,r*.45,.1,'#f2f4f4'),0,r*.6,h+.92);return g};
 // 1/4 inch jack with a slotted ring nut
 P.jack=(r,o={})=>{const g=G(),m=o.m||NI;g.add(cy(r+.9,.5,NI2));put(g,rg(r,r*.62,1.7,m),0,0,.4);for(const a of [.75,.75+Math.PI]){const n=bx(r*.4,r*.16,.5,HOLE);n.rotation.z=a;put(g,n,Math.cos(a)*r*.82,Math.sin(a)*r*.82,1.75)}put(g,rg(r*.62,r*.46,1.2,P.dk('#1b1c1e',.5)),0,0,.4);put(g,cy(r*.47,.1,HOLE),0,0,.6);return g};
 // male XLR as on the back of the rack receivers: metal ring, black insert, two screws
 P.xlr3=(sc,o={})=>{const g=G(),R=o.R||11.4,ring=o.dark?P.dk('#141517',.5):k.mat('#a9acad',{metalness:.75,roughness:.42});g.add(rg(R,R*.83,1.5,ring));put(g,rg(R*.96,R*.83,.4,o.dark?ring:NI2),0,0,1.5);g.add(cy(R*.84,.15,HOLE));g.add(cy(R*.8,.5,P.dk('#111214',.6)));for(const p of o.pins||[[0,4.4],[4.2,.2],[0,-4.4]])put(g,cy(1.15,2.6,o.dark?GOLD:k.mat('#d5d7d6',{metalness:.9,roughness:.25}),{top:.9,seg:20}),p[0],p[1],.4);for(const q of sc)put(g,P.screw(2.7,1.5,o.screw),q[0],q[1],0);return g};
 // small toggle switch, up = 1
 P.toggle=(up,h=6.6)=>{const g=G();g.add(rb(3.5,h,.25,1.7,HOLE));const n=cy(1.45,3,k.mat('#d9dbda',{metalness:.7,roughness:.3}),{top:1.15,seg:20});n.rotation.x=up?-.3:.3;put(g,n,0,up?h/2-1.9:-h/2+1.9,.1);return g};
 // mains inlet or outlet in a black block. kind 'in' has a fuse drawer on the right
 P.iec=(kind)=>{const g=G(),B=P.dk('#1a1b1d',.55);
  if(kind=='out'){const o=[[-13.4,8.8],[13.4,8.8],[13.4,-3.4],[7.8,-8.8],[-7.8,-8.8],[-13.4,-3.4]].reverse();g.add(P.holed(rr(36,31,1.4),[o],3.2,B,.5));g.add(pl(o,.3,HOLE));const c=o.map(p=>[p[0]*.86,p[1]*.84]);g.add(pl(c,2.6,P.dk('#121315',.6),.4));for(const [x,y,w,h] of [[-8,1.6,2.6,6.6],[8,1.6,2.6,6.6],[0,-3.2,2.6,6.6]])put(g,bx(w,h,.1,HOLE),x,y,2.66);return g}
  const o=[[-4.6,12.4],[7.6,12.4],[7.6,-12.4],[-4.6,-12.4],[-9.6,-7.8],[-9.6,7.8]].reverse();const f=rr(12.2,25,1,12,0);const sh=(p,dx)=>p.map(q=>[q[0]+dx,q[1]]);g.add(P.holed(rr(36,31,1.4),[sh(o,-6.6),f],3.2,B,.5));g.add(pl(sh(o,-6.6),.3,HOLE));for(const [x,y] of [[-3.6,6.9],[-8.6,0],[-3.6,-6.9]])put(g,bx(5.2,1.7,3,k.mat('#d5d7d6',{metalness:.9,roughness:.3})),x,y,.2);put(g,rb(11.4,24.2,2.6,.9,P.dk('#1f2022',.5),.3),12,0,0);put(g,rb(5,3,.4,.5,HOLE),12,8.6,2.6);return g};
 // mains inlet without fuse drawer, 30 x 33 mm, contacts to the left
 P.iec1=()=>{const g=G(),B=P.dk('#1a1b1d',.55),o=[[-10,7.6],[-5.4,12],[9.4,12],[9.4,-12],[-5.4,-12],[-10,-7.6]];g.add(P.holed(rr(30.6,33,1.2),[o],2.6,B,.4));g.add(pl(o.slice().reverse(),.3,HOLE));for(const [x,y] of [[1.6,6.6],[-3,0],[1.6,-6.6]])put(g,bx(5,1.7,2.6,k.mat('#d5d7d6',{metalness:.9,roughness:.3})),x,y,.2);return g};
 // hexagonal mesh over a dark opening, w x h
 P.mesh=(w,h,o={})=>{const g=G(),p=o.p||4.6;g.add(rb(w,h,.3,o.r||2,P.dk('#24272a',.45)));const geo=new T.CircleGeometry(P.u(p*.42),6),a=[];for(let r=0,y=-h/2+p*.55;y<h/2-p*.4;y+=p*.5,r++)for(let x=-w/2+p*.6+(r%2?p*.87:0);x<w/2-p*.4;x+=p*1.74)a.push([x,y]);const I=new T.InstancedMesh(geo,HOLE,a.length),M=new T.Matrix4;a.forEach((q,i)=>{M.makeTranslation(P.u(q[0]),P.u(q[1]),0);I.setMatrixAt(i,M)});put(g,I,0,0,.36);return g};
 // key sign
 P.keysign=(c,f=1)=>{const g=G(),i=P.ink(c);const r=P.flat(k.mesh(new T.RingGeometry(P.u(.75*f),P.u(1.1*f),28),i));put(g,r,-2*f,0,0);for(const [x,y,w,h] of [[.6,0,3.2,.35],[1.4,-.5,.35,.9],[2.05,-.5,.35,.9]])put(g,P.flat(bx(w*f,h*f,.03,i)),x*f,y*f,0);return g};
 // the network sign next to the sockets
 P.net=(c,f=1)=>{const g=G(),i=P.ink(c);for(const [x,y] of [[0,1.4],[-2.1,-1.6],[2.1,-1.6]]){const q=P.holed(rr(2.3*f,1.8*f,.1,x*f,y*f),[rr(1.7*f,1.2*f,.1,x*f,y*f)],.03,i);P.flat(q);g.add(q)}for(const [x,y,w,h] of [[0,.1,.3,.9],[0,-.3,4.5,.3],[-2.1,-.5,.3,.5],[2.1,-.5,.3,.5]])put(g,P.flat(bx(w*f,h*f,.03,i)),x*f,y*f,0);return g};
 P.phones=(c,f=1)=>{const g=P.sym('phones',c,f*1.5);return g};
 return P}
// Skin over rings: each ring is a list of [x,y,z] in scene units with the same number of points. Smooth between rings; start a new skin where an edge must stay sharp.
function SHLoft(k,rings,mt){const T=k.T,n=rings[0].length,v=[],ix=[];rings.forEach((r,j)=>{for(let i=0;i<n;i++)v.push(...r[i]);if(j)for(let i=0;i<n;i++){const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n,c=j*n+i,d=j*n+(i+1)%n;ix.push(a,b,c,c,b,d)}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o}
// Outline with rounded corners as a distance per angle: half width a, half height b, sharpness n (2 = ellipse).
const SHSuper=(a,b,n,q=120,x0=0,y0=0)=>Array.from({length:q},(_,i)=>{const t=i/q*Math.PI*2,c=Math.cos(t),s=Math.sin(t),r=1/Math.pow(Math.pow(Math.abs(c/a),n)+Math.pow(Math.abs(s/b),n),1/n);return[x0+r*c,y0+r*s]});
