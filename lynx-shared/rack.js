/* 3D models of the LYNX rack parts, in mm: LXRack.rfr1200, rff1200, rfr1018, rfr1001 (k, options). x from the left end of the body, y up from the bottom, z from the front to the back.
   Places were measured in the maker's pictures. */
const LXRack=(()=>{
const WH='#f2f2f0',YW='#f2dc1c';
const wt=(x,q,H)=>(s,X,Y,h,o={})=>{x.save();x.translate(X*q,(H-Y)*q);x.font=`${o.i?'italic ':''}${o.w||700} ${h*q}px Arial,Helvetica,sans-serif`;x.fillStyle=o.c||WH;x.textAlign=o.a||'left';x.textBaseline='alphabetic';x.fillText(s,0,0,o.m?o.m*q:undefined);x.restore()};
const F1200=(x,q)=>{const t=wt(x,q,19.5),L=v=>v-2;x.fillStyle='#1b1c1e';x.fillRect(0,0,436*q,19.5*q);BrikWord(x,'y',L(4.7)*q,(19.5-14.4)*q,36.8*q,7.6*q,1,YW);x.strokeStyle=WH;x.lineWidth=.35*q;x.strokeRect(L(44.3)*q,(19.5-11)*q,14.7*q,3.4*q);t('RFR 1200',L(51.65),8.4,2.4,{a:'center'});
   t('POWER 1',L(172.4),13.8,2.1,{a:'center'});t('POWER 2',L(222.8),13.8,2.1,{a:'center'});x.lineWidth=.3*q;for(const[a,b]of[[172.4,189],[222.8,206]]){x.beginPath();x.moveTo(L(a)*q,(19.5-8)*q);x.lineTo(L(a)*q,(19.5-4.1)*q);x.lineTo(L(b)*q,(19.5-4.1)*q);x.stroke()}
   ['1A','1B','2A','2B'].forEach((s,i)=>t(s,L(191.2+4.2*i),4.9,1.6,{a:'center'}));t('ALARM',L(197.5),2.6,1.8,{a:'center'});
   BrikWord(x,'L',L(385.9)*q,(19.5-13.4)*q,50.7*q,4.3*q,1);t('www.lynx-technik.com | Made in Germany',L(385.9),5.6,2.2,{w:400,m:50.7})};
const seg=(x,q,x0,x1,y0,y1)=>{x.save();x.beginPath();x.rect((x0-2)*q,(43-y1)*q,(x1-x0)*q,(y1-y0)*q);x.clip();x.lineCap='round';x.strokeStyle='#000';x.lineWidth=2.9*q;for(let a=x0-14;a<x1+4;a+=5.78){x.beginPath();x.moveTo((a+1.45-2)*q,(43-y0-1.45)*q);x.lineTo((a+13.6-2)*q,(43-y1+1.45)*q);x.stroke()}x.restore()};
const FF1200=(x,q)=>{const t=wt(x,q,43),L=v=>v-2;x.fillStyle='#232427';x.fillRect(0,0,436*q,43*q);seg(x,q,6,434,24,38.3);seg(x,q,63,168.7,4,18.3);seg(x,q,180,217.5,4,18.3);seg(x,q,229.8,378.6,4,18.3);
  BrikWord(x,'y',L(8)*q,(43-14.3)*q,37.6*q,7.8*q,1,YW);x.strokeStyle=WH;x.lineWidth=.35*q;x.strokeRect(L(47.4)*q,(43-12.4)*q,15*q,4.2*q);t('RFF 1200',L(54.9),9.2,2.6,{a:'center'});t('POWER 1',L(174.5),10.6,1.9,{a:'center'});t('POWER 2',L(223),10.6,1.9,{a:'center'});BrikWord(x,'n',L(383)*q,(43-13.6)*q,45.4*q,4.7*q,1);t('www.lynx-technik.com | Made in Germany',L(383),5.6,2.2,{w:400,m:45.4,i:1})};
const base=(k,H)=>{const P=AJAParts(k,.1),{put,u}=P,T=k.T,G=()=>new T.Group,r=k.group(null,0,-u(H)/2,0);
 const S={P,G,r,put,k,u,BK:P.paint('#1d1e20',.75),BK2:P.paint('#26272a',.8),SV:P.paint('#8f9396',.4),GR:P.paint('#8f959a',.5),ST:P.paint('#85898c',.35),live:[],
  part:(id,o,x,y,z,zm=30)=>{k.part(id,o,{zoom:zm});put(r,o,x,y,z);return o},
  // plate that stands on a side: outline [[depth, height]], outside at x, thickness t towards the outside (s = -1 left, 1 right)
  wall:(s,pts,holes,t,m)=>{const g=G(),f=a=>a.map(([d,y])=>[s*d,y]);g.add(P.holed(f(pts),holes.map(f),t,m,.1));g.rotation.y=s*Math.PI/2;return g},
  oval:(x,y,w,h)=>P.rr(w,h,h/2-.02).map(([a,b])=>[a+x,b+y]),box:(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],
  led:(id,x,y,z,r0=1.6)=>{const g=G(),m=P.ink('#8a8f94'),d=P.flat(P.cy(r0,.7,m,{seg:26,top:r0*.75}));g.add(d);put(g,P.rg(r0+.35,r0,.35,P.HOLE),0,0,-.05);S.part(id,g,x,y,z,14);S.live.push(st=>{const v={g:'#35d05a',o:'#8a8f94'}[st[id]];if(v){m.color.set(v);m.color.convertSRGBToLinear()}})}};
 // adjustable rack bracket: ear at the front, long plate with holes along the side
 S.brk=(s,X,o)=>{const e=G(),{H=44,ear=21.3,len=182,hs=[],sc=[],slot=[[6.5],[37.5]],c=S.SV,back=0,ch=1.5}=o;const pt=P.rr(ear,H,ch).map(([a,b])=>[a+s*ear/2,b+H/2]);
  e.add(P.holed(pt,slot.map(([y])=>S.oval(s*(o.sx||13.2),y,o.sw||10.5,o.sh||6.6)),2,c,.15));S.part('ears',e,X,o.y||0,(o.z0||72)-2,40);
  const h=[];for(const d of hs)for(const y of o.hy||[8,36])if(!sc.includes(d))h.push(S.oval(d,y,4,4));const w=S.wall(s,S.box(0,0,len,H),h,2,c);S.part('ears',w,X,o.y||0,o.z0||72,40);
  for(const d of sc)for(const y of o.hy||[8,36]){const g=G(),n=P.screw(o.sr||3,.8,'#c3c7ca');g.add(n);g.rotation.y=s*Math.PI/2;S.part('ears',g,X+s*2,(o.y||0)+y,(o.z0||72)-d,40)}};
 return S};
// black Molex Mini-Fit input with four pins, seen from behind
const molex=S=>{const{P,G,put}=S,g=G(),B=P.paint('#101113',.6);put(g,P.holed(P.rr(12.4,11.6,.5),[[-2.7,-2.6],[2.7,-2.6],[-2.7,2.6],[2.7,2.6]].map(([x,y])=>P.rr(4.3,4.3,.5).map(([a,b])=>[a+x,b+y])),4,B,.1),0,0,0);put(g,P.bx(12.2,11.4,.4,P.HOLE),0,0,.4);for(const x of[-2.7,2.7])for(const y of[-2.6,2.6])put(g,P.cy(1.3,2,P.NI,{seg:16}),x,y,.6);put(g,P.bx(5,1.6,5,B),0,6.4,2.2);return g};
const C=(a,b)=>[a,b];
const R={};
R.rfr1200=(k,o={})=>{const S=base(k,44),{P,G,put,part,BK,BK2}=S,X=v=>v-220,Z=v=>72-v;S.r.position.z=0;const rec=o.recess?40:0;
 // tray with openings under every module
 {const h=[];for(let i=0;i<14;i++){const c=18.3+28*i;for(const d of[70,122])h.push(S.box(X(c)-4.6,d-4.6,X(c)+4.6,d+4.6));for(const d of[86,95,104])h.push(S.oval(X(c),d,19,3.6))}
  const f=P.holed(S.box(-218,30,218,145),h,1.5,BK2),g=G();f.rotation.x=-Math.PI/2;g.add(f);part('tray',g,0,2,Z(0),80)}
 // front beam: box 32 deep with the print
 {const b=P.bx(436,18.5,32,BK);part('front',b,0,1+9.75,Z(16)-.1,60);
  const f=k.screen(P.u(436),P.u(19.5),4096,(x,w,h,st)=>{for(const l of S.live)l(st||{});F1200(x,w/436)});const g=G();g.add(f);part('front',g,0,1+9.75,Z(0)+.1,60);
  const tp=k.screen(P.u(436),P.u(31.6),4096,(x,w,h)=>{const q=w/436;x.fillStyle='#202124';x.fillRect(0,0,w,h);x.fillStyle=WH;x.textAlign='center';x.font=`700 ${2.7*q}px Arial,Helvetica,sans-serif`;for(let i=0;i<14;i++)x.fillText('OUT '+(i+1),(14.8+27.97*i-2)*q,13*q)}),g2=G();g2.add(tp);g2.rotation.x=-Math.PI/2;part('front',g2,0,20.2,Z(16),60)}
 S.led('pw1',X(172.4),10.4,Z(0)+.2);S.led('pw2',X(222.8),10.4,Z(0)+.2);
 // alarm connector, green with four openings and orange levers
 {const g=G(),GN=P.paint('#4f9e4a',.5),OR=P.paint('#c9791a',.5);put(g,P.rb(16.7,11.2,5,.4,GN,.2),0,0,0);for(let i=0;i<4;i++){const x=-6.3+4.2*i;put(g,P.bx(2,2.2,.2,P.HOLE),x,3.2,5.05);put(g,P.bx(3,2.3,1,OR),x,.1,5)}part('alarm',g,X(197.3),12.4,Z(0)+.1,16)}
 // side walls and brackets
 for(const s of[-1,1]){const w=S.wall(s,S.box(0,1,145,43),[],2,BK);part('tray',w,s*218,0,Z(0),80);S.brk(s,s*220,{back:0,len:182,hs:[14,55,132,174],sc:o.recess?[55,174]:[14,132]})}
 // power plugs, ribs with a post, clamps
 for(let i=0;i<14;i++){const c=18.3+28*i,g=G();put(g,P.cy(2.6,10,P.NI,{seg:28}),0,0,0);put(g,P.cy(1.05,.2,P.HOLE,{seg:18}),0,0,10);put(g,P.rg(3.4,2.5,1.2,P.PLB),0,0,0);g.rotation.y=Math.PI;part('plug',g,X(c-2.8),13.2,Z(32),40);
  const e=G(),rx=c+14,shape=[[55,0],[145,0],[145,26],[135,26],[135,13],[125,9],[55,9]].map(([d,y])=>[d,y]);const m=P.holed(shape,[],4.6,BK,.15);e.add(m);e.rotation.y=Math.PI/2;part('ribs',e,X(rx)-2.3,3.5,Z(0),70);
  const cl=G(),SS=S.ST;put(cl,P.pl(P.rr(5.4,16,1.2),1,SS,.1),0,-6.6,0);put(cl,P.bx(9.5,4.2,1,SS),4.2,-14,.5);put(cl,P.bx(7.5,1,5,SS),6.6,-15.6,-1.6);put(cl,P.screw(2.6,1.4,'#c8ccce'),0,0,1);cl.rotation.y=Math.PI;const w=G();w.add(cl);part('clamp',w,X(rx),23.4,Z(145)-.1,30)}
 // connector box at the right with DC 1 and DC 2 at the back
 {const b=P.bx(41,18.5,111,BK);part('dcbox',b,X(417.5),1+9.75,Z(32+55.5),60);const lb=k.screen(P.u(33),P.u(62),700,(x,w,h)=>{const q=w/33;x.save();x.translate(w,h);x.rotate(Math.PI);x.fillStyle='#d5d7d8';x.fillRect(0,0,w,h);x.fillStyle='#1b1c1e';x.textAlign='center';x.font=`700 ${3.4*q}px Arial,Helvetica,sans-serif`;x.fillText('DC 2',8*q,h-5*q);x.fillText('DC 1',25*q,h-5*q);x.restore()}),g=G();g.add(lb);g.rotation.x=-Math.PI/2;part('dcbox',g,X(417.5),20.4,Z(100),60);
  for(const[id,x]of[['dc1',407.5],['dc2',427.5]]){const m=molex(S);m.rotation.y=Math.PI;const g2=G();g2.add(m);part(id,g2,X(x),11,Z(143),26)}}
 return S};
R.rff1200=(k,o={})=>{const S=base(k,44),{P,G,put,part,BK}=S,X=v=>v-220,Z=v=>72-v;
 part('case',P.bx(436,42.5,145,BK),0,22,Z(72.5),120);
 const f=k.screen(P.u(436),P.u(43),4096,(x,w,h,st)=>{for(const l of S.live)l(st||{});FF1200(x,w/436)});
 const g=G();g.add(f);part('intake',g,0,22,Z(0)+.1,90);S.led('pw1',X(174.5),7.6,Z(0)+.2,1.9);S.led('pw2',X(223),7.6,Z(0)+.2,1.9);
 for(const[x,z]of[[9.8,8],[430.2,8],[9.8,137],[430.2,137],[220,137],[220,8]].slice(0,5)){const c=P.screw(1.7,.6,'#c8ccce'),w=G();c.rotation.x=-Math.PI/2;w.add(c);part('case',w,X(x),43.3,Z(z),120)}
 for(const s of[-1,1])S.brk(s,s*220,{len:182,hs:[14,55,132,174],sc:[14,132]});
 for(const[id,x]of[['dc2',431],['dc1',417]]){const m=G();m.add(P.rg(4.6,3.05,.25,P.PLB));put(m,P.cy(3.1,.1,P.HOLE),0,0,.02);put(m,P.cy(1,1.1,P.NI,{seg:18,top:.85}),0,0,.05);m.rotation.y=Math.PI;const w=G();w.add(m);part(id,w,X(x),14.6,Z(145)-.1,22)}
 return S};
R.rfr1018=(k,o={})=>{const S=base(k,21),{P,G,put,part,BK,BK2,ST}=S,X=v=>v-220,Z=v=>67-v;
 {const n=22,d=14,f=P.holed([[-219+n,0],[219-n,0],[219-n,d],[219,d],[219,135],[-219,135],[-219,d],[-219+n,d]],[],1.5,BK2,.1),g=G();f.rotation.x=-Math.PI/2;g.add(f);part('tray',g,0,0,Z(0),90)}
 part('tray',P.bx(438,14,1.5,BK),0,7,Z(134.3),90);
 for(const x of[64,153.5,282.5,372]){const g=G();g.add(P.cy(1.6,3,P.NI,{seg:20}));put(g,P.cy(2.7,1.4,P.NI,{seg:26,top:2}),0,0,2.6);part('pins',g,X(x),7.6,Z(133.5),26)}
 for(const s of[-1,1]){part('tray',S.wall(s,S.box(d0,0,135,20),[],1.5,BK),s*218.5,0,Z(0),90);
  // front tab with the captive thumbscrew
  part('tray',P.pl(P.rr(17.7,16.5,.6),1.5,BK,.1),s*(220-10.2),9,Z(d0+1.5),90);
  const g=G(),KN=P.paint('#74787c',.35),pts=[];for(let i=0;i<72;i++){const a=i*Math.PI/36,r=i%2?5.3:4.95;pts.push([Math.cos(a)*r,Math.sin(a)*r])}put(g,P.cy(3,4,KN),0,0,0);put(g,P.pl(pts,7,KN,.2),0,0,3);put(g,P.rg(4.4,3.2,.6,KN),0,0,10);for(const a of[0,Math.PI/2]){const b=P.bx(4,.8,.15,P.HOLE);b.rotation.z=a;put(g,b,0,0,10.1)}part('screws',g,s*(220-10.9),8.2,Z(d0),22);
  S.brk(s,s*220,{z0:67,H:20,ear:21.3,len:118,hs:[],sc:[16,60,107],hy:[10],slot:[[5.3],[14.6]],sx:14.2,sw:10.5,sh:6.4,c:ST,ch:2,sr:2.6})}
 return S};const d0=14;
R.rfr1001=(k,o={})=>{const S=base(k,0),{P,G,put,part,SV,ST}=S,M=P.paint('#85827b',.35);
 // y runs up from the bend line of the two tabs, z towards the module
 {const a=[];const arc=(cx,cy,r,a0,a1)=>{for(let i=0;i<=8;i++){const t=(a0+(a1-a0)*i/8)*Math.PI/180;a.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}};arc(-72,-10.4,10,180,270);arc(72,-10.4,10,270,360);a.push([82,0],[51,0],[48,35],[47,36],[-47,36],[-48,35],[-51,0],[-82,0]);
  const pl=P.holed(a,[S.oval(-44.45,-11,12.6,7),S.oval(44.45,-11,12.6,7)],2,M,.15);const g=G();g.add(pl);part('plate',g,0,-8,0,60);
  const nm=k.screen(P.u(63),P.u(18),1024,(x,w,h)=>{const q=w/63;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.font=`900 ${11.4*q}px Arial Black,Arial,Helvetica,sans-serif`;x.strokeStyle='#4c4b46';x.lineWidth=.45*q;x.textAlign='left';x.textBaseline='alphabetic';const m=x.measureText('yellobrik').width;x.translate(.5*q,h-5.6*q);x.scale(62*q/m,1);x.strokeText('yellobrik',0,0)}),g2=G();nm.material.transparent=true;nm.material.depthWrite=false;nm.renderOrder=-1;g2.add(nm);part('plate',g2,0,-8-10.9,2.4,60);
  for(const x of[-44.45,44.45]){const h=G(),c=P.holed(S.oval(0,0,13.4,7.8),[S.oval(0,0,12.4,6.8)],.15,ST);h.add(c);part('holes',h,x,-19,2.05,20)}}
 // tabs stand at right angles, 22 mm high
 const tab=(x,w,id)=>{const g=G();put(g,P.rb(w,2,22,.6,M,.1),x,0,0);part(id,g,0,-8.9,0,30)};tab(-68.3,24,'clip');tab(71.5,19,'tab');
 {const g=G();for(const z of[7,15.5])put(g,P.bx(4.5,2,4.6,ST),-1,0,z);part('tab',g,60.8,-8.9,0,30)}
 for(const[x,z]of[[66,7],[70,15]]){const g=G(),c=P.cy(.9,.1,P.HOLE,{seg:16});c.rotation.x=Math.PI/2;g.add(c);part('tab',g,x,-10,z,30)}
 // movable clip: plate behind the tab, folded over its edge, with two hooks; thumbwheel and nut
 {const g=G(),D=P.paint('#4e4f4e',.4);put(g,P.bx(23,1.6,20,D),0,2.4,12.4);put(g,P.bx(23,6.4,1.6,D),0,0,23.4);put(g,P.bx(19,1.6,6,D),-1.6,-2.6,21);for(const z of[6.5,15.5])put(g,P.bx(4.5,1.6,4.6,D),13,2.4,z);part('clip',g,-68.3,-8.9,0,30);
  const w=G(),q=[];for(let i=0;i<64;i++){const a=i*Math.PI/32,r=i%2?7.4:6.9;q.push([Math.cos(a)*r,Math.sin(a)*r])}const N=P.paint('#f0efe9',.55);put(w,P.pl(q,5,N,.2),0,0,1.4);put(w,P.cy(3.4,.6,N),0,0,6.4);put(w,P.cy(1.5,11,P.NI,{seg:20}),0,0,0);put(w,P.cy(3.4,3.4,P.NI,{seg:6}),0,0,8);put(w,P.rg(2.6,1.5,1,P.NI),0,0,11.4);w.rotation.x=Math.PI/2;const v=G();v.add(w);part('wheel',v,-72,-9.9,11,24);
  for(const z of[5,17]){const h=G(),c=P.cy(.9,.4,P.NI,{seg:16});c.rotation.x=Math.PI/2;h.add(c);part('clip',h,-61,-9.9,z,30)}}
 return S};
// ---- power supplies: x from the middle, y up from the table, z towards the viewer. The mains inlet faces the viewer
const C14=[[-12.4,-8.6],[12.4,-8.6],[12.4,3.6],[7.4,8.6],[-7.4,8.6],[-12.4,3.6]];
const tube=(S,pts,r,m)=>{const T=S.k.T,c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p.map(S.u))),false,'centripetal');return S.k.mesh(new T.TubeGeometry(c,Math.max(40,pts.length*14),S.u(r),14,false),m)};
// four-way plug at the end of the cable, seen from its open side; the lock is at the top
const plug4=S=>{const{P,G,put}=S,g=G(),B=P.paint('#17181a',.6),h=[[-2.6,2.6],[2.6,2.6],[-2.6,-2.6],[2.6,-2.6]];put(g,P.holed(P.rr(11.4,11.4,.5),h.map(([x,y])=>P.rr(3.9,3.9,.4).map(([a,b])=>[a+x,b+y])),10,B,.15),0,0,0);put(g,P.bx(11,11,.4,P.HOLE),0,0,.3);for(const[x,y]of h)put(g,P.rg(1.5,.95,6.6,P.NI),x,y,.6);
  put(g,P.bx(4.6,1.4,13,B),0,7.6,2.4);put(g,P.bx(3.2,2,2.4,B),0,6.9,-2.5);put(g,P.rb(15,15,15,1.6,B,.6),0,0,-15);put(g,P.rb(9,9,5,2.4,B,.6),0,0,-20);return g};
