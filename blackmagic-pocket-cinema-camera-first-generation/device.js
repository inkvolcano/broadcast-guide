/* Blackmagic Pocket Cinema Camera (first model, 2013).
   Source: Blackmagic Design Compact Cameras manual, May 2018. Printed page numbers equal PDF page numbers. */
{
const C=(id,n,g,p,what,o={})=>({id,n,g,p:[p].flat(),what,...o});
const controls=[
 C('screen','Screen','back',[14,20,37],'Shows the picture with a status strip along the top. Menus and playback appear here too. It is not a touchscreen, so you use the buttons beside it.',{spec:[['Status strip','Card and recording state, timecode, format, frame rate, f-stop, ISO, shutter angle, white balance, battery'],['Along the bottom','Histogram, time left, audio meters']],use:'A flashing red icon means frames were dropped. The battery turns red below 25%.'}),
 C('iris','Iris button','back',35,'Sets the exposure for you, once. Fine-tune with the left and right buttons.',{label:'IRIS',pos:[['Video dynamic range','Sets an average exposure'],['Film dynamic range','Exposes for the brightest highlight']],use:'Works with lenses that have electronic control.'}),
 C('focus','Focus button','back',36,'Focuses the lens, or marks the sharp parts of the picture in green.',{label:'FOCUS',pos:[['Press once','Auto focus'],['Press twice quickly','Focus peaking'],['Press once with a manual lens','Focus peaking']],warn:'Set the lens itself to auto focus, or the camera can’t focus it.'}),
 C('arrows','Up, down, left and right buttons','back',[21,35],'Move through menus. Left and right change a setting. Outside the menu, left and right adjust the lens iris.'),
 C('ok','OK button','back',[21,36,38],'Confirms a choice in the menu. Outside the menu it opens the slate for clip notes.',{label:'OK',pos:[['Press once','Slate'],['Press twice','Zoom in to check focus, and again to zoom out']]}),
 C('menu','Menu button','back',[20,21,29],'Opens the dashboard. In the settings it goes back.',{label:'MENU',pos:[['Press','Dashboard'],['Hold','Straight to the settings']]}),
 C('power','Power button','back',6,'Turns the camera on and off.',{pos:[['Press','On'],['Hold','Off']]}),
 C('rec','Record button','top',12,'Starts and stops recording to the SD card.',{pos:[['Press','Start'],['Press again','Stop']]}),
 C('prev','Reverse button','top',14,'Skips back through clips.',{pos:[['Press once','Start of this clip'],['Press twice','Start of the previous clip'],['Hold','Fast reverse']]}),
 C('play','Play button','top',14,'Plays the clip you just recorded, on the screen and over HDMI.'),
 C('next','Forward button','top',14,'Skips to the start of the next clip.',{pos:[['Press','Next clip'],['Hold','Fast forward']]}),
 C('lanc','LANC remote port','ports',15,'Connects a remote control to start and stop recording and adjust iris and focus.',{spec:[['Connector','2.5 mm stereo jack'],['Protocol','LANC']],use:'Iris and focus need a compatible lens.'}),
 C('phones','Headphone jack','ports',[15,24],'Lets you listen while recording and during playback.',{spec:[['Connector','3.5 mm stereo']]}),
 C('mic','Audio input','ports',[15,24],'Takes an external microphone or line signal. It replaces the built-in microphones.',{spec:[['Connector','3.5 mm stereo']],warn:'Choose Mic or Line in the Audio settings to match. If the sound stays too loud, the camera switches to line level by itself.'}),
 C('hdmi','HDMI output','ports',[15,29],'Sends the picture to a monitor, recorder or switcher, also while recording.',{label:'HDMI',spec:[['Connector','Micro HDMI'],['Signal','1080p, 10 bit, uncompressed']]}),
 C('dc','Power input','ports',[6,15],'Powers the camera and charges the battery.',{label:'12V',spec:[['Connector','0.7 mm'],['Voltage','12 to 20 V']]}),
 C('mount','Micro Four Thirds lens mount','lens',[5,36],'Takes Micro Four Thirds lenses. Line up the dots, press the lens flat and turn it clockwise until it clicks.',{use:'A lens stabilizer runs all the time on external power, but only while recording on battery.',warn:'Keep the dust cap on when no lens is attached. Dust can settle on the glass filter over the sensor.'}),
 C('lensrel','Lens release button','lens',5,'Hold it down while you turn the lens counterclockwise to take it off. The dot must reach 12 o’clock.'),
 C('latch','Battery door release','door',[6,7],'Opens the door to the battery, SD card and USB port. Push it towards the lens to open, and slide it back to lock.'),
 C('batt','Battery','bay',6,'Powers the camera. It charges when external power is connected.',{spec:[['Battery','EN-EL20 (one supplied)']],use:'Gold contacts go in first and the white arrow faces the lens. Hook the lip of the battery under the orange tab and press it in.'}),
 C('tab','Orange battery tab','bay',6,'Holds the battery in place. Push it to release the battery.'),
 C('sd','SD card slot','bay',[7,8],'Holds the card the camera records to. Push the card in until it locks, and push again to take it out.',{spec:[['Cards','SDXC or SDHC, fast types only']],use:'The metal contacts face the lens. The screen shows a moving dot while the card is checked, then Ready.',warn:'Not every card is fast enough. Use one from the list on page 8.'}),
 C('usb','USB port','bay',[15,21],'Connects to a computer to update the camera software. Opening Blackmagic Camera Setup also sets the camera’s clock.'),
 C('strap','Wrist strap ring','door',63,'Holds the supplied wrist strap. Pass its thin loop through, then pull the strap through the loop.')
];
const S=(n,p,what,opts)=>({n,what,opts,p:[p].flat()});
const menus={title:'Menus',intro:'Press MENU for the dashboard. Move with the arrow buttons and choose with OK. Hold MENU to go straight to Settings.',tabs:[
 {n:'Dashboard',p:20,items:[
  S('Metadata',[20,38],'Opens the slate, where you type notes that are saved with your clips, such as scene, shot and take. The numbers can go up by themselves.'),
  S('Settings',20,'Opens the settings pages described in the next tabs.'),
  S('Format Disk',[9,10,20],'Prepares an SD card for recording. This erases everything on it, so copy your clips first.','HFS+ (recommended, safer if something goes wrong), exFAT (works on Mac and Windows)'),
  S('Focus Peaking',[20,35],'Puts a green edge around the sharpest parts of the picture. It is not recorded.'),
  S('Meters',[33,34],'Shows the histogram, the recording time left and the audio levels. Keep audio peaks around -12 dB.'),
  S('Frame Guides',20,'Shows or hides the frame guides you chose under Display.')]},
 {n:'Camera',p:20,items:[
  S('Camera ID',21,'Name of this camera. It becomes part of the file name of every clip.'),
  S('Date and time',21,'Clock for the clip names, in 24 hour format.'),
  S('ISO',22,'Sensitivity to light. 800 is the best setting. 1600 helps in the dark but adds noise.','200, 400, 800, 1600'),
  S('White balance',22,'Matches the colour of the light. Low numbers suit lamps, about 5000 to 5600K suits a sunny day.','18 presets from 2500K to 8000K'),
  S('Shutter angle',22,'Time each frame gets light. 180 degrees is the usual choice. For 24 frames per second under 50 Hz lights, 172.8 reduces flicker.','Up to 360 degrees')]},
 {n:'Audio',p:23,items:[
  S('Microphone input',24,'Recording level of the built-in stereo microphones.'),
  S('Ch 1 and Ch 2 input levels',24,'Tells the camera whether a microphone or line signal is connected. The wrong choice sounds almost silent or distorted.','Mic, Line'),
  S('Ch 1 input',24,'Level of external channel 1.'),
  S('Ch 2 uses Ch 1 input',24,'Records channel 1 on both channels.','Yes, No'),
  S('Ch 2 input',24,'Level of external channel 2.'),
  S('Headphone or speaker volume',24,'Sets the headphones when they are connected, otherwise the speaker. The speaker only works during playback.')]},
 {n:'Recording',p:25,items:[
  S('Recording format',[13,25],'RAW keeps the most, ProRes Proxy takes the least space.','ProRes HQ, ProRes 422, ProRes LT, ProRes Proxy, RAW'),
  S('Dynamic range',26,'Film keeps up to 13 stops for grading, Video is ready to use. RAW is always Film.','Film, Video'),
  S('Frame rate',[13,26],'Frames per second, always in 1080p.','23.98, 24, 25, 29.97, 30'),
  S('Time lapse interval',[26,27],'Records one frame at a set interval and makes one clip of it.','Off, 2 to 10 frames, 1 to 50 seconds, 1 to 10 minutes')]},
 {n:'Display',p:27,items:[
  S('Dynamic range',27,'Look of the picture on the screen, separate from the recording.','Film, Video'),
  S('Brightness',28,'Brightness of the screen.'),
  S('Zebra',28,'Draws diagonal lines over areas brighter than the level you choose. 100% shows what is clipped.','Off, level in percent'),
  S('Language',[28,29],'Language of the menus.'),
  S('Frame guides',30,'Shows the edges of other picture shapes, or a thirds grid.','HDTV, 4:3, 2.35:1, 2.39:1, 2.40:1, 1.85:1, Thirds'),
  S('Guide opacity',30,'How dark the area outside the guides is.','25% to 100%'),
  S('LCD overlay',29,'Shows the frame guides on the screen, separately from HDMI.','On, Off'),
  S('HDMI overlay',29,'What appears on the HDMI picture. Off gives a clean picture.','All, Status, Guides, Off')]}
]};

/* 3D model. 1 unit = 1 cm. Published size 12.8 x 6.6 x 3.8 cm (without the lens mount).
   Seen from the back: x right, y up, z towards you. The lens points to -z.
   Rear and top are measured from the square-on drawings on pages 14 and 35, the rest from the perspective drawings on pages 5 to 7, 15 and 63. */
let door;
function build(k){
 const T=k.T,PI=Math.PI,q=PI/2,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t));
 const body=k.mat('#0e0f10',{roughness:.62,metalness:.05}),two={side:T.DoubleSide,shadowSide:T.DoubleSide};Object.assign(body,two);
 const inner=k.mat('#08090a',{roughness:.8});Object.assign(inner,two);
 const pit='#020303',ink='#e9eceb',btnM='#141618',st=k.mat('#a8afb2',{metalness:.85,roughness:.26}),gold=k.mat('#b98f35',{metalness:.8,roughness:.3}),W=12.8,H=6.6,CUT=.75,DY=-3.12;
 const px=(x,y)=>[(x-442)/62.7,(y-191.5)/62.7];

 /* Outline seen from above (62.7 drawing pixels per cm). Every point has a direction to shrink in and a radius for the rounded top and bottom edges. */
 const curve=(pts,n)=>{const c=new T.CatmullRomCurve3(pts.map(([x,z])=>V(x,0,z)),false,'centripetal');return Array.from({length:n+1},(_,i)=>{const p=c.getPoint(i/n),t=c.getTangent(i/n);return{x:p.x,z:p.z,nx:t.z,nz:-t.x}})};
 const line=(a,b,n,nx,nz)=>Array.from({length:n+1},(_,i)=>({x:lerp(a[0],b[0],i/n),z:lerp(a[1],b[1],i/n),nx,nz}));
 const F0=-.12,grip=curve([[525,184],[545,180],[560,167],[572,147],[585,118],[600,97],[620,83],[645,76],[690,73],[735,73],[760,78],[785,95],[803,122],[818,155],[830,190],[838,215],[842,235],[838,262],[825,284],[805,300],[782,308],[755,311]].map(p=>px(...p)),96);
 const back=curve([[100,311],[75,304],[58,289],[50,274]].map(p=>px(...p)),12);
 const rad=p=>p.nx<-.99?.85:p.nz<0?lerp(lerp(.1,.45,cl((p.x-1.4)/1.2)),.75,cl((p.nx-.1)/.7)):p.x>0?lerp(.3,.75,cl(p.nx/.7)):.3,low=p=>p.nz<0?lerp(.14,p.r,cl((p.nx-.3)/.7)):p.r;
 const L=[...line([-6.4,F0],[CUT,F0],24,0,-1),...line([CUT,F0],[1.32,F0],4,0,-1).slice(1),...grip.slice(1),...line(px(755,311),[CUT,1.906],14,0,1).slice(1),...line([CUT,1.906],px(100,311),18,0,1).slice(1),...back.slice(1),...line([-6.25,1.31],[-6.4,1.29],1,-.3,.95),...line([-6.4,1.29],[-6.4,F0],6,-1,0)];
 for(const p of L){const l=Math.hypot(p.nx,p.nz);p.nx/=l;p.nz/=l;p.r=rad(p)}
 const ins=(R,d)=>d>=R?0:R-Math.sqrt(R*R-(R-d)**2);
 const ring=(y,e=0)=>{const d=H/2-Math.abs(y),lo=y<0,left=-6.4+ins(.85,d);return L.map(p=>{const i=ins(p.nx<-.99?.0001:lo?low(p):p.r,d)+e;return V(Math.max(left+e,p.x-p.nx*i),y,p.z-p.nz*i)})};
 const surf=(rs,mat,skip,parent=k.scene)=>{const m=rs[0].length,v=[],ix=[];rs.forEach(r=>r.forEach(p=>v.push(p.x,p.y,p.z)));for(let i=0;i<rs.length-1;i++)for(let j=0;j<m-1;j++){if(skip?.(rs[i][j],rs[i+1][j],rs[i][j+1]))continue;const a=i*m+j,b=a+m;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
 const flat=(pts,y,mat,hole,parent=k.scene)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p.x,p.z)));if(hole)s.holes.push(new T.Path(hole.map(p=>new T.Vector2(p.x,p.z))));const o=new T.Mesh(new T.ShapeGeometry(s),mat);o.rotation.x=q;o.position.y=y;o.castShadow=o.receiveShadow=true;parent.add(o);return o};
 const ds=[0,.012,.035,.07,.1,.14,.2,.28,.38,.5,.64,.78,.86],T0=H/2,ys=[...ds.map(d=>T0-d),1.2,0,-1.2,...ds.map(d=>-T0+d).reverse()].filter(y=>Math.abs(y-DY)>.02);ys.push(DY);ys.sort((a,b)=>b-a);
 const rings=ys.map(y=>ring(y)),right=p=>p.x>=CUT-1e-4,inDoor=(a,b,c)=>right(a)&&right(c)&&b.y<DY-1e-4;
 surf(rings,body,inDoor);flat(rings[0],T0,body);
 const half=(r,s)=>r.filter(p=>s?p.x>=CUT-1e-4:p.x<=CUT+1e-4);
 {const b=rings.at(-1);flat(half(b,0),-T0,body)}
 // seam between the front shell and the rear cover, and the thin line of the front plate
 {const P=[];const at=y=>{const r=ring(y);for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i];if(b.x>4&&a.z<=1.3&&b.z>1.3)return a.clone().lerp(b,(1.3-a.z)/(b.z-a.z))}};for(const y of ys.slice(1,-2))P.push(V(at(y).x+.004,y,at(y).z));P.push(V(CUT,-T0-.002,1.3));const l=ys.slice(1,-1).reverse().map(y=>V(ring(y)[0].x-.004,y,1.3)),c=new T.CatmullRomCurve3([...P.slice(0,-1),V(4.9,-T0-.002,1.3),P.at(-1),V(-5.4,-T0-.002,1.3),...l,V(-5.4,T0+.002,1.3),V(4.9,T0+.002,1.3)],true,'centripetal');const o=new T.Mesh(new T.TubeGeometry(c,360,.011,6,true),k.mat(pit));k.scene.add(o)}

 const B=k.face(null,'left'),FR=k.face(null,'right'),GS=k.face(null,'rear'),PS=k.face(null,'front'),U=k.face(null,'top');
 const lab=(f,s,x,y,z,r=0,h=.2)=>{const t=k.text(s,{h,color:ink});t.rotation.z=r;k.put(f,t,x,y,z)};
 const RZ=1.906,button=(w,h,d=.09,r=.07)=>{const b=new T.Group;b.add(k.rbox(w+.07,h+.07,.01,r+.03,pit));k.put(b,k.rbox(w,h,d,r,btnM,.02),0,0,.004);return b};

 /* Rear: 71.3 drawing pixels per cm */
 const X=p=>(p-1493.5)/71.3,Y=p=>(1043.5-p)/71.3;
 k.put(B,k.rbox(7.78,4.74,.02,.3,k.mat('#040505',{roughness:.18})),X(1392),Y(1042.5),RZ-.008);
 const hud=(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);[[0,'#34506a'],[.45,'#a08a72'],[.5,'#4a3b2e'],[1,'#1c1713']].forEach(([o,c])=>l.addColorStop(o,c));g.fillStyle=l;g.fillRect(0,0,w,h);
  g.fillStyle='#201a17';g.beginPath();g.moveTo(0,h*.5);[[.08,.32],[.2,.32],[.2,.42],[.34,.4],[.34,.24],[.46,.24],[.46,.44],[.7,.45],[.78,.3],[.9,.34],[1,.46],[1,.55],[0,.55]].forEach(([x,y])=>g.lineTo(x*w,y*h));g.fill();
  g.fillStyle='rgba(8,10,11,.86)';g.fillRect(0,0,w,h*.085);const t=(s,x,y,z,c='#e9eceb',a='center')=>{g.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x*w,y*h)};
  [['REC',.045,'#e2231a'],['01:02:17:13',.17],['ProRes HQ',.32],['1080p 29.97',.45],['f1.8',.555],['ISO 400',.635],['180°',.715],['5200K',.79],['100%',.95]].forEach(([s,x,c])=>t(s,x,.045,27,c));g.strokeStyle='#e9eceb';g.lineWidth=2.5;g.strokeRect(w*.872,h*.03,w*.035,h*.032);g.fillStyle='#e9eceb';g.fillRect(w*.876,h*.036,w*.027,h*.02);
  g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.moveTo(w*.03,h*.97);for(let i=0;i<=60;i++){const v=.11*Math.exp(-((i-14)**2)/60)+.07*Math.exp(-((i-32)**2)/90)+.05*Math.exp(-((i-50)**2)/20);g.lineTo(w*(.03+i*.0045),h*(.97-v))}g.lineTo(w*.3,h*.97);g.fill();t('02:41',.5,.935,50);
  for(const i of[0,1]){t(String(i+1),.69,.915+i*.045,20);g.fillStyle='#24282a';g.fillRect(w*.705,h*(.903+i*.045),w*.26,h*.022);g.fillStyle='#4cb81e';g.fillRect(w*.705,h*(.903+i*.045),w*(.2-i*.05),h*.022)}g.fillStyle='#e8c21c';g.fillRect(w*.905,h*.903,w*.012,h*.022)};
 k.part('screen',k.put(B,k.screen(7.6,4.56,1300,hud),X(1392),Y(1042.5),RZ+.02),{az:0,el:.05,zoom:14});
 const pw=()=>{const g=new T.Group,a=new T.Shape;a.absarc(0,0,.105,q+.5,q-.5+2*PI);a.absarc(0,0,.085,q-.5+2*PI,q+.5,true);k.put(g,k.ext(a,.004,ink,0),0,-.01,0);k.put(g,k.box(.022,.12,.004,ink),0,.085,0);return g};
 for(const [id,s,x,y]of[['iris','IRIS',1765,908],['focus','FOCUS',1845,908],['menu','MENU',1765,1179],['power','',1845,1179]]){const b=button(.79,.44);k.put(b,s?k.text(s,{h:.145,color:ink}):pw(),0,0,.099);k.part(id,k.put(B,b,X(x),Y(y),RZ),{press:1,zoom:8})}
 {const c=[X(1804.5),Y(1042.5)];k.put(B,k.frame(2.05,1.94,.012,.022,.56,'#2b3033'),c[0],c[1],RZ);const g=k.group(B,c[0],c[1],RZ);
  for(const [x,y,v]of[[0,.63,1],[0,-.63,1],[-.69,0,0],[.69,0,0]]){const b=v?button(.38,.52):button(.52,.38),o=Math.sign(x+y);k.put(b,v?k.box(.36,.016,.004,'#3a4043'):k.box(.016,.36,.004,'#3a4043'),v?0:-o*.12,v?-o*.12:0,.095);k.put(b,v?k.box(.03,.12,.004,ink):k.box(.12,.03,.004,ink),v?0:o*.07,v?o*.07:0,.096);k.part('arrows',k.put(g,b,x,y,0),{press:1,zoom:8})}
  const b=button(.6,.54,.1,.1);k.put(b,k.text('OK',{h:.16,color:ink}),0,0,.11);k.part('ok',k.put(g,b,0,0,0),{press:1,zoom:8})}

 /* Top: thread, transport buttons and record */
 const quarter=()=>{const g=new T.Group;g.add(k.rbox(1.44,.9,.1,.13,'#121416',.02));k.put(g,k.ring(.39,.317,.012,st),0,0,.1);k.put(g,k.cyl(.317,.004,'#000000'),0,0,.1);for(let i=0;i<4;i++)k.put(g,k.ring(.317,.29-i*.012,.005,i%2?'#5d6365':'#24282a'),0,0,.1);return g};
 k.put(U,quarter(),(290.5-442)/62.7,-(232-191.5)/62.7,T0-.005);
 for(const [id,s,x]of[['prev',2,507.5],['play',1,563],['next',3,618.5]]){const b=button(.78,.47,.11);const t=(x,d)=>k.put(b,k.plate(d>0?[[-.05,-.07],[.08,0],[-.05,.07]]:[[.05,.07],[-.08,0],[.05,-.07]],.004,ink,0),x,0,.118);t(s==3?-.02:s==2?.02:0,s==2?-1:1);if(s>1)k.put(b,k.box(.022,.14,.004,ink),s==3?.075:-.075,0,.118);k.part(id,k.put(U,b,(x-442)/62.7,-(237-191.5)/62.7,T0),{press:1,zoom:8})}
 {const b=button(.84,.84,.05,.12);k.put(b,k.rbox(.64,.64,.07,.1,'#17191b',.02),0,0,.052);k.put(b,k.cyl(.145,.006,'#d8171b'),0,0,.122);k.part('rec',k.put(U,b,(694-442)/62.7,-(225-191.5)/62.7,T0),{press:1,zoom:8})}

 /* Connector side, below each other near the back */
 const j=(R,r)=>{const g=new T.Group;g.add(k.ring(R,r+.03,.035,k.mat('#33383b',{metalness:.5,roughness:.4})),k.ring(r+.03,r,.02,gold),k.cyl(r,.006,'#000000'));return g},SX=6.4,cz=.75,lz=.12;
 const port=(id,o,y)=>k.part(id,k.put(PS,o,cz,y,SX),{zoom:8});
 port('lanc',j(.25,.125),2.27);port('phones',j(.32,.175),1.14);port('mic',j(.32,.175),.0);
 {const o=new T.Group,w=[[-.13,-.34],[-.13,.34],[.05,.34],[.14,.25],[.14,-.25],[.05,-.34]];o.add(k.plate(w.map(([x,y])=>[x*1.35,y*1.13]).reverse(),.02,'#17191b',.004));k.put(o,k.plate(w.map(([x,y])=>[x*1.12,y*1.05]).reverse(),.012,st,.0),0,0,.018);k.put(o,k.plate(w.map(([x,y])=>[x*.86,y*.94]).reverse(),.004,'#000000',0),0,0,.031);k.put(o,k.box(.06,.46,.006,'#24282a'),0,0,.035);for(let i=0;i<10;i++)for(const s of[-1,1])k.put(o,k.box(.012,.02,.003,gold),s*.02,-.2+i*.044,.04);port('hdmi',o,-1.29)}
 {const o=new T.Group;o.add(k.ring(.2,.125,.03,'#24282a'),k.cyl(.125,.006,'#000000'),k.cyl(.035,.03,gold,{seg:14}));port('dc',o,-2.43)}
 {const o=k.group(PS,lz,2.27,SX+.004);o.add(k.cyl(.12,.004,ink));const w=new T.Shape;w.moveTo(0,0);w.absarc(0,0,.13,.1,q-.1);w.lineTo(0,0);k.put(o,k.ext(w,.003,'#0e0f10',0),0,0,.004);k.put(o,k.cyl(.028,.004,'#0e0f10'),0,-.05,.004)}
 {const o=k.group(PS,lz,1.14,SX+.004),a=new T.Shape;a.absarc(0,0,.13,0,PI);a.absarc(0,0,.105,PI,0,true);o.add(k.ext(a,.004,ink,0));for(const s of[-.115,.115])k.put(o,k.rbox(.055,.12,.004,.02,ink),s,-.04,0);o.rotation.z=q}
 {const o=k.group(PS,lz,0,SX+.004);o.add(k.rbox(.09,.16,.005,.042,ink));k.put(o,k.box(.02,.1,.005,ink),0,-.13,0);k.put(o,k.box(.12,.02,.005,ink),0,-.18,0);o.rotation.z=q}
 lab(PS,'HDMI',lz,-1.29,SX+.004,q,.17);lab(PS,'12V',lz,-2.36,SX+.004,q,.17);k.put(PS,k.ring(.055,.038,.004,ink),lz,-2.66,SX+.004);k.put(PS,k.cyl(.02,.004,ink),lz,-2.66,SX+.004);

 /* Lens side: small openings, mount and release. The mount is 5.62 across and its face is 1.69 in front of the body. */
 for(const [x,y,w]of[[1.22,2.3,.34],[.2,2.32,.17],[-4.5,2.3,.17]])k.put(FR,k.rbox(w,.14,.008,.069,'#000000'),-x,y,.12);
 {const g=new T.Group,ri=1.9,ro=2.79,z=1.69,tube=(a,b,z0,z1,m)=>{const o=new T.Mesh(new T.CylinderGeometry(b,a,z1-z0,128,1,true),m);o.rotation.x=q;o.position.z=(z0+z1)/2;o.castShadow=o.receiveShadow=true;const w=new T.Group;w.add(o);g.add(w)};
  tube(2.88,2.8,0,.1,body);tube(2.8,2.8,.1,1.28,body);tube(2.77,2.8,1.28,1.31,st);tube(2.8,2.8,1.31,z-.03,st);tube(2.8,2.77,z-.03,z,st);k.put(g,k.ring(2.77,ri,.4,st),0,0,z-.4);k.put(g,k.ring(ro-.04,ro-.055,.004,'#5d6365'),0,0,z);
  k.put(g,k.cyl(ri,.02,pit),0,0,z-.41);k.put(g,k.ring(ri,ri-.08,.2,'#101213'),0,0,z-.39);k.put(g,k.ring(1.33,1.25,.14,'#15181a'),0,0,z-.4);k.put(g,k.cyl(1.25,.02,'#0c0e0f'),0,0,z-.39);
  for(const [a,w]of[[.28*PI,.42*PI],[.96*PI,.3*PI],[1.74*PI,.33*PI]]){const s=new T.Shape;s.absarc(0,0,ri+.01,a,a+w);s.absarc(0,0,ri-.13,a+w,a,true);k.put(g,k.ext(s,.09,st,.01),0,0,z-.16)}
  for(const x of[-1.47,1.47])for(const y of[1.9,-1.9]){k.put(g,k.ring(.235,.21,.006,'#24282a'),x,y,z);k.put(g,k.cyl(.205,.012,st,{seg:40}),x,y,z);k.put(g,k.cyl(.105,.004,'#24282a',{seg:6}),x,y,z+.012)}
  k.put(g,k.cyl(.12,.02,'#b01818'),-2.24,.82,z);k.put(g,k.cyl(.1,.1,st),2.33,0,z);
  {const s=new T.Shape;s.absarc(0,0,1.62,-q-.95,-q+.95);s.absarc(0,0,1.36,-q+.95,-q-.95,true);k.put(g,k.ext(s,.12,'#0a0b0c',.02),0,0,z-.39);for(let i=0;i<11;i++){const a=-q+(i-5)*.161;k.put(g,k.cyl(.045,.05,gold,{seg:14,top:.03}),Math.cos(a)*1.5,Math.sin(a)*1.5,z-.26)}for(const x of[-1.47,1.47])k.put(g,k.screw(.1),x,-.8,z-.38)}
  k.put(g,k.rbox(1.95,1.4,.02,.04,'#101416'),0,0,z-.37);k.put(g,k.screen(1.25,.7,256,(c,w,h)=>{const l=c.createLinearGradient(0,0,w,0);[[0,'#4f7a3a'],[.5,'#5d6a45'],[1,'#5b2f58']].forEach(([o,x])=>l.addColorStop(o,x));c.fillStyle=l;c.fillRect(0,0,w,h)}),0,0,z-.345);
  const mx=2.42;k.part('mount',k.put(FR,g,mx,0,.12),{zoom:15});
  k.put(FR,k.rbox(1.05,2.2,.9,.1,body,.05),mx+2.93,0,.11);const o=new T.Group;o.add(k.rbox(.82,1.72,.1,.05,'#050606'));k.put(o,k.rbox(.78,2.04,.36,.09,'#16181a',.04),.0,0,.08);k.part('lensrel',k.put(FR,o,mx+3.03,0,1.01),{press:1,zoom:11})}

 /* Grip end: two slots for the wrist strap */
 {const b=k.group(null,6.332,-1.98,1.04),g=k.group(b);b.rotation.y=q-.27;for(const y of[-.17,.17]){k.put(g,k.rbox(.52,.2,.012,.1,'#1a1c1e'),0,y,0);k.put(g,k.rbox(.44,.12,.016,.058,'#000000'),0,y,0)}k.part('strap',g,{zoom:8})}

 /* Underside: thread, battery bay and door */
 const down=(x,y,z,p=k.scene)=>{const g=k.face(p==k.scene?null:p,'bottom',x,y,z);return g};
 down(-2.42,-T0+.005,.65).add(quarter());
 {const rim=half(ring(DY),1),hole=half(ring(DY,.2),1).filter(p=>p.x>1.12);hole.push(V(1.12,DY,hole.at(-1).z),V(1.12,DY,hole[0].z),hole[0].clone());const h=hole.map(p=>V(p.x,DY,p.z)),lo=h.map(p=>V(p.x,-2.45,p.z));flat(rim,DY,body,h.slice(0,-1));surf([h,lo],inner);flat(lo.slice(0,-1),-2.45,inner);
  // step between the bay and the fixed part of the underside
  const r=ring(DY),f=r[24],b=ring(DY).filter(p=>Math.abs(p.x-CUT)<1e-3).at(-1);const w=k.box(.012,.17,b.z-f.z-.5,body);k.put(k.scene,w,CUT-.006,DY-.085,(f.z+b.z)/2)}
 const at=(id,o,x,z,y,opt)=>k.part(id,k.group(down(x,y,z)).add(o)&&o,opt);
 const sg=(()=>{const b=down(0,0,0);b.updateWorldMatrix?.(true,false);return b.localToWorld(V(0,1,0)).z>0?1:-1})(),xg=down(0,0,0).localToWorld(V(1,0,0)).x>0?1:-1;
 {const o=new T.Group;o.add(k.rbox(3.2,1.55,.02,.12,'#000000'));k.put(o,k.rbox(3.04,1.4,.3,.08,'#2a2e31',.03),0,0,0);k.put(o,k.rbox(1.0,.7,.006,.06,'#3b4145'),-.75*xg,0,.3);k.put(o,k.box(.5,.08,.05,'#17191b'),1.2*xg,-.5*sg,.27);at('batt',o,3.62,.62,-2.46,{zoom:9})}
 {const o=new T.Group;o.add(k.rbox(2.66,.42,.03,.06,'#17191b'));k.put(o,k.box(2.44,.24,.004,'#000000'),0,0,.03);k.put(o,k.box(2.2,.05,.02,'#5d6365'),0,-.07*sg,.03);at('sd',o,3.95,-.72,-2.46,{zoom:8})}
 {const o=new T.Group;o.add(k.rbox(.56,.95,.05,.05,'#17191b'));const s=[[-.13,-.34],[-.13,.34],[.02,.34],[.13,.26],[.13,-.26],[.02,-.34]].reverse();k.put(o,k.plate(s.map(([x,y])=>[x*1.25,y*1.12]),.02,st,0),0,0,.05);k.put(o,k.plate(s.map(([x,y])=>[x,y]),.004,'#000000',0),0,0,.071);k.put(o,k.box(.05,.46,.01,'#24282a'),-.02,0,.074);at('usb',o,1.62,.72,-2.46,{zoom:7})}
 {const u=k.group(down(1.62,-2.45,.02));for(const y of[0])u.add(k.box(.03,.34,.006,ink));k.put(u,k.cyl(.04,.006,ink),0,-.17,0);k.put(u,k.plate([[-.05,0],[.05,0],[0,.09]],.006,ink,0),0,.16,0);for(const e of[-1,1]){const l=k.box(.11,.022,.006,ink);l.rotation.z=e*.75;k.put(u,l,e*.045,-.03,0);k.put(u,k.cyl(.03,.006,ink),e*.09,.03,0)}u.scale.setScalar(.8)}
 {const o=new T.Group;o.add(k.rbox(.46,.75,.12,.06,'#0b0c0d'));k.put(o,k.rbox(.3,.5,.34,.05,'#e0601a',.03),0,0,.1);for(let i=0;i<3;i++)k.put(o,k.box(.26,.03,.02,'#a8430d'),0,-.12+i*.12,.44);at('tab',o,5.47,.62,-2.46,{zoom:7})}
 {const h=k.group(null,CUT+.12,DY-.06,0),R=ys.filter(y=>y<=DY+1e-4).map(y=>half(ring(y),1).map(p=>V(p.x-CUT-.12,y-DY+.06,p.z)));surf(R,body,null,h);const mv=o=>{o.position.set(-CUT-.12,o.position.y-DY+.06,0);return o};
  mv(flat(half(ring(-T0),1),-T0,body,null,h));mv(flat(half(ring(DY,.03),1),DY,inner,null,h));mv(flat(half(ring(DY,.36),1).filter(p=>p.x>1.5),DY+.03,k.mat('#17191b',two),null,h));
  const c=k.cyl(.07,1.6,st,{seg:18});k.put(h,c,0,.02,.1);
  const u=k.face(h,'bottom',4.0-CUT-.12,-T0-DY+.06,.72),o=new T.Group;u.add(k.frame(1.2,.92,.008,.02,.1,'#2b3033'));u.add(k.rbox(1.12,.84,.006,.08,pit));k.put(o,k.rbox(.86,.56,.06,.06,'#1a1c1e',.015),0,0,0);for(let i=0;i<5;i++)k.put(o,k.box(.05,.5,.03,'#2b3033'),-.3+i*.15,0,.055);k.put(u,o,0,.1*sg,.004);k.part('latch',o,{zoom:8});
  for(const [x,z]of[[2.2,-1.0],[3.9,-1.0]])k.put(h,k.box(.4,.12,.12,'#17191b'),x,.13,z);k.put(h,k.rbox(.9,.4,.1,.05,'#24282a'),3.0,.12,.5);
  door=f=>{h.rotation.z=-f*1.85}}
}
/* Search by task: every step comes from the manual page in p. */
const tasks=[
 {n:'Record a clip',say:'start recording, opnemen, film',steps:['Press REC on the top.','Press it again to stop.'],c:['rec'],p:[12]},
 {n:'Format the SD card',say:'erase, wissen, kaart formatteren',steps:['Press MENU to open the dashboard.','Select Format Disk with the arrow buttons and press OK.','Choose HFS+ or exFAT.','Choose “Yes, format my disk” to go on, or Cancel to stop.','Wait until the screen says Complete, then select Done.'],c:['menu','arrows','ok','sd'],go:'Format Disk',p:[10]},
 {n:'Change the ISO',say:'gain, sensitivity, brighter, darker, too dark, noise, lichtgevoeligheid, lower gain, raise gain',steps:['Hold MENU to go straight to Settings and open the Camera page.','Go to ISO and change it with the left and right buttons.','800 is the best setting. 1600 suits low light but can show noise. 400 or 200 suits bright light.'],c:['menu','arrows'],go:'ISO',p:[20,21,22]},
 {n:'Open or close the iris',say:'aperture, exposure, too bright, too dark, diafragma, belichting',steps:['Press IRIS once to let the camera set the exposure.','Then press the left and right buttons to set the iris by hand.'],c:['iris','arrows'],p:[35]},
 {n:'Check the focus',say:'autofocus, sharp, blurry, peaking, zoom in, scherpstellen',steps:['Press FOCUS once to focus with an autofocus lens.','Press FOCUS twice quickly to show green edges around what is sharp. With a manual lens, press it once.','Press OK twice to zoom in, and twice again to zoom out.'],c:['focus','ok'],p:[36]},
 {n:'Choose the recording format',say:'raw, prores, codec, opnameformaat',steps:['Press MENU and choose Settings.','Open the Recording page and choose the format with the selection arrows.','Press MENU twice to leave the menu.'],c:['menu','arrows'],go:'Recording format',p:[13]},
 {n:'Play back a clip',say:'watch the recording, afspelen, terugkijken',steps:['Press play.','Hold forward or reverse to go through the clip faster.'],c:['play','next','prev'],p:[14]},
 {n:'Give a clean picture on HDMI',say:'clean feed, no overlays, hide text, schoon beeld',steps:['Open Settings and go to the Display page.','Set HDMI overlay to Off.'],c:['menu','hdmi'],go:'HDMI overlay',p:[29]},
 {n:'Enter clip notes on the slate',say:'metadata, scene, take, klapper',steps:['Press OK once to show the slate.','Select the text you want to change, press OK and type with the arrow buttons and OK.','Select Save and press OK.'],c:['ok','arrows'],go:'Metadata',p:[38]},
 {n:'Change the menu language',say:'taal wijzigen, dutch, english',steps:['Hold MENU to go straight to Settings.','Open the Display page and select Language.','Choose with the left and right buttons and press OK.'],c:['menu','arrows','ok'],go:'Language',p:[29]},
 {n:'Put in a battery',say:'replace battery, batterij plaatsen, accu',steps:['Push the battery door release under the camera towards the lens.','Point the gold contacts inwards and the white arrow at the lens. Hook the battery under the orange tab and push until it presses into place.','Close the door and slide the release back to lock it.'],c:['latch','batt','tab'],p:[6]},
 {n:'Update the camera software',say:'firmware, usb, bijwerken',steps:['Install the latest Blackmagic Camera Setup software on your computer.','Open the battery door and connect the Mini USB port to the computer.','Start Blackmagic Camera Setup and follow the steps on the screen.'],c:['usb'],p:[59]}
];

