/* Beltpack menu, from the table on pages 85 to 88 of the HelixNet for Arcadia user guide. k: menu, list (o = options, d = standard), multi, info, act. */
const HXM=(()=>{
 const M=(n,p,sub,what)=>({n,p,k:'menu',sub,what}),O=(n,p,o,d,what,x={})=>({n,p,k:'list',o,d,what,...x}),I=(n,p,rows,what)=>({n,p,k:'info',rows,what}),A=(n,p,what,x={})=>({n,p,k:'act',what,...x});
 const ks=n=>M('KeySet '+n,86,[
  A('Channel Assign',86,'Chooses the audio for this keyset.'),
  O('Talk',86,['Latching','Non-Latching','Permanent','Disabled'],0,'Sets how the Talk key works.'),
  O('Secondary Talk Action',86,['Unassigned','Call','Control Event 1','Control Event 2'],0,'Gives the Talk key a second job.'),
  O('USB Flasher',86,['Disabled','Blinking','Solid'],0,'Sets what a flasher on the USB port does for this keyset.'),
  A('Interlock Group',86,'Puts keys in a group in which only one can be active at a time. An asterisk marks each key in the group.')],'Settings of keyset '+n+'.');
 return [
  {n:'Roles',p:85,k:'roles',o:['Local Config','A role from the station'],what:'Chooses the role this beltpack uses, or Local Config to set it up on the beltpack itself.'},
  M('AUDIO',85,[
   O('Sidetone Gain',85,['0 dB','-3 dB','-6 dB','-9 dB','-12 dB','-15 dB','-18 dB','-21 dB','-24 dB','-27 dB','-30 dB','OFF'],4,'Sets how loudly you hear your own voice.',{s:'own voice'}),
   O('Headphone Limit',85,['OFF','+6 dB','0 dB','-6 dB'],2,'Limits how loud the headphones can get.'),
   O('Headphone Gain',85,['+12 dB','+9 dB','+6 dB','+3 dB','0 dB'],4,'Makes the headphones louder.'),
   O('Sidetone Control',86,['Tracking','Non-tracking','Disabled'],0,'With Tracking, the level of your own voice follows the main volume.'),
   O('Headset Mic type',86,['Dynamic 0','Dynamic -3','Dynamic -6','Dynamic -9','Dynamic -12','Dynamic -15','Electret -15','Electret -18','Electret -21 dB'],0,'Matches the beltpack to the microphone in your headset. The electret settings also power the microphone.'),
   O('Contour Filter',86,['Enabled','Disabled'],1,'Switches the contour filter for the microphone. The table does not say more about it.')],'Headset and microphone levels.'),
  M('Beltpack Settings',86,[ks(1),ks(2),ks(3),ks(4),
   A('Program',86,'Chooses the audio for the listen-only program channel.'),
   O('Vibrate On Call',86,['On','Off'],1,'Makes the beltpack vibrate when a call comes in.'),
   {n:'Interlock',p:86,k:'multi',o:['1','2','3','4'],what:'Only one key in the group can be active at a time. Pressing another key switches the first one off.'}],'Keys, program audio and vibration.'),
  M('Display settings',86,[
   O('OLED Brightness',86,['High','Medium','Low'],1,'Sets how bright the display is.'),
   O('Key Brightness',87,['High / Low','High / Off','Low / Off','Off / Off'],0,'Sets the key lights. The first word is for an active key, the second for an inactive key.'),
   O('Rotate Display',87,['Enabled','Disabled'],1,'Turns the display with the position of the beltpack.'),
   O('Screensaver',87,['Channel','Hostname','Role Name','Blank','Disabled'],0,'Chooses what the display shows when the beltpack is not used.')],'Display, key lights and screensaver.'),
  M('Networking',87,[
   M('Preferences',87,[
    A('Hostname: Edit',87,'Changes the name of the beltpack, one character at a time. Finish with Save.',{warn:'If the menu times out after 20 seconds, or you go back without saving, the change is lost.'}),
    A('Hostname: Clear',87,'Clears the name of the beltpack.'),
    O('DHCP',87,['Enabled','Disabled'],0,'With DHCP on, the network gives the beltpack its address.'),
    I('IP Address, Subnet mask, Gateway',88,['IP Address','Subnet mask','Gateway'],'The network addresses. You can change them when DHCP is disabled.')],'Name and network address.'),
   M('Pair to Station',88,[A('By Name',88,'Lists the stations found on the network. Scroll to one and select it to connect.'),A('By IP address',88,'You type the address of the station and select it to connect.')],'Connects the beltpack to an Arcadia station.'),
   M('Administration',88,[I('Software version',88,['Software version'],'Shows the software version.'),A('Reset to default',88,'Puts the beltpack back to its standard settings.',{warn:'This also deletes the fixed network address you set.'})],'Software version and reset.')],'Network, pairing and administration.'),
  M('Diagnostics',88,[
   I('Hardware',88,['Main PCB: serial number'],'Shows the serial number of the main board.'),
   I('Networking',88,['Status','IP address','IP Mask','MAC address'],'Shows the state of the Ethernet connection. View only.')],'Information for finding faults.')];
})();
(function f(l,p){l.forEach((x,i)=>{x.path=p.concat(i).join('.');if(x.sub)f(x.sub,p.concat(i))})})(HXM,[]);
