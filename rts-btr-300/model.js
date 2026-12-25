/* 3D models of the Telex BTR-300 base station and TR-300 beltpack. Need HDParts and BTRKit of the BTR-240 (small parts only).
   Base: front from figure 3, back from figure 4, both scaled to 400 mm (10 px per mm, zero at the top left of the panel); colors and relief from photos of used units and the data sheet.
   Beltpack: figure 6, the drawings on the cover, photos of a used unit. mm. */
function BTR300Base(k){
const X=BTRKit(k,.025),{T,S,P,F,B,m,bb,HOLE,KEY,NICK,ZN}=X,{put,cy,rg,rb}=P,W=400,H=44.3,D=266,CASE=m('#1b1c1d',.78),PAN=m('#17181a',.62),LOW=m('#121314',.66),BT=m('#6d6c67',.5),GOLD='#d9b54e',SM='#c9a94c',HW=k.mat('#77736a',{metalness:.8,roughness:.42});
X.root.position.z=D/2*S;B.position.z=-D*S;
const fx=p=>(p-2000)/10,fy=p=>(221.5-p)/10,seg=(cx,cyy,r,a,b,n=24)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cyy+Math.sin(t)*r]});
const surf=(f,nu,nv,mt)=>{const V=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)V.push(...f(i/nu,j/nv).map(v=>v*S));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();mt.side=T.DoubleSide;return k.mesh(g,mt)};
/* ---------- case ---------- */
{const g=new T.Group,d=D-5,t=1.4;put(g,bb(W,t,d,CASE),0,H/2-t/2,-D);put(g,bb(W,t,d,CASE),0,-H/2+t/2,-D);for(const s of [-1,1])put(g,bb(t,H-.02,d,CASE),s*(W/2-t/2),0,-D);X.root.add(k.part('case',g,{zoom:18,at:[0,H/2*S,-D*.4*S],n:[0,.8,.6]}));
 for(const a of [.12,.38,.63,.88]){const q=new T.Group;q.rotation.x=-Math.PI/2;q.add(cy(5,.06,HOLE,{top:5}));const s=X.phil(q,0,0,0,3.3,m('#3a3b3c',.4));s.scale.z=.3;put(X.root,k.part('case',q,{zoom:18}),-W/2+a*W,H/2,-20)}
 for(const s of [-1,1])for(const z of [-19,-80,-150]){const q=new T.Group;q.rotation.y=s*Math.PI/2;q.add(cy(3.4,.9,m('#3a3b3c',.4),{top:2.4}));put(q,cy(1.6,.03,HOLE),0,0,.9);put(X.root,k.part('side',q,{zoom:6,n:[s,.2,.3]}),s*W/2,-3,z)}}
/* ---------- front panel: scooped channels on both ends, a slanted recess for the buttons ---------- */
const yL=fy(233.5),yR=fy(225.5),R=9.65,c0=fx(540),c1=fx(3556),hx=fx(257),hy=fy(235),kx=fx(3121),ky=fy(230),SAG=3,Q=(R*R+SAG*SAG)/(2*SAG);
{const w=W/2,h=H/2,o=[[-w,h],[-w,yL+R],...seg(c0,yL,R,90,-90),[-w,yL-R],[-w,-h],[w,-h],[w,yR-R],...seg(c1,yR,R,-90,-270),[w,yR+R],[w,h]],win=[[1514,51],[2803,51],[2803,386],[1258,386]].map(([x,y])=>[fx(x),fy(y)]),g=new T.Group;
 put(g,X.holed(o,[win,X.circ(kx,ky,14.4,48)],4.8,PAN,.25),0,0,-4.8);put(g,X.holed(X.rr(0,0,W,H,.2,2),[X.circ(hx,hy,9,32)],2,PAN),0,0,-5);
 const zz=y=>Q-SAG-Math.sqrt(Q*Q-y*y);for(const [a,b,y] of [[-w,c0,yL],[c1,w,yR]])g.add(surf((u,v)=>{const q=(v*2-1)*R;return [a+(b-a)*u,y+q,-SAG+Q-Math.sqrt(Q*Q-q*q)]},1,24,PAN.clone()));
 for(const [cx,y,a] of [[c0,yL,-90],[c1,yR,90]])g.add(surf((u,v)=>{const r=u*R,t=(a+v*180)*Math.PI/180;return [cx+Math.cos(t)*r,y+Math.sin(t)*r,-SAG+Q-Math.sqrt(Q*Q-r*r)]},12,24,PAN.clone()));
 put(g,X.pl(win.map(([x,y])=>[x,y]),1,LOW),0,0,-2.8);
 g.add(surf((u,v)=>{const y=fy(51)+(fy(386)-fy(51))*v,x=fx(1514)+(fx(1258)-fx(1514))*v;return [x+u*4.2,y,-.05-u*1.75]},1,1,PAN.clone()));
 put(g,cy(14.4,.4,LOW),kx,ky,-2.6);
 put(F,k.part('case',g,{zoom:18}),0,0,0);put(F,bb(W-4,H-4,.2,HOLE),0,0,-9.5)}
