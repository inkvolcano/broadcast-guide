/* 3D model of the RTS ADAM 2 frame, with the front door closed (id "closed") or open (id "open").
   Scale: S = 0.025 units per mm. 482.6 x 311.2 x 508 mm (manual p. 48).
   Front measured from the maker's front photo (4.068 px/mm at 2000 px wide) and the drawing on p. 9 of the manual,
   back from the maker's back photo (4.608 px/mm), sides and open door from figures 5.1 and 5.2 (p. 12 and 13). */
function ADAM2Model(k,id){
const T=k.T,S=.025,P=HDParts(k,S),A=ADAMParts(k,P),{cy,rb,rg,put}=P,open=id=='open',hid=(i,o,q)=>open?k.part(i,o,q):o,
 bx=(w,h,d,m)=>{const o=P.bx(w,h,d,m);o.geometry.translate(0,0,d*S/2);return o},
 H=304,hh=H/2,W=430.4,DEEP=494,Y0=.09,cw=l=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))?l:l.slice().reverse(),
 {STEEL,STEEL2,HOLE,screw}=A,GREY=k.mat('#292b31',{metalness:.2,roughness:.62}),DARK=k.mat('#1b1c20',{metalness:0,roughness:.95}),BLK=P.dark(P.C('#0c0d0e'),.55),PL=k.mat('#76756c',{metalness:.05,roughness:.55}),INK='#1c1d1f',LT='#dfe2e4',
 GREENL=P.ink(P.C('#1fae4a')),X=x=>(x-998)/4.068,Y=y=>hh-(y-2)/4.068,bX=x=>(x-996)/4.608,bY=y=>hh-(y-2)*H/1391,
 label=(t,h,v,c=INK)=>{const o=P.text(t,h,{color:c});if(v)o.rotation.z=-v*Math.PI/2;return o};
const root=k.group();root.position.y=Y0;const zf=DEEP/2; // front face of the case
const w1=(w,h,d,x,y,z,m)=>put(root,P.bx(w,h,d,m),x,y,z);
w1(W,1.6,DEEP,0,hh-.8,0,GREY);w1(W,1.6,DEEP,0,-hh+.8,0,GREY);for(const e of [-1,1])w1(1.8,H-3,DEEP,e*(W/2-.9),0,0,GREY);
const F=k.face(root,'left',0,0,zf*S);
/* rocker switch; dir 0 = upright, 1 = lying. Lit part shows the "on" side */
const sw=(w,h,lying)=>{const g=new T.Group;put(g,rb(w,h,1.6,1,BLK,.4));const r=new T.Group,b=rb(9.6,23.6,4,1.4,k.mat('#141517',{roughness:.4}),.8);b.rotation.x=-.12;r.add(b);const l=P.flat(rb(6.8,5,.3,.4,GREENL));l.rotation.x=-.12;put(r,l,0,5.6,4.6);const o=label('O',3.6,0,LT);o.rotation.x=-.12;put(r,o,0,-4.4,5.2);if(lying){r.rotation.z=-Math.PI/2;o.rotation.z=Math.PI/2}put(g,r,0,0,1);return g};
/* bent round handle: length l, stand-off s */
const handle=(l,s,r,v)=>{const pts=[[-l/2,0],[-l/2,s-9],[-l/2+2.6,s-2.6],[-l/2+9,s],[l/2-9,s],[l/2-2.6,s-2.6],[l/2,s-9],[l/2,0]].map(p=>v?new T.Vector3(0,p[0]*S,p[1]*S):new T.Vector3(p[0]*S,0,p[1]*S));const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',.1),64,r*S,14),P.dark(P.C('#0e0f10'),.4));m.castShadow=true;return m};
/* hexagon hole pattern as on the photos: columns c, staggered, n holes per column */
const hexes=(cols,n,dx,dy,r)=>{const geo=new T.CylinderGeometry(r*S,r*S,.1*S,6);geo.rotateX(Math.PI/2);const im=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:'#040405'}),cols*n),q=new T.Matrix4;let i=0;for(let c=0;c<cols;c++)for(let j=0;j<n;j++){q.makeTranslation((c-(cols-1)/2)*dx*S,((n-1)/2*dy-j*dy+(c%2?-dy/4:dy/4))*S,.06*S);im.setMatrixAt(i++,q)}return im};
/* ---------- front: case edge, ears, handles ---------- */
for(const e of [-1,1]){put(F,bx(8,H,3,GREY),e*(W/2-4),0,-3);const g=new T.Group,sl=[77,203,471,598].map(y=>cw(P.rr(10,7,3.4,e*4.5,(681-y)/2.221-hh+.6)));g.add(P.holed(P.shape(P.rr(27,299,2,0,1)),sl,3,GREY,.3));put(F,k.part('ears',g,{zoom:18}),e*227.8,0,-14);
 put(F,k.part('handles',handle(160,36,3.9,1),{zoom:11}),e*226,3,-11);for(const y of [-1,1])put(F,rg(6,4,.5,DARK),e*226,3+y*80,-11);
 for(const y of [60,240,433,643])w1(4,4,3,e*(W/2+1.2),(681-y)/2.221-hh,zf-20,GREY)}
