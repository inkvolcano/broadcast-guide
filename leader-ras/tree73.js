// Function menus of the LV7390, from the menu tree in its manual (printed pages 421 to 439). A name after the options is the setting's name in the shared code.
(function(){
let p=421;
// key f, name l (lines with |): a choice, a number, a menu and a key that does something
const O=(f,l,o,v,k,x)=>Object.assign({f,l,p,o,v:v==null?o[0]:v},k?{k}:0,x),N=(f,l,n,k,x)=>Object.assign({f,l,p,n},k?{k}:0,x),
M=(f,l,c,k,x)=>Object.assign({f,l,p,c},k?{k}:0,x),B=(f,l,k)=>Object.assign({f,l,p},k?{k}:0),at=(n,f)=>{p=n;return f();};
const OF=['ON','OFF'],TX=['WHITE','YELLOW','CYAN','GREEN','MAGENTA','RED','BLUE'],I='I',U='U',ins='ins',SUB=['PICTURE','1[A]','2[B]','3[C]','4[D]'],S12=['STREAM1','STREAM2'],HB=['HEX','BINARY'],TD=['TEXT','DUMP'];
const yn=(l,k)=>[B(1,l+'|YES'),B(3,l+'|NO')];
const usb=()=>M(6,'USB|MEMORY',[O(1,'AUTO|FILENAME',OF,'ON'),M(2,'NAME|INPUT','chars'),M(3,'STORE',yn('OVER WR')),M(4,'FILE|DELETE',yn('DELETE')),U]);
const elog=()=>M(1,'EVENT|LOG',[O(1,'LOG',['START','STOP'],'STOP'),B(2,'CLEAR'),O(3,'LOG|MODE',['OVER WR','STOP']),usb(),U]);
const line=(f)=>M(f,'LINE SEL',[O(1,'LINE|SELECT',['ON','OFF','CINELITE'],'OFF'),O(2,'FIELD',['FIELD1','FIELD2','FRAME'],'FRAME'),I,U],'LINE SELECT');
const link=()=>O(5,'LINK',SUB.slice(1),'1[A]','SUB'),strm=()=>O(4,'STREAM|SELECT',S12),ds=f=>O(f,'3G-B-DS|DISPLAY',['STREAM1','STREAM2','ALIGN'],'ALIGN'),dmode=f=>O(f,'DUMP|MODE',HB);
const meas=(x)=>[O(1,'MEAS|POS',['P1','P2','P3'],'P1','MEASURE POSITION'),O(2,'MEAS|NUMBERS',['P1','P1+P2','P1+P2+P3'],'P1','MEASURE NUMBERS'),O(3,'MEAS|SIZE',['1 x 1','3 x 3','9 x 9'],'1 x 1','MEASURE SIZE'),...x,I,U];
const cine=hdr=>M(4,hdr?'CINELITE|/HDR':'CINELITE',[O(1,'CINELITE|DISPLAY',['OFF','f Stop','%DISPLAY','CINEZONE']),
 M(2,'f Stop|SETUP',meas([B(4,'18%|REF-SET','18% REF-SET'),M(5,'GAMMA',[O(1,'GAMMA|SELECT',['0.45','USER1','USER2','USER3','USER_A','USER_B','USER_C','USER_D','USER_E']),
  M(2,'GAMMA|CAL',[M(1,'TABLE|CLEAR',yn('CLEAR')),B(2,'1 DATA|CLEAR'),B(3,'CAL SET'),O(4,'CAL|F',['22.0','16.0','11.0','8.0','5.6','4.0','2.8','2.0']),I,U]),
  M(2,'GAMMA|FILE',[M(1,'FILE|LIST',[M(3,'FILE|LOAD',yn('OVER WR')),U]),M(2,'TABLE|CLEAR',yn('CLEAR')),U]),I,U])]),'f STOP SETUP'),
 M(2,'%DISPLAY|SETUP',meas([O(4,'UNIT|SELECT',['Y%','RGB%','RGB255','CV'])])),
 M(2,'CINEZONE|SETUP',[O(1,'CINEZONE|FORM',['GRADATE','STEP','SEARCH']),N(2,'UPPER[%]',[-6.3,100,109.4],'UPPER [ % ]',{d:1}),N(3,'LOWER[%]',[-7.3,0,108.4],'LOWER [ % ]',{d:1}),N(2,'LEVEL[%]',[-7.3,40,109.4],'LEVEL [ % ]',{d:1}),...(hdr?[N(4,'REF[%]',[0,50,100],'REF [ % ]',{d:1})]:[]),O(5,'BRIGHTNESS|INFO',['OFF','ON']),I,U]),
 O(4,'CINELITE|ADVANCE',['OFF','ON']),...(hdr?[O(5,'HDR ZONE',['OFF','ON'])]:[]),I,U],hdr?'CINELITE/ HDR':0);
const lev=()=>M(5,'LEVEL|SETTING',[N(1,'OVER|dBFS',[-40,0,0],0,{d:1}),N(2,'WARNING|dBFS',[-40,-18,0],0,{d:1}),N(3,'REF|dBFS',[-40,-20,0],0,{d:1}),U]);
const chs=()=>[O(1,'DISPLAY|CHANNEL',[...Array(16)].map((q,i)=>String(i+1))),O(2,'ALIGN',['LSB 1st','MSB 1st']),I,U],prm=l=>[O(1,l+'|PROGRAM',[1,2,3,4,5,6,7,8].map(i=>'PRM'+i)),U];
const dop=()=>[O(4,'DISPLAY',['SERIAL','COMPO','BINARY','PICTURE','STREAM1','STREAM2','S1 SERIAL','S1 COMPO','S1 BINARY','S2 SERIAL','S2 COMPO','S2 BINARY']),O(5,'LINK',SUB,0,'SUB')];
const ar=(f,l,x,k)=>M(f,l,[...x,O(5,'LINK',SUB.slice(1),'1[A]','SUB'),I,U],k),DG=()=>[O(1,'DISPLAY',TD),dmode(2)];
const T=window.ZenTree={
CAP:[B(2,'REFRESH'),O(3,'DISPLAY',['REAL','HOLD','BOTH']),M(4,'FILE|TYPE',[O(1,'BMP',OF),O(2,'BSG',OF),U]),B(5,'STORE'),M(6,'RECALL',[B(1,'RECALL'),M(3,'DELETE|FILE',yn('DELETE')),U],'USB MEMORY'),B(7,'SELECT|CH')],
INPUT:[...['A','B','C','D'].map((l,i)=>O(i+1,l,OF,i?'OFF':'ON')),O(1,'A - B',OF),O(2,'C - D',OF,'OFF'),O(1,'A - D',['ON']),O(6,'OPERATE|CH MODE',['COM','INDIVIDUAL']),O(7,'DISPLAY',['SINGLE','SIMUL'])],
RECALL:at(422,()=>[...[1,2,3,4,5,6].map(i=>B(i,'No.'+i)),B(7,'more')]),
MEM:at(422,()=>[M(1,'COMMENT|INPUT',ins),M(2,'STORE',yn('OVER WRITE')),M(3,'DELETE',yn('DELETE')),M(5,'ALL COPY|USB->INT',yn('COPY USB->INT')),M(6,'ALL COPY|INT->USB',yn('COPY INT->USB'))]),
SYS:at(423,()=>[M(1,'SIGNAL|IN OUT',[B(1,'COMPLETE'),B(2,'PREV|TAB'),B(3,'NEXT|TAB'),U]),M(2,'SYSTEM|SETUP',[B(1,'COMPLETE'),B(2,'PREV|TAB'),B(3,'NEXT|TAB'),M(5,'TALLY EXT|COMMENT|INPUT',ins,'TALLY EXT COMMENT'),M(5,'CAMERA ID|LOCAL LABEL|INPUT',ins,'CAMERA ID LOCAL LABEL'),M(5,'REMOTE|LABEL|INPUT',ins,'REMOTE LABEL'),U]),
 ...at(424,()=>[M(3,'SYSTEM|INFO',[U]),M(4,'LICENSE',[B(2,'CLEAR'),B(3,'REGISTER'),B(4,'REMOVE'),U]),M(7,'INITIALIZE',[B(1,'PARAM INIT|YES'),B(2,'LAYOUT INIT|YES'),B(3,'OPERATE INIT|YES'),B(4,'ALL INIT|YES'),B(5,'INIT|CANCEL')])])]),
MULTI:at(425,()=>[...[1,2,3,4,5,6].map(i=>B(i,'LAYOUT|USER '+i)),O(1,'SELECT',[1,2,3,4,5,6].map(i=>'USER '+i),0,'LAYOUT SELECT'),...['WFM','VECTOR','PICTURE','AUDIO','STATUS'].map((l,i)=>B(i+2,'MULTI|'+l))]),
WFM:at(426,()=>[M(1,'INTEN/|SCALE/DISPLAY',[N(1,'WFM|INTEN',[-128,0,127],'WFM INTENSITY'),O(2,'WFM|COLOR',[...TX,'MULTI']),
  M(3,'WFM|SCALE',[N(1,'SCALE|INTEN',[-8,4,7]),O(2,'SCALE|COLOR',TX,'YELLOW'),O(3,'SCALE|UNIT',['HDV,SD%','HDV,SDV','HD%,SD%','150%','1023','1023,255','3FF'],'HD%,SD%'),O(4,'75%COLOR|SCALE',OF,'OFF'),I,U]),
  M(4,'WFM|DISPLAY',[O(1,'WFM|MODE',['OVERLAY','PARADE'],'PARADE'),...[['Y','Cb','Cr'],['G','B','R'],['R','G','B']].flatMap(L=>L.map((l,i)=>O(i+2,'CH'+(i+1)+'|'+l,OF,'ON',l))),O(5,'4Y|PARADE',OF,'OFF'),ds(5),I,U],'WFM MODE'),I,U],'WFM INTEN/CONFIG'),
 ...at(427,()=>[M(2,'GAIN/|FILTER',[O(1,'GAIN|VARIABLE',['CAL','VARIABLE']),O(2,'GAIN|MAG',['x1','x5']),O(3,'FILTER',['FLAT','LOW PASS','LUM','FLAT+LUM','LUM+CRMA']),O(4,'SCALE|JUMP',['0%','10%','20%','30%','40%','50%','60%','70%','80%','90%','CURSOR']),I,U],'GAIN / FILTER'),
  M(3,'SWEEP',[O(1,'SWEEP',['H','V']),O(2,'H SWEEP',['1H','2H']),O(2,'V SWEEP',['1V','2V']),O(3,'SWEEP|MAG',['x1','x10','x20','x40','ACTIVE','BLANK']),O(4,'FIELD',['FIELD1','FIELD2']),O(5,'BLANKING',['REMOVE','H VIEW','V VIEW','ALL VIEW']),I,U]),
  line(4),M(5,'CURSOR',[O(1,'CURSOR',OF,'OFF'),O(2,'XY SEL',['X','Y'],'Y','XY SELECT'),O(3,'Y UNIT',['mV','%','R%','DEC','HEX','HDR'],'%'),O(3,'X UNIT',['sec','Hz']),O(4,'FD VAR',['REF','DELTA','TRACK'],0,'FD VALUE'),O(5,'CURSOR|VALUE',OF,'OFF'),B(5,'REFSET','REF SET'),I,U]),I]),
 ...at(428,()=>[M(7,'COLOR|SYSTEM',[O(1,'COLOR|MATRIX',['YCbCr','GBR','RGB','COMPOSITE']),O(2,'YGBR',OF,'OFF'),O(2,'YRGB',OF,'OFF'),O(4,'COMPOSITE|FORMAT',['AUTO','NTSC','PAL']),O(5,'SETUP',['0%','7.5%']),I,U])])]),
VECT:at(429,()=>[M(1,'INTEN/|SCALE',[N(1,'VECTOR|INTEN',[-128,0,127],'VECTOR INTENSITY'),O(2,'VECTOR|COLOR',[...TX,'MULTI']),M(3,'VECTOR|SCALE',[N(1,'SCALE|INTEN',[-8,4,7],'SCALE INTENSITY'),O(2,'SCALE|COLOR',TX,'YELLOW'),O(3,'IQ AXIS',OF,'OFF'),O(4,'VECTOR|SCALE',['AUTO','BT.601','BT.709']),I,U]),I,U],'VECT INTEN/CONFIG'),
 M(2,'VECTOR|GAIN',[O(1,'GAIN|VARIABLE',['CAL','VARIABLE']),O(2,'GAIN|MAG',['x1','x5','IQ-MAG']),I,U]),line(3),M(4,'MARKER',[O(1,'MARKER',OF,'OFF'),I,U]),M(5,'DISPLAY',[O(1,'MODE',['VECTOR']),ds(5),U]),I,
 M(7,'COLOR|SYSTEM',[O(1,'COLOR|MATRIX',['COMPONENT','COMPOSITE']),O(2,'COMPOSITE|FORMAT',['AUTO','NTSC','PAL']),O(3,'SETUP',['0%','7.5%']),O(4,'COLOR|BAR',['100%','75%']),I,U])]),
PIC:at(430,()=>[M(1,'ADJUST',[O(1,'MONO/|COLOR',['COLOR','MONO']),O(2,'CHROMA|UP',['NORMAL','UP']),N(3,'BRIGHT-|NESS[%]',[-50,0,50],'BRIGHTNESS [ % ]',{d:1}),N(4,'CONTRAST|[%]',[0,100,200],'CONTRAST [ % ]',{d:1}),M(5,'GAIN/|BIAS',[M(1,'GAIN',[...['R','G','B','CHROMA'].map((l,i)=>N(i+1,l+'|GAIN[%]',[0,100,200],l+' GAIN [ % ]',{d:1})),I,U]),M(2,'BIAS',[...['R','G','B'].map((l,i)=>N(i+1,l+'|BIAS[%]',[-50,0,50],l+' BIAS [ % ]',{d:1})),I,U]),I,U]),I,U]),
 M(2,'MARKER',[O(1,'FRAME|MARKER',OF,'OFF'),O(2,'CENTER|MARKER',OF,'OFF'),O(3,'ASPECT|MARKER',['OFF','17:9','16:9','14:9','13:9','4:3','2.39:1','AFD']),N(4,'ASPECT|SHADOW[%]',[0,50,100],'ASPECT SHADOW'),M(5,'SAFETY|ZONE',[O(1,'SAFE|ACTION',['ARIB','SMPTE','USER1','OFF'],'OFF'),O(2,'SAFE|TITLE',['ARIB','SMPTE','USER2','OFF'],'OFF'),M(3,'USER1/2|SET',[N(1,'USER1|WIDTH[%]',[0,90,100],'USER1 WIDTH [ % ]'),N(2,'USER1|HEIGHT[%]',[0,90,100],'USER1 HEIGHT [ % ]'),N(3,'USER2|WIDTH[%]',[0,80,100],'USER2 WIDTH [ % ]'),N(4,'USER2|HEIGHT[%]',[0,80,100],'USER2 HEIGHT [ % ]'),I,U]),I,U]),I,U]),
 line(3),...at(431,()=>[cine(0),cine(1)]),I,...at(432,()=>[M(7,'DISPLAY',[O(1,'SIZE',['FIT','REAL','x2','FULL FRM']),ds(3),O(4,'STATUS|INFO',['OFF','ON']),I,U])])]),
AUDIO:at(433,()=>[M(1,'MAPPING',[B(1,'COMPLETE'),B(2,'PREV|TAB'),B(3,'NEXT|TAB'),U]),O(2,'DISPLAY|MODE',['LISSAJOU','METER','SURROUND','STATUS','LOUDNESS']),
 M(3,'METER|SETUP',[O(1,'DYNAMIC|RANGE',['60DBFS','90DBFS','MAG']),O(2,'RESPONSE',['TRUEPEAK','PPM','VU']),O(3,'PPM|MODE',['PPM(I)','PPM(II)']),O(3,'PEAK|METER',['TRUE','PPM(I)','PPM(II)']),N(4,'PEAK|HOLD',[0,.5,5],0,{d:1,hold:1}),lev(),I,U]),
 M(4,'LISSAJOU|SETUP',[N(1,'LISSAJOU|INTEN',[-8,0,7]),N(2,'SCALE|INTEN',[-8,4,7]),O(3,'DISPLAY',['MULTI','SINGLE']),O(4,'FORM',['X-Y','MATRIX']),O(5,'AUTO|GAIN',OF),I,U]),
 M(4,'SURROUND|SETUP',[N(1,'SURROUND|INTEN',[-8,4,7]),N(2,'SCALE|INTEN',[-8,4,7]),O(3,'SURROUND|5.1',['NORMAL','PHANTOM']),O(5,'AUTO|GAIN',OF),I,U]),
 ...at(434,()=>[M(4,'STATUS|SETUP',[elog(),M(2,'METADATA',[M(1,'DOLBY E|METADATA',prm('DOLBY')),M(1,'DOLBY D|METADATA',[U]),M(1,'DOLBY D+|METADATA',[U]),M(2,'EBI|METADATA',prm('DISPLAY')),I,U]),M(3,'CHANNEL|STATUS',chs()),M(4,'USER|BIT',chs()),B(5,'ERROR|RESET'),I,U])]),
 ...at(435,()=>[M(4,'LOUDNESS|SETUP',[O(1,'PERIOD',['2 MIN','10 MIN','30 MIN','1 HOUR','2 HOUR','6 HOUR','12 HOUR','24 HOUR']),B(2,'CHART|CLEAR'),O(3,'MEASURE',['STOP','START']),O(4,'MAG',['OFF','ON']),M(5,'LOUDNESS|SETTING',[B(1,'COMPLETE'),B(2,'PREV|TAB'),B(3,'NEXT|TAB'),U]),usb(),U]),M(5,'ERROR|SETUP',[B(1,'COMPLETE'),U]),I,N(7,'PHONES|VOLUME',[0,0,63])])]),
STATUS:at(436,()=>[elog(),M(2,'SDI|ANALYSIS',[M(1,'DATA|DUMP',[O(1,'MODE',['RUN','HOLD']),M(2,'DUMP|OPERATION',[O(1,'JUMP',['END','START','EAV','SAV']),O(2,'FD|1CLICK',['1','10','50']),O(3,'FD|FUNCTION',['LINE','SAMPLE']),...dop(),usb(),U]),...dop(),I,U]),
  ...at(437,()=>[M(2,'EXT REF|PHASE',[B(1,'REF SET|USER'),B(2,'REF SET|DEFAULT'),O(3,'REF|SELECT',['EXT','SDI']),O(4,'0H|TIMING',['LEGACY','SERIAL']),I,U]),I,U])],'SDI/IP ANALYSIS'),
 ...at(437,()=>[M(3,'ANC DATA|VIEWER',[M(1,'ANC DUMP',[O(2,'HOLD|TIME',['HOLD','1s','3s'],'3s'),dmode(3),U]),B(2,'PAGE|UP'),B(3,'PAGE|DOWN'),strm(),link(),I,U]),
  M(4,'ANC|PACKET',[M(1,'PACKET|ANALYSIS',[M(1,'EDH',[O(1,'DISPLAY',TD),dmode(2),I,U]),M(2,'PAYLOAD|ID',[strm(),link(),I,U]),M(3,'CONTROL|PACKET',[...DG(),O(3,'GROUP',['1','2','3','4']),strm(),link(),I,U]),
   M(4,'V-ANC',[M(1,'ARIB',[ar(1,'CLOSED|CAPTION',[O(1,'DISPLAY',TD),O(2,'TYPE',['HD','SD','ANALOG','CELLULAR']),dmode(3)]),...at(438,()=>[ar(2,'NET-Q',[O(1,'DISPLAY',['TEXT','DUMP','Q LOG','FORMAT']),dmode(2),B(2,'Q LOG|CLEAR'),M(3,'BIT|MASK',[B(1,'COMPLETE'),B(4,'ALL ON'),B(5,'ALL OFF'),U])]),ar(3,'DATA|TRIGGER',DG()),ar(4,'USER|DATA 1',[dmode(2)]),ar(5,'USER|DATA 2',[dmode(2)])]),I,U]),...at(438,()=>[M(2,'SMPTE',[M(5,'AFD',[...DG(),strm(),link(),I,U]),U]),link(),I,U])]),
   ...at(439,()=>[M(5,'CUSTOM|SEARCH',[M(1,'ID|SET',[N(1,'DID',[0,0,255],0,{hex:1}),N(2,'SDID/DBN',[-1,-1,255],0,{hex:1}),B(3,'SET'),U]),dmode(2),O(3,'Y/C|SELECT',['Y','C']),strm(),link(),I,U]),U])]),link(),I,U])]),
 ...at(439,()=>[M(5,'STATUS|SETUP',[B(1,'COMPLETE'),B(2,'PREV|TAB'),B(3,'NEXT|TAB'),U]),I,B(7,'ERROR|CLEAR')])])};
})();
