/* The whole KP-series menu as one tree, shared by the page (setting list) and menu.html (working copy).
   Node: {n name, p manual page, w explanation, k children | c options | f scroll boxes | t tap-a-key text | x message, d default, a: needs the add-on package}
   An option ending in § only appears with the Audio or Control package. */
var KP_MENU=(()=>{
const m=(n,p,w,...k)=>({n,p,w,k}),c=(n,p,w,o,d,e)=>({n,p,w,c:o,d:d??o[0],...e}),f=(n,p,w,...b)=>({n,p,w,f:b}),t=(n,p,w,s,e)=>({n,p,w,t:s||'Tap Key',...e}),x=(n,p,w,s,e)=>({n,p,w,x:s,...e});
const DE=['Disabled','Enabled'],ON=['Always On','Disabled','Switched'],DS=['Disabled','Enabled','Switched'],MICS=['Front Hdst','Front Mic','Rear Hdst','Rear Mic'],FR=['Front','Rear'];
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
const swap=(n,p)=>m(n,p,'',c('Cycle To',231,'Steps to the next or previous set of keys.',['Next','Previous'],''),c('Switch To',231,'Jumps to one set: MAIN is the real panel, EKP is a virtual one.',['MAIN','EKP 1','EKP 2','EKP 3','EKP 4','EKP 5','EKP 6','EKP 7'],''),c('Toggle To',231,'Goes back and forth between MAIN and one virtual panel.',['EKP 1','EKP 2','EKP 3','EKP 4','EKP 5','EKP 6','EKP 7'],''),x('Unassigned',231,'Removes the panel swap action from this trigger.','Unassigned'));
const assign=(n,p,w,l)=>({n,p,w,as:1,k:l.map(q=>({n:q,p,w:'',k:[...['Listen','Talk Lvl1','Talk Lvl2','Talk+AF','Talk+AL','Talk+AM','Talk+AR','Talk+AT'].map(v=>({n:v,p:278,w:AF[v],t:'Tap Key',put:q}))]}))});
const AF={'Listen':'Puts the assignment on the listen side of the key.','Talk Lvl1':'Puts it on the talk side of the key.','Talk Lvl2':'Adds a second destination that is called together with the first.','Talk+AF':'Talk plus auto follow: listen follows whatever is on talk, and you switch the two separately.','Talk+AL':'Talk plus auto listen: listen comes on together with talk.','Talk+AM':'Talk plus auto mute: listen turns off while you talk.','Talk+AR':'Talk plus auto reciprocal: listen is always on, talk is yours to switch.','Talk+AT':'Talk plus auto table: works like auto follow, except that an IFB key listens to the listen source set for that IFB.'};

const audio=m('Audio Options',186,'Microphones, speakers, headsets, levels and everything else about sound.',
 m('Advanced',187,'Processing and routing: echo cancelling, gain control, filters, gates, mixing.',
  m('AEC',187,'Acoustic echo cancelling stops the microphone and speaker from feeding back. It works on one panel microphone at a time, never on a headset microphone.',c('Mic Priority',187,'Which panel microphone gets the echo canceller when both are active.',['Front Mic','Rear Mic'])),
  m('AGC',188,'Automatic gain control. Sets how fast a microphone opens and how it settles again.',
   m('Attack',188,'How quickly the microphone reaches the point where sound counts as speech. A smaller time opens it faster.',...each(MICS,n=>f(n,188,'',['Fast Attack Speed',['0.5ms','1ms','2ms'],'1ms']))),
   m('Decay',188,'How quickly the gain falls back to silence after you stop talking. The manual gives two defaults: 750 ms on page 188 and 500 ms on page 270.',...each(MICS,n=>f(n,189,'',['Decay',['500ms','750ms','1000ms'],''])))),
  m('Compression',189,'Evens out a microphone: loud sound is held back and soft sound is lifted.',...each(MICS,n=>f(n,189,'',['Compression Ratio',['1:1','2:1','3:1','4:1§','5:1§','6:1§'],'3:1']))),
  m('Filters',190,'Three kinds of filter on the audio.',
   m('Bandpass',190,'Lets only the range between a low and a high frequency through.',
    m('Inputs',190,'',...each(['Aux 1','Aux 2',...OM],n=>band(190,n))),
    m('Outputs',190,'',m('Front Hdst',190,'',...lcr(190,n=>band(190,n))),m('Rear Hdst',190,'',...lcr(190,n=>band(190,n))),band(190,'Matrix Out'),...each(OM,n=>band(190,n)),band(190,'Preamp Out'))),
   m('Equalization',191,'Ready-made tone settings, such as less hiss or less rumble. With the Audio Package you can also set five bands yourself.',
    m('Inputs',191,'',...each(['Front Hdst','Front Mic','Matrix In','Rear Hdst','Rear Mic'],n=>eq(n,191))),
    m('Outputs',192,'',...each(['Front Spkr','Rear Spkr'],n=>eq(n,192)))),
   f('Notch',194,'Cuts a narrow slice around 9.6 kHz from the matrix input. Useful when you hear the panel\'s data signal in the audio because of cable routing.',['Notch Filter',['Disabled','Narrow','Default','Wide'],'Disabled'])),
  m('Gating',195,'Shuts a source off while it is quieter than the threshold, so background noise stays out. Also called VOX.',...each(['Aux 1','Aux 2','Front Hdst','Front Mic','Matrix In',...OM,'Rear Hdst','Rear Mic'],n=>f(n,195,'',['Threshold',['Disabled',...db(-17,18).reverse()],'Disabled']))),
  c('Metering',196,'Shows the level of one source in five frequency bands on the left of the display.',['Aux 1','Aux 2','Front Hdst','Front Mic','Matrix In','None',...OM,'Rear Hdst','Rear Mic'],'None'),
  m('Mixing',197,'Sends extra sources to an output, for example Aux 1 to the front speaker. Microphones to the matrix, and the matrix to speakers and headsets, are set in their own menus.',
   m('Front Hdst',198,'',...lcr(198,n=>c(n,198,'',['Aux 1','Aux 2','Front Hdst','Front Mic',...OM,'Rear Hdst','Rear Mic'],'',{many:1}))),
   c('Front Spkr',198,'',['Aux 1','Aux 2','Front Hdst','Front Mic',...OM,'Rear Hdst','Rear Mic'],'',{many:1}),
   ...each(OM,n=>c(n,198,'',['Aux 1','Aux 2','Front Hdst','Front Mic','Matrix In','OMNEO 1','OMNEO 2','Rear Hdst','Rear Mic'],'',{many:1})),
   c('Preamp Out',198,'',['Aux 1','Aux 2','Matrix In','OMNEO 1','OMNEO 2'],'',{many:1}),
   m('Rear Hdst',198,'',...lcr(198,n=>c(n,198,'',['Aux 1','Aux 2','Front Hdst','Front Mic',...OM,'Rear Hdst','Rear Mic'],'',{many:1}))),
   c('Rear Spkr',198,'',['Aux 1','Aux 2','Front Hdst','Front Mic',...OM,'Rear Hdst','Rear Mic'],'',{many:1}),
   c('To Matrix',198,'',['Aux 1','Aux 2','OMNEO 1','OMNEO 2'],'',{many:1})),
  c('Mix Mode',199,'Decides whether mixed-in aux sound follows the headset or speaker mode of the panel, or is always heard.',['Aux Mixes Switched','Mixes Always Active']),
  m('Noise Gate',199,'Opens a microphone only when it is louder than -72 dBu. When it is off, the microphone is always open. The Audio Package lets you choose the level.',...each(MICS,n=>f(n,199,'',['Noise Gate',['Disabled','Enabled','-87dBu§','-81dBu§','-75dBu§','-69dBu§','-63dBu§','-57dBu§','-51dBu§','-42dBu§'],'Disabled'])))),
 f('Chime',200,'Picks a chime to hear and sets how loud chimes play.',['Preview',['Yes','No'],'Yes'],['Chime',CH,''],['Volume',db(-60,10),'-20dB']),
 m('Dim',200,'How far the speaker or headset drops while any talk key on this panel is on.',m('Headset',200,'',...FR.map(n=>f(n,200,'',['Dim Amount',db(-32,0),'0dB']))),m('Speaker',200,'',...FR.map(n=>f(n,200,'',['Dim Amount',db(-48,0,1),'-8dB'])))),
 c('Ganged Vols',201,'What happens when two linked volumes differ and one reaches its end stop. Disappearing lets the difference shrink. Fixed Offset stops both.',['Disappearing','Fixed Offset']),
 m('Headset Mic',201,'When the headset microphone works and which type it is.',...FR.map(n=>m(n,201,'',
  c('Auto-Mute',201,'Mutes the headset microphone input when no headset is found, so no noise gets in.',DE,'Enabled'),
  c('Mode',201,'Switched means the MIC SEL key turns this microphone on and off.',DS,n=='Front'?'Switched':'Disabled'),
  c('Type',202,'The kind of microphone. Auto-Detect works it out by itself.',['Auto-Detect','Dynamic','Electret'])))),
 m('Headset Spkr',203,'When the headset earpieces work.',...FR.map(n=>m(n,203,'',
  c('Auto-Transfer',203,'Changes to headset mode by itself when you plug a headset in, and back when you pull it out.',DE,'Enabled'),
  m('Mode',204,'When this earpiece plays. Switched means the MIC SEL key controls it.',...lcr(204,q=>c(q,204,'',ON))))),
  c('Volume Control',203,'Ganged turns the front and rear headset volume together. Individual keeps them apart.',['Ganged','Individual'],'Individual')),
 m('Inputs',204,'Shows or hides the volume control of an input on the panel. Hiding it keeps the level as set, so nobody can turn it by accident.',...each(['Aux 1','Aux 2','Matrix In',...OM],n=>c(n,204,'',DE,'Enabled'))),
 m('Key Volumes',205,'The listen volume of each key, for the whole panel.',
  c('Adjust',205,'Allows or blocks changing the listen volume of keys from the panel.',DE,'Enabled'),
  t('Minimum',205,'Sets how low the volume of a key may go, so nobody can turn a line down until it is silent.','Adjust Minimum Key Volumes'),
  c('Reset',205,'Puts the volume of all keys back to normal.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Volumes reset'}})),
 m('LCP 16 CLD',206,'Gives each of the 16 knobs on an attached LCP-16 level control panel a job. One such panel can be connected.',...[...Array(16)].map((_,i)=>m('Encoder #'+(i+1),206,'',c('Inputs',206,'',['Aux 1','Aux 2','Matrix In',...OM],''),c('Outputs',206,'',['Both Hdsts','Both Spkrs','Front Hdst','Front Spkr','Rear Hdst','Rear Spkr'],''),x('Sidetone',206,'','Sidetone assigned'),x('Unassigned',206,'','Unassigned')))),
 c('Matrix Out',206,'Normal sends the microphone to the matrix only while a talk key is on. Hot Mic sends it all the time.',['Hot Mic','Normal'],'Normal'),
 m('Max Volume',207,'The loudest a headset or speaker can be turned up.',...['Headset','Speaker'].map(n=>m(n,207,'',...FR.map(q=>f(q,207,'',['Max Volume',db(-48,10,1),'+10dB']))))),
 m('Mic Gain',207,'How strongly each microphone is amplified.',c('Adjust',207,'Which microphone gain may be changed from the front of the panel.',['Disabled',...MICS]),m('Level',207,'',...MICS.map(n=>f(n,207,'',['Mic Gain',db(-20,10),'0dB'])))),
 c('Mic Mute',208,'How the MIC MUTE key behaves: off, muted only while you hold it, or on and off with each press.',['Disabled','Momentary','Toggle'],'Toggle'),
 m('Min Volume',208,'The quietest a source can be turned down with the volume knobs.',...['Headset','Speaker'].map(n=>m(n,208,'',...FR.map(q=>f(q,208,'',['Min Volume',db(-48,10,1),'Mute'])))),...each(['Aux 1','Aux 2','Matrix In',...OM],n=>f(n,208,'',['Min Volume',db(-48,10,1),n=='Matrix In'?'-6dB':'Mute']))),
 f('Output Lev',208,'The normal level of the audio going to the matrix.',['Output Level',db(0,8),'+8dB']),
 m('Panel Mic',209,'When the panel microphones work. Switched means the MIC SEL key controls it.',c('Front',209,'',DS,'Switched'),c('Rear',209,'',DS,'Disabled')),
 c('Preamp Out',209,'When the LINE OUT/MIC OUT connector carries sound: never, always (Hot Mic), only while no talk key is on (Invert), or only while a talk key is on (Switched).',['Disabled','Hot Mic','Invert','Switched'],'Switched'),
 m('Sidetone',210,'How much of your own voice you hear. It helps against the closed-in feeling of a double-sided headset.',f('Level',210,'',['Sidetone Level',db(-65,0),'-20dB']),c('Mode',210,'Switched lets you hear yourself only while a talk key is on.',ON,'Switched')),
 m('Speaker',210,'When the speakers play. Switched means the MIC SEL key controls it.',c('Front',210,'',ON,'Switched'),c('Rear',210,'',ON,'Disabled'),c('Volume Control',211,'Ganged turns the front and rear speaker together. Individual keeps them apart.',['Ganged','Individual'],'Individual')),
 m('Tone Gen',211,'Sends a test tone to check the audio path from the panel to the matrix.',c('Frequency',211,'',['1kHz Tone','500Hz Tone'],'500Hz Tone'),c('Tone',211,'Turns the tone on or off. ',['Tone Off','Tone On'])),
 {...m('VM Options',212,'Voice messages: how they play, when the panel records and what happens when the mailbox is full. Needs the Audio Package.',
  c('Playback',212,'Isolate plays only the message. Mix plays it together with the other sound.',['Isolate','Mix'],'Mix'),
  m('Recording',212,'',c('Auto Recording',212,'Rolling Buffer always keeps the last 30 seconds of sound. Disabled records only when someone leaves a message.',['Disabled','Rolling Buffer']),c('When Mailbox Full',212,'What happens after seven messages.',['Delete Oldest','Reject New'],'Reject New'))),a:1});
