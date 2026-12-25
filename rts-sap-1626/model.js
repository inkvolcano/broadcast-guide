/* 3D models of the RTS SAP-1626 (a), SAP-612 (b) and BOP-220 (c). Sizes in mm, S = units per mm, z = 0 at the front.
   Places from the drawings in the manuals (figures 2-9 and 3-1, sheets AS6866, AS6867, AS4689) and the maker's front drawings; shape, colors and lettering also from photos.
   Built on RUKit (rts-rvon-io/ru.js). Needs HDParts, TWKit and SAP. */
function SAPModel(k,id){
const S=.024,big=id=='a',DEP=big?249.6:id=='b'?196:127,R=RUKit(k,{s:S,dep:DEP,bw:431.8}),{T,P,m,F,B,root,holed,circ,rr,bb,HOLE,BLACK,ZN}=R,{put,cy,rg,rb}=P;
const st=SAP.start(id),my=s=>s&&s.id==id?s:st,INK='#1d1e20',GRAY=m('#7b7a75',.86),DK=m('#0c0d0e',.6);
const metal=(a,b,mt=.55)=>{const v=document.createElement('canvas');v.width=512;v.height=128;const c=v.getContext('2d'),g=c.createLinearGradient(0,0,512,40);a.forEach((q,i)=>g.addColorStop(i/(a.length-1),q));c.fillStyle=g;c.fillRect(0,0,512,128);for(let i=0;i<220;i++){c.fillStyle=`rgba(${i%2?255:0},${i%2?240:0},${i%2?200:0},.025)`;c.fillRect(0,(i*37)%128,512,1+i%3)}const t=new T.CanvasTexture(v);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;const q=k.mat('#ffffff',{metalness:mt,roughness:.42});q.map=t;q.color.set(b||'#8f8f8f');return q};
const GOLD=metal(['#8c7a45','#a98a5c','#8f8a52','#a57f62','#93804a'],'#8a8a8a'),SILV=metal(['#8f999e','#a4aeb3','#8a959b','#9aa5aa'],'#686562');
const add=(g,pid,o,x,y,z=0,e={})=>put(g,k.part(pid,o,{zoom:4,...e}),x,y,z),tx=(g,t,h,x,y,z=.02,o={})=>{R.ink(o.c||INK);R.on(g,z);return R.tx(t,h,x,y,{w:500,...o})},line=(g,p,w=.35,z=.02)=>{R.ink(INK);R.on(g,z);R.path(p,w)};
const head=(g,t,x0,x1,y,h,lw,z=.02,drop=0)=>{const c=(x0+x1)/2;line(g,[...(drop?[[x0,y-drop]]:[]),[x0,y],[c-lw/2,y]],.35,z);line(g,[[c+lw/2,y],[x1,y],...(drop?[[x1,y-drop]]:[])],.35,z);tx(g,t,h,c,y,z)};
const rack=(y,x=233.4,w=10.4,h=6.6)=>[-1,1].flatMap(a=>[-1,1].map(b=>rr(a*x,b*y,w,h,h/2-.1,8)));
const under=(w,d,y)=>{const u=new T.Group;put(u,rb(w,d,.12,.5,k.mat('#4c4d4c',{roughness:.85})),0,0,0);put(u,P.text('UNDERSIDE NOT CONFIRMED',10,{color:'#e4e6e6'}),0,0,.2);const f=k.face(root,'bottom',0,-y*S,-DEP*S/2);put(f,k.part('under',u,{zoom:14}),0,0,0)};
/* XLR: male or female, in a square plate or bare with two screws */
const xlr=(n,male,plate)=>{const g=new T.Group,bk=m('#101113',.5),pl=k.mat('#77766f',{metalness:.55,roughness:.45}),TAB=k.mat('#8d8c86',{metalness:.75,roughness:.32});
 if(plate){put(g,holed(rr(0,0,26.4,35.6,1.4,5),[circ(0,-1,10.6)],2.4,pl,.3),0,0,0);R.phil(g,-9.6,13.6,2.4,2.1);R.phil(g,9.8,-14,2.4,2.1);put(g,cy(1.9,.1,m('#6a6962',.6)),-9.8,-14,2.45);put(g,P.text(String(1),1.6,{color:'#55544e'}),10.2,13.4,2.5)}
 else{put(g,rg(10,8.9,1.6,bk),0,0,0);if(!male){R.phil(g,-10.4,9.6,0,1.9,DK);R.phil(g,10.4,-9.6,0,1.9,DK)}}
 const q=new T.Group,r=plate?9.6:8.9,Z=plate?.4:0;put(q,cy(r+.9,.08,HOLE),0,0,.03);
 const pt=n==4?[[-3.4,2.6],[3.4,2.6],[4,-2.8],[-4,-2.8]]:[[-3.7,1.4],[3.7,1.4],[0,-3.9]];
 if(male){for(const [x,y] of pt)put(q,cy(1.2,4.4,P.GOLD,{seg:16,top:.8}),x,y,.1);put(q,bb(3,1,1.6,bk),0,8,0)}
 else{put(q,cy(plate?8.9:8.1,2.2,m('#1a1b1d',.5)),0,0,.1);for(const [x,y] of pt){put(q,cy(1.55,.05,HOLE,{seg:18}),x,y,2.32)}put(q,rb(9,6.2,2.2,2.2,TAB,.4),0,plate?12:10.6,plate?1.9:1.7);put(q,R.lift(P.text('PUSH',1.7,{color:'#3a3b3c'})),0,plate?12:10.8,plate?4.14:3.94)}
 put(g,q,0,plate?-1:0,Z);return g};
/* 50-pin connector. male: with a tongue */
const telco=(male,mt)=>{const g=new T.Group,o=(w,h)=>[[-w/2+1.6,h/2],[w/2-1.6,h/2],[w/2,h/2-1.6],[w/2-1.6,-h/2+1.6],[w/2-3.4,-h/2],[-w/2+3.4,-h/2],[-w/2+1.6,-h/2+1.6],[-w/2,h/2-1.6]];put(g,holed(o(67,13.4),[male?o(63.6,10.2):rr(0,0,58.6,4.8,.5,2)],8,mt,.4),0,0,0);put(g,bb(62,9.6,.08,HOLE),0,0,.4);
 if(male){put(g,rb(58,4.4,7,.5,m('#1a2a4c',.5),.2),0,0,.3);for(let i=0;i<25;i++)for(const s of [-1,1])put(g,bb(1.2,.24,5.6,P.GOLD),(i-12)*2.16,s*2.3,1.2)}
 else for(let i=0;i<25;i++)for(const s of [-1,1])put(g,bb(1.1,.7,5,k.mat('#8c8a80',{metalness:.7,roughness:.4})),(i-12)*2.16,s*1.75,.6);return g};
/* ---------- SAP-1626 ---------- */
if(big){const H=88,W=482.6;
 {const c=new T.Group;for(const s of [-1,1]){const u=new T.Group;u.rotation.y=s*Math.PI/2;put(c,u,s*(215.9-.02),0,-DEP/2+1);const L=DEP-5;put(u,bb(L,82,1.6,GOLD),0,0,-1.6);for(const [y,h] of [[40.3,1.6],[-40.3,1.6],[7,1.3],[-7,1.3]])put(u,bb(L,h,1.2,GOLD),0,y,0)}for(const s of [-1,1])put(c,bb(427,1,DEP-6,SILV),0,s*39.4-.5,-DEP+1.4);
  root.add(k.part('case',c,{zoom:18,at:[0,40*S,-DEP*.6*S],n:[0,.9,.45]}));const t=k.face(root,'top',0,40*S,-DEP*S);for(const x of [-206,206])for(const z of [10,238])R.phil(t,x,-z,-.02,2.3);under(410,DEP-24,40.02)}
 const WX=[[-122.6,60.4,6],[-56.6,53.2,5],[5.4,53.2,5],[67.5,53.2,5],[129.6,53.2,5]],WY=[10,-22.4],g=new T.Group;
 put(g,holed(rr(0,0,W,H,.5,2),[...rack(38.1),...WX.flatMap(([x,w])=>WY.map(y=>rr(x,y,w-1.2,28.2,2.4,5)))],3,GRAY,.2),0,0,-3);put(g,bb(420,80,.1,HOLE),0,0,-22);F.add(k.part('panel',g,{zoom:16,at:[190*S,-24*S,0],n:[0,0,1]}));
 let n0=0;WX.forEach(([x,w,n],i)=>{const from=i?n0-6:0;
  WY.forEach((y,row)=>{const g=new T.Group,dk=m('#101113',.62),iw=n*7.6+2,ih=11.8,d=-8,q=(a)=>{const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(a.flat().map(v=>v*S),3));G.setIndex([0,1,2,0,2,3]);G.computeVertexNormals();const o=k.mesh(G,m('#17181a',.7));o.material.side=T.DoubleSide;return o};
   put(g,holed(rr(0,0,w,29.4,3,6),[rr(0,0,w-4,25.4,1.6,4)],1.2,dk,.4),0,0,0);const a=w/2-2,b=12.7,e=iw/2,f=ih/2;
   for(const s of [-1,1]){put(g,q([[-a,s*b,.6],[a,s*b,.6],[e,s*f,d],[-e,s*f,d]]),0,0,0);put(g,q([[s*a,-b,.6],[s*a,b,.6],[s*e,f,d],[s*e,-f,d]]),0,0,0)}
   for(let j=0;j<n;j++){const px=(j-(n-1)/2)*7.6;put(g,bb(4.9,ih,.6,m('#1c1d1f',.55)),px-1.1,0,d-.6);const u=new T.Group;for(let t=0;t<6;t++)put(u,bb(1.7,1,1.6+Math.cos((t-2.5)*.45)*1.4,dk),0,(t-2.5)*2,0);put(g,bb(2.2,ih,.3,HOLE),px+2.6,0,d-.4);put(g,u,px+2.6,0,d-.2)}
   const sc=k.screen(n*7.6*S,7*S,n*48,(c,W2,H2,z)=>{const v=my(z)[(i?'e':'c')+(row+1)];c.clearRect(0,0,W2,H2);c.fillStyle='#1c1d1f';c.fillRect(0,0,W2,H2);c.fillStyle='#f0f0ec';c.textAlign='center';c.textBaseline='middle';for(let j=0;j<n;j++){const t=String(v[from+j]);c.font='600 '+(t.length>1?25:28)+'px Arial Narrow, Arial';c.save();c.translate((j+.5)*48-7,H2/2);if(t.length>1)c.scale(.8,1);c.fillText(t,0,0);c.restore()}});
   for(let j=0;j<n;j++){}put(g,sc,0,0,d+.05);add(F,(i?'ext':'cam')+(row+1),g,x,y,0,{zoom:i?4:4.4,at:[0,0,1*S]})});
  for(let j=0;j<n;j++)tx(F,String(from+j+1),2.6,x+(j-(n-1)/2)*7.6-1,29.8);n0+=n});
 head(F,'CAMERAS',-155,-91.5,35.9,2.5,18,.02,3.2);head(F,'EXTERNAL USER STATIONS',-84.5,157.6,35.9,2.5,45,.02,3.2);
 for(const [y,t] of [[10.2,'(CH-1)'],[-22.4,'(CH-2)']])['CHANNEL','SELECT',t].forEach((q,i)=>tx(F,q,2.4,-166.8,y+3.6-i*3.6));
 tx(F,'RTS SYSTEMS',3.4,-226,-15.2,.02,{align:'left',w:800});['TW INTERCOM SYSTEM','SOURCE ASSIGN PANEL','MODEL SAP1626'].forEach((t,i)=>tx(F,t,2.6,-226,-20.4-i*3.4,.02,{align:'left'}));
 /* back */
 const Z=1.6,X=x=>(x-1040)/3.367,Y=y=>(803-y)/3.3,bt=(t,h,x,y,o)=>tx(B,t,h,x,y,Z+.02,o);
 {const g=new T.Group;put(g,holed(rr(0,0,431,81.6,.5,2),[rr(X(541),Y(804),71.4,33,.5,2),rr(X(1594),Y(802),57,16,.5,2)],Z,SILV,.1),0,0,0);put(g,bb(420,74,.05,HOLE),0,0,-12);B.add(k.part('back',g,{zoom:15,at:[60*S,28*S,Z*S],n:[0,0,1]}));for(const x of [-200.5,200.5])for(const y of [34.6,-34.8])R.phil(B,x,y,Z,3.4)}
 const TG=m('#77797a',.5);[[Y(775),'J101'],[Y(834),'J103']].forEach(([y,j],i)=>{const g=new T.Group;put(g,telco(0,TG),0,0,-2.6);put(g,rb(7,10,3,.8,m('#c4c4bb',.6),.3),-39.4,0,1.6-Z);R.phil(g,-39.4,0,4.6-Z,2);R.phil(g,38.8,0,0,2.2);add(B,'out',g,X(541),y,Z,{zoom:4.6,at:[0,0,5*S]});bt(j,2.2,X(690),y+7.4);bt(i?'11-20':'1-10',2.4,X(384),y+(i?-7:8))});
 head(B,'TO EXTERNAL USER STATIONS',X(373),X(702),Y(727),2.6,54,Z+.02,3);bt('OUTPUTS',2.4,X(371),Y(803));
 {const g=new T.Group;for(const y of [32,-32])put(B,k.part('post',cy(3.1,38,k.mat('#5e4d26',{metalness:.7,roughness:.35}),{seg:6})),X(540),y,Z);put(g,holed(rr(0,0,25.2,73.4,.4,2),[circ(0,0,1.9)],1.6,SILV,.1),0,0,38);for(const y of [32,-32]){put(g,cy(5.4,5,k.mat('#8b8c8c',{metalness:.7,roughness:.35}),{seg:48}),0,y,39.6)}const q=k.part('clamp',g,{zoom:5,at:[0,0,40*S]});put(B,q,X(540),0,Z);k.extra('clamp',q)}
 [787,883.5,980].forEach((x,i)=>{add(B,'pgm',xlr(3,0,1),X(x),Y(853),Z,{at:[0,0,3*S]});bt(String(i+1),2.8,X(x),Y(776));bt('J'+(105+i),2.4,X(x),Y(927))});head(B,'PROGRAM INPUTS',X(733),X(1040),Y(757),2.6,33,Z+.02,2.6);
 [1106,1202.5,1299,1395].forEach((x,i)=>{add(B,'chan',xlr(4,0,1),X(x),Y(853),Z,{at:[0,0,3*S]});bt(['1-2-3','4-5-6','7-8-9','10-11-12'][i],2.8,X(x),Y(776));bt('J'+(111+i),2.4,X(x),Y(927))});head(B,'INTERCOM CHANNEL INTERCONNECT',X(1052),X(1453),Y(757),2.6,66,Z+.02,2.6);
 {const g=new T.Group,d=R.dsub(25,0,{nut:k.mat('#7d7140',{metalness:.7,roughness:.35})});g.add(d);add(B,'vie',g,X(1594),Y(802),Z-1.4,{at:[0,0,4*S]});for(const [x,y] of [[1482,749],[1706,749],[1482,802],[1706,802]])R.phil(B,X(x),Y(y),Z,2.5)}
 ['TW INTERCOM SYSTEM','SOURCE ASSIGN PANEL','MODEL SAP1626'].forEach((t,i)=>bt(t,2.7,X(1528),Y(712)-i*3.4,{align:'left'}));bt('J108',2.2,X(1716),Y(775));['INTERCONNECTION','TO MODEL VIE306'].forEach((t,i)=>bt(t,2.7,X(1527),Y(849)-i*3.4,{align:'left'}));['TELEX COMMUNICATIONS, INC.','MADE IN U.S.A.'].forEach((t,i)=>bt(t,1.9,X(1528),Y(888)-i*2.8,{align:'left'}))}
