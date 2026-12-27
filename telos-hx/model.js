/* 3D model of the Telos Hx1 and Hx2. S = 0.024 units per mm, z = 0 at the front panel.
   Front: maker's photo in the quick-start guide, 3.558 px per mm (panel 482.6 mm wide). Back: 2550 px photo in the manual, scaled on the 19 x 24 mm screw holes of the XLR sockets.
   Depth 240 mm is worked out from the pictures (hole pattern in the lid), not published. Needs HDParts and TWKit. */
const HXMAT={idle:'.......|.......|...#...|.......|.......',none:'.......|.......|.#####.|.......|.......',r0:'.......|..###..|..###..|..###..|.......',r1:'.#####.|.#####.|.##.##.|.#####.|.#####.',r2:'.#####.|.#...#.|.#...#.|.#...#.|.#####.',
 air:'...#.#.|##..#.#|##..#.#|##..#.#|...#.#.',hold:'##...##|#.###.#|#.###.#|#.###.#|##...##',V:'.#...#.|.#...#.|.#...#.|..#.#..|...#...',S:'...###.|..#....|...###.|.....#.|..###..',T1:'###..#.|.#...#.|.#...#.|.#...#.|.#...#.',T2:'###.##.|.#....#|.#...#.|.#..#..|.#..###'};
