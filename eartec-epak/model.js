/* Eartec E-Pak HD, E-Pak and UltraPAK. 1 unit = 8 mm.
   Outline and places from Eartec's straight photo of the E-Pak HD; depth, MIC button and jacks from the photos of the top and the side in the manual and on the product page.
   Eartec gives no size: the scale is an estimate from the two plugs of the headset. */
function buildEP(k,id){
 const H=HL(k,1/8),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),S=.1404,ul=id=='ultrapak',hd=id=='epakhd',X=x=>(x-329)*S,Y=y=>(249.5-y)*S;
 const col=ul?'#0b0c0e':'#0d2038',skin=()=>k.mat(col,{roughness:.55}),bk='#050607',key=()=>k.mat(ul?'#5d6163':'#7d8886',{roughness:.5}),glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
 const O=[[619,235],[617,261],[611,286],[602,311],[587,332],[567,350],[536,360],[514,371],[495,382],[477,392],[458,400],[441,408],[424,414],[407,422],[390,429],[374,436],[356,441],[338,446],[320,451],[300,456],[280,458],[260,458],[239,457],[217,454],[196,451],[173,446],[151,436],[129,426],[109,412],[87,398],[67,381],[50,361],[41,337],[38,311],[38,285],[38,260],[38,235],[38,210],[37,185],[38,159],[42,134],[54,111],[73,92],[98,80],[122,69],[145,60],[168,54],[191,51],[213,48],[233,46],[251,44],[268,42],[286,41],[303,40],[320,39.5],[337,39.5],[355,40],[372,41],[390,42.5],[409,45],[429,48],[449,51.5],[470,56],[492,62.5],[516,70],[544,79],[571,90],[596,106],[610,129],[617,156],[620,182],[621,209]].map(([x,y])=>[X(x),Y(y)]).reverse();
 const n=320,C=new T.CatmullRomCurve3(O.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal').getSpacedPoints(n).slice(0,n).map(p=>[p.x,p.y]);
 const ss=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},xP=X(433),yP=Y(103);
 const f=x=>x<17?0:-.17*(x-17)**1.42,b=x=>-26-4.2*(x/41)**2;
 const scoop=(x,y)=>{const u=x-xP,v=y-yP,a=.6,s=u*Math.cos(a)+v*Math.sin(a),t=-u*Math.sin(a)+v*Math.cos(a),d=Math.hypot(Math.max(0,-s),t,Math.max(0,s-9));return -2.7*(1-ss((d-3.6)/3.8))};
 const ring=(d,dz,back)=>[0,H.inset(C,d).map(([x,y])=>[x,y,(back?b(x):f(x)+(d>.8?scoop(x,y):0))+dz])];
 const c0=[2,-1],shr=(q,dz,back)=>{const P=H.inset(C,back?7:7.5);return [0,P.map(([x,y])=>{const a=c0[0]+(x-c0[0])*q,e=c0[1]+(y-c0[1])*q;return [a,e,(back?b(a):f(a)+scoop(a,e))+dz]})]};
 const steps=[...Array.from({length:28},(_,i)=>.985-i*.0145),.52,.42,.3,.2,.1,.01];
 const body=H.loft([...steps.slice().reverse().filter((_,i)=>i%3==0).map(q=>shr(q,0,true)),ring(7,0,true),ring(4,.5,true),ring(1.8,1.6,true),ring(.5,3.6,true),ring(0,6,true),ring(0,-8,false),ring(.3,-5.4,false),ring(1,-3.4,false),ring(2,-1.9,false),ring(3.3,-.9,false),ring(5,-.3,false),ring(7.5,0,false),...steps.map(q=>shr(q,0,false))],skin(),{back:false,front:false})[0];
 const B=H.group(root);B.add(body);k.part('case',B,{zoom:16,n:[.2,.1,1]});
 const at=(x,y,dz=0)=>{const s=(f(x+.3)-f(x-.3))/.6;return H.frame(root,[x,y,f(x)+dz],[1,0,s],[0,1,0])};
 /* print on the face */
 const pw=70,ph=59.5,px=-6,L=H.group(root,px,0,.05);
 L.add(k.screen(m(pw),m(ph),1500,(c,a,h)=>{const q=a/pw,x=v=>(v-px+pw/2)*q,y=v=>(ph/2-v)*q;c.clearRect(0,0,a,h);c.textBaseline='alphabetic';
  const line=(p,w,s)=>{c.strokeStyle=s;c.lineWidth=w*q;c.beginPath();p.forEach(([u,v],i)=>i?c.lineTo(x(u),y(v)):c.moveTo(x(u),y(v)));c.stroke()};
  if(!ul){
   c.strokeStyle='#aeb6bc';c.lineCap='round';for(const [r,w] of [[4.2,.75],[6.4,.8],[8.6,.85]]){c.lineWidth=w*q;c.beginPath();c.arc(x(X(193)),y(Y(118)),r*q,Pi*.8,Pi*1.2);c.stroke()}
   const E=(X0,Y0,h,w,o)=>{const sk=.16,P=(u,v)=>[x(X0+u*w+v*h*sk),y(Y0+v*h)],G=(p,s)=>{c.fillStyle=s;c.beginPath();p.forEach(([u,v],i)=>c[i?'lineTo':'moveTo'](...P(u,v)));c.fill()};
    G([[0,0],[1,0],[1,.2],[.42,.2],[.42,.4],[1,.4],[1,.6],[.42,.6],[.42,.8],[1.08,.8],[1.08,1],[0,1]],o);G([[-.2,.55],[.1,.44],[.1,.6]],o);G([[-.22,.22],[.1,.1],[.1,.26]],o)};
   E(X(152),Y(304),16.2,13,'#ff3a0a');
   c.fillStyle='#fff';const it=(s,X0,Y0,h,sx)=>{c.save();c.translate(x(X0),y(Y0));c.transform(sx,0,-.16,1,0,0);c.font='900 '+h*1.39*q+'px "Arial Black",Arial,Helvetica,sans-serif';c.fillText(s,0,0);c.restore()};
   it('P',X(250),Y(304),16.2,.78);it('AK',X(306),Y(304),12.6,.98);
   if(hd){c.fillStyle='#ff3a0a';c.font='900 '+4.6*q+'px "Arial Black",Arial,sans-serif';c.fillText('HD',x(X(469)),y(Y(334)))}
   const t='Full Duplex Communicator',P=[[88,275],[93,300],[106,325],[124,344],[148,361],[178,372],[219,381]].map(([u,v])=>new T.Vector3(X(u),Y(v),0)),K=new T.CatmullRomCurve3(P);c.fillStyle='#b9c0c5';c.font='700 '+1.75*q+'px Arial,sans-serif';c.textAlign='center';
   const W=c.measureText(t).width;let s=0;for(const ch of t){const w=c.measureText(ch).width,u=(s+w/2)/W,p=K.getPointAt(u),d=K.getTangentAt(u);c.save();c.translate(x(p.x),y(p.y));c.rotate(-Math.atan2(d.y,d.x));c.fillText(ch,0,0);c.restore();s+=w}c.textAlign='left';
   line([[X(153),Y(389)],[X(407),Y(389)],[X(407),Y(404)],[X(394),Y(404)],[X(394),Y(418)]],.28,'#040a13');line([[X(153),Y(389)],[X(153),Y(403)],[X(168),Y(406)],[X(168),Y(437)]],.28,'#040a13');
  }else{
   c.fillStyle='#fff';c.font='900 '+6.4*q+'px "Arial Black",Arial,sans-serif';c.save();c.translate(x(-36),y(4.6));c.scale(.92,1);c.fillText('Ultra',0,0);c.restore();c.fillStyle='#e5ab1e';c.font='italic 900 '+6.4*q+'px Arial,Helvetica,sans-serif';c.fillText('PAK',x(-27.6),y(-1.9));
   line([[-39.6,15.4],[5.7,15.4],[5.7,-11],[-39.6,-12]],.35,'#000');line([[-8,3.2],[-10.6,.5],[-8,-2.4],[-8,3.2]],.3,'#2b2e31');for(let i=0;i<4;i++)line([[-5.6+i*2,4.6],[-5.6+i*2,-3.6]],.7,'#2b2e31')}
 }));
 L.traverse(o=>{if(!o.isMesh)return;const g=new T.PlaneGeometry(m(pw),m(ph),70,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,m(f(p.getX(i)/m(1)+px)+.02));g.computeVertexNormals();o.geometry=g;o.material.transparent=true;o.material.depthWrite=false;o.castShadow=false;o.receiveShadow=false});
 k.part('label',L,{zoom:12,n:[0,0,1]});
 const led=(x,y,part,c,ex,r)=>{const g=at(x,y);g.add(H.ring(r+.8,r,.18,skin()));g.add(H.cyl(r,.2,k.mat('#8f989c',{roughness:.3})));const l=H.group(g,0,0,.02);l.add(H.lathe([[0,.75],[r*.6,.6],[r,.15]].reverse(),glow(c),24));k.extra(ex,l);k.part(part,g,{zoom:4.4,n:[0,0,1]})};
 if(!ul){led(X(196),Y(118),'prog','#5aa8ff','blue',1.45);led(X(375),Y(118),'pled','#6fe02a','green',1.15)}else led(3.5,18.6,'pled','#3f8cff','blue',.8);
 {const g=H.group(root,xP,yP,scoop(xP,yP)+.02);g.add(H.cyl(2.95,1.7,key()));H.put(g,H.box(.45,2.6,.12,.2,'#3b4244',.02),0,.9,1.68);k.part('power',g,{zoom:5,n:[0,0,1]})}
 [[558,186,'volup',1],[563,262.5,'voldn',-1]].forEach(([u,v,p,s])=>{const g=at(X(u),Y(v),.05);g.add(H.box(7.3,8.2,.35,.7,bk,.1));H.put(g,H.box(6.4,7.3,1.7,.7,key(),.45),0,0,.1);H.put(g,H.plate(H.ccw([[-1.1,-1.7*s],[1.1,-1.7*s],[0,1.7*s]]),.08,ul?'#dfe3e4':'#d6dedc',0),0,0,1.8);k.part(p,g,{zoom:5,n:[0,0,1]})});
 /* mute button on the top edge */
 {const a=-17*Pi/180,g=H.frame(root,[X(498),Y(64.5)+.35,-15.6],[-Math.cos(a),-Math.sin(a),0],[0,0,1]);g.add(H.box(10,10,.5,1.8,skin(),.15));const mk=(mt)=>{const q=new T.Group;q.add(H.box(8.6,8.6,1.4,1.3,mt,.35));H.put(q,H.text('MIC',2.5,ul?'#e8ebec':'#1b1d20',{w:500}),0,0,1.42);return q};
  const o=mk(k.mat(ul?'#1b1d1f':'#a9b1b1',{roughness:.45}));H.put(g,o,0,0,.15);if(!ul){const l=mk(glow('#ff2f55'));H.put(g,l,0,0,.19);k.extra('mute',l)}k.part('mic',g,{zoom:5,n:[0,0,1]})}
 /* headset jacks on the far side */
 {const g=H.frame(root,[X(38)-.02,.6,-17.6],[0,0,1],[0,1,0]);g.rotation.y=-Pi/2;g.add(H.box(8.4,20,.25,.6,skin(),.05));g.add(H.box(7.6,19.2,.3,.4,k.mat(ul?'#08090a':'#0a1a2e',{roughness:.7}),.02));for(const [y,r] of [[5.6,1.75],[-5.6,1.25]]){const j=H.group(g,0,y,.3);j.add(H.ring(r+1,r,.7,k.mat('#9aa0a2',{metalness:.8,roughness:.3})));j.add(H.cyl(r,.1,'#000000'))}k.part('jack',g,{zoom:6,n:[0,0,1]})}
 /* clip */
 {const g=H.frame(root,[-1,0,-26.1],[-1,0,0],[0,1,0]);const bl=k.mat('#101214',{roughness:.6}),cl=k.mat(ul?'#1a1c1e':'#5d656a',{roughness:.55});g.add(H.box(19.5,14,5,1,bl,.4));g.children[0].position.y=m(12);H.put(g,H.box(4,8,2,.4,bl,.2),0,12,4.6);
  const pr=[[21,5.2],[14,7.4],[4,8.2],[-6,6.4],[-15,3.2],[-20,1.8],[-23.5,2.6],[-25,4]],V=[];pr.forEach(([y,z])=>V.push([z,y]));const up=V.map(([z,y])=>[z+1.9,y]).reverse(),sh=H.plate(H.ccw([...V,...up]),19.5,cl,.3);const q=new T.Group;q.add(sh);q.rotation.y=-Pi/2;q.position.x=m(9.75);g.add(q);k.part('clip',g,{zoom:9,n:[0,0,1]})}
 /* battery */
 const batt=(w,h)=>{const g=new T.Group;g.add(H.box(w,h,6.4,1,k.mat('#101316',{roughness:.45}),.3));const A=H.group(g,0,0,6.42);const s=H.plate([[-1.4,-10],[1.4,-10],[1.4,4],[4.4,4],[0,11.5],[-4.4,4],[-1.4,4]],.06,'#eef1f1',0);A.add(s);return g};
 if(!ul){
  {const g=H.group(root,X(280),Y(456.5),-9.5);const t=H.box(12,1.6,8,.6,skin(),.3);g.add(t);k.part('door',g,{zoom:7,n:[0,-1,.35]});k.extra('batt',g,true)}
  {const g=H.group(root,X(280),0,0);const h=H.group(g,0,Y(452),-13);h.add(k.box(m(35),m(3.2),m(9.5),'#000000'));const e=batt(34.5,38);H.put(g,e,0,Y(452)-14,-16.5);k.part('battery',e,{zoom:9,n:[0,0,1]});const d=H.group(g,3,Y(452)-1,-20);const q=H.box(36,24,1.6,1.5,k.mat('#0a0b0d',{roughness:.6}),.3);H.put(d,q,0,-11,0);H.put(d,H.box(38,3,4.5,.8,k.mat('#0a0b0d',{roughness:.6}),.3),0,-22,-.5);k.part('door',d,{zoom:9,n:[0,-.2,1]});k.extra('batt',g)}
 }else{
  {const g=H.group(root,-17.2,2,.06);const h=H.plate(H.ccw([[-22.2,13.2],[22.6,13.2],[22.6,-12.6],[-22.2,-13.4]]),.05,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0);h.castShadow=false;g.add(h);k.part('door',g,{zoom:9,n:[0,0,1]})}
 }
 return root}
