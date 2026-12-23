/* ATEM Mini, Mini Pro, Mini Pro ISO, Mini Extreme, Mini Extreme ISO, Mini Extreme ISO G2 and ATEM SDI, SDI Pro ISO, SDI Extreme ISO.
   Explanations: ATEM Mini manual (June 2026) and ATEM SDI manual (June 2026); PDF page = printed page.
   Shape: the maker's dimension and connection drawings. Panel positions: drawings on Mini pages 8, 9 and 40. */
{
const MAN={
 mini:{name:'ATEM Mini manual (PDF)',date:'June 2026',size:'2,341 pages in 13 languages',url:'https://documents.blackmagicdesign.com/UserManuals/ATEM_Mini_Manual.pdf',offset:0},
 sdi:{name:'ATEM SDI manual (PDF)',date:'June 2026',size:'2,042 pages in 13 languages',url:'https://documents.blackmagicdesign.com/UserManuals/ATEM_SDI_Manual.pdf',offset:0}};
const SRC=s=>[{n:"Maker's technical specifications: size, photos and connection drawings (used for the shape only)",url:`https://www.blackmagicdesign.com/products/${s?'atemsdi':'atemmini'}/techspecs`}];
const groups=[{id:'src',n:'Sources',zoom:7},{id:'trans',n:'Transitions',zoom:7},{id:'keys',n:'Picture in picture and keys',zoom:7},{id:'audio',n:'Audio',zoom:7},{id:'mode',n:'Audio modes and settings',zoom:7},{id:'cam',n:'Camera control',zoom:7},{id:'bus',n:'Select bus and macros',zoom:7},{id:'replay',n:'Replay',zoom:6},{id:'rec',n:'Record, stream and video out',zoom:7},{id:'vid',n:'Rear: video',zoom:6},{id:'snd',n:'Rear: audio',zoom:6},{id:'pwr',n:'Rear: power and data',zoom:6}];

/* ---------- explanations. s: SDI manual, e: Extreme panel, b: basic model without record and stream buttons ---------- */
function text(s,e,b){
 const P=(m,d)=>s?d:m,V=s?'SDI':'HDMI',N=e?8:4,X={};
 X.src={n:`Input buttons 1 to ${N}`,label:`1 to ${N}`,g:'src',what:`Choose the camera or other ${V} source. The lit red button is on air.`,pos:[['Cut bus mode','The default: a press puts the source on air straight away'],['Program preview mode','A press only lines the source up; CUT or AUTO then puts it on air']],use:'Choose the switching mode in ATEM Setup.',p:P([9,12,62,63],[10,37,38])};
 if(e){X.mp={n:'Media players 1 and 2',label:'MP1, MP2',g:'src',what:'Put the graphic that is loaded in media player 1 or 2 on air, like any other source.',use:'Load stills into the media pool with ATEM Software Control first.',p:P([18,94,95],[15,67,68])};
  X.ssrc={n:'SuperSource',label:'S/SRC',g:'src',what:'Puts the SuperSource on air: several sources arranged in boxes in one picture.',use:'Set up the boxes and the background in ATEM Software Control, then use this button to show the result.',p:P([44,45],[34,35,36])}}
 else X.still={n:'Still',label:'STILL',g:'src',what:'Puts the graphic that is loaded in the media player on air.',use:'Load stills into the media pool with ATEM Software Control first.',p:P([18,94,95],[15,67,68])};
 X.black={n:'Black',label:'BLACK',g:'src',what:'Puts black on air. The switcher makes this source itself.',p:P(67,42)};
 X.cut={n:'Cut',label:'CUT',g:'trans',what:'Selects an instant change, with no effect between the two sources.',use:'In the default mode, press CUT and then the input you want. In program preview mode, CUT swaps preview and program.',p:P([12,62,63],[10,37,38])};
 X.auto={n:'Auto',label:'AUTO',g:'trans',what:'Selects a change with the chosen effect and duration.',use:'In the default mode, choose an effect and a duration, press AUTO and then the input you want.',p:P([12,13],[10,11])};
 X.ftb={n:'Fade to black',label:'FTB',g:'trans',what:'Fades the whole picture to black, with every layer on it. The button flashes until you press it again to fade back up. The master audio can fade along.',p:P(17,15)};
 X.dur={n:'Transition duration',label:'0.5, 1.0, 1.5, 2.0',g:'trans',what:'Sets how many seconds the effect takes.',p:P([13],[10,11])};
 X.eff={n:'Transition effects',label:'MIX, DIP and picture buttons',g:'trans',what:'Choose the effect that AUTO uses.',pos:[['MIX','Gradual dissolve between two sources'],['DIP','Dissolve through a third source or color'],...(e?[['Push up or sideways','The new picture pushes the old one away'],['Squeeze up or sideways','The old picture is squeezed away by the new one'],['Circle, square, diagonals','Wipes along that shape']]:[['Push','The new picture pushes the old one off the screen'],['Squeeze','The new picture squeezes the old one away']]),['Horizontal and vertical wipe','A straight edge moves across the picture']],p:P([13,14],[11])};
 X.pip={n:'Picture in picture',label:'ON, OFF and position buttons',g:'keys',what:`Shows a second source in a small window on top of the picture. ${s?'':'By default '}${s?'By default this is input 1':'this is input 1'}.`,pos:[['ON, OFF','Show or hide the window'],['Corner buttons','Put the window in one of the four corners'],...(e?[['Side box','One box beside the picture'],['Dual boxes','Two sources over the background']]:[])],use:'ATEM Setup decides whether the window stays or leaves with the next transition. Other sources, sizes and positions are set in ATEM Software Control.',p:P([16,128],[13,14,104])};
 X.key={n:e?'Key 1':'Key',label:e?'KEY 1 ON, OFF':'KEY ON, OFF',g:'keys',what:'Turns the upstream key on or off, for example a green screen shot or a title over the picture.',use:e?'This model has four upstream keys. The buttons work key 1; use a macro or ATEM Software Control for the others.':'Set the key up in ATEM Software Control first.',p:P([16,17],[14])};
 if(e)X.dsk={n:'Downstream key 1',label:'DSK 1 ON, OFF',g:'keys',what:'Turns downstream key 1 on or off. A downstream key is a layer on top of everything else, such as a logo.',p:P([40,41,69],[32,33,44])};
 X.micb={n:'Microphone on and off',label:'MIC 1, MIC 2: ON, OFF',g:'audio',what:'Put each microphone input in the mix or take it out. ON lights red while the microphone is in the mix.',p:P([8,9,14],[8,12])};
 X.micl={n:'Microphone level',label:'▲ ▼',g:'audio',what:'Raise or lower the level of that microphone.',p:P([8,14],[8,12])};
 X.aon={n:'Input audio on and off',label:'ON, OFF',g:'audio',what:`Turn the sound of each ${V} input on or off in the mix. ON keeps the sound in the mix even when that camera is not on air.`,p:P(14,12)};
 X.afv={n:'Audio follows video',label:'AFV',g:'audio',what:'Lets you hear an input only while its picture is on air.',p:P(15,12)};
 X.arst={n:'Reset audio level',label:'RESET',g:'audio',what:'Puts the level of that input back to its default.',p:P([14,15],[12,13])};
 X.alev={n:'Input audio level',label:'▲ ▼',g:'audio',what:'Raise or lower the level of that input.',pos:[['▲','More sound'],['▼','Less sound']],use:'ATEM Software Control has faders, an equalizer and dynamics for finer work.',p:P(14,12)};
 if(e){X.hp={n:'Headphone buttons',label:'MUTE, RESET, ▲ ▼',g:'audio',what:'Control the headphone output only.',pos:[['MUTE','Silences the headphones, so a presenter can speak without hearing the program'],['RESET','Returns to the default level'],['▲ ▼','Headphone level']],p:P([15,40],[13,32])};
  X.camsel={n:'Camera control: what to adjust',label:'GAIN, FOCUS, BLACK, SHUT',g:'cam',what:'Choose which setting of that camera the arrows below change. The chosen button lights green. With nothing chosen, the arrows change the iris.',pos:[['GAIN','Camera gain or ISO'],['FOCUS','Focus of an electronic lens; hold for three seconds for auto focus'],['BLACK','Black level'],['SHUT','Shutter']],warn:'If you press nothing for three seconds, the buttons go back to iris.',p:P([41,42,43],[33,80,81])};
  X.camadj={n:'Camera control: change it',label:'▲ ▼',g:'cam',pos:[['▲','More gain or a higher black level; opens the iris or the shutter'],['▼','Less gain or a lower black level; closes the iris or the shutter']],what:'Raise or lower the chosen camera setting; the iris if nothing is chosen. Press both together for auto exposure.',p:P([41,42,43],[33,80,81])};
  X.busd={n:'Select bus: where the source goes',label:'K1 LUM to STING',g:'bus',what:'Choose what you want to assign a source to: a key type of upstream key 1 or 2, a downstream key, a DVE, or the source used by the dip, wipe, logo or stinger.',use:'Press this row first, then pick the source in the row above. For example K1 LUM, then input 2.',p:P(41,33)};
  X.buss={n:'Select bus: source',label:'1 to 8, MP1, MP2, COL1, COL2, BARS, BLACK',g:'bus',what:'Choose the source for the item selected in the row below. You can pick any input, media player, color generator, color bars or black.',p:P(41,33)};
  X.macro={n:'Macros 1 to 6',label:'MACRO 1 to 6',g:'bus',what:'Each button runs a recorded series of switcher actions. A button flashes while its macro waits for you to continue.',use:'Record macros in ATEM Software Control and store them in the first six slots.',p:P([43,107,112],[34,83,88])}}
 if(!b){X.recb={n:'Record and stop',label:'REC, STOP',g:'rec',what:'Record the program to a disk on the USB-C port and stop again. REC is red while recording.',pos:[['Slow red flashing','The disk is almost full'],['Fast red flashing','The disk is too slow and frames are being lost']],p:P([30,31],[22])};
  X.disk={n:'Disk light',label:'DISK',g:'rec',what:'Shows the state of the recording disk: green when it is ready and red while it records.',p:P([30,31],[22])};
  X.onair={n:'Stream on air and off',label:'ON AIR, OFF',g:'rec',what:'Start and stop the live stream directly from the switcher.',use:'Enter the platform and stream key once in ATEM Software Control. The switcher remembers them, even after a power cycle.',p:P([30,35],[21])};
  X.vout={n:'Video out buttons',label:`1 to ${N}${e?', CLEAN, PVW':''}, M/V, PGM`,g:'rec',what:`Choose what the ${V} ${e||s?'output 1':'output'} shows.`,pos:[[`1 to ${N}`,'That input'],...(e?[['CLEAN','The program without some of its key layers'],['PVW','The preview']]:[]),['M/V','The multiview with all sources on one screen'],['PGM','The program']],p:P(34,31)}}
 X.dc={n:'Power input',label:'POWER',g:'pwr',what:'12 V input with a locking ring, so the plug cannot be pulled out by accident.',use:'Screw the ring of the plug tight.',warn:s&&!b?'The ISO models use a stronger power supply. Use the one that came with your switcher.':'Use the power supply that came with your switcher.',p:6};
 X.eth={n:'Ethernet',label:'ATEM CONTROL',g:'pwr',what:b?'Connects the switcher to a computer or network for ATEM Software Control.':'Connects the switcher to a network: control with ATEM Software Control and direct streaming to the internet, over one cable.',p:b?P([137,142],[112,117]):P([35,137],[17,112])};
 X.usb={n:e?'USB ports A and B':s?'USB port':'USB output',label:e?'USB A, USB B':s?'USB A':'USB OUT',g:'pwr',what:`USB-C. A computer sees the switcher as a webcam and microphone.${b?'':' You can also connect a recording disk, or a phone whose internet connection the switcher then uses for streaming.'}`,use:e?'With two ports you can record to a disk and use the webcam output or a phone at the same time.':'It is also used to update the switcher with ATEM Setup.',p:e?P([10,30,39,40],[8,21,22,32]):b?P([10,126],[8,102]):P([10,30,39],[8,21,22])};
 X.vin={n:`${V} inputs 1 to ${N}`,label:s?`SDI INPUTS 1 to ${N}`:`1 to ${N}`,g:'vid',what:`Connect cameras, computers or players here. The first ${V} input you connect sets the video standard of the switcher; inputs with another format are converted to match.`,p:s?6:6};
 X.vot=s?{n:e?'SDI outputs 1 to 4':'SDI outputs 1 and 2',label:'SDI OUTPUTS',g:'vid',what:'Send a picture to a monitor, projector or recorder. Output 1 shows the program unless you choose something else.',use:'Route any output from the output menu in ATEM Software Control'+(b?'.':', or output 1 with the video out buttons.'),p:b?[7,97]:[7,31,97]}
  :{n:e?'HDMI outputs 1 and 2':'HDMI output',label:e?'HDMI OUT 1, HDMI OUT 2':'HDMI OUT',g:'vid',what:e?'Send a picture to a monitor, projector or recorder. By default output 1 shows the program and output 2 the multiview.':b?'Sends a picture to a monitor or projector.':'Sends a picture to a monitor or projector. By default it shows the multiview.',use:b?'Choose what it shows with the output menu in ATEM Software Control.':'Choose what it shows with the video out buttons or the output menu in ATEM Software Control.',p:b?[7,121]:[7,34,121]};
 X.mic={n:'Microphone inputs 1 and 2',label:'MIC 1, MIC 2',g:'snd',what:'3.5 mm inputs for a microphone, or for a line source such as a music player.',use:'Set each input to microphone or line in the audio settings of ATEM Software Control.',warn:'If a line source is set to microphone, it sounds far too loud.',p:P([8,114,115],[8,91])};
 if(e)X.phones={n:'Headphone output',g:'snd',what:'3.5 mm output to listen to the mix on headphones.',use:'Set the level with the headphone buttons on the panel.',p:P(40,32)};
 return X}

/* ---------- ATEM Mini Extreme ISO G2 has its own panel ---------- */
const G2={
 src:{n:'Source buttons 1 to 10',label:'1 to 10',g:'src',what:'A press puts that source on air at once. The red button is on air.',pos:[['Red','On air'],['Green','Chosen on preview, while PVW is on']],use:'You can map other sources to the buttons, and give the buttons a color, in ATEM Setup.',p:[10,19,126,127]},
 pvw:{n:'Preview',label:'PVW',g:'src',what:'Lets the source buttons pick the next source without putting it on air.',pos:[['Hold','Pick a preview source while you hold it'],['Double-press','Stays on until the next cut']],p:[19]},
 cut:{n:'Cut',label:'CUT',g:'trans',what:'Swaps preview and program at once.',p:[10,19,20]},
 auto:{n:'Auto',label:'AUTO',g:'trans',what:'Runs the chosen transition from program to preview. The button is red and the lights beside the fader run along with it.',use:'It starts as a one second mix. Change the type with TRANS or in ATEM Software Control.',p:[20]},
 fader:{n:'Fader bar',g:'trans',what:'Runs the transition by hand. The lights beside it show how far you are.',use:'Push it from one end to the other. The next move, in the other direction, goes back.',p:[20]},
 ftb:{n:'Fade to black',label:'FTB',g:'trans',what:'Fades the whole picture to black, with every layer on it. The button flashes until you press it again.',p:[17]},
 bkgd:{n:'Background',label:'BKGD',g:'trans',what:'Makes the next transition change the background. Without it, only the tied keys change.',p:[68,69]},
 kon:{n:'Key on air',label:'KEY 1 ON to KEY 4 ON',g:'keys',what:'Cut each upstream key on or off air. A lit button shows that the key is on air.',p:[17,69]},
 ktie:{n:'Key tie',label:'KEY 1 TIE to KEY 4 TIE',g:'keys',what:'Link an upstream key to the next transition, so it goes on or off air together with it.',p:[68,159]},
 dtie:{n:'Downstream key tie',label:'DSK 1 TIE, DSK 2 TIE',g:'keys',what:'Links a downstream key to the next transition and shows it on preview.',p:[69,160]},
 dcut:{n:'Downstream key cut',label:'DSK 1 CUT, DSK 2 CUT',g:'keys',what:'Puts the downstream key on or off air at once.',p:[69,160]},
 dauto:{n:'Downstream key auto',label:'DSK 1 AUTO, DSK 2 AUTO',g:'keys',what:'Fades the downstream key on or off air at its own rate.',p:[69,160]},
 macro:{n:'Macros 1 to 6',label:'MACRO 1 to MACRO 6',g:'bus',what:'Each button runs a recorded series of switcher actions.',use:'Record macros in ATEM Software Control and store them in the first six slots.',p:[43,107,112]},
 replay:{n:'Replay buttons',label:'CUE, RUN, DUMP',g:'replay',what:'Control a replay made in DaVinci Resolve on a connected computer.',pos:[['CUE','Gets the current clip or timeline ready; the button flashes'],['RUN','Plays it to air'],['DUMP','Ends the replay, with a stinger if you set one'],['DUMP twice','Stops the replay immediately']],p:[53,56]},
 aknob:{n:'Channel knobs',g:'audio',what:'Change the setting shown for that channel on the audio monitor: its level, or whatever the chosen mode shows.',use:'Send the audio monitor to an HDMI output to see what each knob does.',p:[21,22,23]},
 aon:{n:'Channel on and AFV',g:'audio',what:'The button below each knob switches the channel between audio follows video, on and off. In other modes it does what the audio monitor shows.',pos:[['White','Audio follows video'],['Red','On, or following a source that is on air'],['Dark','Off']],p:[23,24]},
 solo:{n:'Solo',label:'SOLO',g:'audio',what:'Lets you hear only this channel on the headphones. The button stays lit while solo is on.',p:[25]},
 sel:{n:'Select channel',label:'SEL',g:'audio',what:'Selects the channel you want to work on, for example to set its equalizer.',p:[25]},
 amode:{n:'Audio mode buttons',label:'LEVEL, PAN, EQ, EXP, COMP, LIM, GATE',g:'mode',what:'Choose what the ten knobs and the buttons below them control.',pos:[['LEVEL, PAN','Level and left-right position of each channel'],['EQ','Six band equalizer; press again for the filters'],['EXP','Expander'],['COMP','Compressor'],['LIM','Limiter'],['GATE','Silences sound below a set level']],use:'Press the same button again for the next page of settings.',p:[22,25,26]},
 cam:{n:'Camera control',label:'CAM',g:'mode',what:'Uses the knobs and buttons to control Blackmagic cameras. Press again for the other two pages.',p:[26]},
 transm:{n:'Transition settings',label:'TRANS',g:'mode',what:'Uses the knobs to choose a transition type and its settings. The second knob steps through mix, dip, wipe, DVE and stinger.',p:[26]},
 ssm:{n:'SuperSource settings',label:'S/SRC',g:'mode',what:'Uses the knobs to place and crop the four SuperSource boxes. The fifth page sets the art and the borders.',p:[26]},
 setm:{n:'DVE and setup',label:'DVE, SETUP',g:'mode',what:'Open the DVE settings and the setup of the switcher on the audio monitor, so you can work without ATEM Software Control.',p:[25]},
 mstr:{n:'Master',label:'MSTR',g:'mode',what:'Shows the controls for the master output and the headphone level.',p:[27]},
 alt:{n:'Alt',label:'ALT',g:'mode',what:'Shows the second set of functions. In level mode, for example, ALT shows the input gain.',p:[27]},
 bnk:{n:'Bank buttons',label:'<BNK, BNK>',g:'mode',what:'Move the ten channel strips to the previous or next ten channels.',p:[27]},
 osrc:{n:'Output source',label:'OUT 1 SRC, OUT 2 SRC',g:'rec',what:'Choose what HDMI output 1 or 2 shows: hold the button and press one of the flashing source buttons.',use:'Route the third output from the outputs menu of ATEM Software Control.',p:[8]},
 oaud:{n:'Audio monitor on an output',label:'OUT 1 AUDIO, OUT 2 AUDIO',g:'rec',what:'Show the audio monitor on that HDMI output, with the meters and the settings of the current mode.',p:[21,22]},
 omv:{n:'Multiview on an output',label:'OUT 1 M/V, OUT 2 M/V',g:'rec',what:'Show the multiview on that HDMI output.',p:[8,57]},
 recb:{n:'Record and stop',label:'REC, STOP',g:'rec',what:'Record the program to a USB-C disk or the CFexpress card and stop again.',pos:[['Slow red flashing','The disk is almost full'],['Fast red flashing','The disk is too slow and frames are being lost']],p:[30,31]},
 disk:{n:'Disk light',label:'DISK',g:'rec',what:'Shows the state of the recording disk: green when it is ready and red while it records.',p:[30,31]},
 onair:{n:'Stream on air and off',label:'ON AIR, OFF',g:'rec',what:'Start and stop the live stream directly from the switcher.',use:'Enter the platform and stream key once in ATEM Software Control.',p:[30,35]},
 dc:{n:'Power input',label:'POWER',g:'pwr',what:'Input for the supplied power adapter.',use:'Fasten the ring of the plug so it cannot come loose.',p:6},
 cfx:{n:'CFexpress card slot',label:'CFexpress',g:'pwr',what:'Takes a CFexpress card to record on, as an alternative to a USB-C disk.',p:[30,75]},
 eth1:{n:'1G and 10G Ethernet',label:'1G ETHERNET, 10G ETHERNET',g:'pwr',what:'Connect the switcher to a network for control, streaming and remote sources such as cameras that stream to it.',p:[21,35,46]},
 usb:{n:'USB ports A and B',label:'USB A, USB B',g:'pwr',what:'USB-C for a recording disk, a phone or a computer. Either port can work as a webcam output.',p:[10,30,39]},
 tb:{n:'Thunderbolt',g:'pwr',what:'Connects a computer with DaVinci Resolve for replays. Resolve reads the recordings through this port and sends the replay back.',p:[53]},
 vin:{n:'HDMI inputs 1 to 8',label:'IN 1 to IN 8',g:'vid',what:'Connect cameras, computers or players here. The first input you connect sets the video standard; other formats are converted to match.',p:6},
 vot:{n:'HDMI outputs 1 to 3',label:'OUT 1 to OUT 3',g:'vid',what:'Three outputs for monitors, projectors or recorders. Each one can show another source.',use:'Set outputs 1 and 2 with the panel buttons and output 3 in ATEM Software Control.',p:[8]},
 madi:{n:'MADI input',label:'MADI IN',g:'snd',what:'Brings many channels of digital audio in over one BNC cable, for example from an audio mixer. The audio monitor shows 16 of them.',p:[22,116]},
 xlr:{n:'Line and microphone inputs',label:'LINE/MIC 1, LINE/MIC 2',g:'snd',what:'Combination sockets that take an XLR or a 1/4 inch jack plug. Each can be set to line or microphone level, with 48 V phantom power for microphones that need it.',p:[9]},
 phones:{n:'Headphone output',g:'snd',what:'1/4 inch output to listen to the mix, or to one channel with SOLO.',p:[25,27]}};

/* ---------- settings in the software ---------- */
const menus=(s,e,b,g)=>{const P=(m,d)=>s?d:m,it=(n,what,p,o={})=>({n,what,p,...o});return {title:'Settings in the software',intro:g?'You set up this switcher with the buttons on its panel and in two free programs: ATEM Software Control and ATEM Setup.':'This switcher has no menu of its own. You change its settings in two free programs: ATEM Software Control and ATEM Setup.',tabs:[
 {n:'General and audio',p:P([113,114],[89,90]),items:[
  it('Video standard','The resolution and frame rate the switcher works in. Auto mode follows the first source you connect.',P(113,89),{warn:'Changing it clears the stills in the media pool.'}),
  it('Audio follow video','Lets the sound cut hard with the picture, or fade over a short time.',P(114,90)),
  it('Analog inputs','Sets each input for its source. A line source on a microphone setting is far too loud.',P([114,115],91),{opts:g?'Microphone, line':'Microphone, microphone with plug-in power, line'}),
  it('Split audio','Splits one mono input over both channels of the stereo mix.',P(115,91))]},
 {n:'Pictures and sources',p:P([117,118],[92,93]),items:[
  ...(b?[]:[it('Multiview','Swaps program and preview, and turns safe area guides and audio meters on or off for each view.',P(117,92))]),
  it('Source labels','Gives each input a long name of up to 20 characters and a short name of 4.',P(118,93)),
  it('HyperDeck','Links up to '+P(10,4)+' HyperDeck recorders over the network: address, input, auto roll and frame offset.',P(119,94)),
  it('Bus mapping','Lets another output follow the program, but with other sources in place of the ones you choose.',P([119,120],95),{warn:'Follower outputs only cut; they do not show transitions.'}),
  it('Tally','Turns the tally signals for program and preview on or off.',P(120,96)),
  it('Output source','Chooses what each output shows, from the output menu.',P(121,97))]},
 {n:'Save and restore',p:P([121,122,123],[98,99]),items:[
  it('Save as','Saves all settings, or only the blocks you tick, to your computer.',P(122,98)),
  it('Restore','Loads a saved file, whole or in part.',P(123,99)),
  it('Startup state','Makes the switcher start with the current settings each time. You can clear it again.',P(123,99))]},
 {n:'ATEM Setup',p:P([126,127,128],[102,103,104]),items:[
  it('Update','Updates the switcher over USB or Ethernet when your computer has newer software.',P(126,102)),
  ...(g?[it('Button mapping','Decides which source sits on which program button, and the color of the button.',[126,127])]:[]),
  it('Date and time','Set by a time server or by hand, so recordings get the right date.',P(128,103)),
  it('Network','Automatic address (DHCP) or a fixed one.',P(128,104)),
  ...(b?[]:[it('Connection priority','Chooses which connection is used for streaming if both Ethernet and a phone are connected.',P(128,104))]),
  ...(g?[]:[it('Switching mode','Decides what the input buttons do.',P([62,63,128],[37,38,104]),{opts:'Cut bus (default), program preview'}),
  it('Picture in picture keyer','Decides whether the small window stays when you switch, or leaves with the next transition.',P(128,104),{opts:'Drop with transition, stay on with transition'}),
  it('Chroma keyer','The same choice for the upstream key.',P(129,105),{opts:'Drop with transition, stay on with transition'})]),
  it('Security','Adds users with a password and their rights to shared folders.',P(129,105))]}]}};

/* ---------- pictures on the buttons ---------- */
const ic=f=>(g,w,h)=>{g.fillStyle='#0b0c0d';g.fillRect(0,0,w,h);g.fillStyle='#dfe3e2';f(g,w,h,(x,y,a,b)=>g.fillRect(x*w,y*h,a*w,b*h),p=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*w,y*h):g.moveTo(x*w,y*h));g.closePath();g.fill()})};
const I={tl:ic((g,w,h,r)=>r(.06,.08,.44,.42)),tr:ic((g,w,h,r)=>r(.5,.08,.44,.42)),bl:ic((g,w,h,r)=>r(.06,.5,.44,.42)),br:ic((g,w,h,r)=>r(.5,.5,.44,.42)),side:ic((g,w,h,r)=>r(.08,.28,.4,.44)),dual:ic((g,w,h,r)=>{r(.06,.26,.42,.48);r(.52,.26,.42,.48)}),
 wv:ic((g,w,h,r)=>r(.04,.06,.3,.88)),wh:ic((g,w,h,r)=>r(.04,.06,.92,.42)),
 ph:ic((g,w,h,r,p)=>{r(.62,.06,.34,.88);p([[.12,.4],[.32,.4],[.32,.2],[.54,.5],[.32,.8],[.32,.6],[.12,.6]])}),sh:ic((g,w,h,r,p)=>{r(.52,.06,.07,.88);r(.66,.06,.3,.88);p([[.06,.4],[.24,.4],[.24,.2],[.46,.5],[.24,.8],[.24,.6],[.06,.6]])}),
 pv:ic((g,w,h,r,p)=>{r(.04,.52,.92,.42);p([[.45,.05],[.55,.05],[.55,.2],[.66,.2],[.5,.46],[.34,.2],[.45,.2]])}),sv:ic((g,w,h,r,p)=>{r(.04,.48,.92,.1);r(.04,.66,.92,.28);p([[.45,.02],[.55,.02],[.55,.18],[.66,.18],[.5,.42],[.34,.18],[.45,.18]])}),
 circ:ic((g,w,h)=>{g.beginPath();g.arc(w/2,h/2,h*.3,0,7);g.fill()}),sq:ic((g,w,h)=>{const a=h*.5;g.fillRect((w-a)/2,(h-a)/2,a,a)}),d1:ic((g,w,h,r,p)=>p([[.04,.06],[.96,.06],[.04,.94]])),d2:ic((g,w,h,r,p)=>p([[.04,.06],[.96,.06],[.96,.94]])),
 on:c=>(g,w,h)=>{g.fillStyle='#0b0c0d';g.fillRect(0,0,w,h);g.strokeStyle=c;g.lineWidth=h*.09;const r=h*.16;g.beginPath();g.arc(w*.38,h/2,r,Math.PI/2,Math.PI*1.5);g.arc(w*.62,h/2,r,-Math.PI/2,Math.PI/2);g.closePath();g.stroke()}};

