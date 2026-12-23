/* Blackmagic Micro Studio Camera 4K G2
   Source: installation and operation manual, August 2026. Printed page numbers equal PDF page numbers. */
{
const C=(id,n,g,p,what,o={})=>({id,n,g,p,what,...o});
const controls=[
 C('rec','Record button','buttons',[12],'Starts and stops recording to a USB-C flash disk. It sits on the sloped edge above the other buttons.'),
 C('menu','Menu button','buttons',[12,17,35],'Opens the settings menu on the HDMI picture. Inside the menu it steps back until you are out.',{label:'MENU',use:'The camera has no screen of its own, so you need an HDMI monitor or a PYXIS Monitor to see the menu.'}),
 C('up','Up button','buttons',[12,17],'Moves through menus and the on-screen display, and raises the value you are changing.',{label:'▲'}),
 C('down','Down button','buttons',[12,17],'Moves through menus and the on-screen display, and lowers the value you are changing.',{label:'▼'}),
 C('set','Set button','buttons',[13,17,27],'Opens the selected item and confirms your choice.',{label:'SET',pos:[['Press once','Starts quick settings at the top of the HDMI picture'],['Press twice','Opens the HDMI monitor options, such as zebra and focus assist']]}),
 C('power','Power button','buttons',[7,13],'Turns the camera on and off. The tally light glows white when it is on.',{pos:[['Press','On'],['Hold for 3 seconds','Off']],use:'With the power adapter connected the camera starts by itself, which helps when it is mounted out of reach.'}),
 C('hdmi','HDMI output','left',[7,9,11],'Shows the picture together with the camera’s settings. With an ATEM Mini, tally and camera control come back over the same cable.',{label:'HDMI',spec:[['Picture','1080p, 10-bit 4:2:2'],['Audio','2 embedded channels'],['Frame rate','Same as the project frame rate']],warn:'Text and settings are on this output by default. Turn on clean feed in the Monitor menu before sending it to a switcher.'}),
 C('usb','USB-C port','left',[10,11,60],'Records to a USB-C disk and connects a zoom demand, focus demand or PYXIS Monitor. Also used for software updates.',{label:'USB-C',spec:[['Connector','USB-C, with a hole for a locking screw'],['Network','Through a USB-C to Ethernet adapter']]}),
 C('dc','12V DC power input','left',[6,12],'Input for the supplied power adapter. It also charges the battery. Tighten the ring so it can’t pull out.',{label:'+12V',spec:[['Voltage','10.8 to 20 V, 3 A'],['Use while recording','About 25 W'],['Use while charging a battery','30 W']],warn:'Too much voltage from a home-made supply or dummy battery can damage the camera for good. The battery contacts take 6.2 to 10 V at most.'}),
 C('led','Power status light','left',[12],'Small light above the power input. White means the camera is on. When it is off with a battery attached, it shows charging, fully charged or a battery error.'),
 C('mic','3.5 mm microphone jack','right',[13],'Stereo microphone or line input. It also accepts LTC timecode on its left channel.',{use:'Feed timecode from a line level output.',warn:'A microphone will sound too quiet if the input is set to line level.'}),
 C('sdiout','SDI output','right',[13,49],'Main picture output to a switcher, router, monitor or recorder.',{label:'SDI OUT',spec:[['Connector','HD-BNC (small locking type)'],['Signal','12G-SDI, up to 2160p60']],warn:'Normal BNC plugs do not fit. Use an HD-BNC cable or an adapter.'}),
 C('sdiin','SDI input (return from switcher)','right',[8,13],'Brings tally, camera control, timecode and reference back from an ATEM switcher.',{label:'SDI IN',spec:[['Connector','HD-BNC (small locking type)']],warn:'Multiview and down-converted switcher outputs do not carry camera control.'}),
 C('batt','Battery slot','body',[6,14],'Holds one battery, which charges while the adapter is connected.',{spec:[['Battery','LP-E6 or LP-E6N (optional)']],use:'Contacts towards the bottom, press flat, then slide down until it clicks.'}),
 C('release','Battery release','body',[7,14],'Slide it forward and lift the battery out.'),
 C('tally','Tally light','body',[7,10,15,59,60],'Lit strip above the lens that shows whether this camera is live.',{pos:[['Red','On air (program)'],['Green','Next up (preview)'],['Orange','Recording, with a switcher connected'],['Red, no switcher','Recording'],['White','Camera is on']],warn:'Over SDI the ATEM camera ID must match the switcher input.'}),
 C('mics','Built-in microphones','body',[49],'Record the sound around the camera. In the Audio menu each of the two audio channels can take its sound from these or from the 3.5 mm input.'),
 C('mount','Micro Four Thirds lens mount','body',[5],'Takes Micro Four Thirds lenses. Line up the dots, press the lens flat and turn it clockwise until it clicks.',{use:'The manual recommends switching the camera off first.',warn:'Keep the dust cap on when no lens is attached.'}),
 C('lensrel','Lens release button','body',[5],'Hold it down while you turn the lens counterclockwise to take it off.')
];
const S=(n,at,p,what,opts)=>({n,at,what,p,opts});
const menus={title:'Menus',intro:'Press MENU to open the menu on the HDMI picture. Use the arrow buttons to move and SET to choose. Press SET without the menu for the quick settings.',tabs:[
 {n:'Quick settings',p:17,items:[
  S('FPS','top bar',17,'Project frame rate, which the HDMI and SDI outputs follow, plus a separate off speed rate.','23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Shutter','top bar',18,'Shutter speed or angle. The camera suggests values that avoid light flicker, and can set the shutter automatically.','Manual, or auto exposure: Shutter, Shutter + Iris, Iris + Shutter'),
  S('Iris','top bar',20,'Lens aperture on compatible lenses.','Manual, or auto exposure: Iris, Iris + Shutter, Shutter + Iris'),
  S('Duration display','top centre',21,'Clip length, red while recording. Press SET on it to see timecode.'),
  S('Gain','top bar',21,'Sensitivity to light. 0 dB is the optimum. 10 dB is often cleaner than 8 dB because the sensor changes to its high range there.','-12 dB to +36 dB'),
  S('WB and tint','top bar',23,'White balance presets, manual temperature in 50K steps, tint, and AWB, which measures a white or grey card.','5600K, 3200K, 4000K, 4500K, 6500K, custom. Tint -50 to +50'),
  S('Power','top right',24,'Shows adapter, battery charge or charging. The battery bar turns red at 20%.'),
  S('Histogram','bottom left',25,'Spread from shadows (left) to highlights (right), with clipping lights per colour.'),
  S('Storage indicator','bottom',26,'Recording time left. Turns red at about 5 minutes and blinks fast under 30 seconds.'),
  S('Audio meters','bottom right',27,'Levels for channels 1 and 2.'),
  S('HDMI monitor options','press SET twice',27,'Quick switches for zebra, focus assist, frame guides, grids, safe area and false color.')]},
 {n:'Record',p:36,items:[
  S('Codec','Record',36,'How strongly Blackmagic RAW is compressed. Ratios keep the data rate steady, Q settings protect quality.','3:1, 5:1, 8:1, 12:1 or Q0, Q1, Q3, Q5'),
  S('Resolution','Record',36,'Recording size.','Ultra HD'),
  S('Dynamic range','Record',36,'Look of the picture. Video is ready for live use, Film keeps the most detail for grading.','Video, Extended Video, Film'),
  S('Project frame rate','Frame rate',41,'Frame rate of the recording.','23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Off speed recording and frame rate','Frame rate',41,'Lets the sensor run at a different rate, for slow or fast motion.','On, Off, sensor frame rate'),
  S('Timelapse','Timelapse',42,'Records one frame at a set interval and saves the result as a single clip.','2 to 10 frames, 1 to 50 seconds, 1 to 10 minutes'),
  S('Detail sharpening','Detail sharpening',42,'Sharpens the HDMI and SDI outputs. The USB-C recording stays untouched.','Off, Low, Medium, High'),
  S('If media drops frame','Drop frame',43,'What happens when the disk is too slow.','Alert, Stop recording'),
  S('Apply LUT in file','Color',43,'Stores the active LUT inside the recording. It can still be switched off in editing.','On, Off'),
  S('Gamut compression','Color',43,'Keeps very saturated highlights within range. Off can cause fringing with LED light.','On (default), Off')]},
 {n:'Monitor',p:44,items:[
  S('Clean feed','HDMI or SDI',45,'Removes all text and overlays from the output. On by default for SDI.','On, Off'),
  S('Display 3D LUT','HDMI or SDI',45,'Shows the active LUT on the output, even with clean feed on.','On, Off'),
  S('Zebra, focus assist, frame guides, grid, safe area, false color','HDMI or SDI',45,'Switches each overlay on or off for that output.','On, Off'),
  S('Status text','HDMI or SDI',46,'Hides or shows text and meters. Guides and zebra stay visible.','On, Off'),
  S('Display','HDMI or SDI',46,'Which information is shown: camera values, or reel, scene and take. Director also hides the histogram.','Director or camera operator view'),
  S('Zebra level','HDMI or SDI',47,'Exposure level where the stripes appear.','8 presets, middle gray to 100%'),
  S('Focus assist type, color and level','HDMI or SDI',48,'Marks sharp areas with stronger edges or coloured lines.','Peaking, Colored lines. White, red, green, blue, black'),
  S('Frame guide type','HDMI or SDI',48,'Aspect ratio shown by the guides.','2.35:1, 2.39:1, 2.4:1, 2:1, 1.85:1, 16:9, 14:9, 4:3, 1:1, 4:5, 9:16'),
  S('Safe area size','HDMI or SDI',48,'Size of the safe area box. Most broadcasters ask for 90%.','Percentage'),
  S('Guide opacity and color','HDMI or SDI',48,'How dark and which colour the area outside the guides is.','25%, 50%, 75%, 100%'),
  S('Grids','HDMI or SDI',48,'Framing aids.','Thirds, Horizon, Crosshair, Dot'),
  S('SDI output','SDI output',49,'Output format. 1080i needs a 50, 59.94 or 60 frame rate.','2160p, 1080p, 1080i'),
  S('3G-SDI output','SDI output',49,'Matches older equipment that accepts only one type. Only for 1080p at 50, 59.94 or 60.','Level A, Level B')]},
 {n:'Audio',p:49,items:[
  S('CH 1 and CH 2 source','Audio',49,'Records the built-in microphones or the 3.5 mm input.'),
  S('Channel level','Audio',49,'Recording level per channel.'),
  S('Audio meters','Audio',50,'VU shows average loudness, PPM holds the peaks.','VU, PPM')]},
 {n:'Storage',p:50,items:[
  S('Media','Storage',50,'The disk the camera records to. Choose another here if more than one is connected.'),
  S('Format media','Storage',50,'Erases the disk and prepares it. Mac OS Extended is recommended because lost data is easier to recover, exFAT also works in Windows.','Mac OS Extended, exFAT')]},
 {n:'Setup',p:54,items:[
  S('Name, software, hardware ID','Setup',54,'Shows the camera name, software version and unique number. Change the name in Blackmagic Camera Setup on a computer.'),
  S('Language','Setup',54,'Menu language.','13 languages'),
  S('Drop frame timecode','Setup',55,'Keeps timecode in step with the clock at 29.97 and 59.94.','On, Off'),
  S('Image stabilization','Setup',55,'For stabilized lenses without their own switch. Turn it off if you plan to use gyro stabilization in DaVinci Resolve.','On, Off'),
  S('ATEM camera ID','Setup',55,'Must match the switcher input when you use SDI. Over HDMI it is set for you.','1 to 99 (default 1)'),
  S('Color bars','Setup',55,'Sends test bars to HDMI and SDI to check the connection.','On, Off'),
  S('Date and time','Date and time',55,'Automatic over a network, or by hand.','Auto on, off'),
  S('Menu appearance, opacity, position','Menu',56,'How the menu looks and which corner it sits in.','Dark, Light. 20% to 100%. Four corners'),
  S('Shutter measurement','Shutter',57,'Shows shutter as an angle or a speed.','Shutter angle, Shutter speed'),
  S('Flicker free based on','Shutter',57,'Mains frequency where you film.','50Hz, 60Hz'),
  S('Reference source and timing','Genlock',57,'Locks timing to the camera’s own clock or to the program feed, with fine line and pixel shift.','Internal, program source'),
  S('Zoom demand','Zoom demand',57,'Rocker direction, four buttons and speed dial of the optional zoom handle.','Normal, Reverse'),
  S('Focus demand direction','Focus demand',59,'Wheel direction of the optional focus handle.','Normal, Reverse'),
  S('Tally light LED and brightness','Tally light',60,'Turns the tally off or dims it.','On, Off. Low, Medium, High'),
  S('Network protocol and address','Network',60,'Network settings, used with a USB-C to Ethernet adapter.','DHCP, Static IP'),
  S('Pixel recalibration','Calibration',61,'Repairs bright dots in the picture. Put the lens cap on first. Takes about a minute.'),
  S('Motion sensor calibration','Calibration',61,'Resets the horizon meter. Put the camera on a level surface and keep it still for about five seconds.'),
  S('Factory reset','Reset',61,'Erases all settings, LUTs and presets. Export presets first.')]},
 {n:'LUTs',p:62,items:[
  S('Choose a LUT','LUTs',63,'Pick a built-in or stored look, then turn on Display 3D LUT in the Monitor menu to see it.','Extended Video, Rec 2020 HLG, Rec 2020 PQ, Video, or your own'),
  S('Manage LUTs','LUTs',63,'Copies looks to and from a USB-C disk, or removes them. 17 or 33 point .cube files.','Import, Export, Delete')]},
 {n:'Presets',p:65,items:[
  S('Load a preset','Presets',65,'Brings back a complete set of camera settings.'),
  S('Manage presets','Presets',65,'Saves, overwrites, copies or removes presets, for example to set up several cameras the same way.','Create, Update, Import, Export, Delete')]},
 {n:'Slate',p:67,items:[
  S('Reel, scene, scene type, take','Clip',68,'Labels saved with the next clip. The take number returns to 1 when the scene changes.','Scene 1 to 999. WS, MS, MCU, CU, BCU, ECU'),
  S('Auto take and take type','Clip',68,'Counts takes automatically and marks special ones.','On, Off. P/U, VFX, SER'),
  S('Good take last clip','Clip',69,'Marks the clip you just recorded as a good one.'),
  S('Scene location and time','Clip',69,'Adds interior or exterior and day or night.','Interior, Exterior. Day, Night'),
  S('Camera','Project',69,'Camera letter or number.','A to Z, 1 to 9'),
  S('Lens data','Lens data',69,'Lens type and iris, filled in by lenses that report it. Can be cleared.')]}
]};
const gaps=[
 'The manual contradicts itself about SDI OUT. Page 13 says it is always a clean feed, while pages 44 to 48 let you turn overlays on for SDI. Page 45 says clean feed is only the default there.',
 'It says you can store up to thirty LUTs (page 62) and also speaks of 17 slots (page 63).',
 'It shows the lights for charging, charged and battery error only as pictures, so this guide does not name their colours.',
 'It does not say where the built-in microphones sit and does not describe the mounting threads. Both come from Blackmagic’s own connection drawing.',
 'Drawn from Blackmagic’s official drawings and photos: the outside shape. Not documented, so only an indication on the model: the depth of the ports, the battery slot and the vents, and the inside of the lens mount.'];

/* 3D model. 1 unit = 1 cm, measured from Blackmagic's dimension drawing (8.38 wide, 6.6 high, 6.96 deep) and square-on photos and
   connection drawings. +x = lens, +z = the side with the buttons, y up, y 0 = centre of the lens, x 0 = seam between the body halves. */
function build(k){
 const T=k.T,PI=Math.PI,q=PI/2,body=k.mat('#0b0c0d',{roughness:.5,metalness:0}),dark='#070809',pit='#020303',ink='#e9eceb',btnM='#0f1011',st=k.mat('#a8afb2',{metalness:.85,roughness:.26}),gold=k.mat('#b98f35',{metalness:.8,roughness:.3});
 const lerp=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),V=(...a)=>new T.Vector3(...a);
 const dscrew=r=>{const g=new T.Group;g.add(k.cyl(r,.03,'#1a1d1f',{top:r*.93,seg:40}),k.ring(r*1.15,r*1.02,.012,pit));const s=new T.Shape;for(let i=0;i<24;i++){const a=i/24*2*PI,e=r*(.42+.1*Math.cos(a*6));s[i?'lineTo':'moveTo'](Math.cos(a)*e,Math.sin(a)*e)}k.put(g,k.ext(s,.004,'#000000',0),0,0,.03);return g};
 // octagon section in the z,y plane with rounded corners; every section has the same number of points
 const oct=(w,h,cw,ch,r)=>{const P=[[w-cw,h],[w,h-ch],[w,-h+ch],[w-cw,-h],[-w+cw,-h],[-w,-h+ch],[-w,h-ch],[-w+cw,h]],o=[[0,h],[Math.min(2.05,w-cw-.02),h]];P.forEach((p,i)=>{const a=P.at(i-1),b=P[(i+1)%8],to=e=>{const l=Math.hypot(e[0]-p[0],e[1]-p[1]),d=Math.min(r,l*.45);return[p[0]+(e[0]-p[0])*d/l,p[1]+(e[1]-p[1])*d/l]},s=to(a),e=to(b);for(let n=0;n<=8;n++){const t=n/8,m=(1-t)**2,u=2*t*(1-t),v=t*t;o.push([m*s[0]+u*p[0]+v*e[0],m*s[1]+u*p[1]+v*e[1]])}
   const f=s2=>{const n=P[(i+1)%8],l=Math.hypot(n[0]-p[0],n[1]-p[1]),d=Math.min(r,l*.45);for(const t of[.25,.5,.75])o.push([lerp(e[0],n[0]+(p[0]-n[0])*d/l,t),lerp(e[1],n[1]+(p[1]-n[1])*d/l,t)])};if(i%4!=3)f();else if(i==3)f()});o.push([-Math.min(2.05,w-cw-.02),h],[0,h]);return o};
 const front=(z)=>lerp(1.72,2.68,cl((Math.abs(z)-1.9)/1.2)),start=(z,y)=>lerp(1.62,1.45,cl(Math.abs(z)-3.1))-.3*cl(1-Math.abs(Math.abs(z)-3.6)/.75)*cl((Math.abs(y)-1.9)/.8);
 const mk=(o,x)=>o.map(([z,y])=>V(typeof x=='function'?x(z,y):x,y,z));
 const R0=oct(2.85,3.24,.55,.6,.35),A=[mk(R0,-2.54),mk(oct(3.32,3.26,.6,.68,.4),-2.3),mk(oct(3.58,3.27,.75,.75,.45),-2.04),mk(oct(3.83,3.28,.95,.85,.5),-1.45),mk(oct(3.85,3.29,1.0,.9,.5),-.55),mk(oct(3.8,3.29,1.0,.92,.5),-.2),mk(oct(3.9,3.29,1.05,1.0,.5),.1),mk(oct(4.1,3.29,1.07,1.12,.5),.7),mk(oct(4.17,3.28,1.08,1.25,.5),start),mk(oct(3.16,3.08,1.2,.97,.35),front),mk(oct(3.08,3.0,1.2,.95,.33),z=>front(z)+.02),mk(oct(3.0,2.92,1.18,.93,.3),z=>front(z)-.08)];
 const lip=A.at(-1),bar=lip.map(p=>{const a=Math.atan2(p.y,p.z);return V(lerp(1.98,2.64,Math.abs(Math.cos(a))**1.5),Math.sin(a)*2.72,Math.cos(a)*2.72)});
 const surf=(rs,mat,skip,flip)=>{const m=rs[0].length,v=[],ix=[];rs.forEach(r=>r.forEach(p=>v.push(p.x,p.y,p.z)));for(let i=0;i<rs.length-1;i++)for(let j=0;j<m-1;j++){if(skip?.(rs[i][j],rs[i+1][j],rs[i][j+1]))continue;const a=i*m+j,b=a+m;flip?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;k.scene.add(o);return o};
 // the top wall is open at the back so that the battery can slide in
 const shell=surf(A,body,(p,n,s)=>p.x<-2.1&&p.y>3.2&&Math.abs(p.z)<2.06&&Math.abs(s.z)<2.06,false);surf([lip,bar],k.mat('#050606',{roughness:.55}),null,false);
 k.scene.updateMatrixWorld(true);
 const ray=new T.Raycaster,mat2=body.clone();mat2.side=T.DoubleSide;
 // seat a part on the shell: p = point just outside, d = direction towards the camera body
 const seat=(o,p,d,up,lift=0)=>{const D=V(...d).normalize();shell.material=mat2;ray.set(V(...p).addScaledVector(D,-3),D);const h=ray.intersectObject(shell)[0];shell.material=body;const n=h.face.normal.clone();if(n.dot(D)>0)n.negate();const X=V().crossVectors(V(...up),n).normalize(),Y=V().crossVectors(n,X),g=new T.Group;g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,n));g.position.copy(h.point).addScaledVector(n,lift);g.add(o);k.scene.add(g);return g};
 // seam between the halves
 for(const [x,w]of[[-.2,.012]]){const o=A[5].map(p=>V(p.x,p.y*1.0008,p.z*1.0008)),b=A[5].map(p=>V(p.x+.045,p.y*1.0008,p.z*1.0008));const s=surf([o,b],k.mat(pit),null,false);s.scale.set(1,1.0015,1.0015)}

 const L=k.face(null,'left'),R=k.face(null,'right'),F=k.face(null,'rear'),B=k.face(null,'front'),U=k.face(null,'top'),D=k.face(null,'bottom');
 const X=p=>(p-957)/82.8,Y=p=>(272-p)/82.8,lab=(f,s,x,y,z,r=0,h=.2)=>{const t=k.text(s,{h,color:ink});t.rotation.z=r;k.put(f,t,x,y,z)},add=(f,id,o,x,y,z,opt={})=>k.part(id,k.put(f,o,x,y,z),opt);
 const sc=(o,s=2.54)=>{o.scale.set(s,s,s);const g=new T.Group;g.add(o);return g};
 const usb=()=>{const o=new T.Group;o.add(k.rbox(.14,.4,.03,.069,st));k.put(o,k.rbox(.1,.345,.006,.049,'#000000'),0,0,.028);k.put(o,k.rbox(.03,.27,.012,.01,'#24282a'),0,0,.03);for(let i=0;i<10;i++)k.put(o,k.box(.006,.014,.003,gold),.018,-.115+i*.0255,.04);return o},
  lock=()=>{const o=new T.Group;o.add(k.ring(.095,.06,.02,st),k.ring(.06,.035,.012,'#33383b'),k.cyl(.036,.003,'#000000'));return o},
  bnc=()=>{const o=new T.Group;o.add(k.ring(.31,.22,.05,st),k.ring(.235,.19,.47,st),k.ring(.255,.2,.03,st),k.cyl(.19,.02,'#57544a'),k.ring(.1,.045,.26,k.mat('#8d897a')),k.cyl(.035,.34,gold));k.put(o,k.ring(.225,.19,.05,st),0,0,.2);for(const s of[-1,1]){const l=k.cyl(.035,.07,st,{seg:12});l.rotation.y=s*q;k.put(o,l,s*.22,0,.36)}for(let i=0;i<8;i++)k.put(o,k.cyl(.012,.02,'#5d6365',{seg:8}),Math.cos(i*PI/4)*.16,Math.sin(i*PI/4)*.16,.01);return o},
  hdmi=()=>{const o=new T.Group,w=[[-.115,.31],[.04,.31],[.115,.23],[.115,-.23],[.04,-.31],[-.115,-.31]];o.add(k.plate(w.map(([x,y])=>[x*1.22,y*1.08]),.025,st,.004));k.put(o,k.plate(w.map(([x,y])=>[x*.86,y*.94]),.005,'#000000',0),0,0,.024);k.put(o,k.box(.04,.44,.02,'#1d2022'),-.01,0,.024);for(let i=0;i<9;i++)k.put(o,k.box(.008,.02,.003,gold),.012,-.17+i*.043,.044);return o},
  rj=()=>{const o=new T.Group;o.add(k.frame(.6,.62,.05,.045,.02,st),k.box(.52,.54,.006,'#000000'));for(let i=0;i<8;i++)k.put(o,k.box(.17,.012,.012,gold),-.13,-.13+i*.038,.012);k.put(o,k.box(.1,.5,.03,'#121415'),-.2,0,.01);k.put(o,k.box(.14,.14,.012,'#0d0e0f'),.18,0,.02);k.put(o,k.box(.1,.1,.02,k.mat('#0f6b34',{emissive:'#06351a'})),.2,.2,.02);k.put(o,k.box(.1,.1,.02,k.mat('#8a7d12',{emissive:'#3d3705'})),.2,-.2,.02);return o},
  xlr=(pins,male)=>{const o=new T.Group;o.add(k.ring(.46,.4,.07,'#17191b'),k.ring(.4,.335,.05,male?'#0c0d0e':'#24282a'),k.cyl(.335,.006,'#000000'));if(!male)k.put(o,k.cyl(.3,.045,'#0b0c0d'),0,0,0);for(const [x,y]of pins)male?k.put(o,k.cyl(.034,.14,st,{seg:14}),x,y,0):k.put(o,k.ring(.05,.033,.006,gold),x,y,.045);if(male)k.put(o,k.box(.04,.2,.1,'#24282a'),.16,-.04,0);
   if(!male){k.put(o,k.rbox(.24,.42,.05,.05,'#131517'),-.58,0,0);k.put(o,k.box(.16,.1,.05,'#131517'),-.42,.1,0);k.put(o,k.rbox(.17,.3,.02,.03,'#24282a'),-.6,0,.045);const t=k.text('PUSH',{h:.07,color:'#aab0b2'});t.rotation.z=q;k.put(o,t,-.6,0,.069);for(const [x,y]of[[.37,.42],[-.4,-.42]]){k.put(o,k.cyl(.12,.05,'#17191b'),x,y,0);k.put(o,k.screw(.075),x,y,.045)}}return o},
  jack=()=>{const o=new T.Group;o.add(k.ring(.13,.075,.04,st),k.ring(.075,.065,.02,gold),k.cyl(.066,.004,'#000000'));return o},
  dc=()=>{const o=new T.Group;o.add(k.ring(.225,.17,.16,st),k.ring(.24,.2,.05,st),k.ring(.17,.12,.12,'#33383b'),k.cyl(.12,.03,'#000000'));for(const x of[-.045,.045])k.put(o,k.cyl(.02,.1,gold,{seg:10}),x,0,0);return o};
 /* Connector plates and cooling vents on both sides; s mirrors the plate */
 const pz=3.94,hz=(x,y)=>pz-Math.max(0,-1.4-x)*.46-Math.max(0,Math.abs(y)-2.35)*1.0;for(const [f,s]of[[L,1],[R,-1]]){
  const o=[[-1.88,2.92],[-1.7,2.98],[-.6,2.88],[-.2,2.68],[0,2.32],[.04,1],[.04,-1],[0,-2.4],[-.2,-2.68],[-.6,-2.88],[-1.7,-2.98],[-1.88,-2.92],[-2.0,-2.76],[-1.72,-2.36],[-1.72,-1.85],[-2.02,-1.25],[-2.02,1.25],[-1.72,1.85],[-1.72,2.36],[-2.0,2.76]].map(([x,y])=>[x*s,y]);
  // the plate follows the rounded back and the sloped corners of the body
  const N=72,M=30,row=y=>{let a=9,b=-9;for(let i=0;i<o.length;i++){const p=o[i],n=o[(i+1)%o.length];if((p[1]-y)*(n[1]-y)<=0&&p[1]!=n[1]){const x=lerp(p[0],n[0],(y-p[1])/(n[1]-p[1]))*s;a=Math.min(a,x);b=Math.max(b,x)}}return[a,b]},rows=[];
  for(let i=0;i<=N+2;i++){const y=lerp(-2.975,2.975,cl((i-1)/N)),[a,b]=row(y),e=i==0||i==N+2,l=[];for(let j=0;j<=M+2;j++){const x=lerp(a,b,cl((j-1)/M));l.push(V(x,y,s*(hz(x,y)-(e||j==0||j==M+2?.3:0))))}rows.push(l)}surf(rows,body,null,s<0);
  const v=k.group(f,.07*s,0,3.86);v.rotation.y=-s*.32;const p=[[0,2.2],[.4,2.0],[.8,1.65],[.88,1.3],[.92,0],[.88,-1.3],[.8,-1.65],[.4,-2.0],[0,-2.2]].map(([x,y])=>[x*s,y]);k.put(v,k.plate(s>0?p:p.reverse(),.03,pit,.005),0,0,0);
  for(let i=0;i<10;i++){const y=1.8-i*.41,w=Math.abs(y)>1.6?.62:.86,b=k.box(w,.15,.1,'#1d2022');b.rotation.z=s*(.36-i*.05)*1;k.put(v,b,s*(w/2+.02),y,.03)}}
 for(const s of[-1,1])for(const y of[2.12,-2.3]){const g=k.group(null,-2.33,y,s*3.3);g.rotation.y=-q+s*.85;g.add(dscrew(.19))}
 // left side: HDMI, USB-C, power. Labels run upwards, as on the camera
 {const o=new T.Group,h=hdmi();h.scale.set(1.0,1.0,1);o.add(h);add(L,'hdmi',sc(o,2.1),X(870),Y(136),pz)}lab(L,'HDMI',X(917),Y(136),pz+.006,q,.25);
 add(L,'usb',(()=>{const g=sc(usb(),2.25);k.put(g,k.ring(.17,.09,.04,gold),X(830)-X(887),0,0);k.put(g,k.cyl(.09,.004,'#000000'),X(830)-X(887),0,.005);return g})(),X(887),Y(289),pz);lab(L,'USB-C',X(918),Y(289),pz+.006,q,.19);
 add(L,'dc',sc(dc(),2.15),X(886),Y(428),pz);lab(L,'⊕12V',X(822),Y(428),pz+.006,q,.18);
 add(L,'led',(()=>{const g=new T.Group;g.add(k.ring(.085,.055,.012,'#1a1d1f'),k.cyl(.055,.012,k.mat('#cfd6d8',{emissive:'#50585a'}),{seg:20}));return g})(),X(860),Y(372),pz,{zoom:7});
 // right side, seen with the lens on the left
 add(R,'mic',(()=>{const g=new T.Group;g.add(k.ring(.34,.29,.05,'#17191b'),k.ring(.29,.175,.07,k.mat('#33383b',{metalness:.5,roughness:.4})),k.ring(.178,.16,.04,gold),k.cyl(.165,.006,'#000000'));return g})(),1.25,1.38,pz);
 {const o=new T.Group;o.add(k.rbox(.1,.17,.005,.045,ink));k.put(o,k.box(.02,.1,.005,ink),0,-.14,0);k.put(o,k.box(.12,.02,.005,ink),0,-.19,0);o.rotation.z=0;k.put(R,o,.64,1.38,pz+.004)}
 k.put(R,k.rbox(.95,2.2,.02,.2,'#050606'),1.13,-.74,pz-.004);const hd=()=>{const g=new T.Group;g.add(k.ring(.37,.3,.06,st),k.ring(.27,.215,.42,st),k.cyl(.21,.03,'#57544a'),k.ring(.12,.055,.26,'#8d897a'),k.cyl(.04,.32,gold));for(const s of[-1,1]){const l=k.cyl(.035,.07,st,{seg:12});l.rotation.y=s*q;k.put(g,l,s*.25,0,.3);k.put(g,k.box(.4,.05,.05,'#7d8487'),0,s*.28,.02)}return g};
 add(R,'sdiout',hd(),1.13,-.1,pz+.01);lab(R,'SDI OUT',.47,-.1,pz+.006,q,.17);add(R,'sdiin',hd(),1.13,-1.38,pz+.01);lab(R,'SDI IN',.47,-1.38,pz+.006,q,.17);

 /* Buttons on the slope towards the lens, and the record button on the corner above */
 for(const [id,s,p]of[['menu','MENU',162],['up','▲',217],['down','▼',271],['set','SET',326],['power','',380]]){const b=new T.Group;b.add(k.rbox(1.02,.52,.015,.07,pit));k.put(b,k.rbox(.94,.45,.09,.06,btnM,.02),0,0,.005);const z=.098;if(s)k.put(b,k.text(s,{h:s.length>1?.17:.16,color:ink}),0,0,z);else{const a=new T.Shape;a.absarc(0,0,.1,q+.5,q-.5+2*PI);a.absarc(0,0,.08,q-.5+2*PI,q+.5,true);k.put(b,k.ext(a,.004,ink,0),0,-.01,z);k.put(b,k.box(.022,.11,.004,ink),0,.075,z)}
  k.part(id,b,{press:1,zoom:8});seat(b,[2.08,Y(p),3.62],[-.68,0,-.73],[0,1,0],-.0)}
 {const b=new T.Group;b.add(k.plate([[-.6,.27],[.32,.27],[.6,-.27],[-.32,-.27]].map(([x,y])=>[x*1.1,y*1.12]).reverse(),.02,pit,.005));k.put(b,k.plate([[-.58,.25],[.3,.25],[.58,-.25],[-.3,-.25]].reverse(),.08,'#1a1d1f',.02),0,0,.0);const d=k.cyl(.12,.006,k.mat('#b5201a',{emissive:'#5a0a06'}));d.scale.set(1.35,.8,1);d.rotation.z=-.4;k.put(b,d,0,0,.085);k.part('rec',b,{press:1,zoom:8});seat(b,[1.3,2.72,3.1],[-.2,-.7,-.68],[0,1,-1],.05)}

 /* Front: microphones, tally strip, lens barrel, mount and release */
 {const g=k.group(null,0,0,0);for(const s of[-1,1]){const o=k.group(g,1.83,2.9,s*1.45);o.rotation.x=-1.15;o.rotation.order='YXZ';o.rotation.set(-1.0,q,0);o.add(k.rbox(.22,.09,.02,.04,'#000000'));k.put(o,k.frame(.27,.13,.012,.02,.05,'#1d2022'),0,0,0)}k.part('mics',g,{zoom:9,n:[1,.4,0]})}
 {const N=24,a=[],b=[];for(let i=0;i<=N;i++){const t=lerp(-.29,.29,i/N);a.push(V(1.76,2.93,Math.tan(t)*2.93*.98));b.push(V(2.02,2.735*Math.cos(t*.86)+.012,2.735*Math.sin(t*.86)))}const o=surf([a,b],k.mat('#5a0f0b',{emissive:'#8e120b',roughness:.2,side:T.DoubleSide}),null,true);k.part('tally',o,{zoom:9,n:[1,.5,0]})}
 {const g=new T.Group,ri=1.9,ro=2.74;tube=(a,b,z0,z1,m)=>{const c=new T.CylinderGeometry(b,a,z1-z0,128,1,true),o=new T.Mesh(c,m);o.rotation.x=q;o.position.z=(z0+z1)/2;o.castShadow=o.receiveShadow=true;const w=new T.Group;w.add(o);g.add(w)};tube(2.755,2.755,-.6,.55,body);tube(2.755,2.72,.55,.58,body);tube(2.72,2.7,.58,1.71,body);const z=2.13;tube(2.72,2.75,1.71,1.76,st);tube(2.75,2.75,1.76,z-.03,st);tube(2.75,2.72,z-.03,z,st);k.put(g,k.ring(2.72,ri,.42,st),0,0,z-.42);k.put(g,k.ring(ro-.03,ro-.05,.004,'#5d6365'),0,0,z);
  k.put(g,k.cyl(ri,.02,pit),0,0,1.72);k.put(g,k.ring(ri,ri-.08,.2,'#101213'),0,0,1.74);k.put(g,k.ring(1.33,1.25,.14,'#15181a'),0,0,1.73);k.put(g,k.cyl(1.25,.02,'#0c0e0f'),0,0,1.74);
  for(const [a,w]of[[.28*PI,.42*PI],[.96*PI,.3*PI],[1.74*PI,.33*PI]]){const s=new T.Shape;s.absarc(0,0,ri+.01,a,a+w);s.absarc(0,0,ri-.13,a+w,a,true);k.put(g,k.ext(s,.09,st,.01),0,0,z-.16)}
  for(const x of[-1.45,1.45])for(const y of[1.89,-1.89]){k.put(g,k.ring(.235,.21,.006,'#24282a'),x,y,z);k.put(g,k.cyl(.205,.012,st,{seg:40}),x,y,z);k.put(g,k.cyl(.105,.004,'#24282a',{seg:6}),x,y,z+.012)}
  k.put(g,k.cyl(.12,.03,'#b01818'),-2.2,.82,z);k.put(g,k.cyl(.1,.1,st),2.3,0,z-.01);
  {const s=new T.Shape;s.absarc(0,0,1.62,-q-.95,-q+.95);s.absarc(0,0,1.36,-q+.95,-q-.95,true);k.put(g,k.ext(s,.12,'#0a0b0c',.02),0,0,1.74);for(let i=0;i<11;i++){const a=-q+(i-5)*.161;k.put(g,k.cyl(.045,.05,gold,{seg:14,top:.03}),Math.cos(a)*1.5,Math.sin(a)*1.5,1.87)}for(const x of[-1.47,1.47])k.put(g,dscrew(.12),x,-.8,1.75)}
  k.put(g,k.rbox(1.95,1.4,.02,.04,'#101416'),0,0,1.76);k.put(g,k.screen(1.3,.73,256,(c,w,h)=>{const l=c.createLinearGradient(0,0,w,0);[[0,'#4f7a3a'],[.5,'#5d6a45'],[1,'#5b2f58']].forEach(([o,x])=>l.addColorStop(o,x));c.fillStyle=l;c.fillRect(0,0,w,h)}),0,0,1.785);
  add(F,'mount',g,0,0,2.27,{zoom:15})}
 // release: a housing on the barrel with the silver button in front
 {const h=k.group(null,0,0,0),f=k.face(h,'top',0,-1.1,0);const pr=[[2.0,-2.4],[3.42,-2.4],[3.42,-3.2],[3.3,-3.42],[2.5,-3.5],[2.0,-3.6]];k.put(f,k.plate(pr.map(([x,z])=>[x,-z]),2.2,body,.14),0,0,0);
  const o=new T.Group,g=k.plate([[2.4,.98],[3.42,.98],[3.58,.86],[3.58,-.94],[3.42,-1.06],[2.4,-1.06]],.3,k.mat('#a8afb2',{metalness:.55,roughness:.42}),.04);o.add(g);k.put(o,k.box(.6,1.7,.3,'#17191b'),2.9,0,-.2);add(F,'lensrel',o,0,.02,3.58,{press:1,zoom:11})}

 /* Top: battery release and thread */
 {const g=new T.Group;g.add(k.rbox(.95,1.0,.02,.1,pit));k.put(g,k.rbox(.86,.88,.1,.08,'#131517',.02),0,0,.0);k.put(g,k.box(.05,.86,.012,'#d8dcdd'),-.24,0,.1);for(let i=0;i<4;i++)k.put(g,k.rbox(.045,.76,.03,.02,'#33383b'),-.08+i*.13,0,.1);add(U,'release',g,-1.35,0,3.275,{zoom:9})}
 const thr=r=>{const g=new T.Group;g.add(k.ring(r+.09,r,.03,st),k.cyl(r,.004,'#000000'));for(let i=0;i<4;i++)k.put(g,k.ring(r,r-.035,.005,'#5d6365'),0,0,.003+i*.007);return g};
 {const m=k.group(null,0,0,0),a=k.face(m,'top',.84,3.27,0),b=k.face(m,'bottom',.9,-3.27,0);a.add(k.rbox(.97,1.5,.03,.14,'#050606'));k.put(a,thr(.27),0,0,.025);b.add(k.rbox(.95,3.57,.03,.16,'#050606'));for(const y of[-1.03,0,1.03])k.put(b,thr(.27),0,y,.025);}
 {const b=k.face(null,'bottom',-1.3,-3.275,0);const s=b.localToWorld(V(0,1,0)).z>0?1:-1;k.put(b,k.frame(1.55,3.35,.006,.02,.15,'#24282a'),0,.17*s,0);k.put(b,k.rbox(1.5,.87,.006,.05,'#17191b'),0,-2.0*s,0);const t=k.text('Micro Studio Camera 4K G2',{h:.17,color:'#aab0b2'});t.rotation.z=s*q;k.put(b,t,0,.17*s,.004)}

 /* Battery slot, open at the top */
 {const o=R0.filter((p,i)=>!(p[1]>3.2&&Math.abs(p[0])<=2.06)),i0=o.findIndex(p=>p[0]>0),pts=[...o.slice(i0),...o.slice(0,i0)],hole=[[-2.0,3.24],[-2.0,-2.4],[-1.94,-2.46],[1.94,-2.46],[2.0,-2.4],[2.0,3.24]],f=k.face(null,'front',-2.04);
  k.put(f,k.ext(k.shape([...pts,...hole]),.5,body,0),0,0,0);k.put(f,k.box(4.05,5.75,.02,k.mat('#08090a',{roughness:.6})),0,.4,-.01);const g=k.group(f,0,0,.012);
  for(const s of[-1,1]){k.put(g,k.rbox(.1,2.7,.06,.04,'#17191b'),s*1.3,1.5,0);k.put(g,k.rbox(.09,1.4,.06,.04,'#17191b'),s*1.4,-1.75,0);for(const [y,h]of[[2.55,.72],[.0,.5],[-2.1,.5]])k.put(g,k.rbox(.4,h,.2,.05,'#0d0e0f'),s*1.82,y,0)}
  k.put(g,k.rbox(.46,.46,.03,.06,pit),0,2.73,0);k.put(g,k.box(.36,.2,.06,'#24282a'),0,2.64,.01);k.put(g,k.plate([[-.26,.22],[.26,.22],[0,-.24]].reverse(),.004,'#24282a',0),0,.4,.0);
  for(const x of[-.08,.13])k.put(g,k.box(.05,.5,.22,gold),x,-2.18,0);for(const x of[.64,1.08]){k.put(g,k.box(.2,.62,.05,gold),x,-2.08,0);k.put(g,k.box(.16,.2,.2,gold),x,-1.95,0);k.put(g,k.box(.12,.14,.02,'#000000'),x,-2.16,.05)}
  for(const [x,y]of[[-2.57,2.84],[2.57,2.84],[-2.57,-2.82],[2.57,-2.82]])k.put(f,dscrew(.27),x,y,.5);k.part('batt',g,{zoom:14,n:[0,0,1]})}
}
/* Search by task: every step comes from the manual page in p. */
const tasks=[
 {n:'Change the gain',say:'lower gain, raise gain, iso, sensitivity, too dark, noise, versterking, lichtgevoeligheid',steps:['Connect a monitor to HDMI and press SET once.','Move to the gain indicator with the arrow buttons and press SET.','Choose a preset, or use the arrow buttons for your own value.','0 dB is the best setting. 10 dB and 18 dB are very good in low light.'],c:['set','up','down'],go:'Gain',p:[17,21,22]},
 {n:'Change the iris',say:'aperture, exposure, too bright, too dark, diafragma, belichting',steps:['Press SET once and move to the iris indicator with the arrow buttons.','Press SET, select the current aperture and press SET again.','Choose a new aperture with the arrow buttons. The lens must support this.'],c:['set','up','down'],go:'Iris',p:[17,20]},
 {n:'Set the white balance automatically',say:'awb, white card, colours look wrong, witbalans',steps:['Press SET once, move to the white balance indicator and press SET.','Select AWB.','Fill the square in the middle of the picture with a white or grey card.','Select Update and press SET.'],c:['set'],go:'WB and tint',p:[17,23,24]},
 {n:'Record to a USB-C disk',say:'start recording, opnemen, ssd',steps:['Connect the disk to the USB-C port.','Press the record button. Press it again to stop.'],c:['rec','usb'],p:[11,12]},
 {n:'Format a USB-C disk',say:'erase, wissen, ssd formatteren',steps:['Press MENU, open the Storage menu, select Format media and press SET.','Choose the drive and press SET.','Choose Mac OS Extended or exFAT and press SET.','Select Format to go on, or Cancel to go back.','Select OK when it is done.'],c:['menu','set','usb'],go:'Format media',p:[50,51]},
 {n:'Show what is overexposed',say:'zebra, clipping, too bright, overbelicht',steps:['Press SET twice to open the monitor options.','Go to the Zebra tab and press SET on the switch at the bottom left.','For the level, select the percentage, press SET and use the arrow buttons.'],c:['set'],go:'HDMI monitor options',p:[27,28]},
 {n:'Check the focus',say:'sharp, blurry, focus assist, peaking, scherpstellen',steps:['Press SET twice to open the monitor options.','Go to the Focus assist tab and press SET on the switch at the bottom left.','For the strength, select the percentage, press SET and use the arrow buttons.'],c:['set'],go:'HDMI monitor options',p:[27,28]},
 {n:'Give a clean picture on HDMI',say:'clean feed, no overlays, hide text, schoon beeld',steps:['Press MENU and open the Monitor menu.','Switch Clean feed on.','The SDI output is always clean.'],c:['menu','hdmi','sdiout'],go:'Clean feed',p:[11,13]},
 {n:'Make the tally light work with an ATEM switcher',say:'camera id, camera number, red light, tally werkt niet',steps:['Press MENU, open the Setup menu and go to ATEM camera ID.','Set the number with the arrow buttons, from 1 to 99.','Over HDMI you do not need to set it.'],c:['menu','tally','sdiin'],go:'ATEM camera ID',p:[55]},
 {n:'Turn the camera on or off',say:'power, start up, aanzetten, uitzetten',steps:['Press the power button. The tally light turns white.','Hold the power button for three seconds to switch the camera off.'],c:['power','tally'],p:[7,13]},
 {n:'Change the menu language',say:'taal wijzigen, dutch, english',steps:['Press MENU, go to Setup and press SET.','Press the down button to reach Language and press SET.','Choose a language with the arrow buttons and press SET.'],c:['menu','down','set'],go:'Language',p:[54]}
];

