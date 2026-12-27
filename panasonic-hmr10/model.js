/* Panasonic AG-HMR10, 3D model. Scale: 1 unit = 14 mm, built in millimetres.
   Measured on the maker's brochure (page 5: photos from all six sides, with sizes) and on the drawings on pages 24 to 26 of the operating instructions.
   x to the right as you look at the screen, y up, z towards you; the middle of the body is the origin. Body 96 x 133 x 52.6 mm. */
window.HMR10_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,GOLD,skin,rc,plate,rb,rect,holed,G,tx,bnc,hdmi,lz,tube}=t,PI=Math.PI,W='#dfe3e3';
 const BODY=rough('#0e1013','body',{roughness:.62,metalness:.08,envMapIntensity:.4}),COV=rough('#0a0c0f','cover',{roughness:.55,metalness:.1,envMapIntensity:.4}),IN=mt('#070809',{roughness:.8,envMapIntensity:.25}),HOLE=mt('#020202',{roughness:1,envMapIntensity:0}),LINE=mt('#020303',{roughness:.9,envMapIntensity:.1}),CAP=mt('#4f5456',{roughness:.55,metalness:0,envMapIntensity:.4}),BEZ=mt('#050506',{roughness:.7,envMapIntensity:.2}),RED=mt('#7c0a07',{roughness:.45,metalness:0,envMapIntensity:.4}),RUB=mt('#101214',{roughness:.95,envMapIntensity:.2}),BAT=rough('#2a2828','battery',{roughness:.6,metalness:.15,envMapIntensity:.4}),NIC=mt('#4d463a',{metalness:.8,roughness:.35}),CHR=mt('#54585a',{metalness:.85,roughness:.3});
 const M=new T.Group;M.scale.setScalar(1/14);k.scene.add(M);const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),part=(id,o,p)=>k.part(id,o,p),mix=(a,b,u)=>a+(b-a)*u;
 const at=(L,v)=>{let i=1;while(i<L.length-1&&v>L[i][0])i++;const [a,x]=L[i-1],[b,y]=L[i];return mix(x,y,Math.max(0,Math.min(1,(v-a)/(b-a))))},rd=(r,d)=>d>=r?0:r-Math.sqrt(Math.max(0,r*r-(r-d)*(r-d)));
 const waist=y=>at([[-66.5,0],[-60,0],[-50,.4],[-30,1.3],[0,1.7],[30,1.5],[39,.8],[45,0],[66.5,0]],y),R0=5,RB=2.5;

 /* ---- rear body: horizontal slices ---- */
 const w=y=>48-waist(y)-rd(R0,66.5-y)-rd(RB,y+66.5),back=y=>-26.3+rd(6.5,66.5-y)+(y<-57.4?9.3*Math.pow((-57.4-y)/9.1,1.4):0),cut=y=>at([[-66.5,6],[-55,9.5],[26,9.8],[40,6.2],[57,5.6],[66.5,3.2]],y);
 const Y=[];for(let y=-66.5;y<=66.5;y+=1.9)Y.push(y);Y.push(66.5,66.42,66.2,65.8,65.2,64.4,63.4,62.2,61,-66.42,-66.2,-65.6,-64.8,-58);Y.sort((a,b)=>a-b);const YS=Y.filter((y,i)=>!i||y-Y[i-1]>.03);
 const sec=y=>{const a=w(y),b=back(y),c=cut(y);return rc([[a,13.1],[a,b+c*.92,4],[a-c,b,5],[-a+c,b,5],[-a,b+c*.92,4],[-a,13.1]],6)};
 put(skin(YS.map(y=>sec(y).map(([x,z])=>[x,y,z])),BODY,{lim:.8}));

 /* ---- front cover: slices from the seam to the face ---- */
 const ix=z=>at([[13.1,0],[24.3,1.3],[25.3,2],[26,2.8],[26.3,3.6]],z),it=z=>at([[13.1,0],[24.3,1.6],[25.3,2.3],[26,3.1],[26.3,4]],z),ib=z=>at([[24.3,0],[25.3,.4],[26,1.1],[26.3,2]],z);
 const ring=z=>{const top=66.5-it(z),bot=-66.5+ib(z),r=mix(R0,7.4,(z-13.1)/13.2),p=[],hw=y=>48-ix(z)-waist(y);for(let i=0;i<=6;i++){const a=PI/2*i/6;p.push([hw(bot)-RB+RB*Math.sin(a),bot+RB-RB*Math.cos(a)])}for(let i=1;i<40;i++){const y=mix(bot+RB,top-r,i/40);p.push([hw(y),y])}for(let i=0;i<=8;i++){const a=PI/2*i/8;p.push([hw(top)-r+r*Math.cos(a),top-r+r*Math.sin(a)])}return p.concat(p.slice().reverse().map(([x,y])=>[-x,y]))};
 const Z2=[24.3,24.8,25.3,25.7,26,26.2,26.3],face=ring(26.3);
 const seam=z=>at([[13.1,39],[16,36],[23.4,34.6],[23.9,33]],z),ZH=[13.1,14.5,16,18,21,23.4,23.9];
 for(const q of [1,-1])put(skin(ZH.map(z=>{const R=ring(z),h=R.slice(0,R.length/2);h.push([seam(z),h.at(-1)[1]]);return h.map(([x,y])=>[q*x,y,z])}),COV,{lim:.8}));put(skin([23.9,24.3].map(z=>ring(z).map(([x,y])=>[x,y,z])),COV,{lim:.8}));put(skin(Z2.map(z=>ring(z).map(([x,y])=>[x,y,z])),COV,{ring:true,lim:.8}));
 {const s=k.shape(face);put(k.mesh(new T.ShapeGeometry(s),COV),0,0,26.3)}
 for(const q of [1,-1])put(tube(Array.from({length:30},(_,i)=>{const y=-65+i*4.4;return [q*(48-waist(y)-(y>61.5?rd(R0,66.5-y):0)+.02),Math.min(y,62.5),13.1]}),.22,LINE,.2,60));
 const topZ=z=>66.5-(z>13.1?1.6*(z-13.1)/11.2:0);put(tube([[43,66.5,13.1],[38,topZ(13.1),13.1],[35.4,topZ(16),16],[34.6,topZ(23.4),23.4],[33,topZ(23.9),23.9],[-33,topZ(23.9),23.9],[-34.6,topZ(23.4),23.4],[-36,topZ(16),16],[-39,topZ(13.1),13.1],[-43,66.5,13.1]],.18,LINE,.05,160));
 for(const q of [1,-1])put(tube([[q*(48-.05),59.6,12.8],[q*47.95,59.6,-19]],.15,LINE,.1,8));put(tube([[42,59.6,-25.9],[20,59.6,-26.25],[-20,59.6,-26.25],[-42,59.6,-25.9]],.12,LINE,.1,20));

 /* ---- front: window, screen and buttons ---- */
 const F=new T.Group;F.position.z=26.3;M.add(F);const X=u=>(u-519)/10.45,V=v=>(740-v)/10.48,f=(o,u,v,z=.1)=>k.put(F,o,X(u),V(v),z);
 f(rb(84.3,69.3,.3,3.4,mt('#060708',{roughness:.22,metalness:.1,envMapIntensity:.5}),.1),522.5,598,-.05);f(rb(74.5,56.7,.1,.8,BEZ,0),523.5,625.5,.3);
 const scr=k.screen(70.9,53.9,1024,(c,a,b,s)=>HMR_LCD.draw(c,a,b,s.on===false?{off:1}:s.lcd||HMR10_SCREEN));part('lcd',f(G([scr]),523.5,625.5,.45),{zoom:9});
 f(k.frame(84.3,39.7,.12,.28,2.5,LINE),522.5,1179,0);
 f(tx('AG-HMR10',2.9,{color:W}),596,191,.1);
 const lab=(s,u,v,h=2.4,o={})=>f(tx(s,h*1.33,{color:W,...o}),u,v,.12);
 for(const [s,u,v] of [['POWER',201,998],['MENU',365,992],['T',462,1022],['W',455,1352],['ENTER',648,1090],['AUDIO MON/ADV',795,991],['−',738,1138],['+',859,1138],['REC/',116,1225],['PAUSE',124,1255],['SHIFT/',288,1230],['EXEC',281,1261],['MODE',750,1242],['USER',871,1242]])lab(s,u,v,s.length<2?2.8:/SHIFT|EXEC|REC|PAUSE|ENTER/.test(s)?2:2.3);
 const well=(r)=>lz([[r,0],[r,.25],[r-.35,.5],[r-.7,.35],[r-.85,.02],[.001,.02]],IN),round=(r,m)=>lz([[r,0],[r,1],[r-.18,1.35],[r-.5,1.5],[.001,1.56]],m);
 const ptn=(id,g,u,v,turn)=>part(id,f(g,u,v,.05),{zoom:5,press:[0,0,-.7],...turn});
 ptn('power',G([rb(11.4,11.4,.4,1.2,IN,.15)],[rb(7.8,7.8,1.5,.6,CAP,.25),0,0,.1]),200,1076.5);ptn('menu',G([well(5.2)],[round(3.35,CAP)]),363,1063);ptn('rec',G([well(4.7)],[round(3.35,RED)]),204,1310);ptn('shift',G([well(5.2)],[round(3.35,CAP)]),366,1307);
 const poly=(L,cu,cv)=>L.map(([u,v,r=.6])=>[(u-cu)/10.45,-(v-cv)/10.48,r]);
 f(plate(poly([[480,1010,1],[523,998,2],[566,1010,1],[582,1100,1.5],[692,1150,1.5],[708,1183,1],[692,1220,1.5],[592,1262,1.5],[560,1360,1],[523,1369,2],[486,1360,1],[472,1262,1.5],[352,1220,1.5],[338,1183,1],[352,1150,1.5],[462,1105,1.5]],523,1183),.35,IN,.1),523,1183,0);
 const sym=s=>{const g=new T.Group,C=mt('#141617',{roughness:.8}),tri=(x,q,h=1.5)=>k.put(g,k.ext(k.shape([[x-q*h*.6,h*.7],[x+q*h*.6,0],[x-q*h*.6,-h*.7]]),.06,C,0),0,0,0),b=(x,W,H)=>k.put(g,rect(W,H,.06,C),x,0,0);if(s=='p'){tri(-1.4,1);b(.4,.4,1.9);b(1.3,.4,1.9)}else if(s=='s')b(0,1.7,1.7);else{const q=s=='f'?1:-1;tri(-.9,q);tri(.9,q)}return g};
 for(const [id,L,cu,cv,s] of [['up',[[500,1016],[546,1016],[568,1096],[479,1096]],523,1058,'p'],['down',[[479,1271],[568,1271],[546,1352],[500,1352]],523,1309,'s'],['left',[[355,1170],[435,1139],[435,1227],[355,1197]],401,1183,'r'],['right',[[691,1170],[611,1139],[611,1227],[691,1197]],645,1183,'f']])ptn(id,G([plate(poly(L,cu,cv),1.4,CAP,.2),0,0,.2],[sym(s),0,0,1.72]),cu,cv);
 ptn('enter',G([rb(7.8,7.8,1.4,.6,CAP,.25),0,0,.2]),523,1183.5);
 const pill=(u,v,a,b,mark)=>{f(rb(23.5,8.6,.4,4.2,IN,.15),(a[0]+b[0])/2,v,0);[[a,-1],[b,1]].forEach(([p,q])=>{const m=(p[1]+p[2])/2,W2=(p[2]-p[1])/10.45/2,sh=q<0?[[-W2,2.55,2.5],[W2,2.55,.4],[W2,-2.55,.4],[-W2,-2.55,2.5]]:[[-W2,2.55,.4],[W2,2.55,2.5],[W2,-2.55,2.5],[-W2,-2.55,.4]],g=G([plate(sh,1.4,CAP,.2),0,0,.2]);if(q>0)k.put(g,k.ring(1,.75,.05,mt('#5a5f61')),0,0,1.75);ptn(p[0],g,m,v)})};
 pill(796,1062,['am',689,775],['ap',815,902]);pill(790,1307.5,['mode',683,769],['user',810,896]);
 const LMP=(c)=>{const m=mt(c,{roughness:.3,metalness:0,emissive:'#000000'});return m},pl=LMP('#123018'),tl=LMP('#3a0c0a'),cl=LMP('#3a2208');
 part('plamp',f(lz([[1.15,0],[1.1,.3],[.001,.45]],pl),115,1046,0),{zoom:4});part('tally',f(lz([[1.15,0],[1.1,.3],[.001,.45]],tl),176,1227,0),{zoom:4});

 /* ---- top: battery compartment, release button, camera connector ---- */
 const U=new T.Group;U.position.y=66.5;U.rotation.x=-PI/2;M.add(U);/* local x = x, local y = -z, local z = up */
 const u=(o,x,z,h=0)=>k.put(U,o,x,-z,h),n0=[0,-.28,.96];
 {const out=[...sec(66.5).map(([x,z])=>[x,-z]),[-17,-13.1],[-17,-9.2],[-30.7,-9.2],[-34.5,-8.18,1],[-37.28,-5.4,1],[-38.3,-1.6,1],[-37.28,2.2,1],[-34.5,4.98,1],[-30.7,6],[-17,6],[-17,18.2,1],[30.5,18.2,1],[30.5,14.7],[40.3,14.7,2],[40.3,-6,2],[30.5,-6],[30.5,-13.1]];
  const H=[[40.6,9.1],[-41,9.1],[39.8,-16.6],[-39.8,-16.6]].map(([x,z])=>Array.from({length:18},(_,i)=>[x+2*Math.cos(i/18*2*PI),-z+2*Math.sin(i/18*2*PI)]));
  u(holed(out,H,3.2,BODY),0,0,-3.2);
  {const f=holed([[39,0],[36,-2.9],[34.6,-10.3],[33,-10.8],[-33,-10.8],[-34.6,-10.3],[-36,-2.9],[-39,0],[-17,0],[-17,-7.5],[30.5,-7.5],[30.5,0]],[],2.4,BODY);const g=G([f,0,0,-2.4]);g.rotation.x=Math.atan(1.6/11.2);u(g,0,13.1)}
  for(const [x,z] of [[40.6,9.1],[-41,9.1],[39.8,-16.6],[-39.8,-16.6]]){u(k.ring(2.15,1.98,12,IN),x,z,-12);u(k.cyl(2,.1,HOLE),x,z,-12);u(k.cyl(1.6,1,mt('#3c3f41',{metalness:.6,roughness:.5}),{seg:20}),x,z,-11.9)}
  /* strip of the front cover between the seam and the front */
  /* walls and floors */
  for(const [x,z,W2,D2] of [[6.75,20.7,47.5,.3],[6.75,-18.3,47.5,.3],[30.6,1.2,.3,38.8]])u(rect(W2,D2,21.4,IN),x,z,-11.2);u(rect(.3,38.8,16,IN),-17.1,1.2,-14.2);
  u(rect(10,20.9,.2,COV),35.5,-4.3,-3.3);u(rect(22,15.4,.2,IN),-28,1.6,-6.2);for(const z of [9.3,-6.1])u(rect(14,.2,3,IN),-24,z,-4.7);
  const cs=new T.Group;for(let i=0;i<4;i++)k.put(cs,rect(.5,1,9,GOLD),0,(i-1.5)*2.4,0);u(cs,-16.7,1.6,-15)}
 part('bay',u(G([rect(47.5,38.8,.2,IN)]),6.75,1.2,-22),{n:n0,zoom:8});
 part('push',u(G([rb(5.4,8.4,1.6,1,COV,.4)]),34.1,-8.1,-3),{n:n0,zoom:5,press:[0,0,-1]});u(tx('PUSH',2.4*1.25,{color:'#8f9597'}),35.4,3.1,-3);
 {const g=G([k.ring(7.4,6.6,6.6,BODY)],[k.ring(6.6,5.6,7,CHR)],[k.cyl(5.6,3,IN)]);const pins=[];for(const [y,L] of [[3.4,[0]],[2.3,[-2.3,-.8,.8,2.3].map(x=>x)],[.8,[-3.2,-1.6,0,1.6,3.2]],[-.8,[-3.2,-1.6,0,1.6,3.2]],[-2.3,[-2.3,-.8,.8,2.3]],[-3.4,[0]]])for(const x of L)pins.push([x,y]);for(const [x,y] of pins)k.put(g,k.cyl(.32,.15,GOLD,{seg:10}),x,y,3);part('camera',u(g,-30.7,1.6,-6),{n:n0,zoom:5})}
 {const e=tx('CAMERA',2.4*1.33,{color:W});u(e,-30.5,14.2,.05);e.rotation.x=.14};u(k.ext(k.shape([[-1.1,.7],[1.1,.7],[0,-.9]]),.05,W,0),-30.7,11,.03);
 part('camcap',u(G([rb(6.5,13,2,3,RUB,.4),0,0,-.4],[k.cyl(7.5,2.6,RUB,{top:7.2}),-.1,10.2,-.4],[k.ring(5.6,5.2,.3,RUB),-.1,10.2,2.1],[rb(5,2.4,2.2,.6,RUB,.3),-.1,17.6,-.3]),-30.7,-17.6),{n:n0,zoom:6});
 {const b=G([k.rbox(41,36,46,1.6,BAT,.8)]);k.put(b,rect(.4,36.3,46,mt('#141313')),4,0,.2);k.put(b,rect(26,.25,.1,mt('#3a3838')),5,-7,46.7);k.put(b,k.ext(k.shape([[1.2,1.1],[1.2,-1.1],[-1.2,0]]),.06,mt('#141313'),0),-12,-3,46.65);b.position.z=0;part('battery',u(b,4.4,.4,-21.8),{n:n0,zoom:10});k.extra('nobat',b,true)}

 /* ---- bottom: terminals behind the rubber covers ---- */
 const B=new T.Group;B.position.y=-66.5;B.rotation.x=PI/2;M.add(B);/* local x = x, local y = z, local z = down */
 const b=(o,x,z,h=0)=>k.put(B,o,x,z,h),nb=[0,.3,.95],DP=3.4;
 {const a=sec(-66.5),out=[...a.slice(0,1),...a.slice(1,-1),a.at(-1),[-43.9,24.35],[43.9,24.35]],op=[[-42.4,24.1,1],[42.4,24.1,1],[42.7,14.4,1],[42,-12.4,1.5],[-42.2,-12.4,1.5],[-42.7,14.4,1]];
  b(holed(out,[op],1.4,BODY),0,0,-1.4);b(k.ext(k.shape(rc(op)),.2,COV,0),0,0,-20);
  const lobe=[];for(let i=0;i<=20;i++){const q=PI/2+PI*i/20;lobe.push([-27.9+9*Math.cos(q),-3.6+9*Math.sin(q)])}lobe.push([-22,-12],[-17.4,-12]);for(let i=0;i<=20;i++){const q=-PI/2+PI*i/20;lobe.push([-11.5+9*Math.cos(q),-3.6+9*Math.sin(q)])}lobe.push([-17.4,4.8],[-22,4.8]);
  const L2=lobe.map(([x,y])=>[x,Math.max(y,-12.2)]);b(holed(op,[L2],2,rough('#0b0d10','top',{roughness:.65,metalness:.05,envMapIntensity:.35})),0,0,-DP-2);
  const wall=(P,h0,h1,m)=>skin([P.map(([x,y])=>[x,y,h0]),P.map(([x,y])=>[x,y,h1])],m,{ring:true});b(wall(rc(op),-DP-.1,-.2,IN),0,0);b(wall(L2,-15,-DP-1,IN),0,0);b(k.mesh(new T.ShapeGeometry(k.shape(L2)),IN),0,0,-15)}
 const lb=(s,x,z,h=2.1)=>b(tx(s,h*1.33,{color:W}),x,z,-DP+.08);lb('HEADPHONES',8.1,16.2);lb('MIC IN',22.9,11.4);lb('REMOTE',35.2,16.1);lb('USB 2.0',8.6,-.3);lb('HDMI',28.6,.2,1.8);lb('HD SDI',-19.7,13.4);lb('IN',-27.9,8.9);lb('OUT',-11.8,8.9);
 for(const q of [-1,1]){b(rect(3.4,.25,.03,W),-19.7+q*6.9,13.4,-DP+.05);b(rect(.25,1.6,.03,W),-19.7+q*8.6,12.7,-DP+.05)}
 const BN=()=>{const g=bnc(false,12);g.traverse(o=>{if(o.isMesh&&o.material.metalness>.6&&o.material.color.r>.5)o.material=NIC});return g};part('sdiin',b(BN(),-27.9,-3.6,-14.9),{n:nb,zoom:6});part('sdiout',b(BN(),-11.5,-3.6,-14.9),{n:nb,zoom:6});
 const JK=(r,m,h)=>G([lz([[r,0],[r,h],[r-.4,h+.4],[r*.52,h+.2],[r*.5,h-.4],[r*.5,.1],[.001,.1]],m)]);
 part('hp',b(G([k.ring(4.1,3.6,.5,CHR)],[JK(3.6,CHR,2)]),9,8.6,-DP),{n:nb,zoom:5});part('mic',b(JK(3.3,IN,1.2),22.9,6,-DP),{n:nb,zoom:5});part('remote',b(JK(3,IN,1.4),36.5,10.3,-DP),{n:nb,zoom:5});
 {const o=[[-3.8,1.7,.3],[3.8,1.7,.3],[3.8,.2,.4],[2.9,-1.7,.4],[-2.9,-1.7,.4],[-3.8,.2,.4]];part('usb',b(G([holed(o,[o.map(([x,y,r])=>[x*.88,y*.78,r])],1,CHR)],[rect(6.4,2.6,.1,DEEP)],[rect(4.6,.7,.8,IN)]),8.5,-6.2,-DP),{n:nb,zoom:5})}
 part('hdmi',b(G([hdmi(14,4.6)]),28.6,-5,-DP),{n:nb,zoom:5});
 const sc=(r=1.5)=>G([k.ring(r+.5,r,.12,LINE)],[lz([[r,0],[r-.2,.35],[.001,.4]],mt('#1c1e20',{metalness:.5,roughness:.5}))],[rect(r*1.2,.35,.42,LINE)],[rect(.35,r*1.2,.42,LINE)]);
 for(const [x,z] of [[-39.5,9.6],[-38.5,-10],[26,19.6],[39.9,-4.5],[16.2,-4.8]])b(sc(1.5),x,z,-DP);for(const [x,z] of [[-2.6,10.5],[16,0],[37.6,3]])b(G([k.ring(2,1.6,.15,LINE)],[k.cyl(1.6,.05,HOLE)]),x,z,-DP);b(rect(1.5,8,.06,HOLE),-38.5,-1.2,-DP);
 /* the two rubber covers, closed */
 {const c=new T.Group;k.put(c,plate([[-42,5.6,1.5],[-4,5.6,1.5],[-4,-11.8,1.5],[-41.6,-11.8,1.5]],2.6,RUB,.4),0,0,0);k.put(c,plate([[-2.7,13.8,1.5],[41.6,13.8,1.5],[41.6,-11.8,1.5],[-2.7,-11.8,1.5]],2.6,RUB,.4),0,0,0);k.put(c,plate([[-10.6,13.6,3.2],[-3,13.6,.2],[-3,6.8,.2],[-10.6,6.8,3.2]],2.4,RUB,.4),0,0,0);for(const x of [-9.3,37])k.put(c,rb(8.8,3,3.6,1,RUB,.4),x,-11.8,.2);part('cover',b(c,0,0,-DP+.3),{n:nb,zoom:10,at:[8,0,3]});k.extra('covers',c)}

 /* ---- sides ---- */
 const side=q=>{const g=new T.Group;g.rotation.y=q*PI/2;M.add(g);return (o,z,y,h=0)=>k.put(g,o,-q*z,y,48-waist(y)+h)},R=side(1),L=side(-1);
 const boss=()=>G([lz([[5,-.3],[4.9,.1],[4.4,.45],[3.7,.5],[3.3,.15],[2,.05],[1.55,-.1],[1.5,-.2]],BODY)],[k.cyl(1.5,.1,HOLE),0,0,-.15],[k.ring(1.75,1.5,.3,mt('#3a3d3f',{metalness:.7,roughness:.4})),0,0,-.1]),sd=()=>G([k.ring(2.7,2.3,.2,LINE),0,0,-.05],[sc(1.6),0,0,-.1]);
 const ridge=()=>{const s=skin([[-1,0],[-.1,.75],[.1,.75],[1,0]].map(([x,z])=>[[0,30.2],[x*.6,24],[x,0],[x*.6,-24],[0,-30.2]].map(([a,y],i)=>[i%4?a:0,y,i%4?z*(i==2?1:.8):0])),BODY,{lim:.5});return s};
 for(const [s,z1,z2] of [[R,-2.3,-4.8],[L,-2.3,-4.8]]){part('m3',s(boss(),z1,36.3),{n:[0,0,1],zoom:6});part('m3',s(boss(),z2,-54.5),{n:[0,0,1],zoom:6})}
 for(const [z,y] of [[7,32.7],[7.4,-48.5]])L(sd(),z,y);for(const [z,y] of [[9.3,33],[9.3,-48]])R(sd(),z,y);L(ridge(),3.1,-7.2);
 {const g=new T.Group,C=[-4.2,-1.6,.95,6.1,8.7];for(let r=0;r<6;r++)C.forEach((z,i)=>{if((r==0||r==5)&&(i==0||i==4))return;k.put(g,k.cyl(.8,.08,HOLE,{seg:16}),z-2.2,17.9-11.6-2.52*r,0)});part('speaker',L(g,2.2,-17.9,.06),{n:[0,0,1],zoom:6})}
 /* card panel: a flat plate in the waist, with the lamp and the cover */
 {const g=new T.Group;g.rotation.y=PI/2;M.add(g);const r=(o,z,y,h=0)=>k.put(g,o,-z,y,47.1+h);const P=[[-13.2,25.3,.2],[16,25.3,3],[16,-40.1,3],[-13.2,-40.1,.2]];r(plate(P,3,BODY,.1),0,0,-2.95);r(tube([[-13.2,25.4,0],[14,25.4,0],[16,23.4,0],[16.1,-38,0],[14,-40.2,0],[-13.2,-40.2,0]],.2,LINE,.05,80),0,0,.05);
  for(const [z,y] of [[9.1,17.2],[8.2,-31.3]])r(sd(),z,y,.1);r(ridge(),5.3,-7.2);part('clamp',r(G([k.ring(1.6,1.2,.2,IN)],[lz([[1.2,0],[1.1,.2],[.001,.3]],cl)]),-.45,16.4,.05),{n:[0,0,1],zoom:4});
  const c=G([rb(17.2,42,1.1,1.6,COV,.3)],[k.frame(17.8,42.6,.1,.3,1.8,LINE),0,0,0],[rb(3,16.6,2.2,1,COV,.4),-9.6,5.5,0]);{const e=tx('SD CARD',2.6,{color:'#23272a'});e.rotation.z=-PI/2;k.put(c,e,1,0,1.45)}part('sdcover',r(c,-6.1,-9,.1),{n:[0,0,1],zoom:7});k.extra('card',c,true);
  /* cover open: slot, card edge and the lock switch, drawn on page 26 */
  const Q=(p,v)=>[-(5.3-(p-1254)/10.86),25.3-(v-155)/10.86],o=new T.Group,[x0,y0]=Q(1270,305),[x1,y1]=Q(1428,635),cx=(x0+x1)/2,cy=(y0+y1)/2;k.put(o,rb(x1-x0+.4,y0-y1+.4,.15,1,IN,0),cx,cy,0);k.put(o,rect(3.4,24.5,.25,mt('#15181a')),x0+3.6,cy+1,.1);k.put(o,rect(2.2,29,.5,mt('#2b2f31',{metalness:.4})),x0+7.5,cy,.1);k.put(o,rect(.4,29,.55,LINE),x0+7.5,cy,.12);
  const [kx,ky]=Q(1327,693);k.put(o,plate([[-4.6,4.6,.2],[4,4.6,.2],[4,-5.8,4],[-4.6,-5.8,4]],.15,COV,0),kx+.2,ky,0);part('lock',k.put(o,G([rb(2.3,5.2,.5,1.1,LINE,0)],[rb(2,2.6,1.3,1,mt('#3a3e40'),.2),0,1.2,.1]),kx,ky,.1),{n:[0,0,1],zoom:5});{const e=tx('◄ OPEN',2.9,{color:W}),[a,c2]=Q(1397,690);e.rotation.z=PI/2;k.put(o,e,a,c2,.2)}
  part('slot',k.put(o,rect(3,24,.06,mt('#0b0c0d')),x0+3.6,cy+1,.3),{n:[0,0,1],zoom:6});r(o,0,0,.15);k.extra('card',o)}

 /* ---- rear ---- */
 const K=new T.Group;K.rotation.y=PI;K.position.z=-26.3;M.add(K);
 for(const [a,h,l,r] of [[28,48.4,-48,3],[25.7,46.4,-46,2.4]]){const pts=rc([[-a,l+1.6,r],[-a,h-1.6,r],[-a*.55,h],[a*.55,h],[a,h-1.6,r],[a,l+1.6,r],[a*.55,l],[-a*.55,l]],5).map(([x,y])=>[x,y,0]);pts.push(pts[0]);k.put(K,tube(pts,.3,LINE,.02,260),0,0,.02)}
 const dome=(r,h)=>lz(Array.from({length:12},(_,i)=>{const a=PI/2*i/11;return [Math.max(.001,r*Math.cos(a)),h*Math.sin(a)]}),RUB);
 for(const q of [-1,1]){part('stop',k.put(K,G([dome(5,4)]),q*35.3,53.5,-.3),{n:[0,0,1],zoom:8});part('stop',k.put(K,G([lz([[7.1,-3],[7,.3],[6.4,.8],[5.75,.85]],BODY)],[dome(5.75,3.2),0,0,.8]),q*35.8,-53.8,-.2),{n:[0,0,1],zoom:8})}

 const glow=(m,on,c,off)=>{m.color.set(on?c:off).convertSRGBToLinear();m.emissive.set(on?c:'#000000').convertSRGBToLinear();m.emissiveIntensity=on?.7:1};
 k.screens.push(s=>{const on=s.on!==false;glow(pl,on,'#2fe04a','#123018');glow(tl,on&&s.rec,'#ff1a10','#3a0c0a');glow(cl,on&&s.card!==false,'#ff8a10','#3a2208')});for(const g of k.screens.slice(-1))g({});
};
window.HMR10_SCREEN={ov:[['TC 00:00:00.00',14,24,'left'],['SDI',330,24,'center'],['▯ 112 min',14,56,'left'],['120 min',626,24,'right'],['PAUSE',330,56,'center','#8dff8d'],['PH 1080',18,122,'left',,1],['60',18,158,'left',,1],['ALC',18,230,'left',,1]],lv:8};
