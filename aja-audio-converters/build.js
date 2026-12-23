// AJA 12G-AM, 12G-AMA, 3G-AM and 3G-AMA, 3D models. s = scene units per millimetre. The unit stands on its long edge, with the printed side to the front, as in AJA's photos.
// Printed side and connector positions: measured in AJA's product photos (12G about 5.4 px per mm, 3G about 5.5). Left end: AJA's angled photos.
// x from the left end, z from the upper long edge, h from the underside, all in mm. T print, A arrows, N name lines, S printed sheet, f photo scale in the depth.
const MC_PRINT={"am12":{big:1,T:[["SDI IN",13.8,20.9,17.9],["LOCK",5.5,12.3,25.8],["SDI OUT",13.8,23.7,36.3],["OPTICAL IN",14.0,27.8,57.6],["OPTICAL OUT",14.0,30.6,63.1],["LOCK",5.5,12.3,70.4],["POWER",5.2,14.4,84.2],["5-16 VDC",5.2,14.4,86.7,1.4],["AUDIO I/O",100.1,111.9,42.7],["USB",106.9,111.9,85.7]],A:[[5.4,18.1,1],[5.4,36.6,-1],[5.4,57.8,1],[5.4,62.7,-1]],N:[["12G-AM",46.9,70.1,72.5,4.6],["8 CH AES AUDIO",45.8,71.3,77.4,2.2],["EMBEDDER / DISEMBEDDER",36.6,80.7,81.5,2.2]],S:[2.5,113.6,2.5,99.4],f:0.99},"ama12":{big:1,T:[["SDI IN",13.8,20.9,17.9],["LOCK",5.5,12.3,25.8],["SDI OUT",13.8,23.7,36.3],["OPTICAL IN",14.0,27.8,57.6],["OPTICAL OUT",14.0,30.6,63.1],["LOCK",5.5,12.3,70.4],["POWER",5.2,14.4,84.2],["5-16 VDC",5.2,14.4,86.7,1.4],["AUDIO I/O",100.1,111.9,42.7],["USB",106.9,111.9,85.7]],A:[[5.4,18.1,1],[5.4,36.6,-1],[5.4,57.8,1],[5.4,62.7,-1]],N:[["12G-AMA",44.9,72.7,72.8,4.6],["4 CH BALANCED AUDIO",40.2,77.1,77.7,2.2],["EMBEDDER / DISEMBEDDER",36.6,80.7,81.5,2.2]],S:[2.5,113.6,2.5,99.4],f:0.99},"am3":{T:[["SDI IN",15.0,23.1,11.5],["LOCK",4.8,12.5,20.8],["SDI OUT",15.0,26.1,30.3],["USB",4.8,10.6,49.4],["POWER",5.4,15.8,67.1],["5-20 VDC",5.4,15.8,69.7,1.9],["AES I/O",101.7,111.7,39.7]],A:[[5.1,11.5,1],[5.1,30.3,-1]],N:[["3G-AM",47.4,70.0,58.4,5.6],["8 CH AES AUDIO",44.5,73.1,63.9,2.7],["EMBEDDER / DISEMBEDDER",34.4,83.3,68.3,2.7]],S:[3.1,114,5.9,69.6],f:0.939},"ama3":{T:[["SDI IN",15.6,23.4,13.5],["LOCK",5.7,13.2,22.7],["SDI OUT",15.6,26.4,32.2],["USB",5.7,11.2,50.9],["POWER",6.1,16.2,68.2],["5-20 VDC",6.1,16.2,71.0,1.9],["AUDIO I/O",97.3,110.3,41.4]],A:[[5.9,13.7,1],[5.9,32.1,-1]],N:[["3G-AMA",45.0,72.1,59.7,5.6],["4 CH BALANCED AUDIO",38.2,78.6,65.2,2.7],["EMBEDDER / DISEMBEDDER",34.5,82.3,69.4,2.7]],S:[3.1,114,3.2,76.6],f:0.939}};
// connectors: [kind, part id, z, h]
{const L12=[['bnc','sdi',17.4,9.8],['bnc','out',36,9.8],['sfp','sfp',60,10],['pwr','power',86,9.9]],L3=[['bnc','sdi',12.6,11.8],['bnc','out',30.6,11.8],['lens','lock',21.6,19.2,'l1'],['usbx','usb',48,14.8],['pwr','power',65.3,11.8]],e12={l:L12,r:[['dsub','audio',43.2,10.4],['usb','usb',84.8,8]],dots:[['lock',14.97,25.5,'l1'],['lock2',14.9,69.7,'l2'],['pwrled',9.4,88.7,'pw']]};
window.MC_ENDS={am12:e12,ama12:e12,am3:{l:L3,r:[['dsub','audio',38.2,12]]},ama3:{l:L3,r:[['dsub','audio',38.6,12]]}}}
const MC_LED={off:'#17181a',green:'#35d04c',red:'#ff3b2a',amber:'#ffa21f',purple:'#a04dff',blue:'#2f6bff'};
const MC_BUILD=id=>k=>{
 const s=.075,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,u=P.u,Q=MC_PRINT[id],E=MC_ENDS[id],big=Q.big,W=116.84,D=big?102.11:78.74,H=big?22.86:25.4,INK='#dfe2e3',root=k.group(null,0,0,0);
 const coat=P.paint('#454649',.62),lid=big?P.paint('#3f4042',.7):P.paint('#868b8e',.36),f=Q.f,dark=P.dk('#151618',.55),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=z=>D/2-z,IN=big?0:1.6;
 const cs=new T.Group;root.add(cs);
 const L=k.face(root,'front',u(-W/2),0,0),R=k.face(root,'rear',u(W/2),0,0),F=k.face(cs,'left',0,0,u(H/2)),U=k.face(cs,'top',0,u(D/2),0),B=k.face(root,'right',0,0,u(-H/2));
 if(big){put(cs,rb(W-.6,D,H,1.1,coat,.5),0,0,-H/2);for(const e of [-1,1])put(cs,rb(.9,D-2.6,H-2.4,.4,lid,.2),e*(W/2-.45),0,-H/2-.2)}
 // 3G units: one folded cover around bright metal end plates that sit a little deeper
 else{const c=P.holed(P.rr(H,D,1.3),[P.rr(H-2.6,D-2.6,.6)],W,coat,.3),g=new T.Group;put(g,c,0,0,-W/2);const o=k.face(cs,'front',0,0,0);o.add(g);
  for(const e of [-1,1]){const p=k.face(cs,e<0?'front':'rear',u(e*(W/2-IN)),0,0);put(p,rb(H-2.5,D-2.5,.8,.4,lid,.05),0,0,-.8)}
  for(const [n,h] of [[60.6,8.4],[56.4,16.4]])for(let i=-3;i<=3;i++){const g=new T.Group;g.add(cy(1.35,.06,HOLE));put(U,g,X(n+i*8.1),h-H/2,.02)}}
 // printed sheet: a touch lower than the rim, with a light edge
 {const [x0,x1,z0,z1]=Q.S,w=x1-x0,h=z1-z0,cx=X((x0+x1)/2),yy=Y((z0+z1)/2);put(F,rb(w,h,.3,1.4,big?P.paint('#3f4042',.7):P.paint('#3f4042',.7),0),cx,yy,-.15);const o=P.outline(w,h,1.4,cx,yy,.16);o.material.color.set('#6f7173').convertSRGBToLinear();put(F,o,0,0,.17)}
 // countersunk screws in the long edge
 for(const [x,h] of big?[[28.7,H/2],[88.1,H/2]]:[[22.4,8.4],[94.4,8.4],[22.4,16.4],[94.4,16.4]]){const g=new T.Group;g.add(rg(3,1.9,.12,P.dk('#2f3032',.6)));g.add(cy(1.9,.1,NI2));for(const a of [0,1]){const b=bx(2.1,.5,.06,HOLE);b.rotation.z=a*Math.PI/2+.5;put(g,b,0,0,.08)}put(U,g,X(x),h-H/2,0)}
 part('case',cs,{zoom:9});
 // ---- print
 const wid=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s},tx=(t,x0,x1,z,h,q={})=>{const o=P.text(t,h,{color:INK,w:700,...q}),g=new T.Group;const w=wid(o);o.scale.x*=(x1-x0)/w;g.add(o);put(F,P.flat(g),X((x0+x1)/2),Y(z*f),.2)};
 for(const [t,x0,x1,z,h] of Q.T)tx(t,x0,x1,z,h||(big?1.75:2.2));for(const n of Q.N)tx(...n);
 const tl=big?6:6.4,th=big?2.15:2.3;for(const [x,z,r] of Q.A){const o=P.flat(pl(r>0?[[0,-th],[tl,-.25],[tl,.25],[0,th]]:[[tl,-th],[tl,th],[0,.25],[0,-.25]],.04,P.ink(INK)));put(F,o,X(x),Y(z*f),.18)}
 // ---- connectors, each seen from its own front
 const lights=[],lamp0=(m,k2)=>{lights.push([m,k2,'#aeb8c0']);return m},lamp=(m,k2)=>{lights.push([m,k2]);return m};
 const hex=(r,h,m)=>{const pts=Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3+Math.PI/6),r*Math.sin(i*Math.PI/3+Math.PI/6)]);return pl(pts,h,m,.35)};
 const thread=(g,r,a,b,m)=>{for(let z=a;z<b-.3;z+=.75)put(g,rg(r,r-.6,.42,m),0,0,z);put(g,rg(r-.35,r-1.4,b-a,m),0,0,a)};
 const K={
  bnc(){const g=new T.Group;g.add(cy(8,.9,NI2));const n=hex(7.9,2.4,NI);put(g,n,0,0,.7);thread(g,6.3,3,5.7,NI);put(g,rg(5.05,4.2,13,NI),0,0,5.6);put(g,rg(5.2,4.2,.5,NI),0,0,18.1);put(g,cy(4.25,8,P.dk('#0c0c0d',.6)),0,0,3);put(g,cy(1.5,2.6,dark),0,0,11);put(g,cy(.75,3.6,GOLD),0,0,11);put(g,cy(.35,.05,HOLE),0,0,14.6);for(const a of [1,-1]){const h=new T.Group,p=cy(.95,1.1,NI,{seg:16});h.add(p);h.rotation.y=a*Math.PI/2;put(g,h,a*4.9,0,14.2)}return g},
  st(bare){const g=new T.Group;if(!bare){put(g,hex(7.7,2.6,NI),0,0,0);thread(g,5.6,2.6,4.8,NI)}put(g,rg(4.75,3.5,5,NI),0,0,4.6);const a=.17,A=Math.PI+a,B=2*Math.PI-2*a,n=40,at=(r,i)=>[r*Math.cos(A+B*i/n),r*Math.sin(A+B*i/n)],arc=[];for(let i=0;i<=n;i++)arc.push(at(4.6,i));for(let i=n;i>=0;i--)arc.push(at(3.5,i));const b=pl(arc,7.4,NI);put(g,b,0,0,9.6);put(g,cy(3.5,8,HOLE),0,0,2);put(g,cy(1.25,5.5,P.dk('#e9e6dc',.4)),0,0,10);for(const q of [1,-1]){const h=new T.Group;h.add(cy(.85,1.2,NI,{seg:16}));h.rotation.x=-q*Math.PI/2;put(g,h,0,q*4.5,12.4)}return g},
  usb(q){const g=new T.Group,o=new T.Group,a=[[-4,1.9],[-4,-.3],[-3.3,-.9],[-3.3,-1.9],[3.3,-1.9],[3.3,-.9],[4,-.3],[4,1.9]],c=.82;g.add(P.holed(a,[a.map(p=>[p[0]*c+(p[0]>0?-.05:.05),p[1]*.72])],.7,NI2,.08));g.add(pl(a.map(p=>[p[0]*.86,p[1]*.8]),.08,HOLE));put(g,bx(4.6,.7,.45,dark),0,.55,.08);for(let i=0;i<5;i++)put(g,bx(.35,.18,.5,GOLD),-1.6+i*.8,.1,.1);g.rotation.z=(q?1:-1)*Math.PI/2;o.add(g);return o},
  pwr(){const g=new T.Group,m=P.dk('#17181a',.5),m2=P.dk('#1d1e20',.42);put(g,hex(8.9,3,m),0,0,0);thread(g,5.4,3,8,m2);put(g,rg(4.6,3.75,5,m),0,0,7.8);put(g,rg(5.05,3.75,.9,m2),0,0,11.7);for(const a of [0,2.09,4.19]){const h=new T.Group,b=bx(1.7,.5,3,HOLE);h.rotation.z=a;put(h,b,0,4.55,9.6);g.add(h)}put(g,cy(3.76,5,HOLE),0,0,1);put(g,bx(.9,1.3,4.4,m2),0,-3.1,7.6);for(const q of [-1.3,1.3])put(g,cy(.5,5,GOLD),q,.4,5.4);const o=new T.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},
  led(k2){const g=new T.Group;g.add(P.flat(cy(.75,.12,lamp(P.ink(MC_LED.off),k2))));return g},
  sfp(){const o=new T.Group,g=P.sfp(15.4,10.6);g.rotation.z=-Math.PI/2;o.add(g);
   // modules that ship in the R, TR, T (LC) and the -ST models; only the fitted one is visible
   const lc=new T.Group,st=new T.Group,B=P.paint('#b9bbbb',.45);put(lc,rb(12.6,8.6,5.4,.3,NI,.15),0,0,4.6);for(const q of [-1,1]){put(lc,bx(4.7,5.6,.1,HOLE),q*3.1,-.6,10.02);put(lc,cy(1.25,.5,P.dk('#e9e6dc',.4)),q*3.1,-.9,10.03);put(lc,bx(2,1.2,.12,HOLE),q*3.1,2.9,10.02);put(lc,bx(1.3,1.6,.6,NI2),q*5.5,3.8,10.2)}put(lc,rb(9.6,1.1,.5,.2,NI,.1),0,4.6,9.6);const plug=put(lc,rb(5,6.6,1.6,.5,P.dk('#1c1d1f',.6),.2),3.1,-.2,10);
   put(st,rb(12.9,9,7.4,.3,B,.15),0,0,5.4);for(const q of [-1,1]){const h=new T.Group;h.add(cy(1.5,.5,NI));const c=bx(1.6,.35,.06,HOLE),d=bx(.35,1.6,.06,HOLE);put(h,c,0,0,.48);put(h,d,0,0,.48);h.rotation.x=-Math.PI/2;put(st,h,q*4.6,4.5,7.4)}thread(st,4.3,9.1,12.4,NI);const j=K.st(1);j.scale.set(.72,.72,.98);put(st,j,0,0,8);
   for(const m of [lc,st]){m.rotation.z=-Math.PI/2;m.visible=false;o.add(m)}mods.push(['lc',lc,plug],['st',st]);return o}},mods=[];
