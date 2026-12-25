/* 3D model of the Telex BTR-1 base station. Needs HDParts, BTRKit of the BTR-240 (small parts only) and B1LCD. The TR-1 beltpack is model t1 in rts-tr-800/model.js.
   Front measured from figure 2-1 (7.637 px per mm), back from figure 2-3 (8.124 px per mm), both scaled to the 209 mm of the manual; colors, recess and screws from the photo on its cover. mm, x = right as you look at that side, y = up. */
function BTR1Model(k){
const X=BTRKit(k,.05),{T,S,P,F,B,m,bb,HOLE,KEY,NICK,ZN}=X,{put,cy,rg,rb}=P,W=209,H=43.6,D=229,t=1.5,CASE=m('#26282a',.72),FR=m('#1f2123',.72),PAN=m('#17191b',.7),IVO='#cfc48c',WH=m('#b4b2a6',.5),SCR=m('#2c2e30',.4);
X.root.position.z=D/2*S;B.position.z=-D*S;
const fx=p=>(p-1126)/7.637,fy=p=>(398.5-p)/7.637,bx=p=>(p-1165)/8.124,by=p=>(424-p)/8.124,GI=P.ink(P.C(IVO));
/* ---------- case ---------- */
{const g=new T.Group,d=D-6;put(g,bb(W,t,d,CASE),0,H/2-t/2,-D);put(g,bb(W,t,d,CASE),0,-H/2+t/2,-D);for(const s of [-1,1])put(g,bb(t,H-.02,d,CASE),s*(W/2-t/2),0,-D);X.root.add(k.part('case',g,{zoom:13,at:[0,H/2*S,-D*.4*S],n:[0,.8,.6]}));
 for(const x of [-72,64]){const q=new T.Group;q.rotation.x=-Math.PI/2;const s=X.phil(q,0,0,0,2.6,SCR);s.scale.z=.35;put(X.root,k.part('case',q,{zoom:13}),x,H/2,-13)}
 for(const s of [-1,1])for(const z of [-50,-150,-194]){const g2=new T.Group;g2.rotation.y=s*Math.PI/2;X.phil(g2,0,0,0,3.5,SCR);const b=cy(3.5,1.4,SCR,{top:3.2});g2.add(b);put(X.root,k.part('side',g2,{zoom:5,n:[s,.2,.3]}),s*W/2,-15.4,z);g2.children[0].position.z=1.2*S}}
/* ---------- front: thick frame with a bevel, a recessed panel and the plate of the headset connector ---------- */
const R=[fx(553),fx(1626),fy(536),fy(261)],RC=[(R[0]+R[1])/2,(R[2]+R[3])/2,R[1]-R[0],R[3]-R[2]],rk=[fx(415),fx(530),fy(478),fy(318)],hc=[fx(1745),fy(398)];
{const g=new T.Group;g.add(X.holed(X.rr(0,0,W,H,.4,3),[X.rr(RC[0],RC[1],RC[2],RC[3],4,8),X.rr((rk[0]+rk[1])/2,(rk[2]+rk[3])/2,rk[1]-rk[0]-1,rk[3]-rk[2]-1,.5,3),X.circ(...hc,11.2,40)],4,FR,2));g.children[0].position.z=-6*S;put(F,k.part('case',g,{zoom:13}),0,0,0);
 const q=new T.Group;put(q,X.holed(X.rr(RC[0],RC[1],RC[2]+.4,RC[3]+.4,4,8),[X.rr(RC[0],RC[1],RC[2]-4.2,RC[3]-4.2,2.4,8)],2.6,FR,.6),0,0,-4);put(q,X.pl(X.rr(RC[0],RC[1],RC[2]-3,RC[3]-3,2.4,8),1,PAN),0,0,-4.2);put(F,k.part('case',q,{zoom:13}),0,0,0);
 put(F,bb(W-4,H-4,.2,HOLE),0,0,-6.2);for(const x of [376,1875])for(const y of [284,512])X.phil(F,fx(x),fy(y),0,3.1,SCR)}
const Z=-3.2;X.on(F,Z);X.ink('#e3d896');const ft=(s,h,x,y,o={})=>X.tx(s,h,fx(x),fy(y),{w:700,...o});
ft('MENU',1.75,613,298);ft('SET',1.75,613,506);ft('ClearScan',2.2,658,402,{w:600});ft('RadioCom',4,870,302,{w:800});ft('BTR-1',3.1,1135,312,{w:800});ft('COPY',1.75,971,503);ft('UP',1.75,1325,299);ft('DOWN',1.75,1327,506);ft('I/C',1.55,1388,303);ft('TALK',1.55,1437,303);ft('AUX',1.55,1390,405);ft('VOLUME',1.75,1510,360);ft('MIC',1.3,1542,384);ft('GAIN',1.3,1542,399);ft('CONTRAST',1.6,1413,498);[...'TALK'].forEach((c,i)=>ft(c,1.75,1572,437+i*19));ft('TM',.9,962,293);
X.ink('#b9a548');for(const p of [[[637,329],[673,329],[673,381]],[[673,421],[673,473],[637,473]],[[636,486],[662,505],[932,505]],[[1009,503],[1276,503],[1304,486]],[[1282,343],[1282,310]],[[1282,452],[1282,485]]])X.path(p.map(([x,y])=>[fx(x),fy(y)]),.34);
for(const [y,s] of [[306,1],[489,-1]])put(F,P.flat(k.mesh((()=>{const g=new T.ShapeGeometry(k.shape([[0,0],[-1.35*S,-2.5*s*S],[1.35*S,-2.5*s*S]]));return g})(),(()=>{const q=P.ink('#b9a548');q.side=T.DoubleSide;return q})())),fx(1282),fy(y),Z+.12);
{const w=60.4,h=18.4,g=new T.Group;put(g,bb(w+.8,h+.8,.1,HOLE),0,0,.02);put(g,k.screen(w*S,h*S,1100,(c,x,y,st)=>B1LCD.draw(c,x,y,st&&st.lcd||B1LCD.home)),0,0,.14);X.put('lcd',g,fx(969),fy(406),{zoom:5})}
{const g=X.rocker();g.traverse(e=>{if(e.material&&e.material.color&&!e.material.isMeshBasicMaterial){e.material=e.material.clone();e.material.color.multiplyScalar(.6)}});put(F,k.part('pwr',g,{press:1,zoom:5}),(rk[0]+rk[1])/2,(rk[2]+rk[3])/2,0)}
for(const [id,x,y] of [['menu',612,325],['set',612,471],['up',1328,325],['down',1328,471]])X.btn(id,fx(x),fy(y),{r:2.35,h:3.6,mt:WH,part:{zoom:5}});
for(const [id,key,x,y] of [['icled','ic',1391,325],['tled','talk',1440,325],['axled','aux',1391,374]])X.led(id,key,fx(x),fy(y),{r:1.75,c:'#4c4d52',part:{zoom:5}});
const slot=(id,x,y,r,h,mt)=>{const g=new T.Group;put(g,cy(r+.4,.05,HOLE),0,0,.02);put(g,cy(r,h,mt,{top:r*.96}));const s=bb(r*2,.75,.06,HOLE);s.rotation.z=1.9;put(g,s,0,0,h);X.put(id,g,fx(x),fy(y),{turn:1,zoom:5})};
slot('vol',1512,320,2.6,4,WH);slot('mic',1512,389,1.35,.5,m('#6b6c62',.5));slot('con',1416,471,1.35,.5,m('#6b6c62',.5));X.btn('talk',fx(1512),fy(466),{r:5.9,h:3.2,mt:WH,part:{zoom:5}});
{const g=new T.Group;put(g,X.holed(X.rr(fx(1744.5)-hc[0],0,25.8,30.9,2,6),[X.circ(0,0,11.4,40)],1.3,m('#17191b',.55),.25));const q=X.shell('m4');g.add(q);for(const [x,y] of [[1672,307],[1817,490]])X.phil(g,fx(x)-hc[0],fy(y)-hc[1],1.3,3,SCR);put(F,k.part('hset',g,{zoom:5}),hc[0],hc[1],0)}
/* ---------- back ---------- */
{const holes=[X.rr(bx(665.5),by(343.5),31,12.2,.3,2),X.rr(bx(599),by(490.5),12.4,14.2,.3,2),X.rr(bx(733),by(490.5),12.4,14.2,.3,2),...[1195,1380,1566,1751].map(x=>X.circ(bx(x),by(449),11,36))],r=X.holed(X.rr(0,0,W-3.1,H-3.1,.3,2),holes,1.4,CASE,0),g=new T.Group;put(g,r,0,0,-1.5);put(B,k.part('case',g,{zoom:13}),0,0,0);put(X.root,bb(W-4,H-4,.2,HOLE),0,0,-D+4)}
X.on(B,0);X.ink('#c9cbcc');const bt=(s,h,x,y,o={})=>X.tx(s,h,bx(x),by(y),{w:700,...o}),at=(id,g,x,y,z=5)=>X.put(id,g,bx(x),by(y),{zoom:z}),ln=(a,b)=>X.path([a,b].map(([x,y])=>[bx(x),by(y)]),.32);
at('antrx',X.tnc(),419,353);at('anttx',X.tnc(),1910,353);bt('RCV',2.1,480,290);bt('ANT',2.1,366,427);bt('TRAN',2.1,1846,291);bt('ANT',2.1,1965,419);
for(const [x,y] of [[459,447],[1828,328]])at('dots',cy(2.2,.08,m('#8a8c8e',.5)),x,y);
{const g=X.relay();at('relay',g,419,514)}bt('RELAY',2.2,422,577);
for(const [id,x,w,n] of [['can',604,15.4,8],['can',730,15.4,8]]){const g=X.rj(w,n);g.scale.y=.84;at(id,g,x,343.5)}bt('CAN BUS',2.4,669,415);ln([538,414],[599,414]);ln([734,414],[793,414]);
for(const [id,x] of [['aux',599],['w4',733]]){const g=X.rj(12,6);g.scale.y=.96;at(id,g,x,490.5)}bt('AUX',2.3,599,577);bt('4 WIRE',2.3,728,577);
for(const [x,y] of [[830,313],[506,421]])X.phil(B,bx(x),by(y),0,3.2,SCR);
{const g=new T.Group;g.add(rb(9.5,12.6,.08,1.2,m('#b4b5b5',.7)));put(g,rb(7.8,6.2,.03,.1,m('#c9caca',.7)),0,0,.08);for(const [s,y] of [['FREQ.',4.6],['CODE',-4.6]])put(g,X.lift(P.text(s,1.9,{color:'#2b2c2e',w:600})),0,y,.14);at('fcode',g,825,529.5)}
/* DB15, long side up and down; f = holes, m = pins */
const db=f=>{const g=new T.Group,q=new T.Group,o=(w,h,s)=>{const a=w/2,b=h/2,r=2;return [[-a+r,b],[a-r,b],[a,b-r],[a-s,-b+r],[a-s-r,-b],[-a+s+r,-b],[-a+s,-b+r],[-a,b-r]]};put(q,X.pl(o(27.8,11.4,1.6),.8,ZN,.25));put(q,X.holed(o(25.4,9,1.5),[o(24.4,8,1.4)],5.6,NICK,.2));put(q,X.pl(o(24.6,8.2,1.4),f?5:1,m('#121314',.6)));for(let i=0;i<15;i++){const x=i<8?-9.7+i*2.77:-8.3+(i-8)*2.77,y=i<8?1.42:-1.42;f?put(q,cy(.6,.06,HOLE),x,y,5.02):put(q,cy(.5,4.2,P.GOLD,{top:.35}),x,y,1);if(f)put(q,rg(.95,.6,.05,m('#2f3133')),x,y,5.01)}
 q.rotation.z=Math.PI/2;g.add(q);for(const y of [289,560]){const n=cy(3.4,3.4,ZN,{seg:6});put(g,n,0,by(y)-by(424.5),0);put(g,rg(2.6,1.3,1.6,NICK),0,by(y)-by(424.5),3.4);put(g,cy(1.3,.05,HOLE),0,by(y)-by(424.5),4.6)}return g};
at('loop',db(1),912,424.5);at('loop',db(0),1034,424.5);bt('LOOP',2.1,976,555);bt('THRU',2.1,976,581);
[1195,1380,1566,1751].forEach((x,i)=>{const q=X.xlr('f3'),sh=q.children[0];for(const c of sh.children.slice(-2)){c.scale.y*=.88;c.position.y*=.88;if(!c.position.y)c.position.y=.5*S}at('ic'+(i+1),q,x,449);bt(String(i+1),2.7,[1130,1315,1499,1685][i],547)});bt('2 WIRE INTERCOM',2.6,1472,580);X.path([[1200,558],[1220,580],[1332,580]].map(([x,y])=>[bx(x),by(y)]),.32);X.path([[1609,580],[1717,580],[1748,549]].map(([x,y])=>[bx(x),by(y)]),.32);
bt('Telex',3.9,1202,281,{w:800});bt('BTR-1',3.9,1366,281,{w:800});bt('TELEX COMMUNICATIONS, INC.',1.7,1293,312);bt('MADE IN U.S.A.',2.1,1574,284);bt('PATENT NO. 6,373,951 B1',1.7,1594,310);
{const g=new T.Group;put(g,cy(5.6,.5,ZN));const h=cy(5.2,2,NICK,{seg:6});put(g,h,0,0,.5);for(let i=0;i<5;i++)put(g,rg(i%2?4:4.25,3,.7,NICK),0,0,2.5+i*.7);put(g,cy(3,.1,HOLE),0,0,2.6);put(g,cy(1.05,3,NICK),0,0,2.6);at('dc',g,1910,488)}bt('12-15V AC/DC',1.6,1918,559);bt('1 AMP',1.6,1918,579);
const ants=()=>X.ant();for(const x of [419,1910]){const a=k.part('ants',ants(),{zoom:10,at:[0,1.8,1.1]});put(B,a,bx(x),by(353),1);k.extra('ants',a)}
X.done()}
const BTR1MODEL=(k,id)=>id=='t'?TRModel(k,'t1'):BTR1Model(k);
