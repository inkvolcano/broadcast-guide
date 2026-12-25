/* The menu of the RTS DKP-8, DKP-12 and KP-12 as one tree, shared by the page (setting list) and menu.html (working copy).
   User manual F.01U.193.243 Rev. 11, printed p. 3, 4 and 19 to 54. Printed page + 8 = page of the PDF.
   Node: {n name as in the manual, p page, w explanation, k children | c options, d default | num [low,high,default,unit] | do action} */
function K12M(id){
const q=K12.kind(id),R=q.rack,T12=q.n==12,PB=!q.lever,k=(n,p,w,...a)=>({n,p,w,k:a.flat().filter(Boolean)}),c=(n,p,w,l,d,e)=>({n,p,w,c:l,d,...e}),a=(n,p,w,act,e)=>({n,p,w,do:act,...e});
const SAVE=' Use SAVE CFG to keep it.';
const LV=[['LISTEN','You hear this destination.'],['TALK','You talk to this destination.'],['TALK-AF','Talk with auto-follow: listen gets the same destination, but does not come on by itself.'],['TALK-AL','Talk with auto-listen: listen comes on together with talk.'],['TALK-AM','Talk with auto-mute: listen goes off while you talk. Helps against echo and feedback.'],['TALK-AR','Talk with auto-reciprocal: listen is always on and cannot be switched off.'],['TALK-2','Talk level 2: a second thing that this key does at the same time, such as switching a relay.']];
const L3=LV.filter(l=>['TALK','TALK-2','LISTEN'].includes(l[0]));
const lists=(as)=>[['ICOM',24,34,'Chooses another intercom system, so you get its lists. Only there when systems are linked (trunking).'],['PL',24,35,'The list of party lines.'],['IFB',25,35,'The list of IFBs: lines to presenters or reporters.'],['IFSL',25,36,'The list of IFB special lists: several IFBs together.'],['ISO',25,36,'The list of camera ISOs: a private line to one camera.'],['P-P',24,37,'The list of intercom ports, point-to-point, such as other panels.'],['RLY',26,37,'The list of relays in the intercom system.'],['SPCL',26,38,'The list of special lists: groups made in the system software.'],['UPL',27,38,'The list of UPL resources.']].map(([n,p1,p2,w])=>a(n,as?p2:p1,w+(n=='ICOM'?'':as?' Choose a name, then how the key uses it, then tap the key.':n=='RLY'?' Hold SELECT to keep the relay on.':' Hold SELECT to talk to the name in the window. Hold it and tap a key to put the name on that key.'),as?'asgn':'list',{kind:n,...(as?{lv:/RLY|SPCL|UPL/.test(n)?L3:LV}:{})}));
const disp=k('DISPLAY',20,'Shows how the panel is set up, on the displays above the keys and in the window.',
 a('CHANS ON',20,'Lists everyone who is talking to this panel now. Use it to find a panel that left its talk key on: hold SELECT to talk to that person. N/A means nobody.','chans'),
 a('EXCLUSIVE',21,'Lights the key that has the exclusive option.','v:excl'),
 [1,2,3,4].map(i=>a('GROUP '+i,21,'Shows the keys of group '+i+'. The master key flashes green and the other keys are steady green. NONE means that the group has no keys.','v:grp',{g:i})),
 a('KEY ICOM',21,'Shows to which intercom system each key belongs. With one system you see LOCL, for local.','v:icom'),
 a('KEY TYPE',21,'Shows what kind of assignment each key has: PL party line, IFB, IFBSL IFB special list, ISO camera ISO, P-P point-to-point, RLY relay, SPCL special list, UPL.','v:type'),
 a('LEVEL 2',22,'Shows the second talk assignment of each key. Dashes mean that there is none.','v:l2'),
 a('LISTEN',22,'Shows the listen assignment of each key. Dashes mean that there is none.','v:ls'),
 a('PAGE USE',22,'Shows on which panel each of the four setup pages is used. Turn SELECT to go through the pages.','puse'),
 a('PORT NUM',22,'Shows the number of the intercom port that the panel is connected to. With a wrong address you see a wrong number.','port'),
 a('SOLO',23,'Lights the keys that have the solo option.','v:solo'),
 a('VERSION',23,'Shows the firmware version. New firmware goes in through the AZedit program.','ver'));
const kasg=k('KEY ASGN',31,'Puts people, party lines and functions on the keys. The intercom system stores these changes, not the panel. The system administrator can block them.',
 T12&&a('AUTODIAL',31,'Makes a key that dials a stored telephone number. Choose the port of the telephone interface, tap the key, then choose ADL0 to ADL9.','kph',{ph:'adl'}),
 k('AUTOFUNC',32,'Puts an automatic function on a key.',[['AC','All-call, for talk: switches on all keys to the left of this key, up to the next all-call key.'],['AF','Auto-follow, for listen: the listen side takes the same destination as talk, but does not come on by itself.'],['AL','Auto-listen, for listen: listen comes on together with talk.'],['AM','Auto-mute, for listen: listen goes off while you talk.'],['AR','Auto-reciprocal, for listen: listen is always on.']].map(([n,w])=>a(n,33,w,'auto',{af:n}))),
 k('CLEAR',32,'Takes an assignment off a key. Options from the KEY OPT menu stay.',['TALK','LISTEN'].map(n=>a(n,32,'Clears the '+n.toLowerCase()+' side of the keys that you tap.','clr',{side:n}))),
 a('COPY',33,'Copies the talk or listen assignment of one key to another key. The window asks for the original key, TAP ORIG, and then for the other key, TAP DEST.','copy'),
 k('LISTS',34,'Gives full control: choose what goes on the key and how talk and listen work.',lists(true)),
 R&&k('LOCAL I/O',39,'Lets a key switch a relay or an output on the panel itself. Needs the GPI module. The key must also have a normal assignment, and each output can be on one key only.'+SAVE,['LRY1','LRY2','OC1','OC2'].map(n=>k(n,39,(n[0]=='L'?'Local relay ':'Open collector output ')+n.slice(-1)+' on the GPI module.',['ASSIGN','CLEAR'].map(m=>a(m,39,m=='ASSIGN'?'Then tap the key that must switch it.':'Then tap the key to take it off.','lio',{io:n}))))),
 T12&&a('PHONE',40,'Makes a telephone key for dialling, redial and stored numbers. Choose one of the two ports of the telephone interface, then tap the key. Talk and listen always work together on it.'+SAVE,'kph',{ph:'tel'}),
 T12&&a('REDIAL',40,'Makes a key that dials the last number again. It gets the name RDL.'+SAVE,'kph',{ph:'rdl'}));
const kopt=k('KEY OPT',41,'Changes how single keys work, not what is on them. The panel itself keeps these settings, but only after SAVE CFG.',
 a('BTN LOCK',42,'Locks keys on or off. Every tap changes the key. Steady green: locked on. Flashing green: locked off. No light: not locked. Not possible on solo and group keys.','o:lock'),
 k('CHIME',42,'Gives a tone when a call comes in on a key. You hear nothing until you turn up the level under SIDETONE, because that starts at MUTE.',[1,2,3].map(i=>a('CHIME'+i,42,'Chime tone '+i+'. You hear an example when you tap SELECT.','o:chime',{v:i}))),
 a('CLR OPT',42,'Takes all options off the keys that you tap. The display shows OK for four seconds.','o:clr'),
 a('COPY',43,'Copies all options of one key to another key.','o:copy'),
 a('EXCLUSIVE',43,'When you switch this key on, all other keys go off, and they stay off.','o:excl'),
 [1,2,3,4].map(i=>a('GROUP '+i,43,'One master key switches several keys on together. First tap the master key, TAP MAST, then the other keys.','o:grp',{g:i})),
 a('LATCHING',44,'Decides if a tap keeps a key on. Green means yes, and that is the default. Without a light the key only works while you hold it.','o:latch'),
 a('SOLO',44,'While this key is on, all other keys are off. They come back when you switch it off. The key needs a talk assignment.','o:solo'));
const svc=k('SERVICE',45,'Address and general settings of the panel.'+SAVE,
 c('DIMMER',45,'Brightness of the displays. Turn SELECT and tap.',null,null,{do:'dim'}),
 R&&c('FOOT SW',45,'With the footswitch on, a talk key first waits with an orange light and talks only while you press the footswitch. Needs the GPI module.',['ON','OFF'],'OFF'),
 c('KEY TYPE',46,'Must match the kind of keys on the panel. Set at the factory and not changed by a reset. LEVEL is how the manual writes it, for the lever keys.',['SINGLE','LEVEL'],PB?'SINGLE':'LEVEL'),
 a('LOCK',46,'Locks the menus with a code of four digits. MENUS then shows as (MENUS) and asks for the code.','lock'),
 c('MIC CTRL',46,'Which microphone is used. EXTERNAL needs the rear connector module of the KP-12.',['EXTERNAL','AUTO','HEADSET','PANEL MIC']),
 c('MIC COMP',47,'Compression of the microphone, against distortion. LIMITER stops at 10 dB above the normal level.',['1:1','2:1','3:1','4:1','LIMITER']),
 {n:'MIC GAIN',p:47,w:'Gain of the microphone, -15 to +15 dB. The default is 0 dB.',num:[-15,15,0,'dB']},
 a('MOD ASGN',47,'Tells the panel which group of four keys has which number (MOD). Needed when MD1 shows after switching on, when key modules were replaced, or with expansion panels. MOD 4 belongs to the SELECT knob: never give it to keys.','mod'),
 k('MUTE LVL',50,'How much softer the sound gets while you talk.',{n:'HDPHONE',p:50,w:'For the headphones: 0 dB is no change, -40 dB is the most. Default -6 dB.',num:[-40,0,-6,'dB']},{n:'SPEAKER',p:50,w:'For the speaker, against feedback: 0 dB is no change, -40 dB is the most. Default -12 dB.',num:[-40,0,-12,'dB']}),
 R&&k('OPTO-ISO',51,'What the four opto inputs of the GPI module do.',[1,2,3,4].map(i=>c('OPT'+i,51,'Input '+i+': switch a group, a key, a local relay or a setup page. DISPLAY shows what is set, CLEAR takes it off.',['CLEAR','DISPLAY','GRP1','GRP2','GRP3','GRP4','KEY','LRY1','LRY2','PAGE 1','PAGE 2','PAGE 3','PAGE 4'],undefined,{do:'opto'}))),
 c('OUT CTRL',52,'Where the sound comes out, whatever microphone is chosen.',['AUTO','HEADSET','SPEAKER','BOTH']),
 a('RESET',52,'Sets KEY OPT and SERVICE back to the factory settings, except KEY TYPE and MOD ASGN. The names on the keys stay. After that you must set the address again.','reset',{stop:1}),
 a('SAVE CFG',52,'Keeps your changes in AUTODIAL, KEY OPT and SERVICE, the headset, speaker and program settings, and the telephone keys. Without it they are gone when the power goes off.','save',{stop:1}),
 c('SET ADDR',52,'The number of this panel within its group of ports. Needed at installation, after a reset, and on another port. Saved at once.',[1,2,3,4,5,6,7,8,9,10].map(i=>'ADDR '+i),undefined,{do:'addr'}),
 c('SIDETONE',53,'Your own voice in the headphones. Always on: also while you do not talk. Switched: only while a talk key is on. To set the level, switch a talk key on, tap SIDETONE, speak and turn SELECT. The level of the chime tones changes with it.',['Always on','Switched']),
 c('TALLY',53,'How long a display flashes for an incoming call. EXTEND: until you answer.',['5 SEC','10 SEC','15 SEC','EXTEND']),
 a('TEST PNL',54,'Tests displays, lights, keys and knobs. The displays show % signs. Tap a key: it shows OK.','test'),
 c('TONE',54,'Switches the test tone generator on, to check the sound path to the intercom system.',['ON','OFF'],'OFF'),
 R&&k('USM',54,'Unswitched microphone: the microphone stays on without a talk key. Needs the rear connector module.',c('OUT ENBL',54,'Sends the open microphone to the intercom system.',['ON','OFF']),c('PRE AMP',54,'Sends the open microphone to the MIC PRE OUT connector.',['ON','OFF'])));
const menus=k('MENUS',27,'Opens the menus for key assignments, key options and service. The MENU light comes on.',T12&&a('AUTODIAL',30,'Stores ten telephone numbers. Dial with the keys, *99 makes a pause. Tap SELECT, then tap a key from 0 to 9 to store it. Switch all telephone keys off first.'+SAVE,'store'),kasg,kopt,svc);
return {n:'',p:19,w:'',k:[a('----',20,'The window is empty. Hold SELECT and tap a key to clear that key.','none',{stop:1}),disp,a('KEY LIST',23,'Lists the names on all four setup pages. Hold SELECT to talk to the name in the window. Hold it and tap a key to put it on that key.','klist'),a('LEVEL',23,'Sets how loud you hear one key, for ports and party lines. Tap a key to see its level. N/A means that it cannot be set.','level'),k('LISTS',24,'All names in the intercom system, also when they are not on a key.',lists(false)),menus,[1,2,3,4].map(i=>a('PAGE '+i,27,'Puts setup page '+i+' on the keys: another set of names. Tap SELECT, then any key.','page',{pg:i,stop:1})),PB&&a('TGL LISN',27,'Switches only the listen side of a key on or off. Run it again to switch it off.','tgl')].flat().filter(Boolean),LV}}
/* list for the page */
function K12M_TABS(id){
 const r=K12M(id),M=r.k.find(n=>n.n=='MENUS'),sum=n=>n.c?n.c.map(o=>o+(n.d===o?' (default)':'')).join(', '):n.num?n.num[0]+' to '+n.num[1]+' '+n.num[3]+' (default '+n.num[2]+')':n.k?n.k.map(q=>q.n).join(', '):n.lv?n.lv.map(l=>l[0]).join(', '):'';
 const walk=(n,path)=>{const out=[];if(/^(GROUP|PAGE|OPT|CHIME)\s?[2-4]$/.test(n.n)||/^(LRY2|OC2)$/.test(n.n))return out;const nm=/^(GROUP|PAGE) 1$/.test(n.n)?n.n+' to 4':n.n=='OPT1'?'OPT1 to OPT4':n.n=='CHIME1'?'CHIME1 to CHIME3':n.n,g=s=>s.replace(/(group|page|Input|tone) 1\b/,'$1 1 to 4').replace('tone 1 to 4','tone 1 to 3');out.push({n:nm,at:path.slice(path[0]=='MENUS'?2:0,-1).join(' > '),what:g(n.w),opts:sum(n),p:n.p,go:path.join('|')});(n.k||[]).forEach(z=>out.push(...walk(z,[...path,z.n])));return out};
 const tab=(n,path)=>({n:n.n,what:n.w,p:n.p,items:n.k.flatMap(z=>walk(z,[...path,z.n]))}),by=s=>M.k.find(n=>n.n==s),AD=by('AUTODIAL');
 return [{n:'Top level',what:'What you see when you turn SELECT while the MENU light is off. After 30 seconds without a turn or tap the window goes back to dashes.',p:19,items:r.k.filter(n=>n!=M).flatMap(n=>walk(n,[n.n]))},tab(by('KEY ASGN'),['MENUS','KEY ASGN']),tab(by('KEY OPT'),['MENUS','KEY OPT']),{...tab(by('SERVICE'),['MENUS','SERVICE'])},...(AD?[{n:'AUTODIAL',what:'Stored telephone numbers.',p:30,items:walk(AD,['MENUS','AUTODIAL'])}]:[])]}
if(typeof module!='undefined')module.exports={K12M,K12M_TABS};
