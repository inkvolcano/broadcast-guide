// Function menus of the LV5490 and LV5480, from the menu tree in the manual (printed pages 494 to 514). A name after the options is the setting's name in the drawing code.
(function(){
let p=494;
// key f, name l (lines with |): a choice, a number, a menu and a key that does something
const O=(f,l,o,v,k,x)=>Object.assign({f,l,p,o,v:v||o[0]},k?{k}:0,x),N=(f,l,n,k,x)=>Object.assign({f,l,p,n},k?{k}:0,x),
M=(f,l,c,k,x)=>Object.assign({f,l,p,c},k?{k}:0,x),B=(f,l,k)=>Object.assign({f,l,p},k?{k}:0),at=(n,f)=>{p=n;return f();};
const OF=['ON','OFF'],TX=['WHITE','YELLOW','CYAN','GREEN','MAGENTA','RED','BLUE'],I='I',U='U',ins='ins',LK=['1[1A]','2[1B]','3[1C]','4[1D]'],SUB=['PICTURE',...LK],S12=['STREAM1','STREAM2'],DSM=['STREAM1','STREAM2','MIX','ALIGN'],HB=['HEX','BINARY'],TD=['TEXT','DUMP'];
const yn=(l,k)=>[B(1,l+'|YES'),B(3,l+'|NO')],TAB=()=>[B(1,'COMPLETE'),B(2,'PREV|TAB'),B(3,'NEXT|TAB'),U];
const usb=()=>M(6,'USB|MEMORY',[O(1,'AUTO|FILENAME',OF,'ON'),M(2,'NAME|INPUT','chars'),M(3,'STORE',yn('OVER WR')),M(4,'FILE|DELETE',yn('DELETE')),U]);
const elog=()=>M(1,'EVENT|LOG',[O(1,'LOG',['START','STOP'],'STOP'),B(2,'CLEAR'),O(3,'LOG|MODE',['OVER WR','STOP']),usb(),U]);
const ls=()=>[O(1,'LINE|SELECT',OF,'OFF'),O(2,'FIELD',['FIELD1','FIELD2','FRAME'],'FRAME')],line=f=>M(f,'LINE SEL',[...ls(),I,U],'LINE SELECT');
const link=(f=5,l='LINK')=>O(f,l,LK,null,'LINK'),strm=()=>O(4,'STREAM|SELECT',S12),ds=f=>O(f,'3G-B-DS|DISPLAY',DSM,'MIX'),dmode=f=>O(f,'DUMP|MODE',HB);
const colr=(f,l,k,a)=>[O(f,l+'|COLOR',a,'WHITE',k),M(f,l+'|COLOR',[O(1,'STREAM1|COLOR',[...TX,'MULTI']),O(2,'STREAM2|COLOR',[...TX,'MULTI']),I,U],k)];
const info=()=>O(5,'BRIGHTNESS|INFO',['OFF','ON']);
const meas=x=>[O(1,'MEAS|POS',['P1','P2','P3'],'P1','MEASURE POSITION'),O(2,'MEAS|NUMBERS',['P1','P1+P2','P1+P2+P3'],'P1','MEASURE NUMBERS'),O(3,'MEAS|SIZE',['1 x 1','3 x 3','9 x 9'],'1 x 1','MEASURE SIZE'),...x,I,U];
const cine=h=>M(4,h?'CINELITE|/HDR':'CINELITE',[O(1,'CINELITE|DISPLAY',['OFF','f Stop','%DISPLAY','CINEZONE']),
 ...(h?[M(2,'HDR->SDR|SETUP',[info(),I,U],'HDR TO SDR SETUP')]:[]),
 ...at(505,()=>[M(2,'f Stop|SETUP',meas([B(4,'18%|REF-SET','18% REF-SET'),h?info():M(5,'GAMMA',[O(1,'GAMMA|SELECT',['0.45','USER1','USER2','USER3','USER_A','USER_B','USER_C','USER_D','USER_E']),
  M(2,'GAMMA|CAL',[M(1,'TABLE|CLEAR',yn('CLEAR')),B(2,'1 DATA|CLEAR'),B(3,'CAL SET'),O(4,'CAL|F',['22.0','16.0','11.0','8.0','5.6','4.0','2.8','2.0']),I,U]),
  M(2,'GAMMA|FILE',[M(1,'FILE|LIST',[M(3,'FILE|LOAD',yn('OVER WR')),U]),M(2,'TABLE|CLEAR',yn('CLEAR')),U]),I,U])]),'f STOP SETUP')]),
 ...at(506,()=>[M(2,'%DISPLAY|SETUP',meas([O(4,'UNIT|SELECT',['Y%','RGB%','RGB255','CV','CV DEC','HDR']),...(h?[info()]:[])])),
 M(2,'CINEZONE|SETUP',[O(1,'CINEZONE|FORM',['GRADATE','STEP','SEARCH']),N(2,'UPPER',[-6.3,100,109.4],'UPPER [ % ]',{d:1}),N(3,'LOWER',[-7.3,0,108.4],'LOWER [ % ]',{d:1}),N(2,'LEVEL',[-7.3,40,109.4],'LEVEL [ % ]',{d:1}),...(h?[N(4,'REF',[0,50,100],'REF [ % ]',{d:1}),info()]:[]),I,U]),
 ...(h?[O(3,'HDR->SDR',['NORMAL','HIGH','DISABLE'],null,'HDR TO SDR')]:[]),O(4,'CINELITE|ADVANCE',['OFF','ON']),...(h?[O(5,'HDR ZONE',['OFF','ON'])]:[]),I,U])],h?'CINELITE/ HDR':0);
const lev=()=>M(5,'LEVEL|SETTING',[N(1,'OVER|dBFS',[-40,0,0],0,{d:1}),N(2,'WARNING|dBFS',[-40,-18,0],0,{d:1}),N(3,'REF|dBFS',[-40,-20,0],0,{d:1}),U]);
const chs=()=>[O(1,'DISPLAY|CHANNEL',[...Array(16)].map((q,i)=>String(i+1))),O(2,'ALIGN',['LSB 1st','MSB 1st']),I,U],prm=l=>[O(1,l+'|PROGRAM',[1,2,3,4,5,6,7,8].map(i=>'PRM'+i)),U];
const dop=()=>[O(4,'DISPLAY',['SERIAL','COMPO','BINARY','PICTURE','STREAM1','STREAM2','S1 SERIAL','S1 COMPO','S1 BINARY','S2 SERIAL','S2 COMPO','S2 BINARY']),O(5,'LINK',SUB,0,'LINK')];
const ar=(f,l,x,k)=>M(f,l,[...x,link(),I,U],k),DG=()=>[O(1,'DISPLAY',TD),dmode(2)];
const IT=['A','B','C','D'].flatMap((c,i)=>[O(i+1,'1'+c,OF,i?'OFF':'ON'),O(i+1,'2'+c,OF,i?'OFF':'ON')]);
const trig=(X,Y,k)=>[M(1,'ON/OFF|RESET',[O(1,'CURSOR',OF,'OFF'),B(6,'CURSOR|RESET'),U],'ON/OFF RESET'),O(2,'XY SEL',k?['X','Y']:['X','Y','Tr, Tf']),O(3,'X UNIT',X),O(3,'Y UNIT',Y),O(4,'FD VAR',['REF','DELTA','TRACK']),...(k?[]:[B(5,'REF SET')]),O(6,'TRIGGER',['RUN','STOP']),U];
const FL=['100kHz','1kHz','100Hz','10Hz','TIMING','ALIGNMENT'],lsel=()=>link(5,'LINK|SELECT');
window.ZenTree={
MULTI:at(494,()=>[O(1,'LAYOUT|SELECT',[1,2,3,4,5].map(i=>'USER '+i)),...[['WFM','WFM'],['VEC','VECTOR'],['PIC','PICTURE'],['AUDIO','AUDIO'],['STATUS','STATUS'],['EYE','EYE']].map(([l,k],i)=>B(i+2,'MULTI|'+l,'MULTI '+k))]),
INPUT:at(495,()=>[...IT,O(1,'1A - 1B',OF),O(2,'1C - 1D',OF,'OFF'),O(3,'2A - 2B',OF,'OFF'),O(4,'2C - 2D',OF,'OFF'),O(1,'1A - 1D',['ON']),O(2,'2A - 2D',['ON']),O(5,'INPUT|GROUP',['1','2']),O(6,'OPERATE|CH MODE',['COM','INDIVIDUAL']),O(7,'DISPLAY',['SINGLE','SIMUL'])]),
SYS:at(496,()=>[M(1,'SIGNAL|IN OUT',TAB()),M(2,'SYSTEM|SETUP',TAB()),M(3,'SYSTEM|INFO',[U]),M(4,'LICENSE',[B(2,'CLEAR'),B(3,'REGISTER'),B(4,'REMOVE'),U]),N(5,'LCD|BACK LIGHT',[1,28,32]),B(6,'LCD|OFF'),M(7,'INITIALIZE',[B(1,'PARAM INIT|YES'),B(2,'LAYOUT INIT|YES'),B(3,'ALL INIT|YES'),B(5,'INIT|CANCEL')])]),
CAP:at(497,()=>[O(1,'TRIGGER',['MANUAL','ERROR']),B(2,'REFRESH'),O(3,'DISPLAY',['REAL','HOLD','BOTH']),M(4,'FILE|TYPE',[O(1,'BMP',OF),O(2,'BSG',OF),O(3,'DPX',OF),O(4,'TIF',OF),O(5,'FRM',OF),U]),B(5,'STORE'),M(6,'RECALL',[B(1,'RECALL'),M(3,'DELETE|FILE',yn('DELETE')),U],'USB MEMORY'),B(7,'SELECT|CH')]),
RECALL:at(498,()=>[...[1,2,3,4,5,6].map(i=>B(i,'No.'+i)),B(7,'more')]),
MEM:at(498,()=>[M(1,'COMMENT|INPUT',ins),M(2,'STORE',yn('OVER WRITE')),M(3,'DELETE',yn('DELETE')),M(5,'ALL COPY|USB->INT',yn('COPY USB->INT')),M(6,'ALL COPY|INT->USB',yn('COPY INT->USB'))]),
WFM:at(499,()=>[M(1,'INTEN/|SCALE/DISPLAY',[N(1,'WFM|INTEN',[-128,0,127],'WFM INTENSITY'),...colr(2,'WFM',0,[...TX,'MULTI']),
  M(3,'WFM|SCALE',[N(1,'SCALE|INTEN',[-8,4,7]),O(2,'SCALE|COLOR',TX,'YELLOW'),O(3,'SCALE|UNIT',['HDV,SD%','HDV,SDV','HD%,SD%','150%','1023','1023,255','3FF'],'HD%,SD%'),O(4,'75%COLOR|SCALE',OF,'OFF'),I,U]),
  M(4,'WFM|DISPLAY',[O(1,'WFM|MODE',['OVERLAY','PARADE'],'PARADE'),...[['Y','Cb','Cr'],['X','Y','Z'],['G','B','R'],['R','G','B']].flatMap(L=>L.map((l,i)=>O(i+2,'CH'+(i+1)+'|'+l,OF,'ON',l))),O(5,'4Y|PARADE',OF,'OFF'),ds(5),I,U],'WFM MODE'),I,U],'WFM INTEN/CONFIG'),
 ...at(500,()=>[M(2,'GAIN/|FILTER',[O(1,'GAIN|VARIABLE',['CAL','VARIABLE']),O(2,'GAIN|MAG',['x1','x5']),O(3,'FILTER',['FLAT','LOW PASS','LUM','FLAT+LUM','LUM+CRMA']),O(4,'SCALE|JUMP',['0%','10%','20%','30%','40%','50%','60%','70%','80%','90%','CURSOR']),I,U],'GAIN / FILTER'),
  M(3,'SWEEP',[O(1,'SWEEP',['H','V']),O(2,'H SWEEP',['1H','2H']),O(2,'V SWEEP',['1V','2V']),O(3,'SWEEP|MAG',['x1','x10','x20','x40','ACTIVE','BLANK']),O(4,'FIELD',['FIELD1','FIELD2']),O(5,'BLANKING',['REMOVE','H VIEW','V VIEW','ALL VIEW']),I,U]),
  line(4),M(5,'CURSOR',[O(1,'CURSOR',['ON','BOTH','OFF'],'OFF'),O(2,'XY SEL',['X','Y'],'Y','XY SELECT'),O(3,'Y UNIT',['mV','%','R%','DEC','HEX','HDR'],'%'),O(3,'X UNIT',['sec','Hz']),O(4,'FD VAR',['REF','DELTA','TRACK'],0,'FD VALUE'),O(5,'CURSOR|VALUE',OF,'OFF'),B(5,'REFSET','REF SET'),I,U]),I,
  M(7,'COLOR|SYSTEM',[O(1,'COLOR|MATRIX',['YCbCr','XYZ','GBR','RGB','COMPOSITE']),O(2,'YGBR',OF,'OFF'),O(2,'YRGB',OF,'OFF'),O(4,'COMPOSIT|FORMAT',['AUTO','NTSC','PAL'],0,'COMPOSITE FORMAT'),O(5,'SETUP',['0%','7.5%']),I,U])])]),
VECT:at(501,()=>[M(1,'INTEN/|SCALE',[N(1,'VECT|INTEN',[-128,0,127],'VECTOR INTENSITY'),...colr(2,'VECT','VECTOR COLOR',TX),M(3,'VECT|SCALE',[N(1,'SCALE|INTEN',[-8,4,7],'SCALE INTENSITY'),O(2,'SCALE|COLOR',TX,'YELLOW'),O(3,'IQ AXIS',OF,'OFF'),O(4,'VECT|SCALE',['AUTO','BT.601','BT.709','DCI','BT.2020'],0,'VECTOR SCALE'),I,U],'VECTOR SCALE'),I,U],'VECT INTEN/CONFIG'),
 O(1,'5BAR|SCALE',['%','mV']),M(1,'SCALE',[O(3,'HIST|SCALE',['%','HDR']),I,U],'HISTOGRAM SCALE'),
 M(1,'SCALE',[O(1,'TRIANGLE1',['BT.601(525)','BT.601(625)','BT.709','DCI','BT.2020','OFF'],'OFF'),O(2,'TRIANGLE2',['BT.601(525)','BT.601(625)','BT.709','DCI','BT.2020','OFF'],'OFF'),O(3,'COLOR',OF),
  M(4,'SUB SCALE',[O(1,'TEMP|SCALE',OF,'OFF'),O(2,'GRID',OF),O(3,'D65',OF,'ON','WHITE POINT'),O(4,'TRIANGLE|CAPTION',OF,'OFF'),I,U]),
  M(5,'USER|TRIANGLE',[O(1,'TRIANGLE',['1','2','OFF'],'OFF'),O(2,'PRIMARY|COLOR',['G','B','R']),N(3,'x VALUE',[0,.17,1],0,{d:3}),N(4,'y VALUE',[0,.797,1],0,{d:3}),...at(502,()=>[M(5,'COMMENT|INPUT',ins)]),I,U]),I,U],'CIE DIAGRAM SCALE'),
 ...at(502,()=>[M(2,'VECT|GAIN',[O(1,'GAIN|VARIABLE',['CAL','VARIABLE']),O(2,'GAIN|MAG',['x1','x5','IQ-MAG']),I,U],'VECTOR GAIN'),O(2,'5BAR|SEQUENCE',['GBR','RGB']),
  M(2,'CIE|DIAGRAM',[O(1,'DISP|TYPE',['DIAGRAM','TEMP'],0,'DISPLAY MODE'),O(2,'CIE STD',['CIE1931','CIE1976'],0,'CIE STANDARD'),O(3,'CLIP',OF,'OFF'),O(4,'FILTER',OF),M(5,'MANUAL|SETUP',[O(1,'MANUAL|SETUP',OF,'OFF','MANUAL'),N(5,'GAMMA|SETUP',[1.5,2.2,3],0,{d:2}),I,U]),I,U],'CIE DIAGRAM SETTING'),
  line(3),M(4,'MARKER',[O(1,'MARKER',OF,'OFF'),I,U]),M(4,'CURSOR',[O(1,'CURSOR',OF,'OFF'),I,U]),M(5,'DISPLAY',[O(1,'MODE',['VECTOR','5BAR','HISTOGRAM','CIE DIAGRAM']),ds(5),I,U]),I]),
 ...at(503,()=>[M(7,'COLOR|SYSTEM',[O(1,'COLOR|MATRIX',['COMPONENT','COMPOSITE']),O(2,'COMPOSIT|FORMAT',['AUTO','NTSC','PAL'],0,'COMPOSITE FORMAT'),O(3,'SETUP',['0%','7.5%']),O(4,'COLOR|BAR',['100%','75%']),I,U])])]),
PIC:at(504,()=>[M(1,'ADJUST',[O(1,'MONO/|COLOR',['COLOR','MONO']),O(2,'CHROMA|UP',['NORMAL','UP']),N(3,'BRIGHT-|NESS[%]',[-50,0,50],'BRIGHTNESS [ % ]',{d:1}),N(4,'CONTRAST|[%]',[0,100,200],'CONTRAST [ % ]',{d:1}),M(5,'GAIN/|BIAS',[M(1,'GAIN',[...['R','G','B','CHROMA'].map((l,i)=>N(i+1,l+'|GAIN[%]',[0,100,200],l+' GAIN [ % ]',{d:1})),I,U]),M(2,'BIAS',[...['R','G','B'].map((l,i)=>N(i+1,l+'|BIAS[%]',[-50,0,50],l+' BIAS [ % ]',{d:1})),I,U]),I,U]),I,U]),
 M(2,'MARKER',[O(1,'FRAME|MARKER',OF,'OFF'),O(2,'CENTER|MARKER',OF,'OFF'),O(3,'ASPECT|MARKER',['OFF','17:9','16:9','14:9','13:9','4:3','2.39:1','AFD']),N(4,'ASPECT|SHADOW[%]',[0,50,100],'ASPECT SHADOW'),M(5,'SAFETY|ZONE',[O(1,'SAFE|ACTION',['ARIB','SMPTE','USER1','OFF'],'OFF'),O(2,'SAFE|TITLE',['ARIB','SMPTE','USER2','OFF'],'OFF'),M(3,'USER1/2|SET',[N(1,'USER1|WIDTH[%]',[0,90,100],'USER1 WIDTH [ % ]'),N(2,'USER1|HEIGHT[%]',[0,90,100],'USER1 HEIGHT [ % ]'),N(3,'USER2|WIDTH[%]',[0,80,100],'USER2 WIDTH [ % ]'),N(4,'USER2|HEIGHT[%]',[0,80,100],'USER2 HEIGHT [ % ]'),O(5,'USER1/2|ASPECT',['OFF','ON']),I,U]),I,U]),I,U]),
 ...at(505,()=>[M(3,'LINE SEL',[...ls(),...['AV|PHASE'].map(l=>M(3,l,[N(1,'AV MEASURE|TOP',[0,50,100]),N(2,'AV MEASURE|LEFT',[0,0,99]),N(3,'AV MEASURE|RIGHT',[0,0,99]),O(4,'AV MEASURE|SUB IMAGE',['SUB 1','SUB 2','SUB 3','SUB 4']),I,U])),
   M(4,'NOISE|SETUP',[O(1,'CURSOR|CH',['A1','A2','TRACK','OFF']),O(2,'SIGNAL',['Y','G','B','R']),M(3,'FILTER',[O(1,'LPF',['30MHz','24MHz','20MHz','15MHz','7.5MHz','3.7MHz','THROUGH'],'THROUGH'),O(2,'HPF',['OFF','ON']),I,U]),O(4,'RESULTS|SIZE',['SMALL','LARGE']),M(5,'ALARM',[O(1,'ALARM|UNIT',['OFF','ON'],null,'ALERT UNIT'),N(2,'ALARM|LEVEL',[-80,-60,0],'ALERT LEVEL'),I,U],'ALERT / LEVEL BAR'),I,U]),O(5,'NOISE',['STOP','START']),I,U],'LINE SELECT'),cine(0),cine(1)]),
 ...at(506,()=>[M(5,'FOCUS',[O(1,'SIZE',['FIT','REAL','x2'],0,'PICTURE MODE'),O(2,'FOCUS|ASSIST',OF,'OFF'),O(3,'EDGE|SENSITIVE',['LOW','MIDDLE','HIGH','V-HIGH','U-HIGH'],'MIDDLE','SENSITIVE'),O(4,'PIC|LEVEL',['OFF','EMBOSS','25','50','75','100'],0,'PICTURE LEVEL'),O(5,'EDGE|COLOR',['WHITE','RED','GREEN','BLUE']),I,U]),I,
  M(7,'DISPLAY',[O(1,'SIZE',['FIT','REAL','x2','FULL FRM']),O(2,'GAMUT|ERR DISP',['OFF','WHITE','RED','MESH']),ds(3),O(4,'STATUS|INFO',OF),I,U])])]),
AUDIO:at(507,()=>[M(1,'MAPPING',TAB()),O(2,'DISPLAY|MODE',['LISSAJOU','METER','SURROUND','STATUS']),
 M(3,'METER|SETUP',[O(1,'DYNAMIC|RANGE',['60DBFS','90DBFS','MAG']),O(2,'RESPONSE',['TRUEPEAK','PPM','VU']),O(3,'PPM|MODE',['PPM(I)','PPM(II)']),O(3,'PEAK|METER',['TRUE','PPM(I)','PPM(II)']),N(4,'PEAK|HOLD',[0,.5,5],0,{d:1,hold:1}),lev(),I,U]),
 M(4,'LISSAJOU|SETUP',[N(1,'LISSAJOU|INTEN',[-8,0,7]),N(2,'SCALE|INTEN',[-8,4,7]),O(3,'DISPLAY',['MULTI','SINGLE']),O(4,'FORM',['X-Y','MATRIX']),O(5,'AUTO|GAIN',OF),I,U]),
 M(4,'SURROUND|SETUP',[N(1,'SURROUND|INTEN',[-8,4,7]),N(2,'SCALE|INTEN',[-8,4,7]),O(3,'SURROUND|5.1',['NORMAL','PHANTOM']),O(5,'AUTO|GAIN',OF),I,U]),
 M(4,'STATUS|SETUP',[elog(),...at(508,()=>[M(2,'METADATA',[M(1,'DOLBY E|METADATA',prm('DOLBY')),M(1,'DOLBY D|METADATA',[U]),M(1,'DOLBY D+|METADATA',[U]),M(2,'EBI|METADATA',prm('DISPLAY')),I,U]),M(3,'CHANNEL|STATUS',chs()),M(4,'USER|BIT',chs()),B(5,'ERROR|RESET'),I,U])]),
 ...at(508,()=>[M(5,'ERROR|SETUP',[B(1,'COMPLETE'),U]),I,N(7,'PHONES|VOLUME',[0,0,63])])]),
STATUS:at(509,()=>[elog(),M(2,'SDI|ANALYSIS',[M(1,'DATA|DUMP',[O(1,'MODE',['RUN','HOLD','FRM CAP']),M(2,'DUMP|OPERATION',[O(1,'JUMP',['END','START','EAV','SAV']),O(2,'FD|1CLICK',['1','10','50']),O(3,'FD|FUNCTION',['LINE','SAMPLE']),...dop(),usb(),U]),...dop(),I,U]),
  ...at(510,()=>[M(2,'EXT REF|PHASE',[B(1,'REF SET|USER'),B(2,'REF SET|DEFAULT'),O(3,'REF|SELECT',['EXT','SDI']),O(4,'0H|TIMING',['LEGACY','SERIAL']),I,U]),M(3,'NMI|INFO',[B(1,'STATUS')]),M(4,'AV|PHASE',[O(1,'SCALE|MAX',['50ms','100ms','500ms','1.0s','2.5s']),B(2,'REFRESH'),M(5,'AV PHASE|SETUP',[B(1,'COMPLETE'),U]),U]),I,U])],'SDI/IP ANALYSIS'),
 ...at(510,()=>[M(3,'ANC DATA|VIEWER',[M(1,'ANC DUMP',[O(2,'HOLD|TIME',['HOLD','1s','3s'],'3s'),dmode(3),U]),B(2,'PAGE|UP'),B(3,'PAGE|DOWN'),strm(),link(),I,U]),
  M(4,'ANC|PACKET',[M(1,'PACKET|ANALYSIS',[M(1,'EDH',[O(1,'DISPLAY',TD),dmode(2),I,U]),M(2,'PAYLOAD|ID',[strm(),link(),I,U]),M(3,'CONTROL|PACKET',[...DG(),O(3,'GROUP',['1','2','3','4']),strm(),link(),I,U]),
   ...at(511,()=>[M(4,'V-ANC',[M(1,'ARIB',[ar(1,'CLOSED|CAPTION',[O(1,'DISPLAY',TD),O(2,'TYPE',['HD','SD','ANALOG','CELLULAR']),dmode(3)]),ar(2,'NET-Q',[O(1,'DISPLAY',['TEXT','DUMP','Q LOG','FORMAT']),dmode(2),B(2,'Q LOG|CLEAR'),M(3,'BIT|MASK',[B(1,'COMPLETE'),B(4,'ALL ON'),B(5,'ALL OFF'),U]),usb()]),ar(3,'DATA|TRIGGER',DG()),ar(4,'USER|DATA 1',[dmode(2)]),ar(5,'USER|DATA 2',[dmode(2)]),I,U]),M(2,'SMPTE',[M(5,'AFD',[...DG(),strm(),link(),I,U]),U]),link(),I,U])]),
   ...at(512,()=>[M(5,'CUSTOM|SEARCH',[M(1,'ID|SET',[N(1,'DID',[0,0,255],0,{hex:1}),N(2,'SDID/DBN',[-1,-1,255],0,{hex:1}),B(3,'SET'),U]),dmode(2),O(3,'Y/C|SELECT',['Y','C']),strm(),link(),I,U]),I,U])]),link(),I,U])]),
 ...at(512,()=>[M(5,'STATUS|SETUP',TAB()),I,B(7,'ERROR|CLEAR')])]),
EYE:at(513,()=>[M(1,'INTEN/|SCALE',[N(1,'EYE|INTEN',[-128,0,127]),N(1,'JITTER|INTEN',[-128,0,127]),O(2,'EYE|COLOR',TX),O(2,'JITTER|COLOR',TX),N(3,'SCALE|INTEN',[-8,4,7]),O(4,'SCALE|COLOR',TX,'YELLOW'),lsel(),I,U]),O(2,'MODE',['EYE','JITTER']),
 M(3,'EYE|SETUP',[O(1,'GAIN|VARIABLE',['CAL','VARIABLE']),O(2,'SWEEP',['2UI','4UI','16UI'],'4UI'),O(3,'FILTER',FL),M(4,'CURSOR/|TRIGGER',trig(['sec','Hz','UIp-p'],['V','%'])),lsel(),I,U]),
 ...at(514,()=>[M(3,'JITTER|SETUP',[M(1,'GAIN|SWEEP',[O(1,'GAIN|MAG',['x1','x2','x8'],'x8'),O(2,'SWEEP',['1H','2H','1V','2V']),lsel(),I,U]),O(2,'FILTER',FL),M(3,'CURSOR/|TRIGGER',trig(['sec','Hz'],['sec','UIp-p'],1)),M(4,'PEAK|HOLD',[O(1,'PEAK|HOLD',OF,'OFF'),B(2,'CLEAR'),lsel(),I,U]),lsel(),I,U]),M(4,'ERROR|SETUP',TAB()),lsel(),I])])};
})();
