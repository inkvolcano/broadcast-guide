/* The whole KP-3016 menu as one tree, shared by the page (setting list) and menu.html (working copy).
   Node: {n name, p manual page, w explanation, k children | c options | f scroll boxes | t tap-a-key text | x message, d default, om: KP-3016 only}
   Source: quick reference p. 139 to 150 and the menu chapter p. 83 to 133. */
var KP_MENU=(()=>{
const m=(n,p,w,...k)=>({n,p,w,k}),c=(n,p,w,o,d,e)=>({n,p,w,c:o,d:d??o[0],...e}),f=(n,p,w,...b)=>({n,p,w,f:b}),t=(n,p,w,s,e)=>({n,p,w,t:s||'Tap Key',...e}),x=(n,p,w,s,e)=>({n,p,w,x:s,...e});
const DE=['Disabled','Enabled'],ON=['Always On','Disabled','Switched'],DS=['Disabled','Enabled','Switched'],MICS=['Hdst Mic','Panel Mic'],OM=['OMNEO 1','OMNEO 2'];
const db=(a,b,mute)=>{const o=[];for(let i=b;i>=a;i--)o.push((i>0?'+':'')+i+'dB');if(mute)o.push('Mute');return o};
const pc=(a,b)=>{const o=[];for(let i=b;i>=a;i-=5)o.push(i+'%');return o};
const om=g=>OM.map(n=>({...g(n),om:1})),OP=OM.map(n=>n+'§');
const LOW=['0Hz','15.6Hz','31.5Hz','50Hz'],HIGH=['22kHz','16kHz','8kHz','4kHz'];
const band=(n,p)=>m(n,p,'',f('Frequencies',140,'The lowest and highest frequency that still pass. Everything outside is cut.',['Low Freq',LOW,'0Hz'],['High Freq',HIGH,'22kHz']),c('Mode',140,'Switches this filter on.',DE));
const eq=(n,p)=>m(n,p,'',c('Mode',140,'Switches the tone setting on.',DE),c('Presets',88,'Hiss Reduction lowers everything from 2 to 12.6 kHz by 6 dB. Rumble Reduction passes 50 Hz to 20 kHz.',['Default','Hiss Reduction','Rumble Reduction']));
const lcr=g=>['Both','Left Chan','Right Chan'].map(g);
const HOURS=['Disabled','30 min','1 hour',...[2,3,4,5,6,7,8,9,10,11,12].map(i=>i+' hours')];
const CH=[...Array(12)].map((_,i)=>'System #'+(i+1));
const DUR=['One-shot','1 second','2 seconds','3 seconds','4 seconds','5 seconds','10 seconds','15 seconds','20 seconds','30 seconds','60 seconds','90 seconds','2 minutes','3 minutes','4 minutes','5 minutes'];
const AF={'Listen':'Puts the assignment on the listen side of the key.','Talk Lvl1':'Puts it on the talk side of the key.','Talk Lvl2':'Adds a second destination that is called together with the first.','Talk+AF':'Talk plus auto follow: listen follows whatever is on talk, and you switch the two separately.','Talk+AL':'Talk plus auto listen: listen comes on together with talk.','Talk+AM':'Talk plus auto mute: listen turns off while you talk.','Talk+AR':'Talk plus auto reciprocal: listen is always on, talk is yours to switch.','Talk+AT':'Talk plus auto table: an IFB key listens to the listen source set for that IFB.'};
/* the three names come from figure 10, p. 35 */
const assign=(n,p,w,q='----')=>({n,p,w,as:1,k:[{n:q,p,w:'',k:Object.keys(AF).map(v=>({n:v,p:v=='Listen'||v.startsWith('Talk L')?145:38,w:AF[v],t:'Tap Key',put:q}))}]});

const audio=m('Audio Options',84,'Microphones, speaker, headset, levels and everything else about sound.',
 m('Advanced',85,'Processing and routing: gain control, filters, gates, mixing.',
  m('AGC',85,'Automatic gain control. Sets how fast a microphone opens and how it settles again.',
   m('Attack',85,'How quickly the microphone reaches the point where sound counts as speech. A smaller time opens it faster.',...MICS.map(n=>f(n,86,'',['Fast Attack Speed',['0.5ms','1ms','2ms'],'1ms']))),
   m('Decay',85,'How quickly the gain falls back to silence after you stop talking. The manual gives two defaults: 750 ms on page 85 and 500 ms on page 139.',...MICS.map(n=>f(n,86,'',['Decay',['500ms','750ms','1000ms'],''])))),
  m('Compression',86,'Reduces the level of loud sound from a microphone.',...MICS.map(n=>f(n,86,'',['Compression Ratio',['1:1','2:1','3:1'],'3:1']))),
  m('Filters',87,'Three kinds of filter on the audio.',
   m('Bandpass',87,'Lets only the range between a low and a high frequency through.',
    {...m('Inputs',87,'',...om(n=>band(n,87))),om:1},
    m('Outputs',87,'',m('Headset',88,'',...lcr(n=>band(n,88))),band('Matrix Out',87),...om(n=>band(n,87)))),
   m('Equalization',88,'Ready-made tone settings: less hiss or less rumble.',m('Inputs',88,'',eq('Hdst Mic',88),eq('Matrix In',88),eq('Panel Mic',88)),m('Outputs',89,'',eq('Speaker',89))),
   f('Notch',89,'Cuts a narrow slice around 9.6 kHz from the matrix input. Useful when you hear the panel\'s data signal in the audio because of cable routing.',['Notch Filter',['Disabled','Narrow','Default','Wide'],'Disabled'])),
  m('Gating',90,'Shuts a source off while it is quieter than the threshold, so background noise stays out. Also called VOX.',...['Hdst Mic','Matrix In'].map(gate),...om(gate),gate('Panel Mic')),
  c('Metering',91,'Shows the level of one source in five frequency bands on the left of the display.',['Hdst Mic','Matrix In','None',...OP,'Panel Mic'],'None'),
  m('Mixing',92,'Sends extra sources to an output. Microphones to the matrix, and the matrix to the speaker and headset, are set in their own menus.',
   m('Headset',92,'',...lcr(n=>c(n,93,'',['Hdst Mic',...OP,'Panel Mic'],'',{many:1}))),
   ...om(n=>c(n,92,'',['Hdst Mic','Matrix In','OMNEO 1','OMNEO 2','Panel Mic'],'',{many:1})),
   c('Speaker',92,'The manual lists a different set of sources on page 141 than in the table on page 92. The table is used here.',['Hdst Mic',...OP,'Panel Mic'],'',{many:1}),
   {...c('To Matrix',92,'',['OMNEO 1','OMNEO 2'],'',{many:1}),om:1}),
  c('Mix Mode',93,'Decides whether mixed-in aux sound follows the headset or speaker mode of the panel, or is always heard.',['Mixes to Spkr/Hdst Switched','Mixes Always Active']),
  m('Noise Gate',93,'Opens a microphone only when it is louder than -72 dBu. When it is off, the microphone is always open.',...MICS.map(n=>c(n,93,'',DE)))),
 f('Chime',94,'Picks a chime to hear and sets how loud chimes play.',['Preview',['Yes','No'],'Yes'],['Chime',CH,''],['Volume',db(-60,10),'-20dB']),
 m('Dim',94,'How far the speaker or headset drops while any talk key on this panel is on.',f('Headset',141,'',['Dim Amount',db(-32,0),'0dB']),f('Speaker',141,'',['Dim Amount',db(-48,0,1),'-8dB'])),
 m('Headset Mic',95,'When the headset microphone works and which type it is.',
  c('Auto-Mute',95,'Mutes the headset microphone input when no headset is found, so no noise gets in.',DE,'Enabled'),
  c('Mode',95,'Switched means the MIC SEL key turns this microphone on and off.',DS,'Switched'),
  c('Type',95,'The kind of microphone. Auto-Detect works it out by itself.',['Auto-Detect','Dynamic','Electret'])),
 m('Headset Spkr',96,'When the headset earpieces work.',
  c('Auto-Transfer',96,'Changes to headset mode by itself when you plug a headset in, and back when you pull it out.',DE,'Enabled'),
  m('Mode',97,'When this earpiece plays. Switched means the MIC SEL key controls it.',...lcr(n=>c(n,97,'',ON)))),
 m('Inputs',97,'Shows or hides the volume control of an input on the panel. Hiding it keeps the level as set, so nobody can turn it by accident.',c('Matrix In',97,'',DE,'Enabled'),...om(n=>c(n,97,'',DE,'Enabled'))),
 m('Key Volumes',98,'The listen volume of each key, for the whole panel.',
  c('Adjust',98,'Allows or blocks changing the listen volume of keys from the panel.',DE,'Enabled'),
  t('Minimum',98,'Sets how low the volume of a key may go, so nobody can turn a line down until it is silent. Lift the key and turn the AUX or MENU knob. The range is -80 dB to +6 dB, and Mute.','Adjust Minimum Key Volumes'),
  c('Reset',98,'Puts the volume of all keys back to normal.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Volumes reset'}})),
 c('Matrix Out',99,'Normal sends the microphone to the matrix only while a talk key is on. Hot Mic sends it all the time.',['Hot Mic','Normal'],'Normal'),
 m('Max Volume',99,'The loudest the headset or speaker can be turned up.',...['Headset','Speaker'].map(n=>f(n,99,'',['Max Volume',db(-48,10,1),'+10dB']))),
 m('Mic Gain',99,'How strongly each microphone is amplified.',...MICS.map(n=>f(n,99,'',['Mic Gain',db(-20,10),'0dB']))),
 c('Mic Mute',100,'How the MUTE key behaves: off, muted only while you hold it, or on and off with each press.',['Disabled','Momentary','Toggle'],'Toggle'),
 m('Min Volume',100,'The quietest a source can be turned down with the volume knobs.',...['Headset','Speaker','Matrix In'].map(minv),...om(minv)),
 f('Output Lev',100,'The normal level of the audio going to the matrix.',['Output Level',db(0,8),'+8dB']),
 c('Panel Mic',101,'When the panel microphone works. Switched means the MIC SEL key controls it.',DS,'Switched'),
 m('Sidetone',101,'How much of your own voice you hear. It helps against the closed-in feeling of a double-sided headset.',f('Level',101,'',['Sidetone Level',db(-65,0),'-20dB']),c('Mode',101,'Switched lets you hear yourself only while a talk key is on.',ON,'Switched')),
 c('Speaker',102,'When the speaker plays. Switched means the MIC SEL key controls it.',ON,'Switched'),
 m('Tone Gen',102,'Sends a test tone to check the audio path from the panel to the matrix.',c('Frequency',102,'',['1kHz Tone','500Hz Tone'],'500Hz Tone'),{...c('Tone',143,'Turns the tone on or off.',['Tone Off','Tone On'])}));
