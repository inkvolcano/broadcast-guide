/* 3D model of the DirectOut EXBOX.64: 140 x 42 x 146 mm (manual, page 36). S = 0.07 units per mm, z = 0 at the front.
   Front and back: pictures on pages 6 and 17, 7.26 points per mm at triple size. Same case as the EXBOX.MD. Needs HDParts and TWKit. */
function E64(k,two){
const S=.07,DEP=146,X=TWKit(k,S,{dep:DEP}),{T,P,F,B,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P,ST=k.mat('#b9bcbf',{metalness:.7,roughness:.36}),PLA=m('#17181a',.5);
const FACE=m('#212225',.55),LID=m('#121315',.7),SIDE=m('#060607',.7),W=140,H=42,WH='#e9ecec',lin=c=>'#'+P.C(c).getHexString();
/* cover: front and lid folded from one sheet, round upper edge; black tray below */
{const prof=[[0,-H/2]],r=3;for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;prof.push([-r+Math.cos(a)*r,H/2-r+Math.sin(a)*r])}prof.push([-DEP,H/2]);prof.push([-DEP,H/2-1.6]);for(let i=0;i<=10;i++){const a=Math.PI/2-i/10*Math.PI/2;prof.push([-r+Math.cos(a)*(r-1.6),H/2-r+Math.sin(a)*(r-1.6)])}prof.push([-1.6,-H/2]);
 const o=holed(prof,[],W,LID,.12);o.rotation.y=-Math.PI/2;o.position.x=W/2*S;const g=new T.Group;g.add(o);for(const [x,z] of [[-63,-36],[-63,-110],[-23,-140],[25,-140],[63,-110],[63,-36]]){const q=new T.Group;const d=cy(3,.15,m('#1a1b1d',.5));q.add(d);put(q,cy(1.2,.05,HOLE,{seg:6}),0,0,.16);q.rotation.x=-Math.PI/2;put(g,q,x,H/2,z)}
 root.add(k.part('lid',g,{zoom:7,at:[0,H/2*S,-70*S],n:[0,1,.4]}));
 const t=new T.Group;put(t,bb(W-1.2,H-2,DEP-4,SIDE),0,-.9,-DEP+1.8);root.add(k.part('case',t,{zoom:7,at:[W/2*S,0,-70*S],n:[1,.3,.4]}))}
/* ---------- front ---------- */
const fx=x=>(x-693)/7.257,fy=y=>(222.5-y)/7.257;put(F,bb(W-.6,H-3.6,.05,FACE),0,-1.4,0);X.on(F);
X.ink('#54cfa6');tx('DirectOut',4,fx(345),fy(112),{w:700});tx('TECHNOLOGIES',1.5,fx(372),fy(132),{w:600});X.ink(lin('#3fb48d'));
X.path(new T.CatmullRomCurve3([[186,165],[290,157],[420,154],[540,156],[680,162],[830,167],[960,167],[1090,163],[1200,158]].map(q=>new T.Vector3(fx(q[0]),fy(q[1]),0))).getPoints(80).map(v=>[v.x,v.y]),.55);
X.ink(WH);tx('EXBOX.64',2,fx(527),fy(114),{w:800});tx('|  MADI RECLOCKER & CONVERTER',2,fx(722),fy(114),{w:500});
const lamp=(id,g0,x,y,key,o)=>{const g=new T.Group;put(g,cy(1.75,.5,m('#1c2a20',.3),{top:1.45}),0,0,0);const a=new T.Mesh(new T.CircleGeometry(1.4*S,28),new T.MeshBasicMaterial({color:P.C('#8ef03a'),toneMapped:false})),h=new T.Mesh(new T.CircleGeometry(2.2*S,28),new T.MeshBasicMaterial({color:P.C('#8ef03a'),transparent:true,opacity:.28,depthWrite:false}));a.userData.ink=h.userData.ink=1;put(g,h,0,0,.36);put(g,a,0,0,.55);const s=st=>{a.visible=h.visible=(st?.[key]??1)==1};k.screens.push(s);s();X.put(id,g,x,y,{zoom:3})};
lamp('on',F,fx(966),fy(285),'on');tx('ON',2,fx(966),fy(316),{w:600});
{const g=new T.Group;put(g,rb(14.6,20.6,1.8,.5,PLA,.35),0,0,0);put(g,bb(10.4,15.6,.05,HOLE),0,0,1.82);const q=new T.Group;put(q,rb(9.8,15,3.6,.5,m('#101112',.4),.4),0,0,-1.6);X.on(q,2.05);X.ink(WH);tx('0',3.6,0,1.2,{w:500});X.path([[0,-3.4],[0,-6.4]],.45);put(g,q,0,0,1.4);q.rotation.x=.12;X.on(F);X.put('sw',g,fx(1073),fy(224),{zoom:3.4})}
/* ---------- back ---------- */
const rx=x=>(x-693)/7.257,ry=y=>(615-y)/7.257;put(B,rb(W-.4,H-3,1.4,.4,m('#2f3033',.65),.1),0,-1.2,-1.4);X.on(B);X.ink(WH);{const q=holed([[-70,21],[-70,18.4],[70,18.4],[70,21]],[],1.2,LID,.05);put(B,q,0,0,.05)}
tx('DirectOut',3.3,rx(1070),ry(512),{w:700});tx('TECHNOLOGIES',1.5,rx(1097),ry(534.5),{w:600});tx('SERIAL NO.',1.6,rx(1134),ry(632),{w:600});tx('MADE IN GERMANY',1.6,rx(1105),ry(736),{w:600});tx('CE',3.6,rx(1057),ry(707),{w:600});tx('9..24 V  |  DC  |  MAX. 1 A',1.6,rx(317),ry(636),{w:600});tx('USB',1.7,rx(304),ry(666),{w:600});
{const p=rr(rx(1104),ry(595),18.8,6.8,.1,2);X.path([...p,p[0]],.25);const c=[rx(1109),ry(707)];X.path([...circ(...c,1.8,30),[c[0]+1.8,c[1]]],.2);X.path([[c[0],c[1]+1.5],[c[0],c[1]-.2]],.22);[[1.2,-.2],[.75,-.7],[.3,-1.2]].forEach(([w,y])=>X.path([[c[0]-w,c[1]+y],[c[0]+w,c[1]+y]],.2))}
for(const [n,x] of [[1,267],[2,370]]){tx('PSU '+n,1.8,rx(x),ry(516),{w:600});const g=new T.Group,D=m('#1c1d1f',.4);put(g,cy(5.4,.9,m('#3a3b3e',.4),{top:5}),0,0,0);put(g,rg(4.3,3.4,2.6,D),0,0,.8);put(g,cy(3.4,.8,m('#101113',.6)),0,0,.8);for(const [a,b] of [[-1.05,1.05],[1.05,1.05],[-1.05,-1.05],[1.05,-1.05]]){put(g,rg(.62,.34,.25,GOLD),a,b,1.6);put(g,cy(.34,.05,HOLE),a,b,1.62)}put(g,bb(1,.9,2.2,D),0,-3.2,1);X.put('ps'+n,g,rx(x),ry(582),{zoom:3.4})}
for(const x of [240,371])X.phil(B,rx(x),ry(697),0,2.5,CHR);
{const g=new T.Group,o=[[-3.9,1.9],[3.9,1.9],[3.9,-.4],[2.9,-1.9],[-2.9,-1.9],[-3.9,-.4]];put(g,holed(o.map(p=>p.map(v=>v*1.16)),[o],1,ST,.08),0,0,0);put(g,holed(o,[],.05,HOLE,0),0,0,.05);put(g,bb(4.6,.7,.7,m('#2a2b2d',.5)),0,.2,.1);X.put('usb',g,rx(304),ry(699),{zoom:2.6})}
const br=(a,b,y,t,h=1.8)=>{const c=(rx(a)+rx(b))/2,w=t.length*h*.35+.8;X.path([[rx(a),ry(y+22)],[rx(a),ry(y)],[c-w,ry(y)]],.28);X.path([[c+w,ry(y)],[rx(b),ry(y)],[rx(b),ry(y+22)]],.28);tx(t,h,c,ry(y+6),{w:600})},lab=(x,y,t)=>tx(t,1.7,rx(x),ry(y),{w:600});
const sc=(id,x)=>{const g=new T.Group;put(g,holed(rr(0,0,25.6,11,.4,3),[rr(0,-.3,22.4,8.2,.3,2)],6,PLA,.25),0,0,0);put(g,bb(22.6,8.4,.1,HOLE),0,-.3,.1);put(g,rb(17.5,5.4,2.2,.4,m('#303133',.8),.3),0,-.6,2.6);for(const s of [-1,1])put(g,bb(2.6,1.3,1.2,PLA),s*7.6,5.4,4.6);X.put(id,g,rx(x),ry(673),{zoom:3.6})};
br(434,625,572,'MADI 1');lab(458,588,'OUT');lab(610,588,'IN');sc('madi1',530);lab(657,648,'SYNC');lamp('sync1',B,rx(657),ry(679),'s1');
if(two){br(735,924,572,'MADI 2');lab(758,588,'OUT');lab(910,588,'IN');sc('madi2',830)}else{br(700,958,572,'MADI 2');lab(747,588,'OUT');lab(911,588,'IN');X.put('madi2o',P.bnc(13),rx(748),ry(665),{zoom:3.4});X.put('madi2i',P.bnc(13),rx(911),ry(665),{zoom:3.4})}
lab(1001,648,'SYNC');lamp('sync2',B,rx(1001),ry(679),'s2');
X.done()}