X.on(F,0);X.ink('#050606');for(const x of [2827,2847])X.path([[fx(x),fy(2)],[fx(x),fy(441)]],.5);for(const [a,b] of [[1003,700],[1031,728],[1056,757],[1078,783]])X.path([[fx(a),fy(3)],[fx(b),fy(440)]],.45);
/* raised ridges left of and around the volume knob */
{const g=new T.Group,at=(x,t)=>[x-.78*t,t];for(const x of [2919,2980,3048,3107,3162,3218,3284]){let run=[];const flush=()=>{if(run.length>1){const a=run[0],b=run[run.length-1],p=[[a[0]-8,a[1]],[a[0]+8,a[1]],[b[0]+8,b[1]],[b[0]-8,b[1]]].map(([x,y])=>[fx(x),fy(y)]);put(g,X.pl(p,.55,PAN,.15),0,0,0)}run=[]};for(let t=4;t<=439;t+=5){const [a,b]=at(x,t);if(a>2862&&Math.hypot(a-3121,b-230)>156)run.push([a,b]);else flush()}flush()}put(F,k.part('case',g,{zoom:18}),0,0,0)}
const ft=(s,h,x,y,o={})=>X.tx(s,h,fx(x),fy(y),{w:'italic 700',color:SM,...o});
ft('RadioCom',6.6,1243,97,{w:700,color:GOLD});ft('BTR-300',5,3556,51,{w:700,color:GOLD});ft('Headset',2.7,260,409);ft('Power',2.7,542,362);ft('Volume',2.7,3128,407);ft('Headset Controls',2.7,3373,312);ft('Talk',2.7,3555,352);ft('Gain',2.7,3801,352);ft('O/M',2.7,3904,354);ft('Push Twice to Latch',2.7,3665,388);
X.on(F,-1.8);ft('Ext Intercom',2.5,1609,300);ft('Aux Audio',2.5,1780,300);ft('1',2.5,1968,280);ft('2',2.5,2148,281);ft('3',2.5,2320,281);ft('4',2.5,2504,277);ft('Portable Transmit On',2.7,2282,160);ft('Portable Station Connect',2.7,2278,344);
const btn=(id,x,y,h=4.6)=>X.btn(id,fx(x),fy(y),{r:4.55,h,mt:BT,part:{zoom:5}}),led=(id,x,y,r=1.4)=>X.led(id,id,fx(x),fy(y),{r,c:'#55565a',part:{zoom:5}});
const col=[['ext',1610,106],['aux',1771,106],['p1',2016,116],['p2',2197,116],['p3',2371,116],['p4',2553,116]];for(const [id,x,y] of col){btn(id,x,228);led(id+'l',x,y)}
for(const [id,x] of [['extg',1611],['auxg',1771]]){const g=new T.Group;put(g,rg(2,1.5,.35,PAN),0,0,0);put(g,cy(1.55,.05,HOLE),0,0,.02);X.put(id,g,fx(x),fy(344),{zoom:4})}
X.on(F,-SAG);btn('pwr',538,232,5.6);btn('talk',3556,226,5.6);led('talkl',3682,226,1.4);led('oml',3908,223,1.4);{const g=new T.Group;put(g,rg(3.6,2.7,.5,PAN),0,0,0);put(g,cy(2.75,.05,HOLE),0,0,.02);put(g,cy(2.1,.3,m('#56585a')),0,0,.03);const s=bb(3.4,.6,.05,HOLE);s.rotation.z=.8;put(g,s,0,0,.34);X.put('gain',g,fx(3803),fy(223),{turn:1,zoom:5})}
X.on(F,0);led('pwrl',538,111,1.4);
{const g=new T.Group;put(g,cy(12.1,5.4,BT,{top:11.8,seg:48}),0,0,-2.2);for(let i=0;i<8;i++){const a=i*Math.PI/4;put(g,cy(.95,.12,m('#b4b3ad',.4),{top:.7}),Math.cos(a)*8.5,Math.sin(a)*8.5,3.2)}put(F,k.part('vol',g,{turn:1,zoom:5}),kx,ky,0)}
/* headset: raised collar, a deep black cup, four pins, key at the top */
{const g=new T.Group;put(g,X.holed(X.circ(0,0,14.4,56),[X.circ(0,0,9.2,40)],3.8,PAN,.5),0,0,-3);const cup=k.mesh(new T.CylinderGeometry(8.6*S,8.6*S,9*S,40,1,true),(()=>{const q=m('#0b0c0d',.5);q.side=T.DoubleSide;return q})());cup.rotation.x=Math.PI/2;put(g,cup,0,0,-4);put(g,cy(8.6,.2,HOLE),0,0,-8.4);put(g,rg(9.2,8.4,1,m('#1e2021',.45)),0,0,-.8);put(g,bb(5,2.2,6,m('#1c1d1e',.5)),0,5.8,-7);for(const [x,y] of [[-4.1,-.7],[-1.7,-4.4],[1.9,-4.4],[4.1,-.7]])put(g,cy(.9,7,P.GOLD,{top:.6}),x,y,-8);put(F,k.part('hset',g,{zoom:5}),hx,hy,0)}
/* ---------- back ---------- */
const xl=[['auxout',722,'m3'],['auxin',1045,'f3'],['ic',2175,'f3'],['ic',2498,'m3']];
{const g=new T.Group,holes=xl.map(([,x])=>X.circ(fx(x),fy(222),11.2,36));put(g,X.holed(X.rr(0,0,W-2.9,H-2.9,.3,2),holes,1.4,CASE,0),0,0,-1.5);put(B,k.part('case',g,{zoom:18}),0,0,0);put(X.root,bb(W-4,H-4,.2,HOLE),0,0,-D+5);for(const x of [2000])X.phil(B,fx(x),fy(20),0,2.4,m('#3a3b3c',.4))}
X.on(B,0);const bt=(s,h,x,y,o={})=>X.tx(s,h,fx(x),fy(y),{w:'italic 600',color:'#c8cacb',...o}),at=(id,g,x,y,z=5)=>X.put(id,g,fx(x),fy(y),{zoom:z}),br=(a,b,y0,y1)=>{X.ink('#c8cacb');X.path([[a[0],y0],[a[1],y0],[a[1],y1]].map(([x,y])=>[fx(x),fy(y)]),.32);if(b)X.path([[b[0],y0],[b[1],y0],[b[1],y1]].map(([x,y])=>[fx(x),fy(y)]),.32)};
for(const [id,x,kind] of xl){const g=new T.Group;put(g,X.holed(X.rr(0,0,28.4,35.2,1.6,5),[X.circ(0,0,11,36)],1.4,HW,.2),0,0,0);const q=X.shell(kind);if(kind=='f3'){const sh=q.children[0];for(const c of sh.children?sh.children.slice(-2):[]){c.scale.y*=.94;c.position.y*=.96}}g.add(q);for(const [a,b] of [[-10.8,14.3],[10.8,14.3],[-10.8,-14.3],[10.8,-14.3]])X.phil(g,a,b,1.4,2.1,HW);at(id,g,x,215)}
const so=()=>{const g=new T.Group;put(g,cy(11.4,1,HW),0,0,0);put(g,cy(9.6,1.1,NICK),0,0,1);for(let i=0;i<11;i++)put(g,rg(i%2?7.6:7.95,6.3,.75,NICK),0,0,2+i*.75);put(g,cy(6.2,7.4,m('#c9c5b8',.6)),0,0,2);put(g,rg(2.4,1.6,1.2,P.GOLD),0,0,9.2);put(g,cy(1.6,.1,HOLE),0,0,9.45);return g},BAND={anttx:'#b08300',antrx:'#8c0d12'};
for(const [id,x,h,lab] of [['anttx',221,[[118,109],[327,324]],'Transmit'],['antrx',3760,[[3858,112],[3648,327]],'Receive']]){at(id,so(),x,220);for(const [a,b] of h)X.phil(B,fx(a),fy(b),0,1.9,m('#3a3b3c',.4));at('dots',cy(2.7,.1,m(BAND[id],.55)),x+2,382);bt(lab,2.7,x+5,52);bt('Antenna',2.7,x+5,87)}
bt('Auxiliary',2.7,1262,96);bt('Audio Input',2.7,1278,140);bt('Auxiliary',2.7,498,280);bt('Audio Output',2.7,464,321);bt('Telex Communications Inc.',2.6,1656,82,{w:700});bt('BTR-300',3.2,1657,119,{w:'italic 700'});bt('MADE IN U.S.A.',2.2,1925,351,{w:'italic 700'});bt('Intercom',2.7,1940,92);bt('Loop Thru',2.7,1935,132);bt('Intercom',2.7,2714,89);bt('Loop-Thru',2.7,2726,125);
const slide=(id,x,y,w,pos)=>{const g=new T.Group;put(g,bb(w+1,4.8,.1,m('#2c2d2e',.5)),0,0,0);put(g,bb(w,3.6,.05,HOLE),0,0,.09);const b=bb(w*.46,3.4,1.9,KEY);put(g,b,pos*w*.27,0,.1);for(let i=-2;i<3;i++)put(g,bb(.25,3.4,.1,m('#3f4142')),pos*w*.27+i*.9,0,2);at(id,g,x,y,4)};
bt('Headset Mic',2.7,1327,253);slide('micsel',1326,305,8.4,-1);br([1277,1257],[1374,1394],305,326);bt('Dyn',2.2,1258,348,{w:'italic 700'});bt('Elt',2.2,1394,348,{w:'italic 700'});
bt('Transmit',2.7,1609,218);slide('txsw',1609,279,12.6,-1);br([1536,1505],[1681,1713],277,327);bt('Cont',2.2,1494,349,{w:'italic 700'});bt('Off',2.2,1603,349,{w:'italic 700'});bt('Remote',2.2,1710,349,{w:'italic 700'});
at('label',bb(52.5,9.6,.08,m('#26282a',.6)),3139,113);
{const g=new T.Group;put(g,cy(4.5,.9,m('#1c1d1e',.5)));put(g,rg(3.6,2.1,1.1,KEY),0,0,.9);put(g,cy(2.1,.1,HOLE),0,0,1.8);at('spk',g,2876,254,4)}{const g=new T.Group;put(g,rg(2.3,1.7,.3,KEY));put(g,cy(1.7,.1,m('#56585a'))),put(g,bb(2.9,.5,.05,HOLE),0,0,.1);X.put('spkvol',g,fx(3054),fy(293),{turn:1,zoom:4})}
bt('Volume',2.7,3053,244);bt('Speaker',2.7,2966,365);bt('8Ω',2.4,2968,395);br([2895,2876],[3037,3055],362,308);
{const g=new T.Group;put(g,cy(4.5,1,m('#1c1d1e',.5)));put(g,rg(3.4,2.5,.9,KEY),0,0,1);put(g,cy(2.5,.1,HOLE),0,0,1);put(g,cy(1,1.6,NICK),0,0,.6);at('dc',g,3362,291,4)}bt('Power',2.7,3358,202);bt('AC/DC 12V',2.2,3360,368);bt('700 mA',2.2,3360,398);
/* 5/8-wave antenna: elbow, finned grip with its color band, two rods with a coupling. The rods are broken off, as their length is not given. */
const ant=c=>{const g=new T.Group,GR=m('#6f6c62',.6),up=(q,r,y,h,mt,t=r)=>{const e=k.mesh(new T.CylinderGeometry(t*S,r*S,h*S,28),mt);put(q,e,0,y+h/2,0)};put(g,cy(10.6,5,HW,{seg:6}),0,0,1);put(g,rg(9.6,7.9,9,NICK),0,0,6);for(let i=0;i<24;i++){const a=i/24*6.2832,q=bb(.8,.5,8,ZN);q.rotation.z=a+Math.PI/2;put(g,q,Math.cos(a)*9.6,Math.sin(a)*9.6,6.5)}put(g,cy(8,14,NICK),0,0,14);
 const a=new T.Group,e=k.mesh(new T.SphereGeometry(8*S,28,18),NICK);put(a,e,0,0,0);up(a,8,0,12,NICK);up(a,9.2,10,3,HW);up(a,10.6,13,40,GR,10.2);up(a,10.2,53,14,GR,4.4);for(let i=0;i<12;i++){const t=i/12*6.2832,f=bb(1.1,22,.9,GR),q=new T.Group;put(q,f,0,0,10.4);q.rotation.y=t;put(a,q,0,42,0)}up(a,10.9,15,14,m(c,.6),10.8);up(a,1.75,67,46,NICK);up(a,1.75,117,40,NICK);up(a,2.7,157,9,HW);up(a,1.4,166,40,NICK);up(a,1.4,210,36,NICK);for(const y of [113,117,206,210]){const d=k.mesh(new T.CylinderGeometry(2.1*S,2.1*S,.4*S,20),HW);d.rotation.z=.4;put(a,d,0,y,0)}const hk=k.mesh(new T.TorusGeometry(3*S,1.1*S,10,24,4.6),NICK);hk.rotation.z=-1.57;put(a,hk,1.2,249.5,0);put(g,a,0,0,28);return g};
