/* 3D model of the Pliant CrewCom CCU-22 and CCU-44: 482.6 x 43.9 x 296.7 mm (manual, page 41). S = 0.024 units per mm, z = 0 at the front panel.
   Front and backs are measured from the line drawings on pages 13, 15 and 16, colors from a dealer's product photos. Needs HDParts, TWKit and lcd.js. */
function CCUModel(k,two){
const S=.024,DEP=296.7,X=TWKit(k,S,{dep:DEP}),{T,P,F,B,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P;
const PAN=m('#101113',.5),LID=m('#070708',.88),BTN=m('#1b1c1e',.42),BLK=m('#0c0d0e',.55),RIM=k.mat('#54575b',{metalness:.6,roughness:.34}),SHELL=k.mat('#c9cbcd',{metalness:.75,roughness:.32}),WH='#eceeee',H=43.9,W=482.6;
/* points of the front drawing: L = left half, R = right half */
const L=x=>(1.15*x-2212)/9.405,R=x=>(1.15*x+88)/9.405,Y=y=>(305.5-1.15*y)/9.405,Y2=y=>Y(y-521.7),arc=(cx,cy0,r,a,b,n=24)=>[...Array(n+1)].map((_,i)=>{const q=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(q)*r,cy0+Math.sin(q)*r]});
/* ---------- front panel ---------- */
{const g=new T.Group,sl=[];for(const s of [-1,1])for(const y of [Y2(658),Y2(917)])sl.push(rr(s*R(1825),y,10.4,7.2,3.6,8));put(g,holed(rr(0,0,W,H,.5,2),sl,3,PAN,.3),0,0,-3);
 F.add(k.part('ears',g,{zoom:13,at:[R(1643)*S,0,3*S],n:[.2,.2,1]}));
 for(const s of [-1,1]){const q=new T.Group;put(q,rb(10.1,41.3,6,1.2,BLK,.7),0,0,0);for(const y of [-11.1,11.1])X.phil(q,0,y,6,3,CHR);put(g,q,s*R(1643),0,0)}}
/* raised plates around the display and the logo side, with round cut-outs for the arrow keys and the power switch */
const nx=R(120),ny=Y2(787),px=R(1497),py=Y2(787),yt=Y(95),yb=Y(437);
{const plate=(o)=>{put(F,holed(o,[],.9,RIM,.45),0,0,0);const c=o.reduce((a,p)=>[a[0]+p[0]/o.length,a[1]+p[1]/o.length],[0,0]);return o};
 const cur=(cx,r,a,b)=>arc(cx,ny,r,a,b),x0=L(661),x1=R(17),A=Math.asin((yt-6.2-ny)/21.3)*180/Math.PI,A2=Math.asin((yt-6.2-py)/16)*180/Math.PI;
 const o1=[...arc(x0+3.4,yt-3.4,3.4,90,180,8),...arc(x0+3.4,yb+3.4,3.4,180,270,8),...arc(x1-2.6,yb+2.8,2.8,-90,45,8),...cur(nx,21.3,180+A,180-A),...arc(x1-2.6,yt-2.8,2.8,-45,90,8)];
 const o2=[...arc(R(223)+3.2,yt-2.8,2.8,90,225,8),...cur(nx,21.3,A,-A),...arc(R(223)+3.2,yb+2.8,2.8,135,270,8),...arc(R(1459)-3.2,yb+2.8,2.8,-90,45,8),...cur(px,15.6,180+Math.abs(A2),180-Math.abs(A2)),...arc(R(1459)-3.2,yt-2.8,2.8,-45,90,8)];
 const inset=o=>{const n=o.length,ar=o.reduce((s,p,i)=>{const q=o[(i+1)%n];return s+p[0]*q[1]-q[0]*p[1]},0)>0?1:-1;return o.map((p,i)=>{const a=o[(i-1+n)%n],b=o[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [p[0]-ar*dy/l*.75,p[1]+ar*dx/l*.75]})};
 for(const o of [o1,o2]){plate(o);put(F,holed(inset(o),[],.5,PAN,0),0,0,.62)}}
const Z=1.12;X.on(F,Z);
/* ---------- display ---------- */
{const g=new T.Group,w=(1785-798)*1.15/9.405,h=(403-111)*1.15/9.405;put(g,holed(rr(0,0,w,h,.3,2),[rr(0,0,w-5,h-4.6,.6,3)],.9,BLK,.35),0,0,0);put(g,bb(w-4.6,h-4.4,.1,HOLE),0,0,0);const q=k.screen(115.4*S,28.85*S,1024,(c,a,b,s)=>CCULCD(c,a,b,s.lcd||{}));put(g,q,0,0,.35);
 X.put('lcd',g,L(1291.5),Y(257),{zoom:5.4})}
/* ---------- buttons ---------- */
const lit=new T.MeshBasicMaterial({color:'#fff',toneMapped:false});
const key=(id,x,y,side,t,sym)=>{const g=new T.Group,w=side?13:17.6,h=10.4,r=h/2,o=side<0?[...arc(-w/2+r,0,r,90,270,18),...arc(w/2-1,-r+1,1,-90,0,4),...arc(w/2-1,r-1,1,0,90,4)]:side>0?[...arc(w/2-r,0,r,-90,90,18),...arc(-w/2+1,r-1,1,90,180,4),...arc(-w/2+1,-r+1,1,180,270,4)]:rr(0,0,w,h,r,10);
 put(g,holed(o.map(p=>[p[0]*1.05,p[1]*1.06]),[],.1,HOLE,0),0,0,0);put(g,holed(o,[],2.5,BTN,.7),0,0,.05);X.on(g,3.25);X.ink(WH);let q;if(t)q=tx(t,2.5,side<0?.8:0,0,{w:700});if(sym=='home'){X.path([[-2.4,.1],[0,2.2],[2.4,.1]],.36);X.path([[-1.6,.4],[-1.6,-1.9],[-.6,-1.9],[-.6,-.4],[.6,-.4],[.6,-1.9],[1.6,-1.9],[1.6,.4]],.32)}if(sym=='menu')for(let i=0;i<4;i++){const v=1.6-i*1.07;X.path([[-1.2,v],[1.9,v]],.42);X.path([[-2.1,v],[-1.7,v]],.42)}
 X.on(F,Z);X.put(id,g,x,y,{zoom:3.4,press:.02});return q};
X.on(F,0);{const q=key('talk',L(550),Y(161),0,'TALK'),b=q.material.clone();q.material=b;const s=st=>{b.color.set(st.talk?'#ffffff':'#8d9194')};k.screens.push(s);s({})}
{const g=new T.Group,q=rb(8.6,4,.06,2,new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.35,toneMapped:false}));q.userData.ink=1;q.traverse(e=>e.userData.ink=1);put(F,q,L(550),Y(161),3.2);const s=st=>q.visible=!!st.talk;k.screens.push(s);s({})}
key('wired',L(734),Y(161),-1,'WIRED');key('packs',L(734),Y(257),-1,'PACKS');key('local',L(734),Y(352),-1,'LOCAL');key('home',L(1851),Y(161),1,0,'home');key('menu',L(1851),Y(352),1,0,'menu');
/* arrow keys: four curved keys around the round enter key */
{const g=new T.Group,seg=a=>{const o=[...arc(0,0,17.2,a-37,a+37,20),...arc(0,0,11.8,a+31,a-31,16)];put(g,holed(o,[],2,BTN,.55),0,0,0)};[0,90,180,270].forEach(seg);X.on(F,0);X.put('nav',g,nx,ny,{zoom:4.4,at:[0,14.6*S,2.4*S]});
 const e=new T.Group;put(e,rg(7.4,6.7,.5,HOLE),0,0,0);put(e,cy(6.7,2.6,BTN,{top:6.1}),0,0,0);X.on(e,2.6);X.ink(WH);const p=rr(-.4,0,5,7.4,1.2,4);X.path([...p,p[0]],.3);X.path([[3.1,3.4],[3.1,-.4],[.6,-.4]],.32);X.path([[1.5,.5],[.4,-.4],[1.5,-1.3]],.4);X.on(F,0);X.put('enter',e,nx,ny,{zoom:3.6,press:.02})}
