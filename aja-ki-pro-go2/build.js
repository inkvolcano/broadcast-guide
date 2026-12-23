// Ki Pro GO2, 3D model. Real size 219.4 x 84.1 x 268.9 mm (width, height, depth over knob and BNCs), plus the side handle and 7.1 mm feet.
// The case is shared with the Ultra 12G (../aja-shared/kipro.js). Positions are read from the dimension drawings in the manual, p. 62 to 64.
// X from the left, Y from the bottom, D = depth behind the side parts of the front.
function build(k){
 const NM=typeof GO_NAME=='undefined'?'GO2':GO_NAME; // the first Ki Pro GO has the same case and panel (its manual, p. 62 to 64)
 const X=KiPro(k,{rear:GO2_REAR,under:[[63.5,73.8],[159.6,73.8],[209,73.8],[16.7,108.4],[36.6,108.4],[42.7,134.3],[9.8,159.3],[19.4,43.6],[60,43.6],[170,43.6],[196.9,43.6]],plate:[71.9,86.3,112.4,123.8],pocket:AJAParts.rr(33.6,64,2.2,21.75,39.65)}),{P,s,u,W,root,at,F,B,R,part,fp,bp,lab,con,tag,wh,skin,skin2}=X,{put,rb,cy,bx,rg,pl,HOLE,NI2}=P,T=k.T;
 // ---- recess with four USB ports, 1.6 mm deep
 at(bx(36.5,67,.4,skin2),21.75,39.65,1.9);
 const U=k.face(root,'left',0,0,u(-1.5)),COL={g:'#38e34a',a:'#ffb01f',0:'#5b564a'},led=(f,id,n,x,y,r=1.75)=>{const g=new T.Group;g.add(rg(r+.05,r-.55,.4,P.dk('#0c0d0e',.65)));const c=P.flat(cy(r-.55,.55,P.ink('#5b564a'),{top:r-.8}));g.add(c);part(id,put(f,g,x,y,0),{zoom:3.6});P.lit.push(L=>c.material.color.set(COL[L.led?.[n]||0]).convertSRGBToLinear())};
 [64.4,47.9,31.45,15].forEach((y,i)=>{const id='usb'+(i+1),p=P.usba(1);part(id,put(U,p,15.9,y,0),{zoom:4});const st=P.stick();part(id,put(U,st,15.9,y,0),{zoom:5});P.lit.push(L=>{st.visible=!!L[id]});put(U,P.text(''+(i+1),{h:2.1}),28.2,y,.1);led(U,'leds',i,31.6,y)});
 // ---- screen block: one glass over the whole width, keys below
 at(pl(P.rr(126.6,81.9,1.6,W/2,42.45),2.7,skin,.6),0,0,-10.2);
 at(pl(P.rr(125.6,67.6,1.7,109.7,48.7),.5,HOLE,.1),0,0,-12.75);
 at(pl(P.rr(125.2,67.2,1.6,109.7,48.7),.45,k.mat('#040506',{roughness:.28,metalness:0,envMapIntensity:.4}),.12),0,0,-12.9);
 const key=(id,x,o)=>bp(id,P.key(11.2,6.9,{d:2.2,...o}),x,9.3,{press:1,zoom:4.4});
 B.position.z+=u(2.2);
 key('func',62.9,{t:'FUNC',h:1.9,lit:wh('func')});key('rev',81.5,{sym:'rev',lit:wh('rev')});key('play',100.2,{sym:'play',lit:wh('play')});key('ffwd',118.7,{sym:'ffwd',lit:wh('ffwd')});key('stop',137.4,{sym:'stop',lit:wh('stop')});key('rec',156.1,{sym:'rec',off:'#a80d14',lit:L=>L.rec?['#ff1522','#ffffff']:null});
 const S0=new GoSim,lcd=k.screen(u(103.9),u(58.4),1280,(c,w,h,st)=>{Object.assign(S0,st);S0.draw(c);P.setLights(S0.lights())});lcd.position.z=u(.12);{const g=k.group(B,u(109.4),u(49),u(.42));g.add(lcd);part('lcd',g,{zoom:5.6,az:0,el:0})}
 // ---- right-hand side: the name
 lab(F,'Ki Pro',192.7,77.7,3.1,{w:700});put(F,bx(.25,5.3,.05,P.ink('#ffffff')),200,77.7,.05);lab(F,NM,NM=='GO'?204.5:205.9,77.7,3.1,{w:400});
 // ---- back. X runs left to right as you look at the back
 const Z=17.9,box=(x0,x1,y0,y1)=>put(R,P.outline(x1-x0,y1-y0,3,(x0+x1)/2,(y0+y1)/2),0,0,.1);
 box(15.5,46.4,6.4,39.4);box(51.2,95.7,6.4,34.1);box(100.5,131.4,6.4,39.4);box(136.2,155.7,6.3,39.1);
 for(const x of [22.9,38.9]){con('ref',P.bnc(Z),x,49.4);for(const y of [31.9,14.1])con('sdiin',P.bnc(Z),x,y)}
 for(const x of [108,123.9])for(const y of [31.9,14.1])con('sdiout',P.bnc(Z),x,y);
 for(const x of [61.1,86])for(const y of [29.3,11.4])con('hdmiin',P.hdmi(),x,y);
 tag('REF LOOP',31.7,58.6);for(const [t,x,y] of [['1',17.5,40.8],['SDI IN',30.8,40.8],['2',44.2,40.8],['3',17.6,23.2],['4',44.2,23.2],['1',53.3,37.5],['HDMI IN',73.3,37.5],['2',93.5,37.5],['3',53.4,19.7],['4',93.5,19.7],['1',102.5,40.8],['SDI OUT',115.8,40.8],['2',129.1,40.8],['3',102.5,23.2],['4',129,23.2],['MONITOR OUT',145.9,40.8],['HDMI Monitor',145.8,37.3],['SDI Monitor',145.8,23.1],['ANALOG AUDIO IN',87.6,70.8],['MONITOR OUT',136.6,63.4],['CH 1 / L',129.2,59.5],['CH 2 / R',144,59.5],['USB 5',172.3,56.3],['10/100/1000 LAN',167.9,39.5],['ID',175.4,15.3]])tag(t,x,y);
 con('hdmimon',P.hdmi(),145.9,29.3);con('sdimon',P.bnc(Z),145.9,14.1);
 [[54.5,70.6],[88.5,104.6]].forEach(([a,x],i)=>{con('xlr',P.xlrf([[-9.8,9.9],[9.95,-9.7]]),x,55.6);con('miksw',P.slide(),a,49.8,{zoom:3.6});for(const y of [52.2,49.7,47.3])put(R,bx(.7,.3,.04,P.ink('#f2f2ee')),a-3.7,y,.1);tag('+48V',a,61.2);tag('MIC',a,58.7);tag('LINE',a,56.1)});
 con('rca',P.rca('#d2d2cc'),129.1,51.2);con('rca',P.rca('#8e0a10'),144,51.2);
 lab(R,'Ki Pro',151.1,71.4,4.1,{w:700});put(R,bx(.3,7.1,.04,P.ink('#ffffff')),160.9,71.3,.1);lab(R,NM,NM=='GO'?167.4:168.7,71.4,4.1,{w:400});
 {const p=P.usba(1);p.rotation.z=-Math.PI/2;con('usb5',p,161.3,50.5);const st=P.stick();st.rotation.z=-Math.PI/2;con('usb5',st,161.3,50.5);P.lit.push(L=>{st.visible=!!L.usb5});led(R,'leds',4,174.4,47,2.1)}
 {const j=P.rj45(18.3,12,'#74788c','#74788c');j.rotation.z=Math.PI;con('lan',j,167.5,31.7)}
 {const g=new T.Group;g.add(rg(2.2,1.5,.5,P.dk('#0c0d0e',.65)));g.add(P.flat(cy(1.5,.5,P.ink('#1f7a35'))));con('id',g,175.4,11.2,{zoom:3.6})}
 {const g=new T.Group;g.add(P.holed(P.rr(11.6,3.8,.2),[P.rr(10.2,2.4,.1)],.5,P.dk('#2b2c2e',.65),.05));g.add(bx(10.4,2.6,.1,HOLE));for(let i=0;i<4;i++)put(g,bx(.9,.8,.3,NI2),-3.8+i*2.54,0,.1);con('blank',g,163.7,9.5,{zoom:3.6})}
}