put(F,bx(W-10,6,3,GREY),0,hh-3,-3);
/* ---------- power supply sleds ---------- */
for(const [n,x0,x1,o] of [[1,147,997,0],[2,1004,1852,856]]){const g=new T.Group,cx=(x0+x1)/2,sx=x=>(x+o-cx)/4.068,cyy=178.5,sy=y=>(cyy-y)/4.068;
 g.add(rb((x1-x0)/4.068,337/4.068,3,3.4,GREY,.5));put(g,bx(200,76,190,DARK),0,0,-191);
 for(const y of [100,245])put(g,hexes(26,3,4.6,5.46,1.85),sx(571),sy(y),3);
 put(F,k.part('sled',g,{zoom:10}),X(cx),Y(cyy),0);
 [['+2.1V',101],['+5 V',152],['+15V',203],['-15V',253]].forEach(([t,y])=>{const l=new T.Group;l.add(rg(3.1,2.3,.7,BLK));const d=P.flat(cy(2.3,1.6,GREENL,{top:1.6}));l.add(d);put(F,k.part('rails',l,{zoom:4.5}),X(233+o),Y(y),3);const q=label(t,3.8,0,'#f2f4f5');put(F,q,X(278+o),Y(y+2),4.1)});
 put(F,k.part('sledhandle',handle(92,28,3.6),{zoom:6}),X(570+o),Y(178),3);
 for(const x of [n==1?168:1029-o,n==1?970:1833-o]){const t=new T.Group;t.add(cy(3.6,9,STEEL2));put(t,cy(5.7,5.5,STEEL,{seg:40}),0,0,8);for(let i=0;i<40;i++){const a=i/40*Math.PI*2,b=bx(.35,.35,5.4,STEEL2);put(t,b,Math.cos(a)*5.75,Math.sin(a)*5.75,8)}put(t,P.cross(2.6),0,0,13.4);put(F,k.part('sledscrew',t,{turn:1,zoom:4}),X(x+o),Y(178),1)}
 put(F,k.part('sledsw',sw(14.4,29.4),{press:1,zoom:4}),X(911+o),Y(243),3)}
