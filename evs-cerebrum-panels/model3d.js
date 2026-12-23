/* EVS Cerebrum panels. Scale: 11 units = 1500 px = the panel width (482.6 or 484 mm), so 0.0228 units per mm.
   Positions are read from the square-on drawings and pictures in EVS's datasheets, stretched to 1500 px wide. */
{
const HB=[26,1474],B={ /* rear, seen from behind */
 a1:{lan:[98,66],rs:[503,36],gpi:[657,26],psu:[[1371,43],[1371,92]],earth:[1417,67],vent:[[1271,30,78]],br:[[911,24],[1166,24],[911,110],[1166,110]],sc:[[97,750,1402],[15,120]]},
 a2:{lan:[98,205],rs:[505,173],gpi:[658,164],psu:[[1369,181],[1369,230]],earth:[1415,206],vent:[[1270,167,78]],br:[[911,161],[1166,161],[911,248],[1166,248]],sc:[[98,750,1402],[16,152,257]]},
 b1:{lan:[1416,67],rs:[1005,97],gpi:[852,114],psu:[[126,40],[126,91]],vent:[[228,30,81]],br:[[339,22],[603,22],[339,110],[603,110]],sc:[[93,760,1425],[14,121]],dia:[1280,65],lab:[851,58]},
 b2:{lan:[1415,202],rs:[1004,232],gpi:[851,247],psu:[[126,175],[126,227]],vent:[[228,29,81],[228,164,81]],br:[[338,22],[602,22],[338,245],[602,245]],sc:[[93,760,1425],[14,256]],dia:[1280,199],lab:[850,192]},
 c1:{lan:[1402,69],rs:[996,98],gpi:[843,108],psu:[[133,43],[133,91]],earth:[85,67],vent:[[231,32,78]],br:[[334,26],[589,26],[334,110],[589,110]],sc:[[100,752,1402],[17,119]]},
 t:{lan:[1417,124],rs:[704,118],gpi:[562,130],psu:[[126,168],[126,220]],vent:[],br:[[171,33],[434,33],[171,122],[434,122]],sc:[[93,760,1425],[14,256]],lab:[567,48]}};
const big={x0:113,dx:77.6,w:75,h:73,sx:[97,750,1402]},sm={x0:147.5,dx:58.76,w:57,h:54,sx:[103,1377],col:'#303132'};
window.CER_M={
 '1601':{H:137,...big,rows:[69],sy:[15,122],kn:[[1375,69]],r:'a1',D:48.25},'3201':{H:273.5,...big,rows:[62,211],sy:[16,258],kn:[[1375,137]],r:'a2',D:48.25},'4801':{H:273.5,...big,rows:[62,136.5,211],sy:[15,258],kn:[[1377,137]],r:'b2',D:48.25},
 '4200':{H:137,x0:147,dx:60.3,w:59,h:54,rows:[41,96.5],sx:[101,1402],sy:[17,120],kn:[],r:'c1',D:65},'6002':{H:273.5,...sm,rows:[52,108,220],sy:[17,257],kn:[[1385,73],[1385,197]],r:'b2',D:65},'8002':{H:273.5,...sm,rows:[52,108,164,220],sy:[17,257],kn:[[1385,73],[1385,197]],r:'b2',D:65},
 '4800':{H:137,rows:[43,95],sx:[95,760,1425],sy:[15,121],kn:[],r:'b1',D:65},'2003':{H:273.5,r:'t',D:61},'4848':{H:139.5,D:167}};
/* CGP-4848: front and back drawing on page 22 of the hardware panels manual, 1500 px wide */
const CGP=k=>{
 const T=THREE,s=11/1500,mm=1500/484,b=BM(k,s),W=1500,H=139.5,P=b.map(0,0,W,H),D=167*mm,t=3*mm,root=k.group(null,0,0,(D+t)/2*s),F=k.face(root,'left',0,0,0),Q=k.face(root,'right',0,0,-(t+D)*s),col='#2c2d2f',at=(f,o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),z);if(i)k.part(i,o,p);return o},G=(...m)=>{const g=new T.Group;m.forEach(o=>g.add(o));return g};
 const sh=k.shape([[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]].map(p=>p.map(v=>v*s)));for(const x of [23,1478])for(const y of [20,121]){const [cx,cy]=P(x,y),p=new T.Path,w=9*s,q=8*s;p.moveTo(cx-w,cy-q);p.lineTo(cx+w,cy-q);p.absarc(cx+w,cy,q,-Math.PI/2,Math.PI/2);p.lineTo(cx-w,cy+q);p.absarc(cx-w,cy,q,Math.PI/2,Math.PI*1.5);sh.holes.push(p)}
 k.put(root,k.ext(sh,t*s,b.body(col),.8*s),0,0,-t*s);k.put(root,k.box(1395*s,(H-5)*s,D*s,b.body('#7f8284')),0,0,-(t+D/2)*s);
 for(const x of [47,1455])b.line(F,P,[[x,1],[x,H-1]],'#3e3f41',1.2);
 const lb=(f,q,x,y,h,c)=>b.text(f,q,P(x,y),h,{c,z:.6});lb(F,'EVS',127,20,20,'#e6e7e8');lb(F,'CGP-4848',1389,16,12,'#a9abad');
 for(const [x,l,y] of [[304,['PSU A'],55],[377,['PSU B'],55],[523,['GPI','Activity'],44],[596,['GPO','Activity'],44],[674,['Ethernet','Link'],44]]){l.forEach((q,i)=>lb(F,q,x,y+i*16,12,'#b9bbbd'));at(F,G(k.cyl(8*s,2*s,k.mat('#3f9410',{emissive:'#3f9410',emissiveIntensity:.35}))),x,78,'leds',.4,{zoom:5})}
 const dsub=(face,w=212,h=32)=>{const g=new T.Group,D=(q,d,m,z)=>k.put(g,k.ext(k.shape([[-w/2-q,h/2+q],[-w/2+9-q*.6,-h/2-q],[w/2-9+q*.6,-h/2-q],[w/2+q,h/2+q]].map(p=>p.map(v=>v*s))),d*s,m,1.2*s),0,0,z*s);k.put(g,k.rbox(258*s,44*s,2.4*s,3*s,b.nickel(),.4*s),0,0,1.2*s);D(4,9,b.nickel(),2.4);D(0,.8,k.mat(face,{roughness:.6}),11.4);const l=[],male=face!='#0a78b8';for(let r=0;r<2;r++)for(let i=0;i<19-r;i++)l.push([b.bx(3,3,male?5:.6,(i-(18-r)/2)*10.4,r?-6:6,male?14:12.4)]);g.add(b.merge(l,male?b.nickel():b.black()));for(const x of [-118,118])k.put(g,k.cyl(6*s,8*s,b.nickel()),x*s,0,4*s);return g};
 [[317,'1-16'],[608,'17-32'],[899,'33-48']].forEach(([x,q])=>{at(Q,dsub('#0a78b8'),x,33,'gin',0,{zoom:4});at(Q,dsub('#c9cacb'),x,98,'gout',0,{zoom:4});lb(Q,'INPUTS '+q,x-4,65,12,'#161718');lb(Q,'OUTPUTS '+q,x-4,129.5,12,'#161718')});
 at(Q,G(k.mesh(b.lathe([[16,0],[16,5],[9,5],[9,20],[8,21],[0,21]],6),b.nickel())),121,60,'earth',0,{zoom:3.4});b.line(Q,P,[[121,20],[121,32]],'#161718',1.4);[[8,32],[5,35],[2,38]].forEach(([w,y])=>b.line(Q,P,[[121-w,y],[121+w,y]],'#161718',1.4));
 for(const [x,q] of [[1188,'A'],[1257,'B']]){at(Q,G(k.mesh(b.lathe([[17,0],[17,5],[13,5]],6),b.nickel()),k.mesh(b.lathe([[13,0],[13,20],[10,20],[10,4],[0,4]],32),b.nickel()),k.mesh(b.lathe([[2.4,4],[2.4,17],[0,17.5]],16),b.nickel())),x,70,'power',0,{zoom:3.6});lb(Q,'PSU',x,27,10,'#161718');lb(Q,q,x,41,10,'#161718')}
 lb(Q,'Power',1223,98,10,'#161718');lb(Q,'12Vdc/2.0A',1223,112,10,'#161718');b.line(Q,P,[[1251,90],[1251,103]],'#161718',1.2);
 const hole=()=>G(k.mesh(b.lathe([[7.5,0],[7.5,.6],[6,.6],[6,.3],[0,.3]],24),b.black()));at(Q,hole(),1297,96,'default',.2,{zoom:3});at(Q,hole(),1326,96,'reset',.2,{zoom:3});
 const vt=(q,x,y)=>{const o=k.text(q,{h:11*s,color:'#161718'});o.rotation.z=Math.PI/2;b.put(Q,o,P(x,y),.7)};vt('DEFAULT',1297,53);vt('RESET',1327,62);
 lb(Q,'ETHERNET',1388,30,10,'#161718');lb(Q,'10/100 base/T',1388,43,10,'#161718');lb(Q,'Rx',1370,62,9.5,'#161718');lb(Q,'Link',1410,62,9.5,'#161718');
 {const g=G(b.rj45(56,42));for(const [x,c] of [[-19,'#4c9a14'],[19,'#d65f08']])k.put(g,k.box(17*s,8*s,1*s,k.mat(c,{emissive:c,emissiveIntensity:.3})),x*s,19*s,13*s);at(Q,g,1388,92,'lan',0,{zoom:3.6})}
 tag(k,b,root,s,1395/2,(t+D/2),1,'connector depth\nis estimated');return b};
