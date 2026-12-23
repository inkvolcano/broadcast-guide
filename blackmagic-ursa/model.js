/* 3D body of the original Blackmagic URSA (EF and PL). Scale: 1 unit = 27 mm.
   Measured from the square-on line drawings of all six sides in the manual (pages 19-25), scaled on the 60 mm rod spacing.
   X runs from lens to battery, Y is up, +Z is the operator side with the 10 inch monitor. */
{
const BODY='#1a1c1e',PAN='#121315',DK='#08090a',KEY='#202326',MET='#8f9698',WH='#e9eceb';
/* drawing pixels to units. S operator side (monitor open), D operator side (closed), R assist side, F front, Q rear, U top, V underside. R, F, Q give face coordinates. */
const S=(x,y)=>[(x-800)/133.9,(650-y)/133.9],D=(x,y)=>S(37+(x-693)*1.2144,215+(y-192)*1.2144),R=(x,y)=>[((x-106)*1.097-782)/133.9,(435-(y-210)*1.097)/133.9],
 F=(x,y)=>[(x-465)*.006478,(605-(y-88)*.8674)/133.9],Q=(x,y)=>[(x-1507)*.00635,(605-(y-75)*.85)/133.9],U=(x,y)=>[((y-55)*.975-763)/133.9,(x-441)*.00728],V=(x,y)=>[((y-55)*.975-763)/133.9,(x-1408)*.00728];
const rad=d=>d*Math.PI/180,pol=(r,d)=>[Math.cos(rad(d))*r,Math.sin(rad(d))*r],HX=-4.5,HZ=2.1,LY=-.08;

window.URSA={
body(k,o){
 const T=k.T,sc=k.scene,out={};
 const rough=k.mat(BODY,{roughness:.72}),pan=k.mat(PAN,{roughness:.78}),steel=k.mat('#b9bdbd',{metalness:.85,roughness:.32}),grey=k.mat('#8d9294',{metalness:.7,roughness:.42}),brass=k.mat('#d9b45a',{metalness:.8,roughness:.3}),glass=k.mat('#030404',{roughness:.12,metalness:.3});
 const torx=(r=.09)=>{const g=new T.Group;g.add(k.ring(r*1.35,r,.03,DK));g.add(k.cyl(r,.05,'#1b1d1f'));k.put(g,k.ring(r*.62,r*.34,.012,'#4a4f52'),0,0,.05);return g};
 const hex=(r=.1)=>{const g=new T.Group;g.add(k.ring(r*1.4,r,.03,DK));g.add(k.cyl(r,.05,'#24272a'));k.put(g,k.cyl(r*.55,.012,'#000000',{seg:6}),0,0,.05);return g};
 const hole=r=>{const g=new T.Group;g.add(k.ring(r*1.3,r,.04,'#3b3f42'));g.add(k.ring(r,r*.86,.03,MET));g.add(k.cyl(r*.86,.012,'#000000'));return g};
 /* key in its own round-cornered well */
 const btn=(w,h,t,q={})=>{const g=new T.Group;g.add(k.rbox(w,h,.02,.08,DK));const b=k.btn(w*.72,h*.76,t,{m:KEY,h:q.h||.075,r:.05,d:.09,c:q.c});g.add(b);g.add(k.put(g,k.frame(w*.74,h*.78,.012,.016,.05,'#cfd4d5'),0,0,.082));return g};
 const poly=(f,P,h,m,z=0,b=.02,map=S)=>{const p=P.map(a=>map?map(...a):a),A=p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0);return k.put(f,k.plate(A<0?p.reverse():p,h,m,b),0,0,z)};
 const inside=p=>(x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!=(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
 /* hexagon grille inside polygons */
 const mesh=(polys,s=.137)=>{const n=[];for(const p of polys){const t=inside(p),e=s*.36;for(let j=0,y=-2;y<2;y+=s*.866,j++)for(let x=-6;x<6;x+=s){const X=x+(j%2)*s/2;if(t(X-e,y)&&t(X+e,y)&&t(X,y+e)&&t(X,y-e))n.push([X,y])}}const im=new T.InstancedMesh(new T.RingGeometry(s*.43,s*.58,6,1,Math.PI/6),k.mat('#33383b'),n.length),m=new T.Matrix4;n.forEach(([x,y],i)=>im.setMatrixAt(i,m.makeTranslation(x,y,0)));return im};
 out.t={torx,hex,hole,btn,poly,rough,pan,steel,grey,brass,mesh};

 /* ---------- shell ---------- */
 /* half profile (y, z): deck, cheek, shoulder, side, belly */
 const full=[[3.02,1.26],[3.24,1.52],[2.11,2.58],[1.5,2.62],[-1.94,2.69],[-2.94,2.04],[-3.23,1.52]],waist=[[3.02,1.26],[3.24,1.52],[2.46,2.27],[1.5,2.27],[-1.94,2.27],[-2.59,2.27],[-3.23,1.52]],
  core=[[3.02,1.26],[3.24,1.3],[3.24,1.52],[2.84,1.2],[-2.82,1.2],[-3.23,1.52],[-3.23,1.3]];
 const sec=(x,op,as)=>({x,pts:[...op,...[...as].reverse().map(([y,z,d])=>[y,-z,d])]});
 sc.add(k.loft([sec(-4.3,core,full),sec(-3.2,core,full),sec(-2.82,core,waist),sec(3.98,core,waist),sec(4.25,core,full),sec(4.95,core,full)],rough));
 /* front column that carries the hinge: the front edge leans back at the top and bottom */
 const lean=q=>q.map(([y,z])=>[y,z-.06,y>3?.42:y>2?.08:y>-2?0:y>-3?.28:.45]);
 sc.add(k.loft([sec(-4.92,lean(full),lean(full)),sec(-4.34,full,full),sec(-4.22,full,full)],rough,true));
 const fr=k.face(null,'front',-4.88,0,0);
 {const p=[[1.2,2.95],[1.4,3.02],[2.45,2.05],[2.56,1.5],[2.62,-1.94],[1.95,-2.86],[1.4,-3.1]],s=k.shape([...p,...[...p].reverse().map(([x,y])=>[-x,y])].reverse()),h=new T.Path;h.absarc(0,LY,1.12,0,Math.PI*2);s.holes.push(h);k.put(fr,k.ext(s,.3,rough,.03),0,0,-.3)}
 /* rear frame: C shape, open where the BNC connectors sit */
 {const r=k.face(null,'rear',4.9,0,0),L=[[-1.24,3.02],[-1.5,3.22],[-2.05,2.72],[-1.95,2.1],[-1.95,-2.1],[-2.02,-2.95],[-1.52,-3.2]],A=[[1.52,-3.2],[2.02,-2.9],[2.62,-1.98],[1.72,-1.92],[1.72,2.3],[2.3,2.3],[2.05,2.72],[1.5,3.22],[1.24,3.02]];
  k.put(r,k.plate([...L,...A],.38,rough,.03),0,0,0);const sh=(P,q)=>P.map(([x,y])=>[x,y>2.4?y-.3:y<-2.4?y+.24:y]);k.put(r,k.plate([...sh(L),...sh(A)],.32,rough,.05),0,0,.36)}

 /* ---------- front turret ---------- */
 {const b=[[1.95,1.15],[1.05,2.25],[-1.2,2.25],[-2.1,1.15]],f=[[1.5,.95],[.95,1.62],[-1.1,1.62],[-1.66,.95]],rg=(x,q)=>({x,pts:[...q,...[...q].reverse().map(([y,z])=>[y,-z])]});
  sc.add(k.loft([rg(-5.42,f),rg(-4.86,b)],rough,true));
  const t=k.face(null,'front',-5.42,0,0),p=[...f.map(([y,z])=>[z,y]),...[...f].reverse().map(([y,z])=>[-z,y])],s=k.shape([...p].reverse());s.holes.push(new T.Path(p.map(([x,y])=>new T.Vector2(x*.94,(y-LY)*.94+LY))));k.put(t,k.ext(s,.06,rough,.015),0,0,-.03);
  /* back wall of the turret with the four hex bolts in their pockets */
  const s2=k.shape([...p].reverse()),h=new T.Path;h.absarc(0,LY,1.1,0,Math.PI*2);s2.holes.push(h);k.put(t,k.ext(s2,.06,pan,.01),0,0,-.26);
  for(const [x,y] of [[650,590],[283,590],[270,1005],[661,1005]]){const q=k.put(t,new T.Group,...F(x,y),-.2);q.position.x*=.98;q.rotation.z=Math.atan2(F(x,y)[1]-LY,F(x,y)[0])-Math.PI/2;q.add(k.plate([[-.29,-.3],[.29,-.3],[.29,.22],[-.29,.22]],.07,rough,.03));k.put(q,hex(.13),0,0,.07)}
  /* recessed panels round the lens: top, bottom and both sides */
  const o1=k.face(null,'front',-5.1,0,0);
  for(const [P,t0] of [[[[-1.0,1.93],[1.0,1.93],[.76,1.4],[-.76,1.4]],0],[[[-1.05,-2.06],[1.05,-2.06],[.8,-1.55],[-.8,-1.55]],1]]){const g=k.group(o1,0,t0?-1.86:1.71,.03);g.rotation.x=t0?.9:-.9;k.put(g,k.plate(t0?[[-.95,-.24],[.95,-.24],[.72,.24],[-.72,.24]]:[[-.72,-.24],[.72,-.24],[.95,.24],[-.95,.24]],.05,pan,.02),0,0,0)}
  for(const v of [1,-1]){const g=k.group(o1,v*1.94,LY,.04);g.rotation.y=v*.86;k.put(g,k.plate(v>0?[[-.32,-.62],[.32,-1.0],[.32,1.0],[-.32,.62]]:[[-.32,-1.0],[.32,-.62],[.32,.62],[-.32,1.0]],.05,pan,.02))}
  k.part('turret',k.put(t,k.frame(.6,.12,.02,.02,.03,'#3a3e41'),0,-1.42,.03),{zoom:13})}
 /* sensor behind the mount */
 {const g=k.group(fr,0,LY,0);k.put(g,k.ring(1.1,1.04,1.15,'#070808'),0,0,-.75);k.put(g,k.cyl(1.05,.02,'#0b0c0d'),0,0,-.75);k.put(g,k.rbox(1.15,.86,.03,.08,'#050606'),0,0,-.73);
  k.put(g,k.screen(.782,.44,256,(q,a,b)=>{const G=q.createLinearGradient(0,b,a,0);[['0','#0e2f22'],['.3','#1d3f63'],['.55','#4a2a57'],['.8','#5b2a2c'],['1','#3a2320']].forEach(([p,x])=>G.addColorStop(+p,x));q.fillStyle=G;q.fillRect(0,0,a,b)}),0,0,-.68);k.put(g,k.frame(.86,.52,.03,.03,.02,'#050606'),0,0,-.7)}
 {const g=k.group(k.face(null,'front',-5.2,LY,0),0,0,0);URSA.mount(k,g,o.model,{steel,grey,brass,rough,pan});k.part('mount',g,{zoom:13,az:.35})}
 /* panels on the front of the shell */
 poly(fr,[[225,400],[325,348],[325,415],[610,415],[610,348],[710,400],[630,474],[300,474]],.05,rough,0,.02,F);poly(fr,[[322,372],[610,372],[610,415],[322,415]],.05,pan,.03,.01,F);
 for(const v of [0,1]){const m=(x,y)=>F(v?930-x:x,y);poly(fr,[[208,412],[288,482],[142,620],[150,490]],.05,pan,0,.015,m);poly(fr,[[125,965],[165,1005],[282,1115],[190,1172],[128,1075]],.05,pan,0,.015,m)}

 /* ---------- hinge column details, operator side ---------- */
 const col=k.face(null,'left',0,0,2.64);
 poly(col,[[782,350],[830,350],[830,447],[782,447]],.05,rough,0,.015,D);poly(col,[[782,672],[830,672],[830,738],[782,738]],.05,rough,0,.015,D);

 /* ---------- operator side behind the monitor ---------- */
 const w=k.face(null,'left',0,0,1.2);
 poly(w,[[308,272],[1478,272],[1518,390],[1518,915],[1478,1027],[308,1027]],.03,pan,-.01,.008);
 for(const [x,y,l] of [[1427,256,.55],[320,1048,.55],[1427,1048,.55]]){const [a,b]=S(x,y);k.put(sc,k.rbox(l,.08,.05,.03,'#26292b'),a,b,1.42)}
 const WZ=(q,x,y,z=0)=>k.put(w,q,...S(x,y),z);
 const well=(x0,y0,x1,y1)=>{const c=S((x0+x1)/2,(y0+y1)/2),W=(x1-x0)/133.9,H=(y1-y0)/133.9;k.put(w,k.frame(W,H,.05,.1,.42,rough),...c,.015);k.put(w,k.rbox(W-.2,H-.2,.02,.35,DK),...c,.015)};
 /* CFast bay */
 well(396,323,648,979);WZ(k.rbox(1.47,4.44,.05,.14,rough),529,651,.03);
 poly(w,[[487,362],[560,362],[568,372],[568,415],[590,438],[590,555],[568,577],[568,712],[590,735],[590,860],[568,885],[568,935],[560,942],[487,942],[479,935],[479,885],[459,860],[459,735],[479,712],[479,577],[459,555],[459,438],[479,415],[479,372]],.02,DK,.075,.006);
 WZ(k.rbox(.55,4.22,.012,.06,'#050606'),524,652,.094);
 for(const x of [454,592])for(const y of [378,924])WZ(torx(.09),x,y,.08);
 for(const [n,y,e] of [[1,485,615],[2,765,895]]){const g=new T.Group;g.add(k.frame(.22,1.62,.05,.03,.03,'#5d6365'));g.add(k.box(.16,1.56,.01,'#000000'));k.put(g,k.box(.05,1.36,.03,'#6d7376'),.03,0,0);k.part('cf'+n,WZ(g,523.5,y,.1),{zoom:8,az:.62});
  if(n==1){const c=new T.Group;c.add(k.rbox(.12,1.42,.2,.02,'#1b2a3a'));k.put(c,k.box(.09,1.3,.01,'#2c5d8a'),0,0,.2);k.put(g,c,0,0,.02);k.extra('card',c)}
  const b=new T.Group;b.add(k.rbox(.21,.21,.03,.03,'#3b3f42'));b.add(k.rbox(.16,.16,.12,.02,KEY));k.part('eject',WZ(b,518,e,.1),{press:1,zoom:7,az:.62})}
 WZ(k.text('①',{h:.13}),584,589,.09);WZ(k.text('②',{h:.13}),584,696,.09);WZ(k.text('CFAST',{h:.08}),592,643,.09);for(const [a,b] of [[590,630],[655,696]])WZ(k.box(.01,(b-a)/133.9,.004,WH),602,(a+b)/2,.085);
 /* DOP station */
 well(689,323,1402,979);WZ(k.rbox(4.82,4.44,.05,.18,rough),1046,651,.03);for(const x of [746,1345])for(const y of [378,924])WZ(torx(.09),x,y,.08);
 const station=(f,z,cx,cy,W,H,w2,h2,pre,keys,by,bw,map)=>{const at=(q,p,d=0)=>k.put(f,q,p[0],p[1],z+d);at(k.rbox(W,H,.03,.2,'#0d0e0f'),map(cx,cy));at(k.rbox(w2+.06,h2+.06,.012,.05,glass),map(cx,cy),.028);k.part(pre+'screen',at(k.screen(w2,h2,800,o.touch),map(cx,cy),.045),{zoom:10});
  keys.forEach(([i,t,x])=>k.part(pre+i,at(btn(bw,bw*.99,t,{h:t=='⏻'?.17:.08}),map(x,by),0),{press:1,zoom:9}))};
 const KEYS=xs=>['iris','focus','peak','disp','menu','slate','power'].map((i,n)=>[i,['IRIS','FOCUS','PEAK','DISP','MENU','SLATE','⏻'][n],xs[n]]);
 station(w,.08,1046,575,4.3,2.7,3.95,2.38,'d',KEYS([808,887,966,1044,1123,1202,1281]),824,.5,S);
 WZ(k.rbox(.14,.04,.012,.02,'#3a3e41'),809,922,.08);

 /* ---------- 10 inch monitor ---------- */
 const hinge=k.group(null,HX,0,HZ);out.hinge=hinge;{for(const y of [-.18,2.0,-2.2]){const c=k.cyl(.17,y>-1&&y<1?2.0:.5,'#141617');c.rotation.x=-Math.PI/2;k.put(sc,c,HX+.04,y-(y>-1&&y<1?.98:.25),HZ+.05)}}
 const d=k.group(hinge,-HX,0,-HZ);
 {const O=[[3.1,1.56],[2.11,2.6],[1.5,2.64],[-1.9,2.7],[-2.85,2.1],[-3.07,1.56]],W=[[3.1,1.56],[2.5,2.2],[1.5,2.2],[-1.9,2.2],[-2.7,2.2],[-3.07,1.56]],I=[[-2.82,1.24],[2.84,1.24]],r=(x,q,i=I)=>({x,pts:[...q,...i]});
  const E=O.map(([y,z])=>[y*(Math.abs(y)>2.5?.86:1),Math.min(z,2.5),Math.abs(y)>2.5?-.2:0]);
  d.add(k.loft([r(-4.18,O.map(([y,z])=>[y,z-.05])),r(-4.1,O),r(-3.09,O),r(-2.31,W),r(3.29,W),r(4.34,O),r(4.72,O),r(5.3,O,[[-2.6,1.9,-.1],[2.62,1.9,-.1]]),r(5.44,E,[[-2.5,2.05,-.12],[2.52,2.05,-.12]])],rough))}
 {/* the sunken field has eight sides: fill its four corners between the raised edges */
  const co=[[-3.07,-2.05,-2.42,-1.62,2.04,2.11,2.6,3.08,1.58,2.72,1.96,1.84,2.5],[4.33,3.34,3.42,2.9,2.04,2.11,2.6,3.08,1.58,2.72,1.96,1.84,2.5],[-3.07,-2.05,-2.42,-1.62,-1.95,-1.9,2.7,-2.85,2.1,-2.72,2.185,-1.75,-2.5],[4.33,3.34,3.42,2.9,-1.95,-1.9,2.7,-2.85,2.1,-2.72,2.185,-1.75,-2.5]],v=[];
  for(const [x0,x1,f1,f2,,ay,az,cy,cz,dy,dz,f1y,f2y] of co){const A=[x0,ay,az+.008],C=[x0,cy,cz+.008],D1=[x1,dy,dz+.008],E1=[x1,cy,cz+.008],G=[f1,f1y,2.2],J=[f2,f2y,2.2],up=ay>0,fl=(x0<0)!=up;for(const t of [[A,D1,C],[C,D1,E1],[A,G,D1],[G,J,D1],[D1,J,E1]])v.push(...(fl?[...t].reverse():t).flat())}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=k.mesh(g,rough);m.material=rough.clone();m.material.side=T.DoubleSide;m.material.flatShading=true;d.add(m)}
 {const f=k.face(d,'left',0,0,2.2),e=k.face(d,'left',0,0,2.66);
  /* sunken eight-sided field with the notch for the grip */
  poly(f,[[988,325],[1095,250],[1685,250],[1798,320],[1798,350],[1736,400],[1736,690],[1798,735],[1798,765],[1690,848],[1090,848],[988,765]].map(([x,y])=>[1390+(x-1390)*.985,549+(y-549)*.985]),.03,pan,-.005,.01,D);
  /* grip pocket and release */
  poly(e,[[1792,362],[1910,358],[1916,375],[1916,715],[1910,730],[1792,728],[1812,700],[1812,390]],.05,rough,-.01,.02,D);poly(e,[[1830,375],[1902,375],[1902,715],[1830,715]],.02,DK,.035,.006,D);
  k.part('latch',(()=>{const g=new T.Group,[x,y]=D(1895,546),l=k.plate([[-.23,-.33],[-.1,-.48],[.2,-.48],[.2,.48],[-.1,.48],[-.23,.33]],.1,KEY,.02);k.put(g,l,0,0,0);k.put(g,k.box(.05,.5,.02,'#3a3e41'),.06,0,.1);return k.put(e,g,x,y,.04)})(),{zoom:10});
  for(const [i,t,x,y] of [['oiris','IRIS',895,633],['ofocus','FOCUS',945,633],['oplay','▶',895,685],['orec','REC',945,685],['oprev','|◀',895,737],['onext','▶|',945,737]])k.part(i,k.put(e,btn(.38,.38,t,{h:/[A-Z]/.test(t)?.06:.1}),...D(x,y),.01),{press:1,zoom:8})}
 {/* inside: glass, picture and the slanted button edge */
  const b=k.face(d,'right',-.0,0,1.24);b.position.set(.35,0,1.24);k.put(b,k.rbox(8.75,5.42,.03,.1,DK),0,.01,-.005);k.put(b,k.frame(8.42,4.84,.02,.05,.06,'#26292b'),0,.05,.02);for(const x of [-4.26,4.26])for(const y of [-2.55,2.57])k.put(b,torx(.07),x,y,.01);
  k.part('lcd',k.put(b,k.screen(8.2,4.61,1200,o.lcd),0,.05,.032),{zoom:15,az:-.05,el:.05});
  const g=k.group(d,5.07,0,1.57);g.rotation.y=2.29;k.put(g,k.rbox(.72,3.7,.04,.18,pan),0,(650-640)/133.9,-.03);
  [['erec','REC',455],['eplay','▶',517],['eprev','|◀',578],['enext','▶|',640],['ezoom','ZOOM',702],['edisp','DISP',763],['epgm','PGM',825]].forEach(([i,t,y])=>k.part(i,k.put(g,btn(.45,.42,t,{h:/[A-Z]/.test(t)?.075:.11}),0,(650-y)/133.9,.015),{press:1,zoom:9}))}

 /* ---------- assist side ---------- */
 const a=k.face(null,'right',0,0,-2.27),A=(q,x,y,z=0)=>k.put(a,q,...R(x,y),z);
 poly(a,[[362,306],[435,306],[452,286],[497,286],[514,306],[709,306],[726,286],[771,286],[788,306],[983,306],[1000,286],[1045,286],[1062,306],[1135,306],[1163,334],[1163,870],[1135,898],[1062,898],[1045,919],[1000,919],[983,898],[788,898],[771,919],[726,919],[709,898],[514,898],[497,919],[452,919],[435,898],[362,898],[333,870],[333,334]],.25,rough,0,.04,R);
 for(const x of [474,748,1022])for(const y of [305,900])A(torx(.095),x,y,.25);
 const az=.25;
 {const m=new T.Group,seg=[];for(let c=0;c<2;c++)for(let i=0;i<18;i++){const y=358+i*18.12,on=i>4+c*2;k.put(m,k.frame(.35,.11,.02,.012,.03,'#3a3e41'),...R(c?520:418,y),0);k.put(m,k.box(.31,.075,.012,on?k.mat(i<3?'#d8262c':i<8?'#d9b32a':'#2fbf4a',{emissive:i<3?'#500':i<8?'#4a3a00':'#0b4a1c'}):'#1d2022'),...R(c?520:418,y),0)}
  ['0','-6','-12','-18','-24','-30','-36','-42','-48'].forEach((t,i)=>k.put(m,k.text(t,{h:.062}),...R(468,358+i*36.3),.008));k.part('meters',k.put(a,m,0,0,az),{zoom:9})}
 [['solo1','CH1\nSOLO',393],['mute1','CH1\nMUTE',443],['solo2','CH2\nSOLO',494],['mute2','CH2\nMUTE',545]].forEach(([i,t,x])=>k.part(i,A(btn(.37,.36,t,{h:.05}),x,712,az),{press:1,zoom:8}));
 A(k.text('L',{h:.085}),373,745,az+.01);A(k.text('R',{h:.085}),564,745,az+.01);A(k.plate([[-.075,-.03],[.075,-.03],[.075,.03]],.006,WH,0),469,747,az);
 {const c=[...Array(15)].map((_,i)=>pol(.48,100+i*(180-20)/14)).map(([x,y])=>[x+R(417,0)[0],y]),e=c.map(([x,y])=>[2*R(469,0)[0]-x,y]),y0=R(0,803)[1];const P=[...c,...[...e].reverse()].map(([x,y])=>[x,y+y0]);k.put(a,k.plate(P,.02,DK,.006),0,0,az-.005);
  const kn=(i,x)=>{const n=k.knob(.29,.24,{n:30,m:'#1b1d1f',mark:0});k.put(n,k.cyl(.22,.02,'#2b2e31'),0,0,.24);k.put(n,k.box(.02,.1,.012,WH),0,.2,.255);k.part(i,A(n,x,802,az+.01),{turn:1,zoom:8})};kn('knob1',417);kn('knob2',521)}
 station(a,az,863,519,3.95+.38,2.72,3.98,2.4,'a',KEYS([644.5,717,789,861,934,1006,1079]),747,.5,R);
 {const j=k.jack(.17);k.part('phones',A(j,644,828,az),{zoom:8});A(k.text('∩',{h:.15}),687,828,az+.01);k.part('lanc',A(k.jack(.1),725,828,az),{zoom:8});A(k.text('LANC',{h:.055}),757,828,az+.01)}
 /* connector plates near the lens */
 const cp=k.face(null,'right',0,0,-2.6),C=(q,x,y,z=0)=>k.put(cp,q,...R(x,y),z);
 for(const [y0,y1] of [[357,590],[602,842]]){poly(cp,[[1204,y0],[1350,y0+2],[1378,y0+28],[1378,y1-2],[1204,y1-2],[1180,y1-28],[1180,y0+28]],.1,pan,-.02,.02,R);poly(cp,[[1366,y0+45],[1378,y0+45],[1378,y1-35],[1366,y1-35],[1358,y1-48],[1358,y0+58]],.04,rough,.07,.01,R)}
 {const g=new T.Group;g.add(k.rbox(.62,.62,.06,.14,'#1d2022'));const b=k.bnc();b.children[0].visible=false;k.put(g,b,0,0,.0);k.part('sdi3g',C(g,1235,428,.07),{zoom:8});
  const x4=(i,y,pins,a0)=>{const g=new T.Group;g.add(k.xlr(pins,{r:.39,m:'#33373a',a:a0}));k.put(g,torx(.075),.36,.37,0);k.put(g,torx(.075),-.36,-.36,0);const p=k.rbox(.2,.36,.06,.05,KEY);k.put(g,p,.54,0,0);const t=k.text('PUSH',{h:.06});t.rotation.z=-Math.PI/2;k.put(g,t,.54,0,.065);k.part(i,C(g,1260,y,.075),{zoom:8})};
  x4('out12',524,4,.8);x4('xlr1',667,3,Math.PI);x4('xlr2',777,3,Math.PI)}
 C(k.text('3G-SDI',{h:.05}),1304,405,.085).visible=false;
 /* shield with the names of the rear sockets */
 {const s=k.face(null,'right',0,0,-2.56);poly(s,[[155,266],[250,266],[292,302],[286,314],[255,340],[255,690],[208,706],[150,697],[127,690],[127,345]],.24,rough,0,.05,R);[['SDI OUT',370],['SDI IN',447],['REF IN',522],['TIMECODE IN',598],['TIMECODE OUT',675]].forEach(([t,y])=>k.put(s,k.text(t,{h:.075,align:'left'}),...R(141,y),.248));for(const y of [382,665])k.put(s,torx(.085),...R(231,y),.235);k.put(s,k.text('⊙ 12V',{h:.08}),...R(243,744),.12)}

 /* ---------- rear ---------- */
 const re=k.face(null,'rear',4.95,0,0),B=(q,x,y,z=0)=>k.put(re,q,...Q(x,y),z);
 {const p=k.plate([[1.7,-1.92],[2.45,-1.92],[2.45,2.25],[1.7,2.25]],.06,pan,.01);k.put(re,p,0,0,0);
  [['sdiout',488],['sdiin',586],['refin',684],['tcin',782],['tcout',881]].forEach(([i,y])=>{const b=k.bnc();b.rotation.y=.3;k.part(i,B(b,1815+(y-488)*.04,y,.42),{zoom:9,az:.15});B(k.cyl(.22,.4,'#17191a'),1808+(y-488)*.04,y,.02)});
  const x=new T.Group;x.add(k.ring(.36,.28,.14,'#2b2e31'));x.add(k.cyl(.28,.02,'#0c0d0e'));[[-.13,.05],[.13,.09],[-.1,-.13],[.08,-.1]].forEach(([u,v])=>k.put(x,k.cyl(.03,.2,steel,{seg:10}),u,v,.02));const g=new T.Group;g.add(k.rbox(.86,.92,.12,.08,'#1b1d1f'));k.put(g,x,0,0,.12);k.put(g,torx(.06),-.33,.37,.12);k.put(g,torx(.06),.33,-.37,.12);k.part('pwrin',B(g,1858,1002,.3),{zoom:8,az:.15});B(k.box(.8,.9,.32,'#141617'),1858,1002,.16);
  k.put(re,k.rbox(3.3,5.46,.36,.14,rough,.05),0,Q(0,815)[1],.53);const pl=k.group(re,0,0,.89);const P=(q,x,y,z=0)=>k.put(pl,q,...Q(x,y),z);for(const x of [1290,1722])for(const y of [426,1210])P(hex(.12),x,y);for(const [x,y] of [[1345,500],[1690,545],[1300,640],[1300,960],[1700,990],[1345,1110],[1640,1120]])P(k.cyl(.035,.008,'#000000'),x,y);
  const c=new T.Group;c.add(k.rbox(2.66,.985,.04,.06,'#1d2022'));for(const x of [-1.23,1.23])for(const y of [-.38,.38])k.put(c,hex(.05),x,y,.04);k.put(c,k.rbox(.12,.52,.02,.05,DK),-1.38,0,0);P(c,1516,794);k.part('molex',c,{zoom:10});k.extra('batt',c,1);k.part('backplate',(()=>{const q=k.frame(3.2,5.36,.012,.02,.12,'#3a3e41');return k.put(pl,q,0,Q(0,815)[1],0)})(),{zoom:15});
  const b=URSA.battery(k,out.t);k.put(pl,b,0,Q(0,815)[1],0);k.part('batt',b,{zoom:14});k.extra('batt',b)}

 /* ---------- top deck and handle ---------- */
 const t=k.face(null,'top',0,3.02,0),TT=(q,x,y,z=0)=>k.put(t,q,...U(x,y),z),tp=(P,h,m,z,b)=>poly(t,P,h,m,z,b,U);
 tp([[279,895],[279,1168],[340,1197],[545,1197],[604,1168],[604,895],[548,868],[548,180],[335,180],[335,868]],.05,rough,0,.02);
 {const vs=[0,86,171,257].map(q=>[[297,1200+q],[337,1215+q],[545,1215+q],[586,1200+q],[586,1265+q],[545,1284+q],[337,1284+q],[297,1265+q]]);const g=new T.Group;for(const v of vs){poly(g,v.map(([x,y])=>[441+(x-441)*1.06,y]),.1,rough,-.02,.03,U);poly(g,v,.012,'#020303',.085,.003,U)}k.put(g,mesh(vs.map(v=>v.map(p=>U(...p)))),0,0,.104);k.part('vents',k.put(t,g,0,0,0),{zoom:13,el:-.15})}
 for(const x of [344,538])for(const y of [275,700])k.part('points',TT(hole(.18),x,y,.05),{zoom:12,el:-.35});
 {/* two leaning side plates with the window, joined at the top by the grip */
  const g=new T.Group;g.name='handle';k.put(sc,g);const O=[[830,217],[800,160],[768,100],[905,50],[958,45],[985,58],[1100,217]].map(p=>S(...p)),hl=[[862,100],[950,100],[1010,185],[1005,193],[905,193],[893,185]].map(p=>S(...p));
  for(const v of [1,-1]){const s=k.shape([...O].reverse());s.holes.push(new T.Path(hl.map(p=>new T.Vector2(...p))));const m=k.ext(s,.3,rough,.05);const q=k.group(g,0,3.1,v*1.0);q.rotation.x=-v*.25;m.position.set(0,-3.1,v>0?-.3:0);q.add(m)}
  const gr=[[4.5,.27],[4.52,.3],[4.52,.62],[4.05,.67],[3.95,.67],[3.7,.52],[3.57,.38]],rg=(x,dx)=>({x,pts:[...gr.map(([y,z])=>[y,z,dx&&y<4?dx*(4-y):0]),...[...gr].reverse().map(([y,z])=>[y,-z,dx&&y<4?dx*(4-y):0])]});
  g.add(k.loft([rg(-4.37),rg(-4.3),rg(-.23,.45),rg(1.2,-1.2)],rough));
  for(const v of [1,-1]){const s=k.face(g,v>0?'left':'right',0,0,v*.665);k.put(s,k.box(4.1,.02,.012,DK),-2.3*v,(650-93)/133.9,-.0)}
  const h=k.face(g,'top',0,4.5,0),HT=(q,y,z=0)=>k.put(h,q,...U(441,y),z);for(const v of [1,-1])k.put(h,k.rbox(5.4,.36,.14,.03,rough),-1.6,v*.455,-.06);
  for(const y of [278,450,636,823,990])HT(k.rbox(.75,.51,.03,.05,pan),y,-.005);for(const y of [357,543,730])k.part('points',HT((()=>{const q=hole(.12);k.put(q,k.ring(.07,.04,.012,'#4a4f52'),0,0,.0);return q})(),y,.0),{zoom:11,el:-.35});k.part('points',HT(hole(.13),917,.0),{zoom:11,el:-.35});
  {const q=k.group(g,1.75,3.95,0);const s=hex(.24);const e=k.face(q,'top',0,-.75,0);e.add(s)}
  k.part('handle',g,{zoom:15});const lk=k.face(null,'top',U(0,1100)[0],3.06,0);k.put(lk,k.plate([[-1.4,-.3],[.6,-.55],[.6,.55],[-1.4,.3]],.05,pan,.02))}
 for(const v of [1,-1])k.part('ridges',(()=>{const [x0]=U(0,200),[x1]=U(0,860);return k.put(t,k.rbox(x1-x0,.13,.12,.03,rough),(x0+x1)/2,v*.86,.03)})(),{zoom:13,el:-.3});

 /* ---------- underside: rod block, rear plate foot, USB ---------- */
 const slab=(P,w0,m,z=0,b=.04,holes=[])=>{const p=P.map(q=>S(...q)),s=k.shape(p.reverse());for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...S(...q)))));const e=k.ext(s,w0,m,b);return k.put(sc,e,0,0,z-w0/2)};
 {const g=new T.Group,b=k.face(g,'front',-5.68,0,0);sc.add(g);
  /* cross-section with two 15 mm rod holes and the wedge rails */
  const P=[[218,1175],[298,1130],[340,1160],[380,1210],[555,1210],[595,1160],[635,1130],[715,1175],[715,1320],[745,1320],[748,1368],[700,1368],[700,1340],[655,1340],[655,1370],[615,1370],[615,1340],[318,1340],[318,1370],[276,1370],[276,1340],[235,1340],[235,1368],[186,1368],[186,1320],[218,1320]].map(p=>F(...p));
  const mk=(ps,l)=>{const s=k.shape([...ps].reverse());for(const x of [295,638]){const h=new T.Path;h.absarc(...F(x,1280),.278,0,Math.PI*2);s.holes.push(h)}return k.ext(s,l,rough,.03)};
  k.put(b,mk(P.map(([x,y])=>[x,Math.min(y,-2.35)]),.95),0,0,-.95);k.put(b,mk(P.map(([x,y])=>[x,Math.min(y,-3.2)]),1.95),0,0,-2.88);k.part('lws',g,{zoom:12,el:.1,az:-.6});
  for(const v of [1,-1]){const c=k.face(g,v>0?'left':'right',0,0,v*1.62),X=x=>v*S(x,0)[0];k.put(c,k.plate([[-.42,-.62],[.42,-.62],[.42,.35],[.2,.62],[-.2,.62],[-.42,.35]],.34,rough,.05),X(84),S(0,1040)[1],0);k.put(c,k.ring(.17,.12,.05,DK),X(84),S(0,1031)[1],.34);k.put(c,hex(.11),X(84),S(0,1031)[1],.35);k.put(c,k.rbox(.13,.5,.08,.05,grey),X(84),S(0,1075)[1],.35);k.put(c,k.cyl(.09,.07,grey),X(84),S(0,1100)[1],.35)}}
 const u=k.face(null,'bottom',0,-3.23,0),UU=(q,x,y,z=0)=>k.put(u,q,...V(x,y),z),up=(P,h,m,z,b)=>poly(u,P,h,m,z,b,V);
 up([[1244,505],[1573,505],[1573,1100],[1520,1125],[1295,1125],[1244,1100]],.05,rough,-.02,.015);up([[1244,505],[1573,505],[1573,663],[1512,663],[1494,645],[1326,645],[1308,663],[1244,663]],.03,pan,.02,.01);
 {const g=new T.Group;g.add(k.frame(.75,.93,.03,.05,.16,'#3a3e41'));g.add(k.rbox(.62,.8,.02,.12,DK));const c=k.rbox(.58,.62,.05,.09,KEY);k.put(g,c,0,.06,.015);const s=k.text('USB',{h:.11});s.rotation.z=-Math.PI/2;g.rotation.z=0;k.put(g,s,0,.06,.07);const q=k.group(u,...V(1408,562),.045);q.rotation.z=-Math.PI/2;q.add(g);k.part('usb',q,{zoom:9})}
 for(const x of [1278,1539])UU(hex(.12),x,632,.05);for(const [x,y] of [[1278,689],[1539,689],[1268,1080],[1548,1080]])UU(hex(.05),x,y,.03);k.part('tripod',UU((()=>{const g=hole(.18);return g})(),1408,829,.03),{zoom:11});
 {const vs=[0,82,166,248,330].map(q=>[[1244,1130+q],[1295,1150+q],[1520,1150+q],[1573,1130+q],[1573,1193+q],[1520,1212+q],[1295,1212+q],[1244,1193+q]]);const g=new T.Group;for(const v of vs)poly(g,v,.012,'#020303',0,.003,V);k.put(g,mesh(vs.map(v=>v.map(p=>V(...p)))),0,0,.016);k.put(u,g,0,0,-.0)}
 /* wedge for a quick release tripod plate, front */
 {const g=new T.Group,q=k.put(u,g,0,0,.2);poly(g,[[1322,70],[1500,70],[1500,367],[1322,367]],.3,rough,0,.02,V);poly(g,[[1373,70],[1442,70],[1468,152],[1385,175],[1385,205],[1485,214],[1500,285],[1450,290],[1448,355],[1440,300],[1378,300],[1370,355],[1366,288],[1320,280]],.08,k.mat('#6d7376',{metalness:.7,roughness:.4}),.3,.01,V);k.put(g,k.cyl(.13,.02,'#000000'),...V(1408,250),.38);const s=k.cyl(.21,.05,steel);k.put(g,s,...V(1408,327),.35);k.put(g,k.box(.36,.05,.012,'#1b1d1f'),...V(1408,327),.4).rotation.z=.9;k.part('vct',q,{zoom:11})}
 {/* rear foot with its catch */
  const o1=[[1067,1083],[1135,1152],[1148,1157],[1245,1157],[1265,1147],[1300,1083]],h1=[[1155,1086],[1235,1086],[1222,1102],[1172,1102]];const m=slab(o1,1.66,rough,0,.04,[h1]);k.part('vct',m,{zoom:11});const f=k.face(null,'bottom',0,-3.79,0),X=(q,x,y,z=0)=>k.put(f,q,...V(x,y),z);for(const x of [1341,1476])X(hex(.11),x,1020,-.5);const c=k.plate([[-.25,-.66],[.2,-.66],[.25,-.5],[.25,.5],[.2,.66],[-.25,.66],[-.25,.3],[.0,.2],[.0,-.2],[-.25,-.3]],.05,grey,.015);X(c,1408,1252,0);for(const x of [1332,1485])X(hex(.06),x,1252,.05)}
 return out}};
}
