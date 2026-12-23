/* Roland VC-1SC-4K: the switches on the unit (Startup Guide pages 6 to 9) and every setting of its app (app manual pages 11 to 28).
   Page numbers: 1 to 12 = Startup Guide, 101 to 128 = VC-1SC-4K RCS / Remote Owner's Manual.
   f = number of lines that the manual pictures at the top of that screen; the lines after them are listed in the manual but not pictured. */
{
const B='https://static.roland.com/assets/media/pdf/',SG=B+'VC-1SC-4K_Startup_eng01_W.pdf',AM=B+'VC-1SC-4K-RCS_Remote_Manual_eng01_W.pdf';
const pages={},N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),pg=(id,n,p,what,items,x={})=>pages[id]={id,n,p:[].concat(p),what,items:items.flat(9),...x};
/* one line. v: 'a,b' choice, [min,start,max,step,unit] number (start = the middle one of the three printed numbers, or null), 'OFFON', 'INFO', 'EXEC'.
   x: h = heading above it, pic = value in the manual's pictures, pr = start value only for practice, l = name on the screen, k = select box (1) or two buttons (0) */
const L=(p,n,v,what,x={})=>{const o={n,what,p:[].concat(p),...x};if(Array.isArray(v)){const [min,def,max,step,u='']=v;Object.assign(o,{t:'range',min,max,step,u});if(def!=null)o.mid=def}else if(v=='INFO')o.t='info';else if(v=='EXEC')o.t='exec';else if(v=='OFFON'){o.t='sw';o.o=['Off','On']}else{o.t='opt';o.o=v.split(',')}return o};

/* ---------- switches on the unit ---------- */
const FR={'000':'60','001':'59.94','010':'50','011':'30','100':'29.97','101':'25','110':'24','111':'23.98'},OF={'000':['1920x1080i','59.94'],'001':['1920x1080i','50'],'010':['1280x720p','60'],'011':['1280x720p','59.94'],'100':['1280x720p','50'],'101':['2560x1440(RB)','60'],'110':['1920x1200(RB)','60'],'111':['Bypass','']},SC=['Full','Letter-box','Crop','Dot by dot'];
const ty=what=>`${what} OFF: both connectors give the converted picture. ON: number 1 gives the converted picture, number 2 passes on the input without changing it.`;
pg('sw','Switches on the unit',[6,8,9],'The switches on the side. They do the basic settings without the app.',[
 L([6,8,105],'CONTROL','MODE SW,MEMORY','MODE SW: the unit works as the twelve small switches are set. MEMORY: it works as set with the app.',{pr:'MODE SW'}),
 L([6,8],'INPUT SELECT','AUTO,SDI,HDMI','Chooses the input. AUTO takes the connector that gets a signal the unit supports.',{pr:'AUTO'}),
 L([6,8,120],'SCALING TYPE','Full,Letterbox,Crop,1:1','A button. Every press goes one step further: Full, Letterbox, Crop, 1:1, and back to Full.',{pr:'Full'}),
 L(8,'MODE SW 1','OFF,ON','Sound from AUDIO IN. ON: it goes to channels 1 and 2 of the SDI and HDMI outputs. OFF: AUDIO IN is not used.',{pr:'OFF'}),
 L([8,3],'MODE SW 2','OFF,ON','Not in use. The table on the bottom of the unit calls it “Reserved”.',{pr:'OFF'}),
 L(8,'MODE SW 3','OFF,ON',ty('SDI outputs.'),{pr:'OFF'}),L(8,'MODE SW 4','OFF,ON',ty('HDMI outputs.'),{pr:'OFF'}),
 L(9,'MODE SW 5','OFF,ON','Kind of 3G-SDI signal. OFF: Level A. ON: Level B.',{pr:'OFF'}),
 L(9,'MODE SW 6','OFF,ON','ON: the SDI outputs give HD while the scaler makes 4K.',{pr:'OFF'}),L(9,'MODE SW 7','OFF,ON','ON: the HDMI outputs give HD while the scaler makes 4K.',{pr:'OFF'}),
 N(8,10,i=>L(9,'MODE SW '+i,'OFF,ON','Switches 8, 9 and 10 together set the frame rate. When 11 and 12 are both ON, they set the size and the frame rate together.',{pr:'OFF'})),
 N(11,12,i=>L(9,'MODE SW '+i,'OFF,ON','Switches 11 and 12 together set the size of the output: both OFF is 3840 x 2160p, only 12 ON is 4096 x 2160p, only 11 ON is 1080p. Both ON: switches 8 to 10 choose from other formats.',{pr:'OFF'}))]);