Guide(BMLive({
 title:'Blackmagic Pocket Cinema Camera (first model)',maker:'Blackmagic Design',intro:'Every button, connector and menu setting, explained from the official manual.',example:'peaking',
 manual:{url:'https://documents.blackmagicdesign.com/UserManuals/BlackmagicCinemaCamerasManual.pdf',name:'Blackmagic Compact Cameras manual',date:'May 2018',size:'29 MB',offset:0},
 sources:[{n:'Published dimensions (scale of the 3D model only)',url:'https://sansmirror.com/cameras/older-mirrorless-camera/other-older-mirrorless/blackmagic-design-pocket.html'}],
 dist:19,center:[0,0,-.4],floor:-3.32,
 views:{back:{n:'Screen',az:-16,el:14,open:0},lens:{n:'Lens',az:205,el:14,open:0},ports:{n:'Connectors',az:-62,el:12,open:0,t:[-1.5,-.3,0]},top:{n:'From above',az:-12,el:58,open:0},under:{n:'Battery bay',az:35,el:-52,open:1,d:23,t:[.6,-1.4,-.4]},door:{n:'Underside',az:20,el:-60,open:0}},
 groups:[{id:'back',n:'Back',zoom:9},{id:'top',n:'Top',zoom:9},{id:'ports',n:'Connectors',zoom:9},{id:'lens',n:'Lens side',zoom:14},{id:'door',n:'Door and strap',zoom:9,open:0},{id:'bay',n:'Behind the door',zoom:9,open:1}],
 door:{open:'Open battery door',close:'Close battery door',set:f=>door?.(f)},
 controls,tasks,menus,build,
 gaps:['It gives no sizes. The scale comes from published dimensions (12.8 x 6.6 x 3.8 cm).',
  'It shows the back and top square-on. The connector side, lens side, underside and battery bay appear only in perspective, so positions there can be a millimetre or two off.',
  'It mentions built-in stereo microphones and a speaker but doesn’t say where they are. It also doesn’t explain the three small openings above the lens.',
  'It doesn’t describe the 1/4 inch threads on the top and underside.',
  'It names no connector type for the USB port. The model shows a Mini-B port, going by the drawing.',
  'It doesn’t list the menu languages.',
  'Not documented, so only an indication on the model: colours, screw types, the depth of the ports, the inside of the lens mount and the layout inside the battery bay.']
},{base:'p1'}));
}
