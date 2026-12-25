/* RED Cine-Broadcast: 3D models of the module, the 7" viewfinder and both base stations.
   Positions are read from the drawings in the operation guide 955-0228 (PDF p. 8-26 and 38-45); each view has its own function that turns a pixel of the drawing into mm.
   Colours, and labels that differ from the drawings, follow RED's product photos on www.reddigitalcinema.com/red-cine-broadcast-pack .
   S = units per mm, chosen per device so that each fills the view. */
window.CB_BUILD=(k,model)=>{
const T=k.T,PI=Math.PI,S={mod:.07,vf:.058,half:.055,full:.04}[model];
const blk=k.mat('#17181a',{roughness:.62,metalness:.15}),bd=k.mat('#0e0f10',{roughness:.7,metalness:.1}),dk=k.mat('#030303',{roughness:.9}),key=k.mat('#1b1d1f',{roughness:.5}),nik=k.mat('#a9adad',{metalness:.85,roughness:.3}),pl=k.mat('#a2a5a3',{metalness:.7,roughness:.42}),gold=k.mat('#b58a35',{metalness:.85,roughness:.3}),steel=k.mat('#3a3d40',{metalness:.7,roughness:.4}),ins=k.mat('#a8a598',{roughness:.6}),lamp=k.mat('#c9cccb',{roughness:.35}),INK='#e6e8e8';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,Math.min(r,w/2-.01,h/2-.01)*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top!=null?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.3)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S);
const flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false,side:T.DoubleSide}),ink=(g,c=INK)=>{const o=new T.Mesh(g,flat(c));o.userData.ink=1;return o},rot=(o,a)=>{o.rotation.z=a;return o};
/* text: h = height of the capitals in mm, W = width in mm if the drawing gives it */
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.45*S,color:o.c||INK,w:o.w||600,align:o.align});if(o.W)t.scale.x*=o.W/(t.geometry.parameters.width*t.scale.x/S);else t.scale.x*=o.sx||.95;return t};
const line=(p,pts,w=.3,z=.08,c=INK)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=ink(new T.PlaneGeometry(l*S,w*S),c);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}},dots=(p,a,b,n,r=.22,z=.08)=>{for(let i=0;i<=n;i++)put(p,ink(new T.CircleGeometry(r*S,8)),a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,z)},rect=(p,x,y,w,h,lw=.35,z=.08)=>line(p,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2],[x-w/2,y-h/2]],lw,z);
const LX=t=>{t.geometry.computeBoundingBox();const b=t.geometry.boundingBox;return (b.min.x<-.0001?-b.min.x:0)*t.scale.x/S};
const chev=(p,x,y,r,a,z=.08)=>{const o=ink(new T.ShapeGeometry(k.shape([[-r,r*.8],[0,-r*.9],[r,r*.8],[0,r*.15]].map(q=>q.map(v=>v*S)))));o.rotation.z=a;return put(p,o,x,y,z)};
/* the RED name in block letters, traced from the drawing on p. 41 (842-1158 x 1054-1134 px) */
const RED=[[[[842,1055],[928,1055],[944,1070],[944,1087],[922,1095],[944,1104],[944,1134],[912,1134],[912,1105],[888,1105],[888,1134],[842,1134]],[[885,1070],[905,1070],[905,1089],[885,1089]]],[[[959,1055],[1038,1055],[1038,1070],[1000,1070],[1000,1086],[1031,1086],[1031,1103],[1000,1103],[1000,1117],[1038,1117],[1038,1134],[959,1134]]],[[[1055,1055],[1128,1055],[1157,1070],[1157,1120],[1128,1134],[1055,1134]],[[1097,1070],[1115,1070],[1115,1118],[1097,1118]]]];
const redLogo=(W,o={})=>{const g=new T.Group,q=W/316*S,f=p=>p.map(([x,y])=>[(x-1000)*q,(1094.5-y)*q]);for(const [a,b] of RED){if(o.line){for(const r of [a,b])if(r){const c=f(r).map(p=>p.map(v=>v/S));line(g,[...c,c[0]],o.line,0,o.c)}}else{const s=k.shape(f(a));if(b)s.holes.push(new T.Path(f(b).reverse().map(p=>new T.Vector2(...p))));g.add(ink(new T.ShapeGeometry(s),o.c))}}return g};
/* the outlined name on the base stations */
const outline=(s,w,h,lw=5)=>{const c=document.createElement('canvas');c.width=1536;c.height=Math.round(1536*h/w);const g=c.getContext('2d');g.font=`900 ${c.height*1.18}px "Arial Black","Barlow Semi Condensed",Arial,sans-serif`;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#c4c8c8';const m=g.measureText(s).width;g.setTransform((c.width-20)/m,0,0,1,10,0);g.strokeText(s,0,c.height*.54);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;return o};
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
const pt=(id,o,x)=>k.part(id,o,x);

/* ---------- small parts, all in mm ---------- */
const scr=(p,x,y,z=0,r=1.7,m=steel)=>{const g=G(p,x,y,z);g.add(cyl(r,.35,m));for(const a of [0,PI/2]){const o=box(r*1.2,r*.24,.06,dk);o.rotation.z=a+.3;put(g,o,0,0,.36)}return g};
const hole=(p,x,y,r,z=0)=>{const g=G(p,x,y,z);g.add(ring(r+.9,r,.25,steel));put(g,cyl(r,.08,dk),0,0,.02);put(g,ring(r*.85,r*.75,.1,'#3b3e40'),0,0,.05);return g};
const slot=(p,x,y,w,h,z=0)=>put(p,rb(w,h,.12,9,dk,.02),x,y,z);
const bnc=(l=8,hex)=>{const g=new T.Group;g.add(hex?cyl(7.4,1.6,nik,{seg:6}):cyl(6.3,.7,nik));g.add(cyl(4.9,l,nik));put(g,cyl(4.2,.1,ins),0,0,l-.05);put(g,ring(4.9,4.1,.5,nik),0,0,l-.1);put(g,cyl(1.3,.7,ins),0,0,l-.1);put(g,cyl(.65,.9,gold),0,0,l-.1);for(const s of [-1,1])put(g,box(1.8,1.6,1.6,nik),s*5.3,0,l*.62);return g};
const xlr=(n,male,w=26,h=31,o={})=>{const g=new T.Group,r=Math.min(w,h)*.36;g.add(rb(w,h,1.4,1.6,pl,.2));for(const s of [-1,1])scr(g,s*w*.38,s*(male?-1:-1)*-h*.39*-1*(o.flip?-1:1),1.4,1.6,nik);const c=G(g,0,o.dy??-1.2,1.4);
 if(male){c.add(ring(r*1.06,r*.93,2,pl));put(c,cyl(r*.94,.1,dk),0,0,.02);const a=n==3?[[-.42,.12],[.42,.12],[0,-.42]]:n==4?[[-.42,.3],[.42,.36],[-.24,-.36],[.3,-.28]]:[[-.5,.05],[.5,.05],[-.32,-.36],[.32,-.36],[0,-.52]];for(const [x,y] of a)put(c,cyl(r*.085,3,nik),x*r,y*r,.1);put(c,cyl(r*.14,1.9,pl),r*.62,r*.72,0)}
 else{c.add(ring(r*1.05,r*.8,1.2,steel));put(c,ring(r*.82,r*.72,1.7,nik),0,0,0);put(c,cyl(r*.72,.6,'#23262b'),0,0,0);const a=n==3?[[-.36,.1],[.36,.1],[0,-.34]]:[[-.46,.16],[.46,.16],[-.32,-.22],[.32,-.22],[0,-.4]];for(const [x,y] of a)put(c,cyl(r*.115,.08,dk),x*r,y*r,.62);put(c,box(r*1.1,r*.12,.3,nik),0,r*.52,.6);
  const q=put(g,rb(w*.36,h*.17,1.6,1.3,pl,.3),0,h*.5,2.2);const s=box(w*.17,h*.13,1.5,pl);put(g,s,0,h*.39,2.2);put(g,txt('PUSH',1.5,{w:600,c:'#3b3e40'}),0,h*.5,3.9)}return g};
const lemo=(r,n,h=5)=>{const g=new T.Group;g.add(ring(r*1.22,r*.72,1.2,nik));g.add(ring(r,r*.72,h,nik));put(g,cyl(r*.72,.2,dk),0,0,h-2.6);const c=n==9?[[0,0],...Array.from({length:8},(_,i)=>[Math.cos(i*PI/4),Math.sin(i*PI/4)])]:Array.from({length:n},(_,i)=>[Math.cos((i+.5)*2*PI/n),Math.sin((i+.5)*2*PI/n)]);for(const [x,y] of c)put(g,cyl(r*.09,1.6,gold,{seg:10}),x*r*(n==9?.48:.36),y*r*(n==9?.48:.36),h-2.4);put(g,cyl(.35,.1,'#b3261e'),0,r*.86,h);return g};
/* 12-pin and 6-pin round connectors (LENS, REMOTE) */
const hiro=(r,n,h=6)=>{const g=new T.Group;g.add(cyl(r*1.25,1,steel));g.add(ring(r,r*.78,h,nik));put(g,cyl(r*.78,.3,'#1a1c1e'),0,0,h-3);const a=n==12?[...Array.from({length:8},(_,i)=>[.55*Math.cos(i*PI/4+.39),.55*Math.sin(i*PI/4+.39)]),...Array.from({length:4},(_,i)=>[.22*Math.cos(i*PI/2+.79),.22*Math.sin(i*PI/2+.79)])]:Array.from({length:6},(_,i)=>[.45*Math.cos(i*PI/3),.45*Math.sin(i*PI/3)]);for(const [x,y] of a)put(g,cyl(r*.075,.4,gold,{seg:10}),x*r,y*r,h-2.75);for(const a of [0,2.1,4.2]){const o=box(r*.14,r*.24,h-.2,nik);o.position.set(Math.cos(a)*r*.74*S,Math.sin(a)*r*.74*S,h/2*S);o.rotation.z=a-PI/2;g.add(o)}return g};
const rj45=(w=16,h=12)=>{const g=new T.Group;g.add(frame(w,h,1.2,1,.4,nik));g.add(box(w-1.6,h-1.6,.12,dk));put(g,box(w*.5,1.4,.1,'#15171a'),0,h*.36,.1);for(let i=0;i<8;i++)put(g,box(.45,2.6,.5,gold),(i-3.5)*1.05,-h*.27,.1);return g};
const usbc=v=>{const g=new T.Group,q=G(g);q.add(frame(9.2,3.5,1,.45,1.7,nik));q.add(rb(8.2,2.6,.08,1.2,dk,.02));put(q,box(6,.7,.6,steel),0,0,.05);if(v)q.rotation.z=PI/2;return g};
const sfp=()=>{const g=new T.Group;g.add(frame(16,12,1.3,.9,.4,nik));g.add(box(14.3,10.4,.1,dk));put(g,box(12,.6,.4,gold),0,-1.6,.1);for(const s of [-1,1])put(g,box(1,6,.9,nik),s*7,0,.1);return g};
const tog=(h=7,at=1)=>{const g=new T.Group;g.add(rb(3,h,.15,1.5,dk,.03));const l=G(g,0,at*(h/2-1.6),0);l.add(cyl(.8,2.6,nik));put(l,new T.Mesh(new T.SphereGeometry(1.35*S,16,12),nik),0,0,3);g.userData.t=l;return g};
const sw=(w,h,at=1,hz)=>{const g=new T.Group;g.add(rb(w,h,.3,.4,dk,.05));put(g,rb(hz?w*.46:w*.8,hz?h*.8:h*.46,1.7,.25,key,.15),hz?at*w*.23:0,hz?0:at*h*.23,.2);for(let i=-1;i<2;i++)put(g,box(hz?.16:w*.6,hz?h*.6:.16,.12,'#33363a'),hz?at*w*.23+i*.6:0,hz?0:at*h*.23+i*.6,1.88);return g};
const knob=(r,h,a=-.6,m=key)=>{const g=new T.Group;g.add(cyl(r*.95,h,m,{top:r*.9}));for(let i=0;i<30;i++){const t=i/30*PI*2,o=box(r*.08,r*.1,h*.82,m);o.position.set(Math.cos(t)*r*.94*S,Math.sin(t)*r*.94*S,h*.42*S);o.rotation.z=t;g.add(o)}put(g,ink(new T.CircleGeometry(.32*S,12),'#0a0a0a'),Math.sin(a)*r*.6,Math.cos(a)*r*.6,h+.03);put(g,cyl(.3,.05,'#d9dcdc'),Math.sin(a)*r*.6,Math.cos(a)*r*.6,h);return g};
const jack=(r,ro)=>{const g=new T.Group;g.add(ring(ro,r*1.12,2,nik));put(g,ring(r*1.12,r,1.4,steel),0,0,0);g.add(cyl(r,.1,dk));return g};
const ptap=()=>{const g=new T.Group;g.add(plate([[-4.9,-8],[1.9,-8],[4.6,-5.6],[4.6,5.6],[1.9,8],[-4.9,8]],1.1,dk,.2));put(g,plate([[-3.4,-6.6],[1,-6.6],[3.2,-4.6],[3.2,4.6],[1,6.6],[-3.4,6.6]],.5,'#1d1f21',.1),0,0,1);for(const s of [-1,1]){put(g,cyl(1.65,.12,dk),0,s*3.8,1.5);put(g,cyl(1.1,.3,gold),0,s*3.8,1.5)}return g};
const head=(p,x,y,r=2.6,z=.08)=>{put(p,ink(new T.RingGeometry(r*.72*S,r*S,24,1,0,PI)),x,y,z);for(const s of [-1,1])put(p,ink(new T.CircleGeometry(r*.5*S,16)),x+s*r*.82,y-r*.25,z)};
const cap=()=>{const g=new T.Group;g.add(cyl(12.6,3,bd));for(const z of [3.4,5.6])put(g,ring(11.8,9,1.6,bd),0,0,z);put(g,cyl(11,9,bd,{top:9.6}),0,0,3);return g};
/* SMPTE 304M face as the manual draws it (p. 23, 26): one in the middle, four large and two small round it */
const smpte=r=>{const g=new T.Group;g.add(ring(r,r*.82,3,nik));g.add(cyl(r*.83,.4,'#1b1d1f'));put(g,cyl(r*.24,.8,ins),0,0,.3);for(let i=0;i<6;i++){const a=PI/2+i*PI/3,s=i%3==0;put(g,cyl(r*(s?.16:.24),.8,s?nik:gold),Math.cos(a)*r*.55,Math.sin(a)*r*.55,.3)}put(g,cyl(.6,.2,'#b3261e'),0,r*.9,2.95);return g};

if(model=='mod')module();else if(model=='vf')finder();else base(model=='full');

/* =================================================================== */
function module(){
const cam=G(k.scene,0,0,100),pr=(q,x0,x1,m,b=.6)=>{const g=F(cam,x0,0,0,[0,0,-1],[0,1,0]);g.add(plate(q,x1-x0,m,b));return g};
const f=(a,b)=>[(a-835)/9.29,(880-b)/9.29],r=(a,b)=>[-(1844-a)/9.21,(714-b)/9.23],l=(a,b)=>[(a-4)/9.21,(714-b)/9.23],e=(a,b)=>[(a-75)/9.32-63.9,(874-b)/9.31],t=(a,b)=>[-(1870-a)/8.385,63.9-(b-62)/8.43],bt=(a,b)=>[(a-197)/8.36,63.9-(b-62)/8.43];
const FR=(u=0)=>F(cam,0,0,-u,[1,0,0],[0,1,0]),R=x=>F(cam,x,0,0,[0,0,1],[0,1,0]),L=x=>F(cam,x,0,0,[0,0,-1],[0,1,0]),U=y=>F(cam,0,y,0,[0,0,1],[1,0,0]),B=y=>F(cam,0,y,0,[0,0,-1],[1,0,0]),E=u=>F(cam,0,0,-u,[-1,0,0],[0,1,0]);
/* front block with the V-mount side */
pr([[0,63],[1.2,66],[8,70.2],[17,71.7],[73,71.7],[73,-73.6],[10,-73.6],[3,-71.5],[.4,-66]],-46.4,46.4,blk,1.2);
for(const u of [29.4,51]){const o=box(93,145.5,.5,dk);put(cam,o,0,-.95,-u)}
/* frame in the middle that carries the EVF and lens arm */
pr([[72.5,71.5],[84.6,71.5],[84.6,-73.5],[72.5,-73.5]],-46.5,63.3,blk,.5);pr([[84.4,71],[88.4,71],[88.4,-73],[84.4,-73]],-46,63.2,bd,.2);
pr([[672,58],[672,130],[640,150],[640,800],[610,820],[610,1290],[640,1330],[640,1393],[783,1393],[783,58]].map(q=>l(...q)),46,63.5,blk,.5);
{const g=FR(84.6);g.add(plate([[1270,1028],[1393,1028],[1497,1105],[1497,1345],[1420,1420],[1270,1420]].map(q=>f(...q)),18.8,blk,.8))}
/* arm on the other side: lower part and the block with EVF and LENS */
{const g=R(-46.6);g.add(plate([[1067,300],[1360,300],[1360,328],[1318,318],[1255,362],[1255,1180],[1205,1370],[1067,1370]].map(q=>r(...q)),32.8,blk,.8));const h=FR(84.6);h.add(plate([[76,176],[84,167],[362,167],[430,238],[430,500],[92,490],[76,440]].map(q=>f(...q)),32.1,blk,.9));
 const b=E(84.6),z=.05;put(b,rb(21.5,98,.1,2,bd,.02),...e(1290,1060),z);for(const x of [1202,1239,1277,1313])slot(b,...e(x,1226),2,49.4,z+.1);for(const q of [[1363,947],[1363,1490]])scr(b,...e(...q),.1,2)}
/* rear body */
pr([[88,71.7],[127.7,71.7],[151,60],[151,-73.4],[88,-73.4]],-48.7,34.4,blk,.8);
pr([[88,71.7],[127.7,71.7],[156.7,56.8],[181.5,57.3],[183.4,55],[195.6,-1],[196.3,-22.3],[163.3,-38],[164.4,-62.4],[153,-73.4],[88,-73.4]],-45.8,34.4,blk,.5);
pr([[88,71.7],[125.5,71.7],[129.4,56],[153,35],[162.7,28],[162.7,-35.5],[156.7,-35.7],[156.7,-73.4],[88,-73.4]],34.4,63.9,blk,.7);
for(const [a,b] of [[54.2,63.9],[-48.7,-38]])pr([[84.6,-72],[152.5,-72],[149,-77],[84.6,-77]],a,b,blk,.4);

/* ---- front: V-mount, LENS, USB, voltage switch, RED Connect ---- */
{const g=FR(),V=G(g);V.add(put(V,rb(41.5,60,2,2.5,blk,.4),0,12.2,0));const w=[[693,508],[977,508],[900,827],[773,827],[743,712],[852,682],[872,650],[852,615],[716,613]].map(q=>f(...q));put(V,plate(w,3.4,steel,.5),0,0,2);for(const q of [[760,556],[909,556],[835,762]])scr(V,...f(...q),5.4,1.6,nik);
 for(const s of [-1,1])for(let i=0;i<4;i++)chev(V,s*26.6,(880-(710+46.5*i))/9.29,2,0);
 /* hatched field round the top of the mount */
 {const q=[[570,665],[570,428],[1100,428],[1100,665],[1038,665],[1038,490],[632,490],[632,665],[570,665]].map(q=>f(...q));line(V,q,.35);for(let i=0;i<9;i++){const a=600+i*56;line(V,[f(a,432),f(a+56,486)],.25)}for(const s of [0,470])for(let i=0;i<4;i++)line(V,[f(575+s,492+i*45),f(628+s,536+i*45)],.25)}
 pt('vmount',V,{at:[0,12*S,5*S]});
 for(const x of [481,1188]){const [X]=f(x,0);put(g,rb(5,78,1,2.4,blk,.3),X,-33,0);for(const y of [945,1485])scr(g,...f(x,y),1,2.3);const h=G(g,...f(x,352),0);h.add(ring(7.4,6.8,.2,steel));scr(h,0,0,0,2.3)}
 put(g,rb(60.5,15.5,1,1,blk,.3),...f(835,1217),0);for(const x of [583,1085])scr(g,...f(x,1228),1,1.8);put(g,rb(46.4,23,.1,1,dk,.02),...f(835,1452),.05)}
{const g=FR(52.5);put(g,rb(21,18.2,1.4,2,blk,.3),...f(232,360),0);for(const q of [[302,298],[162,420]])scr(g,...f(...q),1.4,1.7);put(g,txt('LENS',2.9),...f(207,239),.1);chev(g,...f(152,238),1.4,0);const o=put(G(g),hiro(6.4,12,8),...f(232,360),1.4);g.add(o);pt('lens',o)}
{const g=FR(64.4);const q=G(g,...f(228,1047),0);put(q,rb(9.6,15.4,.3,4.8,bd,.1),0,0,0);const c=G(q,0,0,.3);c.add(usbc(1));put(q,cyl(3,.3,bd),-6.9,0,0);put(q,cyl(1,.2,dk),-6.9,0,.25);pt('usbcam',q);put(g,txt('USB',2.9),...f(163,953),.1);chev(g,...f(228,953),1.4,0);
 const s=G(g,...f(228,1307),0);s.add(rb(17.4,11.6,.4,2,bd,.1));put(s,sw(9.8,4,-1,1),0,0,.4);pt('volt',s);for(const [x,a,b] of [[165,'V-RAPTOR','14V'],[288,'V-RAPTOR XL','24V']]){put(g,rot(txt(a,2.3),PI/2),...f(x==165?148:309,x==165?1182:1163),.1);put(g,rot(txt(b,2.3),PI/2),...f(x==165?193:269,1186),.1);chev(g,...f(x==165?191:264,1232),1.6,0)}}
{const g=FR(65.8);const p=G(g,...f(1405,1224),0);p.add(rb(9,13.2,.4,.8,bd,.1));put(p,frame(7,11.4,6,.7,.4,nik),0,0,.3);put(p,box(5.4,9.8,.2,dk),0,0,.4);for(const s of [-1,1])for(let i=0;i<5;i++)put(p,box(.35,.35,1.2,gold),s*.9,(i-2)*1.6,.5);pt('rcport',p);for(const y of [1056,1392])scr(g,...f(1363,y),0,1.9)}
for(const q of [[1321,283],[1395,263],[1364,407],[1364,704],[1321,1502],[1395,1531]])scr(FR(72.4),...f(...q),0,2);

/* ---- top ---- */
{const g=U(71.7);{const o=redLogo(72,{line:.35,c:'#5d6162'});o.rotation.z=-PI/2;put(g,o,...t(911,538),.1)}
 const h=U(71.6);for(const y of [388,603,817])pt('mounts',hole(h,...t(1211,y),3.1),{n:[0,0,1]});for(const y of [476,728])pt('mounts',hole(h,...t(1211,y),1.7),{n:[0,0,1]});put(h,rot(txt('1/4-20',2,{w:500}),-PI/2),...t(1177,281),.1);put(h,rot(txt('M4',2,{w:500}),-PI/2),...t(1240,292),.1);line(h,[[1177,310],[1177,330],[1171,336],[1171,775],[1185,790]].map(q=>t(...q)),.2);line(h,[[1246,310],[1246,335],[1252,340],[1252,690],[1222,718]].map(q=>t(...q)),.2);
 const V=G(U(76.9),...t(1283,1185),0);V.add(cyl(8.8,.8,steel));for(const s of [-1,1]){const q=G(V,-s*8.1,s*7.3,0);q.add(cyl(2.4,.8,steel));scr(q,0,0,.8,1.4)}put(V,frame(10.6,10.6,1.3,.6,1.2,nik),0,0,.6);put(V,rb(9.2,9.2,.2,1,dk,.02),0,0,.8);for(let i=0;i<5;i++)for(let j=0;j<4;j++)put(V,cyl(.35,.5,gold,{seg:8}),(i-2)*1.6,(j-1.5)*1.6,.9);pt('evf',V);
 const n=U(71.75);for(const q of [[[1635,517],[1680,471],[1699,471],[1699,732],[1680,732],[1635,690]],[[1576,572],[1597,550],[1613,550],[1613,654],[1597,654],[1576,632]]])put(n,plate(q.map(a=>t(...a)),.12,bd,.03))}

/* ---- bottom ---- */
{const g=B(-73.5);const h=G(g,0,0,.1);for(const y of [357,873])pt('mountsb',hole(h,...bt(853,y),3.1),{n:[0,0,1]});for(const y of [474,600,725])pt('mountsb',hole(h,...bt(853,y),1.7),{n:[0,0,1]});put(h,rot(txt('M4',2,{w:500}),PI/2),...bt(822,257),.05);put(h,rot(txt('1/4-20',2,{w:500}),PI/2),...bt(885,245),.05);
 const V=G(g,0,0,.05);put(V,rb(57,77,.1,2.5,bd,.03),...bt(1181,577),0);const xs=[988,1074,1168,1261,1354],w=[58,72,72,72,72];for(const y of [287,324,362,408,450,492,534,576,618,660,702,744,786,832,869])xs.forEach((x,i)=>{if(y==287&&i<3||y==408&&i%4||y==786&&i%4)return;const c=!i&&y>520&&y<800;slot(V,...bt(c?970:x,y),(c?23:w[i])/8.36,23/8.36,.12)});pt('intake',V);put(g,rot(txt('INTAKE: DO NOT OBSTRUCT!',2.3,{W:42,w:500}),PI/2),...bt(1421,620),.1);
 for(const y of [464,540,599,657,733])put(g,cyl(1.3,.2,gold),...bt(223,y),.02)}

/* ---- side with the BNC connectors ---- */
{const s=R(-48.7);put(s,plate([[640,122],[1033,122],[1033,398],[895,398],[830,472],[690,475],[615,527],[560,527],[545,495],[560,440],[600,140]].map(q=>r(...q)),2.4,blk,.4));for(const q of [[998,150],[998,369],[577,495]])scr(s,...r(...q),2.4,2.2);for(const q of [[553,749],[553,1045],[545,1302]])scr(s,...r(...q),0,2);
 /* dark field round the sockets, with the waved edge */
 {const q=[[1033,436],[960,436],[893,462],[872,510],[868,552],[660,552]];for(let i=0;i<=24;i++){const y=590+i*30.5;q.push([577-14*Math.cos((y-676)/148*2*PI),y])}q.push([660,1350],[1033,1350]);put(s,plate(q.map(a=>r(...a)),.25,bd,.05))}
 const P=(id,x,y,o,lab,h=1.65)=>{put(s,o,...r(x,y),.25);pt(id,o);const a={REMOTE:[960,455],CTRL:[956,621],AUDIO:[956,1066]}[lab]||[x-(lab=='RET 3'?6:lab=='TALLY'?0:-2),y-69];put(s,txt(lab,h,{w:600,sx:.88}),...r(...a),.35)};
 P('mremote',957,527,hiro(5.2,12,5),'REMOTE');P('s1thru',660,676,bnc(6.6),'SDI 1 THRU');P('s1in',808,676,bnc(6.6),'SDI IN 1');P('mctrl',957,674,lemo(4.1,4,4.5),'CTRL');P('s2thru',660,823,bnc(6.6),'SDI 2 THRU');P('s2in',808,823,bnc(6.6),'SDI IN 2');P('mtc',957,823,lemo(5.1,5,4.5),'TIMECODE');P('mret3',660,971,bnc(6.6),'RET 3');P('mgen',808,971,bnc(6.6),'GENLOCK');P('mgige',957,971,lemo(5.1,9,4.5),'GIG-E');P('mretsel',660,1119,bnc(6.6),'RET SEL');P('mtcin',808,1119,bnc(6.6),'TC IN');P('maudio',957,1119,lemo(4.1,5,4.5),'AUDIO');P('mprompt',660,1267,bnc(6.6),'PROMPTER');P('mtcout',808,1267,bnc(6.6),'TC OUT');P('mtallyout',957,1267,bnc(6.6),'TALLY');
 /* turning elbow with the OPT connector */
 const O=G(R(-51.1));put(O,ring(18,9,4.4,bd),...r(735,278),0);const q=[[368,124],[640,122]];for(let i=0;i<=20;i++){const a=PI*.62-i/20*PI*1.12;q.push([735+177*Math.cos(a),278-177*Math.sin(a)])}q.push([735,455],[368,455]);put(O,plate(q.map(a=>r(...a)),33.8,blk,2.4),0,0,4.3);
 put(O,rb(18.2,9,.4,.6,lamp,.1),...r(772,277),38);const sg=G(O,...r(617,357),38.1);sg.add(frame(12.2,14.6,.12,.25,1,'#b9bdbd'));put(sg,rot(txt('TALLY',1.9),-PI/2),4.3,1.6,.1);put(sg,rot(txt('ON',1.7),-PI/2),.7,2.2,.1);put(sg,rot(txt('OFF',1.7),-PI/2),-2.8,2.2,.1);const ts=put(sg,sw(7.2,4,1,1),-.8,-4.2,.05);pt('mtallysw',ts);pt('sidetally',put(O,rb(18,8.8,.5,.6,lamp,.1),...r(772,277),38.1));
 const X=E(160),c=e(1343,441);put(X,rb(31,33,3,1.4,pl,.3),c[0],c[1],0);for(const a of [[1245,325],[1460,325],[1245,540],[1460,540]])scr(X,...e(...a),3,2.4,nik);const cc=e(1352,433);const M=G(X,cc[0],cc[1],3);M.add(ring(11.4,9.3,18.6,nik));put(M,smpte(9.4),0,0,12);pt('opt',M,{at:[0,0,18*S]});const D=G(M,0,0,18.6);D.add(cap());k.extra('cap',D);
 /* arm: P-TAP */
 const A=R(-79.4),p=G(A,...r(1121,620),0);p.add(ptap());pt('ptapr',p);{const [x,y]=r(1133,620);rect(A,x,y,13,33.4,.25);put(A,txt('P-TAP',2.7,{W:9.8}),...r(1125,494),.1);chev(A,...r(1101,527),1.3,0);for(const [q,m] of [[[1147,527],0],[[1147,714],1]]){const g=G(A,...r(...q),.1);put(g,ink(new T.RingGeometry(1.25*S,1.55*S,20)));line(g,[[-.8,0],[.8,0]],.35);m&&line(g,[[0,-.8],[0,.8]],.35)}put(A,txt('DC14V OUT',1.5,{w:600,W:8.3}),...r(1123,742),.1);put(A,txt('MAX 3.5A',1.5,{w:600,W:6.8}),...r(1117,759),.1)}
 const h=R(-81.75);put(h,txt('EVF',2.8),...r(1212,62),.1);chev(h,...r(1153,62),1.4,PI);
 /* air outlets */
 const x=R(-46.4),V=G(x,0,0,.05);const Y=[[338,458],[463,576],[584,702],[706,822]];for(const [a,b] of [[1258,1316],[1377,1515],[1576,1733]])for(const [i,[c,d]] of Y.entries()){const p0=r(a,c),p1=r(b,d);put(V,rb(p1[0]-p0[0],p0[1]-p1[1],.15,.2,bd,.03),(p0[0]+p1[0])/2,(p0[1]+p1[1])/2,0);if(a>1300){const g=G(V,...r(a==1377?1449:1660,(c+d)/2),.2);const v=[[-4.9,3.4],[0,-3.6],[4.9,3.4],[0,.7],[-4.9,3.4]];line(g,v,.4,0)}}pt('exhaust',V);
 for(const X of [1347,1546])put(x,rot(txt('EXHAUST: DO NOT OBSTRUCT!',2.3,{W:43.5}),PI/2),...r(X,622),.12);for(const [X,a,b] of [[1315,835,1293],[1439,835,1293],[1477,835,1293],[1514,835,1293],[1601,835,1279],[1638,835,1279],[1675,835,1279]])slot(x,...r(X,(a+b)/2),2,(b-a)/9.23,.02)}

/* ---- side with the audio panel ---- */
{const g=L(63.9);put(g,frame(32.6,76,.35,.5,3,'#26282a'),...l(984.5,522),0);put(g,rb(31.8,75.2,.12,2.6,bd,.03),...l(984.5,522),0);const z=.2,tx=(s,h,x,y,o={})=>put(g,txt(s,h,{w:600,sx:.8,...o}),...l(x,y),z);
 tx('AUDIO LEVEL',1.35,917,218);tx('CH1',1.2,894,237);tx('CH2',1.2,940,237);{const m=G(g,...l(918,347),.1);m.add(rb(10,20.4,.15,.3,'#020202',.03));for(const s of [-1,1])for(let i=0;i<14;i++)put(m,box(2.6,.9,.05,'#141618'),s*2.4,(i-6.5)*1.4,.16);pt('meter',m)}
 const kn=[[1051,237,'CH1',297],[1051,357,'CH2',413]].map(([x,y,s,b])=>{const q=G(g,...l(x,y),.1);q.add(cyl(4.7,.3,dk));put(q,cyl(3.95,3.2,key,{top:3.8}),0,0,.2);put(q,cyl(.35,.06,'#0a0a0a'),-2,2,3.4);tx(s,1.5,x,b);pt('ainput',q);return q});line(g,[[1009,238],[991,238],[991,428]].map(q=>l(...q)),.35,z);line(g,[[991,356],[1009,356]].map(q=>l(...q)),.35,z);line(g,[[991,362],[991,428]].map(q=>l(...q)),.35,z);
 put(g,ink(new T.PlaneGeometry(16.5*S,2.9*S)),...l(1048,440),z);put(g,txt('AUDIO INPUT',1.7,{w:500,c:'#0b0c0d',W:12.4}),...l(1043,440),z+.05);
 const s1=G(g,...l(895,505),.1);s1.add(sw(3,5.4,-1));pt('khz',s1);line(g,[[888,463],[871,463],[871,538],[944,538],[944,463],[928,463]].map(q=>l(...q)),.35,z);tx('1kHz',1.35,909,463);tx('ON',1.3,925,487);tx('OFF',1.3,927,525);
 for(const [x,s] of [[969,'CH1'],[1033,'CH2']]){const q=G(g,...l(x,505),.1);q.add(sw(3,5.4,-1));pt('asource',q);tx(s,1.3,x+3,472);tx('P48',1.3,x+29,485);tx('MIC',1.3,x+29,507);tx('LINE',1.3,x+31,530)}
 {const q=G(g,...l(1098,505),.1);q.add(sw(3,5.4,-1));pt('limiter',q);tx('ON',1.3,1094,467);tx('OFF',1.3,1095,540);tx('LIMITER',1.35,1053,555);line(g,[[1083,558],[1100,558],[1100,549]].map(q=>l(...q)),.3,z)}
 {const q=G(g,...l(1024,717),.1);q.add(rb(21.4,31.4,.15,.3,'#000000',.03));const s=k.screen(21*S,31*S,512,(c,w,h)=>statusMod(c,w,h));put(q,s,0,0,.2);pt('mstatus',q,{zoom:5})}
 put(g,redLogo(34.2),...l(1000,1094.5),.1);tx('MIC 1 IN',2.3,1279,606);chev(g,...l(1387,602),1.3,PI/2);tx('MIC 2 IN',2.3,1279,902);chev(g,...l(1383,897),1.3,PI/2);head(g,...l(1268,1062),2.3,.1);line(g,[[1312,1062],[1380,1062],[1380,1080]].map(q=>l(...q)),.4,.1);chev(g,...l(1380,1094),1.3,0);put(g,ink(new T.RingGeometry(.8*S,1.2*S,20)),...l(1380,1127),.1);put(g,ink(new T.CircleGeometry(1.8*S,24)),...l(1322,1127),.1);chev(g,...l(1322,1168),1.3,PI);line(g,[[1322,1183],[1322,1213],[1288,1213]].map(q=>l(...q)),.4,.1);tx('VOL',2.3,1240,1220);tx('DC-IN',2.3,1291,1284);chev(g,...l(1381,1280),1.3,PI/2);tx('14V',2.3,1301,1325);
 const a=L(63.6),p=G(a,...l(693,389),0);p.add(ptap());pt('ptapl',p);rect(a,...l(706,389),13,33.2,.25);put(a,txt('P-TAP',2.7,{W:9.8}),...l(693,263),.1);chev(a,...l(674,296),1.3,0);for(const [q,m] of [[[718,296],0],[[718,483],1]]){const g=G(a,...l(...q),.1);put(g,ink(new T.RingGeometry(1.25*S,1.55*S,20)));line(g,[[-.8,0],[.8,0]],.35);m&&line(g,[[0,-.8],[0,.8]],.35)}put(a,txt('DC14V OUT',1.5,{w:600,W:8.3}),...l(694,510),.1);put(a,txt('MAX 3.5A',1.5,{w:600,W:6.8}),...l(688,527),.1);
 for(const y of [789,1228])hole(L(46.5),...l(212,y),1.1)}

/* ---- rear: microphones, headphone, DC-IN ---- */
{const g=E(162.7);for(const y of [770,1053])pt('micin',put(G(g),xlr(3,0,25.4,30.4,{dy:-.6}),...e(218,y),0));const q=E(156.7);put(q,rb(25.6,14.5,.4,1,bd,.1),...e(222,1288),0);const v=G(q,...e(162,1286),.4);v.add(knob(5.1,5.4,.3,nik));pt('vol',v);put(q,txt('',1),0,0);const j=G(q,...e(274,1293),.4);j.add(jack(1.8,4.2));pt('hpmod',j);for(const y of [1234,1326])scr(q,...e(222,y),.4,1.1);const d=G(q,...e(209,1444),0);d.add(xlr(4,1,24,22.4,{dy:0}));pt('dcin',d)}

/* ---- control panel ---- */
{const sl=Math.cos(12.3*PI/180),P=F(cam,0,26.7,-189.6,[-1,0,0],[0,.977,.213]),c=(a,b)=>[e(a,b)[0],(e(a,b)[1]-26.7)/sl];
 for(const s of [-1,1]){const xi=s<0?378:1070,q=[c(xi,407),c(xi,922)];for(let i=0;i<=40;i++){const y=922-i*12.9;q.push(c((s<0?347:1099)+s*14*Math.max(-.55,Math.cos((y-520)/150*2*PI)),y))}const w=plate(q,29,blk,1);put(P,w,0,0,-24)}
 put(P,frame(80,60,4.6,3.6,4,blk),...c(724,622),-.4);put(P,frame(74,57,.3,.3,2.4,'#2a2c2e'),...c(724,660),.05);
 for(const x of [500,944])scr(P,...c(x,399),.1,2.6,bd);const Lb=G(P,...c(723,403),.1);Lb.add(rb(30,4,.7,1.9,lamp,.2));pt('ptally',Lb);
 const tx=(s,h,x,y,o)=>put(P,txt(s,h,o),...c(x,y),.1);tx('RET SEL',2.1,493,467,{W:9.9});tx('LIGHT',2.1,642,467,{W:7.5});tx('TALLY',2.1,801,467,{W:7.7});tx('CALL',2.1,949,467,{W:6.3});
 const lt=(L,x,ys)=>L.forEach((s,i)=>{const t=txt(s,1.45,{align:'left'});const w=t.geometry.parameters.width*t.scale.x/S;put(P,t,c(x,0)[0]+LX(t),c(0,ys[i])[1],.1)});
 const tg=(id,x,y,at)=>{const g=G(P,...c(x,y),.05);const o=tog(7.2,at);g.add(o);pt(id,g)};
 tg('retsel',493,526,-1);lt(['RET1','RET2'],518,[511,547]);tg('light',642,526,1);lt(['HIGH','LOW','OFF'],668,[511,529,547]);tg('tallysw',801,526,1);lt(['HIGH','LOW','OFF'],827,[511,529,547]);{const g=G(P,...c(951,528),.05);g.add(ring(4.7,4,1.4,steel));const b=G(g);b.add(cyl(4,2.4,key,{top:3.7}));pt('call',b,{press:.05})}
 tx('INTERCOM 1',1.45,569,590,{W:11.3});tx('INTERCOM 2',1.45,876,590,{W:11.3});for(const [id,x,s] of [['incom1',493,'INCOM'],['pgm1',642,'PGM'],['incom2',801,'INCOM'],['pgm2',950,'PGM']]){tx(s,1.95,x,617,{W:s=='PGM'?5.5:8.2});const g=G(P,...c(x,668),.05);g.add(knob(4.4,6.4,-2.6));pt(id,g)}
 for(const [a,b] of [[[474,715],[454,750]],[[513,715],[533,750]],[[642,715],[642,750]],[[782,715],[762,750]],[[821,715],[841,750]],[[951,715],[951,750]]])dots(P,c(...a),c(...b),6);
 const Y=[771,788,806,824];for(const [id,x,L] of [['mic1',447,['MIC','ON','OFF','PTT']],['src1',540,['PROD','MIX','ENG']],['pgmsw1',642,['PGM1','MIX','PGM2']],['mic2',755,['MIC','ON','OFF','PTT']],['src2',848,['PROD','MIX','ENG']],['pgmsw2',951,['PGM1','MIX','PGM2']]]){tg(id,x,803,1);lt(L,x+26,L.length==4?Y:Y.slice(1))}
 const b=E(196.35),n=(s,h,x,y,o)=>put(b,txt(s,h,o),...e(x,y),.12);n('1 INTERCOM 2',3.1,633,1003,{W:30.4,w:700});n('LAN',3.1,974,1003,{W:7.8,w:700});for(const x of [502,764,970])chev(b,...e(x,1043),1.4,0,.12);
 /* sloping underside with the intercom, LAN and USB sockets */
 const V=F(cam,0,-30.15,-179.8,[-1,0,0],[0,.43,-.903]),v=u=>(u-179.8)/.903;for(const [id,x] of [['icom1',503],['icom2',764]])pt(id,put(G(V),xlr(5,0,25,31,{dy:-.6}),e(x,0)[0],v(180.3),0));{const o=G(V,e(970,0)[0],v(174.4),0);o.add(rj45(13.4,13.4));o.rotation.z=PI;pt('mlan',o,{n:[0,0,1]});const u=G(V,e(929,0)[0],v(187),0);u.add(usbc(1));pt('usbout',u);const g=G(V,e(996,0)[0],v(187),.1);put(g,txt('USB',1.5,{sx:1.5,align:'left'}),-1.6,1.4,0);put(g,txt('PWR OUT',1.5,{sx:1.5}),1.4,-1.4,0)}
 const w=E(164.1),H=G(w,0,0,.6);for(let i=0;i<14;i++){const x=482+37.4*i;for(const [a,b] of i%2?[[1272,1304],[1314,1392],[1403,1437]]:[[1272,1348],[1359,1437]])slot(H,...e(x,(a+b)/2),2.5,(b-a)/9.31)}pt('rvent',H);for(const x of [398,1046])scr(w,...e(x,1390),.4,2.6)}

function statusMod(c,w,h){/* the picture on p. 12: 1132 x 1632 px, from y 84 */const q=w/1132,f=(s,x,y,W,H)=>{c.font=`700 ${H*1.38*q}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`;c.textBaseline='middle';const m=c.measureText(s).width;c.save();c.translate(x*q,(y-84)*q*h/w*1132/1632);c.scale(W*q/m,1);c.fillText(s,0,0);c.restore()},R=(x,y,W,H)=>c.fillRect(x*q,(y-84)*q*h/w*1132/1632,W*q,H*q*h/w*1132/1632);c.fillStyle='#050505';c.fillRect(0,0,w,h);c.fillStyle='#8b1a14';R(180,150,63,110);c.fillStyle='#1f7a34';R(726,150,63,110);c.fillStyle='#aeb3b3';f('TALLY',251,203,153,58);f('TALLY',797,203,157,58);f('SDI 1',185,332,197,62);f('SDI 2',739,332,211,62);f('PROMP',183,712,222,62);f('RET3',185,847,206,62);f('RET1/2',183,973,224,62);f('GEN',740,973,160,62);f('REMOTE',185,1233,216,62);f('TC',185,1357,109,62);c.fillStyle='#2456b8';R(180,1550,229,166);c.fillStyle='#2b8f43';c.beginPath();[[737,1050],[950,1050],[950,1175],[934,1175],[934,1299],[918,1299],[918,1419],[838,1419],[838,1543],[737,1543]].forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x*q,(y-84)*q*h/w*1132/1632));c.fill()}
}

