/* 3D models. The rack model is measured from Blackmagic's size drawing: 1324 px = 19 in (482.6 mm), 11 units wide. The others use the shared cases. */
window.US_KEYS=[['SDI',642,54.7,'v1','VIDEO'],['HDMI',642,87.9,'v2'],['OPT',642,121.4,'v3'],['ANLG',642,155,'v4'],[' ',642,188,'v5'],['EMBED',684.4,54.7,'a1'],['AES',684.4,87.9,'a2'],['ANLG',684.4,121.4,'a3'],['HIFI',684.4,155,'a4'],['MIC',684.4,188,'a5'],['SDI',726.3,54.7,'t1'],['XLR',726.3,87.9,'t2'],['REM 1',726.3,155,'r1'],['REM 2',726.3,188,'r2']];
const US_RACK=k=>{
 const s=11/1324,b=BM(k,s),W=1324,H=241,L=577,T=THREE,io=b.io(1324/482.6),P=b.map(0,0,W,H),root=k.group(null,0,0,0),X0=69.5,X1=1254.5,BW=X1-X0,fc='#434c50',rc='#45484a';
 const F=k.group(k.face(root,'left',0,0,0),0,0,L/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,L/2*s);
 k.put(root,k.box(BW*s,(H-2)*s,(L-12)*s,b.body(rc)),0,0,-2*s);
 b.rack(F,P,W,H,[17,226.5],fc,{d:8,z:-9});b.dome(k.group(F,0,0,9*s),P,X0,X1,H-1,9,9,fc);const f=k.group(F,0,0,9*s);
 const Z=b.domeZ(H,9),at=(o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),Z(y)+z);if(i)k.part(i,o,{zoom:4.4,...p});return o},ink='#f2f4f4',dk='#14181a',flat=(o,x,y,z=1)=>{at(o,x,y,0,z);o.rotation.x=-Math.atan((Z(y+1)-Z(y-1))/2)},tx=(t,x,y,h,o={})=>flat(k.text(t,{h:h*s,w:o.w||600,color:o.c||ink}),x,y);
 /* name: bold first word, then light */
 {const g=k.group(null,0,0,0),h=23.5*s;k.scene.remove(g);const a=k.text('UltraStudio',{h,w:700,color:ink,align:'left'}),q=k.text('4K Extreme',{h,w:400,color:ink,align:'left'}),wa=a.geometry.parameters.width;q.position.x=wa+3.5*s;g.add(a,q);g.scale.x=209.7*s/(wa+3.5*s+q.geometry.parameters.width);at(g,104,121,0,.8)}
 /* 12G SDI mark on the left rack ear */
 {const g=k.group(F,...P(35.5,121.5),.8*s),a=k.text('12G',{h:14*s,w:700,color:'#e89a20'}),q=k.text('SDI',{h:10*s,w:700,color:'#b4bbbe'});a.scale.x=27*s/a.geometry.parameters.width;q.scale.x=23*s/q.geometry.parameters.width;for(const [o,x] of [[a,-15],[q,14]]){k.put(g,o,x*s,0,0);o.matrixAutoUpdate=false;o.updateMatrix();o.matrix.multiply(new T.Matrix4().set(1,.22,0,0,0,1,0,0,0,0,1,0,0,0,0,1))}}
 at(io.xlrf(3,1),132,180,'mic');flat(usSign(k,s,'mic',11,dk),132,221);{const g=k.group(null,0,0,0);k.scene.remove(g);g.add(k.mesh(new T.CircleGeometry(3*s,20),new T.MeshBasicMaterial({color:'#eef0f0'})));at(g,171,210,'p48',.8,{zoom:3})}tx('48V',171.5,226,8.6,{c:dk,w:700});
 at(b.spin(24.5,20),206,179,'micl',0,{turn:1});tx('MIC',206,226,8.6,{c:dk,w:700});at(usJack(k,b,2.74),281,180,'phones');flat(usSign(k,s,'ph',13,dk),281,225);at(b.spin(24.5,20),341,179,'vol',0,{turn:1});flat(usSign(k,s,'vol',15,dk),342,226);
 const keys={};for(const [t,x,y,i] of US_KEYS){const g=b.tile(33.5,24.5,t,{c:'#7d878c',h:7.4,d:5});keys[i]=g;at(g,x,y,i,0,{press:1})}k.screens.push(st=>{const l=st?.us?.keys||['v1','a2','t2','r1'];for(const i in keys)keys[i].userData.lit(l.includes(i)?'#f4f8fa':null)});
 for(const [t,x,y] of [['VIDEO',642.5,37],['AUDIO',684.5,37],['TIMECODE',726,37],['CONTROL',726,136]])tx(t,x,y,6.4,{w:500});
 at(b.display(302,170,(c,a,z)=>{/* the manual does not show a screen, so it stays dark */c.fillStyle='#0b0d0e';c.fillRect(0,0,a,z)}),923,121.7,'lcd',-1);
 /* rear, seen from behind */
 const r=k.group(R,0,0,-3.8*s);k.put(r,k.box((BW-10)*s,(H-10)*s,1.4*s,b.body(rc)),0,0,0);k.put(r,k.box((BW-6)*s,2*s,1*s,b.black()),0,(H/2-5)*s,1.2*s);const q=k.group(r,0,0,1.6*s);
 const t=(l,x,y,h=6.6,o={})=>b.text(q,l,P(x,y),h,o),pt=(o,x,y,i,p={})=>{b.put(q,o,P(x,y),0);if(i)k.part(i,o,{zoom:4.2,...p})},bnc=(i,...l)=>{const g=b.bncs(l.map(a=>P(...a)));q.add(g);k.part(i,g,{zoom:4})},vl=(x,a,c)=>b.line(q,P,[[x,a],[x,c]],'#c9cdcd',.9);
 for(const [y,i] of [[60.5,'power1'],[178.5,'power2']])pt(b.iecf(85,94,1),142,y,i);
 for(const [y1,y2,a,l] of [[17.7,47.7,'CAUTION!',['DOUBLE POLE','NEUTRAL FUSING']],[51.7,79.3,'WARNING!',['DISCONNECT POWER FROM BOTH','POWER INLETS BEFORE SERVICING']]]){b.line(q,P,[[194.5,y1],[288,y1],[288,y2],[194.5,y2],[194.5,y1]],'#d5d9d9',.7);t(a,245,y1+8,9,{w:700});l.forEach((z,i)=>t(z,245,y1+16.5+i*5,3.9));const w=k.mesh(new T.ShapeGeometry(k.shape([[-9,-8],[9,-8],[0,8]].map(p=>p.map(v=>v*s)))),new T.MeshBasicMaterial({color:'#e4e8e8'}));w.castShadow=false;b.put(q,w,P(208.5,y1+11),.5);const z=usBolt(k,s,.55);z.material=new T.MeshBasicMaterial({color:'#4a4d4f',side:T.DoubleSide});b.put(q,z,P(208.5,y1+13),.7)}
 bnc('ref',[215,191]);bnc('refloop',[215,137]);vl(217.5,158,170);t('REF IN',217,218);for(const x of [188,199]){b.put(q,b.hole(3.2),P(x,217.5),.5)}
 for(const [x,i] of [[279.5,'tb1'],[348,'tb2']]){pt(io.usbc(),x,205.5,i);b.put(q,usBolt(k,s,.62),P(x-2,222),.6)}
 /* external PCI Express connector */
 {const g=k.group(null,0,0,0);k.scene.remove(g);g.add(k.rbox(70*s,23*s,.6*s,1.5*s,b.black(),0));g.add(k.frame(67*s,20*s,5*s,1.8*s,1.5*s,b.nickel()));k.put(g,k.box(50*s,8*s,3.4*s,b.body('#15181a')),0,-1*s,2*s);g.add(b.merge([...Array(20)].map((_,i)=>[b.bx(.9,1.4,.4),(i-9.5)*2.3*s,1.6*s,3.8*s]),k.mat('#a99a78',{metalness:.8,roughness:.35})));k.put(g,k.box(4*s,1.6*s,3*s,b.black()),0,8*s,3.4*s);pt(g,339,144.5,'pcie');t('PCIe',339,162.5)}
 pt(io.hdmi(),409.5,45.6,'hdmiout');t('HDMI OUT',409.5,63.7);pt(io.hdmi(),409.5,99.6,'hdmiin');t('HDMI IN',409.5,117);
 for(const [y,l,i] of [[142.5,'B','optb'],[196.5,'A','opta']]){pt(io.sfp(),409.5,y,i);t('OPTICAL '+l,409.5,y+22.5);t('OUT/IN',409.5,y+28.5)}
 const X=[460.5,509.5,558.5,608,656.9,705.7,755,803.8],Y=[36,90.7,144.3,199.7];
 [['cv','NTSC/PAL'],['y','Y'],['by','B-Y'],['ry','R-Y'],['aes','AES']].forEach(([i,l],n)=>{bnc(i+'out',[X[n],Y[0]]);t(l+' OUT',X[n]+.5,63.7,n?6.6:6.2);bnc(i+'in',[X[n],Y[1]]);t(l+' IN',X[n]+.5,118,n?6.6:6.2)});
 [...'ABCD'].forEach((l,n)=>{const i='sdi'+l.toLowerCase();bnc(i+'in',[X[n],Y[3]]);bnc(i+'loop',[X[n],Y[2]]);vl(X[n]+1,164,179);t('SDI',X[n]-6.6,171.7);t(l,X[n]+7.6,171.7);bnc(i+'out',[X[n+4],Y[2]],[X[n+4],Y[3]]);t('SDI '+l,X[n+4],171.7)});
 b.bracket(q,P,440.5,629,226.3,'SD/HD/3G/6G/12G-SDI IN',{h:6.4,at:534});b.bracket(q,P,636,826.6,226.3,'SD/HD/3G/6G/12G-SDI OUT',{h:6.4,at:730.6});
 for(const [y,n] of [[38.3,1],[92.2,2]]){pt(b.db9(52.8),748,y,'rem'+n);t('REMOTE '+n,748,y+23.3)}
 pt(io.rca('#e9ecec'),853.7,153,'rcal',{zoom:3.4});pt(io.rca('#c01f26'),853.7,192,'rcar',{zoom:3.4});t('L',874,152.5);t('R',874,189);t('STEREO IN',853.7,213.3);b.put(q,b.screw(7.4,1),P(878.7,173));
 [922,985.7,1048.4,1111.5,1174.9].forEach((x,n)=>{pt(io.xlrm(),x,67.8,n?'ao'+n:'tcout');pt(io.xlrf(),x,175,n?'ai'+n:'tcin');if(n){t('CH '+n,x,106.8);t('CH '+n,x,213.3)}else for(const [y,l] of [[106.8,'OUT'],[213.3,'IN']]){t('TIMECODE',x,y);t(l,x,y+6.7)}});
 b.bracket(q,P,956.2,1204.5,116.7,'ANALOG AUDIO OUT',{h:6.4});b.bracket(q,P,956.2,1204.5,223.3,'ANALOG AUDIO IN',{h:6.4});
 /* sides: front bracket, air holes, screws */
 for(const side of ['front','rear']){const g=side=='front'?1:-1,a=k.group(k.face(root,side,0,0,0),0,0,BW/2*s),x=v=>(L/2-v)*s*g,y=v=>(H/2-v)*s;
  const pts=[];for(let j=0;j<17;j++)for(let i=0;i<34-j%2;i++)pts.push([new T.CircleGeometry(4*s,12),x(113+j%2*5.45+i*10.9),y(43+j*9.46),0]);const v=k.part('vent',k.group(a,0,0,0),{zoom:8}),m=b.merge(pts,b.black());m.castShadow=false;m.position.z=.5*s;v.add(m);
  const br=k.part('brk',k.group(a,0,0,0),{zoom:6});k.put(br,k.box(98*s,(H-1)*s,3*s,b.body(fc)),x(58),0,1.5*s);for(const [u,w] of [[90,24.4],[40.7,119.7],[90,215]])b.put(br,b.screw(12.4,1,'#3a3332'),[x(u),y(w)],3);b.put(a,b.screw(8.6,1,'#3a3d3f'),[x(532),y(222)],.2)}
};
/* UltraStudio 4K, one rack unit. Measured from the size picture on Blackmagic's sheet: 1437.5 px = 19 in. */
window.US_KEYS4=[['SDI',584,30,'v1','VIDEO'],['HDMI',584,66.5,'v2'],['ANLG',584,103,'v3'],['EMBED',630,30,'a1','AUDIO'],['AES',630,66.5,'a2'],['ANLG',630,103,'a3']];
const US_RACK1=k=>{
 const s=11/1437.5,b=BM(k,s),W=1437.5,H=131,L=383,T=THREE,u=1437.5/482.6,io=b.io(u),P=b.map(0,0,W,H),root=k.group(null,0,0,0),X0=75,X1=1364,BW=X1-X0,fc='#434c50',rc='#45484a';
 const F=k.group(k.face(root,'left',0,0,0),0,0,L/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,L/2*s);
 k.put(root,k.box(BW*s,(H-2)*s,(L-12)*s,b.body(rc)),0,0,-2*s);b.rack(F,P,W,H,[18.5,113.5],fc,{d:8,z:-9});b.dome(k.group(F,0,0,9*s),P,X0,X1,H-1,9,9,fc);
 const f=k.group(F,0,0,9*s),Z=b.domeZ(H,9),at=(o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),Z(y)+z);if(i)k.part(i,o,{zoom:4.4,...p});return o},ink='#f2f4f4',tx=(t,x,y,h,o={})=>{const q=at(k.text(t,{h:h*s,w:o.w||600,color:ink,align:o.a}),x,y,0,1);q.rotation.x=-Math.atan((Z(y+1)-Z(y-1))/2);return q};
 tx('UltraStudio 4K',123,67,21,{w:400,a:'left'});
 const keys={};for(const [t,x,y,i] of US_KEYS4){const g=b.tile(40,29,t,{c:'#7d878c',h:8.8,d:5});keys[i]=g;at(g,x,y,i,0,{press:1})}k.screens.push(()=>{for(const i in keys)keys[i].userData.lit(['v1','a2'].includes(i)?'#f4f8fa':null)});tx('VIDEO',584,8,6.6,{w:500});tx('AUDIO',630,8,6.6,{w:500});
 at(b.display(140,106,(c,a,z)=>{c.fillStyle='#0b0d0e';c.fillRect(0,0,a,z)}),734,66,'lcd',-1);
 const r=k.group(R,0,0,-3.8*s);k.put(r,k.box((BW-10)*s,(H-7)*s,1.4*s,b.body(rc)),0,0,0);const q=k.group(r,0,0,1.6*s),t=(l,x,y,h=7.4,o={})=>b.text(q,l,P(x,y),h,o),pt=(o,x,y,i,p={})=>{b.put(q,o,P(x,y),0);if(i)k.part(i,o,{zoom:3.6,...p})};
 pt(b.iecf(92,101,1),148,69.5,'power');t('POWER',148,14.5);pt(b.db9(57),284,37,'rem');t('REMOTE',286,14.5);
 for(const [x,i] of [[244,'tb1'],[301,'tb2']]){pt(b.tbolt(),x,90,i);b.put(q,usBolt(k,s,.62),P(x-2,113),.6)}
 for(const [x,i,l] of [[377,'hdmiin','IN'],[448,'hdmiout','OUT']]){pt(io.hdmi(),x,96,i);t(l,x,79.5)}b.bracket(q,P,353,472,121.5,'HDMI',{h:7});
 /* small BNC on a square base */
 const pl=k.mat('#b7b9b8',{metalness:.75,roughness:.35,envMapIntensity:.7});
 [[367,'ref','REF IN'],[420.5,'cvin','NTSC/PAL IN'],[473,'yin','Y IN'],[526,'byin','B-Y IN'],[579,'ryin','R-Y IN'],[633,'cvout','NTSC/PAL OUT'],[686,'yout','Y OUT'],[739,'byout','B-Y OUT'],[792,'ryout','R-Y OUT'],[845,'aesout','AES OUT'],[845,'aesin','AES IN',1]].forEach(([x,i,l,d])=>{const g=new T.Group;g.add(k.rbox(31*s,31*s,3*s,5*s,pl,0));k.put(g,b.bncs([[0,0]],.86),0,0,1*s);pt(g,x,d?90:37,i);t(l,x,d?59:14.5,l.length>9?6.6:7.4)});
 [[526,'sdiain','IN A'],[579,'sdibin','IN B'],[633,'sdialoop','LOOP A'],[686,'sdibloop','LOOP B'],[739,'sdiaout','OUT A'],[792,'sdibout','OUT B']].forEach(([x,i,l])=>{const g=new T.Group;g.add(b.bncs([[0,0]]));pt(g,x,90,i);t(l,x,59)});b.bracket(q,P,504,815,121.5,'SD/HD/3G/6G-SDI',{h:7});
 pt(io.rca('#e9ecec'),898,44.5,'rcal');pt(io.rca('#c01f26'),898,87,'rcar');t('STEREO IN',898,23.5);t('L',919.5,44);t('R',919.5,86);
 [[966,'tcin',1,'IN'],[1035,'tcout',0,'OUT'],[1104,'ai1',1,'CH 1'],[1172,'ai2',1,'CH 2'],[1241,'ao1',0,'CH 1'],[1309,'ao2',0,'CH 2']].forEach(([x,i,fm,l])=>{pt(fm?io.xlrf():io.xlrm(),x,68,i);t(l,x,110)});
 b.bracket(q,P,935,1066,121.5,'TIMECODE',{h:7});b.bracket(q,P,1073,1203,121.5,'ANALOG AUDIO IN',{h:7});b.bracket(q,P,1209,1340,121.5,'ANALOG AUDIO OUT',{h:7});
 for(const side of ['front','rear']){const g=side=='front'?1:-1,a=k.group(k.face(root,side,0,0,0),0,0,BW/2*s),x=v=>(L/2-v)*s*g,y=v=>(H/2-v)*s,pts=[];for(let j=0;j<5;j++)for(let i=0;i<9-j%2;i++)pts.push([new T.CircleGeometry(2.6*s,6),x(132+j%2*2.9+i*5.8),y(30+j*7),0]);const v=k.part('vent',k.group(a,0,0,0),{zoom:6}),m=b.merge(pts,b.black());m.castShadow=false;m.position.z=.5*s;v.add(m);b.put(a,b.screw(9,1,'#3a3d3f'),[x(30),y(110)],.3);b.put(a,b.screw(9,1,'#3a3d3f'),[x(318),y(104)],.3)}
};
window.US_FLAPS=[];
window.US_BUILD=m=>m.rack?US_RACK:m.r1?US_RACK1:m.box?CONV(m.box):TMINI_BUILD(Object.assign(m,{lcd:(c,a,z,st)=>US_LCD(c,a,z,st,m.id=='express-hd'||m.id=='hd-mini')}),US_FLAPS);
