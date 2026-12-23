/* RCP panels: what the buttons can do and the DashBoard pages. Used by the setting list (device.js) and the working copy (menu.html).
   p = pages of the RCP-ME User Guide, q = pages of the RCP-QE18 and RCP-QE36 User Guide (PDF page = printed page). Only p: RCP-ME only. Only q: RCP-QE only.
   I(name, value, what, p, q, more). value: [..] choice, 'chk' check box, 'text', 'num', 'info' read-only, 'act' button, 'fn' something you can give a button.
   d = default that the manual gives. id = page in menu.html. */
const RCM=(()=>{
const I=(n,v,what,p,q,o={})=>({n,v,what,p:p?[].concat(p):null,q:q?[].concat(q):null,...o}),ULT='Only with an Ultrix router or an Ultricore Central Controller.',NAV='Goes to another menu, a page with its own set of button functions.';
return [
{id:'fn',n:'Button functions',p:[31,33,51,53],q:[33,51,96,98],what:'What you can give a button. You do that in DashBoard: click the button on the drawn panel, choose a function, and send the configuration.',items:[
 I('Destination','fn','Chooses where the signal goes. Pressing it does not switch anything yet: the panel shows which source that destination has now.',[15,32],[33,35],{k:'output dest'}),
 I('Source','fn','Sends this input to the chosen destination. Without a TAKE button the switch happens at once.',[33,34],[33,35],{k:'input src'}),
 I('Crosspoint','fn','A destination, a source and a breakaway in one button. The button shows X-PNT in DashBoard.',[33,34,35],[33,34,36],{k:'x-pnt one press switch'}),
 I('Take','fn','Holds a switch back until you press TAKE. The source button and TAKE flash until then, and the source name changes to "Take ?" and back.',[35,52,54],[35,51,52],{k:'confirm execute'}),
 I('Protect','fn','Blocks the current destination, so that others cannot switch it. Hold it for 3 seconds to lock the whole panel.',[51,53,69],[51,69,71],{k:'prot lock destination'}),
 I('Chop','fn','Switches back and forth between the last two sources of a destination. Press once for slow (1700 ms), twice for fast (400 ms).',[36,51],[36,51],{k:'toggle compare sources'}),
 I('Panel Lock','fn','Locks all buttons against unwanted presses. Only this button and PROTECT still work.',[51,56,69],[52,70,71],{k:'lock keys'}),
 I('Breakaway Step','fn','Goes to the next breakaway in the list. Hold it to see which levels are in it, as eight hexadecimal characters.',[39,41,51],[42,44],{k:'brk step'}),
 I('Breakaway','fn','Chooses a group of levels for the next switches, such as only video or only audio.',[37,39,41],[41,42,43],{k:'video audio separate'}),
 I('Level','fn','Chooses one router level. You can press more than one level button before a switch.',[37,40,41],[42,43],{k:'video audio separate'}),
 I('Level Mask','fn','Lets you pick the levels on the panel itself. On the RCP-ME: press briefly to turn it on or off, hold for about 1 second to choose the levels.',[42,43],null,{k:'levels edit'}),
 I('Level Mask','fn','Lets you pick the levels on the panel itself. Hold the button to choose the levels. The LCD buttons then show the names and numbers of the levels.',null,[45,46,97],{k:'levels edit'}),
 I('Macro','fn','Plays a list of recorded button presses. Up to 40 macros, with up to 112 presses each.',[57,59],[55,57],{k:'record sequence'}),
 I('Salvo','fn','Plays a list of switches that is stored in the router. '+ULT,[61],[59],{k:'many switches at once'}),
 I('Menu Link','fn',NAV+' You choose which one.',[46,47],[48,49],{k:'page'}),
 I('Menu Navigate: Home','fn','Returns to menu number 1.',[47],[49,98],{k:'page back'}),
 I('Menu Navigate: Next Menu','fn','Goes to the next menu that is held in the buffer. The table in the RCP-QE guide says it differently: the next menu in the list.',[47],[49,98],{k:'page'}),
 I('Menu Navigate: Previous Menu','fn','Goes back to the menu you used before.',[47],[49,98],{k:'page back'}),
 I('Menu Navigate: Up Menu','fn','Goes up a menu, in the order of the Menu Details tab.',[47],[49,98],{k:'page'}),
 I('Menu Navigate: Down Menu','fn','Goes down a menu, in the order of the Menu Details tab.',[47],[49,98],{k:'page'}),
 I('Menu Navigate: XPoint Layer','fn','No function on the RCP-ME. It only shows XPT DISP on the screen.',[47],null),
 I('Menu Navigate: XPoint Layer','fn','Lets the crosspoint buttons show their breakaway, their destination or their source, one after the other.',null,[33,49]),
 I('Shift','fn','Gives a source or destination button a second and a third assignment. In DashBoard you set this with the State options Shift 1 and Shift 2.',[52,55],null,{k:'src sh1 dst sh2'}),
 I('Deassign','fn','Disconnects a machine control port, or frees a shared resource that is no longer needed.',[29,51],[51,74,75],{k:'de-asn park tie line'}),
 I('MC Key','fn','Turns two-way switching for machine control on or off.',[51,53],[51,74],{k:'machine control rs-422'}),
 I('Category Mode','fn','Lets you build up a name in steps, such as CG, then TX, then 2. '+ULT,[63,64],[61,97],{k:'cat mode search source'}),
 I('Menu Display','fn','The button shows the current output, the current input or the current breakaway. The list calls it Menu Display, the text calls it Display.',null,[86,98],{k:'status'}),
 I('Clear Key','fn','Takes the function away. The button then does nothing.',[56],[53,98],{k:'un-asn unassign empty'})]},
{id:'conn',n:'Connection Editor',p:[87,88,89],q:[91,92,93],what:'Name, network address and the router that the panel talks to. Double-click the second line under the panel in the DashBoard tree.',items:[
 I('Serial Num','info','Serial number from the factory.',87,91),
 I('Version','info','Firmware version of the panel.',87,91,{k:'firmware'}),
 I('Hardware Rev','info','Hardware version.',87,91,{pic:'1'}),
 I('MAC Address','info','Network hardware address.',88,92),
 I('Details','text','Your own note, such as where the panel is. 16 characters at most.',88,91,{k:'location'}),
 I('Name','text','Name of the panel, 16 characters at most. DashBoard shows it in the tree.',88,92,{k:'rename'}),
 I('Group','text','Group for sorting your devices, 10 characters at most. Empty by default.',88,92),
 I('IP Address','text','Address of the panel. A wrong value is ignored without a message, so press Refresh to check it.',[26,88],[26,92],{d:'192.168.20.130',k:'network'}),
 I('Netmask','text','Network mask of the panel.',[26,88],[26,92],{d:'255.255.255.0'}),
 I('Gateway','text','Gateway of the panel.',[26,88],[26,92],{d:'192.168.20.1'}),
 I('TCP Port','num','Port for DashBoard and switching. Your programs must use the same number.',88,[20,92],{d:'5000'}),
 I('Servers: IP Address','text','Address of the Ultrix router, Ultricore Central Controller, NK-NET or NK-IPS. Fill in up to four; the panel uses one at a time.',[27,89],[27,92],{k:'router connect backup'}),
 I('Servers: Connected','info','Ticked: the panel is connected to this one.',89,93),
 I('Number of connected Clients','info','How many programs are connected to the panel.',89,93)]},
{id:'panel',n:'Panel Config: panel',p:[90,91],q:[94,95,99],what:'The top of the Panel Config page: a drawing of the panel on which you give each button its function.',items:[
 I('Address','num','T-BUS address, 1 to 255. Every device needs its own, except panels that are linked.',90,94,{k:'t-bus'}),
 I('Hide Panel','act','Hides the drawing.',91,95),
 I('Button','act','The arrows go to the previous or next button. You can also pick one from the list.',91,95),
 I('Menu','act','Chooses which menu you are editing.',91,95),
 I('Copy From...','act','Copies the buttons of another menu.',91,95),
 I('Panel Preview Mode','info','Shows the normal menu pages or the category buttons.',91,null,{pic:'Standard'}),
 I('Auto-Advance','chk','Selects the next button after each choice.',91,99),
 I('Maintain Selection','chk','Stays on the same button while Auto-Advance is on.',91,99),
 I('Quick Find','text','Type a name to find it in the list.',91,99,{k:'search'}),
 I('Default Color','fnc','Only for the eight function buttons: color when the button is not in use.',null,95,{k:'button color light'}),
 I('Selected Color','fnc','Only for the eight function buttons: color when the button is in use.',null,95,{k:'button color light'})]},
{id:'cfg',n:'Configuration',p:[91,92,93,94],q:[99,100,101,102],what:'Breakaways, locks, protects and the general behavior of the panel.',items:[
 I('Panel Link Address','num','Links up to 10 panels into one large panel. Linked panels share the Address and each have their own Panel Link Address, 1 to 254. 0 means not linked.',[73,92],[77,100],{d:'0',k:'link combine panels'}),
 I('Breakaways: Name','text','Name of a group of levels, 8 characters at most. The first one, Tied, is the default.',[38,92],[39,100],{k:'levels group'}),
 I('Breakaways: level mask','mask','Click a number to put that level in the group or take it out. Dark means in. You can drag over several.',[37,38,92],[39,100],{k:'levels 1 to 32'}),
 I('Clear','act','Takes all levels out of the group.',92,100),
 I('Set','act','Puts all levels in the group.',92,100),
 I('Cutbus Mode',['Off','Normal','Multi'],'Makes a panel that only switches one or a few fixed outputs. Normal: one or two outputs, one per row. Multi: with crosspoint buttons.',[77,93],null,{k:'fixed output'}),
 I('Permanent Category Mode','chk','The panel always stays in Category Index mode. Menus and other button functions are not available then.',[64,93],null),
 I('Cutbus Dest 1','num','Output for the top row in Normal cutbus mode.',[77,93],null),
 I('Cutbus Dest 2','num','Output for the bottom row. Use the same number as Dest 1 if you want one output.',[77,93],null),
 I('On Brightness','num','Brightness of a button that is selected, 1 to 8.',93,null,{r:[1,8],k:'light dim buttons'}),
 I('Off Brightness','num','Brightness of a button that is not selected, 0 to 8. 0 is off.',93,null,{r:[0,8],k:'light dim buttons'}),
 I('Breakaway Reset','chk','Goes back to the default breakaway after each switch.',[38,93],[41,100]),
 I('Breakaway Warning Mode',['Current','Default'],'Compares the levels with the current breakaway or with the default one, and warns when they differ.',[38,93],[43,101]),
 I('Panel Locked','chk','Locks the buttons of the panel.',[68,93],[70,101],{k:'lock'}),
 I('Machine Control Enabled','chk','Switches RS-422 control both ways.',[71,93],[73,101]),
 I('Machine Control Level','num','Router level of the machine control router.',[71,94],[73,101]),
 I('Virtual Routing Enabled','chk','Must be on with an Ultrix router or an Ultricore. It is then selected by itself.',[29,94],[29,101]),
 I('Comms Retry Delay Factor','num','Milliseconds before the panel asks again. Advice: 50 or more on your own network, 100 on a shared network, 250 over a distance.',[34,94],null,{k:'slow switch'}),
 I('Comms Retry Delay Factor','num','Milliseconds before the panel asks again. 50 ms is the recommended default.',null,[34,101],{k:'slow switch',d:'50'}),
 I('Protect Mode',['Block Other Panels','Block All Panels'],'Block Other Panels: only this panel can still switch a protected destination. Block All Panels: nobody can, not even this panel.',[54,68,94],[70,101],{k:'lock destination'}),
 I('Clear Protect(s)','chk','Removes all protects that this panel holds.',[70,94],[72,101]),
 I('Return to Home Menu','chk','Sends the panel to its first menu. Handy when it is stuck.',[47,94],[49,101],{k:'stuck menu'}),
 I('Load Factory Defaults','chk','Puts back the factory button layout. The network settings stay as they are.',[81,94],[101],{k:'reset'}),
 I('Category Mode',['Category/Index (Classic)','Group','Legacy'],'How you search by category. Legacy is for older routers.',null,[61,101]),
 I('Show Uncategorized Items in Group Mode','chk','Also shows sources and destinations that are not in a group.',null,[61,62]),
 I('Behavior After Category Action',['Exit Category Mode','Remain in Category Mode'],'What happens after you choose something in Category Mode.',null,102,{pic:'Exit Category Mode'}),
 I('Category Color Mode',['Override Display Options','Use Display Options'],'Use the fixed category colors or your own colors.',null,102,{pic:'Override Display Options'}),
 I('Category Level Behavior',['Set Level','Toggle Level'],'Choose one level at a time, or several.',null,102,{pic:'Set Level'}),
 I('Alarms: Protect','info','Green: No Protect. Yellow: Protect(s), at least one destination is protected.',94,102)]},
{id:'menus',n:'Menu Details',p:[94,95],q:[102,103],what:'Number, name and order of the menus, and what happens after you press a button in each one.',items:[
 I('Number of menus','num','How many menus the panel has, 250 at most. Click Update after a change.',[45,95],[47,103]),
 I('Menu Name','text','Name of the menu, 8 characters at most.',[46,95],[47,103]),
 I('Fallback Mode',['Fallback Off','First Menu','Previous Menu','Specified Menu'],'Where the panel goes after a button press: it stays, or goes to the first, the previous or a chosen menu.',[46,95],[47,48,103],{k:'return automatically'}),
 I('Fallback Menu','num','Number of the menu for Specified Menu.',[46,95],[48,103]),
 I('Menu Color','color','Color of the button that opens this menu.',null,103)]},
{id:'out',n:'Output Assigns and Input Assigns',p:[31,96],q:[104],what:'Names of the outputs (destinations) and inputs (sources). With an Ultrix router or an Ultricore the names come from there, and a change here is overwritten.',items:[
 I('Number of outputs/inputs','num','In steps of 8.',[31,96],104),
 I('Copy to Input/Output Assigns','act','Copies the number and the names to the other tab.',[31,96],104),
 I('Import Global Labels','act','Fetches names from a file that DashBoard keeps.',96,104),
 I('Output/Input Range','act','Which block of 120 you see.',96,104),
 I('Label','text','Name of this output or input. The RCP-QE guide allows 32 characters.',[31,96],104,{k:'rename source destination'})]},
{id:'disp',n:'Display Options',q:[86,104,105],what:'Color of the LCD buttons for each kind of function.',items:[
 I('Default Color','color','Color when the button is not selected.',null,[86,105],{k:'button color'}),
 I('Invert Default','chk','Shows colored text on a dark button when it is not selected.',null,[86,105]),
 I('Selected Color','color','Color when the button is selected.',null,[86,105],{k:'button color'}),
 I('Invert Selected','chk','Shows colored text on a dark button when it is selected.',null,[86,105])]},
{id:'mname',n:'Macro Names',q:[105,106],what:'Names of the macros, for this panel only.',items:[I('Macro name','text','Click the name, type a new one and press Enter.',null,[57,106])]},
{id:'mev',n:'Macro Events',p:[58,97],q:[56,106],what:'Builds a macro on the computer, step by step.',items:[
 I('Num. Rows','num','Number of steps in the macro. Click Update after a change.',[58,97],[56,106]),
 I('Function',['Switch','Macro','Protect'],'Switch: make a switch. Macro: play another macro. Protect: protect a destination or release it.',[58,97],[56,106]),
 I('Output','num','Number of the destination. For Macro this is the number of the macro.',[58,97],[56,106]),
 I('Input','num','Number of the source. For Protect: 0 releases, 1 protects.',[58,97],[56,106]),
 I('Level Mask','mask','Levels for this step. No effect for Macro and Protect.',[59,97],[57,106])]},
{id:'salvo',n:'Salvo Names',p:[97,98],q:[107],what:'Lists the salvos of the router. '+ULT,items:[
 I('Name','info','Name of the salvo in the router database.',98,107),
 I('Enabled','info','Named in the RCP-ME guide, but not in use.',98,null)]},
{id:'lev',n:'Level Names',p:[98],q:[107,108],what:'Lists the levels of the router and turns them on or off for this panel.',items:[
 I('Name','info','Name of the level in the router database.',98,108),
 I('Enabled','chk','Shows this level in category mode, or hides it.',98,108)]},
{id:'acc',n:'Dest and Source Label Access',p:[98,99],q:[108,109],what:'Decides which destinations and sources this panel may use.',items:[
 I('Enabled','chk','Allows this name. If it is off, the RCP-ME shows "NoAcc" when you press the button.',[98,99],null,{k:'deny block access'}),
 I('Enabled','chk','Allows this name.',null,109,{k:'deny block access'}),
 I('Filter','text','Shows only names with this text.',null,109,{k:'search'}),
 I('Clear','act','Takes the tick away for the names you selected.',null,109),
 I('Set','act','Ticks the names you selected.',null,109)]},
{id:'bar',n:'Bottom toolbar and sending',p:[80,99,100],q:[109,110],what:'Nothing changes on the panel until you send the configuration.',items:[
 I('Refresh','act','Goes back to the settings that were last sent to the panel.',99,109,{k:'undo'}),
 I('Send Firmware','act','Updates the software of the panel. Use the button in the Connection Editor. The picture of the Panel Config page shows it greyed out.',[85,99],[89,109],{k:'update upgrade'}),
 I('Send Configuration','act','Opens a window in which you choose what to send, and to which panel.',[80,99],[109],{k:'save upload apply'}),
 I('Reboot','act','Restarts the panel. The settings stay.',[30,99],[29,109],{k:'restart reset'}),
 I('Close','act','Closes the page.',99,109),
 I('Select Pages','chk','Selects all pages in the Send Configuration window.',99,110),
 I('SmartPaste','info','Selected by itself when you send to another panel of the same type. Then only the panel settings go across, not the panel details.',100,110)]}
]})();
/* Examples that the manuals show picture by picture. ME: k = names on the 40 buttons, steps = [text, button to press, lit buttons, screen line 1, line 2, flashing].
   QE: steps = [text, button to press, buttons]. A button is name + kind: g green, i green text on dark, r red, o orange, d darker green. */
