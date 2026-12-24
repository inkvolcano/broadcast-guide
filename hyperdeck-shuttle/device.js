// HyperDeck Shuttle guide: content. All facts are from the September 2025 manual unless a source is named.
{
const SHAPE='https://www.blackmagicdesign.com/products/hyperdeckshuttle',HD=['shd'],K4=['s4k'];
const press=(id,l)=>[[l||'Press it',id]];
const controls=[
{id:'rec',n:'Record',label:'●',g:'transport',what:'Starts recording straight away. Record and play light up, and the light of the media in use turns red.',use:'No input on the screen? You may be in playback mode. Press REC to go to record mode.',p:[6,8,9],try:press('rec')},
{id:'play',n:'Play',label:'▶',g:'transport',what:'Plays the clip.',pos:[['Press','Play. The media light turns green'],['Press again while playing','Loop all clips, or only this clip when clip mode is on']],warn:'The codec setting must match the clips you want to play.',p:[9,10],try:press('play')},
{id:'stop',n:'Stop',label:'■',g:'transport',what:'Ends a recording or playback. It also leaves shuttle and closes the volume navigation window.',m:HD,p:[8,11,94],try:press('stop')},
{id:'stop',n:'Stop',label:'■',g:'transport',what:'Ends a recording or playback. In playback mode, press it again to go back to record mode and see the input.',m:K4,p:[9,35,94],try:press('stop')},
{id:'prev',n:'Skip back',label:'|◀',g:'transport',what:'Goes to the start of the clip. Press again for earlier clips. In the Shuttle HD menu it moves the highlight.',p:[9,13],try:press('prev')},
{id:'next',n:'Skip forward',label:'▶|',g:'transport',what:'Goes to the next clip. In the Shuttle HD menu it moves the highlight. Both skip buttons flash when the setup software asks the recorder to identify itself.',p:[9,13],try:press('next')},
{id:'clip',n:'Clip mode',label:'CLIP',g:'transport',what:'Limits playback to one clip, so it stops when the clip ends.',pos:[['Normal use','Clip mode on or off'],['With volume navigation open','Go up one folder level']],p:[10,94],try:press('clip')},
{id:'dial',n:'Search dial',g:'search',what:'The big wheel moves through your clips. The round dent is for your fingertip.',pos:[['Jog','Frame by frame'],['Scroll','The picture follows your hand, through everything on the media'],['Shuttle','Faster the further you turn, up to x50'],['Teleprompter','Sets the speed of the script']],p:[11,12,95],try:[['Turn left','dial:-1'],['Turn right','dial:1']]},
{id:'jog',n:'Jog',label:'JOG',g:'search',what:'The dial now moves the clip one frame at a time.',use:'Press JOG and SCR together for shuttle: turn left to rewind or right to go forward.',p:[11],try:[['Press it','jog'],['Press JOG and SCR','both']]},
{id:'scr',n:'Scroll',label:'SCR',g:'search',what:'The dial now moves quickly through all your clips, and stays locked to your movement. It also opens the volume navigation window with the file path.',pos:[['Press','Scroll, and open volume navigation'],['Press again','Go down one folder level'],['CLIP','Go up one level'],['STOP or PLAY','Close the window']],warn:'You only see clips that match the codec and default standard you have set.',p:[11,94],try:press('scr')},
{id:'menub',n:'Menu',label:'MENU',g:'menu',m:HD,what:'Opens the settings as an overlay on the HDMI output. In the menu it takes one step back.',warn:'Close the menu when you are done. Otherwise it stays in the picture that goes to your switcher.',p:[6,13],try:press('menu'),go:'rec'},
{id:'setb',n:'Set',label:'SET',g:'menu',m:HD,what:'Opens the highlighted item and confirms your choice.',p:[13],try:press('set')},
{id:'menub',n:'Menu',label:'MENU',g:'menu',m:K4,what:'Opens the dashboard with all settings on the touchscreen, the same as the menu icon at the top right of the screen.',p:[38],try:press('menu'),go:'rec'},
{id:'setb',n:'Set',label:'SET',g:'menu',m:K4,what:'The manual explains this button only for the Shuttle HD, where it confirms a choice in the menu. On this model you choose by touch.',p:[13,38]},
{id:'leds',n:'Media lights',label:'DISK   SD',g:'menu',what:'Show what the SD card and the external disk are doing.',pos:[['Green, then off','Checking the card, then ready'],['Red','Recording'],['Green','Playing']],p:[8,9]},
{id:'lcd',n:'Touchscreen',m:K4,g:'screen',what:'A 7 inch screen with the picture and all settings. Tap an icon to change it, swipe up or down to hide the lower toolbar.',pos:[['Top bar','Monitor overlays, codec, format, timecode, source, M.2 drive, scopes, menu'],['Bottom bar','Skip, record, play and stop, storage, audio meters'],['Swipe left or right','Move through a clip in playback'],['Swipe in from the left edge','The slate, for scene, take and lens details']],spec:[['Size','7 inch']],p:[26,34,36,61],go:'home.main'},
{id:'speaker',n:'Speaker',m:K4,g:'screen',what:'The built-in speaker. Tap the audio meters on the screen to change the volume.',p:[38,49],go:'aud.spk'},
{id:'spk',n:'Speaker button',m:K4,g:'screen',what:'The maker’s drawing calls this the speaker control. The manual does not describe the button itself. In the simulator it switches the speaker on and off.',p:[38,49],try:press('spk'),go:'aud.spk'},
{id:'sd1',n:'SD card slot',label:'SD CARD',g:'media',m:HD,what:'Takes an SD card for recording and playback.',use:'Gold contacts facing up. Push until it locks. The SD light turns green while the card is checked, then goes out.',warn:'For 1080p at up to 60 fps, use a fast card. The manual has a list.',p:[8,25,74],try:[['Insert a card','in:sd1'],['Take it out','out:sd1']],go:'sto.media1'},
{id:'sd1',n:'SD card slot',label:'SD CARD',g:'media',m:K4,what:'Takes an SD card for recording and playback. It is media 1 on the screen.',use:'Gold contacts facing up. Push until it locks.',spec:[['Card speed','Fast UHS-II, above 220 MB/s for 2160p60']],p:[8,68,74],try:[['Insert a card','in:sd1'],['Take it out','out:sd1']],go:'home.sto'},
{id:'usb',n:'External disk',label:'EXT DISK',g:'media',m:HD,what:'Records to a USB-C flash disk, or to a hub or dock with one or more drives.',spec:[['Connector','USB-C'],['Speed','Up to 5Gb/s']],p:[25,75],try:[['Connect a disk','in:usb'],['Remove it','out:usb']],go:'sto.media2'},
{id:'usb',n:'External disk',label:'EXT DISK',g:'media',m:K4,what:'Records to a USB-C flash disk, or to a hub or dock with several drives. It is media 2 on the screen.',spec:[['Connector','USB-C'],['Speed','The manual says up to 10Gb/s, the maker’s specs page says up to 5Gb/s']],p:[69,75],try:[['Connect a disk','in:usb'],['Remove it','out:usb']],go:'home.sto'},
{id:'m2',n:'M.2 drive, under the cover',m:K4,g:'media',what:'An internal drive for recording. The 2TB version comes with one installed. In the other version you add your own.',use:'Switch the power off, turn the unit over, undo the screw, slide the drive in, fit a heat pad and fasten it. Then format it on the screen.',pos:[['Network Storage','Record on it and share it over the network'],['Record Cache','Hold recordings briefly, then copy them to slower media']],spec:[['Type','M.2 2280 PCIe, 22 x 80 mm']],p:[87,89,90],try:[['Fit the drive','in:m2'],['Take it out','out:m2']],go:'set.m2'},
{id:'dc',n:'12V DC input',label:'+12V DC',g:'power',m:HD,what:'Takes the supplied power adapter, or another 12V supply.',use:'Tighten the locking ring so the cable cannot fall out.',spec:[['Power','12V, 36W']],p:[5,25]},
{id:'dc',n:'12V DC input',label:'+12V DC',g:'power',m:K4,what:'Takes the supplied power adapter, or another 12V supply.',use:'Tighten the locking ring so the cable cannot fall out.',spec:[['Power','12V, 60W']],p:[5,68]},
{id:'eth',n:'Ethernet',label:'ETHERNET',g:'power',m:HD,what:'Records to network folders, copies files, and lets an ATEM switcher or a computer control the recorder.',p:[17,25],go:'set.ip'},
{id:'eth',n:'10G Ethernet',label:'10G ETHERNET',g:'power',m:K4,what:'Records to network folders, copies files, shares the internal M.2 drive, and lets an ATEM switcher or a computer control the recorder.',spec:[['Speed','10Gb/s']],p:[68,84,92],go:'set.ip'},
{id:'remin',n:'Remote',label:'REMOTE IN/OUT',g:'power',m:K4,what:'Lets another recorder or controller operate this one, once Remote is on.',use:'This model can be controlled by a HyperDeck Studio Pro, Plus or Extreme, but it cannot control others.',spec:[['Connector','DE-9, RS-422']],p:[57,68],go:'set.remote'},
{id:'hdmiin',n:'HDMI input',label:'HDMI IN',g:'video',m:HD,what:'The video source you want to record.',warn:'Switch off overlays on your camera’s output, or they will be recorded.',p:[6,14],go:'rec.input'},
{id:'hdmiin',n:'HDMI input',label:'HDMI 4K IN',g:'video',m:K4,what:'A video source to record. SDR and HDR are detected when the signal is marked correctly.',spec:[['Up to','2160p60']],p:[7,69],go:'rec.input'},
{id:'hdmiout',n:'HDMI output',label:'HDMI OUT',g:'video',m:HD,what:'Goes to your screen or switcher. It also shows the menu, the file path window and the teleprompter script.',p:[6,13,25,95],go:'set.pos'},
{id:'hdmiout',n:'HDMI output',label:'HDMI 4K OUT',g:'video',m:K4,what:'The full quality picture for a television or monitor, with HDR when the display supports it.',spec:[['Up to','2160p60']],p:[69]},
{id:'sdiin',n:'SDI input',label:'SDI IN',g:'video',m:K4,what:'A video source to record. The sound comes in with the picture.',spec:[['Type','12G-SDI'],['Up to','2160p60']],p:[7,69],go:'rec.input'},
{id:'loop',n:'SDI loop output',label:'SDI LOOP OUT',g:'video',m:K4,what:'A loop output for SDI. The manual draws and labels it but does not explain it.',p:[68,69]},
{id:'sdiout',n:'SDI outputs A and B',label:'SDI OUT A, B',g:'video',m:K4,what:'Send the picture to other equipment. Together they can play a ProRes 4444 file as fill (A) and key (B) for an ATEM switcher.',spec:[['Type','12G-SDI']],p:[69],go:'set.3g'},
{id:'monout',n:'Monitor outputs',label:'MONITOR OUT',g:'video',m:K4,what:'A smaller picture with status text, timecode, drives and audio meters on top. There is one on HDMI and one on SDI.',use:'They can also show a LUT. Turn on Clean Feed for the picture alone.',p:[69,70],go:'mon.clean'},
{id:'phones',n:'Headphone socket',g:'video',m:K4,what:'For checking the sound. Tap the audio meters on the screen to set the volume.',spec:[['Size','1/4 inch (6.35 mm)']],p:[69],go:'aud.hp'},
{id:'refin',n:'Reference and timecode input',label:'REF IN/TC IN',g:'sync',m:K4,what:'One BNC for two jobs: lock to an external sync generator, or take timecode from another device.',use:'For timecode, set Timecode Input to External.',p:[52,68],go:'set.tcin'},
{id:'refout',n:'Reference output',label:'REF OUT',g:'sync',m:K4,what:'Sends black burst or tri-sync from the built-in sync generator, so other equipment can lock to it.',p:[68]}
];
const HOME=[
 ['Monitor overlays','home.mon','Zebra, focus assist, frame guides, grid, false color, contrast, brightness and saturation for this screen. The recording never changes.',[27,28,29,30]],
 ['Codec','rec.codec','Shows the codec. Tap it to change it.',[30]],['Standard','','Resolution and frame rate of the clip or the source. “No signal” means no valid signal comes in.',[31]],
 ['Timecode','','Tap to switch between timecode (TC) and the time counter of the timeline. It is red while recording.',[31]],
 ['Source','rec.input','Shows SDI or HDMI. Tap it to change it.',[31]],
 ['M.2 SSD or Cache','set.m2','Recording time left on the internal drive. As a cache, tap for the time used. Red means recording, green copying, flashing green and white means the media is full and files are waiting.',[31,92]],
 ['Video scopes','home.scope','Waveform, parade, vector and histogram. The gear sets brightness and background, the small window icon keeps the picture in view.',[32,33]],
 ['Dashboard menu','rec','Opens all settings: Record, Monitor, Audio, Setup and LUTs.',[34]],
 ['Transport buttons','','Skip, record, play and stop. Hold a skip button for shuttle, from half speed to x50. A timeline of all clips appears when playback stops.',[34,35]],
 ['Storage','home.sto','Both media with their time left. Blue is in use, red is recording, white is connected but not in use. Tap to change media, format or connect to the network.',[37,80,81,82,84]],
 ['Audio meters','home.aud','Four channels. Tap for the headphone and speaker volume.',[37]],
 ['Slate','home.slate','Swipe in from the left edge. Reel, scene, take, good take, interior or exterior, day or night, plus project and lens details. They are saved in the clip.',[61,62,63,64,65,66]]];
const dashTabs=[{n:'Main screen',p:26,items:HOME.map(h=>({n:h[0],what:h[2],p:h[3],...(h[1]?{go:h[1]}:{})}))},...DASH.map(t=>({n:t.n,p:t.p,items:t.pages.flatMap((pg,pi)=>pg.map(i=>({n:i.n,what:i.what,p:i.p,go:t.id+'.'+i.id,at:'Page '+(pi+1)+(i.out?', for LCD and Monitor':''),...(i.optsText||i.o?{opts:i.optsText||i.o.join(', ')}:i.t=='sl'?{opts:i.min+' to '+i.max+i.unit}:{})})))}))];
const hdTabs=HD_MENUS.map(g=>{let sec='';return {n:g.n,p:g.p,items:g.items.flatMap(i=>{if(i.h){sec=i.h;return []}const op=i.optsText||(i.o?i.o.join(', '):'');return [{n:i.n,what:i.what,p:i.p,go:g.id+'.'+i.id,...(sec?{at:sec}:{}),...(op?{opts:op}:{})}]})}});
const top={az:0,el:1.45*57.3};
Guide({
 title:'HyperDeck Shuttle',intro:'Blackmagic Design tabletop recorders. Turn the model, tap a control and try it out.',maker:'Blackmagic Design',example:'jog, codec, teleprompter',
 manual:{name:'HyperDeck Shuttle manual (PDF)',url:'https://documents.blackmagicdesign.com/UserManuals/HyperDeckShuttleHDManual.pdf',date:'September 2025',size:'111 MB'},
 sources:[{n:'Maker’s tech specs: sizes, drawings and connectors',url:SHAPE+'/techspecs'},{n:'Maker’s product page: pictures used for the shape of the 3D models',url:SHAPE}],
 models:[
  {id:'shd',n:'Shuttle HD',over:{floor:-1.21,menus:{title:'Menu on the HDMI output',intro:'The picture below is what comes out of HDMI OUT. Press the buttons, or choose a setting to jump to it.',frame:'menu.html#shd',tabs:[...hdTabs,...HDSETUP.tabs('shd')]},views:{front:{n:'Overview',az:-24,el:34,d:13.5,t:[0,-.1,0]},top:{n:'From above',az:0,el:83,d:16.5,t:[0,.3,0]},side:{n:'Side',az:90,el:4,d:15,t:[0,0,0]},back:{n:'Back',az:180,el:-2,d:11,t:[0,-.2,-3]}}}},
  {id:'s4k',n:'Shuttle 4K Pro',over:{floor:-.93,menus:{title:'Touchscreen',intro:'A working copy of the screen. Tap anything on it, or choose a setting to jump to it. What you do here also shows on the 3D model.',frame:'menu.html#s4k',tabs:[...dashTabs,...HDSETUP.tabs('s4k')]},views:{front:{n:'Overview',az:-20,el:36,d:17,t:[0,-.1,0]},top:{n:'From above',az:0,el:83,d:17,t:[0,.3,0]},side:{n:'Side',az:90,el:4,d:14,t:[3,0,0]},backl:{n:'Back, power and control',az:180,el:-2,d:8.5,t:[2.3,-.15,-2.3]},backr:{n:'Back, video',az:180,el:-2,d:8.5,t:[-2.3,-.15,-2.3]},under:{n:'Underneath',az:180,el:-62,d:18,t:[0,-.6,0]}}}}],
 groups:[{id:'transport',n:'Record and play'},{id:'search',n:'Search dial'},{id:'menu',n:'Menu buttons and lights'},{id:'screen',n:'Screen and speaker'},{id:'media',n:'Cards and drives'},{id:'video',n:'Back: video and sound'},{id:'sync',n:'Back: sync and timecode'},{id:'power',n:'Back: power, network and control'}],
 start:{n:'Tap any control',what:'Drag to turn the recorder. Tap a button, slot or connector to read what it does. Many buttons can also be pressed: the screen and lights react.'},
 controls,build,
 gaps:[
  'Shape, sizes and positions were measured from the maker’s own top, side and back pictures. The maker’s logo is left off on purpose.',
  {t:'The underside of the Shuttle HD is not shown by the maker, so its feet and screws are not confirmed.',m:HD},
  {t:'The specs page gives a height of 2.83 inches, but the drawing next to it measures about 2.17 inches (55 mm). The model follows the drawing.',m:K4},
  {t:'The manual mentions a 3D LUT button on the front (p.59). The maker’s pictures of this model show only a speaker button, so there is no LUT button here.',m:K4},
  {t:'The manual says the drive list also works with several USB drives. The simulator has one.',m:K4},
  'The file path window follows the picture on manual page 94, with the folder names shown there. The folders cannot be opened here.',
  'The manual names x50 as the top shuttle speed and, for the 4K Pro, x1/2 as the lowest. It does not list the speeds in between, so the simulator shows no number for them.',
  {t:'The manual does not show the windows for the camera choice, the server password and the white balance calibration. Those are left out.',m:K4},
  'Where the manual does not list every choice of a setting, the working menu has only the ones it shows.',
  'Clips, pictures, meter levels, times left and the teleprompter script are sample content.',
  'The setup program and the web page are drawn after the pictures in the manual, which mix the Shuttle HD and the 4K Pro. The windows for a signing request and for deleting a file are described but not pictured, so they are left out. Network commands are not covered here.'
 ]
});
}
