/* Panasonic AJ-HPX3100, 3D model. Same way of building as the AJ-PX5000 guide, whose body has the same frame.
   Millimetres inside one group that is scaled by 1/30. Control side and front are measured on the dimension drawing in the operating
   instructions (page 13), the compartments behind the doors, the rear and the connectors on the photographs in Panasonic's brochure,
   the shape of the grip side and the top on the perspective figures (pages 16 to 27).
   x = distance from the front of the lens mount towards the rear plus 6.2, y up from the underside, z from the lens axis:
   + is the control side, - the grip side. */
window.HPX3100_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const BN=mt('#8f8872',{metalness:.7,roughness:.4}),bx=h=>{const g=bnc(true,h);g.traverse(o=>{if(o.isMesh&&o.material===NI)o.material=BN});return g};
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-178/30,-134/30,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#2b2e32',{roughness:.55}),RIB=mt('#17191b',{roughness:.7}),PAD=rough('#141517','pad',{roughness:.95,metalness:0}),RED=mt('#b92c12',{roughness:.45}),LAMP=mt('#4a1c1c',{roughness:.25}),BLUE=mt('#3b62c4',{roughness:.4}),GREEN=mt('#5fbf45',{roughness:.3}),INK='#e9eceb';
 const X=[1,0,0],Z=[0,0,1],Y=[0,1,0],FW=[-1,0,0],NZ=[0,0,-1];
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),A=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,A);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(A,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const cap=(ring,c,m)=>M.add(solid(ring.flatMap((p,i)=>[...p,...ring[(i+1)%ring.length],...c]),m,.8));
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP),bar=(w,h)=>rect(w,h,.08,INK);
 const well=(r,m=PLATE)=>G([k.ring(r+.7,r,.5,m)],[screw(r*.8,BLK,.4)]);

 /* ================= body ================= */
 const NOSE=x=>x<28?20.2+(x-14)*.557:x,W=x=>lerp(x,[[14,44],[17,46.5],[22,50],[27,52],[50,57],[75,60.6],[110,62],[232,63],[300,64.4],[335,64],[346,62]]);
 const wn=x=>[-(W(x+1)-W(x-1))/2,0,1];
 const yt=x=>lerp(x,[[14,172],[18,176],[24,181],[32,183.6],[75,186],[105,189.6],[165,192],[220,201],[272,208],[346,209]]);
 const ysh=x=>lerp(x,[[14,166],[20,172],[26,176],[75,179.6],[140,181.6],[220,189],[262,196.4],[285,199],[346,200]]);
 const yb=x=>lerp(x,[[12,13],[25,12],[72,12],[77,16],[84,25],[92,36],[104,47],[114,52.6],[214,52.6],[226,45],[239,30],[250,13],[258,6],[268,2],[346,2]]);
 const zlow=x=>lerp(x,[[14,46],[22,48],[32,54],[50,60],[75,62],[105,62],[222,63],[250,69],[272,74],[346,74]]);
 const zn=x=>x<51.6?lerp(x,[[14,46],[45,49],[51.5,49.6]]):Math.max(zlow(x),x<100?62:0);
 const BACK=y=>lerp(y,[[0,348.6],[62,349],[72,347],[200,341],[209,339.6]]),FRONT=y=>lerp(y,[[12,21],[20,16.8],[40,14.2],[58,15.4],[72,20],[80,20.2],[166,20.2],[176,22],[186,25.4]]);
 const quad=(a,b,c)=>x=>a*(x-177)*(x-276)/(136*235)+b*(x-41)*(x-276)/(136*-99)+c*(x-41)*(x-177)/(235*99);
 const gw=x=>x<41?-46.6:-lerp(x,[[41,55],[55,60],[90,66.5],[150,71],[220,73],[300,73],[346,72]]),glo=x=>lerp(x,[[41,66],[90,72],[130,80],[190,83],[240,76],[290,70],[318,66],[346,64]]);
 const ring=(x,o={})=>{const b=yb(x),s=ysh(x),T_=yt(x),Tc=x<22.95?167.4:T_,w=W(x),rec=o.rec,g2=gw(x),gl=x<67?-33:-lerp(x,[[67,60],[120,64],[218,66],[262,72],[300,77],[346,77.6]]),sl=glo(x);
  const q=[[0,b],[zlow(x)-6,b],[zlow(x)-1.2,b+3],[zlow(x),Math.max(b+8,20)],[zlow(x),Math.max(35,b+9)],[zn(x),Math.max(36.4,b+10)],[Math.max(zn(x),w-3),Math.max(52,b+11)],[w,Math.max(57.4,b+12)]];
  const yu=rec==2?121.2:rec==3?121.2:104.8;q.push([rec?w-9:w,Math.max(57.6,b+12.2)],[rec?w-9:w,yu],[w,yu+.2]);
  q.push([w,s-.4],[w-2.2,s+(T_-s)*.45],[46,T_-1.2],[42,Tc],[0,Tc],[-40,Tc],[-43.4,Tc-.6],...(x<41?[[-44,T_-3],[-44,T_-4],[-43.6,168],[g2,160],[g2,110],[g2,64.2],[gl,63.6]]:[[g2*.8,Tc-2.6],[g2*.85,Tc-6],[g2+5.6,T_-26],[g2+1,T_-44],[g2,118],[g2+.8,Math.max(sl+12,92)],[g2+3,sl]]),[gl,Math.max(b+9,x<67?20:sl-14)],[gl+1.6,b+2.6],[gl+7,b]);
  return q.map(([z,y])=>[o.x?o.x(y,z):NOSE(x),y,z])};
  {const R=[];R.push(ring(14,{x:FRONT}));for(const x of [16,18,20.5,22.9,23,27,34,40.9,41,43,47,51.4,51.7,60,66.9,67,75,84,92,104,112])R.push(ring(x));
  R.push(ring(112.1,{rec:1}));for(const x of [118,140,165,177,190,214,219.6])R.push(ring(x,{rec:1}));R.push(ring(219.7),ring(221.5),ring(221.6,{rec:2}));
  for(const x of [226,239,248])R.push(ring(x,{rec:2}));
  for(const x of [262,276,300,318,326.6])R.push(ring(x,{rec:2}));R.push(ring(326.7),ring(336),ring(343.6),ring(346,{x:y=>BACK(y)-2}).map(([x,y,z])=>[x,y,z*.99]),ring(346,{x:BACK}).map(([x,y,z])=>[x,mix(105,y,.985),z*.965]));
  M.add(skin(R,BODY,{ring:true,lim:.86}));cap(R[0],[14,95,0],BODY);cap(R[R.length-1],[346,105,0],BODY)}
 /* recess rims: end walls between the bays are drawn by the skin; floors get a dark finish */
 const cw=(o,x,y,d=0,home=M)=>at(o,[x,y,W(x)+d],wn(x),Y,home),lab=(s,x,y,h=1.9,o)=>cw(tx(s,h,o),x,y,.12);
 /* seam between front panel and rear body, and the long top seam */
 const seam=(pts,w=.5)=>M.add(t.tube(pts,w,DEEP,.02,120));
 seam([[78,180,W(78)+.1],[78,151,W(78)],[80,150,W(80)+.1],[92,150.4,W(92)+.1]],.35);seam([[104,181,W(104)+.05],[104,103,W(104)+.05]],.2);seam(Array.from({length:30},(_,i)=>{const x=22+i*7.4;return [x,ysh(x)-.6,W(x)+.05]}),.3);
 /* screw wells on the control side */
 for(const [x,y] of [[39.4,170.6],[181.6,176]])cw(well(3.4),x,y,.1);cw(well(4),328,198,-.8);cw(well(3),29.4,23.8,-3.2);at(well(4.4),[293.6,17.2,74.2],Z);

 /* ---- front panel ---- */
 const xy=(id,o,x,y,q={})=>part(id,cw(o,x,y,q.d??.1),{zoom:4,...q});
 [['scan1','−',56.4],['scan2','+',68.4]].forEach(([id,s,x])=>{const l=s=='+'?1:-1;const g=G([k.ext(k.shape(rc([[-5.3,4.3,1.6],[5.3,4.3,1.6],[5.3,-4.3,l>0?3.6:1.4],[-5.3,-4.3,l>0?1.4:3.6]])),.3,DEEP,.05)],[k.ext(k.shape(rc([[-4.6,3.7,1.4],[4.6,3.7,1.4],[4.6,-3.7,l>0?3.2:1.2],[-4.6,-3.7,l>0?1.2:3.2]])),1.3,BTN,.3)],[rect(3.4,.4,.06,'#6d7378'),0,0,1.62]);if(l>0)add(g,rect(.4,3.4,.06,'#6d7378'),0,0,1.62);xy(id,g,x,167)});lab('SYNCHRO SCAN',62.6,173.4,2);
 {const s=k.screen(24,16,480,(c,w,h)=>{c.fillStyle='#2b2d30';c.fillRect(0,0,w,h);c.font='600 40px Barlow,Arial';c.textBaseline='middle';const L=[['ND','CC'],['1','CLEAR','A','3200K'],['2','1/4ND','B','4300K'],['3','1/16ND','C','5600K'],['4','1/64ND','D','6300K']],H=h/5.3;c.fillStyle='#e9eceb';c.fillText('ND',70,H*.62);c.fillStyle='#e0962f';c.fillText('CC',310,H*.62);
   for(let i=1;i<5;i++){const y=H*(i+.62);c.fillStyle='#e9eceb';c.fillRect(8,y-24,36,48);c.fillText(L[i][1],56,y);c.fillStyle='#e0962f';c.fillRect(246,y-24,36,48);c.fillText(L[i][3],294,y);c.fillStyle='#2b2d30';c.fillText(L[i][0],16,y);c.fillText(L[i][2],252,y)}});
  xy('table',G([k.frame(26.4,17.8,.7,.8,1.4,PLATE)],[rb(25,16.4,.3,.8,PLATE,.05)],[s,0,0,.4]),47.2,151.6,{d:.2})}
 xy('focal',G([k.ring(1.5,1.2,.08,INK)],[bar(.35,6)]),58.8,119.6);
 const user=(id,x,y,r,s,ly)=>{xy(id,G([lz([[r+3.4,.1],[r+3,1],[r+2.2,1.2],[r+.6,-1.4]],PLATE)],[k.cyl(r,1.2,BTN),0,0,-1],[k.ring(r*.62,r*.5,.3,BLK),0,0,.2],[k.cyl(r*.3,.3,BLK),0,0,.2]),x,y,{d:.1});s&&lab(s,x-(s=='1'?3.6:0),y+ly,2.1)};
 user('usermain',48.4,91,4,'',9);cw(G([k.ext(k.shape(rc([[-17,-8,8],[-17,8,8],[17,8,8],[17,-8,8]])),.25,BLK,.05)]),76,91,-.05);user('user1',68.4,91,4,'1',9.6);user('user2',83.4,91,4,'2',9.6);lab('USER\nMAIN',36.4,91.4,2);lab('USER',76,101.4,2);user('shot',69,147.8,4,'',9.4);lab('SHOT\nMARKER',69,159.4,1.9);
 xy('memo',G([lz([[9,.1],[8.8,1],[7.6,1.1],[5,-2.2]],BLK)],[k.cyl(4.7,1.6,BTN),0,0,-2],[k.ring(3,2.4,.3,BLK),0,0,-.4],[k.cyl(1.4,.3,BLK),0,0,-.4]),92,164.2);lab('TEXT MEMO',91.4,175.8,2);
 /* slide switch: orange window, black knob with a white line */
 const slide=(w,h,p,m=RED)=>G([k.frame(w+1.4,h+1.4,.6,.6,.7,BLK)],[rb(w,h,.25,.4,m,.03)],[rb(w-.4,3,1.5,.4,BLK,.15),0,p,.1],[rect(w*.55,.8,.1,WH),0,p,1.62]),slideH=(w,h,p)=>G([k.frame(w+1.4,h+1.4,.6,.6,.7,BLK)],[rb(w,h,.25,.4,RED,.03)],[rb(3,h-.4,1.5,.4,BLK,.15),p,0,.1],[rect(.8,h*.6,.1,WH),p,0,1.62]);
 xy('monsel',slide(5,8.2,0),58.8,129.2);lab('MONITOR SELECT',58.6,137,1.9);['CH 1/3','ST','CH 2/4'].forEach((s,i)=>{const y=132-i*2.8;cw(bar(1,.3),63.6,y,.12);lab(s,i==1?66:69,y,1.8)});
 xy('chsel',slide(5,6.4,1),58.8,109.4);['CH 1/2','CH 3/4'].forEach((s,i)=>{const y=111-i*3.4;cw(bar(1,.3),63.6,y,.12);lab(s,69,y,1.8)});
 lab('F.AUDIO LEVEL',41.4,129.8,1.9);
 {const g=G([k.cyl(8.6,3.4,BLK,{top:8.2})],[k.cyl(6.6,.2,BTN),0,0,3.4]);for(let i=0;i<48;i++){const a=i/48*2*PI;const b=k.box(.4,.7,2.6,'#1c1e20');add(g,b,Math.cos(a)*8.5,Math.sin(a)*8.5,1.5);b.rotation.z=a+PI/2}for(let i=0;i<=10;i++){const a=(-52-i*28)*-PI/180;const q=tx(String(i),1.7);add(g,q,Math.cos(a)*6.9,Math.sin(a)*6.9,3.7);q.rotation.z=a-PI/2}xy('faudio',g,42.8,115.6);
  const c=[];for(let i=0;i<=16;i++){const a=(100-i*13)*PI/180;c.push([42.8+Math.cos(a)*11,115.6+Math.sin(a)*11])}const pts=[[27.4,126.4],...c,[27.4,96.8]];M.add(t.tube(pts.map(([x,y])=>[x,y,W(x)+.1]),.8,BODY,.05,120))}
 const knob=(id,s,x,y,ly)=>{const g=G([lz([[9.6,0],[9.4,.8],[8.6,1]],PLATE)],[k.cyl(8.3,4.4,BLK,{top:7.9})],[k.ring(7.4,7,.12,'#26282a'),0,0,4.4]);for(let i=0;i<40;i++){const a=i/40*2*PI,b=k.box(.5,.5,3,'#1e2022');add(g,b,Math.cos(a)*8.15,Math.sin(a)*8.15,2.2)}add(g,k.ext(k.shape([[-.8,3.4],[0,6],[.8,3.4]]),.08,INK,0),0,0,4.44);xy(id,g,x,y,{zoom:4.4});lab(s,x,ly,2)};
 knob('alarm','ALARM',92,140.4,152.6);knob('monitor','MONITOR',92,116.2,128.2);for(const [y0,y1] of [[131.6,125],[107,102]]){for(const x of [83.4,100.8])cw(dot(.9,.1),x,y0-1.2,.05)}
 seam([[78,148,W(78)],[78,133,W(78)],[80,131.6,W(80)],[96,131.4,W(96)]],.25);seam([[96,126,W(96)],[80,125.8,W(80)],[78,124,W(78)],[78,107,W(78)],[84,102.4,W(84)],[104,103,W(104)],[112,104,W(112)]],.25);

 /* ---- shelf with the four toggle switches and the power block ---- */
 {const sec=(x,s=1)=>{const w=W(x)-2;return [[x,82,w],[x,80.4,mix(w-3,57.4,s)],[x,69,mix(w,73.2,s)],[x,66.6,mix(w,75.2,s)],[x,65.4,mix(w,75.2,s)],[x,54,mix(w,70.4,s)],[x,50.4,mix(w,66,s)],[x,48.6,w-1]]};const R=[sec(21,.02),sec(23.4,.72),sec(25,.94),sec(28),sec(60),sec(92),sec(99,.96),sec(106,.72),sec(111.6,.3),sec(113,.02)];M.add(skin(R,BODY,{lim:.8}));
  const n=[0,.815,.58],sl=(o,x,u=0,d=0)=>at(o,[x,74.9-u*.58,65.6+u*.815+d*.6],n,[0,.58,-.815]);
  sl(G([k.frame(68,10.6,.7,.6,3,PLATE)],[rb(67,9.6,.3,2.6,DARK,.05)]),65,0,.1);
  for(const [x,w] of [[45,8],[71,20],[95,8]])sl(rb(w,9.2,.4,.6,PLATE,.1),x,0,.2);
  const tog=()=>G([k.cyl(3.4,.5,BLK)],[k.ring(2.4,1.9,.7,STEEL)],[k.cyl(1.05,6.4,SIL,{top:1.35}),0,0,.4],[k.cyl(1.35,.4,WH),0,0,6.6]);
  [['marker',38.8],['gain',55.4],['output',72],['wbal',90]].forEach(([id,x])=>part(id,sl(tog(),x,0,.5),{n:[0,.5,1],zoom:4.4}));
  const f=[0,-.37,.93],lb=(s,x,y,h=2)=>at(tx(s,h),[x,y,70.4+(y-54)*.42+.25],f);lb('MARKER SEL',41,63);lb('MODE CHECK/\nMENU CANCEL',42,58.2);lb('GAIN',56.8,63);lb('OUTPUT',70.6,63);lb('WHITE BAL',85.2,63);
  at(k.frame(63.6,11.6,.15,.25,.6,DEEP),[63,60.6,73.1],f)}
 {const P=new T.Group;M.add(P);at(G([k.ring(4,2.2,1,BLK)],[k.ring(2.2,1.75,1.4,SIL)],[dot(1.75,.2)]),[51.5,43.6,56],FW,Y,P);k.part('phones1',P,{n:[-.6,0,.8],zoom:4.4});at(rb(4.6,12,1.2,1,BTN,.3),[56.4,43.4,62.4],Z);at(tx('PHONES',1.9),[67,47.8,62.8],Z)}
 {const zz=60.2,g=G([k.ext(k.shape(rc([[-13,-6,6],[-13,8,5],[9,8,6],[13.4,1,5],[9,-7.6,6],[-7,-8,5]])),.6,PLATE,.4)],[k.ext(k.shape(rc([[-11.6,-5,5],[-11.6,6.6,4],[8,6.6,5],[11.8,1,4],[8,-6.4,5],[-6,-6.6,4]])),.3,DEEP,.05),0,0,.8],[k.cyl(4.4,1.6,BLK),-5,0,.8],[k.ring(4,3,3,STEEL),-5,0,.8],[k.cyl(1.7,6.4,SIL,{top:2.3}),-5,0,1]);part('power',at(g,[62.6,27.4,zz],Z),{zoom:5});for(const [q,x,y,z] of [['ON',47.6,30.6,59.8],['POWER',44,20.4,59.7],['OFF',76.2,31.6,62.4]])at(tx(q,2.1,{color:'#646c74'}),[x,y,z],Z)}

 /* ---- LCD monitor with the thumbnails, and the display window (both as in the brochure photographs, the clips without pictures) ---- */
 const THUMBS=(c,w,h)=>{const u=w/300,f=(n,W=600)=>c.font=`${W} ${n*u}px Barlow,Arial`,x=(s,a,b,n=8,q='#e9edf0',al='left')=>{f(n);c.fillStyle=q;c.textAlign=al;c.fillText(s,a*u,b*u)},r=(a,b,d,e,q)=>{c.fillStyle=q;c.fillRect(a*u,b*u,d*u,e*u)};const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c9ccce');g.addColorStop(1,'#8f969b');c.fillStyle=g;c.fillRect(0,0,w,h);c.textBaseline='middle';r(10,8,146,11,'#16181b');x('ALL',18,14,9);
  x('P2',194,14,9,'#101214');r(206,8,11,11,'#dfe2e4');x('1',211.5,14,9,'#15171c','center');r(218,8,11,11,'#e8c533');x('2',223.5,14,9,'#15171c','center');x('HDD',290,14,9,'#101214','right');
  const T=['00:00:00.00','01:13:15.08','02:18:22.04','03:24:36.07','07:52:16.11','08:32:05.22','14:48:30.01','19:08:47.15','19:54:13.07','24:18:44.12','25:36:21.04','29:21:08.15'];
  T.forEach((t,i)=>{const X=16+(i%4)*70,Y=24+(i/4|0)*44;r(X-1.5,Y-1.5,61,33.6,i?'#e4e7e9':'#e8c533');r(X,Y,58,30.6,'#3a4250');if(!i)x('01',X+3,Y+6,7.6);x(t,X+29,Y+37,7.4,'#101214','center')});
  r(0,155,300,14,'#767d82');x('AVC-I 100   1080/60i',10,162,8);x('DUR',176,162,8);r(194,156.4,68,11,'#16181b');x('00:03:34:20',228,162,8.4,'#e9edf0','center')};
 const WINDOW=(c,w,h)=>{const u=w/1075,B='#33302c',f=n=>c.font=`600 ${n*u}px Barlow,Arial`,x=(s,a,b,n,al='left')=>{f(n);c.textAlign=al;c.fillText(s,(a-57)*u,(b-470)*u)},r=(a,b,d,e)=>c.fillRect((a-57)*u,(b-470)*u,d*u,e*u);
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a9a47a');g.addColorStop(.5,'#8f9170');g.addColorStop(1,'#b3a36c');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle=B;c.textBaseline='middle';
  x('DF',143,532,46);x('HD',540,534,46);r(106,574,664,5);x('TCG',246,614,50);x('h',162,808,34);x('min',306,808,34);x('s',508,808,34);x('frm',656,808,34);r(106,830,664,5);for(const a of [106,270,434,598,766])r(a,806,4,28);
  const S={0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',6:'acdefg',8:'abcdefg'},seg=(d,X)=>{c.save();c.transform(1,0,-.13,1,(X-57)*u,(665-470)*u);for(const q of S[d]){const P={a:[8,0,42,9],d:[8,98,42,9],g:[8,49,42,9],f:[0,8,9,40],e:[0,58,9,40],b:[49,8,9,40],c:[49,58,9,40]}[q];c.fillRect(P[0]*u,P[1]*u,P[2]*u,P[3]*u)}c.restore()};
  '01382306'.split('').forEach((d,i)=>seg(d,[128,200,300,370,455,540,632,722][i]));for(const a of [262,434,606])for(const b of [700,742])r(a,b,8,8);
  for(const [s,y,n] of [['MEDIA',882,5],['BATT',950,7]]){x(s,106,y+2,46);c.strokeStyle=B;c.lineWidth=3*u;c.strokeRect((250-57)*u,(y-23-470)*u,516*u,48*u);x('E',260,y+3,32);x('F',736,y+3,32);for(let i=0;i<n;i++)r(288+i*64,y-13,55,26)}r(106,1002,664,5);
  for(const [s,y] of [['0',578],['10',692],['20',808],['30',922],['40',980],['∞',1010]])x('- '+s+' -',938,y,26,'center');x('-dB',934,1048,28,'center');r(816,1003,70,12);r(986,1003,70,12);x('1',822,1054,46);x('2',990,1054,46)};
  xy('speaker',G([k.frame(26,4.8,.5,.7,2.2,PLATE),0,2.6],[rb(24.6,3,.35,1.4,DEEP,.05),0,2.6],[k.frame(26,4.8,.5,.7,2.2,PLATE),0,-2.6],[rb(24.6,3,.35,1.4,DEEP,.05),0,-2.6]),157.4,173.6);
 {const g=G([rb(96.6,66,.5,2,DEEP,.1),0,0,-.4],[rb(94.8,64.6,5,2.2,PLATE,.8),0,0,-1],[rb(84,55,.4,3,GLOSS,.05),1,0,4.4]);const s=k.screen(70,40,1000,THUMBS);add(g,s,1,0,4.85);add(g,rb(16,43,6.4,1.4,BTN,.6),-56,-.4,-1.6);xy('lcd',g,174.4,134.6,{d:.4,zoom:8})}
 {const g=G([rb(9.4,33,.4,1,PLATE,.1),0,.7],[rb(5.4,17,2,.8,BTN,.4),1.4,0,.3],[rb(1.6,13,.5,.4,BLK,.1),-1.4,0,1.6]);xy('open',g,226.4,134.4,{d:.1});lab('OPEN',226,149.4,1.9);cw(G([bar(5,.3)],[k.ext(k.shape([[2,.8],[3.6,0],[2,0]]),.08,INK,0)]),226,146.8,.12)}

 /* ---- panel with the display buttons ---- */
 {const o=[[-34.2,-33.4],[-34.2,26.4,3],[-26,30,5],[-6,33.4,6],[34,33.6,2],[34,-33.4]];cw(k.ext(k.shape(rc(o)),.5,GLOSS,.2),267,157.2,.1);
  const cap2=(r)=>G([k.ring(r+1,r,.8,BLK)],[k.cyl(r-.2,1.3,BTN,{top:r-.7})],[k.ring(r*.5,r*.36,.2,BLK),0,0,1.3]);cw(rb(13,7.6,.7,1.4,BLK,.2),247.4,178,.5);
  xy('hold',cap2(4.2),240.8,178,{d:.6});xy('reset',cap2(4.2),253.8,178,{d:.6});xy('dlight',cap2(4.2),289.7,178,{d:.6});xy('display',slideH(8.6,5,0),271.7,178,{d:.6});for(const i of [-1,0,1])cw(bar(.35,1.1),271.7+i*2.3,173.4,.75);
  for(const [s,x,y,h] of [['HOLD',240.6,170.4,1.9],['RESET',253.6,170.4,1.9],['CTL',266.4,170.4,1.9],['TC',271.3,170.4,1.9],['UB',276.2,170.4,1.9],['LIGHT',289.4,170.4,1.9],['DISPLAY',271.4,184.2,1.9]])cw(tx(s,h),x,y,.75);
  {const g=G([rb(63.4,38,.3,.8,DEEP,.05)]);add(g,k.screen(62,36.6,1200,WINDOW),0,0,.36);xy('window',g,265.9,147,{d:.6,zoom:5.4})}}
 /* ---- lamps and level dials ---- */
 cw(rb(26,54.6,.5,1,PLATE,.2),316.4,151.4,.1);
 {const L=(id,s,y)=>{xy(id,G([k.ring(2.3,1.9,.5,BLK)],[k.cyl(1.8,.7,'#6f767b',{top:1.2})]),306.8,y,{d:.7});cw(tx(s,1.9,{color:'#646c74'}),s=='USB'?314.6:319.6,y,.75)};L('warning','WARNING',190.2);L('usblamp','USB',181.8);
  cw(tx('AUDIO LEVEL',1.9),315.6,175.4,.75);cw(tx('CH 1/3',1.8),307.4,172,.75);cw(tx('CH 2/4',1.8),307.6,129.6,.75);cw(rb(7.4,2.9,.1,.3,WH,.02),307.4,151.4,.6);cw(tx('PUSH',1.8,{color:'#202225'}),307.4,151.4,.75);cw(tx('TURN',1.8),307.4,148.2,.75);
  for(const [id,y] of [['alev1',162.4],['alev2',139.4]]){const g=G([k.ring(8.4,7.9,.5,BLK)],[k.cyl(7.8,4,BLK,{top:7.4})]);for(let i=0;i<16;i++){const a=i/16*2*PI,b=rb(1,2,.3,.4,DEEP,.02);add(g,b,Math.cos(a)*5.4,Math.sin(a)*5.4,3.9);b.rotation.z=a+PI/2}add(g,plate([[-5.6,0],[4.2,3,.4],[4.2,-3,.4]],1,WH,.1),0,0,3.9);xy(id,g,317,y,{d:.6});for(let i=0;i<=10;i++){const a=(180-150+i*30)*PI/180;cw(i==5?rect(1.6,.8,.08,INK):k.cyl(.38,.08,INK),317+Math.cos(a)*9.8,y+Math.sin(a)*9.8,.65)}}}

 /* ================= compartments ================= */
 const IN=new T.Group;M.add(IN);
 const ins=(o,x,y,d=0)=>{const c=x>220?274.4:165.8,n=wn(c);return at(o,[x+n[0]*(d-8.9),y,W(c)-n[0]*(x-c)+d-8.9],n,Y,IN)},ip=(id,o,x,y,q={})=>part(id,ins(o,x,y,q.d??.1),{zoom:3.6,...q});
 /* --- rear panel with buttons --- */
 ins(rb(105,61.6,5,1.4,PLATE,.4),274.4,89.4,0);const PZ=5.1,pt=(s,x,y,h=1.75)=>ins(tx(s,h),x,y,PZ+.1),pp=(id,o,x,y,q)=>ip(id,o,x,y,{d:PZ,...q});
{const rd=()=>G([k.ring(4.2,3.7,.4,BLK)],[k.cyl(3.6,1.9,mt('#7c8287',{roughness:.5}),{top:3.3})]),tri=a=>{const p=[[-2,3.6,1],[2,3.6,1],[3.6,-3.4,1],[-3.6,-3.4,1]].map(([x,y,r])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),r]);return G([plate(p.map(([x,y,r])=>[x*1.12,y*1.12,r]),.4,BLK,.05)],[plate(p,1.7,mt('#7c8287',{roughness:.5}),.3)])},YL='#e8862c',yl=(s,x,y,h=1.75)=>ins(tx(s,h,{color:YL}),x,y,PZ+.1);
  const LT=mt('#7c8287',{roughness:.5}),xs=[235.6,248.2,260.9],ys=[94,80.6,68.4];pp('thumb',rd(),xs[0],ys[0]);pp('cup',tri(0),xs[1],ys[0]);pp('shift',G([k.ring(4.9,4.5,.15,mt(YL))],[rd()]),xs[2],ys[0]);pp('cleft',tri(PI/2),xs[0],ys[1]);pp('set',G([rb(8.6,8.6,.4,1.2,BLK,.05)],[rb(7.8,7.8,1.7,1,LT,.3)]),xs[1],ys[1]);pp('cright',tri(-PI/2),xs[2],ys[1]);pp('exit',rd(),xs[0],ys[2]);pp('cdown',tri(PI),xs[1],ys[2]);pp('menu2',rd(),xs[2],ys[2]);
  const bx=(s,x,y,w)=>{ins(rb(w,3,.08,.2,WH,.02),x,y,PZ+.05);ins(tx(s,1.8,{color:'#202225'}),x,y,PZ+.2)};bx('THUMBNAIL',235.8,100.8,15);bx('MENU',261,74.8,8.6);for(const [x,y,w,h] of [[254.4,100.8,21.6,.25],[267.6,87.8,.25,26],[266.6,74.8,2,.25]])ins(rect(w,h,.06,INK),x,y,PZ+.1);
  pt('SET',240,87.4);{const q=bar(.25,2.6);q.rotation.z=.8;ins(q,243,86.2,PZ+.1)}yl('TOP',248.2,87.4);yl('SHIFT',261,87.4);pt('EXIT',235.6,74.6);yl('MULTI SEL',248.2,74.6);yl('CANCEL',235.4,62);yl('BOTTOM',248.4,62);
  const bt=(id,s,x,ic,m=LT)=>{pp(id,G([rb(15.2,7.4,.4,1.2,BLK,.05)],[rb(14,6.2,1.6,1,m,.3)],[ic,0,0,1.75]),x,107.6);pt(s,x,113.6,1.8)},tr=(a,f=1)=>k.put(new T.Group,k.ext(k.shape([[-1.2*f,1.3],[1.2*f,0],[-1.2*f,-1.3]]),.06,INK,0),a);
  bt('rew','◀◀/REW',246.5,G([tr(-1.2,-1)],[tr(1.2,-1)]));bt('stop','STOP',263.2,rect(2.4,2.4,.06,INK),BLUE);bt('ff','FF/▶▶',280,G([tr(-1.2)],[tr(1.2)]));bt('play','PLAY/PAUSE',297,G([tr(-1.6)],[bar(.35,2.6),.4],[bar(.6,2.6),1.7],[bar(.6,2.6),2.9]));
  const sw=(id,x,y,p)=>pp(id,slide(5,9,p),x,y),SX=[278,291.4,305,319.6];sw('tcg',SX[0],92,-2);sw('ain1',SX[1],92,2.4);sw('ain2',SX[2],92,.2);sw('asel1',SX[3],92,-.6);sw('monchar',SX[0],71.6,1.6);sw('ain3',SX[1],71.6,2.4);sw('ain4',SX[2],71.6,-.4);sw('asel2',SX[3],71.6,1.6);
  pt('TCG',SX[0],99.4);pt('CH 1',291,99.4);pt('CH 2',304.8,99.4);pt('CH 1/3',SX[3],99.6);pt('MON OUT\nCHARACTER',277.4,80.4,1.65);pt('CH 3',291,79);pt('CH 4',304.8,79);pt('CH 2/4',SX[3],79);pt('AUDIO IN',298,102.4,1.7);pt('AUDIO\nSELECT',319.6,105,1.6);
  for(const y of [92,71.6]){['FRONT','W.L.','REAR'].forEach((s,i)=>pt(s,298,y+3.8-i*3.8,1.35));['AUTO','MAN'].forEach((s,i)=>pt(s,313.2,y+(i?-2.8:3),1.3))}['F-RUN','SET','R-RUN'].forEach((s,i)=>pt(s,283.4,95.6-i*3.7,1.3));['ON','OFF'].forEach((s,i)=>pt(s,283,74.4-i*5.2,1.5));
  const B=(x,y,w,h)=>ins(rect(w,h,.06,INK),x,y,PZ+.1);B(287.2,83.4,.25,38);B(308.7,83.4,.25,38);B(298,64.4,21.4,.25);B(289.6,102.4,4.8,.25);B(306.4,102.4,4.8,.25);}
 /* --- card compartment --- */
 const TRAY=mt('#565a5d',{roughness:.6});ins(rb(106,46.6,2,1,DARK,.2),165.8,81,0);ins(rb(94,41.6,.8,1.6,TRAY,.2),170,75.6,1.8);for(const [x,y] of [[126.6,99.6],[210.4,99.6]])ins(well(2.6,BLK),x,y,2);
 {const CZ=2.6,cp=(id,o,x,y,q)=>ip(id,o,x,y,{d:CZ,...q});
  const p2=()=>G([rb(58,7.4,.5,.8,DEEP,.05)],[plate([[-28,-2.8],[-28,2.2],[-25,2.8],[25,2.8],[28,2.2],[28,-2.8]],1.4,mt('#3a3d40',{roughness:.6}),.2)],[rb(49,3.4,.4,.4,DEEP,.03),0,0,1.5],[rb(3.4,5.8,2,.5,TRAY,.2),-27.4,0],[rb(3.4,5.8,2,.5,TRAY,.2),27.4,0]);cp('slot1',p2(),160.4,78.7,{zoom:4});cp('slot2',p2(),160.4,69.6,{zoom:4});
  for(const [i,y] of [[1,78.9],[2,69.8]])cp('eject'+i,G([rb(16.4,8,.5,.6,DEEP,.05)],[rb(15,6.8,1.8,.6,BTN,.3)]),197.6,y);
  cp('sd',G([plate([[-19,-6],[-16,5.4,1],[16,5.4,1],[19,-6]],.5,mt('#8d9295',{roughness:.6}),.1)],[rb(26,3.6,.6,.6,BLK,.1),0,-1.6,.5],[rb(24.6,2.2,.3,.4,DEEP,.02),0,-1.6,1.05]),160.4,92.4);ins(tx('SD',2.6,{color:'#202225'}),186,88.6,CZ+.1);ins(tx('▲',1.8,{color:'#202225'}),160.4,86.2,CZ+.1);
  cp('busy',G([k.ring(1.7,1.3,.3,BLK)],[k.cyl(1.25,.5,'#5b6166')]),139,91.4);
  const AM=mt('#e2a51f',{roughness:.3}),l=(i,x,y,m)=>cp('lamp'+i,G([k.frame(4,5.2,.5,.4,.3,BLK)],[rb(3.2,4.4,.6,.3,m,.1)],[tx(String(i),2.6,{color:'#1b1d12'}),0,0,.72]),x,y);l(1,127.6,78.7,AM);l(2,127.6,69.8,GREEN)}
 /* --- doors --- */
 {const OP=new T.Group,CL=new T.Group;M.add(OP,CL);
  /* hinges */
  for(const [x,w] of [[115.6,6],[215.4,6],[227,6],[269,4],[309.6,6]]){const c=k.cyl(2.2,w,BLK);at(c,[x-w/2,55.6,W(x)+.6],X)}cw(rb(98,6.6,1.2,2.4,PLATE,.3),165.8,55.4,-.4);cw(plate([[-50,3],[42,3],[50,0,2],[42,-3.4],[-46,-3.4],[-51,0,2]],1.2,PLATE,.3),272,55.4,-.4);
  /* closed */
  const cz=(o,x,y,d=0)=>cw(o,x,y,d,CL);cz(rb(106,46.6,2.4,2.4,PLATE,.8),165.8,81.2,-1);cz(k.frame(93,27,.8,1,3,BLK),167.6,74.6,1.2);const gl=k.mat('#59626a',{roughness:.12,transparent:true,opacity:.4,depthWrite:false});cz(rb(90.6,24.8,.2,2.2,DARK,.02),167.6,74.6,1.25);for(const [i,y,m] of [[1,78.7,mt('#e2a51f',{roughness:.3})],[2,69.8,GREEN]]){cz(rb(3.2,4.6,.2,.3,m,.02),127.6,y,1.45);cz(tx(String(i),2.6,{color:'#1b1d12'}),127.6,y,1.7);cz(rb(52,6.4,.15,.6,mt('#3a3d40',{roughness:.6}),.02),160.4,y,1.45)}cz(rb(90,24.4,.3,2,gl,.02),167.6,74.6,1.8);
  cz(rb(47.4,61.8,2.4,1.6,PLATE,.8),245.4,90.6,-1);cz(rb(57.6,61.8,2.4,1.6,PLATE,.8),298.8,90.6,-1);
  k.extra('shut',CL);k.extra('shut',OP,true);k.extra('shut',IN,true);
  /* open, hanging down */
  const oz=(o,x,y,d=0)=>at(o,[x,y,77.6+d],Z,Y,OP);
  oz(rb(106,46,3,2.4,PLATE,.8),165.8,29,0);oz(G([k.frame(94,25,1.4,1.2,1.2,BLK)],[rb(92,23,.3,.8,GLOSS,.02)]),167.6,30.6,2.9);oz(rb(5.4,8.4,1.4,.6,BLK,.3),115.8,29,2.6);oz(rb(5.4,8.4,1.4,.6,BLK,.3),215.6,29,2.6);
  for(const [x,y] of [[115.6,48],[215.8,48],[115.6,10],[215.8,10],[165.8,48],[168,11.6]])oz(well(1.8,BLK),x,y,3);
  oz(rb(46.4,53,3,2,PLATE,.7),246.6,25.6,0);oz(k.frame(44.4,50.6,1,.8,1.4,PLATE),246.6,25.8,2.8);oz(rb(35.6,2.4,.4,.4,DEEP,.05),250.4,3.6,2.9);
  oz(rb(58.4,53,3,2,PLATE,.7),300.2,25.6,0);oz(k.frame(56.6,50.6,1,.8,1.4,PLATE),300.2,25.8,2.8);oz(G([k.frame(47.6,38.6,1,.9,1.6,BLK)],[rb(46,37,.2,1,mt('#23262b',{roughness:.2}),.02)]),300.4,29,2.9);oz(rb(35.6,2.4,.4,.4,DEEP,.05),301.4,3.6,2.9);
  for(const x of [250,300.4]){oz(rb(20,2.2,4,.8,BLK,.3),x,54.2,-4);}
  for(const x of [115.6,215.4,228,268,312]){const a=k.cyl(1.7,5,BLK);at(a,[x-2.5,54.4,75.6],X,Y,OP);at(rb(5,2,14,.6,PLATE,.3),[x,54.8,63],Z,Y,OP)}}

 /* ================= front ================= */
 const FX=y=>FRONT(y),fr=(o,z,y,d=0,home=M)=>at(o,[FX(y)-d,y,z],FW,Y,home),fp=(id,o,z,y,d=.1,q={})=>part(id,fr(o,z,y,d),{zoom:4.6,...q});
 /* flat front plate, lower control plate, connector block. In these groups x = z of the camera, because we look at the front */
 for(const [z,y] of [[-30,173],[30,173]])at(well(3.6),[22.8,y,z],FW);
 {const fr=(o,z,y,d=0)=>at(o,[22.8-d,y,z],FW),fp=(id,o,z,y,d,q)=>part(id,fr(o,z,y,d),{zoom:4.6,...q});fr(k.ext(k.shape(rc([[-31,-.5,4],[-15.4,-9,3],[-11,-13.4,3],[11,-13.4,3],[15.4,-9,3],[31,-.5,4],[31,5,3],[18,9,5],[11,14,6],[-11,14,6],[-18,9,5],[-31,5,3]])),1.6,PLATE,.5),0,181,-1);
 fp('vfconn',G([k.ring(11.4,9.6,3.6,BLK)],[k.cyl(9.6,.3,DEEP)],[k.ring(8.8,8,2.6,SIL)],[k.cyl(7.6,1,BLK)],...Array.from({length:20},(_,i)=>{const o=i<12,a=(o?i/12:(i-12)/8)*2*PI,r=o?6:3.3;return [k.cyl(.45,.5,GOLD),Math.cos(a)*r,Math.sin(a)*r,1]})),0,181,1,{n:[-1,.1,0]});}fr(tx('VF',3),0,161.4,.15);
 /* filter dials */
 {const h=(o,d)=>fr(o,32,152,d);h(G([lz([[16.4,-.6],[16,.8],[12,1.2],[11.6,-1]],PLATE)]),0);const big=(r,h0,n,m)=>{const g=G([k.cyl(r-.6,h0,m)]);for(let i=0;i<n;i++){const a=i/n*2*PI,b=k.box(r*2*PI/n*.55,1.2,h0-.4,'#17191b');add(g,b,Math.cos(a)*(r-.5),Math.sin(a)*(r-.5),h0/2);b.rotation.z=a+PI/2}return g};
  const a=big(10.6,7.4,40,BLK);['A','B','C','D'].forEach((s,i)=>{const p=i*PI/2,q=k.text(s,{h:3.4,color:'#e8772c'});at(q,[Math.sin(p)*10.75,Math.cos(p)*10.75,4],[Math.sin(p),Math.cos(p),0],[0,0,1],a)});part('filter1',h(a,-.4),{n:[-1,.2,.5],zoom:4.6});
  const b=G([k.cyl(5.2,4,BLK),0,0,-4],[big(7.6,3.6,30,BLK)],[k.cyl(6.4,.3,PLATE),0,0,3.5],[k.cyl(.5,.1,INK),0,0,3.8]);['1','2','3','4'].forEach((s,i)=>{const p=i*PI/2,q=k.text(s,{h:2.6,color:INK});at(q,[Math.sin(p)*7.7,Math.cos(p)*7.7,1.8],[Math.sin(p),Math.cos(p),0],[0,0,1],b)});part('filter2',h(b,11.4),{n:[-1,.2,.5],zoom:4.6})}
 /* cable holders */
 const hold=()=>G([rb(13,13.4,2,1,BLK,.4)],[rb(3,13.4,8,.8,BLK,.4),-5],[rb(3,13.4,6,.8,BLK,.4),5],[rb(5,13.4,2,.8,BLK,.4),3.6,0,6],[screw(2.2,SIL,1),0,0,2]);
 fp('holder1',hold(),-41,147);{const g=new T.Group,h=hold();h.rotation.z=.25;g.add(h);fp('holder2',g,-39.4,75)}
 /* lens mount: gasket plate, ring with lever, opening, sensor filter */
 {const g=new T.Group,o=[];for(let i=0;i<96;i++){const a=i/96*2*PI,q=Math.abs(((a+PI/4)%(PI/2))-PI/4),b=Math.abs(((a)%(PI/2))-PI/4),r=39+(b<.24?7.4*Math.cos(b/.24*PI/2)**.6:0);o.push(new T.Vector2(Math.cos(a)*r,Math.sin(a)*r))}const s=new T.Shape(o);s.holes.push(new T.Path(Array.from({length:64},(_,i)=>new T.Vector2(Math.cos(-i/64*2*PI)*28,Math.sin(-i/64*2*PI)*28))));add(g,k.mesh(new T.ExtrudeGeometry(s,{depth:2,bevelEnabled:false}),BLK));
  for(const a of [1,-1])for(const b of [1,-1])add(g,G([k.ring(4,3.2,.6,PLATE)],[k.cyl(3,1.2,SIL)],[k.cyl(1.5,.1,DEEP,{seg:6}),0,0,1.2]),a*27,b*27,2);
  add(g,lz([[36,2],[36,4],[33,4.6],[33,2]],PLATE));
  add(g,lz([[28.4,-4],[28.4,13.4],[27.6,13.8],[25,13.8],[25,10],[24,8],[24,-4]],SIL));for(const a of [.5,2.6,4.7]){const q=k.mesh(new T.RingGeometry(25,28.2,24,1,a,.8),BLK);q.position.z=13.86;g.add(q)}
  add(g,k.cyl(23.6,.4,DEEP),0,0,-3.6);add(g,rb(28,18,.5,1,mt('#1b2430',{roughness:.05,metalness:.4}),.05),0,0,-3);add(g,rb(3.6,3,1.4,.4,DEEP,.1),0,27.4,12.8);
  part('mount',fr(g,0,102,0),{zoom:7});
  const L=new T.Group;add(L,lz([[32.6,4.8],[33,5.6],[33,12],[32,13],[29,13],[28.6,12],[28.6,4.8]],BLK));for(let i=0;i<72;i++){const a=i/72*2*PI,b=k.box(1.2,.7,6,'#1c1e20');add(L,b,Math.cos(a)*33,Math.sin(a)*33,8.8);b.rotation.z=a+PI/2}add(L,plate([[29,-8,2],[36,-15],[44.6,-21,4],[42,-28.4,3],[34,-25,4],[22,-24]],6.6,BLK,.8),0,0,5.4);part('lever',fr(L,0,102,0),{zoom:7});
  const C=new T.Group;add(C,lz([[0,14.2],[6,14.2],[6.2,13.8],[6.2,16.6],[5.6,17.2],[0,17.2]],BLK));add(C,k.cyl(24.4,1,BLK),0,0,13.9);add(C,k.ring(19.6,18.8,1.2,PLATE),0,0,14.6);for(let i=0;i<3;i++){const h=new T.Group;add(h,rb(1.8,15,1.6,.4,PLATE,.3),0,12.4,14.6);h.rotation.z=i*2*PI/3;C.add(h)}for(let i=0;i<3;i++){const h=new T.Group;add(h,rb(20,3.4,1.2,1,BLK,.2),0,26,13.9);h.rotation.z=i*2*PI/3+PI/3;C.add(h)}
  const c=fr(C,0,102,0);k.extra('nocap',c,true);part('cap',c,{zoom:7})}
 /* lower controls */
 {const fr=(o,z,y,d=0,home=M)=>at(o,[14.2-d,y,z],FW,Y,home),w=(id,o,z,y,d=.2,q={})=>part(id,fr(o,z,y,d),{zoom:4.6,...q}),l=(s,z,y,h=2.2)=>fr(tx(s,h),z,y,.75);
  fr(rb(72,52,1.6,3,PLATE,.4),6,39.4,-1);
  fr(k.ext(k.shape(rc([[-7.4,15],[7.8,15],[9.4,-7,2],[4,-13,3],[-5,-13,3],[-8,-9,2]])),3.4,BODY,.5),1,49,0);
  w('shutter',G([k.frame(13,24,1,1,1.6,BLK)],[rb(11,22,.3,1,DEEP,.05)],[rb(9.4,6,3,.8,STEEL,.4),0,6.4,.1]),1.2,51.4,3.6);l('SHUTTER',-15.6,51.8);l('OFF •',-12.6,48.2);l('ON',-13,44.7);l('SEL',-13,41.2);fr(bar(.35,4),-9.4,43,.75);
  w('awb',G([k.ring(9.4,7.2,1.6,BLK)],[k.cyl(7.2,.3,DEEP)],[rb(4.4,9.4,1.2,2,BLK,.3)],[k.cyl(1.4,5,SIL,{top:1.7}),0,0,1]),31,51.5,.6);l('AUTO W/B BAL',28.4,63.8);l('AWB',15.4,54.8);l('ABB',16,47.8);
  w('menu',G([lz([[7.8,0],[7.4,1.4],[4.6,.2]],BLK)],[k.cyl(3.7,2.2,BTN,{top:3.4})],[k.cyl(.5,.1,INK),0,0,2.2]),32,33,.6);l('MENU',15.6,42.2);
  {const g=G([lz([[9,0],[8.6,1],[7.6,1]],BLK)],[k.cyl(6.4,6,BLK)],[k.cyl(4.6,.3,PLATE),0,0,6]);for(let i=0;i<30;i++){const a=i/30*2*PI,b=k.box(.8,1.6,5.4,'#26292c');add(g,b,Math.cos(a)*6.5,Math.sin(a)*6.5,3);b.rotation.z=a+PI/2}w('jog',g,15.6,29,.6)}l('SELECT',16.2,16.8);
  w('rec',G([lz([[8.4,0],[8,1.6],[7,1.6],[6.4,.4]],BLK)],[k.cyl(6,2,BTN,{top:5.6})],[k.ring(3,2.4,.2,BLK),0,0,2]),-14,25.6,.6);l('REC',-24,36.2);for(const z of [-23,33])fr(well(2.8),z,15.6,.7)}
 {const h=new T.Group;h.rotation.y=PI;h.position.set(0,0,-60.6);h.add(plate([[-67.1,66,2],[-119,66,2],[-111,51],[-104,46.4],[-92,35.4],[-84,24.6],[-77.4,15.6],[-72.6,6],[-67.1,6]].reverse(),4.9,BODY,.7));M.add(h);
  for(const [q,x,y,w] of [['MIC IN',75.4,49.6,2.7],['LENS',73.6,26,2.7]])at(tx(q,w,{color:'#59616a'}),[x,y,-65.62],NZ)}
 /* microphone and lens connector block */
 {const fr=(o,z,y,d=0,home=M)=>at(o,[67-d,y,z],FW,Y,home),fp=(id,o,z,y,d=.1)=>part(id,fr(o,z,y,d),{zoom:4.6,az:-.35});const o=[[-19,-28,6],[-19,21],[-14,28,3],[-3,24],[17,24,5],[17,-24,4],[10,-29,4],[-10,-29,6]];fr(k.ext(k.shape(rc(o)),2.4,PLATE,.6),-46,45.4,-1);
  const m=G([k.ring(11,9,2.4,BLK)],[k.cyl(9,.3,DEEP)],[k.cyl(7.8,2,BLK)],[rb(5,9.6,2.6,1.4,BLK,.4),-13]);for(let i=0;i<5;i++){const a=(-90-150+i*60+30)*PI/180;add(m,k.ring(1.3,.9,.2,GOLD),Math.cos(a)*4.8,Math.sin(a)*4.8,2);add(m,dot(.9,.12),Math.cos(a)*4.8,Math.sin(a)*4.8,2)}fp('micin',m,-47,50,1.6);
  const c=G([k.ring(7.6,5.8,3,SIL)],[k.cyl(5.8,.4,DEEP)],[k.cyl(5,1.2,BLK)]);for(let i=0;i<12;i++){const q=i<9,a=(q?i/9:(i-9)/3)*2*PI,r=q?3.7:1.5;add(c,k.cyl(.42,.4,GOLD),Math.cos(a)*r,Math.sin(a)*r,1.2)}fp('lens',c,-45.6,28,1.6);for(const [z,y,r] of [[-37,59.8,2.6],[-57,40,2.6],[-54.2,33.2,2],[-37,23,2]])fr(screw(r,SIL,.7),z,y,1.7)}

 /* ================= handle, viewfinder mount ================= */
 const waves=[];for(let i=0;i<=52;i++){const x=205-i*2.54,p=(x-73)/22;waves.push([x,241.4+(x-73)*.036-2.1*Math.abs(Math.cos(p*PI))**.8+(i<3||i>49?0:0)])}
 {const O=[[42,186],[38,206,3],[36,222],[36.4,232,3],[37,244,4],[42.6,257,5],[49,260.4,3],[73.6,260.8],[74,263.2],[96,264.6],[103,266.8,2],[165,269],[215,270,5],[229,266.4,6],[238,257,4],[262,230,3],[271,217,4],[275.6,206]],I=[[226,198],[234.6,207,4],[236,217,5],[228,229,8],[214,241.4,5],...waves.map(p=>[...p]),[64,239,6],[56.4,231,6],[58,221,5],[62,205,5],[72,193,4],[82,186]];
  const g=plate([...O,...I],27,BODY,2.2);add(M,g,0,0,-13.5);
  /* rubber-like grip half and top line */
  for(const s of [1,-1]){const a=[[74,256.6],[206,261.4],[206,244.6],...waves.slice(1,-1),[74,238.6]];const q=add(M,plate(a,1.4,PAD,.5),0,0,s>0?14.6:-16)}
  /* flared feet */
  const foot=(y,x0,x1,z,r=6)=>rc([[x0,-z,r],[x1,-z,r],[x1,z,r],[x0,z,r]],5).map(([x,z])=>[x,y+(x-(x0+x1)/2)*(y<215?.14:0),z]);
  M.add(skin([foot(232,237,256,14.4,3),foot(222,236,264,18.6),foot(213,230,272,27),foot(207.4,222,278,33),foot(203.6,221,279,34)],BODY,{ring:true,lim:.7}));
  M.add(skin([foot(206,36,58,14.6,3),foot(198,36,66,20),foot(190,34,80,30),foot(185,33,82,31)],BODY,{ring:true,lim:.7}));for(const [x,z] of [[252.6,29],[252.6,-29]])at(screw(4,BLK,1.4),[x,208.4,z],[-.1,1,0],X);
  at(well(3.4),[51,253.6,14.9],Z)}
 {const shoe=G([rb(24,25,3,1.4,PLATE,.4)],[k.ring(3.9,3.2,.4,SIL),0,0,3],[dot(3.2,.2),0,0,3]);for(const [x,z] of [[-8,8],[8,8],[-8,-8],[8,-8]])add(shoe,screw(1.7,SIL,.5),x,z,3);part('shoe',at(shoe,[61.6,260.4,0],Y,NZ),{zoom:5});
  const hole=(r)=>G([k.ring(r+1.2,r,.5,SIL)],[dot(r,.15)]);const a=G([rb(40,15,1.2,5,PLATE,.3)],[hole(3.2),-9,0,1.2],[hole(4.75),8,0,1.2]);part('acc',at(a,[182.6,269.2,0],[-.02,1,0],NZ),{zoom:6});for(const [x,y] of [[134,268.2],[212,270.2]])at(screw(1.8,BLK,.4),[x,y,0],Y,X);
  part('rec2',at(G([lz([[8.6,0],[8.2,1.4],[7,1.4],[6.4,.2]],BLK)],[k.cyl(6,1.6,BTN,{top:5.6})],[k.ring(3,2.4,.2,BLK),0,0,1.6]),[87,264,0],[-.05,1,0],NZ),{zoom:4.6});part('recp',at(G([k.frame(15,8,1,1,1.2,PLATE)],[rb(13.4,6.6,.3,.8,DEEP,.05)],[rb(5.4,4.6,2.2,.8,BTN,.4),2.6,0,.2]),[88,255,-15.8],NZ),{zoom:4.4})}
 /* strap pins */
 {const pin=()=>G([k.cyl(8.4,3.4,BLK)],[k.cyl(6.6,1.6,SIL),0,0,3.2],[k.cyl(3.2,5,SIL),0,0,4.6],[k.cyl(4.8,2.2,SIL),0,0,9],[k.cyl(2.2,.2,STEEL),0,0,11.2]);part('strap2',at(pin(),[229,250,14],Z),{zoom:5});const p=pin();p.scale.setScalar(.92);part('strap1',at(G([p]),[51,253,-14.6],NZ),{zoom:5})}
 /* tally lamps on the slope */
 {const n=[.752,.66,0],u=[-.66,.752,0],p=s=>[236.6+s*26,259.8-s*29.6,0],o=(q,s,d=0)=>{const a=p(s);return at(q,[a[0]+n[0]*d,a[1]+n[1]*d,0],n,u)};o(rb(17,34,1.4,2,PLATE,.4),.5,-.4);
  part('btally',o(G([k.ring(5.4,4.6,1,BLK)],[k.cyl(4.6,3,LAMP,{top:3.8})]),.23,.8),{zoom:4});part('tallysw',o(G([rb(14,8.4,.6,1,BLK,.1)],[k.ring(3,2.4,.5,PLATE),0,0,.6],[k.cyl(2.3,1.2,BLK),0,0,.6],[rb(.8,3.6,.4,.2,SIL,.05),0,0,1.8]),.52,.8),{zoom:4})}
 /* viewfinder mount */
 {const rods=new T.Group;for(const s of [1,-1]){at(G([k.cyl(5.1,56,PLATE)],[k.cyl(5.7,2.6,PLATE),0,0,54.6],[k.cyl(3.6,.2,DEEP),0,0,57.2]),[22,207,s*23],X,Y)}
  /* clamp block, seen from the front: two lobes joined */
  const sh=rc([[-33,-9.6,9],[33,-9.6,9],[33,9.6,9],[16,12,4],[-16,12,4],[-33,9.6,9]],8);at(k.ext(k.shape(sh),28,BODY,.8),[51,208.6,0],FW);
  for(const s of [1,-1]){const g=G([k.cyl(8.6,5.6,PLATE)],[k.cyl(6.6,4.4,BLK),0,0,5.4],[plate([[0,6.4],[-13,4.6,3],[-20,2.6,2],[-20,-1.6,2],[-13,-2,3],[0,-6.4]].map(([x,y,r])=>[x*s,y,r]),3.4,BLK,.5),0,0,5.6]);for(let i=0;i<4;i++)add(g,rb(.8,3.6,.6,.3,PLATE,.1),-s*(12+i*2),1,9.2);part(s>0?'vflever1':'vflever2',at(g,[42.6,208,s*33],[0,0,s]),{zoom:5})}
  const r=G([k.cyl(15.4,27,BODY),0,0,-10],[k.cyl(16.6,14.6,BLK),0,0,2.6],[k.cyl(17.2,1.6,BLK),0,0,17]);for(let i=0;i<30;i++){const a=i/30*2*PI,b=rb(2.4,13.4,1.2,.6,PLATE,.4);const h=at(b,[Math.cos(a)*16.6,Math.sin(a)*16.6,9.6],[Math.cos(a),Math.sin(a),0],Z,r)}part('vfring',at(r,[20.6,210.6,0],FW),{n:[-1,.2,.35],zoom:6});
  const h=(r)=>G([k.ring(r+.6,r,.3,SIL)],[dot(r,.12)]);at(G([rb(30.6,28,2.6,1.4,SIL,.4)],[rb(30.6,3,4,.8,SIL,.4),0,12.8,1.4],[rb(30.6,3,4,.8,SIL,.4),0,-12.8,1.4],[h(3.8),0,5,2.6],[h(3.8),0,-5,2.6],...[-9,9].map(x=>[G([k.cyl(2.2,1,STEEL)],[k.cyl(1.2,.1,DEEP,{seg:6}),0,0,1]),x,-2,2.6])),[1.4,210.6,0],FW)}
 part('gps',at(G([lz([[8.4,0],[8,1.6],[6.6,1.8],[6.2,.4]],PLATE)],[k.ring(5.8,4.8,2.4,SIL)],[k.cyl(4.8,.4,DEEP)],[k.cyl(4,1.2,BLK)],...Array.from({length:6},(_,i)=>{const a=i<5?i/5*2*PI:0,q=i<5?2.6:0;return [k.cyl(.42,.4,GOLD),Math.cos(a)*q,Math.sin(a)*q,1.2]})),[70,197.4,-27],[.1,.15,-1]),{zoom:4.6});
 /* foot plate, LIGHT switch and LIGHT connector */
 for(const s of [1,-1]){at(rb(62,14,3,1.6,PLATE,.5),[57,184.8,s*35],Y,s>0?NZ:Z);const h=[[-10,0],[-10,8,3],[-7,13.4,4],[7,13.4,4],[10,8,3],[10,0]];const b=plate(h,12,BODY,1);at(b,[57,184.6,s*28],[0,0,s]);
  if(s>0)part('lightsw',at(G([k.frame(15.4,8.8,1,1,1.6,PLATE)],[rb(13.4,6.8,.3,1,DEEP,.05)],[rb(4.6,3.4,2.4,1,SIL,.5),-1.6,0,.2]),[57,190.6,41],Z),{zoom:4.6});else part('light',at(G([k.frame(15.4,8.8,1,1,1.6,PLATE)],[rb(13.4,6.8,.3,1,DEEP,.05)]),[57,190.6,-41],NZ),{zoom:4.6})}
 at(tx('LIGHT',1.8),[22.6,184.6,36],FW);
 /* microphone holder screws and other top screws */
 for(const [x,z,q] of [[94,-39,1],[122,-41,1],[94,39],[122,39],[171.6,39],[171.6,-41]]){const s=screw(4,BLK,1.8);const a=at(G([k.cyl(4.6,.6,PLATE)],[s,0,0,.4]),[x,yt(x)-.2,z],Y,X);if(q)k.part('micmount',a,{n:[0,1,-.4],zoom:6})}
 part('cable2',at(G([rb(11,9,1.4,1,BLK,.3)],[rb(11,1.8,7,.8,BLK,.4),0,3.6],[rb(11,5,1.6,.7,BLK,.3),0,1.6,5.8]),[272,211,-26],[.1,1,-.35],[0,0,-1]),{n:[.3,.8,-.6],zoom:5});
 /* wireless slot cover */
 {const g=G([rb(34,86,7,2.4,PLATE,.8)],[rb(30,79,.4,2,BODY,.1),0,0,7]);for(const [x,z] of [[-12,36],[12,36],[-12,-36],[12,-36]])add(g,G([rb(5.4,9,.3,1.8,DEEP,.02)],[screw(1.9,SIL,.6)]),x,z,7.3);part('wireless',at(g,[308,208.6,0],Y,NZ),{zoom:8});for(const z of [-37,37])at(screw(2.6,BLK,1.2),[331,209.2,z],Y,X)}

 /* ================= rear ================= */
 const re=(o,z,y,d=0,home=M)=>at(o,[BACK(y)+d,y,z],X,Y,home),rp=(id,o,z,y,d=.1,q={})=>part(id,re(o,z,y,d),{zoom:4.6,...q});
 {/* battery holder: a tilted plate; local x = -z */
  const n=[1,.085,0],P=at(new T.Group,[347.2,140,-13.6],n),b=(o,z,y,d=0)=>at(o,[-(z+13.6),y-140,d],Z,Y,P);
  add(P,plate([[-42,-68,3],[-42,69,4],[41,69,4],[41,-68,3]],8,PLATE,1),0,0,0);add(P,rb(63,126,3.4,1.4,BLK,.5),2.6,-1,7.6);for(let i=0;i<26;i++){const y=-60+i*4.7;if(Math.abs(y-2)<3)continue;add(P,rb(61,2.2,.7,.4,RIB,.2),2.6,y,10.8)}
  b(G([k.ring(9.4,7,1.6,BLK)],[k.cyl(7,.3,DEEP)],[rb(7,12,.4,3,DEEP,.05),5,-4,1]),-17.4,137.6,11.7);for(const [z,y] of [[-37,197.7],[-22,82.8],[7.6,191],[22,168],[34,105]])b(screw(2.6,SIL,.8),z,y,z>10?8:11);
  const c=b(G([rb(9,46,4,1,BLK,.4)]),23,147,8);for(const y of [15,-15])add(c.children[0],rb(2,9,5,.5,GOLD,.3),0,y,3);k.part('batt',P,{n:[1,.05,0],zoom:9});
  const r=new T.Group;add(r,plate([[-6,-13,2],[-6,10,3],[5,14,2],[5,-13,2]],6.4,BLK,.6));for(let i=0;i<8;i++)add(r,rb(10,.9,1,.3,RIB,.2),-.6,-9+i*2.6,6.4);part('battrel',at(r,[345.6,186,30],[.35,0,1]),{n:[.7,.1,.8],zoom:5})}
 /* air vents under the battery */
 re(rb(72,15.6,.5,1,DARK,.1),7,57,.1);for(let i=0;i<=8;i++)re(rb(1.8,15,2.4,.4,PLATE,.3),-28+i*8.75,57,.2);re(rb(72,1.6,2.4,.4,PLATE,.3),7,60,.2);
 const xf=()=>{const g=G([k.ring(9.6,8,1.8,STEEL)],[k.cyl(8,1.2,BLK)],[rb(7.6,6.4,2.6,1,STEEL,.4),0,10.6],[rb(5,3,.4,.6,DEEP,.05),0,11,2.6]);for(const a of [30,150,270])add(g,G([k.ring(1.5,1.1,.2,GOLD)],[dot(1.1,.1)]),Math.cos(a*PI/180)*4.4,Math.sin(a*PI/180)*4.4,1.2);return g};
 const xm=(w,h,n)=>{const g=G([rb(w,h,1.8,1,SIL,.3)],[k.ring(9.4,8.2,3,SIL),0,0,1],[k.cyl(8.2,.3,BLK),0,0,1.7]);for(const s of [1,-1])add(g,screw(1.7,STEEL,.6),s*(w/2-3),s*(h/2-3.2),1.9);for(let i=0;i<n;i++){const a=n==4?(45+i*90)*PI/180:(-60+i*75)*PI/180;add(g,k.cyl(.95,4,GOLD,{top:.7}),Math.cos(a)*4.6,Math.sin(a)*4.6,2)}add(g,rb(2.4,1.4,2,.3,BLK,.1),0,-7.2,1.8);return g};
 rp('dcin',xm(20,21.4,4),47.4,17,.1,{zoom:5});rp('dcout',G([k.ring(5.6,4.4,2.6,BLK)],[k.cyl(4.4,.3,DEEP)],[k.cyl(3.7,1.4,BLK)],...[45,135,225,315].map(a=>[k.ring(.8,.5,.2,GOLD),Math.cos(a*PI/180)*2,Math.sin(a*PI/180)*2,1.4])),30,33);
 rp('phones2',G([lz([[5,0],[4.6,1.6],[3,1.8]],BLK)],[k.ring(3,1.75,2,SIL)],[dot(1.75,.2)]),49.2,40.5);
 rp('rtally',G([k.frame(3.4,11.8,.8,.6,1.4,BLK)],[rb(2.2,10.6,1,1,mt('#5d6178',{roughness:.3}),.3)]),32.4,9);
 [['1',12.7,41.6,15.7,4.7,38],['2',-8.7,42.4,-6.4,-17.2,38]].forEach(([i,z,y,zs,zp,yp])=>{rp('lm'+i,slideH(6.6,3.4,-1.6),zs,38.8);rp('pw'+i,G([k.frame(4.6,6,.6,.6,.6,BLK)],[rb(3.4,4.8,.2,.4,DEEP,.02)],[rb(2.8,2,1.3,.4,BLK,.15),0,1]),zp,yp);rp('xlr'+i,xf(),z,i=='1'?17.4:17.4,.1,{zoom:5});
  re(tx('LINE',1.5),zs+3.6,42.8,.15);re(tx('MIC',1.5),zs-3.4,42.8,.15);re(tx('+48V',1.5),zp,42.8,.15);re(tx('OFF',1.5),zp,33.2,.15)});
 rp('aout',xm(22.2,26.4,5),-30.7,20.6,.1,{zoom:5});
 re(tx('DC IN',1.7),47.4,4,.15);re(tx('DC OUT\n12V 1.5A',1.5),30.6,43,.15);re(tx('CH 1/3-AUDIO IN-CH 2/4',1.7),1.8,4.2,.15);re(tx('AUDIO OUT',1.7),-31.4,4.2,.15);re(tx('SDI OUT',1.7),-56.6,46.4,.15);re(tx('REMOTE',1.7),-56.6,4,.15);
 for(const y of [35.6,14.4])re(G([k.ring(7.8,7,.8,BLK)],[dot(7,.15)]),-56.6,y,.1);rp('sdiout',bx(12),-56.6,35.6,-6.6);
 {const g=G([k.ring(6.2,4.9,3,SIL)],[k.cyl(4.9,.4,DEEP)],[k.cyl(4.3,1.4,BLK)]);for(let i=0;i<10;i++){const q=i<7,a=(q?i/7:(i-7)/3)*2*PI,d=q?3.1:1.2;add(g,k.cyl(.4,.4,GOLD),Math.cos(a)*d,Math.sin(a)*d,1.4)}rp('remote',g,-56.6,14.4)}
 for(const [z,y,q] of [[27.6,49.6,3],[-20.4,49.6,3],[20,27,1.5],[5.8,7.6,1.5],[-1,27,1.5],[-15.4,7.6,1.5]])re(q>2?well(q,BLK):screw(q,BLK,.5),z,y,.1);

 /* ================= grip side ================= */
 {const g=(o,x,y,z,nn=[0,0,-1])=>at(o,[x,y,z],nn),q=(id,o,x,y,z,nn)=>part(id,g(o,x,y,z,nn),{zoom:4.6});
  /* rear panel of the side: a raised plate with a cut-off lower corner */
  const zg=(x,y)=>{const T_=yt(x),w=gw(x),sl=glo(x);return lerp(y,[[sl,w+3],[Math.max(sl+12,92),w+.8],[118,w],[T_-44,w+1],[T_-26,w+5.6]])};
  const L=(p,w=.4)=>M.add(t.tube(p.map(([x,y])=>[x,y,zg(x,y)-.05]),w,DEEP,.02,160));const RP=rc([[338,184],[276,176,10],[262,170,8],[268,112,8],[262,96,6],[262,92]],8);
  L([...RP,[262,90]]);L([[262,90],[300,72],[330,68]]);
  M.add(t.tube(Array.from({length:30},(_,i)=>{const x=60+i*9.4;return [x,lerp(x,[[60,82],[100,98],[160,104],[220,100],[262,90],[340,76]]),zg(x,lerp(x,[[60,82],[100,98],[160,104],[220,100],[262,90],[340,76]]))-.05]}),.3,DEEP,.02,120));
  /* USB: text and slits above, flap folded away as on page 24 */
  for(let i=0;i<3;i++)g(rb(34,1.6,.4,.6,DEEP,.05),290,118-i*3.4,zg(290,115)-.05);g(tx('USB 2.0',2.8,{color:'#646c74'}),290,106.4,zg(290,106)-.12);
  {const z=zg(290,92)-.1;g(k.ext(k.shape(rc([[-27,-11,2],[-27,10,2],[27,10,3],[27,-1,5],[14,-11,5]])),.5,BLK,.05),291,91,z);g(k.ext(k.shape(rc([[-25.6,-9.6,2],[-25.6,8.6,2],[25.6,8.6,3],[25.6,-1,5],[13,-9.6,5]])),.15,DEEP,.02),291,91,z-.6);
   q('usbhost',G([k.frame(17,8.4,1,.8,.8,PLATE)],[k.frame(14.4,7,1.5,.5,.4,SIL)],[rb(13.4,5.8,.2,.2,DEEP,.02)],[rb(11.6,2,1.5,.2,BLK,.05),0,1],...[-4.5,-1.5,1.5,4.5].map(x=>[rect(1,.2,1.4,GOLD),x,-.1,.3])),297,92.4,z-.8);
   q('usbdev',G([k.ext(k.shape(rc([[-4.6,-4.4,.6],[4.6,-4.4,.6],[4.6,2.6,.4],[2.6,4.6,.4],[-2.6,4.6,.4],[-4.6,2.6,.4]])),1,SIL,.2)],[k.ext(k.shape(rc([[-3.8,-3.6],[3.8,-3.6],[3.8,2.3],[2.3,3.8],[-2.3,3.8],[-3.8,2.3]])),.12,DEEP,0),0,0,1.2],[rb(5,2.6,.7,.3,BLK,.05),0,.4,1.2]),278,92.6,z-.8);
   const F=new T.Group;add(F,plate([[-26,-10,2],[-26,9,2],[0,9,2],[0,-10,2]],2,mt('#4a5055',{roughness:.6}),.4));for(let i=0;i<3;i++)add(F,rb(20,1,1,.3,PLATE,.1),-13,-6+i*6,2);F.rotation.y=.95;at(F,[318,91,z-1.2],NZ,Y)}
  /* five BNC connectors on the slope of the base */
  const zc=x=>-lerp(x,[[218,66],[262,72],[300,77],[346,77.6]]);for(const [id,s_,x,y,up,dx] of [['sdiin','SDI IN',309,40,1,0],['genlock','GENLOCK IN',292,48,1,1.6],['monout','MON OUT',292,30,0,0],['tcin','TC IN',275,55,1,-1],['tcout','TC OUT',275,37,0,.4]]){const n=[-(zc(x-6)-zc(x+6))/-12,0,-1];g(G([k.ring(7.7,7,.6,BLK)],[dot(7,.12)]),x,y,zc(x)-.1,n);part(id,g(bx(11),x,y,zc(x)+3.6,n),{zoom:4.6});g(tx(s_,1.7),x+dx,y+(up?9.4:-9.6),zc(x)-1.1,n)}
  g(well(2.9,BLK),262,45,zc(262)-.05);g(well(3.4),318,66,zg(318,68)-.4);for(const [x,y] of [[322,186],[186,160],[52,164]])g(well(3.4),x,y,zg(x,y)-.3);g(well(3),58,30,-65.9)}

 /* ================= shoulder pad and underside ================= */
 {const p=[[76.6,3,2],[84,2,4],[92,8],[104,22,8],[186,22,10],[212,12,10],[226,3.4,3],[250.6,3.4],[251,11.4],[240,29],[227,43,8],[214,50.8,8],[116,50.8,10],[103,44.4,8],[92,34],[84,23],[77,15]];const s=add(M,plate(p,78,PAD,3),0,0,-38);M.add(s)}
 {const f=add(M,plate([[25.6,11.6],[27,2,3],[31,0,2],[69,0,3],[74.6,5,2],[74.6,11.6]],84,BLK,1),0,0,-38);/* the manual does not show this side: plain, with a text that says so */const g=G([rb(40,30,1,1.4,BLK,.2)],[k.text('Not confirmed: the manual\ndoes not show this side',{h:2.5,color:'#e9eceb'}),0,0,1.15]);part('tripod',at(g,[50,.6,4],[0,-1,0],Z),{n:[0,-1,.2],zoom:8})}
 return M};
