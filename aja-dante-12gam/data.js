/* AJA DANTE-12GAM: models, front display drawing and every setting, from the manual v1.0r1. Read by the guide, the 3D model and the working copy (ui.js).
   Settings list: n name, k key of the part in the working copy, w what it does, p page, o choices. No k = only explained, not copied. */
const D12={gam:{t:'DANTE-12GAM',mod:'none'},lc:{t:'DANTE-12GAM-TR-LC',mod:'fiber'},bnc:{t:'DANTE-12GAM-TR-BNC',mod:'coax'}};
// front display, 320 x 240, layout from the figures on p. 50 to 65
const D12_LCD=(c,W,H,d)=>{c.setTransform(1,0,0,1,0,0);c.fillStyle='#000';c.fillRect(0,0,W,H);if(!d)return;c.save();c.setTransform(W/320,0,0,H/240,0,0);c.font='500 18.6px Montserrat,Barlow,sans-serif';c.textBaseline='alphabetic';c.fillStyle='#fff';c.textAlign='left';
 let y=7;if(d.t){d.t.forEach((t,i)=>c.fillText(t,10,24+i*22));y=34+(d.t.length-1)*22;c.fillRect(0,y-1,320,3);y+=5;if(d.more){c.beginPath();c.moveTo(293,8);c.lineTo(311,8);c.lineTo(302,27);c.fill()}}
 if(d.ch){const q=d.ch;c.fillText(q.n,10,y+20);q.o.forEach((o,i)=>{const b=y+49+i*24,on=i==q.i;if(on){c.fillRect(138,b-17,168,22);c.fillStyle='#000';c.lineWidth=3;c.strokeStyle='#000';c.beginPath();c.moveTo(161,b-12);c.lineTo(167,b-6);c.lineTo(161,b);c.stroke()}c.fillText(o,on?176:158,b);c.fillStyle='#fff'})}
 else{c.beginPath();c.rect(0,d.t?y:0,320,240);c.clip();c.fillRect(0,y+(d.i-d.off)*29,320,28);d.r.forEach(([a,b,q],i)=>{const Y=y+21+(i-d.off)*29,on=i==d.i;if(i<d.off)return;c.textAlign='left';c.fillStyle=on?'#000':'#fff';c.fillText(a,10,Y);c.fillStyle=on?'#000':q||'#fff';c.textAlign='right';c.fillText(b??'',310,Y)})}c.restore()};
