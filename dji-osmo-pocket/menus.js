/* DJI Osmo Pocket touch screen: manual v1.2 (September 2019), DJI's release notes, DJI's support page and the guide of the Controller Wheel. id = name used by the practice screen; v = choices that DJI names. */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,...(p?{p}:{}),...o});
const live='On the camera view',up='Swipe up',dn='Swipe down',st='Swipe down > System Settings',lt='Swipe left',rt='Swipe right',ac='Swipe down > System Settings > Accessories',WG='DJI\'s guide for the Controller Wheel and Wireless Module',RN=d=>'DJI release notes of '+d;
return {title:'Touch screen',frame:'menu.html',intro:'The practice screen shows the one page that the manual draws: the camera view. The manual describes the other pages in words only, so you find their settings beside the picture and not as a made-up screen.',tabs:[
{n:'Camera view',p:[7,9],what:'What is on the screen while you shoot.',items:[
 S('format','Shooting mode',live,'The icon at the top left shows the shooting mode. The drawing in the manual shows Photo.',7,{k:'photo video'}),
 S('battery','Battery level',live,'The charge of the battery.',7,{k:'accu power'}),
 S('card','microSD card information',live,'Shows whether there is a card and what it still holds.',7,{k:'time left remaining memory'}),
 S('track','ActiveTrack and FaceTrack',live,'Tap twice on the screen in Photo, Video or Slow Motion. The gimbal then follows the subject, or a face if it finds one. With the camera facing you, FaceTrack starts by itself. Press the Power/Function button or tap the screen to stop.',9,{k:'follow subject tracking',warn:'Not in FPV mode and not in video at 4K and 60 fps.'})]},
{n:'Swipe up: gimbal',p:8,what:'Swipe up for the settings of the gimbal.',items:[
 S('recenter','Re-center',up,'Brings the gimbal back to the middle. Pressing the Power/Function button twice does the same.',[6,8],{k:'reset straight'}),
 S('flip','Flip',up,'Turns the camera from facing forward to facing you, and back. Pressing the Power/Function button three times does the same.',[6,8],{k:'selfie rotate front back'}),
 S('speed','Follow speed',up,'Fast Follow reacts quicker but moves more abruptly. Slow Follow reacts slower and smoother.',8,{v:['Slow Follow','Fast Follow'],k:'smooth quick'}),
 S('gmode','Gimbal mode',up,'Follow: pan and tilt follow the handle. Tilt Locked: only pan follows. FPV: pan, tilt and roll follow.',8,{v:['Follow','Tilt Locked','FPV'],k:'follow tilt locked fpv pan roll'})]},
{n:'Swipe down: settings',p:[7,8],what:'Swipe down for the settings, then swipe left or right to go from one to the next.',items:[
 S('glamour','Glamour Effects',dn,'Makes faces look nicer. Only in Photo mode.',7,{v:['On','Off'],k:'beauty skin'}),
 S('superfine','Superfine',dn,'Records video in a higher quality. Only in Video mode, in 1080p at 24, 25 or 30 fps and in 4K at 23 or 25 fps, as the manual puts it.',7,{v:['On','Off'],k:'quality bitrate',warn:'The camera can get very hot with this on.'}),
 S('save','Save Settings',dn,'Only in Timelapse and Motionlapse. Save just the finished video, or the video and the separate photos.',7,{v:['Video only','Video and original images'],k:'timelapse originals'}),
 S('system','System Settings',dn,'Opens the list of settings. See the System Settings tab.',7),
 S('screen','Screen Settings',dn,'Switches between a picture that fills the screen and one with bars (letterbox).',7,{v:['Full screen','Letterbox'],k:'display aspect'}),
 S('focus','AFS/AFC',dn,'AFS focuses once. AFC keeps focusing while things move.',7,{v:['AFS','AFC'],k:'autofocus continuous single sharp'}),
 S('pro','Pro Settings',dn,'Turns on Pro mode. Then tap Pro at the top left of the camera view to set the format, white balance or exposure yourself.',7,{v:['On','Off'],k:'manual iso shutter white balance wb exposure gain raw'}),
 S('bright','Brightness',dn,'Tap the icon to go through the three brightness levels of the screen.',8,{k:'display dim'}),
 S('under','Waterproof Case Mode',dn,'Turn it on before you use the waterproof case under water. Then turn the camera off, put it in the case and turn it on again.',8,{v:['On','Off'],k:'underwater dive housing'})]},
{n:'System Settings',p:7,what:'The settings behind the gear icon. Swipe left or right to go through them.',items:[
 S('sysbat','Battery',st,'Shows the battery level.',7,{k:'accu charge'}),
 S('calib','Calibration',st,'Calibrates the gimbal, against drift. Put the Osmo Pocket on a steady, flat surface and leave it alone until it is done.',7,{k:'drift horizon crooked'}),
 S('tilt','Tilt Control',st,'Lets you tilt the camera from the touch screen, by sliding up and down.',7,{v:['On','Off'],k:'slide'}),
 S('auto','Auto Power Off',st,'Set after how long the camera turns itself off.',7,{k:'sleep timer standby'}),
 S('storage','Storage',st,'Shows how much room is left on the microSD card. Tap it, and tap again to erase the card.',7,{k:'format erase memory card sd',warn:'Formatting erases the whole card.'}),
 S('acc','Accessories',st,'Shows information about the accessories that are connected.',7),
 S('flicker','Anti-Flicker',st,'Choose the frequency that fits your country, so that lamps don\'t flicker in the picture.',7,{k:'50hz 60hz lamp banding'}),
 S('more','More',st,'See the device information and firmware version, change the language, and reset to the default settings.',7,{k:'reset language firmware serial'}),
 S('tone','Button sound','Settings','Turns off the beep of the buttons. The manual does not mention it.',0,{warn:'From '+RN('2 April 2019')+', firmware v01.06.00.20. They do not say where in the settings it is.',k:'key tone beep mute'})]},
{n:'Swipe left: shooting mode',p:8,what:'Swipe left, then swipe up or down to choose a shooting mode. Swipe left again for its settings.',items:[
 S('photo','Photo',lt,'Swipe left again to set the photo ratio and the countdown timer.',8,{opts:'Photos up to 4000×3000 (12 MP), as JPEG or JPEG+DNG (p. 13)',k:'picture still timer self raw'}),
 S('video','Video',lt,'Swipe left again to set the resolution and the frame rate.',[8,13],{opts:'4K (3840×2160) and 1080p, each at 24, 25, 30, 48, 50 or 60 fps',warn:'2.7K was added with firmware v01.09.00.20 ('+RN('19 September 2019')+').',k:'4k 2.7k 1080 fps resolution'}),
 S('slow','Slow Motion',lt,'Swipe left again to see the speed.',[8,13],{opts:'1080p at 120 fps',k:'slowmo 120'}),
 S('lapse','Timelapse',lt,'Swipe left and then up or down to choose the kind. Tap the blue icon in the camera view to set the length and the interval, and tap OK.',8,{v:['Timelapse','Motionlapse'],k:'interval hyperlapse motionlapse',warn:'Hyperlapse was added with firmware v01.07.00.20 ('+RN('16 May 2019')+').'}),
 S('motion','Motionlapse',lt+' > Timelapse','Timelapse with a moving camera. Point the camera at the start point and tap the icon, then point it at the end point and tap the icon again.',[6,8],{k:'move'}),
 S('pano','Panorama',lt,'Several photos put together into a wide one. You only see the finished picture in the DJI Mimo app, says DJI\'s support page.',8,{v:['180°','3×3'],k:'pano wide'})]},
{n:'Swipe right: playback',p:8,what:'Swipe right to see your photos and videos.',items:[
 S('playback','Playback',rt,'Swipe up or down to go through the photos and videos. Tap a video to play it.',8,{k:'review watch'}),
 S('fav','Favorite or delete',rt+' > swipe right again','Make a photo or video a favorite, or delete it.',8,{k:'erase remove heart'})]},
{n:'Accessories',what:'Settings that only appear with an accessory.',items:[
 S('dialcal','Dial Calibration',ac,'Use it when the gimbal drifts after you put on the Controller Wheel.',0,{warn:'From '+WG+', p. 3.',k:'drift controller wheel'})]}]};
})();
