/* Modes and settings of the Fusion. s(name, text, printed pages, options, extra) */
const MENUS=(()=>{const s=(n,what,p,opts,o={})=>({n,what,p:PG(p),...(opts?{opts}:{}),...o}),t=(n,p,what,items)=>({n,p:PG(p),what,items});
return {title:'Status screen and settings',frame:'menu.html',intro:'A working copy of the status screen. It shows the six screens that the manual pictures. The other screens are described in words.',tabs:[
t('Video',[36,37],'The Mode button goes from Video to Photo, Time Lapse and Settings.',[
 s('Video','Records video all around you, with sound.',[36],'',{go:'main',k:'record film'}),
 s('Resolution and frames per second','5.2K gives the most detail. 3K at 60 is smoother and allows slow motion.',[37,38,39],'5.2K 30 (default), 3K 60. With PAL: 25 and 50',{go:'mv',k:'quality fps slow motion'}),
 s('Field of view','Always Spherical: everything around the camera.',[39],'',{k:'fov 360 angle'}),
 s('Protune','More control over the picture, for people who edit their video.',[40,50],'Off (default), On',{go:'mv',k:'iso ev log'}),
 s('HiLight Tag','Press the Mode button while you record.',[27],'',{go:'rec',k:'mark highlight'})]),
t('Photo',[41,42,43],'All photos have 18 megapixels and show everything around the camera.',[
 s('Photo','Takes one photo. The manual also calls it Single.',[41],'',{go:'cp',k:'picture still'}),
 s('Burst','Takes up to 30 photos in 1 second.',[41],'',{go:'cb',k:'series sport'}),
 s('Rate, for Burst','How many photos in how many seconds.',[42],'30 in 1 (default), 2, 3 or 6 seconds. 10 in 1, 2 or 3 seconds. 5 in 1 second. 3 in 1 second',{go:'rate',k:'speed'}),
 s('Night','Keeps the shutter open longer, for dim and dark places.',[41],'',{go:'night',warn:'Not for photos from the hand.',k:'dark evening'}),
 s('Shutter, for Night','How long the shutter stays open.',[42],'Auto, 2 (default), 5, 10, 20 or 30 seconds',{go:'night',k:'exposure long'}),
 s('RAW Format','Keeps a .gpr file next to the .jpg, for editing. Only for Photo.',[43],'Off (default), On',{go:'mp',warn:'You need a card reader to copy RAW photos.',k:'gpr dng edit'}),
 s('Protune','For Photo, Burst and Night.',[43,50],'Off (default), On',{go:'mp'})]),
t('Time Lapse',[44,45,46,47,48,49],'Shows how something changes over time.',[
 s('Time Lapse Photo','Takes a photo at a set interval. This one is chosen when the camera is new.',[44],'',{go:'lapse',k:'timelapse'}),
 s('Time Lapse Video','Makes a video without sound that you can share at once.',[44],'',{go:'ml',k:'timelapse'}),
 s('Night Lapse Photo','A time lapse for the dark.',[45],'',{go:'ml',k:'stars night'}),
 s('Interval','The time between two photos.',[47,48],'Time Lapse Video: 0.5 (default), 1, 2, 5, 10, 30, 60 seconds. Time Lapse Photo: 0.5 seconds is the default. Night Lapse Photo: Auto (default), 4, 5, 10, 15, 20, 30 seconds, 1, 2, 5, 30, 60 minutes',{go:'ml',k:'timing speed'}),
 s('Shutter, for Night Lapse Photo','How long the shutter stays open.',[49],'Auto, 2 (default), 5, 10, 15, 20, 30 seconds',{go:'ml',k:'exposure'}),
 s('Resolution, for Time Lapse Video','The same two choices as for video.',[44,46],'5.2K 30 (default), 3K',{go:'ml'}),
 s('Protune','For Time Lapse Photo and Night Lapse Photo, not for Time Lapse Video.',[49,50],'Off (default), On',{go:'ml'})]),
t('Protune',[50,51,52],'Each capture mode keeps its own Protune settings.',[
 s('ISO, for video','How sensitive the camera is to light. Higher is brighter with more noise.',[51,52],'400, 800, 1200, 1600, 3200, 6400',{k:'gain dark noise brightness'}),
 s('ISO, for photos','The same for photos.',[51],'100, 200, 400, 800',{k:'gain noise brightness'}),
 s('EV Comp','Makes the picture brighter or darker.',[52],'-2.0 to +2.0, default 0',{k:'exposure brightness'}),
 s('Reset','Puts all Protune settings back.',[52])]),
t('Connections',[14,33,34,57],'Settings > Connections.',[
 s('Turn On','Turns on wireless, so that you can use the GoPro app.',[33],'Yes',{go:'conn',k:'wifi bluetooth phone'}),
 s('Cam Info','Shows the name and password of the camera.',[14],'',{go:'conn',k:'wifi password ssid'}),
 s('Band','5 GHz copies faster. Choose 2.4 GHz when your phone or region has no 5 GHz.',[34],'5GHz (default), 2.4GHz',{go:'conn',k:'wifi speed'}),
 s('Reset','Clears all connections and the password. The camera then turns off.',[57],'',{go:'conn',k:'password'})]),
t('Voice Control',[28,29,30,31],'Settings > Voice Control.',[
 s('Turn on or off','The camera listens for commands.',[28,31],'On, Off',{go:'voice',k:'speech microphone'}),
 s('Commands that do something','They work in any mode.',[29],'GoPro start recording, GoPro stop recording, GoPro HiLight, That was sick, GoPro take a photo, GoPro shoot burst, GoPro start time lapse, GoPro stop time lapse, GoPro turn off',{go:'voice',k:'speech say'}),
 s('Commands that change the mode','They only change the mode.',[30],'GoPro Video mode, GoPro Photo mode, GoPro Burst mode, GoPro Time Lapse mode',{go:'voice'}),
 s('Voice Control Language','The language of the commands.',[31],'',{go:'voice'})]),
t('Preferences',[9,13,53,54,55,58],'Settings > Preferences.',[
 s('Beep Volume','How loud the beeps are.',[53],'Off, Low, Medium, High (default)',{go:'pref',k:'sound silent'}),
 s('LED','Which status lights blink.',[53],'All On (default), All Off',{go:'pref',k:'light tally red'}),
 s('Date and Time','The app and Fusion Studio set them for you. You can also do it by hand.',[54],'',{go:'pref',k:'clock'}),
 s('Video Format','NTSC for most of North America, PAL for most other regions. The right one prevents flicker indoors.',[54],'NTSC (default), PAL',{go:'pref',k:'flicker region'}),
 s('Status Screen Light','The light behind the status screen.',[55],'On (default), Off',{go:'pref',k:'backlight'}),
 s('Format','Erases one card or both.',[9],'',{go:'pref',warn:'Everything on the card is erased.',k:'erase delete card'}),
 s('Reset','Back to how the camera left the factory. The files on the cards stay.',[58],'',{go:'pref',k:'factory'}),
 s('About','Shows the software version, and the serial number.',[13,72],'',{go:'pref',k:'firmware version'})]),
t('In the GoPro app',[25,54,55,56,57],'These settings are only in the app, after you connect the camera.',[
 s('QuikCapture','Turns the start with one press on or off.',[25],'On (default), Off',{k:'quick start'}),
 s('GPS','Saves where you filmed.',[54],'',{k:'location'}),
 s('Language','The language on the camera.',[55]),
 s('Reset Defaults','Puts the settings back. Date, time, name and password stay.',[57],'',{k:'restore'}),
 s('Bluetooth Devices','Connects devices that track your activity.',[34],'',{k:'sensor'})]),
t('Messages and help',[56,57],'What the camera can say, and what to do.',[
 s('NO SD','A card is missing. The message says which one. The camera needs two.',[56],'',{k:'card'}),
 s('SD CARDS FULL','Delete files or put in other cards. The camera also shows FULL when the smaller card is full.',[8,56],'',{k:'space'}),
 s('SD ERROR','The camera cannot read the card. Format the cards.',[56],'',{k:'card'}),
 s('FILE DAMAGED','The last recording stopped too soon. Press the Shutter button to repair the file.',[56],'',{k:'repair corrupt'}),
 s('TOO HOT - SHUTTING DOWN','Let the camera cool down.',[56],'',{warn:'High resolution, still air and the GoPro app make it warmer.',k:'temperature overheat'}),
 s('The camera does not respond','Hold the Mode button for 8 seconds. It turns off and starts again. All settings stay.',[57],'',{k:'frozen crash restart'})])]}})();
