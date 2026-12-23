/* 3D model of the RTS ODIN frame.
   Scale: S = 0.025 units per mm. 482.6 mm over the rack ears, 439 mm case, 43.7 mm high, 363.5 mm deep with connectors (manual p. 16).
   Positions are measured from the maker's square-on photos: front 10.564 px/mm, back 10.9 px/mm, left side 12.3 px/mm.
   Lid screws, lid letters and right side vents are worked out from the maker's angled photo. Needs HDParts and ODINLCD. */
function ODINModel(k){
const T=k.T,S=.025,P=HDParts(k,S),W=439,H=43.7,B=345,hh=H/2,FP=9.5;
const cy=P.cy,bx=P.bx,rb=P.rb,rg=P.rg,put=P.put,WH='#eceeee';
const GREY=P.dark(P.C('#1f2126'),.72),GREY2=P.dark(P.C('#2e3136'),.8),SEAM=P.ink('#0d0e10'),HOLE=new T.MeshBasicMaterial({color:'#050505'}),KEY=P.dark(P.C('#0e0f11'),.42),BLACK=P.dark(P.C('#121315'),.6),STEEL=k.mat('#8d8f90',{metalness:.85,roughness:.34}),STEEL2=k.mat('#5c5e60',{metalness:.85,roughness:.38}),GOLD=P.GOLD,LIGHT=k.mat('#6a6c6e',{metalness:.05,roughness:.5});
/* ---------- case ---------- */
const box=k.group();put(box,bx(W,H-1.2,B,GREY2),0,-.6,0);{const lid=k.face(box,'top',0,(hh-1.2)*S,0);put(lid,rb(W-2,B-2,1.2,1,GREY,.3),0,0,0)}
/* ---------- front ---------- */
const F=k.face(null,'left',0,0,B/2*S),X=x=>x/10.564-241.3,Y=y=>hh-y*H/467,V2=l=>l.map(p=>new T.Vector2(p[0],p[1]));
const slot=(x,y)=>P.rr(9.2,7.1,3.5,X(x),Y(y)).reverse(),SL=[[102,70],[103,404],[4995,65],[4995,400]];
const dc=[X(2417),Y(235)],bw=127.9,bh=27.7,win=P.rr(bw,bh,3,dc[0],dc[1]),rjc=[X(716.5),Y(292)];
const plate=P.holed(P.shape(P.rr(482.6,H,1.8)),[...SL.map(s=>slot(...s)),win.slice().reverse(),P.rr(17.9,16.1,.8,...rjc).reverse()],FP,GREY,.35);
F.add(k.part('ears',plate,{zoom:16}));
const line=(x)=>{put(F,P.flat(bx(.32,H-.7,.03,SEAM)),X(x),0,FP);put(F,P.flat(bx(.14,H-.7,.02,P.ink('#5a5e67'))),X(x)+.24,0,FP)};[220,560,1354,3500,4880].forEach(line);
/* a drawn line that follows points in mm */
const path=(pts,w,c,z,closed)=>{const v=[],n=pts.length,m=closed?n:n-1;for(let i=0;i<m;i++){const a=pts[i],b=pts[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ox=-dy/l*w/2,oy=dx/l*w/2;for(const q of [[a,1],[a,-1],[b,1],[b,1],[a,-1],[b,-1]])v.push((q[0][0]+ox*q[1])*S,(q[0][1]+oy*q[1])*S,0)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));const o=new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));o.userData.ink=1;put(F,o,0,0,z);return o};
const ss=t=>t*t*(3-2*t);
const curve=(x0,x1,s)=>{const o=[];for(let i=0;i<=60;i++){const y=467*i/60,a=Math.abs(y-240),t=a<60?1:a>190?0:ss((190-a)/130);o.push([X(x0+(x1-x0)*t)+s,Y(Math.max(4,Math.min(463,y)))])}return o};
for(const [a,b] of [[4110,4054],[4580,4640]]){path(curve(a,b,0),.34,'#0d0e10',FP+.03);path(curve(a,b,.26),.14,'#5a5e67',FP+.025)}
/* groove round the display: straight top and bottom, bowed ends */
{const o=[],N=20,x0=1700,x1=3145,yt=45,yb=415,cor=36;for(let i=0;i<=N;i++){const f=i/N,y=yt+(yb-yt)*f,b=Math.sin(f*Math.PI);o.push([x1-42+42*b-(i==0||i==N?14:0),y])}for(let i=0;i<=N;i++){const f=i/N,y=yb-(yb-yt)*f,b=Math.sin(f*Math.PI);o.push([x0+40-40*b+(i==0||i==N?14:0),y])}
 const p=o.map(([x,y])=>[X(x),Y(y)]);path(p,.4,'#101114',FP+.03,1);const q=o.map(([x,y])=>[X(x)+(x>2400?-.9:.9),Y(y)+(y<230?-.9:.9)]);path(q,.3,'#15161a',FP+.03,1)}
