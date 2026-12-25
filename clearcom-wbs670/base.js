/* 3D model of the Clear-Com WBS-680 (two = true) and WBS-670 base stations. Every position is read from figures 1 and 3 of the manuals:
   the front drawing is scaled to 482.6 mm, the rear drawing to the 438 mm of the case. Colours from Clear-Com's brochure photo and dealer photos. Needs BTRKit and BTRLCD. */
function WBSModel(k,two){
const X=BTRKit(k),{T,S,P,F,B,m,bb,HOLE,KEY}=X,{put,cy,rg,rb}=P;
/* front: x, y as read from the enlarged drawing, left and right half */
const L=(a,b)=>[(a-1997.5)/7.967,(260-b)/7.967],R=(a,b)=>L(a+2000,b-532),px=v=>v/7.967;
/* text: slanted, cap height c mm, squeezed to w mm */
const cap=(t,p,c,w,o={})=>{const q=X.tx(t,c/.72,p[0],p[1],{w:700,...o});q.geometry=q.geometry.clone();if(o.sl!==0)q.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));if(w){q.geometry.computeBoundingBox();const b=q.geometry.boundingBox;q.scale.x*=w*S/(b.max.x-b.min.x)}return q};
const path=(l,w=.4)=>X.path(l,w);
const VX=v=>(v-1998)/8.776,slot=(a,b,y)=>[(VX(a+2000)+VX(b+2000))/2,(831-y)/8.776,(b-a)/8.776];
X.chassis([[905,1123,685],[905,1123,702],[905,1123,718],[1138,1357,685],[1385,1604,685],[1619,1838,685],[1619,1838,702],[1619,1838,718]].map(a=>slot(...a)).map(([x,y,w])=>X.rr(x,y,w,1.1,.5,3)));
/* screws in the lid, front and back row, from the photos */
{const g=new T.Group;g.rotation.x=-Math.PI/2;for(const z of [-10,-319])for(const x of [-205,-48,51,205])X.phil(g,x,-z,0,2.3,m('#2b2c2e',.5));put(X.root,g,0,20.5,0)}
const [a0,t0]=L(543,120),[a1,b1]=L(2015,397),[c0]=R(112,652),[c1]=R(1454,929);
X.front([[a0,a1,b1,t0],[c0,c1,b1,t0]],[],[L(286,139),L(290,390),R(64,670),R(64,910),R(1709,672),R(1705,923)]);
X.on(F,0);{const [x,y]=L(400,260);X.put('pwr',X.rocker(),x,y,{zoom:5})}
{const [x,y]=R(1569,795),g=new T.Group;g.add(P.holed(P.shape(X.rr(0,0,24.2,37,2.6,6)),[X.circ(0,0,10.9).reverse()],.9,KEY,.25));put(g,X.shell('m4'),0,0,.1);X.phil(g,-8.6,11,.9,1.7);X.phil(g,8.6,-12.4,.9,1.7);X.put('hset',g,x,y,{zoom:5})}
/* left window */
X.on(F,X.WZ);const btn=(id,p,o)=>X.btn(id,p[0],p[1],{r:2.55,h:2.2,...o});
btn('menu',L(630,197));btn('set',L(630,320));btn('up',L(1411,197));btn('down',L(1411,320));
{const g=new T.Group,[x,y]=L(1022.5,266);put(g,bb(61.8,19.4,.1,m('#0b0c0c',.6)),0,0,0);const s=k.screen(60.5*S,18.2*S,1100,(c,a,b,st)=>BTRLCD.draw(c,a,b,(st&&st.lcd)||BTR7_START));put(g,s,0,0,.16);X.put('lcd',g,x,y,{zoom:7})}
cap('Menu',L(627,157),1.7,6.4);cap('Set',L(627,358),1.7,4);cap('SCAN',L(685,253),2.9,10.8);cap(two?'WBS-680':'WBS-670',L(1027,160),4.1,27.7,{w:900});cap('Up',L(1413,157),1.7,3.4);cap('Down',L(1409,360),1.7,6.6);cap('Copy',L(1021,370),1.7,6.3);cap('Clear-Com',L(1732,160),5,24.2,{w:900});
path([L(657,198),L(684,198),L(684,236)]);path([L(657,320),L(684,320),L(684,279)]);path([L(650,336),L(682,336),L(682,370),L(987,370)]);path([L(1056,370),L(1353,370),L(1353,332),L(1390,332)]);
for(const [y,s] of [[195,1],[325,-1]]){const [x,q]=L(1456,y),a=k.mesh(new T.ShapeGeometry(P.shape(s>0?[[-2.1,-2.3],[0,-1.2],[2.1,-2.3],[0,2.4]]:[[2.1,2.3],[0,1.2],[-2.1,2.3],[0,-2.4]])),P.ink('#eceeee'));put(F,P.flat(a),x,q,X.WZ+.1)}
[1590,1680,1770,1859].forEach((x,i)=>{const p=L(x,228);X.led('psc','p'+(i+1),p[0],p[1]);btn('psc',L(x,320));cap(String(i+1),L(x+2,270),2.2,1.6)});cap('BELTPACK CONNECT',L(1734,367),2.3,30.1);
/* right window */
const led=(id,key,p)=>X.led(id,key,...p),trim=(id,p,a)=>X.trim(id,p[0],p[1],{a});
const ic=(id,d,t,w)=>{const Q=(a,b)=>R(a+d,b);trim(id+'in',Q(230,719),-.75);trim(id+'out',Q(230,852),-.75);led(id+'sel',id+'2',Q(333,719));led(id+'sel',id+'4',Q(333,781));btn(id+'sel',Q(333,853));cap('In',Q(229,758),1.7,2.1);cap('Out',Q(227,811),1.7,4.2);cap('2-Wire',Q(396,719),1.8,7.5);cap('4-Wire',Q(395,781),1.8,7.5);cap('Select',Q(393,853),1.7,7.3);cap(t,Q(299,900),2.4,w);path([Q(311,719),Q(285,719),Q(285,853),Q(311,853)]);path([Q(285,783),Q(311,783)])};
if(two){ic('a',0,'INTERCOM A',20);ic('b',282,'INTERCOM B',20.3)}else ic('a',282,'INTERCOM',17.3);
trim('auxin',R(794,719),-.75);trim('auxout',R(794,852),-.75);led('auxsel','aux',R(896,718));btn('auxsel',R(896,852));cap('In',R(792,758),1.7,2.1);cap('Out',R(790,814),1.7,4.2);cap(two?'On/off':'On/Off',R(952,851),1.7,7.3);cap('AUXILIARY',R(848,902),2.4,17.3);path([R(897,740),R(897,830)]);
trim('vol',R(1203,698),-.65);cap('Volume',R(1198,730),1.7,8.8);
if(two){led('hsel','ha',R(1203,769));led('hsel','hb',R(1203,820));btn('hsel',R(1203,882));cap('A',R(1240,772),1.8,1.7);cap('B',R(1242,819),1.8,1.7);cap('SELECT',R(1129,893),2.2,9.8);path([R(1181,771),R(1129,771),R(1129,879)]);path([R(1129,823),R(1181,823)])}
led('om','talk',R(1357,698));{const g=new T.Group;put(g,cy(1.6,.05,HOLE),0,0,.02);put(g,rg(1.5,1.1,.4,X.ZN),0,0,0);put(g,cy(1.1,.25,X.ZN),0,0,0);put(g,bb(1.8,.35,.05,HOLE),0,0,.26);X.put('mic',g,...R(1356,759),{turn:1})}cap('Gain',R(1358,784),1.7,5.4);
btn('talk',R(1357,852),{r:5.6,h:3,part:{zoom:5}});cap('TALK',R(1284,895),2.2,6.4);path([R(1332,699),R(1293,699),R(1293,878)]);
/* ---------- back ---------- */
X.ink('#e6e8e8');X.on(B,0);const l=(a,b)=>[(a-1998)/8.776,(276-b)/8.776],r=(a,b)=>l(a+2000,b-555),port=(id,g,p,z)=>X.put(id,g,p[0],p[1],{zoom:z||5}),t=(s,p,c,w)=>cap(s,p,c,w,{sl:0});
port('antrx',X.tnc(),l(186,240));port('anttx',X.tnc(),r(1811,796));for(const p of [l(313,180),r(1687,771)])put(B,P.flat(cy(2.2,.1,m('#c9cacb',.6))),p[0],p[1],.02);for(const p of [r(1052,843),r(1690,843)])X.phil(B,p[0],p[1],0,1.9);
t('RECEIVE',l(198,145),2.7,16);t('TRANSMIT',l(404,231),2.7,17.7);t('POWER',l(383,265),2.7,13);t('TRANSMIT',r(1777,908),2.7,17.7);
path([l(310,228),l(292,228),l(267,300)],.35);{const a=k.mesh(new T.ShapeGeometry(P.shape([l(252,285),l(288,297),l(259,324)])),P.ink('#e6e8e8'));a.material.side=T.DoubleSide;put(B,P.flat(a),0,0,.1)}
{const g=new T.Group;put(g,bb(10,9.4,.1,m('#d6d4cc',.6)),0,0,.02);for(const y of [2.35,-2.35]){put(g,bb(7.2,3.1,.05,HOLE),0,y,.12);put(g,bb(3,2.7,1.1,KEY),-2,y,.15)}port('txsw',g,l(214,369),4)}
t('HIGH',l(140,345),2,6.4);t('NORM',l(296,345),2,7.8);t('ON',l(150,397),2,3.7);t('OFF',l(283,397),2,5.1);
{const g=new T.Group;put(g,bb(10.4,6.4,.05,HOLE),0,0,.02);put(g,bb(5.4,6,1.6,KEY),2.4,0,.05);for(let i=0;i<6;i++)put(g,bb(.35,6,.25,m('#26282a')),.4+i*.85,0,1.6);port('ic',g,l(404,337),4)}t('I/C',l(490,338),3.2,5.1);t('RTS',l(414,387),1.6,4.2);t('TELEX',l(373,407),1.6,6.6);t('CLEAR-COM',l(478,407),1.6,12.6);path([l(361,368),l(361,397)],.25);path([l(449,370),l(449,383),l(469,383),l(469,397)],.25);
if(two){t('WBS-680',l(550,140),2.4,12);t('FCC ID: B5DM514',l(550,168),2.2,23.4);t('CANADA 1321231218A',l(550,196),2.1,30);t('BASE STATION',l(643,241),1.9,17.6);t('LINK',l(643,265),1.9,5.6);t('RELAY',l(826,280),1.9,8);t('CONTACT',l(826,304),1.9,11.5);port('link',X.rj(14.8,8),l(637,346));port('relay',X.relay(),l(819,368));cap('Clear-Com',r(1110,906),5.4,23.6,{w:900});cap('Intercom Systems',r(1106,949),2.4,22.3,{w:500});t('MADE IN USA',r(1799,966),2,18.3)}
else{const q=(a,b)=>[(a-997.5)/3.801,(925-b)/3.801];t('WBS-670',q(555,870),2.8,20);t('FCC ID:  B5DM516',q(558,886),2.2,30);t('CANADA 1321231218A',q(558,901),2.2,37);cap('Clear-Com',q(556,929),6.6,31,{w:900});cap('Intercom Systems',q(553,952),2.6,29,{w:500});t('MADE IN U.S.A.',q(555,974),2.2,25.6);
 /* sticker as on the unit in the dealer photo */
 const g=new T.Group;g.add(rb(35.5,23,.12,1.6,m('#e9e9e6',.7)));const s=X.lift(k.mesh(new T.PlaneGeometry(35*S,22.4*S),P.ink('#e9e9e6')));put(g,s,0,0,.14);[['B4 Band',6.6],['Tx: 536.1-553.9 MHz',2.4],['Rx: 668.1-685.9 MHz',-1.8],['Modulation: F3E',-6]].forEach(([w,y])=>{const e=X.lift(P.text(w,2.7,{color:'#141414',w:700,align:'left'}));put(g,e,-15.6,y,.18)});port('label',g,[-72.3,.4])}
