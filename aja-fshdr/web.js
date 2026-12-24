// Web page of the AJA FS-HDR, copied from the pictures in the manual, p. 124 to 148. Words and values are the ones in the pictures.
const WEB={name:'FS|HDR',k:'fs',blue:1,conn:['3FF001103','4.3.0.25'],net:['*aja-fs-HDR','-','aja-fs4','Ki Pro Ultra Plus','Ki Pro Ultra'],menu:FS4_MENU('Status,Config,Video,Audio,Presets,User LUTs,Remote,Network,Firmware','Vid 1 9CharName'),pg:{
Status:{p:[128,129],net:['*AJA FS-HDR','-','ColorBox-297','Ki Pro Ultra Plus',"Paulie's GO",'AJA Ki Pro GO2'],alt:['Status 4K','4K/UHD mode'],w:'The settings and signals of all four channels at a glance.',st:[{t:'HD/SD 4 Channel Mode',c:[['',['Vid 1',`Channel Name;Cam 1
INPUT;SDI1;1080i5994
OUTPUT;Follow INPUT;1080i5994
Transform;Off
Caption Translator;Off;HD CC Not Detected
Proc Amp;Off
UFC Custom;Off;Off
Background;Black
Override VPID;Off`],['Vid 3',`Channel Name;Cam 3
INPUT;SDI3;1080i5994
OUTPUT;Follow INPUT;1080i5994
Transform;Colorfront Engine-TV
INPUT Dynamic Range & Gamut TV;HLG BT.2020
OUTPUT Dynamic Range & Gamut TV;SDR BT.709
Colorfront Engine TV;Adjust
Caption Translator;Off;HD CC Not Detected
Proc Amp;Off
UFC Custom;Off;Off
Background;Black
Override VPID;Off`]],['',['Vid 2',`Channel Name;Cam 2
INPUT;SDI2;1080i5994
OUTPUT;Follow INPUT;1080i5994
Transform;User LUT
User LUT;Unity
Caption Translator;Off;HD CC Not Detected
Proc Amp;Off
UFC Custom;Off;Off
Background;Black
Override VPID;Off`],['Vid 4',`Channel Name;.
INPUT;SDI4;1080i5994
OUTPUT;Follow INPUT;1080i5994
Transform;NBCU LUT
NBCU LUT;Unity
Caption Translator;Off;HD CC Not Detected
Proc Amp;Off
UFC Custom;Off;Off
Background;Black
Override VPID;Off`]]]},...FS4_LOW('1080i5994','1080i5994','1080i5994','MADI Fiber In','64ch')]},
'Status 4K':{p:130,as:'Status',alt:['Status','four channel mode'],w:'The status page when the unit works as one 4K channel.',st:FS4_4K('BT.2020','HLG','MADI Fiber In','64ch','Transform;Off\n')},
Config:{p:131,g:'CONFIG',w:'The name of the unit, HD or 4K mode, SNMP, display, fan and UPnP.',r:`System Name = aja-fs-HDR
FS-HDR Mode | HD/SD
SNMP Enable | Disabled
Screen Saver | On (AJA Logo)
Display Intensity ~ 6 ~ .72
Fan Speed ~ 10 ~ 1
UPnP Host | Enable
UPnP Proxy | Enable`},
Video:{p:133,g:'VIDEO',w:'Picture settings for the whole unit, such as the frame rate, genlock and the 3G inputs.',r:`Output Frame Rate | 59/29/23
Genlock source | Reference
HDMI Mon 2K Crop | Off
HDMI RGB Range | Full
Monitor Map | Vid1 Output
`+[1,3,5,7].map(i=>`SDI${i} 3G Detect | Auto Detect
SDI${i+1} Input Protect | Normal`).join('\n')},
Audio:{p:134,g:'AUDIO',w:'Sound settings for the whole unit: MADI, sample rate conversion and the stereo mixers.',r:`MADI Output Mode | 64ch
`+[1,2,3,4,5,6,7,8].map(i=>`SDI${i} In SRC Mode | Auto`).join('\n')+`
AES SRC Mode | Auto
MADI BNC SRC Mode | Auto
MADI Fiber SRC Mode | Auto
Mix Down 1 Mode | Off
Mix Down 2 Mode | Off
Mix Down Reset | Choose Mixer
Global Audio Out | Off
Reset Mapped Output | Choose a Map`},
Presets:{p:135,end:1,w:'Store, recall, export and import presets.',pre:[15,'Store'],fac:'Factory Settings'},
'User LUTs':{p:137,end:1,w:'Load up to ten 3D LUT files, and set the colour space and range of each. This exists only on the web page.',lut:1,r:`LUT File #1 @ RedPass.cube @ 1
+In Colorspace | BT.709
+Out Colorspace | BT.709
+In Range | SMPTE.Full
+Out Range | SMPTE.Full
+Transfer Characteristic | SDR
LUT File #2 @ GreenPass.cube
LUT File #3 @ BluePass.cube
LUT File #4 @ Unity.cube`,o:{'In Colorspace':['BT.709','BT.2020'],'Out Colorspace':['BT.709','BT.2020'],'In Range':['SMPTE.Full','SMPTE.Narrow'],'Out Range':['SMPTE.Full','SMPTE.Narrow'],'Transfer Characteristic':['SDR','PQ','HLG']}},
Remote:{p:139,g:'REMOTE',w:'Who may operate the unit, the password and the contact inputs and outputs.',r:FS4_REMOTE},
Network:{p:126,over:'Network Configuration',w:'The network address. Without DHCP you can type an address and press Apply.',r:`IP Address Type | DHCP
-
IP Address % 192.168.1.249
Netmask % 255.255.255.0
Default Gateway % 192.168.1.254
! Apply`},
Alarms:{p:128,over:'Alarm Configuration',w:'Choose which alarms the unit shows. You open it with the small gear on the Alarms panel.',r:`Power Supply 1 Alarm | Suppress
Power Supply 2 Alarm | Normal
Vid 1 Format Alarm | Normal
Vid 2 Format Alarm | Normal
Vid 3 Format Alarm | Normal
Vid 4 Format Alarm | Normal
Reference Alarm | Normal`},
Firmware:{p:140,end:1,w:'Load new software into the unit, or restart it.',conn:['3FF000250','4.1.0.40'],fw:`Current Firmware Version: 4.1.0.40
`+FWT('FS|HDR','[FS|HDR Update Page]','Use the following to perform a reboot of your FS-HDR: [Reboot]')+`
.Bootloader Version: AJA FS-HDR V1.0.0.0\nPreboot autoscript Version: FS-HDR preboot autoscr V1.0.0.0\nStand alone application Version: FS-HDR SA V1.0.0.1
.Colorfront Transform Processing Version - 170
.Colorfront Engine Program Version - 44646`},
...FS4_WEB([141,141,142,142,143,143,144,145,145,146,146,147,147,148,148],'SDR Bars 75%'),
'Vid 1/Color':{p:144,g:'VIDEO',end:1,t:'Video 1 - Color',w:'Colour correction and the conversion between SDR and HDR. More settings appear with each Transform.',r:`ProcAmp Enable | Off
Transform | Colorfront Engine-Live
+Dyn Range&Gamut IN | SDR BT.709 100 Nits
+Dyn Range&Gamut OUT | SDR BT.709 100 Nits
+SDR Preview | Off
+Colorfront Engine | Adjust
+HDR Amount ~ 0.000 ~ .5
+Amb Light Comp ~ 0.000 ~ .5`}}};
WEB.pg['EMBED/Level'].r+='\nSDI2 Phase | Unity';WEB.pg['EMBED/Delay'].r+='\nSDI5 Delay | Global';
