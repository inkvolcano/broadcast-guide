/* 3D model of the RTS TIF-4000. Front from the photo in the data sheet, back and front card from Figures 4 and 2 of the manual. All sizes in mm. Needs TWKit (rts-ps-20/tw.js). */
function TIF4000Model(k){
const X=TWKit(k,.024,{dep:313}),{T,S,P,F,B,m,bb,HOLE,DEP}=X,{put,cy,rg,rb}=P,tx=X.tx;
const PANEL=m('#787a77',.72),FRAME=m('#494c4e',.8),FLOOR=m('#3d3f41',.85),ALU=k.mat('#a4a7a9',{metalness:.55,roughness:.42}),STEEL=m('#6f7170',.75),DARK=m('#2a2b2c',.9),SHELL=m('#1c1d1f',.55);
const x=v=>(v-831)/3.444,y=v=>(295-v)/3.34,INK='#2b2c30';X.ink(INK);
const lens=(r,c)=>{const o=new T.Mesh(lens.g[r]??=new T.SphereGeometry(r*S,24,12,0,Math.PI*2,0,Math.PI/2),c);o.rotation.x=Math.PI/2;return o};lens.g={};
/* light in a round hole; col(state) = lit color or nothing */
const lamp=(r,off,on,col)=>{const g=new T.Group;put(g,cy(r+.45,.05,HOLE,{seg:28}),0,0,.02);const d=lens(r,m(off,.35)),l=lens(r,new T.MeshBasicMaterial({color:P.C(on),toneMapped:false}));l.userData.ink=1;g.add(d,l);const s=st=>{l.visible=!!col(st||{});d.visible=!l.visible};if(col){if(col.length)k.screens.push(s);s()}else l.visible=false;return g};
/* ---------- cast frame with ears ---------- */
{const g=new T.Group;put(g,X.holed(X.rr(0,0,436.5,176,3,3),[X.rr(-.3,-.2,429,168.4,2.5,3)],26,FRAME,.9),0,0,-20);
 for(const s of [-1,1]){const q=l=>l.map(([a,b])=>[a*s,b]),o=[[-241.3,78.4],[-231,83],[-218.3,86.5],[-218.3,-86.5],[-231,-87.5],[-241.3,-80]],pk=[[-230.5,74.5],[-218.4,78],[-218.4,-78],[-230.5,-75.5]];
  const slot=v=>X.rr(-226.2*s,v,8,10.2,4,6);put(g,X.holed(q(o),[q(pk)],22,FRAME,.6),0,0,-18);put(g,X.holed(q(pk),[slot(51),slot(-51.2)],4,FLOOR),0,0,-18);}
 F.add(k.part('case',g,{zoom:12,at:[-236*S,30*S,0],n:[-.4,.2,1]}))}
/* ---------- box behind the frame ---------- */
{const g=new T.Group,W=432,H=164,L=DEP-20;put(g,bb(W,1.6,L,STEEL),0,H/2-.8,-DEP);put(g,bb(W,1.6,L,STEEL),0,-H/2+.8,-DEP);for(const s of [-1,1])put(g,bb(1.6,H,L,STEEL),s*(W/2-.8),0,-DEP);F.add(k.part('case',g,{zoom:14,at:[0,83*S,-150*S],n:[0,.9,.4]}))}
{const g=new T.Group;put(g,bb(15.4,165,2,PANEL),-207.1,0,-2);put(g,bb(5.4,165,2,PANEL),211.6,0,-2);put(g,bb(428,167,1,HOLE),0,0,-24);F.add(g)}
/* ---------- aluminum handles: profile in depth and height, up = the sloping side points down ---------- */
const handle=(w,h,up)=>{const s=up?1:-1,pf=[[0,h/2*s],[10,h/2*s],[10,-h*.17*s],[4,-h/2*s],[0,-h/2*s]],o=P.pl(up?pf.slice().reverse():pf,w,ALU,.25),g=new T.Group;o.rotation.y=-Math.PI/2;put(g,o,w/2,0,0);put(g,bb(w-.3,.35,.05,m('#6d7071',.6)),0,-h*(up?.02:-.1)*1,10.02);return g};
/* ---------- telephone card: 10.33 px per mm across and 10.02 px per mm down in the enlarged photo ---------- */
const cx=v=>(v-263)/10.33,cyy=v=>(885-v)/10.02,W=24.5,row=i=>(9-i)*64+840,seg=[0,1,2,3,4,5,6,7,8,9];
const cnv=(w,h,q,f)=>{const c=document.createElement('canvas'),g=c.getContext('2d');c.width=w*q;c.height=h*q;g.scale(q,q);f(g);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3})};
const printMat=cnv(W,165,20,g=>{const t=(s,h,a,b,al='right',rot=0)=>{g.save();g.translate(cx(a),82.5-cyy(b));g.rotate(rot*Math.PI/180);g.transform(1,0,-.2,1,0,0);g.font='600 '+h*1.33+'px "Barlow Semi Condensed",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillStyle=INK;g.fillText(s,0,0);g.restore()};
 t('TIF-4000',1.9,360,156,'center');t('Power',2.2,411,328);t('Select',2.2,400,412);t('Reset',2.2,406,579);t('Tel Level',2.2,414,666);t('Mtx Level',2.2,419,751);t('Drop',2,313,530,'center',-28);t('Seize',2,368,527,'center',-28);t('Auto',2,433,527,'center',-28);
 for(const i of seg)t(['-15','-12','-9','-6','-3','0','+3','+6','+9','+12'][i],2.1,369,row(i)-6);t('TO Telephone',2.1,313,1102,'center',90);t('To Matrix',2.1,494,1108,'center',90);t('Data',2.2,414,1475)});
const printGeo=new T.PlaneGeometry(W*S,165*S),print=()=>{const o=new T.Mesh(printGeo,printMat);o.userData.ink=1;return o};
const mw=5.05,mh=61.6,segMat=cnv(mw,mh,16,g=>{g.fillStyle='#17181a';g.fillRect(0,0,mw,mh);for(const i of seg){g.fillStyle=i==9?'#30191a':i==8?'#302b1a':'#1d2a1f';g.fillRect(1.1,mh-(i+.93)*6.15,2.9,4.6)}}),segGeo=new T.PlaneGeometry(mw*S,mh*S),litGeo=new T.PlaneGeometry(2.9*S,4.6*S),LIT=['#ff3a2c','#ffcf2a','#5fe03a'].map(c=>new T.MeshBasicMaterial({color:P.C(c),toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4}));
const meter=(id,live)=>{const g=new T.Group;put(g,bb(mw,mh,.5,m('#141517',.5)),0,0,0);const f=new T.Mesh(segGeo,segMat);f.userData.ink=1;put(g,f,0,0,.55);if(live)for(const i of seg){const l=new T.Mesh(litGeo,LIT[i==9?0:i==8?1:2]);l.userData.ink=1;put(g,l,0,-mh/2+(i+.93)*6.15-2.3,.6);const s=st=>{l.visible=i<((st||{})[id]||0)};k.screens.push(s);s()}return g};
const hole=(r,pot)=>{const g=new T.Group;put(g,cy(r,.05,HOLE,{seg:28}),0,0,.02);if(pot){put(g,cy(r*.8,.05,m('#c4c2ba',.5),{seg:24}),0,0,.05);put(g,bb(r*1.2,.45,.03,HOLE),0,0,.1)}else put(g,cy(r*.82,.05,m('#101113',.5),{seg:24}),0,0,.05);return g};
const button=()=>{const g=new T.Group;put(g,bb(6,6,.05,HOLE),0,0,.02);put(g,rb(5.3,5.3,2.6,.3,m('#0d4f9c',.4),.25),0,0,0);return g};
const card=live=>{const L=[];const a=(id,o,u,v,z=0,zo=3.2)=>L.push([id,o,cx(u),cyy(v),z,zo]);
 const plate=new T.Group;put(plate,rb(W,165,2,.4,PANEL,.2),W/2,0,-2);put(plate,print(),W/2,0,.06);X.phil(plate,cx(401),cyy(113),0,2.4,ALU);X.phil(plate,cx(401),cyy(1668),0,2.4,ALU);L.push(['card',plate,0,0,0,7]);
 for(const [v,u] of [[224,1],[1568,0]])L.push(['card',handle(W-.7,u?12.2:13.7,u),W/2,cyy(v),0,7]);
 a('pwr',lamp(2.2,'#1f3a22','#7fe04a',()=>1),450,314);a('sel',button(),442,408);a('drop',lamp(1.4,'#4a1512','#ff3a2c',live&&(s=>s.drop)),347,489);a('seize',lamp(1.4,'#1d3d20','#55e03c',live&&(s=>s.seize)),399,489);a('auto',lamp(1.4,'#8d8a3a','#ffcf2a',live&&(s=>s.auto)),451,489);
 a('reset',hole(1.9),441,574);a('ltel',hole(1.9,1),441,663);a('lmtx',hole(1.9,1),441,748);a('mtel',meter('mph',live),405.4,1113,0,5);a('mmtx',meter('mmx',live),457.6,1113,0,5);a('data',lamp(2.3,'#8a7318','#ffcf2a',live&&(s=>s.data)),451,1461);return L};
const place=(L,G,X0,cl)=>{for(const [id,o,a,b,z,zo] of L)put(G,k.part(id,cl?o.clone():o,{zoom:zo,...(id=='card'?{at:[12*S,20*S,0]}:{})}),X0+a,b,z)};
const X1=-199.1,PIT=24.92,rest=card(0);for(let i=1;i<12;i++)place(rest,F,X1+PIT*i,1);
const inG=new T.Group;put(F,inG,0,0,0);place(card(1),inG,X1);
/* ---------- the first card, pulled out, with its board: 2.11 px per mm in Figure 2, front edge at 643 ---------- */
const out=new T.Group;put(F,out,X1,0,296);place(card(1),out,0);
{const zz=v=>(v-643)/2.11-3,yy=v=>57-(v-803)/2.11,g=new T.Group,bx0=9.5,PCB=m('#0f3f28',.7),CHIP=m('#1b1c1e',.6),TIN=k.mat('#b9bbbc',{metalness:.7,roughness:.4}),WHITE=m('#d9d7cf',.6);
 put(g,bb(1.6,(1078-768)/2.11,(643-92)/2.11,PCB),bx0,yy(923),zz(92));
 /* block standing on the left side of the board; h = height above it */
 const blk=(l,h,mt,t=g)=>{const [a,b,c,d]=l,o=bb(h,(d-b)/2.11,(c-a)/2.11,mt);put(t,o,bx0-.8-h/2,yy((b+d)/2),zz(a));return o};
 const pinGeo=new T.BoxGeometry(.5*S,.7*S,1*S),pins=[],chip=(l,h=2.4,mt=CHIP)=>{const [a,b,c,d]=l;blk([a+3,b,c-3,d],h,mt);const n=Math.max(2,Math.round((d-b)/2.11/2.4));for(let i=0;i<n;i++)for(const e of [a+1.5,c-1.5])pins.push([zz(e),yy(b+(i+.5)*(d-b)/n)])};
 [[316,785,337,811],[316,827,337,853],[390,793,414,820],[447,836,468,861],[501,795,516,818],[518,815,531,839],[354,866,378,894],[390,866,413,894],[425,872,436,895],[453,872,466,894],[486,843,500,863],[486,872,500,893],[272,912,294,940],[304,912,325,940],[336,912,357,940],[389,912,402,935],[421,910,443,938],[457,908,484,946],[498,908,519,938],[588,910,605,958],[588,968,605,1018],[168,983,190,1007],[270,988,283,1009],[239,977,253,991],[239,1003,253,1016],[205,911,229,935],[428,1032,448,1048],[428,1050,448,1067]].forEach(l=>chip(l));
 blk([465,1008,494,1034],2.6,CHIP);for(const v of [778,799,819,839]){blk([133,v,180,v+18],8,WHITE)}blk([166,1008,188,1060],3,WHITE);{const o=cy(11.4/2,6,CHIP);o.rotation.y=-Math.PI/2;put(g,o,bx0-.8,yy(885),zz(153))}
 for(const l of [[78,785,100,892],[78,1010,100,1053]])blk(l,8,WHITE);
 const im=new T.InstancedMesh(pinGeo,TIN,pins.length),q=new T.Matrix4;pins.forEach(([z,v],i)=>{q.makeTranslation((bx0-1.1)*S,v*S,(z)*S);im.setMatrixAt(i,q)});g.add(im);
 /* parts behind the front panel: lights, buttons, controls, meter */
 for(const [l,h] of [[[612,795,634,810],8],[[622,814,637,832],8],[[621,835,643,846],8],[[629,850,642,866],7],[[631,870,643,886],7],[[631,888,643,902],7],[[614,907,641,1036],11],[[612,1038,634,1053],8]])blk(l,h,SHELL);
 out.add(k.part('board',g,{zoom:9,at:[-1*S,-30*S,-130*S],n:[-1,.1,.25]}));
 const dip=(id,l,c,n,lv)=>{const t=new T.Group,yc=yy((l[1]+l[3])/2),zc=zz((l[0]+l[2])/2),lb=(s,h,u,v,o={})=>{const e=X.lift(P.text(s,h,{color:'#e8ece8',w:600,...o}));e.rotation.y=-Math.PI/2;put(t,e,bx0-.95-(o.up||0),yy(v)-yc,zz(u)-zc)};
  const o=bb(4,(l[3]-l[1])/2.11,(l[2]-l[0])/2.11*.72,m(c,.5));put(t,o,bx0-2.8,0,-(l[2]-l[0])/2.11*.36);for(let i=0;i<8;i++){const v=l[1]+(i+.5)*(l[3]-l[1])/8,w=yy(v)-yc;if(lv)put(t,bb(1.6,1.4,2.4,WHITE),bx0-2.6,w,-(l[2]-l[0])/2.11*.36-2.2);else{put(t,bb(.1,1.6,4.6,m('#5a5c5e',.6)),bx0-4.85,w,-2.3);put(t,bb(.5,1.2,1.5,m('#a92a2c',.5)),bx0-5.1,w,-.75)}for(const e of [-1,1])put(t,bb(.4,.8,1.4,TIN),bx0-1.1,w,e*(l[2]-l[0])/2.11*.43-.7)}
  lb(n,1.9,(l[0]+l[2])/2,l[1]-4.6);put(out,k.part(id,t,{zoom:3.2,at:[(bx0-5)*S,0,0],n:[-1,.12,.25]}),0,yc,zc)};
 dip('s201',[241,862,262,908],'#a3201f','S201',1);dip('s202',[268,862,290,908],'#17181a','S202');dip('s203',[310,862,332,908],'#17181a','S203')}
k.extra('card',out);k.extra('card',inG,true);
/* ---------- power supplies ---------- */
for(const [l,ps] of [[1169,'ps'],[1356,'ps']]){const W2=54.2,g=new T.Group,q=v=>x(v)-x(l),sl=[...Array(15)].map((_,i)=>y(187+i*21.2)),ho=sl.map(v=>X.rr(q(l+121.5),v,24.8,2.2,1.05,4));
 put(g,X.holed(X.rr(W2/2,0,W2,165,.4,2),ho,2,PANEL,.15),0,0,-2);put(g,bb(27,96,.2,m('#1a1b1c',.9)),q(l+121.5),(sl[0]+sl[14])/2,-9);
 X.phil(g,q(l+77),y(39),0,2.4,ALU);X.phil(g,q(l+74),y(555),0,2.4,ALU);
 const t=(s,h,u,v,o)=>{const e=X.lift(P.text(s,h,{color:INK,w:600,...o}));e.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));put(g,e,q(u),y(v),.12)};t('Power',2.7,l+107,151);t('RTS',4.2,l+25,480,{w:900});
 put(g,handle(47,12,1),q(l+97),y(78),0);put(g,handle(47.5,13,0),q(l+94),y(524),0);put(F,k.part('psu',g,{zoom:8,at:[27*S,0,0]}),x(l),0,0);
 const L=lamp(2.7,'#1f5a35','#4fdc6a',()=>1);put(L,rg(4.1,2.9,1,HOLE),0,0,0);put(F,k.part('psup',L,{zoom:3.6}),x(l+104),y(130),0)}
