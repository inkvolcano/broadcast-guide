/* Settings of the HERO (2014), HERO+ and HERO+ LCD. s(name, text, [printed pages H, P, L], options, extra). A page of 0 leaves the item out. */
const MENUS=(()=>{const i=V=='H'?0:V=='P'?1:2,H=!i,ls=(...a)=>a[i]??a[a.length-1],s=(n,what,p,opts,o={})=>p[i]&&{n,what,p:PG(p[i]),...(opts?{opts}:{}),...o},t=(n,p,what,items)=>({n,p:PG(p[i]||p[1]),what,items:items.filter(Boolean)}),SM=ls('Settings','Setup','Setup');
return {title:ls('Status screen and settings','Status screen and settings','Screens and settings'),frame:'menu.html',intro:'A working copy of what the manual shows: the status screen'+ls('',', the settings list',', the settings list, the touch display')+' and the symbols in the menu map. Other screens are described in words.',tabs:[
t('Modes',[[19,20],[16,18,19],[18,22,23]],'The Power/Mode button goes from mode to mode.',[
 s('Video','Records video. The Shutter/Select button starts and stops.',[[20,21],[20],[24]],'',{go:'video',k:'record film'}),
 s('Photo',ls('Takes one photo of 5 megapixels.','Takes one photo of 8 megapixels.'),[22,22,26],'',{go:'photo',k:'picture'}),
 s('Burst','Takes 10 photos in 2 seconds.',[23,23,27],'',{go:'burst',k:'series sport'}),
 s('Time Lapse',ls('Takes a photo every 0.5 seconds.','Takes photos at a set interval.'),[24,24,28],'',{go:'lapse',k:'timelapse interval'}),
 s('Playback','Plays your videos and photos on the touch display.',[0,0,[18,31]],'',{go:'play',k:'watch gallery'}),
 s(SM,'Settings for the whole camera.',[25,35,42],'',{go:'setup',k:'menu'})]),
...(H?[]:[t('Video settings',[0,[17,18],[19,20,22]],'Press the Settings/Tag button in Video mode'+ls('','',', or tap the settings icon')+'.',[
 s('Resolution','More lines give more detail. All choices are Ultra Wide.',[0,[29,30],[36,37]],'1080p (default), 720p SuperView, 720p',{go:ls('fps60','fps60','vset'),k:'quality 1080'}),
 s('Frames per second','60 is for fast action. 30 is for places with little light. With the video format PAL it is 50 and 25.',[0,[29,30],[36,37]],'60, 30 (default). 720p only has 60',{go:'fps60',k:'fps slow motion'}),
 s('Spot Meter','Sets the exposure from one spot in the middle. For filming out of a car, for example.',[0,31,38],'Off (default), On',{go:'spot',k:'exposure metering'}),
 s('Interval, for Looping','Records over the oldest part, so only the last minutes stay.',[0,32,39],'Off (default), 5, 20, 60 or 120 minutes, Max',{go:'inter',warn:'When the card is full, Looping does not record over it. Leave enough space.',k:'loop dashcam'}),
 s('Auto Low Light','Lowers the frame rate by itself when it is dark.',[0,29,36],'',{warn:ls('','Works at 60 and 50 frames per second.','Works at 60 frames per second.'),k:'dark night'}),
 s('HiLight Tag','Press the Settings/Tag button while you record.',[0,21,25],'',{go:'rec',k:'mark highlight'})]),
t('Photo settings',[0,[33,34],[40,41]],'Press the Settings/Tag button in Photo, Burst or Time Lapse mode.',[
 s('Interval','The time between two photos. Only in Time Lapse mode.',[0,33,40],'0.5 (default) to 60 seconds',{go:'pset',k:'timelapse'}),
 s('Spot Meter','Each mode has its own setting.',[0,34,41],'Off (default), On',{go:'pset',k:'exposure'})])]),
t(SM,[[19,25],[19,35],[23,42]],'Go to '+SM+' with the Power/Mode button and press the Shutter/Select button.'+ls(' Hold the Shutter/Select button for 2 seconds to leave.',''),[
 s('Resolution','More lines give more detail. All choices are Ultra Wide.',[[26,27],0,0],'720p SuperView 60 (default), 720p 60, 1080p 30. With PAL: 50 and 25',{go:'res',k:'quality fps frame rate slow motion'}),
 s('Spot Meter','Sets the exposure from one spot in the middle. For filming out of a car, for example.',[28,0,0],'Off (default), On',{go:'spot',k:'exposure metering'}),
 s('Wireless','Connects the camera to the app or a remote. The blue light blinks when it is on.',[0,35,42],ls('','Off (default), GoPro App, REM CTRL, RESET Wi-Fi','Off (default), GoPro App, Wi-Fi Remote Control, Wi-Fi Reset Settings'),{go:'wifi',k:'wifi phone remote'}),
 s('Touch Display','Turns the display off, or lets it go dark after a while.',[0,0,43],'On (default), Off. Sleep: 1 minute (default), 2 minutes, 3 minutes, Never',{go:'tdisp',k:'screen sleep battery'}),
 s(ls('Upside Down','Orientation'),'For a camera that hangs upside down.',[28,37,44],'Up (default), Down',{go:'updown',k:'flip rotate'}),
 s('QuikCapture','With the camera off: press the Shutter/Select button for video, hold it 2 seconds for time lapse.',[29,38,45],ls('On (default), Off','Off (default), On'),{go:'rabbit',warn:ls(undefined,'Does not work with the remote or the app.'),k:'quick start'}),
 s('LEDs','Which status lights work.',[30,39,46],'Both On (default), Both Off, Front On, Rear On',{go:'led',k:'light tally red'}),
 s('Beeps','The camera sounds.',[30,39,46],ls('100% (default), 70%, Off','On (default), Off'),{go:'beep',k:'sound volume silent'}),
 s(ls('NTSC/PAL','Video Format'),'NTSC for most of North America, PAL for most other regions.',[30,39,46],'NTSC (default), PAL',{go:ls('ntsc','tv'),k:'flicker region'}),
 s('Date/Time','GoPro\'s software '+ls('','or app ')+'sets it when you connect the camera. You can also set it by hand.',[31,40,47],'',{go:'date',k:'clock'}),
 s('Delete','Deletes the last file, or everything.',[31,40,47],'Last, All/Format',{go:'bin',warn:'All/Format erases every file on the card.',k:'erase format card'})]),
...(V=='L'?[t('Playback',[0,0,[31,32,33]],'On the touch display, or with the camera buttons.',[
 s('Watch a video or photo','Choose Playback, go through the thumbnails with the arrows and tap one.',[0,0,31],'',{go:'gallery',k:'play gallery'}),
 s('Cut a short clip','Saves a piece of a video as a new file. The original stays the same.',[0,0,[32,33]],'5 (default), 15 or 30 seconds',{go:'clip',k:'trim edit'}),
 s('Save a photo from a video','Choose Still while you make a clip.',[0,0,[32,33]],'',{go:'clip',k:'frame grab'})])]:[]),
t('Messages and help',[[37,38,45],[41,42],[48,49]],'What the camera can say, and what to do.',[
 s('NO SD','Put in a microSD, microSDHC or microSDXC card.',[37,41,48]),
 s('FORMAT SD?','The card is not formatted. Yes formats it, No lets you use another card.',[37,0,0],'',{warn:'Yes deletes everything on the card.'}),
 s('FULL','Delete files or use another card.',[37,41,48]),
 s('SD ERR','The camera cannot read the card. Format it in the camera.',[37,41,48],'',{warn:'Formatting deletes everything on the card.'}),
 s('File Repair symbol, a plaster',ls('The last video was damaged. Press any button to repair it.','The last video was damaged and the camera tries to repair it. When it is done, press any button.'),[38,42,49]),
 s('Temperature symbol, a thermometer','The camera is too hot. Let it cool down before you go on.',[38,42,49],'',{k:'overheating'}),
 s('Low battery','The battery symbol blinks below 10%. If the battery runs out, the camera saves the file and turns off.',[34,48,55]),
 s('Reset the wireless name and password','The password goes back to goprohero.',[0,36,43],'',{go:'wreset',k:'forgot password'}),
 s('The camera does not respond','Hold the Power/Mode button for 8 seconds until the camera turns off. Your files and settings stay.',[45,50,57],'',{k:'frozen hang restart'})])]}})();
