// State and menu logic of the ZEN series practice screen: which menu keys show, their options and values.
(function(){
const T=window.ZenTree,FA=window.ZENUI&&window.ZENUI.fam==='53';// FA: LV5300A, LV5350 and LV7300
// the manual's pictures place these keys differently from its menu tree
if(!FA){const l=T.SYS.find(n=>n.l==='LICENSE');l.c.forEach(n=>{if(n.l==='CLEAR')n.f=2;if(n.l==='REGISTER')n.f=3;if(n.l==='REMOVE')n.f=4;});
 // keys that the tree page prints one level too deep
 const A=T.AUDIO,ls=A.find(n=>n.l==='LOUDNESS|SETUP'),se=ls.c.find(n=>n.l==='LOUDNESS|SETTING');
 for(const l of['ERROR|SETUP','PHONES|VOLUME','MAPPING']){const n=ls.c.find(n=>n.l===l);ls.c.splice(ls.c.indexOf(n),1);A.push(n);}A.push('I');
 const u=se.c.find(n=>n.l==='USB|MEMORY');if(u){se.c.splice(se.c.indexOf(u),1);ls.c.splice(ls.c.indexOf('I'),ls.c.includes('I')?1:0);ls.c.push(u);}ls.c.push('U');
 const an=T.STATUS.find(n=>n.l==='SDI/IP|ANALYSIS');an.c.push('I','U');an.c.find(n=>n.l==='DATA|DUMP').c.push('U');
 const wc=T.WFM[0].c,w=wc.findIndex(n=>n.l==='WFM|COLOR'),ex=wc.find(n=>n.l==='EXT.SYNC|COLOR');if(!wc[w].o)wc.splice(w,0,{f:4,l:'WFM|COLOR',p:ex.p,o:ex.o,v:'WHITE'});}
else{const wc=T.WFM[0].c.find(n=>n.l==='WFM|COLOR');wc.o=['WHITE','YELLOW','CYAN','GREEN','MAGENTA','RED','BLUE','MULTI'];wc.v='WHITE';
 T.SYS.find(n=>n.l==='SYSTEM|SETUP').c.push({f:5,l:'DATE&TIME',p:165});
 T.WFM.splice(T.WFM.findIndex(n=>n.l==='GAIN'),1);// belongs to a display that these models do not have
 const va=T.STATUS.find(n=>n.l==='ANC|PACKET').c.find(n=>n.l==='PACKET|ANALYSIS').c.find(n=>n.l==='V-ANC').c.find(n=>/^SCTE/.test(n.l));va.f=3;
 const gf=T.EYE.find(n=>/^GAIN/.test(n.l)).c.find(n=>n.l==='GAIN');gf.l='GAIN|VARIABLE';gf.v='CAL';
 (function w(L){for(const n of L)if(n.l){if(n.o&&n.o[0]==='1X1'){n.o=['1 x 1','3 x 3','9 x 9'];n.v='1 x 1';}if(Array.isArray(n.c))w(n.c);}})(T.PIC);}
const key=n=>n.k||n.l.replace(/\|/g,' ');
// settings that several menus share
const ALIAS=[[/^(VECT|PIC)>LINE SELECT>(LINE SELECT|FIELD)$/,'WFM>LINE SELECT>$2'],[/^PIC>FOCUS>PICTURE MODE$/,'PIC>PIC CONFIG>PICTURE MODE'],
 [/^PIC>PIC CONFIG>INDICATION SETTING>COLORIMETRY ZONE>MONO\/ COLOR$/,'PIC>PIC CONFIG>ADJUST>MONO/ COLOR'],[/^WFM>GAIN>/,'WFM>GAIN / FILTER>'],
 [/^AUDIO>METER SETUP>LEVEL SETTING>PEAK HOLD$/,'AUDIO>METER SETUP>PEAK HOLD'],[/^PIC>CINELITE\/ HDR>(CINELITE DISPLAY|CINELITE ADVANCE|f STOP SETUP>.*|%DISPLAY SETUP>MEAS.*)$/,'PIC>CINELITE>$1'],
 [/f STOP SETUP>MEASURE/,'%DISPLAY SETUP>MEASURE'],[/^AUDIO>STATUS SETUP>EVENT LOG>/,'STATUS>EVENT LOG>'],[/^STATUS>SDI\/IP ANALYSIS>AV PHASE>AV MEASURE/,'PIC>LINE SELECT>AV PHASE>AV MEASURE']];
if(FA)ALIAS.unshift([/^VECT>VECTOR SCALE>SCALE OPTION\d>/,'VECT>VECTOR SCALE>'],[/^PIC>CINELITE\/ HDR>/,'PIC>CINELITE>'],[/>%DISP CINEZONE SETUP>/,'>'],[/^(VECT|PIC)>COLOR SYSTEM>3D-LUT>LUT SELECT$/,'WFM>COLOR SYSTEM>3D-LUT>LUT SELECT']);
const canon=p=>{for(const[a,b]of ALIAS)if(a.test(p))p=p.replace(a,b);return p;};
const base={};// defaults by setting
(function w(L,p){for(const n of L){if(typeof n==='string')continue;const q=p+'>'+key(n),c=canon(q);if(!(c in base)){if(n.o)base[c]=n.v;else if(n.n)base[c]=n.n[1];}if(Array.isArray(n.c))w(n.c,q);}}).call(0,[],'');
for(const m in T)(function w(L,p){for(const n of L){if(typeof n==='string')continue;const q=p+'>'+key(n),c=canon(q);if(!(c in base)){if(n.o)base[c]=n.v;else if(n.n)base[c]=n.n[1];}if(Array.isArray(n.c))w(n.c,q);}})(T[m],m);
Object.assign(base,{'WFM>CURSOR>Y UNIT':'%','WFM>WFM INTEN/CONFIG>WFM SCALE>SCALE SETTING>SCALE UNIT':'HD%,SD%','PIC>PIC CONFIG>ADJUST>CHROMA UP':'NORMAL'});
const tabBase={};for(const m in window.ZenTabs)for(const t of window.ZenTabs[m])for(const q of t.r)if(q.id)tabBase[q.id]=q.v;
// ---------------------------------------------------------------- conditions
const g=(s,p)=>s.v(p),MTX='WFM>COLOR SYSTEM>COLOR MATRIX',CMP=s=>g(s,MTX)==='COMPOSITE',WM='WFM>WFM INTEN/CONFIG>',ES=s=>g(s,WM+'EXTERNAL SYNC')==='ON',Y4=s=>g(s,'WFM>COLOR SYSTEM>YGBR')==='ON'&&g(s,MTX)==='GBR'||g(s,'WFM>COLOR SYSTEM>YRGB')==='ON'&&g(s,MTX)==='RGB',
DS=s=>s.t('sysv')==='3G-B DS'&&s.t('sys4')==='2K',HDR=FA?s=>!!s.hdr():s=>s.t('hdr'+s.inp+'m')!=='OFF',mx=(...a)=>s=>a.includes(g(s,MTX))&&!Y4(s),VD='VECT>VECT INTEN/CONFIG>VECTOR DISPLAY',vd=x=>s=>g(s,VD)===x,VM='VECT>VECT INTEN/CONFIG>VECTOR MODE',vm=x=>s=>vd('VECTOR')(s)&&g(s,VM)===x,VS='VECT>VECTOR SCALE>VARIABLE SCALE',vs=s=>g(s,VS)==='ON',
VC='VECT>COLOR SYSTEM>COLOR MATRIX',PM='PIC>PIC CONFIG>PICTURE MODE',FIT=s=>g(s,PM)==='FIT',CD='PIC>CINELITE>CINELITE DISPLAY',SI='PIC>PIC CONFIG>SUPER IMPOSE>',AM='AUDIO>DISPLAY MODE',am=x=>s=>g(s,AM)===x,IPO=s=>s.opt('ip'),USB=s=>s.usb,PAL=s=>g(s,'WFM>COLOR SYSTEM>COMPOSITE FORMAT')==='PAL',
quad=FA?s=>s.t('sys4')==='4K':s=>s.t('sys4')==='4K'&&!/12G|6G/.test(s.t('sysv')),dual=FA?()=>false:s=>s.t('sys4')==='2K'&&/Dual/.test(s.t('sysv')),EM='EYE>EYE/JITTER INTEN/CONFIG>EYE/JITTER MODE',eye=s=>g(s,EM)==='EYE',jit=s=>!eye(s),both=s=>g(s,'EYE>DISPLAY MODE')==='DUAL',SCT='STATUS>ANC PACKET>PACKET ANALYSIS>V-ANC>SCTE / CAMERA META>SCTE-104>',NQ='STATUS>ANC PACKET>PACKET ANALYSIS>V-ANC>ARIB>NET-Q>DISPLAY',NM='STATUS>SDI/IP ANALYSIS>IP>IP MEAS>next menu>NMOS>MODE';
const ab=s=>!dual(s)&&!quad(s),META='AUDIO>STATUS SETUP>METADATA>';
const COND=[// [path pattern, shows when]
[/^INPUT>[ABCD]$/,ab],[/^INPUT>(A - B|C - D)$/,dual],[/^INPUT>A - D$/,quad],[/^INPUT>DISPLAY$/,s=>!quad(s)],[/^INPUT>OPERATE/,s=>s.simul()],
[/^MEM>(ALL COPY)/,USB],[/^MEM>DELETE$/,s=>!!s.presets[s.row]],[/^MEM>STORE$/,s=>s.t('gnP')==='Enable'||!s.presets[s.row]],
[/^CAP>TRIGGER$/,s=>s.t('cdM')!=='Screen'&&!s.simul()],[/^CAP>DISPLAY$/,s=>!!s.cap],[/^CAP>USB MEMORY>SELECT CH$/,s=>s.t('cdM')!=='Screen'&&s.simul()&&s.t('cdT')==='16 Frames'],[/^CAP>SELECT CH$/,s=>s.t('cdM')!=='Screen'&&g(s,'CAP>TRIGGER')==='ERROR'],[/NAME INPUT$/,s=>g(s,s._p.replace(/[^>]+$/,'AUTO FILENAME'))==='OFF'],
[/^SYS>SYSTEM SETUP>(READ|CAMERA|TALLY|REMOTE|USB)[^>]*$/,s=>{const k=s.tab&&s.tab.keys;if(!k)return 0;const n=s._n;return n==='USB MEMORY'?k[6]==='usb'&&s.usb:Object.values(k).includes(n);}],[/^SYS>SIGNAL IN OUT>HOST NAME/,s=>s.tab&&s.tab.t==='NMOS'],[/^SYS>LCD/,s=>s.model==='LV5600'],
[/^WFM>WFM INTEN\/CONFIG>WFM MODE>(Y|Cb|Cr)$/,s=>mx('YCbCr')(s)&&(s._n!=='Y'||s._f===2)],[/WFM MODE>4Y PARADE$/,s=>s.simul()&&mx('YCbCr','COMPOSITE')(s)],[/WFM MODE>[XZ]$/,mx('XYZ')],[/WFM MODE>Y$/,s=>s._f===3&&mx('XYZ')(s)],
[/WFM MODE>G$/,s=>mx(s._f===2?'GBR':'RGB')(s)],[/WFM MODE>B$/,s=>mx(s._f===3?'GBR':'RGB')(s)],[/WFM MODE>R$/,s=>mx(s._f===4?'GBR':'RGB')(s)],[/^WFM>.*3G-B-DS|STREAM[12] COLOR/,DS],[/^VECT>.*3G-B-DS|^PIC>.*3G-B-DS/,DS],
[/^WFM>WFM INTEN\/CONFIG>(WFM (MODE|INTENSITY))$/,s=>!ES(s)],[/EXT\.SYNC/,ES],[/SCALE SETTING>(75%|SCALE UNIT)/,s=>!CMP(s)],[/REF\. LEVEL/,s=>HDR(s)&&s.t('hdr'+s.inp+'v')],
[/^WFM>GAIN$/,ES],[/^WFM>GAIN \/ FILTER$/,s=>!ES(s)],[/^WFM>.*SCALE JUMP$/,s=>g(s,'WFM>GAIN / FILTER>GAIN MAG')!=='x1'],[/^WFM>(LINE SELECT|COLOR SYSTEM)$/,s=>!ES(s)],
[/SWEEP>H SWEEP$/,s=>g(s,'WFM>SWEEP>SWEEP')==='H'],[/SWEEP>V SWEEP$/,s=>g(s,'WFM>SWEEP>SWEEP')==='V'],[/^WFM>SWEEP>FIELD$/,s=>g(s,'WFM>SWEEP>SWEEP')==='V'&&g(s,'WFM>SWEEP>V SWEEP')==='1V'],
[/CURSOR>X UNIT$/,s=>g(s,/^EYE/.test(s._p)?'EYE>CURSOR>XY SEL':'WFM>CURSOR>XY SELECT')!=='Y'],[/CURSOR>Y UNIT$/,s=>g(s,/^EYE/.test(s._p)?'EYE>CURSOR>XY SEL':'WFM>CURSOR>XY SELECT')==='Y'],[/^WFM>CURSOR>REF SET$/,s=>s.cursorUnit()==='Hz'||s.cursorUnit()==='R%'],[/^WFM>CURSOR>CURSOR VALUE$/,s=>!['Hz','R%'].includes(s.cursorUnit())],[/^EYE>CURSOR>REF SET$/,s=>g(s,'EYE>CURSOR>XY SEL')==='Y'&&g(s,'EYE>CURSOR>Y UNIT')==='%'],[/^EYE>CURSOR>FD VALUE$/,s=>g(s,'EYE>CURSOR>XY SEL')!=='Tr, Tf'],
[/LINE SELECT>FIELD$/,s=>g(s,'WFM>LINE SELECT>LINE SELECT')==='ON'],[/>YGBR$/,mx0('GBR')],[/>YRGB$/,mx0('RGB')],[/^WFM>.*COMPOSITE FORMAT$/,CMP],[/^WFM>COLOR SYSTEM>SETUP$/,s=>CMP(s)&&!PAL(s)],
[/WFM COLOR$/,s=>!ES(s)&&!!s._c===!!DS(s)],[/^VECT>.*VECTOR (MODE|INTENSITY|COLOR)$/,s=>vd('VECTOR')(s)&&(s._n!=='VECTOR COLOR'||!!s._c===!!DS(s))],[/^VECT>VECTOR SCALE$/,vm('VECTOR')],[/^VECT>VECTOR GAIN$/,vm('VECTOR')],[/^VECT>YCbCr VECTOR (SCALE|GAIN)$/,vm('YCbCr VECTOR')],[/^VECT>RGB VECTOR (SCALE|GAIN)$/,vm('RGB VECTOR')],[/^VECT>5BAR/,vd('5BAR')],[/^VECT>HISTOGRAM SCALE$/,s=>vd('HISTOGRAM')(s)&&HDR(s)],[/^VECT>HISTOGRAM FORM$/,vd('HISTOGRAM')],[/^VECT>HISTOGRAM SETUP$/,s=>vd('HISTOGRAM')(s)&&g(s,'VECT>HISTOGRAM FORM')==='SINGLE'],
[/^VECT>CIE DIAGRAM SCALE$/,s=>vd('CIE DIAGRAM')(s)&&g(s,'VECT>CIE DIAGRAM SETTING>DISPLAY MODE')==='DIAGRAM'],[/^VECT>CIE DIAGRAM SETTING$/,vd('CIE DIAGRAM')],[/^VECT>CURSOR$/,vd('CIE DIAGRAM')],[/^VECT>MARKER$/,s=>vm('VECTOR')(s)&&!vs(s)],[/^VECT>VARIABLE MARKER$/,s=>vm('VECTOR')(s)&&vs(s)],[/^VECT>LINE SELECT$/,s=>!vd('HISTOGRAM')(s)],[/^VECT>COLOR SYSTEM$/,vm('VECTOR')],
[/>IQ AXIS$/,s=>!/DCI|2020/.test(g(s,'VECT>VECTOR SCALE>VECTOR SCALE'))&&!vs(s)],[/>ARIB CHECK MARKER$/,s=>vs(s)&&/2020/.test(g(s,'VECT>VECTOR SCALE>VECTOR SCALE'))],[/^VECT>VECTOR SCALE>VECTOR SCALE$/,s=>g(s,VC)==='COMPONENT'],[/>G-B [HV]$/,s=>g(s,'VECT>RGB VECTOR SCALE>ADJUST TARGET')==='G-B'],[/>G-R [HV]$/,s=>g(s,'VECT>RGB VECTOR SCALE>ADJUST TARGET')==='G-R'],[/>GUIDE DISPLAY$/,s=>vs(s)&&g(s,'VECT>VECTOR GAIN>GAIN MAG')==='x5'],[/>OBSERVATION POINT$/,s=>g(s,'VECT>YCbCr VECTOR GAIN>GAIN MAG')==='x5'],[/^VECT>COLOR SYSTEM>COMPOSITE FORMAT$/,()=>1],[/^VECT>COLOR SYSTEM>SETUP$/,s=>g(s,VC)==='COMPOSITE'&&g(s,'VECT>COLOR SYSTEM>COMPOSITE FORMAT')!=='PAL'],[/SUB SCALE>WHITE POINT LABEL$/,s=>g(s,'VECT>CIE DIAGRAM SCALE>SUB SCALE>WHITE POINT')==='ON'],
[/^PIC>CINELITE$/,s=>!HDR(s)],[/^PIC>CINELITE\/ HDR$/,HDR],[/>GAMMA CAL$/,s=>/USER\d/.test(g(s,'PIC>CINELITE>f STOP SETUP>GAMMA>GAMMA SELECT'))],[/GAMMA FILE>FILE LIST$/,USB],[/>GAMMA FILE$/,s=>/USER_/.test(g(s,'PIC>CINELITE>f STOP SETUP>GAMMA>GAMMA SELECT'))],[/>f STOP SETUP$/,s=>g(s,CD)==='f Stop'&&!(HDR(s)&&/HDR/.test(s._p))],[/^PIC>CINELITE.*>%DISPLAY SETUP$/,s=>g(s,CD)==='%DISPLAY'],[/CINEZONE SETUP$/,s=>g(s,CD)==='CINEZONE'],[/>HDR ZONE$/,s=>g(s,CD)==='CINEZONE'],[/^PIC>CINELITE>CINEZONE SETUP>(UPPER|LOWER)/,()=>1],[/CINEZONE SETUP>LEVEL/,s=>g(s,'PIC>CINELITE>CINEZONE SETUP>CINEZONE FORM')==='SEARCH'],[/CINEZONE SETUP>REF/,s=>s.t('hdr'+s.inp+'v')],
[/^PIC>FOCUS$/,s=>g(s,PM)!=='FULL FRM'],[/^PIC>FOCUS>(SENS|PICTURE LEVEL|EDGE)/,s=>g(s,'PIC>FOCUS>FOCUS ASSIST')==='ON'&&(s._n!=='EDGE COLOR'||/\d/.test(g(s,'PIC>FOCUS>PICTURE LEVEL')))],[/^PIC>LINE SELECT$/,FIT],[/^PIC>PIC CONFIG>MARKER$/,FIT],[/ASPECT SHADOW/,s=>g(s,'PIC>PIC CONFIG>MARKER>ASPECT MARKER')!=='OFF'],[/SAFETY ZONE$/,s=>g(s,'PIC>PIC CONFIG>MARKER>ASPECT MARKER')!=='AFD'],[/>CHROMA GAIN/,s=>g(s,'PIC>PIC CONFIG>ADJUST>CHROMA UP')!=='UP'],
[/SUPER IMPOSE>FORMAT$/,s=>g(s,SI+'STANDARD')===(s._o.includes('708')?'SMPTE':'ARIB')],[/WST TRANSPORT|MAGAZINE|SUPER IMPOSE>PAGE/,s=>g(s,SI+'STANDARD')==='TELETEXT'],[/SUPER IMPOSE>LANGUAGE$/,s=>s._o.length>2?g(s,SI+'STANDARD')==='SMPTE'&&s.siF()!=='708':g(s,SI+'STANDARD')==='ARIB'],[/SERVICE DATA/,s=>g(s,SI+'STANDARD')==='SMPTE'&&s.siF()==='708'],[/CONTENT ADVISORY/,s=>g(s,SI+'STANDARD')==='SMPTE'&&s.siF()!=='708'],[/SUPER IMPOSE>(CS LOG|CLEAR)$/,s=>g(s,SI+'STANDARD')==='ARIB'],[/CS LOG>(LOUDNESS MODE|LOG\/CHART CLEAR)$/,()=>0],
[/^PIC>LINE SELECT>LINE SELECT$/,()=>1],[/ALERT LEVEL$/,s=>g(s,'PIC>LINE SELECT>NOISE SETUP>ALERT / LEVEL BAR>ALERT UNIT')==='ON'],
[/^AUDIO>LISSAJOU SETUP$/,am('LISSAJOU')],[/^AUDIO>SURROUND SETUP$/,am('SURROUND')],[/^AUDIO>STATUS SETUP$/,am('STATUS')],[/^AUDIO>LOUDNESS SETUP$/,am('LOUDNESS')],[/>PPM MODE$/,s=>g(s,'AUDIO>METER SETUP>RESPONSE')==='PPM'],[/>PEAK METER$/,s=>g(s,'AUDIO>METER SETUP>RESPONSE')==='VU'],[/METADATA>(DOLBY|EBI)/,()=>0],
[/ANALYSIS>IP$/,IPO],[/DUMP OPERATION>(LINK|SUB)$/,()=>0],[/REF SELECT$/,s=>s._o.includes('EXT')],[/0H TIMING|REF SET (USER|DEFAULT)$/,s=>g(s,'STATUS>SDI/IP ANALYSIS>EXT REF PHASE>REF SELECT')==='EXT'],[/RTP PORT SELECT/,()=>0],[/^STATUS>.*>(LINK|SUB)$/,()=>0],[/^STATUS>.*STREAM SELECT$/,s=>/IP STREAM/.test(s._n)||DS(s)],
[/NET-Q>DUMP MODE$/,s=>g(s,NQ)==='DUMP'],[/Q LOG CLEAR$/,s=>g(s,NQ)==='Q LOG'],[/NET-Q>BIT MASK$/,s=>/TEXT|Q LOG/.test(g(s,NQ))],[/NET-Q>USB MEMORY$/,s=>s.usb&&g(s,NQ)==='Q LOG'],[/SCTE-104>(DURATION)$/,s=>g(s,SCT+'DISPLAY')==='TEXT'],[/SCTE-104>(LOG|CLEAR)$/,s=>g(s,SCT+'DISPLAY')!=='DUMP'],[/SCTE-104>(HOLD TIME|DUMP MODE)$/,s=>g(s,SCT+'DISPLAY')==='DUMP'],
[/V-ANC>.*>DUMP MODE$|EDH>DUMP MODE$|CONTROL PACKET>DUMP MODE$/,s=>{const d=s._p.replace(/[^>]+$/,'DISPLAY');return !(canon(d) in base)||g(s,d)==='DUMP';}],[/NMOS>SCROLL LIST$/,s=>s._o[0]===(g(s,NM)==='CONNECTION'?'RCV LIST':'RDS LIST')],[/NMOS>LOG STORE$/,USB],[/CHART STORE$/,USB],[/IP>CHART SETUP$/,()=>1],
[/^MULTI>LAYOUT SELECT$/,s=>s.t('gnM')==='Single'],[/^MULTI>MULTI/,s=>s.t('gnM')==='Single'],[/^MULTI>LAYOUT USER/,s=>s.t('gnM')!=='Single'],
[/^EYE>.*(HISTOGRAM)$/,eye],[/INTENSITY>(EYE|HISTOGRAM)/,eye],[/INTENSITY>JITTER/,jit],[/COLOR>(EYE|HISTOGRAM)/,eye],[/COLOR>JITTER/,jit],[/^EYE>GAIN.*>GAIN MAG$/,jit],[/^EYE>GAIN.*>SWEEP$/,s=>s._o.includes('2UI')===eye(s)],[/^EYE>CURSOR>XY SEL/,()=>1],[/^EYE>PEAK HOLD$/,()=>1],
[/>USB MEMORY$/,s=>s.usb]];
if(FA){const CF='PIC>CINELITE>CINEZONE SETUP>CINEZONE FORM',CU='PIC>CINELITE>CINEZONE SETUP>USER',fc=s=>g(s,CF)==='FALSE COLOR',lt=s=>s.tab&&s.tab.lut,H1=s=>s.t('hdr'+s.inp+'m');
COND.unshift([/^CAP>(USB MEMORY>)?SELECT CH$/,()=>1],[/^INPUT>A$/,()=>1],[/^INPUT>B$/,s=>!quad(s)],[/^SYS>LCD/,s=>s.model!=='LV7300'],[/^SYS>SYSTEM SETUP>DATE&TIME$/,s=>s.tab&&s.tab.t==='DATE&TIME'],[/^SYS>SYSTEM INFO>/,USB],
[/LUT SETUP>NEW LUT SELECT$/,s=>lt(s)&&s.usb],[/LUT SETUP>LUT DELETE$/,s=>lt(s)&&s.luts&&s.luts[s.lutN||0]],[/>LUT INFO$/,()=>1],
[/>%DISP CINEZONE SETUP$/,s=>g(s,CD)==='%DISP & CINEZONE'],[/>%DISP CINEZONE SETUP>(%DISPLAY|CINEZONE) SETUP$/,()=>1],
[/CINEZONE SETUP>(UPPER|LOWER)/,s=>!fc(s)],[/CINEZONE SETUP>LEVEL/,s=>g(s,CF)==='SEARCH'],[/CINEZONE SETUP>REF/,s=>g(s,CF)==='GRADATE'&&HDR(s)&&g(s,'PIC>CINELITE>HDR ZONE')==='ON'&&s.hdr().v],
[/CINEZONE SETUP>USER$/,fc],[/CINEZONE SETUP>(USER-A|EI SELECT)$/,s=>fc(s)&&g(s,CU)==='USER-A'],[/CINEZONE SETUP>FALSE COLOR SETUP$/,s=>fc(s)&&g(s,CU)==='CUSTOM'],[/>HDR ZONE$/,s=>/CINEZONE/.test(g(s,CD))],
[/^VECT>VECTOR SCALE>SCALE OPTION1>VECTOR SCALE$/,s=>g(s,VC)==='COMPONENT'],[/>COLOR GUIDE$/,s=>g(s,VC)==='COMPONENT'],[/REF\. LEVEL/,s=>HDR(s)&&s.hdr().v],[/^AUDIO>LOUDNESS/,()=>0],[/ANC PACKET>PACKET ANALYSIS>CUSTOM SEARCH>ID SET>/,()=>1]);}
function mx0(a){return s=>g(s,MTX)===a;}
const OPTS=[[/^WFM>.*FILTER>FILTER$/,(o,s)=>CMP(s)?['FLAT','LUM','FLAT+LUM','LUM+CRMA']:['FLAT','LOW PASS']],[/H SWEEP$/,(o,s)=>CMP(s)||g(s,WM+'WFM MODE>WFM MODE')==='PARADE'?['1H']:o],
[/^WFM>SWEEP>SWEEP MAG$/,(o,s)=>g(s,'WFM>SWEEP>SWEEP')==='V'?['x1','x20','x40']:['x1','x10','x20'].concat(g(s,'WFM>SWEEP>H SWEEP')==='1H'?['ACTIVE','BLANK']:[])],[/^CAP>DISPLAY$/,(o,s)=>s.t('cdM')==='Screen'?['REAL','BOTH','HOLD']:o],[/SAFE (ACTION|TITLE)$/,(o,s)=>s.t('sys4')==='4K'?o.filter(x=>!/ARIB|SMPTE/.test(x)):o],[/>BLANKING$/,(o,s)=>CMP(s)?['REMOVE','V VIEW']:o],
[/^WFM>COLOR SYSTEM>COLOR MATRIX$/,(o,s)=>o.filter(x=>x!=='XYZ'||s.t('colm')==='DCI')],[/SCALE DISPLAY$/,(o,s)=>HDR(s)&&!CMP(s)?['OFF','MAIN','HDR','BOTH']:['ON','OFF']],[/^WFM>.*Y UNIT$/,(o,s)=>CMP(s)?['mV','%','R%']:o.filter(x=>x!=='HDR'||HDR(s))],
[/^VECT>VECTOR GAIN>GAIN MAG$/,(o,s)=>vs(s)?['x1','x5']:o],[/PICTURE MODE$/,(o,s)=>s.t('sys4')==='4K'?o.filter(x=>x!=='x2'&&x!=='FULL FRM'):o],[/ASPECT MARKER$/,(o,s)=>o.filter(x=>x!=='16:9')],[/CINELITE DISPLAY$/,(o,s)=>DS(s)?['OFF']:HDR(s)?['OFF','%DISPLAY','CINEZONE']:o],
[/^AUDIO>DISPLAY MODE$/,(o,s)=>s.t('mpC')==='16ch'?['METER','STATUS','LISSAJOU']:s.simul()?['LISSAJOU','STATUS']:['LISSAJOU','SURROUND','STATUS','LOUDNESS']],[/SUPER IMPOSE>FORMAT$/,o=>o.filter(x=>x!=='VBI')],[/WST TRANSPORT$/,()=>['OP47']],[/DUMP OPERATION>DISPLAY$/,(o,s)=>DS(s)?o.slice(4):['SERIAL','COMPO','BINARY']],
[/UNIT SELECT$/,(o,s)=>g(s,'PIC>CINELITE>%DISPLAY SETUP>MEASURE SIZE')==='1 x 1'?o:o.filter(x=>!/^CV/.test(x))],[/CINEZONE FORM$/,(o,s)=>g(s,'PIC>CINELITE/ HDR>HDR ZONE')==='ON'&&HDR(s)?['GRADATE']:o],[/DISPLAY CHANNEL$/,(o,s)=>o.filter(x=>/^\d+$/.test(x)&&(s.t('mpC')==='16ch'||+x<9))],[/EYE>CURSOR>XY SEL$/,(o,s)=>eye(s)?o:o.slice(0,2)],[/EYE>CURSOR>X UNIT$/,o=>o.slice(0,2)],[/EYE>CURSOR>Y UNIT$/,(o,s)=>eye(s)?o:['sec.']],
[/^EYE>GAIN.*FILTER$/,o=>o]];
if(FA)OPTS.unshift([/^AUDIO>DISPLAY MODE$/,(o,s)=>s.simul()?['LISSAJOU','STATUS']:o],[/WST TRANSPORT$/,o=>o],[/CINELITE DISPLAY$/,(o,s)=>g(s,PM)!=='FIT'?o.filter(x=>x==='OFF'||x==='CINEZONE'):HDR(s)?o.filter(x=>x!=='f Stop'):o],[/UNIT SELECT$/,(o,s)=>o.filter(x=>(x!=='HDR'||HDR(s))&&(!/^CV/.test(x)||g(s,'PIC>CINELITE>%DISPLAY SETUP>MEASURE SIZE')==='1 x 1'))],[/CINEZONE FORM$/,(o,s)=>HDR(s)&&g(s,'PIC>CINELITE>HDR ZONE')==='ON'?['GRADATE','FALSE COLOR']:o],[/EI SELECT$/,(o,s)=>/C3/.test(g(s,'PIC>CINELITE>CINEZONE SETUP>USER-A'))?o.slice(0,14).concat('AUTO'):o],[/AV MEASURE LINK$/,o=>o.slice(0,2)],[/>METADATA$/,o=>o]);
const OPP={ON:'OFF',OFF:'ON'};
class Zen{
 constructor(model){this.model=model||window.ZENUI&&window.ZENUI.models[0]||'LV5600';this.opts={ip:0,eye:FA?1:0};this.luts={};this.lutN=0;this.licE=0;this.usb=0;this.sig='100';this.unplug=0;this.refin=0;this.tone=-20;this.pw=1;this.files={};this.ph=2.413;this.pv=0;this.reset();}
 reset(all){this.vals={};this.tv={};if(all!==0)this.text=Object.assign({},window.ZenText,{nmH:this.model});this.mode='WFM';this.multi=0;this.layout=1;this.path=['WFM'];this.sel=null;this.inp='A';this.on={A:1};this.sim=0;this.row=0;this.presets=this.presets||{};this.menu=1;this.cur={yr:88.5,yd:14.2,xr:.406,xd:.625};this.line=100;this.pend=null;this.tab=null;this.fi=0;this.edit=null;this.msg='';this.log=[];this.logOn=0;this.vp=0;this.hp=0;this.mk=[-41.9,48.6];this.pts=[[549,143],[1368,776],[1163,470]];this.sc=0;this.loud=0;this.name='';this.ci=0;this.box=null;this.lcd=1;this.lock=0;this.keyrow=0;this.anc=0;this.cz=null;this.fcap=0;this.nz=[[20,20],[20,20]];this.dl=1;this.ds=1920;this.eyeC={yr:1,yd:-.2,xr:0,xd:1};this.cie=[.319,.425];this.gv={};this.r100=0;this.fref=.4;this.fpt=[.07,.45];this.t0=this.eRst=this.aRst=Date.now();this.ld0=this.ld1=0;this.lp=0;this.ds=0;this.ap=0;this.rp=0;this.ut=[[.708,.292],[.17,.797],[.131,.046]];this.utc='';this.err='';this.knob='';this.cap=null;this.capF=0;this.fname='';this.lic='0000000000';this.lc=0;this.eref=0;this.pop=0;this.sum=0;this.uref=[0,0];}
 stamp(){const d=ZenD.now();return''+d.getFullYear()+[d.getMonth()+1,d.getDate(),d.getHours(),d.getMinutes(),d.getSeconds()].map(v=>ZenD.pad(v)).join('');}
 ext(){const p=this.path.join('>');return /^CAP/.test(p)?this.t('cdM')==='Screen'?this.t('cdBMP')?'bmp':'bsg':this.t('cdM')[13]==='C'&&this.t('cdDPX')?'dpx':'frm':/LOUDNESS|NET-Q/.test(p)?'csv':'txt';}
 opt(k){return this.opts[k];}
 simul(){return !!this.sim&&!quad(this);}
 // value of a menu key, kept to what can be chosen now
 v(p,n){let c=canon(p);if(!(c in base)&&c+' [ % ]' in base)c+=' [ % ]';let x=c in this.vals?this.vals[c]:base[c];if(n&&n.o&&!n.o.includes(x))x=n.v;const o=OPTS.find(q=>q[0].test(c)||q[0].test(p));if(o&&typeof x==='string'){const l=o[1](n&&n.o||this.allo(c),this);if(!l.includes(x))x=l.includes(base[c])?base[c]:x==='MAIN'||x==='BOTH'||x==='HDR'?'ON':x==='ON'?'MAIN':l[0];}return x;}
 allo(c){return ALLO[c]||[];}
 set(p,x){this.vals[canon(p)]=x;}
 t(id){const f=this.pend&&id in this.pend?this.pend[id]:id in this.tv?this.tv[id]:id in this.text?this.text[id]:tabBase[id];return f;}
 parent(){return this.path.join('>');}
 // the HDR form that the measurement uses: of the 3D-LUT output, or of the page SDR/HDR (LV5300A family)
 hdr(){const l=FA?this.v('WFM>COLOR SYSTEM>3D-LUT>LUT SELECT'):'OFF',i=l&&l!=='OFF'?+l.slice(3)-1:-1,q=this.luts[i]?'lu'+i:'hdr'+this.inp,k=q[0]==='l'?{m:'g',r:'r',v:'v',e:'e',g:'s',s:'h'}:{m:'m',r:'r',v:'v',e:'e',g:'g',s:'s',n:'n'},o={};for(const x in k)o[x]=this.t(q+k[x]);if(!o.n)o.n='Narrow';if(q[0]==='h'&&this.t('colm')==='DCI')return null;if(o.m==='OFF'||/^Payload/.test(o.m))return null;const R={HLG:['50%','75%'],PQ:['51%','58%'],'S-Log3':['61%'],'C-Log':['63%'],'Log-C':['58%']}[o.m];if(!R.includes(o.r))o.r=R[0];o.ref=parseInt(o.r);return o;}
 siF(){return this.v('PIC>PIC CONFIG>SUPER IMPOSE>FORMAT');}
 cursorUnit(){const m=this.mode==='EYE'?'EYE>CURSOR>':'WFM>CURSOR>';return this.v(m+'XY SEL'+(this.mode==='EYE'?'':'ECT'))==='Y'?this.v(m+'Y UNIT'):this.v(m+'X UNIT');}
 nodes(path){path=path||this.path;let L=T[path[0]]||[];for(let i=1;i<path.length;i++){const n=L.find(n=>n.l&&key(n)===path[i]&&n.c&&this.shows(n,path.slice(0,i)))||L.find(n=>n.l&&key(n)===path[i]&&n.c);L=n&&Array.isArray(n.c)?n.c:[];}return L;}
 shows(n,path){const p=path.join('>')+'>'+key(n);this._n=key(n);this._f=n.f;this._o=n.o||[];this._c=n.c;this._p=p;const c=COND.find(q=>q[0].test(p));return c?!!c[1](this):true;}
 // the seven function keys now: {l:[lines], v:value, n:node}
 keys(path){path=path||this.path;const out=Array(8).fill(null);if(path[0]==='RECALL'){for(let i=1;i<7;i++){const k=this.rp*6+i;out[i]={l:'No.'+k,v:this.presets[k-1]?this.presets[k-1].name:'',rec:k};}out[7]={l:'more',more:1};return out;}
  const ext=this.box&&this.box.keys;if(ext)return ext(this);
  let I=0;for(const n of this.nodes(path)){if(n==='U'){out[7]={l:'up|menu',up:1};continue;}if(n==='I'){I=1;continue;}if(out[n.f]||!this.shows(n,path))continue;const p=path.join('>')+'>'+key(n);out[n.f]={l:n.l==='SDI/IP|ANALYSIS'&&!IPO(this)?'SDI|ANALYSIS':n.l,n,p,v:n.o?this.v(p,n):n.n?this.fmt(n,this.v(p)):''};}
  if(I&&!out[6])out[6]={l:'INPUT|SELECT',v:this.inp,inp:1};
  if(FA&&path[0]==='INPUT'&&quad(this)){if(out[1]&&/Dual/.test(this.t('sysv')))out[1].l='A-B';if(out[1])this.on={A:1};}if(path[0]==='INPUT')for(let i=1;i<5;i++)if(out[i]&&out[i].n.l.length<6)out[i].v=this.on[out[i].n.l[0]]?'ON':'OFF';
  if(FA&&path[0]==='CAP')for(const k of out)if(k&&k.l==='SELECT|CH')k.v=this.inp;
  if(this.tab&&this.tab.t==='NMOS')out[6]={l:'DOMAIN',dom:1};if(this.tab){const k=this.tab.keys;if(k&&k[5]&&out[5]&&/LABEL|COMMENT$/.test(k[5])&&!/COMMUNITY/.test(k[5]))out[5].v='INPUT';}
  if(/USB MEMORY$/.test(path.join('>'))){const q=this.file();for(const n of this.nodes(path)){const nm=n.l&&key(n);if((nm==='FILE DELETE'||nm==='DELETE FILE')&&!q)for(let i=1;i<7;i++)if(out[i]&&out[i].n===n)out[i]=null;}}
  return out;}
 file(){return (this.files||(this.files={}))[this.folder()]&&this.files[this.folder()].length;}
 flist(){const f=this.files[this.folder()]||[];return this.path[0]==='CAP'&&this.path.includes('RECALL')?f.filter(q=>/\.(bsg|frm)$/.test(q[0])):f;}
 folder(){const p=this.path.join('>');return /^CAP/.test(p)?'BMP':/DATA DUMP/.test(p)?'DUMP':/CS LOG/.test(p)?'CSLOG':/NET-Q/.test(p)?'NETQ':/SCTE/.test(p)?'SCTE':/LOUDNESS/.test(p)?'LOUDNESS':/SYSTEM SETUP/.test(p)?'MIB':'LOG';}
 choices(n,p){const c=canon(p),o=OPTS.find(q=>q[0].test(c)||q[0].test(p));return o?o[1](n.o,this):n.o;}
 fmt(n,x){if(n.hex)return x<0?'--':x.toString(16).toUpperCase().padStart(2,'0');if(n.hold&&x>n.n[2])return 'HOLD';if(/ALERT/.test(n.l))return x+'dB';return x.toFixed(n.d||0)+(n.un&&n.un!=='dB'?n.un:'');}
}
const ALLO={};for(const m in T)(function w(L,p){for(const n of L)if(n.l){const q=p+'>'+key(n);if(n.o&&!ALLO[canon(q)])ALLO[canon(q)]=n.o;if(Array.isArray(n.c))w(n.c,q);}})(T[m],m);
Object.assign(window,{Zen,ZenKey:key,ZenCanon:canon,ZenBase:base,ZenTabBase:tabBase});
})();
