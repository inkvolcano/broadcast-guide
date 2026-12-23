/* The four menu drawings in the user guide. s = left and right display, each with two columns; a row = [text, height in lines, highlighted]. */
const ARF=[
 {id:'ip',p:38,n:'Read the IP address',path:[6,0,3],s:[[[['Discovery'],['Transceiver'],['Networking',1,1],['Administration']],[['Management',1,1],['AES67']]],[[['LAN Port'],['DHCP'],['IP Address',1,1],['Subnet mask'],['MAC']],[['xxx.xxx.xxx.xxx',1,1]]]]},
 {id:'pw',p:39,n:'Read the standard CCM password',path:[7,6,1],s:[[[['Transceiver'],['Networking'],['Administration',1,1]],[['Support Info'],['Settings'],['CCM Access',1,1],['Hardware']]],[[['Username'],['Default Password',1,1]],[['XXXXXXXX',1,1]]]]},
 {id:'reset',p:39,n:'Reset the station to the standard settings',path:[7,3,1],s:[[[['Transceiver'],['Networking'],['Administration',2,1]],[['Beltpacks'],['Software'],['Reset',2,1],['Support Info'],['Settings']]],[[['Reboot'],['Reset to Default',1,1],['Reset CCM\nPassword',2]],[['Reset Base',1,1]]]]},
 {id:'resetpw',p:40,n:'Reset the CCM password',path:[7,3,2],s:[[[['Transceiver',2],['Networking'],['Administration',2,1]],[['Beltpacks',2],['Software'],['Reset',2,1],['Support Info'],['Settings']]],[[['Reboot',2],['Reset to Default'],['Reset CCM\nPassword',2,1]],[['Reset CCM\nPassword',2,1]]]]}];