/* display with sloped frame */
{const g=new T.Group,wx=120.7,wy=21,a=P.rr(bw,bh,3),b=P.rr(wx,wy,.8),L=[a.map(p=>[p[0],p[1],0]),b.map(p=>[p[0],p[1],-3.2])],v=[];for(let i=0;i<a.length;i++){const j=(i+1)%a.length;for(const q of [L[0][i],L[1][i],L[0][j],L[0][j],L[1][i],L[1][j]])v.push(...q.map(t=>t*S))}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const m=k.mesh(G,P.dark(P.C('#2a2c31'),.7));m.material.side=T.DoubleSide;put(g,m,0,0,3.2);put(g,rb(wx,wy,.3,.8,HOLE),0,0,0);
 const st=ODINLCD.start(),s=k.screen(120.1*S,18.77*S,1728,(c,w,h,q)=>ODINLCD.draw(c,w,h,q&&q.t?q:st));put(g,s,0,0,.34);put(F,k.part('display',g,{zoom:6.5}),...dc,FP-3.25)}
const ft=(t,h,x,y,o={})=>put(F,P.text(t,h,{color:WH,...o}),X(x),Y(y),FP+.05);
{const lg=(t,x,y,w,h,sk)=>{const s=k.screen(w*S,h*S,512,(g,cw,ch)=>{g.clearRect(0,0,cw,ch);g.save();g.translate(cw/2,ch/2);g.transform(1,0,sk,1,0,0);g.fillStyle='#e9ebec';g.textAlign='center';g.textBaseline='alphabetic';g.font='900 '+ch*1.18+'px Arial,Helvetica,sans-serif';const m=g.measureText(t).width;g.scale(cw*.9/m,1);g.fillText(t,0,ch*.42);g.restore()});s.material.transparent=true;put(F,s,X(x),Y(y),FP+.06)};lg('RTS',390,68,20.6,7,-.22);lg('ODIN',4732,47,13.2,4,0)}
/* RJ-45 opening, latch side up */
const OP=[[-6.1,-5],[6.1,-5],[6.1,2],[4.3,2],[4.3,3.4],[3,3.4],[3,4.7],[-3,4.7],[-3,3.4],[-4.3,3.4],[-4.3,2],[-6.1,2]];
/* metal shield with jacks: list of [x, y, latch up?] */
const jacks=(w,h,L,led)=>{const g=new T.Group;g.add(rb(w+.7,h+.7,.12,.3,HOLE));const holes=L.map(([x,y,u])=>OP.map(p=>u?[x+p[0],y+p[1]]:[x-p[0],y-p[1]]).reverse());put(g,P.holed(P.shape(P.rr(w,h,.4)),holes,1.1,STEEL,.08),0,0,.1);
 for(const [x,y,u] of L){const s=u?1:-1;for(let i=0;i<8;i++)put(g,bx(.42,3.4,.35,GOLD),x-3.57+i*1.02,y-s*2.4,.14);for(const e of [-1,1]){put(g,rb(1.7,2.6,.5,.3,STEEL),x+e*6.3,y-s*.6,1)}
  if(led)for(const e of [-1,1])put(g,rb(2.8,1.6,.25,.3,k.mat(led[e<0?0:1],{roughness:.4})),x+e*5.7,y+s*4.2,1.1)}return g};
{const g=jacks(16.4,14.6,[[0,-1,1]],['#6d7073','#9a8a1c']);put(F,k.part('mgmt',g,{zoom:4}),...rjc,FP-3.2);ft('MANAGEMENT',2.5,715,142);ft('PORT',2.5,715,178)}
for(const [i,id] of ['status','active','fault'].entries()){const y=[153,238,322][i],g=new T.Group;g.add(rg(2.75,2.35,.3,HOLE));const on=!i;const c=on?P.flat(cy(2.4,1.1,P.ink(P.C('#8fe01f')),{top:1.7})):cy(2.4,1.1,k.mat('#4a4c50',{roughness:.35}),{top:1.7});g.add(c);if(on)put(g,P.flat(cy(1.1,.05,P.ink(P.C('#c4f25a')))),0,.2,1.12);put(F,k.part('led_'+id,g,{zoom:3.5}),X(1041),Y(y),FP);const t=P.text(['STATUS','ACTIVE/STDBY','FAULT'][i],2.75,{color:WH,align:'left'});put(F,t,X(1084),Y(y),FP+.05)}
/* knobs: round light grey, eight shallow grooves */
const knob=()=>{const g=new T.Group,n=8,q=10,pts=r=>Array.from({length:n*q},(_,i)=>{const a=i/(n*q)*Math.PI*2,d=i%q==0?.42:(i%q==1||i%q==q-1)?.2:0;return [Math.cos(a)*(r-d)*S,Math.sin(a)*(r-d)*S]});g.add(cy(6.15,.12,HOLE));g.add(cy(3,6,STEEL2));put(g,k.plate(pts(5.85),11.2*S,LIGHT,1.1*S),0,0,1.2);return g};
put(F,k.part('enc1',knob(),{turn:1,press:1,zoom:4}),X(1536),Y(194),FP);put(F,k.part('enc2',knob(),{turn:1,press:1,zoom:4}),X(3302),Y(191),FP);ft('ENC 1',2.8,1537,296);ft('ENC 2',2.8,3299,292);
/* keypad */
const legend=(n,t)=>(g,w,h,s)=>{const c=s&&s.kb||'#f4f5f5';g.clearRect(0,0,w,h);g.fillStyle=g.strokeStyle=c;g.lineCap='butt';g.textBaseline='alphabetic';g.textAlign='left';g.font='700 '+h*.52+'px Barlow,Arial,sans-serif';g.fillText(n,w*.03,n=='*'?h*.6:h*.4);
 const ar={'↑':0,'→':1,'↓':2,'←':3}[t];if(ar!=null){g.save();g.translate(w*.57,h*(ar%2?.62:.5));g.rotate(ar*Math.PI/2);g.lineWidth=h*.09;const l=h*.34;g.beginPath();g.moveTo(0,l);g.lineTo(0,-l*.9);g.moveTo(-l*.72,-l*.2);g.lineTo(0,-l*.92);g.lineTo(l*.72,-l*.2);g.stroke();g.restore()}
 else{g.font='600 '+h*.56+'px "Barlow Semi Condensed",Arial,sans-serif';g.textAlign='center';const m=g.measureText(t).width;g.save();g.translate(w*.5+(t.length<4?w*.08:0),h*.94);g.scale(Math.min(1,w*.97/m),1);g.fillText(t,0,0);g.restore()}};