/* ---------- headset socket and volume ---------- */
{const g=new T.Group;put(g,cy(11.9,1.6,m('#1d1e20',.4),{top:11.2,seg:64}),0,0,0);put(g,rg(9.7,8.2,1.4,m('#2b2c2f',.35)),0,0,1.4);put(g,cy(8.2,.1,HOLE),0,0,1.62);for(const [x,y] of [[319,267],[387,259],[337,297],[371,291]]){const a=(x-354)*1.15/9.405,b=(267-y)*1.15/9.405;put(g,rg(1.35,1,.2,GOLD),a,b,1.7);put(g,cy(1,1.1,GOLD,{top:.7}),a,b,1.7)}put(g,bb(3.2,.8,1.3,m('#2b2c2f',.4)),0,7.6,1.5);X.put('hs',g,L(354),Y(267),{zoom:4})}
{const g=new T.Group,q=new T.Group;put(g,cy(11.4,.6,BLK,{seg:64}),0,0,0);put(q,cy(10.6,6,BLK,{seg:64,top:9.6}),0,0,.4);for(let i=0;i<10;i++){const a=i/10*6.2832+Math.PI/2,b=bb(1.1,.9,5.2,m('#3a3c3f',.5));b.rotation.z=a;put(q,b,Math.cos(a)*10,Math.sin(a)*10,.8)}put(q,cy(7.6,9.2,m('#232528',.4),{seg:64,top:7.2}),0,0,.4);put(q,rg(7.4,6.9,.4,k.mat('#6d7073',{metalness:.7,roughness:.35})),0,0,9.3);put(q,cy(6.9,.12,k.mat('#3c3e41',{metalness:.35,roughness:.42})),0,0,9.45);g.add(q);const s=st=>q.rotation.z=-((st.vol??5)-5)*27*Math.PI/180;k.screens.push(s);s({});X.put('vol',g,L(550),Y(320),{zoom:4})}
/* ---------- names, USB, power ---------- */
X.on(F,Z);X.ink('#a9adb0');tx('CREWCOM',3.7,R(516),Y2(723),{w:700});tx('CCU-'+(two?22:44),1.9,R(622),Y2(757),{w:600});X.ink('#c3c6c8');tx('P L I A N T',6,R(1040),Y2(862),{w:700});X.ink('#9b9fa2');tx('T E C H N O L O G I E S',1.8,R(1040),Y2(909),{w:500});
{const o=rr(R(514.5),Y2(869.5),47,16.6,8.3,12),i=rr(R(514.5),Y2(869.5),45.6,15.2,7.6,12);put(F,holed(o,[i],.35,RIM,.12),0,0,Z);
 const g=new T.Group;put(g,rb(8.3,3.4,.2,.8,HOLE),0,0,0);put(g,holed([[-3.6,1.2],[-3.6,-.2],[-2.7,-1.2],[2.7,-1.2],[3.6,-.2],[3.6,1.2]],[[[-3.2,.9],[-3.2,-.1],[-2.5,-.85],[2.5,-.85],[3.2,-.1],[3.2,.9]]],.5,CHR,.05),0,0,.1);put(g,bb(4.6,.6,.5,m('#222427',.6)),0,.25,.1);X.put('usbm',g,R(420),Y2(892),{zoom:3});
 const u=new T.Group;put(u,holed(rr(0,0,14.8,7.6,.5,3),[rr(0,0,12.4,5.2,.2,2)],.6,CHR,.12),0,0,0);put(u,bb(12.6,5.4,.05,HOLE),0,0,.02);put(u,bb(11.2,1.9,.5,m('#e6e6e2',.5)),0,1,.06);for(let i=0;i<4;i++)put(u,bb(1.1,.25,.45,GOLD),(i-1.5)*2.4,-.1,.08);X.put('usba',u,R(602),Y2(872),{zoom:3})}
