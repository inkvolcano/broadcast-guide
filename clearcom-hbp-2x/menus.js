/* Menu of the HBP-2X, from the menu map on pages 302 to 305 and pages 130 to 140 of the HelixNet user guide 4.5.46. */
const HXM=(()=>{
 const M=(n,p,sub,what)=>({n,p,k:'menu',sub,what}),O=(n,p,o,d,what,x={})=>({n,p,k:'list',o,d,what,...x}),I=(n,p,rows,what)=>({n,p,k:'info',rows,what}),A=(n,p,what,x={})=>({n,p,k:'act',what,...x});
 const ks=(n,o)=>M(n+' Keyset',303,[A('Channel assign',[134,303],'Chooses the channel for this side, 1 to 24, or none.'),O('Talk',[134,303],['Latching','Non-Latching','Disabled'],0,'Sets how the Talk key works.'),O('Secondary Talk Action',303,['Unassigned','Call','Control event 1','Control event 2'],null,'Gives the Talk key a second job. The guide does not name the standard setting.'),O('USB Flasher',[135,303],['Disabled','Blinking','Solid'],0,'What a light on the USB port does when a call comes in on this side.')],'Channel, Talk key and flasher of the '+o+' side.');
 return [
  {n:'Roles',p:[131,302],k:'roles',o:['Local Config','A role from the station'],what:'Chooses a set of settings made on the station, or your own settings. The name of the beltpack is at the top of this list.'},
  M('Audio Settings',302,[
   O('Sidetone Gain',[132,302],['0 dB','-3 dB','-6 dB','-9 dB','-12 dB','-15 dB','-18 dB','-21 dB','-24 dB','-27 dB','-30 dB','OFF'],4,'How loud you hear your own voice. Page 132 names fewer steps than the menu map on page 302.'),
   O('Headphone Limit',[132,302],['Off','+6 dB','0 dB','-6 dB','-12 dB'],2,'Limits how loud the headphones can get. With a limit, LIM shows on the display.'),
   O('Headphone Gain',302,['0 dB','3 dB','6 dB','9 dB','12 dB'],0,'Makes the headphones louder.'),
   O('Sidetone Control',[132,302],['Tracking','Non-Tracking','Disabled'],0,'With Tracking, your own voice gets louder and softer together with the main volume.'),
   O('HS Mic Type',[133,302],['Electret (-15 dB)','Dynamic (0 dB)','Dynamic (low)'],1,'The type of microphone in your headset. Electret also powers the microphone. Low is 10 dB less on this beltpack.'),
   O('Headroom',[133,302],['Normal','High'],0,'Only this beltpack has it. The guide does not explain it further.'),
   O('Contour Filter',[133,302],['Enabled','Disabled'],1,'Switches the filter of the microphone on or off.')],'Headset, microphone and your own voice.'),
  M('Beltpack Settings',303,[ks('Left','left'),ks('Right','right'),O('Vibrate on Call',[135,303],['On','Off'],1,'The beltpack shakes when a call comes in.')],'Channels, keys and calls.'),
  M('Display Settings',303,[O('OLED Brightness',[136,303],['High','Medium','Low'],1,'How bright the display is.'),O('Key Brightness',[136,303],['High / Low','High / Off','Low / Off','Off / Off'],0,'The first word is for a key that is on, the second for a key that is off.'),O('Rotate Display',[137,303],['Enabled','Disabled'],1,'Lets the display turn with the beltpack.'),O('Screensaver',[137,303],['Channel','Hostname','Role','Blank','Disabled'],null,'What you see after 10 minutes without use. Page 137 calls Channel the standard, page 303 says Role.')],'Display and key lights.'),
  M('Administration',304,[I('Software Version',[139,304],['Software version'],'Shows the software in the beltpack.'),A('Reset to Default',[139,304],'Puts the beltpack back to the factory settings.',{warn:'This also clears the network settings.'})],'Software and reset. New software comes from the station by itself.'),
  M('Diagnostics',304,[I('Hardware',[140,304],['Main PCB: part, revision, serial number'],'Shows the numbers of the main board.'),I('Powerline',[140,305],['Status: OK or BUSY','DMC, HMC, MMC: addresses','Rx rate and Tx rate: 140 to 150 Mbps','Volts'],'Shows the state of the line that brings sound and power.'),I('Networking',305,['Connection type: Powerline','IP address'],'Shows the network address of the beltpack.')],'Information to find faults.')];
})();
(function f(l,p){l.forEach((x,i)=>{x.path=p.concat(i).join('.');if(x.sub)f(x.sub,p.concat(i))})})(HXM,[]);
