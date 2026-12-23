/* The menu pages of the SR-20HD that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   A row is typed as it stands on the screen:  'label>Item'  puts the value of Item at the right (leading spaces indent it);  '~text'  text only;  ''  empty row.
   n = page number and count that the picture shows. A page holds seven lines under the title. */
{
const HI=[{p:10,n:'1/2',r:['Status','EDID','Zoom','Scaling Type','  Manual Size H>Manual Size H','  Manual Size V>Manual Size V']}];
const AI=[{p:27,n:'1/7',r:['Analog Gain','Digital Gain','Level','Phase','Pad>PAD','Phantom +48V>Phantom +48 V']},{p:32,n:'2/7',r:['MAIN Mute','Monitor Mute','REC Send','Pan']},{p:30,n:'3/7',r:['HPF 75Hz>HPF 75 Hz','Gate','  Threshold>Gate: Threshold','  Release>Gate: Release']}];
const MICS=['AUDIO IN 1','AUDIO IN 2','AUDIO IN 3','AUDIO IN 4','HEADSET Mic'],IMP=(m,k)=>[m,'','','Import from Internal','Import from USB Memory','',k];
const FN=(g,k)=>{const m=g('Mode');if(m=='None')return [];if(m=='Scene')return {PinP:[{p:14,n:'1/3',r:['Mode','Type','LED Color','Background Ch']}],Split:[{p:15,n:'1/2',r:['Mode','Type','LED Color','Pattern','Center']}],PbyP:[{p:15,n:'1/5',r:['Mode','Type','LED Color','A Ch','B Ch']}]}[g('Type')];
 return g('Type (video)')=='Video Player'?[{p:21,n:'1/1',r:['Mode','Type>Type (video)','LED Color','Video Memory','Repeat']}]:[]};
const RT=[{p:39,n:'1/1',r:['Service RTMP']}];
const pic={
main:()=>[{p:51,n:'1/3',r:['Video Input','Video Output','Scene/Video Function','Transition','Key','Auto Switching','Import']}],
'vin.1':()=>HI,'vin.2':()=>HI,
'vin.s1':g=>g('SRT In')=='Enable'?[{p:g('Mode')=='Caller'?23:24,n:'3/4',r:['SRT In','','Mode',...(g('Mode')=='Caller'?['Remote IP Address','Remote Port']:['','Local Port']),'Latency']}]:g('Type')=='Still'?[{p:19,n:'1/2',r:['SRT In','Type',' Still Memory>Still Memory','Zoom','Scaling Type','  Manual Size H>Manual Size H','  Manual Size V>Manual Size V']}]:[],
'vout.1':()=>[{p:11,n:'1/2',r:['Status','Color Space','DVI-D/HDMI']}],
'fn.copy':()=>[{p:16,n:'1/1',r:['Source','Destination','Copy']}],
tr:()=>[{p:26,n:'1/1',r:['Scene Transition','Time','~Output Fade','  Off Color>Output Fade: Off Color','  Audio Fade>Output Fade: Audio Fade','','PGM Direct']}],
key:()=>[{p:17,n:'1/2',r:['SW','Key Source Ch','Key Color','Key Level','Key Gain']}],
as:g=>g('Type')=='Auto Scan'?[{p:13,n:'1/3',r:['SW','Type','Sequence']}]:[{p:13,n:'1/2',r:['SW','Type','Time','Mic A Source','Mic B Source']}],
'imp.s':()=>[{p:19,n:'1/1',r:IMP('Still Memory','Delete Still Memory')}],
'imp.v':()=>[{p:20,n:'1/1',r:['Video Memory','','','','Import from USB Memory','Import from SD Card (rec)','Delete Video Memory']}],
'imp.a':()=>[{p:36,n:'1/1',r:IMP('Audio Memory','Delete Audio Memory')}],
'imp.c':()=>[{p:22,n:'1/1',r:['Capture Source','',' >Execute']}],
'ain.am':()=>[{p:32,n:'1/1',r:['Delay']}],
'aout.b':()=>[{p:33,n:'1/1',r:['HDMI OUT MAIN','HDMI OUT PVW','LINE OUT','PHONES','VIDEO REC/STREAM','AUDIO REC']}],
'aout.m':()=>[{p:31,n:'1/3',r:['Level','Mute','Limiter','  Threshold>Limiter: Threshold','Delay']}],
afv:()=>[{p:34,n:'1/3',r:['~Audio Follow SW',...['HDMI IN 1','HDMI IN 2','STILL 1/SRT In','STILL 2'].map(n=>`  ${n}>Audio Follow SW: ${n}`)]},{p:34,n:'2/3',r:['~Video Source Select',...['AUDIO IN 1','AUDIO IN 2','AUDIO IN 3','AUDIO IN 4','LINE IN','HEADSET Mic'].map(n=>`  ${n}>Video Source Select: ${n}`)]}],
am:()=>[{p:34,n:'1/2',r:['SW',...MICS.map(n=>` ${n}>${n}`)]},{p:34,n:'2/2',r:['~Weight',...MICS.map(n=>` ${n}>Weight: ${n}`)]}],
'af.copy':()=>[{p:37,n:'1/1',r:['Source','Destination','Copy']}],
'str':g=>[{p:47,n:'2/4',r:['Encode Profile','Encode Mode','Video Bitrate','Audio Bitrate','Stream Delay']}],
'str.1':g=>g('Service RTMP')=='Off'?RT:[],
'str.s':g=>[{p:g('Mode')=='Caller'?44:45,n:'1/2',r:['','','Mode',...(g('Mode')=='Caller'?['Remote IP Address','Remote Port']:['','Local Port']),'Latency']}],
'sd.s':()=>[{p:48,n:'1/1',r:['File Name','','','','','','__Save']}],
sys:()=>[{p:50,n:'3/4',r:['Auto Off','','Shut Down','','','Factory Reset','Version']}],
'sys.t':()=>[{p:9,n:'1/1',r:['~','','Configure','Time Zone','Date Format','NTP Server','Manual']}],
'sys.l':()=>[{p:50,n:'1/3',top:'Lock:[ENTER]+[MENU]',r:['All','','MENU','VALUE','F1-F4','AUDIO REC/ VIDEO REC/STREAM>AUDIO REC/VIDEO REC/STREAM','REC/ON AIR']}]};
pic['str.2']=pic['str.1'];for(const i of [1,2,3,4]){pic['ain.'+i]=()=>AI;pic[`ain.${i}.p`]=()=>[{p:31,n:'1/1',r:['Line Level +4dBu','Line Level -10dBu','Condenser Mic Speech','Condenser Mic Vocal','Dynamic Mic Speech','Dynamic Mic Vocal']}]}
for(const k of 'ABCDE')pic['fn.'+k]=g=>FN(g,k);
for(const i of [1,2,3,4,5])pic['af.'+i]=g=>g('Assign')=='Auto Mixing'?[{p:37,n:'1/1',r:['Assign','LED Color']}]:[];
window.SR20PIC=id=>pic[id];
/* files that the manual shows in its pictures of the lists (pages 19 and 35) */
window.SR20FILES={still:[['LIVE_blk_txt_red_logo_blk_bg.png','30KB','2022/06/02 16:01'],['LIVE_blk_txt_wht_logo_blk_bg.png','30KB','2022/05/26 15:23'],['LIVE_wht_txt_blk_logo_wht_bg.png','34KB','2022/05/26 15:24'],['LIVE_wht_txt_red_logo_blk_bg.png','30KB','2022/06/02 15:58'],['Safety_blu_hex_bg.png','399KB','2022/05/26 15:22']],audio:[['Applause.wav','884KB','2020/11/09 15:14'],['BriskAfternoon.wav','1441KB','2020/11/09 15:14']]};
}
