// AJA DANTE-12GAM, -TR-LC and -TR-BNC, 3D models. Front measured in AJA's photo in the manual p. 13 (11.0 pixels per mm), back in the photo on p. 16 (11.06 pixels per mm), SFP modules after the photos on p. 9 and 10. The case is in aja-shared/case127.js.
const D12_BUILD=(k,id)=>{
 const C=AJACase(k),{P,T,F,R,put,rg,cy,bx,rb,pl,tx,part,line,scr,HOLE,NI,NI2,GOLD}=C,u=P.u,X=x=>(x-757)/11,Y=y=>(256.5-y)/11,x=v=>(v-753.5)/11.06,y=v=>(446-v)/11.06,INK='#e6e8e9';
 const rows=(X,Y,L)=>L.flatMap(([v,...S])=>S.flatMap(([a,b,n])=>n==1?[[X(a),Y(v)]]:line(X(a),X(b),n,Y(v))));
 C.plate(F,rows(X,Y,[[103.3,[162,237.3,3]],[136.7,[143.3,218.7,3]],[169,[125,238.7,4]],[201.7,[144,219.7,3]],[234.7,[126,239,4]],[267.7,[145,220,3]],[300.3,[126,239.7,4]],[333,[145,221,3]],[365.7,[127,240,4]],[398.7,[146,221,3]],[431,[165.3,241.3,3]],
  [135.4,[1286.8,1365.4,3]],[167.5,[1267.1,1384.3,4]],[201.4,[1286.8,1364.5,3]],[234.3,[1266.4,1383.2,4]],[267.9,[1285.7,1363.6,3]],[301,[1266.4,1382.8,4]],[334.6,[1285.7,1363.6,3]],[367.5,[1072.1,1382.1,9]],[400.4,[1090.7,1362.5,8]],[433.6,[1072.1,1343.6,8]]]));
 C.plate(R,rows(x,y,[[275.5,[173.8,271.8,4]],[303.8,[157.5,256.5,4]],[332.5,[108,272.5,6]],[360.5,[126,256.5,5]],[388.3,[108.8,273.3,6]],[417,[126.5,257,5]],[445.5,[110.3,208.5,4]],[473.5,[126.8,192.3,3]],[501.3,[111,176.5,3]],[529.8,[127.8,193.3,3]],[557.3,[111.3,210,4]],[585.8,[161.3,227,3]],[613.8,[177.5,210,2]],
  [456,[378.8,411.5,2]],[484.5,[395.3,0,1]],[562,[396,0,1]],[590,[380.3,412,2]],[617.5,[363.5,428.8,3]],
  [275,[502.5,600.5,4]],[303,[518.8,616.3,4]],[332,[503,601,4]],[360,[519.3,584.5,3]],[388,[503,601,4]],[416.5,[519.3,584.5,3]],[444.5,[568.3,0,1]],[472.5,[584.8,0,1]],[500.5,[601.8,0,1]],[528.8,[617.8,0,1]],[557,[602,634.3,2]],[585,[586,683.8,4]],[613,[569.5,667.5,4]],
  [301.3,[1180,1347.5,6]],[330.5,[1162.8,1397.5,8]],[358.8,[1146,1380.5,8]],[387,[1162.3,1396.8,8]],[415,[1178.8,1212,2],[1313.3,1380,3]],[443.8,[1362,1396.3,2]],[471.5,[1378.5,0,1]],[500.5,[1361.8,1395.3,2]],[528.8,[1378,0,1]],[557,[1361.5,1394.5,2]],[585.8,[1343.8,0,1]],[585,[1079.3,0,1],[1177.5,0,1]],[613.8,[1094.5,1194.3,4]]]));
 for(const [a,b] of [[115,89.3],[117,430.7],[1396.8,87],[1394.6,432]])scr(F,X(a),Y(b));for(const [a,b] of [[105.5,276],[112,618.8],[1398,273],[1395,622]])scr(R,x(a),y(b));
 // ---- front
 const lab=(f,X,Y,s)=>(t,a,b,v,h=1.5)=>tx(f,t,X((a+b)/2),Y(v),h,(b-a)/s),A=lab(F,X,Y,11),Z=lab(R,x,y,11.06),blk=P.dk('#0c0d0e',.45),G=C.G;
 A('DANTE-12GAM',1046.8,1361.8,91,3.05);
 {const g=G();g.add(rb(45.4,34.4,.5,.6,blk,.1));const c=k.screen(u(44.4),u(33.3),960,(c,a,b,st)=>D12_LCD(c,a,b,st.lcd));put(g,c,0,0,.56);part('lcd',put(F,g,X(537),Y(258),0),{zoom:3.4,az:0,el:0})}
 for(const [id,a,b,t] of [['back',987.9,166.4,'BACK'],['enter',987.9,301.4,'ENTER'],['up',1163.6,166.4,1],['down',1163.6,301.4,-1]]){const g=G();put(F,rb(12.9,8.2,.06,1.5,HOLE,0),X(a),Y(b),0);g.add(rb(11.1,6.9,1.5,1,blk,.35));let o;if(t===1||t===-1){o=k.mesh(new T.ShapeGeometry(k.shape([[-1.7,-1.9*t],[1.7,-1.9*t],[0,1.9*t]].map(p=>p.map(u)))),P.ink(INK));o.material.side=T.DoubleSide;put(g,P.flat(o),0,0,1.56)}else{o=P.text(t,1.6,{color:'#ffffff',w:700});const w=G();o.scale.x*=(t=='BACK'?5.7:6.9)/C.wid(o);w.add(o);put(g,P.flat(w),0,0,1.56)}part(id,put(F,g,X(a),Y(b),0),{press:.7,zoom:3})}
 part('usb',put(F,C.usbc(),X(986.8),Y(401.4),0),{zoom:2.8});
 // ---- back
 Z('DANTE-12GAM',1129,1360,271,2.4);Z('VIDEO SFP',334,456,418);Z('SDI IN',265,332,617);Z('SDI OUT',455,546,617);Z('ETH1',720,777,595);Z('POE+',718,780,621);Z('ETH2',989,1047,595);Z('Dante',843,970,609,2.9);Z('POWER',1217,1305,596);Z('10-18 VDC',1204,1318,624);
 part('sin',put(R,C.bnc(),x(297),y(522),0));part('sout',put(R,C.bnc(),x(492.5),y(523),0));
 {const h=C.power(-.185);h.rotation.z=Math.PI/2;part('dc',put(R,h,x(1260),y(502),0),{zoom:3})}
 // etherCON: bright ring in three pieces, PUSH tab, black inside with the RJ45 opening
 const ring='#a2a5a7',RM=k.mat(ring,{metalness:.55,roughness:.32}),arc=(r1,r0,a,b)=>{const L=[],n=28;for(let i=0;i<=n;i++){const w=a+(b-a)*i/n;L.push([r1*Math.cos(w),r1*Math.sin(w)])}for(let i=n;i>=0;i--){const w=a+(b-a)*i/n;L.push([r0*Math.cos(w),r0*Math.sin(w)])}return L},lum=[];
 const eth=(id,cx)=>{const g=G(),J=P.dk('#1b1c1e',.55),D=Math.PI/180;g.add(cy(10.3,.4,P.dk('#0d0e0f',.6)));g.add(rg(10,8.75,3.2,P.dk('#121314',.5)));
  put(g,pl(arc(10.95,9.75,122*D,418*D),3,RM,.3),0,0,1);put(g,pl(arc(10.95,9.75,60*D,120*D),3,RM,.3),0,0,1);
  const op=[[-5.9,3.1],[-5.9,-3.8],[-3.3,-3.8],[-3.3,-5.4],[-1.8,-5.4],[-1.8,-6.7],[1.8,-6.7],[1.8,-5.4],[3.3,-5.4],[3.3,-3.8],[5.9,-3.8],[5.9,3.1]],disc=[];for(let i=0;i<48;i++){const w=i*7.5*D;disc.push([7.7*Math.cos(w),7.7*Math.sin(w)])}
  put(g,P.holed(disc,[op],1.6,J,.12),0,0,.4);put(g,bx(12.4,10.4,.1,HOLE),0,-1.8,.42);for(let i=0;i<8;i++)put(g,bx(.45,3,.3,P.dk('#5a4326',.5)),-3.57+i*1.02,-2.9,.5);
  put(g,bx(3,1.6,2.6,P.dk('#0b0c0c',.6)),0,8,.3);for(const e of [-1,1]){put(g,bx(1.05,3.4,.3,NI),e*6.75,.1,1.9);put(g,bx(.5,.45,.1,HOLE),e*6.5,.1,2.15);put(g,cy(.5,.4,J),e*4.9,6.3,2)}
  put(g,rb(9.9,5.9,1.1,2.4,RM,.3),0,13.5,2.6);put(g,bx(5,2.6,1,RM),0,10.6,2.5);const t=P.text('PUSH',1.9,{color:'#8b8f92',w:400});put(g,P.flat(t),0,12.6,3.78);put(g,rg(1.05,.88,.08,P.dk('#9a9da0',.5)),0,14.9,3.7);part(id,put(R,g,x(cx),y(450),0),{zoom:3.2})};
 eth('eth1',747);eth('eth2',1017);
 const torx=(a,b)=>{const g=G();g.add(cy(2.2,1,P.dk('#2a2b2d',.4),{top:1.75}));const L=[];for(let i=0;i<12;i++){const w=i*Math.PI/6,r=i%2?.62:.98;L.push([r*Math.cos(w),r*Math.sin(w)])}put(g,pl(L,.04,HOLE),0,0,1);put(R,g,x(a),y(b),0)};
 [[638,341],[907.5,340],[855.5,558.8],[1125.5,558.8]].forEach(q=>torx(...q));
 // round windows beside the tabs: the lights of the two ports
 for(const [q,a,b] of [['a1',670,294.5],['s1',823.7,295.5],['a2',942.5,295.5],['s2',1095.3,294]]){const g=G(),m=P.ink('#17191b');lum.push([m,q,'#17191b']);g.add(rg(1.2,.98,.08,HOLE));g.add(P.flat(cy(1,.3,m,{top:.7})));part(q,put(R,g,x(a),y(b),0),{zoom:3})}
 // ---- SFP cage and module
 {const o=G(),W=14.6,H=9.5;o.add(rb(W+.5,H+.5,.1,.4,HOLE,0));o.add(P.holed(P.rr(W,H,.6),[P.rr(W-.8,H-.8,.3)],.9,NI,.1));put(o,bx(W-.8,H-.8,.05,HOLE),0,0,.12);
  for(const e of [-1,1])put(o,bx(.35,.7,.6,HOLE),e*2.65,-H/2+.25,.5);
  if(id=='gam'){put(o,bx(8,3.3,.05,P.dk('#0d0c0b',.6)),2.3,-.6,.15);for(let i=0;i<10;i++)for(const [y,h] of [[.4,1.5],[-1.7,1]])put(o,bx(.33,h,.05,P.dk('#5a4b33',.5)),-1.2+i*.74,y,.2)}
  else{const m=G(),S=k.mat('#84878a',{metalness:.85,roughness:.34}),w=13.2,h=8.2;put(o,m,0,0,.1);
   if(id=='lc'){put(m,P.holed(P.rr(w,h,.5),[P.rr(5.1,6.2,.2,-3.1,-.3),P.rr(5.1,6.2,.2,3.1,-.3)],11,S,.2),0,0,0);put(m,bx(w-1,h-1,.1,HOLE),0,0,.3);for(const e of [-1,1]){put(m,rg(1.25,.65,7,P.dk('#c9c4b6',.5)),e*3.1,-.4,.4);put(m,bx(.7,1.1,8,S),e*3.1-2.2*e,-2.7,2)}
    const t=G();t.rotation.x=-Math.PI/2;put(m,t,0,h/2+.02,8.6);t.add(bx(w-.4,2.4,.1,P.dk('#0a2a86',.7)));for(const e of [-1,1]){const tr=k.mesh(new T.ShapeGeometry(k.shape([[-1.1,-.8*e],[1.1,-.8*e],[0,.9*e]].map(p=>p.map(u)))),P.ink('#d9c9a8'));tr.material.side=T.DoubleSide;put(t,P.flat(tr),e*3.6,0,.13)}
    for(const e of [-1,1])put(m,bx(4.6,.06,3.4,HOLE),e*3.2,h/2+.03,4.6);for(let i=0;i<5;i++)put(m,rb(2.1,.35,2.6,.15,NI,.05),-5+i*2.5,h/2+.15,.3);for(const e of [-1,1]){const p=cy(.8,.3,NI2,{seg:20}),q=G();q.add(p);q.rotation.y=e*Math.PI/2;put(m,q,e*w/2,-2.6,9.4)}}
   else{const B=P.dk('#232428',.75),K=P.dk('#1c1d1f',.8),WS=P.paint('#e9eae8',.6);m.add(rb(w,h,7,.5,S,.2));for(let i=0;i<4;i++)put(m,rb(2.4,.35,3,.15,NI,.05),-4.6+i*3.1,h/2+.12,.3);for(const e of [-1,1])put(m,bx(.2,2.4,2.4,HOLE),e*(w/2+.02),-.8,3);
    // pull strap over the two cables
    const s=G();s.rotation.x=-Math.PI/2;put(m,s,0,2.6,6);const loop=[[-6.4,0],[6.4,0],[6.4,-17],[4.6,-22],[4.6,-44],[3,-47],[-3,-47],[-4.6,-44],[-4.6,-22],[-6.4,-17]];s.add(P.holed(loop.slice().reverse(),[P.rr(4.6,19,2.2,0,-32)],1.7,B,.3));
    for(const [e,mark] of [[-1,''],[1,'R']]){const L=105,a=e*.055,q=G();q.rotation.y=a;q.rotation.x=.045;put(m,q,e*2.6,-1,6.5);q.add(cy(2.5,12,K,{top:1.9}));put(q,cy(1.55,L,K,{seg:24}),0,0,10);put(q,cy(2,16,WS,{seg:28}),0,0,L-12);put(q,cy(2.7,15,WS,{seg:28}),0,0,L+3);
     if(mark){const t=P.text(mark,2.4,{color:'#2b2c2e',w:600}),z=G();z.rotation.x=-Math.PI/2;z.add(t);t.rotation.z=Math.PI/2;put(q,P.flat(z),0,2.04,L-4)}
     put(q,cy(6.3,11,NI,{seg:40}),0,0,L+17);for(let i=0;i<30;i++){const w=i*Math.PI/15;put(q,bx(.5,.5,10,NI2),6.3*Math.cos(w),6.3*Math.sin(w),L+17.5)}put(q,rg(4.85,4.15,13,NI),0,0,L+28);put(q,cy(4.15,1,P.dk('#bdb7a6',.6)),0,0,L+29);put(q,rg(1.4,.6,8,P.dk('#d8d3c4',.6)),0,0,L+30);put(q,cy(.6,7,GOLD),0,0,L+30);for(const v of [1,-1]){const h=G();h.add(cy(.95,1.1,NI,{seg:16}));h.rotation.x=-v*Math.PI/2;put(q,h,0,v*4.7,L+36)}}}}
  part('sfp',put(R,o,x(393),y(343.5),0),{zoom:id=='bnc'?7:3})}
 C.underside('holes');C.lights(lum);C.done('case')};
