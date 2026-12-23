/* Insta360 Link: explanations. p is a page name, see pages.js: q3 is page 3 of the PDF, the others are web pages. */
(()=>{
const C=(g,id,n,what,p,o={})=>({g,id,n,what,p,...o});
const controls=[
C('front','lens','Lens','The camera itself.',['q3','hardware'],{spec:[['Sensor','1/2 inch'],['Aperture','F1.8'],['Focal length','26 mm equivalent'],['Field of view','79.5° diagonal, 67° horizontal'],['Video','4K, 1080p and 720p. 60 fps at 1080p and 720p'],['HDR','Only 1080p and 720p, at 24, 25 or 30 fps'],['Zoom','Digital, up to 4x']],use:'Aperture, focal length, field of view and zoom come from the product page.',go:'img2.focus',k:'glass focus autofocus blurry resolution 4k angle wide'}),
C('front','touch-key','Touch key','You tap the front of the base, where the brand name is printed.',['q3','q5','tracking','firmware'],{pos:[['Tap once','AI Tracking on or off'],['Tap twice','Puts the camera back in the middle'],['Tap 3 times, then hold 5 seconds','Update mode, for new firmware']],k:'button tap reset recenter tracking knop'}),
C('front','microphone','Microphones','Two small holes, left and right of the touch key.',['q3','audio'],{warn:'The first Link has no audio modes, and you cannot change the volume in Link Controller. Use the sound settings of your computer.',k:'mic sound audio voice noise volume'}),
C('front','indicator-light','Indicator light','The line around the top of the base. It shows what the camera is doing. On the model it is green: streaming.',['q3','q10','red'],{pos:[['Blue, steady','Standby'],['Green, steady','Streaming'],['Green, less bright','Following you'],['Yellow, steady','Whiteboard'],['Blue, flashing fast','Hand sign recognized'],['Orange, flashing','Hand sign not possible now'],['White, steady','Update mode'],['Blue, flashing slowly','Updating the firmware'],['Red, steady','Something is wrong: gimbal blocked, too hot, or broken'],['Off','Privacy Mode']],use:'A newer web page says that the light flashes green for the open palm.',k:'led colour ring flashing blinking error tally status green blue yellow orange red white'}),
C('gimbal','gimbal','3-axis gimbal','Motors turn the camera, so it can follow you, look down, or turn upright.',['q3','q5','hardware','privacy'],{spec:[['Pan (left and right)','310°'],['Tilt (up and down)','190°'],['Roll (turn upright)','210°']],pos:[['10 seconds after the last use','The lens turns down: Privacy Mode']],use:'You can also turn it by hand, but not in Whiteboard mode.',go:'m1.pad',k:'motor arm pan tilt roll privacy sleep'}),
C('back','usb-c','USB-C port','Connects the camera to the computer. It carries picture, sound and power.',['q3','q4','computer'],{spec:[['Power','5 V, 1 A. 0.5 A is not enough']],use:'Use the cable from the box, straight into the computer or into a hub with its own power supply. It also works on Linux, but not with phones or tablets.',k:'cable plug connect computer power usb-a hub linux'}),
C('bottom','clip','Clip','Folds out to hang the camera on the edge of a screen.',['q3','q4'],{use:'Fold it closed to put the camera on a table.',k:'mount stand monitor laptop holder'}),
C('bottom','screw-hole','1/4" screw hole','For a tripod or an arm.',['q3','q4','q6'],{k:'tripod stand statief thread mounting point'})];

const I=(n,what,p,o={})=>({n,what,p,...o});
const tabs=[
{n:'Main window',p:'q4',what:'The Insta360 Link Controller program for Windows and macOS. The camera also works without it, but with fewer functions.',items:[
 I('Microphone','Chooses the microphone.',['silent'],{go:'m1.mic',k:'sound audio pickup'}),
 I('Camera','Ratio, resolution and frame rate. You can also switch the preview off.',['portrait','live'],{go:'res1',opts:'4K, 1080p, 720p. 30, 25 or 24 fps',k:'resolution fps 4k format 60fps'}),
 I('AI Tracking','The gimbal and the zoom follow you.',['tracking','q5'],{go:'m1.tracking',opts:'On, Off',use:'Up to 3 m away. It stops after 60 seconds without a person.',k:'follow center volgen'}),
 I('Smart Composition','Zooms by itself, so that you stay the same size.',['tracking'],{at:'AI Tracking',go:'trk',k:'framing auto zoom'}),
 I('Tracking Area','The camera only follows you inside this area.',['tracking'],{at:'AI Tracking',go:'trk',k:'privacy zone boundary limit'}),
 I('Pause-Track Area','A place where the camera stops following you and zooms in.',['tracking'],{at:'AI Tracking',go:'trk',k:'no tracking zone'}),
 I('Whiteboard','Shows a board straight and full screen, with the four stickers from the box.',['whiteboard','q6'],{go:'m1.whiteboard',opts:'On, Off',warn:'Smart Whiteboard, without stickers, does not work on this model.',k:'presentation board teach'}),
 I('Overhead','Points the lens straight down.',['q7'],{go:'m1.overhead',use:'Put the camera on an arm above your table.',k:'top down document'}),
 I('DeskView','Tilts the camera down 45° to show your desk.',['q7'],{go:'m1.deskview',k:'document paper desk'}),
 I('Scene presets','Saves a camera position, so you can go back to it.',['connect'],{go:'m1.presets',k:'memory save store recall'}),
 I('Direction control','Turns the camera.',['tracking','gimbal'],{at:'View',go:'m1.pad',k:'pan tilt gimbal move turn'}),
 I('Reset','Puts the gimbal back in the middle.',['gimbal'],{at:'View',go:'m1.recenter',k:'recenter center'}),
 I('Zoom','Zooms in and out digitally.',['gesture'],{at:'View',go:'m1.zoom',opts:'1x to 4x',k:'closer'}),
 I('Remote control','Works the camera from a phone in the web browser.',['connect'],{go:'rem',use:'Phone and computer must be on the same Wi-Fi network. Use Safari or Chrome.',k:'phone qr wireless'}),
 I('Toolbar mode','Makes the program a small floating bar.',['live'],{go:'tb2',k:'mini compact'})]},
{n:'Image',p:'quality',what:'On the right side of the main window. Insta360 made the pictures with a Link 2 and says that they apply to the Link too.',items:[
 I('HDR','Shows more detail when there is strong light behind you.',['quality','hardware'],{go:'img1.hdr',opts:'On, Off',warn:'Only at 1080p and 720p with 24, 25 or 30 fps. You may see more noise.',k:'backlight contrast window'}),
 I('White balance','Shown, but not explained by Insta360.',['quality'],{go:'img1.wb',opts:'On, Off',k:'color temperature yellow blue kelvin wb'}),
 I('Exposure','On: the camera sets the light by itself.',['quality'],{go:'img1.expo',opts:'On, Off',k:'auto brightness'}),
 I('ISO','Makes the picture lighter or darker by hand.',['quality'],{go:'img1.iso',k:'gain brightness dark bright helderheid'}),
 I('Shutter','The exposure time by hand.',['quality'],{go:'img1.shutter',k:'speed motion'}),
 I('Exposure curve','Changes bright and dark parts separately.',['quality'],{go:'img1.curve',k:'gamma'}),
 I('Auto Focus, Manual Focus','Focus by itself or with a slider.',['quality'],{go:'img2.focus',k:'sharp blurry'}),
 I('Brightness, Contrast, Saturation','Three sliders for the look of the picture.',['quality'],{go:'img2.bright',k:'color vivid dark'}),
 I('Sharpness','Lower it if the picture looks too sharp or noisy.',['quality'],{go:'img2.sharp',k:'noise detail'})]},
{n:'Settings',p:'firmware',what:'Click the three dots at the top right.',items:[
 I('Smart Adjustment','Looks for your head and moves to the best angle.',['portrait'],{at:'Camera',go:'comp1.smart',opts:'On, Off'}),
 I('Portrait Resolution and High Frame Rate','For upright pictures.',['portrait'],{at:'Camera, Compatibility Settings',go:'comp1.portrait',opts:'On, Off',use:'The camera restarts. Then choose 9:16 at the bottom left.',k:'vertical 9:16 tiktok 60fps'}),
 I('Lock vertical shot','Holds the camera turned 90°, for an upright 4K picture in OBS.',['portrait'],{at:'Camera, Compatibility Settings',go:'comp1.lock',opts:'On, Off',k:'vertical 4k'}),
 I('About Us','Serial number, versions, firmware update and factory reset.',['serial','firmware','reset'],{go:'about',use:'The serial number is not on the camera itself. It is also on the box.',k:'firmware update version reset serial'}),
 I('Report Issue','Saves or sends log files.',['logs'],{go:'rep',k:'logs support'})]}];

const tasks=[
{n:'Put the camera on a screen',say:'mount, monitor, laptop, install, setup, ophangen',steps:['Fold the clip under the base open.','Hook the front of the base over the top edge of the screen and let the clip press against the back.','Connect the USB-C cable. The light flashes blue and then stays blue.'],c:['clip','usb-c','indicator-light'],p:['q4']},
{n:'Let the camera follow you',say:'tracking, follow, auto track, volgen',steps:['Tap the touch key once, or click AI Tracking in the program.','Or show your open palm next to your face until the light flashes.','Do the same to stop.'],c:['touch-key','indicator-light'],go:'m1.tracking',p:['tracking','q7']},
{n:'Zoom with your hand',say:'gesture zoom, closer, hand sign, inzoomen',steps:['Keep your face in the picture and show an L with your thumb and finger, next to your head.','When the light flashes blue, move your hand up to zoom in or down to zoom out.','Take your hand away to stop.'],c:['indicator-light'],p:['q8','gesture']},
{n:'Put the camera back in the middle',say:'recenter, reset, straight, center',steps:['Tap the touch key twice.'],c:['touch-key'],go:'m1.recenter',p:['q5','gimbal']},
{n:'Make the picture lighter or darker',say:'exposure, gain, iso, brightness, helderheid, lower gain, lower iso',steps:['Open Insta360 Link Controller and open Image on the right side.','Easiest: switch Exposure on. The camera then sets it by itself.','By hand: switch HDR off, then change ISO, Shutter or the Exposure curve.'],go:'img1.iso',p:['quality']},
{n:'Get rid of noise in the picture',say:'grain, grainy, ruis, dark room, bad quality',steps:['Clean the lens and use more light.','Switch off HDR in Image.','Lower Sharpness in Image.'],c:['lens'],go:'img2.sharp',p:['quality']},
{n:'Show an upright picture',say:'vertical, portrait, tiktok, 9:16, staand',steps:['Click the three dots, Settings, Camera, and tick Portrait Resolution and High Frame Rate. The camera restarts.','Click the arrow next to the camera at the bottom left.','Choose 9:16 with 1080p or 720p. The camera turns itself.'],c:['gimbal'],go:'res2.ratio',p:['portrait','q6']},
{n:'Show an upright 4K picture in OBS',say:'vertical 4k, portrait 4k, stream',steps:['In Settings, Camera, tick Portrait Resolution and High Frame Rate, and Lock vertical shot.','Choose 16:9, 4K and 30 at the bottom left. On Windows, then switch the preview off.','Add the camera in OBS. Right-click the picture and choose Transform, Rotate 90 degrees CW.','Set the output resolution of OBS to 4K.'],go:'comp1.lock',p:['portrait']},
{n:'Show a whiteboard',say:'board, teach, presentation, bord',steps:['Put the four stickers from the box on the corners of the board.','Show a V with two fingers until the light flashes blue, or click Whiteboard in the program.'],c:['indicator-light'],go:'wb',p:['q6','q8','whiteboard']},
{n:'Show your desk from above',say:'deskview, overhead, document camera, bureau',steps:['With the camera on your screen: click DeskView.','With the camera on an arm above the table: click Overhead.'],c:['screw-hole'],go:'over',p:['q7']},
{n:'Add the camera in OBS',say:'stream, obs studio, video capture device',steps:['On Windows, first switch off the preview in Link Controller.','In OBS, click + at Sources and choose Video Capture Device.','Tick Create New, type a name and click OK.','At Device, choose the camera.','For the sound, add Audio Input Capture and choose the microphone of the camera.'],c:['usb-c'],go:'m1.camera',p:['obs']},
{n:'Control the camera with a phone',say:'remote, app, afstandsbediening',steps:['Connect phone and computer to the same Wi-Fi network.','Click the Remote Control icon under the camera name in the program.','Scan the QR code with your phone, in Safari or Chrome.'],go:'m1.remote',p:['connect']},
{n:'Update the firmware',say:'software, update, bijwerken',steps:['Connect the camera and open Link Controller.','Click the three dots, Settings, About Us.','Click Update if there is a new version. Do not unplug the camera. It takes 2 to 3 minutes.'],c:['usb-c'],go:'about',p:['firmware','q9']},
{n:'Update the firmware without the program',say:'u-disk, usb disk, manual update',steps:['Tap the touch key 3 times. The light flashes white. Then hold it for 5 seconds.','Let go. The light stays white and the computer shows the camera as a disk.','Copy the firmware file from Insta360’s website to that disk.','Tap 3 times and hold for 5 seconds again. The light flashes blue slowly during the update. Do not unplug the camera.'],c:['touch-key','indicator-light'],p:['q9','firmware']},
{n:'Reset all settings',say:'factory reset, default, fabrieksinstellingen',steps:['Connect the camera and open Link Controller.','Click the three dots, Settings, About Us.','Click Factory reset.'],go:'about',p:['reset']}];

Guide({title:'Insta360 Link',maker:'Insta360',intro:'A 4K webcam on a 3-axis gimbal that follows you. Tap a part to read what it does.',example:'let the camera follow you',
 manual:{url:LPP.url('q3'),name:'Insta360 Link Quickstart Guide',offset:0,page:LPP.url,label:LPP.label,note:'The PDF is short. For the computer program we also use the web pages of Insta360’s online manual. Each link says which one it opens.'},
 sources:[{n:'Insta360: product page, with size, weight, lens and picture',url:'https://www.insta360.com/product/insta360-link'},{n:'Insta360 online manual: hardware',url:LPP.url('hardware')},{n:'Insta360 online manual: portrait mode, with the program windows of the Link',url:LPP.url('portrait')}],
 dist:14,center:[0,0,0],floor:-5.6,door:LK.door,
 extras:[{id:'privacy',n:'Privacy Mode: lens down',on:false,slot:'pose'},{id:'portrait',n:'Upright picture',on:false,slot:'pose'}],
 views:{front:{n:'Front',az:-22,el:10,d:15,open:0},right:{n:'Motor side',az:62,el:10,d:15,open:0},back:{n:'Back',az:200,el:12,d:15,open:0},left:{n:'Left',az:-78,el:6,d:15,open:0},top:{n:'Top',az:-20,el:55,d:15,open:0},bottom:{n:'Bottom',az:0,el:-68,d:15,open:0},opened:{n:'Clip open',az:-72,el:4,d:17,open:1}},
 groups:[{id:'front',n:'Front',zoom:9,open:0},{id:'gimbal',n:'Gimbal',zoom:10,open:0},{id:'back',n:'Back',zoom:9,open:0},{id:'bottom',n:'Clip and screw hole',zoom:11,open:1}],
 controls,tasks,menus:{title:'Link Controller program',intro:'The camera has no screen. You set it with this computer program. Tap the windows that Insta360 shows on its support pages. Settings without a picture are listed, not drawn.',frame:'menu.html',tabs},
 unsure:['Insta360’s drawings show the front, the back, the bottom and one side. The motor side comes from one photo, so the arm between the two upper motors is approximate.','The raised block on the inside of the clip is visible in the side drawing only, so its width is approximate.','The colors are estimated from Insta360’s photo.'],
 gaps:['The guide draws two long shapes on the back of the camera but gives them no name.','We leave out the brand name that is printed on the touch key.','The program changes with updates, so your windows can look different. Older versions look quite different.'],
 modelNote:'Size: 63 x 35 x 45 mm and 106 g, as published on the product page.',
 build:LK.build})})();
