/* The menu pages of the V-600UHD that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   A row is typed as it stands on the screen, 32 characters wide:  'label>Item'  puts the value of Item at the right;  '~text'  text only;  '>^text'  fixed text at the right;  ''  empty row.
   cut:1 = the picture in the manual stops there, so the lines after it are in the list. */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),I='      ',E='        ';
const CC=N(0,5,i=>['Brightness','Contrast','Saturation','Red','Green','Blue'][i]).map(n=>`${E}${n}>Color Correction: ${n}`);
const AU=['Delay','Mute','Follow','Level','Aux Send'],MX=N(0,7,i=>`Mix Ch.${2*i+1}/${2*i+2}`);
const pic={
main:()=>[{p:[10,29],r:['Signal Status','Input','Output','Transition','Composition','DSK','Audio','USER','','Still Image/Capture','USB Memory','Memory','Remote Control','System'].map(n=>n&&I+n)}],
'input.assign':()=>[1,5].map(a=>({p:[14],r:N(a,a+3,i=>[`Ch.${i}    Source>Ch.${i} Source`,`${E}Scaler>Ch.${i} Scaler`,'']).flat().slice(0,-1)})),
'input.scaler':()=>[{p:[16],r:['Zoom','','Center Position H','                V>Center Position V','','Type','       Manual Width>Manual Width','       Manual Height>Manual Height']}],
'input.1':()=>[{p:[14],cut:1,r:['Source','EDID','','~Color Correction',CC[0]]}],
'input.7':g=>[{p:[22],r:['Still Image Memory',g('Still')?'>^(Captured.tif)':'','~Color Correction',...CC,'Color Gamut','~Dynamic Range',E+'Type>Dynamic Range: Type',E+'Correction>Dynamic Range: Correction']}],
output:0,
'output.n':()=>[{p:[15],r:['Signal Bus','','Down Convert','Signal Type','Color Gamut']}],
trans:()=>[{p:[20],r:['Time','','Pattern',...N(1,3,i=>`          Wipe Preset ${i}`),'          Mix']}],
key:()=>[{p:[25],r:['Type','Level','Gain']}],
'audio.h':()=>[{p:[27,28],r:[...AU,...MX]}],
'audio.7':()=>[{p:[27],cut:1,r:[...AU,...MX.slice(0,2)]}],
'audio.src':()=>[{p:[28],r:['SDI OUT','HDMI OUT1','HDMI OUT2','HDMI OUT3','MULTI-VIEW','AUDIO OUT/PHONES']}],
'still.load':()=>[{p:[22],r:['Still Image Memory','','~File Name','    >File Name','>Load']}],
'still.cap':()=>[{p:[21],r:['Still Image Memory','','Source Bus','>Execute']}],
'still.save':()=>[{p:[21],r:['Still Image Memory','>^(HDCP None)','~File Name','    >File Name','>Save']}],
usb:()=>[{p:[31],r:['Parameter Load',I+'    Save>Parameter Save',I+'    Save As>Parameter Save As',I+'    Delete>Parameter Delete','','Format']}],
'usb.saveas':()=>[{p:[30],r:['~File Name','    >File Name','>Save']}],
system:()=>[{p:[10,18,19],r:['Processing','Frame Rate','HDCP','Reference  Source>Reference: Source','           Clock Adjust>Reference: Clock Adjust','           Line Adjust>Reference: Line Adjust','','Cross-point Assign','Output Fade','Multi-view','Aux/Composition','','Menu       Background>Menu: Background','           Position>Menu: Position']},
 {p:[32],r:['Fader Calibration','RGB IN1 Calibration','','Panel Lock','LED Dimmer','','','Factory Reset']}],
'system.proc':g=>[{p:[14,15],r:['Format',`>^(${g('Rate')})`,'~Scaling',E+'Zoom>Scaling: Zoom',E+'Correction H>Scaling: Correction H',E+'           V>Scaling: Correction V',E+'Position   H>Scaling: Position H',E+'           V>Scaling: Position V','~Cropping',E+'Orientation>Cropping: Orientation',E+'Type>Cropping: Type',E+'Manual Width>Cropping: Manual Width',E+'Manual Height>Cropping: Manual Height']},
 {p:[15],r:['~Color Correction',...CC,'Color Gamut','Dynamic Range']}],
'system.xpt':()=>[{p:[31],r:N(1,8,i=>'XPT'+i)}],
'system.fade':g=>g('Mode')=='Output Freeze'?[{p:[23],r:['Mode']}]:[{p:[23],r:['Mode','','Time','Curve','','~Color Setting','    Red>Color: Red','    Green>Color: Green','    Blue>Color: Blue']}],
'system.mv':()=>[{p:[11],cut:1,r:['Layout  PGM>Layout PGM','','Label   PGM>Label PGM',E+'PVW>Label PVW',...N(1,8,i=>`${E}XPT${i}>Label XPT${i}`)]}]
};
const of=id=>pic[id]||pic[/^input\.scaler/.test(id)?'input.scaler':/^output\.\d/.test(id)?'output.n':/\.key$/.test(id)?'key':/^audio\.[1-4]$/.test(id)?'audio.h':'-'];
window.V600PIC=of;
}
