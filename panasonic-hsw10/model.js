/* Panasonic AV-HSW10, 3D model.
   Scale: 1 unit = 22 mm. Built in millimetres inside one group that is scaled by 1/22.
   Shape and places are measured on the maker's drawing (AV-HSW10_cad.pdf): the view from above, the front, the rear and both sides.
   Colours come from the photos on the maker's product page. x to the right as you sit at the unit, y up, z towards you. */
window.HSW_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,GOLD,skin,rc,plate,rb,rect,holed,G,tx,screw,rj,bnc,hdmi,lz}=t,PI=Math.PI;
 const SHELL=mt('#0d0e10',{roughness:.42,metalness:.1,envMapIntensity:.55}),EDGE=mt('#050506',{roughness:.22,metalness:.1,envMapIntensity:.7}),BOX=rough('#15171a','box',{roughness:.75,metalness:.1,envMapIntensity:.45}),KN=mt('#050506',{roughness:.8,metalness:0,envMapIntensity:.2}),RIM=mt('#020203',{roughness:.8,metalness:0,envMapIntensity:.15}),BLK=mt('#050506',{roughness:.88,metalness:0,envMapIntensity:.15}),WHT=mt('#e9eceb',{roughness:.6}),HOLE=mt('#000000',{roughness:1,envMapIntensity:0}),W='#e9eceb';
 const M=new T.Group;M.scale.setScalar(1/22);M.position.set(0,-1.5,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),Z0=88;
 const A=10*PI/180,C=Math.cos(A),S=Math.sin(A);
 /* sloping panel: x right, y away from you, z out of the panel; s = distance down the slope from the rear edge */
 const P=new T.Group;P.position.set(0,67.3,2.07-Z0);P.rotation.x=-(PI/2-A);M.add(P);
 /* the panel is almost flat: aim the camera from the operator's side, so that the print is the right way up */
 const part=(id,o,p={})=>k.part(id,o,{n:[0,-.36,.93],...p});
 /* at(u,v,n): a point of my enlarged view from above (7.72 pixels per mm), for something that stands n mm above the panel */
 const F=7.72,at=(u,v,n=0)=>[(u-1000)/7.695,((v-31.4)/F-2.07-n*S)/C],pin=(o,u,v,n=0,z=0)=>{const [x,s]=at(u,v,n);return k.put(P,o,x,-s,z)};

 /* ================= panel shell ================= */
 const sh=(w,a,b,r)=>[[-w,-b,r],[w,-b,r],[w,-a,r],[-w,-a,r]],ring=(w,a,b,r,z)=>rc(sh(w,a,b,r),10).map(([x,y])=>[x,y,z]);
 P.add(skin([ring(127.2,0,176.8,11.5,-11.86),ring(126.3,.55,175.9,11.2,-1.9),ring(125.9,.8,175.6,11,-1.5)],SHELL,{ring:true,lim:.7}));
 P.add(skin([ring(125.9,.8,175.6,11,-1.5),ring(124.7,2.1,174.3,10,0)],EDGE,{ring:true,lim:.7}));
 k.put(P,plate(sh(124.7,2.1,174.3,10),.1,EDGE,0),0,0,-.1);k.put(P,plate(sh(127.1,.1,176.7,11.4),.2,SHELL,0),0,0,-11.86);
 {/* brushed metal front plate */
  const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');let q=7;const rn=()=>(q=q*16807%2147483647)/2147483647;g.fillStyle='#0a0b0c';g.fillRect(0,0,1024,512);
  for(let i=0;i<5200;i++){const l=40+rn()*320,v=rn();g.fillStyle=v>.5?`rgba(70,72,76,${.03+rn()*.1})`:`rgba(0,0,0,${.05+rn()*.15})`;const x=rn()*1024,y=rn()*512|0;g.fillRect(x,y,l,1);if(x+l>1024)g.fillRect(x-1024,y,l,1)}
  const m=new T.CanvasTexture(c);m.encoding=T.sRGBEncoding;m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(.0085,.0125);m.anisotropy=8;const pm=mt('#ffffff',{roughness:.75,metalness:0,envMapIntensity:.2});const pl=pm.clone();pl.map=m;
  k.put(P,plate(sh(123.4,3.25,173.05,8.6),.12,mt('#010101',{roughness:.9}),0),0,0,-.04);k.put(P,plate(sh(122.9,3.75,172.55,8.2),.08,pl,0),0,0,.04)}
 /* screw holes under the overhanging edge */
 for(const x of [-119.7,119.7])for(const s of [18,131.5])k.put(P,k.cyl(2.1,.1,DEEP),x,-s,-11.98);

 /* ================= box ================= */
 const top=D=>67.3-(D-2.07)*Math.tan(A)-10.9/C;
 {const b=k.ext(k.shape(rc([[12.07-Z0,0,.9],[158.1-Z0,0,.9],[162.6-Z0,28],[162.6-Z0,top(162.6)],[12.07-Z0,top(12.07)]])),231.5,BOX,.3);b.rotation.y=-PI/2;put(b,115.75);
  for(const x of [-82.4,82.4])for(const z of [32.1,134.1]){const f=rb(12,12,2.4,.4,mt('#0b0b0c',{roughness:.95}),.2);f.rotation.x=PI/2;put(f,x,0,z-Z0)}}

 /* ================= print on the panel ================= */
 const Z=.14,lab=(s,u,v,h=2.35,o={})=>pin(tx(s,h*1.33,{color:W,...o}),u,v-1.8,0,Z),hl=(u0,u1,v,th=.42)=>pin(rect((u1-u0)/F,th,.03,WHT),(u0+u1)/2,v,0,.12),
  bx=(u,v,w,h=26)=>{const a=w/F/2,b=h/F/2,q=e=>[[-a+e,-b+e,.6],[a-e,-b+e,.6],[a-e,b-e,.6],[-a+e,b-e,.6]];pin(holed(q(0),[q(.3)],.03,WHT),u,v,0,.12)};
 lab('COMPACT LIVE SWITCHER',643,161,2.5);lab('AV-HSW10',901,161,2.5);
 lab('POWER',238,268);lab('ALARM',238,336);lab('STREAM',388,336);
 [['USER 1',530,'4',588],['USER 2',695,'5',754],['USER 3',856,'6',915]].forEach(([a,u,b,w])=>{lab(a,u,336);lab(b,w,336);bx(w,335,27,27)});
 lab('SHOT MEM',1036,336);lab('SHIFT',1199,336);bx(1199,335,77);lab('EXIT',1623,335);lab('MENU',1785,335);hl(1472,1576,279);hl(1673,1737,279);
 lab('AMB:F',108,435,2.2);lab('GRN:S',111,460,2.2);hl(146,166,447);hl(287,328,447);
 [['KEY 1',226],['KEY 2',388],['AUX 1',550],['AUX 2',712],['MV',874],['PGM',1001]].forEach(([s,u])=>lab(s,u,526));lab('PVW',1064,526);bx(1064,525,62);
 lab('AUX BUS DELEGATION',470,553);hl(168,315,551);hl(624,771,551);lab('AUX SOURCE',954,553);hl(816,863,551);hl(1048,1095,551);
 lab('MIX',1254,418);lab('WIPE',1247,478);lab('FTB ON',1704,537);lab('AUX',103,636,2.5);lab('PGM',102,851,2.5);lab('PST',108,1102,2.5);lab('KEY 1 ON',1623,717);lab('KEY 2 ON',1785,717);
 [['1','7',200,238],['2','8',360,401],['3','9',522,563],['4','10',683,727],['5','11',846,890],['6','12',1008,1052]].forEach(([a,b,u,w])=>{lab(a,u,976);lab(b,w,976);bx(w,975,b.length>1?36:30,30)});
 for(const v of [676,920,1170]){lab('SHIFT',1199,v);bx(1199,v,77)}lab('A',1199,787);lab('B',1199,1038);lab('CUT',1704,953);lab('AUTO',1704,1204);lab('BKGD',1704,1246);
 {const q=e=>{const [l,a]=at(1603,749),[r,b]=at(1806,1244),[g0]=at(1660,0),[g1]=at(1750,0);return rc([[g1,-b+e],[r-e,-b+e,1.4-e/2],[r-e,-a-e,1.4-e/2],[l+e,-a-e,1.4-e/2],[l+e,-b+e,1.4-e/2],[g0,-b+e]])};P.add(k.put(new T.Group,k.ext(k.shape([...q(0),...q(.42).reverse()]),.03,WHT,0),0,0,.12))}

 /* ================= lamps ================= */
 const glow=(c,e,i=.35)=>mt(c,{roughness:.6,metalness:0,envMapIntensity:.25,...(e?{emissive:e,emissiveIntensity:i}:{})}),OFF=glow('#454c50');
 const lamp=(id,u,v,c)=>part(id,pin(G([k.ring(1.95,1.4,.35,RIM)],[k.cyl(1.4,.3,c||OFF),0,0,.05]),u,v,0,.12));
 const GR=glow('#2f8a08','#4cd000',.35),AM=glow('#c06a04','#ff8a00',.35);
 lamp('power',168,267,GR);lamp('alarm',168,335);lamp('mwled',1303,417);lamp('mwled',1303,477,AM);lamp('shiftled',1199,637);lamp('busled',1199,819,GR);lamp('shiftled',1199,880);lamp('busled',1199,1070);lamp('shiftled',1199,1131);

 /* ================= buttons ================= */
 const LIT={red:['#a51428','#d81030'],amber:['#c25a08','#ff7a00'],cyan:['#2f7480','#1c6c7a'],blue:['#0c46a4','#0a48c8'],violet:['#3a22a0','#3c1cc8'],green:['#0c8a34','#08b03a'],grey:['#4c5459',0],warm:['#5c4c46',0]},cap=c=>glow(LIT[c][0],LIT[c][1]||0,.16);
 const sq=(w,h,r)=>k.shape(rc([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]]));
 const fr=(w,h,iw,ih,d=.9)=>{const a=(x,y,r)=>[[-x/2,-y/2,r],[x/2,-y/2,r],[x/2,y/2,r],[-x/2,y/2,r]];return G([holed(a(w,h,1.6),[a(iw,ih,.9)],d,RIM)],[plate(a(iw,ih,.9),.1,DEEP,0)])};
 const kS=(id,u,c)=>{const g=G([fr(10.1,9.9,7.2,7.2)]);k.put(g,k.ext(sq(6.1,6.1,.6),1.8,cap(c),.35),0,0,.1);part(id,pin(g,u,279,.5,.12),{press:1})};
 const kM=(id,u,v,c)=>{const g=G([fr(16.3,16,13.7,13.5)]);k.put(g,k.ext(sq(12.6,12.5,.9),2.4,cap(c),.45),0,0,.1);part(id,pin(g,u,v,.5,.12),{press:1})};
 /* large button: flat cap with a shallow round dish */
 const kL=(id,u,v,c,f=1)=>{const g=f?G([fr(22.2,21.8,19.2,19.7)]):new T.Group,m=cap(c),s=sq(18,18.8,1.2),h=new T.Path;h.absarc(0,0,8,0,2*PI);s.holes.push(h);k.put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:true,bevelSize:.35,bevelThickness:.35,bevelOffset:-.35,curveSegments:40,bevelSegments:3}),m),0,0,0);k.put(g,lz([[8.38,2.05],[7.6,1.72],[6,1.4],[3,1.18],[.001,1.12]],m,.8),0,0,0);part(id,pin(g,u,v,.5,.12),{press:1})};
 const CX=[226,388,550,712,874,1036];
 kS('stream',388,'red');kS('user',550,'warm');kS('user',712,'amber');kS('user',874,'warm');kS('smem',1036,'warm');kS('shift',1199,'warm');kS('exit',1623,'grey');kS('menu',1785,'warm');
 ['amber','cyan','cyan','cyan','cyan','cyan'].forEach((c,i)=>kM(i<2?'keydele':i<4?'auxdele':i<5?'mv':'pgmpvw',CX[i],447,c));
 ['blue','blue','blue','red','violet','violet'].forEach((c,i)=>kM('auxrow',CX[i],637,c));
 for(const [id,v,cs] of [['pgmrow',850,['blue','blue','red','violet','violet','violet']],['pstrow',1101,['blue','green','blue','violet','violet','violet']]]){
  const [x0]=at(142,0),[x1]=at(1122,0),m=(x0+x1)/2,w=x1-x0,q=(a,b,r,e=0)=>[[-a/2+e,-b/2,r],[a/2+e,-b/2,r],[a/2+e,b/2,r],[-a/2+e,b/2,r]];
  pin(G([holed(q(w,21.8,1.6),CX.map(u=>q(19.2,19.7,.9,(u-1000)/7.695-m)),.9,RIM)],[plate(q(w-1,20.8,1),.1,DEEP,0)]),(142+1122)/2,v,.5,.12);
  cs.forEach((c,i)=>kL(id,CX[i],v,c,0))}
 kM('mixwipe',1403,447,'grey');kM('keyon',1623,637,'red');kM('keyon',1785,637,'red');kL('cut',1704,850,'grey');kL('auto',1704,1101,'grey');
 {/* FTB ON: a frame around the cap keeps you from pressing it by accident */
  const a=(x,y,r)=>[[-x/2,-y/2,r],[x/2,-y/2,r],[x/2,y/2,r],[-x/2,y/2,r]],o=a(18.9,18.4,2),i=a(13.6,13.6,1);
  const g=G([skin([rc(o,8).map(p=>[...p,0]),rc(a(18.9,18.4,2),8).map(p=>[...p,1.1]),rc(a(17.7,17.3,1.6),8).map(p=>[...p,1.95]),rc(a(14.9,14.8,1.2),8).map(p=>[...p,1.95]),rc(i,8).map(p=>[...p,1.5]),rc(i,8).map(p=>[...p,.1])],RIM,{ring:true,lim:.8})],[plate(i,.1,DEEP,0)]);k.put(g,k.ext(sq(12.5,12.4,.9),1.6,cap('grey'),.4),0,0,.1);part('ftb',pin(g,1704,447,.5,.12),{press:1})}

 /* ================= OSD/TIME dial ================= */
 {const n=22,sp=(r,d)=>{const s=new T.Shape,c=n*8;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=r-d*Math.pow(.5+.5*Math.cos(a*n),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}return s};
  const g=G([lz([[6.9,0],[6.9,1.9],[6.3,2.55],[4.6,2.6],[.001,2.6]],KN)],[k.cyl(4.2,1.4,KN),0,0,2.5],[k.ext(sp(6,.42),8.6,KN,.25),0,0,3.8],[lz([[5.75,12.2],[5.55,13.6],[5.1,14.15],[3.5,14.35],[.001,14.4]],KN)]);part('dial',pin(g,1403,279,0,.1),{turn:1})}

 /* ================= fader lever ================= */
 {const X=u=>(u-1000)/7.695,Y=v=>-at(0,v,1.35)[1],pr=(u0,u1,v0,v1,rise0,rise1)=>{const a=Y(v0),b=Y(v1),p=[[0,a]];rise0?p.push([.9,a],[2.7,Y(737)]):p.push([2.7,a]);rise1?p.push([2.7,Y(1220)],[.9,b]):p.push([2.7,b]);p.push([0,b]);const o=k.ext(k.shape(p),X(u1)-X(u0),BLK,0);o.rotation.y=-PI/2;return [o,X(u1),0,.1]};
  const g=G(pr(1300,1379,690,1259,1,1),pr(1429,1507,690,1259,1,1),pr(1379,1429,690,766,1,0),pr(1379,1429,1195,1259,0,1));
  k.put(g,rect(X(1429)-X(1379),Y(766)-Y(1195),.5,KN),X(1404),(Y(766)+Y(1195))/2,.1);k.put(g,rect(X(1414)-X(1394),Y(790)-Y(1176),.1,HOLE),X(1404),(Y(790)+Y(1176))/2,.6);
  const bar=new T.Group,arm=k.ext(k.shape(rc([[.6,-4.3],[12.5,-3.9,2],[12.5,3.9,2],[.6,4.3]])),5.2,KN,.3);arm.rotation.y=-PI/2;k.put(bar,arm,2.6,0,0);
  const sv=mt('#c3c7c9',{metalness:.85,roughness:.34}),b=lz([[5.6,0],[6.3,.7],[6.3,37.5],[5.6,38.2]],sv,.8);b.rotation.y=PI/2;k.put(bar,b,-19.1,0,12.8);
  const e0=k.cyl(5.65,.1,sv);e0.rotation.y=-PI/2;k.put(bar,e0,-19.05,0,12.8);const e1=G([k.ring(5.65,4.7,.3,sv)],[k.cyl(4.7,.1,DEEP),0,0,-.05],[screw(2.7,BLK,.6),0,0,.02]);e1.rotation.y=PI/2;k.put(bar,e1,18.95,0,12.8);
  const [hx,hs]=at(1404,821,12.8);k.put(g,bar,hx,-hs,0);P.add(g);part('fader',g,{at:[hx,-hs,12.8]})}

 /* ================= helpers for the four sides ================= */
 const N={n:[0,0,1]},hole=(L,s,R)=>{for(const [w,m,z] of [[s,mt('#26282b'),.02],[s-.5,mt('#000000',{roughness:1}),.05]]){const I=new T.InstancedMesh(new T.PlaneGeometry(w,w),m,L.length),q=new T.Matrix4;L.forEach(([x,y],i)=>{q.makeTranslation(x,y,z);I.setMatrixAt(i,q)});R.add(I)}};

 /* ================= rear panel ================= */
 {const R=new T.Group;R.rotation.y=PI;R.position.set(0,0,12.07-Z0-.35);M.add(R);const f=7.874,X=u=>(u-1029.5)/f,Y=v=>(628-v)/f,ad=(o,u,v,z=0)=>k.put(R,o,X(u),Y(v),z),B=1030;
  const vl=(u,a,b)=>ad(rect(.3,(b-a)/f,.04,WHT),u,(a+b)/2),sm=(s,u,v,h=2.2)=>ad(tx(s,h*1.33,{color:W}),u,v,.07),sc=(u,v,r=2.4)=>ad(screw(r,BLK,1),u,v,.05);
  const box=(s,u0,u1,v0,v1,...l)=>{ad(rect((u1-u0)/f,(v1-v0)/f,.04,WHT),(u0+u1)/2,(v0+v1)/2);ad(tx(s,3.2,{color:'#101214'}),(u0+u1)/2+({REF:14,POWER:14,'AUDIO IN':10}[s]||0),(v0+v1)/2,.09);for(const [u,e] of l)vl(u,v1,e)};
  box('SIGNAL GND',172,375,237,267,[174,408]);box('AUDIO IN',381,658,237,267,[379,408]);box('REF',664,938,237,267,[661,408]);box('SDI OUT',944,B+160,237,267,[941,408]);box('SDI IN',B+166,B+659,237,267,[B+163,408]);box('POWER',B+665,B+901,237,267,[B+662,408],[B+900,408]);
  box('BOOT',376,478,417,447,[378,610]);box('LAN',484,658,417,447,[481,610]);box('TALLY/GPI',664,1013,417,447,[662,610]);box('USB',1019,B+148,417,447,[1017,610]);box('HDMI OUT',B+154,B+329,417,447,[B+151,610]);box('HDMI IN',B+335,B+695,417,447,[B+332,610],[B+695,610]);
  const bn=(id,u)=>part(id,ad(G([k.cyl(6.5,.8,BLK,{seg:6})],[bnc(false,13.3)]),u,358),N);
  bn('ref',752);bn('ref',878);bn('sdiout',1004);bn('sdiout',1130);for(const u of [226,352,478,604])bn('sdiin',B+u);
  for(const u of [815,1067,B+289,B+541])sc(u,327);[['2',1004],['1',1130],['4',B+226],['3',B+352],['2',B+478],['1',B+604]].forEach(([s,u])=>sm(s,u,291));
  for(const [u,c] of [[475,'#eceeec'],[585,'#c9202c']])part('audioin',ad(G([lz([[5.35,0],[5.35,1.2],[4.9,1.6],[4.3,1.6]],BLK)],[k.ring(4.15,3.7,7,NI)],[k.ring(3.7,1.7,5.2,mt(c,{roughness:.5}))],[k.cyl(1.7,.3,DEEP)]),u,345),N);
  sm('L/1',474,286);sm('R/2',584,286);sc(530,289,3.1);
  part('gnd',ad(G([k.cyl(5.6,.5,SIL)],[k.cyl(4.1,1.2,STEEL),0,0,.5],[screw(3.7,STEEL,2.2),0,0,1.6]),240,384),N);
  {const g=new T.Group,q=(w,h,x,y)=>k.put(g,rect(w,h,.04,WHT),x,y);q(.35,2.6,0,2.4);q(5.6,.35,0,1.05);q(3.6,.35,0,.1);q(1.9,.35,0,-.8);const a=k.mesh(new T.TorusGeometry(3.45,.17,6,40,PI),WHT);k.put(g,a,0,-1.1);ad(g,327,373,.05)}
  part('lock',ad(G([k.frame(14.8,10.9,.5,1.4,1.5,BLK)],[rb(12,8.2,.12,.9,BLK,0)],[rect(7.4,3.3,.05,DEEP),0,0,.12]),240,513),N);
  sm('NM',402,492,2.1);sm('SV',452,492,2.1);part('boot',ad(G([k.frame(6.4,4.2,.8,.6,.4,BLK)],[rect(5.4,3.2,.05,DEEP)],[k.box(2.6,2.6,1.2,WHT),-.9,0,.6]),429,541),N);
  part('lan',ad(rj(17.4,14.3,1),571,519),N);
  {const q=(s,h)=>[[-11.2*s,-h],[11.2*s,-h],[12.4*s,h],[-12.4*s,h]].map(p=>[...p,1.8]),g=G([rb(28.6,11.2,.7,1.4,SIL,.1)]);k.put(g,holed(q(1,4.4),[q(.95,3.85)],4.7,SIL),0,0,.6);k.put(g,plate(q(.93,3.7),4.3,mt('#0d0e0f',{roughness:.6}),.05),0,0,.6);
   for(let i=0;i<15;i++){const a=i<8,j=a?i-3.5:i-11;k.put(g,k.cyl(.6,.05,mt('#000000',{roughness:1}),{seg:12}),j*2.76,a?1.42:-1.42,4.96);k.put(g,k.ring(.72,.58,.04,GOLD),j*2.76,a?1.42:-1.42,4.97)}
   for(const s of [1,-1])k.put(g,G([k.cyl(3.1,4.6,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,4.62]),s*16.6,0,.3);part('gpi',ad(g,839,524),N)}
  sm('STREAM',B+69,461,2.1);sm('OUT',B+69,483,2.1);ad(G([k.ring(1.2,.8,.06,STEEL)],[k.cyl(.8,.07,DEEP)]),B+69,507);
  part('usbc',ad(G([k.frame(4.6,9.2,.35,1,.5,BLK)],[k.frame(9.6,3.9,.6,.5,1.9,STEEL)],[rb(8.4,2.8,.1,1.35,DEEP,0),0,0,.3],[rect(6.4,.7,.2,mt('#232527')),0,0,.4]),B+69,561),N);
  for(const [id,u] of [['hdmiout',242],['hdmiin',423],['hdmiin',604]]){part(id,ad(hdmi(15.7,6.6),B+u,547),N);sc(B+u,477,3.1)}sm('2',B+374,489);sm('1',B+553,489);
  sm('ON',B+690,291);
  {const g=G([rb(21.4,15.5,1.5,.8,BLK,.3)],[k.frame(17,12.2,1.2,1,.6,KN),0,0,1.4]),r=k.ext(k.shape([[-7.3,0],[7.3,0],[7.3,2.9],[4.3,1.6],[-7.3,.7]]),9.8,mt('#17181b',{roughness:.4}),.15);r.rotation.x=PI/2;k.put(g,r,0,4.9,1.5);part('psw',ad(g,B+797,339.5),N)}}

 /* ================= front ================= */
 {const R=new T.Group;R.position.set(0,0,158.1-Z0+.3);R.rotation.x=Math.atan(4.2/26.7);M.add(R);const f=7.874/1.03,X=u=>(u-991)/f,Y=v=>(610-v)/f,ad=(o,u,v,z=0)=>k.put(R,o,X(u),Y(v),z);
  for(const u of [197,580])ad(screw(3,BLK,1.2),u,500);
  part('phones',ad(G([lz([[2.9,0],[2.9,.5],[2.5,.9],[1.75,.9]],BLK)],[k.cyl(1.75,.05,DEEP),0,0,.02]),323,530),N);
  {const g=new T.Group,a=k.mesh(new T.TorusGeometry(1.35,.17,6,30,PI),WHT);k.put(g,a,0,.3);for(const s of [-1,1]){k.put(g,rect(.32,.9,.04,WHT),s*1.35,-.1);k.put(g,rect(.75,1.3,.04,WHT),s*1.05,-1.3)}ad(g,323,470,.06)}
  ad(tx('LEVEL',3.1,{color:W}),446,445,.08);for(const u of [423,468])ad(k.cyl(.5,.04,WHT),u,538);
  {const n=18,s=new T.Shape,c=n*8;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=2.9-.2*Math.pow(.5+.5*Math.cos(a*n),3);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}const g=G([k.cyl(3.6,.4,KN)],[k.cyl(2.9,2.4,KN)],[k.ext(s,5.4,KN,.2),0,0,2.4],[rect(.5,1.7,.1,WHT),-.55,-.9,8.05]);g.children[3].rotation.z=-.55;part('level',ad(g,446,500),{...N,turn:1})}
  const L=[];for(let r=0;r<4;r++)for(let c=0;c<12;c++)L.push([X(1191+c*34.4),Y(450+r*34)]);hole(L,3.1,R)}

 /* ================= right side ================= */
 {const R=new T.Group;R.rotation.y=PI/2;R.position.set(116.1,0,0);M.add(R);const f=7.874,X=v=>Z0-(v-32)/f,Y=u=>(650-u)/f,ad=(o,u,v,z=0)=>k.put(R,o,X(v),Y(u),z);
  const b=[[395,245],[398,238],[430,224],[455,216],[480,213],[508,217],[514,222],[537,273],[537,279],[531,280],[500,264],[465,252],[430,246],[399,246]].map(([u,v])=>[-(v-360)/f,(477-u)/f]),g=new T.Group;
  for(let i=0;i<6;i++){const q=new T.Group;q.add(k.ext(k.shape(b),.06,mt('#2b2d31'),0));const m=k.ext(k.shape(b.map(([x,y])=>{const r=Math.hypot(x,y),e=1-.35/r;return [x*e,y*e]})),.06,mt('#000000',{roughness:1}),0);k.put(q,m,0,0,.03);q.rotation.z=i*PI/3;g.add(q)}
  part('fan',ad(g,477,360),N);
  part('usba',ad(G([k.frame(13.5,6.1,.6,.4,.5,STEEL)],[rect(12.4,5,.05,DEEP)],[rect(11.2,1.9,.4,mt('#e8eae6')),0,1,.05]),563,675),N);ad(screw(3,BLK,1),519,675);ad(tx('USB',3.1,{color:W}),479,675,.08)}

 /* ================= left side ================= */
 {const R=new T.Group;R.rotation.y=-PI/2;R.position.set(-116.1,0,0);M.add(R);const f=7.874,X=v=>(v-32)/f-Z0,Y=u=>(u-12)/f,ad=(o,u,v,z=0)=>k.put(R,o,X(v),Y(u),z);
  part('dcin',ad(G([lz([[5.6,0],[5.6,.7],[5.1,1.1],[3.4,1.1],[3.2,.2]],BLK)],[k.cyl(3.3,.06,DEEP)],[k.cyl(1.2,.7,SIL)],[k.cyl(.6,.05,DEEP),0,0,.7]),122,538),N);
  ad(tx('DC IN 16 V',3.1,{color:W}),209,538,.08);
  {const g=new T.Group,d=()=>{const q=k.frame(1.9,1.9,.04,.28,.1,WHT);q.rotation.z=PI/4;return q};k.put(g,d(),-3.4,0);k.put(g,d(),3.4,0);k.put(g,k.ring(1.15,.85,.04,WHT),0,0);k.put(g,k.cyl(.4,.04,WHT),0,0);for(const s of [-1,1])k.put(g,rect(.9,.28,.04,WHT),s*1.6,0);k.put(g,rect(1,.28,.04,WHT),-3.4,0);k.put(g,rect(1,.28,.04,WHT),3.4,0);k.put(g,rect(.28,1,.04,WHT),3.4,0);ad(g,181,538,.06)}
  part('clamp',ad(G([k.ring(2.7,2.35,.08,mt('#33363a'))],[k.cyl(2.35,.06,DEEP)]),122,198),N);
  const L=[];for(const u of [79,115,150,186])for(let i=0;i<16;i++)L.push([X(647+i*35.4),Y(u)]);hole(L,3.2,R)}
};
