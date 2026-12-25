/* ProGrid PG8/PG4-INTERCOM-FX, 3D models. 1 unit = 25 mm. 483 x 44 x 200 mm, rear 438 mm (manual page 32).
   Fronts measured on the drawings on page 9 (0.5 mm per pixel), rears on the vector drawing in the datasheet and on pages 11 and 12.
   Colour, screws, vents and lights from Clear-Com's product photos. */
function buildPG(k,model){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line,cs,glow,txt}=L,A=k.scene;
 const p8=/pg8/.test(model),ln=/l$/.test(model),W=483,H=44,D=200,BW=438,C='#374263',WH='#f1f4f8',SEAM='#222a3d';
 const F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;
 const paint=(o={})=>mat(C,{roughness:.6,envMapIntensity:.1,...o}),P=(i,o,z=4,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x});
 const X=p=>(p-1)*.5-241.5,Y=p=>22-(p-41)*.5,G=p=>k.group(p||F,0,0,0);
 const lb=(t,x,y,h=1.9,o={})=>txt(F,t,X(x),Y(y),h,{color:WH,...o});
 const fit=(p,t,w,x,y,wt=600,z=.08)=>{const o=k.text(t,{h:1,color:WH,w:wt}),q=k.text(t,{h:m(w)/o.geometry.parameters.width,color:WH,w:wt});at(p,q,x,y,z);return q};
 const slant=(o,s=.2)=>{o.geometry=o.geometry.clone();o.geometry.applyMatrix4(new T.Matrix4().set(1,s,0,0,0,1,0,0,0,0,1,0,0,0,0,1));return o};
 /* ---- front plate ---- */
 {const c=2,o=[[-W/2+c,22],[W/2-c,22],[W/2,22-c],[W/2,-22+c],[W/2-c,-22],[-W/2+c,-22],[-W/2,-22+c],[-W/2,22-c]],hs=[];
  for(const x of [18.75,949.25])for(const y of [53.25,116.75])hs.push(rr(X(x),Y(y),10.6,7.8,3.4));
  const p=k.ext(shp(o,hs),m(3),paint(),m(.25));p.position.z=-m(3);F.add(p);
  for(const [i,x] of [['ear0',18.75],['ear',949.25]]){const g=G();for(const y of [53.25,116.75])at(g,k.frame(m(10.8),m(8),m(.06),m(.3),m(3.4),mat('#4d597b')),X(x),Y(y),0);if(i=='ear')P('ear',g,9)}
  for(const x of [93.75,249.75,717.75,874])for(const y of [49.25,120.75])cs(F,X(x),Y(y),0,2.3);
  for(const x of [64.5,903])for(const y of [69.25,101.25])cs(F,X(x),Y(y),0,2.3);
  {const o=k.text('ProGrid',{h:m(14),color:WH,w:700});const g=G(),wd=o.geometry.parameters.width;g.add(slant(o));g.scale.x=m(49)/wd;g.position.set(m(X(160.5)),m(Y(71.5)),m(.08))};{const o=k.text(p8?'PG8-INTERCOM':'PG4-INTERCOM',{h:m(3.9),color:WH,w:500});at(F,o,X(211)-o.geometry.parameters.width/S/2,Y(92),.08)}
  at(F,k.text('Clear-Com',{h:m(6.4),color:WH,w:700}),X(152),Y(117.5),.08);
  lb('SANE',935.5,75.25,2);lb('Sync Audio Network',935.5,80.5,1.25);fit(F,'OPTOCORE',26,X(935.5),Y(89.75),500).scale.y=.5;lb('Optical Network',935.5,95,1.25);lb('FX',903,120,3)}
 /* ---- lights: the working copy sends the colour of each light in s.l ---- */
 const COL={g:'#86f03c',y:'#ffbe1e',r:'#ff2f22',b:'#58b4ff',o:'#ff962a',w:'#eef1ff'};
 const led=(g,i,x,y)=>{const h=G(g);h.position.set(m(X(x)),m(Y(y)),0);h.add(turn([[1.5,0],[1.5,.1],[1.38,.16]],blk(),22));const o=turn([[1.36,.05],[1.25,.6],[.8,.95],[0,1.1]],mat('#6c787c',{roughness:.35}),22);h.add(o);const q=s=>glow(o.material,COL[s.l?.[i]],'#6c787c',.75);q({});k.screens.push(q)};
 lb('WORD CLOCK / SAMPLE RATE',290,63);
 {const g=G();[['int',274,'INT'],['bnc',289.75,'BNC'],['net',305.75,'NET']].forEach(([i,x,t])=>{led(g,i,x,75.25);lb(t,x,83.25,1.8)});P('wclk',g,3.4)}
 {const g=G();['44.1','48','88.2','96','176.4','192'].forEach((t,i)=>{led(g,'r'+i,250+16*i,95.25);lb(t,250+16*i,103.25,1.8)});P('rate',g,4)}
 /* card lights */
 {const g=G();if(p8){const N=['444','422','485','aes'];N.forEach((n,i)=>{const y=75.25+i*10,t='IC'+n.toUpperCase();led(g,'a'+n,374,y);led(g,'b'+n,594,y);lb(t,368.25,y,1.8,{align:'right'});lb(t,600,y,1.8,{align:'left'})});lb('1-4',374.25,53.25,2.3);lb('5-8',594.25,53.25,2.3)}
  else [['444',373.5,85],['422',373.5,95],['aes',593,85],['485',593,95]].forEach(([n,x,y])=>{led(g,'a'+n,x,y);lb('IC'+n.toUpperCase(),x<400?379:588,y,1.8,{align:x<400?'left':'right'})});P('card',g,p8?9:9)}
 /* signal monitor */
 {const rows=[['p',65.25,'PEAK'],['l',77.25,'LEVEL'],['s',89.25,'SIGNAL']],cx=[];for(let c=0;c<(p8?8:4);c++){const r=c>=(p8?4:2),j=r?c-(p8?4:2):c;cx.push((r?504:p8?394:434)+j*20)}
  const g=G();cx.forEach((x,c)=>{lb(String(c+1),x+5.25,53.25,1.8);for(const [n,y] of rows)for(const d of [0,10])led(g,n+(c+1),x+d,y)});rows.forEach(r=>lb(r[2],484,r[1],1.8));P('mon',g,7);
  const u=G();cx.forEach((x,c)=>{for(const d of [0,10])led(u,'m'+(c+1),x+d,105.25)});lb('MUTE',484,105.25,1.8);P('mute',u,7);
  const ls=(a,b,y)=>line(F,X(a),Y(y),X(b),Y(y),.32,WH,.06);if(p8){ls(390,468,97.25);ls(500,578,97.25);ls(370,468,113.25);ls(500,598,113.25)}else{ls(430,468,97.25);ls(500,538,97.25);ls(370,598,113.25)}
  lb('OPTICAL NETWORK SYSTEM',422,123,2.1);lb('CONVERTER MODULE',537,123,2.1)}
 lb('AUDIO LINK / LAN LINK',670,63);
 {const g=G();['SL1','SL2','OL1','OL2'].forEach((t,i)=>{led(g,t.toLowerCase(),646+16*i,75.25);lb(t,646+16*i,83.25,1.8)});P('alink',g,3.6)}
 {const g=G();['S1','S2','UP','L1','L2'].forEach((t,i)=>{led(g,'n'+t.toLowerCase(),638+16*i,95.25);lb(t,638+16*i,103.25,1.8)});P('llink',g,3.8)}
 {const g=G();[['mas','MASTER',57.25],['opt','OPTO',69.25],['san','SANE',81.25]].forEach(([i,t,y])=>{led(g,i,736,y);lb(t,742,y,1.9,{align:'left'})});P('stat',g,3.4)}
 [['hea','HEALTH',57.25],['pw1','PWR 1',69.25],['pw2','PWR 2',81.25]].forEach(([i,t,y])=>{const g=G();led(g,i,856,y);lb(t,850.5,y,1.9,{align:'right'});P(i,g,2.6)});
 /* device ID */
 lb('DEVICE ID',796,48.25);
 {const g=k.group(F,m(X(796.1)),m(Y(69.25)),0);g.add(k.ext(shp(rr(0,0,28.4,15.2,.5)),m(.3),mat('#07080b',{roughness:.2,envMapIntensity:.35}),m(.1)));
  const SG=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcfgd'];
  const sc=k.screen(m(26.6),m(13.4),532,(c,w,h,s)=>{c.fillStyle='#0a0506';c.fillRect(0,0,w,h);const n=s.l&&s.did?String(s.did):'';c.strokeStyle='#ff2a1e';c.lineWidth=15;c.lineCap='butt';[...n].forEach((d,i)=>{const x=w*.93-(n.length-i)*w*.25+20,y=h*.22,a=78,b=h*.56,e=.1*b,q=(x0,y0,x1,y1)=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};const Q=SG[+d],u=5;
   const z={a:[x+e+u,y,x+a+e-u,y],g:[x+e/2+u,y+b/2,x+a+e/2-u,y+b/2],d:[x+u,y+b,x+a-u,y+b],f:[x+e,y+u,x+e/2,y+b/2-u],b:[x+a+e,y+u,x+a+e/2,y+b/2-u],e:[x+e/2,y+b/2+u,x,y+b-u],c:[x+a+e/2,y+b/2+u,x+a,y+b-u]};for(const t of Q)q(...z[t])})});at(g,sc,0,0,.45);P('did',g,3.4)}
 const ds=(n,w,male)=>{const g=L.dsub(w,n,male);g.remove(g.children[0]);return g};
 {const g=k.group(F,m(X(761.25)),m(Y(103.5)),-m(.6));g.add(ds(9,16.9,0));P('rs232',g,3.6);lb('RS232',761.25,122)}
 {const g=k.group(F,m(X(831)),m(Y(104.25)),0);g.add(k.ext(shp(rr(0,0,12.6,11.8,.4),[[[-4.3,-3.8],[4.3,-3.8],[4.3,2],[2.6,3.9],[-2.6,3.9],[-4.3,2]]]),m(.7),steel('#d8d4ca'),m(.1)));at(g,k.box(m(9.4),m(8.6),m(.1),flat('#050607')),0,0,.12);at(g,k.box(m(5.4),m(2.7),m(.55),mat('#e9e8e2')),0,0,.35);P('usb',g,2.8);lb('USB',831,122)}
 {const g=G();led(g,'usb',856,104.25);line(F,X(845.5),Y(104.25),X(852),Y(104.25),.4,WH,.06);P('usbled',g,2.4)}
 /* ---- case: an upper and a lower half ---- */
 at(A,k.box(m(BW-8),m(H-5),m(D-12),flat('#06070a')),0,0,-1);
 for(const s of [1,-1]){const t=k.box(m(BW-1),m(1.2),m(D-4),mat('#1e263d',{roughness:1,metalness:0,envMapIntensity:.02}));at(A,t,0,s*(H/2-.8),-1.5)}
 for(const s of [-1,1]){const g=k.group(A,m(s>0?BW/2-1.3:-BW/2),0,0),v=G(A);for(const h of [0,1]){const y0=h?-H/2+.4:-.75,y1=h?-1.05:H/2-.4,sl=[];for(const d of [41,157])for(const c of h?[-6.5,-11.7,-17.4]:[15.4,9.8,4.6])sl.push(rr(D/2-d,c,25,3.2,.9));const o=k.ext(shp([[-D/2+3,y0],[D/2,y0],[D/2,y1],[-D/2+3,y1]],sl),m(1.3),paint(),0);const q=k.group(g,0,0,0);q.rotation.y=Math.PI/2;q.add(o)}
  for(const d of [41,157])for(const c of [15.4,9.8,4.6,-6.5,-11.7,-17.4])at(v,k.box(m(.2),m(3),m(24.6),flat('#05060a')),s*(BW/2-1.6),c,-D/2+d);if(s>0)k.part('vent',v,{n:[1,0,0],zoom:12})}
 /* ---- rear ---- */
 const R=(t,x,y,h=1.75,o={})=>txt(B,t,x-219,y,h,{color:WH,z:.1,...o}),rp=(i,o,x,y,z=4)=>{const g=k.group(B,m(x-219),m(y),0);g.add(o);k.part(i,g,{n:[0,0,1],zoom:z});return g},rl=(x0,y0,x1,y1,w=.3,c=SEAM)=>line(B,x0-219,y0,x1-219,y1,w,c,.05);
 at(B,k.ext(shp(rr(0,0,BW-.6,H-.4,.4)),m(1.4),paint(),0),0,0,-1.4);
 for(const x of [15.9,421.4])rl(x,-21.4,x,21.4);rl(0,-.9,15.9,-.9,.35);rl(421.4,-.9,438,-.9,.35);
 for(const x of [8.1,429.5])for(const y of [7.9,-7.9])cs(B,x-219,y,0,2.4);
 for(const x of [137.7,299.6])for(const s of [1,-1]){cs(B,x-219,s*17.7,0,2.3);rl(x-4,s*21.4,x-4,s*13.6);rl(x+4,s*21.4,x+4,s*13.6);rl(x-4,s*13.6,x+4,s*13.6)}
 rl(141.7,-13.6,141.7,13.6);rl(303.6,-13.6,303.6,13.6);
 rp('aux',ds(9,16.9,0),38,9.7,3.6);R('RS485/GPIO',38,1.8);
 {const g=G(B);ink(g,rr(75.9-219,10,30.2,5,.5),WH,.05,[rr(75.9-219,10,29.5,4.3,.3)]);txt(g,'Class 1 Laser Product',75.9-219,10,1.5,{color:WH,z:.1})}
 R('WORDCLOCK',113.9,18.5,1.6);const bn=()=>{const g=L.bnc();g.scale.set(.76,.76,1);return g};rp('wcout',bn(),104.4,9.6,4);rp('wcin',bn(),123.4,9.6,4);R('OUT',104.4,1.5,1.7);R('IN',123.4,1.5,1.7);
 {const g=G(B),l=(a,b,c,d)=>line(g,a-219,b,c-219,d,.3,WH,.07);l(130,9.4,137.8,9.4);l(137.8,9.4,137.8,7.4);ink(g,rr(137.8-219,3.2,4.7,8.4,.2),WH,.06,[rr(137.8-219,3.2,4.1,7.8,.1)]);const t=k.text('75Ω',{h:m(2.9),color:WH,w:600});t.rotation.z=Math.PI/2;at(g,t,137.8-219,3.2,.1);l(137.8,-1,137.8,-3.6);l(135.5,-3.6,140.1,-3.6);k.part('term',g,{n:[0,0,1],zoom:3})}
 const rj=(w,h)=>L.rj(0,{w,h,d:.8,y:.6});
 [['lan1',28.5,'LAN 1'],['lan2',47.5,'LAN 2'],['sane1',104.5,'SANE 1'],['sane2',123.5,'SANE 2']].forEach(([i,x,t])=>{rp(i,rj(16.9,14.2),x,-8.4,3.4);R(t,x,-17.9)});
 [['link1',66.4,'LINK 1'],['link2',85.2,'LINK 2']].forEach(([i,x,t])=>{const g=new T.Group;g.add(k.ext(shp(rr(0,0,15.6,10.4,.5)),m(3),steel('#b9b6ad'),m(.2)));for(const s of [-1,1]){at(g,k.box(m(5.2),m(5.8),m(.1),flat('#050607')),s*3.1,-1.1,3.25);at(g,k.box(m(3),m(2),m(.1),flat('#050607')),s*3.1,2.7,3.25);at(g,turn([[1.6,0],[1.6,.5],[.7,.55],[.6,.1],[0,.1]],mat('#dcdad2'),24),s*3.1,-1.3,3.28)}rp(i,g,x,-10.6,3.2);R(t,x,-17.9)});
 if(ln){const Yr=p8?[10,-8.9]:[-8.9];[['aout',181.8,1,'AUDIO OUT / GPO'],['ain',255.9,0,'AUDIO IN / GPI']].forEach(([i,x,male,t])=>{const g=k.group(B,0,0,0);Yr.forEach(y=>{at(g,ds(37,55.4,male),x-219,y,0)});k.part(i,g,{n:[0,0,1],zoom:p8?6:5.4});Yr.forEach(y=>R(p8&&y>0?'5-8':'1-4',x,y+7.7,1.8));R(t,x,-17.9)})}
 else for(const [i,x0,t,c] of [['panel',159.2,'TO PANEL',182.8],['matrix',231.2,'TO MATRIX',254.9]]){const g=k.group(B,0,0,0);for(const r of p8?[1,0]:[0]){const y=r?9.6:-8.5;at(g,k.box(m(64.4),m(14.4),m(.7),steel('#bdbab1')),c-219,y,.35);for(let j=0;j<4;j++){at(g,L.rj(1,{w:15.2,h:13.8,d:1,y:-.4}),x0+j*15.73-219,y,.2);R(String((r?8:4)-j),x0+j*15.73,y+(r?9.1:9),1.5)}}k.part(i,g,{n:[0,0,1],zoom:p8?6:5.4});R(t,c,-17.9)}
 {const g=k.group(B,0,0,0);for(const y of p8?[8.4,-.2,-8.7]:[4.2,-4.3]){at(g,k.box(m(15.6),m(5.6),m(.15),mat('#eceeee',{roughness:.8})),299.6-219,y,.1)}k.part('label',g,{n:[0,0,1],zoom:3.4})}
 [['ac2',336.8,'POWER 2'],['ac1',386.6,'POWER 1']].forEach(([i,x,t])=>{const g=L.iec(0,Math.PI);rp(i,g,x,0,4);R(t,x,18.5,2);R('100-240V~ 40VA 50/60Hz',x,14.9,1.3)});
 for(const x of [316.7,356.6,366.6,406.4])at(B,L.hex(3.2,5.5),x-219,0,0);
 R('WWW.CLEARCOM.COM',336.8,-14.9,1.45);R('MADE IN GERMANY',336.8,-18.1,1.45);{ink(B,rr(386.8-219,-16.4,31.6,6,.2),WH,.05,[rr(386.8-219,-16.4,31,5.4,.1)])}
}