function eq(n,p){return m(n,p,'',c('Mode',p,'Switches the tone setting on.',DE),c('Presets',191,'Hiss Reduction lowers everything above 2 kHz. Rumble Reduction starts at 50 Hz. Noise Reduction does both and also cuts the top.',['Default','Hiss Reduction','Noise Reduction','Rumble Reduction']),{...f('Frequencies',192,'The low and high cut-off of the adjustable equalizer.',['Low Freq',['15.6Hz','31.3Hz','50Hz'],''],['High Freq',['12.6kHz','15.8kHz','20kHz'],'']),a:1})}

const show=m('Display',214,'Shows how the panel is set up. Nothing changes here.',
 x('Assign Type',214,'The kind of assignment on every key, such as point-to-point or party line.','@types'),
 x('Auto Dial',214,'Keys that dial a stored phone number with one press.','1-Touch Auto Dial'),
 x('Chans On',215,'A list of everyone whose line to this panel is open. Use it to find a microphone that was left on.','No Callers'),
 x('Chime',215,'Keys that have a chime. They show in red.','Chime'),
 x('Exclusive',215,'Keys with the exclusive option. They show in red.','Exclusive'),
 m('Key Groups',215,'The keys in a group. The master is red and the others are green.',...[1,2,3,4].map(i=>x('Group '+i,215,'','Group '+i))),
 x('Key List',216,'Assignments that are on the panel but not visible now, because they are on another page.','No Assignments'),
 x('LCP 16 CLD',216,'What each knob of an attached LCP-16 panel does.','LCP 16 CLD Assigns (LCP Not Detected)'),
 x('Level 2',216,'The second destination of keys that call two at once.','Level 2 Assignments'),
 x('Listen',216,'What each key listens to.','Listen Assignments'),
 x('MAC Address',216,'The hardware network address of the panel.','@mac'),
 x('Matrix',217,'The intercom system each key belongs to. Local is green and remote is red.','@matrix'),
 x('Panel ID',217,'The port number of this panel and its name if scrolling is allowed.','@id'),
 x('Solo Key',217,'The key with the solo option, shown in red.','Solo Keys'),
 x('Version',217,'The firmware version of the panel.','@version'));