/* The menu as listed in words on pages 42 to 47 and 230 to 235. l = next column. Last column: o = choices (d = standard, left out if the guide gives none), t = plain text, a = what a push of knob 4 does. */
const ARM=(()=>{
 const M=(n,p,what,l)=>({n,p,what,l}),O=(n,p,o,d,what,x={})=>({n,p,o,d,what,...x}),I=(n,p,t,what,x={})=>({n,p,t:[].concat(t),what,...x}),A=(n,p,t,a,what,x={})=>({n,p,t:[t],a,what,...x});
 const ed='Push knob 4 to open the on-screen keyboard. Finish with OK.',w2=(a,b)=>[
  M('Interface',[43,231],'Power and type of the partyline on this pair of ports.',[I('Power detected',43,'Yes or No','Shows if there is power on the partyline.'),O('Power',[43,187],['Enabled','Disabled'],1,'Switches on the power that the station gives to the partyline.',{use:'Leave it off if a partyline main station or power supply already powers the line.'}),O('Mode',43,['Clear-Com','RTS'],0,'Matches the ports to the make of the partyline.')]),
  ...[a,b].map(c=>M('2W '+c,[43,231],'Nulling of port '+c+'.',[A('Nulling',[43,187],'Start','The station nulls port '+c+'.','Removes unwanted echo between the station and the partyline.',{use:'First unlatch the microphones on the line, use remote mic kill, and make sure nobody uses the line. Null again after you change equipment or cables.',warn:'Only available if power is detected.'})]))];
 const tc=x=>[I('Version',[44,231],'Shown on the station','Software version of the transceiver.'),A('Label',[43,44],'Name of the transceiver',ed,'Changes the name of the transceiver.'),...x];
 const net=(p,ro)=>[I('LAN Status',232,'Up or Down','Shows if the network port is connected.')];
 return [
 M('Audio Settings',[42,230],'Microphones, headset limit and own voice.',[
  M('Headset',[42,230],'Headset at the front of the station.',[
   I('Headset Limit',[42,230],['From -12 dB to +8 dB, or OFF','Standard: 0 dB'],'Limits how loud the headset can get.'),
   O('Headset Detect',42,['Enabled','Disabled'],0,'The station notices by itself that a headset is connected.'),
   O('HS Mic Type',42,['Dynamic','Electret'],0,'Matches the station to the microphone in the headset.'),
   I('Sidetone Gain',[42,230],['From -12 dB to +8 dB','Standard: -12 dB'],'Sets how loudly you hear your own voice.'),
   O('Sidetone Control',42,['Tracking','Non-Tracking','Disabled'],0,'Sets how the level of your own voice behaves. The guide only names the choices.')]),
  M('Gooseneck',[42,230],'Gooseneck microphone at the front.',[O('GN Mic Type',[42,230],['Electret','Dynamic'],null,'Matches the station to the gooseneck microphone. The guide does not say which is standard.')])]),
 M('Host Settings',[42,230],'Name of the station and its displays.',[
  M('Host Name',[42,230],'Name of the station.',[A('Edit',[42,230],'Name of the station',ed,'Changes the name that beltpacks and wired stations see when you pair them.')]),
  M('Display',[43,230],'The two touchscreens.',[
   O('Screen Brightness',43,['High','Medium','Low','Very Low'],1,'Sets how bright the screens are.'),
   O('Screen Dimming',43,['1 minute','2 minutes','3 minutes','5 minutes','10 minutes','15 minutes'],1,'Sets after how long without use the screens dim to Very Low.'),
   O('Touchscreen sensitivity',43,['Low','Medium','High'],1,'Sets how easily the screens react to touch.')])]),
 M('2W Audio (A/B)',[43,231],'Partyline ports A and B.',w2('A','B')),M('2W Audio (C/D)',[43,231],'Partyline ports C and D.',w2('C','D')),
 M('Discovery',[43,231],'Finds IP transceivers on the network.',[['FSII','FreeSpeak II IP'],['FSE','FreeSpeak Edge']].map(([a,b])=>M('Discover '+a+' TCVR',[43,231],'Lists the '+b+' transceivers on the network.',[A('The transceivers found',43,'Register','The station starts to connect the transceiver.','Choose a transceiver with knob 3, then Register, and push knob 4.',{use:'Deregister removes a transceiver. You only see it if the transceiver is already registered.'})]))),
 M('Transceiver',[43,44,231],'Lists the registered transceivers.',[M('FSII IP',44,'FreeSpeak II transceiver on the network.',tc([])),M('FS Edge',44,'FreeSpeak Edge transceiver.',tc([])),
  M('FSII E1',44,'FreeSpeak II transceiver on an SPL / TCVR port.',tc([I('Cable Comp',[43,125,231],['0 - 69 m','70 - 139 m','140 - 209 m','Further in steps of 70 m, up to 1540 - 1609 m'],'Tells the station how long the cable to the transceiver is.',{use:'Needed when the total cable lengths of the transceivers differ by 500 m (1640 ft) or more.'})]))]),
 M('Networking',[45,232],'Addresses of the network ports.',[
  M('Management',[45,232],'The network for the browser and HelixNet.',[I('LAN Status',232,'Up or Down','Shows if the network is connected.'),
   I('LAN Port',[45,232],['LAN 1 to LAN 4','Standard: LAN 1'],'Shows which port this network uses.'),
   O('DHCP',[45,41],['Enabled','Disabled'],0,'With DHCP on, the network gives the station its address. Switch it off to set a fixed address.',{warn:'After you switch it off, the station keeps the old address as its fixed address. Change it, so that two devices do not get the same one.'}),
   A('IP Address',[45,41,38],'The address of the station','With DHCP disabled, a number pad opens: touch Clr, enter the address and touch OK.','Shows the address to type in a web browser. With DHCP disabled you can also change it.'),
   A('Subnet mask',[45,41],'The subnet mask','With DHCP disabled, the touchscreen keyboard opens. Finish with OK.','Shows the subnet mask. With DHCP disabled you can also change it.'),
   I('MAC',45,'The MAC address','Read only.')]),
  M('AES67',[45,232],'The network for IP transceivers and AES67 panels. Read only, and only visible once it is set up in the browser.',[I('LAN Port',[45,232],['Standard: LAN 2'],'Shows which port this network uses.'),I('DHCP',45,'Enabled or Disabled','Read only.'),I('IP Address',45,'The address','Read only.'),I('Subnet mask',45,'The subnet mask','Read only.'),I('MAC',45,'The MAC address','Read only.')]),
  M('Dante',[45,232],'The network for Dante audio. Read only, and only visible once it is set up in the browser.',[I('LAN Port',45,'The port in use','Read only.'),I('IP Address',45,'The address','Read only.'),I('Subnet mask',45,'The subnet mask','Read only.'),I('MAC',45,'The MAC address','Read only.')])]),
 M('Administration',[46,233],'Beltpacks, software, licence, reset and saved settings.',[
  M('Beltpacks',[46,233],'Settings for the wireless beltpacks.',[A('Over the Air',46,'Start OTA','Registration is open for 600 seconds.','Opens the station so that new beltpacks can be registered without a cable.'),
   O('BP Role List Sorting',46,['Role Number','Alphabetical'],null,'Sets the order of the roles on the beltpacks. The guide does not say which is standard.'),
   O('Battery Type',46,['Alkaline','NiMh'],0,'Tells the system which cells the beltpacks use when they do not use the supplied Li-ion batteries.')]),
  M('Software',[46,64,233],'Version and update.',[I('Current',[46,64],'The version','Shows the software version of the station.'),A('Update',[64,200],'Firmware files on the USB stick','The station installs the update and restarts.','Installs firmware from a USB stick.',{use:'Put the file in the top folder of the stick, not inside another folder.'})]),
  M('License',[46,234],'Licensed ports.',[I('Connections',46,'Ports in use','Shows how many ports are connected now.'),I('Licensed Ports',46,['Total Ports','Wireless Ports','HelixNet Ports','Dante','I.V. Ports','V-Series IrisX','Any Ports'],'Shows how the licensed ports are divided.')]),
  M('Reset',[47,234,235],'Restart and reset.',[A('Reboot',[47,234],'Reboot','The station restarts.','Restarts the station.'),A('Reset to Default',[39,47,235],'Reset Base','The station resets to the factory settings.','Resets the station to the factory settings.',{warn:'This erases roles, channels and network addresses. You must add the transceivers again.'}),A('Reset CCM Password',[40,235],'Reset CCM Password','The password is the standard one again.','Sets the password of the browser software back to the standard one.')]),
  M('Support Info',[47,235],'Logs for Clear-Com support.',[I('Generate',235,'Insert a USB stick','Saves support information on a USB stick.')]),
  M('Settings',[40,47,235],'Save and restore all settings.',[A('Save',40,'Insert a USB stick','The settings are saved in the folder backupConfig on the stick.','Saves the settings of the station on a USB stick.'),A('Restore',[40,47],'Insert a USB stick','The station loads the saved settings.','Loads saved settings from a USB stick.',{warn:'From the front panel everything is restored, network settings too. This can cause conflicts.'})]),
  M('CCM Access',[38,47,235],'Login for the browser software.',[I('Username',[47,235],'The user name','Shows the user name. The quick start guide gives admin.'),I('Default Password',[38,39],'The standard password','Shows the factory password for the browser software.')]),
  M('Hardware',[47,235],'Numbers for troubleshooting. Read only.',['Hw Info','Hw Version','BOM number','PCB number','Serial number','Product number'].map(n=>I(n,235,'Shown on the station',n=='Serial number'?'The number of the main board, not of the station itself.':'Read only.')))])]
})();
