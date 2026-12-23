/* Riedel Bolero beltpack. Millimeters, S = 1/40 unit, the whole model drawn 2.5 times that size.
   Shape: figure 204 of manual 3.1 (p. 160), front and right side, 12 px per mm: X, Y and Z below turn its pixels into mm. Bottom, rear and clip: figures 160, 165, 194 to 203.
   Colours and lettering: Riedel's product photos (RID_1430020_…_01 and _02, RID_9303046_…_01).
   y = 0 is the middle of the height, z = 0 the middle of the 40 mm deep body, front = +z. */
window.BOLERO=(k,kind)=>{
 const R=RIEDEL(k),{T,S,b,put,blk,rb,cyl,ring,text,glow,ext,rrs,poly,holeR,steel,gold,flat,lathe}=R,two=T.DoubleSide,dark24=kind=='24';
 const M=(c,o={})=>{const m=k.mat(c,{roughness:.62,metalness:.05,envMapIntensity:.45,...o});m.side=two;return m};
 const shell=dark24?M('#121318'):M('#31343f'),rub=M('#0e0f10',{roughness:.8}),bat=M('#121315'),bez=M('#0e0f11',{roughness:.4}),key=M('#17181a',{roughness:.7}),red=M('#a81410',{roughness:.5}),ink='#e6e9ec',lens=(m=>{m.transparent=true;m.opacity=.6;return m})(glow('#9aa0a3','#26292a'));
 const root=new T.Group;root.scale.setScalar(2.5);k.scene.add(root);
 const X=p=>(p-637)/12,Y=p=>(1725-p)/12-66,Z=p=>(433-p)/12,f=k.face(root,'left',0,0,0);
 /* skin over rings. ring: [yFront,yBack,zFront,zBack,halfWidth,rFront,rBack], all in px of the drawing. twice the same ring = a sharp edge */
 const pts=q=>{const [yf,yb,zf,zb,w,rf,rk]=q,o=[],n=9,c=(cx,cz,r,a0)=>{for(let i=0;i<=n;i++){const a=a0+i/n*Math.PI/2;o.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}},F=Z(zf),B=Z(zb),W=w/12,a=rf/12,e=rk/12;c(W-a,F-a,a,0);c(-W+a,F-a,a,Math.PI/2);c(-W+e,B+e,e,Math.PI);c(W-e,B+e,e,Math.PI*1.5);return o.map(([x,z])=>{const u=(F-z)/(F-B||1);return[x*S,(Y(yf)+(Y(yb)-Y(yf))*u)*S,z*S]})};
 const loft=(rs,m,caps=1)=>{const v=[],ix=[],P=rs.map(pts),n=P[0].length;P.forEach(r=>r.forEach(q=>v.push(...q)));for(let i=0;i<P.length-1;i++){if(rs[i]===rs[i+1])continue;for(let j=0;j<n;j++){const a=i*n+j,c=i*n+(j+1)%n;ix.push(a,a+n,c,c,a+n,c+n)}}
  if(caps)for(const e of [0,P.length-1]){const o=v.length/3,r=P[e],m2=r.reduce((s,q)=>s.map((t,i)=>t+q[i]/n),[0,0,0]);r.forEach(q=>v.push(...q));v.push(...m2);for(let j=0;j<n;j++)e?ix.push(o+j,o+n,o+(j+1)%n):ix.push(o+j,o+(j+1)%n,o+n)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
 const sh=(...r)=>r.flatMap(q=>[q,q]); /* sharp edge */

 /* ---------- body ---------- */
 const body=new T.Group;f.add(body);
 body.add(loft([[1712,1722,206,513,372,60,6],[1698,1712,192,513,388,60,6],[1600,1600,188,513,427,62,6],[1500,1500,184,513,428,62,6],[770,770,184,513,427,62,6],[700,700,183,513,427,62,6],[684,672,182,524,427,62,14],[664,640,181,556,428,62,30],[640,616,180,610,428,62,30],[626,606,179,664,430,62,40],[619,602,178,668,432,62,40]],shell));
 body.add(loft([[620,602,418,668,432,10,40],[540,540,421,669,448,10,40],[430,430,425,670,470,10,40]],shell));
 body.add(loft([[620,620,178,430,192,16,4],[560,560,165,430,178,16,4],[510,510,150,430,160,16,4],[470,470,130,430,146,16,4],[430,430,108,430,134,16,4]],shell));
 const lip1=[452,430,120,668,440,150,80],lip2=[430,400,104,671,482,170,90],face=[332,146,106,654,508,190,120];
 body.add(loft([...sh(lip1),lip2,[404,330,86,672,512,200,110],[386,250,81,672,523,205,120],[362,176,82,671,526,205,125],[342,152,92,664,520,200,122],...sh(face)],shell));
 /* the recess around the encoders is black (photos) */
 {const v=M('#070809',{roughness:.9});put(f,k.box(70*S,14.6*S,.6*S,v),[0,Y(530)],Z(416));f.add(loft([[618.5,610,184,420,426,56,6],[614,606,184,420,426,56,6]],v))}
 k.part('body',body,{zoom:14});
 put(f,ext(poly([[-29,-15],[29,-15],[27,20],[-27,20]]),.5,bat,.3),[0,Y(400)],0).position.z=Z(676)*S;

 /* ---------- grip pads: they follow the outline of the body, 0.8 mm proud ---------- */
 {const W=427/12,r=62/12,F=Z(184),B=Z(515),U=[],up=(l,q)=>U.push([...l,q]),top=x=>{const L=[[21,925],[22.4,888],[25,862],[34,800],[35.6,775]];for(let i=1;i<L.length;i++)if(x<=L[i][0])return L[i-1][1]+(L[i][1]-L[i-1][1])*(x-L[i-1][0])/(L[i][0]-L[i-1][0]);return 775},bot=x=>{const L=[[21,1425],[22.4,1452],[25,1470],[34,1528],[35.6,1545]];for(let i=1;i<L.length;i++)if(x<=L[i][0])return L[i-1][1]+(L[i][1]-L[i-1][1])*(x-L[i-1][0])/(L[i][0]-L[i-1][0]);return 1545};
  for(const x of [21,21.7,22.4,23.5,25,27.5,W-r])up([x,F,0,1],0);for(let i=1;i<=8;i++){const a=Math.PI/2*(1-i/8);up([W-r+Math.cos(a)*r,F-r+Math.sin(a)*r,Math.cos(a),Math.sin(a)],0)}for(const t of [.15,.35,.6,.8,1])up([W,F-r+(B-F+r)*t,1,0],t);
  for(const d of [-1,1]){const v=[],ix=[],n=U.length,rows=[0,0,.03,.97,1,1];rows.forEach((q,j)=>U.forEach(([x,z,nx,nz,t],i)=>{const h=(j==0||j==5)?-.2:(i==0||i==n-1)?.1:.85,a=t?775-55*t:top(x),c=t?1545:bot(x),y=Y(a+(c-a)*q);v.push(d*(x+nx*h)*S,y*S,(z+nz*h)*S)}));for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
   const q=new T.Group;q.add(k.mesh(g,rub));for(let i=0;i<7;i++){const m=k.box(.7*S,1.5*S,19.4*S,rub);m.position.set(d*(W+.95)*S,Y(840+i*98.8)*S,(Z(283)+Z(513))/2*S);m.rotation.x=.215;q.add(m)}f.add(q);k.part('grip',q,{zoom:12})}}

 /* ---------- front: speaker, reply, contact point, microphones ---------- */
 const FZ=Z(184),slot=(w,h,a=0)=>{const g=new T.Group;g.add(flat(k.rbox(w*S,h*S,.1*S,w/2*S,blk,0)));g.add(flat(k.frame((w+.7)*S,(h+.7)*S,(w+.7)/2*S,.35*S,.12*S,shell)));g.rotation.z=a;return g};
 {const g=new T.Group;for(const [x,a,c] of [[607,640,782],[637,602,866],[667,602,782]])put(g,slot(1.2,(c-a)/12-.6),[X(x),Y((a+c)/2)],0);k.part('spk',put(f,g,[0,0],FZ+.6),{zoom:6})}
 {const g=new T.Group;g.add(ring(8.3,7.2,.5,shell));g.add(flat(cyl(7.3,.1,blk)));g.add(cyl(6.8,1.3,red,{seg:48}));for(const [x,y] of [[622,973],[622,1003],[652,1003],[622,1033]])put(g,cyl(.7,.35,red),[X(x),(1003-y)/12],1.3);k.part('reply',put(f,g,[0,Y(1003)],FZ),{zoom:5,press:1});text(f,dark24?'7 / REPLY':'REPLY',[0,Y(1138)],2.3,{c:ink,z:FZ+.12,w:700})}
 {const g=new T.Group;g.add(flat(ring(1.5,1,.25,shell)));for(const r of [2.7,3.8,4.9,5.9])for(const a of [Math.PI/2,-Math.PI/2]){const q=k.mesh(new T.RingGeometry((r-.5)*S,r*S,18,1,a,Math.PI/2),dark24?M('#34363e'):M('#454957'));put(g,flat(q),[0,0],.12)}const hit=new T.Mesh(new T.CircleGeometry(7*S,20),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.userData.ink=1;put(g,hit,[0,0],.2);k.part('nfc',put(f,g,[0,Y(1333)],FZ+.05),{zoom:5});if(dark24)text(f,'2.4',[0,Y(1480)],5,{c:ink,z:FZ+.12,w:700})}
 {const g=new T.Group;put(g,slot(1,4.4),[X(421),Y(1358)],0);put(g,slot(1,3.8,-Math.PI/4),[X(338),Y(1603)],0);const ln=(a,c)=>{const [x,y]=a,[u,w]=c,l=Math.hypot(u-x,w-y);const o=flat(k.box(l/12*S,.35*S,.06*S,blk));o.rotation.z=Math.atan2(-(w-y),u-x);put(g,o,[X((x+u)/2),Y((y+w)/2)],0)};ln([421,1390],[421,1500]);ln([421,1500],[410,1530]);ln([410,1530],[362,1578]);k.part('mic',put(f,g,[0,0],FZ+.05),{zoom:6})}
 put(f,ext(poly([[330,1712],[430,1602],[468,1585],[806,1585],[844,1602],[944,1712]].map(([x,y])=>[X(x),Y(y)]).reverse()),1.4,bez,.3),[0,0],Z(188)-.7);

 /* ---------- menu key and rotary encoders ---------- */
 {const g=new T.Group,q=poly([[-6.7,4.3],[6.7,4.3],[8.8,-4.2],[-8.8,-4.2]].reverse()),o=poly([[-7.4,5],[7.4,5],[9.7,-4.9],[-9.7,-4.9]].reverse());g.add(ext(o,.5,blk,.2));put(g,ext(q,1.2,key,.35),[0,0],.5);for(const [x,y] of [[-1.25,2.4],[1.25,2.4],[-1.25,-2]])put(g,cyl(.55,.3,key),[x,y],1.7);g.rotation.x=.47;k.part('menu',put(f,g,[0,Y(486)],Z(142)-.4),{zoom:5,press:1,el:.1});const t=k.text('MENU',{h:2.3*S,color:ink,w:700});t.rotation.x=.16;put(f,t,[0,Y(566)],Z(166)+.2)}
 for(const d of [-1,1]){const g=new T.Group,kn=M('#1b1c1e',{roughness:.75}),o=lathe([[0,0],[7.4,0],[8.2,1],[11.6,11.6],[12.1,12.4],[11.4,13],[0,13]].map(q=>q),kn,56);o.rotation.x=-Math.PI/2;g.add(o);
  for(let i=0;i<20;i++){const a=i/20*Math.PI*2,m=k.box(1.7*S,10.6*S,1.3*S,kn);m.position.set(Math.sin(a)*10.1*S,6.6*S,Math.cos(a)*10.1*S);m.rotation.set(0,a,0,'YXZ');m.rotateX(.31);const q=new T.Group;q.add(m);g.add(q)}
  const w=new T.Group;w.position.set(d*25*S,Y(603)*S,Z(282)*S);w.add(g);f.add(w);k.part(d>0?'enc1':'enc2',w,{zoom:6,az:d*.5})}

 /* ---------- top: display, keys, lights. Local x runs from key 1 to key 2, local y towards the front, as the wearer reads it ---------- */
 const th=Math.atan2(187,548),up=new T.Group,C=Math.cos(th),Q=Math.sin(th);up.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,-Q,C),new T.Vector3(0,C,Q)));up.position.set(0,Y(239)*S,Z(380)*S);f.add(up);
 {const s=new T.Shape,P=(x,y)=>[x*S,y*S],w=39.6,a=20.8,c=20,rf=16,rk=9;s.moveTo(...P(-w+rk,-c));s.lineTo(...P(w-rk,-c));s.absarc(...P(w-rk,-c+rk),rk*S,-Math.PI/2,0);s.lineTo(...P(w,a-rf));s.absarc(...P(w-rf,a-rf),rf*S,0,Math.PI/2);s.lineTo(...P(-w+rf,a));s.absarc(...P(-w+rf,a-rf),rf*S,Math.PI/2,Math.PI);s.lineTo(...P(-w,-c+rk));s.absarc(...P(-w+rk,-c+rk),rk*S,Math.PI,Math.PI*1.5);put(up,ext(s,.7,bez,.25),[0,0],0);
  const g=new T.Group;g.add(k.frame(55*S,33.6*S,1.4*S,1*S,.5*S,M('#45484c',{metalness:.3})));put(g,k.screen(52*S,31.2*S,800,BLS.draw),[0,0],.2);k.part('disp',put(up,g,[0,-1.5],.75),{zoom:7,el:1.0});
  text(up,'BOLERO',[21.5,17.6],1.9,{c:ink,z:.85,w:700});
  const led=(m0,at,fn)=>{k.screens.push(s=>{const c=fn(s);m0.opacity=c?1:.6;m0.color.set(c?c[0]:'#9aa0a3').convertSRGBToLinear();m0.emissive.set(c?c[1]:'#26292a').convertSRGBToLinear()})};
  {const m=lens.clone(),q=rb(5.2,2.1,.5,.3,m,.1);q.userData.ink=1;q.traverse(o=>o.userData.ink=1);k.part('stled',put(up,q,[0,17.6],.7),{zoom:3,el:1.0});led(m,0,s=>s.v==null||s.v?['#3fd23a','#1fa51c']:0)}
  for(const d of [-1,1]){const cap=(n,y,h,fr)=>{const s2=new T.Shape,w=9.2,r1=1.6,r2=fr?6.4:4,x0=-w/2,x1=w/2,y0=-h/2,y1=h/2;const o=(x,y)=>[(d>0?x:-x)*S,(fr?y:-y)*S];
     s2.moveTo(...o(x0+r1,y0));s2.lineTo(...o(x1-r1,y0));s2.quadraticCurveTo(...o(x1,y0),...o(x1,y0+r1));s2.lineTo(...o(x1,y1-r2));s2.quadraticCurveTo(...o(x1,y1),...o(x1-r2,y1));s2.lineTo(...o(x0+r1,y1));s2.quadraticCurveTo(...o(x0,y1),...o(x0,y1-r1));s2.lineTo(...o(x0,y0+r1));s2.quadraticCurveTo(...o(x0,y0),...o(x0+r1,y0));
     const g=new T.Group;g.add(ext(s2,2.6,key,.7));text(g,String(n),[0,fr?-1.2:-1.8],4.4,{c:ink,z:3.05,w:600});const dots={1:[[-1.6,4]],2:[[-1.6,4.6],[-1.6,2.8]],3:[[-1,4.2],[1,4.2]],4:[[-1,4.6],[1,4.6],[1,2.8]]}[n];for(const [x,y] of dots)put(g,cyl(.5,.35,key),[x,y-(fr?0:.6)],2.75);k.part('k14',put(up,g,[d*33,y],.5),{zoom:7,el:1,press:1})};
    cap(d<0?1:2,9,12.4,1);cap(d<0?3:4,-10.8,11.6,0);
    const m=lens.clone(),g=new T.Group,q=rb(16.4,2.7,3.2,1.2,m,.6),e=rb(3.2,2.7,7,1.2,m,.6);put(g,q,[d*35.9,0],.6);put(g,e,[d*43,0],-3.4);g.traverse(o=>o.userData.ink=1);k.part('callled',put(up,g,[0,-1.7],0),{zoom:5,el:.9});led(m,0,s=>s.call===d?['#2fe02a','#1fb51a']:0)}}

 /* ---------- sides: keys 5 and 6, loops for a lanyard ---------- */
 for(const d of [-1,1]){const g=k.face(f,d>0?'rear':'front',d*39.9*S,Y(474)*S,Z(533)*S),o=new T.Group,q=k.shape([[-4.7,-9.4],[4.2,-9.4],[4.8,-8.6],[4.6,-1],[3.4,5.2],[1.4,8.6],[-.8,9.6],[-3.6,9.6],[-4.8,8.2],[-4.8,-8.6]].map(([x,y])=>[(d>0?x:-x)*S,y*S])[d>0?'slice':'reverse']());o.add(ext(q,1.6,key,.4));text(o,d>0?'5':'6',[0,-3.6],5.6,{c:dark24?'#5a5d66':'#b9bdc4',z:1.75,w:500});for(const [x,y] of d>0?[[-2,5],[.5,2.4]]:[[-1.2,5],[1.2,5],[-1.2,2.5]])put(o,cyl(.55,.3,key),[x,y],1.65);o.rotation.x=.3;put(g,o,[0,0],-.9);k.part('k56',o,{zoom:5,press:0});
  const l=new T.Group,s=rrs(8.4,8.6,3.6);holeR(s,d*1.4,0,3.4,3.6,1.5);put(l,ext(s,6,rub,.8),[0,0],-3);k.part('lany',put(f,l,[d*43,Y(275)],Z(507)),{zoom:5,az:d*.4})}

 /* ---------- battery, contacts, belt clip ---------- */
 const back=k.face(root,'right',0,0,Z(672)*S),B=new T.Group;f.add(B);
 {const g=new T.Group;g.add(loft([[1722,1714,516,662,380,6,50],[1708,1700,516,670,396,6,60],[1600,1600,516,672,428,6,64],[745,745,516,672,428,6,64],[700,700,517,672,427,8,64],[668,668,536,672,426,20,60],[640,640,566,672,424,30,50],[622,622,610,671,420,30,30],[612,612,640,668,414,12,12]],bat));
  for(const d of [-1,1]){const m=k.box(.5*S,22*S,2.2*S,rub);m.position.set(d*35.75*S,Y(1555)*S,Z(581)*S);g.add(m)}B.add(g);k.part('batt',g,{zoom:12,az:Math.PI-.4,at:[20*S,-20*S,Z(672)*S]});
  const c=new T.Group;for(let i=0;i<5;i++){put(c,flat(k.box(2.2*S,7*S,.1*S,blk)),[(i-2)*4,0],.05);put(c,rb(1.7,6.4,.4,.5,gold,.1),[(i-2)*4,0],.1)}back.add(put(new T.Group,c,[0,-57],0));k.part('cont',c,{zoom:4});k.extra('bat',c)}
 {const g=new T.Group,H=94.4,s=k.shape([[-28,-6],[-28,-1.4],[-26.4,0],[26.4,0],[28,-1.4],[28,-13],[26,-18],[19.6,-26],[18,-31],[18,-91],[14.5,-94.4],[-14.5,-94.4],[-18,-91],[-18,-31],[-19.6,-26],[-26,-18],[-28,-13]].reverse().map(([x,y])=>[x*S,y*S])),hole=(r,n)=>{const p=new T.Path,a=.42;p.absarc(0,0,r*S,Math.PI/2+a,Math.PI/2-a+Math.PI*2,false);const hx=Math.sin(a)*r;p.lineTo(hx*S,(r+4+n)*S);p.absarc(0,(r+4+n)*S,hx*S,0,Math.PI,false);p.closePath();return p};
  const y0=Y(272),cy=-2;const h=hole(12.6,0);h.curves.forEach(c=>{});const shp=s,pp=hole(12.6,0).getPoints(20).map(q=>new T.Vector2(q.x,q.y+(cy-y0)*S));shp.holes.push(new T.Path(pp));
  put(g,ext(shp,5,bat,.7),[0,y0],Z(672)-Z(730));const rim=new T.Shape(hole(13.7,0).getPoints(24)),in2=new T.Path(hole(12.6,0).getPoints(24));rim.holes.push(in2);const rm=k.mesh(new T.ExtrudeGeometry(rim,{depth:.5*S,bevelEnabled:false}),steel);put(g,rm,[0,cy],Z(672)-Z(730)+5.4);k.part('hole',rm,{zoom:6});
  for(const [x,y] of [[-22,370],[22,370],[-12.6,1325],[12.6,1325]]){const q=new T.SphereGeometry(2.5*S,20,10,0,7,0,1.5);q.rotateX(Math.PI/2);q.scale(1,1,.55);put(g,k.mesh(q,steel),[x,Y(y)],Z(672)-Z(730)+5.6)}
  put(g,rb(22,30,1.4,1,bat,.3),[0,Y(520)],0);for(const d of [-1,1]){const h2=cyl(4,3,bat);h2.rotation.y=Math.PI/2;put(g,h2,[d*8,Y(458)],3.2)}{const h3=cyl(1.4,20,steel);h3.rotation.y=Math.PI/2;put(g,h3,[-10,Y(458)],3.2)}put(g,rb(30,4,5,.8,bat,.4),[0,Y(1385)],.2);
  back.add(g);k.part('clip',g,{zoom:12,at:[14*S,Y(1200)*S,10*S]});k.extra('bat',B);k.extra('bat',g);k.extra('clip',g)}
 {const c=new T.Group;put(c,flat(k.rbox(66*S,86*S,.3*S,3*S,rub,.1*S)),[0,Y(1200)],0);const g=k.face(root,'right',0,0,(Z(513)-.05)*S);g.add(c)}

 /* ---------- bottom ---------- */
 {const g=k.face(root,'bottom',0,-65.55*S,0);put(g,ext(poly([[-29,-6.4],[29,-6.4],[29,14],[25,18],[-25,18],[-29,14]].map(([x,z])=>[x,z])),.5,bez,.2),[0,0],-.2);
  const x=new T.Group;x.add(ring(10.2,8.8,.7,bez));x.add(flat(cyl(8.9,.1,blk)));for(const a of [35,145,215,325]){const t=a*Math.PI/180;put(x,cyl(1,.7,gold,{seg:14}),[Math.cos(t)*4.6,Math.sin(t)*4.6],.1)}put(x,k.box(2.2*S,1.6*S,.5*S,bez),[0,-8],.1);k.part('xlr',put(g,x,[0,6],.3),{zoom:5});
  const p=new T.Group;p.add(k.frame(10.4*S,9.4*S,1.6*S,.6*S,.5*S,bez));p.add(rb(9,8,.9,1,red,.3));for(const [u,v] of [[-1.2,1.4],[1.2,1.4],[-1.2,-1.2],[1.2,-1.2]].slice(0,3))put(p,cyl(.5,.3,red),[u,v],.9);k.part('power',put(g,p,[19.8,7],.3),{zoom:4,press:1});text(g,'POWER',[19.8,13.6],1.7,{c:ink,z:.4});
  const s=new T.Group;s.add(flat(k.rbox(12.4*S,13*S,.1*S,1*S,blk,0)));k.part('usb',put(s,R.usbC(),[0,-3.4],.1),{zoom:3});const j=new T.Group;j.add(ring(3,1.85,.6,steel));j.add(flat(cyl(1.9,.1,blk)));k.part('line',put(s,j,[2.2,3.2],.1),{zoom:3});put(g,s,[-18.8,6],.3);
  const c=new T.Group;c.add(rb(12.2,12.8,1.4,1,rub,.3));put(c,flat(k.frame(9*S,3.6*S,1.7*S,.3*S,.1*S,key)),[0,-3.4],1.4);put(c,flat(ring(2.2,1.9,.1,key)),[-3,3.2],1.4);put(c,rb(11.4,1,.6,.2,key,.1),[0,-5.8],1.3);k.part('cover',put(g,c,[-18.8,6],.35),{zoom:4});k.extra('cov',c);
  const n=new T.Group;n.add(flat(k.rbox(12.4*S,4.6*S,.1*S,.5*S,blk,0)));n.add(rb(11.4,3.6,1,.5,M('#4a4d52'),.3));put(g,n,[0,-11.6],.3);k.part('rel',n,{zoom:4});k.extra('bat',n)}
};
