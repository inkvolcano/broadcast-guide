// AJA IP25-R, 3D model. Front and back measured in AJA's photos in the manual p. 7 (9.25 and 12.56 pixels per mm). The case itself is in aja-shared/case127.js.
const IP25_BUILD=k=>{
 const C=AJACase(k),{P,F,R,put,rg,cy,bx,rb,tx,part,line,scr}=C,X=x=>(x-671)/9.25,Y=y=>(411-y)/9.25,x=v=>(v-902)/12.56,y=v=>(399-v)/12.56;
 const row=(X,Y)=>(v,...L)=>L.flatMap(([a,b,n])=>n==1?[[X(a),Y(v)]]:line(X(a),X(b),n,Y(v))),f=row(X,Y),r=row(x,y),e2=[1176,1203.5,2],e1=[1189.5,0,1];
 C.plate(F,[...f(261.7,[338.7,1025.7,26]),...f(286.7,[352.7,1038.3,26]),...f(309.3,[146.3,1190.7,39]),...f(333,[134,1009.3,33],e2),...f(356.3,[147,996,32],e1),...f(380.7,[134,161.4,2],[818,1009.3,8],e2),...f(404.3,[147.7,0,1],[831,995.7,7],e1),...f(427.7,[134.3,161.7,2],[818,1009.3,8],e2),...f(451.3,[148,0,1],e1),...f(476,[134.3,162,2],e2),...f(499,[148.3,0,1],e1),...f(552.3,[176.7,1160.3,37]),[X(936.7),Y(488.3),.75],[X(988.7),Y(521),.75]]);
 C.plate(R,[...r(208.5,[257.5,1385.5,31]),...r(241,[241.5,1595.5,37]),...r(274,[185,1615,39]),...r(305.5,[764,1594.5,23]),...r(338,[783,1613.5,23]),...r(598.5,[226,1573.5,37])]);
 for(const [a,b] of [[132.7,265.7],[135,546.7],[1204,265.7],[1202.7,552]])scr(F,X(a),Y(b));for(const [a,b] of [[167,204],[168.5,596],[1635.5,200],[1633.5,595]])scr(R,x(a),y(b));for(const a of [261.5,466.5,673.5])scr(R,x(a),y(345),1);
 const t=(f,X,Y,s)=>(t,a,b,v,h=1.5)=>tx(f,t,X((a+b)/2),Y(v),h,(b-a)/s),A=t(F,X,Y,9.25),Z=t(R,x,y,12.56);
 A('IP25-R',1065,1172.7,267,2.7);A('POWER',1055,1126.7,349);A('10-16 VDC',1044,1138,371.7);A('CONTROL',649.3,742.7,399.3);A('USB',821,860,459.3);A('MEDIA 1',267.3,343.3,412.7);A('MEDIA 2',424.7,501.3,412.7);
 Z('IP25-R',1440,1591.5,201,2.8);Z('HDMI 1',284,370,449);Z('HDMI 2',570,657,449);[[832,895],[1044,1109],[1258,1323],[1472,1540]].forEach(([a,b],i)=>Z('SDI '+(i+1),a,b,381));
 const L=[],lum=(q,o)=>{const m=P.ink(o);L.push([m,q,o]);return m};
 // light pipes: activity above, link below (p. 8)
 for(const [q,a,b] of [['act1',199.3,452.7],['link1',199.7,499],['act2',566.7,453.7],['link2',566.3,500]]){const g=C.G();g.add(rg(1.32,1.1,.1,C.HOLE));g.add(P.flat(cy(1.15,.45,lum(q,'#191b1e'),{top:.7})));part(q,put(F,g,X(a),Y(b),0),{zoom:3})}
 {const g=C.G();g.add(P.flat(cy(.72,.05,lum('pwr','#0b0c0d'))));part('pwr',put(F,g,X(988.7),Y(521),-.25),{zoom:3})}{const g=C.G();g.add(cy(.72,.1,P.dk('#2b2c2f',.5)));part('safe',put(F,g,X(936.7),Y(488.3),-1),{zoom:3})}
 for(const [id,a] of [['m1',306.7],['m2',462.5]]){const o=C.G();o.add(rb(15.4,10.4,.1,.5,C.HOLE,0));o.add(P.holed(P.rr(14.8,9.8,.5),[P.rr(14,9,.3)],.8,C.NI,.1));put(o,bx(14,9,.05,C.HOLE),0,0,.12);put(o,bx(4.9,.75,.5,C.NI),0,-4.35,.4);for(const e of [-1,1])put(o,bx(.35,.7,.6,C.HOLE),e*2.65,-4.55,.4);
  // the contacts lie deep inside, in two rows
  put(o,bx(7.4,3.2,.05,P.dk('#0d0c0b',.6)),2.4,-.4,.15);for(let i=0;i<10;i++)for(const [y,h] of [[.3,1.5],[-1.6,1]])put(o,bx(.3,h,.05,P.dk('#5a4b33',.5)),-.8+i*.72,y,.2);part(id,put(F,o,X(a),Y(482),0),{zoom:3})}
 {const g=P.rj45(17.2,11,'#d8d8cc','#d8d8cc');for(const e of [-1,1])put(g,bx(2.4,3.2,.05,P.dk('#3a3d4a',.4)),e*7,3,1.86);part('ctl',put(F,g,X(693.7),Y(476),-1.5),{zoom:3})}
 part('usb',put(F,C.usbc(),X(839.2),Y(495.5),0),{zoom:2.8});part('dc',put(F,C.power(Math.PI/2+.09),X(1089),Y(454),0),{zoom:3});
 for(const [id,a] of [['h1',327],['h2',612.5]])part(id,put(R,P.hdmi(),x(a),y(514),0),{zoom:3});
 [861.5,1075,1289.5,1503].forEach((a,i)=>part('s'+(i+1),put(R,C.bnc(),x(a),y(489),0)));
 C.underside('holes');C.lights(L);C.done('case')};
