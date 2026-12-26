/* GoPro LCD Touch BacPac, third generation, for HERO4, HERO3+ and HERO3. Facts: GoPro's user guide 130-07348-000 REVB, 23 pages. */
{const MAN='https://docs.rs-online.com/f4ce/0900766b813a365a.pdf';
Guide({title:'GoPro LCD Touch BacPac',maker:'GoPro',example:'change the camera mode',
intro:'A touch screen that clips onto the back of a HERO3, HERO3+ or HERO4 camera. Turn the model and tap any part to read what it does.',
manual:{url:MAN,name:'LCD Touch BacPac User Guide',date:'130-07348-000 REVB',page:p=>MAN+'#page='+p,note:'GoPro\'s own user guide, in the copy that RS Components keeps.'},
sources:[{n:'EasyManua.ls: product photos of the button side and the arrow side',url:'https://www.easymanua.ls/gopro/lcd-touch-bacpac/manual'},{n:'Long & McQuade: photos of the front and the side, of the earlier version',url:'https://www.long-mcquade.com/43427/Pro-Audio-Recording/Video-Recorders/GoPro/LCD-Touch-BacPac.htm'}],
modelNote:'GoPro gives no size. The model is 59 x 41 mm, the size of the HERO4 whose back it covers. The depth of 10 mm and the places on the button side are measured in a straight product photo. The other sides follow the drawings in the manual.',
dist:21,center:[0,0,0],floor:-4.2,
views:{corner:{n:'Overview',az:32,el:16,d:20},front:{n:'Screen side',az:0,el:0,d:18},right:{n:'Button side',az:90,el:0,d:14},back:{n:'Camera side',az:180,el:0,d:18},rear:{n:'Camera side, at an angle',az:214,el:14,d:20},left:{n:'Arrow side',az:-90,el:0,d:14}},
groups:[{id:'screen',n:'Screen side',zoom:15},{id:'side',n:'Button side',zoom:9},{id:'attach',n:'Attaching to the camera',zoom:12}],
controls:[
{id:'lcd',n:'Touch screen',g:'screen',what:'Shows the picture of the camera. Tap and swipe to change modes and settings and to play your files.',use:'The screen turns on and off together with the camera. When touch does not work, use the buttons on the camera.',warn:'The screen is glass. Clean it with a soft, slightly damp, lint-free cloth, without window cleaner, sprays or alcohol.',p:[4,7,8,9,10,19,20],k:'display monitor touch lcd viewfinder',go:'g4'},
{id:'btn',n:'On/Off button',g:'side',what:'Turns the BacPac on and off by hand. The camera stays as it is.',pos:[['Press','Turns the BacPac on'],['Hold 2 seconds','Turns the BacPac off']],use:'Turn the BacPac off when you do not need it, to save the battery.',p:[3,7],k:'power battery save'},
{id:'speaker',n:'Speaker',g:'side',what:'Plays the sound of your videos.',p:[3],k:'sound audio volume'},
{id:'jack',n:'Headphone jack',g:'side',what:'Connection for headphones.',spec:[['Connector','3.5 mm jack']],p:[3],k:'headphones earphones sound monitor'},
{id:'hook',n:'Hooked end',g:'attach',what:'The edge that goes into the groove on the right side of the camera.',use:'Put this edge in first when you attach the BacPac, and take it out last.',p:[5,6],k:'attach mount clip groove'},
{id:'conn',n:'Connector to the camera',g:'attach',what:'Goes into the HERO Port on the back of the camera.',warn:'Never force it. If it does not go in easily, check that nothing is in the port and that the two line up.',p:[5,21],k:'hero port bus plug'},
{id:'arrow',n:'Arrow mark',g:'attach',what:'Shows where to pull when you take the BacPac off the camera.',use:'Pull this side back to free the connector. Then slide the hooked end out of the groove.',p:[6],k:'remove detach pull'}],
menus:{tabs:[
{n:'Touch on a HERO4',p:8,items:[
{n:'Swipe left',what:'Shows the camera modes.',p:8,go:'g4'},{n:'Swipe up from the bottom edge',what:'Opens the settings of the current mode.',p:8},{n:'Swipe up or down',what:'Moves through a list of settings.',p:8},{n:'Tap',what:'Selects an item, or turns a setting on or off.',p:8},{n:'Swipe down from the top edge',what:'Closes the settings.',p:9},{n:'Swipe right',what:'Shows the last video or photo.',p:9},{n:'Swipe left or right in Playback',what:'Goes through the pictures in the gallery.',p:9},{n:'Tap twice',what:'Changes the field of view (FOV) while you see the live picture.',p:9},{n:'Press for 2 seconds',what:'Locks the touch screen.',p:10}]},
{n:'Touch on a HERO3+ or HERO3',p:10,items:[
{n:'Tap',what:'Selects an item, or turns a setting on or off. The manual gives no other gesture for these cameras.',p:10,go:'g3'},{n:'Mode icon, upper left corner',what:'Tap it to see the camera modes, Playback and the settings (the wrench).',p:[11,13,15]},{n:'Arrows',what:'Go to the previous or next option and through each submenu.',p:15}]},
{n:'Icons on the screen',p:18,items:[
{n:'Capture modes',what:'Video, Photo, Multi-Shot or Burst, and Time Lapse each have their own icon.',p:18},{n:'Playback',what:'Playback, Thumbnails and Slideshow. Slow Motion shows only while you play a video on a HERO3+ or HERO3.',p:18},{n:'Status',what:'Wireless, Battery and Volume.',p:18},{n:'Settings',what:'Spot Meter, Protune and Low Light. The manual of your camera explains them.',p:18}]}]},
tasks:[
{n:'Attach the BacPac to the camera',say:'mount, clip on, install, bevestigen, vastmaken, monteren',steps:['Slide the hooked end into the groove on the right side of the camera.','Push the connector into the HERO Port on the back of the camera.'],c:['hook','conn'],p:[5]},
{n:'Take the BacPac off',say:'remove, detach, losmaken, verwijderen',steps:['Pull back the side with the arrow until the connector is free.','Slide the hooked end out of the groove.'],c:['arrow','hook'],p:[6]},
{n:'Turn the screen off to save the battery',say:'screen on, power, scherm uitzetten, aanzetten, batterij sparen',steps:['Hold the On/Off button for 2 seconds.','Press it once to turn the screen on again.'],c:['btn'],p:[7]},
{n:'Change the camera mode',say:'video, photo, burst, time lapse, stand wijzigen, modus',steps:['HERO4: swipe left and tap the mode.','HERO3+ and HERO3: tap the mode icon in the upper left corner and tap the mode.'],c:['lcd'],go:'g4',p:[11]},
{n:'Change the camera settings',say:'menu, setup, resolution, instellingen, resolutie',steps:['HERO4: choose the mode, then swipe up from the bottom of the screen.','Swipe through the list, and tap and swipe to choose an option.','Swipe down from the top, or tap Exit, to close.','HERO3+ and HERO3: tap the mode icon in the upper left corner and choose the wrench. Tap an option to select it.'],c:['lcd'],go:'g4',p:[14,15]},
{n:'Play videos and photos',say:'playback, watch, afspelen, terugkijken, foto\'s bekijken',steps:['HERO4: swipe left and tap Playback. HERO3+ and HERO3: tap the mode icon in the upper left corner and tap Playback.','Tap a small picture to open it.','For a video, tap the play icon.','Tap the cross to stop.'],c:['lcd'],p:[12,13]},
{n:'Lock the touch screen on a HERO4',say:'child lock, vergrendelen, scherm blokkeren',steps:['Press the screen for 2 seconds.'],c:['lcd'],p:[10]},
{n:'Choose a back door for the housing',say:'waterproof, underwater, waterdicht, onderwater, behuizing, achterdeur',steps:['To use the touch screen: the Touch door, waterproof to 3 m (10 ft).','To go deeper: the Standard door, waterproof to 40 m (131 ft).','For better sound in a dry, clean place: the Skeleton door, which is not waterproof.'],p:[16]},
{n:'Swap the back door of the housing',say:'replace door, deur wisselen, behuizing',steps:['Open the back door so that it hangs down.','Pull it down gently until it snaps off the hinge.','Hold the other door against the hinge.','Push it up until it clicks.'],p:[17]}],
gaps:['The manual does not picture a whole screen, only gestures and single icons. So the model has a dark screen and there is no working copy of the menus. For the menus themselves, see the guide of your camera.',
'The back doors of the housing and the straight extension arm that come in the box are not on the model.',
'The manual draws a small mark on the top, near the arrow side, without explaining it. The model shows its place only.',
'There are earlier versions of this BacPac. This manual is for the one that fits HERO4, HERO3+ and HERO3.',
'The manual does not say how many contacts the connector has, and gives no size, weight or screen size.',
'Changes in altitude or temperature can make the Touch door bulge a little when the housing is closed. Leave it open until you need it (page 21).'],
/* 59 x 41 x 10.2 mm, S = 1/6 unit per mm. x right as seen from the screen, z towards you. */
build(k){const S=1/6,g=GP(k,S),{put,rb,grp}=g,T=k.T,M=k.mat('#232427',{roughness:.72,envMapIntensity:.7}),LN='#101113',INK=k.mat('#a9adb0',{roughness:.9}),B=grp(null),Z=5.1;
 const R=.9,rg=[[-Z,58.4,40.4,1.8],[-Z+.3,59,41,2.1]];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2,o=R*(1-Math.cos(a));rg.push([Z-R+Math.sin(a)*R,59-2*o,41-2*o,2.1-o*.4])}
 B.add(g.shell(rg,M,{back:1,front:1,holes:[g.ringPts(56,38,1.3)]}));B.add(g.skin([[Z,56,38,1.3],[Z-.8,56,38,1.3]].map(([z,w,h,r])=>g.ringPts(w,h,r).map(p=>[...p,z])),k.mat(LN)));
 const gl=new T.Group;gl.add(k.rbox(55.5*S,37.5*S,.7*S,1.2*S,k.mat('#17181b',{roughness:.35,envMapIntensity:.8}),.01));put(gl,k.rbox(42*S,32*S,.02*S,.2*S,k.mat('#050609',{roughness:.1}),.001),-1,.1,.7);put(B,gl,0,0,Z-.85);k.part('lcd',gl,{});
 /* button side. local x = 5.1 - depth from the screen face, so 0 is the middle; +x goes to the camera */
 const F=k.face(B,'rear',29.5*S,0,0),X=d=>d-Z,Y=t=>20.5-t;
 g.power(F,X(4.8),Y(3.8),.004,.78);F.children.slice(-2).forEach(o=>o.material=INK);
 put(F,k.cyl(2.5*S,.04*S,'#08090a'),X(4.6),Y(8.8),0);const b=new T.Group;b.add(k.cyl(2.25*S,.35*S,k.mat('#1b1c1f',{roughness:.6}),{top:2.15*S}));put(b,k.mesh(new T.ExtrudeGeometry(k.shape([[-.6,1.05],[.95,0],[-.6,-1.05]].map(p=>[p[0]*S,p[1]*S])),{depth:.03*S,bevelEnabled:false}),INK),0,0,.35);put(F,b,X(4.6),Y(8.8),0);k.part('btn',b,{press:.03});
 const h=new T.Group;for(let i=0;i<8;i++)for(let j=-1;j<2;j++)put(h,k.cyl(.62*S,.04*S,'#000000',{seg:18}),j*1.93,-i*1.97,0);put(F,h,X(4.8),Y(13.5),0);k.part('speaker',h,{});
 const j=new T.Group;j.add(k.ring(2.65*S,1.85*S,.3*S,k.mat('#2e3033',{metalness:.5,roughness:.4})));j.add(k.cyl(1.85*S,.03*S,'#000000'));put(F,j,X(6.1),Y(32.2),0);k.part('jack',j,{});
 const hp=k.mesh(new T.TorusGeometry(1.05*S,.17*S,6,24,Math.PI),INK);hp.scale.z=.2;put(F,hp,X(6.1),Y(37.1),.02);for(const s of [-1,1])put(F,rb(.6,1.1,.03,.2,INK),X(6.1)+s*.95,Y(37.6),0);
 /* arrow side: small recessed plate with a triangle towards the screen */
 const mark=()=>{const q=new T.Group;q.add(k.frame(3*S,4.4*S,.1*S,.22*S,.7*S,LN));q.add(k.rbox(2.6*S,4*S,.04*S,.5*S,'#17181a',.001));const t=k.mesh(new T.ExtrudeGeometry(k.shape([[-.7,1.3],[.75,0],[-.7,-1.3]].map(p=>[p[0]*S,p[1]*S])),{depth:.05*S,bevelEnabled:false}),k.mat('#6d7073'));put(q,t,0,0,.05);return q};
 const L=k.face(B,'front',-29.5*S,0,0),m1=mark();put(L,m1,-1.1,-11.3,0);k.part('arrow',m1,{});const U=k.face(B,'top',0,20.5*S,0),m2=k.rbox(4.6*S,2.6*S,.05*S,.8*S,LN,.002);put(U,m2,-20,1,0);
 /* camera side */
 const Q=k.face(B,'right',0,0,-Z*S);
 const hg=new T.Group,hk=k.rbox(3.2*S,30*S,2.7*S,.4*S,M,.12*S);put(hg,hk,0,0,0);put(Q,hg,-27.9,0,0);k.part('hook',hg,{});
 for(const y of [-1,1])put(Q,k.frame(3.2*S,5*S,.06*S,.15*S,.3*S,LN),-27.6,y*17.7,0);
 const c=new T.Group,DK=k.mat('#121315',{roughness:.6}),SV=k.mat('#a3a6a8',{metalness:.75,roughness:.35});put(c,rb(4.2,20.6,.4,.5,DK,.05),0,0,0);put(c,k.frame(3.2*S,17*S,4.6*S,.5*S,.4*S,SV),0,0,0);put(c,rb(2.2,16,4.3,.3,DK),0,0,0);for(const y of [-1,1]){put(c,rb(2.6,1.7,4.6,.4,DK,.2),0,y*8.9,0);for(const e of [5.6,6.6])put(c,k.box(.06*S,.35*S,1.4*S,LN),1.62,y*e,2.8)}put(Q,c,24,.6,0);k.part('conn',c,{})}})}