/* ---------- body: flat top on a slope, bevelled edge, tapered base ---------- */
function body(A,o){const P=A.pal,W=o.w/2,D=o.d/2,sl=(o.yR-o.yF)/o.d,y=h=>(x,z)=>o.yF+(D-z)*sl+h;
 const L=(i,f,r=o.r)=>A.loop(-W+i,W-i,-D+i,D-i,Math.max(1,r-i),f);
 A.add(A.skin([L(.8,y(-o.lip-.6)),L(0,y(-o.lip+.6)),L(0,y(-1.6)),L(.5,y(-1.2))],P.body));
 A.add(A.skin([L(.5,y(-1.2)),L(o.bev,y(0))],P.lip));A.add(A.skin([L(o.bev,y(-.5)),L(o.bev+.1,y(.05))],P.body));
 const B=(ix,ir,f,h,r)=>A.loop(-W+ix,W-ix,-D+ir,D-f,r,h);
 A.add(A.skin([B(o.in+1.4,o.back+3.4,o.front+1.4,1.8,7),B(o.in,o.back+2,o.front,3.2,8),B(3.6,o.back,3.2,y(-o.lip),o.r-3)],P.body));
 const xAt=(Y,z)=>W-o.in+(o.in-3.6)*(Y-3.2)/(o.yF+(D-z)*sl-o.lip-3.2);
 for(const s of [-1,1])A.grille(o.vent.map(([d,h])=>[D-d,h]),xAt,s,o.slats||15,1.5);
 A.feet([[-W+o.in+14,D-o.front-6,20,7],[W-o.in-14,D-o.front-6,20,7],[-W+o.in+14,-D+o.back+9,20,7],[W-o.in-14,-D+o.back+9,20,7]],2.2);
 return {top:(ox,oy,mm)=>A.sheet([o.yF+.05,D],[o.yR+.05,-D],{ox,oy,mm}),rear:(ox,oy,mm)=>A.sheet([3.2,-D+o.back+1.9],[o.yR-o.lip,-D+o.back],{ox,oy,mm,rear:1})}}

