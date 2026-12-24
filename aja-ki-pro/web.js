// Web page of the AJA Ki Pro, copied from the pictures in the manual, p. 74 to 96. Words and values are the ones in the pictures.
const KPC=`Record Type | Normal
1080p Playback | PsF
In Convert | None
Out Convert | None
SDI Out | File Frmt
Component Output | File Frmt
HDMI Output | File Frmt`;
const WEB={name:'Ki PRO',k:'ki',conn:['2B05091','3.0.0.82'],net:['AJA Ki Pro-2','*AJA Ki Pro-3','Ki Pro Mini-1'],pl:['All Clips'],nogear:1,menu:'Status,Config,Media,Transport,Presets,Network,Wireless,Firmware',pg:{
Status:{p:74,w:'The signals at the inputs and the recording format.',st:KI_ST('AJA Ki Pro-3',`Video Input;SDI
Input Format;525i 29.97
Input Timecode;01:00:32:29
Record Format;525i 29.97  ProRes 422
Audio Input;SDI`)},
Config:{p:75,g:'config',end:1,alt:['Config alarm','with two alarms'],w:'Inputs, outputs and conversion, as in the CONFIG menu of the recorder.',r:KPC},
'Config alarm':{p:89,as:'Config',g:'config',end:1,al:['A/V Mismatch','Genlock Missing'],alt:['Config','without alarms'],w:'Alarms appear in red at the bottom left, on every page.',r:KPC},
Media:{p:78,g:'media',end:1,conn:['2B02942','3.1.0.42'],net:['*AJA Ki Pro-2'],w:'Recording format, playback and formatting, as in the MEDIA menu of the recorder.',r:`Media State | Record-Play
Encode Type | ProRes 422
Play Media | One
Loop Play | Off
Playlist | None
Dropped Frames | Continue
Format Media ! Format D1`},
Transport:{p:80,w:'Record and play from the browser. Show Gang View opens the list of recorders that work together.',tr:['Clip SC1ATK3','D1 99%','Reel 001','00:00:00:00'],btn:'Show Gang View',go:'Gang'},
Gang:{p:[80,81],as:'Transport',w:'Record on several recorders at once. One is the master.',btn:'Hide Gang View',go:'Transport',gang:KI_GANG([['AJA Ki Pro-2','525i 29.97','40 %',0],['AJA Ki Pro-3','525i 29.97','100 %',1],['Ki Pro Mini-1','525i 29.97','94 %',0]],['SC','1','Alpha','A','4'])},
Presets:{p:82,w:'Save, recall, export and import 20 presets.',pl:['All Clips','Test_Playlist'],pre:[20,'Save'],fac:'Factory Settings',all:'Presets #1-20'},
Network:KI_NET(84,'00:0C:17:08:11:EF','DHCP','192.168.1.8','192.168.1.1'),
Wireless:{p:[86,91],over:'Wireless Configuration',end:1,w:'The built-in Wi-Fi of the recorder.',r:`" 802.11 Status
-
802.11 Control | On
802.11 IP Config | DHCP
Hide 802.11 Password | Off
-
802.11 MAC Address = 00:19:88:21:EC:00
802.11 Security | WPA
802.11 IP Address % 0.0.0.0
802.11 Netmask % 0.0.0.0
802.11 Password > NA
Available 802.11 Networks | 
802.11 Network (SSID) >
! Apply`},
'All Clips':{p:88,pl:['All Clips','Test_Playlist'],w:'The clips on the storage module. Double-click a clip to cue it.',cl:{bar:'D1 | 99% | Reel 001',cols:['Name','Format','Duration','Date'],rows:[['SC1ATK1','486i 29.97','00:00:12:23','12/23/11 11:36:22'],['SC1ATK2','486i 29.97','00:00:13:04','12/23/11 11:36:54'],['SC1ATK3','486i 29.97','00:00:07:02','12/23/11 11:37:38'],['SC1ATK4','486i 29.97','00:00:11:10','12/28/11 15:27:42'],['SC1ATK5','486i 29.97','00:00:19:10','12/28/11 15:28:13']],sel:4}},
Phone:{p:96,out:'Phone version',w:'The page as it looks on a phone.',ph:['Clip SC5ATK1','D1 94 %','Reel 001','00:00:00:00']},
Firmware:{p:89,end:1,w:'Load new software into the recorder.',fw:`Current Firmware Version: 3.0.0.82
`+FWT('Ki Pro','Ki Pro Update Page')}}};
