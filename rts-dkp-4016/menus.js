/* The whole DKP-4016 menu as one tree, shared by the page (setting list) and menu.html (working copy).
   Node: {n name, p manual page, w explanation, k children | c options | f scroll boxes | t tap-a-key text | x message, d default, a: needs the add-on package, trunk: listed but not opened}
   An option ending in § only appears with the Audio or Control package. */
var KP_MENU=(()=>{
const m=(n,p,w,...k)=>({n,p,w,k}),c=(n,p,w,o,d,e)=>({n,p,w,c:o,d:d??o[0],...e}),f=(n,p,w,...b)=>({n,p,w,f:b}),t=(n,p,w,s,e)=>({n,p,w,t:s||'Tap Key',...e}),x=(n,p,w,s,e)=>({n,p,w,x:s,...e});
const DE=['Disabled','Enabled'],ON=['Always On','Disabled','Switched'],DS=['Disabled','Enabled','Switched'],MICS=['Front Mic','Left Hdst','Rear Mic','Right Hdst'],FR=['Front','Rear'],LR=['Left','Right'];
const db=(a,b,mute)=>{const o=[];for(let i=b;i>=a;i--)o.push((i>0?'+':'')+i+'dB');if(mute)o.push('Mute');return o};
const pc=(a,b)=>{const o=[];for(let i=b;i>=a;i-=5)o.push(i+'%');return o};
const OM=['OMNEO 1','OMNEO 2','OMNEO 3§','OMNEO 4§','OMNEO 5§','OMNEO 6§','OMNEO 7§','OMNEO 8§'];
const each=(l,g)=>l.map(n=>{const a=n.endsWith('§'),o=g(n.replace('§',''));if(a)o.a=1;return o});
const LOW=['0Hz','15.6Hz','31.5Hz','50Hz'],HIGH=['22kHz','16kHz','8kHz','4kHz'];
const band=(p,n)=>m(n,p,'',f('Frequencies',p,'The lowest and highest frequency that still pass. Everything outside is cut.',['Low Freq',LOW,'0Hz'],['High Freq',HIGH,'22kHz']),c('Mode',p,'Switches this filter on.',DE));
const lcr=(p,g)=>['Both','Left Chan','Right Chan'].map(n=>g(n));
const HOURS=['Disabled','30 min','1 hour',...[2,3,4,5,6,7,8,9,10,11,12].map(i=>i+' hours')];
const CH=['System #1','System #2','System #3','System #4','System #5','System #6','System #7','System #8','System #9','System #10','System #11','System #12','User #1§','User #2§','User #3§','User #4§'];
const DUR=['One-shot','1 second','2 seconds','3 seconds','4 seconds','5 seconds','10 seconds','15 seconds','20 seconds','30 seconds','60 seconds','90 seconds','2 minutes','3 minutes','4 minutes','5 minutes'];
const swap=(n,p)=>m(n,p,'',c('Cycle To',219,'Steps to the next or previous set of keys.',['Next','Previous'],''),c('Switch To',219,'Jumps to one set: MAIN is the real panel, EKP is a virtual one.',['MAIN','EKP 1','EKP 2','EKP 3','EKP 4','EKP 5','EKP 6','EKP 7'],''),c('Toggle To',219,'Goes back and forth between MAIN and one virtual panel.',['EKP 1','EKP 2','EKP 3','EKP 4','EKP 5','EKP 6','EKP 7'],''),x('Unassigned',219,'Removes the panel swap action from this trigger.','Unassigned'));
const assign=(n,p,w,l)=>({n,p,w,as:1,k:l.map(q=>({n:q,p,w:'',k:[...['Listen','Talk Lvl1','Talk Lvl2','Talk+AF','Talk+AL','Talk+AM','Talk+AR','Talk+AT'].map(v=>({n:v,p:212,w:AF[v],t:'Tap Key',put:q}))]}))});
const AF={'Listen':'Puts the assignment on the listen side of the key.','Talk Lvl1':'Puts it on the talk side of the key.','Talk Lvl2':'Adds a second destination that is called together with the first.','Talk+AF':'Talk plus auto follow: listen follows whatever is on talk, and you switch the two separately.','Talk+AL':'Talk plus auto listen: listen comes on together with talk.','Talk+AM':'Talk plus auto mute: listen turns off while you talk.','Talk+AR':'Talk plus auto reciprocal: listen is always on, talk is yours to switch.','Talk+AT':'Talk plus auto table: works like auto follow, except that an IFB key listens to the listen source set for that IFB.'};

const audio=m('Audio Options',177,'Microphones, speakers, headsets, levels and everything else about sound.',
 m('Advanced',178,'Processing and routing: echo cancelling, gain control, filters, gates, mixing.',
  m('AEC',178,'Acoustic echo cancelling stops the microphone and speaker from feeding back. It works on one panel microphone at a time, never on a headset microphone.',c('Mic Priority',178,'Which panel microphone gets the echo canceller when both are active.',['Front Mic','Rear Mic'])),
  m('AGC',179,'Automatic gain control. Sets how fast a microphone opens and how it settles again.',
   m('Attack',179,'How quickly the microphone reaches the point where sound counts as speech. A smaller time opens it faster.',...each(MICS,n=>f(n,179,'',['Fast Attack Speed',['0.5ms','1ms','2ms'],'1ms']))),
   m('Decay',179,'How quickly the gain falls back to silence after you stop talking. The manual gives two defaults: 750 ms on page 179 and 500 ms on page 255.',...each(MICS,n=>f(n,180,'',['Decay',['500ms','750ms','1000ms'],''])))),
  m('Compression',180,'Evens out a microphone: loud sound is held back and soft sound is lifted.',...each(MICS,n=>f(n,180,'',['Compression Ratio',['1:1','2:1','3:1','4:1§','5:1§','6:1§'],'3:1']))),
  m('Filters',181,'Three kinds of filter on the audio.',
   m('Bandpass',181,'Lets only the range between a low and a high frequency through.',
    m('Inputs',181,'',...each(['Aux 1',...OM],n=>band(181,n))),
    m('Outputs',181,'',m('Left Hdst',181,'',...lcr(181,n=>band(181,n))),band(181,'Matrix Out'),...each(OM,n=>band(181,n)),band(181,'Preamp Out'),m('Right Hdst',181,'',...lcr(181,n=>band(181,n))))),
   m('Equalization',182,'Ready-made tone settings, such as less hiss or less rumble. With the Audio Package you can also set five bands yourself.',
    m('Inputs',182,'',...each(['Front Mic','Left Hdst','Matrix In','Rear Mic','Right Hdst'],n=>eq(n,182))),
    m('Outputs',183,'',...each(['Front Spkr','Rear Spkr'],n=>eq(n,183)))),
   f('Notch',185,'Cuts a narrow slice around 9.6 kHz from the matrix input. Useful when you hear the panel\'s data signal in the audio because of cable routing.',['Notch Filter',['Disabled','Narrow','Default','Wide'],'Disabled'])),
  m('Gating',185,'Shuts a source off while it is quieter than the threshold, so background noise stays out. Also called VOX.',...each(['Aux 1','Front Mic','Left Hdst','Matrix In',...OM,'Rear Mic','Right Hdst'],n=>f(n,185,'',['Threshold',['Disabled',...db(-17,18).reverse()],'Disabled']))),
  c('Metering',186,'Shows the level of one source in five frequency bands on the left of the display.',['Aux 1','Front Mic','Left Hdst','Matrix In','None',...OM,'Rear Mic','Right Hdst'],'None'),
  m('Mixing',188,'Sends extra sources to an output, for example Aux 1 to the front speaker. Microphones to the matrix, and the matrix to speakers and headsets, are set in their own menus.',
   m('Left Hdst',188,'',...lcr(189,n=>c(n,189,'',['Aux 1','Front Mic','Left Hdst',...OM,'Rear Mic','Right Hdst'],'',{many:1}))),
   c('Front Spkr',189,'',['Aux 1','Front Mic','Left Hdst',...OM,'Rear Mic','Right Hdst'],'',{many:1}),
   ...each(OM,n=>c(n,189,'',['Aux 1','Front Mic','Left Hdst','Matrix In',...OM,'Rear Mic','Right Hdst'],'',{many:1})),
   c('Preamp Out',189,'',['Aux 1','Matrix In',...OM],'',{many:1}),
   m('Right Hdst',188,'',...lcr(189,n=>c(n,189,'',['Aux 1','Front Mic','Left Hdst',...OM,'Rear Mic','Right Hdst'],'',{many:1}))),
   c('Rear Spkr',189,'',['Aux 1','Front Mic','Left Hdst',...OM,'Rear Mic','Right Hdst'],'',{many:1}),
   c('To Matrix',189,'',['Aux 1',...OM],'',{many:1})),
  c('Mix Mode',190,'Decides whether mixed-in aux sound follows the headset or speaker mode of the panel, or is always heard.',['Aux Mixes Switched','Mixes Always Active']),
  m('Noise Gate',190,'Opens a microphone only when it is louder than -72 dBu. When it is off, the microphone is always open. The Audio Package lets you choose the level.',...each(MICS,n=>f(n,190,'',['Noise Gate',['Disabled','Enabled','-87dBu§','-84dBu§','-81dBu§','-78dBu§','-75dBu§','-72dBu§','-69dBu§','-66dBu§','-63dBu§','-60dBu§','-57dBu§','-54dBu§','-51dBu§','-48dBu§','-42dBu§'],'Disabled'])))),
 f('Chime',191,'Picks a chime to hear and sets how loud chimes play.',['Preview',['Yes','No'],'Yes'],['Chime',CH,''],['Volume',db(-60,10),'-20dB']),
 m('Dim',191,'How far the speaker or headset drops while any talk key on this panel is on.',m('Headset',191,'',...LR.map(n=>f(n,191,'',['Dim Amount',db(-32,0),'0dB']))),m('Speaker',191,'',...FR.map(n=>f(n,191,'',['Dim Amount',db(-48,0,1),'-8dB'])))),
 c('Ganged Vols',192,'What happens when two linked volumes differ and one reaches its end stop. Disappearing lets the difference shrink. Fixed Offset stops both.',['Disappearing','Fixed Offset']),
 m('Headset Mic',192,'When the headset microphone works and which type it is.',...LR.map(n=>m(n,192,'',
  c('Auto-Mute',192,'Mutes the headset microphone input when no headset is found, so no noise gets in.',DE,'Enabled'),
  c('Mode',192,'Switched means the MIC SEL key turns this microphone on and off.',DS,'Switched'),
  c('Type',193,'The kind of microphone. Auto-Detect works it out by itself.',['Auto-Detect','Dynamic','Electret'])))),
 m('Headset Spkr',194,'When the headset earpieces work.',...LR.map(n=>m(n,194,'',
  c('Auto-Transfer',194,'Changes to headset mode by itself when you plug a headset in, and back when you pull it out.',DE,'Enabled'),
  m('Mode',195,'When this earpiece plays. Switched means the MIC SEL key controls it.',...lcr(195,q=>c(q,195,'',ON,'Always On'))))),
  c('Volume Control',194,'Ganged turns the left and right headset volume together. Individual keeps them apart.',['Ganged','Individual'],'Individual')),
 m('Inputs',195,'Shows or hides the volume control of an input on the panel. Hiding it keeps the level as set, so nobody can turn it by accident.',...each(['Aux 1','Matrix In',...OM],n=>c(n,195,'',DE,'Enabled'))),
 m('Key Volumes',196,'The listen volume of each key, for the whole panel.',
  c('Adjust',196,'Allows or blocks changing the listen volume of keys from the panel.',DE,'Enabled'),
  t('Minimum',196,'Sets how low the volume of a key may go, so nobody can turn a line down until it is silent.','Adjust Minimum Key Volumes'),
  c('Reset',196,'Puts the volume of all keys back to normal.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Volumes reset'}})),
 c('Matrix Out',196,'Normal sends the microphone to the matrix only while a talk key is on. Hot Mic sends it all the time.',['Hot Mic','Normal'],'Normal'),
 m('Max Volume',197,'The loudest a headset or speaker can be turned up.',...['Headset','Speaker'].map(n=>m(n,197,'',...(n=='Headset'?LR:FR).map(q=>f(q,197,'',['Max Volume',db(-48,10,1),'+10dB']))))),
 m('Mic Gain',197,'How strongly each microphone is amplified.',c('Adjust',197,'Which microphone gain may be changed from the front of the panel.',['Disabled',...MICS]),m('Level',197,'',...MICS.map(n=>f(n,197,'',['Mic Gain',db(-20,10),'0dB'])))),
 c('Mic Mute',198,'How the MIC MUTE key behaves: off, muted only while you hold it, or on and off with each press.',['Disabled','Momentary','Toggle'],'Toggle'),
 m('Min Volume',198,'The quietest a source can be turned down with the volume knobs.',...['Headset','Speaker'].map(n=>m(n,198,'',...(n=='Headset'?LR:FR).map(q=>f(q,198,'',['Min Volume',db(-48,10,1),'Mute'])))),...each(['Aux 1','Matrix In',...OM],n=>f(n,198,'',['Min Volume',db(-48,10,1),n=='Matrix In'?'-6dB':'Mute']))),
 f('Output Lev',198,'The normal level of the audio going to the matrix.',['Output Level',db(0,8),'+8dB']),
 m('Panel Mic',199,'When the panel microphones work. Switched means the MIC SEL key controls it.',c('Front',199,'',DS,'Switched'),c('Rear',199,'',DS,'Disabled')),
 c('Preamp Out',199,'When the MIC OUT connector carries sound: never, always (Hot Mic), only while no talk key is on (Invert), or only while a talk key is on (Switched).',['Disabled','Hot Mic','Invert','Switched'],'Switched'),
 m('Sidetone',200,'How much of your own voice you hear. It helps against the closed-in feeling of a double-sided headset.',f('Level',200,'',['Sidetone Level',db(-65,0),'-20dB']),c('Mode',200,'Switched lets you hear yourself only while a talk key is on.',ON,'Switched')),
 m('Speaker',200,'When the speakers play. Switched means the MIC SEL key controls it.',c('Front',200,'',ON,'Switched'),c('Rear',200,'',ON,'Disabled'),c('Volume Control',201,'Ganged turns the front and rear speaker together. Individual keeps them apart.',['Ganged','Individual'],'Individual')),
 m('Tone Gen',201,'Sends a test tone to check the audio path from the panel to the matrix.',c('Frequency',201,'',['1kHz Tone','500Hz Tone'],'500Hz Tone'),c('Tone',201,'Turns the tone on or off. ',['Tone Off','Tone On'])),
 {...m('VM Options',202,'Voice messages: how they play, when the panel records and what happens when the mailbox is full. Needs the Audio Package.',
  c('Playback',202,'Isolate plays only the message. Mix plays it together with the other sound.',['Isolate','Mix'],'Mix'),
  m('Recording',202,'',c('Auto Recording',202,'Rolling Buffer always keeps the last 30 seconds of sound. Disabled records only when someone leaves a message.',['Disabled','Rolling Buffer']),c('When Mailbox Full',202,'What happens after seven messages.',['Delete Oldest','Reject New'],'Reject New'))),a:1});