const boot=(S,n=5)=>{const{P,G,put}=S,g=G(),B=P.paint('#141517',.7);put(g,P.cy(6.6,2.4,B),0,0,0);for(let i=0;i<n;i++){put(g,P.cy(5.6-i*.25,2,B),0,0,2.4+i*3);put(g,P.cy(4.1-i*.15,1.1,B),0,0,4.4+i*3)}return g};
const ferr=S=>{const{P,G,put}=S,g=G(),B=P.paint('#1a1b1d',.6);put(g,P.cy(9.4,37,B),0,0,-18.5);for(const z of[-18.5,14.5])put(g,P.cy(10.6,4,B),0,0,z);for(let i=0;i<7;i++)put(g,P.cy(10.4,2,B),0,0,-12.6+i*3.9);return g};
const psu=(k,o)=>{const S=base(k,o.H),{P,G,put,part,u}=S,{W,H,L}=o,B=P.paint('#1d1e20',.72),f=L/2,r=3.4,fd=19;S.r.position.z=u(o.cz||0);
 const full=P.rr(W,H,r);if(o.rib){const[a,b]=o.rib;part('case',P.rb(W,H,a-fd,r,B),0,H/2,f-a,70);part('case',P.rb(W,H,L-b-4,r,B),0,H/2,-f+4,70);part('case',P.rb(W,H,6,r,B,1.4),0,H/2,-f,70);part('case',P.rb(W-1.3,H-1.3,b-a+1,r-.5,B),0,H/2,f-b-.5,70);const m=P.rb(W,H,1.15,r,B);const N=Math.round((b-a)/2.4);for(let i=0;i<N;i++){const c=i?m.clone():m;part('case',c,0,H/2,f-a-(i+1)*(b-a)/N+.6,70)}}
 else{part('case',P.rb(W,H,L-fd-3,r,B),0,H/2,-f+3,70);part('case',P.rb(W,H,6,r,B,1.4),0,H/2,-f,70)}
 part('case',P.holed(full,[C14.map(([x,y])=>[x,y+o.iy-H/2])],fd,B,0),0,H/2,f-fd,70);
 part('case',P.bx(W+.08,.3,L-2,P.HOLE),0,H/2,0,70);
 // inlet: raised frame, dark bottom, three pins
 {const g=G();put(g,P.holed(P.rr(o.iw,o.ih,2.2),[P.rr(o.iw-4.6,o.ih-4.6,1)],.9,B,.2),0,0,-.1);put(g,P.holed(P.rr(o.iw-4.6,o.ih-4.6,1),[C14],.35,B),0,0,0);put(g,P.bx(25,17.4,.4,P.HOLE),0,0,-fd+.6);for(const[x,y]of[[0,3],[-7,-2.6],[7,-2.6]])put(g,P.rb(2.1,4,15.4,.3,P.NI,.3),x,y,-fd+.8);part('ac',g,0,o.iy,f,26)}
 // power light: a small window on the lid near the cable
 {const g=G();g.add(P.bx(o.led[2],.25,o.led[3],P.paint('#33353a',.3)));part('light',g,o.led[0],H,-f+o.led[1],24);const e=P.rb(o.led[2]+.9,o.led[3]+.9,.2,.5,P.HOLE),w=G();e.rotation.x=-Math.PI/2;w.add(e);part('light',w,o.led[0],H-.12,-f+o.led[1],24)}
 for(const x of[-W*.38,W*.38])for(const z of[-f+12,f-12])part('case',P.bx(5,1.4,5,B),x,-.6,z,70);
 // cable with ferrite, laid along the right side; plug in front
 {const c=P.paint('#121315',.55),cx=o.cx,cy=H/2,R=W/2+24,b=boot(S);b.rotation.y=Math.PI;const w=G();w.add(b);part('cable',w,cx,cy,-f+.2,60);part('cable',ferr(S),cx,cy-2,-f-52,60);
  part('cable',tube(S,[[cx,cy,-f-14],[cx,cy-1,-f-30],[cx,cy-2,-f-72],[cx+8,cy-4,-f-88],[(cx+R)/2,7,-f-96],[R-6,5,-f-84],[R,5,-f-60],[R,5,-f*.3],[R,6,f*.4],[R,8,f-14],[R,8.6,f+3]],3.6,c),0,0,0,60);part('dc',plug4(S),R,8.6,f+20,24)}
 return S};
