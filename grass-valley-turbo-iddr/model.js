/* Turbo iDDR. Front: pixels of the drawing on page 25 at 300 dpi (4.169 px per mm). Back: pixels of the drawing on page 26 at 330 dpi (4.808 px per mm). Sizes: page 289. */
function TurboModel(k){
const T=k.T,put=k.put,M=k.mat,u=1/30,S=k.scene,W=426*u,H=130*u,part=(i,o,x={})=>k.part(i,o,x);
const BD=M('#8f9087',{metalness:.35,roughness:.55}),LID=M('#6f706a',{metalness:.35,roughness:.6}),BZ=M('#8c8c80',{metalness:.3,roughness:.5}),REC=M('#4e4e48',{metalness:.3,roughness:.6}),GR=M('#3c3c3d',{metalness:.2,roughness:.6}),BK='#060607',CH=M('#b9bfc0',{metalness:.75,roughness:.3}),KEY=M('#c9c9c4',{roughness:.5}),INK='#141516',WH='#eef0ee';
const DF=236,DR=-236,bx=(w,h,d,m)=>{const g=new T.Group,b=k.box(w,h,d,m);b.position.z=d/2;g.add(b);return g};
/* body and lid */
{const g=new T.Group;put(g,k.box(W-.1,H-.32,(DF-DR-4)*u,BD),0,-.16,2*u);put(g,k.box(W,.3,(DF-DR+22)*u,LID),0,H/2-.15,-9*u);
 for(const q of[-1,1])for(const [z,y] of [[190,6],[190,-34],[70,8],[-60,8],[-200,0]]){const c=k.cyl(1.9*u,.02,'#2c2d2b',{seg:20});c.rotation.y=q*Math.PI/2;put(g,c,q*(W/2-.05),y*u,z*u)}
 S.add(g);part('i-body',g,{zoom:26});
 for(const x of[-190,190])for(const z of[205,-190]){const f=k.cyl(6*u,5*u,'#0a0a0b',{seg:24});f.rotation.x=Math.PI/2;put(S,f,x*u,-H/2,z*u);}}
/* ===== front ===== */
{const F=k.face(null,'left',0,0,DF*u),X=p=>(p-979)/4.169*u,Y=p=>(273.5-p)/4.169*u,q=1/4.169*u,P=(o,x,y,z=.02)=>put(F,o,X(x),Y(y),z),R=(a,b,c,d,z,t,m,r=.02)=>P(k.rbox((b-a)*q,(d-c)*q,t,r,m),(a+b)/2,(c+d)/2,z);
 const bez=k.shape([[91,2],[1867,2],[1867,545],[91,545]].map(([x,y])=>[X(x),Y(y)]));
 const hole=(l,r,t,b,rad)=>{const h=new T.Path,x=X(l)+rad;h.moveTo(X(r),Y(t));h.lineTo(X(r),Y(b));h.lineTo(x,Y(b));h.absarc(x,(Y(t)+Y(b))/2,(Y(t)-Y(b))/2,-Math.PI/2,-Math.PI*1.5,true);h.closePath();return h};
 bez.holes.push(hole(135,900,113,310,98*q));bez.holes.push(hole(164,840,408,541,66*q));
 const b=k.ext(bez,9*u,BZ,.04);put(F,b,0,0,0);part('i-body',b,{zoom:26});
 R(130,930,108,316,-.02,.03,REC,0);R(158,850,404,543,-.02,2.4*u+.02,GR,0);
 /* drive */
 {const g=new T.Group,r=(a,b2,c,d,z,t,m,e=.01)=>put(g,k.rbox((b2-a)*q,(d-c)*q,t,e,m),((a+b2)/2-528)*q,(213-(c+d)/2)*q,z);r(218,838,122,304,0,7*u,BK);const z=7*u;r(253,803,145,223,z,.03,'#1b1b1d');r(259,797,151,217,z+.03,.015,'#08080a');r(350,395,262,276,z,.02,'#c9c9c4');r(721,773,257,272,z,.03,'#c9c9c4');put(g,k.cyl(12*q,.02,'#c9c9c4',{seg:24}),(303-528)*q,(213-265)*q,z);put(F,g,X(528),Y(213),.01);part('f-bay',g,{zoom:9})}
 /* lower strip */
 const z=2.6*u,ic=(f,x,y)=>{const g=new T.Group;f(g);P(g,x,y,z)},ln=(g,x,y,w,h,a=0)=>{const o=k.box(w*q,h*q,.006,WH);o.rotation.z=a;put(g,o,x*q,y*q,0)},pw=(g,s=1)=>{const r=new T.Mesh(new T.TorusGeometry(9*q*s,1.3*q,6,24,Math.PI*1.65),new T.MeshBasicMaterial({color:WH}));r.rotation.z=Math.PI*.675;g.add(r);ln(g,0,8*s,2.4,12*s)};
 ic(g=>pw(g,1.25),188,486);
 {const g=new T.Group;g.add(k.ring(46*q,35*q,3*u,M('#6f6f68',{metalness:.4})));put(g,k.cyl(33*q,4*u,KEY,{top:31*q,seg:48}),0,0,.01);P(g,258,485,z);part('f-pow',g,{press:.05,zoom:6})}
 for(const[id,x]of[['f-led',330],['f-disk',370]]){const g=new T.Group;g.add(k.ring(17.5*q,12*q,2*u,CH));put(g,k.cyl(12*q,1.6*u,k.mat('#4fae1c',{emissive:'#2c7a08',roughness:.3}),{seg:28}),0,0,0);P(g,x,485,z);part(id,g,{zoom:5})}
 ic(g=>pw(g,.85),329,528);ic(g=>{for(const y of[5,-4]){const r=k.ring(10*q,8*q,.006,WH);r.scale.y=.45;put(g,r,0,y*q,0)}ln(g,-9,0,2,9);ln(g,9,0,2,9)},369,529);
 {const g=new T.Group;g.add(k.ring(21*q,15*q,2.5*u,CH));put(g,k.cyl(15*q,.01,'#000000'),0,0,0);P(g,428,447,z);part('f-hp',g,{zoom:5});ic(g=>{const r=new T.Mesh(new T.TorusGeometry(12*q,1.3*q,6,20,Math.PI),new T.MeshBasicMaterial({color:WH}));g.add(r);for(const a of[-1,1])ln(g,a*12,-5,6,12)},432,530)}
 {const g=new T.Group;g.add(k.rbox(76*q,33*q,.02,.02,'#141415'));const w=k.cyl(30*q,17*q,M('#2b2b2d',{roughness:.7}),{seg:40});w.rotation.x=Math.PI/2;const h=new T.Group;put(h,w,0,8.5*q,-20*q);for(let i=0;i<40;i++){const a=i/40*Math.PI*2,o=k.box(1.5*q,17*q,1.5*q,'#0c0c0d');put(h,o,Math.sin(a)*30*q,0,-20*q+Math.cos(a)*30*q)}put(g,h,0,0,.01);P(g,513,486,z);part('f-vol',g,{zoom:5});ic(g=>{for(let i=0;i<6;i++)ln(g,-22+i*9,-6+i*1,7,2+i*2)},513,529)}
 {const g=new T.Group;g.add(k.rbox(48*q,72*q,.03,.05,CH));const a=[[-16,24],[16,24],[16,-14],[9,-26],[-9,-26],[-16,-14]].map(([x,y])=>[x*q,y*q]);put(g,k.plate(a,.02,'#000000',0),0,0,.03);put(g,k.box(8*q,30*q,.05,'#22282a'),0,0,.05);P(g,593,474,z);part('f-1394',g,{zoom:5})}
 {const g=new T.Group;g.add(k.rbox(70*q,42*q,.03,.05,CH));put(g,k.rbox(56*q,27*q,.02,.02,'#000000'),0,0,.03);put(g,k.box(46*q,9*q,.05,WH),0,3*q,.04);P(g,673,483,z);part('f-usb',g,{zoom:5})}
 const fw=(g,s,c)=>{const o=(x,y,w,h,a)=>{const m=k.box(w*q*s,h*q*s,.006,c);m.rotation.z=a;put(g,m,x*q*s,y*q*s,0)};g.add(k.ring(5.5*q*s,3*q*s,.006,c));o(8,9,6,6,.8);o(-7,7,8,2,.8);o(-10,10,8,2,.8);o(0,-9,8,2,0);o(0,-13,8,2,0)},us=(g,s,c)=>{const o=(x,y,w,h,a=0)=>{const m=k.box(w*q*s,h*q*s,.006,c);m.rotation.z=a;put(g,m,x*q*s,y*q*s,0)};o(0,0,44,2);put(g,k.cyl(4.5*q*s,.006,c,{seg:16}),-23*q*s,0,0);o(-4,5,14,2,.8);o(4,9,12,2);o(4,-5,14,2,-.8);o(12,-9,8,7);put(g,k.plate([[22,4],[29,0],[22,-4]].map(([x,y])=>[x*q*s,y*q*s]),.006,c,0),0,0,0)};
 ic(g=>fw(g,1,WH),595,526);ic(g=>us(g,.9,WH),673,527);
 /* tilted panel: a wedge, 28 mm deep at the bottom */
 const y0=100,y1=545,HP=(y1-y0)*q,A=Math.atan2(28*u,HP),LN=HP/Math.cos(A),sc=1/Math.cos(A),N=k.group(F,0,Y(y0),9*u-.02);N.rotation.x=-A;
 const PY=p=>-(p-y0)*q*sc,cu=(o)=>{const s=new T.Shape,r=(y1-y0)/2*q;s.moveTo(X(926),PY(100));s.lineTo(X(1649),PY(100));for(let i=1;i<48;i++){const a=Math.PI/2-i/48*Math.PI;s.lineTo(X(1649)+Math.cos(a)*218*q,PY(322.5)+Math.sin(a)*LN/2)}s.lineTo(X(1649),PY(545));s.lineTo(X(812),PY(545));s.bezierCurveTo(X(822),PY(440),X(845),PY(290),X(926),PY(100));return s};
 /* wedge body: slices between bezel and tilted face */
 {const s=cu(),pts=s.getPoints(10),n=pts.length,v=[],ix=[],v3=new T.Vector3;N.updateMatrix();for(const p of pts){v3.set(p.x,p.y,0).applyMatrix4(N.matrix);v.push(v3.x,v3.y,v3.z,v3.x,v3.y,0)}for(let i=0;i<n;i++){const a=i*2,b=(i+1)%n*2;ix.push(a,a+1,b,b,a+1,b+1)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();const m=new T.Mesh(ge,GR);m.material.side=T.DoubleSide;F.add(m);part('i-panel',m,{zoom:16});const f=k.ext(s,.05,M('#4b4b4c',{metalness:.2,roughness:.55}),.01);put(N,f,0,0,0);part('i-panel',f,{zoom:16})}
 const Q=(o,x,y,z=.05)=>put(N,o,X(x),PY(y),z);
 const key=(id,t,x,y,m=KEY,c=INK,dr)=>{const g=new T.Group,w=52*q;g.add(k.rbox(w+.03,w+.03,.03,.03,BK));put(g,k.rbox(w-.02,w-.02,.13,.05,m,.03),0,0,.02);if(t){const a=t.split('/');a.forEach((s,i)=>put(g,k.text(s,{h:a.length>1?.115:t.length>3?.12:.145,color:c}),0,a.length>1?(.09-i*.18):0,.158));if(a.length>1&&a[0]=='Esc')put(g,k.box(.28,.012,.006,c),0,0,.156)}if(dr)dr(g);Q(g,x,y);part(id,g,{press:.05,zoom:7});return g};
 key('b-r1','R1',966,234);key('b-menu','Menu',1039,234);key('b-p1','P1',966,305);key('b-clips','Clips',1039,305);key('b-p2','P2',966,376);key('b-esc','Esc/Shift',1039,376);const YE=M('#c4b400',{roughness:.5});key('b-in','Mark/In',966,485,YE);key('b-out','Mark/Out',1039,485,YE);
 const tri=(g,x,d,c)=>put(g,k.plate([[-.06*d,.085],[-.06*d,-.085],[.06*d,0]],.008,c,0),x,0,.153),bar=(g,x,c)=>put(g,k.box(.028,.17,.008,c),x,0,.156);
 key('b-rew','',1154,485,KEY,INK,g=>{bar(g,-.14,INK);tri(g,-.06,-1,INK);tri(g,.07,-1,INK)});key('b-stop','',1225,485,M('#0f5fa8',{roughness:.5}),0,g=>put(g,k.box(.17,.17,.008,'#fff'),0,0,.156));key('b-ff','',1298,485,KEY,INK,g=>{tri(g,-.07,1,INK);tri(g,.06,1,INK);bar(g,.14,INK)});key('b-play','',1372,485,KEY,INK,g=>tri(g,.01,1.2,INK));key('b-rec','',1446,485,M('#b8400c',{roughness:.5}),0,g=>put(g,k.cyl(.095,.008,'#fff'),0,0,.153));
 key('b-jog','JOG',1568,172);key('b-shtl','SHTL',1642,172);key('b-var','VAR',1716,172);
 {const w=427*q,h=319*q*sc,f=k.frame(w,h,.02,.02,.01,BK);Q(f,1295.5,261.5,.04);const g=new T.Group;g.add(k.rbox(302*q,232*q,.02,.02,new T.MeshBasicMaterial({color:'#050506'})));const st=TURBO.new();st.P1.pos=5;const d=k.screen(288*q,216*q,1200,(c,a,b2)=>TURBO.paint(c,a,b2,st));put(g,d,0,0,.024);Q(g,1296.5,253.5,.05);part('f-lcd',g,{zoom:9})}
 {const g=new T.Group,r=89*q*1.162,kb=M('#2a2c2d',{roughness:.6});g.add(k.cyl(r+.05,.03,BK,{seg:72}));put(g,k.cyl(r,.5,kb,{top:r*.94,seg:72}),0,0,.02);put(g,k.cyl(r*.94,.05,kb,{top:r*.86,seg:72}),0,0,.52);put(g,k.cyl(r*.38,.012,'#3b3e40',{seg:48}),0,0,.565);for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2,s=new T.Mesh(new T.SphereGeometry(.045,14,10),M('#0c0d0e'));put(g,s,Math.cos(a)*r*.95,Math.sin(a)*r*.95,.48)}Q(g,1642,330);part('f-knob',g,{turn:1,zoom:8})}
}
/* ===== back ===== */
{const F=k.face(null,'right',0,0,DR*u),q=1/4.808*u,X=p=>(p-1044)*q,Y=p=>(342.5-p)*q,P=(o,x,y,z=.03)=>put(F,o,X(x),Y(y),z),R=(a,b,c,d,z,t,m,r=.01)=>P(k.rbox((b-a)*q,(d-c)*q,t,r,m),(a+b)/2,(c+d)/2,z),tx=(s,x,y,h=.085,c=INK,z=.012)=>P(k.text(s,{h,color:c}),x,y,z),pt=(id,o,x,y,z=.02)=>{P(o,x,y,z);part(id,o,{zoom:6})};
 const pan=M('#9c9d97',{metalness:.35,roughness:.5});R(24,2064,62,652,-.03,.04,pan);
 /* connector strip stands out by 19 mm */
 const O=19*u;{const g=bx(2030*q,115*q,O,BD);P(g,1044,118,0);part('i-body',g,{zoom:26})}
 const zs=O+.005,nut=(x,y,z)=>P(k.cyl(8*q,.07,CH,{seg:6}),x,y,z),bnc=(id,x,y=121)=>{const g=k.bnc();g.scale.setScalar(.66);pt(id,g,x,y,zs)},sv=(id,x)=>{const g=new T.Group;g.add(k.ring(24*q,20*q,.07,CH));put(g,k.cyl(20*q,.02,'#0a0a0b'),0,0,0);for(const[a,b]of[[-9,-1],[9,-1],[-7,-10],[7,-10]])put(g,k.cyl(2.6*q,.01,'#77776f',{seg:10}),a*q,(b+5)*q,.02);put(g,k.box(12*q,5*q,.012,'#77776f'),0,11*q,.024);pt(id,g,x,121,zs)},dvi=(id,x)=>{const g=new T.Group;g.add(k.rbox(130*q,43*q,.03,.04,CH));put(g,k.rbox(118*q,33*q,.1,.04,'#c9c9c2'),0,0,.02);for(let r=0;r<3;r++)for(let i=0;i<8;i++)put(g,k.box(5*q,5*q,.004,'#000000'),(-26+i*10)*q,(10-r*10)*q,.122);put(g,k.box(14*q,3*q,.004,'#000000'),-46*q,0,.122);for(const a of[-1,1])for(const b of[-1,1])put(g,k.box(4*q,4*q,.004,'#000000'),(-46+a*4)*q,b*6*q,.122);pt(id,g,x,108,zs);nut(x-77,108,zs);nut(x+77,108,zs);tx('DVI-I',x-5,140,.075,INK,zs)};
 const lab=(s,x,z=zs)=>tx(s,x,159,.085,INK,z),tag=(s,x,y)=>{P(k.rbox(35*q,31*q,.006,0,'#0b0b0c'),x,y,zs);P(k.text(s,{h:.17,color:'#fff'}),x,y,zs+.009)},sep=x=>P(k.box(1.6*q,90*q,.006,INK),x,120,zs);
 for(const x of[47,659,1262,1439,2022])sep(x);
 for(const[p,o]of[['p1',0],['p2',1368]]){bnc('r-'+p+'-ltc',107+o);lab('LTC Out',100+o);dvi('r-'+p+'-dvi',244+(o?1364:0));bnc('r-'+p+'-spdif',378+(o?1363:0));lab('S/PDIF',378+(o?1368:0));bnc('r-'+p+'-sdi',456+(o?1364:0));lab('SDI',456+(o?1363:0));bnc('r-'+p+'-cv',535+(o?1363:0));lab('Composite',535+(o?1365:0));sv('r-'+p+'-sv',615+(o?1364:0));lab('S-Video',616+(o?1366:0));tag(p.toUpperCase(),153+(o?1370:0),152);tx('OUTPUT — HD/SD PLAYER',265+(o?1366:0),159,.066,INK,zs)}
 bnc('r-r1-ltc',709);lab('LTC In',707);bnc('r-r1-spdif',787);lab('S/PDIF',784);bnc('r-r1-sdi',866);lab('SDI',855);tag('R1',928,115);tx('INPUT',928,140,.075,INK,zs);tx('SD RECORDER',925,159,.06,INK,zs);bnc('r-r1-yuv',979);lab('Pb',980);bnc('r-r1-yuv',1057);lab('Pr',1060);bnc('r-r1-cv',1136);lab('CMPST/Y',1137);sv('r-r1-sv',1216);lab('S-Video',1217);
 bnc('r-ref',1309);bnc('r-ref',1388);P(k.box(26*q,3*q,.008,INK),1348,121,zs);lab('VIDEO REFERENCE',1349);
 /* round air holes */
 const holes=(x0,n,y=212)=>{for(let i=0;i<n;i++)for(const[a,b]of[[0,0],[26,-14],[26,16]])if(!(i==n-1&&a&&0)){const m=k.cyl(10*q,.006,'#050506',{seg:18});P(m,x0+i*52.6+a,y+b,.012)}};holes(107,16);holes(1450,3);holes(1676,6,221);
 /* RS-422 */
 const ds=(id,x,y,w,h,n,rot,holesC='#000000',ff='#26282a')=>{const g=new T.Group,a=w*q,b=h*q,p=t=>[[-a/2+t,b/2-t],[-a/2+b*.18+t,-b/2+t],[a/2-b*.18-t,-b/2+t],[a/2-t,b/2-t]];const up=rot==1?-1:1,f=l=>l.map(([x2,y2])=>[x2,y2*up]);g.add(k.plate(f(p(0)),.1,CH,.02));put(g,k.plate(f(p(.045)),.01,ff,0),0,0,.1);const rows=n==15&&rot==2?3:2;let c=0;const nr=rows==3?[5,5,5]:[Math.ceil(n/2),Math.floor(n/2)];nr.forEach((m,r)=>{for(let i=0;i<m;i++)put(g,k.cyl(3.4*q,.012,holesC,{seg:12}),(i-(m-1)/2)*(rows==3?14:(w-28)/Math.max(...nr))*q,up*((rows==3?12:10)-r*(rows==3?12:20))*q,.11)});return g};
 for(const[id,x,t]of[['r-422',1038,'P1'],['r-422',1194,'R1'],['r-422',1350,'P2']]){pt(id,ds(id,x,0,99,46,9,1),x,213);nut(x-60,213,.02);nut(x+60,213,.02);tx('RS 422 '+t,x-74,246,.08)}
 /* XLR: 2 out, 2 in, 2 out */
 const xlr=m=>{const g=new T.Group,r=50*q;g.add(k.ring(r,r*.8,.09,'#3a3c3e'));put(g,k.cyl(r*.8,.02,'#0b0b0c'),0,0,0);if(m){for(const[a,b]of[[-26,0],[26,0],[0,26]])put(g,k.cyl(5*q,.1,CH,{seg:14}),a*q,b*q,.02);put(g,k.box(22*q,5*q,.09,'#3a3c3e'),0,-29*q,.045)}else{put(g,k.cyl(r*.76,.09,'#1c1d1f'),0,0,0);for(const[a,b]of[[-26,0],[26,0],[0,26]])put(g,k.cyl(7*q,.004,'#000000',{seg:16}),a*q,b*q,.091);put(g,k.rbox(48*q,27*q,.1,.03,CH),0,-57*q,0);const t=k.text('PUSH',{h:.07,color:INK});t.rotation.z=Math.PI;put(g,t,0,-57*q,.108)}return g};
 [['r-p1-aud',903,1],['r-p1-aud',1017,1],['r-r1-aud',1131,0],['r-r1-aud',1244,0],['r-p2-aud',1357,1],['r-p2-aud',1474,1]].forEach(([i,x,m])=>pt(i,xlr(m),x,336));for(const[t,x]of[['P1',961],['R1',1183],['P2',1415]])tx('Ch 1 — '+t+' — Ch 2',x,270,.095);
 /* power supply */
 {const g=k.plate([[208,257],[732,257],[779,325],[779,552],[748,598],[511,598],[470,637],[210,637],[149,575],[149,315]].map(([x,y])=>[X(x),Y(y)]),.03,M('#7c7d78',{metalness:.35,roughness:.5}),.01);put(F,g,0,0,.012);P(k.cyl(178*q,.02,'#060607',{seg:64}),332,444,.035);for(const r of[178,150,118,88])P(k.ring(r*q,(r-9)*q,.03,CH),332,444,.05);P(k.cyl(80*q,.03,'#3b3c39'),332,444,.05);for(const a of[0,Math.PI/2]){const b=k.box(356*q,11*q,.03,CH);b.rotation.z=a;P(b,332,444,.075)}
 for(const[x,y]of[[61,291],[61,567],[776,272],[662,622]])P(k.screw(.09),x,y,.02)}
 {const g=new T.Group;g.add(k.rbox(148*q,101*q,.04,.07,'#0c0c0d'));put(g,k.plate([[-57,25],[-42,40],[42,40],[57,25],[57,-38],[-57,-38]].map(([x,y])=>[x*q,y*q]),.01,'#000000',0),0,0,.041);for(const[a,b]of[[-34,-11],[0,11],[34,-11]])put(g,k.box(11*q,22*q,.08,CH),a*q,b*q,.05);pt('r-ac',g,658,537,.035)}
 /* computer connectors */
 R(815,1569,409,620,.005,.012,M('#b3b4ae',{metalness:.5,roughness:.4}));
 for(const[y,c]of[[496,'#2f7d46'],[570,'#5a3f8c']]){const g=new T.Group;g.add(k.ring(29*q,24*q,.06,CH));put(g,k.cyl(24*q,.03,'#141416'),0,0,0);for(let i=0;i<6;i++){const a=(i<3?.5+i*.55:-.5-(i-3)*.55)-Math.PI/2;put(g,k.cyl(3*q,.004,'#000000',{seg:10}),Math.cos(a)*15*q,Math.sin(a)*15*q,.03)}put(g,k.box(11*q,5*q,.004,'#000000'),-15*q,0,.032);pt('r-ps2',g,879,y,.02)}
 const usb=()=>{const g=new T.Group;g.add(k.frame(65*q,28*q,.1,.018,.01,CH));g.add(k.rbox(58*q,21*q,.02,0,'#000000'));put(g,k.box(47*q,6*q,.06,WH),0,3*q,.02);return g};for(const y of[537,584])pt('r-usb',usb(),966,y,.02);for(const y of[536,584])pt('r-usb',usb(),1401,y,.02);
 pt('r-par',ds('',0,0,216,48,25,0,'#000000','#26282a'),1176,487);nut(1052,487,.02);nut(1299,487,.02);
 pt('r-com',ds('',0,0,108,58,9,0,'#c9c9c2'),1095,573);nut(1029,573,.02);nut(1162,573,.02);
 pt('r-vga',ds('',0,0,94,55,15,2),1266,573);nut(1206,573,.02);nut(1325,573,.02);
 {const g=new T.Group;g.add(k.frame(74*q,56*q,.1,.018,.01,CH));g.add(k.rbox(66*q,48*q,.02,0,'#000000'));for(let i=0;i<8;i++)put(g,k.box(3*q,10*q,.03,'#c9a24a'),(-19+i*5.4)*q,14*q,.02);for(const a of[-1,1])put(g,k.box(10*q,5*q,.02,a<0?'#3f9a1c':'#c98a12'),a*30*q,25*q,.1);pt('r-lan',g,1401,480,.02)}
 for(const y of[453,512,571]){const g=new T.Group;g.add(k.ring(19*q,9*q,.05,CH));put(g,k.cyl(9*q,.01,'#000000'),0,0,0);pt('r-snd',g,1504,y,.02)}
 /* slots */
 R(1639,2000,178,270,.005,.006,pan);P(k.box(361*q,2*q,.01,INK),1820,270,.016);for(const x of[1726,1820,1920])R(x-32,x+32,271,586,.005,.02,M('#b9bfc0',{metalness:.6,roughness:.4}));
 for(const y of[384,473]){const g=new T.Group;g.add(k.plate([[-17,28],[17,28],[17,-15],[9,-28],[-9,-28],[-17,-15]].map(([x,y2])=>[x*q,y2*q]),.07,CH,.01));put(g,k.plate([[-12,23],[12,23],[12,-13],[6,-23],[-6,-23],[-12,-13]].map(([x,y2])=>[x*q,y2*q]),.01,'#000000',0),0,0,.07);put(g,k.box(6*q,30*q,.05,'#2a3033'),0,1*q,.08);pt('r-1394',g,1812,y,.026)}
 {const g=ds('',0,0,112,36,15,0);g.rotation.z=-Math.PI/2;const h=new T.Group;h.add(g);pt('r-gpi',h,1918,457,.026);nut(1917,386,.026);nut(1917,527,.026)}
 tx('GPI I/O',1920,619,.095);{const g=new T.Group,o=(x,y,w,h,a)=>{const m=k.box(w*q,h*q,.006,INK);m.rotation.z=a;put(g,m,x*q,y*q,0)};g.add(k.ring(7*q,4*q,.006,INK));o(10,11,8,8,.8);o(-8,8,10,2.5,.8);o(-12,12,10,2.5,.8);o(0,-11,10,2.5,0);o(0,-16,10,2.5,0);P(g,1819,617,.012)}
}}
