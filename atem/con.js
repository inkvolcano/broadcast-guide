/* ATEM Constellation: HD, 4K, 4K Plus, 8K, IP and IP Plus. Pages refer to the October 2026 manual; PDF page = printed page. */
{
const MAN={name:'ATEM Constellation manual (PDF)',date:'October 2026',size:'3,017 pages in 13 languages',url:'https://documents.blackmagicdesign.com/UserManuals/ATEM_Constellation_Switchers_Manual.pdf',offset:0};
const PAN={name:'ATEM Control Panels manual (PDF)',date:'August 2026',size:'1,309 pages in several languages',url:'https://documents.blackmagicdesign.com/UserManuals/ATEM_Control_Panels_Manual.pdf',offset:0};
const SHAPE='Maker\'s technical specifications: size, photos and connection drawings (used for the shape only)';
const groups=[
 {id:'sw',n:'Sources and transitions',zoom:7},{id:'key',n:'Keys, media players and fade to black',zoom:7},{id:'talk',n:'Talkback and call',zoom:6},{id:'menu',n:'LCD, knob and lock',zoom:7},{id:'fr',n:'Front connections and sound',zoom:6},
 {id:'rv',n:'Rear: video',zoom:7},{id:'ra',n:'Rear: audio and talkback',zoom:7},{id:'rd',n:'Rear: power, control and sync',zoom:7}];

/* explanations; o: me (1, 2, 4), uhd, plus, k8 */
const sdi=o=>{const {me,uhd,plus,k8,ins,outs}=o,big=me>1;return {
 src:{n:`Source buttons 1 to ${me==4?40:ins}`,label:`1 to ${me==4?40:ins}`,g:'sw',what:'One set of buttons for both preview and program. Press one to line up that input; CUT or AUTO then puts it on air.',pos:[['Red','This input is on air'],['Green','This input is next'],['Two red','Both are on air during a transition']],use:'You can also choose cut bus mode in the settings menu. A source then goes on air the moment you press it.'+(k8?' In 8K mode, the first ten buttons control the ten 8K inputs.':'')+(plus?' The switcher has 80 inputs, but this panel has 40 numbered buttons.':''),p:[14,16]},
 cut:{n:'Cut',label:'CUT',g:'sw',what:'Swaps the preview source to program at once.',use:'In cut bus mode, press CUT first to make every source change a hard cut. After you check an input, CUT also brings the LCD label back to master.',p:[11,15,16]},
 auto:{n:'Auto',label:'AUTO',g:'sw',what:'Changes to the preview source with the selected transition, such as a mix or wipe.',use:'In cut bus mode, press AUTO first to make every source change use that transition.',p:[15,16,17]},
 ...(big?{ttype:{n:'Transition type buttons',label:'MIX, WIPE, DIP, DVE',g:'sw',what:'Choose what AUTO does. The button lights red while the transition runs.',pos:[['MIX','Dissolves from one source to the other'],['DIP','Dissolves through a third source, usually a color'],['WIPE','Replaces the picture along a moving shape'],['DVE','Moves the picture with a digital effect']],p:[16,17,83,85,87,94]}}:{}),
 bars:{n:'Bars and black',label:'BARS, BLACK',g:'sw',what:'Select two pictures the switcher makes itself: color bars and plain black.',use:'Color bars are useful for checking the signal that leaves the switcher.',p:[80]},
 mp:{n:big?'Media players 1 and 2':'Media player 1',label:big?'MP 1, MP 2':'MP 1',g:'key',what:'Selects the still or clip in the media player as a source. You cut or fade to it like a camera.',use:'Load the graphic with ATEM Software Control or the Media Players menu.',p:[13,17,81]},
 kmix:{n:'Key 1 mix',label:'KEY 1 MIX',g:'key',what:'One of the keyer buttons on the front panel. It belongs to upstream key 1, the first layer over the background.',use:'Set the key up first, in the Upstream Keys menu or ATEM Software Control.',p:[13,16,98]},
 dskmix:{n:big?'Downstream key 1 and 2 mix':'Downstream key 1 mix',label:big?'DSK 1 MIX, DSK 2 MIX':'DSK 1 MIX',g:'key',what:'Fades the downstream key on or off air, for example a logo that sits on top of everything.',use:'Its speed is set in the Downstream Keys menu or on a control panel.',p:[17,18]},
 ftb:{n:'Fade to black',label:'FTB',g:'key',what:'Fades the whole program to black, with every layer on it. The button flashes while the program is black.',use:'Set the speed in the Fade To Black menu. You can switch the button off in the settings of ATEM Software Control.',p:[18,32]},
 ptalk:{n:'Talkback buttons',label:'PROD TALK, ENG TALK',g:'talk',what:'Hold one to talk to the production crew or the engineers through your headset microphone.',pos:[['Hold','Your microphone is open'],['Double-press','It stays open and the button lights red, until you double-press again'],['Both on','You talk on both channels']],p:[12]},
 call:{n:'Call',label:'CALL',g:'talk',what:'Hold it to flash the tally light on every connected camera, for example just before you go live.',p:[12]},
 pmix:{n:'Program mix',label:'PGM MIX',g:'talk',what:'Lets you hear the program sound on your headset.',p:[12]},
 lev:{n:'Up and down',label:'△ ▽',g:'talk',what:'Change the headset level of production talkback, engineering talkback or program mix.',use:'Press the button of the sound you want to change. It lights red, and △ and ▽ set its level.',p:[12]},
 hs:{n:'Headset connector',g:'talk',what:'Takes an intercom headset with a microphone, for talkback and for listening to the program.',use:'You can also use its microphone for a voice-over.',spec:[['Connector','5 pin XLR']],p:[12,59]},
 lcd:{n:'LCD screen',g:'menu',what:'Shows the program with its audio meters, or a menu. The label at the top tells you which sound level the knob controls.',pos:[['Master','The knob changes the main output level'],['Name of an input','The knob changes that input'],['Music note','This source has sound']],p:[11,13,15]},
 knob:{n:'Spin knob',g:'menu',what:'Sets the master audio level. In a menu, turn it to move through the list and change a value.',use:'To change the level of one input, press its source button first. The knob returns to master after a few moments.',p:[13,15,16]},
 menu:{n:'Menu',label:'MENU',g:'menu',what:'Opens the menus on the LCD. Press it again to go back a step, until you see the picture.',p:[13]},
 set:{n:'Set',label:'SET',g:'menu',what:'Opens the highlighted menu or confirms a setting. Outside the menus, it returns the knob to the master level.',p:[13,16]},
 lock:{n:'Lock',label:'LOCK',g:'menu',what:'Prevents accidental changes on air. Source, transition and media buttons no longer respond, but the menus and talkback still work.',pos:[['Hold for 2 seconds','Locks the panel; the button glows dim red'],['Hold for 1 second','Unlocks the panel'],['Flashes bright red','You pressed a locked button']],p:[18]},
 sdiin:{n:`SDI inputs 1 to ${ins}`,label:'SDI INPUTS',g:'rv',what:'Connect cameras and other SDI sources. Each input converts its format and synchronizes the picture to the switcher.',...(k8?{use:'8K uses four connectors for one picture, so the 40 connectors are ten 8K inputs. Connect the four cables in the right order.'}:{}),p:k8?[10,16,37,75]:[10,37]},
 sdiout:{n:`SDI outputs 1 to ${outs}`,label:'SDI OUTPUTS',g:'rv',what:'Send any source you choose: an input, program, preview, a clean feed, a media player or color bars.',use:'Choose the source in the Outputs menu or in ATEM Software Control.'+(k8?' In 8K, four connectors work together, which gives six 8K outputs.':uhd?' When you work in Ultra HD, the last output can convert down to HD for an HD monitor.':''),p:uhd&&!k8?[13,32,75,76]:[13,75,76]},
 mv:{n:me==1?'Multiview output':`Multiview outputs 1 to ${me}`,label:'MULTIVIEW',g:'rv',what:'Shows preview, program and your sources together on one monitor.',use:'It starts with two large and eight small pictures. You can choose layouts with up to 16 pictures in ATEM Software Control.'+(k8?' In 8K mode there is one 8K multiview.':''),p:[11,36,37]},
 ain:{n:'Analog audio inputs',label:me==4?'ANALOG AUDIO IN CH 1, CH 2':'ANALOG AUDIO IN CH 1, CH 2',g:'ra',what:'Take sound from outside, such as a microphone or a player, into the audio mixer.',spec:[['Connector','1/4 inch jack']],use:'Set the input level in the audio settings of ATEM Software Control.',p:[11,34]},
 ...(me==4?{
  aout:{n:'Analog audio outputs',label:'ANALOG AUDIO OUT CH 1, CH 2',g:'ra',what:'Two 1/4 inch jacks for analog sound out.',use:'The manual names these connectors but does not say which sound they carry.',spec:[['Connector','1/4 inch TRS jack']],p:[131]},
  madii:{n:plus?'MADI inputs 1 and 2':'MADI input',label:plus?'MADI IN 1, MADI IN 2':'MADI IN',g:'ra',what:'Adds 64 channels of digital sound to the audio mixer over one coaxial cable, for example from a sound desk.',spec:[['Connector','BNC, 75 ohm cable, up to 100 m'],['Sound','24 bit, 48 kHz']],p:[11,131,132]},
  madio:{n:plus?'MADI outputs 1 to 4':'MADI outputs 1 and 2',label:'MADI OUT',g:'ra',what:'Send the sound of the inputs to an audio mixer or recorder.',pos:[['MADI 1','Channels 1 and 2 of inputs 1 to 30, plus microphone and analog inputs'],['MADI 2','Channels 3 and 4 of inputs 1 to 30, plus microphone and program'],...(plus?[['MADI 3','Channels 1 and 2 of inputs 31 to 60, plus media players 1 and 2'],['MADI 4','Channels 3 and 4 of inputs 31 to 60, plus media players 3 and 4']]:[])],...(k8?{use:'In 8K mode they carry inputs 1 to 10, the media player, microphone, analog input and program.'}:{}),spec:[['Connector','BNC, 75 ohm cable, up to 100 m']],p:plus?[131,132,133]:[131,132]}}:{}),
 tbrj:{n:'Talkback (RJ45)',label:'TALKBACK',g:'ra',what:'Links engineering and production talkback to another intercom system. It is not a network port.',spec:[['Pins 1 to 4','Eng TX+, Eng TX-, Prod TX+, Prod RX+'],['Pins 5 to 8','Prod RX-, Prod TX-, Eng RX+, Eng RX-']],use:'The manual shows how to make an adapter cable.',p:[12,149]},
 iec:{n:me==4?'Two mains inputs':'Mains power',g:'rd',what:'Takes a standard IEC power cable. The LCD and the button for input 1 light up as soon as it has power.',...(me==4?{use:'The second input is a backup. Connect both, so the switcher stays on if one supply fails.'}:{}),p:[10]},
 ctl:{n:plus?'Control ports':'Control port',label:'CONTROL',g:'rd',what:'Connects the switcher to a computer or control panel, directly or through a network.',use:'It gets its address automatically (DHCP). You can type a fixed address in the settings menu.'+(plus?' The manual does not explain the difference between the two ports.':''),p:[26,27]},
 usb:{n:k8?'USB port':'USB-C port',label:'USB',g:'rd',what:'Connects a computer for updates and setup. The computer can also use the switcher as a webcam.',warn:'Set to USB digital audio for Fairlight Live, the switcher\'s own audio mixer turns off as soon as sound comes back over USB.',...(k8?{spec:[['Connector','USB type B']]}:{}),p:[26,34]},
 ref:{n:'Reference input',label:'REF IN',g:'rd',what:'A BNC connector for a reference signal. The manual shows it in the drawings but does not explain it.',p:[me==4?131:10]},
 ...(me==4?{remote:{n:'Remote (RS-422)',label:'REMOTE',g:'rd',what:'Controls remote camera heads with VISCA, or works with older GVG100 editing equipment.',use:'Choose none, VISCA or GVG in ATEM Software Control.',spec:[['Connector','RJ12'],['Pins 1 to 6','TX+, TX-, GND, GND, RX-, RX+'],['Speed with VISCA','9600 or 38400 baud']],p:[40,149]}}:{}),
 ...(plus?{tci:{n:'Timecode input',label:'TIMECODE IN',g:'rd',what:'A 3 pin XLR input for timecode. It is on the maker\'s connection drawing, but the manual does not explain it.',p:[32]},
  tco:{n:'Timecode output',label:'TIMECODE GEN OUT',g:'rd',what:'A 3 pin XLR output, by its label for the switcher\'s own timecode generator. The manual describes the timecode, but not this connector.',p:[32]}}:{})}};
const ipt=o=>({
 uf:{n:'USB-C port on the front',g:'fr',what:'Connects a computer for the setup utility and updates. The computer can also use the switcher as a webcam.',use:'You can set it to USB digital audio, to mix the sound in Fairlight Live on the computer.',p:[12,34]},
 hp:{n:'Headphone jack',g:'fr',what:'Lets you listen on headphones. Set the levels in the Headphones menu.',spec:[['Connector','1/4 inch jack']],p:[12,13,59]},
 spk:{n:'Audio button',label:'Speaker symbol',g:'fr',what:'The maker calls this button audio control. The manual does not explain what each press does.',p:[12]},
 grl:{n:'Speaker',g:'fr',what:'A small built-in speaker behind three slots, to check sound at the rack.',p:[8,12]},
 lcd:{n:'LCD screen',g:'menu',what:'Shows the program output or a menu.',use:'When you press a source button on a connected monitoring rack panel, this screen shows that source.',p:[11,12,22]},
 knob:{n:'Spin knob',g:'menu',what:'Turn it to move through a menu or change a value.',p:[13,27]},
 menu:{n:'Menu',label:'MENU',g:'menu',what:'Opens the menus on the LCD. Press it again to go back a step, until you see the picture.',p:[13]},
 set:{n:'Set',label:'SET',g:'menu',what:'Opens the highlighted menu or confirms the setting.',p:[13]},
 lock:{n:'Lock',label:'LOCK',g:'menu',what:'Locks the front panel against accidental changes.',pos:[['Hold for 2 seconds','Locks the panel'],['Hold for 1 second','Unlocks the panel']],use:'The manual describes the lock on the SDI models, which have the same button.',p:[18]},
 qsfp:{n:`100G video ports 1 to ${o.plus?8:4}`,label:'100G 2110 IP VIDEO, NETWORK 1, NETWORK 2',g:'rv',what:'Carry all video in and out over the network. Each numbered pair handles eight inputs and eight outputs.',pos:[['NETWORK 1','The main connection'],['NETWORK 2','A second, separate network as backup. If one fails, the picture continues without a break']],use:`Port 1 holds inputs 1 to 8, port 2 inputs 9 to 16, and so on up to input ${o.plus?64:32}. Choose the streams in ATEM Setup or the ST-2110 menu.`,spec:[['Connector','QSFP28, with an optical cable'],['Standard','SMPTE-2110, backup by SMPTE-2022-7']],p:[10,20,24]},
 ptp:{n:'PTP clock ports',label:'2110 PTP CLOCK',g:'rd',what:'Connect a master clock, so every device on the video network runs at the same time.',use:'You need these only when the clock is connected directly, without an Ethernet switch. The switcher can also be the master clock itself.',p:[25]},
 c10:{n:'10G control ports',label:'10G CONTROL',g:'rd',what:'Connect control panels, a computer with ATEM Software Control, or a monitoring rack panel.',use:'A monitoring rack panel gives you the source buttons that this model does not have on its front.',p:[21,141]},
 mg:{n:'Management port',label:'1G MANAGEMENT',g:'rd',what:'A separate network connection for managing the switcher with ATEM Setup.',use:'You decide for each network port if it may open the setup utility.',p:[139,141,142]},
 usb:{n:'USB-C port on the rear',label:'USB',g:'rd',what:'A second USB-C connector. The manual only explains the one on the front.',p:[12,34]},
 iec:{n:'Two mains inputs',g:'rd',what:'Take a standard IEC power cable. The LCD turns on as soon as it has power.',use:'The second input is a backup. Connect both, so the switcher stays on if one supply fails.',p:[10]}});

const menus=o=>({title:'LCD menus',intro:'Press MENU, turn the knob to a menu and press SET. Press MENU a few times to return to the picture.',tabs:[
 {n:'Sources and outputs',p:13,items:[
  {n:'Program Source',what:'Chooses the source that is on air.',p:13},{n:'Preview Source',what:'Chooses the source for the next transition.',p:13},
  {n:'Outputs',what:'Chooses which source goes to each output.',opts:'Inputs, black, color bars, colors, media players, program, preview, clean feeds and more',p:[13,75,76]},
  ...(o.ip?[{n:'ST-2110',what:'Connects incoming network streams to the inputs of the switcher.',p:[13,20]}]:[]),
  {n:'Color Generators',what:'Sets the two plain colors that the switcher makes, for borders and dip transitions.',p:[13,80]},
  {n:'Media Players',what:'Loads a still or clip into a media player.',p:[13,57,81]}]},
 {n:'Transitions and keys',p:13,items:[
  {n:'Transitions',what:'Chooses the transition for AUTO and changes its settings.',opts:'Mix, dip, wipe, DVE',use:'',p:[13,17]},
  {n:'Upstream Keys',what:'Sets up the keys that belong to the mix effects.',opts:'Luma, linear, chroma, pattern',p:[13,98]},
  {n:'Downstream Keys',what:'Sets the fill and key source of the layers on top of everything, such as a logo.',p:[13,113]},
  {n:'Fade To Black',what:'Sets the rate of the fade, and whether the sound fades with the picture.',opts:'Rate, audio follow video',p:13}]},
 {n:'Sound',p:13,items:[
  {n:'Audio Mixer',what:'Sets the master level or the level of one input.',p:[13,15]},
  {n:'Headphones',what:'Sets what you hear on the headset or headphones, and how loud.',p:[13,59]},
  ...(o.ip?[{n:'Audio Settings',what:'Sets talkback and mix minus. Mix minus leaves a person\'s own voice out of the sound they hear back.',p:[13,36]}]:[])]},
 {n:'Settings',p:[13,14,27],items:[
  {n:'Mode',what:'Chooses how the source buttons work.',opts:'Program/preview (default), cut bus',p:14},
  {n:'Video format',what:'Sets the resolution and frame rate of the switcher.',opts:o.k8?'720p, 1080i, 1080p, 2160p and 4320p':o.uhd||o.ip?'720p, 1080i, 1080p and 2160p':'720p, 1080i and 1080p',warn:'When you change it, the stills and clips in the media pool are erased.',p:[13,31]},
  {n:'Network',what:'Shows the IP, subnet and gateway address. For a fixed address, press SET on each number, turn the knob, then highlight the update icon and press SET.',p:27},
  {n:'Talkback and mix minus',what:'Turns them on or off for each output.',p:[13,35,36]},
  {n:'Language',what:'Set the language of the menus in the ATEM Setup program on a computer.',opts:'13 languages',p:138}]}]});

/* a picture of our own for the screen: hills, sun and audio meters */
const shot=(name,wide)=>(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#3f8fd0');s.addColorStop(.6,'#c9e3ee');g.fillStyle=s;g.fillRect(0,0,w,h);
 g.fillStyle='#fff3c4';g.beginPath();g.arc(w*.24,h*.42,h*.09,0,7);g.fill();
 const hill=(c,y,a,f,p)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,h*(y+a*Math.sin(x/w*f+p)));g.lineTo(w,h);g.fill()};hill('#7fa6b5',.62,.07,9,1);hill('#4d8063',.74,.06,7,3);hill('#2c5a3c',.87,.04,8,5);
 const H=h*(wide?.12:.23);g.fillStyle=wide?'rgba(20,28,34,.8)':'#eceeee';g.fillRect(0,0,w,H);g.fillStyle=wide?'#fff':'#23292b';g.font=`600 ${H*.62}px "Barlow Semi Condensed",Arial`;g.textAlign=wide?'center':'left';g.textBaseline='middle';g.fillText(name,wide?w/2:w*.24,H*.54);
 g.beginPath();const n=H*.13;g.arc(w*(wide?.03:.09),H*.72,n,0,7);g.arc(w*(wide?.03:.09)+H*.4,H*.64,n,0,7);g.fill();g.lineWidth=H*.07;g.strokeStyle=g.fillStyle;g.beginPath();const q=w*(wide?.03:.09)+n;g.moveTo(q,H*.72);g.lineTo(q,H*.28);g.lineTo(q+H*.4,H*.2);g.lineTo(q+H*.4,H*.64);g.stroke();
 const mx=w*(wide?.885:.8),mw=w*(wide?.09:.16),my=h*(wide?.16:.3);g.fillStyle='rgba(12,14,15,.85)';g.fillRect(mx,my,mw,h*.96-my);const b0=h*.86,b1=my+h*.03;[.42,.55].forEach((v,i)=>{const x=mx+mw*(.2+i*.36),y=b0-(b0-b1)*v;g.fillStyle='#5a1518';g.fillRect(x,b1,mw*.25,b0-b1);g.fillStyle='#21301f';g.fillRect(x,b1+(b0-b1)*.18,mw*.25,(b0-b1)*.82);g.fillStyle='#35d53a';g.fillRect(x,y,mw*.25,b0-y)});
 g.fillStyle='#fff';g.font=`600 ${h*(wide?.035:.06)}px Barlow,Arial`;g.textAlign='center';g.fillText(wide?'-20dB':'0.0dB',mx+mw/2,h*.915)};

