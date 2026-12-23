/* HQLM-3120W in millimetres from the operation manual: external view (printed page 60), front panel (page 4), rear panel (pages 7 and 8).
   x from the left edge of the side you look at, y downward from the top of the cabinet, d = depth behind the front. 1 unit = 50 mm. */
window.HQLM_BODY=k=>{
 const T=k.T,q=1/50,RP=RackParts(k,q),{G,NI,GOLD,at:put,bx,rb,cy,ring}=RP,F=k.face(null,'left'),R=k.face(null,'right');
 const at=(f,o,x,y,z=0)=>put(f,o,x-375,229.5-y,z);
 const BLK=k.mat('#070809',{roughness:.82,metalness:0}),BK2=k.mat('#050506',{roughness:.85,metalness:0}),CH=k.mat('#0a0b0c',{roughness:.88,metalness:0}),SH=k.mat('#070809',{roughness:.8,metalness:0}),SC=k.mat('#1b1d1e',{metalness:.4,roughness:.45}),HOLE=new T.MeshBasicMaterial({color:'#000000',toneMapped:false}),W='#dfe3e2',BTN=k.mat('#6b7070',{roughness:.5,metalness:.1}),RINGM=k.mat('#24282a',{roughness:.5,metalness:.3}),KN=k.mat('#0b0c0d',{roughness:.65,metalness:0}),BLUE=k.mat('#081458',{roughness:.5,metalness:.1});
 const box=(f,x0,x1,y0,y1,z0,z1,m,r=0)=>at(f,r?rb(x1-x0,y1-y0,z1-z0,r,m,.006):bx(x1-x0,y1-y0,z1-z0,m),(x0+x1)/2,(y0+y1)/2,r?z0:(z0+z1)/2);
 const tx=(f,s,x,y,h,z,o={})=>at(f,k.text(s,{h:h*q,w:600,color:W,...o}),x,y,z);
 const path=(P,r)=>{r.forEach(([x,y],i)=>P[i?'lineTo':'moveTo']((x-375)*q,(229.5-y)*q));P.closePath();return P},rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
 const phil=(r=3,m=SC,h=1)=>{const g=G();g.add(cy(r,h,m,{top:r*.8}));put(g,bx(r*1.05,r*.28,.2,'#020202'),0,0,h);put(g,bx(r*.28,r*1.05,.2,'#020202'),0,0,h);return g};
 /* many small holes in one mesh */
 const holes=(pts,r,seg=12)=>{const m=new T.InstancedMesh(new T.CircleGeometry(r*q,seg),HOLE,pts.length),a=new T.Matrix4;pts.forEach(([x,y],i)=>m.setMatrixAt(i,a.makeTranslation((x-375)*q,(229.5-y)*q,0)));m.frustumCulled=false;return m};
 const hex=(x0,x1,y0,y1,p)=>{const o=[];let j=0;for(let y=y0+p/2;y<=y1-p/2+.01;y+=p*.866,j++)for(let x=x0+p/2+(j%2?p/2:0);x<=x1-p/2+.01;x+=p)o.push([x,y]);return o};

 /* cabinet: two shells with the groove at 41 mm */
 {const s=path(new T.Shape,rect(0,0,750,418.6));s.holes.push(path(new T.Path,rect(12.2,15.7,737.8,403.4)));const o=k.ext(s,40.7*q,BLK,.01);o.position.z=-40.7*q;F.add(o);
  box(F,1,749,1,458,-42,-40,BK2);box(F,0,750,0,459,-65.4,-41.4,BLK,1);box(F,0,750,419.2,459,-40.7,-6.3,BLK,.6);box(F,1,749,417,420,-40.7,-7.5,BK2)}
 /* bevel down to the panel */
 {const D=9,a=[[12.2,15.7],[737.8,15.7],[737.8,403.4],[12.2,403.4]],b=[[25.5,29.9],[724.5,29.9],[724.5,399.1],[25.5,399.1]],V=[],P=([x,y],z)=>[(x-375)*q,(229.5-y)*q,z*q];for(let i=0;i<4;i++){const j=(i+1)%4,A=P(a[i],0),B=P(a[j],0),C=P(b[j],-D),E=P(b[i],-D);V.push(...A,...E,...B,...B,...E,...C)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();F.add(k.mesh(g,BK2));
  const S=G();S.add(k.put(new T.Group,k.screen(699*q,369.2*q,1792,(c,w,h,s)=>HQ_DRAW(c,w,h,s.m))).parent);at(F,S,375,214.5,-D);k.part('screen',S,{zoom:17})}
 {const g=G();g.add(rb(51.4,7.7,.15,1,'#050506',.001));g.add(rb(50,6.3,.6,.8,'#c5c9c7',.004));at(F,g,375,8.55,0);k.part('tally',g,{zoom:6})}
 tx(F,'Ikegami',43.7,9,6.6,.08);
 for(const x of [35,374,715]){const t=k.face(null,'top',0,229.5*q,0);k.put(t,phil(3,SC,.5),(x-375)*q,29*q,0)}
 for(const [s,sg] of [['front',-1],['rear',1]]){const f=k.face(null,s,sg*375*q,0,0),z=d=>sg*d*q;for(const y of [13.3,153,294,439])k.put(f,phil(3,SC,.5),z(30.5),(229.5-y)*q,0);const e=k.face(null,s,sg*265*q,0,0),h=G();for(const y of [198,397])k.put(h,cy(2,.1,HOLE),z(78.2),(229.5-y)*q,.02*q);e.add(h);k.part('side',h,{zoom:10,at:[z(78.2),(229.5-198)*q,0]});
  if(sg<0)for(let i=0;i<9;i++)for(let j=0;j<9;j++)k.put(e,cy(.95,.05,HOLE,{seg:8}),z(78+1.3+i*2.55),(229.5-403-1.3-j*2.55)*q,.02*q)}

 /* control strip; y counted from its top edge */
 const Y=419.2,Z=-6.3,st=(o,x,y,z=0)=>at(F,o,x,Y+y,Z+z),lb=(s,x,y,h=2.1,o={})=>tx(F,s,x,Y+y,h,Z+.06,o),fr=(x,y,w,h,r=1,t=.28)=>st(k.frame(w*q,h*q,.05*q,t*q,r*q,W),x,y,.02),ln=(x0,y0,x1,y1,t=.28)=>{const o=bx(Math.hypot(x1-x0,y1-y0)||t,t,.05,W);o.rotation.z=Math.atan2(y0-y1,x1-x0);st(o,(x0+x1)/2,(y0+y1)/2,.06)};
 box(F,.2,749.8,Y+37.5,Y+37.9,Z,Z+.05,'#050506');
 {const g=G();for(const [a,b] of [[5.4,40],[710,744.4]]){const c=G();put(c,rb(b-a,35.5,.5,.4,BK2,.002),(a+b)/2-375,229.5-Y-18.75);const h=holes(hex(a+.2,b-.2,Y+3,Y+34.4,2.4),.85);h.position.z=.56*q;c.add(h);g.add(c)}g.position.z=Z*q;F.add(g);k.part('speaker',g,{at:[(22.7-375)*q,(229.5-Y-18.7)*q,.5*q],zoom:7})}
 for(const [a,b] of [[0,5.4],[744.6,750]]){box(F,a,b,Y,Y+37,Z,Z+1.2,BK2,.3);for(const y of [7.7,30.1])st(phil(1.9,SC,.4),(a+b)/2,y,1.2)}
 const led=(id,x,y,on)=>{const g=G();g.add(cy(.95,.25,'#3c4143',{seg:20}));put(g,cy(.7,.1,on||'#7c8280',{seg:18}),0,0,.25);st(g,x,y);if(id)k.part(id,g,{zoom:3.2});return g};
 /* light in front of the text, both moved as one: x is the light */
 const button=(id,x,y,o={})=>{const g=G();g.add(rb(12.4,4.5,.12,.6,'#040405',.001));g.add(rb(11.6,3.7,2,.5,BTN,.01));st(g,x,y);k.part(id,g,{press:1,zoom:3.4,...o})};
 {const g=G();g.add(k.ring(1.7*q,1.35*q,.05*q,W));put(g,bx(1.1,1.3,.06,BLK),0,1.5,.04);put(g,bx(.35,2,.06,W),0,1.2,.08);st(g,220.5,9.9,.03)}
 led('pled',220.5,14.1);{const g=G();g.add(rb(10.9,8.2,.12,.8,'#040405',.001));g.add(rb(9.9,7.2,2,.6,BTN,.01));st(g,220.5,23.6);k.part('power',g,{press:1,zoom:3.4})}
 {const g=G();g.add(rb(7.4,6.2,.4,.4,k.mat('#120608',{roughness:.12,metalness:.1}),.004));st(g,233.1,23.8);k.part('ir',g,{zoom:3.4})}
 led('over',220.3,30.1);lb('OVER RANGE',230.2,30.15,1.75);
 fr(273,21.75,61,23.7,1.4);fr(323.75,21.75,40.5,23.7,1.4);
 button('menu',251.2,18.9);lb('MENU',251.9,13.6);button('preset',267.2,18.9);lb('PRESET',266.5,13.6);button('ent',251.2,28.6);lb('ENT',251.2,24.25);fr(251.2,24.2,9,3.6,.8,.22);button('esc',267.2,28.6);lb('ESC',267.2,24.25);
 {const g=G(),cp=(w,h,c,d)=>k.plate(d=='v'?[[-w/2,-h/2+c],[-w/4,-h/2],[w/4,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/4,h/2],[-w/4,h/2],[-w/2,h/2-c]].map(p=>p.map(v=>v*q)):[[-w/2,0],[-w/2+c,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2+c,h/2]].map(p=>p.map(v=>v*q)),2*q,BTN,.01);
  const u=G();u.add(cp(8.4,14.6,4,'v'));k.put(g,u,(290-375)*q,(229.5-Y-23.2)*q);const l=G();l.add(cp(6.2,6.4,2.2));k.put(g,l,(281.6-375)*q,(229.5-Y-23.5)*q);const r=G();r.add(cp(6.2,6.4,2.2));r.rotation.z=Math.PI;k.put(g,r,(298.6-375)*q,(229.5-Y-23.5)*q);g.position.z=Z*q;F.add(g);k.part('arrows',g,{press:1,zoom:3.6,at:[(290-375)*q,(229.5-Y-23.2)*q,2*q]})}
 led('inled',306.3,14.1);lb('SDI',310,14.15,1.7);led('inled',306.3,19.3);lb('HDMI',310.7,19.35,1.7);ln(306.3,12.9,306.3,11.7);ln(306.3,11.7,329.8,11.7);ln(329.8,11.7,331.2,12.7);
 {const g=G(),b=()=>rb(11.6,3.7,2,.5,BTN,.01);put(g,b(),319.8-375,229.5-Y-19.3);put(g,b(),320.6-375,229.5-Y-28.6);g.position.z=Z*q;F.add(g);k.part('insel',g,{press:1,zoom:3.4,at:[(320-375)*q,(229.5-Y-24)*q,2*q]});for(const [y,s] of [[22.2,1],[25.2,-1]])st(k.plate([[-1.5,-.9*s],[1.5,-.9*s],[0,.9*s]].map(p=>p.map(v=>v*q)),.05*q,W,0),319.9,y,.02)}
 led('chbled',331.5,13.6);lb('CH B',337.4,13.65);button('chb',336.1,19.3);led('testled',331.5,24.2);lb('TEST',337.4,24.25);button('test',336.1,28.6);
 [[352.9,'F1',357.9,356.6],[368.5,'F2',372.7,372.9],[383,'F3',387.8,387.5],[399.1,'F4',403.8,403.5]].forEach(([l,s,t,b],i)=>{led('fled',l,13.6);lb(s,t,13.65);button('f'+(i+1),b,19.3)});
 led('fled',352.9,23.7);lb('MONO',359.6,24.25);button('mono',356.6,28.6);led('fled',368.5,23.7);lb('APT',373.9,24.25);button('apt',372.9,28.6);lb('SCREEN',387.5,24.25,2);button('scr',387.5,28.6);lb('MARK',403.5,24.25);button('mark',403.5,28.6);
 for(const [id,x,s] of [['chroma',429,'CHROMA'],['bright',449,'BRIGHT'],['cont',469,'CONT'],['audio',488.8,'AUDIO']]){const g=G(),c=G();g.add(ring(8.9,7.7,.5,RINGM));g.add(cy(7.7,.3,BK2));c.add(cy(5.6,.6,'#050506'));c.add(k.knob(4.9*q,6*q,{n:24,m:KN,mark:0}));put(c,cy(4.3,.5,KN,{top:4}),0,0,6);g.add(c);st(g,x,24);k.part(id,g,{turn:1,press:1,zoom:3.6});lb(s,x,13.1)}
 lb('MANUAL',417.6,8.9,1.9);ln(407.6,10.3,408.6,10.3);ln(408.6,10.3,408.6,7.7);ln(408.6,7.7,410,7.7);ln(410,7.7,410,10.3);ln(410,10.3,411,10.3);ln(424.3,8.6,469,8.6);for(const x of [429,449,469])ln(x,8.6,x,11);
 {const g=G();g.add(k.tube(5.4*q,5.1*q,2*q,1.2*q,BK2));g.add(ring(4,2.6,1.5,k.mat('#5b5f60',{metalness:.6,roughness:.4})));g.add(cy(2,.1,HOLE));st(g,511.7,23.7);k.part('phones',g,{zoom:3.2})}
 {const g=G();g.add(k.frame(20.2*q,9.4*q,1*q,2.2*q,.6*q,k.mat('#6a6e6e',{metalness:.6,roughness:.4})));g.add(rb(15.8,5.9,.2,.2,'#020203',.001));put(g,bx(11.5,1.8,.8,'#8d918e'),0,.2,.5);st(g,537,21.5);k.part('usb',g,{zoom:3.4});ln(533,14.3,541,14.3,.35);st(cy(.8,.06,W),533,14.3,.05);ln(535,14.3,536.6,13);ln(536.6,13,538.6,13);ln(536,14.3,537.4,15.6);ln(537.4,15.6,539.4,15.6);st(cy(.5,.06,W),538.9,13,.05);st(rb(1,1,.06,.05,W,0),539.6,15.6,.05);st(k.plate([[0,-.8],[1.6,0],[0,.8]].map(p=>p.map(v=>v*q)),.06*q,W,0),541,14.3,.05)}
 {const g=G(),c=G();g.add(k.tube(7.7*q,7.2*q,5.2*q,.8*q,BK2));c.add(k.knob(5.2*q,11*q,{n:30,m:KN,mark:0}));put(c,cy(4.7,.6,KN,{top:4}),0,0,11);g.add(c);st(g,578.7,24);k.part('select',g,{turn:1,press:1,zoom:4});lb('SELECT',578.7,13.1)}
 lb('HQLM-3120W',675.7,32.8,2.5);lb('4K',691.5,32.8,2.6);

 /* rear: flange plate, chassis */
 const r=(o,x,y,z)=>at(R,o,x,y,z);
 box(R,97,652,36,451,65.4,67.4,CH,1);box(R,110,640,45,440,67.4,107.2,CH,1.5);
 for(const x of [24,724])for(const y of [44,164,285,404])r(phil(),x,y,65.4);for(const x of [134,294,454,614])r(phil(),x,22,65.4);
 {const p=[];for(const x of [62,75,674,686])for(const y of [176,276])p.push([x,y]);const h=holes(p,1.8);h.position.z=65.5*q;R.add(h);
  const v=[[27,57,297,387],[27,75,421,447],[692,723,72,154],[692,723,181,270],[692,723,297,387],[675,723,421,447]].flatMap(a=>hex(...a,4)),u=holes(v,1.45);u.position.z=65.46*q;const g=G();g.add(u);R.add(g)}
 [['fan1',193.5],['fan2',557]].forEach(([id,x])=>{const g=G();g.add(rb(83,82,1,1,k.mat('#17191a',{roughness:.5,metalness:.3}),.004));put(g,cy(34,.15,HOLE),0,0,1);put(g,cy(13,1.2,'#1c1e20'),0,0,1);for(let i=0;i<7;i++){const b=bx(20,10,.5,'#24272a');b.position.set(23*q,0,1.5*q);b.rotation.x=.12;const p=G();p.rotation.z=i/7*Math.PI*2;p.add(b);g.add(p)}
  const wr=k.mat('#b9bdbc',{metalness:.8,roughness:.3});for(const a of [32,26,20,14])put(g,k.mesh(new T.TorusGeometry(a*q,.8*q,8,56),wr),0,0,4.6);for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,b=bx(42,1.6,1.6,wr);b.position.set(Math.cos(a)*32*q,Math.sin(a)*32*q,3.4*q);b.rotation.z=a;g.add(b);put(g,phil(3.4,NI,1.4),Math.cos(a)*50,Math.sin(a)*50,2)}r(g,x,91,107.2);k.part(id,g,{zoom:9})});
 /* handle */
 {const g=G(),pr=[[13.7,65.4],[43,65.4],[43,83],[18,113]];for(let i=0;i<=10;i++){const a=.55+i/10*2.9;pr.push([8+Math.cos(a)*8,106+Math.sin(a)*8])}pr.push([13.7,86]);
  for(const x of [306,440]){const e=k.ext(k.shape(pr.map(([y,z])=>[z*q,(229.5-y)*q])),3*q,BLUE,.004),h=G();e.rotation.y=Math.PI/2;/* local x -> -z */e.scale.x=-1;e.material=e.material.clone();e.material.side=T.DoubleSide;h.add(e);h.position.x=(x-375)*q;g.add(h)}
  put(g,rb(137,22,2,.5,BLUE,.004),374.5-375,229.5-33,65.4);for(const x of [325,425])for(const y of [26,40])put(g,phil(3,SC,1.4),x-375,229.5-y,67.4);
  const c=G(),b=cy(7.2,131,BK2);b.rotation.y=Math.PI/2;b.position.x=-65.5*q;c.add(b);for(let i=0;i<30;i++){const o=k.ring(8*q,7*q,2.4*q,BK2);o.rotation.y=Math.PI/2;o.position.x=(-64.5+i*4.4)*q;c.add(o)}put(g,c,-.5,229.5-8,106);R.add(g);k.part('handle',g,{zoom:10,at:[0,(229.5-8)*q,114*q]})}
 /* wall mount bracket */
 {const s=path(new T.Shape,rect(262,140.6,484,279.5)),rp=(x0,x1,y0,y1,c=7)=>path(new T.Path,[[x0+c,y0],[x1-c,y0],[x1-c*.3,y0+c*.3],[x1,y0+c],[x1,y1-c],[x1-c*.3,y1-c*.3],[x1-c,y1],[x0+c,y1],[x0+c*.3,y1-c*.3],[x0,y1-c],[x0,y0+c],[x0+c*.3,y0+c*.3]]);for(const [a,b] of [[281,319],[338,410],[430,467]])s.holes.push(rp(a,b,169.6,249.6));for(const x of [274,325,375,425,474.5])for(const y of [160,259.7]){const h=new T.Path;h.absarc((x-375)*q,(229.5-y)*q,2*q,0,Math.PI*2);s.holes.push(h)}
  const g=G();k.put(g,k.ext(s,2*q,SH,.006),0,0,120.2*q);for(const [a,b,c,d] of [[262,484,140.6,142.6],[262,484,277.5,279.5]])put(g,bx(b-a,d-c,13,SH),(a+b)/2-375,229.5-(c+d)/2,113.7);
  for(const [a,b] of [[264,288],[355,395],[460,484]])for(const [c,d,y] of [[124,142.6,132],[277.5,294.5,287.5]]){put(g,rb(b-a,d-c,2,2,SH,.004),(a+b)/2-375,229.5-(c+d)/2,107.2);put(g,phil(3,SC,1.4),(a+b)/2-375,229.5-y,109.2)}R.add(g);k.part('vesa',g,{zoom:15,at:[0,(229.5-210)*q,122*q]})}
 for(const [x,y,a,b] of [[174,176,1,1],[250,176,-1,1],[174,226,1,-1],[250,226,-1,-1]]){r(bx(5,.4,.05,W),x+a*2.5,y,107.25);r(bx(.4,5,.05,W),x,y+b*2.5,107.25)}
 for(const x of [574,599])for(const y of [143,389])r(phil(3,SC,.8),x,y,107.2);{const h=holes([[204,399],[204,426],[543.5,399],[543.5,426]],1.8);h.position.z=107.3*q;R.add(h)}
 /* mains */
 {const g=G();g.add(k.plate([[-26,0],[-20,-7],[-15,-12],[15,-12],[20,-7],[26,0],[20,7],[15,12],[-15,12],[-20,7]].map(p=>p.map(v=>v*q)),1.6*q,'#0d0e0f',.006));put(g,k.plate([[-14.7,11.5],[14.7,11.5],[14.7,-5],[9,-11.5],[-9,-11.5],[-14.7,-5]].map(p=>p.map(v=>v*q)),3*q,'#141617',.01),0,0,0);put(g,k.plate([[-12.4,9],[12.4,9],[12.4,-4],[7.8,-9.2],[-7.8,-9.2],[-12.4,-4]].map(p=>p.map(v=>v*q)),.1*q,HOLE,0),0,0,3);for(const [x,y] of [[-7,-1.5],[7,-1.5],[0,3.6]])put(g,bx(2,4.4,1,NI),x,y,3.4);for(const x of [-20.5,20.5])put(g,phil(3,SC,1.2),x,0,1.6);r(g,190,326,107.2);k.part('acin',g,{zoom:7});
  const w=k.cable([[-17,0,5],[-17,10,12],[-12,21,14],[-10,30,12],[10,30,12],[12,21,14],[17,10,12],[17,0,5]].map(p=>p.map(v=>v*q)),1.1*q,NI),l=G();l.add(w);r(l,190,326,107.2);k.part('lock',l,{zoom:7,at:[0,30*q,13*q]});tx(R,'AC IN\n100-120V\n200-240V',190,287,3.2,107.3);
  const s=G();s.add(rb(21.4,15.3,1.6,.8,'#0d0e0f',.006));const t=rb(16.5,10.6,3.4,.5,'#17191a',.02);t.rotation.y=.1;s.add(t);put(s,k.ring(2.1*q,1.7*q,.05*q,W),4.4,0,4.1);put(s,bx(.5,4,.05,W),-4.4,0,4.6);r(s,231.5,333,107.2);k.part('mainsw',s,{zoom:7,press:1})}
 const bar=(x,y0,y1)=>{const P=[[y0,0],[y0,9],[y0+3,15],[y0+10,15],[(y0+y1)/2,15],[y1-10,15],[y1-3,15],[y1,9],[y1,0]].map(([y,z])=>[(x-375)*q,(229.5-y)*q,(107+z)*q]),o=k.cable(P,3*q,BK2);R.add(o)};bar(159.5,289,359);bar(629,156,224);bar(629,317,384);
 /* connector panel. px = pixel of the drawing on printed page 8 */
 const X=p=>532+(p-442)*.1514,YY=p=>159+(p-85)*.146,C=(o,x,y,z=0)=>r(o,X(x),YY(y),108+z),ct=(s,x,y,h=2.85,o={})=>tx(R,s,X(x),YY(y),h,108.06,o),cl=(x0,y0,x1,y1,t=.35)=>{const w=Math.max(t,Math.abs(X(x1)-X(x0))),h=Math.max(t,Math.abs(YY(y1)-YY(y0)));const n=Math.ceil(Math.max(w,h)/12),v=h>w;for(let i=0;i<n;i++){const u=(i+.5)/n;C(bx(v?w:w/n,v?h/n:h,.05,W),v?(x0+x1)/2:x0+(x1-x0)*u,v?y0+(y1-y0)*u:(y0+y1)/2,.05)}};/* short pieces: very long thin boxes can shine through the case */
 {box(R,532,627,159,381.5,107.2,108,CH);
  cl(442,85,845,85);cl(845,85,845,1609);cl(442,1609,1069,1609);cl(442,85,442,1609);cl(1069,206,1069,1609);cl(845,206,1069,206);cl(442,1337,1069,1337);cl(845,398,1069,398);cl(845,707,1069,707);cl(845,1062,1069,1062);
  /* name tabs: corner of the field, l = at its left, t = at its top */
  for(const [n,x0,y0,x1,y1,l,t] of [['SDI',442,85,556,129,1,1],['LAN',442,1337,556,1384,1,1],['HDMI',922,355,1069,398,0,0],['RS-485',951,707,1069,751,0,1],['AUDIO',957,1564,1069,1609,0,0]]){const x=l?x1:x0,y=t?y1:y0;cl(x,y0,x,y1);cl(x0,y,x1,y);ct(n,(x0+x1)/2,(y0+y1)/2)}
  for(const [x,y] of [[704,84],[736,145],[736,269],[736,392],[736,517],[701,604],[725,749],[725,971],[801,1081],[725,1191],[704,1331],[873,279],[876,702],[866,1456]])C(phil(2.3,SC,.8),x,y);
  C(rb(22.1,20.5,1,.3,CH,.004),946,121);C(phil(2.3,SC,.8),895,119,1);
  const bnc=(id,x,ys)=>{const g=G();for(const y of ys)put(g,RP.bnc(),X(x)-375,229.5-YY(y));g.position.z=108*q;R.add(g);k.part(id,g,{zoom:6.5,at:[(X(x)-375)*q,(229.5-YY((ys[0]+ys[1])/2))*q,10*q]})};
  const VID=[['a1',784,184,309,701],['b1',784,434,558,701],['b2',754,694,806,670],['b3',754,917,1028,670],['b4',754,1137,1249,670]];
  for(const [id,x,i,o,t] of VID){bnc(id,x,[i,o]);const m=(i+o)/2;ct('IN',t,i);ct('OUT',t-4,o);cl(t,i+26,t,o-24,.25);C(k.plate([[-1.9,1.2],[1.9,1.2],[0,-1.6]].map(p=>p.map(v=>v*q)),.05*q,W,0),t,m,.03);ct('CH-'+id.toUpperCase(),598,m)}
  ct('12G/3G/HD',624,123,3);cl(657,145,714,145);cl(657,145,657,610);cl(657,610,684,610);ct('3G/HD',509,327);ct('Quad',530,356);cl(518,379,573,379);cl(518,379,518,1300);cl(518,1300,573,1300);
  {const g=G();g.add(rb(11.6,20.4,.9,.2,NI,.004));g.add(k.frame(7*q,14.6*q,2.2*q,.6*q,.8*q,NI));put(g,bx(5.6,13.2,.1,HOLE),0,0,1);put(g,bx(1.7,10.6,1,'#101112'),.4,0,1.4);C(g,937,278);k.part('hdmi',g,{zoom:6})}
  {const g=G();for(const y of [846,983]){const c=RP.rj(16.5,15.4);c.rotation.z=-Math.PI/2;put(g,c,X(912)-375,229.5-YY(y))}g.position.z=108*q;R.add(g);k.part('rs485',g,{zoom:6,at:[(X(912)-375)*q,(229.5-YY(914))*q,4*q]});ct('IN',990,848);ct('OUT',1008,984)}
  {const g=G(),p=[[-3.9,9.6],[3.9,8.2],[3.9,-8.2],[-3.9,-9.6]].map(a=>a.map(v=>v*q));g.add(rb(12,32.5,1,2.4,NI,.006));g.add(k.plate(p,5.6*q,NI,.03));put(g,k.plate(p.map(([x,y])=>[x*.86,y*.93]),.3*q,'#10203a',.002),0,0,5.5);for(let c=0;c<3;c++)for(let i=0;i<5;i++){const z=G();z.add(cy(.62,.15,GOLD,{seg:12}));put(z,cy(.35,.05,'#050506',{seg:10}),0,0,.15);put(g,z,-2.3+c*2.3,(i-2)*-2.9+(c==1?-.7:.7),5.75)}for(const y of [-12.6,12.6]){put(g,cy(2.9,5,NI,{seg:6}),0,y);put(g,cy(1.5,.1,'#0b0c0d'),0,y,5)}C(g,916,1193);k.part('premote',g,{zoom:6});ct('PARALLEL\nREMOTE',1014,1192,2.3)}
  {const o=G(),g=RP.rj(17.4,15.4);g.rotation.z=-Math.PI/2;o.add(g);C(o,740,1454);k.part('lan',o,{zoom:6})}
  {const g=G();[[1405,'#d9dcda'],[1503,'#a3201f']].forEach(([y,c])=>{const o=G();o.add(cy(5.7,1.2,NI));o.add(cy(4.6,3,c));o.add(k.tube(4.2*q,4.2*q,3.5*q,9*q,NI));put(o,cy(3.5,.3,c),0,0,6);put(o,cy(1.5,.2,HOLE),0,0,6.3);put(g,o,X(915)-375,229.5-YY(y))});g.position.z=108*q;R.add(g);k.part('aout',g,{zoom:6,at:[(X(915)-375)*q,(229.5-YY(1454))*q,9*q]});ct('L',975,1405);ct('R',975,1503);ct('OUT',1016,1450)}}
 /* stand: one bent sheet */
 {const g=G(),lay=(p,y0,t,hs=[])=>{const s=k.shape(p.map(([x,d])=>[(x-375)*q,d*q]));for(const [x,d] of hs){const h=new T.Path;h.absarc((x-375)*q,d*q,3*q,0,Math.PI*2);s.holes.push(h)}const f=k.face(null,'top',0,(229.5-y0-t)*q,0);f.add(k.ext(s,t*q,SH,.006));g.add(f)};
  const wall=(x0,x1,y0,y1,d0,d1)=>{const o=bx(x1-x0,y1-y0,d1-d0,SH);o.position.set(((x0+x1)/2-375)*q,(229.5-(y0+y1)/2)*q,-(d0+d1)/2*q);g.add(o)};
  lay([[145,-58],[233,-58],[243,-23],[507,-23],[517,-58],[605,-58],[605,8],[145,8]],474.5,3.5,[[175.5,-38],[575,-38]]);wall(145,605,459,476,4.5,8);lay([[145,4.5],[605,4.5],[605,113],[145,113]],459,3);wall(145,605,460,476,110,113);
  lay([[145,110],[605,110],[605,222.5],[517,222.5],[507,173],[243,173],[233,222.5],[145,222.5]],474.5,3.5,[[175.5,202],[575,202]]);
  for(const x of [145,601.5]){const s=k.shape([[113,457],[171,457],[171,478],[113,478]].map(([d,y])=>[d*q,(229.5-y)*q])),h=new T.Path,c=(229.5-466.5)*q;h.absarc(126*q,c,3*q,Math.PI/2,Math.PI*1.5);h.absarc(160*q,c,3*q,-Math.PI/2,Math.PI/2);h.closePath();s.holes.push(h);const e=k.ext(s,3.5*q,SH,.006),m=G();e.rotation.y=Math.PI/2;m.add(e);m.position.x=(x-375)*q;g.add(m)}
  wall(235,515,391.5,434,107.3,110.3);{const L=Math.hypot(40.3,67),s=new T.Shape,X0=-140*q,X1=140*q;s.moveTo(X0,0);s.lineTo(X1,0);s.lineTo(X1,L*q);s.lineTo(X0,L*q);s.closePath();const h=new T.Path,m=L*.52*q,e=70*q,rr=9*q;h.absarc(-e,m,rr,Math.PI/2,Math.PI*1.5);h.absarc(e,m,rr,-Math.PI/2,Math.PI/2);h.closePath();s.holes.push(h);const o=k.ext(s,3*q,SH,.004);o.position.set(0,(229.5-433.7)*q,-107.3*q);o.rotation.x=-(Math.PI/2+Math.atan2(40.3,67));const w=G();w.add(o);g.add(w)}
  for(const [x,y] of [[265,399.5],[265,426],[484,399.5],[484,426],[250,412],[499.5,412]]){const b=G();b.rotation.y=Math.PI;b.add(phil(3.6,NI,2));b.position.set((375-x)*q,(229.5-y)*q,-110.3*q);g.add(b)}
  k.scene.add(g);k.part('stand',g,{n:[-.35,.5,1],at:[(190-375)*q,(229.5-474)*q,40*q],zoom:15})}
};
