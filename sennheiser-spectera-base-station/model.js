/* Spectera Base Station and Base Station ZMAN. Sizes and hole positions from Sennheiser's drawing 591066 (483.2 x 44 x 372.5 mm); the small parts are measured in the front and back
   product photos (0.127 mm for each dot). z = 0 is the plane of the rack ears; the front panel stands 5.85 mm in front of it and the back 312.1 mm behind it. */
function buildBS(k,id){
 const U=.02,N=SN(k,U),T=k.T,z=id=='zman',g=k.group(null,0,0,0);g.scale.setScalar(U);k.put(g,new T.Group,0,0,0);
 const M=(c,o={})=>k.mat(c,{roughness:.8,metalness:.15,envMapIntensity:.32,...o}),body=M('#1f2122'),pan=M('#2d2f31'),fin=M('#26282a'),dk=M('#0e0f10'),gl=M('#040505',{roughness:.2,envMapIntensity:.5}),met=M('#b9bdbf',{metalness:.65,roughness:.35,envMapIntensity:.8}),w='#e9ecec';
 const OZ=153;/* shift so that the box turns around its middle */
 const P=k.group(g,0,0,OZ),FZ=5.85,BZ=-312.1,X1=x=>-242.5+x*.126,X2=x=>-.5+x*.126,Y=y=>22.9-y*.1276;
 const part=(p,id,o,x,y,zz,q={})=>{k.put(p,o,x,y,zz);return k.part(id,o,{zoom:4,n:[0,0,1],...q})};
 /* case */
 k.put(P,k.rbox(424.4,43,312.1,1,body,.5),0,0,BZ);
 {const s=k.rbox(424.4,43.4,FZ-.2,1.2,pan,.5);k.put(P,s,0,0,.1)}
 /* side slots */
 {const im=[];const q=k.rbox(2.6,13.5,.4,1.3,'#040404',.01);for(const e of [1,-1]){const s=k.group(P,e*212.3,0,-150);s.rotation.y=e*Math.PI/2;const o=new T.Group;for(let i=0;i<36;i++)for(const y of [8.6,-8.6]){const c=q.clone();c.position.set(-129+i*7.35,y,0);o.add(c)}for(const x of [-138,136])k.put(o,N.screw(2.6,'#5a5e60'),x,0,.1);s.add(o)}}
 /* side plates with handles at both ends, and the ears */
 {const o=new T.Group,rr=(s,x,y,X,Z,r)=>{const p=new T.Path;p.moveTo(x+r,y);p.lineTo(X-r,y);p.quadraticCurveTo(X,y,X,y+r);p.lineTo(X,Z-r);p.quadraticCurveTo(X,Z,X-r,Z);p.lineTo(x+r,Z);p.quadraticCurveTo(x,Z,x,Z-r);p.lineTo(x,y+r);p.quadraticCurveTo(x,y,x+r,y);s.holes.push(p)};
  for(const e of [1,-1]){const s=new T.Shape;const a=-339.4,b=33.1,r=7;s.moveTo(a+r,-22);s.lineTo(b-r,-22);s.quadraticCurveTo(b,-22,b,-22+r);s.lineTo(b,22-r);s.quadraticCurveTo(b,22,b-r,22);s.lineTo(a+r,22);s.quadraticCurveTo(a,22,a,22-r);s.lineTo(a,-22+r);s.quadraticCurveTo(a,-22,a+r,-22);rr(s,a+5,-17,-319,17,4);rr(s,-309,-17.6,-3,17.6,2);rr(s,9,-17,b-5,17,4);
   const m=k.ext(s,6,M('#1b1d1e'),.7),h=new T.Group;h.add(m);h.rotation.y=-Math.PI/2;h.position.x=e>0?218.2:-212.2;o.add(h);
   const q=k.shape([[212.5,22],[226,22],[238,21.4],[241.6,19],[241.6,-19],[238,-21.4],[226,-22],[212.5,-22]]);for(const y of [15.875,-15.875]){const p=new T.Path,c=232.85;p.absarc(c+1.75,y,3.6,-Math.PI/2,Math.PI/2);p.absarc(c-1.75,y,3.6,Math.PI/2,Math.PI*1.5);q.holes.push(p)}
   const ear=new T.Group;ear.add(k.ext(q,3.4,M('#1b1d1e'),.4));if(e<0)ear.rotation.y=Math.PI;ear.position.z=e<0?.2:-3.2;o.add(ear)}
  P.add(o);k.part('ears',o,{zoom:24,n:[0,0,1]})}
 const F=k.group(P,0,0,FZ),B=k.group(P,0,0,BZ);B.rotation.y=Math.PI;
 const t=(f,s,x,y,h,o={},zz=.12)=>N.t(f,s,x,y,zz,h,{color:w,w:500,...o});
 /* left block with headphones */
 {const o=new T.Group;o.add(k.ring(5.2,4.5,.8,M('#070707')));k.put(o,k.ring(4.6,3.3,.9,met),0,0,0);k.put(o,k.cyl(3.25,.1,'#030303'),0,0,.25);k.put(o,k.box(1,3.4,.1,'#77797a'),-.4,0,.4);part(F,'phones',o,-197.2,0,0,{zoom:3.4})}
 {const o=N.knob(5.4,10.7,'#1c1e1f',{n:44,cap:'#3b3e40',mark:Math.PI/2});part(F,'vol',o,-175.2,-.9,0,{zoom:3.4})}
 t(F,'HEADPHONES',-197.2,Y(260),1.55,{w:700});t(F,'VOLUME',-175.2,Y(260),1.55,{w:700});
 /* fan cover: 5 mm in front of the panel */
 const gx0=X1(652),gx1=X2(217),gc=(gx0+gx1)/2,gw=gx1-gx0;
 {const o=k.group(F,gc,0,0),h=40.4;
  const cov=new T.Group;o.add(cov);k.put(cov,k.box(gw-6,h-5,.6,'#040404'),0,0,.4);const fr=k.frame(gw-2.4,h-2,5,3.2,1.6,fin);cov.add(fr);
  for(let i=0;i<7;i++)k.put(cov,k.rbox(gw-(i&&i<6?13:7),1.75,4.6,.8,fin,.35),i&&i<6?-3.6:0,Y(64+i*38.8),.3);
  {const l=k.group(cov,X2(190)-gc,0,.6);l.add(k.rbox(4.5,21.2,3.6,.6,fin,.3));k.put(l,k.rbox(2,18.6,.3,.4,dk,.05),0,0,3.6)}
  k.extra('cover',cov,true);
  const in_=new T.Group;o.add(in_);k.put(in_,k.box(gw-3,h-3,.4,M('#a9adaf',{metalness:.4})),0,0,.2);const q=k.rbox(9.2,3.2,.3,1.6,'#050505',.01);for(let r=0;r<7;r++)for(let c=0;c<15;c++){const m=q.clone();m.position.set(-79+c*11.1+(r%2)*5.5,15-r*5,.42);if(Math.abs(m.position.x)<84)in_.add(m)}k.extra('cover',in_);
  k.part('fan',o,{zoom:11,n:[0,0,1]})}
 /* shoulder between the block and the cover */
 {const s=k.ext(k.shape([[0,0],[-7,0],[-1,3.6],[0,3.8]]),41.5,pan,.2);s.rotation.x=Math.PI/2;k.put(F,s,gx0+.6,20.75,-.1)}
 /* black glass */
 const cx=(X2(217)+X2(1657))/2;k.put(F,k.rbox(X2(1657)-X2(217),37.2,.5,1.2,gl,.12),cx,0,0);k.put(F,k.frame(X2(1672)-X2(217),40.4,.9,.9,1.6,fin),cx+.8,0,0);
 {const o=new T.Group;o.add(k.frame(65,25.2,.5,1.4,1.4,M('#121314')));const s=k.screen(61.9,21.7,1818,(c,W,H,q)=>spDraw(c,W/SPW,q.v?q:SPBS(z).state()));k.put(o,s,0,0,.25);part(F,'display',o,77.64,0,.5,{zoom:6})}
 {const o=new T.Group;o.add(k.cyl(2.8,.3,dk));const l=N.led(2.5,s=>s.led?s.led.main:'green',{off:'#5c5f61'});k.put(o,l,0,0,.25);part(F,'led',o,130.1,6.9,.5,{zoom:2.4})}
 {const o=N.knob(8.8,16.7,'#17191a',{n:64,cap:'#35383a'});part(F,'jog',o,146.1,0,.5,{zoom:4,press:1.2});const p=[];for(let i=0;i<=16;i++){const a=Math.PI-.72+i*1.44/16;p.push([146.1+11*Math.cos(a),11*Math.sin(a),.62])}k.put(F,k.cable(p,.12,k.mat(w)),0,0,0);k.put(F,k.cyl(.65,.1,w),135.1,0,.62);for(const e of [1,-1])k.put(F,k.ext(k.shape([[-1.1,e*.9],[.9,e*1],[.6,e*-1]]),.08,k.mat(w),0),138.1,e*7.7,.6)}
 {const o=new T.Group;o.add(k.cyl(4,.5,M('#1c1d1e')));k.put(o,k.cyl(3.6,.8,M('#0a0b0b')),0,0,.3);const i=k.group(o,0,0,1.15);N.power(i,0,0,0,1.5,'#f2f2f2');part(F,'power',o,192.5,0,.5,{zoom:2.6,press:.5})}
 t(F,'SPECTERA',X2(1419),Y(304),1.75,{w:400},.62);
 /* ---- back ---- */
 k.put(B,k.box(420,42,.6,M('#141516')),0,0,0);k.put(B,k.box(424.4,2.6,1.6,pan),0,20.6,.6);
 const bx=(x0,x1,y0=40,y1=330)=>N.box(B,x0,Y(y1),x1,Y(y0),.34,w,1.4,.28),bt=(s,x,y,h=2.6,o={})=>t(B,s,x,Y(y),h,o,.36),scr=(p,x,y,r=2)=>k.put(p,N.screw(r,'#c4c8ca'),x,y,.3);
 bx(X1(309),X1(911));bx(X1(921),X1(1732));bx(X1(1741),X1(1876));bx(X1(1885),X2(177));bx(X2(186),X2(505),173,330);bx(X2(516),X2(931));
 bt('~100-240V 50/60Hz, max. 70W x2',X1(611),72,2.7);bt('PSU 1',X1(455),309,3);bt('PSU 2',X1(765),309,3);
 for(const [i,x] of [[1,455],[2,765]]){const o=new T.Group;o.add(k.frame(32.6,24.8,.3,1.5,3,k.mat('#d5d9da')));k.put(o,k.rbox(29.6,21.8,1.4,1.6,M('#151617'),.4),0,0,0);const s=k.shape([[-12.4,8.4],[12.4,8.4],[12.4,-4],[8,-8.6],[-8,-8.6],[-12.4,-4]]);k.put(o,k.ext(s,.2,k.mat('#020202'),0),0,0,1.45);for(const [a,b] of [[-6.9,2.2],[6.9,2.2],[0,-1.6]])k.put(o,k.box(1.9,4,4.5,met),a,b,3.2);part(B,'psu'+i,o,X1(x),Y(189),.35,{zoom:5})}
 const lan=(ic)=>{const o=new T.Group;o.add(k.ring(11.2,9.6,2.2,met));k.put(o,k.cyl(9.7,.3,'#070808'),0,0,0);k.put(o,k.ring(9.6,9.1,1.2,M('#26282a')),0,0,.2);const j=N.rj45(13.4,11);k.put(o,j,0,-1.2,.35);k.put(o,k.rbox(10.4,5,2.6,1.6,M('#c9cdcf',{metalness:.4}),.3),0,14.2,0);k.put(o,k.box(5.5,4.5,2.2,M('#c9cdcf',{metalness:.4})),0,10.8,1.1);N.t(o,'PUSH',0,14.3,2.65,1.8,{color:'#7f8486'});scr(o,-10,10.1,1.9);scr(o,9.8,-9.9,1.9);k.put(o,k.cyl(.9,.3,'#c9b52a'),-7,14.2,0);k.put(o,k.cyl(.9,.3,'#2fae4e'),6.7,14.2,0);return o};
 {const o=new T.Group;for(const x of [1034,1232.5,1431,1630])k.put(o,lan(),X1(x),0,0);part(B,'ant',o,0,Y(190),.35,{zoom:12})}
 bt('A',X1(1034),309,3);bt('B',X1(1191),309,3);bt('Antenna',X1(1332),309,3);bt('C',X1(1471),309,3);bt('D',X1(1630),309,3);
 for(const [i,y] of [['wcin',111],['wcout',235]])part(B,i,N.bnc(),X1(1807),Y(y),.3,{zoom:3.4});bt('in',X1(1757),58,2);bt('out',X1(1764),174,2);bt('WCLK',X1(1809),310,2.8);
 part(B,'ctrl',lan(),7.8,Y(190),.35,{zoom:5});bt('Control',X2(67),309,3);
 scr(B,X2(180),Y(66),2.4);
 {const s=[[41,[[245,288],[299,393],[403,498]]],[87,[[245,340],[350,444],[455,498]]],[120,[[193,288],[299,393],[403,498]]],[153,[[193,237],[246,340],[350,444],[455,498]]]];const o=new T.Group;for(const [y,r] of s)for(const [a,b] of r)k.put(o,k.rbox((b-a)*.126,2.9,.2,1.4,'#020202',.01),X2((a+b)/2),Y(y==41?54:y),.32);B.add(o)}
 {const o=new T.Group;for(const [a,b] of [[205,327],[362,488]]){const c=k.group(o,X2((a+b)/2),Y(251),0);c.add(k.frame(15.6,10.2,1.6,.8,.5,met));k.put(c,k.box(14,8.6,.2,'#050505'),0,0,.1);k.put(c,k.box(8,2.6,.6,M('#2c2e30')),0,-1.6,.3);for(let i=0;i<8;i++)k.put(c,k.box(.45,2.2,.2,'#b99b45'),-3.2+i*.9,-1.4,.7);k.put(c,k.box(5,1,1.5,met),0,-5,.8)}for(const x of [232,300,390,458])k.put(o,k.cyl(.8,.25,'#c9cdce'),X2(x),Y(191),0);part(B,'casc',o,0,0,.35,{zoom:5,at:[X2(345),0,0]})}
 bt('in',X2(222),309,2.7);bt('Cascade',X2(345),309,3);bt('out',X2(462),309,2.7);
 part(B,'aud1',lan(),X2(623),Y(190),.35,{zoom:5});part(B,'aud2',lan(),X2(821),Y(190),.35,{zoom:5});
 if(z){bt('pri',X2(684),88,1.9);bt('sec',X2(882),88,1.9)}else{bt('primary',X2(589),309,2.7);bt('secondary',X2(841),309,2.7)}
 /* slots */
 const S=1/(778/41.3);[[1,0],[2,339]].forEach(([n,dx])=>{const x=v=>X2(v+dx),o=k.group(B,0,0,.3);N.box(B,x(946),Y(337),x(1274),Y(42),.33,w,1.2,.26);
  const sh=k.shape([[x(950),Y(88)],[x(956),Y(84)],[x(975),Y(80)],[x(990),Y(56)],[x(1003),Y(46)],[x(1268),Y(46)],[x(1272),Y(52)],[x(1272),Y(284)],[x(1266),Y(292)],[x(1176),Y(294)],[x(1160),Y(300)],[x(1146),Y(324)],[x(1132),Y(332)],[x(952),Y(332)],[x(950),Y(326)]]),card=new T.Group;
  const blank=new T.Group,holes=(rows,p)=>{for(const [y,a,c] of rows)for(let i=0;i<c;i++)k.put(p,k.cyl(1.55,.12,'#020202'),x(a+i*34.4),Y(y),.82)};
  blank.add(k.ext(sh,.7,M('#232526'),.1));holes([[76,1036,5],[105,1019,6],[135,1002,7],[208,1002,7],[238,1019,6],[267,1036,5]],blank);N.t(blank,'SLOT',x(1070),Y(309),.85,2.9,{color:w,w:500});o.add(blank);
  card.add(k.ext(sh,.7,M('#0d0e0e'),.1));const cy=v=>[x(946)+v[0]*S,Y(42)-v[1]*S],ch=(l,r=1.6)=>{for(const v of l){const [a,b]=cy(v);k.put(card,k.cyl(r,.12,'#030303'),a,b,.82)}};N.t(card,'MADI',...cy([322,620]),.85,3,{color:w,w:500});
  if(n==1){ch([[234,74],[311,74],[392,74],[470,74],[551,74],[181,145],[268,145],[340,145],[428,145],[501,145],[588,145],[131,196],[390,215],[652,196],[141,523],[230,523],[303,523],[390,523],[463,523],[550,523],[623,523]]);for(const v of [[233,350],[545,350]]){const b=N.bnc();k.put(card,b,...cy(v),.7)}N.t(card,'out',...cy([80,458]),.85,2.2,{color:w,w:500});N.t(card,'in',...cy([700,458]),.85,2.2,{color:w,w:500})}
  else{ch([0,1,2,3,4].map(i=>[234+i*80,74]).concat([0,1,2,3,4,5].map(i=>[194+i*80,145]),[0,1,2,3,4,5,6].map(i=>[154+i*80,205]),[0,1,2,3,4,5,6].map(i=>[156+i*80,521])));const [a,b]=cy([394,345]);const c=k.group(card,a,b,.7);c.add(k.rbox(25.3,10.3,3.6,.4,M('#1b1c1d'),.2));for(const e of [-1,1]){k.put(c,k.box(9.4,7.6,.2,'#050505'),e*6.3,0,3.65);k.put(c,k.box(8,6.6,.2,M('#4d3a1a')),e*6.3,0,3.75);k.put(c,k.cyl(2.1,2,M('#8a6c3a')),e*6.3,0,3.4);k.put(c,k.cyl(.8,.1,'#1a1008'),e*6.3,0,5.42)}for(const v of [[106,390],[684,390]]){const q=N.screw(2.1,'#c4c8ca');k.put(card,q,...cy(v),.7)}N.t(card,'out',...cy([80,458]),.85,2.2,{color:w,w:500});N.t(card,'in',...cy([700,458]),.85,2.2,{color:w,w:500})}
  o.add(card);k.extra('madi'+n,blank,true);k.extra('madi'+n,card);for(const [a,b] of [[966,66],[1236,76],[966,304],[1246,313]])k.put(o,N.screw(2.2,'#c4c8ca'),x(a),Y(b),.6);bt(String(n),x(1194),322,2.7);k.part('slot'+n,o,{zoom:5,n:[0,0,1]})});
 return g}