[['1','STATUS'],['2','↑'],['3','CONFIG'],['4','←'],['5','HOME'],['6','→'],['7','ALRMS'],['8','↓'],['9','SETUP'],['*','CLR'],['0','SHIFT'],['#','SEL']].forEach(([n,t],i)=>{const g=new T.Group;g.add(rb(10.9,7.7,.15,1.1,HOLE));g.add(rb(10.1,6.9,2.6,.9,KEY,.5));const s=k.screen(8.9*S,5.7*S,256,legend(n,t));s.material.transparent=true;put(g,s,0,0,2.65);put(F,k.part('k_'+({'*':'clr','#':'sel'}[n]||n),g,{press:1,zoom:3.5}),X([3599,3731,3865][i%3]),Y([87,185,283,381][i/3|0]),FP)});
/* power buttons */
for(const [x,n] of [[4198,1],[4495,2]]){const g=new T.Group;g.add(cy(11.3,.12,HOLE));g.add(cy(11.1,2.4,STEEL2,{top:9.2,seg:72}));put(g,rg(9.2,7.8,.35,STEEL2),0,0,2.2);put(g,rg(7.8,6.3,.12,HOLE),0,0,2.4);put(g,P.flat(rg(7.7,6.35,.3,P.ink(P.C('#0fdc62')))),0,0,2.4);put(g,cy(6.3,3,k.mat('#76736d',{metalness:.9,roughness:.36}),{seg:60,top:6}),0,0,0);put(F,k.part('ps'+n,g,{press:1,zoom:4.5}),X(x),Y(234),FP);ft('PS'+n,2.8,x,78)}
{const g=new T.Group,a=rgArc(2.6,2.15);g.add(a);put(g,P.flat(bx(.45,2.9,.03,P.ink(WH))),0,1.5,0);put(F,g,X(4345),Y(373),FP+.05)}
function rgArc(ro,ri){const v=[],q=[],a0=Math.PI/2+.6,a1=Math.PI*2.5-.6,n=40;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;v.push([Math.cos(a)*ro,Math.sin(a)*ro]);q.unshift([Math.cos(a)*ri,Math.sin(a)*ri])}return P.flat(P.pl([...v,...q],.03,P.ink(WH)))}
/* ---------- back ---------- */
const R=k.face(null,'right',0,0,-B/2*S),bX=x=>(x-2393)/10.9,bY=y=>hh-y*H/484;
const rt=(t,h,x,y,o={})=>put(R,P.text(t,h,{color:WH,...o}),bX(x),bY(y),.06),rl=(w,h,x,y,r=0)=>{const o=P.flat(bx(w,h,.03,P.ink(WH)));o.rotation.z=r;put(R,o,bX(x),bY(y),.05)},rp=(id,g,x,y,o={})=>put(R,k.part(id,g,{zoom:4,...o}),bX(x),bY(y),0);
for(const x of [-W/2+1,W/2-1])for(const y of [12,-13])put(R,bx(2.2,1.4,.2,HOLE),x,y,0);
for(const [x,n] of [[185,1],[465,2]]){const g=new T.Group;g.add(rb(24.8,32.7,1.1,3,STEEL2,.3));const i=P.iec();i.rotation.z=Math.PI;put(g,i,0,-.4,.9);rp('mains',g,x,243);rt('PS'+n,2.1,x-3,52)}
rt('100-240VAC',2.5,222,436);rt('50-60Hz',2.5,458,437);{const s=k.screen(4*S,2.4*S,96,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle=WH;g.lineWidth=9;g.beginPath();for(let i=0;i<=40;i++){const x=6+(w-12)*i/40;g.lineTo(x,h/2-Math.sin(i/40*6.283)*h*.36)}g.stroke()});s.material.transparent=true;put(R,s,bX(355),bY(436),.06)}
{const L=[];for(let i=0;i<8;i++){const x=(728+i*152.4-1266)/10.9;L.push([x,7.9,1],[x,-7.1,0])}rp('aio',jacks(116.3,26.1,L),1266,234.5,{zoom:7});rt('PORT1',2.4,726,66);rt('AIO',2.4,1262,66);rt('PORT8',2.4,1797,67);rt('PORT9',2.4,726,402);rt('PORT16',2.4,1797,405);rt('J4',2.4,1260,437)}
rp('party',P.xlr('f3'),2107,240,{zoom:5});rp('party',P.xlr('f3'),2392,240,{zoom:5});rt('CH A',2.4,2207,84);rt('CH B',2.4,2491,84);rt('2W PARTY LINE',2.4,2253,405);rt('J1',2.4,2105,439);rt('J2',2.4,2391,439);
{const g=new T.Group;g.add(rb(51.4,12.2,.2,.3,HOLE));const op=[];for(let i=0;i<12;i++)for(const y of [2.75,-2.5])op.push(P.rr(2.75,3.9,.4,(i-5.5)*3.5,y).reverse());put(g,P.holed(P.shape(P.rr(50.6,11.4,.5)),op,2.6,BLACK,.15),0,0,.2);for(let i=0;i<12;i++)for(const y of [2.75,-2.5])put(g,bx(.9,.9,1.8,STEEL),(i-5.5)*3.5,y,.2);for(const x of [-22.8,22.8]){put(g,rg(1.25,.75,.35,GOLD),x,-2.4,2.75);put(g,cy(.75,.05,HOLE),x,-2.4,2.8)}rp('gpio',g,2840,313.5,{zoom:5});
 const x=i=>2840+(i-5.5)*38.1,N=['C','NC','NO','C','NC','NO','A+','K-','','A+','K-',''];for(const u of [1,0]){N.forEach((t,i)=>{if(!t){const o=new T.Group,l=(w,h,a,b,r=0)=>{const q=P.flat(bx(w,h,.03,P.ink(WH)));q.rotation.z=r;put(o,q,a,b,0)};l(.22,1.6,0,.7);l(2.2,.22,0,-.1);for(const e of [-1,0,1])l(.2,1.1,e*.9-.2,-.6,-.45);return put(R,o,bX(x(i)),bY(u?227:408)+.0,.06)}const o=P.text(t,1.7,{color:WH});o.rotation.z=Math.PI/2;put(R,o,bX(x(i)),bY(u?227:405),.06)})}
 for(const u of [1,0])['RLY','RLY','OPT','OPT'].forEach((t,i)=>{const c=x(i*3+1),y=u?205:426;rl(10.1,.22,c,y);for(const e of [-1,1])rl(.22,1,c+e*54,y+(u?5:-5));rt(t+(u?[1,2,1,2]:[3,4,3,4])[i],1.75,c,u?187:446)})
}
rt('J5',2.4,2495,439);rl(3.6,.22,2531,440);rl(.22,5.4,2551,414,-.55);
/* the lower labels were measured in the second strip of the photo, 495 px lower */
rp('pap',jacks(17.2,13.6,[[0,-.3,0]]),3244,301);rt('PAP/LCP/',2.6,3250,172);rt('GPIO16',2.6,3250,207);rt('J6',2.4,3243,441);
/* fibre slots: two rows, with the lock springs in the middle */
const sfp=(cols)=>{const g=new T.Group,w=cols*15.2+.2,h=26.1;g.add(rb(w+.8,h+.6,.12,.3,HOLE));const op=[];for(let c=0;c<cols;c++)for(const y of [7.9,-7.9])op.push(P.rr(14,9.2,.4,(c-(cols-1)/2)*15.2,y).reverse());put(g,P.holed(P.shape(P.rr(w,h,.4)),op,1.6,STEEL,.08),0,0,.1);
 for(let c=0;c<cols;c++){const x=(c-(cols-1)/2)*15.2;for(const s of [1,-1]){const y=s*7.9;put(g,bx(13.4,3,.2,STEEL2),x,y+s*2.7,.13);put(g,rb(12.6,3.6,.5,.2,k.mat('#1c1d1c',{roughness:.6})),x,y-.6,.13);for(let i=0;i<10;i++)put(g,bx(.38,2.2,.1,GOLD),x-4+i*.8,y-.6,.62);put(g,bx(4.4,1,.7,STEEL),x,s*3.2,1.4);put(g,bx(2.2,.8,.1,HOLE),x-4,s*3.1,1.7);put(g,bx(2.2,.8,.1,HOLE),x+4,s*3.1,1.7)}
  for(const [e,d] of [[-1,-1],[1,1]]){const t=P.flat(P.pl([[-.9,-.8*d],[.9,-.8*d],[0,.9*d]].sort(()=>0),.04,P.ink('#26282b')));t.material.side=T.DoubleSide;put(g,t,x+e*5.4,0,1.72)}}
 for(let i=0;i<cols*7;i++)for(const s of [1,-1])put(g,bx(1.1,.7,.8,STEEL2),(i-(cols*7-1)/2)*2.15,s*13.2,0);return g};