function gate(n){return f(n,90,'',['Threshold',['Disabled',...db(-17,18).reverse()],'Disabled'])}
function minv(n){return f(n,100,'',['Min Volume',db(-48,10,1),'Mute'])}

const show=m('Display',103,'Shows how the panel is set up. Nothing changes here.',
 x('Assign Type',103,'The kind of assignment on every key, such as point-to-point or party line.','@types'),
 x('Chans On',103,'A list of everyone whose line to this panel is open. Use it to find a microphone that was left on.','@list'),
 x('Chime',104,'Keys that have a chime. They show in red.','Chime'),
 x('Exclusive',104,'Keys with the exclusive option. They show in red.','Exclusive'),
 m('Key Groups',104,'The keys in a group. The master is red and the others are green.',...[1,2,3,4].map(i=>x('Group '+i,104,'','Group '+i))),
 x('Key List',105,'Assignments that are not visible now, because they are on another page.','@list'),
 x('Level 2',105,'The second destination of keys that call two at once.','Level 2 Assignments'),
 x('Listen',105,'What each key listens to.','Listen Assignments'),
 x('Matrix',105,'The intercom system each key belongs to. Local is green and remote is red.','@matrix'),
 x('Panel ID',106,'The port number of this panel, and its name if scrolling is allowed.','@id'),
 x('Solo Key',106,'The key with the solo option, shown in red.','Solo Key'),
 x('Version',106,'The firmware version of the panel.','@version'));
