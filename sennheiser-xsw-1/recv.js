/* Receivers EM-XSW 1, EM-XSW 1 DUAL and EM-XSW 2. Outside sizes from the manual 05/2026 p. 83 to 85; places of the parts measured in Sennheiser's front and back photos.
   Millimetres. y = 0 is the underside of the case. On the back x runs from the left as you look at it. */
function buildXSWR(k,id){id=id||'one';const N=SN(k),T=k.T,two=id=='two',dual=id=='dual',W=dual?320:200,H=42,D=127,zf=D/2,g=N.root(),RB=5;g.position.y=-H/2*N.U;
 const body=N.paint(two?'#1d1e1f':'#2f393f'),rim=k.mat(two?'#2b2d2e':'#6d7376',{roughness:.6,metalness:.2,envMapIntensity:.35}),back=N.paint(two?'#232425':'#3b474e'),ink=two?'#0a0a0b':'#e8eae9',lt='#e8eae9',X=x=>x-W/2;
 k.put(g,k.rbox(W,H,D-5-RB,4,body,.4),0,H/2,-zf+RB);k.put(g,k.rbox(W,H,5.1,4.5,rim,.9),0,H/2,zf-5.2);k.put(g,k.rbox(W-1.8,H-1.8,.5,3.9,N.paint('#0d0e0f'),.1),0,H/2,zf-.3);
 for(const x of [-W/2+24,W/2-24])for(const z of [zf-22,-zf+22]){const c=k.cyl(8,2,'#121213');c.position.set(x,0,z);c.rotation.x=Math.PI/2;g.add(c)}
 if(!two)for(const s of [1,-1])k.put(g,k.box(.12,.3,D-14,'#20282d'),s*W/2,H/2,-1);
 else for(const s of [1,-1])for(const z of [zf-24,-zf+30]){const c=N.screw(4,'#3a3b3b');c.rotation.y=s*Math.PI/2;c.position.set(s*(W/2-.2),21,z);g.add(c)}
 const f=k.face(null,'left',0,0,zf+.2),r=k.face(null,'right',0,0,-zf+RB);g.add(f,r);
 const P=(p,ob,x,y,q={})=>k.part(p,k.put(f,ob,X(x),y,q.z??0),{zoom:5,n:[0,0,1],...q}),B=(p,ob,x,y,q={})=>k.part(p,k.put(r,ob,X(x),y,q.z??.2),{zoom:5,n:[0,0,1],...q});
 const ft=(s,x,y,h,o)=>N.t(f,s,X(x),y,.24,h,{color:lt,w:500,...o}),bt=(s,x,y,h=2.2)=>N.t(r,s,X(x),y,.3,h,{color:two?'#8d9092':lt,w:600});
 const key=(p,s,x,y,q={})=>{const b=N.key(4,1.6,s,{h:1.9,m:q.m||'#1c1d1e'});b.add(k.ring(4.35,4.05,.4,'#3b3e40'));if(q.ic)k.put(b,k.mesh(new T.ShapeGeometry(k.shape([[-1.5,-.7*q.ic],[1.5,-.7*q.ic],[0,.9*q.ic]])),k.mat(lt,{side:2})),0,0,1.66);if(q.pw)N.power(b,0,-.2,1.66,1.3,'#d8242c');P(p,b,x,y,{press:.8})};
 /* front */
 if(two){const q=new T.Group;q.add(k.rbox(63.2,18.8,.25,.5,'#050607',.05));k.put(q,k.screen(62.5,18.1,1250,(c,w,h,s)=>xs2Draw(c,w/625,s||XS2_0)),0,0,.3);P('display',q,73.75,20.3,{zoom:8});
  key('up','',123,27.2,{ic:1});key('down','',123,13.2,{ic:-1});key('set','SET',137,27.2);key('sync','SYNC',137,13.2);
  const v=N.knob(9,11,'#1a1b1c',{n:60,cap:'#28292a'});k.put(v,k.box(.35,8.4,.06,lt),0,4.4,11.14);P('volume',v,156.9,20.3,{turn:1,az:.35,el:.2,zoom:6});ft('VOLUME',156.9,31.5,1.9);k.put(f,k.cyl(.7,.05,lt),X(151),10.2,.22);k.put(f,k.cyl(1,.05,lt),X(163),10.2,.22);
  key('onoff','',191.5,20.3,{pw:1});ft('XS WIRELESS 2',167,3.8,2)}
 else{const mod=(o,a,p,i)=>{const q=new T.Group;q.add(k.rbox(68,20,.2,.5,'#0b0c0d',.05));k.put(q,k.screen(67.4,19.6,1348,(c,w,h,s)=>xs1Draw(c,w/674,i?XS1_2:s||XS1_0,dual)),0,0,.24);P(p+'display',q,o,21,{zoom:9});
   const m=k.mat('#121314',{roughness:.6,envMapIntensity:.35}),c=k.group(f,X(a),21,0),R=18.3,r0=6.4;c.add(k.ring(R+.25,R-.25,.5,'#4a4e50'));
   const wd=t=>{const s=[],e=Math.PI/4+.012;for(let j=0;j<=16;j++){const u=t-e+j/16*2*e;s.push([(R-.3)*Math.cos(u),(R-.3)*Math.sin(u)])}for(let j=16;j>=0;j--){const u=t-e+j/16*2*e;s.push([r0*Math.cos(u),r0*Math.sin(u)])}return k.ext(k.shape(s),.7,m,.05)};
   for(const [n,s,t] of [['chup','CH+',Math.PI/2],['chdn','CH–',-Math.PI/2],['volup','VOL+',0],['voldn','VOL–',Math.PI]]){const q=new T.Group;q.add(wd(t));N.t(q,s,13.8*Math.cos(t),14.7*Math.sin(t),.76,2,{color:lt,w:500});c.add(q);k.part(p+n,q,{zoom:6,n:[0,0,1],press:.4})}
   const s=new T.Group;s.add(k.cyl(r0,.7,m));N.t(s,'SET',0,1.4,.76,2,{color:lt,w:500});N.t(s,'SCAN',0,-1.4,.76,2,{color:lt,w:500});c.add(s);k.part(p+'set',s,{zoom:6,n:[0,0,1],press:.4})};
  if(dual){mod(49.4,109,'',0);mod(202.2,261.8,'b-',1);key('sync','SYNC',137.2,21,{m:'#141516'});key('b-sync','SYNC',290,21,{m:'#141516'});key('onoff','',308.9,21,{pw:1});ft('XS WIRELESS 1',286.8,4.2,2)}
  else{mod(75,131,'',0);key('sync','SYNC',157.5,21,{m:'#141516'});key('onoff','',191,21,{pw:1});ft('XS WIRELESS 1',167.4,4.2,2)}}
 /* back: a panel that lies back inside a rim */
 k.put(r,k.rbox(W-8,H-7,.3,1.5,back,.05),0,H/2,-.1);
 {const rm=N.paint(two?'#1b1c1d':'#414d55');k.put(r,k.frame(W,H,RB,two?5:4,4,rm),0,H/2,0);if(!two)for(const s of [1,-1])k.put(r,k.box(4.2,.3,.1,'#1c2429'),s*(W/2-2),H/2-.4,RB+.02)}
 if(two){const bl=N.paint('#111213');for(const s of [1,-1]){k.put(r,k.rbox(4.6,28,.5,.8,bl,.1),s*(W/2-2.6),H/2,RB);for(const y of [31,12]){const c=k.cyl(2.7,RB-.4,back);k.put(r,c,s*(W/2-9),y,0)}}k.put(r,k.rbox(W-14,3.8,.5,.5,bl,.1),0,39.6,RB);
  const q=new T.Group;q.add(k.rbox(10.5,9,RB+.3,3,N.paint('#1b1c1d'),.2));k.put(q,N.screw(2.9,'#3a3b3b'),0,.3,RB+.2);k.put(r,q,0,36.5,0)}
 /* sockets of one channel */
 const out=(o,p)=>{const dk=N.met('#242526',.3,.6);{const q=new T.Group;q.add(k.ring(10.8,8.6,2.4,k.mat('#1b1c1d',{roughness:.5,envMapIntensity:.4})));q.add(k.cyl(8.7,.1,'#060707'));for(const [x,y] of [[.2,4],[-3.8,.1],[.2,-3.9]]){k.put(q,k.cyl(1.05,2,N.met('#d9b45a',.8,.3)),x,y,.1);const t=k.mesh(new T.SphereGeometry(1.05,14,8),N.met('#d9b45a',.8,.3));k.put(q,t,x,y,2.1)}k.put(q,k.box(1.6,2.6,1.6,'#0a0a0b'),-7.6,.1,.9);k.put(q,k.box(.8,5.4,1.4,N.met('#7d8183')),7.4,-.6,.8);B(p+'bal',q,o+65.5,20.1);for(const [x,y] of [[9.8,9.6],[-10.2,-9.7]])k.put(r,N.screw(2.4,'#2b2c2d'),X(o+65.5)+x,20.1+y,.2)}
  B(p+'unbal',N.jack(5.2,{h:1.8}),o+92,16.1);
  {const q=new T.Group;q.add(k.rbox(6,4.1,.5,.3,'#08090a',.05));const s=k.group(q,1,0,.4);s.add(k.box(2.9,3.4,2.4,'#1d1e1f'));for(const x of [-.9,-.3,.3,.9])k.put(s,k.box(.22,3.3,.3,'#3f4143'),x,0,1.3);B(p+'micline',q,o+109.8,14.6)}
  {const q=N.knob(3.5,7.5,'#17181a',{n:26});k.put(q,k.box(.45,2.4,.06,lt),0,2.1,7.65);B(p+'sq',q,o+124.5,16,{turn:1})}
  if(two){bt('Balanced',65.5,6.2);bt('Unbalanced',92.2,6.2);bt('Line',106,6.2);bt('Mic',113.4,6.2);bt('SQ',124.6,6.2);for(const x of [92.2,124.6])k.put(r,k.box(.25,2.1,.05,'#8d9092'),X(x),8.9,.25);for(const x of [108.3,111.3])k.put(r,k.box(.25,2.6,.05,'#8d9092'),X(x),10.2,.25);
   const a=[];for(let j=0;j<=14;j++){const u=2.1-j/14*1.1,w=.05+j/14*.8;a.push([5.4*Math.cos(u),5.4*Math.sin(u)-0]);}const b=a.map((p,j)=>[p[0]*(1-j*.011),p[1]*(1-j*.011)]).reverse();k.put(r,k.mesh(new T.ShapeGeometry(k.shape([...a,...b])),k.mat('#8d9092',{side:2})),X(124.5),16,.28)}
  else{bt('Bal',o+65.5,33.8,2.7);for(const [s,x] of [['Unbal',92],['Line',105.2],['Mic',113.1],['SQ',124.5]])bt(s,o+x,26,2.7);for(const x of [108.2,111.2])k.put(r,k.box(.25,6.4,.05,lt),X(o+x),20.4,.25);bt('–',o+122.2,12,1.7);bt('+',o+126.9,12,1.7)}};
 if(dual){out(-13,'');out(114,'b-')}else out(0,'');
 {const o=dual?118.3:0,q=new T.Group;q.add(k.ring(5,4.6,.25,two?'#1a1b1c':'#38444b'));q.add(k.ring(3.6,2.9,.8,'#0a0a0b'));q.add(k.cyl(3,.1,'#060606'));q.add(k.ring(2.8,1.9,.6,N.met('#9da2a4')));k.put(q,k.cyl(.6,1.2,N.met('#d3d6d7',.85,.25)),0,0,.1);B('power',q,o+140.8,13.2);
  const pol=(y,a,b,w,c)=>{const s=k.group(r,X(o+140.8),y,.3),L=q=>s.add(q);k.put(s,k.ring(1.15,.95,.05,c),0,0,0);k.put(s,k.cyl(.5,.05,c),0,0,0);for(const d of [1,-1])k.put(s,k.box(1.2,.2,.05,c),d*1.8,0,0);N.t(s,a,-w,0,.02,1.9,{color:c});N.t(s,b,w,0,.02,1.9,{color:c});if(!two)for(const d of [1,-1])k.put(s,k.ring(1.2,1.02,.05,c),d*w,0,0)};
  const dcs=(x,y,c)=>{k.put(r,k.box(2.8,.22,.05,c),X(x),y+.4,.28);for(const i of [-1,0,1])k.put(r,k.box(.7,.22,.05,c),X(x)+i*1.02,y-.3,.28)};
  if(two){bt('DC 12V 300mA',141,23.8,2.1);dcs(140.8,20.6,'#8d9092');pol(5.9,'+','–',5,'#8d9092');const m=N.paint('#1c1d1e'),c=new T.Group;for(const s of [1,-1])k.put(c,k.box(3,5.4,14,m),s*9,0,7);k.put(c,k.box(21,5.4,2.6,m),0,0,14.6);B('relief',c,141,28.9,{az:.4,el:.35,zoom:6,z:0})}
  else{bt('Power',o+140.8,33.8,2.7);bt('DC 12 V',o+138.8,27.2,1.9);dcs(o+144.9,27.2,lt);bt('300 mA',o+140.8,24.8,1.9);pol(21.2,'–','+',3.5,lt);const m=N.paint('#131415'),c=new T.Group;k.put(c,k.box(5.8,3,12,m),0,9.3,6);k.put(c,k.box(5.8,3,9,m),0,-9.3,8);k.put(c,k.rbox(6,21.6,2.6,1,m,.3),0,0,11.5);B('relief',c,o+160.3,20.3,{az:-.5,el:.2,zoom:6,z:0})}}
 if(two){const ant=(x,p,s)=>{k.put(r,k.cyl(9.8,.5,'#0e0f10'),X(x),15.9,.1);const b=N.bnc({hex:7.4});b.scale.z=.96;B(p,b,x,15.9,{z:.4});
   const q=new T.Group,m=k.mat('#1a1b1c',{roughness:.7,envMapIntensity:.3});k.put(q,k.cyl(4.7,11,m),0,0,0);k.put(q,k.cyl(4.65,16,m,{top:4.2}),0,0,11);const v=k.group(q,0,0,27);v.rotation.order='ZXY';v.rotation.set(-Math.PI/2,0,-s*.16);k.put(v,k.cyl(4.65,22,m),0,0,-5);k.put(v,k.cyl(4.65,20,m,{top:3.9}),0,0,17);k.put(v,k.cyl(3.9,43,m),0,0,37);k.put(v,k.ring(4,3.4,.7,'#050505'),0,0,71);k.put(v,k.cyl(3.9,2,m),0,0,80);k.put(v,k.mesh(new T.SphereGeometry(3.9,20,12),m),0,0,82);const a=k.put(r,q,X(x),15.9,3.9);k.part(p+'rod',a,{zoom:13,n:[0,0,1],az:-.5,el:.15});k.extra('ant',a)};ant(36,'ant1',-1);ant(164.2,'ant2',1)}
 return g}
