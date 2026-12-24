/* JVC KY-PZ100 menu tree, from the instructions B5A-1715-00, pages 55 to 68. Used by device.js (list) and menu.html (working menu).
   I(name, manual page, what it does, 'A|*B' options (* = factory setting), {w:warning, s:sub-items, a:'text' own screen, 'reset' or 'info'}) */
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const rng=(a,b,d)=>{const r=[];for(let v=a;v<=b;v++)r.push((v===d?'*':'')+(v>0?'+'+v:v));return r.join('|')};
const TX=(n,p,what,w)=>I(n,p,what,'',{a:'text',w});
const ftp=(p,z,last)=>[TX('Alias',p,'The name shown when you choose this server. Up to 31 characters.'),I('Protocol',p,'How the camera talks to the server. FTP is not encrypted. SFTP encrypts over SSH; FTPS and FTPES encrypt over SSL or TLS.'+(z?' ZIXI needs its own server.':''),'*FTP|SFTP|FTPS|FTPES'+(z?'|ZIXI':'')),
 TX('Server',p,'Name or IP address of the FTP server.'),TX('Port',p,'Port number, 1 to 65535. It starts at 21 for FTP and FTPES, 22 for SFTP'+(z?', 990 for FTPS and 2088 for ZIXI.':' and 990 for FTPS.')),last,TX('Username',p,'Login name for the server.'),TX('Password',p,'Password for the server.'),
 I('PASV Mode',p,'Passive transfer. Turn it on when the camera is behind a firewall and the server cannot reach it.','On|*Off',{w:'Not available with SFTP'+(z?' or ZIXI.':'.')})];
const server=()=>[TX('Alias',61,'A name for these settings. It shows in the Server list.'),I('Type',61,'How picture and sound are sent. The receiver must support the same system.','*MPEG2-TS/UDP|MPEG2-TS/RTP|RTSP/RTP|ZIXI|RTMP',{w:'The other settings change with this one. ZIXI needs its own server.'}),
 TX('Destination Address',61,'Host name or IP address that gets the stream.'),TX('Destination URL',61,'The address that starts with rtmp://.'),TX('Destination Port',61,'Port at the destination. It starts at 6504 for MPEG2-TS and 2088 for ZIXI.','With MPEG2-TS/RTP only even numbers work.'),TX('Stream ID',61,'The registered ID of the stream.'),TX('Stream Key',61,'The key that the streaming service gave you.'),TX('Password',62,'Password for the stream.'),
 I('Latency',62,'How much delay is allowed.','Minimum (ZIXI Off)|*Low|Medium|High'),I('Adaptive Bit Rate',62,'Lowers the bit rate by itself when the network slows down. The bit rate you set is the upper limit.','On|*Off',{w:'Only with ZIXI, and with Latency not at Minimum.'}),
 I('SMPTE 2022-1 FEC',62,'Sends extra data, so that lost packets can be repaired.','On|*Off',{w:'The decoder must support SMPTE 2022-1.'}),TX('FEC Matrix',[62,100],'How much extra data the repair uses.','Only when SMPTE 2022-1 FEC is on.')];