/* 19 inch rack: 482.6 mm = 1323 px in the maker's drawings */
const M=482.6/1323,OX=662;
/* chassis, ears, brackets, side vents. All side positions s are in mm behind the front plate */
const rack=(A,o)=>{const P=A.pal,{H,dep}=o,w=216;
 A.add(A.bx(w*2,H-.8,dep,P.body),0,H/2,-dep/2);A.add(A.bx(w*2+.6,1.2,dep-3,P.black),0,H-.6,-dep/2-1);
 for(const i of [-1,1]){A.add(A.ear(i,w-.6,H,o.holes,3.4),0,0,-3.4);
  const put=A.wall(i,w,0),br=A.rb(o.br+8,H-.6,2,5,P.body,.4);put(br,o.br/2-4+.2,H/2,.6);
  for(const [d,y,f] of o.screws||[]){const s=A.screw(f==2?2.6:4.1,f==2?P.dark:P.body);if(f==2)put(A.bx(3.4,.7,.2,P.pit),d,y,1.5),put(A.bx(.7,3.4,.2,P.pit),d,y,1.5);put(s,d,y,d<o.br?1.6:.1)}
  for(const [d,y] of o.pits||[])put(A.cy(2.2,.2,P.pit,20),d,y,0);
  for(const v of o.vents||[]){const c=(v[0]+v[1])/2,hw=(v[1]-v[0])/2,hh=(v[3]-v[2])/2,cy=(v[2]+v[3])/2;put(A.hexes(-hw,hw,-hh,hh,{p:v[4],pale:v[5]&&((x,y)=>{const f=hw/v[5];for(let n=0;n<v[5];n++){const r=Math.hypot(x+hw-f*(2*n+1),y);if(r<Math.min(f,hh)*.97&&r>Math.min(f,hh)*.28)return 1}return 0})}),c,cy,.05)}}
 return A.sheet([0,o.zf],[H,o.zf],{ox:OX,oy:o.H/M,mm:M})};
