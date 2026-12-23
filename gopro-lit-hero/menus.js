/* Settings of the LIT HERO. s(name, text, printed page(s), options, extra). The PDF has two printed pages on a sheet. */
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
const MENUS=(()=>{const s=(n,what,p,opts,o={})=>({n,what,p:PG(p),...(opts?{opts}:{}),...o});
return {title:'Touch screen and settings',frame:'menu.html',intro:'The screen is a working copy of the pictures in the manual. Where the manual describes a setting but does not show its screen, the setting is only listed here in words.',tabs:[
{n:'Capture modes',p:PG([17,18]),what:'Swipe left or right on the capture screen, or press the Power/Mode button.',items:[
 s('4:3 Video','Taller video with a wide view, for filming from your own point of view.',18,'UHD 4K, 1440p',{go:'capture.v43',k:'pov record'}),
 s('Video','Widescreen video for a TV or phone.',[18,19],'4K30/25, 1080p30/25 Battery Saver',{go:'capture.video',k:'record film 16:9'}),
 s('Slo-Mo','Video that you can play at half speed, or at normal speed.',[18,19],'4K60/50, 1080p60/50 Battery Saver',{go:'capture.slomo',k:'slow motion 60 fps'}),
 s('Photo','Photos of 12 megapixels with a wide view.',18,'4:3',{go:'capture.photo',k:'picture still'}),
 s('Battery Saver','Records at a lower resolution, so you can record longer and the files are smaller. Tap Video or Slo-Mo at the bottom of the screen.',19,'',{go:'set',k:'1080p resolution'}),
 s('QuikCapture','Press the Shutter button with the camera off: it turns on and records. Press again and it stops and turns off.',[16,41],'On (default), Off',{k:'quick start'})]},
{n:'Light',p:PG(20),what:'The light has its own button on the front. It also works with the camera off and while charging.',items:[
 s('Brightness','Press the Light Control button to go to the next step.',20,'Low, medium, high, off',{k:'lamp torch led dim'}),
 s('Battery use','The light uses the battery of the camera, so you can record for less time. It turns itself off when the battery is too low.',20)]},
{n:'Stabilization',p:PG(21),what:'The LIT HERO records without stabilization. The app does it afterwards.',items:[
 s('HyperSmooth','The GoPro Quik app stabilizes your videos by itself. Save the stabilized video from the app.',21,'',{warn:'Videos are not stabilized on the camera screen, in other apps, or when you copy them from the SD card.',k:'shake steady smooth'})]},
{n:'Voice Control',p:PG([22,23,24]),what:'Tell the camera what to do.',items:[
 s('On or off','A button on the Dashboard.',22,'',{go:'tile.voice'}),
 s('Start and stop','The same as pressing the Shutter button.',22,'"GoPro, capture", "GoPro, stop capture"'),
 s('Action commands','These also change the mode.',23,'"GoPro, start recording", "stop recording", "take a photo", "turn off"'),
 s('Mode commands','These only change the mode.',24,'"GoPro, Video mode", "GoPro, Photo mode"',{warn:'Stop a recording first before you give a new command.'}),
 s('Language and list of commands','Preferences > Voice Control.',[24,41],'',{go:'prefs'})]},
{n:'Dashboard',p:PG(36),what:'Swipe down, with the camera in landscape. Close it with the cross or by swiping up.',items:[
 s('Screen Lock','Turns the lock of the touch screen on or off.',36,'',{go:'tile.lock'}),
 s('Orientation Lock','Turn the camera the way you want it and tap the button.',[25,36],'',{go:'tile.orient',k:'portrait landscape rotate vertical'}),
 s('Camera Beeps','Turns the camera sounds on or off.',36,'',{go:'tile.beeps',k:'mute sound'}),
 s('LEDs On/Off','Turns the LEDs on or off.',36,'',{go:'tile.leds',k:'status light red'}),
 s('Screen Saver','Turns the screen saver on or off.',36,'',{go:'tile.saver'}),
 s('SD card status','Swipe right on the Dashboard. The bar shows what is already in the cloud.',37,'',{go:'sd',k:'memory storage space'}),
 s('Connect Device and Preferences','Swipe left on the Dashboard.',39,'',{go:'dev'})]},
{n:'Playback and files',p:PG([26,33,34]),what:'Swipe up for your last shot.',items:[
 s('Playback','Swipe left or right for other files, and down to go back. Slo-Mo plays at normal speed on the camera.',26,'Pause, resume, delete, volume',{go:'play'}),
 s('Copy to your phone','Connect the camera to the GoPro Quik app and tap Download.',33,'',{k:'transfer wifi app'}),
 s('Copy to a computer','Use an SD card reader.',33,'',{warn:'Videos from the card are not stabilized.',k:'transfer usb'}),
 s('Manage SD Card','Deletes what is in the cloud, everything, or other data.',34,'',{go:'sdm',k:'delete'}),
 s('Auto Clear','Empties the card after everything is safely in the cloud.',[34,40],'',{go:'prefs'}),
 s('Cloud upload','With a subscription the camera uploads when it is on a power outlet.',[31,38],'',{go:'cloud'})]},
{n:'Preferences',p:PG(40),what:'Swipe down for the Dashboard, swipe left and tap Preferences.',items:[
 s('Connections','Wireless on or off, camera name and password, Wi-Fi band and reset.',40,'Wi-Fi Band: 5GHz (default), 2.4GHz',{go:'prefs',k:'wifi bluetooth password'}),
 s('Beep Volume','The volume of the camera sounds.',41,'High (default), Low, Mute',{go:'prefs',k:'sound'}),
 s('Default Mode','The mode after you turn the camera on with the Power/Mode button.',41,'',{go:'prefs'}),
 s('Auto Power Off','Turns the camera off after a while.',41,'1, 5 (default), 15 or 30 min, Never',{go:'prefs',k:'battery sleep'}),
 s('Screen Saver','Turns the screen off. The buttons still work.',42,'1, 2 (default), 3 or 5 min, Never',{go:'prefs'}),
 s('Brightness','A slider for the screen.',42,'',{go:'prefs'}),
 s('Grid','Lines on the screen to frame your shot.',42,'',{go:'prefs'}),
 s('Language','The language on the camera.',42,'',{go:'prefs'}),
 s('Regional Format','The frame rate family for the lights and TVs in your region.',42,'60Hz (NTSC), 50Hz (PAL)',{go:'prefs',k:'flicker ntsc pal'}),
 s('Date and time','Date, date format, time zone, time and daylight savings. The app also sets them.',43,'',{go:'prefs',k:'clock'}),
 s('Camera Info','Camera name, serial number and software version.',44,'',{go:'prefs',k:'firmware'}),
 s('Reset','Format the SD card, reset the camera tips, or go back to factory settings.',[44,47],'',{go:'prefs',warn:'Formatting erases all media on the card.',k:'format factory erase'})]},
{n:'Messages and help',p:PG(45),what:'What the camera can say, and what to do.',items:[
 s('Camera Is Too Hot','The camera turns itself off when it gets too hot. Let it cool down.',45,'Working: -10 to 35 °C (14 to 95 °F). Charging: 0 to 35 °C (32 to 95 °F)',{k:'overheating temperature'}),
 s('SD Card Error','Restart the camera. It tries to repair the files.',45),
 s('Repairing Your File','The camera lost power during a recording or could not save the file. It says when the repair is done.',46),
 s('Memory Card Full','Move or delete files to go on recording.',46),
 s('SD Card Rating','The card is slower than A2 and V30, or has worn out.',46,'',{k:'slow card'}),
 s('Battery Low, Powering Off','The battery is below 10%. If it runs out, the camera saves the video and turns off.',46),
 s('Battery icon','Yellow below 40%, red below 20%.',57),
 s('The camera does not respond','Hold the Power/Mode button for 10 seconds. The camera restarts and keeps its settings.',47,'',{k:'frozen hang restart'})]}]}})();
