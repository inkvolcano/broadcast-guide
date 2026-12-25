/* 3D models of the RTS modular 325 stations: MCE-325 (a), RM-325 (b), MCS-325 (c), LMS-325 (d). Sizes in mm.
   Fronts measured from the maker's product photos after straightening them, rears from photos of used units (MCE, RM, MCS) and from figure 1 in the manual (LMS). Case from the drawings of the sister model MRT-327. Needs TWKit. */
function M325Model(k,id){
const X=TWKit(k,.05,{case:'#716f67',face:'#807f7b',knob:'#454a55',mark:'#667084'}),{T,S,P,F,B,m,bb,HOLE,KNOB}=X,{put,cy,rg,rb}=P,tx=X.tx;
const GR=m('#6f6f6a',.9),VIO=m('#3a3357',.45),TEAL='#0c6f6b',INK='#2c2d30',SLOT=m('#2b2a27',.7);
const it={it:1,w:600},L={...it,align:'left'},R=(w,h,r,x,y)=>X.rr(x,y,w,h,r,3);
X.body();
/* ---- shared parts ---- */
const key=(id,x,y,l,st)=>{const g=new T.Group,q=new T.Group;put(q,rb(15.7,10.3,6,1.5,VIO,1),0,0,-1.6);l.forEach((t,i)=>{const o=X.lift(P.text(t,2.5,{color:'#ecebf4',w:700,align:'left'}));o.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));put(q,o,-6.4,2.3-i*3.5,4.52)});g.add(q);const s=e=>{q.position.z=st(e||{})?-1.4*S:0};k.screens.push(s);s();X.put(id,g,x,y,{press:1,zoom:4})};
const pocket=(cs,y)=>cs.map(c=>R(16,10.6,1.5,c,y)),floor=(cs,y)=>cs.forEach(c=>put(F,bb(16.4,11,.2,m('#1d1d1c',.9)),c,y,-2.6));
const headset=(x,y,r=10)=>{const g=new T.Group;put(g,cy(r,.1,HOLE),0,0,-7);put(g,rg(r,r-.5,7,m('#1a1a1a',.7)),0,0,-7);put(g,rg(7.9,7,6,P.CHR),0,0,-5.8);const D=[];for(let i=0;i<=32;i++){const a=2.45+i/32*4.525;D.push([Math.cos(a)*6.3,Math.sin(a)*6.3])}put(g,cy(7,.1,HOLE),0,0,-5.2);put(g,bb(9,3.4,.2,P.CHR),0,5.2,-2.4);put(g,X.holed(D,[],4.6,m('#17181a',.55),.2),0,0,-5.1);for(const [a,b] of [[-3.8,1],[0,-.2],[3.8,1],[-2.9,-2.3],[0,-3.8],[2.9,-2.3]]){put(g,rg(1,.62,.1,m('#303236')),a,b,-.5);put(g,cy(.62,.06,HOLE),a,b,-.49)}X.put('hset',g,x,y,{zoom:4})};
const jackB=(r)=>{const g=new T.Group;put(g,rg(r,3.3,1.4,m('#1c1c1d',.45),.4),0,0,0);put(g,rg(r*.72,3.3,.5,m('#101011',.5),.2),0,0,1.1);put(g,cy(3.3,.05,HOLE),0,0,.15);return g};
const jackN=()=>{const g=new T.Group;put(g,cy(8,.5,P.NI),0,0,0);put(g,cy(7.4,2,P.NI,{seg:6}),0,0,.5);put(g,rg(5.1,3.3,3.2,m('#1a1a1b',.5)),0,0,1);put(g,cy(3.3,.06,HOLE),0,0,2.6);return g};
const trim=(x,y)=>{const g=new T.Group;put(g,cy(1.35,.1,HOLE),0,0,0);put(g,cy(1.15,.3,m('#5a5c5e')),0,0,-3);put(g,bb(1.9,.35,.06,HOLE),0,0,-2.68);put(F,k.part('side',g,{zoom:3}),x,y,-1.5)};
/* XLR; ring = black plastic ring of the RM-325 */
const xl=(id,kind,x,y,black,s=[9.5,11.8])=>{const g=new T.Group;g.add(X.shell(kind));if(black)put(g,rg(12.3,8.4,1.9,m('#1b1b1c',.5),.5),0,0,0);else{const q=g.children[0];if(kind[0]=='f'){q.remove(q.children[q.children.length-1]);q.remove(q.children[q.children.length-1]);put(g,rb(10,5.6,1,1.8,P.NI,.3),0,10.4,3.2);put(g,bb(3,3,3,P.NI),0,9.4,.4);put(g,X.lift(P.text('PUSH',2,{color:'#5c5f60'})),0,10.4,4.25)}put(g,rg(12.2,9.2,2.3,P.NI,.5),0,0,0)}X.phil(g,-s[0],s[1]);X.phil(g,s[0],-s[1]);X.put(id,g,x,y,{zoom:5})};
const hex=(g,x,y)=>{put(g,cy(2.7,5,P.NI,{seg:6}),x,y,0);put(g,cy(1.3,.06,HOLE),x,y,5)};
/* D connector with n sockets; c = distance between the posts */
const dsub=(n,c)=>{const g=new T.Group,w=c-10.6,o=(w,h,t)=>{const a=w/2,b=h/2;return [[-a+1.8,b],[a-1.8,b],[a-.5,b-.5],[a,b-1.8],[a-t,-b+1.6],[a-t-.7,-b+.5],[a-t-2,-b],[-a+t+2,-b],[-a+t+.7,-b+.5],[-a+t,-b+1.6],[-a,b-1.8],[-a+.5,b-.5]]};put(g,X.holed(o(w+3.4,11.4,2),[],.8,P.NI,.2));put(g,X.holed(o(w,8.8,1.6),[o(w-1.1,7.7,1.5)],5.6,P.NI,.2));put(g,X.holed(o(w-1.1,7.7,1.5),[],5.2,m('#1b1c1e',.6),.1));const a=(n+1)/2;for(let i=0;i<n;i++){const up=i<a,j=up?i:i-a;put(g,cy(.55,.05,HOLE),((up?(a-1)/2:(a-2)/2)-j)*2.76,up?1.42:-1.42,5.24)}hex(g,-c/2,0);hex(g,c/2,0);return g};
const RS=[[-101,13,3.1],[-101,-13.4,3.1],[101,13,3.1],[101,-13.4,3.1]];
const br=(a,b,c,d,y,h)=>{X.path([[a,y+h],[a,y],[b,y]],.28);X.path([[c,y],[d,y],[d,y+h]],.28)};
/* ================= MCE-325 ================= */
if(id=='a'){
 const cs=[-84.3,-67.5,-50.7,-33.9],Y1=9.7,Y2=-9.1;
 X.front([...pocket(cs,Y1),...pocket(cs,Y2),X.circ(-8,9,8.9),X.circ(16.4,9,8.9),X.circ(-11.5,-10.5,5.3),X.circ(41.3,3.5,10.1),X.circ(80.6,9,7.8),...[4.1,12.7,21.2,29.8].map(x=>X.circ(x,-9.3,1.35)),X.circ(63.4,-4.3,6)],[-75.9,-59.1,-42.3,-25.4]);
 floor(cs,Y1);floor(cs,Y2);X.on(F);
 const K=[['t1',['1','TALK'],'Channel ID'],['l1',['1','LISTEN'],'4-Ch Listen'],['t2',['2','TALK'],'Mono'],['l2',['2','LISTEN'],'Call Disable'],['call',['CALL'],'Set-up Mode'],['pm',['PANEL','MIC'],'Button Lock'],['sp',['SPKR','ON'],'Latch Disable'],['mic',['MIC','ON'],'Instant Mic']];
 K.forEach(([id,l,u],i)=>{const x=cs[i%4],y=i<4?Y1:Y2;key(id,x,y,l,s=>s.dn&&s.dn[id]);tx(u,2.15,x-6,i<4?1:-17.8,{...L,color:TEAL});
  const g=new T.Group;put(g,rb(7.4,2.4,.5,.15,SLOT,.1),0,0,-.1);const f=rb(7,1.9,1.1,.15,new T.MeshBasicMaterial({color:'#7be32c',toneMapped:false}),.2);put(g,f,0,0,.1);const s=e=>{f.visible=!!(e&&e.led&&e.led[id])};k.screens.push(s);s();X.put('leds',g,x,y+5.7,{zoom:4})});
 put(F,bb(2.1,9,.1,SLOT),-94.7,-10,.02);
 X.knob('vol1',-8,9,()=>25,{r:8.1,part:{turn:1}});X.knob('vol2',16.4,9,()=>25,{r:8.1,part:{turn:1}});
 const pg=new T.Group;put(pg,cy(4.9,6,KNOB,{seg:48,top:4.6}),0,0,0);put(pg,cy(4.6,.7,KNOB,{seg:48,top:3.9}),0,0,6);put(pg,cy(.8,.2,m('#6d7689',.5)),0,2.2,6.65);X.put('pgm',pg,-11.5,-10.5,{turn:1,zoom:3});
 [4.1,12.7,21.2,29.8].forEach((x,i)=>{trim(x,-9.3);tx(String(i+1),2,x+3,-9.2,it)});
 tx('CH 1',2.1,1.4,16.8,it);tx('CH 2',2.1,25.9,16.6,it);tx('CH 1•3',2.1,-1,-2.3,{...it,color:TEAL});tx('CH 2•4',2.1,23.7,-2.3,{...it,color:TEAL});tx('4-Ch Mode',2.1,11.6,-6.1,{...it,color:TEAL});X.ink(TEAL);br(-4.8,5.4,17.7,27,-6.2,1.9);X.ink(INK);
 tx('Sidetone',2,17.6,-13.6,it);br(2,12.4,22.8,33.5,-13.6,1.8);tx('PGM VOL',2.1,-2.4,-16,it);
 headset(41.3,3.5);tx('DYN MIC',2.1,51.8,11.6,L);tx('HEADSET',2.1,51.5,8.8,L);X.put('carb',jackB(5.8),63.4,-4.3,{zoom:4});tx('CARB MIC',2.1,69.8,-8.2,L);tx('HEADSET',2.1,70.2,-10.9,L);
 {const g=new T.Group;put(g,cy(7.8,.1,HOLE),0,0,-3.2);put(g,rg(5.2,3.3,1.6,P.CHR),0,0,-3);put(g,cy(3.3,.06,HOLE),0,0,-2.6);put(F,k.part('pmic',g,{zoom:4}),80.6,9,0);
  const c=new T.Group;put(c,cy(7.7,2.2,KNOB,{seg:60,top:7.4}),0,0,-1.6);for(const y of [1.5,-1.5])put(c,bb(y>0?14.6:14.2,.35,.06,m('#4a505c',.7)),0,y,.6);c.rotation.z=-.24;const q=k.part('plug',c,{zoom:4});put(F,q,80.6,9,0);k.extra('plug',q)}
 tx('RTS by TELEX',2.5,46,-17.4,{it:1,w:800});tx('MCE325 User Station',2.4,72.2,-18,{it:1,w:700,color:TEAL});
 X.rear([],[...RS,[-99,-4,2.6],[98.5,2.5,2.6]]);X.on(B);
 xl('line','f3',-74.9,-1.4);xl('loop','m3',-47.6,-1.4);xl('line34','f3',-21.4,-1.4);
 {const g=new T.Group;put(g,cy(7.2,5,m('#17181a',.6)),0,0,2);put(g,rg(7.2,6.2,2,m('#17181a',.6)),0,0,7);for(const [x,y] of [[-3.5,1.6],[3.5,1.6],[0,-3.2]])put(g,rg(1.2,.7,4,P.CHR),x,y,7);const r=cy(1.1,6,m('#2f8f74',.6));r.rotation.y=Math.PI/2;put(g,r,-3,-1,12);const q=k.part('term',g,{zoom:4});put(B,q,-21.4,-1.4,0);k.extra('term',q)}
 X.put('spk',jackN(),5,9,{zoom:4});X.put('pgmin',jackB(6),5,-4.3,{zoom:4});X.put('pgmin',jackB(6),23.1,-4.3,{zoom:4});
 {const g=new T.Group,D=m('#161617',.45);put(g,cy(7.2,2,D),0,0,0);put(g,cy(6.4,17,D,{top:6.1}),0,0,2);put(g,cy(6.8,3,D),0,0,16);put(g,cy(4.7,.3,m('#66665d',.6)),0,0,19);put(g,bb(7,.8,.05,HOLE),0,0,19.32);X.put('fuse',g,23,9.3,{zoom:4})}
 X.put('aux',dsub(25,47),61.4,-8.7,{zoom:5});
 {const g=new T.Group,D=m('#19191a',.55),cu=new T.CatmullRomCurve3([[0,0,0],[0,0,14],[0,-3,26],[0,-14,40],[0,-30,48],[0,-46,52]].map(p=>new T.Vector3(...p.map(v=>v*S))));put(g,cy(6.6,3,D,{seg:6}),0,0,0);for(let i=0;i<13;i++){const t=.05+i*.045,p=cu.getPoint(t),d=cu.getTangent(t),r=rg(5.4-i*.1,3.2,1.5,D);r.position.copy(p);r.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);g.add(r)}g.add(k.mesh(new T.TubeGeometry(cu,40,3.4*S,14),m('#3a3b3c',.7)));X.put('cord',g,78,11,{zoom:5,at:[0,-20*S,46*S],n:[0,.3,1]})}
 const h=1.75,s={w:600,it:1};X.ink(INK);
 tx('INTERCOM LINE CH 1–2',h,-63,18.8,s);br(-90,-75.5,-50.5,-37,18.8,-1.2);tx('Input',h,-77,15.9,s);tx('Loop Thru',h,-48,15.9,s);tx('INTERCOM LINE CH 3–4',h,-22,18.8,s);tx('Input',h,-22,15.9,s);tx('SPEAKER OUTPUT',h,7,18.8,s);tx('8Ω Min.',h,-8,13.3,s);
 for(const [t,x,y] of [['J8',-88.4,-9.8],['J9',-61,-9.8],['J10',-34.4,-9.8],['J27',-4.6,5.9],['J14',-4.6,.8],['J15',31.8,.8],['A',11.5,-9.8],['B',16.6,-9.8],['FUSE',33,13.4]])tx(t,h,x,y,s);
 tx('4-Wire A Output',h,-80.4,-16,s);tx('4-Wire B Output',h,-25.4,-16,s);tx('Aux 1–2 Output',h,-25.4,-18.6,s);tx('PROGRAM INPUT',h,13.8,-13.2,s);br(-1.8,4.5,23.2,28.6,-13.2,1.8);
 tx('MCE325 User Station',2,2,-18.4,s);tx('RTS SYSTEMS',2.1,25.8,-18.4,{w:900});[['Type and Rating',8.8],['0.25A SB 230V',6],['0.5A SB 115V',3.4]].forEach(([t,y])=>tx(t,1.7,44,y,{...s,align:'left'}));tx('J22',h,92,-6,s);tx('AUXILIARY',1.6,91,-1.4,s)}
