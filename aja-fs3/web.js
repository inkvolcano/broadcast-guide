// Web page of the AJA FS3, copied from the pictures in the manual, p. 72 to 84. Words and values are the ones in the pictures.
const WEB={name:'FS3',k:'fs',blue:1,conn:['ENG000007','1.1.0.1'],net:['*aja-fs3','-','aja-fs2','FS1-X Literary Giant'],menu:'Status,System,Config,Presets,Video,Audio,Network,Remote,Firmware',pg:{
Status:{p:[72,76],w:'The settings and signals of the unit at a glance.',st:[{t:'Video',c:[['',['Video',[`INPUT;SDI1;1080i59.94
OUTPUT;UHD2160p5994;UHD2160p5994
Caption Translator;Off;HD CC Not Detected
Background;Matte
Freeze Output;Off`,`Proc Amp;Off
Color Corrector;Off
UFC Custom;Off
Output Scan Format;Interleave`]],['Genlock',`Genlock Source;Reference - 1080i59.94`]]]},{t:'Audio Output',c:[['',['',[`Global Audio Output;Off
SDI 1;SDI1
SDI 2;SDI2`,`
SDI 3;Fiber1
SDI 4;Fiber2`]]]]}]},
System:{p:77,g:'SYSTEM',w:'Settings for the whole unit: 3G inputs, genlock and frame rates.',r:`SDI1 3G Detect | Auto Detect
SDI2 Input Protect | Normal
Fiber1 3G Detect | Auto Detect
Fiber2 Input Protect | Normal
Genlock source | Reference
Output Frame Rates | 59.94 / 23.98`},
Config:{p:78,g:'CONFIG',w:'The name of the unit, SNMP, hidden menus, display, fan and UPnP.',r:`System Name = aja-fs3
SNMP Enable | Disabled
Hidden Menus | Hide Inactive
Screen Saver | On (AJA Logo)
Display Intensity ~ 6 ~ .72
Fan Speed ~ 1 ~ 0
UPnP Host | Enable
UPnP Proxy | Enable`},
Presets:{p:80,end:1,w:'Store, recall, export and import presets.',pre:[15,'Store'],fac:'Factory Settings'},
Video:{p:82,g:'VIDEO',end:1,w:'Input, output format and timing of the picture.',r:`Input | SDI1
Video Output Format | UHD2160p5994
Output Scan Format | Interleave
Output Mode | Normal
Loss of Input | Black
Output Timing H ~ 0 pixels ~ 0
Output Timing V ~ 0 lines ~ .5
Frame Delay ~ 0 Frames ~ 0`},
Audio:{p:83,g:'AUDIO',end:1,w:'Level, phase and delay of each sound input.',r:['SDI1','SDI2'].map(s=>`${s} Level | Unity
${s} Phase | Unity
${s} Delay | Global
${s} Delay Global ~ 0 Smpls ~ .05`).join('\n')},
Network:{p:74,over:'Network Configuration',w:'The network address. Without DHCP you can type an address and press Apply.',r:`IP Address Type | DHCP
-
IP Address % 10.9.250.37
Netmask % 255.255.0.0
Default Gateway % 10.9.0.2
! Apply`},
Alarms:{p:76,over:'Alarm Configuration',w:'Choose which alarms the unit shows. You open it with the small gear on the Alarms panel.',r:`Power Supply Alarm | Normal
Video Format Alarm | Normal
Reference Alarm | Normal`},
Remote:{p:84,g:'REMOTE',w:'Who may operate the unit, the password and the contact inputs and outputs.',r:`Remote Control | Local+Remote
Authentication | Disabled
GPI IN1 Response | No Action
GPI IN2 Response | No Action
GPI IN3 Response | No Action
GPI IN4 Response | No Action
GPI 1 Out | No Action
GPI 2 Out | No Action
GPI 3 Out | No Action
GPI 4 Out | No Action`},
Firmware:{p:84,w:'Load new software into the unit.',fw:`Current Firmware Version: 1.1.0.1
`+FWT('FS3','[FS3 Update Page]')}}};
