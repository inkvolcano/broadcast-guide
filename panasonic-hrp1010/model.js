/* Panasonic AK-HRP1010, 3D model in millimetres at 1:40. Every place is measured in the maker's drawing (ak-hrp1010_cad.pdf): x from the middle, y from the middle of the panel up, z from the rear plate out.
   Colours, and which buttons are lit, follow the maker's product photo.
   window.RP10_OLD makes the AK-HRP1000 of it: same case and places, other prints, red lock buttons, a larger screen and other connectors. */
window.RP1010_BUILD=k=>{const OLD=!!window.RP10_OLD,R=ROP_TOOLS(k),{T,m,mt,put,tx,sq,btn,trap,dial,scale,seven,matrix,lamp,line,rb,rect,plate,rc,G,screw,lz,NI,STEEL,dull,PI,DEEP,CAP}=R;
 const M=new T.Group;M.scale.setScalar(1/40);M.position.set(0,0,-.9);k.scene.add(M);
 const on=(o,x=0,y=0,z=0)=>put(M,o,x,y,z),part=(id,o,p={})=>k.part(id,o,{n:[0,0,1],...p});
 const side=(pts,w,mm,x=0)=>{const b=k.ext(k.shape(pts.map(([y,z])=>[y,z])),w,mm,.5);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));return on(b,x-w/2,0,0)};
 /* ---- case ---- */
 side([[-177.5,0],[109.7,0],[109.7,44],[-177.5,44]],101,m.BODY);side([[109.7,32],[177,32],[177,44],[109.7,44]],101,m.BODY);
 side([[-177.5,44],[-177.5,52.4],[177.3,52.4],[177.3,44]],101.4,m.BODY);side([[-177.5,52.4],[-177.5,54.8],[62.5,54.8],[124.6,65.8],[177.3,65.8],[177.3,52.4]],101.8,m.BODY);
 for(const s of [-1,1])for(const y of [80,-5,-90]){const g=G([k.ring(7.3,6.9,.15,m.EDGE)],[k.cyl(6.9,.05,m.RIM)],[screw(3.6,m.BLKS,1.3)]);g.rotation.y=s*PI/2;on(g,s*50.5,y,34.6)}
 {const g=G([rb(62.4,25,.15,1,m.EDGE,.03),0,159.4],[rb(62.4,25,.15,1,m.EDGE,.03),0,132.5],[screw(2.9,m.BLKS,1),42,126.6],[screw(2.9,m.BLKS,1),-42,126.6]);g.rotation.y=PI;on(g,0,0,32)}
 /* rack brackets, 2 mm thick */
 const brk=(s)=>{const g=new T.Group,f=R.holed([[-51,0],[51,0],[51,15.2,2.2],[-51,15.2,2.2]],[[[-2.5,5.4,2.5],[2.5,5.4,2.5],[2.5,10.4,2.5],[-2.5,10.4,2.5]]],2,m.BODY);g.add(f);put(g,k.box(102,2,23,m.BODY),0,1,-9.5);
  const u=G([screw(2.9,m.BLKS,1),-37,0],[screw(2.9,m.BLKS,1),37,0],[k.cyl(1.6,.05,m.HOLE),0,0,.02]);u.rotation.x=-PI/2;put(g,u,0,2,-14);if(s<0)g.rotation.z=PI;return part('bracket',on(g,0,s>0?177.3:-177.8,53),{zoom:2})};brk(1);brk(-1);
 /* ---- printed sheets ---- */
 const TOPF=new T.Group;put(M,TOPF,0,0,65.8);const F=new T.Group;put(M,F,0,0,54.8);const LF=new T.Group,al=Math.atan(11/62.1);LF.position.set(0,93.55,60.35);LF.rotation.x=al;M.add(LF);
 const sheet=(g,x0,y0,x1,y1,mm,z=0,r=.01,d=.3)=>put(g,k.ext(sq(x1-x0,y1-y0,r),d,mm,.04),(x0+x1)/2,(y0+y1)/2,z);
 sheet(TOPF,-49.6,125.8,46.6,175.8,m.DARK,0,1);sheet(TOPF,46.4,125.8,49.8,175.8,m.STRIP,0,.6);sheet(F,-49.6,-176.8,46.6,61.2,m.DARK,0,1);sheet(F,46.4,-176.8,49.8,61.2,m.STRIP,0,.6);
 put(TOPF,plate([[-49.6,125.8,1],[46.6,125.8],[46.6,152.9],[32.6,152.9,1],[32.6,140.7],[-49.6,140.7]],.06,m.GREY,.01),0,0,.3);
 put(F,plate([[-49.6,33.9],[-20.9,33.9],[-17.8,36],[17.8,36],[20.9,33.9],[46.6,33.9],[46.6,61.2],[-49.6,61.2,1]],.06,m.GREY,.01),0,0,.3);
 sheet(F,-49.6,-84.5,46.6,-33.2,m.GREY,.3,.01,.06);
 sheet(TOPF,-45.9,152.5,-18.9,161.5,m.MINT,.3,.5,.07);sheet(F,-34.9,-173,-20.2,-160,m.MINT,.3,.5,.07);
 const P=(g,z=.42)=>({t:(s,x,y,h=3.45,o)=>put(g,tx(s,h*.74,o),x,y,z),l:(x0,y0,x1,y1,w=.3)=>put(g,line(w,x0,y0,x1,y1),(x0+x1)/2,(y0+y1)/2,.32),b:(id,c,x,y,o)=>part(id,put(g,btn(c,o),x,y,.3),{press:1,zoom:2.2}),d:(x,y,c='#e4e7e8')=>put(g,k.cyl(.95,.06,dull(c),{seg:24}),x,y,.33),o:(x,y)=>put(g,k.ring(1,.72,.06,m.WHT),x,y,.33)});
 const A=P(TOPF),B=P(F),GU={guard:true},dk={color:'#12211d'};
 A.t(OLD?'AK-HRP1000':'AK-HRP1010',34,169,4);
 [['head','white',1],['vf','white',1],['bars','white'],['ref','green',1],['white','amber'],['black','amber'],['setup','amber',1]].forEach(([i,c,g],n)=>A.b(i,c,-38.9+13*n,162,g?GU:{}));
 A.t('HEAD',-38.9,157.2,3.45,dk);A.t('VF',-25.9,157.2,3.45,dk);A.t('POWER',-32.4,154.2,3.45,dk);A.t('BARS',-12.8,157.2);A.t('TEST',-12.8,154.2,3.45,{color:'#7fd0ba'});A.t('REF.',.1,157.2);A.t('RECALL',.1,154.2);A.t('WHITE',13.1,157.2);A.t('BLACK',26.1,157.2);A.t('SET UP',39.1,157.2);A.t('AUTO',26.1,154.2);A.l(8.3,154.3,20.3,154.3);A.l(31.8,154.3,45.1,154.3);
 [['chara','green','CHARA'],['matrix','white','MATRIX'],['skin','white','SKIN DTL'],['drs','white','DRS'],['bgam','white','B.GAMMA'],['assign','white','ASSIGN'],['astat','white','ASSIGN\nSTATUS']].forEach(([i,c,s],n)=>{A.b(i,c,-38.9+13*n,149);s.split('\n').forEach((q,j)=>A.t(q,-38.9+13*n,144.2-3*j))});
 for(let i=0;i<5;i++){A.b('n15','white',-32.4+14.3*i,136);A.t(String(i+1),-32.4+14.3*i,131.3);if(i<4)A.l(-30.7+14.3*i,131.4,-20.4+14.3*i,131.4)}A.b('cmode','amber',39.1,136);A.o(29.6,131.2);A.d(29.6,128.1,'#e9a321');A.t('CONTROL',38.8,131.3);A.t('MODE',36.2,128.1);
 /* ---- touch panel ---- */
 {const c=Math.cos(al),Y=y=>(y-93.55)/c;put(LF,k.ext(sq(88.6,53.3,1.4),.5,m.GLASS,.1),-2.3,Y(94.8),0);const s=k.screen(OLD?76:77,OLD?47.5:43.6,OLD?960:945,(g,w,h,st)=>ROP_LCD.draw(g,w,h,st));part('lcd',put(LF,G([s,0,0,.02]),.1,Y(94.7),.52),{n:[0,-al,1],zoom:2.6})}
 /* ---- dials and menu buttons ---- */
 for(let i=0;i<4;i++)part('dials',put(F,G([k.cyl(5.8,.5,m.RIM)],[dial(5.5,5.2,12.6)]),-37.4+25*i,53.7,.2),{turn:1,zoom:2.4});
 B.b('exit','white',-25.9,41);B.b('undo','green',.1,41,GU);B.b('menu','white',26.1,41);B.t('EXIT',-25.9,36.3);B.t('UNDO',-11.5,41);B.t('MENU',26.1,36.3);
 B.t('SCENE FILE',-6.9,34);part('scon',put(F,lamp('ON',8,3),13.1,34,.36));
 B.b('spage','amber',-38.9,25);for(let i=0;i<5;i++)B.b('scene','white',-25.9+13*i,25);B.b('store','red',39.1,25,GU);
 B.d(-38.9,29.4,'#e9a321');B.o(-38.9,20.3);[6,7,8].forEach((n,i)=>{B.t(String(n),-25.9+13*i,29.7);B.l((i?-23.7+13*(i-1):-36.4),29.7,-28.1+13*i,29.7)});for(let i=0;i<5;i++){B.t(String(i+1),-25.9+13*i,20.4);B.l(i?-23.9+13*(i-1):-36.4,20.4,-27.9+13*i,20.4)}B.t('STORE',39.1,20.4);if(OLD){B.t('EXT1',13.1,29.7);B.t('EXT2',26.1,29.7);B.l(30.6,41,37.6,41);B.l(37.6,41,37.6,47.5)}
 B.l(-49.4,18.7,46.4,18.7);B.l(5.7,17.5,5.7,-15.4);B.l(-49.4,-16.4,46.4,-16.4);
 [['ndb',-38.9],['ccb',.1],['mgb',39.1]].forEach(([i,x])=>{part(i,put(F,trap(1),x,11,.3),{press:1,zoom:2});part(i,put(F,trap(-1),x,-2,.3),{press:1,zoom:2})});
 part('ndi',put(F,lamp('ND',8),-25.9,16.1,.36));part('cci',put(F,lamp('CC',8),-12.9,16.1,.36));part('mgi',put(F,lamp('M.GAIN',11),19.6,16.1,.36));
 part('ndd',put(F,seven(9,14,1),-25.7,4.6,.3),{zoom:2});part('ccd',put(F,seven(9,14,1),-12.7,4.6,.3),{zoom:2});part('mgd',put(F,seven(25,14,3,{dp:true}),19.7,4.6,.3),{zoom:2});
 B.b('hbtn','white',-25.9,-10);B.b('ecc','amber',-12.9,-10);B.b('var','white',19.6,-10);B.t('HEAD',-25.9,-14.7);B.t('ECC',-12.9,-14.7);B.t('VAR',19.6,-14.7);
 part('shd',put(F,seven(33,14,4),-26.7,-24.5,.3),{zoom:2});B.b('shon','white',.1,-24);B.b('sync','amber',13.1,-24);B.t('ON',.1,-28.7);B.t('SYNC',13.1,-28.7);B.t('SHUTTER',6.6,-31.4);part('shb',put(F,trap(-1),26,-24,.3),{press:1,zoom:2});part('shb',put(F,trap(1),39.1,-24,.3),{press:1,zoom:2});
 /* ---- paint knobs ---- */
 const paint=(id,x,y,c,n)=>{const g=G([scale(6.5,c)],[dial(4.9,4.4,12.6,{n:40,mark:'tri'}),0,0,.1]);part(id,put(F,g,x,y,.36),{turn:1,zoom:2.2});if(n)B.t(n,x,y-8.6)};
 [[-34.4,'#c81f24','R'],[-11.4,'#4fae98','G'],[11.6,'#1478b8','B']].forEach(([x,c,n])=>{paint('gain',x,-42,c,n);paint('blk',x,-64,c,n)});paint('dtl',34.6,-42,'#0a0b0c');B.t('DTL',24.4,-42);
 B.l(-34.4,-52,-29.4,-52);B.t('GAIN',-24.4,-52);B.l(-19.6,-52,11.6,-52);B.l(-34.4,-74,-30.4,-74);B.t('BLACK',-24.6,-74);B.l(-18.8,-74,11.6,-74);
 B.b('flare','white',-24.4,-78,GU);B.b('plock',OLD?'red':'amber',1.6,-78,GU);B.d(-30.9,-82.8);B.t('FLARE',-24.3,-82.8);B.t('PAINT LOCK',1.6,-82.8);
 part('camsel',put(F,lamp('CAM SEL',11),34.6,-52.5,.36));B.t('ASSIGN',34.6,-56.3);part('sel',put(F,G([k.cyl(5.8,.5,m.RIM)],[dial(5.5,5.2,12.6)]),34.6,-64,.36),{turn:1,zoom:2.2});B.t('SELECT(PUSH 1 SEC)',32.4,-71.4,3);
 [['temp','TEMP',29.6,-74.6],['syni','SYNC',39.6,-74.6],['mflr','MFLR',29.6,-79.5],['user','USER',39.6,-79.5]].forEach(([i,s,x,y])=>part(i,put(F,lamp(s,8),x,y,.36)));
 /* ---- camera number, iris, pedestal ---- */
 part('tally',put(F,matrix(22,22,8),-33.7,-98,.3),{zoom:2.2});part('alm',put(F,lamp('ALM',8),-38.9,-112.4,.36));part('opt',put(F,lamp('OPT',8),-28.9,-112.4,.36));
 part('irisd',put(F,seven(25,14,3),-2.4,-95,.3),{zoom:2.2});B.t('IRIS',7.1,-104);part('ext',put(F,lamp('EXT',8),-11.4,-106.5,.36));part('dext',put(F,lamp('D.EXT',8),-1.4,-106.5,.36));
 B.b('auto','white',-12.5,-115,GU);B.b('relat','white',2.5,-115,GU);B.t('AUTO',-12.5,-119.7);B.t('RELATIVE',2.5,-119.7);
 B.b('ilock',OLD?'red':'amber',-27.5,-123.4,GU);B.b('mlock',OLD?'red':'amber',-27.5,-136.4,GU);B.t('IRIS',-27.5,-128.2);B.t('M.PED',-27.5,-141.2);B.t('LOCK',-33.3,-131.3);B.l(-36,-123.5,-34.2,-123.5);B.l(-36,-123.5,-36,-128.8);B.l(-36,-133.7,-36,-136.6);B.l(-36,-136.6,-34.2,-136.6);
 B.b('close','white',-12.5,-130,GU);B.t('CLOSE',-12.5,-134.9);
 const small=(id,y)=>{const g=G([k.ring(3.6,3.2,.3,m.RIM)],[dial(3.3,3.1,3.4,{n:32,mark:'line'})]);part(id,put(F,g,2,y,.3),{turn:1,zoom:1.8});B.l(2,y+3.9,2,y+7.2);for(const s of [-1,1])put(F,k.cyl(.38,.1,m.WHT,{seg:16}),2+s*3.1,y-3.7,.3)};small('sense',-128.8);small('coarse',-144.8);B.t('SENSE',2,-135);B.t('CLOSE OPEN',1.8,-151);B.t('COARSE',2,-154.2);
 part('mpedd',put(F,seven(25,14,3),-19.8,-151.5,.3),{zoom:2.2});B.t('M.PED',-11.7,-160.4);
 B.t('PANEL',-27.5,-161.9,3.45,dk);B.t('ACTIVE',-27.5,-171.3,3.45,dk);B.b('pact','green',-27.5,-166.5,GU);B.b('call','red',-12.5,-166.5);B.b('prev','white',2.5,-166.5);B.t('CALL',-12.5,-171.3);B.t('PREVIEW',2.5,-171.3);
 B.t('IRIS',17.5,-86.7);B.t('M.PED',27.6,-86.7);for(const [y,d] of [[-90,1],[-95,-1]]){put(F,rect(.35,3.2,.05,m.WHT),17.6,y-d*.4,.32);put(F,k.ext(k.shape([[-.7,0],[.7,0],[0,1.5*d]][d>0?'slice':'reverse']()),.05,m.WHT,0),17.6,y+d*1.2,.32)}
 put(F,G([k.ring(2.7,2.35,.06,m.WHT)],[k.ring(1.6,1.25,.06,m.WHT)],[k.cyl(.6,.06,m.WHT)],[rect(.35,2.8,.05,m.WHT),0,-2]),27.6,-91,.32);put(F,lamp('PUSH',9,2.9),27.6,-96.2,.34);B.t('PREVIEW',27.6,-99.5);
 /* ---- memory card ---- */
 B.t('SD',-42.6,-117.6,4.2,{w:700});B.t(OLD?'HC':'XC',-42.9,-120,3.2,{w:700});part('cardl',put(F,rect(1.8,4,.1,m.WHT),-42.9,-124.2,.32));
 {const g=G([k.ext(sq(8.4,42.5,1),.6,m.RIM,.2)],[k.ext(sq(7.2,41,.8),1.5,m.EDGE,.5)],[rb(5.8,2.4,.6,.4,m.KN,.2),0,18.6,1.3],[rb(6.4,3.4,2.6,.6,m.EDGE,.5),0,-18.4,0]);part('slot',put(F,g,-43.5,-149,.3),{zoom:2})}
 /* ---- iris lever: dome, slot and knob ---- */
 {const g=new T.Group;put(F,g,27.6,-137.4,0);g.add(k.ext(sq(33.4,72.2,4),1.6,m.KN,.4));const D=[],r=69.8,n=30,z=y=>Math.sqrt(r*r-y*y)-(r-10.2);for(let i=0;i<=n;i++){const y=-35+70*i/n;D.push([[-14,y,1.2],[-13.2,y,Math.max(1.4,z(y))],[13.2,y,Math.max(1.4,z(y))],[14,y,1.2]])}g.add(R.skin(D,dull('#08090a',{roughness:.55,envMapIntensity:.15}),{lim:.8}));
  const S=[],w=y=>4.7*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,Math.abs(y)-20)/4.7,2)));for(let i=0;i<=40;i++){const y=-24.7+49.4*i/40;S.push([[-w(y),y,z(y)+.12],[w(y),y,z(y)+.12]])}g.add(R.skin(S,m.HOLE,{lim:.9}));
  for(const [x,y] of [[-12.5,32],[12.5,32],[-12.5,-32],[12.5,-32]])put(g,screw(2.6,m.BLKS,1),x,y,2.2);
  part('torq',put(g,G([k.cyl(2.4,.9,STEEL)],[k.box(.6,3.8,.1,m.HOLE),0,0,.92]),0,30,3.1),{zoom:1.6});
  const L=new T.Group;put(g,L,0,0,10);L.add(k.cyl(3.1,8.5,mt('#8b8f93',{metalness:.7,roughness:.4})),put(new T.Group,lz([[5.4,7.3],[5.4,8],[16,8],[16.5,8.6],[16.5,11.4],[16,12],[9,12]],m.KN,.8)));part('iris',L,{zoom:3.2,at:[0,0,10]});part('iris',G([k.cyl(.1,.1,DEEP)]));
  const K=G([k.cyl(8.9,1.2,m.RIM),0,0,12],[lz([[8,13],[15,13],[15.2,13.5],[14.35,45.8],[13.8,47.2],[12.3,47.7],[12.2,47.3],[7.1,47.3]],m.KN,.8)],[k.ring(12.1,7.1,.25,R.RINGM),0,0,47.2],[lz([[7,46.8],[7,48.2],[6.3,48.6],[5.6,48.4],[.001,48.1]],m.RIM,.8)],[k.cyl(.45,.1,m.WHT,{seg:16}),-2,-3.5,48.3]);
  for(let i=0;i<10;i++){const a=PI/2+(i-(0))*2*PI/11*1;if(i==0||1)put(K,k.cyl(.42,.06,m.WHT,{seg:16}),Math.cos(PI/2-(i-4.5)*30*PI/180+0)*8.5,Math.sin(PI/2-(i-4.5)*30*PI/180)*8.5,47.46)}
  const sc=screw(2,STEEL,.6);sc.rotation.x=PI/2;put(K,sc,0,-14.95,17);part('mped',put(L,K,0,0,0),{turn:1,zoom:3,at:[0,0,47]})}
 /* ---- connectors on the ledge behind the display, facing up ---- */
 {const C=new T.Group;C.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));C.position.set(0,109.7,0);M.add(C);/* here x = to the left seen from the front, y = z of the panel, z = up */
  const N={n:[0,-.53,.85],zoom:2.4,az:0,el:.2},at=(o,x,z,h=.2)=>put(C,o,-x,z,h),W={color:OLD?'#26292c':'#dfe2e4'},X=OLD?[-31,-13.6,19,36]:[-30.6,-13.5,0,26.6],LM=OLD?dull('#26292c'):m.WHT;
  put(C,k.ext(sq(100,31.5,1),.3,OLD?mt('#b9c0c4',{metalness:.3,roughness:.5,envMapIntensity:.5}):m.EDGE,.05),0,16);
  part('lan',at(G([k.frame(16.6,13.8,3,.8,.4,NI)],[rect(15,12.2,.3,DEEP)],...[...Array(8)].map((_,i)=>[rect(.5,4.5,1.4,R.GOLD),(i-3.5)*1.2,-1.6,.3]),[rect(4.4,2,2.4,dull('#2e8f58')),-5,4.6,.3],[rect(4.4,2,2.4,dull('#a68c1e')),5,4.6,.3]),X[0],18.2),N);
  part('gnd',at(screw(4.2,NI,3),X[1],6.6),N);part('ccu',at(R.ccu(),X[2],OLD?16.6:17),N);part('preview',at(OLD?G([k.ring(5.5,4.3,2.2,NI)],[k.ring(4.2,3.5,5.6,NI)],[k.cyl(3.4,1.2,m.KN)],...[[-1.2,1.2],[1.2,1.2],[-1.2,-1.2],[1.2,-1.2]].map(([x,y])=>[k.cyl(.4,4.2,R.GOLD,{seg:16}),x,y,.8])):R.dsub9(),X[3],OLD?16.6:18.7),N);
  for(const s of [-1,1])at(screw(2.7,OLD?NI:m.BLKS,1),s*46,5.9,.3);
  at(tx('LAN',3,W),X[0],OLD?28.7:29.6,.36);at(tx('CCU',3,W),X[2],OLD?27.5:28.8,.36);at(tx('PREVIEW',3,W),X[3],OLD?27.5:28.8,.36);at(tx('SIGNAL',2.7,W),X[1],23.7,.36);at(tx('GND',2.7,W),X[1],20.3,.36);
  at(G([rect(4.6,.35,.05,LM)],[rect(.35,3,.05,LM),0,1.5],...[-2,0,2].map(x=>[(()=>{const b=rect(.35,2,.05,LM);b.rotation.z=-.5;return b})(),x-.5,-.9])),X[1],14.3,.36);}
};
window.RP1010_VIEWS={hero:{n:'Overview',az:-24,el:12,d:19.5,t:[0,-.35,0]},front:{n:'Front',az:0,el:0,d:19,t:[0,-.35,0]},upper:{n:'Upper buttons and screen',az:0,el:4,d:7,t:[0,2.9,.4]},mid:{n:'Middle',az:0,el:4,d:7,t:[0,-.1,.3]},lower:{n:'Lower part',az:0,el:4,d:7,t:[0,-3.1,.3]},conn:{n:'Connections',az:180,el:52,d:5.6,t:[0,2.9,-.5]},rear:{n:'Rear',az:180,el:6,d:19.5,t:[0,-.35,0]}};
