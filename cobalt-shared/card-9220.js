// Cobalt 9220: places of the parts, measured in the product photo at the dealer Markertek (straightened to a square-on view) and in the drawings on p. 12 and 13 of the manual. mm from the top left corner of the card.
(window.OGC=window.OGC||{})['9220']=(()=>{
const parts=[],smd=[],P=(t,x,y,w,h,o)=>parts.push({t,x,y,w,h,...o});
// lights: right column at the front edge is x 11, left column x 3.8, as in the drawing on p. 13
[['stat','pok',9.5],['a2','a1',17.8],['a4','a3',22.8],['a6','a5',27.8],[null,null,35.6],['e2','e1',40.8]].forEach(([l,r,y])=>{for(const [id,x] of [[l,3.8],[r,11]])P('led',x,y,2.6,1.4,{id:id||undefined,part:id?({stat:'stat',pok:'pok',e1:'eled',e2:'eled'}[id]||'aled'):undefined})});
P('btn',20,48.8,5.2,3.6,{part:'defip',sm:1});P('btn',20,55.8,5.2,3.6,{part:'reset',sm:1});
// empty places with tinned pads
const tin=(x,y,w,h)=>P('box',x,y,w,h,{z:.12,met:1,col:'#d3d6d6'});for(const y of [9.6,20,23,29.2,33,41])tin(14.6,y,2.4,1.9);for(const y of [12.6,14.4,16.2,18,25.4,27.2,28.8,34.8,36.4,38,39.6])tin(18,y,4.6,.8);
P('box',51,2,6.4,4,{z:.1,col:'#dfe6e8'});P('box',58.6,2,6.6,4,{z:.1,col:'#dfe6e8'});P('hdr',59.6,7.2,4,4.4,{c:1,r:2,ra:1,dir:'x'});
for(const [x,y,h] of [[26,14.2],[59,14.2],[81,4.8],[26.2,68.2],[18,71.2],[59.2,68.4],[149.8,35.6,1],[145,71.6,1],[208.8,4.8],[273.4,72]])P('mh',x,y,6,6,{o:h});
P('sock',74,39.4,12.4,21.4,{r:8});P('sock',74,63.6,12.4,14,{r:5});P('sock',142,29,13,13,{r:5});
P('chok',75,18.2,7,7);P('chok',111.4,18.4,7.2,7.2);P('chok',127,18.2,7.2,7.2);P('chok',223.4,31,7,7);P('chok',224.4,45,7,7);P('chok',165,54,7,7);
for(const [x,y,w,h] of [[104.4,18.8,6.4,8.2],[119.8,18.8,6.4,8.2],[223,19.2,10,4.6],[223,24.2,10,4.6],[176,33.2,7.4,8],[165.8,60.6,9,5.4]])P('box',x,y,w,h,{z:2.9,col:'#b07c10'});
P('chip',91.8,26.4,8.4,11.6);P('bga',104,52.2,24,24.6);P('sop',134.6,51,11,18.6,{n:22,d:'h'});P('can2',126.2,65.6,6.6,11.6);P('chip',134.2,68.4,5,5.8);P('osc',123.6,48.6,4.6,6.6);P('osc',163.4,35.6,5,5);
for(const [x,y] of [[166.6,11.9],[176.5,11.8],[186.5,11.6],[196.5,11.4]])P('chip',x,y,7.8,10.6);P('chip',190,61.4,13,8);P('chip',208,61.4,13.6,8);
P('pinh',195.4,37,28.6,28.6,{n:7});P('pinh',257.4,50.6,21,21,{n:6});P('mag',288,42.2,16,15.6);P('mag',288,59.2,16,15.2);
for(const [x,y] of [[274,6.6],[287,6.8],[300,5.2],[273.6,16.6],[287,17],[299.6,15],[273.6,26.4],[287,26.6],[299.6,24.4]])P('so',x,y,4,4.4,{n:4,d:'h'});
P('chip',254.6,17,6,6);P('ind',261.4,17,4.6,4.2,{col:'#5b4a50',z:2.6});P('qfn',249,10.8,4.4,4.4);P('qfn',72.6,9.6,5,5);P('qfn',109,8.6,5,5);P('qfn',124.4,8.6,5,5);P('qfn',140.6,9.2,6,5.6);P('qfn',168,69,5.6,5.6);P('qfn',232.8,61.6,4.6,4.6);P('qfn',256.2,70.6,5.4,5);P('sot',244.6,70.2,3,2.4);P('sot',86,16.8,2.4,2.4);P('sot',99,29.2,2.4,2.4);P('qfn',28.6,55.8,3.4,3.4);P('sot',7,44.8,2.4,2);
P('so',41,53.8,5.6,3.6,{n:4,d:'w'});P('qfn',41,61.2,5,5);P('qfn',41,69,5,5);P('sot',233.6,31.2,3,2.6);P('sot',233,45.4,3,2.6);
P('pads',226,9.8,24,8,{c:6,r:2});
const S=(k,w,h,...l)=>l.forEach(([x,y])=>smd.push([x-w/2,y-h/2,w,h,k]));
S(0,1.1,1.9,...[24.4,29.2,41.4,46].flatMap(y=>[0,1,2,3,4,5,6].map(i=>[153+i*2,y])));
S(1,1.6,2.6,[70.6,5.6],[73,5.6],[75.4,5.6],[107,5.4],[109.4,5.4],[111.8,5.4],[122.6,5.2],[125,5.2],[127.4,5.2],[249,5.2],[251.6,5.2],[254.2,5.2],[68.4,16.2],[67.2,22]);
S(1,2.6,1.7,[105.4,26],[121.6,26],[176.6,24.4],[176.6,41.2],[176.6,46.8],[181,56],[213,27.6],[213.6,33],[213.8,38.6],[213.8,44],[213.6,49],[211.6,17],[123,40.8],[175.4,66.6],[155,53.4],[158.2,53.4],[156.6,69.6],[158.6,59.6],[259,33.8],[262.6,34]);
S(0,1.2,.8,...[69.4,71.6,74,76.2].flatMap((x,i)=>[[x,12.6],[x,14+(i%2)]]),...[106,108,110.4,112.6].map(x=>[x,12.8]),...[121.6,123.6,126,128].map(x=>[x,12.6]),...[137,139,141,143].flatMap(x=>[[x,4.6],[x,13.8]]),...[146,148.6,151.2,154,156.6,159.2].flatMap(x=>[[x,3.6],[x,6.6],[x,9.4],[x,12.4],[x,15.4]]),...[2.4,7.4].flatMap(x=>[9.4,17.8,22.8,27.8,35.6,40.8].map(y=>[x,y])));
S(0,1.3,.8,...[86,89,92,95,98,101].flatMap(x=>[[x,68.6],[x,70.4],[x,72.2]]),...[53,55,57,59,61].flatMap(x=>[[x,53.6],[x,55.6],[x,57.6],[x,59.6]]),...[118.4,120.4].flatMap(x=>[46,49,52,55,58].map(y=>[x,y])),...[35.6,46.4].flatMap(x=>[52.6,54.6,60,62.4,68,70].map(y=>[x,y])),...[24,26,28].flatMap(x=>[[x,36.4],[x,38.4],[x,40.4]]),...[59,61].flatMap(x=>[[x,30],[x,33],[x,37],[x,39]]));
S(0,1.2,.8,...[217,219.4,221.8,224.2,226.6,229].flatMap(x=>[55,57.4,59.8,62.2,64.6,67].map(y=>[x,y])),...[231,234.6,237].flatMap(x=>[[x,55.4],[x,57.6],[x,66]]),...[280,293.4,305.6].flatMap(x=>[3.4,5.6,7.8,13.4,15.6,17.8,23.4,25.6,27.8].map(y=>[x,y])),...[268.6].flatMap(x=>[4,7,14,17,24,27].map(y=>[x,y])),...[282,284.4,286.8,289.2,293,296,299,302].flatMap(x=>[[x,70],[x,72.4]]),...[250,253,261,264].map(x=>[x,8.6]),...[246.6,247.8].flatMap(x=>[[x,14],[x,18]]));
const text=[['ASI 2',3.8,15.6,1.3],['ASI 1',11,15.6,1.3],['ASI 4',3.8,20.7,1.3],['ASI 3',11,20.7,1.3],['ASI 6',3.8,25.7,1.3],['ASI 5',11,25.7,1.3],['ETH 2',3.8,38.6,1.3],['ETH 1',11,38.6,1.3],['STATUS',3.6,7.5,.95],['POWER OK',11.2,7.5,.95]];
return {L:309.6,H:76.2,parts,smd,
 outline:[[1.2,0],[309,0],[309,9.4],[320.4,9.4],[320.4,39.4],[315.6,39.4],[315.6,40.6],[320.4,40.6],[320.4,61.4],[310.6,61.4],[310.6,64.6],[315,64.6],[315,73.4],[309.4,73.4],[307.4,76.2],[11.4,76.2],[0,54.3],[0,1.2]],
 gold:[[9.8,39,315.4,320.4],[41,61,315.4,320.4],[65,73,311.4,315]],hole:[],fid:[[4,3.6]],silk:{text,rect:[],line:[],circ:[],art:[]}}})();