/* ---------- small panel: 237.5 x 103.4 mm; drawing on Mini page 9 ---------- */
function small(A,{s,b,name}){
 const B=body(A,{w:237.5,d:103.4,yF:21.3,yR:34.8,lip:6,bev:3.4,r:11.7,in:10.8,front:8,back:2.3,vent:[[43.6,6],[93,6],[84.3,23.6],[38.4,17.6]]}),F=B.top(241.75,215,1.087),R='rim',w=9,h=6;
 F.lab(145.5,129.8,name,3.2,'left');
 const cx=[149.8,175.3,200.8,226.3],q=11.6;
 cx.slice(0,2).forEach((x,i)=>{F.rim('micb',x,140.4,w,h,'ON',i?'K':'R');F.rim('micb',x+q,140.4,w,h,'OFF',i?'W':'K');F.rim('micl',x,148.9,w,h,'▲');F.rim('micl',x+q,148.9,w,h,'▼');F.lab(x+q/2,154,'MIC '+(i+1),1.5)});
 cx.forEach((x,i)=>{F.rim('afv',x,161.2,w,h,'AFV',['R','K','K','W'][i]);F.rim('arst',x+q,161.2,w,h,'RESET');F.rim('aon',x,169.6,w,h,'ON',i==1?'R':'K');F.rim('aon',x+q,169.6,w,h,'OFF',i==2?'W':'K');F.rim('alev',x,178.2,w,h,'▲');F.rim('alev',x+q,178.2,w,h,'▼');F.soft('src',x+q/2,194.1,20.7,13.8,String(i+1),i?'L':'R')});
 for(const [x,y,i,st] of [[260.2,140.4,'tl'],[271.7,140.4,'tr'],[260.2,148.9,'bl'],[271.7,148.9,'br','W']])F.rim('pip',x,y,w,h,'',st,{icon:I[i]});
 F.rim('pip',283.4,140.4,w,h,'ON');F.rim('pip',283.4,148.9,w,h,'OFF','W');F.lab(271.7,154,'PICTURE IN PICTURE',1.5);
 F.rim('key',308.8,140.4,w,h,'ON','R');F.rim('key',308.8,148.9,w,h,'OFF');F.lab(308.8,154,'KEY',1.5);
 for(const [x,y,i] of [[297.2,161.2,'wv'],[308.8,161.2,'wh'],[297.2,169.6,'ph'],[308.8,169.6,'sh']])F.rim('eff',x,y,w,h,'','K',{icon:I[i]});
 F.rim('eff',297.2,178.2,w,h,'MIX');F.rim('eff',308.8,178.2,w,h,'DIP','W');F.lab(303,183.3,'EFFECT',1.5);
 F.rim('dur',271.7,169.6,w,h,'0.5');F.rim('dur',283.3,169.6,w,h,'1.0','W');F.rim('dur',271.7,178.2,w,h,'1.5');F.rim('dur',283.3,178.2,w,h,'2.0');F.lab(277.5,183.3,'DURATION',1.5);
 if(!b){F.rim('recb',322.9,140.4,w,h,'REC','R');F.rim('recb',322.9,148.9,w,h,'STOP');F.rim('onair',334.5,140.4,w,h,'ON AIR','R');F.rim('onair',334.5,148.9,w,h,'OFF');F.lab(322.9,154,'RECORD',1.5);F.lab(334.5,154,'STREAM',1.5);
  F.led('disk',320.3,135,'#e2202b',1.7);F.lab(324.3,135,'DISK',1.5);
  [['1','2'],['3','4'],['M/V','PGM']].forEach((r,j)=>r.forEach((t,i)=>F.rim('vout',[322.9,334.5][i],[161.2,169.6,178.2][j],w,h,t,j+i?'K':'W')));F.lab(328.7,183.3,'VIDEO OUT',1.5)}
 F.soft('still',250.3,190,8.8,5.8,'STILL');F.soft('black',250.3,197.9,8.8,5.8,'BLACK');
 F.soft('cut',277.6,194.1,20.7,13.8,'CUT');F.soft('auto',303,194.1,20.7,13.8,'AUTO','W');F.soft('ftb',328.4,194.1,20.7,13.8,'FTB');
 if(s){const Q=B.rear(662,945,.1794);Q.dcl('dc',168,868);Q.lab(168,811,'POWER',1.6);Q.rj('eth',275,866);Q.lab(275,804,'ATEM\nCONTROL',1.55);Q.usbc('usb',382,896);Q.lab(382,866,'USB A',1.6);
  [480,587].forEach((x,i)=>{Q.bnc('vot',x,866);Q.lab(x-45,820,String(2-i),1.6)});[695,801,909,1015].forEach((x,i)=>{Q.bnc('vin',x,866);Q.lab(x-47,820,String(4-i),1.6)});Q.brace(435,634,925,'SDI OUTPUTS',1.6,9.5);Q.brace(648,1060,925,'SDI INPUTS',1.6,8.5);
  [1102,1169].forEach((x,i)=>{Q.mini('mic',x,887);Q.lab(x,849,'MIC '+(2-i),1.6)})}
 else{const Q=B.rear(662,1303,.1794);Q.dcl('dc',168,1223);Q.lab(168,1171,'POWER',1.6);Q.rj('eth',275,1222);Q.lab(275,1164,'ATEM\nCONTROL',1.55);Q.usbc('usb',382,1252);Q.lab(382,1207,b?'WEBCAM\nOUT':'USB OUT',1.6);
  Q.hdmi('vot',488,1241);Q.lab(488,1207,'HDMI OUT',1.6);[617,746,874,1003].forEach((x,i)=>{Q.hdmi('vin',x,1241);Q.lab(x,1207,String(4-i),1.8)});[1099,1166].forEach((x,i)=>{Q.mini('mic',x,1243);Q.lab(x,1207,'MIC '+(2-i),1.6)})}}