X.on(F,0);{const g=new T.Group,q=new T.Group;put(g,cy(11.4,1.2,BLK,{top:10.8,seg:64}),0,0,0);put(g,rg(9.4,8.3,1.4,m('#1b1c1e',.35)),0,0,1);put(g,cy(8.3,.1,HOLE),0,0,1.2);put(q,cy(7.7,3,m('#151618',.35),{seg:64,top:7.3}),0,0,0);X.on(q,3);X.ink(WH);X.path([...circ(0,3.9,1.5,24),[1.5,3.9]],.42);X.path([[0,-1.9],[0,-5.2]],.5);put(g,q,0,0,.6);const s=st=>q.rotation.x=st.lcd?.off?-.13:.13;k.screens.push(s);s({});X.on(F,0);X.put('power',g,px,py,{zoom:4})}
/* ---------- case ---------- */
const BW=434,BH=40.7;
{const g=new T.Group;for(const s of [-1,1])put(g,bb(1.4,BH-1.4,DEP-3.5,LID),s*(BW/2-.7),0,-DEP+.5);put(g,bb(BW,1.2,DEP-3.5,LID),0,-BH/2+.6,-DEP+.5);root.add(k.part('case',g,{zoom:16,at:[BW/2*S,0,-140*S],n:[1,.2,.4]}));
 const v=bb(BW,1.2,DEP-3.5,LID),q=new T.Group;put(q,v,0,BH/2-.6,-DEP+.5);root.add(k.part('lid',q,{zoom:15,at:[0,BH/2*S,-140*S],n:[0,1,.35]}))}
