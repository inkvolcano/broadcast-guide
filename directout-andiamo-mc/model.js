/* 3D model of the DirectOut ANDIAMO.MC. S = 0.024 units per mm, z = 0 at the front panel.
   Front and back: pictures on pages 6 and 14 of the hardware guide. Front 1.712 picture points per mm (482.6 mm wide), back 1.716, checked on the 47 mm between the screws of a 25-pin socket.
   Depth 254 mm: technical data. Needs HDParts, TWKit and panel.js. */
function MCModel(k,sc){
const S=.024,DEP=254,W=482.6,H=88,X=TWKit(k,S,{dep:DEP,case:'#4a4b4e',face:'#303134'}),{T,P,F,B,m,bb,HOLE,root,tx,holed,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P,{fx,fy}=MCP;
const FACE=m('#333537',.85),FACE2=m('#383a3c',.85),CASE=m('#121315',.75),PLA=m('#17181a',.55),SIL=k.mat('#6d7073',{metalness:.45,roughness:.42}),WH='#eceeee',WHT=m('#c9cbca',.7),DK='#17191b';
/* picture of the front: points to mm */
const px=x=>(x-415)/1.7124,py=y=>(96.4-y)/1.7124,R=(x0,y0,x1,y1)=>[(x0+x1)/2,(y0+y1)/2,x1-x0,Math.abs(y0-y1)],box=(x0,y0,x1,y1,w=.22)=>{const [x,y,a,b]=R(x0,y0,x1,y1),p=rr(x,y,a,b,.5,2);X.path([...p,p[0]],w)},white=(g,x0,y0,x1,y1)=>{const [x,y,a,b]=R(x0,y0,x1,y1);const q=bb(a,b,.05,WHT);q.castShadow=false;put(g,q,x,y,0)};
{const slots=[];for(const x of [-232.3,232.3])for(const y of [38,-38.1])slots.push(rr(x,y,10.1,7.9,3.7,8));
 const g=new T.Group,a=W/2,b=H/2,w=18,h=14,c=5,o=[[-a+w,-b],[a-w,-b],[a-w,-b+h-c],[a-w+c,-b+h],[a,-b+h],[a,b-h],[a-w+c,b-h],[a-w,b-h+c],[a-w,b],[-a+w,b],[-a+w,b-h+c],[-a+w-c,b-h],[-a,b-h],[-a,-b+h],[-a+w-c,-b+h],[-a+w,-b+h-c]];
 put(g,holed(rr(0,0,W,H,1.4,4),slots,3,FACE2,.3),0,0,-3.6);put(g,holed(o,[],.8,FACE,.3),0,0,-.8);F.add(k.part('ears',g,{zoom:14,at:[-228*S,0,0],n:[-.25,.2,1]}))}
{const g=new T.Group;for(const x of [-212.3,212.3])for(const y of [23.7,-21.5]){const q=new T.Group,L=38,w=12.6,D=27,s=[[-L/2,0],[L/2,0],[L/2,D-8],[L/2-1,D-4],[L/2-4,D-1],[L/2-8,D],[-L/2+8,D],[-L/2+4,D-1],[-L/2+1,D-4],[-L/2,D-8]],i=[[-L/2+4.5,-1],[L/2-4.5,-1],[L/2-4.5,D-9],[L/2-8,D-5],[-L/2+8,D-5],[-L/2+4.5,D-9]],u=holed(s,[i],w-2,SIL,1);u.rotation.set(Math.PI/2,Math.PI/2,0);put(q,u,-w/2+1,0,0);put(g,q,x,y,0)}
 F.add(k.part('handles',g,{zoom:9,at:[-212*S,23*S,20*S],n:[-.4,.3,1]}))}
X.on(F);X.ink('#'+P.C('#2f3133').getHexString());for(const s of [-1,1]){const t=tx('D.O.TEC',11.5,s*231,0,{w:600});t.rotation.z=-s*Math.PI/2}
X.ink(WH);const left=(t,h,x,y,o)=>{const q=tx(t,h,0,y,o);q.geometry.computeBoundingBox();q.position.x=x*S-q.geometry.boundingBox.min.x;return q.geometry.boundingBox.max.x/S-q.geometry.boundingBox.min.x/S};
left('32 channel MADI AD/DA Converter and Microphone Amplifier',2.1,px(70.4),py(29.6),{w:600});left('DirectOut Technologies',2.1,px(70.7),py(164.6),{w:600});X.path([[px(128.5),py(165.6)],[px(721),py(165.6)]],.3);left('ANDIAMO.MC',2.3,px(726),py(165.4),{w:600});
/* large name, only outlined */
{const c=document.createElement('canvas');c.width=1536;c.height=256;const q=c.getContext('2d');q.font='bold 212px Arial, Helvetica, sans-serif';q.textAlign='center';q.textBaseline='middle';q.lineWidth=6;q.strokeStyle='#d3d6d7';const w=q.measureText('ANDIAMO.MC').width;q.setTransform(1420/w,0,0,1,768,136);q.strokeText('ANDIAMO.MC',0,0);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=k.mesh(new T.PlaneGeometry(82.6*1536/1420*S,82.6*1536/1420/6*S),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));o.castShadow=false;put(F,o,px(363),py(98.2),.12)}
/* lights: grey lens, bright lens on top when lit */
const lens=m('#83878a',.35),G0=new T.CircleGeometry(1.2*S,24),glow=new T.CircleGeometry(1.8*S,24);
const lamp=(g,x,y,c)=>{const o=put(g,cy(1.35,.35,lens,{top:1.1}),x,y,0),a=new T.Mesh(glow,new T.MeshBasicMaterial({color:P.C(MCC[c]),transparent:true,opacity:.28,depthWrite:false})),q=new T.Mesh(G0,new T.MeshBasicMaterial({color:P.C(MCC[c]),toneMapped:false}));for(const e of [a,q])e.userData.ink=1;put(g,a,x,y,.3);put(g,q,x,y,.42);return v=>{q.visible=v>0;a.visible=v>1;if(v)q.material.color.copy(P.C(MCC[c])).multiplyScalar(v>1?1:.42)}};
/* 32 columns. st.ch = {p48:[...],pad:[...]}, st.sel = channel in the menu, st.fw = firmware shown at the start, st.off = no power */
const colx=c=>px(78.9+Math.floor(c/8)*145.13+c%8*17.09),OV=[4,19],HI=[1,4,5,10,18,19,27],LO=[7,8,14,15,23,30,31],OUT=c=>LO.includes(c)?0:HI.includes(c)?2:1;
const strip=(id,rows,at,deco)=>{const g=new T.Group;X.on(g);deco(g);const ls=[];for(const [y,c,f] of rows)for(let i=0;i<32;i++)ls.push([lamp(g,colx(i),py(y),c),f,i]);const s=(st={})=>ls.forEach(([l,f,i])=>l(st.off?0:f(i,st)));k.screens.push(s);s();F.add(k.part(id,g,{zoom:12,at:[-40*S,py(at)*S,0]}));X.on(F)};
const each=f=>{for(let n=0;n<4;n++)f(n,n*145.13)};
const dim=(f)=>(i,st)=>st.fw?0:st.sel===i?2:st.sel>=0?0:f(i);
strip('meterin',[[48.6,'r',dim(i=>OV.includes(i)?2:0)],[56.8,'y',dim(i=>HI.includes(i)?2:0)],[69.3,'g',dim(i=>LO.includes(i)?0:2)]],58,g=>each((n,d)=>{white(g,px(70+d),py(42.1),px(207.1+d),py(34.6));X.ink(DK);tx(`MIC/LINE INPUT ${n*8+1}-${n*8+8}`,2.4,px(138.5+d),py(38.4),{w:700});X.ink(WH);for(let i=0;i<7;i++){const x=(colx(n*8+i)+colx(n*8+i+1))/2;tx('OVR',1.3,x,py(48.6),{w:600});tx('-6',1.3,x,py(56.8),{w:600});tx('-18',1.3,x,py(69.3),{w:600})}box(px(70+d),py(85),px(207.1+d),py(78.2));for(let i=0;i<8;i++)tx(''+(n*8+i+1),3,colx(n*8+i),py(81.5),{w:600})}));
strip('chset',[[124.6,'y',(i,st)=>st.fw?0:st.ch?.p48[i]?2:0],[132.9,'g',(i,st)=>st.fw?(i==0?2:0):st.ch?.pad[i]?2:0]],128,g=>each((n,d)=>{box(px(70+d),py(117.5),px(207.1+d),py(110.8));for(let i=0;i<8;i++)tx(''+(n*8+i+1),3,colx(n*8+i),py(114.2),{w:600});if(n<3){tx('P48',1.3,px(212+d),py(124.6),{w:600});tx('PAD',1.3,px(212+d),py(132.9),{w:600})}}));
strip('meterout',[[145.4,'g',(i,st)=>st.fw?(i==1?2:0):OUT(i)]],148,g=>each((n,d)=>{white(g,px(70+d),py(141),px(207.1+d),py(137.9));if(n<3)tx('SIG',1.3,px(212+d),py(145.4),{w:600});box(px(70+d),py(159.6),px(207.1+d),py(151.8));tx(`D/A OUTPUT ${n*8+1}-${n*8+8}`,2.4,px(138.5+d),py(155.7),{w:600})}));
/* right part: groups of lights */
const G={psu:[459,221,801,251],sens:[459,255,801,424],proto:[459,441,801,509],clock:[459,524,683,658],rate:[696,524,801,658],bank:[459,664,563,768],level:[577,664,683,768],format:[696,664,801,768]},inG=(id,u,v)=>{const b=G[id];return u>=b[0]&&u<=b[2]&&v>=b[1]&&v<=b[3]};
for(const id in G){const b=G[id],g=new T.Group,cx=fx((b[0]+b[2])/2),cyy=fy((b[1]+b[3])/2),x=u=>fx(u)-cx,y=v=>fy(v)-cyy;X.on(g);X.ink(WH);
 for(const w of MCP.WHITE)if(inG(id,w[0],w[1]))white(g,x(w[0]),y(w[3]),x(w[2]),y(w[1]));for(const w of MCP.BOX)if(inG(id,w[0],w[1]))box(x(w[0]),y(w[3]),x(w[2]),y(w[1]),.3);if(id=='sens')X.path(MCP.LINE.map(q=>[x(q[0]),y(q[1])]),.25);if(id=='clock')X.path(MCP.TIE.map(q=>[x(q[0]),y(q[1])]),.25);
 const say=(t,u,v,h,d)=>{X.ink(d?DK:WH);tx(t,h,x(u),y(v),{w:700})};for(const t of MCP.T)if(inG(id,t[1],t[2]))say(t[0],t[1],t[2],1.75,t[3]);
 const f={};for(const l of MCP.L)if(l.g==id){f[l.id]=lamp(g,x(l.x),y(l.y),l.c);say(l.t,l.tx,l.y,1.85,l.d)}
 const s=st=>{const v=st?.off||st?.fw?{psu1:st.off?0:2,psu2:st.off?0:2}:st?.l||MC0;for(const i in f)f[i](v[i]||0)};k.screens.push(s);s();put(F,k.part(id,g,{zoom:id=='sens'||id=='proto'?4.4:3.8,at:[0,0,0]}),cx,cyy,0);X.on(F)}
X.ink(WH);for(const [id,,u,v] of MCP.BTN){const g=new T.Group;put(g,cy(3.9,.06,HOLE),0,0,.02);put(g,cy(3.35,5.2,m('#1b1c1e',.45),{top:3}),0,0,-.6);X.put(id,g,fx(u),fy(v),{zoom:4,press:.03})}
const tri=(x,y,s)=>{const o=k.mesh(new T.ShapeGeometry(P.shape([[-1.1,-1*s],[1.1*1,-1*s],[0,1*s]])),new T.MeshBasicMaterial({color:WH,side:T.DoubleSide}));o.castShadow=false;put(F,o,x,y,.12)};
for(const [a,b] of [[55.7,61.1],[131.8,137.1]]){tri(px(660.7),py(a),1);tri(px(660.7),py(b),-1)}tx('SET',1.9,px(660.7),py(82.6),{w:600});tx('SELECT',1.9,px(660.7),py(157),{w:600});
/* ---------- case ---------- */
const BW=431.8,BH=86.5;{const g=new T.Group;put(g,bb(BW,BH,DEP-6,CASE),0,0,-DEP+1.6);for(const s of [-1,1])for(const y of [23,-37]){const q=cy(3.4,1.6,m('#0e0f10',.5));q.rotation.y=s*Math.PI/2;put(g,q,s*BW/2,y+7,-DEP+9)}root.add(k.part('case',g,{zoom:15,at:[0,BH/2*S,-120*S],n:[.2,1,.4]}))}
/* ---------- back: picture enlarged 2.8 times ---------- */
const rx=x=>(x/2.8-414.2)/1.716,ry=y=>(258.6-y/2.8)/1.716;put(B,rb(BW,BH,1.6,.6,m('#1a1b1f',.6),.2),0,0,-1.6);X.on(B);X.ink(WH);const t6=(t,h,x,y,w=600)=>tx(t,h,rx(x),ry(y),{w});
const inlet=(id,x,y)=>{const g=new T.Group,hx=[[-25,0],[-19,8],[-15,17.5],[15,17.5],[19,8],[25,0],[19,-8],[15,-17.5],[-15,-17.5],[-19,-8]];put(g,holed(hx,[],1.6,PLA,.4),0,0,0);const cav=[[-13.2,-1],[13.2,-1],[13.2,9],[9.5,12.8],[-9.5,12.8],[-13.2,9]];put(g,holed(cav.map(p=>[p[0]*1.07,p[1]*1.07-.4]),[cav],3.2,PLA,.3),0,0,1.4);put(g,holed(cav,[],.1,HOLE,0),0,0,1.65);
 for(const [a,b] of [[-7,4],[0,7.6],[7,4]])put(g,bb(2,4.4,3.6,NI),a,b,1.7);put(g,rb(24,12,2.6,.8,m('#232427',.5),.3),0,-9,1.5);put(g,bb(8,1,.6,HOLE),0,-13.4,4);
 for(const s of [-1,1])put(g,cy(3,3,CHR,{seg:6,top:2.4}),s*18.6,0,1.6);
 /* wire clip that holds the plug, hanging open as in the picture */
 const V=(a,b,c)=>new T.Vector3(a*S,b*S,c*S),c=new T.CurvePath,p=[[-18.6,0,5.4],[-14.2,-1,6],[-14.2,-26,6.6],[-9,-26,6.6],[-7.6,-23.4,6.6],[7.6,-23.4,6.6],[9,-26,6.6],[14.2,-26,6.6],[14.2,-1,6],[18.6,0,5.4]].map(q=>V(...q));for(let i=1;i<p.length;i++)c.add(new T.LineCurve3(p[i-1],p[i]));g.add(k.mesh(new T.TubeGeometry(c,140,.75*S,8),NI));
 X.put(id,g,rx(x),ry(y),{zoom:5.5})};
const rock=(id,x,y)=>{const g=new T.Group;put(g,rb(21,14.2,1.6,.6,PLA,.3),0,0,0);put(g,bb(16.4,10.8,.05,HOLE),0,0,1.62);const q=new T.Group;put(q,rb(15.8,10.2,3.2,.6,m('#101112',.4),.4),0,0,-1.4);X.on(q,1.85);tx('O',3.6,-4.4,0,{w:500});X.path([[2.6,0],[6,0]],.45);put(g,q,0,0,1.2);const s=st=>q.rotation.y=st?.off?-.13:.13;k.screens.push(s);s();X.on(B);X.put(id,g,rx(x),ry(y),{zoom:4})};
const dsub=(g,n,sp,w)=>{const d=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};put(g,rb(w+11.4,12.4,.8,1.4,CHR,.2),0,0,0);put(g,holed(d(w,11,2,2.4),[d(w-3,8.2,1.7,1.8)],5.4,CHR,.3),0,0,.6);put(g,holed(d(w-2.8,8.4,1.7,1.8),[],4.8,m('#141414',.6),0),0,0,.6);
 const a=(n+1)/2;for(let i=0;i<n;i++){const x=i<a?(i-(a-1)/2)*2.76:(i-a-(a-2)/2)*2.76,y=i<a?1.42:-1.42;put(g,rg(.95,.5,.2,GOLD),x,y,5.4);put(g,cy(.5,.08,HOLE),x,y,5.42)}for(const s of [-1,1]){put(g,cy(2.8,3,NI,{seg:6}),s*sp,0,.8);put(g,rg(2,1.3,1.8,CHR),s*sp,0,3.8);put(g,cy(1.3,.1,HOLE),s*sp,0,3.85)}};
