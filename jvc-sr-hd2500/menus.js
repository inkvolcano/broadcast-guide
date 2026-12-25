/* Settings menu of the JVC SR-HD2500. Texts: JVC's instructions LST1302-001C, printed pages 78 to 87 (PDF page = printed page). Names and order are those of the manual.
   I(name, page, what, options, extra): * = factory setting. sub: items of a submenu. */
const URLM='https://manuals.jvckenwood.com/download/files/LST1302-001C.pdf',OFF=0;
const CFG={name:'SR-HD2500',inputs:['SDI','HDV/DV','L-1'],vfdIn:['HD-SDI','HDV/DV','L-1'],dm:1,y0:2012,revMax:30,noPause:1,recFmt:['BDAV','DVD-VR'],standby:0,sigName:'SDI INPUT SIGNAL',drSrc:'SDI',dmSrc:'SDI OUT on the rear gives',dubPages:['USB is on pages 35 and 36','The SD card is on pages 37 and 38','HDV/DV is on pages 39 and 40','','','Photos are on pages 44 and 45','Disc copy is on pages 48 and 49'],pg:{input:50,rec:50,pause:55,direct:50,modes:30,nav:52,opt:[53,54],play:55,skip:56,media:27,finalize:46,dub:41,imp:32,dubchart:26,pb:60,setup:78,lock:88,osd:12,disp:14,names:13,remote:15,del:66,simul:50,tc:23,clock:20,power:19}};
const I=(n,p,what,o,x)=>({n,p,what,o:o||'',...x}),BP=(n,d)=>I(n,83,`How the digital audio output sends ${d||n} sound.`,'BITSTREAM|*PCM',{x:`BITSTREAM is for a device that can decode ${d||n}. PCM is for a device that cannot.`});
const LANG={lock:'The language codes are on page 100. The working copy does not include the list',pp:[80,100]};
const MENU=[
{n:'SETUP',ic:'tool',p:79,what:'Power, clock, front display, remote control code and beeps.',items:[
 I('AUTO POWER (OFF)',79,'Switches the recorder off by itself when you do not use it.','*OFF|2 HOURS|6 HOURS',{pp:[79,105]}),
 I('REMOTE CONTROL CODE',79,'The remote control code that the recorder listens to. With different codes you can operate two recorders separately.','REMOTE CONTROL 1|REMOTE CONTROL 2|*REMOTE CONTROL 3|REMOTE CONTROL 4',{w:'Change the recorder first and then the remote control: hold OPTION, press the number and press OK.',pp:[79,16]}),
 I('CLOCK SET/DISPLAY',79,'The clock and the way the date and the time are written.','',{sub:[
  I('CLOCK SET',79,'Sets the date and the time of the built-in clock.','',{clock:1,x:'Pick a line and press OK, change it with ▲ ▼ and press OK again. ENTER stores it. The year goes from 2012 to 2037.',w:'You cannot set the seconds.',pp:[79,20,21]}),
  I('DATE DISPLAY',79,'Order of year, month and day.','YEAR.MONTH.DAY|*MONTH.DAY.YEAR|DAY.MONTH.YEAR',{pp:[79,21]}),
  I('TIME DISPLAY CHOICE',79,'12-hour or 24-hour clock.','*12H|24H',{pp:[79,22]})]}),
 I('PANEL DISPLAY BRIGHTNESS',79,'Brightness of the display on the front.','',{sub:[
  I('DIMMER (POWER ON)',79,'Brightness while the recorder is on.','*BRIGHT|DIMMED1|DIMMED2|DIMMED3|OFF',{x:'DIMMED1 is slightly dim and DIMMED3 is the darkest.'}),
  I('DIMMER (POWER OFF)',80,'Whether the display stays on while the recorder is off.','OFF|*ON')]}),
 I('QUICK STARTUP',80,'Makes the recorder ready sooner after you switch it on.','*OFF|ON',{x:'Set it to ON when you control the recorder through RS-232C.',w:'ON uses more power in standby. At OFF the recorder forgets the stop position on an SD card when you switch it off.',pp:[80,58,89]}),
 I('BUZZER OUTPUT',80,'The beeps of the recorder.','',{sub:[
  I('REMOTE CONTROL SENSOR TONE',80,'Beeps when the recorder receives a command from the remote control.','OFF|*ON'),
  I('ALERT/WARNING TONE',80,'Beeps when an operation is finished or when a warning appears.','OFF|*ON')]}),
 I('DEFAULT SETTING',80,'Puts all settings back to the factory settings.','YES|NO',{act:'def',w:'BD-VIDEO RATINGS and COUNTRY CODE stay as they are.'})]},
{n:'PLAYBACK SETTING',ic:'play',p:80,what:'Languages, age limit, resume and still pictures.',items:[
 I('BD-/DVD-VIDEO PB SETTING',80,'Age limit and languages for Blu-ray and DVD films.','',{sub:[
  I('BD-VIDEO RATINGS',80,'Blocks Blu-ray films above an age limit.','*NO LIMIT|254 YEAR(S) to 0 YEAR(S)',{lock:'This needs a 4-digit password. The working copy does not include it',w:'Write the password down.'}),
  I('COUNTRY CODE',80,'The country for the age limit.','',{lock:'The country codes are on page 102. The working copy does not include the list',pp:[80,102]}),
  I('AUDIO LANGUAGE',80,'Language of the sound of Blu-ray and DVD films.','',LANG),
  I('SUBTITLE LANGUAGE',80,'Language of the subtitles of Blu-ray and DVD films.','',LANG),
  I('MENU LANGUAGE',80,'Language of the menus of Blu-ray and DVD films.','',LANG)]}),
 I('RESUME',81,'Remembers where you stopped a film, a finalized disc or an SD card.','OFF|*ON',{w:'For the hard disk and other discs the recorder always remembers it.',pp:[81,55]}),
 I('STILL MODE',81,'What you see in a still picture.','*AUTO|FIELD|FRAME',{x:'FIELD is for moving images, or when AUTO is blurred. FRAME is for fine patterns.',w:'It does nothing with DR mode titles and AVCHD.'}),
 I('SEAMLESS PLAYBACK',81,'Plays titles with deleted scenes smoothly.','OFF|*ON',{x:'OFF plays them more precisely.',w:'It may fail with scenes of 15 seconds or shorter.',pp:[81,104]})]},
{n:'RECORD',ic:'rec',p:81,what:'Sound, picture shape and chapters of recordings.',items:[
 I('XP MODE RECORDING AUDIO',81,'Sound format of recordings in XP mode.','*Dolby Digital|LPCM'),
 I('HIGH-SPEED DUBBING',81,'Settings that make high-speed dubbing to a DVD possible.','',{sub:[
  I('VIDEO MODE RECORDING ASPECT',81,'Picture shape of the recording.','*AUTO|4:3|16:9',{x:'Fix it at 4:3 or 16:9 when a DVD-Video disc must be made at high speed.',w:'For high-speed dubbing of EP titles, set 4:3 before you record.',pp:[81,26]}),
  I('DISC RECORDING AUDIO',82,'Sound that goes on the disc in the AF, AN, AL and AE modes.','*AUTO|FIXED',{x:'AUTO keeps stereo, surround and dual sound as they are. FIXED turns surround into stereo.'})]}),
 I('AUTO MARKING',82,'Adds a chapter mark every 10 minutes while you record.','*OFF|ON',{x:'You can always add a mark by hand with MARK.',w:'The manual explains this item but does not show it in its picture of this menu.',pp:[82]})]},
{n:'AUDIO',ic:'note',p:82,what:'Digital and analog sound outputs, DV sound and disc sounds.',items:[
 I('DYNAMIC RANGE CONTROL',82,'Makes the difference between soft and loud sound smaller, so you hear soft sounds better.','*AUTO|OFF|ON',{x:'AUTO does this only for Dolby TrueHD. ON does it as much as possible.'}),
 I('DOWN MIX',82,'The analog sound output.','*STEREO|DOLBY SURROUND',{x:'STEREO is for an amplifier or a TV. DOLBY SURROUND is for an amplifier with Dolby Surround.'}),
 I('DIGITAL OUT',83,'The kind of sound on the optical output for each sound format.','',{sub:[I('PCM DOWN SAMPLING',83,'Lowers the sampling frequency of 96 kHz and 88.2 kHz sound.','*OFF|ON',{x:'ON turns 96 kHz into 48 kHz and 88.2 kHz into 44.1 kHz.'}),BP('Dolby Digital'),BP('Dolby Digital Plus/TrueHD'),BP('DTS'),BP('DTS-HD'),BP('AAC')]}),
 I('DV IN AUDIO SETTING',83,'Which sound of a DV tape you record.','*STEREO 1|STEREO 2|MIX',{x:'STEREO 1 is the sound of the recording (L1, R1). STEREO 2 is sound that was added later (L2, R2). MIX is both.'}),
 I('BD MIX SOUND',83,'Adds the second sound and the menu sounds of a Blu-ray film.','OFF|*ON')]},
{n:'DISPLAY',ic:'disp',p:84,what:'Texts, blue screen and screen saver on the monitor.',items:[
 I('ON SCREEN GUIDE',84,'Shows the status text for five seconds when you do something.','*AUTO|OFF',{pp:[84,12]}),
 I('BLUE BACK',84,'Shows a blue screen when there is no signal.','*OFF|ON'),
 I('SCREEN SAVER',84,'Changes the picture after five minutes without use, to protect the monitor.','OFF|*ON'),
 I('OSD LANGUAGE',84,'Language of the texts on the monitor.','*ENGLISH',{lock:'The manual does not list the other languages'})]},
{n:'CONNECTION',ic:'plug',p:84,what:'The monitor, the HDMI output and the video outputs.',items:[
 I('MONITOR TYPE',84,'Shape of the connected monitor.','*16:9|16:9FULL|4:3 PAN&SCAN|4:3 LETTERBOX',{arrow:1,x:'16:9FULL removes the black borders. PAN&SCAN cuts off the sides and LETTERBOX adds black bars.'}),
 I('HDMI CONNECTION',84,'Settings of the HDMI output.','',{sub:[
  I('VIDEO PRIORITY MODE',84,'Which output decides the resolution.','*SDI/COMPONENT|HDMI',{x:'Choose SDI/COMPONENT for 480p or higher from SDI OUT or COMPONENT VIDEO OUT.',w:'At HDMI, the component output gives 480i only.',pp:[84,86,106]}),
  I('HDMI OUTPUT RESOLUTION',85,'Resolution of the HDMI output.','*AUTO|480p|1080i|720p|1080p',{w:'At 1080p the picture can be disturbed during dubbing. That is not a fault.',pp:[85,26,105]}),
  I('BD-VIDEO 24p OUT',85,'Sends 24p films as 24p.','OFF|*ON',{w:'At 1080/24p, the VIDEO, S-VIDEO and COMPONENT outputs give no picture.'}),
  I('x.v.Color',85,'Sends x.v.Color information to a monitor that supports it.','*AUTO|OFF'),
  I('Deep Color',85,'Use of Deep Color.','*AUTO|OFF',{x:'Choose OFF when the picture is disturbed or the colours look wrong.'}),
  I('HDMI RGB OUTPUT RANGE',85,'Range from black to white on a DVI device with RGB input only.','STANDARD|*ENHANCED',{x:'ENHANCED is for a picture without clear blacks and whites.'}),
  I('HDMI --> DVI COLOR',85,'Colour format for a DVI device.','*AUTO|RGB FIX',{x:'Choose RGB FIX when the monitor stays black.',w:'You can change it only when x.v.Color is OFF.',dep:'CONNECTION>HDMI CONNECTION>x.v.Color=OFF',pp:[85,105]}),
  I('HDMI AUDIO OUTPUT',85,'Sends sound through the HDMI cable.','OFF|*ON',{pp:[85,105]})]}),
 I('HDMI-CEC',86,'Lets a TV and the recorder work together through HDMI.','*OFF|ON',{x:'The TV switches to this recorder when you play. Switching off the TV also switches off the recorder.',pp:[86,104]}),
 I('SDI/COMPONENT OUTPUT',86,'Resolution of SDI OUT and COMPONENT VIDEO OUT.','480i|480p|720p|*1080i',{w:'With VIDEO PRIORITY MODE at HDMI the output is always 480i. It cannot give 1080p.'}),
 I('VIDEO INPUT SETTING',86,'Which connector the L-1 input uses.','*VIDEO|S-VIDEO',{x:'VIDEO is the BNC connector.',pp:[86,18]})]},
{n:'SDI CONNECTION',ic:'plug2',p:86,what:'Sound channels, size and time code of SDI recordings.',items:[
 I('SDI AUDIO INPUT SETTING',86,'Which SDI sound channels you record as left and right.','*CH1-CH2|CH3-CH4|CH5-CH6|CH7-CH8|ANALOG',{x:'The first channel is left and the second is right. ANALOG records the analog sound input.'}),
 I('SDI AUDIO OUTPUT SETTING',87,'On which SDI channels the left and the right sound go out.','CH1-CH2|CH3-CH4|CH5-CH6|CH7-CH8',{x:'The manual does not mark a factory setting here. Its picture of the menu shows CH1-CH2.',pp:[87,86]}),
 I('1440 CONVERSION',87,'Records 1080-line SDI signals at 1440 x 1080.','*OFF|ON',{x:'OFF records 1920 x 1080. It works for 1080/59.94i, 1080/23.98p and 1080/23.98psf.'}),
 I('RECLOCK',87,'Makes the signal of the SDI OUT THROUGH connector more stable.','OFF|*ON',{x:'OFF passes the signal on as it is.'}),
 I('TIME CODE INPUT SETTING',87,'Writes the time code or the date in the recorded SDI picture.','*OFF|TIME CODE|DATE & TIME',{x:'TIME CODE shows the code in the SDI signal. DATE & TIME shows the clock of the recorder.',w:'You cannot take it out of the recording later.',pp:[87,23]}),
 I('TIME CODE DISPLAY POSITION',87,'Where the time code is in the picture.','*LOWER LEFT|LOWER RIGHT|UPPER LEFT|UPPER RIGHT|CENTER',{pp:[87,24]})]}];
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
const optText=o=>o.split('|').map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', ');
function menuTabs(){const f=(i,m,at,pre)=>({n:i.n,at,what:[i.what,i.x].filter(Boolean).join(' '),p:pagesOf(i),warn:i.w,opts:i.o?optText(i.o):'',go:pre+i.n});return MENU.map(m=>({n:m.n,what:m.what,p:[m.p],items:m.items.flatMap(i=>i.sub?[f(i,m,'',m.n+'>'),...i.sub.map(j=>f(j,m,'in '+i.n,m.n+'>'+i.n+'>'))]:[f(i,m,'',m.n+'>')])}))}