/* ---------- app: STATUS ---------- */
const st=(p,n,what)=>L(p,n,'INFO',what);
pg('st','STATUS',[105,113,114,115],'Shows what comes in, what goes out and how the unit is set. Tap the triangle of a block to open or close it.',[
 st(114,'SDI IN','Format, colours and sound of the signal on SDI IN. Round light: green for 4K, red for 2K, not lit without a signal.'),
 st(114,'HDMI IN','Format, colours, EDID and sound of the signal on HDMI IN. The HDCP state shows only when the HDCP setting is on.'),
 st(114,'GENLOCK','What the unit runs in step with. INT is its own clock, REF is the signal on REF IN, INPUT is the chosen video input. Round light: green when it is locked.'),
 st([111,114],'TEST PATTERN / TONE','Shows whether a test pattern or test tone goes out. Open the block and tap the arrow for the settings.'),
 st(114,'SCALER','What goes into the scaler (SDI, HDMI or the test pattern), and its scaling type, layout size and zoom.'),
 ...['SDI OUT 1','SDI OUT 2','HDMI OUT 1','HDMI OUT 2'].map(n=>st(115,n,`Format, colours and sound of ${n}. OUT is the converted picture, THRU is the input passed on. Round light: green for 4K, red for 2K, not lit without output.`)),
 st(115,'AUDIO IN','Level of the sound on the AUDIO IN connectors.'),st(115,'AUDIO OUT','Source, delay and level of the sound on the AUDIO OUT connectors.')]);
pg('tp','TEST PATTERN / TONE',[111,114],'A picture for checking screens. It works with CONTROL on MODE SW and on MEMORY.',[
 L(111,'Test Pattern Off/On','OFFON','On sends the test pattern to the outputs instead of the picture. It stops when you turn it off here or when the unit loses power.',{pr:'Off'}),
 L(111,'Test Pattern','Color Bars','Which pattern. The manual pictures only Color Bars and prints no list of the others.',{pic:'Color Bars'}),
 L([111,114],'Test Tone','INFO','A test tone of 1 kHz at -20 dBFS. The manual shows its state on the STATUS screen, but not the setting itself.')],{f:2});