const keyassign=m('Key Assign',218,'Puts a person, group or function on a key. Pick a type, pick who, pick how, then tap the key. The names come from the pictures in the manual.',
 {...x('Matrix',218,'Choose another intercom system first. Only there when several systems are linked (trunked).','Remote intercom list'),trunk:1},
 assign('Pt-to-Pt',219,'One other panel or port.',['RGUE']),
 assign('Party Line',219,'A shared line where everyone hears each other.',['BASE']),
 assign('IFB',219,'Talks into a presenter\'s ear and interrupts what they hear. Hidden until the system manager allows scrolling to it.',['ANC1']),
 assign('Special List',220,'Calls a fixed list of people at once.',['----']),
 assign('Sys Relay',220,'Switches a relay output somewhere in the system, such as a light. You hear nothing on such a key.',['RLY1']),
 assign('Camera ISO',221,'A private talk with one camera, away from the group. Hidden until the system manager allows it.',['CAM2']),
 assign('UPL Resource',221,'Triggers a function programmed in the intercom system. You hear nothing on such a key.',['UPL1']),
 assign('IFB Spcl List',221,'Talks to several IFBs together, for example all presenters.',['----']),
 m('Auto Funcs',222,'Lets a key do something by itself.',
  t('All Call',222,'Turns on all talk keys to its left, up to the next All Call key or the end of the row.'),t('Auto Follow',222,'Listen follows whatever is on the talk side.'),t('Auto Listen',222,'Listen turns on together with talk.'),t('Auto Mute',222,'Listen turns off while you talk.'),t('Auto Recip',222,'Listen is always on.'),t('Auto Table',222,'As Auto Follow, but an IFB key listens to the listen source set for that IFB.'),t('DIM',222,'Lowers other sound for panels that listen to the same destination. For the second talk level of point-to-point keys.')));