OGCard.more=({k,P,M,G,col})=>{const {put,rb,cy,bx,rg,NI,NI2,GOLD,HOLE}=P,T=k.T;return {
 // gold ring for a screw or a second board; o: open hole
 mh(p){const g=G();g.add(cy(3,.06,col('#a98a3c',{metalness:.5,roughness:.5}),{seg:36}));put(g,cy(p.o?1.5:1.5,.05,p.o?HOLE:col('#c7a96a',{metalness:.3}),{seg:28}),0,0,.05);return g},
 // black socket with two rows of holes, for a second board
 sock(p){const g=G(),n=p.r;g.add(rb(p.w,p.h,8,.3,M.blk,.1));const l=new T.InstancedMesh(new T.BoxGeometry(P.u(1.1),P.u(1.1),P.u(.1)),HOLE,n*2),q=new T.Matrix4,pt=p.h/n;for(let i=0;i<n*2;i++){q.makeTranslation(P.u(i%2?3.4:.8),P.u(((i>>1)-(n-1)/2)*pt),P.u(8));l.setMatrixAt(i,q)}g.add(l);for(let i=0;i<n;i++)put(g,bx(1.8,.7,.4,M.tin),-p.w/2-.6,(i-(n-1)/2)*pt,.2);return g},
 // processor with a gold corner mark
 bga(p){const g=G();g.add(rb(p.w,p.h,.8,.2,col('#0c4a30')));put(g,rb(p.w-2.2,p.h-2.2,1.6,.3,M.ic,.15),0,0,.8);put(g,cy(.9,.1,GOLD,{seg:20}),-p.w/2-1,p.h/2+.4,0);return g},
 // crystal in a long metal can
 can2(p){const g=G();g.add(rb(p.w-2.6,p.h,3.4,(p.w-2.6)/2-.1,NI,.3));g.children[0].position.x=P.u(1);put(g,bx(2.2,p.h-3,1,M.blk),-p.w/2+1,0,.5);return g},
 // heat sink with square pins
 pinh(p){const g=G(),m=P.paint('#070808',.55),n=p.n,a=p.w/n;g.add(rb(p.w,p.h,3.6,.2,m,.1));const l=new T.InstancedMesh(new T.BoxGeometry(P.u(a*.56),P.u(a*.56),P.u(6.4)),m,n*n),q=new T.Matrix4;for(let i=0;i<n*n;i++){q.makeTranslation(P.u((i%n-(n-1)/2)*a),P.u(((i/n|0)-(n-1)/2)*a),P.u(6.8));l.setMatrixAt(i,q)}l.castShadow=true;g.add(l);return g},
 // network transformer
 mag(p){const g=G();g.add(rb(p.w,p.h,10.4,.5,M.blk,.2));put(g,rb(p.w-1.6,p.h-1.6,.2,.3,col('#3b3640',{roughness:.7})),0,0,10.4);for(let i=0;i<9;i++)for(const s of [-1,1])put(g,bx(1.5,.7,.4,M.tin),s*(p.w/2+.6),(i-4)*1.6,.2);return g}}};
