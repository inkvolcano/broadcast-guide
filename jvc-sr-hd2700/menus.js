/* Settings menu of the JVC SR-HD2700. Texts: JVC's instructions B5A-3019-00, printed pages 84 to 95 (PDF page = printed page). Names and order are those of the manual.
   I(name, page, what, options, extra): * = factory setting. sub: items of a submenu. */
const URLM='https://manuals.jvckenwood.com/download/files/B5A-3019-00.pdf',OFF=0;
const CFG={name:'SR-HD2700',inputs:['SDI','HDMI','HDV/DV','L-1'],vfdIn:['HD-SDI','HDMI','HDV/DV','L-1'],dm:1,pg:{input:54,rec:55,pause:54,direct:54,modes:33,nav:58,opt:[59,60],play:61,skip:62,media:30,finalize:50,dub:45,imp:35,dubchart:29,pb:66,setup:84,lock:96,osd:15,disp:17,names:16,remote:18,del:73,simul:54,tc:26,clock:23,power:22}};
const I=(n,p,what,o,x)=>({n,p,what,o:o||'',...x}),BP=(n,d)=>I(n,88,`How the digital audio output sends ${d||n} sound.`,'BITSTREAM|*PCM',{x:`BITSTREAM is for a device that can decode ${d||n}. PCM is for a device that cannot.`});
const LANG={lock:'The language codes are on page 108. The working copy does not include the list',pp:[86,108]};
const MENU=[
{n:'SETUP',ic:'tool',p:85,what:'Power, clock, front display, remote control code and beeps.',items:[
 I('AUTO POWER (OFF)',85,'Switches the recorder off by itself when you do not use it.','*OFF|2 HOURS|6 HOURS',{pp:[85,113]}),
 I('REMOTE CONTROL CODE',85,'The remote control code that the recorder listens to. With different codes you can operate two recorders separately.','REMOTE CONTROL 1|REMOTE CONTROL 2|*REMOTE CONTROL 3|REMOTE CONTROL 4',{w:'Change the recorder first and then the remote control: hold OPTION, press the number and press OK.',pp:[85,19]}),
 I('CLOCK SET/DISPLAY',85,'The clock and the way the date and the time are written.','',{sub:[
  I('CLOCK SET',85,'Sets the date and the time of the built-in clock.','',{clock:1,x:'Pick a line and press OK, change it with ▲ ▼ and press OK again. ENTER stores it. The year goes from 2015 to 2037.',w:'You cannot set the seconds.',pp:[85,23,24]}),
  I('DATE DISPLAY',85,'Order of year, month and day.','YEAR.MONTH.DAY|MONTH.DAY.YEAR|*DAY.MONTH.YEAR',{pp:[85,24]}),
  I('TIME DISPLAY CHOICE',85,'12-hour or 24-hour clock.','12H|*24H',{pp:[85,25]})]}),
 I('PANEL DISPLAY BRIGHTNESS',85,'Brightness of the display on the front.','',{sub:[
  I('DIMMER (POWER ON)',85,'Brightness while the recorder is on.','*BRIGHT|DIMMED1|DIMMED2|DIMMED3|OFF',{x:'DIMMED1 is slightly dim and DIMMED3 is the darkest.'}),
  I('DIMMER (POWER OFF)',85,'Whether the display stays on while the recorder is off.','*OFF|ON',{w:'Only on the SR-HD2700U.'})]}),
 I('QUICK STARTUP',85,'Makes the recorder ready sooner after you switch it on.','*OFF|ON',{x:'At ON the display also stays on in standby.',w:'ON uses more power in standby.',pp:[85,64]}),
 I('BUZZER OUTPUT',85,'The beeps of the recorder.','',{sub:[
  I('REMOTE CONTROL SENSOR TONE',85,'Beeps when the recorder receives a command from the remote control.','OFF|*ON'),
  I('ALERT/WARNING TONE',85,'Beeps when an operation is finished or when a warning appears.','OFF|*ON')]}),
 I('DEFAULT SETTING',86,'Puts all settings back to the factory settings.','YES|NO',{act:'def',w:'BD-VIDEO RATINGS and COUNTRY CODE stay as they are. So does DISC SECURITY SETTING when it has a password.'})]},
{n:'PLAYBACK SETTING',ic:'play',p:86,what:'Languages, age limit, resume and still pictures.',items:[
 I('BD-/DVD-VIDEO PB SETTING',86,'Age limit and languages for Blu-ray and DVD films.','',{sub:[
  I('BD-VIDEO RATINGS',86,'Blocks Blu-ray films above an age limit.','*NO LIMIT|254 YEAR(S) to 0 YEAR(S)',{lock:'This needs a 4-digit password. The working copy does not include it',w:'Write the password down.'}),
  I('COUNTRY CODE',86,'The country for the age limit.','',{lock:'The country codes are on page 110. The working copy does not include the list',pp:[86,110]}),
  I('AUDIO LANGUAGE',86,'Language of the sound of Blu-ray and DVD films.','',LANG),
  I('SUBTITLE LANGUAGE',86,'Language of the subtitles of Blu-ray and DVD films.','',LANG),
  I('MENU LANGUAGE',86,'Language of the menus of Blu-ray and DVD films.','',LANG)]}),
 I('RESUME',86,'Remembers where you stopped a film, a finalized disc or an SD card.','OFF|*ON',{w:'For the hard disk and other discs the recorder always remembers it.',pp:[86,61]}),
 I('STILL MODE',86,'What you see in a still picture.','*AUTO|FIELD|FRAME',{x:'FIELD is for moving images, or when AUTO is blurred. FRAME is for fine patterns.',w:'It does nothing with DR mode titles and AVCHD.'}),
 I('SEAMLESS PLAYBACK',86,'Plays titles with deleted scenes smoothly.','OFF|*ON',{x:'OFF plays them more precisely.',w:'It may fail with scenes of 15 seconds or shorter.',pp:[86,112]})]},
{n:'RECORD',ic:'rec',p:87,what:'Sound, picture shape, chapters and recording on two media at once.',items:[
 I('XP MODE RECORDING AUDIO',87,'Sound format of recordings in XP mode.','*Dolby Digital|LPCM'),
 I('HIGH-SPEED DUBBING',87,'Settings that make high-speed dubbing to a DVD possible.','',{sub:[
  I('VIDEO MODE RECORDING ASPECT',87,'Picture shape of the recording.','*AUTO|4:3|16:9',{x:'Fix it at 4:3 or 16:9 when a DVD-Video disc must be made at high speed.',w:'For high-speed dubbing of EP titles, set 4:3 before you record.',pp:[87,29]}),
  I('DISC RECORDING AUDIO',87,'Sound that goes on the disc in the AF, AN, AL and AE modes.','*AUTO|FIXED',{x:'AUTO keeps stereo, surround and dual sound as they are. FIXED turns surround into stereo.'})]}),
 I('AUTO MARKING',87,'Adds a chapter mark at fixed times while you record.','*OFF|10 MINUTES|1 HOUR',{x:'You can always add a mark by hand with MARK.'}),
 I('SIMULTANEOUS RECORDING',87,'Records on the hard disk and on the disc at the same time.','*OFF|ON',{w:'It does not work with DVD-Video and BDMV discs. At ON you cannot record on one of the two alone.',pp:[87,54,56]})]},
{n:'AUDIO',ic:'note',p:88,what:'Digital and analog sound outputs, DV sound and disc sounds.',items:[
 I('DYNAMIC RANGE CONTROL',88,'Makes the difference between soft and loud sound smaller, so you hear soft sounds better.','*AUTO|OFF|ON',{x:'AUTO does this only for Dolby TrueHD. ON does it as much as possible.'}),
 I('DOWN MIX',88,'The analog sound output.','*STEREO|DOLBY SURROUND',{x:'STEREO is for an amplifier or a TV. DOLBY SURROUND is for an amplifier with Dolby Surround.'}),
 I('DIGITAL OUT',88,'The kind of digital sound for each sound format.','',{sub:[BP('Dolby Digital'),BP('Dolby Digital Plus/TrueHD'),BP('DTS'),BP('DTS-HD'),BP('AAC')]}),
 I('DV IN AUDIO SETTING',89,'Which sound of a DV tape you record.','*STEREO 1|STEREO 2|MIX',{x:'STEREO 1 is the sound of the recording (L1, R1). STEREO 2 is sound that was added later (L2, R2). MIX is both.'}),
 I('BD MIX SOUND',89,'Adds the second sound and the menu sounds of a Blu-ray film.','OFF|*ON')]},
{n:'DISPLAY',ic:'disp',p:89,what:'Texts, blue screen and screen saver on the monitor.',items:[
 I('ON SCREEN GUIDE',89,'Shows the status text for five seconds when you do something.','*AUTO|OFF',{pp:[89,15]}),
 I('BLUE BACK',89,'Shows a blue screen when there is no signal.','OFF|*ON'),
 I('SCREEN SAVER',89,'Changes the picture after five minutes without use, to protect the monitor.','OFF|*ON'),
 I('OSD LANGUAGE',89,'Language of the texts on the monitor.','*ENGLISH',{lock:'The manual does not list the other languages'})]},
{n:'CONNECTION',ic:'plug',p:90,what:'The monitor, the HDMI output and the video outputs.',items:[
 I('MONITOR TYPE',90,'Shape of the connected monitor.','*16:9|16:9FULL|4:3 PAN&SCAN|4:3 LETTERBOX',{arrow:1,x:'16:9FULL removes the black borders. PAN&SCAN cuts off the sides and LETTERBOX adds black bars.'}),
 I('HDMI CONNECTION',90,'Settings of the HDMI output.','',{sub:[
  I('VIDEO PRIORITY MODE',90,'Which output decides the resolution.','SDI/COMPONENT|*HDMI',{x:'Choose SDI/COMPONENT for 480p (E model: 576p) or higher from SDI OUT or COMPONENT VIDEO OUT.',w:'At HDMI, the component output gives standard definition only.',pp:[90,91,115]}),
  I('HDMI OUTPUT RESOLUTION',90,'Resolution of the HDMI output.','*AUTO|480p|1080i|720p|1080p',{x:'The E model has 576p instead of 480p.',w:'At 1080p the picture can be disturbed during dubbing. That is not a fault.',pp:[90,29,113]}),
  I('BD-VIDEO 24p OUT',90,'Sends 24p films as 24p.','OFF|*ON',{w:'At 1080/24p, the VIDEO, S-VIDEO and COMPONENT outputs give no picture.'}),
  I('x.v.Color',90,'Sends x.v.Color information to a monitor that supports it.','*AUTO|OFF'),
  I('Deep Color',91,'Use of Deep Color.','*AUTO|OFF',{x:'Choose OFF when the picture is disturbed or the colours look wrong.'}),
  I('HDMI RGB OUTPUT RANGE',91,'Range from black to white on a DVI device with RGB input only.','STANDARD|*ENHANCED',{x:'ENHANCED is for a picture without clear blacks and whites.'}),
  I('HDMI --> DVI COLOR',91,'Colour format for a DVI device.','*AUTO|RGB FIX',{x:'Choose RGB FIX when the monitor stays black.',w:'You can change it only when x.v.Color is OFF.',dep:'CONNECTION>HDMI CONNECTION>x.v.Color=OFF',pp:[91,113]}),
  I('HDMI AUDIO OUTPUT',91,'Sends sound through the HDMI cable.','OFF|*ON',{pp:[91,113]})]}),
 I('HDMI-CEC',91,'Lets a TV and the recorder work together through HDMI.','*OFF|ON',{x:'The TV switches to this recorder when you play. Switching off the TV also switches off the recorder.',pp:[91,112]}),
 I('SDI/COMPONENT OUTPUT',91,'Resolution of SDI OUT and COMPONENT VIDEO OUT.','480i|480p|720p|*1080i',{x:'The E model has 576i and 576p.',w:'With VIDEO PRIORITY MODE at HDMI the output is always 480i or 576i.'}),
 I('VIDEO INPUT SETTING',91,'Which connector the L-1 input uses.','*VIDEO|S-VIDEO',{w:'Select the L-1 input first.',pp:[91,21]}),
 I('HDCP',91,'Copy protection on the HDMI output for material that is free of copy protection.','*FIXED|AUTO',{x:'AUTO does not encrypt it, for monitors without HDCP.',w:'If the picture is disturbed, hold 0 on the remote control for 5 seconds. That sets AUTO.',pp:[91,20]})]},
{n:'SDI/HDMI CONNECTION',ic:'plug2',p:92,what:'Sound channels, time code and text on SDI and HDMI recordings.',items:[
 I('SDI AUDIO INPUT SETTING',92,'Which SDI sound channels go to left and right.','*L:CH1-R:CH2|ANALOG',{x:'You can pick channels 1 to 8 for left and for right. ANALOG records the analog sound input.'}),
 I('SDI AUDIO OUTPUT SETTING',92,'On which SDI channels, 1 to 8, the left and the right sound go out.','*L:CH1-R:CH2',{lock:'The manual does not picture how you pick the channels',w:'Left and right cannot use the same channel.'}),
 I('HDMI INPUT AUDIO SETTING',92,'Sound to record with an HDMI signal.','*HDMI|ANALOG',{x:'HDMI records channels 1 and 2. ANALOG records the analog sound input.'}),
 I('SDI RECLOCK',92,'Makes the signal of the SDI OUT THROUGH connector more stable.','OFF|*ON',{x:'OFF passes the signal on as it is.'}),
 I('FRAME SYNCHRONIZER',92,'Goes on with an SDI or HDMI recording when the signal drops out.','OFF|*ON',{w:'The picture can be disturbed at that place. Set it to OFF for 23.98p signals.',pp:[92,57]}),
 I('TIME CODE INPUT SETTING',92,'Writes the time code or the date in the recorded picture.','*OFF|TIME CODE|DATE & TIME',{x:'TIME CODE works with SDI only. DATE & TIME also works with HDMI.',w:'You cannot take it out of the recording later.',pp:[92,26]}),
 I('TIME CODE DISPLAY POSITION',92,'Where the time code is in the picture.','*LOWER LEFT|LOWER RIGHT|UPPER LEFT|UPPER RIGHT|CENTER',{pp:[92,27]}),
 I('DISC SECURITY SETTING',93,'Smaller recordings and your own text in the picture. You can lock these settings with a password.','',{sub:[
  I('DOWNCONVERSION',93,'Records SDI and HDMI at a lower resolution.','*OFF|SD CONVERSION|1440 CONVERSION',{x:'1440 CONVERSION gives 1440 x 1080.',w:'The shape after SD conversion is 16:9.',pp:[93,57]}),
  I('OVERLAY TYPE SETTING',94,'Writes your own text in SDI and HDMI recordings.','*OFF|CHARACTER',{w:'You cannot take the text out of the recording later.'}),
  I('OVERLAY SIZE SETTING',94,'Size of that text.','*SMALL|BIG'),
  I('OVERLAY TRANSMITTANCE SET',94,'How transparent that text is.','*0%|50%|75%'),
  I('OVERLAY DISP. POSITION SET',94,'Where that text is in the picture.','*LOWER LEFT|LOWER RIGHT|UPPER LEFT|UPPER RIGHT|CENTER'),
  I('OVERLAY INPUT SCREEN',94,'Here you type the text, up to 25 characters.','',{lock:'The manual does not picture this screen',dep:'SDI/HDMI CONNECTION>DISC SECURITY SETTING>OVERLAY TYPE SETTING=CHARACTER'}),
  I('PASSWORD INITIALIZATION',94,'Removes the password.','',{lock:'There is no password set, so this is grey'})],pp:[93,94]})]},
{n:'NETWORK SETTING',ic:'net',p:95,wide:1,what:'Address of the recorder on the network, and the FTP user.',items:[
 I('IP ADDRESS SETTING',95,'Gets the network address by itself, or lets you type it.','*DHCP|MANUAL',{w:'Choose CONFIRM afterwards. Without it nothing changes.'}),
 I('IP ADDRESS',95,'Network address of the recorder.','',{ip:'192.168.100.100',x:'At MANUAL the factory setting is 192.168.100.100.'}),
 I('SUBNET MASK',95,'Subnet mask of your network.','',{ip:'255.255.255.0',x:'At MANUAL the factory setting is 255.255.255.0.'}),
 I('DEFAULT GATEWAY',95,'Address of the router.','',{ip:'192.168.100.254',x:'At MANUAL the factory setting is 192.168.100.254.'}),
 I('FTP USER SETTING',95,'User name and password for FTP, up to 16 characters each.','',{val:'',lock:'The working copy does not include the text entry',x:'After each one, press the YELLOW button (E model: BLUE). There is no factory setting.'}),
 I('MAC ADDRESS',95,'Shows the hardware address of the network connector.','',{val:'00-00-00-00-00-00',lock:'You can only read this. The zeros come from the picture in the manual'}),
 I('CONFIRM',95,'Uses the network settings that you see.','',{act:'net'})]}];
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
const optText=o=>o.split('|').map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', ');
function menuTabs(){const f=(i,m,at,pre)=>({n:i.n,at,what:[i.what,i.x].filter(Boolean).join(' '),p:pagesOf(i),warn:i.w,opts:i.o?optText(i.o):'',go:pre+i.n});return MENU.map(m=>({n:m.n,what:m.what,p:[m.p],items:m.items.flatMap(i=>i.sub?[f(i,m,'',m.n+'>'),...i.sub.map(j=>f(j,m,'in '+i.n,m.n+'>'+i.n+'>'))]:[f(i,m,'',m.n+'>')])}))}