/* ---------- SAP-612 ---------- */
if(id=='b'){const H=44.4;
 {const c=new T.Group;put(c,bb(431,41,DEP-12,GOLD),0,0,-DEP+1);const tp=metal(['#6f6c56','#7d7a62','#66654f','#77725a'],'#676767',.4);tp.roughness=.62;for(const s of [-1,1])put(c,bb(431.8,.9,DEP-4.4,tp),0,s*20.9-.45,-DEP+1.2);root.add(k.part('case',c,{zoom:18,at:[0,21*S,-DEP*.5*S],n:[0,.9,.45]}));
  const t=k.face(root,'top',0,21.4*S,-DEP*S);for(const x of [-207,-71,71,207])for(const z of [9,DEP-14])R.phil(t,x,-(DEP-z),0,2.6);for(const s of [-1,1]){const u=new T.Group;u.rotation.y=s*Math.PI/2;put(root,u,s*215.9,0,-DEP/2);for(const x of [-60,60])R.phil(u,x,3,0,2.6)}under(414,DEP-20,21.5)}
 const PX=[...Array(24)].map((_,i)=>-197.7+31.8*(i>>1)+(i&1?14.7:0)),PY=p=>9.2-4.05*(p-1),g=new T.Group;put(g,holed(rr(0,0,482.6,H,.5,2),[...rack(15.9,232.9,10.4,7.2),...PX.map(x=>rr(x,-.6,2.6,29.8,1.29,8))],3,GRAY,.25),0,0,-3);put(g,bb(415,34,.1,HOLE),0,0,-6);F.add(k.part('panel',g,{zoom:16,at:[205*S,14*S,0],n:[0,0,1]}));
 const KN=m('#88898b',.62);PX.forEach((x,i)=>{const g=new T.Group,u=new T.Group,c=P.pl([[1.4,-5.1],[10.6,-4.6],[11.2,1.6],[8,2.5],[4.6,4],[1.4,5.1]],12.3,KN,.25);c.rotation.y=-Math.PI/2;put(u,c,6.15,0,0);put(u,bb(2,6,5,DK),0,0,-3.4);put(u,bb(12.35,.75,.25,m('#121315',.6)),0,-.9,10.95);put(u,bb(10.6,.12,.2,m('#8a8b8d',.6)),0,-2.6,10.85);g.add(u);let old;const f=z=>{const v=my(z).a[i];if(v!=old){old=v;u.position.y=PY(v)*S}};k.screens.push(f);f();add(F,i&1?'sw2':'sw1',g,x,0,0,{zoom:3.6,at:[0,0,11*S]});tx(F,i&1?'2':'1',2.2,x,-19.4,.02,{it:1})});
 for(let i=0;i<12;i++){for(let p=1;p<7;p++)tx(F,String(p),2,i==11?176:PX[i*2+1]+8.6,PY(p),.02,{it:1});tx(F,String(i+1),2.4,(PX[i*2]+PX[i*2+1])/2+1,17,.02,{it:1})}
 ['1','2','3','4','5 / Pgm 1','6 / Pgm 2'].forEach((t,i)=>tx(F,'Channel '+t,2.3,180,PY(i+1),.02,{it:1,align:'left'}));head(F,'OUTPUTS',-204,175,19.8,2.2,16);
 tx(F,'RTS SYSTEMS',3,-236,4.6,.02,{align:'left',w:800});['TW Intercom System','Model SAP612','Source Assign Panel'].forEach((t,i)=>tx(F,t,2.4,-236,.4-i*3.5,.02,{it:1,align:'left',w:600}));
 const Z=1.2,X=x=>(x-1500)/6.92,Y=y=>(180-y)/6.92,bt=(t,h,x,y,o)=>tx(B,t,h,x,y,Z+.02,{it:1,w:600,...o});
 {const g=new T.Group;put(g,bb(431,41,Z,k.mat('#6d623a',{metalness:.45,roughness:.5})),0,0,0);B.add(k.part('back',g,{zoom:14,at:[-190*S,14*S,Z*S],n:[0,0,1]}))}
 const BL=m('#0d5f94',.5);[53,113,170,228,286].forEach((x,i)=>{const g=new T.Group,c=rb(5.2,5.2,7.6,.4,BL,.3);put(g,rb(6,6,.1,.3,HOLE),0,0,.02);put(g,c,0,0,.2);const f=z=>c.position.z=(my(z).t[i]?-4.4:.2)*S;k.screens.push(f);f();add(B,'term',g,X(x),Y(232),Z,{at:[0,0,7*S]});bt('CH'+(i+2),2.4,X(x)+1.6,Y(278))});
 [378,504].forEach((x,i)=>{const g=new T.Group;put(g,rg(5.9,3.3,2.4,DK),0,0,0);put(g,cy(3.4,.06,HOLE),0,0,.05);put(g,rg(3.6,3.2,2.5,m('#2a2b2d',.4)),0,0,0);add(B,'pgm',g,X(x),Y(198),Z,{at:[0,0,2*S]});bt('PGM '+(i+1),2.4,X(x)+1.4,Y(278))});
 [650,810,970].forEach((x,i)=>{add(B,'chan',xlr(3,0),X(x),Y(181),Z,{at:[0,0,3*S]});bt(['CH 1-2','CH 3-4','CH 5-6'][i],2.4,X(x)+1,Y(278))});
 for(let i=0;i<12;i++){add(B,'out',xlr(3,1),X(1130+160*i),Y(181),Z,{at:[0,0,3*S]});bt(String(i+1),2.3,X(1192+160*i),Y(262))}
 ['Termination [200 ohms]','Internal: Switch - in','External: Switch - out'].forEach((t,i)=>bt(t,2.2,X(82),Y(113+i*19.5),{align:'left'}));bt('Tip - Hi',2.2,X(420),Y(121),{align:'left'});bt('Ring - Lo',2.2,X(420),Y(139),{align:'left'});
 head(B,'INPUTS',X(340),X(1040),Y(75),2.3,12,Z+.02);head(B,'OUTPUTS',X(1062),X(2970),Y(77),2.3,15,Z+.02);
 bt('TW Intercom System',2.2,X(1977),Y(299),{align:'left'});bt('Model SAP612  Source Assign Panel',2.2,X(2155),Y(299),{align:'left'});bt('TELEX COMMUNICATION, INC. Made in U.S.A.',2.1,X(2522),Y(299),{align:'left',w:500})}
