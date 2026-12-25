/* Panasonic VariCam LT (AU-V35LT1G), 3D model.
   Built in millimetres inside one group scaled by 1/20. Measured on the six part figures of the operating instructions (pages 10 to 13), on the dimension drawing (page 211),
   the control panel pictures (pages 89 to 98) and the photos in the maker's brochure (pages 2 to 6).
   x = distance from the front of the handle towards the rear, y up from the underside, z from the lens axis: + is the operator side, - the connector side. */
window.VLT_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,DEEP,SIL,NI,STEEL,GOLD,GLOSS,RUB,solid,skin,rc,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/20);M.position.set(-135/20,-115/20,0);k.scene.add(M);
 const PLATE=rough('#24262a','plate',{roughness:.62,metalness:.15}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#26292c',{roughness:.55}),RED=mt('#d8163f',{roughness:.4,emissive:'#3a0410'}),BLUE=mt('#4c6070',{roughness:.4}),LEDW=mt('#f6f8f8',{roughness:.3,emissive:'#8a8f90'}),LEDR=mt('#b9cfda',{roughness:.35,emissive:'#26343c'}),LAMP=mt('#2b3a30',{roughness:.3}),INS=mt('#cfd2d2',{metalness:.75,roughness:.35});
 for(const [q,f] of [[BODY,.72],[PLATE,.72]])q.color.multiplyScalar(f);
 const OR={color:'#e8a33a'},X=[1,0,0],Z=[0,0,1],Y=[0,1,0],S=3.862;
 /* pixels of the figures to millimetres: L left, R right, F front, B rear, T top, U underside */
 const Lx=p=>(p-70)/S,Ly=p=>(997-p)/S,Rx=p=>(1111-p)/S,Ry=p=>(970-p)/S,Fz=p=>(p-622)/S,Fy=p=>(925-p)/S,Bz=p=>(469-p)/S,By=p=>(932-p)/S,Tx=p=>(p-82)/S,Tz=p=>(p-425)/S,Ux=p=>(p-992)/S+247,Uz=p=>(333-p)/S;
 const LP=a=>a.map(([x,y,r])=>[Lx(x),Ly(y),r]);
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),A=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,A);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(A,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const dot=(r,z=.1,m=DEEP)=>k.cyl(r,z,m);
 /* threaded hole: metal insert, thread rings and a dark bottom */
 const hole=(ro,ri,m=INS,h=.35)=>G([k.ring(ro,ri,h,m)],[dot(ri,.08)],[k.ring(ri,ri*.82,.2,STEEL)],[k.ring(ri*.7,ri*.58,.16,'#33373a')]);
 const cross=(r)=>G([k.ring(r*1.32,r*1.04,.25,PLATE)],[dot(r*1.04,.06)],[screw(r*.86,BLK,.5)]);
 const hexb=(r,m=BLK)=>G([k.cyl(r,2,m)],[k.cyl(r*.5,.1,DEEP,{seg:6}),0,0,2]);

 /* ================= body ================= */
 /* cross-section [z, y] at a place along the camera */
 const sec=(x,f)=>{const q=(a,b)=>mix(a,b,f.u??0),L=f.L,yU=f.yU,yL=f.yL;return [[46.6,143],[51,142.4],[L,yU],[L,yL],[f.a[0],f.a[1]],[f.b[0],f.b[1]],[46,0],[-46,0],[-52,1],[f.R[0],5],[f.R[1],35],[f.R[1],112],[f.R[2],127.6],[-52.6,142.4]].map(([z,y])=>[x,y,z])};
 const RF=[-59,-74.2,-64.5],RR=[-52.6,-52.6,-52.6],A0=[66,18],B0=[59,4],B1=[67,4],A2=[58,23.6],B2=[58,3];
 const st=[[46.9,{L:71.2,yU:113.4,yL:32,a:A0,b:B0,R:RF}],[100,{L:71.2,yU:119,yL:24,a:A0,b:B0,R:RF}],[130,{L:71.2,yU:125,yL:30,a:A0,b:B0,R:RF}],[153.5,{L:71.2,yU:125,yL:24,a:[71.2,16],b:B1,R:RF}],[175,{L:71.2,yU:125,yL:24,a:[71.2,16],b:B1,R:RF}],[176,{L:71.2,yU:125,yL:24,a:[71.2,16],b:B1,R:RR}],[187.4,{L:71.2,yU:125,yL:24,a:[71.2,16],b:B1,R:RR}],[187.6,{L:71.2,yU:125,yL:24,a:A2,b:B2,R:RR}],[194.5,{L:71.2,yU:125,yL:24,a:A2,b:B2,R:RR}],[213.6,{L:61,yU:125,yL:24,a:[56,23.6],b:[56,3],R:RR}],[233.3,{L:61,yU:125,yL:24,a:[56,23.6],b:[56,3],R:RR}]].map(([x,f])=>sec(x,f));
 {const v=[],n=st[0].length;for(let r=0;r<st.length-1;r++)for(let i=0;i<n;i++){if(r>=3&&i==2)continue;const j=(i+1)%n,a=st[r][i],b=st[r][j],c=st[r+1][i],d=st[r+1][j];v.push(...a,...c,...b,...b,...c,...d)}M.add(solid(v,BODY,.93));M.add(poly([st.at(-1)],BODY));
  /* seam between the front frame and the body, and along the rear */
  for(const x of [231])for(const s of [[-52.7,3,124]])M.add((()=>{const g=new T.Group;add(g,k.box(.35,s[2],.3,DEEP),x,s[1]+s[2]/2,s[0]);return g})())}
 const onL=(x,y)=>{let i=1;while(i<st.length-1&&x>st[i][0][0])i++;const f=(x-st[i-1][0][0])/(st[i][0][0]-st[i-1][0][0]),q=j=>[0,1,2].map(c=>mix(st[i-1][j][c],st[i][j][c],f)),U=[q(1),q(2),q(3),q(4),q(5)];for(let j=0;j<4;j++){const a=U[j],b=U[j+1];if(y<=a[1]+.01&&y>=b[1]-.01){const w=(a[1]-y)/((a[1]-b[1])||1),dz=b[2]-a[2],dy=b[1]-a[1];return {p:[x,y,mix(a[2],b[2],w)],n:[0,dz,-dy].map(e=>e/Math.hypot(dz,dy))}}}return {p:[x,y,71.2],n:Z}};
 const side=(o,px,py,d=0)=>{const {p,n}=onL(Lx(px),Ly(py));return at(o,p.map((e,i)=>e+n[i]*d),n)};
 const wall=(o,px,py,z=72.2)=>add(M,o,Lx(px),Ly(py),z),lab=(s,px,py,h=1.9,o,z=72.2)=>wall(tx(s,h,o),px,py,z+.1);

 /* ================= operator side ================= */
 add(M,plate(LP([[251,567],[460,577],[470,583],[470,860],[460,866],[251,866]]),1,PLATE,.3),0,0,71.2);
 /* raised edge that sweeps around the air inlet and the card door */
 {const o=LP([[470,583],[520,547],[556,528],[600,515],[822,515],[822,531],[662,531],[662,909],[822,909],[822,914],[790,914],[640,922],[570,890],[478,852]]),v=LP([[492,597],[560,551],[630,532],[640,536],[640,808],[492,811]]);
  const h=holed(o,[v],2.6,PLATE);M.add(tube([[556,528],[600,513],[655,499],[760,492],[860,490],[966,489]].map(([x,y])=>{const {p,n}=onL(Lx(x),Ly(y));return p.map((e,i)=>e+n[i]*.3)}),1.1,PLATE,.5,60));add(M,h,0,0,71.2);add(M,plate(LP([[478,585],[560,535],[648,518],[652,520],[652,818],[480,822]]),.01,PLATE,0),0,0,71.2);
  const g=new T.Group,c=[Lx(566),Ly(690)];add(g,plate(v.map(([x,y])=>[x-c[0],y-c[1]]),.3,DEEP,0));for(const y of [650,700,750,802])add(g,rb(37,1.6,2.2,.3,PLATE,.3),0,Ly(y)-c[1],.2);for(const y of [607,657,708,757]){add(g,rb(37,.9,2.2,.3,PLATE,.3),0,Ly(y)-c[1],.2);const s=k.box(37,4.6,.5,DARK);add(g,s,0,Ly(y+25)-c[1],1);s.rotation.x=-.5}
  add(g,rb(1.6,Ly(607)-Ly(803),2.4,.4,PLATE,.4),Lx(563)-c[0],Ly(705)-c[1],.2);{const a=[];for(let i=0;i<=16;i++){const u=i/16*PI;a.push([Math.cos(u)*4.6,Math.sin(u)*5.2,0])}add(g,tube(a,1,PLATE,.5,30),Lx(563)-c[0],Ly(799)-c[1],1.8);add(g,screw(1.6,BLK,.6),Lx(563)-c[0],Ly(799)-c[1]+.6,1.2)}
  add(M,g,c[0],c[1],71.3);k.part('fanin',g,{n:Z,zoom:7})}
 /* USER buttons in their long frame */
 add(M,k.frame(Lx(369)-Lx(299),Ly(609)-Ly(830),1.6,1.3,8,PLATE),Lx(334),Ly(720),72);add(M,rb(15,54,.2,7,DARK,.05),Lx(334),Ly(720),72.1);
 [['user1','1',645,'PLAY'],['user2','2',722,'INFO'],['user3','3',800,'EXIT']].forEach(([id,n,y,o])=>{part(id,wall(G([k.ring(6.7,5.3,1.3,PLATE)],[k.cyl(5.2,2.4,BLK)],[k.ring(5,4,.45,LEDR),0,0,2.4],[tx(n,2.4,{color:'#e8ecef'}),0,0,2.5]),334,y,72.2),{zoom:6});lab(o,284,y+14,1.9,OR)});
 for(const y of [684,760])wall(rb(8.4,1.8,1.2,.8,PLATE,.3),334,y,72.2);lab('USER',352,598,1.9);
 const rnd=()=>G([k.ring(5.4,4.1,1,PLATE)],[dot(4.1,.2)],[k.cyl(3.4,2.2,BTN,{top:3})]);
 part('menu',wall(rnd(),424,635),{zoom:6});lab('MENU',424,603,1.9);part('syschk',wall(rnd(),424,808),{zoom:6});lab('SYSTEM/CHK',424,778,1.8,OR);lab('IRIS/SEL',430,665,1.8);
 {const g=G([k.frame(20.4,25,1.2,1.2,2.6,PLATE)],[rb(18.4,23,.2,2,DARK,.05)]),c=k.cyl(9,6.4,BTN);c.rotation.y=PI/2;add(g,c,-3.2,0,-5);for(let i=0;i<30;i++){const a=i/30*PI*2,b=k.box(6.5,.7,.6,'#121416');add(g,b,0,Math.sin(a)*9,-5+Math.cos(a)*9);b.rotation.x=-a}for(const s of [-1,1])add(g,rb(1,17,2.6,.4,PLATE,.3),s*4.4);part('irissel',wall(g,430,721),{zoom:6})}
 /* REC with its two-part guard, TOGGLE and power */
 {const g=G([k.ring(9.4,7.6,1,PLATE)],[k.cyl(7.6,.4,DARK)],[k.ring(7.3,6.5,2.6,LEDW)],[k.cyl(6.5,2.9,RED)],[tx('REC',2.5),0,0,2.95]);for(const s of [-1,1]){const a=[];for(let i=0;i<=14;i++){const u=(s>0?0:PI)-.75+i/14*1.5;a.push([Math.cos(u)*10.8,Math.sin(u)*10.8,1.8])}add(g,tube(a,1.7,PLATE,.5,24))}part('rec',wall(g,334,885,71.8),{zoom:6})}
 {const e=LP([[398,868],[455,868],[482,884,3],[486,902,3],[470,922,3],[446,926],[394,926]]).map(([x,y,r])=>[x-Lx(424),y-Ly(898),r]);const g=G([plate(e,1.2,PLATE,.4)],[rb(6.4,10.4,.2,2,DARK,.05),0,0,1.2],[k.ring(2.1,1.4,.5,BLK),0,0,1.3]);const s=k.cyl(1.2,5,SIL,{top:1.5});add(g,s,0,0,1.3);part('toggle',wall(g,424,898,71.4),{zoom:6});lab('TOGGLE/WB',428,858,1.8);['WB','SHUTTER','EI'].forEach((s,i)=>lab(s,462,884+i*9,1.4,{},72.7))}
 {const g=G([plate(LP([[440,937],[578,937],[572,972,6],[545,990,6],[472,990,6],[446,972,6]]).map(([x,y,r])=>[x-Lx(495),y-Ly(946),r]),1.4,PLATE,.4)],[rb(17,11.4,1.4,4.6,PLATE,.4),0,0,1.2],[rb(14.4,9,.2,3.6,DARK,.05),0,0,2.6],[k.cyl(3.6,1.2,STEEL,{seg:6}),0,0,2.6],[k.ring(2.8,1.8,.9,SIL),0,0,3.6]);const s=k.cyl(1.4,6.4,SIL,{top:1.9});add(g,s,0,0,3.2);s.rotation.y=.42;part('power',side(g,495,946,-.6),{zoom:6});const l=side(new T.Group,495,946,1);add(l,rect(.5,2.6,.1,'#e9eceb'),11.4,0);const a=[];for(let i=0;i<=16;i++){const u=PI/2+.7+i/16*(2*PI-1.4);a.push([Math.cos(u)*1.2,Math.sin(u)*1.2,0])}add(l,tube(a,.2,mt('#e9eceb'),.5,30),-11.6);add(l,rect(.4,1.5,.1,'#e9eceb'),-11.6,1)}
 {const g=G([k.frame(17,12,1,1.1,6,PLATE)],[rb(14.6,9.8,.3,4.8,DARK,.05)],[rb(8.4,5.6,1.6,2.7,BTN,.5),1.4,0,.2]);add(g,rect(.5,3.4,.2,DEEP),1.4,0,1.8);part('lock',wall(g,597,861,73.6),{zoom:6});lab('LOCK',597,829,1.9,{},73.8);
  const pad=o=>{const a=[];for(let i=0;i<=(o?8:10);i++){const u=i/10*PI;a.push([Math.cos(u)*.65,Math.sin(u)*.75,0])}return G([rb(1.9,1.6,.08,.2,'#e9eceb',0)],[tube(a,.17,mt('#e9eceb'),.5,16),o?-.9:0,.8,.04])};wall(pad(1),572,830,73.9);wall(pad(0),623,830,73.9)}
 /* upper slope: flange back hole with its cover, ND filter list, focus hook */
 part('flange',side(G([k.frame(7.6,14,.8,1.1,3.7,PLATE)],[rb(5.4,11.6,.3,2.6,DARK,.05)],[rb(2.2,1.6,.7,.3,PLATE,.2),0,-6.2]),324,527),{zoom:6});
 {const g=side(new T.Group,289,527,.15);['CLEAR','0.6ND','1.2ND','1.8ND'].forEach((s,i)=>{add(g,rb(1.8,1.8,.05,.2,'#e9eceb',0),-4.6,4-i*2.7);add(g,k.text(''+(i+1),{h:1.4,color:'#14171a'}),-4.6,4-i*2.7,.08);add(g,tx(s,1.5,{align:'left'}),-3,4-i*2.7)})}
 const stud=()=>G([k.cyl(2.4,1,STEEL)],[k.cyl(2.4,5,STEEL),0,0,.6],[k.ring(4,2.3,1.2,STEEL),0,0,2],[k.cyl(4.2,3,STEEL,{top:4}),0,0,5.4],[k.ring(1.7,1.35,.1,'#e9eceb'),0,0,8.4],[rect(.35,5.4,.1,'#e9eceb'),0,0,8.4]);
 {const h=add(M,stud(),Lx(290),Ly(595),71.8);part('focusl',h,{zoom:6})}
 for(const [x,y] of [[348,485],[342,957]])side(cross(3.2),x,y,.1);{const u=side(cross(3.2),930,485,.1);side(cross(3.2),930,957,.1)}
 /* card compartment */
 {const x0=153.5,x1=231,y0=24.4,y1=124.6,zi=44;const g=new T.Group;M.add(g);const b=(w,h,d,m,x,y,z)=>add(g,k.box(w,h,d,m),x,y,z);
  b(x1-x0,y1-y0,1,DARK,(x0+x1)/2,(y0+y1)/2,zi);b(1,y1-y0,28,DARK,x0+.5,74,57.5);b(1.6,y1-y0,18,PLATE,x1+.6,74,52);b(x1-x0,1,18,DARK,(x0+x1)/2,y0-.4,52.6);b(x1-x0,1,18,DARK,(x0+x1)/2,y1+.4,52.6);
  add(g,rb(14,40,8,1,PLATE,.6),170,61,zi);part('subslot',at(G([k.frame(5,27,1.4,.9,.6,BLK)],[rect(2.6,24.4,.3,DEEP)]),[170,61,zi+8],Z,Y,g),{zoom:7});
  add(g,rb(17,72,10,1,PLATE,.6),187,61,zi);part('mainslot',at(G([k.frame(8.6,57.6,1.6,1.2,.8,BLK)],[rect(5.6,55,.3,DEEP)]),[187,61,zi+10],Z,Y,g),{zoom:7});
  const led=G([rb(5,10,1,1.6,PLATE,.3)],[k.cyl(1.3,.5,LAMP),0,2.3,1],[k.cyl(1.3,.5,LAMP),0,-2.3,1]);part('cardled',at(led,[160.6,106,zi+.6],Z,Y,g),{zoom:7});for(const y of [109,66,21])add(g,rb(5,9,4,1,PLATE,.6),158,y<30?31:y,64);
  /* the door, hinged at the front, with its step at the rear */
  const D=new T.Group;M.add(D);const pr=[[154,71.6],[154.4,74.8],[155.4,75.6],[194.4,75.6],[213.6,64.7],[231.8,64.7],[232.4,63.6],[232.4,60]],ys=[y0+.6,y0+1.4,y1-1.4,y1-.6],row=(y,d)=>pr.map(([x,z],i)=>[x,y,z-d]);
  D.add(skin([row(ys[0],1),row(ys[1],0),row(ys[2],0),row(ys[3],1)],PLATE,{lim:.93,flip:true}));D.add(poly([row(ys[0],1).concat([[154,ys[0],60]]),row(ys[3],1).concat([[154,ys[3],60]])],PLATE));
  const w=rb(19.6,20.2,.5,1.6,mt('#33373c',{roughness:.15,metalness:.2}),.2);add(D,w,Lx(738),Ly(585),75.4);add(D,rb(4,9,.2,.8,LAMP,.1),Lx(720),Ly(582),75.9);add(D,tx('MAIN',1.3,{color:'#aab2b4'}),Lx(752),Ly(573),76);add(D,tx('SUB',1.3,{color:'#aab2b4'}),Lx(752),Ly(591),76);
  for(const y of [563,877])add(D,rb(4,1.2,.3,.5,DEEP,.05),Lx(688),Ly(y),75.5);
  {const l=at(G([plate([[-11.6,-9,1],[-11.6,9,1],[-2,17,1],[9.4,17.6,1],[9.4,-17.6,1],[-2,-17,1]],.8,DARK,.2)],[rb(9,16,1.8,.8,PLATE,.5),3.4,0,.6],[plate([[-3.2,0],[-1.2,1],[-1.2,-1]],.1,'#e9eceb',0),-3.2,3,.9]),[Lx(928),Ly(721),64.7],Z,Y,D);for(const s of [-1,0,1])add(l,rb(2.6,.8,.6,.3,BLK,.1),1.6,s*5,2.4);add(l,tx('OPEN',1.5),-6.6,7.4,.9);k.part('lever',l,{n:Z,zoom:7})}
  k.extra('nodoor',D,true)}
 /* foot of this side: headphone socket on its rear edge, loudspeaker behind it */
 add(M,plate(LP([[638,935],[614,975,2],[622,985,1],[792,985],[792,919],[640,925]]),4.6,PLATE,.6),0,0,69);
 part('phones',at(G([k.ring(4.2,2.9,.8,PLATE)],[jack(2.9),0,0,.2]),[187.5,13.4,65],X),{zoom:6,n:[.75,0,.65]});lab('PHONES',745,955,1.9,{},73.7);
 {const g=new T.Group;for(const [x,y] of [[836,936],[851,936],[866,936],[843,949],[858,949]])add(g,G([k.ring(1.9,1.5,.2,PLATE)],[dot(1.5)]),Lx(x)-Lx(851),Ly(y)-Ly(942));part('speaker',add(M,g,Lx(851),Ly(942),57.4),{zoom:6})}

 /* ================= front ================= */
 const F=(o,z,y,x)=>at(o,[x,y,z],[-1,0,0]),FF=(o,px,py,x)=>F(o,Fz(px),Fy(py),x);
 {const P=[[443,372],[421,376],[337,535],[337,790],[395,905],[440,925],[802,925],[850,908],[897,800],[897,487],[822,374],[802,372]].map(([a,b])=>[Fz(a),Fy(b)]),E=P.map(([z,y])=>[Math.sign(z)*Math.min(Math.abs(z)*.985,51+(Math.abs(z)-51)*.2),71.5+(y-71.5)*.985]),E2=P.map(([z,y])=>[Math.sign(z)*Math.min(Math.abs(z),51+(Math.abs(z)-51)*.62),y]);
  M.add(skin([P.map(([z,y])=>[47.2,y,z]),E2.map(([z,y])=>[43.6,y,z]),E.map(([z,y])=>[41.7,y,z])],BODY,{ring:true,lim:.9}));M.add(poly([E.map(([z,y])=>[41.7,y,z])],BODY));
  /* middle strip with sloping sides, above and below the mount */
  const w=(y0,y1,a,b,d0,d1)=>{const r=(y,h,d)=>[[41.8,y,-h-2.6],[41.8-d,y,-h],[41.8-d,y,h],[41.8,y,h+2.6]];M.add(skin([r(y0,a,d0),r(y1,b,d1)],BODY,{lim:.9}))};w(137,96,33,33,.5,3.4);w(17,1,33,33,1.6,.4);
  FF(rb(25,5.2,1.4,.8,DARK,.3),622,383,41.6);
  for(const [x,y] of [[470,406],[774,406],[470,886],[774,886]])FF(cross(3.4),x,y,41.6);
  const C=(o,x)=>F(o,0,61.1,x);C(lz([[60,0],[59.4,.8],[51,.8]],BODY),41.8);C(G([lz([[52.6,0],[52,2.4],[46,2.4]],PLATE)]),41.6);
  for(const [x,y] of [[622,494],[455,591],[455,785],[622,882],[790,785],[790,591]])FF(G([k.cyl(5,1,PLATE)],[hexb(3.2),0,0,.6]),x,y,39.8);
  const g=new T.Group;add(g,lz([[47,0],[47,6.4],[46,7.3],[43,7.3]],BLK));add(g,lz([[43.8,7],[43.8,14.6],[43,15.3],[40,15.3]],PLATE));for(let q=0;q<4;q++)for(let i=0;i<9;i++){const a=PI/4+q*PI/2+(i-4)*.052,b=rb(1.5,1.4,6.6,.4,PLATE,.3);add(g,b,Math.cos(a)*44.2,Math.sin(a)*44.2,7.6);b.rotation.z=a}
  add(g,k.ring(40,27.2,1.4,mt('#d6d9d6',{metalness:.55,roughness:.38})),0,0,14.4);add(g,lz([[29,14.2],[27,13],[26.6,2],[25.6,-8]],DARK));
  for(const a of [56,134,236,304])add(g,screw(1.5,SIL,.4),Math.cos(a*PI/180)*35,Math.sin(a*PI/180)*35,15.7);add(g,k.cyl(1.2,.3,mt('#d01b2a',{roughness:.4})),Math.cos(.45)*37.6,Math.sin(.45)*37.6,15.7);add(g,k.cyl(1.2,1.6,STEEL),30.6,-3.6,15);
  /* bayonet openings */
  for(const [a0,a1] of [[.5,1.5],[2.5,3.6],[4.5,5.5]]){const s=[];for(let i=0;i<=14;i++){const a=a0+(a1-a0)*i/14;s.push([Math.cos(a)*29.4,Math.sin(a)*29.4])}for(let i=14;i>=0;i--){const a=a0+(a1-a0)*i/14;s.push([Math.cos(a)*26.8,Math.sin(a)*26.8])}add(g,k.ext(k.shape(s),.3,DARK,0),0,0,15.6)}
  add(g,rect(52,52,.4,DEEP),0,0,.2);add(g,k.frame(37,23,2,2.4,2,mt('#3a3636',{roughness:.7})),0,0,.6);add(g,rect(28,15.4,.2,k.mat('#1f5a4c',{roughness:.12,metalness:.35})),0,0,.8);
  for(let i=0;i<8;i++){const a=(248+i*6+(i>3?3:0))*PI/180;add(g,k.cyl(.75,.8,GOLD),Math.cos(a)*24.4,Math.sin(a)*24.4,8)}add(g,rb(24,5,4,1,DARK,.4),0,-24.4,4);
  k.part('mount',C(g,41.7),{n:[-1,0,0],zoom:10});
  /* mount cap; F turns the front view, so local +x is the connector side of the picture's left */
  const c=G([lz([[43.9,0],[43.9,9.6],[42.6,12.4],[41.4,13.2],[33,13.4],[32.4,13.8],[32.4,15.6],[24.4,15.8],[24,16.4],[0,16.4]],PLATE)]);for(let q=0;q<4;q++)for(let i=0;i<9;i++){const a=PI/4+q*PI/2+(i-4)*.052,b=rb(1.2,1.4,8,.4,PLATE,.3);add(c,b,Math.cos(a)*44,Math.sin(a)*44,1.6);b.rotation.z=a}
  add(c,plate([[-16,11.4,1],[-6,11.4,1],[.5,3,1],[7,11.4,1],[16.8,11.4,1],[16.8,7.6,1],[8,-3.4,1],[16.8,-4.4,1],[16.8,-11.4,1],[-16,-11.4,1],[-13.4,-4.4,1],[-7,-3.4,1],[-16,7.6,1]],7,PLATE,1),0,0,16.4);
  for(const [x,y] of [[525,590],[720,590],[525,786],[720,786]])add(c,dot(1.8,.2),Fz(x),Fy(y)-61.1,13.4);const h=C(c,26.6);k.extra('cap',h);k.part('cap',h,{n:[-1,0,0],zoom:9})}
 /* on F, +x of the picture is the operator side: at() mirrors nothing, because the front normal with y up gives local x = +z */
 {const g=G([lz([[14.8,0],[14.4,1.2],[10,1.2]],PLATE)],[k.cyl(10.6,.6,DARK)],[lz([[9.4,0],[9,5.4],[7.6,6]],BTN)]);for(let i=0;i<14;i++){const a=i/14*PI*2,b=rb(1.6,1.5,4.6,.4,BTN,.4);add(g,b,Math.cos(a)*9,Math.sin(a)*9,.6);b.rotation.z=a}add(g,lz([[7.5,5],[7.1,11.6],[6.2,12.4],[0,12.4]],BTN));add(g,tx('1',4.4),0,0,12.5);part('filter',FF(g,785,495,41.6),{zoom:7});F(rect(.5,2.2,.1,'#e9eceb'),Fz(785),Fy(495)+13.4,40.3)}
 {const g=G([rb(13.6,14,1.4,1,PLATE,.3)],[k.cyl(1.9,.5,BLK),0,0,1.4],[rb(3,5.6,3,.5,PLATE,.4),0,0,1.2]);for(const s of [-1,1]){const o=[],q=[];for(let i=0;i<=16;i++){const u=-1.3+i/16*4.3;o.push([s*(3.5+Math.cos(u)*2.5)-s*.6,4.1+Math.sin(u)*2.5]);q.push([s*(3.5+Math.cos(u)*1.6)-s*.6,4.1+Math.sin(u)*1.6])}const pts=[...o,...q.reverse()];g.add(skin([pts.map(([x,z])=>[x,-6.6,z]),pts.map(([x,z])=>[x,6.6,z])],PLATE,{ring:true,lim:.8}));for(const y of [-6.6,6.6])for(let i=0;i<16;i++){const n=pts.length;g.add(poly([[pts[i],pts[i+1],pts[n-2-i],pts[n-1-i]].map(([x,z])=>[x,y,z])],PLATE))}}part('clamp',FF(g,382,619,42.6),{zoom:6})}

 /* ================= connector side ================= */
 const Rn=[0,0,-1],R=(o,px,py,z=74.2)=>at(o,[Rx(px),Ry(py),-z],Rn),r2=(a,cx,cy)=>a.map(([x,y,r])=>[(x-cx)/S,(cy-y)/S,r]);
 R(rb(47,82.6,1.4,3,PLATE,.4),615,756);{const g=G([rb(45,80.4,.8,2.6,PLATE,.3)],[tx('USB HOST',1.7,{color:'#7f8688'}),-6,33,.85],[tx('OPEN',1.7,{color:'#7f8688'}),14,-35,.85]);for(const y of [35,-34])add(g,rb(5.6,1.4,.3,.4,DEEP,.05),-18.6,y,.7);const h=R(g,615,756,75.6);part('usbhost',h,{zoom:8})}
 const bos=(px,py)=>R(G([lz([[7.8,0],[7.4,1.4],[6,1.6]],PLATE)],[hole(6,2.9,BLK,1.6)]),px,py,74);
 {const g=new T.Group;for(const [x,y] of [[563,508],[761,508],[563,902]])g.add(bos(x,y));M.add(g);k.part('holesr',g,{n:Rn,zoom:9})}
 {const g=G([rb(39.4,50,1,1.6,PLATE,.4)],[rb(35.8,39.6,.2,.4,DEEP,.05),0,3,1]);for(let i=0;i<10;i++)add(g,rb(36,1.3,1.4,.3,PLATE,.3),0,22.4-i*4.36,.8);add(g,rb(1.6,40,1.4,.3,PLATE,.3),0,3,.9);add(g,screw(2.6,BLK,.6),0,-20.4,1);part('faninr',R(g,813,728,74.2),{zoom:8})}
 /* housing of VF SDI and DC OUT, facing the front */
 {const a=[[798,-60],[798,-88],[806,-92.6],[892,-92.6],[900,-86],[900,-60]],row=(y,i)=>a.map(([p,z],j)=>[Rx(p),y,z+(j>1&&j<5?i:0)]);const u=[row(Ry(632),4),row(Ry(624),0),row(Ry(488),0),row(Ry(477),9)];M.add(skin(u,BODY,{lim:.86}));M.add(poly([u[0].slice().reverse(),u[3]],BODY));M.add(poly([[[54.7,Ry(632),-88],[54.7,Ry(488),-88],[54.7,Ry(477),-66],[54.7,Ry(560),-60],[54.7,Ry(632),-66]]],BODY));
  part('vfsdi',F(bnc(true,13),Fz(340),Fy(473),54.6),{zoom:6});part('dcout',F(G([k.cyl(6,.8,NI)],[k.ring(5.4,4,5.4,NI)],[dot(4,1.6,BLK)],...[0,1,2,3].map(i=>[k.cyl(.5,1,GOLD),Math.cos(PI/4+i*PI/2)*1.9,Math.sin(PI/4+i*PI/2)*1.9,1.6])),Fz(313),Fy(537),54.6),{zoom:6});
  at(tx('VF-SDI',2),[66,Ry(522),-92.7],Rn);at(tx('DC OUT\n12 V 1 A',1.8),[66,Ry(584),-92.7],Rn)}
 /* housing of LENS/GRIP */
 {const a=[[704,-60],[704,-78],[712,-82],[770,-82],[777,-77],[777,-60]],row=(y,i)=>a.map(([p,z],j)=>[Rx(p),y,z+(j>1&&j<4?i:0)]);const u=[row(Ry(960),7),row(Ry(950),0),row(Ry(850),0),row(Ry(841),4)];M.add(skin(u,BODY,{lim:.86}));M.add(poly([u[0].slice().reverse(),u[3]],BODY));M.add(poly([[[86.5,Ry(960),-74],[86.5,Ry(950),-77],[86.5,Ry(850),-77],[86.5,Ry(841),-72],[86.5,Ry(841),-60],[86.5,Ry(960),-60]]],BODY));
  const g=G([k.ring(7,5.8,5.6,NI)],[k.cyl(5.8,1.4,BLK)]);for(let i=0;i<9;i++)add(g,k.cyl(.45,.9,GOLD),Math.cos(i/9*2*PI)*4.1,Math.sin(i/9*2*PI)*4.1,1.4);for(let i=0;i<3;i++)add(g,k.cyl(.45,.9,GOLD),Math.cos(i/3*2*PI)*1.6,Math.sin(i/3*2*PI)*1.6,1.4);part('lensgrip',F(g,Fz(349),Fy(852),86.5),{zoom:6});at(G([tx('LENS/\nGRIP',2)],[plate([[1.6,0],[-1.2,1.3],[-1.2,-1.3]],.08,'#e9eceb',0),0,-5]),[95.6,20,-82.1],Rn)}
 {const n=[0,.52,-.85];part('focusr',at(stud(),[Rx(889),130,-59.4],n),{zoom:6});at(cross(3.2),[Rx(838),132,-58.6],n);at(cross(3.2),[Rx(838),Ry(931),-65.6],[0,-.45,-.89]);
  at(G([rb(13.4,6,2.4,1,PLATE,.4)],[rect(11,.8,.3,DEEP),0,.6,2.3],[k.cyl(1.2,.4,BLK),0,-1.6,2.3]),[Rx(587),136,-56.4],[0,.6,-.8])}
 /* rear end of this side: air outlet and light sockets */
 {const g=G([rb(20.2,102,.6,1.4,PLATE,.2)],[rb(17.4,85.6,.2,.4,DEEP,.05),0,0,.6]);for(let i=0;i<17;i++)add(g,rb(17.4,1.6,1.6,.3,PLATE,.4),0,-40.6+i*5.08,.4);for(const y of [-46.8,46.8])add(g,screw(2.4,BLK,.6),0,y,.6);part('fanout',R(g,257,693,52.7),{zoom:9});for(const y of [458,931])R(cross(3.2),249,y,52.8)}
 /* connector housing: straight upper part, connectors on the slanted rear face */
 const N=[.837,0,-.548],xs=z=>208-(-54.4-z)*.681,A=(o,z,y,d=0)=>at(o,[xs(z)+N[0]*d,y,z+N[2]*d],N);
 {const p=[[150.6,-66],[151.4,-84],[156,-89.3],[176.4,-101.6],[208,-54.4],[208,-48],[150.6,-48]],row=(y,i,s=0)=>p.map(([x,z],j)=>[x,y+(z+48)*s,j>0&&j<4?z+i:z]);const u=[row(1.6,3,-.055),row(4.4,0,-.055),row(139.8,0,.052),row(141.4,3,.052)];M.add(skin(u,BODY,{lim:.86}));M.add(poly([u[0].slice().reverse(),u[3]],BODY));
  /* guard plate beside the connectors */
  const c=[172.6,94.5,-99.6],q=[-.516,0,-.857],o=holed([[-9,38,1.4],[17,38,2],[17,-38,2],[-9,-38,1.4],[-12.4,-34,1],[-12.4,34,1]],[8.3,-18].map(y=>rc([[-7.6,y+10,1.8],[-3.4,y+10,1.8],[-3.4,y-10,1.8],[-7.6,y-10,1.8]])),2.4,PLATE),g=at(o,c,q);
  for(const y of [28,-28.2])add(g,screw(2.4,BLK,.5),8,y,2.4);[['CONTROL PANEL',33.6],['SDI OUT 1',21.4],['SDI OUT 2',8.4],['GENLOCK IN',-7.4],['TC IN/OUT',-22.4]].forEach(([s,y])=>add(g,tx(s,1.6),5.6,y,2.5))}
 /* slanted face: audio and power column, then the video column */
 const pz=(px)=>Bz(px);
 {const xlr=(n,sil)=>{const f=[[-12.6,15],[12.6,15],[12.6,-15],[-12.6,-15]],g=new T.Group;if(sil)add(g,plate([[-12.6,14.6,1],[12.6,14.6,1],[12.6,-14.4,1],[-12.6,-14.4,1]],.7,SIL,.2));const c=[0,-.6];add(g,k.ring(10.4,8.8,1.8,SIL),...c);add(g,k.ring(8.8,7.7,1.4,BLK),...c);add(g,k.cyl(7.7,.7,BLK),...c);
   const pins=n==5?[[-4.2,1.6],[-2.6,-3],[2.6,-3],[4.2,1.6],[0,3.6]]:[[-3.8,1.4],[3.8,1.4],[0,-3.6]];for(const [x,y] of pins){add(g,k.ring(1.5,.9,.4,SIL),c[0]+x,c[1]+y,.7);add(g,dot(.9,.12),c[0]+x,c[1]+y,.7)}
   add(g,rb(8.6,6.4,3,1,STEEL,.6),0,13.2,.3);add(g,tx('PUSH',1.5,{color:'#3a3f41'}),0,13.4,3.35);add(g,rb(5.4,4,2,.6,STEEL,.4),0,9.6,.4);for(const [x,y] of [[-10,9.8],[10,-11]])add(g,screw(1.7,sil?STEEL:BLK,.5),x,y,.7);return g};
  part('in12',A(xlr(5,1),-66.6,By(474)),{zoom:7});part('in3',A(xlr(3),-66.6,By(598)),{zoom:7});part('in4',A(xlr(3),-66.6,By(713)),{zoom:7});
  A(tx('MIC',1.8),-56.6,By(408),.15);A(tx('INPUT 1/2',1.8),-79,By(408),.15);A(tx('INPUT\n3',1.7),-79.4,By(556),.15);A(tx('INPUT\n4',1.7),-79.4,By(672),.15);A(tx('CH\n1/3',1.6),-55.8,By(634),.15);A(tx('CH\n2/4',1.6),-55.8,By(750),.15);
  part('dcoutrs',A(G([k.cyl(6.4,.8,NI)],[k.ring(5.6,4.1,6.6,NI)],[dot(4.1,2,BLK)],...[0,1,2,3].map(i=>[k.cyl(.5,1,GOLD),Math.cos(PI/4+i*PI/2)*1.9,Math.sin(PI/4+i*PI/2)*1.9,2])),-68.4,By(796)),{zoom:6});A(tx('DC OUT/RS\n12 V 1 A',1.6),-58.4,By(784),.15);A(tx('DC IN',1.7),-57,By(812),.15);
  {const g=G([plate([[-12.6,11.4,1],[12.6,11.4,1],[12.6,-11.4,1],[-12.6,-11.4,1]],.7,SIL,.2)],[k.ring(9.4,8.4,1.4,BLK)],[k.cyl(8.4,.8,BLK)]);[[-3.4,3.2],[3.4,3.2],[3.4,-3.2],[-3.4,-3.2]].forEach(([x,y])=>add(g,k.cyl(1.1,5,SIL,{top:.8}),x,y,.8));for(const [x,y] of [[-10,8.6],[10,-8.6]])add(g,screw(1.6,STEEL,.4),x,y,.7);part('dcin',A(g,-67,By(864)),{zoom:7})}
  part('cpterm',A(G([k.ring(6.6,5.3,3.4,NI)],[k.cyl(5.3,1,BLK)],...Array.from({length:20},(_,i)=>{const r=i<11?4.2:i<18?2.6:.9,n=i<11?11:i<18?7:2,j=i<11?i:i<18?i-11:i-18,a=j/n*PI*2;return [k.cyl(.33,.6,GOLD),Math.cos(a)*r,Math.sin(a)*r,1]})),-88.8,By(438)),{zoom:6});
  [['sdi1',500],['sdi2',561],['genlock',624],['tc',686]].forEach(([id,y])=>part(id,A(bnc(true,13),-87.6,By(y)),{zoom:6}));
  for(const [z,y] of [[-96,418],[-83,457],[-83,531],[-96,592],[-83,716]])A(screw(1.6,BLK,.5),z,By(y),.05);A(screw(2.4,BLK,.6),-83.4,By(655),.05);
  /* LAN and USB, covers left off */
  A(rb(18,42,.5,1,DARK,.1),-91.6,By(821),0);part('lan',A(t.rj(16,14.4,false),-91.6,By(781),.4),{zoom:6});part('usbdev',A(G([k.frame(12.4,11.4,1.4,.8,1,SIL)],[rb(10.6,9.6,.3,.6,DEEP,.05)],[rb(6,4,1.2,.4,'#2b2e31',.1)],...[-1,1].flatMap(i=>[-1,1].map(j=>[rect(1,.6,1.3,GOLD),i*1.6,j*2.2,0]))),-91.6,By(861),.4),{zoom:6});for(const y of [741,820,900])A(rb(18.6,.8,.7,.3,PLATE,.2),-91.6,By(y),0);
  at(tx('LAN',1.7),[162,By(781),-92.9],[-.516,0,-.857]);at(tx('USB\nDEVICE',1.7),[162,By(861),-92.9],[-.516,0,-.857])}

 /* ================= rear ================= */
 const W=(o,px,py,x)=>at(o,[x,By(py),Bz(px)],X);
 {const g=new T.Group;for(let i=0;i<21;i++){g.add(at(rb(12.4,3.4,2.4,.4,PLATE,.4),[233.2,By(843-i*19),44.4],X,Y,g));if(i<18)g.add(at(rb(4,3.4,2.4,.4,PLATE,.4),[233.2,By(810-i*18.4),-40.6],X,Y,g))}M.add(g)}
 {const b=new T.Group;M.add(b);const q=(o,px,py,d=0)=>b.add(at(o,[247+d,By(py),Bz(px)],X,Y,b));b.add(at(rb(76.6,119.6,7.4,4,PLATE,.5),[233.6,By(656.5),0],X,Y,b));b.add(at(plate([[-38.3,59.8,4],[38.3,59.8,4],[38.3,-59.8,4],[-38.3,-59.8,4],[-38.3,-24.8,2],[-19.2,-24.8,1],[-19.2,20.4,1],[-38.3,20.4,2]],6.4,PLATE,.6),[240.6,By(656.5),0],X,Y,b));
  for(let i=0;i<26;i++){const y=436+i*18.4;if(i>3&&i<8)continue;const w=k.box(46.6,1.5,1.4,PLATE);const h=at(w,[247.4,By(y+6),Bz(525)],X,Y,b);w.rotation.z=.165;if(y+6>870||y<440)w.scale.x=.55,w.position.x=y<440?9:-9}
  q(rect(.5,118,.8,DEEP),437,656);for(const [x,y] of [[595,447],[595,865]])q(G([k.cyl(3.9,1.4,PLATE)],[screw(3.2,BLK,.5),0,0,1.2]),x,y);for(const [x,y] of [[344,556],[344,776]])q(screw(2.9,BLK,.8),x,y,.3);
  q(plate([[-7,0],[-5,5,2],[0,7,3],[5.4,4.4,1],[6.6,3.4],[14.6,3.4,2],[14.6,-3.4,2],[6.6,-3.4],[5.4,-4.4,1],[0,-7,3],[-5,-5,2]],.3,DEEP,0),527,664,1);q(k.ring(7.8,6.9,1.2,PLATE),527,664,.4);
  for(const y of [497,842])q(plate([[-7,2.6,2],[1,3.4,1],[4,6.4,2],[8.4,3,3],[8.4,-3,3],[4,-6.4,2],[1,-3.4,1],[-7,-2.6,2]],.3,DEEP,0),358,y,.3);
  M.add(b);k.part('batt',b,{n:X,zoom:11})}
 {const g=G([rb(18.6,44.6,.4,1,DARK,.1)],[rb(3,34,5.4,.8,BLK,.5),8.4,0,.2]);for(const y of [14,-14.6]){add(g,rb(13,1.6,2.6,.4,GOLD,.3),0,y,1.6)}part('battcont',W(g,360,665,241),{zoom:7})}
 part('battrel',W(G([plate([[8.6,-13,3],[-1,-8,3],[-1,13,1],[2.4,13,1],[4,2,3]].map(([x,y,r])=>[-x,y,r]),4,PLATE,1),0,0,0]),318,474,240),{zoom:7});
 {const g=G([k.frame(16,10,1,1,1,PLATE)],[rb(14,8,.3,.6,DARK,.05)]);for(const s of [-1,1]){add(g,k.cyl(1.9,.7,GOLD),0,s*3.4-0,.2);add(g,dot(1.1,.1),0,s*3.4,.9)}g.scale.x=.62;g.scale.y=1.6;const h=at(g,[Rx(185),Ry(596),-38.4],Rn);part('light',h,{zoom:6})}
 part('lightsw',at(G([k.cyl(4.4,2,PLATE,{top:3.4})],[k.cyl(1.4,9.4,SIL,{top:1.1}),0,0,1]),[240.6,By(888),Bz(536)],[0,-1,0],X),{zoom:6,n:[.6,-.7,0]});
 W(rb(17,4,4,.6,PLATE,.4),419,895,233);

 /* ================= top ================= */
 const H=(o,px,py,y=143)=>at(o,[Tx(px),y,Tz(py)],Y,[-1,0,0]);
 add(M,(()=>{const h=plate([[48,-46],[232.4,-46],[232.4,46],[48,46]],.5,BODY,.2);h.rotation.x=-PI/2;return h})(),0,142.7,0);
 const grp=(id,a,mk,q={})=>{const g=new T.Group;for(const [x,y] of a)g.add(H(mk(),x,y,143.1));M.add(g);k.part(id,g,{n:[0,1,0],zoom:9,...q})};
 grp('vfholes',[[341,290],[341,561]],()=>hole(6,3));grp('michold',[[457,290],[565,290]],()=>hole(6,3));grp('cpholes',[[941,290],[941,561],[850,354],[850,499]],()=>hole(6,3));grp('tophole',[[850,427]],()=>hole(7,3.2));
 for(const [x,y] of [[374,275],[663,275],[374,577],[683,577]])H(screw(2.4,BLK,.4),x,y,143.2);H(rb(52.6,22.6,.3,1,mt('#33363a',{roughness:.5}),.1),773,425,143.1);

 /* ================= handle ================= */
 {const V=new T.Group;M.add(V);const c=[[10.7,230.5],[12.6,227.6],[14.4,223.4],[15.1,220.5],[14.4,217.4],[12.6,213.2],[10.7,210.5],[-10.7,210.5],[-12.6,213.2],[-14.4,217.4],[-15.1,220.5],[-14.4,223.4],[-12.6,227.6],[-10.7,230.5]],row=(x,w)=>c.map(([z,y])=>[x,y,Math.max(-w,Math.min(w,z))]);
  const xs2=[[0,15.1],[Lx(362),15.1],[Lx(374),12.3],[Lx(456),12.3],[Lx(470),15.1],[Lx(552),15.1],[Lx(566),12.3],[Lx(652),12.3],[Lx(666),15.1],[Lx(715),15.1]],rs=xs2.map(([x,w])=>row(x,w)),bar=skin(rs,BODY,{ring:true,lim:.92});V.add(bar);V.add(poly([rs[0].slice().reverse(),rs.at(-1)],BODY));
  const post=(pts,x,tp,bt)=>{const p=LP(pts);for(const s of [-1,1])V.add(add(new T.Group,plate(p,7.4,BODY,.4),0,0,s>0?3.6:-11));V.add(add(new T.Group,plate(LP(tp),8,BODY,0),0,0,-4));V.add(add(new T.Group,plate(LP(bt),8,BODY,0),0,0,-4))};
  post([[195,183],[238,183],[238,285,4],[250,301,3],[336,327,5],[350,345,4],[350,446],[308,446],[308,362,4],[296,345,4],[208,319,4],[195,302,4]],0,[[195,183],[238,183],[238,216],[195,216]],[[308,408],[350,408],[350,446],[308,446]]);
  post([[670,183],[713,183],[713,446],[670,446]],0,[[670,183],[713,183],[713,216],[670,216]],[[670,408],[713,408],[713,446],[670,446]]);
  for(const x of [329,691.5]){V.add(at(rb(48.4,10.8,9.8,.8,BODY,.4),[Lx(x),143.1,0],Y,X,V));for(const s of [-1,1])V.add(at(hexb(4),[Lx(x),152,s*18.6],Y,X,V))}
  k.part('handle',V,{n:[0,.3,1],zoom:13});
  const g=new T.Group;for(const s of [-1,1])for(const x of [411,608])g.add(at(hole(5,3.6,BLK,.5),[Lx(x),Ly(146),s*12.3],[0,0,s],Y,g));g.add(at(hole(4,3.4,BLK,.4),[0,Fy(72),0],[-1,0,0],Y,g));for(const [x,r] of [[179,3.3],[303,3.6],[375,4.8],[473,4.8],[522,3.4],[572,4.8],[621,3.4],[670,4.8]])g.add(at(hole(r,r*.8,BLK,.3),[Tx(x),230.5,0],Y,X,g));V.add(g);k.part('holes38',g,{n:[0,.5,1],zoom:10});
  for(const x of [229,703])for(const y of [401,450])V.add(at(hexb(3.8),[Tx(x),229,Tz(y)],Y,X,V));V.add(at(dot(1.7),[Tx(425),230.5,0],Y,X,V));
  V.add(at(stud(),[Lx(290),230.2,0],Y,X,V));
  /* only a marker of this guide: the GPS module sits inside */
  const gp=k.mesh(new T.PlaneGeometry(48,43.6),k.mat('#5ec8d0',{transparent:true,opacity:.16,depthWrite:false}));gp.castShadow=gp.receiveShadow=false;V.add(at(gp,[Tx(547),231.2,0],Y,X,V));k.part('gps',gp,{n:[0,1,.2],zoom:9});
  k.extra('nohandle',V,true)}

 /* ================= underside ================= */
 const D=(o,px,py,y=0)=>at(o,[Ux(px),y,Uz(py)],[0,-1,0],[-1,0,0]);
 {const g=new T.Group;for(const [x,r] of [[368,4.9],[416,3.3],[464,4.9],[513,3.3],[561,4.9],[608,3.3],[867,4.9]])g.add(D(hole(r,r*.8,INS,.4),x,333,-.1));M.add(g);k.part('tripod',g,{n:[0,-1,0],zoom:10});for(const [x,y] of [[328,186],[867,186],[328,479],[867,479]])D(rb(7.6,17.6,1,3.7,RUB,.3),x,y)}

 /* ================= control panel ================= */
 {const V=new T.Group;M.add(V);const q=3.308,px=p=>(p-130)/q,py=p=>(887-p)/q,C=(a)=>a.map(([x,y])=>[px(x),py(y)]);
  /* housing, seen from the side */
  const pr=C([[912,37],[966,37],[1003,108],[1009,124],[1010,300],[996,319],[970,321],[912,321]]),row=(z,i)=>pr.map(([x,y],j)=>{const c=[250,214];return [mix(x,c[0],i),mix(y,c[1],i*.35),z]});const u=[row(-71.2,.06),row(-70,0),row(70,0),row(71.2,.06)];V.add(skin(u,BODY,{ring:true,lim:.9}));V.add(poly([u[0].slice().reverse(),u[3]],BODY));
  V.add(at(rb(120,56,6,10,PLATE,2),[236.8,216,0],[-1,0,0],Y,V));for(const [y,z] of [[250,64],[250,-64],[176.6,62],[176.6,-46]])V.add(at(screw(2.4,BLK,.5),[236.4,y,z],[-1,0,0],Y,V));
  /* front face: flat below, leaning back above y = 231 */
  const cz=p=>(513-p)/7.2,cy=p=>257.2-p/7.2,nS=[.905,0,0],SL=[.892,.452,0],on=(o,p,r,d=0)=>{const y=cy(r),z=cz(p),up=y>231,x=up?mix(265.4,253,(y-231)/26.2):265.9,n=up?SL:X;return at(o,[x+n[0]*d,y+n[1]*d,z],n,Y,V)};
  const pb=(id,o,p,r,z=6)=>part(id,on(o,p,r),{zoom:z});
  /* display */
  V.add(at(k.frame(91.4,58.4,3,2.6,2.6,PLATE),[265.6,cy(330),cz(475)],X,Y,V));V.add(at(rb(88,55,.6,1.4,GLOSS,.1),[266,cy(330),cz(475)],X,Y,V));V.add(at(rb(91,12,12,2,PLATE,.6),[254,cy(162),cz(475)],X,Y,V));
  const L=k.screen(86.1,52.4,620,window.VLT_LCD);const lh=at(L,[266.75,cy(331.5),cz(475)],X,Y,V);part('lcd',lh,{zoom:9});
  const wb=s=>G([k.ring(6.8,5.9,.8,PLATE)],[k.cyl(5.9,.4,DARK)],[k.ring(5.5,4.4,1.8,LEDW)],[k.cyl(4.5,2,BLK)],[tx(s,2),0,0,2.05]);
  for(const [id,s,p,r] of [['p-home','HOME',95,84],['p-play','PLAY',91,245],['p-tc','TC',91,350],['p-info','INFO',91,456],['p-view','VIEW',95,562]])pb(id,wb(s),p,r);
  {const g=G([k.ring(9.6,8,1.2,PLATE)],[k.ring(8,7.2,3.2,LEDW)],[k.cyl(7.2,3.6,RED)],[tx('REC',3),0,0,3.65]);for(const s of [0,PI]){const a=[];for(let i=0;i<=14;i++){const v=s-.8+i/14*1.6;a.push([Math.cos(v)*11,Math.sin(v)*11,2])}add(g,tube(a,1.6,PLATE,.5,24))}pb('p-rec',g,904,90)}
  for(const [id,s,p] of [['p-menu','MENU',846],['p-exit','EXIT',946]]){pb(id,G([k.ring(4.7,3.4,1,BLK)],[dot(3.4,.2)],[k.cyl(3,2,BTN,{top:2.7})]),p,246,5);on(tx(s,2.1),p,200,.15)}
  {const g=G([k.ring(12.4,11.6,.8,PLATE)],[k.cyl(11.6,2,BLK)],[lz([[10.6,0],[10.2,8],[9.2,9.6],[7.4,9.8],[7,9],[0,9]],BTN)]);for(let i=0;i<16;i++){const a=i/16*PI*2,b=rb(2.2,2.4,7.4,.6,BTN,.5);add(g,b,Math.cos(a)*10,Math.sin(a)*10,.6);b.rotation.z=a}pb('p-jog',g,894,407,7);const a=[];for(let i=0;i<=18;i++){const v=-.86+i/18*1.72;a.push([Math.cos(v)*15.6,Math.sin(v)*15.6,2.4])}on(tube(a,1.5,PLATE,.5,34),894,407)}
  pb('p-lock',G([k.frame(13.6,9,.8,1.2,4.4,BLK)],[rb(11.4,7,.2,3.4,DARK,.05)],[rb(7.4,5,2,2.4,BTN,.5),.8,0,.1],[rb(.9,3,.2,.4,DEEP,.05),.8,0,2.1]),896,568,5);on(tx('LOCK',2.1),896,521,.15);
  for(const [p,o] of [[837,1],[956,0]]){const a=[];for(let i=0;i<=(o?8:10);i++){const w=i/10*PI;a.push([Math.cos(w)*.75,Math.sin(w)*.85,0])}on(G([rb(2.2,1.7,.08,.2,'#e9eceb',0)],[tube(a,.2,mt('#e9eceb'),.5,16),o?.9:0,.8,.04]),p,526,.12)}
  /* six operation buttons around the display */
  for(const [id,r] of [['p-top',76],['p-bot',579]]){const g=new T.Group;V.add(g);for(const p of [291,475,657]){g.add(on(G([plate(id=='p-top'?[[-7.2,-6.4],[-7.2,5.4,2],[7.2,5.4,2],[7.2,-6.4]]:[[-6.2,5.4],[6.2,5.4],[6.2,-4.4,1],[-6.2,-4.4,1]],1.4,PLATE,.4)],[rb(9.2,6.4,1.4,.8,LEDW,.4),0,0,1.2]),p,r))}k.part(id,g,{n:id=='p-top'?SL:X,zoom:8})}
  for(const p of [381,565])on(rb(12.8,7,.8,1,PLATE,.3),p,566);
  /* mount: plate with the four screws, turntable, tilt clamp with its lever, cable */
  const m=new T.Group;V.add(m);const f=(o,x,y,z,n=Y,u2=X)=>m.add(at(o,[x,y,z],n,u2,m));f(rb(78,40,5.4,2,PLATE,.6),px(832),143.6,0);f(rb(50,36,4,1.6,PLATE,.5),px(828),149,0);f(k.cyl(15,4,PLATE),px(836),153,0);f(rb(74,12.6,11.6,1.4,PLATE,.6),px(858),156.4,0);for(const s of [-1,1]){f(k.cyl(2.4,.4,DEEP),px(850),162,s*31,[-1,0,0],Y);for(const x of [941,850])f(hexb(3.4),Tx(x),149,s*(x>900?35.2:19))}
  f(rb(36,30,8,8,PLATE,1),px(893),170,0,[-1,0,0],Y);f(k.cyl(17.6,8,PLATE),px(893),181,0,[-1,0,0],Y);f(k.cyl(13.8,1.4,BLK),px(863),181,0,[-1,0,0],Y);f(screw(3.2,BLK,.8),px(858),181,0,[-1,0,0],Y);
  {const l=at(G([rb(6.4,28,5,2.4,PLATE,1)],[rb(5.6,10,6,2,BTN,.8),0,8]),[px(868),190,-10],[-1,0,0],[0,.92,-.4],m);k.part('cplever',l,{n:[-.8,.3,-.4],zoom:8})}k.part('cpmount',m,{n:[.2,.5,1],zoom:10});
  const cb=new T.Group;V.add(cb);cb.add(at(rb(19,16,10,3,PLATE,1.4),[238,207,42.5],[-1,0,0],Y,cb));for(let i=0;i<4;i++)cb.add(at(k.cyl(6-i*.4,3,BLK),[233,197-i*3.4,42.5],[0,-1,0],X,cb));
  cb.add(tube([[233,190,42.5],[232,176,42],[242,160,20],[250,152,-20],[246,146,-52],[222,132,-92],[210,128,-104],[200,By(438),-101],[193.4,By(438),-92.6]],2.9,RUB,.5,140));cb.add(at(G([k.cyl(6.4,14,RUB,{top:4})]),[xs(-88.8)+N[0]*3.4,By(438),-88.8+N[2]*3.4],N,Y,cb));k.part('cpcable',cb,{n:[.3,.4,-1],zoom:12});k.extra('nocable',cb,true);
  k.extra('nopanel',V,true)}
 return M};
