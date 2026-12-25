/* 3D model shared by the Panasonic AW-HE60 and AW-HE50 (one housing). HE50_BUILD(k,{id:'he60h'|'he60s'|'he50h'|'he50s'}).
   Scale: 1 unit = 24 mm, built in millimetres. Measured from the appearance drawings in the AW-HE60 Basics manual, page 23 (160 x 178 x 166 mm); the underside, from page 36, is the same as on the AW-HE42. Colours: Panasonic's own product photos.
   x to the right as seen from the front, y up from the bottom edge of the pedestal, z towards the lens; the pan axis is x = 0, z = 0. Rear panel positions (a, b): a to the right as seen from behind, b up. */
window.HE50_BUILD=(k,{id})=>{
 const SD=/s$/.test(id),t=PAN_TOOLS(k,false),{T,mt,rough,PANEL,BLK,GLOSS,DEEP,SIL,STEEL,WH,RUB,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,hdmi,rj,lz}=t;
 const PI=Math.PI,AX=123.3,PZ=-72.4,M=new T.Group;M.scale.setScalar(1/24);M.position.set(0,-3.8,0);k.scene.add(M);
 const BODY=rough('#70767b','body',{roughness:.42,metalness:.45}),SEAM='#5d6366';
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),hyp=(r,x)=>Math.sqrt(Math.max(0,r*r-x*x)),lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);

 /* ================= pedestal ================= */
 const rad=y=>lerp(y,[[0,79.2],[1.3,80],[10,79.2],[22,78],[32.6,76.9],[33.6,76.4]]),RX=71.4,at3=(u,y,o=0)=>{/* u: 0 rear right, 1 start of the round front, 2 its end, 3 rear left; o: outwards */const r=rad(y)+o;if(u>=1&&u<=2){const a=(u-1)*PI;return [Math.cos(a)*r,y,Math.sin(a)*r]}const f=u<1?1-u:u-2,s=u<1?1:-1;return [s*(r-(rad(y)-RX)*f**1.7),y,-f*72]};
 const U=[...lin(0,1,20),...lin(1,2,96).slice(1),...lin(2,3,20).slice(1)];
 put(skin([0,1.3,6,10,16,22,27,32.6,33.6].map(y=>U.map(u=>at3(u,y))),BODY,{lim:.93,flip:true}));
 /* the neck: from the edge, and at the rear from the hood over the connectors, up to the ring under the turning part */
 const hood=x=>{const q=1-(x/RX)**2;return [x,34+8*q**.9,-72-13*q]};
 {const N=24,edge=[...lin(0,1,20),...lin(1,2,96).slice(1),...lin(2,3,20).slice(1)].map(u=>at3(u,33.6)),back=lin(-RX,RX,48).slice(1,-1).map(hood),loop=[...edge,...back];
  const F=[0,.06,.14,.24,.34,.46,.58,.7,.8,.88,.94,.98,1],fr=[[0,0],[.31,.3],[.726,.593],[.937,.855],[1,1]],re=[[0,0],[.485,.23],[.807,.53],[.948,.76],[1,1]];
  const crv=p=>{const c=new T.SplineCurve(p.map(q=>new T.Vector2(...q))).getPoints(60);return f=>{const e=c[Math.round(f*60)];return [e.x,e.y]}},cf=crv(fr),cr=crv(re);
  put(skin(F.map(f=>loop.map(([x,y,z],i)=>{const l=Math.hypot(x,z)||1,w=z>-30?0:Math.min(1,(-z-30)/42),a=cf(f),b=cr(f),s=mix(a[0],b[0],w),h=mix(a[1],b[1],w),R=mix(l,57.9,s);return [x/l*R,mix(y,55,h),z/l*R]})),BODY,{ring:true,lim:.86,flip:true}));
  /* hood lip and the frame round the connector panel */
  const lip=lin(-RX,RX,48).map(hood),q=x=>1-(x/RX)**2;put(skin([lip,lip.map(([x,y,z])=>[x*.99,y-2.4*q(x)-.6,z+.2]),lip.map(([x,y])=>[x*.9,mix(32,39.5,q(x)),PZ+1])],BODY,{lim:.8,flip:true}));
  for(const s of [1,-1])put(skin([1.3,10,20,30,33.6].map(y=>{const p=at3(0,y),i=lerp(y,[[0,70.2],[20,67.5],[33.6,64.4]])-1;return [[s*p[0],y,p[2]],[s*mix(p[0],i,.5),y,p[2]-.4],[s*i,y,PZ+1]]}),BODY,{lim:.8,flip:s<0}))}
 put(lathe([[57.9,54.9],[56.4,55]],BODY));put(lathe([[56.6,54.8],[56.6,55.9]],DEEP));
 /* black band with the lamp, the two windows at the rear of the sides, and the name plate */
 const onr=(o,a,y,d=.1)=>{const r=rad(y)+d,g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
 {const band=(o,g,m,A)=>{const y0=7.8+g,y1=14.1-g;return put(skin(lin(0,1,10).map(f=>{const y=mix(y0,y1,f),d=Math.min(y-y0,y1-y),c=d<1.2?(1.2-hyp(1.2,1.2-d))/80:0,w=A-g/80-c;return lin(-w,w,72).map(a=>{const r=rad(y)+o;return [Math.sin(a)*r,y,Math.cos(a)*r]})}),m,{lim:.95}))};
  band(.04,0,mt('#3c4042'),1.052);k.part('window',band(.1,.35,GLOSS,1.052),{at:[38,11,68],zoom:8});
  onr(tx('POWER',2.7),-.169,11,.38);onr(tx('STANDBY',2.7),.191,11,.38);k.part('lamp',onr(rb(10.2,.95,.5,.45,mt('#d6e23a',{emissive:'#7c8410',roughness:.3}),.05),0,11,0),{zoom:4.5});
  const W=(s)=>{const g=(o,e,m)=>put(skin(lin(0,1,8).map(f=>{const y=mix(7.8+e,14.1-e,f),d=Math.min(y-7.8-e,14.1-e-y),c=d<1.6?1.6-hyp(1.6,1.6-d):0;return lin(65.3-e-c,47.2+e+c,12).map(z=>{const p=at3(1-z/72,y);return [s*(p[0]+o),y,-z]})}),m,{lim:.95,flip:s<0}));g(.05,0,mt('#3c4042'));return g(.1,.4,GLOSS)};
  W(1);k.part('sensors',W(-1),{at:[-78,11,-56],zoom:7,n:[-1,.15,-.1]});
  const pl=(o,e,m)=>put(skin(lin(16.7+e,31.2-e,6).map(y=>lin(-.236+e/78,.236-e/78,20).map(a=>{const r=rad(y)+o;return [Math.sin(a)*r,y,Math.cos(a)*r]})),m,{lim:.95}));pl(.04,0,mt('#7d8386'));pl(.12,.25,mt('#9da2a5',{metalness:.4,roughness:.4}));onr(tx(id.startsWith('he60')?'AW-HE60':'AW-HE50',2.7,{color:'#26282a'}),0,19.8,.25)}

 /* ================= underside; view coordinates: x as in the model, z towards the lens is up ================= */
 {const e=[],r=77.7;for(let i=0;i<=48;i++){const a=PI*i/48;e.push([Math.cos(a)*r,Math.sin(a)*r])}for(const f of lin(0,1,10).slice(1))e.push([-(r-9.4*(f*.944)**1.8),f*PZ]);for(const f of lin(1,0,10).slice(0,-1))e.push([r-9.4*(f*.944)**1.8,f*PZ]);
  const u=k.face(M,'bottom',0,.3,0),pc=(o,x,z,d=0)=>k.put(u,o,x,z,d),PL=mt('#6a7074',{roughness:.55,metalness:.4});
  pc(k.ext(k.shape(e),.3,PL,0),0,0,-.3);
  put(skin([[79.5,0],[r,0],[r,.35]].map(([q,y])=>U.map(v=>{const p=at3(v,0);const g=q/79.5;return [p[0]*g,y,v>=1&&v<=2?p[2]*g:Math.max(p[2],q<79?PZ:-99)]})),BODY));
  for(const [x,z] of [[50,45],[-50,45],[50,-55],[-50,-55]])pc(k.cyl(6.5,3.1,RUB,{top:6.2}),x,z);
  for(const [x,z] of [[20,58.5],[-20,58.5],[60.2,-16],[-60.2,-16]])pc(G([k.ring(7.8,7.4,.08,'#2f3236')],[k.ring(4,3,.5,'#2f3236')],[screw(2.9,SIL,.6)]),x,z);
  const hole=(x,z,q)=>pc(G([k.ring(q+.5,q,.25,STEEL)],[k.cyl(q,.05,DEEP)]),x,z);hole(0,40,.8);
  const trip=q=>G([k.ring(q,3.17,.35,STEEL)],[k.ring(3.17,2.75,.1,'#5d6365')],[k.cyl(2.75,.04,DEEP)]);k.part('tripod',pc(trip(5.2),0,0),{zoom:6});pc(G([k.ring(4.5,2.4,.35,STEEL)],[k.cyl(2.4,.04,DEEP)]),0,13.5);
  for(const s of [14,-14])pc(rect(9,3,.1,DEEP),s,0);for(const s of [71.8,-71.8])pc(rb(4.2,1.4,.1,.6,DEEP,0),s,0);pc(rb(1.2,3.4,.1,.5,DEEP,0),0,75.6);
  for(const [a0,a1] of [[32,60],[152,180],[271,300]]){const s=new T.Shape,q=x=>x*PI/180;s.absarc(0,0,35.4,q(a0),q(a1),false);s.absarc(0,0,28.4,q(a1),q(a0),true);k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false,curveSegments:12}),DEEP),0,0,.02)}
  /* four finger-shaped dents at the edge */
  for(const [x,z,w] of [[-68.2,32,-.45],[68.2,32,.45],[-70,-49.6,.15],[71.6,-40.4,-.15]]){const o=G([k.ring(5,4.3,.12,'#3a3d40'),0,0,0],[rb(5.4,7,.08,2.4,'#101113',0)]);o.scale.set(.75,1.15,1);o.rotation.z=w;pc(o,x-Math.sign(x)*2.4,z)}
  /* service switches in their well */
  {const g=G([k.frame(10.3,28.6,.5,3,.8,'#2f3236')],[rb(8.6,26.8,.15,2,DEEP,0)]);for(const c of [17.8-10.8,3.9-10.8])k.put(g,rb(5.6,11.2,.5,.4,mt('#1c1e21'),.1),0,c,.1);for(const z of [21.7,19,16.5,14,7.8,5.3,2.6,.1]){k.put(g,rect(3.6,1.35,.12,'#4a4f53'),0,z-10.8,.6);k.put(g,rect(1.4,1.1,.4,WH),-.9,z-10.8,.65)}k.part('service',pc(g,58.8,10.8),{zoom:5})}
  pc(k.frame(6,5,.7,1,.5,'#3a3d40'),36.5,-59.3);
  /* well with the drop-prevention wire */
  const q=(x0,x1,z0,z1,m,d)=>pc(rect(x1-x0,z1-z0,.1,m),(x0+x1)/2,(z0+z1)/2,d);q(-13.8,16,-70.4,-49.8,'#0b0c0d',.02);
  const wp=l=>tube(l.map(([x,z])=>[x,z,1.1]),.6,STEEL,.4);k.part('wire',k.put(u,G([wp([[12,-54.6],[8,-55],[1,-55.6],[-1,-55.8]])],[wp([[-1.6,-55.8],[-7.6,-52.3],[-10,-52.8],[-10.8,-55.6],[-10,-58.4],[-7.6,-58.8],[-1.6,-55.8]])],[rect(5.6,2.4,1.6,STEEL),9,-55,.4],[rect(5,2.2,1.6,STEEL),.8,-55.8,.4],[screw(3,SIL,1.2),-7.5,-55.4,.2]),0,0,.1),{zoom:6});
  /* tongue with the securing hole */
  const s=k.shape(rc([[-5,0],[5,0],[5,-18,5],[-5,-18,5]],10)),h=new T.Path;h.absarc(0,-13.2,2,0,PI*2);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),STEEL);o.rotation.x=PI/2;k.part('m3',put(G([o]),57.2,1.5,-68),{at:[0,-.5,-13],zoom:6,n:[0,-.35,-1]})}

 /* ================= rear panel ================= */
 {const f=k.face(M,'right',0,0,PZ),at=(o,a,b,z=0)=>k.put(f,o,a,b,z),lab=(s,a,b,h=2.3,o)=>at(tx(s,h,o),a,b,.2),RIM=mt('#8f9aa0',{metalness:.4,roughness:.5});
  const top=lin(-1,1,24).map(q=>[q*64,31.8+7.6*(1-q*q)]).reverse();at(plate([[-70.2,.3],[-67.6,20],...top.slice().reverse(),[67.6,20],[70.2,.3]],1,PANEL,0),0,0,-1);
  const sc=(a,b,r=3.6)=>at(G([k.ring(r,r-.4,.2,RIM)],[screw(r-.8,SIL,1.2)]),a,b);
  const cut=(n,a,b,o)=>k.part(n,at(o,a,b,.05),{zoom:5});
  k.part('lan',at(rj(17.1,15),-55.5,20));lab('LAN',-55.5,29.4);lab('ACT',-61,10.6);lab('LINK',-50,10.6);
  cut('lock',-12.6,31.8,G([k.frame(7.3,3.4,.3,.3,.3,'#5a5f63')],[rect(6.8,2.9,.05,DEEP)],[rect(6.8,.5,.5,PANEL),0,-.2]));
  cut('coverhole',5.1,28.5,G([k.ring(2.4,1.5,.35,RIM)],[k.cyl(1.5,.05,DEEP)]));
  if(SD){const vid=(n,a)=>{const s=k.shape([[-5.4,-4.6],[-5.4,4.6],[-3.4,5.2],[3.4,5.2],[5.4,4.6],[5.4,-4.6],[3.4,-5.2],[-3.4,-5.2]]);at(k.ext(s,.8,RIM,0),a,20.3);k.part(n,at(bnc(false,12.8),a,20.3))};vid('sync',-38.7);vid('sdi',-22.6);sc(-30.6,24.6,2.9);
   ['EXT','SYNC','IN'].forEach((s,i)=>lab(s,-38.7,[32.7,30.3,27.9][i],2.05));['HD/SD','SDI','OUT'].forEach((s,i)=>lab(s,-22.6,[32.7,30.3,27.9][i],2.05))}
  else{sc(-2.8,25.4);k.part('hdmi',at(hdmi(16,6.4),-2.7,16.2));lab('HDMI',-19.6,16.2,3,{weight:700})}
  /* 20-pin MULTI-I/F socket with its two screws */
  {const o=[[-8.3,3.4,1],[8.3,3.4,1],[7,-2.8,1.4],[-7,-2.8,1.4]],g=G([rb(24.3,8.5,1,.3,SIL,.1)],[holed(o,[o.map(([x,y,r])=>[x*.93,y*.84,r])],3.4,SIL),0,0,.9],[k.ext(k.shape(rc(o)),.1,DEEP,0),0,0,1],[rect(13.8,2.4,3.2,BLK),0,.3,1]);for(let i=0;i<10;i++)for(const s of [1,-1])k.put(g,rect(.5,.22,3,'#d9b45a'),(i-4.5)*1.27,.3+s*1.25,1.1);for(const s of [1,-1]){k.put(g,rect(2,7.6,2,STEEL),s*11);k.put(g,G([k.cyl(3,.8,SIL,{seg:6})],[screw(2.4,SIL,1.6),0,0,.8]),s*13.9)}k.part('multi',at(g,26,17.8),{zoom:6})}lab('MULTI-I/F',26,24.7);
  k.part('dc',at(G([rb(12.2,13.5,1.2,.4,BLK,.2)],[k.ring(3.7,1.6,.5,'#1c1e20'),0,.6,1.2],[k.cyl(3.6,.1,DEEP),0,.6,1.21],[k.cyl(1.2,1.2,SIL,{top:1}),0,.6,1.2]),50.7,19.3),{zoom:5});lab('12V',47.4,31.5);at(rect(2.3,.22,.06,WH),51,31.9,.1);for(const x of [-.8,0,.8])at(rect(.5,.22,.06,WH),51+x,31.2,.1);lab('IN',54.4,31.5);
  {const g=G([tube([[-3.4,0,0],[3.4,0,0]],.12,WH)]);for(const [x,s] of [[-3.5,'−'],[0,''],[3.5,'+']]){if(s){k.put(g,k.cyl(1.25,.05,PANEL),x);k.put(g,k.ring(1.3,1.05,.1,WH),x);k.put(g,rect(1.2,.2,.12,WH),x);if(s=='+')k.put(g,rect(.2,1.2,.12,WH),x)}else{k.put(g,k.cyl(1.1,.05,PANEL),x);k.put(g,k.ring(1.15,.9,.1,WH),x);k.put(g,k.cyl(.5,.12,WH),x)}}at(g,50.7,28,.1)}
  {const g=G([rb(5.8,5,.4,.2,mt('#1c1e21'),.05)]);for(const x of [-1.4,1.4]){k.put(g,rect(1.7,3.8,.15,'#0a0b0c'),x,0,.4);k.put(g,rect(1.4,1.6,.8,WH),x,-1,.45)}k.part('irid',at(g,62.1,17.4),{zoom:4.5})}lab('IRID',62.1,21.9);
  /* hole with the cable clamp */
  {const B=mt('#101113',{roughness:.5}),g=G([k.ring(2.7,2.2,.2,RIM)],[k.cyl(2.2,3,B)],[k.box(1,4.6,46,B),0,.4,23]);for(let i=0;i<12;i++)k.put(g,k.box(.4,3.6,1.1,'#26282c'),.6,.4,9+i*2.4);k.put(g,rb(8,7,7,1,B,.4),0,0,30);for(const z of [32,35]){const o=k.mesh(new T.TorusGeometry(5.6,.9,10,36,PI*1.7),B);o.rotation.z=-PI*.35;k.put(g,o,0,7.4,z)}k.part('clamp',at(g,50.7,6.9),{at:[0,2,30],zoom:7,n:[.6,.5,1]})}
  at(G([k.frame(2.3,3.1,.2,1.1,.3,'#5a5f63')],[rb(1.7,2.5,.05,.8,DEEP,0)]),62.1,6.9);
  for(const s of [1,-1]){const o=at(G([k.frame(3.2,4.6,.4,.2,.4,'#5a5f63')],[rect(2.4,3.8,.05,DEEP)]),s*68,4.3,.05);if(s<0)k.part('tabs',o,{zoom:5})}}

 /* ================= turning part ================= */
 const XO=19,XF=34.7,XS=46.5,R=y=>lerp(y,[[55.6,57.9],[70,57.4],[90,56.4],[110,54.7],[123.3,53.4]]),Zr=y=>lerp(y,[[55.6,57.9],[80,56.4],[100,55.1],[123.3,53.6]]),W=y=>lerp(y,[[55.6,34.6],[123.3,33]]),ZF=y=>lerp(y,[[55.6,46.4],[123.3,42.2]]),ZI=y=>lerp(y,[[72.5,47.5],[97,46.2],[104,46.6],[112,48.4],[118,49.2],[123.3,49.4]]);
 const outer=(x,y)=>{x=Math.abs(x);return x<=XF?hyp(57.9-(y-55.6)*.02,x)-(hyp(57.9-(y-55.6)*.02,XF)-ZF(y))*(x/XF)**2:mix(ZF(y),W(y),(x-XF)/(XS-XF))+1.1*Math.sin(PI*(x-XF)/(XS-XF))};
 const Xd=33.2,xd=y=>y<73?Xd*Math.sqrt(Math.max(0,1-((73-y)/14)**2)):Xd,ro=y=>y>=97?XO:y<=86.3?0:XO*Math.sqrt(1-((97-y)/10.7)**2);
 const front=(x,y)=>{x=Math.abs(x);if(x>=xd(y))return outer(x,y);const d=xd(y),e=outer(d,y)-.5*Math.max(0,Math.min(1,(119-y)/20)),v=(y-67)/12,a=v<=0?58-.795*(y-59.3):v>=1?ZI(y):(1-v)**2*51.88+2*v*(1-v)*47.5+v*v*ZI(79),p=mix(a,e,(x/d)**2),q=x<XO?a:mix(a,e,(x-XO)/(d-XO));return Math.min(outer(x,y),mix(p,q,Math.max(0,Math.min(1,(y-72.5)/16))))};
 const back=(x,y)=>{const X=61,g=v=>1-Math.sqrt(1-(v/X)**2);return -mix(Zr(y),W(y),g(Math.abs(x))/g(XS))};
 {const g=new T.Group;put(g);const add=o=>(g.add(o),o),ys=[55.6,62,70,80,90,100,112,123.3],sm=(l,r=.17)=>add(tube(l,r,SEAM,.02,140));
  add(lathe([[55,55.8],[57.8,55.6]],BODY));
  /* side covers with their arched edge, and the round cap low in each side */
  const shell=(s,y,q)=>{/* q: -1 rear edge to 1 front edge */const top=y>123.3,c=top?hyp(35.1,y-123.3)/35.1:1,w=W(Math.min(y,123.3))*c,d=(R(Math.min(y,123.3))-XS)*(top?c:1);return [s*(XS+d*Math.pow(Math.max(0,1-Math.abs(q)**2.3),.62)),y,w*q]};
  for(const s of [1,-1]){add(skin([...ys,...lin(0,PI/2,16).slice(1).map(a=>123.3+35.1*Math.sin(a))].map(y=>lin(-1,1,40).map(q=>shell(s,y,Math.sin(q*PI/2)))),BODY,{lim:.82,flip:s>0}));
   const zc=s>0?-6.5:0,cap=[];for(let i=0;i<=48;i++){const a=PI*2*i/48,c=Math.cos(a),n=Math.sin(a),e=5.3/Math.pow(Math.abs(c)**3+Math.abs(n)**3,1/3),y=73.6+n*e,z=zc+c*e;cap.push([shell(s,y,z/W(y))[0]+s*.05,y,z])}sm(cap,.14);const n=k.box(.3,.8,2.4,DEEP);k.put(g,n,shell(s,68.4,zc/34)[0]+s*.05,68.6,zc)}
  /* front: outer strip and the scooped panel with the opening for the head */
  const cols=(d,n)=>[-XS,-42.5,-38.5,-XF,...lin(-XF+.3,-d,2),...lin(-d,d,n).slice(1),...lin(d,XF-.3,2).slice(1),XF,38.5,42.5,XS];
  add(skin([55.6,57.5,59,59.3,60,61.2,63,65,67,69,71,73,75,77,79,81.5,84,86.3].map(y=>cols(Math.max(.6,Math.min(xd(y),Xd)),36).map(x=>[x,y,front(x,y)])),BODY,{lim:.84}));
  for(const s of [1,-1])add(skin([86.3,86.6,87.2,88.2,89.6,91.4,93.6,96,97.2,100,104,108,112,118,123.3].map(y=>[...lin(ro(y),Math.max(ro(y)+.05,XO+.5),8),...lin(XO+.5,Xd,6).slice(1),XF-.2,XF,38.5,42.5,XS].map(x=>[s*x,y,front(x,y)])),BODY,{lim:.84,flip:s<0}));
  add(skin(ys.map(y=>lin(-XS,XS,48).map(x=>[x,y,back(x,y)])),BODY,{lim:.9,flip:true}));
  /* rounded top: slot edge, facet line and cover edge, each from the front over the top to the rear */
  const arc=a=>a*PI/2,half=[...lin(0,1,18),...lin(1,2,26).slice(1)],
   L0=t=>t<=1?[XO,AX+49.4*Math.sin(arc(t)),49.4*Math.cos(arc(t))]:(()=>{const a=arc(t-1);return [XO*Math.cos(a)**.7,mix(AX+49.4,174,Math.sin(a)),-3-12.3*Math.sin(a)]})(),
   L1=t=>t<=1?[XF,AX+42.1*Math.sin(arc(t)),42.2*Math.cos(arc(t))]:(()=>{const a=arc(t-1);return [XF*Math.cos(a)**.8,mix(165.4,158.6,Math.sin(a)**1.4),-39.5*Math.sin(a)]})(),
   L2=t=>t<=1?[XS,AX+35.1*Math.sin(arc(t)),33*Math.cos(arc(t))]:t<=1.5?(()=>{const a=(t-1)*PI;return [XS,AX+35.1*Math.cos(a),-33*Math.sin(a)]})():(()=>{const x=XS*(2-t)*2;return [x,AX,back(x,AX)]})();
  const bz=(a,b,t,f)=>{const w=t<=1?.0:Math.sin(arc(t-1))**2,c=[(a[0]+b[0])/2,(a[1]+b[1])/2+2.2*w+(t<=1?1.1*Math.sin(arc(t)):1.1*(1-w)),(a[2]+b[2])/2-5.5*w+(t<=1?2.2*Math.cos(arc(t)):0)],n=1-f;return [0,1,2].map(i=>n*n*a[i]+2*n*f*c[i]+f*f*b[i])};
  for(const s of [1,-1]){const m=l=>l.map(([x,y,z])=>[s*x,y,z]);add(skin([0,.33,.67,1].map(f=>m(half.map(t=>{const a=L0(t),b=L1(t);return [0,1,2].map(i=>mix(a[i],b[i],f)+(i==1&&t>0?.7*Math.sin(PI*f)*Math.min(1,t*2):0))}))),BODY,{lim:.86,flip:s>0}));
   add(skin([0,.2,.4,.6,.8,1].map(f=>m(half.map(t=>bz(L1(t),L2(t),t,f)))),BODY,{lim:.8,flip:s>0}));
   /* joint of the side cover, up the front and over the top */
   sm(m([...lin(55.8,123.3,10).map(y=>[XF,y,ZF(y)+.05]),...lin(.05,1,14).map(t=>L1(t)).map(([x,y,z])=>[x,y+.05,z+.05])]))}
  sm([...lin(1,2,20).map(t=>L1(t)),...lin(2,1,20).slice(1).map(t=>L1(t)).map(([x,y,z])=>[-x,y,z])].map(([x,y,z])=>[x,y+.05,z]));
  sm([...lin(122,73,10).map(y=>[-Xd,y]),...lin(0,PI,30).slice(1,-1).map(a=>[-Math.cos(a)*Xd,73-14*Math.sin(a)]),...lin(73,122,10).map(y=>[Xd,y])].map(([x,y])=>[x,y,outer(x,y)+.02]),.12);
  /* inner sides of the slot, and its floor */
  const wl=[[ZI(97),97],[ZI(104),104],[ZI(112),112],...lin(0,1,24).map(t=>{const p=L0(t);return [p[2],p[1]]}),[-3,171],[-28,146],[-40,123],[-38,84],[30,84],[45,88]];
  for(const s of [1,-1])add(fan([...wl,wl[0]].map(([z,y])=>[s*(XO+.05),y,z]),[s*(XO+.05),AX,0],mt('#7d8386',{roughness:.6,metalness:.3})));
  add(skin([[-15,173.5],[-13,168],[-28,146],[-40,123],[-38,84],[30,84],[45,86.3]].map(([z,y])=>{const w=y>170?6:y>160?14:XO;return [[-w,y,z],[w,y,z]]}),DEEP));
  /* tally lamps, in the joint beside the scooped panel */
  {const l=G();for(const s of [1,-1])k.put(l,rb(2.3,10,3,.7,mt('#c0262e',{emissive:'#5a0a10',roughness:.25}),.2),s*(XF-1),131,39.9);k.part('tally',k.put(g,l),{at:[33.8,131,42],zoom:7,n:[.1,.1,1]})}
  k.part('pan',g,{at:[0,66,54],zoom:15,n:[.6,.25,1]})}
 /* a dark core, so that no light falls through the shells */
 {const c=k.cyl(50,50,DEEP);c.rotation.x=-PI/2;put(c,0,2,0);const d=k.cyl(38,30,DEEP);d.rotation.x=-PI/2;put(d,0,50,0);put(k.box(110,30,60,DEEP),0,17,-38)}

 /* ================= camera head: a smoked window with the lens behind it ================= */
 {const H=new T.Group;put(H,0,AX,0);const Rh=x=>52-(63.7-hyp(63.7,x)),HW=18.7,xs=[-HW,-HW+.15,...lin(-18.2,18.2,20),HW-.15,HW],rr=x=>Math.abs(x)>HW-.05?Rh(18.2)-.7:Math.abs(x)>HW-.2?Rh(18.2)-.2:Rh(x);
  const wrap=(m,r0,r1,dr=0)=>skin(xs.map(x=>lin(r0,r1,90).map(a=>{const r=rr(x)-dr;return [x,Math.sin(a)*r,Math.cos(a)*r]})),m,{lim:.85,flip:true});
  const dark=mt('#0b0c0e',{roughness:.12,metalness:.25}),hd=G([wrap(dark,.42,1.9)],[wrap(dark,PI*2-1.1,PI*2-.42)]);for(const s of [1,-1])hd.add(fan(lin(0,PI*2,96).map(a=>{const r=Math.cos(a)<-.25?34:Rh(18.2)-.7;return [s*HW,Math.sin(a)*r,Math.cos(a)*r]}),[s*HW,0,0],dark));H.add(hd);k.part('head',hd,{at:[0,-20,47],zoom:10,n:[.25,.1,1]});
  /* the lens; its depth behind the window is an estimate */
  const fr=new T.Group,r2=x=>Rh(x);{/* face round the lens follows the curve of the window */const N=72;fr.add(skin([0,.34,.67,1].map(f=>lin(0,PI*2,N).map(a=>{const c=Math.cos(a),n=Math.sin(a),q=Math.min(HW/Math.abs(c||1e-9),21.15/Math.abs(n||1e-9)),e=mix(17.6,q,f),x=c*e,h=n*e;return [x,h,hyp(r2(Math.min(18.2,Math.abs(x))),h)]})),dark,{lim:.8,flip:true}));
   const rim=lin(0,PI*2,N).map(a=>[Math.cos(a)*17.6,Math.sin(a)*17.6]),zz=(x,h)=>hyp(r2(Math.min(18.2,Math.abs(x))),h);fr.add(skin([rim.map(([x,h])=>[x,h,zz(x,h)]),rim.map(([x,h])=>[x*.985,h*.985,44]),rim.map(([x,h])=>[x*.9,h*.9,43])],mt('#17181b',{roughness:.35}),{lim:.7}))}
  const cap=(r,a,m,z)=>{const g=k.mesh(new T.SphereGeometry(r,48,24,0,PI*2,0,a),m);g.geometry.rotateX(PI/2);return k.put(fr,g,0,0,z)};
  fr.add(lz([[15.9,43],[15.5,43.6],[15,43.3],[14.8,40],[13.6,38],[13.2,31]],mt('#101214',{roughness:.3})));for(let i=0;i<4;i++)k.put(fr,k.ring(14.6-i*.55,14.3-i*.55,.3,'#2a2d30'),0,0,39.5-i*.8);k.put(fr,k.cyl(15,.2,DEEP),0,0,26);cap(24,.62,mt('#6a3a2c',{roughness:.05,metalness:.8}),14);cap(27,.55,mt('#1b1518',{roughness:.03,metalness:.5,transparent:true,opacity:.35}),15.5);k.put(fr,k.ring(9,8.4,.4,'#5a3f34'),0,0,36);
  H.add(fr);k.part('lens',fr,{at:[0,0,48],zoom:7.5,az:-.3})}

 /* ================= bracket, supplied accessory ================= */
 {const g=new T.Group,u=k.face(g,'bottom',0,-2.9,0),e=[];for(const a of lin(0,PI,48))e.push([Math.cos(a)*78,Math.sin(a)*78]);
  const sd=[[76.7,-20],[75.7,-30],[74.4,-40],[73,-50],[71.4,-60]];
  for(const [x,z] of sd)e.push([-x,z]);e.push([-70.6,-65,2],[-6.5,-65,4],[-6.5,-78.4],[-4.4,-81],[-4.4,-89.2,4.4],[4.5,-89.2,4.4],[4.5,-78],[7.5,-78,1],[7.5,-65,4],[52.1,-65,2],[52.1,-86,5],[62.1,-86,5],[62.1,-65,2],[70.6,-65,2]);for(const [x,z] of sd.slice().reverse())e.push([x,z]);
  const s=k.shape(rc(e,8)),rd=(x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,PI*2);s.holes.push(p)};for(const x of [-41.75,41.75])for(const y of [-23,23])rd(x,y,2.25);rd(57.1,-81,1.5);s.holes.push(new T.Path(rc([[-1.5,-79,1.4],[1.5,-79,1.4],[1.5,-86,1.4],[-1.5,-86,1.4]]).map(p=>new T.Vector2(...p))));{const p=new T.Path(rc([[-20.5,62.6,.6],[-18.7,69.5,.6],[-13.7,64.6,.6]]).map(p=>new T.Vector2(...p)));s.holes.push(p)}
  k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:20}),STEEL),0,0,0);
  /* raised three-armed carrier with the hooks */
  const pol=(d,r)=>[Math.cos(d*PI/180)*r,Math.sin(d*PI/180)*r],car=[];for(const m of [60,-60,180]){for(let i=0;i<=8;i++)car.push(pol(m+21-i*5.25-18*0,48));for(let i=0;i<=8;i++)car.push(pol(m-32-i*7,38))}
  k.put(u,k.ext(k.shape(car.reverse()),1.6,mt('#b6bbbd',{metalness:.8,roughness:.4}),.3),0,0,-2.6);
  k.put(u,G([k.ring(25.4,23.4,1,STEEL)],[rb(36,34,1,5,'#8f9698',.2),0,0,-.2],[rb(20,12,.8,.8,SIL,.2),0,0,-.5]),0,0,-3);for(const x of [-13,13])for(const y of [-11,11])k.put(u,G([k.cyl(3,.8,SIL)],[k.cyl(1.4,.9,DEEP)]),x,y,-3.6);
  for(const d of [60,-60,180]){const p=pol(d,32),h=G([k.box(1.4,8,3,STEEL),0,0,-1.5],[k.box(4,8,1.2,STEEL),-1.4,0,-3]);h.rotation.z=d*PI/180;k.put(u,h,...p,-2)}
  k.put(u,G([rb(12,6.8,1,1,SIL,.2)],[k.cyl(1.5,2,SIL),3,0]),0,-74.4,-1.2);
  put(g);k.extra('bracket',g);k.part('bracket',g,{at:[0,-4,-40],zoom:15,n:[.3,-1,-.5]})}
};