function HXModel(k,two){
const S=.024,DEP=240,X=TWKit(k,S,{dep:DEP,case:'#b9bbbd',face:'#c6c8ca'}),{T,P,F,B,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P;
const AL=k.mat('#9b9ea1',{metalness:.4,roughness:.46}),AL2=k.mat('#8c8f92',{metalness:.4,roughness:.48}),LID=m('#0e0f10',.75),GL=m('#060708',.25),BLK=m('#101113',.6);
AL.color=P.C('#c4c7ca');AL2.color=P.C('#b7babd');LID.roughness=.92;
const fx=x=>(x/2+100-950.5)/3.558,fy=y=>(331-y)/7.116,mir=(id,o)=>o;
/* ---------- front panel: 482.6 x 44 mm with stepped corners, holes and windows ---------- */
const W=482.6,H=44,shift=140.4,win=two?[0,shift]:[0];
const stad=(x0,x1,y0,y1,n=28)=>{const r=(y0-y1)/2,c=(y0+y1)/2,o=[];for(let i=0;i<=n;i++){const a=Math.PI/2-i/n*Math.PI;o.push([x1-r+Math.cos(a)*r,c+Math.sin(a)*r])}for(let i=0;i<=n;i++){const a=-Math.PI/2-i/n*Math.PI;o.push([x0+r+Math.cos(a)*r,c+Math.sin(a)*r])}return o};
const w0=fx(448),w1=fx(1178),wt=fy(221),wb=fy(446),gx=fx(568),gt=fy(227),gb=fy(440);
const btn=[['on',257],['hold',335],['off',413]],bx=fx(1261);
{const g=new T.Group,ear=[];for(const s of [-1,1])for(const y of [16,-15.6])ear.push(rr(s*232.6,y,10,7.2,3.6,8));
 const pw=18,ph=13;/* thinner corners around the rack holes */
 const a=W/2,b=H/2,out=[[-a+pw,-b],[a-pw,-b],[a-pw,-b+ph-6],[a-pw+1.8,-b+ph-1.8],[a-pw+6,-b+ph],[a,-b+ph],[a,b-ph],[a-pw+6,b-ph],[a-pw+1.8,b-ph+1.8],[a-pw,b-ph+6],[a-pw,b],[-a+pw,b],[-a+pw,b-ph+6],[-a+pw-1.8,b-ph+1.8],[-a+pw-6,b-ph],[-a,b-ph],[-a,-b+ph],[-a+pw-6,-b+ph],[-a+pw-1.8,-b+ph-1.8],[-a+pw,-b+ph-6]];
 const h=[];for(const d of win){h.push(stad(w0+d,w1+d,wt,wb));for(const [,y] of btn)h.push(rr(bx+d,fy(y),9.9,7.3,1.2,4))}
 put(g,holed(out,h,2.2,AL,.25),0,0,-2.2);put(g,holed(rr(0,0,W,H,.4,2),[...ear,...win.map(d=>rr((w0+w1)/2+d,0,w1-w0-6,wt-wb-4,2)),...win.map(d=>rr(bx+d,0,9.9,30,1))],3.2,AL,.2),0,0,-5.4);
 F.add(k.part('ears',g,{zoom:13,at:[-232*S,21*S,0],n:[-.2,.2,1]}));}
for(const s of [-209.4,210])for(const y of [83,-87]){const g=new T.Group,q=y/7.116;put(g,cy(4.1,2.6,m('#1a1b1d',.45),{top:3.7}),0,0,0);const h=cy(2,.06,HOLE,{seg:6});put(g,h,0,0,2.6);put(F,g,s,q,0)}
{const g=new T.Group;put(g,rb(39.2,12,1.1,1.8,m('#0b0c0d',.3),.25),0,0,0);X.on(g,1.1);X.ink('#c9ccce');tx('Telos',6.4,0,-.2,{w:600,it:1});put(F,g,145.9,-.4,0)}
/* ---------- display window, meters, line status and buttons ---------- */
const lens=(w,h,z)=>rb(w,h,.25,.5,m('#3a3c3e',.55),.1),lit=(w,h)=>{const o=rb(w,h,.32,.5,new T.MeshBasicMaterial({color:'#fff',toneMapped:false}));o.userData.ink=1;o.traverse(e=>e.userData.ink=1);return o};
win.forEach((d,n)=>{const id=(two?['a','b'][n]:'a'),G=new T.Group;
 /* sloped rim, light recess, black window */
 put(F,holed(stad(w0+d,w1+d,wt,wb),[stad(w0+1.2+d,w1-.6+d,wt-.9,wb+.6)],1.1,AL2,.1),0,0,-1.3);
 put(F,holed(stad(w0+.4+d,w1-.3+d,wt-.3,wb+.3),[],.6,AL2,0),0,0,-2);
 const r=(gt-gb)/2,c=(gt+gb)/2,o=[[gx+1.4+d,gt],[gx+.4+d,gt-.4],[gx+d,gt-1.4],[gx+d,gb+1.4],[gx+.4+d,gb+.4],[gx+1.4+d,gb]],x1=w1-.4+d;for(let i=0;i<=30;i++){const a=-Math.PI/2+i/30*Math.PI;o.push([x1-r+Math.cos(a)*r,c+Math.sin(a)*r])}
 put(F,holed(o,[],.8,GL,0),0,0,-1.55);
 const Z=-.75;X.on(F,Z);X.ink('#c3c6c6');
 const rows=[...Array(8)].map((_,i)=>fy(397-i*17.86)),cols={snd:668,rcv:725,lo:846,hi:903};
 tx('dBr',2.2,fx(697)+d,fy(242),{w:500});tx('EQ',2.2,fx(875)+d,fy(242),{w:500});
 [['+20',264],['0',299],['-12',334],['-24',370],['-36',405]].forEach(([t,y])=>{tx(t,2.1,fx(697)+d,fy(y),{w:500});for(const x of [668,725]){X.ink('#8d9090');X.path([[fx(x-7)+d,fy(y-1)],[fx(x+7)+d,fy(y-1)]],.2);X.ink('#c3c6c6')}});
 [['+8',264],['0',334],['-8',405]].forEach(([t,y])=>{tx(t,2.1,fx(875)+d,fy(y),{w:500});for(const x of [846,903]){X.ink('#8d9090');X.path([[fx(x-7)+d,fy(y-1)],[fx(x+7)+d,fy(y-1)]],.2);X.ink('#c3c6c6')}});
 [['SND',671],['RCV',728],['LO',848],['HI',905]].forEach(([t,x])=>tx(t,2.1,fx(x)+d,fy(426),{w:500}));tx('LINE',2.1,fx(1059)+d,fy(293),{w:500});if(!n)tx(two?'Hx2':'Hx1',5.2,fx(1052)+d,fy(413),{w:900});
 const COL=i=>i==7?'#ff3a1c':i==6?'#ffe24a':'#5dff3c';
 for(const [key,x] of Object.entries(cols)){const g=new T.Group,L=[];rows.forEach((y,i)=>{put(g,lens(3.4,1.35),0,y,0);const q=lit(3.4,1.35);q.material.color=P.C(key=='lo'||key=='hi'?'#5dff3c':COL(i));put(g,q,0,y,.04);L.push(q)});
  const s=st=>{const v=st?.hy?.[n]?.[key]||0;L.forEach((q,i)=>q.visible=!!(v>>i&1))};k.screens.push(s);s();X.on(F,Z+.02);X.put(key+id,g,fx(x)+d,0,{zoom:4,at:[0,6*S,0]})}
 {const g=new T.Group,L=[];put(g,rb(9.8,7.6,.1,.3,m('#0c140d',.5)),0,0,0);const G1=new T.SphereGeometry(.36*S,10,8);for(let r=0;r<5;r++)for(let c=0;c<7;c++){const q0=new T.Mesh(G1,m('#24401f',.5)),q=new T.Mesh(G1,new T.MeshBasicMaterial({color:P.C('#b8ff2e'),toneMapped:false}));q.userData.ink=1;q.scale.setScalar(1.25);put(g,q0,(c-3)*1.27,(2-r)*1.27,.14);put(g,q,(c-3)*1.27,(2-r)*1.27,.16);L.push(q)}
  const s=st=>{const v=(st?.hy?.[n]?.mat||'').replace(/\|/g,'');L.forEach((q,i)=>q.visible=v[i]=='#')};k.screens.push(s);s();X.on(F,Z);X.put('line'+id,g,fx(1056)+d,fy(339),{zoom:3.6})}
 for(const [b,y] of btn){const g=new T.Group;put(g,rb(9.2,6.6,4.4,1,m('#17181a',.42),.55),0,0,-2.6);X.on(g,1.8);X.ink('#eef0f0');
  if(b=='off'){X.path([[-1.9,-1.9],[1.9,-1.9],[1.9,1.9],[-1.9,1.9],[-1.9,-2.05]],.38);put(g,cy(.75,.05,new T.MeshBasicMaterial({color:P.C('#eef0f0')}),{seg:24}),0,0,1.82)}
  if(b=='hold'){put(g,bb(2.9,2.7,.05,new T.MeshBasicMaterial({color:P.C('#eef0f0')})),0,0,1.82);for(const s of [-1,1])X.path([[s*1.9,1.8],[s*2.6,1.8],[s*2.6,-1.8],[s*1.9,-1.8]],.36)}
  if(b=='on'){X.path([[-2.4,.75],[-1.6,.75],[-1.6,-.75],[-2.4,-.75],[-2.4,.75]],.4);put(g,X.lift(k.mesh(new T.ShapeGeometry(P.shape([[-1.6,-.8],[-.2,-2],[-.2,2],[-1.6,.8]])),new T.MeshBasicMaterial({color:P.C('#eef0f0')}))),0,0,1.9);for(const r of [1,1.8,2.6])X.path([...Array(9)].map((_,i)=>{const a=(-.6+i*.15);return [.1+Math.cos(a)*r,Math.sin(a)*r]}),.26)}
  X.on(F,0);X.put(b+id,g,bx+d,fy(y),{zoom:4,press:.02})}
});
/* ---------- case and lid ---------- */
{const g=new T.Group,w=437;const hole=[];for(let r=0;r<4;r++)for(let c=0;c<13-(r%2);c++)hole.push(circ(-22-(c+(r%2)/2)*10,11-r*8.6,2.3,14));
 const side=(s,h)=>{const o=holed([[-5.5,-20.8],[-DEP+1.4,-20.8],[-DEP+1.4,19.4],[-5.5,19.4]],h,1.4,AL2,.05);o.rotation.y=-Math.PI/2;o.material.side=T.DoubleSide;put(g,o,s*(w/2-.7)+.7,0,0)};
 side(-1,hole);side(1,[]);put(g,bb(w,1.2,DEP-6,AL2),0,-21.4,-DEP+.6);put(g,bb(w-6,38,.3,HOLE),0,-1,-6.4);{const q=bb(.3,38,150,HOLE);put(g,q,-w/2+6,-1,-160)}
 root.add(k.part('case',g,{zoom:16,at:[210*S,-10*S,-120*S],n:[.8,.2,.5]}));
 const v=new T.Group,hs=[],zc=-110;for(let r=0;r<7;r++)for(let c=0;c<25-(r%2);c++)hs.push(circ((c-12+(r%2)/2)*10,zc-(r-3)*8.6,2.25,16));
 const L=holed([[-w/2,-5.6],[-w/2,-DEP+.4],[w/2,-DEP+.4],[w/2,-5.6]],hs,1.2,LID,.1);L.rotation.x=-Math.PI/2;L.scale.y=-1;L.material.side=T.DoubleSide;put(v,L,0,20.1,0);put(v,bb(260,.2,70,HOLE),0,16,zc-35);
 for(const [x,z] of [[-140,-9],[0,-9],[140,-9],[-140,-DEP+5],[0,-DEP+5],[140,-DEP+5],[-213,-58],[213,-58],[-213,-180],[213,-180]]){const q=X.phil(v,0,0,0,2.7,m('#2a2b2d',.4));q.rotation.x=-Math.PI/2;q.position.set(x*S,21.2*S,z*S)}
 root.add(k.part('lid',v,{zoom:14,at:[0,21.5*S,-110*S],n:[0,1,.3]}))}
/* ---------- back ---------- */
const rx=x=>(x-1906)/7.2,ry=y=>(395-y)/7.2,R=x=>rx(x+1875);
const cut=[],HD=two?[0,837]:[0];
put(B,bb(437,41.4,1.4,AL2),0,-.4,-1.4);X.on(B);X.ink('#1e1f21');
for(const [x,y] of [[380,302],[380,478],[3436,297],[3438,473]]){const g=new T.Group;put(g,cy(2.7,.5,CHR),0,0,0);put(g,cy(1.3,.6,NI),0,0,.5);put(g,cy(.6,.05,HOLE),0,0,1.1);put(B,g,rx(x),ry(y),0)}
const rj=()=>{const g=new T.Group,SH=k.mat('#b9b6a8',{metalness:.7,roughness:.4}),o=[[-5.4,-4.6],[5.4,-4.6],[5.4,2.6],[3.2,2.6],[3.2,4.6],[2,4.6],[2,6.2],[-2,6.2],[-2,4.6],[-3.2,4.6],[-3.2,2.6],[-5.4,2.6]];put(g,holed(rr(0,0,13.2,15.4,.4,2),[o],1.6,SH,.1),0,0,0);put(g,bb(12,14,.05,HOLE),0,0,.02);for(let i=0;i<4;i++)put(g,bb(.4,2.6,.4,GOLD),(i-1.5)*1.02,-3.2,.1);return g};
const scr=(x,y)=>X.phil(B,rx(x),ry(y),0,2.3,m('#1c1d1f',.45));
HD.forEach((d,n)=>{const id=two?['a','b'][n]:'a',no=two?' #'+(n+1):'';
 {const g=new T.Group;put(g,bb(7.4,6.6,.25,m('#8b8e92',.5)),0,0,0);put(g,rb(5.8,5.4,5,.3,m('#4b4e52',.5),.2),0,0,.1);const s=st=>g.children[1].position.z=(st?.mic?.[n]?-2.6:.1)*S;k.screens.push(s);X.put('mic'+id,g,rx(485+d),ry(441),{zoom:4})}
 tx('MIC',2.1,rx(489+d),ry(393),{w:500});tx('LINE',2.1,rx(488+d),ry(481),{w:500});
 {const G=(y,up)=>{const g=new T.Group,q=new T.MeshBasicMaterial({color:P.C('#1e1f21')});put(g,bb(5.4,.35,.05,q),0,0,0);put(g,bb(3.6,up?2.2:.6,.05,q),0,up?1.1:.3,0);put(B,g,rx(488+d),ry(y),.06)};G(408,0);G(510,1)}
 {const c=[rx(551+d),ry(431)],sh=[],a0=-1.95,a1=2.0;for(let i=0;i<=40;i++){const t=i/40,a=a0+t*(a1-a0),r=9.2-t*4.4;sh.push([Math.cos(a)*r,Math.sin(a)*r])}for(let i=0;i<=40;i++){const a=a1-i/40*(a1-a0);sh.push([Math.cos(a)*4.4,Math.sin(a)*4.4])}const q=X.lift(k.mesh(new T.ShapeGeometry(P.shape(sh)),new T.MeshBasicMaterial({color:P.C('#1a1b1d'),side:T.DoubleSide})));put(B,q,...c,.07);
  const g=new T.Group;put(g,cy(4.1,.3,m('#d5d6d7',.5)),0,0,0);put(g,cy(3.5,3,m('#6f7a80',.4),{top:3.3}),0,0,.2);const sl=bb(.7,5.4,.1,HOLE);put(g,sl,0,0,3.18);X.put('pot'+id,g,...c,{zoom:4});
  tx('INPUT\nLEVEL',1.9,rx(556+d),ry(352),{w:500});tx('+4',1.9,rx(557+d),ry(381),{w:500});tx('+8',1.9,rx(523+d),ry(398),{w:500});tx('-10',1.9,rx(530+d),ry(508),{w:500})}
 const xl=(kind,pid,x)=>{const g=X.shell(kind),q=new T.Group;g.traverse(e=>{const c=e.material?.color;if(c&&c.r+c.g+c.b<.6&&e.material!=HOLE)e.material=BLK});g.scale.setScalar(1.09);q.add(g);X.put(pid,q,rx(x+d),ry(386),{zoom:5})};
 xl('f3','send'+id,717);xl('m3','rcvo'+id,928);for(const x of [647,858])scr(x+d,298);for(const x of [783,998])scr(x+d,472);
 tx('SEND IN'+no,3,rx(735+d),ry(513),{w:600});tx('RCV OUT'+no,3,rx(945+d),ry(513),{w:600});
 X.put('phone'+id,rj(),rx(1116+d),ry(424),{zoom:4.4});X.put('tel'+id,rj(),rx(1230+d),ry(424),{zoom:4.4});tx('PHONE',3,rx(1119+d),ry(351),{w:600});tx('LINE',3,rx(1232+d),ry(351),{w:600});
 if(two){const a=n?1284:450,b=n?2111:1277,c=n?1861:1021;X.path([[rx(a),ry(290)],[rx(a),ry(271)],[rx(c-80),ry(271)]],.3);X.path([[rx(c+80),ry(271)],[rx(b),ry(271)],[rx(b),ry(290)]],.3);tx('HYBRID'+no,3,rx(c),ry(271),{w:700})}
});
{const g=P.de9();X.put('remote',g,R(395),ry(432),{zoom:5});tx('REMOTE',3,R(391),ry(373),{w:600})}
tx('ON',2,R(522),ry(411),{w:500});tx('OFF',2,R(522),ry(473),{w:500});{const q=new T.MeshBasicMaterial({color:P.C('#1e1f21')});put(B,bb(2.6,6,.03,q),R(522),ry(442),.03);put(B,bb(2.1,2.7,.03,new T.MeshBasicMaterial({color:P.C('#e6e7e8')})),R(522),ry(452),.05)}
[['set','SETTINGS','SW1',635],['opt','OPTIONS','SW2',811]].forEach(([id,t,sw,x],n)=>{const g=new T.Group;put(g,rb(24,12.6,.8,.3,BLK),0,0,0);put(g,rb(22.6,11,3.4,.3,m('#d8281f',.5),.2),0,0,.2);X.on(g,3.95);X.ink('#ffffff');tx('ON',1.6,-9,3.7,{w:600});tx('GH',1.8,8.4,3.9,{w:500});
 const L=[];for(let i=0;i<8;i++){const q=(i-3.5)*2.6;put(g,bb(1.6,3.9,.05,HOLE),q,.3,3.86);const b=bb(1.3,1.7,.7,m('#f4f4f2',.5));put(g,b,q,-.7,3.8);L.push(b);tx(''+(i+1),1.5,q,-3.6,{w:500})}
 const s=st=>{const v=st?.sw?.[n]??(n?'10000000':'00000110');L.forEach((b,i)=>b.position.y=(v[i]=='1'?1.3:-.7)*S)};k.screens.push(s);s();X.on(B);X.ink('#1e1f21');X.put(id,g,R(x),ry(441),{zoom:4.4});tx(t,3,R(x+(n?-4:2)),ry(379),{w:600});tx(sw,2.5,R(x),ry(505),{w:600});
 const a=x-82,b=x+80,h=t=='SETTINGS'?68:62,c=x+(n?-4:2);X.path([[R(a),ry(389)],[R(a),ry(379)],[R(c-h),ry(379)]],.25);X.path([[R(c+h),ry(379)],[R(b),ry(379)],[R(b),ry(389)]],.25)});
tx('TELOS SYSTEMS\ntelos-systems.com\nMade in China',2.9,R(719),ry(318),{w:500});
tx('SERIAL #',1.8,R(1013),ry(357),{w:600});{const p=rr(R(1013),ry(406),26.4,10.6,1.6,4);X.path([...p,p[0]],.22)}
{const g=P.iec(),q=new T.Group;g.rotation.z=-Math.PI/2;q.add(g);X.put('ac',q,R(1286),ry(372),{zoom:5});for(const x of [1142,1436])X.phil(B,R(x),ry(372),0,3.1,CHR)}
{const c=[R(1148),ry(500)],t=[[-4.6,-3.4],[4.6,-3.4],[0,4.4]];X.path([...t,t[0],[-4.1,-3.4]].map(p=>[p[0]+c[0],p[1]+c[1]]),.5);tx('!',5,c[0],c[1]-.6,{w:800});tx('100 - 240 V~\n60/50 Hz\n0.15 - 0.075 A',2.3,R(1283),ry(494),{w:500})}
for(const [x,e] of [[1396,0],[1432,1]]){const c=[R(x),ry(490)];X.path([...Array(15)].map((_,i)=>{const a=Math.PI/2+i/14*Math.PI;return [c[0]+2+Math.cos(a)*3,c[1]+Math.sin(a)*3]}),.6);if(e)X.path([[c[0]-1,c[1]],[c[0]+1.6,c[1]]],.6)}
X.done()}