/* front plate between the ears, with a softly rounded top and bottom edge */
const face=(A,H,z,y0=0)=>{const w=215.6,q=[[-3,0],[z*.3,0],[z*.75,.5],[z,1.8]].map(([a,i])=>A.loop(-w,w,-H/2+i,H/2-i,.6,a)),g=A.skin(q,A.pal.body);g.rotation.x=Math.PI/2;A.add(g,0,y0+H/2,0)};
const back=(A,o)=>{const P=A.pal,R=A.sheet([0,-o.dep],[o.H,-o.dep],{ox:OX,oy:o.H/M,mm:M,rear:1});R.mm(null,A.rb(430,o.H-2,1.6,1,P.lip,.3),OX,o.H/M/2);R.mm(null,A.rb(428,o.H-4,1.9,1,P.black,.2),OX,o.H/M/2);
 /* everything on the rear stands on this plate */
 const g=new (A.body.constructor);R.lift=2*A.U;return R};
/* the same call as on a sheet, but raised onto the rear plate */
const on=R=>(f,...a)=>{const h=R[f](...a);h.position.z+=R.lift;return h};
const LB=1.75;
const note=(e,x,y,t,h=LB)=>e('lab',x,y,t,h);

/* SDI connector field: columns xs, rows ys, numbered down the columns */
const field=(e,id,xs,ys)=>{let n=0;for(const x of xs)for(const y of ys){n++;e('bnc',id,x,y);note(e,x-21,y-17,String(n),1.9)}};
const cols=(x,n,d=49)=>Array.from({length:n},(_,i)=>x+i*d);
const brace=(R,x0,x1,y,t,up=1,h=LB)=>{const g0=R.g.children.length;R.brace(x0,x1,y,t,h,9+t.length*.35,up);for(const c of R.g.children.slice(g0))c.position.z+=R.lift};