const D12_MENUS=(()=>{const I=(n,k,w,p,o)=>({n,k,w,p,o}),pairs='Ch 1/2 to Ch 15/16: Pass, Embed';
 const ctl=(x,N)=>[
  I(`${N}: HANC Data`,x+'.hanc','What happens to the sound data that is already in the incoming signal. Delete takes all of it out before new sound goes in. Sending the incoming sound to Dante still works.',29,'Pass, Delete'),
  I(`${N}: Level B`,x+'.lvb','A 3G Level B signal holds two streams. This chooses which one gives its 16 channels to Dante, and which one gets the new sound.',29,'Stream A, Stream B'),
  I(`${N}: Ch 1/2 to Ch 15/16`,x+'.c0','For each pair of channels: keep the sound of the input, or put the sound from Dante in its place. A route in Dante Controller is not enough. The pair must also be on Embed.',[29,30],pairs),
  I(`${N}: Internal Signal Generator, Enable`,x+'.en','Makes its own 1.5G picture, so that you can send Dante sound over SDI without a camera.',30,'Off, On'),
  I(`${N}: Test Pattern`,x+'.tp','The picture of the generator.',30,'Black, 100% Bars, Grey'),
  I(`${N}: Video Format`,x+'.vf','The format of the generator.',30,'1280x720p 50, 1280x720p 59.94, 1920x1080i 50, 1920x1080i 59.94')];
 const T=[
 ['lcd','Front display','The small screen and the four buttons. The same settings as on the web page.',50,[
  I('Home screen','home','Six tabs. Choose one with ▲ and ▼ and open it with ENTER.',50,'Device Info, SDI Control, SFP Control, SDI Status, SFP Status, Dante Status'),
  I('Device Info','dev','Name, network addresses, software and serial number of the unit, and alarms.',51,'Only shows'),
  I('Primary Network Status','net0','Shows the IP address of the first network port. Type this address in a browser to open the web page.',[51,52,64,65],'Only shows. You change it on the web page, or with eMini-Setup'),
  I('Secondary Network Status','net1','The same for the second network port.',52,'Only shows'),
  I('SDI Control','csdi','Sound data, stream, channels and signal generator of the first video channel.',[53,54,55],'HANC Data, Level B, SDI Audio Embed/Pass, SDI Internal Signal Generator'),
  I('SFP Control','csfp','The same for the second video channel in the SFP slot.',[56,57,58],'HANC Data, Level B, SFP Audio Embed/Pass, SFP Internal Signal Generator'),
  I('SDI Status','ssdi','What comes in and what goes out on the BNC connectors.',[59,60],'SDI In Status, SDI Out Status'),
  I('SFP Status','ssfp','What comes in and what goes out through the SFP slot.',[61,62,63],'SFP In Status, SFP Out Status'),
  I('Dante Status','dan','Shows which Dante channels arrive, in four groups of eight.',[63,64],'Ch. Presence (1-8), (9-16), (17-24), (25-32)')]],
 ['web','Web page: Main','The connections in the middle, the settings on the right and the status below.',[19,20],[
  I('Picture of the back','map','Blue is a good signal or connection, white is nothing, red is a bad signal and grey means that there is no license. Green means that this connector gives the power.',[27,28],'Only shows'),
  ...ctl('sdi','SDI Control'),
  I('SFP Control tab','tab.sfp','The same settings for the second video channel. Without a license they are grey.',[10,31],'The same choices as SDI Control'),
  I('SDI Status','st.sdi','Whether the input is locked, its format and speed, and the sound groups in the input and the output. One group has four channels.',[31,32],'Only shows'),
  I('SFP Status','st.sfp','The same for the second video channel.',32,'Only shows'),
  I('Dante Status','st.dan','The Dante channels that arrive at the unit. A channel that is not routed is missing from the list.',[32,33],'Only shows')]],
 ['side','Web page: left side','Shown on every page.',[20,21],[
  I('Menu','menu','Goes to the main page or the settings.',[20,21],'Main, Settings'),
  I('Info','info','Name, serial number, software version and IP address.',20,'Only shows'),
  I('Alarms','alarm','There is one alarm, for the fan. It can lead to a unit that gets too hot. Contact AJA when it keeps coming back.',21,'None, or a fan alarm'),
  I('Network','nlist','The names of all AJA devices on the Dante network.',21,'Only shows')]],
 ['set','Web page: Settings','System, Network and Firmware.',21,[
  I('System Name','name','The name of the unit, at most 44 characters.',21,'Text, set with Change'),
  I('Organization','org','A field of your own, at most 44 characters.',21,'Text'),
  I('Resources','res','Product and Support open pages on AJA’s site. About shows the software version.',22,'Product, Support, About'),
  I('Licensing','lic','Installs the license file for the second video channel. Choose it with Browse and send it with Submit.',[10,11,12,22],'Browse, Submit'),
  I('Mode/Select','nmode','How the unit gets its address. DHCP asks the network. When that fails, the unit uses the last fixed address, or one that starts with 169.254.',23,'DHCP (default), Static'),
  I('IP Address','nip','The address of the port. You type it only when the mode is Static.',23,'An address of your network'),
  I('Subnet Mask','nmask','Goes with the fixed address.',24,'255.255.0.0 from the factory'),
  I('Gateway','ngw','The router of your network. AJA advises 0.0.0.0 for most uses.',24,'An address'),
  I('Primary DNS and Secondary DNS','ndns','The servers that turn names into addresses. Fill them in when the address is fixed.',24,'Addresses'),
  I('DNS Search Path','npath','Added behind short names when the unit looks them up.',24,'Text'),
  I('MAC Address and Link State','nmac','The fixed hardware address, and the speed of the connection.',25,'Only shows'),
  I('LLDP Chassis Name, LLDP Name, LLDP Port','nlldp','What the network switch tells about itself.',25,'Only shows'),
  I('UPnP Host','upnp','Shows the unit under Other Devices in Windows.',25,'Enable, Disable'),
  I('Firmware','fw','The installed software, the spare software (Safeboot) and the update.',26,'Browse, Submit')]],
 ['dc','Dante Controller','Free software from Audinate for your computer. Here you choose which sound goes where.',[14,33,35],[
  I('Routing','route','Senders are at the top, receivers at the left. Click a square to turn a route on or off. A green check mark is a good route.',[35,36],'On, Off'),
  I('Device Info, Clock Status, Network Status and Events','','More tabs in the same window: addresses and link speed, which device leads the clock, delay and errors, and a log.',[37,38,39,40,41],'Not copied here'),
  I('Device Config','','Name, sample rate, encoding, clocking and delay of the unit. Double-click the unit to open it.',46,'Sample Rate, Encoding, Unicast Delay Requests, Latency, Reboot, Clear Config. Not copied here'),
  I('Network Config','','The addresses of both network ports, as on the web page.',47,'Not copied here'),
  I('AES67 Config','','Turns on AES67, for devices that use it in place of Dante. Set the address prefix to the same value on both sides. The default is 69.',[14,15,48],'AES67 Mode, New Address Prefix. Not copied here')]],
 ['em','eMini-Setup','AJA’s free program for the first network set-up over the USB-C port. It has the same network settings as the web page.',[66,67,68],[
  I('Primary Network and Secondary Network','','Type and addresses of each port. Press Apply to use them. Open Web Page opens the web page of the unit.',[69,70,71,72,73],'Not copied here'),
  I('Info','','Name and type of the unit.',[73,74],'Set System Name, Disable. Not copied here'),
  I('Revert to Factory Settings','','In the File menu. Puts everything back to the factory values.',74,'Not copied here')]]];
 return T.map(([id,n,what,p,L])=>({id,n,what,p,items:L.map(i=>({n:i.n,...(i.k?{go:id+'/'+i.k}:{}),p:i.p,what:i.w,opts:i.o}))}));
})();
