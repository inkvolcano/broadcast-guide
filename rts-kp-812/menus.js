/* The menu of the KP-812, KP-612 and KP-412 as one tree, shared by the page (setting list) and menu.html (working copy).
   KPM('8' or '6', extras) gives the tree for one manual: KP-812 p. 40 to 57 and 62, KP-612/KP-412 p. 42 to 63 and 68 to 72.
   Node: {n name as in the manual, p page, w explanation, k children | c options, d default, m more than one at a time | tap: what a key tap does | x text or view | v value in words} */
function KPM(ver,o={}){
const S=ver!='8',m=(n,p,w,...k)=>({n,p,w,k:k.flat().filter(Boolean)}),c=(n,p,w,c,d,e)=>({n,p,w,c,d,...e}),x=(n,p,w,x,e)=>({n,p,w,x,...e}),t=(n,p,w,tap,e)=>({n,p,w,tap,...e}),P=(a,b)=>S?b:a,N=(a,b)=>S?b:a;
const LV=[['Talk Lvl 1','Sets the talk side of the key and leaves its listen side as it is.'],['Listen','Sets the listen side and leaves the talk side as it is.'],['Talk + AF','Talk with auto follow: listen uses the same destination as talk, and you switch the two separately.'],['Talk + AL','Talk with auto listen: listen comes on together with talk.'],['Talk + AM','Talk with auto mute: listen goes off while you talk.'],['Talk + AR','Talk with auto reciprocal: listen is always on, talk is yours to switch.'],['Talk + AT','Talk with auto table: for an IFB key, listen uses the listen source of that IFB. For other keys it works like auto follow.'],['Talk Lvl 2','Adds a second destination. If the key has no level 1 yet, it goes to level 1.']];
const as=(n,p,w)=>({n,p,w,list:LV,names:n=='Pt-to-Pt'}),AZ=' Hidden until they are allowed in the AZedit program: the window then says Not Avail.';
const disp=m('Display',P(40,42),'Shows how the panel is set up.',
 x(N('Assign Type','Asgn Type'),P(40,42),'Shows on every key what its first talk assignment is: P-P point-to-point, PL party line, IFB, SPCL special list, RLY relay, ISO camera ISO, UPL resource, AC all call.','types'),
 x('Chans ON',P(40,42),'Lists every intercom port that is talking to this panel now. Use it to find an open microphone. Turn the knob to go through the names, then use the call waiting button to ask that person to switch off.','list'),
 S&&x('Exclusive',42,'Lights the key that has the exclusive option. There can be only one.','excl'),
 {n:'Key Groups',p:P(40,42),w:'Shows a key group. The master key lights red and the keys that follow it light green.',grp:1},
 x('Key List',P(40,43),'Shows the assignments on the other pages, which are not on the keys at this moment, so you can still reach them.','list'),
 x('Level 2',P(40,43),'Shows the second talk assignment of every key.','empty'),
 !S&&x('Listen',40,'Shows the listen assignment of every key.','empty'),
 x('Matrix',P(41,43),'Shows which intercom system each key belongs to. Without trunking this is always LOCL, for local.','matrix'),
 x('Panel ID',P(41,43),'Shows the port number, worked out from the data group and the address of the panel. With a wrong address, a wrong number shows.','id'),
 S&&x('Solo',43,'Lights the key that has the solo option. There can be only one.','solo'),
 x('Version',P(41,43),'Shows the firmware version. New firmware goes in through AZedit.','ver'));
const key=m('Key Assign',P(41,44),'Puts people, party lines and functions on the keys.',
 as('Pt-to-Pt',P(43,45),'Another intercom port, such as another panel.'),
 as('Party Line',P(43,45),'A party line. If everyone on it normally talks and listens, Talk + AL is a good choice.'),
 as('IFB',P(43,45),'An IFB: a line to presenters or reporters that cuts into their program sound.'+AZ),
 as('Spcl List',P(43,45),'A special list: a group of destinations that you call at once. Someone has to fill the list in AZedit first.'),
 as('Sys Relay',P(43,45),'A relay or control output of the intercom system.'),
 as('Camera ISO',P(43,46),'A private line to one camera.'+AZ),
 !S&&as('Groups',42,'A group.'),
 as('UPL Resrc',P(42,46),'Switches on a UPL resource.'+(S?AZ:'')),
 S&&as('IFB SL',46,'An IFB special list.'+AZ),
 c('Quick Assign',P(43,46),'Chooses what a quick assignment puts on a key.',['Party Line','Point-to-Point','Group','Special List']),
 x('Reset Vols',P(44,46),'Sets the listen levels of all point-to-point and party line keys back to normal. The window shows Done.','done'));
const dial={n:'Autodial',p:P(44,47),w:'Stores a telephone number. Type it, tap the knob, choose a place and tap again. * 9 9 puts in a pause.'+(S?' There are 10 places.':''),dial:1};
const opt=m('Key Option',P(44,47),'Extra behaviour for single keys. Run Save Cfg afterwards to keep it.',
 S?t('Btn Lock',47,'Locks a key on or off. A key with solo or a key group cannot be locked: the window then shows SOLO ERR or GRP ERR.','lock'):t('Button Lock',62,'In the list of menus, but this manual does not explain it. The manual of the KP-612 does: it locks a key on or off.','lock'),
 t('Chime',P(44,48),'Adds a sound of about five seconds when a call comes in on that key.','chime'),
 S?t('Clear Options',48,'Takes all options off a key. Keys with an option light red.','clear'):x('Clear Options',62,'In the list of menus, but the manual does not explain it.','nodoc'),
 t(N('Exclusive','Exclusiv'),P(47,49),'While this key is on, all others are off, and they stay off afterwards. There can be only one.','excl'),
 m(N('Key Groups','Key Group'),P(45,49),'One master key that switches on a group of other keys. There are four groups.',[1,2,3,4].map(i=>t('Group '+i,P(45,49),'Choose the master key first, then the keys that follow it. A tap on the knob skips the master, for a group that a control input switches on.','group',{g:i}))),
 S?t('Latching',50,'Decides per key whether a tap keeps it on. Keys that can stay on light green.','latch'):t('Latching',33,'Decides per key whether a tap keeps it on.','latch'),
 t('Solo',P(46,50),'While this key is on, all others are off. They come back when you switch it off. There can be only one.','solo'));
const pg=[2,3,4].map(i=>c('Page '+i,P(62,61),'Whether page '+i+' shows when you go through the pages.',['Ok','Skip'],'Ok'));
const svc=m('Service',P(47,51),'Set-up of the panel. Run Save Cfg afterwards, or the changes are lost when the power goes off.',
 m('Aux Inputs',P(47,51),'Which extra sources the Volume knob can change.',c('Intercom',P(47,51),'Whether the knob can change the sound from the matrix.',['Enabled','Disabled'],'Enabled'),c('Aux In',P(47,51),'Whether the knob can change the AUX IN sound.',['Enabled','Disabled']),S&&c('Timeout',70,'When the knob goes back to the speaker or headset by itself.',['30 seconds','None'])),
 c('Baud Rate',P(48,52),'Speed of the data line to the matrix.',['Auto Baud','9600 Baud','76.8K Baud']),
 S?c('Caller Vol',52,'With this on you can change the level of a caller. You have five seconds to turn the knob.',['Adj Disabled','Adj Enabled']):c('Caller Vol',62,'In the list of menus, but this manual does not explain it.',['Adj Disab','Adj Enab']),
 !S&&c('CWW Mode',62,'How many keys are call waiting windows: none, key 12, or keys 11 and 12. See page 14 for the three choices.',['No CWW','1 CWW','2 CWW']),
 m('Dim',P(48,52),'Makes the sound at this panel softer while you talk.',{n:'Speaker',p:P(48,52),w:'How much softer the speaker gets.'+(S?' From 0 to -20 dB.':''),v:'-8dB'},{n:'Headset',p:P(48,52),w:'How much softer the headset gets.'+(S?' From 0 to -20 dB.':''),v:'0dB'}),
 m(N('DSP Func','DSP Function'),P(49,53),'Sound processing.',
  m(N('Filtering','Filters'),P(49,53),'Takes out a 9.6 kHz whistle that can come from the data line.',['Mic','Matrix','Aux'].map(s=>c(s,P(49,53),'Filter for this source.',['None','Notch'],'None'))),
  m('Gating',P(49,53),'Closes a source while it is quiet, so you hear less background noise.',['Mic','Matrix','Aux'].map(s=>c(s,P(49,53),'Gate for this source.',['Gating'],undefined,{m:1}))),
  m('Metering',P(50,54),'Uses the light ring of the Volume knob as a level meter for about a minute.',[['Meter: Mic','microphone'],['Meter: Mtx','matrix'],['Meter: Aux1','AUX IN']].map(([a,b])=>x(a,P(50,54),'Shows the level of the '+b+' sound.','meter'))),
  m('Mixing',P(50,54),'Sends the AUX IN sound to the matrix, the speaker, or both.',c('Aux In',P(50,54),'Where the AUX IN sound goes.',['To Matrix','To Speaker'],undefined,{m:1}))),
 (o.hand||o.all)&&(S?m('Handset',55,'Only on the model with a handset.',c('Hold',55,'What happens to keys that are on when you hang up. On: they wait and light amber. Off: they switch off.',['Off','On']),c('Mode',55,'None: no handset. Normal: talk works when the handset is lifted. PTT: the handset has its own talk button.',['None','Normal','PTT']),c('Speaker Mute',55,'Normal switches the speaker off while the handset is lifted. No Mute leaves it on.',['Normal','No Mute'],'Normal'))
  :m('Handset',50,'Set to None when there is no handset.',c('Mode',50,'How the handset works. The manual gives the names, not what each one does.',['None','Auto','Auto PTT','Manual','Manual PTT']),c('Speaker Mute',50,'Normal or No Mute.',['Normal','No Mute']))),
 m('LCD Bright',P(48,56),'Brightness of the displays.'+N(' The text says 0 to 100, the menu list 5 to 100.',' From 5 to 100.'),{n:'All',p:P(48,56),w:'Brightness of all displays together.',v:' '},[1,2,3].map(i=>({n:'Module '+i,p:P(48,56),w:'Brightness of one display module. More numbers are for expansion panels.',v:' '}))),
 !S&&x('LCP-32',62,'In the list of menus, but the manual does not explain it.','nodoc'),
 m(N('LCP-16','LCP 16'),P(51,57),'Which keys an LCP-16 level panel controls.',c('1-16',P(51,57),'Yes: the first LCP-16 controls these keys. Skip: it goes on to the next row.',['Yes','Skip'],'Yes'),c('17-32',P(51,57),'Yes: the next LCP-16 controls these keys. Skip: it goes on to the next row.',['Yes','Skip'],'Yes')),
 m('Local GPIO',P(51,57),'Links the control inputs and outputs on the back of the rack models to keys.',
  m('Input',P(51,57),'What happens when a switch on this input closes.',[1,2,3,4].map(i=>m(N('GPI Inp #','GPI Opto ')+i,P(51,57),'',c('Not Asgnd',P(52,58),'This input does nothing.',['Not Asgnd']),t('Talk Key',P(51,57),'The input switches on the key you tap.','pick'),c('Group',P(52,58),'The input switches on a key group.',['Group 1','Group 2','Group 3','Group 4'])))),
  m('Output',P(52,58),'Which key switches this output on.',N(['GPI Out #1','GPI Out #2','GPI Out #3','GPI Out #4'],['Relays 1A, 1B','Relays 2A, 2B','OC Output 1, 3','OC Output 2, 4']).map(n=>t(n,P(52,58),'Tap a key to link it to this output, or to remove it.','pick')))),
 c('Matrix Out',P(53,59),'Normal sends your microphone to the matrix only while you talk. Hot Mic sends it all the time.',['Normal','Hot Mic'],'Normal'),
 S?c('Mic Select',59,'Which microphone the panel uses.',['Normal','External'],'Normal'):c('Mic Select',53,'Normal uses the panel microphone. The other choice always uses the headset microphone, also while you listen on the speaker. The text calls it Hdst Only, the menu list Extern.',['Normal','Extern'],'Normal'),
 m('Min Volume',P(53,59),'The softest the Volume knob can go, from -1 to -60 dB or full mute.',['Speaker','Headset'].map(s=>({n:s,p:P(53,59),w:'The softest level of the '+s.toLowerCase()+'.',v:S?'-30dB':'-1dB to -60dB or full mute'}))),
 !S&&{n:'Speaker',p:54,w:'Volume of the speaker, from 0 to -60 dB or full mute.',v:'-30dB'},
 x('Mod Assign',P(54,60),'Service only: needed after replacing a key and display module. A tap on the knob leaves it without changes.','mod'),
 {n:'Outp Level',p:P(55,61),w:'Sound level from the panel to the matrix, from 0 to +8 dBu.',v:P('0 dBu','8 dB')},
 m('Page Skip',P(62,61),'Leaves out pages, so that Page Up and Page Down pass over them.',pg),
 c('Preamp Out',P(56,61),'What comes out of MIC OUT: your voice while you talk, always, only while you do not talk, or nothing.',['Switched','Hot Mic','Inverted','Disabled']),
 c('Reset Cfg',P(56,62),'Do Reset puts all your own settings back to the defaults and erases all stored telephone numbers.',['Cancel','Do Reset'],'Cancel',{act:'reset'}),
 S&&m('RVON Setup',62,'Network addresses. Only with an RVON card in the panel.',['IP Address','Netmask','Gateway'].map(s=>x(s,62,'Type the address on the number keys and tap the knob.','nopic'))),
 x('Save Cfg',P(56,62),'Keeps the settings from Key Option and Service when the power goes off.','save'),
 c(N('Set Address','Set Addr'),P(35,62),'The number of this panel within its group of eight ports. Needed at installation, after a reset, and after a move to another port.',[1,2,3,4,5,6,7,8].map(i=>N('Address ','Addr: ')+i)),
 x('Sidetone',P(57,63),'Not available yet, says the manual. Planned for later firmware.','nodoc'),
 c('Tally Duration',P(57,63),'How long a key flashes when someone calls. Only when DIP switch 4 is open.',['5 sec','10 sec','15 sec']),
 x('Test Panel',P(57,63),'Tests keys, lights and displays.','test'),
 c('Tone Gen',P(57,63),'Sends a test tone of 500 Hz to the matrix. The microphone is off meanwhile.',['Tone Off','Tone On'],'Tone Off'));
const rv=S&&x('RVON Conn.',51,'Chooses a network connection. Only there when an RVON card is installed.','nopic');
return {n:'Menus',k:[disp,key,m(N('Menu','Menus'),P(44,47),'Telephone numbers, key options and the set-up of the panel.',dial,opt,rv,svc)],LV}}
/* list for the page */
function KPM_TABS(ver,o){
 const root=KPM(ver,o),sum=n=>n.c?n.c.map(o=>o+(n.d===o?' (default)':'')).join(', '):n.k?n.k.map(q=>q.n).join(', '):n.list?n.list.map(l=>l[0]).join(', '):n.v&&/^[-0-9 dBu]+$/.test(n.v)&&n.v.trim()?'Default '+n.v:'',seen=new Set;
 const walk=(n,path)=>{const out=[],key=n.n+n.w;if(n.w&&!seen.has(key)){seen.add(key);out.push({n:n.n,at:path.length>2?path.slice(1,-1).join(' > '):'',what:n.w,opts:sum(n),p:n.p,go:path.join('|')})}(n.k||[]).forEach(q=>out.push(...walk(q,[...path,q.n])));return out};
 const M=root.k[2],tab=(n,path)=>({n:n.n,what:n.w,p:n.p,items:(n.k||[]).flatMap(q=>walk(q,[...path,q.n]))}),KO=M.k.find(q=>q.n=='Key Option'),AD=walk(M.k[0],[M.n,'Autodial']),SV=M.k.find(q=>q.n=='Service');
 return [tab(root.k[0],['Display']),tab(root.k[1],['Key Assign']),{n:KO.n,what:KO.w,p:KO.p,items:[...AD,...tab(KO,[M.n,'Key Option']).items,...M.k.filter(q=>q.n=='RVON Conn.').flatMap(q=>walk(q,[M.n,q.n]))]},tab(SV,[M.n,'Service'])]}
if(typeof module!='undefined')module.exports={KPM,KPM_TABS};
