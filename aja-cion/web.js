// Web page of the AJA CION, copied from the pictures in the manual v1.3r2, p. 66 to 79. Words and values are the ones in the pictures.
// The picture of the camera screen in the manual shows a landscape. It is left out here.
const CP=['Clip SC7BTK4','S1   88%','Reel 001','01:00:07:02'],C2=['*CION','CION 2'];
const WEB={name:'CION',k:'cion',conn:['4KC000711','1.0.0.175'],net:['*CION'],pl:['All Clips'],nogear:1,menu:'Status,Config,Media,FPS,EI,WB,Gang,Presets,Network,Firmware',pg:{
Status:{p:66,end:1,w:'A copy of the camera buttons and screen, with the recording format below it.',cam:CP,lit:'STATUS',st:[{c:[['',['I/O Status',`Format/FPS;4096x2160p 23.98
Record;4096x2160p 23.98 ProRes 444
Timecode;01:00:07:02`]]]}]},
Config:{p:70,g:'config',end:1,net:C2,w:'The outputs, sound and other settings of the CONFIG menu.',cam:CP,lit:'CONFIG',r:`Progressive Playback | Progressive
Crop SDI 1-4 Output | OFF`},
Media:{p:70,no:'The manual has no picture of this page. It says that the web pages closely follow the menus on the camera.'},
FPS:{p:70,no:'The manual has no picture of this page. It says that the web pages closely follow the menus on the camera.'},
EI:{p:70,no:'The manual has no picture of this page. It says that the web pages closely follow the menus on the camera.'},
WB:{p:70,no:'The manual has no picture of this page. It says that the web pages closely follow the menus on the camera.'},
Gang:{p:74,net:C2,pl:['All Clips','Demo'],w:'Record on several cameras at once. One is the master.',cam:CP,gang:{hd:['System','Record Format','Free Storage','Gang','Master','Settings'],m:'MASTER',ref:1,rows:[['CION','4096x2160p 23.98','88 %',1],['CION 2','4096x2160p 23.98','15 %',0,'Use: Master Name']],set:['SC','7','Alpha','B','5']}},
Presets:{p:73,end:1,w:'Save, recall, export and import 20 presets.',cam:CP,pre:[2,'Save',{1:'Burn in'}],fac:'Factory Settings',facn:['Factory Reset','Reset']},
Network:{p:74,no:'The manual has no picture of the network settings on the web page.'},
'All Clips':{p:78,end:1,alt:['Data-LAN','copying over the network'],w:'The clips on the storage module, here sorted by duration. Double-click a clip to cue it.',cam:CP,cl:{bar:'S1 | 88% | Reel 001 | ⇄ | ⏏',cols:['Name','Format','Starting TC','Duration','Date','Encode Type'],num:[5,8,16,3,14,18],rows:[['SC1ATK20','3840x2160p23.98','01:00:21:02','00:00:03:04','06/24/14 19:37:50','ProRes 444'],['SC1ATK28','3840x2160p23.98','01:01:37:15','00:00:04:08','06/24/14 19:42:35','ProRes 444'],['SC1TK11','4096x2160p23.98','01:00:30:23','00:00:04:19','08/12/14 15:15:17','ProRes 444'],['SC1ATK8','3840x2160p23.98','01:00:08:02','00:00:04:22','06/24/14 16:23:42','ProRes 444'],['SC1TK9','4096x2160p23.98','01:00:20:21','00:00:04:22','08/12/14 15:08:26','ProRes 444'],['SC1TK14','4096x2160p29.97','01:00:00:01','00:00:04:26','08/13/14 10:59:15','ProRes 444']],sel:-1,nofoot:1}},
'Data-LAN':{p:76,as:'All Clips',end:1,net:C2,pl:['All Clips','Demo'],alt:['All Clips','the clip list'],w:'With Media State on Data-LAN you can copy clips to and from the camera.',cam:CP,cl:{up:1,chk:0,bar:'S1 | 88% | Reel 001 | ⇄ | ⏏',cols:['Name','Format','Starting TC','Duration','Date','Encode Type'],num:[5],rows:[['SC1ATK20','3840x2160p23.98','01:00:21:02','00:00:03:04','06/24/14 19:37:50','ProRes 444']],sel:-1,nofoot:1}},
Demo:{p:79,pl:['All Clips','Demo'],w:'A playlist that you made yourself, here with two clips.',cam:['Clip SC7BTK6','S1   88%','Reel 001','01:00:17:03'],cl:{bar:'S1 | 88% | Reel 001 | ⇄ | ⏏',cols:['Name','Format','Starting TC','Duration','Date','Encode Type'],rows:[['SC1ATK28','3840x2160p23.98','01:01:37:15','00:00:04:08','06/24/14 19:42:35','ProRes 444'],['SC1TK11','4096x2160p23.98','01:00:30:23','00:00:04:19','08/12/14 15:15:17','ProRes 444']],sel:-1}},
Firmware:{p:71,w:'Load new software into the camera.',fw:`Current Firmware Version: 1.0.0.175
`+FWT('CION','[CION Update Page]')+`
.Bootloader bitfile Version: 2014/05/14 12:39:14\nPreboot autoscript Version: CION preboot autoscr V0.00.01\nStand alone application Version: CION SA version V01.00.00.10\nBootloader Version: AJA CION V1.0.0.14`}}};