const keyassign=m('Key Assign',107,'Puts a person, group or function on a key. Pick a type, pick who, pick how, then tap the key. The names come from a picture in the manual.',
 {...x('Matrix',107,'Choose another intercom system first. Only there when several systems are linked (trunked).','Remote intercom list'),trunk:1},
 assign('Pt-to-Pt',108,'One other panel or port.','RGUE'),
 assign('Party Line',108,'A shared line, set up in the AZedit program.','BASE'),
 assign('IFB',108,'An IFB assignment. Hidden until the system manager allows scrolling to it.','ANC1'),
 assign('Special List',109,'Calls a fixed list of people at once.'),
 assign('Sys Relay',109,'Switches a relay or control output somewhere in the system. You hear nothing on such a key.'),
 assign('Camera ISO',110,'An isolated line to one camera. Hidden until the system manager allows it.'),
 assign('UPL Resource',110,'A resource programmed in the intercom system. You hear nothing on such a key.'),
 assign('IFB Spcl List',110,'Talks to several IFBs together, for example all presenters of a news program.'),
 m('Auto Funcs',111,'Lets a key do something by itself.',
  t('All Call',111,'Turns on all talk keys to its left, up to the next All Call key or the end of the row.'),t('Auto Follow',111,'Listen follows whatever is on the talk side.'),t('Auto Listen',111,'Listen turns on together with talk.'),t('Auto Mute',111,'Listen turns off while you talk.'),t('Auto Recip',111,'Listen is always on.'),t('Auto Table',145,'An IFB key listens to the listen source set for that IFB.'),t('DIM',38,'Lowers other sound for panels that listen to the same destination. For the second talk level of point-to-point keys.')));
