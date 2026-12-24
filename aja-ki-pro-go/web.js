// Web page of the AJA Ki Pro GO, copied from the pictures in the manual v5.0, p. 44 to 55. Words and values are the ones in the pictures.
// The photo on the small screen in the pictures is left out. The colour bars are in the manual.
const N1=['*Ki Pro GO','-','aja-fs-HDR'];
const WEB={name:'Ki Pro|GO',k:'ki',head:'AJA Ki Pro GO',conn:['ENG052','4.1.0.0-231r'],fold:1,net:['*AJA Ki Pro GO','Ki Pro Ultra 12G','-','AJA FS-HDR'],pl:['All Clips'],nopm:1,menu:'Status,Config,Media,Group,Presets,Network,Firmware',pg:{
Status:{p:[44,46],end:1,fold:0,lcd:GO_LCD('01:00:00:00'),w:'The front panel at the top, with the settings of the recorder and of each channel below it.',st:[{c:[['',['System Settings',`Record Video Format/Frame Rate;1080p29.97
Headphone Audio Channel;Channel 1
SDI Monitor Channel;All Channels
HDMI Monitor Channel;All Channels
UI Monitor Channel;Channel 1
Genlock Source;Freerun
USB Media Status;USB 1: 99%, USB 2: 99%, USB 3: --, USB 4: --, USB 5: 99%
SMB Media State;Unmounted`]]]},{c:[['',['Channel 1',`Enable Channel 1;Enable
Video Input;SDI 1
Input Format;1080p29.97`]],['',['Channel 2',`Enable Channel 2;Enable
Video Input;SDI 2
Input Format;1080p29.97`]]]}]},
Config:{p:47,g:'config',w:'Inputs, screens, timecode, date and time, as in the CONFIG menu of the recorder.',r:GO_CFG('Enable','Freerun','01:00:00:00','AJA Ki Pro GO','05/12/2022 03:04','ENG052','4.1.0.0-231r')},
Media:{p:[48,49],g:'media',net:N1,w:'File names, quality, where the files go, network storage, playback and formatting, as in the MEDIA menu of the recorder.',r:GO_MED(['KPGo','Clip','Clip'].map((n,i)=>GO_CH(i+1,n).join('\n')).join('\n'),'','Record Minutes (max) ~ 5 ~ 0','Clip Number ~ 85 ~ .01','Off')},
Group:{p:49,net:N1,w:'Record on several Ki Pros at once. One is the leader, the others follow.',gang:{hd:['System','Format','Free Storage','Group','Leader','Settings'],rows:[['Ki Pro GO','1080p59.94','USB 1: 100%\nUSB 2: 100%\nUSB 3: 100%\nUSB 4: 100%\nUSB 5: 100%',{g:1},GO_NAMES(['KPGo','Clip','Clip','Clip'],'85')],['Ki Pro Ultra 12G','3840x2160p 29.97','98 %',{g:1,m:1},[['Use Custom Clip Name:','ON'],['Custom Clip Name:','TrackAndField'],['Custom Take:','1']]]]}},
Presets:{p:51,net:['*AJA Ki Pro GO','Ki Pro Ultra 12G','-','aja-fs-HDR','aja-fs4'],w:'Save, recall, export and import 20 presets. Click a name to change it.',...GO_PRE},
...GO_NET,
'All Clips':{p:[45,55],w:'The clips on the chosen USB port. Click the port name to choose another one.',lcd:GO_LCD('01:00:00:00',{bars:1}),cl:{up:2,bar:GO_CL,go:1,ctl:1,cols:['Name','Format','Starting TC','Duration','Date','# Chans'],rows:[['Clip_ch1_0002_0001.mp4','1920x1080p29.97','00:01:47:00','03/12/21 16:13:50'],['Clip_ch1_0005_0001.mp4','1920x1080p29.97','00:00:06:00','03/12/21 16:19:46'],['Clip_ch1_0006_0001.mp4','1920x1080p29.97','00:01:50:00','03/12/21 16:22:37'],['KPGoM1_ch1_0040_0001.mp4','1920x1080p29.97','00:00:16:00','03/15/21 12:11:47'],['KPGoM1_ch1_0041_0001.mp4','1920x1080p29.97','00:00:14:00','03/15/21 12:17:22'],['KPGoM1_ch1_0042_0001.mp4','1920x1080p29.97','00:00:09:00','03/15/21 12:37:43'],['KPGo_ch1_0060_0001.mp4','1920x1080p29.97','00:00:10:00','03/15/21 12:46:50'],['KPGoAB_ch1_0070_0001.mp4','1920x1080p59.94','00:00:07:00','03/15/21 14:25:05'],['KPGoAB_ch1_0080_0001.mp4','1920x1080p59.94','00:00:18:00','03/15/21 14:30:06'],['KPGoABC_ch1_0082_0001.mp4','1920x1080p59.94','00:00:23:00','03/15/21 14:59:00'],['Clip_ch1_0001_0001.mp4','1920x1080p59.94','00:00:02:00','05/11/22 18:14:45']].map(([n,f,d,t])=>[n,f,'00:00:00:00',d,t,'2']),sel:2}},
Firmware:{p:54,w:'Load new software into the recorder, or restart it.',fwg:{i:'4.1.0.0-231r',n:'Ki Pro GO',l:'KiPro GO Support Page',v:`Safeboot Image Version: 0.0.0.14-16r
Image Version in Flash: 4.1.0.0-231r
Currently Running Image Version: 4.1.0.0-231r`}}}};