/* =================================================================== */
function finder(){
const cam=G(k.scene,0,0,18),FR=z=>F(cam,0,0,z,[1,0,0],[0,1,0]),E=F(cam,0,0,-42,[-1,0,0],[0,1,0]),f=(a,b)=>[(a-1069.5)/6.06,(517.5-b)/6.04],e=(a,b)=>[(a-990)/7.08,(553-b)/7.08];
put(cam,rb(232,146,42,5,blk,.8),0,0,-42);
/* handles: path from the top and side view on p. 18 and 19 */
for(const s of [-1,1]){const yt=(517.5-143)/6.04,yb=(517.5-870)/6.04,a=[[106.3,0],[106.3,16],[107.6,24],[112,30.5],[120,35],[129,39]],q=[];for(const [x,z] of a)q.push([s*x,yt,z]);const R=15;for(let i=1;i<=6;i++){const t=i/6*PI/2;q.push([s*(129+7.3*Math.sin(t)),yt-R*(1-Math.cos(t)),39+3.4*Math.sin(t)])}q.push([s*136.3,2,42.4]);for(let i=5;i>=0;i--){const t=i/6*PI/2;q.push([s*(129+7.3*Math.sin(t)),yb+R*(1-Math.cos(t)),39+3.4*Math.sin(t)])}for(const [x,z] of a.slice(0,5).reverse())q.push([s*x,yb,z]);
 const g=G(cam);g.add(k.cable(q.map(p=>p.map(v=>v*S)),5*S,blk));pt('handles',g,{at:[s*136*S,0,46*S]});for(const y of [yt,yb])put(cam,rb(19,16.4,.5,8,bd,.1),s*107.5,y,0)}
const g=FR(0),c=f(1069,514.5);
put(g,frame(177,137,5,3.2,2,blk),c[0],c[1],0);put(g,frame(171,123.4,3.6,5.8,.5,bd),...f(1070,510.5),0);put(g,rb(171,136,.4,1,bd,.05),c[0],c[1],0);
put(g,txt('RED DIGITAL CINEMA',2.7,{w:900,W:44}),...f(1069,896),.5);
{const d=G(g,...f(1069.5,510),.4);d.add(rb(159.6,102.8,1.2,.5,'#060707',.1));put(d,box(153.2,96.2,.1,k.mat('#0a0c10',{roughness:.16,metalness:.4})),0,0,1.2);const o=k.screen(151*S,85*S,64,(c,w,h)=>{c.fillStyle='#090b0e';c.fillRect(0,0,w,h)});o.material.transparent=true;o.material.opacity=.35;put(d,o,0,0,1.32);pt('display',d,{zoom:14})}
for(const [y,h] of [[169,56],[852,52]]){const q=G(g,...f(1068.5,y),.4);q.add(rb(141,h/6.04,1.6,1.4,'#101213',.2));for(const x of [-151,0,152])put(q,rb(11,5.8,.4,.2,lamp,.05),x/6.06,0,1.6);pt('vtally',q)}
put(g,rb(16.8,72.4,.3,1.6,bd,.08),...f(448,445),0);
const bt=(id,y)=>{const b=G(g,...f(448,y),.3);b.add(rb(8.2,5.4,.25,.3,dk,.03));const q=G(b,0,0,.2);q.add(rb(7.5,4.7,1.6,.3,key,.2));put(q,cyl(1.1,.12,'#3a3d40'),0,0,1.6);pt(id,q,{press:.04})},tx=(s,x,y,h=1.55)=>put(g,txt(s,h),...f(x,y),.42);
bt('vinput',296);bt('vmarker',357);bt('vmono',418);bt('vmenu',520.5);tx('INPUT',446,267);tx('MARKER',446,328);tx('MONO',446,389);tx('MENU',446,563.5);line(g,[f(447,540),f(447,555)],.5,.42);line(g,[f(447,571),f(447,585)],.5,.42);{const q=G(g,...f(448,613),.3);q.add(cyl(4.9,.3,dk));put(q,knob(4.5,6,0),0,0,.2);pt('vknob',q)}
tx('POWER',447,692.5);tx('ON',447,712);tx('OFF',447,796);{const q=G(g,...f(448,754),.1);q.add(tog(8.2,-1));pt('vpower',q);for(const x of [411,487])put(g,rb(3.9,12.4,5,1.2,blk,.4),...f(x,754),0)}
for(const [id,y,s,l] of [['vbright',311,'BRIGHT',236],['vcontrast',466,'CONTRAST',393],['vpeaking',621,'PEAKING',545.5]]){tx(s,1693,l);const q=G(g,...f(1696,y),0);q.add(cyl(10.6,.3,dk));put(q,knob(9.8,4,0),0,0,.2);put(q,cyl(5.9,7,key,{top:5.6}),0,0,4.1);put(q,cyl(1.2,.12,'#3a3d40'),0,0,11.1);pt(id,q,{at:[0,0,9*S]})}
/* top: slot for the hood */
{const U=F(cam,0,73,0,[1,0,0],[0,0,-1]);const q=G(U,0,-2.4,.02);q.add(rb(177.6,1,.12,.2,dk,.02));put(q,rb(172,.9,.1,.2,'#2c2f31',.02),0,1.1,0);pt('hood',q,{at:[-50*S,0,0]});
 const B=F(cam,0,-73,0,[1,0,0],[0,0,1]);for(const x of [349,1133]){put(B,rb(25.2,14.4,.2,1,bd,.05),(x-741)/5.23+(x<700?-2.1:1.7),-7.2,0);pt('vm4b',hole(B,(x-741)/5.23,-7.7,1.9,.2),{n:[0,0,1]})}pt('vquarter',hole(B,-.2,-12.6,3.2),{n:[0,0,1]})}
for(const s of [-1,1]){const D=F(cam,s*116,0,0,[0,0,-s],[0,1,0]);for(const y of [1381,1849])pt('vside',hole(D,s*25.9,(1640-y)/4.9,1.9),{n:[0,0,1]})}
/* back */
{const L=G(cam);const q=plate([[-30.6,-54],[30.6,-54],[30.6,5.2],[-30.6,5.2]],4.9,lamp,1);const a=G(L);a.setRotationFromMatrix(new T.Matrix4().makeRotationY(PI));put(a,q,0,73,42);put(L,rb(58,8.8,5.2,2,lamp,.8),0,73,-42);const w=box(58,5.2,9.4,lamp);put(L,w,0,75.4,-38);pt('ttally',L,{at:[0,60*S,-47*S],n:[0,0,-1]})}
put(E,redLogo(60.5,{line:.4}),...e(990,501),.1);
const lab=(x,y,w,h,s,by)=>{const p=e(x,y);put(E,frame(w,h,.1,.28,1,'#d9dcdc'),p[0],p[1],.02);put(E,txt(s,1.75),p[0],by,.1)};
{const p=e(1621,174);lab(1622,183.5,29.4,34,'DC IN',e(0,289)[1]);line(E,[e(1519,271),e(1726,271)],.28);for(let i=0;i<7;i++){const y=80+i*27;line(E,[e(1522,y+18),e(1541,y)],.45);line(E,[e(1703,y+18),e(1723,y)],.45)}for(let i=0;i<8;i++)line(E,[e(1540+i*21,86),e(1553+i*21,67)],.45);const o=G(E,...p,.05);o.add(xlr(4,1,21.8,23.8,{dy:0}));pt('vdc',o)}
for(const [id,x,y,s] of [['vsdiin',1356,590,'SDI IN'],['vtally1',1482,590,'TALLY 1'],['vsdiout',1356,716,'SDI OUT'],['vtally2',1482,716,'TALLY 2'],['vret',1356,839,'SDI RET']]){const [X,Y]=e(x,y);line(E,[[X-7.5,Y+9.6],[X+7.5,Y+9.6],[X+7.5,Y-1],[X+5,Y-5.5],[X,Y-6.9],[X-5,Y-5.5],[X-7.5,Y-1],[X-7.5,Y+9.6]],.28);line(E,[[X-7.5,Y+6.1],[X+7.5,Y+6.1]],.28);put(E,txt(s,1.6),X,Y+7.9,.1);for(const s of [-1,1])for(let i=0;i<3;i++)line(E,[[X+s*6.8-.8,Y+3.4-i*2.4],[X+s*6.8+.6,Y+4.8-i*2.4]],.4);const o=G(E,X,Y,.05);o.add(bnc(16));pt(id,o)}
{const o=G(E);put(o,rb(67.8,22,1.4,1,steel,.4),...e(1014.5,927),0);for(const x of [813,1217])scr(o,...e(x,969),1.4,2.6);const b=G(o,...e(1051,928),0);const s=plate([[-19.6,0],[-19.6,29],[4,29],[9,26.5],[19.6,14],[19.6,0]],25,blk,.8);const r=G(b);r.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,-1,0)));put(r,s,0,0,-12.5);
 const c=F(b,-19.6,0,15.5,[0,0,1],[0,1,0]);put(c,rb(23,23,1.2,1,steel,.2),0,0,-.2);c.add(hiro(6.6,12,6.8));pt('vcam',o,{at:[e(1040,0)[0]*S,e(0,928)[1]*S,22*S]});const [X,Y]=e(919.5,802);line(E,[e(839,848),e(839,761),e(1000,761),e(1000,836)],.28);line(E,[e(839,786),e(1000,786)],.28);put(E,txt('CAMERA IN',1.75),...e(918,773.5),.1);for(let i=0;i<7;i++)line(E,[e(842+i*22,842),e(864+i*22,792)],.45)}