const RCX=(()=>{
const top=(a,b)=>{const o=Array(40).fill('');a.forEach((t,i)=>o[i]=t);(b||[]).forEach((t,i)=>o[20+i]=t);return o},n10=['1','2','3','4','5','6','7','8','9','10'];
const mn=top(['HD','VTR\nIN','CAM','CG\nRX','SAT','VTR\nOUT','EDIT','CG\nTX','','SHIFT','','LVL\nA1','','BWAY\nA1','','HOME','CLR','PROT','MC\nKEY','TAKE'],[...n10,'','LVL\nA2','','BWAY\nA2','','LEVEL','BRKY','LOCK','','CHOP']);
const sh=p=>top([...n10.slice(0,8).map(i=>p+' '+i),'SRC\nSH 1','SRC\nSH 2']);
const lv=i=>'LEVEL\n'+i,lm=top(['EXIT','FOL-\nLOW','','','',...Array.from({length:15},(_,i)=>lv(i+1))],Array.from({length:17},(_,i)=>lv(i+16)));
const ct=top(['EXIT','SRC','DEST','LVL','TAKE\n/SEL','CAM','CG','EDIT','SAT','VTR','1','2','3','4','5','A','B','C','D','E'],['RX','TX']);
const S='  SRC: ',T='  DST: ',G=s=>s.split(' ').map(a=>{const [t,k]=a.split('/');return [t.replace(/_/g,'\n').replace(/~/g,' '),k||'g']});
return [
{m:'me',n:'Make a switch with TAKE',p:[34,35],k:top(['HD1','HD2','HD3','HD4','VTR1','VTR2','VTR3','VTR4','','TAKE'],['SAT1','SAT2','SAT3','EDIT\n1','EDIT\n2','EDIT\n3']),s:[
 ['Press the destination, here EDIT 3.',25,[],S,T],
 ['The panel shows which source EDIT 3 has now. Press the source, here HD1.',0,[25],S+'Server 1',T+'EDIT 3'],
 ['HD1 and TAKE flash. The name of the source changes to "Take ?" and back. Press TAKE.',9,[25],S+'Take ?',T+'EDIT 3',[0,9]],
 ['Done. The signal of HD1 now goes to EDIT 3.',null,[0,25],S+'HD 1',T+'EDIT 3']]},
{m:'me',n:'Find buttons through menus',p:[45,48],k:mn,note:'The manual shows no screen in this example.',s:[
 ['Here the top row chooses a menu, and the numbers below it change with that menu. You want HD 1 on VTR 3. Press VTR OUT, a menu with destinations.',5,[]],
 ['Press 3. In this menu that is destination VTR 3.',22,[5]],
 ['Press HD, a menu with sources.',0,[5,22]],
 ['Press 1. In this menu that is source HD 1.',20,[0]],
 ['Done.',null,[0,20]]]},
{m:'me',n:'Use a shift button',p:[55,56],k:sh('HD'),note:'The manual shows no screen in this example. Its last picture has SRC SH 1 lit where the text means SRC SH 2.',s:[
 ['Each source button has three sources here: HD, VTR and SAT. You want VTR 2. Press SRC SH 1.',8,[]],
 ['The buttons now stand for VTR 1 to 8. Press the second button.',1,[8],0,0,0,sh('VTR')],
 ['VTR 2 is chosen. For SAT 3, press SRC SH 2.',9,[1,8],0,0,0,sh('VTR')],
 ['The buttons now stand for SAT 1 to 8. Press the third button.',2,[9],0,0,0,sh('SAT')],
 ['SAT 3 is chosen.',null,[2,9],0,0,0,sh('SAT')]]},
{m:'me',n:'Choose levels on the panel',p:[42,43],k:lm,note:'This is Level Mask mode. It needs firmware 1.48 or higher.',s:[
 ['You held LEVEL MASK for about 1 second. Each button is now a level. Press LEVEL 1.',5,[0],S+'Input2',T+'Dest4'],
 ['The screen briefly shows ADD: and the name of the level. Press LEVEL 2.',6,[0,5],S+'Input2',T+'Dest4'],
 ['Both levels are in. Press EXIT.',0,[0,5,6],S+'Input2',T+'Dest4'],
 ['You are back in your menu. LEVEL MASK stays lit: the next switch only changes these levels.',null,[],S+'Input2',T+'Dest4',0,top([])]]},
{m:'me',n:'Search by category',p:[63,64,65,66],k:ct,note:'This is Category Index mode. It needs firmware 1.48 or higher and an Ultricore with version 2.0 or higher.',s:[
 ['Only the lit buttons lead somewhere. Press DEST to choose a destination.',2,[0,1,5,6,9],S+'Input2',T+'Dest4'],
 ['The categories with destinations are lit. Press EDIT.',7,[0,2,6,7,8,9],S+'Input2',T+'Dest4'],
 ['EDIT has the endings A to E. Press C.',17,[0,2,7,15,16,17,18,19],S+'Input2',T+'Dest4'],
 ['Press TAKE/SEL to confirm.',4,[0,2,7,15,16,17,18,19],S+'Input2',T+'Dest4'],
 ['The destination is EDIT C. Now press SRC to choose a source.',1,[0,4],S+'Input2',T+'EDIT C'],
 ['The categories with sources are lit. Press CG.',6,[0,1,5,6,9],S+'Input2',T+'EDIT C'],
 ['CG_ on the screen means that an ending is still missing. Press TX.',21,[0,1,5,6,9],S+'CG_',T+'EDIT C'],
 ['Now it says CG TX_. The endings that fit are lit; the manual gives no picture of this step. Press 2.',11,[0,1],S+'CG TX_',T+'EDIT C'],
 ['TAKE/SEL flashes. Press it to confirm CG TX 2.',4,[0],S+'CG TX 2',T+'EDIT C',[4]],
 ['Done.',null,[0],S+'CG TX 2',T+'EDIT C']]},
{m:'qe',n:'Search by group',p:[62,63],note:'This is Group Category mode. It needs an Ultrix router or an Ultricore Central Controller.',s:[
 ['The first two buttons show the current destination and source. You want SRC 5 on DEST 12. Press DEST.',3,G('DEST_4 SRC_5 SRC DEST LEVEL GROUP_1 GROUP_2')],
 ['DEST is now dark, which means that you are choosing a destination. The manual opens a group here. Press the sub group.',8,G('DEST_4 SRC_5 SRC DEST/i LEVEL DEST_1/d DEST_2/d DEST_3/d sub_group')],
 ['Press DEST 12.',7,G('DEST_4 SRC_5 SRC DEST/i LEVEL DEST_10/d DEST_11/d DEST_12/d')],
 ['DEST 12 is the destination now, and it has SRC 1. The panel already waits for a source. Press GROUP 2.',6,G('DEST_12 SRC_1 SRC/i DEST LEVEL GROUP_1 GROUP_2')],
 ['Sources are red. Press SRC 5.',7,G('DEST_12 SRC_1 SRC/i DEST LEVEL SRC_3/r SRC_4/r SRC_5/r')],
 ['Done. The second button shows SRC 5, and SRC 5 is orange.',null,G('DEST_12 SRC_5 SRC/i DEST LEVEL SRC_3/r SRC_4/r SRC_5/o')]]},
{m:'qe',n:'Search by category',p:[64,65,66],note:'This is Category/Index mode. It needs an Ultrix router or an Ultricore Central Controller. The manual does not show the panel right after SELECT and after the last press.',s:[
 ['The panel shows the categories with destinations. You want EDIT C. Press EDIT.',7,G('EDIT_A VTR~2 SRC DEST/i LEVEL CAM CG EDIT VTR')],
 ['EDIT has the endings A to E. Press C.',8,G('EDIT_A VTR~2 SRC DEST/i LEVEL SEL-_ECT A B C D E')],
 ['Press SELECT to confirm.',5,G('EDIT_A VTR~2 SRC DEST/i LEVEL SEL-_ECT A B C D E')],
 ['Now the source, CG TX 2. Press SRC.',2,G('EDIT_A VTR~2 SRC DEST LEVEL')],
 ['The panel shows the categories with sources. Press CG.',6,G('EDIT_C CAM_4 SRC/i DEST LEVEL CAM CG EDIT VTR')],
 ['Press TX.',6,G('EDIT_C CAM_4 SRC/i DEST LEVEL CG__ TX')],
 ['Press 2.',7,G('EDIT_C CAM_4 SRC/i DEST LEVEL CG_TX__ 1 2 A')],
 ['That was the last press in the example: the source is CG TX 2.',null,G('EDIT_C CAM_4 SRC/i DEST LEVEL CG_TX__ 1 2 A')]]},
{m:'qe',n:'Choose levels on the panel',p:[45,46],note:'This is Level Mask mode. The manual draws only the left part of the panel.',s:[
 ['You are in Level Mask mode. Each button is a level: bright means in, dark means out. Here A1 and A2 are in. Press MENU.',0,G('MENU FOL-_LOW SDI_1/i A1_2 A2_3 A3_4/i A4_5/i')],
 ['From here you go on to SRC or DEST, choose a breakaway, or undo your changes. BACK< closes this menu. Press BACK<.',0,G('BACK< SRC DEST Bway_Selct Cancl_&Exit')],
 ['Press FOLLOW to choose all levels at once, or press single levels.',null,G('MENU FOL-_LOW SDI_1/i A1_2 A2_3 A3_4/i A4_5/i')]]}
]})();
