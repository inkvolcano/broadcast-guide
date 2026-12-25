/* Datavideo SE-1200MU in 3D. All numbers are millimetres, scale 1/40 unit per mm.
   Size: case 440 x 44 x 214.8 mm, feet 5 mm, connectors stand 20 mm out (manual, page 87).
   Positions were measured in the drawings on pages 9 and 63 (5.93 px per mm). Colours: photos of an earlier unit.
   X = from the left edge of the case as you look at that side, H = height above the bottom plate. */
function buildSE1200(k){
 const s=1/40,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,W=440,HT=44,D=214.8,root=k.group(null,0,0,0),HOLE=new T.MeshBasicMaterial({color:'#020203',toneMapped:false});
 const col=c=>new T.Color(c).convertSRGBToLinear(),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const BODY=P.dark('#23272f',.78,{reflectivity:.12,envMapIntensity:.5}),LID=P.dark('#262a31',.82,{reflectivity:.1,envMapIntensity:.4}),SEAM=k.mat('#0b0d10',{roughness:1,metalness:0}),BLK=P.dark('#0b0c0e',.75,{reflectivity:.1,envMapIntensity:.4}),STEEL=k.mat('#c9ccce',{metalness:.85,roughness:.34});
 for(const m of [BODY,LID,BLK])m.color.convertSRGBToLinear();
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2)),TP=k.face(root,'top',0,u(HT/2),0),L=k.face(root,'front',u(-W/2),0,0),Q=k.face(root,'rear',u(W/2),0,0),B=k.face(root,'bottom',0,u(-HT/2),0);
 const x=v=>v-W/2,y=h=>h-HT/2;
 const cross=(r,c)=>{const g=new T.Group,m=c||STEEL,d=cy(r,r*.45,m,{top:r*.72});g.add(d);for(const a of [0,1]){const q=bx(r*1.15,r*.24,.08,HOLE);q.rotation.z=.785+a*1.571;put(g,q,0,0,r*.45)}return g};

 /* ---------- case ---------- */
 put(root,rb(W-2.4,HT-1.2,D-3.2,.4,BODY,.2),0,-.6,-(D-3.2)/2);
 /* front plate with 32 slanted openings */
 const slot=i=>{const a=255.2+i*5.01,b=a+4.1,r=1,h0=28.6,h1=38.1,t=Math.atan2(h1-h0,b-a),o=[];for(let n=0;n<=8;n++){const q=t+Math.PI/2-Math.PI*n/8;o.push([x(b)+Math.cos(q)*r,y(h1)+Math.sin(q)*r])}for(let n=0;n<=8;n++){const q=t-Math.PI/2-Math.PI*n/8;o.push([x(a)+Math.cos(q)*r,y(h0)+Math.sin(q)*r])}return o};
 {const g=new T.Group;g.add(P.holed(P.shape(P.rr(W,HT,.5)),Array.from({length:32},(_,i)=>slot(i)),1.6,BODY,.15));put(F,g,0,0,-1.6);put(F,rb(166,16,.2,1,HOLE),x(336),y(33.3),-1.65);
  const v=new T.Group;v.add(rb(162,13,.02,1,new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:0,depthWrite:false})));put(F,v,x(334.8),y(33.3),.05);k.part('vents',v)}
 /* lid: covers the top and folds over the sides, leaves 10 mm of the front plate free */
 put(TP,rb(W,D-10,1.2,.3,LID,.2),0,5,-1.2);put(TP,rb(W,8.6,1.2,.3,BODY,.2),0,-D/2+4.4,-1.2);put(TP,rb(W-1,.7,.1,.2,SEAM),0,-D/2+9.4,-.1);
 for(const f of [L,Q])put(f,rb(D-14,12,.7,.3,LID,.1),f==L?-6:6,HT/2-6.6,-.5);
 for(const a of [8,220.4,432.4])for(const d of [5.5,197.8])put(TP,cross(2.4),x(a),D/2-d,0);

 /* ---------- rack ears: a plate along the side and a lip at the front ---------- */
 const ear=(f,sg)=>{const g=new T.Group,n=12,o=[],z0=-D/2+1,z1=D/2-14.7,h0=-20.7,h1=20.7,r=9;/* seen from the side, first number = towards the rear */
  o.push([z0,h0],[z1-r,h0]);for(let i=1;i<n;i++){const a=-Math.PI/2+i/n*Math.PI/2;o.push([z1-r+Math.cos(a)*r,h0+r+Math.sin(a)*r])}o.push([z1,h0+r],[z1,h1-r]);for(let i=1;i<n;i++){const a=i/n*Math.PI/2;o.push([z1-r+Math.cos(a)*r,h1-r+Math.sin(a)*r])}o.push([z1-r,h1],[z0,h1]);
  const pts=o.map(p=>[p[0]*-sg,p[1]]);g.add(pl(sg<0?pts:pts.reverse(),2.3,BODY,.2));
  for(const d of [31.8,111.2,190.6])put(g,cross(4.7),(D/2-d)*-sg,.6,2.3);
  for(const d of [15,184])put(g,rg(1.8,.9,3.6,STEEL),(D/2-d)*-sg,16.2,.2);
  put(f,g,0,0,0);return g};
 const eL=ear(L,1),eR=ear(Q,-1);k.part('ears',eL);k.part('ears',eR);
 for(const q of [-1,1]){const oval=(cx,h)=>P.rr(9.6,7.4,3.7,cx,y(h),8).reverse(),g=new T.Group,w=22.6,h=42.2,r=4,o=[];o.push([-w/2,-h/2]);for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;o.push([w/2-r+Math.cos(a)*r,-h/2+r+Math.sin(a)*r])}for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;o.push([w/2-r+Math.cos(a)*r,h/2-r+Math.sin(a)*r])}o.push([-w/2,h/2]);
  const c=q*(W/2+w/2),sh=o.map(p=>[p[0]*q,p[1]]);if(q<0)sh.reverse();g.add(P.holed(P.shape(sh),[oval(q*1,37.8),oval(q*1,6.1)],2.4,BODY,.15));put(F,g,c,0,-2.4);k.part('ears',g,{at:[0,0,u(2.4)]})}
 /* feet */
 const feet=new T.Group;for(const a of [20,420.6])for(const d of [19.7,186.3])put(feet,cy(12.6,5,k.mat('#0d0e10',{roughness:.95,metalness:0}),{top:11}),x(a),D/2-d,0);B.add(feet);feet.scale.y=-1;

 /* ---------- printing ---------- */
 const INK='#dfe3e6',tx=(g,t,X,H,h,o={})=>{g.save();g.fillStyle=o.c||INK;g.font=`${o.b||700} ${h/.72}px "Barlow",Arial,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.translate(X,HT-H+h/2);const m=g.measureText(t).width;g.scale(o.w?o.w/m:1.25,1);g.fillText(t,0,0);g.restore()};
 const sheet=(f,z,draw)=>{const q=9,c=document.createElement('canvas');c.width=W*q;c.height=HT*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(W),u(HT)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.strokeStyle=g.fillStyle=INK;draw(g);t.needsUpdate=true;k.screens.forEach(f=>f({}))};go();document.fonts?.load?.('700 44px Barlow').then(go)};
 sheet(F,.06,g=>{tx(g,'datavideo',25.6,35.2,6.6,{w:41});g.fillStyle='#7fb9e2';g.fillRect(55.2,HT-36.6,36.8,4.8);tx(g,'SE-1200 MU',73.6,34.2,2.6,{w:32.6,c:'#22262d'});tx(g,'HD 6-CH DIGITAL VIDEO SWITCHER',141,34.2,2.6,{w:92.6});tx(g,'POWER',20,4.7,1.9,{w:11.6})});
 sheet(R,.06,g=>{const Y=h=>HT-h,ln=(a,b,c,d,w=.45)=>{g.lineWidth=w;g.beginPath();g.moveTo(a,Y(b));g.lineTo(c,Y(d));g.stroke()},box=(a,b,r=1)=>{g.lineWidth=.35;g.beginPath();g.roundRect(a,Y(39),b-a,32.4,r);g.stroke()},cut=(t,X,H,h,w)=>{g.clearRect(X-w/2-1.4,Y(H)-1.5,w+2.8,3);tx(g,t,X,H,h,{w})};
  box(4.7,232.7);box(233.9,297);ln(139.6,39,139.6,6.6,.35);cut('VIDEO IN',72,39,2.1,17.5);cut('VIDEO OUT',190,39,2.1,21.5);cut('AUDIO IN',265,39,2.1,17);
  for(const [t,X] of [['HDMI 1',17.2],['HDMI 2',42.4],['SDI 1',67.6],['SDI 2',87.8],['SDI 3',107.6],['SDI 4',127.8],['SDI 1',152.8],['SDI 2',172.8],['HDMI 1',197.4],['HDMI 2',222.4]])tx(g,t,X,28.2,1.9,{w:t[0]=='H'?12:9.4});
  ln(68,16,128,16,1);ln(153.1,16,173.2,16,1);for(const X of [18.1,43,198.1,223.1])ln(X,23,X,14,.9);
  tx(g,'CH1',261.3,32.5,1.9,{w:7});tx(g,'CH2',291.8,32.5,1.9,{w:7.6});tx(g,'GPI',302.3,26.4,1.9,{w:6.6});ln(302.3,24,302.3,12.2,.9);tx(g,'ETHERNET',320,26.4,1.9,{w:21});tx(g,'RS-232',351.4,39.4,1.9,{w:14.6});tx(g,'TALLY',351.4,23.5,1.9,{w:11.4});tx(g,'DC IN',417,29.8,1.9,{w:10.4});tx(g,'12V 19W',417.4,26.6,1.9,{w:16});
  /* earth sign, CE and the crossed-out bin */
  ln(430.4,17.9,430.4,9.2,.4);ln(427.7,9.2,433.1,9.2,.4);ln(428.7,8.1,432.1,8.1,.4);ln(429.6,7,431.2,7,.4);tx(g,'CE',339,7,2.8,{w:6});
  g.lineWidth=.35;g.strokeRect(330.6,Y(8.4),2.8,3.2);g.beginPath();g.moveTo(330.2,Y(8.8));g.lineTo(333.8,Y(8.8));g.moveTo(329.8,Y(9.4));g.lineTo(334.2,Y(4.8));g.moveTo(334.2,Y(9.4));g.lineTo(329.8,Y(4.8));g.stroke();g.fillRect(330,Y(4.2),4,.9)});

 /* ---------- front ---------- */
 {const g=new T.Group;g.add(rb(15.1,21.2,1.3,.6,BLK,.3));put(g,rb(10.6,16.4,.1,.4,HOLE),0,0,1.3);const red=k.mat(col('#8a1a1e'),{roughness:.5,metalness:0}),o=new T.Group;
  /* rocker, pressed at the ON side */
  const pr=k.ext(new T.Shape([[-7.9,0],[7.9,0],[7.9,1.3],[.2,2.2],[-7.9,5]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.8),red,u(.25));pr.rotation.set(Math.PI/2,Math.PI/2,0);pr.position.set(u(-4.9),0,0);o.add(pr);put(g,o,0,0,1);
  const t1=P.text('ON',2.6,{color:'#f3f3f1'}),t2=P.text('OFF',2.6,{color:'#f3f3f1'});t1.rotation.x=-.11;t2.rotation.x=-.33;put(g,t1,0,3.9,2.95);put(g,t2,0,-4.2,4.95);put(F,g,x(20.05),y(17.5),0);k.part('power',g,{at:[0,0,u(4)]})}
 {const g=new T.Group;g.add(rg(2.8,1.7,.8,STEEL));g.add(cy(1.7,.7,k.mat('#25282c',{roughness:.3})));put(F,g,x(35.1),y(14.1),0)}

 /* ---------- rear ---------- */
 const hdmi=(id,X)=>{const g=new T.Group;put(g,P.hdmi(),0,0,0);put(g,cross(2.6),0,10,0);
  /* cable shelf under the socket, held by two screws */
  const z=new T.Group;z.add(rb(22,7.6,1.2,.8,BLK,.2));for(const a of [-6,6])put(z,cross(2.3),a,-.4,1.2);const hs=[[0,8.5,5.4,3.6],[0,15.6,5.4,3.6]].map(q=>P.rr(q[2],q[3],.3,q[0],q[1]-10,3).reverse()),n=(a,b)=>[[a,b]],w=11,sh=[[-w,-10],[w,-10],[w,-3.3],[w-2,-3.3],[w-2,.3],[w,.3],[w,3.8],[w-2,3.8],[w-2,7.4],[w,7.4],[w,10],[-w,10],[-w,7.4],[-w+2,7.4],[-w+2,3.8],[-w,3.8],[-w,.3],[-w+2,.3],[-w+2,-3.3],[-w,-3.3]],p=P.holed(P.shape(sh),hs,1.2,BLK,.1),h=new T.Group;h.add(p);h.rotation.x=Math.PI/2;put(z,h,0,3.8,10);
  for(const a of [-1,1]){const e=pl([[0,0],[20,0],[20,-3.9],[0,-7.4]],1,BLK,.1);e.rotation.y=-Math.PI/2;put(z,e,a<0?-10:11,3.8,0)}
  put(g,z,0,-9.2,0);put(R,g,x(X),y(13),0);k.part(id,g,{at:[0,0,u(2)]})};
 hdmi('in5',18.1);hdmi('in6',43);hdmi('hout1',198.1);hdmi('hout2',223.1);
 const bnc=(id,X)=>{const g=P.bnc(20);put(R,g,x(X),y(16),0);k.part(id,g)};[68,88.1,108,128.1].forEach((X,i)=>bnc('in'+(i+1),X));bnc('out1',153.1);bnc('out2',173.2);
 for(const [id,X] of [['xlr1',250.3],['xlr2',280.3]]){const g=P.xlr('f3');put(R,g,x(X),y(21.9),0);k.part(id,g)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,BLK));put(g,rg(2.1,1.75,1,STEEL));g.add(cy(1.75,.1,HOLE));put(R,g,x(302.3),y(12.2),0);k.part('gpi',g)}
 {const g=P.rj45();g.scale.set(.9,1.12,1);put(R,g,x(320),y(16.4),0);k.part('lan',g)}
 {const g=P.de9();put(R,g,x(351.4),y(31.7),0);k.part('rs232',g)}
 /* 15-pin high density socket: same shell, three rows of five */
 {const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(20,11.6,2,2.6)),[sh(17,8.7,1.7,1.8).reverse()],3.6,P.CHR,.35));g.add(pl(sh(17.2,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){const X=-4.6+i*2.3-(r==1?1.15:0)+(r==1?.0:0),Y=2.1-r*2.05;put(g,rg(.75,.4,.2,P.GOLD),X,Y,3);put(g,cy(.4,.1,HOLE),X,Y,3)}
  for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*12.45,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*12.45,0,2.6);put(g,cy(1.35,.2,HOLE),a*12.45,0,3.2)}put(R,g,x(351.4),y(15.9),0);k.part('tally',g)}
 /* fan opening with a perforated grille and four screws */
 {const g=new T.Group;g.add(cy(12.2,.12,k.mat('#17191d',{roughness:.9})));const geo=new T.CircleGeometry(u(.78),6),pts=[];for(let r=-7;r<=7;r++)for(let c=-7;c<=7;c++){const X=c*2+(r&1),Y=r*1.74;if(Math.hypot(X,Y)<11)pts.push([X,Y])}const im=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:'#000',toneMapped:false}),pts.length),m=new T.Matrix4;pts.forEach((p,i)=>{m.makeTranslation(u(p[0]),u(p[1]),u(.16));im.setMatrixAt(i,m)});g.add(im);put(g,rg(12.4,11.7,.3,BLK));for(const a of [-12.1,12.1])for(const b of [-12.1,12.1])put(g,cross(2.9,BLK),a,b,0);put(R,g,x(390.6),y(20.6),0);k.part('fan',g)}
 {const g=new T.Group;g.add(cy(5.8,1.8,STEEL,{seg:6}));for(let i=0;i<4;i++)put(g,rg(4.3,2.9,.5,STEEL),0,0,1.8+i*.8);g.add(cy(2.9,2.2,HOLE));put(g,cy(.9,4,STEEL));put(R,g,x(417.6),y(17.7),0);k.part('dc',g)}
 {const g=new T.Group,m=k.mat('#1b1d20',{metalness:.4,roughness:.45});g.add(cy(2.2,3,STEEL));put(g,cy(4.8,12.6,m,{seg:40}),0,0,2.4);for(let i=0;i<32;i++){const a=i/32*Math.PI*2;put(g,bx(.5,.5,11.6,m),Math.cos(a)*4.85,Math.sin(a)*4.85,9)}put(R,g,x(430.4),y(17.9),0);k.part('gnd',g)}
}
