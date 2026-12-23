/* First generation Blackmagic Studio Camera: HD, 4K, 2 and 4K 2.
   Source: Blackmagic Studio Cameras manual, September 2018. Printed page numbers equal PDF page numbers. */
{
const HD=['hd','hd2'],K4=['k4','k42'],G1=['hd','k4'],G2=['hd2','k42'];
const C=(id,n,g,p,what,o={})=>({id,n,g,p:[p].flat(),what,...o});
const controls=[
 C('lcd','10 inch LCD','rear',[9,22],'Shows your own camera picture, the program picture from the switcher, or the menu.'),
 C('tallyback','Rear tally light','rear',[9,24],'Tells the camera operator that this camera is on air.',{spec:[['Brightness','Low, medium or high (medium as delivered)']]}),
 C('focus','Focus button','rear',[9,27],'Focuses automatically, or marks the sharpest parts of the picture with a green edge.',{label:'FOCUS',pos:[['Press once','Auto focus with an auto focus lens. Focus peaking with a manual lens'],['Press twice quickly','Focus peaking with an auto focus lens']],use:'Focus peaking shows on the LCD only, not on the SDI output.'}),
 C('iris','Iris button','rear',[9,28],'Sets the exposure automatically.',{label:'IRIS',pos:[['Video dynamic range','Average exposure for bright and dark parts'],['Film dynamic range','Exposure that protects the brightest part']],use:'For manual exposure, use the up and down arrows.'}),
 C('ptt','Push to talk button','rear',[9,28],'Lets you talk to the control room through your headset.',{label:'PTT',pos:[['Hold','Talk while you hold it'],['Press twice quickly','Hands free talking'],['Press again','Back to hold to talk']]}),
 C('pgm','Program button','rear',[9,28],'Switches the LCD between your own camera and the program picture from the switcher.',{label:'PGM',use:'The program picture has to come in on the SDI input or the optical input.'}),
 C('lut','LUT button','rear',[9,28],'Does nothing yet. The manual says it is not implemented.',{label:'LUT'}),
 C('left','Left arrow','rear',[9,28],'Moves left in the menu, or lowers a value.'),
 C('up','Up arrow','rear',[9,28],'Moves up in the menu. Outside the menu it changes the iris by hand.'),
 C('set','Set button','rear',[10,28],'Confirms what you selected in the menu.',{label:'SET'}),
 C('down','Down arrow','rear',[9,28],'Moves down in the menu. Outside the menu it changes the iris by hand.'),
 C('right','Right arrow','rear',[9,28],'Moves right in the menu, or raises a value.'),
 C('display','Display button','rear',[10,29],'Shows or hides the frame guides and camera information on the LCD.',{label:'DISPLAY',use:'The information includes camera number, video format, shutter speed, white balance, gain and f-stop. The SDI output always stays clean.'}),
 C('menu','Menu button','rear',[10,29],'Opens the menu on the LCD. Then use the arrows and SET.',{label:'MENU'}),
 C('power','Power button','rear',[5,10,29],'Turns the camera on and off.',{pos:[['Press','On'],['Hold','Off']]}),

 C('lanc','LANC remote jack','left',[8,13],'Connects a LANC remote control for iris, zoom and focus.',{spec:[['Connector','2.5 mm stereo jack']],use:'Zoom works only with lenses that have a zoom motor. The manual lists four Panasonic and Olympus lenses.'}),
 C('phones','Headset output','left',[8,13],'Lets you hear program sound and the control room through an aviation headset.',{spec:[['Connector','0.25 inch (6.35 mm) TRS'],['Sound','Channels 15 and 16 of the incoming SDI signal']]}),
 C('hmic','Headset microphone input','left',[8,13],'Microphone of the aviation headset, for talking to the control room.',{spec:[['Connector','0.206 inch TRS'],['Sound','Sent on channels 15 and 16 of the SDI output']]}),
 C('xlr1','Audio input 1','left',[8,13,22],'Balanced input for a microphone or line signal, on SDI channel 1.',{label:'1',spec:[['Connector','XLR'],['Level','Mic low, mic high or line'],['Phantom power','Can be switched on in the Audio menu']],warn:'After you disconnect a phantom powered microphone, wait at least 10 seconds before plugging in one with its own power. Don’t use phantom power with old ribbon microphones.'}),
 C('xlr2','Audio input 2','left',[8,13,22],'Balanced input for a microphone or line signal, on SDI channel 2.',{label:'2',spec:[['Connector','XLR'],['Level','Mic low, mic high or line']],use:'With “Ch 2 Uses Ch 1 Input” on, channel 2 records the sound of input 1 instead.'}),

 C('optical','Optical input and output','right',[9,14,36],'Slot for an optional SFP module, so one optical cable link carries the picture both ways.',{m:HD,label:'OPTICAL OUT / OPTICAL IN',spec:[['Speed','3G-SDI'],['Cable plug','LC'],['Distance','Up to 28 miles']],use:'If SDI and optical inputs are both connected, the camera uses the one connected first.'}),
 C('optical','Optical input and output','right',[9,14,36],'Slot for an optional SFP module, so one optical cable link carries the picture both ways.',{m:K4,label:'OPTICAL OUT / OPTICAL IN',spec:[['Speed','6G-SDI'],['Cable plug','LC'],['Distance','Up to 28 miles']],use:'If SDI and optical inputs are both connected, the camera uses the one connected first.'}),
 C('sdiout','SDI output','right',[6,9,14],'Sends the camera picture to a switcher, monitor or recorder.',{m:HD,label:'SDI OUT',spec:[['Speed','3G-SDI'],['Picture','10 bit 4:2:2'],['Connector','BNC']]}),
 C('sdiout','SDI output','right',[6,9,14],'Sends the camera picture to a switcher, monitor or recorder.',{m:K4,label:'SDI OUT',spec:[['Speed','12G-SDI'],['Picture','10 bit 4:2:2'],['Connector','BNC']]}),
 C('sdiin','SDI input','right',[6,9,14],'Brings in the program picture, tally, talkback and camera control from an ATEM switcher.',{label:'SDI IN',use:'Connect any ATEM SDI output except multi view or down converted ones. Those don’t carry camera control.',spec:[['Connector','BNC']]}),
 C('ref','Reference input','right',[9,14],'Locks the camera to a studio sync signal, so the picture doesn’t jump when you switch between cameras.',{label:'REF',spec:[['Signal','Black burst or tri-level sync'],['Connector','BNC']]}),
 C('dc','Power input','right',[9,15],'Connects the power supply. It also charges the battery inside the camera.',{m:['hd'],label:'+12V',spec:[['Voltage','12 to 24 V'],['Battery','Up to 4 hours, built in']],use:'The camera switches between adapter and battery without a break.'}),
 C('dc','Power input','right',[9,15],'Connects the power supply. It also charges the battery inside the camera.',{m:['k4'],label:'+12V',spec:[['Voltage','12 to 24 V'],['Battery','Up to 3 hours, built in']],use:'The camera switches between adapter and battery without a break.'}),
 C('dc','Power input','right',[9,15],'Connects the power supply. This model has no battery inside.',{m:G2,label:'+12V',spec:[['Voltage','12 to 24 V']],warn:'The camera goes off when the power is unplugged, because there is no internal battery.'}),

 C('tally','Front tally light','front',[8,23],'Shows people in front of the camera that it is on air.',{spec:[['Brightness','Off, low, medium or high (medium as delivered)']],use:'Set the camera number to the matching ATEM input, or the wrong camera lights up.'}),
 C('lens','Lens mount','front',[5,27],'Takes Micro Four Thirds lenses. Compatible lenses let the camera control iris and focus.',{use:'Line up the dots and turn the lens clockwise until it locks. To remove it, hold the locking button and turn until the dot is at 12 o’clock.',warn:'Turn the camera off before you change the lens. Keep the dust cap on when no lens is attached.'}),

 C('usb','USB port','bottom',[10,33],'Connects to a computer to update the camera software with Blackmagic Camera Setup.',{spec:[['Connector','USB 2.0 Mini-B, under a cover']]}),
 C('mount38','Bottom mounting points','bottom',34,'Screw threads for a pedestal or tripod plate.',{spec:[['3/8 inch','2']]}),
 C('mount14','Side and top mounting points','bottom',34,'Screw threads for the sun shade, microphones, batteries or remote controls.',{spec:[['1/4 inch','10, on the sides and the top. The model shows the six on the sides']],use:'The folding sun shade that comes with the camera screws on here with six thumbscrews: two on top and two on each side.'})
];
const S=(n,p,what,opts,m)=>({n,what,opts,p:[p].flat(),m});
const menus={title:'Menus',intro:'Press MENU, choose a tab and a setting with the arrows, and confirm with SET.',tabs:[
 {n:'Camera',p:19,items:[
  S('Video format',[19,20],'Picture size and frame rate of the camera.','720p, 1080i and 1080p, up to 60 frames per second',HD),
  S('Video format',[19,20,21],'Picture size and frame rate of the camera.','720p, 1080i, 1080p and 2160p (Ultra HD), up to 60 frames per second',K4),
  S('Gain',19,'Makes the picture brighter in low light.','0 dB (default) to 18 dB, in 6 dB steps'),
  S('Detail',19,'Sharpens the live picture.','Off, Default, Medium, High'),
  S('White balance',20,'Matches the colour of the light. Low numbers suit lamps, about 5000 to 5600K suits a sunny day.','18 presets from 2500K to 8000K'),
  S('Shutter speed',20,'Controls how long each frame gets light. Works together with gain.','15 speeds from 1/50 to 1/2000 second'),
  S('Dynamic range',[19,28],'Listed in the menu picture. It also decides how the iris button sets exposure.','Video, Film'),
  S('Language',19,'Language of the menu. The manual shows it but doesn’t explain it.')]},
 {n:'Audio',p:21,items:[
  S('Audio input',21,'Chooses the built-in microphones or the two XLR inputs.'),
  S('Microphone level',22,'Recording level of the built-in stereo microphone, used when nothing external is connected.'),
  S('Input levels',22,'Tells the camera what is connected to the XLR inputs. The wrong choice sounds almost silent or distorted.','Line, Mic Low, Mic High'),
  S('Ch 1 input',22,'Level of XLR input 1.'),
  S('Ch 2 uses Ch 1 input',22,'Puts the sound of input 1 on both channels. Handy with a single microphone. Turn it off for stereo.','On, Off'),
  S('Ch 2 input',22,'Level of XLR input 2.'),
  S('Phantom power',22,'Power for condenser microphones over the XLR cable. It switches off by itself when the input level is set to line.','On, Off')]},
 {n:'Monitoring',p:22,what:'Settings for the LCD and the tally lights.',items:[
  S('Brightness',23,'Brightness of the LCD.','60% as delivered'),
  S('Zebra',23,'Draws diagonal lines over areas brighter than the level you choose.','Medium as delivered'),
  S('Focus peaking',23,'Strength of the focus peaking lines. Choose a lower level with a very sharp lens.','Off, Low, Medium (default), High'),
  S('Front tally brightness',23,'Brightness of the front tally light.','Off, Low, Medium (default), High'),
  S('Rear tally brightness',24,'Brightness of the rear tally light.','Low, Medium (default), High')]},
 {n:'Studio',p:24,items:[
  S('Camera number',24,'Must match the ATEM input this camera is connected to, so it gets the right tally.','1 to 99, 1 as delivered'),
  S('Reference source',25,'Which signal the camera locks to: the SDI input or the reference input. Changing it usually causes a short glitch.','Program, External'),
  S('Reference timing',25,'Fine adjustment of the timing.','Lines, pixels'),
  S('Headset level',25,'Volume in your headset.','50% as delivered'),
  S('Headset mic level',25,'Level of your headset microphone.','50% as delivered'),
  S('Program mix',25,'Mixes camera or program sound with talkback in your headset. You hear whichever picture is on the LCD.','0% as delivered')]}
]};
const gaps=[
 'It uses one set of drawings for all four versions, so all four models here have the same shape. Differences in connector speeds, video formats and battery do come from the manual.',
 'It gives no sizes. The scale of the model comes from the dimensions in a shop listing (10.05 x 7.66 x 4.47 inches), and the drawings match those within 2 percent.',
 'It doesn’t explain the Dynamic Range and Language settings that are visible in the menu picture.',
 'It calls the audio inputs “1/4 inch XLR”. The drawing shows normal three pin XLR connectors.',
 'It mentions built-in stereo microphones but not where they are. So this guide does not point at them. It also does not explain the two small openings above the lens.',
 'The optical module is shown fitted, as in the drawings, but it is an optional extra.',
 'It doesn’t describe the ventilation openings. The bottom drawing labels one of them “FAN”.',
 'The folding sun shade isn’t modelled, because the manual shows it in perspective only, without sizes.',
 'The manual counts ten 1/4 inch threads on the sides and the top. The three on each side are on the model. The ones on top are left out, because no official drawing shows their exact place. Colours and the depth of the ports are not documented, so on the model they are only an indication.'];

/* 3D model. 1 unit = 1 inch. Every position is read from the square-on drawings on pages 8 to 10 at 96.5 drawing pixels per inch.
   -x = lens, +z = side with the audio inputs, y 0 = middle of the body. The screen half leans back by 8 degrees. */
function build(k,model){
 const T=k.T,PI=Math.PI,q=PI/2,LEAN=.141,X0=1.58;
 const body=k.mat('#0b0c0d',{roughness:.5,metalness:0,side:T.DoubleSide,shadowSide:T.DoubleSide}),dark='#070809',pit='#020303',ink='#e9eceb',st=k.mat('#a8afb2',{metalness:.85,roughness:.26}),gold=k.mat('#b98f35',{metalness:.8,roughness:.3});
 const lerp=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),V=(...a)=>new T.Vector3(...a),A=k.scene;
 const dscrew=(r,n=6)=>{const g=new T.Group;g.add(k.ring(r*1.12,r*.97,.012,pit),k.cyl(r,.02,'#1a1d1f',{top:r*.93,seg:40}));k.put(g,k.cyl(r*.42,.004,'#000000',{seg:n}),0,0,.02);return g};
 const surf=(rs,mat,flip,skip)=>{const m=rs[0].length,v=[],ix=[];rs.forEach(r=>r.forEach(p=>v.push(p.x,p.y,p.z)));for(let i=0;i<rs.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;if(skip&&skip(rs[i][j],rs[i+1][j+1]))continue;flip?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;return o};
 // rounded polygon [z,y,r] with the same number of points for every outline
 const rp=v=>{const o=[];v.forEach((p,i)=>{const a=v.at(i-1),b=v[(i+1)%v.length],to=e=>{const l=Math.hypot(e[0]-p[0],e[1]-p[1]),d=Math.min(p[2]*.8,l*.45);return[p[0]+(e[0]-p[0])*d/l,p[1]+(e[1]-p[1])*d/l]},s=to(a),e=to(b);for(let n=0;n<=8;n++){const t=n/8,m=(1-t)**2,u=2*t*(1-t),w=t*t;o.push([m*s[0]+u*p[0]+w*e[0],m*s[1]+u*p[1]+w*e[1]])}});
  const c=[];o.forEach((p,i)=>{const b=o[(i+1)%o.length],n=i%9==8?44:1;for(let j=0;j<n;j++)c.push([lerp(p[0],b[0],j/n),lerp(p[1],b[1],j/n)])});c.push(c[0]);return c};
 const sym=h=>[...h,...h.slice().reverse().map(([z,y,r])=>[-z,y,r])];

 /* Camera block: front outline and the wider outline where it meets the screen half */
 const Bo=rp(sym([[1.92,1.95,.55],[2.57,-2.76,.3],[1.68,-3.73,.25]])),Bi=rp(sym([[1.83,1.5,.42],[2.27,-2.68,.3],[1.4,-3.69,.25]])),xs=y=>lerp(-.75,.03,(1.88-y)/5.6);
 const br=(t,s,x)=>Bo.map((o,i)=>{const p=[lerp(o[0],Bi[i][0],t),lerp(o[1],Bi[i][1],t)],y=lerp(-1.05,p[1],s);return V(x??lerp(xs(p[1]),-2.07,t),y,p[0]*s)});
 const block=surf([br(0,1).map(p=>V(p.x+.5,p.y,p.z)),...Array.from({length:33},(_,i)=>br(i/32*.955,1)),br(.985,.994),br(1,.98,-2.07)],body,false,(a,b)=>{const y=(a.y+b.y)/2,u=(a.x+b.x)/2+1.026+LEAN*(y+.746);return a.z<0&&Math.abs(y+.746)<.93&&Math.abs(u)<.33});A.add(block);
 const front=k.face(null,'front',-2.07);{const p=br(1,.98).slice(0,-1).map(v=>[v.z,v.y]);k.put(front,k.plate(p[1][0]*p[0][1]-p[0][0]*p[1][1]>0?p:p.reverse(),.004,body,0),0,0,-.003)}
 {const g=br(.004,1.0015),h=br(.012,1.0015);A.add(surf([g,h],k.mat(pit),false))}

 /* Screen half: sheared box with a rounded rim; its front bows forward and flares into the block */
 const P=(d,y,z)=>V(X0-LEAN*y+d,y,z),bot=d=>lerp(-3.865,-3.74,-d/1.03),rr=(i,d)=>rp(sym([[5.03-i,3.88-i,.64],[5.03-i,bot(d)+i,.64]])).map(([z,y])=>P(d,y,z));
 A.add(surf([rr(.1,0),rr(.03,-.02),rr(0,-.08),rr(0,-.4),rr(0,-.9),rr(.02,-.97),rr(.07,-1.02),rr(.13,-1.04)],body,true));
 const bow=(y,z)=>{const b=bot(-1.04)+.13,t=3.75,e=cl(Math.min(4.9-Math.abs(z),y-b,t-y)/.5);return .17*(1-(z/5)**2)*Math.sin(e*q)};
 {const t=3.75,b=bot(-1.04)+.13,rs=[],r=.52,w=4.9;for(let i=0;i<=60;i++){const u=i/60,y=lerp(b,t,u<.2?u*.33:u>.8?1-(1-u)*.33:lerp(.066,.934,(u-.2)/.6)),c=Math.min(y-b,t-y),W=c<r?w-r+Math.sqrt(Math.max(0,r*r-(r-c)**2)):w,row=[];
   for(let j=0;j<=60;j++){const z=lerp(-W,W,j/60);row.push(P(-1.04-bow(y,z),y,z))}rs.push(row)}
  A.add(surf(rs,body,true));
  // curved foot of the block
  const n=Bo.map((p,i)=>{const a=Bo[(i+Bo.length-2)%(Bo.length-1)],b=Bo[(i+1)%(Bo.length-1)],d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),s=-1;return[s*-d[1]/l*-1,s*d[0]/l*-1]}),sg=n[5][1]>0||n[3][0]>0?1:-1,fr=[];for(let i=0;i<=14;i++){const a=i/14*q;fr.push(Bo.map(([z,y],j)=>{const nz=n[j][0]*sg,ny=n[j][1]*sg,K=lerp(.5,1.05,cl(ny)),e=K*(1-Math.cos(a)),Y=Math.max(-3.74,y+ny*e),Z=z+nz*e,o=bow(Math.max(Y,-3.6),Z);return P(-1.04-o-.72*(1-Math.sin(a))+(i==14?.02:0),Y,Z)}))}A.add(surf(fr,body))}
 k.scene.updateMatrixWorld(true);
 const meshes=[];A.traverse(o=>{if(o.isMesh)meshes.push(o)});const ray=new T.Raycaster;
 // places a flat part on the outside of the body, seen square on along d
 const seat=(o,p,d,up,lift=0,par=A)=>{ray.set(p,d);const h=ray.intersectObjects(meshes)[0];if(!h)throw Error('no surface '+[p.x,p.y,p.z]);const n=h.face.normal.clone();if(n.dot(d)>0)n.negate();const x=V().crossVectors(up,n).normalize(),y=V().crossVectors(n,x),g=new T.Group;g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,n));g.position.copy(h.point).addScaledVector(n,lift);g.add(o);par.add(g);return g};
 const UP=V(-LEAN,1,0),Lx=p=>(p-1290)/96.5,Ly=p=>(397-p)/96.5,Rx=p=>(227-p)/96.5,Ry=p=>(1192-p)/96.5;
 const onL=(o,px,py,l=0,up=UP)=>seat(o,V(Lx(px),Ly(py),8),V(0,0,-1),up,l),onR=(o,px,py,l=0,up=UP)=>seat(o,V(Rx(px),Ry(py),-8),V(0,0,1),up,l),txt=(s,h)=>k.text(s,{h,color:ink}),UU=V(0,1,0);
 const usb=()=>{const o=new T.Group;o.add(k.rbox(.14,.4,.03,.069,st));k.put(o,k.rbox(.1,.345,.006,.049,'#000000'),0,0,.028);k.put(o,k.rbox(.03,.27,.012,.01,'#24282a'),0,0,.03);for(let i=0;i<10;i++)k.put(o,k.box(.006,.014,.003,gold),.018,-.115+i*.0255,.04);return o},
  lock=()=>{const o=new T.Group;o.add(k.ring(.095,.06,.02,st),k.ring(.06,.035,.012,'#33383b'),k.cyl(.036,.003,'#000000'));return o},
  bnc=()=>{const o=new T.Group;o.add(k.ring(.31,.22,.05,st),k.ring(.235,.19,.47,st),k.ring(.255,.2,.03,st),k.cyl(.19,.02,'#57544a'),k.ring(.1,.045,.26,k.mat('#8d897a')),k.cyl(.035,.34,gold));k.put(o,k.ring(.225,.19,.05,st),0,0,.2);for(const s of[-1,1]){const l=k.cyl(.035,.07,st,{seg:12});l.rotation.y=s*q;k.put(o,l,s*.22,0,.36)}for(let i=0;i<8;i++)k.put(o,k.cyl(.012,.02,'#5d6365',{seg:8}),Math.cos(i*PI/4)*.16,Math.sin(i*PI/4)*.16,.01);return o},
  hdmi=()=>{const o=new T.Group,w=[[-.115,.31],[.04,.31],[.115,.23],[.115,-.23],[.04,-.31],[-.115,-.31]];o.add(k.plate(w.map(([x,y])=>[x*1.22,y*1.08]),.025,st,.004));k.put(o,k.plate(w.map(([x,y])=>[x*.86,y*.94]),.005,'#000000',0),0,0,.024);k.put(o,k.box(.04,.44,.02,'#1d2022'),-.01,0,.024);for(let i=0;i<9;i++)k.put(o,k.box(.008,.02,.003,gold),.012,-.17+i*.043,.044);return o},
  rj=()=>{const o=new T.Group;o.add(k.frame(.6,.62,.05,.045,.02,st),k.box(.52,.54,.006,'#000000'));for(let i=0;i<8;i++)k.put(o,k.box(.17,.012,.012,gold),-.13,-.13+i*.038,.012);k.put(o,k.box(.1,.5,.03,'#121415'),-.2,0,.01);k.put(o,k.box(.14,.14,.012,'#0d0e0f'),.18,0,.02);k.put(o,k.box(.1,.1,.02,k.mat('#0f6b34',{emissive:'#06351a'})),.2,.2,.02);k.put(o,k.box(.1,.1,.02,k.mat('#8a7d12',{emissive:'#3d3705'})),.2,-.2,.02);return o},
  xlr=(pins,male)=>{const o=new T.Group;o.add(k.ring(.46,.4,.07,'#17191b'),k.ring(.4,.335,.05,male?'#0c0d0e':'#24282a'),k.cyl(.335,.006,'#000000'));if(!male)k.put(o,k.cyl(.3,.045,'#0b0c0d'),0,0,0);for(const [x,y]of pins)male?k.put(o,k.cyl(.034,.14,st,{seg:14}),x,y,0):k.put(o,k.ring(.05,.033,.006,gold),x,y,.045);if(male)k.put(o,k.box(.04,.2,.1,'#24282a'),.16,-.04,0);
   if(!male){k.put(o,k.rbox(.24,.42,.05,.05,'#131517'),-.58,0,0);k.put(o,k.box(.16,.1,.05,'#131517'),-.42,.1,0);k.put(o,k.rbox(.17,.3,.02,.03,'#24282a'),-.6,0,.045);const t=k.text('PUSH',{h:.07,color:'#aab0b2'});t.rotation.z=q;k.put(o,t,-.6,0,.069);for(const [x,y]of[[.37,.42],[-.4,-.42]]){k.put(o,k.cyl(.12,.05,'#17191b'),x,y,0);k.put(o,k.screw(.075),x,y,.045)}}return o},
  jack=()=>{const o=new T.Group;o.add(k.ring(.13,.075,.04,st),k.ring(.075,.065,.02,gold),k.cyl(.066,.004,'#000000'));return o},
  dc=()=>{const o=new T.Group;o.add(k.ring(.225,.17,.16,st),k.ring(.24,.2,.05,st),k.ring(.17,.12,.12,'#33383b'),k.cyl(.12,.03,'#000000'));for(const x of[-.045,.045])k.put(o,k.cyl(.02,.1,gold,{seg:10}),x,0,0);return o};

 /* Side with the audio inputs */
 const L=(id,o,x,y,p={})=>k.part(id,onL(o,x,y,.004),{zoom:8,...p});
 {const mk=[[1175,295],[1223,282],[1252,465],[1198,465]];mk.forEach((a,i)=>{const b=mk[(i+1)%4],n=Math.hypot(b[0]-a[0],b[1]-a[1])/96.5,ang=Math.atan2(a[1]-b[1],b[0]-a[0]),o=k.box(n,.014,.004,pit),g=new T.Group;o.rotation.z=ang;g.add(o);onL(g,(a[0]+b[0])/2,(a[1]+b[1])/2,.002,UU)})}
 const sj=(r,ri)=>{const g=new T.Group;g.add(k.ring(r,r*.72,.05,'#17191b'),k.ring(r*.74,ri,.035,st),k.cyl(ri+.004,.004,'#000000'));return g};
 L('lanc',sj(.12,.05),1188,323);L('phones',sj(.19,.127),1180,371);L('hmic',sj(.22,.104),1188,435);
 {const c=k.ext((()=>{const s=new T.Shape;s.moveTo(0,0);s.absarc(0,0,.055,q,2*PI,false);s.lineTo(0,0);return s})(),.004,ink,0);onL(c,1214,325,.005);const h=new T.Group,a=new T.Shape;a.absarc(0,0,.065,0,PI);a.absarc(0,0,.05,PI,0,true);h.add(k.ext(a,.004,ink,0));for(const s of[-.057,.057])k.put(h,k.rbox(.03,.06,.004,.01,ink),s,-.02,0);onL(h,1219,372,.005);const m=new T.Group;m.add(k.rbox(.05,.1,.004,.022,ink));k.put(m,k.box(.012,.05,.004,ink),0,-.075,0);k.put(m,k.box(.07,.012,.004,ink),0,-.1,0);onL(m,1226,433,.005)}
 const x3=[[.07,.155],[.15,0],[.0,-.0]].map(a=>a),p3=[[.02,.16],[.02,-.16],[.17,0]];
 L('xlr1',xlr(p3),1197,521);L('xlr2',xlr(p3),1210,615);onL(txt('1',.085),1160,484,.005);onL(txt('2',.085),1174,578,.005);

 /* Side with the video connections */
 const R=(id,o,x,y,p={})=>k.part(id,onR(o,x,y,.004),{zoom:8,...p}),lb=(s,x,y,h=.07)=>onR(txt(s,h),x,y,.005,UU);
 {const g=new T.Group;g.add(k.rbox(.62,.7,.012,.05,pit),k.frame(.6,.68,.5,.035,.03,st));k.put(g,k.box(.54,.62,.38,'#17191b'),0,0,0);for(const s of[-1,1]){const c=k.group(g,.02,s*.145,.38);c.add(k.frame(.42,.26,.13,.025,.02,'#24282a'),k.box(.37,.21,.03,'#050606'));k.put(c,k.ring(.055,.025,.1,'#c9d0d3'),.03,0,0);k.put(c,k.cyl(.02,.11,'#e9eceb'),.03,0,0);k.put(c,k.box(.05,.07,.1,'#17191b'),-.14,.02,0)}R('optical',g,336,1123)}
 lb('OPTICAL OUT',390,1117,.062);lb('OPTICAL IN',382,1145,.062);
  // the three BNC connectors sit in a pit in the wall
 {const g=new T.Group;g.add(k.frame(.9,2.12,.014,.16,.14,body));for(const s of[-1,1]){k.put(g,k.box(.04,1.9,.55,dark),s*.34,0,-.55);k.put(g,k.box(.7,.04,.55,dark),0,s*.94,-.55)}k.put(g,k.box(.7,1.9,.03,dark),0,0,-.56);const w=seat(g,V(-1.026+.46,-.746,-8),V(0,0,1),UP,.002);
  // the seat ray lands beside the pit; move back to its middle
  g.position.x=.46;
  const nut=()=>{const g=new T.Group;g.add(k.cyl(.3,.07,'#8d9699',{seg:6}));const b=bnc();b.position.z=.07;g.add(b);return g};
  for(const [id,y]of[['sdiout',.62],['sdiin',-.05],['ref',-.68]])k.part(id,k.put(g,nut(),.05,y,-.53),{zoom:8})}
 lb('SDI OUT',397,1214);lb('SDI IN',383,1277);lb('REF',370,1338);
 {const g=xlr([[-.13,.08],[.04,.14],[-.11,-.1],[.03,-.17]],1);for(const [x,y]of[[.43,.32],[-.41,-.32]]){k.put(g,k.cyl(.12,.05,'#17191b'),x,y,0);k.put(g,dscrew(.075),x,y,.05)}R('dc',g,325,1419);lb('⊕12V',388,1426,.075)}
 for(let r=0;r<4;r++)for(let c=0;c<14;c++)onR(k.cyl(.036,.006,'#000000',{seg:12}),258+c*10.9+(r%2)*-5+0,1512+r*8.6-c*.3,.002,UU);

 /* Screw covers and 1/4 inch threads on both edges, and the seam between front and rear shell */
 const thr=(r,o=.05)=>{const g=new T.Group;g.add(k.ring(r+o,r,.012,st),k.cyl(r,.004,'#000000'));for(let i=0;i<3;i++)k.put(g,k.ring(r,r-.018,.003,'#5d6365'),0,0,.002+i*.004);return g},M=k.group(null,0,0,0);
 for(const on of[1,-1])for(const [x,y]of[[1291,83],[1377,709]]){const g=new T.Group;g.add(k.rbox(.07,.36,.006,.03,'#000000'));seat(g,V(Lx(x)+.12,Ly(y),on*8),V(0,0,-on),UP,.002)}
 for(const s of[1,-1]){for(const [x,y]of[[1382,255],[1402,398],[1422,541]])seat(thr(.125),V(Lx(x),Ly(y),s*8),V(0,0,-s),UP,.002,M);
  const l=[[1356,40],[1379,180],[1343,216],[1393,583],[1440,611],[1459,752]].map(([x,y])=>[Lx(x)+.0,Ly(y)]);for(let i=0;i<l.length-1;i++){const [a,b]=[l[i],l[i+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.6);for(let j=0;j<n;j++){const c=[lerp(a[0],b[0],(j+.5)/n),lerp(a[1],b[1],(j+.5)/n)],g=new T.Group,o=k.box(.018,Math.hypot(b[0]-a[0],b[1]-a[1])/n+.01,.004,pit);o.rotation.z=s*(Math.atan2(b[1]-a[1],b[0]-a[0])+q);g.add(o);if(Math.abs(c[1])<3.6)seat(g,V(c[0],c[1],s*8),V(0,0,-s),UU,.001)}}}
 k.part('mount14',M,{zoom:16,az:.5,el:.4});

 /* Front of the screen half */
 const Fz=p=>(p-505)/96.5,onF=(o,px,py,l=.002)=>seat(o,V(-8,Ly(py),Fz(px)),V(1,0,0),UP,l);
 for(const [x,y]of[[76,80],[934,78],[76,700],[931,700]])onF(dscrew(.19),x,y);
 {const g=new T.Group;g.add(k.rbox(1.02,.17,.008,.05,pit),k.rbox(.98,.13,.02,.05,k.mat('#5e0d0a',{emissive:'#7a0905',roughness:.3})));for(let i=0;i<5;i++)k.put(g,k.cyl(.018,.004,k.mat('#ff6a55',{emissive:'#ff4030'}),{seg:10}),-.3+i*.15,0,.021);k.part('tally',onF(g,219,87),{zoom:9})}
 onF((()=>{const g=new T.Group;g.add(k.rbox(3.56,.74,.006,.2,pit),k.rbox(3.5,.68,.012,.18,'#101214'));return g})(),505,82);

 /* Lens mount */
 for(const x of[421,590])k.put(front,k.rbox(.13,.05,.006,.02,'#000000'),Fz(x),Ly(317),.001);
 {const g=k.group(front,0,Ly(489),0),tube=(a,b,z0,z1,m)=>{const o=new T.Mesh(new T.CylinderGeometry(b,a,z1-z0,96,1,true),m);o.rotation.x=q;const w=new T.Group;w.add(o);w.position.z=(z0+z1)/2;o.castShadow=true;g.add(w)};
  g.add(k.ring(1.6,1.57,.006,pit));tube(1.15,1.14,0,.11,st);k.put(g,k.ring(1.14,.79,.05,st),0,0,.085);for(let i=0;i<9;i++)k.put(g,k.ring(1.12-i*.034,1.112-i*.034,.003,'#5d6365'),0,0,.135);
  for(const [x,y]of[[448,415],[562,413],[448,565],[562,565]]){const s=k.group(g,Fz(x),Ly(y)-Ly(489),.135);s.add(k.ring(.1,.085,.004,'#3a3f42'),k.cyl(.085,.012,st),);k.put(s,k.cyl(.04,.004,'#24282a',{seg:6}),0,0,.012)}
  k.put(g,k.cyl(.045,.01,'#e01212'),Fz(416),Ly(458)-Ly(489),.136);k.put(g,k.cyl(.045,.04,st),Fz(597),0,.13);
  const wall=k.mat('#0c0d0e',{side:T.DoubleSide,roughness:.8});
  for(const a0 of[.55,2.35,4.25]){const s=new T.Shape;s.absarc(0,0,.8,a0,a0+.95);s.absarc(0,0,.71,a0+.95,a0,true);k.put(g,k.ext(s,.05,st,.005),0,0,.06)}
  k.put(g,k.cyl(.79,.01,'#1b1e20',{seg:64}),0,0,.02);k.put(g,k.ring(.62,.545,.06,'#0a0b0c'),0,0,.02);k.put(g,k.cyl(.54,.012,k.mat('#010202',{roughness:.08}),{seg:64}),0,0,.03);
  {const s=new T.Shape;s.absarc(0,0,.71,-q-.98,-q+.98);s.absarc(0,0,.585,-q+.98,-q-.98,true);k.put(g,k.ext(s,.05,'#0c0d0e',.005),0,0,.04)}for(let i=0;i<11;i++){const a=-q+(i-5)*.165;k.put(g,k.cyl(.022,.014,gold,{seg:12}),Math.cos(a)*.645,Math.sin(a)*.645,.1)}
  k.put(g,k.rbox(.36,.8,.12,.07,'#0f1112',.03),Fz(627),0,0);k.part('lens',g,{zoom:10})}

 /* Rear: screen and buttons, on the leaning plane */
 const lean=k.group(null,X0,0,0);lean.rotation.z=Math.atan(LEAN);const B=k.face(lean,'rear',0),bx=p=>(p-1008)/98,by=p=>(1190-p)/96.5;
 {const o=rp(sym([[4.93,3.8,.56],[4.93,-3.79,.56]])).slice(0,-1);k.put(B,k.plate(o[1][0]*o[0][1]-o[0][0]*o[1][1]>0?o:o.reverse(),.02,body,.0),0,0,-.012)}
 k.put(B,k.frame(8.73,5.56,.05,.1,.09,dark),0,by(1147),.006);k.put(B,k.rbox(8.54,5.37,.012,.04,k.mat('#020303',{roughness:.12})),0,by(1147),.006);
 const old=model=='hd'||model=='k4',four=model[0]=='k';
 k.part('lcd',k.put(B,k.screen(8.46,5.28,1300,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#071019');g.addColorStop(.52,'#173a55');g.addColorStop(.6,'#2d5f7d');g.addColorStop(.61,'#1c1512');g.addColorStop(1,'#5a3d28');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#0d2233';c.fillRect(w*.5,h*.2,w*.36,h*.27);c.strokeStyle='#7ec8e8';c.lineWidth=3;c.strokeRect(w*.5,h*.2,w*.36,h*.27);
  for(const [x,col,sk]of[[.62,'#1f3550','#c99770'],[.76,'#7a2432','#8a5a3c']]){c.fillStyle=col;c.beginPath();c.ellipse(x*w,h*.68,w*.056,h*.15,0,0,7);c.fill();c.fillStyle=sk;c.fillRect(x*w-9,h*.49,18,h*.06);c.beginPath();c.ellipse(x*w,h*.45,w*.02,h*.045,0,0,7);c.fill();c.fillStyle='#1c1310';c.beginPath();c.ellipse(x*w,h*.425,w*.022,h*.032,0,PI,0);c.fill()}
  c.fillStyle='#d5dde0';c.beginPath();c.moveTo(w*.48,h*.66);c.lineTo(w*.9,h*.66);c.lineTo(w*.87,h*.84);c.lineTo(w*.51,h*.84);c.fill();
  const t=(s,x,y,z,a='left',col='#dfe6e8')=>{c.font=`500 ${z}px "Barlow",Arial,sans-serif`;c.textAlign=a;c.fillStyle=col;c.fillText(s,x*w,y*h)};
  c.fillStyle='rgba(0,0,0,.6)';c.fillRect(w*.42,0,w*.58,h*.075);t('CAM 1',.44,.05,24);t(four?'2160p50':'1080p50',.53,.05,24);t('1/50',.64,.05,24);t('5600K',.71,.05,24);t('0dB',.79,.05,24);t('f5.6',.86,.05,24);if(old){c.strokeStyle='#dfe6e8';c.lineWidth=3;c.strokeRect(w*.93,h*.026,w*.035,h*.03);c.fillStyle='#dfe6e8';c.fillRect(w*.934,h*.032,w*.02,h*.018);c.fillRect(w*.966,h*.034,5,h*.013)}
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(w*.46,h*.12,w*.49,h*.78);
  c.fillStyle='rgba(8,11,11,.97)';c.fillRect(0,0,w*.42,h);c.fillStyle='#151a1b';c.fillRect(0,0,w*.42,h*.12);
  c.lineWidth=3;['#e08a2c','#aab4b7','#aab4b7','#aab4b7'].forEach((col,i)=>{const x=w*(.055+i*.104),y=h*.06;c.strokeStyle=c.fillStyle=col;c.beginPath();if(i==0){c.strokeRect(x-20,y-13,40,27);c.arc(x,y,8,0,7);c.stroke()}if(i==1){c.ellipse(x,y-4,7,12,0,0,7);c.moveTo(x-12,y);c.arc(x,y,12,PI,0,true);c.moveTo(x,y+12);c.lineTo(x,y+20);c.stroke()}if(i==2){c.strokeRect(x-18,y-13,36,24);c.moveTo(x-22,y+17);c.lineTo(x+22,y+17);c.stroke()}if(i==3){c.arc(x,y,15,PI,0);c.stroke();c.fillRect(x-19,y-2,8,15);c.fillRect(x+11,y-2,8,15)}});
  t('Camera',.02,.2,28);[['Video Format',four?'2160p50':'1080p50'],['Gain','0dB'],['Detail','Medium'],['White Balance','5600K'],['Shutter Speed','1/50'],['Dynamic Range','Video'],['Language','English']].forEach(([a,b],i)=>{const y=.295+i*.098;t(a,.02,y,25,'left','#b9c4c8');t(b,.315,y,25,'center');for(const [s,d]of[[.235,'◀'],[.395,'▶']]){c.strokeStyle=i?'#6d7a80':'#e08a2c';c.lineWidth=2;c.beginPath();c.arc(w*s,h*y-9,15,0,7);c.stroke();t(d,s,y-.003,14,'center',i?'#9fb0b7':'#e08a2c')}})}),0,by(1147),.022),{zoom:14});
 k.part('tallyback',k.put(B,k.rbox(1.24,.13,.02,.05,k.mat('#7d0c08',{emissive:'#7a0905',roughness:.3})),0,by(849),.006),{zoom:9});
 const tri=r=>g=>{const o=k.plate([[-.075,-.06],[.075,-.06],[0,.08]],.004,ink,0);o.rotation.z=r;g.add(o)},pw=g=>{const a=new T.Shape;a.absarc(0,0,.075,q+.5,q-.5+2*PI);a.absarc(0,0,.058,q-.5+2*PI,q+.5,true);g.add(k.ext(a,.004,ink,0));k.put(g,k.box(.017,.09,.004,ink),0,.045,0)};
 [['focus','FOCUS'],['iris','IRIS'],['ptt','PTT'],['pgm','PGM'],['lut','LUT'],['left',tri(q)],['up',tri(0)],['set','SET'],['down',tri(PI)],['right',tri(-q)],['display','DISPLAY'],['menu','MENU'],['power',pw]].forEach(([id,l],i)=>{const g=new T.Group;g.add(k.rbox(.58,.58,.01,.08,pit));k.put(g,k.rbox(.51,.51,.09,.06,'#131517',.025),0,0,0);const f=k.group(g,0,0,.092);typeof l=='string'?f.add(k.text(l,{h:l.length>5?.066:.08,color:ink})):l(f);k.part(id,k.put(B,g,(617.5+i*64.9-1007)/98,by(1480),.006),{press:1,zoom:8})});

 /* Underside, seen from below: y of the drawing runs from lens to screen */
 const D=k.face(null,'bottom',0,-3.73),wx=p=>-2.07+(p-580)/58.9,wz=p=>(p-400)/58.9;k.scene.updateMatrixWorld(true);
 const o0=D.localToWorld(V(0,0,0)),ex=D.localToWorld(V(1,0,0)).sub(o0),ey=D.localToWorld(V(0,1,0)).sub(o0),at=(px,py)=>{const w=V(wx(py),0,wz(px)).sub(V(o0.x,0,o0.z));return[w.dot(ex),w.dot(ey)]},turn=Math.atan2(-V(1,0,0).dot(ex),V(1,0,0).dot(ey)); // local angle that points to the rear
 const pl=(pts,d,m,z,b)=>{const p=pts.map(a=>at(...a)),s=p.reduce((s,a,i)=>{const c=p[(i+1)%p.length];return s+a[0]*c[1]-c[0]*a[1]},0);return k.put(D,k.plate(s<0?p.reverse():p,d,m,b),0,0,z)},pt=(o,px,py,z,par=D)=>{const [x,y]=at(px,py);return k.put(par,o,x,y,z)};
 pl([[348,587],[452,587],[466,592],[472,606],[489,738],[484,757],[467,773],[333,773],[316,757],[311,738],[328,606],[334,592]],.14,body,0,.02);
 for(const [x,y]of[[355,608],[444,608],[341,741],[459,741]])pt((()=>{const g=new T.Group;g.add(k.ring(.17,.155,.004,pit),k.cyl(.155,.01,'#17191b'));k.put(g,k.cyl(.04,.004,'#000000'),0,0,.01);return g})(),x,y,.142);
 {const g=k.group(D,0,0,0);for(const y of[652,716])pt(thr(.1875,.13),400,y,.142,g);k.part('mount38',g,{zoom:12})}
 {const g=new T.Group;g.add(k.rbox(.66,.78,.02,.09,pit));k.put(g,k.rbox(.62,.74,.045,.08,'#101214',.02),0,0,0);const i=k.group(g,0,.02,.047);i.add(k.box(.014,.26,.004,ink),);const a=k.plate([[-.035,0],[.035,0],[0,.06]],.004,ink,0);k.put(i,a,0,.13,0);k.put(i,k.cyl(.03,.004,ink),0,-.14,0);for(const [s,y]of[[-1,-.05],[1,.02]]){const l=k.box(.09,.014,.004,ink);l.rotation.z=s*.7;k.put(i,l,s*.035,y,0);k.put(i,s<0?k.cyl(.022,.004,ink):k.box(.035,.035,.004,ink),s*.075,y+.055,0)}g.rotation.z=turn+PI;k.part('usb',pt(g,446.5,674.5,.142),{zoom:9})}
 {const G=k.group(null,1.08,-3.74,0);G.rotation.z=-.121;const D2=k.face(G,'bottom',-1.08,0),pt2=(o,x,y,z)=>pt(o,x,y,z,D2),dy=26,pn=(pts)=>D2.add(pl(pts.map(([x,y])=>[x,(y-762)*.82+762+dy-4]),.012,'#0e1011',.0,0));pn([[478,771],[499,735],[650,735],[650,788],[487,788]]);pn([[322,771],[301,735],[150,735],[150,788],[313,788]]);
  for(let r=0;r<4;r++)for(let c=0;c<14;c++)pt2(k.cyl(.035,.006,'#000000',{seg:10}),521+c*6.3+(r%2)*3,775+r*6.6,.011);for(const [x,y]of[[507,764],[484,793],[643,793]])pt2(dscrew(.07),x,y,.011);const f=k.text('FAN',{h:.08,color:ink});f.rotation.z=turn+PI;pt2(f,628,785,.014);pt2(k.rbox(1.2,.42,.006,.05,'#1b1e20'),268,783,.011)}
}

