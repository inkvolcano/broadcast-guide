// Web page of the AJA Ki Pro Quad, copied from the pictures in the manual v5.2r3, p. 60 to 80. Words and values are the ones in the pictures.
const QR=[['SC1ATK1','1920x1080i29.97','01:00:00:00','00:00:07:22','03/05/13 00:56:07','ProRes 422HQ'],['SC1ATK2','1920x1080i29.97','01:00:07:22','00:00:24:02','03/05/13 00:57:42','ProRes 422HQ'],['SC1ATK3','1920x1080i29.97','01:00:31:24','00:00:12:04','03/05/13 00:57:58','ProRes 422HQ'],['SC1ATK4','1920x1080i29.97','01:00:43:28','00:00:20:24','03/05/13 00:58:23','ProRes 422HQ']],QC=`Record Type | Normal
Progressive Playback | PsF
In Convert | None
Out Convert | None
SDI Out | SDI 1 YCbCr`;
const WEB={name:'Ki PRO quad',k:'ki',conn:['4K000253','5.0.0.116'],net:['*AJA Ki Pro Quad'],pl:['All Clips'],nogear:1,menu:'Status,Config,Media,Transport,Presets,Network,Firmware',pg:{
Status:{p:60,w:'The signals at the inputs and the recording format.',st:KI_ST('AJA Ki Pro Quad',`Video Input;SDI 1 YCbCr
Input Format;1920x1080i 29.97
Input Timecode;01:00:00.00
Record Format;1920x1080i 29.97  ProRes 422HQ
Audio Input;SDI
Audio Channels;2 Channels`)},
Config:{p:61,g:'config',end:1,alt:['Config alarm','with an alarm'],w:'Inputs, outputs and conversion, as in the CONFIG menu of the recorder.',r:QC},
'Config alarm':{p:71,as:'Config',g:'config',end:1,al:['~2 Channel Format'],alt:['Config','without an alarm'],w:'Alarms appear at the bottom left, on every page.',r:QC},
Media:{p:64,g:'media',end:1,alt:['Media playlist','with a playlist chosen'],w:'Recording format, playback and formatting, as in the MEDIA menu of the recorder.',r:`Media State | Record-Play
Rollover | OFF
Encode Type | ProRes 422HQ
Play Media | One
Loop Play | Off`},
'Media playlist':{p:77,as:'Media',g:'media',end:1,noside:1,pl:['All Clips','TEST PLAYLIST «'],alt:['Media','without a playlist'],w:'Set Play Media to Playlist and choose the list under Playlist. The « sign marks the chosen list.',r:`Media State | Record-Play
Encode Type | ProRes 422
Play Media | Playlist
Loop Play | Off
Playlist | TEST PLAYLIST
Format Media ! Format D1`},
Transport:{p:66,w:'Record and play from the browser. Show Gang View opens the list of recorders that work together.',tr:['Clip SC1ATK1','S1 99%','Reel 001','01:00:07.21'],btn:'Show Gang View',go:'Gang'},
Gang:{p:[67,74],as:'Transport',w:'Record on several recorders at once. One is the master.',gang:KI_GANG([['AJA Ki Pro-2','525i 29.97','40 %',0],['AJA Ki Pro-3','525i 29.97','100 %',0],['Ki Pro Mini-1','525i 29.97','94 %',1]],['SC','1','Alpha','A','7'])},
Presets:{p:[68,78],end:1,w:'Save, recall, export and import 20 presets. Click a name to change it.',pre:[8,'Save'],fac:'Factory Settings',facn:['Factory Reset','Reset']},
Network:KI_NET(69,'00:0C:17:2E:00:03','Static','192.168.0.2','192.168.0.1','255.255.255.0','>'),
'All Clips':{p:[71,76],npl:'Demo',alt:['Data-LAN','copying over the network'],w:'The clips on the SSD. Press + beside Playlists to make a list.',cl:{bar:'S1 | 99% | Reel 001 | ⇄ | ⏏',cols:KI_COLS,rows:QR,sel:-1}},
'Data-LAN':{p:79,as:'All Clips',alt:['All Clips','the clip list'],w:'With Media State on Data-LAN you can copy clips to and from the recorder.',cl:{up:1,bar:'S1 | 99% | Reel 001 | ⇄ | ⏏',cols:KI_COLS,rows:QR,sel:-1}},
Firmware:{p:72,name:'Ki PRO',w:'Load new software into the recorder.',fw:`Current Firmware Version: 5.0.0.116
`+FWT('Ki Pro Quad','Ki Pro Quad Update Page')}}};