/* shared front parts; k: key rows, dy: shift of the control area */
const T2={f:1.45};
const talk=(F,x,y,w)=>{F.key('ptalk',x[0],y[0],w,w,'PROD\nTALK','W',T2);F.key('ptalk',x[1],y[0],w,w,'ENG\nTALK','K',T2);F.key('call',x[0],y[1],w,w,'CALL','K',T2);F.key('pmix',x[1],y[1],w,w,'PGM\nMIX','W',T2);F.key('lev',x[0],y[2],w,w,'△','K',{f:1.5});F.key('lev',x[1],y[2],w,w,'▽','K',{f:1.5})};
const xlr=(F,x,y)=>F.xlr('hs',x,y,5,{round:1}).scale.setScalar(.88);
const bed=(A,F,x0,x1,y0,y1)=>F.mm(null,A.rb((x1-x0)*F.s+.8,(y1-y0)*F.s+.8,.3,.8,A.pal.pit,.05),(x0+x1)/2,(y0+y1)/2);
const numbers=(A,F,x,y,rows,n,red,grn,p=42.67,cp)=>{bed(A,F,x-p/2,x+p*(n-.5),y-p/2,y+p*(rows-.5));for(let i=0;i<rows*n;i++)F.cap('src',x+p*(i%n),y+p*(i/n|0),p,p,String(i+1),i+1==red?'R':i+1==grn?'G':'L',{d:6,h:cp||4.2})};
const keys12=(F,xs,ys,w)=>{const t=[['kmix','KEY 1\nMIX'],['dskmix','DSK 1\nMIX'],['dskmix','DSK 2\nMIX'],['ftb','FTB'],['bars','BARS'],['bars','BLACK'],['mp','MP 1'],['mp','MP 2'],['ttype','MIX'],['ttype','WIPE'],['ttype','DIP'],['ttype','DVE']];t.forEach(([i,n],j)=>F.key(i,xs[j%4],ys[j/4|0],w,w,n,n=='WIPE'?'W':'K',T2))};
const right=(F,A,o)=>{F.mm(null,A.rb(o.w*F.s+3,o.h*F.s+3,1.1,1.2,A.pal.black,.4),o.x,o.y);F.lcd('lcd',o.x,o.y,o.w,o.h,o.px,shot(o.t,o.wide),{});F.g.children[F.g.children.length-1].position.z+=.7*A.U;
 F.knob('knob',o.kx,o.y,19.4,8.5);(o.k8?['lock','menu','set']:['menu','set','lock']).forEach((i,j)=>F.key(i,o.mx,o.ys[j],o.kw,o.kw,i.toUpperCase(),'K',{f:1.2}))};
const tag=(F,y,t)=>t.forEach(([s,h,c],i)=>F.lab(35,y+i*19,s,h,null,c));

/* 1 M/E: half-width desktop unit, 279.4 mm = 1323 px */
const one=o=>(k,A)=>{const P=A.pal,m=279.4/1323,W=279.4,f=3.6,H=43.6,mm=o.uhd?.2129:.2142,q=px=>(px-(o.uhd?22:36))*mm,dep=q(o.uhd?986:745),t0=q(76);
 A.add(A.bx(W-2.6,H-1.6,dep-t0,P.body),0,f+H/2,-t0-(dep-t0)/2);A.add(A.bx(W-2,1,dep-t0-2,P.black),0,f+H-1,-t0-(dep-t0)/2);
 const g=A.skin([[-t0,0,1.5],[-1.6,0,1.5],[-.4,.7,1.5],[0,1.9,1.5]].map(([z,i,r])=>A.loop(-W/2+i,W/2-i,-H/2+i,H/2-i,r+.6,z)),P.body);g.rotation.x=Math.PI/2;A.add(g,0,f+H/2,0);
 for(const d of (o.uhd?[231,887]:[147,641]).map(q))for(const x of [175,1151]){const e=A.la([[9.4,0],[11.6,3.7],[0,3.7]],P.pit,36);e.rotation.x=-Math.PI/2;A.add(e,(x-662)*m,0,-d)}
 for(const i of [-1,1]){const put=A.wall(i,W/2-1.3,0),v=(o.uhd?[236,824]:[202,578]).map(q),hw=(v[1]-v[0])/2;put(A.hexes(-hw,hw,-17,17.4,{p:3.78}),v[0]+hw,f+H/2,.05);for(const d of (o.uhd?[104,921]:[104,648]).map(q)){put(A.screw(3.1,P.dark),d,f+H/2,.1);put(A.bx(3.2,.7,.2,P.pit),d,f+H/2,1.7);put(A.bx(.7,3.2,.2,P.pit),d,f+H/2,1.7)}}
 const F=A.sheet([f,0],[f+H,0],{ox:662,oy:206.5,mm:m}),ys=[45,104,163];
 xlr(F,91,101);talk(F,[199,258],ys,46);numbers(A,F,357,67,2,5,8,1,73.2,5);
 [['kmix','KEY 1\nMIX'],['dskmix','DSK 1\nMIX'],['mp','MP 1'],['ftb','FTB'],['cut','CUT'],['auto','AUTO']].forEach(([i,n],j)=>F.key(i,[749,808][j%2],ys[j/2|0],46,46,n,'K',T2));
 right(F,A,{x:983,y:104,w:204,h:156,px:700,t:'Camera 1',kx:1170,mx:1265,ys,kw:46});
 const R=A.sheet([f,-dep],[f+H,-dep],{ox:662,oy:206.5,mm:m,rear:1}),e=on(R);R.lift=1.9*A.U;R.mm(null,A.rb(W-5,H-3.4,1.9,1,P.black,.2),662,103);
 e('iec','iec',101,104,{fuse:1});e('rj','ctl',228,58);note(e,228,101,'CONTROL');e('rj','tbrj',327,58,{});note(e,327,101,'TALKBACK');e('usbc','usb',228,164);note(e,228,186,'USB');e('bnc','ref',327,143);note(e,327,186,'REF IN');
 const two=(id,x,n)=>{for(let i=0;i<n;i++)for(let j=0;j<2;j++){e('bnc',id,x+84.6*i,60+83*j);note(e,x+84.6*i-37,36+83*j,String(2*i+j+1),1.7)}};
 two('sdiin',435,5);two('sdiout',864,3);brace(R,394,813,186,'SDI INPUTS');brace(R,823,1074,186,'SDI OUTPUTS');e('bnc','mv',1142,143);note(e,1142,186,'MULTIVIEW');e('trs','ain',1250,60);e('trs','ain',1250,143);note(e,1205,36,'CH 1');note(e,1205,119,'CH 2');note(e,1250,186,'ANALOG AUDIO IN')};

