// ---------- 3D models of the Extreme family. Front plate 210.3 x 133 mm, case 130 mm high and 304.5 mm deep, brackets 22 mm more.
// Positions are measured from the maker's front, back and side pictures. x runs from the left edge, y down from the top edge, both in mm.
function build(k,id){
 const M=HD_MODELS[id],ctl=!!M.ctl,s=.034,T=k.T,P=HDParts(k,s),{u,put}=P;
 const root=k.group(null,0,0,0),W=210.3,H=133,Z0=163,part=(pid,g,o={})=>k.part(pid,g,{zoom:5.4,...o});
 const skin=P.dark('#131416',.85),face=P.dark('#0d0e10',.6),inset=P.dark('#070708',.5),well=P.dark('#050506',.6),white='#e4e6e7';
 // ---- front plate: the face bulges about 3 mm, as the side picture shows
 const F=k.group(root,0,0,u(Z0)),Y=v=>H/2-v,X=v=>v-W/2,zf=v=>5.2+2.8*(1-(Y(v)/66.5)**2),tilt=v=>-5.6*Y(v)/66.5**2;
 const at=(g,x,v,d=0)=>{put(F,g,X(x),Y(v),zf(v)+d);g.rotation.x+=tilt(v);return g},con=(pid,g,x,v,o)=>part(pid,at(g,x,v,0),o),lab=(t,x,v,h=1.7,c=white)=>at(P.text(t,h,{color:c}),x,v,.08);
 const line=(x0,v0,x1,v1,w=.4,c='#c9cbcc')=>{const o=P.flat(P.bx(Math.abs(x1-x0)+w,Math.abs(v1-v0)+w,.05,P.ink(c)));at(o,(x0+x1)/2,(v0+v1)/2,.03)};
 const rect=(x0,v0,x1,v1,r)=>P.rr(x1-x0,v1-v0,r,(x0+x1)/2,(v0+v1)/2,6);
 // surface with openings, cut into thin horizontal bands so that it can follow the curve
 const bent=(polys,m,dz=0)=>{const ys=new Set;polys.forEach(p=>p.forEach(q=>ys.add(+q[1].toFixed(3))));let a=[...ys].sort((p,q)=>p-q);const all=[];for(let i=0;i<a.length-1;i++){const n=Math.max(1,Math.ceil((a[i+1]-a[i])/3.5));for(let j=0;j<n;j++)all.push(a[i]+(a[i+1]-a[i])*j/n)}all.push(a[a.length-1]);
  const cut=v=>{const r=[];polys.forEach(p=>p.forEach((q,i)=>{const w=p[(i+1)%p.length];if((q[1]<=v)!=(w[1]<=v))r.push(q[0]+(w[0]-q[0])*(v-q[1])/(w[1]-q[1]))}));return r.sort((p,q)=>p-q)},v=[],n=[];
  for(let i=0;i<all.length-1;i++){const y0=all[i],y1=all[i+1];if(y1-y0<.002)continue;const e=Math.min(1e-3,(y1-y0)/4),c0=cut(y0+e),c1=cut(y1-e);if(c0.length!=c1.length)continue;for(let j=0;j+1<c0.length;j+=2){const q=[[c0[j],y0],[c0[j+1],y0],[c1[j+1],y1],[c1[j],y1]];for(const t of [0,3,2,0,2,1]){v.push(u(X(q[t][0])),u(Y(q[t][1])),u(zf(q[t][1])+dz));const l=tilt(q[t][1]);n.push(0,-Math.sin(l),Math.cos(l))}}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));const o=k.mesh(g,m);o.material.side=T.DoubleSide;return o};
 // walls along an outline, from the surface back to depth z (absolute) or by d (relative)
 const walls=(p,m,z,d)=>{const v=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],n=Math.max(1,Math.ceil(Math.abs(b[1]-a[1])/4));for(let j=0;j<n;j++){const q=[0,1].map(t=>[a[0]+(b[0]-a[0])*(j+t)/n,a[1]+(b[1]-a[1])*(j+t)/n]),f=q.map(c=>[u(X(c[0])),u(Y(c[1])),u(zf(c[1]))]),r=q.map((c,i)=>[f[i][0],f[i][1],u(d!=null?zf(c[1])-d:z)]);v.push(...f[0],...f[1],...r[0],...f[1],...r[1],...r[0])}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 const outer=rect(.1,.2,W-.1,H-.1,1.6);F.add(walls(outer,skin,0));put(F,P.bx(W-1,H-1,.3,skin),0,0,0);
 // ---- small soft buttons: black cap with a glowing edge
 const soft=(pid,x,v,w,h,t,o={})=>{const g=new T.Group;g.add(P.rb(w+.7,h+.7,.25,1.5,P.HOLE));g.add(P.rb(w,h,1.8,1.2,P.dark('#0b0c0d',.55),.35));const e=o.ring!==0&&P.flat(P.fr(w-.2,h-.2,.12,.55,1.1,P.ink('#a9adb0')));if(e){put(g,e,0,0,1.78);e.material=P.ink('#a9adb0')}const ic=o.sym?P.sym(o.sym,'#e8eaea',1.86,o.f||.62):P.text(t,o.h||1.5,{color:'#e8eaea'});if(!o.sym)put(g,ic,0,0,1.86);else g.add(ic);
  if(o.lamp)P.lit.push(L=>{const c=P.C(L[o.lamp]?o.on||'#ffffff':'#8d9295');if(e)e.material.color.copy(c);if(o.sym)ic.traverse(q=>q.material&&q.material.color.copy(L[o.lamp]?c:P.C('#e8eaea')))});return con(pid,g,x,v,{press:1})};
 if(!ctl){
  const scr=rect(23.1,17.9,177.3,116.4,2),slot=d=>[[190.9,17.9],[197.7,17.9],[198.3,18.5],[198.3,25.8],[201.3,32.4],[201.3,48.9],[198.3,55.4],[198.3,62.8],[197.7,63.4],[190.9,63.4],[190.3,62.8],[190.3,55.4],[187.4,48.9],[187.4,32.4],[190.3,25.8],[190.3,18.5]].map(q=>[q[0],q[1]+d]),sl=[slot(0),slot(53.2)];
  F.add(bent([outer,scr,...sl],face));F.add(walls(scr,P.dark('#050506',1),4.6));sl.forEach(q=>F.add(walls(q,P.dark('#030304',1),.3)));
  // touchscreen
  {const g=new T.Group;g.add(P.rb(154.6,98.9,.3,1.6,k.mat('#050506',{roughness:.3,metalness:0})));const S0=touchSim(M);put(g,k.screen(u(151.3),u(94.6),1280,(c,w,h,st)=>{if(st.t!=null)Object.assign(S0,st);c.save();c.scale(w/1280,h/800);S0.draw(c);c.restore();const L=S0.lights();P.lit.forEach(f=>f(L,S0))}),0,0,.36);part('lcd',put(F,g,X(100.2),Y(67.15),4.6),{zoom:7})}
  // CFast slots
  ['cf1','cf2'].forEach((key,i)=>{const v=40.65+53.2*i,g=new T.Group;for(const x of [-2.6,2.6])put(g,P.bx(.7,42.6,3.4,k.mat('#141517')),x,0,-6.4);for(const y of [-21.7,21.7])put(g,P.bx(4.6,.8,3.4,k.mat('#141517')),0,y,-6.4);const c=new T.Group;put(c,P.rb(3.4,42.4,5.6,.3,k.mat('#46494c',{roughness:.5,metalness:.2})),0,0,-6.6);put(c,P.bx(1.2,41.6,.06,k.mat('#2b2d30')),0,0,-1);g.add(c);P.lit.push((L,S)=>c.visible=!!S.slots[key].on);const hit=P.pl(sl[0].map(q=>[q[0]-194.35,40.65-q[1]]).reverse(),.05,P.BLK);put(g,hit,0,0,-6.9);part(key,put(F,g,X(194.35),Y(v),zf(v)),{zoom:5});
   const o=P.flat(P.cy(1,.3,P.ink('#3c4043'),{seg:24})),lg=new T.Group;lg.add(P.cy(1.25,.1,P.HOLE));lg.add(o);P.lit.push(L=>o.material.color.copy(P.C(['#4a4e51','#27e06a','#ff1e14'][L.slot[key]?.c||0])));con('cfled',lg,201.8,i?78.7:55.6);lab(''+(i+1),201.8,i?74:60)});
  lab('CFAST',194.2,67.2,1.8);line(198.7,67.2,201.8,67.2,.18);line(201.8,63.4,201.8,70.8,.18);
  // speaker, buttons, headphones
  {const g=new T.Group,geo=new T.CylinderGeometry(u(.36),u(.36),u(.04),8);geo.rotateX(Math.PI/2);const pts=[];for(let r=0;r<7;r++)for(let c=0;c<(r%2?10:9);c++)pts.push([(c-(r%2?4.5:4))*.9,(3-r)*.87]);const im=new T.InstancedMesh(geo,k.mat('#000'),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>{q.makeTranslation(u(p[0]),u(p[1]),u(.03));im.setMatrixAt(i,q)});g.add(im);con('speaker',g,12.5,21.2)}
  [['rem','REM',0,32.6,'#ffffff'],['rec',0,'rec',44.2,'#ff241c'],['stop',0,'stop',55.7,'#ffffff'],['play',0,'play',67.2,'#2fe06a'],['ffwd',0,'ffwd',78.7,'#ffffff'],['rew',0,'rew',90.3,'#ffffff'],['lut','3D LUT',0,101.8,'#ffffff']].forEach(b=>soft(b[0],12.5,b[3],8.4,6.4,b[1],{sym:b[2],lamp:b[0],on:b[4],h:b[0]=='lut'?1.25:1.5,f:.6}));
  con('phones',P.phones(),13,118.7);
 }else{
  // ---- Extreme Control front
  const D=[165.3,96.9],arc=[];for(let i=0;i<=20;i++){const a=(-138+i*96/20)*Math.PI/180;arc.push([D[0]+Math.cos(a)*31.4,D[1]+Math.sin(a)*31.4])}
  const up=[[2,19],[2.4,17.8],[3.6,17.4],[206.4,17.4],[207.6,17.8],[208,19],[208,72.2],[207.6,73.4],[206.4,73.7],...arc.slice().reverse().filter(q=>q[1]<73.6),[3.6,73.7],[2.4,73.4],[2,72.2]],w1=rect(9.7,80.4,101.8,98.3,3),w2=rect(9.7,104.7,120.5,122.4,3);
  F.add(bent([outer,up,w1,w2],face));F.add(bent([up],inset,-.35));F.add(walls(up,P.BLK,0,.4));[w1,w2].forEach(q=>{F.add(bent([q],well,-2));F.add(walls(q,face,0,2.1))});
  // raised rims around the two rows of deck buttons
  for(const [x0,v0,x1,v1] of [[9.7,80.4,101.8,98.3],[9.7,104.7,120.5,122.4]])F.add(bent([rect(x0-.1,v0-.1,x1+.1,v1+.1,3),rect(x0+1.3,v0+1.3,x1-1.3,v1-1.3,2.1)],P.dark('#24262a',.35),.35));
  for(const x of [28.3,46.3])at(P.rb(2.1,17.6,2.4,.4,P.dark('#1c1e21',.45)),x,113.55,-1.9);
  const frame=(x0,v0,x1,v1,r=1)=>F.add(P.flat(bent([rect(x0,v0,x1,v1,r),rect(x0+.35,v0+.35,x1-.35,v1-.35,Math.max(.2,r-.3))],P.ink('#c9cbcc'),.03)));
  const xs=[0,1,2,3,4,5,6,7,8].map(i=>12.7+13.01*i);
  [['pb',27,'PLAYBACK','#1fe07a'],['rc',38.3,'RECORD','#ff2f28']].forEach(r=>xs.forEach((x,i)=>{const n=i==8?'M':''+(i+1);soft(r[0]+(i==8?'m':'n'),x,r[1],7,6.9,n,{lamp:r[0]+n,on:i==8?'#ffffff':r[3],h:1.8}).userData.key=r[0]+n}));
  line(12.7,20.8,58,20.8,.3);line(71.6,20.8,116.8,20.8,.3);line(12.7,20.8,12.7,22.8,.3);line(116.8,20.8,116.8,22.8,.3);lab('PLAYBACK',64.8,21,1.6);line(12.7,44.7,59,44.7,.3);line(70.5,44.7,116.8,44.7,.3);line(12.7,42.6,12.7,44.7,.3);line(116.8,42.6,116.8,44.7,.3);lab('RECORD',64.8,45,1.6);
  frame(9.2,50.3,36.2,70.2);frame(55.8,50.3,82.8,70.2);frame(89.3,50.3,119.2,70.2);line(36.2,53.9,41.2,53.9,.3);line(36.2,66.7,41.2,66.7,.3);
  [['IN',16],['OUT',29.3],['TRIM',69.2],['PLAYER',96.4],['RECORDER',111.4]].forEach(t=>lab(t[0],t[1],54.7,1.6));
  soft('inb',15.9,63,7,6.9,'',{sym:'next',f:.55,lamp:'in'});soft('outb',29.2,63,7,6.9,'',{sym:'prev',f:.55,lamp:'out'});soft('entry',45.9,53.9,9,6.7,'ENTRY',{ring:0,h:1.5});soft('del',45.9,66.7,9,6.7,'DELETE',{ring:0,h:1.45});soft('trim',62.7,63,7,6.9,'−',{ring:0,h:2.6});soft('trim',75.9,63,7,6.9,'+',{ring:0,h:2.6});
  const cap=(pid,x,v,w,o)=>{const g=P.big(o.sym,{off:o.off||'#c9cbcc',on:o.on||'#fff0c4',ic:o.ic||'#202326',icOn:o.icOn||'#202326',lamp:o.lamp});g.scale.set(w/11,w/11,o.d||.72);return part(pid,at(g,x,v,o.dz||0),{press:1,zoom:5})};
  cap('player',96.4,63,8.4,{lamp:'player',d:.55});cap('recorder',111.5,63,8.4,{lamp:'recorder',d:.55});
  // timecode display
  [['HOURS',137.1],['MINUTES',156.4],['SECONDS',175.8],['FRAMES',195.2]].forEach((d,i)=>{lab(d[0],d[1],21.1,1.6);const g=new T.Group;g.add(P.rb(15.8,9.5,.12,.4,P.HOLE));put(g,k.screen(u(15.2),u(9),190,(c,w,h,st)=>{const t=st.tc||'00000000';c.fillStyle='#020203';c.fillRect(0,0,w,h);drawSeg(c,t.slice(i*2,i*2+2),w,h)}),0,0,.16);con('tc',g,d[1],28);if(i<3){const l=P.flat(P.bx(.25,7,.05,P.ink('#5a5e61')));l.rotation.z=-.2;at(l,d[1]+9.65,28,.03)}});
  [['SHUTTLE',147.1,'shuttle'],['JOG',165.3,'jog'],['POSITION',183.4,'position']].forEach(b=>{lab(b[0],b[1],38,2.1);cap(b[2],b[1],45.5,8.4,{lamp:b[2],d:.55})});
  for(let i=0;i<13;i++){const o=P.glow(1.6,3.3,.2,.75,'#2b2e31');P.lit.push(L=>o.material.color.copy(P.C(L.bar&&L.bar[i]?'#ffffff':'#3a3e42')));con('bar',o,143.7+3.6*i,57.8,{zoom:5})}
  // search dial: knurled rim and a deep dish
  {const al=P.dark('#131417',.4),g=new T.Group,lathe=(p,m)=>{const o=k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(u(q[0]),u(q[1]))),96),m);o.rotation.x=Math.PI/2;o.material.side=T.DoubleSide;g.add(o)};
   lathe([[29.7,-.4],[29.6,1.2],[29,1.6],[28.7,15.4],[26.6,18.6],[25,19.2]],al);lathe([[25,19.2],[24.2,18.9]],k.mat('#6c7074',{metalness:.7,roughness:.3}));lathe([[24.2,18.9],[22.6,17],[19,14.2],[13,12.3],[6,11.6],[0,11.5]],P.dark('#0f1012',.33,{reflectivity:.45}));
   const n=120,geo=new T.BoxGeometry(u(.5),u(.8),u(13)),im=new T.InstancedMesh(geo,al,n),q=new T.Matrix4,e=new T.Matrix4;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;q.makeRotationZ(a);e.makeRotationX(.32);q.multiply(e);q.setPosition(u(Math.cos(a)*28.6),u(Math.sin(a)*28.6),u(8.6));im.setMatrixAt(i,q)}g.add(im);con('dial',g,D[0],D[1],{turn:1,zoom:6})}
  [['REF',112.9,84.4],['SERVO',115.4,89.4],['REMOTE',115.9,94.3]].forEach(l=>{const o=P.glow(3.1,1.4,.25,.68,'#2b2e31');P.lit.push(L=>o.material.color.copy(P.C(L[l[0]]?'#21d94a':'#31363a')));con('status',o,107.3,l[2],{zoom:5});lab(l[0],l[1],l[2],1.6)});
  const bx=[19.1,37.3,55.6,73.9,92.2,110.5],B='#0b3f7a';
  [['INPUT','input',0,89.4,{lamp:'input'}],['PREROLL','preroll',1,89.4,{lamp:'preroll'}],['SKIP','skipb',2,89.4,{sym:'prev'}],['REC','crec',3,89.4,{sym:'rec',off:'#a81713',on:'#ff1a12',ic:'#ffffff',icOn:'#ffffff',lamp:'rec'}],['SKIP','skipf',4,89.4,{sym:'next'}],['EDIT','edit',0,113.6,{lamp:'edit'}],['EJECT','eject',1,113.6,{sym:'eject',off:B,on:'#1c7fe8',ic:'#ffffff',icOn:'#ffffff',lamp:'eject'}],['REW','crew',2,113.6,{sym:'rew',lamp:'rew'}],['PLAY','cplay',3,113.6,{sym:'play',lamp:'play'}],['F FWD','cffwd',4,113.6,{sym:'ffwd',lamp:'ffwd'}],['STOP','cstop',5,113.6,{sym:'stop',off:B,on:'#1c7fe8',ic:'#ffffff',icOn:'#ffffff',lamp:'stop'}]].forEach(b=>{lab(b[0],bx[b[2]],b[3]-12.2,2);cap(b[1],bx[b[2]],b[3],11,{...b[4],dz:-1.9,d:1.05})});
  const S0=ctlSim(M);k.screens.push(st=>{if(st.t!=null)Object.assign(S0,st);const L=S0.lights();P.lit.forEach(f=>f(L,S0))});
 }
 // ---- case
 const BD=304.5,zb=Z0-BD;put(root,P.bx(209,130,BD,skin),0,Y(65.6),zb+BD/2);put(root,P.bx(209,.2,BD,P.dark('#060708',1,{reflectivity:.1})),0,Y(.55),zb+BD/2);
 // brackets behind both sides, with two long openings
 for(const sd of [-1,1]){const g=k.group(root,sd<0?u(-W/2+.5):u(W/2-5.7),0,0);g.rotation.y=Math.PI/2;const o=P.rr(24,130,4,0,0,5).map(q=>[Math.max(q[0],-12),q[1]]),sh=[[-12,65],...P.rr(24,130,4,0,0,5).filter(q=>q[0]>0),[-12,-65]],hole=(a,b)=>P.rr(4.2,b-a,1,5.4,65.6-(a+b)/2,4).reverse();const m=P.holed(P.shape(sh.reverse()),[hole(4.5,59.5),hole(72,127)],5.2,P.dark('#17181a',.8),.25);put(g,m,-zb+10,Y(65.6),0)}
 // sides
 const vent=(w,h)=>{const px=4.17,dy=3.24,nx=Math.floor(w/px),ny=Math.floor(h/dy)+1,geo=new T.CylinderGeometry(u(1.8),u(1.8),u(.1),6);geo.rotateX(Math.PI/2);const m=new T.InstancedMesh(geo,k.mat('#020203',{roughness:1,metalness:0}),nx*ny),q=new T.Matrix4;let i=0;for(let r=0;r<ny;r++)for(let c=0;c<nx;c++){q.makeTranslation(u((c-(nx-1)/2)*px+(r%2?px/4:-px/4)),u((r-(ny-1)/2)*dy),0);m.setMatrixAt(i++,q)}return m};
 for(const sd of [1,-1]){const g=k.group(root,sd*u(104.5),0,0);g.rotation.y=sd*Math.PI/2;const on=(o,d,v,z=.06)=>put(g,o,sd*(d-172.5),Y(v),z);on(vent(88.4,111),99.8,65.8);on(vent(88.4,111),219.8,65.8);for(const [d,v] of [[38,28.5],[23,66.5],[38,103.5]])on(P.cy(2.3,.12,P.HOLE),d,v,0);for(const [d,v] of [[38,122],[159.5,122],[300,122],[300,9]])on(P.cross(2.9),d,v,0)}
 // underside
 const U=k.face(root,'bottom',0,u(Y(130.6)),0),pt=(x,d)=>[X(x),172.5-d];for(const x of [23.5,186.8])for(const d of [45,262])put(U,P.foot(11,3.5),...pt(x,d),0);
 if(!ctl){const g=new T.Group;g.add(P.rb(122,40,.7,3,P.dark('#26282b',.6),.2));for(const x of [-55,0,55])for(const y of [-16,16])put(g,P.cross(1.7),x,y,.7);part('m2',put(U,g,...pt(105.15,45),0),{zoom:6})}
 // ---- back
 const R=k.group(root,0,0,u(zb));R.rotation.y=Math.PI;const LT='#d9dbdc',BL='#0f84dc',rc=(pid,g,x,v)=>part(pid,put(R,g,X(x),Y(v),0)),tag=(t,x,v,h=1.75,c=LT)=>put(R,P.text(t,h,{color:c}),X(x),Y(v),.09),rl=(x0,v0,x1,v1,c)=>put(R,P.flat(P.bx(Math.abs(x1-x0)+.35,Math.abs(v1-v0)+.35,.05,P.ink(c))),X((x0+x1)/2),Y((v0+v1)/2),.04);
 const box=(t,x0,v0,x1,v1,c=LT,hd=3.5)=>{const w=x1-x0,h=v1-v0,o=P.flat(P.fr(w,h,.04,.45,.9,P.ink(c)));put(R,o,X((x0+x1)/2),Y((v0+v1)/2),.03);put(R,P.glow(w,hd,.06,.7,c),X((x0+x1)/2),Y(v0+hd/2),.03);put(R,P.text(t,1.9,{color:'#17191b'}),X((x0+x1)/2),Y(v0+hd/2),.12)};
 // mains inlet, upright, with the fuse drawer below
 const mains=()=>{const g=new T.Group,pb=k.mat('#121315',{roughness:.5,metalness:0});g.add(P.rb(29.6,32.5,1.6,2.4,pb,.4));const o=[[-12,1.6],[-6.9,6.7],[6.9,6.7],[12,1.6],[12,-8.2],[10.8,-9.4],[-10.8,-9.4],[-12,-8.2]].map(q=>[q[0],q[1]+6.4]);put(g,P.pl(o.slice().reverse(),.12,P.HOLE),0,0,1.62);for(const [x,y] of [[-6.4,4.2],[0,8.6],[6.4,3.6]])put(g,P.bx(1.3,6.4,2.6,P.NI),x,y,1.6);put(g,P.rb(24.3,8.6,.5,.4,k.mat('#1b1c1f',{roughness:.5}),.15),0,-8.7,1.6);put(g,P.fr(12,4,.3,.4,1,k.mat('#0a0b0c')),0,-8.3,2.1);put(g,P.bx(5.4,3,.4,pb),0,-2.6,1.7);return g};
 const rca=c=>{const g=new T.Group;g.add(P.rg(5,3.9,.8,P.BLK));g.add(P.rg(3.9,2,2.2,k.mat(c,{roughness:.45,metalness:0})));g.add(P.cy(2,.3,P.HOLE));put(g,P.rg(4.15,3.85,5.4,P.NI),0,0,0);return g},bnc=()=>P.bnc(14);
 if(!ctl){
  box('DC IN',7.4,3.8,34.4,37.3);rc('dc',P.xlr('m4'),21,22.3);
  box('REMOTE',35.8,3.8,69.6,37.3);rc('remout',P.de9(),52.5,13);rc('remin',P.de9(),52.5,31.4);tag('OUT',52.5,20.2);tag('IN',52.5,24.5);
  box('TIME CODE',70.9,3.7,98,77,LT,3.4);rc('tcout',P.xlr('m3'),84.4,29.7);rc('tcin',P.xlr('f3'),84.4,63.4);tag('OUT',84.4,14.1);tag('IN',76.6,44.4);
  put(R,P.glow(104.1,3.4,.06,.7,LT),X(151.05),Y(5.4),.03);put(R,P.text('ANALOG AUDIO',1.9,{color:'#17191b'}),X(151.05),Y(5.4),.12);box('CHANNELS 1 & 2',99,8.3,150.4,77,LT,3.4);box('CHANNELS 3 & 4',151.5,8.3,203.1,77,LT,3.4);
  [[112.8,136.7,102.7,124.7,146.6,1],[165.3,189.3,155.2,177.2,199,3]].forEach(c=>{for(const x of [c[0],c[1]]){rc('aout',P.xlr('m3'),x,29.7);rc('ain',P.xlr('f3'),x,63.4)}for(const [v,t] of [[14.1,'ANALOG OUT'],[44.4,'ANALOG IN']]){tag(''+c[5],c[2],v);tag(t,c[3],v,1.6);tag(''+(c[5]+1),c[4],v)}});
  box('ANALOG INPUT',7.4,38.5,69.6,84.7);rc('rca',rca('#eeeeec'),19,55.4);rc('rca',rca('#9c0d0a'),19,69.4);put(R,P.torx(2.5),X(28),Y(62.4),0);rc('cvbs',bnc(),39.9,53.3);for(const [x,v] of [[57.7,53.3],[39.9,70.9],[57.7,70.9]])rc('comp',bnc(),x,v);tag('STEREO IN',19,44.2,1.6);tag('NTSC / PAL',40,44.2,1.6);tag('Y',57.7,44.2);tag('L',12,55.4);tag('R',12,69.4);tag('B-Y',39.9,81.8);tag('R-Y',57.7,81.8);
  box('AC IN',7.3,85.9,40,129);rc('ac',mains(),23.8,109.1);box('USB',41.3,85.9,69.6,101.4);rc('usbs',P.usbc(),55.4,97.3);box('ETHERNET',41.3,102.6,69.6,129);rc('eth',P.rj45(!M.k8),55.6,114.4);
  box('REF',70.9,78.3,89,129);rc('refout',bnc(),79.8,93.6);rc('refin',bnc(),79.8,115.3);tag('OUT',79.8,84);tag('IN',79.8,105.4);
  box('HDMI',90.2,78.3,110,129,BL);rc('hdmiout',P.hdmi(),100.1,96);rc('hdmiin',P.hdmi(),100.1,117.6);tag('OUT',100.1,90.4,1.75,BL);tag('IN',100.1,112,1.75,BL);
  box('MONITOR',111.1,78.3,129.5,105.8,BL);rc('monout',bnc(),120.3,93.9);tag('OUT',120.3,83.9,1.75,BL);box('EXT DISK',111.1,107,129.5,129,BL);rc('ext',P.usbc(),120.2,119.5);
  box('12G-SDI DIGITAL VIDEO',130.7,78.3,203.1,129,BL);const sx=[140.3,158.2,176.1,193.9],br=(v,x1,t)=>{const c=(133.1+x1)/2;rl(133.1,v,c-6,v,BL);rl(c+6,v,x1,v,BL);rl(133.1,v,133.1,v+1.2,BL);rl(x1,v,x1,v+1.2,BL);tag(t,c,v,1.75,BL)};
  sx.slice(0,M.k8?4:2).forEach((x,i)=>{rc('sdiout',bnc(),x,93.8);tag('ABCD'[i],x+7.6,101.4,1.75,BL)});br(84.4,M.k8?201:165.6,'SDI OUT');
  if(M.k8){sx.forEach((x,i)=>{rc('sdiin',bnc(),x,115.3);tag('ABCD'[i],x+7.6,122.8,1.75,BL)});br(105.9,201,'SDI IN')}else{rc('sdiin',bnc(),140.3,115.3);tag('SDI IN',140.3,105.7,1.75,BL)}
 }else{
  box('DC IN',8.4,48.3,46.8,83.8);rc('dc',P.xlr('m4'),27.4,67.7);box('AC IN',8.4,85,46.8,128.1);rc('ac',mains(),27.5,108.2);box('USB',47.9,85,81,101.8);rc('usbs',P.usbc(),64.4,97.2);box('ETHERNET',47.9,103,81,128.1);rc('eth',P.rj45(),64.4,114.4);
  box('REF',82.1,77.7,105.7,128.1);rc('refout',bnc(),93.9,94.9);rc('refin',bnc(),93.9,116.4);tag('OUT',93.9,84.2);tag('IN',93.9,105.6);
  box('DECK CONTROL',106.8,38.3,201.9,128.1);for(let i=0;i<8;i++){const x=i%2?176.6:132.8,v=56.2+20.05*(i>>1);rc('deck',P.de9(),x,v);tag('REMOTE OUT '+(i+1),x,v-8.2,1.7)}
 }
 P.backlight(root);P.finish(root);
}
// two digits of a slanted seven segment display
function drawSeg(c,t,w,h){const M={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg','-':'g'},W=h*.4,L=h*.76,q=h*.085;c.save();c.transform(1,0,-.13,1,h*.13,0);c.fillStyle='#fff';[...t].forEach((d,i)=>{const x=w*(i?.6:.12),y=(h-L)/2,H2=L/2,S={a:[x,y,1],g:[x,y+H2,1],d:[x,y+L,1],f:[x,y,0],b:[x+W,y,0],e:[x,y+H2,0],c:[x+W,y+H2,0]};for(const s of M[d]||''){const [a,b,z]=S[s];c.beginPath();if(z){c.moveTo(a+q*.5,b);c.lineTo(a+q,b-q/2);c.lineTo(a+W-q,b-q/2);c.lineTo(a+W-q*.5,b);c.lineTo(a+W-q,b+q/2);c.lineTo(a+q,b+q/2)}else{c.moveTo(a,b+q*.5);c.lineTo(a+q/2,b+q);c.lineTo(a+q/2,b+H2-q);c.lineTo(a,b+H2-q*.5);c.lineTo(a-q/2,b+H2-q);c.lineTo(a-q/2,b+q)}c.fill()}});c.restore()}
