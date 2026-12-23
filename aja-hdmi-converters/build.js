// AJA Hi5 and HA5 Mini-Converters, 3D models. s = scene units per millimetre. The unit stands on its long edge, with the printed side to the front, as in AJA's photos.
// Printed side and connector positions: measured in AJA's product photos (about 5.4 px per mm). Left end: measured in the angled photos in the manuals.
// x from the left end, z from the upper long edge, h from the underside, all in mm.
const MC_PRINT={
 hi12:{big:1,T:[['SDI IN',12.7,20,17.1],['LOCK',4.1,11,24.8],['SDI LOOP',12.7,24.5,35.4],['OPTICAL IN',12.7,26.6,58.2],['OPTICAL LOOP',12.8,31.3,63.1],['LOCK',4.1,11,70.8],['POWER',4.1,13.4,84.9],['5-16 VDC',4.2,13.2,87.4,1.4],['HDMI OUT',90.8,103,20],['R',101.2,103,48.2],['AUDIO',95,103,55],['L',101.6,103,61.8],['USB',106.2,111.3,86.4]],A:[[4.2,17.1,1],[4.2,35.4,-1],[4.2,58.2,1],[4.2,63,-1],[105.3,19.8,1],[105.3,48.2,1],[105.3,61.8,1]],N:['Hi5-12G',45.9,69.5,75,'12G-SDI TO HDMI',44.5,70.9,80],f:.987},
 ha12:{big:1,T:[['SDI OUT 1',12.7,24.5,16.1],['SDI OUT 2',12.7,24.6,34.4],['OPTICAL OUT',12.9,29.5,60.8],['POWER',4.1,13.4,83.9],['5-16 VDC',4.2,13.4,86.3,1.4],['HDMI IN',93.5,102.9,18.9],['LOCK',91.3,98.2,26.5],['R',101.2,102.9,47.1],['AUDIO',95,102.9,53.9],['L',101.5,102.9,60.8],['USB',106.1,111.2,85.3]],A:[[4.2,16.1,-1],[4.2,34.4,-1],[4.2,60.8,-1],[105.2,18.9,-1],[105.2,47.1,-1],[105.2,60.8,-1]],N:['HA5-12G',44.4,71,73.9,'HDMI TO 12G-SDI',44.4,71,79],f:.987},
 hi4k:{big:1,T:[['HDMI OUT',14,26,29.2],['USB',5.1,10.3,66.4],['POWER',5.1,14.3,85.3],['5-20 VDC',5.1,14.3,87.9,1.4],['SDI IN 1',93.6,102.8,17.1],['SDI IN 2',93.6,102.9,38.9],['SDI IN 3',93.6,102.9,60.6],['SDI IN 4',93.6,102.9,82.3]],A:[[5,29.2,-1],[105.6,16.9,-1],[105.6,38.6,-1],[105.6,60.4,-1],[105.6,82.1,-1]],N:['Hi5-4K-PLUS',39.1,77.7,67.8,'SDI TO HDMI',48.7,68,73.3],f:.984},
 ha4k:{big:1,T:[['LOCK',5.2,12.2,17.3],['HDMI IN',14.3,24,31.7],['USB',5,10.3,66.6],['POWER',5,14.5,84.3],['5-20 VDC',5,14.5,86.8,1.4],['SDI OUT 1',93,104.8,20.7],['SDI OUT 2',92.8,104.7,40.7],['SDI OUT 3',92.7,104.6,60.7],['SDI OUT 4',93,104.6,80.6]],A:[[5,31.7,1],[107.7,20.6,1],[107.5,40.5,1],[107.3,60.5,1],[107.1,80.3,1]],N:['HA5-4K',48.3,71.2,75,'HDMI TO SDI CONVERTER',39.2,80,80],f:1},
 hip:{T:[['SDI IN',17.2,26.8,15.5],['LOCK',4.6,13.8,29],['USB',4.5,11.4,38.8],['POWER',4.6,16.9,60.5],['5-20 VDC',4.6,16.8,63.8,2],['HDMI OUT',85.5,101.7,18.5],['R',99.5,101.7,45.7],['AUDIO',91.1,101.8,55.7],['L',99.9,101.6,65.2]],A:[[4.7,15.5,1],[105.1,18.5,1],[105.1,45.7,1],[105.1,65.1,1]],N:['Hi5-PLUS',40,78,57.4,'HD/SD TO HDMI CONVERTER',29,88.9,64.7],f:.975},
 hap:{T:[['SDI OUT',14.8,28,18.2],['LOCK',4.3,13.5,30.3],['USB',4.3,11,40],['POWER',4.2,16.4,61.7],['5-20 VDC',4.2,16.3,65,2],['HDMI IN',88.4,100.8,18.2],['R',98.6,100.7,46.8],['AUDIO',90.4,101,57],['L',99.2,100.9,66]],A:[[4.3,18.4,-1],[104.4,18.4,-1],[104.4,46.8,-1],[104.4,66,-1]],N:['HA5-PLUS',37.5,79.1,58.8,'HDMI TO HD/SD CONVERTER',28.5,88.1,66],f:1},
 hif:{T:[['OPTICAL IN',14,32.4,15.7],['LOCK',4.4,13.7,29.3],['USB',4.4,11.2,39.2],['POWER',4.4,16.7,60.9],['5-20 VDC',4.4,16.6,64.3,2],['HDMI OUT',85.6,101.9,18.7],['R',99.7,101.9,46],['AUDIO',91.3,101.9,56],['L',100.1,101.8,65.6]],A:[[4.4,15.6,1],[105.4,18.7,1],[105.4,46,1],[105.4,65.5,1]],N:['Hi5-FIBER',38.6,79.6,57.7,'3G-SDI FIBER TO HDMI',35.5,82.4,65],f:1},
 haf:{T:[['OPTICAL OUT',14.8,37,17.8],['LOCK',4.2,13.5,31.6],['USB',4.2,11,41.3],['POWER',4.1,16.4,63],['5-20 VDC',4.1,16.3,66.4,2],['HDMI IN',88.6,101,21.1],['R',98.9,101,48],['AUDIO',90.6,101.2,58.1],['L',99.4,101.1,67.3]],A:[[4.2,17.8,-1],[104.7,21.1,-1],[104.7,48,-1],[104.7,67.3,-1]],N:['HA5-FIBER',36.2,81,60,'HDMI TO 3G-SDI FIBER',35,82,67.3],f:1}};
