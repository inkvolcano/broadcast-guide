/* Shared parts of the light gray 1U interfaces RVON-I/O and GPIO-16. Built on TWKit (rts-ps-20/tw.js). S = 0.024 units per mm, z = 0 at the front. */
function RUKit(k,O={}){
const X=TWKit(k,O.s||.024,{dep:O.dep||203.2,case:O.case||'#a5a5a2',face:O.face||'#aeaeac'}),{T,S,P,F,B,m,bb,HOLE,root,holed,rr,circ,CASE,FACE,DEP}=X,{put,cy,rg,rb,NI,GOLD}=P;
const BLK=m('#0f1011',.55),R={...X,BLK,W:482.6,H:44.4,BW:O.bw||438};
/* front plate with four rack slots and more openings */
R.plate=(holes,sx=232.9,sy=15.8,sw=10.5,sh=7)=>{const s=[-1,1].flatMap(a=>[-1,1].map(b=>rr(a*sx,b*sy,sw,sh,sh/2-.1,8))),g=new T.Group;put(g,holed(rr(0,0,R.W,R.H,.4,2),[...s,...holes],3,FACE,.2),0,0,-3);F.add(k.part('panel',g,{zoom:16,at:[-120*S,-12*S,0],n:[0,0,1]}))};
R.box=()=>{const g=new T.Group;put(g,bb(R.BW,43,DEP-4.4,CASE),0,0,-DEP+1.4);for(const s of [-1,1]){put(g,bb(R.BW,.9,1.4,CASE),0,s*21,-DEP);put(g,bb(.9,43,1.4,CASE),s*(R.BW/2-.45),0,-DEP)}root.add(k.part('case',g,{zoom:18,at:[0,21.5*S,-DEP*.5*S],n:[0,.9,.45]}))};
/* D-sub: n contacts, male or female */
const D=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
R.dsub=(n,male,o={})=>{const g=new T.Group,a=(n+1)/2,w=a*2.77+4,NUT=o.nut||NI;put(g,holed(D(w+4,12.6,2.2,3),[D(w,8.8,1.8,2)],1.3,NI,.4),0,0,0);put(g,holed(D(w+1.1,9.9,1.8,2.2),[D(w,8.8,1.8,1.9)],4.6,NI,.25),0,0,.2);put(g,k.ext(P.shape(D(w+.2,9,1.8,1.9)),(male?.6:4)*S,BLK,0),0,0,.1);
 for(let i=0;i<n;i++){const t=i<a,x=t?(i-(a-1)/2)*2.77:(i-a-(a-2)/2)*2.77,y=t?1.42:-1.42;male?put(g,cy(.5,4.2,GOLD,{seg:12,top:.32}),x,y,.7):put(g,cy(.62,.06,HOLE,{seg:14}),x,y,4.1)}
 for(const s of [-1,1]){const x=s*(w/2+3.6+(n>9?0:0));put(g,cy(2.7,2.4,NUT,{seg:6}),x,0,0);put(g,rg(2,1.2,2.4,NUT),x,0,2.3);put(g,cy(1.2,.1,HOLE,{seg:16}),x,0,2.4)}return g};
/* slide switches: up = open. st(state) gives a list of 0 (open) and 1 (closed) */
R.dip=(n,st,o={})=>{const w=n*2.54+2,h=o.h||9.2,g=new T.Group,RED=m('#8e1512',.5),L=[];put(g,rb(w,h,1.2,.3,RED,.1),0,0,0);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.54;put(g,bb(1.3,h*.5,.06,HOLE),x,0,1.2);const l=bb(1.15,h*.24,1,m('#eceae4',.5));put(g,l,x,h*.12,1.25);L.push(l)}const s=q=>{const v=st(q||{})||[];L.forEach((l,i)=>l.position.y=(v[i]?-1:1)*h*.125*S)};k.screens.push(s);s();return g};
/* 50-pin telephone style connector (drawn as a D-shaped shell with a bar of contacts) */
R.telco=()=>{const g=new T.Group,d=(w,h)=>[[-w/2+2.5,h/2],[w/2-1.5,h/2],[w/2,h/2-1.5],[w/2-2.6,-h/2+1.5],[w/2-4.6,-h/2],[-w/2+4.6,-h/2],[-w/2+2.6,-h/2+1.5],[-w/2,h/2-1.5],[-w/2+1.5,h/2]],PL=m('#c9ccce',.35);put(g,holed(rr(0,0,75,17,.6,2),[rr(0,0,66,11,.5,2)],1.2,PL,.2),0,0,0);put(g,holed(d(72.6,14.6),[d(70,12.4)],6,PL,.3),0,0,1);put(g,bb(68,11.4,.1,BLK),0,0,.2);put(g,rb(64.5,6,5,.6,BLK,.2),0,0,.2);for(let i=0;i<25;i++)for(const s of [-1,1]){put(g,bb(1.1,.25,4.4,GOLD),(i-12)*2.16,s*3.05,.7);put(g,bb(1,.5,.1,GOLD),(i-12)*2.16,s*1.9,5.2)}for(const s of [-1,1]){put(g,cy(2.7,2,PL,{seg:24}),s*42,0,0);put(g,cy(1.4,.1,HOLE,{seg:18}),s*42,0,2)}return g};
/* network socket with a metal shield and two lights at the top */
R.rj=(o={})=>{const g=new T.Group,p=[[-5.9,3.4],[-3.2,3.4],[-3.2,5.2],[3.2,5.2],[3.2,3.4],[5.9,3.4],[5.9,-4.2],[-5.9,-4.2]];put(g,holed(rr(0,0,16.4,13.8,.4,2),[p],1.4,NI,.1),0,0,0);put(g,bb(15.8,13.2,.05,HOLE),0,0,.02);for(let i=0;i<8;i++)put(g,bb(.45,2.8,.12,GOLD),(i-3.5)*1.02,-2.6,.1);if(!o.dark)for(const s of [-1,1])put(g,rb(3,1.8,.2,.15,m('#1f6a41',.4)),s*5.3,4.9,1.4);return g};
/* rows of round lights in one window. at(i,row) = place, col[row] = [unlit, lit], on(state,i,row) */
R.leds=(n,at,r,col,on)=>{const g=new T.Group,geo=new T.SphereGeometry(r*S,16,8,0,Math.PI*2,0,Math.PI/2),d=new T.CircleGeometry(r*1.02*S,18),L=[];col.forEach(([a,b],q)=>{const off=m(a,.4),lit=new T.MeshBasicMaterial({color:P.C(b),toneMapped:false});for(let i=0;i<n;i++){const [x,y]=at(i,q),u=new T.Mesh(geo,off),v=new T.Mesh(d,lit);u.rotation.x=Math.PI/2;v.userData.ink=1;put(g,u,x,y,0);put(g,v,x,y,r+.05);L.push([u,v,i,q])}});const s=st=>{for(const [u,v,i,q] of L)v.visible=!!on(st||{},i,q)};k.screens.push(s);s();return g};
/* one round light */
R.lamp=(r,off,lit,on)=>{const g=new T.Group;put(g,cy(r+.35,.05,HOLE,{seg:28}),0,0,.01);const G=new T.SphereGeometry(r*S,24,12,0,Math.PI*2,0,Math.PI/2),d=new T.Mesh(G,m(off,.4)),l=new T.Mesh(G,new T.MeshBasicMaterial({color:P.C(lit),toneMapped:false}));l.userData.ink=1;d.rotation.x=l.rotation.x=Math.PI/2;g.add(d,l);const s=st=>{l.visible=!!on(st||{});d.visible=!l.visible};k.screens.push(s);s();return g};
/* push button in a hole */
R.push=(r,h,key)=>{const g=new T.Group;put(g,cy(r+.4,.05,HOLE,{seg:28}),0,0,.01);const c=cy(r,h,BLK,{seg:28,top:r*.92});put(g,c,0,0,0);const s=st=>c.position.z=(st&&st[key]?-h*.6:0)*S;k.screens.push(s);return g};
return R}
