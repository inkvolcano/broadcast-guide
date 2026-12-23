// Ki Pro Ultra 12G, 3D model. Real size 219.4 x 84.1 x 268.9 mm (width, height, depth over knob and BNCs), plus the side handle and 7.1 mm feet.
// All positions are read from the dimension drawings in the manual, p. 85 to 87. X from the left, Y from the bottom, D = depth behind the side parts of the front.
// Scale: s = scene units per millimetre.
// The Ki Pro Ultra and Ultra Plus have the same case and the same drawings; o changes the names, the signs and the screen for them.
function build(k,o={}){
 const big=o.name||'ULTRA 12G',G=o.name?'':'12G ';
 const X=KiPro(k,{rear:KPU_REAR,under:[[17.1,108.3],[37.1,108.3],[34.7,133.8],[45,200.4],[208.6,106.8],[208.6,186.7]],plate:[70.8,85.8,112.3,124]}),{P,s,u,W,root,at,F,B,R,part,fp,bp,lab,con,tag,wh,skin,skin2}=X,{put,rb,cy,bx,rg,pl,HOLE,NI2}=P,T=k.T;
 const win=[[57.6,4.9],[74.4,4.9],[75.1,5.6],[75.2,15.4],[75.7,16.4],[76.8,16.8],[77.9,16.4],[78.3,15.4],[78.5,5.6],[79.2,4.9],[161.9,4.9],[161.9,80],[57.6,80]];
 at(P.holed(P.rr(126.6,81.9,1.6,W/2,42.45),[win],2.7,skin,.9),0,0,-10.2);
 at(rb(103.8,12.6,.5,.4,skin2),109.7,11,-10.25);at(rb(104.3,59,.6,.5,k.mat('#050607',{roughness:.3,metalness:0,envMapIntensity:.5})),109.75,47.2,-10.25);
 {const b=bx(104.3,3.7,.4,skin2);b.rotation.x=.5;at(b,109.75,78.3,-10.9)}
 // PAK bays
 const bay=(id,n,x0)=>{const c=[[0,3],[3,0],[12,0],[13,1],[13,60.9],[12,61.9],[3,61.9],[0,58.9]].reverse().map(([x,y])=>[x0+x,11.3+y]),ins=c.map(([x,y])=>[x0+6.5+(x-x0-6.5)*.83,42.25+(y-42.25)*.965]),g=k.group(F,0,0,0);
  g.add(P.holed(c.slice().reverse(),[ins.slice().reverse()],.35,P.dk('#0c0c0d',.7),.12));put(g,pl(ins.slice().reverse(),.1,HOLE),0,0,.02);part(id,g,{zoom:6});
  // PAK cartridge: two ribbed halves, status light, two grooves
  const pk=new T.Group,m=P.matt('#232324'),o=[[0,2.8],[2.8,0],[9.6,0],[9.6,59],[2.8,59],[0,56.2]];pk.add(pl(o,13,m,.5));put(pk,bx(.14,57.6,.05,HOLE),4.8,29.5,13);for(const y of [3.4,45.6])put(pk,bx(9,.9,.1,k.mat('#3b3c3e',{metalness:.5,roughness:.4})),4.8,y,12.99);for(let i=0;i<9;i++)put(pk,bx(.3,3.2,12.2,m),9.65,4+i*6.3,6.2);
  put(pk,rg(2.3,1.7,.3,P.dk('#0c0c0d',0.65)),4.8,51.8,12.95);const led=P.flat(cy(1.65,.5,P.ink('#8fa06a')));put(pk,led,4.8,51.8,12.9);put(F,pk,x0+1.75,12.75,0);part(id,pk,{zoom:6});
  P.lit.push(L=>{pk.visible=L[id]!=null;led.material.color.set(L[id]?'#b6ff14':'#6f7a58').convertSRGBToLinear()});lab(F,n,x0-2.5,66.3,2.5)};
 bay('slot1','1',9.3);bay('slot2','2',28.4);
 // keys under the screen
 const key=(id,x,o)=>bp(id,P.key(11.2,6.9,{d:3.3,...o}),x,11.1,{press:1,zoom:4.4});
 key('slot',66.5,{t:'SLOT',h:1.9});key('rev',87,{sym:'rev',lit:wh('rev')});key('play',103.5,{sym:'play',lit:wh('play')});key('ffwd',120,{sym:'ffwd',lit:wh('ffwd')});key('stop',136.4,{sym:'stop',lit:wh('stop')});key('rec',153,{sym:'rec',off:'#a80d14',lit:L=>L.rec?['#ff1522','#ffffff']:null});
 const S0=new (o.sim||KiSim);const lcd=k.screen(u(103.4),u(58.2),1280,(c,w,h,st)=>{Object.assign(S0,st);S0.draw(c);P.setLights(S0.lights())});lcd.position.z=u(.16);{const g=k.group(B,u(109.75),u(47.2),0);g.add(lcd);part('lcd',g,{zoom:5.6,az:0,el:0})}
 // right-hand side
 lab(F,'Ki Pro',186.2,78.3,3,{w:700});put(F,bx(.25,5,.05,P.ink('#ffffff')),193,78.3,.05);lab(F,big,o.nx||204.4,78.3,3,{w:400});if(o.logo)o.logo(X);
 const Z=17.9;con('ref',P.bnc(Z),17,68.1);con('ref',P.bnc(Z),33,68.1);tag('REF LOOP',25.2,76.7);con('ltcin',P.bnc(Z),17,50.2);con('ltcout',P.bnc(Z),33,50.2);tag('LTC IN',17,58.9);tag('LTC OUT',33,58.9);
 for(const [id,x,y] of [['fibin',49.9,66.6],['fibin',69.2,66.6],['fibout',49.9,48.7],['fibout',69.2,48.7]])con(id,P.sfp(),x,y);tag('2-1',48.9,73.9);tag('SDI FIBER IN',59.6,73.9);tag('4-3',69.6,73.9);tag('1-2 SDI FIBER OUT 3-4',59.6,56);
 [86,102,118,134].forEach((x,i)=>{con(i?'sdiin':'sdi1in',P.bnc(Z),x,68);con(i?'sdiout':'sdi1out',P.bnc(Z),x,50.2);tag((i?'':G)+`SDI ${i+1} IN`,x-(i||!G?0:.8),76.8);tag((i?'':G)+`SDI ${i+1} OUT`,x-(i||!G?0:.8),58.9)});
 con('rca',P.rca('#d2d2cc'),152,69.9);con('rca',P.rca('#8e0a10'),167,69.9);tag('CH 1 / L',152,76.8);tag('CH 2 / R',167,76.8);con('mon',P.bnc(Z),159.5,50.2);tag('SDI MON',159.5,58.9);
 if(G){lab(R,'Ki Pro',188.2,75.6,1.9,{w:700});put(R,bx(.15,3,.04,P.ink('#ffffff')),192.6,75.6,.1);lab(R,big,199.8,75.6,1.9,{w:400})}
 con('hdmiin',P.hdmi(),19.5,29.4);con('hdmiout',P.hdmi(),44.5,29.4);tag('HDMI IN',19.5,34.8);tag('HDMI OUT',44.6,34.8);
 con('anain',P.dsub(25,39.4,23.5),94.7,32.1);con('anaout',P.dsub(25,39.4,23.6),150.8,32.1);con('aes',P.dsub(25,39.4,23.6),150.8,14.6);con('rs422',P.dsub(9,18.6,12.5),94.9,14.6);tag('ANALOG CH 1-8 IN',94.7,38.2);tag('ANALOG CH 1-8 OUT',150.8,38.2);tag('AES / EBU CH 1-8 IN / CH 1-8 OUT',150.8,20.5);tag('RS-422',94.9,20.5);
 con('lan',P.rj45(),62,15.1);tag('LAN',62,23.3);{const g=new T.Group;g.add(rg(2.2,1.5,.5,P.dk('#0c0d0e',0.65)));g.add(P.flat(cy(1.5,.5,P.ink('#1f7a35'))));con('id',g,20,11.3,{zoom:3.6})}tag('ID',20,15.1);
 {const g=new T.Group;g.add(P.holed(P.rr(11.6,3.8,.2),[P.rr(10.2,2.4,.1)],.5,P.dk('#2b2c2e',0.65),.05));g.add(bx(10.4,2.6,.1,HOLE));for(let i=0;i<4;i++)put(g,bx(.9,.8,.3,NI2),-3.8+i*2.54,0,.1);con('blank',g,37.9,9.5,{zoom:3.6})}
}