// connectors: [kind, part id, z, h]
const MC_ENDS={
 hi12:{l:[['bnc','sdi',16.9,9.8],['bnc','loop',35.6,9.8],['sfp','sfp',60,10],['pwr','power',85.4,9.9]],r:[['hdmi','hdmi',19.6,10],['rca','audio',45.8,10],['rca','audio',60,10],['usb','usb',85.3,8]],dots:[['lock',13.7,24.2,'l1'],['lock2',13.7,69.6,'l2'],['pwrled',8.7,89.8,'pw']]},
 ha12:{l:[['bnc','out1',16.9,9.8],['bnc','out2',35.6,9.8],['sfp','sfp',60,10],['pwr','power',85.4,9.9]],r:[['hdmi','hdmi',18.7,10],['rca','audio',45.8,10],['rca','audio',60,10],['usb','usb',84.2,8]],dots:[['lock',101,26.3,'l1'],['pwrled',8.5,88.8,'pw']]},
 hi4k:{l:[['hdmi','hdmi',31.7,9.4],['usb','usb',67.3,7.7],['led','pwrled',75,5.9,'pw'],['pwr','power',85.2,10.5]],r:[['bnc','in1',19.8,10.5],['bnc','in2',40.4,10.5],['bnc','in3',61,10.5],['bnc','in4',80.4,10.5],['led','lock',29,10.5,'s1'],['led','lock',49.6,10.5,'s2'],['led','lock',70.2,10.5,'s3'],['led','lock',89.6,10.5,'s4']]},
 ha4k:{l:[['led','lock',19.3,5.7,'l1'],['hdmi','hdmi',31.7,9.4],['usb','usb',67.3,7.7],['led','pwrled',75.2,5.9,'pw'],['pwr','power',85.2,10.5]],r:[['bnc','out1',19.8,10.5],['bnc','out2',40.4,10.5],['bnc','out3',61,10.5],['bnc','out4',80.4,10.5]]},
 hip:{l:[['bnc','sdi',16.6,12.4],['led','lock',28.3,20.2,'l1'],['usbx','usb',37.9,18.9],['led','pwrled',46,20.4,'pw'],['pwr','power',62.4,10.9]],r:[['hdmi','hdmi',18,11],['rca','audio',46.8,11],['rca','audio',61.8,11]]},
 hap:{l:[['bnc','sdi',17,12.4],['led','lock',28.3,20.2,'l1'],['usbx','usb',37.9,18.9],['led','pwrled',46,20.4,'pw'],['pwr','power',62.4,10.9]],r:[['hdmi','hdmi',18.4,11],['rca','audio',50.8,11],['rca','audio',66,11]]},
 hif:{l:[['st','opt',17.8,12.5],['led','lock',28.5,20.2,'l1'],['usbx','usb',38,18.9],['led','pwrled',46.2,20.4,'pw'],['pwr','power',62,10.9]],r:[['hdmi','hdmi',18.7,11],['rca','audio',47.9,11],['rca','audio',63.3,11]]},
 haf:{l:[['st','opt',17.8,12.5],['led','lock',28.5,20.2,'l1'],['usbx','usb',38,18.9],['led','pwrled',46.2,20.4,'pw'],['pwr','power',62.4,10.9]],r:[['hdmi','hdmi',21.1,11],['rca','audio',51,11],['rca','audio',66.3,11]]}};
