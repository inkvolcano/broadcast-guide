/* GoPro HERO12 Black. Shape measured from GoPro's product photos and published size, text from the manual. */
const door={open:'Open the door',close:'Close the door',set(){}};
const ADO='https://www.adorama.com/col/productManuals/GPHERO12.pdf';
Guide({title:'GoPro HERO12 Black',maker:'GoPro',example:'slow motion',
intro:'Turn the camera, open the battery door and tap any part to read what it does. The touch screen works too.',
manual:{url:ADO,name:'HERO12 Black User Manual',date:'GoPro\'s English manual, 2023, copy at the shop Adorama',page:p=>ADO+'#page='+p,
 note:'GoPro\'s own page for its manuals does not link to a file that opens at a page, so the links open a copy of the GoPro manual at the shop Adorama. That PDF has two printed pages on each sheet, and "page" here is the sheet: sheet 4 holds printed pages 6 and 7.'},
sources:[{n:'All GoPro product manuals',url:'https://community.gopro.com/s/productmanuals?language=en_US'},{n:'GoPro: HERO12 Black size and weight',url:'https://community.gopro.com/s/article/HERO12-Black-Camera-Size-And-Weight?language=en_US'},{n:'GoPro: HERO12 Black product page (photos)',url:'https://gopro.com/en/gr/shop/cameras/hero12-black/CHDHX-121-master.html'},{n:'GoPro: HERO13 Black size and weight, with dimension pictures (used for the sides, back and bottom)',url:'https://community.gopro.com/s/article/HERO13-Black-Camera-Size-And-Weight?language=en_US'}],
modelNote:'The front is measured from GoPro\'s own straight photo of this camera, at 71 mm wide and 33.6 mm deep. The sides, back and bottom follow the line drawings in the manual.',
dist:26,center:[0,0,0],floor:-4.6,door,
views:{corner:{n:'Overview',az:-32,el:18,d:27,open:0},front:{n:'Front',az:0,el:0,d:25,open:0},back:{n:'Back',az:180,el:0,d:25,open:0},mode:{n:'Mode side',az:90,el:0,d:19,open:0},side:{n:'Door side',az:-90,el:0,d:19,open:0},inside:{n:'Inside',az:-62,el:6,d:22,t:[-3,-.3,0],open:1},top:{n:'Top',az:0,el:84,d:22,open:0},bottom:{n:'Bottom',az:0,el:-86,d:22,open:0}},
extras:[{id:'fingers',n:'Folding fingers down',floor:-5.4},{id:'batt',n:'Battery',on:true}],
groups:[{id:'front',n:'Front',zoom:14},{id:'top',n:'Top',zoom:13},{id:'side',n:'Mode button side',zoom:12},{id:'back',n:'Back',zoom:18},{id:'door',n:'Door',zoom:15},{id:'in',n:'Behind the door',zoom:13,open:1},{id:'mount',n:'Bottom and mounting',zoom:13}],
controls:[
{id:'lens',n:'Removable lens',g:'front',what:'The lens. It is removable.',use:'Keep the cover glass clean with a soft, lint-free cloth. Flush dirt between the lens and the ring around it with water or air.',warn:'The glass is strengthened but can still scratch or crack. Do not push anything in around the lens.',spec:[['Photo size','27 megapixel, 8:7']],p:PG([6,106,124]),k:'glass cover optics'},
{id:'fscreen',n:'Front screen',g:'front',what:'Shows the camera status and a live picture, so you can frame yourself.',use:'Swipe down on the rear screen to open the Dashboard and tap the front screen icon to change what it shows.',pos:[['Full Screen','Live picture, cropped to fill the screen'],['Actual Screen','Live picture without cropping'],['Status Only','Status without a picture'],['Screen Off','For dark places. Saves the most battery']],p:PG([6,15,16]),go:'fs',k:'lcd display selfie'},
{id:'fled',n:'Status light, front',g:'front',what:'Shows the camera status. It goes off when charging is done.',use:'Choose which lights blink with Preferences > General > LEDs.',pos:[['All On','Default'],['All Off','No lights'],['Front Off Only','Only the rear light']],p:PG([6,11,90]),k:'led tally red'},
{id:'fmic',n:'Microphone, front',g:'front',what:'One of the three microphones that record the sound of your video.',use:'After water or dirt, shake the camera or blow on the holes.',warn:'Do not use compressed air. It can damage the waterproof membranes inside.',p:PG([6,106,143]),k:'mic sound holes'},
{id:'shutter',n:'Shutter button',g:'top',what:'Starts and stops recording, or takes a photo.',pos:[['Press, camera on','Starts recording. Press again to stop. In Photo mode each press takes a photo'],['Press, camera off','QuikCapture: turns on and records at once'],['Hold Mode, press Shutter','Opens a menu on the front screen, for use under water'],['In that menu','Selects the preset']],p:PG([6,20,21,24]),try:[['Press','shutter'],['Press with the camera off','off']],k:'record rec photo start stop'},
{id:'mode',n:'Mode button',label:'mode',g:'side',what:'Turns the camera on and off and switches between Video, Photo and Time Lapse.',pos:[['Press, camera off','Turns it on'],['Press, camera on','Switches mode, or returns to the capture screen'],['Press while recording or playing','Adds a HiLight Tag'],['Hold 3 seconds','Turns the camera off'],['Hold 10 seconds','Restarts a camera that does not respond. Settings stay the same']],p:PG([7,14,18,19,22,97]),try:[['Press','mode'],['Hold 3 seconds','hold']],k:'power on off highlight'},
{id:'drain',n:'Drain microphone',g:'side',what:'One of the camera\'s microphones.',warn:'Do not try to open it. It looks like a door but is not one.',p:PG(7),k:'mic water'},
{id:'rscreen',n:'Rear touch screen',g:'back',what:'Shows the picture and holds all settings.',pos:[['Tap','Selects an item'],['Swipe left or right','Switches between Video, Photo and Time Lapse'],['Swipe down','Opens the Dashboard'],['Swipe up','Opens your last shot and the Media Gallery'],['Press and hold','Opens Exposure Control'],['Tap the picture','Hides or shows the status and icons']],warn:'It works when wet, but not under water. Use the two buttons there.',p:PG([7,17,18,103]),go:'capture',k:'lcd display menu dashboard'},
{id:'rled',n:'Status light, rear',g:'back',what:'Shows the camera status, like the light at the front.',p:PG([7,90]),k:'led'},
{id:'door',n:'Door',g:'door',what:'Closes the battery, card slot and USB-C port. With the door locked the camera is waterproof to 10 m (33 ft).',use:'To take the door off, open it until it is horizontal and pull it out gently until it snaps off. To put it back, line it up with the small silver bar and press until it snaps in.',warn:'Keep the seal free of dirt. The camera is not waterproof with the door open or off, and the battery could slide out.',p:PG([6,10,12,103,104,105,106]),k:'waterproof seal battery cover'},
{id:'latch',n:'Door latch',g:'door',what:'Locks the door. Unlock the latch, then flip the door open.',use:'Check that it is closed and locked before you use the camera.',p:PG([6,10,12]),k:'lock open'},
{id:'batt',n:'Battery',g:'in',x:'batt',what:'The rechargeable Enduro battery. Charging takes about 3 hours.',use:'Its health is in Preferences > About > Battery Info.',warn:'Other batteries may fit, but can limit performance, void the warranty and cause fire.',spec:[['Working temperature','-10 to 35 °C (14 to 95 °F)'],['Charging temperature','0 to 35 °C (32 to 95 °F)']],p:PG([6,9,11,95,108]),k:'enduro power charge'},
{id:'sd',n:'microSD card slot',g:'in',off:'batt',what:'Holds the card for your videos and photos. It is inside the battery opening.',use:'Turn the camera off and take the battery out. Insert the card with the label facing the battery compartment. Press it in with a fingernail to eject it.',spec:[['Card type','microSD, microSDHC or microSDXC'],['Speed class','V30, UHS-3 or higher'],['Size','Up to 1 TB']],p:PG([6,8,10,96]),go:'sd',k:'memory card storage'},
{id:'usb',n:'USB-C port',g:'in',what:'Charges the battery and connects the camera to a computer, phone or power source.',use:'You can record while the camera runs on USB power. The battery then does not charge until you stop recording.',warn:'You cannot record while it is connected to a computer.',p:PG([6,11,55,81,107]),k:'charge webcam power cable'},
{id:'fingers',n:'Folding fingers',g:'mount',what:'Two fingers that flip down to hold GoPro mounts.',use:'Flip them down, slide them between the fingers of the mounting buckle and secure them with a thumb screw. This is the strongest way to mount.',p:PG([7,100]),k:'mount thumb screw buckle'},
{id:'thread',n:'1/4-20 mounting threads',g:'mount',what:'Fits most standard camera mounts, such as tripods.',warn:'In rough conditions the camera can come loose. Use the folding fingers there.',p:PG([7,101]),k:'tripod screw'},
{id:'speaker',n:'Speaker',g:'mount',what:'Plays the camera sounds and the sound of your videos.',use:'Set the volume of the beeps in Preferences > General > Beep Volume.',p:PG([7,73,90]),k:'sound volume beep'},
{id:'tmic',n:'Microphone, top',g:'top',what:'A small hole in the top, one of the three microphones.',p:PG([6,143]),k:'mic'}],
menus:MENUS,
tasks:[
{n:'Turn the camera on or off',say:'power, start up, aanzetten, uitzetten',steps:['Press the Mode button to turn the camera on.','Hold the Mode button for 3 seconds to turn it off.'],c:['mode'],p:[8]},
{n:'Record a video',say:'film, opnemen, filmen',steps:['With the camera on, press the Shutter button to start.','Press it again to stop.'],c:['shutter'],go:'set.video',p:[11]},
{n:'Record at once from a camera that is off',say:'quikcapture, quick start, snel opnemen',steps:['Press the Shutter button. The camera turns on and records.','Press it again to stop. The camera turns off.'],c:['shutter'],go:'tile.quik',p:[11]},
{n:'Switch to Pro Controls',say:'more settings, all settings, advanced, easy controls, meer instellingen',steps:['Swipe down on the rear screen for the Dashboard.','Swipe left and tap Controls. It switches between Easy and Pro.'],c:['rscreen'],go:'dev',p:[17]},
{n:'Lower the gain (ISO)',say:'less noise, sensitivity, iso, gain, minder gain, ruis',steps:['Use Pro Controls.','Tap the Settings shortcut and scroll down to Protune.','Choose a lower ISO Maximum. A lower value gives a darker picture with less noise.'],c:['rscreen'],p:[21,70]},
{n:'Make the picture brighter or darker',say:'exposure, too dark, too light, te donker, belichting',steps:['Press and hold the rear screen until brackets appear.','Tap the plus and minus icon for EV Comp.','Slide up for brighter or down for darker.'],c:['rscreen'],go:'evc',p:[31,32]},
{n:'Set the white balance',say:'color temperature, too blue, too yellow, witbalans, kleur',steps:['Use Pro Controls.','Tap the Settings shortcut and scroll down to Protune.','Choose White Balance.'],c:['rscreen'],p:[21,68,69]},
{n:'Record in Log',say:'gp-log, 10-bit, color grading, flat picture, kleurcorrectie',steps:['Swipe down for the Dashboard.','Swipe left and tap Preferences > Video > Bit Depth. Choose 10-Bit.','In the Pro video settings, set Profile to Log. The colors must be corrected afterwards.'],c:['rscreen'],p:[36,57]},
{n:'Choose what the front screen shows',say:'front display, selfie, voorste scherm',steps:['Swipe down on the rear screen for the Dashboard.','Tap the front screen icon.','Tap Full Screen, Actual Screen, Status Only or Screen Off.'],c:['fscreen'],go:'fs',p:[9]},
{n:'Put in the battery and SD card',say:'memory card, insert, geheugenkaart, batterij plaatsen',steps:['Unlock the door latch and flip the door open.','With the camera off and the battery out, insert the card with its label facing the battery compartment.','Insert the battery.'],c:['latch','sd','batt'],p:[6]},
{n:'Erase the SD card',say:'format, delete everything, formatteren, wissen',steps:['Save your media first. This erases everything.','Swipe down for the Dashboard.','Swipe left and tap Preferences > Reset > Format SD Card.'],c:['sd'],go:'dev',p:[5]},
{n:'Restart a camera that does not respond',say:'frozen, stuck, hangs, crash, vastgelopen',steps:['Hold the Mode button for 10 seconds. Your settings stay the same.'],c:['mode'],p:[49]}],
gaps:['The manual shows a picture of some screens only. The working copy has just those. Every other setting is listed in words, because its layout is not documented.','GoPro publishes a straight photo of the front only. The Shutter button and the microphone hole on top, the depth of the battery opening and the card slot are taken from line drawings and a photo at an angle, so their places are approximate. The sides, back and bottom use the sizes in GoPro\'s dimension pictures of the HERO13 Black, for which GoPro gives the same rear screen, rear glass and depth.','GoPro gives a height of 55 mm. In its front photo the camera without the mounting fingers measures about 51 mm at a width of 71 mm. The model follows the photo.','The blue flecks are different on every camera in GoPro\'s photos. The ones on the model are only an impression.','The manual shows the front screen with Pro Controls only. With Easy Controls, the text at the bottom of the front screen is left out.','The numbers and colors on the screens, such as 9H:59 and 00:12, are those in GoPro\'s pictures. They are not factory settings.','The logos on the camera are left out.','Lens mods and other accessories that are sold separately are not on this page.'],
build(k){
 /* scale: S units per mm. x to the right seen from the front, y up, z to the front. Origin: middle of the 50.8 mm height. */
 const S=.13,T=k.T,BODY=k.mat('#202224',{roughness:.62,envMapIntensity:.65}),DARK=k.mat('#1a1b1d',{roughness:.7,envMapIntensity:.6}),BLK=k.mat('#010101',{roughness:1,envMapIntensity:.08}),GL=k.mat('#030304',{roughness:.22,metalness:0,envMapIntensity:.28}),SIL=k.mat('#b9bdbf',{metalness:.85,roughness:.3}),HW=35.5,TOP=24.6,BOT=-25.4,R=9,CY=(TOP+BOT)/2;
 const put=(p,o,x,y,z)=>k.put(p,o,x*S,y*S,z*S),rb=(w,h,d,r,m,b=0)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),grp=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S);
 /* smooth shell through rounded rectangles: rings [z, w, h, r], caps on both ends when asked */
 const shell=(rings,m,o={})=>{const n=16,P=[],I=[],N=n*4+4;for(const [z,w,h,r] of rings)for(let c=0;c<4;c++)for(let i=0;i<=n;i++){const a=(c+i/n)*Math.PI/2,sx=c==0||c==3?1:-1,sy=c<2?1:-1;P.push((sx*(w/2-r)+Math.cos(a)*r)*S,(sy*(h/2-r)+Math.sin(a)*r)*S,z*S)}
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=a+N,d=b+N;I.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const q=new T.Group,mm=typeof m=='string'?k.mat(m):m,ms=mm.clone();ms.side=T.DoubleSide;ms.shadowSide=T.BackSide;q.add(k.mesh(g,ms));
  for(const [on,j,f] of [[o.back,0,-1],[o.front,rings.length-1,1]])if(on){const [z,w,h,r]=rings[j],s=new T.Shape,p=[];for(let i=0;i<N;i++)p.push(new T.Vector2(P[(j*N+i)*3],P[(j*N+i)*3+1]));s.setFromPoints(p);if(o.hole&&f==1)s.holes.push(new T.Path(o.hole));const e=k.mesh(new T.ShapeGeometry(s),ms);e.position.z=z*S;q.add(e)}return q};
 const E=(i,r=R)=>[HW*2-2*i,TOP-BOT-2*i,Math.max(.5,r-i)];
 const cam=grp(null);
 const curve=(z0,z1,d)=>{const a=[];for(let t=0;t<=8;t++){const q=t/8*Math.PI/2;a.push([z0+(z1-z0)*Math.sin(q),...E(d*(1-Math.cos(q)))])}return a};
 put(cam,shell([[6.5,...E(0)],...curve(7.2,11,3)],BODY,{front:1,back:1}),0,CY,0);
 put(cam,shell([...curve(-14.2,-16.8,2.8).reverse(),[-13.9,...E(0)]],BODY,{front:1,back:1}),0,CY,0);
 /* middle: slabs, with the battery opening on the left, the recess for the fingers below and the drain microphone on the right */
 const arc=(cx,cy,r,a,b,n=20)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]}),X=HW-R,YT=TOP-R,YB=BOT+R;
 const slab=(pts,z0,z1,m)=>{const g=new T.ExtrudeGeometry(k.shape(pts.map(p=>[p[0]*S,p[1]*S])),{depth:(z1-z0)*S,bevelEnabled:false}),o=k.mesh(g,m);o.position.z=z0*S;cam.add(o);return o};
 const full=i=>[...arc(X,YT,R-i,0,90),...arc(-X,YT,R-i,90,180),...arc(-X,YB,R-i,180,270),...arc(X,YB,R-i,270,360)];
 slab(full(.55),5.9,6.6,BLK);slab(full(.55),-14,-13.3,BLK);slab(full(0),5.45,5.95,DARK);slab(full(0),-13.35,-12.6,DARK);
 const D0=125,TH=1.9,FW=22.95;
 const mid=(cut)=>[...arc(X,YB,R,-90,-49,8),...arc(X,YB,R-1.4,-48,0,10),[HW-1.4,-11.5],[HW,-11.4],...arc(X,YT,R,0,90),...arc(-X,YT,R,90,D0,8),...arc(-X,YT,R-TH,D0,180,10),...(cut?[[-33.6,19.5],[9,19.5],[9,-13],[-33.6,-13]]:[]),...arc(-X,YB,R-TH,180,270,14),[-25.8,BOT+TH],[-25.7,BOT],...(cut?[[-FW,BOT],[-FW,BOT+3.4],[FW,BOT+3.4],[FW,BOT]]:[])];
 slab(mid(0),4.4,5.6,DARK);slab(mid(1),-11.2,4.7,DARK);slab(mid(0),-12.7,-10.9,DARK);
 /* bands that follow the outline: door, latch, drain microphone cover */
 const band=(o,i)=>k.shape([...o,...i.reverse()].map(p=>[p[0]*S,p[1]*S]));
 const strip=(s,z0,z1,m,b=.02)=>{const g=new T.ExtrudeGeometry(s,{depth:(z1-z0)*S-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2});g.translate(0,0,z0*S+b);return k.mesh(g,m)};
 const DM=k.mat('#1a1b1d',{roughness:.8,envMapIntensity:.55}),hx=-32.6,hy=22.2,hinge=grp(cam,hx,hy,0),dr=new T.Group,la=new T.Group;for(const q of [dr,la]){q.position.set(-hx*S,-hy*S,0);hinge.add(q)}
 const Y1=-14.5,Y2=-18.9,Y3=-21.2;
 dr.add(strip(band([...arc(-X,YT,R,D0,180,14),[-HW,Y1]],[...arc(-X,YT,R-TH+.15,D0,180,14),[-HW+TH-.15,Y1]]),-12.4,5.3,DM));
 {const ang=y=>180+Math.asin((YB-y)/R)*180/Math.PI,a2=ang(Y2),a3=ang(Y3),t=TH-.15;
  la.add(strip(band([[-HW+.5,Y1-.15],...arc(-X,YB,R-.5,180,a2,8)],[[-HW+t,Y1-.15],...arc(-X,YB,R-t,180,a2,8)]),-12.4,5.3,k.mat('#0f1011',{roughness:.9,envMapIntensity:.6})));
  la.add(strip(band(arc(-X,YB,R+.55,a2,a3,8),arc(-X,YB,R-t,a2,a3,8)),-12.4,5.3,DM));
  la.add(strip(band([...arc(-X,YB,R,a3+.5,270,14),[-25.85,BOT]],[...arc(-X,YB,R-t,a3+.5,270,14),[-25.85,BOT+t]]),-12.4,5.3,DM))}
 /* seal on the inside of the door */
 {const f=k.face(dr,'rear',(-HW+TH-.1)*S,3.4*S,-3.4*S);const s=k.frame(16*S,34*S,1.2*S,1.1*S,3*S,'#55595c');f.add(s)}
 k.part('door',dr,{n:[-1,0,0],az:.5});k.part('latch',la,{n:[-1,0,0],az:.35,el:-.35});
 door.set=v=>{hinge.rotation.z=-v*Math.PI/2};
 /* behind the door */
 const L=k.face(cam,'front',-33.55*S,0,0); // x on this face = z of the camera
 put(L,k.frame(18*S-.02,35.5*S,.5*S,1*S,2.6*S,'#1c1d1f'),-3.4,3.2,0);
 put(cam,k.put(new T.Group,k.box(1.2*S,.9*S,17*S,SIL)),-31.45,20.55,-3.5);
 const bt=new T.Group;put(bt,(()=>{const o=k.box(35*S,31.6*S,12.4*S,'#111213');return o})(),-14,3.3,-4.6);cam.add(bt);
 {const f=k.face(bt,'front',-31.6*S,3.3*S,-4.6*S);const tab=rb(9.5,13,.35,1.4,k.mat('#2f3134',{roughness:.6}));put(f,tab,-.6,-7.6,.1);tab.rotation.x=.12}
 k.part('batt',bt,{n:[-1,0,0],az:.45});k.extra('batt',bt);
 /* the card slot sits in the front wall of the battery opening */
 const sdg=k.face(cam,'front',-33.5*S,-3*S,3.35*S);sdg.add(k.rbox(1.3*S,12.5*S,.3*S,.5*S,'#8d9294',0));put(sdg,k.box(.6*S,11.2*S,.02,'#000000'),0,0,.3);k.part('sd',sdg,{n:[-1,0,0],az:-.5});
 const us=k.face(cam,'front',-33.6*S,-15.8*S,-3.4*S);{const g=new T.Group;g.add(k.frame(9.8*S,4*S,.5*S,.5*S,1.9*S,SIL));g.add(k.rbox(9*S,3.2*S,.02,1.6*S,'#000000',0));put(g,k.box(6.6*S,.7*S,.4*S,'#4b4f52'),0,0,.02);us.add(g);k.part('usb',g,{az:.35})}
 /* front */
 const F=k.face(cam,'left',0,0,11*S);
 const glass=grp(F,-14,3.8,0);glass.add(rb(31.6,31.4,.12,4.4,BLK));glass.add(rb(31,30.8,.35,4.1,GL,.1));
 const fs=k.screen(26.3*S,26.3*S,440,(g,w,h,s)=>{HERO.front(g,w,h,s)});put(glass,fs,0,0,.38);k.part('fscreen',glass,{az:-.12});
 const rec=[],led=(p,o,id,op)=>{k.part(id,o,op);rec.push(o)};
 {const g=grp(F,-14.05,20.25,0);g.add(rb(4.5,1.5,.05,.7,BLK));g.add(rb(4.1,1.1,.12,.5,k.mat('#1c0b0a',{roughness:.4})));led(F,g,'fled',{az:-.1,el:.1})}
 /* nine microphone holes under the lens */
 {const g=grp(F,19.35,-13.9,0);for(let i=0;i<9;i++){put(g,k.cyl(.5*S,.03,BLK,{seg:20}),(i%3-1)*2,((i/3|0)-1)*2,.012)}k.part('fmic',g,{el:-.1})}
 /* lens */
 {const g=grp(F,19.5,8.4,0),q=(i,r)=>[31.8-2*i,31.8-2*i,r-i],B2=k.mat('#201f1e',{roughness:.62,envMapIntensity:.6});
  g.add(shell([[-.6,...q(1.5,7.4)],[.4,...q(1.5,7.4)],[1.5,...q(0,7.4)],[4.9,...q(.05,7.4)],[5.5,...q(.3,7.4)],[5.8,...q(.9,7.4)],[5.8,...q(2.4,7.4)],[5.4,...q(2.5,7.4)]],B2));
  g.add(shell([[5.35,28.2,28.2,4.9],[5.3,23.2,23.2,2.4]],GL));g.add(shell([[5.36,23.2,23.2,2.4],[5.3,22.6,22.6,2.2]],'#3c4042'));g.add(shell([[1.4,20.6,20.6,1.6],[3.2,21.6,21.6,1.9],[5.3,22.6,22.6,2.2]],k.mat('#030303',{roughness:.9,envMapIntensity:.15}),{back:1}));
  for(const [r,z,h,c] of [[9.9,1.4,.5,'#050505'],[8.1,1.6,1.1,'#0a0a0b'],[7.2,2.2,1.1,'#0b0b0c'],[5.8,2.8,.9,'#08080a']]){const c1=k.cyl(r*S,h*S,k.mat(c,{roughness:.6,envMapIntensity:.2}),{seg:64});put(g,c1,0,0,z)}
  const e=k.mesh(new T.SphereGeometry(5.1*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#0c0716',{roughness:.05,metalness:.5,envMapIntensity:.8}));e.rotation.x=Math.PI/2;e.scale.set(1,.3,1);put(g,e,0,0,3.6);const e2=k.mesh(new T.TorusGeometry(3*S,.12*S,8,48),k.mat('#241a3a',{roughness:.2,envMapIntensity:.6}));put(g,e2,0,0,4.85);
  const m=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.07,roughness:.02,metalness:0,depthWrite:false}),gl=new T.Mesh(new T.PlaneGeometry(23*S,23*S),m);put(g,gl,0,0,5.34);k.part('lens',g,{az:.25})}
 /* back */
 const B=k.face(cam,'right',0,0,-16.8*S),bg=grp(B,0,-.4,0);bg.add(rb(63.7,42.7,.1,5.6,BLK));bg.add(rb(62.7,41.7,.34,5.2,GL,.1));const rs=k.screen(48*S,32*S,960,(g,w,h,s)=>HERO.rear(g,w,h,s));put(bg,rs,2.1,0,.37);k.part('rscreen',bg,{az:.12});
 {const g=grp(bg,-28.4,16.6,.34);g.add(k.cyl(.62*S,.02,'#1c0b0a'));led(bg,g,'rled',{az:.1})}
 k.screens.push(s=>{const on=!!s.rec;for(const o of rec)o.traverse(m=>{if(m.isMesh){m.userData.off??=m.material;m.userData.on??=new T.MeshBasicMaterial({color:'#ff1a12'});m.material=on?m.userData.on:m.userData.off}})});
 /* blue flecks in the paint: an impression, spread at random (fixed seed) */
 {let q=7;const R1=()=>(q=(q*16807)%2147483647)/2147483647,P=[[],[]],add=(f,n,z,ok)=>{for(let i=0;i<n;i++){const x=(R1()-.5)*64,y=(R1()-.5)*43+CY,s=.09+R1()*R1()*.3,a=R1()*7;if(!ok(x,y))continue;const c=P[R1()<.7?0:1],v=[[-s,-s*.3],[s,-s*.45],[s*.7,s*.4],[-s*.6,s*.35]].map(([u,w])=>[(x+u*Math.cos(a)-w*Math.sin(a))*S*f,(y+u*Math.sin(a)+w*Math.cos(a))*S,z*S]);const o=f>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(const j of o)c.push(...v[j])}};
  add(1,620,11.03,(x,y)=>!(x>-30.4&&x<2.4&&y>-12.2&&y<20.4)&&!(x>3&&y>-8)&&Math.hypot(x-19.35,y+13.9)>4);
  add(-1,420,-16.83,(x,y)=>Math.abs(x)>32.4||Math.abs(y+.4)>21.9);
  P.forEach((p,i)=>{if(!p.length)return;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();cam.add(k.mesh(g,k.mat(i?'#4d6472':'#1f86b4',{roughness:.6,envMapIntensity:.4})))})}
 /* top */
 const U=k.face(cam,'top',0,TOP*S,0);
 {const g=grp(U,-13.2,3.6,-.1);const sq=(w,h,d,m,b)=>rb(w,h,d,4.6,m,b);g.add(sq(13.8,10.8,.12,BLK));const c=new T.Group;c.add(sq(12.9,9.9,.95,k.mat('#262524',{roughness:.6,envMapIntensity:.6}),.25));g.add(c);k.part('shutter',g,{press:1,el:.1})}
 {const g=grp(U,-1.6,-2.6,.12);g.add(k.cyl(.55*S,.03,BLK,{seg:20}));k.part('tmic',g,{el:.1})}
 /* mode button side */
 const M=k.face(cam,'rear',HW*S,0,0);
 {const g=grp(M,3.7,-1.95,0);g.add(rb(12.9,12.9,.08,2.9,'#1a1b1d'));const b=new T.Group;b.add(rb(11.8,11.8,.45,2.4,k.mat('#232221',{roughness:.68,envMapIntensity:.6}),.2));const ink=k.mat('#000000',{roughness:1,envMapIntensity:0});const a=k.mesh(new T.TorusGeometry(1.75*S,.27*S,8,40,Math.PI*1.62),ink);a.rotation.z=Math.PI*.69;a.scale.z=.2;put(b,a,0,1.55,.47);put(b,k.box(.5*S,2*S,.012,ink),0,2.9,.5);put(b,k.text('mode',{h:1.7*S,color:'#050505',w:500}),0,-2.5,.55);g.add(b);k.part('mode',g,{press:1})}
 {const a=k.text('12',{h:5.6*S,color:'#28b6f0'}),b=k.text('BLACK',{h:1.35*S,color:'#28b6f0'});a.scale.x=1.45;b.scale.x=1.5;put(M,a,3.4,13.7,.08);put(M,b,3.6,8.8,.08)};
 {const g=new T.Group,v=(r0,r1,a0,a1)=>band(arc(X,YB,r0,a0,a1,12),arc(X,YB,r1,a0,a1,12));
  const s=k.shape([[HW-.15,-12.4],...arc(X,YB,R-.15,0,-32,10),...arc(X,YB,R-1.35,-32,0,10),[HW-1.35,-12.4]].map(p=>[p[0]*S,p[1]*S]));g.add(strip(band([[HW-1.3,-11.55],...arc(X,YB,R-1.3,0,-47,12)],[[HW-1.5,-11.55],...arc(X,YB,R-1.5,0,-47,12)]),-12.55,5.45,BLK,.005));g.add(strip(s,-12.3,5.2,DM));cam.add(g);k.part('drain',g,{n:[1,0,0],el:-.1})}
 /* bottom. On this face x is right and y is to the front */
 const Q=k.face(cam,'bottom',0,BOT*S,-3.25*S);
 {const s=k.shape([[-22.95,-7.95],[22.95,-7.95],[22.95,7.95],[-22.95,7.95]].map(p=>[p[0]*S,p[1]*S])),h=new T.Path,r=7.8*S,a=15.1*S;h.absarc(a,0,r,-Math.PI/2,Math.PI/2);h.absarc(-a,0,r,Math.PI/2,Math.PI*1.5);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:3.4*S,bevelEnabled:false,curveSegments:24}),DARK);put(Q,o,0,0,-3.4);
  /* one finger, lying to the right: x = away from the middle */
  const FM=k.mat('#0d0d0d',{roughness:.6,envMapIntensity:.6}),fin=()=>{const s=new T.Shape,p=(x,y)=>s.lineTo(x*S,y*S);s.moveTo(1.9*S,7.5*S);p(14.6,7.5);s.absarc(14.6*S,3.7*S,3.8*S,Math.PI/2,0,true);p(18.4,-3.7);s.absarc(14.6*S,-3.7*S,3.8*S,0,-Math.PI/2,true);p(1.9,-7.5);p(1.9,-4.6);p(6,-4.6);p(6,4.6);p(1.9,4.6);const h=new T.Path;h.absarc(13.4*S,0,2.1*S,0,7);s.holes.push(h);const g=new T.Group;g.add(k.mesh(new T.ExtrudeGeometry(s,{depth:2.9*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:20}),FM));for(const z of [.1,2.75])put(g,k.ring(2.65*S,2.05*S,.2*S,'#44474b'),13.4,0,z);return g};
  for(const d of [0,1]){const a=new T.Group;for(const sd of [1,-1]){const w=new T.Group,f=fin();w.add(f);if(!d){if(sd<0)w.rotation.z=Math.PI;put(a,w,0,0,-3.05)}else{f.rotation.y=-Math.PI/2;put(a,w,sd*3.3+1.5,0,-4.7)}}Q.add(a);k.part('fingers',a,{el:d?.5:.1});k.extra('fingers',a,!d)}
  const t=new T.Group;t.add(rb(11.6,9,2.4,1,FM,.2));put(t,k.ring(4*S,3.15*S,.5*S,'#2f3235'),0,0,2.3);for(let i=0;i<4;i++)put(t,k.mesh(new T.TorusGeometry(3.15*S,.14*S,6,40),SIL),0,0,2.35-i*.0+.1*i);put(t,k.cyl(3.05*S,.02,'#000000'),0,0,2.42);for(const y of [-1,1]){put(t,rb(3.2,2.9,1.6,.5,'#28292c'),0,y*6.1,0);put(t,rb(1.4,2,.2,.6,'#000000'),0,y*6.1,1.6)}put(Q,t,0,0,-3.3);k.part('thread',t,{});
  const sp=new T.Group;for(let i=0;i<8;i++)put(sp,k.box(.75*S,.5*S,.03,'#000000'),19.3,(i-3.5)*1.15,-1.3);put(sp,k.box(1.5*S,10*S,1.4*S,'#17181a'),19.4,0,-2.1);Q.add(sp);k.part('speaker',sp,{n:[0,0,1]})}
}});
