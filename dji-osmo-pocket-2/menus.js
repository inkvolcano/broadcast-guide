/* DJI Pocket 2 touchscreen: manual v1.2 (March 2021), DJI's release notes and the guides of the Mini Control Stick and the Do-It-All Handle. id = name used by the practice screen; v = choices that DJI names. */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,...(p?{p}:{}),...o});
const live='On the camera view',up='Swipe up',dn='Swipe down',st='Swipe down > System Settings',lt='Swipe left',rt='Swipe right',ac='Swipe down > Settings > Accessories',HG='DJI\'s guide for the Do-It-All Handle',SG='DJI\'s guide for the Mini Control Stick',RN=d=>'DJI release notes of '+d;
return {title:'Touchscreen',frame:'menu.html',intro:'The practice screen shows the one page that the manual draws: the camera view. The manual describes the other pages in words only, so you find their settings beside the picture and not as a made-up screen.',tabs:[
{n:'Camera view',p:[6,8],what:'What is on the screen while you shoot.',items:[
 S('battery','Battery level',live,'The charge of the battery, in percent.',6,{k:'accu power'}),
 S('format','Shooting mode and format',live,'The icon shows the shooting mode. In the drawing the numbers next to it are 1080/48: the resolution and the frame rate.',6,{k:'resolution fps'}),
 S('card','microSD card information',live,'What the card still holds, such as the recording time.',6,{k:'time left remaining memory'}),
 S('track','ActiveTrack and FaceTrack',live,'Tap twice on the screen in Photo, Video or Slow Motion. The gimbal then follows the subject, or a face if it finds one. Press the Function button or tap the screen to stop.',8,{k:'follow subject tracking',warn:'Not in FPV mode, in video at 4K and 60 fps, in High Quality video at 4K and 30 fps, or in 8x Slow Motion. With a wireless connection to DJI Mimo it does not work in video at 4K and 48, 50 or 60 fps.'}),
 S('zoom','Zoom or tilt','Swipe down, then tap the icon','Choose what the on-screen control does: tilt the gimbal or zoom.',7,{v:['Gimbal Pitch Control','Zoom Control'],k:'zoom pitch tilt'})]},
{n:'Swipe up: gimbal',p:7,what:'Swipe up for the settings of the gimbal.',items:[
 S('recenter','Re-center',up,'Brings the gimbal back to the middle. Pressing the Function button twice does the same.',[5,7],{k:'reset straight'}),
 S('flip','Flip',up,'Turns the camera from facing forward to facing you, and back. Pressing the Function button three times does the same.',[5,7],{k:'selfie rotate front back'}),
 S('speed','Follow speed',up,'Fast Follow reacts quicker but moves more abruptly. Slow Follow reacts slower and smoother.',7,{v:['Fast Follow','Slow Follow'],k:'smooth quick'}),
 S('gmode','Gimbal mode',up,'Follow: pan and tilt follow the handle and the horizon stays level, good for most shots. Tilt Locked: only pan follows, for shots where you move the camera up and down. FPV: all three axes follow.',7,{v:['Follow','Tilt Locked','FPV'],k:'follow tilt locked fpv pan roll'})]},
{n:'Swipe down: settings',p:7,what:'Swipe down for the settings, then swipe left or right to go from one to the next.',items:[
 S('system','System Settings',dn,'Opens the list of settings. See the System Settings tab.',7),
 S('glamour','Glamour Effects',dn,'Makes faces look nicer in photos and videos.',7,{v:['On','Off'],k:'beauty skin'}),
 S('pro','Pro Settings',dn,'Turns on Pro mode. Then tap Pro at the top left of the camera view to set the format, white balance and exposure yourself.',7,{v:['On','Off'],k:'manual iso shutter white balance wb exposure gain raw'}),
 S('pixel','Pixel Settings',dn,'Photos of 16 or 64 megapixels. The choice works once you go to the shooting mode.',7,{v:['16 MP','64 MP'],k:'resolution high pixel'}),
 S('wmic','Wireless microphone','Swipe down, then swipe left','Links the wireless microphone transmitter with the Do-It-All Handle. Tap the icon, switch the microphone on and press its linking button.',0,{warn:'From '+HG+', p. 3 and 4. It needs that handle.',k:'mic link audio pair'})]},
{n:'System Settings',p:7,what:'The settings behind the gear icon.',items:[
 S('screen','Screen Settings',st,'Switches between a picture that fills the screen and one with bars (letterbox).',7,{v:['Full screen','Letterbox'],k:'display aspect'}),
 S('storage','Storage',st,'Shows how much room is left on the microSD card. Tap it and then tap Format to erase the card.',7,{k:'format erase memory card sd',warn:'Formatting erases the whole card.'}),
 S('ft','FT (Selfie)',st,'With this on, FaceTrack starts by itself when the camera faces you and finds a face.',7,{v:['On','Off'],k:'facetrack selfie'}),
 S('acc','Accessories',st,'Shows information about the accessories that are connected.',7),
 S('calib','Calibration',st,'Calibrates the gimbal, against drift. Put the Pocket 2 on a steady, flat surface and leave it alone until it is done.',7,{k:'drift horizon crooked'}),
 S('flicker','Anti-Flicker',st,'Choose the frequency that fits your country, so that lamps don\'t flicker in the picture.',7,{k:'50hz 60hz lamp banding'}),
 S('tone','Key Tone',st,'Turns the beep of the buttons on or off.',7,{v:['On','Off'],k:'sound beep mute'}),
 S('more','More',st,'Reset to the default settings, change the language, and see the firmware version, serial number and battery information.',7,{k:'reset language firmware serial'})]},
{n:'Swipe left: shooting mode',p:8,what:'Swipe left, then swipe up or down to choose a shooting mode. Swipe left again for its settings.',items:[
 S('pano','Panorama',lt,'Several photos put together into a wide one.',8,{v:['180°','3×3'],k:'pano wide'}),
 S('photo','Photo',lt,'Swipe left again to set the photo ratio and the countdown timer.',8,{opts:'Photos up to 9216×6912 (64 MP), as JPEG or DNG (p. 13)',k:'picture still timer self'}),
 S('video','Video',lt,'Swipe left again to set the resolution and the frame rate.',[8,13],{opts:'4K (3840×2160), 2.7K (2720×1530) and 1080p, each at 24, 25, 30, 48, 50 or 60 fps',k:'4k 2.7k 1080 fps resolution'}),
 S('hdr','HDR Video',lt,'Video with more detail in light and dark parts. The picture gets narrower: it looks like a 38 mm lens.',8,{k:'dynamic range',warn:'Added with firmware v01.02.00.50 ('+RN('5 January 2021')+').'}),
 S('slow','Slow Motion',lt,'Swipe left again to see the speed.',[8,13],{opts:'1080p at 120 or 240 fps',k:'slowmo 120 240'}),
 S('lapse','Timelapse',lt,'Swipe left and then up or down to choose the kind. Tap the icon in the camera view to set the length and the interval, or for Hyperlapse the resolution and the speed, and tap OK.',8,{v:['Timelapse','Motionlapse','Hyperlapse'],k:'interval hyperlapse motionlapse'}),
 S('motion','Motionlapse',lt+' > Timelapse','Timelapse with a moving camera. Point the camera at the start point and tap the icon, then point it at the end point and tap the icon again.',[6,8],{k:'move'}),
 S('story','Story mode',lt,'Templates for short videos in which the gimbal moves or zooms by itself. Connect to DJI Mimo to finish the video.',8,{k:'template',warn:'Needs firmware v01.02.00.50 or later.'})]},
{n:'Swipe right: playback',p:8,what:'Swipe right to see your photos and videos.',items:[
 S('playback','Playback',rt,'Swipe up or down to go through the photos and videos. Tap a video to play it.',8,{k:'review watch'}),
 S('select','Select several',rt,'Tap the picture icon to choose more than one photo or video.',8),
 S('fav','Favorite or delete',rt+' > swipe right again','Tap the heart to make it a favorite, or the bin to delete it.',8,{k:'erase remove heart'})]},
{n:'Accessories',what:'Settings that only appear with an accessory. They come from the guides of those accessories.',items:[
 S('stickspeed','Control Stick',ac,'Sets the speed of the Mini Control Stick.',0,{warn:'From '+SG+', p. 2. The zoom speed was added with '+RN('30 October 2020')+'.',k:'joystick speed'}),
 S('handleinfo','Do-It-All Handle',ac,'Shows the Wi-Fi password for the connection to DJI Mimo.',0,{warn:'From '+HG+', p. 3.',k:'wifi password wireless'})]}]};
})();
