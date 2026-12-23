/* Roland VC-1-SC: the switches on the unit (Owner's Manual pages 25 and 26) and every setting of its computer program VC-1 RCS (its own manual, pages 3 to 5).
   Page numbers: 1 to 32 = VC-1-SC Owner's Manual, 101 to 105 = VC-1 RCS Owner's Manual. */
{
const B='https://static.roland.com/assets/media/pdf/',OM=B+'vc1sc_manual_e01_W.pdf',RM=B+'VC-1_RCS_e03_W.pdf',SY='https://proav.roland.com/global/support/by_product/vc-1-sc/updates_drivers/40c86257-3adc-45e4-af35-ec3d1caf0cfb/';
const pages={},N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),pg=(id,n,p,what,items,x={})=>pages[id]={id,n,p:[].concat(p),what,items:items.flat(9),...x};
/* one line. v: 'a,b' choice, [min,start,max,step,unit] number, 'INFO', 'EXEC'. def = factory value printed in bold in the manual, pic = value in the manual's picture */
const L=(p,n,v,what,x={})=>{const o={n,what,p:[].concat(p),...x};if(Array.isArray(v)){const [min,def,max,step,u='']=v;Object.assign(o,{t:'range',min,max,step,u,def})}else if(v=='INFO')o.t='info';else if(v=='EXEC')o.t='exec';else{o.t='opt';o.o=v.split(',')}return o};
const SC=['Full','Letterbox','Cropped','Dot by dot'],IN=['Auto','SDI IN','HDMI/DVI IN','RGB/YPbPr IN','VIDEO IN'],D='OFF,ON';
const CH='Switches 3 and 4 together choose two channels of the group. 3 and 4 OFF: 1 and 2. Only 3 ON: 3 and 4. Only 4 ON: 5 and 6. Both ON: 7 and 8.',RE='Switches 6 and 7 together set the size of the output. 6 and 7 OFF: SD. Only 6 ON: 1280 x 720 progressive. Only 7 ON: 1920 x 1080 interlaced. Both ON: 1920 x 1080 progressive.';
pg('sw','Switches on the unit',[15,25,26],'The switches on the side. Put switch 10 on OFF before you change the others.',[
 L([15,25],'INPUT SELECT',IN.join(),'A button. Every press goes to the next input: Auto, SDI IN, HDMI/DVI IN, RGB/YPbPr IN, VIDEO IN, and back to Auto. With Auto the SDI IN/OUT socket is always an input, and you must not connect several inputs at once.',{pr:'Auto'}),
 L([15,25],'SCALING TYPE',SC.join(),'A button. Every press changes how the picture fills the screen. Full stretches it, Letterbox adds black borders, Cropped cuts parts off, Dot by dot does not scale.',{pr:'Full'}),
 L(25,'MODE SW 1',D,'Use of the AUDIO IN/OUT sockets. OFF: they are inputs, and their sound goes into the video signal. ON: they are outputs for sound from the video signal.',{def:'OFF'}),
 L(25,'MODE SW 2',D,'Which eight sound channels of the SDI signal are used. OFF: groups 1 and 2. ON: groups 3 and 4.',{def:'OFF'}),
 N(3,4,i=>L(25,'MODE SW '+i,D,CH,{def:'OFF'})),
 L(26,'MODE SW 5',D,'Pictures per second of the output. OFF: 59.94 Hz. ON: 50 Hz.',{def:'OFF'}),
 N(6,7,i=>L(26,'MODE SW '+i,D,RE,{def:'OFF'})),
 L(26,'MODE SW 8',D,'Black level (setup) of a composite or SD component input, only with NTSC and 480i. OFF is mainly for Japan, ON mainly for other NTSC countries. The table on the bottom calls them 0 IRE and 7.5 IRE.',{def:'OFF'}),
 L(26,'MODE SW 9',D,'Kind of 3G-SDI signal that goes out. OFF: Level A. ON: Level B. For the input the unit finds this by itself.',{def:'OFF'}),
 L([12,26],'MODE SW 10',D,'What sets the unit. OFF: switches 1 to 9. ON: the settings in its memory, made with the program VC-1 RCS. ON also lets the unit switch itself off when it is not used.',{def:'ON'})]);