/* ---------- BOP-220 ---------- */
if(id=='c'){const H=133.4,A=k.mat('#80633a',{metalness:.35,roughness:.5}),AL=k.mat('#7d6c4a',{metalness:.5,roughness:.42}),FZ=-90,BW=432,E=25.3;
 {const g=new T.Group;for(const s of [-1,1]){const e=new T.Group;put(e,holed(rr(0,0,E,H-2,1.4,4),[rr(s*4.2,28.6,10.4,6.8,3.3,8),rr(s*4.2,-28.6,10.4,6.8,3.3,8)],2.3,A,.3),s*(241.3-E/2),0,-2.3);const u=new T.Group;u.rotation.y=-s*Math.PI/2;put(u,bb(DEP-1,H-2,2.3,A),0,0,-2.3);put(e,u,s*(241.3-E),0,-DEP/2-.5);for(const y of [28,-28]){const q=new T.Group;q.rotation.y=-s*Math.PI/2;put(q,cy(2.6,.8,ZN,{seg:6}),0,0,0);put(q,cy(1.1,.06,HOLE),0,0,.82);put(e,q,s*(241.3-E),y,-38)}const o=new T.Group;o.rotation.y=s*Math.PI/2;put(e,o,s*(241.3-E+2.3),0,0);for(const y of [54,-54])for(const x of [97,120])R.phil(o,s*x,y,0,2.8);g.add(e)}F.add(k.part('ears',g,{zoom:12,at:[-229*S,0,0]}))}
 {const g=new T.Group;for(const s of [-1,1]){put(g,bb(BW,3,37,AL),0,s*(H/2-3.4),-DEP);for(const z of [0,8,15,29])put(g,bb(BW,1.6,2.4,AL),0,s*(H/2-1.2),-DEP+z+1)}put(g,bb(BW,3.4,3,AL),0,H/2-3.4,FZ-1);put(g,bb(BW,3.4,3,AL),0,-H/2+3.4,FZ-1);put(g,bb(BW-1,H-8,1.4,A),0,0,-DEP);root.add(k.part('case',g,{zoom:15,at:[0,64*S,-108*S],n:[0,.9,.45]}))}
 const w1=[[159.6,-1,23,98],[200,-1,26,98]],g=new T.Group;put(g,holed(rr(0,0,BW,H-8,.4,2),w1.map(a=>rr(...a,.4,2)),1.6,A,.1),0,0,-1.6);put(g,bb(80,112,.1,m('#1d1b10',.8)),178,0,-20);put(F,k.part('plate',g,{zoom:12,at:[20*S,-52*S,0],n:[0,0,1]}),0,0,FZ);
 const X=i=>-176.4+i*32.25,bt=(t,h,x,y,o)=>tx(F,t,h,x,y,FZ+.02,o);
 for(let i=0;i<20;i++){const r=i>9,x=X(i%10),y=r?-18:20;const u=xlr(3,1);u.scale.set(1.24,1.24,1.1);const q=new T.Group;q.add(u);add(F,'out',q,x,y,FZ,{at:[0,0,3*S]});bt(String(i+1),2.8,x,y+15.6);bt('J'+(101+i),2.5,x-8.8,y-16.4,{align:'center'})}
 for(const [x,y] of [[-176.4,44.6],[2,44.4],[-176.4,-43.6],[2.6,-43.2],[179,44],[179,-43]])R.phil(F,x,y,FZ,3.3);
 w1.forEach(([x],i)=>{const u=new T.Group,c=telco(1,m('#101f4e',.45)),e=k.mat('#8d8f90',{metalness:.7,roughness:.35});for(const s of [-1,1]){const h=holed([[-7,-5.6],[2,-5.6],[7,-2],[7,2],[2,5.6],[-7,5.6]].map(([a,b])=>[s*a,b]),[circ(s*1.6,0,1.9)],1.2,e,.1);put(u,h,s*37.6,0,1)}u.add(c);u.rotation.z=Math.PI/2;const q=new T.Group;q.add(u);add(F,'in',q,i?196:160.2,8,FZ-6,{zoom:5,at:[0,0,8*S]});bt('FROM SAP1626',2.5,i?200:158,57);bt(i?'J101':'J103',2.5,i?200:158,53.4);bt(i?'J122':'J121',2.6,i?186:147.8,-54)});
 bt('RTS TELEX',3.6,-154,60,{align:'left',w:800});['TW INTERCOM SYSTEM','MODEL BOP 220','CONNECTOR TRANSLATION ASSEMBLY'].forEach((t,i)=>bt(t,2.6,-154,54.4-i*3.6,{align:'left'}));head(F,'CONNECTIONS TO USER STATIONS',-199,134.6,39.8,2.8,68,FZ+.02,18)}
R.done()}
