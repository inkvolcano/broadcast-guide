/* EW-DX EM 4 Dante. Sizes in mm from the dimension drawing in Sennheiser's product specification v1.2, p. 3. */
function buildEM4(k){
 const N=SN(k),T=k.T,D=321.3,F=ewCase(k,N,{W:423.8,D,bay:[-172.3,-163.6],panel:[-165.4,209.7,-17.8,17.8],cover:[0,13.2,.3]}),g=F.g,zf=F.zf;
 F.phones(-197.4,-178.9);
 const lcd=(id,x,q)=>F.lcd(id,x,(c,w,h,s)=>{if(!s.view&&s.on!==false)s=EM2S0;const a=(s.side||0)==q;em2Lcd(c,w/EM2W,a?s:{...s,ch:s.other||s.ch,view:s.on===false?null:{k:'home'}})});
 [['L',-139.1,1,-92.75,-46.4,-26.5],['R',72.9,3,119.25,165.6,185.5]].forEach(([s,cx,n,dx,jx,ex],q)=>{
  for(const [i,y] of [[n,7],[n+1,-7]]){F.led('led'+i,cx-9.4,y,st=>st.led?.[i]??'green');F.key('ch'+i,cx,y,''+i,{h:3})}
  lcd('display'+s,dx,q);F.dial('jog'+s,jx);F.key('esc'+s,ex,7,'ESC');F.key('sync'+s,ex,-7,'SYNC')});
 F.power(198.75);F.t('EW DIGITAL',178.5,-14.4,2,{w:500});
 /* rack ears: long side rails that run past the front as handles and past the back */
 const R0='#262625';for(const m of [1,-1]){const s=new T.Shape,L=372.5,z0=zf+31.7,y0=-22.1,w=44;/* side view, z to the left */
  const rr=(p,x,y,a,b,r)=>{p.moveTo(x+r,y);p.lineTo(x+a-r,y);p.quadraticCurveTo(x+a,y,x+a,y+r);p.lineTo(x+a,y+b-r);p.quadraticCurveTo(x+a,y+b,x+a-r,y+b);p.lineTo(x+r,y+b);p.quadraticCurveTo(x,y+b,x,y+b-r);p.lineTo(x,y+r);p.quadraticCurveTo(x,y,x+r,y)};
  rr(s,-z0,y0,L,w,7);const hole=(x,y,a,b,r)=>{const h=new T.Path;rr(h,x,y,a,b,r);s.holes.push(h)};hole(-z0+5.6,y0+6,23.5,32,4);hole(-z0+L-20.4,y0+6,14.4,32,4);
  /* two rows of vent slots, 7 mm apart, and two countersunk screws */
  for(let i=0;i<41;i++){const x=-z0+L-(41.3+i*7);if([5,38].includes(i)||x<-z0+48)continue;for(const y of [y0+6.6,y0+23.6])hole(x-2,y,4,14,1.95)}
  const e=k.ext(s,6,N.paint(R0),.4);e.rotation.y=Math.PI/2;e.position.x=m>0?211.95:-217.95;g.add(e);
  for(const z of [zf-34.5,zf-266]){const c=N.screw(4.1,'#3a3b3b');c.rotation.y=m*Math.PI/2;c.position.set(m*217.4,0,z);g.add(c)}
  const ear=new T.Shape;rr(ear,0,y0,23.6,44,4);for(const y of [15.9-6.8/2,-15.9-6.8/2]){const h=new T.Path;rr(h,9.7,y,10.6,6.8,3.3);ear.holes.push(h)}
  const q=k.ext(ear,3,N.paint(R0),.3);q.position.set(m*217.9,0,zf-1.9);if(m<0){q.rotation.y=Math.PI;q.position.z=zf+1.1}g.add(q);
  const br=k.ext(k.shape([[0,0],[5.5,0],[0,14]]),30,N.paint(R0),.3);br.rotation.x=-Math.PI/2;br.position.set(m*217.9,-15,zf-1.6);if(m<0)br.scale.x=-1;g.add(br)}
 k.part('ears',g.children.at(-1),{zoom:7,n:[0,0,1]});
 /* back */
 const y=h=>h-22.1,R=F.R((a,b)=>[(a-1053)/3.425,(386-b)/3.425-22.1]),bx=(a,b)=>R.box(a,254,b,374);
 for(const [a,b] of [[366,549],[553,653],[658,797],[802,856],[860,1093],[1098,1152],[1156,1389]])bx(a,b);R.box(1458,292,1589,374);R.box(1626,292,1758,374);R.label(1591,256,1758,289,['EW-DX EM 4','4 Ch Diversity Receiver'],1.4);
 {const q=new T.Group,st=N.met('#8f9394',.5,.45);q.add(k.ext(k.shape([[-24.5,-4],[-24.5,4],[-17,9],[-14,11.4],[14,11.4],[17,9],[24.5,4],[24.5,-4],[17,-9],[14,-11.4],[-14,-11.4],[-17,-9]]),1.4,st,.3));k.put(q,k.ext(k.shape([[-13.6,-6],[-13.6,9.6],[13.6,9.6],[13.6,-6],[9.6,-9.6],[-9.6,-9.6]]),2.6,'#1b1b1b',.3),0,0,1);k.put(q,k.mesh(new T.ShapeGeometry(k.shape([[-11.6,-5.4],[-11.6,7.6],[11.6,7.6],[11.6,-5.4],[8.6,-7.8],[-8.6,-7.8]])),'#070707'),0,0,3.95);for(const [x,yy] of [[-7,2],[7,2],[0,-2]])k.put(q,k.box(2,4.6,1,N.met('#c8cccd',.8,.3)),x,yy,4);for(const x of [-20,20])k.put(q,N.screw(2.7),x,0,1.4);R.part('mains',q,-173.85,y(22.5))}
 R.t('~100-240V 50/60Hz',458,361,1.7);R.t('30W',458,370,1.7);
 {const tri=(x)=>{const [a,b]=[(x-1053)/3.425,(386-278)/3.425-22.1],q=k.group(F.r,a,b,.4),m=k.ext(k.shape([[-3.6,-2.6],[3.6,-2.6],[0,3.6]],[[[-2.6,-2],[2.6,-2],[0,2.5]]]),.05,'#e9eceb',0);q.add(m);N.t(q,'!',0,-.6,.1,3)};tri(585);tri(623)}
 R.t('CAUTION / AVIS',603,297,1.9);['Risk of electric shock,','do not open','Risque de choc électrique,','ne pas ouvrir'].forEach((l,i)=>R.t(l,603,319+[0,8,20,28][i],1.5));
 R.t('IV',691,261);R.t('III',764,261);R.t('I',691,360);R.t('II',764,360);R.t('Ethernet / Dante',728,370);
 for(const [id,x,h] of [['lan4',-105.5,28.6],['lan3',-84.5,28.6],['lan1',-105.5,15.9],['lan2',-84.5,15.9]])R.part(id,N.rj45(17,12.6),x,y(h),{zoom:5});
 for(const [a,n1,n2,x] of [[829,3,4,-65.5],[1125,1,2,21]]){R.part('unbal'+n1,N.jack(5,{h:1.6}),x,y(32.85));R.part('unbal'+n2,N.jack(5,{h:1.6}),x,y(16.35));R.t(''+n1,a-18,290,3);R.t(''+n2,a-18,348,3);R.t('AF out',a,304);R.t('Unbalanced',a,360,1.6);R.t('+12dBu max',a,370,1.6)}
 R.screw([[872,274],[954,274],[940,343],[1023,343],[1168,274],[1251,274],[1236,343],[1319,343],[1067,297]]);
 for(const [n,x] of [[4,-43],[3,-18.5],[2,43.5],[1,68]])R.part('bal'+n,N.xlrM({r:11.3}),x,y(22.5));
 for(const [a,n1,n2] of [[948,4,3],[1244,2,1]]){R.t('AF out',a,261);R.t('Balanced',a,360,1.6);R.t('+18dBu max',a,370,1.6)}R.t('4',906,366,3.2);R.t('3',990,366,3.2);R.t('2',1202,366,3.2);R.t('1',1286,366,3.2);
 for(const [a,b,l,m] of [[1053,1080,4,3],[1349,1377,2,1]]){for(const [x,n] of [[a,l],[b,m]]){const q=new T.Group;q.add(k.rbox(3,7.4,.7,1.4,'#0a0a0a',.1));k.put(q,k.cyl(1.25,2.6,N.met('#aeb2b4')),0,-1.6,.6);R.part('gnd'+n,q,(x-1053)/3.425,y((386-330)/3.425),{zoom:4});R.t('lift',x,313,1.5);R.t(''+n,x,352,1.7)}R.t('Ground',(a+b)/2,361,1.7)}
 for(const [id,x] of [['rfBin',127.5],['rfBout',147.5],['rfAout',176.5],['rfAin',196.5]])R.part(id,N.bnc({hex:7.6}),x,y(16.4));
 R.t('RF in',1489,299);R.t('RF out',1558,299);R.t('RF out',1657,299);R.t('RF in',1726,299);R.t('B',1524,306,3.4);R.t('A',1692,306,3.4);R.t('12V out',1477,361,1.5);R.t('max 320mA',1482,370,1.5);R.t('12V out',1740,361,1.5);R.t('max 320mA',1735,370,1.5)
 for(const [x,n] of [[1524,0],[1692,1]]){const [a,b]=[(x-1053)/3.425,(386-353)/3.425-22.1];k.put(F.r,k.cyl(2.4,.1,'#dfe2e1'),a,b,.38)}
}
