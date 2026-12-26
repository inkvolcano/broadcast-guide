/* Hollyland Mars 400S Pro and Mars 400S Pro II, transmitter and receiver: 110 x 72 x 33.5 mm (Pro II manual, PDF p. 17). Measured from the drawing on PDF p. 9 of the Pro II manual (the Pro manual has the same one), colors and print from product photos. 1 unit = 11 mm. */
function mars4Screen(id){return (c,W,H)=>{const q=W/158,tx=id[0]=='t',two=id[1]=='2',F=(t,x,y,s,b='400',al='center')=>{c.fillStyle='#fff';c.font=b+' '+s*q+'px Arial,Helvetica,sans-serif';c.textAlign=al;c.fillText(t,x*q,y*q)},bars=(x,y)=>[4,6.5,9,11].forEach((h,i)=>{c.fillStyle='#fff';c.fillRect((x+i*3.4)*q,(y-h)*q,1.7*q,h*q)}),L=(p,w=1)=>{c.strokeStyle='#fff';c.lineWidth=w*q;c.beginPath();p.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x*q,y*q));c.stroke()};
 c.fillStyle='#050607';c.fillRect(0,0,W,H);L([[51,0],[51,79]]);L([[51,23],[158,23]]);L([[51,57],[158,57]]);
 F('E101010',106,16.5,13.5);F('CH2',106,50,28,'700');F('1080P60',106,73,13.5);
 F('1',20,17,11);bars(26,17);if(tx){F('2',20,33,11);bars(26,33);L([[20.5,22.5],[25,27]]);L([[25,22.5],[20.5,27]])}
 {const u=two||!tx,x=u?10:16,y=39;L([[x,y],[x+14,y],[x+14,y+13],[x,y+13],[x,y]],1.1);L([[x+1,y+10],[x+5,y+5],[x+8,y+9],[x+10,y+7],[x+13,y+10]],1.1);if(u){L([[29,39],[43,39],[43,52],[29,52],[29,39]],1.1);L([[31,46],[41,46]],1.1);L([[34,46],[36,43],[38,43]],1.1);L([[35,46],[37,49],[39,49]],1.1)}}
 c.fillStyle='#fff';for(let i=0;i<3;i++){c.beginPath();const a=i*2.094-.6;c.ellipse((13+3.6*Math.cos(a))*q,(66+3.6*Math.sin(a))*q,4*q,2.6*q,a+.6,0,7);c.fill()}F('8.1v',37,70,11.5)}}
