/* Blackmagic Micro Studio Camera 4K (first version) and Micro Cinema Camera.
   Sources: Studio Cameras manual, September 2018 (Micro Studio Camera 4K) and Compact Cameras manual, May 2018 (Micro Cinema Camera).
   Printed page numbers equal PDF page numbers in both. */
{
const MS=['ms'],MC=['mc'];
const C=(id,m,n,g,p,what,o={})=>({id,m,n,g,p:[p].flat(),what,...o});
const controls=[
 C('menu',MS,'Menu button','buttons',[11,19],'Opens the menu on the HDMI picture.',{label:'MENU',use:'The camera has no screen, so connect an HDMI monitor to see the menu.'}),
 C('up',MS,'Up button','buttons',11,'Moves up through the menu.',{label:'▲'}),
 C('down',MS,'Down button','buttons',11,'Moves down through the menu.',{label:'▼'}),
 C('set',MS,'Set button','buttons',11,'Confirms what you selected in the menu.',{label:'SET'}),
 C('power',MS,'Power button','buttons',[6,11],'Turns the camera on and off. The tally light glows white when it is on.',{pos:[['Press','On'],['Hold','Off']],use:'With external power on the expansion cable, the camera turns on by itself.'}),

 C('rec',MC,'Record button','buttons',[12,14],'Starts and stops recording to the SD card.',{pos:[['Press','Start'],['Press again','Stop']],use:'An external recorder that supports trigger recording over HDMI starts and stops along with it.'}),
 C('play',MC,'Play button','buttons',[14,21],'Plays the clip you just recorded. In the menu it selects a setting and confirms a change.'),
 C('prev',MC,'Reverse button','buttons',[14,21,35],'Skips back through clips. In the menu it is the left arrow. Outside playback it also adjusts the lens iris.',{pos:[['Press once','Start of this clip'],['Press twice','Start of the previous clip'],['Hold','Fast reverse']]}),
 C('next',MC,'Forward button','buttons',[14,21,35],'Skips to the next clip. In the menu it is the right arrow. Outside playback it also adjusts the lens iris.',{pos:[['Press','Next clip'],['Hold','Fast forward']]}),
 C('menu',MC,'Menu button','buttons',[20,21],'Opens the menu on the HDMI or composite picture, and goes back.',{label:'MENU',use:'The camera has no screen, so connect a monitor to see the menu.'}),
 C('power',MC,'Power button','buttons',[6,7],'Turns the camera on and off.',{pos:[['Press','On'],['Hold','Off']],use:'With external power on the expansion cable, the camera turns on by itself. That helps when it is mounted out of reach.'}),

 C('hdmi',MS,'HDMI output','left',[11,15],'Shows the picture, the menu and optional overlays on a monitor.',{label:'HDMI',spec:[['Picture','1080p, 10 bit 4:2:2 (720p when the camera is set to 720p)'],['Sound','2 channels']],use:'With an ATEM switcher connected, the monitor shows a green border for preview and a red border for on air.'}),
 C('exp',MS,'Expansion port','left',[11,15,17,18],'One connector for power and remote control. The supplied cable splits it into separate plugs.',{label:'EXPANSION',spec:[['Connector','DB-HD15, 15 pins'],['Power','12 V, also charges the battery slowly'],['Reference','Black burst or tri-level sync'],['LANC','2.5 mm jack for zoom, iris and focus'],['PTZ','RS-422, for a motorised head'],['B4 lens','DB-9, power and control for B4 lenses'],['S.Bus','17 remote control channels']],warn:'The power input also feeds the lens. A home-made supply with too much voltage can damage the lens.'}),
 C('hdmi',MC,'HDMI output','left',[14,16,29],'Shows the picture on a monitor or recorder, clean or with overlays.',{label:'HDMI',spec:[['Picture','1080p, 10 bit 4:2:2'],['Sound','2 channels'],['Timecode','Sent along with the picture']]}),
 C('exp',MC,'Expansion port','left',[16,17,18],'One connector for power, composite video and remote control. The supplied cable splits it into separate plugs.',{label:'EXPANSION',spec:[['Connector','DB-HD15, 15 pins'],['Power','12 V, also charges the battery slowly'],['Reference','Black burst or tri-level sync'],['LANC','2.5 mm jack for record, iris, focus and zoom'],['Composite video','RCA, NTSC or PAL'],['Analog servo','4 channels with Futaba J plugs'],['S.Bus','17 remote control channels']],use:'You can also solder your own cable with only the wires you need. The pin list is on page 18.'}),

 C('mic',MS,'Analog audio input','right',[11,16],'Stereo microphone or line input.',{spec:[['Connector','3.5 mm stereo']],warn:'Choose the matching level in the Audio menu, or the sound will be too quiet or too loud.'}),
 C('sdiout',MS,'SDI output','right',[11,16],'Main picture output to a switcher, router, monitor or recorder.',{label:'SDI OUT',spec:[['Connector','DIN 1.0/2.3'],['Signal','6G-SDI, 10 bit 4:2:2']],use:'Use a DIN 1.0/2.3 to BNC adapter cable for normal SDI equipment.'}),
 C('sdiin',MS,'SDI input','right',[6,12,16],'Brings in camera control, tally and talkback from an ATEM switcher.',{label:'SDI IN',spec:[['Connector','DIN 1.0/2.3']],use:'Connect any ATEM SDI output except multi view or down converted ones. Those don’t carry camera control. A Blackmagic 3G-SDI Shield for Arduino works too.'}),
 C('phones',MS,'Headphone and talkback jack','right',[12,16],'Talk with the control room through an iPhone or Android headset.',{pos:[['Press play/pause twice','Talkback on'],['Press once','Talkback off']],spec:[['Connector','3.5 mm'],['Sound','SDI channels 15 and 16']]}),
 C('mic',MC,'Analog audio input','right',[16,25],'Stereo microphone or line input. It also accepts LTC timecode on its left channel.',{spec:[['Connector','3.5 mm stereo']],warn:'With line level selected, a microphone sounds much too quiet.'}),
 C('sd',MC,'SD card slot','right',[7,8,19],'Holds the card the camera records to. Push the card in until it locks, and push again to take it out.',{label:'SD CARD',spec:[['Cards','SDXC or SDHC, fast types only']],use:'The metal contacts face away from the lens. The tally light flashes green three times while the camera checks the card.',warn:'The supplied card is only for installing software. It is too slow for video.'}),

 C('tally',MS,'Tally light','body',[10,24],'Shows whether this camera is live, and the state of the battery.',{pos:[['White','Camera is on'],['Green','Next up (preview)'],['Red','On air'],['Red and orange','On air, battery low'],['White and orange','Battery low']]}),
 C('tally',MC,'Tally light','body',19,'Shows what the camera is doing.',{pos:[['White','Camera is on'],['Red','Recording'],['Green, 3 flashes','SD card is being checked'],['Green','SD card is ready, or playing back'],['Red, slow flashes','Card nearly full'],['Red, fast flashes','Frames were dropped'],['Red and orange','Battery low while recording'],['White and orange','Battery low']]}),
 C('batt',MS,'Battery slot','body',[6,12],'Holds one battery. It charges slowly while the camera has external power.',{spec:[['Battery','LP-E6 or LP-E6N (one LP-E6 supplied)']],use:'The camera switches to the battery by itself when external power drops out.'}),
 C('batt',MC,'Battery slot','body',7,'Holds one battery. It charges while the camera has external power.',{spec:[['Battery','LP-E6 or LP-E6N (one supplied)']],use:'Contacts towards the bottom, press flat against the slot, then slide down until it clicks.'}),
 C('release',MS,'Battery release','body',12,'Slide it forward to release the battery.'),
 C('release',MC,'Battery release','body',7,'Releases the battery so you can take it out.'),
 C('usb',MS,'USB port','body',[12,33],'Connects to a computer to update the camera software with Blackmagic Camera Setup.',{spec:[['Connector','USB 2.0 Mini-B, under a cover']]}),
 C('usb',MC,'USB port','body',[16,17],'Connects to a computer for software updates.',{spec:[['Connector','Mini USB, under a cover']]}),
 C('mount',MS,'Micro Four Thirds lens mount','body',5,'Takes Micro Four Thirds lenses. Line up the dots and turn the lens clockwise until it locks.',{use:'The manual recommends switching the camera off first.',warn:'Keep the dust cap on when no lens is attached.'}),
 C('mount',MC,'Micro Four Thirds lens mount','body',[5,36],'Takes Micro Four Thirds lenses. Line up the dots, press the lens flat and turn it clockwise until it clicks.',{use:'A lens stabilizer runs all the time on external power, but only while recording on battery.',warn:'Keep the dust cap on when no lens is attached.'}),
 C('lensrel',['ms','mc'],'Lens release button','body',5,'Hold it down while you turn the lens counterclockwise to take it off. The dot must reach 12 o’clock.')
];
const S=(n,p,what,opts)=>({n,what,opts,p:[p].flat()});
const AE=p=>S('Auto exposure',p,'Lets the camera set iris, shutter or both to keep the brightness steady. The first name in the option changes first.','Manual Trigger, Iris, Shutter, Iris + Shutter, Shutter + Iris'),WB=p=>S('White balance',p,'Matches the colour of the light. Low numbers suit lamps, about 5000 to 5600K suits a sunny day.','18 presets from 2500K to 8000K');
const menuMS={title:'Menus',intro:'Connect an HDMI monitor, press MENU, use the arrow buttons to move and SET to confirm.',tabs:[
 {n:'Camera',p:19,items:[
  S('Video format',[19,20,21],'Picture size and frame rate. Ultra HD goes up to 30 frames per second, HD up to 60.','720p, 1080i, 1080p, 2160p'),
  S('Gain',19,'Makes the picture brighter in low light, or darker.','-12 to +12 dB in 6 dB steps, 0 dB as delivered'),
  S('Detail',19,'Sharpens the live picture.','Off, Default, Medium, High'),AE(20),WB(20),
  S('Shutter speed',20,'Controls how long each frame gets light. Works together with gain.','15 speeds from 1/50 to 1/2000 second')]},
 {n:'Audio',p:21,items:[
  S('Automatic gain control',21,'Lowers loud sound and raises soft sound by itself.','On, Off'),
  S('Audio input',21,'Chooses the built-in microphones or the external input.'),
  S('Microphone level',22,'Recording level of the built-in microphones.'),
  S('Input level',22,'Tells the camera what is connected. The wrong choice sounds almost silent or distorted.','Line, Mic Low, Mic High'),
  S('Ch 1 input',22,'Level of external channel 1.'),
  S('Ch 2 uses Ch 1 input',22,'Puts the sound of channel 1 on both channels.','On, Off'),
  S('Ch 2 input',22,'Level of external channel 2.')]},
 {n:'Monitoring',p:22,items:[
  S('HDMI overlays',23,'Shows frame guides, camera information and meters on the HDMI picture.','On, Off'),
  S('HDMI meters',[22,23],'Which meters appear. The histogram sits at the bottom right, the audio meter at the bottom left.','Histogram, Audio'),
  S('Focus peaking',23,'Marks the sharpest parts of the picture.','Off, Low, Medium, High'),
  S('Zebra and zebra level',23,'Draws diagonal lines over areas brighter than the level you choose.'),
  S('Tally light brightness',24,'Brightness of the tally light. Set to off, it still lights briefly when the camera starts.','Off, Low, Medium (default), High'),
  S('Display battery percentage',24,'Shows the charge as a number. If that seems wrong for your battery, use the bars.','On, Off')]},
 {n:'Setup',p:24,items:[
  S('Camera number',24,'Must match the ATEM input this camera is connected to, so it gets the right tally.','1 to 99, 1 as delivered'),
  S('Reference source',25,'Which signal the camera locks to. REF appears on the HDMI picture when it is locked.','SDI input, External'),
  S('Reference timing',25,'Fine adjustment of the timing.','Lines, pixels'),
  S('Headset level',25,'Volume in your headset.','50% as delivered'),
  S('Headset mic level',25,'Level of your headset microphone.','50% as delivered'),
  S('Program mix',25,'Mixes camera sound with talkback in your headset.','0% as delivered')]},
 {n:'Remote',p:25,items:[
  S('S.Bus channels',[25,26],'Links camera functions to channels of a radio remote control.','Record, iris, focus, auto focus, zoom, gain, shutter speed, white balance, audio levels, frame rate')]}
]};
const menuMC={title:'Menus',intro:'Connect a monitor to HDMI or the composite output and press MENU. Move with the reverse and forward buttons, and choose with PLAY.',tabs:[
 {n:'Camera',p:20,items:[
  S('Codec',[13,25],'Recording format. RAW keeps the most, ProRes Proxy takes the least space.','ProRes HQ, ProRes 422, ProRes LT, ProRes Proxy, RAW, RAW 3:1'),
  S('Dynamic range',26,'Film keeps up to 13 stops for grading, Video is ready to use. RAW is always Film.','Film, Video'),
  S('Frame rate',[13,26],'Frames per second, always in 1080p.','23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Time lapse interval',[26,27],'Records one frame at a set interval and makes one clip of it.','2 to 10 frames, 1 to 50 seconds, 1 to 10 minutes'),AE([22,23]),
  S('ISO',22,'Sensitivity to light. 800 is the best setting. 1600 helps in the dark but adds noise.','200, 400, 800, 1600'),
  S('Shutter angle',22,'Time each frame gets light. 180 degrees is the usual choice. For 24 frames per second under 50 Hz lights, 172.8 reduces flicker.','Up to 360 degrees'),WB(22)]},
 {n:'Audio',p:23,items:[
  S('Automatic gain control',25,'Adjusts the recording level by itself when loudness changes a lot.','On, Off'),
  S('Audio input',25,'Chooses the built-in microphones or the external input.','Camera, Inputs'),
  S('Microphone level',24,'Recording level of the built-in stereo microphones.'),
  S('Input levels',24,'Tells the camera whether a microphone or line signal is connected.','Mic, Line'),
  S('Ch 1 input',24,'Level of external channel 1.'),
  S('Ch 2 uses Ch 1 input',24,'Records channel 1 on both channels.','Yes, No'),
  S('Ch 2 input',24,'Level of external channel 2.'),
  S('Audio timecode input',25,'Reads LTC timecode from the audio input and stores it in the clips.','On, Off')]},
 {n:'Monitoring',p:27,items:[
  S('HDMI overlays',29,'Shows camera information on the HDMI picture. Off gives a clean picture.','On, Off'),
  S('HDMI meters',[33,34],'Meters on the monitor: histogram, recording time left and audio levels. Keep audio peaks around -12 dB.'),
  S('Composite output format',18,'TV standard of the composite output.','NTSC, PAL'),
  S('Dynamic range',27,'Look of the monitor picture, separate from the recording.','Film, Video'),
  S('Zebra and zebra level',28,'Draws diagonal lines over areas brighter than the level. 100% shows what is clipped.','On, Off, level'),
  S('Tally light brightness',28,'Brightness of the tally light.','Off, Low, Medium (default), High'),
  S('Frame guides',30,'Shows the edges of other picture shapes, or a thirds grid.','HDTV, 4:3, 2.35:1, 2.39:1, 2.40:1, 1.85:1, Thirds'),
  S('Guide opacity',30,'How dark the area outside the guides is.','25% to 100%')]},
 {n:'Setup',p:21,items:[
  S('Camera number',21,'Number of this camera, for productions with more than one.'),
  S('Card',10,'Formats the SD card. This erases everything on it, so copy your clips first.','HFS+ (recommended, safer if something goes wrong), exFAT (works on Mac and Windows)'),
  S('Date and time',21,'Clock for the clip names. Connecting the camera to Blackmagic Camera Setup also sets it.')]},
 {n:'Remote',p:31,items:[
  S('PWM channels',31,'Links camera functions to the four analog servo inputs.','4 channels'),
  S('S.Bus channels',32,'Links camera functions to channels of a radio remote control.','Record, iris, focus, auto focus, zoom, ISO, shutter angle, white balance, audio levels, frame rate, codec')]}
]};
const gapMS=['It gives no sizes. The scale comes from published dimensions (8.24 x 6.58 x 6.95 cm) and the shape from the square-on drawings on pages 10 to 12.',
 'Page 6 puts the power button on the right side. The drawings show it on the side with HDMI, together with the other buttons, which the manual calls the left panel.',
 'It doesn’t describe the mounting threads, and doesn’t say where the built-in microphones are. Both come from the drawings. So this guide does not point at them. The two small openings beside the tally light are not explained either.',
 'The expansion cable is described but not modelled. Page 18 has its complete wiring.',
 'Not documented, so only an indication on the model: colours, the depth of the ports, the battery slot and the vents, and the inside of the lens mount.'];
const gapMC=['It gives no sizes and shows only the button side square-on (page 14). The body looks the same as the Micro Studio Camera 4K, so the size and the other sides come from that one.',
 'The place and length of the SD card slot are measured from the perspective drawings on pages 5 and 8, so they can be a millimetre or two off.',
 'Page 7 puts the power button on the right panel. The drawings show it below the menu button, on the side with HDMI.',
 'It mentions 17 usable S.Bus channels on page 18 and 18 channels on page 32.',
 'Focus peaking is in the menu picture on page 29, but its options are not explained for this camera.',
 'It doesn’t describe the mounting threads, and doesn’t say where the built-in microphones are. So this guide does not point at them. The two small openings beside the tally light are not explained either.',
 'The expansion cable is described but not modelled. Page 18 has its complete wiring.',
 'Not documented, so only an indication on the model: colours, the depth of the ports, the battery slot and the vents, and the inside of the lens mount.'];

/* 3D model. 1 unit = 1 cm, 8.3 wide, 6.6 high, 6.95 deep, measured from the square-on drawings in the 2018 manual (pages 10 to 12). +x = lens, +z = the side with the buttons, y up, y 0 = centre of the lens, x 0 = seam between the body halves. */
function build(k,model){
 const cine=model=='mc';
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
 // positions read from the drawings: 54.7 drawing pixels per centimetre
 {const o=new T.Group;o.add(hdmi());add(L,'hdmi',sc(o,2.3),-1.02,1.7,pz)}lab(L,'HDMI',-1.59,1.7,pz+.006,-q,.24);
 {const g=new T.Group,d=(w,h,e)=>{const p=[[-w,-h*.86],[-w,h*.86],[-w+.1,h],[w-.12,h*.95],[w,h*.82],[w,-h*.82],[w-.12,-h*.95],[-w+.1,-h]];return p.map(([x,y])=>[x*e,y*e]).reverse()};g.add(k.plate(d(.53,.97,1.0),.03,st,.01));k.put(g,k.ext((()=>{const s=k.shape(d(.42,.86,1));s.holes.push(new T.Path(d(.36,.8,1).map(a=>new T.Vector2(...a))));return s})(),.34,st,.0),0,0,0);k.put(g,k.plate(d(.36,.8,1),.27,'#101a33',0),0,0,0);
  for(let c=0;c<3;c++)for(let r=0;r<5;r++){const x=(c-1)*.2,y=(2-r)*.25+(c==1?-.06:.06);k.put(g,k.ring(.066,.04,.01,gold),x,y,.27);k.put(g,k.cyl(.04,.012,'#000000',{seg:14}),x,y,.27)}
  for(const y of[1.24,-1.24]){k.put(g,k.cyl(.17,.12,st,{seg:6}),0,y,0);k.put(g,k.cyl(.085,.004,'#000000'),0,y,.12)}add(L,'exp',g,-1.0,-1.1,pz)}lab(L,'EXPANSION',-1.62,-1.1,pz+.006,-q,.19);
 // right side, seen with the lens on the left
 const j35=()=>{const g=new T.Group;g.add(k.ring(.34,.29,.05,'#17191b'),k.ring(.29,.175,.07,k.mat('#33383b',{metalness:.5,roughness:.4})),k.ring(.178,.16,.04,gold),k.cyl(.165,.006,'#000000'));return g};
 add(R,'mic',j35(),1.24,1.6,pz);
 {const o=new T.Group;o.add(k.rbox(.1,.17,.005,.045,ink));k.put(o,k.box(.02,.1,.005,ink),0,-.14,0);k.put(o,k.box(.12,.02,.005,ink),0,-.19,0);o.rotation.z=q;k.put(R,o,.62,1.6,pz+.004)}
 if(cine){const g=new T.Group;g.add(k.rbox(.44,2.66,.012,.08,pit),k.rbox(.32,2.5,.018,.05,'#17191b'),k.box(.2,2.42,.024,'#000000'));k.put(g,k.box(.09,2.3,.03,'#24282a'),.07,0,0);k.put(g,k.rbox(.5,1.45,.016,.14,'#17191b'),-.13,-.11,0);k.put(g,k.rbox(.4,1.32,.02,.1,'#000000'),-.13,-.11,0);add(R,'sd',g,1.3,-.54,pz);lab(R,'SD CARD',.62,-.76,pz+.006,q,.19)}
 else{k.put(R,k.rbox(.95,1.8,.02,.2,'#050606'),1.19,.09,pz-.004);const din=()=>{const g=new T.Group;g.add(k.ring(.27,.2,.08,st),k.ring(.2,.155,.34,st),k.cyl(.155,.02,'#57544a'),k.ring(.09,.04,.2,'#8d897a'),k.cyl(.03,.26,gold));return g};
  add(R,'sdiout',din(),1.17,.53,pz+.01);lab(R,'SDI OUT',.49,.53,pz+.006,q,.17);add(R,'sdiin',din(),1.17,-.35,pz+.01);lab(R,'SDI IN',.49,-.35,pz+.006,q,.17);
  add(R,'phones',j35(),1.24,-1.41,pz);const h=new T.Group,a=new T.Shape;a.absarc(0,0,.14,0,PI);a.absarc(0,0,.11,PI,0,true);h.add(k.ext(a,.004,ink,0));for(const s of[-.125,.125])k.put(h,k.rbox(.06,.13,.004,.02,ink),s,-.04,0);h.rotation.z=q;k.put(R,h,.66,-1.41,pz+.004)}

 /* Buttons on the slope towards the lens, and the record button on the corner above */
 for(const [id,s,p]of cine?[['play',1,162],['prev',2,217],['next',3,271],['menu','MENU',326],['power','',380]]:[['menu','MENU',162],['up','▲',217],['down','▼',271],['set','SET',326],['power','',380]]){const b=new T.Group;b.add(k.rbox(1.02,.52,.015,.07,pit));k.put(b,k.rbox(.94,.45,.09,.06,btnM,.02),0,0,.005);const z=.098;if(s>0){const t=(x,d)=>k.put(b,k.plate(d>0?[[-.06,-.08],[.09,0],[-.06,.08]]:[[.06,.08],[-.09,0],[.06,-.08]],.004,ink,0),x,0,z);t(s==3?-.02:s==2?.02:0,s==2?-1:1);if(s>1)k.put(b,k.box(.025,.16,.004,ink),s==3?.09:-.09,0,z)}else if(s)k.put(b,k.text(s,{h:s.length>1?.17:.16,color:ink}),0,0,z);else{const a=new T.Shape;a.absarc(0,0,.1,q+.5,q-.5+2*PI);a.absarc(0,0,.08,q-.5+2*PI,q+.5,true);k.put(b,k.ext(a,.004,ink,0),0,-.01,z);k.put(b,k.box(.022,.11,.004,ink),0,.075,z)}
  k.part(id,b,{press:1,zoom:8});seat(b,[2.08,Y(p),3.62],[-.68,0,-.73],[0,1,0],-.0)}
 if(cine){const b=new T.Group;k.put(b,k.rbox(1.12,.62,.32,.09,pit),0,0,-.29);k.put(b,k.rbox(1.03,.53,.07,.08,btnM,.02),0,0,.01);const d=k.cyl(.15,.004,ink);d.scale.set(1.3,.85,1);k.put(b,d,0,0,.081);k.part('rec',b,{press:1,zoom:8});seat(b,[1.2,2.72,3.62],[-.12,-.7,-.7],[0,1,-1],.0)}

 /* Front: microphones, tally strip, lens barrel, mount and release */
 {const g=k.group(null,0,0,0);for(const s of[-1,1]){const o=k.group(g,1.83,2.9,s*1.45);o.rotation.x=-1.15;o.rotation.order='YXZ';o.rotation.set(-1.0,q,0);o.add(k.rbox(.22,.09,.02,.04,'#000000'));k.put(o,k.frame(.27,.13,.012,.02,.05,'#1d2022'),0,0,0)}}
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
 // underside: label recess and the cover over the USB port
 {const b=k.face(null,'bottom',-1.31,-3.275,0),s=b.localToWorld(V(0,1,0)).z>0?1:-1;k.put(b,k.frame(1.13,2.94,.006,.02,.15,'#24282a'),0,0,0);const g=new T.Group;g.add(k.rbox(.92,1.68,.015,.12,pit));k.put(g,k.rbox(.86,1.6,.09,.11,'#101214',.02),0,0,0);const i=k.group(g,0,0,.092);i.add(k.box(.025,.5,.004,ink));k.put(i,k.plate([[-.06,0],[.06,0],[0,.11]],.004,ink,0),0,.25,0);k.put(i,k.cyl(.055,.004,ink),0,-.27,0);for(const [e,y]of[[-1,-.1],[1,.03]]){const l=k.box(.16,.025,.004,ink);l.rotation.z=e*.75;k.put(i,l,e*.06,y,0);k.put(i,e<0?k.cyl(.04,.004,ink):k.box(.07,.07,.004,ink),e*.125,y+.1,0)}k.part('usb',k.put(b,g,.14,.66*s,0),{zoom:9})}

 /* Battery slot, open at the top */
 {const o=R0.filter((p,i)=>!(p[1]>3.2&&Math.abs(p[0])<=2.06)),i0=o.findIndex(p=>p[0]>0),pts=[...o.slice(i0),...o.slice(0,i0)],hole=[[-2.0,3.24],[-2.0,-2.4],[-1.94,-2.46],[1.94,-2.46],[2.0,-2.4],[2.0,3.24]],f=k.face(null,'front',-2.04);
  k.put(f,k.ext(k.shape([...pts,...hole]),.5,body,0),0,0,0);k.put(f,k.box(4.05,5.75,.02,k.mat('#08090a',{roughness:.6})),0,.4,-.01);const g=k.group(f,0,0,.012);
  for(const s of[-1,1]){k.put(g,k.rbox(.1,2.7,.06,.04,'#17191b'),s*1.3,1.5,0);k.put(g,k.rbox(.09,1.4,.06,.04,'#17191b'),s*1.4,-1.75,0);for(const [y,h]of[[2.55,.72],[.0,.5],[-2.1,.5]])k.put(g,k.rbox(.4,h,.2,.05,'#0d0e0f'),s*1.82,y,0)}
  k.put(g,k.rbox(.46,.46,.03,.06,pit),0,2.73,0);k.put(g,k.box(.36,.2,.06,'#24282a'),0,2.64,.01);k.put(g,k.plate([[-.26,.22],[.26,.22],[0,-.24]].reverse(),.004,'#24282a',0),0,.4,.0);
  for(const x of[-.08,.13])k.put(g,k.box(.05,.5,.22,gold),x,-2.18,0);for(const x of[.64,1.08]){k.put(g,k.box(.2,.62,.05,gold),x,-2.08,0);k.put(g,k.box(.16,.2,.2,gold),x,-1.95,0);k.put(g,k.box(.12,.14,.02,'#000000'),x,-2.16,.05)}
  for(const [x,y]of[[-2.57,2.84],[2.57,2.84],[-2.57,-2.82],[2.57,-2.82]])k.put(f,dscrew(.27),x,y,.5);k.part('batt',g,{zoom:14,n:[0,0,1]})}
}
const doc='https://documents.blackmagicdesign.com/UserManuals/',man={url:doc+'BlackmagicStudioCameraManual.pdf',name:'Blackmagic Studio Cameras manual',date:'September 2018',size:'41 MB',offset:0},manC={url:doc+'BlackmagicCinemaCamerasManual.pdf',name:'Blackmagic Compact Cameras manual',date:'May 2018',size:'29 MB',offset:0};
const dim={n:'Published dimensions of the Micro Studio Camera 4K (scale of the 3D model only)',url:'https://www.manua.ls/blackmagic-design/micro-studio-camera-4k/specifications'};
/* Search by task: every step comes from the manual page in p. ms = Studio Cameras manual, mc = Compact Cameras manual. */
const tasks=[
 {n:'Change the gain',say:'lower gain, raise gain, sensitivity, too dark, noise, versterking, lichtgevoeligheid',steps:['Connect a monitor to HDMI and press MENU.','Go to Gain on the Camera page.','Choose a value from -12 dB to +12 dB, in steps of 6 dB, and press SET. 0 dB is the normal setting.'],c:['menu','up','down','set'],go:'Gain',p:[19],m:['ms']},
 {n:'Change the ISO',say:'gain, sensitivity, brighter, darker, too dark, noise, lichtgevoeligheid, lower gain, raise gain',steps:['Connect a monitor and press MENU.','Go to ISO on the Camera page and press PLAY.','Choose a value with the reverse and forward buttons and press PLAY.','800 is the best setting. 1600 suits low light but can show noise. 400 or 200 suits bright light.'],c:['menu','play','prev','next'],go:'ISO',p:[21,22],m:['mc']},
 {n:'Set the exposure automatically',say:'auto exposure, iris, shutter, too bright, too dark, belichting',steps:['Press MENU and go to Auto exposure on the Camera page.','Choose what the camera may change: the iris, the shutter, or both.','Choose Manual trigger to set them yourself.'],c:['menu','set'],go:'Auto exposure',p:[20],m:['ms']},
 {n:'Change the iris by hand',say:'aperture, exposure, too bright, too dark, diafragma, belichting',steps:['Press the forward or reverse button. The lens must support electronic control.'],c:['prev','next'],p:[35],m:['mc']},
 {n:'Change the white balance',say:'colours look wrong, colour temperature, witbalans',steps:['Press MENU and go to White balance on the Camera page.','Choose one of the 18 presets and press SET.'],c:['menu','set'],go:'White balance',p:[19,20],m:['ms']},
 {n:'Record a clip',say:'start recording, opnemen, film',steps:['Press the record button.','Press it again to stop.'],c:['rec'],p:[12],m:['mc']},
 {n:'Format the SD card',say:'erase, wissen, kaart formatteren',steps:['Press MENU, go to Setup with the forward button and choose Card with PLAY.','Choose HFS+ or exFAT.','Choose yes to go on, or Cancel to stop.','Wait until the screen says Complete. Do not take the card out before that.','Press MENU to go back.'],c:['menu','play','next','sd'],go:'Card',p:[10],m:['mc']},
 {n:'Choose the recording format',say:'raw, prores, codec, opnameformaat',steps:['Press MENU and open the Camera page.','Select Codec and press PLAY.','Choose with the forward and reverse buttons and press PLAY.'],c:['menu','play','prev','next'],go:'Codec',p:[13],m:['mc']},
 {n:'Give a clean picture on HDMI',say:'clean feed, no overlays, hide text, schoon beeld',steps:['Press MENU and open the Monitoring page.','Set HDMI overlays to off.'],c:['menu','hdmi'],go:'HDMI overlays',p:[22,23],m:['ms']},
 {n:'Give a clean picture on HDMI',say:'clean feed, no overlays, hide text, schoon beeld',steps:['Press MENU and go to HDMI overlays.','Choose off with the reverse and forward buttons and press PLAY.'],c:['menu','play','hdmi'],go:'HDMI overlays',p:[29],m:['mc']},
 {n:'Make the tally light work with an ATEM switcher',say:'camera number, camera id, red light, tally werkt niet',steps:['Press MENU and open the Setup page.','Set Camera number to the right number, from 1 to 99.'],c:['menu','tally','sdiin'],go:'Camera number',p:[24],m:['ms']},
 {n:'Turn the camera on or off',say:'power, start up, aanzetten, uitzetten',steps:['Press the power button. The tally light turns white.','Hold the power button to switch the camera off.'],c:['power','tally'],p:[6],m:['ms']},
 {n:'Turn the camera on or off',say:'power, start up, aanzetten, uitzetten',steps:['Press the power button. The camera also starts by itself when external power is connected.','Hold the power button to switch the camera off.'],c:['power'],p:[6,7],m:['mc']},
 {n:'Update the camera software',say:'firmware, usb, bijwerken',steps:['Install the latest Blackmagic Camera Setup software on your computer.','Connect the USB port under the camera to the computer.','Start Blackmagic Camera Setup and follow the steps on the screen.'],c:['usb'],p:[33],m:['ms']},
 {n:'Update the camera software',say:'firmware, usb, bijwerken',steps:['Install the latest Blackmagic Camera Setup software on your computer.','Connect the USB port under the camera to the computer.','Start Blackmagic Camera Setup and follow the steps on the screen.'],c:['usb'],p:[16,59],m:['mc']}
];

Guide(BMLive({
 title:'Blackmagic Micro Studio Camera 4K (first version)',maker:'Blackmagic Design',intro:'Every button, connector and menu setting, explained from the official manual.',example:'expansion',
 manual:man,sources:[dim],
 models:[{id:'ms',n:'Micro Studio Camera 4K',over:{menus:menuMS,gaps:gapMS}},{id:'mc',n:'Micro Cinema Camera',over:{title:'Blackmagic Micro Cinema Camera',manual:manC,menus:menuMC,gaps:gapMC,sources:[{n:'Blackmagic Studio Cameras manual, pages 10 to 12 (body shape only)',url:man.url},dim]}}],
 dist:17,center:[.8,0,0],floor:-3.3,
 views:{left:{n:'Button side',az:30,el:14},right:{n:'Right side',az:160,el:12},lens:{n:'Lens',az:68,el:12},back:{n:'Battery',az:-70,el:14},top:{n:'From above',az:25,el:58},under:{n:'Underside',az:25,el:-50}},
 groups:[{id:'buttons',n:'Buttons',zoom:9},{id:'left',n:'Left connectors',zoom:9},{id:'right',n:'Right side',zoom:9},{id:'body',n:'Body and lens',zoom:14}],
 controls,tasks,menus:menuMS,gaps:gapMS,build
},{base:'ms',mc:'mc',try:{play:['Press to select or confirm','ok'],prev:['Press','up'],next:['Press','down']}}));
}
