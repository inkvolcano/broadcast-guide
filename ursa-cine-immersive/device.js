/* Blackmagic URSA Cine Immersive and Immersive 100G. Page numbers: Camera Guide, October 2025.
   ref = the source of a text that the Camera Guide does not have: the maker's specifications page, or the URSA Cine manual for the controls both cameras share. */
{
let hinge;
const F="Barlow Semi Condensed,Arial",WH='#f3f6f7',BL='#10233f',SPEC='https://www.blackmagicdesign.com/products/blackmagicursacineimmersive/techspecs',CM='https://documents.blackmagicdesign.com/UserManuals/BlackmagicURSACineManual.pdf';
const ts={t:'Source:',n:'specifications page',s:'specifications',u:SPEC},cm=p=>({t:'Same control on the URSA Cine, explained in its manual:',n:'page '+p,s:'URSA Cine manual p. '+p,u:CM+'#page='+p});
const side=(g,x,w,h,rows)=>{g.fillStyle=BL;g.fillRect(x,8,w,h-16);g.textAlign='left';rows.forEach(([a,b],i)=>{const y=8+i*(h-16)/3;if(i){g.fillStyle='#05080d';g.fillRect(x,y-2,w,4)}g.fillStyle='#8fa2bb';g.font=`600 20px ${F}`;g.fillText(a,x+16,y+34);g.fillStyle=WH;g.font=`600 52px ${F}`;g.fillText(b,x+16,y+90)})};
/* status screen as in the maker's side picture */
const status=(g,w,h)=>{g.fillStyle='#05070b';g.fillRect(0,0,w,h);side(g,6,216,h,[['FPS','90'],['SHUTTER','180°'],['IRIS','']]);side(g,w-222,216,h,[['ISO','800'],['WB','5600K'],['TINT','-10']]);g.textAlign='center';g.fillStyle=WH;g.font=`600 98px ${F}`;g.fillText('00:04:21:06',w/2,108);g.font=`600 27px ${F}`;g.fillStyle='#2fbf4a';g.fillRect(w/2-120,158,48,26);g.fillStyle=WH;g.fillText('12.4v',w/2,182);[['LUT','#3aa0f0',-150],['O/S','#2f3a49',0],['EXT',WH,150]].forEach(([t,c,x])=>{g.fillStyle=c;g.fillText(t,w/2+x,250)});g.strokeStyle='#e0101c';g.lineWidth=6;g.beginPath();g.arc(w/2-180,325,28,0,7);g.stroke();g.fillStyle='#e0101c';g.beginPath();g.arc(w/2-180,325,17,0,7);g.fill();g.fillStyle=WH;g.font=`600 24px ${F}`;g.fillText('1  A001',w/2+20,310);g.fillStyle='#e0101c';g.fillRect(w/2-50,320,140,12);g.fillStyle=WH;g.fillText('1:12:26',w/2+20,362)};
/* touchscreen as on page 10: one eye in a circle, with the overlay */
const lcd=(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);const c=w/2,m=h/2,r=h*.495,T=(t,x,y,s=20,k=WH,al='left')=>{g.font=`600 ${s}px Barlow,Arial`;g.fillStyle=k;g.textAlign=al;g.fillText(t,x,y)};
 g.save();g.beginPath();g.arc(c,m,r,0,7);g.clip();const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1d3566');q.addColorStop(.42,'#6d8cb4');q.addColorStop(.5,'#e9c9a0');q.addColorStop(.515,'#5e4a3c');q.addColorStop(1,'#33271f');g.fillStyle=q;g.fillRect(0,0,w,h);const s=g.createRadialGradient(c+20,m-55,4,c+20,m-55,120);s.addColorStop(0,'#fff');s.addColorStop(.2,'#fff3cf');s.addColorStop(1,'#fff0');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#2b3a55';g.beginPath();g.moveTo(c-r,m+4);[[-.7,-22],[-.5,-8],[-.3,-26],[-.1,-6],[.2,-14],[.5,-4],[.8,-18],[1,4]].forEach(([a,b])=>g.lineTo(c+a*r,m+b));g.fill();g.restore();
 g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(c,m,r,0,7);g.stroke();g.beginPath();g.moveTo(c,m-r);g.lineTo(c,m+r);g.moveTo(c-r,m);g.lineTo(c+r,m);const a=r*.54,b=r*.4,d=r*.27,e=r*.54;g.rect(c-a,m-b,2*a,2*b);g.moveTo(c-a,m-b);g.lineTo(c-d,m-e);g.lineTo(c+d,m-e);g.lineTo(c+a,m-b);g.moveTo(c-a,m+b);g.lineTo(c-d,m+e);g.lineTo(c+d,m+e);g.lineTo(c+a,m+b);g.stroke();
 g.strokeRect(20,16,36,28);[['FPS','90',86],['SHUTTER','270°',154],['IRIS','f4.5',240],['ISO','800',638],['WB','5600K',708],['TINT','10',792]].forEach(([A,B,x])=>{T(A,x,24,13);T(B,x,45,19)});g.fillStyle='#fff';g.fillRect(846,19,36,22);g.fillRect(883,26,4,8);[[912,20,20],[912,30,8],[912,40,14]].forEach(([x,y,o])=>{g.fillRect(x-4,y-1,32,2);g.beginPath();g.arc(x+o,y,3.5,0,7);g.fill()});
 for(const [y,f] of [[154,0],[238,0],[322,1]]){g.fillStyle=f?'#3aa0ff':'#101214';g.strokeStyle='#3b3f42';g.beginPath();g.rect(20,y,52,52);g.fill();if(!f)g.stroke()}T('L',37,187,17,'#aaa','center');g.fillStyle='#fff';g.beginPath();g.arc(56,180,11,0,7);g.fill();T('R',56,187,17,'#000','center');g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(50,259,9,0,7);g.moveTo(43,266);g.lineTo(32,278);g.moveTo(76,348);g.arc(46,348,15,0,7);g.stroke();g.beginPath();g.arc(46,348,15,0,7);g.moveTo(46,328);g.lineTo(46,338);g.moveTo(46,358);g.lineTo(46,368);g.moveTo(26,348);g.lineTo(36,348);g.moveTo(56,348);g.lineTo(66,348);g.stroke();
 const H=[2,6,16,32,42,30,22,18,24,16,12,9,7,6,5,4,4,3,3,2];H.forEach((v,i)=>{g.fillStyle=['#6d7dd0','#c06a6a','#79b07a'][i%3];g.fillRect(22+i*6,522-v,6,v)});g.strokeStyle='#777';g.strokeRect(150,468,10,54);g.strokeStyle='#fff';g.beginPath();g.arc(196,496,19,0,7);g.stroke();g.fillStyle='#d0101a';g.beginPath();g.arc(196,496,14,0,7);g.fill();T('1  A001',706,470,14);g.fillStyle='#3aa0ff';g.fillRect(706,476,60,5);T('01:12:26',706,502,18);T('00:00:00:00',786,522,28)};
