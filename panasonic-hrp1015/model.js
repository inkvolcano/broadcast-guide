/* Panasonic AK-HRP1015, 3D model in millimetres at 1:36. Every place is measured in the maker's drawing (ak-hrp1015_cad.pdf): x from the middle, y from the middle between the brackets up, z from the rear plate out.
   Colours follow the maker's product photos. The lamps are off, as in those photos. */
window.RP1015_BUILD=k=>{const R=ROP_TOOLS(k),{T,m,mt,put,tx,sq,btn,dial,seven,matrix,line,rb,rect,plate,rc,G,screw,lz,NI,STEEL,GOLD,dull,PI,DEEP}=R;
 const lamp=(s,w)=>{const t=tx(s,2.35,{color:'#15171a',w:600}),W=new T.Box3().setFromObject(t).getSize(new T.Vector3).x;if(W>w-.7)t.scale.x*=(w-.7)/W;return G([k.ext(sq(w,3,.6),.15,m.WHT,.03)],[t,0,-.03,.17])};
 const M=new T.Group;M.scale.setScalar(1/36);M.position.set(0,0,-1);k.scene.add(M);
 const on=(o,x=0,y=0,z=0)=>put(M,o,x,y,z),part=(id,o,p={})=>k.part(id,o,{n:[0,0,1],...p}),ZN=mt('#aab3b9',{metalness:.45,roughness:.5,envMapIntensity:.5}),PR=dull('#ccd2d6',{roughness:.6,envMapIntensity:.35}),SILV=dull('#aeb4bb',{roughness:.45,envMapIntensity:.45});
 const side=(pts,w,mm)=>{const b=k.ext(k.shape(pts),w,mm,.5);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));return on(b,-w/2,0,0)};
 /* ---- case ---- */
 side([[-161.8,0],[91.1,0],[91.1,45.2],[-161.8,45.2]],81.4,m.BODY);side([[-161.8,44.7],[162,44.7],[162,56.7],[-161.8,56.7]],81.6,m.BODY);
 side([[-162,56.5],[162,56.5],[162,64.5],[-162,64.5]],82,m.BODY);side([[-162,64.5],[162,64.5],[162,77.6],[105.4,77.6],[46.2,66.5],[-162,66.5]],81.6,m.BODY);
 for(const s of [-1,1])for(const [y,z] of [[110.8,51],[26.4,41],[-29.4,41],[-98.3,41]]){const g=G([k.ring(3.3,2.9,.12,m.EDGE)],[screw(2.7,m.BLKS,1)]);g.rotation.y=s*PI/2;on(g,s*(y>91?40.8:40.7),y,z)}
 {const g=G([rb(63,25,.15,1,m.EDGE,.03),0,145.2],[rb(63,25,.15,1,m.EDGE,.03),0,117.9]);g.rotation.y=PI;on(g,0,0,44.7)}
 /* rack brackets, 2 mm thick */
 const brk=s=>{const g=new T.Group,c=[...Array(28)].map((_,i)=>[Math.cos(i/14*PI)*2.5,8.7+Math.sin(i/14*PI)*2.5]);g.add(R.holed([[-41,0],[41,0],[41,15.2,2],[-41,15.2,2]],[c],2,m.BODY));put(g,k.box(82,2,17.7,m.BODY),0,1,-8.9);
  const u=G([screw(2.7,m.BLKS,1),-30,0],[screw(2.7,m.BLKS,1),30,0],[k.cyl(1.6,.05,m.HOLE),0,0,.02]);u.rotation.x=-PI/2;put(g,u,0,2,-14.4);if(s<0)g.rotation.z=PI;return part('bracket',on(g,0,s*162.3,64.9),{zoom:2})};brk(1);brk(-1);
 /* ---- printed sheets ---- */
 const U=new T.Group;put(M,U,0,0,77.6);const F=new T.Group;put(M,F,0,0,66.5);const al=Math.atan(11.1/59.2),LF=new T.Group;LF.position.set(0,76.9,72.26);LF.rotation.x=al;M.add(LF);
 const sheet=(g,x0,y0,x1,y1,mm,z=0,r=.01,d=.4)=>put(g,k.ext(sq(x1-x0,y1-y0,r),d,mm,.04),(x0+x1)/2,(y0+y1)/2,z);
 sheet(U,-39.7,104.6,36.6,158.1,m.DARK,0,1);sheet(U,36.5,104.6,39.7,158.1,SILV,0,.6);
 put(F,plate([[-39.7,-161,1],[36.6,-161],[36.6,44.8],[-39.7,44.8,1]],.4,m.DARK,.04),0,0,0);sheet(F,36.5,-161,39.7,44.8,SILV,0,.6);
 sheet(F,-39.6,-51.4,36.5,-29.6,m.GREY,.4,.01,.06);sheet(F,-39.6,-29.1,36.5,-7.6,m.GREY,.4,.01,.06);
 const L4=.42,P=g=>({t:(s,x,y,h=3,o)=>put(g,tx(s,h*.74,o),x,y,.5),l:(x0,y0,x1,y1,w=.3)=>put(g,line(w,x0,y0,x1,y1),(x0+x1)/2,(y0+y1)/2,L4),
  b:(id,s,x,y)=>{const b=btn('white',{w:11,h:11,r:1,rim:2.4,z:3.4,rz:1}),q=s.split('\n');q.forEach((n,i)=>{const t=tx(n,2.15,{color:'#24272b',w:600}),w=new T.Box3().setFromObject(t).getSize(new T.Vector3).x;if(w>9.4)t.scale.x*=9.4/w;put(b,t,0,(q.length-1)*1.65-i*3.3,3.42)});return part(id,put(g,b,x,y,.4),{press:1,zoom:2.2})},
  s:(id,x,y)=>part(id,put(g,btn('white',{w:5,h:5,r:.8,rim:2.2,z:2.9,rz:1}),x,y,.4),{press:1,zoom:2}),
  p:(id,s,x,y,w=7)=>part(id,put(g,lamp(s,w,3),x,y,.45),{zoom:1.8})});
 const A=P(U),B=P(F);
 A.t(window.HRP15_NAME||'AK-HRP1015',24.3,154.8,3.5);
 [['plock','PANEL\nLOCK'],['auto','AUTO'],['bars','BARS'],['tally','TALLY\nCALL']].forEach(([i,s],n)=>A.b(i,s,-28.5+19*n,145));
 [['ref','REF.\nRECALL'],['files','FILES'],['setup','SETUP'],['airis','AUTO\nIRIS']].forEach(([i,s],n)=>A.b(i,s,-28.5+19*n,127));
 for(let i=0;i<5;i++)A.s('fn',-30+15*i,112.1);
 /* ---- display ---- */
 {put(LF,k.ext(sq(79.5,49.8,.6),1.1,m.GLASS,.35),0,0,0);const s=k.screen(73.6,45.7,960,(g,w,h,st)=>ROP15_LCD.draw(g,w,h,st));part('lcd',put(LF,s,0,.2,1.13),{n:[0,-al,1],zoom:2.4})}
 /* ---- menu dials and menu buttons ---- */
 for(let i=0;i<3;i++)part('mdials',put(F,G([k.cyl(5.9,.4,m.RIM)],[dial(5.6,5.1,11.8)]),-25+25*i,36.6,.4),{turn:1,zoom:2.4});
 [['gain','GAIN'],['sht','SHT'],['color','COLOR'],['filter','FILTER']].forEach(([i,s],n)=>B.b(i,s,-28.5+19*n,18.9));
 [['gamma','GAMMA'],['flare','FLARE'],['knee','KNEE'],['dtl','DTL']].forEach(([i,s],n)=>B.b(i,s,-28.5+19*n,.9));
 /* ---- adjustment dials: coloured ring, seven level lights, knob ---- */
 const seg=dull('#c9cdd2',{roughness:.5,envMapIntensity:.35}),arc=(a0,a1,r0,r1)=>{const p=[];for(let i=0;i<=8;i++){const a=a0+(a1-a0)*i/8;p.push([Math.cos(a)*r1,Math.sin(a)*r1])}for(let i=8;i>=0;i--){const a=a0+(a1-a0)*i/8;p.push([Math.cos(a)*r0,Math.sin(a)*r0])}return k.ext(k.shape(p),.12,seg,.02)};
 for(const [id,y] of [['kup',-18.4],['klo',-40.4]])[['#8e0a10',-25],['#23806a',0],['#08568f',25]].forEach(([c,x])=>{part(id,put(F,dial(5.6,5.1,12.6),x,y,.5),{turn:1,zoom:2.2});put(F,k.ring(6.9,5.7,.12,dull(c,{roughness:.6,envMapIntensity:.3})),x,y,.46);
  const g=new T.Group;for(let i=-3;i<=3;i++)g.add(arc(PI/2-i*.6-.21,PI/2-i*.6+.21,7.5,10));part('lvl',put(F,g,x,y,.46),{zoom:2.2})});
 [['GAIN',-13.5],['TEMP',-4.5],['GAMMA',4.5],['SKIN',13.5]].forEach(([s,x])=>B.p('sel1',s,x,-26.8));[['PED',-9],['FLARE',0],['B.GAM',9]].forEach(([s,x])=>B.p('sel2',s,x,-48.8));
 /* ---- value display ---- */
 [['alm','ALM',-33],['opt','OPT',-24],['ext','EXT',-12],['dext','D.EXT',-3]].forEach(([i,s,x])=>B.p(i,s,x,-53.8));
 part('valdisp',put(F,seven(32.8,14,4,{p:8.05,s:4}),-18,-64.3,.4),{zoom:2.2});
 B.p('ndi','ND',-33,-74.8);B.p('cci','CC',-24,-74.8);B.p('irisi','IRIS',-7.5,-74.8,16);[['gaini','GAIN',-33],['pedi','PED',-24],['shti','SHT',-12],['synci','SYNC',-3]].forEach(([i,s,x])=>B.p(i,s,x,-80.8));
 B.b('disp','DISP',-28.5,-93);B.s('up',-10,-90.4);B.s('down',-10,-106.4);B.t('UP',-10,-96.1);B.t('(FREE)',-10,-99.4);B.t('DOWN',-10,-112.1);B.t('(CHARA)',-10,-115.4);
 B.p('locki','LOCK',-22,-106.4);B.l(-21.6,-90.4,-13.8,-90.4);B.l(-19.1,-90.4,-19.1,-103.8);B.l(-19.1,-109.3,-19.1,-123.3);B.l(-19.1,-123.3,-15.9,-123.3);
 part('sel',put(F,G([k.cyl(5.9,.4,m.RIM)],[dial(5.6,5.1,11.8)]),-10,-123.3,.4),{turn:1,zoom:2.2});['LOCK','PUSH','1SEC.'].forEach((s,i)=>B.t(s,-20.6,-126.1-3.3*i,3,{w:700}));B.p('sel','SEL',-10,-132.8);
 part('num',put(F,matrix(22,22,8),-10,-147.2,.4),{zoom:2.2});
 /* ---- memory card ---- */
 B.t(window.HRP15_NAME?'SDHC':'SDXC',-32.6,-103,3,{w:700});part('cardl',put(F,rect(2,4,.1,m.WHT),-32.8,-108.6,.42),{zoom:1.8});
 {const g=G([k.ext(sq(9.9,42.6,.6),.3,m.RIM,.1)],[k.ext(sq(8,41.6,.7),4.2,m.EDGE,.7)],[rb(5.6,2.6,.7,.4,m.KN,.2),0,18.9,4]);part('slot',put(F,g,-34,-134.3,.4),{zoom:3})}
 /* ---- iris lever: same module as in the AK-HRP1010 ---- */
 B.b('irel','IRIS\nRELATIVE',20.5,-59);B.t('ADJUST PUSH 1SEC.',20.5,-67.7,3.1,{w:700});B.b('prev','PREVIEW',20.5,-151);
 {const g=new T.Group;put(F,g,20.5,-105.9,.4);g.add(k.ext(sq(33.4,72.4,4),1.6,m.KN,.4));const D=[],r=69.8,n=30,z=y=>Math.sqrt(r*r-y*y)-(r-10.2);for(let i=0;i<=n;i++){const y=-35+70*i/n;D.push([[-15,y,1.2],[-14.2,y,Math.max(1.4,z(y))],[14.2,y,Math.max(1.4,z(y))],[15,y,1.2]])}g.add(R.skin(D,dull('#08090a',{roughness:.55,envMapIntensity:.15}),{lim:.8}));
  const S=[],w=y=>4.7*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,Math.abs(y)-20)/4.7,2)));for(let i=0;i<=40;i++){const y=-24.7+49.4*i/40;S.push([[-w(y),y,z(y)+.12],[w(y),y,z(y)+.12]])}g.add(R.skin(S,m.HOLE,{lim:.9}));
  for(const x of [-12.5,12.5])for(const y of [32,-32])put(g,screw(2.6,m.BLKS,1),x,y,2.2);
  part('torq',put(g,G([k.cyl(2.4,.9,STEEL)],[k.box(.6,3.8,.1,m.HOLE),0,0,.92]),0,30,3.1),{zoom:1.6});
  const L=new T.Group;put(g,L,0,0,9.9);L.add(k.cyl(3.1,8.5,mt('#8b8f93',{metalness:.7,roughness:.4})),lz([[5.4,7.3],[5.4,8],[16,8],[16.5,8.6],[16.5,11.4],[16,12],[9,12]],m.KN,.8));part('iris',L,{zoom:3.2,at:[0,0,10]});
  const K=G([k.cyl(8.9,1.2,m.RIM),0,0,12],[lz([[8,13],[15,13],[15.2,13.5],[14.35,45.8],[13.8,47.2],[12.3,47.7],[12.2,47.3],[7.1,47.3]],m.KN,.8)],[k.ring(12.1,7.1,.25,R.RINGM),0,0,47.2],[lz([[7,46.8],[7,48.2],[6.3,48.6],[5.6,48.4],[.001,48.1]],m.RIM,.8)],[k.cyl(.45,.1,m.WHT,{seg:16}),-2,-3.5,48.3]);
  for(let i=0;i<11;i++){const a=PI/2-(i-5)*PI/6;put(K,k.cyl(.42,.06,m.WHT,{seg:16}),Math.cos(a)*8.5,Math.sin(a)*8.5,47.46)}
  const sc=screw(2,STEEL,.6);sc.rotation.x=PI/2;put(K,sc,0,-14.95,17);part('mped',put(L,K,0,0,0),{turn:1,zoom:3,at:[0,0,47]})}
 /* ---- connectors on the ledge behind the display, facing up; print reads from behind ---- */
 {const C=new T.Group;C.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));C.position.set(0,91.1,0);M.add(C);
  const N={n:[0,-.53,.85],zoom:2.4,az:0,el:.42},at=(o,x,z,h=.42)=>put(C,o,-x,z,h),W={color:'#22262a',w:500};
  put(C,k.ext(sq(80.6,44.2,1),.4,ZN,.05),0,22.3);
  put(C,plate(rc([[-27.2,44,1],[39.2,44,1],[39.2,19.2,1.2],[13,19.2],[6,19.2,1.5],[4,14.6,1.5],[-7.3,14.6,1.5],[-7.3,24,1],[-9.5,31,1],[-15,34.6,1.5],[-27.2,34.9,1.2]].reverse(),4),.06,PR,.01),0,0,.4);
  const lan=G([k.ring(11.6,10.4,2.4,NI)],[k.cyl(10.5,.5,DEEP)],[k.ring(10.4,9.4,1.6,m.KN)],[k.frame(14.6,11.6,1.6,1,.4,m.KN),0,1,.3],[rect(12.6,9.6,.2,DEEP),0,1,.4],[rb(8.6,5.4,1.8,.8,NI,.3),0,-14,0],[rect(5,3.4,.4,NI),0,-10.6,1.6],[tx('PUSH',2,{color:'#22262a',w:700}),0,-14,1.95]);
  for(let i=0;i<8;i++)put(lan,rect(.5,4,1,GOLD),(i-3.5)*1.15,2.6,.6);put(lan,rect(4.2,1.8,1.2,m.KN),0,6.6,.6);for(const s of [-1,1]){put(lan,rect(1.6,2.6,1.2,NI),s*6.6,1.4,.6);put(lan,G([k.cyl(1.5,.4,m.RIM)],[k.cyl(1.05,.5,dull(s>0?'#3c7a55':'#8a7a35'))]),s*7,-14.8,0)}
  lan.children[7].rotation.z=PI;part('lan',at(lan,20.1,23.4),N);at(screw(2.7,m.BLKS,1),10.2,12.8);at(screw(2.7,m.BLKS,1),30,32.6);
  part('gnd',at(screw(4.1,NI,2.6),-27.5,12.8),N);{const l=G([rb(5,3.4,.5,.4,STEEL,.1),9.3,0],[plate([[3.4,-3.2],[7,-1.7],[7,1.7],[3.4,3.2]],.4,STEEL,.05),0,0],[k.ring(4.6,3.6,.4,STEEL)]);at(l,-27.5,12.8)}
  part('ccu',at(R.ccu(),-11,11),N);part('preview',at(G([k.ext(sq(33,11.8,5.5),.3,ZN,.05)],[R.dsub9(),0,0,.3]),-10.5,28.9),N);
  for(const s of [-1,1])at(screw(2.5,m.BLKS,1),s*36,4.9);
  at(tx('LAN',2.5,W),20.4,37.1,.5);at(tx('PREVIEW',2.5,W),-9.6,37,.5);at(tx('CCU',2.5,W),.8,17.2,.5);at(tx('SIGNAL',2.3,W),-32,31.4,.5);at(tx('GND',2.3,W),-30.6,27.6,.5);
  const BL=dull('#22262a');at(G([rect(4.6,.35,.05,BL)],[rect(.35,2.8,.05,BL),0,1.4],...[-2,0,2].map(x=>[(()=>{const b=rect(.35,2,.05,BL);b.rotation.z=-.5;return b})(),x-.5,-.9])),-28.6,21.9,.47)}
};
window.RP1015_VIEWS={hero:{n:'Overview',az:-24,el:12,d:19.5,t:[0,-.1,0]},front:{n:'Front',az:0,el:0,d:18.5,t:[0,-.1,0]},upper:{n:'Upper buttons and display',az:0,el:6,d:7.2,t:[0,2.9,.4]},mid:{n:'Middle',az:0,el:4,d:7,t:[0,-.2,.3]},lower:{n:'Lower part',az:0,el:4,d:7.4,t:[0,-2.8,.3]},conn:{n:'Connections',az:180,el:76,d:5.6,t:[0,2.6,-.5]},rear:{n:'Rear',az:180,el:6,d:19.5,t:[0,-.1,0]}};