/* Search by task: every step comes from the manual page in p. */
const tasks=[
 {n:'Change the gain',say:'lower gain, raise gain, sensitivity, too dark, noise, versterking, lichtgevoeligheid',steps:['Press MENU and go to Gain on the Camera page.','Choose a value with the arrow buttons: 0 dB up to 18 dB, in steps of 6 dB.','Press SET. More gain helps in low light. 0 dB is the normal setting.'],c:['menu','left','right','set'],go:'Gain',p:[19]},
 {n:'Open or close the iris',say:'aperture, exposure, too bright, too dark, diafragma, belichting',steps:['Press IRIS once to let the camera set the exposure.','Press the up and down buttons to set the iris by hand.'],c:['iris','up','down'],p:[28]},
 {n:'Focus automatically and check it',say:'autofocus, sharp, blurry, peaking, scherpstellen',steps:['Press FOCUS once to focus. The lens must support autofocus.','Press FOCUS twice quickly to show green edges around what is sharp. With a manual lens, press it once.'],c:['focus'],go:'Focus peaking',p:[27]},
 {n:'Change the white balance',say:'colours look wrong, colour temperature, witbalans',steps:['Press MENU and go to White balance on the Camera page.','Choose one of the 18 presets with the arrow buttons.','Press SET.'],c:['menu','left','right','set'],go:'White balance',p:[19,20]},
 {n:'See the switcher’s program picture',say:'return feed, what is on air, retourbeeld',steps:['Press PGM to see the program picture.','Press it again to go back to your own picture.'],c:['pgm','sdiin'],p:[28]},
 {n:'Talk to the control room',say:'talkback, intercom, regie, push to talk',steps:['Hold PTT and talk.','Press PTT twice quickly to talk without holding it. Press it again to go back.'],c:['ptt','phones','hmic'],p:[28]},
 {n:'Make the tally light work with an ATEM switcher',say:'camera number, camera id, red light, tally werkt niet',steps:['Press MENU and open the Studio page, the one with the headphones icon.','Set Camera number to the right number, from 1 to 99.'],c:['menu','tally'],go:'Camera number',p:[24]},
 {n:'Show what is overexposed',say:'zebra, clipping, too bright, overbelicht',steps:['Press MENU and open the Monitoring page.','Turn Zebra on and choose a level with the left and right buttons.'],c:['menu','left','right'],go:'Zebra',p:[22,23]},
 {n:'Switch on phantom power',say:'48 volt, condenser microphone, fantoomvoeding, microphone has no sound',steps:['Press MENU and open the Audio page.','Go to Phantom power and choose on with the arrow buttons. It switches off by itself with the line input level.','After you unplug a microphone, wait at least 10 seconds before you connect one with its own power.'],c:['menu','xlr1','xlr2'],go:'Phantom power',p:[22]},
 {n:'Turn the camera on or off',say:'power, start up, aanzetten, uitzetten',steps:['Press the power button below the screen.','Hold it to switch the camera off.'],c:['power'],p:[5]},
 {n:'Update the camera software',say:'firmware, usb, bijwerken',steps:['Install the latest Blackmagic Camera Setup software on your computer.','Connect the USB port under the camera to the computer.','Start Blackmagic Camera Setup and follow the steps on the screen.'],c:['usb'],p:[33]}
];