/* ---------- app: EDITOR ---------- */
const RES='Bypass,4096x2160p,3840x2160p,2048x1080p,1920x1080p,1920x1080i,1280x720p,2560x1440(RB),1920x1200(RB),1600x1200,1400x1050,1280x1024,1280x800,1024x768',RT='60,59.94,50,30,29.97,25,24,23.98',TT='OUT gives the converted picture, with the sound from the AUDIO tab. THRU passes on picture and sound of the input without changing them.';
pg('io','I/O',[107,116,117,118],'Inputs, outputs, sync and power.',[
 L([107,117],'Input Select','Auto,SDI,HDMI','Chooses the input. Auto finds it by itself.',{pic:'Auto',top:1}),
 L([107,117],'Resolution',RES,'Size of the picture that goes out. Bypass gives the same size as the input. Tap it to open the list, and OK to confirm.',{h:'OUTPUT FORMAT',pic:'3840x2160p',dlg:1}),
 L([107,117],'Frame Rate',RT,'Pictures per second of the output.',{pic:'59.94',dlg:1}),
 L([107,117],'SDI: OUT1 Type','OUT,THRU',TT,{h:'SDI OUT',l:'OUT1 Type',pic:'OUT'}),L([107,117],'SDI: OUT2 Type','OUT,THRU',TT,{l:'OUT2 Type',pic:'OUT'}),
 L([107,117],'3G-SDI Mapping','Level A,Level B','How a 3G-SDI signal is built up. Some devices accept only one of the two.',{pic:'Level A'}),
 L([107,118],'HDMI: OUT1 Type','OUT,THRU',TT,{h:'HDMI OUT',l:'OUT1 Type',pic:'OUT'}),L([107,118],'HDMI: OUT2 Type','OUT,THRU',TT,{l:'OUT2 Type',pic:'THRU'}),
 L([107,118],'Color Space','INFO','Kind of colour signal on the HDMI outputs. The manual prints no list of choices. Its picture shows YUV422/12.',{pic:'YUV422/12'}),
 L([107,118],'Down convert: SDI OUT','OFFON','Makes HD of the 4K picture for the SDI outputs. It works only when the output is 2160 lines high.',{h:'DOWN CONVERT',l:'SDI OUT',pic:'Off'}),L([107,118],'Down convert: HDMI OUT','OFFON','Makes HD of the 4K picture for the HDMI outputs. It works only when the output is 2160 lines high.',{l:'HDMI OUT',pic:'Off'}),
 L(118,'EDID','Internal,1920x1080i/50,1920x1080i/60,1920x1080p/50,1920x1080p/60,3840x2160p/50,3840x2160p/60,4096x2160p/50,4096x2160p/60,1280x1024/60,1920x1200/60RB,2560x1440/60RB','Tells the HDMI source which format it should send. Internal offers all formats that the unit can take in.',{h:'HDMI IN',pic:'Internal'}),
 L(118,'HDCP Off/On','OFFON','On lets copy protected pictures in. The outputs are then protected too, and the SDI outputs give no signal. Off: protected pictures cannot come in.',{h:'HDCP',pr:'Off'}),
 L(118,'Source','Internal,REF IN,Input','What the unit runs in step with: its own clock, the signal on REF IN, or the chosen video input. Without that signal it uses its own clock.',{h:'GENLOCK',pr:'Internal'}),
 L(118,'Line adjust',[-2160,0,2160,1],'Shifts the sync, in lines.'),
 L([105,118],'Power Supply Type','Adaptor,Ext battery','Set this to the power you use: the adaptor from the box or an external battery.',{h:'POWER SUPPLY',pr:'Adaptor'}),
 L([5,118],'Warning threshold',[12,null,16,.1,' V'],'The DC IN light blinks when the battery drops below this voltage.',{pr:13}),
 L([5,118],'Shutdown threshold',[12,null,16,.1,' V'],'The unit switches off below this voltage. A high value can stop the unit from starting, so the manual advises 12.0 V.',{pr:12})],{f:9});
pg('lay','LAYOUT',[108,109,119,120],'Size and place of the picture on the output, for example for an LED wall.',[
 L([108,120],'Scaling Type',SC.join(),'Full fills the area and ignores the shape. Letter-box shows the whole picture with bars. Crop fills the area and cuts off the edges. Dot by dot does not scale.',{h:'ASPECT',pic:'Letter-box'}),
 L([108,120],'Aspect Ratio','Auto,1:1,3:2,4:3,5:4,16:9,16:10','Shape that the picture keeps when you change its size. Auto takes the shape of the input format.',{pic:'Auto'}),
 L([108,109,110,120],'SIZE / POSITION','OFFON','On uses the size and position below. Off uses the whole output.',{h2:1,pic:'On'}),
 L([108,120],'Size H',[1,1920,16384,1,'px'],'Width of the picture area on the output.'),L([108,120],'Size V',[1,1080,4320,1,'px'],'Height of the picture area on the output.'),
 L([109,120],'Position H',[-16384,0,16384,1,'px'],'Moves the area sideways.'),L([109,120],'Position V',[-4320,0,4320,1,'px'],'Moves the area up or down.'),
 L(120,'Masking Color','Black,White,Red,Green,Blue,Yellow,Cyan,Magenta','Colour outside the area.',{pr:'Black'}),
 L(120,'Flip H','OFFON','Swaps left and right.',{h:'FLIP',pr:'Off'}),L(120,'Flip V','OFFON','Swaps top and bottom.',{pr:'Off'}),
 L(120,'Upscale Interpolation','Nearest neighbor,Bilinear,Bicubic','How the unit fills in dots when it makes the picture bigger.',{h:'SCALING TUNING'}),L(120,'Edge Enhancer',[0,null,15,1],'Makes edges stronger. This helps on an LED wall that is seen from far away. The effect depends on Upscale Interpolation.'),
 L(120,'Adjustment Layout Setting','EXEC','Makes the area as big as the output format and puts the position back to 0.')],{f:5});
