// Web page of the AJA Ki Pro Rack, copied from the pictures in the manual v6.9, p. 57 to 79. Words and values are the ones in the pictures.
const RR=[['SC1ATK1','01:00:00:00','00:00:21:28','16:17:56'],['SC1ATK2','01:00:21:28','00:01:26:05','16:19:44'],['SC1ATK3','01:01:48:01','00:03:14:26','16:23:01'],['SC1ATK4','01:05:02:22','00:03:37:11','16:26:39'],['SC1ATK5','01:08:39:27','00:02:40:15','16:29:21'],['SC1ATK6','01:11:20:08','00:00:40:26','16:30:03'],['SC1ATK7','01:12:01:03','00:00:12:21','16:30:17'],['SC1ATK8','01:12:13:24','00:01:35:26','16:36:43'],['SC1ATK9','01:13:49:18','00:01:31:01','16:38:20'],['SC1ATK10','01:15:20:17','00:01:03:04','16:39:25'],['SC1ATK11','01:16:23:20','00:00:38:17','16:40:05']].map(([n,a,b,t])=>[n,'1080i 29.97',a,b,'10/12/12 '+t,'ProRes 422']);
const WEB={name:'Ki PRO rack',k:'ki',fold:1,conn:['6B007378','6.5.0.1'],net:['*AJA Ki Pro Rack','Ultra Tech Writing','-','aja-fs2','aja-fs4','FS1-X'],pl:['All Clips'],menu:'Status,Config,Media,Transport,Presets,Network,Firmware',pg:{
Status:{p:57,fold:0,w:'The signals at the inputs and the recording format.',st:KI_ST('AJA Ki Pro Rack',`Video Input;SDI 1
Input Format;No Input
Input Timecode;01:00:00:00
Record Format;No Input  ProRes 422
Audio Input;SDI
Audio Channels;2 Channels`)},
Config:{p:57,g:'config',end:1,w:'Inputs, outputs and conversion, as in the CONFIG menu of the recorder.',r:`Record Type | Normal
1080p Playback | PsF
In Convert | None
Out Convert | None
SDI 1 Out | File Frmt
SDI 2 Out | File Frmt`},
Media:{p:61,g:'media',end:1,alt:['Media playlist','with a playlist chosen'],w:'Recording format, playback and formatting, as in the MEDIA menu of the recorder.',r:`Media State | Record-Play
Rollover | OFF
Encode Type | ProRes 422
Play Media | One
Loop Play | Off
Playlist | None`},
'Media playlist':{p:76,as:'Media',g:'media',end:1,noside:1,pl:['All Clips','TEST PLAYLIST «'],alt:['Media','without a playlist'],w:'Set Play Media to Playlist and choose the list under Playlist. The « sign marks the chosen list.',r:`Media State | Record-Play
Encode Type | ProRes 422
Play Media | Playlist
Loop Play | Off
Playlist | TEST PLAYLIST
Format Media ! Format D1`},
Transport:{p:63,w:'Record and play from the browser. Show Gang View opens the list of recorders that work together.',tr:['Clip N/A','D1 99%','Reel 001','00:00:00:00'],btn:'Show Gang View',go:'Gang'},
Gang:{p:[65,72],as:'Transport',w:'Record on several recorders at once. One is the master. This is the picture on p. 72.',btn:'Hide Gang View',go:'Transport',gang:KI_GANG([['AJA Ki Pro Rack','1080i 29.97','99 %',1],['AJA Ki Pro Ultra','1080i 29.97','72 %',0,'Use: Master Name']],['SC','1','Alpha','A','12'])},
Presets:{p:[65,66],w:'Save, recall, export and import 20 presets. Click a name to change it.',pre:[20,'Save'],fac:'Factory Settings',facn:['Factory Reset','Reset'],all:'Presets #1-20'},
Network:KI_NET(67,'00:0C:17:22:1A:DE','DHCP','10.9.250.52','10.9.0.2','255.255.0.0'),
'All Clips':{p:[69,75],net:['*AJA Ki Pro Rack','AJA Ki Pro Ultra','-','aja-fs2','aja-fs4','FS1-X'],pl:['All Clips','Playlist1'],npl:'Test Playlist',alt:['Data-LAN','copying over the network'],w:'The clips on the storage module. Press + beside Playlists to make a list. Yellow clips are in another file type than the one set.',cl:{bar:'D2 | 99% | Reel 001 | ⇄ | ⏏',cols:KI_COLS,y:3,ctl:1,rows:[['SC1ATK6','01:00:42:15','00:00:08:14','14:55:17',1],['SC1ATK7','01:00:50:29','00:00:04:06','14:55:24',1],['SC1ATK8','01:00:55:05','00:00:10:27','14:55:37',1],['SC1ATK9','01:01:06:02','00:00:07:04','15:00:59'],['SC1ATK10','01:01:13:06','00:00:04:03','15:01:06'],['SC1ATK11','01:01:17:09','00:00:07:05','15:01:15']].map(([n,a,b,t,y])=>[n,'1920x1080i29.97',a,b,'12/05/16 '+t,y?'DNx HQX/220x':'ProRes 422HQ']),sel:5}},
'Data-LAN':{p:78,as:'All Clips',net:['*AJA Ki Pro Rack'],alt:['Upload','during an upload'],w:'With Media State on Data-LAN you can copy clips to and from the recorder.',cl:{up:1,bar:'D1 | 85% | Reel 001',cols:KI_COLS,rows:RR,sel:10,ctl:1}},
Upload:{p:79,as:'All Clips',net:['*AJA Ki Pro Rack'],alt:['All Clips','the clip list'],w:'During an upload the page shows the speed, the time left and how far it is.',cl:{up:['SC1ATK12.mov','31.0 GB','377.7 Mbit/s | 00:08:26 | 23 % | 7.1 GB / 31.0 GB'],bar:'D1 | 79% | Reel 001',cols:KI_COLS,rows:RR,sel:10,ctl:1}},
Firmware:{p:70,fold:0,w:'Load new software into the recorder.',fw:`Bootloader Version: AJA Ki Pro Rack V01.01.02.00
Current Firmware Version: 6.5.0.1
`+FWT('Ki Pro Rack','[Ki Pro Rack Update Page]')}}};