function eq(n,p){return m(n,p,'',c('Mode',p,'Switches the tone setting on.',DE),c('Presets',182,'Hiss Reduction lowers everything above 2 kHz. Rumble Reduction starts at 50 Hz. Noise Reduction does both and also cuts the top.',['Default','Hiss Reduction','Noise Reduction','Rumble Reduction']),{...f('Frequencies',183,'The low and high cut-off of the adjustable equalizer.',['Low Freq',['15.6Hz','31.3Hz','50Hz'],''],['High Freq',['12.6kHz','15.8kHz','20kHz'],'']),a:1},{...x('Gains',184,'A level for each of the five bands. The manual does not say how far they go.','Five scroll boxes, 1: to 5:'),a:1})}

const show=m('Display',204,'Shows how the panel is set up. Nothing changes here.',
 x('Assign Type',204,'The kind of assignment on every key, such as point-to-point or party line.','@types'),
 x('Auto Dial',204,'Keys that dial a stored phone number with one press.','1-Touch Auto Dial'),
 x('Chans On',205,'A list of everyone whose line to this panel is open. Use it to find a microphone that was left on.','No Callers'),
 x('Chime',205,'Keys that have a chime. They show in red.','Chime'),
 x('Exclusive',205,'Keys with the exclusive option. They show in red.','Exclusive'),
 m('Key Groups',205,'The keys in a group. The master is red and the others are green.',...[1,2,3,4].map(i=>x('Group '+i,205,'','Group '+i))),
 x('Key List',206,'Assignments that are on the panel but not visible now, because they are on another page.','No Assignments'),
 x('Level 2',206,'The second destination of keys that call two at once.','Level 2 Assignments'),
 x('Listen',206,'What each key listens to.','Listen Assignments'),
 x('MAC Address',206,'The hardware network address of the panel.','@mac'),
 x('Matrix',207,'The intercom system each key belongs to. Local is green and remote is red.','@matrix'),
 x('Panel ID',207,'The port number of this panel and its name if scrolling is allowed.','@id'),
 x('Solo Key',207,'The key with the solo option, shown in red.','Solo Keys'),
 x('Version',207,'The firmware version of the panel.','@version'));