put(E,rb(10,26.2,.4,.3,dk,.05),...e(540.5,777),0);{const p=e(540.5,777);for(const s of [-1,1])put(E,box(1,20,1,steel),p[0]+s*2,p[1],.2);put(E,txt('SERVICE ONLY',1.5),...e(519,898),.1)}
for(const q of [[332,422],[332,649],[1634,422],[1634,650]])hole(E,...e(...q),1.1)
}

/* =================================================================== */
function base(full){
const W=full?432:215,H=full?87.8:160,D=302,cam=G(k.scene,0,0,D/2),FR=F(cam,0,0,0,[1,0,0],[0,1,0]),E=F(cam,0,0,-D,[-1,0,0],[0,1,0]);
put(cam,rb(W,H,D-21,1.2,blk,.4),0,0,-D+.5);put(cam,rb(W-1.2,H-1.2,1,1,dk,.1),0,0,-21.2);put(cam,rb(W,H,20.4,1.6,blk,.8),0,0,-20.4);
{const g=G(E);g.add(frame(W,H,.6,2.6,1,blk))}
for(const x of [-1,1])for(const z of [-28,-D+28]){const o=cyl(full?11:10,7,bd);o.rotation.x=PI/2;put(cam,o,x*(W/2-(full?26:24)),-H/2,z)}
for(const x of [-1,1])for(const [y,z] of full?[[.34,-30],[-.34,-30],[.34,-D+10],[-.34,-D+10]]:[[.42,-33],[.34,-33],[-.05,-33],[-.36,-33],[-.44,-33],[.42,-D+10],[.34,-D+10],[-.34,-D+10],[-.42,-D+10]]){const s=F(cam,x*W/2,y*H,z,[0,0,-x],[0,1,0]);scr(s,0,0,0,1.9)}
if(!full){const h=G(cam,0,H/2,-D/2),q=[];for(let i=0;i<=16;i++){const a=i/16;q.push([0,(9+19*Math.sin(a*PI))*S,(a-.5)*158*S])}{const t=G(h);t.add(k.cable(q,7*S,bd));t.scale.x=1.75}for(const s of [-1,1]){const b=rb(27,40,17,3,bd,1.5);const g=F(h,0,0,s*88,[1,0,0],[0,0,-1]);g.add(b)}for(let i=0;i<13;i++){const a=.2+i*.05,o=new T.Mesh(new T.TorusGeometry(7*S,.8*S,8,24),bd);o.scale.x=1.75;o.position.set(0,(9+19*Math.sin(a*PI))*S,(a-.5)*158*S);o.rotation.x=-Math.cos(a*PI)*.45;h.add(o)}pt('handle',h,{n:[0,1,0]})}
/* ---- front ---- */
const f=full?(a,b)=>[(a-953.5)/4.396,(198-b)/4.39]:(a,b)=>[(a-924.5)/8.58,(683.5-b)/8.58],P=(s,h,x,y,o)=>put(FR,txt(s,h,o),...f(x,y),.12);
if(full){put(FR,outline('RED DIGITAL CINEMA',154.5,9.5,7),...f(541,78),.12);P('RED CINE-BROADCAST',4,526,120,{w:700,W:58.6})}else{put(FR,outline('RED DIGITAL CINEMA',154,9.6,7),...f(964.5,189),.12);P('RED CINE-BROADCAST',4,935,271,{w:700,W:58.4})}
{const [x,y]=full?f(112,265):f(182,1150),g=G(FR,x,y,0);g.add(rb(21.2,25,1.6,.8,bd,.3));const r=G(g,0,0,1.4);const o=rb(15.4,20.4,2.6,.8,key,.4);o.rotation.x=.12;r.add(o);put(r,rb(7.4,2.6,.3,.3,'#4a4f50',.05),0,6.6,3.4);pt('power',g);put(FR,txt('POWER',2.1),x,y+19.4,.12);put(FR,txt('ON',2.1),x,y+16,.12);put(FR,txt('OFF',2.1),x,y-17,.12)}
{const [x,y]=full?f(957,298):f(397.5,1166),g=G(FR,x,y,0);g.add(jack(3.3,5.4));pt('hp',g);head(FR,x,y+10.6,2.8,.12)}
{const vs=full?[[264,476,10],[507,718,10],[749,894,7]]:[[528,785,7],[870,1257,10],[1341,1726,10]];for(const [a,b,n] of vs)for(let i=0;i<n;i++){const w=full?13/4.396:23/8.58,h=full?84/4.39:148/8.58,s=full?(b-a-13)/(n-1):(b-a)/(n-1),x=full?a+6.5+s*i:a+s*i;slot(FR,...f(x,full?286:1180),w,h,.02)}}
if(full)for(const q of [[228,279],[1023,90],[1023,305],[1669,90],[1669,305]])scr(FR,...f(...q),0,1.5);else for(const q of [[230,560],[230,900],[1540,470],[1540,790]])scr(FR,...f(...q),0,1.5);
/* window with display and panel */
const pc=full?f(1397.5,277):f(947,836.5),dc=full?f(1397,108.5):[pc[0],(554-406)/6.98],wn=full?[f(1395.5,197.5),113.6,74.3]:[f(946.5,673.5),114.3,77.7];
put(FR,rb(wn[1],wn[2],.15,1.5,bd,.03),...wn[0],.02);put(FR,frame(wn[1],wn[2],.6,.5,1.6,blk),...wn[0],0);
{const g=G(FR,...dc,.12);g.add(rb(109.4,32,.3,.4,'#020202',.05));put(g,k.screen(109*S,31.7*S,1524,(c,w,h)=>disp(c,w,h)),0,0,.36);pt('display',g,{zoom:full?9:8})}
const N=G(FR,...pc,.15),q=(a,b)=>[(a-947)/8.58,(836.5-b)/8.58],tx=(s,h,x,y,o)=>put(N,txt(s,h,o),...q(x,y),.1);
rect(N,...q(595,836.5),24.4,33.2);rect(N,...q(825,836.5),27.6,33.2);rect(N,...q(1177.5,836.5),52.6,33.2);
const S1=(id,x,y,w,h,at,hz)=>{const g=G(N,...q(x,y),.05);g.add(sw(w,h,at,hz));pt(id,g)},K=(id,x,y)=>{const g=G(N,...q(x,y),.05);g.add(cyl(4.7,.2,dk));put(g,knob(4.5,8,.8),0,0,.1);pt(id,g)};
S1('amon',540,748,3.6,7,0);tx('1',1.4,573,725);tx('ST',1.4,574,748);tx('2',1.4,573,769);tx('AUDIO MONITOR',1.85,598,811,{w:700,W:20.8});S1('capgm',540,900,3.6,5.9,0);tx('CA',1.5,537,860);tx('PGM',1.5,539,941);K('hplevel',637.5,899);tx('H.P LEVEL',1.5,638,951,{W:10.4});
for(const [x,d] of [[728,764],[805,842]]){S1('pgmin',x,765,3.6,5.9,-1);tx('+4dB',1.4,d,747,{W:4.6});tx('0dB',1.4,d-1,786,{W:3.4});line(N,[q(x,792),q(x,807)],.3,.1);line(N,[q(x,858),q(x,872)],.3,.1);S1('pgmlim',x,900,3.6,5.9,-1);tx('ON',1.4,d,883);tx('OFF',1.4,d+4,919)}S1('tone',882,765,3.6,5.9,-1);tx('1KHz',1.4,886,728,{W:5.4});tx('ON',1.3,914,745);tx('OFF',1.3,918,786);tx('PROGRAM AUDIO IN',1.85,825,827,{w:700,W:24.8});tx('AUDIO LIMITTER',1.1,882,847,{W:11.4});tx('1',2,728,954,{w:700});tx('2',2,805,954,{w:700});
K('pgmlevel',1009,756);tx('PRG LEVEL',1.4,1012,810,{W:9.4});K('sidetone',1120.5,756);tx('SIDE TONE',1.4,1121,810,{W:9.2});S1('prodeng',1244,742,5.9,3.6,0,1);tx('PRD',1.4,1199,744);tx('ENG',1.4,1291,744);tx('INTERCOM',1.9,1097,846,{w:700,W:13});S1('pgmsrc',1009,900,3.6,5.9,0);tx('PRG 1',1.4,1010,861,{W:5});tx('PRG 2',1.4,1012,940,{W:5.1});K('hslevel',1095,899);tx('H.S LEVEL',1.4,1097,952,{W:8.8});S1('hsmic',1372,848,3.6,5.9,-1);tx('H.S MIC',1.3,1371,802,{W:6.6});tx('OFF',1.3,1371,892);
{const p=full?f(1804.5,287):f(1672,850),g=G(FR,...p,0);g.add(xlr(5,0,25.6,29.8,{dy:-.6}));pt('hs',g);put(FR,txt('INTERCOM H.S.',2.1),p[0],full?f(0,211)[1]:f(0,668)[1],.12)}
function disp(c,w,h){/* the drawing on p. 22: 762 x 222 px, from 385,295 */const q=w/762,X=x=>(x-385)*q,Y=y=>(y-295)*h/222;c.fillStyle='#040505';c.fillRect(0,0,w,h);const t=(s,x,y,z=11)=>{c.font=`700 ${z*q}px Barlow,Arial,sans-serif`;c.textBaseline='middle';c.textAlign='left';c.fillText(s,X(x),Y(y))};c.fillStyle='#7f8686';for(const [x] of [[455],[524],[613],[681]]){t('OVER',x+1,323);c.strokeStyle='#6d7474';c.lineWidth=1.2*q;for(let i=0;i<9;i++)c.strokeRect(X(x),Y(334.5+17.7*i),28*q,8.6*q)}for(const [x,s] of [[889,'SDI 1'],[958,'SDI 2']]){c.strokeRect(X(x),Y(304),5*q,9*q);t('TALLY',x+7,309,10);t(s,x,326)}t(full?'RET A':'RET 1',889,412.5);t(full?'RET B':'RET 2',889,430);t('REMO',889,447);t('TC',889,464.5);t('REF',958,412.5);t('FAN',960,499,10);c.beginPath();[[959.5,422.5],[987,422.5],[987,440],[984,440],[984,457],[980,457],[980,474],[973.5,474],[973.5,490.5],[959.5,490.5]].forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](X(x),Y(y)));c.closePath();c.stroke()}
/* ---- back ---- */
const b=full?(a,y)=>[(a-999.5)/4.627,(349-y)/4.627]:(a,y)=>[(a-650)/6.03,(665.5-y)/6.03],Q=(s,x,y,h=1.75,o={})=>put(E,txt(s,h,o),...b(x,y),.7),I=(id,o,x,y,z=.6)=>{const g=G(E,...b(x,y),0);put(g,o,0,0,z-.6);pt(id,g)},fr=(x0,y0,x1,y1)=>{const [a,c]=b(x0,y0),[d,e]=b(x1,y1);put(E,frame(d-a,c-e,.12,.35,1.2,'#d9dcdc'),(a+d)/2,(c+e)/2,.05)},dl=(q,n=5)=>{for(let i=1;i<q.length;i++){const a=b(...q[i-1]),c=b(...q[i]);dots(E,a,c,Math.max(2,Math.round(Math.hypot(a[0]-c[0],a[1]-c[1])/1.1)),.18,.1)}};
const BL=14,opt=(x,y)=>{const g=G(E,...b(x,y),0);g.add(cyl(17.8,2.4,nik));for(const s of [-1,1])for(const t of [-1,1])scr(g,s*10.1,t*10.1,2.4,1.9,nik);const M=G(g,0,0,2.4);M.add(ring(11.6,9.4,12,nik));put(M,smpte(9.5),0,0,6);pt('bopt',g,{at:[0,0,14*S]});const c=G(g,0,0,14.4);c.add(cap());k.extra('cap',c)};
const iec=(x,y)=>{const g=G(E,...b(x,y),0);g.add(rb(39,20,2,2,bd,.4));put(g,plate([[-14.5,-9.6],[14.5,-9.6],[14.5,4.5],[9.6,9.6],[-9.6,9.6],[-14.5,4.5]],4,bd,.5),0,0,1.6);put(g,plate([[-11.6,-7.4],[11.6,-7.4],[11.6,3],[7.6,7],[-7.6,7],[-11.6,3]],.15,dk,.03),0,0,5.55);for(const [X,Y] of [[0,3.2],[-6.6,-2],[6.6,-2]])put(g,box(1.4,4.6,2.2,nik),X,Y,5.4);for(const s of [-1,1])scr(g,s*17.4,0,2,1.8,nik);
 /* wire clip that holds the plug, seen in the photos */
 const w=[[-17,0,3],[-17,8,8],[-14,15,14],[-9,17,16],[9,17,16],[14,15,14],[17,8,8],[17,0,3]];g.add(k.cable(w.map(p=>p.map(v=>v*S)),.7*S,nik));pt('ac',g)};
