/* Roland VC-1-DMX in 3D. All numbers are millimetres, scale 1/20 unit per mm. Body 150 x 102 x 40 mm, 180 mm with the two mounting strips.
   Positions were measured in Roland's dimension drawing and in its straight product photos (9.333 px = 1 mm); printing and colours from the photos.
   x = from the middle, y = up from the middle, z = towards the front (+51). */
function buildVC1DMX(k){
 const s=1/20,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,0,0),on=[];k.screens.push(S=>on.forEach(f=>f(S)));
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55});
 const SHELL=k.mat('#333332',{metalness:.15,roughness:.68}),BOX=dk('#101112',.8,.08),PLATE=dk('#131415',.6,.12),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),GLOSS=dk('#0a0a0b',.32,.2),MAT=dk('#111214',.6,.12),SCR=dk('#1a1b1d',.42,.2),CHR=P.CHR,BM=k.mat('#96948e',{metalness:.7,roughness:.3}),BM2=k.mat('#83817b',{metalness:.7,roughness:.4}),INK='#dcdfe0';
 const F=k.face(root,'left',0,0,u(50)),B=k.face(root,'right',0,0,u(-50.2)),TP=k.face(root,'top',0,u(20.1),0),BT=k.face(root,'bottom',0,u(-20.1),0),SL=k.face(root,'front',u(-75),0,0),SR=k.face(root,'rear',u(75),0,0);
 const arc=(cx,cyy,r,a0,a1,n=12)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [cx+r*Math.cos(a),cyy+r*Math.sin(a)]}),part=(f,id,g,x,y,at)=>{put(f,g,x,y,0);k.part(id,g,at?{at:[0,0,u(at)]}:{})};
 const cross=(r,m=SCR,h=1.4)=>{const g=new T.Group;g.add(cy(r,h,m,{top:r*.78}));for(const w of [[r*1.05,r*.3],[r*.3,r*1.05]])put(g,bx(w[0],w[1],.08,HOLE),0,0,h);g.rotation.z=.14;return g};

 /* ---------- case: a bent plate over a black box, with a mounting strip on each side ---------- */
 put(root,k.ext(P.shape([[75,-20.1],[75,16.1],...arc(71,16.1,4,0,90),...arc(-71,16.1,4,90,180),[-75,-20.1],[-74,-20.1],[-74,16.1],...arc(-71,16.1,3,180,90),...arc(71,16.1,3,90,0),[74,-20.1]]),u(102),SHELL,0),0,0,-51);
 for(const q of [-1,1]){const o=[[-7.5*q,-51],[7.5*q-3*q,-51],[7.5*q,-48],[7.5*q,48],[7.5*q-3*q,51],[-7.5*q,51]];if(q<0)o.reverse();const m=P.holed(P.shape(o),[P.rr(4.6,80.6,1.9,-.8*q,0).reverse()],1,SHELL,.08);put(TP,m,q*82.5,0,-40.2);k.part('mount',m)}
 put(root,rb(148,39.1,100,.4,BOX),0,-.5,-50);put(BT,rb(147.6,99.8,.15,.4,PLATE),0,0,-.1);
 for(const [x,y] of [[-66.1,37.1],[66,37.1],[-67.1,-3.9],[67,-3.9]]){put(BT,cy(3.55,.12,dk('#2a2b2b',.6,.12)),x,y,.05);put(BT,cy(1.25,.05,HOLE),x,y,.18)}
 for(const [f,x,y] of [[SL,-42,-6.4],[SL,42,-9],[SR,-42,-9],[SR,42,-6.4]])put(f,cross(3.1,SCR,1.6),x,y,0);
 for(const f of [F,B])for(const x of [-67,67])put(f,rb(1.8,2.6,.05,.8,HOLE),x,17.2,.02);

 /* ---------- printing on a canvas, in photo pixels ---------- */
 const sheet=(f,w,h,ox,oy,draw)=>{const S=9.333,q=14,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.userData.ink=1;o.raycast=()=>{};put(f,o,0,0,.03);
  g.scale(q,q);g.translate(w/2,h/2);g.scale(1/S,1/S);g.translate(-ox,-oy);g.fillStyle=g.strokeStyle=INK;draw(g);t.needsUpdate=true};
 const tx=(g,s0,x,y,h,w,o={})=>{g.save();g.font=`${o.b||600} ${h/.716}px Arial,Helvetica,sans-serif`;g.textAlign='center';g.translate(x,y);if(o.r)g.rotate(o.r);g.translate(0,h/2);if(w)g.scale(w/g.measureText(s0).width,1);g.fillText(s0,0,0);g.restore()},
  ln=(g,p,w=2.8)=>{g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?q.length>2?g.arcTo(...q):g.lineTo(...q):g.moveTo(...q));g.stroke()},ah=(g,x,y,dx,dy)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x-dx*30-dy*8,y-dy*30-dx*8);g.lineTo(x-dx*30+dy*8,y-dy*30+dx*8);g.fill()};
 sheet(TP,150,101,840,520,g=>{const t=(...a)=>tx(g,...a),U={r:Math.PI},bx1=(a,b,c,d)=>{g.lineWidth=2.8;g.beginPath();g.roundRect(a,b,c-a,d-b,20);g.stroke()};bx1(252,269,923,772);bx1(961,269,1428,380);bx1(961,661,1428,772);
  t('AUDIO ANALYZER',1194,325,19,231);t('VIDEO ANALYZER',1194,717,19,226);t('MAIN PROCESSOR',588,520,19,232);t('VIDEO LIGHTING CONVERTER',588,649,20,441);t('VC-1-DMX',588,691,32,217,{b:700});
  t('USB',541,960,19,50);t('SETTING',840,960,19,108);t('HDMI IN',1120,960,19,106);t('HDMI THRU',1325,960,19,150);t('3pin',345,80,19,54,U);t('DMX OUT',471,80,19,124,U);t('5pin',597,80,19,54,U);t('MIDI IN',840,80,19,94,U);t('IN',1036,80,19,25,U);t('OUT',1166,80,19,52,U);t('DC IN',1307,80,19,69,U);t('AUDIO',1101,115,19,82,U);ln(g,[[1007,97],[1194,97]]);
  t('USE ROLAND',1307,156,13,128,U);t('PSD ADAPTOR',1307,136,13,139,U);t('ONLY',1307,116,13,52,U);
  for(const x of [345,597,1166]){ln(g,[[x,269],[x,136]]);ah(g,x,108,0,-1)}for(const x of [840,1036]){ln(g,[[x,108],[x,241]]);ah(g,x,269,0,1)}
  ln(g,[[1036,380],[1036,484,1026,484,10],[953,484]]);ah(g,925,484,-1,0);ln(g,[[1036,661],[1036,558,1026,558,10],[953,558]]);ah(g,925,558,-1,0);ln(g,[[1166,661],[1166,408]]);ah(g,1166,380,0,-1);ln(g,[[541,932],[541,800]]);ah(g,541,772,0,-1);ln(g,[[1120,932],[1120,800]]);ah(g,1120,772,0,-1);g.beginPath();g.arc(1120,867,7,0,7);g.fill();ln(g,[[1120,867],[1325,867,1325,877,10],[1325,904]]);ah(g,1325,932,0,1)});
 sheet(F,148,39,840,187,g=>{const t=(...a)=>tx(g,...a);t('VIDEO LIGHTING CONVERTER VC-1-DMX',466,122,20,538);t('Patent: roland.cm/patents',942,67,15,252);ln(g,[[890,82],[1069,82]],2);t('MADE IN JAPAN',978,124,17,181);t('CAN ICES-003 (B)/NMB-003 (B)',1245,124,14,299);g.fillRect(1416,143,56,14);t('POWER',353,329,19,95);t('USB',540,329,19,50);t('SETTING',837,329,19,108);t('HDMI IN',1117,329,19,106);t('HDMI THRU',1322,329,19,149)});
 sheet(B,148,39,840,187,g=>{const t=(...a)=>tx(g,...a);t('DC IN',372,321,19,70);t('OUT',485,321,19,53);t('AUDIO',579,321,19,87);t('IN',655,321,19,26);ln(g,[[517,321],[531,321]],2.4);ln(g,[[626,321],[639,321]],2.4);t('MIDI IN',838,321,19,95);t('5pin',1080,321,19,55);t('DMX OUT',1206,321,19,125);t('3pin',1331,321,19,55);ln(g,[[251,284],[251,318]],2.4);ln(g,[[235,318],[267,318]],2.4);for(const x of [237,251,265])ln(g,[[x,318],[x-9,330]],2.4)});

 /* ---------- front ---------- */
 const X=x=>(x-840)/9.333,Y=y=>(187-y)/9.333;
 {const g=new T.Group;g.add(rg(2.1,1.7,.12,HOLE));const m=ink('#e01010'),o=new T.Mesh(new T.SphereGeometry(u(1.7),28,14,0,7,0,Math.PI/2),m);o.rotation.x=Math.PI/2;o.userData.ink=1;g.add(o);on.push(S=>m.color.copy(col(S.on===false?'#3a0a0a':'#ff1a12')));part(F,'power',g,X(353),Y(255))}
 {const g=new T.Group,o=[[-6,-5.7],[6,-5.7],[6,5.7],[-6,5.7]],i=[[-4.6,-4.3],[4.6,-4.3],[4.6,2.4],[2.8,4.2],[-2.8,4.2],[-4.6,2.4]];g.add(P.holed(P.shape(o),[i.slice().reverse()],.9,BM,.1));g.add(pl(i,.1,HOLE));put(g,rb(5.6,3.2,.7,.2,k.mat('#3b3d40',{roughness:.5})),0,-.1,.1);for(const x of [-1.3,1.3])put(g,bx(.9,1.1,.1,BM2),x,-2.4,.2);part(F,'usb',g,X(540),Y(248))}
 put(F,cross(2.7),X(539),Y(174),0);
 /* eight small levers. up = OFF, down = ON */
 {const g=new T.Group,W=dk('#b9b8b2',.45,.15);g.add(rb(21.9,11.6,.08,.5,HOLE));put(g,rb(21,6.2,.9,.2,MAT,.1),0,-2.4,.05);put(g,rb(21,4.6,.35,.2,GLOSS),0,2.6,.05);for(let i=0;i<8;i++){const x=-9+i*2.566,l=rb(1.6,3,1.3,.15,W,.1);put(g,rb(1.8,5.4,.05,.1,HOLE),x,1.3,.42);put(g,l,x,2.5,.4);on.push(S=>{l.position.y=u((S.dip||[])[i]?.1:2.5)});put(g,P.text(''+(i+1),1.7,{color:'#d5d8d8'}),x,-2.6,1)}put(g,P.text('ON↓',1.6,{color:'#d5d8d8'}),7.7,-4.5,1);part(F,'setting',g,X(838.5),Y(245.5));k.part('setting',g,{press:1})}
 for(const [id,x] of [['hdmiin',1117],['hdmithru',1321]]){const g=new T.Group;put(g,P.hdmi(),0,0,.02);part(F,id,g,X(x),Y(269));put(F,cross(2.7),X(x),Y(187),0)}

 /* ---------- rear, seen from behind ---------- */
 {const g=cross(2.75,CHR,1.5);part(B,'gnd',g,X(250),Y(254))}
 {const g=new T.Group;g.add(P.holed(P.shape(P.rr(10,11.8,.4)),[Array.from({length:32},(_,i)=>{const a=-i/16*Math.PI;return [Math.cos(a)*3.5,Math.sin(a)*3.5+.8]})],1,GLOSS,.12));put(g,cy(3.6,.1,HOLE),0,.8,0);put(g,cy(.95,.85,k.mat('#a9a9a4',{metalness:.8,roughness:.3})),0,.8,.1);part(B,'dc',g,X(372),Y(246))}
 put(B,cross(2.7),X(371),Y(106),0);put(B,rb(4.3,1.4,.06,.4,HOLE),X(373),Y(63),0);
 const rca=c=>{const g=new T.Group;g.add(rg(5.35,4.5,.5,GLOSS));g.add(rg(5,4.35,.9,BM));g.add(rg(4.1,3.5,4.9,BM));g.add(cy(3.45,4.4,dk(c,.45,.15)));put(g,rg(2.6,1.9,.2,dk(c,.45,.15)),0,0,4.4);put(g,cy(1.75,.06,HOLE),0,0,4.42);return g};
 for(const [id,x] of [['audout',512],['audin',642]]){part(B,id,rca('#b9b5aa'),X(x),Y(106),5);part(B,id,rca('#a8140c'),X(x),Y(237),5)}put(B,cross(2.7),X(576),Y(171),0);
 {const g=new T.Group;g.add(rg(9,8,1.4,BM));g.add(rg(8,6.1,1,GLOSS));g.add(cy(6.1,.5,MAT));put(g,rb(2.9,1.7,.08,.1,HOLE),0,4.9,.5);for(const [x,y] of [[-3.75,0],[-2.65,-2.75],[0,-3.8],[2.65,-2.75],[3.75,0]]){const h=new T.Group;h.rotation.z=Math.atan2(y,x);h.add(cy(.75,.07,HOLE));put(h,bx(2.3,.5,.07,HOLE),0,0,0);put(g,h,x,y,.5)}part(B,'midi',g,X(838.5),Y(205));put(B,cross(2.7),X(838),Y(87),0)}
 const xlr=n=>{const g=new T.Group,five=n==5;g.add(rg(11.2,9.4,2.3,PLATE));put(g,rg(11,9.6,.3,GLOSS),0,0,2.3);g.add(cy(9.4,.25,HOLE));put(g,cy(7.9,1.9,MAT),0,0,.2);put(g,rb(2.6,.9,.1,.1,HOLE),0,7.1,2.1);
  for(const [q,x,y,a,b] of five?[[5,-4,.9,-5.9,1.3],[1,4.6,.4,6.3,1],[4,-3.1,-3.25,-5,-2.9],[2,3.6,-3.25,5.4,-3],[3,.3,-4.8,1.9,-6.1]]:[[2,-4.4,.3,-4.5,-3],[1,3.9,.3,3.6,-3],[3,0,-3.85,-.6,-.7]]){put(g,cy(five?1:1.7,.06,HOLE),x,y,2.1);put(g,P.text(''+q,1.5,{color:'#6d7276'}),a,b,2.16)}
  const l=[...arc(3.2,13.9,2.6,-60,90),...arc(-3.2,13.9,2.6,90,240),[-3.4,10.3],[3.4,10.3]];put(g,pl(l,.6,k.mat('#9ea1a3',{metalness:.7,roughness:.35}),.15),0,0,3.4);put(g,bx(5,1.6,3.4,k.mat('#8b8e90',{metalness:.7,roughness:.4})),0,11,0);put(g,P.text('PUSH',1.9,{color:'#4c5053'}),0,13.8,4.1);return g};
 for(const [id,x,n] of [['dmx5',1081,5],['dmx3',1333,3]]){part(B,id,xlr(n),X(x),Y(181),4);put(B,cross(2.7),X(x-93),Y(88),0);put(B,cross(2.7),X(x+92),Y(275),0)}
 P.backlight(root);P.finish(root);
}
