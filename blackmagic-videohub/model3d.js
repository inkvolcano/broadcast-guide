/* 3D models of the Videohub family. Scale: rack models 11 units = 482.6 mm (0.0228 units per mm), Mini models 8 units = 210 mm (0.0381 units per mm).
   Every position is in pixels of Blackmagic's own front, rear and side drawings (technical specifications page), checked against the manual. */
window.VH_BUILD=(id,M)=>k=>M.kind=='rack'?VH_RACK(id,M,k):VH_MINI(id,M,k);
const VH_KEYCOL={a:'#d9790a',w:'#c4c9cc',b:'#1d74cc',r:'#ff3a30'};
/* M.rear2, M.name2 and M.vent2: another rear, name and side vents for the Ethernet Switch 360P, which has the same front */
window.VH_RACK=(id,M,k)=>{
 const s=11/1324,b=BM(k,s),W=1324,H={1:121,2:243,4:487,6:730}[M.ru],T=THREE,ear=70,DP={1:540,2:535,4:548,6:548}[M.ru],zF=DP/2*s,zR=-DP/2*s;
 const keys={},reg=(t,g)=>keys[t]=g;
 const root=k.group(null,0,0,0),off=M.ru<3?0:M.ru==4?122:243.5;
 /* chassis, inset a little behind the front panel */
 k.put(root,k.box((W-2*ear-4)*s,(H-3)*s,(DP-14)*s,b.body('#191c1e')),0,0,-7*s);
 const F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,-zR),P=b.map(0,0,W,H);
 /* front plate with ears: one rounded sheet, oval rack holes */
 const holes={1:[16,105],2:[17,226],4:[17,139,348,470],6:[17,260,470,713]}[M.ru];
 {const sh=new T.Shape,a=W/2*s,h=H/2*s,r=17*s;sh.moveTo(-a+r,-h);sh.lineTo(a-r,-h);sh.absarc(a-r,-h+r,r,-Math.PI/2,0);sh.lineTo(a,h-r);sh.absarc(a-r,h-r,r,0,Math.PI/2);sh.lineTo(-a+r,h);sh.absarc(-a+r,h-r,r,Math.PI/2,Math.PI);sh.lineTo(-a,-h+r);sh.absarc(-a+r,-h+r,r,Math.PI,Math.PI*1.5);
  for(const x of [24.5,1299.5])for(const y of holes){const [cx,cy]=P(x,y),p=new T.Path,w=4.2*s,q=9.5*s;p.moveTo(cx-w,cy-q);p.lineTo(cx+w,cy-q);p.absarc(cx+w,cy,q,-Math.PI/2,Math.PI/2);p.lineTo(cx-w,cy+q);p.absarc(cx-w,cy,q,Math.PI/2,Math.PI*1.5);sh.holes.push(p)}
  k.put(F,k.ext(sh,9*s,b.body('#1a1d1f'),1.4*s),0,0,-13*s)}
 const poly=(pts,z,d,c,hole)=>{const sh=k.shape(pts.map(p=>P(...p)));if(hole){const p=new T.Path;hole.map(q=>P(...q)).forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();sh.holes.push(p)}k.put(F,k.ext(sh,d*s,b.body(c),1.2*s),0,0,z*s)};
 const x1=70,x2=1254;
 if(M.ru<3)poly([[x1,.5],[x2,.5],[x2,H-.5],[x1,H-.5]],-5,5,'#1c1f22');
 else{
  /* raised centre panel, and finger recesses with their wavy edge above and below it */
  const wave=y0=>{const l=[[1216,y0],[1201,y0-35]];for(let i=3;i>=0;i--){const c=240+244*i;l.push([c+122-12+12,y0-35],[c+110,y0-14],[c,y0-14],[c-12,y0-35])}l.push([123,y0-35],[107,y0]);return l};
  const top=[[x1,.5],[x2,.5],[x2,off],[1216,off],...wave(off).slice(1,-1),[107,off],[x1,off]],slot=M.ru==6?[[104,62],[1223,62],[1206,97],[121,97]]:null;
  poly(top,-5,5,'#1a1d1f',slot);poly(top.map(([x,y])=>[x,H-y]),-5,5,'#1a1d1f',slot&&slot.map(([x,y])=>[x,H-y]));
  k.put(F,k.box((x2-x1-4)*s,(H-8)*s,1*s,b.body('#0b0c0d')),0,0,-2.6*s);
  poly([[x1,off+1],[x2,off+1],[x2,H-off-1],[x1,H-off-1]],-5,8,'#1c1f22');
 }
 const f=k.group(F,0,0,M.ru<3?0:3*s),Y=y=>y+off,TX=(t,x,y,h,o)=>b.text(f,t,P(x,y),h,{align:'left',...o});
 if(!M.rear2)b.text(F,'12G-SDI',P(35,H/2),8.5,{c:'#f29a1f',z:-3.4});
 const K=(t,x,y,i,o)=>{const g=b.key(42,t,o);b.put(f,g,P(x,Y(y)),0);k.part(i,g,{zoom:4.4,press:1});reg(t,g)};
 const r1=['MON','DECK','EDIT','ATEM','M/VIEW','STREAM','CAM','ST/C','PC','MAC'],r2=[...'1234567890'];
 const small=(t,i,x,y)=>{const g=b.small(25,t);b.put(f,g,P(x,Y(y)),0);k.part(i,g,{zoom:3.8,press:1});if(M.rear2)reg(t,g)};
 const name=(y1,y2)=>{if(M.name2){TX('Blackmagic',99,Y(y1),14,{w:500,c:'#f29a1f'});M.name2.forEach(([t,x,x2,w,c])=>{const q=k.text(t,{h:17*s,w,color:c,align:'left'});q.scale.x=(x2-x)*s/q.geometry.parameters.width;b.put(f,q,P(x,Y(y2)),.6)});return}TX('Blackmagic',101,Y(y1),13,{w:500,c:'#c9cdce'});const n=M.t.replace(' 12G',''),q=k.text(n,{h:16.5*s,w:700,align:'left'});b.put(f,q,P(101,Y(y2)),.6);TX('12G',101+(q.geometry.parameters.width/s)+4,Y(y2),16.5,{w:700,c:'#f29a1f'})};
 const lcd=(x,y,w,h)=>{const g=b.display(w,h,(c,a,z,st)=>VH_LCD(c,a,z,st));b.put(f,g,P(x,Y(y)),0);k.part('lcd',g,{zoom:M.ru>1?5.4:4.4})};
 const knob=(x,y,r,q)=>{const g=b.knob(r,q);b.put(f,g,P(x,Y(y)),0);k.part('knob',g,{zoom:4.6,turn:1})};
 if(M.ru==1){
  r1.forEach((t,i)=>K(t,373.5+42.6*i,39.5,'shortcut'));r2.forEach((t,i)=>K(t,373.5+42.6*i,82,'num'));
  K('IN',828,39.5,'in');K('CLEAR',870.5,39.5,'clear');K('OUT',828,82,'out');K('TAKE',870.5,82,'take');
  name(38,59.5);lcd(987.5,60.5,129,99);knob(1131,60.5,45,52);small('MENU','menu',1215,26);small('SET','set',1215,60.5);small('LOCK','lock',1215,95.5);
 }else{
  for(let r=0;r<2;r++)for(let c=0;c<5;c++){const x=413.5+42.6*c;K(r1[r*5+c],x,57+42.8*r,'shortcut');K(r2[r*5+c],x,142.6+42.8*r,'num')}
  [['IN','in'],['OUT','out'],['CLEAR','clear'],['TAKE','take']].forEach(([t,i],n)=>K(t,655.5,57+42.8*n,i));
  name(98,118.5);lcd(858.5,121.5,303,171);knob(1109,121,64,58);small('MENU','menu',1214.5,87);small('SET','set',1214.5,121.5);small('LOCK','lock',1214.5,156);
 }
 k.screens.push(st=>{const l=st?.lit||{};for(const t in keys)keys[t].userData.lit(VH_KEYCOL[l[t]]||null)});
 /* rear */
 const r=k.group(R,0,0,1*s),Q=(x,y)=>P(x,y);k.put(R,k.box(1182*s,(H-5)*s,2*s,b.body('#1a1d1f')),0,0,0);b.line(r,P,[[73,3],[1251,3],[1251,H-3],[73,H-3],[73,3]],'#07090a',1.6);
 const con=(i,o,p,z=4.4,d=0)=>{b.put(r,o,Q(...p),d);k.part(i,o,{zoom:z})},num=(t,x,y)=>b.text(r,t,Q(x,y),5.4),lab=(t,x,y)=>b.text(r,t,Q(x,y),5.6);
 const block=(i,xs,ys,z,big)=>{const l=[];xs.forEach((x,c)=>ys.forEach((y,j)=>{l.push(Q(x,y));num(c*ys.length+j+1,x-21.5,y-18.5)}));const g=b.bncs(l);r.add(g);k.part(i,g,{zoom:z})};
 const one=(i,x,y)=>{const g=b.bncs([[0,0]]);b.put(r,g,Q(x,y));k.part(i,g,{zoom:3.8})},cols=(x,n,p)=>[...Array(n)].map((_,i)=>x+p*i);
 if(M.rear2)M.rear2({k,b,r,P,s});
 else if(M.ru==1){const d=id=='10x10'?8:0;con('power',b.iec(65,83),[118.5,59.5]);one('refin',181.5+d,36);one('refout',229.5+d,36);con('eth',b.rj45(45,39),[181+d,81],3.8);con('usbr',b.usb(),[230+d,96.5],3.4);lab('REF IN',181.5+d,10.5);lab('REF OUT',229.5+d,10.5);lab('ETHERNET',181+d,111);lab('USB',230+d,111);
  const n=M.in/2,p=n==5?48.6:48.25,a=n==5?285:277,o=n==5?539:778.5;block('sdiin',cols(a,n,p),[36.5,84.8],n==5?6:8);block('sdiout',cols(o,n,p),[36.5,84.8],n==5?6:8);
  const B=n==5?[262,502,517,756]:[253,735,755,1237];b.bracket(r,P,B[0],B[1],111,'SD/3G/12G SDI IN',{h:5.6});b.bracket(r,P,B[2],B[3],111,'SD/3G/12G SDI OUT',{h:5.6});
 }else if(M.ru==2){con('power',b.iec(65,83),[118.5,64.5]);con('power',b.iec(65,83),[118.5,176.5]);one('refin',181,47);one('refout',181,96);lab('REF IN',181,71.5);lab('REF OUT',181,120.5);con('eth',b.rj45(45,39),[181,190],3.8);con('usbr',b.usb(),[229.5,205.5],3.4);lab('ETHERNET',181,227);lab('USB',229.5,227);
  const y=[47,96,145,194];block('sdiin',cols(277,10,48.25),y,8);block('sdiout',cols(778.5,10,48.25),y,8);b.bracket(r,P,253,735,226.5,'SD/3G/12G SDI IN',{h:5.6});b.bracket(r,P,754,1236,226.5,'SD/3G/12G SDI OUT',{h:5.6});
 }else{const o=H-487,rows=M.ru*2,y0=M.ru==4?48.5:47,pt=M.ru==4?55.9:57.65,y=[...Array(rows)].map((_,i)=>y0+pt*i);
  con('power',b.iec(65,84),[111,300+(M.ru==6?244:0)]);con('power',b.iec(65,84),[111,411+(M.ru==6?245:0)]);const ry=M.ru==4?[271,297,327,353]:[515,541,571,596],L=o+471;one('refin',177.5,ry[0]);one('refout',177.5,ry[2]);lab('REF IN',177.5,ry[1]);lab('REF OUT',177.5,ry[3]);
  con('eth',b.rj45(45,39),[178,L-37],3.8);con('usbr',b.usb(),[227,L-21],3.4);lab('ETHERNET',178,L+1);lab('USB',227,L+1);
  block('sdiin',cols(277,10,48.25),y,M.ru==4?9:12);block('sdiout',cols(779.5,10,48.25),y,M.ru==4?9:12);
  for(const [a,c,t] of [[248,739,'SD/3G/12G SDI IN'],[750,1242,'SD/3G/12G SDI OUT']]){b.bracket(r,P,a,c,17,t,{h:5.6,up:false});b.bracket(r,P,a,c,L+1,t,{h:5.6})}
  /* signal lights: a small triangle at the lower right of each input */
  const tri=new T.ShapeGeometry(k.shape([[-4.5,-4.5],[4.5,-4.5],[4.5,4.5]].map(p=>p.map(v=>v*s)))),led=[];cols(277,10,48.25).forEach(x=>y.forEach(v=>led.push([tri,...Q(x+20,v+20),.6*s])));const m=b.merge(led,new T.MeshBasicMaterial({color:new T.Color('#1fbf45').convertSRGBToLinear(),toneMapped:false}));r.add(m);k.part('led',m,{zoom:5});
 }
 /* sides: bracket of the ears, screws and vent field. x is counted from the front edge */
 for(const side of ['front','rear']){const g=k.group(k.face(root,side,0,0,0),0,0,(W/2-ear-2)*s),dir=side=='rear'?-1:1,X=(x,y)=>[dir*(x-DP/2)*s*-1*-1,(H/2-y)*s];
  const at=(o,x,y,z=.6)=>b.put(g,o,[(x-DP/2)*s*(side=='rear'?-1:1)*(1),(H/2-y)*s],z);
  /* 'front' looks at -x: the device front is on the right there; 'rear' looks at +x: it is on the left */
  const A=(o,x,y,z)=>at(o,DP-x,y,z),pl=k.rbox({1:88,2:122,4:102,6:102}[M.ru]*s,(H-2)*s,2.5*s,8*s,b.body('#1d2022'),.6*s);A(pl,{1:44,2:61,4:51,6:51}[M.ru],H/2,0);
  const VV={1:[[113,12,348,94]],2:[[143,34,286,162]],4:[[108,64,151,164],[292,64,150,164],[108,258,151,164],[292,258,150,164]],6:[[108,71,148,164],[290,71,150,164],[108,282,148,164],[290,282,150,164],[108,493,148,164],[290,493,150,164]]};const V=M.vent2||VV[M.ru];
  V.forEach(([x,y,w,h])=>A(b.vent(w,h,10.1),x+w/2,y+h/2,.7));
  if(M.ru>2)(M.ru==4?[146,340]:[153,364,575]).forEach(y=>{const v=b.vent(33,164,10.1);A(v,275,y,.7)});
  const sc={1:[[70,22],[70,95]],2:[[102,24],[81,117],[102,211]],4:[[37,22],[78,129],[78,242],[78,354],[37,462]],6:[[37,22],[78,246],[78,364],[78,482],[37,707]]}[M.ru];sc.forEach(p=>A(b.screw(11),...p,2.6));
  ({1:[[512,28],[512,88]],2:[[479,30],[512,117],[479,203]],4:[[479,22],[520,129],[479,242],[520,354],[479,462]],6:[[477,22],[518,246],[477,364],[518,482],[477,707]]}[M.rear2?0:M.ru]||[[515,29],[515,90]]).forEach(p=>A(b.hole(5.5),...p,.7));
  (M.rear2?[[515,60]]:{1:[[490,101]],2:[[506,215]],4:[[479,354],[528,462]],6:[[518,22],[477,246],[518,364],[477,482],[518,707]]}[M.ru]).forEach(p=>A(b.screw(8,1),...p,.5));
 }
 return b};
