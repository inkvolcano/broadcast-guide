/* 3D model of the RTS ADAM-M frame, with the front door on (id "door") or off (id "open").
   Scale: S = 0.025 units per mm. 482.6 x 133.35 x 508 mm (manual p. 11).
   Door and back are measured from the maker's square-on photos (front 6.714 px/mm, back 7.23 px/mm after enlarging three times).
   The inside is measured from the photos on pages 10, 16, 23, 25 and 27 of the manual. */
function ADAMMModel(k,id){
const T=k.T,S=.025,P=HDParts(k,S),A=ADAMParts(k,P),{cy,rb,rg,put}=P,bx=(w,h,d,m)=>{const o=P.bx(w,h,d,m);o.geometry.translate(0,0,d*S/2);return o},H=133.35,hh=H/2,W=445,DOOR=30,B=470,open=id=='open',hid=(i,o,q)=>open?k.part(i,o,q):o; // hid: parts that the closed door hides

const {STEEL,STEEL2,PLATE,PLATE2,BEIGE,HOLE,screw,label}=A,BLK=P.dark(P.C('#0f1011'),.7),GREY=k.mat('#494b4e',{metalness:.35,roughness:.55}),GREY2=k.mat('#2d2e31',{metalness:.3,roughness:.6}),DISC=P.dark(P.C('#0d0e10'),.75),INK='#1c1d1f';
const zc=-DOOR/2;            // middle of the case, so that case and door together are centred
/* ---------- case: open box ---------- */
const box=k.group();
const w1=(w,h,d,x,y,z,m)=>{put(box,P.bx(w,h,d,m),x,y,z)};
w1(W,1.6,B,0,hh-1.6,zc,BLK);w1(W,1.6,B,0,-hh+1.6,zc,PLATE2);for(const e of [-1,1])w1(1.8,H-3,B,e*(W/2-.9),0,zc,BLK);
w1(W-4,H-4,2,0,0,zc+B/2-190,k.mat('#0a0b0c'));w1(W-3.6,H-3.2,2,0,0,zc-B/2+1,PLATE2);
const F=k.face(null,'left',0,0,(zc+B/2)*S),X=x=>x/6.714-241.3,Y=y=>hh-y/6.714;
/* rack ears behind the door */
for(const e of [-1,1]){const g=P.holed(P.shape(P.rr(20.5,H-1,1.5)),[P.rr(9.5,7,3.4,0,hh-18.8).reverse(),P.rr(9.5,7,3.4,0,hh-114).reverse()],2.4,BLK,.2);const q=new T.Group;q.add(g);for(const y of [hh-37.5,hh-93]){put(q,cy(2.2,7,STEEL),-e*2,y,2.4);put(q,cy(2.9,2.4,STEEL2,{seg:6}),-e*2,y,2.4)}put(F,hid('ears',q,{zoom:14}),e*231,0,-2.4)}
/* ---------- power supplies ---------- */
const yT=y=>hh-y;
[-150,-32].forEach((x,n)=>{const g=new T.Group,w=115,h=38;put(g,bx(w,h,60,k.mat('#6b6d6c',{metalness:.5,roughness:.45})),0,0,-62);put(g,rb(w-14,h-15,.2,.4,HOLE),0,1.5,-1.9);for(const xx of [-36,36,3])put(g,rg(4,1.8,.6,k.mat('#7a5a22',{metalness:.7,roughness:.4})),xx,3,-1.7);
 for(let i=0;i<=16;i++)put(g,bx(.7,h-15,.7,STEEL),-w/2+7+i*(w-14)/16,1.5,-1.2);for(let j=0;j<=4;j++)put(g,bx(w-14,.7,.7,STEEL),0,1.5-(h-15)/2+j*(h-15)/4,-1);
 for(const [a,b] of [[-1,1],[1,1],[1,-1],[-1,-1]])put(g,screw(2.1),a*(w/2-3.4),b*(h/2-3.4),-2);for(const a of [-24,-15,14,23]){put(g,screw(1.9),a,h/2-3.4,-2)}for(const a of [14,23])put(g,screw(1.9),a,-h/2+3.4,-2);
 for(const a of [-38,34])put(g,rb(17,5,1.6,1.2,STEEL),a,-h/2+3,-1.8);put(F,k.part('psu',g,{zoom:8}),x,yT(25),0);
 put(F,k.part('psuled',A.led('#1f9d3f',1.5),{zoom:4}),x-25,yT(40.6),-2);put(F,k.part('psuled',A.led('#1f9d3f',1.5),{zoom:4}),x-16,yT(40.6),-2);
 const t=new T.Group;put(t,cy(3.2,12,STEEL2),0,0,0);t.children[0].rotation.x=-Math.PI/2;put(t,cy(5,4,STEEL2),0,12,0);t.children[1].rotation.x=-Math.PI/2;put(F,k.part('lock',t,{zoom:4}),x+1,yT(44),3)});
put(F,bx(238,1.4,40,PLATE2),-92,yT(45.6),-42);
/* ---------- cards ---------- */
const bar=(()=>{const n=24,gG=new T.SphereGeometry(1.15*S,10,6),mk=c=>new T.MeshStandardMaterial({color:P.C(c),roughness:.4});return ()=>{const g=new T.Group;g.add(rb(74,8.2,.6,.8,BLK));for(const [y,c] of [[2,'#1c5a34'],[-2,'#7a1d1c']]){const im=new T.InstancedMesh(gG,mk(c),n),q=new T.Matrix4;for(let i=0;i<n;i++){q.makeTranslation((-35.4+i*3.08)*S,y*S,.6*S);im.setMatrixAt(i,q)}g.add(im)}
 const s=k.screen(74*S,3*S,1024,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#2a2b2c';c.font='600 '+h*.62+'px Barlow,Arial';c.textBaseline='middle';c.textAlign='center';for(let i=0;i<n;i++){c.save();c.translate(w/2+(-35.4+i*3.08)*w/74,h/2);c.rotate(-Math.PI/2);c.fillText(23-i,0,0);c.restore()}});s.material.transparent=true;put(g,s,0,-6.6,.05);return g}})();
/* x = left end of the card, y = its middle; kind as printed on the card */
const card=(kind,x,y)=>{const g=new T.Group,m=124,x0=20;put(g,bx(m,19.4,2,PLATE),x0+m/2,0,-3);put(g,bx(m,1.6,150,k.mat('#1c3a2c',{roughness:.7})),x0+m/2,-7,-153);for(const [a,s] of [[x0-5.6,1],[x0+m+5.6,-1]]){put(g,rb(11.2,18.6,13,2,BEIGE,1),a,0,-4);put(g,bx(9,16,4,BEIGE),a-s*10,0,-4);put(g,bx(2.4,2.4,.2,HOLE),a-s*10,0,.1)}
 const tx=(t,h,a,b,v=-1)=>put(g,label(t,h,v,INK),x0+a,b,-.9),dot=(a,b,r=1.8)=>put(g,cy(r,.5,k.mat('#17181a')),x0+a,b,-1);
 if(kind=='RVON-16'){tx(kind,2.5,21.5,0);tx('LINK',2.2,103,-4);tx('ACT',2.2,112.5,-4.2);tx('1',2.2,109,7.4);tx('2',2.2,118,7.4);for(const a of [108,117])for(const b of [3.4,-4])dot(a,b)}
 else if(kind=='AIO-16'){tx(kind,2.8,23.5,0)}else{for(const a of [108.5,117])dot(a,4);tx('1',2.2,109,8.3);tx('2',2.2,117.5,8.3);if(kind=='MADI')tx('MADI',2.2,113,-5);if(kind=='TRI')['TRI','BUS','EXPANSION','CARD'].forEach((t,i)=>tx(t,1.7,107+i*3.6,-4.2));if(kind=='MC')['MCII-E','SYSTEM','CONTROLLER'].forEach((t,i)=>tx(t,1.6,108+i*3.6,-3.6))}
 const lg=(a,sz)=>{const o=label('RTS',sz,-1,INK);put(g,o,x0+a,0,-.9)};if(kind=='AIO-16')lg(112,5.4);else if(kind!='RVON-16')lg(21.5,4);
 if(kind!='AIO-16')put(g,bar(),x0+63,1.6,-1);if(kind!='RVON-16')tx('RESET',1.7,8.5,5);
 put(F,k.part('card_'+kind.split('-')[0].toLowerCase(),g,{zoom:8}),x,y,0);
 const r=cy(1.9,.6,k.mat('#17181a'));put(F,k.part('reset',r,{press:1,zoom:3.5}),x+x0+8.5,y-3.2,-1);const f=rb(kind=='RVON-16'?3.6:5.4,3.6,.5,1.7,k.mat('#17181a'));put(F,k.part('fail',f,{zoom:3.5}),x+x0+(kind=='RVON-16'?14.5:15.5),y-3.2,-1)};
const Lx=-206,Rx=38;card('RVON-16',Lx,yT(56.4));card('RVON-16',Lx,yT(76));card('MC',Lx,yT(115.6));
['TRI','RVON-16','MADI','AIO-16','AIO-16','RVON-16'].forEach((c,i)=>card(c,Rx,yT(15.6+20*i)));
/* slot names on the side walls */
[['SLOT 7',56.4],['SLOT 8',76],['MC 2',96],['MC 1',115.6]].forEach(([t,y])=>{const o=label(t,3,0,INK);put(F,o,-214,yT(y),-3)});put(F,bx(14,80,1,PLATE),-214,yT(86),-4.2);
/* ---------- fan module, test points ---------- */
{const g=new T.Group;put(g,bx(43,82,60,PLATE2),0,0,-60);const v=rb(3,22,8,1,BEIGE,.4);put(g,v,-21,2,0);put(F,k.part('fan',g,{zoom:7}),-19.5,yT(87.5),0);
 [['2.1V',57],['5V',72.4],['+15V',87.8],['-15V',103.2],['GND',118.6]].forEach(([t,y],i)=>{const j=new T.Group,c=i==4?BLK:k.mat('#c4c4bf',{roughness:.45});j.add(cy(5.2,1.2,c));put(j,rg(4.2,2,5,c),0,0,1.2);put(j,cy(2,.2,HOLE),0,0,1.4);put(F,hid('test',j,{zoom:5}),-26,yT(y),0);const l=label(t,2.2,0,INK);put(F,l,-14.5,yT(y),.1)})}
/* ---------- status lights, power buttons, alarm button ---------- */
{put(F,bx(35,52,40,PLATE2),20.5,yT(72),-40);['2.1V','5V','+15V','-15V','FAN\nPWR'].forEach((t,i)=>{const y=54.7+8.55*i;put(F,k.part(i<4?'rails':'fanled',A.led('#1fae4a',2.6),{zoom:4}),9.8,yT(y),0);const l=label(t,1.9,0,INK);put(F,l,-1.2,yT(y),.1)});
 for(const [i,y] of [['dc1',60],['dc2',83]])put(F,k.part(i,A.push('#2c4a86',7),{press:1,zoom:4}),25.5,yT(y),0);
 put(F,screw(1.7),14,yT(95),0);put(F,screw(1.7),28,yT(95),0);
 put(F,bx(35,29,18,PLATE2),20.5,yT(114.4),-2);const b=new T.Group;b.add(cy(6,10,STEEL2));put(b,A.push('#6e1c1a',6.2),0,0,8);put(F,k.part('alarm',b,{press:1,zoom:4}),24.1,yT(114.4),16)}
/* ---------- filter ---------- */
{const g=new T.Group;put(g,bx(7,118,2,STEEL),0,0,-2);put(g,rb(5,36,9,1,STEEL2,.4),0,2,0);put(F,hid('filter',g,{zoom:9}),209,0,0)}
/* ---------- door ---------- */
if(!open){const D=k.face(null,'left',0,0,(zc+B/2)*S),cx=1633,ccy=450;
 const arc=(a,b,r,f,t,n=10)=>Array.from({length:n+1},(_,i)=>{const q=(f+(t-f)*i/n)*Math.PI/180;return [a+Math.cos(q)*r,b+Math.sin(q)*r]});
 const win=[...arc(450,207,120,180,270),[1270,87],[1325,102],[1365,140],[1384,195],[1386,235],...arc(cx,ccy,327,221,141,16),[1384,690],[1368,745],[1325,793],[1270,808],...arc(450,688,120,90,180)];
 const L=win.map(p=>[X(p[0]),Y(p[1])]),R=win.map(p=>[X(2*cx-p[0]),Y(p[1])]),cw=l=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))?l:l.slice().reverse(),C=[X(cx),Y(ccy)],AL=[X(1782),Y(768)],circ=(c,r)=>arc(c[0],c[1],r,0,360,96).slice(0,-1);
 const g=new T.Group,W2=422;put(g,P.holed(P.shape(P.rr(W2,130.4,2)),[cw(L),cw(R),cw(circ(C,37.6)),cw(circ(AL,9.4))],4.5,GREY,.8),0,0,DOOR-8);
 for(const y of [1,-1])put(g,bx(W2,2,DOOR-7,GREY),0,y*64,0);
 for(const e of [-1,1]){put(g,bx(9,130,DOOR-10,GREY2),e*212,0,0);const h=P.holed(P.shape(P.rr(23.8,132.6,2)),[cw(P.rr(7.4,7.4,3.7,0,0))],DOOR,GREY,1.2);put(g,h,e*229,0,1);put(g,rb(1.6,76,.4,.3,HOLE),e*213.6,0,DOOR-9.9)}
 put(g,rg(9.8,6.9,.6,GREY2),AL[0],AL[1],DOOR-4.6);D.add(k.part('door',g,{zoom:15}));
 const disc=P.holed(P.shape(circ([0,0],39.9)),[cw(P.rr(19,58,8,X(1686)-C[0],Y(494)-C[1]))],3.4,DISC,.8);put(D,k.part('statuswin',disc,{zoom:8}),C[0],C[1],DOOR-4.2);
 const glass=new T.MeshPhysicalMaterial({color:P.C('#6c7a78'),transparent:true,opacity:.24,roughness:.08,metalness:0,depthWrite:false});for(const l of [L,R]){const m=new T.Mesh(new T.ShapeGeometry(P.shape(l)),glass);m.userData.ink=1;m.raycast=()=>{};put(D,m,0,0,DOOR-7.6)}{const m=new T.Mesh(new T.ShapeGeometry(P.shape(P.rr(12,50,3))),glass);m.userData.ink=1;m.raycast=()=>{};put(D,m,X(1686),Y(490),DOOR-5)}
 for(const e of [-1,1]){const s=new T.Group;s.add(cy(4,.2,HOLE));put(s,screw(3.6),0,0,2);put(D,k.part('doorscrew',s,{zoom:4}),e*229.6,Y(455),DOOR-3.2)}
 const rt=label('RTS',9.6,0,'#d9dbdc'),am=label('ADAM-M',5,0,'#d9dbdc');put(D,rt,C[0],Y(75),DOOR-3.4);put(D,am,C[0],Y(145),DOOR-3.4)}
/* ---------- back ---------- */
const R=k.face(null,'right',0,0,(zc-B/2)*S),bX=x=>x/7.23-224,bY=y=>hh-(y-6)*H/950,rp=(i,g,x,y,o={})=>put(R,k.part(i,g,{zoom:5,...o}),bX(x),bY(y),1.4),rt=(t,h,x,y,v=1)=>put(R,label(t,h,v,INK),bX(x),bY(y),1.5),scr=(x,y,r)=>put(R,screw(r),bX(x),bY(y),1.4);
const plate=(x0,x1,y0,y1,m,i)=>{const w=(x1-x0)/7.23-.5,h=(y1-y0)*H/950-.5,g=bx(w,h,1.4,m);put(R,i?k.part(i,g,{zoom:8}):g,bX((x0+x1)/2),bY((y0+y1)/2),0)};
const rows=[47,190,337,484,628,772,917];for(let i=0;i<6;i++){plate(97,1345,rows[i],rows[i+1],PLATE);plate(1362,1905,rows[i],rows[i+1],PLATE2,'blank2');for(const y of [rows[i]+52,rows[i]+126])scr(1884,y,2)}
const rvon=(o,y)=>{rt('RVON-16',2.9,o+283,y+8);for(const [x,n] of [[475,1],[743,2]]){const d=P.de9();d.scale.set(.93,.93,1);rp('serial',d,o+x,y);rt('SERIAL '+n,2.5,o+x+127,y+6)}rp('rvoneth',A.rj(1,'#1f7a3c'),o+1065,y-3);rt('ETHERNET',2.5,o+1157,y+3);scr(o+222,y+22);scr(o+1215,y+20)};
/* slots 6 to 1 */
for(const [x,n] of [[430,'C'],[712,'B'],[988,'A']]){rp('fibre',A.sfp(),x,118);rt('PORT '+n,2.9,x+88,118)}rt('SMF',2.6,1193,118);rt('SINGLE MODE',1.5,1171,118);rt('FIBER',1.5,1154,118);scr(200,137);scr(1240,135);
rvon(0,262);
{const y=412;rp('madiser',A.rj(0),330,y-4);rt('SERIAL',2.5,243,y-5);rt('J7',2.1,224,y-5);for(const [x,j,t,i] of [[455,'J6','TV SYNC','tvsync'],[586,'J5','WORD CLK','wordclk'],[715,'J4','MADI OUT','madibnc'],[843,'J3','MADI IN','madibnc']]){rp(i,A.bnc(),x,y+2);rt(j,1.9,x+38,y-54);rt(t,2.1,x+58,y+4)}for(const [x,j,t] of [[970,'J2','MADI B'],[1117,'J1','MADI A']]){rp('madifib',A.sfp(),x,y+8);rt(j,1.9,x+34,y-54,0);rt(t,2.1,x+66,y+4)}scr(200,433);scr(1240,430)}
for(const [y,g] of [[570,0],[716,1]]){for(const [x,j] of [[497,'J1'],[950,'J2']]){rp('aio',A.scsi(52.5,25,g),x,y);rt(j,2.7,x+216,y)}scr(210,y+2);scr(1231,y-8)}
rvon(0,847);
for(const y of [105,253,435,547,694,842])scr(115,y);for(const y of [135,281,389,570,718,863])scr(1323,y);
/* power inlets */
plate(1940,3177,25,335,PLATE2);for(const y of [68,176,284]){scr(1958,y);scr(3161,y-2)}
for(const [c,n] of [[2257,2],[2862,1]]){const g=new T.Group;g.add(rb(66.4,28.4,1.6,1,A.BLACK,.3));put(g,rb(9.4,24.4,.5,.6,k.mat('#17181a')),-3.6,0,1.6);
 rp('fuse',g,c,190);const sw=new T.Group;put(sw,rb(15.4,21.5,1.2,1,k.mat('#1b1c1e',{roughness:.5}),.3));const rk=rb(11.4,17,4,1,A.BLACK,.8);rk.rotation.x=.16;put(sw,rk,0,0,.8);put(sw,label('I',4,0,'#e6e8e9'),0,3.6,5.6);put(sw,label('O',4,0,'#e6e8e9'),0,-3.6,5);rp('acsw',sw,c-149,190,{press:1}).position.z+=1.4*S;
 const ic=P.iec();ic.rotation.z=Math.PI/2;ic.scale.set(.78,.78,1);const q=new T.Group;q.add(ic);rp('acin',q,c+108,193).position.z+=.4*S;rt('100-240VAC',3.1,c-77,60,0);rt('50/60 Hz',3.1,c+96,60,0)}
rt('PS2',3.1,1982,132,0);rt('PS1',3.1,3135,128,0);rt('STATUS RELAY',3.1,2553,60,0);
{const d=P.de9();d.rotation.z=Math.PI/2;d.scale.set(.8,.8,1);const g=new T.Group;g.add(d);rp('relay',g,2558,187)}
for(const y of [410,555]){rvon(1560+283,y);}
for(const [y,a,b] of [[394,1960,3160],[538,1960,3158],[684,1960,3158],[826,1960,3158]]){scr(a,y);scr(b,y+36)}
[[337,482],[482,628],[628,768],[768,912]].forEach(([a,b],i)=>plate(1940,3177,a,b,PLATE,i==2?'blank':0));
rp('mcj2',A.scsi(62.8,34),2426,852);rt('J2',2.5,2422,790);rt('LINK',2.3,2705,830);rt('ACT',2.3,2768,830);for(const x of [2710,2771])rp('mcled',A.led('#17301f',1.6),x,878,{zoom:4});rp('mceth',A.rj(0,0,1),2890,838);rt('ETHERNET',2.3,2986,838);rt('J1',2.1,2960,850);scr(2050,848);scr(3064,853);
/* ---------- sides ---------- */
for(const [side,e] of [['front',-1],['rear',1]]){const V=k.face(null,side,e*W/2*S,0,zc*S),n=[96,24],geo=new T.CylinderGeometry(1.7*S,1.7*S,.1*S,6);geo.rotateX(Math.PI/2);const im=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:'#000'}),n[0]*n[1]),q=new T.Matrix4;let i=0;for(let a=0;a<n[0];a++)for(let b=0;b<n[1];b++){q.makeTranslation((a-47.5)*4.6*S,((b-11.5)*4.9+(a%2)*2.4-1.2)*S,.06*S);im.setMatrixAt(i++,q)}const g=new T.Group;const pl=P.bx(446,122,.4,BLK);pl.position.z=-.15*S;g.add(pl,im);put(V,k.part('vents',g,{zoom:14}),0,0,0)}
/* ---------- underside ---------- */
{const f=k.face(null,'bottom',0,-hh*S,zc*S),s=k.screen((W-6)*S,(B-6)*S,1024,(g,w,h)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,w,h);g.strokeStyle='#4b4e54';g.lineWidth=8;for(let x=-h;x<w;x+=60){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.stroke()}g.fillStyle='#2b2c30';g.fillRect(w/2-260,h/2-36,520,72);g.fillStyle='#d5d8da';g.font='600 38px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Underside not confirmed',w/2,h/2+2)});put(f,s,0,0,.15)}
/* rest position of every pressable part, taken once everything is in place */
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
