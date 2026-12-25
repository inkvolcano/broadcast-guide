/* Screens of the NV9601 that its manual pictures; menu.html draws them on a working copy of the panel. p = page of the PDF. */
const NV_MENUS=(()=>{const I=(n,what,p,go,opts)=>({n,what,p:[].concat(p),go,...(opts&&{opts})});return{title:'The panel at work',intro:'A working copy of the panel. The names on the buttons and in the display are the examples from the manual. On a real panel, the administrator sets them in the NV9601 Configuration Editor.',frame:'menu.html',tabs:[
{n:'Switching',p:[50,58],what:'The two ways of working, and the salvos.',items:[
 I('X-Y mode','One destination, with up to eight levels per page. Levels are the separate parts of a signal, such as video, sound and time code.',[50,51,52],'xy'),
 I('Multi-Destination mode','Eight destinations per page. The display shows the main level of each one only.',[58,59],'multi'),
 I('Salvo list','Runs a set of switches that was recorded before. Choose a line, then press Take.',49,'exec'),
 I('Info message','Extra information, such as an error or who uses a level.',39,'info')]},
{n:'Menu',p:[42],what:'Opens with the Menu button. Choose a line with buttons 1 to 8.',items:[
 I('Software','Versions of the server and panel software.',42,'soft'),
 I('User','User name and user ID of this panel.',42,'user'),
 I('Panel','Panel name, panel ID and configuration file. Type a new ID with the keypad. After saving, the panel restarts.',[43,44],'panel'),
 I('Illumination: Low','Brightness of buttons that you can use but did not choose. In steps of 10%, at least 10% below High.',44,'illum'),
 I('Illumination: High','Brightness of the buttons that are on. In steps of 10%, up to 100%.',44,'illum'),
 I('Illumination: Display','Brightness of the display.',45,'illum','Level 1 (dimmest), Level 2, Level 3, Level 4 (brightest)'),
 I('Salvo','Records, saves and erases salvos of this panel.',[46,47,48],'salm','Start Salvo Record, Pause Salvo Record, Save Salvo, Cancel Salvo Record, Erase Local Salvo'),
 I('Force Release','Lets this panel release every lock and protection in the system. Needs the PIN of the system administrator.',[45,46],'force','Enable, Disable'),
 I('Exit','Button 8 goes back to where you were.',46,'menu')]},
{n:'Starting up and repair',p:[32,33,66],what:'What the display shows after you connect the power, and when something is wrong.',items:[
 I('ACQ IP','The panel looks for an IP address.',[32,66],'acqip'),
 I('ACQ SVR','The panel looks for the NV9000 server.',[32,67],'acqsvr'),
 I('Not Connected to Server','The panel lost the server for 10 seconds.',69,'nosvr'),
 I('Firmware Menu','Opens with Page Up during start-up, if the panel gets no IP address in 30 seconds. Unplug the network cable first to get here.',[67,68],'fw'),
 I('Firmware Menu: Panel ID','Sets the panel ID, also when the normal menu does not allow it.',[33,68],'fwid'),
 I('Firmware Menu: Software','Versions of the software in the panel.',68,'fwsoft'),
 I('Firmware Menu: Test','Tests the display, the green and amber lamps and every button.',69,'fwkey','Display, Low Green, High Green, Low Amber, High Amber, Key Test')]}
]}})();
