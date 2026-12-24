// Web page of the AJA Ki Pro Ultra Plus, copied from the pictures in the manual, p. 65 to 76. Words and values are the ones in the pictures.
// The photo on the small screen in the pictures is left out.
const UL={b:'SLOT',knob:['JOG','Clips']},UC=['Name','Format','Starting TC','Duration','Date','Encode Type','# Chans','CC'],UR=[['SC1TK8','1920x1080i29.97','01:00:00:01','00:01:04:01','06/05/17 15:26:47','ProRes 422','2',''],['SC1TK7','1920x1080i29.97','01:00:14:17','00:00:06:29','06/05/17 13:17:08','ProRes 422','2',''],['SC1TK6','1920x1080i29.97','01:00:06:08','00:00:08:09','06/05/17 13:15:58','ProRes 422','2',''],['SC1TK5','1920x1080i29.97','01:00:00:01','00:00:06:07','06/05/17 13:15:04','ProRes 422','2','']];
const WEB={name:'Ki Pro|ULTRA Plus',k:'ki',head:'Ki Pro Ultra Plus',conn:['4KR100255','1.0.0.23'],net:['AJA Ultra','*Ki Pro Ultra Plus','-','aja-fs4'],pl:['All Clips'],nogear:1,menu:'Status,Config,Media,Gang,Presets,Network,Firmware',pg:{
Status:{p:65,end:1,lcd:UL,w:'The front panel at the top, with the signals and the recording format below it.',st:[{c:[['',['I/O Status',`Video Input;SDI 1 YCbCr
Format/FPS;1920x1080i 29.97
Record;1920x1080i 29.97 ProRes 444
Timecode;01:00:00:00
Encode Channels;Single Channel
Audio Input;SDI/Fiber
Audio Channels;2 Channels
Image Division;Square`]]]}]},
Config:{p:68,g:'config',end:1,lcd:UL,alt:['Config 4 channels','with four channels'],w:'Inputs, outputs and conversion, as in the CONFIG menu of the recorder.',r:`Record Type | Normal
Progressive Playback | Progressive
In Convert | None
Out Convert | None
SDI Out | SDI 1-4 YCbCr
SDI Monitor Output | Out Convert
Encode Channels | Single Channel`},
'Config 4 channels':{p:69,as:'Config',g:'config',end:1,lcd:{...UL,quad:1},conn:['4KR100255','1.0.0.19'],net:['AJA Ultra','*Ki Pro Ultra Plus'],alt:['Config','with one channel'],w:'The same page in multi-channel mode. In Convert and SDI Out are gone, and there are settings for the number of channels.',r:`Record Type | Normal
Progressive Playback | Progressive
Out Convert | None
SDI Monitor Output | Out Convert
Encode Channels | Multi Channel
Channels to Record | 4 channels
SDI Monitor Channel | All Channels`},
Media:{p:69,no:'The manual has no picture of this page. It says that the web screens closely mirror the menus on the front panel.'},
Gang:{p:74,lcd:UL,w:'Record on several recorders at once. One is the master.',gang:{hd:['System','Record Format','Storage','Gang','Master','Settings'],ref:1,rows:[['AJA Ultra','1920x1080i 29.97','89 %',{},'Unit Clip Name: ludiULTRA_4+1'],['Ki Pro Ultra Plus','1920x1080i 29.97','99 %',{},'Unit Clip Name: SC1TK8']]}},
Presets:{p:75,end:1,lcd:UL,w:'Save, recall, export and import presets. Click a name to change it.',pre:[7,'Save'],fac:'Factory Settings',facn:['Factory Reset','Reset']},
Network:{p:66,no:'The manual has no picture of the network settings on the web page.'},
'All Clips':{p:72,lcd:UL,alt:['Data-LAN','copying over the network'],w:'The clips on the storage module, here sorted by name. Double-click a clip to cue it.',cl:{bar:'S1 | 99% | Reel 001 | ⇄ | ⏏',ctl:1,cols:UC,num:[4,3,2,1],rows:UR,sel:0}},
'Data-LAN':{p:74,as:'All Clips',lcd:UL,alt:['All Clips','the clip list'],w:'With Media State on Data-LAN you can copy clips to and from the recorder. The ⇄ sign switches the media state.',cl:{up:1,bar:'S1 | 99% | Reel 001 | ⇄ | ⏏',ctl:1,cols:UC,num:[4,3,2,1],rows:UR,sel:0}},
Firmware:{p:76,noside:1,back:1,conn:['4KR100255','2.0.0.4'],w:'Load new software into the recorder.',fw:`Current Firmware Version: 2.0.0.4
`+FWT('Ki Pro Ultra Plus','[Ki Pro Ultra Plus Update Page]')+`
.Bootloader Altera bitfile Version: 2017/04/18 21:46:58\nBootloader Spartan bitfile Version: 2016/06/23 14:11:00\nPreboot autoscript Version: KiPro Ultra preboot autoscr V1.0.0.0\nStand alone application Version: KiPro Ultra SA V1.0.0.9\nBootloader Version: AJA KiPro Ultra V1.1.0.0b`}}};
