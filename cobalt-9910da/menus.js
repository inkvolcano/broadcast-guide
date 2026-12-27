// Cobalt 9910DA: every setting in DashBoard, for the guide (menu list) and the working copy (sim.js). go = tab/field. p = page of the PDF.
const M9910=(()=>{const I=(n,go,p,what,opts)=>({n,go,p,what,...(opts?{opts}:{})});return [
{n:'Output Source',id:'src',items:[
 I('Output 1-4 to Output 13-16','src/rt',23,'Chooses which input goes to each group of four outputs. Any input can go to any group. The four outputs of one group always carry the same signal.','Input A, B, C, D (2Q models: A and B; 1Q models do not have this tab)'),
 I('Failover Enable','src/fe',23,'Lets the card switch this group to a second input when the chosen input is lost.','On, Off'),
 I('Return on Good','src/rg',23,'What happens when the first input comes back. Return goes back to it at once. Stay keeps the second input, until you set this to Return.','Return, Stay'),
 I('Failover Status','src/fs',23,'Shows which input is in use now.','Primary, Secondary, Off'),
 I('Failover input','src/fi',23,'The second input for each group of outputs, chosen in the lower rows of buttons.','Input A, B, C, D')]},
{n:'Reclock Output',id:'rck',items:[
 I('Reclock 1-4 to 13-16','rck/r',24,'Makes the timing of the SDI signal clean again, for each group of outputs. It finds SD, HD and 3G by itself. Turn it off for groups that carry ASI or MADI.','Enabled, Disabled (only on -RCK models)')]},
{n:'Alarms',id:'alm',items:[
 I('Input A to D Loss of Signal','alm/a',24,'What DashBoard shows when this input has no signal. Warn gives a yellow light, Error a red one, at Card state and in the list of cards. Choose No Alarm for inputs that you do not use.','Warn, Error, No Alarm')]},
{n:'Presets',id:'pre',items:[
 I('Load Factory Defaults','pre/fd',25,'Brings back the basic routing of the factory and turns failover off. The text of the manual calls it Restore Factory Defaults. Saved presets stay.'),
 I('Save Preset','pre/sv',25,'Stores the present settings in one of five places. A window asks you to confirm. First wait until Card state is green, or the changes may not be saved.','Preset 1 to 5'),
 I('Load Preset','pre/ld',25,'Brings stored settings back. A window asks you to confirm.','Preset 1 to 5')]},
{n:'Status',id:'st',items:[
 I('Card state and Connection','st/cs',[22,24,26],'The state of the card and of its network connection. It names the input that has an alarm.','OK, Loss of Signal; ONLINE'),
 I('Auto save','st/au',22,'The manual shows this field with the text Idle, but does not explain it.'),
 I('Input A to D','st/in',22,'The kind of signal on each input.','3G, HD, No Input and so on'),
 I('Output 1-4 to 13-16','st/ou',22,'What goes out on each group, and from which input it comes.'),
 I('Switch 1 to 4','st/sw',[14,22],'The position of the four switches on the card. They are ignored while Switch 1 is off.'),
 I('Temperature','st/tm',22,'The temperature of the card.')]},
{n:'Product Info',id:'inf',items:[
 I('Product, Manufacturer, Software Revision, Serial Number','inf/p',22,'What the card is, and which firmware runs on it.')]}
]})();
