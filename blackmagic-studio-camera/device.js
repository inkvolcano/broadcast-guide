/* Blackmagic Studio Camera range (4K Plus, 4K Plus G2, 4K Pro, 4K Pro G2, 6K Pro)
   Source: "Blackmagic Studio Cameras" installation and operation manual, March 2025.
   Printed page numbers equal PDF page numbers. */
(function(){
const PRO=['4kpro','4kprog2','6kpro'], SDI=['4kplusg2','4kpro','4kprog2','6kpro'],
      STREAM=['4kprog2','6kpro'], K4=['4kplus','4kplusg2','4kpro','4kprog2'];

const controls=[
 // ---- screen side
 {id:'dial',n:'Settings dial',g:'left',p:[17],what:'The main dial. It sets the lens iris, and adjusts whichever setting you have tapped on the screen.',
  pos:[['Turn counterclockwise','Opens the iris'],['Turn clockwise','Closes the iris'],['Press','Opens the camera menu'],['Turn after tapping WB, shutter or gain','Changes that value'],['Turn during focus zoom','Moves the magnified area']]},
 {id:'pgm',n:'Program button',label:'PGM',g:'left',m:['4kpro','4kprog2','6kpro'],p:[13,19],what:'Shows the switcher’s program return on the camera screen, so the operator sees what is on air.',
  use:'Needs a return feed from the switcher in SDI IN.',pos:[['Press and hold','Return feed while held'],['Double press','Locks the return feed on'],['Press again','Back to your own picture']]},
 {id:'pgm',n:'Program button',label:'BACK',g:'left',m:['4kplusg2'],p:[13,19],what:'Shows the switcher’s program return on the camera screen, so the operator sees what is on air.',
  use:'Needs a return feed from the switcher in SDI IN.',pos:[['Press and hold','Return feed while held'],['Double press','Locks the return feed on'],['Press again','Back to your own picture']]},
 {id:'back',n:'Back button',label:'BACK',g:'left',m:['4kplus'],p:[19],what:'Closes the menu and returns the screen to the live picture. On the Pro models the button in this place is marked PGM.'},
 {id:'f1',n:'Function button 1',label:'F1',g:'left',p:[19,73,74],what:'Assignable shortcut. Out of the box it switches focus zoom, which magnifies the picture.',use:'Change what it does in Setup, page 5.'},
 {id:'f2',n:'Function button 2',label:'F2',g:'left',p:[19,73,74],what:'Assignable shortcut. Out of the box it triggers autofocus on lenses that support it.',use:'Change what it does in Setup, page 5.'},
 {id:'f3',n:'Function button 3 (iris)',label:'F3',g:'left',m:K4,p:[19,73,74],what:'Assignable shortcut. Out of the box it triggers auto iris on compatible Micro Four Thirds lenses.',use:'Change what it does in Setup, page 5.'},
 {id:'f3nd',n:'Function button 3 (ND filters)',label:'F3',g:'left',m:['6kpro'],p:[19,20],what:'Assignable shortcut. Out of the box it steps through the built-in neutral density filters.',
  use:'You can give ND up and ND down their own buttons in Setup, page 5.',spec:[['Clear','No light reduction'],['0.6','2 stops, 1/4 of the light'],['1.2','4 stops, 1/16'],['1.8','6 stops, 1/64']]},
 {id:'power',n:'Power switch',label:'ON / OFF',g:'left',p:[8,19],what:'Turns the camera on and off. When it is on, the live picture appears and the buttons light up.'},
 {id:'bright',n:'Brightness dial',label:'BRIGHT',g:'right',p:[17,19],what:'Sets how bright the touchscreen is.'},
 {id:'contrast',n:'Contrast dial',label:'CONTRAST',g:'right',p:[17,19],what:'Sets the contrast of the touchscreen.'},
 {id:'peaking',n:'Peaking dial',label:'PEAKING',g:'right',p:[17,19],what:'Sets how strongly in-focus edges are marked on the touchscreen.',use:'Choose sharpened edges or coloured lines in Monitor, page 3.'},
 {id:'lcd',n:'7-inch touchscreen',g:'screen',p:[17,19,26,47],what:'Shows the live picture and holds all settings.',
  pos:[['Tap a value at the top','Opens that setting'],['Double tap','Magnifies that spot, again to go back'],['Pinch','Changes the zoom, screen only'],['Tap and hold','Autofocuses on that spot'],['Swipe up or down','Hides or shows the lower overlays']]},
 {id:'tallyback',n:'Operator tally',g:'screen',p:[18,76],what:'Small tally light above the screen that shows the operator the same state as the big one on top.',use:'Brightness and on/off are in Setup, page 8.'},
 {id:'handles',n:'Side handles',g:'body',p:[20],what:'For carrying the camera and setting it up. They also protect the screen.'},
 {id:'tally',n:'Tally light',g:'body',p:[14,18,76],what:'Large light on top that tells the talent whether this camera is live. Clip-on numbers fit over it.',
  pos:[['Red','On air (program)'],['Green','Next up (preview)'],['Orange','Recording'],['Red, no switcher connected','Recording']],warn:'Over SDI, tally only works when the ATEM camera ID matches the switcher input.'},
 {id:'sunhood',n:'Sun hood',g:'hood',p:[96,97],what:'Fold-out shade for bright conditions.',pos:[['Attach','Hook the top edge into the slots above the screen, then swing down until it clicks'],['Open','Lift the top fully, then let it rest on the side flags'],['Close','Side flags first, then the top'],['Remove','Press the latch under the screen and lift away']]},
 {id:'mics',n:'Built-in microphones',g:'front',p:[65,66],what:'Two microphones that record the sound around the camera. Each audio channel can use the left one, the right one, or a mono mix of both.',spec:[['In the menu','Choose them as channel source on the first audio page']]},
 {id:'mount',n:'Micro Four Thirds lens mount',g:'front',m:K4,p:[6,7,8],what:'Takes Micro Four Thirds lenses. Line up the dots, press the lens flat and turn it clockwise until it locks.',use:'The manual recommends switching the camera off first.',warn:'Keep the dust cap on when no lens is attached.'},
 {id:'mountef',n:'EF lens mount',g:'front',m:['6kpro'],p:[6,7,8,20],what:'Takes EF lenses. Line up the dots, press the lens flat and turn it clockwise until it locks. The ND filters sit behind it.',use:'The manual recommends switching the camera off first.',warn:'Keep the dust cap on when no lens is attached.'},
 {id:'lensrel',n:'Lens release button',g:'front',p:[7],what:'Hold it down while you turn the lens or dust cap counterclockwise to take it off.'},
 // ---- left connector panel (as in the manual)
 {id:'usba',n:'USB-C port A',label:'USB-C A',g:'cleft',p:[15,21,99],what:'Records to a USB-C disk, or connects a zoom or focus demand. This is also the port for camera software updates.',spec:[['Connector','USB-C with locking screw']]},
 {id:'usbb',n:'USB-C port B',label:'USB-C B',g:'cleft',p:[15,21,99],what:'Second port for a USB-C disk or a zoom or focus demand. With two disks, recording moves to the second when the first is full.',spec:[['Connector','USB-C with locking screw']]},
 {id:'xlr1',n:'XLR audio input 1',g:'cleft',m:PRO,p:[15,65,66],what:'Balanced audio input for a mixer, PA or microphone.',spec:[['Connector','3-pin XLR'],['Phantom power','48 V, switched in the Audio menu']],warn:'Plug the cable in before turning phantom power on. Wait ten seconds after turning it off before plugging in anything else.'},
 {id:'xlr2',n:'XLR audio input 2',g:'cleft',m:PRO,p:[15,65,66],what:'Second balanced audio input. Each input has its own phantom power switch in the menu.',spec:[['Connector','3-pin XLR'],['Phantom power','48 V, switched in the Audio menu']],warn:'Turn phantom power off for equipment that does not need it. It can cause damage.'},
 {id:'talkback',n:'Talkback headset connector',g:'cleft',m:PRO,p:[12,15,17],what:'For a broadcast headset, so the operator can talk with the person at the switcher.',
  spec:[['Connector','5-pin XLR'],['Pin 1','Intercom mic −'],['Pin 2','Intercom mic +'],['Pin 3','Ground'],['Pin 4','Intercom left'],['Pin 5','Intercom right'],['Carried on','SDI audio channels 15 and 16']]},
 {id:'mic',n:'3.5 mm microphone jack',g:'cleft',p:[15],what:'Stereo microphone or line input. It also accepts LTC timecode on its left channel.',use:'Feed timecode from a line level output.',warn:'A microphone will sound too quiet if the input is set to line level.'},
 {id:'phones',n:'3.5 mm headphone jack',g:'cleft',p:[12,15],what:'For headphones or a phone-style headset. On models with SDI it carries talkback too.'},
 // ---- right connector panel
 {id:'hdmi',n:'HDMI output',label:'HDMI',g:'cright',p:[10,16,64],what:'Picture out to a monitor, recorder or ATEM switcher. With an ATEM, tally and camera control come back over the same cable.',spec:[['Connector','Full-size HDMI'],['Picture','Up to 2160p60, 10-bit 4:2:2'],['Audio','2 embedded channels']]},
 {id:'sdiout',n:'SDI output',label:'SDI OUT',g:'cright',m:SDI,p:[11,16,64],what:'Picture out to an SDI switcher or recorder.',spec:[['Signal','12G-SDI'],['Formats','2160p, 1080p, 1080i']]},
 {id:'sdiin',n:'SDI input (program return)',label:'SDI IN',g:'cright',m:SDI,p:[11,12,16],what:'Brings the program picture back from the switcher, along with tally, talkback, camera control, timecode and genlock.',spec:[['Signal','12G-SDI']],warn:'Multiview and down-converted switcher outputs do not carry camera control.'},
 {id:'eth',n:'10G Ethernet port',label:'ETHERNET',g:'cright',m:PRO,p:[6,16],what:'One network cable for a link to the Blackmagic Studio Converter, which can also power the camera.',spec:[['Power over Ethernet','Studio Converter or a PoE type 4 supply']],use:'On the 4K Pro G2 and 6K Pro it can also stream straight to the internet or a local network.'},
 {id:'dc',n:'Locking power input',label:'+12V',g:'cright',p:[8,16],what:'Main power input for the supplied adapter. Tighten the ring so it can’t pull out.',spec:[['Voltage','12 to 18 V DC']]},
 {id:'xlrpwr',n:'4-pin XLR power input',label:'+12V',g:'cright',m:PRO,p:[8,16],what:'Backup power input. If both are connected, the small locking connector is the primary one.',spec:[['Connector','4-pin XLR, male'],['Voltage','12 to 18 V DC']]}
];

const S=(n,at,what,p,opts,m)=>({n,at,what,p,opts,m});
const menus={tabs:[
 {n:'On screen',p:26,items:[
  S('Monitor icon','top left','Opens quick switches for zebra, focus assist, frame guides, grids, safe area, false color and screen brightness.',27),
  S('FPS','top bar','Project frame rate, plus a separate off speed rate for slow or fast motion.',34,'23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Shutter','top bar','Shutter speed or angle. The camera suggests up to three values that avoid light flicker, and can set the shutter automatically.',35,'Manual, or auto exposure: Shutter, Shutter + Iris, Iris + Shutter'),
  S('Iris','top bar','Lens aperture on compatible lenses, by hand or automatic.',37,'Manual, or auto exposure: Iris, Iris + Shutter, Shutter + Iris'),
  S('Duration display','top centre','Clip length, red while recording. Tap it to switch to timecode.',38),
  S('Gain','top bar','Sensitivity to light. 0 dB is the optimum setting. 10 dB is often cleaner than 8 dB because the sensor changes to its high range there.',39,'-12 dB to +36 dB'),
  S('WB and tint','top bar','White balance presets, a manual temperature in 50K steps, tint, and AWB, which measures a white or grey card in the centre of the picture.',41,'5600K, 3200K, 4000K, 4500K, 6500K, custom. Tint -50 to +50'),
  S('ND filter indicator','top left','Shows which built-in filter is in use.',42,null,['6kpro']),
  S('Histogram','bottom left','Spread from shadows (left) to highlights (right), with clipping lights for red, green and blue.',43),
  S('Record button','bottom','Starts and stops recording to USB-C. A flashing exclamation mark means frames were dropped.',43),
  S('Storage indicators','bottom','Time left on each disk. Hold a disk to make it active, tap to manage or format. Text turns red at about 5 minutes left.',44),
  S('Audio meters','bottom right','Levels for channels 1 and 2. Tap for level and headset volume.',46)]},
 {n:'Record',p:48,items:[
  S('Codec and quality','page 1','How strongly Blackmagic RAW is compressed. Ratios keep the data rate steady, Q settings let the file grow to protect quality.',49,'3:1, 5:1, 8:1, 12:1 or Q0, Q1, Q3, Q5'),
  S('Resolution','page 1','Recording size.',49,'Ultra HD',K4),
  S('Resolution','page 1','Recording size.',49,'Ultra HD, 5.3K, 6K',['6kpro']),
  S('Dynamic range','page 2','Look of the picture. Video is ready for live use, Film keeps the most detail for grading and looks flat on screen.',55,'Video, Extended Video, Film'),
  S('Project frame rate','page 2','Frame rate of the recording. Follows an ATEM Mini over HDMI. With an SDI switcher you set it yourself to match.',55,'23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Off speed recording and frame rate','page 2','Lets the sensor run at a different rate from the project, for slow or fast motion.',55,'On, Off, sensor frame rate'),
  S('Preferred media for recording','page 2','Which of two disks fills first.',56,'Drive 1, Drive 2, Fullest'),
  S('Timelapse','page 3','Records one frame at a set interval and saves the result as a single clip.',56,'2 to 10 frames, 1 to 50 seconds, 1 to 10 minutes'),
  S('Detail sharpening','page 3','Sharpens the HDMI and SDI outputs. The USB-C recording stays untouched.',57,'Off, Low, Medium, High'),
  S('If drive drops frame','page 3','What happens when the disk is too slow.',57,'Alert, Stop recording'),
  S('Apply LUT in file','page 3','Stores the active LUT inside the recording, so editing software opens it with that look. It can still be switched off there.',57,'On, Off'),
  S('Gamut compression','page 3','Keeps very saturated highlights within range. Off gives stronger colour but can cause fringing with LED light.',57,'On (default), Off')]},
 {n:'Monitor',p:58,items:[
  S('Clean feed','page 1','Removes all text and overlays from that output. Use it for the feed to your switcher.',59,'On, Off, per output'),
  S('Display 3D LUT','page 1','Shows the active LUT on that output. It stays on even with clean feed.',59,'On, Off, per output'),
  S('Zebra, focus assist, frame guide, grid, safe area, false color','page 1','Switches each overlay on or off separately for every output.',59,'On, Off, per output'),
  S('Status text','page 2','Hides or shows the text and meters on that output.',60,'On, Off'),
  S('Display (LCD)','page 2','What the bottom corners of the touchscreen show.',60,'Meters, Codec and resolution'),
  S('Display status text for (outputs)','page 2','Text style on the HDMI or SDI output: camera values, or reel, scene and take.',61,'Cinematographer, Director'),
  S('Zebra levels','page 3','Exposure level where the stripes appear, for all outputs.',62,'75% to 100% in 5% steps'),
  S('Focus assist, colour and level','page 3','Marks sharp areas with stronger edges or coloured lines, for all outputs.',62,'Peaking, Colored lines. White, red, green, blue, black'),
  S('Frame guides','page 4','Aspect ratio shown by the guides.',63,'2.35:1, 2.39:1, 2.40:1, 2:1, 1.85:1, 16:9, 14:9, 4:3, 1:1, 4:5, custom'),
  S('Safe area guide','page 4','Size of the safe area box. Most broadcasters ask for 90%.',63,'Percentage'),
  S('Guide opacity and color','page 4','How dark and which colour the area outside the guides is.',63,'25%, 50%, 75%, 100%'),
  S('Grids','page 4','Framing aids.',64,'Thirds, Horizon, Crosshair, Dot'),
  S('LCD brightness','page 5','Same as the BRIGHT dial value on screen.',64),
  S('HDMI output','page 5','Output format. Drops to 1080p by itself when the connected device is HD only.',64,'2160p, 1080p'),
  S('SDI output','page 5','Output format. 1080i needs a 50, 59.94 or 60 frame rate.',64,'2160p, 1080p, 1080i',SDI),
  S('3G-SDI output','page 5','Matches older equipment that accepts only one type. Appears only for 1080p at 50, 59.94 or 60.',65,'Level A, Level B',SDI)]},
 {n:'Audio',p:65,items:[
  S('Channel 1 and 2 source','page 1','Where each audio channel comes from. If both use the 3.5 mm input they must both be mic or both be line.',65,'Camera left, right or mono; 3.5mm left, right or mono, line or mic; none',['4kplus','4kplusg2']),
  S('Channel 1 and 2 source','page 1','Where each audio channel comes from. If both use the 3.5 mm input they must both be mic or both be line.',65,'Camera left, right or mono; XLR mic or line; 3.5mm left, right or mono, line or mic; none',PRO),
  S('Channel 1 and 2 level','page 1','Recording level. Keep peaks below 0 dBFS or the sound distorts.',66),
  S('XLR phantom power','page 1','48 V supply for microphones that need it, one switch per input.',66,'On, Off',PRO),
  S('Pad XLR -13dB','page 1','Lowers a loud XLR input when the level slider alone is not enough.',66,'On, Off',PRO),
  S('Audio meters','page 2','Meter type. VU shows average loudness, PPM holds the peaks.',67,'VU, PPM'),
  S('Headphones volume','page 2','Level of the headphone and headset outputs.',67)]},
 {n:'Setup',p:67,items:[
  S('Name','page 1','Name of this camera on the network.',68),
  S('Language','page 1','Menu language.',68,'13 languages'),
  S('Date and time','page 1','Set by hand, or automatically from a network time server.',69),
  S('Hardware ID and software','page 1','Unique camera number and installed software version.',69),
  S('Camera','page 1','Letters or numbers at the start of each file name. ATEM Mini sets this for you.',69),
  S('Shutter measurement','page 2','Shows shutter as an angle or a speed.',70,'Shutter angle, Shutter speed'),
  S('Flicker free shutter based on','page 2','Mains frequency where you film.',70,'50Hz, 60Hz'),
  S('Display ND filter as','page 2','How the ND value is written.',70,'Number, Stop, Fraction',['6kpro']),
  S('Drop frame timecode','page 2','Keeps timecode in step with the clock at 29.97 and 59.94.',70,'On, Off'),
  S('Lens stabilization','page 2','For stabilized lenses without their own switch.',70,'On, Off'),
  S('ATEM camera ID','page 3','Must match the switcher input this camera is plugged into, or tally goes to the wrong camera.',71,'1 to 99 (default 1)',SDI),
  S('Color bars','page 3','Sends test bars to all outputs to check the connection.',71,'On, Off',PRO),
  S('Reference source','page 3','What the camera locks its timing to. Use Program with an ATEM. Do not change it during a show, the picture can drop out briefly.',71,'Internal, External, Program',PRO),
  S('Reference timing','page 3','Fine shift of the sync timing.',71,'Lines, Pixels',PRO),
  S('Program audio source','page 4','What you hear under the talkback: always the switcher, or whatever the screen shows.',72,'Switcher, AFV',SDI),
  S('Program mix','page 4','Balance between camera or program sound and talkback.',72,'Default 50%',SDI),
  S('Headset mic','page 4','Level of the headset microphone.',72,'Default 50%',SDI),
  S('Sidetone level','page 4','How loud you hear your own voice. Turn it low if a cheap 3.5 mm headset gives crosstalk.',72,null,SDI),
  S('Set function button','page 5','What F1, F2 and F3 do: recall a fixed value, or toggle a feature and choose on which outputs.',73,'Preset, Toggle'),
  S('Zoom demand','page 6','Rocker direction, four buttons and speed dial of the optional zoom handle.',74,'Normal, Reverse'),
  S('Focus demand','page 7','Wheel direction of the optional focus handle.',76,'Normal, Reverse'),
  S('Tally light LED and brightness','page 8','Dims or turns off the tally. This also affects the lights in the buttons.',76,'On, Off. Low, Medium, High',PRO),
  S('Auto dim display','page 8','Dims the touchscreen after a period without use.',77,null,PRO),
  S('Stream, platform, server, key, quality','page 9','Direct streaming from the camera.',77,'YouTube, Twitter, Twitch',STREAM),
  S('Stream information, 3D LUT, low latency','page 10','Extra streaming options. Low latency cuts delay, off is steadier on a weak connection.',78,'On, Off',['6kpro']),
  S('Import or delete stream settings','page 10','Loads an XML file that points the camera at an ATEM Streaming Bridge, or removes it.',78,null,['6kpro']),
  S('Connection priority','page 10','Which connection streams when both are available.',79,'Ethernet, Phone',['6kpro']),
  S('Network','page 11','Network address of the camera.',79,'DHCP, Static IP',PRO),
  S('Network','page 9','Network address of the camera.',79,'DHCP, Static IP',['4kplus','4kplusg2']),
  S('Factory reset','last page','Erases all settings, LUTs and presets. Export presets first, and recalibrate the horizon meter afterwards.',79),
  S('Motion sensor calibration','last page','Resets the horizon meter. Put the camera on a level surface and keep it still for about five seconds.',80),
  S('LCD white balance calibration','last page','Corrects the colour of the touchscreen.',80),
  S('Pixel recalibration','last page','Repairs bright dots in the picture. Put the lens cap on first. Takes about a minute.',80)]},
 {n:'Presets',p:81,items:[
  S('Add, load, update, delete','button row','Saves all camera settings under a name and brings them back later.',81),
  S('Manage','button row','Copies presets to and from a USB-C disk, for example to set up several cameras the same way.',82,'Import, Export')]},
 {n:'LUTs',p:83,items:[
  S('Load, delete','button row','Turns on a stored look, or removes it. The camera holds up to thirty, in 17 or 33 point .cube format.',83),
  S('Built-in LUTs','list','Ready-made looks for footage shot in Film.',84,'Extended Video, Rec 2020 HLG, Rec 2020 PQ, Video'),
  S('Manage','button row','Copies LUTs to and from a USB-C disk.',84,'Import, Export')]}
]};

const gaps=[
 {t:'The manual says only the 4K Plus has this button marked BACK, but Blackmagic’s own press photo of the 4K Plus G2 shows BACK on it too. This guide shows the label from the photo and the program return from page 19. The manual does not say if it also closes the menu on this model.',m:['4kplusg2']},
 {t:'The manual draws the connector panels of the Pro body only. The connector places on this model come from Blackmagic’s own press photos of it, and match the text on pages 6, 12, 15 and 16.',m:['4kplus','4kplusg2']},
 'It says the network page is setup page 11 on “4K Pro and 6K Pro”, although streaming pages 9 and 10 are not on every Pro model. On your camera the page number may differ.',
 'It mentions a WB button on top of the camera (page 42), but no drawing or control list shows one, so it is not in this guide.',
 {t:'Page 71 describes the ATEM camera ID for the Pro models. This guide lists it for the 4K Plus G2 as well, because that model connects to SDI switchers.',m:['4kplusg2']},
 'It does not say where the built-in microphones sit. Their place on the model comes from Blackmagic’s own connection drawing.',
 {t:'Blackmagic’s site no longer shows a dimension drawing for this first version. Its shape, buttons and connector places were checked against Blackmagic’s own press photos of this model, which show the same body as the G2 version.',m:['4kpro','4kplus']},
 'Drawn from Blackmagic’s official drawings and photos: all outside shapes. Not documented, so only an indication on the model: the depth of the ports and vents, how the inside of the lens mount looks, and the length of the sun hood. The regulatory label under the camera is left out.'
];

/* 3D model. 1 unit = 1 inch. +z = touchscreen side, x right, y up, y 0 = centre of the lens.
   Measured from Blackmagic's dimension drawing (10.77 wide, 6.59 high, 7.83 deep for the 6K Pro and 6.68 for the 4K models)
   and from the square-on connection drawings. The screen half of the body leans; its parts live in the group "lean",
   where y runs along the face and z is the height above the lens centre plane. */
const LEAN=.137;
let hoodSet=()=>{};
function build(k,model){
 const T=k.T,PI=Math.PI,q=PI/2,has=id=>controls.some(c=>c.id===id&&(!c.m||c.m.includes(model))),ef=has('mountef');
 const body=k.mat('#0b0c0d',{roughness:.44,metalness:0}),dark='#070809',pit='#020303',ink='#e9eceb',btnM='#0f1011',st=k.mat('#a8afb2',{metalness:.85,roughness:.26}),gold=k.mat('#b98f35',{metalness:.8,roughness:.3});
 const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 const root=k.group(null,0,0,0),lean=k.group(null,0,0,0);lean.rotation.x=-LEAN;
 const dscrew=r=>{const g=new T.Group;g.add(k.cyl(r,.02,'#1a1d1f',{top:r*.93,seg:40}),k.ring(r*.9,r*.82,.022,'#2c3134'));k.put(g,k.cyl(r*.4,.004,'#000000',{seg:6}),0,0,.02);return g};
 const surf=(n,m,f,mat,flip)=>{const v=[],ix=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)v.push(...f(i,j));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;flip?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;return o};
 const flat=(quads,mat)=>{const v=[];for(const a of quads)for(const i of[0,1,2,0,2,3])v.push(...a[i]);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=new T.Mesh(g,mat);o.receiveShadow=true;return o};
 // right half of a rounded outline from top to bottom, with normals; mirrored to close the ring
 const half=(w,t,b,r,n=26)=>{const o=[];for(let i=0;i<=8;i++){const a=q-i/8*q;o.push([w-r+Math.cos(a)*r,t-r+Math.sin(a)*r,Math.cos(a),Math.sin(a)])}for(let i=1;i<n;i++)o.push([w,lerp(t-r,b+r,i/n),1,0]);for(let i=0;i<=8;i++){const a=-i/8*q;o.push([w-r+Math.cos(a)*r,b+r+Math.sin(a)*r,Math.cos(a),Math.sin(a)])}return o};
 const loop=h=>[...h,...h.slice().reverse().map(p=>[-p[0],p[1],-p[2],p[3]]),h[0]];
 const label=(f,t,x,y,z,h=.1,r=0)=>{const o=k.text(t,{h,color:ink});o.rotation.z=r;return k.put(f,o,x,y,z)};

 /* Front shell: the ridges with microphones and screws at top and bottom, and the lower middle */
 {const D=y=>y>1.52?lerp(.55,.27,ease((y-1.52)/.41)):y<-1.38?lerp(.55,.27,ease((-1.38-y)/.42)):.55;
  const H=half(4.7,3.02,-2.9,.45,64),L=loop(H),E=[[0,0],[.02,.02],[.3,.8],[.36,.93],[.44,.985],[.54,1]],pt=(p,e)=>{const y=p[1]-p[3]*e[0]*.5;return[p[0]-p[2]*e[0],y,lerp(1.25,D(y),e[1])]};
  lean.add(surf(E.length-1,L.length-1,(i,j)=>pt(L[j],E[i]),body,false),surf(H.length-1,1,(i,j)=>{const p=pt(H[i],E.at(-1));return[j?p[0]:-p[0],p[1],p[2]]},body,false));
  const F=k.face(lean,'right',0,0,.27),mesh=(()=>{const e=document.createElement('canvas');e.width=e.height=32;const g=e.getContext('2d');g.fillStyle='#24282a';g.fillRect(0,0,32,32);g.fillStyle='#000';for(const [x,y]of[[8,8],[24,24]]){g.beginPath();g.arc(x,y,5,0,7);g.fill()}const t=new T.CanvasTexture(e);t.wrapS=t.wrapT=T.RepeatWrapping;return new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.3})})();
  const mics=k.group(F,0,2.36,0);k.part('mics',mics,{zoom:11});for(const s of[-1,1]){const o=[[3.5,.17],[3.45,.23],[2.44,.23],[2.38,.16],[2.62,-.16],[2.7,-.22],[3.45,-.22],[3.5,-.17]].map(([x,y])=>[s*x,y]);k.put(mics,k.plate(o.map(([x,y])=>[x+(Math.abs(x)-2.94)*.06*s,y*1.16]),.02,pit),0,0,-.012);const g=new T.ShapeGeometry(k.shape(o)),p=g.attributes.position,u=[];for(let i=0;i<p.count;i++)u.push(p.getX(i)*8,p.getY(i)*8);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));mesh.side=T.DoubleSide;k.put(mics,new T.Mesh(g,mesh),0,0,.016)}
  for(const x of[-3.93,3.93])for(const y of[2.34,-2.2]){k.put(F,k.cyl(.17,.012,pit),x,y,-.004);k.put(F,dscrew(.14),x,y,.0)}}

 /* Screen half: base slab, the two control columns and the frame around the screen */
 const RY=p=>1.01*((475-p)/129)-.24,DZ=1.76; // RY turns the pixel height in the back view into the leaning face
 k.put(lean,k.rbox(9.4,5.92,.08,.45,body,.03),0,.06,1.2);
 const dials=[['dial',-4.2,RY(262)],['bright',4.18,RY(260),'BRIGHT'],['contrast',4.18,RY(428),'CONTRAST'],['peaking',4.18,RY(593),'PEAKING']];
 for(const s of[-1,1]){const p=[[3.45,3.02],[4.25,3.02]];for(let i=1;i<=6;i++){const a=q-i/6*q;p.push([4.25+Math.cos(a)*.45,2.57+Math.sin(a)*.45])}
  for(const [,x,y]of dials.filter(d=>d[1]*s>0)){const c=Math.abs(x);p.push([4.7,y+.5]);for(let i=0;i<=20;i++){const a=q+i/20*PI;p.push([c+Math.cos(a)*.48,y+Math.sin(a)*.48])}p.push([4.7,y-.5])}
  for(let i=0;i<=6;i++){const a=-i/6*q;p.push([4.25+Math.cos(a)*.45,-2.45+Math.sin(a)*.45])}p.push([3.45,-2.9]);
  const o=p.map(([x,y])=>[s*x,y]);k.put(lean,k.plate(s>0?o.reverse():o,.5,body,.035),0,0,1.26);k.put(lean,k.box(.05,5.6,.36,pit),s*3.4,.08,1.42)}
 const sh=(pts,holes)=>{const s=k.shape(pts);if(holes)s.holes.push(new T.Path(holes.map(a=>new T.Vector2(...a))));return s};
 k.put(lean,k.ext(sh([[-3.33,2.87],[3.33,2.87],[3.33,-2.67],[-3.33,-2.67]],[[-3.13,2.5],[3.13,2.5],[3.13,-2.28],[-3.13,-2.28]]),.44,body,.02),0,0,1.28);
 k.put(lean,k.rbox(6.7,.14,.3,.03,'#0d0e0f'),0,2.94,1.28);k.put(lean,k.rbox(6.5,.2,.38,.03,body),0,-2.78,1.26);
 {const a=[[-3.13,2.5,1.73],[3.13,2.5,1.73],[3.13,-2.28,1.73],[-3.13,-2.28,1.73]],b=[[-2.94,1.98,1.36],[2.94,1.98,1.36],[2.94,-1.83,1.36],[-2.94,-1.83,1.36]];lean.add(flat([0,1,2,3].map(i=>{const j=(i+1)%4;return[a[j],a[i],b[i],b[j]]}),k.mat('#070809',{roughness:.5,side:T.DoubleSide})))}
 k.put(lean,k.rbox(5.94,3.86,.03,.04,k.mat('#020303',{roughness:.12})),0,.075,1.335);
 {const s=k.group(lean,2.42,2.28,1.575);s.rotation.x=.62;for(const x of[-.12,.12])k.put(s,k.rbox(.2,.05,.012,.02,'#000000'),x,0,0)}
 k.part('lcd',k.put(lean,k.screen(5.84,3.66,1200,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#071019');g.addColorStop(.52,'#173a55');g.addColorStop(.6,'#2d5f7d');g.addColorStop(.61,'#1c1512');g.addColorStop(1,'#5a3d28');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.globalCompositeOperation='lighter';for(const [x,a,col]of[[.12,.24,'#3a7fae'],[.34,.1,'#6a4fae'],[.66,-.1,'#2f8fa8'],[.88,-.24,'#3a7fae']]){g=c.createLinearGradient(0,0,0,h*.7);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.beginPath();c.moveTo(x*w-8,h*.08);c.lineTo(x*w+8,h*.08);c.lineTo((x+a+.09)*w,h*.72);c.lineTo((x+a-.09)*w,h*.72);c.fill()}c.globalCompositeOperation='source-over';
  c.fillStyle='#0d2233';c.fillRect(w*.3,h*.2,w*.4,h*.27);c.strokeStyle='#7ec8e8';c.lineWidth=3;c.strokeRect(w*.3,h*.2,w*.4,h*.27);
  for(const [x,col,sk]of[[.42,'#1f3550','#c99770'],[.58,'#7a2432','#8a5a3c']]){c.fillStyle=col;c.beginPath();c.ellipse(x*w,h*.66,w*.062,h*.15,0,0,7);c.fill();c.fillStyle=sk;c.fillRect(x*w-9,h*.47,18,h*.06);c.beginPath();c.ellipse(x*w,h*.43,w*.022,h*.05,0,0,7);c.fill();c.fillStyle='#1c1310';c.beginPath();c.ellipse(x*w,h*.405,w*.024,h*.035,0,PI,0);c.fill()}
  c.fillStyle='#d5dde0';c.beginPath();c.moveTo(w*.28,h*.64);c.lineTo(w*.72,h*.64);c.lineTo(w*.69,h*.82);c.lineTo(w*.31,h*.82);c.fill();c.fillStyle='#24506c';c.fillRect(w*.32,h*.67,w*.36,h*.1);
  c.fillStyle='rgba(6,8,10,.94)';c.fillRect(0,0,w,h*.115);const t=(s,x,y,z,a='center',col='#fff')=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=a;c.fillStyle=col;c.fillText(s,x*w,y*h)};
  for(const [a,b,x]of[['FPS','50',.1],['SHUTTER','1/50',.2],['IRIS','f5.6',.3],['GAIN','0 dB',.68],['WB','5600K',.785],['TINT','10',.88]]){t(a,x,.04,17,'center','#9fb0b7');t(b,x,.096,30)}t('00:00:00:00',.5,.09,46);
  c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(w*.022,h*.032,w*.036,h*.052);for(const [y,d]of[[.036,.3],[.058,.7],[.08,.45]]){c.beginPath();c.moveTo(w*.945,h*y);c.lineTo(w*.98,h*y);c.stroke();c.beginPath();c.arc(w*(.945+.035*d),h*y,5,0,7);c.fillStyle='#fff';c.fill()}
  c.fillStyle='rgba(6,8,10,.6)';c.fillRect(0,h*.87,w,h*.13);c.fillStyle='#b9c4c8';for(let i=0;i<80;i++){const v=Math.exp(-((i-22)**2)/140)*.07+Math.exp(-((i-52)**2)/60)*.045;c.fillRect(w*.02+i*3,h*(.985-v),3,v*h)}
  c.fillStyle='#22282b';c.beginPath();c.arc(w*.37,h*.935,h*.043,0,7);c.fill();c.fillStyle='#d62828';c.beginPath();c.arc(w*.37,h*.935,h*.024,0,7);c.fill();for(const [n,x,v]of[['1',.44,'1:40:56'],['2',.57,'No Drive']]){t(n,x,.905,16,'left','#cfd6d9');c.fillStyle='#6d7a80';c.fillRect(w*x,h*.918,w*.1,5);t(v,x,.975,28,'left')}
  for(const i of[0,1]){c.fillStyle='#123d18';c.fillRect(w*.71,h*(.9+i*.038),w*.16,h*.02);c.fillStyle='#5a5512';c.fillRect(w*.87,h*(.9+i*.038),w*.07,h*.02);c.fillStyle='#5e1820';c.fillRect(w*.94,h*(.9+i*.038),w*.035,h*.02);c.fillStyle='#35d047';c.fillRect(w*.71,h*(.9+i*.038),w*(.1-i*.02),h*.02)}}),0,.075,1.372),{zoom:12,az:0,el:.14});
 k.part('tallyback',k.put(lean,k.rbox(1.2,.11,.025,.03,k.mat('#a3120c',{emissive:'#7a0905'})),0,RY(102),1.73),{zoom:9});

 /* Dials: a scalloped skirt, a taper and a flat top */
 for(const [id,x,y,l]of dials){const g=new T.Group,n=48,R=[[0,.39,.02],[.3,.38,.02],[.36,.36,.02],[.38,.31,.015],[.7,.255,.014],[.74,.235,.01]];
  g.add(surf(R.length-1,n*4,(i,j)=>{const a=j/(n*4)*2*PI,r=R[i][1]+R[i][2]*Math.sign(Math.sin(a*24))*(i<5?1:0);return[Math.cos(a)*r,Math.sin(a)*r,R[i][0]]},k.mat('#0b0c0d',{roughness:.68})));k.put(g,k.cyl(.232,.02,'#17191b'),0,0,.73);k.put(g,k.cyl(.19,.02,k.mat('#4a4f52',{roughness:.45})),0,0,.74);if(l)k.put(g,k.box(.03,.13,.01,ink),0,.2,.75);k.put(g,k.cyl(.44,.02,pit),0,0,-.01);
  k.part(id,k.put(lean,g,x,y,1.3),{turn:1,zoom:8});
  if(l){label(lean,l,x,y+.545,DZ+.04,.095);k.put(lean,k.cyl(.02,.004,ink,{seg:12}),x,y+.49,DZ+.035);for(const s of[-1,1])k.put(lean,k.cyl(.02,.004,ink,{seg:12}),x+s*.28,y-.6,DZ+.035)}}
 /* Buttons with lit white frames, and the power switch */
 for(let [id,p,l]of[['pgm',365,'PGM'],['back',365,'BACK'],['f1',430,'F1'],['f2',487,'F2'],['f3',545,'F3'],['f3nd',545,'F3']])if(has(id)){const g=new T.Group;g.add(k.rbox(.42,.35,.02,.06,pit));k.put(g,k.rbox(.385,.315,.07,.05,btnM),0,0,.01);k.put(g,k.frame(.385,.315,.008,.028,.05,k.mat(ink,{emissive:'#55595a'})),0,0,.078);k.put(g,k.text(id=='pgm'&&model=='4kplusg2'?l='BACK':l,{h:l=='BACK'?.08:.1,color:ink}),0,0,.084);k.part(id,k.put(lean,g,-4.07,RY(p),DZ+.02),{press:1,zoom:7,az:0})}
 {const g=new T.Group;g.add(k.rbox(.4,.54,.012,.07,pit));k.put(g,k.rbox(.25,.38,.07,.06,'#17191b'),0,0,.01);k.put(g,k.cyl(.05,.012,'#000000'),0,.06,.08);k.put(g,k.cyl(.014,.004,ink,{seg:10}),0,.08,.09);k.part('power',k.put(lean,g,-4.07,RY(637),DZ+.025),{zoom:7,az:0});label(lean,'ON',-4.07,RY(583),DZ+.04,.085);label(lean,'OFF',-4.07,RY(690),DZ+.04,.085)}

 /* Handles on conical feet */
 for(const s of[-1,1]){const g=k.group(lean,0,0,0),yt=RY(118),yb=RY(745),a=[[4.1,yt,1.8],[4.1,yt,2.25],[4.3,yt+.03,2.62],[4.75,yt+.04,3.06],[5.05,yt-.16,3.36],[5.19,yt-.62,3.5],[5.2,1.2,3.5]];
  const p=[...a,[5.2,0,3.5],[5.2,-1.2,3.5],...a.slice(0,-1).reverse().map(([x,y,z])=>[x,y>yt?yb-(y-yt):yb+(yt-y),z])].map(v=>new T.Vector3(s*v[0],v[1],v[2]));
  g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p,false,'centripetal'),140,.19,20),k.mat('#0a0b0c',{roughness:.32})));
  for(const y of[yt,yb]){k.put(g,k.cyl(.46,.012,pit),s*4.1,y,DZ-.006);k.put(g,k.cyl(.36,.6,body,{top:.29,seg:40}),s*4.1,y,DZ-.02);k.put(g,k.cyl(.33,.28,'#0a0b0c',{top:.31,seg:30}),s*4.02,y+(y>0?-.13:.13),DZ-.02)}
  k.part('handles',g,{zoom:16,az:s*.35})}

 /* Connector block. R = side with HDMI, L = side with the audio inputs; both seen square on, x runs along the camera */
 const PO=[[0,1.92],[.7,1.86],[.76,1.8],[.76,-2.78],[.7,-2.82],[-.56,-2.82],[-.5,-1.74],[-.67,-1.3],[-.35,1.59]],BW=ef?3:2.6,NW=ef?1:.92; // the 4K models have a narrower camera block
 k.put(k.face(root,'rear',0),k.plate(PO,BW,body,.05));k.put(k.face(root,'front',0),k.plate(PO.map(([x,y])=>[-x,y]).reverse(),BW,body,.05));
 k.put(root,k.box(BW*2-.4,4.4,1.3,body),0,-.55,.25);
 {const f=k.face(root,'right',0,0,-.74);k.put(f,k.plate([[-3,1.7],[-2.9,1.83],[2.9,1.83],[3,1.7],[3,-1.75],[2.75,-2.25],[2.2,-2.62],[1.8,-2.75],[-1.8,-2.75],[-2.2,-2.62],[-2.75,-2.25],[-3,-1.75]].map(([x,y])=>[x*BW/3,y]),.32,body,.05))}
 const R=k.face(root,'rear',BW),L=k.face(root,'front',-BW),add=(f,id,o,x,y,opt={})=>{if(!has(id))return;const g=new T.Group;o.rotation.z+=f===R?-LEAN:LEAN;g.add(o);k.part(id,k.put(f,g,x,y,.002),{zoom:7,...opt})},lab=(f,s,x,y,id,h=.085)=>(!id||has(id))&&label(f,s,x,y,.006,h);
 const cir=(r,t,m)=>k.ring(r,r-.022,t,m),screw=(f,x,y,r=.065)=>k.put(f,k.screw(r),x,y,0);
 // connectors, true size: BNC 0.57, XLR shell 0.94, RJ45, HDMI type A, USB-C, 3.5 mm
 const usb=()=>{const o=new T.Group;o.add(k.rbox(.14,.4,.03,.069,st));k.put(o,k.rbox(.1,.345,.006,.049,'#000000'),0,0,.028);k.put(o,k.rbox(.03,.27,.012,.01,'#24282a'),0,0,.03);for(let i=0;i<10;i++)k.put(o,k.box(.006,.014,.003,gold),.018,-.115+i*.0255,.04);return o},
  lock=()=>{const o=new T.Group;o.add(k.ring(.095,.06,.02,st),k.ring(.06,.035,.012,'#33383b'),k.cyl(.036,.003,'#000000'));return o},
  bnc=()=>{const o=new T.Group;o.add(k.ring(.31,.22,.05,st),k.ring(.235,.19,.47,st),k.ring(.255,.2,.03,st),k.cyl(.19,.02,'#57544a'),k.ring(.1,.045,.26,k.mat('#8d897a')),k.cyl(.035,.34,gold));k.put(o,k.ring(.225,.19,.05,st),0,0,.2);for(const s of[-1,1]){const l=k.cyl(.035,.07,st,{seg:12});l.rotation.y=s*q;k.put(o,l,s*.22,0,.36)}for(let i=0;i<8;i++)k.put(o,k.cyl(.012,.02,'#5d6365',{seg:8}),Math.cos(i*PI/4)*.16,Math.sin(i*PI/4)*.16,.01);return o},
  hdmi=()=>{const o=new T.Group,w=[[-.115,.31],[.04,.31],[.115,.23],[.115,-.23],[.04,-.31],[-.115,-.31]];o.add(k.plate(w.map(([x,y])=>[x*1.22,y*1.08]),.025,st,.004));k.put(o,k.plate(w.map(([x,y])=>[x*.86,y*.94]),.005,'#000000',0),0,0,.024);k.put(o,k.box(.04,.44,.02,'#1d2022'),-.01,0,.024);for(let i=0;i<9;i++)k.put(o,k.box(.008,.02,.003,gold),.012,-.17+i*.043,.044);return o},
  rj=()=>{const o=new T.Group;o.add(k.frame(.6,.62,.05,.045,.02,st),k.box(.52,.54,.006,'#000000'));for(let i=0;i<8;i++)k.put(o,k.box(.17,.012,.012,gold),-.13,-.13+i*.038,.012);k.put(o,k.box(.1,.5,.03,'#121415'),-.2,0,.01);k.put(o,k.box(.14,.14,.012,'#0d0e0f'),.18,0,.02);k.put(o,k.box(.1,.1,.02,k.mat('#0f6b34',{emissive:'#06351a'})),.2,.2,.02);k.put(o,k.box(.1,.1,.02,k.mat('#8a7d12',{emissive:'#3d3705'})),.2,-.2,.02);return o},
  xlr=(pins,male)=>{const o=new T.Group;o.add(k.ring(.46,.4,.07,'#17191b'),k.ring(.4,.335,.05,male?'#0c0d0e':'#24282a'),k.cyl(.335,.006,'#000000'));if(!male)k.put(o,k.cyl(.3,.045,'#0b0c0d'),0,0,0);for(const [x,y]of pins)male?k.put(o,k.cyl(.034,.14,st,{seg:14}),x,y,0):k.put(o,k.ring(.05,.033,.006,gold),x,y,.045);if(male)k.put(o,k.box(.04,.2,.1,'#24282a'),.16,-.04,0);
   if(!male){k.put(o,k.rbox(.24,.42,.05,.05,'#131517'),-.58,0,0);k.put(o,k.box(.16,.1,.05,'#131517'),-.42,.1,0);k.put(o,k.rbox(.17,.3,.02,.03,'#24282a'),-.6,0,.045);const t=k.text('PUSH',{h:.07,color:'#aab0b2'});t.rotation.z=q;k.put(o,t,-.6,0,.069);for(const [x,y]of[[.37,.42],[-.4,-.42]]){k.put(o,k.cyl(.12,.05,'#17191b'),x,y,0);k.put(o,k.screw(.075),x,y,.045)}}return o},
  jack=()=>{const o=new T.Group;o.add(k.ring(.13,.075,.04,st),k.ring(.075,.065,.02,gold),k.cyl(.066,.004,'#000000'));return o},
  dc=()=>{const o=new T.Group;o.add(k.ring(.225,.17,.16,st),k.ring(.24,.2,.05,st),k.ring(.17,.12,.12,'#33383b'),k.cyl(.12,.03,'#000000'));for(const x of[-.045,.045])k.put(o,k.cyl(.02,.1,gold,{seg:10}),x,0,0);return o};
 add(R,'hdmi',hdmi(),.22,1.3);lab(R,'HDMI',.66,1.27,0,.1);add(R,'sdiout',bnc(),.19,.49);lab(R,'SDI OUT',.72,.46,'sdiout',.075);add(R,'sdiin',bnc(),.1,-.17);lab(R,'SDI IN',.68,-.2,'sdiin',.075);
 add(R,'eth',rj(),.035,-1.02);lab(R,'ETHERNET',.66,-1.06,'eth',.075);add(R,'dc',dc(),.655,-1.74);lab(R,'⊕12V',.64,-1.43,0,.075);screw(R,.13,-1.65,.075);if(has('xlrpwr')){add(R,'xlrpwr',xlr([[-.12,.1],[-.12,-.1],[.05,.17],[.05,-.17]],1),.15,-2.3);lab(R,'⊕12V',-.16,-1.8,0,.075)}
 add(L,'usba',usb(),-.15,1.45);k.put(L,lock(),-.41,1.43);lab(L,'USB-C A',-.72,1.43,0,.07);add(L,'usbb',usb(),-.08,.93);k.put(L,lock(),-.34,.89);lab(L,'USB-C B',-.72,.89,0,.07);
 {const p3=[[0,.17],[.15,0],[0,-.17]],p5=[[-.03,.18],[.11,.13],[.17,0],[.11,-.13],[-.05,-.18]],X=(p)=>{const o=xlr(p);o.rotation.z=-LEAN*.9;return o};add(L,'xlr1',X(p3),-.21,.16);add(L,'xlr2',X(p3),-.2,-.78);add(L,'talkback',X(p5),-.19,-1.73);lab(L,'①',-.86,-.13,'xlr1',.09);lab(L,'②',-.86,-1.06,'xlr2',.09);lab(L,'AUDIO IN',-.72,-.42,'xlr1',.075)}
 screw(L,.5,-1.36,.08);k.put(L,k.rbox(.98,.4,.016,.09,'#050606'),-.24,-2.56,-.004);
 add(L,'mic',jack(),-.49,-2.56);add(L,'phones',jack(),0,-2.56);
 const head=(f,x,y)=>{const o=new T.Group,a=new T.Shape;a.absarc(0,0,.055,0,PI);a.absarc(0,0,.042,PI,0,true);o.add(k.ext(a,.004,ink,0));for(const s of[-.048,.048])k.put(o,k.rbox(.024,.05,.004,.008,ink),s,-.015,0);k.put(f,o,x,y,.014)};head(L,-.18,-2.44);if(has('talkback'))head(L,-.78,-1.44);
 {const o=new T.Group;o.add(k.rbox(.035,.065,.004,.016,ink));k.put(o,k.box(.01,.04,.004,ink),0,-.05,0);k.put(o,k.box(.05,.009,.004,ink),0,-.07,0);k.put(L,o,-.33,-2.43,.014)}

 /* Camera housing, tapering to the lens. The 4K models are 1.15 inch shorter */
 const F=ef?-3.3:-2.36;
 {const Z=[[.35,2.85,2.95,-2.3,.8],[.05,2.62,2.74,-2.3,.85],[-.2,2.5,2.62,-2.3,.88],[-1.02,2.42,2.56,-2.3,.85],[F+.05,2.14,2.3,-2.28,.75],[F,2.09,2.25,-2.23,.71],[F-.001,1.7,1.9,-1.9,.5]],A=Z.map(z=>loop(half(z[1]*NW,z[2],z[3],z[4],10)));
  root.add(surf(Z.length-1,A[0].length-1,(i,j)=>[A[i][j][0],A[i][j][1],Z[i][0]],body,false));
  const f=k.face(root,'right',0,0,F);k.put(f,k.rbox(3.9*NW**.5,4.26,ef?.35:.2,.62,'#050606',.02),0,0,-.02);k.put(f,k.rbox(3.8*NW**.5,4.16,.03,.58,body,.012),0,0,ef?.33:.18);
  // side vents: a dark recess with twelve slats that follows the taper
  const ang=NW*(2.42-2.14)/(-1.02-F-.05),zf=ef?-2.08:-1.72;for(const s of[-1,1]){const g=k.group(root,s*2.42*NW,0,-1.02);g.rotation.y=s*Math.atan(Math.abs(ang));const h=k.face(g,s>0?'rear':'front',0),W=(-1.02-zf),n=x=>s>0?x:-x,o=[[0,1.84],[W*.8,1.76],[W,1.5],[W,.12],[W*.65,-.35],[0,-.95]].map(([x,y])=>[n(x),y]);k.put(h,k.plate(s>0?o.reverse():o,.02,pit),0,0,-.005);
   for(let i=0;i<12;i++){const y=1.55-i*.185,w=y>.1?W*.86:W*.86*(1-(.1-y)/1.35),b=k.box(w,.055,.09,'#24282a');b.rotation.x=.5;k.put(h,b,n(.04+w/2),y,.03)}}
  // 6K or 4K badge
  {const h=k.group(root,2.42*NW,0,-1.02);h.rotation.y=Math.atan(Math.abs(ang));const e=k.face(h,'rear',0);const x=ef?.95:.78;k.put(e,k.frame(.6,.33,.01,.025,.05,'#8f9699'),x,-1.31,.0);k.put(e,k.text(ef?'6K':'4K',{h:.24,color:'#8f9699'}),x,-1.3,.008)}}
 /* Lens mount */
 {const f=k.face(root,'right',0,0,ef?F-.35:F-.2),g=new T.Group,ro=ef?1.33:1.13,ri=ef?.94:.755,scr=(l,r,z)=>l.forEach(([x,y])=>{k.put(g,k.cyl(r,.02,st),x,y,z);k.put(g,k.cyl(r*.55,.023,'#24282a',{seg:6}),x,y,z)});
  k.put(f,k.cyl(1.5,.008,'#060707',{seg:80}),0,0,.006);for(const x of[-1.44,1.44])for(const y of[1.66,-1.68]){k.put(f,k.cyl(.17,.006,pit),x,y,.006);k.put(f,dscrew(.15),x,y,.004)}
  const top=ef?.18:.15;g.add(k.ring(ro+.06,ri,.05,'#0c0d0e'));k.put(g,k.ring(ro,ri,top-.05,st),0,0,.05);k.put(g,k.ring(ro-.02,ro-.035,.004,'#5d6365'),0,0,top);k.put(g,k.cyl(ri,.01,pit),0,0,.012);
  for(const [r,a]of[[ri,.02],[ri*.95,.0],[ri*.88,-.0]])k.put(g,k.ring(r,r-.05,.05+a,'#101213'),0,0,.015);
  for(let i=0;i<3;i++){const a=i*2*PI/3+(ef?.6:.95),s=new T.Shape;s.absarc(0,0,ri+.005,a,a+.95);s.absarc(0,0,ri*.88,a+.95,a,true);k.put(g,k.ext(s,.04,ef?st:'#17191b',.006),0,0,top-.06)}
  if(ef){scr([[-.94,.75],[.94,.75],[-.94,-.72],[.94,-.72]],.09,top);k.put(g,k.cyl(.045,.012,'#a4110d'),0,1.17,top);k.put(g,k.cyl(.04,.05,st),1.17,0,top)}
  else{scr([[-.59,.77],[.59,.77],[-.59,-.77],[.59,-.77]],.095,top);k.put(g,k.cyl(.035,.012,'#a4110d'),-.94,.33,top);k.put(g,k.cyl(.04,.05,st),.95,0,top)}
  const n=ef?8:11;for(let i=0;i<n;i++){const a=-q+(i-(n-1)/2+(ef&&i>2?.35:0))*(ef?.115:.16);k.put(g,k.cyl(.024,.05,gold,{seg:12}),Math.cos(a)*ri*.84,Math.sin(a)*ri*.84,.04)}
  const [w,h]=ef?[.909,.511]:[.512,.287];k.put(g,k.rbox(w+.42,h+.62,.012,.06,'#1d2022'),0,0,.02);k.put(g,k.screen(w,h,256,(c,W,H)=>{const l=c.createLinearGradient(0,H,W,0);[[0,'#3a2f6e'],[.35,'#6a4a53'],[.6,'#4f5a50'],[1,'#2f5a52']].forEach(([o,x])=>l.addColorStop(o,x));c.fillStyle=l;c.fillRect(0,0,W,H)}),0,0,.036);
  k.part(ef?'mountef':'mount',k.put(f,g,0,0,.005),{zoom:12});
  const b=k.plate([[-.16,.4],[-.1,.46],[.14,.46],[.18,.4],[.18,-.4],[.14,-.46],[-.1,-.46],[-.16,-.4]],.16,'#0f1112',.03);k.part('lensrel',k.put(f,b,ro+.2,0,.01),{press:1,zoom:9})}

 /* Tally light with its clip-on number */
 {const g=k.group(null,0,0,0),red=k.mat('#c4160e',{emissive:'#a30e07',roughness:.25}),Y=[[2.5,.99,-.66,.42],[3.1,.93,-.66,.3],[3.42,.87,-.645,.11],[3.57,.83,-.56,.02],[3.65,.76,-.46,-.05],[3.67,.68,-.42,-.09]],
   S=Y.map(([y,w,a,b])=>{const r=.09,o=[];for(const [cx,cz,s]of[[w-r,b-r,0],[-w+r,b-r,1],[-w+r,a+r,2],[w-r,a+r,3]])for(let i=0;i<=5;i++){const t=(s+i/5)*q;o.push([cx+Math.cos(t)*r,y,cz+Math.sin(t)*r])}o.push(o[0]);return o});
  g.add(surf(Y.length-1,S[0].length-1,(i,j)=>S[i][j],red,true));{const e=S.at(-1).slice(0,-1);const c=surf(1,1,(i,j)=>[(i?1:-1)*.68,3.67,j?-.09:-.42],red,false);c.material=red.clone();c.material.side=T.DoubleSide;g.add(c)}
  const f=k.face(g,'right',0,0,-.655);k.put(f,k.plate([[-.72,3.42],[.72,3.42],[.8,3.3],[.84,2.68],[-.84,2.68],[-.8,3.3]],.015,k.mat('#e03a22',{emissive:'#c02a12',roughness:.2})),0,0,0);k.put(f,k.text('8',{h:.62,color:'#160403'}),0,3.06,.022);
  for(const s of[-1,1]){const h=k.face(g,s>0?'rear':'front',s*.93),o=[[-.1,3.05],[.08,3.42],[.4,3.42],[.5,3.32],[.5,2.72],[-.1,2.72]].map(([x,y])=>[s>0?x:-x,y]);const p=k.put(h,k.plate(s>0?o:o.reverse(),.02,'#2a0f0d'),0,0,-.0);p.rotation.x=-.1;p.position.set(0,.0,.3)}
  k.part('tally',g,{zoom:12,n:[0,0,-1]})}


 /* Base: fins under the housing, foot, tripod plate and labels */
 {const zf=ef?-1.8:-1.5,s=k.face(root,'rear',0),pr=[[.3,-2.1],[-zf+.38,-2.1],[-zf+.38,-2.3],[-zf+.12,-2.76],[-zf-.05,-2.84],[-1.3,-2.84],[-1.3,-2.5]];for(const o of[-1,1]){k.put(s,k.plate(pr,.45,body,.05),0,0,o>0?1.0:-1.45)}k.put(root,k.box(2.1,.5,1.9,pit),0,-2.5,.35);
  for(let i=0;i<=13;i++)k.put(s,k.plate([[.55,-2.35],[-zf+.34,-2.35],[-zf+.1,-2.78],[-zf-.05,-2.83],[.55,-2.83]],.05,'#17191b',.006),0,0,-1.0+i*.1505);
  k.put(root,k.box(2.0,.3,.9,pit),0,-2.55,zf+.2);
  const D=k.face(root,'bottom',0,-2.82);// local y = world -z or z depending on the kit; placed by world position below
  const plate=k.group(root,0,-2.82,0);plate.rotation.x=q; // local x = x, y = z, z = down
  plate.add(k.plate([[-1.21,-.66],[-1.08,-.79],[1.08,-.79],[1.21,-.66],[1.1,1.3],[.95,1.46],[-.95,1.46],[-1.1,1.3]],.08,'#0a0b0c',.015));
  for(const x of[-.9,-.75,-.6,-.45,-.3,.3,.45,.6,.75,.9])k.put(plate,k.rbox(.06,Math.abs(x)>.8?1.3:1.95,.006,.03,pit),x,.33,.078);
  for(const [x,z]of[[-.92,-.45],[.92,-.45],[-.86,1.13],[.86,1.13]])k.put(plate,k.screw(.085),x,z,.076);
  for(const [z,r]of[[-.3,.125],[.31,.1875],[.9,.125]]){const g=k.group(plate,0,z,.076);g.add(k.ring(r+.08,r,.012,st),k.cyl(r,.004,'#000000'));for(let i=0;i<3;i++)k.put(g,k.ring(r,r-.016,.003,'#5d6365'),0,0,.002+i*.003)}
  const U=k.group(lean,0,-2.9,0);U.rotation.x=q;for(const s of[-1,1]){k.put(U,k.plate((s>0?[[1.4,.85],[2.9,.98],[3.1,1.2],[3.1,1.62],[1.35,1.62],[1.3,1.0]]:[[-1.4,.85],[-1.3,1.0],[-1.35,1.62],[-3.1,1.62],[-3.1,1.2],[-2.9,.98]].reverse()),.02,'#0e1011'),0,0,-.02);k.put(U,k.screw(.09),s*1.62,1.35,.0)}
  const t=k.text('Blackmagic Studio Camera '+{'6kpro':'6K Pro','4kprog2':'4K Pro G2','4kpro':'4K Pro','4kplusg2':'4K Plus G2','4kplus':'4K Plus'}[model],{h:.09,color:'#aab0b2'});t.scale.y*=-1;t.traverse(o=>{if(o.material)o.material.side=T.DoubleSide});k.put(U,t,-2.3,1.1,.006);t.scale.x*=-1;t.scale.y*=1}

 /* Sun hood: hangs on the top edge of the screen frame; opens out from flat */
 {const g=k.group(lean,0,.1,DZ-.02),m=k.mat('#0c0d0e',{roughness:.8,side:T.DoubleSide});g.add(k.ext(sh([[-3.4,2.85],[3.4,2.85],[3.4,-2.8],[-3.4,-2.8]],[[-3.0,2.45],[3.0,2.45],[3.0,-2.35],[-3.0,-2.35]]),.09,'#0c0d0e',.02));k.put(g,k.rbox(.9,.22,.12,.05,'#17191b'),0,-2.72,.03);
  const lid=k.group(g,0,2.72,.12);k.put(lid,k.rbox(6.7,5.1,.05,.12,m),0,-2.55,.03);const fl=[-1,1].map(s=>{const h=k.group(g,s*3.3,0,.1);h.add(k.mesh(new T.ExtrudeGeometry(k.shape([[0,2.5],[-s*4.5,2.28],[-s*4.6,2.0],[-s*1.0,-2.45],[0,-2.5]]),{depth:.03,bevelEnabled:false}),m));return[h,s]});
  k.part('sunhood',g,{zoom:20,az:-.5,el:.3});
  hoodSet=f=>{g.visible=f>.01;lid.rotation.x=-lerp(0,1.5,f);fl.forEach(([h,s])=>h.rotation.y=s*lerp(.02,1.52,ease(f*1.2-.2)))};hoodSet(0)}
}

