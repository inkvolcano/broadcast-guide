// Web page of the AJA FS1-X, copied from the pictures in the manual, p. 92 to 108. Words and values are the ones in the pictures.
const X1=['ENG000019','0.0.2.9'],X1N=['*aja-fs1-x','*aja-fs1-x','-','Two','10.7.3.71','FS1_13','AJA Ki Pro','AJA Ki Pro','KiPro QA Test'];
const WEB={name:'FS1-X',k:'fs',blue:1,conn:['21F005282','1.1.0.14'],net:['*FS1-X Literary Giant','-','aja-fs2'],menu:'Status,System,Config,Presets,Video Proc,Video Output,Audio Proc,Audio Output,Network,Remote,Firmware',pg:{
Status:{p:[92,97],w:'The settings and signals of the unit at a glance.',st:[{t:'Video',c:[['',['Video 1',`INPUT;SDI1;1080i59.94
OUTPUT;1080i59.94;1080i59.94
Caption Translator;Off;HD CC Not Detected
Proc Amp;Off
Color Corrector;Off
UFC Custom;Off
Background;Black`],['Video 2',`INPUT;SDI2;525i59.94
OUTPUT;Follow INPUT;No Output
Caption Translator;Off;Pass through`]],['',['Video Output',`SDI 1;Vid 1
SDI 2;Vid 2
Fiber 1;Vid 1
Fiber 2;Vid 2
HDMI;Vid 1
Composite/Component;Vid 1`],['Genlock-FRC',`Genlock Source;Reference - 1080i59.94
FRC Option;Present: Bypass`]]]},{t:'MADI',c:[['',['MADI Inputs',`MADI BNC;64ch;Absent
MADI Fiber;64ch;Absent`]],['',['MADI Outputs',`MADI BNC;64ch
MADI Fiber;64ch`]]]},{t:'Audio Output',c:[['',['',`Global Audio Output;Off
SDI 1;SDI1
SDI 2;SDI2
Fiber 1;Fiber1
Fiber2;Fiber2`]],['',['',`HDMI;HDMI
MADI;MADI BNC
MADI Fiber;MADI Fiber
AES;AES/EBU
Analog;Analog`]]]}]},
System:{p:99,g:'SYSTEM',end:1,conn:['21F005282','1.1.0.6'],w:'Settings for the whole unit, such as formats, audio level, genlock and frame rates.',r:`Analog In Format | SMPTE(YPbPr)
Cmponent Out Format | SMPTE(YPbPr)
Analog Audio Std | +24 dBu
SDI1 3G Detect | Dual Stream
SDI2 Input Protect | Normal
Fiber1 3G Detect | Dual Stream
Fiber2 Input Protect | Normal
Genlock source | Reference
Output Frame Rates | 59.94 / 23.98
FRC Enable | Enable
NTSC Standard | NTSC
Composite Downconv | Crop
HDMI RGB Range | Full
AES/EBU SRC Mode | Auto
MADI BNC Out | 64ch`},
Config:{p:98,g:'CONFIG',conn:X1,net:X1N,w:'The name of the unit, SNMP, hidden menus, display, fan and UPnP.',r:`System Name = aja-fs1-x
SNMP Enable | Disabled
Hidden Menus | Hide Inactive
Screen Saver | On (AJA Logo)
Display Intensity ~ 6 ~ .72
Fan Speed ~ 10 ~ 1
UPnP Host | Enable
UPnP Proxy | Enable`},
Presets:{p:101,end:1,conn:X1,net:X1N,w:'Store, recall, export and import presets.',pre:[25,'Store',{3:'Small Sidebars'}],fac:'Factory Settings'},
'Video Proc':{p:103,g:'VIDEO',end:1,conn:X1,net:X1N,w:'Inputs, output format, timing and picture settings.',r:`Vid 1 Input | SDI1
Vid 2 Input | SDI2
Video Output Format | 1080i50
Vid 1 Output Mode | Normal
Vid 1 Loss of Input | Black
Vid 2 Loss of Input | Black
Vid 1 Output Timing H ~ 0 pixels ~ 0
Vid 1 Output Timing V ~ 0 lines ~ .5
Vid 1 Frame Delay ~ 0 Frames ~ 0
Vid 2 Output Timing H ~ 0 pixels ~ 0
Vid 2 Output Timing V ~ 0 lines ~ .5
Vid 2 Frame Delay ~ 0 Frames ~ 0
Background Fill | Black
Upconvert Mode | 4x3 Pillar
Downconvert Mode | Crop`},
'Video Output':{p:104,g:'OUTPUT',conn:X1,net:X1N,w:'Which video channel goes to which output.',r:`SDI1 Video Out | Vid 1
SDI2 Video Out | Vid 2
Fiber1 Video Out | Vid 1
Fiber2 Video Out | Vid 2
HDMI Video Out | Vid 1
Analog | Vid 1
SDI1 3G Config | 3 Gb Level A
SDI2 3G Config | 3 Gb Level A
Fiber1 3G Config | 3 Gb Level A
Fiber2 3G Config | 3 Gb Level A`},
'Audio Proc':{p:105,g:'AUDIO',end:1,conn:X1,net:X1N,w:'Level, phase and delay of each sound input.',r:['SDI1','SDI2','Fiber1','Fiber2'].map(s=>`${s} Level | Unity
${s} Phase | Unity
${s} Delay | Global${s=='Fiber2'?'':`
${s} Delay Global ~ 0 Smpls ~ .05`}`).join('\n')},
'Audio Output':{p:106,g:'AUDIO',end:1,conn:X1,net:X1N,w:'Which sound goes to which output. With Map you choose it channel by channel.',r:`SDI1 Audio Out | SDI1
SDI2 Audio Out | SDI2
Fiber1 Audio Out | Fiber1
Fiber2 Audio Out | Fiber2
AES Audio Out | Analog
MADI BNC Audio Out | Map
`+[1,2,3,4,5,6,7,8,9].map(i=>`+MADIBNC Output Ch ${i} | ${i%2?'AES Ch 1':'MADIBNC Ch '+i}`).join('\n')},
Network:{p:94,over:'Network Configuration',conn:['21F005282','1.1.0.6'],w:'The network address. Without DHCP you can type an address and press Apply.',r:`IP Address Type | DHCP
-
IP Address % 10.9.250.26
Netmask % 255.255.0.0
Default Gateway % 10.9.0.2
! Apply`},
Alarms:{p:96,over:'Alarm Configuration',conn:['21F005282','1.1.0.6'],w:'Choose which alarms the unit shows. You open it with the small gear on the Alarms panel.',r:`Power Supply Alarm | Normal
Vid 1 Format Alarm | Normal
Vid 2 Format Alarm | Normal
Reference Alarm | Normal`},
Remote:{p:107,g:'REMOTE',conn:X1,net:X1N,w:'Who may operate the unit, the password and the contact inputs and outputs.',r:`Remote Control | Local+Remote
Authentication | Disabled
GPI IN1 Response | No Action
GPI IN2 Response | No Action
GPI IN3 Response | No Action
GPI IN4 Response | No Action
GPI 1 Out | No Action
GPI 2 Out | No Action
GPI 3 Out | No Action
GPI 4 Out | No Action`},
Firmware:{p:108,w:'Load new software into the unit.',conn:['ENG000019','1.0'],fw:`Current Firmware Version: 1.0
`+FWT('FS1-X','[FS1-X Update Page]')}}};