R.rpsa100=k=>psu(k,{W:59,H:34,L:137,iy:15.2,iw:36,ih:28.6,led:[-20.1,20.5,5.3,2.2],cx:-16.2,cz:20});
R.rpsa200=k=>psu(k,{W:75,H:44.5,L:180,iy:20.6,iw:37.6,ih:29.6,rib:[30.5,150],led:[-14.2,10.8,2,6],cx:0,cz:20});
// wall adapters: the side with the changeable mains plug faces the viewer, the cable leaves at the bottom
const blade=(S,w,h,l,o={})=>{const{P,G,put}=S,g=G();put(g,P.rb(w,h,l,o.r||.25,P.NI,.35),0,0,0);if(o.sl)put(g,P.rb(w+.15,h+.15,o.sl,o.r||.25,S.BK),0,0,0);if(o.eye)for(const s of[-1,1]){const c=P.cy(1.6,.06,P.HOLE,{seg:20}),v=G();c.rotation.y=s*Math.PI/2;v.add(c);put(g,v,s*w/2,0,l-4)}return g};
const pinR=(S,l)=>{const{P,G,put}=S,g=G();put(g,P.cy(1.95,l*.52,S.BK),0,0,0);put(g,P.cy(2.4,l*.4,P.NI),0,0,l*.52);put(g,P.cy(2.4,l*.08,P.NI,{top:1.5}),0,0,l*.92);return g};
const jack=S=>{const{P,G,put}=S,g=G(),B=P.paint('#141517',.65);put(g,P.rg(2.75,1.25,11,P.NI),0,0,0);put(g,P.cy(2.6,.3,P.HOLE),0,0,1);put(g,P.rg(2.8,1.25,1.6,B),0,0,9.6);put(g,P.cy(5,10,B),0,0,-10);put(g,P.cy(5.7,8.4,B),0,0,-18.4);for(let i=0;i<4;i++){put(g,P.cy(4.6,2,B),0,0,-20-i*3.2);put(g,P.cy(3.1,1.3,B),0,0,-21.3-i*3.2)}return g};
const wall=(k,v)=>{const n=v=='n',H=n?74:60,S=base(k,H),{P,G,put,part}=S,B=P.paint('#1d1e20',.72),D=n?35.3:40.2,f=D/2;S.r.position.x=P.u(-46);
 if(n){part('case',P.rb(43.5,H,22,4,B,2.4),0,H/2,-f,44);part('case',P.holed(P.rr(43.5,H,4),[[...P.rr(28.6,27.4,6.5,0,H/2-2.6-13.7)]],D-22,B,.6),0,H/2,-f+22,44);part('case',P.bx(43.7,.3,.4,P.HOLE),0,H/2,-f+22,44);part('socket',P.bx(28.8,27.6,.3,B),0,H-16.3,f-8,24);
  const g=G();put(g,P.pl([[-1.6,0],[1.6,0],[0,2.2]],.2,P.paint('#3a3c3f')),0,0,.2);part('socket',g,0,H-15,f-7.9,24);for(const x of[-9.7,9.7])part('socket',P.rb(2,6.6,4.4,.4,P.NI,.3),x,H-15,f-7.8,24);
  {const b=G();put(b,P.holed(P.rr(17.2,14,.8),[P.rr(16,12.8,.6)],.35,P.HOLE),0,0,0);put(b,P.rb(15.6,12.4,.7,.6,B,.2),0,0,0);for(let i=0;i<4;i++)put(b,P.bx(6.4,.5,.4,P.HOLE),0,4-i*1.7,.7);put(b,P.pl([[-3,-2.4],[0,-5],[3,-2.4]],.15,P.paint('#3d3f42')),0,0,.72);part('release',b,0,H-36.6,f,24)}
  part('label',P.rb(29.6,20.6,.2,1,P.paint('#151617',.9)),0,18.4,f,30)}
 else{part('case',P.rb(43.5,H,27,4,B,2.4),0,H/2,-f,44);part('case',P.rb(43.5,H-.4,5.6,3.6,B,.6),0,H/2,-f+27,44);part('case',P.rb(43.7,H+.1,.3,4,P.HOLE),0,H/2,-f+14,44);
  part('case',P.holed(P.rr(43.5,35,4),[P.rr(33.6,29.4,2.6)],D-32,B,.6),0,H-17.5,f-D+32,44);part('socket',P.bx(33.8,29.6,.3,B),0,H-17.5,f-D+32.6,24);
  for(const x of[-9.4,9.4]){part('socket',P.rb(2,6.4,5.4,.4,P.NI,.3),x,H-14,f-D+32.6,24);part('socket',P.rb(4.4,5,2.4,.5,B,.2),x,H-21.4,f-D+32.6,24)}part('release',P.rb(9,7,4.6,.6,B,.4),0,H-24.4,f-D+32.6,24);
  part('label',P.rb(36.6,20.4,.2,1.4,P.paint('#151617',.9)),0,13,f-D+32.6,30)}
 {const c=P.paint('#121315',.55),z=n?-f+16:-f+14,b=boot(S,4);b.rotation.x=Math.PI/2;const w=G();w.add(b);part('cable',w,0,.2,z,44);
  part('cable',tube(S,[[0,-14,z],[0,-19,z],[-3,-25,z],[-12,-29,z],[-28,-28,z],[-36,-18,z],[-36,0,z],[-35,24,z],[-34.6,H*.5+4,z]],2,c),0,0,0,44);const j=jack(S);j.rotation.x=-Math.PI/2;const w2=G();w2.add(j);part('dc',w2,-34.6,H*.5+29,z,20)}
 // four mains plugs next to it, pins towards the viewer
 const at=(id,g,x,y)=>part(id,g,x,y,-8,30),X=[58,104];
 {const g=G();put(g,P.rb(n?20:33,n?20:28,4.5,n?2.4:3,B,.4),0,0,0);for(const x of[-6.35,6.35])put(g,blade(S,1.5,6.3,n?13:17,{eye:1}),x,0,4.5);at('us',g,X[0],H-14)}
 {const g=G(),w=n?28:26,h=n?10.4:12,hx=[[w/2,0],[w/2-5,h/2],[-w/2+5,h/2],[-w/2,0],[-w/2+5,-h/2],[w/2-5,-h/2]];put(g,P.rb(n?20:33,n?20:28,2.4,2.4,B,.4),0,0,0);put(g,P.pl(hx,15,B,.7),0,n?0:5,2.4);for(const x of[-9.3,9.3])put(g,pinR(S,18.5),x*(n?.83:.9),n?0:5,17.4);at('eu',g,X[1],H-14)}
 {const g=G(),q=n?[[-10,-14.8],[10,-14.8],[18.6,-4],[18.6,8],[17,12.6],[12,14.8],[-12,14.8],[-17,12.6],[-18.6,8],[-18.6,-4]]:P.rr(37,33,6);put(g,P.bx(20,20,2,B),0,3,1);put(g,P.pl(q,n?5.5:7,B,.7),0,0,2);const z=n?7.5:9;for(const x of[-11,11])put(g,blade(S,6.4,4,n?14:15,{sl:7}),n?x*.83:x,n?4.8:-6,z);put(g,P.rb(4,8,n?17.5:18,.3,B,.4),0,n?-10.4:11,z);at('uk',g,X[0],n?12:8)}
 {const g=G();put(g,P.bx(19.6,20,2,B),0,n?-5:0,1);put(g,P.cy(n?15.1:17.6,8,B,{seg:64}),0,0,2);for(const s of[-1,1]){const b=blade(S,1.7,6.4,14,{sl:n?5:0});b.rotation.z=s*Math.PI/6;put(g,b,s*(n?5.4:6.6),3,10)}at('au',g,X[1],n?12:8)}
 return S};
