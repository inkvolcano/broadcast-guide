/* The PAP-5032 menu as one tree, shared by the page (setting list) and menu.html (working copy).
   Node: {n name, p manual page, w explanation, k children | c options | f scroll boxes | t tap-a-key text | x message, d default, ask: question first, need: only there under this condition} */
var PAP_MENU=(()=>{
const m=(n,p,w,...k)=>({n,p,w,k}),c=(n,p,w,o,d,e)=>({n,p,w,c:o,d:d??o[0],...e}),f=(n,p,w,...b)=>({n,p,w,f:b}),x=(n,p,w,s,e)=>({n,p,w,x:s,...e});
const DE=['Disabled','Enabled'],ON=['Always On','Disabled','Switched'],FR=['Front','Rear'],OM=['OMNEO 1','OMNEO 2'];
const db=(a,b,mute)=>{const o=[];for(let i=b;i>=a;i--)o.push((i>0?'+':'')+i+'dB');if(mute)o.push('Mute');return o},pc=(a,b)=>{const o=[];for(let i=b;i>=a;i-=5)o.push(i+'%');return o};
const lcr=g=>['Both','Left Chan','Right Chan'].map(g);
const band=(n,p)=>m(n,p,'',f('Frequencies',p,'The lowest and highest frequency that still pass. Everything outside is cut.',['Low Freq',['0Hz','15.6Hz','31.5Hz','50Hz'],'0Hz'],['High Freq',['22kHz','16kHz','8kHz','4kHz'],'22kHz']),c('Mode',p,'Switches this filter on.',DE));
const eq=(n,p)=>m(n,p,'',c('Mode',p,'Switches the tone setting on.',DE),c('Presets',80,'Default changes nothing. Hiss Reduction lowers 2 to 12.6 kHz by 6 dB. Rumble Reduction cuts below 50 Hz. Noise Reduction lowers 2 to 8 kHz by 6 dB and removes almost everything above.',['Default','Hiss Reduction','Noise Reduction','Rumble Reduction']));
const HOURS=['Disabled','30 min','1 hour',...[2,3,4,5,6,7,8,9,10,11,12].map(i=>i+' hours')];
const MIXH=['Aux 1','Aux 2','Front Hdst','OMNEO 1','OMNEO 2','Rear Hdst'],MIXS=['Aux 1','Aux 2','Front Hdst','Matrix In','OMNEO 1','OMNEO 2','Rear Hdst'];
const audio=m('Audio Options',78,'Speakers, headsets, inputs, levels and filters.',
 m('Advanced',79,'Processing and routing: filters, gates, level meters and mixing.',
  m('Filters',79,'Three kinds of filter on the audio.',
   m('Bandpass',79,'Lets only the range between a low and a high frequency through.',
    m('Inputs',79,'',...['Aux 1','Aux 2',...OM].map(n=>band(n,79))),
    m('Outputs',79,'',...['Front Hdst','Rear Hdst'].map(n=>m(n,79,'',...lcr(q=>band(q,79)))))),
   m('Equalization',80,'Ready-made tone settings, such as less hiss or less rumble.',m('Inputs',80,'',eq('Matrix In',80)),m('Outputs',81,'',eq('Front Spkr',81),eq('Rear Spkr',81))),
   f('Notch',81,'Cuts a narrow slice around 9.6 kHz from the matrix input. Useful when you hear the data signal of the panel in the audio because of cable routing.',['Notch Filter',['Disabled','Narrow','Default','Wide'],'Disabled'])),
  m('Gating',82,'Shuts a source off while it is quieter than the threshold, so background noise stays out. Also called VOX.',...['Aux 1','Aux 2','Matrix In',...OM].map(n=>f(n,82,'',['Threshold',['Disabled',...db(-17,18).reverse()],'Disabled']))),
  c('Metering',82,'Shows the level of one source in five frequency bands on the left side of the display. Only one source at a time.',['Aux 1','Aux 2','Matrix In','None',...OM],'None'),
  m('Mixing',83,'Sends extra sources to an output, for example Aux 1 to the front speaker. The matrix to speakers and headsets is set in the Speaker and Headset Spkr menus. Page 84 of the manual names four sources for the speakers, page 114 names seven.',
   ...['Front Hdst','Rear Hdst'].map(n=>m(n,84,'',...lcr(q=>c(q,84,'',MIXH,'',{many:1})))),
   ...['Front Spkr','Rear Spkr'].map(n=>c(n,84,'',MIXS,'',{many:1})),
   c('Line Out',83,'',['Aux 1','Aux 2','Matrix In','OMNEO 1','OMNEO 2'],'',{many:1})),
  c('Mix Mode',84,'Decides whether mixed-in aux sound follows the headset or speaker mode of the panel, or is always heard.',['Aux Mixes Switched','Mixes Always Active'])),
 c('Ganged Vols',85,'What happens when two linked volumes differ and one reaches its end stop. Disappearing lets the difference shrink. Fixed Offset stops both.',['Disappearing','Fixed Offset']),
 m('Headset Spkr',85,'When the headset earpieces work.',...FR.map(n=>m(n,86,'',
  c('Auto-Transfer',86,'Changes to headset mode by itself when you plug a headset in, and back when you pull it out.',DE,'Enabled'),
  m('Mode',86,'When this earpiece plays. Switched means the HDST SEL lever controls it.',...lcr(q=>c(q,86,'',ON))))),
  c('Volume Control',85,'Ganged turns the front and rear headset volume together. Individual keeps them apart.',['Ganged','Individual'],'Individual')),
 m('Inputs',87,'Shows or hides the volume control of an input on the panel. Hiding it keeps the level as set, so nobody can turn it by accident.',...['Aux 1','Aux 2','Matrix In','OMNEO 2'].map(n=>c(n,87,'',DE,'Enabled'))),
 c('Line Out',115,'Only in the quick reference of the manual, without an explanation.',DE,'Enabled'),
 m('Max Volume',87,'The loudest level a user can choose. Page 87 gives +10 dB as the default, page 115 gives +24 dB for headsets and +10 dB for speakers.',m('Headset',87,'',...FR.map(n=>f(n,87,'',['Max Volume',db(-48,24,1),'']))),m('Speaker',87,'',...FR.map(n=>f(n,87,'',['Max Volume',db(-48,10,1),'+10dB'])))),
 m('Min Volume',87,'The softest level a user can choose, so nobody can turn a source off by accident.',m('Headset',87,'',...FR.map(n=>f(n,87,'',['Min Volume',db(-48,24,1),'Mute']))),m('Speaker',87,'',...FR.map(n=>f(n,87,'',['Min Volume',db(-48,10,1),'Mute']))),...['Aux 1','Aux 2','Matrix In',...OM].map(n=>f(n,87,'',['Min Volume',db(-48,10,1),n=='Matrix In'?'-6dB':'Mute']))),
 f('Reference Level',88,'The reference level for sound coming from the matrix.',['Reference Level',db(0,8),'0dB']),
 m('Speaker',88,'When the front and rear speakers play. Switched means the HDST SEL lever controls them.',c('Front',88,'',ON,'Switched'),c('Rear',88,'',ON,'Disabled'),c('Volume Control',88,'Ganged turns the front and rear speaker volume together. Individual keeps them apart.',['Ganged','Individual'],'Individual')));
const show=m('Display',89,'Information about this panel.',x('MAC Address',89,'Hardware network address of the panel.','@mac'),x('Panel ID',89,'The number of the port the panel is connected to. With scrolling enabled in the system, the port name too.','@id'),x('Version',89,'Firmware version.','@version'));
const put=(l,p)=>l.map(n=>({n,p,w:'',t:'Tap Key',put:n}));
const PG=['N001','N002','N003','N004','N005','N006','N007','N008'],IF=['IF01','IF02','IF03','IF04','IF05','IF06','IF07','IF08'];
const assign=m('Key Assign',90,'Puts a program source or an IFB on a key. The panel must be connected to the intercom system.',
 {...m('PGM Source (P2P)',90,'A program source. It can only go on the left half of the panel, the Program Source side.',...put(PG,90)),as:1},
 {...m('IFB',90,'An IFB: a feed with interrupt to, for example, a presenter\'s earpiece. At first all IFBs are restricted. The system manager must tick them for scrolling in the AZedit program before they show here.',...put(IF,90)),as:1});
const E6=[1,2,3,4,5,6].map(i=>'EKP '+i);
const swap=n=>m(n,92,'',c('Cycle To',92,'Steps to the next or previous set of keys.',['Next','Previous'],''),c('Switch To',92,'Jumps to one set: MAIN is the real panel, EKP is a virtual one.',['MAIN',...E6],''),c('Toggle To',92,'Goes back and forth between MAIN and one virtual panel.',E6,''),x('Unassigned',92,'Removes the panel swap action from this trigger.','Unassigned'));
const options=m('Key Options',91,'What the keys may do.',
 c('Change PGM Input Gain',91,'Allows or blocks changing the input gain of program sources from the panel.',['Disable','Enable'],''),
 c('Change IFB Output Gain',91,'Allows or blocks changing the output gain of IFBs from the panel.',['Disable','Enable'],''),
 c('Listen Mode',91,'One Mode: only one listen key can be on. Many Mode: several can be on together.',['One Mode','Many Mode'],''),
 m('Panel Swap',91,'Virtual expansion panels: other sets of keys that take the place of the ones you see. Unlike a setup page, hidden keys can stay on. Control and Key States only work after you enable at least one virtual panel.',
  m('Control',91,'What triggers the change.',m('GPI Inputs',91,'',swap('Opto 1'),swap('Opto 2')),m('GPI Outputs',91,'',swap('Relay 1'),swap('Relay 2')),m('Keypad',91,'Page 91 names FWD, BACK and UPG1 to UPG7. The quick reference on page 117 names only UPG 1 and 2.',...['BACK','FWD','UPG 1','UPG 2'].map(swap))),
  c('Key States',92,'What happens to a listen key when its row goes out of view: switch off, or stay on.',['Force Off','Retain']),
  c('Virtual EKPs',92,'How many virtual panels there are.',['None','1 EKP',...[2,3,4,5,6].map(i=>i+' EKPs')],'')),
 m('Turn Off',93,'Switches all listen keys off in one go. You can store it on a UPG button.',x('All Keys',93,'Asks first, then switches off every listen key.','@off',{ask:'Turn Keys Off?'})));
const offers=m('OMNEO Offers',94,'Connects the panel to the intercom system over the network with OMNEO, the maker\'s audio-over-IP system. Only there with OMNEO firmware or an OEI-2 on the AIO port.',
 m('Keypanel',94,'How the panel reaches the matrix. OMNEO and AIO cannot be active together.',x('EPAP',94,'Lists the network connections on offer. EPAP is this panel over OMNEO.','@offers'),c('AIO',94,'The analogue connection through the FRAME connector.',DE,'Enabled')),
 m('Aux Input',94,'Uses a network channel as an extra sound input. OMNEO 1 only shows when the panel reaches the matrix through AIO.',...OM.map(n=>x(n,94,'','@offers'))));
const rvon=m('RVON Offers',95,'The matrix connection over RVON, the older network system. Only there with RVON firmware or an RVON-IO on the AIO port.',m('Keypanel',95,'',x('EPAP-R',95,'Lists the connections on offer. EPAP-R is this panel over RVON.','@offers')));
const save=x('Save Config',95,'Keeps your changes in Audio Options, Key Options and Service after the panel is switched off.','Configuration saved');
const RS={msg:{'Save and Restart':'@restart'}};
const ips=(p,l)=>l.map(([n,q,t])=>x(n,q,'Type a number, then SEL for the next part.',t||'000.000.000.000'));
const service=m('Service',96,'Panel settings: names, lighting, network, relays, screen saver, reset, test.',
 m('Alphas',96,'How many letters a key name shows. The panel restarts afterwards. The quick reference names 4 Chars as the default.',...['4 Chars','6 Chars','8 Chars','8 Chars (Unicode)'].map(n=>c(n,96,'',['Cancel','Save and Restart'],'',RS))),
 m('Display',96,'What the display shows besides the keys.',c('Menu Context',96,'Shows the path you took through the menu, above the options.',DE,'Enabled'),c('Show Volume',96,'Keeps the volume bar on screen all the time.',DE),c('KP32 Emulation',97,'Shows keys as green letters on black, like the older KP-32. Menus do not change.',DE)),
 m('Key View',97,'Extra information on each key. Not possible with 8-letter names.',c('Show Gain',97,'A small gain bar on each key: input gain for a program source, output gain for an IFB.',DE)),
 m('Keypad',98,'The lights of the keypad.',m('Backlight',98,'When the keypad lights up, in which colour and how bright.',
  m('Activation',98,'When the keypad lights up.',c('Activate',98,'Swallowed: the first press only wakes the keypad. Processed: the first press also counts.',['On Keypress (swallowed)','On Keypress (processed)']),x('Always',98,'Always lit as active.','Always'),x('Never',98,'Always lit as inactive.','Never')),
  m('Setup',98,'A brightness and colour for each state.',...[['Inactive','30%','Blue'],['Active','100%','Blue'],['Shift State','100%','White']].map(([n,b,q])=>f(n,98,'',['Brightness',pc(0,100),b],['Color',['Blue','White'],q]))))),
 m('LCD Backlight',100,'Brightness of the displays. Page 100 gives a range of 0 to 100%, the quick reference on page 119 gives 35 to 100%.',f('All Panels',100,'',['Brightness',pc(35,100),'65%']),m('Main Panel',100,'',...['Both','Left','Right'].map(n=>f(n,100,'',['Brightness',pc(35,100),'65%']))),...[1,2,3,4,5,6,7].map(i=>m('EKP '+i,100,'',...['Both','Left','Right'].map(n=>f(n,100,'',['Brightness',pc(35,100),'65%']))))),
 m('Local GPIO',100,'Lets a UPG button work a relay on the back.',m('GPIO Outputs',100,'The relay is on for as long as you hold the button, outside the menu.',...['Relay 1','Relay 2'].map(n=>c(n,100,'',['Not Assigned',...[1,2,3,4,5,6,7].map(i=>'UPG '+i)])))),
 m('OMNEO Setup',100,'The network name and addresses of the panel. It restarts five seconds after you leave the menu.',m('EPAP',101,'The network connection of the panel itself.',
  x('Device Name',101,'Up and down change a letter, left and right move, SHIFT inserts one. Press FWD to save. After a new name, other equipment must be told to connect to that name.','<device name>'),
  c('DHCP',101,'On: the network hands out the address. Off: you type it yourself.',DE),
  m('IP Parameters',101,'Can only be changed while DHCP is off.',...ips(0,[['IP Address',102],['Gateway',102],['Netmask',102],['DNS Server',103]]),x('Domain',103,'Up and down change a letter, left and right move. Press FWD to save.','<domain name>')))),
 c('Reset Cfg',103,'Puts almost all settings back to the factory values. The length of the names, the headset transfer state and the IP settings stay.',['Cancel','Do Reset'],'',{msg:{'Do Reset':'Configuration Reset'}}),
 m('RVON Setup',104,'The network addresses when the panel runs RVON firmware.',m('EPAP-R',104,'',...ips(0,[['IP Address',104],['Netmask',104],['Gateway',104]]))),
 m('Scrn Saver',105,'Dims the display or shows a moving text or picture when nobody uses the panel. Any key, button or knob ends it.',x('Activate',105,'Starts the screen saver now.','@saver'),m('Delay',105,'How long the panel waits.',f('Display Dim',105,'',['Delay Time',HOURS,'1 hour']),f('Activation',105,'',['Delay Time',HOURS,'1 hour'])),f('Display Dim',106,'How bright the display is while dimmed, as part of the normal brightness.',['Brightness',pc(0,100),'25%']),m('Mode',106,'What the screen saver shows. The factory setting is a scrolling text.',c('Bitmap',106,'',['Bounce','Scroll'],'Scroll'),x('Display Off',106,'Turns the display off.','Display Off'),c('Text',106,'',['Bounce','Scroll'],'Scroll'))),
 x('Test Panel',107,'Checks every key, button and knob. All displays show %, and each thing you press is named on the display. CLR ends it.','@test'));
const info=m('INFO',43,'A short menu with the facts you need most. Press SHIFT, then 5.',x('Panel ID',43,'The number and name of the port the panel is connected to.','@id'),x('Setup Pages',43,'Shows which setup page each row of keys has. You cannot change it here.','@pages'),x('MAC Address',43,'Hardware network address.','@mac'),x('Test Panel',43,'Starts the key test.','@test'),x('Version',43,'Firmware version.','@version'));
return {root:m('Main Menu',77,'The top of the menu. The left and right arrows move, SEL opens.',audio,show,assign,options,offers,rvon,save,service),info,PG,IF}})();
/* Setting list for the page: every entry with an explanation, with the path to open it in the working copy. */
function PAP_TABS(){
 const sum=n=>n.c?n.c.map(o=>o+(o==n.d?' (default)':'')).join(', '):n.f?n.f.map(([l,v,d])=>v.length>14?`${l}: ${v.at(-1)=='Mute'?v.at(-2):v[0]} to ${v.at(-1)=='Mute'?v[0]+', or Mute':v.at(-1)}${d?` (default ${d})`:''}`:`${l}: ${v.map(o=>o+(o==d?' (default)':'')).join(', ')}`).join('. '):n.k?n.k.map(q=>q.n).join(', '):'';
 const walk=(n,path,out,seen)=>{const key=n.n+n.w;if(n.w&&!seen.has(key)){seen.add(key);out.push({n:n.n,at:path.length>1?path.slice(0,-1).join(' > '):'',what:n.w,opts:n.as?'':sum(n),p:n.p,go:path.join('|')})}(n.as?[]:n.k||[]).forEach(q=>walk(q,[...path,q.n],out,seen));return out};
 const tab=n=>{const s=new Set,o=n.k?n.k.flatMap(q=>walk(q,[n.n,q.n],[],s)):walk(n,[n.n],[],s);return {n:n.n,what:n.k?n.w:'',p:n.p,items:o}};
 return [...PAP_MENU.root.k.map(tab),tab(PAP_MENU.info)]}
if(typeof module!='undefined')module.exports={PAP_MENU,PAP_TABS};
