/* Panasonic AW-UE160, 3D model.
   Scale: 1 unit = 28 mm. Everything is built in millimetres inside one group that is scaled by 1/28.
   Measured on the maker's dimension drawing (AW-UE160_cad.pdf, 7.874 px per mm at 400 dpi): 213 x 277 x 240 mm.
   x to the right as seen from the front, y up from the underside, z towards the lens. The pan axis is x = 0, z = 0; the lens axis is y = 219.7. */
window.UE160_BUILD=(k,model)=>{
 const white=model=='white',{T,mt,BODY,PANEL,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,MILK,RUB,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,hdmi,rj,arcTx,lz}=PAN_TOOLS(k,white);
 const PI=Math.PI,Y0=219.7,M=new T.Group;M.scale.setScalar(1/28);M.position.set(0,-4.95,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),hyp=(r,x)=>Math.sqrt(Math.max(0,r*r-x*x)),SM=mt(white?'#7f8686':'#050506'),line=(p,r=.22)=>put(tube(p,r,SM,.5,48));

 /* ================= pedestal ================= */
 const rad=y=>91.3-(y-1.5)*.0353;
 put(lathe([[89.8,0],[91.3,1.5],[rad(80.4),80.4],[87.9,81],[84,81]],BODY,-PI/2,PI/2));
 put(lathe([[rad(60)-.6,60],[rad(74)-.1,74],[rad(80.4),80.4],[87.9,81],[84,81]],BODY,PI/2,PI*1.5));
 put(lathe([[84.5,78],[84.5,86]],DEEP));
 /* side walls: straight at the front, curved inwards at the top towards the rear */
 const HR=[[0,89.8],[1.5,91.3],[10,90.6],[25,88.7],[40,86.2],[55,83],[66,80.4]],wx=(y,f)=>mix(y<1.5?mix(89.8,91.3,y/1.5):rad(y),lerp(y,HR),f**1.6),zw=y=>lerp(y,[[0,-139.3],[20,-137.6],[50,-136.4],[66,-136],[69.5,-135.6]]),edge=z=>mix(88.7,80,Math.max(0,-z/136)**1.25);
 const YS=[0,1.5,10,20,30,40,50,58,66];
 for(const s of [1,-1]){const rows=[];for(let i=0;i<=28;i++){const f=i/28;rows.push([...YS.map(y=>[s*wx(y,f),y,f*zw(y)]),[s*edge(f*zw(69.5)),69.4,f*zw(69.5)]])}
  put(skin(rows,BODY,{lim:.86,flip:s<0}));
  /* rear edge of the wall and its inner side */
  const o=[...YS,69].map(y=>[s*wx(Math.min(y,66),1),y,zw(y)]),n=o.map(([x,y,z])=>[x-s*2.6,y,z-1.2]),q=o.map(([x,y])=>[x-s*3.4,y,-127]);put(skin([o,n,q],BODY,{lim:.8,flip:s<0}));
  /* seam between front shell and rear part */
  line([[s*(rad(2)+.02),2,1.4],[s*(rad(40)+.02),40,1.4],[s*(rad(80)+.02),80,1.4]],.45);
  line(Array.from({length:12},(_,i)=>{const f=.02+i/11*.97;return [s*(wx(66,f)+.03),66,f*-136]}),.16)}
 /* the hood over the connectors, with a fillet up to the turning part */
 const zr=x=>-146.4+10.4*(x/80)**2,hy=(x,z)=>{const e=edge(z),c=mix(77.3,75.6,Math.max(0,Math.min(1,(-z-88)/58))),b=69.4+(c-69.4)*Math.max(0,1-(x/e)**2),d=Math.hypot(x,z)-88.4;return b+(81-b)*Math.exp(-Math.max(0,d)/2.6)};
 {const rows=[];for(let j=0;j<=30;j++){const t=(j/30)**1.9,row=[];for(let i=0;i<=60;i++){const s=i/30-1,a=s*(PI/2-.02),x=mix(88.45*Math.sin(a),80*s,t),z=mix(-88.45*Math.cos(a),zr(80*s)+1.4,t);row.push([x,hy(x,z),z])}rows.push(row)}
  const L=rows.at(-1);rows.push(L.map(([x,y,z])=>[x,y-.9,z-1.4]));put(skin(rows,BODY,{lim:.86,flip:true}));
  const lip=L.map(([x,y,z])=>[x,y-.9,z-1.4]),low=lip.map(([x,y,z])=>[x*.985,y-2.4,z+.2]);put(skin([lip,low,low.map(([x,y])=>[x*.99,y-.3,-127])],BODY,{lim:.8,flip:true}))}
 /* infrared sensor on the hood */
 k.part('sensor2',put((()=>{const o=G([rb(18.4,6.6,.6,2.4,GLOSS,.15)]);o.rotation.x=-PI/2+.02;return o})(),0,76.6,-113.4),{zoom:7,n:[0,1,-.35]});
 /* ventilation openings, ten rows on both sides */
 for(const s of [1,-1]){const g=new T.Group;for(let i=0;i<10;i++){const y=54.7-i*5.25;for(const [a,b] of [[-51.7,-76],[-78.2,-102.6]]){const f=(a+b)/2/zw(y),x=wx(y,-f*-1),w=a-b,q=G([rect(w,3.7,.12,DEEP)],[rect(w-.6,.7,.16,white?'#b9bfbf':'#2b2d31'),0,-1.4]);q.rotation.y=s*PI/2+Math.atan2(wx(y,b/zw(y))-wx(y,a/zw(y)),w)*(s>0?1:-1)*-1;q.rotation.order='YXZ';k.put(g,q,s*(x+.05),y,(a+b)/2)}}k.part('vent',put(g),{zoom:9,n:[s,.05,-.15]})}
 /* dark window round the front with the lamp */
 {const w=(r0,h,z0,m)=>{const a0=Math.asin(z0/89.9),rows=[];for(let i=0;i<=80;i++){const a=mix(a0,PI-a0,i/80),e=Math.min(a-a0,PI-a0-a)*89.9,d=e<2?2-Math.sqrt(Math.max(0,4-(2-e)**2)):0;rows.push([-1,1].map(q=>{const y=43.7+q*(h/2-d),r=rad(y)+r0;return [Math.cos(a)*r,y,Math.sin(a)*r]}))}return skin(rows,m,{flip:true})};
  put(w(.05,12.6,30,mt(white?'#9aa0a0':'#050506')));k.part('window',put(w(.14,11.2,30.8,GLOSS)),{at:[34,43,84],zoom:8});
  const onr=(o,x,y)=>{const a=Math.asin(x/90),r=rad(y)+.35,g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
  onr(tx('POWER',2.5),-8.6,45.3);onr(tx('STANDBY',2.5),9.8,45.3);k.part('lamp',onr(rb(10.4,1.9,.5,.9,'#2fbf5a',.1),0,41.7),{zoom:5})}

 /* ================= underside ================= */
 {const O=[];for(let i=0;i<=60;i++){const a=PI*i/60;O.push([Math.cos(a)*88.8,Math.sin(a)*88.8])}O.push([-88.8,-126],[88.8,-126]);const u=k.face(M,'bottom',0,.1,0),pc=(o,z,x,h=0)=>k.put(u,o,x,z,h);
  k.put(u,k.ext(k.shape(O),.4,PANEL,0),0,0,-.4);
  put(skin([[89.8,0],[88.6,0],[88.6,1]].map(([r,y])=>Array.from({length:61},(_,i)=>{const a=PI*i/60;return [Math.cos(a)*r,y,Math.sin(a)*r]})),BODY));for(const s of [1,-1])put(k.box(2.6,.6,139,BODY),s*88.6,.4,-69.5);
  for(const [z,x] of [[59,50],[59,-50],[-115,70],[-115,-70]])pc(G([k.cyl(10,2.8,RUB,{top:9.6})],[k.cyl(4,.05,DEEP),0,0,2.8],[screw(3.3,SIL,.3),0,0,2.7]),z,x);
  for(const [z,x] of [[60,0],[-30,52],[-30,-52]])pc(G([k.ring(8,4.3,.12,'#2b2d30')],[screw(3.6,SIL,.8)]),z,x);
  for(const [z,x] of [[48,66],[48,-66],[-34,82],[-34,-82]])pc(G([k.ring(6.6,3.8,.12,'#2b2d30')],[screw(2.9,SIL,.8)]),z,x);
  for(const [z,x] of [[32,77.5],[32,-77.5],[-73,84],[-73,-84]])pc(G([k.ring(2.1,1.35,.3,STEEL)],[k.cyl(1.35,.05,DEEP)]),z,x);
  for(const z of [25.4,-25.4])k.part('tripod',pc(G([k.ring(4.4,3.17,.35,STEEL)],[k.ring(3.17,2.75,.1,'#5d6365')],[k.cyl(2.75,.04,DEEP)]),z,0),{zoom:7});
  for(const [z,r] of [[81,1.7],[45,1.3],[-115,1.7]])pc(k.cyl(r,.08,DEEP),z,0);
  /* curved openings for the hooks of the bracket */
  const arc=(r0,r1,a0,a1)=>{const s=new T.Shape,m=x=>x*PI/180;s.absarc(0,0,r1,m(a0),m(a1),false);s.absarc(0,0,r0,m(a1),m(a0),true);return k.mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false,curveSegments:16}),DEEP)};
  for(const [a,b] of [[-4,28],[116,148],[-122,-90]]){const o=arc(58.6,66.4,a,b);k.put(u,o,0,0,.02)}
  /* two deep pockets that take the springs of the bracket */
  for(const s of [1,-1]){const P=[[s*46.5,s*14,4],[s*24,s*14,4],[s*18.6,s*-20,5],[s*39.5,s*-27.5,5],[s*46.5,s*-4,6]];pc(k.ext(k.shape(rc(P)),.1,'#0c0d0f',0),0,0,.02);pc(rect(9.8,5.6,.12,'#2b2d30'),s*7,s*35.5,.12)
   pc(k.ext(k.shape(rc([[s*40.5,0],[s*30.5,0],[s*26,s*-17,2],[s*33,s*-22.5,3],[s*39,s*-10,4]])),.12,DEEP,0),0,0,.13)}
  /* label field: the drawing shows an empty rectangle */
  pc(rb(60,29,.1,1.6,white?'#e9ecec':'#2f3236',0),-97.5,-14,.02);
  /* well and holder of the drop-prevention wire */
  const W=G([rb(26,22,.1,9,'#0c0d0f',0)],[rect(29.5,3.6,2.4,STEEL),0,-11.2,.2],[rb(9,15,1,2,STEEL),0,0,.2],[screw(3.2,SIL,1.3),0,2.4,1.2]);k.part('wire',pc(W,-106.5,29),{zoom:7});
  const wire=[[29,.8,-108],[29,.9,-124],[28.7,3,-138],[28.7,3,-170],[28.7,2.8,-190]];
  k.part('wire',put(G([tube(wire,.6,STEEL)],[(()=>{const c=k.cyl(1.5,12,STEEL);return c})(),28.7,2.8,-186],[k.cyl(1.5,11,STEEL),28.7,2.8,-206],[tube([[28.7,2.8,-205],[28.7,1,-211],[28.7,-1.2,-218],[28.7,0,-222],[28.7,3,-223.5],[28.7,6,-222],[28.7,7,-218],[28.7,4.6,-211],[28.7,2.8,-205]],.6,STEEL,.5)])),{zoom:9,at:[28.7,3,-180]});
  /* tab with the hole for the securing screw */
  const tb=rc([[73,-127],[57.5,-127],[60.5,-143.5,5],[65,-148.5,5],[69.8,-143.5,5]]),sh=k.shape(tb),h=new T.Path;h.absarc(65,-143.8,1.8,0,PI*2);sh.holes.push(h);k.part('m3',k.put(u,k.mesh(new T.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false,curveSegments:20}),STEEL),0,0,-1.8),{zoom:6})}

 /* ================= rear panel ================= */
 {const f=k.face(M,'right',0,0,-127),at=(o,x,y,z=0)=>k.put(f,o,-x,y,z),lab=(s,x,y,h=2.05,o)=>at(tx(s,h,o),x,y,.25);
  const top=[];for(let i=0;i<=24;i++){const x=mix(77.6,-77.6,i/24);top.push([-x,72.4-5.9*(x/77.6)**2])}
  const cut=[[-40,0],[-34,7.4],[-23,7.4],[-16.8,0]];k.put(f,plate([[-88,.6],...cut,[88,.6],[87,18],[84.6,35],[81.5,51],[77.6,66.5],...top.reverse()],1,PANEL,0),0,0,-1);
  k.put(f,rect(22,7,.1,DEEP),-28.4,3.4,-6);
  k.part('lan',at(rj(18,15,1),65.5,48),{zoom:7});lab('LAN',65.5,60);lab('LINK',70.4,57.4);lab('ACT',60.2,57.4);
  /* 4-pin power connector */
  {const g=G([rb(23,24.5,1.6,1.4,'#1a1b1e',.3)],[k.ring(9.3,7.9,3,'#26282a'),0,-.2,1.2],[k.cyl(7.9,.2,DEEP),0,-.2,1.5],[screw(2.4,SIL,.6),7.9,9,1.6],[screw(2.4,SIL,.6),-8,-9.2,1.6],[rect(8.4,2.2,.4,'#0b0c0d'),0,-11,1.6]);for(const [x,y] of [[-4,0],[-1.9,-3.7],[2.2,-3],[4.2,1]])k.put(g,k.cyl(1.05,5,SIL),x,y,1.6);k.part('dc',at(g,65.2,22.2),{zoom:7})}
  lab('12 V  ⎓  IN',65.3,37.2);
  for(const [n,x] of [['1',41.2],['2',17.2]]){const g=G([k.cyl(11.6,2.2,'#232529')],[k.ring(9.6,8.1,3.2,'#2d3034'),0,0,0],[k.cyl(8.1,.3,'#0a0b0c'),0,0,2.2],[k.cyl(7.6,.5,'#1c1e21'),0,0,2.3],[rb(10.6,5.6,2.4,2.6,'#33363a',.4),0,14.3,0],[rect(5,6,2.2,'#33363a'),0,10,0],[tx('PUSH',1.7),0,14.4,2.5]);for(const [a,b] of [[-4,0],[4,0],[0,-4]])k.put(g,k.ring(1.75,1.05,.25,GOLD),a,b,2.8),k.put(g,k.cyl(1.05,.05,'#000000'),a,b,2.85);k.part('audio'+n,at(g,x,25),{zoom:7})}
  for(const [x,y] of [[51.2,35.1],[31.2,15.3],[27.2,35.1],[7.2,15.3]])at(screw(3.1,SIL,1),x,y);lab('1 - AUDIO INPUT - 2',29.3,44.8);
  {const g=G([k.frame(11.8,6.2,.8,.5,.9,'#8f9698')],[rb(10.6,5,.3,.4,DEEP,0)]);for(let i=0;i<4;i++)k.put(g,rect(1.7,4,.3,'#3a3d40'),(i-1.5)*2.5,0,.2),k.put(g,rect(1.5,1.6,.9,WH),(i-1.5)*2.5,-1.1,.3);k.part('service',at(g,15.2,66.2),{zoom:5})}lab('SERVICE',27.7,66.2);
  /* SFP+ cage with its dust plug, as drawn */
  k.part('sfp',at(G([k.frame(16.6,11.4,2.2,.5,.8,SIL)],[rb(15,9.8,2,.3,'#3b3f43',.1)],[rect(7.2,4.4,9,'#2a2d30'),0,.2,1]),-4.8,46),{zoom:6});lab('SFP+',-4.7,54.9);at(screw(2.6,SIL,.8),-16,49.5);
  k.part('sdi12',at(bnc(true),-22.8,46),{zoom:6});lab('12G SDI OUT',-23,54.9);
  at(screw(3.6,SIL,1),-43.8,53.5);k.part('hdmi',at(hdmi(16.4,7),-43.9,44.6),{zoom:6});lab('HDMI',-44.2,39,2);
  {const g=G([k.frame(14.4,7,1.4,.5,.6,SIL)],[rb(13.2,5.8,.2,.3,DEEP,0)],[rect(11.4,1.9,1,'#1f5fbf'),0,1.2,.1]);for(let i=0;i<4;i++)k.put(g,rect(1.1,.25,1.05,GOLD),(i-1.5)*2.5,.2,.1);k.part('usb',at(g,-65.5,45.2),{zoom:6})}lab('USB3.0 HOST',-65.5,50.9);
  k.part('sdi1',at(bnc(false),-6.8,19.3),{zoom:6});k.part('sdi2',at(bnc(false),-22.8,19.3),{zoom:6});k.part('gl',at(bnc(false),-38.8,19.3),{zoom:6});lab('3G SDI OUT',-15,30.2);lab('1',-6.9,26.9);lab('2/PM',-22.9,26.9);lab('G/L IN',-38.8,30.2);
  for(const x of [-14.8,-30.8])at(screw(2.6,SIL,.8),x,24.4);
  k.part('rs422',at(G([rj(16.4,13)],[rect(5.6,1.3,1.4,SIL),0,7]),-65.5,20.3),{zoom:7});lab('RS-422',-65.4,30.2);
  {const g=G([k.frame(27.4,6.6,.1,.6,.25,'#c9cfd0')],[tx('Do not connect PoE',2.1),0,1.4,.1],[rect(.3,3.6,.1,'#c9cfd0'),-5.6+11.2,5.1]);k.put(f,g,60,7,0)}
  k.part('gnd',at(G([k.cyl(4.6,.8,NI)],[screw(3.6,SIL,1.6),0,0,.8]),-30.8,6.6),{zoom:6});lab('SIGNAL',-13.7,7.6,1.9);lab('GND',-15.4,5,1.9);
  {const g=G([rect(.35,3,.1,WH),0,1.6],[rect(4.6,.35,.1,WH)]);for(let i=0;i<4;i++){const b=k.box(.35,2.1,.1,WH);b.rotation.z=-.5;k.put(g,b,-1.7+i*1.35,-1,.05)}at(g,-22.4,6)}
  for(const [x,y] of [[80.7,6.5],[-80.2,6.5],[52.8,66],[-52.2,66],[.4,7]])at(G([k.cyl(3.8,.3,'#0c0d0f')],[screw(2.9,SIL,1),0,0,.2]),x,y);
  at(rb(10.6,3.6,3,.8,'#1b1d20'),-32,70)}

 /* ================= turning part ================= */
 const pan=new T.Group;M.add(pan);const CR=y=>y<101?mix(88.6,88,(y-83)/18):mix(88,77,(y-101)/17);
 put(lathe([[84,83],[88.6,83],[88,101],[77,118]],BODY),0,0,0,pan);put(lathe([[77,118],[0,118]],BODY),0,0,0,pan);
 /* the arm: a loft of level sections below the lens axis, a turned shape above it. Values per level:
    y, inner side, z there, x and z of the first edge, x and z of the second edge, outermost x, 0 = parabola .. 1 = circle of the collar */
 const A=[[219.7,-59,52.4,-88,52.4,-113,39.3,-122.2,0],[208,-59,53.8,-88,53.8,-113,41.4,-122.2,0],[195,-59,56,-88,56,-113,44.4,-122.2,0],[178,-59,58.6,-88,58.6,-113,48,-122.2,0],[166,-59,60,-88,60,-111.4,49.6,-120.9,.05],[150.5,-59,61,-87.6,61,-103.7,51.5,-116.4,.15],[140,-60.6,62.4,-85.6,61.8,-96.2,55.5,-110.6,.3],[132,-57.6,64.4,-82.4,62.6,-89.6,58,-106,.45],[123.5,-46,68.6,-77.6,64.4,-82,61,-101,.65],[118,-28,72,-72,66.4,-76,63.4,-97.8,.78],[110,-28,75.6,-61,70.4,-65.5,67.4,-93.2,.9],[101,-28,83.4,-38,79.4,-45,75.6,-88.05,1],[90,-28,83.7,-38,79.8,-45,76,-88.5,1],[83.1,-28,84,-38,80,-45,76.2,-88.65,1]];
 {const xi=y=>y>=150?-59:y<=118?-28:-28-31*Math.sqrt(Math.max(0,1-((150-y)/32)**2)),lev=[];
  /* smooth curve through the measured levels, without overshoot */
  const dl=(i,c)=>(A[i+1][c]-A[i][c])/(A[i+1][0]-A[i][0]),sl=(i,c)=>{if(!i)return dl(0,c);if(i==A.length-1)return dl(i-1,c);const a=dl(i-1,c),b=dl(i,c);return a*b<=0?0:2*a*b/(a+b)};
  for(let i=0;i<A.length-1;i++){const n=6,h=A[i+1][0]-A[i][0];for(let j=0;j<n;j++){const t=j/n,u=1-t;lev.push(A[i].map((v,c)=>c?(1+2*t)*u*u*v+t*u*u*h*sl(i,c)+t*t*(3-2*t)*A[i+1][c]-t*t*u*h*sl(i+1,c):mix(v,A[i+1][0],t)))}}lev.push(A.at(-1));
  const sec=a=>{const [y,,w0,x1,w1,x2,w2,xo,c]=a,h=[[xi(y),w0],[x1,w1],[x2,w2]],r=[];for(let i=1;i<=12;i++){const s=1-i/12,z=w2*s,p=1-s*s,R=(Math.hypot(x2,w2)),q=(Math.sqrt(Math.max(0,R*R-z*z))+x2)/(R+x2);r.push([x2+(xo-x2)*mix(p,q,c),z])}return [...h,...r,...r.slice(0,-1).reverse().map(([x,z])=>[x,-z]),...h.slice().reverse().map(([x,z])=>[x,-z])].map(([x,z])=>[x,y,z])};
  k.part('pan',put(skin(lev.map(sec),BODY,{lim:.9}),0,0,0,pan),{zoom:15,n:[-1,.2,.5]});
  /* inner side, with the curve down to the collar */
  const inn=[];for(let i=0;i<=30;i++){const y=219.7-(219.7-118)*(1-(1-i/30)**1.4),a=lev.find((l,j)=>l[0]>=y&&(lev[j+1]?.[0]??0)<=y)||lev[0],b=lev[lev.indexOf(a)+1]||a,t=(a[0]-y)/((a[0]-b[0])||1);inn.push([1,.5,0,-.5,-1].map(s=>[xi(y),y,s*mix(a[2],b[2],t)]))}
  put(skin(inn,BODY,{lim:.9,flip:true}),0,0,0,pan);
  /* top: turned about the tilt axis, upper half only */
  const pr=[[0,-59],[52.4,-59],[52.4,-88],[39.3,-113],[36,-114.7],[30,-117.4],[22,-120],[14,-121.6],[6,-122.2],[0,-122.2]];put(skin(pr.map(([r,x])=>Array.from({length:49},(_,i)=>{const a=PI*i/48;return [x,Y0+Math.sin(a)*r,Math.cos(a)*r]})),BODY,{lim:.9}),0,0,0,pan);
  /* seam of the cover, and the two round plugs on the inner side */
  for(const s of [1,-1]){const z=y=>{const a=lev.find((l,j)=>l[0]>=y&&(lev[j+1]?.[0]??0)<=y),b=lev[lev.indexOf(a)+1]||a;return mix(a[2],b[2],(a[0]-y)/((a[0]-b[0])||1))};
   line([...[156,150,142,134,127,121,117].map(y=>[xi(y)-2,y-1.6,s*(z(Math.max(118,y))+.12)])],.3);line([[-28,116.6,s*(hyp(CR(116.6),28)+.1)],[-27.6,101,s*(hyp(88,27.6)+.15)],[-27.2,83.4,s*(hyp(88.6,27.2)+.12)]],.3);
   const p=G([k.ring(5.3,4.6,.3,SM)],[k.cyl(4.6,.25,BODY)],[rect(3.4,1.2,.3,SM),0,5.6]);p.rotation.y=PI/2;put(p,-59+.02,147.6,s*48.4,pan)}}

 /* ================= camera head ================= */
 const head=new T.Group;head.position.set(0,Y0,0);pan.add(head);const h=(o,x=0,y=0,z=0)=>k.put(head,o,x,y,z);
 {const oval=(a,b,z)=>Array.from({length:97},(_,i)=>{const t=i/96*PI*2,s=Math.sin(t);return [Math.cos(t)*a,s*(s<0?b:a),z]});
  k.part('head',h(skin([oval(52.3,52.3,75.6),oval(52.3,52.3,68),oval(52.4,56,58),oval(52.5,60,48),oval(52.5,60,-77.6),oval(41,48.2,-85.5)],BODY,{lim:.93,flip:true})),{at:[20,40,-10],zoom:14});
  const dome=[];for(let i=0;i<=10;i++){const s=1-i/10;dome.push(oval(41*s,48.2*s,-85.5-4.6*(1-s*s)))}h(skin(dome,BODY,{lim:.9,flip:true}));
  /* the round block that joins the arm */
  const xc=(r,x)=>Array.from({length:97},(_,i)=>{const t=i/96*PI*2;return [x,Math.sin(t)*r,Math.cos(t)*r]});h(skin([xc(52.35,-2),xc(52.35,-57.4),xc(50,-57.6)],BODY,{lim:.9,flip:true}));h(skin([xc(48,-57),xc(48,-59.6)],DEEP));
  for(const s of [1])line([[s*52.45,Y0,75],[s*52.5,Y0,0],[s*52.5,Y0,-77]],.14);
  /* front ring and tally lamps */
  h(lz([[52.3,75.6],[51.5,75.6],[51.5,76.4],[52.4,76.6],[52.4,86.2],[51,87.3],[49.4,87.3],[49,86.2],[42.8,86.2]],BODY));
  const tl=(z0,z1,y0,y1,w,id)=>{const g=skin([[-w,y0-2,z0],[-w,y0,z0],[-w+1.4,y0+1.6,z0],[w-1.4,y0+1.6,z0],[w,y0,z0],[w,y0-2,z0]].map(([x,y,z])=>[[x,y,z],[x,y+y1-y0,z1]]),MILK,{lim:.8});return g};
  k.part('tally',h(G([(()=>{const o=plate([[-8.2,48],[8.2,48],[8,52.4,1.4],[7,54,1.4],[-7,54,1.4],[-8,52.4,1.4]],10.6,MILK,.3);return o})(),0,0,76.7])),{zoom:6});
  k.part('tally',h((()=>{const s=k.shape(rc([[-75,51],[-75,53],[-78.6,53],[-86,42.6],[-85.4,41]])),o=k.mesh(new T.ExtrudeGeometry(s,{depth:14.4,bevelEnabled:true,bevelSize:.3,bevelThickness:.3,bevelSegments:2}),MILK);o.rotation.y=-PI/2;return G([o,7.2,0,0])})()),{zoom:6,n:[0,.6,-1]});
  /* lens */
  const L=new T.Group;h(L,0,0,0);const l=(o,z=0)=>k.put(L,o,0,0,z),K='#101113';
  l(lz([[42.8,86.2],[42.4,85],[41.6,85],[41.4,84.2],[40.6,84.2],[40.4,83.4],[39.4,83.4],[39.2,82.4],[35.6,82.4],[35.6,80.6],[33,80.6],[32.6,79.4],[27.4,78.2],[27,77],[26.6,75]],mt(K,{roughness:.5,envMapIntensity:.5})));
  /* bayonet: three pairs of steps in the ring */
  {const g=new T.Group;for(let i=0;i<3;i++){const s=new T.Shape,a0=(88-i*120-0)*PI/180,a1=a0+42*PI/180;s.absarc(0,0,38.8,a0,a1,false);s.absarc(0,0,35.6,a1,a0,true);k.put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false,curveSegments:16}),mt('#1c1e21',{roughness:.45})),0,0,82.3)}L.add(g)}
  for(const s of [-1,1])k.put(L,k.cyl(.8,.2,'#0a0b0c'),s*30.6,-1,79.9);
  const glass=k.mesh(new T.SphereGeometry(60,64,24,0,PI*2,0,.455),mt('#0a1220',{roughness:.04,metalness:.3,envMapIntensity:1.6}));glass.rotation.x=PI/2;k.put(L,glass,0,0,18.4);
  const coat=k.mesh(new T.RingGeometry(12,20,64),mt('#27406b',{roughness:.05,metalness:.6,transparent:true,opacity:.22}));k.put(L,coat,0,0,77.2);
  const q={color:white?'#2a2d2f':'#e9eceb'};arcTx(L,'UHD/FHD',44.8,90,3,86.35,q);
  /* these two read along the lower half, tops towards the outside as on the drawing */
  arcTx(L,'20× OPTICAL ZOOM',44.8,-31,2.7,86.35,q);arcTx(L,'f=8.8-176mm  1:2.8-4.5',44.8,-149,2.7,86.35,q);
  k.put(L,k.ring(2.3,1.5,.12,white?'#8b9292':'#8f9698'),0,-46,86.3);
  k.part('lens',L,{zoom:9,n:[0,0,1],at:[0,0,80]})}
 /* lens cap */
 k.part('cap',k.extra('cap',h(G([lz([[52.6,71],[54,71.4],[54.4,87.6],[52.4,89.4],[46,89.9],[45.4,90.4],[43,91],[30,91.7],[15,92.1],[0,92.2]],mt('#141518',{roughness:.55,envMapIntensity:.4}))],[plate([[-9.6,51],[9.6,51],[9.2,55.4,1],[-9.2,55.4,1]],18,mt('#141518',{roughness:.55,envMapIntensity:.4}),.3),0,0,71.2]))),{zoom:12,n:[0,0,1]});

 /* ================= mount bracket (supplied) ================= */
 {const B=new T.Group,u=k.face(M,'bottom',0,-6.4,0);k.put(u,B,0,0,0);
  const o=[];for(let i=0;i<=48;i++){const a=PI*i/48;o.push([Math.cos(a)*88.4,Math.sin(a)*88.4])}
  const s=k.shape([...o,...rc([[-88.4,-60],[-88.4,-127.7,5],[-1.2,-127.7,5],[-1.2,-135]]),[17.4,-135],...rc([[17.4,-127.7,5],[59.8,-127.7,2],[59.8,-135]]),[69.8,-135],...rc([[69.8,-135],[69.8,-127.7,2],[88.4,-127.7,5],[88.4,-60]])]);
  const circ=(x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,PI*2);s.holes.push(p)};
  for(const [x,z] of [[0,0],[0,-50],[-43.3,25],[43.3,25],[-65,-100],[65,-100],[-23,41.7],[23,41.7],[-23,-41.7],[23,-41.7]])circ(x,z,2.3);
  const win=(p)=>{s.holes.push(new T.Path(rc(p).map(q=>new T.Vector2(...q))))};
  win([[-16,-74,4],[23,-74,4],[23,-56.8,4],[0,-56.8,2],[0,-60],[-13,-60],[-13,-56.8,1],[-16,-56.8,1]]);
  const rot=(p,c)=>{const a=c*PI/180;return p.map(([x,y,r])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),r])},W=[[-16,-74,4],[23,-74,4],[23,-56.8,4],[0,-56.8,2],[0,-60],[-13,-60],[-13,-56.8,1],[-16,-56.8,1]];win(rot(W,120));win(rot(W,-120));
  for(const x of [-35,35])win([[x-10,-11.5+(x>0?1.6:0),3],[x+10,-11.5+(x>0?1.6:0),3],[x+10,10.4+(x>0?1.6:0),3],[x-10,10.4+(x>0?1.6:0),3]]);
  const m=STEEL,add=(q,x=0,z=0,d=0)=>k.put(B,q,x,z,d);add(k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:24}),m),0,0,0);
  /* raised pads, pockets with springs and the three hooks, on the side of the camera */
  for(const [x,z] of [[0,75],[-65,-37.5],[65,-37.5]])add(G([k.cyl(10.4,3.4,m,{top:7})]),x,z,-3.4);
  for(const x of [-35,35]){const e=x>0?1.6:0;add(k.frame(29,31,3.4,7,4.4,m),x,-.6+e,-3.4);const c=G([rect(18,6.6,.8,STEEL)],[screw(3.2,SIL,1),0,0,.8],[rect(7,15,.6,STEEL),0,-8]);if(x>0)c.rotation.z=PI;add(c,x,x>0?-5.6:6,-4)}
  for(const c of [0,120,-120]){const g=new T.Group;g.rotation.z=c*PI/180;k.put(g,k.box(33,1.5,10.6,m),3.4,-60.8,-5.3);k.put(g,k.box(14,1.5,2.4,m),-6,-60.8,-9.6);add(g)}
  add(plate([[-28.8,75.4,1],[-22.4,72,1],[-29.4,69.4,1]],.1,'#3a3d40',0),0,0,1.6);
  /* rear tabs, bent up towards the camera: securing screw and the lock with the wire hook */
  const t1=k.shape(rc([[59.8,-133],[69.8,-133],[69.8,-148.4,5],[59.8,-148.4,5]])),h1=new T.Path;h1.absarc(64.8,-143.5,2,0,PI*2);t1.holes.push(h1);add(k.mesh(new T.ExtrudeGeometry(t1,{depth:1.6,bevelEnabled:false}),m),0,0,-3);add(rect(10,1.6,3.4,m),64.8,-133.8,-2);add(rect(5,4,1.6,m),72,-140.8,-3);
  add(plate([[-1.2,-133],[17.4,-133],[17.4,-159.4,9],[-1.2,-159.4,9]],1.6,m,.2),0,0,-3);add(rect(18.6,1.6,3.4,m),8.1,-133.8,-2);add(rb(14,6.4,1,1,STEEL),7.6,-140.8,-4.2);add(screw(3,SIL,1.2),3.8,-141,-4.6);add(rb(6,14,1.2,2.6,'#0c0d0e'),7,-148,-3.4);add(rect(9,2.6,1.4,STEEL),-1.6,-149.8,-5);
  k.part('bracket',k.extra('bracket',B),{zoom:16,at:[0,-20,0]})}
};
