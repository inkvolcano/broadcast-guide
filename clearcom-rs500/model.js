/* RS-501, RS-502, RS-502 TW and RS-522 beltpacks, 3D models. 1 unit = 12.5 mm.
   96.9 x 37.5 mm, 82.6 mm high (RS-501) or 103 mm (the others). Top and bottom measured on the drawings on pages 1 and 2 of
   the manual, everything else on photos (see device.js). The device stands up: top panel up, label to the front. */
function build500(k,model){
 const S=.08,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line,glow}=L,A=k.scene;
 const one=model=='rs501',tw=model=='rs502tw',st=model=='rs522',H=one?82.6:103,HC=19.5,HB=6.5,V=one?{u:332.5,v:202}:{u:351,v:698.5},q=.1568;
 const ivory=(o={})=>mat('#c6bfa6',{roughness:.75,envMapIntensity:.16,...o}),body=()=>mat('#17181c',{roughness:.62,envMapIntensity:.2}),INK='#1b1c2b';
 /* plan: x to the right seen from the front, y towards the front */
 const plan=(ins=0,bulge=1)=>{const w=48.45-ins,f=43.3-ins,d=18.6-ins,o=[];const arc=(cx,cy,r,a0,a1)=>{for(let i=0;i<=6;i++){const a=(a0+(a1-a0)*i/6)*Math.PI/180;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};
  arc(-w+4,-d+4,4,180,270);if(bulge)o.push([-18.6,-d],[-16.5,-d-2],[16.5,-d-2],[18.6,-d]);arc(w-4,-d+4,4,270,360);o.push([w,-8]);arc(f-3,d-3.4,3.4,10,90);arc(-f+3,d-3.4,3.4,90,170);o.push([-w,-8]);return o};
 const slab=(p,y,h,mt,b=0,hs)=>{const o=k.ext(shp(p,hs),m(h),mt,b);o.rotation.x=-Math.PI/2;o.scale.y=-1;o.position.y=m(y-H/2);o.scale.y=1;return o};
 /* extrude goes up; the plan's y points to the back after the turn, so mirror it */
 const fl=p=>p.map(([x,y])=>[x,-y]),G=(...o)=>{const g=k.group(A,0,0,0);o.forEach(x=>g.add(x));return g},P=(i,g,n,z=4,x={})=>k.part(i,g,{n,zoom:z,...x});
 /* ---- case ---- */
 const base=G(slab(fl(plan(0)),0,HB,ivory(),m(.4)));A.add(slab(fl(plan(1.1,0)),HB,H-HB-HC,body()));
 /* rear: two ribs, the groove for the clip and the seam between both halves of the cover */
 {const y0=HB,h=H-HB-HC,bx=(x,w,d,z,c)=>{const o=k.box(m(w),m(h),m(d),c);o.position.set(m(x),m(y0+h/2-H/2),m(z));A.add(o)};for(const s of [-1,1])bx(s*11.2,5.4,2,-18.3,body());bx(0,.35,.1,-17.56,flat('#050506'))}
 /* front: groove with the label */
 const Wx=one?[-13.5]:[-13.5,14],wd=3.8,nt=[[-11.6,18.6],[-9.4,18.6-wd],[9.4,18.6-wd],[11.6,18.6]];
 const front=(lv)=>{const p=plan(0),o=[];/* walk the outline and cut the notches into the front edge */
  const i=p.findIndex(([x,y])=>y>18.5);const cut=[...Wx].sort((a,b)=>b-a).flatMap(c=>nt.slice().reverse().map(([x,y])=>[x+c,y]));let done=0;p.forEach((v,j)=>{o.push(v);if(!done&&v[1]>18.5&&p[j+1]&&p[j+1][0]<0){cut.forEach(c=>o.push(c));done=1}});return o};
 const yT=H-HC;A.add(slab(fl(plan(0)),yT,4.2,ivory()));A.add(slab(fl(front()),yT+4.2,10.3,ivory()));
 /* rim around the top panel, open at the wheels */
 {const p=plan(0),inn=(()=>{const w=45.2,f=39.6,d0=-17.1,d1=17.2,o=[],arc=(cx,cy,r,a0,a1)=>{for(let i=0;i<=5;i++){const a=(a0+(a1-a0)*i/5)*Math.PI/180;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};arc(-w+3,d0+3,3,180,270);arc(w-3,d0+3,3,270,360);arc(f-3,d1-3,3,10,90);arc(-f+3,d1-3,3,90,170);return o})();
  const xa=one?-13.5-11.6:-25.1,xb=one?-13.5+11.6:25.6,out=[];
  /* one closed line: outline from the right end of the gap round the back to the left end, then the inside back */
  const oi=p.findIndex(([x,y],j)=>y>18.5&&p[j+1]&&p[j+1][0]<0),ii=inn.findIndex(([x,y],j)=>y>17.1&&inn[j+1]&&inn[j+1][0]<0);
  const po=[...p.slice(oi+1),...p.slice(0,oi+1)],pi=[...inn.slice(ii+1),...inn.slice(0,ii+1)];
  const ring=[[xa,18.6],...po,[xb,18.6],[xb-1.6,17.2],...pi.slice().reverse(),[xa+1.6,17.2]];
  const o=slab(fl(ring),H-5,5,ivory());A.add(o)}
 for(const [u,v] of [[68,682],[62,714],[638,698]]){const o=turn([[.9,0],[.8,.35],[.4,.6],[0,.65]],ivory(),16);const g=k.group(A,m(-(u-351)*q),m(H/2),m((698.5-v)*q));g.rotation.x=-Math.PI/2;g.add(o)}
 {const y0=HB,h=H-HB-HC,y=y0+h/2-H/2,g=k.group(A,0,m(y),m(17.5));at(g,k.box(m(15.6),m(h),m(.3),flat('#0a0a0c')),0,0,-.1);const col={rs501:'#ef8a1c',rs502:'#2a37b4',rs502tw:'#2a37b4',rs522:'#e23431'}[model];g.add(k.ext(shp(rr(0,0,15,h-.4,.2)),m(.35),mat(col,{roughness:.5}),0));
  const t=new T.Group,W='#f4f4f2';t.rotation.z=-Math.PI/2;t.position.z=m(.36);const tx=(s,x,y,hh,o={})=>L.txt(t,s,x,y,hh,{color:W,align:'left',...o});tx('Clear-Com',-h/2+(tw?9:13),1.3,one?4.6:tw?3.5:4.3,{w:700});tx('Intercom Systems',-h/2+(tw?9:13),-3.1,1.8,{w:400});
  if(!one)(st?['MODEL RS-522','TWO-CHANNEL','DUAL LISTEN']:['MODEL 502','TWO-CHANNEL','SELECT']).forEach((s,i)=>tx(s,h/2-26,3.4-i*3.4,1.75,{w:600}));
  if(tw){at(t,k.cyl(m(4.9),m(.2),mat('#e6e6e6')),h/2-32,0,0);const o=k.text('TW',{h:m(3),color:'#1b1b1b',w:700});at(t,o,h/2-32,0,.2)}g.add(t);P('label',g,[0,0,1],5)}
 /* volume wheels */
 for(const [i,x] of one?[['volA',-13.5]]:[['volA',-13.5],['volB',14]]){const g=k.group(A,m(x),m(H/2-10.9),m(6.7)),n=new T.Group,fp=[];for(let j=0;j<120;j++){const a=j/120*6.28318,r=j%3?11.1:10.6;fp.push([r*Math.cos(a),r*Math.sin(a)])}const o=k.ext(shp(fp),m(7.6),blk({roughness:.55}),m(.3));o.rotation.x=-Math.PI/2;o.position.y=-m(3.8);n.add(o);g.add(n);
  const w=turn([[10.4,0],[10.4,.8],[0,.8]],mat('#e9e6da'),48);w.rotation.x=-Math.PI/2;w.position.y=m(4);g.add(w);P(i,g,[0,.35,1],3.4)}
 /* ---- top panel: x as in the drawing, y towards the front ---- */
 const TP=k.group(A,0,m(H/2-5),0);TP.rotation.set(-Math.PI/2,0,Math.PI);const X=u=>(u-(one?332.5:351))*q,X2=u=>(u-351)*q,Y=v=>(698.5-v)*q;
 {const p=[[X2(88),Y(790)],[X2(614),Y(790)],[X2(588),Y(605)],[X2(114),Y(605)]];TP.add(k.ext(shp(p),m(.1),mat('#cfccd0',{roughness:.6,envMapIntensity:.12}),0));
  const xl=v=>X2(88+(790-v)/185*26),xr=v=>X2(614-(790-v)/185*26),band=(a,b,c,z)=>ink(TP,[[xl(b),Y(b)],[xr(b),Y(b)],[xr(a),Y(a)],[xl(a),Y(a)]],c,z);band(672,730,'#9c2f5a',.14);band(675.5,726.5,INK,.16);
  const yb=Y(726.5),yt=Y(675.5),clip=(a,b)=>{/* thin diagonal stripe, kept inside the slanted band */const s=(yt-yb)*.62,w=.42,L0=y=>X2(88)+(y-Y(790))/29*4.08,R0=y=>X2(614)-(y-Y(790))/29*4.08;const x0=a,x1=a+s;if(x0<L0(yb)+.3||x1+w>R0(yt)-.3)return;ink(TP,[[x0,yb],[x0+w,yb],[x1+w,yt],[x1,yt]],'#d6d4d6',.18)};for(let x=-41;x<41;x+=3.05)clip(x);
  ink(TP,rr(X2(350),Y(701),46.4,4.1,.05),'#d6d4d6',.2);L.txt(TP,'PRESS TO TALK-TWICE TO LATCH',X2(350),Y(701),1.95,{color:INK,w:600,z:.26});
  for(const [u,c] of one?[[423,'A']]:[[407,'A'],[254,'B']]){ink(TP,[[X2(u-29),Y(636)],[X2(u+29),Y(627)],[X2(u+29),Y(645)]],INK,.16);L.txt(TP,c,X2(u+39),Y(636),2.6,{color:INK,w:600,z:.18})}L.txt(TP,'CALL',X2(290),Y(763),2,{color:INK,w:600,z:.18})}
 const lamp=(i,u,v,on,off,f,z=2.6,plug)=>{const g=k.group(TP,m(X2(u)),m(Y(v)),0);const o=turn(plug?[[3.1,.1],[3,.7],[1.6,1.2],[0,1.2]]:[[2.75,.1],[2.65,.5],[1.8,1],[0,1.2]],plug?blk():mat(off,{roughness:.35}),30);g.add(o);if(plug)at(g,k.box(m(3.6),m(.5),m(.1),flat('#050506')),0,0,1.25);else{const h=s=>glow(o.material,f(s)?on:null,off,.7);h({});k.screens.push(h)}P(i,g,[0,1,0],z)};
 const key=(i,u,v,w,h,dot)=>{const g=k.group(TP,m(X2(u)),m(Y(v)),0),n=new T.Group;g.add(k.ext(shp(rr(0,0,w+.8,h+.8,.7)),m(.25),flat('#0a0a0b'),0));n.add(k.ext(shp(rr(0,0,w,h,.8)),m(4.2),blk({roughness:.6}),m(.35)));if(dot)at(n,turn([[.75,0],[.6,.5],[0,.65]],blk({roughness:.5}),18),0,0,4.5);g.add(n);P(i,g,[0,1,0],2.8,{press:.05})};
 const z=(s,g,c)=>(s[g]||{})[c];
 lamp('micA',544,640,'#35e85c','#a7aaa9',s=>z(s,'mic','A'));lamp('calA',544,762,'#ff2a1c','#d9b08c',s=>z(s,'cal','A'),2.6,tw);key('talkA',545,701,9.2,6.2);key('call',351,762,9.2,6,1);
 if(!one){lamp('micB',155,640,'#35e85c','#a7aaa9',s=>z(s,'mic','B'));lamp('calB',155,762,'#ff2a1c','#d9b08c',s=>z(s,'cal','B'));key('talkB',155,701,9.2,6.2)}
 /* ---- bottom plate: x as in the drawing ---- */
 const BP=k.group(A,0,-m(H/2),0);BP.rotation.x=Math.PI/2;const s2=.135,U=u=>(u-1452)*s2,R=v=>(725-v)*s2,WT='#e9e9ee';
 {const w0=[[1113,809],[1792,809],[1757,607],[1143,607]].map(([u,v])=>[U(u),R(v)]);ink(BP,w0,WT,.42);const c=[(w0[0][0]+w0[1][0])/2,(w0[0][1]+w0[2][1])/2];ink(BP,w0.map(([x,y])=>[x+(x<0?.5:-.5),y+(y<c[1]?.45:-.45)]),'#14152a',.45)}
 const sc=(u,v)=>{const g=k.group(BP,m(U(u)),m(R(v)),m(.45));g.add(turn([[3.9,0],[3.9,.05],[0,.05]],flat('#d9d4c2'),28));g.add(turn([[3.2,0],[3.2,.6],[2.6,1.5],[1,2],[0,2]],blk({roughness:.4}),30));for(const a of [.3,.3+Math.PI/2]){const o=k.box(m(3.2),m(.75),m(.12),flat('#030304'));o.rotation.z=a;at(g,o,0,0,2)}};[[1160,624],[1745,624],[1128,761],[1776,761],[1485,630]].forEach(([u,v])=>sc(u,v));
 const tx=(t,u,v,h,o={})=>L.txt(BP,t,U(u),R(v),h,{color:WT,w:600,z:.52,...o}),ln=(a,b,c,d)=>line(BP,U(a),R(b),U(c),R(d),.35,WT,.5);
 tx('Intercom',1343,630,2.2);tx('Headset',1648,630,2.2);tx('Clear-Com',1229,789,2.9,{w:700});tx('Mic',1700,762,1.9);tx('H',1655,796,1.9);tx('L',1748,796,1.9);tx('B',1322,747,1.9);tx('A',1478,747,1.9);
 ln(1273,638,1280,630);ln(1280,630,1300,630);ln(1386,630,1406,630);ln(1406,630,1406,644);ln(1564,646,1564,630);ln(1564,630,1606,630);ln(1690,630,1701,630);ln(1701,630,1701,660);ln(1329,782,1338,791);ln(1338,791,1388,791);ln(1424,791,1460,791);ln(1460,791,1470,782);
 {const p=circ(U(1406),R(791),1.7,26);p.slice(4,22).forEach((a,i,r)=>r[i+1]&&line(BP,...a,...r[i+1],.35,WT,.5));line(BP,U(1406)-1,R(791)-1,U(1406)+1.4,R(791)+1.4,.35,WT,.5)}
 const GREEN='#3f8f78',xf=(i,u,v,n)=>{const g=k.group(BP,m(U(u)),m(R(v)),m(.45));g.add(turn([[9.9,0],[9.8,.12],[9.3,.12],[9.2,.05]],flat(WT),48));g.add(turn([[9.2,0],[9.1,1],[8.2,1.3],[7.8,.6],[7.6,-.2]],nk(),52));g.add(turn([[7.7,.1],[7.6,.1],[0,.1]],flat('#0b0c0d'),40));const c=circ(0,0,5.9,44).map(([x,y])=>[Math.max(x,-4.3),y]);at(g,k.ext(shp(c),m(.5),mat(tw||!one?GREEN:GREEN,{roughness:.6}),m(.1)),0,0,.1);(n==3?[[.4,3.85],[4.2,0],[.4,-3.85]]:[[-.8,3.8],[2.7,2.7],[3.9,0],[2.7,-2.7],[-1.6,-3.4],[0,0]]).forEach(([x,y])=>at(g,k.cyl(m(n==3?1.35:.95),m(.1),flat('#030303')),x,y,.75));P(i,g,[0,-1,0],3)};
 const xm=(i,u,v,n)=>{const g=k.group(BP,m(U(u)),m(R(v)),m(.45));const rim=circ(0,0,9.7,52).map(([x,y])=>[x,Math.min(y,7.6)]),inn=circ(0,0,8.3,52).map(([x,y])=>[x,Math.min(y,7)]);ink(g,rim,WT,.03);g.add(k.ext(shp(rim.map(([x,y])=>[x*.965,y*.965]),[inn]),m(.35),ivory(),m(.05)));
  if(!n)at(g,k.ext(shp(inn),m(.6),blk({roughness:.7}),m(.2)),0,0,.1);else{ink(g,inn,'#1b1d1c',.05);ink(g,circ(0,-.4,6.9,44),'#2f6b5a',.08);at(g,k.box(m(3.6),m(.9),m(.3),steel()),0,5.2,.1);({3:[[-4.45,.1],[4.45,.1],[0,-4.4]],4:[[-4,.5],[4,1],[-2.9,-3.1],[2.2,-2]],6:[[-3.8,1.3],[3.6,2],[-2.8,-2.3],[0,.5],[0,-3.2],[2.8,-2.3]]})[n].forEach(([x,y])=>at(g,turn([[n==6?.75:1.05,0],[n==6?.75:1.05,.6],[.5,1.1],[0,1.15]],nk(),16),x,y,.1))}P(i,g,[0,-1,0],3)};
 const n3=one||tw;xf('linein',1237,699,n3?3:6);xm('loop',1406,703,st?0:n3?3:6);xm('headset',1564,703,st?6:4);
 {const g=k.group(BP,m(U(1701)),m(R(699)),m(.45));g.add(turn([[5.1,0],[5,.1],[4.7,.1]],flat(WT),36));g.add(turn([[4.5,0],[4.5,.5],[4.1,.8],[0,.8]],ivory(),36));P('carbon',g,[0,-1,0],2.6)}
 for(const [c,u] of [['B',1322],['A',1478]]){const g=k.group(BP,m(U(u)),m(R(772)),m(.45));g.add(turn([[2.3,0],[2.2,.1],[1.8,.1]],flat(WT),28));g.add(turn([[1.8,.06],[0,.06]],flat('#050507'),24));if(!(one&&c=='B')){at(g,k.cyl(m(1.3),m(.08),mat('#8a8f98')),0,0,.05);at(g,k.box(m(2.2),m(.45),m(.05),flat('#050507')),0,0,.14)}P(c=='B'&&one?'nohole':'side'+c,g,[0,-1,0],2.4)}
 {const g=k.group(BP,m(U(1564)),m(R(791)),m(.45));g.add(k.ext(shp(rr(0,0,16.2,4.6,.2)),m(.15),mat('#d9d9dc',{roughness:.5}),0));P('serial',g,[0,-1,0],3)}
 {const g=k.group(BP,m(U(1701)),m(R(789)),m(.45)),n=new T.Group;ink(g,rr(0,0,9.7,5.1,.1),WT,.03);at(g,k.ext(shp(rr(0,0,8.7,4.4,.2)),m(.1),flat('#070708'),0),0,0,.05);n.add(k.ext(shp(rr(0,0,3.6,3.4,.3)),m(1),blk({roughness:.5}),m(.15)));g.add(n);const f=s=>{n.position.x=m(s.gain=='L'?2.1:-2.1);n.position.z=m(.1)};f({});k.screens.push(f);P('micsw',g,[0,-1,0],2.6)}
 for(const [a,b] of [[1113,1332],[1342,1562],[1572,1791]])ink(BP,rr(U((a+b)/2),R(833),(b-a)*s2,2.1,1),'#6d695c',.43);
 /* connector release, on the left seen from the front */
 {const g=k.group(A,-m(46.6),m(21-H/2),m(4));g.rotation.y=-Math.PI/2+.12;g.add(k.ext(shp(rr(0,0,6.6,13,.8)),m(.6),blk({roughness:.6}),m(.2)));const n=k.ext(shp(rr(0,0,4.8,10.4,.7)),m(2.6),blk({roughness:.45}),m(.3));g.add(n);for(let i=-3;i<4;i++)at(g,k.box(m(4),m(.35),m(.1),flat('#050506')),0,i*1.3,2.95);P('release',g,[-1,.1,.1],4,{press:.04})}
 /* belt clip */
 {const top=H-HC-1.5-H/2,g=k.group(A,0,m(top),-m(17.6)),pr=[[0,0],[5,0],[8.6,-1.6],[9.8,-5],[9.8,-38],[13.2,-46],[12,-47],[7.8,-39],[7.8,-6],[7,-4],[2.2,-3.4],[2.2,-52],[0,-52]];const o=k.ext(shp(pr),m(23),blk({roughness:.6}),m(.4));o.rotation.y=Math.PI/2;o.position.x=-m(11.5);g.add(o);/* x of the profile points to the back */P('clip',g,[0,.1,-1],6)}
 P('case',base,[0,-1,.4],9);
}