const options=m('Key Options',223,'How keys behave: chimes, groups, latching, locks and more.',
 m('Auto Dial',223,'Phone numbers for keys that go to a telephone line. The panel stores up to 100.',c('Numbers',223,'Pick a place in the list, type the number on the keypad, press FWD and confirm with SEL.',[...Array(100)].map((_,i)=>'#'+String(i+1).padStart(2,'0')+':<empty>'),''),t('1-Touch',224,'Makes a key dial one stored number when you press it.')),
 {...f('Chime',224,'Plays a sound when a call comes in on a key. Choose the chime and how long, then tap the keys. They get a red bar and a bell.',['Chime',['<none>',...CH],''],['Duration',DUR,'One-shot']),after:'chime'},
 t('Clear',225,'Removes all options from a key, or the stored function from a UPG button.'),
 t('Exclusive',225,'Only one exclusive key can be on. Turning one on turns the others off, and they stay off.','Tap Key',{ov:'minus'}),
 f('Icons',226,'Shows or hides the small symbols on keys: star for solo, phone for telephone line, globe for another system, bell for chime, plus for group master, # for auto dial, minus for exclusive.',['Icon',['Key has TIF Asgn','Key is Solo Key','Key is Exclusive Key','Key has Auto-Dial','Key is Group Master','Key has Chime','Key has Trunk Asgn'],'Key has TIF Asgn'],['Display',DE,'Enabled']),
 m('Key Groups',227,'One master key switches a whole group. There are four groups. Tap the master first, then the others.',...[1,2,3,4].map(i=>t('Group '+i,227,'','Tap Master Key',{ov:'plus'}))),
 m('Latching',228,'A key stays on after a quick tap, shorter than half a second. Hold it longer and it goes off when you let go.',c('Global',228,'For all keys at once.',DE,'Enabled'),t('Per Key',228,'For each key separately.')),
 t('Lock',229,'Fixes a key on or off so it cannot be changed. The first tap locks it on, the second locks it off and the third unlocks it.','Tap Key',{ov:'lock'}),
 m('Panel Swap',230,'Shows another set of keys at the press of a button, as if you had an extra panel. The intercom must allow more keys per port than the panel has.',
  m('Control',231,'What triggers the swap. Virtual panels have to be switched on first.',m('GPI Inputs',231,'',swap('Opto 1',231),swap('Opto 2',231)),m('GPI Outputs',231,'',swap('Relay 1',231),swap('Relay 2',231)),m('Keypad',231,'',...['BACK','FWD','UPG 1','UPG 2','UPG 3','UPG 4','UPG 5','UPG 6','UPG 7','UPG 8','UPG 9'].map(n=>swap(n,231)))),
  c('Key States',232,'What keys do when they go out of sight: turn off, or stay as they are.',['Force Off','Retain']),
  c('Virtual EKPs',232,'How many virtual panels you use. The KP-4016 goes up to 7 and the KP-5032 up to 6, and it depends on how many keys per port the system allows.',['None','1 EKP','2 EKPs','3 EKPs','4 EKPs','5 EKPs','6 EKPs'],'')),
 t('Solo',233,'Turning this key on silences all other keys. They come back when you turn it off. Only one key can be solo.','Tap Key',{ov:'star'}),
 m('Tallies',234,'How long a key blinks when someone calls.',c('Indefinite',234,'Keeps blinking for as long as the caller holds the key.',DE),f('Min Duration',234,'',['Min Duration',['5 seconds','10 seconds','15 seconds'],'15 seconds'])),
 m('Turn Off',234,'Switches keys off together. You can store this on a UPG button.',...['All Keys','Talk Keys','Listen Keys'].map(n=>x(n,234,'','@off',{ask:'Turn Keys Off?'}))));
