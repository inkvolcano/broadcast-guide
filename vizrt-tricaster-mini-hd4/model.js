/* First TriCaster Mini, HD-4i (HDMI) and HD-4sdi. Sizes in mm in a group that is scaled: 1 mm = .036 units.
   Case 107.4 x 230.6 x 200.4 mm, glass 4.6 mm on both sides (User Guide p. 489). Front and back: measured in the picture of p. 27,
   the SDI connectors, the bracket and the prints of the motherboard panel in the photos of the quick start guide, the glass in the photo of ProVideo Coalition. */
function mhBuild(k,id,q0={}){
 const T=k.T,b=tmBits(k),L=obLib(k),{MET,B}=b,S=id=='sdi',R=new T.Group;R.scale.setScalar(.036);k.scene.add(R);
 const IN=o=>{const g=new T.Group;o.scale.setScalar(25.4);g.add(o);return g},up=o=>{o.rotation.z=-Math.PI/2;return IN(o)},W='#eceeee',
  shell=k.mat(tmD(q0.color||'#2b4870',4.6),{metalness:.05,roughness:.62}),dk=L.P('#07080a');
 {const g=new T.Group,s=k.rbox(200.4,230.6,107.4,8,shell,.5);s.rotation.y=Math.PI/2;s.position.x=-53.7;g.add(s);R.add(g);k.part('case',g,{at:[0,115.3,20],n:[0,1,.3],el:.7,zoom:14})}
 /* ---- large sides ---- */
 const X=x=>(x-858.5)*.3937,Y=y=>(315-y)*.388;
 for(const s of [-1,1]){const g=k.put(R,new T.Group,s*53.7,0,0);g.rotation.y=s*Math.PI/2;
  k.put(g,k.rbox(193.5,223.6,.5,6,L.P('#0b0c0e'),.1),0,0,0);
  /* row of holes along the edge, between glass and case */
  {const p=[];for(let i=0;i<30;i++)for(const y of [-1,1])p.push([-84+i*5.8,y*108.9]);k.put(g,tmHex(k,p,2.1,'#000000',0),0,0,.6)}
  const q=new T.Group;k.put(q,k.rbox(183.5,211.5,3.9,2,L.P('#040506',{specular:'#3a3a3a',shininess:90}),.3),0,0,.6);
  for(const x of [644,1077])for(const y of [60,577]){k.put(q,k.cyl(4,1.4,MET),X(x),Y(y),4.4);k.put(q,k.cyl(1.9,.2,'#0b0c0d',{seg:6}),X(x),Y(y),5.75)}
  if(s<0){const t=(w,h,x,y)=>{const m=k.text(w,{h,color:'#f4f6f6'});return k.put(q,m,x,y,4.62)};t(q0.name||'TriCaster Mini',8.4,X(q0.nx||733),Y(86));t(q0.sub||(S?'HD-4sdi':'HD-4'),4.2,X(S?783:789),Y(103));
   k.put(q,k.screen(44,12,420,(c,A,H)=>{c.fillStyle='#040506';c.fillRect(0,0,A,H);c.save();c.translate(A*.1,H/2);c.fillStyle='#1c9fd8';c.beginPath();c.ellipse(0,0,H*.32,H*.46,.25,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=H*.1;c.beginPath();c.moveTo(-H*.11,H*.2);c.lineTo(-H*.06,-H*.18);c.lineTo(H*.09,H*.18);c.lineTo(H*.14,-H*.2);c.stroke();c.restore();c.fillStyle='#fff';c.fillRect(A*.2,H*.04,2.5,H*.92);c.font=`700 ${H*.66}px Barlow,Arial`;c.textAlign='left';c.textBaseline='middle';c.fillText('NewTek',A*.225,H*.54)}),X(1007),Y(551),4.62);
   const d=new T.Group;d.add(k.box(155.8,87.6,.1,L.P('#15181c',{specular:'#333333',shininess:80})));const n=k.text('Case display',{h:5,color:'#8b9298'});k.put(d,n,0,4,.15);k.put(d,k.text('shows the picture you choose',{h:4,color:'#6d747a'}),0,-5,.15);k.put(q,d,X(860),Y(317),4.55);k.part('display',d,{zoom:11})}
  else k.put(q,k.text('No photo shows this side.\nThe drawing in the manual\nshows this panel, without print.',{h:6,color:'#c8a85a'}),0,0,4.62);
  k.put(g,q,0,0,0);k.part(s<0?'glass':'glass2',q,{at:[60,s<0?-62:62,4.6],zoom:13})}
 /* ---- front ---- */
 const F=k.put(R,new T.Group,0,0,100.4),f=(x,y)=>[(x-126.5)*.5239,(249.5-y)*.5111],
  pf=(i,q,x,y,o={})=>k.part(i,k.put(F,q,...f(x,y),.05),{zoom:5,az:-.15,el:.1,...o}),
  ln=(x0,y0,x1,y1)=>{const a=f(x0,y0),c=f(x1,y1);k.put(F,k.box(Math.max(.35,Math.abs(c[0]-a[0])),Math.max(.35,Math.abs(c[1]-a[1])),.1,W),(a[0]+c[0])/2,(a[1]+c[1])/2,.12)},
  tf=(s,x,y,h)=>k.put(F,k.text(s,{h,color:W}),...f(x,y),.25);
 {const g=new T.Group;g.add(k.ring(7.2,5.9,1.4,'#0a0b0c'));const c=new T.Group;c.add(k.cyl(5.9,1.1,'#0b0c0e'));k.put(c,k.ring(5.4,4.4,.3,k.mat('#1d62c8',{emissive:'#1f7cff',emissiveIntensity:.8})),0,0,1.05);g.add(c);pf('power',g,126,92,{press:.6,zoom:4})}
 /* frames with a gap for their name */
 const gap=(x0,x1,y,s,w)=>{const m=(x0+x1)/2;ln(x0,y,m-w,y);ln(m+w,y,x1,y);tf(s,m,y,2.9)};
 gap(72,180,147,'VIDEO IN',20);ln(72,147,72,291);ln(180,147,180,291);ln(72,246,180,246);gap(72,180,291,'VIDEO OUT',23);
 gap(72,126,309,'AUDIO IN',18);gap(126,180,309,'AUDIO OUT',20);for(const x of [72,126,180])ln(x,309,x,435);ln(72,435,180,435);
 const vx=S?[106.4,143.2]:[97,155],lx=S?[86,171]:[80,173],vid=()=>S?IN(L.bnc()):(()=>{const g=new T.Group;g.add(k.rbox(8.6,18.4,.2,1,'#050506',0));k.put(g,b.hdmi(),0,0,.05);return g})();
 [[169,1,2,'vin'],[218,3,4,'vin'],[267,1,2,'vout']].forEach(([y,l,r,i])=>[l,r].forEach((n,j)=>{pf(i,vid(),vx[j],y);tf(n+'',lx[j],y,5)}));
 const jk=()=>{const g=new T.Group;g.add(k.ring(6.6,4.9,1.1,'#0c0d0e'));g.add(k.ring(4.9,3.3,1.7,MET));g.add(k.cyl(3.3,.3,'#000000'));return g};
 [['mic','phones',337],['lin','lout',375],['lin','lout',412]].forEach(([a,c,y],i)=>{pf(a,jk(),107,y);pf(c,jk(),145,y);if(i)for(const x of [84,168])tf('_LR'[i],x,y,4.6)});
 {const u=new T.Group,h=k.put(u,k.rbox(1.9,3.2,.12,.9,W),.5,1.5,0);h.rotation.z=-.35;const s=k.put(u,k.box(.9,3.2,.12,W),-.4,-1.3,0);s.rotation.z=-.35;k.put(F,u,...f(84,337),.2)}
 {const u=new T.Group;u.add(k.mesh(new T.TorusGeometry(2.5,.3,6,24,Math.PI),W));for(const s of [-1,1])k.put(u,k.rbox(1.2,2.4,.2,.4,W),s*2.4,-1,0);k.put(F,u,...f(168,337),.25)}
 /* cable bracket (HD-4i): a bent strip with slots, held by two knurled screws */
 if(!S){const g=new T.Group,s=new T.Shape,w=58.5,h=13.8;s.moveTo(-w,-h);s.lineTo(w,-h);s.lineTo(w,h);s.lineTo(-w,h);s.closePath();
  for(let i=0;i<8;i++){const x=(243+i*65.3-480)*.1775,p=new T.Path;p.moveTo(x-2.3,-8.4);p.lineTo(x-2.3,8.4);p.lineTo(x+2.3,8.4);p.lineTo(x+2.3,-8.4);p.closePath();s.holes.push(p)}
  k.put(g,k.ext(s,1.5,dk,.2),0,0,18);for(const q of [-1,1])k.put(g,k.box(1.5,27.6,30,dk),q*57.7,0,4.2);
  for(const q of [-1,1]){const n=new T.Group;n.add(k.cyl(8.5,7,'#141517',{seg:60}));for(let i=0;i<48;i++){const a=i*Math.PI/24;k.put(n,k.box(.5,.5,6.4,'#26282b'),Math.cos(a)*8.5,Math.sin(a)*8.5,3.4)}k.put(n,k.cyl(7.3,.2,k.mat('#5a5f64',{metalness:.7,roughness:.3})),0,0,7);k.put(g,n,q*50.5,0,19.5)}
  k.put(F,g,...f(126.5,300),0);k.part('bracket',g,{at:[0,0,20],zoom:8});k.extra('bracket',g)}
 /* ---- back: dots of the picture of p. 27, enlarged ---- */
 const N=k.put(R,new T.Group,0,0,-100.4);N.rotation.y=Math.PI;
 const n=(x,y)=>[(x-453)*.1185,(1001-y)*.1167],pr=(i,q,x,y,o={})=>k.part(i,k.put(N,q,...n(x,y),o.z??.2),{zoom:4.5,az:-.15,el:.08,...o}),
  tx=(s,x,y,h,r)=>{const t=k.text(s,{h,color:W});if(r)t.rotation.z=-Math.PI/2;return k.put(N,t,...n(x,y),.95)},
  rc=(x0,y0,x1,y1,m,t,z)=>{const a=n(x0,y0),c=n(x1,y1);return k.put(N,k.box(c[0]-a[0],a[1]-c[1],t,m),(a[0]+c[0])/2,(a[1]+c[1])/2,z)},
  run=(x,y,c,s)=>[...Array(c)].map((_,i)=>n(x,y+i*s));
 k.put(N,k.box(107,222,.2,shell),0,0,-.05);
 {const g=new T.Group;for(const [x,y] of [[190,114],[190,208],[190,1797],[190,1890],[722,114],[722,208],[722,790],[722,1797],[722,1890]])k.put(g,b.screw(3.3),...n(x,y),.1);N.add(g)}
 pr('lock',k.rbox(7,3,.2,.8,'#000000',.02),457,1795,{zoom:3});
 {const l=[],top={102:[228,3],144:[253,2],185:[277,2],228:[253,2],270:[228,3],311:[204,3],353:[228,3],394:[204,3],436:[228,3],478:[204,3]};for(const x in top)l.push(...run(+x,...top[x],48.06));
  for(const [x,y,c] of [[518,228,32],[560,204,33],[602,228,32],[644,204,33]])l.push(...run(x,y,c,48.06));
  const g=new T.Group;g.add(tmHex(k,l,2.45,B,.12));g.add(tmHex(k,run(821,853,17,54.4),2.85,B,.12));N.add(g);k.part('vents',g,{at:[...n(580,900),.4],zoom:8})}
 /* motherboard panel */
 rc(92,383,468,1745,MET,.5,.1);rc(97,389,463,1739,L.P('#141416'),.6,.15);
 {const l=[...run(418,400,14,50),...run(376,557,11,50),...run(334,880,5,50)];N.add(tmHex(k,l,2.35,'#000000',.4))}
 const fr=(x,y,w,h,m)=>k.put(N,k.rbox(w,h,.35,1,k.mat(tmD(m,2.2)),.05),...n(x,y),.45);
 {const g=new T.Group;for(const s of [1,-1]){const h=k.mesh(new T.CircleGeometry(8.4,30,s>0?0:Math.PI,Math.PI),tmD(s>0?'#8f6fc0':'#2f9e63',2.6));k.put(g,h,0,0,0)}k.put(g,IN(L.ps2('#8f7fd0')),0,0,0);k.put(g,k.box(8,3,.2,'#4fae7c'),0,-2.6,.95);pr('ps2',g,194,470,{z:.72})}
 fr(325,472,17,16.2,'#e8e8e8');for(const x of [291,358])pr('usb2',b.usbA('#26282a'),x,470,{z:.7});tx('USB 2.0',325,394,1.5);
 fr(185,732,12,38,'#e3da8f');pr('dvi',up(L.dvi(0,.7)),185,732,{z:.7});tx('DVI',256,740,3,1);
 for(const y of [610,706,794])k.put(N,k.cyl(4,.3,k.mat('#3a3532',{metalness:.5,roughness:.4})),...n(306,y),.45);
 pr('hdmi',b.hdmi(),167,1000,{z:.5});pr('dp',b.dp(),270,1000,{z:.5});tx('HDMI',216,1000,2.2,1);tx('DISPLAY PORT',322,985,2.2,1);
 {const g=new T.Group;g.add(k.ring(1.8,1.2,.4,MET));g.add(k.cyl(1.2,.3,'#101010'));pr('clr',g,180,1113,{z:.5,zoom:3})}tx('CLR CMOS',245,1113,1.6);
 pr('hdmiin',b.hdmi(),167,1220,{z:.5});tx('HDMI IN',212,1220,1.7,1);
 fr(295,1217,16.2,17,'#1f86d8');for(const x of [262,328])pr('usb3',b.usbA('#1f62b8'),x,1217,{z:.7});tx('USB 3.0',392,1217,2.2,1);
 fr(207,1395,16.2,17,'#1f86d8');for(const x of [173,241])pr('usb3',b.usbA('#1f62b8'),x,1395,{z:.7});tx('USB 3.0',196,1308,1.6);
 pr('net',b.rj(14,16.4),343,1395,{z:.5});
 {const q=L.spdif();q.rotation.z=0;pr('spdif',IN(q),187,1550,{z:.5})}tx('S/PDIF',128,1550,1.8,1);
 for(const [x,y,c,t] of [[289,1550,'#17181a','rear'],[385,1550,'#e08a35','c/sub'],[193,1652,'#dc4f8c','mic'],[289,1652,'#9fd070','out'],[385,1652,'#6fb4e4','in']]){if(y>1600||x==385)fr(x,y,10.6,11,c);pr('mbaudio',b.mini(c),x,y+6,{z:.6});tx(t,x,y-40,1.7)}
 /* graphics card */
 rc(693,863,780,1725,k.mat('#b4b9c0',{metalness:.55,roughness:.35}),.6,.15);
 pr('cardhdmi',b.hdmi(),737,1253,{z:.45});pr('carddvi',up(L.dvi(0,.7)),740,1553,{z:.45});
 {const g=new T.Group;pr('dc',b.dc(),771,595);tx('DC IN',771,687,2.7)}
 /* printed brackets */
 const br=(x,x1,y0,y1,s,t0,t1)=>{rc(x-1.5,y0,x+1.5,t0,W,.1,.1);rc(x-1.5,t1,x+1.5,y1,W,.1,.1);for(const y of [y0,y1])rc(Math.min(x,x1),y-1.5,Math.max(x,x1),y+1.5,W,.1,.1);tx(s,x,(t0+t1)/2,2.5,1).position.z=.25};
 if(q0.video){tx('VIDEO 3',62,830,2.6,1);tx('VIDEO 2',862,1253,2.6,1);tx('VIDEO 1',862,1553,2.6,1)}else{br(50,76,688,1077,'DISPLAY',820,945);br(880,854,1248,1590,'INTERFACE / MULTIVIEW',1262,1545)}
}
