/* Menus of the RTS PAP-32 (manual 9350-7704-000 Rev G, printed p. 9 and 10) and PAM-32 (user guide F.01U.193.282 Rev. 06, printed p. 15 to 24). Printed page + 4 = page of the PDF, for both.
   Node: n name, p page, w what it does; k children | o options + d default, ar arrow marks the choice | r [min,max,step,start,unit,low name] | multi, on | rows | e number | v view | t tap a key | a action. */
const I32=(n,p,w,x)=>({n,p,w,...x}),SEQ32=(n,a,f)=>Array.from({length:n},(_,i)=>f(i+a));
function PAPM(){const I=I32;return {n:'',k:[
 I('Display',9,'Shows how the panel is set.',{k:[
  I('Item #s',9,'Shows the numbers in place of the names: N and a number for a source, IF and a number for an IFB. After 15 seconds, or with CLR, the names come back.',{v:'num'}),
  I('Panel ID',9,'Shows the address of the panel, 1 to 15.',{v:'id'}),
  I('Setup Pages',10,'Shows which page of names is on which side of the PAP-32 (MN) and of each EPAP-32 (X1 to X3).',{v:'pages'}),
  I('Version',10,'Shows the firmware version.',{v:'ver'})]}),
 I('Service',10,'Setup of the panel. There is no save item, because every change is kept by itself.',{k:[
  I('Display Dim',10,'Sets the brightness of the displays. The manual does not name the steps.',{v:'dim'}),
  I('Mod Assign',10,'Sets the module numbers of expansion panels.',{v:'mod'}),
  I('Reset Cfg.',10,'Clears all sources and IFBs from all keys.',{a:'reset'}),
  I('Test Panel',10,'Test mode for the keys, lights, keypad and displays.',{t:'test'})]})]}}