const offers=m('OMNEO Offers',235,'Chooses the network connection to the intercom matrix, and network channels as extra inputs.',
 m('Keypanel',235,'How the panel reaches the matrix.',c('OKP',235,'Lists the matrix ports on offer over the network. The arrow marks the one in use. The offers depend on your system.',['<offer 1>','<offer 2>','<offer 3>'],''),c('AIO',282,'The analog connection through the FRAME connector.',DE,'Enabled')),
 m('Aux Input',235,'Uses a network channel as an extra input.',...each(OM,n=>c(n,235,'',['<offer 1>','<offer 2>','<offer 3>'],''))));
const save=x('Save Config',236,'Stores your changes from the Audio Options, Key Options and Service menus, so they are still there after a power cut.','Configuration saved');
const RS={msg:{'Save and Restart':'Restarting....'}};
const service=m('Service',237,'Panel settings: names, network, lighting, footswitch, GPIO, screen saver, test.',
 m('Alphas',237,'How many letters a key name shows. The panel restarts afterwards. Panels that share a group of eight ports may need the same setting.',...['4 Chars','6 Chars','8 Chars','8 Chars (Unicode)'].map(n=>c(n,237,'',['Cancel','Save and Restart'],'',RS))),
 c('Aux Select',238,'How many analog aux inputs you keep once network channels 3 to 8 are licensed. Aux 1 shares its place with OMNEO 8, and Aux 2 with OMNEO 7.',['Number of Analog Inputs 0','Number of Analog Inputs 1','Number of Analog Inputs 2'],''),
 m('CWW',238,'The call waiting window with recent callers.',f('Number of Entries',238,'How many callers it remembers.',['Number of CWW Entries',['3','4','5','6','7','8','9'],'']),c('On New Caller',239,'Whether the highlight jumps to a new caller: never, always, or only when you have not touched the list for five seconds.',["Don't Select",'Select If Idle','Select New Call'])),
 m('Display',239,'What the display shows besides the keys.',{...c('Menu Context',239,'Shows the path you took through the menu, above the options.',DE,'Enabled'),big:1},c('Show Volume',239,'Keeps the volume bar on screen all the time.',DE),c('KP32 Emulation',240,'Shows keys as green letters on black, like the older KP-32.',DE)),
 m('Footswitch',240,'A pedal that switches talk on. Latched keys turn amber and wait for the pedal.',c('Mode',240,'Turns the footswitch on.',DE),c('Latched Keys',241,'What a waiting key does when you let go of the pedal: stay ready, or switch off.',['Retain','Unlatch'])),
 c('Intercom Mode',241,'Standard for nearly every system. Alternate is mainly for systems with Japanese firmware. The panel restarts.',['Alternate','Standard'],'Standard'),
 m('Key View',242,'Extra information on each key. Listen and matrix cannot be on together, and none of it works with 8-letter names.',c('Show Gain',242,'A small volume bar on each key.',DE),c('Show Lstn',242,'What the key listens to, above its name.',['Disabled','Enabled','Enabled (Suppress Auto)']),c('Show Mtx',242,'Which intercom system the key belongs to.',['Disabled','Enabled','Enabled (Suppress Local)'])),
 m('Keypad',243,'The lights of the keypad and the job of the SEL key.',
  m('Backlight',243,'Colour and brightness of the keypad.',
   m('Activation',243,'When the keypad lights up.',c('Activate',243,'Swallowed: the first press only wakes the keypad. Processed: the first press also counts.',['On Keypress (swallowed)','On Keypress (processed)']),x('Always',243,'Always lit as active.','Always'),x('Never',243,'Always lit as inactive.','Never')),
   m('Setup',243,'A brightness and colour for each state.',...[['Inactive','30%','Blue'],['Active','100%','Blue'],['Shift State','100%','White']].map(([n,b,q])=>f(n,243,'',['Brightness',pc(0,100),b],['Color',['Blue','White'],q])))),
  c('SEL Key',245,'What SEL does outside the menu: open assignment groups, or quickly assign your most used type. Auto picks by intercom mode.',['Auto','Assign Groups','Quick Assign'])),
 m('LCD Backlight',246,'Brightness of the displays.',f('All Panels',246,'',['Brightness',pc(35,100),'65%']),m('Main Panel',246,'',...['Both','Left','Right'].map(n=>f(n,246,'',['Brightness',pc(35,100),'65%']))),...[1,2,3,4,5,6,7].map(i=>m('EKP '+i,246,'',...['Both','Left','Right'].map(n=>f(n,246,'',['Brightness',pc(35,100),'65%']))))),
 m('Local GPIO',246,'The two inputs and two relays on the back of the panel.',
  m('GPIO Inputs',246,'An outside switch can turn on a talk key or a key group.',...['Opto 1','Opto 2'].map(n=>m(n,246,'',m('Function',246,'What the input turns on.',m('Key Group',247,'Level keeps the group on for as long as the input is on. Edge only turns it on, and you can switch keys off yourself.',...[1,2,3,4].map(i=>c('Group '+i,247,'',['Level','Edge']))),x('Not Assigned',246,'','Not Assigned'),t('Talk Key',246,'')),c('Mode',247,'Track Output makes the input follow the output with the same number.',['Normal','Track Output'])))),
  m('GPIO Outputs',247,'A talk key or a UPG button can close a relay, for example for a warning light.',...['Relay 1','Relay 2'].map(n=>m(n,247,'',x('Not Assigned',247,'','Not Assigned'),t('Talk Key',247,''),...[1,2,3,4,5,6,7,8,9].map(i=>x('UPG '+i,247,'','UPG '+i,i>2?{big:1}:{})))))),
 {...c('Mirror',248,'Shows and controls another panel from this one. Needs the Control Package. The names depend on your system.',['<panel 1>','<panel 2>'],''),a:1},
 m('OMNEO Setup',248,'The network name and addresses of the panel. It restarts five seconds after you leave the menu.',m('OKP',248,'The network connection of the panel itself.',
  x('Device Name',249,'Up and down change a letter, left and right move, SHIFT inserts one. Press FWD to save.','<device name>'),
  c('DHCP',248,'On: the network hands out the address. Off: you type it yourself.',DE),
  m('IP Parameters',249,'Can only be changed while DHCP is off. Type a number, then SEL for the next part.',...['IP Address','Netmask','Gateway','DNS Server 1','Domain'].map((n,i)=>x(n,[249,250,250,250,251][i],'',i<4?'000.000.000.000':'<empty>'))))),
 c('Page Change',252,'Whether you may change setup pages while a talk key is on. Auto follows the intercom mode.',['Auto','Always Allow','No Talk Keys']),
 c('Reset Cfg',252,'Puts nearly everything back to factory settings and erases stored phone numbers. Name length, intercom mode, poll ID and network addresses stay.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Configuration Reset'}}),
 m('Scrn Saver',254,'Dims the display and starts a moving picture or text when nobody uses the panel.',x('Activate',254,'Starts the screen saver now.','@saver'),m('Delay',254,'How long the panel waits.',...['Display Dim','Activation'].map(n=>f(n,254,'',['Delay Time',HOURS,'1 hour']))),f('Display Dim',254,'How bright the dimmed display is, as a share of the normal brightness.',['Brightness',pc(0,100),'25%']),m('Mode',255,'What the screen saver shows.',c('Bitmap',255,'',['Bounce','Scroll'],'Scroll'),x('Display Off',255,'Turns the display dark.','Display Off'),c('Text',255,'',['Bounce','Scroll'],'Scroll'))),
 m('Set Address',255,'The number the intercom uses to find this panel. Only needed with older connections. The panel restarts.',...[1,2,3,4,5,6,7,8].map(i=>c('Poll ID '+i,255,'',['Cancel','Save and Restart'],'',RS))),
 f('Snoop Tally',256,'Warns you when someone listens to your panel without talking to you. Works only with Matrix Out set to Hot Mic.',['Chime',['none',...CH],'none'],['Duration',DUR,'One-shot']),
 x('Test Panel',257,'Every key and knob shows its own name when you use it, so you can check them all.','@test'));
