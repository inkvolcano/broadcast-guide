/* Roland VC-50HD in 3D, millimetres, scale 1/20. Case 111 x 40 mm, 170 mm deep. Sizes and places: dimension drawing (page 31) and the straight drawings on pages 12, 13, 14 and 21 of the Owner's Manual. Colours: Roland's photos. */
function buildVC50(k){
 const K=SmallKit(k,1/20),{T,P,u,root,on,dk,HOLE,GLOSS,BLK,CHR,NI,NI2,SCR,fc,screw,sheet,tx,box,ln,dot,isign,bnc,fw,usbb,xlr,lamp,part,arcs,rb,cy,bx,rg,pl,put}=K;
 const ZF=85,F=fc('left',0,0,ZF),B=fc('right',0,0,-ZF),TP=fc('top',0,20,0),BT=fc('bottom',0,-20,0),L=fc('front',-55.5,0,0),R=fc('rear',55.5,0,0),LX=d=>ZF-d,RX=d=>d-ZF,TY=d=>d-ZF;
 const CASE=dk('#26292c',.5,.15),ALU=k.mat('#a5a19c',{metalness:.55,roughness:.42}),W='#dfe5e8',G='#434a50';
 const slot=(f,x,y,w,h)=>{const o=rb(w,h,.1,Math.min(w,h)/2,HOLE);put(f,o,x,y,.02);return o};
 /* case and the two end plates */
 put(F,rb(111,40,167,2.4,CASE,.15),0,0,-168.5);put(F,rb(111,40,1.5,2.6,ALU,.3),0,0,-1.5);
 {const g=new T.Group;g.add(rb(111,40,1.5,2.6,ALU,.3));for(const x of [-45,45]){put(g,cy(4.1,7.6,NI),x,0,1.4);for(let i=0;i<36;i++){const a=i/36*Math.PI*2,b=bx(.32,.32,6.4,NI2);b.rotation.z=a;put(g,b,x+Math.cos(a)*4.1,Math.sin(a)*4.1,1.7)}put(g,rb(7,1.2,.1,.2,HOLE),x,0,9.02)}put(B,g,0,0,-1.5);k.part('rear',g)}
 for(const x of [-34.1,34.1])for(const d of [29.3,139.4]){const g=new T.Group;g.add(cy(4,1.2,GLOSS));put(g,cy(3.9,.8,GLOSS,{top:2.2}),0,0,1.2);put(BT,g,x,-TY(d),0);k.part('feet',g)}
 /* handles: 4 mm bars, 28 mm high, 15 mm out */
 for(const x of [-48.4,48.4]){const r=2,h=12,p=[];p.push([-h,0],[-h,8]);for(let i=0;i<=8;i++){const a=Math.PI-i/8*Math.PI/2;p.push([-h+5+Math.cos(a)*5,8+Math.sin(a)*5])}for(let i=0;i<=8;i++){const a=Math.PI/2-i/8*Math.PI/2;p.push([h-5+Math.cos(a)*5,8+Math.sin(a)*5])}p.push([h,8],[h,0]);const c=new T.CatmullRomCurve3(p.map(([a,b])=>new T.Vector3(0,u(a),u(b))),false,'catmullrom',.1),g=new T.Group,m=k.mesh(new T.TubeGeometry(c,90,u(r),14),NI);g.add(m);put(F,g,x,.1,0);k.part('handles',g)}
 /* ---------- front, dots of the drawing on page 12 ---------- */
 const fx=p=>(p-794)/12.23,fy=p=>(554-p)/12.15;put(F,rb(87,31.9,.12,1,dk('#2b2e31',.55,.12)),0,0,0);
 sheet(F,110,39,.14,12.2,794,554,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,{c:W,...o});g.fillStyle=W;g.fillRect(288,485,1014,39);
  t('HD/SD-SDI',508,505,29,{c:G,w:194,b:700});g.strokeStyle=G;ln(g,5,353,505,403,505);ln(g,5,610,505,660,505);t('IEEE1394',830,505,29,{c:G,w:158,b:700});t('HDMI',1069,505,29,{c:G,w:90,b:700});
  const I='"Barlow",Arial';t('VC-50HD',1042,408,32,{w:192,i:1,b:700,f:I});t('Video Field Converter',1123,451,24,{w:354,i:1,b:700,f:I});g.fillStyle=W;box(g,1148,389,1210,425,8,1);box(g,1216,389,1302,425,8,1);t('SDI',1179,407,24,{c:G,w:48,b:700});t('1394',1259,407,24,{c:G,w:76,b:700});
  for(const [s,x,w] of [['IN',403,30],['OUT/THRU',610,158],['IN/OUT',818,110],['OUT',1069,56],['POWER',1240,106]])t(s,x,716,26,{w});g.fillStyle=W;isign(g,896,706,50)},W);
 for(const [id,x] of [['sdiin',402],['sdiout',610]]){part(F,id,bnc(13),fx(x),fy(604),0,{at:[0,0,u(12)]});screw(F,fx(x)+7.2,fy(554),2.1,.1)}
 {const g=new T.Group,c=fw();c.rotation.z=Math.PI/2;g.add(c);part(F,'fw',g,fx(831),fy(607),.12)}
 {const g=P.hdmi();part(F,'hdmi',g,fx(1069),fy(622),.12)}
 const g1=lamp(F,fx(402),fy(420),1.45,'#8b949a',l=>l.sdi,.12);k.part('lsdi',g1);const g2=lamp(F,fx(831),fy(420),1.45,'#8b949a',l=>l.fw,.12);k.part('lfw',g2);const g3=lamp(F,fx(1241),fy(625),1.45,'#8b949a',l=>l.pw,.12);k.part('lpw',g3);
 /* ---------- right side: USB, switches, power. Dots of the drawing on page 13 ---------- */
 const sd=p=>RX((p-115)/7.235),sy=p=>(321-p)/7.05,NW='#d8dfe3';
 sheet(R,166,38.6,.06,7.2,730,321,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,o),up=(x,y,d)=>{g.fillStyle=NW;box(g,x-4,y-8,x+4,y+8,1,1);g.fillStyle='#22272b';g.fillRect(x-2.6,d?y+1:y-6,5.2,5)};
  t('USB',270,229,12,{w:34});ln(g,2,246,269,294,269);dot(g,249,269,4.5);g.beginPath();g.moveTo(298,269);g.lineTo(289,264);g.lineTo(289,274);g.fill();ln(g,2,258,269,266,260,276,260);dot(g,278,260,3.4);ln(g,2,266,269,274,279,282,279);g.fillRect(281,275.5,7,7);
  ln(g,2.6,335,236,335,222,342,216,489,216);t('MODE',408,229,12,{w:50});
  for(const [x,d] of [[352,0],[428,1]]){g.fillStyle=NW;g.fillRect(x-1.4,309,2.8,14);g.beginPath();d?(g.moveTo(x-6,316),g.lineTo(x+6,316),g.lineTo(x,325)):(g.moveTo(x-6,316),g.lineTo(x+6,316),g.lineTo(x,307));g.fill();up(x+13,316,!d?1:0)}
  g.fillStyle=NW;t('OFF',390,316,10,{w:30});t('ON',461,316,10,{w:23});
  /* table */
  g.strokeStyle=g.fillStyle=NW;box(g,494,215,873,354,6,0,2.8);for(const y of [239,285,309,331])ln(g,2.2,494,y,873,y);ln(g,2.2,494,262,514,262);for(const x of [514,654,763])ln(g,2.2,x,215,x,354);ln(g,2.2,708,239,708,285);ln(g,2.2,817,239,817,285);
  [['1',227],['2',250],['3',274],['4',297],['5',320],['6',343]].forEach(([s,y])=>t(s,504,y,10));
  for(const [s,y] of [['Direction',227],['SDI Audio Ch Sel',262],['Codec Type',297],['MPEG-2 Preset',320],['Control',343]])t(s,520,y,10,{a:'left',b:600,f:'Barlow'});
  /* small switch signs: 0 = up (OFF), 1 = down (ON). The white part is the free half of the slot */
  const sg=(x,y,d)=>{g.fillStyle=NW;box(g,x-4.4,y-9,x+4.4,y+9,1.4,1);g.fillStyle='#22272b';g.fillRect(x-3,d?y-6.6:y+.6,6,6)},tt=(s,x,y,w)=>{g.fillStyle=NW;t(s,x,y,10,{a:'left',w,b:600,f:'Barlow'})};
  sg(663,227,0);tt('SDI ➜ 1394',673,227,80);sg(772,227,1);tt('1394 ➜ SDI',781,227,80);
  for(const [x,a,b,s] of [[663,0,0,'1 – 2'],[718,0,1,'3 – 4'],[772,1,0,'5 – 6'],[826,1,1,'7 – 8']]){sg(x,250,a);sg(x,274,b);tt(s,x+10,262,31)}
  sg(663,297,0);tt('HDV / DV',673,297,66);sg(772,297,1);tt('MPEG-2 TS',781,297,85);sg(663,320,0);sg(772,320,1);tt('35 Mbps',693,320,60);tt('50 Mbps',802,320,60);for(const [x,s] of [[683,'1'],[791,'2']]){g.fillStyle=NW;box(g,x-7,312,x+7,328,2,1);t(s,x,320,10,{c:'#22272b',b:700})}
  sg(663,343,0);tt('Local',673,343,39);sg(772,343,1);tt('Remote',781,343,57);
  g.strokeStyle=g.fillStyle=NW;t('POWER',980,357,13,{w:63});ln(g,2.4,1017,361,1037,361);g.beginPath();g.moveTo(1042,362);g.lineTo(1026,362);g.lineTo(1026,354);g.fill();
  t('DC IN',1164,229,12,{w:48});t('9-20V/2A',1164,420,13,{w:91});box(g,1254,275,1321,310,4,0,2.4);ln(g,2,1254,292.5,1321,292.5);ln(g,2,1299,275,1299,310);t('pin 1',1277,284,9,{w:32});t('pin 4',1277,301,9,{w:32});t('–',1310,284,9);t('+',1310,301,10);
  g.lineWidth=2.6;g.beginPath();g.arc(1287,341,26,0,7);g.stroke();for(const [x,y] of [[1272,341],[1279,354],[1295,352],[1303,338]]){g.lineWidth=2;g.beginPath();g.arc(x,y,4,0,7);g.stroke()}t('1',1254,342,9);t('2',1260,366,9);t('3',1311,365,9);t('4',1321,339,9)},NW,13);
 for(const [x,y] of [[162,248],[162,395],[1298,248],[1298,395],[406,286],[1019,286]])screw(R,sd(x),sy(y),2.1,.05,SCR);
 {const g=usbb();part(R,'usb',g,sd(270),sy(374),.05);screw(R,sd(270),sy(314),2.6,.05,SCR)}
 {const g=new T.Group,X=x=>(x-408)/7.235,Y=y=>(371-y)/7.05;g.add(rb(17.2,10.6,.9,.4,GLOSS));const c=document.createElement('canvas');c.width=344;c.height=212;const q=c.getContext('2d');q.fillStyle='#e8ecee';q.textAlign='center';q.font='600 34px Barlow,Arial';for(let i=0;i<6;i++)q.fillText(i+1,172+X(362+18.2*i)*20,145);q.font='600 32px Barlow,Arial';q.fillText('ON',244,192);q.fillRect(299,168,5,18);q.beginPath();q.moveTo(293,184);q.lineTo(310,184);q.lineTo(301.5,195);q.fill();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const o=flat2(t);put(g,o,0,0,.93);
  for(let i=0;i<6;i++){const w=new T.Group;w.add(rb(1.5,3.9,.1,.1,HOLE));const l=rb(1.3,1.7,1.3,.15,k.mat('#a85a10',{roughness:.5}));put(w,l,0,.95,0);put(g,w,X(362+18.2*i),1.9,.9);on.push((L,S)=>{l.position.y=u((S.dip||[])[i]?-.95:.95)})}
  part(R,'dip',g,sd(409),sy(372),.05,{at:[0,0,u(2)]})}
 function flat2(t){const o=K.flat(new T.PlaneGeometry(u(17.2),u(10.6)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));o.raycast=()=>{};return o}
 {const g=new T.Group;for(let i=0;i<9;i++)put(g,rb(2.1,6.2,.1,1.05,HOLE),(-4+i)*5.98,0,0);part(R,'intake',g,sd(683),sy(387),.05)}
 {const g=new T.Group,l=new T.Group;g.add(rb(12.2,5,.12,2.4,HOLE));l.add(rb(8.2,4.3,1.2,.6,BLK,.2));for(let i=0;i<5;i++)put(l,bx(.5,3.9,.5,GLOSS),-2.6+i*1.3,0,1.2);put(g,l,-1.7,0,.1);part(R,'power',g,sd(993),sy(393),.05,{at:[0,0,u(2)]});on.push((L,S)=>{l.position.x=u(S.hold?1.7:-1.7)})}
 {const g=xlr(1,[[-4.1,0],[-2.1,-4],[2.9,-3],[3.9,1.4]],11.1);part(R,'dc',g,sd(1165),sy(324),.05,{at:[0,0,u(4)]});screw(R,sd(1093),sy(255),2.7,.05,SCR);screw(R,sd(1236),sy(393),2.7,.05,SCR)}
 /* ---------- left side: fan and lock. Dots of the drawing on page 14 (170 mm = 1300 dots, front on the right) ---------- */
 const ld=p=>LX((1402-p)/7.647),ly=p=>(220-p)/7.75;
 {const g=arcs(11.9,7.4,3.1);part(L,'fan',g,ld(932),ly(224),.05,{at:[u(9),0,0]})}
 {const g=new T.Group;g.add(rb(3.1,7,.1,1.5,HOLE));part(L,'lock',g,ld(267),ly(166),.05)}
 for(const [x,y] of [[152,138],[152,300],[1352,138],[1352,300],[401,180],[1126,180]])screw(L,ld(x),ly(y),2.1,.05,SCR);
 sheet(L,166,38,.06,7.65,752,220,g=>{const t=(s,x,y,h,w)=>tx(g,s,x,y,h,{a:'left',w});t('MODEL : VC-50HD',273,289,14,139);t('MADE IN JAPAN',273,311,12,119);t('Roland Corporation',273,329,12,184)},NW,10);
 /* ---------- top: screws, earth, printing ---------- */
 for(const [x,d] of [[-45.4,42.3],[45.4,42.3],[-45.4,127.4]])screw(TP,x,TY(d),2.9,0,NI);
 {const g=new T.Group;g.add(cy(2.9,.4,NI));put(g,cy(2.8,.7,NI,{top:1.6}),0,0,.4);for(const w of [[3,.8],[.8,3]])put(g,bx(w[0],w[1],.1,HOLE),0,0,1.06);part(TP,'gnd',g,45.4,TY(127.4))}
 sheet(TP,109,166,.05,10,0,0,g=>{const X=v=>v*10,Y=d=>(ZF-d)*-1*-10,y=d=>(ZF-d)*10,t=(s,x,d,h,o)=>tx(g,s,X(x),y(d),h*10,o);
  for(const d of [4.1,18.6])ln(g,2.6,X(-42.5),y(d),X(42.5),y(d));t('HD/SD-SDI',-34,11.4,1.9,{w:128,b:700});
  const ar=(x0,d0,x1,d1,a,b)=>{ln(g,2.6,X(x0),y(d0),X(x1),y(d1));for(const [q,x,s] of [[a,x0,1],[b,x1,-1]])if(q){const dd=x==x0?d0:d1;g.beginPath();g.moveTo(X(x),y(dd));g.lineTo(X(x+1.5*s),y(dd+.6));g.lineTo(X(x+1.5*s),y(dd-.6));g.fill()}};
  ar(-26.8,11.4,-20.8,11.4,1,1);box(g,X(-19.9),y(17),X(9.1),y(5.8),14,0,3);for(const q of [-17.6,6.8])box(g,X(q-.9),y(15.4),X(q+.9),y(7.4),8,0,2.6);box(g,X(-15.6),y(15.9),X(4.8),y(6.9),4,0,2.6);g.fillRect(X(-14.9),y(13.6),190,8);for(const q of [-12.6,-8.2]){g.beginPath();g.arc(X(q),y(9.8),13,0,7);g.lineWidth=2.6;g.stroke()}box(g,X(-5.4),y(11),X(-1.9),y(8.6),6,0,2.6);box(g,X(-.4),y(11),X(3.7),y(8.6),6,0,2.6);
  ar(9.9,13,12.4,13,1,0);ln(g,2.6,X(12.4),y(13),X(14.2),y(16));ar(14.2,16,17,16,0,1);ar(12.4,13,17,13,0,1);ar(9.9,9.6,12.4,9.6,1,0);ln(g,2.6,X(12.4),y(9.6),X(14.2),y(7));ar(12.4,10,17,10,0,1);ar(14.2,7,17,7,0,1);
  for(const [s,d,w] of [['DV',16,0],['HDV',13,0],['35 Mbps MPEG-2 TS',10,226],['50 Mbps MPEG-2 TS',7,226]])t(s,17.8,d,1.7,{a:'left',b:700,...(w?{w}:{})});
  /* earth sign and BATTERY at the rear edge */
  const ex=X(45.4),ey=y(132.6);ln(g,3,ex,ey+22,ex,ey);ln(g,3,ex-22,ey,ex+22,ey);for(const q of [-18,0,18])ln(g,3,ex+q,ey,ex+q-8,ey-14);
  g.save();g.translate(0,y(165.5));g.rotate(Math.PI);tx(g,'BATTERY',0,0,19,{w:130});g.strokeStyle=NW;ln(g,2.6,-85,16,-85,-14,-78,-20,78,-20,85,-14,85,16);g.beginPath();g.moveTo(-12,-21);g.lineTo(12,-21);g.lineTo(0,-32);g.fill();g.restore()},NW,10);
 K.done();
}