R.rps1018=k=>wall(k,'n');R.rps1001=k=>wall(k,'o');
// ---- holders. The rack ear is at the right, the bracket runs to the left (x = - distance from the ear), y up
const hsheet=S=>{const{P,G}=S;return{ // plates: h lies flat (points [x,z], top at y+t), v faces the viewer, s stands across (points [z,y])
  h:(pts,holes,t,m)=>{const f=a=>a.map(([x,z])=>[x,-z]),q=P.holed(f(pts).reverse(),holes.map(h=>f(h).reverse()),t,m,.12),g=G();q.rotation.x=-Math.PI/2;g.add(q);return g},
  v:(pts,holes,t,m)=>P.holed(pts,holes,t,m,.12),s:(pts,holes,t,m)=>{const f=a=>a.map(([z,y])=>[-z,y]),q=P.holed(f(pts).reverse(),holes.map(h=>f(h).reverse()),t,m,.12),g=G();q.rotation.y=Math.PI/2;g.add(q);return g}}};
const scr=(S,ry,rx)=>{const{P,G}=S,g=G(),n=P.screw(2.9,.7,'#b9bdc0');n.rotation.set(rx||0,ry||0,0);g.add(n);return g};
const knob=(S)=>{const{P,G,put}=S,g=G(),N=P.paint('#eeede8',.55);put(g,P.cy(3.4,2,N),0,0,0);put(g,P.rg(7,1.6,5,N),0,0,2);put(g,P.cy(3.6,1.8,N),0,0,7);put(g,P.cy(2.2,.5,P.NI),0,0,8.7);return g};
const longBrk=(S,L,M,ear,z=0)=>{const{P,part,box,oval}=S,pts=[[-L,2.7],[-42,2.7],[-36,0],[0,0],[0,44],[-37,44],[-37,41.3],[-L,41.3]],h=[];for(const d of[14,35,55,132,152,172,192])for(const y of[8,36])h.push(oval(-d,y,4,4));
  part('bracket',P.holed(pts,h,2,M,.12),0,0,z-2,90);const e=S.wall(1,[[0,0],[ear,0],[ear,44],[0,44]],[oval(ear-7.6,6.5,10.5,6.6),oval(ear-7.6,37.5,10.5,6.6)],2,M);part('ear',e,-2,0,z-1,40)};