const intro=t=>'Every button, connector and menu setting of the '+t+', explained from the official manual.';
const tasks=[
 {n:'Change the gain',say:'lower gain, raise gain, iso, sensitivity, too dark, noise, versterking, lichtgevoeligheid',steps:['Tap the gain indicator at the top of the screen.','Tap a preset, or use the slider or the arrows for steps of 1/3 stop. You can also turn the settings dial.','0 dB is the best setting. 10 dB and 18 dB are very good in low light.'],c:['lcd','dial'],go:'Gain',p:[17,39]},
 {n:'Open or close the iris',say:'aperture, exposure, too bright, too dark, diafragma, belichting',steps:['Turn the settings dial counterclockwise to open the iris.','Turn it clockwise to close the iris.'],c:['dial'],go:'Iris',p:[17,37]},
 {n:'Let the camera set the exposure',say:'auto exposure, automatic iris, automatische belichting',steps:['Tap the iris indicator at the top of the screen.','Tap Auto exposure and choose what the camera may change.'],c:['lcd'],go:'Iris',p:[37,38]},
 {n:'Set the white balance automatically',say:'awb, white card, colours look wrong, witbalans',steps:['Tap the white balance indicator and tap AWB.','Fill the square in the middle of the picture with a white or grey card.','Tap Update WB.'],c:['lcd'],go:'WB and tint',p:[41,42]},
 {n:'Record to a USB-C disk',say:'start recording, opnemen, ssd',steps:['Connect the disk to a USB-C port.','Tap the record button at the bottom of the screen.','Tap it again to stop.'],c:['usba','lcd'],go:'Record button',p:[21,43]},
 {n:'Format a USB-C disk',say:'erase, wissen, ssd formatteren',steps:['Tap a storage indicator at the bottom of the screen.','Tap Format and choose the drive.','Choose OS X Extended or exFAT and tap Format drive.','Check that the right drive is shown and tap Format drive again.','Hold Format drive for three seconds, then tap OK.'],c:['lcd'],go:'Storage indicators',p:[22,23,24]},
 {n:'Show what is overexposed',say:'zebra, clipping, too bright, overbelicht',steps:['Tap the monitor icon at the top left of the screen.','Tap Zebra and tap the switch at the bottom left.','Set the level with the slider.'],c:['lcd'],go:'Monitor icon',p:[27]},
 {n:'Check the focus',say:'sharp, blurry, zoom in, magnify, scherpstellen, peaking',steps:['Double tap the screen where you want to look closer. Drag to move around.','Double tap again to go back.','Turn the PEAKING dial to change how strongly sharp edges are marked.'],c:['lcd','peaking'],p:[19,47]},
 {n:'Focus automatically',say:'autofocus, scherpstellen',steps:['Press F2, unless you gave that button another job. The lens must support autofocus.'],c:['f2'],go:'Set function button',p:[19]},
 {n:'Change the ND filter',say:'neutral density, too bright, nd filter wisselen, grijsfilter',steps:['Press F3 to step through the built-in ND filters.'],c:['f3nd'],go:'ND filter indicator',p:[19],m:['6kpro']},
 {n:'See the switcher’s program picture',say:'return feed, pgm, what is on air, retourbeeld',steps:['Hold the button to see the return feed. Let go to return to your own picture.','Press it twice to keep the return feed on, and once more to go back.'],c:['pgm'],p:[13,19],m:SDI},
 {n:'Make the tally light work with an ATEM switcher',say:'camera id, camera number, red light, tally werkt niet',steps:['Find out which SDI input of the switcher this camera is connected to.','Open the menu, go to Setup and set the ATEM camera ID to that number.','Over HDMI you do not need to set it.'],c:['tally','sdiout','sdiin'],go:'ATEM camera ID',p:[13,71],m:SDI},
 {n:'Switch on phantom power',say:'48 volt, condenser microphone, fantoomvoeding, microphone has no sound',steps:['Plug in the XLR cable first.','Open the menu and go to Audio.','Set the audio input to XLR and tap the phantom power switch for that input.','Switch it off when you no longer use a microphone that needs it.'],c:['xlr1','xlr2'],go:'XLR phantom power',p:[65,66],m:PRO},
 {n:'Change the menu language',say:'taal wijzigen, dutch, english',steps:['Open the menu and go to Setup.','Tap Language and choose one from the list.','Tap Update.'],c:['lcd'],go:'Language',p:[68]}
];