const keyassign=m('Key Assign',208,'Puts a person, group or function on a key. Pick a type, pick who, pick how, then tap the key. The names come from the pictures in the manual.',
 {...x('Matrix',208,'Choose another intercom system first. Only there when several systems are linked (trunked).','Remote intercom list'),trunk:1},
 assign('Pt-to-Pt',209,'One other panel or port.',['RGUE']),
 assign('Party Line',209,'A shared line where everyone hears each other.',['BASE']),
 assign('IFB',209,'Talks into a presenter\'s ear and interrupts what they hear. Hidden until the system manager allows scrolling to it.',['ANC1']),
 assign('Special List',210,'Calls a fixed list of people at once.',['----']),
 assign('Sys Relay',210,'Switches a relay output somewhere in the system, such as a light. You hear nothing on such a key.',['RLY1']),
 assign('Camera ISO',211,'A private talk with one camera, away from the group. Hidden until the system manager allows it.',['CAM2']),
 assign('UPL Resource',211,'Triggers a function programmed in the intercom system. You hear nothing on such a key.',['UPL1']),
 assign('IFB Spcl List',211,'Talks to several IFBs together, for example all presenters.',['----']),
 m('Auto Funcs',212,'Lets a key do something by itself.',
  t('All Call',212,'Turns on all talk keys to its left, up to the next All Call key or the end of the row.'),t('Auto Follow',212,'Listen follows whatever is on the talk side.'),t('Auto Listen',212,'Listen turns on together with talk.'),t('Auto Mute',212,'Listen turns off while you talk.'),t('Auto Recip',212,'Listen is always on.'),t('Auto Table',212,'As Auto Follow, but an IFB key listens to the listen source set for that IFB.'),t('DIM',212,'Lowers other sound for panels that listen to the same destination. For the second talk level of point-to-point keys.')));
