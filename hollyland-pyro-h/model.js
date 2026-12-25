/* Hollyland Pyro H transmitter and receiver, 109 x 62.3 x 33.4 mm without antennas (quick guide, PDF p. 17). Measured from the six views on PDF p. 9 and 10 (0.1516 mm per pixel):
   front centre x 531, back centre x 1749.5, right side centre x 1114, left side centre x 160.5, y 758.5 is the middle. Colours, printing and antennas: product photos. 1 unit = 11 mm. */
function pyroHScreen(tx){return (c,W,H)=>{const q=W/229,h=v=>v*H/367,R=(x,y,w,z,f)=>{c.fillStyle=f;c.fillRect(x*q,h(y),w*q,h(z))},F=(t,x,y,s,f,al='center',b='')=>{c.fillStyle=f;c.font=b+' '+s*q+'px "Courier New",monospace';c.textAlign=al;c.fillText(t,x*q,h(y))};
 R(0,0,229,367,'#050505');R(0,131,229,107,'#f2f4f4');R(10,8,40,40,'#f2f4f4');F('A',30,39,40,'#050505','center','700');
 if(tx){R(64,8,40,40,'#f2f4f4');F('4',84,41,40,'#050505','center','700')}else{F('2',72,28,24,'#f2f4f4');[[66,8],[78,16],[90,28],[102,38]].forEach(([x,z])=>R(x,48-z,7,z,'#f2f4f4'))}
 R(126,20,28,28,'#f2f4f4');R(131,8,18,12,'#f2f4f4');R(134,11,4,5,'#050505');R(142,11,4,5,'#050505');R(172,15,40,25,'#f2f4f4');R(212,20,4,15,'#f2f4f4');
 F('4k30',103,113,32,'#f2f4f4');c.fillStyle='#050505';c.font='700 '+76*q+'px Arial,sans-serif';c.textAlign='center';c.fillText('CH8',114*q,h(212));F('HLD_1234567',114,279,27,'#f2f4f4');R(10,315,40,34,'#f2f4f4');F('HD',30,341,28,'#050505','center','700');R(18,353,24,4,'#f2f4f4');R(172,319,44,34,'#f2f4f4');F('R4',194,345,28,'#050505','center','700')}}
