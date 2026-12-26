/* GoPro Wi-Fi Remote (2012) */
{const C=['Clean the screen with a soft, slightly damp, lint-free cloth.'];
Guide({title:'GoPro Wi-Fi Remote',maker:'GoPro',example:'connect my camera',
intro:'A small remote for GoPro cameras with Wi-Fi. Turn the model and tap any part to read what it does. This is the first remote, before the Smart Remote.',
manual:{url:MAN,name:'Wi-Fi Remote User Manual',date:'130-00430-000 REVA',page:p=>MAN+'#page='+p,note:'GoPro\'s own PDF.'},
sources:[{n:'Kamerastore: photo of the ARMTE-001',url:'https://kamerastore.com/en-us/products/gopro-remote-control-armte-001'},{n:'EasyManua.ls: product photo from the key side',url:'https://www.easymanua.ls/gopro/wi-fi-remote/manual'}],
modelNote:'I found no size for this remote. The model has the proportions of the straight drawing of the back in the manual. The front follows two photos, and the thickness is read from those photos.',
dist:23,center:[0,0,0],floor:-6.4,
views:{corner:{n:'Overview',az:30,el:22,d:23},front:{n:'Front',az:0,el:0,d:21},back:{n:'Back',az:180,el:0,d:21},key:{n:'Slot side',az:24,el:-42,d:21},side:{n:'Side',az:90,el:0,d:19}},
extras:[{id:'key',n:'Key and ring',on:true}],
groups:[{id:'front',n:'Front',zoom:14},{id:'slot',n:'Key and charging',zoom:12},{id:'back',n:'Back',zoom:14}],
controls:[
{id:'lcd',n:'LCD screen',g:'front',what:'Shows what the screen of your camera shows. With several cameras it shows how many are connected, the mode and the battery.',use:'While the remote turns on or charges, it shows its own battery level.',warn:C[0]+' No window cleaner, sprays or alcohol.',p:[2,3,4,13],k:'display status battery',go:'one'},
{id:'led',n:'Status light',g:'front',what:'A small light next to the screen.',p:[2],k:'led tally'},
{id:'shutter',n:'Shutter/Select button',label:'red circle',g:'front',what:'Starts and stops recording, and selects items in a menu.',pos:[['Hold it and press Power/Mode, remote off','Puts the remote in connection mode'],['Press at the question CONNECT ANOTHER?','Chooses YES']],try:[['Press','shutter'],['Connect a camera','pair']],p:[2,4,8,10],k:'record rec select start stop'},
{id:'power',n:'Power/Mode button',label:'mode',g:'front',what:'Turns the remote on and goes through the modes of the camera.',pos:[['Press, remote off','Turns the remote on'],['Press, several cameras connected','Goes to the next mode, for all cameras at once']],try:[['Press','power']],p:[2,4,8],k:'on off mode video photo burst'},
{id:'port',n:'Slot for charging and key',g:'slot',what:'The charging cable goes in here, or the key with the ring.',use:'Push the cable in until it clicks. Charge the remote for one hour before the first use.',warn:'Do not use this slot with a USB cable for updates. Never force a connector.',p:[2,3,14],k:'charge usb power cable'},
{id:'key',n:'Key and ring',x:'key',g:'slot',what:'A metal key with a ring, to hang the remote on your keys, a lanyard, a strap or a zipper.',use:'Push the key into the slot until it clicks. To take it out, slide and hold the latch on the back and pull.',p:[2,5],k:'attachment key ring lanyard'},
{id:'latch',n:'Latch',g:'back',what:'Holds the key or the charging cable in the slot.',use:'Slide it in the direction of the arrow and hold it there. Then pull out the key or the cable.',p:[3,5],k:'release lock unlock'},
{id:'strap',n:'Slots for the strap',g:'back',what:'The optional strap goes through these slots. With it you wear the remote on your wrist, a backpack strap, a pole or a bike frame.',p:[6],k:'wrist strap velcro'},
{id:'marks',n:'Reminder for connecting',g:'back',what:'A row of symbols: red circle, plus, power, and two arrows. It is a reminder that you hold Shutter/Select and turn the remote on to connect.',p:[3,8,10],k:'pair symbols',go:'conn'}],
menus:{title:'Screen of the remote',frame:'menu.html',intro:'A working copy of the screens that the manual shows.',tabs:[
{n:'Remote screens',p:4,items:[
{n:'One camera',what:'The remote shows the same as the camera.',p:4,go:'one'},{n:'Several cameras',what:'Number of cameras, mode and battery. You can control up to 50 cameras at a time.',p:4,go:'five'},{n:'Default modes',what:'Sets every camera to the mode it starts in.',p:4,go:'mdef'},{n:'Video, Photo, Burst, Time Lapse',what:'Sets all cameras to that mode. This is the list of the HERO3 Silver. Other cameras have another list.',p:4,go:'mvideo'},{n:'Remote battery',what:'Shows while the remote turns on or charges.',p:3,go:'batt'}]},
{n:'Connecting',p:[8,9,10],items:[{n:'Connecting',what:'The remote looks for a camera.',p:10,go:'conn'},{n:'Connected',what:'Shows on the camera and on the remote.',p:10,go:'ok'},{n:'Connect another?',what:'Asks if you want to add one more camera.',opts:'YES, NO',p:10,go:'more'},{n:'Failed',what:'The connection did not work. Repeat the steps.',p:10,go:'fail'}]}]},
tasks:[
{n:'Connect a HERO3',say:'pair, link, koppelen, verbinden, hero3',steps:['Camera: go to Settings with Power/Mode and press Shutter/Select. Open Wireless Controls and choose Wi-Fi RC.','Choose Current or New and confirm with Shutter/Select.','Remote: while it is off, hold Shutter/Select and press Power/Mode.'],c:['shutter','power'],go:'conn',p:[8]},
{n:'Connect an HD HERO2',say:'pair, wifi bacpac, koppelen, verbinden, hero2',steps:['Attach the Wi-Fi BacPac to the camera and turn both on.','Press the Power/Mode button on the Wi-Fi BacPac. Press Shutter/Select to open the Wi-Fi menu.','Choose NEW WIFI RC with Power/Mode and press Shutter/Select.','Remote: while it is off, hold Shutter/Select and turn it on. Let go when you see the connecting screen.'],c:['shutter','power'],go:'conn',p:[9,10]},
{n:'Connect a first HD HERO',say:'pair, original hd hero, koppelen, verbinden',steps:['Attach the Wi-Fi BacPac to the camera and turn both on.','Camera: go to SEt with Power/Mode and press Shutter/Select. Go to the Wi-Fi menu and press Shutter/Select. Press it again to choose the remote.','Remote: while it is off, hold Shutter/Select and turn it on. Let go when you see the connecting screen.'],c:['shutter','power'],go:'conn',p:[11,12]},
{n:'Control several cameras at once',say:'multiple, multicam, meerdere camera\'s',steps:['Connect the first camera.','Press Shutter/Select for YES at the question CONNECT ANOTHER?','Put the next camera in connection mode. Up to 50 cameras work together.'],c:['shutter'],go:'more',p:[4,10]},
{n:'Charge the remote',say:'battery, usb, opladen, accu',steps:['Slide and hold the latch and take out the key.','Push the charging cable into the slot until it clicks.','Connect the other end to a computer or a USB power supply. The screen shows the battery level.'],c:['port','latch','lcd'],go:'batt',p:[3,5]},
{n:'Take out the key or the cable',say:'remove, release, losmaken, sleutelhanger',steps:['Slide the latch on the back in the direction of the arrow and hold it.','Pull out the key or the cable.'],c:['latch'],p:[3,5]},
{n:'Wear the remote on a strap',say:'wrist, polsband, band, riem',steps:['Thread the optional strap through the slots on the back.','Move the remote along the strap to where you want it.'],c:['strap'],p:[6]}],
gaps:['The remote reaches cameras up to 180 m (600 ft) away in the best conditions (page 4). It is waterproof to 3 m (10 ft) (page 2).',
'The manual gives no size, weight or battery life, and does not say what the status light shows.',
'The manual does not say how you turn the remote off, or which button goes to NO at the question CONNECT ANOTHER?',
'The strap and the charging cable are not on the model.',
'Use the remote between 0 and 40 °C and store it between 0 and 70 °C (page 15).'],
/* outline 42 x 69.5 (ratio of the drawing on page 3), S = 1/7 */
build(k){const S=1/7,g=GP(k,S),{put,rb,grp}=g,T=k.T,M=k.mat('#1c1c1d',{roughness:.8,envMapIntensity:.6}),B=grp(null),LN='#0a0a0b',WH=k.mat('#e8eaeb',{roughness:.9}),
 circ=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
 const rg=[[-7.7,34.9,62.6,10.5],[-7.4,35.9,63.6,11],...circ(6,t=>{const a=t*Math.PI/2;return [-7.2+2.6*(1-Math.cos(a)),36+6*Math.sin(a),63.5+6*Math.sin(a),11+2.6*Math.sin(a)]}),[3.6,42,69.5,13.6],...circ(8,t=>{const a=t*Math.PI/2;return [3.6+3.6*Math.sin(a),42-3.4*(1-Math.cos(a))*1.5,69.5-3.4*(1-Math.cos(a))*1.5,13.6-2.6*(1-Math.cos(a))]})];
 B.add(g.shell(rg,M,{back:1,front:1}));
 const Y=u=>34.75-69.5*u,pl=(w,y1,y0,rt,rb_,z,d,m)=>{const o=k.ext(k.shape(g.ringPts(w,y1-y0,[rt,rb_],0,(y1+y0)/2).map(p=>[p[0]*S,p[1]*S])),d*S,m,.12*S);put(B,o,0,0,z);return o};
 pl(36.4,Y(.055),Y(.94),10.6,10.6,6.75,.55,k.mat(LN,{roughness:.8}));
 const gls=pl(35.6,Y(.062),Y(.402),10.2,.6,7,.6,k.mat('#17191c',{roughness:.6}));
 const sc=new T.Group;sc.add(k.rbox(16.6*S,20*S,.12*S,.8*S,'#0c0d0e',.01));put(sc,k.screen(15.6*S,19*S,384,RLCD),0,0,.16);put(B,sc,.2,Y(.235),7.55);k.part('lcd',sc,{});
 const ld=k.cyl(.75*S,.08*S,k.mat('#c9ccce',{roughness:.3}),{seg:20});put(B,ld,-13,Y(.19),7.58);k.part('led',ld,{});
 {const t=k.text('GoPro',{h:2.5*S,color:'#eef0f1'});t.rotation.z=-Math.PI/2;put(B,t,15.2,Y(.235),7.66)}
 const b1=new T.Group;b1.add(pl(35.4,Y(.413),Y(.648),2.6,2.6,0,.9,M));b1.children[0].position.z=0;put(b1,k.ring(3*S,2.35*S,.06*S,'#d8322c'),0,Y(.53),.88);put(B,b1,0,0,7);k.part('shutter',b1,{press:.05});
 const b2=new T.Group;b2.add(pl(35.4,Y(.66),Y(.932),2.6,10,0,.9,M));b2.children[0].position.z=0;{const p=new T.Group;g.power(p,0,0,0,1.5);p.traverse(m=>{if(m.isMesh)m.material=WH});put(b2,p,0,Y(.765),.9)}put(b2,k.text('mode',{h:1.9*S,color:'#e8eaeb',w:500}),0,Y(.855),.94);put(B,b2,0,0,7);k.part('power',b2,{press:.05});
 /* back: local x is mirrored */
 const Q=k.face(B,'right',0,0,-7.7*S);
 for(const x of [-15.9,15.9])for(const y of [-27.8,27.2]){put(Q,k.ring(1.75*S,1.1*S,.1*S,'#2c2d2f'),x,y,0);put(Q,k.cyl(1.1*S,.06*S,'#050505'),x,y,0)}
 const st=new T.Group;for(const s of [-1,1]){const q=new T.Group;q.add(k.rbox(5.6*S,30*S,.06*S,1.6*S,'#020202',.002));put(q,k.box(5.6*S,.35*S,.1*S,'#1c1c1d'),0,0,0);put(q,k.frame(6*S,30.4*S,.14*S,.3*S,1.8*S,'#2a2b2d'),0,0,0);put(st,q,s*12.2,0,0)}put(Q,st,0,-.4,0);k.part('strap',st,{at:[12.2*S,0,0]});
 const lt=new T.Group;lt.add(k.rbox(14.4*S,6.4*S,.06*S,1.2*S,'#050505',.002));put(lt,k.frame(14.8*S,6.8*S,.14*S,.25*S,1.4*S,'#2f3032'),0,0,0);put(lt,rb(5,5.4,.8,.6,k.mat('#2b2c2e'),.15),0,0,0);for(const x of [-.9,.0,.9])put(lt,k.box(.25*S,4.4*S,.12*S,'#111'),x,0,.8);
 put(lt,k.mesh(new T.ExtrudeGeometry(k.shape([[-6.1,0],[-3.9,1.5],[-3.9,-1.5]].map(p=>[p[0]*S,p[1]*S])),{depth:.05*S,bevelEnabled:false}),WH),0,0,.08);{const w=new T.Group;put(w,k.box(3*S,.8*S,.05*S,WH),0,.9,0);put(w,k.box(1.4*S,2.2*S,.05*S,WH),-.8,-.1,0);put(lt,w,5,-.2,.08)}put(Q,lt,0,-20.9,0);k.part('latch',lt,{});
 const mk=new T.Group;put(mk,k.ring(1.45*S,1.15*S,.04*S,'#d8d9da'),-7.6,0,0);put(mk,k.text('+',{h:2*S}),-4.4,0,.05);{const p=new T.Group;g.power(p,0,0,0,.72);p.traverse(m=>{if(m.isMesh)m.material=WH});put(mk,p,-1,-.1,0)}put(mk,k.text('=',{h:2*S}),2.6,0,.05);for(const s of [1,-1]){const a=k.mesh(new T.ExtrudeGeometry(k.shape([[-1.6,.35],[.2,.35],[.2,1],[1.5,0],[.2,-1],[.2,-.35],[-1.6,-.35]].map(p=>[p[0]*S,p[1]*S])),{depth:.04*S,bevelEnabled:false}),WH);if(s<0)a.rotation.z=Math.PI;put(mk,a,6.4+s*-.5,s*.75,0)}put(Q,mk,0,21.7,0);k.part('marks',mk,{});
 /* side slits of the strap slots */
 for(const s of ['rear','front']){const f=k.face(B,s,(s=='rear'?1:-1)*21*S,0,0);put(f,k.box(.7*S,30*S,.04*S,'#040404'),s=='rear'?4.9:-4.9,-.4,0)}
 /* slot at the mode end, with two contacts */
 const E=k.face(B,'bottom',0,-34.75*S,0),pt=new T.Group;pt.add(k.rbox(27*S,3.4*S,.06*S,.7*S,'#030303',.002));for(const x of [-7,0,7])put(pt,rb(4.6,5.6,.05,.6,'#030303',.002),x,1.2,0);for(const x of [-5.6,5.6])put(pt,k.box(1.6*S,1.2*S,.12*S,k.mat('#c79a55',{metalness:.7,roughness:.35})),x,2.2,.03);put(E,pt,0,-2.6,0);k.part('port',pt,{});
 /* key: flat hook in the slot; the wide part and the ring stay outside */
 const ST=k.mat('#b9bcbe',{metalness:.8,roughness:.32}),ky=new T.Group,sh=k.shape([[-11.9,0],[-11.9,-10.6],[-9.6,-12.4],[9.6,-12.4],[11.9,-10.6],[11.9,0]].map(p=>[p[0]*S,p[1]*S])),ho=new T.Path;ho.moveTo(-8.4*S,-8.2*S);ho.absarc(-8.4*S,-6*S,2.4*S,-Math.PI/2,Math.PI/2,true);ho.absarc(8.4*S,-6*S,2.4*S,Math.PI/2,-Math.PI/2,true);ho.closePath();sh.holes.push(ho);const km=k.ext(sh,1.5*S,ST,.12*S);put(ky,km,0,0,-.75);
 const ri=k.mesh(new T.TorusGeometry(9.2*S,.85*S,12,60),ST);ri.rotation.y=.5;put(ky,ri,0,-19.2,0);put(B,ky,0,-34.4,-2.6);k.part('key',ky,{});k.extra('key',ky)}})}