Guide(BMLive({
 title:'Blackmagic Studio Camera 6K Pro',maker:'Blackmagic Design',intro:intro('Studio Camera 6K Pro'),example:'tally',
 manual:{url:'https://documents.blackmagicdesign.com/UserManuals/BlackmagicStudioCameraManual4k.pdf',name:'Blackmagic Studio Cameras manual',date:'March 2025',size:'93 MB',offset:0},
 sources:[{n:'Blackmagic Studio Camera tech specs (shape and size of the 3D model only)',url:'https://www.blackmagicdesign.com/products/blackmagicstudiocamera/techspecs'},{n:'Blackmagic press photo of the Studio Camera 4K Pro, back (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-pro/blackmagic-studio-camera-4k-pro-back@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Pro, left (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-pro/blackmagic-studio-camera-4k-pro-left@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Pro, right (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-pro/blackmagic-studio-camera-4k-pro-right@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Plus, back (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-plus/blackmagic-studio-camera-4k-plus-back@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Plus, left (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-plus/blackmagic-studio-camera-4k-plus-left@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Plus, right (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-plus/blackmagic-studio-camera-4k-plus-right@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Plus G2, rear (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-plus-g2/blackmagic-studio-camera-4k-plus-g2-rear@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Plus G2, left (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-plus-g2/blackmagic-studio-camera-4k-plus-g2-left@2x.jpg'},{n:'Blackmagic press photo of the Studio Camera 4K Plus G2, right (shape and connector places only)',url:'https://images.blackmagicdesign.com/images/media/press-images/blackmagic-studio-camera-4k-plus-g2/blackmagic-studio-camera-4k-plus-g2-right@2x.jpg'}],
 models:[['6kpro','6K Pro'],['4kprog2','4K Pro G2'],['4kpro','4K Pro'],['4kplusg2','4K Plus G2'],['4kplus','4K Plus']].map(([id,n])=>({id,n,over:{title:'Blackmagic Studio Camera '+n,intro:intro('Studio Camera '+n)}})),
 dist:19,center:[0,.3,0],floor:-2.92,
 views:{screen:{n:'Screen side',az:-18,el:12},lens:{n:'Lens side',az:212,el:12},left:{n:'Left panel',az:-90,el:4,d:14,t:[-2,0,0]},right:{n:'Right panel',az:90,el:4,d:14,t:[2,0,0]},top:{n:'From above',az:-20,el:55},under:{n:'Underside',az:20,el:-50}},
 door:{open:'Fit the sun hood',close:'Take the sun hood off',set:f=>hoodSet(f)},
 groups:[{id:'left',n:'Left of the screen',zoom:9},{id:'right',n:'Right of the screen',zoom:9},{id:'screen',n:'Screen',zoom:13},{id:'body',n:'Body',zoom:14},{id:'hood',n:'Sun hood',zoom:20,open:1},{id:'front',n:'Lens side',zoom:12},{id:'cleft',n:'Left connector panel',zoom:8},{id:'cright',n:'Right connector panel',zoom:8}],
 controls,tasks,menus:{title:'Menus',intro:'Tap the menu icon at the top right of the touchscreen, or press the settings dial. Swipe left or right for more pages.',...menus},gaps,build
},{base:'st'}));
})();