for(const [id,x] of [['anttx',221],['antrx',3760]]){const a=k.part('ants',ant(BAND[id]),{zoom:14,at:[0,1.2,.7]});put(B,a,fx(x),fy(220),1);k.extra('ants',a)}
/* rack brackets, figure 9 */
for(const s of [-1,1]){const g=new T.Group,e=41.3;put(g,X.holed(X.rr(e/2,0,e,H,.5,3),[15.9,-15.9].map(y=>X.rr(33,y,9.5,7,3.4,8)),1.8,CASE,.2),0,0,-1.8);if(s<0)g.scale.x=-1;put(g,bb(1.8,H,165,CASE),.9,0,-166);for(const z of [-19,-80,-150]){const q=new T.Group;q.rotation.y=Math.PI/2;q.add(cy(3.6,1,NICK,{top:2.6}));put(q,cy(1.7,.03,HOLE),0,0,1);put(g,q,1.8,-3,z)}g.traverse(e=>{if(s<0&&e.material)e.material=Object.assign(e.material.clone(),{side:T.DoubleSide})});const r=k.part('rack',g,{zoom:10,n:[s*.4,.3,1]});put(F,r,s*W/2,0,0);k.extra('rack',r)}
X.done()}

function TR300Model(k){
const X=BTRKit(k,.06),{T,S,P,m,bb,HOLE,KEY,NICK,ZN}=X,{put,cy,rg,rb}=P,BL=m('#1b1c1d',.72),BK=m('#141516',.7),RUB=m('#111213',.62),KN=m('#74746f',.5),GR=m('#2f3133',.65),INK='#8f9090',R=15.4,G=new T.Group;
X.root.position.z=0;X.root.add(G);const x_=x=>x-53,y_=y=>53-y,p_=l=>l.map(([x,y])=>[x_(x),y_(y)]);
const arc=(cx,cyy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cyy+Math.sin(t)*r]}),KX=88.3,KY=18;
/* outlines, y down from the top of the knob housing. Angles: 0 = right, 90 = down */
const low=[[102.5,99],[101,102.5],[39.9,102.5],[38.6,105.4],[36.5,106.5],[R,106.5]],a0=-133,a1=26,ear=arc(KX,KY,18.2,a0,a1,30),full=[[R,4.9],...ear,[102.5,29],...low],mid=[[R,4.9],[77.6,4.9],...arc(KX,KY,15,-119,-331,30),[102.5,27],...low],top=[[R-.5,4.9],[77.6,4.9],...arc(KX,KY,15,-119,-323,30),[39.9,102.5],...low.slice(3,5),[R-.5,106.5]];
const well=[[30.5,52.5],[97.5,52.5],[97.5,97],[30.5,97]];
{const g=new T.Group,f=R,L=(o,z0,z1,h,b=0)=>put(g,X.holed(p_(o),(h||[]).map(p_),z1-z0,BL,b),0,0,z0);L(full,-R,f-6,[well]);L(mid,f-6,f-1.4);L(top,f-1.4,f,0,.5);
 /* rounded side */
 const H=101.6,pr=[[0,-H/2],[R-1,-H/2],[R-.3,-H/2+.3],[R,-H/2+1],[R,H/2-1],[R-.3,H/2-.3],[R-1,H/2],[0,H/2]].map(([a,b])=>new T.Vector2(a*S,b*S)),q=k.mesh(new T.LatheGeometry(pr,40,Math.PI,Math.PI),BL.clone());q.material.side=T.DoubleSide;put(g,q,x_(R),y_(4.9+H/2),0);
 /* ribs of the slanted field, and their ends over the edge */
 for(const [a,b,c] of [[49.8,93.5,48.3],[57.7,93.6,57.7],[65.9,93.1,67.8],[73.6,92.9,77.6],[81.8,92.7,87.6]]){const n=[a,99.2],e=[b,c],dx=e[0]-n[0],dy=e[1]-n[1],l=Math.hypot(dx,dy),r=rb(1.7,l,1.5,.7,BL,.35);r.rotation.z=Math.atan2(dx,-dy)*-1;put(g,r,x_((n[0]+e[0])/2),y_((n[1]+e[1])/2),f-1.5);put(g,rb(1.7,4,1.5,.7,BL,.35),x_(a),y_(101),f-1.5);put(g,bb(1.7,1,6,BL),x_(a),y_(103),f-6.2)}
 /* seam of the two shells, grooves on the rounded side, front and back */
 const DK=m('#070808',.8);put(g,bb(61,.08,.5,DK),x_(46),y_(4.86),-.25);for(const [y,e] of [[12.7,38],[21.1,33.5],[29.4,29.8]]){for(const s of [1,-1]){const w=e-R,st=X.pl([[0,1.6],[w,1.6],[w-2,-1.6],[0,-1.6]],.05,DK);if(s<0)st.position.z=-.05*S;put(g,st,x_(R),y_(y),s*f+(s<0?-.05:0))}const c=k.mesh(new T.CylinderGeometry((R+.05)*S,(R+.05)*S,3.2*S,40,1,true,Math.PI,Math.PI),DK.clone());c.material.side=T.DoubleSide;put(g,c,x_(R),y_(y),0)}
 put(g,k.mesh(new T.CylinderGeometry((R+.03)*S,(R+.03)*S,.01,4),DK),0,0,-900);
 G.add(k.part('case',g,{zoom:10,at:[-.8,.3,R*S],n:[-.1,.2,1]}));
 const t=(s,h,x,y,o={})=>{const q=X.lift(P.text(s,h,{w:700,color:INK,...o}));put(G,k.part('case',q,{zoom:10}),x_(x),y_(y),f+.1)};t('RadioCom',8,52.7,28.7);t('R-300',9.6,27.6,92.6);{const q=X.lift(P.text('T',9.6,{w:700,color:INK})),a=-.3;q.rotation.y=a;put(G,k.part('case',q,{zoom:10}),x_(10.9),y_(92.6),R*Math.cos(a)+.1)}}
