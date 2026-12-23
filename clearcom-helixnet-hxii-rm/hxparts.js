/* Parts that the HelixNet remote station and speaker station share: keys, knobs, headset and microphone sockets, lights. Sizes in mm, 1 unit = 20 mm.
   The same file is in both folders: change it in both. */
window.HX=k=>{
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),NV='#1f2d42',ink='#dfe9f6';
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.42),envMapIntensity:o.metalness>.5?.85:.3,roughness:.6,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#c9c8c2')=>mat(c,{metalness:.85,roughness:.32}),blk=()=>mat('#07080a');
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(p,mt,n=40)=>k.mesh(b.lathe(p,n),mt),txt=(g,t,x,y,h,o={})=>at(g,k.text(t,{h:m(h),color:ink,w:600,...o}),x,y,o.z??.12);
 const ccw=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)<0?p.slice().reverse():p,sm=p=>ccw(p).map(q=>q.map(m));
 const poly=(p,d,mt,bv=0)=>k.plate(sm(p),m(d),mt,m(bv));
 /* lamp: f gives a colour or null; null puts the unlit colour back */
 const lit=(o,f)=>{const ms=[];o.traverse(q=>{if(q.isMesh&&!q.userData.ink)ms.push(q)});k.screens.push(s=>{const c=f(s);for(const q of ms){const u=q.userData;u.c0??=q.material.color.clone();q.material.color.copy(c?lin(c).multiplyScalar(.6):u.c0);q.material.emissive.copy(lin(c||'#000000'));q.material.emissiveIntensity=c?.3:0}})};
 const rr=(w,h,l,r=l)=>{const o=[],q=(cx,cy,R,a)=>{for(let i=0;i<=9;i++){const t=a+i/9*Math.PI/2;o.push([cx+R*Math.cos(t),cy+R*Math.sin(t)])}};q(w/2-r,h/2-r,r,0);q(-w/2+l,h/2-l,l,Math.PI/2);q(-w/2+l,-h/2+l,l,Math.PI);q(w/2-r,-h/2+r,r,Math.PI*1.5);return o};
 const hole=p=>{const h=new T.Path;ccw(p).slice().reverse().forEach((q,i)=>i?h.lineTo(m(q[0]),m(q[1])):h.moveTo(m(q[0]),m(q[1])));h.closePath();return h},shp=(p,hs=[])=>{const s=k.shape(sm(p));hs.forEach(h=>s.holes.push(hole(h)));return s},mv=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),circ=(r,n=40)=>Array.from({length:n},(_,i)=>[r*Math.cos(i/n*6.28318),r*Math.sin(i/n*6.28318)]);
 const RD='#b04a47',RH='#ff5148',YD='#b98a3c',YH='#ffc63a',OFF='#aebac6';
 /* rubber key cap with a lamp behind it. dim and hi: colour when the lamp is low and high; c(s) returns 0 unlit, 1 low, 2 high */
 const cap=(F,id,p,x,y,label,h,dim,hi,c,tx=0,ty=0,part=1)=>{const g=k.group(F,m(x),m(y),0),u=poly(p.map(q=>[q[0]*1.05,q[1]*1.08]),.2,mat('#0b111c'));g.add(u);u.traverse(o=>o.userData.ink=1);const q=poly(p,2,mat(OFF,{roughness:.4}),.6);g.add(q);const t=k.text(label,{h:m(h),color:'#170d0c',w:700});t.position.set(m(tx),m(ty),m(2.1));t.traverse(o=>o.userData.ink=1);g.add(t);lit(q,s=>[null,dim,hi][c(s)]);if(part)k.part(id,g,{press:1,zoom:7});return g};
 /* outline of the Talk key of a right-hand keyset */
 const TK=(()=>{const o=[],c=(x,y,R,a,z,n=14)=>{for(let i=0;i<=n;i++){const t=(a+(z-a)*i/n)*Math.PI/180;o.push([x+R*Math.cos(t),y+R*Math.sin(t)])}};c(-7.4,-2.8,1.5,180,270);c(-1.2,1.8,6.1,-90,-62);c(5.55,2.75,3.1,-62,125);c(-.32,11.13,7.13,-55,-90);c(-7.4,2.5,1.5,90,180);return o})();
 /* knob with n finger grooves: round collar, tapered cap */
 const lobe=(R,n,d)=>{const o=[],w=Math.PI*2/n;for(let i=0;i<120;i++){const t=i/120*Math.PI*2;let e=((t-Math.PI/2)%w+w)%w;if(e>w/2)e-=w;const q=Math.max(0,1-(e/(w*.3))**2);o.push([(R-d*q)*Math.cos(t),(R-d*q)*Math.sin(t)])}return o};
 const knob=(F,id,x,y,R,n,H=16.5)=>{const g=k.group(F,m(x),m(y),0),M=()=>mat('#24324a',{roughness:.62,envMapIntensity:.22});g.add(turn([[R*1.12,0],[R*1.1,.5],[R*.6,.6]],mat('#141d2c'),40));const q=new T.Group;g.add(q);q.add(turn([[0,.6],[R*1.08,.6],[R*1.08,H*.3],[R,H*.36],[0,H*.36]],M(),48));
  const N=10,rg=[];for(let i=0;i<=N;i++){const u=i/N,z=H*(.34+.66*u)-(u==1?0:0),f=u>.9?1-(u-.9)*2.2:1,r=(R*(1-.17*u))*f,p=lobe(r,n,R*.26*Math.min(1,u*2.2));rg.push({z:m(z),p})}
  const v=[],id0=[],L=120;for(const r of rg)for(const [a,c] of r.p)v.push(m(a),m(c),r.z);const top=v.length/3;v.push(0,0,m(H));for(let j=0;j<N;j++)for(let i=0;i<L;i++){const a=j*L+i,c=j*L+(i+1)%L;id0.push(a,c,a+L,c,c+L,a+L)}for(let i=0;i<L;i++)id0.push(N*L+i,N*L+(i+1)%L,top);const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(id0);ge.computeVertexNormals();q.add(k.mesh(ge,M()));k.part(id,g,{turn:1,press:1,zoom:7});return g};
 const headset=(F,x,y)=>{const g=k.group(F,m(x),m(y),0);g.add(turn([[10.3,-14],[10.3,.5],[10.7,1.4],[12,1.1],[12.2,0]],mat(NV),64));g.add(turn([[7.4,-14],[7.4,1],[7.8,1.5],[9.8,1.5],[10.2,1],[10.2,0]],steel(),64));const f=k.cyl(m(7.4),m(.4),mat('#2f7a5c'));f.position.z=-m(9);g.add(f);
  for(const [a,c] of [[0,4.5],[3.3,1.6],[3.3,-1.4],[0,-4.4]]){const q=turn([[.9,0],[.9,6],[.55,6.9],[0,7]],steel('#e2e2dc'),18);q.position.set(m(a),m(c),-m(8.8));g.add(q)}
  const t=poly([[-7.2,3],[-3.6,3],[-3.6,3.3],[-2.9,3.3],[-2.9,-3.3],[-3.6,-3.3],[-3.6,-3],[-7.2,-3]],7.6,blk());t.position.z=-m(8.8);g.add(t);k.part('headset',g,{zoom:7})};
 /* microphone socket, with the black plug that Clear-Com's photos show in it (extra 'cap') */
 const gooseneck=(F,x,y)=>{const g=k.group(F,m(x),m(y),0);g.add(turn([[8.2,-12],[8.2,.4],[8.4,1.6],[8.9,2.2],[9.6,2.2],[10.1,1.6],[10.2,0]],steel('#e4e3de'),64));g.add(turn([[8.2,-1],[6.4,-1],[6.4,-9]],blk(),56));const f=k.cyl(m(6.4),m(.4),mat('#14171a'));f.position.z=-m(4);g.add(f);
  for(const [a,c] of [[-3.4,-.3],[3.3,-.3],[0,-3.5]]){const h=k.cyl(m(.95),m(.1),mat('#000000'));h.position.set(m(a),m(c),-m(3.55));g.add(h);const r=k.ring(m(1.25),m(.95),m(.12),mat('#4c5257'));r.position.set(m(a),m(c),-m(3.55));g.add(r)}
  const t=k.box(m(3.1),m(2.4),m(3),mat('#1d2125'));t.position.set(0,m(5.1),-m(2.4));g.add(t);k.part('gooseneck',g,{zoom:7});
  const c=k.group(F,m(x),m(y),0);c.add(turn([[8,.5],[9.4,2.3],[9.5,4.4],[9.1,5],[8.4,5.2],[0,5.2]],mat('#15181c',{roughness:.85}),56));k.part('micplug',c,{zoom:7});k.extra('cap',c)};
 const led=(g,x,y,f)=>{const q=k.group(g,m(x),m(y),0);q.add(k.ring(m(1.75),m(1.3),m(.2),mat('#121a28')));const c=turn([[1.3,0],[1.3,.4],[.9,.8],[0,.95]],mat('#6f7f33'),20);q.add(c);lit(c,f)};
 /* long light next to a volume knob, five colours */
 const bar=(F,id,x,y,H,key)=>{const g=k.group(F,m(x),m(y),0),e=k.cyl(m(1),m(.4),mat('#1d5a2a'));e.scale.set(1.5,H,1);g.add(e);const u=k.cyl(m(1),m(.1),mat('#121a28'));u.scale.set(1.9,H+.5,1);g.add(u);lit(e,s=>['#2fc23a','#8fbf22','#f0a818','#e85a14','#e02a20'][s[key]??2]);k.part(id,g)};
 const scr=(g,x,y,c='#e3e4e2',r=2,z=0)=>{const q=k.group(g,m(x),m(y),m(z));q.add(turn([[r,0],[r,.5],[r*.72,1.1],[0,1.3]],steel(c),24));for(const a of [.5,.5+Math.PI/2]){const w=k.box(m(r*.85),m(.4),m(.1),mat('#2b3033'));w.rotation.z=a;w.position.z=m(1.3);q.add(w)}return q};
 return {T,S,m,b,NV,ink,lin,mat,steel,blk,at,turn,txt,ccw,sm,poly,lit,rr,hole,shp,mv,circ,RD,RH,YD,YH,cap,TK,knob,headset,gooseneck,led,bar,scr}};
