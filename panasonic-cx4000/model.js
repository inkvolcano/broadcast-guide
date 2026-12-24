/* Panasonic AJ-CX4000, 3D model.
   Built in millimetres inside one group that is scaled by 1/30. Control side and front are measured on the dimension drawing in the
   operating instructions (page 235), the compartments behind the doors on the catalogue photograph, the rear, top and grip side on the
   perspective figures (pages 20 to 31):
   x = distance from the front of the lens mount towards the rear, y up from the underside, z from the lens axis: + is the control side, - the grip side. */
window.CX4_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-178/30,-134/30,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#2b2e32',{roughness:.55}),RIB=mt('#17191b',{roughness:.7}),PAD=rough('#141517','pad',{roughness:.95,metalness:0}),RED=mt('#d2502e',{roughness:.45}),LAMP=mt('#4a1c1c',{roughness:.25}),BLUE=mt('#3b62c4',{roughness:.4}),GREEN=mt('#5fbf45',{roughness:.3}),INK='#e9eceb';
 const X=[1,0,0],Z=[0,0,1],Y=[0,1,0],FW=[-1,0,0],NZ=[0,0,-1];
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),A=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,A);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(A,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const cap=(ring,c,m)=>M.add(solid(ring.flatMap((p,i)=>[...p,...ring[(i+1)%ring.length],...c]),m,.8));
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP),bar=(w,h)=>rect(w,h,.08,INK);
 const well=(r,m=PLATE)=>G([k.ring(r+.7,r,.5,m)],[screw(r*.8,BLK,.4)]);

 /* ================= body ================= */
 const W=x=>lerp(x,[[14,44],[17,46.5],[22,50],[27,52],[50,57],[75,60.6],[110,62],[232,63],[300,64.4],[335,64],[346,62]]);
 const wn=x=>[-(W(x+1)-W(x-1))/2,0,1];
 const yt=x=>lerp(x,[[14,172],[18,176],[24,181],[32,183.6],[75,186],[105,189.6],[165,192],[220,201],[272,208],[346,209]]);
 const ysh=x=>lerp(x,[[14,166],[20,172],[26,176],[75,179.6],[140,181.6],[220,189],[262,196.4],[285,199],[346,200]]);
 const yb=x=>lerp(x,[[12,13],[25,12],[72,12],[77,16],[84,25],[92,36],[104,47],[114,52.6],[214,52.6],[226,45],[239,30],[250,13],[258,6],[268,2],[346,2]]);
 const zlow=x=>lerp(x,[[14,46],[22,48],[32,54],[50,60],[75,62],[105,62],[222,63],[250,69],[272,74],[346,74]]);
 const zn=x=>x<51.6?lerp(x,[[14,46],[45,49],[51.5,49.6]]):Math.max(zlow(x),x<100?62:0);
 const BACK=y=>lerp(y,[[0,348.6],[62,349],[72,347],[200,341],[209,339.6]]),FRONT=y=>lerp(y,[[12,15],[20,10],[40,8],[58,9],[72,13.6],[80,14],[166,14],[176,18],[186,24]]);
 const quad=(a,b,c)=>x=>a*(x-177)*(x-276)/(136*235)+b*(x-41)*(x-276)/(136*-99)+c*(x-41)*(x-177)/(235*99),gin=-63;
 /* the cover on the grip side: outer wall and top edge along the camera, and the body wall under it */
 const CW=x=>-lerp(x,[[41,62],[177,71],[276,81]]),CT=quad(176.5,187.5,204),gx=x=>x<41?-46.6:-lerp(x,[[41,57],[177,65.5],[276,70]]);
 const ring=(x,o={})=>{const b=yb(x),s=ysh(x),T_=yt(x),Tc=x<22.95?167.4:T_,w=W(x),rec=o.rec,g2=o.g2??gx(x),bev=o.bev,gl=o.gl??(x<67?-33:lerp(x,[[67,-61],[222,-62],[250,-73],[272,-79.6],[346,-80]])),sl=Math.max(b+26,lerp(x,[[14,60],[105,70],[250,72],[346,72]]));
  const q=[[0,b],[zlow(x)-6,b],[zlow(x)-1.2,b+3],[zlow(x),Math.max(b+8,20)],[zlow(x),Math.max(35,b+9)],[zn(x),Math.max(36.4,b+10)],[Math.max(zn(x),w-3),Math.max(52,b+11)],[w,Math.max(57.4,b+12)]];
  const yu=rec==2?121.2:104.8;q.push([rec?w-9:w,Math.max(57.6,b+12.2)],[rec?w-9:w,yu],[w,yu+.2]);
  q.push([w,s-.4],[w-2.2,s+(T_-s)*.45],[46,T_-1.2],[42,Tc],[0,Tc],[-40,Tc],[-44,T_-1.4],...(o.bev?[[o.bz,Math.max(sl+20,s-1)],[g2,Math.max(sl+16,s-bev)],[g2,sl+22],[o.gs??g2,sl+(o.gs?22:18)],[gl,sl-4]]:x<41?[[-43.2,166],[g2,158],[g2,83],[g2,64.2],[gl,63.6]]:[[-44.6,CT(x)-2],[g2+.5,88],[g2,83],[g2,x<67?64.2:lerp(x,[[67,79],[276,80]])],[gl,x<67?63.6:lerp(x,[[67,71],[220,73],[254,70]])]]),[gl,b+8],[gl+1.6,b+2.6],[gl+7,b]);
  return q.map(([z,y])=>[o.x?o.x(y,z):x,y,z])};
 const XCL=y=>lerp(y,[[91,249],[116,249],[130,256],[170,256],[200,268]]);
 {const R=[];R.push(ring(14,{x:FRONT}));for(const x of [16,18,20.5,22.9,23,27,34,40.9,41,51.4,51.7,60,66.9,67,75,84,92,104,112])R.push(ring(x));
  R.push(ring(112.1,{rec:1}));for(const x of [118,140,165,177,190,214,219.6])R.push(ring(x,{rec:1}));R.push(ring(219.7),ring(221.5),ring(221.6,{rec:2}));
  for(const x of [226,239,248])R.push(ring(x,{rec:2}));
  R.push(ring(254,{rec:2,x:(y,z)=>y>90&&z<-46?XCL(y):254}));const inn={g2:gin,bev:3,bz:-60,gs:-63};R.push(ring(254.2,{rec:2,...inn,x:(y,z)=>y>90&&z<-46?XCL(y)+.2:254.2}));for(const x of [270,284.8])R.push(ring(x,{rec:2,...inn}));const bk={g2:-58,bev:8,bz:-54,gs:-58};for(const x of [285,310,326.6])R.push(ring(x,{rec:2,...bk}));R.push(ring(326.7,bk),ring(336,bk),ring(346,{...bk,x:y=>BACK(y)-2}),ring(346,{...bk,x:BACK}).map(([x,y,z])=>[x,mix(105,y,.985),z*.975]));
  M.add(skin(R,BODY,{ring:true,lim:.86}));cap(R[0],[14,95,0],BODY);cap(R[R.length-1],[346,105,0],BODY)}
 /* recess rims: end walls between the bays are drawn by the skin; floors get a dark finish */
 const cw=(o,x,y,d=0,home=M)=>at(o,[x,y,W(x)+d],wn(x),Y,home),lab=(s,x,y,h=1.9,o)=>cw(tx(s,h,o),x,y,.12);
 /* seam between front panel and rear body, and the long top seam */
 const seam=(pts,w=.5)=>M.add(t.tube(pts,w,DEEP,.02,120));
 seam([[74.6,180,W(74.6)+.1],[74.6,150,W(74.6)],[78,147,W(78)+.1]],.35);seam(Array.from({length:30},(_,i)=>{const x=22+i*7.4;return [x,ysh(x)-.6,W(x)+.05]}),.3);
 /* screw wells on the control side */
 for(const [x,y] of [[36.7,170.2],[182,178.6]])cw(well(3.4),x,y,.1);cw(well(4),326.8,197,-.8);cw(well(3),26.4,23,-3.4);at(well(4.4),[292.5,16.6,74.2],Z);

 /* ---- front panel ---- */
 const xy=(id,o,x,y,q={})=>part(id,cw(o,x,y,q.d??.1),{zoom:4,...q});
 [['scan1','−',54.3],['scan2','+',66.3]].forEach(([id,s,x])=>{const l=s=='+'?1:-1;const g=G([k.ext(k.shape(rc([[-5.3,4.3,1.6],[5.3,4.3,1.6],[5.3,-4.3,l>0?3.6:1.4],[-5.3,-4.3,l>0?1.4:3.6]])),.3,DEEP,.05)],[k.ext(k.shape(rc([[-4.6,3.7,1.4],[4.6,3.7,1.4],[4.6,-3.7,l>0?3.2:1.2],[-4.6,-3.7,l>0?1.2:3.2]])),1.3,BTN,.3)],[rect(3.4,.4,.06,'#6d7378'),0,0,1.62]);if(l>0)add(g,rect(.4,3.4,.06,'#6d7378'),0,0,1.62);xy(id,g,x,167)});lab('SYNCHRO SCAN',60.3,173.4,2);
 {const s=k.screen(24,16,480,(c,w,h)=>{c.fillStyle='#2b2d30';c.fillRect(0,0,w,h);c.font='600 40px Barlow,Arial';c.textBaseline='middle';const L=[['ND','CC'],['1','CLEAR','A','3200K'],['2','1/4ND','B','4300K'],['3','1/16ND','C','5600K'],['4','1/64ND','D','6300K']],H=h/5.3;c.fillStyle='#e9eceb';c.fillText('ND',70,H*.62);c.fillStyle='#e0962f';c.fillText('CC',310,H*.62);
   for(let i=1;i<5;i++){const y=H*(i+.62);c.fillStyle='#e9eceb';c.fillRect(8,y-24,36,48);c.fillText(L[i][1],56,y);c.fillStyle='#e0962f';c.fillRect(246,y-24,36,48);c.fillText(L[i][3],294,y);c.fillStyle='#2b2d30';c.fillText(L[i][0],16,y);c.fillText(L[i][2],252,y)}});
  xy('table',G([k.frame(26.4,17.8,.7,.8,1.4,PLATE)],[rb(25,16.4,.3,.8,PLATE,.05)],[s,0,0,.4]),38.2,152,{d:.2})}
 xy('focal',G([k.ring(1.5,1.2,.08,INK)],[bar(.35,5.6)]),55.2,155.6);
 const user=(id,x,y,r,s,ly)=>{xy(id,G([lz([[r+3.4,.1],[r+3,1],[r+2.2,1.2],[r+.6,-1.4]],PLATE)],[k.cyl(r,1.2,BTN),0,0,-1],[k.ring(r*.62,r*.5,.3,BLK),0,0,.2],[k.cyl(r*.3,.3,BLK),0,0,.2]),x,y,{d:.1});lab(s,x+(s=='1'?4:0),y+ly,2.1)};
 user('user1',40.4,90.5,4,'1',9.2);user('user2',65.6,90.5,4,'2',9.2);user('user3',84.4,90.5,4,'3',9.2);user('user4',65.6,147.6,4,'4',9.4);
 xy('user5',G([lz([[9,.1],[8.8,1],[7.6,1.1],[5,-2.2]],BLK)],[k.cyl(4.7,1.6,BTN),0,0,-2],[k.ring(3,2.4,.3,BLK),0,0,-.4],[k.cyl(1.4,.3,BLK),0,0,-.4]),84.4,164.2);lab('5',84.4,175.4,2.1);
 /* slide switch: orange window, black knob with a white line */
 const slide=(w,h,p,m=RED)=>G([k.frame(w+1.4,h+1.4,.6,.6,.7,BLK)],[rb(w,h,.25,.4,m,.03)],[rb(w-.4,3,1.5,.4,BLK,.15),0,p,.1],[rect(w*.55,.8,.1,WH),0,p,1.62]),slideH=(w,h,p)=>G([k.frame(w+1.4,h+1.4,.6,.6,.7,BLK)],[rb(w,h,.25,.4,RED,.03)],[rb(3,h-.4,1.5,.4,BLK,.15),p,0,.1],[rect(.8,h*.6,.1,WH),p,0,1.62]);
 xy('monsel',slide(5,8.2,0),56.8,127.8);lab('MONITOR SELECT',56.6,135.6,1.9);['CH 1/3','ST','CH 2/4'].forEach((s,i)=>{const y=130.4-i*2.6;cw(bar(1,.3),61.4,y,.12);lab(s,i==1?64:66.8,y,1.8)});
 xy('chsel',slide(5,6.4,1),56.8,108.8);['CH 1/2','CH 3/4'].forEach((s,i)=>{const y=110.4-i*3.4;cw(bar(1,.3),61.4,y,.12);lab(s,66.8,y,1.8)});
 lab('F.AUDIO LEVEL',39.4,128.8,1.9);
 {const g=G([k.cyl(8.6,3.4,BLK,{top:8.2})],[k.cyl(6.6,.2,BTN),0,0,3.4]);for(let i=0;i<48;i++){const a=i/48*2*PI;const b=k.box(.4,.7,2.6,'#1c1e20');add(g,b,Math.cos(a)*8.5,Math.sin(a)*8.5,1.5);b.rotation.z=a+PI/2}for(let i=0;i<=10;i++){const a=(-52-i*28)*-PI/180;const q=tx(String(i),1.7);add(g,q,Math.cos(a)*6.9,Math.sin(a)*6.9,3.7);q.rotation.z=a-PI/2}xy('faudio',g,40.6,115.4);
  const c=[];for(let i=0;i<=16;i++){const a=(100-i*13)*PI/180;c.push([40.6+Math.cos(a)*11,115.4+Math.sin(a)*11])}const pts=[[27.4,126.4],...c,[27.4,96.8]];M.add(t.tube(pts.map(([x,y])=>[x,y,W(x)+.1]),.8,BODY,.05,120))}
 const knob=(id,s,x,y,ly)=>{const g=G([lz([[9.6,0],[9.4,.8],[8.6,1]],PLATE)],[k.cyl(8.3,4.4,BLK,{top:7.9})],[k.ring(7.4,7,.12,'#26282a'),0,0,4.4]);for(let i=0;i<40;i++){const a=i/40*2*PI,b=k.box(.5,.5,3,'#1e2022');add(g,b,Math.cos(a)*8.15,Math.sin(a)*8.15,2.2)}add(g,k.ext(k.shape([[-.8,3.4],[0,6],[.8,3.4]]),.08,INK,0),0,0,4.44);xy(id,g,x,y,{zoom:4.4});lab(s,x,ly,2)};
 knob('alarm','ALARM',84.6,140.2,152.4);knob('monitor','MONITOR',84.6,115.8,128);for(const [y0,y1] of [[131.6,125],[107,102]]){for(const x of [75.4,93.4])cw(dot(.9,.1),x,y0-1.2,.05)}
 seam([[74.8,133,W(74.8)],[92,132.2,W(92)]],.25);seam([[74.8,102,W(74.8)],[80,101.4,W(80)],[94,102,W(94)],[112,106,W(112)]],.25);

 /* ---- shelf with the four toggle switches and the power block ---- */
 {const sec=(x,s=1)=>{const w=W(x)-2;return [[x,82,w],[x,80.4,mix(w-3,57.4,s)],[x,69,mix(w,73.2,s)],[x,66.6,mix(w,75.2,s)],[x,65.4,mix(w,75.2,s)],[x,54,mix(w,70.4,s)],[x,50.4,mix(w,66,s)],[x,48.6,w-1]]};const R=[sec(21,.02),sec(23.4,.72),sec(25,.94),sec(28),sec(60),sec(92),sec(99,.96),sec(106,.72),sec(111.6,.3),sec(113,.02)];M.add(skin(R,BODY,{lim:.8}));
  const n=[0,.815,.58],sl=(o,x,u=0,d=0)=>at(o,[x,74.9-u*.58,65.6+u*.815+d*.6],n,[0,.58,-.815]);
  sl(G([k.frame(68,10.6,.7,.6,3,PLATE)],[rb(67,9.6,.3,2.6,DARK,.05)]),65,0,.1);
  for(const [x,w] of [[45,8],[71,20],[95,8]])sl(rb(w,9.2,.4,.6,PLATE,.1),x,0,.2);
  const tog=()=>G([k.cyl(3.4,.5,BLK)],[k.ring(2.4,1.9,.7,STEEL)],[k.cyl(1.05,6.4,SIL,{top:1.35}),0,0,.4],[k.cyl(1.35,.4,WH),0,0,6.6]);
  [['marker',36.4],['gain',53.3],['output',69.6],['wbal',88]].forEach(([id,x])=>part(id,sl(tog(),x,0,.5),{n:[0,.5,1],zoom:4.4}));
  const f=[0,-.37,.93],lb=(s,x,y,h=2)=>at(tx(s,h),[x,y,70.4+(y-54)*.42+.25],f);lb('MARKER SEL',39.2,62.8);lb('MODE CHECK',39.6,59.2);lb('GAIN',54.6,62.8);lb('OUTPUT',67.2,62.8);lb('WHITE BAL',83.4,62.8);
  at(k.frame(63.6,11.6,.15,.25,.6,DEEP),[61.3,60,72.9],f)}
 {const P=new T.Group;M.add(P);at(G([k.ring(4,2.2,1,BLK)],[k.ring(2.2,1.75,1.4,SIL)],[dot(1.75,.2)]),[51.5,43.6,56],FW,Y,P);k.part('phones1',P,{n:[-.6,0,.8],zoom:4.4});at(rb(4.6,12,1.2,1,BTN,.3),[56.4,43.4,62.4],Z);at(tx('PHONES',1.9),[63.8,47.6,62.6],Z)}
 {const zz=60.2,g=G([k.ext(k.shape(rc([[-13,-6,6],[-13,8,5],[9,8,6],[13.4,1,5],[9,-7.6,6],[-7,-8,5]])),.6,PLATE,.4)],[k.ext(k.shape(rc([[-11.6,-5,5],[-11.6,6.6,4],[8,6.6,5],[11.8,1,4],[8,-6.4,5],[-6,-6.6,4]])),.3,DEEP,.05),0,0,.8],[k.cyl(4.4,1.6,BLK),-5,0,.8],[k.ring(4,3,3,STEEL),-5,0,.8],[k.cyl(1.7,6.4,SIL,{top:2.3}),-5,0,1]);part('power',at(g,[60,27,zz],Z),{zoom:5});at(bar(.7,4),[43.6,30.6,59.6],Z);const i=G([k.ring(1.7,1.25,.1,INK)],[rect(1.1,1.4,.12,BODY),0,1.5],[bar(.45,2.2),0,1.3,.12]);at(i,[76.6,30.6,62.4],Z)}

 /* ---- LCD monitor ---- */
  xy('speaker',G([k.frame(20,4.6,.5,.7,1.9,PLATE)],[rb(18,3,.35,1.4,DEEP,.05)],...Array.from({length:7},(_,i)=>[rb(.7,2.4,.3,.3,RIB,.05),(i-3)*2.4,0,.4])),156.6,176.2);
 {const g=G([rb(103.4,65,.5,2,DEEP,.1),0,0,-.4],[rb(101,62.8,5,2.2,PLATE,.8),0,0,-1],[rb(88.4,54,.4,1,GLOSS,.05),-1.2,0,4.4]);const s=k.screen(77,43.4,900,(c,w,h)=>{c.fillStyle='#07090c';c.fillRect(0,0,w,h)});add(g,s,-4,0,4.85);add(g,rb(14.4,43.6,6.4,1.4,BTN,.6),-59.2,.4,-1.6);xy('lcd',g,168,138.2,{d:.4,zoom:8})}
 {const g=G([rb(9.4,46,.4,1,PLATE,.1),0,-6],[rb(5.4,17,2,.8,BTN,.4),1.4,0,.3],[rb(1.6,13,.5,.4,BLK,.1),-1.4,0,1.6]);xy('open',g,225.8,137.8,{d:.1});lab('OPEN',225.2,152.6,1.9);cw(G([bar(5,.3)],[k.ext(k.shape([[2,.8],[3.6,0],[2,0]]),.08,INK,0)]),225,150,.12)}

 /* ---- display window panel ---- */
 {const o=[[-34.2,-33.4],[-34.2,26.4,3],[-26,30,5],[-6,33.4,6],[34,33.6,2],[34,-33.4]];cw(k.ext(k.shape(rc(o)),.5,GLOSS,.2),267,157.2,.1);
  const cap2=(r)=>G([k.ring(r+1,r,.8,BLK)],[k.cyl(r-.2,1.3,BTN,{top:r-.7})],[k.ring(r*.5,r*.36,.2,BLK),0,0,1.3]);cw(rb(13,7.6,.7,1.4,BLK,.2),247.4,177,.5);
  xy('hold',cap2(4.2),240.6,177,{d:.6});xy('reset',cap2(4.2),253.8,177,{d:.6});xy('bright',cap2(4.2),289.6,177,{d:.6});xy('display',slideH(8.6,5,0),271.6,177,{d:.6});for(const i of [-1,0,1])cw(bar(.35,1),271.6+i*2,172.2,.75);
  for(const [s,x,y,h] of [['HOLD',240.6,170,1.9],['RESET',253.2,170,1.9],['COUNTER TC UB',268.6,170,1.8],['BRIGHT',289.4,170,1.9],['DISPLAY',271.6,183.4,1.9]])cw(tx(s,h),x,y,.75);
  const s=k.screen(57.4,30,1000,(c,w,h)=>{const B='#a9cdf6';c.fillStyle='#04060a';c.fillRect(0,0,w,h);c.fillStyle=B;c.strokeStyle=B;c.textBaseline='middle';c.font='600 46px Barlow,Arial';c.fillText('DF',30,50);c.fillText('TCG',30,106);c.fillText('GPS',570,106);c.lineWidth=5;for(const y of [142,330]){c.beginPath();c.moveTo(26,y);c.lineTo(776,y);c.stroke()}
   const d=(x,y)=>{c.lineWidth=11;c.strokeRect(x,y,38,104)};let x=36;for(const q of '00:00:00.00'){if(q=='0'){d(x,184);x+=70}else{c.fillRect(x,q==':'?206:276,13,13);if(q==':')c.fillRect(x,256,13,13);x+=32}}
   c.font='600 38px Barlow,Arial';c.fillText('MEDIA',120,378);c.fillText('BATT',530,378);for(const a of [24,424]){c.fillText('E',a,h-88);c.fillText('F',a+330,h-88);for(let i=0;i<7;i++)c.fillRect(a+36+i*41,h-114,34,48)}
   for(const [j,n] of [[0,'1'],[1,'2']]){const a=815+j*85;for(let i=0;i<4;i++)c.fillRect(a,h-105-i*17,58,11);c.fillText(n,a+18,h-46)}c.fillRect(800,82,176,7);c.fillRect(800,116,176,3);c.fillRect(800,288,176,5);for(const y of [200,350,410])for(const a of [800,882,964])c.fillRect(a,y,13,6)});
  xy('window',G([rb(58.6,31.2,.2,.4,DEEP,.02)],[s,0,0,.25]),265.8,149,{d:.6,zoom:6});
  for(const [s,y] of [['0',157.4],['-10',153],['-18',150.7],['-20',148.8],['-30',144.4],['dB',140.6]])cw(tx(s,1.5),297.4,y,.75)}
 /* ---- lamps and level dials ---- */
 cw(rb(26.4,67.4,.5,1,PLATE,.2),316,157,.1);
 {const L=(id,s,y)=>{xy(id,G([k.ring(2.3,1.9,.5,BLK)],[k.cyl(1.8,.7,'#6f767b',{top:1.2})]),307.4,y,{d:.7});cw(tx(s,1.9),319.4,y,.75)};L('warning','WARNING',186.6);L('streaming','STREAMING',178.4);
  cw(tx('AUDIO LEVEL',1.9),317,174,.75);cw(tx('CH1/3',1.8),307.6,170.6,.75);cw(tx('CH2/4',1.8),307.6,129,.75);cw(rb(7.4,2.9,.1,.3,WH,.02),307.4,151.4,.6);cw(tx('PUSH',1.8,{color:'#202225'}),307.4,151.4,.75);cw(tx('TURN',1.8),307.4,148.2,.75);
  for(const [id,y] of [['alev1',161.8],['alev2',138.6]]){const g=G([k.ring(8.4,7.9,.5,BLK)],[k.cyl(7.8,4,BLK,{top:7.4})]);for(let i=0;i<16;i++){const a=i/16*2*PI,b=rb(1,2,.3,.4,DEEP,.02);add(g,b,Math.cos(a)*5.4,Math.sin(a)*5.4,3.9);b.rotation.z=a+PI/2}add(g,plate([[-5.6,0],[4.2,3,.4],[4.2,-3,.4]],1,WH,.1),0,0,3.9);xy(id,g,317,y,{d:.6});for(let i=0;i<=10;i++){const a=(180-150+i*30)*PI/180;cw(i==5?rect(1.6,.8,.08,INK):k.cyl(.38,.08,INK),317+Math.cos(a)*9.8,y+Math.sin(a)*9.8,.65)}}}

 /* ================= compartments ================= */
 const IN=new T.Group;M.add(IN);
 const ins=(o,x,y,d=0)=>{const c=x>220?274.4:165.8,n=wn(c);return at(o,[x+n[0]*(d-8.9),y,W(c)-n[0]*(x-c)+d-8.9],n,Y,IN)},ip=(id,o,x,y,q={})=>part(id,ins(o,x,y,q.d??.1),{zoom:3.6,...q});
 /* --- rear panel with buttons --- */
 ins(rb(105,61.6,5,1.4,PLATE,.4),274.4,88.6,0);const PZ=5.1,pt=(s,x,y,h=1.75)=>ins(tx(s,h),x,y,PZ+.1),pp=(id,o,x,y,q)=>ip(id,o,x,y,{d:PZ,...q});
 {const rd=()=>G([k.ring(4.2,3.7,.4,BLK)],[k.cyl(3.6,1.9,BTN,{top:3.3})]),tri=a=>{const p=[[-2.4,3.6,1],[2.4,3.6,1],[4,-3.2,1],[-4,-3.2,1]].map(([x,y,r])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),r]);return G([plate(p.map(([x,y,r])=>[x*1.12,y*1.12,r]),.4,BLK,.05)],[plate(p,1.7,BTN,.3)])};
  const xs=[233.4,246.2,259],ys=[108,95,82.4];pp('thumb',rd(),xs[0],ys[0]);pp('cup',tri(0),xs[1],ys[0]);pp('shift',G([k.ring(4.8,4.4,.15,WH)],[rd()]),xs[2],ys[0]);pp('cleft',tri(PI/2),xs[0],ys[1]);pp('set',G([rb(9,9,.4,1.2,BLK,.05)],[rb(8,8,1.7,1,BTN,.3)]),xs[1],ys[1]);pp('cright',tri(-PI/2),xs[2],ys[1]);pp('menu2',rd(),xs[0],ys[2]);pp('cdown',tri(PI),xs[1],ys[2]);pp('exit',rd(),xs[2],ys[2]);
  pt('THUMBNAIL',234.4,113.6);pt('SET',238,101.7);pt('SHIFT',259,101.7);pt('MENU',233.4,88.4);pt('EXIT',259,88.4);
  const bt=(id,s,x,ic,m=BTN)=>{pp(id,G([rb(12.6,7,.4,1.2,BLK,.05)],[rb(11.4,5.8,1.6,1,m,.3)],[ic,0,0,1.75]),x,106.6);pt(s,x,112.8,1.7)},tr=(a,f=1)=>k.put(new T.Group,k.ext(k.shape([[-1.2*f,1.3],[1.2*f,0],[-1.2*f,-1.3]]),.06,INK,0),a);
  bt('rev','REV',275.6,G([tr(-1.2,-1)],[tr(1.2,-1)]));bt('stop','STOP',289.4,rect(2.4,2.4,.06,INK),BLUE);bt('fwd','FWD',303.2,G([tr(-1.2)],[tr(1.2)]));bt('play','PLAY/PAUSE',317,G([tr(-1.6)],[bar(.35,2.6),.4],[bar(.6,2.6),1.7],[bar(.6,2.6),2.9]));
  const sw=(id,x,y,p)=>pp(id,slide(5,9,p),x,y);sw('tcg',276.2,90.4,-3);sw('ain1',290,90.4,3);sw('ain2',303.8,90.4,3);sw('asel1',317.6,90.4,1.4);sw('sdichar',276.2,70.4,1.4);sw('ain3',290,70.4,-3);sw('ain4',303.8,70.4,-3);sw('asel2',317.6,70.4,1.4);
  pt('TCG',276.2,97.9);pt('CH 1',290,97.9);pt('CH 2',303.8,97.9);pt('CH 1/3',317.6,97.9);pt('SDI OUT 2\nCHARACTER',275.4,78.6,1.65);pt('CH 3',290,77.4);pt('CH 4',303.8,77.4);pt('CH 2/4',317.6,77.4);pt('AUDIO IN',296.9,101.2,1.7);pt('AUDIO\nSELECT',319.6,82.4,1.6);
  for(const y of [90.4,70.4]){['FRONT','W.L.','REAR'].forEach((s,i)=>pt(s,296.9,y+3.4-i*3.4,1.35));['AUTO','MANU'].forEach((s,i)=>pt(s,311.4,y+(i?-3:3),1.3))}['F-RUN','SET','R-RUN'].forEach((s,i)=>pt(s,282.6,93.8-i*3.4,1.3));['ON','OFF'].forEach((s,i)=>pt(s,282.2,73-i*5.4,1.5));
  const B=(x,y,w,h)=>ins(rect(w,h,.06,INK),x,y,PZ+.1);B(286.2,81.8,.25,38);B(307.6,81.8,.25,38);B(296.9,62.8,21.4,.25);B(288.6,100.8,4.8,.25);B(305.2,100.8,4.8,.25);B(324.2,95,.25,12);B(324.2,70.6,.25,12)}
 /* --- card compartment --- */
 ins(rb(106,46.6,2,1,DARK,.2),165.8,81,0);ins(k.frame(88,43,3.2,1.6,3,BLK),164,81.4,1);for(const [x,y] of [[115.4,98.8],[214.6,98.6],[125.8,62],[205,62]])ins(well(2.4,BLK),x,y,2);
 {const CZ=2.2,cp=(id,o,x,y,q)=>ip(id,o,x,y,{d:CZ,...q});
  cp('slot1',G([plate([[-27,-3],[-27,3],[-24.4,3],[-24,5],[-21,5],[21.6,5],[25,2.6],[27,2.6],[27,-2.6],[25,-4.6],[-24.6,-4.6],[-24.6,-3]],1,BLK,.2)],[rb(46,5,.5,.6,DEEP,.05),0,.2,.9]),159.6,92.4,{zoom:4});
  cp('eject',G([k.frame(15,10,1,.8,.8,BLK)],[rb(12.8,6,1.8,.6,BTN,.3),0,0]),196.4,92.6);
  for(const x of [147,173])ins(rb(4,40,.6,.4,PLATE,.1),x,80,CZ-.3);ins(rb(46,20,.9,1,BLK,.2),155.8,71.4,CZ);
  cp('slot2',G([rb(27,4,1.6,.5,BLK,.2)],[rb(25,1.9,.2,.4,DEEP,.02),0,0,1.8]),149.2,75,{d:CZ+.9});cp('slot3',G([rb(26.6,4,1.6,.5,BLK,.2)],[rb(24.6,1.9,.2,.4,DEEP,.02),0,0,1.8]),160.8,69.6,{d:CZ+.9});
  const l=(id,s,x,y)=>{cp(id,G([k.frame(3.6,4.9,.5,.4,.3,BLK)],[rb(2.8,4.1,.6,.3,id=='lamp1'?mt('#e2a51f',{roughness:.3}):GREEN,.1)]),x,y);ins(tx(s,1.7),x,y+4.4,CZ+.1)};l('lamp1','1',128.2,87.6);l('lamp2','2',128.2,74.6);l('lamp3','3',182,74.6);
  cp('usbdev',G([k.frame(14.4,9.4,.9,.8,1,BLK)],[k.frame(9.2,3.5,1.6,.5,1.7,SIL)],[rb(8.3,2.6,.2,1.2,DEEP,.02)],[rb(6.4,.7,1.2,.3,BLK,.05)]),196.8,74.6);ins(tx('USB DEVICE',1.7),197.4,81.2,CZ+.1)}
 /* --- doors --- */
 {const OP=new T.Group,CL=new T.Group;M.add(OP,CL);
  /* hinges */
  for(const [x,w] of [[115.6,6],[215.4,6],[227,6],[269,4],[309.6,6]]){const c=k.cyl(2.2,w,BLK);at(c,[x-w/2,55.6,W(x)+.6],X)}cw(rb(98,6.6,1.2,2.4,PLATE,.3),165.8,55.4,-.4);cw(plate([[-50,3],[42,3],[50,0,2],[42,-3.4],[-46,-3.4],[-51,0,2]],1.2,PLATE,.3),272,55.4,-.4);
  /* closed */
  const cz=(o,x,y,d=0)=>cw(o,x,y,d,CL);cz(rb(106,46.6,2.4,2.4,PLATE,.8),165.8,81.2,-1);cz(k.frame(89.4,38,.7,.8,2,BLK),164.6,80,1.2);const gl=k.mat('#59626a',{roughness:.12,transparent:true,opacity:.4,depthWrite:false});cz(rb(61,29.6,.3,1.4,GLOSS,.05),155.4,80,1.3);
  cz(rb(47.4,61.8,2.4,1.6,PLATE,.8),245.4,90.6,-1);cz(rb(57.6,61.8,2.4,1.6,PLATE,.8),298.8,90.6,-1);const w=k.mesh(new T.PlaneGeometry(53,44.6),gl);cz(w,298.8,86.4,1.7);cz(k.frame(55,46.6,.8,.9,1,BLK),298.8,86.4,1.2);
  k.extra('shut',CL);k.extra('shut',OP,true);k.extra('shut',IN,true);
  /* open, hanging down */
  const oz=(o,x,y,d=0)=>at(o,[x,y,77.6+d],Z,Y,OP);
  oz(rb(106,46,3,2.4,PLATE,.8),165.8,29,0);oz(k.frame(74,38,1.2,1,1.4,PLATE),160,29.6,2.8);oz(G([k.frame(63.6,30,1.4,1.4,1.2,BLK)],[rb(61,27.6,.2,.8,'#c9c5cc',.02)]),155.6,28.8,2.9);oz(rb(9.4,6.8,.4,.4,DEEP,.05),198.6,27.6,2.9);oz(rb(5.4,8.4,1.4,.6,BLK,.3),115.8,29,2.6);oz(rb(5.4,8.4,1.4,.6,BLK,.3),215.6,29,2.6);
  for(const [x,y] of [[115.6,48],[215.8,48],[115.6,10],[215.8,10],[165.8,48],[168,11.6]])oz(well(1.8,BLK),x,y,3);
  oz(rb(46.4,53,3,2,PLATE,.7),246.6,25.6,0);oz(k.frame(44.4,50.6,1,.8,1.4,PLATE),246.6,25.8,2.8);oz(rb(35.6,2.4,.4,.4,DEEP,.05),250.4,3.6,2.9);
  oz(rb(58.4,53,3,2,PLATE,.7),300.2,25.6,0);oz(k.frame(56.6,50.6,1,.8,1.4,PLATE),300.2,25.8,2.8);oz(G([k.frame(46.6,36.6,1,.9,1.6,BLK)],[rb(45,35,.2,1,mt('#3a3f46',{roughness:.25}),.02)]),300.4,28,2.9);oz(rb(35.6,2.4,.4,.4,DEEP,.05),301.4,3.6,2.9);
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
 {const fr=(o,z,y,d=0,home=M)=>at(o,[7.9-d,y,z],FW,Y,home),w=(id,o,z,y,d=.2,q={})=>part(id,fr(o,z,y,d),{zoom:4.6,...q}),l=(s,z,y,h=2.2)=>fr(tx(s,h),z,y,.75);
  fr(rb(72,52,1.6,3,PLATE,.4),6,39.4,-1);
  fr(k.ext(k.shape(rc([[-7.4,15],[7.8,15],[9.4,-7,2],[4,-13,3],[-5,-13,3],[-8,-9,2]])),3.4,BODY,.5),1,49,0);
  w('shutter',G([k.frame(13,24,1,1,1.6,BLK)],[rb(11,22,.3,1,DEEP,.05)],[rb(9.4,6,3,.8,STEEL,.4),0,6.4,.1]),1.2,51.4,3.6);l('SHUTTER',-15.6,51.8);l('OFF-',-12.6,48.2);l('ON-',-12.4,44.7);l('SEL',-13.6,41.2);
  w('awb',G([k.ring(9.4,7.2,1.6,BLK)],[k.cyl(7.2,.3,DEEP)],[rb(4.4,9.4,1.2,2,BLK,.3)],[k.cyl(1.4,5,SIL,{top:1.7}),0,0,1]),31,51.5,.6);l('AUTO W/B BAL',28.4,63.8);l('AWB',15.4,54.8);l('ABB',16,47.8);
  w('menu',G([lz([[7.8,0],[7.4,1.4],[4.6,.2]],BLK)],[k.cyl(3.7,2.2,BTN,{top:3.4})],[k.cyl(.5,.1,INK),0,0,2.2]),32,33,.6);l('MENU',15.6,42.2);
  {const g=G([lz([[9,0],[8.6,1],[7.6,1]],BLK)],[k.cyl(6.4,6,BLK)],[k.cyl(4.6,.3,PLATE),0,0,6]);for(let i=0;i<30;i++){const a=i/30*2*PI,b=k.box(.8,1.6,5.4,'#26292c');add(g,b,Math.cos(a)*6.5,Math.sin(a)*6.5,3);b.rotation.z=a+PI/2}w('jog',g,15.6,29,.6)}l('SELECT',16.2,16.8);
  w('rec',G([lz([[8.4,0],[8,1.6],[7,1.6],[6.4,.4]],BLK)],[k.cyl(6,2,BTN,{top:5.6})],[k.ring(3,2.4,.2,BLK),0,0,2]),-14,25.6,.6);l('REC',-24,36.2);for(const z of [-23,33])fr(well(2.8),z,15.6,.7)}
 /* microphone and lens connector block, set back behind the front of the cover */
 {const h=new T.Group;h.rotation.y=PI;h.position.set(0,0,-60.6);h.add(plate([[-67.1,66,2],[-119,66,2],[-111,51],[-104,46.4],[-92,35.4],[-84,24.6],[-77.4,15.6],[-72.6,6],[-67.1,6]].reverse(),4.9,BODY,.7));M.add(h)}
 {const fr=(o,z,y,d=0,home=M)=>at(o,[67-d,y,z],FW,Y,home),fp=(id,o,z,y,d=.1)=>part(id,fr(o,z,y,d),{zoom:4.6,az:-.35});const o=[[-19,-28,6],[-19,21],[-14,28,3],[-3,24],[17,24,5],[17,-24,4],[10,-29,4],[-10,-29,6]];fr(k.ext(k.shape(rc(o)),2.4,PLATE,.6),-46,45.4,-1);
  const m=G([k.ring(11,9,2.4,BLK)],[k.cyl(9,.3,DEEP)],[k.cyl(7.8,2,BLK)],[rb(5,9.6,2.6,1.4,BLK,.4),-13]);for(let i=0;i<5;i++){const a=(-90-150+i*60+30)*PI/180;add(m,k.ring(1.3,.9,.2,GOLD),Math.cos(a)*4.8,Math.sin(a)*4.8,2);add(m,dot(.9,.12),Math.cos(a)*4.8,Math.sin(a)*4.8,2)}fp('micin',m,-47,50,1.6);
  const c=G([k.ring(7.6,5.8,3,SIL)],[k.cyl(5.8,.4,DEEP)],[k.cyl(5,1.2,BLK)]);for(let i=0;i<12;i++){const q=i<9,a=(q?i/9:(i-9)/3)*2*PI,r=q?3.7:1.5;add(c,k.cyl(.42,.4,GOLD),Math.cos(a)*r,Math.sin(a)*r,1.2)}fp('lens',c,-45.6,28,1.6);for(const [z,y,r] of [[-37,59.8,2.6],[-57,40,2.6],[-54.2,33.2,2],[-37,23,2]])fr(screw(r,SIL,.7),z,y,1.7)}

 /* ================= handle, viewfinder mount ================= */
 const waves=[];for(let i=0;i<=52;i++){const x=205-i*2.54,p=(x-73)/22;waves.push([x,241+(x-73)*.018-2.1*Math.abs(Math.cos(p*PI))**.8+(i<3||i>49?0:0)])}
 {const O=[[42,186],[34,206,3],[31.6,222],[34,232,3],[34,246,4],[39,257,5],[47,260,3],[97,260.6],[108,266.4,3],[218,266.4,5],[229,261,5],[262,229,3],[276,206]],I=[[226,198],[234.6,207,4],[236,217,5],[228,229,8],[214,241.4,5],...waves.map(p=>[...p]),[62,236.6,5],[53.4,229,5],[55.4,217,5],[62,203,5],[72,193,4],[82,186]];
  const g=plate([...O,...I],27,BODY,2.2);add(M,g,0,0,-13.5);
  /* rubber-like grip half and top line */
  for(const s of [1,-1]){const a=[[73,257.6],[205,257.6],[205,242.6],...waves.slice(1,-1),[73,238.6]];const q=add(M,plate(a,1.4,PAD,.5),0,0,s>0?14.6:-16)}
  /* flared feet */
  const foot=(y,x0,x1,z,r=6)=>rc([[x0,-z,r],[x1,-z,r],[x1,z,r],[x0,z,r]],5).map(([x,z])=>[x,y+(x-(x0+x1)/2)*(y<215?.14:0),z]);
  M.add(skin([foot(232,237,256,14.4,3),foot(222,236,264,18.6),foot(213,230,272,27),foot(207.4,222,278,33),foot(203.6,221,279,34)],BODY,{ring:true,lim:.7}));
  M.add(skin([foot(206,36,58,14.6,3),foot(198,36,66,20),foot(190,34,80,30),foot(185,33,82,31)],BODY,{ring:true,lim:.7}));for(const [x,z] of [[252.6,29],[252.6,-29]])at(screw(4,BLK,1.4),[x,208.4,z],[-.1,1,0],X);
  for(const s of [1,-1]){for(const [x,y] of [[48.4,253.8]])at(well(2.6),[x,y,s*14.9],[0,0,s])}}
 {const shoe=G([rb(24,25,3,1.4,PLATE,.4)],[k.ring(3.9,3.2,.4,SIL),0,0,3],[dot(3.2,.2),0,0,3]);for(const [x,z] of [[-8,8],[8,8],[-8,-8],[8,-8]])add(shoe,screw(1.7,SIL,.5),x,z,3);part('shoe',at(shoe,[59,259.8,0],Y,NZ),{zoom:5});
  const hole=(r)=>G([k.ring(r+1.2,r,.5,SIL)],[dot(r,.15)]);const a=G([rb(40,15,1.2,5,PLATE,.3)],[hole(3.2),-9,0,1.2],[hole(4.75),8,0,1.2]);part('acc',at(a,[181,266,0],Y,NZ),{zoom:6});at(rb(9.6,5,2.4,.8,BLK,.3),[90,258.6,13.6],[0,.3,.95],X);for(const x of [130,212])at(screw(1.8,BLK,.4),[x,266.6,0],Y,X)}
 /* strap pins */
 {const pin=()=>G([k.cyl(8.4,3.4,BLK)],[k.cyl(6.6,1.6,SIL),0,0,3.2],[k.cyl(3.2,5,SIL),0,0,4.6],[k.cyl(4.8,2.2,SIL),0,0,9],[k.cyl(2.2,.2,STEEL),0,0,11.2]);part('strap2',at(pin(),[222.8,248.7,14],Z),{zoom:5});const p=pin();p.scale.setScalar(.92);part('strap1',at(G([p]),[42,246,-14.6],NZ),{zoom:5})}
 /* tally lamps on the slope */
 {const n=[.7,.72,0],u=[-.72,.7,0],p=s=>[230.6+s*30,261.4-s*30.6,0],o=(q,s,d=0)=>{const a=p(s);return at(q,[a[0]+n[0]*d,a[1]+n[1]*d,0],n,u)};o(rb(17,34,1.4,2,PLATE,.4),.5,-.4);
  part('btally',o(G([rb(14,9.6,2.6,2.4,LAMP,1.2)]),.23,.8),{zoom:4});part('tallysw',o(G([rb(14,8.4,.6,1,BLK,.1)],[k.ring(3,2.4,.5,PLATE),0,0,.6],[k.cyl(2.3,1.2,BLK),0,0,.6],[rb(.8,3.6,.4,.2,SIL,.05),0,0,1.8]),.52,.8),{zoom:4});o(rb(14,7.6,1.6,2,BLK,.8),.78,.8)}
 /* viewfinder mount */
 {const rods=new T.Group;for(const s of [1,-1]){at(G([k.cyl(5.1,56,PLATE)],[k.cyl(5.7,2.6,PLATE),0,0,54.6],[k.cyl(3.6,.2,DEEP),0,0,57.2]),[17,210.4,s*23],X,Y)}
  /* clamp block, seen from the front: two lobes joined */
  const sh=rc([[-33,-9.6,9],[33,-9.6,9],[33,9.6,9],[16,12,4],[-16,12,4],[-33,9.6,9]],8);at(k.ext(k.shape(sh),28,BODY,.8),[47.6,210.8,0],FW);
  for(const s of [1,-1]){const g=G([k.cyl(8.6,5.6,PLATE)],[k.cyl(6.6,4.4,BLK),0,0,5.4],[plate([[0,6.4],[-13,4.6,3],[-20,2.6,2],[-20,-1.6,2],[-13,-2,3],[0,-6.4]].map(([x,y,r])=>[x*s,y,r]),3.4,BLK,.5),0,0,5.6]);for(let i=0;i<4;i++)add(g,rb(.8,3.6,.6,.3,PLATE,.1),-s*(12+i*2),1,9.2);part(s>0?'vflever1':'vflever2',at(g,[39,210.4,s*33],[0,0,s]),{zoom:5})}
  const r=G([k.cyl(15.4,27,BODY),0,0,-10],[k.cyl(16.6,14.6,BLK),0,0,2.6],[k.cyl(17.2,1.6,BLK),0,0,17]);for(let i=0;i<30;i++){const a=i/30*2*PI,b=rb(2.4,13.4,1.2,.6,PLATE,.4);const h=at(b,[Math.cos(a)*16.6,Math.sin(a)*16.6,9.6],[Math.cos(a),Math.sin(a),0],Z,r)}part('vfring',at(r,[18.6,213,0],FW),{n:[-1,.2,.35],zoom:6});
  const h=(r)=>G([k.ring(r+.6,r,.3,SIL)],[dot(r,.12)]);at(G([rb(30.6,28,2.6,1.4,SIL,.4)],[rb(30.6,3,4,.8,SIL,.4),0,12.8,1.4],[rb(30.6,3,4,.8,SIL,.4),0,-12.8,1.4],[h(3.8),0,5,2.6],[h(3.8),0,-5,2.6],...[-9,9].map(x=>[G([k.cyl(2.2,1,STEEL)],[k.cyl(1.2,.1,DEEP,{seg:6}),0,0,1]),x,-2,2.6])),[-.6,213,0],FW)}
 /* foot plate, LIGHT switch and LIGHT connector */
 for(const s of [1,-1]){at(rb(62,14,3,1.6,PLATE,.5),[54,184.6,s*35],Y,s>0?NZ:Z);const h=[[-10,0],[-10,8,3],[-7,13.4,4],[7,13.4,4],[10,8,3],[10,0]];const b=plate(h,12,BODY,1);at(b,[52,186.6,s*28],[0,0,s]);
  if(s>0)part('lightsw',at(G([k.frame(15.4,8.8,1,1,1.6,PLATE)],[rb(13.4,6.8,.3,1,DEEP,.05)],[rb(4.6,3.4,2.4,1,SIL,.5),-1.6,0,.2]),[52,193.2,41],Z),{zoom:4.6});else part('light',at(G([k.frame(15.4,8.8,1,1,1.6,PLATE)],[rb(13.4,6.8,.3,1,DEEP,.05)]),[52,193.2,-41],NZ),{zoom:4.6})}
 at(tx('LIGHT',1.8),[22.6,184.6,36],FW);
 /* microphone holder screws and other top screws */
 for(const [x,z,q] of [[92,-39,1],[120,-41,1],[92,39],[167,39],[167,-41]]){const s=screw(4,BLK,1.8);const a=at(G([k.cyl(4.6,.6,PLATE)],[s,0,0,.4]),[x,yt(x)-.2,z],Y,X);if(q)k.part('micmount',a,{n:[0,1,-.4],zoom:6})}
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
 rp('dcin',xm(24,26,4),47,15.6,.1,{zoom:5});rp('dcout',G([k.ring(5.6,4.4,2.6,BLK)],[k.cyl(4.4,.3,DEEP)],[k.cyl(3.7,1.4,BLK)],...[45,135,225,315].map(a=>[k.ring(.8,.5,.2,GOLD),Math.cos(a*PI/180)*2,Math.sin(a*PI/180)*2,1.4])),26.6,34);
 rp('phones2',G([lz([[5,0],[4.6,1.6],[3,1.8]],BLK)],[k.ring(3,1.75,2,SIL)],[dot(1.75,.2)]),56,45.4);
 rp('rtally',G([k.frame(4.4,15.4,.8,.7,1.6,BLK)],[rb(3,14,1,1.4,LAMP,.4)]),31,5.8+4);
 [['1',12.7,41.6,13,4,38.9],['2',-8.7,42.4,-8.4,-17.4,40.6]].forEach(([i,z,y,zs,zp,yp])=>{rp('lm'+i,slideH(6.6,3.4,-1.6),zs,42.2);rp('pw'+i,G([k.frame(4.6,6,.6,.6,.6,BLK)],[rb(3.4,4.8,.2,.4,DEEP,.02)],[rb(2.8,2,1.3,.4,BLK,.15),0,1]),zp,39.8);rp('xlr'+i,xf(),z,i=='1'?17.4:17.4,.1,{zoom:5});
  re(tx('LINE',1.5),zs+3.2,46.2,.15);re(tx('MIC',1.5),zs-2.8,46.2,.15);re(tx('+48V',1.5),zp,46.2,.15);re(tx('OFF',1.5),zp,35.2,.15)});
 rp('aout',xm(25.6,35,5),-31.8,23.6,.1,{zoom:5});
 re(tx('DC IN',1.7),25,4.6,.15);re(tx('DC OUT\n12V 1.5A',1.5),27,26.6,.15);re(tx('CH 1/3-AUDIO IN-CH 2/4',1.7),1.4,4.6,.15);re(tx('AUDIO\nOUT',1.6),-49.4,9,.15);re(tx('SDI OUT\n1\n(12G SDI)',1.5),-50.6,42,.15);re(tx('SDI OUT\n2',1.6),-50.6,20,.15);
 for(const y of [36.6,17])re(G([k.ring(7.6,6.8,.8,BLK)],[dot(6.8,.15)]),-63.4,y,.1);rp('sdi1',bnc(false,12),-63.4,36.6,-6.6);rp('sdi2',bnc(false,12),-63.4,17,-6.6);for(const [z,y] of [[-47,52.8],[52,54],[2.4,6.6+2]])re(screw(2,BLK,.5),z,y,.1);

 /* ================= grip side ================= */
 {/* raised panel in front of the doors, with the rim of the compartment */
  const zf=x=>CW(x)-7;M.add(skin([[91,204],[94,202],[95,201],[118,201],[121,203],[127,210]].map(([y,x0],i)=>{const e=[0,5,7,7,5,0][i];return [[x0-1,y,CW(x0)+.5],[x0+2.4,y,CW(x0)-e*.8],[x0+6,y,CW(x0)-e],[XCL(y)-2.4,y,CW(249)-e],[XCL(y)+.1,y,CW(249)-e*.8],[XCL(y)+.2,y,gin]]}),BODY,{lim:.7}));
  {const row=(x,i=0,X_=()=>x)=>{const w=CW(x),t=lerp(x,[[41,0],[177,1],[276,2]]),m=(a,b,c)=>t<1?mix(a,b,t):mix(b,c,t-1);return [[m(-55,-64,-68),m(82,82,79)],[w+i+m(1,1,2.2),m(86,86.5,86.5)],[w+i,90],[w+i,m(156,163,167)],[w+i+.6,m(157.6,164.6,168.6)],[m(-56.2,-61.6,-66.6)+i,CT(x)-3.8],[m(-54.2,-59.4,-64)+i,CT(x)-1.6],[m(-50.6,-56,-60)+i,CT(x)-.6],[-43.6,CT(x)]].map(([z,y])=>[X_(y),y,z])};
   const R=[row(39.6,2.4),row(40.2,1),row(41.4)];for(let i=1;i<=12;i++)R.push(row(41.4+194.6*i/12));R.push(row(254,0,y=>XCL(y)-.6),row(254,.8,XCL));M.add(skin(R,BODY,{lim:.955}));
   for(const [e,f] of [[R[0],0],[R[R.length-1],1]]){const c=[f?258:39.6,125,-50],P=[...e,[e[0][0],82,-44]];M.add(solid(P.flatMap((p,i)=>{const n=P[(i+1)%P.length];return f?[...p,...n,...c]:[...n,...p,...c]}),BODY,.9))}
  }
  const g=(o,x,y,z=gin,home=M)=>at(o,[x,y,z],NZ,Y,home),q=(id,o,x,y,z)=>part(id,g(o,x,y,z),{zoom:4.6});
  /* floor of the compartment and the hinge rail */
  g(k.ext(k.shape(rc([[-284,93],[-284,196,3],[-270,196,2],[-258,168],[-258,130],[-251.6,116],[-251.6,93]])),2.4,PLATE,.3),0,0,-60.8);
  M.add(at(rb(3,106,7,1,PLATE,.4),[285.4,146,-57],NZ));for(const y of [182,148,113])at(k.cyl(1.4,13,BLK),[287.4,y-6.5,-63.4],Y,X);
  q('usbhost',G([k.frame(9.4,17.6,1.4,.9,.6,BLK)],[k.frame(7,15,2.4,.5,.3,SIL)],[rb(5.8,14,.2,.2,DEEP,.02)],[rb(2,12,2,.2,WH,.05),-1.4],...[-4.5,-1.5,1.5,4.5].map(y=>[rect(.2,1,1.6,GOLD),-.3,y,.4])),272.4,183,-63.4);
  {const h=t.hdmi(15,6.4);h.rotation.z=PI/2;q('hdmi',G([k.frame(11,21,1.2,.9,.8,BLK)],[h,0,0,.3]),270.4,150,-63.4)}
  {const c=G([k.ring(11.6,9.8,3.2,SIL)],[k.cyl(9.8,.4,BLK)],[rect(11.6,8.4,.5,DEEP),0,-.6],[rect(5,2.4,.5,DEEP),0,4.4],[rb(5,8.6,4,1,SIL,.4),12.6]);for(let i=0;i<8;i++)add(c,rect(.5,2.6,.6,GOLD),(i-3.5)*1.05,-3.2,.4);q('lan',c,266.6,107.6,-63.4)}
  for(const [s,x,y] of [['USB2.0 HOST',273,170.6],['HDMI',270.4,137.4],['LAN',277,121.4]])g(tx(s,1.6),x,y,-63.5);
  /* the three doors, folded back */
  {const D=(p,m=PLATE)=>g(plate(p.map(([x,y,r])=>[-x,y,r]),2.2,m,.5),0,0,-61.4);D([[289,161.6],[289,201,1],[302,201,3],[312,196,3],[322,162,1]]);D([[289,129.6],[289,160.4],[322,160.4],[322,132,1]]);D([[289,92.4,1],[289,128.4],[322,130],[328,118,2],[328,95,2]]);for(const [x,y] of [[306,190],[306,146],[306,112]])g(k.ring(2,1.4,.5,BLK),x,y,-63.8);g(rb(5,9,1.6,.6,BLK,.3),322,107,-63.6)}
  /* rear cable holder on the slope */
  {const n=[0,.62,-.79],c=G([rb(24,12,1.6,1,BLK,.3)],[screw(2.2,SIL,.8),0,0,1.6],[rb(4,14,5.4,1,BLK,.6),-10.6],[rb(4,14,5.4,1,BLK,.6),10.6],[rb(6,14,1.4,.6,BLK,.3),-9.4,0,5],[rb(6,14,1.4,.6,BLK,.3),9.4,0,5]);c.rotation.z=.32;part('holder3',at(G([c]),[327,83,-69.6],n),{zoom:5})}
  /* louvres */
  for(let i=0;i<4;i++){const y=30+i*9.6;const s=G([rb(27,4.6,.4,2,DEEP,.05)],[rb(27.6,1,1.4,.4,PLATE,.2),0,-2.6]);for(const x of [-7,7])add(s,rb(.9,4.4,.8,.2,PLATE,.1),x);s.rotation.z=.3;g(G([s]),310,y,-79.7)}
  /* genlock and time code */
  g(G([rb(15,38,.8,6,PLATE,.2)]),278,56.6,-79.2);for(const y of [66.4,47])g(G([k.ring(7.4,6.6,.6,BLK)],[dot(6.6,.12)]),278,y,-80.1);part('genlock',g(bnc(false,10.4),278,66.4,-74.6),{zoom:4.6});part('tc',g(bnc(false,10.4),278,47,-74.6),{zoom:4.6});g(screw(1.8,SIL,.5),278,56.6,-80);g(tx('GENLOCK IN',1.6),278,77.4,-79.75);g(tx('TC IN/OUT',1.6),278,35.6,-79.75)
  /* screws */;for(const y of [197,82])at(well(3),[322,y,-58.1],NZ);for(const [x,y,z] of [[170,176,-64.9],[51,168.6,-57.4]])at(well(3.4),[x,y,z-.1],[0,.44,-.9])}

 /* ================= shoulder pad and underside ================= */
 {const p=[[76.6,3,2],[84,2,4],[92,8],[104,22,8],[186,22,10],[212,12,10],[226,3.4,3],[250.6,3.4],[251,11.4],[240,29],[227,43,8],[214,50.8,8],[116,50.8,10],[103,44.4,8],[92,34],[84,23],[77,15]];const s=add(M,plate(p,78,PAD,3),0,0,-38);M.add(s)}
 {const f=add(M,plate([[25.6,11.6],[27,2,3],[31,0,2],[69,0,3],[74.6,5,2],[74.6,11.6]],84,BLK,1),0,0,-38);/* the manual does not show this side: plain, with a text that says so */const g=G([rb(40,30,1,1.4,BLK,.2)],[k.text('Not confirmed: the manual\ndoes not show this side',{h:2.5,color:'#e9eceb'}),0,0,1.15]);part('tripod',at(g,[50,.6,4],[0,-1,0],Z),{n:[0,-1,.2],zoom:8})}
 return M};
