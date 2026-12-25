/* Platinum IP3 frame PX-FR-28 in mm. Front after figure 3, back after figure 4, connectors after figures 10, 15, 42 to 51, 108 to 113, 126 to 133. */
function IP3Model(k){
 const s=.0135,P=AJAParts(k,s),{u,put,rb,cy,bx,rg,fr,flat,NI,NI2,HOLE,BLK,GOLD}=P,T=k.T,W=444.5,H=1244.5,D=469.9,root=k.group(null,0,0,0);
 const SL=P.paint('#3d4448',.75),SLD=P.paint('#272c30',.8),CASE=P.paint('#4a5054',.7),MET=P.paint('#54585b',.6),MET2=P.paint('#65696c',.6),PCB=P.matt('#0a4023'),DARK=P.dk('#060708',1),EJ=P.dk('#101113',.6),ON=P.ink('#5dff3a'),AMB=P.ink('#ffc21c'),OFF=P.ink('#33383a'),WH=P.ink('#eef0ef');
 const f=k.face(root,'left',0,0,u(D/2)),r=k.face(root,'right',0,0,-u(D/2)),F=(x,y)=>[(x-515)/1.131,(697-y)/1.0977],R=(x,y)=>[(x-396)/.994,(667.5-y)/.968];
 const inst=(proto,pts)=>{proto.updateMatrixWorld(true);const g=new T.Group,m=new T.Matrix4,q=[];proto.traverse(o=>o.isMesh&&q.push(o));for(const o of q){const I=new T.InstancedMesh(o.geometry,o.material,pts.length);pts.forEach((p,i)=>{m.makeTranslation(u(p[0]),u(p[1]),u(p[2]||0)).multiply(o.matrixWorld);I.setMatrixAt(i,m)});I.castShadow=I.receiveShadow=!o.userData.ink;I.userData.ink=o.userData.ink;I.frustumCulled=false;g.add(I)}return g};
 const tex=(w,h,px,draw)=>{const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);const x=c.getContext('2d');x.scale(px,px);draw(x);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t},print=(w,h,px,draw)=>flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:tex(w,h,px,draw),transparent:true,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}))),FN='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
 const G=()=>new T.Group,led=(w=2.2,h=3.4,m=ON)=>flat(bx(w,h,.6,m)),part=(id,g,o,x,y,z,opt)=>k.part(id,put(g,o,x,y,z)&&o,opt),scr=(R=3,h=1.4)=>P.screw(R,h,'#b4b8b9');
 /* case: a box that is open at the front, with rack ears */
 {const c=rb(W,H,D-95,2,CASE,.6);c.receiveShadow=false;put(root,c,0,0,-D/2);const B=bx(W-4,H-4,1,DARK);B.receiveShadow=false;put(f,B,0,0,-95);
  for(const q of[-1,1]){put(f,bx(2,H,95,CASE),q*(W/2-1),0,-47.5);put(f,bx(W,2,95,CASE),0,q*(H/2-1),-47.5);const e=rb(20,H,2.5,1,q<0?SLD:MET2,.2);put(f,e,q*(W/2+9),0,-2.5);for(let i=0;i<14;i++){const h=flat(cy(3.3,.1,HOLE,{seg:18}));put(f,h,q*(W/2+11),(i-6.5)*88.9,.02)}}
  k.part('frame',c,{zoom:60})}
 /* shelves between the sections */
 for(const y of[549,275,13.5,-41,-301,-560]){put(f,bx(W-6,2.4,86,SL),0,y,-50)}
 /* quarters: 16 slots each */
 const Q=[[533,276],[271,14],[-43,-300],[-303,-559]],LX=[-219,-92],RX=[101,218];
 Q.forEach(([t,b],qi)=>{const p=(t-b)/16,ys=[...Array(16)].map((_,i)=>t-p*(i+.5));
  for(const side of[0,1]){const id=side?'inm':'outm',[x0,x1]=side?RX:LX,w=x1-x0,o=G(),card=G();
   put(card,bx(w,1.6,62,PCB),0,0,-32);const cx=(x0+x1)/2,cyq=(t+b)/2,out=(side?x1-20:x0+20)-cx;put(card,rb(40,11.5,16,1.6,EJ,.3),out,0,-8);put(card,flat(bx(34,.8,.3,P.ink('#2a2d30'))),out,-2.6,8.2);
   put(card,flat(bx(side?68:76,.9,.3,P.ink('#a9d84a'))),(side?x0+38:x1-40)-cx,0,-.6);
   o.add(inst(card,ys.map(y=>[0,y-cyq])));part(id,f,o,cx,cyq,-18,{zoom:6});
   const L=G();put(L,led(1.5,1.6),0,1.7,0);const l=inst(L,ys.flatMap(y=>[0,1,2,3].map(i=>[(side?-1:1)*i*3.4,y-cyq])));part(side?'inled':'outled',f,l,side?x1-46:x0+46,cyq,-18,{zoom:3});
   /* card retainer with the slot numbers */
   const rx=side?F(601,0)[0]:F(447.5,0)[0],rw=side?47:57.5,rg2=G(),y=(t+b)/2,h=t-b-3,hole=side?[-14,16]:[-21.5,8.5],nx=side?-21:21.5;
   rg2.add(rb(rw,h,1.6,1.5,MET2,.2));const hb=G();for(const x of hole)put(hb,flat(P.rb(7.5,9.6,.1,1.4,HOLE)),x,0,1.62);rg2.add(inst(hb,ys.map(v=>[0,v-y])));
   put(rg2,print(side?5:9,h,6,x=>{x.fillStyle='#34393d';x.fillRect(0,0,20,h);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`600 ${side?4.3:5.5}px ${FN}`;ys.forEach((v,i)=>x.fillText(qi*16+i+1,side?2.5:4.5,h/2-(v-y)))}),nx,0,1.7);
   for(const e of[1,-1]){const c=G();c.add(rb(12,15,7,1.5,EJ,.4));put(c,bx(8,2,3,EJ),0,-e*5,7);put(rg2,c,0,e*(h/2-9),1.6)}
   part('retain',f,rg2,rx,y,-17,{zoom:7})}});
 /* light metal guides either side of the middle */
 for(const [t,b]of Q)for(const x of[F(483,0)[0],F(568,0)[0]])put(f,bx(6,t-b,60,MET),x,(t+b)/2,-48);
 /* power supply, after figure 110 */
 const ps=(x,y)=>{const g=G(),a=(X,Y)=>[(X-1665)/5.77,(259-Y)/5.77],B=P.paint('#1a1b1d',.6);const fc=rb(107,61,14,2,B,.4);g.add(fc);const T1=(t,X,Y,h,ro=0)=>{const q=P.text(t,h,{color:'#fff'}),[c,d]=a(X,Y);q.rotation.z=ro;put(g,q,c,d,14.1)};T1('R1500-PS',1916,88,2.4);T1('ON',1399,226,2.2);T1('LOCK',1436,257,2.3);T1('5V',1413,357,2.3,-.7);T1('24V',1447,356,2.3,-.7);T1('AC',1481,356,2.3,-.7);T1('FAN',1512,352,2.3,-.7);
  put(g,flat(bx(4,.5,.1,WH)),...a(1396,257),14.05);{const h=flat(P.pl([[-1.6,0],[.9,-1.3],[.9,1.3]],.05,WH));put(g,h,...a(1382,257),14.05)}
  {const[c,d]=a(1458,228);put(g,flat(rg(1.5,1.15,.05,WH)),c,d,14.05);put(g,flat(bx(.4,1.6,.06,WH)),c,d+1,14.08)}
  const sw=G();sw.add(fr(17,16,2.4,1.6,1,EJ));put(sw,rb(12,11.6,3.4,1,P.dk('#2a2c2e',.4),.5),0,0,.2);part('psw',g,sw,...a(1425,142),14,{zoom:3,press:u(1)});
  const lk=G();lk.add(flat(rb(13.5,8,.1,3.9,P.ink('#87898a'))));put(lk,cy(3.9,3,NI),2.3,0,.1);put(lk,flat(bx(5,.8,.1,HOLE)),2.3,0,3.12);put(lk,flat(bx(.8,5,.1,HOLE)),2.3,0,3.12);part('plock',g,lk,...a(1417,298),14,{zoom:3});
  const L=G();[1412,1446,1480,1513].forEach(X=>{const o=flat(cy(1.5,1,ON,{seg:16}));const[c,d]=a(X,381);put(L,o,c,d,0)});part('pled',g,L,0,0,14,{zoom:3});
  /* fan with wire guard */
  const[c,d]=a(1728,257);put(g,flat(cy(27.5,.05,HOLE)),c,d,14.02);for(let i=0;i<7;i++){const b=flat(P.pl([[4,-3],[26,-8],[27,3],[5,3]],.05,P.ink('#1b1d1f')));b.rotation.z=i*.8976;put(g,b,c,d,14.05)}put(g,cy(6,2,B),c,d,14);
  const wire=(R)=>{const m=k.mesh(new T.TorusGeometry(u(R),u(.7),6,36),NI);return m};for(const R of[7,12,17,22,27])put(g,wire(R),c,d,18);for(const e of[.85,-.85]){const b=bx(66,1.3,1.3,NI);b.rotation.z=e;put(g,b,c,d,18)}for(const[X,Y]of[[1580,120],[1870,120],[1583,408],[1870,408]])put(g,scr(3.6,4.4),...a(X,Y),14);
  /* handle */
  const H1=[1493,215],H2=[1940,215],V=(X,Y,z)=>{const[c,d]=a(X,Y);return new T.Vector3(u(c),u(d),u(z))};const h=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(1493,200,14),V(1493,200,26),V(1500,260,30),V(1520,318,30),V(1580,324,30),V(1720,324,30),V(1860,324,30),V(1920,318,30),V(1938,260,30),V(1940,200,26),V(1940,200,14)]),60,u(2.1),10),EJ);g.add(h);
  part('psu',f,g,x,y,-62,{zoom:4.5})};
 for(const y of[584,-591])for(let i=0;i<4;i++)ps((i-1.5)*109.5,y);
 for(const y of[584,-591])for(let i=-1;i<2;i++)put(f,bx(1.6,60,50,SL),i*109.5,y,-55);
 /* middle bay, left: two sync modules and two resource modules */
 const card=(id,x,y,w,o={})=>{const g=G();put(g,bx(w,1.6,50,PCB),0,0,-28);return part(id,f,g,x,y,-18,{zoom:4,...o}),g};
 for(const x of[-171,-75]){const g=card('sync',x,1.5,90);put(g,rb(26,8,12,1.5,EJ,.3),-31,0,-8)}
 for(const y of[-13,-28]){const X=-130,g=card('res',X,y,181),e=m=>-90.5+m;put(g,rb(44,10,14,2,EJ,.4),e(24),1,-10);const j=P.rj45(15.5,12.6);put(j,bx(15.5,12.6,14,NI2),0,0,-7.1);part('reseth',f,j,X+e(59),y+6.6,-17,{zoom:2.4});put(g,rb(9,5,8,.8,k.mat('#e4e0cc'),.3),e(76),3.4,-14);
  const L=G();[0,1,2,3,4,5].forEach(i=>{const o=G();o.add(bx(4.6,5.6,6,EJ));const q=flat(cy(1.6,3,i==3||i==4?OFF:y>-20||i<3?ON:OFF,{seg:16}));put(o,q,0,0,3);put(L,o,i*6.4,0,0)});part('resled',f,L,X+e(87),y+3.6,-20,{zoom:2.4});
  const s9=k.dsub(u(28),u(9),9);put(g,s9,e(139),5.4,-6);part('resfs',f,(()=>{const o=G();o.add(rb(4,3.6,3,.4,MET2,.2));put(o,cy(1,1,k.mat('#ddd')),0,0,3);put(o,rb(7,3.6,3,.4,EJ,.2),8,0,0);return o})(),X+e(161),y+2.6,-26,{zoom:2.2})}
 /* middle bay, right: two audio crosspoints */
 for(const y of[-3,-23]){const g=card('atdm',113,y,204);for(const e of[-1,1]){put(g,rb(40,9,14,2,EJ,.4),e*82,1,-10)}const L=G();for(let i=0;i<7;i++)put(L,flat(bx(1.6,1.2,1,i==5?AMB:ON)),i*4.6,0,0);part('atled',f,L,70,y+1.8,-20,{zoom:2.6});const us=G();us.add(P.holed(P.rr(9,4.4,.6),[P.rr(7.6,3,.4)],4,NI,.1));us.add(bx(7.6,3,.2,HOLE));part('atusb',f,us,121,y+3.2,-20,{zoom:2.2})}
 /* behind the fan modules: data switch and video crosspoint */
 for(const [t,b]of[[Q[0][0],Q[1][1]],[Q[2][0],Q[3][1]]]){const y=(t+b)/2,h=t-b-6,g=G();g.add(rb(15,h,14,.8,MET2,.3));put(g,bx(1.8,h-10,40,PCB),-9,0,-14);
  for(const e of[1,-1]){const c=G();c.add(rb(9,96,7,1.2,MET,.4));put(c,cy(4.4,9,NI),0,-e*41,7);put(c,bx(9,8,16,MET),0,e*46,1);part('xext',f,c,29,y+e*h*.275,-24,{zoom:4})}
  for(const e of[-.47,-.12,.12,.47])put(g,scr(2.6,1.2),0,e*h,14);part('xpt',f,g,29,y,-38,{zoom:12});
  const d=G();d.add(bx(2,h,46,PCB));part('dsw',f,d,-6,y,-52,{zoom:12})}
 /* front fan modules, closed and swung open */
 const fanMod=(top)=>{const g=G(),y0=top?[88,713]:[715,1337],yc=(y0[0]+y0[1])/2,h=(y0[1]-y0[0])/1.0977,a=(x,y)=>[(x-490)/1.131,(yc-y)/1.0977],body=rb(63.7,h,2,1,SL,.3);put(g,body,31.85,0,0);for(const q of[1.2,62.5])put(g,bx(2,h,26,SLD),q,0,-13);
  const fan=G();fan.add(flat(cy(19.4,.1,HOLE,{seg:32})));for(let i=0;i<5;i++){const b=flat(P.pl([[4,-3],[17,-6],[18,3],[5,4]],.05,P.ink('#26292c')));b.rotation.z=i*1.2566;put(fan,b,0,0,.12)}put(fan,cy(6,1.4,EJ),0,0,.1);put(fan,flat(cy(4.4,.05,P.ink('#c9ccd0'))),0,0,1.55);for(const R of[7,12,17])put(fan,k.mesh(new T.TorusGeometry(u(R),u(.65),6,30),NI),0,0,3.4);for(const e of[.785,-.785]){const b=bx(50,1.3,1.2,NI);b.rotation.z=e;put(fan,b,0,0,3.4)}for(const i of[-1,1])for(const j of[-1,1])put(fan,scr(3,3.6),i*17.4,j*17.4,0);
  const Y=top?[145,232,320,444,530,615]:[813,897,983,1108,1195,1281],pf=Y.map(y=>a(537,y)),fs=inst(fan,pf);part('ffan',g,fs,0,0,2,{zoom:3.6});
  const cn=G();cn.add(rb(6.5,11,4,.6,k.mat('#e9e6da',{roughness:.6,metalness:0}),.3));const wr=(c,o)=>put(cn,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[3,o,2],[7,o+1.5,4],[11,o*.4-2,2.4],[14,o*.3-4,.6]].map(p=>new T.Vector3(...p.map(u)))),14,u(.55),6),k.mat(c)),0,0,0);wr('#b02320',2);wr('#d7b620',0);wr('#141414',-2);const cy2=inst(cn,Y.map(y=>a(505,y)));put(g,cy2,0,0,2);
  const l=G();l.add(led(3.4,4.2));part('ffled',g,inst(l,Y.map(y=>a(502,y+19))),0,0,2,{zoom:3});
  const S=G(),st=top?[[687,OFF],[696,ON],[705,ON]]:[[723,ON],[732,ON],[741,AMB]];st.forEach(([y,m])=>put(S,led(4,4,top&&m==OFF?AMB:!top&&m==AMB?OFF:m),...a(502,y),0));part('fmled',g,S,0,0,2,{zoom:2.6});
  part('frst',g,flat(cy(1.1,.1,HOLE,{seg:16})),...a(502,top?675:753),2.05,{zoom:2.2});
  for(const y of top?[92,675]:[750,1332]){const t=G();t.add(cy(4.6,8,NI));put(t,cy(3.4,1,NI2),0,0,8);part('fscr',g,t,...a(547,y),2,{zoom:4})}
  k.part('fmod',body,{zoom:16});return[g,[-22,F(0,yc)[1]]]};
 for(const t of[1,0]){const[g,[x,y]]=fanMod(t);put(f,g,x,y,-4);k.extra('open',g,true);const[o,[x2,y2]]=fanMod(t);put(f,o,x2,y2,0);o.rotation.y=-1.95;k.extra('open',o)}
 /* door, after figure 2 */
 {const d=G(),TT=tex(20,17.32,12,x=>{x.fillStyle='#474c4e';x.fillRect(0,0,20,18);x.globalCompositeOperation='destination-out';const hx=(a,b)=>{x.beginPath();for(let i=0;i<6;i++){const t=i*Math.PI/3+Math.PI/6;x.lineTo(a+4.7*Math.cos(t),b+4.7*Math.sin(t))}x.fill()};for(const a of[0,10,20]){hx(a,0);hx(a,17.32)}for(const a of[5,15])hx(a,8.66)}),
  mesh2=(w,h,x,y,z,c)=>{const t=TT.clone();t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/20,h/17.32);const m=new T.MeshStandardMaterial({map:t,alphaTest:.5,color:c||'#ffffff',roughness:.6,metalness:.2});m.color.convertSRGBToLinear();const q=new T.Mesh(new T.PlaneGeometry(u(w),u(h)),m);put(d,q,x,y,z)},FM=P.paint('#565b5e',.65),BL=P.paint('#1a2c4c',.7);
  const w=W+4,h=H-6,rows=[[618,556],[545,302],[290,42],[30,-32],[-44,-292],[-304,-548],[-560,-618]];for(const q of[-1,1]){put(d,bx(6,h,14,FM),q*(w/2-3),0,0)}for(const y of[619,-619])put(d,bx(w,4,14,FM),0,y,0);
  rows.forEach(([t,b],i)=>{const y=(t+b)/2,H1=t-b;if(i==0||i==6)mesh2(w-14,H1,0,y,6);else{mesh2(94,H1,-w/2+52,y,6);if(i!=3)mesh2(74,H1,w/2-42,y,6)}if(i<6)put(d,bx(w-8,12,2,FM),0,(b+rows[i+1][0])/2,5)});
  const bl=(x0,x1,z)=>{const m=rb(x1-x0,1130,3,1,BL,.4);put(d,m,(x0+x1)/2,0,z)};bl(-121,-36,16);bl(-32,-2,19);bl(44,56,19);bl(59,139,16);for(const y of[1,-1])put(d,rb(46,y>0?50:46,3,.6,BL,.3),21,y*(565-(y>0?25:23)),19);mesh2(46,1035,21,-2,19.5,'#8a93a3');put(d,bx(262,1128,8,FM),9,0,0).visible=false;
  const lat=G();lat.add(rb(62,62,14,2,EJ,.5));put(lat,rb(34,40,5,2,P.dk('#1d1f21',.4),.6),6,0,14);part('latch',d,lat,w/2-42,0,3,{zoom:5});
  const hg=G();hg.add(rb(16,26,16,1.5,EJ,.4));const pin=cy(2.6,14,NI);pin.rotation.x=Math.PI/2;put(hg,pin,0,-13,8);part('hinge',d,inst(hg,[585,300,16,-292,-585].map(y=>[-w/2-3,y])),0,0,0,{zoom:7});
  k.part('door',d.children[0],{zoom:40});put(f,d,0,0,16);k.extra('door',d)}
 /* ---- back ---- */
 {const pl=rb(W-2,H-4,1.2,1,MET,.2);pl.receiveShadow=false;put(r,pl,0,0,-.6)}
 const LX2=-156,RX2=158,MW=127;
 /* seven fans */
 for(let i=0;i<7;i++){const g=G(),y=R(0,25+185.3*(i+.5))[1],h=189;const c=rb(183,h,127,2,SL,.6);g.add(c);const z=127;put(g,flat(cy(86,.1,HOLE,{seg:64})),0,0,z);for(let j=0;j<7;j++){const b=flat(P.pl([[28,-10],[78,-34],[84,-6],[32,14]],.05,P.ink('#23262a')));b.rotation.z=j*.8976;put(g,b,0,0,z+.2)}put(g,cy(33,1.2,EJ,{seg:48}),0,0,z);put(g,flat(cy(24,.1,P.ink('#9da2a6'))),0,0,z+1.3);
  const gd=G();for(const R0 of[30,40,50,60,70,79,87])put(gd,k.mesh(new T.TorusGeometry(u(R0),u(1.25),6,56),NI),0,0,z+9);for(const e of[Math.PI/2,.28,-.28+Math.PI]){}for(const e of[0,1.05,2.09]){const b=bx(1.8,178,2,NI);b.rotation.z=e;put(gd,b,0,0,z+7.5)}g.add(gd);
  const q=G();for(const a of[-1,1])for(const b of[-1,1])put(q,scr(4.2,2.2),a*83,b*(h/2-8),z);part('rfscr',g,q,0,0,0,{zoom:9});part('rfled',g,flat(cy(2.4,.8,ON)),62,-h/2+9,z,{zoom:4});part('rfan',r,g,F(515,0)[0]+2.5,y,0,{zoom:12})}
 /* mains panels */
 const combo=()=>{const g=G(),sh=[[-29,4.6],[-27,-4.6],[27,-4.6],[29,4.6]].reverse();g.add(rb(68,12,1,2,NI,.2));put(g,P.pl(sh,5,NI,.4),0,0,1);put(g,P.pl(sh.map(p=>p.map(v=>v*.93)),.3,P.dk('#0c5a48',.7)),0,0,5.9);[-22,-15.5,8,15,22].forEach(x=>{put(g,cy(2.4,.3,GOLD,{seg:20}),x,0,6.2);put(g,flat(cy(1.2,.05,HOLE)),x,0,6.55)});for(let i=0;i<6;i++)for(const q of[-1.6,1.6])put(g,flat(cy(.6,.1,GOLD,{seg:10})),-9+i*2.3,q,6.2);for(const q of[-1,1])put(g,cy(2.2,6,NI,{seg:6}),q*32,0,1);return g};
 for(const top of[1,0])for(const side of[-1,1]){const g=G();g.add(rb(MW,60,1.6,1,SL,.2));for(const q of[-1,1]){const c=G();c.add(rb(20,37,8,1.6,EJ,.5));put(c,flat(rb(14,29,.1,2,HOLE)),0,0,8.02);for(const[x,y]of[[-3.4,0],[2.6,6.5],[2.6,-6.5]])put(c,bx(1.8,5,1.2,NI),x,y,8);part('ac',g,c,q*51,-3,1.6,{zoom:4});put(g,flat(rb(19,3,.1,.5,WH)),q*51,20.5,1.65);put(g,scr(2.6,1.2),q*48,26,1.6)}
  put(g,P.text('100-240 VAC, 18-8A (x4)\n47-63Hz or 50/60Hz',2.1,{color:'#fff'}),-4,25,1.7);const cs=[11,-12];cs.forEach((y,i)=>{const c=combo();if(i)c.rotation.z=Math.PI;part('dc',g,c,0,y,1.6,{zoom:4});if(top)put(g,P.text((side<0?'CD':'AB')[i],2.8,{color:'#fff'}),38,y+5,1.7)});
  put(g,P.text('CAUTION: THIS EQUIPMENT HAS MORE THAN ONE POWER\nSUPPLY CORD. TO AVOID ELECTRICAL SHOCK, DISCONNECT\nALL POWER SUPPLY CORDS BEFORE SERVICING.',1.35,{color:'#fff'}),0,0,1.7);put(r,g,side<0?LX2:RX2,top?584:-586,0)}
 /* back modules: connector places after the drawings */
 const HB=()=>{const g=G();g.add(cy(4.2,1.4,NI2,{seg:20}));put(g,rg(3.3,2.35,7.5,NI),0,0,1.4);put(g,cy(2.4,2.4,BLK,{seg:16}),0,0,1);put(g,cy(.5,4.4,GOLD,{seg:8}),0,0,1);for(const q of[-1,1])put(g,bx(1.1,1.4,1.4,NI),q*3.7,0,5.4);return g},
 SF=()=>{const g=G();g.add(P.holed(P.rr(14.4,10,.5),[P.rr(13.2,8.8,.3)],2,NI,.1));put(g,rb(13,8.6,3,.4,EJ,.2),0,0,0);for(const q of[-1,1]){put(g,cy(2.4,1.2,k.mat('#e8e6df',{metalness:0,roughness:.6}),{seg:20}),q*3.1,-.4,3);put(g,cy(.7,.3,GOLD,{seg:10}),q*3.1,-.4,4.2)}put(g,bx(11,.7,2.4,k.mat('#b98a1d')),0,4.4,2.4);return g},
 DS=()=>{const g=G();g.add(P.holed(P.rr(11.6,11.6,.5),[P.rr(9.2,8.4,.3,0,-.6)],4.4,NI,.2));put(g,bx(9.2,8.4,.3,HOLE),0,-.6,.1);for(let i=0;i<4;i++)put(g,bx(.6,7,1.6,NI2),-3+i*2,-.8,.4);put(g,cy(1.1,.2,HOLE,{seg:12}),4,4.4,4.42);return g};
 const N=(a,b,pre)=>Array.from({length:b-a+1},(_,i)=>`${pre} ${a+i}`),B={
  i9c:{w:[80,547],c:[102,152,203,254,306,359,413,467,521].map((x,i)=>['b',x,`IN ${i+1}`])},
  i9o:{w:[81,567],c:[177,253,327,405,480].map((x,i)=>['s',x,i<4?`IN ${2*i+1}   IN ${2*i+2}`:'          IN 9'])},
  i9cd:{w:[746,1213],c:[['b',772,'OUT 9'],['d',818,'OUT 1-8'],...[863,902,939,979,1019,1060,1101,1143,1184].map((x,i)=>['b',x,`IN ${i+1}`])]},
  i9od:{w:[1412,1917],c:[['b',1448,'OUT 9'],['d',1511,'OUT 1-8'],...[1592,1659,1725,1796,1864].map((x,i)=>['s',x,i<4?`IN ${2*i+1}/${2*i+2}`:'       IN 9'])]},
  o16c:{w:[59,417],c:[84,124,167,207,250,297,337,379].flatMap((x,i)=>[['b',x,`OUT ${2*i+1}`,1],['b',[97,137,179,220,264,310,352,398][i],`OUT ${2*i+2}`,-1]])},
  o16o:{w:[59,411],c:[83,127,171,214,258,301,344,392].map((x,i)=>['s',x,`OUT ${2*i+1}  OUT ${2*i+2}`])},
  o8od:{w:[559,896],c:[...[592,636,682,728].map((x,i)=>['s',x,`OUT ${2*i+1}/${2*i+2}`]),['d',835,'IN 1-8'],['d',872,'OUT 9-16']]},
  o8cd:{w:[1059,1396],c:[...[1075,1104,1129,1154,1181,1207,1233,1260].map((x,i)=>['b',x,`OUT ${i+1}`]),['d',1335,'IN 1-8'],['d',1371,'OUT 9-16']]}};
 const rows=[...Array(32)].map((_,i)=>i<16?549-16*(i+.5):289-16*(i-15.5)),proto={b:HB(),s:SF(),d:DS()};proto.b.scale.set(.86,.86,.9);proto.s.scale.set(.82,.82,1);proto.d.scale.set(.9,.9,1);
 for(const[id,m]of Object.entries(B)){const g=G(),mm=x=>((x-m.w[0])/(m.w[1]-m.w[0])-.5)*(MW-2),pn=G(),two=id=='o16c',cyy=c=>two?c[3]*3.7:1.6;put(pn,rb(MW,15.5,1.2,.6,MET2,.15),0,0,0);for(const q of[-1,1])put(pn,cy(1.7,1,NI2,{seg:14}),q*61.2,two?q*5:-5.2,1.2);
  const pr=print(MW,15.5,14,x=>{x.fillStyle='#14171a';x.textAlign='center';x.textBaseline='middle';x.font=`700 ${two?1.9:id=='o16o'?1.65:2.1}px ${FN}`;for(const c of m.c)x.fillText(c[2],mm(c[1])+MW/2,two?(c[3]>0?7.75:14.6):13.9)});put(pn,pr,0,0,1.25);const pan=inst(pn,rows.map(y=>[0,y-291]));g.add(pan);
  for(const t of'bsd'){const q=m.c.filter(c=>c[0]==t);if(!q.length)continue;const i=inst(proto[t],rows.flatMap(y=>q.map(c=>[mm(c[1]),y-291+cyy(c),1.2])));g.add(i)}
  put(r,g,id[0]=='i'?LX2:RX2,291,.6);k.part(id,g,{zoom:5,az:id[0]=='i'?-.22:.3});k.extra(id,g)}
 /* empty slots: filler plates of 16 slots */
 for(const x of[LX2,RX2])for(const y of[-161,-422]){const g=G();g.add(rb(MW,255,1.2,1,MET2,.2));for(const q of[-1,1])for(const e of[-1,-.33,.33,1])put(g,cy(1.9,1,NI2,{seg:14}),q*60.6,e*118,1.2);part('fill',r,g,x,y,.6,{zoom:16})}
 /* communications panel, after figure 10 */
 {const g=G(),q=(x,y)=>[(x-850)/13.3,(393-y)/13.3],t=(s,x,y,h,ro=0,o)=>{const m=P.text(s,h,{color:'#fff',...o});m.rotation.z=ro;put(g,m,...q(x,y),1.7)};g.add(rb(MW,58,1.6,.8,SL,.2));
  const B2=(id,x,y)=>{const b=P.bnc(14);b.scale.set(.88,.88,.9);part(id,g,b,...q(x,y),1.6,{zoom:2.6,az:.3})};[[['xy'],325,130,145,238],[['xy'],690,128,508,240],[['syn'],325,343,145,457],[['syn'],690,343,508,460],[['syn'],325,566,150,674],[['syn'],690,566,506,676]].forEach(([[id],a,b,c,d])=>{B2(id,a,b);B2(id,c,d)});
  t('XY 1',292,240,2.6,.6);t('XY 2',640,240,2.6,.6);t('SYNC3',293,464,2.6,.6);t('SYNC4',640,464,2.6,.6);t('SYNC1',290,664,2.6,.6);t('SYNC2',642,672,2.6,.6);t('B\nO\nT\nT\nO\nM',828,163,1.7);
  for(const[a,b]of[[248,177],[597,180],[250,398],[597,392],[248,602],[600,607]]){const l=flat(bx(4,.3,.05,WH));l.rotation.z=.5;put(g,l,...q(a,b),1.65)}
  put(g,rb(57,16.6,4,.6,NI,.2),...q(1240,128),1.6);[974,1163,1347,1524].forEach((x,i)=>{const j=P.rj45(13.6,13.4);j.children[0].visible=false;part('eth',g,j,...q(x,140),5.65,{zoom:2.4,az:.3});put(g,flat(rb(1.6,3,.1,.7,P.ink(i>1?'#2fbf4a':'#0a3a18'))),...q([912,1089,1291,1487][i],266),1.7);t(String(4-i),[908,1088,1290,1484][i],300,2.1)});t('RES2',1000,270,2.3);t('RES1',1554,275,2.3);for(const[a,b]of[[935,960],[1040,1070],[1105,1212],[1226,1270],[1310,1475],[1500,1516]])put(g,flat(bx((b-a)/13.3,.25,.05,WH)),...q((a+b)/2,265),1.65);
  for(const[id,n,x]of[['ltc','LTC',1190],['alp','ALARM',1390]]){const c=G();c.add(rb(10.4,6,5,.5,EJ,.2));for(let i=-1;i<2;i++)put(c,cy(1,3.4,NI,{seg:14}),i*3.2,.6,5);put(c,bx(11,2.8,7,EJ),0,-4.6,3.4);part(id,g,c,...q(x,322),1.6,{zoom:2.2,az:.3});t(n,x,424,2.3)}
  const s1=P.dsub(9,18.6,12.4);s1.rotation.z=Math.PI/2;part('ser',g,s1,...q(916,545),1.6,{zoom:2.6,az:.3});part('ser',g,P.dsub(9,18.6,12.4),...q(1378,563),1.6,{zoom:2.6,az:.3});t('SERIAL1',1080,722,2.6);t('SERIAL2',1360,688,2.6);put(g,scr(2.7,1.3),...q(170,107),1.6);put(g,scr(2.7,1.3),...q(345,678),1.6);for(const[x,y]of[[47,116],[52,672],[1642,122],[1570,430],[1638,660]])put(g,flat(cy(1.5,.05,HOLE)),...q(x,y),1.65);
  part('cbp',r,g,RX2,2,.4,{zoom:5.5,az:.3})}
 /* alarm module with the blank plate above it, after figure 15 */
 {const b=G();b.add(rb(MW,27,1.6,.6,SL,.2));for(const x of[-61,61])for(const y of[-4,4.4])put(b,scr(2,1),x,y,1.6);put(r,b,LX2,17,.4);const g=G(),q=(x,y)=>[(x-743)/11.3,(545-y)/11.3],t=(s,x,y,h,ro=0)=>{const m=P.text(s,h,{color:'#fff'});m.rotation.z=ro;put(g,m,...q(x,y),1.7)};g.add(rb(MW,27,1.6,.6,SL,.2));
  [[228,482],[350,482],[471,482],[598,482]].forEach(([x,y],i)=>{const d=proto.d.clone();d.scale.set(.82,.82,1);part('dens',g,d,...q(x,y),1.6,{zoom:2.4});t(['IN 1','OUT 1','IN 2','OUT 2'][i],x,543,1.6)});t('TOP XPT',235,563,1.6);t('BOT XPT',476,563,1.6);t('AUDIO\nEXP',706,478,1.7);
  ['1','2','3','4','1','2','3'].forEach((n,i)=>t(n,272+i*41,590,1.6));t('PS ALM',588,574,1.5,.35);t('FAN ALM',634,574,1.5,.35);t('CTRL',660,584,1.5,.35);t('+24V',698,584,1.5,.35);t('GPO',334,661,1.7);t('GPI',479,661,1.7);
  const L=G();for(let i=0;i<11;i++)put(L,flat(rb(1.4,3.4,.3,.65,i>8?ON:P.ink('#0c2a14'))),...q(274+i*41.5,622),0);part('alled',g,L,0,0,1.6,{zoom:2.6});
  for(const[n,x,y,a,b2]of[['FAIL SAFE A',828,427,833,454],['FAIL SAFE D',700,663,626,653]]){t(n,x,y,1.7);part('alfs',g,flat(cy(.9,.1,HOLE,{seg:14})),...q(a,b2),1.65,{zoom:2.2})}
  t('GPIO',1066,427,1.8);const m=G(),sh=[[-9,2.5],[-7.6,-2.5],[7.6,-2.5],[9,2.5]].reverse();m.add(P.pl(sh,3.4,NI,.3));put(m,P.pl(sh.map(p=>p.map(v=>v*.88)),.2,EJ),0,0,3.35);for(let i=0;i<25;i++)put(m,flat(cy(.26,.05,GOLD,{seg:8})),(i<13?(i-6)*1.05:(i-18.5)*1.05),i<13?.75:-.75,3.58);for(const x of[-11,11])put(m,cy(1.5,4,NI,{seg:6}),x,0,0);part('gpio',g,m,...q(1080,482),1.6,{zoom:2.2});
  for(const e of[-1,1]){const h=G();h.add(P.holed([[0,13.5],[0,-13.5],[15,-11],[15,11]],[[[3,9.5],[3,-9.5],[12,-7.5],[12,7.5]]],2,SL,.2));h.rotation.y=-Math.PI/2;put(g,h,e*63,0,1);for(const y of[-4,4.6])put(g,scr(2,1),e*59,y,1.6)}
  part('alarm',r,g,LX2,-13,.4,{zoom:5})}
 return k}
