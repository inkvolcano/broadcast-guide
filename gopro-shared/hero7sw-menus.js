/* Settings of the HERO7 Silver and HERO7 White. s(name, text, pages in the Silver manual, pages in the White manual, options, extra).
   A setting without pages for this camera is left out. */
const MENUS=(()=>{const A=SCR.A,s=(n,what,a,b,opts,o={})=>{const p=A?a:b;return p&&{n,what,p:PG(p),...(opts?{opts}:{}),...o}},t=(n,a,b,what,items)=>({n,p:PG(A?a:b),what,items:items.filter(Boolean)}),z='The slider sets how much you zoom. It stays until you change it, switch modes or turn the camera off.';
return {title:'Touch screen and settings',frame:'menu.html',intro:'The screen is a working copy of the pictures in the manual. Where the manual describes a setting but does not show its screen, the setting is only listed here in words.',tabs:[
t('Video',[15,16,17,19,20],[15,16,18,19],'Swipe left or right to Video. The round buttons at the bottom are the options.',[
 s('Video Resolution','1440p is taller. 1080p fills a TV screen, with a little cut off at the top and bottom.',15,15,'1440p (default), 1080p, in Preferences > Defaults > Video Resolution',{go:'defs',k:'resolution'}),
 s('4K','Tap the 4K button. It uses more power and more space on the card.',16,0,'',{go:'opt.4k',warn:'Check that your phone or computer can play 4K first.',k:'resolution uhd'}),
 s('Short clip','Tap the clip button. The camera stops by itself.',[17,18],[16,17],'15 seconds (default) or 30, in Preferences > Defaults > Clip Length',{go:'opt.clip',k:'social'}),
 s('Slow motion','Tap the snail button. The camera records 60 frames per second, and you can play it at half speed.'+(A?' 4K turns off by itself.':''),19,18,'',{go:'opt.snail',k:'slomo fps frame rate'}),
 s('Touch Zoom',z+(A?' 4K and slow motion turn off.':' Slow motion turns off.'),[20,21],19,'',{go:'zoom.video',k:'closer fisheye'}),
 s('Video stabilization','The camera steadies your video by itself. The manual gives no setting for it.',21,20,'',{k:'shake steady'}),
 s('HiLight Tag','Marks a moment. Press the Mode button while recording or playing back.',22,21,'',{go:'pl.tag',k:'mark highlight'})]),
t('Photo',[23,24,25,27],[22,23,24,26],'Swipe right to Photo. Photos have 10 megapixels and a wide view.',[
 s('Single photo','Press the Shutter button.',23,22,'',{go:'capture.photo',k:'picture still'}),
 s('Continuous photos','Hold the Shutter button for 4 photos per second.',24,23,'',{go:'capture.photo',k:'series'}),
 s('Burst','Tap the burst button and press the Shutter button for 15 photos in 1 second.',24,23,'',{go:'opt.stackp',k:'fast action'}),
 s('Photo Timer','The camera beeps and the front light blinks until it takes the photo. The timer stays on until you tap it off.',[25,26],[24,25],'3 seconds, 10 seconds',{go:'timer',k:'self timer selfie'}),
 s('Touch Zoom',z,27,26,'',{go:'zoom.photo'}),
 s('WDR, Wide Dynamic Range','The camera uses this by itself for scenes with bright light and shadow. For single photos only.',28,0,'',{k:'hdr contrast'})]),
t('Time Lapse Video',[29,30],[27,28],'Swipe left to Time Lapse Video. The camera takes a frame every 0.5 seconds. Five minutes give about 20 seconds of video.',[
 s('Record a time lapse','Press the Shutter button to start and again to stop. The video plays 15 times faster.',29,27,'',{go:'capture.lapse',k:'interval'}),
 s('4K','The manual pictures a 4K button on this screen. Touch Zoom turns off when you record in 4K.',[29,30],0,'',{go:'capture.lapse'}),
 s('Touch Zoom',z,30,28,'',{go:'zoom.lapse'})]),
t('Exposure Control',[31,32,33],[29,30,31],'Exposure from one part of the picture. Hold the touch screen until brackets appear.',[
 s('Spot Meter','The brackets with a dot in the middle use the center of the picture.',31,29,'',{k:'spot metering'}),
 s('Auto exposure','Drag the brackets to the part that sets the exposure, or tap that part. Then tap the check mark.',31,29,'',{go:'exp',k:'metering'}),
 s('Locked exposure','Tap inside the brackets. The exposure stays as it is until you cancel it.',32,30,'',{go:'exp.lock',k:'ae lock'}),
 s('Turn it off','Press the screen until a square appears and tap the cross at the lower left. It also turns off when you change the mode or restart the camera.',33,31,'',{go:'exp'})]),
t('QuikCapture and voice',[21,34],[20,32],'Record without looking for a menu.',[
 s('QuikCapture','Press the Shutter button with the camera off: it turns on and records. Press again and it stops and turns off. After 12 hours off, the camera takes a little longer to start.',[21,22],20,'On (default), Off, on the Dashboard',{go:'tile.quik',k:'quick start'}),
 s('Voice Control','Turn it on or off on the Dashboard.',34,32,'',{go:'tile.voice',k:'speech commands'}),
 s('Action commands','These also change the mode.',35,[33,34],'"GoPro start recording", "GoPro HiLight", "That was sick" (HiLight Tag), "GoPro stop recording", "GoPro take a photo", "GoPro shoot burst", "GoPro start time lapse", "GoPro stop time lapse", "GoPro turn off"',{warn:'Your voice can turn the camera off, but not on.'}),
 s('Mode commands','These change the mode. Then say "GoPro Capture" or press the Shutter button.',36,35,'"GoPro Video mode", "GoPro Photo mode", "GoPro Burst mode", "GoPro Time Lapse mode", "GoPro Capture", "GoPro Stop Capture"',{warn:'Stop a recording first before you give a new command.'}),
 s('Language and list of commands','In Preferences > Voice Control.',[37,52],[36,50],'Commands, Language',{go:'prefs'})]),
t('Dashboard and playback',[38,40,48,49],[37,39,47,48],'Swipe down for the Dashboard, with the camera in landscape. Swipe up for your last shot.',[
 s('Dashboard','Buttons for Voice Control, Camera Beeps, QuikCapture, Screen Lock and Preferences.',48,47,'',{go:'dash'}),
 s('Connection icons',(A?'GPS, the':'The')+' GoPro app and Auto Upload at the top of the Dashboard. White is on, gray is off or not ready.',49,48,'',{go:'dash',k:'gps cloud status'}),
 s('Playback','Swipe left or right for other files.',[38,39],[37,38],'Delete, playback speed, slider, HiLight Tag, volume',{go:'play'}),
 s('Media Gallery','Tap the button at the top right to select files and delete several together.',[40,41],[39,40],'',{go:'media',warn:'The gallery does not work with the camera in portrait.',k:'delete files'}),
 s('Copy to a computer','Connect the USB-C cable and use the Quik desktop app, or put the SD card in a card reader.',44,43,'',{k:'transfer usb'}),
 s('Upload to the cloud','With a GoPro Plus subscription, the camera uploads by itself when it is on power and the battery is full.',[45,46],[44,45],'Preferences > GoPro Plus',{k:'backup subscription'})]),
t('Preferences',[50,51,52,53],[49,50,51,52],'Swipe down for the Dashboard and tap Preferences.',[
 s('Connections','Wireless connections, the GoPro app and new devices.',[42,43,50,55,69],[41,49,54,68],'GoPro App, Wi-Fi Band (5GHz as delivered, or 2.4GHz), Camera Info, Reset Connections',{go:'prefs',k:'wifi bluetooth phone pair password'}),
 s('Defaults','What the camera starts with.',50,49,'Mode, Clip Length, Video Resolution',{go:'defs'}),
 s('Beep Volume','The volume of the camera sounds.',51,49,'High (default), Med, Low, Off',{go:'prefs',k:'sound'}),
 s('Auto Power Off','Turns the camera off after a while.',51,49,'5, 15 (default) or 30 min, Never',{go:'prefs',k:'battery sleep'}),
 s('LEDs','Which status lights blink.',51,50,'All On (default), All Off, Front Off',{go:'prefs',k:'light red tally'}),
 s('Time, date and date format','Set by the app, or by hand.',51,50,'',{go:'prefs',k:'clock'}),
 s('Landscape Lock','In Touch Screen. The camera then stays in landscape when you turn it.',[12,52],[12,51],'',{go:'prefs',warn:'Portrait shots play back sideways with this lock on.',k:'orientation rotate'}),
 s('Screen Saver and brightness','In Touch Screen. The buttons and Voice Control still work when the screen is off.',52,51,'',{go:'prefs'}),
 s('GPS','In Regional. Saves speed and distance with your video.',52,0,'',{go:'prefs',k:'location telemetry'}),
 s('Language','In Regional. The language on the camera.',52,51,'',{go:'prefs'}),
 s('Video Format','In Regional. The right one for your region prevents flicker with indoor lights.',52,51,'NTSC, PAL',{go:'prefs',k:'flicker 50hz 60hz'}),
 s('About','Updates, camera name, serial number and software version.',[9,53,69],[9,52,68],'Camera Info',{go:'prefs',k:'firmware version'}),
 s('Reset','Format the SD card, reset the settings or the camera tips, or go back to factory settings.',[6,53,55,56],[6,52,54,55],'Format SD Card, Reset Defaults, Reset Camera Tips, Factory Reset',{go:'prefs',warn:'Formatting erases all media on the card.',k:'format erase'})]),
t('Messages and help',[54,55,69],[53,54,68],'What the camera can say, and what to do.',[
 s('Temperature icon','The camera is too hot and must cool down. It turns itself off when needed.',54,53,'',{k:'overheating hot'}),
 s('File Repair icon','The camera tries to repair a damaged file and says when it is done.',54,53),
 s('Memory card full','Move or delete files to go on recording.',54,53),
 s('Low battery','The message comes below 10%. If the battery runs out, the camera saves the video and turns off.',66,65),
 s('The camera does not respond','Hold the Mode button for 10 seconds. The camera restarts and keeps its settings.',55,54,'',{k:'frozen hang restart'}),
 s('Playback on a computer is choppy','The computer may not support H.264 files, or may be too slow for the software.',69,68,'',{k:'stutter'})])]}})();