const tag2=(F,A,y,z)=>{F.lab(1289,y,'2110 IP',4.6,null,'#f2a71e').position.z=(.2-z)*A.U};
/* rear of the monitoring rack panels; d: extra height of the two-unit model */
const mon=(R,e,d)=>{e('iec','iec',131,60+d,{fuse:1});e('iec','iec',223,60+d,{fuse:1});e('usbc','usb',298,98+d);note(e,298,111+d,'USB');e('rj','c1',349,82+d);note(e,349,111+d,'1G CONTROL');
 e('rj','n10',418,82+d);e('rj','n10',477,82+d);note(e,418,56+d,'NETWORK 1');note(e,477,56+d,'NETWORK 2');brace(R,390,504,111+d,'10G 2110 IP VIDEO');e('bnc','sdo',541,86+d);e('bnc','sdo',590,86+d);brace(R,519,612,111+d,'12G-SDI OUT');e('hdmi','hdo',658,92+d);note(e,658,111+d,'HDMI 4K OUT')};
/* 2 M/E: one rack unit */
const two=o=>(k,A)=>{const P=A.pal,H=44,mm=o.mon?.3663:o.uhd?.376:.3797,z0=o.uhd?33:33,q=px=>(px-z0)*mm,y=py=>H-(py-431)*mm,dep=q(o.mon?574:o.uhd?577:431),v=o.mon?[250,489]:o.uhd?[140,500]:[123,333],e1=o.mon?546:o.uhd?548:403;
 const F=rack(A,{H,dep,zf:5,br:q(120),holes:[H-17*M,H-105*M],screws:[[q(100),y(453)],[q(100),y(528)],[q(o.mon?525:o.uhd?527:382),y(533),2]],pits:[[q(e1),y(460)],[q(e1),y(521)]],vents:[[q(v[0]),q(v[1]),y(531),y(450),o.mon?5.65:o.uhd?6.1:4.15]]});face(A,H,5);
 const ys=[26,61,96];xlr(F,126,62);talk(F,[201,235],ys,26.5);numbers(A,F,305,39.5,2,10,14,1);bed(A,F,739,781,18,103);F.cap('cut',760,39.5,42.6,42.6,'CUT','L',{d:6,h:4});F.cap('auto',760,82.2,42.6,42.6,'AUTO','Y',{d:6,h:4});
 keys12(F,[830,865,899,933],ys,26.5);right(F,A,{x:1046,y:60.5,w:122,h:93,px:700,t:'Camera 1',kx:1155,mx:1215,ys,kw:26.5});if(o.uhd)tag(F,60,[['12G SDI',3.6,'#e6a23a']]);
 const R=back(A,{H,dep}),e=on(R);if(o.mon){tag2(F,A,60,5);return mon(R,e,0)}
 e('iec','iec',138,59,{fuse:1});e('rj','ctl',220,31);note(e,220,56,'CONTROL');e('rj','tbrj',277,31);note(e,277,56,'TALKBACK');e('usbc','usb',220,94);note(e,220,111,'USB-C');e('bnc','ref',276,81);note(e,276,111,'REF IN');
 field(e,'sdiin',cols(337,10),[31,81]);field(e,'sdiout',cols(838,6),[31,81]);brace(R,314,801,110,'SDI INPUTS');brace(R,814,1106,110,'SDI OUTPUTS');field(e,'mv',[1143],[31,81]);note(e,1143,111,'MULTIVIEW');
 e('trs','ain',1210,31);e('trs','ain',1210,81);note(e,1181,18,'CH 1');note(e,1181,67,'CH 2');note(e,1210,111,'ANALOG AUDIO IN')};

/* front controls of every 4 M/E SDI model; d: extra height above the panel (4K Plus) */
const wide=(A,F,o,d=0)=>{const ys=[50,84,118].map(v=>v+d);talk(F,[109,144],ys,26.5);xlr(F,127,189+d);numbers(A,F,210,58+d,4,10,18,24);keys12(F,[660,694,729,763],ys,26.5);
 for(const [i,x,t,s] of [['cut',668,'CUT','L'],['auto',755,'AUTO','Y']]){bed(A,F,x-21,x+21,165+d,207+d);F.cap(i,x,186+d,42.6,42.6,t,s,{d:6,h:4})}
 right(F,A,{x:959,y:121.5+d,w:302,h:170,px:1200,t:'Camera 18',wide:1,kx:1156,mx:1215,ys:[87,122,156].map(v=>v+d),kw:26.5,k8:o.k8})};
const audio=(R,e,ys)=>{ys.forEach((y,i)=>{e('trs',i<2?'ain':'aout',1210,y);note(e,1182,y-18,'CH '+(i%2+1))});for(const [a,b,t] of [[0,1,'IN'],[2,3,'OUT']]){const m=(ys[a]+ys[b])/2,s=n=>{n.position.z+=R.lift};s(R.line(1234,ys[a]-21,1234,m-8));s(R.line(1234,m+8,1234,ys[b]+21));s(R.line(1227,ys[a]-21,1234,ys[a]-21));s(R.line(1227,ys[b]+21,1234,ys[b]+21));note(e,1234,m,t)}};
const four=o=>(k,A)=>{const P=A.pal,H=88.4,n=o.k8||o.uhd,mm=o.mon?.3674:o.k8?.3633:o.uhd?.3673:.381,q=px=>(px-(n?37:34))*mm,T=o.k8?661:o.uhd&&!o.mon?663:661,y=py=>H-(py-T)*mm,dep=q(o.mon?571:n?868:563),hd=!n;
 const F=rack(A,{H,dep,zf:4.5,br:q(n?153:150),holes:[H-17*M,H-226*M],screws:o.mon?[[q(134),y(685)],[q(112),y(782)],[q(134),y(878)],[q(549),y(681),2],[q(549),y(885),2]]:hd?[[q(129),y(685)],[q(107),y(780)],[q(129),y(875)],[q(482),y(884),2]]:[[q(134),y(686)],[q(112),y(782)],[q(134),y(877)],...[164,462,760].flatMap(x=>[[q(x),y(683),2],[q(x),y(885),2]])],
  pits:o.mon?[[q(503),y(693)],[q(536),y(782)],[q(503),y(870)]]:hd?[[q(526),y(686)],[q(542),y(780)],[q(526),y(875)]]:o.k8?[]:[[q(801),y(695)],[q(835),y(783)],[q(801),y(870)]],vents:[o.mon?[q(310),q(459),y(855),y(709),5.4,1]:hd?[q(154),q(461),y(857),y(710),3.9,2]:[q(170),q(752),y(857),y(692),4.55]]});face(A,H,4.5);
 wide(A,F,o);if(o.k8)tag(F,114,[['8K',8,'#f1f3f2'],['12G SDI',3.6,'#e6a23a']]);else if(o.uhd)tag(F,125,[['12G SDI',3.6,'#e6a23a']]);
 if(o.k8)for(const i of [-1,1]){const put=A.wall(i,216,0),x0=q(775),x1=q(925),sh=new k.T.Shape,r=4;sh.moveTo(x0,0);sh.lineTo(x1-r,0);sh.absarc(x1-r,r,r,-Math.PI/2,0);sh.lineTo(x1,H-r-1);sh.absarc(x1-r,H-r-1,r,0,Math.PI/2);sh.lineTo(x0,H-1);sh.closePath();
  for(const [a,b] of [[679,765],[797,883]]){const h=new k.T.Path,l=q(896),m=q(911);h.moveTo(l,y(b));h.lineTo(m,y(b));h.lineTo(m,y(a));h.lineTo(l,y(a));h.closePath();sh.holes.push(h)}
  const e=k.ext(sh,3,'#000000',.4);e.material=P.body;const g=new k.T.Group;g.add(e);if(i<0)g.scale.x=-1,e.material=P.bodyD||(P.bodyD=P.body.clone()),P.bodyD.side=2;put(g,0,0,.2);for(const [a,b] of [[798,693],[831,781],[798,868]])put(A.screw(4.1,P.body),q(a),y(b),3.6)}
 const R=back(A,{H,dep}),e=on(R);if(o.mon){tag2(F,A,121,4.5);return mon(R,e,122)}const r=[53,102,151,200];
 e('iec','iec',138,72,{fuse:1});e('iec','iec',138,181,{fuse:1});for(const y of [118,227])e('led',null,187,y,'#23282a',1.6);
 e('bnc','madio',220,53);e('bnc','madio',277,53);note(e,199,35,'1',1.9);note(e,257,35,'2',1.9);brace(R,197,299,76,'MADI OUT');e('rj','tbrj',220,101);note(e,220,126,'TALKBACK');e('bnc','madii',277,101);note(e,277,126,'MADI IN');
 e('rj','ctl',220,151);note(e,220,175,'CONTROL');rj12(A,R,'remote',277,151);note(e,277,174,'REMOTE');o.k8?e('usbb','usb',220,199):e('usbc','usb',220,215);note(e,220,231,'USB');e('bnc','ref',277,199);note(e,277,231,'REF IN');
 field(e,'sdiin',cols(337,10),r);field(e,'sdiout',cols(838,6),r);field(e,'mv',[1143],r);note(e,1143,231,'MULTIVIEW');audio(R,e,r);note(e,1209,231,'ANALOG AUDIO');
 brace(R,316,800,230,'SDI INPUTS');brace(R,816,1104,230,'SDI OUTPUTS');
 if(o.k8){brace(R,316,800,12,'8K INPUTS',-1);brace(R,816,1104,12,'8K OUTPUTS',-1);cols(337,10).forEach((x,i)=>note(e,x,23,String(i+1),1.8));cols(838,6).forEach((x,i)=>note(e,x,23,String(i+1),1.8))}};
