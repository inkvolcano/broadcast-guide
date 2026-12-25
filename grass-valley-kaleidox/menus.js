/* XAdmin pages of the Kaleido-X that the hardware manual pictures; menu.html draws them. */
const KALEIDO_MENUS=(()=>{const I=(n,what,p,go,opts)=>({n,what,p:[].concat(p),...(go&&{go}),...(opts&&{opts})});return{title:'XAdmin (web page of the multiviewer)',intro:'A working copy of the two XAdmin pages that the manual pictures. All names, addresses and serial numbers are the examples from those pictures, not values of your system.',frame:'menu.html',tabs:[
{n:'System configuration',p:[41,46,47],what:'Name, network and clock. XAdmin needs two steps: Save, then Apply settings.',items:[
 I('System name','Name of the multiviewer. In expansion mode it is the name of both frames together.',[46,47],'off'),
 I('50Hz system frame rate','Check box for a system that runs at 50 Hz. This manual does not say more about it.',46,'off','Off, On'),
 I('Frame IP address','The address of the whole system. In expansion mode, one address is left for both frames.',[40,46,47],'off'),
 I('Network mask, Gateway','Network settings. All addresses must be on the same subnet.',46,'off'),
 I('Enable expansion','Joins two frames. The line for Output D/EXP then changes into lines for the output cards of Frame B.',[46,47],'on','Off, On'),
 I('Output A to D/EXP','Each output card has its own IP address.',[40,46],'off'),
 I('Date and time','Locale, time zone and an NTP server for the clock.',46,'off','NTP: Enabled, Disabled'),
 I('Save','Keeps your changes. They do not work yet.',46,'off'),
 I('Apply settings','Becomes available after Save. In expansion mode both frames restart. It gives an error while a card is being upgraded, and in the first 10 to 20 seconds after you insert or remove a card.',47,'off')]},
{n:'Status and options',p:[69,70],what:'State of every card. For two joined frames, the list starts with Frame A.',items:[
 I('Frame list','All cards with their serial number. The arrow at the end of a line opens the details.',69,'status'),
 I('Input card details','Options, signals and firmware of one input card.',70,'input'),
 I('Expansion card details','Alarms of the expansion card. Cable crossed and Cable plugged must be green.',[48,70],'exp')]},
{n:'Other pages',p:[46],what:'Named in the side menu. The manual has no picture of them, so they are not drawn.',items:[
 I('Access control','Only the name is in this manual.',46),
 I('Technical support','Only the name is in this manual.',46),
 I('Log out','Only the name is in this manual.',46)]}
]}})();