const options=m('Key Options',112,'How keys behave: chimes, groups, latching, locks and more.',
 {...f('Chime',112,'Plays a sound when a call comes in on a key. Choose the chime and how long, then tap the keys. They get a red talk bar.',['Chime',['<none>',...CH],''],['Duration',DUR,'One-shot']),after:'chime'},
 t('Clear',113,'Removes all options from a key.'),
 t('Exclusive',113,'Only one exclusive key can be on. Turning one on turns the others off, and they stay off.','Tap Key',{ov:'minus'}),
 f('Icons',114,'Shows or hides the small symbols on keys: gold star for solo, black phone for telephone line, globe for another system, bell for chime, plus for group master, minus for exclusive.',['Icon',['Key has TIF Asgn','Key is Solo Key','Key is Exclusive Key','Key has Auto-Dial','Key is Group Master','Key has Chime','Key has Trunk Asgn'],''],['Display',DE,'Enabled']),
 m('Key Groups',115,'One master key switches a whole group. There are four groups. Tap the master first, then the others.',...[1,2,3,4].map(i=>t('Group '+i,115,'','Tap Master Key',{ov:'plus'}))),
 m('Latching',115,'A key stays on after a tap shorter than half a second. Hold it longer and it goes off when you let go.',c('Global',115,'For all keys at once.',DE,'Enabled'),t('Per Key',115,'For each key separately.')),
 t('Lock',116,'Fixes a key on or off so it cannot be changed. The first tap locks it on, the second locks it off and the third unlocks it.','Tap Key',{ov:'lock'}),
 t('Solo',116,'Turning this key on silences all other keys. They come back when you turn it off. Only one key can be solo.','Tap Key',{ov:'star'}),
 m('Tallies',117,'How long a key blinks when someone calls.',c('Indefinite',117,'Keeps blinking for as long as the caller holds the key.',DE),f('Min Duration',117,'',['Min Duration',['5 seconds','10 seconds','15 seconds'],'15 seconds'])),
 m('Turn Off',117,'Switches keys off together.',...['All Keys','Talk Keys','Listen Keys'].map(n=>x(n,117,'','@off',{ask:'Turn Keys Off?'}))));
const offers={...m('OMNEO Offers',118,'Chooses the network connection to the intercom matrix, and network channels as extra inputs.',
 m('Keypanel',118,'How the panel reaches the matrix.',c('OKP',118,'Lists the network connections on offer. The arrow marks the one in use. The offers depend on your system.',['<offer>','<none>'],''),c('AIO',147,'The analogue connection through the FRAME connector. If an RVON-I/O or OEI-2 is connected, that device is listed instead.',DE,'Enabled')),
 m('Aux Input',118,'Uses a network channel as an extra input.',...OM.map(n=>c(n,118,'',['<offer>','<none>'],'')))),om:1};
