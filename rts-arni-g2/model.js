/* 3D model of the RTS ARNI G2. Front and back measured from the straight photos on the maker's product page, scaled to the width of 133.8 mm in the manual (page 64). Fins and sides from the angled photos. Needs HDParts, TWKit and RUKit. */
function ARNIModel(k){
const R=RUKit(k,{s:.06,dep:94.2,case:'#6a6b6d'}),{T,S,P,F,B,m,bb,HOLE,tx,rr,circ,BLK,CASE,root}=R,{put,cy,rg,rb,NI,GOLD}=P,D=94.2,INK='#e9ebea',PL=m('#141517',.85),SCR=m('#1b1c1e',.4),RUB=m('#1f2022',.9);
/* housing: one profile with cooling fins, over the full depth */
{const W=66.9,up=[],n=32,p=2.92,side=(s)=>{const a=[[W-.3,-21.5]];for(let i=0;i<6;i++){const y=-7.4+i*2.7;a.push([W-.3,y],[W-2,y+.35],[W-2,y+1.1],[W-.1,y+1.5])}a.push([W-.1,15.6],[W-1.4,17]);return a.map(([x,y])=>[s*x,y])};
 for(let i=0;i<n;i++){const x=(n/2-.5-i)*p;up.push([x+.85,17.4],[x+.45,21.4],[x-.45,21.4],[x-.85,17.4])}
 const o=[[61.2,-21.5],...side(1),[47.9,20.3],[47.3,17.4],...up,[-47.3,17.4],[-47.9,20.3],...side(-1).reverse(),[-61.2,-21.5],[-61.2,12.2],[-59.8,13.6],[59.8,13.6],[61.2,12.2]],g=new T.Group;put(g,k.ext(P.shape(o),D*S,CASE,0),0,0,-D);
 for(const s of [-1,1])for(const z of [-12,12]){const a=new T.Group;put(a,cy(1.9,.05,HOLE,{seg:24}),0,0,.02);put(a,cy(1.6,.3,SCR,{seg:20}),0,0,0);put(a,bb(1.5,1.5,.05,HOLE),0,0,.32);a.rotation.y=s*Math.PI/2;put(g,a,s*W-s*.3,-10.5,-D/2+z)}
 root.add(k.part('case',g,{zoom:15,at:[20*S,21*S,-D*.4*S],n:[.2,.9,.4]}));
 const u=new T.Group;put(u,bb(122.2,34.6,D-3,PL),0,-3.95,-D+1.5);root.add(u)}
const plate=(G,id,scr)=>{const g=new T.Group;put(g,k.ext(P.shape(rr(0,-3.9,122.2,35,1.4,5)),.9*S,PL,0),0,0,-.9);put(g,bb(121,.5,.12,HOLE),0,-20.5,0);for(const [x,y] of scr){put(g,cy(2.7,.04,HOLE,{seg:30}),x,y,.01);R.phil(g,x,y,.03,2.35,SCR)}G.add(k.part(id,g,{zoom:12,at:[(id=='front'?6:-30)*S,(id=='front'?-16:-18)*S,0],n:[0,0,1]}))};
plate(F,'front',[[-58.4,10.2],[57.9,10]]);plate(B,'rear',[[-58.4,10.2],[57.9,10.2],[49,10],[-19.2,-9.2]]);
/* printed symbols */
const arc=(x,y,r,a,b,w=.35,n=16)=>R.path(Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+Math.cos(t)*r,y+Math.sin(t)*r]}),w),dot=(G,x,y,r)=>put(G,k.mesh(new T.CircleGeometry(r*S,18),new T.MeshBasicMaterial({color:P.C(INK)})),x,y,.1);
const net=(x,y)=>{for(const [a,b] of [[0,1],[-1.25,-1.1],[1.25,-1.1]])R.path([[x+a-.75,y+b-.5],[x+a+.75,y+b-.5],[x+a+.75,y+b+.5],[x+a-.75,y+b+.5],[x+a-.75,y+b-.5]],.28);R.path([[x,y+.5],[x,y]],.28);R.path([[x-1.25,y-.6],[x-1.25,y],[x+1.25,y],[x+1.25,y-.6]],.28)};
const usb=(G,x,y)=>{dot(G,x-1.9,y,.42);R.path([[x-1.9,y],[x+1.7,y]],.28);R.path([[x+1.4,y+.5],[x+2.2,y],[x+1.4,y-.5]],.3);R.path([[x-1,y],[x-.4,y+.8],[x+.6,y+.8]],.26);dot(G,x+.7,y+.8,.3);R.path([[x-.6,y],[x,y-.8],[x+.8,y-.8]],.26);dot(G,x+1,y-.8,.3)};
const snd=(G,x,y,out)=>{dot(G,x-.6,y,.45);for(const r of [1,1.75]){arc(x-.6,y,r,35,145);arc(x-.6,y,r,215,325)}R.path([[x-.6,y],[x+1.6,y]],.28);if(out)R.path([[x+1,y+.55],[x+1.9,y],[x+1,y-.55]],.3);else{dot(G,x+1.7,y,.35);R.path([[x+.3,y+.5],[x-.5,y],[x+.3,y-.5]],.3)}};
const ant=(G,x,y)=>{put(G,cy(4.7,.05,HOLE,{seg:40}),x,y,.02);const c=new T.Group;put(c,cy(4.4,1,RUB,{seg:44,top:4.1}),0,0,0);return put(G,k.part('ant',c,{zoom:4}),x,y,.02)};
/* sockets */
const jack=c=>{const g=new T.Group;put(g,rg(3.3,2.5,1.6,m(c,.5)),0,0,0);put(g,rg(2.6,1.8,2.2,NI),0,0,0);put(g,cy(1.85,.05,HOLE,{seg:28}),0,0,.05);return g};
const usbA=(col,flip)=>{const g=new T.Group;put(g,R.holed(rr(0,0,14.4,6,.4,2),[rr(0,0,13.1,4.8,.2,2)],1,NI,.1),0,0,0);put(g,bb(13.6,5.4,.05,HOLE),0,0,.02);put(g,bb(10.8,1.7,.7,m(col,.5)),0,-1.1,.05);for(let i=0;i<4;i++)put(g,bb(1.1,.3,.72,GOLD),-3.6+i*2.4,-.2,.05);return g};
const hdmi=()=>{const g=new T.Group,h=(w,t,c)=>[[-w/2,t/2],[w/2,t/2],[w/2,-t/2+c],[w/2-c,-t/2],[-w/2+c,-t/2],[-w/2,-t/2+c]];put(g,R.holed(h(15.4,6,1.9),[h(14.2,4.8,1.6)],1,NI,.1),0,0,0);put(g,bb(14.4,4.4,.05,HOLE),0,.3,.02);put(g,bb(10.2,1.1,.7,m('#2a2b2d',.6)),0,0,.05);return g};
const rj=()=>{const g=R.rj({dark:1});put(g,rb(3.3,1.9,.25,.15,m('#8f938f',.4)),-5.2,5,1.4);put(g,rb(3.3,1.9,.25,.15,m('#0f6a3a',.4)),5.2,5,1.4);return g};
/* ---------- front ---------- */
R.on(F);R.ink(INK);
R.put('ssd',R.lamp(1.6,'#6e1010','#ff3a30',s=>s.ssd),-53.9,1.8,{zoom:4});{const x=-53.6,y=-4.6;arc(x,y+1,1,0,360,.28,24);R.path([[x-1,y+1],[x-1,y-1]],.28);R.path([[x+1,y+1],[x+1,y-1]],.28);arc(x,y-1,1,180,360,.28)}
{const g=new T.Group,c=new T.Group;put(g,cy(5.2,.05,HOLE,{seg:44}),0,0,.01);put(c,cy(4.7,1.3,m('#1d1e20',.5),{seg:48,top:4.4}),0,0,0);put(c,R.lamp(1.4,'#8e938f','#4dff7a',s=>!s.off),0,0,1.3);g.add(c);const s=st=>c.position.z=(st&&st.pb?-.7:0)*S;k.screens.push(s);R.put('pwr',g,-44.3,1.6,{zoom:4.5,press:1});arc(-44.3,-8.6,1.45,125,415,.42,24);R.path([[-44.3,-6.7],[-44.3,-8.7]],.42)}
R.put('audio',jack('#1763a8'),-32.6,3.3,{zoom:4});R.put('audio',jack('#5f9a3c'),-22.5,3.4,{zoom:4});snd(F,-32.3,-4.9,0);snd(F,-22.3,-4.9,1);
R.put('lan1',rj(),-6.9,3.1,{zoom:5});net(-7.2,-7.9);
{const g=R.dsub(9,1);R.put('com',g,24.8,.7,{zoom:5});tx('COM',2.2,24.8,-8.6,{w:500})}
{const g=new T.Group,u=usbA('#1c1d1f');u.rotation.z=Math.PI/2;g.add(u);const st=new T.Group;put(st,rb(5,11.4,9,.3,NI,.1),0,0,-1);put(st,rb(8.4,17,34,1.4,m('#26282b',.6),.5),0,0,8);g.add(st);const s=q=>st.visible=!!(q&&q.usb);k.screens.push(s);s();R.put('usb3',g,50.8,3.7,{zoom:5,at:[0,0,.06]});usb(F,49.2,-5.8);tx('3',2.3,53.7,-5.8,{w:600})}
ant(F,-50.3,-12.6);ant(F,54.6,-12.6);tx('ANT',2.4,-41.6,-16.5,{w:500});tx('ANT',2.4,46,-16.4,{w:500});
/* ---------- back ---------- */
R.on(B);
{const g=new T.Group;put(g,cy(6.3,.8,NI,{seg:48}),0,0,0);const n=cy(5.6,2,NI,{seg:6});n.rotation.z=.35;put(g,n,0,0,.8);put(g,rg(4.3,3,3,NI),0,0,2.8);put(g,cy(3.05,.05,m('#1a1b1d',.7),{seg:32}),0,0,2.9);put(g,cy(1,3.2,NI,{seg:20,top:.8}),0,0,2.3);R.put('dc',g,-42.3,-1.9,{zoom:4.5});tx('DC 12V',2.1,-42.3,9.4,{w:700});const y=6.2;arc(-45.4,y,1.05,0,360,.26,24);arc(-39.2,y,1.05,0,360,.26,24);R.path([[-46,y],[-44.8,y]],.26);R.path([[-39.8,y],[-38.6,y]],.26);R.path([[-39.2,y-.6],[-39.2,y+.6]],.26);arc(-42.3,y,1,50,310,.3);dot(B,-42.3,y,.45);R.path([[-44.3,y],[-43.3,y]],.26);R.path([[-42.3,y],[-40.3,y]],.26)}
{const h=hdmi();h.rotation.z=Math.PI;const g=new T.Group;g.add(h);R.put('hdmi',g,-19,1.1,{zoom:4.5});R.put('hdmi',hdmi(),49,0,{zoom:4.5});tx('HDMI',2.1,-19.1,8.2,{w:500});tx('HDMI',2.1,49.4,5.4,{w:500})}
R.put('usb1',usbA('#0f4fb0'),5.6,.1,{zoom:4.5});R.put('usb2',usbA('#1c1d1f'),5.6,-8.2,{zoom:4.5});tx('SS',1.9,2.1,7.3,{it:1,w:700});usb(B,5.7,7.3);tx('1',2.2,9.9,7.3,{w:600});usb(B,4.4,-14.9);tx('2',2.2,8.8,-14.9,{w:600});
{const g=new T.Group,q=rj();q.rotation.z=Math.PI;g.add(q);R.put('lan2',g,23.5,-2.4,{zoom:5});net(23.7,8.7)}
ant(B,-51.6,-12.5);ant(B,53.5,-12.5);tx('ANT',2.4,-39.5,-15.3,{w:500});tx('ANT',2.4,45.4,-15.3,{w:500});
R.done()}
