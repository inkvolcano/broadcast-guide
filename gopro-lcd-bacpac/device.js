/* GoPro LCD BacPac, the screen without touch for the HD HERO cameras (2011). All facts: GoPro's manual AM-WOO-LCD-0C, 12 pages. */
{const MAN='https://static-ru.insales.ru/files/1/3741/3477149/original/LCD-BacPac_%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F_ENG.pdf';
const HOLD='Hold the LCD button for 2 seconds to open the LCD menu.';
Guide({title:'GoPro LCD BacPac',maker:'GoPro',example:'play my videos',
intro:'A small screen that clips onto the back of a GoPro HD HERO camera. Turn the model and tap any part to read what it does. This is the first BacPac screen, not the later LCD Touch BacPac.',
manual:{url:MAN,name:'LCD BacPac User Manual',date:'AM-WOO-LCD-0C',page:p=>MAN+'#page='+p,note:'GoPro\'s own manual. The copy I found is on a Russian web shop\'s server. The page numbers are the printed ones.'},
sources:[{n:'The Gadgeteer: review with photos of the screen side, top and button side',url:'https://the-gadgeteer.com/2012/06/11/gopro-lcd-backpac-for-hd-hero-and-hd-hero2-review/'},{n:'webBikeWorld: review with photos of the back, and the size',url:'https://www.webbikeworld.com/r4/gopro-bacpac-review/'},{n:'Total Motorcycle: size of the HD HERO camera',url:'https://www.totalmotorcycle.com/reviews/GoProHDMotorsportsHeroReview7'}],
modelNote:'I found no size from GoPro itself. The model is 60 x 42 x 10 mm: webBikeWorld reports that the BacPac is as wide and high as the camera and adds 10 mm, and the camera is listed as 60 x 42 mm. The places of the parts follow the drawings in the manual and photos in two reviews.',
dist:21,center:[0,0,0],floor:-4.2,
views:{corner:{n:'Overview',az:32,el:16,d:20},front:{n:'Screen side',az:0,el:0,d:18},right:{n:'Button side',az:90,el:0,d:14},back:{n:'Camera side',az:180,el:0,d:18},rear:{n:'Camera side, at an angle',az:214,el:14,d:20},left:{n:'Arrow side',az:-90,el:0,d:14},top:{n:'Top',az:0,el:84,d:17}},
groups:[{id:'screen',n:'Screen side',zoom:15},{id:'side',n:'Button side',zoom:9},{id:'attach',n:'Attaching to the camera',zoom:12}],
controls:[
{id:'lcd',n:'LCD screen',g:'screen',what:'Shows the live picture, the settings of the camera, and your photos and videos.',use:'You work it with the LCD button on the side and with the two buttons on the camera. It is not a touch screen.',pos:[['Camera on','The screen stays on, unless you choose LCF in the camera\'s settings'],['Short press on the LCD button','Turns only the screen on or off']],warn:'The screen is glass and can break if you drop it without the housing. Clean it with a soft, slightly damp, lint-free cloth. No window cleaner, alcohol or sprays.',p:[3,6,9],k:'display monitor preview viewfinder live view',go:'set'},
{id:'btn',n:'LCD button',g:'side',what:'Turns the screen on and off, opens the LCD menu and sets the speaker volume.',pos:[['Short press, live picture','Turns the screen on or off. The camera stays on'],['Hold 2 seconds','Opens the LCD menu'],['Short press while a video plays','Changes the speaker volume. Press again for the next step'],['Hold 2 seconds during playback','Goes back to the normal camera mode']],p:[3,6,7,8],k:'power volume play menu',go:'menu'},
{id:'speaker',n:'Speaker',g:'side',what:'Plays the sound of your videos.',use:'Press the LCD button shortly while a video plays to change the volume.',p:[3,8],k:'sound audio volume louder'},
{id:'hook',n:'Hooked end',g:'attach',what:'The edge that goes into the groove on the right side of the camera. The manual calls it A.',use:'Put this edge in first when you attach the BacPac, and take it out last.',p:[4],k:'attach mount clip groove'},
{id:'conn',n:'Connector to the camera',g:'attach',what:'Goes into the HERO Bus port on the back of the camera. The manual calls it C.',use:'Push it in after the hooked end is in the groove.',warn:'Never force it. If it does not go in easily, check that nothing is in the port and that the two line up.',p:[4,10],k:'hero bus port plug'},
{id:'arrow',n:'Arrow mark',g:'attach',what:'Shows where to pull when you take the BacPac off the camera.',use:'Pull this side back to free the connector. Then slide the hooked end out of the groove.',p:[4],k:'remove detach pull'}],
menus:{tabs:[
{n:'LCD menu',p:7,items:[
{n:'VIDEO',at:'first item',what:HOLD+' VIDEO is already selected. The Shutter button on the camera starts the first video.',opts:'Hold Power/Mode: fast forward. Hold Shutter: rewind. Let go: normal speed',p:8,go:'menu'},
{n:'PHOTO',at:'second item',what:'Press the Power/Mode button on the camera once to get here. The Shutter button shows the first photo.',opts:'Power/Mode: next photo, hold to go fast. Shutter: previous photo, hold to go back fast',p:7,go:'photo'},
{n:'BRIGHTNESS',at:'third item',what:'Press the Power/Mode button on the camera twice to get here. Each press of the Shutter button changes the brightness of the screen.',p:7,go:'bright'}]},
{n:'Camera settings for the screen',p:6,items:[
{n:'LCO',what:'LCD on. The screen stays on as long as the camera is on, until you press the LCD button. This is the setting from the start.',p:6,go:'set'},
{n:'LCF',what:'LCD off. The screen turns itself off 60 seconds after the last press on a camera button. The camera stays on and a recording goes on. A short press on any button turns the screen on again.',p:6}]}]},
tasks:[
{n:'Attach the LCD BacPac to the camera',say:'mount, clip on, install, bevestigen, vastmaken, monteren',steps:['Slide the hooked end into the groove on the right side of the camera.','Push the connector into the HERO Bus port on the back of the camera.'],c:['hook','conn'],p:[4]},
{n:'Take the LCD BacPac off',say:'remove, detach, losmaken, verwijderen',steps:['Pull back the side with the arrow until the connector is free.','Slide the hooked end out of the groove.'],c:['arrow','hook'],p:[4]},
{n:'Turn the screen off to save power',say:'screen on, battery, scherm uitzetten, scherm aanzetten, batterij sparen',steps:['Press the LCD button shortly while you see the live picture.','Press it again to turn the screen on.','To let the screen turn off by itself after 60 seconds, choose LCF in the settings of the camera.'],c:['btn'],go:'set',p:[6]},
{n:'Play a video',say:'playback, watch, afspelen, terugkijken, film bekijken',steps:[HOLD,'VIDEO is already selected. Press the Shutter button on the camera. The first video starts.','Hold the Power/Mode button to go fast forward, or the Shutter button to rewind.','Hold the LCD button for 2 seconds to stop.'],c:['btn','lcd'],go:'menu',p:[8]},
{n:'Look at your photos',say:'view pictures, foto\'s bekijken, afspelen',steps:[HOLD,'Press the Power/Mode button on the camera once to select PHOTO.','Press the Shutter button to see the first photo.','Press Power/Mode for the next photo and Shutter for the previous one.','Hold the LCD button for 2 seconds to stop.'],c:['btn','lcd'],go:'photo',p:[7,8]},
{n:'Make the screen brighter or darker',say:'brightness, dim, helderheid, scherm te donker, lichter',steps:[HOLD,'Press the Power/Mode button on the camera twice to select BRIGHTNESS.','Press the Shutter button until the brightness is right.'],c:['btn','lcd'],go:'bright',p:[7]},
{n:'Change the speaker volume',say:'louder, softer, sound, harder, zachter, geluid',steps:['Play a video.','Press the LCD button shortly, again and again, until the volume is right.'],c:['btn','speaker'],p:[8]},
{n:'Fix a screen that stays dark',say:'does not turn on, black screen, firmware, update, zwart scherm, doet het niet',steps:['Charge the camera fully, attach the BacPac and turn the camera on.','If the screen stays off, the camera needs newer firmware. The manual sends you to gopro.com/firmware.'],c:['lcd'],p:[2]},
{n:'Fit the camera with BacPac in the housing',say:'back door, waterproof, behuizing, waterdicht, achterdeur',steps:['Open the back door of the housing so that it hangs down.','Pull the door down until it snaps off the hinge.','Hold one of the deeper doors that came with the BacPac against the hinge.','Push it up until it clicks. The waterproof doors keep water out. The skeleton doors do not, but give better sound and cooling.'],p:[5]}],
gaps:['The manual does not show any picture on the screen, so the model has a dark screen and there is no working copy of the menu. The menu is listed in words.',
'The three menu items come from the manual. The menu in the photos of one review has more: volume, auto power off and exit. The manual does not describe those.',
'The box has four deeper back doors for the housing: a waterproof and an open one for the standard housing, and the same two for the wrist housing. They are not on the model, because the manual only shows a small sketch of them.',
'Two dark rectangles on the camera side are on the model as the drawing and a photo show them. The manual does not say what they are for.',
'The exact shape of the hook and the number of contacts in the connector are not documented. The model shows their place and length only.',
'The manual gives no size, weight or screen size. The underside is not shown anywhere I looked, so it is plain on the model.',
'Use the BacPac between 0 and 40 °C and store it between 0 and 50 °C (page 10). It is not waterproof without the housing.'],
/* 60 x 42 x 10 mm, S = 1/6 unit per mm. x right as seen from the screen, z towards you. */
build(k){const S=1/6,g=GP(k,S),{put,rb,grp}=g,T=k.T,M=k.mat('#84816f',{metalness:.4,roughness:.45}),MK=k.mat('#66645a',{metalness:.4,roughness:.5}),LN='#6f6d64',INK=k.mat('#1d1d1b',{roughness:1,envMapIntensity:0}),B=grp(null);
 const cx=-4.9,cy=.3,hole=g.ringPts(45.4,35.4,2.4,cx,cy),R=1.7,rg=[[-5,59.4,41.4,1.9],[-4.7,60,42,2.2]];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2,o=R*(1-Math.cos(a));rg.push([5-R+Math.sin(a)*R,60-2*o,42-2*o,2.4-o*.5])}
 B.add(g.shell(rg,M,{back:1,front:1,holes:[hole]}));
 /* sloping edge round the glass */
 B.add(g.skin([[5,45.4,35.4,2.4],[4.6,44.6,34.6,2.1],[4.15,41,31,.7]].map(([z,w,h,r])=>g.ringPts(w,h,r,cx,cy).map(p=>[...p,z])),M));
 const gl=k.rbox(41*S,31*S,.6*S,.7*S,k.mat('#08090c',{roughness:.12,metalness:.2}),.01);put(B,gl,cx,cy,3.6);k.part('lcd',gl,{});
 /* button side */
 const F=k.face(B,'rear',30*S,0,0);put(F,k.frame(8.2*S,39.4*S,.05*S,.16*S,1*S,LN),.8,0,0);
 const b=new T.Group;b.add(k.cyl(3*S,.4*S,M,{top:2.9*S}));const tr=k.mesh(new T.ExtrudeGeometry(k.shape([[-1,1.35],[1.35,0],[-1,-1.35]].map(p=>[p[0]*S,p[1]*S])),{depth:.03*S,bevelEnabled:false}),INK);put(b,tr,0,0,.4);put(F,k.cyl(3.2*S,.04*S,'#3a3a36'),.2,11.8,0);put(F,k.ring(3.65*S,3.2*S,.2*S,M),.2,11.8,0);put(F,b,.2,11.8,0);k.part('btn',b,{press:.03});
 g.power(F,-1.2,5.5,.03,.42);const sp=new T.Group;sp.add(k.mesh(new T.ExtrudeGeometry(k.shape([[-.9,.35],[-.4,.35],[.15,.85],[.15,-.85],[-.4,-.35],[-.9,-.35]].map(p=>[p[0]*S,p[1]*S])),{depth:.03*S,bevelEnabled:false}),INK));for(const r of [.75,1.25]){const a=k.mesh(new T.TorusGeometry(r*S,.1*S,6,16,Math.PI*.55),INK);a.rotation.z=-Math.PI*.275;a.scale.z=.2;put(sp,a,.05,0,0)}put(F,sp,1.6,5.5,.02);
 const h=new T.Group;for(let i=0;i<10;i++)for(let j=-1;j<2;j++){put(h,k.ring(.72*S,.56*S,.05*S,LN),j*1.75,-i*1.93,0);put(h,k.cyl(.58*S,.04*S,'#121210',{seg:18}),j*1.75,-i*1.93,0)}put(F,h,.2,1.2,0);k.part('speaker',h,{});
 /* arrow marks: raised bars that get shorter, then a triangle towards the screen side. On the arrow side and on top */
 const mark=()=>{const q=new T.Group;[7,5.4,3.8].forEach((l,i)=>put(q,k.rbox(l*S,.5*S,.22*S,.2*S,MK,.05*S),0,-i*1.25,0));const t=k.mesh(new T.ExtrudeGeometry(k.shape([[-1.2,0],[1.2,0],[0,-1.5]].map(p=>[p[0]*S,p[1]*S])),{depth:.2*S,bevelEnabled:false}),MK);put(q,t,0,-3.4,0);return q};
 const L=k.face(B,'front',-30*S,0,0),m1=mark();m1.rotation.z=Math.PI/2;put(L,m1,-2.6,0,0);k.part('arrow',m1,{});const U=k.face(B,'top',0,21*S,0);put(U,mark(),-23,2.6,0);
 /* camera side: x runs the other way here */
 const Q=k.face(B,'right',0,0,-5*S);
 for(const [x,y] of [[-25.6,17],[-25.6,-17],[25.3,16.6],[25.3,-16.8]]){put(Q,k.ring(1.75*S,1.15*S,.1*S,LN),x,y,0);put(Q,k.cyl(1.15*S,.06*S,'#17181a'),x,y,0);put(Q,k.cyl(.7*S,.1*S,'#5d6365',{seg:6}),x,y,0)}
 for(const y of [16.2,-16.2]){put(Q,k.frame(8.9*S,4.7*S,.08*S,.2*S,.3*S,LN),-14.6,y,0);put(Q,rb(8.5,4.3,.06,.2,'#3b3c3d'),-14.6,y,0)}
 const hk=k.plate([[-15.2,0],[15.2,0],[13.4,2.6],[-13.4,2.6]].map(p=>[p[0]*S,p[1]*S]),2.4*S,M,.35*S);hk.rotation.set(Math.PI/2,Math.PI/2,0);const hg=new T.Group;put(hg,hk,-1.2,0,0);put(Q,hg,-27.6,0,0);k.part('hook',hg,{});
 const c=new T.Group;put(c,rb(4.4,22.4,.5,.8,M,.1),0,0,0);const DK=k.mat('#16171a',{roughness:.6});put(c,k.frame(3.3*S,21*S,3*S,.55*S,.6*S,k.mat('#a9abaa',{metalness:.75,roughness:.35})),0,0,0);put(c,rb(2.2,19.8,2.7,.3,DK),0,0,0);put(Q,c,25.3,0,0);k.part('conn',c,{});
 put(Q,rb(26,9,.08,.4,'#e6ebf0',.01),-3.5,8.6,0);const bar=[.5,.9,.4,.7,.5,1.1,.4,.6,.9,.4,.8,.5,1,.4,.7,.5,.9];let u=-12;for(const w of bar){put(Q,k.box(w*S,3.6*S,.02*S,'#26282a'),u+w/2+.6,9.8,.1);u+=w+.45}
 put(Q,k.text('Model: YHD517L\nMade in China',{h:1.1*S,color:'#3f403c',align:'left'}),-16,-6.6,.03)}})}
