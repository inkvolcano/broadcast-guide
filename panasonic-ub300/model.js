/* 3D model of the Panasonic AK-UB300G. Scale: 1 unit = 30 mm, built in millimetres.
   Every position is measured from the maker's dimensioned drawing (installation guide DVQX1197WA, page 19; about 6.76 drawing points per mm). Colours and print come from the photos in the maker's brochure.
   x runs from the front (0) to the rear (160), y is up with the middle of the housing at 0, z = 0 is the middle. */
window.UB300_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,MILK,WH,rb,rect,G,tx,screw,skin,fan,bnc,rj,lz,rc,holed,plate}=t,S=6.76,PI=Math.PI;
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-80/30,0,0);k.scene.add(M);
 const Y=p=>(571.5-p)/S,X=p=>(p-117.5)/S,put=(g,o,x,y,z=0)=>k.put(g,o,x,y,z);
 const BODY=rough('#15161a','body',{roughness:.55,metalness:.2}),SIDE=rough('#33363d','side',{roughness:.45,metalness:.45}),LOUV=mt('#4b4f57',{metalness:.5,roughness:.4}),SCR=mt('#1b1c1f',{metalness:.5,roughness:.4}),GRID='#24262a';

 /* ---- centre section and top housing ---- */
 put(M,plate([[0,Y(966),2.5],[160,Y(966),2.5],[160,Y(177),2.5],[0,Y(177),2.5]],80.1,BODY,.2),0,0,-40.05);
 {const o=plate([[X(173),Y(178)],[X(175),Y(157),1],[X(195),Y(45),1.5],[X(207),Y(20),2.2],[X(488),Y(20),2.2],[X(505),Y(46),2.2],[X(1125),Y(122),2.4],[X(1135),Y(165),.8],[X(1140),Y(178)]],79.4,BODY,.3);
  o.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(p.getZ(i)-39.7)*(1-.0195*Math.max(0,p.getY(i)-Y(177))/23.2)+39.7);m.geometry.computeVertexNormals()});put(M,o,0,0,-39.7)}

 /* ---- side covers: an upper and a lower slope that meet the slightly curved middle in two curved lines ---- */
 const cr=x=>{const s=Math.pow(Math.max(0,Math.min(1,x/156)),.72);return[Y(341-67*s),Y(801+68*s)]},ym=Y(571);
 const zf=(x,y)=>{const[a,b]=cr(x);if(y>a)return 50.1+(54-50.1)*(Y(190)-y)/(Y(190)-a);if(y<b)return 50.1+(54-50.1)*(y-Y(955))/(b-Y(955));const h=(a-b)/2,q=(y-(a+b)/2)/h;return 54+1.2*(1-q*q)};
 const lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),xs0=[190,402,1114,1140].map(X);
 /* the ends of the covers lean back towards the outside */
 const ends=(x,y)=>{const z=zf(x,y),c=(z-40.2)/15*2;return x<=0?c:x>=160?160-c:x};
 const cover=()=>{const g=new T.Group,L=lin(0,1,1),patch=(x0,x1,ya,yb,ny=14,nx=8)=>{const rows=lin(x0,x1,nx).map(x=>{const xx=Math.max(.01,Math.min(159.99,x));return lin(0,1,ny).map(s=>{const y=ya(xx)+(yb(xx)-ya(xx))*s;return[ends(x,y),y,zf(xx,y)]})});g.add(skin(rows,SIDE,{lim:.985}))};
  const A=x=>cr(x)[0],B=x=>cr(x)[1],[l0,l1,g0,g1]=xs0,lt=x=>Y(365-17*(x-l0)/(l1-l0)),lb=x=>Y(779+16*(x-l0)/(l1-l0)),gt=()=>Y(307),gb=()=>Y(836);
  patch(0,160,()=>Y(190),A,6,24);patch(0,160,B,()=>Y(955),6,24);
  for(const[a,b]of[[0,l0],[l1,g0],[g1,160]])patch(a,b,A,B,24,6);patch(l0,l1,A,lt,3);patch(l0,l1,lb,B,3);patch(g0,g1,A,gt,3,2);patch(g0,g1,gb,B,3,2);
  /* top and bottom edge strips that run back to the centre section, and the two ends */
  for(const[y0,y1]of[[Y(190),Y(181)],[Y(963)-0,Y(955)]].map((v,i)=>i?[v[1],v[0]]:v))g.add(skin(lin(0,160,2).map(x=>{const e=x<=0?1.32:x>=160?158.68:x;return[[e,y0,50.1],[x,y1,40]]}),SIDE));
  for(const x of[0,160]){const xx=Math.max(.01,Math.min(159.99,x)),ys=[...lin(Y(190),cr(xx)[0],5),...lin(cr(xx)[0],cr(xx)[1],22).slice(1),...lin(cr(xx)[1],Y(955),5).slice(1)];const r=ys.map(y=>[ends(x,y),y,zf(xx,y)]);g.add(skin([r,ys.map(y=>[x,y,40])],SIDE))}
  /* recesses: louvres in front, a narrow upright groove at the rear */
  const well=(x0,x1,ta,ba,d,m)=>{const o=[[x0,ba(x0)],...lin(ba(x0),ta(x0),12).map(y=>[x0,y]),...lin(ta(x1),ba(x1),12).map(y=>[x1,y]),[x0,ba(x0)]];g.add(skin([o.map(([x,y])=>[x,y,zf(x,y)]),o.map(([x,y])=>[x,y,54-d])],m));g.add(fan(o.map(([x,y])=>[x,y,54-d]),[(x0+x1)/2,ym,54-d],m))};
  well(l0,l1,lt,lb,3,'#0c0d0f');well(g0,g1,gt,gb,1.6,'#121317');
  const w=(l1-l0-2.4)/5;for(let i=0;i<5;i++){const x=l0+1.9+i*w,a=lt(x+w/2)-.9,b=lb(x+w/2)+.9;const s=skin(lin(b,a,10).map(y=>{const z=zf(x,y);return[[x,y,z-2.6],[x+.3,y,z-.35],[x+1,y,z-.2],[x+w-.7,y,z-1.9],[x+w-.7,y,z-2.8]]}),LOUV);g.add(s)}
  return g};
 for(const s of[1,-1]){const g=new T.Group;g.add(cover());if(s<0){g.scale.z=-1;g.traverse(m=>{if(m.isMesh)m.material=m.material.clone()})}M.add(g)}
 for(const s of[1,-1]){const sf=k.face(M,s>0?'left':'right',80,0,0),fx=x=>s*(x-80);
  for(const[a,b]of[[168,221],[1146,221],[168,915],[1146,915]]){const x=X(a),y=Y(b),up=b<500?1:-1,q=G([k.ring(3.7,3,.25,'#0a0b0c')],[k.cyl(3,.1,'#0a0b0c')],[screw(2.6,SCR,.7)]);q.rotation.x=-up*.19;put(sf,q,fx(x),y,zf(x,y)+.02)}
  {const x=X(426),y=Y(257),q=G([k.ring(1.75,1.2,.05,WH)],[rect(.42,5.4,.06,WH)]);q.rotation.x=-.19;k.part('plane',put(sf,G([q]),fx(x),y,zf(x,y)+.08),{zoom:4});}}

 /* ---- front ---- */
 const F=k.face(M,'front',0,0,0),fx=p=>(p-387)/S,fp=(o,x,y,z=0)=>k.put(F,o,fx(x),Y(y),z);
 const psc=()=>G([k.ring(3.65,3.45,.1,'#08090a')],[k.cyl(3.4,.7,SCR,{top:3})].concat([]),[screw(2.6,SCR,.1),0,0,.7]);
 for(const[a,b]of[[168,228],[607,228],[168,916],[607,916]])fp(psc(),a,b);
 for(let i=0;i<11;i++){const q=Math.pow(Math.abs(i-5)/5,1.35),h=(20+28*q)/S;fp(rb(14/S,h,.12,1,DEEP,0),269+7+i*22.4,938-h*S/2,.02)}
 {const b=new T.Group;b.add(put(new T.Group,rb(36,16.4,3.2,1.2,BLK,.4),0,0,-2.4));const w=rb(33.4,14,.5,.9,MILK,.15);b.add(put(new T.Group,w,0,0,.95));const h=new T.Group;put(F,h,fx(387.5),Y(100),-X(151)+0);b.rotation.x=-.135;h.add(b);k.part('ftally',b,{zoom:6})}
 {/* 2/3-inch bayonet mount */const m=new T.Group,C=(r,n=72)=>lin(0,2*PI,n).slice(1).map(a=>[Math.cos(a)*r,Math.sin(a)*r]);
  const s=[];for(let i=0;i<240;i++){const a=i/120*PI,c=Math.cos(a),q=Math.sin(a);let r=36.7;for(const x of[-27,27])for(const y of[-27,27]){const d=c*x+q*y,e=Math.abs(-q*x+c*y);if(d>0){if(e<5.6)r=Math.max(r,d+Math.sqrt(31.4-e*e));else if(e<9)r=Math.max(r,36.7+(38.2-36.7)*(9-e)/3.4)}}s.push([c*r,q*r])}
  put(m,k.plate(s,1,BODY,.15),0,0,0);for(const x of[-27,27])for(const y of[-27,27])put(m,screw(3.7,SCR,.8),x,y,1);
  m.add(lz([[33.6,1],[33.6,2.2],[31.3,2.2],[31.3,12.6],[30.9,13],[28.4,13],[28,12.6],[28,1]],BLK));
  for(let i=0;i<72;i++){if(Math.abs(i/72*360-318)<16)continue;const a=i/72*2*PI,q=k.box(1,1.5,9.6,BLK);q.position.set(Math.cos(a)*31.6,Math.sin(a)*31.6,7.6);q.rotation.z=a;m.add(q)}
  /* the inner edge of the ring has lugs that hold the lens */
  const arcp=(a0,a1,r0,r1,d,mm,z)=>{const q=[...lin(a0,a1,16).map(a=>[Math.cos(a*PI/180)*r1,Math.sin(a*PI/180)*r1]),...lin(a1,a0,16).map(a=>[Math.cos(a*PI/180)*r0,Math.sin(a*PI/180)*r0])];put(m,k.ext(k.shape(q),d,mm,0),0,0,z)};
  for(const[a,b]of[[62,118],[182,236],[304,358]])arcp(a,b,25.9,28.3,2.4,BLK,10.4);
  m.add(lz([[28,8.4],[21.2,8.4],[21.2,3],[20.7,3]],SIL));
  for(const[a,b]of[[6,40],[140,174],[185,212],[218,265],[275,322],[328,355]])arcp(a,b,22.8,26.6,.06,'#33363a',8.42);
  /* the two contacts at the top */
  put(m,rb(13,5,.7,.6,'#101113',.1),0,23.4,8.4);for(const x of[-4,4])put(m,G([k.ring(1.5,1,.5,GOLD)],[k.cyl(1,.2,DEEP)]),x,24,9.1);
  put(m,k.cyl(2.2,.5,'#17181a'),fx(217),(667-764)/S,8.4);
  /* glass in front of the sensor */
  const w=lin(0,2*PI,80).slice(1).map(a=>[Math.cos(a)*14.5,Math.max(-12.4,Math.min(12.4,Math.sin(a)*14.5))]);
  put(m,holed(C(20.7),[w],1.4,BLK),0,0,2.2);put(m,k.plate(w,.2,mt('#1c3442',{metalness:.7,roughness:.08}),0),0,0,1.6);
  for(const[a,b]of[[282,606],[492,606],[387,788]])put(m,screw(1.8,SCR,.3),fx(a),(667-b)/S,3.6);
  k.part('mount',k.put(F,m,0,Y(667),0),{zoom:8.5});
  const R=[[612,744],[634,756],[688,792,14],[690,812,14],[666,852,14],[640,858,14],[610,838],[572,826],[545,828],[560,790]].map(([x,y,r])=>[(x-387)/S,(667-y)/S,(r||6)/S]);
  k.part('lever',k.put(F,plate(R,5,BLK,.4),0,Y(667),7.05),{zoom:6});}

 /* ---- top ---- */
 const U=k.face(M,'top',0,Y(20),0),uy=p=>(397-p)/S,up=(o,x,y,z=0)=>k.put(U,o,X(x),uy(y),z),hole=(r,m=STEEL)=>G([k.ring(r,r*.8,.12,m)],[k.cyl(r*.8,.06,DEEP)]);
 {const g=new T.Group;for(const y of[329,397,464])put(g,hole(26/S),X(391),uy(y),.04);k.part('threads',(U.add(g),g),{zoom:6,n:[0,.2,1]});k.part('wire',up(hole(14/S),339,397,.04),{zoom:5});
  up(hole(22/S,'#2a2c30'),296,397,.03);for(const[a,b,r]of[[283,279,11],[283,515,11],[263,332,7],[263,461,7],[438,397,11]])up(k.cyl(r/S,.05,DEEP),a,b,.03);for(const[a,b]of[[222,177],[465,177],[222,616],[465,616]])up(k.cyl(10/S,.25,SCR),a,b,.02)}
 {/* cooling fan under a grille, on the sloping part */const h=new T.Group,sl=Math.atan2(Y(46)-Y(122),X(1125)-X(505));put(M,h,X(505),Y(46),0);h.rotation.z=-sl;const f=k.face(h,'top',0,0,0),q=(x,y)=>[(x-505)/S/Math.cos(sl),uy(y)],g=new T.Group;
  put(g,rb(86,75,.35,.6,BODY,.1),...q(803,397),0);for(const[a,b]of[[535,163],[1068,163],[535,629],[1068,629]])put(g,screw(1.25,SCR,.3),...q(a,b),.35);
  const c=q(773,397),v=new T.Group;put(g,v,...c,.36);v.add(rb(62.6,63,.04,7.5,DEEP,0));
  for(let i=-17;i<18;i++){const p=i*1.75;v.add(put(new T.Group,k.box(.32,Math.abs(i)>15?52:62,.12,GRID),p,0,.1));v.add(put(new T.Group,k.box(Math.abs(i)>15?52:62,.32,.12,GRID),0,p,.12))}
  put(v,k.cyl(17.2,.5,BODY),0,0,0);
  for(let i=0;i<4;i++){const s=new T.Group,a=[49/S,100/S],b=[62/S,215/S],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],r=k.box(4.1,Math.hypot(b[0]-a[0],b[1]-a[1]),.5,BODY);r.position.set(...m,.25);r.rotation.z=-Math.atan2(b[0]-a[0],b[1]-a[1]);s.add(r);s.rotation.z=-i*PI/2;v.add(s)}
  f.add(g);k.part('fan',g,{zoom:8,n:[0,.2,1]})}

 /* ---- rear ---- */
 const R=k.face(M,'rear',160,0,0),rx=p=>(p-384)/S,rp=(o,x,y,z=0)=>k.put(R,o,rx(x),Y(y),z),lab=(s,x,y,h=2.05,z=.08,o={})=>rp(tx(s,h,{weight:500,...o}),x,y,z);
 for(const[a,b]of[[164,228],[603,228],[164,916],[603,916]])rp(psc(),a,b);
 {const o=k.face(M,'rear',X(1132),Y(149),0);k.part('rtally',k.put(o,rb(25.3,5.2,2.6,2.4,MILK,.4),rx(386),0,0),{zoom:6})}
 /* plate that carries the four UHD/HD outputs */
 rp(plate([[-13.6,-55.3,2.7],[13.6,-55.3,2.7],[13.6,55.3,2.7],[-13.6,55.3,2.7]],.5,GLOSS,.15),323,570,0);for(const y of[227,909])rp(screw(2.9,SIL,.9),323,y,.5);
 lab('UHD/HD SDI OUT',320,322,2.05,.7);[388,509,631,752].forEach((y,i)=>{k.part('sdi',rp(G([bnc(false,11.4)]),333,y,.5),{zoom:7,n:[0,0,1]});rp(screw(2.55,STEEL,1),360,y+47,.5);lab(String(i+1),273,y-36,2.05,.7)});
 k.part('menu',rp(G([k.ring(5.5,3.9,1.1,BLK)],[k.cyl(3.9,.5,'#0a0b0c')],[k.cyl(2.7,1.9,BLK)],[k.ring(1.1,.8,.1,'#2e3134'),0,0,1.9]),163,334),{zoom:5,press:1});lab('MENU',156,286);
 {const g=G([rb(96/S,82/S,.1,.6,'#08090a',0)],[rb(20/S,62/S,1,.4,BLK),-24/S,0,.05]),w=new T.Group;for(let i=0;i<36;i++){const a=i/36*2*PI,q=k.box(22/S,.75,.8,'#33363a');q.position.set(0,Math.sin(a)*7.9,Math.cos(a)*7.9);q.rotation.x=-a;w.add(q)}const c=k.cyl(7.8,22/S-.2,BLK);c.rotation.y=PI/2;c.position.x=-11/S;w.add(c);put(g,w,-12/S,0,-5.2);k.part('jog',rp(g,168,455),{zoom:5,turn:1});rp(rect(.35,2.4,.06,WH),156,398,.02)}
 {const o=(q)=>[[-40/S/1.0,53/S*q,1.6],[40/S,65/S*q,1.6],[40/S,-65/S*q,1.6],[-40/S,-53/S*q,1.6]].map(p=>[p[0]*(q==1?1:.62)+(q==1?0:.0),p[1],p[2]]);
  const g=G([plate(o(1),1,NI,.2)],[plate(o(.8),4.6,NI,.3)],[plate(o(.7),4.75,BLK,.05)]);
  for(const[c,off]of[[-14,2.5],[0,-5],[13.5,2.5]])for(let i=0;i<5;i++)put(g,G([k.ring(.62,.4,.08,'#3a3d40')],[k.cyl(.4,.05,DEEP)]),c/S,(31-i*15.5+off)/S,4.82);
  for(const y of[546,715])put(g,G([k.cyl(3,3.2,NI,{seg:6})],[k.cyl(1.9,4.6,NI)],[k.cyl(.95,.05,DEEP),0,0,4.6]),0,(631-y)/S,.0);k.part('iff',rp(g,179,631),{zoom:6});lab('I/F',136,522)}
 {const g=rj(15.4,12,0);g.rotation.z=-PI/2;const o=G([g]);k.part('lan',rp(o,175,821),{zoom:5.5})}lab('LAN',171,752);
 const PIN=[[-33,-88],[32,-88],[-80,-47],[0,-37],[80,-47],[-93,16],[-33,18],[32,18],[92,16],[-60,71],[60,71],[0,92]].map(([x,y])=>[x/33.8,-y/33.8]);
 const cir=(r,pins,fem)=>{const g=G([lz([[r,0],[r,1.4],[r-1.3,1.7],[r-1.3,5],[r-2.2,5],[r-2.2,.9],[0,.9]],NI)],[k.cyl(r-3.1,3.6,'#0c0d0e')]);for(const[x,y]of pins)put(g,fem?G([rect(.95,.95,.06,'#4a4d50')],[k.cyl(.3,.1,DEEP)]):k.cyl(.36,.9,GOLD),x,y,3.6);return g};
 lab('TALLY OUT',471,324);k.part('tally',rp(cir(5.9,[[-1.1,1.15],[1.1,1.15],[-1.1,-1.15],[1.1,-1.15]],1),473,381),{zoom:5});
 lab('IRIS',588,322);k.part('iris',rp(cir(7.4,PIN,1),588,381),{zoom:5});lab('ZOOM/FOCUS',590,444,1.95);k.part('zoomf',rp(cir(7.4,PIN,0),588,506),{zoom:5});
 lab('HD SDI OUT',462,444,1.95);for(const[id,y,n]of[['hd1',506,'1'],['hd2',631,'2']]){k.part(id,rp(G([k.ring(6.9,5,1.6,NI)],[bnc(false,11)]),473,y),{zoom:5});lab(n,418,y-34)}
 {k.part('gl',rp(bnc(false,13),603,631),{zoom:5});rp(screw(2.6,STEEL,1.2),576,582);lab('G/L IN',624,574,1.95)}
 const lamp=()=>G([k.ring(1.5,1.2,.12,'#0a0b0c')],[k.cyl(1.2,.18,'#2a2c2e')]);lab('WARNING',574,264);k.part('warn',rp(lamp(),633,262,.02),{zoom:5});
 lab('DC IN',522,707);rp(rect(8,.22,.05,WH),585,709,.02);k.part('dclamp',rp(lamp(),633,710,.02),{zoom:5});
 {const g=G([rb(155/S,166/S,1.6,.6,STEEL,.2)],[k.ring(8.4,7.4,.7,STEEL),0,0,1.6],[k.cyl(7.9,.1,'#0b0c0d'),0,0,1.62]);for(const[a,b]of[[501,803],[514,830],[541,817],[555,790]])put(g,k.cyl(.75,.9,GOLD),(a-527)/S,(803-b)/S,1.7);put(g,rect(1.6,1.1,.8,STEEL),38/S,40/S,1.6);for(const[a,b]of[[581,743],[473,864]])put(g,screw(2.3,SIL,.7),(a-527.5)/S,(803-b)/S,1.6);k.part('dcin',rp(g,527.5,803),{zoom:6})}
 for(const[x,h]of[[433,36],[457,36],[481,36],[504,36],[528,20],[551,20]])rp(rb(15/S,h/S,.1,1,DEEP,0),x,898+h/2,.02);

 /* ---- underside ---- */
 const D=k.face(M,'bottom',0,Y(966),0),dp=(o,x,y,z=0)=>k.put(D,o,X(x),(397-y)/S,z);
 {const a=new T.Group,b=new T.Group;for(const y of[329,397,465])put(a,hole(29/S),X(390),(397-y)/S,.03);for(const x of[225,567])put(b,hole(44/S),X(x),0,.03);D.add(a);D.add(b);k.part('b14',a,{zoom:6,n:[0,.2,1]});k.part('b38',b,{zoom:8,n:[0,.2,1]});dp(hole(22/S,'#2a2c30'),295,397,.03)}
 dp(rb(66,56.4,.08,1,'#24262a',0),888,398.5,.02);
};
