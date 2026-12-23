/* Riedel SimplyLive replay controllers RC-200 and RC-10. 1 unit = 40 mm. RC_MODEL('200'|'10') returns the build function.
   Positions are pixels of Riedel's top drawings ("RC-200 Layout" 1669 px wide, "RC-10 Layout" 1804 px wide). The rear of the RC-200 follows Riedel's photo of the cables.
   Riedel gives no dimensions. The scale comes from the sockets on that photo: the width works out at about 210 mm.
   State from the working copy (rc-sim.js): s.L = {keyId: 'red'|'green'|'white'|'blue'|'amber'}, s.bar = T-bar speed 0 to 100, s.jog = turns of the jog wheel. */
const RC_KEYS={
 200:{w:1669,h:2000,key:118,sm:80,
  big:[...['F1','F2','F3','F4','F5','F6','F7','GOTO','LAST CUE','MARK'].map((t,i)=>[['f1','f2','f3','f4','f5','f6','f7','goto','lastcue','mark'][i],'',t,[113,273,435,594,755,915,1075,1236,1396,1556][i],191]),
   ...[...'ABCDEF'].map((t,i)=>['p'+t.toLowerCase(),'',t,[113,243,401,531,691,821][i],573]),...[...'ABCDEF'].map((t,i)=>['v'+t.toLowerCase(),'',t,[113,243,401,531,691,821][i],749]),
   ['pgm1','SPEED','PGM 1',1076,573],['pgm2','FX','PGM 2',1236,573],['pgm12','CH ANGLE','PGM 1+2',1396,573],['replays','AUX CLIP','REPLAYS',1556,573],['live','ALL LIVE','LIVE',1139,749],['play','FAST JOG','PLAY',1336,749],['prv','PAGE','PRV CTL',1496,749],
   ['plist','LOOP','PLIST',659,1000],['browse','CUT','BROWSE',659,1129],['in','INSERT','IN',659,1258],['out','INSERT|AFTER','OUT',659,1387],['take','EXTEND','TAKE',659,1516],['talk','','TALK',822,1641]],
  small:[['esc','ESC',92,396,1],['shift','SHIFT',207,355,1],...[322,436,550,665,779,893,1007,1121,1236,1350].map((x,i)=>['c'+(i+1),String(i+1),x,396,0]),['clear','CLEAR',1464,355,1],['enter','ENTER',1578,396,1]],
  jog:[1219,1267,322,258,232,176],bar:[292,1210,1706,392,124,43],strip:[23,112,1650,270],halo:[1482,498,1632,648],plate:[558,904,1633,1219,1269,364,[741,902,1563]],mark:['RC-200',1558,1895]},
 10:{w:1804,h:2000,key:128,sm:85,
  big:[...[...'ABCDEF'].map((t,i)=>['p'+t.toLowerCase(),'F'+(i+1),t,[115,264,409,558,706,853][i],437]),['pgm1','SPEED','PGM 1',1085,437],['pgm2','FX','PGM 2',1284,437],['pgm12','GOTO','PGM 1+2',1483,437],['mark','LAST CUE','MARK',1683,437],['live','AUX CLIP','LIVE',1188,628],['play','FAST JOG','PLAY',1402,628],['prv','PAGE','PRV CTL',1600,628],
   ['plist','LOOP','PLIST',705,920],['browse','CUT','BROWSE',705,1059],['in','INSERT','IN',705,1198],['out','INSERT|AFTER','OUT',705,1337],['take','EXTEND','TAKE',705,1476]],
  small:[['esc','ESC',94,178,0],['shift','SHIFT',218,136,1],...[342,466,590,714,838,963,1087,1211,1334,1458].map((x,i)=>['c'+(i+1),String(i+1),x,178,0]),['clear','CLEAR',1582,136,1],['enter','ENTER',1707,178,1]],
  jog:[1317,1191,349,279,250,190],bar:[218,963,1512,364,133,38],plate:[599,797,1586,1316,1191,395],mark:['RC-10',1682,1884]}};
