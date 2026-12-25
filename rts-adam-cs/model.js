/* 3D model of the RTS ADAM CS. Front measured from figure 15 of the manual (page 11), back from figures 16 to 18 (pages 12, 13), scaled to the 482.6 mm rack width. The depth is not documented. kind = 'rj', 'de' or 'tel': connector panel. Needs HDParts, TWKit and RUKit. */
function ADAMCSModel(k,kind){
const R=RUKit(k,{dep:360,bw:438}),{T,S,P,F,B,DEP,m,bb,HOLE,tx,rr,root,holed,circ,BLK}=R,{put,cy,rg,rb,NI}=P;
const BODY=m('#66686b',.8),PANEL=m('#6a6c6f',.78),CARD=m('#727477',.76),SHUT=m('#6d6f72',.78),INK='#1b1b1d',LINE=m('#2b2c2e',.8),ALU=k.mat('#8f9193',{metalness:.6,roughness:.4}),WHITE=m('#c9c9c4',.5);
const x=v=>(v-1000)/4.0696,y=v=>(534-v)/4.0696,H=224,W=438,mid=(a,b)=>(a+b)/2,box=(a,b,c,d)=>[mid(x(a),x(b)),mid(y(c),y(d)),(b-a)/4.0696,(d-c)/4.0696];
/* case */
{const g=new T.Group,z=-DEP+2,L=DEP-6;for(const s of [-1,1]){put(g,bb(W,2,L,BODY),0,s*(H/2-1),z);put(g,bb(2,H-4,L,BODY),s*(W/2-1),0,z)}put(g,bb(W-6,H-6,1,m('#1c1d1f',.9)),0,0,-150);root.add(k.part('case',g,{zoom:20,at:[0,H/2*S,-DEP*.5*S],n:[0,.9,.45]}))}
/* rack ears with open slots */
for(const s of [-1,1]){const g=new T.Group,sl=[y(245),y(825)],e=22.2,h=H/2,n=7,arc=c=>Array.from({length:n+1},(_,i)=>{const a=Math.PI/2+i/n*Math.PI;return [e/2-10+Math.cos(a)*4.3,c+Math.sin(a)*4.3]}),o=[[-e/2,-h],[e/2,-h],...arc(sl[1]).reverse().flatMap((p,i,a)=>i?[p]:[[e/2,p[1]],p]),[e/2,sl[1]+4.3],...arc(sl[0]).reverse().flatMap((p,i,a)=>i?[p]:[[e/2,p[1]],p]),[e/2,sl[0]+4.3],[e/2,h],[-e/2,h]];
 const q=k.ext(P.shape(s>0?o:o.map(([a,b])=>[-a,b]).reverse()),2.5*S,BODY,.2*S);put(g,q,0,0,-2.5);put(g,bb(2.5,H,16,BODY),-s*(e/2-1),0,-18);put(F,k.part('ears',g,{zoom:9,n:[0,0,1]}),s*(W/2+e/2),0,0)}
/* front frame: header, bottom strip with slots, sides */
const pr=box(120,1880,92,978),frame=new T.Group;
{const o=rr(0,0,W,H,2,3),hole=box(119,1846,167,845),vs=[];for(let i=0;i<59;i++){const v=206+i*25.03,sh=[632,657,1359,1384].some(q=>Math.abs(q-v)<9);const b=box(v-7,v+7,889,sh?931:969);vs.push(rr(b[0],b[1],b[2],b[3],1.7,4))}
 const ov=box(1729,1822,908,950);put(frame,holed(o,[rr(hole[0],hole[1],hole[2],hole[3],.3,2),rr(ov[0],ov[1],ov[2],ov[3],.4,2),...vs],2.4,PANEL,.2),0,0,-2.4);
 F.add(k.part('frame',frame,{zoom:16,at:[-60*S,y(125)*S,0],n:[0,0,1]}));
 const vent=new T.Group;put(vent,bb(374,24,.2,m('#0b0b0c',.9)),0,0,-6);put(F,k.part('vent',vent,{zoom:12,at:[0,0,6*S]}),x(1000),y(929),0)}
R.on(F);R.ink(INK);
const line=(a,b,c,d,w=.45)=>R.path([[x(a),y(b)],[x(c),y(d)]],w);line(122,157,1878,157);line(122,164,1878,164,.3);
{const L=rr(pr[0],pr[1],pr[2],pr[3],5,8);R.path([...L,L[0]],.5)}
tx('RTS',11,x(208),y(127),{w:900,it:1});tx('ADAM CS',8.4,x(1737),y(116),{w:800,it:1});tx('Advanced Digital Audio Matrix',3.3,x(1737),y(142),{w:700,it:1});
for(const [a,b] of [[631,118],[1366,117],[642,954],[1371,953]]){const g=new T.Group;put(g,cy(5,4,ALU,{seg:40,top:4.7}),0,0,0);put(g,rg(5.1,4.4,.4,LINE),0,0,3.8);put(g,cy(2.5,1.2,ALU,{seg:30}),0,0,4);put(g,rg(2.8,2.4,.2,LINE),0,0,4.2);R.put('thumb',g,x(a),y(b),{zoom:5})}
/* ten cards */
const DV=[120,207,295,383,471,558,647,735,823,911,998],DOT=[160,246,334,424,512,600,686,774,866,950];
for(let i=0;i<10;i++){const b=box(DV[i]+1,DV[i+1]-1,168,845),mc=i>7,id=mc?'mc':'aio',g=new T.Group,dx=x(DOT[i])-b[0];
 put(g,bb(b[2],b[3],1.6,CARD),0,0,-2);for(const v of [184,827]){const l=rb(b[2]-.6,2.9,3.2,1.3,CARD,.3);put(g,l,0,y(v)-b[1],-.3);put(g,rb(b[2]-.2,3.5,.5,1.6,LINE,.05),0,y(v)-b[1],-.4)}
 put(F,k.part(id,g,{zoom:12,at:[0,-45*S,0]}),b[0],b[1],0);
 const rs=R.push(2.7,1.8,'rst'+i);R.put('rst',rs,x(DOT[i]),y(245),{zoom:4,press:1});const fl=R.lamp(2.5,'#4e0c0c','#ff3a34',s=>s.fail&&s.fail[i]);R.put('fail',fl,x(DOT[i]),y(274),{zoom:4});
 k.screens.push(s=>{const on=!s.cards||!!s.cards[i];g.visible=rs.visible=fl.visible=on})}
/* power supplies */
R.on(F,.4);
[[1003,1416,1045,1110,1087,1191,1317],[1427,1845,1470,1539,1506,1610,1737]].forEach(([l,r,sc,ho,v1,v2,le],n)=>{const b=box(l,r,168,845),g=new T.Group,q=v=>x(v)-b[0],u=v=>y(v)-b[1],holes=[];
 for(let i=0;i<14;i++)for(const c of [v1,v2])holes.push(rr(q(c+40),u(318+i*29.5),19.4,3.4,1.6,5));const sw=box(le-29,le+29,545,656);holes.push(rr(sw[0]-b[0],sw[1]-b[1],sw[2]-1.4,sw[3]-1.4,.3,2));
 put(g,holed(rr(0,0,b[2]-.4,b[3]-.4,.4,2),holes,2,SHUT,.15),0,0,-1.7);put(g,bb(48,100,.2,m('#0b0b0c',.9)),q(v1+92),u(510),-8);for(const s of [0,1,2])for(const v of [197,811]){const w=[1045,1209,1374][s]+(n?425:0);R.phil(g,q(w),u(v),.3,3.2,ALU)}
 put(F,k.part('psu',g,{zoom:9,at:[-20*S,55*S,0]}),b[0],b[1],0);
 {const h=new T.Group;for(const v of [304,713]){put(h,bb(33.6,14.4,2,BLK),0,u(v)-u(508),0);put(h,rb(33.6,11.5,17,2,BLK,.8),0,u(v)-u(508),0);for(const s of [-1,1])put(h,bb(33.6,.5,2.2,ALU),0,u(v)-u(508)+s*6.6,0)}put(F,k.part('hand',h,{zoom:7,at:[0,(u(304)-u(508))*S,17*S]}),x(ho+68.5),y(508),0)}
 const ok=s=>s['ps'+(n+1)]===undefined||!!s['ps'+(n+1)];
 [['+2.1V',335],['+5V',387],['+15V',439],['-15V',490]].forEach(([t,v],i)=>{R.put('volt',R.lamp(3.1,'#1c4d26','#59ef6d',s=>ok(s)&&!(s.bad&&s.bad==n+1&&i==1)),x(le),y(v),{zoom:4});tx(t,3.4,x(le+48),y(v-3),{w:400})});
 R.put('good',R.lamp(3.1,'#1c4d26','#59ef6d',ok),x(le),y(703),{zoom:4});tx('POWER',3.4,x(le+59),y(700),{w:400});tx('GOOD',3.4,x(le+53),y(726),{w:400});
 {const w=new T.Group,t=new T.Group;put(w,holed(rr(0,0,14.2,27.3,.4,2),[rr(0,0,9.6,21.6,.3,2)],1.8,BLK,.3),0,0,0);put(w,bb(10,22,.1,HOLE),0,0,.1);put(t,rb(9,21,4.6,.5,WHITE,.4),0,0,-2.3);put(t,bb(.9,4.6,.12,HOLE),0,6.6,2.3);put(t,rg(2.2,1.6,.12,HOLE),0,-5.8,2.3);put(w,t,0,0,1.6);k.screens.push(s=>t.rotation.x=(s['sw'+(n+1)]===0?.16:-.16));t.rotation.x=-.16;R.put('sw',w,x(le),y(601),{zoom:4.5,press:1})}});
/* alarm override */
R.on(F);
{const w=new T.Group,t=new T.Group;put(w,holed(rr(0,0,25.3,12.8,.3,2),[rr(0,0,22,9.6,.3,2)],1.8,BLK,.3),0,0,0);put(w,bb(22,9.6,.1,HOLE),0,0,.1);put(t,rb(21.4,9,4.4,.4,WHITE,.4),0,0,-2.2);put(t,bb(.4,9,.1,LINE),0,0,2.2);put(w,t,0,0,1.6);k.screens.push(s=>t.rotation.y=(s.ov||0)*.14);R.put('ovr',w,x(1775.5),y(929),{zoom:4.5,press:1});tx('PS1',4,x(1705),y(929),{w:400});tx('PS2',4,x(1848),y(929),{w:400});tx('ALARM OVERRIDE',3.6,x(1777),y(967),{w:400})}
/* ---------- back ---------- */
R.on(B);R.ink(INK);
const u=v=>(v-717)/1.703,w=v=>(676.5-v)/1.745,FX=[562,708,854,1000];
{const cut=(c)=>{const a=39.5,q=26.5;return [[-q,a],[q,a],[a,q],[a,-q],[q,-a],[-q,-a],[-a,-q],[-a,q]].map(p=>[p[0]+c,p[1]+w(571)])},g=new T.Group;put(g,holed(rr(0,0,W,H,.6,2),FX.map(v=>cut(u(v))),2,BODY,.2),0,0,-2);B.add(k.part('rear',g,{zoom:18,at:[-100*S,-5*S,0],n:[0,0,1]}))}
FX.forEach(v=>{const g=new T.Group,wire=ALU;put(g,bb(79,79,.2,m('#0c0c0d',.9)),0,0,-7);put(g,cy(17,6,BLK,{seg:40}),0,0,-6.8);for(let i=0;i<7;i++){const bl=bb(20,15,1.6,BLK),h=new T.Group;put(h,bl,25,0,0);bl.rotation.x=.25;h.rotation.z=i/7*6.2832;put(g,h,0,0,-4.4)}
 for(let i=0;i<7;i++){const r=9.4+i*4.75;const t=new T.Mesh(new T.TorusGeometry(r*S,.75*S,8,64),wire);put(g,t,0,0,1.2)}put(g,cy(8.6,1.5,wire,{seg:40}),0,0,.4);for(const a of [.7854,2.3562]){const b=bb(98,1.6,1.6,wire);b.rotation.z=a;put(g,b,0,0,1.6)}for(const a of [-1,1])for(const b of [-1,1])R.phil(g,a*34.4,b*34.4,.2,3,ALU);
 put(B,k.part('fan',g,{zoom:9}),u(v),w(571),0)});
[[391,'ac2','AC2'],[455.5,'ac1','AC1']].forEach(([v,id])=>{const g=new T.Group,GR=m('#4d4f52',.7);put(g,rb(33,58,2.4,2.6,GR,.4),0,0,0);const i=P.iec();i.rotation.z=Math.PI/2*0;const p=[[-12.4,8.3],[12.4,8.3],[12.4,-2],[7.4,-8.3],[-7.4,-8.3],[-12.4,-2]];put(g,holed(rr(0,0,27,19,1,3),[p],3,BLK,.3),0,-16.6,1);put(g,bb(25,17,.1,HOLE),0,-16.6,1.2);for(const [a,b] of [[-7,1.6],[7,1.6],[0,-2.6]])put(g,bb(1.8,4.8,2.6,NI),a,-16.6+b,1.2);
 const t=new T.Group;put(g,holed(rr(0,0,21.5,15,.5,2),[rr(0,0,15,10.4,.3,2)],2.2,WHITE,.3),0,16.6,2);put(g,bb(15,10.4,.1,HOLE),0,16.6,2.3);put(t,rb(14.4,9.8,4,.4,WHITE,.3),0,0,-1.6);put(t,bb(3.4,.7,.1,HOLE),-3.6,0,2.4);put(t,rg(1.8,1.2,.1,HOLE),3.8,0,2.4);put(g,t,0,16.6,2.6);k.screens.push(s=>t.rotation.y=(s[id]===0?.14:-.14));put(B,k.part(id,g,{zoom:6}),u(v),w(574),0)});
const con=(id,g,a,b,z)=>R.put(id,g,a,b,{zoom:z||5}),rot=(g,a)=>{g.rotation.z=a;const o=new T.Group;o.add(g);return o},vt=(t,h,a,b)=>{const q=R.lift(P.text(t,h,{color:INK,w:500}));q.rotation.z=Math.PI/2;put(B,q,a,b,.12)};
if(kind=='rj'){con('j900',R.dsub(9,0),u(427),w(687));con('j901',R.dsub(9,0),u(499.5),w(687));con('j902',R.dsub(9,0),u(427),w(792));con('j903',R.dsub(25,0),u(509),w(792),6);[['J900',423,667],['J901',495,667],['J902',425,771],['J903',508,771]].forEach(([t,a,b])=>tx(t,3,u(a),w(b),{w:500}));
 const op=[[-4.9,3.6],[-2.7,3.6],[-2.7,5.1],[2.7,5.1],[2.7,3.6],[4.9,3.6],[4.9,-3.8],[-4.9,-3.8]],GR=m('#47494c',.7);
 [691,739,786,834].forEach((r,j)=>[[676.5,5+j],[909,1+j]].forEach(([c,card])=>{const g=new T.Group;put(g,rb(129,20,4,1.4,BLK,.4),0,0,0);for(let i=0;i<8;i++){const a=(i-3.5)*15.85;put(g,holed(rr(a,0,13.4,17,.3,2),[op.map(p=>[p[0]+a,p[1]])],1,GR,.1),0,0,4);put(g,bb(12.6,16,.05,HOLE),a,0,4.01);for(let q=0;q<6;q++)put(g,bb(.5,2.4,.1,P.GOLD),a+(q-2.5)*1.1,-2.3,4.08);tx('J'+card+'0'+i,2.9,u(c)+a,w(r-26.5),{w:500})}put(B,k.part('ports',g,{zoom:7}),u(c),w(r),0)}))}
if(kind=='de'){const a=v=>(v-804.5)/1.5137,b=v=>(567.5-v)/1.5137;con('j902',R.dsub(9,0),a(555),b(573));con('j900',rot(R.dsub(9,0),Math.PI/2),a(569),b(622));con('j901',rot(R.dsub(9,0),Math.PI/2),a(569),b(672));con('j903',rot(R.dsub(25,0),Math.PI/2),a(531),b(655),6);vt('J902',3,a(587),b(574));vt('J900',3,a(588),b(623));vt('J901',3,a(588),b(676));vt('J903',3,a(550),b(653));
 [635,700,764,826,891,956,1019,1081].forEach((c,i)=>{const g=new T.Group;for(let r=0;r<8;r++){const yy=b(560.5+r*23.45);put(g,R.dsub(9,1),0,yy,0);vt('J'+(8-i)+'0'+r,3,a(c+28.6),yy)}put(B,k.part('ports',g,{zoom:9,at:[0,-20*S,0]}),a(c),0,0)})}
if(kind=='tel'){const a=v=>(v-830.5)/1.6005,b=v=>(1433.5-v)/1.62;con('j900',R.dsub(9,0),a(558),b(1443));con('j901',R.dsub(9,0),a(626),b(1443));con('j903',R.dsub(25,0),a(576),b(1542),6);con('j902',R.dsub(9,0),a(654),b(1542));[['J900',554,1425],['J901',621,1425],['J903',578,1523],['J902',651,1523]].forEach(([t,p,q])=>tx(t,3,a(p),b(q),{w:500}));
 [1445,1501,1557].forEach((r,j)=>[757,926,1094].forEach((c,i)=>{put(B,k.part('ports',R.telco(),{zoom:7}),a(c),b(r),0);tx('J'+(j*3+i+1),3,a(c),b(r-16.5),{w:500})}))}
R.done()}
