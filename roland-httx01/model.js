/* Roland HT-TX01 / HT-RX01 in 3D, millimetres, scale 1/12. HTN (first line of menus.js) says which. Case 69 x 24 mm, 93 mm deep, 81 mm wide over the feet. Sizes: dimension drawing in the Owner's Manual. Places and colours: Roland's straight front and rear photos (20.9 dots = 1 mm). */
function buildHT(k){
 const K=SmallKit(k,1/12),{T,P,u,root,dk,HOLE,GLOSS,BLK,NI,fc,sheet,tx,box,ln,lamp,part,rb,cy,bx,rg,pl,put}=K,TX=HTN=='TX';
 const F=fc('left',0,0,46.5),B=fc('right',0,0,-46.5),W='#dfe1e2',AL=dk('#0e0f11',.42,.26),PLT=dk('#15161a',.62,.12);
 /* ---------- drawn aluminium case, 90 mm, with its real outline: 10 ridges in each band on top, 5 on each side ---------- */
 const half=()=>{const p=[];const x0=10.8,q=1.4;p.push([0,12]);for(let i=0;i<10;i++){const a=x0+i*q;p.push([a,12],[a+.12,11.55],[a+.3,11.95])}p.push([24.8,12]);for(let i=0;i<=6;i++){const a=Math.PI/2*(1-i/6);p.push([31.5+Math.cos(a)*3,9+Math.sin(a)*3])}
  const y=v=>12-v;p.push([34.5,y(5.8)],[33.5,y(5.9)],[33.5,y(7.1)],[34.4,y(7.3)],[34.4,y(7.9)]);for(let i=0;i<5;i++){const a=7.9+i*1.32;p.push([33.4,y(a+.35)],[34.4,y(a+.55)],[34.4,y(a+1.25)])}p.push([33.4,y(14.9)],[34.4,y(15)],[34.1,y(16.7)],[33.3,y(16.9)],[33.3,y(18.1)],[34.4,y(18.3)],[34.4,y(23.4)]);
  p.push([40.5,-11.6],[40.5,-12.9],[32,-12.9],[31.4,-12],[0,-12]);return p};
 const h=half(),all=[...h.slice(1,-1).reverse().map(([x,y])=>[-x,y]),...h.slice(0,-1)];/* left side upwards, then right side downwards */
 {const L=h.slice(1,-1),noFoot=L.filter(([x,y])=>!(x>35)&&y>-12.5);const R=[...noFoot,[34.4,-12]],o=[...R.map(([x,y])=>[x,y]),...R.slice().reverse().map(([x,y])=>[-x,y])];const m=pl(o.reverse(),90,AL);put(F,m,0,0,-91.5)}
 /* feet: 1.3 mm plates, open slots 4.3 mm wide, 60 mm apart */
 for(const s of [-1,1]){const r=4.5,o=[[31,45],[31,-45]],arc=(cx,cy,a0,a1,rr,n=8)=>{for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}};arc(36,-40.5,-Math.PI/2,0,4.5);for(const y of [-30,30]){o.push([40.5,y-2.15]);arc(36.7,y,-Math.PI/2,-Math.PI*1.5,2.15,12);o.push([40.5,y+2.15])}arc(36,40.5,0,Math.PI/2,4.5);
  const g=new T.Group,m=pl((s>0?o:o.map(([x,y])=>[-x,y]).reverse()),1.3,AL,.1);g.add(m);const f=fc('top',0,-12.9,0);put(f,g,0,0,0);k.part('feet',g)}
 const scr=(f,x,y)=>{const g=new T.Group;put(g,rg(2.75,2.55,.12,HOLE));g.add(cy(2.5,.9,GLOSS,{top:2.25}));put(g,cy(2.2,.35,GLOSS,{top:1.7}),0,0,.9);for(const [w,l] of [[2.9,.75],[.75,2.9]])put(g,bx(w,l,.1,HOLE),0,0,1.2);put(f,g,x,y,0)};
 const plate=f=>{put(f,rb(69,24,1.5,3.1,PLT,.25),0,0,-1.5)};plate(F);plate(B);
 /* ---------- front, dots of the photo: middle (837.5, 251.5) ---------- */
 const fx=p=>(p-837.5)/20.88,fy=p=>(251.5-p)/20.96;for(const [x,y] of [[180,65],[1499,63],[183,447],[1498,444]])scr(F,fx(x),fy(y));
 const I='"Barlow",Arial';
 sheet(F,68,23.5,.04,20.9,837.5,251.5,g=>{const t=(s,x,y,h,w,o)=>tx(g,s,x,y,h,{c:W,w,b:700,...o});t(TX?'HT-TX01':'HT-RX01',1278,57,46,264);t(TX?'HDBaseT TRANSMITTER':'HDBaseT RECEIVER',TX?1133:1188,124,39,TX?554:444);t('LINK',240,205,35,116);t(TX?'HDMI INPUT':'HDMI OUTPUT',TX?669:669,405,41,TX?314:368);
  g.strokeStyle=W;g.lineWidth=7;g.beginPath();g.arc(240,317,33,-Math.PI/2+.62,Math.PI*1.5-.62);g.stroke();ln(g,7,240,269,240,313)},W);
 {const l=lamp(F,fx(355),fy(206),1.55,'#4a5250',L=>L.link,.05,0);put(F,rg(1.72,1.55,.15,HOLE),fx(355),fy(206),0);k.part('link',l);const p=lamp(F,fx(355),fy(309),1.55,'#55514a',L=>L.pw,.05,0);put(F,rg(1.72,1.55,.15,HOLE),fx(355),fy(309),0);k.part('pw',p)}
 {const G=k.mat('#cdb070',{metalness:.8,roughness:.35}),o=(a,b,c)=>[[-a,b],[a,b],[a,-b+c+1.3],[a-c*.7,-b+c*.55],[a-c*1.45,-b],[-a+c*1.45,-b],[-a+c*.7,-b+c*.55],[-a,-b+c+1.3]],g=new T.Group;g.add(pl(o(7.75,3.05,1.5),.06,HOLE));g.add(P.holed(P.shape(o(7.55,2.85,1.45)),[o(7.05,2.35,1.3).reverse()],.9,G,.1));g.add(pl(o(7.1,2.4,1.3),.1,HOLE));put(g,bx(10.2,.75,.7,k.mat('#5a6478',{roughness:.5})),-.05,-.05,.1);for(let i=0;i<19;i++)put(g,bx(.24,.2,.75,G),-4.75+i*.52,.12,.1);for(const x of [1.2,4])put(g,bx(1.1,.35,.6,G),x,2,.1);part(F,'hdmi',g,fx(670),fy(289),.05)}
 for(const [x,id] of [[1066,'x1'],[1318,'x2']]){const g=new T.Group;g.add(rg(2.85,1.75,.75,BLK));put(g,rg(1.85,1.6,.5,GLOSS),0,0,.05);g.add(cy(1.7,.06,HOLE));put(F,g,fx(x),fy(307),.03);k.part('unused',g)}
 /* ---------- rear, dots of the photo: middle (841, 251.5) ---------- */
 const bX=p=>(p-841)/20.9,bY=fy;for(const [x,y] of [[185,64],[1500,62],[185,440],[1500,440]])scr(B,bX(x),bY(y));
 sheet(B,68,23.5,.04,20.9,841,251.5,g=>{const t=(s,x,y,h,w,o)=>tx(g,s,x,y,h,{c:W,w,b:700,...o});t('DC 5V',384,60,37,168);t('HDBaseT',739,58,37,258);t('RS-232',1262,59,37,198);t(TX?'TX':'RX',739,402,40,76);t('Roland Corporation',1239,344,33,564,{f:'"Barlow"',b:500});t(TX?'MODEL : HT-TX01':'MODEL : HT-RX01',1169,407,33,423,{f:'"Barlow"',b:600});t('MADE IN TAIWAN',1168,464,33,420,{f:'"Barlow"',b:600})},W);
 {const g=new T.Group;g.add(P.holed(P.shape(P.rr(9.25,11.2,.3)),[P.rr(6.1,6.1,3.05,-.05,.85,8).reverse()],.45,GLOSS,.08));put(g,cy(3.1,.05,HOLE),-.05,.85,0);put(g,cy(1.05,.7,NI,{top:.75}),-.05,.85,.02);part(B,'dc',g,bX(383.5),bY(244.5),.05)}
 {const g=new T.Group,X=x=>(x-737.5)/20.9,Y=y=>(236-y)/20.96,op=[[605,151],[867,151],[867,313],[812,313],[812,342],[782,342],[782,361],[692,361],[692,342],[662,342],[662,313],[605,313]].map(([x,y])=>[X(x),Y(y)]);
  g.add(P.holed(P.shape(P.rr(16.1,12,.25)),[op],.55,k.mat('#b9b7b1',{metalness:.85,roughness:.38}),.08));put(g,rb(15.6,11.6,.05,.2,HOLE));put(g,bx(12.3,3,.3,dk('#17181a',.6,.1)),0,Y(270),.05);for(let i=0;i<8;i++)put(g,bx(.38,2.4,.4,k.mat('#a89a78',{metalness:.7,roughness:.4})),X(664+i*20.6),Y(182),.05);part(B,'lan',g,bX(737.5),bY(236),.05)}
 {const g=new T.Group,m=k.mat('#7fb08a',{roughness:.5,metalness:0});g.add(cy(3.75,.1,HOLE));put(g,rg(3.55,1.95,.8,m),0,0,.02);put(g,rg(2,1.85,.7,m));put(g,cy(1.9,.08,HOLE),0,0,.05);part(B,'rs',g,bX(1265),bY(230),.03)}
 K.done();
}
