/* The whole menu of the KP-832 and KP-632 as one tree, shared by the page (setting list) and menu.html (working copy).
   Node: {n name as in the manual, p page of the KP-832 manual, w explanation, k children | c options, d default, m more than one option at a time | tap: what a key tap does | x text or view}
   Source: KP-832 manual p. 45 to 63 and the list on p. 77. The KP-632 manual has the same menu; P6 gives its page. */
var KP8M=(()=>{
const m=(n,p,w,...k)=>({n,p,w,k}),c=(n,p,w,c,d,e)=>({n,p,w,c,d,...e}),x=(n,p,w,x,e)=>({n,p,w,x,...e}),t=(n,p,w,tap,e)=>({n,p,w,tap,...e});
const P6=p=>p<=20?p:p<=24?p-1:p<=34?p:p==35?34:p<37?35:p-2;
const LV=[['Talk Lvl 1','Sets the talk side of the key and leaves its listen side as it is.'],['Listen','Sets the listen side and leaves the talk side as it is.'],['Talk + AF','Talk with auto follow: listen always follows what is on talk, and you switch the two separately.'],['Talk + AL','Talk with auto listen: listen comes on together with talk.'],['Talk + AM','Talk with auto mute: listen goes off while you talk.'],['Talk + AR','Talk with auto reciprocal: listen is always on, talk is yours to switch.'],['Talk Lvl 2','Adds a second destination. If the key has no level 1 yet, it goes to level 1.']];
const as=(n,p,w)=>({n,p,w,list:LV});
const S4=['Microphone','Matrix','Aux 1','Aux 2'];
const disp=m('Display',45,'Shows how the panel is set up.',
 x('Asgn Type',45,'Shows on every key what type of assignment its talk side has: P-P point-to-point, PL party line, IFB, SPCL special list, RLY relay, ISO camera ISO, UPL resource, AC all call.','types'),
 x('Chans On',46,'Lists every intercom port that is talking to this panel right now. Use it to find an open microphone. Hold the call waiting key to ask that person to switch off.','list'),
 {n:'Key Groups',p:46,w:'Shows a key group. The master key lights red and the keys that follow it light green.',grp:1},
 x('Key List',46,'Shows the assignments on the setup pages that are not on the keys at this moment, so you can still reach them.','list'),
 x('Level 2',46,'Shows the second talk assignment of every key.','empty'),
 x('Listen',46,'Shows the listen assignment of every key.','empty'),
 x('Matrix',46,'Shows which intercom system each key belongs to. Without trunking this is always LOCL, for local.','matrix'),
 x('Panel ID',46,'Shows the port number, worked out from the data group and the Address switch. If the switch is set wrongly, a wrong number shows.','id'),
 x('Version',46,'Shows the firmware version.','ver'));
const key=m('Key Assign',47,'Puts people, party lines and functions on the keys, and sets how loud a key is.',
 as('Pt-to-Pt',48,'Another intercom port, such as another panel.'),
 as('Party Line',48,'A party line. Someone has to add its members in the AZedit program first.'),
 as('IFB',49,'An IFB: a line to presenters or reporters that cuts into their program sound. IFBs are hidden until they are allowed in AZedit.'),
 as('Spcl List',49,'A special list: a group of destinations that you call at once.'),
 as('Sys Relay',49,'A relay or control output of the intercom system.'),
 as('Camera ISO',49,'A private line to one camera. ISOs are hidden until they are allowed in AZedit.'),
 as('UPL Resrc',49,'A UPL resource. These are hidden until they are allowed in AZedit.'),
 as('IFSL',49,'An IFB special list. These are hidden until they are allowed in AZedit.'),
 m('Auto Func',49,'An automatic function for one key.',
  t('AutoFollow',49,'Listen follows whatever is on the talk side of the key.','auto',{up:1}),t('Auto Listn',49,'Listen comes on together with talk.','auto',{up:1}),t('Auto Mute',49,'Listen goes off while you talk.','auto',{up:1}),t('Auto Recip',49,'Listen is always on.','auto',{up:1}),
  t('All Call',49,'Switches on all keys to its left, up to the next all call key.','auto'),t('Dim',49,'Uses a dim table: other panels that listen to the same destination get softer while you talk. For level 2 of a point-to-point key.','auto')),
 t('Key Gain',50,'How loud you hear one point-to-point or party line key.','gain',{up:1}),
 x('Reset Vols',50,'Sets all key volumes back to normal.','done'),
 m('Setup Page',51,'Puts another set of assignments on a row of keys. The top row and the bottom row each use one page.',
  ...[1,2,3,4].map(i=>t('Page '+i,51,'Puts setup page '+i+' on a row of keys.','page')),t('Clear Page',51,'Takes the setup page away from a row of keys.','page')));
const opt=m('Key Option',51,'Extra behaviour for single keys. Use Save Cfg afterwards to keep it.',
 {n:'Auto Dial',p:51,w:'Stores a telephone number. Type it, press FWD, choose a place and press PGM. CLR 9 9 puts in a pause.',dial:1},
 t('Chime',52,'Adds a sound of about five seconds when a call comes in on that key.','chime'),
 m('Key Groups',52,'One master key that switches on a group of other keys. There are four groups.',...[1,2,3,4].map(i=>t('Group '+i,52,'Choose the master key first, then the keys that follow it.','group',{g:i}))),
 t('Solo',53,'While this key is on, all other keys are off. Only one key can be the solo key.','solo'));
const ch=(n,p,w,f)=>m(n,p,w,...S4.map(s=>({n:s,p,w,...f})));
const svc=m('Service',53,'Settings of the panel itself. Use Save Cfg afterwards, or they are lost when the power goes off.',
 m('Aux Inputs',53,'Lets the sound of an AUX input through. Only with the optional connector module.',...[1,2].map(i=>c('Aux In '+i,53,'Lets the sound of this input through or blocks it.',['Enabled','Disabled'],undefined,{}))),
 c('Baud Rate',54,'Speed of the data link to the matrix.',['Auto Baud','9600 Baud','76.8 Baud']),
 x('Caller Vol.',77,'In the list of menus, but the manual does not explain it.','nodoc'),
 m('Dim',54,'Makes the speaker or headset softer while you talk.',{n:'Speaker',p:54,w:'How much softer the speaker gets while you talk.',v:'-8dB'},{n:'Headset',p:54,w:'How much softer the headset gets while you talk.',v:'0dB'}),
 c('Disply Dim',54,'Brightness of the displays. Scr Saver starts the screen saver at once.',['Displ Off','Dim','Normal','Bright','Maximum','Scr Saver'],'Normal'),
 m('DSP Func',55,'Sound processing. Only with the optional connector module.',
  m('Filtering',55,'Takes out a 9.6 kHz whistle that can come from the data line.',...S4.map(s=>c(s,55,'Filter for this source.',['None','Notch'],'None'))),
  m('Gating',55,'Closes a source while it is quiet, so you hear less background noise.',...S4.map(s=>c(s,56,'Gate for this source.',['Gating'],undefined,{m:1}))),
  m('Metering',56,'Uses the bars next to the volume knob as a level meter for about a minute.',...['Mic','Mtx','Aux1'].map(s=>x('Meter: '+s,56,'Shows the level of this source on the bars.','meter')),x('Meter Aux 2',56,'Shows the level of this source on the bars.','meter')),
  m('Mixing',57,'Chooses which sources go to the matrix, the speaker and each ear of the headset.',...['To Matrix','Speaker','Left Hdst','Right Hdst'].map((s,i)=>c(s,57,'Sources that go here.',['Mic','Matrix','Aux 1','Aux 2'],i?['Matrix']:['Mic'],{m:1})))),
 c('Hdst Sel',57,'Which headset connector is used: the one on the front, or the one on the optional connector module.',['Default','External'],'Default'),
 m('LCD Bright',58,'Backlight of the displays, from 5 to 100. All works for everything together and is the one to use normally.',
  {n:'All',p:58,w:'Backlight of all displays together.',v:'Value: X'},m('Main',58,'Backlight of the left display of the panel.',{n:'Left',p:58,w:'Backlight of the left display of the panel.',v:'Value: X'}),m('Exp1',58,'Backlight of the expansion panel.',...['Left','Right'].map(s=>({n:s,p:58,w:'Backlight of this display on the expansion panel.',v:'Value: X'})))),
 x('LCP-32',77,'In the list of menus, but the manual does not explain it.','nodoc'),
 m('Local GPIO',58,'Links the control inputs and outputs of the optional connector module to keys.',
  m('Input',58,'What happens when a switch on this input closes.',...[1,2,3,4].map(i=>m('GPI Inp #'+i,58,'',c('Not Asgnd',59,'This input does nothing.',['Not Asgnd']),t('Talk Key',58,'The input switches on the key you tap.','pick'),c('Group',59,'The input switches on a key group.',['Group 1','Group 2','Group 3','Group 4'])))),
  m('Output',59,'Which key switches this output on.',...[1,2,3,4].map(i=>t('GPI Out #'+i,59,'Tap a key to link it to this output, or to remove it.','pick')))),
 c('Matrix Out',59,'Normal sends your microphone to the matrix only while you talk. Hot Mic sends it all the time.',['Normal','Hot Mic'],'Normal'),
 c('Mic Select',60,'Hdst Only always uses the headset microphone, also while you listen on the speaker.',['Normal','Hdst Only'],'Normal'),
 m('Min Volume',60,'The softest the volume knob can go, from -24 to -60 dB or full mute.',...['Speaker','Headset'].map(s=>({n:s,p:60,w:'The softest level of the '+s.toLowerCase()+'.',v:'-24dB to -60dB or full mute'}))),
 x('Mod Assign',60,'Service only: needed after replacing a key and display module. It first shows Cancel?, and PGM then leaves it without changes.','Cancel?'),
 {n:'Outp Level',p:61,w:'Sound level from the panel to the matrix, from 0 to +8 dB.',v:'+8dB'},
 c('Preamp Out',61,'What comes out of the microphone output of the optional connector module: only while you talk, always, or never.',['Switched','Hot Mic','Disabled']),
 x('Reset Cfg',61,'Puts all your own settings back to the defaults and erases all stored telephone numbers.','reset'),
 m('RVON Setup',62,'Network addresses of the optional RVON card. Type each address on the keypad, with PGM for the dots.',...['IP Address','Netmask','Gateway'].map(s=>x(s,62,'Type the address on the keypad, with PGM for the dots.','nopic'))),
 x('Save Cfg',62,'Keeps the settings from Key Option and Service when the power goes off.','save'),
 m('Scr Saver',62,'When and how the displays go to rest.',c('Delay',62,'How long the panel waits.',['30 minutes',...[...Array(12)].map((_,i)=>(i+1)+' hour'+(i?'s':''))],'1 hour'),x('Display Off',62,'Switches the display off without a screen saver. Any key wakes it.','off'),x('Activate',62,'Starts the screen saver at once. Any key ends it.','off')),
 {n:'Sidetone',p:62,w:'How loud you hear your own voice in the headset. The most is 0 dB.',v:'0dB'},
 c('Snoop Tally',63,'A signal that somebody is listening to you. The manual says that it works only on panels of the KP-32 family.',['No Chime','Chime'],'No Chime'),
 x('Test Panel',63,'Tests keys, displays, lights and keypad.','test'),
 x('Tone Gen',63,'Sends a test tone of 500 Hz to the matrix. The microphone is off meanwhile.','tone'));
const rvon=x('RVON Conn.',53,'Chooses a network connection. Only there when the optional RVON card is installed.','nopic');
/* display requests: FUNC, DISPLAY and then the arrows, p. 39 */
const req=[['ID',39,'The port number of this panel.','id'],['LEV2',39,'The second talk assignment of each key.','empty'],['LSTN',39,'The listen assignment of each key.','empty'],['NAME',39,'Everyone who talks to this panel now.','list'],['TYPE',39,'The type of each talk assignment.','types'],['MTX',39,'The intercom system each key belongs to.','matrix'],['TONE',39,'Switches the test tone on.','tone'],['EPNL',39,'Which setup page is on which row of keys.','pages'],['GAIN',39,'Volume of one key. Tap a key up, then use the arrows.','gain'],['VRST',39,'Sets all key volumes back to 0 dB.','done'],['ASGN',39,'Assignments that are not on the keys at this moment.','list'],['TEST',39,'Tests keys and displays.','test'],['VXXX',39,'The firmware version.','ver']].map(([n,p,w,v])=>v=='gain'?t(n,p,w,'gain',{up:1}):x(n,p,w,v));
return {root:{n:'Menu',k:[disp,key,opt,rvon,svc]},req:{n:'Display requests',p:39,w:'',k:req},P6,LV}})();
/* list for the page: one tab per menu */
function KP8_TABS(){
 const sum=n=>n.c?n.c.map(o=>o+([].concat(n.d??[]).includes(o)?' (default)':'')).join(', '):n.k?n.k.map(q=>q.n).join(', '):n.list?n.list.map(l=>l[0]).join(', '):n.v&&!/X$|to/.test(n.v)&&n.n!='Sidetone'?'Default '+n.v:'';
 const walk=(n,path,out,seen)=>{const key=n.n+n.w;if(n.w&&!seen.has(key)){seen.add(key);out.push({n:n.n,at:path.length>2?path.slice(1,-1).join(' > '):'',what:n.w,opts:sum(n),p:n.p,go:path.join('|')})}(n.k||[]).forEach(q=>walk(q,[...path,q.n],out,seen));return out};
 return KP8M.root.k.map(n=>({n:n.n,what:n.k?n.w:'',p:n.p,items:n.k?n.k.flatMap((q,i)=>walk(q,[n.n,q.n],[],n.$||(n.$=new Set))):walk(n,[n.n],[],new Set)}))}
if(typeof module!='undefined')module.exports={KP8M,KP8_TABS};