/* ---------- back ---------- */
/* a(x): first half of the drawing on page 15, b(x): second half; both in mm from the middle */
const f=1.1/10.2,a=x=>x*f-210.2,b=x=>x*f+5.49,ra=y=>(219.5-y)*f,rb2=y=>(656-y)*f,c=x=>(x-567)/2.244,cc=y=>(926.5-y)/2.244;
put(B,bb(BW-2.6,BH-1.6,1.4,m('#131416',.6)),0,0,-1.4);X.on(B);X.ink(WH);
const pill=(t,x,y,h=2.2,br=1)=>{const w=Math.max(h+1.1,String(t).split('\n').reduce((z,l)=>Math.max(z,l.length),0)*h*.74+1.8),n=String(t).split('\n').length,hh=(h+.9)*n;put(B,rb(w,hh,.12,Math.min(hh/2,1.5),new T.MeshBasicMaterial({color:P.C('#dfe2e2')})),x,y,.1);X.on(B,.14);X.ink('#111');tx(t,h,x,y,{w:700});X.on(B);X.ink(WH);if(br&&String(t).length>2)for(const s of [-1,1])X.path(arc(x+s*(w/2-1.2),y,2.2,s>0?-42:138,s>0?42:222,8),.35)};
const box=(x0,x1,y0,y1)=>{const r=1.6,o=rr((x0+x1)/2,(y0+y1)/2,x1-x0,y0-y1,r,5);X.path([...o,o[0]],.22);for(const [q,s,u] of [[x0,1,1],[x1,-1,1],[x0,1,-1],[x1,-1,-1]]){const cy0=u>0?y0:y1;X.path(arc(q+s*r,cy0-u*r,r,s>0?(u>0?90:180):(u>0?0:-90),s>0?(u>0?180:270):(u>0?90:0),6),.6)}};
/* RJ45 opening; up = lever side at the top; lights at the lever side, as in the drawing */
const jk=(g,x,y,up,col)=>{const q=new T.Group,o=[[-6.1,5],[6.1,5],[6.1,-2.2],[3,-2.2],[3,-3.9],[2,-3.9],[2,-5],[-2,-5],[-2,-3.9],[-3,-3.9],[-3,-2.2],[-6.1,-2.2]];put(q,holed(o,[],.08,HOLE,0),0,0,.01);for(let i=0;i<8;i++)put(q,bb(.5,2.8,.35,GOLD),(i-3.5)*1.02,3.2,.05);if(col)for(const s of [-1,1])put(q,rb(3,1.7,.25,.15,m(col,.4)),s*4.6,-3.4,.1);if(up)q.rotation.z=Math.PI;put(g,q,x,y,1.35)};
const face=(w,h)=>{const g=new T.Group;put(g,rb(w,h,1.3,.3,SHELL,.12),0,0,0);return g},GR='#3f7d49';
const fib=()=>{const g=new T.Group;put(g,holed(rr(0,0,15.4,10.6,.3,2),[rr(-3.4,.2,5.4,7.4,.3,2),rr(3.4,.2,5.4,7.4,.3,2)],3.4,m('#1f4fae',.45),.2),0,0,0);put(g,bb(15,10,.1,HOLE),0,0,.1);for(const s of [-1,1])put(g,rg(1.25,.55,2.4,P.WHT),s*3.4,-.3,.2);return g};
const led=(g,x,y)=>{put(g,cy(1.35,.2,HOLE),x,y,0);put(g,cy(1,.5,m('#3c8f45',.4),{top:.7}),x,y,.1)};
const XC=['#d9dcdc','#8d9194'];
const xm=(g,x,y)=>{const q=new T.Group;put(q,rg(11,8.3,1.8,SHELL),0,0,0);put(q,cy(8.3,.1,HOLE),0,0,.3);for(const [u,v] of [[-4,0],[4,0],[0,-4]])put(q,cy(1.2,1.7,GOLD,{top:.8}),u,v,.4);put(q,bb(1.7,1.4,1.4,SHELL),5.9,5.9,.3);put(g,q,x,y,0)};
const xf=(g,x,y)=>{const q=new T.Group;put(q,rg(11,8.4,1.8,SHELL),0,0,0);put(q,cy(8.4,1.5,m('#4b4d50',.5),{seg:48}),0,0,.2);for(const [u,v] of [[-4,0],[4,0],[0,-4]]){put(q,cy(1.4,.05,HOLE),u,v,1.72)}put(q,holed([[-3,10],[3,10],[4.4,12.6],[4,16.6],[-4,16.6],[-4.4,12.6]],[],1.6,SHELL,.35),0,0,.4);X.on(q,2.4);X.ink('#6b7074');tx('PUSH',1.9,0,14.6,{w:700});X.on(B);X.ink(WH);put(g,q,x,y,0)};
const scr=(g,x,y)=>X.phil(g,x,y,0,2.6,m('#26282b',.42));
/* power */
{const g=new T.Group;put(g,rb(21.6,35.6,1.6,1.6,BLK,.4),0,0,0);const o=[[7.8,-12.4],[7.8,12.4],[-3.4,12.4],[-8.2,7.4],[-8.2,-7.4],[-3.4,-12.4]];put(g,holed(rr(-.2,0,20.4,27.6,2.6,5),[o],2.2,m('#1f2123',.5),.4),0,0,1.4);put(g,holed(o,[],.1,HOLE,0),0,0,1.65);for(const [x,y] of [[2.2,7],[-1.8,0],[2.2,-7]])put(g,bb(4,1.9,2.6,NI),x,y,1.7);X.put('ac',g,a(90),0,{zoom:4.4});const q=tx('100-240V ~ 50/60Hz',1.6,-BW/2+3.6,0,{w:600});q.rotation.z=Math.PI/2}
/* relay */
box(a(216),a(586),ra(57),ra(189));pill('RELAY',a(397),ra(189));
{const g=new T.Group,d=(w,h,t,r)=>{const p=w/2,q=h/2;return [[-p+r,q],[p-r,q],[p-r*.3,q-r*.3],[p,q-r],[p-t,-q+r],[p-t-r*.35,-q+r*.35],[p-t-r,-q],[-p+t+r,-q],[-p+t+r*.35,-q+r*.35],[-p+t,-q+r],[-p,q-r],[-p+r*.3,q-r*.3]]};
 put(g,holed(d(28.6,11.4,2,2.4),[d(26,8.8,1.7,1.8)],4.6,CHR,.3),0,0,0);put(g,holed(d(26.2,9,1.7,1.8),[],4,m('#141414',.6),0),0,0,0);for(let i=0;i<15;i++){const x=i<8?(i-3.5)*2.76:(i-11)*2.76,y=i<8?1.42:-1.42;put(g,rg(.95,.5,.2,GOLD),x,y,4);put(g,cy(.5,.08,HOLE),x,y,4.03)}for(const s of [-1,1]){put(g,cy(2.9,2.6,NI,{seg:6}),s*16.65,0,0);put(g,rg(2,1.3,1.6,CHR),s*16.65,0,2.6);put(g,cy(1.3,.1,HOLE),s*16.65,0,2.65)}X.put('relay',g,a(403),ra(119),{zoom:4})}