/* ================= RM-325 ================= */
if(id=='b'){
 const cs=[-84.3,-67.5,-50.7],Y=6.8;
 X.front([...pocket(cs,Y),X.circ(-29.6,-3.8,8.9),X.circ(-4,-3.9,8.9),X.circ(19,-3.9,5.2),X.circ(-16.6,-9.4,1.5),X.circ(9,-9.4,1.5),X.circ(43.2,3.8,10.3),X.circ(69.9,-4.1,6.1)],[-75.9,-59.1,-42.3]);floor(cs,Y);X.on(F);
 for(const c of cs)for(const y of [13.6,-.1])put(F,bb(16.4,.5,.06,GR),c,y,.01);
 key('call',cs[0],Y,['CALL'],s=>s.dn&&s.dn.call);key('t1',cs[1],Y,['1','TALK'],s=>s.dn&&s.dn.t1);key('t2',cs[2],Y,['2','TALK'],s=>s.dn&&s.dn.t2);tx('Talk Off',2.4,-89.6,-2.8,{...L,color:TEAL,w:700});
 [['call',-78,'#ff3428'],['t1',-61.3,'#7be32c'],['t2',-44.5,'#7be32c']].forEach(([id,x,c])=>{const g=new T.Group;put(g,rb(2.2,9.2,.1,.15,SLOT),0,0,0);const f=rb(1.9,8.8,.5,.15,new T.MeshBasicMaterial({color:c,toneMapped:false}),.1);put(g,f);const s=e=>{f.visible=!!(e&&e.led&&e.led[id])};k.screens.push(s);s();X.put('leds',g,x,-9.7,{zoom:4})});
 X.knob('vol1',-29.6,-3.8,()=>42,{r:8.1,part:{turn:1}});X.knob('vol2',-4,-3.9,()=>42,{r:8.1,part:{turn:1}});
 const pg=new T.Group;put(pg,cy(4.6,6,KNOB,{seg:48,top:4.3}),0,0,0);put(pg,cy(4.3,.7,KNOB,{seg:48,top:3.6}),0,0,6);put(pg,cy(.8,.2,m('#6d7689',.5)),.9,2,6.65);X.put('pgm',pg,19,-3.9,{turn:1,zoom:3});
 trim(-16.6,-9.4);trim(9,-9.4);
 const t=(a,h,x,y,o=it)=>tx(a,h,x,y,o);t('CH 1',2.4,-29.4,9.3);t('Volume',2.4,-29.4,6.4);t('CH 2',2.4,-4,9.3);t('Volume',2.4,-4,6.4);t('PGM',2.4,18.8,5.7);t('Volume',2.4,18.8,2.8);t('1',2.2,-14.8,-13.4);t('2',2.2,10.8,-13.4);t('Sidetone',2.3,-4.2,-17.8);br(-17.2,-10.6,2.4,8.2,-17.8,4.4);
 headset(43.2,3.8,10.2);t('DYN MIC',2.4,52.4,10.6,L);t('Headset',2.4,52.9,7.7,L);X.put('carb',jackB(6),69.9,-4.1,{zoom:4});t('CARB MIC',2.4,74.6,.8,L);t('Headset',2.4,76.4,-2.2,L);
 tx('RTS',2.9,40.8,-18,{it:1,w:900});tx('RM-325',2.7,55.8,-18,{it:1,w:700,color:TEAL});tx('User Station',2.7,75.8,-18,{it:1,w:700,color:TEAL});
 X.rear([],[[-101,12.8,3.6],[-101,-13.5,3.6],[99.7,12,3.6],[99.7,-14.2,3.6],[-99.5,-2.8,2.6],[98.4,2,2.6]]);X.on(B);
 xl('line','f3',-73.6,2.3,1);xl('loop','m3',-43,2.2,1);X.put('pgmin',jackB(6.2),20.4,-4.2,{zoom:4});X.put('aux',dsub(15,33.3),56.2,-7.8,{zoom:5});
 const s={w:600};t('J1',2.2,-68.2,19,s);t('J2',2.2,-41,19,s);t('LINE INPUT',2.3,-72,-15.2,s);t('LINE LOOP',2.3,-41.5,-15.2,s);t('J3',2.2,20.6,5.6,s);t('PGM',2.3,20.5,-15.7,s);t('J4',2.2,57.2,3,s);t('AUX',2.3,57.2,-18.2,s);t('TELEX',2.9,-7.6,12.8,{w:900});X.path([[-16,14.9],[.5,14.9]],.25);X.path([[-16,10.8],[.5,10.8]],.25);t('TELEX COMMUNICATIONS, INC.',1.35,-6.8,8.7,s);t('MADE IN U.S.A.',1.35,-6.8,6.9,s)}