/* HOME screen as pictured on page 92, with the values of the brochure photo (page 5) */
window.VLT_LCD=(g,w,h)=>{const W=620,H=377;g.setTransform(w/W,0,0,h/H,0,0);g.fillStyle='#0a0a0c';g.fillRect(0,0,W,H);const f=(s,x,y,z,c='#101010',a='center',b=600)=>{g.fillStyle=c;g.font=`${b} ${z}px "Open Sans Condensed","Barlow Semi Condensed",Arial,sans-serif`;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)};
 g.fillStyle='#6a7180';g.fillRect(0,62,W,30);g.fillRect(0,285,W,30);g.fillStyle='#f4f5f2';for(let i=0;i<3;i++){g.fillRect(i*207+2,2,203,60);g.fillRect(i*207+2,315,203,60)}
 ['FPS','COLOR','SHUTTER'].forEach((s,i)=>f(s,104+i*207,77,22,'#f2f3f4'));['EI','SYSTEM','WB'].forEach((s,i)=>f(s,104+i*207,300,22,'#f2f3f4'));
 f('23.98',92,33,36);f('fps',165,38,20);f('MAIN  V-Log',311,20,19);f('Proxy  V-Log',311,45,19);f('180.0',498,33,36);f('deg',578,38,20);f('ISO',30,350,17);f('800',110,346,36);f('MAIN  4096x2160',311,332,18);f('Proxy  1920x1080',311,358,18);f('3200',505,346,36);f('K',575,351,20);
 f('M',60,120,20,'#d5d7d8');f('−',120,120,22,'#e8e9ea');f('AVC-Intra 4K422',290,120,18,'#e8e9ea');f('S',60,160,20,'#d5d7d8');f('−',120,160,22,'#e8e9ea');f('TCG',90,240,20,'#e8e9ea');f('01:02:15:20',215,238,34,'#ffffff');f('A001',430,222,18,'#e8e9ea');f('C000',430,250,18,'#e8e9ea');f('@23.98p',510,250,16,'#e8e9ea');g.strokeStyle='#9aa0a6';g.strokeRect(455,105,80,86)};