const bnc=(id,x,y)=>X.put(id,P.bnc(12),rx(x),ry(y),{zoom:3.8});
const sc2=(id,x,y)=>{const g=new T.Group;put(g,holed(rr(0,0,25,10.4,.5,3),[rr(0,0,21.6,7.4,.3,2)],7,PLA,.3),0,0,0);put(g,bb(21.8,7.6,.1,HOLE),0,0,.1);put(g,bb(19,6,1,m('#1f2830',.7)),0,-.4,5);X.put(id,g,rx(x),ry(y),{zoom:4})};
t6('DirectOut Technologies',2.1,228,538);X.path([[rx(312),ry(538)],[rx(2070),ry(538)]],.3);t6('ANDIAMO.MC',2.1,2123,538);t6('D.O.TEC',6.4,320,602,500);t6('DirectOut Technologies',2.7,320,652);t6('Made in Germany',2,567,587);box(rx(521),ry(636),rx(609),ry(604));t6('SERIAL NO.',2,565,652);t6('CE',3.6,165,761,700);
for(const x of [273,611])t6('85-264V ~ AC | 47Hz-63Hz\nmax. 0,4A - max. 0,2A\nFuse 4A T / 250V',2.1,x,712);
inlet('ac1',273,828);inlet('ac2',610,828);rock('pw1',443,779);rock('pw2',443,873);t6('PSU 1',2,371,752);t6('PSU 2',2,514,903);{const x=rx(369),y=ry(893),c=X.circ(x,y,2.7,32);X.path([...c,c[0]],.35);X.path([[x,y+2],[x,y-.2]],.35);for(const [d,w] of [[-.2,1.7],[-.95,1.15],[-1.7,.6]])X.path([[x-w,y+d],[x+w,y+d]],.35)}
bnc('wckin',760,605);bnc('wckout',760,685);t6('IN',2,811,582);t6('OUT',2,817,658);t6('WORDCLOCK',2,768,741);
{const g=new T.Group,q=[[-4,-3.7],[4,-3.7],[4,1.8],[2.3,3.7],[-2.3,3.7],[-4,1.8]].map(p=>p.map(v=>v*1.2));put(g,rb(11.6,10.8,.6,.4,k.mat('#c5c7c9',{metalness:.7,roughness:.35}),.1),0,0,0);put(g,holed(q,[],.1,HOLE,0),0,0,.62);put(g,rb(5.2,3,.5,.2,m('#e4e4e0',.5)),0,-.3,.65);for(const s of [-1,1])for(const t of [-1,1])put(g,bb(1,.3,.2,GOLD),s*1.4,-.3+t*1.65,.8);X.put('usb',g,rx(856),ry(695),{zoom:4})}t6('USB',2,860,741);
sc2('madi1',967,695);t6('OUT',2,929,741);t6('MADI 1',2,977,741);t6('IN',2,1020,741);
if(sc){sc2('madi2',967,610);t6('OUT',2,929,648);t6('MADI 2',2,977,648);t6('IN',2,1020,648)}else{bnc('madi2o',864,607);bnc('madi2i',966,607);t6('OUT',2,867,658);t6('MADI 2',2,923,658);t6('IN',2,971,658)}
{const g=new T.Group;dsub(g,9,12.5,19.6);X.put('gpo',g,rx(813),ry(870),{zoom:4})}t6('GPO',2,813,817);
for(const [id,y,yl,t] of [['ao',609,658,'D/A OUTPUT'],['ai',868,817,'MIC / LINE INPUT']]){white(B,rx(1052),ry(yl+9),rx(2174),ry(yl-9));X.ink(DK);[[1187,'25..32'],[1475,'17..24'],[1612,t],[1760,'9..16'],[2048,'1..8']].forEach(q=>t6(q[1],2.1,q[0],yl,700));X.ink(WH);[2039,1751,1467,1183].forEach((x,i)=>{const g=new T.Group;dsub(g,25,23.52,41.6);X.put(id+(i+1),g,rx(x),ry(y),{zoom:5})})}
X.done()}
