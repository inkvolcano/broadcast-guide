// ---------- 3D models. Real size without connectors: Shuttle HD 98 x 136.5 x 49.5 mm, Shuttle 4K Pro 268 x 136.8 x 55 mm (with dial).
// Positions are measured from the maker's top, side and back pictures. Scale: s = scene units per millimetre.
function build(k,id){
 const M=HD_MODELS[id],hd=id=='shd',s=hd?.05:.034,T=k.T,P=HDParts(k,s),{u,put}=P;
 const W=hd?98:268,L=hd?136.5:136.8,HL=L/2,tan=hd?.1386:.1413,th=Math.atan(tan),ys=hd?21.9:26.7,zoom=hd?6:5.4;
 const skin=P.dark('#131416',.8),face=P.dark('#0d0e10',.55),edge=P.dark('#191b1e',.4);
 const root=k.group(null,0,0,0),part=(pid,g,o={})=>k.part(pid,g,{zoom,...o}),Y0=hd?-24:-27;
 // y(d) = height of the top face, d mm behind the front edge
 const top=d=>ys+(d-3.2)*tan,p3=(x,y,d)=>[x,y+Y0,HL-d];
 // outline of the lower case: round front corners, tighter ones at the back where the connector panel ends
 const ring=(hw,d0,d1,r)=>{const o=[],b=3.4;for(const [cx,cy,a0,q] of [[hw-b,d1-b,0,b],[-hw+b,d1-b,1,b],[-hw+r,d0+r,2,r],[hw-r,d0+r,3,r]])for(let i=0;i<=8;i++){const a=(a0+i/8)*Math.PI/2;o.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}return o};
 // lower case: narrow at the bottom, wide under the lid
 const hwT=hd?47.3:132.6,hwB=hd?39.7:122.6,hwF=hd?36.7:119.6,lvl=(hw,d0,d1,r,y)=>ring(hw,d0,d1,r).map(q=>p3(q[0],typeof y=='function'?y(q[1]):y,q[1]));
 const body=P.skin([lvl(hwF,hd?14.2:16.2,hd?134:133.6,7,1),lvl(hwB,hd?11.8:12.8,134.9,8,2.6),lvl(hwT,3.2,135.4,10.4,d=>top(d)-5.6)],skin);body.updateMatrixWorld(true);root.add(body);
 // feet
 if(hd)root.add(P.skin([lvl(35.5,14.6,131.5,6,0),lvl(35.5,14.6,131.5,6,1.2)],P.BLK));
 else for(const x of [-1,1]){const f=P.rr(19.8,114,5,x*112.3,74.2);root.add(P.skin([f.map(q=>p3(q[0],-.2,q[1])),f.map(q=>p3(q[0],1.3,q[1]))],k.mat('#0c0d0e',{roughness:.95,metalness:0})))}
 // lid, with its own tilted coordinates: x right, y towards the back, z out of the panel
 const F=k.group(root,0,u(Y0+top(HL)),0);F.rotation.x=-(Math.PI/2-th);const Lc=L/Math.cos(th),out=(i,z)=>P.rr(W-2*i,Lc-2*i,11.4-i*.55,0,0,10).map(q=>[q[0],q[1],z]);
 F.add(P.skin([out(.7,-6.4),out(0,-5.8),out(0,-2.7)],edge));F.add(P.skin([out(0,-2.7),out(3.4,-.02)],edge));F.add(P.skin([out(3.3,-.6),out(3.4,0)],face));
 const y=v=>(HL-v)/Math.cos(th),at=(pid,g,x,v,o)=>part(pid,put(F,g,x,y(v),0),o),lab=(t,x,v,h=1.5)=>put(F,P.text(t,h),x,y(v),.08);
 // ---- top controls
 const X0=hd?0:85.3,G={off:'#d5d6d7',ic:'#26282b',on:'#ffffff',icOn:'#26282b'},cx=hd?[-27.6,-9.3,9.3,27.6]:[-27.7,-9.3,9.2,27.6],v1=hd?25.8:25.9,v2=hd?43.4:43.6;
 [['prev','prev',0,v1,G],['rec','rec',1,v1,{off:'#c01a18',on:'#ff241c',ic:'#ffffff',icOn:'#ffffff',lamp:'rec'}],['next','next',2,v1,G],['clip','',3,v1,{...G,text:'CLIP',lamp:'clip'}],['jog','',0,v2,{...G,text:'JOG',lamp:'jog'}],['scr','',1,v2,{...G,text:'SCR',lamp:'scr'}],['play','play',2,v2,{...G,on:'#ffe9b8',lamp:'play'}],['stop','stop',3,v2,{off:'#0c3a68',on:'#1c7fe8',ic:'#ffffff',icOn:'#ffffff',lamp:'stop'}]]
  .forEach(b=>{const g=P.big(b[1],b[4]);g.scale.set(1.01,1.01,.62);at(b[0],g,X0+cx[b[2]],b[3],{press:1})});
 const vt=hd?12.6:10.3,bar=(pid,t,x,o={})=>{const g=P.small(11,3.4,t,{h:1.35,...o});g.scale.z=.6;at(pid,g,x,vt,{press:1})};
 bar('menub','MENU',X0-27.6,{lamp:'menu'});bar('setb','SET',X0+(hd?-14.2:-14.1),{lamp:'set'});
 const led=(pid,key,x)=>{const g=new T.Group;g.add(P.cy(1.1,.12,P.HOLE));const o=P.flat(P.cy(.85,.3,P.ink('#33373a'),{seg:24}));g.add(o);P.lit.push(L=>o.material.color.copy(P.C(['#33373a','#27e06a','#ff1e14'][L.slot[key]?.c||0])));at(pid,g,x,vt)};
 led('leds','usb',X0-4.4);lab('DISK',X0-.6,vt);led('leds','sd1',X0+4.9);lab('SD',X0+7.9,vt);
 at('dial',P.jogdial(30.2,hd?18:18.4),hd?0:85.5,94,{turn:1,zoom:hd?6.5:6});
 // ---- 4K Pro: speaker, speaker button, touchscreen
 if(!hd){const sg=new T.Group;sg.add(P.rb(11.8,4,.12,1.4,P.HOLE));const geo=new T.CylinderGeometry(u(.33),u(.33),u(.05),6);geo.rotateX(Math.PI/2);const N=11*4,im=new T.InstancedMesh(geo,k.mat('#3a3d41'),N),q=new T.Matrix4;for(let i=0;i<N;i++){q.makeTranslation(u((i%11-5)*1+(Math.floor(i/11)%2?.25:-.25)),u((Math.floor(i/11)-1.5)*.86),u(.14));im.setMatrixAt(i,q)}sg.add(im);at('speaker',sg,-110.6,vt);
  bar('spk','',-94.3,{sym:'spk',f:.62,lamp:'spk'});
  const g=new T.Group;g.add(P.rb(155.9,99.3,.35,1.4,k.mat('#151618',{metalness:.5,roughness:.35}),.3));put(g,P.rb(153.6,97,.08,.8,k.mat('#020203',{roughness:.18,metalness:0})),0,0,.36);const S0=touchSim(M);
  put(g,k.screen(u(151.2),u(94.5),1280,(c,w,h,st)=>{if(st.t!=null)Object.assign(S0,st);c.save();c.scale(w/1280,h/800);S0.draw(c);c.restore();const Lg=S0.lights();P.lit.forEach(f=>f(Lg,S0))}),0,0,.46);part('lcd',put(F,g,-38.5,y(68.5),0),{zoom:7.4,az:0})}
 else{const S0=makeShuttle(M);k.screens.push(st=>{if(st.t!=null)Object.assign(S0,st);const Lg=S0.lights();P.lit.forEach(f=>f(Lg,S0))})}
 // ---- side air openings
 // every point is projected onto the real case wall, so the bars follow its curve
 {const c=hd?[[58.1,20.6],[111.1,28.1],[122.7,6.1],[66.2,5.9]]:[[58,25.2],[111.1,32.3],[125.4,6.6],[67.1,6.6]],ray=new T.Raycaster(),mesh=[];body.traverse(o=>o.isMesh&&mesh.push(o));
 const bar=P.dark('#26282b',.7,{side:T.DoubleSide}),mixp=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
 for(const sd of [1,-1]){const hit=(d,h,o)=>{const [,yy,zz]=p3(0,h,d);ray.set(new T.Vector3(sd*u(200),u(yy),u(zz)),new T.Vector3(-sd,0,0));const q=ray.intersectObjects(mesh)[0];return new T.Vector3((q?q.point.x:sd*u(hwT))+sd*u(o),u(yy),u(zz))};
  const patch=(f0,f1,o,m,nx)=>{const ny=8,v=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const f=f0+(f1-f0)*i/nx,q=mixp(mixp(c[0],c[1],f),mixp(c[3],c[2],f),j/ny);v.push(...hit(q[0],q[1],o).toArray());if(i<nx&&j<ny){const n=j*(nx+1)+i;ix.push(n,n+1,n+nx+1,n+1,n+nx+2,n+nx+1)}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();root.add(new T.Mesh(g,m))};
  const hole=k.mat('#020203',{roughness:1,metalness:0,side:T.DoubleSide});patch(0,1,.12,hole,24);for(let i=0;i<13;i++)patch((i+.62)/13,(i+1)/13,.5,bar,1)}}
 // ---- back
 const R=k.group(root,0,u(Y0),-u(135.6-HL));R.rotation.y=Math.PI;const con=(pid,g,x,y)=>part(pid,put(R,g,x,y,0)),tag=(t,x,y,h=1.75)=>put(R,P.text(t,h),x,y,.1);
 const wall=hd?[[-40,3],[40,3],[46.2,28],[46.2,33],[-46.2,33],[-46.2,28]]:[[-121,3],[121,3],[130.5,34],[130.5,38.2],[-130.5,38.2],[-130.5,34]];put(R,P.pl(wall,2.4,skin,.2),0,0,-2.85);
 if(hd){con('sd1',P.sdflat('sd1'),-10.6,27.6);tag('SD CARD',-10.4,22.4);con('dc',P.barrel(),-30.2,14);con('eth',P.rj45(),-14,13.6);con('usb',P.usbc(),4.5,8.9);con('hdmiout',P.hdmi(),24.6,22.9);con('hdmiin',P.hdmi(),24.6,10.8);tag('HDMI OUT',24.6,17.2);[['+12V DC',-30.2],['ETHERNET',-14],['EXT DISK',4.6],['HDMI IN',24.6]].forEach(a=>tag(a[0],a[1],5.1))}
 else{const B=()=>P.bnc(17);con('sd1',P.sdflat('sd1'),-95.9,32);tag('SD CARD',-95.9,27.1);con('dc',P.barrel(),-115.3,16.2);con('eth',P.rj45(),-98.7,15.6);con('refin',B(),-79,15.6);con('refout',B(),-61.4,15.6);con('usb',P.usbc(),-44,11.1);con('monout',P.hdmi(),-23.7,13.4);con('monout',B(),-2.8,15.6);con('hdmiout',P.hdmi(),18.2,25.1);tag('HDMI 4K OUT',18.2,19.7);con('hdmiin',P.hdmi(),18.2,13.2);con('sdiin',B(),39.3,15.6);con('loop',B(),57.2,15.6);con('sdiout',B(),75.2,15.6);con('sdiout',B(),93,15.6);con('phones',P.jack(),110.3,16);con('remin',P.de9(),-33.2,28.4);tag('REMOTE IN/OUT',-33.2,20.9);
  [['+12V DC',-115.3],['10G ETHERNET',-98.7],['REF IN/TC IN',-79.3],['REF OUT',-61.4],['EXT DISK',-44],['MONITOR OUT',-23.7],['MONITOR OUT',-2.8],['HDMI 4K IN',18.2],['SDI IN',39.3],['SDI LOOP OUT',57.2],['SDI OUT A',75.2],['SDI OUT B',93]].forEach(a=>tag(a[0],a[1],5.3));
  const hp=new T.Group;{const m=k.mat('#e9eceb');const a=k.mesh(new T.TorusGeometry(u(1.25),u(.16),6,20,Math.PI),m);put(hp,a,0,0,0);for(const x of [-1.25,1.25])put(hp,P.rb(.65,1.1,.1,.2,m),x,-.45,0)}put(R,hp,110.3,5.2,.1);
  const m=k.mat('#b9bcbe');for(const x of [31,101.4])put(R,P.bx(.25,2.8,.05,m),x,26.8,.05);for(const [a,b] of [[31,61.6],[70.8,101.4]])put(R,P.bx(b-a,.25,.05,m),(a+b)/2,28.2,.05);tag('12G-SDI',66.2,28.2);
  // underside, as drawn on manual pages 89 and 90
  const U=k.face(root,'bottom',0,u(Y0+1),0),pt=(x,d)=>[x,HL-d];const rec=(x,d,w,h,t,mm)=>put(U,P.fr(w,h,t,.3,1.6,mm),...pt(x,d),0);U.add(rec(0,99,46,20,.2,P.BLK));U.add(rec(0,38,190,34,.25,P.BLK));U.add(rec(63,33.5,29,13,.2,P.BLK));
  const cv=new T.Group;cv.add(P.rb(97,32.6,.5,1.6,k.mat('#26282b',{metalness:.3,roughness:.6}),.2));put(cv,P.cross(2.6),-4,15,.5);put(cv,P.rb(2.4,10,.12,1,P.HOLE),47,0,.5);part('m2',put(U,cv,...pt(-45,38),0),{zoom:6})}
 P.backlight(root);P.finish(root);
}