const options=m('Key Options',213,'How keys behave: chimes, groups, latching, locks and more.',
 m('Auto Dial',213,'Phone numbers for keys that go to a telephone line. The panel stores up to 100.',c('Numbers',213,'Pick a place in the list, type the number on the keypad, press FWD and confirm with SEL.',[...Array(100)].map((_,i)=>'#'+String(i+1).padStart(2,'0')+':<empty>'),''),t('1-Touch',214,'Makes a key dial one stored number when you press it.')),
 {...f('Chime',214,'Plays a sound when a call comes in on a key. Choose the chime and how long, then tap the keys. They get a red bar and a bell.',['Chime',['<none>',...CH],''],['Duration',DUR,'One-shot']),after:'chime'},
 t('Clear',215,'Removes all options from a key, or the stored function from a UPG button.'),
 t('Exclusive',215,'Only one exclusive key can be on. Turning one on turns the others off, and they stay off.','Tap Key',{ov:'minus'}),
 f('Icons',216,'Shows or hides the small symbols on keys: star for solo, phone for telephone line, globe for another system, bell for chime, plus for group master, # for auto dial, minus for exclusive.',['Icon',['Key has TIF Asgn','Key is Solo Key','Key is Exclusive Key','Key has Auto-Dial','Key is Group Master','Key has Chime','Key has Trunk Asgn'],'Key has TIF Asgn'],['Display',DE,'Enabled']),
 m('Key Groups',217,'One master key switches a whole group. There are four groups. Tap the master first, then the others.',...[1,2,3,4].map(i=>t('Group '+i,217,'','Tap Master Key',{ov:'plus'}))),
 m('Latching',217,'A key stays on after a quick tap, shorter than half a second. Hold it longer and it goes off when you let go.',c('Global',217,'For all keys at once.',DE,'Enabled'),t('Per Key',217,'For each key separately.')),
 t('Lock',218,'Fixes a key on or off so it cannot be changed. The first tap locks it on, the second locks it off and the third unlocks it.','Tap Key',{ov:'lock'}),
 m('Panel Swap',218,'Shows another set of keys at the press of a button, as if you had an extra panel. The intercom must allow more keys per port than the panel has.',
  m('Control',219,'What triggers the swap. Virtual panels have to be switched on first.',m('GPI Inputs',219,'',swap('Opto 1',219),swap('Opto 2',219)),m('GPI Outputs',219,'',swap('Relay 1',219),swap('Relay 2',219)),m('Keypad',219,'',...['BACK','FWD','UPG 1','UPG 2','UPG 3','UPG 4','UPG 5','UPG 6','UPG 7','UPG 8','UPG 9'].map(n=>swap(n,219)))),
  c('Key States',219,'What keys do when they go out of sight: turn off, or stay as they are.',['Force Off','Retain']),
  c('Virtual EKPs',219,'How many virtual panels you use. Each one adds 16 keys, so it depends on how many keys per port the system allows.',['None','1 EKP','2 EKPs','3 EKPs','4 EKPs','5 EKPs','6 EKPs'],'')),
 t('Solo',220,'Turning this key on silences all other keys. They come back when you turn it off. Only one key can be solo.','Tap Key',{ov:'star'}),
 m('Tallies',221,'How long a key blinks when someone calls.',c('Indefinite',221,'Keeps blinking for as long as the caller holds the key.',DE),f('Min Duration',221,'',['Min Duration',['5 seconds','10 seconds','15 seconds'],'15 seconds'])),
 m('Turn Off',221,'Switches keys off together. You can store this on a UPG button.',...['All Keys','Talk Keys','Listen Keys'].map(n=>x(n,221,'','@off',{ask:'Turn Keys Off?'}))));
