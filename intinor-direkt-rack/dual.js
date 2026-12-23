/* Rear of the Intinor 1RU unit with two power supplies. Size 450 x 450 x 45 mm (data sheets).
   Positions are pixels of Intinor's straight rear photo (1RU dual power supply product page), scaled to 1900 px for 450 mm.
   No photo shows the front of this version, so the front is a blank plate that says so. */
window.ID_DUAL=k=>{
 const T=THREE,mm=11/482.6,px=450/1900,b=BM(k,mm*450/1235),q=1235/450,H=44.5,W=450,D=450;
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString();
 const steel=k.mat(dim('#c2c6c2',.36),{metalness:.6,roughness:.5,envMapIntensity:.4}),lid=k.mat(dim('#cfd3d4',.24),{metalness:.2,roughness:.6,envMapIntensity:.25}),card=k.mat(dim('#b5ab8c',.2),{metalness:.6,roughness:.45,envMapIntensity:.6}),chrome=k.mat('#7f8486',{metalness:.95,roughness:.32,envMapIntensity:.55}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),blk=b.body('#121315',{roughness:.6}),dark=b.black(),paper=()=>k.mat(dim('#f3f4f3',.42),{roughness:.8,envMapIntensity:.12});
 const X=x=>(x-950)*px,Y=y=>(97.5-y)*px,put=(f,o,x,y,z=0)=>k.put(f,o,x*mm,y*mm,z*mm),box=(w,h,d,m)=>k.box(w*mm,h*mm,d*mm,m),rb=(w,h,d,r,m,v=.3)=>k.rbox(w*mm,h*mm,d*mm,r*mm,m,v*mm);
 const lathe=(p,m,n=28)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*mm,z*mm)),n);g.rotateX(Math.PI/2);m=m.clone();m.side=T.DoubleSide;return k.mesh(g,m)};
 const at=(x0,x1,y0,y1,r=.5)=>[X((x0+x1)/2),Y((y0+y1)/2),(x1-x0)*px,(y1-y0)*px,r];
 const plate=(x0,x1,y0,y1,d,m,holes)=>{const c=(a,o,h)=>{const [x,y,w,t,r0]=a,A=w/2*mm,C=t/2*mm,R=Math.min((r0||0)*mm,A*.98,C*.98),U=x*mm,V=y*mm,p=h?new T.Path:new T.Shape;p.moveTo(U-A+R,V-C);p.lineTo(U+A-R,V-C);p.absarc(U+A-R,V-C+R,R,-Math.PI/2,0);p.lineTo(U+A,V+C-R);p.absarc(U+A-R,V+C-R,R,0,Math.PI/2);p.lineTo(U-A+R,V+C);p.absarc(U-A+R,V+C-R,R,Math.PI/2,Math.PI);p.lineTo(U-A,V-C+R);p.absarc(U-A+R,V-C+R,R,Math.PI,Math.PI*1.5);return p};
  const s=c(at(x0,x1,y0,y1,.4));for(const h of holes)s.holes.push(c(h,0,1));const g=new T.ExtrudeGeometry(s,{depth:d*mm,bevelEnabled:false,curveSegments:3});return k.mesh(g,m)};
 const root=k.group(null,0,0,0),R=k.face(root,'right',0,0,-D/2*mm),F=k.face(root,'left',0,0,D/2*mm);
 /* housing */
 {const g=new T.Group;for(const s of [-1,1])k.put(g,box(1.2,H-1,D-3,steel),s*(W/2-.6)*mm,0,0);k.put(g,box(W-1,1.2,D-3,steel),0,(-H/2+.6)*mm,0);k.put(g,box(W,1.2,D-2,lid),0,(H/2-.6)*mm,0);k.put(g,box(W-3,H-3,D-50,dark),0,0,16*mm);root.add(g);k.part('chassis',g,{zoom:17})}
 {const g=new T.Group;g.add(rb(W-1,H-1,1.4,.6,b.body('#3a3f41'),.2));put(g,k.text('No photo shows this front',{h:7*mm,color:'#eef1f1',w:600}),0,0,1.8);put(F,g,0,0,-1);k.part('front',g,{zoom:17})}
 put(R,box(W-4,H-3,.5,dark),0,0,-26);
 const pan=(r=2.9)=>{const g=new T.Group;g.add(lathe([[r,0],[r,.4],[r*.8,1.1],[r*.4,1.5],[0,1.6]],chrome));for(const a of [0,1])put(g,box(a?.55:r,a?r:.55,.3,dark),0,0,1.45);return g};
 const con=(id,o,x,y,z=.95,zoom=5)=>{put(R,o,X(x),Y(y),z);k.part(id,o,{zoom})};
 /* ---------- the two power supplies ---------- */
 for(const o of [0,248]){const g=new T.Group,hs=[];for(const [y0,y1] of [[27,60],[68,100],[103,139],[146,180]])for(const [a,c] of [[40,67],[87,112],[117,137]])hs.push(at(o+a,o+c,y0,y1,.8));
  g.add(plate(o+21,o+266,15,188,1.2,steel,hs));
  put(g,rb(110*px,138*px,3,.8,blk,.4),X(o+195),Y(89),1);
  {const p=[[-37,-50],[2,-50],[37,-22],[37,22],[2,50],[-37,50]].map(([x,y])=>[x*px*mm,y*px*mm]);const s=k.shape(p),c=k.mesh(new T.ShapeGeometry(s),dark);put(g,c,X(o+199),Y(88),4.1);for(const [x,y] of [[16,29],[-8,0],[16,-29]])put(g,box(7,1.6,6,chrome),X(o+199+x*.7),Y(88-y),4)}
  /* bent handle */
  {const c=new T.CatmullRomCurve3([[138,33,0],[112,33,9],[84,34,15],[68,42,17],[65,60,17.5],[65,146,17.5],[68,164,17],[84,171,15],[112,172,9],[138,172,0]].map(([x,y,z])=>new T.Vector3(X(o+x)*mm,Y(y)*mm,(z+1)*mm)),false,'catmullrom',.4);g.add(k.mesh(new T.TubeGeometry(c,60,1.75*mm,12),blk))}
  put(g,rb(70*px,24*px,6,1,k.mat(dim('#80484f',.2),{roughness:.6,envMapIntensity:.15}),.5),X(o+206),Y(173),1);
  {const l=new T.Group;l.add(lathe([[2.5,0],[2.5,1],[1.8,1.4],[1.5,.8]],blk));put(l,lathe([[1.5,0],[1.2,.8],[0,1.1]],b.body('#4a4d4f')),0,0,.4);put(g,l,X(o+158),Y(172),1.2)}
  R.add(g);k.part(o?'psu2':'psu1',g,{zoom:6})}
 put(R,box(1,H-3,8,steel),X(270),0,-3);put(R,box(1,H-3,8,steel),X(515),0,-3);
 /* ---------- middle section ---------- */
 const hs=[];
 for(const [a,c] of [[67,93],[102,130],[139,165]])hs.push(at(530,554,a,c));
 for(let r=0;r<4;r++)for(const x of [572,598.5,623.5,648.5,675,700])hs.push(at(x,x+19.5,28.5+25*r,48.5+25*r,.4));hs.push(at(575,584,128,148),at(575,584,155,170));
 hs.push(at(806,822,29,48,.4));for(let i=0;i<13;i++)hs.push(at(880+25.2*i,899.5+25.2*i,27,47,.4));
 for(let r=0;r<3;r++){hs.push(at(1038,1049,53+25*r,73+25*r,.4));for(let c=0;c<6;c++)hs.push(at(1056+25*c,1075.5+25*c,53+25*r,73+25*r,.4))}hs.push(at(1187,1198,128,146,.4),at(1181,1203,154,166,1.4));
 const usb=[[765,112,0],[765,148,0],[841,112,1],[841,148,1]];for(const [x,y] of usb)hs.push([X(x),Y(y),13.6,5.8,.3]);
 {const p=plate(520,1232,10,186,1.2,steel,hs);put(R,p,0,0,-.4);k.part('vents',p,{zoom:12})}
 for(const [x,y] of [[551,40],[1220,39]])put(R,pan(),X(x),Y(y),.8);
 const rj=()=>{const g=new T.Group;g.add(b.rj45(15.4*q,12*q));return g};
 con('ipmi',rj(),763,65);con('ip1',rj(),917,139);con('ip2',rj(),993,139);
 const tag=(x0,x1,y0,y1,t)=>{const g=new T.Group;put(g,rb((x1-x0)*px,(y1-y0)*px,.3,.6,paper(),0),0,0);for(const [s,x,y,h] of t)put(g,k.text(s,{h:h*mm,color:'#111416',w:700}),X(x)-X((x0+x1)/2),Y(y)-Y((y0+y1)/2),.5);put(R,g,X((x0+x1)/2),Y((y0+y1)/2),1)};
 tag(825,874,29,90,[['IPMI',849.5,80,2.9]]);tag(881,1028,59,109,[['IP1',912,83,3.4],['IP2',992,83,3.4]]);
 {const x=X(849.5),y=Y(51),o=[[-3.6,-2.6],[3.6,-2.6],[3.6,1.4],[1.7,1.4],[1.7,2.8],[-1.7,2.8],[-1.7,1.4],[-3.6,1.4]],l=[];o.forEach((p,i)=>{const n=o[(i+1)%o.length];l.push([new T.PlaneGeometry((Math.abs(n[0]-p[0])+.3)*mm,(Math.abs(n[1]-p[1])+.3)*mm),(p[0]+n[0])/2*mm,(p[1]+n[1])/2*mm,0])});const m=b.merge(l,b.body('#111416'));m.castShadow=false;put(R,m,x,y,1.5);put(R,k.frame(9.8*mm,8.6*mm,.1*mm,.28*mm,.3*mm,'#111416'),x,y,1.4)}
 for(const [x,y,blue] of usb){const g=new T.Group,w=13.2,h=5.6;g.add(k.frame(w*mm,h*mm,3*mm,.55*mm,.5*mm,chrome));put(g,box(w-1,h-1,.4,dark),0,0,.3);put(g,box(w*.8,h*.32,2.4,k.mat(blue?dim('#1553d6',.4):'#0c0d0e',{roughness:.6,envMapIntensity:.15})),0,blue?h*.14:h*.12,.5);con('usb',g,x,y,-1.6,4.6)}
 const post=()=>{const g=new T.Group,n=new T.CylinderGeometry(2.7*mm,2.7*mm,4*mm,6);n.rotateX(Math.PI/2);put(g,k.mesh(n,chrome),0,0,2);g.add(k.cyl(1.4*mm,4.1*mm,dark));return g};
 const dee=(w,h,rows,c,male)=>{const g=new T.Group,o=[[-w/2,h*.5],[w/2,h*.5],[w*.44,-h*.5],[-w*.44,-h*.5]].reverse(),S=z=>k.shape(o.map(p=>p.map(v=>v*z*mm)));put(g,rb(w+15,h+3.4,1,1,chrome),0,0);g.add(k.ext(S(1),6*mm,chrome,.5*mm));put(g,k.ext(S(.9),.6*mm,k.mat(dim(c,.4),{roughness:.6,envMapIntensity:.15}),0),0,0,male?5.6:5.8);const l=[];rows.forEach((m,r)=>{for(let i=0;i<m;i++){const e=new T.CylinderGeometry(.5*mm,.5*mm,(male?2:.3)*mm,10);e.rotateX(Math.PI/2);l.push([e,(i-(m-1)/2+(rows.length==3&&r==1?-.35:0))*w*.155*mm,((rows.length-1)/2-r)*h*.26*mm,(male?6.6:6.45)*mm])}});g.add(b.merge(l,male?gold:dark));for(const x of [-1,1])put(g,post(),x*(w/2+4.1),0,.8);return g};
 con('serial',dee(18.4,8.6,[5,4],'#15171a',1),655,147,.8);con('screen',dee(16.6,8.3,[5,5,5],'#1a4fd0'),1109,147.5,.8);
 /* ---------- section with the video card ---------- */
 {const h=[at(1239,1256,20,51),at(1224,1254,61,91),at(1224,1254,99,126),at(1224,1254,137,165),at(1265,1284,31,65),at(1265,1284,76,108),at(1264,1291,118,126,.2),at(1274,1294,135,165,2.3)];
  for(let i=0;i<10;i++)h.push(at(1301+37.5*i,1329+37.5*i,107,126,.4));for(let i=0;i<12;i++)h.push(at(1301+37.4*i,1329+37.4*i,135,163,.4),at(1301+37.4*i,1329+37.4*i,173,181,.2));h.push(at(1750,1765,138,163,.4));for(let i=0;i<6;i++)h.push(at(1455+37.9*i,1483+37.9*i,18,31,.4));
  const p=plate(1233,1790,10,186,1.2,steel,h);put(R,p,0,0,-3);k.part('vents',p,{zoom:12});put(R,rb(10*px,70*px,.8,.3,chrome),X(1305),Y(71),-1.8)}
 put(R,rb(412*px,62*px,1,.4,card),X(1561),Y(69),-1.6);
 {const sock=[1392,1442,1492,1542,1595].map(x=>[x,59]).concat([1415,1467,1516,1569].map(x=>[x,85])),g=new T.Group;sock.forEach(([x,y],i)=>{const s=new T.Group;if(!i)s.add(lathe([[4.1,0],[4.1,.5],[0,.5]],gold));s.add(lathe([[3.3,0],[3.3,1.6],[2.7,1.8],[2.7,6.2],[3.1,6.5],[3.1,8],[2.5,8.4],[2.2,8.4],[2.1,3]],chrome));for(const a of [0,1])put(s,k.cyl(.45*mm,.8*mm,chrome),0,0,0);put(s,k.cyl(2.1*mm,.2*mm,b.body('#d8d2c0')),0,0,4.6);put(s,lathe([[.5,0],[.5,2.6],[0,2.8]],gold,12),0,0,4.8);put(g,s,X(x),Y(y),0)});put(R,g,0,0,-.6);k.part('sdi',g,{zoom:5,at:[X(1495)*mm,Y(72)*mm,.2]})}
 {const g=new T.Group;g.add(lathe([[5.4,0],[5.4,7],[4.8,7.8],[3.2,7.8],[3.1,7]],blk,36));put(g,pan(3.1),0,0,6.4);put(R,g,X(1357),Y(46),-.4)}
 /* bracket on the right with two slots and screws */
 {const g=plate(1815,1897,10,186,1.6,steel,[at(1845,1890,52,70,2),at(1845,1890,146,164,2)]);put(R,g,0,0,1);put(R,box(1.6,H-3,6,steel),X(1800),0,-2);put(R,box(80*px,H-6,.3,dark),X(1856),0,.4);for(const y of [61,155])put(R,lathe([[2.8,0],[2.6,1],[1.4,2],[0,2.2]],chrome),X(1845),Y(y),2.6);put(R,rb(26*px,30*px,1.4,.5,steel),X(1811),Y(102),1.6);put(R,pan(),X(1811),Y(102),3)}
};