/* sync in */
box(a(216),a(586),ra(205),ra(373));pill(1,a(313),ra(374),2,0);pill('OR',a(403),ra(374),2,0);pill(1,a(492),ra(374),2,0);
{const g=new T.Group;put(g,rb(12.4,3,.12,1.4,new T.MeshBasicMaterial({color:P.C('#dfe2e2')})),0,0,.1);X.on(g,.14);X.ink('#111');tx('SYNC IN',2.1,0,0,{w:700});X.on(B);X.ink(WH);g.rotation.z=-Math.PI/2;put(B,g,a(586),ra(290),0)}
{const g=face(17,14.4);jk(g,0,.2,0,GR);X.put('syncrj',g,a(314),ra(285),{zoom:3.4});const q=fib();led(q,-2.9,9.1);led(q,2.9,9.1);X.put('syncfib',q,a(491),ra(304),{zoom:3.4})}
/* crewnet */
box(a(631),a(1083),ra(72),ra(374));pill(1,a(744),ra(73),2,0);pill('CREWNET',a(867),ra(71));pill(2,a(744),ra(374),2,0);pill('OR',a(869),ra(374),2,0);pill(2,a(999),ra(374),2,0);
{const g=face(17,25.8);jk(g,0,6,1,GR);jk(g,0,-6,0,GR);X.put('crew',g,a(745),ra(230),{zoom:3.8});const q=fib();led(q,-2.9,9.1);led(q,2.9,9.1);X.put('crewfib',q,a(999),ra(304),{zoom:3.4})}
/* 2-wire */
const pair=(i,xa,xb,y)=>{const g=new T.Group,d=(xb-xa)/2;xm(g,-d,0);xf(g,d,0);for(const s of [-d,d]){scr(g,s-9.8,9.9);scr(g,s+9.8,-9.9)}X.put('t'+i,g,(xa+xb)/2,y,{zoom:4.4})};
if(!two){box(a(1083),b(840),ra(72),ra(374));[[a(1196),a(1414),a(1305)],[a(1633),a(1851),a(1743)],[b(70),b(288),b(179)],[b(507),b(725),b(616)]].forEach(([p,q,l],i)=>{pair(i+1,p,q,ra(235));pill(i+1,l,ra(73),2,0);pill('LOOP THRU',p+(l-p)+.3*0,ra(374),2,0)});pill('2 WIRE',a(1956),ra(72));
 box(b(840),b(1237),ra(72),ra(374));[[939,5,6],[1140,7,8]].forEach(([x,n,o],i)=>{const g=face(18.4,26);jk(g,0,6.4,1);jk(g,0,-6.4,0);X.put('f'+(i+1),g,b(x),rb2(666),{zoom:3.8});pill(n,b(x),rb2(511),2,0);pill(o,b(x),rb2(811),2,0)});pill('4 WIRE',b(1040),rb2(509))}