const offers=m('OMNEO Offers',222,'Chooses the network connection to the intercom matrix, and network channels as extra inputs.',
 m('Keypanel',222,'How the panel reaches the matrix.',c('OKP',222,'Lists the matrix ports on offer over the network. The arrow marks the one in use. The offers depend on your system.',['<offer 1>','<offer 2>','<offer 3>'],''),c('AIO',222,'The analog connection through the FRAME connector.',DE,'Enabled')),
 m('Aux Input',222,'Uses a network channel as an extra input.',...each(OM,n=>c(n,222,'',['<offer 1>','<offer 2>','<offer 3>'],''))));
const rvon={...x('RVON Offers',223,'Chooses the connection to the matrix through an RVON-I/O box. Only there when such a box is on the FRAME connector.','RVON Offers'),trunk:1};
const save=x('Save Config',223,'Stores your changes from the Audio Options, Key Options and Service menus, so they are still there after a power cut.','Configuration saved');
const RS={msg:{'Save and Restart':'Restarting....'}};
const service=m('Service',224,'Panel settings: names, network, lighting, footswitch, GPIO, screen saver, test.',
 m('Alphas',224,'How many letters a key name shows. The default is 4. The panel restarts afterwards. Panels that share a group of eight ports may need the same setting.',...['4 Chars','6 Chars','8 Chars','8 Chars (Unicode)'].map(n=>c(n,224,'',['Cancel','Save and Restart'],'',RS))),
 c('Aux Select',225,'Keep the analog Aux 1 input, or use OMNEO 8 in its place. They share one spot once network channels 3 to 8 are licensed.',['Number of Analog Inputs 0','Number of Analog Inputs 1'],''),
 m('CWW',225,'The call waiting window with recent callers.',f('Number of Entries',225,'How many callers it remembers.',['Number of CWW Entries',['3','4','5','6','7','8','9'],'']),c('On New Caller',225,'Whether the highlight jumps to a new caller: never, always, or only when you have not touched the list for five seconds.',["Don't Select",'Select If Idle','Select New Call'])),
 m('Display',226,'What the display shows besides the keys.',c('Menu Context',226,'Shows the path you took through the menu, above the options.',DE,'Enabled'),c('Show Volume',226,'Keeps the volume bar on screen all the time.',DE),c('KP32 Emulation',226,'Shows keys as green letters on black, like the older KP-32.',DE)),
 m('Footswitch',226,'A pedal that switches talk on. Latched keys turn amber and wait for the pedal.',c('Mode',226,'Turns the footswitch on.',DE),c('Latched Keys',227,'What a waiting key does when you let go of the pedal: stay ready, or switch off.',['Retain','Unlatch'])),
 c('Intercom Mode',227,'Standard for nearly every system. Alternate is mainly for systems with Japanese firmware. The panel restarts.',['Alternate','Standard'],'Standard'),
 m('Key View',228,'Extra information on each key. Listen and matrix cannot be on together, and none of it works with 8-letter names.',c('Show Gain',228,'A small volume bar on each key.',DE),c('Show Lstn',228,'What the key listens to, above its name.',['Disabled','Enabled','Enabled (Suppress Auto)']),c('Show Mtx',228,'Which intercom system the key belongs to.',['Disabled','Enabled','Enabled (Suppress Local)'])),
 m('Keypad',229,'The lights of the keypad and the job of the SEL key.',
  m('Backlight',229,'Colour and brightness of the keypad.',
   m('Activation',229,'When the keypad lights up.',c('Activate',229,'Swallowed: the first press only wakes the keypad. Processed: the first press also counts.',['On Keypress (swallowed)','On Keypress (processed)']),x('Always',229,'Always lit as active.','Always'),x('Never',229,'Always lit as inactive.','Never')),
   m('Setup',229,'A brightness and colour for each state.',...[['Inactive','30%','Blue'],['Active','100%','Blue'],['Shift State','100%','White']].map(([n,b,q])=>f(n,229,'',['Brightness',pc(0,100),b],['Color',['Blue','White'],q])))),
  c('SEL Key',231,'What SEL does outside the menu: open assignment groups, or quickly assign your most used type. Auto picks by intercom mode.',['Auto','Assign Groups','Quick Assign'])),
 f('LCD Backlight',232,'Brightness of the display.',['Brightness',pc(35,100),'65%']),
 m('Local GPIO',232,'The two inputs and two relays on the back of the panel.',
  m('GPIO Inputs',232,'An outside switch can turn on a talk key or a key group.',...['Opto 1','Opto 2'].map(n=>m(n,232,'',m('Function',232,'What the input turns on.',m('Key Group',233,'Level keeps the group on for as long as the input is on. Edge only turns it on, and you can switch keys off yourself.',...[1,2,3,4].map(i=>c('Group '+i,233,'',['Level','Edge']))),x('Not Assigned',232,'','Not Assigned'),t('Talk Key',232,'')),c('Mode',233,'Track Output makes the input follow the output with the same number.',['Normal','Track Output'])))),
  m('GPIO Outputs',233,'A talk key or a UPG button can close a relay, for example for a warning light.',...['Relay 1','Relay 2'].map(n=>m(n,233,'',x('Not Assigned',233,'','Not Assigned'),t('Talk Key',233,''),...[1,2,3,4,5,6,7,8,9].map(i=>x('UPG '+i,233,'','UPG '+i)))))),
 {...c('Mirror',234,'Shows and controls another panel from this one. Needs the Control Package. The names depend on your system.',['<panel 1>','<panel 2>'],''),a:1},
 m('OMNEO Setup',234,'The network name and addresses of the panel. It restarts five seconds after you leave the menu.',m('OKP',234,'The network connection of the panel itself.',
  x('Device Name',235,'Up and down change a letter, left and right move, SHIFT inserts one. Press FWD to save.','<device name>'),
  c('DHCP',234,'On: the network hands out the address. Off: you type it yourself.',DE),
  m('IP Parameters',235,'Can only be changed while DHCP is off. Type a number, then SEL for the next part.',...['IP Address','Netmask','Gateway','DNS Server 1','Domain'].map((n,i)=>x(n,[235,237,237,237,237][i],'',i<4?'000.000.000.000':'<empty>'))))),
 c('Page Change',238,'Whether you may change setup pages while a talk key is on. Auto follows the intercom mode.',['Auto','Always Allow','No Talk Keys']),
 c('Reset Cfg',239,'Puts nearly everything back to factory settings and erases stored phone numbers. Name length, intercom mode, poll ID, headset transfer and network addresses stay.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Configuration Reset'}}),
 {...x('RVON Setup',224,'In the list of the Service menu, but the manual says nothing more about it. RVON is an older way to connect over a network.','RVON Setup'),trunk:1},
 m('Scrn Saver',239,'Dims the display and starts a moving picture or text when nobody uses the panel.',x('Activate',239,'Starts the screen saver now.','@saver'),m('Delay',239,'How long the panel waits.',...['Display Dim','Activation'].map(n=>f(n,239,'',['Delay Time',HOURS,'1 hour']))),f('Display Dim',239,'How bright the dimmed display is, as a share of the normal brightness.',['Brightness',pc(0,100),'25%']),m('Mode',240,'What the screen saver shows. Text is the default.',c('Bitmap',240,'',['Bounce','Scroll'],'Scroll'),x('Display Off',240,'Turns the display dark.','Display Off'),c('Text',240,'',['Bounce','Scroll'],'Scroll'))),
 m('Set Address',240,'The number the intercom uses to find this panel. Only needed with older connections. The panel restarts.',...[1,2,3,4,5,6,7,8].map(i=>c('Poll ID '+i,240,'',['Cancel','Save and Restart'],'',RS))),
 f('Snoop Tally',241,'Warns you when someone listens to your panel without talking to you. Works only with Matrix Out set to Hot Mic.',['Chime',['none',...CH],'none'],['Duration',DUR,'One-shot']),
 x('Test Panel',242,'Every key and knob shows its own name when you use it, so you can check them all.','@test'));