/* ---------- volume wheel ---------- */
{const g=new T.Group;put(g,cy(12.6,6.4,KN,{seg:64,top:12.3}));for(let i=0;i<72;i++){const a=i/72*6.2832,q=bb(.5,.55,6,KN);q.rotation.z=a;put(g,q,Math.cos(a)*12.6,Math.sin(a)*12.6,.1)}for(let i=0;i<8;i++){const a=i*Math.PI/4;put(g,cy(1.1,.14,m('#c4c4bf',.4),{top:.85}),Math.cos(a)*8.7,Math.sin(a)*8.7,6.4)}put(G,k.part('vol',g,{turn:1,zoom:6}),x_(KX),y_(KY),R-5.9);
 /* white wedge on the rim of the housing */const V=[],I=[],n=18,r=18.26;for(let i=0;i<=n;i++){const u=i/n,a=(-118+u*62)*Math.PI/180,h=u*3.6;for(const z of [-h/2,h/2])V.push(Math.cos(a)*r*S,-Math.sin(a)*r*S,(R-10+z)*S)}for(let i=0;i<n;i++)I.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3);const w=new T.BufferGeometry;w.setAttribute('position',new T.Float32BufferAttribute(V,3));w.setIndex(I);const e=k.mesh(w,new T.MeshBasicMaterial({color:'#d8d9d9',side:T.DoubleSide}));put(G,k.part('vol',e,{zoom:6}),x_(KX),y_(KY),0)}