pg('win','VC-1 RCS: window',[103,24],'The program VC-1 RCS for Windows and macOS. You connect the computer to the USB port.',[
 L(103,'Selector','INFO','The units that are connected, up to eight, with their serial numbers. Click one to turn it green: that is the unit that you set.'),
 L(103,'Factory Reset','EXEC','Puts all settings back to the factory values.'),
 L(103,'Import','EXEC','Loads settings from a file on your computer.'),L(103,'Export','EXEC','Saves the settings as a file on your computer.'),
 L(103,'Update','EXEC','Updates the software in the unit. Follow the steps on Roland’s download page.')]);
pg('sc','VC-1 RCS: Switch Controller',[103,25,26],'The left side of the window: the same settings as the switches on the unit. The chosen value is orange. The position of the real switches does not matter here.',[
 L([102,103],'Control','INFO','Shows whether switch 10 on the unit is on Mode SW (OFF) or MEMORY (ON). The manual pictures this line but does not explain it.',{no:'10'}),
 L([103,26],'3G-SDI Type','Level A,Level B','Kind of 3G-SDI signal that goes out.',{no:'9',pic:'Level A'}),
 L([103,26],'NTSC Setup','0 IRE,7.5 IRE','Black level of a composite or SD component input, only with NTSC and 480i.',{no:'8',pic:'0 IRE'}),
 L([103,26],'Output Format','SD,720p,1080i,1080p','Size of the picture that goes out.',{no:'7 6',pic:'1080i'}),
 L([103,26],'Output Frame Rate','59.94Hz,50Hz','Pictures per second of the output.',{no:'5',pic:'59.94Hz'}),
 L([103,25],'AUDIO Embedded/De-Embedded Ch Sel','1+2,3+4,5+6,7+8','The two sound channels that go into or come out of the video signal.',{no:'4 3',pic:'1+2'}),
 L([103,25],'SDI Audio Group','G1/G2,G3/G4','Which eight sound channels of the SDI signal are used.',{no:'2',pic:'G1/G2'}),
 L([103,25],'Analog AUDIO','IN,OUT','Whether the AUDIO IN/OUT sockets are inputs or outputs.',{no:'1',pic:'IN'}),
 L([103,25],'Input Select','Auto,SDI,HDMI,RGB/YCbCr,Video','Chooses the video input.',{pic:'Auto'}),
 L([103,25],'Scaling Type','Full,Box,Crop,Dot by Dot','How the picture fills the screen. Box is what the unit’s own manual calls Letterbox.',{pic:'Full'})]);
