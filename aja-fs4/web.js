// Web page of the AJA FS4, copied from the pictures in the manual v3.1r1, p. 97 to 116. Words and values are the ones in the pictures.
const N4=['*AJA FS4','-','AJA HELO Plus','AJA Ki Pro GO'];
const WEB={name:'FS4',k:'fs',blue:1,conn:['ENG000016','3.1.0.3'],net:['*aja-fs4','-','Ki Pro Ultra Plus','aja-fs-HDR','AJA Ki Pro GO'],menu:FS4_MENU('Status,Config,Video,Audio,Presets,Remote,Network,Firmware'),pg:{
Status:{p:[97,101],net:N4,top:1,w:'The settings and signals of the unit at a glance. In the picture the page is scrolled down.',alt:['Status 4K','4K/UHD mode'],st:[{c:['1','2'].map(()=>['',['',`Caption Translator;Off;HD CC Not Detected
Proc Amp;Off
UFC Custom;Off;Off
Background;Black
Override VPID;Off`]])},...FS4_LOW('1080p5994','1080i5994','1080p2997','Mute','56ch')]},
'Status 4K':{p:103,as:'Status',net:N4,alt:['Status','four channel mode'],w:'The status page when the unit works as one 4K channel.',st:FS4_4K('BT.709','SDR','Mute','56ch','')},
Config:{p:103,g:'CONFIG',w:'The name of the unit, HD or 4K mode, SNMP, display, fan and UPnP.',r:`System Name = aja-fs4
FS4 Mode | HD/SD
SNMP Enable | Disabled
Screen Saver | On (AJA Logo)
Display Intensity ~ 6 ~ .72
Fan Speed ~ 3 ~ .22
UPnP Host | Enable
UPnP Proxy | Enable`},
Video:{p:105,g:'VIDEO',note:'In the FS4 manual this picture carries the name FS-HDR.',net:['*aja-fs-HDR'],w:'Picture settings for the whole unit, such as the frame rate, genlock and the 3G inputs.',r:`Output Frame Rate | 59/29/23
Genlock source | Reference
HDMI Mon 2K Crop | Off
HDMI RGB Range | Full
`+[1,3,5,7].map(i=>`SDI${i} 3G Detect | Auto Detect
SDI${i+1} Input Protect | Normal`).join('\n')},
Audio:{p:106,g:'AUDIO',end:1,w:'Sound settings for the whole unit: MADI and sample rate conversion.',r:`MADI Output Mode | 64ch
`+[1,2,3,4,5,6,7,8].map(i=>`SDI${i} In SRC Mode | Auto`).join('\n')+`
AES SRC Mode | Auto
MADI BNC SRC Mode | Auto`},
Presets:{p:107,end:1,w:'Store, recall, export and import presets.',pre:[15,'Store'],fac:'Factory Settings'},
Remote:{p:109,g:'REMOTE',w:'Who may operate the unit, the password and the contact inputs and outputs.',r:FS4_REMOTE},
Network:{p:99,over:'Network Configuration',w:'The network address. Without DHCP you can type an address and press Apply.',r:`IP Address Type | DHCP
-
IP Address % 10.9.250.8
Netmask % 255.255.0.0
Default Gateway % 10.9.0.2
! Apply`},
Alarms:{p:101,over:'Alarm Configuration',w:'Choose which alarms the unit shows. You open it with the small gear on the Alarms panel.',r:`Power Supply 1 Alarm | Normal
Power Supply 2 Alarm | Normal
Vid 1 Format Alarm | Normal
Vid 2 Format Alarm | Normal
Vid 3 Format Alarm | Normal
Vid 4 Format Alarm | Normal
Reference Alarm | Normal`},
Firmware:{p:109,w:'Load new software into the unit, or restart it.',conn:['3FF000250','3.0.0.4'],fw:`Current Firmware Version: 3.0.0.4
`+FWT('FS4','[FS4 Update Page]','Use the following to perform a reboot of your FS4: [Reboot]')+`
.Bootloader Version: AJA FS4 V1.0.0.11\nPreboot autoscript Version: FS4 preboot autoscr V1.0.0.0\nStand alone application Version: FS4 SA V2.0.0.3`},
...FS4_WEB([110,110,111,111,112,112,113,113,114,114,114,115,115,116,116],'75% Bars'),
'Vid 1/Color':{p:113,g:'VIDEO',t:'Video 1 - Color',w:'Colour correction and the legalizer.',r:`ProcAmp Enable | Off
Color Corrector | Off
Video Legalizer | Off`}}};
WEB.pg['Vid 1/ANC'].t='Video - ANC';WEB.pg['Vid 1/ANC'].note='In the manual this picture was made in 4K mode, with one video channel.';
WEB.pg['EMBED/Delay'].r=WEB.pg['EMBED/Delay'].r.replace('0 Samples (0.0 ms)','48 Samples (1.0 ms)');
