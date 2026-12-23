/* JVC KY-PZ510 menus. On-screen menu: instructions B5A-4262-00, pages 42 to 49, plus the firmware 3.0.12 notes B5A-4617-01.
   Web page (View Remote): pages 28 to 38. I(name, page, what, 'A|*B' (* = factory setting), {w:warning, m:models, when:[item, values]}) */
const FW=n=>n+' of the firmware 3.0.12 notes',NDI=['nwu','nbu'];
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const rng=(a,b,d,f=v=>v)=>{const r=[];for(let v=a;v<=b;v++)r.push((v===d?'*':'')+f(v));return r.join('|')},sg=v=>v>0?'+'+v:''+v;
const GN=(d,a=0)=>{const r=[];for(let v=a;v<=45;v+=3)r.push((v===d?'*':'')+v+'dB');return r.join('|')};
const RB='Press HOME to confirm; the camera restarts. If you move to another item first, the old value comes back when you leave the menu.';
const OSD=[
{n:'Exposure',p:43,s:[
 I('Mode',43,'Who sets the brightness. Auto: gain, shutter and iris are automatic. Manual: all three follow the menu. SAE: you set the shutter. AAE: you set the iris. Bright: adjusts the brightness of the RAW data.','*Auto|Manual|SAE|AAE|Bright'),
 I('ExpCompMode',43,'Turns exposure compensation on.','*Off|On',{when:['Mode','Auto']}),
 I('ExpComp',43,'How much the exposure is moved up or down.',rng(-7,7,0,sg),{when:['ExpCompMode','On']}),
 I('Backlight',43,'Compensates for a light source behind the subject.','*Off|On',{when:['Mode','Auto']}),
 I('Bright',44,'Brightness level in Bright mode.',rng(0,17,7),{when:['Mode','Bright']}),
 I('Iris',44,'The lens opening as an F-number.','*F1.8|F2.0|F2.4|F2.8|F3.4|F4.0|F4.8|F5.6|F6.8|F8.0|F9.6|F11.0|Close',{when:['Mode','Manual','AAE']}),
 I('Shutter',44,'Shutter speed. This list is for 60 Hz video formats. At 50 Hz it starts 1/25, 1/50 (factory), 1/75, 1/100, 1/120, 1/150.','1/30|*1/60|1/90|1/100|1/125|1/180|1/250|1/350|1/500|1/725|1/1000|1/1500|1/2000|1/3000|1/4000|1/6000|1/10000',{when:['Mode','Manual','SAE'],w:'1/30 is only there at 30p or 29.97p, and 1/25 only at 25p.'}),
 I('Gain',44,'Electronic boost for dark scenes.',GN(0),{when:['Mode','Manual']}),
 I('Gain Limit',44,'The most gain the camera may add by itself.',GN(27,3),{when:['Mode','Auto','SAE','AAE','Bright']}),
 I('Anti-Flicker',44,'Reduces flicker under fluorescent light. The factory setting is 60Hz on U models and 50Hz on E models.','50Hz|*60Hz|Off',{when:['Mode','Auto','AAE','Bright']}),
 I('Meter',44,'How the camera measures the brightness of the subject.','*Average|Center|Smart|Top',{when:['Mode','Auto','SAE','AAE','Bright']}),
 I('DRC',44,'Strength of DRC.',rng(0,8,0))]},
{n:'Color',p:45,s:[
 I('WB Mode',45,'White balance. Auto follows the light. Indoor and Outdoor suit those places. OnePush measures the light when you press HOME. Manual uses R Gain and B Gain.','*Auto|Indoor|Outdoor|OnePush|Manual'),
 I('R Gain',45,'Amount of red.',rng(0,255,61),{when:['WB Mode','Manual']}),
 I('RG Tuning',45,'Fine-tunes the red.',rng(-10,10,0,sg),{when:['WB Mode','Auto']}),
 I('B Gain',45,'Amount of blue.',rng(0,255,67),{when:['WB Mode','Manual']}),
 I('BG Tuning',45,'Fine-tunes the blue.',rng(-10,10,0,sg),{when:['WB Mode','Auto']}),
 I('Saturation',45,'How strong the colours are. The manual gives the range, not the size of a step.','*100%',{r:'60% to 200%'}),
 I('Hue',45,'Shifts the colours.',rng(0,14,7))]},
{n:'Image',p:46,s:[
 I('Luminance',46,'Brightness of the picture. The factory value is 8 when Style is Bright.',rng(0,14,7)),
 I('Contrast',46,'Difference between light and dark. The factory value is 9 when Style is Bright or PC.',rng(0,14,7)),
 I('Sharpness',46,'Strength of the outline correction. The factory value is 7 when Style is Bright or PC.',rng(0,11,6)),
 I('Flip-H',46,'Mirrors the picture left to right.','*Off|On'),I('Flip-V',46,'Turns the picture upside down.','*Off|On'),
 I('B&W Mode',46,'Shows the picture in shades of grey.','*Off|On'),
 I('Style',46,'Picture quality preset.','*Default|Norm|Bright|PC',{w:'The RESTORE switch does not reset these settings.'}),
 I('NR3D-Level',46,'Strength of the 3D noise reduction.','Auto|Off|'+rng(1,8,6))]},
{n:'P/T/Z',p:46,s:[
 I('SpeedByZoom',46,'Pans and tilts more slowly the further you zoom in.','*On|Off'),
 I('AF-Zone',46,'The part of the picture that auto focus uses.','*Center|Bottom|Front|Top'),
 I('AF-Sense',46,'How sensitive auto focus is.','*High|Low|Normal'),
 I('L/R Set',46,'Direction of the left and right buttons. REV swaps them.','*STD|REV'),
 I('Display Info',46,'Shows a message when a preset has been stored.','*On|Off'),
 I('Image Freeze',46,'Holds a still picture while the camera travels to a preset.','*Off|On'),
 I('Digital Zoom',46,'How far the camera enlarges the picture digitally.','*Off|2x|4x|8x|16x'),
 I('Call Preset Speed',46,'Pan and tilt speed on the way to a preset.',rng(1,24,20)),
 I('Pre Zoom Speed',46,'Zoom speed on the way to a preset.',rng(0,7,5))]},
{n:'Tracking Config',p:FW(11),s:[
 I('Tracking',FW(11),'Starts and stops auto-tracking.','*off|on'),
 I('Tracking Mode',FW(11),'How the camera follows. Standard follows all the time. Area moves between up to four fixed shots. Stage follows only between a left and a right edge. Wide Area holds two fixed shots and follows in between. Fine Adj. centres the person for a moment after a preset.','*Standard|Area|Stage|Wide Area|Fine Adj.',{when:['Tracking','off'],w:'Turn Tracking off before you change the mode.'})]},
{n:'Setup',p:47,s:[
 I('Language',47,'Language of the menu.','*EN|Français|Deutsch|In Italia|Español|русский|中文|日本語'),
 I('Auto Inversion',47,'Flips the picture by itself when the camera hangs from a ceiling.','*On|Off'),
 I('Tally Mode',47,'Whether the tally lamp on the front may light.','*On|Off'),
 I('LCD Info.',47,'Setting for the information display on the front.','*On|Off'),
 I('Color Matrix',FW(12),'Colour rendering. Natural is brighter and helps under strong single-colour light, such as stage lighting. Added in firmware 3.0.12.','*Standard|Natural',{b:1,w:'Press HOME to confirm; the camera restarts.'})]},
{n:'Communication Setup',p:47,s:[
 I('Protocol',47,'Language of the serial remote control.','*Standard|PELCO-D|PELCO-P|Auto'),
 I('V_Address',47,'Camera address for the Standard protocol.',rng(1,7,1),{when:['Protocol','Standard','Auto']}),
 I('V_AddrFix',47,'On: the controller does not need to send the Address Set command. Off: it does.','*Off|On',{when:['Protocol','Standard','Auto']}),
 I('Net Mode',47,'Network control over the serial port.','*Serial|Paral',{when:['Protocol','Standard','Auto']}),
 I('P_D_Address',47,'Camera address for PELCO-D.',rng(0,254,1),{when:['Protocol','PELCO-D','Auto']}),
 I('P_P_Address',47,'Camera address for PELCO-P.',rng(0,31,0),{when:['Protocol','PELCO-P','Auto']}),
 I('Baudrate',47,'Speed of the serial port.','2400|4800|*9600|38400')]},
{n:'Video Setup',p:48,s:[
 I('Output',48,'Which connector sends the picture: HDMI or SDI.','*HDMI|SDI',{b:1,w:RB}),
 I('Format',48,'Picture size and frame rate of the output. SDI has the 1920x1080 and 1280x720 formats only. The factory setting is 1920x1080/59.94p on U models and 1920x1080/50p on E models.','3840x2160/60p|3840x2160/59.94p|3840x2160/50p|3840x2160/30p|3840x2160/29.97p|3840x2160/25p|1920x1080/60p|1920x1080/60i|*1920x1080/59.94p|1920x1080/59.94i|1920x1080/50p|1920x1080/50i|1920x1080/30p|1920x1080/29.97p|1920x1080/25p|1280x720/60p|1280x720/59.94p|1280x720/50p',{b:1,w:RB+' 4K at 60p, 59.94p and 50p is not available when DVI Mode is DVI.'}),
 I('HDMI Mode',48,'Colour format of the HDMI signal.','*YUV|RGB',{b:1,w:RB}),
 I('DVI Mode',48,'HDMI sends sound with the picture. DVI mutes the sound.','*HDMI|DVI',{b:1,w:RB}),
 I('SDI-3G Mode',48,'How the picture is packed into the 3G-SDI signal.','*LEVEL-A|LEVEL-B')]},
{n:'Restore Default',p:49,s:[
 I('Restore?',49,'Puts all menu settings except the language back to the factory values. The stored presets are erased too. The IP address, the web password and the web page settings stay.','*No|Yes',{b:1,w:'Press HOME to confirm.'}),
 I('P/T Limit Reset',49,'Resets only the menu settings.','*No|Yes',{b:1,w:'Press HOME to confirm.'})]}
];
/* web page: reference only */
const W=(n,p,what,opts='',x={})=>({n,p,what,opts,...x});
const SV='Press Submit & Reboot, or Submit and restart later, to make it take effect.';
const st=(n,a)=>W(n,28,`${a} from the web page.`);
const WEB=[
{n:'Web: camera control',p:28,what:'The camera has its own web page, called View Remote. Open the IP address in Google Chrome. The factory address is 192.168.0.10, the user name is jvc and the first password is 0000; you must change it when you first log in (page 26).',items:[
 W('Arrows and HOME',28,'Pan and tilt the camera. HOME goes back to the default position. With OSD selected they work the on-screen menu.'),
 W('PTZ / OSD',28,'OSD shows the camera menu on the live picture, the stream and the HDMI or SDI output. PTZ closes it, and the arrows move the camera again.'),
 W('Back',28,'Goes up one level in the on-screen menu.'),W('Zoom In, Zoom Out',28,'Zooms towards tele or wide.'),W('Focus In, Focus Out',28,'Moves the focus towards tele or wide in manual focus.'),
 W('Pan Speed',28,'Speed of left and right.','1 to 24; factory: 10'),W('Tilt Speed',28,'Speed of up and down.','1 to 20; factory: 10'),W('Zoom Speed',28,'Speed of the zoom.','1 to 7; factory: 5'),W('Focus Speed',28,'Speed of the focus.','1 to 7; factory: 5'),
 W('Preset',28,'Type a number. Set stores the position under it, Call goes to it and Delete (page 29) clears it. The buttons 1 to 12 go straight to that preset.','1 to 255'),
 W('Focus Mode',29,'Auto or manual focus.'),W('Streaming',29,'Turns streaming on or off.'),W('Tracking',29,'Starts or stops auto-tracking.'),
 W('Tracking Mode',FW(2),'How the camera follows a person. Turn Tracking off before you change it. Added in firmware 3.0.12.','Standard (factory), Area, Stage, Wide Area, Fine Adjustment'),
 W('Bounding Box',FW(11),'The green frame round the person that is followed. It shows on every output, whatever Information Display says. Added in firmware 3.0.12.','on, off, Auto (factory)'),
 W('Information Display',FW(11),'Where on-screen text such as the menu appears. Added in firmware 3.0.12.','All (factory), HDMI/SDI, Web/Streaming, off'),
 W('Language',29,'Language of the web page.','English (factory), Français, Deutsch, Italiano, Español, Pусский, 中文, 日本語'),
 W('Video',29,'Off turns the camera to the rear, facing down, and stops the picture. On goes back to preset 1 and sends the picture.')]},
{n:'Web: Image',p:29,what:'The Exposure, Color and Image settings are the same as in the on-screen menu, with the same values. They are explained there.',items:[
 W('Exposure, Color, Image',[29,30,31,32],'The same settings as in the on-screen menu.'),W('Color Matrix',FW(12),'Standard or Natural colours. '+SV,'Standard (factory), Natural')]},
{n:'Web: Video',p:32,items:[
 W('HDMI/SDI Output',32,'Which connector sends the picture. '+SV,'SDI, HDMI (factory)'),W('Video Format',32,'Picture size and frame rate. SDI goes up to 1920x1080/60p. '+SV,'3840x2160 (HDMI only), 1920x1080 or 1280x720 at 25 to 60 frames; factory: 1920x1080/59.94p (U) or 1920x1080/50p (E)'),
 W('Setup Type',33,'Recommended gives a short list for the stream. Manual gives all settings.','Recommended, Manual (factory)'),
 W('Video Format (Recommended)',33,'Stream format when Setup Type is Recommended.','UHD/2160p, FHD/1080p (factory), HD/720p'),W('Bandwidth',33,'Stream bandwidth when Setup Type is Recommended.','High, Medium, Low (factory)'),
 W('Encode Codec',33,'Compression of the stream. Choose H.264 or H.265 for a 4K first stream.','H.264 (factory), H.265, MJPEG'),
 W('Resolution, first stream',33,'Picture size of the main stream. 4K is not possible while the output runs at 3840x2160 with 60p, 59.94p or 50p.','3840x2160, 1920x1080 (factory), 1280x720, 1024x576, 720x480, 720x408, 640x480, 640x360'),
 W('Resolution, second stream',33,'Picture size of the second stream.','720x480, 720x408, 640x480, 640x360 (factory), 480x320, 320x240'),
 W('Frame Rate',33,'Frames per second of the stream. For 4K at 60 or 50, the output must not be 3840x2160.','1 to 60'),
 W('Bit Rate',33,'Data rate for H.264 and H.265.','First stream 32 to 61440 (factory 8192), second stream 32 to 20480 (factory 1024)'),W('Qfactor',33,'Quality value for MJPEG.','1 to 99; factory: 80'),
 W('I Key Frame Interval',33,'Distance between full pictures in the stream. A low value stays stable with fast changes but looks worse when little moves.','2 to 60'),
 W('Bit Rate Control',33,'Constant or variable data rate.','CBR (factory), VBR'),W('Encode Level',33,'Encoding level. H.265 is fixed at mainprofile.','mainprofile (factory), highprofile')]},
{n:'Web: Tracking',p:FW(1),what:'Added in firmware 3.0.12. You cannot go back to older firmware after this update.',items:[
 W('Auto Zoom, Auto Tilt',FW(3),'Lets the camera zoom or tilt while it follows someone.'),
 W('Target Retention Time',FW(3),'How long the camera waits for a lost person before it goes back to the start position. The numbers are a guide, not seconds.','5, 8, 10 (factory), 12, 15'),
 W('Figure Size',FW(4),'How big the person is in the picture. Needs Auto Zoom.','Full (factory), Upper, Close, Custom'),
 W('Vertical Position',FW(4),'Space above the head. Needs Auto Tilt.','-5 to 5; factory: 0'),W('Horizontal Position',FW(4),'Where the person stands in the picture.','Left, Center (factory), Right'),
 W('Tracking Start Position',FW(5),'Where tracking begins, and where the camera goes when it loses the person.','Current Position (factory), Home Position, Preset1; in Wide Area also W1, W2'),
 W('A1 to A4',FW(6),'The shots for Area mode. Set them from left to right as the camera sees them, and let neighbours overlap by one person. They use presets 187 to 190.'),
 W('Starting Area',FW(6),'The first shot in Area mode.','A1 (factory), A2, A3, A4',{warn:'Do not choose an area that has not been stored (page 7).'}),
 W('Left Edge, Right Edge, Tracking Start Position',FW(8),'The limits and the first shot for Stage mode. They use presets 191 to 193.','',{warn:'Store all three before you turn Tracking on.'}),
 W('W1, W2',FW(9),'The two fixed shots for Wide Area mode, W1 on the left. They use presets 194 and 195.'),
 W('Tracking Duration Time',FW(10),'How long the camera corrects its position after a preset in Fine Adjustment. The numbers are a guide, not seconds.','1, 2, 3 (factory), 4, 5, 6')]},
{n:'Web: Audio, System',p:34,items:[
 W('Audio Switch',34,'Turns the sound from LINE IN or the built-in microphone on.','on (factory), off'),W('Sample Rate',34,'Fixed.','48K'),W('Bit Rate',34,'Data rate of the sound.','96K (factory), 128K'),
 W('Input Type',34,'Where the sound comes from.','LINE IN (factory), MIC'),W('Input Vol',34,'Input level.','0 dB to 59 dB; factory: 20 dB'),W('ADTS Options',34,'ADTS option of the sound stream.','on, off (factory)'),
 W('Reboot',34,'Restarts the camera, so that new video and audio settings take effect.'),W('UserName',34,'The login name.','jvc (fixed)'),W('Passwd',34,'Password for the web page.','',{warn:'0000 cannot be used as the new password.'}),
 W('Restore Default',34,'Puts everything back to the factory settings, the IP address included. Close the browser and connect again.')]},
{n:'Web: Network',p:35,items:[
 W('SRT Settings',35,'Turns SRT streaming on. '+SV,'on (factory), off'),W('SRT Mode',35,'How the SRT connection is made.','Caller, Listener (factory), Rendezvous'),W('SRT Server',35,'Address of the SRT server, for Caller and Rendezvous.','factory: 192.0.2.1'),W('SRT Port',35,'Port for SRT.','factory: 4578'),
 W('SRT Encryption',35,'Encrypts the SRT stream.','None (factory), AES-256, AES-192, AES-128'),W('SRT Password',35,'Password for SRT, 10 to 15 characters.','factory: 1234567890'),W('SRT Bandwidth Overhead',35,'Extra bandwidth for SRT.','5% to 100%; factory: 25%'),W('SRT Latency',35,'Delay for SRT.','20 ms to 8000 ms; factory: 500 ms'),
 W('SRT FEC',35,'Repairs lost packets without sending them again.','6x6, 8x8, 10x10, off (factory)'),W('SRT StreamId',35,'Stream ID at the live service, up to 50 characters. Caller mode only.'),
 W('RTSP Port',35,'Port for RTSP.','factory: 554'),W('RTSP Auth',35,'Asks for the user name and password before it streams.','on, off (factory)'),
 W('RTMP(S) First Stream, Second Stream',35,'Turns RTMP(S) on for that stream. '+SV,'on, off (factory)'),W('MRL',35,'Address of the RTMP(S) server for each stream.'),
 W('MPEG2-TS',36,'Transport for MPEG2-TS, then on or off for each stream, the destination address and the port.','RTP (factory), UDP; streams off; ports 6688 and 6690'),
 W('ZeroConfig: Announcement',36,'Lets switchers and other devices on the same network find the camera.','on (factory), off'),W('Hostname Prefix',36,'Name of the camera on the network, up to 8 characters. It is shared with the NDI name and the Device ID.','factory: PZ510'),
 W('NTP time sync',36,'Fetches the time from a server. The time can be shown on the streams, to line up several cameras.','on, off (factory)'),W('Time Zone',36,'Difference from GMT in whole hours.','GMT-11:00 to GMT+13:00; factory: GMT-05:00 (U), GMT+00:00 (E)'),W('Time interval',36,'Minutes between two time checks.','0 to 99999; factory: 1440'),W('Main time show, Sub time show',36,'Shows the time on the first or second stream. Position sets the place, from X0, Y0 (top left) to X100, Y100 (bottom right).','on, off (factory)'),
 W('HTTP Port',37,'Port of the web page.','80 (factory) or 1025 to 65535'),W('UDP Port',37,'UDP port.','1025 to 65535; factory: 1259'),
 W('IP Configuration Type',37,'Fixed address, or one from the network.','Dynamic IP Address, Fixed IP Address (factory)'),W('IP Address',37,'Address of the camera. You can change it, the subnet mask, the gateway and the DNS address when the type is fixed.','factory: 192.168.0.10'),
 W('NDI Local Device Name',37,'Name shown in NDI programs.','factory: PZ510',{m:NDI}),W('NDI Receive Group',37,'NDI group name.','factory: public',{m:NDI}),
 W('Information',38,'Shows the device name and type, the software versions and the streams that are running.')]}
];
const optText=o=>{const l=o.split('|'),f=l.find(x=>x[0]=='*'),c=l.map(x=>x.replace('*','')),num=c.filter(x=>/^[-+]?\d+(dB)?$/.test(x));if(num.length>9){return [...c.filter(x=>!num.includes(x)),num[0]+' to '+num.at(-1)].join(', ')+(f?'; factory: '+f.slice(1):'')}return l.map(x=>x[0]=='*'?x.slice(1)+' (factory)':x).join(', ')};
function menuTabs(){return [...OSD.map(t=>({n:t.n,p:t.p,items:t.s.map(i=>({n:i.n,p:i.p,what:i.what,opts:i.r?i.r+'; factory: '+i.o.slice(1):optText(i.o),warn:[i.when?`Only when ${i.when[0]} is ${i.when.slice(1).join(' or ').replace(/ or (?=.* or )/g,', ')}.`:'',i.w].filter(Boolean).join(' '),go:t.n+'>'+i.n}))})),...WEB]}