pg('roi','ROI',[109,110,121],'Region of interest: cuts one part out of the input picture. The red frame shows that part.',[
 L([110,121],'Zoom',[1,100,1000,.1,'%'],'Bigger numbers show a smaller part of the input, larger.',{h:'ROI ( Region Of Interest )'}),
 L([110,121],'Position H',[-40960,0,40960,1,'px'],'Moves the chosen part sideways.'),L([110,121],'Position V',[-21600,0,21600,1,'px'],'Moves the chosen part up or down.'),
 L([109,110,121],'Orientation','Center,Top-Left','Point that stays in place when you zoom.',{pic:'Center'}),
 L(121,'Size H',[-40960,0,40960,1,'px'],'Fine change of the width, on top of the zoom.',{h:'FINE TUNING'}),L(121,'Size V',[-21600,0,21600,1,'px'],'Fine change of the height, on top of the zoom.'),
 L(121,'Reset ROI Settings','EXEC','Puts all lines of this tab back to their first values.')],{f:4});
const DY='SDR,HDR PQ,HDR HLG',G3='Range of colours',C128=[-128,0,127,1];
pg('col','COLOR',[116,122],'Colours, HDR and picture correction.',[
 L(122,'Color Gamut','THRU,REC.709,REC.2020',G3+' of the output. THRU keeps that of the input.',{h:'PROCESSING',pic:'THRU'}),L(122,'Dynamic Range','THRU,'+DY,'Normal range (SDR) or one of two HDR kinds for the output. THRU keeps that of the input.',{pic:'THRU'}),
 L(122,'Dynamic Range Correction',[-64,0,63,1],'Corrects the range. It works only when the input and the unit use a different range.',{h:'CORRECTION'}),L(122,'Gamma Correction',[.3,1,3.3,.01,'%'],'Makes the middle tones lighter or darker.'),
 L(122,'Brightness',C128,'Brightness of the picture.'),L(122,'Contrast',C128,'Contrast of the picture.'),L(122,'Saturation',C128,'Strength of the colours.'),L(122,'Red',C128,'More or less red.'),L(122,'Green',C128,'More or less green.'),L(122,'Blue',C128,'More or less blue.'),
 ...[['SDI IN','SDI'],['HDMI IN','HDMI']].flatMap(([h,q])=>[L(122,h+': Color Gamut','Auto,REC.709,REC.2020',`${G3} of the ${q} input. Change it only when Auto gets it wrong.`,{h,l:'Color Gamut',pr:'Auto'}),L(122,h+': Dynamic Range','Auto,'+DY,`Range of the ${q} input. Change it only when Auto gets it wrong.`,{l:'Dynamic Range',pr:'Auto'})]),
 L(122,'HDMI IN: Color Space','Auto,YUV420,YUV422,YUV444,RGB Full,RGB Limited','Kind of colour signal of the HDMI input. Change it only when Auto gets it wrong.',{l:'Color Space',pr:'Auto'})],{f:9});
const AS='Off,'+N(1,16,i=>'Input '+i)+','+N(1,16,i=>'SDI '+i)+','+N(1,8,i=>'HDMI '+i)+',Audio In L,Audio In R',LV=[-32,0,10,.1,'dB'],DL=[0,null,3000,1,'ms'];
pg('aud','AUDIO',[112,116,123],'Where the sound comes from, its level and its delay.',[
 L(123,'Input Level',LV,'Volume of AUDIO IN. The lowest step is -Inf: no sound.',{h:'AUDIO IN',inf:1}),
 L([112,123],'CH. L Assign',AS,'Sound for the left AUDIO OUT connector.',{h:'AUDIO OUT',pic:'Off'}),L([112,123],'CH. R Assign',AS,'Sound for the right AUDIO OUT connector.',{pic:'Off'}),
 L([112,123],'Delay',DL,'Delays the sound of AUDIO OUT. Use it when the sound is too early.',{pic:0}),L(123,'Output Level',LV,'Volume of AUDIO OUT. The lowest step is -Inf: no sound.',{inf:1}),
 N(1,16,i=>L([112,123],`CH. ${i} Assign`,AS,`Sound for channel ${i} of the SDI and HDMI outputs.${i>8?' HDMI has eight channels.':''}`,{pic:i<4?'Off':undefined,pr:'Off',...(i==1?{h:'HDMI/SDI AUDIO EMBEDDED'}:{})})),
 L([112,123],'Embedded: Delay',DL,'Delays the sound of the SDI and HDMI outputs.',{l:'Delay',pr:0})],{f:8});