/* ---------- back: 1.85 px per mm in Figure 4, middle at 599, 406 ---------- */
const bxm=v=>(v-599)/1.85,by=v=>(406.5-v)/1.85;X.on(B);X.ink('#1d1e20');
{const g=new T.Group;put(g,rb(435.5,169,1.6,5,STEEL,.2),0,0,-1.6);for(const s of [-1,1]){put(g,bb(398,9.5,1.4,STEEL),0,s*87,-1.5);for(const v of [236,309,381,447,543,619,704,790,876,960])X.phil(g,bxm(v),s*88,-.1,2.3)}B.add(k.part('case',g,{zoom:14}))}
const t=(s,h,a,b,o={})=>tx(s,h,bxm(a),by(b),{it:1,w:600,...o}),port=(id,g,a,b,z=5)=>X.put(id,g,bxm(a),by(b),{zoom:z});
[['-15',325],['+5',342],['COM',359],['+15',376]].forEach(([s,v])=>{const g=new T.Group;put(g,rg(4.1,2.6,1.2,P.NI),0,0,0);put(g,cy(2.6,.6,m('#8d8f91',.5)),0,0,0);port('test',g,v,276);t(s,2.5,v,290)});
[273,391].forEach(v=>{const g=new T.Group;put(g,rb(49,38,.5,3,m('#555756',.8),.1),0,0,0);port('ac',g,v,508,7);t('90-240 VAC',3.2,v+1,462)});
const rj=()=>{const g=new T.Group,a=4.9,o=[[-a,3.4],[-a+1,3.4],[-a+1,4.4],[a-1,4.4],[a-1,3.4],[a,3.4],[a,-2.6],[2.6,-2.6],[2.6,-3.9],[1.7,-3.9],[1.7,-5.4],[-1.7,-5.4],[-1.7,-3.9],[-2.6,-3.9],[-2.6,-2.6],[-a,-2.6]];put(g,X.holed(X.rr(0,0,14.6,14.6,.3,2),[o],2.2,m('#26272a',.55)),0,0,.02);put(g,rb(11,11,.05,.1,HOLE),0,0,.03);for(let i=0;i<6;i++)put(g,bb(.45,3,.1,P.GOLD),(i-2.5)*1.02,2.4,.1);return g};
const term=()=>{const g=new T.Group;put(g,bb(11.5,15.2,7,m('#5a5c5e',.6)),0,0,0);for(const e of [-1,1]){put(g,bb(4.6,3.4,2.4,m('#7d8082',.55)),e*2.75,5.4,7);put(g,cy(1.9,.1,HOLE,{seg:24}),e*2.75,.4,7);put(g,bb(3.4,3.6,.1,HOLE),e*2.75,-4.8,7)}return g};
[504,546,588,632,674,717,759,802,844,886,929,972].forEach((v,i)=>{const d=P.de9();d.rotation.z=-Math.PI/2;port('de9',d,v,315);port('rj12',rj(),v,364);port('relay',term(),v,420);tx(String(i+1),5.6,bxm(v),by(451),{w:500});port('line',rj(),v,478);port('loop',rj(),v,529)});
t('To Matrix',3.2,450,328);X.path([[486,298],[447,298],[447,311]].map(([a,b])=>[bxm(a),by(b)]),.45);X.path([[447,341],[447,353],[486,353]].map(([a,b])=>[bxm(a),by(b)]),.45);t('Relay',3.2,470,415);t('Phone\nLine',3.2,466,473);t('Loop\nThru',3.2,462,527);
X.done()}
