/* Datavideo SE-2800 in 3D: keyboard and main unit, the version with twelve inputs. The two cases are in case.js (same case as the SE-2850). Panel and rear: drawings on page 8; front: page 10; sizes: page 41. */
function buildSE2800(k){
 const K=[[-202,238.5,202,238.5],[-202,174.2,202,174.2],[-202,76.4,202,76.4],[61.8,76.4,61.8,174.2]];
 const C=SECase(k,{lines:K}),{T,u,put,rb,cy,bx,rg,pl,kb,re,tp,krp,fp,on,col,dk,HOLE,UNIT,STEEL,CHR,INK,tx,sheet,group,button,D0}=C,P=C,L=id=>S=>S.lamp?.[id]||0;
 /* control panel: position in the drawing on page 8 at 2000 px page width, 3.651 px per mm */
 const X=p=>(p-1046.5)/3.651,D=p=>238.5-(p-182)/3.651,A=264.5,B=349,up=(id,part,t,a,b,q={})=>button(tp,id,part,t,X(a),D(b),15.4,15.4,L(id),{hs:1.75,...q});
 up('fs','fs','FS',376,A,{hs:2.3});up('aux','aux','AUX',376,B,{hs:2.3});up('lu','level','au',522,A,{icon:1});up('ld','level','ad',522,B,{icon:1});
 up('pc','pc','PC\nCTL',614,A);up('up','arrows','au',687,A,{icon:1});up('enter','enter','ENTER',761,A);up('lt','arrows','al',614,B,{icon:1});up('dn','arrows','ad',687,B,{icon:1});up('rt','arrows','ar',761,B,{icon:1});
 const W=[[852,A,'l'],[925.5,A,'t'],[998.5,A,'v'],[852,B,'h'],[925.5,B,'circle'],[998.5,B,'diamond']];
 /* black and white wipe pictures, drawn as on page 8: left half, top half, upright bar and lying bar are black */
 const wi=n=>{const g=new T.Group,R=(w,h,x,y,z,c)=>put(g,P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({color:col(c),toneMapped:false}))),x,y,z),b='#0c0c0e';R(7,7,0,0,.02,b);R(6.2,6.2,0,0,.05,'#f2f3f5');({l:()=>R(3.1,6.2,-1.55,0,.08,b),t:()=>R(6.2,3.1,0,1.55,.08,b),v:()=>R(2.3,6.2,0,0,.08,b),h:()=>R(6.2,2.3,0,0,.08,b)})[n]();return g};
 W.forEach(([a,b,n],i)=>{const own=n.length==1,g=up('w'+(i+1),'wipes',own?null:n,a,b,{icon:1});if(own)put(g,wi(n),0,0,5.67)});
 up('inv','inv','INV',1072,A,{hs:2.2});up('mix','mix','MIX',1072,B,{hs:2.2});up('fix','fix','FIX\nA+V',1145,A);up('freeze','freeze','FREEZE',1145,B,{hs:1.7});
 up('l1','logo','LOGO\n1',1237,A);up('l2','logo','LOGO\n2',1310,A);up('timer','timer','TIMER',1237,B,{hs:1.9});up('clock','clock','CLOCK',1310,B,{hs:1.9});
 [1497,1570].forEach((a,i)=>{up('g'+(i+1),'pip','PIP '+(i+1),a,A);up('v'+(i+1),'pip','PIP '+(i+1),a,B)});[1643,1717].forEach((a,i)=>{up('g'+(i+3),'dsk','DSK '+(i+1),a,A);up('v'+(i+3),'dsk','DSK '+(i+1),a,B)});
 for(const [r,b,part] of [['p',506,'pgm'],['q',645.5,'pvw']]){tp(rb(247,20.8,.1,1,HOLE),X(789),D(b),.02);for(let i=1;i<14;i++)button(tp,r+i,part,i<13?String(i):'BG',X(376+(i-1)*68.9),D(b),17.5,17.5,L(r+i),{hs:2.9,well:0})}
 [1570,1643,1716].forEach((a,i)=>button(tp,'s'+(i+1),'speed',String(i+1),X(a),D(481),12.4,12.4,L('s'+(i+1)),{hs:2.5,well:2.2}));
 button(tp,'ftb','ftb','FTB',X(1643),D(559),17.5,17.5,L('ftb'),{hs:2.5});button(tp,'cut','cut','CUT',X(1570),D(645),17.5,17.5,L('cut'),{hs:2.5});button(tp,'auto','auto','AUTO\nTAKE',X(1717),D(645),17.5,17.5,L('auto'),{hs:2.1});
 for(const [b,hi] of [[530,1],[665,0]]){const m=new T.MeshBasicMaterial({color:'#123'}),e=P.flat(rb(5,2.8,.3,.4,m));tp(rb(7,4.4,.1,.6,HOLE),X(1499),D(b),.02);tp(e,X(1499),D(b),.1);k.part('barled',e);e.traverse(q=>{if(q.isMesh)on.push(S=>q.material.color.copy(col((hi?S.bar>=1:!(S.bar>0))?'#b6f03a':'#33363c')))})}

 /* printing on the panel */
 {const x0=-202,d0=70,w=404,h=172,x=a=>X(a)-x0,y=b=>h-(D(b)-d0);sheet(kb,w,h,.1,0,d0+h/2-D0,g=>{const G=(a,b,c,e,n,q,o)=>group(g,x(a),y(b),x(c)-x(a),y(e)-y(b),n,q,o);
  G(478,203,566,406);g.clearRect(x(522)-8.4,y(203)-1.6,16.8,3.2);tx(g,'AUDIO',x(522),y(200),1.75,{w:14});tx(g,'LEVEL',x(522),y(216),1.75,{w:13.4});G(572,203,803,406,'MENU',12.8);G(810,203,1187,406,'WIPES',13.7);[852,925.5,998.5].forEach((a,i)=>{tx(g,i+1,x(a),y(219),1.7);tx(g,i+4,x(a),y(395),1.7)});
  G(1448,203,1765,406,'PROGRAM',21.9);g.clearRect(x(1607)-10.6,y(406)-1.4,21.2,2.8);tx(g,'PRESET',x(1607),y(405),1.75,{w:17.4});G(331,457,1249,554,'PROGRAM',21.9);G(331,596,1249,693,'PRESET',17.4);G(1520,439,1765,514,'SPEED',14.8)},8)}
 /* the raised part at the back, after a photo: both names in plain letters */
 sheet(kb,404,30,10.12,0,285-D0,g=>{tx(g,'datavideo',35,16,8,{w:42});tx(g,'DIGITAL VIDEO SWITCHER',329,16,2.9,{w:62});tx(g,'SE-2800',375,16,2.9,{w:20})},8);

 /* rear of the keyboard: small drawing on page 41, exact places from the SE-3200 */
 {const g=P.de9();krp(g,370,260);k.part('kcon',g,{el:.75});for(let i=0;i<8;i++){const v=rb(2.4,15.2,.1,1.2,HOLE);krp(v,558+i*23,225,.05);k.part('kvent',v,{el:.75})}krp(P.cross(3),1047,166);
  const q=new T.Group;q.add(cy(5.6,1.2,STEEL,{seg:6}));put(q,cy(4.6,9,k.mat('#2a2b2f',{roughness:.5})),0,0,1.2);krp(q,1850,261);k.part('kgnd',q,{el:.75})}

 /* front of the main unit: page 10; the name is in plain letters */
 sheet(C.fg,150,60,.1,(690-1000)/4.135,(366-160)/4.125,g=>{const x=a=>(a-690)/4.135+75,y=b=>30+(b-160)/4.125;tx(g,'POWER',x(290),y(68),2.3,{w:16});tx(g,'datavideo',x(676),y(160),21,{w:112});g.fillRect(x(433),y(219),(921-433)/4.135,.3);g.fillStyle='#8fd0f0';g.fillRect(x(441),y(237),(580-441)/4.135,6.4);tx(g,'SE-2800',x(510),y(251),3.5,{w:26,c:'#1a1c22'});tx(g,'DIGITAL VIDEO SWITCHER',x(760),y(251),3.4,{w:77})},8);
 for(const a of [-205,204])for(const b of [79,9]){const g=new T.Group,kn=k.mat('#b9bcc0',{metalness:.8,roughness:.4});g.add(cy(6.2,3.4,kn,{seg:40}));for(let i=0;i<30;i++){const e=bx(.5,.6,3.2,kn),t=i/30*Math.PI*2;e.position.set(u(Math.cos(t)*6.3),u(Math.sin(t)*6.3),u(1.7));e.rotation.z=t;g.add(e)}put(g,cy(4.4,.4,STEEL),0,0,3.4);const s=bx(1,8.2,.1,HOLE);s.rotation.z=.3;put(g,s,0,0,3.85);put(C.fg,g,a,b);k.part('thumb',g)}

 /* ---------- rear of the main unit: drawing on page 8 at 2000 px page width, 3.41 px per mm ---------- */
 const rx=p=>(p-1047)/3.409,ry=p=>(372-p)/3.42,rp=(q,a,b,z=0)=>put(re,q,rx(a),ry(b),z);
 const seam=(a,b,c,e,z=0)=>{const m=bx(Math.abs(c-a)/3.41+.35,Math.abs(e-b)/3.41+.35,.12,HOLE);m.castShadow=false;rp(m,(a+c)/2,(b+e)/2,z+.02)},plate=(a,b,c,e,h)=>{rp(rb((c-a)/3.41,(e-b)/3.42,h,.3,UNIT,.15),(a+c)/2,(b+e)/2);for(const q of [[a,b,c,b],[a,e,c,e],[a,b,a,e],[c,b,c,e]])seam(...q)},H=.9;
 const MD=[[0,0,[1,2,3,4],'in1'],[0,122,[5,6,7,8],'in2'],[437,0,[9,10,11,12],'in3']];for(const [a,b] of MD){plate(356+a,125+b,758+a,210+b,H);plate(464+a,121+b,650+a,125+b,H)}plate(787,211,1241,333,H);
 sheet(re,432,88,H+.14,0,44,g=>{const x=a=>rx(a)+216,y=b=>88-ry(b),t=(q,a,b,h=1.75,o)=>tx(g,q,x(a),y(b),h,o),box=(a,b,c,e,r=1.4)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(e)-y(b),r);g.stroke()},gap=(a,b,w,nm)=>{g.clearRect(x(a)-w/2-1.4,y(b)-1.4,w+2.8,2.8);t(nm,a,b,1.75,{w})},ln=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(x(a),y(b)):g.moveTo(x(a),y(b)));g.stroke()};g.lineWidth=.3;
  for(const [a,b,N] of MD)N.forEach((q,i)=>t(q,393+a+i*54.7,112+b*1.01,2));
  box(1198,90,1567,197);gap(1384,90,16.4,'AUDIO IN');[1277,1370,1462,1554].forEach((a,i)=>t('CH'+(i+1),a,117,1.75,{w:7}));box(1297,204,1503,293);gap(1410,204,20.4,'AUDIO OUT');t('CH1',1387,223,1.75,{w:6.8});t('CH2',1490,223,1.75,{w:7});
  t('TALLY OUT',1344,303,1.75,{w:16.6});t('GPI',1453,318,1.75,{w:5.6});t('RS-422 REMOTE',1525,303,1.75,{w:26});t('DC IN',1725,292,1.75,{w:9});t('12V 48W',1737,302,1.75,{w:15});ln([1738,343],[1738,352]);[[0,18],[4,11],[8,5]].forEach(([q,w])=>ln([1738-w/2,352+q],[1738+w/2,352+q]))},8);
 const sc=(a,b,r=2.5,z=0)=>rp(C.screw(r),a,b,z);for(const [a,b] of [[372,347],[740,347],[795,347],[1232,347]])sc(a,b);for(const [a,b] of [[372,129],[740,129],[372,252],[740,252],[809,129],[1178,129],[795,248],[1232,248]])sc(a,b,2.4,H);for(const a of [842,951])sc(a,272,2,H);
 for(const [a,b,,id] of MD){for(const p of [394,448.5,503,558]){const g=P.bnc(12);rp(g,p+a,165+b,H);k.part(id,g)}const g=P.hdmi();rp(g,655+a,168+b,H);k.part(id,g);for(const p of [421,530])sc(p+a,151+b,2,H);sc(713+a,165+b,2.6,H);for(const p of [603,732])rp(rb(1.6,11,.1,.8,HOLE),p+a,171+b,H+.03);
  /* bracket under the HDMI connector */{const t=rb(21.4,1.2,16,.3,UNIT,.1);rp(t,655+a,189+b,H);const f=rb(21.4,5,1.2,.4,UNIT,.2);rp(f,655+a,200+b,H);for(const p of [634,675])sc(p+a,201+b,2,H+1.2);k.part(id,t)}}
 {/* pins, not sockets: photo of the rear */const g=P.de9();put(g,pl([[-8,3.8],[8,3.8],[7.8,1],[6.6,-3.8],[-6.6,-3.8],[-7.8,1]],.04,k.mat('#141414',{roughness:.6})),0,0,3.25);for(let i=0;i<9;i++)put(g,cy(.5,.9,P.GOLD,{top:.35}),i<5?(i-2)*2.77:(i-6.5)*2.77,i<5?1.42:-1.42,3.25);rp(g,914,234,H);k.part('console',g)}{const g=P.bnc(12);rp(g,1042,240,H);k.part('sync',g)}{const g=P.bnc(12);rp(g,815,287,H);k.part('sync',g)}for(const a of [869.5,924,979]){const g=P.bnc(12);rp(g,a,287,H);k.part('vout',g)}
 for(const a of [1043,1121]){const g=P.hdmi();rp(g,a,291,H);k.part('mvout',g);const t=rb(20,1.2,16,.3,UNIT,.1);rp(t,a,311,H);k.part('mvout',t);rp(rb(20,5,1.2,.4,UNIT,.2),a,322,H);for(const p of [-21,20])sc(a+p,322,2,H+1.2)}{const g=P.rj45();rp(g,1189,278,H);k.part('lan',g)}
 for(const a of [822,843,1088,1108,1129,1149,1169,1190,1210]){const g=rb(1.7,7.2,.1,.8,HOLE);rp(g,a,232,H+.03);k.part('vents',g)}
 for(const a of [1243,1335,1427,1519]){const g=P.xlr('f3');rp(g,a,155);k.part('ain',g)}for(const a of [1342,1444]){const g=P.xlr('m3');rp(g,a,251);k.part('aout',g)}
 {/* fan behind a grille of slots in rings, as in the photo */const g=new T.Group,c=document.createElement('canvas');c.width=c.height=720;const q=c.getContext('2d');q.fillStyle='#22232b';q.beginPath();q.arc(360,360,360,0,7);q.fill();q.globalCompositeOperation='destination-out';q.lineWidth=33;q.lineCap='round';for(let r=0;r<5;r++){const R=342-r*46;for(let i=0;i<4;i++){const gp=30/R,a=Math.PI/4+i*Math.PI/2;q.beginPath();q.arc(360,360,R,a+gp,a+Math.PI/2-gp);q.stroke()}}
  g.add(cy(27.6,.2,HOLE));put(g,cy(11,.6,k.mat('#8d9196',{roughness:.5})),0,0,.2);for(let i=0;i<7;i++){const b=pl([[11,-3],[26,-7.5],[26.6,1],[11,4]],.3,dk('#33363d',.7),0);b.rotation.z=i/7*Math.PI*2;put(g,b,0,0,.2)}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;put(g,P.flat(new T.Mesh(new T.PlaneGeometry(u(56),u(56)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}))),0,0,1);rp(g,1669,190);k.part('fan',g);for(const [a,b] of [[1583,105],[1753,105],[1583,275],[1753,275]])sc(a,b,2.8)}
 {const g=new T.Group;g.add(rb(36,21.6,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const q of [-13.4,13.4])put(g,C.screw(2.6),q,0,1.4);rp(g,1643,326);k.part('dc',g)}
 {const g=new T.Group;g.add(cy(5.6,1.2,STEEL,{seg:6}));put(g,cy(4.8,7,STEEL),0,0,1.2);put(g,cy(2,4,STEEL),0,0,8.2);rp(g,1738,326);k.part('gnd',g)}
 {/* 25 pins, female */const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(41,11.6,2,2.6)),[sh(38.2,8.7,1.7,1.8).reverse()],3.6,CHR,.35));g.add(pl(sh(38.4,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let i=0;i<25;i++){const a=i<13?-16.6+i*2.77:-15.2+(i-13)*2.77,b=i<13?1.5:-1.4;put(g,rg(.8,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3.1)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*23.6,0,0);put(g,rg(2.3,1.35,1.5,CHR),a*23.6,0,2.6);put(g,cy(1.35,.2,HOLE),a*23.6,0,3.2)}rp(g,1344,329);k.part('tally',g)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));rp(g,1452,342);k.part('gpi',g)}{const g=P.de9();rp(g,1524,329);k.part('rs422',g)}
}