/* ---------- Extreme panel: 369.8 x 136.4 mm; drawing on Mini page 40 ---------- */
function extreme(A,{s,name}){
 const B=body(A,{w:369.8,d:136.4,yF:24.6,yR:40,lip:6.6,bev:3.4,r:15,in:11,front:7,back:3,vent:[[61,7],[122,7],[109,26.6],[50.4,20.2]],slats:17}),F=B.top(297.5,313,.9315),w=10.3,h=6.9,q=13.7,L=1.3;
 F.lab(115.3,178.7,name,3.4,'left');
 const pr=(id,x,y,a,b,sa,sb,o)=>{F.rim(id,x,y,w,h,a,sa,o);F.rim(id,x+q,y,w,h,b,sb,o)};
 const cx=[...Array(8)].map((_,i)=>121.4+29.75*i);
 [['micb','micl','MIC 1'],['micb','micl','MIC 2'],['hp','hp','HEADPHONE']].forEach((r,i)=>{pr(r[0],cx[i],191.4,i==2?'MUTE':'ON',i==2?'RESET':'OFF',i==1?'K':'R',i==1?'W':'K');pr(r[1],cx[i],201.4,'▲','▼');F.lab(cx[i]+q/2,207.8,r[2],L)});
 'GAIN/FOCUS BLACK/SHUT ▲/▼'.split(' ').forEach((t,j)=>cx.forEach((x,i)=>pr(j<2?'camsel':'camadj',x,[215.8,225.7,235.7][j],...t.split('/'),j==2&&i!=2?'W':'K',j==0&&i==2?'G':j==2&&i!=2?'W':'K')));
 cx.forEach((x,i)=>{F.rim('afv',x,250.1,w,h,'AFV',i==2?'R':i==1||i==4?'W':'K');F.rim('arst',x+q,250.1,w,h,'RESET');pr('aon',x,260,'ON','OFF',i==5||i==7?'R':'K',i==0||i==3?'W':'K');pr('alev',x,270,'▲','▼');F.soft('src',x+q/2,288.6,24.2,16.2,String(i+1),i==2?'R':'L')});
 ['1','2','3','4','5','6','7','8','MP 1','MP 2','COL 1','COL 2','BARS','BLACK'].forEach((t,i)=>F.rim('buss',224.3+13.52*i,191.4,w,h,t,i==5?'W':'K'));
 ['K1 LUM','K1 CHR','K1 PTN','K2 LUM','K2 CHR','K2 PTN','DSK 1','DSK 2','DVE 1','DVE 2','DIP','WIPE','LOGO','STING'].forEach((t,i)=>F.rim('busd',224.3+13.52*i,201.4,w,h,t,i==8?'W':'K'));F.lab(312,207.8,'SELECT BUS',L);
 F.rim('key',429.7,191.4,w,h,'ON','R');F.rim('key',429.7,201.4,w,h,'OFF');F.rim('dsk',443.4,191.4,w,h,'ON');F.rim('dsk',443.4,201.4,w,h,'OFF','W');F.rim('recb',459.4,191.4,w,h,'REC','R');F.rim('recb',459.4,201.4,w,h,'STOP');F.rim('onair',473.1,191.4,w,h,'ON AIR','R');F.rim('onair',473.1,201.4,w,h,'OFF');
 [[429.7,'KEY 1'],[443.4,'DSK 1'],[459.4,'RECORD'],[473.1,'STREAM']].forEach(r=>F.lab(r[0],207.8,r[1],L));F.led('disk',456.6,185.4,'#e2202b',1.7);F.lab(461.2,185.4,'DISK',L);
 pr('pip',370.2,220.4,'ON','OFF','K','W');[[230.2,'tl','tr'],[240.1,'bl','br'],[250.1,'side','dual']].forEach(([y,a,b])=>{F.rim('pip',370.2,y,w,h,'','K',{icon:I[a]});F.rim('pip',383.9,y,w,h,'',b=='dual'?'W':'K',{icon:I[b]})});F.lab(377,256.6,'PICTURE IN PICTURE',L);
 pr('macro',399.9,220.4,'1','2');pr('macro',399.9,230.2,'3','4','K','W');pr('macro',399.9,240.1,'5','6');F.lab(406.8,246.6,'MACRO',L);pr('dur',399.9,260,'0.5','1.0','W');pr('dur',399.9,270,'1.5','2.0');F.lab(406.8,276.4,'DURATION',L);
 [['pv','sv'],['ph','sh'],['circ','sq'],['d1','d2'],['wv','wh']].forEach((r,j)=>r.forEach((n,i)=>F.rim('eff',429.8+i*q,[220.4,230.2,240.1,250.1,260][j],w,h,'',n=='circ'?'W':'K',{icon:I[n]})));pr('eff',429.8,270,'MIX','DIP');F.lab(436.6,276.4,'EFFECT',L);
 [['1','2'],['3','4'],['5','6'],['7','8'],['CLEAN','PVW'],['M/V','PGM']].forEach((r,j)=>pr('vout',459.4,[220.4,230.2,240.1,250.1,260,270][j],...r,j==5?'W':'K'));F.lab(466.2,276.4,'VIDEO OUT',L);
 F.soft('mp',357.5,284.1,10.2,6.7,'MP 1');F.soft('ssrc',371.2,284.1,10.2,6.7,'S/SRC');F.soft('mp',357.5,293,10.2,6.7,'MP 2');F.soft('black',371.2,293,10.2,6.7,'BLACK');
 F.soft('cut',406.9,288.6,24.2,16.2,'CUT');F.soft('auto',436.6,288.6,24.2,16.2,'AUTO','W');F.soft('ftb',466.2,288.6,24.2,16.2,'FTB');
 const Q=B.rear(662,s?774:727,.2793),y0=s?45:0,k=1.55;
 Q.dcl('dc',99,678+y0);Q.lab(99,640+y0,'POWER',k);Q.rj('eth',159,676+y0);Q.lab(159,635+y0,'ATEM\nCONTROL',k);Q.usbc('usb',221,695+y0);Q.usbc('usb',269,695+y0);Q.lab(221,674+y0,'USB B',k);Q.lab(269,674+y0,'USB A',k);
 if(s){A.vent(Q,669,675,176,8,56);[331,399,467,535].forEach((x,i)=>{Q.bnc('vot',x,722);Q.lab(x-28,697,String(4-i),k)});[604,673,740,809,876,945,1014,1082].forEach((x,i)=>{Q.bnc('vin',x,722);Q.lab(x-29,697,String(8-i),k)});Q.brace(303,566,760,'SDI OUTPUTS',k,9.5);Q.brace(577,1112,760,'SDI INPUTS',k,8.5)}
 else{A.vent(Q,662,638,181,9.4,58);[335,418].forEach((x,i)=>{Q.hdmi('vot',x,687);Q.lab(x,667,'HDMI OUT '+(2-i),k)});[501,584,666,749,832,914,997,1080].forEach((x,i)=>{Q.hdmi('vin',x,687);Q.lab(x,667,String(8-i),1.8)})}
 [['mic',1141,'MIC 2'],['mic',1183,'MIC 1'],['phones',1224,'']].forEach(r=>{Q.mini(r[0],r[1],690+y0);if(r[2])Q.lab(r[1],667+y0,r[2],k)});phonesIcon(A,Q,1224,667+y0)}
