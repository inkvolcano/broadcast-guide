/* Blackmagic Cinema Camera (2012, 2.5K) and Production Camera 4K.
   Source: Blackmagic Design "Operation Manual Blackmagic Cameras", June 2016. Printed page numbers equal PDF page numbers. */
{
const C=(id,n,g,p,what,o={})=>({id,n,g,p:[p].flat(),what,...o});
const CC=['cc','ccpl'],PC=['pc','pcpl'],EF=['cc','pc'],PL=['ccpl','pcpl'];
const controls=[
 C('screen','Touchscreen','back',[23,33,35,37],'Shows the picture with a status strip along the top. You also set the camera here: tap or slide the icons and arrows.',{pos:[['Tap once','Opens the slate for clip notes'],['Double tap','Zooms in to check focus, and again to zoom out'],['Swipe up from the bottom','Shows the meters'],['Swipe down','Hides the meters']],use:'A flashing red icon means frames were dropped. The battery turns red below 25%.',k:'display lcd monitor touch meters histogram'}),
 C('iris','Iris button','back',[34,35],'Sets the lens iris for you, once.',{label:'IRIS',m:EF,pos:[['Video dynamic range','Sets an average exposure'],['Film dynamic range','Exposes for the brightest highlight']],use:'Fine-tune with the forward and reverse buttons.',k:'aperture exposure brightness'}),
 C('iris','Iris button','back',[34,35],'Sets the lens iris on cameras with an EF mount. The PL mount has no electronic lens control, so set the iris on the lens.',{label:'IRIS',m:PL,k:'aperture exposure'}),
 C('focus','Focus button','back',35,'Focuses the lens, or marks the sharp parts of the picture in green.',{label:'FOCUS',m:EF,pos:[['Press once','Auto focus, with a compatible lens'],['Press twice quickly','Focus peaking'],['Press once with a manual lens','Focus peaking']],k:'sharp autofocus peaking'}),
 C('focus','Focus button','back',35,'Marks the sharp parts of the picture in green, so you can check your focus.',{label:'FOCUS',m:PL,pos:[['Press once','Focus peaking']],k:'sharp peaking'}),
 C('record','Record button on the back','back',8,'Starts and stops recording to the SSD. It does the same as the REC button on the front.',{pos:[['Press','Start'],['Press again','Stop']],k:'rec'}),
 C('prev','Reverse button','back',[10,34],'Skips back through clips.',{m:PL,pos:[['Press once','Start of this clip'],['Press twice','Start of the previous clip'],['Hold','Fast reverse']]}),
 C('prev','Reverse button','back',[10,34],'Skips back through clips. While filming it adjusts the lens iris by hand.',{m:EF,pos:[['Press once','Start of this clip'],['Press twice','Start of the previous clip'],['Hold','Fast reverse']],k:'iris aperture'}),
 C('stop','Stop button','back',10,'Belongs to the transport buttons that control playback.'),
 C('play','Play button','back',10,'Plays the clip you just recorded, on the screen and over SDI. Playback stops at the end of the clip.'),
 C('next','Forward button','back',[10,34],'Skips to the start of the next clip.',{m:PL,pos:[['Press','Next clip'],['Hold','Fast forward']]}),
 C('next','Forward button','back',[10,34],'Skips to the start of the next clip. While filming it adjusts the lens iris by hand.',{m:EF,pos:[['Press','Next clip'],['Hold','Fast forward']],k:'iris aperture'}),
 C('menu','Menu button','back',[8,23],'Opens the dashboard.',{label:'MENU',pos:[['Press','Dashboard. Press again to leave it'],['Hold','Straight to the settings']]}),
 C('power','Power button','back',[6,7],'Turns the camera on and off.',{pos:[['Press','On'],['Hold','Off']]}),
 C('shield','Sun shield slots','back',58,'Hold the locking tabs of the supplied sun shield. Line up the tabs and push the shield gently into the camera.',{use:'To remove it, pull the top out in the middle, or press both side tabs outwards.',warn:'Do not pull it out one side at a time. That can damage the tabs.',k:'hood sunshade'}),
 C('rec','Record button','front',8,'Starts and stops recording to the SSD.',{label:'REC',pos:[['Press','Start'],['Press again','Stop']],k:'record'}),
 C('mount','EF lens mount','front',[5,34],'Takes EF lenses. Line up the dot on the lens with the dot on the mount and turn the lens clockwise until it locks.',{m:EF,use:'The camera controls iris and focus of compatible lenses. A lens stabilizer runs all the time on external power, but only while recording on battery.',warn:'Turn the camera off before you change lenses. Keep the dust cap on when no lens is attached.'}),
 C('lensrel','Lens release button','front',5,'Hold it down while you turn the lens counterclockwise to take it off. The dot must reach 12 o’clock.',{m:EF}),
 C('plmount','PL lens mount','front',[5,34,60],'Takes PL lenses. Fit one of the four notches of the lens over the pin in the mount, then tighten the locking ring.',{m:PL,use:'You set iris and focus on the lens itself. Thin shims behind the mount adjust the distance to the sensor. A 0.50 mm shim is fitted.',warn:'Turn the camera off before you change lenses. Keep the dust cap on when no lens is attached.'}),
 C('plring','PL locking ring','front',5,'Holds the lens.',{m:PL,pos:[['Clockwise','Tightens'],['Counterclockwise until it stops','Releases the lens']]}),
 C('lanc','LANC remote port','ports',21,'Connects a remote control to start and stop recording and adjust iris and focus.',{label:'REMOTE',spec:[['Connector','2.5 mm stereo jack'],['Protocol','LANC']],use:'Iris and focus work on EF models with a compatible lens.'}),
 C('phones','Headphone jack','ports',[21,27],'Lets you listen while recording and during playback.',{spec:[['Connector','3.5 mm stereo']]}),
 C('audio1','Audio input 1','ports',[21,27],'Takes a microphone or line signal for channel 1. It replaces the built-in microphone.',{label:'AUDIO IN 1',spec:[['Connector','1/4 inch TRS']],warn:'Choose Mic or Line in the Audio settings to match. If the sound stays too loud, the camera switches to line level by itself.',k:'microphone xlr jack'}),
 C('audio2','Audio input 2','ports',[21,27],'Takes a microphone or line signal for channel 2.',{label:'AUDIO IN 2',spec:[['Connector','1/4 inch TRS']],use:'With one signal only, set Ch 2 uses Ch 1 Input to Yes.',k:'microphone xlr jack'}),
 C('sdi','SDI output','ports',[9,21,48],'Sends the picture to a monitor, recorder or switcher.',{label:'SDI OUT',m:CC,spec:[['Connector','BNC, 3G-SDI'],['Signal','10 bit 4:2:2, uncompressed']],use:'Record in 25 fps with SDI Overlays off and the output is 1080i50. In 29.97 fps it is 1080i59.94. Most HD switchers need this.'}),
 C('sdi','SDI output','ports',[21,31,48],'Sends the picture to a monitor, recorder or switcher, in HD or 4K.',{label:'SDI OUT',m:PC,spec:[['Connector','BNC, 6G-SDI'],['Signal','10 bit, uncompressed, HD or Ultra HD']],use:'Choose HD or 4K with SDI Mode in the Display settings.'}),
 C('tb','Thunderbolt port','ports',21,'Connects to a computer for scopes and colour work.',{m:CC,spec:[['Signal','10 bit uncompressed HD 1080p']]}),
 C('tb','Thunderbolt port','ports',21,'Connects to a computer for scopes and colour work.',{m:PC,spec:[['Signal','Same as SDI: 10 bit uncompressed HD 1080p or Ultra HD']]}),
 C('dc','Power input','ports',[6,21],'Powers the camera and charges the battery inside it.',{label:'POWER 12V - 30V',spec:[['Voltage','12 to 30 V']],use:'You can keep filming while it charges. The camera switches between battery and external power without a break.',k:'battery charge adapter'}),
 C('ssddoor','SSD door','ssd',7,'Covers the SSD slot and the USB port.',{label:'SSD'}),
 C('ssd','SSD slot','ssd',[7,11],'Holds the drive the camera records to.',{spec:[['Drive','2.5 inch SSD, 9.5 mm'],['Format','HFS+ or exFAT']],use:'Insert it with the gold contacts towards the camera until it presses into place, then close the door. The screen shows a moving dot while the drive is checked, then Ready.',warn:'Not every SSD is fast enough. Use one from the list on pages 11 to 13. Thinner drives on that list need a spacer.',k:'disk drive media card storage'}),
 C('usb','USB port','ssd',[6,21,53],'Connects to a computer to update the camera software. Opening Blackmagic Camera Setup also sets the camera’s clock.',{spec:[['Connector','Mini USB 2.0']],use:'A powered USB connection also charges the battery, more slowly than the adapter.'}),
 C('strap','Strap hooks','top',58,'Hold the supplied carry strap. Loop the end of the strap through the metal hook and secure it with the clasp.'),
 C('tripod','Tripod thread and pin hole','under',59,'Fix the camera to a tripod or to the optional camera handles.',{spec:[['Thread','1/4 inch']],use:'The guide pin of the handles goes into the hole beside the thread.',k:'mount screw handles'}),
 C('fan','Fan panel','under',62,'Holds the cooling fan. Air should flow gently from the holes when the camera is on.',{label:'FAN',use:'If the fan stops or sounds strange, turn the camera off and order a new one. Four screws hold the panel. The steps are on page 62.',warn:'Do not pull on the wires that go into the camera.'})
];
const S=(n,p,what,opts,m)=>({n,what,opts,p:[p].flat(),...(m?{m}:{})});
const menus={title:'Menus',intro:'Press MENU for the dashboard and tap an icon. Tap the arrows to change a setting. Hold MENU to go straight to Settings.',tabs:[
 {n:'Dashboard',p:23,items:[
  S('Metadata',[23,37],'Opens the slate, where you type notes that are saved with your clips, such as scene, shot and take. The numbers can go up by themselves.'),
  S('Settings',23,'Opens the settings pages described in the next tabs.'),
  S('Format Disk',[14,23],'Prepares an SSD for recording. You confirm with “Yes, format my disk”, or cancel.','HFS+ (recommended, safer if something goes wrong), exFAT (works on Mac and Windows)'),
  S('Focus Peaking',[23,34],'Puts a green edge around the sharpest parts of the picture. It is not recorded.'),
  S('Meters',[33,34],'Shows the histogram, the recording time left and the audio levels. Keep audio peaks around -12 dB.'),
  S('Frame Guides',23,'Shows or hides the frame guides you chose under Display.')]},
 {n:'Camera',p:23,items:[
  S('Camera ID',[23,30],'Name of this camera. It becomes part of the file name of every clip.'),
  S('Date and time',24,'Clock for the clip names, in 24 hour format.'),
  S('ISO',24,'Sensitivity to light. 800 is the best setting. 1600 helps in the dark but adds noise. 400 suits bright scenes.','400, 800, 1600',CC),
  S('ISO',24,'Sensitivity to light. 400 is the best setting. 800 helps in the dark but adds noise. 200 suits bright scenes.','200, 400, 800',PC),
  S('White balance',24,'Matches the colour of the light. Low numbers suit lamps, 5000 to 5600K suits a clear sunny day.','18 presets from 2500K to 8000K'),
  S('Shutter angle',25,'Time each frame gets light. 180 degrees is the usual choice. For 24 frames per second under 50 Hz lights, 172.8 reduces flicker.','Up to 360 degrees')]},
 {n:'Audio',p:26,items:[
  S('Microphone input',26,'Recording level of the built-in mono microphone.'),
  S('Ch 1 and Ch 2 input levels',26,'Tells the camera whether a microphone or line signal is connected.','Mic, Line'),
  S('Ch 1 input',27,'Level of external channel 1.'),
  S('Ch 2 uses Ch 1 input',27,'Records channel 1 on both channels.','Yes, No'),
  S('Ch 2 input',27,'Level of external channel 2.'),
  S('Headphone or speaker volume',27,'Sets the headphones when they are connected, otherwise the speaker. The speaker only works during playback.')]},
 {n:'Recording',p:28,items:[
  S('Recording format',[8,28],'RAW keeps the most, ProRes Proxy takes the least space.','2.5K RAW, ProRes HQ, ProRes 422, ProRes LT, ProRes Proxy, DNxHD',CC),
  S('Codec',[8,28],'RAW keeps the most, ProRes Proxy takes the least space.','RAW, ProRes HQ, ProRes 422, ProRes LT, ProRes Proxy',PC),
  S('Resolution',28,'Picture size of the recording. The choices depend on the codec.','4K, Ultra HD, HD',PC),
  S('Dynamic range',[28,29],'Film keeps up to 13 stops for grading, Video is ready to use. RAW is always Film.','Film, Video',CC),
  S('Dynamic range',[28,29],'Film keeps up to 12 stops for grading, Video is ready to use. RAW is always Film.','Film, Video',PC),
  S('Frame rate',[9,29],'Frames per second.','23.98, 24, 25, 29.97, 30'),
  S('Time lapse interval',29,'Records one frame at a set interval and makes one clip of it.','Off, 2 to 10 frames, 1 to 50 seconds, 1 to 10 minutes')]},
 {n:'Display',p:30,items:[
  S('Dynamic range',30,'Look of the picture on the screen, separate from the recording.','Film, Video'),
  S('Brightness',31,'Brightness of the screen.'),
  S('Zebra',31,'Draws diagonal lines over areas brighter than the zebra level.','On, Off'),
  S('Zebra level',31,'Brightness where the lines start. 100% shows what is clipped.'),
  S('SDI mode',31,'Switches the SDI output between 4K and HD.','4K, HD',PC),
  S('Frame guides',32,'Shows the edges of other picture shapes, or a thirds grid.','HDTV, 4:3, 2.35:1, 2.39:1, 2.40:1, 1.85:1, Thirds'),
  S('Guide opacity',33,'How dark the area outside the guides is.','25% to 100%'),
  S('LCD overlay',32,'Shows the frame guides on the screen, separately from SDI.','On, Off'),
  S('SDI overlay',[31,32],'What appears on the SDI picture. Off gives a clean picture.','All, Status, Guides, Off')]}
]};
const tasks=[
 {n:'Record a clip',say:'start recording, opnemen, film',steps:['Press REC on the front, or the record button under the screen.','Press it again to stop.'],c:['rec','record'],p:[8]},
 {n:'Format an SSD',say:'erase the disk, schijf formatteren, ssd wissen',steps:['Press MENU to open the dashboard.','Tap Format Disk.','Choose HFS+ or exFAT.','Tap “Yes, format my disk” to go on, or Cancel to stop.'],c:['menu','ssd'],p:[14]},
 {n:'Put in an SSD',say:'insert disk, schijf plaatsen',steps:['Open the SSD door.','Point the gold contacts towards the camera and push the SSD in until it presses into place.','Close the door.','Turn the camera on and wait until the screen says Ready.'],c:['ssddoor','ssd'],p:[7]},
 {n:'Choose the recording format',say:'raw, prores, codec, opnameformaat',steps:['Press MENU and choose Settings.','Open the Recording page and tap the arrows until you see the format you want.','Press MENU twice to leave the menu.'],c:['menu'],p:[8]},
 {n:'Set the exposure automatically',say:'iris, aperture, too bright, too dark, diafragma, belichting',steps:['Press IRIS once.','Fine-tune the iris with the forward or reverse button.'],c:['iris','next','prev'],p:[34],m:EF},
 {n:'Check the focus',say:'sharp, blurry, scherp, scherpstellen, zoom in',steps:['Press FOCUS twice quickly to show a green edge around what is sharp. With a manual lens, press it once.','Double tap the screen to zoom in, and double tap again to zoom out.'],c:['focus','screen'],p:[35]},
 {n:'Give a clean picture on SDI',say:'clean feed, no overlays, hide text, schoon beeld',steps:['Press MENU, choose Settings and open the Display page.','Set SDI Overlay to Off.'],c:['sdi'],go:'SDI overlay',p:[30,32,48]},
 {n:'Play back a clip',say:'watch the recording, afspelen, terugkijken',steps:['Press play.','Hold forward or reverse to go through the clip faster.'],c:['play','next','prev'],p:[10]},
 {n:'Enter clip notes on the slate',say:'metadata, scene, take, klapper',steps:['Tap the screen once.','Tap the text you want to change and type on the keyboard. Then save.','Tap the auto-increment icon next to scene, shot or take if the number should go up by itself.'],c:['screen'],p:[37]},
 {n:'Update the camera software',say:'firmware, usb, bijwerken',steps:['Install the latest Blackmagic Camera Setup software on your computer.','Open the SSD door and connect the USB port to the computer.','Start Blackmagic Camera Setup and follow the steps on the screen.'],c:['usb'],p:[53]}
];

/* 3D model. 1 unit = 15 mm. Published size 166.2 x 126.49 x 113.51 mm.
   Front, back and both sides are measured from the square-on drawings in Blackmagic's spec sheet (0.3795 mm per pixel) and from pages 35 and 60 of the manual.
   Seen from the back: x right, y up, z towards you. The lens points to -z. The back leans 8 degrees. */
let door;
function build(k,id){
 const T=k.T,PI=Math.PI,q=PI/2,U=1/15,pl=/pl/.test(id),pc=/^pc/.test(id),V=(x=0,y=0,z=0)=>new T.Vector3(x*U,y*U,z*U),lerp=(a,b,t)=>a+(b-a)*t,TILT=Math.atan(.14);
 const two={side:T.DoubleSide,shadowSide:T.DoubleSide},alu=k.mat('#8b9093',{metalness:.5,roughness:.42}),black=k.mat('#0b0c0d',{roughness:.62,metalness:.05}),pitM=k.mat('#0a0b0c',{roughness:.8});for(const m of[alu,black,pitM])Object.assign(m,two);
 const st=k.mat('#c2c7c9',{metalness:.85,roughness:.26}),gold=k.mat('#c39a3c',{metalness:.8,roughness:.3}),ink='#1b1e20',lite='#e3e7e8',dark='#050606';
 const R=(w,h,d,r,m,b=.2)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),B=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),Cy=(r,h,m,o)=>k.cyl(r*U,h*U,m,o&&{...o,...(o.top!=null?{top:o.top*U}:{})}),Ri=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),P=(f,o,x=0,y=0,z=0)=>k.put(f,o,x*U,y*U,z*U),G=(p,x=0,y=0,z=0)=>k.group(p,x*U,y*U,z*U),Tx=(s,h,c)=>k.text(s,{h:h*U,color:c}),Pl=(pts,d,m)=>k.plate(pts.map(([x,y])=>[x*U,y*U]),d*U,m,0);
 const HW=83.1,TOP=62,BOT=-61.4,CR=20.8,ZF=-.8,CH=1.3,zr=y=>55.4-.14*y;
 const mesh=(v,ix,m,par,n)=>{if(n)for(let i=0;i<ix.length;i+=3){const[a,b,c]=[ix[i],ix[i+1],ix[i+2]],w=v[b].clone().sub(v[a]).cross(v[c].clone().sub(v[a]));if(w.x*(n[3*a]+n[3*b]+n[3*c])+w.y*(n[3*a+1]+n[3*b+1]+n[3*c+1])+w.z*(n[3*a+2]+n[3*b+2]+n[3*c+2])<0){ix[i+1]=c;ix[i+2]=b}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.flatMap(p=>[p.x,p.y,p.z]),3));g.setIndex(ix);if(n)g.setAttribute('normal',new T.Float32BufferAttribute(n,3));else g.computeVertexNormals();const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;par.add(o);return o};
 /* skin position on a side for height y */
 const cx=HW-CR,cy1=TOP-CR,cy0=BOT+CR,skin=y=>{const d=y>cy1?y-cy1:y<cy0?y-cy0:0;return cx+Math.sqrt(Math.max(0,CR*CR-d*d))},nrm=y=>{const d=y>cy1?y-cy1:y<cy0?y-cy0:0;return Math.asin(Math.max(-1,Math.min(1,d/CR)))};
 const rnd=(d,r)=>d>=r?0:r-Math.sqrt(Math.max(0,r*r-(r-d)**2)),sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 const H={'-1':{y1:55.1,y0:-53.6,a:y=>4.2+rnd(Math.min(55.1-y,y+53.6),4.5),b:y=>50.7-.145*y-rnd(Math.min(55.1-y,y+53.6),4.5)},
  '1':{y1:43,y0:-42.2,a:y=>5.3+rnd(Math.min(43-y,y+42.2),4.5),b:y=>46.7-.134*y-rnd(Math.min(43-y,y+42.2),4.5)+4.6*sm((19.7-y)/4.5)*sm((y+21)/4.5)}};
 /* one half of the outline, from top centre to bottom centre; s = side */
 const ysOf=h=>{const a=[];for(let i=0;i<=26;i++)a.push(cy1+CR*Math.sin(q*(1-i/26)),cy0-CR*Math.sin(q*i/26));if(h)for(const[y,d]of[[h.y1,-1],[h.y0,1]])for(let i=0;i<=8;i++)a.push(y+d*4.5*(1-Math.cos(q*i/8)));for(let y=cy0;y<=cy1;y+=1.5)a.push(y);return[...new Set(a.map(v=>+v.toFixed(4)))].filter(y=>y<=TOP&&y>=BOT).sort((a,b)=>b-a)};
 const shell=new T.Group;k.scene.add(shell);
 for(const s of[-1,1]){const h=H[s],cols=[];const col=(x,y,ny,open)=>{const f=ZF+CH,r=zr(y)-CH,m=(f+r)/2;cols.push({x:s*x,y,nx:s*Math.cos(ny),ny:Math.sin(ny),z:[f,open?h.a(y):m,open?h.b(y):m,r]})};
  for(let i=0;i<=6;i++)col(cx*i/6,TOP,q);for(const y of ysOf(h)){const o=y<=h.y1&&y>=h.y0,e=Math.abs(y-h.y1)<1e-3||Math.abs(y-h.y0)<1e-3;if(e&&Math.abs(y-h.y1)<1e-3)col(skin(y),y,nrm(y),0);col(skin(y),y,nrm(y),o);if(e&&Math.abs(y-h.y0)<1e-3)col(skin(y),y,nrm(y),0)}for(let i=6;i>=0;i--)col(cx*i/6,BOT,-q);
  for(const[a,b]of[[0,1],[2,3]]){const v=[],n=[],ix=[];cols.forEach(c=>{for(const z of[c.z[a],c.z[b]]){v.push(V(c.x,c.y,z));n.push(c.nx,c.ny,0)}});for(let i=0;i<cols.length-1;i++)ix.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);mesh(v,ix,alu,shell,n)}
  /* bevelled front and rear edges */
  for(const rear of[0,1]){const v=[],n=[],ix=[];cols.forEach(c=>{const z=rear?zr(c.y):ZF,d=rear?-CH:CH;v.push(V(c.x,c.y,z+d),V(c.x-c.nx*CH,c.y-c.ny*CH,z));for(let i=0;i<2;i++)n.push(c.nx*.7,c.ny*.7,rear?.7:-.7)});for(let i=0;i<cols.length-1;i++)ix.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);mesh(v,ix,alu,shell,n)}
  /* walls and floor of the opening */
  const dep=s<0?75.8:64,ys=ysOf(h).filter(y=>y<=h.y1&&y>=h.y0),L=[...ys.map(y=>[y,h.a(y)]),...ys.slice().reverse().map(y=>[y,h.b(y)])];L.push(L[0]);const v=[],ix=[];L.forEach(([y,z])=>v.push(V(s*skin(y),y,z),V(s*dep,y,z)));for(let i=0;i<L.length-1;i++)ix.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);mesh(v,ix,pitM,shell);
  const sh=new T.Shape(L.slice(0,-1).map(([y,z])=>new T.Vector2(z*U,y*U))),hole=s<0?[[4.4,-4.1],[24.3,-4.1],[24.3,-24.5],[4.4,-24.5]]:[[22.8,36.7],[35.5,36.7],[35.5,-37.8],[22.8,-37.8]];sh.holes.push(new T.Path(hole.map(([z,y])=>new T.Vector2(z*U,y*U))));const fl=new T.Mesh(new T.ShapeGeometry(sh),pitM);fl.rotation.y=-q;fl.position.x=s*dep*U;fl.receiveShadow=true;shell.add(fl);
  const hv=[],hi=[];[...hole,hole[0]].forEach(([z,y])=>hv.push(V(s*dep,y,z),V(s*(dep-(s<0?12:16)),y,z)));for(let i=0;i<4;i++)hi.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);mesh(hv,hi,pitM,shell);{const w=hole[2][0]-hole[0][0],e=hole[0][1]-hole[2][1];const o=B(.2,e,w,dark);P(shell,o,s*(dep-(s<0?12:16)),(hole[0][1]+hole[2][1])/2,(hole[0][0]+hole[2][0])/2)}}
 /* front and rear faces */
 for(const rear of[0,1]){const s=new T.Shape,a=cx-0,r=CR-CH;s.absarc(a*U,cy1*U,r*U,0,q);s.absarc(-a*U,cy1*U,r*U,q,PI);s.absarc(-a*U,cy0*U,r*U,PI,PI+q);s.absarc(a*U,cy0*U,r*U,PI+q,2*PI);const g=new T.ShapeGeometry(s,20),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,rear?zr(p.getY(i)/U)*U:ZF*U);g.computeVertexNormals();const o=new T.Mesh(g,alu);o.castShadow=o.receiveShadow=true;shell.add(o)}
 const FR=k.face(null,'right'),BK=k.face(null,'left');BK.rotation.x=-TILT;BK.position.z=55.3*U;
 P(FR,R(156.2,115,1.6,15.6,black,.5),0,.2,-ZF-.1);
 const FZ=-ZF+1.5;
 /* back */
 P(BK,R(156.2,115.2,5.3,16.4,black,2),0,-.2,0);P(BK,k.frame(152.4*U,111.4*U,.12*U,.35*U,14.6*U,'#24282a'),0,-.2,5.2);
 const Z=5.3,btn=(s=9.8,m='#121415')=>{const g=new T.Group;g.add(R(s+.9,s+.9,.15,1.8,dark,0));P(g,R(s,s,1.1,1.4,m,.35));return g};
 P(BK,R(115.8,72.9,.2,3,dark,0),.4,4.55,Z-.05);P(BK,k.frame(115.8*U,72.9*U,.35*U,.5*U,3*U,'#24282a'),.4,4.55,Z);
 const hud=(g,w,h)=>{const t=(s,x,y,z,c='#dfe4e6',a='center')=>{g.font=`500 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x*w,y*h)};
  if(pc){g.fillStyle='#151b20';g.fillRect(0,0,w,h);const I=[['Metadata',0],['Settings',1],['Format Disk',2],['Focus Peaking',3],['Meters',4],['Frame Guides',5]];g.lineWidth=5;for(const[n,i]of I){const x=(.225+(i%3)*.275)*w,y=(i<3?.23:.68)*h,r=.062*w;g.fillStyle='#1d262c';g.strokeStyle='#29313a';g.beginPath();g.rect(x-r,y-r,2*r,2*r);g.fill();g.strokeStyle='#25b6cc';g.beginPath();
    if(i==0){g.rect(x-34,y-8,68,40);g.moveTo(x-34,y-22);g.lineTo(x+34,y-30);g.moveTo(x-34,y-8);g.lineTo(x+34,y-8)}if(i==1)for(const[d,o]of[[-24,14],[0,-14],[24,8]]){g.moveTo(x-34,y+d);g.lineTo(x+34,y+d);g.moveTo(x+o+7,y+d);g.arc(x+o,y+d,7,0,7)}if(i==2){g.rect(x-26,y-34,52,68);g.moveTo(x+14,y);g.arc(x,y,14,0,5.4)}
    if(i==3){for(const a of[-1,1])for(const b of[-1,1]){g.moveTo(x+a*34,y+b*18);g.lineTo(x+a*34,y+b*34);g.lineTo(x+a*18,y+b*34)}g.moveTo(x+8,y-10);g.arc(x,y-10,9,0,7);g.moveTo(x-18,y+22);g.quadraticCurveTo(x,y-10,x+18,y+22)}if(i==4){g.moveTo(x-34,y);g.lineTo(x-14,y-30);g.lineTo(x,y-6);g.lineTo(x+14,y-30);g.lineTo(x+34,y);g.moveTo(x-34,y+14);g.lineTo(x+34,y+14);g.moveTo(x-34,y+28);g.lineTo(x+20,y+28)}if(i==5){g.rect(x-34,y-28,68,56);g.rect(x-22,y-17,44,34)}g.stroke();t(n,x/w,y/h+.145,34)}return}
  const l=g.createLinearGradient(0,0,0,h);[[0,'#34506a'],[.45,'#a08a72'],[.5,'#4a3b2e'],[1,'#1c1713']].forEach(([o,c])=>l.addColorStop(o,c));g.fillStyle=l;g.fillRect(0,0,w,h);g.fillStyle='#201a17';g.beginPath();g.moveTo(0,h*.5);[[.08,.32],[.2,.32],[.2,.42],[.34,.4],[.34,.24],[.46,.24],[.46,.44],[.7,.45],[.78,.3],[.9,.34],[1,.46],[1,.55],[0,.55]].forEach(([x,y])=>g.lineTo(x*w,y*h));g.fill();
  g.fillStyle='#14181b';g.fillRect(0,0,w,h*.075);g.fillStyle='rgba(20,24,27,.8)';g.fillRect(0,h*.87,w,h*.13);g.fillStyle='#e2231a';g.beginPath();g.arc(w*.05,h*.037,11,0,7);g.fill();
  [['00:00:05:15',.16],['2.5K RAW',.3],['1350p24',.42],['f6.2',.545],['ISO800',.645],['180°',.735],['5200K',.835],['100%',.965]].forEach(([s,x])=>t(s,x,.04,26));g.strokeStyle='#dfe4e6';g.lineWidth=2.5;g.strokeRect(w*.895,h*.024,w*.032,h*.028);g.fillStyle='#dfe4e6';g.fillRect(w*.899,h*.03,w*.024,h*.016);
  g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.moveTo(w*.03,h*.985);for(let i=0;i<=60;i++){const v=.075*Math.exp(-((i-14)**2)/60)+.045*Math.exp(-((i-32)**2)/90)+.05*Math.exp(-((i-50)**2)/30);g.lineTo(w*(.03+i*.0053),h*(.985-v))}g.lineTo(w*.35,h*.985);g.fill();t('00:33',.52,.93,48);
  for(const i of[0,1]){t(String(i+1),.655,.908+i*.055,20);g.fillStyle='#24282a';g.fillRect(w*.672,h*(.897+i*.055),w*.3,h*.02);g.fillStyle='#4cb81e';g.fillRect(w*.672,h*(.897+i*.055),w*(i?.15:.215),h*.02)}g.fillStyle='#e8c21c';g.fillRect(w*.885,h*.897,w*.016,h*.02)};
 k.part('screen',P(BK,k.screen(108.5*U,65.5*U,1300,hud),.35,4.55,Z+.25),{az:0,el:8,zoom:14});
 {const X=[-40.2,-26.67,-13.13,.4,13.93,27.47,41],ic={record:()=>Cy(1.5,.1,'#d8231d'),stop:()=>B(2.9,2.9,.1,lite),play:()=>Pl([[-1.1,-1.5],[1.5,0],[-1.1,1.5]],.1,lite),
   prev:()=>{const g=new T.Group;P(g,Pl([[1.5,-1.5],[1.5,1.5],[-1,0]],.1,lite));P(g,B(.35,3,.1,lite),-1.3);return g},next:()=>{const g=new T.Group;P(g,Pl([[-1.5,-1.5],[1,0],[-1.5,1.5]],.1,lite));P(g,B(.35,3,.1,lite),1.3);return g},menu:()=>Tx('MENU',2.2,lite),
   power:()=>{const g=new T.Group,a=new T.Shape;a.absarc(0,0,1.65*U,q+.5,q-.5+2*PI);a.absarc(0,0,1.3*U,q-.5+2*PI,q+.5,true);P(g,k.ext(a,.1*U,lite,0),0,-.1);P(g,B(.35,1.8,.1,lite),0,1.2);return g}};
  ['record','prev','stop','play','next','menu','power'].forEach((n,i)=>{const b=btn();P(b,ic[n](),0,0,1.14);k.part(n,P(BK,b,X[i],-44.1,Z),{press:1,zoom:9})});
  for(const[n,x]of[['iris',-67.4],['focus',67]]){const b=btn();P(b,Tx(n.toUpperCase(),1.75,lite),0,0,1.16);k.part(n,P(BK,b,x,33.5,Z),{press:1,zoom:9})}
  for(const s of[-1,1]){const o=new T.Group;o.add(R(2.6,22.6,.2,1,'#3a4044',0));P(o,R(1.7,21,.12,.8,dark,0),0,0,.2);k.part('shield',P(BK,o,s*75.9,-.2,Z-.02),{zoom:10})}}
 /* front: record button, microphone, name */
 {const b=new T.Group;b.add(R(13.4,13.4,.15,2.3,dark,0));P(b,R(12.5,12.5,1.3,1.8,'#d9211c',.4));P(b,Tx('REC',2.7,'#f7f7f7'),0,0,1.36);k.part('rec',P(FR,b,-56.3,36.9,FZ),{press:1,zoom:9})}
 P(FR,Ri(1.25,.85,.1,'#2b3033'),0,-51.7,FZ);P(FR,Cy(.85,.08,'#000000'),0,-51.7,FZ);
 /* lens mounts, z counted from the front plate outwards */
 const lathe=(p,m)=>{const o=new T.Mesh(new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*U,z*U)),96),m);o.rotation.x=q;o.castShadow=o.receiveShadow=true;const g=new T.Group;g.add(o);return g};
 const sensor=(g,z,w,h)=>{P(g,Cy(22,.6,'#0b0d0e'),0,0,z);P(g,Ri(17.2,12,1.4,'#17191b'),0,0,z);P(g,Cy(12,.1,'#3a171a'),0,0,z+.7);P(g,k.screen(w*U,h*U,256,(c,W,Hh)=>{const l=c.createLinearGradient(0,0,W,Hh);[[0,'#8a8f7c'],[.5,'#a3a894'],[1,'#8c7f86']].forEach(([o,x])=>l.addColorStop(o,x));c.fillStyle=l;c.fillRect(0,0,W,Hh)}),0,0,z+.95)};
 const[sw,shh]=pc?[22,11.88]:[15.81,8.88];
 if(!pl){const g=new T.Group,E=44.8-FZ;
  g.add(lathe([[45.5,0],[45.4,.3],[39.2,6.2],[37.9,8.2],[37.2,10.4],[36.9,12.5],[36.9,E-3],[35.7,E-1.9],[33.6,E-1.9]],black));for(const z of[9.2,14])P(g,Ri(37.02+(z<10?.55:0),36.4,.12,dark),0,0,z);
  P(g,lathe([[33.6,E-2.4],[33.6,E-.3],[33.3,E],[27.4,E],[27.4,E-2]],Object.assign(st.clone(),two)));
  for(const[a,b]of[[38,99],[-90,-31],[154,206]]){const s=new T.Shape;s.absarc(0,0,27.6*U,a*PI/180,b*PI/180);s.absarc(0,0,25.8*U,b*PI/180,a*PI/180,true);P(g,k.ext(s,1.4*U,st,0),0,0,E-1.6)}
  P(g,lathe([[27.4,E-1.8],[27.4,E-9],[21.2,E-9],[21.2,E-20],[17.2,E-20],[17.2,3]],k.mat('#0d0f10',{...two,roughness:.7})));for(let i=0;i<4;i++)P(g,Ri(21-i*.9,20.6-i*.9,.3,'#22272a'),0,0,E-9-i*1.5);sensor(g,2.4,sw,shh);
  for(const x of[-24.5,24.5])for(const y of[17.9,-17.9]){P(g,Ri(2.5,2.2,.1,'#5d6365'),x,y,E);P(g,Cy(2.2,.2,st),x,y,E);P(g,Cy(.95,.1,'#24282a',{seg:6}),x,y,E+.18)}
  P(g,Cy(1.05,.25,'#c01f1c'),0,29.5,E);P(g,Ri(1.3,.9,.1,'#5d6365'),29.4,0,E);P(g,Cy(.9,.5,st),29.4,0,E);
  {const s=new T.Shape;s.absarc(0,0,26.6*U,-PI+.72,-.72);s.absarc(0,0,21.4*U,-.72,-PI+.72,true);P(g,k.ext(s,2.6*U,'#0b0d0e',.2*U),0,0,E-7);for(const x of[-9,-6.6,-4.2,.1,2.4,4.7,7,9.2]){const y=-Math.sqrt(23.9**2-x*x)*.955;P(g,Cy(.62,1,gold,{seg:14,top:.4}),x,y,E-4.4)}for(const x of[-10.3,-2.2])P(g,B(.25,4.6,.1,'#2b3033'),x,-Math.sqrt(23.8**2-x*x),E-4.38);for(const x of[-16.2,16.2])P(g,Cy(1.5,.3,'#4a5053'),x,-17.3,E-4.6)}
  k.part('mount',P(FR,g,0,0,FZ),{zoom:16});
  /* housing and release button */
  {const s=new T.Shape,a=[[30,-14.4],[39.4,-14.4],[41,-12.8],[41,12.8],[39.4,14.4],[30,14.4]].map(([x,y])=>[x*U,y*U]);s.moveTo(...a[0]);s.lineTo(...a[1]);s.quadraticCurveTo(41*U,-14.4*U,...a[2]);s.lineTo(...a[3]);s.quadraticCurveTo(41*U,14.4*U,...a[4]);s.lineTo(...a[5]);const n=new T.Path;n.moveTo(31.6*U,-11.6*U);n.lineTo(40.4*U,-11.6*U);n.lineTo(40.4*U,11.6*U);n.lineTo(31.6*U,11.6*U);
   P(FR,k.ext(s,(38.4-4.8)*U,black,.4*U),0,0,4.8);const s2=s.clone();s2.holes.push(n);P(FR,k.ext(s2,4.3*U,black,.2*U),0,0,38.3);const o=new T.Group;o.add(R(7.8,22.4,6.6,1.6,k.mat('#8f979b',{metalness:.7,roughness:.35}),.5));k.part('lensrel',P(FR,o,36.4,0,38.4),{press:1,zoom:12})}
 }else{const g=new T.Group,E=50;
  g.add(lathe([[46.8,0],[46.8,E-11],[45.6,E-10],[38,E-10]],black));P(g,lathe([[38,E-10],[36,E-1],[36,E-3],[31.4,E-3],[31.4,E-2.2],[29.7,E-2.2],[29.7,E-8],[22.6,E-12],[22.6,E-20],[18.3,E-20],[18.3,3]],Object.assign(k.mat('#a9afb2',{metalness:.8,roughness:.32}),two)));P(g,lathe([[28.8,E-8.2],[21.6,E-12],[21.6,E-20],[17.4,E-20],[17.4,3]],k.mat('#0d0f10',{...two,roughness:.7})));for(let i=0;i<4;i++)P(g,Ri(21.5-i*.9,21.1-i*.9,.3,'#2b3033'),0,0,E-13-i*1.4);
  sensor(g,2.4,sw,shh);for(const[x,y]of[[-22.7,29.2],[22.2,29.2],[-19.7,-31.4],[19.7,-31.4]]){P(g,Ri(1.95,1.7,.1,'#4a5053'),x*.93,y*.93,E-2.9);P(g,Cy(1.7,.1,st),x*.93,y*.93,E-2.9);P(g,Cy(1.05,.1,'#24282a',{seg:6}),x*.93,y*.93,E-2.8)}P(g,Cy(1.2,2.4,st),23.7,23.4,E-3);P(g,Cy(.8,.1,'#24282a'),-24,-24.3,E-2.9);
  k.part('plmount',P(FR,g,0,0,FZ),{zoom:17});
  const r=new T.Group,s=new T.Shape;for(let i=0;i<200;i++){const a=i/200*2*PI;s[i?'lineTo':'moveTo'](Math.cos(a)*44.8*U,Math.sin(a)*44.8*U)}const n=new T.Path;for(let i=0;i<=200;i++){const a=i/200*2*PI,d=Math.abs(((a+PI/4)%(q))-PI/4)*180/PI,rr=lerp(34.6,37.4,sm((d-21)/5));n[i?'lineTo':'moveTo'](Math.cos(a)*rr*U,Math.sin(a)*rr*U)}s.holes.push(n);r.add(k.ext(s,7*U,k.mat('#1b1e20',{metalness:.3,roughness:.45}),.6*U));P(r,Ri(41.6,41.2,.1,'#3a4044'),0,0,7);
  for(const[x,y,a]of[[-38,45.7,Math.atan2(45.7,-38)],[-59,-10.5,Math.atan2(-10.5,-59)]]){const L=Math.hypot(x,y),o=new T.Group;P(o,R(L-40,5.2,5,1.2,k.mat('#1b1e20',{metalness:.3,roughness:.45}),.5),40+(L-40)/2,0,.8);P(o,Pl([[38,-10],[45,-3],[45,3],[38,10]],5,'#1b1e20'),0,0,.8);o.rotation.z=a;r.add(o)}
  k.part('plring',P(FR,r,0,0,FZ+E-8),{zoom:17,turn:1})}
 if(pc)P(FR,Tx('4K',7.5,'#8d9396'),64.5,-44,FZ+.05);

 /* a curved cover that follows the body; y1 to y0 in height, za and zb the front and rear edge */
 const cover=(s,y1,y0,za,zb,m)=>{const ys=[...new Set([y1,y0,...ysOf(H[s]).filter(y=>y<y1&&y>y0)])].sort((a,b)=>b-a),v=[],n=[],ix=[],N=ys.length,t=1.9;
  for(const lay of[0,1])ys.forEach(y=>{const x=skin(y)-.12,a=nrm(y);for(const z of[za(y),zb(y)]){v.push(V(s*(x-lay*t*Math.cos(a)),y-lay*t*Math.sin(a),z));n.push((lay?-1:1)*s*Math.cos(a),(lay?-1:1)*Math.sin(a),0)}});
  for(let l=0;l<2;l++)for(let i=0;i<N-1;i++){const a=(l*N+i)*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}for(let i=0;i<N-1;i++)for(const e of[0,1]){const a=i*2+e,b=a+N*2;ix.push(a,b,a+2,b,b+2,a+2)}for(const i of[0,N-1]){const a=i*2,b=a+N*2;ix.push(a,a+1,b,a+1,b+1,b)}
  const g=new T.Group;mesh(v,ix,m,g,n);return g};
 const rot=[];
 /* swinging cover: hinge line at height 0 at z0, leaning like the back */
 const hinge=(x,z0,lean,ang)=>{const a=G(k.scene,x,0,z0),b=new T.Group,c=new T.Group;a.rotation.x=-lean;a.add(b);b.add(c);c.rotation.x=lean;const d=new T.Group;d.position.copy(V(-x,0,-z0));c.add(d);rot.push(f=>b.rotation.y=f*ang);return d};
 const sf=(par,side,y,z,o,dz=.02)=>{const f=k.face(par,side<0?'front':'rear',side*(skin(y)-.12+dz)*U,y*U,z*U),i=new T.Group;f.add(i);i.rotation.x=-nrm(y);i.add(o);return i};
 {const h=H[-1],hz=y=>37-.14*y,g=.22,Y=[55.1-.2,42.8,31.2,-3.7,-24.9,-38.6,-53.6+.2],put=(par,y,z,o)=>sf(par,-1,y,z,o,.05),doorM=k.mat('#858a8d',{metalness:.45,roughness:.45,...two});
  const tb=()=>{const o=Pl([[.7,2.6],[-1.4,-.5],[-.2,-.3],[-1.1,-2.9],[1.4,.6],[.1,.4]].reverse(),.06,ink);return o},hp=()=>{const o=new T.Group,a=new T.Shape;a.absarc(0,0,2.2*U,-.3,PI+.3);a.absarc(0,0,1.7*U,PI+.3,-.3,true);o.add(k.ext(a,.06*U,ink,0));for(const s of[-1,1])P(o,R(.9,1.8,.06,.3,ink,0),s*1.8,-1);return o},cn=n=>{const o=new T.Group;o.add(Ri(1.75,1.45,.06,ink));P(o,Tx(n,2,ink),0,0,.03);return o};
  const labs=[d=>put(d,49.4,11.8,Tx('REMOTE',2.1,ink)),d=>put(d,35,8.8,hp()),d=>{put(d,19.8,8.8,cn('1'));put(d,12,12.4,Tx('AUDIO IN',2.1,ink));put(d,4.1,8.8,cn('2'))},d=>put(d,-16.6,11.4,Tx('SDI OUT',2.1,ink)),d=>put(d,-34,7.6,tb()),d=>{put(d,-46.7,11,Tx('POWER',2.1,ink));put(d,-49.6,12,Tx('12V - 30V',2.1,ink))}];
  for(let i=0;i<6;i++){const d=hinge(-82.4,37,TILT,1.95);d.add(cover(-1,Y[i]-(i?g:0),Y[i+1]+g,y=>h.a(y)+.25,y=>hz(y)-.1,doorM));labs[i](d);if(i){const y=Y[i]-3.9;put(d,y,12,B(15.4,.22,.06,'#3a4044'));const l=B(4.6,.22,.06,'#3a4044');put(d,y+1.8,21.2,l);l.rotation.z=.85}}
  shell.add(cover(-1,54.9,-53.4,y=>hz(y)+1.6,y=>h.b(y)-.2,doorM));shell.add(cover(-1,54.9,-53.4,y=>hz(y)+.1,y=>hz(y)+1.4,k.mat('#6d7275',two)));
  const PF=k.face(null,'front',-75.8*U,0,0),ring=k.mat('#3a4044',{metalness:.5,roughness:.4}),jk=(R0,r0,m=ring)=>{const o=new T.Group;o.add(Ri(R0,r0+.25,1,m),Ri(r0+.25,r0,.6,gold),Cy(r0,.15,'#000000'));return o},pt=(id,o,z,y,x=0)=>k.part(id,P(PF,o,z,y,x),{zoom:9});
  pt('lanc',jk(1.9,1.1),18.7,48.9);pt('phones',jk(2.4,1.5),18.7,37);
  for(const[n,y]of[['audio1',23],['audio2',4.4]]){const o=new T.Group;o.add(Ri(5.2,4.5,1.4,st),Ri(4.5,3.2,1,'#24282a'),Cy(3.2,.15,'#000000'));pt(n,o,14.3,y)}
  {const o=new T.Group;o.add(Cy(6.4,1,st),Cy(5,3,st),Ri(4.75,4.1,13.5,st),Cy(4.1,3.4,'#0b0c0d'));P(o,Ri(1.6,.7,9,'#d9d6cc'),0,0,3);P(o,Cy(.65,8.4,gold,{seg:14}),0,0,3);for(const s of[-1,1]){const b=k.cyl(.95*U,5.6*U,st,{seg:16});b.rotation.y=s*q;P(o,b,0,0,9.5)}pt('sdi',o,14.3,-14.2,-11.8)}
  {const o=new T.Group,w=(a,b)=>[[-a,-b],[-a,b],[a*.45,b],[a,b*.72],[a,-b*.72],[a*.45,-b]].reverse();o.add(Pl(w(3.3,4.95),.4,'#24282a'));P(o,Pl(w(2.8,4.4),.2,st),0,0,.35);P(o,Pl(w(2.2,3.8),.1,'#000000'),0,0,.5);P(o,B(1,5.2,.3,'#3a4044'),0,0,.55);pt('tb',o,14.3,-31.7)}
  {const o=new T.Group;o.add(Ri(5.2,4.5,1.4,ring),Cy(4.5,.15,'#000000'),Cy(1,2,gold,{seg:18}));for(let i=0;i<10;i++){const b=B(1.4,1.1,.8,'#24282a'),a=i/10*2*PI;b.rotation.z=a;P(o,b,Math.cos(a)*4,Math.sin(a)*4,.2)}pt('dc',o,14.3,-46)}
  for(const[X,Y]of[[10,48.9],[35.5,-48]]){P(PF,Cy(1.7,.5,st),X,Y);for(const a of[0,q]){const b=B(2,.4,.1,'#24282a');b.rotation.z=a+.4;P(PF,b,X,Y,.5)}}}
 /* SSD side */
 {const h=H[1],d=hinge(82.4,5.3,0,1.9),o=cover(1,42.8,-42,y=>h.a(y)+.25,y=>46.7-.134*y-rnd(Math.min(43-y,y+42.2),4.5)-.25,k.mat('#858a8d',{metalness:.5,roughness:.42,...two}));
  const l=new T.Group;l.add(k.frame(9.4*U,5*U,.06*U,.3*U,1*U,ink));P(l,Tx('SSD',3,ink),0,0,.05);sf(o,1,-1,37,l,.05);d.add(o);k.part('ssddoor',o,{zoom:13,n:[1,0,0]});
  const F=k.face(null,'rear',64*U,0,0),s=new T.Group;s.add(k.frame(14.4*U,76.4*U,.5*U,.9*U,1*U,'#4a5053'));P(s,R(9.4,69.6,1,.6,'#0c0d0e',.2),0,0,-9);k.part('ssd',P(F,s,-29.15,-.5,0),{zoom:13});
  {const u=new T.Group,w=(a,b)=>[[-a,-b],[-a,b],[a*.4,b],[a,b*.7],[a,-b*.7],[a*.4,-b]];u.add(R(5.6,9.2,.6,1,'#24282a'));P(u,Pl(w(2,3.6).reverse(),.2,st),0,0,.6);P(u,Pl(w(1.6,3.2).reverse(),.1,'#000000'),0,0,.76);P(u,B(.6,4.4,.2,'#4a5053'),0,0,.8);k.part('usb',P(F,u,-18.2,-26.6,0),{zoom:8})}
  P(F,B(4.5,85,1.2,'#1b1e20'),-9,.4,0)}
 door=f=>rot.forEach(r=>r(f));door(0);
 /* top: plate with three threads, strap hooks */
 {const t=k.face(null,'top',0,TOP*U,23*U);P(t,k.frame(119*U,35*U,.12*U,.3*U,4*U,'#5d6365'));for(const x of[-33,0,33]){P(t,Ri(4.2,3.2,.1,'#8d9396'),x);P(t,Cy(3.2,.06,'#050606'),x);for(let i=0;i<3;i++)P(t,Ri(3.2-i*.12,3-i*.12,.05,'#5d6365'),x,0,.04)}
  const y=58.9;for(const s of[-1,1]){const g=G(k.scene,s*(skin(y)-.1),y,22.9),o=new T.Group;g.rotation.z=-s*(q-nrm(y));g.add(o);const f=k.face(o,'top');P(f,R(8.4,17.6,.2,3.6,'#2b3033',0),0,0,-.05);const b=new T.Mesh(new T.TorusGeometry(5*U,.95*U,14,28,PI),st);b.scale.set(1.3,.36,1);b.rotation.y=q;b.castShadow=true;o.add(b);k.part('strap',o,{zoom:9})}}
 /* underside */
 {const b=k.face(null,'bottom',0,BOT*U,0);for(const s of[-1,1])P(b,R(10,56.5,2.8,4,'#101213',.8),s*59.6,31.5,-.1);P(b,R(109,56.5,.35,1,'#6d7275',.1),0,31.5,0);P(b,R(107.5,29.5,.5,.5,'#858a8d',.1),0,35.3,.05);
  const dots=(x0,n,y0,rows,dx,dy)=>{const m=new T.InstancedMesh(new T.CircleGeometry(.72*U,10),k.mat('#050606'),n*rows),M=new T.Matrix4;let i=0;for(let r=0;r<rows;r++)for(let c=0;c<n;c++)m.setMatrixAt(i++,M.setPosition((x0+c*dx+(r%2)*dx/2)*U,(y0+r*dy)*U,0));return m};
  P(b,dots(-48,33,8.2,3,2.95,2.9),0,0,.42);
  {const f=new T.Group;f.add(R(54,9.6,.6,.6,'#858a8d',.1));P(f,dots(-20,14,-2.6,3,2.6,2.6),0,0,.65);for(const x of[-25,25])for(const y of[-2.9,2.9]){P(f,Cy(1.1,.15,st),x,y,.55);P(f,B(1.4,.3,.05,'#24282a'),x,y,.7)}const t=Tx('FAN',2.6,ink);P(f,t,19.8,0,.65);k.part('fan',P(b,f,27.5,55.6,.05),{zoom:11})}
  {const g=new T.Group;for(const[x,y,r]of[[0,34.4,4.6],[0,24.6,3.7]]){P(g,Ri(r+.5,r,.2,st),x,y);P(g,Cy(r,.05,'#050606'),x,y);for(let i=0;i<3;i++)P(g,Ri(r-i*.14,r-.2-i*.14,.06,'#5d6365'),x,y,.04)}P(g,Ri(2.2,1.75,.2,st),-10,51);P(g,Cy(1.75,.05,'#050606'),-10,51);k.part('tripod',P(b,g,0,0,.55),{zoom:11})}}
}
const name=n=>({title:'Blackmagic '+n});
Guide(BMLive({
 title:'Blackmagic Cinema Camera',maker:'Blackmagic Design',intro:'Every button, connector and menu setting, explained from the official manual.',example:'peaking',
 manual:{url:'https://img1.wsimg.com/blobby/go/32cb2fcf-79da-4797-99d1-3006e0e607a4/downloads/Blackmagic%20BMCC,%20BMPC,%20BMPCC%202K%20%20Manuals.pdf?ver=1755254832156',name:'Blackmagic Cameras operation manual',date:'June 2016',size:'',offset:0,note:'Blackmagic’s own site no longer has a manual for these cameras. Page links open a copy of Blackmagic’s June 2016 edition on another website.'},
 sources:[{n:'Blackmagic Cinema Camera EF technical specifications, Blackmagic Design 2017, copy at Full Compass (shape and size of the 3D model only)',url:'https://www.fullcompass.com/common/files/29040-BlackmagicCinemaCameraEFTechSpecs.pdf'}],
 dist:24,center:[0,0,.4],floor:-4.3,
 views:{back:{n:'Screen',az:-18,el:14,open:0},lens:{n:'Lens',az:205,el:12,open:0},ports:{n:'Connectors',az:-72,el:10,open:1},ssd:{n:'SSD side',az:68,el:10,open:1},top:{n:'From above',az:-14,el:56,open:0},under:{n:'Underside',az:14,el:-56,open:0}},
 groups:[{id:'back',n:'Back',zoom:10,open:0},{id:'front',n:'Front',zoom:14,open:0},{id:'ports',n:'Connectors',zoom:10,open:1},{id:'ssd',n:'SSD side',zoom:12,open:1},{id:'top',n:'Top',zoom:12},{id:'under',n:'Underside',zoom:12}],
 door:{open:'Open the doors',close:'Close the doors',set:f=>door?.(f)},
 models:[{id:'cc',n:'Cinema Camera EF'},{id:'ccpl',n:'Cinema Camera PL',over:name('Cinema Camera PL')},{id:'pc',n:'Production Camera 4K EF',over:name('Production Camera 4K')},{id:'pcpl',n:'Production Camera 4K PL',over:name('Production Camera 4K PL')}],
 controls,menus,tasks,build,
 gaps:[{t:'There is also a Cinema Camera with a Micro Four Thirds mount. It works like the PL model: no electronic lens control. We found no official drawing of that mount, so it has no 3D model here.',m:CC},
  {t:'The manual shows the Recording and Display pages of the Production Camera 4K only. For the Cinema Camera those settings are listed in text.',m:CC},
  {t:'Blackmagic’s square-on drawings are of the Cinema Camera EF. The manual describes and draws the Production Camera 4K with the same body.',m:PC},
  {t:'The PL mount is drawn from the front only. The drawing is of the Production Camera 4K PL. Its depth on the model is an indication.',m:PL},
  'The manual gives no sizes. They come from Blackmagic’s spec sheet: 6.5 inches wide, 4.46 inches deep, with the lens mount.',
  'The top and underside are only drawn in perspective, so parts there can be a few millimetres off.',
  'The manual says there is a built-in microphone and a speaker, but not where. It doesn’t explain the small hole in the front, or the three threads on top.',
  'It doesn’t say which of the holes underneath is the tripod thread and which is for the guide pin.',
  'It doesn’t name the type of power connector.',
  'Not documented, so only an indication on the model: the colours behind the doors, the depth of the ports and the inside of the lens mount. The sun shield is not shown.']
},{base:'bc',try:{record:['Press record','rec']}}));
}
