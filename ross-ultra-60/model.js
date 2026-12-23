/* Ross Carbonite Ultra 60 3D models: CUF3-112 (the frame) and the 1RU Audio Breakout Unit. Inches; 1 inch = UF_S units.
   Positions: measured from the vector drawings in the Hardware QuickStart (4890DR-200-07) and on page 192 of the User Manual. Sizes: Configuration Guide (4890DR-100, v9.2), page 37.
   Colours, door shape and side: Ross's product photo. The Audio Breakout Unit is the same as in ross-carbonite-ultra. */
const UF_S=.26;
function ufMats(k){const T=k.T,m={},P=(c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:0,shininess:1,...o});q.color.convertSRGBToLinear();return q})();
 return {P,MET:k.mat('#969ca0',{metalness:.85,roughness:.25}),BLK:P('#0b0c0d'),BODY:P('#1b1c1e'),PLATE:P('#26282b'),ALU:k.mat('#b4b7ba',{metalness:.25,roughness:.55}),GOLD:k.mat('#cfa24e',{metalness:.65,roughness:.35}),SILV:k.mat('#c3c8cb',{metalness:.75,roughness:.25})}}
/* many equal shapes in one mesh */
const ufMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));q.receiveShadow=true;return q};
const ufHex=(k,r)=>{const g=new k.T.CylinderGeometry(r,r,.012,6);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/2);return g};
const ufRR=(p,x0,y0,x1,y1,r)=>{p.moveTo(x0+r,y0);p.lineTo(x1-r,y0);p.quadraticCurveTo(x1,y0,x1,y0+r);p.lineTo(x1,y1-r);p.quadraticCurveTo(x1,y1,x1-r,y1);p.lineTo(x0+r,y1);p.quadraticCurveTo(x0,y1,x0,y1-r);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);return p};
/* rack plate with four slots and other holes */
const ufPlate=(k,w,h,slots,holes,d,m)=>{const T=k.T,s=ufRR(new T.Shape,0,0,w,h,.09);for(const [x,y] of slots){const p=new T.Path;p.absarc(x+.07,y,.12,-Math.PI/2,Math.PI/2,false);p.absarc(x-.07,y,.12,Math.PI/2,Math.PI*1.5,false);s.holes.push(p)}holes.forEach(p=>s.holes.push(p));return k.ext(s,d,m,0)};
const ufBncs=(k,g,l,m,P,GOLD)=>{const T=k.T,rot=(q,z)=>{q.rotateX(Math.PI/2);q.translate(0,0,z);return q},cy=(r,h,z,n=24)=>rot(new T.CylinderGeometry(r,r,h,n),z),bar=cy(.098,.3,.15),pins=new T.CylinderGeometry(.022,.022,.25,8);pins.rotateZ(Math.PI/2.6);pins.translate(0,0,.23);
 const q=new T.Group;for(const [ge,a] of [[cy(.15,.05,.025,6),m],[bar,m],[pins,m],[cy(.077,.01,.297),P('#0a0b0c')],[cy(.055,.012,.299),P('#e9ebec')],[cy(.018,.02,.303,12),GOLD]]){const e=ufMany(k,ge,l,a);e.castShadow=ge==bar;q.add(e)}g.add(q);return q};

