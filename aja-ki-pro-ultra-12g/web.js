// Web page of the AJA Ki Pro Ultra 12G, copied from the pictures in the manual v2.7r3, p. 65 to 77. Words and values are the ones in the pictures.
// The photo on the small screen in the pictures is left out. The colour bars are in the manual.
const UL={b:'SLOT',knob:['JOG','Clips']},UB={...UL,bars:1},UC=['Name','Format','Starting TC','Duration','Date','Encode Type','# Chans','CC'],U2=['*Ki Pro Ultra 12G','Ki Pro Ultra Plus','-','aja-fs4'],UR=[['ProRes 4444 1080i29.97 2m.mov','1920x1080p29.97','00:00:00;00','00:06:30:09','06/21/11 15:23:58','ProRes 444','2',''],['QA - 1080i29.97.mov','1920x1080i59.94','00:00:00;00','00:01:06:13','01/30/15 10:37:22','ProRes 422','2',''],['HD_reel_2997.mov','1920x1080p29.97','00:00:00;01','00:01:46:08','04/22/17 09:38:34','ProRes 422','2',''],['MBOX_American Southwest_BT2020 ST2084_UHDp30.mov','3840x2160p29.97','01:00:00:00','00:02:41:25','03/01/18 10:40:38','ProRes 444','2',''],['MBOX_Slow Motion_BT2020 ST2084_UHDp30.mov','3840x2160p29.97','01:00:00:00','00:06:00:20','03/02/18 04:18:08','ProRes 444','2',''],['MBOX_Smoke Grenades_BT2020 ST2084_UHDp30.mov','3840x2160p29.97','01:00:00:00','00:02:31:11','03/02/18 05:54:50','ProRes 444','2',''],['TrackImages.mov','1920x1080p29.97','00:00:00:00','00:00:04:00','05/05/20 07:32:44','ProRes 422','0','']];
const WEB={name:'Ki Pro|ULTRA 12G',k:'ki',head:'Ki Pro Ultra 12G',conn:['4KR104424','2.5.0.12'],fold:1,net:['*Ki Pro Ultra 12G','-','aja-fs4'],pl:['All Clips','Track&Field'],nogear:1,menu:'Status,Config,Media,Group,Presets,Network,Firmware',pg:{
Status:{p:65,end:1,lcd:UL,w:'The front panel at the top, with the signals, the playback and the storage below it.',st:[{c:[['',['I/O Status',`Video Input;SDI 1 YCbCr
Input Data Rate;3G Level A
Format/FPS;1920x1080p 59.94
Record;1920x1080p 59.94 ProRes 444
Timecode;00:00:00:00
Encode Channels;Single Channel
HDR Mode;Off
Audio Input;SDI/Fiber
Audio Channels;2 Channels
Image Division;Square`],['Playback Status',`Media;1920x1080p 29.97 ProRes 422`],['Media Status',`Clip;TrackImages
Reel;001`]]]}]},
Config:{p:68,g:'config',end:1,lcd:UB,alt:['Config 4 channels','with four channels'],w:'Inputs, outputs and conversion, as in the CONFIG menu of the recorder.',r:`Record Type | Normal
Progressive Playback | Progressive
In Convert | None
Out Convert | None
SDI Out | SDI 1 YCbCr
SDI Monitor Output | Out Convert
Encode Channels | Single Channel
SDI Playback Bit Depth | Auto`},
'Config 4 channels':{p:69,as:'Config',g:'config',end:1,lcd:{...UL,quad:1},alt:['Config','with one channel'],w:'The same page in multi-channel mode. In Convert is gone, and there are settings for the channels.',r:`Record Type | Normal
Progressive Playback | Progressive
Out Convert | None
Playback SDI Out | SDI YCbCr
SDI Monitor Output | Out Convert
Encode Channels | Multi Channel
Channels to Record | 4 channels
Input Frame Sync | Enable
SDI Monitor Channel | All Channels`},
Media:{p:69,no:'The manual has no picture of this page. It says that the web screens closely mirror the menus on the front panel.'},
Group:{p:73,end:1,lcd:UB,net:U2,w:'Record on several Ki Pros at once. One is the leader, the others follow.',gang:{hd:['System','Format','Free Storage','Group','Leader','Settings'],m:'LEADER',ref:1,rows:[['Ki Pro Ultra 12G','1920x1080i 59.94','79 %',{g:1,m:1},[['Use Custom Clip Name:','ON'],['Custom Clip Name:','TrackAndField'],['Custom Take:','1']]]]}},
Presets:{p:76,end:1,lcd:UB,net:U2,w:'Save, recall, export and import presets. Click a name to change it.',pre:[7,'Save'],fac:'Factory Settings',facn:['Factory Reset','Reset']},
Network:{p:66,no:'The manual has no picture of the network settings on the web page.'},
Alarm:{p:68,over:'Alarm Details',al:['~No Video Input'],pl:['All Clips'],w:'Click an alarm to see what it means. Clear Alarms removes old alarms. Active alarms always stay.',ald:['No Video Input','No SDI input detected']},
'All Clips':{p:71,lcd:UL,alt:['Data-LAN','copying over the network'],w:'The clips on the storage module. Double-click a clip to cue it.',cl:{bar:'S2 | 79% | Reel 001 | ⇄ | ⏏',ctl:1,cols:UC,rows:UR,sel:6}},
'Data-LAN':{p:75,as:'All Clips',end:1,lcd:UB,net:U2,alt:['All Clips','the clip list'],w:'With Media State on Data-LAN you can copy clips to and from the recorder. The ⇄ sign switches the media state.',cl:{up:1,bar:'S2 | 79% | Reel 001 | ⇄ | ⏏',cols:UC,rows:UR.slice(0,6),sel:-1,nofoot:1}},
Firmware:{p:77,noside:1,back:1,fold:0,w:'Load new software into the recorder, or restart it.',fw:`Current Firmware Version: 2.5.0.12
`+FWT('Ki Pro Ultra 12G','[Ki Pro Ultra 12G Update Page]','Use the following to perform a reboot of your Ki Pro Ultra 12G: [Reboot...]','[Choose File] no file selected')+`
.Bootloader Altera bitfile Version: 2017/09/21 22:26:06\nBootloader Spartan bitfile Version: 2018/12/10 15:10:20\nPreboot autoscript Version: KiPro Ultra preboot autoscr V1.0.0.0\nStand alone application Version: KiPro Ultra SA V1.0.0.9\nBootloader Version: AJA KiPro Ultra and Ultra Plus V1.1.0.1`}}};
