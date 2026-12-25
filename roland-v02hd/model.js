/* Roland V-02HD (first version) in 3D. All numbers are millimetres. Scale: 1/16 unit per mm, so 156 x 102 x 34 mm for the case (160 x 108 x 51 mm with knobs, screws and feet).
   Positions were measured in the scale drawing on page 61 of the Reference Manual and, for the bottom, in the picture on page 3; labels, side openings and finish from Roland's product photos. The case and the panel are the same as those of the V-02HD MK II.
   X = from the left edge (0 to 156), Y = from the rear edge towards you (0 to 102), H = height above the bottom plate. */
function buildV02HD(k){
 const s=1/16,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,XC=78,YC=51.1,root=k.group(null,0,-1,0);let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#1c1c1d',.72,.1),PLATE=dk('#1a1a1b',.6,.13),WHITE=k.mat('#c4c0b8',{roughness:.55,metalness:0}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.6,.15),KNOB=dk('#141415',.85,.05),GLOSS=dk('#08090a',.3,.2),BRZ=k.mat('#6b5f55',{metalness:.8,roughness:.38}),CHR=P.CHR;
 const on=[];k.screens.push(S=>{cur=S;const L=V02.lights(S);on.forEach(f=>f(L,S))});const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 const prof=(pts,x0,w,m,b=.2)=>{const o=k.ext(new T.Shape(pts.map(([y,h])=>new T.Vector2(u(YC-y),u(h)))),u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-XC);root.add(o);return o};
 const arc=(cy_,ch,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cy_+r*Math.sin(t),ch+r*Math.cos(t)]});

 /* ---------- case: white tray, black side plates, black lid that curves down over the front ---------- */
 const Ht=y=>34.3-.0711*(y-10.4),A0=.0711,A1=1.72;
 prof([[19,Ht(19)-1.3],[10.4,33],[9.6,32.6],[0,28.2],[0,.5],[.5,0],[92.6,0],[100.1,8.7],[101,16.7],[99.8,16.7],[98.9,9.2],[92,1.2],[1.2,1.2],[1.2,27.4],[10.7,31.8],[19,Ht(19)-2.5]],0,156,WHITE,.12);
 prof([[1.2,1.2],[1.2,27.4],[10.7,31.6],[20,Ht(20)-2.9],...arc(89.7,16.1,9.4,A0,A1),[98.7,9.2],[92,1.2]],.9,154.2,BODY,.1);
 prof([[10.4,34.3],...arc(89.7,16.1,12.4,A0,A1),[101,8.8],[99.9,8.9],...arc(89.7,16.1,11.2,A0,A1).reverse(),[10.4,33.1]],0,156,PLATE,.2);
 const slot=(f,x,y,w,h,id)=>{const g=new T.Group;g.add(rb(w,h,.12,Math.min(w,h)*.35,HOLE));put(f,g,x,y,0);if(id)k.part(id,g);return g};
 const L=k.face(root,'front',u(.9-XC),0,0),R=k.face(root,'rear',u(155.1-XC),0,0),LX=y=>y-YC,RX=y=>YC-y,bf=k.face(root,'bottom');
 for(let i=0;i<22;i++)for(const h of [17.6,9.6])slot(L,LX(7.8+4*i),h,1.9,6.2,'vents');
 for(const y of [84.8,89,93.2])for(const h of [17.6,9.6])slot(R,RX(y),h,1.9,6.1,'vents');
 const hex=(r,h=1.6)=>{const g=new T.Group;g.add(cy(r,h,BRZ,{top:r*.93}));put(g,cy(r*.42,.05,HOLE,{seg:6}),0,0,h);return g};
 {const ff=k.group(root,0,u(12.8),u(101.9-YC)),fl=k.face(ff,'left');ff.rotation.x=.12;for(const x of [4.9,150.9])put(fl,hex(2.75),x-XC,0,0)}
 /* bottom (page 3): four groups of openings, tripod socket, screws and feet. The lower front edge slants and has 37 openings */
 const BX=p=>156-(p-29)/8.275-XC,BY=p=>(p-36)/8.275-YC,bs=(px,py)=>slot(bf,BX(px),BY(py),1.95,6.1,'vents');
 for(const y of [94.5,169,243.5])for(const x of [309.5,342.5,375.5,408.5,508,541,574.5,673.5,706.5,739.5,772.5,872,905.5,938.5,1037.5,1070.5,1103.5,1136.5])bs(x,y);
 for(let i=0;i<24;i++)bs(375.5+33.1*i,625);
 {const g=k.group(root,0,u(4.35),u(96.35-YC));g.rotation.x=Math.PI/2-.711;const f=k.face(g,'left');for(let i=0;i<37;i++)slot(f,6-XC+4*i,0,1.95,6,'vents')}
 for(const [x,y,r] of [[81,203,3],[1264,203,3],[81,718,3],[1264,718,3],[599,442,2.5],[748,442,2.5]])put(bf,P.cross(r),BX(x),BY(y));
 for(const [x,y,r] of [[219,749,1.5],[1112,749,1.5]])put(bf,cy(r,.08,k.mat('#5d6468')),BX(x),BY(y));for(const y of [387.5,498.5])put(bf,rg(1,.8,.05,k.mat('#8b8984')),BX(673.5),BY(y));
 {const g=new T.Group;g.add(rg(4,3.1,.15,k.mat('#c9c6c0',{metalness:.3})));g.add(cy(3.15,.06,HOLE));for(let i=0;i<4;i++)put(g,rg(3.1,2.6-.05*i,.05,i%2?P.NI2||P.NI:CHR),0,0,.02+.03*i);put(bf,g,BX(673.5),BY(442));k.part('tripod',g)}
 for(const x of [14,142])for(const y of [11.3,81.2]){const g=new T.Group,cup=k.mesh(new T.LatheGeometry([[0,0],[5.75,0],[5.7,.5],[5,3.3],[4.5,3.6],[0,3.6]].map(q=>new T.Vector2(u(q[0]),u(q[1]))),40),RUB);cup.rotation.x=Math.PI/2;g.add(cup);put(bf,g,x-XC,y-YC,0)}

 /* ---------- printing: one sheet per face ---------- */
 const canv=(w,h,q)=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return {c,g,t}};
 const ready=go=>{go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const sheet=(f,w,h,z,c0,draw,x0=0,y0=0)=>{const q=14,{c,g,t}=canv(w,h,q),o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,x0,y0,z);
  ready(()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle=c0;draw(g);t.needsUpdate=true})};
 const tx=(g,s,x,y,h,o={})=>{g.save();if(o.c)g.fillStyle=o.c;g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};

 /* ---------- top. X, Y = pixel in the product photo of the top, 1578 px wide ---------- */
 const tilt=.0711,CO=Math.cos(tilt),top=k.group(root,0,u(Ht(YC)),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-XC,(YC-y)/CO,z),X=p=>(p-4)/9.97,Y=p=>36.8+(p-388)/10.03,INK='#d3d5d5';
 sheet(tf,156,102,.1,INK,g=>{g.translate(0,51-YC);const t=(s,x,y,h=1.9,o)=>tx(g,s,X(x),Y(y),h,o),l=(a,b,y)=>{g.beginPath();g.moveTo(X(a),Y(y));g.lineTo(X(b),Y(y));g.stroke()};g.lineWidth=.3;
  t('MULTI-FORMAT VIDEO MIXER',1064,177.6,2.1,{w:41.2});t('V-02HD',1377,186.5,3.3,{w:17.7});
  t('OUTPUT FADE',161,284,2,{w:19.4});t('EFFECTS',431,283,2,{w:11.2});t('EFFECT CONTROL',873,283,2,{w:23.8});t('SETUP',1314,284,2,{w:8.7});l(342,519,302);l(654,1091,302);l(1196,1432,303);
  [['MIX',326],['WIPE',369],['PinP',411],['KEY',454]].forEach(([n,y])=>t(n,362,y,1.8,{a:'left'}));t('BLACK',83,485,1.75);t('STILL IMAGE',237,485,1.75,{w:13});t('CONTROL 1',682,484);t('CONTROL 2',882,484);t('(EXIT)',1223,485,1.75);t('VALUE',1404,485);t('(PUSH) ENTER',1404,508,1.75);
  g.lineWidth=.3;g.beginPath();g.roundRect(X(87),Y(446),2.6,1.8,.4);g.stroke();g.save();g.globalAlpha=.75;g.beginPath();g.roundRect(X(208),Y(446),2.7,1.8,.4);g.fill();g.restore();l(359,398,750);l(1166,1204,750);
  /* arrows above 1 and 2 */
  for(const [x,d] of [[160,1],[1403,-1]]){const a=X(x),b=Y(611);g.fillRect(a-d*1.9-(d<0?.45:0),b-1.5,.45,3);g.beginPath();g.moveTo(a-d*1.3,b);g.lineTo(a+d*1.9,b-1.5);g.lineTo(a+d*1.9,b+1.5);g.fill()}
  /* scale around OUTPUT FADE */
  const cx=15.8,cy_=36.8,r=8.1;g.lineWidth=.32;g.beginPath();g.arc(cx,cy_,r,Math.PI*.87,Math.PI*2.13);g.stroke();g.fillRect(cx-.3,cy_-r-.9,.6,2.2);for(const q of [-1,1]){const a=q<0?Math.PI*.87:Math.PI*.13,x=cx+Math.cos(a)*r,y=cy_+Math.sin(a)*r;g.save();g.translate(x,y);g.rotate(q*.45);g.beginPath();g.moveTo(-.75,-.6);g.lineTo(.75,-.6);g.lineTo(0,1.4);g.fill();g.restore()}});
 for(const x of [4.9,150.9])tp(hex(2.75),x,15.3);

 /* a lit button: black cap in a translucent ring that lights up with the text on the cap. key = name in V02.lights */
 const btn=(id,key,label,x,y,r,h,size)=>{tp(rg(r+.55,r-.2,.08,HOLE),x,y);const g=new T.Group,ring=k.mat('#a6a9aa',{roughness:.4,metalness:0}),pt=(R,H)=>new T.Vector2(u(R),u(H)),q=k.mesh(new T.LatheGeometry([pt(0,.1),pt(r,.1),pt(r-.12,h-.5),pt(r-.5,h),pt(0,h)],56),ring);q.rotation.x=Math.PI/2;g.add(q);
  const hi=flat(new T.RingGeometry(u(r-.95),u(r-.4),56),ink('#a6a9aa'));put(g,hi,0,0,h+.02);const cap=cy(r-.85,.1,dk('#151313',.75,.06));put(g,cap,0,0,h);
  const w=2*r-2.4,c=canv(w,w,20),face=flat(new T.PlaneGeometry(u(w),u(w)),new T.MeshBasicMaterial({map:c.t,transparent:true,depthWrite:false,toneMapped:false}));face.raycast=()=>{};put(g,face,0,0,h+.14);let last='';const draw=C=>{const q=c.g;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.c.width,c.c.height);q.scale(20,20);tx(q,label,w/2,w/2,size,{c:C});c.t.needsUpdate=true};
  document.fonts?.load?.('600 44px Barlow').then(()=>{last='';k.screens.forEach(f=>f(cur))});tp(g,x,y);k.part(id,g,{press:1});
  on.push((L,S)=>{const C=lit(L[key],S)||'#a6a9aa';if(C==last)return;last=C;const cc=col(C);hi.material.color.copy(cc);q.material.color.copy(cc).multiplyScalar(/^#(d9|a6)/.test(C)?.55:.3);if(q.material.emissive)q.material.emissive.copy(cc).multiplyScalar(C[0]=='#'&&/^#(d9|a6)/.test(C)?.04:.6);draw(C)})};
 btn('type','type','TYPE',48.9,36.8,5.35,2.6,1.9);btn('vfx','vfx','VFX',106,36.8,5.35,2.6,1.9);btn('menub','menu','MENU',122,36.8,5.35,2.6,1.9);btn('btn1','b1','1',15.8,72.7,10.35,2.5,3.9);btn('btn2','b2','2',140,72.7,10.35,2.5,3.9);
 const led=(id,key,x,y)=>{const g=new T.Group;g.add(cy(1.3,.12,HOLE));const o=flat(new T.CylinderGeometry(u(.95),u(1.02),u(.4),24),ink('#7f868b'));o.rotation.x=Math.PI/2;put(g,o,0,0,.25);tp(g,x,y);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 for(const [id,key,x,y] of [['effled','l_MIX',33.9,30.5],['effled','l_WIPE',33.9,34.7],['effled','l_PinP',33.9,39],['effled','l_KEY',33.9,43.2],['fadeled','l_blk',6.5,43.2],['fadeled','l_still',25.4,43.2],['fled','l_l',33.9,72.7],['fled','l_r',122,72.7]])led(id,key,x,y);
 /* tapered rubber knobs */
 const knob=(id,x,y,mark)=>{const h=13.4;tp(rg(6.75,6.1,.1,HOLE),x,y,.01);const g=new T.Group,p=[[0,.2],[5.95,.2],[6.05,1],[5.9,4],[5.25,h-1.1],[5,h-.35],[4.6,h],[0,h]].map(q=>new T.Vector2(u(q[0]),u(q[1]))),b=k.mesh(new T.LatheGeometry(p,48),KNOB);b.rotation.x=Math.PI/2;g.add(b);
  if(mark){const w=ink('#e6e8e7');w.side=T.DoubleSide;put(g,flat(new T.PlaneGeometry(u(.7),u(2.9)),w),0,3.2,h+.03);const q=flat(new T.PlaneGeometry(u(.7),u(h-1.6)),w);q.rotation.x=-Math.PI/2-.075;put(g,q,0,5.7,h/2+.1);const e=flat(new T.PlaneGeometry(u(.7),u(.75)),w);e.rotation.x=-.75;put(g,e,0,4.87,h-.2)}
  tp(g,x,y);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 const fd=knob('fade',15.8,36.8,1);on.push((L,S)=>fd.rotation.z=-(S.fd||0)*2.35);knob('ctl1',68,36.8);knob('ctl2',88,36.8);knob('value',140,36.8);
 /* video fader: a raised plate with a slot, and the silver handle. 0 = left (input 1), 1 = right (input 2) */
 const pf=new T.Group,sl=P.rr(54.1,4.7,.3).reverse();pf.add(rb(76,19.8,.1,1.2,HOLE));put(pf,P.holed(P.shape(P.rr(75.4,19.2,1)),[sl],2.2,PLATE,.25),0,0,.02);put(pf,rb(54.1,4.7,.1,.3,dk('#120904',.95,.02)),0,0,.1);tp(pf,77.9,72.7);
 const bar=new T.Group,hd=new T.Group,lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.z=-Math.PI/2;return o};
 for(const q of [-1,1]){hd.add(lt([[3.55,14.3],[5,14.3],[5.35,13.9],[5.75,2.1],[0,2.1]].map(([r,x])=>[r,q*x]),k.mat('#c9cbcd',{roughness:.3,metalness:.85,side:T.DoubleSide})));const en=k.face(hd,q>0?'rear':'front',u(q*11.6),0,0);en.add(cy(3.55,.1,HOLE));put(en,rg(3.6,3.2,2.5,GLOSS));put(en,P.cross(2.6),0,0,.1)}
 hd.add(lt([[0,-2.1],[5.85,-2.1],[5.85,2.1],[0,2.1]],GLOSS));put(bar,hd,0,0,10.6);const stem=pl([[-2,-1],[2,-1],[2,9.4],[-2,9.4]],3,GLOSS,.2);stem.rotation.x=Math.PI/2;put(bar,stem,0,1.5,0);const turn=new T.Group;bar.rotation.z=Math.PI/2;turn.add(bar);tp(turn,77.9,72.7);k.part('fader',turn,{at:[0,0,u(14)]});on.push((L,S)=>turn.position.x=u(77.9-XC-24+48*(S.f||0)));

 /* ---------- rear. px = pixel in the photo of the rear, 1680 px wide ---------- */
 const rf=k.face(root,'right',0,0,u(-YC)),rp=(o,x,h,z=0)=>put(rf,o,XC-x,h,z);
 sheet(rf,156,28,.05,'#3b3637',g=>{const x=p=>(p-34)/9.2,y=p=>28-(1150-p)/9.2,t=(s,a,b,h=1.85,o)=>tx(g,s,x(a),y(b),h,o),l=(a,b,c)=>{g.beginPath();g.moveTo(x(a),y(c));g.lineTo(x(b),y(c));g.stroke()};g.lineWidth=.28;
  t('DC IN',217,918);t('7-17V',217,940,1.55);t('(PSB-1U)',217,1114,1.65);t('CTL/EXP',522,1114,1.85,{w:11.2});t('PROGRAM OUT',706,1114,1.85,{w:17.7});t('PREVIEW OUT',909,1114,1.85,{w:16});t('INPUT 2',1112,1114);t('INPUT 1',1316,1114);for(const p of [808,1112,1316])t('SCALER',p,1021,1.65,{w:8.6});for(const [a,b] of [[642,762],[855,974],[1048,1068],[1158,1177],[1251,1270],[1363,1382]])l(a,b,1021);
  /* polarity sign, plus on the left, and the earth sign */
  const d=(a,plus)=>{const X=x(a),Y=y(967);g.beginPath();g.arc(X,Y,1.05,0,7);g.moveTo(X-.6,Y);g.lineTo(X+.6,Y);if(plus){g.moveTo(X,Y-.6);g.lineTo(X,Y+.6)}g.stroke()};d(175,1);d(260);g.beginPath();g.arc(x(217),y(967),1.05,.7,5.6);g.moveTo(x(175)+1.05,y(967));g.lineTo(x(217)-1.05,y(967));g.moveTo(x(217),y(967));g.lineTo(x(260)-1.05,y(967));g.stroke();g.beginPath();g.arc(x(217),y(967),.42,0,7);g.fill();
  g.beginPath();g.moveTo(x(122),y(1072));g.lineTo(x(122),y(1100));g.moveTo(x(102),y(1100));g.lineTo(x(142),y(1100));for(const a of [104,122,140]){g.moveTo(x(a),y(1100));g.lineTo(x(a-7),y(1114))}g.stroke();
  /* USB sign */
  const Y=y(1114);g.lineWidth=.34;l(346,398,1114);g.beginPath();g.arc(x(346),Y,.72,0,7);g.fill();g.beginPath();g.moveTo(x(396),Y-.62);g.lineTo(x(409),Y);g.lineTo(x(396),Y+.62);g.fill();g.beginPath();g.moveTo(x(357),Y);g.lineTo(x(366),Y-1.25);g.lineTo(x(378),Y-1.25);g.moveTo(x(366),Y);g.lineTo(x(375),Y+1.25);g.lineTo(x(385),Y+1.25);g.stroke();g.beginPath();g.arc(x(380),Y-1.25,.5,0,7);g.fill();g.fillRect(x(385),Y+.8,.9,.9)},0,14);
 [[16.9,'in1'],[38.9,'in2'],[60.9,'pvw'],[83,'pgm']].forEach(([x,id])=>{const g=new T.Group;put(g,P.hdmi(),0,0,-.2);rp(g,x,9.9);k.part(id,g);rp(P.cross(3),x,18.9);for(const d of id=='pgm'?[9.1]:[9.1,13.1]){const v=new T.Group;v.add(rb(1.9,6,.12,.55,HOLE));rp(v,x+d,20.9);k.part('vents',v)}});
 {const g=new T.Group;g.add(rg(5.55,3.9,.55,GLOSS));put(g,rg(4,3.1,.35,dk('#101113',.5,.15)));put(g,cy(3.2,.12,HOLE));rp(g,103,13.1);k.part('ctlexp',g)}
 /* USB type B: a black body with two slanted corners at the top, a metal shell and a black tongue */
 {const g=new T.Group,o=(w,h,c)=>[[-w,-h],[w,-h],[w,h-c],[w-c,h],[-w+c,h],[-w,h-c]];put(g,P.holed(P.shape(o(5.2,4.7,1.9)),[o(4.1,3.7,1.5)],.7,GLOSS,.12));put(g,P.holed(P.shape(o(4.35,3.95,1.6)),[o(4,3.6,1.45)],.8,CHR,.05));const h=k.ext(P.shape(o(4.1,3.7,1.5)),u(.05),HOLE,0);g.add(h);put(g,rb(5.6,3.2,.5,.2,GLOSS),0,-.2,.06);for(const y of [-1.8,1.4])for(const x of [-1.3,1.3])put(g,bx(.9,.16,.4,P.GOLD),x,y,.1);rp(g,118.7,11.6);k.part('usb',g);rp(P.cross(3),118.7,20.3)}
 {const g=new T.Group;g.add(rb(9.5,11.5,.4,.3,GLOSS));put(g,rg(3.4,2.9,.25,dk('#1b1c1e',.4,.2)),0,-.3,.4);put(g,cy(2.9,.06,HOLE),0,-.3,.4);put(g,cy(.85,.7,CHR),0,-.3,.4);rp(g,135.9,12);k.part('dc',g)}
 {const g=new T.Group;g.add(rg(3,2.4,.3,CHR));g.add(cy(2.7,2.3,CHR,{top:2.3}));put(g,bx(3,.7,.1,HOLE),0,0,2.3);put(g,bx(.7,3,.1,HOLE),0,0,2.3);rp(g,146.4,11.1);k.part('gnd',g)}
 for(const x of [6.4,149.4])rp(P.cross(3.15),x,21.9);

 /* ---------- right side ---------- */
 sheet(R,102,30,.04,INK,g=>{const x=y=>51+YC-y,h=v=>30-v,t=(s,y,v,w=1.95,o)=>tx(g,s,x(y),h(v),w,o);t('POWER',31.3,18.8);t('AUDIO IN',46.6,18.8);t('PHONES',67.8,18.8);t('ON',35.4,7.7);t('OFF',26.8,7.7);
  for(const [y,v] of [[32.4,7.9],[30.3,7.9],[63.2,8.5],[58.1,8.5]]){g.beginPath();g.arc(x(y),h(v),.5,0,7);g.fill()}g.lineWidth=.3;g.beginPath();g.moveTo(x(70),h(13.1));g.lineTo(x(65.3),h(13.1));g.stroke();
  const a=x(81.1);g.lineWidth=.32;g.beginPath();g.arc(a,h(13.6),1.35,Math.PI,0);g.lineTo(a+1.1,h(11.7));g.moveTo(a-1.35,h(13.6));g.lineTo(a-1.1,h(11.7));g.stroke();g.fillRect(a-1.1,h(12.6),.75,1.4);g.fillRect(a+.35,h(12.6),.75,1.4)},0,15);
 for(const [y,id] of [[46.6,'ain'],[74.6,'phones']]){const j=new T.Group;j.add(rg(3.8,2.8,.35,GLOSS));j.add(rg(2.95,1.8,.8,CHR));put(j,cy(1.8,.1,HOLE),0,0,.2);put(R,j,RX(y),13.1,0);k.part(id,j)}
 {const n=new T.Group;n.add(rg(4.1,3.7,.15,HOLE));n.add(cy(3.6,3.4,RUB,{top:3.35}));for(let i=0;i<30;i++){const a=i/30*Math.PI*2,q=bx(.32,.32,2.8,RUB);put(n,q,Math.cos(a)*3.5,Math.sin(a)*3.5,.4)}put(n,bx(.45,1.7,.06,HOLE),0,2.2,3.4);put(R,n,RX(60.7),13.1,0);k.part('phvol',n,{turn:1});n.rotation.z=2.36}
 {const g=new T.Group;g.add(rb(6.2,4.2,.12,.2,HOLE));const nb=new T.Group;nb.add(rb(3,3.7,1.5,.2,GLOSS));for(const x of [-.9,-.3,.3,.9])put(nb,bx(.2,3.6,.12,k.mat('#3a3d3f')),x,0,1.46);g.add(nb);put(R,g,RX(31.4),11.7,0);k.part('power',g);on.push((L,S)=>nb.position.x=u(S.pw===0?1.45:-1.45))}
 for(const [y,h] of [[21.3,20.1],[14.2,12.9]])put(R,cy(1.1,.1,HOLE),RX(y),h,0);{const g=P.cross(3);put(R,g,RX(14),20.2,0);k.part('hook',g)}
 P.backlight(root);P.finish(root);
}
