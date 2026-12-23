/* Panasonic AK-HRP250, 3D model in millimetres at 1:32. Every place is measured in the maker's drawing (ak-hrp250_cad.pdf, 1:1): x from the middle, y from the middle between the brackets up, z from the rear plate out.
   Colours follow the maker's product photos. The lamps are off, as in those photos. */
window.RP250_BUILD=k=>{const R=ROP_TOOLS(k),{T,m,mt,put,tx,sq,btn,trap,dial,seven,line,rb,rect,plate,rc,G,screw,lz,NI,STEEL,GOLD,dull,PI,DEEP}=R;
 const M=new T.Group;M.scale.setScalar(1/32);M.position.set(0,0,-1.1);k.scene.add(M);
 const AMB='#eba223',GRN='#79c9b2',INK={color:'#15171a',w:600},on=(o,x=0,y=0,z=0)=>put(M,o,x,y,z),part=(id,o,p={})=>k.part(id,o,{n:[0,0,1],...p}),ZN=mt('#aab3b9',{metalness:.45,roughness:.5,envMapIntensity:.5}),PR=dull('#ccd2d6',{roughness:.6,envMapIntensity:.35});
 const fit=(s,h,w,o)=>{const t=tx(s,h,o),W=new T.Box3().setFromObject(t).getSize(new T.Vector3).x;if(W>w)t.scale.x*=w/W;return t};
 const lamp=(s,w,h=2.8)=>G([k.ext(sq(w,h,.5),.15,m.WHT,.03)],[fit(s,2.15,w-.7,INK),0,-.02,.17]);
 const side=(pts,w,mm)=>{const b=k.ext(k.shape(pts),w,mm,.5);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));return on(b,-w/2,0,0)};
 /* ---- case ---- */
 side([[-131.8,0],[61.8,0],[61.8,45],[-131.8,45]],91.6,m.BODY);side([[-131.8,44.5],[131.7,44.5],[131.7,63.8],[-131.8,63.8]],91.4,m.BODY);side([[-132,63.7],[132,63.7],[132,66.4],[-132,66.4]],92,m.BODY);
 put(M,k.ext(R.holed?sq(92,264,1):sq(92,264,1),.1,m.BODY,.02),0,0,66.35);
 {const fr=k.frame(92,264,.6,2.1,1,m.BODY);on(fr,0,0,66.4)}
 for(const s of [-1,1])for(const y of [98.2,40.4,-43.2]){const g=G([k.ring(3.3,2.9,.12,m.EDGE)],[screw(2.7,m.BLKS,1)]);g.rotation.y=s*PI/2;on(g,s*45.7,y,55.2)}
 for(const [y,h] of [[114.4,25],[87.5,25.2]]){const g=G([rb(63.4,h,.15,.8,m.EDGE,.03)],[R.holed([[-1.5,-1.3],[1.5,-1.3],[0,1.4]],[[[-1.05,-1.05],[1.05,-1.05],[0,.9]]],.03,m.STRIP),0,h/2-2.2,.16]);g.rotation.y=PI;on(g,0,y,44.5)}
 /* rack brackets, 2 mm thick */
 const brk=s=>{const g=new T.Group,c=[...Array(28)].map((_,i)=>[Math.cos(i/14*PI)*2.5,13+Math.sin(i/14*PI)*2.5]);g.add(R.holed([[-46,0],[46,0],[46,22,2],[-46,22,2]],[c],2,m.BODY));put(g,k.box(92,2,15,m.BODY),0,1,-7.5);
  const u=G([screw(2.8,m.BLKS,1),-26,0],[screw(2.8,m.BLKS,1),26,0]);u.rotation.x=-PI/2;put(g,u,0,2,-9.7);if(s<0)g.rotation.z=PI;return part('bracket',on(g,0,s*132,65),{zoom:2})};brk(1);brk(-1);
 /* ---- printed sheet ---- */
 const F=new T.Group;put(M,F,0,0,66.4);const sheet=(x0,y0,x1,y1,mm,z=0,r=.01,d=.2)=>put(F,k.ext(sq(x1-x0,y1-y0,r),d,mm,.02),(x0+x1)/2,(y0+y1)/2,z);
 sheet(-43.7,-129.9,43.8,129.6,m.DARK,0,.6);sheet(-43.7,11.3,43.8,60.3,m.GREY,.2,.01,.06);
 const Z=.29,t=(s,x,y,o={},h=2.75,w=99)=>put(F,fit(s,h*.8,w,o),x,y,Z),l=(x0,y0,x1,y1,w=.25)=>put(F,line(w,x0,y0,x1,y1),(x0+x1)/2,(y0+y1)/2,.26),dot=(x,y,r=.42)=>put(F,k.cyl(r,.06,m.WHT,{seg:18}),x,y,.26);
 const B={w:6.7,h:6.7,r:1,rim:2.1,z:2.2,rz:1},S={w:6.7,h:3.8,r:1,rim:2,z:2.2,rz:1},GU={guard:true};
 const b=(id,x,y,o=B,g)=>part(id,put(F,btn('white',{...o,...(g?GU:{})}),x,y,.2),{press:1,zoom:2.2}),lp=(id,s,x,y,w)=>part(id,put(F,lamp(s,w),x,y,.22),{zoom:1.8});
 const box=(x0,y0,x1,y1,mm)=>sheet(x0,y0,x1,y1,mm,.2,.5,.06),YEL=dull('#b87500'),RED=dull('#8c0f1a'),MINT=dull('#23806a');
 t('AK-HRP250',30,122.2,{},2.9);
 box(-42.6,99.2,-28.9,112.5,MINT);box(-41,64.6,-30.5,75.1,YEL);box(28.9,64.6,42.6,75.1,RED);
 const X=[-35.7,-21.4,-7.1,7.2,21.5,35.8];
 [['head',1],['close',1],['bars'],['white'],['black'],['setup',1]].forEach(([i,g],n)=>b(i,X[n],107.3,B,g));[['k56'],['matrix'],['skin'],['knee'],['dtloff'],['shon']].forEach(([i],n)=>b(i,X[n],89.3));
 b('shift',X[0],71.3,S);for(let i=1;i<5;i++)b('scene',X[i],71.3,S);b('store',X[5],71.3,S,1);
 t('HEAD PW',X[0],101.1,INK,2.75,12.6);t('VF PW',X[0],97.4,{color:AMB});t('IRIS',X[1],101.1);t('CLOSE',X[1],98.2);t('BARS',X[2],101.1);t('TEST',X[2],98.2,{color:GRN});t('WHITE',X[3],101.1);t('BLACK',X[4],101.1);t('SET UP',X[5],101.1);t('AUTO',X[4],98.2);l(2.3,98.2,15.8,98.2);l(27,98.2,40.5,98.2);
 t('5600K',X[0],83.1);t('MATRIX',X[1],83.1);t('SKIN DTL',X[2],83.1,{},2.75,12.9);t('KNEE',X[3],83.1);t('OFF',X[3],80.2);t('DTL',X[4],83.1);t('OFF',X[4],80.2);t('SHUTTER ON',X[5],83.1,{},2.75,14.5);t('STEP/SYNC',X[5],80.2,{color:GRN},2.75,14.5);
 t('SHIFT',X[0],66.6,INK);t('STORE',X[5],66.6,INK);[1,2,3].forEach(n=>t(String(n),X[n],76,{color:AMB}));t('REF',X[4],76,{color:AMB});[1,2,3,4].forEach(n=>t(String(n),X[n],66.6));t('SCENE/',-8.2,63.2);t('USER FILE',5.2,63.2,{color:AMB});l(-26.7,63.2,-14.2,63.2);l(14.1,63.2,42.6,63.2);
 /* ---- paint ---- */
 b('paint',-28.6,49.3,B,1);t('PAINT ACTIVE',-28.6,55.9,{color:AMB});t('BLACK/FLARE',-30,43.1,{},2.75,18.6);part('paintl',put(F,k.cyl(1,.08,MINT,{seg:24}),-18.9,43.1,.26),{zoom:1.6});
 const pnt=(id,x,y,c)=>{const g=G([k.ring(7.7,5.9,.14,dull(c,{roughness:.55,envMapIntensity:.3}))],[dial(5.8,5.5,12,{n:40}),0,0,.05],[k.ext(k.shape([[-2.9,-3.3],[2.9,-3.3],[.45,4.3],[-.45,4.3]]),.12,m.WHT,.02),0,0,12.05]);part(id,put(F,g,x,y,.26),{turn:1,zoom:2.2});dot(x,y+9.2);dot(x-4.6,y-7.9);dot(x+4.6,y-7.9)};
 pnt('gain',0,49.3,'#8e0a10');pnt('gain',28.6,49.3,'#08568f');pnt('dtl',-28.6,24.3,'#0a0b0c');pnt('blk',0,24.3,'#8e0a10');pnt('blk',28.6,24.3,'#08568f');
 t('GAIN',14.3,38.6);l(-5.8,38.6,9.1,38.6);l(19.5,38.6,34.4,38.6);t('DTL',-28.6,13.6);t('BLACK/FLARE',14.3,13.6,{},2.75,19.6);l(-5.8,13.6,3.2,13.6);l(25.5,13.6,34.4,13.6);
 /* ---- values ---- */
 for(const [d,y] of [[1,2.3],[-1,-18.4]])part('updn',put(F,trap(d,{a:1.55,b:3.1,h:6.2,z:2.5}),-35.8,y,.2),{press:1,zoom:2.2});t('UP',-35.7,8.5);t('DOWN',-35.8,-24.2);
 lp('ndi','ND',-22.2,8.2,8.3);lp('cci','CC',-12.2,8.2,8.3);lp('shti','SHT',-2.2,8.2,8.3);lp('synci','SYNC',7.8,8.2,8.3);lp('mgi','M.GAIN',-17.1,2.3,12);lp('mpi','M.PED',2.8,2.3,12);lp('teni','10-19',28.6,2.3,10);lp('irisi','IRIS',-7.1,-19.4,12);
 const seg=dull('#0c2a2b',{envMapIntensity:.1}),sv=(...a)=>{const g=seven(...a);g.traverse(o=>{if(o.isInstancedMesh)o.material=seg});return g};
 part('valdisp',put(F,sv(40,14,4,{p:10,s:4.1,dp:true}),-7.1,-8.6,.2),{zoom:2.2});part('camdisp',put(F,sv(10,14,1,{s:4.1}),28.6,-8.6,.2),{zoom:2.2});t('CAMERA',28.6,-19.3);l(18.2,5.8,18.2,-38.1);
 t('DISPLAY SELECT',-7.1,-28.6);l(-26.4,-28.6,-20.4,-28.6);l(6.3,-28.6,12.1,-28.6);b('ndcc',-22.2,-33.9,S);b('mgmp',-7.2,-33.9,S);b('shut',7.8,-33.9,S);
 t('ND/CC',-22.1,-38.7);t('SAVE',-22.1,-41.6,{color:AMB});t('M.GAIN/M.PED',-7.1,-38.7,{},2.75,17.8);t('LOAD',-7.1,-41.6,{color:AMB});t('SHUTTER',9,-38.7);t('ROP INF',8.9,-41.6,{color:AMB});
 b('selex',28.6,-33.9,B,1);t('SELECT/',25.1,-40.1,{},2.75,10.4);t('EXIT',33.9,-40.1,{color:AMB});
 l(-27.5,-43.7,43.6,-43.7);l(-28.5,-44.7,-28.5,-80.3);l(-43.6,-81.3,-29.5,-81.3);for(const [x,y,a] of [[-27.5,-44.7,PI/2],[-29.5,-80.3,-PI/2]])put(F,new T.Mesh(new T.RingGeometry(.88,1.12,12,1,a,PI/2),m.WHT),x,y,.31);
 b('chara',-35.8,-52.4);t('CHARA',-35.8,-58.6);t('MENU',-35.8,-61.6,{color:GRN});part('sel',put(F,G([k.cyl(6.2,.4,m.RIM)],[dial(6,5.6,12.3)]),-35.8,-70.9,.2),{turn:1,zoom:2.2});t('SELECT',-35.8,-78.8);
 /* ---- tally, lock, warnings ---- */
 b('tally',-18.6,-52.4,{w:12.7,h:12.7,r:1.3,rim:2.7,z:3.7,rz:1.2});t('TALLY/CALL',-18.6,-61.9);b('ilock',-1.6,-52.4,B,1);t('IRIS/M.PED LOCK',1.6,-58.8,{},2.75,23);
 lp('alm','ALM',-21.5,-70.2,8);lp('opt','OPT',-7.5,-70.2,8);lp('ext','EXT',-21.5,-78.2,8);lp('dext','D.EXT',-21.5,-86.3,8);
 const small=(id,y)=>{part(id,put(F,G([k.ring(3.9,3.4,.3,m.RIM)],[dial(3.5,3.3,5,{n:32})],[rect(.6,1.9,.06,dull('#5b5f63')),0,2,5]),-7.5,y,.2),{turn:1,zoom:1.8});dot(-7.5,y+5.1);dot(-10.8,y-4);dot(-4.2,y-4)};small('sense',-82.2);small('coarse',-100.3);
 t('SENSE',-7.5,-88.7);t('CLOSE',-11.4,-106.6);t('OPEN',-2.1,-106.6);t('COARSE',-7.5,-109.7);b('auto',-21.5,-100.3,B,1);t('AUTO',-21.5,-106.6);
 box(-28.3,-129.2,-14.6,-113,MINT);b('pact',-21.5,-118.2,B,1);t('PANEL',-21.5,-124.4,INK);t('ACTIVE',-21.5,-127.3,INK);b('relat',-7.5,-118.2,B,1);t('RELATIVE',-7.3,-124.4);
 t('IRIS',18.1,-45.9);t('M.PED',27.9,-45.9);for(const d of [1,-1]){l(18.2,-51.8+d*.4,18.2,-51.8+d*3);put(F,k.ext(k.shape([[-.7,0],[.7,0],[0,1.4*d]][d>0?'slice':'reverse']()),.04,m.WHT,0),18.2,-51.8+d*3,.26)}
 put(F,G([k.ring(2.8,2.5,.05,m.WHT)],[k.ring(1.7,1.4,.05,m.WHT)],[k.cyl(.7,.05,m.WHT)],[rect(.35,3.2,.05,m.WHT),0,-1.8]),28,-50.1,.26);put(F,lamp('PUSH',9),28,-55.4,.22);t('PREVIEW',28,-58.8);
 /* ---- memory card ---- */
 part('cardl',put(F,rect(2,4.2,.1,m.WHT),-39.4,-84.7,.25),{zoom:1.8});t('SDXC',-31.4,-102.8,{w:700},2.6);put(F,k.ext(k.shape([[-1.5,-1],[1.5,-1],[1.5,.4],[.9,1],[-1.5,1]]),.04,m.WHT,0),-32.1,-111.2,.26);put(F,k.ext(k.shape([[1,-.9],[1,.9],[-1,0]].reverse()),.04,m.WHT,0),-32.1,-108.4,.26);
 {const d=G([k.ext(sq(8,42.2,.6),.4,m.RIM,.1)],[k.ext(sq(7.6,41.8,.7),4.8,m.EDGE,.7)],[rb(5.8,3,.6,.4,m.KN,.2),0,19,4.6]);part('slot',put(F,d,-39.9,-109.9,.2),{zoom:3})}
 /* ---- iris lever: three curved strips, the middle one moves with the lever ---- */
 {const g=new T.Group;put(F,g,24.1,-89.8,.2);put(g,k.frame(39.6,53.7,.8,2.2,3,m.KN),0,0,0);put(g,k.ext(sq(35.6,49.3,.8),.2,m.HOLE,.02),0,0,0);
  const D=dull('#1c1d1f',{roughness:.5,envMapIntensity:.3}),dr=(x0,x1,r)=>{const P=[],n=36;for(let i=0;i<=n;i++){const y=-24.2+48.4*i/n,z=Math.max(.5,Math.sqrt(29.3*29.3-y*y)-18-r);P.push([[x0,y,.3],[x0+.5,y,z],[x1-.5,y,z],[x1,y,.3]])}return R.skin(P,D,{lim:.8})};
  g.add(dr(-17.4,-8.1,0));g.add(dr(8.1,17.4,0));
  const L=G([dr(-6.9,6.9,.7)],[rb(12.6,11.8,11.5,1.4,D,.3),0,0,10.2]);part('iris',put(g,L,0,0,0),{zoom:2.6,at:[0,18,8]});
  const K=G([lz([[8,20.2],[16.9,20.2],[17.5,20.7],[17.5,25],[17,25.6],[16.6,25.7],[16.6,26.4],[17,26.7],[17.3,28],[16.9,58.5],[16.3,61.6],[14.6,63.8],[12.4,64.4],[12.2,64.1],[7.3,64.1]],m.KN,.8)]);
  const I=new T.InstancedMesh(new T.BoxGeometry(.7,.75,4),m.KN,72),q=new T.Matrix4;for(let i=0;i<72;i++){const a=i/72*2*PI;q.makeRotationZ(a);q.setPosition(Math.cos(a)*17.35,Math.sin(a)*17.35,22.9);I.setMatrixAt(i,q)}K.add(I);
  put(K,k.ring(12.2,7.2,.2,R.RINGM),0,0,64.05);for(let i=0;i<11;i++){const a=-PI/2+(i+1)*PI/6;put(K,k.cyl(.45,.06,m.WHT,{seg:16}),Math.cos(a)*8.6,Math.sin(a)*8.6,64.25)}put(K,rb(1.5,2.6,.1,.6,m.HOLE,.02),0,-10.9,64.25);
  const sc=screw(2.1,STEEL,.4);sc.rotation.y=PI/2;put(K,sc,17,0,30);part('mped',put(g,K,0,0,0),{turn:1,zoom:3,at:[0,0,60]});
  part('prev',put(g,G([lz([[7.2,63.9],[7.2,64.5],[6.6,64.8],[5.8,64.6],[5.6,63.6],[5.3,63.6]],m.RIM,.8)],[lz([[5.3,63.6],[5.3,65],[4.9,65.3],[.001,65.3]],m.KN,.8)],[rect(.9,2.8,.05,m.WHT),0,2.3,65.32])),{press:1,zoom:1.8,at:[0,0,65]})}
 /* ---- connectors on the ledge behind the upper buttons, facing up; print reads from behind ---- */
 {const C=new T.Group;C.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));C.position.set(0,61.8,0);M.add(C);
  const N={n:[0,-.53,.85],zoom:2.4,az:0,el:.42},at=(o,x,z,h=.42)=>put(C,o,-x,z,h),W={color:'#22262a',w:500};
  put(C,k.ext(sq(90.6,44.2,1),.4,ZN,.05),0,22.3);
  put(C,plate(rc([[-27.6,44.3,1],[45.2,44.3,1],[45.2,19.5,1.2],[14,19.5,3],[7,14.5,2],[-7.3,14.5,1.2],[-7.3,23,1],[-9.4,29.6,2],[-14.5,33.8,2],[-20,34.8,1],[-27.6,34.8,1.4]].reverse(),4),.06,PR,.01),0,0,.4);
  const lan=G([k.ring(11.4,10.2,2.4,NI)],[k.cyl(10.3,.5,DEEP)],[k.ring(10.2,9.2,1.6,m.KN)],[k.frame(14.6,11.6,1.6,1,.4,m.KN),0,1,.3],[rect(12.6,9.6,.2,DEEP),0,1,.4],[rb(9.6,5,1.8,.8,NI,.3),0,-13.8,0],[rect(5,3.4,.4,NI),0,-10.4,1.6]);
  const P=tx('PUSH',2,{color:'#22262a',w:700});P.rotation.z=PI;put(lan,P,0,-13.8,1.95);for(let i=0;i<8;i++)put(lan,rect(.5,4,1,GOLD),(i-3.5)*1.15,2.6,.6);put(lan,rect(4.2,1.8,1.2,m.KN),0,6.6,.6);
  for(const s of [-1,1]){put(lan,rect(1.6,2.6,1.2,NI),s*6.6,1.4,.6);put(lan,G([k.cyl(1.5,.4,m.RIM)],[k.cyl(1.05,.5,dull('#2c5a3f'))]),s*7,-14.1,0)}
  part('lan',at(lan,20,22),N);at(screw(2.7,m.BLKS,1),10.1,12.1);at(screw(2.7,m.BLKS,1),29.9,31.9);part('gnd',at(screw(4.2,NI,2),-31.5,12),N);part('ccu',at(R.ccu(),-15,11),N);part('preview',at(G([k.ext(sq(33,11.8,4.6),.3,ZN,.05)],[R.dsub9(),0,0,.3]),-15,28.3),N);
  for(const s of [-1,1])at(screw(2.4,NI,1),s*40.5,5.2);
  at(tx('LAN',2.5,W),20,37.5,.5);at(tx('PREVIEW',2.5,W),-15,37.5,.5);at(tx('CCU',2.5,W),-3.9,16.8,.5);at(tx('SIGNAL',2.3,W),-38.3,31,.5);at(tx('GND',2.3,W),-38.1,27.6,.5);
  const BL=dull('#22262a');at(G([rect(4.6,.35,.05,BL)],[rect(.35,2.8,.05,BL),0,1.4],...[-2,0,2].map(x=>[(()=>{const q=rect(.35,2,.05,BL);q.rotation.z=-.5;return q})(),x-.5,-.9])),-37.7,22.8,.47)}
};
window.RP250_VIEWS={hero:{n:'Overview',az:-24,el:12,d:19,t:[0,-.1,0]},front:{n:'Front',az:0,el:0,d:18,t:[0,-.1,0]},upper:{n:'Upper buttons and paint',az:0,el:5,d:8.2,t:[0,2.2,.4]},lower:{n:'Values and iris',az:0,el:5,d:9.6,t:[0,-1.9,.4]},conn:{n:'Connections',az:180,el:76,d:6.2,t:[0,1.8,-.6]},rear:{n:'Rear',az:180,el:6,d:19,t:[0,-.1,0]}};
