/* RED ONE: 3D body.
   The guide gives no measures. Everything is measured in RED's own photos: rear, right side and front in the RED ONE Quick Start Guide 955-0105 (p. 1, 3, 4, 8, 9, 10), left side, controls and connectors in the operation guide 955-0001 (p. 6, 17-24, 37). Scale: parts with a standard size in the same photos (CompactFlash slot, HDMI and USB sockets, LEMO shells).
   Scale: S = 0.07 units per mm. X > 0 = left side for the operator (record button), Y = up (lens axis = 0), u = distance behind the front of the lens mount. */
window.ONE_BUILD=V=>(k,model)=>{
const T=k.T,S=.07,PI=Math.PI;
const blk=k.mat('#121314',{roughness:.62,metalness:.15}),bd=k.mat('#0d0e0f',{roughness:.7,metalness:.1}),dk=k.mat('#030303',{roughness:.9}),key=k.mat('#17191a',{roughness:.55}),nik=k.mat('#7d8385',{metalness:.85,roughness:.3}),gold=k.mat('#9c7628',{metalness:.85,roughness:.3}),steel=k.mat('#2a2c2e',{metalness:.7,roughness:.4}),red=k.mat('#8c0704',{roughness:.45}),yel=k.mat('#8a6700',{roughness:.45}),INK='#e6e8e8';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top!=null?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.3)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S);
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.15*S,color:INK,...o});t.scale.x*=o.sx||.86;t.renderOrder=2;return t},flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false,side:T.DoubleSide});
const ink=(g,c=INK)=>{const o=new T.Mesh(g,flat(c));o.userData.ink=1;return o},line=(p,pts,w=.35,z=.08,c=INK)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=ink(new T.PlaneGeometry(l*S,w*S),c);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}},dot=(p,x,y,r=.3,z=.08,c=INK)=>put(p,ink(new T.CircleGeometry(r*S,14),c),x,y,z),rect=(p,x,y,w,h,z=.08,c=INK,lw=.35)=>line(p,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2],[x-w/2,y-h/2]],lw,z,c),tri=(p,x,y,r,a,z=.08,c=INK)=>{const o=ink(new T.CircleGeometry(r*S,3),c);o.rotation.z=a;return put(p,o,x,y,z)};
/* letters drawn as an outline, for the engraved name */
const outline=(s,w,h,lw=5)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const g=c.getContext('2d');g.font=`900 ${c.height*1.02}px "Arial Black","Barlow Semi Condensed",Arial,sans-serif`;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#b9bdbd';const m=g.measureText(s).width;g.setTransform((c.width-20)/m,0,0,1,10,0);g.strokeText(s,0,c.height*.54);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;return o};
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
const glow=d=>d.traverse(o=>{if(o.isMesh){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive.set('#17a02c').convertSRGBToLinear()}});
const rot=(o,a)=>{o.rotation.z=a;return o};
/* solid through rings of points [x,y,z] */
const solid=(rs,m,crease=.86,open)=>{const v=[],n=rs[0].length,t=(a,b,c)=>v.push(a,b,c);for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;t(rs[r][i],rs[r][j],rs[r+1][j]);t(rs[r][i],rs[r+1][j],rs[r+1][i])}
 const cw=T.ShapeUtils.area(rs[0].map(p=>new T.Vector2(p[0],p[1])))<0?1:0;for(const [q,f] of open?[]:[[rs[0],1-cw],[rs.at(-1),cw]])for(const [a,b,c] of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[0],p[1])),[]))f?t(q[a],q[c],q[b]):t(q[a],q[b],q[c]);
 let V=0;const P=v.map(p=>new T.Vector3(...p).multiplyScalar(S));for(let i=0;i<P.length;i+=3)V+=P[i].dot(P[i+1].clone().cross(P[i+2]));if(V<0)for(let i=0;i<P.length;i+=3)[P[i+1],P[i+2]]=[P[i+2],P[i+1]];
 const N=[],M=new Map,K=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();for(let i=0;i<P.length;i+=3){const f=P[i+1].clone().sub(P[i]).cross(P[i+2].clone().sub(P[i]));N.push(f);for(let j=0;j<3;j++){const q=K(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const a=[],b=[];P.forEach((p,i)=>{const u=N[i/3|0].clone().normalize(),s=new T.Vector3;for(const q of M.get(K(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>crease)s.add(q);s.normalize();a.push(p.x,p.y,p.z);b.push(s.x,s.y,s.z)});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('normal',new T.Float32BufferAttribute(b,3));return k.mesh(g,m)};
/* rounded outline from x0 to x1 and y0 to y1 */
const rr=(x0,x1,y0,y1,r,u,n=6)=>{const o=[];[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]].forEach(([x,y,q])=>{for(let i=0;i<=n;i++){const a=(q+i/n)*PI/2;o.push([x+r*Math.cos(a),y+r*Math.sin(a),-u])}});return o};

const cam=G(k.scene,0,29,155),D={};
const BK=u=>F(cam,0,0,-u,[-1,0,0],[0,1,0]),FR=u=>F(cam,0,0,-u,[1,0,0],[0,1,0]),LF=x=>F(cam,x,0,0,[0,0,-1],[0,1,0]),RT=x=>F(cam,x,0,0,[0,0,1],[0,1,0]);/* LF: local x = u. RT: local x = -u */
const pt=(id,o,x)=>k.part(id,o,x);
const hole=(p,x,y,r=3.2,c=nik)=>{const g=G(p,x,y,0);g.add(ring(r+1,r,.35,c));put(g,cyl(r,.12,dk),0,0,0);for(const q of [r*.9,r*.8])put(g,ring(q,q-.12,.16,'#3b3e40'),0,0,.05);return g},scr=(p,x,y,z=0,r=2.2)=>{const g=G(p,x,y,z);g.add(ring(r+.8,r,.16,bd));g.add(cyl(r,.35,steel));put(g,cyl(r*.5,.08,dk,{seg:6}),0,0,.33);return g};
const fit=(p,s,h,x,y,w,o={})=>{const t=txt(s,h,{w:900,...o});if(w)t.scale.x*=w/(t.geometry.parameters.width*t.scale.x/S);if(o.a)t.rotation.z=o.a;put(p,t,x,y,o.z??.1);return t};

/* solid of revolution around the lens axis: [u, radius] */
const turn=(q,m,n=96)=>{const g=k.group(cam,0,0,0),o=k.mesh(new T.LatheGeometry(q.map(([u,r])=>new T.Vector2(r*S,-u*S)),n),m);o.material.side=T.DoubleSide;o.rotation.x=PI/2;g.add(o);return g};
const dome=(r,h,m)=>{const q=[];for(let i=0;i<=10;i++){const a=i/10*PI/2;q.push(new T.Vector2(r*Math.cos(a)*S,h*Math.sin(a)*S))}const o=k.mesh(new T.LatheGeometry(q,40),m);o.rotation.x=PI/2;return k.group(null).add(o)};
const shiny=k.mat('#08090a',{roughness:.22,metalness:.1}),blk2=k.mat('#1a1b1d',{roughness:.66,metalness:.12}),redk=k.mat('#b3120b',{roughness:.28}),green='#19c23a';
const arc=(p,r0,r1,a0,a1,d,m,x,y,z=0)=>{const q=[],n=16;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;q.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=n;i>=0;i--){const a=a0+(a1-a0)*i/n;q.push([r0*Math.cos(a),r0*Math.sin(a)])}return put(p,plate(q,d,m,.3),x,y,z)};
/* cross section behind the front plate, seen from the front: [X,Y] */
const LX=61.6,sec=[[-LX,18],[-58,21.8],[58,21.8],[LX,18],[LX,-69],[49.5,-78.5],[33,-96.5],[33,-107],[-33,-107],[-33,-96.5],[-49.5,-78.5],[-LX,-69]];
const grow=(q,d)=>q.map(([x,y])=>[x-Math.sign(x)*d,y-Math.sign(y+40)*d]);

/* ================= tube ================= */
turn([[13,34],[13,49],[41,49],[41.6,48.4],[42.2,49],[51,49],[53,49.6],[60,51.6],[69,52]],blk2);
turn([[69,52],[283,52],[283.6,50],[284,49.8],[300,49.8],[309.2,47.7],[310.5,46.2]],blk);
for(const u of [108.8,122.6,162.4,177,216.2,230,269.4]){const q=[];q.push([u-.5,52.03],[u,52.35],[u+.5,52.03]);turn(q,bd)}
/* raised ribs on the top of the tube, four groups */
const ribs=G(cam);for(const [a,b,n] of [[70.5,106,9],[126,160,8],[180,214.5,8],[233,267,9]])for(let i=0;i<n;i++){const u=a+(b-a)*(i+.5)/n,t=new T.TorusGeometry(52*S,.95*S,8,40,PI*.42),o=k.mesh(t,blk);o.rotation.z=PI/2-PI*.21;put(ribs,o,0,0,-u)}
pt('ribs',ribs,{n:[0,1,0],at:[0,53*S,-176*S]});
/* four shoulders with a thread. They get smaller towards the middle of the camera */
for(const s of [-1,1])for(const [u0,d] of [[73,1],[266,-1]]){const g=G(cam);for(let i=0;i<8;i++){const e=i<4?0:(i-3)**1.55*1.25,w=7.6-e*.62,top=45.4-e*.75,bot=20+Math.max(0,e-2)*1.4,x=48.2-e*.55,o=[];
  const q=[[x-18,bot],[x,bot],[x,top-8],[x-1.4,top-3.6],[x-4.6,top-.8],[x-8.4,top],[x-14,top-.6],[x-18,top-5]].map(([a,b])=>[a*s,b]);const f=FR(u0+d*(i*4.2+1.9)+1.7);cam.remove(f);f.add(plate(s>0?q.reverse():q,3.4,blk,.5));g.add(f);
  if(i<7){const f2=FR(u0+d*(i*4.2+4)+1);cam.remove(f2);const q2=q.map(([a,b])=>[a-s*.9,b-.8]);f2.add(plate(q2,2,bd,.1));g.add(f2)}}
 const f=d>0?FR(u0):BK(u0);hole(f,(d>0?s:-s)*41.3,38.2,3.2);cam.remove(f);g.add(f);pt('topmount',g,{at:[41*s*S,46*S,-u0*S],n:[0,0,d]})}

/* ================= housing ================= */
{const f=FR(284);f.add(plate(sec,284-66,blk,.6));/* main block */
 const p=FR(66.2);p.add(plate(grow(sec,1.2),.6,bd,.1));const q=FR(65.6);q.add(plate(sec,5.4,blk,.6));/* front plate */
 const r=FR(285.4);r.add(plate(grow(sec,-.05),.01+7,blk,.8))}
/* chin with the badge */
{const f=FR(62),q=[];for(let i=0;i<=24;i++){const a=PI+i/24*PI;q.push([25*Math.cos(a),-67+25*Math.sin(a)])}q.push([25,-40],[-25,-40]);f.add(plate(q,18,blk2,1.2));
 const g=G(f,0,-65.5,18);g.add(cyl(10.2,.5,nik));put(g,ring(7.4,7.1,.55,dk),0,0,0);g.add(put(G(g),dome(5.9,1.6,redk),0,0,.4));
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.translate(256,256);x.fillStyle='#15171a';x.textAlign='center';x.textBaseline='middle';const on=(t,r,a0,st,px)=>{x.font=`900 ${px}px "Barlow Semi Condensed",Arial,sans-serif`;[...t].forEach((ch,i)=>{x.save();x.rotate(a0+(i-(t.length-1)/2)*st);x.translate(0,-r);x.fillText(ch,0,0);x.restore()})};on('RED DIGITAL CINEMA',217,0,.158,52);[...'RED ONE'].forEach((ch,i)=>{x.save();x.rotate(-(i-3)*.17);x.translate(0,217);x.font='900 52px "Barlow Semi Condensed",Arial,sans-serif';x.fillText(ch,0,0);x.restore()});
 const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(20.4*S,20.4*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;put(g,o,0,0,.56);pt('badge',g)}
for(const [x,y] of [[-54,16.6],[54,16.6],[-54,-71],[54,-71],[-26.5,-100],[26.5,-100]])scr(FR(60.2),x,y,0,1.9);
/* rear plate screws */
const kr=6.8,X=x=>(x-526)/kr,Y=y=>(431-y)/kr,RP=BK(285.4);
for(const [x,y] of [[165,318],[895,318],[165,915],[895,915],[357,1112],[703,1112]])scr(RP,X(x),Y(y),0,2.1);

/* ================= lens mount ================= */
{const f=FR(13);f.add(put(G(f),k.tube(27*S,27*S,26.6*S,30*S,dk),0,0,-30));f.add(ring(48,33.8,.6,bd));
 const g=FR(12);g.add(ring(45.4,33.8,12,blk2));/* locking ring */
 for(let i=0;i<4;i++){const a=i*PI/2,o=G(g,0,0,0);o.rotation.z=a;/* wing */
  const w=F(o,0,45,8.4,[1,0,0],[0,.72,.69]);w.add(plate([[-9,-3],[9,-3],[7,2.6],[5.6,9.4],[3.6,11],[-3.6,11],[-5.6,9.4],[-7,2.6]],2.4,blk2,.5));for(const s of [-1,1])put(w,cyl(1.35,.1,'#c9cccc'),s*2.7,7.6,2.4);
  const c=G(g);c.rotation.z=a+PI/4;const pad=F(c,0,44.6,6,[1,0,0],[0,0,-1]);pad.add(rb(22,10,2.2,1,bd,.4));for(const s of [-1,1])scr(pad,s*6.4,0,2.2,1.7)}
 pt('lockring',g,{at:[33*S,33*S,8*S]});
 const m=FR(9);m.add(ring(33.8,27,2.4,nik));for(let i=0;i<8;i++){const a=(i+.5)*PI/4;put(m,cyl(2.1,.25,dk),30.6*Math.cos(a),30.6*Math.sin(a),2.35)}pt('mount',m,{at:[-27*S,-14*S,2.6*S]});
 const c=FR(9);put(c,rb(15,3.6,.4,1,dk,.1),0,30.2,2.3);for(let i=0;i<4;i++)put(c,cyl(.85,.6,gold),-4.8+i*3.2,30.2,2.5);pt('s4i',c,{at:[0,30.2*S,3*S]});
 const s=FR(44);s.add(cyl(27,.4,dk));put(s,rb(33,21,.5,.6,bd,.1),0,0,.4);put(s,box(24.4,13.7,.2,k.mat('#3a2030',{roughness:.12,metalness:.5})),0,0,.9);pt('sensor',s);
 /* focus ring with its two screws */
 const b=G(cam);for(const [u,y] of [[34,17],[34,-17]]){}const q=turn([[43,49.05],[43.4,49.35],[52,49.35],[52.4,49.05]],blk2);b.add(q);for(const a of [-.16,.16]){const h=G(b);h.rotation.z=a;const o=F(h,49.2,0,-47.6,[0,1,0],[0,0,1]);scr(o,0,0,.1,2)}pt('focusring',b,{at:[49.6*S,0,-47.6*S],n:[1,0,0]});
 /* body cap */
 const e=FR(4);e.add(cyl(33.4,3,blk));put(e,rb(33,9.4,9,.8,blk,.4),0,0,3);const l=txt('RED',9,{w:900});l.scale.x*=1.55;l.material.color.set('#3a3d40');put(e,l,0,0,12.1);k.extra('cap',e);pt('cap',e)}

/* ================= left side ================= */
const uL=x=>(x-560)/3.4+155.3,yL=y=>21.8-(y-197)/3.28,L0=LF(LX);
for(const [x,y] of [[322,212],[322,496]])scr(L0,uL(x),yL(y),0,2.2);
pt('recside',put(G(L0,uL(330),yL(356),0),put(k.group(null),dome(5.4,2.6,redk)),0,0,0).parent,{press:1});put(L0,ring(6.9,5.6,.9,shiny),uL(330),yL(356),0);
[[403,'user1','1'],[434,'user2','2']].forEach(([y,id,t])=>{const g=G(L0,uL(330),yL(y),0);g.add(dome(2.9,1.5,shiny));put(L0,ring(4,3,.7,blk2),uL(330),yL(y),0);pt(id,g,{press:.03});fit(L0,t,2.5,uL(330)+7.6,yL(y),0)});
{const x=uL(391),y=yL(471);line(L0,[[x-11,y-1],[x-11,y+1.2],[x-3.4,y+1.2]],.3);line(L0,[[x+11,y-1],[x+11,y+1.2],[x+3.4,y+1.2]],.3);line(L0,[[x-1.7,y-1.4],[x-1.7,y+2.2],[x-.4,y+3.4],[x+1.7,y+3.4],[x+1.7,y-1.4],[x-1.7,y-1.4]],.3);rect(L0,x,y+.1,1.7,1.5,.08,INK,.25);
 const g=F(cam,LX-.2,-69.4,0,[0,0,-1],[-.62,-.78,0]);const s=G(g,x,2,0);s.add(rb(26,3.4,.5,.6,bd,.1));put(s,box(24.6,2.2,.12,dk),0,0,.5);pt('sd',s,{n:[.6,-.2,0]})}
/* module for CompactFlash cards: raised, over the rear part of the side */
{const m=G(cam),a=uL(480),b=284;m.add(solid([[a-9.5,LX+.1],[a-6.5,LX+.7],[a-2.5,LX+6],[a,LX+6.9],[b-8,LX+6.9],[b,LX+6.9]].map(([u,x])=>[[x,18.6,-u],[x-3.4,21.6,-u],[LX-8,21.6,-u],[LX-8,-73,-u],[x-3.4,-73,-u],[x,-70,-u]]),blk));
 const f=F(m,LX+6.9,0,0,[0,0,-1],[0,1,0]);for(const [x,y] of [[603,217],[886,218],[601,502],[881,503]])scr(f,uL(x),yL(y)-.3,0,2.2);
 const cx=uL(702.5),cy=(yL(232)+yL(490))/2,w=(912-493)/3.4,h=(490-232)/3.28;put(f,rb(w,h,.5,2.4,bd,.1),cx,cy,0);const d=G(f,cx,cy,.1);d.add(rb(w-1,h-1,.9,2.2,blk,.3));for(const [x,y] of [[521,247],[811,247],[521,474],[808,475]])scr(d,uL(x)-cx,yL(y)-cy,.9,2.2);const o=outline('RED',70,18,7);o.material.opacity=.28;put(d,o,uL(704)-cx,yL(357)-cy,1.05);pt('cfmod',d);
 /* the rear end of the module, with the slot */
 const r=BK(284.4),px=X(103+20),py=Y(638);r.add(put(G(r),rb((205-60)/kr*.62,(955-285)/kr,3.6,2.2,blk,.6),X(105),Y(620),0));put(r,rb((130-60)/kr,(893-345)/kr,.6,1,bd,.1),X(95)+.6,Y(619),3.5);
 const g=G(r,px,py,3.7);g.add(cyl(6.2,.3,bd));put(g,rb(5.6,44.6,.5,.9,k.mat('#24282b',{metalness:.5,roughness:.4}),.1),0,0,0);put(g,box(4,43,.1,dk),0,0,.5);pt('cfslot',g);const c=G(g,.2,0,-20);c.add(rb(3.3,42.8,21.2,.3,k.mat('#a8140d',{roughness:.5}),.1));put(c,rb(3.35,30,1,.3,'#d9d9d9',.1),0,0,19.6);k.extra('card',c);pt('card',c)}

/* ================= underside: air openings and mounting holes ================= */
for(const s of [-1,1]){const f=F(cam,s*41.2,-87.6,0,[0,0,-s],[s*.676,.737,0]);
 for(const [a,b] of [[348,438],[490,578],[625,715],[768,858]]){const u0=uL(a),u1=uL(b),g=G(f,s*(u0+u1)/2,3.6,0);g.add(rb(u1-u0+3,12,.12,.8,bd,.05));for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=-(u1-u0)/2+1.6+(i+(r%2)*.5)*(u1-u0-2)/8;put(g,cyl(1.32,.1,dk,{seg:6}),x,-4.2+r*2.8,.13)}pt('vents',g,{n:[0,0,1]})}
 const e=s>0?LF(33):RT(-33);for(const x of [393,808])pt('botholes',hole(e,s*uL(x),-101.4,3.2),{n:[0,0,1]})}

/* ================= right side ================= */
const uR=x=>245.3-(x-220)/10.15,yR=y=>-5-(y-93)/10.15,x_=x=>-uR(x),RS=RT(-LX);
for(const [x,y] of [[285,258],[519,257],[754,256],[288,497],[522,497],[755,497]])scr(RS,-(153-(x-560)/2.84),21.8-(y-240)/2.84,0,2.1);
const at=(x,y,z=0)=>G(RS,x_(x),yR(y),z),L=pts=>line(RS,pts.map(([x,y])=>[x_(x),yR(y)]),.28),tl=(t,x,y,w,h=2.3)=>fit(RS,t,h,x_(x),yR(y),w,{w:500});
/* LEMO socket: ring, red dot, n contacts */
const lem=(p,id,r,rin,rows,m=nik)=>{const g=p;g.add(ring(r+1.1,r,.35,bd));g.add(ring(r,rin,1.7,m));g.add(ring(rin,rin*.8,1.1,bd));g.add(cyl(rin*.8,.5,'#7a5a20'));for(const [q,n,a=0] of rows)for(let i=0;i<n;i++){const t=a+i/n*PI*2;put(g,cyl(Math.min(.62,rin*.115),.7,gold,{seg:10}),q*Math.cos(t),q*Math.sin(t),.4)}put(g,cyl(.55,.12,'#d0241a'),-r*.72,r*.72*(p.userData.dn?-1:1),1.65);pt(id,g);return g};
{const g=at(220,93);g.add(ring(3.9,2.2,1,nik));g.add(cyl(2.2,.2,dk));pt('phones',g);const c=at(313,95);arc(c,2.1,2.4,0,PI,.02,INK,0,-.2);for(const s of [-1,1])line(c,[[s*2.2,-1.6],[s*2.2,0]],.5)}
{/* recess with the four video sockets */
 const cx=(x_(120)+x_(505))/2,cy=(yR(185)+yR(640))/2,w=38,h=45,g=G(RS,cx,cy,0);put(g,rb(w,h,.2,.8,dk,.05),0,0,-.05);g.add(frame(w+1,h+1,.3,.6,1.2,bd));const p=G(g,0,-.4,.02);p.add(put(G(p),box(w-1.2,29,.14,blk),0,0,.1));
 [['pgma',232,317,'HD-SDI'],['pgmb',417,317,'HD-SDI'],['pvw',232,508,'PREVIEW'],['genlock',417,508,'GENLOCK']].forEach(([id,x,y,t])=>{const q=at(x,y,.35);q.add(cyl(3.1,1.4,gold,{seg:6}));put(q,ring(2.3,1.5,3.4,gold),0,0,1);put(q,cyl(1.5,1.4,'#6e5015'),0,0,1);put(q,cyl(.4,2.4,gold,{seg:8}),0,0,1);pt(id,q);const l=txt(t,2,{w:500});l.scale.x*=(t[0]=='H'?8.4:10.6)/(l.geometry.parameters.width*l.scale.x/S);put(RS,l,x_(x),yR(y==317?378:455),.45)})}
{const g=at(838,118);g.add(rb(21.4,14.4,.25,1,dk,.05));put(g,rb(15.4,6.2,1,.6,nik,.1),0,0,.1);const d=plate([[-7,2.2],[7,2.2],[7,-.6],[5.4,-2.2],[-5.4,-2.2],[-7,-.6]],.1,dk,.01);put(g,d,0,0,1.1);put(g,box(10.6,.8,.3,'#22262a'),0,.2,1.1);pt('hdmi',g);tl('HDMI',590,120,12.4,2.7);L([[715,52],[612,52],[612,95]]);L([[715,187],[612,187],[612,158]])}
const usbI=(x,y)=>{L([[x-32,y],[x+38,y]]);dot(RS,x_(x-36),yR(y),.85);tri(RS,x_(x+42),yR(y),.8,0);L([[x-14,y],[x+4,y-15],[x+16,y-15]]);L([[x-4,y],[x+8,y+15],[x+18,y+15]]);dot(RS,x_(x+18),yR(y-15),.55);put(RS,ink(new T.PlaneGeometry(1*S,1*S)),x_(x+20),yR(y+15),.08)};
{const g=at(838,317);g.add(rb(17.6,9.8,.25,1,dk,.05));put(g,rb(13.6,6.6,1,.6,nik,.1),0,0,.1);put(g,box(12.4,5.2,.12,dk),0,0,1.05);put(g,box(10.6,1.7,.3,'#33383b'),0,.5,1.1);pt('usbm',g);usbI(657,319);L([[740,265],[652,265],[652,292]]);L([[740,372],[652,372],[652,346]])}
{const g=at(840,517);g.add(rb(12.6,11.6,.9,.5,nik,.1));put(g,plate([[-4.6,-3.9],[4.6,-3.9],[4.6,2.2],[2.8,4.2],[-2.8,4.2],[-4.6,2.2]],.1,dk,.01),0,0,.9);put(g,box(5.4,3,.8,'#30353a'),0,0,.95);pt('usbs',g);usbI(690,519);L([[763,461],[683,461],[683,492]]);L([[763,575],[683,575],[683,548]])}
const mx=(id,x,y,pins)=>{const g=at(x,y);const q=plate([[-7.6,0],[-6.6,-4],[-3.8,-6.7],[0,-7.6],[3.8,-6.7],[6.6,-4],[7.6,0],[5.2,5.4],[5,10.8],[3.8,12],[-3.8,12],[-5,10.8],[-5.2,5.4]],.2,dk,.05);g.add(q);g.add(ring(7,5,1.3,nik));g.add(ring(5,4.4,.9,dk));g.add(cyl(4.4,.7,'#26292c'));put(g,rb(6.4,4.8,1.9,.8,nik,.3),0,7.8,.1);const l=txt('PUSH',1.5,{w:700});l.material.color.set('#3c4144');put(g,l,0,7.8,2.1);for(let i=0;i<pins;i++){const a=(pins==3?-PI/2:-PI/2)+i/(pins==5?4:pins)*PI*2;pins==5&&i==4?put(g,cyl(.55,.12,dk),0,0,.7):put(g,cyl(.6,.12,dk),2.1*Math.cos(a),2.1*Math.sin(a),.7)}pt(id,g)};
mx('aout',1125,187,5);tl('AUDIO OUT',1118,331,12.4);L([[1050,331],[1036,331],[1036,236]]);L([[1187,331],[1201,331],[1201,236]]);
mx('ain1',1375,187,3);mx('ain2',1562,187,3);mx('ain3',1375,453,3);mx('ain4',1562,453,3);
tl('1 — AUDIO — 2',1464,33,19.6,2.4);L([[1360,33],[1290,33],[1290,150]]);L([[1572,33],[1643,33],[1643,150]]);tl('3 — AUDIO — 4',1455,602,19.6,2.4);L([[1350,602],[1285,602],[1285,508]]);L([[1562,602],[1641,602],[1641,508]]);
lem(at(1125,455),'tc',5.2,3.7,[[1.7,4,.4],[0,1]]);tl('TIMECODE',1114,602,11.8);L([[1050,602],[1037,602],[1037,506]]);L([[1178,602],[1191,602],[1191,506]]);
{const R16=[[3,9],[1.7,6],[.05,1]];for(const [id,y,t,w,rows] of [['evf',113,'VIEWFINDER',14.6,R16],['lcdp',320,'MONITOR',10.8,R16],['aux232',527,'AUX 232',9.8,[[2.6,7],[1.1,3]]]]){const g=at(1815,y);g.userData.dn=1;lem(g,id,6.9,4.9,rows);tl(t,1813,y+(id=='evf'?104:id=='lcdp'?108:119),w);const b=y+(id=='evf'?104:id=='lcdp'?108:119),h=w*5.4;L([[1813-h,b],[1732,b],[1732,b-70]]);L([[1813+h,b],[1896,b],[1896,b-70]])}}

/* ================= rear: lower part ================= */
const lr=(x,y)=>G(RP,X(x),Y(y),0);
{const g=lr(290,785);g.add(cyl(9.6,1.2,dk));put(g,dome(7.6,5.4,shiny),0,0,1);pt('power',g,{press:1})}
lem(lr(438,896),'aux1',6.2,4.2,[[1.7,4,PI/4]]);lem(lr(438,1020),'aux2',6.2,4.2,[[1.7,4,PI/4]]);
lem(lr(712,867),'drive',9,6.4,[[4.1,10],[2,5],[0,1]]);lem(lr(612,1014),'dcin',9,6.4,[[3,5,PI/2],[0,1]]);
const Lr=(p,pts)=>line(p,pts.map(([x,y])=>[X(x),Y(y)]),.26),tr=(p,t,x,y,w,h=2.3,o={})=>fit(p,t,h,X(x),Y(y),w,{w:500,...o});
tr(RP,'AUX 12V',349,950,10.4);Lr(RP,[[408,847],[353,847],[353,910]]);Lr(RP,[[353,985],[353,1035],[387,1070],[408,1070]]);tr(RP,'DRIVE',812,822,7.4);tr(RP,'POWER',715,971,9);

/* ================= rear: round control panel ================= */
const P=BK(310.5);{const f=G(P);f.add(cyl(45.7,.2,blk))}
const pr=(x,y,z=.2)=>G(P,X(x),Y(y),z);
const btn=(id,x,y,r,col=shiny,h=.62)=>{put(P,ring(r+.55,r,.5,dk),X(x),Y(y),.15);const g=pr(x,y);g.add(dome(r,r*h,col));pt(id,g,{press:.04})};
[['start',376],['rev',445],['play',520],['fwd',592],['end',661]].forEach(([id,x])=>btn(id,x,230,id=='play'?4.4:3.1));
{const z=.26,T1=(x,y,a)=>tri(P,X(x),Y(y),1.05,a,z);/* symbols */const ot=(x,y,d,s=1.3)=>line(P,[[X(x)-d*s*.7,Y(y)+s],[X(x)+d*s*.8,Y(y)],[X(x)-d*s*.7,Y(y)-s],[X(x)-d*s*.7,Y(y)+s]],.24,z);ot(521,173,1,1.45);ot(415,184,-1,1);ot(427,184,-1,1);ot(614,185,1,1);ot(626,185,1,1);ot(342,227,-1,1);line(P,[[X(332),Y(227)-1],[X(332),Y(227)+1]],.24,z);ot(700,227,1,1);line(P,[[X(710),Y(227)-1],[X(710),Y(227)+1]],.24,z)}
[['mA',317,'A',265,330],['mB',377,'B',265,390],['mC',439,'C',265,453]].forEach(([id,y,t,x,yy])=>{btn(id,298,y,3);tr(P,t,x,yy,1.5,2.2,{z:.26})});
{const w=355/kr,h=194/kr,g=pr(522.5,380,.2);g.add(rb(w,h,.7,1.6,dk,.2));const f=G(g);f.add(put(G(f),rb(w-1.6,h-1.6,.35,1.2,k.mat('#c9d0cc',{roughness:.4}),.1),0,0,.6));const s=k.screen(316/kr*S,155/kr*S,632,(c,W,H,st)=>{ONE_LCD(c,W,H,(st&&st.lcd)||null)});put(g,s,0,0,1);pt('lcd',g);put(P,frame(w+1,h+1,.3,.8,1.8,bd),X(522.5),Y(380),.2)}
{const led=(id,y)=>{put(P,rb(4.8,10.4,.5,1.4,dk,.1),X(740),Y(y),.15);const g=pr(740,y,.3),o=rb(3.7,9.2,.6,1,k.mat('#3a3f45',{roughness:.4}),.15);g.add(o);D[id]=o;pt(id,g)};led('ledrec',335);led('ledok',421);tr(P,'REC',736,276,4.6,2.3,{z:.26});tr(P,'OK',737,476,3.2,2.3,{z:.26})}
const col=(x,y,r)=>{const g=pr(x,y);g.add(k.cyl(r*S,.9*S,blk2,{top:r*.86*S}));put(g,ring(r*.62,r*.5,.3,dk),0,0,.85);return g};
for(const [id,x,y] of [['sensorb',290,565],['video',371,654],['system',669,654]]){col(x,y,5.8);const g=pr(x,y,1.05);g.add(dome(2.7,1.7,shiny));pt(id,g,{press:.03})}
btn('exit',371,574,4.2);btn('undo',669,574,4.2);btn('recrear',751,567,5.9,redk,.5);
tr(P,'SENSOR',289,503,9.6,2.3,{z:.26});tr(P,'EXIT',371,521,5.2,2.3,{z:.26});tr(P,'SELECT',520,506,9,2.3,{z:.26});tr(P,'UNDO',669,522,7.2,2.3,{z:.26});const curved=(t,x,y,r,a0,st)=>[...t].forEach((ch,i)=>{const a=a0-(i-(t.length-1)/2)*st,o=txt(ch,2.2,{w:500});o.rotation.z=a-PI/2;put(P,o,X(x)+r*Math.cos(a),Y(y)+r*Math.sin(a),.26)});curved('VIDEO',371,654,7.3,2.62,.205);curved('SYSTEM',669,654,7.3,.5,.205);
{const g=pr(520,608);g.add(cyl(9.4,.9,blk2));put(g,ring(8.6,7.2,.5,bd),0,0,.85);const j=G(g,0,0,.8);j.add(k.cyl(5.6*S,3.4*S,bd,{top:4.9*S}));put(j,k.cyl(4.3*S,2.2*S,blk2,{top:3.8*S}),0,0,3.2);for(let i=0;i<14;i++){const a=i/14*PI*2;put(j,rot(rb(1.3,.7,2.6,.2,bd,.1),a),5*Math.cos(a),5*Math.sin(a),.8)}put(j,cyl(1.6,.3,dk),0,0,5.3);pt('joy',j,{press:.03});
 for(const s of [0,1])arc(P,11.4,14.8,s*PI-.78,s*PI+.78,2.6,bd,X(520),Y(608),.2)}

/* state of the menu copy */
{const lamp=(o,c)=>{o.traverse(q=>{if(q.isMesh){q.material.color.set(c?'#0a0a0a':'#3a3f45');q.material.emissive.set(c||'#000').convertSRGBToLinear()}})};D.ledrec.traverse(q=>{if(q.isMesh)q.material=q.material.clone()});D.ledok.traverse(q=>{if(q.isMesh)q.material=q.material.clone()});
 const s=k.screen(S,S,8,(c,w,h,st)=>{const z=(st&&st.lcd&&JSON.parse(st.lcd))||{on:1};lamp(D.ledrec,z.on&&z.rec?z.rec==2?'#e0a010':'#e0180c':0);lamp(D.ledok,z.on&&z.ok!==0?green:0)});put(cam,s,0,-20,-150)}
};