const jack=()=>{const g=X.rj(14.6,8);g.rotation.z=Math.PI;return g};
const int=(id,d,L)=>{const Q=(a,b)=>l(a+d,b);port(id+'xlr',X.xlr('m3'),Q(1023,301));port(id+'xlr',X.xlr('f3'),Q(1264,301));port(id+'4w',jack(),Q(1463,346));t('INTERCOM'+L,Q(1223,149),3,L?26:19.6);t('2-WIRE',Q(1141,184),2.4,12);t('4-WIRE',Q(1462,253),2,9.7);[...'LOOP'].forEach((c,i)=>t(c,Q(1152,226+i*21),1.9));[...'THRU'].forEach((c,i)=>t(c,Q(1152,325+i*21),1.9));path([Q(924,191),Q(924,146),Q(1089,146)]);path([Q(1343,146),Q(1537,146),Q(1537,267)]);path([Q(1024,196),Q(1024,178),Q(1070,178)],.35);path([Q(1195,180),Q(1214,180)],.35)};
if(two){int('a',0,' A');int('b',668,' B')}else int('a',668,'');
port('auxi',X.xlr('f3'),r(351,857));port('auxo',X.xlr('m3'),r(591,857));t('AUXILIARY AUDIO',r(470,706),3,36.6);t('INPUT',r(358,974),2,8.3);t('OUTPUT',r(600,974),2,11.3);path([r(250,748),r(250,700),r(288,700)]);path([r(637,700),r(682,700),r(682,787)]);
if(two){port('sa',X.xlr('m3'),r(877,857));t('OUTPUT',r(884,974),2,11.3);t('STAGE ANNOUNCE',r(930,751),1.9,22.7)}
port('ac',X.iec(),r(1372,852));t('100-240 VAC 50-60 Hz',r(1374,739),2,28.6);t('POWER',r(1378,972),2,10.3);
for(const [p,w] of [[l(186,240),150],[r(1811,796),216]]){const a=k.part('ants',X.ant(w),{zoom:9,at:[0,2.6,1]});put(B,a,p[0],p[1],1);k.extra('ants',a)}
X.done()}
