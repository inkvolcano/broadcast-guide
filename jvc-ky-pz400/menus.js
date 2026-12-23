/* JVC KY-PZ400N, PZ200N and PZ200 menus, from the instructions B5A-4107-10 (IM 2.10). On-screen menu: pages 38 to 44. Web page (View Remote): pages 27 to 33.
   I(name, page, what, 'A|*B' (* = factory setting), {w:warning, when:[item, values], b:1 needs HOME}) */
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const rng=(a,b,d,f=v=>v)=>{const r=[];for(let v=a;v<=b;v++)r.push((v===d?'*':'')+f(v));return r.join('|')},sg=v=>v>0?'+'+v:''+v;
const RB='Press HOME to confirm; the camera restarts.';
const osd=v=>[
{n:'Exposure',p:39,s:[
 I('Mode',39,'Who sets the brightness. Auto: gain, shutter and iris are automatic. Manual: all three follow the menu. SAE: you set the shutter. AAE: you set the iris. Bright: adjusts the brightness of the RAW data.','*Auto|Manual|SAE|AAE|Bright'),
 I('ExpCompMode',39,'Turns exposure compensation on.','*Off|On',{when:['Mode','Auto']}),
 I('ExpComp',39,'How much the exposure is moved up or down.',rng(-7,7,0,sg),{when:['ExpCompMode','On']}),
 I('Backlight',39,'Compensates for a light source behind the subject.','*Off|On',{when:['Mode','Auto']}),
 I('Iris',40,'The lens opening as an F-number.','*F1.8|F2.0|F2.4|F2.8|F3.4|F4.0|F4.8|F5.6|F6.8|F8.0|F9.6|F11.0|Close',{when:['Mode','Manual','AAE']}),
 I('Shutter',40,'Shutter speed. This list is for 60 Hz video formats. At 50 Hz it starts 1/25, 1/50, 1/75, 1/100, 1/120 (factory), 1/150.','1/30|1/60|1/90|1/100|*1/125|1/180|1/250|1/350|1/500|1/725|1/1000|1/1500|1/2000|1/3000|1/4000|1/6000|1/10000',{when:['Mode','Manual','SAE'],w:'1/30 is only there at 30p or 29.97p, and 1/25 only at 25p.'}),
 I('Gain',40,'Electronic boost for dark scenes.',rng(0,15,2),{when:['Mode','Manual']}),
 I('Bright',40,'Brightness level in Bright mode.',rng(0,17,7),{when:['Mode','Bright']}),
 I('Gain Limit',40,'The most gain the camera may add by itself.',rng(1,15,9),{when:['Mode','Auto','SAE','AAE','Bright']}),
 I('Anti-Flicker',40,'Reduces flicker under fluorescent light.'+(v=='400'?' The factory setting is 60Hz for 60 Hz video formats and 50Hz for 50 Hz formats.':''),v=='400'?'50Hz|*60Hz|Off':'50Hz|60Hz|*Off',{when:['Mode','Auto','AAE','Bright']}),
 I('Meter',40,'How the camera measures the brightness of the subject.','*Average|Center|Smart|Top',{when:['Mode','Auto','SAE','AAE','Bright']}),
 I('DRC',40,'Strength of DRC.',rng(0,8,0))]},
{n:'Color',p:41,s:[
 I('WB Mode',41,'White balance. Auto follows the light. Indoor and Outdoor suit those places. OnePush measures the light when you press HOME. Manual uses R Gain and B Gain.','*Auto|Indoor|Outdoor|OnePush|Manual'),
 I('RG Tuning',41,'Fine-tunes the red.',rng(-10,10,0,sg),{when:['WB Mode','Auto']}),
 I('BG Tuning',41,'Fine-tunes the blue.',rng(-10,10,0,sg),{when:['WB Mode','Auto']}),
 I('R Gain',41,'Amount of red.',rng(0,255,213),{when:['WB Mode','Manual']}),
 I('B Gain',41,'Amount of blue.',rng(0,255,177),{when:['WB Mode','Manual']}),
 I('Saturation',41,'How strong the colours are. The manual gives the range, not the size of a step.','*90%',{r:'60% to 200%'}),
 I('Hue',41,'Shifts the colours.',rng(0,14,7))]},
{n:'Image',p:42,s:[
 I('Luminance',42,'Brightness of the picture. The factory value is 8 when Style is Bright.',rng(0,14,7)),
 I('Contrast',42,'Difference between light and dark. The factory value is 9 when Style is Bright or PC.',rng(0,14,7)),
 I('Sharpness',42,'Strength of the outline correction. The factory value is 7 when Style is Bright or PC.',rng(0,11,6)),
 I('Flip-H',42,'Mirrors the picture left to right.','*Off|On'),I('Flip-V',42,'Turns the picture upside down.','*Off|On'),
 I('B&W Mode',42,'Shows the picture in shades of grey.','*Off|On'),
 I('Style',42,'Picture quality preset.','*Default|STD|Bright|PC',{w:'The RESTORE switch does not reset these settings.'})]},
{n:'P/T/Z',p:42,s:[
 I('SpeedByZoom',42,'Pans and tilts more slowly the further you zoom in.','*On|Off'),
 I('AF-Zone',42,'The part of the picture that auto focus uses.','*Center|Bottom|Front|Top'),
 I('AF-Sense',42,'How sensitive auto focus is.','*High|Low|STD'),
 I('L/R Set',42,'Direction of the left and right buttons. REV swaps them.','*STD|REV'),
 I('Display Info',42,'Shows a message when a preset has been stored.','*On|Off'),
 I('Image Freeze',42,'Holds a still picture while the camera travels to a preset.','*Off|On'),
 I('Digital Zoom',42,'How far the camera enlarges the picture digitally.','*Off|2x|4x|8x|16x'),
 I('Call Preset Speed',42,'Pan and tilt speed on the way to a preset.',rng(1,24,20)),
 I('Pre Zoom Speed',42,'Zoom speed on the way to a preset.',rng(0,7,5))]},
{n:'Noise Reduction',p:43,s:[I('NR3D-Level',43,'Strength of the 3D noise reduction.','Auto|Off|'+rng(1,11,6))]},
{n:'Setup',p:43,s:[
 I('Language',43,'Language of the menu.','*English|Français|Deutsch|Italiano|Español|русский|中文|日本語'),
 I('DVI Mode',43,'HDMI sends sound with the picture. DVI mutes the sound.','*HDMI|DVI',{b:1,w:RB}),
 I('SDI-3G Mode',43,'How the picture is packed into the 3G-SDI signal.','*LEVEL-A|LEVEL-B'),
 I('Video Output',43,'Which connector sends the picture: HDMI or SDI.','*HDMI|SDI',{b:1,w:RB}),
 I('Auto Inversion',43,'Flips the picture by itself when the camera hangs from a ceiling.','*On|Off'),
 ...(v=='400'?[I('Tally Mode',43,'Whether the tally lamp on the front may light.','*On|Off')]:[])]},
{n:'Communication Setup',p:43,s:[
 I('Protocol',43,'Language of the serial remote control.','*Standard|PELCO-D|PELCO-P|Auto'),
 I('V_Address',43,'Camera address for the Standard protocol.',rng(1,7,1),{when:['Protocol','Standard','Auto']}),
 I('V_AddrFix',43,'On: the controller does not need to send the Address Set command. Off: it does.','*Off|On',{when:['Protocol','Standard','Auto']}),
 I('Net Mode',43,'Network control over the serial port.','*Serial|Parallel',{when:['Protocol','Standard','Auto']}),
 I('P_D_Address',43,'Camera address for PELCO-D.',rng(0,254,1),{when:['Protocol','PELCO-D','Auto']}),
 I('P_P_Address',43,'Camera address for PELCO-P.',rng(0,31,0),{when:['Protocol','PELCO-P','Auto']}),
 I('Baudrate',43,'Speed of the serial port.','2400|4800|*9600|38400')]},
{n:'Restore Default',p:44,s:[
 I('Restore?',44,'Puts all menu settings except the language back to the factory values. The stored presets are erased too. The IP address, the web password and the web page settings stay.','No|Yes',{b:1,w:'Press HOME to confirm.'}),
 I('P/T Limit Reset',44,'Resets only the menu settings.','No|Yes',{b:1,w:'Press HOME to confirm.'})]}
];
/* web page: reference only */
const W=(n,p,what,opts='',x={})=>({n,p,what,opts,...x});
const SV='Press Submit; it takes effect after a restart.';
const web=v=>[
{n:'Web: camera control',p:27,what:'The camera has its own web page, called View Remote. The factory address is 192.168.0.10, the user name is jvc and the password is 0000.',items:[
 W('Live',27,'Shows the camera picture, without sound. It can fill the screen. The menu shows on it only when the stream uses H.264.'),
 W('Arrows and HOME',27,'Pan and tilt the camera. HOME sets pan, tilt and zoom back. With OSD selected they work the on-screen menu.'),
 W('PTZ / OSD',27,'OSD shows the camera menu on the live picture, the stream and the HDMI or SDI output. PTZ closes it, and the arrows move the camera again.'),
 W('Back',27,'Goes up one level in the on-screen menu.'),W('Zoom In, Zoom Out',27,'Zooms towards tele or wide.'),W('Focus In, Focus Out',27,'Moves the focus towards tele or wide in manual focus.'),
 W('Horizontal speed',27,'Speed of left and right.','1 to 24; factory: 10'),W('Vertical speed',27,'Speed of up and down.','1 to 20; factory: 10'),W('Zoom speed',27,'Speed of the zoom.','1 to 7; factory: 5'),W('Focus speed',27,'Speed of the focus.','1 to 7; factory: 5'),
 W('Preset, Preset Call',27,'Set a preset number first. Preset stores the position under it and Preset Call goes back to it.','1 to 255'),
 W('Focus mode',27,'Auto or manual focus.'),W('Streaming',27,'Turns streaming on or off.'),W('Language',27,'Language of the web page.','English (factory), Français, Deutsch, Italiano, Español, русский, 中文(簡), 日本語')]},
{n:'Web: Video',p:28,items:[
 W('HDMI/SDI Output',28,'Which connector sends the picture. '+SV,'HDMI (factory), SDI'),W('Video Format',28,'Frame rate of the output. Dial Priority follows the SYSTEM SELECT switch.','50Hz, 60Hz, Dial Priority (factory)'),
 W('Encode Level',28,'Encoding level. H.265 is fixed at mainprofile.','mainprofile (factory), highprofile'),W('Encode Codec',28,'Compression of the stream.','H.264 (factory), H.265, MJPEG'),
 W('Resolution, first stream',28,'Picture size of the main stream. The choice depends on the SYSTEM SELECT switch.',(v=='400'?'3840x2160, ':'')+'1920x1080 (factory), 1280x720, 1024x576, 720x480, 720x408, 640x480, 640x360'),
 W('Resolution, second stream',28,'Picture size of the second stream.','720x480, 720x408, 640x480, 640x360 (factory), 480x320, 320x240'),
 W('Bit Rate',28,'Data rate for H.264 and H.265.','32kbps to 61440kbps'),W('Qfactor',28,'Quality value for MJPEG.','1 to 99'),W('Frame Rate',28,'Frames per second of the stream. The choice depends on the SYSTEM SELECT switch.'),
 W('I Key Frame Interval',28,'Distance between full pictures in the stream. A low value stays stable with fast changes but looks worse when little moves.','2 to 60'),W('Bit Rate Control',28,'Constant or variable data rate.','CBR (factory), VBR')]},
{n:'Web: Image, Audio',p:29,items:[
 W('Brightness',29,'Brightness of the picture.','0 to 14; factory: 7',{warn:'Without Submit, image settings go back to the old values after a restart.'}),W('Saturation',29,'Strength of the colours.','0 to 14; factory: 4'),W('Contrast',29,'Contrast of the picture.','0 to 14; factory: 7'),W('Sharpness',29,'Sharpness of the picture.','0 to 11; factory: 6'),W('Hue',29,'Shifts the colours.','0 to 14; factory: 7'),W('Flip',29,'Turns the picture upside down.','on, off (factory)'),W('Mirror',29,'Mirrors the picture left to right.','on, off (factory)'),
 W('Audio Switch',29,'Turns the sound from LINE IN on. '+SV,'on (factory), off'),W('Sample Rate',29,'Sampling rate of the sound.','44.1K, 48K (factory)'),W('Bit Rate, audio',29,'Data rate of the sound.','96K (factory), 128K'),W('Input Vol',29,'Input level.','1 dB to 59 dB; factory: 20 dB'),W('ADTS Options',29,'ADTS option of the sound stream.','on, off (factory)')]},
{n:'Web: System, Network',p:30,items:[
 W('Reboot',30,'Restarts the camera, so that new video and audio settings take effect.'),W('Passwd',30,'Password for the user jvc.','',{warn:'0000 cannot be used as the new password.'}),W('Guest, Passwd',30,'Name and password for a guest. A guest sees only the live picture and the device information.'),
 W('IP Configuration Type',30,'Fixed address, or one from the network.','Dynamic IP Address, Fixed IP Address (factory)'),W('IP Address',30,'Address of the camera. You can change it, the subnet mask, the gateway and the DNS address when the type is fixed.','factory: 192.168.0.10'),
 W('HTTP Port',31,'Port of the web page.','80 (factory) or 1025 to 65535'),W('RTSP Port',31,'Port for RTSP.','554 (factory) or 1025 to 65535'),W('TCP Port',31,'TCP port.','1025 to 65535; factory: 5678'),W('UDP Port',31,'UDP port.','1025 to 65535; factory: 1259'),
 W('RTMP(S) First Stream, Second Stream',31,'Turns RTMP(S) on for that stream. Tick Video and Audio, press Save and restart.','on, off (factory)'),W('MRL',31,'Address of the RTMP(S) server for each stream.','factory: rtmp://192.168.100.138/live/stream0'),
 W('SRT',31,'Turns SRT streaming on. Press Save and restart.'),W('SRT Mode',31,'How the SRT connection is made.','Listener (factory), Caller'),W('SRT Server',31,'Address of the SRT server, for Caller.','factory: 192.168.100.1'),W('SRT Port',31,'Port for SRT.','factory: 4578'),W('SRT Encryption',31,'Encrypts the SRT stream.','AES-256, AES-192, AES-128, None (factory)'),W('SRT Password',31,'Password for SRT, 10 to 15 characters.'),W('SRT Bandwidth Overhead',31,'Extra bandwidth for SRT.','5% to 100%; factory: 25%'),W('SRT Latency',31,'Delay for SRT.','20 ms to 8000 ms; factory: 500 ms'),W('SRT FEC',31,'Repairs lost packets without sending them again.','6x6, 8x8, 10x10, Off (factory)'),W('SRT StreamId',31,'Stream ID at the live service, up to 50 characters. Caller mode only.'),
 W('RTSP Auth',32,'Asks for the user name and password before it streams.','on, off'),W('Multicast',32,'RTP multicast streaming. Works only with H.264.','on, off (factory)'),W('Multicast address, port',32,'Address and port for multicast.','factory: 224.1.2.3 and 6688'),
 W('ZeroConfig: Announcement',32,'Lets switchers and other devices on the same network find the camera.','on (factory), off'),W('Hostname Prefix',32,'Changes part of the host name, up to 8 characters.'),
 W('NTP time sync',32,'Fetches the time from a server.','on (factory), off'),W('Time Zone',32,'Difference from GMT in whole hours.','GMT-11:00 to GMT+13:00; factory: GMT+08:00'),W('Time interval',32,'Minutes between two time checks.','0 to 99999; factory: 1440'),W('Main time show, Sub time show',32,'Shows the time on the first or second stream. Position sets the place, from X0, Y0 (top left) to X100, Y100 (bottom right).','on, off (factory)')]},
{n:'Web: NDI, Information',p:33,items:[
 W('NDI Local Device Name',33,'Name shown in NDI programs.',v=='400'?'factory: PZ400':'factory: PZ200',{m:['400b','400w','200nb','200nw']}),W('NDI Receive Group',33,'NDI group name.','factory: public',{m:['400b','400w','200nb','200nw']}),
 W('Device ID',33,'Name of this camera.'),W('Information',33,'Shows the device type, the software versions and the open source licences.')]}
];
const optText=o=>{const l=o.split('|'),f=l.find(x=>x[0]=='*'),c=l.map(x=>x.replace('*','')),num=c.filter(x=>/^[-+]?\d+$/.test(x));if(num.length>9){return [...c.filter(x=>!num.includes(x)),num[0]+' to '+num.at(-1)].join(', ')+(f?'; factory: '+f.slice(1):'')}return l.map(x=>x[0]=='*'?x.slice(1)+' (factory)':x).join(', ')};
function menuTabs(v){return [...osd(v).map(t=>({n:t.n,p:t.p,items:t.s.map(i=>({n:i.n,p:i.p,what:i.what,opts:i.r?i.r+'; factory: '+i.o.slice(1):optText(i.o),warn:[i.when?`Only when ${i.when[0]} is ${i.when.slice(1).join(' or ').replace(/ or (?=.* or )/g,', ')}.`:'',i.w].filter(Boolean).join(' '),go:t.n+'>'+i.n}))})),...web(v)]}
