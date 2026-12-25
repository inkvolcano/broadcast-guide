const DL='https://products.telex.com/download/',DS={n:'data sheet',s:'PAM-16 data sheet, page 2',u:DL+'98247#page=2'};
/* p: printed page of the user instructions (98248), PDF page = p + 2 */
const C=(id,n,g,what,p,x)=>({id,n,g,what,p,...x}),T=(n,say,s,c,p,x)=>({n,say,s,c,p,...x});
const CONTROLS=[
 C('key','Listen keys','keys','16 keys to listen to sound from the intercom system. The name of each one is in the display above it.',[9,27,30],{pos:[['Hold','You listen while you press'],['Tap','Listening stays on. Tap again to switch it off'],['Hold in MANY mode','After 2 to 3 seconds the other keys go off, until you let go'],['Hold in ONE mode','After 2 to 3 seconds the key stays on when you tap other keys']],k:'button push monitor hear channel solo latch',try:[['Tap AUD1','key:1'],['Hold CAM1','hkey:13'],['Let go','letgo']],go:'SERVICE|MODE'}),
 C('display','Name displays','keys','16 displays of four characters with the names on the keys.',[8,30],{pos:[['Dashes','Nothing is on the key'],['Stars at the start','Normal for a moment. If they stay, the panel has no contact with the intercom system']],k:'screen asterisks dashes empty brightness no connection',go:'SERVICE|DIMMER'}),
 C('window','Call waiting window','menu','Shows the name of a port that calls you, and the menu while you work with SELECT.',[7,10,13],{pos:[['SET ADDR','The panel still needs its address'],['MD1 at the start','The numbers of the key groups must be set again'],['(SERV)','The SERVICE menu is locked with a code']],k:'screen caller incoming call display menu',try:[['Example call','callIn'],['Put it on key 16','sh'],['','key:15']].slice(0,2)}),
 C('select','SELECT knob','menu','Opens and works the menu.',['i',13,22],{pos:[['Turn','Goes through the list'],['Tap','Chooses'],['Double-tap','Goes one step back'],['Hold for 2 seconds','Leaves the menu and clears the window'],['Hold and tap a key','Puts the name in the window on that key']],use:'Without a step for 30 seconds the panel leaves the menu by itself.',k:'encoder settings setup',try:[['Turn','turn:1'],['Tap','tap'],['Double-tap','dbl'],['Hold','hold']],go:'DISPLAY'}),
 C('volume','VOLUME knob','vol','Changes the volume, and chooses what you change.',[10],{pos:[['Turn','Louder or softer'],['Tap once','SPKR, the speaker'],['Tap twice','PRGM, the program sound. The manual also calls it Aux']],k:'loud soft speaker program encoder',try:[['Louder','vturn:1'],['Softer','vturn:-1'],['SPKR','vtap:1'],['PRGM','vtap:2']]}),
 C('ring','Light ring','vol','Lights around the VOLUME knob that show the level.',[8],{k:'led volume level green',try:[['Louder','vturn:1'],['Softer','vturn:-1']]}),
 C('source','SPKR and PRGM lights','vol','Show what the VOLUME knob works on.',[8,10],{pos:[['Red','The VOLUME knob works on this one'],['Green','Not chosen']],k:'led speaker program red green',try:[['SPKR','vtap:1'],['PRGM','vtap:2']]}),
 C('spkout','SPEAKER OUT','back','Output for a speaker.',[30],{spec:[['Seen in the drawing','3-pin XLR, female, with a release tab'],['Power','5 W into 4 ohm'],['Frequency range','100 to 8000 Hz']],k:'loudspeaker xlr monitor output',warn:'The power comes from the data sheet of the PAM-16, page 2.'}),
 C('aux','AUX','back','Connector named AUX in the manual. The manual does not say more about it.',[30],{spec:[['Seen in the drawing','3-pin XLR, male']],k:'xlr program input'}),
 C('lineout','LINE OUT','back','Output with the sound of the panel at line level.',[30],{spec:[['Seen in the drawing','3-pin XLR, female, with a release tab']],use:'The data sheet says that the output can also go back to the intercom system as an input for IFBs.',k:'xlr mix ifb output'}),
 C('frame','FRAME, telephone type socket','back','Goes to a port of the intercom system. The 9-pin connector beside it is wired in parallel.',[30],{label:'FRAME',k:'matrix rj11 cable connect'}),
 C('frame9','FRAME, 9-pin connector','back','Goes to a port of the intercom system. The telephone type socket beside it is wired in parallel.',[30],{spec:[['Type','9-pin D-sub, female']],k:'matrix db9 cable connect'}),
 C('cim','CIM, expansion panel connector','back','For expansion panels.',[24,26,30],{label:'CIM',k:'ekp expansion more keys'}),
 C('ac','Mains inlet, fuse and switch','back','Power for the panel, with a fuse and an on and off switch.',[7,30],{spec:[['Mains','90 to 264 V AC, 50/60 Hz'],['Type','IEC 320']],use:'The manual also names versions with an external power supply. Those have no power switch.',k:'supply cable iec power'}),
 C('panel','Front','body','Sunken front between two rails.',[30],{k:'color black gray'}),
 C('rack','Rack plates','body','For a 19 inch rack, one unit high.',[30],{k:'mount ears'}),
 C('case','Case','body','Metal case.',[30],{ref:DS,p:undefined,spec:[['Depth','127 mm'],['Weight','2.04 kg'],['In use','\u221210 to +41 \u00b0C']],k:'size depth weight temperature'}),
 C('cover','Raised part of the top','body','The drawing of the back shows a raised part on this side of the top.',[30],{k:'top cover'}),
 C('back','Back plate','body','Holds the connectors.',[30],{k:'rear'}),
 C('under','Underside','body','No picture of it was found.',[30],{k:'bottom'})].map(c=>{if(c.p===undefined)delete c.p;return c});
