/* Settings menu of the JVC SR-HD1500 and SR-HD1250. Texts: JVC's instructions LST1083-001B, printed pages 74 to 81 (PDF page = printed page). Names and order are those of the manual.
   I(name, page, what, options, extra): * = factory setting. sub: items of a submenu. */
const URLM='https://manuals.jvckenwood.com/download/files/LST1083-001B.pdf',OFF=0;
const CFG={name:'SR-HD1500',inputs:['HDV/DV','L-1'],vfdIn:['HDV/DV','L-1'],y0:2009,sdi:0,sdLamp:1,standby:0,noPause:1,recFmt:['BDAV','DVD-VR'],revs:[1,5,10,30],modes:['DR','AF','AN','AL','AE','XP','SP','LP','EP'],recTable:47,hdvDR:1,otd:1,optSay:'The manual names no list here for this moment',dubPages:['USB is on pages 33 and 34','The SD card is on pages 35 and 36','HDV/DV is on pages 37 and 38','','','Photos are on pages 42 and 43','Disc copy is on pages 46 and 47'],pg:{input:47,rec:47,pause:51,direct:47,modes:28,nav:48,opt:[49,50],play:51,skip:52,media:25,finalize:44,dub:39,imp:30,dubchart:24,pb:56,setup:74,lock:82,osd:12,disp:14,names:13,remote:15,del:62,simul:47,tc:20,clock:20,power:19,otd:29}};
const I=(n,p,what,o,x)=>({n,p,what,o:o||'',...x}),BP=(n,d)=>I(n,/HD|AAC/.test(n)?79:78,`How the digital audio output sends ${d||n} sound.`,'BITSTREAM|*PCM',{x:`BITSTREAM is for a device that can decode ${d||n}. PCM is for a device that cannot.`});
const LANG={lock:'The language codes are on page 94. The working copy does not include the list',pp:[76,94]};
const MENU=[
{n:'SETUP',ic:'tool',p:75,what:'Power, clock, front display, remote control code and beeps.',items:[
 I('AUTO POWER (OFF)',75,'Switches the recorder off by itself when you do not use it.','*OFF|2 HOURS|6 HOURS',{pp:[75,99]}),
 I('REMOTE CONTROL CODE',75,'The remote control code that the recorder listens to. With different codes you can operate two recorders separately.','REMOTE CONTROL 1|REMOTE CONTROL 2|*REMOTE CONTROL 3|REMOTE CONTROL 4',{w:'Change the recorder first and then the remote control: hold OPTION, press the number and press OK.',pp:[75,16]}),
 I('CLOCK SET/DISPLAY',75,'The clock and the way the date and the time are written.','',{sub:[
  I('CLOCK SET',75,'Sets the date and the time of the built-in clock.','',{clock:1,x:'Pick a line and press OK, change it with ▲ ▼ and press OK again. ENTER stores it. The year goes from 2009 to 2037.',w:'You cannot set the seconds.',pp:[75,20,21]}),
  I('DATE DISPLAY',75,'Order of year, month and day.','YEAR.MONTH.DAY|*MONTH.DAY.YEAR|DAY.MONTH.YEAR',{pp:[75,21]}),
  I('TIME DISPLAY CHOICE',75,'12-hour or 24-hour clock.','*12H|24H',{pp:[75,22]})]}),
 I('PANEL DISPLAY BRIGHTNESS',75,'Brightness of the front display.','',{sub:[
  I('DIMMER (POWER ON)',75,'Brightness of the front display while the recorder is on.','*BRIGHT|DIMMED1|DIMMED2|DIMMED3|OFF',{x:'DIMMED1 is slightly dim and DIMMED3 is the darkest.'}),
  I('DIMMER (POWER OFF)',76,'Light of the front display while the recorder is off.','OFF|*ON')]}),
 I('QUICK STARTUP',76,'Makes the recorder ready sooner after you switch it on.','*OFF|ON',{w:'ON uses more power in standby.'}),
 I('BUZZER OUTPUT',76,'The beeps of the recorder.','',{sub:[
  I('REMOTE CONTROL SENSOR TONE',76,'Beeps when the recorder receives a command from the remote control.','OFF|*ON'),
  I('ALERT/WARNING TONE',76,'Beeps when an operation is finished or when a warning appears.','OFF|*ON')]}),
 I('DEFAULT SETTING',76,'Puts all settings back to the factory settings.','YES|NO',{act:'def',w:'BD-VIDEO RATINGS and COUNTRY CODE stay as they are.'})]},
{n:'PLAYBACK SETTING',ic:'play',p:76,what:'Languages, age limit, resume and still pictures.',items:[
 I('BD-/DVD-VIDEO PB SETTING',76,'Age limit and languages for Blu-ray and DVD films.','',{sub:[
  I('BD-VIDEO RATINGS',76,'Blocks Blu-ray films above an age limit.','*NO LIMIT|254 YEAR(S) to 0 YEAR(S)',{lock:'This needs a 4-digit password. The working copy does not include it',w:'Write the password down.'}),
  I('COUNTRY CODE',76,'The country for the age limit.','',{lock:'The country codes are on page 96. The working copy does not include the list',pp:[76,96]}),
  I('AUDIO LANGUAGE',76,'Language of the sound of Blu-ray and DVD films.','',LANG),
  I('SUBTITLE LANGUAGE',76,'Language of the subtitles of Blu-ray and DVD films.','',LANG),
  I('MENU LANGUAGE',76,'Language of the menus of Blu-ray and DVD films.','',LANG)]}),
 I('RESUME',77,'Remembers where you stopped a film, a finalized disc or an SD card.','OFF|*ON',{w:'For the hard disk and other discs the recorder always remembers it.',pp:[77,51]}),
 I('STILL MODE',77,'What you see in a still picture.','*AUTO|FIELD|FRAME',{x:'FIELD is for moving images, or when AUTO is blurred. FRAME is for fine patterns.',w:'It does nothing with DR mode titles and AVCHD.'}),
 I('SEAMLESS PLAYBACK',77,'Plays titles with deleted scenes smoothly.','OFF|*ON',{x:'OFF plays them more precisely.',w:'It may fail with scenes of 15 seconds or shorter.',pp:[77,98]})]},
{n:'RECORD',ic:'rec',p:77,what:'Sound and picture shape of recordings.',items:[
 I('XP MODE RECORDING AUDIO',77,'Sound format of recordings in XP mode.','*Dolby Digital|LPCM'),
 I('HIGH-SPEED DUBBING',77,'Settings that make high-speed dubbing to a DVD possible.','',{sub:[
  I('VIDEO MODE RECORDING ASPECT',77,'Picture shape of the recording.','*AUTO|4:3|16:9',{x:'Fix it at 4:3 or 16:9 when a DVD-Video disc must be made at high speed.',w:'For high-speed dubbing of EP titles, set 4:3 before you record.',pp:[77,24]}),
  I('DISC RECORDING AUDIO',78,'Sound that goes on the disc in the AF, AN, AL and AE modes.','*AUTO|FIXED',{x:'AUTO keeps stereo, surround and dual sound as they are. FIXED turns surround into stereo.'})]})]},
{n:'AUDIO',ic:'note',p:78,what:'Digital and analog sound outputs, DV sound and disc sounds.',items:[
 I('DYNAMIC RANGE CONTROL',78,'Makes the difference between soft and loud sound smaller, so you hear soft sounds better.','*AUTO|OFF|ON',{x:'AUTO does this only for Dolby TrueHD. ON does it as much as possible.'}),
 I('DOWN MIX',78,'The analog sound output.','*STEREO|DOLBY SURROUND',{x:'STEREO is for an amplifier or a TV. DOLBY SURROUND is for an amplifier with Dolby Surround.'}),
 I('DIGITAL OUT',78,'The kind of sound on the optical output for each sound format.','',{sub:[I('PCM DOWN SAMPLING',78,'Lowers the sampling frequency of 96 kHz and 88.2 kHz sound.','*OFF|ON',{x:'ON turns 96 kHz into 48 kHz and 88.2 kHz into 44.1 kHz.'}),BP('Dolby Digital'),BP('Dolby Digital Plus/TrueHD'),BP('DTS'),BP('DTS-HD'),BP('AAC')]}),
 I('DV IN AUDIO SETTING',79,'Which sound of a DV tape you record.','*STEREO 1|STEREO 2|MIX',{x:'STEREO 1 is the sound of the recording (L1, R1). STEREO 2 is sound that was added later (L2, R2). MIX is both.'}),
 I('BD MIX SOUND',79,'Adds the second sound and the menu sounds of a Blu-ray film.','OFF|*ON')]},
{n:'DISPLAY',ic:'disp',p:79,what:'Texts, blue screen and screen saver on the monitor.',items:[
 I('ON SCREEN GUIDE',79,'Shows the status text for five seconds when you do something.','*AUTO|OFF',{pp:[79,12]}),
 I('BLUE BACK',79,'Shows a blue screen when there is no signal.','*OFF|ON'),
 I('SCREEN SAVER',79,'Changes the picture after five minutes without use, to protect the monitor.','OFF|*ON'),
 I('OSD LANGUAGE',79,'Language of the texts on the monitor.','*ENGLISH',{lock:'The manual does not list the other languages'})]},
{n:'CONNECTION',ic:'plug',p:80,what:'The monitor, the HDMI output and the video outputs.',items:[
 I('MONITOR TYPE',80,'Shape of the connected monitor.','*16:9|16:9FULL|4:3 PAN&SCAN|4:3 LETTERBOX',{arrow:1,x:'16:9FULL removes the black borders. PAN&SCAN cuts off the sides and LETTERBOX adds black bars.'}),
 I('HDMI CONNECTION',80,'Settings of the HDMI output.','',{sub:[
  I('HDMI VIDEO MODE',80,'Gives priority to the HDMI output resolution.','OFF|*ON',{x:'Choose OFF for 480p or higher from COMPONENT VIDEO OUT.',w:'At ON, the component output gives only 480i while HDMI is in use.',pp:[80,81,81]}),
  I('HDMI OUTPUT RESOLUTION',80,'Resolution of the HDMI output.','*AUTO|480p|1080i|720p|1080p',{w:'At 1080p the picture can be disturbed during dubbing. That is not a fault.',pp:[80,24,99]}),
  I('BD-VIDEO 24p OUT',80,'Sends 24p films as 24p.','OFF|*ON',{w:'At 1080/24p, the VIDEO, S-VIDEO and COMPONENT outputs give no picture.'}),
  I('x.v.Color',81,'Sends x.v.Color information to a monitor that supports it.','*AUTO|OFF'),
  I('Deep Color',81,'Use of Deep Color.','*AUTO|OFF',{x:'Choose OFF when the picture is disturbed or the colours look wrong.'}),
  I('HDMI RGB OUTPUT RANGE',81,'Range from black to white on a DVI device with RGB input only.','STANDARD|*ENHANCED',{x:'ENHANCED is for a picture without clear blacks and whites.'}),
  I('HDMI --> DVI COLOR',81,'Colour format for a DVI device.','*AUTO|RGB FIX',{x:'Choose RGB FIX when the monitor stays black.',w:'You can change it only when x.v.Color is OFF.',dep:'CONNECTION>HDMI CONNECTION>x.v.Color=OFF',pp:[81,99]}),
  I('HDMI AUDIO OUTPUT',81,'Sends sound through the HDMI cable.','OFF|*ON',{pp:[81,99]})]}),
 I('HDMI-CEC',81,'Lets a TV and the recorder work together through HDMI.','*OFF|ON',{x:'The TV switches to this recorder when you play. Switching off the TV also switches off the recorder.',pp:[81,98]}),
 I('COMPONENT OUTPUT',81,'Resolution of COMPONENT VIDEO OUT.','480i|480p|720p|*1080i',{w:'With HDMI VIDEO MODE at ON the output is always 480i. It cannot give 1080p.'}),
 I('VIDEO INPUT SETTING',81,'Which connector the L-1 input uses.','*VIDEO|S-VIDEO',{x:'VIDEO is the BNC connector.',pp:[81,17]})]}];
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
const optText=o=>o.split('|').map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', ');
function menuTabs(){const f=(i,m,at,pre)=>({n:i.n,at,what:[i.what,i.x].filter(Boolean).join(' '),p:pagesOf(i),warn:i.w,opts:i.o?optText(i.o):'',go:pre+i.n});return MENU.map(m=>({n:m.n,...(m.m?{m:m.m}:{}),what:m.what,p:[m.p],items:m.items.flatMap(i=>i.sub?[f(i,m,'',m.n+'>'),...i.sub.map(j=>f(j,m,'in '+i.n,m.n+'>'+i.n+'>'))]:[f(i,m,'',m.n+'>')])}))}
