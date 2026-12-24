// Web page of the AJA Ki Pro Mini, copied from the pictures in the manual v4.2, p. 65 to 87. Words and values are the ones in the pictures.
const M5=['4B003056','4.0.0.36'],M6=['4B003056','4.1.0.31'],MC=v=>`Record Type | Normal
1080p Playback | PsF
Super Out | Off
Video Input | ${v}
Audio Input | SDI
Audio Channels | 2 Channels`,MR=n=>[['SC1ATK1','1080p 23.98','00:48:00:04','00:00:06:13','10/01/12 16:29:05','ProRes 422'],['SC1ATK2','1080p 23.98','00:48:00:00','00:00:02:04','10/01/12 16:33:31','ProRes 422'],['SC1ATK3','1080p 23.98','00:48:40:26','00:00:03:01','10/01/12 16:35:51','ProRes 422'],['SC1ATK4','1080p 23.98','00:48:43:09','00:00:17:06','10/01/12 16:44:09','ProRes 422'],['SC1ATK5','1080p 23.98','00:48:57:03','00:00:20:01','10/01/12 16:45:13','ProRes 422'],['SC1ATK6','1080p 23.98','00:49:13:04','00:00:32:18','10/01/12 16:56:48','ProRes 422HQ'],['SC1ATK7','1080p 23.98','00:49:39:10','00:00:14:12','10/01/12 16:57:35','ProRes 422LT'],['SC1ATK8','1080p 23.98','00:49:50:28','00:00:07:03','10/01/12 16:58:52','ProRes 422PX'],['SC1ATK9','1080p 23.98','00:49:56:19','00:00:04:13','10/01/12 17:00:54','ProRes 422PX'],['SC1ATK11','1080i 29.97','01:00:00:00','00:15:44:15','10/03/12 10:54:49','ProRes 422']];
const WEB={name:'Ki PRO mini',k:'ki',conn:['4B000340','3.0.0.82'],net:['AJA Ki Pro-2','AJA Ki Pro-3','*Ki Pro Mini-1'],pl:['All Clips','CP_Playlist1'],nogear:1,menu:'Status,Config,Media,Transport,Presets,Network,Firmware',pg:{
Status:{p:65,w:'The signals at the inputs and the recording format.',st:KI_ST('Ki Pro Mini-1',`Video Input;SDI
Input Format;525i 29.97
Input Timecode;01:00:00:00
Record Format;525i 29.97  ProRes 422
Audio Input;SDI`)},
Config:{p:66,g:'config',end:1,alt:['Config alarm','with two alarms'],w:'Inputs, outputs and conversion, as in the CONFIG menu of the recorder.',r:MC('SDI')},
'Config alarm':{p:77,as:'Config',g:'config',end:1,al:['A/V Mismatch','Genlock Missing'],alt:['Config','without alarms'],w:'Alarms appear in red at the bottom left, on every page.',r:MC('HDMI')},
Media:{p:68,g:'media',end:1,conn:['6B000553','4.1.0.11'],net:['*AJA Ki Pro'],pl:['All Clips'],alt:['Media playlist','with a playlist chosen'],w:'Recording format, playback and formatting, as in the MEDIA menu of the recorder.',r:`Media State | Record-Play
Encode Type | ProRes 422
Play Media | One
Loop Play | Off
Playlist | None`},
'Media playlist':{p:84,as:'Media',g:'media',end:1,noside:1,pl:['All Clips','TEST PLAYLIST «'],alt:['Media','without a playlist'],w:'Set Play Media to Playlist and choose the list under Playlist. The « sign marks the chosen list.',r:`Media State | Record-Play
Encode Type | ProRes 422
Play Media | Playlist
Loop Play | Off
Playlist | TEST PLAYLIST
Format Media ! Format D1`},
Transport:{p:71,w:'Record and play from the browser. Show Gang View opens the list of recorders that work together.',tr:['Clip Clip1ATK6','S1 94%','Reel 001','00:00:00:00'],btn:'Show Gang View',go:'Gang'},
Gang:{p:[72,80],as:'Transport',w:'Record on several recorders at once. One is the master.',gang:KI_GANG([['AJA Ki Pro-2','525i 29.97','40 %',0],['AJA Ki Pro-3','525i 29.97','100 %',0],['Ki Pro Mini-1','525i 29.97','94 %',1]],['SC','1','Alpha','A','7'])},
Presets:{p:[73,74],w:'Save, recall, export and import 20 presets. Click a name to change it.',pre:[20,'Save'],fac:'Factory Settings',all:'Presets #1-20'},
Network:KI_NET(75,'00:0C:17:12:00:5A','DHCP','192.168.1.9','192.168.1.1'),
'All Clips':{p:[76,82,83],conn:M5,net:['Ki Pro','*Ki Pro Mini'],pl:['All Clips'],npl:'Test Playlist',alt:['Data-LAN','copying over the network'],w:'The clips on the card. Press + beside Playlists to make a list. Yellow clips are in another file type than the one set.',cl:{bar:'S1 | 92% | Reel 001',cols:KI_COLS,y:3,rows:[['SC2ATK1','1080i 29.97','01:00:54;06','00:00:11:06','04/09/12 15:26:29','DNxHD 220x'],['SC2ATK2','1080i 29.97','01:01:05;14','00:00:05:18','04/09/12 15:26:35','DNxHD 220x'],['SC2ATK3','1080i 29.97','01:01:11;02','00:02:35:09','04/09/12 15:29:13','DNxHD 220x'],['SC7ATK1','1080i 29.97','01:03:46;11','00:00:17:26','04/09/12 15:32:51','ProRes 422'],['SC7ATK2','1080i 29.97','01:04:04;09','00:00:48:03','04/09/12 15:33:41','ProRes 422'],['SC7ATK3','1080i 29.97','01:04:52;11','00:00:38:26','04/09/12 15:34:22','ProRes 422']],sel:5}},
'Data-LAN':{p:87,as:'All Clips',conn:M6,net:['*Ki Pro Mini'],pl:['All Clips'],alt:['Upload','during an upload'],w:'With Media State on Data-LAN you can copy clips to and from the recorder.',cl:{up:1,bar:'S1 | 72% | Reel 001',cols:KI_COLS,rows:MR(),sel:9}},
Upload:{p:87,as:'All Clips',conn:M6,net:['*Ki Pro Mini'],pl:['All Clips'],alt:['All Clips','the clip list'],w:'During an upload the page shows the speed, the time left and how far it is.',cl:{up:['SC1ATK12.mov','31.0 GB','138.1 Mbit/s | 00:27:26 | 8 % | 2.6 GB / 31.0 GB'],bar:'S1 | 68% | Reel 001',cols:KI_COLS,rows:MR(),sel:-1}},
Firmware:{p:78,name:'Ki PRO',w:'Load new software into the recorder.',fw:`Current Firmware Version: 3.0.0.82
`+FWT('Ki Pro Mini','Ki Pro Mini Update Page')}}};