/* which record of the guide a key belongs to */
const RC_ID=(id,dev)=>/^c\d/.test(id)?'clips':/^f\d/.test(id)?'fkeys':/^p[a-f]$/.test(id)?'pcam':/^v[a-f]$/.test(id)?'vcam':id;
window.RC_KEYS=RC_KEYS;window.RC_MODEL=dev=>k=>{
 const R=RIEDEL(k),{T,S,b,put,body,steel,cyl,ring,flat,lathe,ext,rrs}=R,G=RC_KEYS[dev],u=210/G.w,W=210,D=G.h*u,H=55,ink=o=>{o.userData.ink=1;return o},ns=o=>{o.traverse(q=>{q.receiveShadow=false});return o};
 for(const [x,y,z,q] of [[2,4,-9,.35],[1,-9,2,.2]]){const l=new T.DirectionalLight('#ffffff',q);l.position.set(x,y,z);k.scene.add(l)}
 const CASE=body('#1f2529'),PLATE=body('#333b40'),DARKP=body('#181d20'),BLACK=body('#0a0b0c'),HOLE=body('#030404'),BEIGE=body('#a9a49b'),KEYB=body('#1a1b1d');
 const basic=c=>{const m=new T.MeshBasicMaterial({color:c,toneMapped:false});m.color.convertSRGBToLinear();return m},LIT={red:'#ff4a45',green:'#4be04b',white:'#ffffff',blue:'#58a0ff',amber:'#ffb03a'},OFF='#dde0e6',set=(m,c)=>m.color.set(c).convertSRGBToLinear();
 const box=(w,h,d,r,m,v=.3)=>{const o=k.rbox(w*S,h*S,d*S,r*S,m,v*S);return o};
 const f=k.face(null,'top',0,H/2*S,0),P=(x,y)=>[x*u-W/2,D/2-y*u];
 /* case: a closed box; its height is not known */
 const c=new T.Group;k.scene.add(c);const bx=k.rbox(W*S,D*S,H*S,1.5*S,CASE,.8*S);bx.rotation.x=-Math.PI/2;k.put(c,bx,0,-H/2*S,0);for(const x of [-1,1])for(const z of [-1,1]){const ft=cyl(8,4,BLACK);ft.rotation.x=Math.PI/2;k.put(c,ft,x*(W/2-18)*S,-H/2*S,z*(D/2-18)*S)}ns(c);
 k.part('body',c,{zoom:12,at:[1.9,H/2*S,-D/2*S*.8],n:[0,1,.6]});
 const sheet=(sh,z,m)=>put(f,ink(flat(ext(sh,.12,m,0))),[0,0],z),sq=(a,q)=>{const s=new T.Shape,X=x=>(x*u-W/2)*S,Y=y=>(D/2-y*u)*S,[x0,y0,x1,y1]=a;s.moveTo(X(x0+q),Y(y0));s.lineTo(X(x1-q),Y(y0));s.quadraticCurveTo(X(x1),Y(y0),X(x1),Y(y0+q));s.lineTo(X(x1),Y(y1-q));s.quadraticCurveTo(X(x1),Y(y1),X(x1-q),Y(y1));s.lineTo(X(x0+q),Y(y1));s.quadraticCurveTo(X(x0),Y(y1),X(x0),Y(y1-q));s.lineTo(X(x0),Y(y0+q));s.quadraticCurveTo(X(x0),Y(y0),X(x0+q),Y(y0));return s};
 if(G.strip)sheet(sq(G.strip,14),0,PLATE);if(G.halo)sheet(sq(G.halo,14),0,PLATE);
 {const [x0,y0,y1,cx,cy,r,nt]=G.plate,s=new T.Shape,X=x=>(x*u-W/2)*S,Y=y=>(D/2-y*u)*S,q=14;s.moveTo(X(x0+q),Y(y0));s.lineTo(X(cx),Y(y0));for(let i=0;i<=40;i++){const a=Math.PI/2-i/40*Math.PI;s.lineTo(X(cx+Math.cos(a)*r),Y(cy-Math.sin(a)*(i<20?cy-y0:y1-cy)))}
  if(nt){s.lineTo(X(nt[1]+q),Y(y1));s.quadraticCurveTo(X(nt[1]),Y(y1),X(nt[1]),Y(y1-q));s.lineTo(X(nt[1]),Y(nt[2]+q));s.quadraticCurveTo(X(nt[1]),Y(nt[2]),X(nt[1]-q),Y(nt[2]));s.lineTo(X(nt[0]+q),Y(nt[2]));s.quadraticCurveTo(X(nt[0]),Y(nt[2]),X(nt[0]),Y(nt[2]+q));s.lineTo(X(nt[0]),Y(y1-q));s.quadraticCurveTo(X(nt[0]),Y(y1),X(nt[0]-q),Y(y1))}
  s.lineTo(X(x0+q),Y(y1));s.quadraticCurveTo(X(x0),Y(y1),X(x0),Y(y1-q));s.lineTo(X(x0),Y(y0+q));s.quadraticCurveTo(X(x0),Y(y0),X(x0+q),Y(y0));sheet(s,0,PLATE)}
 /* large keys: a clear cap over a white label that lights up */
 const kw=G.key*u,clear=body('#b7bcc6',{roughness:.2});
 for(const [id,a,t,x,y] of G.big){const g=new T.Group,lm=basic(OFF);g.add(flat(box(kw+.9,kw+.9,.25,1,HOLE,0)));k.put(g,box(kw,kw,6.4,1.3,clear,.7),0,0,.1*S);const lab=ink(flat(box(kw-2.6,kw-2.6,.12,.8,basic('#fff'),0)));lab.material=lm;k.put(g,lab,0,0,6.5*S);
  k.put(g,ink(flat(k.box((kw-3.4)*S,.16*S,.04*S,basic('#8d929a')))),0,0,6.68*S);
  const tx=(q,yy)=>k.put(g,k.text(q,{h:1.62*S,color:'#15171a',w:600}),0,yy*S,6.78*S);tx(t,-2.7);const up=a.split('|');if(a)up.length>1?(tx(up[0],4),tx(up[1],1.8)):tx(a,2.8);
  const d=s=>set(lm,LIT[s?.L?.[id]]||OFF);k.screens.push(d);d();k.part(RC_ID(id),put(f,g,P(x,y),0),{zoom:3.2,press:1})}
 /* small keys with one light */
 const sw=G.sm*u;for(const [id,t,x,y,li] of G.small){const g=new T.Group,m=li?BEIGE:KEYB,lm=basic('#54575a');g.add(flat(box(sw+.8,sw+.8,.25,.8,HOLE,0)));k.put(g,ext(rrs(sw,sw,1.2),3,m,.3),0,0,.1*S);k.put(g,ext(rrs(sw-1.6,sw-1.6,1.4),3.2,m,.7),0,0,2.9*S);const o=ink(flat(cyl(1.1,.12,basic('#fff'))));o.material=lm;k.put(g,o,0,0,6.1*S);
  const d=s=>set(lm,LIT[s?.L?.[id]]||(li?'#6d6a64':'#4a4d50'));k.screens.push(d);d();const pt=RC_ID(id);k.part(pt,put(f,g,P(x,y),0),{zoom:3.2,press:1});R.text(f,t,P(x,y+67*(G.key/118)),2.9,{c:'#c9cdd0',z:.08,w:600})}
 /* jog wheel */
 {const [x,y,r0,r1,r2,r3]=G.jog.map((v,i)=>i<2?v:v*u);put(f,ink(flat(cyl(r0,.14,DARKP))),P(x,y),.13);const g=new T.Group;g.add(ring(r1,r2+.4,3,body('#8c0f0c')));g.add(cyl(r2+.6,2.4,BLACK,{seg:72}));g.add(lathe([[r2,1.5],[r2,15],[r2-.8,17],[r2-2.6,18],[r3+2.6,18],[r3+.6,17.2],[r3-.6,15.6],[0,14.8]],body('#1b1c1e'),72));k.part('jog',put(f,g,P(x,y),.2),{zoom:5});const d=s=>{g.rotation.z=-(s?.jog||0)*.35};k.screens.push(d)}
 /* T-bar: a lever in a slot with a round metal handle across it */
 {const [x,y0,y1,w,h,sl]=G.bar,L=(y1-y0)*u;put(f,flat(k.box(sl*u*S,L*S,.2*S,HOLE)),P(x,(y0+y1)/2),.05);const g=new T.Group,al=k.mat('#6c6f72',{metalness:.7,roughness:.4,envMapIntensity:.6}),hb=h*u/2,hw=w*u/2;g.add(k.put(new T.Group,k.box(3.4*S,8*S,30*S,BLACK),0,0,15*S));for(const s of [-1,1]){const q=lathe([[0,0],[hb-.8,0],[hb,.8],[hb,hw-3.2],[hb-.8,hw-2.4],[0,hw-2.4]],al,44);q.rotation.y=s*Math.PI/2;k.put(g,q,s*2.2*S,0,33*S)}const rg=cyl(hb+.3,4.4,BLACK,{seg:44});rg.rotation.y=Math.PI/2;k.put(g,rg,-2.2*S,0,33*S);
  const o=put(f,g,P(x,0),0),d=s=>{const v=s?.bar??0;o.position.y=(D/2-(y1-24-(y1-y0-48)*v/100)*u)*S};k.screens.push(d);d();k.part('tbar',o,{zoom:5})}
 R.text(f,G.mark[0],P(G.mark[1],G.mark[2]),2.8,{c:'#c9cdd0',z:.08,w:600});
 /* rear, only drawn where a photo shows it */
 if(dev=='200'){const r=k.face(null,'right',0,0,-D/2*S),Q=(x,y)=>[W/2-x,y],add=(id,g,x,y,z)=>k.part(id,put(r,g,Q(x,y),0),{zoom:3.6,...z}),Y=-10;
  {const g=new T.Group;g.add(flat(ext(rrs(50,24,5),2,BLACK,.3)));k.put(g,R.iec(27.7,20.5),0,0,1.2*S);for(const s of [-1,1])k.put(g,cyl(2,.4,steel),s*20.5*S,0,2*S);add('mains',g,29,Y)}
  add('eth',(()=>{const g=new T.Group;g.add(R.rj(16,14,1));return g})(),109,Y);
  {const g=new T.Group;g.add(k.box(14.4*S,6.8*S,.6*S,steel));k.put(g,flat(k.box(12.6*S,5*S,.2*S,HOLE)),0,0,.3*S);k.put(g,k.box(11*S,1.7*S,.8*S,body('#e8eaec')),0,.9*S,.4*S);add('usb',g,137,Y)}
  {const g=new T.Group;g.add(flat(ext(R.poly([[-7.6,2.8],[7.6,2.8],[7.6,-.6],[5.6,-2.8],[-5.6,-2.8],[-7.6,-.6]]),.6,steel,0)));k.put(g,flat(ext(R.poly([[-6.9,2.2],[6.9,2.2],[6.9,-.4],[5.2,-2.2],[-5.2,-2.2],[-6.9,-.4]]),.1,HOLE,0)),0,0,.6*S);k.put(g,flat(k.box(10.6*S,1*S,.3*S,body('#26292c'))),0,.2*S,.8*S);add('hdmi',g,182,Y)}
  for(const x of [86,94])put(r,flat(cyl(1,.15,HOLE)),Q(x,Y+3),.02);const vm=HOLE;for(let i=0;i<7;i++){const o=flat(ext(rrs(2,9,1),.1,vm,0));o.rotation.z=.25;put(r,o,Q(168+i*5.8,8),.02)}put(r,ink(flat(ext(rrs(80,9,.4),.08,basic('#cfd3d8'),0))),Q(103,9),.02);for(const x of [36,102,173])put(r,R.scw(2.4),Q(x,20),0);ns(r)}
};