rp('ifl',sfp(2),3561,232,{zoom:5});rt('PRI',1.9,3422,70);rt('UPLINK',2.5,3557,71);rt('SEC',1.9,3692,71);rt('PRI',1.9,3422,401);rt('DOWNLINK',2.5,3561,401);rt('SEC',1.9,3690,401);rt('INTER-FRAME LINK',2.4,3555,441);rt('J7',2.4,3327,441);rl(2,.22,3357,442);rl(.22,5.4,3376,415,-.5);
const LEDC=['#8a7a3a','#8b8375'];
for(const [x,a,b] of [[3867,'control','rvon'],[4273,'omneo','omneo']]){for(const [id,u] of [[a,1],[b,0]]){const g=jacks(17.2,12.6,[[0,u?-.1:.1,u]],LEDC);rp(id,g,x,233-(u?72:-72))}put(R,rb(17.2,1.9,1.2,.3,STEEL),bX(x),bY(233),.05);put(R,rb(14,1.6,.3,.8,STEEL2),bX(x),bY(233),1.2)}
rt('CONTROL',2.5,3867,72);rt('RVON',2.5,3867,408);rt('J8',2.4,3867,446);
rp('sync',P.bnc(12),4077,312,{zoom:3.5});rt('SYNC',2.5,4070,177);rt('INPUT',2.5,4070,209);rt('J9',2.4,4070,444);
rp('omneofib',sfp(1),4514,234,{zoom:4});rt('OMNEO',2.8,4383,66,{w:700});rt('PRI',1.9,4275,75);rt('SEC',1.9,4273,408);rt('J10',2.4,4275,446);rt('PRI',1.9,4507,75);rt('SEC',1.9,4507,408);rt('J11',2.4,4507,446);
rl(8,.25,4197,65);rl(.25,6,4155,97);rl(6.7,.25,4579,65);rl(.25,6,4615,97);
/* ---------- left side: fan tray ---------- */
const LS=k.face(null,'front',-W/2*S,0,0),lz=x=>(x-1655)*.2138+B/2,ly=y=>(538-y)*.2; // photo: front is on the right
{const g=new T.Group,x0=lz(250),x1=lz(1650);put(g,rb(x1-x0,34.8,.9,.6,P.dark(P.C('#34373d'),.75),.2),(x0+x1)/2,0,0);
 for(const cx of [405,643,881,1120,1360]){const f=new T.Group;for(let i=0;i<18;i++){const p=[],q=[],a=i/18*Math.PI*2;for(let j=0;j<=6;j++){const r=8+7*j/6,t=a-.5*(j/6)**1.3,w=.105+.02*j/6;p.push([Math.cos(t+w)*r,Math.sin(t+w)*r]);q.unshift([Math.cos(t-w)*r,Math.sin(t-w)*r])}f.add(P.flat(P.pl([...q,...p].reverse(),.03,HOLE)))}put(g,f,lz(cx),0,.93)}
 for(const [x,y] of [[286,480],[762,481],[1000,481],[1627,481],[286,596],[748,596],[986,596],[1627,597]])put(g,P.cross(2.8),lz(x),ly(y),.85);
 put(LS,k.part('fans',g,{zoom:12}),0,0,0);const h=new T.Group;for(const [x,y] of [[73,474],[191,474],[73,594],[192,594]]){put(h,rg(1.9,1.25,.2,STEEL2),lz(x),ly(y),0);put(h,cy(1.25,.05,HOLE),lz(x),ly(y),.02)}put(LS,k.part('brackets',h,{zoom:9}),0,0,0)}
