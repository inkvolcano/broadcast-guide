/* BS-98 in millimetres from the dimension drawing (manual page 9), the front without its cover (page 15) and the module drawings (pages 16 to 18). Scale: 1 unit = 36 mm.
   Front: x from the left edge, y from the top. Rear: the same, seen from the rear. Depth: 0 is the front face, + is forwards. */
window.BS98_BODY=k=>{
 const T=k.T,q=1/36,W=218.6,H=119.6,Z0=228.5,ZR=-457,RP=RackParts(k,q),{G,NI,GOLD,at:put,bx,rb,cy,ring,tx,screw,bnc,ds,rj}=RP;
 const CASE=k.mat('#0c0d0e',{roughness:.8}),COV=k.mat('#08090a',{roughness:.9}),PAN=k.mat('#0c0e0f',{roughness:.6}),GRY=k.mat('#323633',{roughness:.6}),BLK=k.mat('#08090a',{roughness:.6}),PLT=k.mat('#4c504e',{roughness:.45,metalness:.5}),CAGE=k.mat('#34383a',{roughness:.45,metalness:.5}),WH='#e6e9e7',INK='#101315',DS='#17191a';
 const F=k.face(null,'left',-W/2*q,H/2*q,Z0*q),R=k.face(null,'right',W/2*q,H/2*q,(Z0+ZR)*q);
 const at=(f,o,x,y,z=0)=>put(f,o,x,-y,z),mid=(f,o,x0,x1,y0,y1,z=0)=>at(f,o,(x0+x1)/2,(y0+y1)/2,z);
 const poly=(l,d,m)=>RP.pl(l.map(([x,y])=>[x,-y]).reverse(),d,m);
 /* a flat plate with holes: outer and holes are [x0,y0,x1,y1,radius] or lists of points */
 const trace=(p,s)=>{if(Array.isArray(s[0])){s.forEach(([x,y],i)=>i?p.lineTo(x*q,-y*q):p.moveTo(x*q,-y*q));p.closePath();return p}const [a,b,c,d,r=0]=s,X=v=>v*q,Y=v=>-v*q;p.moveTo(X(a+r),Y(b));p.lineTo(X(c-r),Y(b));p.quadraticCurveTo(X(c),Y(b),X(c),Y(b+r));p.lineTo(X(c),Y(d-r));p.quadraticCurveTo(X(c),Y(d),X(c-r),Y(d));p.lineTo(X(a+r),Y(d));p.quadraticCurveTo(X(a),Y(d),X(a),Y(d-r));p.lineTo(X(a),Y(b+r));p.quadraticCurveTo(X(a),Y(b),X(a+r),Y(b));p.closePath();return p};
 const cut=(o,holes,d,m,b=0)=>{const s=trace(new T.Shape,o);for(const h of holes)s.holes.push(trace(new T.Path,h));return k.ext(s,d*q,m,b)};
 const world=(x0,x1,y0,y1,z0,z1,m)=>{const o=k.box((x1-x0)*q,(y1-y0)*q,(z1-z0)*q,m);k.put(k.scene,o,((x0+x1)/2-W/2)*q,(H/2-(y0+y1)/2)*q,(Z0+(z0+z1)/2)*q);return o};
 const lab=(f,s,x,y,h=2,z=.1,o)=>at(f,tx(s,h,{color:WH,...o}),x,y,z),line=(f,x0,x1,y0,y1,z=.06,m='#8c918e')=>mid(f,bx(Math.max(.25,x1-x0),Math.max(.25,y1-y0),.05,m),x0,x1,y0,y1,z);
 const frame=(f,x0,x1,y0,y1,z,m)=>{line(f,x0,x1,y0,y0,z,m);line(f,x0,x1,y1,y1,z,m);line(f,x0,x0,y0,y1,z,m);line(f,x1,x1,y0,y1,z,m)};
 /* ---- case: the rear corner behind the control panel is cut out, seen from above ---- */
 {const NX=163.6,NZ=-391.3,sheet=(y,h)=>{const s=new T.Shape;[[0,0],[W,0],[W,NZ],[NX,NZ],[NX,ZR],[0,ZR]].forEach(([x,z],i)=>i?s.lineTo((x-W/2)*q,z*q):s.moveTo((x-W/2)*q,z*q));s.closePath();const o=k.ext(s,h*q,CASE,.012);o.rotation.x=Math.PI/2;k.put(k.scene,o,0,(H/2-y)*q,Z0*q);return o};
  sheet(0,1.5);sheet(118.1,1.5);world(217.1,W,1.5,118.1,NZ,0,CASE);world(NX,NX+1.3,1.5,118.1,ZR,NZ,CASE);
  const L=k.face(null,'front',-W/2*q,H/2*q,Z0*q);/* left side: x runs forwards */
  L.add(cut([ZR,1.5,0,118.1],[[-320,1.6,-120,90]],1.5,CASE));L.children[L.children.length-1].position.z=-1.5*q;
  at(L,bx(200,88.4,1,CASE),-220,45.8,-12);for(const z of [-320,-120])at(L,bx(1,88.4,11,CASE),z,45.8,-11.5);{const s=bx(200,1,13,CASE);at(L,s,-220,89.6,-12)}line(L,-320,-120,83.4,83.6,-10.9,'#0c0d0e');
  const h=G();
  {const s=new T.Shape;s.moveTo(-72*q,-11.9*q);s.quadraticCurveTo(0,-13.7*q,72*q,-11.9*q);s.lineTo(72*q,11.9*q);s.quadraticCurveTo(0,13.7*q,-72*q,11.9*q);s.closePath();at(h,k.ext(s,7*q,'#121415',.03),0,0,1)}
  for(const s of [-1,1]){at(h,poly(s<0?[[-98.4,-10.5],[-72.6,-12.3],[-72.6,12.3],[-98.4,10.5]]:[[72.6,-12.3],[98.4,-10.5],[98.4,10.5],[72.6,12.3]],8.6,'#17191b'),0,0,0);at(h,screw(4,NI,1),s*80,0,8.6)}
  at(L,h,-220,53.4,-10.4);k.part('handle',h,{zoom:12});
  for(const [z,y,r] of [[-453,14,4],[-453,106,4],[-444,14,3],[-444,106,3],[-417.5,110,3.8],[-228,110,3.8],[-38,110,3.8]])at(L,screw(r,NI,.8),z,y,0);for(const z of [-305,-145])at(L,screw(3.2,NI,.8),z,14.5,-11);
  for(const [x0,x1,z0,z1] of [[3.5,29.5,-43,-10],[188.8,213.5,-43,-10],[188.8,213.5,-386,-361],[3.5,29.5,-441,-417]])world(x0,x1,119.6,124.8,z0,z1,BLK);
  world(0,NX,119.6,122.3,-455.6,-441,CASE)}
 /* ---- front cover ---- */
 const D=G();F.add(D);{const C=G();D.add(C);const holes=[];for(const x of [21.5,51.5,81.5,111.5])for(let j=0;j<9;j++)holes.push([x,54.5+6*j,x+24,57.5+6*j,1.5]);
  at(C,cut([2.5,2,156.4,119.5,1.2],holes,1.4,COV,.006),0,0,-1.4);for(const y of [8.6,104.4])at(C,screw(3.1,DS,.9),149,y,0);k.part('cover',C,{at:[78*q,-78*q,0],zoom:12})}
 /* ---- control panel ---- */
 {const P=F;mid(P,bx(1.3,117,60,CASE),157.6,157.6,2,119,-30.5);at(P,cut([158.7,2,215.5,119],[],1.5,PAN),0,0,-1.5);lab(P,'BS-98',202.8,5.8,3.4,.1,{color:'#5aa7dc',bold:1});
  const led=(id,xs,y,c,r=1)=>{const g=G(),mx=xs.reduce((a,b)=>a+b,0)/xs.length;xs.forEach((x,i)=>{at(g,cy(r,.7,[].concat(c)[i]||c,{top:r*.7}),x-mx,0);at(g,ring(r+.25,r,.3,'#2b2f31'),x-mx,0)});at(P,g,mx,y,.05);k.part(id,g,{zoom:xs.length>1?5:4});return g},RD='#4e2a27',GN='#2c4a34',YL='#574b24',OR='#59391d';
  /* ID and tally */
  mid(P,bx(19,16.6,.1,GRY),160,179,9.4,26,0);lab(P,'I D',169.4,10.9,2.1,.15);{const g=G();at(g,rb(15.2,12.1,.8,.6,BLK),0,0);at(g,bx(13.9,11,.1,'#1d1617'),0,0,.8);line(g,0,0,-5.5,5.5,.95,'#0b0b0b');
   for(const s of [-1,1]){const c='#4b5a50',S=(x,y,w,h)=>at(g,bx(w,h,.05,c),s*3.5+x,y,.95);S(.3,-3.8,2.9,.7);S(0,0,2.9,.7);S(-.3,3.8,2.9,.7);S(-1.6,-1.9,.7,3);S(1.9,-1.9,.7,3);S(-1.9,1.9,.7,3);S(1.6,1.9,.7,3)}at(P,g,169.4,18.4,.1);k.part('id',g,{zoom:5})}
  mid(P,bx(19,26.8,.1,GRY),160,179,28,54.8,0);lab(P,'TALLY',169.4,31.2,2.5,.15);[['tr',36.8,'#7e2f2b'],['tg',43.4,'#3a6b4a'],['ty',50,'#85782f']].forEach(([id,y,c])=>{const g=G();at(g,rb(8.5,3.6,.5,.2,c,.004),0,0);at(P,g,169.4,y,.1);k.part(id,g,{zoom:4})});
  const box=(x0,x1,y0,s,X)=>{const w=s.length*.62+.9;line(P,x0,X-w,y0,y0);line(P,X+w,x1,y0,y0);line(P,x0,x1,y0+4.3,y0+4.3);line(P,x0,x0,y0,y0+4.3);line(P,x1,x1,y0,y0+4.3);lab(P,s,X,y0,1.7)};
  for(const [id,s,x,y,c] of [['genl','GENLOCK',185.4,12.2,GN],['temp','TEMP',197.4,12.2,RD],['fan','FAN',209.4,12.2,RD],['norm','NORMAL',185.4,19.2,GN],['open','OPEN',197.4,19.2,RD],['short','SHORT',209.4,19.2,RD]]){box(x-5.3,x+5.3,y-2.2,s,x);led(id,[x],y,c)}
  lab(P,'POWER',185.2,25.7,2.1);lab(P,'OPTICAL LEVEL',202.3,25.7,2);frame(P,180.2,190.7,28,37);lab(P,'HEAD',183.1,30,1.6);lab(P,'BS',188.2,30,1.6);led('headl',[183],33,OR);led('bsl',[188],33,GN);
  for(const [id,s,x,y] of [['opth','HEAD',194.8,30],['optb','BS',194.6,35]]){frame(P,192.1,214.7,y-2,y+2);lab(P,s,x,y,1.7);led(id,[199.1,203.6,208.1,212.6],y,[RD,YL,GN,GN])}
  /* switches */
  frame(P,160,188.1,60.6,115.5);line(P,180.2,180.2,39.5,60.6);line(P,188.1,188.1,39.5,61);line(P,180.2,188.1,39.5,39.5);mid(P,bx(20.2,4,.1,GRY),160,180.2,56.6,60.6,0);lab(P,'INCOM',169.6,58.6,2.5,.15);
  const tog=(id,y,tl,x=184.1)=>{const g=G();at(g,rb(4,8,.5,2,'#1b1e20'),0,0);at(g,rb(3.2,5.6,.1,1.5,'#020303'),0,0,.5);const l=cy(.9,5,k.mat('#c0c5c4',{metalness:.7,roughness:.3}),{top:1.35});l.rotation.x=tl;at(g,l,0,0,.3);at(P,g,x,y,0);k.part(id,g,{press:1,zoom:4})};
  tog('prv',49.3,0);lab(P,'PRV',183.8,43,2);lab(P,'COM',184.2,56.2,2);tog('mic',70.3,0);lab(P,'PHONE',169.4,62.6,2);lab(P,'MIC',184.2,62.6,2);lab(P,'ON',179.4,66.7,1.9);lab(P,'OFF',178.5,70.4,1.9);lab(P,'PTT',178.6,74,1.9);
  {const g=G();g.add(k.knob(4.5*q,8*q,{n:16,m:'#121415'}));at(P,g,169.4,70.3,0);k.part('phone',g,{turn:1,zoom:4});for(let i=0;i<11;i++){const a=(i-5)*30*Math.PI/180;at(P,cy(i==5?.55:.35,.06,WH),169.4+Math.sin(a)*5.85,70.3-Math.cos(a)*5.85,.05)}}
  mid(P,bx(11,13.6,.1,k.mat('#c0691c',{roughness:.6})),189.5,200.5,39.4,53,0);lab(P,'CALL',195,41.7,2.5,.15,{color:'#1a0d03',bold:1});frame(P,203.2,214.7,39.4,53);lab(P,'EMG',209,41.7,2.5,.1,{bold:1});
  for(const [id,x] of [['call',195],['emg',209]]){const g=G();at(g,k.frame(7*q,7*q,1.2*q,.5*q,.3*q,'#1a1c1d'),0,0);at(g,rb(6,6,2.4,.5,'#b9bdbb',.004),0,0);at(P,g,x,48,0);k.part(id,g,{press:1,zoom:4})}
  frame(P,189.5,214.7,55.6,79.3);lab(P,'MENU',202,58,2.5);lab(P,'OPE',209.4,63.7,2);lab(P,'LOCK',209.3,77,2);tog('mlock',70.3,0,209.6);
  {const g=G();at(g,k.knob(7*q,7.5*q,{n:16,m:k.mat('#1b1f21',{roughness:.45}),mark:0}),0,0);at(P,g,197.6,70.3,0);k.part('mknob',g,{turn:1,zoom:5})}
  /* headset connector: the type varies, so only the shell is drawn, as in the manual */
  {const g=G();at(g,rb(26.4,31.4,2,1.6,'#121415'),0,0);at(g,ring(9.9,7.8,3,'#121415'),0,0,1.6);at(g,ring(7.8,6.5,3,'#8f8672'),0,0,1.6);const s=new T.Shape,a=Math.asin(4/6.5);s.absarc(0,0,6.5*q,a,Math.PI-a,true);s.closePath();at(g,k.ext(s,.3*q,'#020303',0),0,0,1.9);const t=new T.Shape;t.absarc(0,0,6.5*q,Math.PI-a,a,true);t.closePath();at(g,k.ext(t,2.7*q,'#8f8672',0),0,0,1.6);at(g,screw(3,DS),-9.5,-12,2);at(g,screw(3,DS),9.5,12,2);at(P,g,174,98.9,0);k.part('hs',g,{zoom:6})}
  {const g=G();at(g,cut([-13.05,-15.05,13.05,15.05,4],[[-7.7,-10.6,7.6,10.6,.6]],2,'#1a1c1d',.03),0,.05,0);at(g,cut([-11.6,-15,11.6,15,3.6],[[-10,-8,10,10.4,1]],1.9,'#1a1c1d',.03),0,.05,2);at(g,bx(15.2,21,.6,BLK),0,0,0);const a=bx(10.2,11,3.4,'#262a2b'),b=bx(10.2,4.2,2.8,'#1e2122');a.rotation.x=.12;at(g,a,.1,-2,.8);at(g,b,.1,5.5,.6);const I=bx(.8,3.4,.1,WH);at(g,I,.1,-4.8,4.7);at(g,ring(1.6,1,.1,WH),.1,1.2,4.6);at(P,g,201.4,98.9,0);k.part('main',g,{press:1,zoom:6})}}
 /* ---- behind the cover ---- */
 {const pcb='#22352a',HD=k.mat('#454b49',{roughness:.5}),B=F;world(1.5,157,1.5,118,-320,-319,BLK);world(157,217.1,1.5,118.1,-62,-61,BLK);mid(B,bx(131,3,4,CAGE),5,138,5.5,8.5,-12);mid(B,bx(150,6,4,CAGE),5,155,113.5,119,-10);mid(B,bx(1.2,112,240,CAGE),4,4,2,114,-250);
  {const g=G();at(g,cut([[138.6,2.6],[156.4,2.6],[156.4,108.8],[138.6,108.8]],[],1.2,CAGE),0,0,0);at(B,g,0,0,-9);for(const y of [8,103.5]){at(B,ring(2.4,1.5,2,NI),148.3,y,-7.8);at(B,cy(1.5,.4,BLK),148.3,y,-7.8)}}
  const fuse=(id,y,l)=>{const g=G();at(g,cy(7.5,1.6,'#151718',{top:7.1}),0,0);at(g,cy(5.5,4.2,'#0d0e0f',{top:5.1}),0,0,1.4);at(g,bx(6,1.8,.2,'#4a5053'),0,0,5.6);at(B,g,146.5,y,-7.8);k.part(id,g,{zoom:5});l.forEach((s,i)=>lab(B,s,146.6,y+10.1+i*3,1.9,-7.6))};fuse('fhead',31.6,['HEAD','250V T2A']);fuse('fbs',56.6,['BS','125V T6.3A','250V T3.15A']);
  const X=[24.5,44.2,63.9,83.5,103.7,122.4],mods=[['ret','RET',61,[['IN1',56.2],['THRU',59.8],['IN2',66],['IN3',72.1],['THRU',77.2],['IN4',82.2]]],['opt','OPT',101,[['720P',82.2],['P(sF)',86.3],['3G',90.3],['GBR444',94.4]]],['hprc','HPRC',101,[['59Hz',70.6],['50Hz',74.7],['29Hz',78.7],['25Hz',82.8],['23Hz',86.8],['QTV IN',90.8],['TRK OUT',95.1]]],['sprc','SPRC',101,[]],['pls','PLS',101,[['APC',60],['G.L',68.1],['REF IN',76.2]]],['io','IO',102,[['FIBER SINGLE',64.6]]]];
  mods.forEach(([id,n,ny,leds],i)=>{const g=G(),x=X[i]+.7,p=(o,x0,x1,y0,y1,z)=>put(g,o,(x0+x1)/2-x,61-(y0+y1)/2,z),e=x;
   p(bx(1.6,106,290,pcb),e-.6,e-.6,7.5,113.5,-152.5);p(rb(7.4,33,8,1,HD,.008),x-4.3,x+3.1,8,41,-14);p(rb(7.4,12,8,1,HD,.008),x-4.3,x+3.1,41.4,53.4,-14);
   if(id=='ret'){p(rb(4,20.5,5,.6,HD,.005),x-2,x+2,53.6,74,-12);p(rb(1.6,27.5,5,.4,HD,.004),x-2,x-.4,74,101.5,-12);p(rb(4,12,5,.6,HD,.005),x-2,x+2,101.5,113.5,-12)}else p(rb(4,60,5,.6,HD,.005),x-2,x+2,53.5,113.5,-12);
   for(const [y0,y1] of [[106.5,109]])p(bx(9,.8,20,CAGE),x+3,x+12,y0,y0,-30);
   const t=tx(n,2,{color:INK});t.rotation.z=-Math.PI/2;p(t,x,x,ny,ny,-6.9);
   for(let j=0;j<3;j++)p(bx(3,12,26,'#121415'),e+1.7,e+1.7,14+j*30,26+j*30,-110-j*34);
   at(B,g,x,61,0);k.part(id,g,{at:[0,20*q,0],zoom:11,az:-.1});
   if(leds.length){const l=G(),ys=leds.map(a=>a[1]),m=(Math.min(...ys)+Math.max(...ys))/2;leds.forEach(([s,y])=>{at(l,bx(1.1,1.5,2.2,k.mat('#8fae96',{roughness:.4})),0,y-m,0);const t=tx(s,1.5,{color:WH});t.rotation.y=Math.PI/2;at(l,t,-.55,y-m,2.6+s.length*.62)});at(B,l,e+.8,m,-22);k.part(id+'l',l,{zoom:3.4+ys.length*.35,az:.42,el:.08})}
   if(id=='ret'){const u=G();at(u,k.frame(5.4*q,13*q,12*q,.5*q,.3*q,NI),0,0);at(u,bx(4.6,12,.4,BLK),0,0,.2);at(u,bx(1.4,10,8,'#d8d8d2'),.8,0,1);at(B,u,e+3.4,93.5,-20);k.part('usb',u,{zoom:4,az:.3})}})}
 /* ---- rear: recess with the camera connector and mains inlet ---- */
 const RC=G();at(R,RC,0,0,391.3-457);at(RC,cut([1.5,1.5,55,118.1],[],1.4,CASE),0,0,-1.4);
 {const g=G();mid(RC,g,7.5,49.5,5,48.6);at(g,rb(42,43.6,20,3.5,CASE,.02),0,0);for(const x of [-17,17])for(const y of [-11.2,19.3])at(g,screw(3.2,NI,1),x,y,20);const c=G(),th=15*Math.PI/180;c.rotation.x=th;c.position.set(.1*q,-5.6*q,20.5*q);g.add(c);at(c,rb(29,30,4,2,CASE),0,3,-2);for(const x of [-11.5,11.5])at(c,screw(3.2,NI,1),x,-12,2);
  at(c,cy(15,8,CASE),0,0,0);at(c,k.tube(18*q,18*q,12*q,8*q,CASE),0,0,7);at(c,cy(12.1,.6,BLK),0,0,7.6);at(c,RP.cam(9,14),0,0,1);k.part('cam',c,{at:[0,0,20*q],zoom:7})}
 {const g=G(),o=[[-10.3,-17],[10,-17],[18,-8.6],[18,8.4],[8.1,18],[-7.6,18],[-18,8.4],[-18,-8.6]];at(g,poly(o,.2,BLK),0,0);for(const x of [-16,16])for(const y of [-16.1,15.9])at(g,screw(3.2,NI,1),x,y,0);at(RC,g,27.8,69,.05);k.part('vent',g,{zoom:6})}
 {const g=G();at(g,poly([[-24,0],[-15.5,-12.5],[15.5,-12.5],[24,0],[15.5,12.6],[-15.5,12.6]],2,'#121415'),0,0);at(g,cut([-15.5,-12.5,15.5,12.6,1.6],[[[-12.2,-3.6],[-7.8,-7.7],[7.8,-7.7],[12.3,-3.6],[12.3,6.4],[11,7.6],[-11,7.6],[-12.2,6.4]]],8,'#121415',.01),0,0,0);at(g,bx(24,15,.2,BLK),0,0,2);for(const [x,y] of [[0,-4],[-7,2.6],[7,2.6]])at(g,bx(2,4,5,NI),x,y,2.2);for(const s of [-20,20])at(g,cy(3.5,4,NI,{seg:6}),s,0,2);
  const w=(a,b)=>{a=new T.Vector3(...a).multiplyScalar(q);b=new T.Vector3(...b).multiplyScalar(q);const d=b.clone().sub(a),o=G();o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d.clone().normalize());o.position.copy(a);o.add(k.cyl(.9*q,d.length(),NI,{seg:12}));g.add(o)};for(const s of [-1,1]){w([s*16.8,0,4],[s*16.8,0,57]);w([s*16.8,0,57],[s*8.8,0,57]);w([s*8.8,0,57],[s*8.8,14.2,57])}w([-8.8,14.2,57],[8.8,14.2,57]);at(RC,g,31,101.7,0);k.part('ac',g,{zoom:7});for(const x of [2.4])mid(RC,bx(52,.5,1,PLT),1.8,54.5,89,89.4,0)}
 /* ---- rear: main panel ---- */
 at(R,cut([55,1.6,130,122.3],[],1.4,PLT),0,0,-1.4);for(const x of [62.2,123.2])for(const y of [6.2,118.2])at(R,screw(3.2,NI),x,y,0);
 const L=(s,x,y,h=2.1,z=.05,ro=0,w)=>{const g=G();g.add(bx(w||s.length*h*.66+1,h+1,.08,'#0b0c0d'));const o=tx(s,h,{color:WH});o.scale.x*=.8;at(g,o,0,0,.1);if(ro)g.rotation.z=-Math.PI/2;at(R,g,x,y,z)};
 const P8=[[-.35,.72],[.35,.72],[-.85,.1],[0,.1],[.85,.1],[-.45,-.32],[.45,-.32],[0,-.72]],P5=[[-.42,.55],[.42,.55],[-.7,-.15],[.7,-.15],[0,-.65]],P12=[[-.28,.85],[.28,.85],[-.72,.45],[0,.28],[.72,.45],[-.9,-.15],[-.3,-.15],[.3,-.15],[.9,-.15],[-.5,-.6],[.5,-.6],[0,-.92]];
 const rnd=(r,ri,pins,o={})=>{const g=G(),h=o.h||5;g.add(cy(r,1.2,NI));at(g,k.tube((o.ro||r*.86)*q,(o.ro||r*.86)*q,ri*q,h*q,NI),0,0,.6);at(g,cy(ri+.1,.6,'#101214'),0,0,1);put(g,bx(ri*.3,ri*.2,h-1.6,NI),0,ri*.9,1.4);for(const [x,y] of pins)put(g,cy(o.p||.5,o.male?h-1.8:.4,GOLD),x*ri*.72,y*ri*.72,1.6);return g};
 const two=(x,y,a,b,r)=>{at(R,screw(r,NI,1),x+a,y-b,.05);at(R,screw(r,NI,1),x-a,y+b,.05)},B1=(id,x,y)=>{const g=G();at(g,cy(6.5,.8,NI),0,0);at(g,bnc(),0,0,.3);at(R,g,x,y,0);k.part(id,g,{zoom:4})};
 B1('sync',66.1,21.6);L('SYNC OUT',66.1,12.5,2.1,.05,0,12);B1('aes',66.1,41.6);L('AES OUT',66.1,32.4,2.1,.05,0,12);
 {at(R,cut([75.1,6.6,93.2,56,2],[],1.2,'#5b5f5d'),0,0,0);at(R,screw(2.3,NI,1),79.1,10.6,1.2);at(R,screw(2.3,NI,1),89.1,52.6,1.2);L('SUB REF',87.4,10.6,2,1.25,0,11.2);line(R,84,84.2,28,35,1.25,INK);const g=G();for(const s of [-10,10]){at(g,cy(6.5,.8,NI),0,s);at(g,bnc(),0,s,.3)}at(R,g,84.1,31.6,1.2);k.part('subref',g,{zoom:5});at(R,cut([67.2,55.9,108.3,60,2],[],.1,BLK),0,0,1.3)}
 const DV=(id,x,y,w,n,j,fl)=>{const g=G();at(g,fl?rb(w+(j*2-w)+8,8.4,1.2,3,NI):bx(19,10,1.2,NI),0,0);at(g,ds(w,8.6,n,j),0,0,.6);g.rotation.z=-Math.PI/2;at(R,g,x,y,0);k.part(id,g,{zoom:n>9?6:5})};
 DV('trk',101.2,28.1,17,9,12.5);L('DATA TRK',108.4,27.4,2.1,.05,1,14);DV('rem',120.2,34.3,24.5,15,16.7,1);L('REMOTE',127.4,34.2,2.1,.05,1,10);DV('com',120.2,83.6,38.5,25,23.6,1);L('COMMUNICATION',127.4,83.6,2.1,.05,1,20);
 for(const [id,y,s] of [['mic1',75.8,'MIC1 OUT'],['mic2',99.8,'MIC2 OUT']]){const g=G();at(g,cy(10.8,1.6,'#17191b'),0,0);const x=RP.xlr3m(9.8);x.rotation.z=Math.PI/2;at(g,x,0,0,1.6);at(g,rb(6,10,4,1.6,'#3a3e40',.02),-14.5,0,0);at(g,bx(1.4,5,3,'#3a3e40'),-11,0,0);at(R,g,74.3,y,.05);k.part(id,g,{zoom:5});two(74.3,y,10.8,7.8,2.7);L(s,61.8,y-9.3,2.1,.05,0,12)}
 {const g=rnd(7,5.6,P12,{ro:6.1,p:.45});at(R,g,100.1,75.3,0);k.part('if',g,{zoom:4});L('IF',100,66.2,2.1,.05,0,4);const t=rnd(6,4,P5,{ro:5.2,p:.5});at(R,t,100.1,93,0);two(100.1,93,5.7,5.8,1.8);k.part('tout',t,{zoom:4});L('TALLY OUT',100,85,2.1,.05,0,14)}
 /* ---- rear: plug-in modules ---- */
 {const M=(x0,x1,n,sx)=>{at(R,poly([[x0+1,2],[x1-1,2],[x1,3],[x1,121.3],[x1-1,122.3],[x0+1,122.3],[x0,121.3],[x0,3]],1.4,PLT),0,0,-1.4);line(R,x0,x0,2,122.3,.02,'#1a1c1d');for(const y of [6.2,118.2])at(R,screw(3.2,NI),sx,y,0);L(n,x0+(n=='M&R'?14.8:n=='VOUT'?15.2:15.5),6.2,2,.05,0,n=='M&R'?6:n=='VOUT'?6.8:6.2)};
  M(131.1,149.7,'VOUT',139.4);M(150.7,169.3,'HOUT',159);M(170.3,188.9,'RETIN',178.6);M(189.9,211.8,'M&R',198.1);
  const Y=[16.6,34.8,53,71.2,89.4,107.6],set=(id,x,l)=>{const g=G(),m=l.reduce((a,i)=>a+Y[i],0)/l.length;for(const i of l){at(g,cy(6.5,.8,NI),0,Y[i]-m);at(g,bnc(),0,Y[i]-m,.3)}at(R,g,x,m,0);k.part(id,g,{zoom:3.4+l.length})},N=(s,x,y)=>L(s,x,y,2,.05,0,3),br=(x,a,b)=>{line(R,x-7.3,x-7.3,Y[a],Y[b],.05,INK);for(const i of [a,b])line(R,x-7.3,x-6.5,Y[i],Y[i],.05,INK)};
  let x=140;set('out3',x,[0,1]);set('pm1',x,[2]);set('pm2',x,[3]);set('enc',x,[4,5]);br(x,0,1);br(x,4,5);L('OUT3',x,25.7,2,.06,0,7);L('PM WFM',x,62.1,2,.06,0,10);L('ENC',x,98.5,2,.06,0,6);for(const [s,y] of [['1',22.7],['2',28.7],['1',59.1],['2',65.1],['1',95.5],['2',101.5]])N(s,146.1,y);
  x=159.6;set('out1',x,[0,1]);set('out2',x,[2,3]);set('hdtrk',x,[4]);set('hdqtv',x,[5]);br(x,0,1);br(x,2,3);L('OUT1',x,25.7,2,.06,0,7);L('OUT2',x,62.1,2,.06,0,7);L('HD TRK',x,80.3,2,.06,0,10);L('HD QTV IN',x,98.5,2,.06,0,14);for(const [s,y] of [['1',22.7],['2',28.7],['1',59.1],['2',65.1]])N(s,165.7,y);
  x=179.2;set('retin',x,[0,1,2,3]);set('qtv',x,[4,5]);br(x,4,5);for(const a of [0,2])line(R,x,x,Y[a]+6.5,Y[a]+11.7,.05,INK);L('QTV IN',178.8,98.5,2,.06,0,9);['1','2','3','4'].forEach((s,i)=>N(s,185.3,[23.7,41.9,60.1,78.3][i]));N('1',185.3,95.5);N('2',185.3,101.5);
  x=201.6;set('ref',x,[0,1]);line(R,x,x,23.1,28.3,.05,INK);L('REF',195.7,25.7,2,.05,0,6);{const g=G(),j=rj(15,12.6);at(g,rb(14.6,17,1,.4,NI),0,0);j.rotation.z=-Math.PI/2;at(g,j,0,0,.8);at(R,g,201,51.3,0);k.part('lan',g,{zoom:4.5});for(const [a,b] of [[194.2,38.6],[192.7,41.6],[196.2,41.6]])frame(R,a-1.1,a+1.1,b-.9,b+.9,.05,INK);line(R,191.6,197.3,40.1,40.1,.05,INK)}
  {const g=G();at(g,cy(7.8,1.2,NI),0,0);at(g,cy(8,3,NI,{seg:6}),0,0,1.1);const b=bnc();b.rotation.z=Math.PI/2;at(g,b,0,0,2.2);at(R,g,x,68.1,0);k.part('arc',g,{zoom:4.5});L('ARC',193.8,61.8,2,.06,0,6)}
  for(const [id,y,s,a] of [['ocp',85.5,'OCP/CCP',76.8],['csu',104.8,'CSU/CCP',95.7]]){const g=rnd(7.5,5,P8,{ro:6,p:.5});at(R,g,200.4,y,0);k.part(id,g,{zoom:4.5});two(200.4,y,6.7,6.7,2.1);L(s,195.2,a,1.9,.06,0,9)}
  /* guard for the plugs at the side */
  const f=k.face(null,'front',-W/2*q,H/2*q,Z0*q),g=G();for(const [y0,y1] of [[8.5,41.5],[83,116]]){const s=trace(new T.Shape,[-471,y0,-456,y1,3.5]);for(const y of y0<20?[17,32]:[92,107]){const h=new T.Path;h.absarc(-464.5*q,-y*q,5*q,0,Math.PI*2);s.holes.push(h)}at(g,k.ext(s,4*q,CASE,.01),0,0,-5.2)}f.add(g);k.part('guard',g,{at:[-464*q,-25*q,0],zoom:8,n:[-.75,0,-1]})}
 for(const [t,z] of [['UNDERSIDE',30],['NOT DOCUMENTED',-30]]){const o=tx(t,14,{color:'#d5dbd8'});o.rotation.x=Math.PI/2;k.put(k.scene,o,0,-(H/2+.4)*q,z*q)}
 return t=>{D.position.set(0,-t*122.5*q,t*30*q);D.rotation.x=-t*Math.PI/2}
};
