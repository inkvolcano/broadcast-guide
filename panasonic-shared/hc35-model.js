/* 3D model of the Panasonic studio handy cameras AK-HC3800, AK-HC3500A and AK-HC3500 (one housing). HC35_BUILD(k, id), id = 'hc3800', 'hc3500a' or 'hc3500'.
   Built in millimetres, 1 unit = 30 mm. Housing and AK-HC3800 parts are measured from the five views of the size drawing in the AK-HC3800G manual (page 32, 135 x 260 x 367.5 mm);
   the parts that differ on the AK-HC3500 and AK-HC3500A from the figures on pages 7 and 8 of the AK-HC3500A manual. Colours come from the photos in the maker's AK-HC3500A brochure.
   x runs from the front of the lens mount (0) to the rear (367.5), y is up from the foot, z = 0 is the lens axis, +z is the left side of the camera. */
window.HC35_BUILD=(k,id)=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,DEEP,SIL,NI,STEEL,GOLD,MILK,WH,RUB,rb,rect,G,tx,screw,skin,bnc,lz,rc,holed,plate,tube}=t,PI=Math.PI,H8=id=='hc3800';
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-184/30,-4.35,0);k.scene.add(M);
 const BODY=rough('#121317','body',{roughness:.6,metalness:.15}),COV=rough('#1a1c21','cover',{roughness:.5,metalness:.25}),PAN=mt('#15161a',{roughness:.7}),SCR=mt('#1c1d20',{metalness:.5,roughness:.4}),OR=mt('#d8620c',{roughness:.5}),INK='#e4e7e8',GRN=mt('#3f8d5c',{roughness:.3}),LENSG=mt('#1c3442',{metalness:.7,roughness:.08});
 const lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),put=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const L=k.face(M,'left'),R=k.face(M,'right'),F=k.face(M,'front'),B=k.face(M,'rear'),U=k.face(M,'top'),D=k.face(M,'bottom');
 const lp=(o,x,y,z)=>put(L,o,x,y,z),rp=(o,x,y,z)=>put(R,o,-x,y,z),fp=(o,u,y,x)=>put(F,o,u-75.4,y,-x),bp=(o,u,y,x)=>put(B,o,u-60,y,x),up=(o,x,z,y)=>put(U,o,x,-z,y);
 const lab=(s,h=2.6,o={})=>tx(s,h,{color:INK,w:500,...o});
 /* a slab cut to a side outline, from z0 to z1 */
 const slab=(p,z0,z1,m=BODY,b=1)=>put(M,plate(p,z1-z0,m,b),0,0,z0);
 /* a slab cut to a front outline (u, y), from x0 to x1 */
 const fslab=(p,x0,x1,m=BODY,b=1)=>put(F,plate(p.map(([u,y,r])=>[u-75.4,y,r]),x1-x0,m,b),0,0,-x1);
 const bslab=(p,x0,x1,m=BODY,b=1)=>put(B,plate(p.map(([u,y,r])=>[u-60,y,r]),x1-x0,m,b),0,0,x0);

 /* ---- small parts ---- */
 const btn=(r,ro=r*1.5,m=RUB)=>G([k.ring(ro,r*1.06,1,BLK)],[k.cyl(ro,.1,DEEP)],[k.cyl(r,2.2,m,{top:r*.93})],[k.ring(r*.45,r*.36,.15,'#3a3d40'),0,0,2.2]);
 const led=(r=1.6,m=MILK)=>G([k.ring(r*1.35,r,.35,BLK)],[k.cyl(r,.3,m)]);
 const ball=(r,m)=>k.mesh(new T.SphereGeometry(r,20,14),m);
 /* small lever in an upright slot: at 1 up, 0 middle, -1 down */
 const slot=(w,h,at=0,m='#25272a')=>{const c=k.cyl(w*.3,2.4,mt(m,{roughness:.5}),{top:w*.24}),g=G([rb(w,h,.4,w/2,BLK,.05)],[rb(w*.72,h*.82,.5,w*.36,DEEP,0)]);c.rotation.x=-at*.45;put(g,c,0,at*(h/2-w*.55),.3);return g};
 const bat=(r=3.4)=>{const s=G([k.cyl(.75,6,SIL,{top:1.15})],[ball(1.2,SIL),0,0,6]);s.rotation.x=.05;return G([k.cyl(r*1.25,.8,BLK)],[k.cyl(r,2,BLK),0,0,.8],[k.ring(r*.7,1.3,1,STEEL),0,0,2.6],[s,0,0,2.4])};
 const knob=(r,h,a=0,m=BLK)=>{const g=G([k.cyl(r*1.2,.5,DEEP)],[k.cyl(r,h,m,{top:r*.86}),0,0,.3]);for(let i=0;i<24;i++){const q=k.box(.35,.6,h*.8,m),b=i/24*2*PI;q.position.set(Math.cos(b)*r*.95,Math.sin(b)*r*.95,h*.45);q.rotation.z=b;g.add(q)}const l=rect(.6,r*.6,.12,WH);put(g,l,0,r*.42,h+.3);g.rotation.z=a;return g};
 const pointer=(r,a)=>{const g=G([k.cyl(r*1.08,.5,DEEP)],[k.cyl(r,1.4,BLK),0,0,.3],[rb(r*.62,r*1.9,5.2,r*.2,BLK,.3),0,0,1.6],[rect(.7,r*.8,.12,WH),0,r*.45,6.8]);g.rotation.z=a;return g};
 const slide=(w,h,at,vert,m)=>{const g=G([rb(w,h,.3,.8,'#0a0b0c',0)]),kw=vert?w*.82:w*.52,kh=vert?h*.46:h*.88,b=rb(kw,kh,2,.4,m||BLK,.2);put(g,b,vert?0:at*(w-kw)*.42,vert?at*(h-kh)*.42:0,.25);for(const i of[-1,0,1])put(b,vert?rect(kw*.8,.35,.4,'#2a2c2f'):rect(.35,kh*.8,.4,m?'#a84a08':'#2a2c2f'),vert?0:i*kw*.24,vert?i*kh*.24:0,1.9);return g};
 const ears=(n,r)=>{const g=new T.Group;for(let i=0;i<n;i++){const a=i/n*2*PI+.5,q=rect(r*.14,r*.24,.3,STEEL);q.position.set(Math.cos(a)*r,Math.sin(a)*r,0);q.rotation.z=a;g.add(q)}return g};
 const PINS={4:[[-1,1],[1,1],[-1,-1],[1,-1]].map(p=>p.map(v=>v*.42)),6:[...[.5,1.55,2.6,3.65,4.7].map(a=>[Math.cos(a)*.6,Math.sin(a)*.6]),[0,0]],10:[[-.27,.65],[.27,.65],[-.65,.27],[0,.27],[.65,.27],[-.65,-.27],[0,-.27],[.65,-.27],[-.27,-.65],[.27,-.65]],12:[[-.33,.8],[.33,.8],[-.75,.45],[0,.45],[.75,.45],[-.85,-.05],[-.3,-.05],[.3,-.05],[.85,-.05],[-.5,-.6],[.5,-.6],[0,-.85]].map(p=>p.map(v=>v*.82)),20:[2,4,4,4,4,2].flatMap((n,j)=>lin(0,n-1,Math.max(1,n-1)).map(i=>[(i-(n-1)/2)*.37,(2.5-j)*.29]))};
 /* round push-pull connector, sockets or pins */
 const round=(r,n,male)=>{const i=r*.66,g=G([lz([[r,0],[r,1.2],[r*.95,1.5],[r*.9,1.5],[r*.9,3.2],[r*.8,3.5],[i,3.5],[i,.8],[0,.8]],NI)],[k.cyl(i*.96,2.2,'#101113')],[ears(4,r*.79),0,0,3.45]);for(const[x,y]of PINS[n])put(g,male?k.cyl(i*.07,1,GOLD):G([k.ring(i*.1,i*.065,.1,'#565a5d')],[k.cyl(i*.065,.06,DEEP)]),x*i,y*i,2.2);return g};
 const xlrF=(r,n=3,rot=0,push=1)=>{const i=r*.72,g=G([k.ring(r,r*.9,1.4,SIL)],[k.ring(r*.9,i,1.8,STEEL)],[k.cyl(i,.8,'#0d0e0f')]),f=[],c=G();for(let a=-40;a<=220;a+=10)f.push([Math.cos(a*PI/180)*i*.94,Math.sin(a*PI/180)*-i*.94]);
  c.add(k.ext(k.shape(f),1.4,'#17181a',.1));const P=n==3?[[-.36,-.02],[.36,-.02],[0,-.46]]:[[.54,.12],[.38,-.36],[0,-.6],[-.38,-.36],[-.54,.12]];for(const[x,y]of P)put(c,G([k.ring(i*.17,i*.12,.12,'#5a5e61')],[k.cyl(i*.12,.06,DEEP)]),x*i,y*i,1.4);g.add(c);
  if(push){put(g,rb(r*.52,r*.4,1.4,.3,STEEL,.1),0,r*.95,0);put(g,rb(r*.95,r*.52,1.7,1,STEEL,.2),0,r*1.38,0);put(g,tx('PUSH',r*.2,{color:'#25282a',w:600}),0,r*1.38,1.78)}g.rotation.z=rot;return g};
 const cross=(r,o)=>G([k.ring(r*1.3,r*1.05,.12,'#08090a')],[screw(r,o||SCR,.9)]);

 /* ---- core of the housing ---- */
 slab([[14.5,58],[14.5,64],[13.5,70],[13.5,142],[14.5,168,4],[22,177,6],[108,177],[152,182],[205,184.5],[300,184.5],[300,58]],-45,44.6);
 slab([[14.5,10],[14.5,60],[93,60],[84,47],[70,14,8],[64,10]],-26,44.6);slab([[16.5,10,1],[16.5,60],[87,60],[84,54,2],[62,10,4]],43,54);
 fslab([[24,30,5],[13,33,3],[13,58,3],[18,60],[49.6,60],[49.6,10],[37,10],[28,16,6]],49,72);slab([[49,34],[83,34],[94,50],[106,60.5],[106,71],[49,71]],-62.2,-44);
 /* lower rear part */
 slab([[205,65],[224,65],[300,65],[300,3],[258,3,3],[245,9,4],[226,45,6]],-55.5,54);
 bslab([[5.5,3,5],[5.5,58,6],[8,64],[15,78,8],[16,92],[97,92],[112,68],[115.5,60,4],[115.5,3,5]],292,322);
 slab([[228,8],[258,8],[250,20],[228,56]],-48,48);
 slab([[309.5,8,3],[309.5,56,3],[231,56,5],[227,50,3],[249,13,6],[257,8,3]],-75,-50,BODY,4);

 /* ---- side covers ---- */
 const span=(p,x)=>{const y=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[0]<=x)!=(b[0]<=x))y.push(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))}return[Math.min(...y),Math.max(...y)]};
 const cover=(s,out,inn,ze,zf,xs)=>{const o=rc(out,8),n=rc(inn,8),g=new T.Group;g.add(skin([o.map(([x,y])=>[x,y,s*ze]),n.map(([x,y])=>[x,y,s*zf(x)])],COV,{ring:true,lim:.55}));g.add(skin([o.map(([x,y])=>[x,y,s*(ze-1.5)]),o.map(([x,y])=>[x,y,s*ze])],COV,{ring:true}));
  const x0=Math.min(...n.map(p=>p[0]))+.02,x1=Math.max(...n.map(p=>p[0]))-.02,X=[...new Set([x0,x0+.6,x0+1.6,x0+3,...lin(x0+5,x1-22,18),...lin(x1-20,x1-3,9),x1-1.6,x1-.6,x1])];g.add(skin(X.map(x=>{const[a,b]=span(n,x);return[[x,a,s*zf(x)],[x,b,s*zf(x)]]}),COV,{lim:.8}));M.add(g);return g};
 const OL=[[16.5,60,1],[16.5,175,8],[80,175],[155,181,20],[180,183],[256,183,6],[277,168,10],[297,95,10],[297,60,1]],IL=[[29,73,7],[29,162,6],[95,161.5],[150,165.5,20],[185,170,20],[240,170,6],[261,157,12],[275,95,10],[277,73,8]];
 cover(1,OL,IL,45.5,()=>59.6);
 const zr=x=>{const a=[[14,53],[24,57.5],[45,61.5],[100,64],[180,67],[255,69],[300,70]];let i=1;while(i<a.length-1&&x>a[i][0])i++;const p=a[i-1],q=a[i];return p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0])};
 const OR_=[[16,60,1],[16,175,8],[80,175],[155,181,20],[180,183],[262,183,14],[279,165,14],[297,92,10],[297,63,9],[200,61.5],[105,60]],IR=[[24,73.6,2],[24,161.5,2],[95,161.5],[150,164,20],[185,170,20],[246,170,8],[260,155,12],[275,95,10],[277,73.6,9]];
 cover(-1,[OR_[0],...OR_.slice(1)],[[24,73.6,2],[24,161.5,2],[95,161.5],[150,164,20],[185,170,20],[246,170,8],[260,155,12],[275,95,10],[277,73.6,9],[200,73.6],[105,73.6]],45.5,zr);
 /* seam on the left cover */
 {const q=[[84,168.5,55],[86,162.5,59.65],[123,108,59.65],[129,100.5,59.65],[138,94.5,59.65],[150,91,59.65],[160,90.6,59.65],[275.6,90.6,59.65]];M.add(tube(q,.35,mt('#050506'),.3,160))}
 /* cooling slots in the right cover */
 {const yo=x=>{const[,b]=span(rc(OR_,8),x);return b},yi=x=>span(rc(IR,8),x)[1];for(let i=0;i<18;i++){const x=113+i*7,a=yo(x),b=yi(x),y=(a+b)/2,z0=45.5,z1=zr(x),q=k.ext(k.shape([[-3.6,-2.9],[-1.6,-2.9],[3.6,2.9],[1.6,2.9]].map(([p,v])=>[-p,v])),.3,DEEP,0),g=new T.Group;g.add(q);rp(g,x,y,(z0+z1)/2+.15);g.rotation.x=-Math.atan2(z1-z0,a-b);q.scale.y=1.5}
  for(let i=0;i<18;i++){const x=125+i*7,b=73.6,a=61.8,y=(a+b)/2,z1=zr(x),q=k.ext(k.shape([[3.6,-2.9],[1.6,-2.9],[-3.6,2.9],[-1.6,2.9]].map(([p,v])=>[-p,v]).reverse()),.3,DEEP,0),g=new T.Group;g.add(q);rp(g,x,y,(45.5+z1)/2+.15);g.rotation.x=Math.atan2(z1-45.5,b-a);q.scale.y=1.5;q.scale.x=-1}}
 for(const[x,y,a]of[[45,167.5,-.8],[25.5,69,.8],[260,175.5,-.8]]){const s=cross(3.2);s.rotation.x=a;lp(s,x,y,52.4)}
 for(const[x,y,a]of[[25,167.5,-.6],[25,69,.6],[259,176,-.9]]){const s=cross(3.2);s.rotation.x=a;rp(s,x,y,x<30?51.6:58)}

 /* ---- hump at the rear with the connection panels ---- */
 const HP=[[290,184.5],[333,184.5,16],[357,158,22],[366,121,4],[367.3,117,1],[363,113],[326,90.5],[322,84],[290,84]];
 slab(HP,40.6,44);slab(HP,-37,-33.6);
 const pd=[343.4,160],pe=[354.4,110.8];
 slab([[290,184],[330,181.5,10],pd,pe,[326,90],[290,84]],22.5,41,BODY,.4);slab([[290,184],[330,181.5,10],pd,pe,[326,90],[290,84]],-34,-23,BODY,.4);
 slab([[290,184],[296,184],[318,180],[318,161],pd,pe,[326,90],[290,84]],-23.2,22.7,BODY,.2);
 /* covers beside the hump: strap ring and shoulder strap fittings */
 slab([[293,162,2],[343,162,2],[354,116,2],[330,102],[312,92,2],[303,92],[297,112]],43.6,47.4,COV,.6);
 {const g=G([k.cyl(7,2.4,BLK)],[k.cyl(5.6,6,SIL,{top:5.2}),0,0,2.4],[k.cyl(3,6,SIL),0,0,7],[k.cyl(5,3,SIL),0,0,12]);k.part('strap',lp(g,322,172,43.8),{zoom:5})}
 {const g=G([k.cyl(6.6,1.6,BLK)],[k.cyl(5,H8?8:9,H8?BLK:SIL,{top:4.8}),0,0,1.6],...(H8?[]:[[k.cyl(2.4,5,SIL),0,0,10],[k.cyl(5,3,SIL),0,0,14]]));k.part('strap',rp(g,41,248,14.6),{zoom:5})}

 /* ---- upper rear panel ---- */
 const th=Math.atan2(pe[0]-pd[0],pd[1]-pe[1]),P=new T.Group,YC=(pd[1]+pe[1])/2;put(B,P,0,YC,(pd[0]+pe[0])/2+.05);P.rotation.x=-th;const cs=Math.cos(th),pp=(o,u,y,z=0)=>put(P,o,u-60,(y-YC)/cs,z+1.2);
 put(P,rb(73,49.4/cs,1.2,2.2,PAN,.15),-4.5,0,0);for(const[u,y]of[[21.8,157.4],[89.2,157.4],[21.8,113.4],[89.2,113.4]])pp(cross(2.1),u,y);
 const I=new T.Group,ti=Math.atan2(20.8,28.4);put(B,I,0,100.4,340.4);I.rotation.x=PI/2-ti;const ip=(o,u,y,z=0)=>put(I,o,u-60,(y-100.4)/Math.sin(ti),z);put(I,rb(73,34.4,1.4,1,PAN,.2),-4.5,0,0);
 if(H8){
  pp(lab('CALL'),32,152.3);k.part('callled',pp(led(1.7),32,148),{zoom:3.5});k.part('call',pp(btn(3.9,5.8),32,140),{zoom:3.5,press:1});
  pp(lab('PGM'),49,147.2);k.part('pgm',pp(knob(4.6,8),49,140),{zoom:3.5,turn:1});pp(lab('LEVEL'),49,130.6);k.part('level',pp(knob(4.6,8),49,123.5),{zoom:3.5,turn:1});
  pp(lab('TALK'),32,129.6);for(const[s,y]of[['ON',125.8],['OFF',122.8],['PTT',120]])pp(lab(s,2.3),23.3,y);k.part('talk',pp(bat(3.4),32,123.5),{zoom:3.5});
  pp(lab('OPT'),79.5,152.6);k.part('optled',pp(led(1.9),79.8,148),{zoom:3.5});pp(lab('INCOM'),40,113);
  k.part('incom',ip(xlrF(9.4,5,-PI/2,1),39.5,96.4,1.4),{zoom:4.5});for(const u of[21.5,89.3])ip(screw(1.7,SCR,.7),u,91.4,1.4);
 }else{
  k.part('optled',pp(led(1.7),30,155.6),{zoom:3.5});pp(lab('OPT'),37.4,155.6);k.part('light',pp(slot(4.4,8.4,0),30,147.7),{zoom:3.5});pp(lab('ON ●',2),23.6,149);pp(lab('OFF ●',2),23.4,146.2);pp(lab('LIGHT',2.2),30,140.5);
  for(const[id,u,s]of[['reta',46.7,'RET A'],['retb',64.2,'RET B']]){k.part(id,pp(pointer(5,.93),u,148),{zoom:3.5,turn:1});pp(lab(s,2.2),u,140.5);[[-7.2,5.4],[-2.5,8.3],[2.5,8.3],[7,5.4]].forEach(([a,b],i)=>{pp(lab(String(i+1),2),u+a,148+b);pp(k.cyl(.3,.1,WH),u+a*.8,148+b*.78)})}
  k.part('callled',pp(led(1.7,GRN),81,155.8),{zoom:3.5});k.part('call',pp(btn(3.9,5.2),81,147.7),{zoom:3.5,press:1});pp(lab('CALL',2.2),81,140.5);
  for(const[a,b]of[[21,54.5],[56.5,90]]){const w=b-a,h=27/cs,g=new T.Group;for(const s of[-1,1]){put(g,rect(w,.3,.06,INK),0,s*h/2,0);put(g,rect(.3,h,.06,INK),s*w/2,0,0)}pp(g,(a+b)/2,125.2)}
  const V=[['pgm11','PGM 1',30,130.8],['pgm12','PGM 2',46.7,130.8],['pgm21','PGM 1',64.2,130.8],['pgm22','PGM 2',81,130.8],['level1','LEVEL',46.7,117],['level2','LEVEL',64.2,117]];for(const[i,s,u,y]of V){k.part(i,pp(knob(3.5,7,PI-.35),u,y),{zoom:3,turn:1});pp(lab(s,2.2),u,y+6.2)}
  for(const[n,u,d]of[[1,30,1],[2,81,-1]]){k.part('talk'+n,pp(bat(2.7),u,117),{zoom:3});pp(lab('TALK'),u,123.4);k.part('tled'+n,pp(led(1.6,GRN),u+d*8,123.2),{zoom:3});for(const[s,y]of[['ON',118.4],['OFF',116.2],['PTT',114.2]])pp(lab(s,1.7),u+d*8,y);ip(lab('INCOM '+n,2),n==1?40.4:70.6,108.6,1.5)}
  for(const[n,u,r]of[[1,40.5,1],[2,70.5,-1]])k.part('incom'+n,ip(xlrF(9.6,5,r*PI/2,0),u,95,1.4),{zoom:4.5});ip(rect(.25,34,.1,DEEP),55.4,100.4,1.4);
  /* guard bar over the two connectors */
  const g=new T.Group,pt=[[-30.5,0,0],[-30.5,0,10],[-28,0,13.5],[28,0,13.5],[30.5,0,10],[30.5,0,0]].map(([x,y,z])=>[x,y+(z>1?-2:0),z]);g.add(tube(pt,2.1,BLK,.2));for(const s of[-1,1])put(g,k.cyl(3.2,3,BLK),s*30.5,0,0);ip(g,55.5,106.5,1.4);
  for(const u of[24.6,86.4])ip(rb(7.6,9,3,1,BLK,.3),u,91.6,1);
 }

 /* ---- connector for the rear viewfinder, and its slot on top ---- */
 {const o=[[-13,5.6,2],[13,5.6,2],[11.4,-5.6,2],[-11.4,-5.6,2]],g=G([plate([[-14.2,7.4,2.4],[14.2,7.4,2.4],[12.6,-7.4,2.4],[-12.6,-7.4,2.4]],1,BLK,.2)],[plate(o.map(([x,y,r])=>[x*.86,y*.78,r]),4.4,NI,.3),0,0,.6],[plate(o.map(([x,y,r])=>[x*.79,y*.66,r]),4.55,BLK,.05),0,0,.55]);
  for(const[n,y]of[[10,2.2],[9,0],[10,-2.2]])for(let i=0;i<n;i++)put(g,G([k.ring(.62,.4,.06,NI)],[k.cyl(.4,.04,DEEP)]),(i-(n-1)/2)*1.95,y,5.1);for(const s of[-1,1])put(g,cross(1.9),s*16.3,0,0);k.part('rearvf',bp(g,61,170,318),{zoom:5});
  const v=new T.Group;put(v,rb(45,44,2.2,3,BODY,.3),294,0,184.2);for(const s of[-1,1]){const q=k.ext(k.shape([[272,s*21.5],[272,s*4],[303,s*11.5],[303,s*21.5]].map(([x,z])=>[x,z])),2,COV,.2);put(v,q,0,0,186);put(v,screw(2.7,SCR,.8),275.5,s*17.4,188)}put(v,screw(2.7,SCR,.8),299,0,186.3);U.add(v)}

 /* ---- top ---- */
 {const pl=plate([[157,-40,2],[157,40,2],[314,40,2],[314,-40,2]].map(([x,z])=>[x,-z]),1.2,COV,.3);put(U,pl,0,0,184);
  for(let i=0;i<12;i++)up(rect(61.5,2.6,1.1,BODY),237,-26.6+i*4.84,185.1);for(const s of[-1,1])up(rect(128,2.4,.9,BODY),239,s*32.5,185.1);
  for(const x of[162,235,243,302,310])for(const s of[-1,1])if(x!=162||s>0)up(screw(x==243||x==302?3:2,SCR,x==243||x==302?1.6:.8),x,s*35.4,185.2)}
 for(const s of[1,-1]){const q=new T.Group;put(q,rb(44,21.4,.8,2.4,COV,.3),0,0,0);if(s<0)for(const x of[-14,13.5])put(q,screw(3.4,SCR,1.8),x,-5,.8);else put(q,screw(0.01,SCR,.1),0,0,0);const w=new T.Group;w.add(q);up(w,130,s*28.4,179.6);w.rotation.y=-.113}
 for(const x of[117,147])up(screw(3.6,SCR,1.6),x,33,x<120?178.6:181.8);

 /* ---- handle ---- */
 const HN=[[25,250,1],[25,257,3],[70,257],[75,259.5],[150,259.5,10],[165,253,6],[174,243],[193,211],[202,199,6],[202,188],[179,188],[179,194,3],[151,236,14],[82,236.6,4],[73,233,8],[62,242,10],[50,241,8],[48,230,3],[49,226],[36,226],[35,236,5],[25,242,2]];
 slab(HN,-15,15,BODY,2.6);for(const s of[-1,1])M.add(tube([[27,252.6,s*15],[150,252.6,s*15],[162,248.5,s*15],[172,234,s*15],[192,203,s*15]],.25,mt('#070708'),.3,120));
 slab([[177,184],[177,190,1],[204,190,1],[204,184]],-25.5,25.5,BODY,.4);for(const s of[-1,1])up(screw(4,SCR,1.6),187,s*20.6,190);
 up(rb(48,27,.8,4,PAN,.2),50,0,256.8);k.part('ptt',up(btn(4,6.2),34.5,0,257.5),{zoom:4,press:1});k.part('gret',up(btn(4,6.2),54,0,257.5),{zoom:4,press:1});
 for(const[s,x]of[['PTT',45],['RET',64.6]]){const q=lab(s,2.6),g=new T.Group;g.add(rb(4,10.6,.25,.8,BLK,0));put(g,q,0,0,.3);q.rotation.z=PI/2;up(g,x,0,257.6)}
 for(const s of[-1,1])up(screw(1.9,SCR,.7),27.5,s*9.7,257.5);up(rb(20,12,.4,4,COV,.1),126.5,0,259.4);up(G([k.ring(2.8,2,.3,STEEL)],[k.cyl(2,.1,DEEP)]),126.5,0,259.8);for(const x of[80.5,144])up(screw(1.9,SCR,.6),x,0,259.4);
 fp(cross(3),67.4,248,25);fp(cross(3),83.3,248,25);
 /* tally lamp and its switch on the sloping rear side */
 {const S=new T.Group,a=[173.5,243.5],b=[194,209.5],c=Math.atan2(b[0]-a[0],a[1]-b[1]);put(B,S,0,(a[1]+b[1])/2,(a[0]+b[0])/2-.4);S.rotation.x=-c;const e=1/Math.cos(c);put(S,rb(17,38,1.2,1,PAN,.2),0,0,0);put(S,rb(16.4,7,3.4,2,PAN,.8),0,16,0);put(S,rb(16.4,5.6,3.4,2,PAN,.8),0,-17,0);
  k.part('btally',put(S,G([k.ring(3.6,2.7,1.2,BLK)],[k.cyl(2.6,1,MILK)],[(()=>{const q=ball(2.6,MILK);q.scale.z=.55;return q})(),0,0,1]),0,(234-226.5)*e,1.1),{zoom:4});const g=G([rb(12.4,13,.8,1.4,BLK,.1)]),l=slot(3.4,7.4,1);l.rotation.z=-PI/2;put(g,l,0,2,.8);put(g,lab('OFF  ON',2.2),0,-3.6,.85);k.part('btsw',put(S,g,0,(225.4-226.5)*e,1),{zoom:4})}

 /* ---- viewfinder mount ---- */
 {const v=new T.Group;const ax=o=>{const g=new T.Group;g.add(o);g.rotation.y=-PI/2;return g};
  const ringp=[[18.5,-8],[18.5,-22],[17.6,-23],[0,-23]];v.add((()=>{const g=k.face(v,'front',0,214,0);g.add(lz([[15.6,-6],[17.4,-6],[18.4,-7.2],[18.4,-21.4],[17.4,-23],[0,-23]],BLK));for(let i=0;i<30;i++){const a=i/30*2*PI,q=k.box(1.6,.8,12.6,BLK);q.position.set(Math.cos(a)*18.4,Math.sin(a)*18.4,-14.4);q.rotation.z=a;g.add(q)}
   put(g,rb(29.4,22,3,1,BLK,.3),0,-.4,-7);put(g,k.ext(k.shape([[-14.7,-2.6],[14.7,-2.6],[14.7,-.4],[-14.7,-.4]]),5.6,BLK,.3),0,12.6+0,-6.6);put(g,k.ext(k.shape([[-14.7,-2.2],[14.7,-2.2],[14.7,.4],[-14.7,.4]]),5.6,BLK,.3),0,-11.6,-6.6);
   for(const y of[5.2,-4.6])put(g,G([k.ring(3.8,2.6,1.4,SCR)],[k.cyl(2.6,.8,SCR)],[k.cyl(1.9,.1,DEEP,{seg:6}),0,0,.8]),0,y,-4.1);for(const x of[-9,9])put(g,G([k.ring(2.3,1.6,.2,STEEL)],[k.cyl(1.6,.1,DEEP)]),x,-1.5,-4);return new T.Group})());
  for(const s of[-1,1]){put(v,plate([[23,202,1],[23,221],[51,221],[51,202,1]],17,BLK,.6),0,0,s*29.5-8.5);const c=G([k.cyl(4,31,SIL)],[k.cyl(5.4,2.4,BLK),0,0,29.6]);c.rotation.y=PI/2;put(v,c,51,210.3,s*29.5);const e=k.face(v,'front',23,210.3,s*29.5);e.add(G([k.cyl(5.4,1.2,BLK)],[screw(3.8,SCR,1),0,0,1.2]));
   const u=k.face(v,'top',0,221,0),l=new T.Group;put(l,k.cyl(8,7.4,BLK),0,0,0);put(l,k.ext(k.shape([[-3,-5.6],[-21,-3.4],[-21.5,0],[-21,3.4],[-3,5.6]]),4.4,BLK,.6),0,0,.4);put(l,tx('LOCK',2.2,{color:INK,w:500}),0,-1,7.45);put(u,l,42,-s*29.5,0);k.part('vflock',l,{zoom:6})}
  put(v,plate([[25,203],[25,219],[51,219],[51,203]],42.5,BLK,.4),0,0,-21.2);
  put(v,plate([[37,199.5],[37,203],[64,203],[64,199.5]],50,BLK,.3),0,0,-25);
  k.part('vfmount',(M.add(v),v),{zoom:9})}
 {if(!H8)put(M,plate([[22,177],[25,187,1],[36,188],[36,177]],64,BODY,.6),0,0,-24.6);const o=plate([...(H8?[[22,177],[25,187,1],[34.5,188]]:[[34.5,177]]),[36,200.6,1.6],[78,200.6,7],[86,195,2],[97,179,4],[104,177]],78,BODY,.6);put(M,o,0,0,-38.6);
  for(let i=0;i<10;i++)fp(rb(2,7.6,.2,1,DEEP,0),57.3+i*4,192.7,35.1);fp(plate([[-23,0],[-23,9.5,2],[23,9.5,2],[23,0]],2,BODY,.2),75.4,177.2,24.6);for(const u of[57.6,93.2])fp(cross(2.9),u,182,22.4)}
 /* left plate of this block */
 {const g=new T.Group;put(g,plate([[36,177.6],[36,198.8,2],[78,198.8,6],[85,194,3],[95.5,177.6,1]],1,PAN,.2),0,0,0);const q=(o,x,y,z=1)=>put(g,o,x,y,z);
  if(H8){for(let i=0;i<4;i++){const x=48.4+i*8.95,l=G([rb(3.2,3.2,.2,.4,'#e9eceb',0)],[rb(2.8,2.8,.3,.3,'#1b1d20',0)],[lab(String(i+1),2),0,0,.32]);k.part('ndled',q(l,x,193.4),{zoom:4})}q(lab('ND FILTER',2.5),61.8,189.3);q(lab('<',3.4),48,184);q(lab('>',3.4),75,184);for(const x of[55,68.2])k.part('nd',q(btn(2.8,4.1),x,184),{zoom:4,press:1})}
  else{k.part('filtled',q(led(1.4),49,195),{zoom:4});k.part('filter',q(btn(3.6,5.2),49,187.6),{zoom:4,press:1});q(lab('FILTER LOCAL',2.4),49.4,179.9);k.part('monisel',q(pointer(4.8,0),74,187.6),{zoom:4,turn:1});q(lab('MONI SEL',2.4),74,179.9);for(const[s,x,y]of[['Y/C',65.6,192.4],['NAM',68.6,195.8],['R',74,196.2],['G',78.4,195],['B',81.6,192]])q(lab(s,2),x,y)}
  for(const[x,y]of[[39.4,195.6],[90.8,180.2]])q(screw(1.7,SCR,.6),x,y);put(M,g,0,0,39.2)}
 /* viewfinder connector on the right */
 {const g=G([k.ring(10.8,8.4,1.2,BLK)],[lz([[8.4,0],[8.4,3.6],[7.6,4],[6.6,4],[6.6,1],[0,1]],NI)],[rb(9.2,9.2,2.4,1,'#101113',.1)]);for(let i=0;i<20;i++)put(g,G([k.ring(.6,.38,.06,'#6a6e70')],[k.cyl(.38,.04,DEEP)]),(i%5-2)*1.75,(1.5-(i/5|0))*1.9,2.4);put(g,rect(3,1.4,2.4,'#101113'),0,5.3,0);k.part('vf',rp(g,69.7,189.5,38.6),{zoom:4.5});rp(lab('VF',3.2),84.5,189.5,38.75);for(const[x,y]of[[56,196.5],[83.5,182.6]])rp(screw(1.7,SCR,.6),x,y,38.6)}
 if(!H8){k.part('tallyout',fp(round(5.4,4),44,187.6,34),{zoom:4});rp(lab('TALLY OUT',2),46,196.6,38.75)}

 /* ---- front ---- */
 k.part('clamp',fp(G([plate([[-6.8,-6.8,1],[6.8,-6.8,1],[6.8,6.8,1],[-6.8,6.8,1]],8.4,BLK,.6)],[rb(1.8,13.4,.4,.2,DEEP,0),-4,0,8.3],[rb(1.8,13.4,.4,.2,DEEP,0),4,0,8.3],[cross(2.2),0,0,8.4]),35.5,159,13.4),{zoom:5});
 fp(k.box(86,.3,.2,'#060607'),75,167,14);
 for(const u of[41.5,109.4])fp(cross(3.2),u,64.6,14.2);
 if(H8){fp(G([k.ring(11.5,9.6,2,BLK)],[k.cyl(9.6,1,BODY)],[k.cyl(6,2.4,BLK)]),107.5,153.4,13.4)}
 else{/* the two filter knobs, one behind the other */
  const gear=(r,w,s)=>{const g=G([k.cyl(r,w,BLK)]);for(let i=0;i<40;i++){const a=i/40*2*PI;if(Math.abs(Math.sin(a*2.5+PI/2))>.9)continue;const q=k.box(1.2,.6,w*.95,BLK);q.position.set(Math.cos(a)*r,Math.sin(a)*r,w/2);q.rotation.z=a;g.add(q)}const l=tx(s,4,{color:INK,w:600});l.rotation.set(0,PI/2,0);const f=new T.Group;f.add(rect(w*.9,5.6,.2,BLK));f.rotation.y=PI/2;f.position.set(r+.1,0,w/2);g.add(f);l.position.set(r+.5,0,w/2);g.add(l);return g};
  k.part('ccknob',fp(gear(11.3,6,'A'),122.3,147.6,15),{zoom:5,turn:1});k.part('ndknob',fp(G([gear(7.8,6.4,'1')],[k.cyl(5.6,1,COV),0,0,6.4]),122.3,147.6,9),{zoom:5,turn:1});
  for(const s of[0,1])k.part('hanger',fp(G([plate([[0,0,2],[17,0,2],[17,56,2],[0,56,2]],3,BLK,.4)],[cross(2.8),s?4.4:12.6,51.6,3],[cross(2.8),s?4.4:12.6,4,3]),s?112:21,77.4,14),{zoom:7});
  for(const[u,y,o]of[[54,141.4,0],[96,141.4,1],[96,69.6,1]])fp(G([k.ring(4.1,3,1,BLK)],[k.cyl(3,.8,SCR)],[k.cyl(o?1.7:.01,2,SCR)]),u,y,13.6)}

 /* lens mount, 2/3-inch bayonet */
 {const m=new T.Group,C=(r,n=72)=>lin(0,2*PI,n).slice(1).map(a=>[Math.cos(a)*r,Math.sin(a)*r]),e=26.9,s=[];
  for(let i=0;i<240;i++){const a=i/120*PI,c=Math.cos(a),q=Math.sin(a);let r=H8?38.2:36;for(const x of[-e,e])for(const y of[-e,e]){const d=c*x+q*y,w=Math.abs(-q*x+c*y);if(d>0){if(w<5.4)r=Math.max(r,d+Math.sqrt(29.2-w*w));else if(w<9)r=Math.max(r,37+(9-w)*.4)}}s.push([c*r,q*r])}
  put(m,k.plate(s,2,BODY,.3),0,0,-15);for(const x of[-e,e])for(const y of[-e,e])put(m,H8?G([k.ring(3,1,.8,SCR)],[k.cyl(1.2,.1,DEEP)]):cross(3),x,y,-13);
  const f=-1;/* front edge of the ring */
  m.add(lz([[H8?33.4:35.2,-13],[H8?33.4:35.2,f-.6],[H8?33:34.8,f],[28.4,f],[28,f-.4],[28,-12]],BLK));
  if(H8)for(let i=0;i<72;i++){if(i>60&&i<66)continue;const a=i/72*2*PI,q=k.box(.9,1.5,11,BLK);q.position.set(Math.cos(a)*33.4,Math.sin(a)*33.4,f-6.2);q.rotation.z=a;m.add(q)}else for(let i=0;i<64;i++){const q=k.box(.5,1.2,7,BLK),a=i/64*2*PI;q.position.set(Math.cos(a)*35.2,Math.sin(a)*35.2,f-8);q.rotation.z=a;m.add(q)}
  const arc=(a0,a1,r0,r1,d,mm,z)=>put(m,k.ext(k.shape([...lin(a0,a1,16).map(a=>[Math.cos(a*PI/180)*r1,Math.sin(a*PI/180)*r1]),...lin(a1,a0,16).map(a=>[Math.cos(a*PI/180)*r0,Math.sin(a*PI/180)*r0])]),d,mm,0),0,0,z);
  for(const[a,b]of[[60,120],[182,240],[300,358]])arc(a,b,25.4,28.3,2.4,BLK,f-2.8);
  m.add(lz([[28,-5],[20.9,-5],[20.9,-11],[20.4,-11]],mt('#6c7174',{metalness:.8,roughness:.4})));for(const[a,b]of[[8,40],[140,172],[188,212],[222,262],[278,318],[328,352]])arc(a,b,22.4,26.6,.06,'#33363a',-4.98);
  put(m,holed([[-5.5,-3.4,.6],[5.5,-3.4,.6],[5.5,3.4,.6],[-5.5,3.4,.6]],[[[-1.8,-3.3],[1.8,-3.3],[1.8,0,1.6],[-1.8,0,1.6]]],1,BLK),0,24.4,-5);for(const x of[-3.7,3.7])put(m,screw(1.3,SCR,.3),x,25.2,-4);
  const w=lin(0,2*PI,80).slice(1).map(a=>[Math.cos(a)*14.5,Math.max(-12.4,Math.min(12.4,Math.sin(a)*14.5))]);put(m,holed(C(20.6),[w],1.4,BLK),0,0,-10.6);put(m,k.plate(w,.2,LENSG,0),0,0,-11.2);
  for(const[a,b]of[[-15.4,8.7],[15.2,9.1],[0,-17.4]])put(m,screw(1.7,SCR,.3),a,b,-9.2);
  k.part('mount',fp(m,75.4,104.5,0),{zoom:8.5});
  const Q=H8?[[33,-9],[38,-14.5,4],[45,-20,3],[44,-25,3],[40,-28,3],[34,-25],[27,-23],[24,-24],[27,-19]]:[[21.7,18.7],[31,23],[44,25.6,4],[47,18.5,4],[45,14.4,3],[34.5,6],[26.6,2.5],[24,11]];
  k.part('lever',fp(plate(Q,H8?5:4.6,BLK,.5),75.4,104.5,H8?8:4.6),{zoom:6});if(!H8)for(const[a,b]of[[24.4,17],[28.7,8]])fp(screw(2,SCR,.6),75.4+a,104.5+b,.1)}

 /* front control panel: the box bulges forward */
 {const g=plate([[15,10],[15,64],[10.6,60,2],[8.4,53],[4.6,38,3],[5.4,30],[6.4,18,1],[11,12.4,1]],69.4,BODY,.8);put(M,g,0,0,-25);
  const A=new T.Group,an=Math.atan2(8.4-4.7,53-38);put(F,A,0,45.5,-6.5);A.rotation.x=-an;const q=(o,u,y,z=.3)=>put(A,o,u-75.4,(y-45.5)/Math.cos(an),z);
  const by=H8?0:2,ty=H8?0:-1;q(plate([[-24,-11],[-24,12.6,2],[42.4,12.6,2],[42.4,-11]],.3,PAN,.05),75.4,45.5,0);
  if(H8)q(lab('AUTO W/B BAL',2.7),63.4,49.8);else{q(lab('AUTO',2.8),66,53);q(lab('W/B BAL',2.8),66,49.3)}q(lab('AWB',2.4),55.8,46);q(lab('ABB',2.4),55.8,36.6);q(rect(.25,5.6,.05,INK),57.8,41.2);
  k.part('awb',q(G([rb(14.6,12.4,.7,1.2,BLK,.2)],[rb(12.6,8.8,.8,.6,DEEP,0)],[slot(4.2,8,0),0,0,.7]),66,40.2),{zoom:3.4});
  k.part('shutter',q(G([rb(17,23.4,.7,1,BLK,.2)],[rb(14,14,.8,.6,DEEP,0),0,1],[slot(4.2,8,0),0,0,.7]),84,40.6),{zoom:3.4});for(const[s,y]of[['OFF',46.4],['ON',41.4],['SEL',35.4]])q(lab(s,2.1),95,y);
  k.part('menu',q(btn(3,5.4),102,40.3),{zoom:3.4,press:1});q(lab('MENU',2.7),H8?109.6:101.6,H8?49.6:50.4);
  const z=(o,u,y,x=5.7)=>fp(o,u,y,x);k.part('user1',z(btn(4.6,7.2),66,24.6),{zoom:3.4,press:1});z(lab(H8?'USER 1':'USER1',2.7),66,14.9,6.2);z(lab('SHUTTER',2.7),84,25.6,5.3);
  k.part('jog',z(knob(5.4,6.6),102,24.2),{zoom:3.4,turn:1});z(lab('SELECT',2.7),102,14.9,6.2);for(const u of H8?[57.4,111]:[57,111])z(screw(2,SCR,.6),u,16.2,6.3)}
 /* microphone and lens connectors */
 {fslab([[13.7,59,3],[49.1,59,3],[49.1,11,2],[28,11,4],[20,20,6],[18,33,4],[13.7,37,3]],48.4,50.4,PAN,.2);k.part('fmic',fp(xlrF(10.4,3,PI/2),34,45.4,48.4),{zoom:4.5});k.part('lens',fp(round(7.2,12),36.4,22.6,48.4),{zoom:4});for(const[u,y]of[[44.6,52.8],[23,37.3],[28,30],[44,16]])fp(screw(2,SCR,.7),u,y,48.4)}
 /* foot for the tripod plate */
 {const g=new T.Group;put(g,plate([[16.5,1,2],[16.5,11],[62,11],[62,1,2]],64,BODY,.5),0,0,-32);put(M,g);for(const s of[-1,1]){put(g,plate([[24,.6],[24,1.4],[56,1.4],[56,.6]],10,BLK,.1),0,0,s*22-5)}
  put(g,plate([[286,2.6],[302,2.6],[302,-.2,1],[322,-.4],[337,3.6,1],[337,7,1],[322,7]],66,BLK,.4),0,0,-33);k.part('tripod',g,{zoom:10,at:[39,1,0],n:[-.35,-1,.25]});for(const x of[290,316])for(const s of[-1,1])put(D,screw(2.2,SCR,.6),x,s*46,-2.9)}
 /* shoulder pad */
 {const arc=(a,b)=>b.map(p=>p),p8=[[100,58],[92,54,4],[82,44,2],[82,21,3],[94,20,3],...lin(0,1,14).map(i=>{const x=98+i*102;return[x,23+18.5*(1-Math.pow((x-150)/52,2))]}),[204,25.5,2],[215,25.5,5],[218,31,4],[206,46,3],[197,58,6]],
   p5=[[99,58],[90,51,5],[79,21,3],[79,12,4],[92,12,3],...lin(0,1,14).map(i=>{const x=98+i*104;return[x,16+19*(1-Math.pow((x-149)/55,2))]}),[212,8,5],[228,7.6,3],[232,12,3],[208,51,4],[200,58,5]];
  k.part('pad',slab(H8?p8:p5,-46,46,RUB,3),{zoom:9,n:[0,-.3,1]});slab([[88,57],[88,62],[215,62],[206,57]],-47,47);
  if(!H8)k.part('slide',rp(G([rb(12.4,9.6,1.6,.8,BLK,.2)],[k.cyl(2,2,STEEL),0,2.4,1.4],[rb(9.4,4,3,1,BLK,.4),0,-2.4,1.4],[lab('PUSH  SLIDE',2),0,7,.6]),151.5,50.4,46.2),{zoom:4})}

 /* ---- left side print and controls ---- */
 {const g=new T.Group,W=35.6,H=23.6;put(g,rb(W,H,.12,.8,H8?'#dfe3e4':'#101114',0));put(g,rb(W-.5,H-.5,.18,.6,'#131418',0));
  if(H8){put(g,lab('ND FILTER',2.7),0,9.2,.2);put(g,rect(W,.25,.2,'#dfe3e4'),0,6.8);['CLEAR','1/4 ND','1/16 ND','1/64 ND'].forEach((s,i)=>{const y=3.8-i*4.05;put(g,G([rb(3.2,3.2,.2,.4,'#e4e7e8',0)],[rb(2.8,2.8,.26,.3,'#131418',0)],[lab(String(i+1),2.1),0,0,.3]),-6.6,y);put(g,lab(s,2.6,{align:'left'}),2.2+(i?i>1?.7:0:-.1),y,.2)})}
  else{put(g,lab('FILTER',2.7),0,8.6,.2);put(g,lab('ND',2.1),-14.6,8.6,.2);put(g,lab('CC',2.1),14.6,8.6,.2);[['CAP','3200K'],['CLEAR','4300K'],['1/4ND','6300K'],['1/16ND','CROSS'],['1/64ND','DF0']].forEach(([a,b],i)=>{const y=5-i*3.55;for(const[s,x,c,ic]of[[i+1,-14.8,'#dfe3e4','#17181a'],['ABCDE'[i],14.8,'#c8371f','#f2f4f4']])put(g,G([rb(3,3,.24,.4,c,0)],[tx(String(s),2.1,{color:ic,w:600}),0,0,.28]),x,y);const p=lab(a,2.1),q=lab(b,2.1);put(g,p,-12.4+a.length*.62,y,.2);put(g,q,12.4-b.length*.62,y,.2)})}
  k.part('ftable',lp(g,51.6,146.3,59.6),{zoom:5});
  /* plate with the camera switches */
  const S=new T.Group,q=(o,x,y,z=1)=>put(S,o,x,y,z),dx=H8?0:-1;put(S,plate([[17,12,3],[17,58,3],[83,58,4],[62,12,3]],1,PAN,.2));for(const[x,y]of[[20.4,54],[79,54],[20.4,16.4],[60,16.4]])q(screw(2,SCR,.7),x,y);
  q(rb(51.5,3.4,.15,.6,'#dfe3e4',0),49.8,54.2,1);q(rb(51,2.9,.22,.5,'#131418',0),49.8,54.2,1);for(const[s,x]of[['GAIN',27.6],['OUTPUT',41],['W.BAL',54.4],[H8?'USER 2':'USER2',67.4]])q(lab(s,2.5),x,54.2,1.25);
  q(rb(38.6,15,.3,1.4,BLK,.1),41.2,43,1);for(const[i,x,a]of[['gain',28.4,['LOW','MID','HIGH']],['output',41.4,['CAM','BAR','TEST']],['wbal',54.2,['B','A','PRST']]]){k.part(i,q(slot(3.8,7.8,0,'#d8dbdc'),x,43.2,1.2),{zoom:3});q(lab(a[0],2),x,48.6,1.32);q(lab(a[1],2),x+(i=='wbal'?3.6:4.6),43.2,1.32);q(lab(a[2],2),x,37.7,1.32)}for(const x of[36.7,49.6])q(rb(1.6,8.8,.6,.8,BLK,0),x,43,1.2);
  k.part('user2',q(btn(3,5.2),67.4,43.2),{zoom:3,press:1});
  const d=G([rb(38.6,16.2,.6,2,BLK,.1)],[rb(36.2,13.4,1.6,1.4,COV,.4),0,-.4],[rb(12,2.4,2.2,1.1,COV,.3),0,-8]);if(H8)put(d,G([k.ext(k.shape([[0,0],[1.6,0],[.8,1.5]]),.05,WH,0),-3.4,-1],[k.frame(2.4,3.2,.05,.2,.2,WH),1.2,-.2]),9.6,-4,1.7);k.part('sd',q(d,41.2,27),{zoom:3.4});M.add(S);S.position.z=53.8}
 lp(cross(3),285,12,53.8);
 {const g=G([k.frame(21,16,.8,1.4,1.6,BLK)],[rb(18.4,13.4,.4,1,DEEP,0)]),l=slot(3.4,9,0);l.rotation.z=-PI/2;k.part('pled',lp(led(1.4,GRN),264,40.4,54.5),{zoom:4});put(g,l,0,-2.4,.4);k.part('power',lp(g,264,35,53.9),{zoom:5});lp(lab('POWER',2.8),264,46.4,54.1);lp(lab('CCU',2.6),256,23.6,54.1);lp(lab('EXT',2.6),272.4,23.6,54.1)}

 /* ---- right side ---- */
 k.part('numplate',rp(G([k.frame(29.4,29.4,1.2,1,1,BLK)],[rb(27.6,27.6,.5,.4,'#24262b',0)]),63.6,118.4,62.4),{zoom:5});rp(G([rb(48,12,.4,.8,'#24262b',.05)]),73,89,63);
 k.part('user3',rp(btn(3.8,5.6),69,58.6,62.2),{zoom:4,press:1});rp(lab(H8?'USER 3':'USER3',2.8),82.4,58.6,62.35);rp(lab('MIC 1',2.8),56.4,45.8,62.35);rp(lab('LENS',2.8),56.6,26,53);
 {const g=new T.Group;put(g,k.cyl(27.2,7,BODY),0,0,0);put(g,k.ring(27.2,26,.8,BLK),0,0,6.8);for(const s of[-1,1])put(g,cross(2.6),s*19.6,11.6,6.9);
  const a=new T.Group,arm=[...lin(200,-20,18).map(v=>[Math.cos(v*PI/180)*19.6,Math.sin(v*PI/180)*19.6]),[7.2,-35.6,2],[-24.4,-27,2]].reverse();put(a,plate(arm,24,BODY,3),0,0,6.4);
  const e=new T.Group;put(a,e,-8.8,-31.4,20);e.rotation.z=-.262;const dn=k.face(e,'bottom',0,0,0);put(dn,rb(31,30,2.6,1.4,SIL,.3),0,0,0);for(const x of[-12.6,12.6])for(const y of[-12.4,12.4])put(dn,screw(2.4,STEEL,1),x,y,2.6);
  dn.add(put(new T.Group,lz([[14.4,2],[14.4,5],[11.8,6],[11.4,23],[10.4,23.6],[9.6,23.6],[9.6,9],[0,9]],NI),0,0,0));dn.add(put(new T.Group,k.cyl(7.6,3,'#1a1b1e'),0,0,9));for(let i=0;i<6;i++){const v=i/6*2*PI;put(dn,k.cyl(i%3?0.9:1.6,1.6,i%3?GOLD:STEEL),Math.cos(v)*4.6,Math.sin(v)*4.6,12)}
  const l=lab('OPT FIBER',3);l.rotation.z=-.262;put(a,l,-7.4,-24.6,24.05);g.add(a);k.part('fiber',rp(g,312,150,36.6),{zoom:7})}
 {const q=(i,y,s,by)=>{k.part(i,bp(G([rb(18,18,.4,1.4,PAN,.05)],[bnc(false,13)]),125,by,309.4),{zoom:4.5});rp(lab(s,2.8,{align:'left'}),302.6,y,75.1);const n=rb(2,9.4,1,.2,BLK,0);rp(n,308.6,by,74.6)};q('sdi1',42.4,'HD\nSDI 1',44);q('sdi2',21,'HD\nSDI 2',22)}

 /* ---- lower rear panel ---- */
 const dcin=()=>{const g=G([rb(23,24,1.6,1,H8?PAN:SIL,.2)],[k.ring(8.6,7.8,2.2,H8?BLK:SIL)],[k.cyl(7.8,1.7,H8?'#0c0d0e':STEEL)]);return g};
 if(H8){
  bslab([[7,5,4],[7,57,5],[16,77,7],[17,87.4,4],[95,87.4,4],[111,67],[114,58,4],[114,5,4]],321.6,322.8,PAN,.2);const q=(o,u,y,z=322.8)=>bp(o,u,y,z);for(const[u,y]of[[20.4,84.6],[93.8,84.6],[10.4,40.4],[111,52],[10.4,7.6],[111,7.4]])q(cross(2),u,y);
  k.part('mic1sel',q(slide(5.4,7,-.6,true),34.2,70.6),{zoom:3});q(lab('FRONT',2.5),24.8,72.4);q(lab('REAR',2.5),25.6,68.6);
  for(const[i,u]of[['mic1pw',52.8],['mic2pw',79.6]]){k.part(i,q(slide(5.4,9.2,0,true),u,69.6),{zoom:3});q(lab('+48V',2.5),u-8.6,72.4);q(lab('OFF',2.5),u-7.8,69.4);q(lab('AB',2.5),u-7.2,66.6)}
  for(const[i,u]of[['mic1lm',52.8],['mic2sel',79.6]]){k.part(i,q(slide(7.2,5.2,.8,false),u,50.8),{zoom:3});q(lab('LINE  MIC',2.5),u,56.6)}
  q(rect(23,.3,.06,INK),45.5,61);q(rect(.3,5,.06,INK),34.2,63.5);for(const u of[57,83.8])q(rect(.3,10.4,.06,INK),u,64.2);for(const u of[52.9,79.4])q(rect(.3,3.4,.06,INK),u,45.4);
  q(lab('DC OUT',2.6),25.8,60.6);q(lab('12V 1A',2.6),25.8,57.4);k.part('dcout',q(round(5.5,4),25.8,49.8),{zoom:3.4});
  q(lab('DC IN',2.6),26.2,40.8);{const g=dcin();for(const[x,y]of[[-.8,4.4],[2.8,2],[3.6,-2],[-.2,-4]])put(g,k.cyl(1,2,GOLD),x,y,1.7);for(const[x,y]of[[8.4,8.8],[-8,-8.8]])put(g,screw(2,SCR,.7),x,y,1.6);k.part('dcin',q(g,26.4,26),{zoom:4})}
  for(const[i,u,s]of[['mic1',53,'MIC 1'],['mic2',79.6,'MIC 2']]){k.part(i,q(xlrF(10.8,3),u,26),{zoom:4});q(lab(s,2.8),u,12.6);for(const[x,y]of[[-8.2,10.4],[7.6,-10.8]])q(screw(1.9,SCR,.8),u+x,26+y)}
  q(lab('RET',2.6),102.6,52.2);q(lab('CTRL',2.6),102.6,49);k.part('retc',q(round(5.5,6),102.6,41.4),{zoom:3.4});q(lab('PROMPTER',2.4),106.6,32.8);q(lab('OUT',2.4),107.6,29.8);k.part('prompt',q(G([k.ring(8,6.6,.6,BLK)],[bnc(false,13)]),102,19.8),{zoom:3.6});
 }else{
  bslab([[6.6,3,4],[6.6,55.6],[8.8,62.4],[15,71,4],[17,80],[17,88.2,4],[93.6,88.2,3],[112.8,62],[114.4,55],[114.4,3,4]],321.6,322.8,PAN,.2);const q=(o,u,y,z=322.8)=>bp(o,u,y,z);for(const[u,y]of[[20.2,84.6],[93.4,84.6],[10,39.6],[111,52],[111,6.2]])q(cross(2),u,y);
  q(lab('DC OUT',2.8),30.4,83.4);q(lab('12V 1A',2.8),36,79.3);k.part('dcout',q(round(5.5,4),24.8,74),{zoom:3.4});q(lab('EARPHONE',2.6),55.2,83.4);k.part('ear',q(G([k.ring(4,2.6,1.4,STEEL)],[k.ring(2.6,1.7,1,BLK)],[k.cyl(1.7,.2,DEEP)]),55.4,75),{zoom:3});
  q(lab('RET CONT',2.6),83,83.4);k.part('retc',q(round(5.5,6),86,74),{zoom:3.4});q(lab('REMOTE',2.6),98.6,72);k.part('remote',q(round(7.3,10),102.3,61.6),{zoom:3.6});q(lab('TRUNK',2.8),86,63);k.part('trunk',q(round(7.3,10),86,52.4),{zoom:3.6});
  q(lab('DC IN',2.8),40,66.6);{const g=dcin();for(const[x,y]of[[1,4.4],[4.8,2.2],[5.4,-2.2],[1.8,-4.4]])put(g,k.cyl(1,1.4,GOLD),x,y,1.7);for(const[x,y]of[[-9.2,8.4],[9.2,-8.2]])put(g,screw(2,STEEL,.7),x,y,1.6);k.part('dcin',q(g,23.3,54),{zoom:4})}q(rect(12,.25,.06,INK),29.4,66.7);
  q(lab('LINE • • • MIC',2.4),54.8,66.2);k.part('mic1sel',q(slide(9,5,0,false,OR),55.2,61.8),{zoom:3});q(lab('FRONT MIC •',2.2),49,56.6);q(lab('LINE • • MIC',2.4),55.2,53);k.part('mic2sel',q(slide(7.2,5,-.2,false,OR),55.4,48.5),{zoom:3});
  for(const[i,y]of[['mic1pw',61.8],['mic2pw',48.4]]){k.part(i,q(slot(2.8,5.8,.8),72.8,y),{zoom:3});for(const[s,d]of[['+48V',2.2],['OFF',0],['AB',-2.2]])q(lab(s,1.8),66.8,y+d)}
  q(lab('AUX',2.6),102.4,51);k.part('aux',q(G([k.ring(8,6.6,.6,BLK)],[bnc(false,13)]),102.3,41.4),{zoom:3.6});q(lab('EXT I/O',2.7),86,42);k.part('extio',q(round(9.1,20),86,30),{zoom:4});k.part('pgl',q(G([k.ring(8,6.6,.6,BLK)],[bnc(false,13)]),102.3,19),{zoom:3.6});
  k.part('glsw',q(slot(2.8,5.6,.7),72.8,16.6),{zoom:3});q(lab('• PROMPTER OUT',2),84,18.4);q(lab('• GENLOCK IN',2),83,14.4);q(rect(29,.25,.06,INK),87.6,8.8);q(rect(.25,2,.06,INK),102.3,9.8);
  for(const[i,u,s]of[['mic1',24.8,'MIC 1'],['mic2',55.4,'MIC 2']]){k.part(i,q(xlrF(10.8,3),u,24.6),{zoom:4});q(lab(s,2.8),u,10.6);for(const[x,y]of[[-7.8,11],[8,-11]])q(screw(1.9,SCR,.8),u+x,24.6+y)}q(rect(.25,23,.06,INK),40,50);q(rect(4,.25,.06,INK),38,24.6);
  k.part('breaker',put(D,G([k.ring(5,3.4,.6,BLK)],[k.cyl(3.2,1.6,RUB)]),279,-34,-3),{zoom:5});
  /* clamp for the camera cable on the handle */
  const c=new T.Group,pts=[[0,218,-16],[0,206,-36],[0,190,-56],[0,177,-70],[0,166,-76],[0,122,-76]];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],l=Math.hypot(b[1]-a[1],b[2]-a[2]),m=k.box(i>3?19:21,l+1,i==1||i==2?5:3,i==1||i==2?BLK:RUB);m.position.set(0,(a[1]+b[1])/2,(a[2]+b[2])/2);m.rotation.x=Math.atan2(b[2]-a[2],b[1]-a[1]);c.add(m)}
  const u=k.mesh(new T.CylinderGeometry(3.6,3.6,19,24),RUB);u.rotation.z=PI/2;u.position.set(0,120.6,-73.4);c.add(u);const w=k.box(19,46,2.4,RUB);w.position.set(0,143,-71.2);c.add(w);put(c,rb(8,12,2,1,BLK,.3),-12,196,-50);put(c,rb(8,12,2,1,BLK,.3),12,196,-50);const s=k.face(c,'right',0,220,-16);put(s,k.cyl(5,3,STEEL),0,0,0);put(s,rect(1,8,.4,DEEP),0,0,3);k.part('cclamp',put(M,c,184,0,0),{zoom:9,n:[0,.25,-1]});
 }
};