/* ---------- top, as you read it with the pack on your belt ---------- */
const face=(rx,uy,uz)=>{const q=new T.Group;q.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(...rx),new T.Vector3(...uy),new T.Vector3(...uz)));G.add(q);return q},TOP=face([-1,0,0],[0,0,1],[0,1,0]),BOT=face([1,0,0],[0,0,1],[0,-1,0]),n1=[0,.8,-.5],onT=(id,g,x,z,o={})=>put(TOP,k.part(id,g,{zoom:5,n:n1,...o}),53-x,R-z,53-4.9);
{const q=rb(14,14,.7,1,BK,.25);onT('blank',q,62.4,15.4)}
{const g=new T.Group;g.add(rb(19,16.6,.7,1.2,BK,.25));const t=(s,h,x,y)=>put(g,X.lift(P.text(s,h,{w:'italic 700',color:'#c9cbcc'})),x,y,.8);t('bat/',2.9,-3.8,-1.1);t('ovmod',2.9,-3.8,-4.4);t('talk',2.9,4.7,-2.7);onT('plate',g,40.9,15.7)}
X.on(TOP,.7);for(const [id,x] of [['batled',44.7],['talkled',36.1]]){const g=X.led(id,id,53-x,R-11.6,{r:1.25,c:'#4a483f',part:{zoom:4,n:n1}});g.position.z=(53-4.9+.7)*S}
{const g=new T.Group;put(g,cy(7.6,.1,HOLE),0,0,.02);const d=k.mesh(new T.SphereGeometry(7.1*S,36,16,0,6.2832,0,Math.PI/2),RUB);d.rotation.x=Math.PI/2;d.scale.y=.5;put(g,d,0,0,0);onT('talk',g,15.3,15.4,{press:1})}
/* ---------- bottom ---------- */
const onB=(id,g,x,z,y,o={})=>put(BOT,k.part(id,g,{zoom:5,n:[0,-.9,.4],...o}),x-53,z,y-53);
{const g=new T.Group;put(g,rg(8.6,7.8,.25,BK));put(g,cy(7.8,.1,HOLE),0,0,.05);put(g,bb(3.4,1.4,.3,BK),0,6.9,.1);for(const [x,y] of [[-4,.3],[-1.9,-3.5],[1.9,-3.5],[4,.3]])put(g,cy(.8,.9,P.GOLD,{top:.5}),x,y,.1);onB('hset',g,R,0,106.5)}
{const g=new T.Group;put(g,X.holed(X.rr(0,0,57,24,.8,3),[X.rr(0,0,56,23,.6,3)],.12,m('#070808')));onB('case',g,71,-1,102.5)}
for(const [id,x,y,tip] of [['anttx',30.1,106.5,0],['antrx',81.8,102.5,1]]){const g=new T.Group;put(g,cy(4,17.5,RUB,{top:1.9}));const c=new T.CatmullRomCurve3([[0,0,17],[0,0,30],[tip?3:-3,-2,55],[tip?-4:4,-1,82],[tip?2:-2,1,100]].map(q=>new T.Vector3(...q.map(v=>v*S))));g.add(k.mesh(new T.TubeGeometry(c,40,1.25*S,14),GR));const e=k.mesh(new T.CylinderGeometry(1.5*S,1.5*S,.5*S,16),KEY);e.rotation.set(1.3,0,.3);put(g,e,tip?2:-2,1,100);onB(id,g,x,3,y,{zoom:10})}
/* ---------- back ---------- */
const BK2=face([-1,0,0],[0,1,0],[0,0,-1]),onK=(id,g,x,y,z=0,o={})=>put(BK2,k.part(id,g,{zoom:6,n:[0,.1,-1],...o}),53-x,y_(y),R+z),mir=l=>l.map(([x,y])=>[53-x,y_(y)]);
{const o=mir([[13,12],[14.5,10.2],[100.5,10.2],[100.5,104.6],[99,105.6],[14,105.6],[13,104.6]]),g=X.holed(o,[mir(well)],6,BL,.9);put(BK2,k.part('case',g,{zoom:10,n:[0,.1,-1]}),0,0,R);
 for(const [x,y] of [[95,29]])onK('screws',cy(3.4,.05,HOLE),x,y,6.02);for(const [x,y] of [[10.6,25],[11.6,72]]){const q=new T.Group,a=Math.asin((x-R)/R);q.add(cy(3,.1,HOLE));put(q,cy(1.6,.1,m('#3a3b3c',.4)),0,0,.05);q.rotation.y=-a;put(BK2,k.part('screws',q,{zoom:6,n:[-.4,.1,-1]}),53-x,y_(y),R*Math.cos(a)+.02)}
 {const g=new T.Group;g.add(rb(25,10,.06,.8,m('#1f2122',.4)));put(g,X.lift(P.text('T:\nR:',3,{align:'left',color:'#b9babb',w:600})),-5,-1.2,.1);onK('freq',g,86.5,18,6)}
 onK('tune',cy(2.5,.6,RUB,{top:2.2}),23.7,17.5,6);{const g=cy(2,.6,RUB,{top:1.7});onK('gain',g,38,46,6,{turn:0})}{const q=X.lift(P.text('GAIN',3,{color:'#b9babb',w:700}));onK('gain',q,26,43.4,6.12)}{const l=X.lift(bb(3.6,.4,.05,m('#8f9091')));onK('gain',l,33.2,43.4,6.1)}
 onK('fast',(()=>{const g=new T.Group;put(g,rg(3.4,2,.6,BK));put(g,cy(2,.1,HOLE),0,0,.1);return g})(),53,41,6)}