/* lip under the sleds with five screws */
put(F,bx(W-22,6,2,k.mat('#8a8c8d',{metalness:.7,roughness:.4})),0,Y(359),-6);for(const x of [297,422,550,672,800])put(F,screw(3),X(x),Y(361),-4);
/* ---------- inside, seen with the door open ---------- */
const zi=-272,sX=i=>-190.2+i*19.93; // slot i, counted from the left of the front
{w1(W-4,2,DEEP*.55,0,Y(366),zf-DEEP*.275-8,DARK);w1(W-4,2,DEEP*.55,0,Y(1190),zf-DEEP*.275-8,DARK);put(F,bx(W-4,206,1.6,k.mat('#12271c',{roughness:.7})),0,Y(775),zi-2);
 for(const [y,s] of [[1184,1],[372,-1]]){for(const d of [30,250])put(F,bx(W-6,5,9,k.mat('#7d7f80',{metalness:.8,roughness:.4})),0,Y(y)-2.5,-d-9);const geo=new T.BoxGeometry(3*S,3*S,225*S),im=new T.InstancedMesh(geo,k.mat('#3c3e40',{roughness:.7}),20),q=new T.Matrix4;for(let i=0;i<20;i++){q.makeTranslation(sX(i)*S,0,0);im.setMatrixAt(i,q)}put(F,im,0,Y(y)+s*4,-145)}
 const g=new T.Group;for(let i=0;i<20;i++)for(const [y,h] of [[37,54],[128,40]]){put(g,rb(6,h,10,.6,BLK),sX(i),y,0)}put(F,hid('slots',g,{zoom:16}),0,Y(1184),zi);}
/* one card, drawn as in figures 5.2 and 9.1 */
if(open){const g=new T.Group,py=y=>84-y,B=A.BEIGE;put(g,bx(19.2,168,2,PL),0,0,0);put(g,bx(1.6,160,262,k.mat('#1c3a2c',{roughness:.7})),6.4,0,-262);
 for(const e of [1,-1]){put(g,rb(18.8,20,11,2,B,1),0,e*74,1);const t=rb(18.8,5,26,1.5,B,.8);put(g,t,0,e*66,8)}put(g,rb(9.6,84,.6,1.2,BLK),2.6,py(84),2);
 const geo=new T.SphereGeometry(1.25*S,10,6);for(const [x,c] of [[.4,'#1c5a34'],[4.8,'#7a1d1c']]){const im=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color:P.C(c),roughness:.4}),24),q=new T.Matrix4;for(let i=0;i<24;i++){q.makeTranslation(x*S,(39.7-i*3.45)*S,2.8*S);im.setMatrixAt(i,q)}put(g,im,0,py(84),0)}
 for(const y of [133,140.5])put(g,cy(1.9,.5,k.mat('#17181a')),2.5,py(y),2);
 const zc=26,yc=Y(1184)+89;put(F,k.part('card',g,{zoom:9}),sX(0),yc,zc);
 const r=cy(2.2,.9,k.mat('#17181a'));put(F,k.part('reset',r,{press:1,zoom:4}),sX(0)-2,yc+py(26),zc+2);put(F,k.part('fail',cy(2.9,.7,k.mat('#4a1513',{roughness:.35})),{zoom:4}),sX(0)-3,yc+py(34.5),zc+2)}
