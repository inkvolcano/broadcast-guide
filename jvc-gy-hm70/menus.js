/* JVC GY-HM70 menu tree. Used by device.js (reference list) and menu.html (working menu).
   Texts from JVC's Detailed User Guide LYT2624-014A, pages 96 to 110 (PDF page = printed page).
   I(name, page, what it does, 'A|*B' options (* = factory setting, only where the manual names one), {w:note, m:modes, a:'action', id:path name})
   m: v video shooting, s still image shooting, p video playback, q still image playback; left out = all four */
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const MANUAL='Only shown in the Manual recording mode. Press the i.AUTO button to change the mode.';
const VSL='*SLOT A|SLOT B';
const MENU=[
I('RECORD SETTING',[97,102],'How the camera records.','',{m:'vs',look:'tiles',s:[
 I('SCENE SELECT',[32,97],'Settings that suit common scenes. NIGHTALIVE brightens a dark scene with more gain and a slow shutter, NIGHT looks natural at night, PORTRAIT blurs the background, SPORTS keeps fast movement clear, SNOW and SPOTLIGHT protect the brightness of people.','OFF|NIGHTALIVE|NIGHT|PORTRAIT|SPORTS|SNOW|SPOTLIGHT',{m:'vs',man:1,w:MANUAL}),
 I('FOCUS ASSIST',[27,97],'Makes the picture black and white and colours the outlines that are in focus.','OFF|ON',{m:'vs'}),
 I('ASSIST COLOR',97,'Colour of the outlines that Focus Assist draws.','RED|GREEN|BLUE',{m:'vs'}),
 I('ZEBRA',[28,97],'Shows stripes on bright parts of the picture. 70-80% marks parts that are nearly overexposed, OVER100% marks parts that are overexposed.','OFF|70-80%|OVER100%',{m:'v'}),
 I('SYSTEM SELECT',97,'60p records 60 whole pictures a second, 60i records interlaced.','60p|60i',{m:'v',w:'In 60p you cannot choose the quality, and only AVCHD Progressive devices can play the clips.'}),
 I('VIDEO QUALITY',98,'UXP is the best quality, SEW fits the longest time on a card. UXP to EP are 1920 x 1080, SSW and SEW are 720 x 480.','UXP|XP|SP|EP|SSW|SEW',{m:'v',w:'Cannot be chosen in 60p.'}),
 I('BACKLIGHT COMP.',[29,98],'Makes a subject brighter that is dark because of light behind it. ADVANCE works more strongly than ON.','OFF|ON|ADVANCE',{m:'vs',w:'Does not work while the brightness is set by hand with AE±.'}),
 I('TELE MACRO',[33,98],'Lets you focus from 60 cm instead of 1 m at full zoom.','OFF|ON',{m:'vs',man:1,w:MANUAL+' Switch it off when you do not shoot close-ups, or the picture can blur.'}),
 I('TOUCH PRIORITY AE/AF',[34,98],'Sets focus and brightness on the face, colour or area that you tap on the screen.','*OFF|FACE TRACKING|COLOR TRACKING|AREA SELECT',{m:'vs',w:'Does not work with the focus switch at MF.'}),
 I('IS',[37,98],'Image stabilizer. ON (AIS) works better for bright scenes at the wide end. ENHANCED AIS corrects more, also while you zoom in. Both make the angle of view narrower.','OFF|ON|ON (AIS)|ENHANCED AIS',{m:'vs',w:'Still images have only OFF and ON. Set it to OFF on a tripod.'}),
 I('GAIN UP',98,'Makes the picture brighter in dark places. AUTO SLOW-SHUTTER brightens more, but movement can look unnatural.','OFF|ON|AUTO SLOW-SHUTTER',{m:'v'}),
 I('WIND CUT',99,'Takes away wind noise.','OFF|ON|AUTO',{m:'v'}),
 I('SELF-TIMER',[41,102],'Takes the picture after 2 or 10 seconds, or 3 seconds after one more person comes into the picture.','OFF|2SEC|10SEC|FACE DETECTION',{m:'s'}),
 I('GRID',[99,102],'Shows lines that help you keep the camera level.','OFF|ON',{m:'vs'}),
 I('GAIN',103,'ISO level for still images. A higher number is brighter.','AUTO|ISO50|ISO100|ISO200|ISO400|ISO800|ISO1600|ISO3200|ISO6400',{m:'s'}),
 I('SHUTTER MODE',[99,103],'One still image, or images for as long as you hold SNAPSHOT.','RECORD ONE SHOT|CONTINUOUS SHOOTING',{m:'vs',w:'No continuous shooting at the image size 4000X3000.'}),
 I('CONT. SHOOTING SPEED',103,'HIGH SPEED takes up to 95 images in about 6.3 seconds, MEDIUM SPEED up to 95 in about 12.6 seconds, LOW SPEED goes on until the card is full.','HIGH SPEED|MEDIUM SPEED|LOW SPEED',{m:'s'}),
 I('SMILE SHOT',[35,99],'Takes a still image by itself when it sees a smile.','OFF|ON',{m:'vs',w:'Needs TOUCH PRIORITY AE/AF at FACE TRACKING. Does not work with VIDEO QUALITY at SSW or SEW.'}),
 I('SMILE%',[36,99],'Shows how much the faces smile, from 0 to 100 %.','OFF|ON',{m:'vs',face:1,w:'Only shown with TOUCH PRIORITY AE/AF at FACE TRACKING.'}),
 I('SEAMLESS RECORDING',99,'Goes on recording on the other card when one is full or has an error.','OFF|ON',{m:'v',w:'Needs a card in both slots. Off during high speed and time-lapse recording.'}),
 I('ZOOM',100,'The largest zoom. 10x OPTICAL keeps the full quality. DYNAMIC adds some zoom, depending on IS. Digital zoom makes the picture grainy.','10x OPTICAL|16(14)x DYNAMIC|64x DIGITAL|200x DIGITAL',{m:'v',w:'With VIDEO QUALITY at SSW or SEW, 39(34)x/DYNAMIC takes the place of 16(14)x DYNAMIC.'}),
 I('x.v.Color',100,'Records more colours. Use it only for a TV that supports x.v.Color.','OFF|ON',{m:'v'}),
 I('ZOOM MIC',100,'Lets the direction of the microphone follow the zoom.','OFF|ON',{m:'v'}),
 I('MIC LEVEL METER',100,'Shows the level of the microphone.','OFF|ON',{m:'v'}),
 I('MIC LEVEL SETTING',101,'Level of the microphone. Set it so that the meter does not turn red.','+2|+1|0|-1|-2',{m:'v'}),
 I('K2 TECHNOLOGY',101,'Sound processing that keeps the recording closer to the original.','OFF|ON',{m:'v'}),
 I('IMAGE SIZE',104,'Size of still images. 1920X1080 is 16:9, the others are 4:3.','1920X1080(2.1M)|4000X3000(12M)|2816X2112(5.9M)|2048X1536(3.1M)|640X480(0.3M)',{m:'s'})]}),
I('SPECIAL RECORDING',[101,104],'Slow motion, time-lapse and automatic recording.','',{m:'vs',look:'tiles',s:[
 I('HIGH SPEED RECORDING',[38,101],'Records 300 pictures a second for smooth slow motion. Playback takes 5 times as long.','OFF|ON',{m:'v',w:'720 x 480 and no sound. Goes off when you switch off the camera.'}),
 I('TIME-LAPSE RECORDING',[39,101],'Takes one picture every 1 to 80 seconds. At 1 second playback runs 30 times as fast, at 80 seconds 2400 times.','OFF|1SEC INTERVAL|2SEC INTERVAL|5SEC INTERVAL|10SEC INTERVAL|20SEC INTERVAL|40SEC INTERVAL|80SEC INTERVAL',{m:'v',w:'No sound, no zoom and no stabilizer. Goes off when you switch off the camera.'}),
 I('AUTO REC',[40,101],'Starts recording when something moves inside the red frame. Video stops after 5 seconds without movement.','OFF|ON',{m:'vs',w:'Goes off when you switch off the camera.'})]}),
I('PLAYBACK SETTING',[105,106],'What you play and how.','',{m:'pq',look:'list',s:[
 I('SEARCH DATE',[54,105],'Shows only the recordings of one day.','',{m:'pq',a:'date'}),
 I('DISPLAY DATE/TIME',105,'Shows the date and time of the recording during playback.','OFF|ON',{m:'p'}),
 I('DIGEST PLAYBACK',[49,105],'Plays a short summary of the clips of one day, or of all days.','',{m:'p',a:'digest'}),
 I('PLAYBACK PLAYLIST',[50,105],'Plays a playlist that you made.','',{m:'p',a:'playlist'}),
 I('PLAYBACK OTHER FILE',[51,105],'Plays clips with damaged management information, for example after the power went off during recording.','',{m:'p',a:'info'}),
 I('SLIDE SHOW EFFECTS',106,'How one image changes into the next in a slide show.','SLIDE|BLINDS|CHECKERBOARD|RANDOM',{m:'q'})]}),
I('EDIT',[105,106],'Protect, trim and collect recordings.','',{m:'pq',look:'list',s:[
 I('PROTECT/CANCEL',[60,105],'Keeps files from being deleted, or takes that protection away.','',{m:'pq',a:'protect',w:'Formatting the card also deletes protected files.'}),
 I('EDIT PLAYLIST',[63,105],'Makes, changes and deletes playlists. The clips themselves stay as they are.','',{m:'p',a:'info'}),
 I('TRIMMING',[62,105],'Copies a part of a clip to a new file. The original stays.','',{m:'p',a:'trim'})]}),
I('SETUP',107,'Clock, language, screen and other settings of the camera itself.','',{look:'list',s:[
 I('CLOCK ADJUST',[12,16,107],'CLOCK SETTING sets the clock, AREA SETTING the local time when you travel, DST SETTING summer time.','',{a:'clock'}),
 I('DATE DISPLAY STYLE',107,'Order of day, month and year, and a 12 or 24 hour clock.','month.day.year|year.month.day|day.month.year|12h|24h'),
 I('LANGUAGE',[13,107],'Language of the texts on the screen.','',{a:'lang'}),
 I('MONITOR BRIGHTNESS',107,'Brightness of the LCD monitor. AUTO uses 4 outdoors and 3 indoors. 3 is the standard, 1 saves battery.','AUTO|4|3|2|1'),
 I('OPERATION SOUND',107,'Gives a sound when you operate the camera.','OFF|ON'),
 I('AUTO POWER OFF',108,'Switches the camera off after 5 minutes without use. On the AC adapter it goes to standby.','OFF|ON'),
 I('TALLY LAMP',108,'Lets the tally lamp light while you record.','OFF|ON'),
 I('TOUCH SCREEN ADJUST',[8,108],'Corrects the place where the screen feels your finger.','',{a:'info'}),
 I('FACTORY PRESET',[108,116],'Puts all settings back to the factory values.','',{a:'reset'}),
 I('FIRMWARE UPDATE',108,'Brings the camera to the latest version of its software.','',{a:'info'})]}),
I('CONNECTION SETTINGS',109,'Settings for a TV on the HDMI or AV connector.','',{look:'list',s:[
 I('DISPLAY ON TV',109,'Shows the icons and the date and time on the TV too.','OFF|ON'),
 I('VIDEO OUTPUT',109,'Shape of the TV screen.','4:3|16:9'),
 I('HDMI OUTPUT',109,'Signal on the HDMI connector. Use 480p when AUTO does not give a good picture.','AUTO|480p'),
 I('HDMI CONTROL',[56,109],'Lets a TV with HDMI-CEC and the camera work together.','OFF|ON')]}),
I('MEDIA SETTINGS',110,'Which card is used, and formatting.','',{look:'list',s:[
 I('REC VIDEO TO SLOTS',[6,110],'Card for recording and playing video.',VSL),
 I('REC STILLS TO SLOTS',[6,110],'Card for recording and playing still images.',VSL),
 I('FORMAT SD CARD',110,'Deletes everything on a card. FILE + MANAGEMENT NO also starts the folder and file numbers at 1 again.','',{a:'format',w:'The files cannot be brought back, also not the protected ones.'})]}),
I('SILENT',[22,26],'Darkens the LCD monitor and switches the operation sounds off, for quiet places such as a theatre.','*OFF|ON'),
I('INFO.',[43,48],'While shooting: how much time is left on the card and in the batteries. During playback: date, length and quality of the clip.','',{a:'infoscr'})
];
const key=i=>i.id||i.n;
const optText=o=>o.split('|').map(v=>v.startsWith('*')?v.slice(1)+' (factory)':v).join(', ');
function menuTabs(){const row=(i,path)=>({n:key(i),at:({v:'Video',s:'Still images',p:'Video playback',q:'Still image playback'})[i.m]||'',what:i.what,p:i.p,warn:i.w,opts:i.o?optText(i.o):'',go:[...path,key(i)].join('>')});
 const t=MENU.filter(i=>i.s).map(i=>({n:i.n,what:i.what+({vs:' Shown while you shoot.',pq:' Shown while you play recordings.'}[i.m]||''),p:i.p,items:i.s.map(j=>row(j,[key(i)]))}));
 t.push({n:'Buttons in the top menu',what:'Two buttons at the bottom of the top menu.',p:10,items:MENU.filter(i=>!i.s).map(i=>row(i,[]))});return t}
