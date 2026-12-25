// FOR-A VTW-350HS. Scale .022 units per mm. Body 430 x 44 x 500 mm, 480 mm over the rack brackets (manual p. 18, 19).
// Places on the front are measured from the drawing on p. 8, on the rear from p. 9, lid and sides from p. 19.
const VTW_BUILD=k=>{
 const S=.022,W=430*S,H=44*S,L=500*S,Z=L/2,C='#9da1a0',INK='#25282a',HOLE='#0b0c0d',ST=k.mat('#b4babb',{metalness:.55,roughness:.4});
 const slot=(f,x,y,w,h)=>k.put(f,k.rbox(w,h,.012,Math.min(w,h)/2,HOLE,0),x,y,.002);
 // a real connector size: the kit's BNC has a hexagon of .6 across; scaled to about 14 mm
 const bnc=()=>{const g=new k.T.Group,b=k.bnc();b.scale.set(.5,.5,.62);g.add(b);return g};
 const screw=(f,x,y,r=.045)=>k.put(f,k.screw(r),x,y,.002);
 // ---- case: lid, rear plate and front plate
 const body=new k.T.Group;k.scene.add(body);
 k.put(body,k.box(W,H,L-.44,C),0,0,.0);
 k.put(body,k.box(W,H,.2,'#979b9a'),0,0,-Z+.1);k.put(body,k.box(W,H,.2,'#a5a9a8'),0,0,Z-.1);
 const top=k.face(body,'top',0,H/2,0),TX=(px)=>(px-789)/1.47*S,TY=py=>-(py-798.5)/1.47*S;
 [[517,452],[1061,452],[796,474],[705,541],[900,635],[756,902],[856,902],[705,1054],[517,1144],[789,1144],[1061,1144]].forEach(([x,y])=>k.put(top,k.screw(.055),TX(x),-TY(y)*-1,.0));
 for(const [side,s] of [['front',-1],['rear',1]]){const f=k.face(body,side,s*W/2,0,0);
  const zx=py=>(s<0?1:-1)*(py-797)/1.47*S; // py: 431 rear, 1164 front in the side drawing
  for(let i=0;i<7;i++)for(const y of [-13.5,-18,13.5].map(v=>v*S))slot(f,zx(495+i*22),y,.23,.045);
  for(const py of [559,782])k.put(f,k.cyl(.03,.008,INK),zx(py),0,.0);
  for(const y of [-10,10])screw(f,zx(450),y*S)}
 k.part('case',body,{az:-30,el:38,zoom:18,at:[0,H/2,-1],n:[0,1,0]});
 // ---- rack brackets
 for(const s of [-1,1]){const g=new k.T.Group;k.put(k.scene,g,0,0,0);
  const pts=k.shape([[-12.5*S,-H/2],[12.5*S,-H/2],[12.5*S,H/2],[-12.5*S,H/2]]);
  for(const y of [-16,16]){const h=new k.T.Path,a=2.8*S,b=3.2*S,cx=s*3.5*S;h.moveTo(cx-a,y*S-b);h.lineTo(cx+a,y*S-b);h.absarc(cx+a,y*S,b,-Math.PI/2,Math.PI/2);h.lineTo(cx-a,y*S+b);h.absarc(cx-a,y*S,b,Math.PI/2,Math.PI*1.5);pts.holes.push(h)}
  k.put(g,k.ext(pts,2.3*S,C,.005),s*(W/2+12.5*S),0,Z-2.3*S);
  k.put(g,k.box(2.3*S,H,60*S,C),s*(W/2+1.15*S),0,Z-30*S);
  const f=k.face(g,s<0?'front':'rear',s*(W/2+2.3*S),0,0),x=d=>s<0?Z-d*S:-(Z-d*S);
  for(const y of [-10,10]){screw(f,x(15.5),y*S,.07);screw(f,x(33.5),y*S,.07);k.put(f,k.cyl(.04,.006,INK),x(51.5),y*S,0)}
  k.put(f,k.cyl(.085,.004,INK),x(10.5),0,0);
  k.extra('ears',g);k.part('ears',g,{az:s*28,el:12,at:[s*(W/2+.27),0,Z],n:[0,0,1]})}
 // ---- front
 const F=k.face(null,'left',0,0,Z),X=px=>(px-849)/2.633*S,Y=py=>(348-py)/2.633*S,t=(p,s,x,y,h=.045,o={})=>k.put(p,k.text(s,{h,color:INK,...o}),x,y,.006);
 const gr=k.group(F,0,0,0),ph=Array.from({length:21},(_,i)=>i);
 for(const i of ph)for(const y of [333,371]){const cx=X(350+i*36.7),cy=Y(y);
  for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(!((r==0||r==3)&&(c==0||c==3)))k.put(gr,k.box(.052,.052,.008,HOLE),cx+(c-1.5)*.068,cy+(r-1.5)*.068,0)}
 k.part('vent',gr,{zoom:9,at:[X(700),0,0]});
 t(F,'FOR-A',X(370),Y(305),.09,{w:700});t(F,'VTW-350HS',X(1350),Y(302),.055);t(F,'VIDEO TYPEWRITER',X(1346),Y(311),.034);
 const leds={};[['pw','POWER',1191],['act','ACT',1215.5],['fan','FAN',1239.5]].forEach(([id,n,x])=>{const g=k.group(F,X(x),Y(343),0);g.add(k.cyl(.045,.03,'#3a3d3e'));leds[id]=g;k.part('led-'+id,g,{zoom:4.5});t(F,n,X(x)+(id=='pw'?.0:0),Y(330),.04)});
 k.screens.push(s=>{const set=(g,c)=>g?.traverse(m=>{if(m.isMesh){m.material.color.set(c||'#3a3d3e').convertSRGBToLinear();m.material.emissive.set(c||'#000000');m.material.emissiveIntensity=.9}});set(leds.pw,s.led?'#25d94c':0);set(leds.fan,s.led&&s.fan?'#ff2a22':0);if(rock)rock.rotation.x=s.pw?-.16:.16});
 const rs=k.group(F,X(1149.5),Y(377),0);rs.add(k.ring(.045,.03,.012,'#8f9698'));rs.add(k.cyl(.03,.008,INK));k.part('reset',rs,{zoom:4.5,press:.01});t(F,'RESET',X(1151),Y(366),.04);
 for(const [n,x] of [[1,1189.5],[2,1242]]){const g=k.group(F,X(x),Y(378),0);g.add(k.frame(.33,.155,.04,.018,.01,ST));g.add(k.box(.29,.115,.01,HOLE));k.put(g,k.box(.24,.045,.03,'#e9eceb'),0,.018,.0);k.part('usb'+n,g,{zoom:4.5});t(F,'USB '+n,X(x),Y(360),.04)}
 const pw=k.group(F,X(1322.5),Y(366),0);pw.add(k.frame(.445,.52,.05,.05,.03,'#1b1d1f'));pw.add(k.box(.36,.44,.015,HOLE));
 let rock=k.group(pw,0,0,.05);rock.add(k.rbox(.27,.36,.07,.02,'#2a2d2f'));k.put(rock,k.box(.018,.07,.01,'#e9eceb'),0,.08,.068);k.put(rock,k.ring(.035,.022,.01,'#e9eceb'),0,-.08,.066);rock.rotation.x=.16;
 k.part('power',pw,{zoom:5});t(F,'POWER',X(1324),Y(326),.04);t(F,'ON',X(1357),Y(345),.036);t(F,'OFF',X(1357),Y(381),.036);
 // ---- rear
 const R=k.face(null,'right',0,0,-Z),x=px=>(px-1031)/2.628*S,y=py=>(315-py)/2.628*S,rt=(s,px,py,h=.04,o)=>t(R,s,x(px),y(py),h,o),vt=(s,px,py,h=.034)=>{const m=t(R,s,x(px),y(py),h);m.rotation.z=Math.PI/2};
 const ac=k.group(R,x(518),y(313),0),Q=(w,h,c)=>[[-w/2,-h/2+c],[-w/2+c,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2+c,h/2],[-w/2,h/2-c]];
 ac.add(k.plate(Q(.48,.8,.1),.06,'#17191b',.01));k.put(ac,k.plate(Q(.36,.6,.09),.006,'#050606',.001),0,0,.058);
 for(const [a,b] of [[-.06,.15],[.07,0],[-.06,-.15]])k.put(ac,k.box(.1,.045,.03,ST),a,b,.06);
 k.part('ac',ac,{zoom:5.5});vt('AC100-240V 50/60Hz IN',481,315);
 k.put(R,k.box(.11,.49,.006,'#e9eceb'),x(557.5),y(293),0);vt('SER. NO.',558,297,.045);
 const gnd=k.group(R,x(552),y(357),0);gnd.add(k.cyl(.085,.05,ST));k.put(gnd,k.box(.11,.018,.01,INK),0,0,.046);k.put(gnd,k.box(.018,.11,.01,INK),0,0,.046);k.part('gnd',gnd,{zoom:4.5});
 const fan=k.group(R,x(617),y(316),0);for(let q=0;q<4;q++){const a0=q*Math.PI/2+.3,a1=a0+.98,s=new k.T.Shape;s.absarc(0,0,.4,a0,a1);s.absarc(0,0,.27,a1,a0,true);fan.add(k.ext(s,.008,HOLE,0))}
 for(const a of [575,658])for(const b of [273,359])k.put(fan,k.screw(.05),x(a)-x(617),y(b)-y(316),0);k.part('fan',fan,{zoom:6});
 // input / output plate
 k.put(R,k.rbox(1.28,.85,.02,.05,'#b0b4b3',.004),x(747.5),y(315.5),0);k.put(R,k.box(.012,.85,.004,INK),x(771),y(315.5),.02);
 for(const a of [723,771])k.put(R,k.screw(.045),x(a),y(316),.02);
 k.put(R,k.box(.4,.014,.004,INK),x(723),y(340),.02);
 for(const [id,a,b] of [['in-v',699,292],['in-k',747,292],['pgm-v2',794,292],['gen',699,340],['gen',747,340],['pgm-k2',794,340]]){const g=k.group(R,x(a),y(b),.02);g.add(bnc());k.part(id,g,{zoom:5})}
 const lt=(s,a,b,h=.036)=>k.put(R,k.text(s,{h,color:INK}),x(a),y(b),.026);lt('V',699,270);lt('K',747,270);lt('PGMV2',795,270);lt('PGMK2',795,317);lt('GENLOCK IN',728,362);
 for(const [s,a] of [['INPUT',679],['OUTPUT',819]]){const m=lt(s,a,315,.034);m.rotation.z=Math.PI/2}
 // video board
 const vb=k.plate([[x(876),y(360)],[x(1142),y(360)],[x(1142),y(275)],[x(1127),y(262)],[x(890),y(262)],[x(876),y(275)]],.02,'#b0b4b3',.004);k.put(R,vb,0,0,0);
 for(let i=0;i<24;i++)slot(R,x(893+i*9.9),y(263),.045,.05);
 for(let i=0;i<8;i++){const g=k.box(.17,.02,.004,HOLE);k.put(R,g,x(892),y(311+i*5.8),.021)}
 screw(R,x(862),y(319),.06);screw(R,x(1152),y(319),.06);
 const dvi=()=>{const g=new k.T.Group;g.add(k.rbox(.62,.21,.09,.03,ST,.01));k.put(g,k.rbox(.56,.16,.01,.02,'#e9eceb',.002),0,0,.085);for(let r=0;r<3;r++)for(let c=0;c<8;c++)k.put(g,k.box(.022,.022,.004,INK),.02+c*.03-.06+.02,(1-r)*.045,.096);
  k.put(g,k.box(.09,.012,.004,INK),-.2,0,.096);for(const a of [-1,1])for(const b of [-1,1])k.put(g,k.box(.022,.022,.004,INK),-.2+a*.03,b*.035,.096);for(const a of [-.36,.36])k.put(g,k.cyl(.05,.09,ST,{seg:6}),a,0,0);return g};
 const d1=k.put(R,dvi(),x(1085),y(292),.02);k.part('dvi',d1,{zoom:5});lt('DVI-I',1081,275);
 for(const [id,n,a] of [['pgm-v1','PGMV1',961],['pgm-k1','PGMK1',1004],['prev-v','PREV V',1047],['prev-k','PREV K',1089]]){const g=k.group(R,x(a),y(340),.02);g.add(bnc());k.part(id,g,{zoom:5});lt(n,a+1,321)}
 k.put(R,k.box(x(1104)-x(945),.008,.003,INK),x(1024.5),y(314.5),.021);const o=k.put(R,k.box(.24,.045,.002,'#b0b4b3'),x(1023),y(314),.022);lt('OUTPUT',1023,314,.034);
 for(const a of [978,1024,1067])k.put(R,k.screw(.035),x(a),y(329),.02);
 // D-subs
 for(const [id,n,a,w,p] of [['gpi','GPI/ALARM',1286,.6,15],['rs232','RS232C',1419,.4,9],['remote','REMOTE',1543,.4,9]]){const g=k.group(R,x(a),y(284),0);g.add(k.dsub(w,.23,p));
  if(id=='rs232'){for(let i=0;i<9;i++){const tt=i<5,c=tt?5:4,j=tt?i:i-5;k.put(g,k.cyl(.012,.06,k.mat('#d9b45a',{metalness:.8,roughness:.3}),{seg:8}),-(j-(c-1)/2)*.064,tt?.037:-.037,.09)}}
  k.part(id,g,{zoom:5});rt(n,a+1,264,.036)}
 for(const [a,b,n,w] of [[1217,268,7,21],[1357,268,7,18],[1480,268,5,17]])for(let i=0;i<n;i++)k.put(R,k.box(w/2.628*S,.02,.004,HOLE),x(a),y(b+i*5),0);
 for(const a of [1530,1567])for(let i=0;i<10;i++)k.put(R,k.box(.17,.02,.004,HOLE),x(a),y(305+i*5.7),0);
 // computer board
 k.put(R,k.rbox(x(1497)-x(1211),.36,.012,.01,ST,.002),x(1354),y(336),0);
 const d2=k.put(R,dvi(),x(1277),y(336),.01);k.part('dvi2',d2,{zoom:5});rt('DVI-I',1277,363,.036);
 for(const [id,n,a] of [['lan2','LAN2',1347],['lan1','LAN1',1388]]){const g=k.group(R,x(a),y(339),.012),q=[[-.13,-.0],[-.13,.09],[.13,.09],[.13,0],[.07,0],[.07,-.075],[-.07,-.075],[-.07,0]];g.add(k.plate(q,.008,HOLE,.001));for(let i=0;i<8;i++)k.put(g,k.box(.012,.05,.008,'#d9b45a'),-.084+i*.024,.06,.006);k.part(id,g,{zoom:4.5});rt(n,a,363,.036)}
 for(const [id,n,a] of [['usb4','USB4',1434],['usb3','USB3',1458]]){const g=k.group(R,x(a),y(336),.012);g.add(k.frame(.15,.33,.05,.014,.01,ST));g.add(k.box(.12,.3,.01,HOLE));k.put(g,k.box(.045,.25,.035,'#e9eceb'),.015,0,0);k.part(id,g,{zoom:4.5});rt(n,a+2,363,.036)}
};
