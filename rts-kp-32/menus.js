/* Menu of the RTS KP-32 as one tree, for the page and for menu.html. User manual F.01U.193.253 Rev. 16, printed p. 35 to 54. Printed page + 12 = page of the PDF.
   Node: n name, p page, w what it does; k children | o options + d default, ar arrow marks the choice | r [min,max,step,start,unit,low name] | v view | t tap a key | e number | a action.
   opt.g connector module, opt.r network card */
function K32M(opt={g:1}){
const I=(n,p,w,x)=>({n,p,w,...x}),S=' Run Save Cfg to keep it.',seq=(n,a,f)=>Array.from({length:n},(_,i)=>f(i+a)),src=['Microphone','Matrix','Aux 1','Aux 2'];
const LV=[['Talk Lvl 1','Talk only. Leaves listen as it is.'],['Listen','Listen only. Leaves talk as it is.'],['Talk + AF','Talk, with a listen side that follows the same name. You switch both by hand.'],['Talk + AL','Listen comes on together with talk.'],['Talk + AM','Listen goes off while you talk.'],['Talk + AR','Listen is always on.'],['Talk Lvl 2','A second destination on the same key.']];
const as=(n,w,nm)=>I(n,n=='Pt-to-Pt'||n=='Party Line'||n=='IFB'||n=='Spcl List'||n=='Sys Relay'||n=='Camera ISO'||n=='UPL Resrc'?39:40,w+' Choose a name, then how the key uses it, then tap the key.',{list:nm,lv:LV});
const disp=I('Display',36,'Shows how the keys are set. Changes nothing.',{k:[
 I('Asgn Type',36,'Shows the kind of each talk key: P-P port, PL party line, IFB, SPCL special list, RLY relay, ISO camera ISO, UPL, AC all-call.',{v:'type'}),
 I('Chans On',36,'Lists everyone who is talking to this panel now. Use it to find a talk key that was left on. The call waiting key talks to the name you see.',{v:'chans'}),
 I('Key Groups',36,'Shows a group: the master key in red, the others in green.',{k:seq(4,1,i=>I('Group '+i,36,'The master key lights red, the keys that go with it light green.',{v:'grp'+i}))}),
 I('Key List',36,'Lists the names on the setup pages that you do not see now.',{v:'list'}),
 I('Level 2',36,'Shows the second talk assignment of each key.',{v:'lev2'}),
 I('Listen',36,'Shows the listen assignment of each key.',{v:'listen'}),
 I('Matrix',36,'Shows to which intercom system each key belongs. Without linked systems this is always LOCL, for local.',{v:'matrix'}),
 I('Panel ID',37,'Shows the port number that the panel works out from its address switch. With a wrong address you see a wrong number.',{v:'id'}),
 I('Version',37,'Shows the firmware version.',{v:'ver'})]});
const asg=I('Key Assign',37,'Puts someone or something on a key. The intercom system keeps these changes, so you do not need Save Cfg. When systems are linked, the menu starts with Matrix, to choose the other system.',{k:[
 as('Pt-to-Pt','A key to one other port, such as another panel.','pp'),as('Party Line','A key to a party line. It works once the system administrator has put members on that line.','pl'),as('IFB','A key to an IFB. Shows Not Avail until the administrator allows it in AZedit.','no'),as('Spcl List','A key to a list of ports.','sl'),as('Sys Relay','A key that switches a relay or a contact of the intercom system.','rl'),as('Camera ISO','A key to one camera. Shows Not Avail until the administrator allows it in AZedit.','no'),as('UPL Resrc','A key for a UPL resource. Shows Not Avail until the administrator allows it in AZedit.','no'),as('IFSL','A key to an IFB special list. Shows Not Avail until the administrator allows it in AZedit.','no'),
 I('Auto Func',40,'Puts an automatic function on a key. Tap up for the listen functions, tap down for All Call and Dim.',{k:[['AutoFollow','The listen side follows what is on talk.','AF'],['Auto Listn','Listen comes on when you talk.','AL'],['Auto Mute','Listen goes off when you talk.','AM'],['Auto Recip','Listen is always on.','AR'],['All Call','Switches on all keys to the left, up to the next all-call key.','AC'],['Dim','Makes others in the same dim table softer while you talk. Goes on talk level 2.','DIM']].map(([n,w,f])=>I(n,40,w,{t:'af',f}))}),
 I('Key Gain',40,'Sets how loud you hear one key. Tap up on the key, then change the level with the arrows. For ports and party lines with a listen assignment.',{t:'gain'}),
 I('Reset Vols',41,'Sets the level of all keys back to the normal level.',{a:'vrst'}),
 I('Setup Page',41,'Puts another set of names on a row. Choose a page, then tap any key in the row.',{k:[...seq(4,1,i=>I('Page '+i,41,'Setup page '+i+'. Tap any key in the row that must show it. A page can be in one row only.',{t:'page',f:i})),I('Clear Page',41,'Takes the page off a row.',{t:'page',f:0})]})]});
const optn=I('Key Option',42,'How the keys behave. These settings are lost when the power goes off, unless you run Save Cfg.',{k:[
 I('Auto Dial',42,'Stores ten phone numbers in the panel. Type the number, press FWD, not PGM, choose A-Dial #1 to #10 and press PGM.'+S,{t:'adial'}),
 I('Chime',42,'A tone of about five seconds when a call comes in on this key. Chosen keys light red. Tap again to take it off.'+S,{t:'chime'}),
 I('Key Groups',42,'One master key that switches on several keys. Tap the master key, then the others.'+S,{k:seq(4,1,i=>I('Group '+i,42,'First tap the master key. Both lights turn red. Then tap the other keys. Their lights turn green.'+S,{t:'grp',f:i}))}),
 I('Solo',43,'One key that switches all others off while it is on. They come back afterwards.'+S,{t:'solo'})]});
const svc=I('Service',44,'Sound, displays and setup of the panel.'+S+' With linked systems there is also an item Intercom.',{k:[
 opt.g&&I('Aux Inputs',44,'Switches the two sound inputs of the connector module on or off. Where the sound goes is set under DSP Func, Mixing.'+S,{k:['Aux In 1','Aux In 2'].map(n=>I(n,44,'Switches this input on or off.',{o:['Enabled','Disabled'],ar:1}))}),
 I('Baud Rate',44,'Speed of the data line to the intercom system.'+S,{o:['Auto Baud','9600 Baud','76.8 Baud'],d:0}),
 I('Caller Vol.',45,'Whether you can change the volume of a caller.'+S,{o:['Disable Adj','Enable Adj'],d:0,ar:1}),
 I('Dim',45,'How much softer the speaker or headset gets while a talk key is on. Helps against feedback.'+S,{k:[I('Speaker',45,'Starts at -8 dB. The manual gives no lowest value.',{r:[-30,0,1,-8,'dB']}),I('Headset',45,'Starts at 0 dB, which is no change. The manual gives no lowest value.',{r:[-30,0,1,0,'dB']})]}),
 I('Disply Dim',45,'Brightness of the displays. Less light makes them last longer.'+S,{o:['Disply Off','Dim','Norm','Minimum','Maximum'],d:2,ow:['Switches the displays off. A call or any control switches them on again.','For a dark room. Uses less power.','The normal setting.','For bright surroundings.','Only for very bright light, such as outdoors. Uses the most power and wears the display.']}),
 opt.g&&I('DSP Func',46,'Filter, noise gate, level meter and mixing.'+S,{k:[
  I('Filtering',46,'Takes out a tone of 9.6 kHz, for when you hear the data line in the sound.'+S,{k:src.map(n=>I(n,46,'None or a notch filter for this source.',{o:['None','Notch'],d:0,ar:1}))}),
  I('Gating',46,'Closes a source while it is softer than a threshold, against background noise.'+S,{k:src.map(n=>I(n,46,'PGM switches the gate on. The arrow shows that it is on. The manual shows only the text Gating.',{multi:['Gating']}))}),
  I('Metering',47,'Makes the Vol. bar a level meter for about one minute.',{o:['Meter: Mic','Meter: Mtx','Meter: Aux 1','Meter: Aux 2'],d:0,meter:1}),
  I('Mixing',48,'Which sources go to which output. An arrow means that the source goes there. Normally the microphone goes to the matrix, and the matrix to the speaker and both ears.'+S,{k:['To Matrix','Speaker','Left Hdst','Right Hdst'].map((n,i)=>I(n,48,'PGM switches a source on or off for this output.',{multi:['Mic','Matrix','Aux 1','Aux 2'],on:[i?'Matrix':'Mic']}))})]}),
 I('Hdst Sel',48,'Default: the headset socket on the front. External: the one on the connector module.'+S,{o:['Default','External'],d:0,ar:1}),
 opt.g&&I('LCP-32',49,'Which rows of keys a level control panel works on. Yes or Skip for each row of 16.'+S,{rows:['1-16','17-32','33-48','49-64']}),
 opt.g&&I('Local GPIO',49,'Links the contacts on the back to keys.'+S,{k:[
  I('Input',49,'What each of the four inputs does.',{k:seq(4,1,i=>I('GPI Inp #'+i,49,'What a contact on input '+i+' switches on.',{k:[I('Not Asgnd',50,'The input does nothing.',{a:'gpn'}),I('Talk Key',49,'Then tap the key that must go on.',{t:'gpi'}),I('Group',50,'Switches on a key group.',{o:['Group 1','Group 2','Group 3','Group 4'],ar:1})]}))}),
  I('Output',50,'Which key switches each output.',{k:seq(4,1,i=>I('GPI Out #'+i,50,'Tap the key that must switch this output. Its lights turn red. Tap again to take it off.',{t:'gpo'}))})]}),
 I('Matrix Out',51,'Normal: your microphone goes to the system while a talk key is on. Hot Mic: always.'+S,{o:['Normal','Hot Mic'],d:0}),
 I('Mic Select',51,'Hdst Only uses the headset microphone even while you listen on the speaker.'+S,{o:['Normal','Hdst Only'],d:0}),
 I('Min Volume',51,'The softest that the Vol. knob can go.'+S,{k:['Speaker','Headset'].map(n=>I(n,51,'From -24 dB down to -60 dB, or full Mute.',{r:[-61,-24,1,-60,'dB','Mute']}))}),
 I('Mod Assign',52,'Only after a repair, when a key module was replaced: gives each half of the panel its number.',{t:'mod'}),
 I('Outp Level',52,'Sound level to the intercom system, 0 to +8 dB.'+S,{r:[0,8,1,8,'dB']}),
 opt.g&&I('Preamp Out',53,'What comes out of MIC OUT. Switched: only while you talk. Hot Mic: always. Disabled: nothing.'+S,{o:['Switched','Hot Mic','Disabled'],d:0}),
 I('Reset Cfg',53,'Sets everything back to the factory settings and erases the stored phone numbers.',{a:'reset'}),
 opt.r&&I('RVON Setup',53,'Network address of the RVON-1 card. Type each number and use PGM for the dot.'+S,{k:['IP Address','Netmask','Gateway'].map(n=>I(n,53,'Type the four numbers. PGM is the dot, and after the last number it stores.',{e:'ip'}))}),
 I('Save Cfg',53,'Keeps your settings from Key Option and Service when the power goes off.',{a:'save'}),
 I('Scr Saver',54,'Switches the display off or shows moving text after some time.',{k:[I('Delay',54,'How long the panel waits.',{o:['30 min',...seq(12,1,i=>i+' hour'+(i>1?'s':''))],d:1}),I('Display Off',54,'Switches the display off instead of showing the screen saver. Any key switches it on.',{a:'doff'}),I('Activate',54,'Starts the screen saver now. Any key stops it.',{a:'saver'})]}),
 I('Sidetone',54,'How loud you hear your own voice in the headset. At most 0 dB.'+S,{r:[-25,0,1,0,'dB']}),
 I('Snoop Tally',54,'Shows when someone listens to you, with or without a tone. Works only with Hot Mic.'+S,{o:['No Chime','Chime'],d:0,ar:1}),
 I('Test Panel',54,'Checks all keys, lights, displays and keypad buttons.',{t:'test'}),
 I('Tone Gen',54,'Switches a 500 Hz test tone on or off. The microphone is off meanwhile.',{a:'tone'})].filter(Boolean)});
const rv=opt.r&&I('RVON Conn.',44,'Chooses the network connection of the panel. Only there with an RVON-1 card and when the network offers a connection.'+S,{list:'rv'});
return {n:'',k:[disp,asg,optn,rv,svc].filter(Boolean),LV}}
function K32M_TABS(){const t=K32M({g:1,r:1}),op=c=>c.o?c.o.join(', '):c.r?(c.r[5]?c.r[5]+', ':'')+(c.r[0]+(c.r[5]?1:0))+' to '+(c.r[1]>0?'+':'')+c.r[1]+' '+c.r[4]:c.multi?c.multi.join(', '):'';
 return t.k.map(m=>({n:m.n,what:m.w,p:m.p,items:m.k?m.k.flatMap(c=>[{n:c.n,what:c.w,opts:c.k?c.k.map(x=>x.n).filter(n=>!/ #?[234]$/.test(n)).join(', '):op(c),at:'MENU > '+m.n,p:c.p,go:m.n+'|'+c.n},...(m.n=='Service'&&/^(DSP Func|Scr Saver|Dim|Local GPIO)$/.test(c.n)?c.k.map(e=>({n:e.n,what:e.w,opts:e.k?e.k.map(x=>x.n).join(', '):op(e),at:'MENU > '+m.n+' > '+c.n,p:e.p,go:[m.n,c.n,e.n].join('|')})):[])]):[{n:m.n,what:m.w,at:'MENU',p:m.p,go:m.n}]}))}
if(typeof module!='undefined')module.exports={K32M,K32M_TABS};