const q=[-50,0,50,1],an=(n,l,w)=>L(104,n,q,w,{l,g:'an'}),PX='The manual prints no direction, and warns that the picture can break up with some values.';
pg('par','VC-1 RCS: Parameter List',[103,104,105],'The right side of the window: settings that the switches on the unit do not have. They work only with switch 10 on ON.',[
 an('Analog Input Brightness','Brightness','Brightness of an analog input.'),an('Analog Input Contrast','Contrast','Contrast of an analog input.'),an('Analog Input Saturation','Saturation','Strength of the colours of an analog input.'),
 an('Analog Input R Gain','R Gain','Amount of red of an analog input.'),an('Analog Input G Gain','G Gain','Amount of green of an analog input.'),an('Analog Input B Gain','B Gain','Amount of blue of an analog input.'),
 an('Analog Input Frequency','Frequency','Sampling frequency for an analog RGB input.'),an('Analog Input Phase','Phase','Sampling phase for an analog RGB input.'),
 L(104,'AUDIO IN Analog Level',[-12,0,35.25,.75,' dB'],'Level of the sound on the sockets when they are inputs.',{g:'au'}),L(104,'AUDIO OUT Analog Level',[-57,0,6,1,' dB'],'Level of the sound on the sockets when they are outputs.',{g:'au'}),
 L([16,104],'AUDIO Red LED Threshold',[-63,-6,0,1,' dBFS'],'From this level the sound light is red.',{g:'au',l:'AUDIO IN/OUT Red LED Threshold'}),L([16,104],'AUDIO Green LED Threshold',[-63,-24,0,1,' dBFS'],'From this level the sound light is green.',{g:'au',l:'AUDIO IN/OUT Green LED Threshold'}),
 L(104,'AUDIO SRC Bypass','OFF,BYPASS','BYPASS leaves out the sample rate converter. That is only possible when the digital sound runs in step with the output picture. It can cause noise, so the manual advises OFF.',{g:'au',def:'OFF'}),
 L(104,'DC IN Warning Threshold',[5,5,15,.1,' V'],'The DC IN light blinks when the voltage drops below this value.',{g:'dc'}),
 L(104,'DC IN Shutdown Threshold',[5,5,15,.1,' V'],'The unit switches off when the voltage drops below this value. Keep it at 5.0 V: with a higher value the unit may not start any more.',{g:'dc'}),
 L([12,104],'Auto Power Off Enable','OFF,ON','ON: the unit switches itself off when it gets no signal for a long time. Choose OFF if it must stay on while switch 10 is ON.',{g:'dc',def:'ON'}),
 L(104,'HDCP Encrypt','THRU,ON','Copy protection on HDMI OUT. THRU follows the HDMI input. ON always protects the output.',{g:'hd',def:'THRU'}),
 L([19,104],'Input HDCP Key Mask','OFF,ON','ON makes the HDMI input refuse copy protection. Set it to OFF to connect protected sources. The SDI outputs then stop, so normally leave it on ON.',{g:'hd',def:'ON'}),
 ...['Input','Output'].flatMap(a=>[['Position','position',[-1024,0,1024,1]],['Active','used part',[-2048,0,0,1]]].flatMap(([b,w,r])=>[['H','pixel','Horizontal'],['V','line','Vertical']].map(([h,u,c])=>L(105,`${a} ${b} Adjust ${h}`,r,`${c} ${w} of the ${a.toLowerCase()} picture, in ${u}s. ${PX}`,{g:'po',nofx:1,uu:u+'s'}))))]);
window.VC1SC={pages,OM,RM,SY,SC,IN,url:p=>p>100?RM+'#page='+(p-100):OM+'#page='+p,label:p=>p>100?'RCS manual page '+(p-100):'page '+p,
 start:o=>o.def??o.pic??o.pr??(o.o?o.o[0]:null),
 fmt:(o,v)=>v==null?'':o.t=='range'?(o.step<1?(+v).toFixed(o.u==' V'?1:v%1?2:0):v)+o.u:String(v),
 opts(o){if(o.t=='info'||o.t=='exec')return '';const f=v=>this.fmt(o,v);if(o.t=='range')return `${f(o.min)} to ${f(o.max)}${o.uu?' '+o.uu:''}. Factory: ${f(o.def)}.`+(o.u==' V'?' The manual does not print the size of one step.':'');
  return `${o.o.join(', ')}.`+(o.def?` Factory: ${o.def}.`:o.pic?` In the manual’s picture: ${o.pic}. The manual prints no factory value.`:o.pr?` The manual prints no factory value. ${o.pr} is only the start of this practice copy.`:'')},
 led0:{rgb:'#26292a',hi:'#17e36b',vid:'#26292a',aud:'#17e36b',dc:'#17e36b',ref:'#26292a',so:'#ff9d1e',sio:'#26292a',ho:'#17e36b'}};
}