/* headphone sign */
const phonesIcon=(A,Q,x,y,c=1)=>{const g=new THREE.Group,m=A.glow('#dfe3e2'),r=new THREE.Mesh(new THREE.TorusGeometry(1.5*c,.17*c,6,20,Math.PI),m);g.add(r);for(const i of [-1,1]){const b=A.bx(.6*c,1.2*c,.1,m);b.position.set(i*1.4*c,-.5*c,0);g.add(b)}Q.mm(null,g,x,y,{},.12)};

/* ---------- Mini Extreme ISO G2: 414 x 172 mm (186.7 with the MADI connector); drawings on pages 8 and 21 ---------- */
function g2(A,{name}){
 const B=body(A,{w:414,d:172.3,yF:26,yR:48.8,lip:6,bev:3.2,r:12,in:11,front:12,back:4,vent:[[71.7,8.6],[154.5,8.6],[141,33.4],[65.6,23.3]],slats:20}),P=A.pal,F=B.top(297.5,396,1.043),w=11.7,h=8.8,xs=[...Array(10)].map((_,i)=>128.2+16.32*i),K='key',o={f:1};
 F.lab(121.8,254,name,4,'left');
 const key=(id,x,y,t,st)=>F.key(id,x,y,w,h,t,st);
 for(let i=0;i<6;i++)key('macro',xs[i],278.5,'MACRO\n'+(i+1));['CUE','RUN','DUMP'].forEach((t,i)=>key('replay',xs[7+i],278.5,t));
 xs.forEach((x,i)=>{F.knob('aknob',x-.6,299.1,11.5,11);F.key('aon',x,315.5,w,h,'','K',{icon:I.on(i==1||i==2||i>7?'#e6e9e8':'#e2202b')});key('solo',x,327.8,'SOLO',i==2?'W':'K');key('sel',x,340.1,'SEL');F.cap('src',x,365.8,16.3,16.3,String(i+1),i==1?'R':i==3?'G':'L',{d:7,f:.8})});
 [['amode:LEVEL','amode:PAN'],['amode:EQ','amode:EXP'],['amode:COMP','amode:LIM'],['amode:GATE','cam:CAM'],['transm:TRANS','ssm:S/SRC'],['setm:DVE','setm:SETUP']].forEach((r,j)=>r.forEach((t,i)=>{const [id,l]=t.split(':');key(id,302.1+i*16.3,278.5+j*12.32,l,l=='PAN'?'W':'K')}));
 key('mstr',340.7,327.8,'MSTR');key('alt',357,327.8,'ALT');key('bnk',340.7,340.1,'<BNK');key('bnk',357,340.1,'BNK>','W');key('pvw',302.1,364.3,'PVW');
 F.cap('cut',332.4,365.8,16.3,16.3,'CUT','L',{d:7,f:.8});F.cap('auto',355.4,365.8,16.3,16.3,'AUTO','L',{d:7,f:.8});F.cap('ftb',461,365.8,16.3,16.3,'FTB','L',{d:7,f:.8});F.fins(461,365.8,22.5,15.6,6);
 key('bkgd',398.4,278.5,'BKGD');[['kon','KEY 1\nON','KEY 2\nON',278.5],['ktie','KEY 1\nTIE','KEY 2\nTIE',290.8],['kon','KEY 3\nON','KEY 4\nON',303.2],['ktie','KEY 3\nTIE','KEY 4\nTIE',315.5],['dtie','DSK 1\nTIE','DSK 2\nTIE',340.1],['dcut','DSK 1\nCUT','DSK 2\nCUT',352.2],['dauto','DSK 1\nAUTO','DSK 2\nAUTO',364.5]].forEach(r=>{key(r[0],414.7,r[3],r[1]);key(r[0],431,r[3],r[2])});
 [['recb','REC','onair','ON\nAIR',278.5],['recb','STOP','onair','OFF',290.8],['osrc','OUT 1\nSRC','osrc','OUT 2\nSRC',315.5],['oaud','OUT 1\nAUDIO','oaud','OUT 2\nAUDIO',327.8],['omv','OUT 1\nM/V','omv','OUT 2\nM/V',340.1]].forEach(r=>{key(r[0],452.9,r[4],r[1],r[0]=='osrc'?'W':'K');key(r[2],469.2,r[4],r[3])});
 F.led('disk',450.6,269.2,'#3a3f41',1.5);F.lab(454.6,269.2,'DISK',1.4);
 /* fader: recessed plate, slot, 16 lights, curved cap */
 const f=new THREE.Group,L=82;f.add(A.rb(29.5,82,.6,2,P.pit,.15));const c=A.rb(2.4,71,.15,1.1,P.black,.04);c.position.set(5.8,0,.6);f.add(c);for(let i=0;i<16;i++){const t=A.bx(6.4,.6,.1,A.glow(i<8?'#f4f7f6':'#3a3e40'));t.position.set(-7.2,-33.7+i*4.5,.62);f.add(t)}F.mm('fader',f,385.5,332.4);
 const cap=new THREE.Group,sh=[[-9.6,0],[9.6,0],[9.6,8.5],[7,8],[3,5.6],[0,5],[-3,5.6],[-7,8],[-9.6,8.5]],m=A.pl(sh,10.4,P.key,.8),n=new THREE.Group;m.rotation.set(Math.PI/2,Math.PI/2,0,'YXZ');n.add(m);m.position.x=-5.2;cap.add(n);const line=A.bx(9,.5,.1,A.glow('#8f9493'));line.position.set(0,0,5.1);cap.add(line);F.mm('fader',cap,391,332.4,{},.7);
 const Q=B.rear(662,853,.3127),l=1.6;
 Q.dcl('dc',71,814);Q.lab(71,842,'POWER',l);Q.rj('eth1',127,810);Q.rj('eth1',190,810);Q.lab(127,842,'1G ETHERNET',l);Q.lab(190,842,'10G ETHERNET',l);
 const cf=new THREE.Group;cf.add(A.rb(31.5,6.4,.5,1,P.pit,.1));const lip=A.rb(17,2.2,1.2,.8,P.black,.3);lip.position.set(0,-2.4,.3);cf.add(lip);for(const i of [-1,0,1]){const t=A.bx(8.6,2.2,.4,P.key);t.position.set(i*9.6,.6,.4);cf.add(t)}Q.mm('cfx',cf,159,768);Q.lab(159,742,'CFexpress',l);
 [271,347,423].forEach((x,i)=>{Q.hdmi('vot',x,764);Q.lab(x,742,String(3-i),2.4);Q.lab(x,784,'OUT '+(3-i),l)});[423,499,575,651,727,803,879,955].forEach((x,i)=>{Q.hdmi('vin',x,822);Q.lab(x,800,String(8-i),2.4);Q.lab(x,841,'IN '+(8-i),l)});
 Q.usbc('usb',262,828);Q.usbc('usb',310,828);Q.usbc('tb',358,828);Q.lab(262,811,'USB B',l);Q.lab(310,811,'USB A',l);const z=A.pl([[-.2,-1.6],[.9,.3],[.1,.3],[.5,1.6],[-.8,-.2],[0,-.2]],.05,A.glow('#dfe3e2'));Q.mm(null,z,358,811,{},.08);
 A.vent(Q,727,761,158,14.6,50);Q.bnc('madi',1022,810);Q.lab(1022,773,'MADI IN',l);
 [1094,1173].forEach((x,i)=>{Q.xlr('xlr',x,806,3,{combo:1,round:1});for(const [a,b] of [[-32,-37],[32,25]])Q.mm(null,A.screw(2.3),x+a,806+b);Q.lab(x-2,736,'LINE/MIC '+(2-i),l)});Q.trs('phones',1246,812);phonesIcon(A,Q,1246,773,1.3)}