const db=()=>{const g=new T.Group;g.add(rb(44,9.4,1,.5,nik,.2));const s=k.dsub(39*S,8.4*S,25);put(g,s,0,0,.9);return g},gnd=(x,y,sx,sy)=>{const g=G(E,...b(x,y),.05);g.add(cyl(3,1,steel));scr(g,0,0,1,2.2);pt('gnd',g);const [X,Y]=b(sx,sy);line(E,[[X,Y+2.4],[X,Y]],.35,.1);line(E,[[X-2.4,Y],[X+2.4,Y]],.35,.1);for(const s of [-1.6,0,1.6])line(E,[[X+s+.4,Y],[X+s-.7,Y-1.8]],.3,.1)},v=(L,y0,y1,w)=>{for(const x of L)slot(E,...b(x,(y0+y1)/2),w,(y1-y0)/(full?4.627:6.03),.02)},rng=(a,n,s)=>Array.from({length:n},(_,i)=>a+i*s);
if(full){
 fr(61,187,217,257);fr(284,187,440,257);Q('RET 1',102,187);Q('RET 2',178,187);Q('RET SEL OUT',362,187);for(const x of [102,176])I('ret12',bnc(BL,1),x,228);for(const x of [324,398])I('retselout',bnc(BL,1),x,228);Q('12G/6G/3G-SDI to 1.5G-SDI',138,270,1.9);Q('DOWN CONVERTER',138,284.5,1.9);dl([[98,296],[98,312],[180,312],[180,296]]);dl([[140,312],[140,325],[247,325],[247,229],[282,229]]);
 Q('REMOTE 1',544,189);I('remote1',hiro(5.6,12,6),543,227);Q('CTRL',617,189);I('bctrl',lemo(4.1,4),617,227);Q('REMOTE 2',704,185);Q('(LENS)',704,199,1.4);I('remote2',hiro(3.8,6,6),704,229);
 Q('SDI 1 OUT',862,189);Q('SDI 2 OUT',1015,189);for(const x of [829,903])I('sdi1',bnc(BL,1),x,228);for(const x of [977,1051])I('sdi2',bnc(BL,1),x,228);Q('RET 3',1125,189);I('ret3',bnc(BL,1),1125,228);fr(1162,176,1234,262);Q('RET SEL IN',1198,189,1.5);I('retselin',bnc(BL,1),1198,228);Q('PROMPTER',1272,189,1.6);I('prompt',bnc(BL,1),1272,228);Q('GENLOCK',1346,189);I('gen',bnc(BL,1),1346,228);
 Q('10G SFP+',1760,224);I('sfp',sfp(),1760,262);for(const x of [1693,1827])scr(E,...b(x,262),0,1.6);
 for(const [a,n] of [[811,9],[1125,9],[1440,9]]){v(rng(a,n,23.2),273,322,2.8);for(const x of [a-21,a+205])scr(E,...b(x,297),0,1.4)}
 Q('144V    1.5A',98,332,1.6);line(E,[b(88,331),b(108,331)],.3,.1);dots(E,b(88,334),b(108,334),4,.2,.1);Q('OPT',212,332);opt(214.5,436);
 Q('TC THRU OUT',316,331);Q('TC IN',392,331);Q('TC OUT',468,331);I('tcthru',bnc(BL,1),316,368);I('tcin',bnc(BL,1),392,368);I('tcout',bnc(BL,1),467,368);
 for(const [id,x,s] of [['camgige',585.5,'CAM GIG-E'],['lan',692,'LAN']]){Q(s,x,341);I(id,rj45(17,12.6),x,303)}
 Q('TALLY / 4W INTERCOM',474,447);I('dsub',db(),472,477);Q('PROD',636,450);Q('ENG',707,450);I('prodbnc',bnc(BL,1),634,486);I('engbnc',bnc(BL,1),707,486);Q('2W INTERCOM',670,519);
 for(const [id,x,s,m] of [['pgmin1',866,'AUDIO PGM IN 1'],['pgmin2',981,'AUDIO PGM IN 2'],['caout1',1102,'AUDIO CA OUT 1',1],['caout2',1216.5,'AUDIO CA OUT 2',1],['prodxlr',1331,'PROD'],['engxlr',1445,'ENG']]){Q(s,x+(id=='prodxlr'?-3:id=='engxlr'?7:0),343,1.6);I(id,xlr(3,m,24,28.4,{dy:-.4}),x,429)}Q('2W INTERCOM',1390,343,1.6);
 Q('DC 15V IN',1602,372);I('dc15',xlr(4,1,20.4,22.8,{dy:0}),1602.5,441);gnd(1702,443,1700,404);Q('AC IN 85V - 240V',1858,372);iec(1858,444)
}else{
 for(const [id,x] of [['sdi1',108],['sdi1',204],['sdi2',300],['sdi2',397],['ret3',493],['retselin',597],['prompt',693],['gen',789]])I(id,bnc(BL,1),x,283);Q('SDI 1 OUT',156,238);Q('SDI 2 OUT',349,238);Q('RET 3',493,238);fr(555,229,638,321);Q('RET SEL IN',597,238,1.6);Q('PROMPTER',693,238,1.6);Q('GENLOCK',789,238);
 fr(1033,247,1222,321);Q('RET SEL OUT',1130,237);for(const x of [1078,1175])I('retselout',bnc(BL,1),x,283);fr(1033,347,1222,422);Q('RET 1',1079,336);Q('RET 2',1173,336);for(const x of [1079,1175])I('ret12',bnc(BL,1),x,385);Q('12G/6G/3G-SDI to 1.5G-SDI',1125,434,2);Q('DOWN CONVERTER',1125,451,2);dl([[1077,463],[1077,480],[1174,480],[1174,463]]);dl([[1125,480],[1125,492],[1243,492],[1243,285],[1226,285]]);
 Q('10G SFP+',156,338);I('sfp',sfp(),155.5,389);for(const x of [69,243])scr(E,...b(x,388),0,1.6);v(rng(477,8,32.4),345,399,3);for(const x of [444,739])scr(E,...b(x,376),0,1.4);
 Q('144V    1.5A',82,448,1.7);line(E,[b(72,447),b(98,447)],.3,.1);dots(E,b(72,451),b(98,451),4,.2,.1);Q('OPT',186,448);opt(185.5,571);
 Q('CTRL',376,445);I('bctrl',lemo(4.1,4),376,497);Q('REMOTE 2',376,542);Q('(LENS)',376,557,1.4);I('remote2',hiro(3.8,6,6),376,593);
 for(const [id,x,y,s,m,ly] of [['pgmin1',510.5,522,'AUDIO PGM IN 1',0,410],['pgmin2',661,522,'AUDIO PGM IN 2',0,410],['caout1',512.5,732,'AUDIO CA OUT 1',1,631],['caout2',662.5,732,'AUDIO CA OUT 2',1,631]]){Q(s,x+(m?0:1),ly,1.7);I(id,xlr(3,m,24,28.2,{dy:-.4}),x,y)}
 for(const [id,x,s] of [['prodxlr',987,'PROD'],['engxlr',1137,'ENG']]){Q(s,x+(s=='ENG'?20:-32),565);I(id,xlr(3,0,24,28.2,{dy:-.4}),x,682)}Q('2W INTERCOM',1058,565);
 Q('REMOTE 1',828,648);I('remote1',hiro(5.6,12,6),829,704);for(const [id,x,s] of [['camgige',826,'CAM GIG-E'],['lan',960.5,'LAN']]){Q(s,x+(s=='LAN'?-2:8),774);I(id,rj45(17,12.8),x,822)}
 v(rng(108,8,32.4),694,750,3);v(rng(108,8,32.4),804,860,3);for(const y of [726,836])for(const x of [75,370])scr(E,...b(x,y),0,1.4);
 for(const [id,x,s] of [['tcthru',478,'TC THRU OUT'],['tcin',574,'TC IN'],['tcout',670,'TC OUT']]){Q(s,x,860);I(id,bnc(BL,1),x,904)}
 gnd(129,1003,130,950);Q('DC 15V IN',780,946);I('dc15',xlr(4,1,20.4,22.8,{dy:0}),899.5,939);Q('AC IN 85V - 240V',1123,861);iec(1122.5,941);
 Q('TALLY / 4W INTERCOM',679,1007);I('dsub',db(),679,1048);Q('PROD',893,1019);Q('ENG',988,1019);I('prodbnc',bnc(BL,1),892,1057);I('engbnc',bnc(BL,1),988,1057);Q('2W INTERCOM',940,1099)
}
/* supplied BNC cable from RET SEL IN to one RET SEL OUT, as drawn on p. 21 */
{const A=full?b(1198,228):b(597,283),B=full?b(324,228):b(1078,283),g=G(E);for(const [x,y] of [A,B]){const c=G(g,x,y,9);c.add(cyl(7,9,nik));for(let i=0;i<24;i++){const a=i/24*PI*2;put(c,box(.7,.7,8,nik),Math.cos(a)*7,Math.sin(a)*7,4.5)}put(c,cyl(3.4,10,bd,{top:2.6}),0,0,9)}const m=(A[0]+B[0])/2,hy=A[1]-(full?6:-6);g.add(k.cable([[A[0],A[1],26],[A[0],A[1],36],[A[0]+(m-A[0])*.25,hy,50],[m,hy,54],[B[0]+(m-B[0])*.25,hy,50],[B[0],B[1],36],[B[0],B[1],26]].map(p=>p.map(v=>v*S)),2.6*S,bd));pt('jumper',g,{at:[m*S,hy*S,54*S]});k.extra('jumper',g)}
if(full){/* rack brackets, p. 37: 180 x 88 mm, front ear 24 mm */const R=G(cam);for(const s of [-1,1]){const g=F(R,s*216,0,-180,[0,0,1],[0,s,0]);const sh=k.shape([[0,-44],[180,-44],[180,44],[0,44]].map(p=>p.map(v=>v*S))),hl=(x,y,w,h,r)=>{const p=new T.Path,a=(x-w/2)*S,c=(x+w/2)*S,d=(y-h/2)*S,e=(y+h/2)*S,q=r*S;p.moveTo(a+q,d);p.absarc(a+q,e-q,q,PI,PI/2,true);p.absarc(c-q,e-q,q,PI/2,0,true);p.absarc(c-q,d+q,q,0,-PI/2,true);p.absarc(a+q,d+q,q,-PI/2,-PI,true);sh.holes.push(p)};
  hl(86,0,106,24,.8);for(const y of [-29.2,29.2])hl(86,y,127,10,4.9);for(const x of [9.6,170])for(const y of [-28,-19,19,28])hl(x,y,5,5,2.45);const m=k.ext(sh,2*S,blk,.2*S);g.add(m);
  const e=F(R,s*(216+12),0,-2.4,[1,0,0],[0,1,0]),es=k.shape([[-12,-44],[12,-44],[12,44],[-12,44]].map(p=>p.map(v=>v*S)));for(const y of [-38.6,38.6]){const p=new T.Path,q=3.2*S;p.absarc((s*4+2.6)*S,y*S,q,-PI/2,PI/2,false);p.absarc((s*4-2.6)*S,y*S,q,PI/2,PI*1.5,false);es.holes.push(p)}e.add(k.ext(es,2.4*S,blk,.2*S))}
 pt('rack',R,{at:[-228*S,0,0]});k.extra('rack',R)}
}
};