const TASKS=[
 T('Listen to a channel','hear, monitor, camera, director',['Tap the key under the name. A light on the key comes on.','Tap it again to stop.'],['key','display'],[9]),
 T('Listen to one channel for a moment','solo, quick, only one',['In MANY mode, hold the key. After 2 to 3 seconds the other keys go off.','Let go and they come back.'],['key'],[27],{go:'SERVICE|MODE|MANY'}),
 T('Hear only one channel at a time','one mode, switch over',['Open SERVICE, MODE, ONE and tap SELECT.','A tap on another key now switches the first one off.'],['select','key'],[27],{go:'SERVICE|MODE|ONE'}),
 T('Change the volume','louder, softer, speaker, program',['Tap VOLUME once for the speaker, or twice for the program sound.','Turn VOLUME.'],['volume','ring','source'],[10]),
 T('Make one channel louder or softer','listen level, crosspoint, balance',['Turn SELECT to LEVEL and tap.','Hold the key and turn SELECT.'],['select','key'],[21],{go:'LEVEL'}),
 T('Put another name on a key','assign, change key, add channel',['Open KEY ASGN, LISTS, and choose a list.','Turn SELECT to the name.','Hold SELECT and tap the key.'],['select','window','key'],[16,17],{go:'KEY ASGN|LISTS'}),
 T('Put a caller on a key','call waiting, copy name',['Wait until the name is in the call waiting window.','Hold SELECT and tap a key.'],['window','select','key'],[10]),
 T('Copy a key','duplicate',['Open KEY ASGN, COPY and tap SELECT.','Tap the key to copy, then the other key.','Hold SELECT for 2 seconds to stop.'],['select','key'],[15],{go:'KEY ASGN|COPY'}),
 T('Empty a key','clear, remove, delete name',['Open KEY ASGN, CLEAR and tap SELECT.','Tap the key.'],['select','key'],[15],{go:'KEY ASGN|CLEAR'}),
 T('Get another set of names','page, more channels, setup',['Turn SELECT to PAGE 1 to PAGE 4 and tap.','Tap any key on the panel.'],['select','key'],[22],{go:'PAGE 2'}),
 T('Make the displays brighter or darker','dimmer, brightness',['Open SERVICE, DIMMER and tap SELECT.','Turn SELECT, then tap.'],['select','display'],[23],{go:'SERVICE|DIMMER'}),
 T('Lock the settings with a code','password, passcode, unlock',['Open SERVICE, LOCK and tap SELECT.','Tap four keys. That is the code.','To open it, choose (SERV) and tap the same keys.'],['select','key'],[22,23],{go:'SERVICE|LOCK'}),
 T('Set the address of the panel','port, new place, first start',['Open SERVICE, SET ADDR and tap SELECT.','Turn to the address and tap. Table 1 on page 11 gives the address for each port.'],['select','window'],[7,11,28],{go:'SERVICE|SET ADDR'}),
 T('Find out why the displays keep showing stars','asterisks, no connection, not working',['The panel has no contact with the intercom system. Check the cable.'],['display','frame','frame9'],[8]),
 T('Repair a group of four keys that does not work','module, md1',['Open SERVICE, MOD ASGN and tap SELECT.','Choose the number and tap, then choose the panel.','Hold a key of the group and tap SELECT.'],['select','key','window'],[23,25],{go:'SERVICE|MOD ASGN'}),
 T('Test the panel','broken key, lights, self test',['Open SERVICE, TEST PNL and tap SELECT.','Tap the keys and knobs. OK means that they work.'],['select','key'],[28],{go:'SERVICE|TEST PNL'})];