/* RJ12: the RJ45 body, made smaller and black */
const rj12=(A,R,id,x,y)=>{const P=A.pal,q=new (A.body.constructor);q.add(A.rb(13,14,1.4,.6,P.key,.2));const a=A.rb(9.8,8,.1,.4,P.pit,.02);a.position.set(0,-.8,1.4);q.add(a);const b=A.rb(4,3.4,.1,.3,P.pit,.02);b.position.set(0,4.4,1.4);q.add(b);for(let i=0;i<6;i++){const c=A.bx(.5,2.6,.15,P.gold);c.position.set((i-2.5)*1.05,-3,1.45);q.add(c)}return R.mm(id,q,x,y,{zoom:4.5},2)};

/* 4 M/E 4K Plus: four rack units, controls in the middle, air slots above and below */
const plus=o=>(k,A)=>{const P=A.pal,H=177.6,mm=.3629,q=px=>(px-37)*mm,y=py=>H-(py-1209)*mm,dep=q(575),D=122;
 const F=rack(A,{H,dep,zf:5.5,br:q(127),holes:[17,139,348,471].map(v=>H-v*M),screws:[[q(65),y(1234)],[q(105),y(1341)],[q(105),y(1453)],[q(105),y(1566)],[q(65),y(1672)],...[[548,1234],[507,1341],[507,1566],[548,1672]].map(([a,b])=>[q(a),y(b),2])],
  pits:[[507,1234],[548,1341],[507,1453],[548,1566],[507,1672]].map(([a,b])=>[q(a),y(b)]),vents:[[q(136),q(469),y(1441),y(1274),3.95,2],[q(136),q(469),y(1634),y(1467),3.95,2]]});
 face(A,244*M,5.5,(487-366)*M);
 /* cover plates above and below: a slanted recess with five air intakes under each edge */
 for(const s of [1,-1]){const Y=v=>s*(243.5-v)*M,X=v=>(v-662)*M,rev=a=>s>0?a:a.slice().reverse(),plate=rev([[X(1253.5),Y(120)],[X(1253.5),Y(0)],[X(70.5),Y(0)],[X(70.5),Y(120)],[X(103),Y(120)],[X(122),Y(85)],[X(1203),Y(85)],[X(1221),Y(120)]]).reverse();
  A.add(A.pl(plate,4,P.body,.5),0,H/2,.5);
  const fl=A.pl(rev([[X(1221),Y(121)],[X(1203),Y(84)],[X(122),Y(84)],[X(103),Y(121)]]).reverse(),1.4,P.lipd,.2);A.add(fl,0,H/2,1.2);
  [[235,360],[477,604],[721,848],[962,1092]].concat([]).forEach(([a,b])=>A.add(A.pl(rev([[X(b-14),Y(108)],[X(b),Y(85.5)],[X(a),Y(85.5)],[X(a+14),Y(108)]]).reverse(),.3,P.pit,.05),0,H/2,2.7))}
 wide(A,F,o,D);
 const R=back(A,{H,dep}),e=on(R),r=[0,1,2,3,4,5,6,7].map(i=>57+54.6*i);
 e('xlr','tco',137,108,3,{male:1,round:1}).scale.setScalar(.9);note(e,137,149,'TIMECODE GEN OUT');e('xlr','tci',137,207,3,{round:1}).scale.setScalar(.9);note(e,137,248,'TIMECODE IN');
 for(const [a,b] of [[109,81],[165,136],[109,180],[165,235]])R.mm(null,A.screw(2.4),a,b,{},2);
 e('iec','iec',137,306,{fuse:1});e('iec','iec',137,414,{fuse:1});
 [[219,166],[276,166],[219,221],[276,221]].forEach(([x,y],i)=>{e('bnc','madio',x,y);note(e,x-22,y-18,String(i+1),1.9)});brace(R,197,298,247,'MADI OUT');
 e('rj','tbrj',219,274);note(e,219,302,'TALKBACK');e('rj','ctl',219,329);note(e,219,357,'CONTROL');e('rj','ctl',219,382);note(e,219,408,'CONTROL');e('bnc','madii',276,275);note(e,276,302,'MADI IN 1');e('bnc','madii',276,330);note(e,276,357,'MADI IN 2');rj12(A,R,'remote',276,383);note(e,276,408,'REMOTE');e('usbc','usb',219,451);note(e,219,469,'USB');e('bnc','ref',276,439);note(e,276,469,'REF IN');
 field(e,'sdiin',cols(337,10),r);field(e,'sdiout',cols(838,6),r);for(const [a,b,t] of [[309,800,'SDI INPUTS'],[810,1108,'SDI OUTPUTS']]){brace(R,a,b,27,t,-1);brace(R,a,b,469,t)}
 field(e,'mv',[1143],r.slice(4));note(e,1143,469,'MULTIVIEW');audio(R,e,r.slice(4));note(e,1209,469,'ANALOG AUDIO')};

