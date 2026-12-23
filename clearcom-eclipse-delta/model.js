/* Eclipse HX-Delta frame, 3D model. 1 unit = 20 mm. 482 x 133 x 420 mm (user guide PUB-00372A).
   Positions are read off Clear-Com's front and rear line drawing (482.6 mm = 1925 px). Shapes, texts and colours come from its square-on photos. */
function buildDelta(k){
 const T=k.T,U=.05,m=v=>v*U,D=420,HH=65.55,b=BM(k,U);
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.8:.16,roughness:.75,metalness:.05,...o});
 const navy=(o={})=>mat('#2b3a50',{roughness:.72,envMapIntensity:.12,...o}),navyB=()=>navy({polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}),blk=(o={})=>mat('#101214',{roughness:.55,envMapIntensity:.3,...o}),nick=()=>mat('#d3cec3',{metalness:.85,roughness:.32,side:T.DoubleSide}),alu=()=>mat('#aeb3b8',{metalness:.75,roughness:.5,envMapIntensity:.55}),dark=()=>new T.MeshBasicMaterial({color:lin('#040506')}),blue=()=>mat('#7990dc',{roughness:.5,envMapIntensity:.12}),gold=()=>mat('#e3b34a',{metalness:.8,roughness:.3});
 const lathe=(pts,mt,seg=32)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const F=k.group(null,0,0,0),R=k.group(null,0,0,-m(D));R.rotation.y=Math.PI;
 const fx=x=>x-241.3,rx=x=>x-220.8,fy=y=>HH-y;
 const at=(p,x,y,o,z=0)=>k.put(p,o,m(p==F?fx(x):rx(x)),m(fy(y)),m(z));
 const W='#f1f4f4',txt=(p,s,x,y,h,o={})=>{const t=k.text(s,{h:m(h*1.25),w:700,color:o.c||W,align:o.align});if(o.r)t.rotation.z=o.r;return at(p,x,y,t,o.z??.08)},V=Math.PI/2;
 const bar=(p,x0,y0,x1,y1,c,z=.05)=>{const o=k.box(m(Math.max(.35,Math.abs(x1-x0))),m(Math.max(.35,Math.abs(y1-y0))),m(.05),new T.MeshBasicMaterial({color:lin(c)}));o.castShadow=false;return at(p,(x0+x1)/2,(y0+y1)/2,o,z)};
 const plate=(p,x0,y0,x1,y1,d,mt,z=0,r=.4,bev=.2)=>{const o=k.rbox(m(x1-x0),m(y1-y0),m(d),m(r),mt,m(bev));return at(p,(x0+x1)/2,(y0+y1)/2,o,z)};
 const holeP=(sh,x,y,w,h,r)=>{const q=new T.Path,X=m(x),Y=m(y),a=m(w/2),c=m(h/2),t=Math.min(m(r),a,c);q.moveTo(X-a+t,Y-c);q.absarc(X-a+t,Y-c+t,t,-V,Math.PI,true);q.absarc(X-a+t,Y+c-t,t,Math.PI,V,true);q.absarc(X+a-t,Y+c-t,t,V,0,true);q.absarc(X+a-t,Y-c+t,t,0,-V,true);q.closePath();sh.holes.push(q)};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z<6?z*1.8:z,...x}),PR=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z<6?z*1.7:z,...x});
 /* a light: dark until the working copy lights it */
 const led=(p,x,y,r,c,get,z=0,off)=>{const o=lathe([[r,0],[r*.98,r*.35],[r*.7,r*.8],[0,r]],mat(off||c,{roughness:.3,envMapIntensity:.35}),18);const c0=o.material.color.clone().multiplyScalar(off?1:.5),c1=lin(c);const g=new T.Group;g.add(o);at(p,x,y,g,z);return {g,on:()=>k.screens.push(s=>{const l=get(s);const q=o.material;const cc=typeof l=='string'?lin(l):c1;q.color.copy(l?cc:c0);q.emissive.copy(l?cc:lin('#000')).multiplyScalar(l?.9:0)})}};
 const lit=(id,p,x,y,r,c,get,z,off,zoom)=>{const l=led(p,x,y,r,c,get,z,off);(p==F?P:PR)(id,l.g,zoom||3);l.on();return l.g};

 /* ---- rack ears and grab handles ---- */
 for(const [x0,x1,s] of [[.3,18.8,1],[463.8,482.3,-1]]){const sh=k.shape([[x0,0],[x1,0],[x1,131.1],[x0,131.1]].map(([x,y])=>[m(fx(x)),m(fy(y))]).reverse());for(const y of [21.8,110.3])holeP(sh,fx((x0+x1)/2+.3*s),fy(y),11,7.4,3.7);const o=k.ext(sh,m(3),navy(),m(.25));o.position.z=-m(3);F.add(o)}
 for(const [id,x] of [['ears',9.4],['ears',473.2]]){const g=new T.Group,pt=[[35.4,0],[35.4,22],[36.6,28],[41,33.2],[47,35],[65,35],[83,35],[89,33.2],[93.4,28],[94.6,22],[94.6,0]].map(([y,z])=>new T.Vector3(0,m(65-y),m(z)));const c=new T.CatmullRomCurve3(pt,false,'centripetal'),h=k.mesh(new T.TubeGeometry(c,90,m(5.6),20),blk({roughness:.6,envMapIntensity:.18}));h.scale.x=1;g.add(h);at(F,x,65,g);P(id,g,8)}

 /* ---- left section: feed-through and three interface modules ---- */
 plate(F,20.7,.6,154,131,2.6,navy(),-3.4,.3,.1);
 plate(F,22.6,2.6,152.2,22.8,2,navy(),-1.4,.4);
 const cross=(p,x,y,r,mt,z=.6)=>{const g=new T.Group;g.add(lathe([[r,0],[r*.96,.5],[r*.55,1],[0,1.05]],mt,24));for(const a of [0,V]){const q=k.box(m(r*1.1),m(r*.24),m(.2),dark());q.rotation.z=a+.35;q.position.z=m(1);g.add(q)}return at(p,x,y,g,z)};
 cross(F,27.2,13.5,2.8,blk());cross(F,147.6,13.5,2.8,blk());
 {const g=b.rj45(15.3,16.7,{led:false});g.rotation.z=Math.PI;const w=new T.Group;w.add(g);at(F,120.1,14.4,w,.6);P('feedf',w,5)}
 txt(F,'LAN / PNL',138.8,20,2.1,{z:.75});
 const slotScrew=(p,x,y,r,z,mt=nick,a=.8,flat=1)=>{const g=new T.Group;const o=lathe([[r,0],[r,2],[r*.94,2.5],[r*.72,2.5],[r*.7,2.1],[r*.62,2.1],[r*.6,3],[0,3.05]],mt(),32);if(flat)o.scale.x=.9;g.add(o);const q=k.box(m(r*1.15),m(r*.2),m(.3),dark());q.rotation.z=a;q.position.z=m(3);g.add(q);return at(p,x,y,g,z)};
 /* photo millimetres to drawing millimetres inside the modules */
 const px=x=>22.5+(x-19.5)*1.032,py=(y,i)=>[24.8,60,95.4][i]+(y-[24.5,59.3,94][i])*.985,mz=.65;
 const mods=['tel','cci','for'].map((id,i)=>{const y0=[24.8,60,95.4][i],g=new T.Group;F.add(g);const o=k.rbox(m(129.6),m(34),m(2),m(.4),navy(),m(.2));o.position.set(m(fx(87.4)),m(fy(y0+17)),-m(1.4));g.add(o);P(id+'mod',g,7);slotScrew(F,27.4,y0+27.7,3.8,mz);slotScrew(F,147.2,y0+27.7,3.8,mz);
  const s=plate(F,px(120.6),y0+.3,px(136.4),y0+33.6,.9,mat('#b9bcb6',{roughness:.5}),mz-.1,.3,.1);const w=plate(F,px(122),y0+.7,px(135.6),y0+33.2,.5,mat('#f4f5f4',{roughness:.7}),mz+.7,.2,.05);P(id+'mod',s,7);P(id+'mod',w,7);return g});
 const mt=(s,x,y,i,h,o={})=>txt(F,s,px(x),py(y,i),h,{z:mz+.08,r:V,...o}),ml=(i,...q)=>{for(let j=0;j<q.length-1;j++)bar(F,px(q[j][0]),py(q[j][1],i),px(q[j+1][0]),py(q[j+1][1],i),W,mz+.04)};
 const clear='#cfd0cc',knobS=(id,x,y,i,z=5)=>{const g=new T.Group;const n=36,sh=k.shape([...Array(n*2)].map((_,j)=>{const a=j/n*Math.PI,r=(j%2?2.75:2.45);return [m(Math.cos(a)*r),m(Math.sin(a)*r)]}));g.add(k.ext(sh,m(4),blk(),m(.2)));const q=k.box(m(4.2),m(.7),m(.2),mat('#4a5054'));q.rotation.z=1;q.position.z=m(4);g.add(q);at(F,px(x),py(y,i),g,mz);P(id,g,z);for(let a=0;a<8;a++){const t=a*Math.PI/4;const l=k.box(m(.9),m(.3),m(.04),new T.MeshBasicMaterial({color:lin(W)}));l.castShadow=false;l.rotation.z=t;at(F,px(x)+Math.cos(t)*3.6,py(y,i)-Math.sin(t)*3.6,l,mz+.04)}};
 const mled=(id,x,y,i,r,c,off)=>{const l=led(F,px(x),py(y,i),r,c,()=>0,mz+.2,off);P(id,l.g,3)};
 /* TEL-14 */
 mt('TEL-14',24,37.6,0,3.7);mt('TELEPHONE INTERFACE',28.9,42.6,0,1.6);
 for(const [L,y,yb,s] of [['B',36,28.8,1],['A',49,56.5,-1]]){mt('Line '+L,38.7,s>0?35.6:49,0,1.7);mled('telring',45,y,0,2.5,clear);{const g=new T.Group;g.add(lathe([[4.3,0],[4.3,2.2],[3.9,3],[3.3,3],[3,2.7],[0,2.6]],blk({roughness:.35}),36));at(F,px(54),py(y,0),g,mz);P('telhook',g,4,{press:1})}
  mled('telsend',63.6,y,0,2.5,clear);knobS('telsvol',72.7,y,0);knobS('telrvol',82.8,y,0);const yl=s>0?34.6:50;mled('telgainl',90.6,yl,0,1.45,'#d7a51c');mled('telgainl',103,yl,0,1.45,'#2f9d58');mled('telansl',109.2,yl,0,1.45,'#2f9d58');
  for(const [x,id] of [[96.6,'telgain'],[115.2,'telans']]){const g=new T.Group;g.add(lathe([[1.75,0],[1.75,2],[1.5,2.5],[0,2.55]],mat('#f4f4f0'),24));at(F,px(x),py(s>0?35.6:48.6,0),g,mz);P(id,g,3.5,{press:1})}
  ml(0,[45,s>0?32.4:52.8],[45,yb],[54.3,yb],[54.3,yb+s*1.8]);ml(0,[90.4,yb+s*3.4],[90.4,yb],[102.6,yb],[102.6,yb+s*3.4]);ml(0,[96.5,yb],[96.5,yb+s*4.4]);ml(0,[108.7,yb+s*3.4],[108.7,yb],[114.8,yb],[114.8,yb+s*4.4])}
 for(const [s,x] of [['Hook',54.6],['Send\nLevel',63.4],['Send\nVolume',72.6],['Receive\nVolume',83],['Adjustable',90.6],['Auto\nGain',96.6],['Fixed',102.9],['On',109.1],['Auto\nAnswer',115]])mt(s,x,42.4,0,1.35);
 /* CCI-22 */
 mt('CCI-22',24,72.6,1,3.7);
 for(const [i,d] of [[0,0],[1,39.7]]){[['R',46.8],['L',57.9],['C',69]].forEach(([n,x])=>{mt(n,x+d,62.7,1,1.8);const q=plate(F,px(x+d)-3.7,py(67.8,1)-3.6,px(x+d)+3.7,py(67.8,1)+3.6,.1,mat('#f1f2f0'),mz,.1,0);const g=new T.Group;g.add(lathe([[3,0],[3,.3],[2.9,.35]],blk(),32));g.add(lathe([[2.6,.1],[2.6,1.1],[2.4,1.3],[0,1.3]],mat('#a9c3d6',{roughness:.4}),28));const l=k.box(m(4),m(.6),m(.1),dark());l.rotation.z=[2.1,2.1,1.6][['R','L','C'].indexOf(n)];l.position.z=m(1.35);g.add(l);at(F,px(x+d),py(67.8,1),g,mz+.1);P('null',q,4);P('null',g,4)});
  ml(1,[50.6+d,67.8],[54+d,67.8]);ml(1,[61.6+d,67.8],[65.2+d,67.8]);ml(1,[72.8+d,67.8],[74.9+d,67.8],[74.9+d,82]);mt('Null',76.8+d,68.3,1,1.7);mt('Test',76.8+d,78.6,1,1.7);
  mled('plpwr',44.6+d,84.6,1,1.45,'#2f9d58');mt('PL',44+d,89.4,1,2);mt('Power',44+d,78,1,2);knobS('ccisend',52.2+d,82.8,1);mt('Send',57.2+d,83.2,1,1.7);knobS('ccirecv',63.6+d,82.8,1);mt('Recv',68.4+d,83.2,1,1.7);
  const j=new T.Group;j.add(lathe([[3.7,0],[3.7,.4],[3.2,.5]],blk(),32));j.add(lathe([[2.9,.2],[2.9,1.7],[2.6,2],[1.7,2],[1.6,-3]],nick(),32));const c=k.cyl(m(1.6),m(.2),dark());c.position.z=-m(1.5);j.add(c);at(F,px(74.8+d),py(86.4,1),j,mz);P('ccitest',j,4)}
 /* FOR-22 */
 mt('FOR-22',24.4,106.6,2,3.7);
 for(const d of [0,39.7]){mled('forlevel',52.8+d,103,2,2.5,clear);mt('Send\nLevel',59.2+d,103,2,1.5);mled('forrelay',44.8+d,119.6,2,1.5,'#d7a51c');mt('Relay',41+d,118.3,2,1.9);knobS('forsend',52.6+d,117.8,2);mt('Send',57.8+d,118.2,2,1.7);knobS('forrecv',63.8+d,117.8,2);mt('Recv',69+d,118.2,2,1.7)}

 /* ---- middle section: six card slots ---- */
 {const sh=k.shape([[155.6,.6],[415.2,.6],[415.2,131],[155.6,131]].map(([x,y])=>[m(fx(x)),m(fy(y))]).reverse());holeP(sh,fx(286.9),fy(66),238.6,125.6,.5);const o=k.ext(sh,m(2),navy(),m(.15));o.position.z=-m(1.6);F.add(o)}
 at(F,241.8,66,k.box(m(440),m(129),m(.5),dark()),-9.6);
 at(F,286.9,66,k.box(m(240),m(127),m(.5),dark()),-9);
 const teal='#2fb0a8',PITCH=21.05;
 ['P1','P2','1','2','3','4'].forEach((s,i)=>{const y=[14.6,35.2,55.5,75.6,96.6,119][i];txt(F,s,161.9,y,3.1,{z:.5});txt(F,s,410,y,3.1,{z:.5})});
 for(const y of [24.4,45,65.7,86.3,107]){bar(F,158.7,y,165.3,y,teal,.45);bar(F,406.8,y,413.3,y,teal,.45)}
 const smoke=()=>new T.MeshPhysicalMaterial({color:lin('#15191d').multiplyScalar(.55),roughness:.22,metalness:.1,envMapIntensity:.45,clearcoat:.6,clearcoatRoughness:.2});
 const LZ=6,lens=()=>{const pts=[];const up=[[201.3,8.4],[206,7.7],[212,6.9],[220,6.25],[351,6.25],[359,6.9],[366,7.8],[372.3,8.4]];up.forEach(p=>pts.push(p));up.slice().reverse().forEach(([x,y])=>pts.push([x,26.6-y]));return k.ext(k.shape(pts.map(([x,y])=>[m(fx(x)),m(13.3-y)]).reverse()),m(LZ+3),smoke(),m(1))};
 const lever=s=>{const pts=[[167.2,6.2],[185,6.7],[200.3,7.8],[201.4,8.8],[201.4,17.8],[200.3,18.8],[185,19.9],[167.2,20.5]].map(([x,y])=>[m(fx(s>0?x:573.7-x)),m(13.3-y)]);if(s>0)pts.reverse();return k.ext(k.shape(pts),m(9),blue(),m(1.1))};
 const CP=['cpu','cpu','madi','eque','ivc','mvx'],RX=[208.7,208.7,208.9,208.6,208.9,209.2],RY=[14.9,34.9,54.8,74.5,94.3,114.6];
 const cx=(i,p)=>218.4+(p-RX[i])*1.0358,cy=(i,p)=>13.3+PITCH*i+(p-RY[i])*1.04,LT=LZ-.04;
 CP.forEach((id,i)=>{const yc=13.3+PITCH*i,g=new T.Group;F.add(g);const add=(o,z)=>{o.position.y+=m(fy(yc));o.position.z=m(z);g.add(o)};
  const pl=(x0,x1)=>{const o=k.rbox(m(x1-x0),m(20),m(1.2),m(.8),navy(),m(.2));o.position.x=m(fx((x0+x1)/2));add(o,-4)};pl(168.5,190.3);pl(192,381.7);pl(383.2,405.3);
  add(lens(),-3);P(id,g,7);
  const lv=new T.Group;for(const s of [1,-1]){const o=lever(s);o.position.y=m(fy(yc));o.position.z=-m(1);lv.add(o)}F.add(lv);P('levers',lv,7);
  const g2=new T.Group;g2.add(lathe([[2.4,0],[2.3,.35],[1.6,.4],[1.45,-1]],nick(),28));g2.add(lathe([[1.4,-.2],[0,-.2]],mat('#8a8d8e',{metalness:.6,roughness:.5}),20));at(F,cx(i,RX[i]),cy(i,RY[i]),g2,LT);P(id=='cpu'?'cpureset':'cardreset',g2,3.5,{press:1});
  txt(F,'RESET',cx(i,RX[i]-4.6),cy(i,RY[i]),1.6,{r:V,z:LT+.1})});
 const ct=(i,s,x,y,h=1.6,o={})=>txt(F,s,cx(i,x),cy(i,y),h,{r:V,z:LT+.12,...o}),cb=(i,x0,y0,x1,y1)=>bar(F,cx(i,x0),cy(i,y0),cx(i,x1),cy(i,y1),W,LT+.06);
 const GR='#35e05a',RD='#ff2a1c',AM='#ffb31a',YL='#ffd21c';
 /* a light behind the dark lens */
 const glow=(id,i,x,y,c,get)=>{const mt=new T.MeshBasicMaterial({color:lin('#20272a')}),o=k.mesh(new T.CircleGeometry(m(1.45),24),mt);o.castShadow=false;const g=new T.Group;g.add(o);at(F,cx(i,x),cy(i,y),g,LT+.05);P(id,g,3);const q=o.material;k.screens.push(s=>{const l=get(s);q.color.copy(l?lin(typeof l=='string'?l:c):lin('#20272a'))})};
 const on=s=>s.cards==null?0:1;
 for(const i of [0,1]){const M=s=>s.cards?.master===i&&!s.cards.boot;
  ct(i,'+5V',214.8,14.8+20*i);ct(i,'+3.3V',219.8,14.8+20*i);cb(i,217.3,12.6+20*i,217.3,17.2+20*i);glow('cpupwr',i,214.8,9.6+20*i,GR,on);glow('cpupwr',i,219.8,9.6+20*i,GR,on);
  {const w=16.6,h=11,g=new T.Group,o=k.box(m(w),m(h),m(.06),mat('#3a3730',{roughness:.5}));o.castShadow=false;g.add(o);const dg=[];for(let c=0;c<7;c++)for(let r=0;r<5;r++){const d=k.mesh(new T.CircleGeometry(m(.92),16),new T.MeshBasicMaterial({color:lin('#4b473d')}));d.castShadow=false;k.put(g,d,m((c-3)*2.33),m((2-r)*2.1),m(.06));dg.push([d,c,r])}
   at(F,246.3,13.3+PITCH*i,g,LT);P('dots',g,3.5);/* the digit stands upright when the card is held upright: its top points left */
   dg.forEach(([d,c,r])=>{const q=d.material;k.screens.push(s=>{const px=M(s)&&s.cards.dots;/* 7 rows of 5 characters */const l=px&&px[c]?.[4-r]=='1';q.color.copy(lin(l?RD:'#4b473d'))})})}
  [['OK',249.3,s=>M(s)],['IPC',254.7,s=>s.cards&&s.cards.two],['MASTER',260.2,s=>s.cards?.master===i],['LAN A',265.3,s=>s.cards?.lanA],['LAN B',271,s=>s.cards?.lanB],['IN\nSYNC',276.4,s=>s.cards?.sync],['S1',282,s=>M(s)]].forEach(([n,x,f],j)=>{ct(i,n,x,14.4+20*i,1.55);glow('cpustat',i,x,j==5?19.3+20*i:9+20*i-(n=='MASTER'?.9:0),GR,f);if(j<6)cb(i,[252,257.3,262.9,268.3,274,279.6][j],12+20*i,[252,257.3,262.9,268.3,274,279.6][j],17+20*i)});
  [['config','CONFIG',299,305],['eng','ENG',315.4,321.4],['fullreset','FULL\nRESET',331.5,339.3]].forEach(([id,n,x,tx])=>{const g=new T.Group;g.add(lathe([[4.1,0],[4.05,.7],[3.6,.9],[3.3,.8],[3.1,-.5]],mat('#b9bdc2',{metalness:.9,roughness:.2,side:T.DoubleSide}),40));g.add(lathe([[2.6,-.5],[2.6,1.8],[2.35,2.2],[0,2.3]],mat('#7f9cf0',{roughness:.4}),32));at(F,cx(i,x),cy(i,14+20*i),g,LT);P(id,g,3.5,{press:1});ct(i,n,tx,14+20*i,1.6)})}
 /* E-MADI, E-Que, IVC-32, MVX-A16 */
 ct(2,'+3.3V',219.8,54.4);glow('madil',2,214.7,53.5,GR,on);
 ct(2,'LOCK',245.4,54.6);ct(2,'VID',250.4,57.8);ct(2,'WRD',250.4,50.6);glow('madil',2,255.7,56,GR,s=>on(s)&&s.cards.madi!='none');glow('madil',2,255.7,51,GR,()=>0);cb(2,261,51.4,261,57);ct(2,'Fs',266.6,54.4);
 [['44.1',271.8],['48',277.1],['96',282.4]].forEach(([n,x],j)=>{ct(2,n,x,50.6);glow('madil',2,x,56,GR,s=>on(s)&&j==1)});cb(2,288.3,51,288.3,57);ct(2,'CHANNELS',293.7,53.6);
 [['32',299],['56',304.3],['64',309.8]].forEach(([n,x],j)=>{ct(2,n,x,50.6);glow('madil',2,x-.4,56,GR,s=>on(s)&&j==2)});
 ct(2,'ERROR',335.5,54.4);cb(2,337.7,50,337.7,57.5);glow('madil',2,340.2,50.3,RD,s=>s.cards?.madi=='none');glow('madil',2,340.2,55.5,GR,s=>on(s)&&s.cards.madi!='none');ct(2,'ACTIVE',345.6,54);ct(2,'E-MADI',350.2,54);
 for(const [i,id,n,y] of [[3,'equel','E-Que',74],[4,'ivcl','IVC-32',93.8]]){ct(i,'+3.3V',216.2,y);glow(id,i,221,y-.6,GR,on);ct(i,'STATUS',244.6,y);[['1','2',247.4,250.4],['3','4',259.4,255.4],['5','6',269.2,271.7],['7','8',281,276.9]].forEach(([a,c,t,l],j)=>{ct(i,a,t,y+2.4);ct(i,c,t,y-2.4);for(const q of [0,1])glow(id,i,l,y+(q?-3.2:1.7),YL,s=>i==3&&on(s)&&j*2+q<(s.cards.que||0))});
  ct(i,'LAN\nDATA',333.8,y-.4);cb(i,337.6,y-3.8,337.6,y+3.4);glow(id,i,340.4,y-3.2,GR,s=>i==4&&on(s));glow(id,i,340.4,y+1.4,AM,s=>i==4&&on(s));ct(i,'LINK',345.6,y-.9);ct(i,n,350.2,y-.3)}
 {/* the drawn emblem on the IVC lens is left out: only its name */ct(4,'I.V.Core',233.6,93.8,1.7)}
 [['+12V',216.6],['-12V',221.4],['+5V',226],['+3.3V',230.6]].forEach(([n,x],j)=>{ct(5,n,x,114.6);glow('mvxl',5,x+.2,109.4,GR,on);if(j<3)cb(5,[218.9,223.6,228.4][j],112,[218.9,223.6,228.4][j],116.6)});ct(5,'ACT | VOX',245.3,114.4,1.8);
 for(let n=0;n<16;n++){const x=250.4+n*5.35;ct(5,String(n+1),x,113.3,1.55);glow('mvxl',5,x,117.6,YL,s=>on(s)&&n<(s.cards.mvx||0));glow('mvxl',5,x,109.2,GR,s=>s.cards?.vox===n);if(n<15)cb(5,x+2.7,111.6,x+2.7,116.6)}
 ct(5,'STATUS',335.6,113.4);cb(5,337.8,110,337.8,117);glow('mvxl',5,340.4,109,RD,()=>0);glow('mvxl',5,340.4,114,GR,on);ct(5,'FRAME\nDATA',346.9,114);

 /* ---- right section: power and alarm lights ---- */
 plate(F,416.7,.6,462.7,131,3,navy(),-2.4,.3);
 const thumb=(p,x,y,r,z=.5)=>{const g=new T.Group;const n=40,sh=k.shape([...Array(n*2)].map((_,j)=>{const a=j/n*Math.PI,q=j%2?r:r*.95;return [m(Math.cos(a)*q),m(Math.sin(a)*q)]}));const o=k.ext(sh,m(6.5),blk({envMapIntensity:.5}),m(.4));g.add(o);g.add(lathe([[r*.8,6.4],[r*.72,8],[r*.66,8.4],[0,8.5]],blk({roughness:.35,envMapIntensity:.5}),32));for(const a of [.8,.8+V]){const q=k.box(m(r*(a>1?.5:1.15)),m(r*.18),m(.2),dark());q.rotation.z=a;q.position.z=m(8.5);g.add(q)}return at(p,x,y,g,z)};
 P('thumbf',thumb(F,440.3,9.3,6.6),5);
 txt(F,'Eclipse HX',440.6,30.4,4.3,{z:.7});
 {const g=new T.Group;g.add(lathe([[2.2,0],[2.1,.3],[1.7,.3],[1.65,.1]],blk(),24));g.add(lathe([[1.5,0],[1.5,.9],[1.2,1.2],[0,1.2]],blk({roughness:.4}),20));at(F,427,46.2,g,.6);P('almreset',g,3.5,{press:1})}
 const al=(id,n,y,xs,c,keys)=>{xs.forEach((x,j)=>{const l=led(F,x,y,1.75,c,s=>s.alarm?.lit?.includes(keys[j]),.6);P(id,l.g,3);l.on()});txt(F,n,434.3,y,2.05,{z:.7,align:'left'})};txt(F,'RESET',434.3,46.3,2.05,{z:.7,align:'left'});
 al('pgood','POWER GOOD',53.3,[425.6],'#2fd866',['pg']);al('alarm','ALARM',58.2,[425.6],RD,['al']);al('cfgalarm','CONFIG ALARM',63,[425.6],RD,['cfg']);al('extalarm','EXT ALARM',67.8,[425.6],RD,['ext']);al('overtemp','OVERTEMP',72.7,[425.6],RD,['ot']);al('intpsu','INT PWR FAIL',77.5,[425.6],RD,['int']);al('extpsu','EXT PSU FAIL',82.3,[425.6,430.6],RD,['p1','p2']);al('fan','FAN FAIL',87.2,[425.6,430.6],RD,['f1','f2']);
 txt(F,'1',425.7,84.8,1.1,{z:.7});txt(F,'2',430.7,84.8,1.1,{z:.7});
 const pull=(p,x0,x1,y,z,d=16)=>{const g=new T.Group,w=(x1-x0)/2,c=new T.CatmullRomCurve3([[-w,0],[-w,d-5],[-w+1.2,d-1.4],[-w+5,d],[0,d],[w-5,d],[w-1.2,d-1.4],[w,d-5],[w,0]].map(([x,q])=>new T.Vector3(m(x),0,m(q))),false,'centripetal');g.add(k.mesh(new T.TubeGeometry(c,70,m(2.1),14),blk({roughness:.6,envMapIntensity:.18})));return at(p,(x0+x1)/2,y,g,z)};
 P('pullf',pull(F,427,452.6,105.5,.6),5);

 /* ---- case ---- */
 const CW=443,box=(w,h,d,x,y,z,mt)=>k.put(k.scene,k.box(m(w),m(h),m(d),mt||navyB()),m(x),m(y),m(z)),L=D-3.4;
 box(CW,1.4,L,0,65-.7,-3.4-L/2);box(CW,1.4,L,0,-65+.7,-3.4-L/2);
 /* sides with hexagon ventilation; the holes are drawn on */
 const vent=(zs,side)=>{/* zs: [front mm, rear mm, cut front corners] */const w=zs[1]-zs[0],h=97,q=8,cv=document.createElement('canvas');cv.width=w*q;cv.height=h*q;const g=cv.getContext('2d'),p=6,cw=p*.866;const cut=zs[2]?15:0;
  for(let c=0;(c+1)*cw<=w+.5;c++)for(let r=0;r<h/p+1;r++){const x=(c+.5)*cw,y=r*p+(c%2?p:p/2);if(y+p*.45>h)continue;const e=x/1;if(cut&&(e+y<cut+3||e+(h-y)<cut+3))continue;g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3;g.lineTo((x+p*.52*Math.cos(t))*q,(y+p*.52*Math.sin(t))*q)}g.closePath();g.fillStyle='#070a0d';g.fill();g.strokeStyle='#4a5a70';g.lineWidth=q*.35;g.stroke()}
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(m(w),m(h)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));const G=new T.Group;G.add(o);if(side>0)o.scale.x=1;G.rotation.y=side*V;/* texture x runs from front to rear on the right side */if(side<0)t.wrapS=T.RepeatWrapping,t.repeat.x=-1;k.scene.add(G);G.position.set(m(side*(CW/2+.12)),m(HH-72.5),-m((zs[0]+zs[1])/2));return G};
 for(const s of [1,-1]){box(1.4,130,L,s*(CW/2-.7),0,-3.4-L/2);for(const z of [[10,96,1],[113,242],[268,381]])k.part('vents',vent(z,s),{n:Z,zoom:12});
  /* side plates stand out behind the connector panels */
  box(1.4,130,20,s*(CW/2-.7),0,-D-10);
  /* cover edge */
  box(.8,17,304,s*(CW/2+.4),HH-9,-156);box(1.6,131,14,s*(CW/2+.8),0,-10);
  for(const [z,y,c] of [[10,48,1],[10,-52,1],[80,56,0],[180,56,0],[290,56,0]]){const g=new T.Group;g.add(lathe([[c?3:1.9,0],[c?2.6:1.6,.7],[0,.8]],blk(),20));g.rotation.y=s*V;k.put(k.scene,g,m(s*(CW/2+(c?1.6:.8))),m(y),-m(z))}
  for(const y of [48,-48]){const g=new T.Group;g.add(lathe([[2,.05],[0,.05]],dark(),20));g.rotation.y=s*V;k.put(k.scene,g,m(s*CW/2),m(y),-m(D+9))}}

 /* ---- rear: left column with power and ventilation ---- */
 const vs=[],C=[11.6,15.5,19.4,23.3,27.2,31.1,35,38.9];C.forEach(x=>vs.push([x,22.9]));for(let n=0;n<11;n++)for(let c=0;c<3;c++)vs.push([C[c],26.62+n*3.73]);for(let n=0;n<6;n++)C.forEach(x=>vs.push([x,67.5+n*3.86]));for(let n=0;n<6;n++)C.forEach(x=>vs.push([x,97+n*3.86]));for(let n=0;n<2;n++)C.slice(3).forEach(x=>vs.push([x,120.3+n*3.86]));
 {const sh=k.shape([[4.8,.8],[47.2,.8],[47.2,130.6],[4.8,130.6]].map(([x,y])=>[m(rx(x)),m(fy(y))]).reverse());vs.forEach(([x,y])=>holeP(sh,rx(x),fy(y),2.75,2.75,.6));for(const y of [32.9,57.7])holeP(sh,rx(30.8),fy(y),11,11,5.5);const o=k.ext(sh,m(1.6),navy(),m(.06));o.position.z=-m(1.2);R.add(o)}
 {const g=new T.Group;g.add(k.box(m(35),m(112),m(.4),dark()));at(R,25,74,g,-3);PR('rvent',g,8)}
 for(const [id,y] of [['dc1',32.9],['dc2',57.7]]){const g=new T.Group;g.add(lathe([[5.4,-2],[5.4,1.2],[5,1.6],[4.6,1.6],[4.5,-1.5]],nick(),40));g.add(lathe([[4.5,.2],[0,.2]],blk(),32));for(const [x,q] of [[-1,1.4],[1.2,1],[-1,-1.4],[1.2,-1]]){const c=k.cyl(m(.62),m(.15),dark());k.put(g,c,m(x),m(q),m(.25))}for(const a of [V,-V,Math.PI]){const c=k.box(m(1.1),m(1.6),m(.4),nick());k.put(g,c,m(Math.cos(a)*3.9),m(Math.sin(a)*3.9),m(.4));c.rotation.z=a}at(R,30.8,y,g,.4);PR(id,g,4);
  for(const s of [-1,1]){bar(R,23.3,y+s*6.6,26.3,y+s*6.6,W,.45);bar(R,23.3,y+s*6.6,23.3,y+s*3.8,W,.45)}}
 txt(R,'DC POWER 1',23.3,42.6,1.9,{align:'left',z:.5});txt(R,'12V',23.3,45.4,1.9,{align:'left',z:.5});bar(R,28,45.1,30.6,45.1,W,.45);for(const x of [28.2,29.3,30.4])bar(R,x-.25,45.8,x+.25,45.8,W,.45);txt(R,'12.5A MAX',31.2,45.4,1.9,{align:'left',z:.5});txt(R,'DC POWER 2',23.3,48.2,1.9,{align:'left',z:.5});
 thumb(R,23.9,12.8,5,.4);thumb(R,15.5,124.2,5,.4);PR('pullr',pull(R,11.5,40,92.1,.4),5);
 [['P1',16],['P2',36.1],['1',55.8],['2',75.2],['3',94.6],['4',114]].forEach(([s,y])=>txt(R,s,42.9,y,2.1,{z:.5}));

 /* rear: CPU connector panel */
 at(R,175,66,k.box(m(262),m(128),m(.5),dark()),-5);
 plate(R,47.2,.8,305.4,4.8,1.6,navy(),-1.6,.1,.05);plate(R,47.2,126,305.4,130.6,1.6,navy(),-1.6,.1,.05);
 {const o=plate(R,47.6,5.1,302.3,42.9,2,navy(),-1.4,.3);PR('cpurear',o,8)}
 for(const [x0,x1,s] of [[48,62.3,1],[288,302.3,-1]])for(const [i,y0] of [[0,3.9],[1,24.4]]){const sh=new T.Shape,q=(x,y)=>[m(rx(s>0?x0+x:x1-x)),m(fy(y0+y))],pt=[[0,0],[12.3,0],[14.3,2],[14.3,17.6],[12.3,19.6],[0,19.6],[0,14.1]];const arc=[...Array(13)].map((_,a)=>{const t=-V+a/12*Math.PI;return [3.2+Math.cos(t)*4.6,9.6-Math.sin(t)*4.6]});let P0=[...pt,...arc,[0,5]].map(([x,y])=>q(x,y));const o=k.ext(k.shape(s>0?P0.slice().reverse():P0),m(5),blue(),m(.5));o.position.z=m(.5);R.add(o);PR('cpurear',o,8);
  const g=new T.Group;g.add(lathe([[4,0],[4,2.4],[3.7,2.8],[0,2.9]],nick(),32));const l=k.box(m(7.4),m(.9),m(.2),dark());l.rotation.z=.4;l.position.z=m(2.9);g.add(l);at(R,s>0?51.4:298.9,y0+9.5,g,.6)}
 const CY='#28d3dc',ln=(...q)=>{for(let j=0;j<q.length-1;j++)bar(R,q[j][0],q[j][1],q[j+1][0],q[j+1][1],CY,.66)},vt=(s,x,y,h=2)=>txt(R,s,x,y,h,{r:-V,z:.7});
 const jack=(id,x,lan)=>{const g=new T.Group,c=b.rj45(16,13,{led:false});if(!lan)c.rotation.z=Math.PI;g.add(c);if(lan)for(const [q,cc] of [[-4.9,'#e0b51f'],[4.9,'#3fa86a']]){const o=k.box(m(4),m(2),m(.4),mat(cc,{roughness:.35}));k.put(g,o,m(q),m(5.1),m(2.05))}at(R,x,34,g,.6);PR(id,g,4);ln([x-9.6,33.4],[x-9.6,25.2],[x+9.6,25.2],[x+9.6,33.4]);ln([x,25.2],[x,24.2])};
 jack('lan2',105.3,1);jack('lan1',126.4,1);jack('gpirly',246.4,0);vt('LAN2',105.3,18.8,2.3);vt('LAN1',126.4,18.8,2.3);{const a=vt('GPI / RLY\nINTERFACE',246.4,17.2,1.7)}
 const dsub=(id,x,y,w,n,male)=>{const g=new T.Group,h=9.4,ow=k.shape([[-w/2,h/2],[-w/2+1.6,-h/2],[w/2-1.6,-h/2],[w/2,h/2]].map(p=>p.map(m)));const q=k.ext(ow,m(5.4),mat('#d3cec3',{metalness:.85,roughness:.3}),m(.7));g.add(q);const iw=w-3.2,ih=6.6;k.put(g,k.ext(k.shape([[-iw/2,ih/2],[-iw/2+1.2,-ih/2],[iw/2-1.2,-ih/2],[iw/2,ih/2]].map(p=>p.map(m))),m(.2),male?dark():mat('#24272a',{roughness:.6}),0),0,0,m(5.35));
  const a=Math.ceil(n/2),pi=2.77;for(let j=0;j<n;j++){const t=j<a,X=t?(j-(a-1)/2)*pi:(j-a-(n-a-1)/2)*pi,Y=t?1.42:-1.42,c=k.cyl(m(male?.5:.62),m(male?.9:.1),male?gold():dark(),{seg:12});k.put(g,c,m(X),m(Y),m(5.5))}
  for(const s of [-1,1]){const c=k.cyl(m(2.5),m(4.6),nick(),{seg:6});k.put(g,c,m(s*(w/2+3.7)),0,0);const e=k.cyl(m(1.2),m(.1),dark(),{seg:16});k.put(g,e,m(s*(w/2+3.7)),0,m(4.6))}at(R,x,y,g,.5);PR(id,g,4)};
 dsub('gpout',167.5,19,38.6,25,1);dsub('gpin',167.5,34.2,38.6,25,0);dsub('rs232',216,19,17.4,9,0);dsub('alarmio',216,34.2,17.4,9,0);
 for(const y of [12.2,27.5]){ln([139.2,y+3.6],[139.2,y-2],[167.5,y-2],[167.5,y]);ln([144.5,y+4],[144.5,y],[190.6,y],[190.6,y+4]);ln([198.6,y+3.4],[198.6,y-2],[216,y-2],[216,y]);ln([203.6,y+4],[203.6,y],[228.4,y],[228.4,y+4])}
 vt('GP-OUT',139.2,20.4,1.75);vt('GP-IN',139.2,34.8,1.75);vt('RS-232',198.6,20,1.75);vt('ALARM\nI/O',197.4,35.6,1.75);
 const port=['#2fb0a8','#e4445c','#8b55c9','#3e5bd0'],pw=(293-64.6)/16;for(let n=0;n<16;n++){const x0=64.6+n*pw;bar(R,x0,40.9,x0+pw,42.7,port[n%4],.62);txt(R,String(16-n),x0+pw/2,41.8,1.3,{z:.72});}
 /* rear: blank plates of the four card slots */
 for(let i=0;i<4;i++){const y=45.4+i*20.13,c=3,sh=k.shape([[47.8,y+c],[47.8+c,y],[304.7-c,y],[304.7,y+c],[304.7,y+19.7-c],[304.7-c,y+19.7],[47.8+c,y+19.7],[47.8,y+19.7-c]].map(([x,q])=>[m(rx(x)),m(fy(q))]).reverse()),o=k.ext(sh,m(2),navy(),m(.2));o.position.z=-m(1.4);const g=new T.Group;g.add(o);R.add(g);PR('slots',g,8);
  for(let n=0;n<16;n++){const x0=64.6+n*pw+1;for(const q of [1.9,15.6])bar(R,x0,y+q,x0+pw-2.2,y+q+.7,port[n%4],.62)}
  for(const x of [52.4,297.7]){const s=new T.Group;const w=40,z=k.shape([...Array(w*2)].map((_,j)=>{const a=j/w*Math.PI,q=j%2?5.3:5.1;return [m(Math.cos(a)*q),m(Math.sin(a)*q)]}));s.add(k.ext(z,m(3.4),nick(),m(.4)));const l=k.box(m(8.4),m(1.1),m(.2),dark());l.rotation.z=.35;l.position.z=m(3.4);s.add(l);at(R,x,y+9.9,s,.6)}}
 /* rear: right column */
 plate(R,305.6,.8,436.8,130.6,1.4,navy(),-3.2,.3,.1);{plate(R,306.4,2.1,433.2,22.3,2,navy(),-1.8,.3);const w=new T.Group,c=b.rj45(14.6,16,{led:false});c.rotation.z=Math.PI;w.add(c);at(R,401.4,13.2,w,.2);PR('feedr',w,5)}
 txt(R,'LAN / PNL',418.6,18.3,2.2,{z:.3});txt(R,'ECLIPSE HX-DELTA',360.6,18.9,2.7,{z:.3});cross(R,311.4,12,2.6,blk(),.2);cross(R,428.6,11.6,2.6,blk(),.2);
 for(const y of [24.2,58.9,93.7]){const o=plate(R,306.4,y,433.2,y+33.7,2,alu(),-1.8,.2);PR('modr',o,8);for(const x of [311.4,428.1])for(const q of [6.7,26.5])cross(R,x,y+q,2.3,nick(),.2)}
 }
