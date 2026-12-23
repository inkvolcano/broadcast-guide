/* 3D models: Smart Videohub CleanSwitch 12x12, Videohub Master Control Pro, Videohub Smart Control Pro.
   Scale: 11 units = 482.6 mm (0.0228 units per mm). Positions are pixels of Blackmagic's front, rear and side drawings (1324 px = 482.6 mm). */
const CP_COL={w:'#dfe6ea',s:'#8f999e',g:'#a86a00',G:'#f0a010',r:'#ff3a30',b:'#1d74cc'};
window.CP_LABELS=[[...Array(15)].map((_,i)=>'CAM '+(i+1)).concat([...Array(6)].map((_,i)=>'EDIT '+(i+1)),'MON 1','MON 2','MON 3'),[...Array(15)].map((_,i)=>'VTR '+(i+1)).concat([...Array(6)].map((_,i)=>'EDIT '+(i+7)),'EDIT 1','TECH MON','TAKE')];
window.CP_BUILD=id=>k=>{
 const s=11/1324,b=BM(k,s),W=1324,H=121,P=b.map(0,0,W,H),root=k.group(null,0,0,0),keys={},cs=id=='clean',DP=cs?362:258,zF=DP/2*s;
 const F=k.group(k.face(root,'left',0,0,0),0,0,zF+17*s),R=k.group(k.face(root,'right',0,0,0),0,0,zF),holes=[17,105];
 const at=(f,o,x,y,i,z,p={})=>{b.put(f,o,P(x,y),z||0);if(i)k.part(i,o,{zoom:4.4,...p})};
 k.screens.push(st=>{const l=st?.lit||{};for(const t in keys)keys[t].userData.lit(CP_COL[l[t]])});
 if(cs){
  const c1='#3b4447',c2='#363a3b';k.put(root,k.box(1168*s,(H-3)*s,DP*s,b.body(c2)),0,0,0);b.rack(F,P,W,H,holes,'#343c3f',{d:9,z:-17});b.dome(F,P,70,1256,H-.5,7,16,c1);const f=k.group(F,0,0,0);f.position.z=0;
  b.text(f,'Smart Videohub CleanSwitch',P(103,60.5),14.5,{align:'left',w:700,z:.8});b.text(f,'12x12',P(376,60.5),14.5,{align:'left',w:400,c:'#e3e9ea',z:.8});
  const K=(t,x,y,i)=>{const g=b.tile(35.6,25.6,t);keys[t]=g;at(f,g,x,y,i,-1,{press:1})};
  for(let n=0;n<12;n++)K(''+(n+1),615.5+42.2*(n/3|0),[27.5,60.8,94][n%3],'num');
  [['SRC','src'],['DEST','dest'],['CLEAR','clear']].forEach(([t,i],n)=>K(t,792.3,[27.5,60.8,94][n],i));[['MENU','menu'],['VIDEO','video'],['TAKE','take']].forEach(([t,i],n)=>K(t,834.8,[27.5,60.8,94][n],i));
  at(f,b.display(128.6,97,(c,a,z,st)=>VH_LCD(c,a,z,st)),942.5,61,'lcd',-1);at(f,b.knob(28,30),1058,60.8,'knob',-2,{turn:1});
  const r=k.group(R,0,0,1*s);k.put(R,k.box(1168*s,(H-4)*s,2*s,b.body('#4a4d4d')),0,0,0);b.line(r,P,[[80,4],[1246,4],[1246,H-3],[80,H-3],[80,4]],'#1b1d1d',2);
  at(r,b.iecf(85,94),133,60.6,'power',0);at(r,b.hole(3.4),179.5,46.6,null,.5);const one=(i,l,z)=>{const g=b.bncs(l.map(a=>P(...a)));r.add(g);k.part(i,g,{zoom:z})};one('refin',[[203,31.7]],3.6);
  at(r,b.rj45(32,34),243.8,34.4,'rs422',0,{zoom:3.6});at(r,b.rj45(49,34),203.5,83.7,'eth',0,{zoom:3.6});at(r,b.usb(21,12),246,94.6,'usb',0,{zoom:3.4});
  const xs=[...Array(12)].map((_,i)=>281.8+49.06*i),t=(a,x,y,h=5.4)=>b.text(r,a,P(x,y),h);one('sdiout',xs.map(x=>[x,31.7]),8);one('sdiin',xs.map(x=>[x,81]),8);
  t('REF IN',203.5,57.5);t('RS-422',243.8,57.5);t('CNTRL',243.8,63.6);t('ETHERNET',203.5,107.7);t('USB',246,107.7);xs.forEach((x,i)=>{t(i+1+' ▸',x-16,13.4,5);t(i+1+' ▸',x-16,63,5)});t('SDI OUT',864,32.5,7.4);t('SDI IN',860,80.5,7.4);b.bracket(r,P,263.7,842,109.5,'SD/HD/3G/6G-SDI',{h:5.4});
  for(const side of ['front','rear']){const g=k.group(k.face(root,side,0,0,0),0,0,584*s),A=(o,x,y,z)=>b.put(g,o,[(DP/2-x)*s*(side=='front'?1:-1),(H/2-y)*s],z);for(let j=0;j<5;j++)for(let i=0;i<8-(j%2);i++)A(b.hole(2.7),93+(j%2)*3.3+i*6.6,24+j*6.9,.4);A(b.screw(8.5,1),20.5,100,.4);A(b.screw(8.5,1),317.5,100,.4)}
 }else{
  const m=id=='master';k.put(root,k.box(1212*s,(H-3)*s,DP*s,b.body('#1c1e21')),0,0,0);b.rack(F,P,W,H,holes,'#1b1c1f',{d:9,z:-17});b.dome(F,P,70,1256,H-.5,8,16,'#1f2124');const f=F;
  /* dark frame between the keys */
  const cols=m?18:24,x0=154.3,pt=44.05;k.put(f,k.rbox((cols*pt+3)*s,91*s,1.4*s,2*s,b.black(),.2*s),...P(x0+pt*(cols-1)/2,61),-1.2*s);
  const K=(t,c,r,i,n,o)=>{const g=b.key(43.4,t,o);keys[n]=g;at(f,g,x0+pt*c,r?83:39,i,0,{press:1})};
  if(m){const A=['CAM','VTR','MON','CCU','EDIT'];for(let c=0;c<16;c++)K(A[c]||'',c,0,'label','A'+c);[...'1234567890'].forEach((t,c)=>K(t,c,1,'num',t));for(let c=10;c<15;c++)K('',c,1,'label','B'+c);K('SRC',16,0,'src','SRC');K('CLEAR',17,0,'clear','CLEAR');K('LEVEL',15,1,'level','LEVEL');K('DEST',16,1,'dest','DEST');K('TAKE',17,1,'take','TAKE');
   at(f,b.display(127,96,(c,a,z,st)=>VH_LCD(c,a,z,st)),1064,60.8,'lcd',-1);at(f,b.dial(47,27),1201,59.7,'knob',-3,{turn:1})}
  else for(let r=0;r<2;r++)for(let c=0;c<24;c++){const t=CP_LABELS[r][c];K(t,c,r,t=='TAKE'?'take':c>20?'dest':'src',r+':'+c)}
  const r=k.group(R,0,0,1*s);k.put(R,k.box(1212*s,(H-3)*s,2*s,b.body('#1c1e21')),0,0,0);b.line(r,P,[[58,2.5],[1266,2.5]],'#050606',2);const t=(a,x)=>b.text(r,a,P(x,109.5),5.6);
  at(r,b.iecf(80,91),118,61,'power');at(r,b.usb(26,9),197,97.5,'usb',0,{zoom:3.4});t('USB-C',197);{const g=k.group(null,0,0,0);k.scene.remove(g);g.add(k.rbox(95*s,41*s,3*s,2*s,b.nickel(),.4*s));k.put(g,b.rj45(45,37),-23.4*s,0,3.4*s);k.put(g,b.rj45(45,37),23.4*s,0,3.4*s);at(r,g,280,83.7,'eth',0,{zoom:3.6})}t('PoE',257.5);at(r,b.db9(54),392,85,'rs422in',0,{zoom:3.6});t('RS-422 IN',392);at(r,b.db9(54),505.5,85,'rs422out',0,{zoom:3.6});t('RS-422 OUT',505.5);
  /* rear rack supports: flat bars along both sides with two slots, held by two screws */
  for(const side of ['front','rear']){const q=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,606*s),X=x=>(DP/2-x)*s*q,Y=y=>(H/2-y)*s,sh=new k.T.Shape,p=[[165,2],[312,2],[319,5],[323,12],[323,H-12],[319,H-5],[312,H-2],[165,H-2]].map(([x,y])=>[X(x),Y(y)]);p.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));
   for(const [a,c] of [[16,53],[67,104]]){const h=new k.T.Path;[[292,a],[309,a],[309,c],[292,c]].forEach(([x,y],i)=>i?h.lineTo(X(x),Y(y)):h.moveTo(X(x),Y(y)));h.closePath();sh.holes.push(h)}
   g.add(k.ext(sh,3*s,b.body('#17181b'),.5*s));const A=(o,x,y,z)=>b.put(g,o,[X(x),Y(y)],z);A(b.screw(11.5),195,30,3.6);A(b.screw(11.5),195,91,3.6);A(b.screw(8,1),18,101,.4)}
 }
 return b};
