/* Menu reference for the original URSA. Names, rows and values follow the screen pictures and text on pages 26-47 of the manual. */
const MENUS=(()=>{
const S=(n,at,what,p,o={})=>({n,at,what,p,...o}),pc=p=>({v:{r:[0,100,1],u:'%'},vp:p,d:50,dp:p}),ic=d=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`,
 up='Tap the arrows to change it.';
return {title:'Menus',intro:'Every setting on the two touchscreens and in the viewfinder, with the manual page. Press MENU below a touchscreen for the dashboard, or hold it to go straight to the settings.',
live:{skin:'touch',layout:[29,31,32,35,36],open:1,keys:[],pic:false,hint:'Tap an icon on the left for another menu. Tap a setting to read what it does.',
 note:'Practice copy of the settings screen. Rows, order and first values are those in the pictures of the manual, so they are examples and not factory settings. Sliders run from 0 to 100 here because the pictures show 50% in the middle. The manual does not give the ends.',
 side:[ic('<path d="M9 7h3l1.500-3h5l1.500 3h3l1.500 5v8l-1.500 5H9l-1.500-5v-8z"/><circle cx="16" cy="16" r="5"/><path d="M7.500 12 5 10v12l2.500-2M24.500 12 27 10v12l-2.500-2"/>'),ic('<rect x="11" y="3" width="10" height="16" rx="5"/><path d="M11 9h10M11 13h10M7 14v2a9 9 0 0 0 18 0v-2M16 25v4M12 29h8"/>'),ic('<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="5" fill="currentColor"/>'),ic('<rect x="3" y="6" width="26" height="18" rx="1"/><path d="M9 27h14"/>')]},
tabs:[
{n:'Touchscreen',home:1,p:26,what:'What the touchscreen shows when the settings are closed. Press DISP below it to step through the displays.',items:[
 S('Status strip','Top of the screen','Shows ISO, white balance, shutter angle, iris, frame rate, codec and resolution. It is always visible at the top.',26),
 S('Power indicator','Top right','A battery icon on battery power, or a plug icon on external power.',26,{k:'battery'}),
 S('Duration display','Record time','Counts hours, minutes, seconds and frames of your clips. Each new clip continues from the end of the last one.',27,{warn:'The clips themselves carry time of day timecode, so check the time in the camera menu.',k:'timecode counter'}),
 S('Transport display','Left of the counter','A bright icon that shows which transport button is in use. It also warns about dropped frames, and shows FULL when there is no room left.',27),
 S('Exposure scope','Bottom left','A histogram: dark tones on the left, bright tones on the right. The manual advises to open the iris until the curve ends at the bottom right edge.',27,{k:'histogram ettr'}),
 S('Focus scope','Bottom middle','A curve that rises when the picture gets sharper. Turn the focus ring until the peak is at its highest.',27),
 S('Audio scope','Bottom right','The last 3 seconds of sound. Red tips mean that the sound was too loud and is distorted.',27,{k:'clipping waveform'}),
 S('Media timeline','Bottom','One bar for each CFast card, with your clips and the recording time that is left.',28,{opts:'Red: writing. Green: reading. Yellow: card error.',k:'card space full'}),
 S('Slate','SLATE button','Notes that are saved in the clip: project name, reel, scene, shot, take, angle, comments and keywords. Tap a text to change it with the keyboard on the screen.',[39,40],{k:'metadata clapper',opts:'Tap the round arrow icon next to scene, shot or take to let that number go up with every recording.'}),
 S('Change notes of a recorded clip','Slate, during playback','Play the clip, open the slate, change the text and tap "update".',39,{k:'metadata edit'})]},
{n:'Dashboard',home:1,p:28,what:'Opens with MENU, or by pressing DISP until it appears.',items:[
 S('Format Card','Icon','Erases a CFast card and prepares it for this camera. Choose the slot, tap "continue", then choose HFS+ or exFAT and confirm.',[11,28],{opts:'HFS+ (advised, data is easier to rescue), exFAT (works on Mac and Windows)',warn:'Everything on the card is lost.',k:'erase clear cfast'}),
 S('Zebra','Icon','Shows or hides the zebra lines on the monitor.',28),
 S('SDI Guides','Icon','Shows or hides the guides.',28,{k:'frame guides'})]},
{n:'Camera',p:29,items:[
 S('Camera ID','Row 1','The name of this camera. It is saved in each clip, which helps when you use several cameras.',29,{v:'text:Blackmagic URSA',dp:29,go:'id'}),
 S('Date','Row 2','Tap + and - for day, month and year.',29,{v:'text:21 09 2015',dp:29,go:'date'}),
 S('Time','Row 3','Tap + and - for hour and minute. The clock counts 24 hours.',29,{v:'text:11 04',dp:29,opts:'The Camera Setup Utility also sets the clock over USB.',go:'time',k:'clock'}),
 S('ISO','Row 4','How sensitive the camera is to light. 400 is the best setting. 800 helps in low light, and 200 gives richer colors in bright light.',30,{v:['200','400','800'],d:'800',dp:29,go:'iso',k:'gain asa'}),
 S('White Balance','Row 5','Matches the color of the light so that white looks white. '+up,30,{v:['2500K','2800K','3000K','3200K','3400K','3600K','4000K','4500K','4800K','5000K','5200K','5400K','5600K','6000K','6500K','7000K','7500K','8000K'],d:'5600K',dp:29,opts:'2500 to 4800K: tungsten, fluorescent, candle light, sunrise. 5000 to 5600K: a clear sunny day. 6000 to 8000K: other daylight.',go:'wb',k:'color temperature kelvin'}),
 S('Shutter Angle','Row 6','Sets motion blur and light. 180 degrees suits most shots. 360 lets in the most light, and a small angle keeps fast movement crisp.',30,{v:['172.8°','180°','360°'],d:'180°',dp:29,warn:'At 24p in a country with 50 Hz mains, 172.8 degrees reduces flicker. The camera has more angles than these three, but the manual does not list them.',go:'shutter',k:'motion blur flicker'})]},
{n:'Audio',p:30,items:[
 S('Audio Input','Row 1','Chooses the built-in microphone or the two XLR inputs.',30,{v:['Camera','Inputs'],d:'Inputs',dp:31,go:'src'}),
 S('Microphone Level','Row 2','Recording level of the built-in microphone. It records on channels 1 and 2.',31,{...pc(31),go:'miclevel',k:'volume gain'}),
 S('Input Levels','Row 3','Tells the camera how strong the signal on the XLR inputs is.',31,{v:['Line','Mic Low','Mic High'],d:'Mic Low',dp:31,go:'levels'}),
 S('Ch 1 Input','Row 4','Recording level of channel 1.',31,{...pc(31),go:'ch1'}),
 S('Ch 2 uses Ch 1 Input','Row 5','Yes records the sound of input 1 on both channels.',31,{v:['Yes','No'],d:'Yes',dp:31,go:'ch2use'}),
 S('Ch 2 Input','Row 6','Recording level of channel 2.',31,{...pc(31),go:'ch2'}),
 S('Phantom Power','Row 7','Feeds 48V to microphones on the XLR inputs.',[24,31],{v:['On','Off'],d:'On',dp:31,warn:'Only works with Audio Input on Inputs, and Input Levels on Mic Low or Mic High.',go:'48v',k:'48v condenser'}),
 S('Speaker Volume','Row 8','Listening volume. The row changes to the headphone volume when headphones are plugged in.',31,{...pc(31),warn:'The speaker only plays during playback.',go:'vol',k:'headphones'})]},
{n:'Recording',p:32,items:[
 S('Codec','Row 1','How the picture is stored. A codec with more compression gives you more recording time.',[14,32],{v:['RAW','RAW 3:1','ProRes 444 XQ','ProRes 444','ProRes HQ','ProRes 422','ProRes LT','ProRes Proxy'],d:'ProRes HQ',dp:32,warn:'RAW 3:1 works in DaVinci Resolve, but may not open in other software.',go:'codec',k:'format quality'}),
 S('Resolution','Row 2','The size of the recorded picture. RAW records at 4000 x 2160.',[14,32],{v:['4000 x 2160','3840 x 2160','1920 x 1080'],d:'3840 x 2160',dp:32,go:'res',k:'4k hd ultra hd'}),
 S('Sensor Area','Row 3','Full uses the whole sensor. Window uses the middle of it for HD, which allows higher frame rates.',32,{v:['Full','Window'],d:'Full',dp:32,go:'area',k:'crop slow motion'}),
 S('Dynamic Range','Row 4','Film keeps 12 stops for color grading. Video uses the REC709 colors, so you can work faster.',[32,33],{v:['Film','Video'],d:'Film',dp:32,warn:'RAW always records in film.',go:'dr',k:'log lut'}),
 S('Project Frame Rate','Row 5','The frame rate at which your clip plays. Set it to the rate of your edit.',33,{v:['23.98 fps','24 fps','25 fps','29.97 fps','30 fps','50 fps','59.94 fps','60 fps'],d:'25 fps',dp:32,go:'fps'}),
 S('Sensor Frame Rate','Row 6','How many frames the sensor records each second. Higher than the project rate gives slow motion, lower gives fast motion. Match gives normal speed.',[14,33],{v:'info:Match',dp:32,opts:'Match, or your own rate. The highest rate is 120 with the full sensor and 150 with the window, and depends on codec and resolution.',go:'sfr',k:'slow motion off speed'}),
 S('Dual Card Mode','Row 7','Writes RAW to both cards at once, for higher frame rates. Copy both cards to the same folder afterwards.',34,{v:['On','Off'],d:'Off',dp:32,warn:'Uncompressed RAW above 30 frames per second needs this mode.',go:'dual'}),
 S('Time Lapse Interval','Row 8','Records one frame at each interval.',[34,35],{v:['Off',...[2,3,4,5,6,7,8,9,10].map(n=>n+' frames'),...[1,2,3,4,5,6,7,8,9,10,20,30,40,50].map(n=>n+(n>1?' seconds':' second')),...[1,2,3,4,5,6,7,8,9,10].map(n=>n+(n>1?' minutes':' minute'))],d:'Off',dp:32,warn:'Set it back to off for normal recording.',go:'lapse'})]},
{n:'Display',p:35,items:[
 S('Dynamic Range','Row 1','How the screens show the picture. You can view in video while you record in film.',36,{v:['Film','Video'],d:'Video',dp:35,go:'ddr',k:'lut rec709'}),
 S('5" Brightness','Row 2','Brightness of each touchscreen.',36,{...pc(35),go:'b5'}),
 S('10" Brightness','Row 3','Brightness of the fold-out monitor.',36,{...pc(35),go:'b10'}),
 S('Zebra','Row 4','Draws diagonal lines over parts brighter than this level. At 100% you see what is overexposed.',36,{v:['75%','100%'],d:'75%',dp:35,warn:'These are the two levels in the pictures of the manual. It does not list the others.',go:'zebra',k:'exposure'}),
 S('SDI Mode','Row 5','Switches the rear SDI output between Ultra HD and HD.',[36,41],{v:['4K','HD'],d:'4K',dp:35,warn:'When you record in HD, the output is always HD.',go:'sdi'}),
 S('Frame Guides','Row 6','Shows the edges of another picture shape, or a grid of thirds.',[37,38],{v:['HDTV','4:3','2.35:1','2.39:1','2.40:1','1.85:1','Thirds'],d:'HDTV',dp:35,go:'guides',k:'aspect ratio'}),
 S('Guide Opacity','Row 7','How dark the area outside the guide is. 25% is the most see-through, 100% is solid.',38,{v:['25%','100%'],d:'100%',dp:35,warn:'The manual names only the lowest and highest value.',go:'opac'}),
 S('5" LCD Overlays','Row 8','Shows or hides text and guides on a touchscreen.',37,{v:['On','Off'],d:'On',dp:35,go:'ov5'}),
 S('Main SDI Overlays','Row 9','What the rear SDI output shows over the picture.',37,{v:['Off','Status','Guides','All'],d:'All',dp:35,go:'ovm',k:'clean feed'}),
 S('Front SDI Overlays','Row 10','What the 3G-SDI output shows over the picture.',37,{v:['Off','Status','Guides','All'],d:'Guides',dp:35,warn:'Turn guides off here when you use the URSA Viewfinder. It draws its own, and you would see them twice.',go:'ovf',k:'clean feed'})]},
{n:'URSA Viewfinder',home:1,p:44,what:'The menu of the viewfinder itself. Hold ZOOM to open it, move with DISP and PEAK, and confirm with ZOOM.',items:[
 S('B&W','Display','Switches between color and black and white.',44),S('Peaking','Display','Marks the sharpest edges in green.',44),S('Zebra','Display','Turns zebra on or off. The level comes from the camera.',45),
 S('False Color','Display','Shows exposure as colors. Pink is a good exposure for skin. Yellow that turns red is overexposed.',45),S('Overlay','Display','Shows or hides guides and status text. The camera decides which ones.',45),S('Zoom','Display','Magnifies the picture.',45),
 S('Film to Video','Display','Switches between the film and video look.',45),S('Meters','Display','Which meters you see in the overlay.',45,{opts:'Histogram, audio, both, none'}),
 S('Shortcuts','Main menu','Gives F1, F2 and F3 a job of your choice.',[45,46],{opts:'B&W, peaking, zebra, false color, display, zoom, film to video, meters, focus chart'}),
 S('Brightness Adjustment','Setup','Brightness of the viewfinder display.',46,{opts:'-10 to +10'}),S('Tally Brightness','Setup','Brightness of the tally light.',46),S('Focus Chart','Setup','Shows a chart, so you can turn the eyepiece until it is sharp for your eye. Any button closes it.',46,{k:'diopter'})]}
]}})();