const info=m('INFO',46,'A short list of things you look up often. Press SHIFT, then 5.',
 x('Panel ID',46,'Port number and name of this panel.','@id'),x('Level 2',46,'Second talk assignments.','Level 2 Assignments'),x('Listen',46,'Listen assignments.','Listen Assignments'),x('Callers',46,'Who is calling now.','No Callers'),x('Assign Types',46,'The type of every key.','@types'),x('Matrices',46,'The system of every key.','@matrix'),c('Tone',46,'Test tone on or off.',['Tone Off','Tone On']),x('Setup Pages',46,'The page each row of keys shows. You cannot change it here.','Setup Pages'),c('Reset Vols',46,'Puts all key volumes back.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Volumes reset'}}),x('Hidden Asgns',46,'Assignments you cannot see now.','No Assignments'),x('MAC Address',46,'Hardware network address.','@mac'),x('Test Panel',46,'Starts the key test.','@test'),x('Version',46,'Firmware version.','@version'));
return {root:m('Main Menu',185,'The top of the menu. The left and right arrows move, SEL opens.',audio,show,keyassign,options,offers,save,service),info}})();
/* Setting list for the page: every entry with an explanation, with the path to open it in the working copy. */
function KP_TABS(){
 const strip=s=>s.replace('§',''),sum=n=>n.c?(n.c.length>30?'100 entries':n.c.map(o=>strip(o)+(o==n.d?' (default)':'')+(o.endsWith('§')?' (add-on package)':'')).join(', ')):n.f?n.f.map(([l,v,d])=>v.length>12?`${l}: ${strip(v.at(-1))=='Mute'?strip(v.at(-2)):strip(v[0])} to ${strip(v.at(-1))=='Mute'?strip(v[0])+', or Mute':strip(v.at(-1))} ${d?`(default ${d})`:''}`:`${l}: ${v.map(o=>strip(o)+(o==d?' (default)':'')+(o.endsWith('§')?' (add-on package)':'')).join(', ')}`).join('. '):n.k?n.k.slice(0,18).map(q=>q.n).join(', '):'';
 const walk=(n,path,out,seen)=>{const key=n.n+n.w;if(n.w&&!seen.has(key)&&!n.put){seen.add(key);out.push({n:n.n,at:path.length>1?path.slice(0,-1).join(' > '):'',what:n.w+(n.a&&!/Package/.test(n.w)?' Needs an add-on package.':''),opts:n.as?'':sum(n),p:n.p,...(n.trunk?{}:{go:path.join('|')}),...(n.big?{m:['k5','k5pb']}:{})})}(n.as?[]:n.k||[]).forEach(q=>walk(q,[...path,q.n],out,seen));return out};
 const tab=(n,pre)=>{const s=new Set,o=n.k?n.k.flatMap(q=>walk(q,[...pre,n.n,q.n],[],s)):walk(n,[...pre,n.n],[],s);return {n:n.n,what:n.k?n.w:'',p:n.p,items:o}};
 return [...KP_MENU.root.k.map(n=>tab(n,[])),tab(KP_MENU.info,[])]}
if(typeof module!='undefined')module.exports={KP_MENU,KP_TABS};