const save=x('Save Config',119,'Stores your changes from the Audio Options, Key Options and Service menus, so they are still there after the power goes off.','Configuration Saved');
const RS={msg:{'Save and Restart':'Restarting....'}},BR=(n,p=125)=>f(n,p,'',['Brightness',pc(35,100),'65%']);
const service=m('Service',120,'Panel settings: names, network, lighting, screen saver, test.',
 m('Alphas',120,'How many letters a key name shows. The panel restarts afterwards. Panels that share a group of eight ports may need the same setting. The default is 4.',...['4 Chars','6 Chars','8 Chars','8 Chars (Unicode)'].map(n=>c(n,120,'',['Cancel','Save and Restart'],'',RS))),
 m('Display',121,'What the display shows besides the keys.',c('Menu Context',148,'On by default. The manual says only that it enables the menu context.',DE,'Enabled'),c('Show Volume',121,'Keeps the volume bar on screen all the time.',DE),c('KP32 Emulation',121,'Shows keys as green letters on black, like the older KP32.',DE)),
 c('Intercom Mode',121,'Standard for most systems. Alternate is mainly for intercoms with Japanese firmware. The panel restarts.',['Alternate','Standard'],'Standard'),
 m('Key View',122,'Extra information on each key. Listen and matrix cannot be on together, and none of it works with 8-letter names.',c('Show Gain',122,'A volume bar on each key.',DE),c('Show Lstn',122,'What the key listens to, above its name.',['Disabled','Enabled','Enabled (Suppress Auto)']),c('Show Mtx',122,'Which intercom system the key belongs to.',['Disabled','Enabled','Enabled (Suppress Local)'])),
 m('Keypad',123,'The lights of the keypad and the job of the SEL key.',
  m('Backlight',123,'Colour and brightness of the keypad.',
   m('Activation',123,'When the keypad lights up. It stays lit for 5 seconds, or 1 minute in the menu.',c('Activate',123,'Swallowed: the first press only wakes the keypad. Processed: the first press also counts.',['On Keypress (swallowed)','On Keypress (processed)']),x('Always',123,'Always lit as active.','Always'),x('Never',123,'Always lit as inactive.','Never')),
   m('Setup',123,'A brightness and colour for each state.',...[['Inactive','30%','Blue'],['Active','100%','Blue'],['Shift State','100%','White']].map(([n,b,q])=>f(n,148,'',['Brightness',pc(0,100),b],['Color',['Blue','White'],q])))),
  c('SEL Key',125,'What SEL does outside the menu: open assignment groups, or quickly assign your most used type. Auto picks by intercom mode.',['Auto','Assign Groups','Quick Assign'])),
 m('LCD Backlight',125,'Brightness of the displays.',BR('All Panels'),m('Main Panel',125,'',...['Both','Left','Right'].map(n=>BR(n))),m('EKP',125,'The expansion panel.',...['Both','Left','Right'].map(n=>BR(n)))),
 {...m('OMNEO Setup',126,'The network name and addresses of the panel.',m('OKP',126,'The network connection of the panel itself.',
  x('Device Name',126,'Turn AUX to change a letter and MAIN to move to another one. SHIFT inserts a letter. Press SEL at the end to save.','<device name>'),
  c('DHCP',126,'On: the network hands out the address. Off: you type it yourself.',DE),
  m('IP Parameters',127,'Can only be changed while DHCP is off. Turn AUX to set a number, then press SEL for the next part.',...['IP Address','Netmask','Gateway','DNS Server 1','Domain'].map((n,i)=>x(n,[127,127,127,128,128][i],'',i<4?'<address>':'<domain name>'))))),om:1},
 c('Page Change',128,'Whether you may change setup pages while a talk key is on. Auto follows the intercom mode.',['Auto','Always Allow','No Talk Keys']),
 c('Reset Cfg',129,'Puts nearly everything back to factory settings and erases stored phone numbers. Name length, intercom mode, poll ID and headset transfer stay.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Configuration Reset'}}),
 {...x('RVON Setup',120,'Listed in the menu overview on page 120, but the manual does not describe it.','RVON Setup'),trunk:1},
 m('Scrn Saver',130,'Dims the display and starts a moving picture or text when nobody uses the panel.',x('Activate',130,'Starts the screen saver now.','@saver'),m('Delay',130,'How long the panel waits.',...['Display Dim','Activation'].map(n=>f(n,130,'',['Delay Time',HOURS,'1 hour']))),f('Display Dim',130,'How bright the dimmed display is, as a share of the normal brightness.',['Brightness',pc(0,100),'25%']),m('Mode',130,'What the screen saver shows. The default is Text.',c('Bitmap',131,'',['Bounce','Scroll'],'Scroll'),x('Display Off',131,'Turns the display dark.','Display Off'),c('Text',131,'',['Bounce','Scroll'],'Scroll'))),
 m('Set Address',131,'The number the intercom uses to find this panel. Only needed on some systems, listed on page 20. The panel restarts.',...[1,2,3,4,5,6,7,8].map(i=>c('Poll ID '+i,131,'',['Cancel','Save and Restart'],'',RS))),
 f('Snoop Tally',132,'Warns you when someone listens to your panel without talking to you. Works only with Matrix Out set to Hot Mic. The manual lists the chimes System #1 to #4 here.',['Chime',['none',...CH.slice(0,4)],'none'],['Duration',DUR,'One-shot']),
 x('Test Panel',133,'Checks every key, knob and display. The displays show % signs, and each knob shows its name when you use it.','@test'));