Guide(BMLive({
 title:'Blackmagic Studio Camera (first generation)',maker:'Blackmagic Design',intro:'Every button, connector and menu setting of the older Studio Cameras with the 10 inch screen, explained from the official manual.',example:'talkback',
 manual:{url:'https://documents.blackmagicdesign.com/UserManuals/BlackmagicStudioCameraManual.pdf',name:'Blackmagic Studio Cameras manual',date:'September 2018',size:'41 MB',offset:0},
 sources:[{n:'B&H listing with the outside dimensions (scale of the 3D model only)',url:'https://www.bhphotovideo.com/c/product/1044789-REG/blackmagic_design_cinstudmft_uhd_studio_camera_4k.html'}],
 models:[['hd','Studio Camera HD'],['k4','Studio Camera 4K'],['hd2','Studio Camera 2'],['k42','Studio Camera 4K 2']].map(([id,n])=>({id,n,over:{title:'Blackmagic '+n}})),
 dist:22,center:[0,0,0],floor:-3.88,
 views:{rear:{n:'Screen side',az:72,el:10},front:{n:'Lens side',az:-62,el:10},left:{n:'Audio side',az:-8,el:6},right:{n:'Video side',az:188,el:6},top:{n:'From above',az:-60,el:50},under:{n:'Underside',az:-60,el:-50}},
 groups:[{id:'rear',n:'Screen side',zoom:12},{id:'left',n:'Audio side',zoom:11},{id:'right',n:'Video side',zoom:11},{id:'front',n:'Lens side',zoom:14},{id:'bottom',n:'USB and mounting',zoom:14}],
 controls,tasks,menus,gaps,build
},{base:'sc'}));
}