window.VH_MINI=(id,M,k)=>{
 const mm={'mini-4x2':140/427,'mini-6x2':210/984,'mini-8x4':279.4/984}[id],s=8/210*mm,b=BM(k,s),T=THREE,W=id=='mini-4x2'?427:984,H=44/mm,p=v=>v/mm; /* p: mm to drawing px */
 const P=b.map(0,0,W,H),D=p(149.9),root=k.group(null,0,0,0),zF=D/2*s,keys={};
 const c={'mini-4x2':[22,18,139,99],'mini-6x2':[33,29,296,150],'mini-8x4':[25,21,222,111]}[id],cz=p(21); /* opening behind the cover, and its depth */
 k.put(root,k.box((W-3)*s,(H-p(1.2))*s,(D-cz-p(1))*s,b.body('#191c1e')),0,0,-(cz+p(1))/2*s);
 {const hh=H-p(1.2),d=cz-p(6),z=(D/2-p(7)-d/2)*s,B=(x,y,w,h)=>k.put(root,k.box(w*s,h*s,d*s,b.body('#191c1e')),(x+w/2-W/2)*s,(H/2-y-h/2)*s,z);B(1.5,p(.6),c[0]-1.5,hh);B(c[0]+c[2],p(.6),W-1.5-c[0]-c[2],hh);B(c[0],p(.6),c[2],c[1]-p(.6));B(c[0],c[1]+c[3],c[2],H-p(.6)-c[1]-c[3])}
 const F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,zF);
 /* bezel with a gently domed front: side profile from the drawing */
 {const h=H/2,strip=(x0,x1,ya,yb)=>{const n=9,pt=[[-p(8),h-yb],[-p(8),h-ya]];for(let i=0;i<=n;i++){const y=h-ya-(yb-ya)*i/n,q=Math.abs(y/h);pt.push([-p(1.9)*q*q,y])}
  const g=new T.ExtrudeGeometry(k.shape(pt.map(q=>q.map(v=>v*s))),{depth:(x1-x0)*s,bevelEnabled:false});g.rotateY(-Math.PI/2);g.translate((x1-W/2)*s,0,0);F.add(k.mesh(g,b.body('#1b1e20')))};
  strip(0,c[0],0,H);strip(c[0]+c[2],W,0,H);strip(c[0],c[0]+c[2],0,c[1]);strip(c[0],c[0]+c[2],c[1]+c[3],H)}
 const cc=P(c[0]+c[2]/2,c[1]+c[3]/2),FL=k.group(F,0,0,-(cz-p(.4))*s);k.put(FL,k.box(c[2]*s,c[3]*s,p(.4)*s,b.body('#141617')),...cc,0);
 const m8=id=='mini-8x4',cx=m8?[83.1,145.8,206.1]:[c[0]+p(16),c[0]+p(33.7),c[0]+p(50.8)],y1=m8?76.6:p(20.2),y2=m8?92:p(24.3),yl=m8?120.6:p(32.4); /* 8x4: from the connections picture on the maker's specifications page */
 const fr=(i,o,x,y,z,t)=>{b.put(FL,o,P(x,y),p(.2));k.part(i,o,{zoom:z});b.text(FL,t,P(x,yl),p(1.75),{z:p(.3)})},q=p(14.3)/43;
 if(id=='mini-4x2'){fr('fin',b.bncs([[0,0]],q),71,66,3.6,'SDI IN');fr('usb',b.usb(p(9),p(3.4)),122,79,3.2,'USB')}else{fr('fin',b.bncs([[0,0]],q),cx[0],y1,3.6,'SDI IN');fr('fout',b.bncs([[0,0]],q),cx[1],y1,3.6,'SDI OUT');fr('usb',b.usb(p(9),p(3.4)),cx[2],y2,3.2,'USB')}
 const cv=new T.Group;cv.add(k.rbox((c[2]-p(.8))*s,(c[3]-p(.8))*s,p(3)*s,p(1.3)*s,b.body('#191b1d',{roughness:.9}),p(.4)*s));F.add(cv);k.part('cover',cv,{zoom:6});
 const cover=v=>{const o=P(c[0]+c[2]/2,c[1]+c[3]/2),fl=-(H/2+p(2.2))*s,h=c[3]/2*s,arc=Math.sin(v*Math.PI)*.5;cv.position.set(o[0],o[1]+(fl-o[1])*v+arc,-p(2.6)*s+v*(h+p(30)*s));cv.rotation.x=-Math.PI/2*v};cover(0);window.VH_COVER=cover;
 /* keys */
 const G={'mini-4x2':{x:264,y:43,p:47.7,z:47,o:378,b:[232,345,125.5],ot:378},'mini-6x2':{x:662,y:67,p:72.3,z:72,o:908,b:[610,856,190],ot:907},'mini-8x4':{x:633,y:50,p:54.5,z:54,o:873.5,b:[594,833,141.5],ob:[844,956],ot:899}}[id];
 const K=(t,x,y,i,n)=>{const g=b.key(G.z*.985,t,{d:p(4.6),h:G.z*.15});b.put(F,g,P(x,y),0);k.part(i,g,{zoom:4.6,press:1});keys[n]=g},nc=M.in/2,no=M.out/2;
 const well=(x,n)=>b.put(F,k.rbox((G.p*n+p(1.6))*s,(G.p*2+p(1.6))*s,p(.5)*s,p(.6)*s,b.black(),.3*s),P(x+G.p*(n-1)/2,G.y+G.p/2),-p(.2));well(G.x,nc);well(G.o,no);
 for(let i=0;i<M.in;i++)K(i+1,G.x+G.p*(i%nc),G.y+G.p*(i/nc|0),'in','I'+(i+1));for(let i=0;i<M.out;i++)K(i+1,G.o+G.p*(i%no),G.y+G.p*(i/no|0),'out','O'+(i+1));
 const th=p(1.75),zz=-p(.9)/p(1);
 {const f=k.group(F,0,0,.012),bh={h:th,end:p(3.2),tw:p(9)};b.bracket(f,P,G.b[0],G.b[1],G.b[2],'IN',bh);if(G.ob)b.bracket(f,P,G.ob[0],G.ob[1],G.b[2],'OUT',{...bh,tw:p(11)});else b.text(f,'OUT',P(G.ot,G.b[2]),th)}
 if(id!='mini-4x2'){const x=id=='mini-6x2'?343:265,y=id=='mini-6x2'?[80,104]:[50,77],h=p(id=='mini-6x2'?3.5:4.6);b.text(F,'Blackmagic',P(x,y[0]),h*.8,{align:'left',w:500,c:'#aeb4b6'});const t=k.text(M.t.replace(' 12G',''),{h:h*s,w:700,align:'left'});b.put(F,t,P(x,y[1]),.8);b.text(F,'12G',P(x+t.geometry.parameters.width/s+p(1),y[1]),h,{align:'left',w:700,c:'#f29a1f'})}
 k.screens.push(st=>{const l=st?.lit||{};for(const t in keys)keys[t].userData.lit(VH_KEYCOL[l[t]])});
 /* rear */
 k.put(R,k.box((W-p(1.5))*s,(H-p(3))*s,p(1)*s,b.body('#1a1d1f')),0,p(.6)*s,0);const r=k.group(R,0,0,p(.55)*s);
 const N={'mini-4x2':{iec:[47,60.5,74,93],dc:[118,34,59],rj:[118,87,50,42,121],x:173,p:54.7,y:[36,91],nx:-21,ny:63,o:[390],on:[[369,15],[369,62]],br:[149,361,10,121],so:390},
  'mini-6x2':{iec:[73,95.5,112,143],dc:[184,50,90],rj:[183,135,80,66,185],ref:[286,57,141,247,24,107,185],x:395,p:83.4,y:[57,141],nx:-31,ny:97,o:[922],on:[[891,24],[891,97]],br:[358,849,16,185],so:922},
  'mini-8x4':{iec:[55,71,84,110],dc:[138,40,67],rj:[138,99.5,56,49,138],ref:[273,42,105,244,17,79,138],x:355,p:62.7,y:[42,105],nx:-23,ny:72,o:[875,938],on:[[852,17],[914,17],[852,79],[914,79]],br:[327,821,12,138],so:906,sb:[847,966]}}[id];
 const con=(i,o,x,y,z)=>{b.put(r,o,P(x,y));k.part(i,o,{zoom:z})},tx=(t,x,y)=>b.text(r,t,P(x,y),th),bl=(i,l,z)=>{const g=b.bncs(l.map(a=>P(...a)),q);r.add(g);k.part(i,g,{zoom:z})};
 con('power',b.iec(N.iec[2],N.iec[3]),N.iec[0],N.iec[1],4.6);con('dc',b.dc(p(5.2)),N.dc[0],N.dc[1],3.4);tx('+12V DC',N.dc[0],N.dc[2]);con('eth',b.rj45(N.rj[2],N.rj[3]),N.rj[0],N.rj[1],3.6);tx('ETHERNET',N.rj[0],N.rj[4]);
 if(N.ref){const f=N.ref;bl('refout',[[f[0],f[1]]],3.8);bl('refin',[[f[0],f[2]]],3.8);tx('OUT',f[3],f[4]);tx('IN',f[3],f[5]);tx('REF',f[0],f[6])}
 const xs=[...Array(M.in)].map((_,i)=>N.x+N.p*i);bl('loop',xs.map(x=>[x,N.y[0]]),6);bl('sdiin',xs.map(x=>[x,N.y[1]]),6);xs.forEach((x,i)=>tx(i+1,x+N.nx,N.ny));
 bl('sdiout',N.o.length>1?[[N.o[0],N.y[0]],[N.o[1],N.y[0]],[N.o[0],N.y[1]],[N.o[1],N.y[1]]]:N.y.map(y=>[N.o[0],y]),4.6);N.on.forEach((a,i)=>tx(i+1,...a));
 b.bracket(r,P,N.br[0],N.br[1],N.br[2],'LOOP OUT',{h:th,up:false,end:p(3),tw:p(13.5)});b.bracket(r,P,N.br[0],N.br[1],N.br[3],'SD/3G/12G SDI IN',{h:th,end:p(3),tw:p(22)});N.sb?b.bracket(r,P,N.sb[0],N.sb[1],N.br[3],'SDI OUT',{h:th,end:p(3),tw:p(11.5)}):tx('SDI OUT',N.so,N.br[3]);
 /* sides: vent, screws. mm from the front edge, from the side drawing */
 for(const side of ['front','rear']){const g=k.group(k.face(root,side,0,0,0),0,0,(W/2-1.5)*s),A=(o,x,y,z=.6)=>b.put(g,o,[(D/2-p(x))*s*(side=='front'?1:-1),(H/2-p(y))*s],z);A(b.vent(p(80.5),p(31.8),p(3.72)),76.4,21.7,.5);{const t=k.shape([[0,10.8],[2.9,13.2],[2.9,31],[0,33.4]].map(([x,y])=>[(D/2-p(7.9)-p(x))*s*(side=='front'?1:-1),(H/2-p(y))*s]));g.add(k.ext(t,p(.5)*s,b.body('#1b1e20'),0))};A(b.screw(p(3.1),1),27.8,21.6);A(b.screw(p(3.1),1),124.4,21.6);if(id=='mini-4x2'){A(b.screw(p(3.1),1),10,13);A(b.screw(p(3.1),1),10,30)}}
 /* feet */
 for(const x of [-1,1])for(const z of [34,124.4]){const m=k.mesh(new T.CylinderGeometry(p(10)*s,p(7.6)*s,p(2.4)*s,32),b.body('#070808',{roughness:.95}));m.position.set(x*(W/2-p(21))*s,-(H/2+p(1))*s,(D/2-p(z))*s);root.add(m)}
 return b};