/* yellow label on both sides: this part of the model is an estimate */
const tag=(k,b,root,s,x0,z,sc,q)=>{for(const x of [-1,1]){const g=k.group(null,0,0,0),l=k.text('NOT CONFIRMED\n'+q,{h:.098,color:'#1b1c1e'});g.add(k.box(170*s,96*s,.5*s,'#ffd23f'));l.position.z=.02;g.add(l);g.scale.setScalar(sc);g.rotation.y=x*Math.PI/2;k.put(root,g,x*(x0+.6)*s,0,-z*s);k.part('side',g,{zoom:4,az:x*Math.PI/2,el:.12})}};
window.CER_BUILD=id=>id=='4848'?CGP:k=>{
 const T=THREE,s=11/1500,mm=1500/482.6,b=BM(k,s),M=CER_M[id],W=1500,H=M.H,P=b.map(0,0,W,H),R=B[M.r],D=M.D*mm,t=3*mm,root=k.group(null,0,0,(D+t)/2*s),ink='#0e0f10',col=M.col||'#141517',touch=id=='2003';
 const F=k.face(root,'left',0,0,0),Q=k.face(root,'right',0,0,-(t+D)*s),at=(f,o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),z);if(i)k.part(i,o,p);return o};
 const flat=o=>{o.castShadow=false;return o};
 /* front sheet with oval rack holes */
 const holeY=H>200?[18,255.5]:[18,119],sh=new T.Shape,a=W/2*s,h=H/2*s,r=7*s;sh.moveTo(-a+r,-h);sh.lineTo(a-r,-h);sh.absarc(a-r,-h+r,r,-Math.PI/2,0);sh.lineTo(a,h-r);sh.absarc(a-r,h-r,r,0,Math.PI/2);sh.lineTo(-a+r,h);sh.absarc(-a+r,h-r,r,Math.PI/2,Math.PI);sh.lineTo(-a,-h+r);sh.absarc(-a+r,-h+r,r,Math.PI,Math.PI*1.5);
 for(const x of HB)for(const y of holeY){const [cx,cy]=P(x,y),p=new T.Path,w=5.5*s,q=10.5*s;p.moveTo(cx-w,cy-q);p.lineTo(cx+w,cy-q);p.absarc(cx+w,cy,q,-Math.PI/2,Math.PI/2);p.lineTo(cx-w,cy+q);p.absarc(cx-w,cy,q,Math.PI/2,Math.PI*1.5);sh.holes.push(p)}
 k.put(F,k.ext(sh,t*s,b.body(col),.8*s),0,0,-t*s);
 /* sheet metal case: bright steel, with a folded edge round the back plate */
 const steel=()=>b.body('#7f8284'),bw=(id=='1601'||id=='3201'||id=='4801'?448:450)*mm*W/(W),bh=H-6;
 k.put(root,k.box(bw*s,bh*s,(D-3)*s,steel()),0,0,-(t+(D-3)/2)*s);k.put(Q,k.box((bw-5)*s,(bh-5)*s,3*s,steel()),0,0,-1.5*s);
 for(const y of [-1,1])k.put(Q,k.box(bw*s,2*s,3*s,steel()),0,y*(bh/2-1)*s,-1.5*s);for(const x of [-1,1])k.put(Q,k.box(2*s,bh*s,3*s,steel()),x*(bw/2-1)*s,0,-1.5*s);
 tag(k,b,root,s,bw/2,t+(D-3)/2,Math.min(1,(D-20)/190),'how far parts\nstick out');