function build(k,id){const A=CINE.body(k,{model:id,mounts:[],status,lcd,assist:lcd});hinge=A.hinge;CINE.handle(k,A,1);CINE.base(k,A)}

const G='The Camera Guide of this camera shows this control but does not explain it.',
 ph='Plug the microphone in before you switch this on, and switch it off before you unplug. 48V can damage equipment that does not expect it.',
 PREV=[['Press once','Start of this clip'],['Press twice','Start of the previous clip'],['Hold','Play backwards at 2x. Then press twice for 4x, three times for 8x, four times for 16x']],NEXT=[['Press once','To the end of the clip'],['Hold','Play forward at 2x. Then press twice for 4x, three times for 8x, four times for 16x']];
const S0=['imm'],S1=['imm100'];
const C=[
 {id:'nd',g:'fwd',n:'ND filter buttons',label:'− +',what:'Put an ND filter in front of the sensors, to cut light.',use:'This is the most common way to control exposure on this camera, because the iris is fixed.',pos:[['Clear','No filter'],['2, 4, 6 and 8 stops','Each stop halves the light']],go:'nd',k:'neutral density sunlight exposure',p:[21,22]},
 {id:'power',g:'fwd',n:'Power switch',label:'OFF / ON',what:'Turns the camera on and off.',p:8},
 {id:'led',g:'fwd',n:'Status light',what:'Shows the state of the camera and tally.',pos:[['White','On, standby'],['Red','Recording'],['Slow red flash','Little space left'],['Fast red flash','Dropped frames'],['Green','Playback'],['Red and green flash','Low battery']],k:'tally lamp',ref:cm(144)},
 {id:'wheel',g:'fwd',n:'Settings wheel',what:'Changes the volume. The switch next to it decides which.',pos:[['Up','Louder'],['Down','Softer']],use:'On the URSA Cine it can also change the iris. The iris of this camera is fixed.',k:'volume headphone speaker',ref:cm(69)},
 {id:'wheelsel',g:'fwd',n:'Settings switch',label:'H PHONE / MONITOR / IRIS',what:'Chooses what the settings wheel changes.',pos:[['H PHONE','Headphone volume'],['MONITOR','Volume of the built-in speaker'],['IRIS','No use is documented for this camera, because its iris is fixed']],ref:cm(69)},
 {id:'menuwheel',g:'fwd',n:'Menu wheel',label:'MENU',what:'Works the on-screen display in a viewfinder without touching the screen.',pos:[['Press','Open the menu, or confirm'],['Turn','Move to a setting or change it']],k:'jog dial evf',ref:cm(69)},
 {id:'back',g:'fwd',n:'Back button',label:'BACK',what:'Cancels, goes up one menu level, or closes the menu.',ref:cm(69)},
 {id:'fwdlock',g:'fwd',n:'Lock for the forward panel',label:'LOCK',what:'Locks the controls on this panel so they are not changed by accident.',pos:[['Down','Locked'],['Up','Unlocked']],ref:cm(70)},
 {id:'iso',g:'fwd',n:'ISO / gain switch',label:'ISO / GAIN',what:'Changes sensitivity one step at a time. The switch springs back to the middle.',pos:[['Up','Higher'],['Down','Lower']],spec:[['Range','ISO 200 to 3200, best at 800']],go:'iso',p:20,ref:cm(70)},
 {id:'shutter',g:'fwd',n:'Shutter switch',label:'SHUTTER',what:'Changes the shutter one step at a time.',pos:[['Up','Next higher preset'],['Down','Next lower preset']],spec:[['Range','11.2 to 360 degrees']],use:'Use 270 degrees with 60 Hz lights and 324 degrees with 50 Hz lights to avoid flicker at 90 frames per second.',go:'shutter',k:'flicker',p:[19,20],ref:cm(70)},
 {id:'wbsw',g:'fwd',n:'White balance switch',label:'WHITE BAL',what:'Changes color temperature in steps of 50K.',pos:[['Up','Higher'],['Down','Lower']],k:'color temperature',ref:cm(70)},
 {id:'f1',g:'fwd',n:'Function button 1',label:'F1',what:'A button you can give your own job.',use:G,ref:ts},
 {id:'f2',g:'fwd',n:'Function button 2',label:'F2',what:'A button you can give your own job.',use:G,ref:ts},
 {id:'hfr',g:'fwd',n:'High frame rate button',label:'HFR',what:'Switches between the project frame rate and your off speed frame rate.',go:'off',k:'slow motion',ref:cm(70)},
 {id:'fwdmenu',g:'fwd',n:'Menu button',label:'MENU',what:'Opens the settings on the touchscreen when the screen is folded back against the camera.',ref:cm(71)},
 {id:'recfwd',g:'fwd',n:'Record button, forward panel',label:'REC',what:'Starts recording. Press again to stop.',use:'It also leaves playback, so the camera is ready to record.',k:'start stop',p:[24,25]},

 {id:'speaker',g:'ergo',n:'Monitor speaker',what:'Plays the sound near your ear when the camera is on your shoulder.',ref:cm(71)},
 {id:'chsel',g:'ergo',n:'Monitor channel switch',label:'CH1/2, CH3/4',what:'Chooses which pair of audio channels you hear.',ref:cm(71)},
 {id:'ergolock',g:'ergo',n:'Lock for the screen panel',label:'LOCK',what:'Locks the buttons on the outside of the screen.',ref:cm(72)},
 {id:'status',g:'ergo',n:'Status screen',what:'Shows the most important values without opening the screen, such as timecode, frame rate, shutter, ISO, white balance, tint and storage.',k:'display',ref:cm(72)},
 {id:'reset',g:'ergo',n:'Reset button',label:'RESET',what:'Sets the timecode to 00:00:00:00 while you are editing the preset timecode.',go:'tc',ref:cm(74)},
 {id:'hold',g:'ergo',n:'Hold button',label:'HOLD',what:'Freezes the timecode on the display so you can write it down. The real timecode keeps running.',ref:cm(74)},
 {id:'tc',g:'ergo',n:'Timecode button',label:'TC',what:'Switches the display between timecode and clip duration.',go:'tc',ref:cm(74)},
 {id:'brgt',g:'ergo',n:'Bright button',label:'BRGT',what:'Changes the brightness of the status screen and the button lights.',ref:cm(75)},
 {id:'still',g:'ergo',n:'Still button',label:'STILL',what:'Takes one RAW still.',k:'photo grab',ref:cm(75)},
 {id:'iris',g:'ergo',n:'Iris button',label:'IRIS',what:'On this camera the maker calls this an assignable function button. The iris itself is fixed.',use:G,ref:ts},
 {id:'focus',g:'ergo',n:'Focus button',label:'FOCUS',what:'On this camera the maker calls this an assignable function button.',use:G,ref:ts},
 {id:'pgm',g:'ergo',n:'Program button',label:'PGM',what:'The Camera Guide shows this button but does not explain it, and the maker\'s drawing has no name for it.',use:'On the URSA Cine 12K LF it shows the program picture from a switcher.',k:'return video',ref:cm(76)},
 {id:'prevb',g:'ergo',n:'Reverse skip button',label:'|◀',what:'Skips back between clips in playback.',pos:PREV,p:25},
 {id:'play',g:'ergo',n:'Play button',label:'▶',what:'Plays the last clip you recorded.',use:'Press a record button to leave playback.',p:25},
 {id:'nextb',g:'ergo',n:'Forward skip button',label:'▶|',what:'Skips forward between clips in playback.',pos:NEXT,p:25},

 {id:'lcd',g:'in',n:'Fold-out touchscreen',what:'The main screen, for the camera operator. It shows one eye at a time, with the picture cut to 180 degrees.',use:'Fold it back flat with the picture outside, or turn it forward to see yourself.',spec:[['Size','5 inch, 1920 x 1080']],go:'eye',k:'monitor display',p:[10,11]},
 {id:'xlr1',g:'in',n:'XLR 1 input type',label:'MIC / LINE / AES',what:'Tells the camera what is plugged into XLR input 1.',pos:[['MIC','Microphone'],['LINE','Mixer or other line level device'],['AES','Digital audio']],ref:cm(76)},
 {id:'xlr2',g:'in',n:'XLR 2 input type',label:'MIC / LINE / AES',what:'Tells the camera what is plugged into XLR input 2.',pos:[['MIC','Microphone'],['LINE','Mixer or other line level device'],['AES','Digital audio']],ref:cm(76)},
 {id:'ph1',g:'in',n:'XLR 1 phantom power',label:'OFF / 48V',what:'Feeds 48V to a microphone on XLR 1.',warn:ph,ref:cm(77)},
 {id:'ph2',g:'in',n:'XLR 2 phantom power',label:'OFF / 48V',what:'Feeds 48V to a microphone on XLR 2.',warn:ph,ref:cm(77)},
 {id:'infocus',g:'in',n:'Focus button',label:'FOCUS',what:'The Camera Guide shows this button but does not explain it.',use:'On the URSA Cine it starts auto focus with a lens the camera can focus. This guide does not say if the fixed lenses have a focus control.',ref:cm(77)},
 {id:'peak',g:'in',n:'Focus assist button',label:'PEAK',what:'Turns focus peaking on or off, so you see what is sharp. It is not recorded.',ref:cm(77)},
 {id:'instill',g:'in',n:'Still button',label:'STILL',what:'Takes one RAW still.',ref:cm(77)},
 {id:'menubtn',g:'in',n:'Menu button',label:'MENU',what:'Opens the settings on the touchscreen.',ref:cm(77)},
 {id:'inrec',g:'in',n:'Record button, inside',label:'REC',what:'Starts recording. Press again to stop.',p:24},
 {id:'inprev',g:'in',n:'Reverse skip button',label:'|◀',what:'Skips back between clips in playback.',pos:PREV,p:25},
 {id:'inplay',g:'in',n:'Play button',label:'▶',what:'Plays the last clip you recorded.',use:'Press a record button to leave playback.',p:25},
 {id:'innext',g:'in',n:'Forward skip button',label:'▶|',what:'Skips forward between clips in playback.',pos:NEXT,p:25},
 {id:'module',g:'in',n:'Blackmagic Media Module',what:'The removable storage of the camera, formatted and ready to use.',use:'Put it in a Blackmagic Media Dock to copy clips without the camera. The dock takes up to three modules.',spec:[['Supplied','8 TB. The "Body" kits come without it']],k:'card ssd m.2 storage',p:[7,26,27],ref:ts},
 {id:'modlatch',g:'in',n:'Media module latch',what:'Releases the handle of the media module.',ref:cm(44)},

 {id:'lenses',g:'front',n:'Stereo lenses',what:'Two fisheye lenses, one for each eye, each with its own 58 megapixel sensor. They are fixed to the camera.',use:'The touchscreens show 180 degrees. The SDI outputs show the full 210 degrees.',spec:[['Field of view','210 degrees each'],['Distance between centers','64 mm'],['Iris','Fixed, about f4.5'],['Picture','8160 x 7200 for each eye']],k:'fisheye 180 vr immersive aperture iris',p:[6,10]},
 {id:'mic',g:'front',n:'Stereo microphones',what:'The built-in stereo microphone.',k:'audio',ref:ts},

 {id:'assist',g:'right',n:'Assist touchscreen',what:'Lets another crew member watch the picture without blocking the view of the operator. It has the same picture, settings and record button.',warn:'The lenses see very wide. Take care that the person using this screen is not in the picture.',spec:[['Size','5 inch, 1920 x 1080']],go:'overlay',p:[10,11]},
 {id:'alock',g:'right',n:'Assist lock',label:'LOCK',what:'Locks the whole assist station: buttons, knobs and touchscreen.',ref:cm(78)},
 {id:'ch13',g:'right',n:'Audio knob, channel 1 or 3',label:'CH1/3',what:'Sets the level of channel 1 or 3. First choose the pair with the CH buttons.',pos:[['Clockwise','Louder'],['Counterclockwise','Softer']],k:'gain volume',ref:cm(78)},
 {id:'ch24',g:'right',n:'Audio knob, channel 2 or 4',label:'CH2/4',what:'Sets the level of channel 2 or 4. First choose the pair with the CH buttons.',pos:[['Clockwise','Louder'],['Counterclockwise','Softer']],k:'gain volume',ref:cm(78)},
 {id:'ch12',g:'right',n:'Channels 1 and 2 button',label:'CH1/2',what:'Makes the knobs work on channels 1 and 2.',ref:cm(78)},
 {id:'ch34',g:'right',n:'Channels 3 and 4 button',label:'CH3/4',what:'Makes the knobs work on channels 3 and 4.',ref:cm(78)},
 {id:'disp',g:'right',n:'Display button',label:'DISP',what:'Changes what the assist screen shows.',ref:cm(79)},
 {id:'lens',g:'right',n:'Lens button',label:'LENS',what:'The Camera Guide shows this button but does not explain it. The maker lists it as a screen mode button.',use:'On the URSA Cine it opens a page with iris and focus scales.',ref:cm(79)},
 {id:'slate',g:'right',n:'Slate button',label:'SLATE',what:'Opens or closes the slate, for reel, scene, take and other clip data.',k:'metadata',ref:cm(79)},
 {id:'aud',g:'right',n:'Audio button',label:'AUD',what:'Opens the audio settings.',ref:cm(79)},
 {id:'strm',g:'right',n:'Stream button',label:'STRM',what:'Opens the streaming page.',k:'live',ref:cm(79)},
 {id:'dots',m:S0,g:'right',n:'Menu button, assist side',label:'•••',what:'Opens and closes the menu.',ref:cm(80)},
 {id:'arec',g:'right',n:'Record button, assist side',label:'REC',what:'Starts recording. Press again to stop.',p:24},
 {id:'rs',g:'right',n:'RS connector',label:'RS',what:'Starts and stops recording from a remote control, and can power an accessory.',spec:[['Connector','3-pin Fischer']],warn:'It gives no power when the camera itself runs on 12 to 18V.',k:'fischer trigger remote',p:7,ref:ts},
 {id:'hook',g:'right',n:'Pin on the upper edge',what:'The maker\'s drawing shows this pin without a name. On the URSA Cine it holds the end of a tape measure.',ref:cm(14)},

 {id:'sdia',g:'rear',off:'batt',n:'12G-SDI output A',label:'12G SDI OUT A',what:'Video for a monitor or recorder. It shows one eye, with the full 210 degrees of the lens.',use:'At 90 frames per second the output runs at 30p.',spec:[['Connector','BNC, 1.5G to 12G-SDI'],['Formats','2160p up to 60, 1080p, 1080i']],k:'video out',p:[10,18],ref:ts},
 {id:'sdib',g:'rear',n:'12G-SDI output B',label:'12G SDI OUT B',what:'A second video output. All outputs show the same eye.',use:'At 90 frames per second the output runs at 30p.',spec:[['Connector','BNC, 1.5G to 12G-SDI']],p:[10,18],ref:ts},
 {id:'refin',g:'rear',n:'Reference and timecode input',label:'REF IN / TC IN',what:'Takes timecode from a generator, or a reference signal. The camera locks to timecode by itself when the frame rate matches.',use:'EXT appears on the screens when timecode is locked. After you unplug it, the camera runs on and shows INT.',spec:[['Connector','BNC'],['Reference','Tri-sync or black burst']],warn:'At 90 frames per second the camera uses 30 fps timecode. Set the generator and audio recorder to 30.',go:'tc',k:'genlock sync',p:[17,18],ref:ts},
 {id:'eth',m:S0,g:'rear',n:'10G Ethernet port',label:'10G',what:'Copies clips to a computer or network. The camera shows up like a network drive.',use:'The camera gets its address from the network by itself. File sharing is off from the factory, so turn it on first with Blackmagic Camera Setup.',spec:[['Speed','10G']],go:'smb',k:'network lan copy',p:[26,27]},
 {id:'eth',m:S1,g:'rear',n:'100G Ethernet port',label:'100G',what:'Sends and receives live SMPTE-2110 IP video, and can be used for file sharing, cloud uploads, camera control and streaming.',spec:[['Connector','QSFP28, 100G']],k:'network 2110 ip qsfp live',ref:ts},
 {id:'pwrin',m:S0,g:'rear',n:'Power input',label:'12V / 24V',what:'For the supplied 24V adapter. Line up the red dots and push until it locks. Pull the metal sleeve back to remove it.',use:'With both connected, the camera uses the adapter first and changes to the battery without a break.',spec:[['Connector','8-pin, Lemo style'],['Best range','24 to 34V']],warn:'On 12 to 18V, the RS connector and the 2-pin accessory connector give no power.',k:'adapter mains lemo',p:7},
 {id:'pwrin',m:S1,g:'rear',n:'Power input',label:'24V',what:'For the supplied 24V adapter.',spec:[['Connector','8-pin, Lemo compatible'],['Voltage','24V'],['Adapter','24V, 250 W']],k:'adapter mains lemo',ref:ts},
 {id:'phones',g:'rear',n:'Headphone jack',what:'For listening with headphones.',spec:[['Connector','3.5 mm jack']],ref:ts},
 {id:'usbrear',g:'rear',n:'Rear USB port',label:'USB',what:'For camera accessories, such as the Blackmagic Focus Demand and Zoom Demand.',use:'The specifications page does not describe this port by itself. The use comes from the URSA Cine manual.',spec:[['Connector','USB-C']],ref:cm(16)},
 {id:'molex',g:'rear',off:'batt',n:'Battery plate connector',what:'The connector behind the battery plate.',spec:[['Connector','Molex']],ref:ts},
 {id:'batt',g:'rear',x:'batt',n:'B-mount battery plate',what:'Holds a 24V B-mount battery.',use:'V-Lock and Gold Mount plates for 24V, and Gold Mount Plus plates for 26V batteries of other makers, can be used in its place.',spec:[['Best range','24 to 34V'],['Accessory output','2-pin, 12V regulated']],k:'v-lock gold',p:7,ref:ts},

 {id:'xlrin',g:'top',n:'XLR audio inputs',label:'AUDIO IN 1, AUDIO IN 2',what:'Two inputs for microphones or wireless receivers. A boom would be in the picture, so the guide advises hidden microphones.',spec:[['Connector','XLR, for microphone, line or AES'],['Phantom power','Yes']],k:'microphone sound lavalier',p:17,ref:ts},
 {id:'usbtop1',g:'top',n:'Top USB port, rear',label:'USB',what:'Connects to a computer with Blackmagic Camera Setup, for settings and software updates.',use:'This is the port closest to the battery.',spec:[['Connector','USB-C']],go:'smb',k:'firmware',p:26,ref:ts},
 {id:'usbtop2',g:'top',n:'Top USB port, front',label:'USB',what:'For a monitor over USB-C, such as the URSA Cine EVF, a PYXIS Monitor or a DisplayPort monitor. The rear port can do this too.',spec:[['Connector','USB-C']],k:'evf viewfinder',ref:ts},
 {id:'topmount',off:'handle',g:'top',n:'Top mounting points',what:'Seven threaded holes for the top handle and accessories.',spec:[['Threads','Four 3/8 inch and three 1/4 inch']],ref:ts},
 {id:'wifi',off:'ant',g:'top',n:'Antenna sockets',what:'For the two supplied WiFi antennas.',ref:ts},
 {id:'ant',x:'ant',g:'top',n:'WiFi antennas',what:'The two supplied antennas.',ref:ts},
 {id:'undermount',off:'base',g:'top',n:'Underside mounting points',what:'Nine threaded holes for the baseplate, a rig or a tripod plate.',spec:[['Threads','Five 3/8 inch and four 1/4 inch']],ref:ts},

 {id:'handle',x:'handle',g:'acc',n:'Top handle',what:'Screws onto the top mounting points. It is in the box, except with the "Body" kits.',ref:ts},
 {id:'basepad',x:'base',g:'acc',n:'Baseplate 19, shoulder pad',what:'Sits under the camera, with a pad for your shoulder. It fits on a quick release dovetail plate.',ref:ts},
 {id:'baserods',x:'base',g:'acc',n:'Baseplate 19, rod holes',what:'Hold rods for accessories.',spec:[['Upper holes','15 mm lightweight rods'],['Lower holes','19 mm studio rods']],ref:ts},
 {id:'baseros',x:'base',g:'acc',n:'Baseplate 19, rosettes',what:'Toothed mounts on both sides for grips and other accessories.',ref:ts},
 {id:'baselever',x:'base',g:'acc',n:'Baseplate clamp lever',label:'LOCK / SLIDE / RELEASE',what:'Fixes the camera on the dovetail plate.',pos:[['LOCK','Fixed to the tripod'],['SLIDE','Moves forwards and backwards for balance'],['RELEASE','Opens fully, so you can lift the camera off']],warn:'Hold the camera firmly before you go to RELEASE.',ref:cm(184)}
];
const tasks=[
 {n:'Set the camera up for Apple Vision Pro',say:'apple immersive video, 90 fps, vision pro instellen',steps:['Tap the icon with the sliders in the top right corner of a touchscreen.','On the first record page, choose 12:1 or Q3.','On the second record page, set the project frame rate to 90.'],go:'codec',p:[8,9]},
 {n:'Switch between the left and right eye',say:'left eye, right eye, linker oog, rechter oog',steps:['Tap the L R button on the left side of either touchscreen.','All outputs change with it.'],c:['lcd','assist'],go:'eye',p:10},
 {n:'Show the framing overlay',say:'guides, frame lines, kader',steps:['Tap the overlay button on the left side of the touchscreen.','Keep the action inside the inner marks.'],c:['lcd'],go:'overlay',p:[11,13]},
 {n:'Avoid flicker from lights',say:'flickering, banding, knipperen, 50hz, 60hz',steps:['Tap the shutter value at the top of the screen.','At 90 frames per second, use 270 degrees with 60 Hz lights and 324 degrees with 50 Hz lights.','To type a value, double tap the shutter value at the bottom left.'],c:['shutter'],go:'shutter',p:[19,20]},
 {n:'Record slow motion',say:'off speed, vertraagd, slowmo',steps:['Set a lower project frame rate, such as 30 or 60.','Tap the frames per second value and turn on off speed frame rate.','Set the sensor frame rate to 90.'],go:'off',p:22},
 {n:'Sync timecode with an audio recorder',say:'external timecode, tijdcode, tentacle',steps:['Connect the timecode generator to the timecode input at the rear with a BNC cable.','If the project runs at 90, set the generator and the recorder to 30 fps.','Check that EXT appears next to the timecode on the screens.'],c:['refin'],go:'tc',p:[17,18]},
 {n:'Play back the last clip',say:'review, terugkijken, playback',steps:['Press play behind the fold-out screen.','Use the skip buttons to go to other clips.','Press record once to leave playback.'],c:['inplay','inprev','innext'],p:25},
 {n:'Copy clips over the network',say:'file sharing, smb, offload, ethernet, kopieren',m:S0,steps:['Connect the camera to the network with an Ethernet cable, and to a computer over USB.','Open Blackmagic Camera Setup and click the camera.','Under network access, turn on file sharing (SMB) and save.','Click the icon next to the URL to fill it in, and save again.','Click the URL and connect as a guest.'],c:['eth','usbtop1'],go:'smb',p:[26,27]},
 {n:'Check that the camera is level',say:'horizon, waterpas, tilt',steps:['Tap the monitor icon at the top left of the touchscreen.','Turn on the horizon meter under grids.','Level the camera until the two crosshairs line up.'],go:'horizon',p:[23,24]}
];
const cam=(id,n,title,intro)=>({id,n,over:{title,intro,extras:[{id:'batt',n:'B-mount battery plate',on:1},{id:'ant',n:'WiFi antennas'},{id:'handle',n:'Top handle'},{id:'base',n:'Baseplate 19',floor:-5.4}]}});
Guide({
 title:'URSA Cine Immersive',maker:'Blackmagic Design',example:'ND, timecode, left eye',
 intro:'Turn the camera, open the screen and tap a control to see what it does.',
 manual:{url:'https://documents.blackmagicdesign.com/UserManuals/BlackmagicURSACineImmersiveGuide.pdf',name:'URSA Cine Immersive guide (PDF)',date:'Blackmagic Design, October 2025',size:'51 MB',word:'Guide'},
 dist:25,center:[-1.7,.1,0],floor:-2.87,build,first:'recfwd',tasks,
 door:{open:'Open the screen',close:'Close the screen',set:o=>{hinge.rotation.y=-o*1.72}},
 views:{left:{n:'Operator side',az:-24,el:14,d:24,open:0},inside:{n:'Screen open',az:16,el:12,d:23,t:[-.6,0,1],open:1},front:{n:'Front',az:-72,el:8,open:0},right:{n:'Assist side',az:196,el:10,open:0},rear:{n:'Rear',az:118,el:10,open:0},top:{n:'Top',az:-8,el:72,open:0},under:{n:'Underside',az:-8,el:-70,open:0}},
 extras:[],
 groups:[{id:'front',n:'Lenses and microphones',zoom:12},{id:'fwd',n:'Forward control panel and top edge',zoom:9},{id:'ergo',n:'Outside of the fold-out screen',zoom:10,open:0},{id:'in',n:'Behind the fold-out screen',zoom:10,open:1},{id:'right',n:'Assist side',zoom:10},{id:'rear',n:'Rear panel',zoom:10},{id:'top',n:'Top and underside',zoom:12},{id:'acc',n:'Handle and baseplate',zoom:12}],
 controls:C,
 models:[
  cam('imm','Immersive','URSA Cine Immersive','The camera with two fisheye lenses that films 180 degree 3D video for the Apple Vision Pro. Turn the camera and tap a control to see what it does.'),
  cam('imm100','Immersive 100G','URSA Cine Immersive 100G','The Immersive with a 100G network port for live IP video. Its audio knobs and assist lock sit in other places. Turn the camera and tap a control to see what it does.')],
 menus:MENUS,
 sources:[{n:'Blackmagic technical specifications page (shape, size, connectors and the 100G model)',url:SPEC},{n:'URSA Cine manual, September 2026 (only for controls that both cameras share)',url:CM}],
 modelNote:'The body is measured from the maker\'s drawings of both sides, the front and the rear, and scaled to the published size. The body behind the lens part is the same as on the URSA Cine. The slopes of the wide lens part between the drawn sides follow a perspective drawing in the guide.',
 unsure:['The curve of the two front lenses and how the slopes of the wide lens part run between the drawn sides.','The top and the underside. The maker has no straight drawing of them for this camera, so they follow the URSA Cine.'],
 gaps:['The Camera Guide is short. It does not explain most buttons. Where the URSA Cine has the same button, the text comes from the manual of that camera, with its page. That manual does not cover this camera.',
  'The guide has pictures of two menu pages only. The other tabs are not drawn.',
  'On the touchscreen, the button with the magnifying glass is shown but not explained.',
  {m:S1,t:'The Camera Guide of October 2025 does not mention the 100G model. Its connectors and positions come from the maker\'s specifications page.'}]
});
}