R.rxta100=(k,o={})=>{const S=base(k,44),{P,G,put,part,box,oval}=S,M=P.paint('#666968',.42),Q=hsheet(S),c=225,L=141.7,X=l=>-c-L+l,y0=1.5,yt=y0+41.1,t=1.6;S.r.position.x=P.u(185);S.r.position.z=P.u(-20);
 longBrk(S,300,M,21.3);
 const pl=[[X(0),0],[X(0),65],[X(106),65],[X(111),61],[X(L),30],[X(L),0]],wn=[box(X(16.5),16.2,X(63),46.3),box(X(79.5),16.2,X(112),46)];
 part('cage',Q.h(pl,[...wn,oval(X(118),11,10,10)],t,M),0,yt-t,0,60);part('cage',Q.h(pl,wn,t,M),0,y0,0,60);
 part('cage',Q.v([[X(0),y0],[X(L),y0],[X(L),yt],[X(0),yt]],[box(X(26),y0+11,X(63),yt-11),box(X(79.5),y0+11,X(98),yt-11)],t,M),0,0,0,60);
 for(const[a,b]of[[y0,y0+9],[yt-9,yt]])part('cage',Q.v(box(X(0),a,X(106),b),[oval(X(59.5),(a+b)/2,1.8,1.8),oval(X(70),(a+b)/2,1.8,1.8)],t,M),0,0,65-t,60);
 // end tab with the notch for the cable
 {const n=[];for(let i=0;i<=10;i++){const a=Math.PI*(1.5-i/10)-Math.PI*0;n.push([12+6*Math.cos(a),22+8*Math.sin(a)])}part('cage',Q.s([[0,3.5],[12,3.5],[12,14],...n.slice(1,-1),[12,30],[12,40.5],[0,40.5]],[],t,M),X(L)-t,0,0,60)}
 for(const l of[102,136])for(const y of[8,36])part('screws',scr(S),X(l),y,t,24);
 // lock: arm with a tab over the end, pivot screw below, white wheel above
 {const a=G(),op=o.open;const A=P.paint('#5a5d5c',.4);put(a,P.pl(P.rr(9.4,36,2.4,0,13),1.6,A,.15),0,0,0);const tb=Q.s([[-17,6],[1.6,6],[1.6,20],[-17,20]],[],1.6,A);put(a,tb,-4.7,0,0);if(op)a.rotation.z=Math.PI*.96;part('lock',a,X(4.7),y0+4.8,65.2,30);part('lock',scr(S),X(4.7),y0+4.8,66.8,30);part('wheel',knob(S),X(4.7),yt-4.8,op?65:66.6,20)}
 return S};