const MC_LED={off:'#17181a',green:'#35d04c',red:'#ff3b2a',amber:'#ffa21f',purple:'#a04dff',blue:'#2f6bff'};
const MC_BUILD=id=>k=>{
 const s=.075,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,u=P.u,Q=MC_PRINT[id],E=MC_ENDS[id],big=Q.big,W=116.84,D=big?102.11:77,H=big?22.86:25.4,INK='#dfe2e3',root=k.group(null,0,0,0);
 const coat=P.paint('#454649',.62),lid=P.paint('#3f4042',.7),f=Q.f,dark=P.dk('#151618',.55),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=z=>D/2-z;
 // ---- case: cover wraps the printed side and the two long edges, end plates sit a little deeper
 const cs=new T.Group;root.add(cs);put(cs,rb(W-.6,D,H,1.1,coat,.5),0,0,-H/2);
 for(const e of [-1,1])put(cs,rb(.9,D-2.6,H-2.4,.4,lid,.2),e*(W/2-.45),0,-H/2-.2);
 const F=k.face(cs,'left',0,0,u(H/2)),L=k.face(root,'front',u(-W/2),0,0),R=k.face(root,'rear',u(W/2),0,0),U=k.face(cs,'top',0,u(D/2),0);
 // printed sheet: a touch lower than the rim, with a light edge
 {const [x0,x1,z0,z1]=big?[2.4,113.7,2.6,100]:[1,115.2,2.2,75.2],w=x1-x0,h=z1-z0,cx=X((x0+x1)/2),yy=Y((z0+z1)/2);put(F,rb(w,h,.3,1.4,lid,0),cx,yy,-.15);const o=P.outline(w,h,1.4,cx,yy,.16);o.material.color.set('#6f7173').convertSRGBToLinear();put(F,o,0,0,.17)}
 // countersunk screws in the long edge
 for(const x of [28.7,88.1]){const g=new T.Group;g.add(rg(3,1.9,.12,P.dk('#2f3032',.6)));g.add(cy(1.9,.1,NI2));for(const a of [0,1]){const b=bx(2.1,.5,.06,HOLE);b.rotation.z=a*Math.PI/2+.5;put(g,b,0,0,.08)}put(U,g,X(x),0,0)}
 part('case',cs,{zoom:9});
 // ---- print
 const wid=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s},tx=(t,x0,x1,z,h,q={})=>{const o=P.text(t,h,{color:INK,w:700,...q}),g=new T.Group;const w=wid(o);o.scale.x*=(x1-x0)/w;g.add(o);put(F,P.flat(g),X((x0+x1)/2),Y(z*f),.2)};
 for(const [t,x0,x1,z,h] of Q.T)tx(t,x0,x1,z,h||(big?1.75:2.45));
 {const [a,b,c,d,e,g,h,i]=Q.N;tx(a,b,c,d,big?4.6:6.1);tx(e,g,h,i,big?2.2:2.8)}
 const tl=big?6:8,th=big?2.15:2.85;for(const [x,z,r] of Q.A){const o=P.flat(pl(r>0?[[0,-th],[tl,-.25],[tl,.25],[0,th]]:[[tl,-th],[tl,th],[0,.25],[0,-.25]],.04,P.ink(INK)));put(F,o,X(x),Y(z*f),.18)}
 // ---- connectors, each seen from its own front
 const lights=[],lamp=(m,k2)=>{lights.push([m,k2]);return m};
 const hex=(r,h,m)=>{const pts=Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3+Math.PI/6),r*Math.sin(i*Math.PI/3+Math.PI/6)]);return pl(pts,h,m,.35)};
 const thread=(g,r,a,b,m)=>{for(let z=a;z<b-.3;z+=.75)put(g,rg(r,r-.6,.42,m),0,0,z);put(g,rg(r-.35,r-1.4,b-a,m),0,0,a)};
 const K={
  bnc(){const g=new T.Group;g.add(cy(8,.9,NI2));const n=hex(7.9,2.4,NI);put(g,n,0,0,.7);thread(g,6.3,3,5.7,NI);put(g,rg(5.05,4.2,13,NI),0,0,5.6);put(g,rg(5.2,4.2,.5,NI),0,0,18.1);put(g,cy(4.25,8,P.dk('#0c0c0d',.6)),0,0,3);put(g,cy(1.5,2.6,dark),0,0,11);put(g,cy(.75,3.6,GOLD),0,0,11);put(g,cy(.35,.05,HOLE),0,0,14.6);for(const a of [1,-1]){const h=new T.Group,p=cy(.95,1.1,NI,{seg:16});h.add(p);h.rotation.y=a*Math.PI/2;put(g,h,a*4.9,0,14.2)}return g},
  st(bare){const g=new T.Group;if(!bare){put(g,hex(7.7,2.6,NI),0,0,0);thread(g,5.6,2.6,4.8,NI)}put(g,rg(4.75,3.5,5,NI),0,0,4.6);const a=.17,A=Math.PI+a,B=2*Math.PI-2*a,n=40,at=(r,i)=>[r*Math.cos(A+B*i/n),r*Math.sin(A+B*i/n)],arc=[];for(let i=0;i<=n;i++)arc.push(at(4.6,i));for(let i=n;i>=0;i--)arc.push(at(3.5,i));const b=pl(arc,7.4,NI);put(g,b,0,0,9.6);put(g,cy(3.5,8,HOLE),0,0,2);put(g,cy(1.25,5.5,P.dk('#e9e6dc',.4)),0,0,10);for(const q of [1,-1]){const h=new T.Group;h.add(cy(.85,1.2,NI,{seg:16}));h.rotation.x=-q*Math.PI/2;put(g,h,0,q*4.5,12.4)}return g},
  hdmi(){const g=P.hdmi(),o=new T.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},
  usb(q){const g=new T.Group,o=new T.Group,a=[[-4,1.9],[-4,-.3],[-3.3,-.9],[-3.3,-1.9],[3.3,-1.9],[3.3,-.9],[4,-.3],[4,1.9]],c=.82;g.add(P.holed(a,[a.map(p=>[p[0]*c+(p[0]>0?-.05:.05),p[1]*.72])],.7,NI2,.08));g.add(pl(a.map(p=>[p[0]*.86,p[1]*.8]),.08,HOLE));put(g,bx(4.6,.7,.45,dark),0,.55,.08);for(let i=0;i<5;i++)put(g,bx(.35,.18,.5,GOLD),-1.6+i*.8,.1,.1);g.rotation.z=(q?1:-1)*Math.PI/2;o.add(g);return o},
  rca(){const g=new T.Group;g.add(rg(4.6,3.4,.5,NI2));put(g,rg(4.3,3.35,5.6,NI),0,0,.4);put(g,rg(4.15,3.35,.5,NI),0,0,5.6);put(g,cy(3.35,4.4,P.dk('#1a1a1b',.8)),0,0,.3);put(g,rg(1.75,.95,.6,NI2),0,0,4.6);put(g,cy(.95,.05,HOLE),0,0,4.65);return g},
  pwr(){const g=new T.Group,m=P.dk('#17181a',.5),m2=P.dk('#1d1e20',.42);put(g,hex(8.9,3,m),0,0,0);thread(g,5.4,3,8,m2);put(g,rg(4.6,3.75,5,m),0,0,7.8);put(g,rg(5.05,3.75,.9,m2),0,0,11.7);for(const a of [0,2.09,4.19]){const h=new T.Group,b=bx(1.7,.5,3,HOLE);h.rotation.z=a;put(h,b,0,4.55,9.6);g.add(h)}put(g,cy(3.76,5,HOLE),0,0,1);put(g,bx(.9,1.3,4.4,m2),0,-3.1,7.6);for(const q of [-1.3,1.3])put(g,cy(.5,5,GOLD),q,.4,5.4);const o=new T.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},
  led(k2){const g=new T.Group;g.add(P.flat(cy(.75,.12,lamp(P.ink(MC_LED.off),k2))));return g},
  sfp(){const o=new T.Group,g=P.sfp(15.4,10.6);g.rotation.z=-Math.PI/2;o.add(g);
   // modules that ship in the R, TR, T (LC) and the -ST models; only the fitted one is visible
   const lc=new T.Group,st=new T.Group,B=P.paint('#b9bbbb',.45);put(lc,rb(12.6,8.6,5.4,.3,NI,.15),0,0,4.6);for(const q of [-1,1]){put(lc,bx(4.7,5.6,.1,HOLE),q*3.1,-.6,10.02);put(lc,cy(1.25,.5,P.dk('#e9e6dc',.4)),q*3.1,-.9,10.03);put(lc,bx(2,1.2,.12,HOLE),q*3.1,2.9,10.02);put(lc,bx(1.3,1.6,.6,NI2),q*5.5,3.8,10.2)}put(lc,rb(9.6,1.1,.5,.2,NI,.1),0,4.6,9.6);const plug=put(lc,rb(5,6.6,1.6,.5,P.dk('#1c1d1f',.6),.2),3.1,-.2,10);
   put(st,rb(12.9,9,7.4,.3,B,.15),0,0,5.4);for(const q of [-1,1]){const h=new T.Group;h.add(cy(1.5,.5,NI));const c=bx(1.6,.35,.06,HOLE),d=bx(.35,1.6,.06,HOLE);put(h,c,0,0,.48);put(h,d,0,0,.48);h.rotation.x=-Math.PI/2;put(st,h,q*4.6,4.5,7.4)}thread(st,4.3,9.1,12.4,NI);const j=K.st(1);j.scale.set(.72,.72,.98);put(st,j,0,0,8);
   for(const m of [lc,st]){m.rotation.z=-Math.PI/2;m.visible=false;o.add(m)}mods.push(['lc',lc,plug],['st',st]);return o}},mods=[];
 for(const [fc,A,d] of [[L,E.l,1],[R,E.r,-1]])for(const [kd,pid,z,h,lk] of A){const g=kd=='usbx'?K.usb(1):kd=='usb'?K.usb(0):K[kd](lk),o=new T.Group;if(d<0&&/usb|hdmi/.test(kd))g.scale.x=-1;o.add(g);put(fc,o,d*(h-H/2),Y(z),kd=='led'?.02:0);part(pid,o,{zoom:kd=='led'?2.4:4,press:0,...(kd=='sfp'?{at:[0,0,u(1.5)]}:{})})}
 // lights in the printed side (12G models)
 for(const [pid,x,z,lk] of E.dots||[]){const g=new T.Group,m=P.ink('#6c6e70');lights.push([m,lk,'#6c6e70']);g.add(P.flat(cy(1.1,.05,m)));put(F,g,X(x),Y(z),.18);part(pid,g,{zoom:3})}
 // the lights and the fiber module follow the working copy
 root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const S=st.L||{pw:'green'};for(const [m,q,off] of lights)m.color.set(S[q]&&S[q]!='off'?MC_LED[S[q]]:off||MC_LED.off).convertSRGBToLinear();for(const [n,m,q] of mods){m.visible=st.sfp==n||n=='lc'&&st.sfp=='tr';if(q)q.visible=st.sfp=='lc'}}));
 P.backlight(root)};