else{box(c(456),c(684),cc(889),cc(964));pair(1,c(490),c(543.5),cc(930));pair(2,c(596),c(649),cc(930));pill(1,c(517),cc(889),2,0);pill(2,c(623),cc(889),2,0);pill('2 WIRE',c(570),cc(889));pill('LOOP THRU',c(517),cc(964),2,0);pill('LOOP THRU',c(623),cc(964),2,0);
 box(c(776),c(837),cc(889),cc(964));const g=face(17.6,25.6);jk(g,0,6.2,1);jk(g,0,-6.2,0);X.put('f1',g,c(806),cc(929),{zoom:3.8});pill('4 WIRE',c(806),cc(889));pill(3,c(776),cc(915),2,0);pill(4,c(776),cc(942),2,0)}
/* stage announce, aux, lan */
box(b(1237),b(1464),rb2(515),rb2(811));{const g=new T.Group;xm(g,0,0);scr(g,-9.8,9.9);scr(g,9.8,-9.9);X.put('sa',g,b(1354),rb2(671),{zoom:4});pill('STAGE\nANNOUNCE',b(1350),rb2(514),1.9)}
box(b(1464),b(1642),rb2(497),rb2(811));const jack=()=>{const g=new T.Group;put(g,cy(7.4,2.6,m('#1a1b1d',.45),{seg:6,top:6.9}),0,0,0);put(g,rg(4.8,3.3,1.4,m('#2b2d30',.4)),0,0,2.5);put(g,cy(3.3,.1,HOLE),0,0,2.62);return g};
X.put('auxi',jack(),b(1551),rb2(573),{zoom:3});X.put('auxo',jack(),b(1551),rb2(726),{zoom:3});pill('IN',b(1551),rb2(497),2,0);pill('OUT',b(1551),rb2(808),2,0);X.path([[b(1642),rb2(553)],[b(1680),rb2(553)]],.25);put(B,cy(1.1,.12,new T.MeshBasicMaterial({color:P.C('#dfe2e2')})),b(1644),rb2(553),.1);pill('AUX',b(1722),rb2(553));
box(b(1642),b(1832),rb2(629),rb2(811));pill('LAN',b(1740),rb2(629));{const g=face(16.8,14.2);jk(g,0,.2,0,GR);X.put('lan',g,b(1741),rb2(721),{zoom:3.4})}
X.done()}
