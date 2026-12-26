/* Settings menu of the JVC SR-HD1700 and SR-HD1350. Texts: JVC's instructions LST1562-001A, printed pages 82 to 91 (PDF page = printed page). Names and order are those of the manual.
   I(name, page, what, options, extra): * = factory setting. sub: items of a submenu. The last tab, NETWORK SETTING, is only on the SR-HD1700. */
const URLM='https://manuals.jvckenwood.com/download/files/LST1562-001A.pdf',OFF=0;
const CFG={name:'SR-HD1700',inputs:['HDV/DV','L-1'],vfdIn:['HDV/DV','L-1'],y0:2012,sdi:0,sdLamp:1,revs:[1,5,10,30],modes:['DR','AF','AN','AL','AE','XP','SP','LP','EP'],recTable:54,otd:1,optSay:'Here you can choose RECORDING MODE and ON-SCREEN DISPLAY. The manual does not picture this list',dubPages:['USB is on pages 37 and 38','The SD card is on pages 39 and 40','HDV/DV is on pages 41 and 42','','','Photos are on pages 47 and 48','Disc copy is on pages 51 and 52'],pg:{input:53,rec:53,pause:53,direct:53,modes:31,nav:55,opt:[56,57],play:58,skip:59,media:28,finalize:49,dub:44,imp:34,dubchart:27,pb:63,setup:82,lock:91,osd:15,disp:17,names:16,remote:18,del:70,simul:53,tc:23,clock:23,power:22,otd:33}};
const I=(n,p,what,o,x)=>({n,p,what,o:o||'',...x}),BP=(n,d)=>I(n,87,`How the digital audio output sends ${d||n} sound.`,'BITSTREAM|*PCM',{x:`BITSTREAM is for a device that can decode ${d||n}. PCM is for a device that cannot.`});
const LANG={lock:'The language codes are on page 104. The working copy does not include the list',pp:[84,104]};
const MENU=[
{n:'SETUP',ic:'tool',p:83,what:'Power, clock, front display, remote control code and beeps.',items:[
 I('AUTO POWER (OFF)',83,'Switches the recorder off by itself when you do not use it.','*OFF|2 HOURS|6 HOURS',{pp:[83,109]}),
 I('REMOTE CONTROL CODE',83,'The remote control code that the recorder listens to. With different codes you can operate two recorders separately.','REMOTE CONTROL 1|REMOTE CONTROL 2|*REMOTE CONTROL 3|REMOTE CONTROL 4',{w:'Change the recorder first and then the remote control: hold OPTION, press the number and press OK.',pp:[83,19]}),
 I('CLOCK SET/DISPLAY',83,'The clock and the way the date and the time are written.','',{sub:[
  I('CLOCK SET',83,'Sets the date and the time of the built-in clock.','',{clock:1,x:'Pick a line and press OK, change it with ▲ ▼ and press OK again. ENTER stores it. The year goes from 2012 to 2037.',w:'You cannot set the seconds.',pp:[83,23,24]}),
  I('DATE DISPLAY',83,'Order of year, month and day.','YEAR.MONTH.DAY|MONTH.DAY.YEAR|*DAY.MONTH.YEAR',{pp:[83,24]}),
  I('TIME DISPLAY CHOICE',83,'12-hour or 24-hour clock.','12H|*24H',{pp:[83,25]})]}),
 I('DIMMER (POWER ON)',83,'Brightness of the front display while the recorder is on.','*BRIGHT|DIMMED1|DIMMED2|DIMMED3|OFF',{x:'DIMMED1 is slightly dim and DIMMED3 is the darkest.',w:'The picture of this menu in the manual shows the name PANEL DISPLAY BRIGHTNESS here.'}),
 I('QUICK STARTUP',84,'Makes the recorder ready sooner after you switch it on.','*OFF|ON',{x:'At ON the display also stays on in standby.',w:'ON uses more power in standby.'}),
 I('BUZZER OUTPUT',84,'The beeps of the recorder.','',{sub:[
  I('REMOTE CONTROL SENSOR TONE',84,'Beeps when the recorder receives a command from the remote control.','OFF|*ON'),
  I('ALERT/WARNING TONE',84,'Beeps when an operation is finished or when a warning appears.','OFF|*ON')]}),
 I('DEFAULT SETTING',84,'Puts all settings back to the factory settings.','YES|NO',{act:'def',w:'BD-VIDEO RATINGS and COUNTRY CODE stay as they are.'})]},
{n:'PLAYBACK SETTING',ic:'play',p:84,what:'Languages, age limit, resume and still pictures.',items:[
 I('BD-/DVD-VIDEO PB SETTING',84,'Age limit and languages for Blu-ray and DVD films.','',{sub:[
  I('BD-VIDEO RATINGS',84,'Blocks Blu-ray films above an age limit.','*NO LIMIT|254 YEAR(S) to 0 YEAR(S)',{lock:'This needs a 4-digit password. The working copy does not include it',w:'Write the password down.'}),
  I('COUNTRY CODE',84,'The country for the age limit.','',{lock:'The country codes are on page 102. The working copy does not include the list',pp:[84,106]}),
  I('AUDIO LANGUAGE',84,'Language of the sound of Blu-ray and DVD films.','',LANG),
  I('SUBTITLE LANGUAGE',84,'Language of the subtitles of Blu-ray and DVD films.','',LANG),
  I('MENU LANGUAGE',84,'Language of the menus of Blu-ray and DVD films.','',LANG)]}),
 I('RESUME',85,'Remembers where you stopped a film, a finalized disc or an SD card.','OFF|*ON',{w:'For the hard disk and other discs the recorder always remembers it.',pp:[85,58]}),
 I('STILL MODE',85,'What you see in a still picture.','*AUTO|FIELD|FRAME',{x:'FIELD is for moving images, or when AUTO is blurred. FRAME is for fine patterns.',w:'It does nothing with DR mode titles and AVCHD.'}),
 I('SEAMLESS PLAYBACK',85,'Plays titles with deleted scenes smoothly.','OFF|*ON',{x:'OFF plays them more precisely.',w:'It may fail with scenes of 15 seconds or shorter.',pp:[85,108]})]},
{n:'RECORD',ic:'rec',p:85,what:'Sound, picture shape and chapters of recordings.',items:[
 I('XP MODE RECORDING AUDIO',85,'Sound format of recordings in XP mode.','*Dolby Digital|LPCM'),
 I('HIGH-SPEED DUBBING',85,'Settings that make high-speed dubbing to a DVD possible.','',{sub:[
  I('VIDEO MODE RECORDING ASPECT',85,'Picture shape of the recording.','*AUTO|4:3|16:9',{x:'Fix it at 4:3 or 16:9 when a DVD-Video disc must be made at high speed.',w:'For high-speed dubbing of EP titles, set 4:3 before you record.',pp:[85,27]}),
  I('DISC RECORDING AUDIO',86,'Sound that goes on the disc in the AF, AN, AL and AE modes.','*AUTO|FIXED',{x:'AUTO keeps stereo, surround and dual sound as they are. FIXED turns surround into stereo.'})]}),
 I('AUTO MARKING',86,'Adds a chapter mark at fixed times while you record.','*OFF|10 MINUTES|1 HOUR',{x:'You can always add a mark by hand with MARK.'})]},
{n:'AUDIO',ic:'note',p:86,what:'Digital and analog sound outputs, DV sound and disc sounds.',items:[
 I('DYNAMIC RANGE CONTROL',86,'Makes the difference between soft and loud sound smaller, so you hear soft sounds better.','*AUTO|OFF|ON',{x:'AUTO does this only for Dolby TrueHD. ON does it as much as possible.'}),
 I('DOWN MIX',86,'The analog sound output.','*STEREO|DOLBY SURROUND',{x:'STEREO is for an amplifier or a TV. DOLBY SURROUND is for an amplifier with Dolby Surround.'}),
 I('DIGITAL OUT',87,'The kind of sound on the optical output for each sound format.','',{sub:[I('PCM DOWN SAMPLING',87,'Lowers the sampling frequency of 96 kHz and 88.2 kHz sound.','*OFF|ON',{x:'ON turns 96 kHz into 48 kHz and 88.2 kHz into 44.1 kHz.'}),BP('Dolby Digital'),BP('Dolby Digital Plus/TrueHD'),BP('DTS'),BP('DTS-HD'),BP('AAC')]}),
 I('DV IN AUDIO SETTING',87,'Which sound of a DV tape you record.','*STEREO 1|STEREO 2|MIX',{x:'STEREO 1 is the sound of the recording (L1, R1). STEREO 2 is sound that was added later (L2, R2). MIX is both.'}),
 I('BD MIX SOUND',87,'Adds the second sound and the menu sounds of a Blu-ray film.','OFF|*ON')]},
{n:'DISPLAY',ic:'disp',p:88,what:'Texts, blue screen and screen saver on the monitor.',items:[
 I('ON SCREEN GUIDE',88,'Shows the status text for five seconds when you do something.','*AUTO|OFF',{pp:[88,15]}),
 I('BLUE BACK',88,'Shows a blue screen when there is no signal.','*OFF|ON'),
 I('SCREEN SAVER',88,'Changes the picture after five minutes without use, to protect the monitor.','OFF|*ON'),
 I('OSD LANGUAGE',88,'Language of the texts on the monitor.','*ENGLISH',{lock:'The manual does not list the other languages'})]},
{n:'CONNECTION',ic:'plug',p:88,what:'The monitor, the HDMI output and the video outputs.',items:[
 I('MONITOR TYPE',88,'Shape of the connected monitor.','*16:9|16:9FULL|4:3 PAN&SCAN|4:3 LETTERBOX',{arrow:1,x:'16:9FULL removes the black borders. PAN&SCAN cuts off the sides and LETTERBOX adds black bars.'}),
 I('HDMI CONNECTION',88,'Settings of the HDMI output.','',{sub:[
  I('VIDEO PRIORITY MODE',88,'Which output decides the resolution.','COMPONENT|*HDMI',{x:'Choose COMPONENT for 480p (PAL models: 576p) or higher from COMPONENT VIDEO OUT.',w:'At HDMI, the component output gives standard definition only.',pp:[88,90,90]}),
  I('HDMI OUTPUT RESOLUTION',89,'Resolution of the HDMI output.','*AUTO|480p|1080i|720p|1080p',{x:'PAL models have 576p instead of 480p.',w:'At 1080p the picture can be disturbed during dubbing. That is not a fault.',pp:[89,27,109]}),
  I('BD-VIDEO 24p OUT',89,'Sends 24p films as 24p.','OFF|*ON',{w:'At 1080/24p, the VIDEO, S-VIDEO and COMPONENT outputs give no picture.'}),
  I('x.v.Color',89,'Sends x.v.Color information to a monitor that supports it.','*AUTO|OFF'),
  I('Deep Color',89,'Use of Deep Color.','*AUTO|OFF',{x:'Choose OFF when the picture is disturbed or the colours look wrong.'}),
  I('HDMI RGB OUTPUT RANGE',89,'Range from black to white on a DVI device with RGB input only.','STANDARD|*ENHANCED',{x:'ENHANCED is for a picture without clear blacks and whites.'}),
  I('HDMI --> DVI COLOR',89,'Colour format for a DVI device.','*AUTO|RGB FIX',{x:'Choose RGB FIX when the monitor stays black.',w:'You can change it only when x.v.Color is OFF.',dep:'CONNECTION>HDMI CONNECTION>x.v.Color=OFF',pp:[89,109]}),
  I('HDMI AUDIO OUTPUT',89,'Sends sound through the HDMI cable.','OFF|*ON',{pp:[89,109]})]}),
 I('HDMI-CEC',89,'Lets a TV and the recorder work together through HDMI.','*OFF|ON',{x:'The TV switches to this recorder when you play. Switching off the TV also switches off the recorder.',pp:[89,108]}),
 I('COMPONENT OUTPUT',90,'Resolution of COMPONENT VIDEO OUT.','480i|480p|720p|*1080i',{x:'PAL models have 576i and 576p.',w:'With VIDEO PRIORITY MODE at HDMI the output is always 480i or 576i. It cannot give 1080p.'}),
 I('VIDEO INPUT SETTING',90,'Which connector the L-1 input uses.','*VIDEO|S-VIDEO',{x:'VIDEO is the BNC connector.',pp:[90,21]}),
 I('HDCP',90,'Copy protection on the HDMI output for material that is free of copy protection.','*FIXED|AUTO',{x:'AUTO does not encrypt it.',w:'If the picture is disturbed on a device without HDCP, hold 0 on the remote control for 5 seconds. That sets AUTO.',pp:[90,20]})]},
{n:'NETWORK SETTING',m:['1700'],ic:'net',p:90,wide:1,what:'Address of the recorder on the network. Only on the SR-HD1700.',items:[
 I('IP ADDRESS SETTING',90,'Gets the network address by itself, or lets you type it.','*DHCP|MANUAL',{w:'Choose CONFIRM afterwards. Without it nothing changes.'}),
 I('IP ADDRESS',90,'Network address of the recorder.','',{ip:'192.168.100.100',x:'At MANUAL the factory setting is 192.168.100.100.'}),
 I('SUBNET MASK',90,'Subnet mask of your network.','',{ip:'255.255.255.0',x:'At MANUAL the factory setting is 255.255.255.0.'}),
 I('DEFAULT GATEWAY',90,'Address of the router.','',{ip:'192.168.100.254',x:'At MANUAL the factory setting is 192.168.100.254.'}),
 I('MAC ADDRESS',90,'Shows the hardware address of the network connector.','',{val:'00-00-00-00-00-00',lock:'You can only read this. The zeros are an example'}),
 I('CONFIRM',90,'Uses the network settings that you see.','',{act:'net'})]}];
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
const optText=o=>o.split('|').map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', ');
function menuTabs(){const f=(i,m,at,pre)=>({n:i.n,at,what:[i.what,i.x].filter(Boolean).join(' '),p:pagesOf(i),warn:i.w,opts:i.o?optText(i.o):'',go:pre+i.n});return MENU.map(m=>({n:m.n,...(m.m?{m:m.m}:{}),what:m.what,p:[m.p],items:m.items.flatMap(i=>i.sub?[f(i,m,'',m.n+'>'),...i.sub.map(j=>f(j,m,'in '+i.n,m.n+'>'+i.n+'>'))]:[f(i,m,'',m.n+'>')])}))}