R.rxta200=(k,o={})=>{const S=base(k,52),{P,G,put,part,box,oval}=S,M=P.paint('#666968',.42),Q=hsheet(S),L=185.7,W=81.2,H=52.1,rc=40,X=l=>-rc-l,t=1.6;S.r.position.x=P.u(120);S.r.position.z=P.u(40);
 const Y=a=>a,wins=[box(X(39),Y(9.8),X(20),Y(38.8)),box(X(112),Y(9.8),X(62.5),Y(38.8)),box(X(155),Y(9.8),X(136),Y(38.8))],holes=[[9,10],[9,39],[125,10],[125,39]].map(([l,a])=>oval(X(l),Y(a),3.6,3.6));
 for(const z of[0,-W+t])part('cage',Q.v([[X(L),0],[X(0),0],[X(0),H],[X(L),H]],[...wins,...holes],t,M),0,0,z-t,70);
 part('cage',Q.h([[X(L),0],[X(0),0],[X(0),-W],[X(L),-W]].reverse(),[30,72,114,156].map(l=>box(X(l+10),-W+14,X(l-10),-14)),t,M),0,0,0,70);
 for(const z of[[-14,0],[-W,-W+14]])part('cage',Q.h([[X(L),z[0]],[X(0),z[0]],[X(0),z[1]],[X(L),z[1]]].reverse(),[88,103].map(l=>oval(X(l),(z[0]+z[1])/2,1.8,1.8)),t,M),0,H-t,0,70);
 for(const z of[-3.4,-W+3.4])part('cage',P.bx(9,11,3.4,S.BK),X(L-14),14,z,70);
 // bracket with the ear, set back by 40 mm
 {const y=2,h=[];for(const d of[9,126])for(const q of[8,36.7])h.push(oval(-d,y+q,4.2,4.2));part('bracket',P.holed([[-170,y],[0,y],[0,y+44],[-170,y+44]],h,2,M,.12),0,0,0,70);part('ear',Q.s([[0,y],[21.3,y],[21.3,y+44],[0,y+44]],[oval(13.7,y+6.5,10.5,6.6),oval(13.7,y+37.5,10.5,6.6)],2,M),-2,0,0,34);
  for(const d of[49,165])for(const q of[8,36.7])part('screws',scr(S),-d,y+q,2,24)}
 {const a=G(),A=P.paint('#4d504f',.4),op=o.open,n=70;const arm=Q.h([[-5,-6],[5,-6],[5,n],[1.8,n+3],[1.8,n-4],[-1.8,n-4],[-1.8,n+3],[-5,n]].reverse(),[],1.6,A);put(a,arm,0,0,0);put(a,Q.s([[7,-17],[n-10,-17],[n-10,1.6],[7,1.6]],[],1.6,A),3.6,0,0);if(op)a.rotation.y=Math.PI*.62;part('lock',a,X(6),H+.1,-W+7,34);const w=G(),c=P.screw(4,1.6,'#a9adaf');c.rotation.x=-Math.PI/2;w.add(c);part('lock',w,X(6),H+1.7,-W+7,34);
  const kg=G(),kn=knob(S);kn.rotation.x=-Math.PI/2;kg.add(kn);part('wheel',kg,X(6),H+(op?.2:1.8),-W+7+n-2,20)}
 return S};
