/* 3D model of the RTS DSI-2008. Front measured from the drawing in the manual (7.24 px/mm), rear from the one in the data sheet (6.56 px/mm wide, 5.2 high), colors from the maker's photo. Needs TWKit. */
function DSI2008Model(k){
const X=TWKit(k),{T,S,P,F,B,m,bb,HOLE,BLACK,ZN}=X,{put,cy,rg,rb}=P,tx=X.tx,TEAL='#0d7f7f';
const x=v=>(v-779)/7.24,y=v=>(230-v)/7.4,SYS=[['a','A',0],['b','B',721]],holes=[];
for(const [,,d] of SYS){for(const v of [155,230])holes.push(X.circ(x(170+d),y(v),1.75));for(const v of [283,420.5])holes.push(X.circ(x(v+d),y(295),2.75))}
X.body();X.front(holes);X.on(F);
tx('RTS',4,x(161),y(112),{w:900,it:1,color:TEAL});
const COL=i=>i<8?'#7ce22c':i<9?'#ffd21f':'#ff2a22';
for(const [s,L,d] of SYS){const u=v=>x(v+d);
 tx('SYSTEM '+L,2.5,u(430),y(116),{color:TEAL,w:500});
 [['4','TO 4W',155.5,157],['2','TO 2W',229,227]].forEach(([w,,v,q],j)=>{const g=new T.Group;put(g,rb(62.3,6,1,.3,m('#17181a',.6),.1),0,0,-.55);const n=k.screen(61*S,4.6*S,1000,(c,a,b,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,a,b);const lit=st&&st[s+w]||0;for(let i=0;i<10;i++){const X0=a/2+(i-4.5)*a*.1;c.globalAlpha=i<lit?1:.2;c.fillStyle=COL(i);c.fillRect(X0-a*.039,b*.17,a*.078,b*.66)}c.globalAlpha=1});put(g,n,0,0,.47);X.put(s+'m'+w,g,u(429),y(v),{zoom:4.5});
  const e=new T.Group,t=new T.Group;put(e,cy(1.7,.1,HOLE),0,0,-4);put(t,cy(1.5,.6,m('#4a4c4e')),0,0,-3.6);put(t,bb(2.4,.45,.06,HOLE),0,0,-2.98);e.add(t);const f=st=>t.rotation.z=-((st&&st[s+'t'+w])||0)*.19;k.screens.push(f);f();put(F,k.part(s+'t'+w,e,{zoom:3}),u(170),y(j?230:155),.3);
  tx('TO',2.1,u(676),y(q-8),{color:TEAL});tx(w+'W',2.1,u(676),y(q+8),{color:TEAL})});
 ['-15','-12','-9','-6','-3','0','+3','+6','+9','+12'].forEach((t,i)=>tx(t,2.1,u(229+i*44.1),y(192),{color:TEAL,w:500}));tx('LEVEL',2.1,u(155),y(183),{color:TEAL});tx('SET',2.1,u(152),y(204),{color:TEAL});
 const sel=(id,v,key)=>{const g=new T.Group,q=new T.Group;put(g,cy(2.7,.1,HOLE),0,0,-2.6);put(q,cy(2.45,2.2,ZN),0,0,-2.5);put(q,bb(.75,4.5,.08,m('#2a2b2c')),0,0,-.31);g.add(q);const f=st=>q.rotation.z=-(((st&&st[key])??2)-2)*Math.PI/4;k.screens.push(f);f();X.put(id,g,u(v),y(295),{zoom:3})};
 sel(s+'ref',283,s+'ref');sel(s+'ch',420.5,s+'ch');
 for(const [t,a,b] of [['+4dB',285,268],['0dB',251,284],['-10dB',238,303],['+8dB',322,282],['+12dB',328,303],['2',421,268],['1',394,284],['BAL',456,282],['OFF',385,302],['OFF',458,303],['2W CHAN SEL',573,269],['1',526,322],['2',572,322],['BAL',619,323]])tx(t,1.75,u(a),y(b),{w:500});
 tx('4W LEVEL',1.75,u(295),y(341),{w:500});tx('REF SEL',1.75,u(292),y(357),{w:500});
 [526,572,618].forEach((v,i)=>X.lamp(s+'led',u(v),y(295),3.5,3.5,'#1c1d1f',st=>!st.off&&(st[s+'ch']??-1)==i+1?'#c9d4ff':0,{r:1.74}))}
