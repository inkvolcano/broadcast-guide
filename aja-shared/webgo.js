// Screens that look the same on the web pages of the AJA Ki Pro GO and GO2 (manuals p. 44 to 55). Values are the ones in the pictures.
const GO_LCD=(tc,x)=>({b:'FUNC',knob:['JOG','Clips'],tc,list:['USB Port 1','USB Port 2','USB Port 3','USB Port 4','USB Port 5','SMB'],...x});
const GO_CFG=(e3,gl,tc,name,date,ser,ver)=>[1,2,3,4].map(i=>`Enable Channel ${i} | ${i>2?e3:'Enable'}
Video Input ${i} | SDI ${i}
Audio Input ${i} | Follows Video`).join('\n')+`
Loss of Video | Record Last Frame
SDI Monitor Channel | All Channels
HDMI Monitor Channel | All Channels
UI Monitor Channel | Channel 1
Headphone Audio | Channel 1
Super Out | Off
Screen Overlay Opacity | 75%
Time Code Size | Normal TC Size
3G SDI Level | Level B
HDMI/EDID Override | Auto
Inter/PsF Override | Auto
Progressive Playback | Progressive
Genlock Source | ${gl}
Analog Audio | +24dBu
Timecode In | Timecode Value
Timecode Value | ${tc}
Timecode Value Type | NDF
System Name = ${name}
Date/Time > ${date} > Apply
Time Zone | GRASS VALLEY
Daylight Savings | ON
FUNC Button | Playback Media Source
Screen Dimmer ~ 10 minutes ~ .16
Screen Brightness ~ 6 ~ .72
Serial Number = ${ser}
Software Version = ${ver}`;
const GO_CH=(i,n)=>[`Channel ${i} Clip Name = ${n}
Channel ${i} Encode Quality | Medium
Channel ${i} Encode Bit Depth | 8-bit
Channel ${i} Encode Sampling | 4:2:0`,`Channel ${i} Encode B-frames ~ 0 ~ 0
Channel ${i} Primary Rec Dest | USB Port ${i}
Channel ${i} Backup Rec Dest | None`];
const GO_MED=(a,ch3,mins,clip,loop)=>`${a}${ch3}
${GO_CH(4,'Clip').join('\n')}
${mins}
${clip}
`+[1,2,3,4,5].map(i=>`USB Port ${i} Media Path = /AJA/`).join('\n')+`
SMB Server and Share = Enter the server address and share name separated by a / character: 10.1.2.3/<share name>
SMB Network Record Path = /AJA/
SMB Dialect | Auto
Domain = Enter the Windows domain or clear the field for none
Domain Username = Enter the username or clear the field for none or guest
Domain Password > Enter the SMB mount password or clear > Save Password
Playback Media Source | USB Port 1
Playback Type | Clip
Loop Playback | ${loop}
`+[1,2,3,4,5].map(i=>`Format USB Port ${i} Media | KEEP MEDIA`).join('\n')+`
Format All USB Media | KEEP MEDIA`;
const GO_NET={'Network':{p:53,over:'Network Configuration',alt:['Network static','with a fixed address'],w:'With DHCP the network gives the address.',r:`IP Address Type | DHCP
-
IP Address % To be determined by DHCP
Subnet Mask % To be determined by DHCP
Gateway % To be determined by DHCP
-
MAC Address % 00:0C:17:88:1C:34`},
'Network static':{p:53,as:'Network',over:'Network Configuration',alt:['Network','with DHCP'],w:'With Static you type an address yourself. Press Apply, and then Confirm.',ask:'Network Change Confirmation',askt:`Update the undefined to the following:
Address Type : Static
IP Address: 10.9.250.33
Netmask: 255.255.0.0
Gateway: 10.9.0.2`,r:`IP Address Type | Static
-
IP Address > 10.9.250.33
Subnet Mask > 255.255.0.0
Gateway > 10.9.0.2
! Apply
-
MAC Address % 00:0C:17:88:1C:34`},
Alarm:{p:45,over:'Alarm Details',al:['~No Video Input'],w:'Click an alarm to see what it means. Clear Alarms removes old alarms. Active alarms always stay.',ald:['No Video Input','No SDI input detected']}};
const GO_CL='USB Port 1 ⌄ /AJA/ | 99% | Volume (No Name)',GO_PRE={pre:[20,'Save',{1:'Preset 1-baseline',2:'Preset 2 test high',3:'Preset 3 test low'}],fac:'Factory Settings',facn:['Factory Reset','Reset'],all:'Presets #1-20'};
const GO_NAMES=(a,n)=>[...a.map((x,i)=>[`Channel ${i+1} Clip Name:`,x]),['Clip Number:',n]];