const info=m('INFO',39,'A short list of things you look up often. Press SHIFT, then 5.',
 x('Panel ID',39,'Port number and name of this panel.','@id'),x('Level 2',39,'Second talk assignments.','Level 2 Assignments'),x('Listen',39,'Listen assignments.','Listen Assignments'),x('Callers',39,'Who is calling now.','No Callers'),x('Assign Types',39,'The type of every key.','@types'),x('Matrices',39,'The system of every key.','@matrix'),c('Tone',39,'Test tone on or off.',['Tone Off','Tone On']),x('Setup Pages',39,'The page each row of keys shows. You cannot change it here.','Setup Pages'),c('Reset Vols',39,'Puts all key volumes back.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Volumes reset'}}),x('Hidden Asgns',39,'Assignments you cannot see now.','No Assignments'),x('MAC Address',39,'Hardware network address.','@mac'),x('Test Panel',39,'Starts the key test.','@test'),x('Version',39,'Firmware version.','@version'));
return {root:m('Main Menu',176,'The top of the menu. The left and right arrows move, SEL opens.',audio,show,keyassign,options,offers,rvon,save,service),info}})();
/* Setting list for the page: every entry with an explanation, with the path to open it in the working copy. */
function KP_TABS(){
 const strip=s=>s.replace('§',''),sum=n=>n.c?(n.c.length>30?'100 entries':n.c.map(o=>strip(o)+(o==n.d?' (default)':'')+(o.endsWith('§')?' (add-on package)':'')).join(', ')):n.f?n.f.map(([l,v,d])=>v.length>12?`${l}: ${strip(v.at(-1))=='Mute'?strip(v.at(-2)):strip(v[0])} to ${strip(v.at(-1))=='Mute'?strip(v[0])+', or Mute':strip(v.at(-1))} ${d?`(default ${d})`:''}`:`${l}: ${v.map(o=>strip(o)+(o==d?' (default)':'')+(o.endsWith('§')?' (add-on package)':'')).join(', ')}`).join('. '):n.k?n.k.slice(0,18).map(q=>q.n).join(', '):'';
 const walk=(n,path,out,seen)=>{const key=n.n+n.w;if(n.w&&!seen.has(key)&&!n.put){seen.add(key);out.push({n:n.n,at:path.length>1?path.slice(0,-1).join(' > '):'',what:n.w+(n.a&&!/Package/.test(n.w)?' Needs an add-on package.':''),opts:n.as?'':sum(n),p:n.p,...(n.trunk?{}:{go:path.join('|')})})}(n.as?[]:n.k||[]).forEach(q=>walk(q,[...path,q.n],out,seen));return out};
 const tab=(n,pre)=>{const s=new Set,o=n.k?n.k.flatMap(q=>walk(q,[...pre,n.n,q.n],[],s)):walk(n,[...pre,n.n],[],s);return {n:n.n,what:n.k?n.w:'',p:n.p,items:o}};
 return [...KP_MENU.root.k.map(n=>tab(n,[])),tab(KP_MENU.info,[])]}
if(typeof module!='undefined')module.exports={KP_MENU,KP_TABS};
