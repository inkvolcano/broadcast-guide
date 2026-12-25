// Shure AD4D / AD4Q, 3D model. 483 x 44 x 333 mm (guide, Specifications). Positions: line drawings of the front and back in the guide; shapes and colours: Shure's product photos.
// s = scene units per millimetre. Front drawing: X, Y in pixels of a 2000 px wide drawing, 0.2504 mm each. Back drawing: 0.2234 mm per pixel.
const build=k=>{
 const s=.0245,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,W=432,H=44,D=333,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q}),rr=P.rr;
 const black=P.paint('#0f1011',.8),panel=P.paint('#1d1f21',.7),gloss=P.dk('#0c0d0e',.35),white=k.mat('#d9dddf',{roughness:.6,metalness:.05}),INK='#e8ebec',BK='#1b1d1f';
 const root=k.group(null,0,0,0),fx=X=>(X-995.5)*.2504,fy=Y=>(153-Y)*.2588,rx=X=>(X-992.5)*.2234,ry=Y=>(139.5-Y)*.2234;
 // ---- case
 put(root,rb(W,H-1,D-10,1.2,black,.4),0,0,-D/2+3);
 {const t=k.face(root,'top',0,u(H/2-.4),0);for(const x of [-190,-65,65,190])for(const y of [-140,0,135])put(t,P.screw(2.6,.7),x,y,0)}
 for(const q of [1,-1]){const f=k.face(root,q>0?'rear':'front',u(q*(W/2+.1)),0,0);for(const y of [-1,1])part('vent',put(f,P.mesh(112,30),y*62,0,0),{zoom:9});
  // carrying loops at the back
  const g=k.group(root,u(q*(W/2-1.6)),0,u(-D/2+3)),l=k.frame(u(26),u(40),u(6),u(5),u(6),black);l.rotation.y=-Math.PI/2;l.position.x=u(3);g.add(l);part('rloop',g,{zoom:7})}
 // ---- rack ears with the front loops
 const ear=q=>{const h=k.group(root,0,0,u(D/2-13)),x0=206,x1=241.5,w=x1-x0,cx=(x0+x1)/2;if(q<0)h.scale.x=-1;
  const slot=y=>rr(10.4,7,3.4,230.6-cx,y),big=[];for(let i=0;i<=30;i++){const a=-Math.PI/2+.62+i/30*(Math.PI*2-1.24);big.push([215.3-cx+Math.cos(a)*6.6,-.8+Math.sin(a)*6.6])}
  put(h,P.holed(rr(w,H-.4,1.4),[slot(14.2),slot(-15.6),big],3,black,.4),cx,0,0);part('ears',h,{zoom:6,at:[u(cx),0,u(3)]});
  const l=k.frame(u(27),u(41),u(5.4),u(5),u(7),black);l.rotation.y=-Math.PI/2;const g=k.group(root,u(q*203),0,u(D/2+3));l.position.x=u(2.7);g.add(l);part('floop',g,{zoom:6})};ear(1);ear(-1);
 // ---- front panel
 const F=k.face(root,'left',0,0,u(D/2-10)),PW=401;put(F,rb(PW,H-1.4,4,.8,black,.4),0,0,0);const z=4.05;put(F,bx(PW-3,30.6,.5,panel),0,-2.6,3.9);const Z=4.5,fp=(id,g,X,Y,q,dz=0)=>part(id,put(F,g,fx(X),fy(Y),Z+dz),q),lab=(t,X,Y,h,o={})=>put(F,P.text(t,{h,color:INK,w:500,...o}),fx(X),fy(Y),Z+.12),strip=(t,X,o={})=>put(F,P.text(t,{h:2.1,color:INK,w:500,...o}),fx(X),fy(83.5),z+.1);
 for(let i=0;i<34;i++)put(F,rb(7,2,.1,1,HOLE),-190+i*11.5,-20.1,z);
 const seps=AQ?[407,595,784,972,1161]:[407,595,784];for(const X of seps)put(F,bx(.45,32,.16,HOLE),fx(X),fy(163),Z);
 put(F,P.text('SHURE',{h:3,color:INK,w:700,align:'left'}),fx(214),fy(83),z+.1);lab(AQ?'AD4Q':'AD4D',215,104,3.2,{align:'left',w:400});lab('AXIENT DIGITAL',214,203,1.5,{align:'left'});lab('Wireless Receiver',214,213,1.5,{align:'left',w:400});
 put(F,P.phones(INK,1),fx(328),fy(83),z+.1);strip('IR',378);
 fp('clip',P.lamp(.8,L=>'','#4a4e51'),304,101,{zoom:3});fp('hvol',P.grip(5.4,13,{mark:1,cap:'#1d1f22',n:36}),327,118,{turn:1,press:1,zoom:3.6});fp('jack',P.jack(4.7),324.5,198,{zoom:3.6});
 {const m=new T.MeshPhysicalMaterial({color:'#3a0a0e',roughness:.18,metalness:0,reflectivity:.25,envMapIntensity:.4});m.color.convertSRGBToLinear();fp('irwin',rb(7.6,11,.8,.7,m,.2),378.5,125,{zoom:3.4});fp('irled',P.lamp(1.1,L=>L.led?.ir),378,161,{zoom:3});fp('light',rb(7.6,11,.7,.7,k.mat('#c5c8ca',{roughness:.5}),.2),378.5,197,{zoom:3.4})}
 for(let c=0;c<(AQ?4:2);c++){const o=c*188.4,n=c+1;strip('RX '+n,453+o);strip('RF',510+o);strip('AUDIO',556+o);
  fp('chan',P.button(9.6,9.8,String(n),{h:4.6,w:400,r:1,on:L=>L.btn?.['ch:'+n]}),453.5+o,137,{press:.03,zoom:3.6});fp('sync',P.button(9.8,4.4,'SYNC',{h:1.7,r:.8,on:L=>L.on}),453.5+o,207.5,{press:.03,zoom:3.6});
  lab('A',486+o,132,1.5);lab('B',523+o,132,1.5);lab('OL',508+o,145,1.4);
  const tx=c?()=>'':L=>L.led?.ant,rf=c?()=>'':L=>L.led?.rf;for(const X of [494,522]){fp('ant',P.lamp(.95,tx),X+o,117,{zoom:3});for(let r=0;r<6;r++)fp('rfled',P.lamp(.95,r?rf:()=>''),X+o,145+r*14,{zoom:3})}
  for(let r=0;r<8;r++)fp('aud',P.lamp(.95,()=>''),550+o,117+r*14,{zoom:3})}
 // ---- display
 {const S0=new Ad4Sim,w=68.6,h=30.9;put(F,rb(w+2,h+2,.5,1.2,gloss,.15),fx(1325),fy(155),Z-.1);const g=k.screen(u(w),u(h),1200,(c,W,H,st)=>{Object.assign(S0,st);S0.draw(c,W,H);P.setLights(S0.lights())}),q=k.group(F,u(fx(1325)),u(fy(155)),u(Z+.45));q.add(g);part('lcd',q,{zoom:4})}
 strip('FUNCTION',1517);strip('CONTROL',1682);strip('POWER',1760);
 [108,140.5,173,205.5].forEach((Y,i)=>{const b=P.button(12.4,5.4,'',{r:.8});const m=P.ink('#54585b').clone(),l=P.flat(bx(5,.5,.05,m));l.material=m;put(b,l,0,0,1.65);P.lit.push(L=>m.color.copy(P.C(L.btn?.['f'+(i+1)]?'#ffffff':'#54585b')));fp('func',b,1517,Y,{press:.03,zoom:3.4})});
 fp('enter',P.button(15,6.6,'ENTER',{h:2,r:1,off:'#3f8a50',c:'#58e07a',on:L=>L.on}),1595.5,110,{press:.03,zoom:3.4});fp('exit',P.button(15,6.6,'EXIT',{h:2,r:1,off:'#99444a',c:'#ff5a62',on:L=>L.on}),1595.5,204,{press:.03,zoom:3.4});lab('PUSH',1596,156,1.9);
 fp('wheel',P.grip(10.4,19,{n:64,cap:'#3a3d40'}),1671.5,152.5,{turn:1,press:1,zoom:4});
 {const g=new T.Group;g.add(rb(10.6,24,1,.8,gloss,.2));const r=rb(5.4,17,2.4,.5,P.dk('#17181a',.5),.4);r.rotation.x=.12;put(g,r,0,0,.5);const a=P.text('I',{h:2.4,color:INK}),b=P.text('O',{h:2.4,color:INK});put(g,a,0,5,3.6);put(g,b,0,-4.6,2.7);fp('power',g,1763.5,161,{zoom:3.6})}
 // ---- back
 const R=k.face(root,'right',0,0,u(-D/2+3));put(R,rb(W-4,H-3,2.4,.6,white,.2),0,0,-1);const RZ=1.4,con=(id,g,X,Y,q)=>part(id,put(R,g,rx(X),ry(Y),RZ),q),tag=(t,X,Y,h=2.1,o={})=>{const m=put(R,P.text(t,{h,color:BK,w:500,...o}),rx(X),ry(Y),RZ+.1);if(o.rot)m.rotation.z=o.rot;return m},line=(x0,y0,x1,y1)=>put(R,P.flat(bx(Math.max(.35,Math.abs(x1-x0)*.2234),Math.max(.35,Math.abs(y1-y0)*.2234),.04,P.ink(BK))),rx((x0+x1)/2),ry((y0+y1)/2),RZ+.05);
 con('acin',P.iec('in'),185,135);con('acout',P.iec('out'),355,135);{const f=put(R,rb(11.4,24.2,.2,.9,P.dk('#1f2022',.5),.05),rx(185)+12,ry(135),RZ+2.7);part('fuse',f,{zoom:3.6})}
 tag('AC Power',80,139,2.3,{rot:Math.PI/2});tag('Input: 100-240 V ~ 50/60 Hz',186,50,1.4);tag('Output: 100-240 V ~',355,50,1.4);
 const port=(id,X,Y,f)=>{const g=P.rj45(18.6,14.6,'#b9bdbf','#b9bdbf');if(f)g.rotation.z=Math.PI;con(id,g,X,Y,{zoom:3.6})};port('ctrl',571.5,102);port('dante',662,102);port('ctrl',571.5,181,1);port('dante',662,181,1);
 tag('ctrl 1',571,55,2.3);tag('Dante™1',669,55,2.3);tag('ctrl 2',571,226,2.3);tag('Dante™2',669,226,2.3);tag('PoE',495,141,2.3);line(497,56,497,130);line(497,152,497,224);line(497,56,545,56);line(497,224,545,224);put(R,P.net(BK,.8),rx(728),ry(143),RZ+.06);
 const bnc=(id,X,Y)=>con(id,P.bnc(15.5),X,Y,{zoom:3.6});bnc('wcin',788,96);bnc('wcthru',788,175);tag('in',833,117,2);tag('word clock',788,222,1.7);
 if(AQ){con('aes',P.toggle(0),856,94,{zoom:3});tag('AES3\non',855,62,1.8);line(876,95,894,95);line(894,55,894,95);line(894,55,908,55);tag('AES3 3&4',954,55,1.9);line(1000,55,1102,55);tag('AES3 1&2',1152,55,1.9)}else tag('AES3 1&2',959,55,1.9);
 con('term',P.toggle(0),856,179,{zoom:3});tag('thru',856,154,1.9);tag('75 Ω term',858,212,1.9);
 const X0=[1561.5,1361,1160,959],sc=[[9.9,10.3],[-10.3,-10.3]];for(let n=1;n<=4;n++){const X=X0[n-1];if(!AQ&&n==3)continue;if(!AQ&&n==4){con('aesout',P.xlr3(sc),X,125);continue}
  con('xlr',P.xlr3(sc),X,125);con('mic',P.toggle(1),X+72,95,{zoom:3});con('gnd',P.toggle(0),X+107,95,{zoom:3});tag('line',X+72,69,1.7);tag('mic',X+72,120,1.7);tag('lift',X+107,69,1.7);tag('gnd',X+107,120,1.7);con('trs',P.jack(6.2),X+89,172,{zoom:3.4});tag('-10dB',X+89,210,1.7);tag('output '+n,X-4,199,2.6);line(X+126,66,X+126,216)}
 if(!AQ)line(1287,66,1287,216);
 bnc('antin',1736,101);bnc('antin',1889,101);bnc('casc',1736,183);bnc('casc',1889,183);tag('B',1781,63,2.6);tag('A',1935,63,2.6);tag('D',1781,152,2.6);tag('C',1935,152,2.6);tag('12 V DC out',1813,83,1.6);tag('150mA',1813,118,1.6);tag('cascade',1813,169,1.7);
 con('bias',P.lamp(1.2,L=>L.led?.bias,'#5a5e60'),1814,100,{zoom:3});if(AQ){con('quad',P.lamp(1.2,L=>L.led?.quad,'#5a5e60'),1814,204,{zoom:3});tag('quadversity',1813,224,1.7)}
 P.backlight(root);P.setLights(new Ad4Sim().lights())};