/* IP models: open front with diagonal ribs over a hexagon mesh */
const ip=o=>(k,A)=>{const P=A.pal,T=k.T,U3=o.plus,HP=U3?364:243,H=HP*M,mid=U3?182.5:121.5,mm=U3?.3623:.3672,z0=U3?46:42,top=U3?909:661,q=px=>(px-z0)*mm,y=py=>H-(py-top)*mm,dep=q(U3?593:585);
 const F=rack(A,{H,dep,zf:7.4,br:q(U3?176:171),holes:U3?[H-17*M,H-348*M]:[H-17*M,H-226*M],screws:(U3?[[158,941],[114,1041],[114,1140],[158,1240]]:[[152,692],[109,780],[152,868]]).map(([a,b])=>[q(a),y(b)]),pits:(U3?[[549,941],[566,1041],[566,1140],[549,1240]]:[[542,692],[558,780],[542,868]]).map(([a,b])=>[q(a),y(b)])});
 const hw=215.4,hh=H/2,mz=A.add(new T.Group,0,hh,0);
 mz.add(A.bx(hw*2,H-1,1,P.black));{const a=A.hexes(-hw+4,hw-4,-hh+3,hh-3,{p:4.9,r:2.25});a.position.z=.7;mz.add(a)}
 for(const s of [1,-1]){const e=A.bx(hw*2,1.6,3,P.body);e.position.set(0,s*(hh-.8),1.2);mz.add(e);const v=A.bx(1.6,H,3,P.body);v.position.set(s*(hw-.8),0,1.2);mz.add(v)}
 /* ribs: 45 degree bands that all point to the middle, cut to each quarter of the front */
 const cutp=(pts,f)=>{const r=[];pts.forEach((p,i)=>{const n=pts[(i+1)%pts.length],a=f(p),b=f(n);if(a>=0)r.push(p);if(a*b<0){const t=a/(a-b);r.push([p[0]+(n[0]-p[0])*t,p[1]+(n[1]-p[1])*t])}});return r};
 const pitch=48.5*M,half=11.5*M,B=hh-.2,tilt=Math.atan(5.2/hh);
 for(const sy of [1,-1]){const g=new T.Group;g.position.z=5.6;g.rotation.x=-sy*tilt;mz.add(g);for(const sx of [1,-1])for(let n=-Math.ceil(B/pitch);n<=Math.ceil(hw/pitch);n++){let p=[[0,0],[hw,0],[hw,B],[0,B]];p=cutp(p,([u,v])=>u-v-n*pitch+half);if(p.length)p=cutp(p,([u,v])=>half-(u-v-n*pitch));if(p.length<3)continue;
   /* a rib that would cross a control strip stops at its edge */
   const lim=(sx<0?21:62)*M,edge=(sx<0?160:215)*M;if(n*pitch>edge)p=cutp(p,([u,v])=>v-lim);if(p.length<3)continue;const yy=p.map(([u,v])=>[u*sx,v*sy]);if(sx*sy<0)yy.reverse();const r=A.pl(yy,2.2,P.body,.45);g.add(r)}}
 const strip=(pts,z,d)=>{const r=A.pl(pts.map(([a,b])=>[(a-662)*M,(mid-b)*M]).reverse(),d,P.body,.5);r.position.z=z;mz.add(r)};
 const m=mid;strip([[90,m-20],[463,m-20],[480,m],[463,m+20],[90,m+20]],2,5);strip([[947,m-61],[1253,m-61],[1253,m+60],[947,m+60],[894,m]],2,5);
 F.usbc('uf',113,m);{const j=new T.Group;j.add(A.la([[3.4,.2],[3.4,.9],[4.5,1.1],[5,.7],[5,0]].reverse(),P.nickel));j.add(A.cy(3.5,.15,P.pit));F.mm('hp',j,158,m,{zoom:4})}F.key('spk',201,m,26,26,'','K',{icon:(g,w,h)=>{g.fillStyle='#101112';g.fillRect(0,0,w,h);g.fillStyle=g.strokeStyle='#e9eceb';g.fillRect(w*.24,h*.4,w*.14,h*.2);g.beginPath();g.moveTo(w*.36,h*.4);g.lineTo(w*.5,h*.26);g.lineTo(w*.5,h*.74);g.lineTo(w*.36,h*.6);g.fill();g.lineWidth=w*.05;for(const r of [.1,.2,.3]){g.beginPath();g.arc(w*.5,h*.5,w*r,-.7,.7);g.stroke()}}});
 {const s=new T.Group;for(const i of [-1,0,1]){const b=A.rb(1.2,6.2,.25,.5,P.pit,.05);b.position.x=i*2.5;s.add(b)}F.mm('grl',s,242,m,{zoom:4})}
 F.lab(278,m,'ATEM',4.3,null,'#f2a71e');F.lab(o.plus?376:362,m,'4 M/E Constellation IP'+(o.plus?' Plus':''),4.3,null,'#f3f5f4');
 F.lab(1289,m,'2110 IP',4.6,null,'#f2a71e').position.z=-7.2*A.U;
 right(F,A,{x:1031,y:m,w:123,h:92,px:700,t:'Camera 1',kx:1152,mx:1215,ys:[m-34.5,m,m+34.5],kw:26});
 /* rear */
 const R=A.sheet([0,-dep],[H,-dep],{ox:OX,oy:HP,mm:M,rear:1}),e=on(R);R.lift=.1*A.U;R.mm(null,A.bx(424,1.4,1,P.black),OX,4);
 const pr=U3?[93,208.5]:[86],b=U3?122:0,mx=v=>(v-662)*M,my=v=>(HP/2-v)*M,skip=(X,Y)=>{const x=X/M+662,v=HP/2-Y/M;for(const p of pr)for(let c=0;c<4;c++){const a=344+226.5*c;if(x>a&&x<a+164&&v>p-31&&v<p+28)return 1}return v>116+b&&x<280||v>172+b&&x<686};
 R.mm(null,A.hexes(mx(97),mx(1228),my(HP-22),my(23),{p:4.9,r:2.3,skip}),OX,HP/2,{},.05);
 const qs=(x,y)=>{const g=new T.Group,f=k.frame(20.4,10.8,2.2,.9,.5,'#000000');f.material=P.steel;g.add(f);const i=A.rb(18.6,9,.2,.3,P.pit,.02);g.add(i);const c=A.bx(14,1.2,.8,P.dark);c.position.set(0,-1,.4);g.add(c);for(let j=0;j<19;j++){const t=A.bx(.35,.9,.1,P.gold);t.position.set((j-9)*.7,-1,1.25);g.add(t)}R.mm('qsfp',g,x,y,{zoom:5});e('led',null,x+33,y+9,'#22282a',1.4)};
 pr.forEach((p,j)=>{for(let c=0;c<4;c++){const x=395+226.5*c;qs(x,p);qs(x+69,p);note(e,x,p-20.5,'NETWORK 1');note(e,x+69,p-20.5,'NETWORK 2');note(e,x-39,p,String(j*4+c+1),3);brace(R,x-39,x+107,p+24.5,'100G 2110 IP VIDEO')}});
 e('iec','iec',132,182+b,{fuse:1});e('iec','iec',220,182+b,{fuse:1});R.mm(null,A.cy(1.7,.2,P.pit,20),314,198+b);e('usbc','usb',314,216+b);note(e,314,231+b,'USB');
 e('rj','mg',390,202+b);note(e,390,231+b,'1G MANAGEMENT');for(const [i,x] of [['ptp',459],['ptp',519],['c10',587],['c10',647]])e('rj',i,x,202+b);brace(R,429,549,231+b,'2110 PTP CLOCK');brace(R,556,677,231+b,'10G CONTROL')};