K.dsub=()=>{const g=big?P.dsub(25,38.4,23.52):P.dsub(0,25,16.66),o=new T.Group;g.rotation.z=-Math.PI/2;o.add(g);return o};
 K.lens=k2=>{const g=new T.Group,m=lamp0(P.ink('#aeb8c0'),k2);g.add(rg(2.1,1.5,.5,NI2));g.add(P.flat(put(g,cy(1.5,2.4,m),0,0,.2)));const b=new T.Mesh(new T.SphereGeometry(u(1.5),20,12),m);put(g,b,0,0,2.6);P.flat(b);return g};
 for(const [fc,A,d] of [[L,E.l,1],[R,E.r,-1]])for(const [kd,pid,z,h,lk] of A){const g=kd=='usbx'?K.usb(1):kd=='usb'?K.usb(0):K[kd](lk),o=new T.Group;if(d<0)g.scale.x=-1;o.add(g);put(fc,o,d*(h-H/2),Y(z),kd=='dsub'?.3:-IN);part(pid,o,{zoom:kd=='lens'?3:kd=='dsub'?5:4,press:0,...(kd=='sfp'?{at:[0,0,u(1.5)]}:{})})}
 // lights in the printed side (12G models)
 for(const [pid,x,z,lk] of E.dots||[]){const g=new T.Group,m=P.ink('#6c6e70');lights.push([m,lk,'#6c6e70']);g.add(P.flat(cy(1.1,.05,m)));put(F,g,X(x),Y(z),.18);part(pid,g,{zoom:3})}
 // ---- DIP switches and label. The manual shows how they look and that they are in the bottom, not where: they are drawn in the middle
 const kn=[],dip=new T.Group,row=i=>8.89-i*2.54;{const bl=P.dk('#1c1e20',.6),w=P.dk('#e8e8e4',.45);put(dip,rb(9.6,23.4,.12,.6,P.dk('#0b0c0d',.8),0),0,0,.02);put(dip,rb(7.6,21.6,.7,.3,bl,.1),0,0,.05);
  for(let i=0;i<8;i++){put(dip,bx(4.2,1.3,.04,HOLE),-.6,row(i),.76);const n=put(dip,bx(1.9,1.1,.7,w),-1.6,row(i),.7);kn.push(n);put(dip,P.flat(P.text(String(i+1),1.1,{color:INK,w:600})),2.7,row(i),.8)}}
 put(B,dip,-17,0,0);part('dip',dip,{zoom:5});
 {const g=new T.Group,lw=30.5,lh=25.6;put(g,rb(lw,lh,.12,1.2,P.paint('#2a2c2f',.75),0),0,0,.03);for(const q of [1,-1])put(g,bx(lw-4,.22,.03,P.ink('#c9cccf')),0,q*(lh/2-1.3),.16);
  MC[id].dip.forEach((d,i)=>{for(const [t,x] of [[d.l,-11],[d.n,0],[d.r,11]]){const o=P.text(t,1.42,{color:'#e3e5e7',w:700}),h=new T.Group,mw=x?7.4:13.6,w=wid(o);if(w>mw)o.scale.x*=mw/w;h.add(o);put(g,P.flat(h),x,row(i),.18)}});put(B,g,4.5,0,0);part('dip',g,{zoom:5})}
 // the lights, the fiber module and the switches follow the working copy
 root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const S=st.L||{pw:'green'};for(const [m,q,off] of lights)m.color.set(S[q]&&S[q]!='off'?MC_LED[S[q]]:off||MC_LED.off).convertSRGBToLinear();
  const fit=st.sfp||'';for(const [n,m,q] of mods){m.visible=n=='st'?/st$/.test(fit):/^(r|t|tr)$/.test(fit);if(q)q.visible=fit=='r'}(st.dip||[]).forEach((x,i)=>kn[i].position.x=u(x?.4:-1.6))}));
 P.backlight(root)};
