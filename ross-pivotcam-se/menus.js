/* Ross PIVOTCam-SE: settings. Used by the setting list (device.js) and the practice copy (menu.html).
   I(name, value, what, page, more). value: [..] choice, 'sw' On/Off (web pages), {r:[min,max],u} number, 'text', 'info', 'act', 'fix' = the manual gives no list or range.
   d = value the manual names as default. pic = value in the manual's picture of the page. l = text on the page when it differs from the name.
   on = condition from the manual that makes the setting available: [text, item, values...]. */
const PIVM=(()=>{
const I=(n,v,what,p,o={})=>({n,v,what,p,...o}),
 S60=['1/60','1/90','1/100','1/125','1/180','1/250','1/350','1/500','1/725','1/1000','1/1500','1/2000','1/3000','1/4000','1/6000','1/10,000'],
 S50=['1/50','1/75','1/100','1/120','1/150','1/215','1/300','1/425','1/600','1/1000','1/1250','1/1750','1/2500','1/3500','1/6000','1/10,000'],
 GN=Array.from({length:16},(_,i)=>i*2+'dB'),FM=['1080p60','1080p59.94','1080p50','1080p30','1080p29.97','1080p25','1080p24','1080p23.98','1080i60','1080i59.94','1080i50','720p60','720p59.94','720p50','720p30','720p29.97','720p25'],
 pre=Array.from({length:128},(_,i)=>String(i+1)),pc='Turn the camera off and on again before this works.',nolist='The manual does not list the other choices.';
const osd=(n,p,what,items)=>({n:'On-screen: '+n,o:n,p,what,items}),web=(n,id,p,what,items)=>({n:'Web: '+n,id,p,what,items}),
 stream=(s,res,pic)=>[
 I(s+' Enable','sw',`Turns the ${s=='Main'?'main':'sub'} stream on or off.`,29,{pic:'On',k:'ip video stream'}),
 I(s+' Encode Mode',['H.264','H.265'],'Compression of the stream.',29,{pic:'H.264',k:'codec hevc avc'}),
 I(s+' RTSP Address','info','Shows the network address of the stream. A player such as VLC can open it. The address is blurred in the manual, so it is left out here.',[29,30],{k:'rtsp url vlc'}),
 I(s+' Resolution',res,'Picture size of the stream.',29,{pic,k:s=='Main'?'4k uhd':''}),
 I(s+' Bitrate',{r:[1024,20480],u:' Kb/s'},'Amount of data. The page itself gives the range.',29,{pic:'8448',k:'bandwidth quality'}),
 I(s+' Framerate','fix','Frames per second. The specifications give 1 to 30. '+nolist,[29,41],{pic:'30',k:'fps'}),
 I(s+' Bitrate Control',['CBR','VBR'],'CBR: constant bit rate. VBR: variable bit rate.',29,{pic:'CBR'}),
 I(s+' I Frame Interval',{r:[5,120]},'How often a full frame is sent. The page itself gives the range.',29,{pic:'30',k:'gop keyframe'})];
return [
osd('System',21,'Control of the camera and the language of the menu.',[
 I('PROTOCOL','info','Always VISCA.',21,{k:'visca control'}),
 I('ADDRESS',['1','2','3','4','5','6','7'],'Number of the camera, for control over the serial port only. In a chain every camera needs its own number.',21,{k:'visca address daisy chain camera number'}),
 I('BAUD RATE',['2400','4800','9600','115200'],'Speed of the serial port. Ross\'s cabling sheet says to set 9600.',21,{k:'serial speed'}),
 I('PTL LOCK',['ON','OFF'],'Locks the protocol setting.',21,{k:'protocol lock'}),
 I('RS485',['ON','OFF'],'ON: serial control over RS-485, 2-wire only. OFF: RS-232.',21,{k:'rs232 serial'}),
 I('VISCA',['OVER COM','OVER IP'],'OVER COM: control through the serial port. OVER IP: control through the network port.',21,{warn:'For control over the network this must be OVER IP.',k:'network control switcher dashboard cannot connect ip'}),
 I('LANGUAGE',['English','Chinese'],'Language of the menu.',21,{k:'chinese'})]),
osd('Exposure',[21,22],'How bright the picture is.',[
 I('EXPOSURE MODE',['Auto','Manual','Shutter','Iris','Bright'],'Who sets the exposure. The camera does everything, or you set all or one of the values.',21,{k:'brightness auto exposure'}),
 I('SHUTTER',S60,'Shutter speed. This list is for the 60, 59.94, 30 and 29.97 formats. The other formats have '+S50.join(', ')+'.',22,{on:['EXPOSURE MODE must be Manual','EXPOSURE MODE','Manual'],k:'shutter speed motion blur'}),
 I('IRIS','fix','From closed to F1.6. The manual does not list the steps between.',22,{on:['EXPOSURE MODE must be Manual','EXPOSURE MODE','Manual'],k:'aperture'}),
 I('GAIN',GN,'Amplifies the picture, in steps of 2 dB. A lower number is less gain.',22,{k:'noise lower gain iso'}),
 I('EBRIGHT',{r:[0,27]},'Brightness in the Bright mode.',22,{on:['EXPOSURE MODE must be Bright','EXPOSURE MODE','Bright'],k:'brightness'}),
 I('BRIGHT',{r:[0,15]},'Brightness in the Auto, Iris and Shutter modes.',22,{on:['EXPOSURE MODE must be Auto, Iris or Shutter','EXPOSURE MODE','Auto','Iris','Shutter'],k:'brightness'}),
 I('WD Mode',['ON','OFF'],'Wide dynamic range, for scenes with very bright and very dark parts.',22,{k:'wdr contrast'}),
 I('WD Level',{r:[1,6]},'Level of the wide dynamic range.',22,{on:['WD Mode must be ON','WD Mode','ON'],k:'wdr'}),
 I('BLC',['ON','OFF'],'Backlight compensation.',22,{k:'backlight dark face window'})]),
osd('Image',22,'Colour of white, flicker and focus.',[
 I('WB Mode',['ATW','Manual','Sodium','Flores','Auto','Indoor','Outdoor','Push'],'How the camera sets the colour of white.',22,{k:'white balance color temperature'}),
 I('R GAIN',{r:[0,255]},'Amount of red.',22,{on:['WB Mode must be Manual','WB Mode','Manual'],k:'red color'}),
 I('B GAIN',{r:[0,255]},'Amount of blue.',22,{on:['WB Mode must be Manual','WB Mode','Manual'],k:'blue color'}),
 I('FLICK',['50Hz','60Hz','OFF'],'Stops flicker from lamps.',22,{k:'anti flicker led'}),
 I('FOCUS',['Auto','Manual'],'Automatic or manual focus.',22,{k:'af mf'})]),
osd('Quality',23,'Noise reduction, sharpness and colour.',[
 I('2D NR',['ON','OFF'],'Image noise reduction.',23,{k:'noise grain'}),
 I('3D NR',['OFF','AUTO','001','002','003','004'],'Motion noise reduction.',23,{k:'noise grain'}),
 I('SHARPNESS',{r:[0,15]},'Sharpness of the image.',23,{k:'detail'}),
 I('CONTRAST',{r:[0,15]},'Contrast of the image.',23),
 I('SATURATION',{r:[0,15]},'Strength of the colours.',23,{k:'color'}),
 I('GAMMA',{r:[0,4]},'Gamma level.',23),
 I('AF SENSIT',['NORMAL','HIGH','LOW'],'Sensitivity of the automatic focus.',23,{k:'autofocus hunting'})]),
osd('PTZ',23,'Movement, mounting and mirrored picture.',[
 I('SPEEDBYZ',['ON','OFF'],'Speed by zoom: pan and tilt go slower when you zoom in.',23,{k:'speed zoom'}),
 I('MOUNT M',['ON','OFF'],'Turn this on when the camera hangs upside down. The pan and tilt controls are then reversed.',23,{k:'ceiling mount upside down'}),
 I('FLIP HOR',['ON','OFF'],'Flips the picture horizontally.',23,{k:'mirror'}),
 I('FLIP VER',['ON','OFF'],'Flips the picture vertically.',23,{k:'upside down'}),
 I('PT SPD',{r:[5,24]},'Speed of pan and tilt.',23,{k:'faster slower'}),
 I('ZOOM SPD',{r:[1,7]},'Speed of the zoom.',23,{k:'faster slower'}),
 I('DZOOM',['ON','OFF'],'Digital zoom.',23,{k:'digital zoom'}),
 I('MENU MIR',['NORMAL','MIRROR'],'MIRROR shows the menu mirrored.',23,{k:'menu mirroring'})]),
osd('Format',24,'Video format of the SDI output.',[
 I('Video format',FM,'Format of the SDI output only. The streams have their own settings.',24,{d:'1080i50',k:'resolution 1080p 720p 1080i 50 59.94 frame rate'})]),
osd('IP',24,'Network address and streams.',[
 I('DHCP',['ON','OFF'],'ON: the network gives the camera an address. OFF: the camera uses a fixed address.',24,{warn:pc,k:'ip address automatic'}),
 I('IP','text','Address of the camera.',24,{d:'192.168.1.188',warn:pc,k:'static ip address network'}),
 I('MASK','text','Network mask of the camera.',24,{k:'subnet netmask'}),
 I('GW','text','Gateway of the camera.',24,{k:'gateway router'}),
 I('MAIN',['1920×1080','3840×2160'],'Picture size of the main stream.',24,{k:'4k stream'}),
 I('BITRATE (main)','fix','Bit rate of the main stream. The table gives no range.',24,{k:'stream'}),
 I('SUB',['1280×720','1024×576','640×360'],'Picture size of the sub stream.',24,{k:'stream'}),
 I('BITRATE (sub)','fix','Bit rate of the sub stream. The table gives no range.',24,{k:'stream'})]),
osd('Reset',[24,25],'Back to the default values. Choose YES for the line that you want and press OK on the remote.',[
 I('SYS RESET','act','Resets the System menu, except the VISCA setting.',24,{k:'default'}),
 I('CAM RESET','act','Resets the Exposure, Image, Quality and Format menus. The video format goes back to 1080i50.',24,{warn:'This changes the output to 1080i50.',k:'default picture'}),
 I('PT RESET','act','Sends pan and tilt to the home position. Presets stay.',24,{k:'grinding noise wrong position calibrate'}),
 I('ALL RESET','act','Resets everything except the VISCA setting, the login of the web pages and the presets.',25,{warn:'The IP address goes back to 192.168.1.188.',k:'factory reset default'})]),
osd('INFO',25,'Information about the camera. You can only read it.',[
 ...[['IR ADDR','Infrared control address of the camera.'],['FOCUS','Focus mode.'],['CLIENT','Client protocol.'],['MODEL NO','Model number.'],['ARM VER','Version of the ARM firmware.'],['MD VER','Version of the motor driver firmware.'],['FPGA VER','Version of the FPGA firmware.'],['CAM VER','Camera version.'],['RELEASE','Release date of the firmware.']].map(([n,w])=>I(n,'info',w,25,{k:/VER|REL/.test(n)?'firmware version':''}))]),
web('Log in','login',26,'You reach the web pages by typing the IP address of the camera in a browser. There is one account.',[
 I('User name','text','Name of the account. The default is admin.',26,{pic:'admin',k:'login account'}),
 I('Password','text','Password of the account. The default is admin.',26,{k:'login default password'}),
 I('Language',['English','Chinese'],'Language of the web pages.',26,{pic:'English'}),
 I('Login','act','Opens the web pages.',26)]),
web('Preview','preview',[27,28],'The live picture, with buttons to move the camera and to work with presets.',[
 I('Live picture','info','Shows the output of the camera. It needs Adobe Flash Player in the browser. The manual does not picture this part, so it is not drawn here.',[26,27],{warn:'You may have to allow Flash for the address of the camera.',k:'flash no preview black'}),
 I('Pan and tilt arrows','info','Move the camera. Here they move the 3D model.',27,{k:'ptz move'}),
 I('Home button','info','Sends the camera to the home position and resets focus and zoom.',27),
 I('Focus','info','Minus and plus change the focus. Pressing them sets Focus Mode to Manual.',27,{k:'sharp'}),
 I('Zoom','info','Minus and plus change the zoom.',27),
 I('Focus Mode',['Auto','Manual'],'Automatic or manual focus.',27,{pic:'Auto',k:'af mf'}),
 I('PTZ Speed','fix','How fast the camera moves with these buttons. It does not change the speed to a preset. The manual gives no range.',27,{pic:'10',pos:.42,k:'faster slower'}),
 I('Focus Speed','fix','How fast the Focus buttons work. The manual gives no range.',27,{pic:'7',pos:1}),
 I('Zoom Speed','fix','How fast the Zoom buttons work. The manual gives no range here.',27,{pic:'7',pos:1}),
 I('Reset Speed','act','The picture shows this button. The text of the manual does not explain it.',27),
 I('Preset number',pre,'Preset to store, delete or recall. The camera holds 128.',28,{pic:'1',k:'memory position'}),
 I('Store preset','info','The pencil stores the current position in the chosen preset.',28,{k:'save'}),
 I('Delete preset','info','The bin deletes the chosen preset.',28,{k:'clear remove'}),
 I('GO','info','Recalls the chosen preset. If nothing is stored there, the camera does not move.',28,{k:'recall'})]),
web('Video Encode','encode',[28,29],'The two streams over the network. They are separate from the SDI output.',[...stream('Main',['1920x1080','3840x2160'],'1920x1080'),...stream('Sub',['1280x720','1024x576','640x360'],'1024x576'),I('Save','act','Stores the values of this page. The manual shows the button without a text about it.',29)]),
web('Image Parameter, Focus','i-focus',30,'Focus mode and digital zoom.',[
 I('Focus Mode',['Auto','Manual'],'Automatic or manual focus.',30,{pic:'Auto',k:'af mf'}),
 I('Digital Zoom','sw','Turns digital zoom on or off.',30,{pic:'Off'}),
 I('Reset','act','Resets everything under Image Parameter, not only this tab.',30,{warn:'It resets all six tabs.',k:'default picture'})]),
web('Image Parameter, Exposure','i-exp',31,'Exposure in the browser.',[
 I('Exposure Mode',['Auto','Manual','Iris Priority','Shutter Priority','Brightness Priority'],'Who sets the exposure: the camera, you, or both.',31,{pic:'Auto',k:'auto exposure brightness'}),
 I('Shutter',S60,'Shutter speed. The manual lists the speeds only for the on-screen menu. This is the list for the 60 and 30 formats.',[22,31],{pic:'1/100',on:['Exposure Mode must be Manual or Shutter Priority','Exposure Mode','Manual','Shutter Priority'],k:'shutter speed'}),
 I('Anti-flicker','sw','Stops flicker from lamps.',31,{pic:'On',k:'flicker led'}),
 I('Anti-flicker frequency',['50Hz','60Hz'],'Frequency of the mains.',31,{pic:'60Hz',on:['Anti-flicker must be on','Anti-flicker','On'],k:'flicker'}),
 I('Gain',GN,'Gain from 0 to 30 dB. The steps of 2 dB come from the on-screen menu.',[22,31],{pic:'0dB',on:['Exposure Mode must be Manual','Exposure Mode','Manual'],k:'noise lower gain'}),
 I('Iris','fix','Opening of the lens. '+nolist,31,{pic:'F2.8',on:['Exposure Mode must be Manual or Iris Priority','Exposure Mode','Manual','Iris Priority'],k:'aperture'}),
 I('Brightness',Array.from({length:28},(_,i)=>''+i),'Brightness from 0 to 27.',31,{pic:'11',on:['Exposure Mode must be Manual or Brightness Priority','Exposure Mode','Manual','Brightness Priority']})]),
web('Image Parameter, White-Balance','i-wb',32,'Colour of white in the browser.',[
 I('White Balance Mode',['Auto','Manual','Sodium','Fluorescent','Indoor','Outdoor','One Push','auto tracking'],'How the camera sets the colour of white.',32,{pic:'auto tracking',k:'white balance color temperature'}),
 I('Red Gain',{r:[0,255]},'Amount of red. The range comes from the on-screen menu.',[22,32],{pic:'58',on:['White Balance Mode must be Manual','White Balance Mode','Manual'],k:'color'}),
 I('Blue Gain',{r:[0,255]},'Amount of blue. The range comes from the on-screen menu.',[22,32],{pic:'52',on:['White Balance Mode must be Manual','White Balance Mode','Manual'],k:'color'})]),
web('Image Parameter, Image','i-image',33,'Mirrored picture, backlight, gamma and wide dynamic range.',[
 I('Mirror','sw','Flips the picture horizontally.',33,{pic:'Off'}),
 I('Flip','sw','Flips the picture vertically.',33,{pic:'Off',k:'upside down'}),
 I('Backlight compensation','sw','For a subject in front of something bright.',33,{pic:'Off',k:'blc dark face'}),
 I('Gamma',['0','1','2','3','4'],'Gamma level.',33,{pic:'0'}),
 I('Wide Dynamic Range','sw','For scenes with very bright and very dark parts. The text says that you can also choose a level. The picture shows it off, without the box for the level.',33,{pic:'Off',k:'wdr contrast'})]),
web('Image Parameter, Image Setting','i-set',34,'Brightness, sharpness, contrast and colour.',[
 I('Brightness',{r:[0,15]},'Brightness of the image.',34,{pic:'8'}),I('Sharpness',{r:[0,15]},'Sharpness of the image.',34,{pic:'6',k:'detail'}),I('Contrast',{r:[0,15]},'Contrast of the image.',34,{pic:'8'}),I('Saturation',{r:[0,15]},'Strength of the colours.',34,{pic:'8',k:'color'})]),
web('Image Parameter, Noise-reduction','i-nr',35,'Less noise in the picture.',[
 I('2D noise reduction','sw','Image noise reduction.',35,{pic:'Off',k:'noise grain'}),
 I('3D noise reduction','sw','Motion noise reduction.',35,{pic:'On',k:'noise grain'}),
 I('3D noise reduction level',['Auto','Level 1','Level 2','Level 3','Level 4'],'Strength of the motion noise reduction.',35,{pic:'Auto',on:['3D noise reduction must be on','3D noise reduction','On'],k:'noise'})]),
web('RTMP Setting','rtmp',35,'Ross is still working on this part. The manual says that it is not supported.',[I('RTMP Setting','info','Not supported. The manual shows no picture of this page.',35,{k:'youtube live stream'})]),
web('RTP Multicast Setting','rtp',35,'Ross is still working on this part. The manual says that it is not supported.',[I('RTP Multicast Setting','info','Not supported. The manual shows no picture of this page.',35)]),
web('Ethernet','ether',[35,36],'Network address of the camera.',[
 I('DHCP','sw','On: the network gives the camera an address. Off: you type a fixed address.',36,{pic:'On',k:'ip automatic'}),
 I('IP Address','text','Address of the camera.',36,{on:['DHCP must be off','DHCP','Off'],k:'static ip'}),
 I('Subnet Mask','text','Subnet mask of the camera. The page spells it "Subnest Mask".',36,{l:'Subnest Mask',on:['DHCP must be off','DHCP','Off']}),
 I('Default Gateway','text','Gateway of the camera.',36,{on:['DHCP must be off','DHCP','Off']}),
 I('HTTP Port','text','Port of the web pages.',36,{pic:'80'}),
 I('RTSP Port','text','Port of the RTSP streams.',36,{pic:'554',k:'vlc'}),
 I('Save','act','Stores the new values.',36,{warn:'Then turn the camera off and on again, and type the new address in the browser.'})]),
web('Firmware Upgrade','firm',[36,37],'Upgrades the CAM part of the firmware. The other parts have their own steps, and all parts must be upgraded together and in the right order.',[
 ...['Control Version','Device Name','Bootloader Version','System Version','App Version'].map(n=>I(n,'info',n=='Device Name'?'The picture shows PIVOTCam-SE.':'Shown on this page. The number is blurred in the manual, so it is left out here.',37,{k:'firmware version'})),
 I('Select File','act','Picks the upgrade file. The name starts with 3_PIVOTSE_CAM and ends in .bin. Then click Open and Upgrade.',37,{warn:'Do not switch off or operate the camera during the upgrade.',k:'firmware update'})]),
web('Reset to default','reset',[37,38],'Reset the picture, reset everything, or restart the camera.',[
 I('Reset simply','act','Resets only the image parameters.',38,{k:'default picture'}),
 I('Reset completely','act','Resets everything except the VISCA setting, the login and the presets, and restarts the camera.',38,{warn:'The IP address goes back to 192.168.1.188, so the page can lose contact with the camera.',k:'factory reset default'}),
 I('Reboot','act','Restarts the camera.',38,{k:'restart'})]),
web('Account','account',[38,39],'Change the name and password. The old account then stops working.',[
 I('Account','text','New account name.',38,{k:'user name'}),I('Password','text','New password.',38,{k:'change password'}),I('Confirm Password','text','The same password again.',38),
 I('Ok','act','Sets the new name and password.',39,{warn:'If you forget them, you have to contact Ross Video support.',k:'forgot password'})])
]})();