/* front */
 if(touch){
  const c=46,e=43,x0=2,y0=2,X=W-2,Y=H-2,g=[[c,Y],[W-c,Y],[W-c,Y-e],[X,Y-e],[X,y0+e],[W-c,y0+e],[W-c,y0],[c,y0],[c,y0+e],[x0,y0+e],[x0,Y-e],[c,Y-e]].map(([x,y])=>P(x,y));
  k.put(F,k.ext(k.shape(g),4*s,k.mat('#050607',{roughness:.38,metalness:.1,envMapIntensity:.35}),.6*s),0,0,.2*s);
  /* raised corners, so the rack screws stay clear of the glass */
  for(const x of [23,W-23])for(const y of [holeY[0]+2.5,holeY[1]-2.5]){const o=k.frame(41*s,38*s,3*s,2.5*s,9*s,b.body('#1c1d1f'));k.put(F,o,...P(x,y),.1*s)}
  const scr=k.screen(1275*s,193*s,2880,(g,w,h,st)=>CER.touch(g,w,h,st.rt?st:CER.init()));at(F,k.group(null,0,0,0),0,0);const sg=new T.Group;sg.add(scr);at(F,sg,719.5,135,'screen',4.6,{zoom:9,az:0,el:.1});
  [65,139,215.5].forEach(y=>{const g=new T.Group;g.add(k.mesh(b.lathe([[33,0],[33,5],[31,7],[0,7]],48),b.body('#17181a')));g.add(knob(27,46));at(F,g,1427,y,'dial',4,{turn:1,zoom:4})});
  const led=k.cyl(4.5*s,1.6*s,k.mat('#8dff2a',{emissive:'#6fe010',emissiveIntensity:.9}));at(F,led,1432,13.5,null,4);
 }else if(id=='4800'){
  const L='wwww..bb..g.yyy.y.ww.www'.split(''),L2='...g.bw.b.g..g...ww..www'.split(''),C={w:['#b9b0e8','#ffffff'],b:['#0a55d8','#58b4ff'],g:['#009a6a','#5df5c8'],y:['#d98a1c','#ffd88a'],'.':['#77737c','#827e88']};
  [L,L2].forEach((q,j)=>q.forEach((c,i)=>{const x=[133,465,798,1128.5][i/6|0]+51.5*(i%6),g=new T.Group,lit=c!='.',cm=k.mat(C[c][0],{roughness:.18,transparent:true,opacity:.82,emissive:lit?C[c][0]:'#000000',envMapIntensity:.25,emissiveIntensity:lit?.12:0});g.add(k.rbox(50*s,50*s,3*s,3*s,b.black(),.4*s));k.put(g,k.rbox(30*s,34*s,6*s,3*s,k.mat(C[c][1],{emissive:lit?C[c][1]:'#000000',envMapIntensity:.2,emissiveIntensity:lit?.35:0}),.5*s),0,0,3*s);k.put(g,k.rbox(48*s,48*s,17*s,5*s,cm,3*s),0,0,3*s);at(F,g,x,M.rows[j],'lcd',0,{press:1,zoom:4.4})}));
 }else{
  const [cols,rows,cells]=CER.PAN[id],cw=M.w,ch=M.h,sw=cw*.76,shh=ch*.7,g=k.group(F,0,0,0),X=c=>M.x0+M.dx*c,x1=X(0)-cw/2-2.5,x2=X(cols-1)+cw/2+2.5;
  /* openings: rows that touch share one */
  const runs=[];M.rows.forEach((y,i)=>{const p=runs[runs.length-1];p&&y-p[1]<ch+5?p[1]=y:runs.push([y,y])});for(const [p,q] of runs)k.put(g,flat(k.box((x2-x1)*s,(q-p+ch+5)*s,.5*s,b.black())),...P((x1+x2)/2,(p+q)/2),.1*s);
  const fr=[],inn=[],cap=[];M.rows.forEach((y,j)=>{for(let c=0;c<cols;c++){const [px,py]=P(X(c),y),box=(w,h,d,dx,dy,z,o)=>o.push([b.bx(w,h,d),px+dx*s,py+dy*s,z*s]);
   box(cw,5,9,0,ch/2-2.5,0,fr);box(cw,5,9,0,-ch/2+2.5,0,fr);box(5,ch,9,-cw/2+2.5,0,0,fr);box(5,ch,9,cw/2-2.5,0,0,fr);box(cw-10,ch-10,5,0,0,0,inn);
   const f=k.rbox((sw+3)*s,(shh+3)*s,7*s,4*s,k.mat('#6d7378',{roughness:.25,envMapIntensity:.4}),.8*s);f.position.set(px,py-1*s,4.5*s);cap.push(f)}});
  g.add(b.merge(fr,b.body(M.col?'#5d5956':ink,{roughness:.55})));g.add(b.merge(inn,b.body('#24262a')));cap.forEach(o=>g.add(o));
  const top=M.rows[0]-ch/2,bot=M.rows[rows-1]+ch/2,fw=x2-x1,fh=bot-top,px=Math.min(4096,fw*2.9|0);
  const scr=k.screen(fw*s,fh*s,px,(q,w,h,st)=>{const z=w/fw,cl=id=='1601'&&st?.cfg?CER.cells(st.cfg):cells;q.clearRect(0,0,w,h);cl.forEach((c,i)=>{const x=X(i%cols)-x1,y=M.rows[i/cols|0]-top+1;CER.key(q,(x-sw/2)*z,(y-shh/2)*z,sw*z,shh*z,c)})});
  scr.material.transparent=true;scr.material.depthWrite=false;k.put(g,scr,...P((x1+x2)/2,(top+bot)/2),11.9*s);k.part('lcd',g,{zoom:id=='1601'||id=='4200'?8:9,az:0,el:.12})}
 function knob(r,q){const g=new T.Group,m=k.mat('#1b1c1e',{roughness:.85,envMapIntensity:.3});g.add(k.mesh(b.lathe([[r,4],[r,q*.42],[r*.96,q*.5],[r*.72,q*.56],[r*.66,q*.92],[r*.6,q*.98],[r*.5,q],[0,q]],48),m));g.add(k.mesh(b.lathe([[r*1.05,0],[r*1.05,3],[r*.9,4]],48),b.black()));const l=[];for(let i=0;i<30;i++){const c=b.bx(1.6,1.6,q*.36,0,r,4);c.rotateZ(i/30*Math.PI*2);l.push([c])}g.add(b.merge(l,m));return g}
 for(const [x,y] of M.kn||[])at(F,knob(26,53),x,y,'dial',0,{turn:1,zoom:4});
 if(M.sx)for(const x of M.sx)for(const y of M.sy)at(F,b.screw(8),x,y);
 /* rear */
 const gn=(c='#3fae57')=>k.mat(c,{roughness:.5,envMapIntensity:.4});
 const phoenix=n=>{const g=new T.Group,w=n==2?62:157,hh=28,p=15.6*(n==2?.95:.9),l=[];k.put(g,k.box((w+2)*s,(hh+2)*s,.6*s,b.black()),0,0,.3*s);const o=k.shape([[-w/2,-hh/2],[w/2,-hh/2],[w/2,hh/2],[-w/2,hh/2]].map(q=>q.map(v=>v*s))),q=new T.Path,iw=(n*p+3)/2;[[-iw,-9],[iw,-9],[iw,9],[-iw,9]].forEach(([x,y],i)=>i?q.lineTo(x*s,y*s):q.moveTo(x*s,y*s));q.closePath();o.holes.push(q);g.add(k.ext(o,12*s,gn(),.8*s));k.put(g,k.box(iw*2*s,18*s,.6*s,gn('#1f6a34')),0,0,1*s);
  for(let i=0;i<n;i++)l.push([b.bx(3,3,9),(i-(n-1)/2)*p*s,0,1.5*s]);g.add(b.merge(l,b.nickel()));for(const x of [-1,1]){const e=x*(w/2+iw)/2;k.put(g,k.mesh(b.lathe([[5.5,0],[5.5,1.2],[2.6,1.2],[2.4,.2],[0,.2]],20),k.mat('#c9973f',{metalness:.8,roughness:.35})),e*s,0,12*s)}return g};
 for(const [x,y] of R.psu)at(Q,phoenix(2),x,y,'power',0,{zoom:3.6});at(Q,phoenix(10),...R.gpi,'gpi',0,{zoom:4});at(Q,b.db9(56),...R.rs,'rs422',0,{zoom:3.6});
 {const g=new T.Group,j=b.rj45(56,42);j.rotation.z=M.r[0]=='a'?-Math.PI/2:Math.PI/2;g.add(j);at(Q,g,...R.lan,'lan',0,{zoom:3.6})}
 if(R.earth){const g=new T.Group;g.add(k.mesh(b.lathe([[7,0],[7,1.5],[4.6,2],[4.6,16],[3.6,17],[0,17]],20),b.nickel()));at(Q,g,...R.earth,'earth',0,{zoom:3.4})}
 for(const [x,y,w] of R.vent)for(let i=0;i<5;i++)at(Q,flat(k.rbox(w*s,10.5*s,.4*s,5.2*s,b.black(),0)),x,y+i*18.6,null,.1);
 for(const [x,y] of R.br){const g=new T.Group,w=M.r[0]=='a'?38:66;for(const q of [-1,1])k.put(g,k.box(3*s,11*s,9*s,steel()),q*(w/2-5)*s,0,4.5*s);k.put(g,k.rbox((w-4)*s,11*s,2.6*s,1*s,steel(),.4*s),0,0,8*s);at(Q,g,x,y,'bridge',0,{zoom:5})}
 for(const x of R.sc[0])for(const y of R.sc[1])at(Q,b.screw(8),x,y);
 if(R.dia){const [x,y]=R.dia;at(Q,flat(k.box(203*s,79*s,.4*s,'#f1f1ee')),x,y,null,.2);const q=(t,dx,dy)=>b.text(Q,t,P(x+dx,y+dy),8,{c:'#333',z:.8});q('PSU A',-76,-30);q('12VDC',-76,-2);q('PSU B',-76,8);q('12VDC',-76,34);q('RS422',-2,-30);q('GPI',0,6);q('LAN',78,-22);const o=(x1,y1,w,h)=>b.line(Q,P,[[x+x1,y+y1],[x+x1+w,y+y1],[x+x1+w,y+y1+h],[x+x1,y+y1+h],[x+x1,y+y1]],'#777',.7);o(-92,-24,32,16);o(-92,14,32,14);o(-22,-20,42,18);o(-45,14,92,14);o(68,-14,20,26)}
 if(R.lab)at(Q,flat(k.box(168*s,62*s,.4*s,'#f1f1ee')),...R.lab,null,.2);
 return b};
}