/* ---------- door: hinge on the bottom edge ---------- */
{const D=new T.Group,yh=Y(1228),d=y=>Y(y)-yh,DW=1732/4.068,dcx=X(996);D.position.set(dcx*S,yh*S,0);F.add(D);if(open)D.rotation.x=Math.PI/2;
 const dx=x=>X(x)-dcx,g=new T.Group,yt=d(352),yb=d(1237),cut=P.rr(31,15.6,.8,dx(1748),d(1145)),gl=[[dx(204),d(516)],[dx(1795),d(516)],[dx(1795),d(1030)],[dx(204),d(1030)]];
 g.add(put(new T.Group,P.holed(P.shape(P.rr(DW,yt-yb,3,0,(yt+yb)/2)),[cw(cut),cw(gl)],2,GREY,.4),0,0,11));
 for(const e of [-1,1])put(g,bx(1.6,yt-yb-6,11,GREY),e*(DW/2-1),(yt+yb)/2,0);put(g,bx(DW-6,1.6,11,GREY),0,yt-1.2,0);put(g,bx(DW-6,1.6,11,GREY),0,yb+1.2,0);
 for(const y of [452,1090])put(g,bx(DW-1,.7,.5,DARK),0,d(y),13);
 for(let i=0;i<4;i++)for(const y of [500,1046])put(g,cy(3,3,STEEL,{seg:6}),-185+i*123,d(y),8.4);
 put(D,k.part('door',g,{zoom:16}),0,0,0);
 const gm=k.mat('#1a1b1b',{metalness:.05,roughness:.4}),gp=bx(1591/4.068,514/4.068,1.4,gm);put(D,k.part('glass',gp,{zoom:14}),dx(999.5),d(773),11);
 for(const [t,x,y,h] of [['RTS',320,955,12],['ADAM',1627,933,12.6],['Advanced Digital Audio Matrix',1627,973,3.1]])put(D,label(t,h,0,'#c9cccd'),dx(x),d(y),12.6);
 const v=new T.Group,vp=P.bx(1290/4.068,70/4.068,.2,GREY);v.add(vp);v.add(hexes(70,5,4.6,4.1,1.6));put(D,k.part('frontvent',v,{zoom:9}),dx(972),d(1141),13.12);
 for(const x of [240,1003,1770]){const t=new T.Group;t.add(cy(2,24,STEEL2));t.children[0].position.z=-14*S;put(t,cy(4.6,9,BLK,{seg:36}),0,0,2);put(t,cy(3.1,.8,STEEL),0,0,11);put(t,bx(9,3,2,STEEL),2,0,-10);put(D,k.part('doorscrew',t,{turn:1,zoom:4.5}),dx(x),d(413),13)}
 for(let i=0;i<24;i++){const x=375+i*51;if(i%2)put(D,bx(12.6,4.4,2.4,DARK),dx(x+26),d(1221),12.6)}
 const al=label('ALARM OVERRIDE',3.7,0,'#f2f4f5');put(D,al,dx(1742),d(1213),13.8)}
put(F,k.part('alarm',sw(30.6,15.2,1),{press:1,zoom:5}),X(1748),Y(1145),open?1:12);if(open)put(F,bx(40,22,1,GREY),X(1748),Y(1145),0);
/* ---------- back ---------- */
const R=k.face(root,'right',0,0,-zf*S),B=(i,g,x,y,o={})=>put(R,k.part(i,g,{zoom:5,...o}),bX(x),bY(y),1.4),t=(s,h,x,y,v)=>put(R,label(s,h,v),bX(x),bY(y),1.5),bs=(x,y,m)=>put(R,m?screw(2.4):P.cross(3),bX(x),bY(y),m?1.4:.2);
{ /* fan panel */
 const oct=c=>{const a=37.3,b=29.5,q=[[a,b],[b,a],[-b,a],[-a,b],[-a,-b],[-b,-a],[b,-a],[a,-b]].map(p=>[bX(c)+p[0],p[1]]);return cw(q)},fy=bY(240),ph=438*H/1391,fx=[238,617,996,1375,1755];
 const fp=P.holed(P.shape(P.rr(W-1,ph,1.5,0,bY(221)-fy)),fx.map(oct),3,GREY,.3);put(R,fp,0,fy,-3);put(R,bx(W-6,ph-2,1,k.mat('#0a0b0c')),0,bY(221),-30);
 for(const x of fx){const g=new T.Group;g.add(rg(37.5,35.8,3,BLK));g.children[0].position.z=-6*S;put(g,cy(12.6,16,BLK),0,0,-20);put(g,cy(11.4,.3,k.mat('#8e9091',{metalness:.4,roughness:.4})),0,0,-4);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2,pts=[];for(let r=11;r<=35;r+=4){const q=a+(r-11)*.018;pts.push([Math.cos(q)*r,Math.sin(q)*r])}for(let r=35;r>=11;r-=4){const q=a+.62+(r-11)*.012;pts.push([Math.cos(q)*r,Math.sin(q)*r])}const b=P.holed(P.shape(cw(pts).reverse()),[],1.5,k.mat('#17181a',{roughness:.4}),.2);b.rotation.x=.05;put(g,b,0,0,-14)}
  const wire=k.mat('#1a1b1c',{metalness:.5,roughness:.35});for(const r of [9.6,17.6,25.6,31.4,37.2]){const m=new T.Mesh(new T.TorusGeometry(r*S,.75*S,8,64),wire);put(g,m,0,0,3)}
  for(const s of [-1,1])for(const e of [-1,1]){const m=new T.Mesh(new T.CylinderGeometry(.8*S,.8*S,41*S,8),wire);const a=Math.atan2(s,e);m.rotation.z=a-Math.PI/2;put(g,m,Math.cos(a)*29.5,Math.sin(a)*29.5,3.8);put(g,rg(4,1.5,.8,wire),e*35.4,s*35.4,2.4);put(g,screw(3.4),e*35.4,s*35.4,3)}
  put(R,k.part('fans',g,{zoom:8}),bX(x),fy,0)}
 for(const [x,y] of [[617,32],[1375,32],[32,118],[30,348],[1960,115],[1960,346]])bs(x,y)}
