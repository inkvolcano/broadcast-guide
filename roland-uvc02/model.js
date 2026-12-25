/* Roland UVC-02 in 3D, millimetres, scale 1/14. 124 x 117 x 52 mm (specifications in the Owner's Manual). There is no dimension drawing: all places and shapes were measured in Roland's straight photos of the top, the rear and both sides. d = distance from the front, h = height above the bottom plate. */
function usb3b(K){/* USB 3.0 type B socket, dots of Roland's photo, 16.2 dots = 1 mm */
 const {T,P,HOLE,rb,bx,pl,put,NI}=K,k=K.k||{},g=new T.Group,q=16.2,X=x=>(x-1091)/q,Y=y=>(195-y)/q,m=K.blue,m2=K.blue2;
 g.add(P.holed(P.shape(P.rr(12.3,12.6,.35)),[P.rr(11.3,11.6,.25).reverse()],.9,NI,.08));g.add(pl(P.rr(11.4,11.7,.2),.05,HOLE));
 const cav=[[1022,277],[1161,277],[1161,165],[1140,143],[1140,112],[1042,112],[1042,143],[1022,165]].map(([x,y])=>[X(x),Y(y)]);
 g.add(P.holed(P.shape(P.rr(10.6,11.2,.3)),[cav.slice().reverse()],.7,m,.05));g.add(pl(cav,.1,m2));put(g,bx(5.7,3.3,.6,m),0,Y(209),.1);put(g,bx(5.6,1.5,.6,m),0,Y(127),.1);for(const x of [-1.15,1.15])for(const y of [168,248])put(g,bx(1,1.2,.1,HOLE),x,Y(y),.12);return g}
