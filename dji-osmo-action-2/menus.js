/* DJI Action 2 touchscreen: manual v1.6 (June 2022) and DJI's release notes. id = name used by the practice screen; v = choices that DJI names; def = default that the manual states. */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,...(p?{p}:{}),...o});
const live='On the live view',up='Swipe up',ia='Live view > sliders icon',cc='Swipe down',c2='Swipe down, second page',st='Swipe down > System Settings',RN=d=>'DJI release notes of '+d;
return {title:'Touchscreen',frame:'menu.html',intro:'The practice screen shows the three pages that the manual draws: the live view and the two pages of the swipe-down menu. The manual describes the other pages in words only, so you find their settings beside the picture and not as a made-up screen.',tabs:[
{n:'Live view',p:[11,12,14],what:'What is on the screen while you shoot.',items:[
 S('timeleft','Storage left',live,'How many photos you can still take, or how long you can still record. The SD icon shows when there is a microSD card in a module.',12,{k:'remaining memory time card'}),
 S('playback','Playback',live,'Shows your photos and videos. Tap the icon or swipe to the right from the left edge.',12,{k:'review watch',warn:'You only hear sound with the front touchscreen module attached (p. 9).'}),
 S('params','Shooting mode and settings',live,'Shows the shooting mode, the resolution and the frame rate. Tap it or swipe up to change them.',12,{k:'4k resolution fps'}),
 S('mode','Change the shooting mode',live,'Swipe left or right in the middle of the screen, or press the power/record button twice.',[11,14],{v:['Photo','Video','QuickClip','Slow Motion','Timelapse'],k:'photo video quickclip slow motion timelapse'}),
 S('zoom','Zoom',live,'Tap to set how far you zoom in.',12,{warn:'Not in slow motion and timelapse. '+RN('20 January 2022')+': you now tap and hold the icon, so you don\'t zoom by accident.',k:'digital zoom'}),
 S('image','Image and audio settings',live,'Tap the sliders icon or swipe to the left from the right edge to change picture and sound.',12,{k:'exposure wb format'}),
 S('battery','Battery level',live,'The charge of the battery. Tap it for more details.',12)]},
{n:'Swipe down',p:[12,13],what:'Swipe down on the live view. There are two pages, as the two dots at the top show.',items:[
 S('screen','Screen Settings',cc,'Switches between a picture that fills the screen and one with bars above and below (letterbox).',12,{k:'full screen aspect'}),
 S('storage','Storage',cc,'Choose where the camera saves, erase the microSD card or the built-in storage, or copy from the built-in storage to the card.',12,{k:'format erase export internal sd'}),
 S('settings','System Settings',cc,'Opens the list of settings. See the System Settings tab.',12),
 S('lock','Screen Lock',cc,'Locks the screen so you don\'t tap it by accident. Swipe up to unlock.',13),
 S('pro','Pro Switch',c2,'Turns on Pro mode, where you can set the format, exposure and white balance yourself.',13,{k:'manual wb iso shutter raw'}),
 S('orient','Orientation Lock',c2,'Lets the picture turn with the camera, or keeps it one way up.',13,{v:['Automatic','Locked'],k:'rotate portrait vertical'}),
 S('bright','Brightness',c2,'Tap and slide to make the screen brighter or darker.',13,{k:'dim light'}),
 S('voice','Voice Control Switch',c2,'Lets you control the camera with your voice, in English or Simplified Chinese.',[12,13],{opts:'You can say: Start Recording, Stop Recording, Take Photo, Shut Down',k:'speech commands hands free'})]},
{n:'Swipe up',p:[13,14,21],what:'Swipe up, then left or right. What you can set depends on the shooting mode. The manual does not show this page.',items:[
 S('aspect','Aspect ratio',up+', in Photo mode','The shape of the picture.',14,{k:'photo ratio'}),
 S('count','Countdown timer',up+', in Photo mode','How long the camera waits before it takes the photo.',[14,21],{v:['Off','0.5 s','1 s','2 s','3 s','5 s','10 s'],k:'self timer'}),
 S('res','Resolution',up+', in Video, QuickClip and Slow Motion','How many pixels the video has.',[14,21],{v:['4K 4:3','4K 16:9','2.7K 4:3','2.7K 16:9','1080p 16:9'],k:'4k 2.7k 1080p'}),
 S('fps','Frame rate',up+', in Video and QuickClip','How many pictures per second the video has.',[14,21],{opts:'24, 25, 30, 48, 50 or 60 fps in every size. 100 and 120 fps in 16:9 only. 200 and 240 fps in 1080p only',k:'fps'}),
 S('loop','Loop recording',up+' > upper left, in Video','Sets how long a loop is.',14,{k:'dashcam overwrite duration'}),
 S('quick','QuickClip length',up+' > upper left, in QuickClip','Sets how long the clip is. Hold the power/record button while recording to make it longer.',[11,14],{k:'short clip duration'}),
 S('eis','EIS',up+' > upper right, in Video and QuickClip','Electronic image stabilization, against shaky pictures. HorizonSteady also keeps the picture level.',[5,14,21,23],{v:['Off','RockSteady','HorizonSteady'],opts:RN('20 January 2022')+' add Steady, and HorizonBalancing, which keeps 4K level when you tilt the camera up to 45°',warn:'Not with every resolution and frame rate, and not in slow motion and timelapse. HorizonSteady needs 1080p or 2.7K in 16:9 at 60 fps or less.',k:'stabilization shake horizon steady'}),
 S('speed','Slow motion speed',up+', in Slow Motion','How much slower the video plays.',[14,21],{v:['4x','8x'],opts:'4x in 4K, 2.7K and 1080p. 8x in 1080p only',k:'slow'}),
 S('tl','Timelapse and Hyperlapse',up+', in Timelapse','Choose one of the two. For Hyperlapse you set the speed. For Timelapse you set the scene, the time between pictures and how long it takes. Tap the upper right corner for the resolution.',[14,21],{opts:'Time between pictures 0.5 to 40 s. Length 5 minutes to 5 hours, or no end. In 4K, 2.7K or 1080p',k:'interval duration'})]},
{n:'System Settings',p:[12,13],what:'Swipe down and tap the System Settings icon. The manual lists the settings and does not show the page.',items:[
 S('voice2','Voice Control',st,'The same as the Voice Control Switch.',12,{v:['On','Off']}),
 S('vibration','Vibration Notification',st,'The camera buzzes to tell you something.',12,{v:['On','Off'],def:'On',k:'haptic buzz'}),
 S('snap','SnapShot',st,'What the camera starts to shoot when you hold the power/record button while it is off or asleep.',12,{v:['Video','QuickClip','Timelapse'],k:'quick start'}),
 S('wireless','Wireless Connection',st,'Shows the name and password of the camera, sets the Wi-Fi frequency and resets connections.',[12,13],{k:'wifi mimo'}),
 S('codec','Video Compression',st,'Efficiency saves in HEVC and makes smaller files. Compatibility saves in H.264, which works on more devices.',13,{v:['Compatibility','Efficiency'],warn:'Always Efficiency: 4K 4:3, 4K 16:9 at 100 or 120 fps, 1080p at 240 fps, and slow motion in 4K 4x or 1080p 8x.',k:'hevc h.264 h.265 codec'}),
 S('sounds','Sounds',st,'The sounds of the camera.',13,{v:['On','Off'],k:'beep volume silent'}),
 S('grid','Grid',st,'Lines on the live view.',13,{v:['On','Off'],k:'lines thirds'}),
 S('flicker','Anti-Flicker',st,'The camera looks for flickering light and times the shot so you see less of it.',13,{v:['On','Off'],k:'50hz 60hz lamp'}),
 S('temp','Auto-Stop Rec Temp',st,'How warm the camera may get before it stops recording.',13,{v:['Standard','High'],def:'Standard',warn:'High is not available in some countries and regions.',k:'overheating hot temperature'}),
 S('lockoff','Scrn Off When Locked',st,'The screen turns off when you lock it.',13,{v:['On','Off']}),
 S('recoff','Scrn Off When Rec',st,'Turns the screen off a while after you start recording, if you don\'t touch it.',13,{k:'screen off battery'}),
 S('autooff','Auto Power Off',st,'Turns the camera off by itself after the time you set.',13,{k:'sleep timer'}),
 S('ledset','LED',st,'Turns the light of the camera on or off, and the one on a module.',13,{v:['On','Off'],k:'lamp light tally'}),
 S('macro','Macro Lens Detection',st,'Turn it on when you use the macro lens.',13,{v:['On','Off'],k:'close up'}),
 S('livestream','Continue Last Livestream',st,'Lets the camera pick up the last livestream after it stopped.',13,{v:['On','Off'],k:'youtube facebook'}),
 S('language','Language',st,'The language of the screens.',13,{opts:'English, Simplified and Traditional Chinese, Japanese, Korean, Thai, German, Spanish, French, Italian, Russian, Brazilian Portuguese, Turkish, Indonesian and Polish'}),
 S('horizon','Horizon Calibration',st,'Makes the stabilization better. Firmware v01.02.10.10 added it ('+RN('20 January 2022')+'). The manual does not have it.',0,{k:'tilt level'}),
 S('reset','Factory Reset',st,'Puts all settings back.',13,{k:'default'}),
 S('info','Device Info',st,'The name, serial number, firmware version and quick start guide.',13,{k:'about version'}),
 S('compliance','Compliance Info',st,'Information about the approvals of the camera.',13)]},
{n:'Computer',p:19,what:'The camera asks this when you connect it to a computer. The manual does not show the page.',items:[
 S('transfer','File Transfer','Connected to a computer','Lets the computer read the files.',19,{warn:'Unplug the camera and connect it again if copying stops halfway.',k:'copy files usb'}),
 S('webcam','Webcam','Connected to a computer','Uses the camera as a webcam.',19,{k:'stream video call'}),
 S('cancel','Cancel','Connected to a computer','Only charges the camera.',19,{k:'charge'})]}]};
})();