/* ---- speaker front: perforated sheet drawn from the measured hole pattern (2.4 mm apart); dark areas = openings of the two speakers ---- */
const grille=(rot,cut)=>{X.front([]);const W=184.2,H=43,D=18.6,N=22,q=new T.Group;
 const tex=(w,h,front)=>{const c=document.createElement('canvas');c.width=Math.round(w*N);c.height=Math.round(h*N);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);const p=2.4,s=2.078;
  for(let i=0;i<120;i++)for(let j=0;j<100;j++){const u=rot?1+j*p+(i%2)*p/2:1+i*s,v=rot?1+i*s:1+j*p+(i%2)*p/2;if(u>w||v>h)continue;const x=u-w/2,y=h/2-v;if(front&&cut(x,y))continue;const op=front&&y<14.2&&y>-13&&((x>-68&&x<-1.5)||(x>7&&x<75));
   g.beginPath();g.arc(u*N,v*N+1.5,.98*N,0,7);g.fillStyle='#dcdbd6';g.fill();g.beginPath();g.arc(u*N,v*N,.8*N,0,7);g.fillStyle=op?'#08090a':'#34383a';g.fill()}
  const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
 const mt=(w,h,f)=>new T.MeshStandardMaterial({map:tex(w,h,f),color:P.C('#8f8e8a'),roughness:.8,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 put(q,k.mesh(new T.PlaneGeometry(W*S,(H-1)*S),mt(W,H-1,1)),0,0,.06);const tp=k.mesh(new T.PlaneGeometry(W*S,D*S),mt(W,D,0));tp.rotation.x=-Math.PI/2;put(q,tp,0,21.46,-D/2-.4);const bt=tp.clone();bt.rotation.x=Math.PI/2;put(q,bt,0,-21.46,-D/2-.4);
 put(F,k.part('spkr',q,{zoom:9}),0,0,0);X.on(F)};
const PL=m('#7f807a',.7);
/* ================= MCS-325 ================= */
if(id=='c'){
 grille(0,(x,y)=>x>8.2&&x<75.8&&y>-17.1&&y<-8.9);put(F,bb(66,6.6,.4,PL),42,-13,.1);X.on(F,.42);tx('RTS SYSTEMS',2.6,29.8,-13,{w:900});tx('MCS325 Speaker',2.6,55.2,-13,{it:1,w:600});
 X.rear([],RS);X.on(B);for(const [x,y] of [[-99,-3],[98.2,3]])put(B,cy(1.8,.06,HOLE),x,y,0);X.put('spkin',jackN(),-1,6.6,{zoom:5});const s={w:600,it:1,align:'left'};
 tx('RTS SYSTEMS',1.9,-86,11.8,{w:900,align:'left'});tx('Model MCS325 Modular Loudspeaker',1.9,-71,11.8,s);[['SPEAKER INPUT',12.4],['Tip – High',7.8],['Ring – Low',4.9],['8 ohms',.5],['5 watts max handling power',-4]].forEach(([t,y])=>tx(t,1.8,11,y,s));[['RTS Systems',-12.6],['Burbank, CA',-15.4],['Made in U.S.A.',-18.2]].forEach(([t,y])=>tx(t,1.8,-86,y,s))}
/* ================= LMS-325 ================= */
if(id=='d'){
 const ar=(x,y,e)=>(x>10.2-e&&x<73.8+e&&y>-16.4-e&&y<-10.3+e)||(x>60.2-e&&x<73.8+e&&y>-16.4-e&&y<-.4)||Math.hypot(x-67,y+.4)<6.8+e;
 grille(1,(x,y)=>ar(x,y,.9));const o=[[10.2,-16.4],[73.8,-16.4]];for(let i=0;i<=24;i++){const a=i/24*Math.PI;o.push([67+Math.cos(a)*6.8,-.4+Math.sin(a)*6.8])}o.push([60.2,-10.3],[10.2,-10.3]);put(F,X.holed(o,[X.circ(67.2,-.8,5.2).reverse()],.5,PL,.1),0,0,.1);
 X.on(F,.62);tx('RTS',2.7,17.8,-13.3,{it:1,w:900});tx('LMS-325',2.7,36.5,-13.3,{it:1,w:600});tx('Volume',2.6,67,-9.6,{it:1,w:600});X.on(F);
 {const g=new T.Group;put(g,cy(5.2,.1,HOLE),0,0,.12);put(g,cy(4.7,6,KNOB,{seg:48,top:4.4}),0,0,.2);put(g,cy(4.4,.7,KNOB,{seg:48,top:3.7}),0,0,6.2);put(g,cy(.8,.2,m('#6d7689',.5)),-2.3,.9,6.85);X.put('vol',g,67.2,-.8,{turn:1,zoom:3})}
 X.rear([],[[-100.9,14,2.6],[-100.9,-13.8,2.6],[100.9,14,2.6],[100.9,-13.8,2.6]]);X.on(B);const s={w:600};
 {const g=new T.Group;put(g,bb(7.4,9,.6,m('#1a1b1c',.6)),0,0,0);put(g,rg(3,2.4,1,m('#1a1b1c',.6)),0,.4,.6);put(g,cy(2.4,.06,HOLE),0,.4,.62);put(g,cy(1,1,P.CHR),0,.4,.6);X.put('dc',g,-64.6,-8.6,{zoom:4})}
 tx('+  −',2.2,-64.6,-2.3,s);put(B,rg(.9,.6,.05,HOLE),-64.6,-2.3,.05);put(B,cy(.35,.06,HOLE),-64.6,-2.3,.05);tx('12-15 VDC',2,-64.6,-16.6,s);
 {const g=new T.Group;put(g,cy(1.7,.1,HOLE),0,0,0);put(g,cy(1.4,.1,m('#77797b',.5)),0,0,.05);put(g,bb(2.3,.45,.05,HOLE),0,0,.16);X.put('bal',g,-11.3,-7,{zoom:3})}tx('BAL',2,-11,-11.5,s);
 for(const [y,n] of [[6.2,1],[-5.4,2]]){const g=new T.Group;put(g,cy(5,.6,P.NI),0,0,0);put(g,rg(4.1,3.4,8,P.CHR),0,0,.6);put(g,cy(3.4,6,m('#22252a',.6)),0,0,.6);put(g,cy(1.6,.06,HOLE),0,0,6.7);X.put('rca',g,.4,y,{zoom:4});tx('INPUT '+n,2,7.2,y,{...s,align:'left'})}
 tx('LINE LEVEL',2,9.8,-16.6,s);xl('line','f3',50,1,1);tx('LINE',2,51,-16.6,s);tx('TELEX',3,79.4,9.4,{w:900});X.path([[70.5,11.6],[88.5,11.6]],.25);X.path([[70.5,7.3],[88.5,7.3]],.25);tx('TELEX COMMUNICATIONS, INC.',1.5,79.4,4.4,s);tx('MADE IN USA',1.5,79.4,2.4,s)}
X.done()}
