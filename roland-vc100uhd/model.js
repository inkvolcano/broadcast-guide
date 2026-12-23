/* Roland VC-100UHD in 3D. All numbers are millimetres. Scale: 1/40 unit per mm. Case 210 x 43 x 284.5 mm.
   Positions were measured in Roland's dimension drawing (dimensions.pdf on the product page) and in Roland's straight product photos; printing and colours from the photos.
   x = from the middle (seen from the front), y = up from the middle of the case, z = distance behind the front. */
function buildVC100(k){
 const s=1/40,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,ZF=142.25,HH=21.5,root=k.group(null,0,0,0);let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),COVER=dk('#0d0d0e',.92,.04),BAND=dk('#1a1a1b',.74,.09),PAN=dk('#0c0c0d',.6,.1),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),KNOB=dk('#111112',.62,.1),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),ALU=k.mat('#a9adb3',{metalness:.35,roughness:.55}),RIM=k.mat('#9b9d9f',{metalness:.45,roughness:.45}),BLK=dk('#2c2c2e',.5,.16);
 const on=[];k.screens.push(S=>{cur=S;on.forEach(f=>f(S))});
 const F=k.face(root,'left',0,0,u(ZF)),B=k.face(root,'right',0,0,u(-ZF)),TP=k.face(root,'top',0,u(HH),0),L_=k.face(root,'front',u(-105),0,0),R_=k.face(root,'rear',u(105),0,0),LZ=z=>ZF-z,RZ=z=>z-ZF;
 const block=(w,h,z0,z1,m,b,r=.8)=>{const g=new T.Group,o=rb(w,h,z1-z0,r,m,b);put(g,o,0,0,-z1);put(F,g,0,0,0);return g},bs=r=>{const o=P.cross(r);o.children[0].material=BLK;return o};

 /* ---------- case ---------- */
 block(209.4,42.2,35.6,283.4,HOLE,0);block(210,42.6,35.3,283.6,COVER,.3);block(207.2,42.9,.6,35,BAND,.4);
 for(const q of [-1,1]){const g=new T.Group;put(g,rb(10.9,43,1.6,.9,ALU,.35),q*99.55,0,-1.6);put(g,rb(1.3,43,34.8,.3,ALU,.2),q*104.35,0,-35);put(F,g,0,0,0);k.part('brackets',g);for(const y of [16.5,-16.5]){const h=new T.Group,[X,Y]=[q*99.2,y];h.add(rg(3.5,1.9,.5,NI2));put(h,cy(3.2,1.9,CHR,{top:2.9}),0,0,.4);put(h,cy(1.7,.06,k.mat('#4a4337',{metalness:.7,roughness:.4}),{seg:6}),0,0,2.3);put(h,cy(.75,.5,NI2),0,0,2.35);put(F,h,X,Y,0)}}
 {const o=P.rr(210,42.6,1),i=P.rr(204,38,.6).reverse();put(B,P.holed(P.shape(o),[i],1.1,RIM,.15),0,0,-.9);put(B,rb(204.6,38.6,.3,.6,PAN),0,0,-.7)}
 for(const x of [-90,0,90])put(TP,bs(3),x,28.6-ZF,0);put(TP,bs(3),-5.2,278-ZF,-.2);
 /* side openings and screws */
 const V=(f,x,y,w,h)=>{const g=new T.Group;g.add(rb(w,h,.12,Math.min(w,h)/2,HOLE));put(f,g,x,y,0);k.part('vents',g)};
 for(const [f,X] of [[L_,LZ],[R_,RZ]]){for(let i=0;i<29;i++)V(f,X(138+4.665*i),9.2,2.4,15.2);for(let i=0;i<10;i++)V(f,X(205+4.55*i),-8.8,2.4,15);for(let i=0;i<9;i++)V(f,X(138+4.5*i),-8.8,2.4,15);for(let i=0;i<8;i++)V(f,X(65.1+4.53*i),.5,2.4,14.3);
  for(const z of [278,192,55.6])put(f,bs(3),X(z),-7.5,0);for(const y of [9.6,-10.4])put(f,bs(2.9),X(18.7),y,.1);put(f,rg(2.3,1.9,.12,NI),X(110.9),-.4,0);put(f,cy(1.9,.1,HOLE),X(110.9),-.4,0)}

 /* ---------- printing ---------- */
 const sheet=(f,w,h,z,draw,cx=0,cy0=0)=>{const q=12,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,cx,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.translate(w/2-cx,h/2+cy0);g.fillStyle=g.strokeStyle='#dfe1e1';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,w,o={})=>{g.save();g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(w)g.scale(w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()},ln=(g,x0,x1,y)=>{g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke()};

 /* ---------- front. X, Y = pixel in the straight photo of the front, 1680 px wide ---------- */
 const X=p=>(p-840)/8,Y=p=>(p-174)/8,U=p=>-Y(p);
 put(F,rb(186,30,.12,1,PAN,.02),X(839.5),U(188),-.5);
 sheet(F,186,42,-.3,g=>{const t=(s,x,y,h,w)=>tx(g,s,X(x),Y(y),h,w);t('4K VIDEO SCALER',1248,40,2.05,24.6);t('VC-100UHD',1453,44,3,22.8);t('SETUP',1119.5,117,2,8.7);t('EXIT',1119,225.5,2,6.1);t('PAGE/CURSOR',1295,86,2,20.4);t('(PUSH) ENTER',1295,257,2,19);t('VALUE',1503.5,86,2,9.1)});
 for(const [id,x] of [['page',1296],['value',1507]]){const g=new T.Group,q=[[0,0],[8.1,0],[8.1,.5],[7.95,1],[7.85,2],[7.35,13.2],[7.05,14.1],[6.5,14.5],[0,14.5]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(q,64),KNOB);b.rotation.x=Math.PI/2;g.add(b);put(g,rg(8.25,7.9,.3,k.mat('#8b8e90',{metalness:.6,roughness:.35})),0,0,.3);put(F,g,X(x),U(170),-.4);k.part(id,g,{press:1,turn:1,at:[0,0,u(14)]})}
 {const g=new T.Group;put(g,rb(8.9,8.9,.2,1,HOLE),0,0,-.45);const cap=k.ext(P.shape(P.rr(8,8,1)),u(2.2),k.mat('#cfd2d2',{roughness:.4,metalness:0}),u(.4)),fc=flat(new T.ShapeGeometry(P.shape(P.rr(7,7,.8)),4),ink('#ccc'));put(g,cap,0,0,-.4);put(g,fc,0,0,2.27);put(F,g,X(1119.5),U(171),0);k.part('setup',g,{press:1,at:[0,0,u(2)]});on.push(S=>{const c=col(VC.light(S));fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.55)})}
 {const g=new T.Group,c=document.createElement('canvas');c.width=1536;c.height=384;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;put(g,rb(91.3,24.2,.25,1.1,dk('#10141d',.35,.18),.08),0,0,-.4);const o=flat(new T.PlaneGeometry(u(86),u(21.5)),new T.MeshBasicMaterial({map:t,toneMapped:false}));put(g,o,-.3,.2,.02);put(F,g,X(577),U(188.5),0);k.part('lcd',g);
  on.push(S=>{const L=S.lcd!==undefined?S.lcd:{h:'Main Processing',en:1,a:'lr',rows:['Input      CH.1'.padEnd(36),'Output                         1080p','                             59.94Hz','FTB/FRZ                         THRU'],tg:[[0,15,'[SDI]'],[1,11,'[SDI]'],[1,14.6,'[HDMI]']]};x.fillStyle='#10141d';x.fillRect(0,0,1536,384);VC.lcd(x,0,0,1536,384,L,!!L,Math.max(10,S.br||8),S.ct||16);t.needsUpdate=true})}

 /* ---------- rear. RX, RY = pixel in the straight photo of the rear, 1680 px wide ---------- */
 const RX=p=>(p-840)/7.905,RY=p=>(p-169.5)/7.85,bp=(o,x,y,z=-.4)=>put(B,o,RX(x),-RY(y),z);
 sheet(B,204,40,-.3,g=>{const t=(s,x,y,h=1.95,w)=>tx(g,s,RX(x),RY(y),h,w&&w/7.905),l=(a,b,y)=>ln(g,RX(a),RX(b),RY(y));g.lineWidth=.26;
  t('Patent: roland.cm/patents',154,41,1.55,213);l(110,262,54);t('AUDIO IN/OUT',369,42,1.95,146);for(const [a,n,b,c,x] of [[648,'LINE IN',741,835,68],[925,'LINE OUT',1018,1112,90]]){t('R',a,42);t(n,b,42,1.95,x);t('L',c,42);l(a+13,b-x/2-6,42);l(b+x/2+6,c-13,42)}
  t('REMOTE',1379,42,1.95,81);t('DC IN',1524,50.5,1.95,53);t('(PSB-14U)',1525,289,1.95,92);t('USB HOST',121,303,1.95,97);t('STREAMING',280,303,1.95,117);t('IN',394,221,1.95,20);t('OUT',589,221,1.95,41);
  t('HDMI UHD',539,303,1.95,104);l(385,481,303);l(598,694,303);t('THRU',795,189.5,1.95,53);t('IN',928,189.5,1.95,20);t('OUT',1063,189.5,1.95,41);t('12G SDI',929,303,1.95,73);l(748,887,303);l(971,1110,303);t('IN',1197,189.5,1.95,20);t('THRU/OUT',1328,189.5,1.95,106);t('REFERENCE',1261,303,1.95,109);l(1152,1203,303);l(1320,1371,303);
  const tr=(x,q)=>{g.beginPath();g.moveTo(RX(x+q*12),RY(277));g.lineTo(RX(x-q*12),RY(267));g.lineTo(RX(x-q*12),RY(287));g.fill()};g.globalAlpha=.8;tr(857,-1);tr(1265,1);g.globalAlpha=1;
  /* earth sign, and the light bar between the round sockets */
  const e=RX(107),h=RY(141);g.beginPath();g.moveTo(e,RY(118));g.lineTo(e,h);g.moveTo(RX(90),h);g.lineTo(RX(124),h);for(const v of [92,107,122]){g.moveTo(RX(v),h);g.lineTo(RX(v-5),RY(150))}g.stroke();g.fillStyle='#b9bbbc';for(const x of [740,1018])g.fillRect(RX(x)-1.6,RY(101),3.2,2)});
 const vent=(x,y,w,h)=>{const g=new T.Group;g.add(rb(w/7.905,h/7.85,.1,Math.min(w,h)/7.9/2,HOLE));bp(g,x,y,-.42);k.part('vents',g)};
 for(const x of [607,879,1152])vent(x,108.5,21,77);for(const x of [358,538,719])vent(x,239,21,75);vent(1248,64.5,77,21);
 for(const [x,y] of [[121,208],[445,188],[631,188],[741,163.5],[1018,163.5],[1248,129]]){bp(rg(3.6,2.7,.12,k.mat('#a7a9a9',{metalness:.3,roughness:.5})),x,y);bp(bs(2.8),x,y)}
 const sil=(x,y,r=2.4)=>{const g=new T.Group;g.add(rg(r+.6,r,.15,NI2));g.add(cy(r,1.2,CHR,{top:r*.8}));for(const w of [[r,.5],[.5,r]])put(g,bx(w[0],w[1],.1,HOLE),0,0,1.2);bp(g,x,y);return g};
 for(const x of [849,984,1118,1260])sil(x,215);
 {const g=new T.Group;g.add(rg(3.7,2.9,.25,CHR));g.add(cy(2.9,1.9,CHR,{top:2.4}));for(const w of [[3.2,.7],[.7,3.2]])put(g,bx(w[0],w[1],.1,HOLE),0,0,1.9);bp(g,107,93);k.part('gnd',g)}
 /* 25-pin audio connector, sockets */
 {const g=new T.Group,dx=19,d=(w,h,t,r)=>{w+=dx;const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
  g.add(P.holed(P.shape(d(21.2,11.8,2.2,2.6)),[d(17.9,8.9,1.75,1.9).reverse()],1.2,NI2,.2));g.add(P.holed(P.shape(d(19.3,10.4,1.9,2.2)),[d(17.9,8.9,1.75,1.9).reverse()],5.2,CHR,.25));g.add(pl(d(18,9,1.75,1.9),4.4,k.mat('#121213',{roughness:.6})));for(const [n,y] of [[13,1.5],[12,-1.4]])for(let i=0;i<n;i++)put(g,cy(.72,.12,HOLE),(i-(n-1)/2)*2.76,y,4.4);
  for(const a of [-1,1]){put(g,cy(2.9,2.4,NI2,{seg:6}),a*23.6,0,0);put(g,rg(2.3,1.35,1.6,CHR),a*23.6,0,2.4);put(g,cy(1.35,.2,HOLE),a*23.6,0,3)}bp(g,369,106.5);k.part('audio',g,{at:[0,0,u(5)]})}
 for(const [id,x,c] of [['linein',684,'#7a0409'],['linein',796,'#dcdde0'],['lineout',963,'#7a0409'],['lineout',1074,'#dcdde0']]){const g=new T.Group;g.add(rg(5.6,4.9,.5,NI2));put(g,rg(5,4.4,2,CHR));put(g,rg(4.15,3.45,8,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,7.6,c[1]=='7'?dk(c,.5,.1):k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,7,NI),0,0,.6);bp(g,x,109);k.part(id,g,{at:[0,0,u(8)]})}
 {const g=new T.Group;const j=P.rj45(false);j.remove(...j.children.slice(-2));g.add(j);bp(g,1379,118);k.part('remote',g);for(const x of [1300,1457])bp(cy(.8,.08,HOLE),x,161)}
 {const g=new T.Group;g.add(rb(3.2,1.6,.1,.2,HOLE));bp(g,1524,72.5);const h=new T.Group;h.add(rg(2.1,1.6,.15,k.mat('#c9cbcb',{metalness:.3,roughness:.5})));h.add(cy(1.6,.1,HOLE));bp(h,1524,118.5);k.part('stop',h);k.part('stop',g)}
 {const g=new T.Group;g.add(rg(4.1,3.1,1,GLOSS));g.add(cy(3.1,.15,HOLE));put(g,rg(2.2,1.7,.5,k.mat('#3a3c3e')),0,0,.1);put(g,cy(.9,.8,NI2),0,0,.2);bp(g,1524,234);k.part('dc',g)}
 {const g=new T.Group;g.add(rb(13.6,6.2,.12,.4,HOLE));g.add(P.fr(13.8,6.5,.7,.4,.6,CHR));put(g,rb(11.6,2,.8,.2,k.mat('#1a1b1c')),0,1,.1);for(let i=0;i<4;i++)put(g,bx(1,.1,.75,P.GOLD),-3.4+i*2.3,-.1,.1);bp(g,121,253.5);k.part('host',g)}
 {const g=new T.Group,BL=dk('#04346f',.5,.12);g.add(rb(12,13,.12,.4,HOLE));g.add(P.fr(12.6,13.6,.9,.4,.6,CHR));put(g,rb(8.6,3.1,.9,.4,BL),0,4.3,.1);put(g,rb(10.2,6.6,.35,.4,dk('#03234c',.55,.1)),0,-1.8,.1);put(g,rb(5.8,3.5,.9,.3,BL),0,-1.7,.15);for(const q of [-1,1]){put(g,bx(.9,.12,.8,P.GOLD),q*1.4,.15,.15);put(g,bx(.9,.12,.8,P.GOLD),q*1.4,-3.55,.15)}bp(g,280,232.5);k.part('usb',g)}
 for(const [id,x] of [['hdmiin',445.5],['hdmiout',632]]){const g=new T.Group;put(g,P.hdmi(),0,0,-.1);bp(g,x,257);k.part(id,g)}
 const TAN=k.mat('#a08f72',{roughness:.5,metalness:0}),bnc=()=>{const g=new T.Group;g.add(cy(6.2,2,NI2,{seg:8}));put(g,rg(5.6,3.6,1,NI),0,0,2);put(g,rg(4.85,3.7,10.2,NI),0,0,3);put(g,rg(5.1,3.7,.6,NI),0,0,12.8);put(g,cy(3.8,.3,NI2),0,0,3);put(g,cy(3,8,TAN),0,0,3.2);put(g,rg(1.1,.5,1.3,P.GOLD),0,0,11);put(g,cy(.5,.2,HOLE),0,0,11.4);for(const q of [-1,1]){const h=new T.Group,p=cy(.95,1.9,NI,{seg:16});p.rotation.y=q*Math.PI/2;h.add(p);put(g,h,q*4.6,0,9.6)}return g};
 for(const [id,x] of [['sdithru',793],['sdiin',929],['sdiout',1064],['refin',1198],['refout',1327]]){const g=bnc();bp(g,x,249.5);k.part(id,g,{at:[0,0,u(12)]})}
 P.backlight(root);P.finish(root);
}