/* ================= CUF3-112: the frame, 3 rack units ================= */
function u6Frame(k,D){
 const T=k.T,{P,MET,BLK}=ufMats(k),W=17.45,H=4.98,FW=19.01,FH=5.21,L=17.17,DT=.5,FL=.12,R=new T.Group;R.scale.setScalar(UF_S);k.scene.add(R);
 const O=k.put(R,new T.Group,0,FH/2,0),zf=L/2-DT,zr=-L/2,BODY=P('#2e3040'),DOOR=P('#32343f'),GREY=P('#b9bbbd'),INK='#c3c5d0';
 const cross=(r,m=MET,z=.07)=>{const o=new T.Group;o.add(k.cyl(r,z,m));for(const a of [.785,-.785]){const c=k.put(o,k.box(r*1.3,r*.28,.012,'#0d0e0f'),0,0,z-.004);c.rotation.z=a}return o};
 /* ---- housing. Screws on the side: the product photo, with its perspective taken out ---- */
 {const g=new T.Group;O.add(g);for(const [w,h,d,x,y,z] of [[W,.08,L-DT,0,H/2-.04,-DT/2],[W,.08,L-DT,0,-H/2+.04,-DT/2],[.08,H,L-DT,-W/2+.04,0,-DT/2],[.08,H,L-DT,W/2-.04,0,-DT/2]])k.put(g,k.box(w,h,d,BODY),x,y,z);k.put(g,k.box(W-.1,H-.1,.05,BLK),0,0,2);
  const sd=k.put(g,new T.Group,-W/2,0,0);sd.rotation.y=-Math.PI/2;const at=(x,y)=>{const u=(x-40)/1115,h0=1025,h1=1260,s=u*h0/(h1-u*(h1-h0)),h=h0+(h1-h0)*u,b=1225+135*u;return [-L/2+s*(L-DT),-H/2+(b-y)/h*H]};
  for(const [x,y,r] of [[110,249],[326,233],[559,215],[656,210],[797,198],[87,374],[334,362],[632,346],[838,372],[88,672],[335,672],[633,797],[89,1004],[336,1021],[839,1024],[76,1191],[240,1208],[418,1226],[634,1248],[1112,258,.1],[1112,732,.1],[1112,1204,.1]]){const [a,c]=at(x,y);{const q=k.put(sd,cross(r||.075,P('#55586e'),.012),a,c,0);q.rotation.z=.785}}
  for(const [x,y] of [[119,785],[195,786],[119,1211],[196,1217]]){const [a,c]=at(x,y);k.put(sd,k.cyl(.06,.006,'#08090b'),a,c,0)}
  k.part('f-body',g,{at:[W*.2,H/2,-2],n:[0,1,0],zoom:18})}
 /* ---- behind the door: px of the drawing on page 1 of the Quick Start ---- */
 {const q=60.46,X=x=>(x-920.5)/q,Y=y=>(167.5-y)/q,g=k.put(O,new T.Group,0,0,zf-.36);
  k.part('f-ear',k.put(O,(()=>{const o=new T.Group;for(const s of [-1,1])k.put(o,k.box((FW-W)/2,FH,FL,BLK),s*(FW+W)/4,0,-FL/2);return o})(),0,0,zf),{at:[-(FW+W)/4,1.2,0]});
  k.put(g,k.box(W-.16,H-.16,.05,P('#4b4e50')),0,0,-.12);
  for(const x of [545,827,1108]){const o=new T.Group;{const s=ufRR(new T.Shape,-2.28,-2.28,2.28,2.28,.18),p=new T.Path(Array.from({length:64},(_,i)=>new T.Vector2(2.17*Math.cos(i*Math.PI/32),2.17*Math.sin(i*Math.PI/32))));s.holes.push(p);o.add(k.ext(s,.3,P('#c9cacb'),.01))};o.add(k.cyl(2.16,.02,'#101112'));
   for(let i=0;i<5;i++){const a=i*Math.PI*2/5+1.45,s=new T.Shape;s.moveTo(.5*Math.cos(a),.5*Math.sin(a));s.quadraticCurveTo(1.5*Math.cos(a-.1),1.5*Math.sin(a-.1),2.1*Math.cos(a-.35),2.1*Math.sin(a-.35));s.absarc(0,0,2.1,a-.35,a+.32,false);s.quadraticCurveTo(1.3*Math.cos(a+.5),1.3*Math.sin(a+.5),.5*Math.cos(a+.75),.5*Math.sin(a+.75));o.add(k.put(new T.Group,k.ext(s,.04,P('#26282a'),0),0,0,.04))}
   k.put(o,k.cyl(.62,.1,'#26282a'),0,0,.02);
   for(const r of [.2,.4,.66,.92,1.18,1.44,1.7,1.96]){const w=new T.Mesh(new T.TorusGeometry(r,.026,8,64),MET);w.castShadow=true;k.put(o,w,0,0,.3)}
   for(const a of [1,3]){const b=k.put(o,k.cable([[-2.78,0,0],[2.78,0,0]],.032,MET),0,0,.33);b.rotation.z=a*Math.PI/4}
   for(const a of [-1.98,1.98])for(const b of [-1.98,1.98])k.put(o,cross(.12,MET,.04),a,b,.3);
   k.part('f-fan',k.put(g,o,X(x),Y(158),-.08),{zoom:6})}
  {const o=k.box((1442-1252)/q,4.8,.06,P('#6d7072'));k.put(g,o,X(1347),0,-.09);k.put(g,k.box((1442-1252)/q,(107-24)/q,.04,P('#c9cacb')),X(1347),Y(65),-.05)}
  {const o=new T.Group;o.add(k.frame(1.7,.54,.12,.04,.08,P('#6d7072')));o.add(k.box(1.56,.4,.02,'#17181a'));for(let r=0;r<2;r++)for(let i=0;i<9;i++)k.put(o,k.box(.12,.12,.03,'#000000'),-.6+i*.15,.08-r*.16,.01);k.part('f-conn',k.put(g,o,X(1345),Y(61),-.02),{zoom:4})}
  const sw=(i,y,n)=>{const o=new T.Group;o.add(k.rbox(.5,.75,.05,.03,'#151618',.01));const r=k.put(o,k.rbox(.36,.54,.1,.02,'#1f2123',.02),0,0,.05);r.rotation.x=-.12;if(i=='f-power'){k.put(r,k.text('ON',{h:.075,color:'#e3e6e8'}),0,.09,.105);k.put(r,k.text('OFF',{h:.075,color:'#e3e6e8'}),0,-.17,.105)}else k.put(r,k.box(.26,.03,.01,'#5a5e61'),0,.02,.1);k.part(i,k.put(g,o,X(1305),Y(y),-.05),{zoom:3});k.put(g,k.text(n,{h:.085,color:'#0b0c0d',w:700}),X(1339),Y(y-1),-.04)};
  sw('f-reset',180,'RESET');sw('f-power',248,'POWER');
  {const o=new T.Group;o.add(k.frame(.28,.62,.05,.03,.04,MET));o.add(k.box(.2,.52,.02,'#050606'));k.put(o,k.box(.075,.42,.035,'#e8e8e4'),-.03,0,.01);k.part('f-usb',k.put(g,o,X(1379),Y(214),-.05),{zoom:3})}}
 /* ---- door: px of the enlarged drawing, 133.5 to the inch; z = 0 is its back ---- */
 const door=k.put(O,new T.Group,0,0,zf),q=133.5,X=x=>(x+164)/q-FW/2,Y=y=>(277-y)/q;
 const outer=[[60,24],[430,24],[650,33],[870,42],[1000,51],[1150,65],[1300,86],[1450,118],[1550,150],[1650,196],[1720,245],[1760,295],[1790,360],[1810,425],[1828,490]],lower=[[20,73],[200,76],[400,80],[600,86],[800,95],[1000,106],[1200,124],[1350,148],[1500,185],[1600,222],[1690,275],[1740,312],[1772,350]];
 const vec=a=>a.map(([x,y])=>new T.Vector2(X(x),Y(y))),open=p=>{p.moveTo(X(20),Y(515));p.lineTo(X(20),Y(62));p.quadraticCurveTo(X(20),Y(24),X(60),Y(24));p.lineTo(X(430),Y(24));p.splineThru(vec(outer.slice(2)));p.quadraticCurveTo(X(1838),Y(553),X(1790),Y(553));p.lineTo(X(60),Y(553));p.quadraticCurveTo(X(20),Y(553),X(20),Y(515));return p};
 const rect=(x0,y0,x1,y1,r)=>ufRR(new T.Path,X(x0),Y(y1),X(x1),Y(y0),r),e=x=>(x*1.5-150)*1.5,eY=y=>(y*1.5-620)*1.5;
 const dx=[e(925),eY(419),e(1055),eY(519)],pc=[e(990),eY(550)];
 {const s=ufRR(new T.Shape,-FW/2,-FH/2,FW/2,FH/2,.1),pp=new T.Path;pp.absarc(X(pc[0]),Y(pc[1]),.33,0,Math.PI*2);s.holes.push(open(new T.Path),rect(...dx,.1),pp);s.holes=s.holes.map(h=>{const l=h.getPoints(10).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>.004);while(l[0].distanceTo(l[l.length-1])<.004)l.pop();return new T.Path(l)});const f=new T.Group;k.put(f,k.ext(s,.14,DOOR,.02),0,0,DT-.14);
  for(const y of [-1,1])k.put(f,k.box(FW-.06,.1,DT-.14,DOOR),0,y*(FH/2-.05),(DT-.14)/2);
  for(const x of [-1,1])for(const y of [-1,1])k.put(f,k.box(.1,1.83,DT-.14,DOOR),x*(FW/2-.05),y*(FH/2-.915),(DT-.14)/2);
  k.put(f,k.box(FW-.3,FH-.3,.04,BLK),0,0,.05);door.add(f);k.part('f-door',f,{at:[-FW/2+.6,1.3,DT],zoom:13})}
 /* print, without the maker's logo */
 {const g=k.group(door,0,0,DT+.004),t=(s,o)=>k.text(s,{color:INK,...o}),a=t('SOFTWARE DEFINED PRODUCTION ENGINE',{h:.13,w:700}),w=4.4;a.scale.x*=w/(a.geometry.parameters.width*a.scale.x);k.put(g,a,X(20)+w/2,Y(-26),0);k.put(g,k.box(6.4,.016,.003,INK),X(20)+3.2,Y(-9),0);
  const pw=5.1,ph=.8,m=k.screen(pw,ph,1600,(c,w,h)=>{const e=w/pw,F=(t,f,x,y,cw,line)=>{c.font=f;const k1=cw*e/c.measureText(t).width;c.save();c.translate(x*e,y*e);c.scale(k1,1);if(line){c.lineWidth=.022*e;c.strokeStyle=INK;c.strokeText(t,0,0)}else{c.fillStyle=INK;c.fillText(t,0,0)}c.restore()};c.clearRect(0,0,w,h);c.textBaseline='alphabetic';F('CARBONITE',`900 ${.42*e}px "Arial Black",Arial,sans-serif`,0,.5,2.85);F('UltrA',`800 ${.56*e}px Arial,sans-serif`,2.9,.6,1.4,1);F('60',`italic 900 ${.38*e}px "Arial Black",Arial,sans-serif`,4.36,.36,.5)});m.material.transparent=true;m.material.depthWrite=false;m.renderOrder=2;k.put(g,m,X(20)+6.45+pw/2,Y(-16)-.12,.002)}
 /* the grille: a flat honeycomb with real holes; the bright parts are the letters */
 const x0=X(18),x1=X(1832),y0=Y(555),y1=Y(22),gw=x1-x0,gh=y1-y0,cx=(x0+x1)/2,cy=(y0+y1)/2;
 const dark=[[[199,60],[324,60],[324,340],[305,378],[260,388],[215,372],[200,340]],[[505,60],[562,60],[562,553],[20,553],[20,385],[50,440],[110,500],[190,528],[270,535],[330,528],[390,512],[450,470],[490,405],[505,340]],[[560,527],[1645,527],[1658,556],[560,556]],[[730,60],[802,60],[802,148],[755,148],[755,280],[802,280],[805,440],[830,490],[880,525],[940,532],[940,553],[730,553]],[[970,60],[1250,60],[1250,148],[1070,148],[1070,527],[1045,527],[1037,405],[970,405],[970,280],[1042,280],[1042,148],[970,148]],[[1385,150],[1405,150],[1265,527],[1236,527],[1238,330],[1262,284],[1335,284]],[[1545,235],[1585,378],[1500,378]],[[1560,300],[1590,378],[1645,527],[1630,527],[1570,378]],[[1768,330],[1790,360],[1828,490],[1828,520],[1786,400]]];
 const grid=(c,w,h,paint)=>{const s=w/gw/q,A=x=>(x-18)*s,B=y=>(y-22)*s,pth=(f)=>{c.beginPath();f();c.closePath()};c.clearRect(0,0,w,h);c.save();pth(()=>{c.moveTo(A(20),B(553));[...lower].forEach(p=>c.lineTo(A(p[0]),B(p[1])));outer.slice(-3).forEach(p=>c.lineTo(A(p[0]),B(p[1])));c.quadraticCurveTo(A(1838),B(553),A(1790),B(553))});c.clip();paint(c,w,h,A,B,pth);
  c.globalCompositeOperation='destination-out';for(let i=-1;i<56;i++)for(let j=0;j<16;j++){const x=30.5+i*34.35,y=55.5+j*39.7+(i%2?19.85:0);c.beginPath();for(let n=0;n<6;n++){const a=n*Math.PI/3;c.lineTo(A(x+18.4*Math.cos(a)),B(y+18.4*Math.sin(a)))}c.closePath();c.fill()}c.restore()};
 const sheet=(paint,px)=>{const s=k.screen(gw,gh,px,(c,w,h)=>grid(c,w,h,paint));s.material.transparent=true;s.material.alphaTest=.45;s.material.side=T.DoubleSide;return s};
 for(let i=0;i<4;i++)k.put(door,sheet((c,w,h)=>{c.fillStyle=['#0b0a10','#0f0e16','#14121d','#1a1726'][i];c.fillRect(0,0,w,h)},1300),cx,cy,DT-.2+i*.02);
 {const s=new T.Shape(vec(outer.slice(2).concat([[1772,350]],[...lower].reverse())));const base=new T.Shape;base.moveTo(X(20),Y(73));base.lineTo(X(20),Y(62));base.quadraticCurveTo(X(20),Y(24),X(60),Y(24));base.lineTo(X(430),Y(24));base.splineThru(vec(outer.slice(2,12)));base.lineTo(X(1772),Y(350));base.splineThru(vec([...lower].reverse().slice(1)));
  const cols={norm:['#7a1cff'],hw:['#2438ff','#ffffff'],sw:['#2438ff'],upg:['#ffc21a','#ffffff'],net:['#8a2be2','#19b562'],fan:['#f0222b','#19b562'],warn:['#f0222b','#ffffff'],crit:['#f0222b']},mix=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
  const lit=(a,b)=>{const o=new T.Group;o.add(k.put(new T.Group,sheet((c,w,h,A,B,pth)=>{const f=(col,l,r)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(.05,mix(col,'#ffffff',.3));g.addColorStop(.45,mix(col,'#d9d6e4',.72));g.addColorStop(1,mix(col,'#c9c7d3',.8));c.fillStyle=g;c.fillRect(l,0,r-l,h)};f(a,0,b?w/2:w);if(b)f(b,w/2,w);c.fillStyle='rgba(28,24,40,.8)';dark.forEach(p=>{pth(()=>p.forEach(v=>c.lineTo(A(v[0]),B(v[1]))));c.fill()})},2400),cx,cy,DT-.115));
   const bar=k.screen(gw,gh,1600,(c,w,h)=>{c.clearRect(0,0,w,h);const s=w/gw,V=(x,y)=>[(x-x0)*s,(y1-y)*s],pts=base.getPoints(14);const f=(col,l,r)=>{c.save();c.beginPath();c.rect(l,0,r-l,h);c.clip();c.beginPath();pts.forEach(p=>c.lineTo(...V(p.x,p.y)));c.closePath();c.fillStyle=mix(col,'#ffffff',.12);c.fill();c.clip();const mid=outer.slice(1).map((p,i)=>[p[0],p[1]+22-Math.max(0,p[0]-1500)*.05]);c.beginPath();c.moveTo(...V(X(24),Y(50)));new T.SplineCurve([[24,50],[230,50],[430,50],...mid.filter(p=>p[0]>520&&p[1]>50.5)].map(p=>new T.Vector2(...V(X(p[0]),Y(p[1]))))).getPoints(120).forEach(p=>c.lineTo(p.x,p.y));c.lineJoin='round';for(const [lw,t] of [[34,.35],[22,.6],[11,.85]]){c.lineWidth=lw*s/q;c.strokeStyle=mix(col,'#ffffff',t);c.stroke()}c.restore()};f(a,0,b?w/2:w);if(b)f(b,w/2,w)});bar.material.transparent=true;bar.material.alphaTest=.45;k.put(o,bar,cx,cy,DT-.03);return o};
  for(const i in cols){const g=lit(...cols[i]);door.add(g);k.part('g-'+i,g,{at:[X(700),Y(60),DT],n:[0,0,1],zoom:11});if(i=='norm')for(const j in cols){if(j!='norm')k.extra('g-'+j,g,true)}else k.extra('g-'+i,g)}}
 {const g=k.group(door,cx,cy,DT-.1),h=k.box(gw-.4,gh-.4,.01,BLK);h.visible=false;g.add(h)}
 /* display and mini-positioner */
 {const g=k.group(door,(X(dx[0])+X(dx[2]))/2,(Y(dx[1])+Y(dx[3]))/2,DT-.1),w=X(dx[2])-X(dx[0]),h=Y(dx[1])-Y(dx[3]);g.add(k.box(w+.04,h+.04,.02,P('#07080a')));let st=null;k.put(g,k.screen(w-.16,h-.14,776,(c,cw,ch,v)=>{st=v?.fp||st;U6F.draw(c,cw,ch,st)}),-.02,.01,.025);k.part('f-disp',g,{at:[0,0,.06],zoom:4})}
 {const g=k.group(door,X(pc[0]),Y(pc[1]),DT-.14);g.add(k.tube(.33,.33,.29,.13,P('#121317')));k.put(g,k.cyl(.31,.02,P('#060708')),0,0,-.06);const o=new T.Group;o.add(k.cyl(.13,.16,P('#15161b'),{top:.15}));k.put(o,k.cyl(.15,.03,P('#22232b'),{top:.13}),0,0,.16);k.put(g,o,0,0,-.05);k.part('f-pos',g,{at:[0,0,.14],zoom:3,press:.02})}
 /* off: it comes straight forward and is laid flat in front of the frame */
 D.door.set=t=>{const a=Math.min(1,t*2),b=Math.max(0,t*2-1);door.position.set(0,-b*(FH/2-.02),zf+a*2.2+b*(FH/2+1));door.rotation.x=-b*Math.PI/2};D.door.set(0);
 /* ---- back: rr = drawing in the Quick Start (160.2 px to the inch), qq = page 192 of the manual (200.5) ---- */
 const b=k.put(O,new T.Group,W/2,-H/2,zr);b.rotation.y=Math.PI;const u=x=>(x-22)/160.2,v=y=>(820-y)/160.2,U=x=>(x-4)/200.5,V=y=>(545-y)/200.5,K='#0c0d0e',Wh='#ffffff';
 k.put(b,k.box(W-.1,H-.1,.04,GREY),W/2,H/2,.0);
 const pl=(x0,y0,x1,y1,m=GREY,z=.0,d=.05)=>k.put(b,k.rbox(x1-x0,y1-y0,d,.05,m,.012),(x0+x1)/2,(y0+y1)/2,z),tx=(s,x,y,h=.1,c=K,z=.055)=>k.put(b,k.text(s,{h,color:c,w:700}),x,y,z),Q=(i,o,x,y,e={})=>k.part(i,k.put(b,o,x,y,e.z??.05),{az:-.12,el:.12,zoom:3,...e}),vs=(x,y,r=.13,a=0)=>{k.put(b,cross(r),x,y,.05).rotation.z=a};
 k.put(b,k.box(W-.1,H-.1,.03,P('#1b1c1e')),W/2,H/2,.012);
 for(const x of [.05,W-.05])k.put(b,k.box(.1,H,.05,GREY),x,H/2,.02);
 pl(u(510),v(290),u(2798),v(40));pl(u(510),v(545),u(2798),v(295));{const m=k.plate([[u(40),v(800)],[u(2798),v(800)],[u(2798),v(550)],[u(510),v(550)],[u(510),v(633)],[u(40),v(633)]],.05,GREY,.01);k.put(b,m,0,0,0)}
 pl(u(40),v(66),u(503),v(22));pl(u(40),v(345),u(503),v(311));pl(u(40),v(626),u(503),v(592));
 [0,281].forEach((d,n)=>{const g=new T.Group;b.add(g);k.put(g,k.rbox(u(500)-u(52),v(70)-v(306),.05,.02,GREY,.01),(u(52)+u(500))/2,(v(70)+v(306))/2-d/160.2,.012);
  const y=a=>v(a+d),o=new T.Group;o.add(k.plate([[-.44,-.59],[.44,-.59],[.44,.59],[-.44,.59]],.09,P('#8f9294'),.05));const e=k.put(o,k.plate([[-.36,-.5],[.24,-.5],[.36,-.36],[.36,.36],[.24,.5],[-.36,.5]],.02,'#050606',0),.0,0,.085);for(const [a,c] of [[-.07,.26],[.17,-.02],[-.07,-.26]])k.put(o,k.box(.13,.035,.1,MET),a,c,.1);Q('r-psu',o,u(153),y(204),{z:.06});
  k.part('r-psled',k.put(b,k.cyl(.055,.03,P('#e01f26',{emissive:'#5a0508'})),u(153),y(93),.06),{zoom:2});
  {const f=new T.Group;f.add(k.ring(.65,.62,.02,'#101112'));for(let i=0;i<8;i++){const a=i*Math.PI/4+.05,s=new T.Shape;s.absarc(0,0,.585,a,a+.68,false);s.absarc(0,0,.4,a+.68,a,true);f.add(k.ext(s,.012,P('#050606'),0))}k.part('r-psfan',k.put(b,f,u(366),y(187),.06),{zoom:3})}
  for(const a of [270,461])for(const c of [98,277])vs(u(a),y(c),.12,.785);k.part('r-latch',k.put(b,k.rbox(.13,.5,.16,.02,P('#3f4244'),.01),u(48),y(187),.06),{zoom:2.4})});
 {const ar=(x,s)=>k.put(b,k.plate([[-.03,s*.03],[.03,s*.03],[0,-s*.05]].sort((a,b)=>s>0?0:0),.003,K,0),x,v(326),.055);tx('PS1',u(172),v(326),.12);ar(u(201),1);ar(u(340),-1);tx('PS1',u(371),v(326),.12)}
 const pp=[],Hx=(x,y)=>pp.push([x,y,.05]);for(const y of [84,339]){for(let i=0;i<49;i++){Hx(u(613+43.31*i),v(y));Hx(u(613+43.31*i),v(y+74.5))}for(let i=0;i<48;i++)Hx(u(635+43.31*i),v(y+37))}
 for(let i=0;i<49;i++){const x=743+54.15*i;Hx(U(x),V(249));if(i<48)Hx(U(x+27),V(296));if(!(i==3||i==4||i==9||i==10||i==17||i==18))Hx(U(x),V(343))}for(const x of [250,419,473,527,581])Hx(U(x),V(358));
 {const h=new T.Group;h.add(ufMany(k,(()=>{const g=new T.CylinderGeometry(.136,.136,.008,6);g.rotateX(Math.PI/2);return g})(),pp,P('#030303')));b.add(h);k.part('r-vent',h,{at:[u(1500),v(120),.06],n:[0,0,1],zoom:5})}
 const zone=(a,c,y0,y1,m)=>k.put(b,k.rbox(c-a,y1-y0,.01,.04,P(m),0),(a+c)/2,(y0+y1)/2,.05),GR='#0f8a44',BL='#1d6fb8',RD='#d1202a',SI=k.mat('#c3c8cb',{metalness:.75,roughness:.25}),GO=k.mat('#cfa24e',{metalness:.65,roughness:.35});
 const set=(i,l,e)=>{const g=k.group(b,0,0,.055);k.part(i,ufBncs(k,g,l,SI,P,GO),{at:[l.reduce((s,p)=>s+p[0]/l.length,0),l[0][1],.3],az:-.12,el:.12,zoom:4,...e})},row=(x,n,s,y,f)=>[...Array(n)].map((_,i)=>[f(x+i*s),y]);
 /* two I/O boards */
 [[3,0],[2,255]].forEach(([n,d])=>{const y=v(249+d),t=v(218+d),h=v(204+d),z=[v(281+d),v(195+d)],Z=(a,c,m)=>zone(u(a),u(c),...z,m),N=(l,s)=>l.forEach((p,i)=>tx(s+i+'',p[0],t,.075,Wh,.065));Z(593,828,GR);Z(831,1542,BL);Z(1550,1616,RD);Z(1698,1763,RD);Z(1772,2007,GR);Z(2010,2721,BL);
  const o1=row(620,4,59.5,y,u),i1=row(859,12,59.45,y,u),o2=row(1798,4,59.5,y,u),i2=row(2038,12,59.45,y,u),m1=[[u(1582),y]],m2=[[u(1730),y]];set('r-out'+n,o1.concat(o2),{zoom:7,at:[o1[2][0],y,.3]});set('r-in'+n,i1.concat(i2),{zoom:8,at:[i2[5][0],y,.3]});set('r-mv'+n,m1.concat(m2),{zoom:3,at:[m2[0][0],y,.3]});N(o1,1);N(i1,1);N(o2,5);N(i2,13);tx('1',m1[0][0],t,.075,Wh,.065);tx('2',m2[0][0],t,.075,Wh,.065);
  for(const [s,x] of [['OUT',711],['IN',1187],['MV OUT',1583],['MV OUT',1730],['OUT',1890],['IN',2366]])tx(s,u(x),h,.075,Wh,.065);vs(u(552),v(174+d));vs(u(2761),v(175+d))});
 /* base board */
 vs(U(74),V(421),.14);vs(U(667),V(263),.14);vs(U(3427),V(365),.14);
 {const o=new T.Group;o.add(k.frame(.57,.42,.12,.02,.03,MET));o.add(k.box(.5,.35,.02,'#060707'));Q('r-madi',o,U(182),V(432),{zoom:2.4});tx('MADI',U(180),V(375),.13)}
 {const o=new T.Group;o.add(k.frame(.51,.58,.14,.02,.035,MET));o.add(k.box(.44,.5,.02,'#060707'));for(const y of [.13,-.13]){k.put(o,k.box(.36,.09,.1,'#e8e8e4'),0,y+.03,.02)}k.put(o,k.box(.44,.04,.13,MET),0,0,0);Q('r-usb',o,U(334),V(403),{zoom:2.4});const s=k.group(b,U(334),V(490),.052),B=(x,y,w,a)=>{const m=k.put(s,k.box(w,.012,.003,K),x,y,0);m.rotation.z=a||0};B(0,0,.3);k.put(s,k.cyl(.025,.003,K),-.17,0,0);k.put(s,k.cyl(.028,.003,K,{seg:3}),.17,0,0);B(-.03,.022,.07,.7);B(.02,.044,.06);k.put(s,k.cyl(.02,.003,K),.05,.044,0);B(0,-.022,.07,-.7);B(.05,-.044,.05);k.put(s,k.box(.035,.035,.003,K),.08,-.044,0)}
 {const o=new T.Group;o.add(k.box(.37,.265,.05,'#0a0b0c'));for(let i=0;i<4;i++){k.put(o,k.box(.055,.12,.02,'#6d7274'),-.115+i*.077,0,.045);k.put(o,k.box(.055,.055,.04,'#e9ebec'),-.115+i*.077,.03,.045)}Q('r-dip',o,U(460),V(427),{zoom:2.4});tx('1 2 3 4',U(460),V(470),.09)}
 {const o=new T.Group;o.add(k.plate([[-.3,.12],[.3,.12],[.3,-.12],[-.18,-.12],[-.3,0]],.02,'#030303',0));k.put(o,k.box(.4,.03,.02,'#8b8f92'),0,.0,.015);k.put(o,k.box(.03,.06,.02,'#8b8f92'),.19,-.03,.015);Q('r-dp',o,U(591),V(442),{zoom:2.4});tx('DP OUT',U(594),V(400),.12)}
 {const o=new T.Group;o.add(k.frame(.45,.35,.16,.02,.01,'#3f8a68'));o.add(k.box(.42,.32,.03,'#1c4a36'));for(let j=0;j<3;j++){k.put(o,k.box(.11,.2,.02,'#0b2a1d'),-.14+j*.14,-.03,.03);k.put(o,k.box(.035,.035,.1,'#d5d8da'),-.14+j*.14,-.03,.05);k.put(o,k.box(.09,.05,.09,'#3f8a68'),-.14+j*.14,.11,.05)}Q('r-ltc',o,U(718),V(433),{zoom:2.4});tx('LTC',U(719),V(380),.12)}
 {const o=k.rj45();Q('r-net',o,U(934),V(424),{zoom:2.6});const s=k.group(b,U(932),V(348),.052);for(const [x,y] of [[0,.075],[-.1,-.065],[.1,-.065]])k.put(s,k.frame(.08,.06,.003,.004,.012,K),x,y,0);k.put(s,k.box(.21,.012,.003,K),0,.005,0);k.put(s,k.box(.012,.05,.003,K),0,.025,0);for(const x of [-.1,.1])k.put(s,k.box(.012,.05,.003,K),x,-.015,0)}
 for(const [i,n,x] of [['r-tally','TALLY',1251],['r-gpio','GPIO',1707]]){const d=k.dsub(1.5,.33,25,{});d.children[1].material=P('#24272a');d.children.slice(2,27).forEach(m=>{m.material=P('#000000');m.scale.set(1.7,1.7,1)});Q(i,d,U(x),V(421));tx(n,U(x),V(357),.12);for(const a of [-1,1])k.put(b,k.cyl(.11,.1,MET,{seg:6}),U(x+a*182),V(422),.05)}
 {const y=V(465),z=[V(506),V(396)],Z=(a,c,m)=>zone(U(1750+a),U(1750+c),...z,m),t=V(427),h=V(409),N=(l)=>l.forEach((p,i)=>tx(i+1+'',p[0],t,.075,Wh,.065)),X2=x=>U(1750+x);Z(197,357,'#101113');Z(360,440,RD);Z(442,737,GR);Z(741,1630,BL);const o1=row(476,4,74.3,y,X2),i1=row(774,12,74.27,y,X2);
  set('r-refout',[[X2(239),y]],{zoom:2.4});set('r-refin',[[X2(313),y]],{zoom:2.4});set('r-mv1',[[X2(399),y]],{zoom:2.4});set('r-out1',o1,{zoom:3});set('r-in1',i1,{zoom:5});N(o1);N(i1);tx('REF',X2(237),h,.075,Wh,.065);tx('OUT',X2(237),t,.075,Wh,.065);tx('REF',X2(316),h,.075,Wh,.065);tx('IN',X2(316),t,.075,Wh,.065);tx('MV',X2(399),h,.075,Wh,.065);tx('OUT',X2(399),t,.075,Wh,.065);tx('OUT',X2(589),h,.075,Wh,.065);tx('IN',X2(1184),h,.075,Wh,.065)}
}