const U=12/482.6;
const views=(H,D,W,one)=>{const c=H/2;return {panel:{n:'Front',az:0,el:3,d:one?15:17.5,t:[0,c,0]},over:{n:'Whole unit',az:-26,el:22,d:one?17:19.5,t:[0,c,-D/2]},keys:{n:'Buttons',az:0,el:3,d:8,t:[-W*.18,c,0]},lcd:{n:'LCD and menu',az:0,el:3,d:7,t:[W*.28,c,0]},side:{n:'Side',az:90,el:3,d:Math.max(9,D*2.2+4,H*3.4+3)+W/2,t:[0,c,-D/2]},rear:{n:'Connections',az:180,el:3,d:one?15:17.5,t:[0,c,-D]}}};
const montext=o=>{const X=sdi({...o,me:2}),P={src:[55,57,58],cut:[57,58],auto:[57,58],ttype:[58],bars:[58],mp:[58],kmix:[56,58],dskmix:[56,58],ftb:[56],ptalk:[55],call:[55],pmix:[55],lev:[55],hs:[55,63],lcd:[55,58,59],knob:[56,58],menu:[56],set:[56],lock:[55]};const Y={};for(const i in P)Y[i]={...X[i],p:P[i]};
 Object.assign(Y.src,{n:`Source buttons 1 to ${o.ins}`,label:`1 to ${o.ins}`,what:'Choose the inputs of the switcher you control. As delivered, a source goes on air the moment you press it (cut bus).',pos:[['Red','This input is on air'],['Green','This input is next, in program/preview mode'],['White','The source of the output you chose, in output switching mode']],use:'Change the switching mode in the settings menu.'});
 Object.assign(Y.cut,{what:'Swaps the preview source to program at once.',use:'This works in program/preview mode.'});Object.assign(Y.auto,{use:'This works in program/preview mode.'});
 Y.ttype.what='Choose what AUTO does: a dissolve, a wipe, a dip or a digital effect.';delete Y.ttype.pos;Y.bars.what='Two extra source buttons, for color bars and black.';delete Y.bars.use;Y.mp.what='Select the still or clip in a media player as a source.';delete Y.mp.use;Y.kmix.use='Set the key up first, in the Upstream Key menu.';
 Y.dskmix.what='Belong to downstream keys 1 and 2, the layers on top of everything, such as a logo.';Y.dskmix.use='Set the keys up in the Downstream Keys menu.';Y.ftb.what='Fades the whole program to black.';Y.ftb.use='Set the rate and the sound in the Fade To Black menu.';
 Object.assign(Y.hs,{what:'Takes an intercom headset with a microphone, for talkback over the video network.',use:'Choose in ATEM Setup which network stream you hear.'});
 Object.assign(Y.lcd,{what:'Shows the picture from the switcher that you chose from the network, or a menu.',use:'Without a switcher, "disconnected" appears at the top.',p:[9,55,62]});delete Y.lcd.pos;
 Object.assign(Y.knob,{what:'Sets the sound level of the headset. In a menu, turn it to move through the list and change a value.'});delete Y.knob.use;Y.set.what='Opens the highlighted menu or confirms a setting.';
 Object.assign(Y.lock,{what:'Prevents accidental changes on air after you have tested everything.',use:'This manual does not say how long to hold the button.'});delete Y.lock.pos;
 return {...Y,
 n10:{n:'10G video network ports',label:'10G 2110 IP VIDEO, NETWORK 1, NETWORK 2',g:'rv',what:'Bring in one picture from the video network and send your talkback out.',use:'Use NETWORK 2 for a second, separate network as backup. Choose the stream in ATEM Setup or the ST 2110 menu.',spec:[['Standard','SMPTE ST 2110 over 10G Ethernet']],p:[55,60,62,64]},
 sdo:{n:'SDI outputs',label:'12G-SDI OUT',g:'rv',what:'Send the picture from the LCD to a monitor.',use:'For older equipment you can choose level A or B 3G-SDI in ATEM Setup.',p:[55,65]},
 hdo:{n:'HDMI output',label:'HDMI 4K OUT',g:'rv',what:'Sends the picture from the LCD to an HDMI screen.',p:[55]},
 c1:{n:'Control port',label:'1G CONTROL',g:'rd',what:'Connects the panel to the switcher, directly or through a network.',use:'Type the IP address of the switcher in the settings menu or in ATEM Setup.',p:[9,56,59,60]},
 usb:{n:'USB-C port',label:'USB',g:'rd',what:'Connects a computer with ATEM Setup, for settings and updates.',p:[59,61]},
 iec:{n:'Two mains inputs',g:'rd',what:'Take a standard IEC power cable. The LCD turns on as soon as it has power.',use:'The second input is a backup.',p:[8,9]}}};
const monmenu=()=>{const m=menus({ip:1}),pg=p=>56;for(const t of m.tabs){t.p=56;for(const i of t.items)i.p=56}const [a,,c,d]=m.tabs;a.items.find(i=>i.n=='ST-2110').n='ST 2110';a.items.find(i=>i.n=='ST 2110').what='Chooses the network stream for the LCD, SDI and HDMI outputs.';a.items.find(i=>i.n=='Outputs').opts='';c.items[2].what='Sets the sound, talkback and mix minus on switchers that support it.';
 d.items=[{n:'ATEM switcher IP address',what:'The address of the switcher you want to control.',p:[56,59]},{n:'Switching mode',what:'Chooses how the source buttons work.',opts:'Cut bus (default), program/preview, output switching',p:57},{n:'Video standard',what:'Sets the video format of the panel.',p:56},{n:'Network',what:'The addresses of the control port and the 10G video ports.',opts:'DHCP (default), static IP',p:[56,60,61]}];d.p=[56,57];m.intro+=' The list depends on the switcher you control.';return m};
const D=(id,title,intro,o)=>{const X=o.mon?montext(o):o.ip?ipt(o):sdi(o);if(o.me==1)delete X.bars;ATEM.texts[id]=X;X.groups=groups;const u=o.me==1?10/279.4:U,W=o.me==1?10:12,vw=views(o.H*u,o.dep*u,W,o.me==1);if(o.ip)delete vw.keys;
 ATEM.def(id,{family:id,U:u,title,intro,manual:o.mon?PAN:MAN,sources:[{n:SHAPE,url:'https://www.blackmagicdesign.com/products/'+(o.ip||o.mon?'atemconstellationip':o.k8?'atemconstellation8k':'atemconstellation')+'/techspecs'}],floor:0,center:[0,o.H*u/2,-o.dep*u/2],dist:19,views:vw,menus:o.mon?monmenu():menus(o),ids:Object.keys(X).filter(i=>i!='groups'),build:(o.ip?ip:o.plus?plus:o.me==4?four:o.me==2?two:one)(o),
 gaps:[...(o.gaps||[]),'The manual gives no size or full connector list. The shape comes from the maker\'s photos and drawings of the front, rear and side. The top and bottom are not shown there, so they are plain here.',...(o.ip||o.mon?[]:['The manual shows REF IN but does not explain it.'])]})};
D('con-1me-hd','ATEM 1 M/E Constellation HD','Compact HD switcher with 10 SDI inputs, 6 outputs and control buttons on the front.',{me:1,ins:10,outs:6,H:47.2,dep:152});
D('con-2me-hd','ATEM 2 M/E Constellation HD','HD rack switcher with 20 SDI inputs, 12 outputs and 2 multiviews.',{me:2,ins:20,outs:12,H:44,dep:151});
D('con-4me-hd','ATEM 4 M/E Constellation HD','HD rack switcher with 40 SDI inputs, 24 outputs, 4 multiviews and MADI audio.',{me:4,ins:40,outs:24,H:88.4,dep:201});
D('con-1me-4k','ATEM 1 M/E Constellation 4K','Compact Ultra HD switcher with 10 SDI inputs and 6 outputs.',{me:1,uhd:1,ins:10,outs:6,H:47.2,dep:205});
D('con-2me-4k','ATEM 2 M/E Constellation 4K','Ultra HD rack switcher with 20 SDI inputs, 12 outputs and 2 multiviews.',{me:2,uhd:1,ins:20,outs:12,H:44,dep:204});
D('con-4me-4k','ATEM 4 M/E Constellation 4K','Ultra HD rack switcher with 40 SDI inputs, 24 outputs, 4 multiviews and MADI audio.',{me:4,uhd:1,ins:40,outs:24,H:88.4,dep:305});
D('con-4me-4k-plus','ATEM 4 M/E Constellation 4K Plus','Large Ultra HD switcher with 80 SDI inputs, 48 outputs and four MADI outputs.',{me:4,uhd:1,plus:1,ins:80,outs:48,H:177.6,dep:195,gaps:['The manual does not explain the timecode connectors, the second control port or how to reach inputs 41 to 80 from the front panel.']});
D('con-8k','ATEM Constellation 8K','Switcher for HD, Ultra HD and 8K. In 8K, four SDI connectors work together as one input.',{me:4,uhd:1,k8:1,ins:40,outs:24,H:88.4,dep:302});
D('con-ip','ATEM 4 M/E Constellation IP','Switcher for video over a network (SMPTE-2110), with four 100G port pairs for 32 inputs and 32 outputs.',{me:4,ip:1,H:88.6,dep:199,gaps:['The manual does not explain the audio button, the rear USB-C port or the small hole above it.']});
D('con-ip-plus','ATEM 4 M/E Constellation IP Plus','The larger network model, with eight 100G port pairs for 64 inputs and 64 outputs.',{me:4,ip:1,plus:1,H:132.8,dep:198,gaps:['The manual does not explain the audio button, the rear USB-C port or the small hole above it.']});
D('mon-20','ATEM Monitoring Rack Panel 20','Rack panel with 20 source buttons and a screen, to control and check a switcher from the rack.',{me:2,uhd:1,mon:1,ins:20,H:44.2,dep:198,gaps:['The manual names the BARS, BLACK, MP, KEY and DSK buttons, but does not explain each one.']});
D('mon-40','ATEM Monitoring Rack Panel 40','The same panel with 40 source buttons and a larger screen.',{me:4,uhd:1,mon:1,ins:40,H:88.4,dep:196,gaps:['The manual names the BARS, BLACK, MP, KEY and DSK buttons, but does not explain each one.']});
}
