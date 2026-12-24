// Web page of the AJA Ki Pro GO2, copied from the pictures in the manual, p. 44 to 55. Words and values are the ones in the pictures.
// The photo on the small screen in the pictures is left out. The colour bars are in the manual.
const N3=['AJA HELO Plus','AJA Ki Pro GO','*AJA Ki Pro GO2'];
const WEB={name:'Ki Pro|GO2',k:'ki',head:'AJA Ki Pro GO2',conn:['4KG2052','5.0.0.14-264r'],fold:1,net:['AJA Ki Pro GO','*AJA Ki Pro GO2','aja-helo-plus-','Ki Pro Ultra 12G','KPG2','-','AJA FS-HDR','KUMO 1616-12G-','KUMO CP-'],pl:['All Clips'],nopm:1,menu:'Status,Config,Media,Group,Presets,Network,Firmware',pg:{
Status:{p:[44,46],end:1,fold:0,net:N3,lcd:GO_LCD('00:00:01:05'),w:'The front panel at the top, with the settings of the recorder and of each channel below it.',st:[{c:[['',['System Settings',`Record Video Format/Frame Rate;1080p29.97
Video Encoder;H.265
Headphone Audio Channel;Channel 1
SDI Monitor Channel;All Channels
HDMI Monitor Channel;All Channels
UI Monitor Channel;All Channels
Genlock Source;Channel 1
USB Media Status;USB 1: 97%, USB 2: --, USB 3: --, USB 4: --, USB 5: 99%
SMB Media State;Unmounted`]]]},{c:[['',['Channel 1',`Enable Channel 1;Enable`]],['',['Channel 2',`Enable Channel 2;Disable`]]]}]},
Config:{p:47,g:'config',w:'Inputs, screens, timecode, date and time, as in the CONFIG menu of the recorder.',r:GO_CFG('Disable','Channel 1','00:00:00:00','AJA Ki Pro GO2','11/04/2019 20:45','4KG2052','5.0.0.1-251r')},
Media:{p:[48,49],g:'media',w:'File names, quality, where the files go, network storage, playback and formatting, as in the MEDIA menu of the recorder.',r:GO_MED('Video Encoder | H.264\n'+[1,2].map(i=>GO_CH(i,'Clip').join('\n')).join('\n'),'\n'+GO_CH(3,'Clip')[0]+'\n… The pictures in the manual skip the next settings of channel 3.','Record Minutes (max) ~ 240 ~ 1\nFile Type | mp4','Clip Number ~ 1 ~ 0','On')},
Group:{p:49,net:[...N3,'-','aja-fs4'],w:'Record on several Ki Pros at once. One is the leader, the others follow.',gang:{hd:['System','Format','Free Storage','Group','Leader','Settings'],m:'LEADER',ref:1,rows:[['Streaming Recorder','','0 %',{g:1},'Use: Leader Name\nError: Leader Group Name Mismatch'],['AJA Ki Pro GO','525p59.94','USB 1: 99%\nUSB 2: 99%\nUSB 3: 0%\nUSB 4: 0%\nUSB 5: 0%',{},GO_NAMES(['Clip','Clip','Clip','Clip'],'1')],['AJA Ki Pro GO2','525p59.94','USB 1: 100%\nUSB 2: 99%\nUSB 3: 0%\nUSB 4: 0%\nUSB 5: 100%',{g:1,m:1},GO_NAMES(['ColorBars75Ch1','GrayCh2','GrayCh3','ColorBars100Ch4'],'8')]]}},
Presets:{p:51,net:['AJA Ki Pro GO','*AJA Ki Pro GO2','aja-helo-plus-','Ki Pro Ultra 12G','Ki Pro Ultra Plus','KPG2','-','AJA FS-HDR','KUMO 1616-12G-','KUMO CP-'],w:'Save, recall, export and import 20 presets. Click a name to change it.',...GO_PRE},
...GO_NET,
'All Clips':{p:55,net:[...N3,'-','aja-fs4'],w:'The clips on the chosen USB port. Click the port name to choose another one.',cl:{up:2,bar:GO_CL,go:1,ctl:1,cols:['Name','Format','Starting TC','Duration','Date','Encode Type','# Chans'],rows:[['Clip_ch3_0001_0001.mp4','00:00:00:00','00:00:02:00','05/11/22 18:14:45','H.264'],['Clip_ch2_0001_0001.mp4','01:00:00:00','00:00:09:00','05/12/22 05:01:55','H.264'],['Clip_ch2_0002_0001.mp4','01:00:00:00','00:00:06:00','05/12/22 05:30:48','H.264'],['Clip_ch2_0003_0001.mp4','01:00:00:00','00:00:06:00','05/12/22 05:55:54','H.264'],['ColorBars75Ch1_ch1_0004_0001.mp4','00:00:00:00','00:00:06:00','11/04/19 20:06:06','H.265'],['ColorBars75Ch1_ch1_0005_0001.mp4','00:00:00:00','00:00:08:00','11/04/19 20:08:18','H.265'],['ColorBars75Ch1_ch1_0006_0001.mov','00:00:00:00','00:00:18:00','11/04/19 20:09:44','H.265'],['ColorBars75Ch1_ch1_0007_0001.mov','00:00:00:00','00:00:29:00','11/04/19 20:11:05','H.265']].map(([n,a,d,t,e])=>[n,'1920x1080p59.94',a,d,t,e,'2']),sel:3}},
Firmware:{p:54,net:['AJA Ki Pro GO','*AJA Ki Pro GO2','aja-helo-plus-','Ki Pro Ultra 12G','Ki Pro Ultra Plus','KPG2','-','AJA FS-HDR','KUMO 1616-12G-','KUMO CP-'],w:'Load new software into the recorder, or restart it.',fwg:{i:'5.0.0.1-251r',n:'Ki Pro GO2',l:'Ki Pro GO2 Support Page',v:`Safeboot Image Version: 0.0.0.14-16r
Image Version in Flash: 5.0.0.1-251r
Currently Running Image Version: 5.0.0.1-251r
CPU Board HW Rev: 1`}}}};
