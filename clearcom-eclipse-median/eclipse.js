/* Shared parts of the upright Eclipse HX frames (Median, Omega): CPU and interface cards, interface modules, power door and rear connector panels.
   1 unit = 20 mm. The card lenses use the same millimetres as the HX-Delta model, where the cards lie flat, turned a quarter. */
function EclipseParts(k){
 const T=k.T,U=.05,m=v=>v*U,b=BM(k,U),V=Math.PI/2,W='#f1f4f4';
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.8:.16,roughness:.75,metalness:.05,...o});
 const navy=(o={})=>mat('#2b3a50',{roughness:.72,envMapIntensity:.12,...o}),blk=(o={})=>mat('#101214',{roughness:.55,envMapIntensity:.3,...o}),nick=()=>mat('#d3cec3',{metalness:.85,roughness:.32,side:T.DoubleSide}),alu=()=>mat('#aeb3b8',{metalness:.75,roughness:.5,envMapIntensity:.55}),dark=()=>new T.MeshBasicMaterial({color:lin('#040506')}),blue=()=>mat('#7990dc',{roughness:.5,envMapIntensity:.12}),blueR=()=>mat('#3b4a98',{roughness:.5,envMapIntensity:.14}),gold=()=>mat('#e3b34a',{metalness:.8,roughness:.3}),copper=()=>mat('#c07a4a',{metalness:.8,roughness:.4});
 const lathe=(pts,mt,seg=32)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(V);return k.mesh(g,mt)};
 /* a drawing surface: places things by millimetres from the left (x) and the top (y) of a picture */
 const face=(g,x0,y0)=>{const f={g,x:x=>x-x0,y:y=>y0-y};
  f.at=(x,y,o,z=0)=>k.put(g,o,m(x-x0),m(y0-y),m(z));
  f.txt=(s,x,y,h,o={})=>{const t=k.text(s,{h:m(h*1.25),w:o.w||700,color:o.c||W,align:o.align});if(o.r)t.rotation.z=o.r;return f.at(x,y,t,o.z??.08)};
  f.bar=(x1,y1,x2,y2,c=W,z=.05,t=.35)=>{const o=k.box(m(Math.max(t,Math.abs(x2-x1))),m(Math.max(t,Math.abs(y2-y1))),m(.05),new T.MeshBasicMaterial({color:lin(c)}));o.castShadow=false;return f.at((x1+x2)/2,(y1+y2)/2,o,z)};
  f.ln=(c,z,t,...q)=>{for(let j=0;j<q.length-1;j++)f.bar(q[j][0],q[j][1],q[j+1][0],q[j+1][1],c,z,t)};
  f.plate=(x1,y1,x2,y2,d,mt,z=0,r=.4,bev=.2)=>f.at((x1+x2)/2,(y1+y2)/2,k.rbox(m(x2-x1),m(y2-y1),m(d),m(r),mt,m(bev)),z);
  /* any outline, points clockwise on the picture */
  f.pts=p=>p.map(([x,y])=>[m(x-x0),m(y0-y)]).reverse();return f};
 const holeP=(sh,x,y,w,h,r)=>{const q=new T.Path,X=m(x),Y=m(y),a=m(w/2),c=m(h/2),t=Math.min(m(r),a,c);q.moveTo(X-a+t,Y-c);q.absarc(X-a+t,Y-c+t,t,-V,Math.PI,true);q.absarc(X-a+t,Y+c-t,t,Math.PI,V,true);q.absarc(X+a-t,Y+c-t,t,V,0,true);q.absarc(X+a-t,Y-c+t,t,0,-V,true);q.closePath();sh.holes.push(q)};
 const P=(id,o,z=5,x={})=>k.part(id,o,{n:[0,0,1],zoom:z<6?z*1.8:z,...x});
 const cut=(o,w,h,z,a=0)=>{const q=k.box(m(w),m(h),m(.2),dark());q.rotation.z=a;q.position.z=m(z);q.castShadow=false;o.add(q)};
 /* screws */
 const cross=(r,mt,a=.35)=>{const g=new T.Group;g.add(lathe([[r,0],[r*.96,.5],[r*.55,1],[0,1.05]],mt,24));cut(g,r*1.1,r*.24,1,a);cut(g,r*1.1,r*.24,1,a+V);return g};
 const slotS=(r,h,a=.35,mt=nick())=>{const w=36,g=new T.Group,z=k.shape([...Array(w*2)].map((_,j)=>{const t=j/w*Math.PI,q=j%2?r:r*.965;return [m(Math.cos(t)*q),m(Math.sin(t)*q)]}));g.add(k.ext(z,m(h),mt,m(.35)));cut(g,r*1.6,r*.2,h,a);return g};
 /* the bright module screw with a flat side left and right */
 const modS=a=>{const g=new T.Group,o=lathe([[3.8,0],[3.8,2],[3.5,2.5],[2.8,2.5],[2.7,2.1],[2.4,2.1],[2.3,3],[0,3.05]],mat('#e2ded6',{metalness:.55,roughness:.35,side:T.DoubleSide}),32);o.scale.x=.93;g.add(o);cut(g,4.2,.75,3,a);return g};
 const led=(r,c,off)=>{const o=lathe([[r,0],[r*.98,r*.35],[r*.7,r*.8],[0,r]],mat(off||c,{roughness:.3,envMapIntensity:.35}),18),g=new T.Group;g.add(lathe([[r+.7,0],[r+.7,.12],[r,.12]],blk(),24));g.add(o);
  const c0=o.material.color.clone().multiplyScalar(off?1:.5);o.material.color.copy(c0);g.watch=get=>{const q=o.material,c1=lin(c);k.screens.push(s=>{const l=get(s);q.color.copy(l?c1:c0);q.emissive.copy(l?c1:lin('#000')).multiplyScalar(l?.9:0)});return g};return g};

 /* ---- cards ---- */
 const smoke=()=>new T.MeshPhysicalMaterial({color:lin('#15191d').multiplyScalar(.55),roughness:.22,metalness:.1,envMapIntensity:.45,clearcoat:.6,clearcoatRoughness:.2});
 const LZ=6,LT=LZ-.04,GR='#35e05a',RD='#ff2a1c',AM='#ffb31a',YL='#ffd21c',on=s=>s.cards==null?0:1;
 const lensPts=[[201.3,8.4],[206,7.7],[212,6.9],[220,6.25],[351,6.25],[359,6.9],[366,7.8],[372.3,8.4]];
 /* kind: cpu, mvx, eque, madi, ivc, lmc or null for a card without texts. The group's centre is the middle of the card. */
 const card=(kind,cpu,sh=2.2)=>{const G=new T.Group,g=new T.Group;g.rotation.z=-V;G.add(g);const X=x=>m(x-286.9),Y=y=>m(13.3-y),add=(o,z,to=g)=>{o.position.z=m(z);to.add(o);return o};
  for(const [a,c] of [[168.5,190.3],[192,381.7],[383.2,405.3]]){const o=add(k.rbox(m(c-a),m(19.6),m(1.2),m(.8),navy(),m(.2)),-4);o.position.x=X((a+c)/2)}
  const body=new T.Group;g.add(body);add(k.ext(k.shape(lensPts.concat(lensPts.slice().reverse().map(([x,y])=>[x,26.6-y])).map(([x,y])=>[X(x),Y(y)]).reverse()),m(LZ+3),smoke(),m(1)),-3,body);P(kind||'spare',body,8);
  const lv=new T.Group;for(const s of [1,-1]){const pts=[[167.2,6.2],[185,6.7],[200.3,7.8],[201.4,8.8],[201.4,17.8],[200.3,18.8],[185,19.9],[167.2,20.5]].map(([x,y])=>[X(s>0?x:573.8-x),Y(y)]);if(s>0)pts.reverse();add(k.ext(k.shape(pts),m(13),blue(),m(1.2)),-1,lv);
   /* the lever sits on a dark hinge block */const h=add(k.rbox(m(22),m(17),m(5),m(.8),navy(),m(.3)),-3.4,lv);h.position.x=X(s>0?181:392.8)}g.add(lv);P('levers',lv,8);
  /* p: millimetres of the lens photo, q: millimetres across */
  const cx=p=>X(218.4+(p-208.7)*1.0358+sh),cy=q=>m(q*1.04)/* q counts to the right on the upright card */,put=(p,q,o,z=0)=>k.put(g,o,cx(p),cy(q),m(LT+z));
  const t=(s,p,q=0,h=1.6)=>{const o=k.text(s,{h:m(h*1.25),w:700,color:W});o.rotation.z=V;put(p,q,o,.12)},bar=(p0,q0,p1,q1)=>{const o=k.box(Math.max(m(.35),Math.abs(cx(p1)-cx(p0))),Math.max(m(.35),Math.abs(cy(q1)-cy(q0))),m(.05),new T.MeshBasicMaterial({color:lin(W)}));o.castShadow=false;put((p0+p1)/2,(q0+q1)/2,o,.06)};
  const glow=(id,p,q,c,get)=>{const o=k.mesh(new T.CircleGeometry(m(1.45),24),new T.MeshBasicMaterial({color:lin('#20272a')}));o.castShadow=false;const w=new T.Group;w.add(o);put(p,q,w,.05);P(id,w,3);const M=o.material;k.screens.push(s=>{const l=get(s);M.color.copy(l?lin(typeof l=='string'?l:c):lin('#20272a'))})};
  {const r=new T.Group;r.add(lathe([[2.4,0],[2.3,.35],[1.6,.4],[1.45,-1]],nick(),28));r.add(lathe([[1.4,-.2],[0,-.2]],mat('#8a8d8e',{metalness:.6,roughness:.5}),20));put(208.7,0,r);if(kind)P(kind=='cpu'?'cpureset':'cardreset',r,3.5,{press:1})}
  if(!kind)return G;t('RESET',204.1);
  if(kind=='cpu'){const M=s=>s.cards?.master===cpu&&!s.cards.boot;t('+5V',214.8);t('+3.3V',219.8);bar(217.3,-2.2,217.3,2.3);glow('cpupwr',214.8,5.3,GR,on);glow('cpupwr',219.8,5.3,GR,on);
   {const d=new T.Group,o=k.box(m(16.6),m(11),m(.06),mat('#3a3730',{roughness:.5}));o.castShadow=false;d.add(o);for(let c=0;c<7;c++)for(let r=0;r<5;r++){const q=k.mesh(new T.CircleGeometry(m(.92),16),new T.MeshBasicMaterial({color:lin('#4b473d')}));q.castShadow=false;k.put(d,q,m((c-3)*2.33),m((2-r)*2.1),m(.06));k.screens.push(s=>{const x=M(s)&&s.cards.dots;q.material.color.copy(lin(x&&x[c]?.[4-r]=='1'?RD:'#4b473d'))})}k.put(g,d,X(246.3+sh),0,m(LT));P('dots',d,3.5)}
   const sep=[252,257.3,262.9,268.3,274,279.6];[['OK',249.3,M],['IPC',254.7,s=>s.cards&&s.cards.two],['MASTER',260.2,s=>s.cards?.master===cpu],['LAN A',265.3,s=>s.cards?.lanA],['LAN B',271,s=>s.cards?.lanB],['IN\nSYNC',276.4,s=>s.cards?.sync],['S1',282,M]].forEach(([n,p,f],j)=>{t(n,p,0,1.55);glow('cpustat',p,j==5?-4.6:n=='MASTER'?6.4:5.6,GR,f);if(j<6)bar(sep[j],-2.4,sep[j],2.4)});
   [['config','CONFIG',299,305],['eng','ENG',315.4,321.4],['fullreset','FULL\nRESET',331.5,339.3]].forEach(([id,n,p,q])=>{const w=new T.Group;w.add(lathe([[4.1,0],[4.05,.7],[3.6,.9],[3.3,.8],[3.1,-.5]],mat('#b9bdc2',{metalness:.9,roughness:.2,side:T.DoubleSide}),40));w.add(lathe([[2.6,-.5],[2.6,1.8],[2.35,2.2],[0,2.3]],mat('#7f9cf0',{roughness:.4}),32));put(p,0,w);P(id,w,3.5,{press:1});t(n,q)})}
  if(kind=='madi'){t('+3.3V',219.8);glow('madil',214.7,-.5,GR,on);t('LOCK',245.4);t('VID',250.4,-3.6);t('WRD',250.4,3.6);glow('madil',255.7,-2.6,GR,s=>on(s)&&s.cards.madi!='none');glow('madil',255.7,2.6,GR,()=>0);bar(261,-2.8,261,2.8);t('Fs',266.6);
   [['44.1',271.8],['48',277.1],['96',282.4]].forEach(([n,p],j)=>{t(n,p,3.6);glow('madil',p,-2.2,GR,s=>on(s)&&j==1)});bar(288.3,-3.2,288.3,3.2);t('CHANNELS',293.7);[['32',299],['56',304.3],['64',309.8]].forEach(([n,p],j)=>{t(n,p,3.6);glow('madil',p-.4,-2.2,GR,s=>on(s)&&j==2)});
   t('ERROR',335.5);bar(337.7,-3.6,337.7,3.8);glow('madil',340.2,3.6,RD,s=>s.cards?.madi=='none');glow('madil',340.2,-1.6,GR,s=>on(s)&&s.cards.madi!='none');t('ACTIVE',345.6);t('E-MADI',350.2)}
  if(kind=='eque'||kind=='ivc'||kind=='lmc'){const id=kind+'l';if(kind=='lmc')[['+12V',214.4],['+5V',219.2],['+3.3V',224]].forEach(([n,p],j)=>{t(n,p);glow(id,p,5.2,GR,on);if(j<2)bar(p+2.4,-2.4,p+2.4,2.4)});else{t('+3.3V',216.2);glow(id,221,.6,GR,on)}
   t('STATUS',244.6);[['1','2',247.4,250.4],['3','4',259.4,255.4],['5','6',269.2,271.7],['7','8',281,276.9]].forEach(([a,c,p,l],j)=>{t(a,p,-2.4);t(c,p,2.4);for(const q of [0,1])glow(id,l,q?3.2:-1.7,YL,s=>kind=='eque'&&on(s)&&j*2+q<(s.cards.que||0))});
   t('LAN\nDATA',333.8);bar(337.6,-3.8,337.6,3.4);glow(id,340.4,3.2,GR,s=>kind!='eque'&&on(s));glow(id,340.4,-1.4,AM,s=>kind!='eque'&&on(s));t('LINK',345.6,.9);t({eque:'E-Que',ivc:'IVC-32',lmc:'LMC-64'}[kind],350.2);if(kind=='ivc')t('I.V.Core',233.6,0,1.7)}
  if(kind=='mvx'){const n0=cpu;[['+12V',216.6],['-12V',221.4],['+5V',226],['+3.3V',230.6]].forEach(([n,p],j)=>{t(n,p);glow('mvxl',p+.2,5.2,GR,on);if(j<3)bar([218.9,223.6,228.4][j],-2.4,[218.9,223.6,228.4][j],2.4)});t('ACT | VOX',245.3,0,1.8);
   for(let n=0;n<16;n++){const p=250.4+n*5.35;t(String(n+1),p,0,1.55);glow('mvxl',p,-5,YL,s=>on(s)&&n0==0&&n<(s.cards.mvx||0));glow('mvxl',p,5,GR,s=>n0==0&&s.cards?.vox===n);if(n<15)bar(p+2.7,-2.5,p+2.7,2.5)}
   t('STATUS',335.6);bar(337.8,-3.5,337.8,3.5);glow('mvxl',340.4,5,RD,()=>0);glow('mvxl',340.4,0,GR,on);t('FRAME\nDATA',346.9)}
  return G};

 /* ---- interface modules, upright. Pixel positions come from Clear-Com's front photo; the screw is the anchor. ---- */
 const knob=(f,id,x,y,a=0)=>{const g=new T.Group,n=30,sh=k.shape([...Array(n*2)].map((_,j)=>{const t=j/n*Math.PI,r=j%2?3:2.7;return [m(Math.cos(t)*r),m(Math.sin(t)*r)]}));g.add(k.ext(sh,m(2.4),blk(),m(.2)));const q=k.box(m(4.4),m(.7),m(.2),mat('#4a5054'));q.rotation.z=V+a;q.position.z=m(2.4);g.add(q);f.at(x,y,g,.6);P(id,g,4)};
 const tick=(f,x,y,r,t)=>{const l=k.box(m(1.1),m(.3),m(.04),new T.MeshBasicMaterial({color:lin(W)}));l.castShadow=false;l.rotation.z=t;f.at(x+Math.cos(t)*r,y-Math.sin(t)*r,l,.65)};
 const button=(r,h,mt)=>lathe([[r,0],[r,h-.4],[r-.3,h],[0,h]],mt,32);
 const module=(f,o)=>{/* o: {id,x0,x1,y0,y1,sx:[screw px x,y],screw:[mm x,top,bottom],strip:[px],lower} */const X=p=>o.screw[0]+(p-o.sx[0])/10.57*.96,Y=p=>o.screw[1]+(p-o.sx[1])/10.7*.99;
  const pl=f.plate(o.x0,o.y0,o.x1,o.y1,2,navy(),-1.4,.3,.15);if(o.id)P(o.id+'mod',pl,9);else P('modblank',pl,9);
  f.at(o.screw[0],o.screw[1],modS(o.id?.9:2.2),.6);f.at(o.screw[0],o.screw[2],modS(o.id?.5:1.4),.6);if(!o.id)return;
  if(o.id){/* the handle with the label strip */const g=new T.Group,w=o.x1-o.x0,yc=(o.strip[0]+o.strip[1])/2;g.add(k.rbox(m(w-3),m(8),m(9),m(.5),mat('#aab4ae',{roughness:.5}),m(.2)));const c=k.rbox(m(w),m(15.8),m(1.4),m(.4),mat('#b3bdb8',{roughness:.5}),m(.2));c.position.z=m(9);g.add(c);const s=k.rbox(m(w-.8),m(13),m(.5),m(.2),mat('#f4f5f4',{roughness:.7}),m(.05));s.position.z=m(10.4);g.add(s);f.at((o.x0+o.x1)/2,Y(yc),g,.5);P(o.id+'mod',g,9)}
  const t=(s,x,y,h=1.75,q={})=>f.txt(s,X(x),Y(y),h,{z:.7,...q}),L=(id,x,y,r,c,off)=>{const g=led(r,c,off);f.at(X(x),Y(y),g,.6);P(id,g,3)},ln=(...q)=>f.ln(W,.66,.3,...q.map(([x,y])=>[X(x),Y(y)]));
  return {X,Y,t,L,ln,f}};
 const FOR=(f,o)=>{const q=module(f,{...o,id:'for',strip:[1212,1385]}),{X,Y,t,L}=q;t('FOR-22',259,118,3.6);
  [[304,348,434,560,490,612,435],[742,784,873,993,925,1047,871]].forEach(([r,rl,s,v,st,vt,sl])=>{t('Relay',140,r,1.9);L('forrelay',126,rl,1.5,'#d7a51c');knob(f,'forsend',X(147),Y(s),-.3);knob(f,'forrecv',X(147),Y(v),0);for(const y of [s,v])for(const a of [0,.79,V,2.36,Math.PI,3.93,5.5])tick(f,X(147),Y(y),4.3,a);t('Send',143,st,1.75);t('Recv',145,vt,1.75);L('forlevel',306,sl,2.6,'#cfd0cc','#cfd0cc');t('Send\nLevel',308,sl+72,1.7)})};
 const TEL=(f,o)=>{const q=module(f,{...o,id:'tel',strip:[1214,1385]}),{X,Y,t,L,ln}=q;t('TEL-14',1020,118,3.6);t('TELEPHONE INTERFACE',963,174,1.65);t('Line A',897,284,1.6);t('Line B',1040,284,1.6);
  for(const [xl,xk,xb,xg,s] of [[899,903,901,888,-1],[1038,1034,1041,1058,1]]){L('telring',xl,353,2.6,'#cfd0cc','#cfd0cc');const h=lathe([[4.3,0],[4.3,2.2],[3.9,3],[3.3,3],[3,2.7],[0,2.6]],blk({roughness:.35}),36);f.at(X(xl),Y(455),h,.6);P('telhook',h,4,{press:1});L('telsend',xl+2,558,2.6,'#cfd0cc','#cfd0cc');
   knob(f,'telsvol',X(xk),Y(657),-.2);knob(f,'telrvol',X(xk),Y(774),.5);for(const y of [657,774]){t('−',xk-17,y-41,1.7);t('+',xk+26,y-41,1.7);for(const a of [V,3.93,5.5])tick(f,X(xk+3),Y(y),a==V?4.1:4.7,a)}
   L('telgainl',xg,856,1.55,'#d7a51c');L('telgainl',xg,991,1.55,'#2f9d58');L('telansl',xg,1059,1.55,'#2f9d58');for(const [y,id] of [[926,'telgain'],[1130,'telans']]){const w=button(1.9,2.6,mat('#f4f4f0'));f.at(X(xb),Y(y),w,.6);P(id,w,3.5,{press:1})}
   const e=s<0?817:1119,i=e-s*36;ln([i,353],[e,353],[e,455],[i+s*10,455]);ln([i,853],[e,853],[e,990],[i,990]);ln([e,923],[e-s*48,923]);ln([i,1054],[e,1054],[e,1123],[i-s*12,1123])}
  for(const [s,y,h] of [['Hook',457,1.45],['Send\nLevel',557,1.5],['Send\nVolume',660,1.4],['Receive\nVolume',774,1.4],['Adjustable',856,1.6],['Auto\nGain',922,1.6],['Fixed',990,1.6],['On',1057,1.6],['Auto\nAnswer',1125,1.6]])t(s,970,y,h);t('(Hold Auto Answer to start\nAuto Nulling Process)',966,1182,1.45)};
 const GPI=(f,o)=>{const q=module(f,{...o,id:'gpi',strip:[1172,1342]}),{X,Y,t,L}=q;t('GPI-6',678,68,3.6);t('INPUT MODULE',602,124,1.8);t('Active',512,378,1.75);t('Test',676,378,1.75);for(let n=0;n<6;n++){const y=431+n*106.4;L('gpil',521+n*.6,y,1.6,'#2f9d58');t(String(n+1),599,y,1.8);const w=button(2.7,3,blk());f.at(X(672+n*.7),Y(y),w,.6);P('gpitest',w,3.5,{press:1})}L('gpionl',525,1068,1.6,'#d7a51c');t('On-Line',622,1070,1.75)};
 const AES=(f,o)=>{const q=module(f,{...o,id:'aes',strip:[1164,1335]}),{X,Y,t,L}=q;t('AES-6',1443,72,3.6);L('aespwr',1262,230,1.6,'#2fbd68');L('aesstat',1262,283,1.6,'#2fbd68');t('Power',1330,231,1.75);t('Status',1329,285,1.75);
  for(let r=0;r<3;r++){const y=[428,491,555][r];L('aesport',1236,y,1.5,'#f2dc1c');L('aesport',1290,y,1.5,'#f2dc1c');t(String(r*2+1),1324,y,1.75);t(String(r*2+2),1352,y,1.75)}t('Port\nActive',1424,493,1.75);
  {const g=new T.Group;g.add(k.rbox(m(9.8),m(11.6),m(1.6),m(.2),mat('#e2453f',{roughness:.5}),m(.1)));const z=face(g,0,0);for(let n=0;n<4;n++){const y=-3.7+n*2.45;z.txt(String(n+1),-3.4,y,1.4,{z:1.7,r:-V});const s=k.box(m(3.2),m(1.3),m(.1),mat('#b22f2b'));s.castShadow=false;z.at(-.3,y,s,1.62);const h=k.box(m(1.5),m(1.1),m(.7),mat('#f3f2ee'));z.at(.5,y,h,1.9)}z.txt('ON',3.3,-2.6,1.4,{z:1.7,r:-V});z.txt('DIP',3.3,2.7,1.4,{z:1.7,r:-V});f.at(X(1262),Y(705),g,.6);P('aesdip',g,4)}
  for(const [s,x,y] of [['- 1 Mono/Stereo',1425,665],['- 3',1347,692],['- 5',1347,719],['- Mode',1372,746]])t(s,x,y,1.65);
  {const g=lathe([[2.9,0],[2.9,.5],[2.3,.7],[1.7,.7],[1.6,-3]],nick(),32);const c=k.cyl(m(1.6),m(.2),dark());c.position.z=-m(1.2);g.add(c);f.at(X(1248),Y(853),g,.6);P('aespc',g,3.5)}t('PC',1311,855,1.75);{const g=lathe([[1.6,.02],[0,.02]],dark(),24);f.at(X(1254),Y(990),g,.65);P('aesreset',g,3)}t('Reset',1317,992,1.75)};

 /* ---- the power door on the right. f: front face; x0 is the left edge of the door on that picture ---- */
 const door=(f,x0)=>{const X=x=>x-367.4+x0,q=(p,d,z,id,bev=.5)=>{const o=k.ext(k.shape(f.pts(p.map(([x,y])=>[X(x),y]))),m(d),navy(),m(bev));o.position.z=m(z);f.g.add(o);if(id)P(id,o,9);return o};
  q([[368.4,39.6],[461,39.6],[461,228],[368.4,228]],10,-1,'door');
  /* two power supplies with a sloping front edge */
  for(const [a,c] of [[367.9,415.2],[416.4,461.6]]){q([[a,13],[c,13],[c,37.4],[a,37.4]],12,-1,'psu',1.2)}
  q([[367.6,230.2],[462,230.2],[462,253],[459,254.6],[415,254.6],[367.6,254.6]],12.5,-1,'door',1.4);
  f.txt('PSU 1',X(384.4),16,2,{z:11.15});f.txt('PSU 2',X(427.8),16,2,{z:11.15});for(const x of [381.8,386.3,425.8,430.3]){const g=led(1.6,'#8d9296','#5b6268');f.at(X(x),20,g,11.1);P('psul',g,3.5)}
  /* plain disc where the maker's emblem sits */
  {const g=lathe([[10,0],[10,.5],[9.6,.8],[0,.8]],mat('#5b66b8',{roughness:.4}),48);f.at(X(416),82,g,9)}
  f.txt('Eclipse HX',X(416.5),119.5,5.4,{z:9.1});f.txt('PUSH TO OPEN',X(385),249,2.1,{z:11.7});for(const y of [130.2,150.4])f.bar(X(368.4),y,X(461),y,'#131b26',9.02,.4);
  /* window with the alarm lights */
  {const g=new T.Group;g.add(k.rbox(m(77.6),m(18.4),m(.5),m(.3),mat('#1c2027',{roughness:.4}),m(.1)));const l=k.box(m(76),m(16.8),m(.2),new T.MeshPhysicalMaterial({color:lin('#120c0c').multiplyScalar(.7),roughness:.2,envMapIntensity:.4,clearcoat:.6}));l.position.z=m(.5);g.add(l);f.at(X(415.2),140.2,g,8.9);P('window',g,6)}
  const LX=[386,391.3,396.6,401.9,407.2,412.5,417.8,425.5,430.8,436.1,441.4],A=[['alarm','al'],['extalarm','ext'],['temp','ot'],['fanfail','ff'],['psufail','p1'],['psufail','p2'],['fanon','fo'],['volts','v12'],['volts','v5'],['volts','v33'],['volts','vm']];
  A.forEach(([id,key],i)=>{const o=k.mesh(new T.CircleGeometry(m(1.35),24),new T.MeshBasicMaterial({color:lin('#2a2323')}));o.castShadow=false;const g=new T.Group;g.add(o);f.at(X(LX[i]),138,g,9.58);P(id,g,3);k.screens.push(s=>o.material.color.copy(lin(s.alarm?.lit?.includes(key)?(i>6?'#2fd866':'#ff2a1c'):'#2a2323')))});
  {const g=button(1.4,.5,mat('#b9bdc0'));f.at(X(446.8),138,g,9.55);P('almreset',g,3,{press:1})}
  for(const [i,s] of [[1,'EXT ALARM'],[3,'FAN FAIL'],[5,'PSU2 FAIL'],[7,'+12V'],[9,'+3.3V']]){f.bar(X(LX[i]),140.6,X(LX[i]),141.8,'#8d9296',9.6,.2);f.txt(s,X(LX[i]),143.8,1.1,{z:9.62,c:'#b9bec2'})}f.bar(X(446.8),140.6,X(446.8),141.8,'#8d9296',9.6,.2);f.txt('RESET',X(446.8),143.8,1.1,{z:9.62,c:'#b9bec2'});
  /* the ventilation shield: 22 dark slots inside a curved outline */
  {const g=new T.Group,hw=y=>{const t=(y-160.5)/54.5;return 25.5*Math.pow(Math.max(0,1-Math.pow(t,3.1)),.62)+(t>.9?1.5:0)};for(let n=0;n<22;n++){const y=160.5+n*2.57,w=Math.max(6.5,hw(y));const o=k.box(m(w*2),m(1.15),m(.12),dark());o.castShadow=false;k.put(g,o,m(X(415.5)-f.g.userData.x0),m(f.g.userData.y0-y),m(9.02));const e=k.box(m(w*2),m(.3),m(.25),navy());k.put(g,e,m(X(415.5)-f.g.userData.x0),m(f.g.userData.y0-y+.75),m(9.05))}f.g.add(g);P('grille',g,8)}};

 /* ---- rear connector panels ---- */
 const PC=['#4a5fd8','#7a3fb0','#c8354f','#27b3a4'];
 const lever=(f,x0,x1,top)=>{const g=new T.Group,c=(x0+x1)/2,Y=v=>top?v:265.3-v,p=[[x0,5.4],[x1,5.4],[x1,18],[x1-1.6,19.8],[x0+1.6,19.8],[x0,18]],o=f.pts(p.map(([x,y])=>[x,Y(y)]));const sh=k.shape(top?o:o.slice().reverse());const h=new T.Path,r=4.8,cy=Y(8.6);h.absarc(m(f.x(c)),m(f.y(cy)),m(r),0,Math.PI*2,true);sh.holes.push(h);const e=k.ext(sh,m(6),blueR(),m(.5));e.position.z=m(.5);g.add(e);const z=k.rbox(m(x1-x0-.6),m(5),m(9),m(.5),navy(),m(.3));z.position.set(m(f.x(c)),m(f.y(Y(3))),m(-1));g.add(z);const s=slotS(4.2,2.6,-1.25,mat('#9a9c9c',{metalness:.8,roughness:.35}));s.position.set(m(f.x(c)),m(f.y(cy)),m(.6));g.add(s);f.g.add(g);return g};
 const jackY=n=>(n<8?23+n*13.55:135.6+(n-8)*13.55)+6.15;
 const mvxRear=(f,x0,x1,l0,l1)=>{const c=(x0+x1)/2,pl=f.plate(x0,19.6,x1,245.6,2,navy(),-1.4,.3,.1);P('mvxrear',pl,9);for(const t of [1,0])P('mvxrear',lever(f,l0,l1,t),9);
  for(let n=0;n<16;n++){const j=b.rj45(12.3,11.3,{led:false}),g=new T.Group;j.rotation.z=-V;g.add(j);f.at(c,jackY(n),g,.6);P('mvxrear',g,6);for(const s of [-1,1])f.bar(c+s*6.5,jackY(n)-5.9,c+s*6.5,jackY(n)+5.9,PC[n%4],.7,.6)}};
 const blankRear=(f,x0,x1,y0=5,y1=260.8)=>{const c=3,o=k.ext(k.shape(f.pts([[x0+c,y0],[x1-c,y0],[x1,y0+c],[x1,y1-c],[x1-c,y1],[x0+c,y1],[x0,y1-c],[x0,y0+c]])),m(2),navy(),m(.2));o.position.z=-m(1.4);f.g.add(o);P('slots',o,9);for(const y of [11.6,256.7])f.at((x0+x1)/2,y,slotS(5.2,3.4,-1.2),.6);for(let n=0;n<16;n++)for(const x of [x0+2.6,x1-2.8])f.bar(x,jackY(n)-5.8,x,jackY(n)+5.8,PC[n%4],.65,.65)};
 const dsub=(w,n,male)=>{const g=new T.Group,h=9.4,tr=(w,h,e)=>k.shape([[-w/2,h/2],[-w/2+e,-h/2],[w/2-e,-h/2],[w/2,h/2]].map(p=>p.map(m)));g.add(k.ext(tr(w,h,1.6),m(5.4),mat('#d3cec3',{metalness:.85,roughness:.3}),m(.7)));k.put(g,k.ext(tr(w-3.2,6.6,1.2),m(.2),male?dark():mat('#24272a',{roughness:.6}),0),0,0,m(5.35));
  const a=Math.ceil(n/2),pi=2.77;for(let j=0;j<n;j++){const t=j<a;k.put(g,k.cyl(m(male?.5:.62),m(male?.9:.1),male?gold():dark(),{seg:12}),m(t?(j-(a-1)/2)*pi:(j-a-(n-a-1)/2)*pi),m(t?1.42:-1.42),m(5.5))}for(const s of [-1,1]){k.put(g,k.cyl(m(2.5),m(4.6),nick(),{seg:6}),m(s*(w/2+3.7)),0,0);k.put(g,k.cyl(m(1.2),m(.1),dark(),{seg:16}),m(s*(w/2+3.7)),0,m(4.6))}g.rotation.z=V;const G=new T.Group;G.add(g);return G};
 /* x0: left edge of the panel (236 on the Median drawing) */
 const cpuRear=(f,x0)=>{const X=x=>x-236+x0,CY='#28d3dc',pl=f.plate(X(236),19.6,X(274),245.6,2,navy(),-1.4,.3,.1);P('cpurear',pl,9);for(const t of [1,0])for(const [a,c] of [[235.2,254.6],[255.4,274.8]])P('cpurear',lever(f,X(a),X(c),t),9);
  const D=(id,x,y,...a)=>{const g=dsub(...a);f.at(X(x),y,g,.6);P(id,g,4.5)};D('rs232',246.5,91,17.4,9,0);D('alarmio',261.7,91,17.4,9,0);D('gpout',246.5,139.4,38.6,25,1);D('gpin',261.7,139.4,38.6,25,0);
  const J=(id,y,lan)=>{const g=new T.Group,j=b.rj45(16.4,13,{led:false});g.add(j);if(lan)for(const [q,c] of [[-4.9,'#e0b51f'],[4.9,'#3fa86a']])k.put(g,k.box(m(4),m(2),m(.4),mat(c,{roughness:.35})),m(q),m(5.1),m(2.05));g.rotation.z=lan?V:-V;const w=new T.Group;w.add(g);f.at(X(261.4),y,w,.6);P(id,w,4.5);const l=(...q)=>f.ln(CY,.66,.4,...q.map(([x,y])=>[X(x),y]));l([262,y-9.7],[253.4,y-9.7],[253.4,y+9.7],[262,y+9.7]);l([253.4,y],[251.6,y])};
  J('gpirly',61.4,0);J('lan1',180.2,1);J('lan2',201.1,1);const t=(s,x,y,h=2.05)=>f.txt(s,X(x),y,h,{z:.7}),l=(...q)=>f.ln(CY,.66,.4,...q.map(([x,y])=>[X(x),y]));
  t('GPI / RLY\nINTERFACE',245.2,61.4,1.75);t('LAN1',248,180.2);t('LAN2',248,201.1);t('RS-232',246.5,109.2,1.9);t('ALARM\nI/O',262.4,110,1.8);t('GP-OUT',246.4,168.2,1.9);t('GP-IN',262.4,168.2,1.9);
  for(const x of [0,15.2]){l([245.6+x,78.4],[240.4+x,78.4],[240.4+x,103.6],[245.6+x,103.6]);l([240.4+x,91],[238.8+x,91],[238.8+x,109],[241+x,109]);l([245.6+x,116.2],[240.4+x,116.2],[240.4+x,162.8],[245.6+x,162.8]);l([240.4+x,139.4],[238.8+x,139.4],[238.8+x,168],[241+x,168])}};
 /* mains inlet with fuse drawer, hexagon studs and the wire cable clip */
 const inlet=(f,x,y,id,clip=1)=>{const g=new T.Group,fl=k.shape([[-13,-17],[13,-17],[22,0],[13,17],[-13,17],[-22,0]].map(([a,c])=>[m(a),m(c)]));g.add(k.ext(fl,m(2.4),mat('#b6b8b8',{metalness:.7,roughness:.4}),m(.5)));k.put(g,k.rbox(m(27),m(30),m(4),m(3),blk(),m(.6)),0,m(.2),m(1));
  k.put(g,k.ext(k.shape([[-12,-3.6],[12,-3.6],[12,8.4],[7.6,13],[-7.6,13],[-12,8.4]].map(([a,c])=>[m(a),m(c)])),m(.15),dark(),0),0,0,m(5));for(const [a,c] of [[-5,2.4],[0,6.9],[5,2.4]]){const q=lathe([[1.7,0],[1.7,2],[1.2,2.6],[0,2.7]],nick(),20);k.put(g,q,m(a),m(c),m(5.05))}
  k.put(g,k.rbox(m(22),m(9.6),m(1),m(.8),blk({roughness:.4}),m(.2)),0,-m(9.8),m(4.7));f.at(x,y,g,.6);P(id,g,5);
  for(const s of [-1,1]){const h=k.cyl(m(3.4),m(4),nick(),{seg:6});k.put(g,h,m(s*18.7),0,m(2.4))}
  if(!clip)return;const c=new T.CatmullRomCurve3([[-18.7,-1],[-15.8,-6],[-15.4,-20],[-14.6,-32],[-11,-35.5],[0,-34.6],[11,-35.5],[14.6,-32],[15.4,-20],[15.8,-6],[18.7,-1]].map(([a,q],i)=>new T.Vector3(m(a),m(q),m(i%10?8.5:6.4))),false,'centripetal');const w=k.mesh(new T.TubeGeometry(c,90,m(.75),10),nick()),G=new T.Group;G.add(w);f.at(x,y,G,.6);P('clip',G,6)};
 /* ---- case: CW wide, D deep. bright: bare metal strip behind the rack ears ---- */
 const housing=(CW,D,HY,bright)=>{const nb=()=>navy({polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}),L=D-4,box=(w,h,d,x,y,z,mt)=>k.put(k.scene,k.box(m(w),m(h),m(d),mt||nb()),m(x),m(y),m(z));
 box(CW,1.6,L,0,-HY+1,-3-L/2);for(const s of [1,-1])box(1.6,262,L,s*(CW/2-.8),0,-3-L/2);box(CW-8,258,1,0,0,-D+14,dark());
 /* top with rows of round holes in three areas */
 {const q=5,w=CW,cv=document.createElement('canvas');cv.width=w*q;cv.height=L*q;const g=cv.getContext('2d');g.fillStyle='#04070b';for(const [a,c] of [[14,140],[158,262],[280,392]])for(let y=a,r=0;y<c;y+=4.3,r++)for(let x=12+(r%2)*2.5;x<w-10;x+=5){g.beginPath();g.arc(x*q,y*q,1.55*q,0,7);g.fill()}
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;box(CW,1.6,L,0,HY-1.2,-3-L/2);const o=new T.Mesh(new T.PlaneGeometry(m(w),m(L)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false})),G=new T.Group;G.rotation.x=-V;G.add(o);k.scene.add(G);G.position.set(0,m(HY-.32),-m(3+L/2));k.part('top',G,{n:[0,0,1],zoom:22});
  for(const z of [10,150,270,398])for(const x of [-195,0,195]){const s=new T.Group;s.add(cross(3,blk()));s.rotation.x=-V;k.put(k.scene,s,m(x),m(HY-.35),-m(z+(x?0:0)))}}
 /* side flanges behind the rear panels, and side screws */
 for(const s of [1,-1]){box(2,242.3,64,s*(CW/2+2.2),HY-133.9,-D+16);for(const [z,y] of [[40,88],[40,-88],[150,30],[150,-70],[230,60],[230,-40],[330,95],[330,-95]]){const g=new T.Group;g.add(cross(2.6,blk()));g.rotation.y=s*V;k.put(k.scene,g,m(s*(CW/2+.1)),m(y),-m(z))}}
  if(bright)for(const s of [1,-1])box(.6,250,15,s*(CW/2+.2),0,-13,alu())};
 /* ---- rear: mains column. W2 = width of the rear drawing, clips = which inlets show a cable clip ---- */
 const mains=(R,name,x0,x1,W2,HY,clips=[1,2])=>{
 R.plate(x0,0,x1,3.4,2,navy(),-1.6,.1,.05);R.plate(x0,262,x1,265,2,navy(),-1.6,.1,.05);R.at(W2/2,HY,k.box(m(x1-x0-4),m(260),m(.5),dark()),-6);
 {const c=3,sh=k.shape(R.pts([[9+c,3.6],[93.7-c,3.6],[93.7,3.6+c],[93.7,262-c],[93.7-c,262],[9+c,262],[9,262-c],[9,3.6+c]])),o=k.ext(sh,m(2),navy(),m(.2));o.position.z=-m(1.4);R.g.add(o);P('mains',o,12)}
 for(const x of [18.5,83.3])for(const y of [12.7,253.7])R.at(x,y,cross(2.9,blk()),.6);
 const t=(s,x,y,h,o={})=>R.txt(s,x,y,h,{z:.7,...o});t(name,43,37.4,4.2,{w:500});
 const px=x=>(x-67)/3.874+.2,py=y=>(y-219)/3.848;
 t('THIS DEVICE COMPLIES WITH PART 15 OF\nTHE FCC RULES. OPERATION IS SUBJECT TO\nTHE FOLLOWING TWO CONDITIONS: (1) THIS DEVICE\nMAY NOT CAUSE HARMFUL INTERFERENCE, AND\n(2) THIS DEVICE MUST ACCEPT ANY INTERFERENCE\nRECEIVED, INCLUDING INTERFERENCE THAT MAY\nCAUSE UNDESIRED OPERATION',px(234),py(427),1.35);
 R.plate(px(186),py(481),px(281),py(523),.1,new T.MeshBasicMaterial({color:lin(W)}),.62,.1,0);t('CAUTION',px(233),py(491),2.6,{c:'#1b2433',z:.78});t('RISK OF ELECTRIC SHOCK\nDO NOT OPEN',px(233),py(511),1.25,{c:'#1b2433',z:.78});
 const tri=(x,y,s,z)=>{const o=new T.Mesh(new T.ShapeGeometry(k.shape([[0,.58],[-.58,-.42],[.58,-.42]].map(p=>p.map(v=>m(v*s))))),new T.MeshBasicMaterial({color:lin(W)}));R.at(x,y,o,z)};
 for(const [x,c] of [[143,'⚡'],[321,'!']]){tri(px(x),py(505),11,.66);if(c=='!')t(c,px(x),py(509),5.4,{c:'#1b2433',z:.72});else{const o=new T.Mesh(new T.ShapeGeometry(k.shape([[.9,3.2],[-1.3,-.4],[.1,-.2],[-.8,-3.2],[1.4,.5],[0,.3]].map(p=>p.map(m)))),new T.MeshBasicMaterial({color:lin('#1b2433'),side:T.DoubleSide}));R.at(px(x),py(512),o,.72)}}
 for(const [y,n] of [[553,1],[842,2]]){tri(px(233),py(y),10.6,.66);t('4A 250V',px(233),py(y+9),1.3,{c:'#1b2433',z:.72});t('RISK OF FIRE - REPLACE\nWITH FUSES AS MARKED',px(234),py(y+27),1.6);t('AC POWER #'+n,px(234),py(y+46),2.1)}
 for(const y of [774,1062]){const X0=px(146),X1=px(324),a=py(y-12),c=py(y+11),h=py(y);R.ln(W,.66,.25,[X0,a],[X1,a],[X1,c],[X0,c],[X0,a]);R.bar(X0,h,X1,h,W,.66,.25);for(const x of [214,274])R.bar(px(x),a,px(x),c,W,.66,.25);for(const [s,x] of [['LINE VOLTAGE',180],['FREQUENCY',244],['POWER',299]])t(s,px(x),py(y-6),1.45);for(const [s,x] of [['~100-240VAC',180],['60 50Hz',244],['300W MAX.',299]])t(s,px(x),py(y+6),1.45)}
 inlet(R,41.2,120.6,'ac1',clips.includes(1));inlet(R,41.2,196,'ac2',clips.includes(2));
 for(let n=0;n<16;n++){const y=jackY(n),c=PC[n%4];R.at(80.3,y,lathe([[2.7,.1],[0,.1]],new T.MeshBasicMaterial({color:lin(c)}),28),.6);t(String(n+1),80.3,y,2);R.bar(83,y,91.6,y,c,.66,.4)}};
 return {T,U,m,b,V,W,lin,mat,navy,blk,nick,alu,dark,blue,copper,lathe,face,holeP,P,cut,cross,slotS,modS,led,card,module,FOR,TEL,GPI,AES,door,lever,mvxRear,blankRear,cpuRear,inlet,jackY,PC,housing,mains}}
