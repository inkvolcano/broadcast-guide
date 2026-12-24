// Web page of the AJA FS1, copied from the pictures in the manual, PDF p. 87 to 112. Words and values are the ones in the pictures.
// Two settings on one line are split by ||
const WEB={name:'FS1',k:'f1',title:'MasterControl-fs1',ip:'10.6.250.35',conn:['2F4754','2.2.0.45'],menu:'Status,Audio and Video I/O,Audio Control,Convert Mode,Genlock Control,ProcAmp Control,Caption,Presets,Miscellaneous,Test Signals,Network,SNMP,Update Firmware',pg:{
Status:{p:[87,88],w:'The most used settings and the formats at a glance.',r:`Input Format: = No Input || Output Format: = 1080i 59.94
Video Input: | SDI 1 || SDI 2 Output: | Normal
Audio Input: | AES unbal || Component Output: | Normal
Audio Follow Video: | On`},
'Audio and Video I/O':{p:89,w:'Inputs, outputs and formats of picture and sound.',r:`Input Format: = No Input || Output Format: | HD 1080i 59.94
Video In: | SDI 1 || NTSC Standard: | NTSC
Audio In: | Stereo Map || Frame Rate: | 59.94 / 23.98
Component In Format: | SMPTE(YPbPr) || Component Out Format: | SMPTE(YPbPr)
Analog Audio Standard: | +24 dBu || Embedded Audio Out: | On
Freeze Output: | Off || SDI 2 Output: | Normal
Audio Follow Video: | On || Component Output: | Normal
Side Bar Keyer Source: | Off || Sidebar Edge: ~ 0 ~ .5
Loss of Input: | Black`},
'Audio Control':{p:93,w:'Level, phase, source and delay of the eight sound channels.',au:1},
'Convert Mode':{p:95,w:'How the picture is converted between SD and HD.',r:`Upconvert Mode: | Full Screen || Downconvert Mode: | Letterbox
SD Aspect Ratio: | Off || Downconvert AFD Default: | Hold Last
AFD Out SDI1: | Off || AFD Out SDI2: | Off`},
'Genlock Control':{p:98,w:'What the unit locks to, and the timing of the output.',r:`Genlock Source Select: | Reference
Horizontal Output Timing: ~ 1958 pixels ~ .9
Horizontal Output Fine Timing: ~ 115 ~ 1
Vertical Output Timing: ~ -198 lines ~ .32`},
'ProcAmp Control':{p:99,w:'Gain, black level, hue and saturation, kept for each video input.',r:`Video In: | SDI 1
ProcAmp Enable: | Off
All ? Reset to Unity
Gain ? Reset to Unity
^ 1.00 ~ .68
Blacklevel ? Reset to Unity
^ 0.0 IRE ~ .51
Hue ? Reset to Unity
^ 0 degrees ~ .51
Saturation ? Reset to Unity
^ 1.00 ~ .68`},
Caption:{p:100,w:'What happens to closed captions.',r:`Caption Translator: | Off || Upconvert Line 21: | Blank
Captioning Status: = Not Present`},
Presets:{p:101,w:'Save, recall, export and import ten presets.',pre:[10,'Save',['','MyPstOne','MyPstTwo','MyPstThree','PstFour','PstFive','PstSix','PstSeven','PstEight','PstNine','PstTen']],msg:'Presets Saved Successfully'},
Miscellaneous:{p:103,w:'ID light, screen saver, name, contacts, lock, password and factory reset.',r:`Identify LED: | Off
Screen Saver: | AJA Logo
System name: > MasterControl-fs1 > Apply
GPI In 1 Response: | Recall Pst 1
GPI In 2 Response: | Recall Pst10
GPI 1 Out: | No Action
GPI 2 Out: | No Action
Front Panel Lock Out: | Unlocked
Authentication: | Basic | Current setting: Disabled
Set Password: >
Confirm Password: > > Enable Authentication
Display Intensity: ~ 6 ~ .72
! Reset All FS1 Parameters To Factory Values`},
'Test Signals':{p:109,w:'The built-in test picture and test tone.',r:`Video SG: | 100%Bars || Audio SG: | 1 kHz`},
Network:{p:110,mac:'00:0C:17:00:12:92',w:'The network address, and other AJA units on the same network.',r:`IP Address Type: | Static Addr
IP Address: % 10.6.250.35
Netmask: % 255.255.0.0
Default Gateway: % 10.6.0.2
Update Network Settings: > > Update
-`,av:[['Available FS1s:','click to refresh',['HB Test','Jims FS1','MasterControl-fs1','MasterControl-fs1','Steve to the T']],['Others:','',['AJA Ki Pro','Blaushez Ki Pro','Jim KiPro','Jims Ki Pro Mini','Steve']]]},
SNMP:{p:112,w:'Where the unit sends its SNMP messages.',r:`SNMP Enable: | Enable Both
Trap Receivers: =
IP 1: > 192.168.0.3 || Port 1 > 162
IP 2: > 192.168.0.3 || Port 2 > 162
Update: > > Submit`},
'Update Firmware':{p:112,no:'The manual has no picture of this screen in this chapter. It says that the steps are in chapter 3, Installation.'}}};
