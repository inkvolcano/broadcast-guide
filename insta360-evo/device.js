/* Insta360 EVO: explanations. p: a word is a page in pages.js. */
(()=>{
const C=(g,id,n,what,p,o={})=>({g,id,n,what,p:[].concat(p),...o});
const controls=[
C('front','lens','Lenses','Two lenses. Folded they look to both sides and film 360°. Open they look the same way and film 180° in 3D.',['use','vr'],{spec:[['Aperture','F2.2 (product page)'],['Photo','6080 x 3040, 18 megapixels (product page)'],['Video','5760 x 2880 at 30, 3840 x 1920 at 50 or 30, 3008 x 1504 at 100 frames per second (product page)']],use:'In 3D, stay 1.4 to 2 meters away from what you film.',warn:'Closer than that is unpleasant to watch in VR glasses.',go:'shoot.mode',k:'180 360 3d camera'}),
C('front','microphone','Microphone','A small hole near the bottom corner, on both halves.','use',{k:'mic sound audio'}),
C('front','status-light','Status indicator','A small light at the corner of the lens, on both halves.',['use','cam','con'],{pos:[['Green','Ready, battery above 15%. While charging with the camera on: full'],['Yellow','Ready, battery below 15%. Also while charging with the camera on'],['Red, camera off','Charging. The light goes off when it is full'],['Red, camera on','Camera error'],['Blue, blinking','No microSD card, card full or wrong format. Also when connected to a computer']],k:'led battery error blinking blue'}),
C('top','round-button','Power, shutter and enter button','The round one on top.',['use','wifi'],{pos:[['Hold 3 seconds','On or off'],['Press','Takes a photo, or starts and stops the video'],['Hold 15 seconds','Reset, and the camera goes off']],use:'Press it once to allow a new phone.',go:'confirm.press',k:'on off record start stop restart'}),
C('top','mode-button','Mode button','The long one on top. Changes from photo to video.','use',{use:'The light next to the small symbol shows which one is on.',go:'shoot.video',k:'switch photo video'}),
C('top','photo-light','Photo indicator','Light next to the camera symbol.','use',{est:'The page shows the place but does not state the color.',k:'led'}),
C('top','video-light','Video indicator','Light next to the video symbol.','use',{est:'The page shows the place but does not state the color.',k:'led'}),
C('fold','latch','Latch','Two sliders: one on the end of the EVO half, one on top of the other half. A latch locks the halves together.','use',{use:'Slide it until it clicks. If the camera is on, you hear a beep when the mode has changed.',warn:'Do not shoot before the latch is shut.',est:'The page does not say which latch belongs to folded and which to open. The sliders do not move here.',k:'lock fold switch 180 360'}),
C('fold','release','Release','Two small buttons: one on top of the EVO half, one on the end of the other half. Hold it down to let go of the latch.','use',{k:'unlock open unfold'}),
C('fold','hinge','Hinge','Holds the two halves together at the back. The camera folds with the backs together.','use',{est:'The page shows the hinge but does not name it.',k:'fold unfold'}),
C('ports','microsd-slot','microSD slot','For the card with your photos and videos.',['use','comp'],{spec:[['Card','UHS-I, V30, exFAT'],['Largest','128 GB on one page, 256 GB on another']],warn:'UHS-II and UHS-III cards do not work.',go:'set1.sd',k:'memory card sd storage'}),
C('ports','usb-port','Micro-USB port','For charging and for copying files to a computer.',['use','con'],{spec:[['Charging','5 V, 2 A, 90 minutes with the camera off']],k:'charge cable pc'}),
C('bottom','tripod-mount','1/4 inch mounting point','Screw thread for a tripod or a selfie stick, under the EVO half.','use',{k:'tripod stick thread'}),
C('bottom','reset-hole','Reset pinhole','A tiny hole in the bottom.','use',{use:'The page names it but gives no steps. It does describe a reset with the round button: hold it 15 seconds.',k:'restart frozen'})];

const I=(n,what,p,o={})=>({n,what,p:[].concat(p),...o});
const tabs=[
{n:'Shooting page',p:['wifi','cam'],what:'Tap the camera at the bottom of the app.',items:[
 I('Connect via Wi-Fi','Connects the phone to the camera.','wifi',{go:'conn.wifi',k:'pair phone'}),
 I('Photo or video','Changes what the shutter does.','wifi',{go:'shoot.photo',opts:'Photo, Video'}),
 I('VR Preview','Live picture in 3D.',['wifi','vr'],{go:'shoot.vr',k:'3d mode'}),
 I('Mode, photo','How it takes photos.','cam',{go:'par.p_mode',opts:'Single photo, HDR photo, Interval photo',k:'hdr interval'}),
 I('Mode, video','How it films.','cam',{go:'par.p_mode',opts:'Normal video, HDR video, Time-lapse video',k:'hdr timelapse'}),
 I('Timer','Self-timer for photos. Off in the picture.','cam',{go:'par.p_2',k:'self timer delay'}),
 I('Resolution','Size and speed of the video. 5.7K 30FPS in the picture.','cam',{go:'par.p_2',k:'5.7k frame rate fps'}),
 I('EV','Exposure value. 0 in the picture.','cam',{go:'par.p_ev',k:'exposure brightness'})]},
{n:'Settings',p:['cam','fw','exp'],what:'The last symbol at the bottom of the app.',items:[
 I('SD card management','Shown by Insta360, not explained.','cam',{go:'set1.sd',k:'format'}),
 I('Image Quality','Shown by Insta360, not explained.','cam',{go:'set1.quality'}),
 I('Upgrade firmware','Newest software for the camera.','fw',{go:'set1.fw',k:'update version'}),
 I('Shoot with Bluetooth remote','Shown by Insta360, not explained.','cam',{go:'set1.remote'}),
 I('Nadir Logo','Logo at the bottom of a 360° picture.','exp',{go:'set1.nadir',k:'bottom logo watermark'}),
 I('Official watermark','Watermark on exported videos.','exp',{go:'set2.water',k:'logo remove'}),
 I('About Insta360','Serial number and version.',['cam','fw'],{go:'set2.about',k:'sn'})]},
{n:'More camera settings',p:['stitch','gyro'],what:'Settings, More camera settings.',items:[
 I('Camera sound','Shown by Insta360, not explained.','stitch',{go:'more.sound',opts:'On, Off',k:'beep'}),
 I('360 Stitching Calibration','For the seam between the lenses.','stitch',{go:'more.stitch',k:'seam stitch line'}),
 I('Gyro calibration','For the level of the camera.','gyro',{go:'more.gyro',k:'horizon level'})]},
{n:'Edit',p:['edit'],what:'Open a video in the album and tap Edit.',items:[
 I('Filter','Puts a filter on the video.','edit',{go:'edit.filter'}),I('Adjust','Changes the color.','edit',{go:'edit.adjust',k:'colour'}),I('Trim','Cuts the video shorter.','edit',{go:'edit.trim',k:'cut'}),I('Speed','How fast it plays.','edit',{go:'edit.speed',k:'slow fast'}),I('Music','Adds music.','edit',{go:'edit.music',k:'sound'})]}];

const tasks=[
{n:'Switch it on or off',say:'power, aanzetten, uitzetten',steps:['Hold the round button on top for 3 seconds.'],c:['round-button'],p:['use']},
{n:'Film in 3D (180°)',say:'vr180, 3d video, unfold, openklappen, stereo',steps:['Hold the release to let go of the latch and open the camera.','Slide the latch until it clicks.','Hold the camera level and move slowly. Stay 1.4 to 2 meters away.','Press the mode button for video, then the round button to start and stop.'],c:['release','latch','mode-button','round-button'],go:'shoot.vr',p:['vr','use']},
{n:'Film all around (360°)',say:'fold, dichtklappen, 360 video, rondom',steps:['Fold the camera and slide the latch until it clicks.','Press the mode button for video, then the round button to start and stop.'],c:['latch','mode-button','round-button'],p:['use']},
{n:'Take a photo',say:'picture, foto maken',steps:['Switch the camera on.','Press the round button on top.'],c:['round-button','photo-light'],p:['use']},
{n:'Record a video',say:'film, opnemen, filmen',steps:['Press the mode button to choose video.','Press the round button to start. Press it again to stop.'],c:['mode-button','round-button','video-light'],p:['use']},
{n:'Connect it to your phone',say:'wifi, app, pair, verbinden, telefoon koppelen',steps:['Switch on Wi-Fi and Bluetooth on the phone, and switch on the camera.','In the EVO app, tap the camera at the bottom and choose Connect via Wi-Fi.','Choose your camera. The first time, press the round button on the camera.'],c:['round-button'],go:'conn.wifi',p:['wifi']},
{n:'Find the Wi-Fi password',say:'wachtwoord, wifi code, password',steps:['Open the Wi-Fi settings of the phone and choose the network that starts with EVO.','The standard password is 12345678.'],go:'conn.cant',p:['wifi']},
{n:'Take HDR, interval or time-lapse shots',say:'hdr, timelapse, interval, shooting mode',steps:['Connect the app and open the shooting page.','Tap the settings symbol at the bottom right, then Mode.'],go:'par.p_mode',p:['cam']},
{n:'Use the self-timer',say:'timer, delay, zelfontspanner',steps:['Choose photo on the shooting page.','Tap the settings symbol at the bottom right, then Timer.'],go:'par.photo',p:['cam']},
{n:'Change the resolution or frame rate',say:'5.7k, fps, resolutie, kwaliteit',steps:['Choose video on the shooting page.','Tap the settings symbol at the bottom right, then the second item.'],go:'par.video',p:['cam']},
{n:'Charge the battery',say:'opladen, laden, accu, battery',steps:['Connect the Micro-USB port to a 5 V, 2 A adapter.','With the camera off, the light is red and goes off when it is full. That takes about 90 minutes.'],c:['usb-port','status-light'],p:['use','cam']},
{n:'Put in a memory card',say:'sd card, microsd, geheugenkaart',steps:['Use a microSD card: UHS-I, V30, exFAT.','Put it in the slot on the end of the EVO half.'],c:['microsd-slot'],p:['use','comp']},
{n:'Find out why the light blinks blue',say:'blue light, blauw knipperen, card error',steps:['Check that there is a microSD card in the camera.','The card can also be full or have the wrong format.','When it is connected to a computer, blinking blue is normal.'],c:['status-light','microsd-slot'],p:['cam','con']},
{n:'Copy files to a computer',say:'export, pc, mac, usb, kopieren, overzetten',steps:['Connect the Micro-USB port to the computer.','Hold the round button to switch on and wait until the light blinks blue.','Open the folder DCIM, Camera01 on the card.'],c:['usb-port','round-button','status-light'],p:['con','exp']},
{n:'Copy files to your phone',say:'download, album, telefoon, foto\'s opslaan',steps:['In the app, open Album, Camera\'s Album.','Tap a photo to copy it. For a video, open it and tap the download symbol.','To save it in the album of the phone, tap Share and choose Local.'],go:'alb.down',p:['exp']},
{n:'Edit a video',say:'trim, cut, music, bewerken, knippen',steps:['Open the video in the album and tap Edit.','Choose Filter, Adjust, Trim, Speed or Music.','Tap the check mark to save.'],go:'video.edit',p:['edit']},
{n:'Watch in 3D with VR glasses',say:'vr headset, vr bril, 3d kijken',steps:['Open the video in the album of the app.','Tap the VR symbol at the bottom right and put the phone in the glasses.'],go:'video.vr',p:['cam']},
{n:'Watch in 3D with the HoloFrame',say:'holoframe, 3d without glasses, zonder bril',steps:['Put the HoloFrame on the screen of the phone.','Open a photo or video that was made in 180° 3D and tap the symbol in the middle at the bottom.','Hold the phone sideways with its camera on the left, 40 to 60 cm away.'],go:'video.views',p:['holo']},
{n:'Make a Tiny Planet',say:'little planet, kleine planeet',steps:['Open a 360° photo and tap Fisheye at the bottom left until you see Tiny Planet.','Tap Screenshot. It is saved on the phone.'],go:'alb.tiny',p:['exp']},
{n:'Remove the watermark',say:'logo, watermerk weghalen',steps:['In the app, open Settings and switch off Official watermark.'],go:'set2.water',p:['exp']},
{n:'Fix the seam in 360° pictures',say:'stitching, seam, naad, calibration',steps:['Connect the app and open Settings, More camera settings, 360 Stitching Calibration.','Put the camera level and turn it in steps of 90° as the app tells you.'],go:'more.stitch',p:['stitch']},
{n:'Calibrate the gyro',say:'horizon, level, scheef, gyroscope',steps:['Open Settings, More camera settings, Gyro calibration.','Put the camera level on a smooth surface. Stay in the app until it is done.'],go:'more.gyro',p:['gyro']},
{n:'Update the firmware',say:'software, update, bijwerken',steps:['Connect the app, open Settings and tap Upgrade firmware. Keep the app open.','Or put InstaEvoFW.bin on the microSD card, not in a folder and without changing the name. The battery must be above 50%. Then switch the camera on.'],c:['microsd-slot','round-button'],go:'set1.fw',p:['fw']},
{n:'Reset it when it does not react',say:'frozen, stuck, vastgelopen, restart',steps:['Charge the battery first.','Still nothing? Hold the round button for 15 seconds.'],c:['round-button'],p:['cam','use']},
{n:'Find the serial number',say:'sn, serienummer',steps:['Look at the bottom of the box.','Or connect the app and open Settings, About Insta360.'],go:'about.sn',p:['cam']},
{n:'Put it on a tripod or stick',say:'statief, selfie stick, mount',steps:['Use the 1/4 inch thread under the EVO half.'],c:['tripod-mount'],p:['use']}];

Guide({title:'Insta360 EVO',maker:'Insta360',intro:'A small camera with two lenses that folds. Folded it films 360°, open it films 180° in 3D. Tap a part to read what it does.',example:'film in 3D',
 manual:{url:EVP.url('use'),name:'Insta360 EVO online manual',date:'web pages, read December 2026',page:EVP.url,label:EVP.label,note:'Insta360 stopped support for the EVO on September 5, 2025.'},
 sources:[{n:'Insta360 product page',url:'https://www.insta360.com/product/insta360-evo'},{n:'Insta360 notice: end of service',url:EVP.url('end')},{n:'Product photos of all sides, at the shop Adorama',url:'https://www.adorama.com/'}],
 dist:24,center:[0,2.4,0],floor:0,door:EV.door,
 views:{open:{n:'Open, front',az:-16,el:14,d:24,t:[0,2.4,0],open:1},folded:{n:'Folded',az:-52,el:22,d:20,t:[0,2.4,0],open:0},back:{n:'Back',az:164,el:14,d:24,t:[0,2.4,0],open:1},top:{n:'Top',az:0,el:62,d:22,t:[0,4,0],open:1},left:{n:'Card and USB',az:-72,el:12,d:15,t:[-4.6,2.4,1],open:1},right:{n:'Other end',az:72,el:12,d:15,t:[4.6,2.4,1],open:1},under:{n:'Bottom',az:0,el:-62,d:22,t:[0,0,1],open:1}},
 groups:[{id:'front',n:'Front',zoom:8},{id:'top',n:'Top',zoom:6},{id:'fold',n:'Folding',zoom:7},{id:'ports',n:'Card and USB',zoom:6},{id:'bottom',n:'Bottom',zoom:7}],
 controls,tasks,menus:{title:'App screens',intro:'The camera has no screen. These are pages of the EVO app on an iPhone, drawn as Insta360 shows them.',frame:'menu.html',tabs},
 unsure:['The places are measured in product photos and can be some tenths of a millimeter off.','How deep the lenses, the slots and the thread sit is estimated.','How the inside of the hinge is made is not shown. It turns here so that the published folded size is right.','The lights are drawn white, as in the product photos. No picture shows them in their real colors.'],
 gaps:['The sliders of the latches do not move, because no source shows how far they go.','The legal marks on the inner sides are left out, except one FCC number that a photo shows.','The quick start guide in the box is not on the site of Insta360. A copy exists on another site, but we could not open it.','Pages of the app that Insta360 does not show, such as Album, SD card management and Image Quality, are not drawn.','The clock and signal at the top of the phone are examples.','Logos are left out or written in plain letters.'],
 modelNote:'98.4 x 49 x 26.27 mm open, 50.3 x 49 x 52.54 mm folded, 113 g. As published.',
 build:EV.build})})();
