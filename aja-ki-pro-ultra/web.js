// Web page of the AJA Ki Pro Ultra, copied from the pictures in the manual v3.3r1, p. 60 to 73. Words and values are the ones in the pictures.
// The photo on the small screen in the pictures is left out.
const UL={b:'SLOT',knob:['JOG','Clips']},UN=['AJA Ki Pro Ultra','AJA Ki Pro Ultra 1','AJA Ki Pro Ultra 2','AJA Ki Pro Ultra 3','AJA Ki Pro Ultra 4','*AJA Ki Pro Ultra 5'],UC=['Name','Format','Starting TC','Duration','Date','Encode Type'],UNO='The manual has no picture of this page. It says that the web screens closely mirror the menus on the front panel.';
const WEB={name:'Ki Pro|ULTRA',k:'ki',head:'AJA Ki Pro Eng',conn:['ENG-45','3.0.0.32'],net:['*AJA Ki Pro Eng'],pl:['All Clips'],nogear:1,menu:'Status,Config,Media,Gang,Presets,Network,Firmware',pg:{
Status:{p:60,lcd:UL,w:'The front panel at the top, with the inputs and the storage below it.',st:[{c:[['',['I/O Status',`Video Input;SDI 1 YCbCr
Format/FPS;No Input
Record;No Input ProRes 444
Timecode;01:00:00:00
Audio Input;SDI/Fiber
Audio Channels;8 Channels`],['Media Status',`Clip;CUSTOM_3
Reel;001
Slot;S2
Available Media;99%`]]]}]},
Config:{p:63,g:'config',end:1,lcd:UL,w:'Inputs, outputs and conversion, as in the CONFIG menu of the recorder.',r:`Record Type | Normal
Progressive Playback | Progressive
In Convert | None
Out Convert | None
SDI Out | SDI 1-4 YCbCr`},
Media:{p:63,no:UNO},
Gang:{p:67,lcd:UL,head:'AJA Ki Pro Ultra',net:UN,w:'Record on several recorders at once. One is the master.',gang:{hd:['System','Record Format','Free Storage','Gang','Master','Settings'],ref:1,rows:[['AJA Ki Pro Ultra','1920x1080p 29.97','96 %',{},'Unit Clip Name: SC1TK755+1'],['AJA Ki Pro Ultra 1','','',{},'Unit Clip Name:'],['AJA Ki Pro Ultra 2','1920x1080p 23.98','50 %',{},'Unit Clip Name: SC1TK32'],['AJA Ki Pro Ultra 3','4096x2160p 30','20 %',{},'Unit Clip Name: SC1TK974'],['AJA Ki Pro Ultra 4','1920x1080p 25','62 %',{},'Unit Clip Name: SC1TK737'],['AJA Ki Pro Ultra 5','1920x1080i 29.97','73 %',{},'Unit Clip Name: SC1TK200']]}},
Presets:{p:70,end:1,lcd:UL,w:'Save, recall, export and import presets. Click a name to change it.',pre:[5,'Save',{2:'Matt',3:'test2',4:'test2'}],fac:'Factory Settings',facn:['Factory Reset','Reset']},
Network:{p:61,no:'The manual has no picture of the network settings on the web page.'},
'All Clips':{p:65,lcd:UL,alt:['Data-LAN','copying over the network'],w:'The clips on the storage module. Double-click a clip to cue it.',cl:{bar:'S2 | 99% | Reel 001 | ⇄ | ⏏',ctl:1,cols:UC,rows:[['CUSTOM_1','1920x1080i29.97','00:00:01:06','00:00:01:02','02/04/00 13:30:57','ProRes 444'],['CUSTOM_2','1920x1080i29.97','00:00:33:21','00:00:00:28','02/04/00 13:31:54','ProRes 444'],['CUSTOM_3','1920x1080i29.97','00:01:02:25','00:00:00:25','02/04/00 13:32:45','ProRes 444']],sel:2}},
'Data-LAN':{p:69,as:'All Clips',lcd:UL,head:'AJA Ki Pro Ultra',net:UN,alt:['All Clips','the clip list'],w:'With Media State on Data-LAN you can copy clips to and from the recorder. The ⇄ sign switches the media state.',cl:{up:1,bar:'S2 | 92% | Reel 001 | ⇄ | ⏏',ctl:1,cols:UC,rows:[['SC1TK956','4096x2160p23.98','01:00:00:01','00:00:04:14','09/10/15 04:31:51','ProRes 422HQ'],['SC1TK957','4096x2160p23.98','01:00:00:01','00:00:01:22','09/22/15 22:24:45','ProRes 422HQ'],['SC1TK958','4096x2160p23.98','01:00:01:23','00:00:00:13','09/22/15 22:24:50','ProRes 422HQ'],['SC1TK983','2048x1080p60','01:00:00:01','00:06:30:25','11/09/15 16:12:38','ProRes 444']],sel:3}},
Firmware:{p:71,noside:1,back:1,w:'Load new software into the recorder.',fw:`Current Firmware Version: 3.0.0.32
`+FWT('Ki Pro Ultra','[Ki Pro Ultra Update Page]')+`
.Bootloader Altera bitfile Version: 2015/10/28 13:16:38\nBootloader Spartan bitfile Version: 2015/10/28 12:17:36\nPreboot autoscript Version: KiPro Ultra preboot autoscr V1.0.0.0\nStand alone application Version: KiPro Ultra SA V1.0.0.9\nBootloader Version: AJA KiPro Ultra V1.0.0.8`}}};