const info=m('INFO',32,'A short list of things you look up often. Press SHIFT, then MENU.',
 x('Panel ID',32,'Port number and name of this panel.','@id'),x('Level 2',32,'Second talk assignments.','Level 2 Assignments'),x('Listen',32,'Listen assignments.','Listen Assignments'),x('Callers',32,'Who is calling now.','@list'),x('Assign Types',32,'The type of every key.','@types'),x('Matrices',32,'The system of every key.','@matrix'),m('Tone',32,'Opens the tone generator menu.',c('Frequency',102,'',['1kHz Tone','500Hz Tone'],'500Hz Tone'),c('Tone',143,'',['Tone Off','Tone On'])),x('Setup Pages',32,'The page each row of keys shows. You cannot change it here.','@list'),c('Reset Vols',32,'Puts all key volumes back.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Volumes reset'}}),x('Hidden Asgns',32,'Assignments you cannot see now.','@list'),x('Test Panel',32,'Starts the key test. Page 32 prints it as Test Panels.','@test'),x('Version',32,'Firmware version.','@version'));
return {root:m('Main Menu',83,'The top of the menu. The arrows or the AUX or MENU knob move, SEL opens.',audio,show,keyassign,options,offers,save,service),info}})();
/* Setting list for the page: every entry with an explanation, with the path to open it in the working copy. */
function KP_TABS(an){
 const ok=n=>!(an&&n.om),strip=s=>s.replace('§',''),op=l=>l.filter(o=>!(an&&o.endsWith('§'))),sum=n=>n.c?op(n.c).map(o=>strip(o)+(o==n.d?' (default)':'')).join(', '):n.f?n.f.map(([l,v,d])=>v.length>12?`${l}: ${v.at(-1)=='Mute'?v.at(-2):v[0]} to ${v.at(-1)=='Mute'?v[0]+', or Mute':v.at(-1)}${d?` (default ${d})`:''}`:`${l}: ${v.map(o=>o+(o==d?' (default)':'')).join(', ')}`).join('. '):n.k?n.k.filter(ok).map(q=>q.n).join(', '):'';
 const walk=(n,path,out,seen)=>{if(!ok(n))return out;const key=n.n+n.w;if(n.w&&!seen.has(key)&&!n.put){seen.add(key);out.push({n:n.n,at:path.length>1?path.slice(0,-1).join(' > '):'',what:n.w,opts:n.as?'':sum(n),p:n.p,...(n.trunk?{}:{go:path.join('|')})})}(n.as?[]:n.k||[]).forEach(q=>walk(q,[...path,q.n],out,seen));return out};
 const tab=(n,pre)=>{const s=new Set,o=n.k?n.k.flatMap(q=>walk(q,[...pre,n.n,q.n],[],s)):walk(n,[...pre,n.n],[],s);return {n:n.n,what:n.k?n.w:'',p:n.p,items:o}};
 return [...KP_MENU.root.k.filter(ok).map(n=>tab(n,[])),tab(KP_MENU.info,[])]}
if(typeof module!='undefined')module.exports={KP_MENU,KP_TABS};