R.rxt1001=(k,o={})=>{const S=base(k,44),{P,G,put,part,box,oval}=S,M=P.paint('#605e5a',.42),A=P.paint('#7c8286',.45),Q=hsheet(S),c=270,E=447,Lh=E-c,W=82,X=l=>-E+l,t=1.6;S.r.position.x=P.u(225);S.r.position.z=P.u(-24);
 longBrk(S,300,M,21.3);
 const arc=(cx,cz,r,a0)=>[0,1,2,3,4,5,6].map(i=>{const a=(a0+i*15)*Math.PI/180;return[cx+r*Math.cos(a),cz+r*Math.sin(a)]});
 const pl=[[X(0),0],[X(Lh),0],...arc(X(Lh)-14,W-14,14,0),...arc(X(0)+14,W-14,14,90)].reverse(),tops=[[17,30],[Lh-14,26],[17,W-7],[64,W-6],[Lh-46,W-9],[Lh-12,W-7]];
 for(const y of[0,44-t])part('holder',Q.h(pl.slice().reverse(),[],t,A),0,y,0,70);
 part('holder',Q.v([[X(0),0],[X(Lh)+30,0],[X(Lh)+30,44],[X(0),44]],[],t,A),0,0,0,70);
 for(const[l,z]of tops){const w=G(),n=P.screw(3,.5,'#c3c7ca');n.rotation.x=-Math.PI/2;w.add(n);part('holder',w,X(l),44,z,70)}
 for(const d of[245,265])for(const y of[8,36])part('screws',scr(S),-d,y,t,24);
 for(const l of[64,Lh-12]){const g=G(),p=P.cy(3.1,44-2*t,P.NI,{seg:6});p.rotation.x=-Math.PI/2;g.add(p);part('holder',g,X(l),t,W-6.5,70)}
 // lock: flat arm on the lower plate, upright strip with two flat screws, slider with rubber grip and a bent end
 {const D=P.paint('#68645d',.4),z=W-19,sl=o.open?-8:0;part('lock',Q.h([[X(8),z-1],[X(Lh-8),z-1],[X(Lh-4),z+6],[X(Lh-8),z+13],[X(8),z+13]].reverse(),[],1.3,D),0,t,0,34);part('lock',Q.v(box(X(6),t+1.3,X(58),30),[],1.3,D),0,0,z,34);
  const g=G();put(g,Q.v(box(0,9,56,25),[oval(28,17,16,3)],1.3,A),0,0,0);put(g,Q.s([[-15,9],[1.3,9],[1.3,25],[-15,25]],[],1.4,A),0,0,0);for(const x of[14,36]){const w=G();w.add(P.cy(5.6,1.6,P.paint('#5f5a50',.4),{top:4.4}));put(w,P.bx(5,.9,.12,P.HOLE),0,0,1.6);put(w,P.bx(.9,5,.12,P.HOLE),0,0,1.6);put(g,w,x,17,1.3)}
  for(let i=0;i<5;i++)put(g,P.rb(9.6,3,6.4,1.4,S.BK,.8),49,8.6+i*3.4,.6);put(g,P.bx(8,3.4,4,A),49,26.4,3);part('lock',g,X(4)+sl,0,z+1.6,34)}
 return S};
R.F1200=F1200;R.FF1200=FF1200;return R})();