Guide(BMLive({
 title:'Blackmagic Micro Studio Camera 4K G2',maker:'Blackmagic Design',intro:'Every button, connector and menu setting of this small studio camera, explained from the official manual.',example:'clean feed',
 manual:{url:'https://documents.blackmagicdesign.com/UserManuals/BlackmagicMicroStudioCamera4KG2Manual.pdf',name:'Blackmagic Micro Studio Camera 4K G2 manual',date:'August 2026',size:'71 MB',offset:0},
 sources:[{n:'Blackmagic Micro Studio Camera tech specs (shape and size of the 3D model only)',url:'https://www.blackmagicdesign.com/products/blackmagicmicrostudiocamera/techspecs'}],
 dist:17,center:[.8,0,0],floor:-3.3,
 views:{left:{n:'Button side',az:30,el:14},right:{n:'Right side',az:160,el:12},lens:{n:'Lens',az:68,el:12},back:{n:'Battery',az:-70,el:14},top:{n:'From above',az:25,el:58},under:{n:'Underside',az:25,el:-50}},
 groups:[{id:'buttons',n:'Buttons',zoom:9},{id:'left',n:'Left connectors',zoom:9},{id:'right',n:'Right connectors',zoom:9},{id:'body',n:'Body and lens',zoom:14}],
 controls,tasks,menus,gaps,build
},{base:'g2'}));
}