/* frame around the card plates */
put(R,bx(W-2,4,1,k.mat('#8a8c8d',{metalness:.7,roughness:.4})),0,bY(449),-1);for(const [a,b] of [[2,79],[1918,1990]])put(R,bx((b-a)/4.608,(1240-446)*H/1391,3,GREY),bX((a+b)/2),bY(843),-3);put(R,bx(W-1,(1391-1241)*H/1391,3,GREY),0,bY(1316),-3);
for(const [x,y] of [[78,1364],[683,1364],[1400,1364],[1945,1364],[35,525],[1960,525],[35,940],[1962,940]])bs(x,y);
/* twenty card plates */
const sx=i=>80+91.87*i;for(let i=0;i<20;i++){const g=rb(91.87/4.608-.35,780*H/1391,1.4,.3,PL),full=(i>1&&i<7)||i>12;const x=sx(i)+45.9;put(R,full?k.part('blank',g,{zoom:9}):g,bX(x),bY(850),0);bs(sx(i)+57,477,1);bs(sx(i)+35,1226,1)}
const V=(o,r)=>{const g=new T.Group;o.rotation.z=r*Math.PI/2;g.add(o);return g};
for(const x of [130,221.5]){bs(x,534,1);bs(x,1168,1);t('ETHERNET',2.5,x-4,581);t('J1',2.5,x-4,597);B('mceth',V(A.rj(0,0,1),1),x-5,640);for(const [n,y] of [['ACT',713],['LINK',751]]){B('mcled',A.led('#101112',1.5),x+19,y,{zoom:4});t(n,2.6,x-7,y)}B('mcj2',V(A.scsi(62.5,34),1),x+3,930,{zoom:7});t('J2',2.8,x-34,932)}
const dual=(i,x,y)=>{const g=new T.Group;g.add(rb(15.2,31.4,3,.5,STEEL,.2));for(const e of [1,-1]){const j=V(A.rj(0),1);j.scale.set(.86,.86,1);put(g,j,.8,e*7.4,3.1);put(g,bx(2,3,.3,k.mat('#6f7a70')),-6.2,e*12.4,3.1)}B(i,g,x,y)},cage=(i,x,y)=>B(i,V(A.sfp(1),1),x,y,{zoom:4}),de=(i,x,y)=>{const d=P.de9();d.scale.set(.82,.82,1);B(i,V(d,1),x,y)};
/* RVON+ */
bs(783,527,1);bs(782,1175,1);t('SERIAL',2.7,769,551);t('J5',2.7,771,569);de('rvser',768,654);for(const y of [746,872])put(R,cy(1.4,.2,HOLE),bX(771),bY(y),1.4);cage('rvsfp',775,805);cage('rvsfp',775,931);t('J4',2.5,735,803);t('J3',2.5,735,927);dual('rveth',766,1048);t('J2',2.5,808,1010,-1);t('J1',2.5,808,1083,-1);t('ETHERNET',2.6,768,1132);t('RVON +',2.6,772,1151);
/* OMI */
bs(872,527,1);bs(874,1177,1);t('SERIAL',2.7,861,563);t('J4',2.7,860,579);de('omiser',858,667);t('J3',2.4,834,755);t('LED',2.4,838,771);B('omiled',A.led('#101112',1.2),864,766,{zoom:4});cage('omisfp',867,826);t('J3',2.4,827,824);t('ETHERNET',2.6,861,880);t('J2',2.6,861,897);dual('omieth',856,981);t('ETHERNET',2.6,861,1064);t('J1',2.6,861,1080);t('OMI BC',3.6,861,1135);
/* MADI */
bs(964,527,1);bs(964,1176,1);t('MADI A',2.3,953,561);t('J1',2.2,917,582);cage('madifib',960,603);t('MADI B',2.3,953,653);t('J2',2.2,917,674);cage('madifib',959,695);
for(const [n,j,y,i] of [['MADI OUT','J3',779,'madibnc'],['MADI IN','J4',859,'madibnc'],['WORD CLK','J5',939,'wordclk'],['TV SYNC','J6',1019,'tvsync']]){const b=A.bnc();b.scale.multiplyScalar(.93);B(i,b,951,y);t(n,2.1,956,y-40);t(j,2.2,917,y-29)}B('madiser',V(A.rj(0),1),954,1094);t('SERIAL',2.5,948,1145);t('J7',2.3,948,1157);
/* AIO-16A */
bs(1048,534,1);bs(1051,1168,1);for(const [j,y] of [['J2',710],['J1',990]]){t(j,3,1049,y-134);B('aio',V(A.scsi(51,25,1),1),1051,y,{zoom:7})}
/* two fibre plates */
for(const x of [1134,1228]){bs(x+9,527,1);bs(x+13,1176,1);t('SMF',3.2,x,557);t('SINGLE MODE',1.9,x,572);t('FIBER',1.9,x,582);for(const [n,y] of [['A',633],['B',805],['C',978]]){t('PORT '+n,2.9,x-1,y);B('fibre',V(A.sfp(),1),x+3,y+53,{zoom:4})}}
/* mains */
for(const [s,c,f] of [[792,1006,1187],[1436,1760,1585]]){B('acsw',sw(29.3,14.4,1),s,1292,{press:1}).position.z=0;const i=P.iec();i.rotation.z=-Math.PI/2;const g=new T.Group;g.add(rb(31.8,23.4,.8,3,k.mat('#a9abac',{metalness:.7,roughness:.35})));i.scale.set(.86,.95,1);g.add(i);B('acin',g,c,1314).position.z=0;const q=new T.Group;q.add(cy(9.4,1.6,BLK));put(q,cy(6.4,3,P.dark(P.C('#101112'),.45)),0,0,1);put(q,bx(1.3,9,.1,HOLE),0,0,4);B('fuse',q,f,1318,{turn:1,zoom:4}).position.z=0}
{const s=(w,h,x,y,dr)=>{const m=k.screen(w*S,h*S,512,dr);put(R,m,bX(x),bY(y),.25)};s(74.6,18.6,205,1288,(g,w,h)=>{g.fillStyle='#b9b2aa';g.fillRect(0,0,w,h);g.fillStyle='#16181a';g.fillRect(w*.26,h*.05,w*.49,h*.28);g.textAlign='center';g.textBaseline='middle';g.font='700 '+h*.22+'px Barlow,Arial';g.fillStyle='#e9e6e2';g.fillText('CAUTION',w*.5,h*.2);g.fillStyle='#16181a';g.font='600 '+h*.15+'px Barlow,Arial';g.fillText('RISK OF ELECTRIC',w*.5,h*.43);g.fillText('SHOCK: DO NOT OPEN!',w*.5,h*.6);g.fillText('AVIS: RISQUE DE CHOC ELECTRIQUE-PAS OUVRIR.',w*.5,h*.86);for(const x of [.13,.87]){g.lineWidth=5;g.strokeStyle='#16181a';g.beginPath();g.moveTo(w*x,h*.1);g.lineTo(w*(x+.075),h*.68);g.lineTo(w*(x-.075),h*.68);g.closePath();g.stroke();g.font='700 '+h*.36+'px Barlow,Arial';g.fillText('!',w*x,h*.48)}});
 s(48.8,19.5,494,1287,(g,w,h)=>{g.fillStyle='#d9d6d0';g.fillRect(0,0,w,h);g.fillStyle='#24262a';g.font='600 '+h*.105+'px Barlow,Arial';g.textBaseline='top';['CAUTION: THIS EQUIPMENT HAS MORE THAN','ONE POWER SUPPLY CORD. TO REDUCE RISK','OF ELECTRIC SHOCK, DISCONNECT TWO','POWER SUPPLY CORDS BEFORE SERVICING.'].forEach((l,i)=>g.fillText(l,w*.05,h*(.1+i*.2)))});}
