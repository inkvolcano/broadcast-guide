/* Ross Carbonite Ultra 3D models: CUF-124 (the frame) and the 1RU Audio Breakout Unit. Inches; 1 inch = UF_S units.
   Positions: measured from the vector drawings in the Hardware QuickStart (4841DR-200-15). Sizes: Configuration Guide (4841DR-100-09.2), page 36.
   Colours and shapes: the front and rear photos in the Carbonite Ultra brochure. */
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

/* ================= CUF-124: the frame, 1 rack unit ================= */
function ufFrame(k){
 const T=k.T,{P,MET,BLK,BODY,PLATE,ALU,GOLD,SILV}=ufMats(k),W=17.5,FW=18.98,H=1.63,FH=1.71,L=10,R=new T.Group;R.scale.setScalar(UF_S);k.scene.add(R);const O=k.put(R,new T.Group,0,FH/2,0),zf=L/2,zr=-L/2;
 {const g=new T.Group;O.add(g);k.put(g,k.box(W,H,L-.5,ALU),0,0,-.24);k.part('f-body',g,{at:[W*.2,H/2,-2],n:[0,1,0],zoom:18})}
 /* ---- front: x from the left, y from the lower edge ---- */
 const g=k.put(O,new T.Group,-FW/2,-FH/2,zf-.12),q=105.4,X=x=>x/q,Y=y=>(180.5-y)/q,ho=(a,b,c,d)=>ufRR(new T.Path,X(a),Y(d),X(c),Y(b),.07);
 const arch=()=>{const p=new T.Path;p.moveTo(X(118),.035);p.quadraticCurveTo(X(143),Y(176),X(153),Y(146));p.quadraticCurveTo(X(160),Y(112),X(184),Y(111));p.quadraticCurveTo(X(800),Y(88),X(1396),Y(110));p.quadraticCurveTo(X(1415),Y(112),X(1420),Y(146));p.quadraticCurveTo(X(1428),Y(172),X(1450),.035);p.lineTo(X(118),.035);return p};
 {const f=new T.Group;f.add(ufPlate(k,FW,FH,[[X(40),Y(25)],[X(40),Y(157)],[X(1960),Y(25)],[X(1960),Y(157)]],[arch(),ho(1518,20,1594,166),ho(1642,37,1714,166),ho(1744,37,1816,166)],.12,PLATE));
  k.put(f,k.box(W-.1,H-.02,.02,BLK),FW/2,FH/2,-.23);
  for(const [a,b,c,d] of [[1518,20,1594,166],[1642,37,1714,166],[1744,37,1816,166]])k.put(f,k.frame(X(c-a)+.02,X(d-b)+.02,.2,.02,.07,'#111214'),X((a+c)/2),(Y(b)+Y(d))/2,-.2);
  g.add(f);k.part('f-front',f,{at:[X(1000),Y(30),.13],n:[0,0,1],zoom:13})}
 const ink=(s,x,y,h,o={})=>k.put(g,k.text(s,{h,color:'#e3e6e8',...o}),x,y,.125);
 ink('Ultra',X(265),Y(52),.62,{w:700});k.put(g,k.box(X(995),.018,.004,'#dfe3e5'),X(890),Y(54),.123);ink('SOFTWARE DEFINED LIVE PRODUCTION ENGINE',X(1215),Y(66),.09,{w:700});
 ink('UPGRADE',X(1675),Y(29),.1);ink('POWER',X(1777),Y(29),.1);
 {const u=new T.Group,c='#e3e6e8',bar=(x,y,w,a)=>{const m=k.put(u,k.box(w,.014,.004,c),x,y,0);m.rotation.z=a||0};bar(0,0,.36);k.put(u,k.cyl(.03,.004,c),-.18,0,0);k.put(u,k.cyl(.03,.004,c,{seg:3}),.19,0,0);bar(-.05,.032,.09,.8);bar(.02,.063,.09);k.put(u,k.cyl(.024,.004,c),.07,.063,0);bar(0,-.032,.09,-.8);bar(.06,-.063,.08);k.put(u,k.box(.042,.042,.004,c),.1,-.063,0);k.put(g,u,X(1492),Y(93),.122)}
 /* the light behind the word CARBONITE. One panel per state; two colours next to each other mean that it changes from one to the other */
 const x0=X(112),x1=X(1456),gw=x1-x0,gh=.8,glow=(a,b)=>{const s=k.screen(gw,gh,1400,(c,w,h)=>{const f=(col,l,r)=>{const e=c.createLinearGradient(0,0,0,h);if(col=='#ffffff'){e.addColorStop(0,'#ffffff');e.addColorStop(1,'#d9dcde')}else{e.addColorStop(.05,col);e.addColorStop(.3,col);e.addColorStop(.75,'#e9e6f2');e.addColorStop(1,'#d6d8dc')}c.fillStyle=e;c.fillRect(l,0,r-l,h);if(col!='#ffffff'){c.globalAlpha=.42;c.fillStyle=col;c.fillRect(l,0,r-l,h);c.globalAlpha=1}};f(a,0,b?w/2:w);if(b)f(b,w/2,w);
   c.fillStyle='#17181a';c.textAlign='left';c.textBaseline='middle';c.font='900 100px "Arial Black",Arial,sans-serif';const t='CARBONITE',m=c.measureText(t),z=(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)||74,Lx=X(263)-x0,Rx=X(1314)-x0,k1=w/gw;c.save();c.translate(Lx*k1,h-(Y(139))*k1);c.scale((Rx-Lx)*k1/m.width,X(64)*k1/z);c.fillText(t,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2||0);c.restore()});return s};
 const cols={norm:['#7a1cff'],hw:['#2438ff','#ffffff'],sw:['#2438ff'],upg:['#ffc21a','#ffffff'],net:['#8a2be2','#19b562'],fan:['#f0222b','#19b562'],warn:['#f0222b','#ffffff'],crit:['#f0222b']};
 for(const i in cols){const e=new T.Group;e.add(glow(...cols[i]));k.put(g,e,(x0+x1)/2,gh/2,-.17);k.part('g-'+i,e,{at:[0,.2,.02],n:[0,0,1],zoom:11});if(i=='norm')for(const j in cols){if(j!='norm')k.extra('g-'+j,e,true)}else k.extra('g-'+i,e)}
 /* USB port and the two switches, set back in the plate */
 {const o=new T.Group;o.add(k.frame(.27,.56,.05,.03,.02,MET));o.add(k.box(.21,.5,.02,'#050606'));k.put(o,k.box(.075,.42,.035,'#e8e8e4'),-.035,0,.01);k.part('f-usb',k.put(g,o,X(1555),Y(93),-.19),{zoom:3})}
 for(const [i,x] of [['f-upg',1680],['f-power',1779]]){const o=new T.Group;o.add(k.rbox(.52,.82,.05,.03,'#151618',.01));const r=k.put(o,k.rbox(.4,.68,.12,.02,'#1c1e20',.02),0,0,.05);r.rotation.x=-.12;if(i=='f-power'){k.put(r,k.text('ON',{h:.1,color:'#e3e6e8'}),0,.12,.125);k.put(r,k.text('OFF',{h:.1,color:'#e3e6e8'}),0,-.2,.125)}else k.put(r,k.box(.26,.03,.01,'#55595c'),0,.1,.12);k.part(i,k.put(g,o,X(x),Y(103),-.19),{zoom:3})}
 /* ---- back: u from the left, v from the lower edge ---- */
 const b=k.put(O,new T.Group,W/2,-H/2,zr);b.rotation.y=Math.PI;
 const K='#141516',tx=(s,u,v,h=.1,c=K)=>k.put(b,k.text(s,{h,color:c,w:700}),u,v,.012),Q=(i,o,u,v,x={})=>k.part(i,k.put(b,o,u,v,x.z||0),{az:-.12,el:.12,zoom:3,...x});
 const zone=(u0,u1,c)=>k.put(b,k.rbox(u1-u0,.507,.008,.04,P(c),0),(u0+u1)/2,.383,0);
 [.459,1.115].forEach((u,n)=>{const o=new T.Group,iv='#e9e7de';o.add(k.rbox(.45,.44,.2,.02,iv,.01));k.put(o,k.box(.2,.2,.14,iv),0,.31,.07);for(const x of [-.095,.095])for(const y of [-.095,.095]){k.put(o,k.box(.15,.15,.01,'#0a0b0c'),x,y,.2);k.put(o,k.box(.05,.05,.012,'#d9b45a'),x,y,.203)}Q('r-psu',o,u,.586);tx('PS'+(n+1),u,1.08,.12)});
 {const o=new T.Group;o.add(k.frame(.62,.46,.05,.035,.02,MET));o.add(k.box(.54,.38,.02,'#1a1c1e'));for(let i=0;i<8;i++)k.put(o,k.box(.03,.24,.03,'#c9a24c'),-.196+i*.056,.05,.02);k.put(o,k.box(.26,.08,.02,'#060707'),0,-.19,.012);Q('r-serial',o,1.85,1.185);tx('SERIAL',1.85,.83,.12)}
 {const o=k.rj45();o.scale.set(.9,.84,1);Q('r-net',o,2.703,1.168);const e=new T.Group;for(const [x,y] of [[0,.07],[-.1,-.06],[.1,-.06]])k.put(e,k.frame(.08,.06,.006,.014,.004,K),x,y,0);k.put(e,k.box(.21,.012,.006,K),0,.01,0);k.put(e,k.box(.012,.05,.006,K),0,.025,0);for(const x of [-.1,.1])k.put(e,k.box(.012,.05,.006,K),x,-.012,0);k.put(b,e,2.703,.735,.004)}
 {const o=new T.Group;o.add(k.cyl(.075,.01,'#020203'));k.put(o,k.cyl(.042,.01,'#020203'),0,-.158,0);Q('r-upgd',o,1.592,.416,{zoom:2.4});tx('UPGD',1.592,.545,.085)}
 {const o=new T.Group;o.add(k.box(.45,.11,.02,'#020203'));k.put(o,k.box(.4,.03,.024,'#4a4e50'),0,.02,0);Q('r-sd',o,1.951,.424,{zoom:2.4});tx('SD',1.951,.572,.085)}
 for(const [i,n,u] of [['r-tally','TALLY',4.213],['r-gpio','GPIO',6.47]]){{const d=k.dsub(1.6,.36,25,{});d.children[1].material=P('#24272a');d.children.slice(2,27).forEach(m=>{m.material=P('#000000');m.scale.set(1.7,1.7,1)});Q(i,d,u,1.185)};tx(n,u,.879,.12);for(const a of [-.92,.92])k.put(b,k.cyl(.11,.1,MET,{seg:6}),u+a,1.185,0)}
 {const o=new T.Group;o.add(k.box(.66,.24,.04,'#050606'));for(let i=0;i<8;i++){k.put(o,k.box(.055,.12,.03,'#6d7274'),-.27+i*.077,-.005,.03);k.put(o,k.box(.055,.055,.05,'#e9ebec'),-.27+i*.077,.03,.03)}Q('r-dip',o,8.325,1.11);tx('1 2 3 4 5 6 7 8',8.325,.879,.085)}
 for(const [i,n,u] of [['r-ltc','LTC',9.244],['r-aes','AES1',9.787],['r-aes','AES2',10.334]]){const o=new T.Group;o.add(k.frame(.48,.3,.16,.02,.01,'#4d9a78'));o.add(k.box(.44,.26,.03,'#1c4a36'));for(let j=0;j<3;j++){k.put(o,k.box(.12,.2,.02,'#0b2a1d'),-.15+j*.15,-.01,.03);k.put(o,k.box(.035,.035,.1,'#d5d8da'),-.15+j*.15,-.02,.05)}Q(i,o,u,1.129,{zoom:2.6});tx(n,u,.814,.12)}
 {const o=new T.Group;o.add(k.box(.354,.267,.01,'#050606'));Q('r-open',o,10.95,1.037,{zoom:2.4})}
 {const pp=[],Hx=(x,y)=>pp.push([x/228.6,(404-y)/228.6,.004]);for(const [x,y] of [[548,222],[772,222],[883,222],[1105,222],[1218,222],[1329,222],[1553,222],[1662,222],[1719,192],[1775,222]])Hx(x,y);
  for(let r=0;r<5;r++)for(let i=0;i<12;i++)pp.push([8.75+((r%2?610:665)+111.2*i)/228.6,(843-533-32*r)/228.6,.004]);const h=new T.Group;h.add(ufMany(k,ufHex(k,.122),pp,P('#010101')));b.add(h);k.part('r-vent',h,{at:[14.2,1.1,.02],n:[0,0,1],zoom:5})}
 /* HD-BNC rows on their colour strips */
 zone(2.397,3.119,'#1a1b1d');zone(3.15,4.628,'#b5272d');zone(4.654,8.39,'#1f8f3e');zone(8.416,17.398,'#2a7fc0');const v=.389,V3=.2,w='#ffffff',row=(a,n)=>[...Array(n)].map((_,i)=>[a+i*.3756,v]);
 const set=(i,l,x)=>k.part(i,ufBncs(k,b,l,SILV,P,GOLD),{at:[l.reduce((s,p)=>s+p[0]/l.length,0),v,.3],az:-.12,el:.12,zoom:3.4,...x});
 set('r-refout',[[2.572,v]],{zoom:2.4});set('r-refin',[[2.944,v]],{zoom:2.4});tx('REF',2.6,.575,.085,w);tx('OUT',2.572,V3,.08,w);tx('IN',2.944,V3,.08,w);
 const mv=row(3.32,4),out=row(4.825,10),inn=row(8.578,24);set('r-mv',mv);set('r-out',out,{zoom:4.4});set('r-in',inn,{zoom:7});tx('MV OUT',3.41,.575,.085,w);tx('OUT',4.83,.575,.085,w);tx('IN',8.53,.575,.085,w);
 mv.forEach((p,i)=>tx(i+1+'',p[0],V3,.08,w));out.forEach((p,i)=>tx(i+5+'',p[0],V3,.08,w));inn.forEach((p,i)=>tx(i+1+'',p[0],V3,.08,w));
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
function ufBuild(k,id){return id=='abu'?ufAbu(k):ufFrame(k)}
