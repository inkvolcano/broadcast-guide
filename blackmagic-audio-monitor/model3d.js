/* 3D model of the Audio Monitor 12G G3 and 12G. Numbers are pixels of the size drawing: x from the left, y from the top, z from the front of the rack ears. */
window.AM_BUILD=m=>k=>{
 const T=THREE,W=1324,H=121.3,s=11/W,K=2.7435,b=BM(k,s),C=b.io(K),g3=m.g3,root=k.group(null,0,0,0),zF=295.6,F=k.group(k.face(root,'left',0,0,0),0,0,zF*s),R=k.group(k.face(root,'right',0,0,0),0,0,287*s),P=(x,y)=>[(x-W/2)*s,(H/2-y)*s];
 const col=g3?'#17191b':'#303437',ink=g3?'#eef1f1':'#101315',bulge=8.4,Z=y=>bulge*(1-Math.pow(Math.abs(y-H/2)/(H/2),2.4)),tilt=y=>-Math.atan((Z(y-2)-Z(y+2))/4),keys={};
 const at=(o,x,y,id,z=0,p={})=>{b.put(F,o,P(x,y),z);if(id)k.part(id,o,{zoom:4,...p});return o},ra=(o,x,y,id,z=0)=>{b.put(R,o,P(x,y),z);if(id)k.part(id,o,{zoom:4});return o};
 b.rack(F,P,W,H,[16.8,104.8],col,{d:10,z:-10});k.put(root,k.box(1170*s,(H-.8)*s,572*s,b.body(col)),0,0,(zF-10-286)*s);
 F.add(b.skin({W,H,bulge,d:0,off:bulge,out:{y1:.3,y2:H-.3,L:()=>69,R:()=>1255},c:col}));
 /* a flat sheet bent over the curved front */
 const bend=(w,h,yc,mat,z=.3)=>{const g=new T.PlaneGeometry(w*s,h*s,1,28),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(Z(yc-p.getY(i)/s)+z)*s);g.computeVertexNormals();return new T.Mesh(g,mat)};
 /* speaker grilles: holes 2.5 mm apart, with the round speaker and the square opening of the subwoofer behind them */
 const grille=(x1,x2,flip)=>{const z=8,cv=document.createElement('canvas');cv.width=(x2-x1)*z;cv.height=118*z;const g=cv.getContext('2d');g.fillStyle=g3?'#2b2e31':'#1d2022';g.fillRect(0,0,cv.width,cv.height);g.fillStyle=g3?'#0a0b0c':'#090a0b';g.fillRect(0,0,z,cv.height);g.fillRect(cv.width-z,0,z,cv.height);
  const px=6.87,py=3.48,dk=(x,y)=>Math.hypot(x-75.5,y-53)<36||(x>159&&x<249&&y>22&&y<108);for(let r=0;r<32;r++)for(let i=0;i<(r%2?36:37);i++){const x=4.3+i*px+(r%2)*px/2,y=4.3+r*py,u=flip?x2-x1-x:x;g.fillStyle=dk(x,y)?'#000101':'#0d0f10';g.beginPath();g.arc(u*z,y*z,1.65*z,0,7);g.fill();g.strokeStyle=g3?'#3b3f43':'#2c3033';g.lineWidth=z*.22;g.stroke()}
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;return bend(x2-x1,118,H/2,new T.MeshBasicMaterial({map:t,toneMapped:false}),.4)};
 for(const [x1,x2,id] of [[83.5,340,'spkl'],[984,1240.5,'spkr']]){const g=new T.Group;g.add(grille(x1,x2,id=='spkr'));at(g,(x1+x2)/2,H/2,id,0,{zoom:3})}
 /* headphone socket */
 {const g=new T.Group,n=b.nickel();n.side=T.DoubleSide;g.add(k.mesh(b.lathe([[12.6,0],[12.6,2.2],[11.6,3.2],[9.6,3.2],[8.9,2.2],[8.9,.5]],48),n));k.put(g,k.mesh(new T.CircleGeometry(9*s,36),b.black()),0,0,.6*s);at(g,368.6,61,'phones',Z(61));
  const q=new T.MeshBasicMaterial({color:ink}),i=new T.Group;k.put(i,new T.Mesh(new T.RingGeometry(5*s,6.2*s,28,1,0,Math.PI),q),0,0,0);for(const e of [-1,1])k.put(i,new T.Mesh(new T.PlaneGeometry(2.6*s,6*s),q),e*5.1*s,-2.4*s,0);i.rotation.x=-tilt(90);at(i,368.6,89,null,Z(89)+.5)}
 /* keys */
 for(const [id,t,x,y] of [['soloL','SOLO\nLEFT',409.3,37],['soloR','SOLO\nRIGHT',439,37],['up','CH',409.3,61],['down','CH',439,61],['input','INPUT',409.3,84.5],['mute','',439,84.5]]){const g=new T.Group,L=[];g.add(k.rbox(25.4*s,19.6*s,1*s,3*s,b.black(),.2*s));const cap=k.rbox(23.4*s,17.6*s,5*s,2.4*s,b.body(g3?'#1d2022':'#0b0c0d').clone(),1.3*s);k.put(g,cap,0,0,.4*s);
  if(t){const q=k.text(t,{h:5.6*s,color:'#ffffff',w:600});q.material=q.material.clone();q.material.color.set('#ffffff');k.put(g,q,0,/up|down/.test(id)?3.4*s:0,5.7*s);L.push(q.material)}
  const lm=new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false});L.push(lm);if(id=='up'||id=='down'){const e=id=='up'?1:-1;k.put(g,new T.Mesh(new T.ShapeGeometry(k.shape((e>0?[[-2.6,-2],[2.6,-2],[0,2]]:[[-2.6,2],[0,-2],[2.6,2]]).map(p=>p.map(v=>v*s)))),lm),0,-3.6*s,5.7*s)}
  if(id=='mute'){k.put(g,new T.Mesh(new T.ShapeGeometry(k.shape([[-6,-2],[-3.4,-2],[1,-5.4],[1,5.4],[-3.4,2],[-6,2]].map(p=>p.map(v=>v*s)))),lm),0,0,5.7*s);const d=new T.Mesh(new T.PlaneGeometry(1.5*s,14*s),lm);d.rotation.z=-.72;k.put(g,d,1*s,0,5.8*s)}
  g.traverse(q=>{if(q.material==lm)q.userData.ink=1});g.rotation.x=-tilt(y);keys[id]=L;at(g,x,y,id,Z(y)-.6,{press:1})}
 /* level meters: two rows of 27 lights */
 {const g=new T.Group,seg={L:[],R:[]};for(const [r,y,h] of [['L',40.3,24.5],['R',82.5,24.5]])for(let i=0;i<27;i++){const o=k.rbox(7.8*s,h*s,1.4*s,1.6*s,new T.MeshBasicMaterial({color:'#3b3e40',toneMapped:false}),.3*s);o.userData.ink=1;o.rotation.x=-tilt(y);b.put(g,o,P(465.7+i*10.99,y),Z(y)-.7);seg[r].push(o.material)}F.add(g);k.part('meters',g,{zoom:3});
  const set=(q,i,on)=>{q.color.set(on?(i<16?'#14e02c':i<24?'#ff7a12':'#ff2020'):g3?'#4a4e51':'#a3a9ae').convertSRGBToLinear()};
  const scale=document.createElement('canvas');scale.width=2400;scale.height=112;const tx=new T.CanvasTexture(scale);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;const pl=new T.Mesh(new T.PlaneGeometry(300*s,14*s),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false,depthWrite:false}));b.put(F,pl,P(608.5,61.8),Z(61.8)+.7);
  const draw=st=>{const n=st.meter||0,q=scale.getContext('2d'),vu=n<2;q.clearRect(0,0,2400,112);if(!vu){q.fillStyle='#f3f4f4';q.beginPath();q.roundRect?q.roundRect(26,16,2348,80,16):q.rect(26,16,2348,80);q.fill()}q.fillStyle=vu?ink:'#121416';q.font='600 52px "Barlow Semi Condensed",sans-serif';q.textAlign='center';q.textBaseline='middle';for(const [t,x] of AM_METERS[n][1])q.fillText(t,Math.max(74,Math.min(2326,(3.3+x*(27*10.99))*8)),58);tx.needsUpdate=true};
  const show=x=>{const st={...AM_START,...(x?.am||{})};for(const r of ['L','R'])seg[r].forEach((q,i)=>set(q,i,i<st[r]));draw(st);const lit={soloL:st.solo=='L',soloR:st.solo=='R',mute:st.mute};for(const id in keys)keys[id].forEach(q=>q.color.set(lit[id]?'#25e04a':'#eef1f1').convertSRGBToLinear())};k.screens.push(show);show()}
 for(const [t,y] of [['L',40.6],['R',81]])b.put(F,k.text(t,{h:5.4*s,color:ink,w:600}),P(762.6,y),Z(y)+.5);
 /* display, bent over the front */
 {const g=new T.Group,scr=k.screen(128.6*s,97.3*s,960,(c,w,h,st)=>{AM_LCD(c,w,h,{...AM_START,...(st?.am||{})},m);c.globalCompositeOperation='destination-in';const r=w*.035;c.beginPath();c.moveTo(r,0);c.arcTo(w,0,w,h,r);c.arcTo(w,h,0,h,r);c.arcTo(0,h,0,0,r);c.arcTo(0,0,w,0,r);c.fill();c.globalCompositeOperation='source-over'});scr.material.transparent=true;const f=bend(128.6,97.3,61.4,scr.material,.5);scr.geometry=f.geometry;g.add(scr);const ed=bend(130.4,99.1,61.4,b.black(),.35);g.add(ed);at(g,844.3,61.4,'lcd',0,{zoom:3.6})}
 /* volume knob */
 {const g=new T.Group,t=new T.Group;g.add(k.mesh(b.lathe([[27,0],[27,1.6],[25.6,2.4],[22.5,1.6]],64),b.black()));t.add(k.mesh(b.lathe([[22.4,1],[22.4,24],[21.6,26.4],[20,27.8],[17.6,27.8],[16.8,27],[0,27]],72),b.body('#1a1d1f',{roughness:.5})));g.add(t);at(g,946.9,60.8,'vol',Z(61)-.4,{turn:1});const q=new T.Mesh(new T.ShapeGeometry(k.shape([[-7.5,-2],[7.5,-2],[7.5,2]].map(p=>p.map(v=>v*s)))),new T.MeshBasicMaterial({color:ink}));q.rotation.x=-tilt(96);at(q,946.5,96,null,Z(96)+.5)}
 for(const [t,x,x2,c] of [['12G',8,36,'#f0a017'],['SDI',39,62,g3?'#c3c8ca':'#a9aeb1']]){const q=k.text(t,{h:12*s,color:c,w:700,align:'left'});q.scale.x=(x2-x)*s/q.geometry.parameters.width;b.put(F,q,P(x,61),.6)}
 /* rear */
 b.line(R,P,[[78,3],[1246,3]],g3?'#0b0c0d':'#1b1e20',1.4);
 const lb=(t,x,y,h=6)=>b.text(R,t,P(x,y),h,{c:'#e4e8e8',z:.5});
 ra(b.iecf(84.5,93.8),132.8,61.3,'ac');ra(b.rj45(45,37.4),428.5,82,'net');ra(C.usbc(),486,96,'usb',.3);ra(C.hdmi(),541.3,91.8,'hdmi',.3);const sy=g3?83.2:88;ra(b.bncs([[0,0]],1),601.8,sy,'sdiin');ra(b.bncs([[0,0]],1),650.4,sy,'sdiout');
 ra(C.xlrf(),711.2,66.6,'aes');ra(C.xlrf(),774.2,66.6,'anl');ra(C.xlrf(),837.6,66.6,'anr');
 const rca=(c,y,id)=>{const o=C.rca(c);if(g3)o.traverse(q=>{if(q.isMesh&&q.material.metalness==1)(q.material=q.material.clone()).color.set('#dba63c').convertSRGBToLinear()});ra(o,903.5,y,id)};rca('#eceeee',44.8,'rcal');rca('#c01f26',83.2,'rcar');ra(b.screw(7,1,'#0c0e0f'),927.8,64.3);
 const ly=110.4;lb(g3?'10G 2110 IP':'ETHERNET',428.5,ly);lb('USB',486,ly);lb(g3?'HDMI 4K OUT':'HDMI OUT',541.3,ly);if(g3){lb('12G-SDI IN',601.8,ly);lb('12G-SDI OUT',650.4,ly)}else{lb('SDI IN',601.8,60);lb('SDI LOOP OUT',650.4,60)}lb('AES/EBU IN',711.2,ly);lb('L',774.2,101.4);lb('R',837.6,101.4);b.bracket(R,P,744.5,917.6,ly,'ANALOG AUDIO IN',{h:6});lb('STEREO IN',903.5,19.8);lb('L',925.6,42.9);lb('R',925.6,81.3);
 /* sides: x = pixels behind the front of the ears */
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,585*s),q=(o,x,y,z=.3)=>b.put(g,o,[(zF-x)*s*n,(H/2-y)*s],z);
  const z=8,cv=document.createElement('canvas');cv.width=384*z;cv.height=86*z;const c=cv.getContext('2d');c.fillStyle='#020303';for(let r=0;r<9;r++)for(let i=0;i<(r%2?34:35);i++){c.beginPath();c.arc((5+i*11+(r%2)*5.5)*z,(5+r*9.45)*z,4.2*z,0,7);c.fill()}const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;q(new T.Mesh(new T.PlaneGeometry(384*s,86*s),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false})),296.5,62.4);
  q(b.screw(9,1,'#0c0e0f'),30,96.6);q(b.screw(8.7,1,'#0c0e0f'),554.6,95.5);for(const y of [29,90.5])q(b.hole(5.6),519.6,y)}
 return b};