/* ---------- sides, after figures 5.1 and 5.2 ---------- */
const scr=[[1011,379],[1130,395],[1148,390],[896,458],[914,454],[1184,333],[1254,230],[1254,263],[1225,286],[1225,303],[1225,354],[1219,374],[1251,380],[1361,350],[1390,325],[1408,321],[1130,668],[1148,663],[1228,641],[1246,637],[1225,495],[1225,513],[1390,598],[1408,593],[896,730],[914,726],[929,296],[1023,271],[1118,246],[1213,220],[1308,195]].map(([x,y])=>{const u=(x-848)/573,a=322-154*u,b=805-150*u;return [u,Math.max(.012,(y-a)/(b-a))]});
for(const [s,e] of [['front',-1],['rear',1]]){const Vw=k.face(root,s,e*W/2*S,0,0),zx=u=>e*(u-.5)*DEEP;for(const [u,v] of scr)put(Vw,P.cross(2.2),zx(u),hh-v*H,-.2);for(const y of [.21,.79])put(Vw,rb(1.4,15,.1,.6,HOLE),zx(.75),hh-(y==.21?.36:.88)*H,.05);
 const g=new T.Group;g.add(P.bx(276,22,.08,GREY),hexes(58,3,4.7,5.8,1.75));put(Vw,k.part('sidevent',g,{zoom:13}),zx(.31),hh-.955*H,.15)}
/* ---------- top ---------- */
{const f=k.face(root,'top',0,hh*S,0);put(f,label('RTS',62,0,'#4b4f57'),0,-20,.1);put(f,cy(2.4,.2,HOLE),0,.22*DEEP,.05)}
/* ---------- feet and underside ---------- */
for(const z of [1,-1])for(const x of [-1,1]){const f=k.cyl(10.5*S,7.2*S,P.dark(P.C('#101112'),.6),{seg:36});f.rotation.x=Math.PI/2;put(root,f,x*(z>0?173.6:174),-hh,z*(zf-30))}
{const f=k.face(root,'bottom',0,-hh*S,0),s=k.screen((W-6)*S,(DEEP-6)*S,1024,(g,w,h)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,w,h);g.strokeStyle='#4b4e54';g.lineWidth=8;for(let x=-h;x<w;x+=60){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.stroke()}g.fillStyle='#2b2c30';g.fillRect(w/2-260,h/2-36,520,72);g.fillStyle='#d5d8da';g.font='600 38px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Underside not confirmed',w/2,h/2+2)});put(f,s,0,0,.15)}
/* rest position of every pressable part, taken once everything is in place */
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
