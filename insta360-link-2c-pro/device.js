/* Insta360 Link 2C Pro: explanations. Page numbers are PDF pages of the official Link 2C Pro & Link 2 Pro User Manual; printed number + 3. */
(()=>{
const C=(g,id,n,what,p,o={})=>({g,id,n,what,p,...o}),W='https://onlinemanual.insta360.com/link2pro/en-us/';
const controls=[
C('front','lens','Lens','The camera itself. It focuses by itself.',4,{spec:[['Sensor','1/1.3 inch'],['Aperture','F1.9'],['Focal length','24 mm equivalent'],['Field of view','83.9° diagonal, 71.4° horizontal'],['Focus','12 cm to infinity'],['Video','4K at 24, 25 or 30 fps. 1080p up to 60 fps'],['Zoom','Digital, up to 4x']],use:'The specifications come from the online manual.',warn:'The privacy switch covers the lens, but it does not switch the microphone off (page 13).',go:'main.zoom',k:'glass focus autofocus blurry resolution 4k angle wide'}),
C('front','indicator-light','Indicator light','The small light in the middle of the front. It shows what the camera is doing.',[4,6,7],{pos:[['Green, steady','Starting, ready, or whiteboard or DeskView active'],['Green, breathing','Checking itself, or looking for a whiteboard'],['Green, 3 fast flashes','Hand sign recognized'],['Cyan, steady','Auto Framing is on'],['Blue, steady','U-Disk Mode'],['Blue, breathing','Updating firmware'],['Blue, flashing','Factory reset'],['Red, steady','Hardware fault'],['Red, 3 fast flashes','Something failed: the update, tracking, finding a whiteboard or a hand sign'],['Off','Sleeping']],k:'led colour ring flashing blinking error tally status green cyan red blue'}),
C('top','microphone','Microphones','Record the sound.',[4,16],{spec:[['Number','2 (online manual)']],pos:[['Standard','Sound around the camera, a little less noise'],['Wide','All voices in front of the camera'],['Focus','Voices within about 1 meter'],['Original','No noise reduction']],use:'You choose the audio mode in the program. You can use the microphones without the camera (page 35).',go:'audio',k:'mic sound audio voice noise'}),
C('front','touch-key','Touch key','The round surface on the right of the front.',10,{pos:[['Tap once','Auto Framing on or off'],['Tap twice','Switches between 1x and 1.5x zoom'],['Tap 3 times, then hold 5 seconds','U-Disk Mode, for firmware updates']],use:'The manual is not clear about one tap: page 10 describes it for both models, page 20 only for the Link 2 Pro.',k:'button tap reset recenter zoom tracking knop'}),
C('back','usb-c','USB-C port','Connects the camera to the computer. It carries picture, sound and power.',[4,9,10],{spec:[['Type','USB-C, USB 2.0 (online manual)'],['Power','5 V, 1 A']],use:'Use the cable from the box. An adapter to USB-A is included.',warn:'Connect it directly to the computer, or to a dock with its own power supply. The serial number is below the port (page 49).',k:'cable plug connect computer power usb-a dock serial number'}),
C('side','privacy-switch','Privacy switch','Slides a cover in front of the lens, so nobody can see you.',[4,13],{warn:'The microphone stays on. Switch it off in Link Controller or in your other program.',use:'The manual does not say which position is open.',k:'cover shutter lens cap block camera privacy'}),
C('mount','magnetic-mount','Magnetic mount','Holds the camera on the edge of a screen, or stands on a tripod.',[5,8,26],{spec:[['Weight with the camera','113.5 g, without it 48.5 g (online manual)']],pos:[['On a screen','Hook the front over the edge and press the leg against the back'],['For DeskView','Tilt the camera forward on the mount']],use:'Put the light of the camera in the middle of the screen, and tilt the mount so that the camera is level.',k:'clip stand monitor laptop bracket holder'}),
C('mount','magnetic-surface','Magnetic surface','The camera sticks to this.',[4,8],{use:'The drawings on page 26 show that this plate tilts forward.',warn:'The camera and the mount contain magnets. Keep them away from pacemakers (page 52).',k:'magnet plate attach'}),
C('mount','screw-hole','1/4" screw hole','For a tripod.',[4,8],{use:'Needed for an upright picture: put the camera on a tripod and turn it on its side.',k:'tripod vertical portrait stand statief thread'})];

const I=(n,what,p,o={})=>({n,what,p,...o});
const tabs=[
{n:'Main window',p:15,what:'The Insta360 Link Controller program for Windows and macOS. The camera also works without it, but with fewer functions.',items:[
 I('Microphone','Chooses the microphone and the audio mode.',[15,16],{go:'main.mic',opts:'Standard, Wide, Focus, Original',k:'sound noise audio pickup'}),
 I('Camera','Aspect ratio, resolution, frame rate and mirroring. You can also switch the preview off.',[15,27],{go:'res1',k:'resolution fps mirror flip 4k format'}),
 I('Auto Framing','The zoom and the picture frame follow you. The camera itself does not turn.',[20,21],{go:'main.tracking',opts:'On, Off',k:'follow auto framing center volgen'}),
 I('Whiteboard','Finds a whiteboard and shows it straight.',[24,25],{go:'main.whiteboard',opts:'Whiteboard, Smart Whiteboard',k:'presentation board teach'}),
 I('DeskView','Shows your desk from above.',26,{go:'main.deskview',opts:'On, Off',k:'overhead document paper'}),
 I('AI Recording','Records a meeting and turns it into text and a summary.',[15,17],{go:'main.airec',use:'Needs an Insta360 account. 300 minutes are free.',k:'transcript meeting notes'}),
 I('Screenshot','Takes a still picture.',15,{go:'main.shot',k:'photo'}),
 I('Record','Records a normal video.',15,{go:'main.rec',k:'video'}),
 I('Scene presets','Saves AI mode, view, effects and image settings together.',15,{go:'main.presets',k:'memory save store recall'}),
 I('Zoom','Zooms in and out digitally.',[15,20],{at:'View',go:'main.zoom',opts:'Up to 4x (online manual)',k:'closer'}),

 I('Remote control','Works the camera from a phone in the web browser.',19,{go:'main.remote',use:'Phone and camera must be on the same Wi-Fi network. Scan the QR code in the program.',k:'phone qr wireless'}),
 I('Virtual camera','A second camera signal with all effects in it.',[9,14,29],{go:'main.virtual',use:'Choose Insta360 Virtual Camera in Zoom, Teams or OBS to see effects there. The program must stay open.',k:'obs zoom teams streamlabs'}),
 I('Toolbar mode','Makes the program a small floating bar.',[19,27],{go:'toolbar',k:'mini compact'})]},
{n:'Auto Framing',p:21,what:'Click the arrow next to Auto Framing. The windows in the manual show a Link 2 Pro, where this is called AI Tracking.',items:[
 I('Smart Composition','How much of you is in the picture. Only while Auto Framing is active.',[21,22],{go:'compose.compose',opts:'Head, Half Body',k:'framing'}),
 I('Head','Shows your head.',21,{go:'compose.head'}),
 I('Half Body','Shows you down to the waist.',21,{go:'compose.half'})]},
{n:'Audio modes',p:16,what:'Click the microphone at the bottom left.',items:[
 I('Standard','Picks up the sound around the camera, with voices forward and a little less noise.',16,{go:'audio'}),
 I('Wide','Brings forward all voices in front of the camera. Less noise and fewer voices from behind.',16,{go:'audio',k:'meeting group stream'}),
 I('Focus','Brings forward voices within about 1 meter in front of the camera.',16,{go:'audio',k:'cafe office noise background'}),
 I('Original','No noise reduction.',16,{go:'audio',k:'music raw natural'})]},
{n:'Effects and image',p:15,what:'On the right side of the main window. The pictures of the open lists come from Insta360’s online page about picture quality. Ranges come from the online specifications.',items:[
 I('Filters','Changes the look of the picture.',15,{at:'Effects',go:'eff.filter',k:'look color'}),
 I('Background','Blurs or replaces the background, or uses Bokeh to bring you forward.',[15,33],{at:'Effects',go:'eff.pics',opts:'Bokeh, Background Blur, Background Replacement',warn:'Does not work in DeskView (page 26).',k:'blur virtual background privacy achtergrond'}),
 I('Green screen','Replaces a green or blue screen behind you.',[33,34],{at:'Effects, Background',go:'green',k:'chroma key keying'}),
 I('Background color range','How much of the background color is taken out.',34,{at:'Green screen',go:'green.range'}),
 I('Edge smoothing','Makes the edge of the person softer.',34,{at:'Green screen',go:'green.edge'}),
 I('Reduce reflection','Less green light on the person.',34,{at:'Green screen',go:'green.reflect',k:'spill'}),
 I('Detail enhancement','Keeps hair and clothes more natural.',34,{at:'Green screen',go:'green.detail',k:'hair'}),
 I('Beautify and Makeup','Changes your face live.',[15,30],{at:'Effects',go:'effects',warn:'You need to be online, and the manual says to use 1080p.',k:'skin face'}),
 I('Exposure','Makes the picture lighter or darker.',15,{at:'Image',go:'img1.expo',opts:'EV -3 to +3, ISO 100 to 3200, shutter 1/8000 to 1/30 s',k:'brightness gain iso ev shutter dark bright helderheid'}),
 I('Color temperature','Makes the picture warmer or cooler.',15,{at:'Image',go:'img1',opts:'2000K to 10000K',k:'white balance yellow blue kelvin wb'}),
 I('Saturation','Makes colors stronger or weaker.',15,{at:'Image',go:'img2.satur',k:'color vivid'}),
 I('Color template','Saves your image settings, so you can use them again with one click.',15,{at:'Image',go:'img1',k:'preset save'})]},
{n:'Settings',p:20,what:'Click the three dots at the top right.',items:[
 I('Tracking Speed','How fast the camera follows you.',[20,24],{at:'Camera',go:'settings.speed',opts:'Quick, Ordinary, Slow'}),
 I('Enable Auto Tracking','Starts tracking when the camera faces you.',[20,24],{at:'Camera',go:'settings.auto',opts:'On, Off'}),
 I('Tap the Touch once to entry/exit AI Tracking','Lets one tap on the touch key switch tracking on or off.',20,{at:'Camera',go:'settings.tap',opts:'On, Off'}),
 I('Smart Adjustment','Keeps you in the middle. It looks where your head is.',[20,24],{at:'Camera',go:'settings.smart',opts:'On, Off'}),
 I('Horizontal Correction','Keeps the picture level.',[20,24],{at:'Camera',go:'settings.horizon',opts:'On, Off',k:'tilted crooked level'}),
 I('Portrait Resolution','Sends an upright picture to other programs.',[24,29],{at:'Camera, Compatibility Settings',go:'comp1.portrait',opts:'On, Off',k:'vertical 9:16 tiktok'}),
 I('Enable Low Resolution','Named under the compatibility settings, but not explained.',24,{at:'Camera, Compatibility Settings',go:'settings.s_camera'}),
 I('Gesture Control','Hand signs for zoom, whiteboard and Auto Framing.',[10,11,12],{go:'settings.s_gesture',opts:'On, Off. Off when new',use:'L: zoom. V: whiteboard. Palm: Auto Framing.',k:'hand sign wave'}),
 I('AI Recording Settings','Summary, language, storage place and meeting reminder.',17,{go:'airec'}),
 I('Hotkeys','Named in the picture of the window, but not explained.',20,{go:'settings.s_hot',k:'keyboard shortcuts'}),
 I('About Us','Serial number, version and firmware update.',[49,52],{go:'settings.s_about',k:'firmware update version'}),
 I('Report Issue','Sends or saves log files.',[50,51],{go:'rep',warn:'Wait until the upload is finished before you unplug the camera.',k:'logs support'})]}];

const tasks=[
{n:'Put the camera on a screen',say:'mount, monitor, laptop, install, setup, ophangen',steps:['Hook the magnetic mount over the top edge of the screen.','Put the camera on it, with its light in the middle of the screen.','Tilt the mount so that the camera is level.','Connect the USB-C cable. The light turns steady green.'],c:['magnetic-mount','usb-c'],p:[8,9]},
{n:'Keep yourself in the middle of the picture',say:'auto framing, tracking, follow, volgen',steps:['Click Auto Framing in the program, or tap the touch key once.','With Gesture Control switched on, you can also show your open palm to the camera.','The light turns cyan when it is on.'],c:['touch-key','indicator-light'],go:'main.tracking',p:[6,10,12,21]},
{n:'Cover the lens for privacy',say:'privacy, shutter, lens cap, afdekken',steps:['Slide the privacy switch on the side.','Switch the microphone off in Link Controller or in your other program. The switch does not do that.'],c:['privacy-switch'],p:[13]},
{n:'Zoom in quickly to 1.5x',say:'closer, 1.5x, inzoomen',steps:['Tap the touch key twice.','Do it again to go back to 1x.'],c:['touch-key'],p:[10]},
{n:'Zoom with your hand',say:'gesture zoom, closer, hand sign, inzoomen',steps:['Switch on Gesture Control in the settings. It is off when the camera is new.','Keep your face in the picture and show an L with your thumb and finger.','When the light flashes green, move your hand up to zoom in or down to zoom out.'],c:['indicator-light'],p:[10,11]},
{n:'Make the picture lighter or darker',say:'exposure, gain, iso, brightness, helderheid, lower gain',steps:['Open Insta360 Link Controller.','Open Image on the right side.','Change the exposure.'],go:'img1',p:[15]},
{n:'Reduce background noise',say:'noise, loud room, microphone, audio, ruis, geluid',steps:['Click the microphone at the bottom left of the program.','Choose Focus for one person in a noisy place, or Wide for more people.'],c:['microphone'],go:'audio',p:[16]},
{n:'Blur or replace the background',say:'virtual background, blur, achtergrond',steps:['Open Effects in the program and choose a background.','Choose Insta360 Virtual Camera as the camera in your meeting or streaming program.','Keep Link Controller open.'],go:'eff',p:[9,15,30,33]},
{n:'Use a green screen',say:'chroma key, keying, greenscreen',steps:['Open Effects and choose a virtual background, or upload your own.','Tick Green screen available.','If needed, click Auto color or pick the color yourself, and move the four sliders.','Choose Insta360 Virtual Camera in your streaming program.'],go:'green.autocolor',p:[33,34]},
{n:'Add the camera in OBS',say:'stream, obs studio, video capture device',steps:['In Sources, click + and choose Video Capture Device.','Tick Create new, type a name and click OK.','At Device, choose the camera for basic functions, or Insta360 Virtual Camera for effects.','For the sound, add Audio Input Capture and choose the microphone of the camera.'],c:['usb-c'],go:'main.virtual',p:[31,32,33]},
{n:'Show an upright picture',say:'vertical, portrait, tiktok, 9:16, staand',steps:['Put the mount on a tripod with the 1/4" screw hole, and turn the camera on its side.','Best: turn the canvas or the camera in your streaming program.','Or: in Settings, Camera, Compatibility Settings, switch on Portrait Resolution.'],c:['screw-hole'],go:'comp1.portrait',p:[8,27,28,29]},
{n:'Show a whiteboard',say:'board, teach, presentation, bord',steps:['Show a V with two fingers, or click Whiteboard in the program.','For a board that is not white, use the stickers from the box or Smart Whiteboard.'],go:'whiteboard',p:[11,12,24,25]},
{n:'Show your desk from above',say:'deskview, overhead, document camera, bureau',steps:['Click DeskView in the program.','Adjust the mount by hand until the angle is right.'],c:['magnetic-mount'],go:'deskview',p:[26]},
{n:'Update the firmware',say:'software, update, bijwerken',steps:['Connect the camera to the computer and open Link Controller.','Open More Settings, About Us.','Click Update Now if there is a new version, and do not unplug the camera.'],c:['usb-c'],go:'settings.s_about',p:[52]}];

Guide({title:'Insta360 Link 2C Pro',maker:'Insta360',intro:'A small 4K webcam that keeps you in the middle of the picture. Tap a part to read what it does.',example:'cover the lens',
 manual:{url:'https://wassets.insta360.com/common/d2ce5daf017d4aebbb754a93415974af/Link%202C%20Pro%20&%20Link%202%20Pro_User%20Manual_EN_v1.1.pdf',name:'Insta360 Link 2C Pro & Link 2 Pro User Manual, V1.1',offset:0},
 sources:[{n:'Insta360 online manual: names of parts',url:W+'tutorial/overview/appearance'},{n:'Insta360 online manual: hardware specifications',url:W+'faq/specs/hardware'},{n:'Insta360 online manual: DeskView, side drawings of the mount',url:W+'tutorial/advanced-use/deskview-mode'},{n:'Insta360 online manual: picture quality, with the Image and Effects lists',url:'https://onlinemanual.insta360.com/link2/en-us/troubleshooting/recording/poor-image-quality'},{n:'Insta360 online manual: audio and microphone, with the Audio page of the settings',url:'https://onlinemanual.insta360.com/link2/en-us/operating-tutorials/audio/audio-microphone'},{n:'Insta360 online manual: portrait mode, with the resolution list and compatibility settings',url:'https://onlinemanual.insta360.com/link2/en-us/operating-tutorials/reframe-live/portrait-mode'},{n:'Insta360 online manual: logs, with the Report Issue page',url:'https://onlinemanual.insta360.com/link2/en-us/operating-tutorials/step/obtain-log'},{n:'Insta360: specifications',url:'https://www.insta360.com/specs/link2pro'}],
 dist:13,center:[0,0,0],floor:-3.6,door:LK.door,
 views:{front:{n:'Front',az:-22,el:10,d:14,open:0},left:{n:'Switch side',az:-70,el:8,d:14,open:0},back:{n:'Back',az:200,el:14,d:14,open:0},right:{n:'Right',az:75,el:8,d:14,open:0},top:{n:'Top',az:0,el:60,d:14,open:0},bottom:{n:'Bottom',az:0,el:-68,d:14,open:0},opened:{n:'Off the mount',az:-28,el:18,d:17,t:[0,1,0],open:1}},
 groups:[{id:'front',n:'Front',zoom:9,open:0},{id:'top',n:'Top',zoom:9,open:0},{id:'side',n:'Side',zoom:8,open:0},{id:'back',n:'Back',zoom:9,open:0},{id:'mount',n:'Magnetic mount',zoom:11,open:1}],
 controls,tasks,menus:{title:'Link Controller program',intro:'The camera has no screen. You set it with this computer program. Tap the windows that Insta360 shows in its manual and on its support pages. Settings without a picture are listed, not drawn.',frame:'menu.html',tabs},
 unsure:['Insta360 shows no drawing of the bottom of the camera, so that side is plain here.','Insta360 draws the mount from above and below. Its thickness, hinges and leg come from smaller side drawings and a product photo, so they are approximate. So is the exact place of the camera on the mount.','The outline of the microphone area on top is approximate. It comes from a small angled drawing.','The colors are estimated from Insta360’s photos. It calls the color Graphite Black.'],
 gaps:['The manual does not show how the covered lens looks, so the switch does not move here.','The settings window in the manual shows options for tracking. The manual does not say which of them the Link 2C Pro has.','The program changes with updates, so your windows can look different. The person in the windows is our own stand-in.'],
 modelNote:'Size: 62.7 x 30.2 x 26 mm, as published. The mount comes with the camera.',
 build:LK.build})})();