/* ---------- right side: vents ---------- */
{const RS=k.face(null,'rear',W/2*S,0,0),dz=d=>-(B/2-d),pts=[];for(let c=0;c<80;c++)for(let r=0;r<8;r++){const d=3+c*3.72,y=-12.8+r*4.3+(c%2)*2.15;if(d>296||y>17.2)continue;if((d>149&&d<166||d>230&&d<246)&&y<4.4)continue;pts.push([d,y])}
 const geo=new T.CylinderGeometry(1.95*S,1.95*S,.1*S,6);geo.rotateX(Math.PI/2);const im=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:'#050506'}),pts.length),q=new T.Matrix4;pts.forEach(([d,y],i)=>{q.makeTranslation(-dz(d)*-1*S,y*S,.06*S);im.setMatrixAt(i,q)});const g=new T.Group;g.add(im);put(RS,k.part('vents',g,{zoom:12}),0,0,0);
 const h=new T.Group;for(const [d,y] of [[306,16],[332,15],[331,-12],[304,-12]]){put(h,rg(1.9,1.25,.2,STEEL2),dz(d),y,0);put(h,cy(1.25,.05,HOLE),dz(d),y,.02)}put(RS,k.part('brackets',h,{zoom:9}),0,0,0)}
/* ---------- lid ---------- */
{const TP=k.face(null,'top',0,hh*S,0),ty=d=>-(B/2-d);for(const [x,d] of [[-185,4],[-213,46],[-213,146],[-213,248],[-213,326],[-90,4],[-6,4],[79,4],[176,4],[211,42],[211,99],[211,194],[211,327],[179,339],[-5,339]]){put(TP,rg(3.1,2.5,.12,STEEL2),x,ty(d),.02);put(TP,P.torx(2.4),x,ty(d),-.75)}
 const s=k.screen(250*S,80*S,2048,(g,w,h)=>{g.clearRect(0,0,w,h);g.save();g.translate(w/2,h*.94);g.transform(1,0,-.22,1,0,0);g.font='900 '+h*1.22+'px Arial,Helvetica,sans-serif';g.textAlign='center';const m=g.measureText('RTS').width,q=w*.86/m;g.scale(q,1);g.strokeStyle='#d8dadb';g.lineWidth=9;g.lineJoin='miter';g.strokeText('RTS',h*.42/q*.22,0);g.restore()});s.material.transparent=true;put(TP,s,0,ty(165),.05)}
/* ---------- underside: not shown in any source ---------- */
{const f=k.face(null,'bottom',0,-hh*S,0),s=k.screen((W-6)*S,(B-6)*S,1024,(g,w,h)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,w,h);g.strokeStyle='#4b4e54';g.lineWidth=8;for(let x=-h;x<w;x+=60){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.stroke()}g.fillStyle='#2b2c30';g.fillRect(w/2-260,h/2-36,520,72);g.fillStyle='#d5d8da';g.font='600 38px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Underside not confirmed',w/2,h/2+2)});put(f,s,0,0,.15)}
/* rest position of every pressable part, taken once everything is in place */
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
