// Web page of the AJA FS2, copied from the pictures in the manual v3.0r1, p. 84 to 98. Words and values are the ones in the pictures.
// Rows: "Name | value" list, "Name = value" text, "Name ~ value ~ place" slider, "Name # value" list that is grey.
const WEB={name:'FS2',k:'fs',conn:['1FF000637','2.0.0.22'],net:['*aja-fs2'],menu:'Status,System,Config,Presets,Output,Video 1,Audio 1,Video 2,Audio 2,Network,Remote,Firmware',pg:{
Status:{p:[84,89],w:'The settings and signals of both processors at a glance.',st:[{c:[['Processor 1',['Video 1',`IN;SDI1;No Input
Caption Xlator;Off;No Input
Proc Amp;Off
Color Corrector;Off
UFC Custom;On
Background;Black
OUT;Follow INPUT;1080i59.94`],['Audio 1',`IN;Stereo Map
Dolby Framer;Off`]],['Processor 2',['Video 2',`IN;SDI2;No Input
Caption Xlator;Off;No Input
Proc Amp;Off
Color Corrector;Off
UFC Custom;Off
Background;Black
OUT;Follow INPUT;1080i59.94`],['Audio 2',`IN;AES/EBU
Dolby Framer;Off`]]]},{c:[['',['',`Genlock Source;Reference - No Input`]]]},{c:[['',['SDI Output',`SDI 1;Processor1
SDI 2;Processor2
Fiber 1;Processor1
Fiber 2;Processor2`]],['',['Other Output',`HDMI;Processor1
Component;Processor1
Composite;Processor1`]]]}]},
System:{p:90,g:'SYSTEM',end:1,w:'Settings for the whole unit, such as formats, audio level, genlock and frame rates.',r:`Cmponent In Format | SMPTE(YPbPr)
Cmponent Out Format | SMPTE(YPbPr)
Analog Audio Std | +24 dBu
SDI1 3G Detect | Auto Detect
SDI2 Input Protect | Normal
Fiber1 3G Detect | Auto Detect
Fiber2 Input Protect | Normal
Genlock source | Reference
Frame Rates | 59.94 / 23.98
NTSC Standard | NTSC`},
Config:{p:91,g:'CONFIG',w:'The name of the unit, SNMP, hidden menus, display, fan and UPnP.',r:`System Name = aja-fs2
SNMP Enable | Disabled
Hidden Menus | Hide Inactive
Screen Saver | On (AJA Logo)
Display Intensity ~ 6 ~ .72
Fan Speed ~ 10 ~ 1
UPnP Host | Enable
UPnP Proxy | Enable`},
Presets:{p:93,end:1,w:'Store, recall, export and import presets.',pre:[17,'Store'],fac:''},
Output:{p:95,g:'OUTPUT',end:1,w:'Which processor goes to which output.',r:`SDI1 Video Out | Processor1
SDI2 Video Out | Processor2
Fiber1 Video Out | Processor1
Fiber2 Video Out | Processor2
HDMI Video Out | Processor1
Component Out | Processor1
Composite Out | Processor1
HDMI Audio Out | Ch 1-8
AES/EBU Audio Out | Processor1
Analog Audio Out | Audio1 Ch1-8`},
'Video 1':{p:96,g:'VIDEO',end:1,w:'Input, output format and picture settings of processor 1.',r:`Video1 Input | SDI1
Output Format | Follow INPUT
Video Output Mode | Normal
Background Fill | Black
Loss of Input | Black
Upconvert Mode | 4x3 Pillar
Downconvert Mode | Crop
SD Aspect Ratio | Off
Sidebar Edge ~ 0 ~ 0`},
'Audio 1':{p:97,g:'AUDIO',end:1,w:'Sound input and channel map of processor 1.',r:`Audio Input | Stereo Map
Audio1 Map Ch 1/2 | AES Ch1/2
Audio1 Map Ch3/4 | AES Ch3/4
Audio1 Map Ch5/6 | AES Ch5/6
Audio1 Map Ch7/8 | AES Ch7/8
Audio1 Map Ch9/10 | AES Ch9/10
Audio1 Map Ch11/12 | AES Ch11/12
Audio1 Map Ch13/14 | AES Ch13/14
Audio1 Map Ch15/16 | AES Ch15/16`},
'Video 2':{p:96,no:'The manual only pictures Video 1. It says that both screens hold the video settings of the front panel.'},
'Audio 2':{p:97,no:'The manual only pictures Audio 1. It says that both screens hold the audio settings of the front panel.'},
Network:{p:86,over:'Network Configuration',w:'The network address. Without DHCP you can type an address and press Apply.',r:`IP Address Type | DHCP
-
IP Address % 192.168.1.8
Netmask % 255.255.255.0
Default Gateway % 192.168.1.1
! Apply`},
Alarms:{p:88,over:'Alarm Configuration',w:'Choose which alarms the unit shows. You open it with the small gear on the Alarms panel.',r:`Power Supply Alarm | Suppress
Video1 Format Alarm | Suppress
Video2 Format Alarm | Suppress
Reference Alarm | Suppress`},
Remote:{p:98,g:'REMOTE',end:1,w:'Who may operate the unit, the password and the contact inputs and outputs.',r:`Remote Control # Local+Remote
Authentication | Disabled
GPI IN1 Response | No Action
GPI IN2 Response | No Action
GPI IN3 Response | No Action
GPI IN4 Response | No Action
GPI 1 Out | No Action
GPI 2 Out | No Action
GPI 3 Out | No Action`},
Firmware:{p:98,w:'Load new software into the unit.',conn:['1FF010007','3.0.0.5'],fw:`Current Firmware Version: 3.0.0.5
*NOTE: Upload version v3.x.x.x or later\nVersions earlier than fs2_ver_3.x.x.x will report “Firmware Failed Verification”\n(See README or Manual for more information)
`+FWT('FS2')}}};