/* ================= 1RU Audio Breakout Unit ================= */
function ufAbu(k){
 const T=k.T,{P,MET,BLK,PLATE,ALU,GOLD,SILV}=ufMats(k),W=17.5,FW=18.9,FH=1.7,H=1.52,L=7.24,R=new T.Group;R.scale.setScalar(UF_S);k.scene.add(R);const O=k.put(R,new T.Group,0,FH/2,0);
 {const g=new T.Group;O.add(g);k.put(g,k.box(W,H,L-.12,ALU),0,0,-.06);k.part('a-body',g,{at:[W*.2,H/2,-1.5],n:[0,1,0],zoom:16})}
 const g=k.put(O,new T.Group,-FW/2,-FH/2,L/2-.12),q=105.8,X=x=>x/q,Y=y=>(374-y)/q;
 {const f=new T.Group;f.add(ufPlate(k,FW,FH,[[X(34),Y(216)],[X(34),Y(349)],[X(1964),Y(216)],[X(1964),Y(349)]],[],.12,PLATE));g.add(f);k.part('a-front',f,{at:[X(1700),Y(215),.13],n:[0,0,1],zoom:12})}
 const tx=(s,x,y,h=.11)=>k.put(g,k.text(s,{h,color:'#e3e6e8'}),X(x),Y(y),.125),ln=(a,b)=>k.put(g,k.box(X(b-a),.03,.004,'#dfe3e5'),X((a+b)/2),Y(360),.123),xs=i=>167+97.85*i;
 for(let i=0;i<15;i++)k.put(g,k.screw(.055),X(125+97.8*i),Y(247),.12);for(const x of [306,697,1089,1480])k.put(g,k.screw(.055),X(x),Y(330),.12);
 const push=(o)=>k.put(o,k.rbox(.36,.17,.05,.08,'#d9dcde',.01),0,.53,0),pin=(o,r,z,m,h)=>{for(const [x,y] of [[-.16,0],[.16,0],[0,-.16]])k.put(o,k.cyl(r,h,m,{seg:14}),x,y,z)};
 for(let i=0;i<8;i++){const o=new T.Group;o.add(k.ring(.43,.36,.07,'#151618'));o.add(k.cyl(.36,.05,'#2a2d30'));k.put(o,k.ring(.3,.27,.02,'#2c2f31'),0,0,.05);k.put(o,k.cyl(.13,.012,'#000000'),0,0,.05);pin(o,.055,.05,'#000000',.012);pin(o,.022,.052,GOLD,.014);push(o);k.put(o,k.text('PUSH',{h:.07,color:'#141516'}),0,.53,.055);k.part('a-in',k.put(g,o,X(xs(i)),Y(288),.12),{zoom:3});tx(i+1+'',xs(i),344)}
 const male=(id,i)=>{const o=new T.Group;o.add(k.ring(.43,.34,.09,SILV));o.add(k.cyl(.34,.015,'#4b5053'));for(const [x,y] of [[-.15,-.02],[.15,-.02],[0,.12]].map(([x,y])=>[x,-y]))k.put(o,k.cyl(.035,.09,'#e4e8ea',{seg:14}),x,y,.01);k.part(id,k.put(g,o,X(xs(i)),Y(288),.12),{zoom:3})};
 for(let i=0;i<5;i++){male('a-out',8+i);tx(i+1+'',xs(8+i),344)}
 {const o=new T.Group;o.add(k.ring(.43,.36,.07,'#151618'));o.add(k.cyl(.36,.06,'#2a2d30'));pin(o,.06,.06,'#000000',.012);pin(o,.024,.062,GOLD,.014);push(o);k.put(o,k.text('PUSH',{h:.07,color:'#141516'}),0,.53,.055);k.part('a-aesin',k.put(g,o,X(xs(13)),Y(288),.12),{zoom:3});tx('1',xs(13),344)}
 male('a-aesout',14);tx('1',xs(14),344);
 tx('ANALOG IN',508,361,.13);ln(132,445);ln(571,885);tx('ANALOG OUT',1145,361,.13);ln(912,1068);ln(1222,1375);tx('AES IN',1437,361,.13);tx('AES OUT',1541,361,.13);
 {const o=new T.Group;o.add(k.rbox(X(158),X(50),.02,.02,'#050607',.004));k.put(o,k.screen(X(146),X(38),256,(c,w,h)=>{c.fillStyle='#5aa3d8';c.fillRect(0,0,w,h)}),0,0,.024);k.part('a-disp',k.put(g,o,X(1700),Y(292),.12),{zoom:3})}
 k.part('a-knob',k.put(g,k.knob(.22,.42,{n:18,mark:0,m:P('#121315')}),X(1850),Y(289),.12),{zoom:3,turn:1});
 /* back */
 const b=k.put(O,new T.Group,W/2,-H/2,-L/2);b.rotation.y=Math.PI;const U=x=>(x-24)/112.8,V=y=>(192-y)/112.8,K='#141516',t2=(s,x,y,h=.12)=>k.put(b,k.text(s,{h,color:K,w:700}),U(x),V(y),.008),Q=(i,o,x,y,e={})=>k.part(i,k.put(b,o,U(x),V(y),0),{az:-.12,el:.12,zoom:3,...e});
 [95,175].forEach((x,n)=>{const o=new T.Group;o.add(k.cyl(.23,.05,MET,{seg:6}));o.add(k.ring(.17,.12,.16,'#1a1c1e'));k.put(o,k.cyl(.12,.05,'#050606'),0,0,.02);k.put(o,k.cyl(.035,.14,GOLD),0,0,.02);Q('a-psu',o,x,126);t2('PS'+(n+1),x,90)});
 {const o=new T.Group;o.add(k.frame(.48,.43,.05,.05,.02,MET));o.add(k.plate([[-.19,-.16],[.19,-.16],[.19,.06],[.1,.16],[-.1,.16],[-.19,.06]],.03,'#0a0b0c',0));k.put(o,k.box(.2,.12,.06,'#e8e8e4'),0,0,.01);Q('a-usb',o,268,137);t2('USB',270,100)}
 for(const [i,n,x] of [['a-tally','TALLY',582],['a-gpio','GPIO',877]]){Q(i,k.dsub(1.66,.28,37,{}),x,143);t2(n,x,108);for(const a of [-105.5,105.5])k.put(b,k.cyl(.08,.1,MET,{seg:6}),U(x+a),V(143),0)}
 for(const [i,x] of [['a-ref',1044],['a-fin',1141],['a-fout',1221],['a-sin',1318],['a-sout',1396]]){const o=k.bnc();o.scale.setScalar(.62);Q(i,o,x,144)}
 t2('REF',1045,108);t2('TO FRAME',1182,82);t2('IN',1141,108);t2('OUT',1221,108);t2('SDI 1',1356,82);t2('IN',1317,108);t2('OUT',1396,108);
}
function u6Build(k,id,D){return id=='abu'?ufAbu(k):u6Frame(k,D)}
