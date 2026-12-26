/* 3D model of the ADVC G2: front and back. Places: drawings on pages 3 and 5 of the manual (7.44 px = 1 mm). Case and connectors: case.js. */
const G2_BUILD=k=>{const r=(a,n)=>Array.from({length:n},(_,i)=>a+i*5.02),C=ADVC(k,{name:'G2',sub:' ',f:[693,609,7.44],r:[608.5,365,7.44],vf:[246,29.8,[467,751]],
vr:[[11.3,...r(-55.4,10),34.8,40.1,55.1],[8.3,-57.9,-52.9,-37.8,-32.8,-12.7,37.5,57.6],[5.2,-55.4,-35.3,-10.2,34.8,40.1,55.1],[2.2,-57.9,-32.8,-12.7,-7.7,32.3,37.5,57.6],[-.7,-55.4,-35.3,-10.2,34.8,40.1,45,50.1,55.1],[-3.8,-57.9,-32.8,...r(-12.7,15)],[-6.8,-55.4,-35.3,-30.2,...r(-15.2,15)],[-9.8,-57.9,-52.9,...r(-37.8,20)],[-12.8,-55.4,-50.3,...r(-40.3,20)],[-15.8,...r(-57.9,24)]]});
const {put,F,R,x,y,X,Y,P,tx,WH,box,bnc,led}=C,f=(id,o,a,b,z=4)=>P(id,put(F,o,x(a),y(b),0),z);
box(281,475,478,604,'SDI IN',581);box(480,775,478,604,'SDI OUT',581);box(779,1160,478,604,'ANALOG VIDEO OUT',581);box(281,475,608,739,'HDMI IN',716);box(480,650,608,739,'Ref IN',716);box(655,775,608,739,'AES/EBU OUT',716);box(779,1160,608,739,'ANALOG AUDIO OUT',716);
P('pwr',led(252,570,k.mat('#2f8fe6',{emissive:'#1b5fae'})),3);tx(F,'⏻',x(252),y(537),3);P('dnc',led(252,701),3);tx(F,'Down\nConv.',x(249),y(662),1.7);
f('sin',bnc(),352,537);P('sin',led(455,570),4);f('sdi',bnc(),592,537);f('sdi',bnc(),711,537);
for(const [a,id,t] of [[842,'any','Y / CVBS'],[961,'anb','Pb / S-Y'],[1080,'anr','Pr / S-C']]){f(id,bnc(),a,537);tx(F,t,x(a),y(489),1.7)}
f('hdmi',C.hdmi(),352,680);tx(F,'HDMI',x(352),y(634),2.2);P('hdmi',led(455,701),4);
f('ref',bnc(),592,670);P('lock',led(508,701),3);tx(F,'Locked',x(514),y(633),2);put(F,k.box(.25,5.2,.1,WH),x(508),y(665),.1);f('aes',bnc(),711,670);
for(const [a,t] of [[887,'Ch.1'],[1036,'Ch.2']]){f('aud',C.jack(),a,656);tx(F,t,x(a+55),y(628),2)}
for(const [a,b] of [[412,507],[652,507],[902,507],[1021,507],[652,638]])C.screw(F,x(a),y(b));
const b=(id,o,p,q,z=4,s)=>P(id,put(R,o,X(p),Y(q),0),z,s);
b('dc',C.dc(),272,393);C.t('DC IN\n5V-16.8V',271,318,2);b('mode',C.dial(0),440,379,3,{turn:1});C.t('OPERATION\nMODE',440,318,2);b('dip',C.dip(),698,296);C.t('DIP SW',697,349,2.1);b('usb',C.usb(),963,314,3);C.t('USB',963,274,1.9)};