function buildMars4(k,id){
 const H=HL(k,1/11),T=k.T,m=H.m,Pi=Math.PI,tx=id[0]=='t',two=id[1]=='2',root=H.group(null),S=.3416,X=x=>(x-572)*S,Y=y=>(581-y)*S,P=a=>H.ccw(a.map(([x,y])=>[X(x),Y(y)])),zc=12;
 const bd=()=>k.mat('#1b1f20',{roughness:.6}),dk=()=>k.mat('#0c0e0f',{roughness:.75}),lt=()=>k.mat('#25292a',{roughness:.6}),flat=c=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear()}),ink='#d2d6d8';
 const O=P([[411,513],[429,495],[717,495],[733,512],[733,651],[722,661],[515,661],[490,686],[424,686],[411,672],[411,657],[425,642],[425,595],[411,578]]);
 root.add(H.loft([[-zc,H.inset(O,2.2)],[-zc+2.6,O],[zc-3,O],[zc,H.inset(O,3)]],bd())[0]);
 for(const w of [[[505,496],[522,477],[526,477],[526,496]],[[641,496],[623,477],[619,477],[619,496]]])H.put(root,H.plate(P(w),22,bd(),.8),0,0,-11);
 H.put(root,H.box(100*S,8*S,20,.6,bd(),.3),X(572.5),Y(491),-10);
 for(let i=0;i<9;i++)H.put(root,H.box(2.1,7,23.4,.5,lt(),.4),X(525+i*11.8),Y(487),-11.7);
 H.put(root,H.plate(P([[515,660],[588,660],[570,670],[515,670]]),7,dk(),.4),0,0,-10.5);
 /* ---- front */
 const f=H.group(root,0,0,zc);
 {const r=H.group(f,X(509),Y(578));r.add(H.ring(19.8,18.2,.5,dk()));r.add(H.ring(18.2,12.9,1.3,lt()));for(const a of [Pi/6,Pi*5/6,-Pi/2]){const g=H.group(r);g.rotation.z=a;H.put(g,H.cyl(1.4,.08,'#000000'),14.6,0,1.3)}for(const a of [Pi/2,-Pi/6,Pi*7/6]){const g=H.group(r);g.rotation.z=a;H.put(g,H.cyl(1.7,.1,dk()),13.4,0,1.3)}
  const g=H.group(r);g.add(H.cyl(12.9,.9,two?flat(tx?'#b3262f':'#1d3f9e'):flat('#090a0b')));k.part('light',g,{zoom:6,n:[0,0,1]})}
 {const pn=P([[563,540],[678,540],[684,532],[702,532],[709,540],[725,540],[725,616],[709,616],[702,625],[684,625],[678,616],[563,616]]);H.put(f,H.plate(pn,.35,lt(),.1),0,0,0)}
 for(const a of [[[558,536],[573,515],[598,515],[583,536]],[[604,536],[620,515],[687,515],[676,536]],[[564,623],[578,623],[592,640],[578,640]],[[588,623],[603,623],[618,640],[603,640]],[[619,623],[687,623],[676,640],[633,640]]]){const p=P(a);H.put(f,H.plate(H.inset(p,-.3),.1,dk(),.02),0,0,-.05);H.put(f,H.plate(H.inset(p,.3),.16,bd(),.02),0,0,-.05)}
 {const g=H.group(f,X(618),Y(578),.35);g.add(H.box(37.2,20.4,.4,2.4,'#050607',.1));H.put(g,k.screen(m(33),m(16.5),632,mars4Screen(id)),0,0,.43);k.part('lcd',g,{zoom:5.5,n:[0,0,1]})}
 for(const [i,y,s] of [['up',543,1],['ok',578,0],['down',613,-1]]){const g=H.group(f,X(693),Y(y),.35);g.add(H.ring(4,3,.3,lt()));g.add(H.cyl(2.8,1.1,lt()));if(s){const t=H.plate(H.ccw([[-1,-.6*s],[1,-.6*s],[0,.95*s]]),.08,flat(ink),.01);H.put(g,t,0,0,1.1)}else H.put(g,H.box(1.6,1.6,.08,.1,flat(ink),.01),0,0,1.1);k.part(i,g,{press:.03,zoom:4.5,n:[0,0,1]})}
 {const g=H.group(f,X(434),Y(673));const a=H.text(tx?'TRANSMITTER':'RECEIVER',1.7,ink,{w:700}),b=H.text(two?'Mars 400S Pro II':'MARS 400S PRO',1.5,ink,{w:600});H.put(g,a,tx?7:5.2,3.2,.05);H.put(g,b,6.8,.9,.05);k.part('badge',g,{zoom:5,n:[0,0,1]})}
 /* ---- left side: vents and SDI */
 {const L=H.face(root,'front',X(411),0,0),v=H.group(L);for(const x of [-3.7,3.7])for(let i=0;i<12;i++)H.put(v,H.box(5,1,.08,.45,'#000000',.02),x,Y(515+i*5.55),0);k.part('vent',v,{zoom:6,n:[0,0,1]});
  const D=H.face(root,'front',X(425),0,0),g=H.group(D,0,Y(618));g.add(H.ring(7.8,6.1,.4,dk()));g.add(H.cyl(6.1,.1,'#050606'));g.add(H.bncG(4.8,8));k.part('sdi',g,{zoom:6,n:[0,0,1]});H.put(L,H.text(tx?'SDI IN':'SDI OUT',1.6,ink),0,Y(665),.05)}
 /* ---- antennas */
 {const g=H.group(root),a=H.group(root),bk=()=>k.mat('#101214',{roughness:.55});for(const s of [-1,1]){const x=s<0?460:683,t=H.face(g,'top',X(x),Y(495)-.2,-1);t.add(H.ring(5,3.9,.35,dk()));t.add(H.sma(3.1,6));const n=H.group(a,X(x),Y(495)+.5,-1),b=H.group(n);b.rotation.x=-Pi/2;b.add(H.lathe([[0,0],[4.6,0],[4.6,7],[4.3,7.5],[4.3,20],[0,20]],bk(),32));H.put(b,H.box(4,8,5,.8,bk(),.4),0,0,19);const j=H.group(n,0,22.5,0);j.rotation.z=-s*.78;const r=H.group(j);r.rotation.x=-Pi/2;H.put(r,H.lathe([[0,-4.5],[4.6,-4.5],[4.8,18],[4.1,26],[4.7,58],[4.7,58.3],[4.35,58.4],[4.35,59],[4.7,59.1],[4.7,60],[4.35,60.1],[4.35,60.7],[4.7,60.8],[4.6,64],[3.6,67],[1.8,68.4],[0,68.7]],bk(),32),0,0,0);H.put(j,H.box(10.2,1.6,1.6,.7,dk(),.2),0,0,-.8)}
  k.part('antsock',g,{zoom:8,n:[0,1,.1]});k.extra('ant',a);k.part('antenna',a,{zoom:16,n:[0,0,1]})}
 /* ---- cold shoe */
 {const B=H.face(root,'bottom',X(624.5),Y(661),0),g=H.group(B),c=()=>two?dk():k.mat(tx?'#8e141b':'#123a92',{metalness:.35,roughness:.4}),p=[];for(let i=0;i<96;i++){const a=i/96*2*Pi,r=12.8-.9*Math.max(0,Math.min(1,(Math.cos(a*8)+.2)*-3));p.push([r*Math.cos(a),r*Math.sin(a)])}H.put(g,H.plate(p,4.6,c(),.5),0,0,.4);H.put(g,H.cyl(9,.6,dk()),0,0,4.8);H.put(g,H.cyl(5.4,3,dk()),0,0,5);H.put(g,H.box(18.4,18.4,1.7,1.6,k.mat('#141617',{metalness:.5,roughness:.5}),.2),0,0,7);H.put(g,H.ring(3.4,2.9,.06,'#000000'),0,0,8.72);H.put(g,H.box(4.6,.7,.06,.2,'#000000',.01),0,0,8.72);k.part('shoe',g,{zoom:7,n:[0,0,1]})}
 /* ---- back, seen from behind (0.0846 mm per pixel of the enlarged drawing) */
 const B=H.group(root,0,0,-zc);B.rotation.y=Pi;const U=.0846,A=x=>(x-730)*U,V=y=>(524-y)*U,b=(p,x0,x1,y0,y1,z,d,mt,r=.5)=>H.put(p,H.box((x1-x0)*U,(y1-y0)*U,d,r,mt,Math.min(.25,d/3)),A((x0+x1)/2),V((y0+y1)/2),z),Q=a=>H.ccw(a.map(([x,y])=>[A(x),V(y)]));
 const scr=(p,x,y,z)=>{const c=H.group(p,A(x),V(y),z);c.add(H.ring(2.6,1.7,.4,dk()));c.add(H.cyl(1.7,.2,dk()));H.put(c,H.cyl(1,.06,'#000000',{seg:6}),0,0,.2)};scr(B,168,268,0);scr(B,1290,266,.9);scr(B,1290,860,0);
 {const g=H.group(B);b(g,104,960,310,806,-1,5,bd(),1);b(g,905,1002,302,812,-1,9.1,bd(),1.4);for(const y of [313,802])b(g,90,908,y-11,y+11,3,3.4,lt(),.4);for(const [x0,x1,y0,y1] of [[137,188,322,349],[572,626,322,349],[131,193,760,792],[568,630,760,792]])b(g,x0,x1,y0,y1,4.6,1.8,lt(),.3);
  for(const [x,y] of [[110,385],[352,427],[392,470],[410,512],[410,554],[392,597],[352,640],[110,682],[110,725]])b(g,x,872,y-9,y+9,4,1.1,lt(),.4);for(const y of [427,470,512,554,597,640])b(g,104,128,y-9,y+9,4,1.1,lt(),.4);
  for(const y of [357,757]){b(g,806,908,y-30,y+30,4,1.2,dk(),1.4);const c=H.group(g,A(870),V(y),6.4);c.rotation.y=Pi/2;const s=H.lathe([[0,-4.4],[.9,-4.2],[1.5,-1.5],[1.5,3.6],[0,3.6]],H.gold(),20);H.put(c,s,0,0,0)}scr(g,228,763,4);
  const F=H.group(g,A(282),V(533),4.02);for(let i=0;i<8;i++){const w=i%4==0?.6:.26,c0=i*Pi/4+Pi/2;const p=[];for(let j=0;j<=8;j++){const a=c0-w+j/8*2*w;p.push([8.9*Math.cos(a),8.9*Math.sin(a)])}for(let j=8;j>=0;j--){const a=c0-w+j/8*2*w;p.push([6.9*Math.cos(a),6.9*Math.sin(a)])}if(i%4==0||1)F.add(H.plate(H.ccw(p),.06,'#000000',.01))}
  k.part('batt',g,{zoom:9,n:[0,0,1]})}
 {const g=H.group(B);g.add(H.plate(Q([[315,304],[420,190],[510,190],[618,304]]),4.6,bd(),.6));H.put(g,H.ring(4.4,3.8,.3,dk()),A(466),V(255),4.6);H.put(g,H.cyl(3.8,1.6,lt()),A(466),V(255),4.4);k.part('release',g,{press:.02,zoom:5,n:[0,0,1]});b(B,414,520,326,354,3.8,3,dk(),.4)}
 B.add(H.plate(Q([[1002,280],[1026,258],[1318,258],[1350,284],[1350,508],[1292,570],[1292,628],[1275,645],[1026,645],[1002,622]]),.9,lt(),.3));B.add(H.plate(Q([[1020,292],[1034,276],[1262,276],[1262,300],[1334,300],[1334,505],[1276,565],[1276,628],[1034,628],[1020,612]]),1,bd(),.05));
 for(const y of [669,715])b(B,1002,1306,y-11,y+11,-.2,1.6,lt(),.4);
 {const u=H.group(B,A(1102),V(370),1);u.add(H.box(10.6,4.8,.1,2.3,dk(),.03));H.put(u,H.usbc(9,3.4),0,0,.05);k.part('usbc',u,{zoom:5,n:[0,0,1]});H.put(B,H.text('USB 5-12V',1.25,ink),A(1102),V(416),1.05);
  const p=H.group(B,A(1255),V(375),1);p.add(H.box(10.2,5.2,.1,2.5,'#050606',.03));p.add(H.box(9.4,4.4,.9,2.1,dk(),.3));k.part('power',p,{press:.02,zoom:5,n:[0,0,1]});H.put(B,H.text('ON/OFF',1.25,ink),A(1255),V(421),1.05);
  const h=H.group(B,A(1150),V(513),1);h.add(H.box(17.6,8,.08,1.6,dk(),.02));H.put(h,H.hdmi(15.2,5.8),0,0,.05);k.part('hdmi',h,{zoom:6,n:[0,0,1]});H.put(B,H.text(tx?'HDMI IN':'HDMI OUT',1.25,ink),A(1150),V(588),1.05);
  const d=H.group(B,A(1166),V(822));d.add(H.ring(7,4.9,1.6,bd()));d.add(H.cyl(4.9,.1,'#050606'));d.add(H.dcl(4,5));k.part('dcin',d,{zoom:6,n:[0,0,1]});H.put(B,H.text('6-16V DC',1.25,ink),A(1048),V(762),.08)}
 return root}