X.lamp('pwr',x(170),y(294),2.8,7.5,'#3f4b38',st=>st.off?0:'#7ce22c');tx('POWER',2.5,x(169),y(346),{w:500});tx('DSI-2008',3.1,x(1359),y(352),{it:1,w:700,color:TEAL});
/* ---------- rear ---------- */
const u=v=>(v-852)/6.56,w=v=>(733.5-v)/5.2;
X.rear([],[[198,665],[208,748,2.6],[198,800],[1500,665],[1491,717,2.6],[1500,800]].map(([a,b,r])=>[u(a),w(b),r||3]));X.on(B);
const D=(a,b,t,r)=>{const h=a/2,v=b/2;return [[-h+r,v],[h-r,v],[h-r*.3,v-r*.3],[h,v-r],[h-t,-v+r],[h-t-r*.35,-v+r*.35],[h-t-r,-v],[-h+t+r,-v],[-h+t+r*.35,-v+r*.35],[-h+t,-v+r],[-h,v-r],[-h+r*.3,v-r*.3]]};
const db=male=>{const g=new T.Group;put(g,P.pl(X.rr(0,0,28,3.2,1.6,6),.12,m('#3a3b3c')),0,0,.01);put(g,X.holed(D(19.4,11.3,2,2.4),[D(16.6,8.4,1.6,1.8)],2.6,P.NI,.3),0,0,0);put(g,P.pl(D(16.7,8.5,1.6,1.8),male?.3:2.4,male?BLACK:m('#3d3f42',.6)),0,0,.02);for(let i=0;i<9;i++){const a=i<5?(male?-1:1)*(5.48-i*2.74):(male?-1:1)*(4.11-(i-5)*2.74),b=i<5?1.4:-1.4;if(male)put(g,cy(.5,2.1,P.GOLD,{top:.35}),a,b,.3);else put(g,cy(.55,.06,HOLE),a,b,2.42)}return g};
const rj=()=>{const g=new T.Group,o=[[-5.3,5],[5.3,5],[5.3,-1.4],[3.4,-1.4],[3.4,-3.4],[1.8,-3.4],[1.8,-5],[-1.8,-5],[-1.8,-3.4],[-3.4,-3.4],[-3.4,-1.4],[-5.3,-1.4]];put(g,X.holed(X.rr(0,0,14.2,13.4,.4,3),[o],1.2,m('#8f8d86',.7),.1),0,0,0);put(g,bb(11,10.6,.05,HOLE),0,0,.03);for(let i=0;i<6;i++)put(g,bb(.4,3.4,.1,P.GOLD),(i-2.5)*1.02,2.9,.1);return g};
const xf=()=>{const g=new T.Group;put(g,rg(11.6,8.7,2.2,BLACK),0,0,0);put(g,cy(8.7,1.5,m('#17181a',.55)),0,0,0);for(const [a,b] of [[-4.2,.3],[4.2,.3],[0,-3.9]]){put(g,cy(1.35,.08,HOLE),a,b,1.5);put(g,rg(1.05,.7,.12,P.GOLD),a,b,1.5)}return g};
const port=(id,g,a,b,z=5)=>X.put(id,g,u(a),w(b),{zoom:z});
for(const [s,L,c,r,q] of [['b','B',381,532,678],['a','A',1157,1003,862]]){port(s+'aux',db(1),c,687);port(s+'db',db(0),c,768);port(s+'rj',rj(),r,770);port(s+'xlr',xf(),q,725);
 for(const [t,a,b] of [['AUX',c,645],['J4'+L,c,728],['J3'+L,c,813],['J2'+L,r,815],['J1'+L,q,805]])tx(t,2.1,u(a),w(b),{w:500});for(const [a,b] of [[-66,665],[65,785]])put(B,cy(1.8,.12,m('#6e6d6a',.6)),u(q+a),w(b),.02)}
for(const [t,a,b,h] of [['4 WIRE SYSTEM',459,829,2.1],['2 WIRE SYSTEM',779,821,2.1],['4 WIRE SYSTEM',1097,829,2.1],['Made in U.S.A.',860,639,2],['J5 POWER',1342,653,2],['+5V  3A',1338,668,1.8],['+15V  1.6A',1339,683,1.8],['-15V  0.3A',1340,697,1.8],['+5V',1256,755,1.8],['RTN',1427,754,1.8],['+15V',1268,797,1.8],['-15V',1403,797,1.8],['RTN',1343,814,1.8]])tx(t,h,u(a),w(b),{w:500});
{const g=new T.Group;put(g,rg(8.7,7.3,1.4,P.NI),0,0,0);put(g,rg(7.2,5.9,3,P.CHR),0,0,0);put(g,cy(5.9,.8,m('#5b5d5f',.7)),0,0,0);put(g,bb(2,1.7,.1,HOLE),0,5,.8);for(let i=0;i<5;i++){const a=(-160+i*35)*Math.PI/180;put(g,cy(.75,.08,HOLE),Math.cos(a)*3.9,Math.sin(a)*3.9,.8)}port('din',g,1343,751)}
X.done()}