// ---- rear module RM20-9220-B: places from the drawing on p. 12 of the manual
const CB9220R={W:30.5,box:[698,43,802,230],big:1,th:9,c:[['asi1',725,74],['asi2',768,74],['asi3',725,114],['asi4',768,114],['asi5',725,154],['asi6',768,154]].map(([i,x,y])=>[i,x,y,'','t',{g:0}]),
 t:[1,2,3,4,5,6].map((n,i)=>['ASI '+n,725+(i%2)*43,92+(i>>1)*40,5]).concat([['ETH 1',725,183,5],['ETH 2',775,183,5]]),
 more:(X,Y)=>[...[1,2,3,4,5,6].map((n,i)=>({t:'bled',id:'rled',led:'a'+n,x:X(747+(i%2)*43),y:Y([87,129,167][i>>1])})),{t:'rj2',id:'eth1',e:1,x:7.8,y:Y(203)},{t:'rj2',id:'eth2',e:2,x:22.7,y:Y(203)}]};
OGCard.rear.bled=(P,k,p,{G,M,lamp})=>{const g=G();g.add(P.rb(1.7,3,1.2,.3,M.wht));P.put(g,lamp(p.led,P.rb(1.2,2.4,.1,.4,M.wht)),0,0,1.2);return g};
OGCard.rear.rj2=(P,k,p,{G,M,lamp})=>{const g=G(),w=14.4,h=12.4,d=12,op=[[-5.9,-5],[5.9,-5],[5.9,1.6],[3.1,1.6],[3.1,3],[1.7,3],[1.7,4.2],[-1.7,4.2],[-1.7,3],[-3.1,3],[-3.1,1.6],[-5.9,1.6]];g.add(P.holed(P.rr(w,h,.4),[op],d,P.NI,.12));P.put(g,P.bx(w-1,h-1,.4,P.HOLE),0,0,.8);
 const l=new k.T.InstancedMesh(new k.T.BoxGeometry(P.u(.4),P.u(2.6),P.u(6)),P.GOLD,8),q=new k.T.Matrix4;for(let i=0;i<8;i++){q.makeTranslation(P.u((i-3.5)*1.02),P.u(-3.2),P.u(d-4));l.setMatrixAt(i,q)}g.add(l);
 for(const [id,x] of [['y'+p.e,-5],['g'+p.e,5]])P.put(g,lamp(id,P.rb(2.8,1.7,.2,.2,M.wht)),x,4,d);return g};
