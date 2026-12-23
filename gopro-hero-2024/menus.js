/* Settings of the HERO (2024). s(name, text, printed page(s), options, extra). The PDF has two printed pages on a sheet. */
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
const MENUS=(()=>{const s=(n,what,p,opts,o={})=>({n,what,p:PG(p),...(opts?{opts}:{}),...o});
return {title:'Touch screen and settings',frame:'menu.html',intro:'The screen is a working copy of the pictures in the manual. Where the manual describes a setting but does not show its screen, the setting is only listed here in words.',tabs:[
{n:'Capture modes',p:PG([17,18]),what:'Swipe left or right on the capture screen, or press the Power/Mode button.',items:[
 s('Video','Widescreen video with a wide view, for a TV or phone.',17,'4K30/25, 16:9',{go:'capture.video',k:'record film 16:9'}),
 s('Slo-Mo','Video that you can play at half speed, or at normal speed.',17,'2.7K60/50, 16:9',{go:'capture.slomo',k:'slow motion 60 fps'}),
 s('Photo','Photos of 12 megapixels with a wide view.',17,'4:3',{go:'capture.photo',k:'picture still'}),
 s('Battery Saver','Records video in 1080p instead of 4K, so you can record longer and the files are smaller. It is a button on the Dashboard.',19,'',{go:'tile.bsave',k:'1080p resolution'}),
 s('QuikCapture','Press the Shutter button with the camera off: it turns on and records. Press again and it stops and turns off.',[16,40],'On (default), Off',{k:'quick start'})]},
{n:'Stabilization',p:PG(20),what:'The camera records without stabilization. The app does it afterwards.',items:[
 s('HyperSmooth','The GoPro Quik app stabilizes your videos by itself. Save the stabilized video from the app.',20,'',{warn:'Videos are not stabilized on the camera screen, in your library on gopro.com, or when you copy them from the SD card.',k:'shake steady smooth'})]},
{n:'Voice Control',p:PG([21,22,23]),what:'Tell the camera what to do.',items:[
 s('On or off','A button on the Dashboard.',21,'',{go:'tile.voice'}),
 s('Start and stop','The same as pressing the Shutter button.',21,'"GoPro, capture", "GoPro, stop capture"'),
 s('Action commands','These also change the mode.',22,'"GoPro, start recording", "stop recording", "take a photo", "turn off"'),
 s('Mode commands','These only change the mode.',23,'"GoPro, Video mode", "GoPro, Photo mode"',{warn:'Stop a recording first before you give a new command.'}),
 s('Language and list of commands','Preferences > Voice Control.',[23,41],'',{go:'prefs'})]},
{n:'Dashboard',p:PG(35),what:'Swipe down, with the camera in landscape. Close it with the cross or by swiping up.',items:[
 s('Voice Control','Turns the spoken commands on or off.',35,'',{go:'tile.voice'}),
 s('Camera Beeps','Turns the camera sounds on or off.',35,'',{go:'tile.beeps',k:'mute sound'}),
 s('Screen Saver','Turns the screen saver on or off.',35,'',{go:'tile.saver'}),
 s('Orientation Lock','Turn the camera the way you want it and tap the button.',[24,35],'',{go:'tile.orient',k:'portrait landscape rotate vertical'}),
 s('Battery Saver','Turns Battery Saver on or off.',[19,35],'',{go:'tile.bsave'}),
 s('Screen Lock','Turns the lock of the touch screen on or off.',35,'',{go:'tile.lock'}),
 s('SD card status','Swipe right on the Dashboard. The bar shows what is already in the cloud.',36,'',{go:'sd',k:'memory storage space'}),
 s('Connect Device and Preferences','Swipe left on the Dashboard.',38,'',{go:'dev'})]},
{n:'Playback and files',p:PG([25,32,33]),what:'Swipe up for your last shot.',items:[
 s('Playback','Swipe left or right for other files, and down to go back. Slo-Mo plays at normal speed on the camera.',25,'Pause, resume, delete, volume',{go:'play'}),
 s('Copy to your phone','Connect the camera to the GoPro Quik app and tap Download.',32,'',{k:'transfer wifi app'}),
 s('Copy to a computer','Use an SD card reader.',32,'',{warn:'Videos from the card are not stabilized.',k:'transfer usb'}),
 s('Manage SD Card','Deletes what is in the cloud, everything, or other data.',33,'',{go:'sdm',k:'delete'}),
 s('Auto Clear','Empties the card after everything is safely in the cloud.',[33,39],'',{go:'prefs'}),
 s('Cloud upload','With a subscription the camera uploads when it is on a power outlet and fully charged.',[30,37],'',{go:'cloud'})]},
{n:'Preferences',p:PG(38),what:'Swipe down for the Dashboard, swipe left and tap Preferences.',items:[
 s('Connections','Wireless on or off, camera name and password, Wi-Fi band and reset.',[27,39],'Wi-Fi Band: 5GHz (default), 2.4GHz',{go:'prefs',k:'wifi bluetooth password'}),
 s('Beep Volume','The volume of the camera sounds.',40,'High (default), Low, Mute',{go:'prefs',k:'sound'}),
 s('Default Mode','The mode after you turn the camera on with the Power/Mode button.',40,'',{go:'prefs'}),
 s('Auto Power Off','Turns the camera off after a while.',40,'1, 5 (default), 15 or 30 min, Never',{go:'prefs',k:'battery sleep'}),
 s('LEDs','Which status lights blink.',40,'All On (default), All Off, Front Off Only',{go:'prefs',k:'status light red tally'}),
 s('Screen Saver','Turns the screen off. The buttons still work.',41,'1, 2 (default), 3 or 5 min, Never',{go:'prefs'}),
 s('Brightness','A slider for the screen.',41,'',{go:'prefs'}),
 s('Grid','Lines on the screen to frame your shot.',41,'',{go:'prefs'}),
 s('Language','The language on the camera.',42,'',{go:'prefs'}),
 s('Regional Format','The frame rate family for the TVs in your region. The right one prevents flicker.',42,'60Hz (NTSC), 50Hz (PAL)',{go:'prefs',k:'flicker ntsc pal'}),
 s('Date and time','Date, date format, time zone, time and daylight savings. The app also sets them.',[42,43],'',{go:'prefs',k:'clock'}),
 s('Camera Info','Camera name, serial number and software version.',43,'',{go:'prefs',k:'firmware'}),
 s('Reset','Format the SD card or go back to factory settings.',[43,46],'',{go:'prefs',warn:'Formatting erases all media on the card.',k:'format factory erase'})]},
{n:'Messages and help',p:PG(44),what:'What the camera can say, and what to do.',items:[
 s('Camera Is Too Hot','The camera turns itself off when it gets too hot. Let it cool down.',44,'Working: -10 to 35 °C (14 to 95 °F). Charging: 0 to 35 °C (32 to 95 °F)',{k:'overheating temperature'}),
 s('SD Card Error','Restart the camera. It tries to repair the files.',44),
 s('Repairing Your File','The camera lost power during a recording or could not save the file. It says when the repair is done.',45),
 s('Memory Card Full','Move or delete files to go on recording.',45),
 s('SD Card Rating','The card is slower than A2 V30/UHS-3, or has worn out.',45,'',{k:'slow card'}),
 s('Battery Low, Powering Off','The battery is below 10%. If it runs out, the camera saves the video and turns off.',45),
 s('Battery icon','Yellow below 40%, red below 20%.',55),
 s('The camera does not respond','Hold the Power/Mode button for 10 seconds. The camera restarts and keeps its settings.',46,'',{k:'frozen hang restart'})]}]}})();
