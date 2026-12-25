/* TriCaster 40. Sizes in inches in a group that is scaled .4. Outside 10.4 x 8.5 x 17.5 in (dvsdirect.com, Videomaker).
   Front: dots of the photo on page 8 of the manual (741 x 539), back: dots of the photo on page 7 (760 x 574).
   Left side: product photo (Markertek). The other side is in no photo. */
function t4Build(k){
 const T=k.T,L=obLib(k),{MET,P}=L,R=new T.Group;R.scale.setScalar(.4);k.scene.add(R);
 const W=10.4,H=7.85,D=17.1,zf=8.55,y0=.3,G=new T.Group;R.add(G);G.position.y=y0;
 const grey=P('#39383b',{specular:'#1a1a1a',shininess:12}),blk=P('#0b0c0d',{specular:'#2c2c2c'}),pan='#31383c',Wt='#e9ebeb';
 /* body: sheet metal behind the front frame */
 {const g=new T.Group;k.put(g,k.box(W-.12,H-.1,D-1.35,grey),0,0,-.65);G.add(g);k.part('case',g,{at:[0,H/2,-1],n:[0,1,.2],el:.8,zoom:16})}
 /* front frame with round posts */
 {const g=new T.Group;k.put(g,k.box(W-.6,H,1.05,blk),0,0,zf-.68);for(const s of [-1,1]){const q=k.rbox(.4,H,1.15,.17,blk,.06);k.put(g,q,s*(W/2-.2),0,zf-1.2)}G.add(g);k.part('frame',g,{at:[W/2-.2,0,zf],n:[.4,.1,1],zoom:14})}
 /* holes in the side */
 const holes=(s,id)=>{const g=new T.Group,p=[];for(let r=0;r<14;r++)for(let c=0;c<31;c++)p.push([-5.55+c*.37,.94-r*.235]);const m=tmHex(k,p,.075,'#050506',0);g.add(m);g.position.set(s*(W/2-.055),-1.25,-1.6);g.rotation.y=s*Math.PI/2;G.add(g);k.part(id,g,{at:[0,-.6,.05],zoom:9})};
 holes(-1,'holes');
 {const t=k.text('No photo shows this side',{h:.3,color:'#e0b860'});t.rotation.y=Math.PI/2;k.put(G,t,W/2-.045,0,-.6)}
 /* feet */
 {const g=new T.Group;for(const [x,z] of [[-3.45,7],[3.45,7],[-3.45,-6.3],[3.45,-6.3]]){const f=new T.Group;f.add(k.mesh(new T.CylinderGeometry(.85,.8,.34,40),k.mat('#9a9da0',{metalness:.75,roughness:.28})));const b=k.mesh(new T.CylinderGeometry(.78,.78,.06,40),'#0b0b0b');b.position.y=-.2;f.add(b);k.put(g,f,x,-H/2-.17,z)}G.add(g);k.part('feet',g,{at:[-3.45,-H/2-.2,7.8],n:[0,.1,1],zoom:14})}
 /* ---- front ---- */
 const F=k.put(G,new T.Group,0,0,zf-.15),sx=W/741,sy=H/539,c=(x,y)=>[(x-370.5)*sx,(269.5-y)*sy],
  pf=(id,o,x,y,q={})=>k.part(id,k.put(F,o,...c(x,y),.012),{zoom:4.6,az:-.12,el:.1,...q});
 /* arcs, print and logo in one picture */
 k.put(F,k.screen(W-.66,H-.12,1500,(g,A,B)=>{const S=A/(741-47),O=(x)=>(x-23.5)*S,Y=y=>(y-4)*B/531,s2=B/531;g.fillStyle='#08090a';g.fillRect(0,0,A,B);
  g.save();g.beginPath();g.rect(O(49),Y(238),O(420)-O(49),Y(463)-Y(238));g.clip();g.fillStyle='#23292c';for(const [a,b] of [[135,169],[204,245],[289,346]]){g.beginPath();g.ellipse(O(48),Y(510),b*S,b*s2,0,-Math.PI/2,0);g.lineTo(O(48)+a*S,Y(510));g.ellipse(O(48),Y(510),a*S,a*s2,0,0,-Math.PI/2,true);g.closePath();g.fill()}g.restore();
  g.fillStyle='#08090a';g.fillRect(O(40),Y(232),O(147)-O(40),Y(264)-Y(232));
  for(const [x,y,w,h] of [[48,42,270,190],[322,42,161,190],[487,42,204,80],[487,126,204,106]]){g.fillStyle='#2b3134';g.fillRect(O(x),Y(y),w*S,h*s2)}
  g.fillStyle='#e9ebeb';g.textBaseline='middle';const t=(s,x,y,h,a='center',w=600)=>{g.font=`${w} ${h*s2}px Barlow Semi Condensed,Arial Narrow,Arial`;g.textAlign=a;g.fillText(s,O(x),Y(y))};
  t('VIDEO IN',182,54,14,'center',700);t('VIDEO OUT',399,54,14,'center',700);t('AUDIO IN',590,53,13.5,'center',700);t('AUDIO OUT',590,222,13.5,'center',700);
  [80,148,214,281].forEach((x,i)=>t(i+1,x,70,12));[368,434].forEach((x,i)=>t(i+1,x,70,12));for(const x of [54.5,334])['Y','Pb','Pr'].forEach((s,i)=>t(s,x,[99,152,205][i],11));
  for(const y of [73,178]){t('L',520,y,11);t('R',586,y,11)}
  g.strokeStyle='#e9ebeb';g.lineWidth=1.6*S;for(const x of [118,400]){for(const d of [1,-1]){g.beginPath();g.moveTo(O(x-9),Y(180-d*27));g.quadraticCurveTo(O(x),Y(180-d*27),O(x),Y(180-d*9));g.stroke()}t('Y/C',x,180,11)}
  t('TriCaster',50,246,20,'left',600);t('TCXD40',143,259,8,'right',600);
  L.logo(g,O(595),Y(450),25*S);
  /* microphone and headphone signs */
  g.save();g.translate(O(650),Y(65));g.rotate(.35);g.beginPath();g.ellipse(0,-4*s2,3.6*S,6*s2,0,0,7);g.fill();g.fillRect(-1*S,2*s2,2*S,9*s2);g.restore();
  g.lineWidth=2*S;g.beginPath();g.arc(O(649),Y(184),9*S,Math.PI,0);g.stroke();for(const s of [-1,1])g.fillRect(O(649+s*9)-2.4*S,Y(183),4.8*S,9*s2)}),0,0,.004);
 const RW=[97,151,206],bnc=()=>{const g=L.bnc();g.scale.setScalar(.97);return g};
 [80,148,214,281].forEach(x=>RW.forEach(y=>pf('vin',bnc(),x,y)));[[368,'out1'],[434,'out2']].forEach(([x,i])=>RW.forEach(y=>pf(i,bnc(),x,y)));
 const rca=m=>{const g=new T.Group;g.add(k.cyl(.2,.05,MET,{seg:6}));g.add(k.ring(.165,.13,.34,MET));g.add(k.ring(.125,.05,.3,k.mat(m)));g.add(k.cyl(.05,.03,'#000000'));return g};
 for(const [y,i] of [[97,'lin'],[152,'lout']]){pf(i,rca('#9a9a96'),521,y);pf(i,rca('#4a0606'),588,y)}
 const jk=()=>{const g=L.jk();g.scale.setScalar(1.05);return g};pf('mic',jk(),652,97);pf('phones',jk(),652,152);
 {const g=new T.Group;g.add(k.ring(.43,.36,.05,'#15181a'));g.add(k.ring(.36,.27,.09,'#050505'));const b=new T.Group;b.add(k.cyl(.265,.12,k.mat('#8f9496',{metalness:.8,roughness:.3})));k.put(b,k.ring(.265,.235,.02,MET),0,0,.12);g.add(b);pf('power',g,110,441,{press:.03,zoom:4})}
 {const a=c(163,417),b=c(265,465);k.put(F,k.box(b[0]-a[0],a[1]-b[1],.03,'#030303'),(a[0]+b[0])/2,(a[1]+b[1])/2,.004)}
 for(const x of [185,237])for(const y of [431,452]){const u=L.usb('#b9a27a');u.scale.setScalar(.98);k.part('usb',k.put(F,u,...c(x,y),.035),{zoom:4})}
 /* ---- back ---- */
 const N=k.put(G,new T.Group,0,0,-8.02-.65+.65);N.position.z=-(D-1.35)/2-.655;N.rotation.y=Math.PI;
 const e=(x,y)=>[(x-380)/73.1,(287-y)/73.1],rc=(a,b,x,y,m,t=.02,z=0)=>{const p=e(a,b),q=e(x,y);return k.put(N,k.box(q[0]-p[0],p[1]-q[1],t,m),(p[0]+q[0])/2,(p[1]+q[1])/2,z)},
  pr=(id,o,x,y,q={})=>k.part(id,k.put(N,o,...e(x,y),q.z??.06),{zoom:3.6,az:-.12,el:.1,...q}),scr=(x,y,r=.12,z=.05)=>k.put(N,k.screw(r),...e(x,y),z);
 const st=k.mat(tmD('#aab3bb',2.7),{metalness:.35,roughness:.5}),st2=k.mat(tmD('#c2c9cf',2.7),{metalness:.35,roughness:.5}),br=k.mat(tmD('#b8b2a4',2.4),{metalness:.6,roughness:.35});
 rc(4,4,756,570,blk,.02,-.012);rc(25,26,745,566,st,.03,0);
 {const g=new T.Group,sq=(x0,y0,nx,ny,p,s,z)=>{const q=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)q.push([...e(x0+i*p,y0+j*p),z]);return obMany(k,new T.BoxGeometry(s/73.1,s/73.1,.01),q,L.BL)};
  g.add(sq(126,300,14,6,20.4,15,.04));g.add(sq(492,36,12,5,20.4,15,.04));N.add(g);k.part('vents',g,{at:[...e(260,350),.1],zoom:7})}
 /* power supply */
 rc(30,30,440,275,st2,.04,.02);{const p=new T.Group;p.add(k.cyl(1.66,.012,'#060606'));for(const r of [1.4,1.17,.94])p.add(k.ring(r+.035,r-.035,.03,st2));k.put(p,k.cyl(.7,.03,st2),0,0,.002);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,b=k.box(1,.07,.03,st2);b.rotation.z=a;k.put(p,b,Math.cos(a)*1.15,Math.sin(a)*1.15,0)}pr('fan',p,308,152,{zoom:6})}
 for(const [x,y] of [[108,43],[202,47],[410,47],[441,72],[202,257],[410,257],[438,262],[37,262]])scr(x,y);
 {const r=L.rocker();r.scale.setScalar(.92);pr('rocker',r,109,108)}{const g=new T.Group;k.put(g,k.rbox(1.95,.55,.05,.25,P('#1b1d1f'),.01),0,0,0);for(const s of [-1,1])k.put(g,k.screw(.1),s*.82,0,.05);const i=L.iec();i.scale.setScalar(1.02);k.put(g,i,0,0,.03);pr('iec',g,105,209)}
 k.put(N,k.screen(.62,.62,160,(g,A)=>{g.fillStyle='#8e979e';g.fillRect(0,0,A,A);g.fillStyle='#f0f0ee';g.beginPath();g.arc(A/2,A/2,A*.48,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=5;g.beginPath();g.arc(A/2,A/2,A*.4,0,7);g.stroke();for(const s of [0,1]){g.beginPath();g.arc(A*(s?.66:.42),A/2,A*.14,Math.PI/2,Math.PI*1.5);g.stroke();if(s){g.beginPath();g.moveTo(A*.53,A/2);g.lineTo(A*.64,A/2);g.stroke()}}}),...e(85,364),.03);
 for(const [x,y,w,h] of [[432,350,.42,1.96],[480,332,.36,1.55]]){k.put(N,k.screen(w,h,120,(g,A,H)=>{g.fillStyle='#ecebe6';g.fillRect(0,0,A,H);g.fillStyle='#222';for(let i=0;i<30;i++)if(i*7%5<3)g.fillRect(A*.15,H*.14+i*H*.024,A*.36,H*.012)}),...e(x,y),.03)}
 /* computer panel */
 rc(30,430,488,553,br,.04,.02);
 {const g=new T.Group;for(const s of [1,-1]){const h=k.mesh(new T.CircleGeometry(.2,30,s>0?Math.PI*1.5:Math.PI/2,Math.PI),tmD(s>0?'#2f9e63':'#7a5cb8',2.4));k.put(g,h,0,0,.055)}g.add(k.ring(.24,.2,.07,MET));for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.025,.012,'#050505'),Math.cos(a)*.12,Math.sin(a)*.12,.055)}k.put(g,k.box(.05,.11,.012,'#050505'),0,-.02,.06);pr('ps2',g,65,470)}
 {const q=L.rj();if(q)q.scale.multiplyScalar(1);const b=new T.Box3().setFromObject(q),w=b.max.x-b.min.x;q.scale.multiplyScalar(.58/w);pr('net',q,123,470)}
 for(const [x,y] of [[65,505],[65,530],[123,505],[123,530],[408,505],[408,530]]){const u=L.usb('#1b1c1e');u.scale.setScalar(.93);pr('mbusb',u,x,y)}
 const cap=(w,h)=>{const g=new T.Group,a=w/2,b=h/2,o=[[-a,b],[a,b],[a-.09,-b],[-a+.09,-b]].reverse();k.put(g,k.rbox(w+.5,h*.62,.05,.08,MET,.01),0,0,0);k.put(g,k.plate(o,.2,MET,.05),0,0,.05);for(const s of [-1,1])k.put(g,k.cyl(.075,.09,MET,{seg:6}),s*(w/2+.14),0,.05);return g};
 pr('capped',cap(1.55,.46),256,470,{zoom:4.5});pr('capped',cap(.72,.46),207,528,{zoom:4.5});pr('capped',cap(1.02,.46),325,528,{zoom:4.5});
 [['#5b8fc9',460],['#7fb06a',492],['#c97a96',523]].forEach(([m,y])=>{const j=L.mj(tmD(m,1.8));pr('mbaudio',j,457,y)});
 /* card slots */
 rc(470,165,752,232,st2,.12,.05);{const q=[];for(let i=0;i<14;i++)for(const y of [185,209])q.push([...e(487+i*19.4,y),.112]);N.add(obMany(k,new T.BoxGeometry(.19,.19,.01),q,L.BL))}
 scr(538,152);scr(694,152);scr(475,36,.08);scr(475,68,.08);
 for(const x of [563,614,665,716]){const g=rc(x-3,238,x+7,548,st2,.14,.05)}
 rc(508,240,555,550,br,.03,.02);rc(566,240,605,550,st2,.03,.02);rc(618,240,658,550,br,.03,.02);rc(676,240,714,550,br,.03,.02);
 {const p=[];for(let i=0;i<18;i++)p.push([...e(585,254+i*16.3),.036]);N.add(obMany(k,new T.BoxGeometry(.38,.13,.01),p,L.BL))}
 const turn=(o,s=1)=>{const g=new T.Group;o.rotation.z=-Math.PI/2;o.scale.setScalar(s);g.add(o);return g};
 {const g=L.d15(tmD('#2a62b8',2));pr('mon',turn(g,.82),528,293)}{const g=L.hdmi();pr('mon',turn(g,.95),518,368)}{const g=L.dvi(1);pr('mon',turn(g,.95),524,466)}
 for(const y of [255,329,343,416,429,500])scr(y<340?529:523,y,.06,.05);
 for(const y of [310,425])pr('esata',turn(L.esata(),.85),696,y);for(const y of [269,354,384,468])scr(696,y,.07,.05);
 for(const [x,y] of [[385,12],[13,518],[748,515]])scr(x,y,.13,.02);
}
