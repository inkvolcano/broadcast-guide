// FOR-A HVS-XT110, HVS-XT100 and HVS-XT100OU. Scale .024 units per mm. Sizes from the drawings on p. 227 to 229 of the manual,
// places on the panel and the rear from the drawings on p. 13, 16, 18 and 20, colors from the photos in the FOR-A brochure.
const HVS_BUILD=(k,id)=>{
 const S=.024,T=k.T,INK='#141617',LT='#dcdedf',HOLE='#070808',ST=k.mat('#c3c8c9',{metalness:.7,roughness:.32}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),PLASTIC='#1b1c1e';
 const M=v=>v*S,tx=(p,s,x,y,h=2.2,o={})=>k.put(p,k.text(s,{h:M(h),color:LT,...o}),M(x),M(y),o.z??.006);
 const at=(p,o,x,y,z=0)=>k.put(p,o,M(x),M(y),z);
 const grp=(p,x,y,z=0)=>k.group(p,M(x),M(y),z);
 // many small holes in one mesh
 const holes=(p,pts,r,col=HOLE,n=8)=>{const v=[];for(const [x,y] of pts)for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;v.push(M(x),M(y),0,M(x+Math.cos(a)*r),M(y+Math.sin(a)*r),0,M(x+Math.cos(b)*r),M(y+Math.sin(b)*r),0)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,k.mat(col));k.put(p,m,0,0,.004);return m};
 const screw=(p,x,y,r=2.4,z=0)=>{const g=grp(p,x,y,z);g.add(k.cyl(M(r),M(1),ST));for(const a of [0,Math.PI/2]){const b=k.box(M(r*1.3),M(.55),M(.2),INK);b.rotation.z=a+.6;k.put(g,b,0,0,M(1))}return g};
 const bnc=()=>{const g=new T.Group,b=k.bnc();b.scale.set(.48,.48,.75);g.add(b);return g};
 const rj=()=>{const g=new T.Group,b=k.rj45();b.scale.set(.6,.6,1);g.add(b);return g};
 const dsub=(w,h,n)=>{const g=new T.Group;g.add(k.dsub(M(w),M(h),n));for(const s of [-1,1]){const q=grp(g,s*(w/2+3.6),0);q.add(k.cyl(M(2.7),M(4),ST,{seg:6}));k.put(q,k.cyl(M(1.2),M(.2),HOLE),0,0,M(4))}return g};
 const hdmi=()=>{const g=new T.Group;g.add(k.plate([[-7.6,2.8],[7.6,2.8],[7.6,-.6],[5.6,-2.8],[-5.6,-2.8],[-7.6,-.6]].map(p=>p.map(M)),M(1.6),ST,.004));k.put(g,k.plate([[-6.7,2],[6.7,2],[6.7,-.4],[5,-2],[-5,-2],[-6.7,-.4]].map(p=>p.map(M)),M(.2),HOLE,0),0,0,M(1.5));k.put(g,k.box(M(10),M(.8),M(.4),'#2a2c2e'),0,M(.6),M(1.8));return g};
 // a rocker switch: on = side that is pressed in
 const rocker=(w,h,vert)=>{const g=new T.Group;g.add(k.frame(M(w),M(h),M(3),M(2.4),M(1),PLASTIC));g.add(k.box(M(w-4),M(h-4),M(.6),HOLE));const r=k.group(g,0,0,M(2.6));r.add(k.rbox(M(w*.62),M(h*.72),M(4),M(.8),'#26282a'));const d=vert?[0,h*.17]:[w*.15,0],z=M(4.1);k.put(r,vert?k.box(M(.7),M(3.4),M(.2),LT):k.box(M(3.4),M(.7),M(.2),LT),M(d[0]),M(d[1]),z);k.put(r,k.ring(M(1.7),M(1.1),M(.2),LT),-M(d[0]),-M(d[1]),z);if(vert)r.rotation.x=.1;else r.rotation.y=-.1;return g};
 const lights=[];k.screens.push(s=>{const L=s.lit||{};for(const [m,n,base] of lights){const c=L[n],hex={r:'#ff3b30',o:'#ffa53a',g:'#3fdc5a',w:'#ffffff'}[c];m.material.color.set(hex?(c=='w'?'#b9c0cc':'#3a2a20'):base).convertSRGBToLinear();m.material.emissive.set(hex||'#000000').convertSRGBToLinear();m.material.emissiveIntensity=c=='w'?.22:.9}});
 const lit=(m,n,base)=>{m.material=m.material.clone();lights.push([m,n,base]);return m};
 /* ------------------------------------------------ control panel, shared by XT110 and XT100OU */
 const panel=(tilt,yf,zf)=>{const c=Math.cos(tilt),s=Math.sin(tilt),P=k.group(k.scene,0,M(yf+123*s),M(zf-123*c));P.rotation.x=-Math.PI/2+tilt;
  const C=k.mat('#0c0c0d',{roughness:.92,metalness:0}),th=14,sh=new T.Shape,x=M(210),y=M(123),r=M(12),q=M(3);sh.moveTo(-x+r,-y);sh.lineTo(x-r,-y);sh.absarc(x-r,-y+r,r,-Math.PI/2,0);sh.lineTo(x,y-q);sh.absarc(x-q,y-q,q,0,Math.PI/2);sh.lineTo(-x+q,y);sh.absarc(-x+q,y-q,q,Math.PI/2,Math.PI);sh.lineTo(-x,-y+r);sh.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);
  const slab=k.ext(sh,M(th),C,M(1.6));k.put(P,slab,0,0,-M(th));k.part('case',slab,{zoom:13,at:[0,-M(103),0]});
  const X=p=>(p-768)/3.31,Y=p=>(483.5-p)/3.31,mm=p=>p/3.31;
  at(P,k.box(M(416),M(.35),M(.2),'#1a1b1c'),0,Y(774),.004);
  const strip=(x0,x1,y,t)=>{const w=mm(x1-x0);at(P,k.box(M(w),M(3),M(.2),'#6f7275'),X((x0+x1)/2),Y(y),.004);if(t)k.put(P,k.text(t,{h:M(2.5),color:INK,w:700}),M(X((x0+x1)/2)),M(Y(y)),.013)};
  const box=(x0,y0,x1,y1)=>at(P,k.frame(M(mm(x1-x0)),M(mm(y1-y0)),.006,M(.35),M(1.2),'#8d9093'),X((x0+x1)/2),Y((y0+y1)/2),.001);
  // button caps. t: label on the cap
  const cap=(pid,name,px,py,w,h,o={})=>{const g=grp(P,X(px),Y(py)),W=mm(w),H=mm(h),hi=o.hi||3.2;g.add(k.rbox(M(W),M(H),M(.8),M(1),'#141516',.004));const m=k.rbox(M(W-2),M(H-2),M(hi),M(o.r||1),o.c||'#9d9cab',M(.7));k.put(g,m,0,0,M(.3));if(name)lit(m,name,o.c||'#9d9cab');if(o.big)k.put(g,k.rbox(M(W-5.2),M(H-5.2),M(.12),M(1.2),k.mat('#ffffff',{transparent:true,opacity:.12}),0),0,0,M(hi+.32));if(o.t)k.put(g,k.text(o.t,{h:M(o.h||2.2),color:'#26282b',w:600}),0,0,M(hi+.55));k.part(pid,g,{press:M(1.3),zoom:o.zoom||5});return g};
  // ---- display hood
  const hood=k.group(P,0,M(123),0),hp=[[0,0],[0,15],[3,17.5],[9,21.5],[14,23.2],[18,22.8],[24,20.4],[64.5,0]];
  const hs=(x0,x1,pts,col,b=.012)=>{const e=k.ext(k.shape(pts.map(([d,h])=>[M(-d),M(h)])),M(x1-x0),col,b),g=new T.Group;e.rotation.set(0,0,0);// shape x = towards rear, y = up from the panel; extrude along panel x
   const m=new T.Matrix4().set(0,0,1,M(x0), 1,0,0,0, 0,1,0,0, 0,0,0,1);e.applyMatrix4(m);g.add(e);return g};
  const xl=X(73),xr=X(857),gl=X(107),gr=X(817);hood.add(hs(xl,xr,hp,k.mat('#111112',{roughness:.85,metalness:0})));
  k.part('case',hood,{zoom:12,at:[M((xl+xr)/2),0,M(15)]});
  const ga=Math.atan2(20.4,40.5),glass=k.group(P,M((gl+gr)/2),M(123-44.25),M(10.2)+.004);glass.rotation.x=ga;
  const gw=gr-gl,gh=45.3;glass.add(k.rbox(M(gw),M(gh),M(.7),M(3),k.mat('#08090a',{roughness:.12,metalness:.25}),.006));
  const D=k.screen(M(168),M(20),1344,(c,w,h,s)=>{c.fillStyle='#050708';c.fillRect(0,0,w,h);const L=s.disp||[[{t:'            HELLO! HVS-'+(id=='xt110'?'XT110':'XT100')+' "HANABI"'}],[{t:'          -- Digital Video Switcher --'}]];c.font='52px "DejaVu Sans Mono",Menlo,Consolas,monospace';c.textBaseline='middle';c.textAlign='left';const cw=w/54;L.forEach((l,y)=>{let x=2;for(const g0 of l){const g={r:g0.r,t:id=='xt110'?g0.t:g0.t.replace('HVS-XT110','HVS-XT100')};if(g.r){c.fillStyle='#46dcb4';c.fillRect(x*cw,(y+.08)*h/2,g.t.length*cw,h*.42);c.fillStyle='#04110d'}else c.fillStyle='#46dcb4';for(const ch of g.t){c.save();c.translate(x*cw,(y+.5)*h/2);c.scale(cw/32,1);c.fillText(ch,0,0);c.restore();x++}}})});
  k.put(glass,D,M(-76.8-(gl+gr)/2),M(2),M(.75));k.part('display',glass,{zoom:9,at:[M(-76.8-(gl+gr)/2),0,0]});
  // ---- USB in the glass (XT110) or a cover plate (panel of the XT100)
  const ux=X(166)-(gl+gr)/2,u=k.group(glass,M(ux),M(-6),M(.7));
  if(id=='xt110'){u.add(k.frame(M(16),M(11),M(.6),M(1),M(1),'#2a2c2e'));const pt=k.port(M(13.5),M(6));k.put(u,pt,0,M(.4),0);k.put(u,k.box(M(10.5),M(1.6),M(.8),'#e9eceb'),0,M(1.4),M(.6));k.put(u,k.text('USB MEMORY',{h:M(2.2),color:LT}),0,M(8.6),.005);k.part('usb',u,{zoom:4.5})}
  else {u.add(k.rbox(M(16),M(11),M(.6),M(1),'#151617',.004));k.part('noport',u,{zoom:4.5})}
  // ---- left part
  tx(P,'FOR-A',X(175),Y(324),7,{w:700});const al=grp(P,X(147),Y(360));al.add(k.ring(M(2.3),M(1.5),M(.8),'#55585a'));const am=k.cyl(M(1.5),M(1.1),'#4a1512');al.add(am);am.material=am.material.clone();k.screens.push(s=>{am.material.emissive.set(s.alarm?'#ff2a20':'#000000');am.material.color.set(s.alarm?'#ff3b30':'#5a1c18').convertSRGBToLinear()});k.part('alarm',al,{zoom:4.5});tx(P,'ALARM',X(148),Y(377),2);
  [370,471,572,673].forEach((x,i)=>{const g=grp(P,X(x),Y(360));g.add(k.cyl(M(7.4),M(.8),'#0c0c0d'));k.put(g,k.knob(M(6.2),M(19),{mark:0,m:k.mat('#1a1b1d',{roughness:.55})}),0,0,M(.8));k.part('f',g,{turn:.8,press:M(1.5),zoom:6});tx(P,'F'+(i+1),X(x),Y(397),2.4)});
  for(const [y,s,n] of [[330,1,'pg:-1'],[392,-1,'pg:1']]){const g=cap('page',null,783,y,38,45,{c:'#959dab'}),t=k.plate([[-1.7,-1.4*s],[1.7,-1.4*s],[0,1.6*s]].map(p=>p.map(M)),M(.1),'#2c2f33',0);k.put(g,t,0,0,M(3.75))}tx(P,'PAGE',X(783),Y(361),2.2);
  // ---- keypad
  tx(P,'DIGITAL VIDEO SWITCHER',X(1059),Y(105),2.6);tx(P,'HVS-XT',X(1208),Y(104),4.2);
  const ky=[157,206,257,306],kx=[975,1026,1075,1125],KP=[['ATTACH','7','8','9'],['DETACH','4','5','6'],['±','1','2','3'],['CLEAR','0','RECALL','STORE']],SUB=[['SETUP','STILL','MATT','FILE'],['KEY1','KEY2','DSK1','DSK2'],['CK','EFFECT','',''],['TRANS RATE','WIPE','','']],kc='#9aa1ae';
  [['MENU','MENU'],['PATT','DIRECT\nPATT'],['EVENT','EVENT'],['MACRO','MACRO']].forEach(([n,t],i)=>cap('m-'+n,'kp:'+n,913,ky[i],48,33,{t,h:t.length>8?1.9:2,c:kc}));
  KP.forEach((r,i)=>r.forEach((n,j)=>{cap('k-'+(n=='±'?'pm':n),'kp:'+n,kx[j],ky[i],44,33,{t:n=='RECALL'?'RECALL\n.':n=='STORE'?'STORE\nENTER':n,h:n.length>1?1.8:3.4,c:kc});if(SUB[i][j])tx(P,SUB[i][j],X(kx[j]),Y([180,230,278,327][i]),2)}));strip(887,1152,344,'SELECT/KEYPAD');
  // ---- joystick
  box(1162,233,1261,347);[['POS',1186,256],['ROT',1235,256],['WIPE',1186,306],['MENU',1235,306]].forEach(([n,x,y])=>cap('j-'+n,'js:'+n,x,y,43,33,{t:n=='WIPE'?'WIPE\nPOS':n,h:1.9,c:kc}));tx(P,'2D DVE',X(1211),Y(280),2);strip(1163,1260,342,'JOYSTICK');tx(P,'POSITION',X(1235),Y(160),2.4);
  const js=grp(P,X(1352),Y(201));js.add(k.cyl(M(24.2),M(2),'#101112'));k.put(js,k.cyl(M(22),M(4),'#141516',{top:M(15)}),0,0,M(2));k.put(js,k.ring(M(15.2),M(12.4),M(6.4),'#17181a'),0,0,0);k.put(js,k.cyl(M(12.4),M(1.4),'#0f1011',{top:M(7)}),0,0,M(5));k.put(js,k.cyl(M(3.2),M(19),'#101112'),0,0,M(5));k.put(js,k.cyl(M(3.4),M(5),'#26282a',{top:M(4.3)}),0,0,M(22));k.put(js,k.cyl(M(2.6),M(.3),'#101112'),0,0,M(27));k.part('joy',js,{zoom:7});
  const sz=grp(P,X(1388),Y(332));sz.add(k.cyl(M(7.4),M(.8),'#0c0c0d'));k.put(sz,k.knob(M(6.2),M(19),{mark:0,m:k.mat('#1a1b1d',{roughness:.55})}),0,0,M(.8));k.part('size',sz,{turn:.8,press:M(1.5),zoom:6});tx(P,'SIZE',X(1344),Y(312),2.4);tx(P,'(PUSH to DEF)',X(1322),Y(322),1.9);
  // ---- user buttons and bus select
  [886,946,1005,1064,1124,1184,1244,1303].forEach((x,i)=>cap('user','us:'+(i+1),x,387,48,30,{t:String(i+1),h:3.4,c:'#8292a8',zoom:7}));strip(862,1330,414,'USER BUTTON');
  const bx=[148,210,270,330,390,450,510,570,630,690,751,812];
  box(121,427,237,495);box(241,427,357,495);box(363,427,597,495);box(600,427,840,495);strip(122,236,490,'KEYER');strip(242,356,490,'DSK');strip(364,596,490,'AUX');box(121,499,839,564);strip(122,838,560,'KEY/AUX');
  const SEL=[['sel-key','sel:KEY1','1'],['sel-key','sel:KEY2','2'],['sel-dsk','sel:DSK1','1'],['sel-dsk','sel:DSK2','2'],...[1,2,3,4].map(i=>['sel-aux','sel:AUX'+i,i]),['s-PGM','src:PGM','PGM'],['s-PREV','src:PREV','PREV'],['s-CLEAN','src:CLEAN','CLEAN'],['s-MV','src:MV','MV']];
  bx.forEach((x,i)=>{cap(SEL[i][0],SEL[i][1],x,451,36,36);tx(P,SEL[i][2],X(x),Y(476.5),2);cap('ka','ka:'+i,x,521,36,36,{zoom:9});tx(P,i+1,X(x),Y(546.5),2);
   for(const [n,y] of [['pgm',625],['pst',719]])cap(n,n+':'+i,x,y,56,56,{c:'#a9abb3',hi:6,r:1.6,big:1,zoom:9});tx(P,i+1,X(x),Y(671),3)});tx(P,'PGM',X(98),Y(625),2.6);tx(P,'PST',X(98),Y(719),2.6);
  // ---- transition part
  box(883,428,1001,496);strip(884,1000,491,'DIRECTION');box(860,513,1024,581);strip(861,1023,577,'NEXT TRANSITION');box(883,600,1001,667);strip(884,1000,663,'TRANSITION TYPE');
  const sm=(p,n,x,y,t)=>{cap(p,n,x,y,36,36);tx(P,t,X(x),Y(y+24.5),2)};
  sm('d-REV','dir:REV',910,452,'REV');sm('d-NOR','dir:NOR',973,452,'NOR/REV');sm('n-BKGD','nx:BKGD',886,539,'BKGD');sm('n-KEY1','nx:KEY1',942,539,'KEY1');sm('n-KEY2','nx:KEY2',995,539,'KEY2');sm('t-MIX','ty:MIX',910,624,'MIX');sm('t-WIPE','ty:WIPE',973,624,'WIPE');
  const big=(p,n,x,y,t,h=3.6)=>cap(p,n,x,y,58,58,{c:'#a9abb3',hi:6,r:1.6,big:1,t,h});big('auto','auto',901,719,'AUTO');big('cut','cut',982,719,'CUT');big('black','black',1387,529,'BLACK\nTRANS',3);big('tk-key','tk:KEY1',1305,625,'KEY1',3.4);big('tk-key','tk:KEY2',1387,625,'KEY2',3.4);big('tk-dsk','tk:DSK1',1305,719,'DSK1',3.4);big('tk-dsk','tk:DSK2',1387,719,'DSK2',3.4);
  // ---- fader: curved bezel, slot, arrows and lever
  const fd=grp(P,X(1145),Y(625)),bw=mm(50),by=mm(148),bs=new T.Shape;bs.moveTo(-M(bw),-M(by-6));bs.quadraticCurveTo(-M(bw*.72),0,-M(bw),M(by-6));bs.quadraticCurveTo(0,M(by+6),M(bw),M(by-6));bs.quadraticCurveTo(M(bw*.72),0,M(bw),-M(by-6));bs.quadraticCurveTo(0,-M(by+6),-M(bw),-M(by-6));
  fd.add(k.ext(bs,M(1.2),'#0d0e0f',M(.4)));
  // the bezel is a low hill: highest in the middle
  const hill=[];for(let i=0;i<=48;i++){const t=i/48*2-1;hill.push([M(t*(by-7)),M(1+8*(1-t*t))])}hill.push([M(by-7),0],[-M(by-7),0]);
  for(const s of [-1,1]){const h=k.ext(k.shape(hill),M(8.4),'#141516',M(.5));h.applyMatrix4(new T.Matrix4().set(0,0,1,s>0?M(2):-M(10.4),1,0,0,0,0,1,0,0,0,0,0,1));fd.add(h)}
  fd.add(k.box(M(4),M(mm(250)),M(3),HOLE));k.part('fader',fd,{zoom:8});
  const lv=k.group(P,M(X(1145)),M(Y(625)),0);lv.add(k.box(M(3),M(6),M(34),'#101112'));lv.children[0].position.z=M(17);const hd=k.cyl(M(8),M(50.8),k.mat('#141516',{roughness:.3}));hd.rotation.y=Math.PI/2;k.put(lv,hd,-M(25.4),0,M(35));for(const x of [-7,7]){const r=k.cyl(M(8.25),M(.7),'#2a2c2e');r.rotation.y=Math.PI/2;k.put(lv,r,M(x),0,M(35))}
  k.part('fader',lv,{zoom:8});k.screens.push(s=>{const f=(s.fp??0)/100;lv.position.y=M(Y(625)+(f-.5)*mm(190));lv.rotation.x=(.5-f)*.5});
  for(const [y,d,n] of [[530,1,'up'],[718,-1,'dn']]){const m=k.plate([[-2.4,-3.6*d],[2.4,-3.6*d],[0,3.8*d]].map(p=>p.map(M)),M(.3),'#4a4d4f',0);at(P,m,X(1072),Y(y),.003);m.material=m.material.clone();k.part('arrow',m,{zoom:4.5});k.screens.push(s=>{const on=n=='up';m.material.emissive.set(on?'#35d24a':'#000000');m.material.color.set(on?'#5fe070':'#4a4d4f').convertSRGBToLinear()})}
  return P};
 // side profile of a panel box, points in mm as [z, y]
 const shell=(pts,col)=>{const e=k.ext(k.shape(pts.map(([z,y])=>[M(-z),M(y)])),M(402),col,.012);e.rotation.y=Math.PI/2;const g=new T.Group;k.scene.add(g);k.put(g,e,-M(201),0,0);return g};
 const feet=(p,xs,zs)=>{for(const x of xs)for(const z of zs){const f=k.face(p,'bottom',M(x),0,M(z));f.add(k.cyl(M(8),M(4),'#121314',{top:M(6)}))}};
 const label=(p,x,y,w,h)=>at(p,k.frame(M(w),M(h),.005,M(.4),M(.5),'#9a9da0'),x,y,.001);
 const line=(p,x0,x1,y,s,h=2.2,c=LT)=>{const w=s?String(s).length*h*.24+2:0,m=(x0+x1)/2;for(const [a,b] of [[x0,m-w],[m+w,x1]])if(b>a)at(p,k.box(M(b-a),M(.35),.004,c),(a+b)/2,y,.004);if(s)tx(p,s,m,y,h,{color:c})};
 const sw8=()=>{const g=new T.Group;g.add(k.box(M(21),M(5.4),M(2),'#121314'));for(let i=0;i<8;i++)k.put(g,k.box(M(1.2),M(1.8),M(.8),LT),M(-8.4+i*2.4),M(.8),M(1.2));return g};

 if(id=='xt110'){const t=16.4*Math.PI/180,sf=z=>40.8+(120.7-z)*Math.tan(t)-14.6,B='#33383e';
  const body=shell([[-120.7,0],[-120.7,72],[-113.7,sf(-113.7)+.5],[106,sf(106)+.5],[97,0]],B);k.part('case',body,{zoom:14,az:-30,el:20,at:[0,M(40),0]});feet(body,[-165,165],[-92,78]);
  const fr=k.face(body,'left',0,M(16),M(101.6));fr.rotation.x=.28;const h=[];for(let r=0;r<4;r++)for(let i=0;i<112;i++)h.push([-186+i*3.35,-2+r*3.3]);holes(fr,h,.9);k.part('vent',fr,{zoom:9,el:-4});
  for(const s of [-1,1]){const f=k.face(body,s<0?'front':'rear',s*M(201),0,0),X=z=>s<0?z:-z,q=[];for(let i=0;i<21;i++)for(let r=0;r<11;r++){const z=6+i*4,y=8+r*3.6;if(y<14+(90-z)*.36&&y<44)q.push([X(z),y])}holes(f,q,1);[[-101,18],[-101,57],[-34,18],[-34,50],[88,12]].forEach(([z,y])=>screw(f,X(z),y));k.part('vent',f,{zoom:9,az:s*80,el:8,at:[M(X(45)),M(25),0]})}
  panel(t,40.8,120.7);
  // ---- rear
  const R=k.face(null,'right',0,0,-M(120.7)),X=p=>201-(1434-p)/3.81,Y=p=>(572-p)/3.81,p=(i,o,x,y,z=5)=>{const g=grp(R,X(x),Y(y));g.add(o);k.part(i,g,{zoom:z});return g};
  const ln=k.group(R,0,M(81.6),-M(3.4));ln.rotation.x=-.33;for(const x of [118,765,1316])screw(ln,X(x),0);const ms=k.group(ln,M(X(315)),0,0);ms.add(sw8());k.part('modesw',ms,{zoom:4.5});tx(R,'MODE SW',X(319),Y(311),2.2);
  p('power',rocker(24,19.5),99,360);tx(R,'POWER',X(100),Y(309),2.4);tx(R,'OFF',X(60),Y(316),2);tx(R,'ON',X(139),Y(316),2);
  line(R,X(261),X(534),Y(333),'DC12V IN');for(const [i,x] of [[1,311],[2,482]]){const g=dsub(27,10.5,0);for(let n=0;n<3;n++){const c=grp(g,-8+n*8,0,.1);c.add(k.ring(M(2.9),M(1.6),M(1.2),GOLD));c.add(k.cyl(M(1.6),M(.4),HOLE))}p('dc'+i,g,x,370);tx(R,i,X(x),Y(343),2)}
  line(R,X(64),X(283),Y(406),'RS-422');for(const [i,x] of [[1,101],[2,245]]){p('rs'+i,dsub(19,10.8,9),x,441);tx(R,i,X(x),Y(412.5),2)}
  p('gpi',dsub(41.5,10.8,25),428,441,5.5);tx(R,'GPI IN/TALLY OUT',X(432),Y(411),2.2);p('lan',rj(),131,516);tx(R,'LAN',X(132),Y(480),2.2);
  line(R,X(177),X(344),Y(484),'GENLOCK');[197,259,320].forEach((x,i)=>p(i<2?'refin':'refout',bnc(),x,522));tx(R,'REF IN',X(201),Y(495),1.9);tx(R,'REF OUT',X(327),Y(495),1.9);
  const nut=(x,y)=>screw(R,X(x),Y(y),1.9);line(R,X(359),X(829),Y(484),'SDI INPUT');for(let i=0;i<8;i++){p('in',bnc(),380+60.7*i,522);tx(R,i+1,X(377+60.7*i),Y(495),1.9);nut(408+60.7*i,508)}
  line(R,X(600),X(835),Y(406),'SDI INPUT');[623,684,746,806].forEach((x,i)=>{p('in2',bnc(),x,446);tx(R,9+i,X(x),Y(419),1.9);nut(x+28,432)});
  for(const [y,d,n] of [[522,484,1],[446,406,5]]){line(R,X(880),X(1108),Y(d),'AUX');[901,963,1024,1084].forEach((x,i)=>{p('aux',bnc(),x,y);tx(R,n+i,X(x),Y(y-27),1.9);nut(x+28,y-14)})}
  p('hdmi',hdmi(),1166,531);tx(R,'HDMI OUT',X(1166),Y(511),1.9);nut(1165,495);nut(229,508);nut(290,508);
  const hh=[];for(let r=0;r<5;r++)for(let i=0;i<34;i++)hh.push([X(578+i*11.55),Y(337+r*11.8)]);const hf=k.group(R,0,0,0);holes(hf,hh,.95);k.part('vent',hf,{zoom:8,at:[M(X(770)),M(Y(360)),0]});label(R,X(1076),Y(361),56,14.7);
  const fan=grp(R,X(1313),Y(418));for(const [a,b] of [[28.3,24.6],[21.6,18.4]])for(let q=0;q<4;q++){const s=new T.Shape,a0=q*Math.PI/2+.08,a1=a0+Math.PI/2-.16;s.absarc(0,0,M(a),a0,a1);s.absarc(0,0,M(b),a1,a0,true);fan.add(k.ext(s,.006,HOLE,0))}for(const x of [1218,1408])for(const y of [323,513])screw(fan,(x-1313)/3.81,(418-y)/3.81);k.part('fan',fan,{zoom:6});
  [[858,410],[854,532],[57,531]].forEach(([x,y])=>screw(R,X(x),Y(y)));const ar=grp(R,-184,25);ar.add(k.rbox(M(21),M(38.5),M(1),M(3),'#3a4047',.004));screw(ar,5,13,2.4,M(1));screw(ar,5,-13,2.4,M(1));k.part('arcnet',ar,{zoom:5});
 }
 if(id=='xt100ou'){const t=6.1*Math.PI/180,yf=38.5,sf=z=>yf+(122.3-z)*Math.tan(t)-14.9,B='#33383e';
  const body=shell([[-120,0],[-120,sf(-120)+.5],[108,sf(108)+.5],[101,0]],B);k.part('case',body,{zoom:14,az:-30,el:20,at:[0,M(20),0]});feet(body,[-160,160],[-92,78]);
  panel(t,yf,122.3);
  const R=k.face(null,'right',0,0,-M(120)),X=p=>(p-527.5)/1.903,Y=p=>(299-p)/1.903,p=(i,o,x,y,z=5)=>{const g=grp(R,X(x),Y(y));g.add(o);k.part(i,g,{zoom:z});return g};
  at(R,k.box(M(402),M(.3),.004,'#16181a'),0,Y(245),0);
  for(const [i,x] of [[1,186],[2,223]]){const g=new T.Group;g.add(k.cyl(M(5.4),M(1.6),PLASTIC,{seg:6}));g.add(k.ring(M(4.6),M(3),M(4),PLASTIC));k.put(g,k.cyl(M(3),M(.4),HOLE),0,0,M(1.5));k.put(g,k.cyl(M(.9),M(2.2),ST),0,0,M(1.5));p('dc'+i,g,x,232);tx(R,i,X(x),Y(249.5),1.9)}tx(R,'DC12V IN',X(204),Y(249.5),2.1);
  for(const x of [168,240])at(R,k.cyl(M(1.4),.005,HOLE),X(x),Y(267),.001);p('power',rocker(23.5,18.4),283,276);tx(R,'POWER',X(284),Y(248),2.1);tx(R,'OFF',X(270),Y(253.6),1.7);tx(R,'ON',X(296),Y(253.6),1.7);
  p('modesw',sw8(),349,229,4.5);tx(R,'MODE SW',X(351),Y(249.5),2.1);p('tomu',rj(),396,232);tx(R,'TO MU',X(397),Y(249.5),2.1);label(R,X(380),Y(277.5),56.7,14);
  const h=[];for(const [a,b] of [[268,305],[416,560],[590,836]])for(let x=a;x<=b;x+=5.6)for(const y of [227,232.5])h.push([X(x),Y(y)]);const hf=k.group(R,0,0,0);holes(hf,h,.8);k.part('vent',hf,{zoom:9,at:[M(X(640)),M(Y(230)),0]});for(const x of [252,574,850])screw(R,X(x),Y(230),2.2)}
 if(id=='xt100'){const B='#4d545b',F0=k.mat('#120e10',{roughness:.9,metalness:0}),body=new T.Group;k.scene.add(body);k.put(body,k.box(M(430),M(88),M(212),B),0,M(44),-M(6.5));k.put(body,k.box(M(430),M(1.2),M(213),'#555c63'),0,M(87.6),-M(6.5));k.part('case',body,{zoom:16,az:-30,el:30,at:[0,M(88),0]});feet(body,[-180,180],[-85,75]);
  const X=p=>(p-546)/1.86,Y=p=>(1105-p)/1.86,Fr=k.face(null,'left',0,0,M(99.5));at(Fr,k.rbox(M(430),M(88),M(3),M(.6),F0,.01),0,44,0);const F=k.group(Fr,0,0,M(3));
  const door=grp(Fr,X(341.5),44);door.add(k.rbox(M(210),M(87),M(13),M(1.6),F0,M(1.4)));const d=k.group(door,0,0,M(13)),dx=p=>X(p)-X(341.5),dy=p=>Y(p)-44;tx(d,'FOR-A',dx(215),dy(964),6,{w:700});
  k.part('front',door,{zoom:9});for(const [i,y,c,n] of [['pled',1025,'#3a4a2c','POWER'],['alarm',1044,'#4a1a17','ALARM']]){const g=grp(d,dx(248),dy(y));g.add(k.ring(M(2.8),M(1.7),M(.6),'#5a5456'));const m=k.cyl(M(1.7),M(1),c);g.add(m);m.material=m.material.clone();k.screens.push(s=>{const on=i=='pled'?!s.off:s.alarm;m.material.emissive.set(on?(i=='pled'?'#9be36a':'#ff2a20'):'#000000')});k.part(i,g,{zoom:4.5});tx(d,n,dx(265),dy(y),2.2)}
  tx(d,'USB',dx(528),dy(1020),2.2);const us=k.face(door,'rear',M(105),M(dy(1020)),M(6.5));us.add(k.port(M(9),M(15.5)));k.put(us,k.box(M(2),M(11),M(.8),'#e9eceb'),0,0,M(.6));k.part('usb',us,{zoom:5,az:50,el:12});
  tx(F,'DIGITAL VIDEO SWITCHER',X(823),Y(961),2.3);tx(F,'HVS-XT100',X(887),Y(961),3.2);
  const h=[],q=k.group(F,0,0,0);for(let c=0;c<10;c++)for(const [r,y] of [977,1002,1027,1052,1080].entries()){if(r>2&&c<5)continue;at(q,k.rbox(M(12.2),M(12),.004,M(1),'#1c1719',0),X(559+26*c),Y(y),0);for(let i=0;i<5;i++)for(let j=0;j<(i%2?3:4);j++)h.push([X(559+26*c)-4.2+j*2.8+(i%2?1.4:0),Y(y)-4.6+i*2.3])}const hm=holes(q,h,1.15,HOLE,6);hm.position.z=.007;k.part('vent',q,{zoom:7.5,at:[M(X(680)),M(Y(1010)),0]});
  for(const [i,x] of [[1,589],[2,644]]){const g=grp(F,X(x),Y(1071));g.add(rocker(21.5,24.7,1));k.part('pw'+i,g,{zoom:5});tx(F,'POWER '+i,X(x),Y(1043),2.1)}tx(F,'ON',X(563),Y(1058),2);tx(F,'OFF',X(562),Y(1084),2);
  // sides: two fans on the left, slots on the right
  const L=k.face(body,'front',-M(215),M(44),0);for(const z of [61,144]){const g=grp(L,z-112.5,0);for(let r=0;r<4;r++)for(let n=0;n<4;n++){const s=new T.Shape,o=39-r*7,a0=n*Math.PI/2+.1,a1=a0+Math.PI/2-.2;s.absarc(0,0,M(o),a0,a1);s.absarc(0,0,M(o-3.4),a1,a0,true);g.add(k.ext(s,.006,HOLE,0))}for(const a of [-1,1])for(const b of [-1,1])screw(g,a*35.5,b*35.5,2.2);k.part('fan',g,{zoom:7,az:-75,el:8})}
  // ---- rear
  const R=k.face(null,'right',0,0,-M(112.5)),rx=p=>(p-855)/3.716,ry=p=>(494-p)/3.716,p=(i,o,x,y,z=5)=>{const g=grp(R,rx(x),ry(y));g.add(o);k.part(i,g,{zoom:z});return g},K={color:INK},nut=(x,y)=>screw(R,rx(x),ry(y),2);
  const ar=grp(R,rx(149),ry(221));ar.add(k.rbox(M(44),M(16.6),M(1),M(1.6),'#575e66',.004));screw(ar,-18.3,4.6,2.4,M(1));screw(ar,17.8,-3.4,2.4,M(1));k.part('arcnet',ar,{zoom:5});
  p('tomu',rj(),318,214);tx(R,'TO OU',rx(319),ry(244),2,K);p('lan',rj(),393,211);tx(R,'LAN',rx(392),ry(243),2,K);
  [459,518,577].forEach((x,i)=>p(i<2?'refin':'refout',bnc(),x,216));tx(R,'REF IN',rx(460),ry(190),1.8,K);tx(R,'REF OUT',rx(580),ry(190),1.8,K);line(R,rx(438),rx(598),ry(243),'GENLOCK',2,INK);nut(488,204);nut(547,204);
  for(let i=0;i<8;i++){const x=637+59.6*i;p('in',bnc(),x,216);tx(R,i+1,rx(x-4),ry(191),1.8,K);nut(x+26,203)}line(R,rx(617),rx(1074),ry(243),'SDI INPUT',2,INK);[1149,1208,1267,1327].forEach((x,i)=>{p('aux',bnc(),x,216);tx(R,i+1,rx(x-4),ry(191),1.8,K);nut(x+26,203)});line(R,rx(1127),rx(1349),ry(243),'AUX',2,INK);
  p('hdmi',hdmi(),1405,224);tx(R,'HDMI OUT',rx(1405),ry(243),2,K);nut(1405,188);
  for(const [i,x] of [[1,289],[2,430]]){p('rs'+i,dsub(19,10.8,9),x,282);tx(R,i,rx(x-4),ry(257),1.8,K)}line(R,rx(234),rx(481),ry(309),'RS-422',2,INK);p('gpi',dsub(41,10.8,25),611,282,5.5);tx(R,'GPI IN/TALLY OUT',rx(605),ry(309),2,K);label(R,rx(901.5),ry(284),56.8,14.5);
  const pp=k.group(R,0,0,0);at(pp,k.rbox(M(293),M(46.4),M(1),M(2),'#525961',.004),rx(608),ry(401.5),0);for(const x of [201,740]){at(pp,k.rbox(M(10),M(8),M(1),M(2),'#525961',.004),rx(x),ry(308),0);screw(pp,rx(x),ry(302),2.4,M(1))}for(const x of [76,1138])screw(pp,rx(x),ry(405),2.4,M(1));for(const x of [198,1016])at(pp,k.cyl(M(2.2),.004,HOLE),rx(x),ry(403),M(1.02));
  k.part('psu',pp,{zoom:9,at:[M(rx(608)),M(ry(401)),0]});
  for(const [i,x] of [[2,144],[1,1074]]){const g=grp(R,rx(x),ry(404),M(1)),Q=(w,h,c)=>[[-w/2,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2,h/2]].map(a=>a.map(M));g.add(k.plate(Q(24,36,6),M(3),PLASTIC,.01));k.put(g,k.plate(Q(17.5,28,5),M(.2),HOLE,0),0,0,M(3));for(const [a,b] of [[-2.5,7],[2,0],[-2.5,-7]])k.put(g,k.box(M(4.6),M(2),M(1.6),ST),M(a),M(b),M(3.2));k.part('ac'+i,g,{zoom:5});tx(R,'AC100-240V 50/60Hz IN',rx(x+5),ry(325),1.8,{...K,z:M(1.2)});tx(R,i,rx(x+34),ry(338),2,{...K,z:M(1.2)})}
  for(const x of [265,951]){const g=grp(R,rx(x),ry(405),M(1)),c=new T.CatmullRomCurve3([[0,-12,0],[0,-12,17],[0,-9,21.5],[0,9,21.5],[0,12,17],[0,12,0]].map(a=>new T.Vector3(...a.map(M))),false,'catmullrom',.12),m=new T.Mesh(new T.TubeGeometry(c,40,M(1.9),10),ST);g.add(m);k.part('psu',g,{zoom:7})}
  const gn=grp(R,rx(205),ry(449),M(1));gn.add(screw(gn,0,0,3.6));k.part('gnd',gn,{zoom:4.5});
  ['A','B','C'].forEach((n,i)=>{const y=[296,370,444][i],g=grp(R,rx(1333),ry(y));g.add(k.rbox(M(94),M(19.2),M(1),M(.6),'#575e66',.004));for(const x of [-43.6,42.8])screw(g,x,1.6,2.6,M(1));k.part('slot',g,{zoom:6.5});at(R,k.frame(M(4.6),M(4.6),.004,M(.3),M(.2),INK),rx(1532),ry(y-16),.001);tx(R,n,rx(1532),ry(y-16),2,K)});
  // rack brackets
  for(const s of [-1,1]){const g=new T.Group;k.scene.add(g);const f=k.shape([[-12.5,-44],[12.5,-44],[12.5,44],[-12.5,44]].map(a=>a.map(M)));for(const y of [-38,38]){const h=new T.Path;h.absellipse(M(s*3.5),M(y),M(5),M(3.4),0,Math.PI*2);f.holes.push(h)}k.put(g,k.ext(f,M(2.3),B,.004),s*M(227.5),M(44),M(97));k.put(g,k.box(M(2.3),M(88),M(60),B),s*M(216.2),M(44),M(69));k.extra('ears',g);k.part('ears',g,{az:s*28,el:12,at:[s*M(228),M(44),M(98)],n:[0,0,1]})}
 }
};