function buildPyroH(k,id){
 const H=HL(k,1/11),T=k.T,m=H.m,S=.1516,tx=id=='tx',root=H.group(null),Pi=Math.PI,X=x=>(x-531)*S,Y=y=>(758.5-y)*S,B=x=>(x-1749.5)*S,Z=x=>(1114-x)*S,P=(a,f=X)=>H.ccw(a.map(([x,y])=>[f(x),Y(y)]));
 const bd=()=>k.mat('#141b19',{roughness:.6}),dk=()=>k.mat('#0d1110',{roughness:.7}),lug=()=>k.mat('#1a2220',{roughness:.55}),blk='#050606',ink='#c3c8c6',mir=a=>a.map(([x,y])=>[1062-x,y]);
 const L=[[325,478],[325,543],[335,557],[335,1035],[325,1048],[325,1060],[382,1118]],O=P([...L,...mir(L).reverse(),[680,419],[586,419],[567,429],[495,429],[476,419],[382,419]]);
 const inn=(dx,dy)=>O.map(([x,y])=>[x*(1-dx/31.2),y*(1-dy/54.5)]);
 root.add(H.loft([[-13.2,inn(7,5)],[-12.1,inn(5.2,2.5)],[-10.6,inn(3.8,.6)],[-7.6,O],[6.8,O],[11,inn(3.8,.6)],[12.1,inn(5,2.6)]],bd())[0]);
 /* front: two raised halves, strip between them, centre plate */
 {const W=[[349,490],[386,449],[440,449],[502,486],[502,572],[515,585],[515,945],[502,958],[502,1040],[440,1089],[386,1089],[349,1047]];for(const w of [W,mir(W)]){const p=P(w);H.put(root,H.loft([[-1.4,p],[0,p],[1.3,H.inset(p,1.7)]],bd())[0],0,0,11.9)}
  const f=H.group(root,0,0,12.1),oc=P([[487,611],[576,611],[598,634],[598,904],[576,927],[487,927],[465,904],[465,634]]);H.put(f,H.plate(oc,1.5,lug(),.3),0,0,0);for(const sg of [[[516,695],[561,716],[561,846]],[[551,889],[506,866],[506,735]]])for(let i=0;i<2;i++){const [a,b]=[sg[i],sg[i+1]];H.put(f,H.capsule(X(a[0]),Y(a[1]),X(b[0]),Y(b[1]),.16,.04,ink),0,0,1.5);f.children[f.children.length-1].position.set(m((X(a[0])+X(b[0]))/2),m((Y(a[1])+Y(b[1]))/2),m(1.5))}
  const g=H.group(f);for(const y of [650,888]){H.put(g,H.ring(1.55,1.1,.12,'#343c3a'),0,Y(y),1.5);H.put(g,H.cyl(1.1,.05,'#000000'),0,Y(y),1.52)}k.part('mount',g,{zoom:8,n:[0,0,1]});
  const b=H.group(f,0,Y(989.5));b.add(H.box(58*S,58*S,1,1.4,'#0a0b0b',.25));H.put(b,H.box(50*S,50*S,.2,1,k.mat(tx?'#6d0d18':'#0d3f8e',{roughness:.5}),.06),0,0,.95);H.put(b,H.text('4K',3.6,'#f0f2f2',{w:700}),0,0,1.2);k.part('badge',b,{zoom:7,n:[0,0,1]})}
 const scr=(p,x,y,z)=>{const g=H.group(p,x,y,z);g.add(H.ring(2.6,1.9,.35,dk()));g.add(H.cyl(1.9,.3,k.mat('#23292a',{metalness:.6,roughness:.4})));H.put(g,H.cyl(1,.05,'#000000',{seg:6}),0,0,.3)};for(const x of [406,656])for(const y of [482,1056])scr(root,X(x),Y(y),13);
 for(const s of [-1,1]){const a=[[326,478],[326,461],[369,399],[390,399],[396,405],[396,440],[372,470],[336,520]];H.put(root,H.plate(P(s<0?a:mir(a)),64*S,lug(),.5),0,0,Z(1147))}
 const slots=s=>{const g=H.frame(root,[s*177.5*S,Y(1089.3),0],[0,0,-s],[s*.7,.714,0]);for(let i=0;i<4;i++)H.put(g,H.box(11*S,52*S,.08,.8,'#000000',.02),(i-1.5)*18*S,0,-.02)};
 /* left side: display, wheel, switch, USB-C */
 {const f=H.face(root,'front',-29.75,0,0),q=(x,y)=>[(x-160.5)*S,Y(y)];f.add(H.plate(H.rr(112*S,398*S,.8,0,Y(754)),.25,dk(),.1));
  const d=H.group(f,...q(163,659.5),.25);d.add(H.box(68*S,117*S,.3,.5,'#040505',.08));H.put(d,k.screen(m(9.7),m(17.1),230,pyroHScreen(tx)),0,0,.33);k.part('lcd',d,{zoom:5,n:[0,0,1]});
  const w=H.group(f,...q(169.5,795.5),.25);w.add(H.plate(H.rr(37*S,91*S,.5),.4,'#0a0d0c',.1));H.put(w,H.box(20*S,78*S,.1,.5,'#000000',.02),0,0,.4);const c=k.cyl(m(5.6),m(2.5),k.mat('#2a302f',{roughness:.6}));c.rotation.y=Pi/2;c.position.set(m(-1.25),0,m(-4.2));w.add(c);for(let i=-5;i<6;i++){const t=i*.17,r=k.box(m(2.5),m(.28),m(.35),'#0c0f0e');r.position.set(0,m(5.62*Math.sin(t)),m(-4.2+5.62*Math.cos(t)));r.rotation.x=-t;w.add(r)}k.part('wheel',w,{zoom:5,n:[0,0,1]});
  for(const [y,p] of [[768,[[-.8,-.6],[.8,-.6],[0,.8]]],[826,[[-.8,.6],[0,-.8],[.8,.6]]]])for(let i=0;i<3;i++){const a=p[i],b=p[(i+1)%3];const e=H.capsule(a[0],a[1],b[0],b[1],.09,.03,ink);e.position.x+=m((203-160.5)*S);e.position.y+=m(Y(y));e.position.z=m(.26);f.add(e)}H.put(f,k.frame(m(1.5),m(1.5),m(.04),m(.18),m(.05),ink),(203-160.5)*S,Y(797),.26);
  const s=H.group(f,...q(162,898),.25);s.add(H.plate(H.rr(52*S,76*S,.4),.4,'#0a0d0c',.1));H.put(s,H.box(13*S,34*S,.1,.9,'#000000',.02),0,0,.4);H.put(s,H.lathe([[0,0],[.85,0],[.8,1.7],[.45,2],[0,2.05]],k.mat('#272d2c'),18),0,1.2,.4);k.part('power',s,{zoom:5,n:[0,0,1]});
  const V=(t,x,y,h)=>{const o=H.text(t,h,ink);o.rotation.z=-Pi/2;H.put(f,o,(x-160.5)*S,Y(y),.3)};V('ON/OFF',203,898,1.6);
  const o=H.face(root,'front',-31.25,0,0),u=H.group(o,(166-160.5)*S,Y(1002),0);{const c2=H.usbc(66*S,28*S);c2.rotation.z=Pi/2;u.add(c2)}k.part('usbc',u,{zoom:5,n:[0,0,1]});const t=H.text('USB 5V-2A',1.5,ink);t.rotation.z=-Pi/2;f.add(t);t.position.set(m((203-160.5)*S),m(Y(1002)),m(1.55));H.put(o,H.text(tx?'TX':'RX',4.6,'#e6e9e8',{w:500}),0,Y(517),.05);
  slots(-1)}
 /* right side: HDMI and DC */
 {const f=H.face(root,'rear',29.75,0,0),o=H.face(root,'rear',31.25,0,0),q=(x,y)=>[(x-1114)*S,Y(y)];f.add(H.plate(H.rr(112*S,318*S,.8,0,Y(723)),.25,dk(),.1));
  const J=(id,y,l)=>{const g=H.group(f,...q(1104,y),.25),c=H.hdmi(104*S,43*S);c.rotation.z=Pi/2;g.add(c);k.part(id,g,{zoom:6,n:[0,0,1]});const t=H.text(l,1.6,ink);t.rotation.z=-Pi/2;H.put(f,t,(1144-1114)*S,Y(y),.3)};
  if(tx){J('hdmi',634,'HDMI IN');J('loop',782,'HDMI LOOP')}else J('hdmi',708,'HDMI OUT');
  const d=H.group(o,...q(1115,974),0);d.add(H.box(96*S,93*S,1.6,.6,lug(),.3));H.put(d,H.ring(46*S,40*S,.4,'#0a0d0c'),0,0,1.6);H.put(d,H.dcl(4.6,2.4),0,0,1.2);k.part('dcin',d,{zoom:6,n:[0,0,1]});H.put(o,H.text('6-16V DC',1.5,ink),0,Y(1040),.05);for(const y of [910])H.put(f,H.box(75*S,14*S,.6,.3,lug(),.15),0,Y(y),.2);
  slots(1)}
 /* top: antennas */
 {const g=H.group(root),a=H.group(null);for(const x of [436,626]){const f=H.face(g,'top',X(x),Y(420),.6);f.add(H.sma(3.1,3));const n=H.face(null,'top',X(x),Y(417),.6);n.add(H.lathe([[0,0],[4.9,0],[4.9,11],[4.6,11.4],[4.6,24],[4.2,25.2],[0,25.2]],k.mat('#0a0b0b',{roughness:.5}),36));const s=x<531?-1:1,e=H.group(n,0,0,25.5);e.rotation.y=s*Pi/6;const h=H.lathe([[0,-1.5],[3.4,-1.5],[4,1],[4,9],[3.5,10],[3.4,40],[2.9,78],[2.2,80.4],[0,81]],k.mat('#0c0e0e',{roughness:.5}),30);e.add(h);const pin=H.cyl(4.6,7,k.mat('#0a0b0b'),{seg:24});pin.rotation.x=Pi/2;H.put(e,pin,0,3.5,0);a.add(n)}root.add(a);k.part('antsock',g,{zoom:8,n:[0,1,0]});k.extra('ant',a);k.part('antenna',a,{zoom:16,n:[0,1,0]});
  const t=H.face(root,'top',0,Y(429),.9);for(const [x,y0,y1] of [[-26,115,212],[0,115,159],[0,168,212],[26,115,212]])H.put(t,H.box(17*S,(y1-y0)*S,.08,1.2,'#000000',.02),x*S,-((y0+y1)/2-163)*S,0)}
 /* back */
 {const f=H.group(root,0,0,-13.2);f.rotation.y=Pi;const b=H.group(f),R=(x0,x1,y0,y1,d,r,mt,z=0,bv=.2)=>H.put(b,H.box((x1-x0)*S,(y1-y0)*S,d,r,mt,bv),B((x0+x1)/2),Y((y0+y1)/2),z),v=H.group(f),mm=(x,s)=>s?3499-x:x;
  for(const s of [0,1]){const pad=P([[1608,454],[1660,454],[1718,490],[1718,545],[1731,556],[1731,615],[1697,650],[1697,1028],[1624,1028],[1608,1010]].map(([x,y])=>[mm(x,s),y]),B);b.add(H.loft([[-.6,pad],[.5,pad],[.8,H.inset(pad,.3)]],bd())[0]);
   for(const x of [1631,1651,1670,1691])H.put(v,H.box(9*S,96*S,.05,.6,'#000000',.01),B(mm(x,s)),Y(532),.8);
   for(const [y0,y1] of [[603,641],[675,758],[793,835]])R(Math.min(mm(1665,s),mm(1686,s)),Math.max(mm(1665,s),mm(1686,s)),y0,y1,.12,1.2,'#0a0d0c',.78,.03);for(const y of [705,776]){const c=H.group(b,B(mm(1676,s)),Y(y),.85);c.add(H.ring(1.4,.9,.2,lug()));c.add(H.cyl(.9,.05,'#000000'))}
   const rl=P([[1607,580],[1617,569],[1621,569],[1622,597],[1637,597],[1637,631],[1622,633],[1622,840],[1637,842],[1637,876],[1622,878],[1622,1030],[1607,1030]].map(([x,y])=>[mm(x,s),y]),B);b.add(H.loft([[0,rl],[3.4,rl],[3.94,H.inset(rl,.3)]],bd())[0]);
   R(Math.min(mm(1624,s),mm(1652,s)),Math.max(mm(1624,s),mm(1652,s)),981,1030,2.6,1.8,lug(),.4);H.put(b,H.box(7*S,40*S,.6,.4,H.gold(),.1),B(mm(1638,s)),Y(1003),2.8);scr(f,B(mm(1589.5,s)),Y(472),-.4);scr(f,B(mm(1589.5,s)),Y(1066),-.4)}
  {const c=H.group(b,B(1766),Y(928),.06);c.add(H.cyl(56*S,.75,dk()));H.put(c,H.cyl(45*S,.1,'#101514'),0,0,.7);for(let i=0;i<3;i++){const g=k.mesh(new T.RingGeometry(m(46*S),m(56*S),24,1,i*2*Pi/3+.35,1.55),k.mat('#000000'));H.put(c,g,0,0,.79)}}
  const ft=P([[1606,1035],[1893,1035],[1893,1118],[1606,1118]],B);b.add(H.loft([[-5,ft],[6.2,ft],[7,ft.map(([x,y])=>[x*.99,y<-50?y+4.5:y])]],bd())[0]);for(let i=0;i<11;i++)R(1620+i*24,1633+i*24,1083,1117,.6,.3,dk(),6.6);
  const u=P([[1555,752],[1610,735],[1610,838],[1555,822]],B);H.put(b,H.plate(u,6,lug(),.5),0,0,-2.6);H.put(b,H.ring(27*S,24*S,.4,'#2b3231'),B(1587),Y(785),3.2);H.put(b,H.cyl(24*S,2.7,'#0b0e0d'),B(1587),Y(785),3.2);R(1624,1636,756,812,1.2,.3,lug(),.8);
  k.part('batt',b,{zoom:13,n:[0,0,1]});k.part('outlet',v,{zoom:8,n:[0,0,1]})}
 {const f=H.face(root,'bottom',0,Y(1118),-.6),g=H.group(f);g.add(H.ring(5,3.2,.15,'#0a0d0c'));g.add(H.cyl(3.15,.05,'#000000'));for(let r=0;r<3;r++)H.put(g,H.ring(3.2,2.75,.05,'#4a5150'),0,0,.02+r*.03);for(const s of [-1,1])H.put(f,H.box(57*S,24*S,.1,1.7,dk(),.04),s*66*S,0,0);k.part('thread',g,{zoom:7,n:[0,0,1]})}
}