/* battery compartment: holder with six AA cells in two layers */
{const g=new T.Group;put(g,bb(66,43.5,.6,BK),64-53,y_(74.75),R-6.2);for(const lay of [0,1])for(let i=0;i<3;i++){const c=new T.Group,q=k.mesh(new T.CylinderGeometry(7.1*S,7.1*S,48.5*S,28),i%2?m('#6b6d70',.4):m('#6b6d70',.4));q.rotation.z=Math.PI/2;c.add(q);const b=k.mesh(new T.CylinderGeometry(7.15*S,7.15*S,13*S,28),m('#9a7431',.4));b.rotation.z=Math.PI/2;put(c,b,(i%2?-1:1)*17.6,0,0);const n=k.mesh(new T.CylinderGeometry(2.7*S,2.7*S,1.6*S,20),ZN);n.rotation.z=Math.PI/2;put(c,n,(i%2?-1:1)*25,0,0);put(g,c,64-53,y_(60+i*14.6),1.5-lay*14.4)}
 for(const y of [52.9,67.3,81.9,96.4])put(g,bb(60,.7,26,BK),64-53,y_(y),-R-3);for(const x of [35.5,92.5])put(g,bb(1,43.5,27,BK),x-53,y_(74.75),-R-4);G.add(k.part('batt',g,{zoom:8,at:[.6,-1.3,-R*S],n:[0,-.2,-1]}))}
{const q=face([-1,0,0],[0,0,-1],[0,-1,0]),g=new T.Group;g.add(rb(12,8,.1,.4,m('#8d8f90',.6)));put(g,bb(6.4,3,.1,HOLE),0,1.1,.1);put(g,bb(3,2.6,1.4,KEY),1.5,1.1,.1);for(const [s,x,y] of [['E',-4.7,1],['D',4.7,1],['MIC',0,-2.4]])put(g,X.lift(P.text(s,2.4,{color:'#17181a',w:700})),x,y,.2);put(q,k.part('micsel',g,{zoom:4,n:[0,-.75,-1]}),53-46,R-5+4,-(y_(52.5)))}
/* cover with belt clip */
{const g=new T.Group;put(g,X.pl(mir([[27,47.5],[35,47.5],[35,41],[100,41],[100,104.4],[27,104.4]]),.9,BL,.25),0,0,6);put(g,X.pl(mir([[35.5,16.5],[71.5,16.5],[71.5,85],[35.5,85]]),2.7,BL,.3),0,0,6);
 const c=[[68,110],[94,104],[191,258],[196,277],[189,295],[164,301],[145,296],[169,794],[190,808],[192,823],[172,830],[149,818]].map(([z,y])=>[(269-z)/8.78*.894,(y-29)/8.78]),lev=X.pl(c.map(([z,y])=>[z,-y]),36.5,BL,.5),q=new T.Group;lev.position.z=-18.25*S;q.add(lev);q.rotation.y=-Math.PI/2;/* local x -> +z of the back */put(g,q,0,53,0);
 const t=new T.Group;t.rotation.x=.114;put(t,rb(30,8.4,.06,.5,BK),0,0,0);put(t,X.lift(P.text('TELEX',7,{w:700,color:'#4b4d50'})),0,0,.12);put(g,t,0,y_(16.4),19.85);
 const s=new T.Group;s.rotation.x=.114;put(s,cy(10.3,.08,HOLE,{seg:40}),0,0,0);put(s,rg(10.6,10,.3,BK),0,0,0);put(s,cy(5,.9,ZN,{top:4.7}),0,0,.05);const l=bb(8.6,1.2,.1,HOLE);l.rotation.z=1.35;put(s,l,0,0,.95);put(g,s,0,y_(41),17.3);
 const o=k.part('clip',g,{zoom:8,n:[0,.15,-1],at:[0,0,19*S]});put(BK2,o,0,0,R);k.extra('cover',o)}
{const g=new T.Group;put(g,rg(3.1,1.7,.5,NICK));put(g,cy(1.7,.05,HOLE),0,0,.05);put(g,cy(.6,.45,NICK),0,0,.05);const q=face([0,0,1],[0,1,0],[-1,0,0]);put(q,k.part('charge',g,{zoom:4,n:[-1,-.1,-.6]}),-R-3.1,y_(98.6),53-13)}
X.done()}
const BTR300MODEL=(k,id)=>id=='t'?TR300Model(k):BTR300Base(k);