const MENU=[
{n:'Camera Function...',p:55,what:'Settings for shooting.',s:[
 I('Image Stabilizer',55,'Steadies the picture.','On|*Off'),
 I('Exposure',55,'Who sets the brightness. Auto: gain, shutter and iris are automatic. Shutter Priority: you set the shutter. Iris Priority: you set the iris. Manual: you set all three.','*Auto|Shutter Priority|Iris Priority|Manual'),
 I('AE Speed',55,'How fast automatic exposure reacts.','Fast|*Middle|Slow'),
 I('AE Level',55,'How bright automatic exposure makes the picture.',rng(-6,6,0)),
 I('Slow Shutter',55,'Uses a slower shutter by itself when the subject is dark, down to 1/8 (1/6 at 50 Hz).','*On|Off',{w:'Only when Exposure is Auto.'}),
 I('AGC Limit',55,'The most gain that automatic gain may use.','*48dB|42dB|36dB|30dB|24dB|21dB|18dB|15dB|12dB|9dB'),
 I('Gain',55,'Electronic boost for dark scenes, set by hand.','48dB|42dB|36dB|30dB|24dB|21dB|18dB|15dB|12dB|9dB|6dB|3dB|*0dB',{w:'Used when Exposure is Manual.'}),
 I('Shutter',55,'Shutter speed. This list is for 60p, 60i and 30p.','1/8|1/15|1/30|*1/60|1/90|1/100|1/125|1/180|1/250|1/350|1/500|1/725|1/1000|1/1500|1/2000|1/3000|1/4000|1/6000|1/10000',{w:'Used when Exposure is Shutter Priority or Manual.'}),
 I('Iris (Wide)',55,'Lens opening as the F-number at the wide end. The real F-number changes with the zoom. CLOSE shuts the iris completely.','F1.6|F2.0|F2.4|F2.8|F3.4|*F4.0|F4.8|F5.6|F6.8|F8.0|F9.6|F11|F14|CLOSE',{w:'Used when Exposure is Iris Priority or Manual.'}),
 I('Night Mode',55,'Makes the camera more sensitive in low light.','On|*Off'),
 I('Defog',55,'Makes a subject in fog look clearer.','High|Middle|Low|*Off'),
 I('Digital Zoom',56,'Off: optical zoom only, 1x to 30x. On: also digital zoom, 30x to 360x.','*Off|On'),
 I('Focus Mode',56,'Automatic or manual focus.','*Auto|Manual'),
 I('AF Speed',56,'How fast auto focus works.','*Fast|Slow'),
 I('Bars',56,'Shows colour bars. A test tone can go with them, see Test Tone.','On|*Off')]},
{n:'Camera Process...',p:56,what:'Settings for the look of the picture.',s:[
 I('Detail',56,'How sharp the outlines look. A higher value is sharper.','Off|'+rng(-5,5,0)),
 I('High Sensitivity',56,'Raises the maximum gain for a bright picture in a dark place.','On|*Off',{w:'More gain can show more noise.'}),
 I('NR',56,'Reduces noise in the picture.','High|*Low|Off'),
 I('WDR',56,'Keeps detail in a scene with strong backlight.','Strong|Natural|Weak|*Off'),
 I('White Balance...',57,'FAW: always automatic. AWB: measured when you press AWB Trigger. 5600K and 3200K: fixed. Manual: you set red and blue.','*FAW|AWB|5600K|3200K|Manual',{s:[
  TX('AWB Paint',57,'Adds or takes away red and blue with AWB, from -32 to +32 each. It starts at 0.'),
  TX('R/B Gain',57,'Red and blue gain, from 0 to 255 each.')]}),
 I('Color Gain',57,'How strong the colours are. Off gives black and white.','Off|'+rng(-4,10,0)),
 I('Color Phase',57,'Shifts the colour tone.',rng(-5,5,0)),
 I('Reset Process Settings',57,'Puts everything in Camera Process back to the factory settings.','',{a:'reset'})]},
{n:'Pan/Tilt...',p:57,what:'Settings for how the camera moves.',s:[
 I('Pan/Tilt Preset Speed',57,'How fast the camera moves to a preset.',Array.from({length:30},(_,i)=>i+1).join('|'),{w:'The manual does not mark a factory setting.'}),
 I('Ramp Curve',57,'How the camera slows down at a preset. Linear: at a fixed rate. Ease: gradually, for a smooth stop.','Linear|*Ease'),
 I('Speed With Zoom',57,'Makes pan and tilt slower when you zoom in.','*On|Off'),
 I('Freeze during Preset',57,'Keeps the last picture on screen until the camera has reached the preset.','On|*Off'),
 I('Pan Right Limit',57,'Set makes the position of this moment the limit to the right. Release removes it.','Set|*Release'),
 I('Pan Left Limit',57,'Set makes the position of this moment the limit to the left. Release removes it.','Set|*Release'),
 I('Tilt Up Limit',58,'Set makes the position of this moment the upper limit. Release removes it.','Set|*Release'),
 I('Tilt Down Limit',58,'Set makes the position of this moment the lower limit. Release removes it.','Set|*Release')]},
{n:'TC/UB...',p:58,what:"Time code and user's bit. You cannot open it while recording.",s:[
 I('TC Generator',58,'Free Run: time code always runs. Rec Run: it runs while you record. Regen: it goes on from the last time code on the card.','Free Run|*Rec Run|Regen'),
 TX('TC Preset',58,'Sets the time code: hours, minutes, seconds and frames.','Not with TC Generator at Regen.'),
 I('UB Mode',58,"What the user's bit holds: the date, the time or your own code.",'Date|Time|*Preset',{s:[TX('Preset',[50,58],"Your own user's bit, digit by digit.",'Only when UB Mode is Preset.')]}),
 I('Drop Frame',58,'Non Drop counts every frame. Drop keeps step with the clock.','Non Drop|*Drop',{w:'Not at 50p, 50i or 25p.'})]},
{n:'A/V Set...',p:59,what:'Settings for picture and sound connections.',s:[
 I('Video Set...',59,'Settings for the picture outputs.','',{s:[
  I('HDMI/SDI Out',59,'Which outputs send a picture.','*HDMI+SDI|SDI|HDMI',{s:[
   I('Resolution',59,'Picture format on HDMI and SDI. This is the list for the 1080p system modes.','1080/60p|1080/50p|1080/60i|1080/50i|1080/30p|1080/25p',{w:'The choices follow System Mode. With HDMI only there is also Auto. The manual does not mark a factory setting.'}),
   I('HDMI Color',59,'Colour format on HDMI.','RGB|*Auto',{w:'Only when HDMI is in use.'}),
   I('HDMI Enhance',59,'Turn it on for a computer monitor.','On|*Off',{w:'Only when HDMI is in use.'}),
   I('HDMI TC',59,'Sends time code over HDMI.','On|*Off',{w:'Turn it off for a device that does not support it.'})]}),
  I('3G-SDI Mapping',59,'How the 3G-SDI signal is built.','*Level A|Level B',{w:'Only for 1080/60p and 1080/50p, and when SDI is in use.'})]}),
 I('Audio Set...',59,'Settings for sound.','',{s:[
  I('Audio',59,'Turns the sound input on.','On|*Off'),
  I('Input Mode',59,'How the plug in AUDIO IN is wired.','*Unbalanced Stereo|Balanced Mono'),
  I('Input Select',59,'What is connected to AUDIO IN. Mic +2.5 V also powers the microphone.','*Line|Mic|Mic +2.5 V'),
  I('Audio Gain',59,'Level of the sound input.','*High|Low'),
  I('Equalizer',59,'Changes the sound: clearer speech, or less low sound.','Speech Enhancement|Low Cut|*Off'),
  I('Test Tone',59,'Sends a 1 kHz tone with the colour bars.','On|*Off')]})]},
{n:'Network...',p:60,what:'Settings for the network.',s:[
 I('Connection Setup...',60,'How the camera connects.','',{s:[
  TX('LAN Wizard',60,'Leads you through the settings of the LAN terminal.'),TX('USB Wizard',60,'Leads you through the settings of an adapter in the USB terminal.'),TX('Load',[60,95],'Loads stored USB settings.'),TX('Store',[60,94],'Saves the USB settings.'),TX('Delete',[60,95],'Deletes stored USB settings.'),
  I('Default Gateway',60,'The terminal that is connected to the router.','*LAN|USB'),
  I('FTP Proxy',60,'For a network that uses an FTP proxy.','',{s:[I('Type',60,'The kind of FTP proxy.','HTTP|*No Proxy'),TX('Server',60,'Name of the proxy server.','Only when Type is HTTP.'),TX('Port',60,'Port of the proxy, 1 to 65535.')]}),
  TX('APN',60,'Access point name of a cellular adapter.','It is stored in the adapter. A wrong name can cost a lot of money.')]}),
 I('Web...',60,'The web page of the camera.','',{s:[I('Web Access',60,'Lets a web browser open the camera.','*On|Off'),TX('Camera Name',60,'Name on the web page, up to 8 characters. It starts as PZ100.'),I('Login Name (Fixed)',60,'The login name is jvc. You cannot change it.','',{a:'info'}),TX('Login Password',60,'Password for the web page, up to 31 characters.','Change it on an RM-LP100 controller at the same time.'),I('Resolution',61,'Size of the live picture on the web page.','*640x360|320x180')]}),
 I('Live Streaming Set...',61,'Settings for streaming.','',{s:[I('Live Streaming',61,'Starts and stops the stream.','On|*Off',{w:'It cannot start without a network, or while a file is sent over FTP.'}),I('Interface',61,'The terminal that sends the stream.','*LAN|USB'),I('Server',61,'Which stored server gets the stream.','*Server1|Server2|Server3|Server4',{w:'You cannot change it while streaming.'}),
  I('Streaming Server',61,'Settings of the four servers.','',{s:[1,2,3,4].map(n=>I('Server'+n,61,'One of four sets of settings.','',{s:server()}))}),
  I('Resolution',62,'Size of the streamed picture. This list is for the 1080 system modes.','*1920x1080|1280x720|640x360'),I('Frame Rate',62,'Frame rate of the stream. This list is for 1080/60 at 1920x1080.','60p|60i|30p',{w:'The manual does not mark a factory setting.'}),TX('Bit Rate',[62,98],'Data rate of the stream. The table is on page 98.')]}),
 I('Clip Server...',63,'FTP servers for sending recordings.','',{s:[1,2,3,4].map(n=>I('Clip-FTP'+n,63,'One of four servers.','',{s:ftp(63,1,TX('Dir. Path',63,'The folder that gets the recordings.'))}))}),
 I('Metadata Server...',64,'FTP servers with metadata to import.','',{s:[1,2,3,4].map(n=>I('Meta-FTP'+n,64,'One of four servers.','',{s:ftp(64,0,TX('File Path',64,'Path of the metadata file.'))}))}),
 TX('Import Metadata',64,'Gets metadata from the FTP server.'),
 I('Reset Network Settings',64,'Puts everything in the Network menu back to the factory settings.','',{a:'reset'})]},
{n:'System...',p:65,what:'Settings for recording, the display, the lamp and the camera itself.',s:[
 I('System Mode',65,'Resolution and frame rate of the camera.','1080/60|1080/50|720/60|720/50',{w:'Not while recording or streaming. The manual does not mark a factory setting.'}),
 I('Record Set...',[65,67],'Settings for recording.','',{s:[
  I('Frame Rate',67,'Frame rate of the recording. The choices follow System Mode; until you pick one, this list is for 1080/60.','60p|*60i|30p'),
  I('Bit Rate',67,'Data rate of the recording. The choices follow System Mode and Frame Rate; this is the list for 60i.','50M|*35M|18M|5M'),
  I('Loop Rec',[51,68],'Keeps recording by erasing the oldest part.','On|*Off',{w:'You cannot change it while recording.'}),
  I('4GB File Spanning(SDXC)',68,'On starts a new file at 4 GB or 30 minutes. Off waits until 64 GB or 4 hours.','*On|Off',{w:'Only for microSDXC cards. Leave it on for a microSDHC card.'}),
  I('LPCM',68,'How sound is recorded.','Dual Mono|*Stereo'),
  I('Time Stamp',68,'Records the date and time in the picture.','On|*Off'),
  I('Clip Set',68,'Names of the recordings.','',{s:[TX('Clip Name Prefix',68,'First four characters of the clip name. It starts with the last three digits of the serial number and G.'),TX('Reset Clip Number',68,'Starts numbering at 0001, or at the lowest free number.')]}),
  TX('Clear Planning Metadata',68,'Erases the planning metadata.')]}),
 I('Media',65,'Prepares and repairs the microSD card.','',{s:[TX('Format Media',[28,65],'Erases the card and prepares it for the camera.','Everything on the card is deleted.'),TX('Restore Media',[28,65],'Repairs the card.')]}),
 I('Information Display',65,'Shows status, card and time code over the picture.','*On|Off',{s:[
  I('Output',65,'Where this information shows: everywhere, on the video outputs and the stream, or on the web page.','All|Video/Live Streaming|*Web'),I('Zoom',65,'Shows the zoom as a number or a bar.','Number|*Bar'),I('TC/UB',65,"Shows time code or user's bit.",'UB|*TC')]}),
 I('Date Style',65,'Order of day, month and year. The E model starts at DMY1.','DMY2|DMY1|MDY1|*MDY2|YMD'),
 I('Time Style',66,'24 or 12 hours. The E model starts at 24hour.','24hour|*12hour'),
 I('IR ID',66,'The camera number that the remote control must have.','CAM3|CAM2|*CAM1'),
 I('Tally Lamp',66,'When the tally lamp lights up. External: when another device controls it.','*External|Rec/Live Streaming|Live Streaming|Rec|Off',{s:[I('Brightness',66,'Brightness of the tally lamp.','*High|Middle|Low')]}),
 I('Language',66,'Language of the menu. The E model also has German, Italian, Russian, Turkish and Chinese.','*English|Français|Español'),
 I('Reset All',66,'Puts all menu settings back, except date, time and time zone.','',{a:'reset',w:'Not while recording or streaming.'}),
 TX('Date/Time',66,'Sets the clock.'),TX('Time Zone',66,'Difference from UTC, in steps of 30 minutes. It starts at UTC-05:00 on the U model and UTC on the E model.'),
 I('Install Position',67,'Hanging turns the picture over, for a camera on the ceiling.','*Desktop|Hanging'),
 I('System Information',67,'Facts about the camera.','',{s:[I('Version',67,'Firmware version.','',{a:'info'}),I('DIP SW',67,'Shows how the DIP switches on the underside are set.','',{a:'info'}),I('Open Source License',67,'Licences of the open source software.','',{a:'info'})]})]}
];
const optText=o=>{const l=o.split('|'),c=l.map(x=>x.replace('*','')),f=l.find(x=>x[0]=='*'),num=c.filter(x=>/^[-+]?\d+$/.test(x));if(num.length>8){const r=c.filter(x=>!num.includes(x));return [...r,num[0]+' to '+num.at(-1)].join(', ')+(f?'; factory: '+f.slice(1):'')}return l.map(x=>x[0]=='*'?x.slice(1)+' (factory)':x).join(', ')};
const bare=n=>n.replace(/\.\.\.$/,'');
const W=(n,p,what,o='',w='')=>({n,p,what,opts:o,warn:w});
const web=[
{n:'Web: camera control',p:36,what:'Live View on the web page of the camera.',items:[
 W('Live View / Settings',36,'Switches between the live picture and the settings.'),W('Pan/Tilt buttons',36,'The arrows move the camera. The round button in the middle goes back to the start position.'),W('Pan/Tilt speed',36,'On makes pan and tilt slower as you zoom in. The bar sets the speed.','On, Off'),W('Zoom',36,'Zooms in and out.'),W('AF/MF',36,'Automatic or manual focus.','Auto, Manual'),W('Focus',36,'Focuses by hand. Only in manual focus.'),W('One-Press AF',36,'Focuses once automatically. Only in manual focus.'),
 W('Preset number',[36,39],'Type the number of the preset. Presets 1 to 10 also keep most picture settings; 11 to 100 keep only the main ones.','1 to 100'),W('Store, Move, Delete',[36,39],'Stores the position under the number, goes to it, or deletes it. Store and Delete ask first.'),W('Preset speed',36,'Pan and tilt speed on the way to a preset.'),
 W('Live streaming',36,'Starts and stops the stream.','On, Off','The live picture on the web page stops while you stream.'),W('Video',36,'Off turns the camera to the rear and down and stops the picture. On goes back.','On, Off'),W('Record',36,'Starts and stops recording.')]},
{n:'Web: picture',p:37,what:'Picture controls next to the live picture.',items:[
 W('Exposure',36,'Who sets the brightness: the camera, or you with the shutter, the iris or all of them.','Auto, Shutter, Iris, Manual'),W('AE Level',37,'Makes the automatic exposure brighter or darker. Not with Manual.'),W('Iris',37,'Up opens the iris, down closes it. Only with Manual or Iris.'),W('Gain',37,'Up raises the gain, down lowers it. Only with Manual.'),W('Shutter',37,'Up makes the shutter faster, down slower. Only with Manual or Shutter.'),
 W('White Balance',37,'Always automatic, measured, fixed, or by hand.','FAW, AWB, 3200K, 5600K, Manual'),W('AWB Trigger',37,'Measures the white balance. Only with AWB.'),W('R/B Gain',37,'Up and down change red, left and right change blue. Only with AWB (-32 to +32) or Manual (0 to 255).'),W('Menu tab',37,'Works the menu of the camera from the web page. SUB 1 to SUB 3 do what the bottom line of the menu shows.')]}];
/* flat list: every setting once, with its path */
function menuTabs(){return [...MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){const go=[...path,bare(i.n)].join('>');if(/Server[234]$|FTP[234]$/.test(i.n)&&i.s)continue;out.push({n:bare(i.n),at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:i.o?optText(i.o):'',go});if(i.s)walk(i.s,[...path,bare(i.n)])}};walk(t.s,[bare(t.n)]);return {n:bare(t.n),what:t.what,p:t.p,items:out}}),...web]}
