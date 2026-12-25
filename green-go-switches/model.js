/* Green-GO switches SW5, SW6, SW8.1, SW18GBX and the BC6 battery charger. 1 unit = 20 mm.
   Shape and places: Green-GO's technical drawings PRO-GGO-SW6, -SW81, -SW18GBX and -BC6 (read from the lines in the PDF, in mm). The SW5 has no drawing: measured from the front photo in its data sheet, with the sizes from the manual. Colours and printing: the maker's photos. */
function buildSW(k,id){
 const H=HL(k,1/20),P=GGP(k,H),m=H.m,Pi=Math.PI,root=H.group(null),ni=()=>k.mat('#b4b0a6',{metalness:.9,roughness:.28}),WH='#c9cfd1',blk='#040505';
 const glow=c=>new k.T.MeshBasicMaterial({color:c,toneMapped:false}),off='#1b1e1f';
 /* etherCON socket with bright ring and PUSH latch. sc: its two screws */
 const eth=(f,x,y,part,o={})=>{const g=H.group(f,x,y,0),e=H.group(g);e.add(H.ring(11.8,10.5,2.4,ni()));e.add(H.ring(10.5,9.2,1.6,k.mat('#0b0c0d',{roughness:.5})));e.add(H.cyl(9.3,.1,blk));e.add(H.cyl(7.9,.5,k.mat('#101213',{roughness:.6})));
  H.put(e,H.box(12.2,7.6,.35,.3,'#000000',.05),0,-.2,.4);H.put(e,H.box(5.8,3,.35,.3,'#000000',.05),0,-5.2,.4);for(let i=0;i<8;i++)H.put(e,k.box(m(.42),m(2.6),m(.2),H.gold()),(i-3.5)*1.02,1.9,.86);for(const s of [-1,1])H.put(e,H.box(1.2,3.8,.8,.2,ni(),.1),s*6.9,-.2,.4);
  H.put(e,H.box(11.2,5,1.7,2.3,ni(),.4),0,14.2,.3);H.put(e,H.box(5.4,3,1.5,.4,ni(),.2),0,11.4,.2);H.put(e,H.text('PUSH',1.7,'#55524b',{w:600}),0,13.5,2.05);
  if(o.sc!==0)for(const [a,b] of [[-10,10],[10,-10]])H.put(g,P.phil(2.8,2),a,b,0);k.part(part,e,{zoom:o.zoom||5,n:[0,0,1]});return g};
 /* powerCON TRUE1: male inlet (three contacts) and female outlet (ring with three ribs) */
 const inlet=(f,x,y,part)=>{const g=H.group(f,x,y,0),d=k.mat('#1a1d1f',{roughness:.5});g.add(H.ring(12.2,9.9,3.2,d));g.add(H.cyl(9.9,.1,'#000000'));for(const a of [38,142,270]){const b=H.box(.9,3.4,2.2,.2,ni(),.1),t=a*Pi/180;b.rotation.z=t;H.put(g,b,5.3*Math.cos(t),5.3*Math.sin(t),.1)}for(const a of [0,180,90]){const b=H.box(a==90?5.4:2.2,a==90?2:1.6,.4,.2,a==90?ni():'#000000',.05);H.put(g,b,a==90?0:(a?-10.6:10.6),a==90?10.4:0,3.1)}k.part(part,g,{zoom:4.4,n:[0,0,1]});return g};
 const outlet=(f,x,y,part)=>{const g=H.group(f,x,y,0),d=k.mat('#1a1d1f',{roughness:.5});g.add(H.ring(13.9,11.2,3.4,d));g.add(H.cyl(11.2,.1,'#000000'));g.add(H.ring(8.7,7.1,3,d));g.add(H.ring(3.4,2.3,3,d));for(const a of [97,217,337]){const b=H.box(4,.9,2.9,.2,d,.1),t=a*Pi/180;b.rotation.z=t;H.put(g,b,5.2*Math.cos(t),5.2*Math.sin(t),0)}H.put(g,H.box(5.6,1.9,.4,.2,ni(),.05),0,12.3,3.3);k.part(part,g,{zoom:4.4,n:[0,0,1]});return g};
 const lamp=(f,x,y,part,c,r=1.5)=>{const g=H.group(f,x,y,0);g.add(H.cyl(r,.5,c?glow(c):k.mat(off,{roughness:.35})));if(part)k.part(part,g,{zoom:3.4,n:[0,0,1]});return g};
 const lab=(f,t,x,y,h=2.2,w=600)=>H.put(f,H.text(t,h,WH,{w}),x,y,.04);
 const badge=(f,x,t)=>k.part('logo',P.badge(f,x,0,t),{zoom:6,n:[0,0,1]});

 if(id=='sw18'){
  P.rack(root,165,153,[[18,16],[18,-16],[53,16],[53,-16],[143,16],[143,0],[143,-16]],'ears');
  const f=H.group(root,0,0,82.5);badge(f,-181,'switchGB 18');
  const c=['#19e04a','#2f7bff','#ff2a1f','#2f7bff','#19e04a','#19e04a','#19e04a','#19e04a'],L=H.group(f);
  for(let i=0;i<8;i++){const x=-136.2+30*i;eth(f,x,0,'p'+(i+1),{sc:0});H.put(L,H.plate(H.rr(4.9,9.2,2.4),.05,k.mat('#0c0e0f',{roughness:.6}),.01),x-13,-9.6,0);lamp(L,x-13,-7.3,null,c[i]);lab(L,String(i+1),x-13,-12.2,2.2)}
  k.part('leds',L,{zoom:8,n:[0,0,1],at:[m(-149.2),m(-7.3),m(1)]});
  {const g=H.group(f,144,0,0);g.add(H.box(44,33,.35,2,k.mat('#020303',{roughness:.12}),.1));H.put(g,k.screen(m(42.6),m(31.6),800,swHome),0,0,.4);k.part('lcd',g,{zoom:4.6,n:[0,0,1]})}
  P.knob(f,188,0);for(const x of [112,196])for(const y of [15,-15])P.flush(f,x,y);
  const B=H.face(root,'right',0,0,82.5-4-153);for(const x of [91.5,-88.5])H.put(B,P.phil(2.8,.8),x,17,0);
  inlet(B,-198.8,0,'inlet');outlet(B,-170.7,0,'outlet');for(const [x,y] of [[-208.8,12.4],[-208.8,-12.4],[-158.8,12.4],[-158.8,-12.4]])H.put(B,P.phil(2.8,2),x,y,0);H.put(B,H.cyl(2.2,.5,k.mat('#c98a05',{roughness:.4})),-187.5,11.5,0);lab(B,'100-230 Vac',-184.7,17.6,2.4,700);
  const fan=(x,part)=>{const g=H.group(B,x,0,0);for(let i=0;i<28;i++){const a=i/28*2*Pi,h=2*Pi/28*.31;const pt=(r,t)=>[r*Math.cos(t),r*Math.sin(t)];g.add(H.plate(H.ccw([pt(10.2,a-h),pt(17.5,a-h),pt(17.5,a+h),pt(10.2,a+h)]),.05,'#000000',.01))}for(const a of [-16,16])for(const b of [-16,16])H.put(g,P.phil(3,2),a,b,0);k.part(part,g,{zoom:5,n:[0,0,1]})};
  fan(-133.8,'fans');fan(196.3,'fan2');
  for(let i=0;i<8;i++){const x=-73.8+30*i;eth(B,x,0,'p'+(i+9));lab(B,String(i+9),x-13.2,-10.8,2.3)}
  [[-103.7,'sfpa'],[166.3,'sfpb']].forEach(([x,p])=>{const g=H.group(B,x,-7.9,0);g.add(H.plate(H.rr(15.5,11.4,.6),1.2,ni(),.15,[H.rr(14,9.7,.3)]));g.add(H.plate(H.rr(14,9.7,.3),.1,'#000000',.02));k.part(p,g,{zoom:4,n:[0,0,1]})});
 }
 if(id=='sw81'){
  P.rack(root,165,153,[[18,16],[18,-16],[53,16],[53,-16],[143,16],[143,0],[143,-16]],'ears');
  const f=H.group(root,0,0,82.5);badge(f,-177.3,'Switch 8.1');const L=H.group(f);
  for(let i=0;i<8;i++){const x=-135+30*i;eth(f,x,0,'p'+(i+1),{sc:0});lamp(L,x-13,-7.5);lab(L,'Port '+(i+1),x-13.5,-13.6,2.3)}
  lamp(L,92.4,-7.5);lab(L,'Port 9',92.4,-13.6,2.3);k.part('leds',L,{zoom:8,n:[0,0,1],at:[m(-148),m(-7.5),m(1)]});
  H.put(f,H.cyl(1.2,.05,'#000000'),105,-8.6,0);const pw=H.group(f);lamp(pw,117.6,-7.5,null,'#cfe600');lab(pw,'Power',117.6,-13.6,2.3);k.part('pwr',pw,{zoom:4,n:[0,0,1],at:[m(117.6),m(-7.5),m(1)]});
  const B=H.face(root,'right',0,0,82.5-4-153);for(const x of [90,-90])H.put(B,P.phil(2.8,.8),x,17,0);
  eth(B,159,0,'p9');{inlet(B,-198,0,'inlet');for(const s of [[9.5,-12],[-9.5,12]])H.put(B,P.phil(3,1.6),-198+s[0],s[1],0)}
 }
 if(id=='bc6'){
  P.rack(root,110,99,[[17,16],[17,-16],[87,16],[87,-16]],'ears');
  const f=H.group(root,0,0,55),bats=H.group(f);badge(f,-177.2,'6-way Charger');
  for(let i=0;i<6;i++){const x=-121.7+58*i,g=H.group(f,x,0,0),d=()=>k.mat('#0a0b0c',{roughness:.55});
   g.add((()=>{const q=H.plate(H.rr(43,24,4,0,2),.8,d(),.3,[H.rr(38,14.4,2.4,0,4.5)]);return q})());H.put(g,H.plate(H.rr(41,17,3.4,0,0),1.5,d(),.4,[H.rr(37.4,13.8,2.2)]),0,4.5,0);H.put(g,H.plate(H.rr(37.6,14,2.2),.05,'#000000',.01),0,4.5,.05);
   for(let j=0;j<5;j++)H.put(g,H.box(1.45,2.7,.4,.2,H.gold(),.1),(j-2)*2.5,3.1,.12);k.part('slot'+(i+1),g,{zoom:4,n:[0,0,1]});
   const on=[0,1,2,5].includes(i);lamp(f,x-15,-7.4,'led'+(i+1),[0,1,5].includes(i)?'#ff5a48':'#b9c400').position.z=m(.7);
   if(on){const b=H.group(bats,x,4.5,.2),bm=()=>k.mat('#08090a',{roughness:.6});b.add(H.box(36.6,13,.6,1.6,bm(),.2));H.put(b,H.box(28,11.6,.5,.8,k.mat('#0b0c0d',{roughness:.6}),.2),0,0,.5);H.put(b,H.cyl(6,.7,k.mat('#08090a',{roughness:.5})),0,0,.8);const r=H.box(1.8,11,1.5,.6,k.mat('#101213',{roughness:.5}),.3);H.put(b,r,0,0,1.3)}}
  k.part('batt',bats,{zoom:6,n:[0,0,1],at:[m(-121.7),m(4.5),m(2)]});k.extra('batt',bats);
  const B=H.face(root,'right',0,0,55-4-99);for(const x of [180,0,-180])H.put(B,P.phil(2.8,.8),x,16,0);{const g=H.group(B,-193.3,0,0);P.dc(g);k.part('dc',g,{zoom:4,n:[0,0,1]})}
 }
 if(id=='sw5'){
  const gr=()=>k.mat('#012a0b',{roughness:.8}),arc=(cx,cy,r,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Pi/180;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
  const out=[[100,-15],...arc(94,16,6,0,90),...arc(-94,16,6,90,180),[-100,-15]],inn=[[-98.4,-15],...arc(-94,16,4.4,180,90),...arc(94,16,4.4,90,0),[98.4,-15]],shell=H.group(root);
  H.put(shell,H.plate([...out,...inn],150,gr(),.3),0,0,-75);
  const foot=[[-100,-15],...arc(-94,-16,6,180,270),[-73,-22],[-71,-20.6],...arc(-94,-16,4.4,270,180),[-98.4,-15]];for(const z of [-75,50])for(const s of [-1,1])H.put(shell,H.plate(H.ccw(foot.map(([x,y])=>[x*-s,y])),25,gr(),.3),0,0,z);
  for(const s of [-1,1]){const f=H.face(shell,s<0?'front':'rear',s*100,0,0);for(const z of [-65,65])H.put(f,P.phil(2.8,1.4),z,-4,0)}
  k.part('case',shell,{zoom:12,n:[0,1,0],at:[m(60),m(22),0]});
  root.add(H.box(195.5,38.6,144,2,P.bd(),.3).translateZ(m(-72)).translateY(m(1)));
  const f=H.group(root,0,0,72);
  {const g=H.group(f);H.put(g,H.plate(H.ccw([[-96,11.4],[-47.4,17.8],[-86.3,-10.8],[-84,2]]),.05,P.ink('#d9dedf'),.01),0,0,.02);const t=H.text('GREEN',4.7,'#0a0b0c',{w:500});t.rotation.z=.64;H.put(g,t,-71.8,5.9,.1);H.put(g,H.text('GO',7.4,'#e6eaeb',{w:800}),-58.8,-.4,.04);H.put(g,H.text('COMMUNICATION',2.5,'#e6eaeb',{w:700}),-64.6,-7.6,.04);H.put(g,H.text('Switch 5 POE',2.5,'#e6eaeb',{w:700}),-74.6,-13.7,.04);k.part('logo',g,{zoom:6,n:[0,0,1],at:[m(-75),m(4),0]})}
  {const g=H.group(f);lamp(g,-38.6,-11.4,null,'#cfe600',1.6);H.put(g,H.text('ON',2.3,'#e6eaeb',{w:700}),-36.2,-7.9,.04);H.put(g,H.cyl(.9,.05,'#000000'),-38.6,-5.4,0);k.part('pwr',g,{zoom:4,n:[0,0,1],at:[m(-38.6),m(-11.4),m(1)]})}
  const L=H.group(f);for(let i=0;i<5;i++){const x=-23.1+25*i;eth(f,x,2.9,'p'+(i+1));lamp(L,x+9.1,-11.4,null,'#e09a00',1.6);H.put(f,H.text('PORT '+(i+1),2.3,'#e6eaeb',{w:700}),x-.3,-11,.04);if(i<4)H.put(f,H.text('Powered',1.8,'#e6eaeb',{w:600}),x-.3,-14.8,.04)}
  k.part('leds',L,{zoom:7,n:[0,0,1],at:[m(-14),m(-11.4),m(1)]});
 }
 if(id=='sw6'){
  const bm=P.bd,flat=(pts,d,mt,b,holes)=>{const g=k.T?new k.T.Group:H.group(null);const o=H.plate(H.ccw(pts),d,mt,b,holes);g.add(o);g.rotation.x=-Pi/2;return g};
  /* body from above, front = +z */
  const body=[[-82,55],[-74,55],[-68,52],[68,52],[74,55],[82,55],[82,34.3],[72,23.7],[72,-23.7],[82,-34.4],[82,-43],[85,-49],[85,-55],[8.1,-55],[2,-52],[-68,-52],[-74,-55],[-85,-55],[-85,-31.3],[-82,-25]].map(([x,z])=>[x,-z]);
  H.put(root,flat(body,42,bm(),.1),0,-21,0);
  const slot=H.rr(10.5,52.5,5.2,79.6,0),lbl=H.rr(117,87,2.5,-1.5,0),feet=[[73.5,43.6],[-73.5,43.6],[73.5,-43.6],[-73.5,-43.6]],pl=H.rr(180,120,7.5,0,0,8);
  const cs=H.group(root);H.put(cs,flat(pl,4.4,bm(),.9,[slot]),0,21,0);H.put(cs,flat(H.rr(178.4,118.4,6.8,0,0,8),.6,bm(),.1,[slot,lbl,...feet.map(([x,y])=>H.circ(10.25,x,y,40))]),0,25.4,0);H.put(cs,flat(pl,5,bm(),1,[slot]),0,-26,0);
  const top=H.face(root,'top',0,25.42,0);for(const [x,y] of feet)H.put(top,P.phil(2.8,.5,'#15181a'),x,y,0);
  k.part('case',cs,{zoom:14,n:[0,1,0],at:[m(-82),m(26),m(20)]});
  {const h=H.group(root);const r=H.plate(H.rr(11.6,53.6,5.7),.12,k.mat('#0c0e0f',{roughness:.6}),.03,[H.rr(10.5,52.5,5.2)]);r.rotation.x=-Pi/2;H.put(h,r,79.6,26,0);k.part('handle',h,{zoom:9,n:[.3,1,0],at:[m(79.6),m(26),0]})}
  {const s=k.screen(m(116.6),m(86.6),1700,sw6Label);k.part('label',H.put(top,s,-1.5,0,.06),{zoom:9,n:[0,0,1]})}
  const bt=H.face(root,'bottom',0,-26,0);for(const [x,y] of feet)H.put(bt,H.lathe([[0,2],[8.8,2],[9.8,1.6],[10.25,0]],k.mat('#0c0d0e',{roughness:.9}),40),x,y,0);H.put(bt,H.plate(H.rr(25.5,50.5,3),.1,k.mat('#0c0e0f',{roughness:.6}),.03),-67.3,0,0);H.put(bt,H.plate(H.rr(13.5,37,2),.1,k.mat('#0c0e0f',{roughness:.6}),.03),63.2,-1,0);
  const f=H.group(root,0,0,52);for(let i=0;i<4;i++){eth(f,-47+28*i,-1.3,'p'+(i+1));lamp(f,-59.9+28*i,-10.5,'l'+(i+1))}
  lamp(f,52.1,-10.5,'stled');{const g=H.group(f,58.5,-10.4,0);g.add(H.ring(3.4,3,.2,k.mat('#0c0e0f')));g.add(H.lathe([[0,4.1],[2.3,4.05],[2.75,3.7],[2.9,0]],k.mat('#0b0c0d',{roughness:.5}),32));k.part('btn',g,{press:.08,zoom:3.6,n:[0,0,1]})}
  const B=H.face(root,'right',0,0,-52);[[19,5],[47,6]].forEach(([x,n])=>{eth(B,x,-1.3,'p'+n);lamp(B,x-13.1,-10.6,'l'+n)});
  const C=H.face(root,'right',0,0,-55);inlet(C,-55,0,'inlet');outlet(C,-27,0,'outlet');for(const [x,y] of [[-64.7,-11.7],[-14.7,-11.7],[-64.7,12],[-14.7,12]])H.put(C,P.phil(2.8,2.4),x,y,0);H.put(C,H.cyl(2.2,.5,k.mat('#101213',{roughness:.5})),-42.7,11.6,0);
  const lf=H.face(root,'front',-82,0,0);{const g=H.group(lf,0,1.6,0);g.add(H.ring(8,5,4.4,k.mat('#9aa0a2',{metalness:.85,roughness:.35})));g.add(H.cyl(5,.1,'#000000'));k.part('m10',g,{zoom:5,n:[0,0,1]})}for(const y of [12,-12])H.put(lf,P.phil(2.8,2.4),-21,y,0);
  const rt=H.face(root,'rear',82,0,0);for(const y of [12,-12])H.put(rt,P.phil(2.8,2.4),39,y,0);H.put(H.face(root,'rear',72,0,0),H.cyl(1.5,.06,'#000000'),0,0,0);
  const sf=H.group(root),hole=(q,x)=>{for(const y of [19.6,-19.6])H.put(q,H.box(12.5,2.6,.12,.3,'#000000',.02),x,y,0)};const s1=H.group(lf),s2=H.group(rt),s3=H.group(C);hole(s1,43.5);hole(s2,-43.5);hole(s3,-73.6);
  k.part('safe',s2,{zoom:6,n:[0,0,1],at:[m(-43.5),m(19.6),0]});
 }
 return root}
/* home screen of the SW18GBX, after the photo in the manual: port numbers above, a coloured field below */
function swHome(c,W,H){const u=W/80;c.fillStyle='#050a1c';c.fillRect(0,0,W,H);c.fillStyle='#e8ecff';c.font=`600 ${5*u}px Arial`;c.textAlign='left';c.textBaseline='middle';c.fillText('switchGBx',2*u,4.2*u);
 const g='#19e01c',b='#1230ff',col=[g,'#35d2f5','#f0200f',b,g,g,g,g,g,b,b,b,'#e2f01a','#e2f01a','#e2f01a','#e2f01a'],w=9.8*u;c.textAlign='center';
 col.forEach((q,i)=>{const x=.8*u+(i%8)*w,y=(9+(i>7?19:0))*u;c.fillStyle=q;c.fillRect(x,y,w-.35*u,18.4*u);c.fillStyle='#050a1c';c.fillRect(x+1*u,y+1*u,w-2.4*u,6.6*u);c.fillStyle='#ffffff';c.font=`700 ${5.4*u}px Arial`;c.fillText(String(i+1),x+w/2-.2*u,y+4.5*u);c.fillStyle='rgba(0,0,0,.6)';c.fillRect(x+w/2-1.2*u,y+12.4*u,2*u,.8*u)});
 [0,1].forEach(i=>{const x=(.8+i*39.2)*u,y=47*u;c.fillStyle='#a9c4ff';c.fillRect(x,y,38.8*u,9.4*u);c.fillStyle='#050a1c';c.fillRect(x+.8*u,y+1*u,8*u,7.4*u);c.fillStyle='#ffffff';c.font=`700 ${5.4*u}px Arial`;c.fillText('X'+(i+1),x+4.8*u,y+4.9*u);c.fillStyle='rgba(0,0,0,.6)';c.fillRect(x+17*u,y+4.2*u,2*u,.8*u)})}
/* label on top of the SW6. Units: mm from the top left corner, 117 x 87 */
function sw6Label(c,W,H){const s=W/117;c.setTransform(s,0,0,s,0,0);c.fillStyle='#16191b';c.fillRect(0,0,117,87);c.fillStyle='#05923f';c.beginPath();c.moveTo(0,0);c.lineTo(22.6,0);c.lineTo(83.2,87);c.lineTo(0,87);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(28.3,53.6);c.lineTo(53.2,62.2);c.lineTo(46.4,66.3);c.lineTo(46.2,74);c.fill();
 const t=(q,x,y,h,o={})=>{c.save();c.translate(x,y);c.rotate((o.a||0)*Math.PI/180);c.font=`${o.st||''} ${o.w||600} ${h/.72}px Lato, "Barlow", Arial`;c.fillStyle=o.c||'#fff';c.textAlign=o.al||'left';c.textBaseline='alphabetic';const w=c.measureText(q).width;if(o.len)c.scale(o.len/w,1);c.fillText(q,0,0);c.restore()};
 t('GREEN-GO',43.6,51.8,7.4,{a:-123.7,w:800,len:40.5});t('Switch 6',41.2,34.6,4.8,{a:-124.8,w:400,st:'italic',len:24.6});
 [['PORT 1',5.5],['PORT 2',32.9],['PORT 3',60.2],['PORT 4',87.6]].forEach(([q,x])=>t(q,x,85,3.2,{len:13.9}));[['PORT 6',19],['PORT 5',46.3],['POWER',105.4]].forEach(([q,x])=>t(q,x,1.9,3.2,{a:180,len:13.7}));
 const v=(q,x,y,len,h=2.2,w=400)=>t(q,x,y,h,{a:-90,w,len});v('Link',76.4,56.9,6.4,2.5,600);v('PoE',76.4,33,5.4,2.5,600);v('1000',79.6,57.3,4.8);v('Mbps',79.6,47,6.7);v('100/10 Mbps',82.9,57.3,17);v('PoE+',79.6,33,5.9);v('PoE',82.9,33,4.6);v('Fault',86,33,6);v('PTPv2 Transparent Clock',101.2,59.5,32);v('Hold button to check PoE status.',111.4,60.7,34.5,2);v('Double-press to toggle LEDs.',114.4,58.6,30.6,2);v('STATUS',113.2,82.2,8.9,2.4,600);
 [[78.4,59.2,'#0a9a4b'],[81.7,59.2,'#f2a91e'],[78.2,35.4,'#19a7e0'],[81.5,35.4,'#3a3f9c'],[84.8,35.4,'#e8372c']].forEach(([x,y,q])=>{c.fillStyle=q;c.beginPath();c.arc(x,y,.95,0,7);c.fill()});c.strokeStyle='#c9cfd1';c.lineWidth=.25;c.beginPath();c.moveTo(77,38.1);c.lineTo(86.5,38.1);c.moveTo(112.4,82.8);c.lineTo(112.4,87);c.stroke();c.setTransform(1,0,0,1,0,0)}