function buildUVC2(k){
 const K=SmallKit(k,1/14);K.blue=K.dk('#0a5ec0',.5,.1);K.blue2=K.dk('#083c78',.6,.05);
 const {T,P,u,root,on,col,ink,flat,dk,HOLE,GLOSS,BLK,NI,fc,sheet,tx,box,ln,dot,lamp,part,rb,cy,bx,rg,pl,put}=K,W='#c6cacb',OR='#f08a1c',CS=dk('#131416',.62,.12),IN=dk('#0f1012',.62,.12),RUB=dk('#0b0b0c',.9,.03);
 const Y0=19,ZD=d=>58.5-d,Yh=h=>h-Y0,SL=Math.atan((34.7-27.7)/(100-1.8));
 const L=fc('front',0,0,0);/* normal to the left, so x of a drawing here = +z */
 /* base with its two side plates, 121.5 mm wide */
 {const o=[[116.8,0],[11.4,0],[2.3,7],[1.4,26.6],[100,33.4],[113.6,28.6],[115,27]].map(([d,h])=>[ZD(d),Yh(h)]);const m=pl(o,121.5,IN,.25);put(L,m,0,0,-60.75)}
 /* cover: 1.1 mm sheet from low on the front, over the top, to the rear edge. 124 mm wide */
 {const A=[[1.7,7.7],[.6,26.4]],t=1.15,c=[];for(let i=0;i<=6;i++){const a=Math.PI-(Math.PI/2-SL)*i/6;c.push([2.05+Math.cos(a)*1.45,26.35+Math.sin(a)*1.45])}const out=[A[0],...c,[100,34.8],[113.9,29.6]],inn=[[113.5,28.5],[99.9,33.55],[2.2,26.65],[1.7+t,7.7]],o=[...out,...inn].map(([d,h])=>[ZD(d),Yh(h)]);const m=pl(o.reverse(),124,CS);put(L,m,0,0,-62)}
 /* screws: black domes with a cross */
 const scr=(f,x,y,r=3,h=1.5,z=0)=>{const g=new T.Group;g.add(cy(r,.4,GLOSS));put(g,cy(r*.98,h-.4,GLOSS,{top:r*.62}),0,0,.4);for(const [w,l] of [[r*1.05,r*.27],[r*.27,r*1.05]])put(g,bx(w,l,.1,HOLE),0,0,h);put(f,g,x,y,z)};
 /* flat screws of the top, in a round recess */
 const scr2=(f,x,y)=>{const g=new T.Group;put(g,rg(3.2,2.9,.1,HOLE));g.add(cy(2.9,.12,GLOSS));const c=new T.Group;for(const [w,l] of [[3.4,1],[1,3.4]])put(c,bx(w,l,.1,HOLE),0,0,.1);c.rotation.z=.5;g.add(c);put(f,g,x,y,0)};
 for(const x of [-53,53])scr(fc('left',x,Yh(12.3),ZD(1.35)),0,0);
 for(const x of [-47,47])for(const d of [25.8,104.4]){const g=cy(5.9,3.5,RUB);put(fc('bottom',x,-Y0,ZD(d)),g,0,0,0)}
 for(const s of ['front','rear'])for(const h of [20.8,6.7]){const f=fc(s,s=='front'?-60.75:60.75,Yh(h),ZD(114.6));put(f,rb(2.4,1.5,.1,.7,HOLE),0,0,.03)}
 /* ---------- top, dots of the photo: 9.03 = 1 mm ---------- */
 const D0=50.9,tp=fc('top',0,Yh(34.8-(100-D0)*Math.tan(SL)),ZD(D0)),TP=new T.Group;TP.rotation.x=SL;tp.add(TP);
 const X=x=>(x-565)/9.03,Y=y=>((1035-y)/8.95+.6-D0)*1.0025;
 for(const [x,y] of [[67,201],[1063,201],[65,881],[1065,881]])scr2(TP,X(x),Y(y));
 const ym=Y(0),cx=565,cy0=1035-(D0-.6)*8.95;
 sheet(TP,120,96,.05,9.0,565,cy0,g=>{const F='"Barlow"',t=(s,x,y,h,w,o)=>tx(g,s,x,y,h,{c:W,f:F,b:600,w,...o});
  t('MONITOR OUT',871,192,18,162);t('UVC-02',1015,376,27,131,{b:600});t('WEB PRESENTATION DOCK',916,412,18,332);t('POWER',177,392,18,81);g.fillStyle=OR;g.fillRect(50,433.5,1032,5);
  for(const [s,x,w] of [['HDMI',158,62],['AUX',362,48],['MIC',567,43],['H.MIC',771,67],['PHONES',974,91]])t(s,x,619,18,w);t('PHANTOM',603,662,18,116);t('+48V',574,684,18,60);t('SETUP',157,774,18,69);t('EFFECT',361,774,18,77);t('A1',770,773,18,26,{c:OR,b:600});t('A2',975,773,18,29,{c:OR,b:600});t('AUDIO OUT',259,985,18,129);t('TALK',566,985,18,56);t('VIDEO OUT',873,985,18,124);
  /* headset sign */g.strokeStyle=g.fillStyle=W;g.lineWidth=2.2;g.beginPath();g.moveTo(853,476);g.bezierCurveTo(853,452,892,452,892,476);g.stroke();for(const x of [853,892]){g.beginPath();g.roundRect(x-4,474,8,17,3);g.stroke()}g.beginPath();g.moveTo(853,492);g.quadraticCurveTo(853,501,868,501);g.stroke();g.beginPath();g.arc(872,501,3.4,0,7);g.stroke();ln(g,2,845,527,900,527)},W,12);
 /* MIC: XLR with two screws */
 {const g=new T.Group;g.add(cy(11.9,1.7,BLK));put(g,rg(11.9,9.2,.7,BLK),0,0,1.7);put(g,cy(9.2,.1,HOLE),0,0,1.7);put(g,cy(7.9,.35,dk('#1a1b1c',.7,.06)),0,0,1.75);for(const [x,y] of [[528,283],[602,283],[565,319]])put(g,cy(1.55,.1,HOLE),(x-565)/9.03,(284-y)/9.03,2.12);put(g,cy(.45,.1,k.mat('#4a4c4e')),(516-565)/9.03,(284-232)/9.03,2.1);part(TP,'mic',g,X(565),Y(284));scr(TP,X(479),Y(172),3,1.9);scr(TP,X(652),Y(390),3,1.9)}
 /* knobs, 14 mm high. The line points down left at the lowest position */
 const knob=(id,x,y,key)=>{const g=new T.Group,n=new T.Group;g.add(rg(8,6.4,.35,BLK));put(g,cy(6.45,.05,HOLE));n.add(cy(5.75,13.6,dk('#17181a',.45,.16),{top:4.75}));put(n,cy(4.75,.4,dk('#222427',.5,.14),{top:4.4}),0,0,13.6);const w=flat(new T.BoxGeometry(u(.75),u(3.1),u(.1)),ink('#dfe2e2'));put(n,w,0,3.1,14.02);const s=flat(new T.BoxGeometry(u(.75),u(.12),u(13.5)),ink('#dfe2e2'));s.position.set(0,u(5.29),u(6.85));s.rotation.x=Math.atan(1/13.6);n.add(s);put(g,n,0,0,.2);on.push((L,S)=>{n.rotation.z=-((S.k?.[key]??0)*300-150)*Math.PI/180});part(TP,id,g,X(x),Y(y))};
 knob('kmon',873,283,'mon');[['khdmi',157,'hdmi'],['kaux',362,'aux'],['kmic',565,'mic'],['khmic',769,'hmic'],['kph',973,'ph']].forEach(([i,x,q])=>knob(i,x,527,q));
 /* lights */
 {const g=new T.Group;g.add(rg(2.7,1.95,.5,BLK));lamp(g,0,0,1.9,'#2c3a30',L=>L.pw,.1,0);part(TP,'lpw',g,X(104),Y(392))}
 for(const [i,x,y] of [['hdmi',103,618],['aux',307,618],['mic',511,618],['hmic',715,618],['phantom',511,672]]){const l=lamp(TP,X(x),Y(y),1.35,'#2b2f30',L=>L[i],0,0);k.part('l'+i,l)}
 /* square buttons: black frame, clear cap with a lit rim, dark middle */
 const sq=(id,x,key,off,draw)=>{const g=new T.Group;g.add(rb(11.6,11.6,.7,2.3,BLK));put(g,rb(9.6,9.6,.05,1.4,HOLE),0,0,.7);const m=ink(off),c=flat(new T.ExtrudeGeometry(P.shape(P.rr(8.9,8.9,1.1)),{depth:u(2.3),bevelEnabled:false}),m);put(g,c,0,0,0);put(g,rb(6.3,6.3,.1,.5,dk('#202224',.5,.12)),0,0,2.3);
  if(draw){const s=pl(draw,.05,ink('#c2c6c7'));s.userData.ink=1;put(g,s,0,0,2.42)}on.push(L=>m.color.copy(col(L[key]||off)));part(TP,id,g,X(x),Y(699),0,{at:[0,0,u(2.4)]})};
 sq('setup',157,'setup','#3b4240');sq('effect',361,'effect','#3b4240');sq('a1',770,'a1','#a9adae',[[-1.5,0],[1.5,-1.6],[1.5,1.6]]);sq('a2',974,'a2','#a9adae',[[1.5,0],[-1.5,1.6],[-1.5,-1.6]]);
 /* round buttons with a lit ring and sign */
 const icon=(kind,s)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.translate(128,128);g.scale(s,s);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=4.6;g.lineCap=g.lineJoin='round';
  if(kind=='talk'){g.beginPath();g.roundRect(-17,-44,34,60,17);g.stroke();g.beginPath();g.arc(0,-1,31,0,Math.PI);g.stroke();ln(g,4.6,0,30,0,46);ln(g,4.6,-26,46,26,46)}
  if(kind=='audio'){g.beginPath();g.ellipse(-15,19,11,8,-.4,0,7);g.fill();g.beginPath();g.ellipse(17,15,11,8,-.4,0,7);g.fill();ln(g,5,-6,17,-6,-20);ln(g,5,26,13,26,-26);ln(g,11,-4,-16,24,-22)}
  if(kind=='video'){g.beginPath();g.roundRect(-32,-27,64,42,3);g.stroke();ln(g,9,-10,20,10,20);ln(g,5,-21,25,21,25)}const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
 const rd=(id,x,y,R,r,key,kind,s)=>{const g=new T.Group;g.add(rg(R,r+.35,1.5,BLK));put(g,cy(r+.4,.05,HOLE));const m=ink('#444'),c=cy(r,2.5,dk('#1c1d1f',.5,.12));g.add(c);const ring=rg(r,r-.75,.35,m);ring.traverse(o=>{o.userData.ink=1});put(g,ring,0,0,2.4);const im=new T.MeshBasicMaterial({map:icon(kind,s),transparent:true,depthWrite:false,toneMapped:false}),i=flat(new T.PlaneGeometry(u(256/9.03),u(256/9.03)),im);i.raycast=()=>{};put(g,i,0,0,2.56);on.push(L=>{const v=col(L[key]||'#4a4d4f');m.color.copy(v);im.color.copy(v)});part(TP,id,g,X(x),Y(y),0,{at:[0,0,u(2.6)]})};
 rd('audio',259,880,9.1,7.6,'audio','audio',1);rd('talk',566,850,12.6,11,'talk','talk',1);rd('video',873,880,9.1,7.6,'video','video',1);
 /* ---------- rear, dots of the photo: 12.85 = 1 mm, bottom edge at 607 ---------- */
 const bk=fc('right',0,Yh(14),ZD(115.95)),B=new T.Group;B.rotation.x=-.068;bk.add(B);const bX=x=>(x-792)/12.85,bY=y=>(607-y)/12.85-14;
 for(const [x,y] of [[104,299],[1050,318],[1480,300]])scr(B,bX(x),bY(y),3.1,1.6);
 sheet(B,118,27,.06,12.85,792,427,g=>{const t=(s,x,y,h,w,o)=>tx(g,s,x,y,h,{c:W,f:'"Barlow"',b:600,w,...o});t('CAN ICES-003 (B)/NMB-003 (B)',770,290,18,412,{b:600});t('Patent: roland.cm/patents',803,328,18,346,{b:600});g.fillStyle=W;g.fillRect(731,346,245,3);t('MONITOR',407,522,20,152);t('OUT',407,553,20,66);t('AUX IN',587,522,20,108);t('ON',729,488,20,42);t('OFF',860,488,20,53);dot(g,776,489,6);dot(g,809,489,6);t('PHANTOM',792,522,20,163);t('+48V',791,553,20,82);t('HDMI IN',1049,522,20,127);t('USB STREAM',1306,522,20,200);t('MADE IN TAIWAN',1423,561,18,231,{b:600});
  g.strokeStyle=W;g.lineWidth=2.8;g.beginPath();g.moveTo(202,528);g.bezierCurveTo(202,498,252,498,252,528);g.stroke();for(const x of [202,252]){g.beginPath();g.roundRect(x-5,526,9,20,4);g.stroke()}g.beginPath();g.moveTo(202,547);g.quadraticCurveTo(202,559,222,559);g.stroke();g.beginPath();g.arc(228,559,4,0,7);g.stroke()},W,14);
 const jack=(id,x,gold)=>{const g=new T.Group;g.add(rg(3,1.95,.5,GLOSS));put(g,rg(2.6,1.85,.9,gold?k.mat('#d9b45a',{metalness:.8,roughness:.35}):GLOSS));put(g,cy(1.86,.06,HOLE),0,0,.05);part(B,id,g,bX(x),bY(450))};jack('head',227,1);jack('mono',407);jack('aux',587);
 {const g=new T.Group,l=new T.Group;g.add(rb(5.2,3,.12,.2,HOLE));l.add(rb(2.5,2.5,.7,.1,GLOSS));for(let i=0;i<4;i++)put(l,bx(.22,2.4,.15,BLK),-.85+i*.56,0,.7);put(g,l,1.2,0,.05);on.push((L,S)=>{l.position.x=u(S.ph?-1.2:1.2)});part(B,'phsw',g,bX(792),bY(443),.05,{at:[0,0,u(1)]})}
 {const o=(a,b,c)=>[[-a,b],[a,b],[a,-b+c+1.2],[a-c*.7,-b+c*.55],[a-c*1.45,-b],[-a+c*1.45,-b],[-a+c*.7,-b+c*.55],[-a,-b+c+1.2]],g=new T.Group;g.add(pl(o(7.9,3.2,1.5),.05,HOLE));g.add(P.holed(P.shape(o(7.7,3,1.45)),[o(7.2,2.5,1.3).reverse()],.7,k.mat('#b9b5ac',{metalness:.85,roughness:.32}),.1));g.add(pl(o(7.25,2.55,1.3),.1,HOLE));put(g,bx(10.6,.7,.6,k.mat('#6d6f70',{roughness:.5})),0,.05,.1);for(const x of [-2.5,2.5])put(g,bx(1.6,.4,.5,NI),x,-2.1,.1);part(B,'hdmi',g,bX(1049),bY(434),.03)}
 {const g=usb3b(K);part(B,'usb',g,bX(1306),bY(392),.03)}
 K.done();
}
