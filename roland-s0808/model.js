/* Roland S-0808 in 3D, millimetres, scale 1/22. 220 x 176 mm, 156.6 mm high with feet and handles. The unit stands with its panel up.
   Places and sizes: dimension drawing (Owner's Manual p. 31), side holes p. 9; printing: picture of the panel (p. 8); colors: Roland's product photos. */
function buildS0808(k){
 const K=SmallKit(k,1/22),{T,P,u,root,dk,HOLE,BLK,CHR,NI,NI2,fc,screw,sheet,tx,box,ln,xlr,lamp,part,rb,cy,rg,pl,put}=K,N=()=>new T.Group,DS=k.mat('#1b1b22',{metalness:.7,roughness:.35}),BODY=dk('#101112',.5,.14),H=60,G='#cdc2b3',D='#1a1718';
 /* X, Y = dots of the dimension drawing; 4.205 per mm, middle (672.5, 648) */
 const X=x=>(x-672.5)/4.205,Y=y=>(648-y)/4.205,TP=fc('top',0,H,0),sc=(x,y,r=2.7,z=0)=>screw(TP,x,y,r,z,DS);
 {const b=rb(220,176,109,11.5,BODY,.4);put(fc('top',0,H-110.6,0),b,0,0,0);k.part('case',b);const p=rb(219,175,1.6,11.2,dk('#121210',.6,.1),.25);put(TP,p,0,0,-1.6);k.part('case',p);
  const B=fc('bottom',0,H-110.6,0),pb=rb(216,172,1,10,dk('#2a2b2d',.5,.2));put(B,pb,0,0,0);k.part('case',pb);for(const x of [-65,65])for(const y of [42,-62])k.part('case',screw(B,x,y,3,1,DS));
  for(const x of [-98.6,98.6])for(const y of [-76,76]){const f=cy(10,10,dk('#0d0e0f',.8,.05),{top:9});put(B,f,x*.985,y,1);k.part('feet',f)}}
 /* holes for the battery plate holder on the short side, threads and seam lines on the long side that is the bottom when the panel faces the room */
 {const R=fc('rear',110,H,0);for(const y of [-10.5,-101.5])for(const x of [-42.6,42.6]){const g=N();g.add(rg(3.1,1.5,.25,dk('#2c2d2f',.45,.2)));g.add(cy(1.5,.1,HOLE));part(R,'plate',g,x,y,.05)}
  const F=fc('left',0,H,88);for(const [x,y] of [[-60,-25.4],[60,-25.4],[-70,-85.4],[70,-85.4]]){const g=N();g.add(rg(2.6,1.9,.2,NI2));g.add(cy(1.9,.1,HOLE));part(F,'taps',g,x,y,.05)}
  for(const x of [-85,85]){const l=K.bx(.35,109,.08,HOLE);put(F,l,x,-55,.02)}for(const x of [-80,80])for(const y of [-17,-97])k.part('case',screw(F,x,y,2.7,.05,DS))}
 /* handles: 8 mm bar, 35 mm high, 108 mm long */
 for(const x of [-102,102]){const pts=[],r=10,a=50,h=31;const add=(y,z)=>pts.push(new T.Vector3(0,u(y),u(z)));add(-a,-1);add(-a,h-r);for(let i=1;i<8;i++){const t=i/8*Math.PI/2;add(-a+r-Math.cos(t)*r,h-r+Math.sin(t)*r)}add(-a+r,h);add(a-r,h);for(let i=1;i<8;i++){const t=i/8*Math.PI/2;add(a-r+Math.sin(t)*r,h-r+Math.cos(t)*r)}add(a,h-r);add(a,-1);
  const c=new T.CurvePath();for(let i=1;i<pts.length;i++)c.add(new T.LineCurve3(pts[i-1],pts[i]));const m=new T.Mesh(new T.TubeGeometry(c,220,u(4),20,false),k.mat('#b9bbbd',{metalness:.9,roughness:.3}));m.castShadow=true;part(TP,'handle',m,x,0,0)}
 for(const [x,y] of [[382,305],[962,305],[237,378],[1107,378],[281,676],[1064,676],[237,906],[1107,906],[390,995],[954,995]])k.part('case',sc(X(x),Y(y),3));
 const p3=[[-4,0],[4,0],[0,-4.3]],xl=(id,m,pins,x,y)=>{const g=xlr(m,pins,11);part(TP,id,g,X(x),Y(y),.1);for(const q of [-1,1])k.part(id,sc(X(x)+q*9.95,Y(y)-q*9.95,2.7,.1));return g};
 for(const y of [427.5,575])for(const x of [338,473,607,826])xl(x<600?'in14':x<700?'in56':'in78',0,p3,x,y);
 for(const y of [756,903])for(const x of [338,473,607,742])xl('out',1,p3,x,y);
 for(const y of [427.5,575])for(const x of [708,927]){const g=N(),h=cy(6.4,1.7,NI,{seg:6});g.add(cy(6.7,.5,NI2));put(g,h,0,0,.5);put(g,rg(5,3.3,3.6,CHR),0,0,.4);put(g,cy(3.3,.1,HOLE),0,0,2.3);part(TP,x<800?'in56':'in78',g,X(x),Y(y),.1)}
 const sw=(id,x,y,w,h,dx)=>{const g=N();g.add(rb(w,h,.3,.2,HOLE));put(g,rb(2.6,h-1.2,2,.2,k.mat('#23242a',{roughness:.4})),dx,0,.2);part(TP,id,g,X(x),Y(y),.1)};
 sw('hiz',1011,460,7.1,4.7,-1.6);sw('hiz',1011,607,7.1,4.7,-1.6);sw('mode',877,787,8.3,4.6,-1.7);
 {const g=N();g.add(rb(13.5,11.2,1.8,2.4,dk('#151617',.5,.14),.5));put(g,rb(9.8,7.6,.2,.6,HOLE),0,0,1.75);put(g,rb(8.4,6.3,2.4,.6,dk('#0c0e22',.4,.2),.4),0,0,1.8);part(TP,'mute',g,X(877),Y(932),.1)}
 {const g=xlr(0,[],11),j=P.rj45();j.scale.setScalar(.78);j.traverse(o=>{if(o.material&&o.material.metalness===.9)o.material=BLK});j.rotation.z=Math.PI;put(g,j,0,0,2.95);part(TP,'reac',g,X(1011),Y(756),.1);for(const q of [-1,1])k.part('reac',sc(X(1011)+q*9.95,Y(756)-q*9.95,3,.1))}
 xl('dc',1,[[-5.3,-.4],[-2.4,-4.3],[2.4,-4.3],[5.4,-.4]],1011,903);
 k.part('reacled',lamp(TP,X(944),Y(787),1.5,'#58e04a',()=>0,.1));k.part('power',lamp(TP,X(944),Y(935),1.5,'#ff4a26',()=>0,.1));
 {const g=P.de9();part(TP,'remote',g,X(992),Y(366),.1)}
 /* printing: dots of the picture on p. 8, 7.865 per mm, middle (819.6, 718.7) */
 sheet(TP,218,174,.06,7.865,819.6,718.7,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,o),B=(c,x0,y0,x1,y1,r)=>{g.fillStyle=c;box(g,x0,y0,x1,y1,r,1)},C=(c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},L=(w,...p)=>ln(g,w,...p);
  const xi=[194,446,698,1107],yi=[306,582],xo=[194,446,698,950],yo=[920,1195],K1={c:'#0d0c0c',b:600,f:'Arial'},W1={c:G,f:'Arial'};
  t('S-0808',446,80,56,{...W1,b:700,w:246});t('8x8 I/O UNIT',698,95,27,{...W1,b:700,w:222});
  g.fillStyle=G;g.beginPath();[[68,132],[1255,132],[1255,266],[1578,266],[1578,702],[68,702]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();
  g.strokeStyle='#1d1a1b';g.lineWidth=4;g.beginPath();g.moveTo(1255,180);g.lineTo(100,180);g.arc(100,212,32,-Math.PI/2,Math.PI,true);g.stroke();t('INPUT',698,154,33,{...K1,w:130});
  yi.forEach((y,r)=>xi.forEach((x,i)=>{if(i>1){const j=i===2?886:1296;g.fillStyle='#0b0a0a';g.fillRect(x+90,y-12,j-x-90,24);if(i===3){g.fillRect(j,y-12,130,24);B('#0b0a0a',1409,y-12,1497,y+87,8);t('Hi-Z',1452,y-25,17,{...K1,w:43});t('OFF',1428,y+2,15,{...W1,w:38});t('ON',1472,y+2,15,{...W1,w:29});g.strokeStyle=G;L(4,1441,y+14,1441,y+36);L(4,1465,y+14,1465,y+36)}C('#0b0a0a',j,y,62)}
   B('#0b0a0a',x,y-93,x+112,y-47,8);C('#0b0a0a',x,y,102);for(const q of [-1,1])C('#0b0a0a',x+q*78,y+q*78,28);t(String(2*i+r+1),x+91,y-70,26,{...W1,b:700})}));
  t('+PHANTOM [+48V/14mA]',180,723,11,{...W1,w:220});t('"See Owner\'s Manual/Voir cahier d\' instructions"',518,723,11,{...W1,w:405});
  const fr=(x0,y0,yb,x1,y1,op)=>{/* title bar with a thin frame under it */B(G,x0,y0,x1,yb,3);g.fillStyle=G;g.fillRect(x0,yb-2,9,y1-yb);g.beginPath();g.moveTo(x0+9,yb-1);g.lineTo(x0+40,yb-1);g.arc(x0+34,yb+25,25,-Math.PI/2,Math.PI,true);g.fill();g.strokeStyle=G;g.lineWidth=4;g.beginPath();g.moveTo(x0+5,y1-12);g.arc(x0+14,y1-10,9,Math.PI,Math.PI/2,true);g.lineTo(x1,y1-1);g.stroke()};
  fr(68,748,802,1068,1325);t('OUTPUT',571,779,33,{...K1,w:178});L(4,1067,802,1067,1325);
  yo.forEach((y,r)=>xo.forEach((x,i)=>{B(G,x,y-97,x+113,y-50,8);t(String(2*i+r+1),x+94,y-73,26,{...K1,b:700})}));
  fr(1273,105,141,1578,243);t('REMOTE',1415,124,25,{...K1,w:138});
  fr(1098,749,792,1287,1046);t('REAC MODE',1192,771,25,{...K1,w:175});
  g.strokeStyle=G;const R=(s,x,y,r=12)=>{g.lineWidth=2.6;g.beginPath();g.arc(x,y,r,0,7);g.stroke();t(s,x,y,s.length>1?11:14,W1)};R('M',1156,860);R('S',1250,860);L(2.6,1168,860,1238,860);L(2.6,1142,880,1263,880);R('M',1156,901);R('S',1250,901);R('SP',1250,929);L(2.6,1168,901,1181,901);L(2.6,1225,901,1238,901);box(g,1181,890,1225,912,0,0,2.6);t('HUB',1203,901,14,{...W1,w:36});L(2.6,1203,912,1203,929,1238,929);
  L(4,1184,1008,1184,1030,1170,1030);L(4,1215,1008,1215,1030,1229,1030);g.fillStyle=G;for(const x of [1184,1200,1215])g.fillRect(x-4,1005,8,8);t('M',1158,1031,15,W1);t('S',1200,1031,15,W1);t('SP',1245,1031,15,{...W1,w:25});
  fr(1098,1100,1172,1287,1325);t('MUTE ALL',1195,1121,24,{...K1,w:162});t('OUTPUTS',1195,1152,24,{...K1,w:152});
  g.strokeStyle=G;L(3,1362,751,1310,751,1304,757,1304,1040,1310,1046,1573,1046,1578,1040,1578,800);L(3,1496,751,1524,751);t('REAC',1430,753,16,{...W1,b:700,i:1,w:122});t('EMBEDDED POWER',1430,774,12,{...W1,i:1,w:164});t('(DC IN)',1375,797,13,{...W1,w:57});
  L(3,1364,1074,1310,1074,1304,1080,1304,1203);L(3,1451,1074,1494,1074);L(3,1578,1118,1578,1254);t('DC IN',1407,1073,18,{...W1,w:74});
  /* pin picture */g.lineWidth=2.4;g.beginPath();g.arc(1540,1083,27,0,7);g.stroke();[[1524,1083],[1533,1097],[1550,1094],[1560,1080]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,4,0,7);g.stroke()});t('1',1503,1075,11,W1);t('2',1512,1111,11,W1);t('3',1567,1111,11,W1);t('4',1578,1080,11,W1);
  L(3,1304,1324,1304,1227,1358,1227,1366,1244,1388,1272,1388,1324,1304,1324);L(3,1411,1324,1574,1324,1578,1318,1578,1303);t('POWER',1347,1308,14,{...W1,w:68});t('12-18 V/3 A',1477,1308,14,{...W1,w:102});
  box(g,1561,1257,1645,1302,0,0,2.6);L(2.6,1561,1279,1645,1279);L(2.6,1617,1257,1617,1302);t('pin 1',1589,1268,11,{...W1,w:39});t('pin 4',1589,1291,11,{...W1,w:39});L(2.6,1625,1268,1637,1268);L(2.6,1625,1291,1637,1291);L(2.6,1631,1285,1631,1297)},G,12);
 /* script lettering on the long side opposite the mounting threads */
 {const f=fc('right',0,H,-88);sheet(f,150,30,.06,1,0,0,g=>tx(g,'Digital Snake',0,0,9,{c:'#c9cacb',i:1,f:'"Segoe Script","Brush Script MT",cursive',w:105}),G,12);f.children[f.children.length-1].position.y=u(-45)}
 K.done();
}