function PAMM(){const I=I32,S=' Run Save Cfg to keep it.',src=['Mic','Matrix','Aux 1','Aux 2'];return {n:'',k:[
 I('Display',15,'Shows how the keys are set. Changes nothing.',{k:[
  I('Asgn Type',15,'Shows the kind of each key: PP port, PL party line, IFB, IFB SL, SL special list, GPI Out, ISO, UPL.',{v:'type'}),
  I('Chans On',15,'Lists every port that is talking to this panel now. Use it to find a microphone that was left on.',{v:'chans'}),
  I('Matrix',16,'Shows to which intercom system each key belongs. Without linked systems this is always LOCL, for local.',{v:'matrix'}),
  I('Panel ID',16,'Shows the port number that the panel works out from its address switch. With a wrong address you see a wrong number.',{v:'id'}),
  I('Version',16,'Shows the firmware version.',{v:'ver'})]}),
 I('Key Assign',16,'Puts a source on a key, sets its level and changes setup pages. The intercom system keeps these changes, so you do not need Save Cfg. With linked systems the menu starts with Matrix, to choose the other system.',{k:[
  I('Pt-to-Pt',17,'Puts an intercom port on a key, to listen to it. Choose the name, press PGM and tap the key.',{names:1}),
  I('Key Gain',17,'Sets how loud you hear one key. Tap the key, then change the level with the arrows. CLR ends it.',{t:'gain'}),
  I('Reset Vols',17,'Sets the level of all keys back to the normal level.',{a:'vrst'}),
  I('Setup Page',18,'Puts another set of names on a row. Choose a page, press PGM and tap any key in the row.',{k:[...SEQ32(4,1,i=>I('Page '+i,18,'Setup page '+i+'. Tap any key in the row that must show it.',{t:'page',f:i})),I('Clear Page',18,'Takes the page off a row.',{t:'page',f:0})]})]}),
 I('Service',18,'Sound, displays and setup of the panel.'+S,{k:[
  I('Aux Inputs',18,'Chooses which levels VOL SEL offers. Where the sound goes is set under DSP Func, Mixing.'+S,{k:['Aux In 1','Aux In 2','Intercom'].map(n=>I(n,18,'With Enabled the VOL SEL button offers this level.',{o:['Enabled','Disabled'],ar:1}))}),
  I('DIM',19,'How much softer the speaker or headset gets while a listen key is on.'+S,{k:[I('Speaker',19,'Starts at -8 dB. The manual gives no lowest value.',{r:[-30,0,1,-8,'dB']}),I('Headset',19,'Starts at 0 dB, which is no change. The manual gives no lowest value.',{r:[-30,0,1,0,'dB']})]}),
  I('Baud Rate',19,'Speed of the data line to the intercom system. Auto Baud finds it by itself.'+S,{o:['Auto Baud','9600 Baud','76.8 K Baud'],d:0}),
  I('DSP Func',19,'Filtering, gating, level meter and mixing.',{k:[
   I('Filtering',19,'The user guide names this item but does not explain it.',{v:'no'}),I('Gating',19,'The user guide names this item but does not explain it.',{v:'no'}),
   I('Metering',19,'Makes the Vol. bar a level meter for about one minute.',{o:['Meter: Mic','Meter: Mtx','Meter: Aux 1','Meter: Aux 2'],d:0,meter:1}),
   I('Mixing',20,'Which sources go to which output. An arrow means that the source goes there. Normally the microphone goes to the matrix, and the matrix to the speaker and both ears.'+S,{k:['To Matrix','Speaker','Left Hdst','Right Hdst'].map((n,i)=>I(n,20,'PGM switches a source on or off for this output.',{multi:src,on:[i?'Matrix':'Mic']}))})]}),
  I('LCP-32',20,'Which rows of keys a level control panel works on. PGM changes Yes to Skip. Keys 1 to 16 are the bottom row, 17 to 32 the top row.'+S,{rows:['1-16','17-32']}),
  I('Min Volume',21,'The softest that the Vol. knob can go.'+S,{k:['Speaker','Headset'].map(n=>I(n,21,'From -24 dB down to -60 dB, or full Mute.',{r:[-61,-24,1,-60,'dB','Mute']}))}),
  I('Mod Assign',21,'Only after a repair, when a key module was replaced.',{t:'mod'}),
  I('Outp Level',22,'Sound level to the intercom system, 0 to +8 dB. The heading in the user guide calls it Ref Level.'+S,{r:[0,8,1,8,'dB']}),
  I('Reset Cfg',22,'Sets everything back to the factory settings.',{a:'reset'}),
  I('RVON Setup',22,'Network address of an RVON-1 card, from firmware 1.0.0. Type a number and press PGM for the next one.',{k:['IP Address','Netmask','Gateway'].map(n=>I(n,n=='IP Address'?22:23,'Type the four numbers. PGM goes on to the next number.',{e:'ip'}))}),
  I('Save Cfg',23,'Keeps your settings when the power goes off.',{a:'save'}),
  I('Scr Saver',24,'Switches the display off or shows a moving picture when nobody uses the panel.',{k:[I('Delay',24,'How long the panel waits.',{o:['30 min','1 hr','2 hr','4 hr','6 hr','8 hr','10 hr','12 hr'],d:0}),I('DSP OFF',24,'Switches the display off. Any key switches it on.',{a:'doff'}),I('Activate',24,'Starts the screen saver now. Any key stops it.',{a:'saver'})]}),
  I('Test Panel',24,'Checks all keys, lights, displays and keypad buttons. CLR ends it.',{t:'test'})]})]}}
function M32_TABS(root){const op=c=>c.o?c.o.join(', '):c.r?(c.r[5]?c.r[5]+', ':'')+(c.r[0]+(c.r[5]?1:0))+' to '+(c.r[1]>0?'+':'')+c.r[1]+' '+c.r[4]:c.multi?c.multi.join(', '):'';
 return root.k.map(m=>({n:m.n,what:m.w,p:m.p,items:m.k.flatMap(c=>[{n:c.n,what:c.w,opts:c.k?c.k.map(x=>x.n).join(', '):op(c),at:'MENU > '+m.n,p:c.p,go:m.n+'|'+c.n},...(/^(DSP Func|Scr Saver|DIM)$/.test(c.n)?c.k.map(e=>({n:e.n,what:e.w,opts:e.k?e.k.map(x=>x.n).join(', '):op(e),at:'MENU > '+m.n+' > '+c.n,p:e.p,go:[m.n,c.n,e.n].join('|')})):[])])}))}
if(typeof module!='undefined')module.exports={PAPM,PAMM,M32_TABS};