/* ---------- app: other screens ---------- */
pg('msw','MODE SW',[105,124],'Shows how the switches on the side of the unit are set. You cannot change anything here.',[L([105,124],'Control','INFO','Position of the CONTROL switch.'),L(124,'Input Select','INFO','Position of the INPUT SELECT switch.'),L(124,'Scaling Type','INFO','Scaling chosen with the SCALING TYPE button.'),L([9,124],'Switches 11 and 12','INFO','Output resolution. The check mark shows what is in use.'),L([9,124],'Switches 8, 9 and 10','INFO','Frame rate, or the output format when 11 and 12 are both ON.'),L([8,9,124],'Switches 1 to 7','INFO','Sound input, output types, 3G-SDI mapping and down conversion.')]);
pg('lib','LIBRARY',[105,125,126,127],'Keeps up to 100 sets of settings in the app. You can send them to the unit or save them as a file. The colours of the bar tell you that you are not changing the unit itself.',[
 L(125,'+ (new library)','EXEC','Makes a new library with the factory settings of the unit.'),L([125,126,127],'Import','EXEC','Brings settings into the library, from the unit or from a file.'),L([125,126,127],'Export','EXEC','Sends libraries to the unit or saves them as a file.'),L(125,'Select Library','EXEC','Choose libraries to unlock, copy or delete.'),
 L([125,126],'Library settings (three dots)','EXEC','Rename, lock, unlock, copy, delete, export to the unit or export to a file. A locked library cannot be changed or deleted.'),L(125,'Library edit (arrow)','EXEC','Opens the settings in this library. You can also change them without the unit.')]);
pages.lib.what='Keeps up to 100 sets of settings in the app. You can send them to the unit or save them as a file.';
pg('set','SETUP',[105,128],'Settings and information of the app.',[L(128,'App Settings','INFO','Language of the app. The manual does not list the languages.'),L(128,'Owner’s Manual','INFO','Shows the manual of the app.'),L(128,'Startup Guide','INFO','Shows the Startup Guide of the unit.'),L(128,'APP Version/License','INFO','Version and licence of the app.'),L(128,'Product Information (WWW)','INFO','Opens the page of the unit on Roland’s website.')]);
pg('dot','Settings of the unit (three dots)',[113,117],'Opens from the three dots at the top right.',[L([113,117],'Nickname','INFO','Gives the unit its own name. This helps when you connect several units.'),L([113,117],'Factory reset','EXEC','Puts the unit back to its factory settings.')]);
for(const q of Object.values(pages)){const s=new Set;for(const o of q.items){if(s.has(o.n))throw Error('twice '+q.id+' '+o.n);s.add(o.n);for(const v of [o.pic,o.pr])if(v!=null&&o.o&&!o.o.includes(v))throw Error('value '+q.id+' '+o.n)}}

const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return String(v);if(o.inf&&v<=o.min)return '-Inf';if(o.u=='ms')return v+'ms';const d=o.step>=1?0:o.step==.1?1:2;return v.toFixed(d)+o.u};
const src=o=>o.t=='info'||o.t=='exec'?'':o.mid!=null?` The manual prints three numbers. The middle one, ${fmt(o,o.mid)}, is used here as the start value.`:o.pic!=null?` The manual prints no factory value. ${fmt(o,o.pic)} comes from its pictures.`:o.pr!=null?` The manual prints no factory value. ${fmt(o,o.pr)} is only the start of this practice copy.`:' The manual prints no factory value, so this copy starts without one.';
const START={dc:'#ff2d20',si:'#26292a',so1:'#17e36b',so2:'#17e36b',hi:'#17e36b',ho1:'#17e36b',ho2:'#17e36b',ain:'#26292a',ref:'#26292a'};
window.VC1={pages,fmt,src,SG,AM,FR,OF,SC,led0:START,start:o=>o.mid??o.pic??o.pr??null,url:p=>p>100?`${AM}#page=${p-100}`:`${SG}#page=${p}`,label:p=>p>100?`App manual page ${p-100}`:`page ${p}`,opts:o=>o.t=='opt'||o.t=='sw'?(o.o.length>14?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+'.'+src(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+src(o):''};
}