const G=(t,m)=>({t,m}),GAPS=[
 G('Only a small part of the light gray panel is in a photo: the window, the knobs and the lights. The rest follows the black panel. The color of its keys is not confirmed.',['g']),
 G('The manual does not say what AUX and LINE OUT are for. AUX is a male connector in the drawing and the two outputs are female. The model follows the drawing.'),
 G('The manual speaks of an internal speaker. The photos of the front show none, and the drawing has a speaker output on the back.'),
 G('The data sheet gives a height of 88.9 mm, but also says that the panel is one rack unit high. The photo and the drawing show one unit, so the model has 44 mm.'),
 G('The manual speaks of CALL and MENU indicators. The photos and the drawing do not show them, so the model has none.'),
 G('The photo has two light windows on each key. The manual explains only the right one, for listening.'),
 G('The manual does not say in which mode the panel starts. The practice copy starts in MANY mode. How the LEVEL value looks in the window is also not shown.'),
 G('The manual does not name the CIM connector in its text. The drawing calls it the expansion panel connector.'),
 G('The raised part on the top is only visible from behind, so its depth is not known. Color of the back, the top and the underside are not confirmed.')];
const V={hero:{n:'Overview',az:-24,el:22,d:14.4},front:{n:'Front',az:0,el:0,d:15.4},left:{n:'Keys, left',az:-6,el:10,d:6,t:[-3,0,.1]},right:{n:'Keys, right',az:0,el:10,d:6,t:[1,0,.1]},pad:{n:'Window and knobs',az:6,el:8,d:4.2,t:[4.1,0,.1]},rear:{n:'Back',az:180,el:3,d:14.6},reara:{n:'Back, sound',az:180,el:6,d:4.6,t:[1.4,0,-3]},rearl:{n:'Back, system and power',az:180,el:6,d:4.8,t:[-3.6,0,-3]},side:{n:'Side',az:-90,el:3,d:12.5}};
const MAN={url:DL+'98248',name:'PAM-16 User Instructions',date:'9350-7771-000 Rev E, 7/2010',size:'31 pages',page:n=>DL+'98248#page='+(n=='i'?7:+n+2)};
const mk=id=>({id,n:id=='b'?'PAM-16, black':'PAM-16, light gray',over:{title:'RTS PAM-16 production audio monitor',intro:'A rack panel with 16 keys to listen to sound from the intercom system. Turn the model and tap a part to read what it does. Every explanation links to its page in the manual.',views:V,manual:MAN,sources:[{n:'PAM-16 data sheet, with the straight photo of the front and the sizes',url:DL+'98247'}],controls:CONTROLS,tasks:TASKS,gaps:GAPS.filter(g=>!g.m||g.m.includes(id)).map(g=>g.t),
 menus:{title:'Working panel and menus',intro:'Work the keys and knobs as on the real panel, or pick a menu item from the list to jump to it. Each step is explained and linked to its manual page.',frame:'menu.html#'+id,tabs:P16_TABS()}}});
const MODELS=['b','g'].map(mk),M0=MODELS[0].over;
Guide({title:M0.title,maker:'RTS',example:'listen to one channel',manual:MAN,modelNote:'Places on the front come from the maker\'s straight photo, the back from the maker\'s drawing.',dist:14.4,center:[0,0,0],floor:-1.35,views:V,
 groups:[{id:'keys',n:'Keys and displays',zoom:7},{id:'menu',n:'Window and SELECT',zoom:4.5},{id:'vol',n:'Volume',zoom:4.5},{id:'back',n:'Back',zoom:6},{id:'body',n:'Case',zoom:12}],
 controls:CONTROLS,tasks:TASKS,gaps:M0.gaps,menus:M0.menus,build(k,id){P16Model(k,id||'b')},models:MODELS});