/* ---------- the nine models ---------- */
const vs=(t,rr,w)=>({panel:{n:'Panel',az:0,el:74,d:w*1.62,t:[0,t,0]},over:{n:'Whole unit',az:-30,el:32,d:w*1.75,t:[0,t*.6,0]},side:{n:'Side',az:90,el:3,d:w*1.35,t:[0,t*.6,0]},rear:{n:'Connections',az:180,el:9,d:w*1.4,t:[0,t*.6,-rr]}});
const def=(id,title,intro,o)=>{const {s=0,e=0,b=0,g=0,mm,W=10}=o,U=W/mm,X=g?G2:text(s,e,b);if(o.edit)o.edit(X);ATEM.texts[id]=X;X.groups=groups;
 ATEM.def(id,{family:id,U,title,intro,manual:MAN[s?'sdi':'mini'],sources:o.src?[...SRC(s),o.src]:SRC(s),floor:0,center:[0,.6,0],dist:20,views:vs(g?1.1:e?1:1.2,g?2:e?1.7:2,W),menus:menus(s,e,b,g),ids:Object.keys(X).filter(i=>i!='groups'),build:(k,A)=>(g?g2:e?extreme:small)(A,{s,b,name:o.name||title}),gaps:o.gaps||[]})};
const same='The size and photos on the maker\'s site are for a sister model with the same panel and connector drawing.';
def('mini','ATEM Mini','Small HDMI switcher with four inputs, for streaming through a computer.',{b:1,mm:237.5,src:{n:'Blackmagic\'s technical specifications for the original ATEM Mini (copy at CCI Solutions): size, connections and drawings',url:'https://shop.ccisolutions.com/StoreFront/jsp/pdf/BMD-ATEMMINI_specifications.pdf'},edit:X=>{X.usb.n='USB webcam output';X.usb.label='WEBCAM OUT'},gaps:['The size, panel, rear and vents follow Blackmagic\'s spec sheet of the original ATEM Mini. The maker no longer lists this model on its own site.']});
def('mini-pro','ATEM Mini Pro','Four HDMI inputs, with direct streaming, recording and a multiview.',{mm:237.5});
def('mini-pro-iso','ATEM Mini Pro ISO','The Mini Pro, which also records every input as its own file.',{mm:237.5,edit:X=>{X.recb.what='Record to a disk on the USB-C port and stop again. This ISO model records the program and also every input, with a DaVinci Resolve project to edit it later. REC is red while recording.';X.recb.p=[30,31,75,78]}});
def('mini-extreme','ATEM Mini Extreme','Eight HDMI inputs, two outputs, camera control and macros on the panel.',{e:1,mm:369.8,W:11.5});
def('mini-extreme-iso','ATEM Mini Extreme ISO','The Mini Extreme, which also records every input as its own file.',{e:1,mm:369.8,W:11.5,gaps:[same],edit:X=>{X.recb.what='Record to a disk on the USB-C port and stop again. This ISO model records the program and also every input, with a DaVinci Resolve project to edit it later. REC is red while recording.';X.recb.p=[30,31,75,78]}});
def('mini-extreme-iso-g2','ATEM Mini Extreme ISO G2','Newer panel with an audio mixer, fader bar, replay buttons, three HDMI outputs and MADI.',{g:1,mm:414,W:12,name:'ATEM Mini Extreme ISO',gaps:['The panel itself is printed ATEM Mini Extreme ISO, without G2.','The manual names the DVE and SETUP mode buttons but gives them no section of their own.']});
def('sdi','ATEM SDI','Small switcher with four SDI inputs, for streaming through a computer.',{s:1,b:1,mm:237.5});
def('sdi-pro-iso','ATEM SDI Pro ISO','Four SDI inputs, with direct streaming, a multiview and recording of every input.',{s:1,mm:237.5,edit:X=>{X.recb.what='Record to a disk on the USB-C port and stop again. The switcher records the program and also every SDI input as its own file. REC is red while recording.';X.recb.p=[22,49]}});
def('sdi-extreme-iso','ATEM SDI Extreme ISO','Eight SDI inputs, four outputs, camera control and macros, with recording of every input.',{s:1,e:1,mm:369.8,W:11.5,edit:X=>{X.recb.what='Record to a disk on the USB-C port and stop again. The switcher records the program and also every SDI input as its own file. REC is red while recording.';X.recb.p=[22,49]}});
}
