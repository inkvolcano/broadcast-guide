// FA-9500 menus, video part 2 (manual pages 53 to 96) and status menus (pages 97 to 113).
// P(number, title, button, page in the manual, rows, more). A row is a text, a function, or a setting:
// {l:label, o:[choices]} or {l:label, r:[min,max,step], u:unit, f:decimals, w:width}, d:default, k:key, na:function that returns the text shown instead.
(function(){
const F10=['525/60','625/50','1080/59i','1080/50i','720/59p','720/50p','1080/23f','1080/24f','1080/59p','1080/50p'];
const rng=(a,b,f)=>{const o=[];for(let i=a;i<=b;i++)o.push(f(i));return o};
const U=()=>+(g('36.2').slice(4)||0),UA=()=>+(g('36.3').slice(9)||0);
const U0={W:[99,98,97,95,93],B:[1,2,3,5,7],TW:[80,88,93,95,97],TB:[3,5,7,12,17]};
P(36,'AVO SETTING','AVO',53,[
 {l:'MODE :',o:['AUTO','HOLD','OFF'],d:'OFF'},
 {l:'LEVEL:',o:['DARKER','DARK','STANDARD','BRIGHT','BRIGHTER','USER1','USER2','USER3','USER4','USER5'],d:'STANDARD'},
 {l:'AREA :',o:['FULL SCREEN','LETTER BOX','PILLAR BOX','CENTER','TOP LEFT','TOP RIGHT','BOTTOM LEFT','BOTTOM RIGHT','USER AREA1','USER AREA2'],d:'FULL SCREEN'},
 {l:'AREA DISPLAY:',o:['OFF','ON'],d:'OFF',na:()=>g('36.1')=='OFF'?'OFF':null}]);
P(37,()=>'USER'+U()+' LEVEL SET','AVO',56,[
 {l:'IN WHITE    :',r:[80,99,.5],u:'%',f:1,w:5,d:()=>U0.W[U()-1],k:()=>'37w'+U()},
 {l:'IN BLACK    :',r:[1,20,.5],u:'%',f:1,w:5,d:()=>U0.B[U()-1],k:()=>'37b'+U()},
 {l:'TARGET WHITE:',r:[60,100,.5],u:'%',f:1,w:5,d:()=>U0.TW[U()-1],k:()=>'37W'+U()},
 {l:'TARGET BLACK:',r:[0,40,.5],u:'%',f:1,w:5,d:()=>U0.TB[U()-1],k:()=>'37B'+U()}],{on:()=>U()>0,why:'LEVEL in AVO SETTING on USER1 to USER5'});
P(38,()=>'USER'+UA()+' AREA SET','AVO',59,[
 {l:'START H :',r:[0,1918,2],u:'PIXEL',w:4,d:0,k:()=>'38h'+UA()},{l:'START V :',r:[0,1078,2],u:'LINE',w:4,d:0,k:()=>'38v'+UA()},
 {l:'H SIZE  :',r:[2,1920,2],u:'PIXEL',w:4,d:360,k:()=>'38H'+UA()},{l:'V SIZE  :',r:[2,1080,2],u:'LINE',w:4,d:360,k:()=>'38V'+UA()}],
 {on:()=>UA()>0,why:'AREA in AVO SETTING on USER AREA1 or 2'});
P(39,'AVO SETUP','AVO',54,[{l:'RESPONSE  :',o:rng(1,5,i=>'LEVEL'+i),d:'LEVEL3'},{l:'SCENE CUT :',o:['OFF','ON'],d:'OFF'},{l:'GAMMA MODE:',o:['OFF','ON'],d:'ON'}]);
const c45=()=>g('45.1');
P(45,'YPbPr/RGB CLIP','CLIP',61,[
 {l:()=>c45()=='OFF'?'CLIP MODE:':'MODE:',o:['OFF','YPbPr CLIP','RGB CLIP'],d:'OFF'},
 ()=>c45()=='OFF'?'':c45()=='RGB CLIP'?{l:'WHITE:',r:[50,300,.5],u:'%',f:1,w:6,d:300,k:'45rw'}:{l:'Y WHITE:',r:[50,109,.5],u:'%',f:1,w:5,d:109,k:'45yw'},
 ()=>c45()=='OFF'?'':c45()=='RGB CLIP'?{l:'BLACK:',r:[-200,50,.5],u:'%',f:1,w:6,d:-200,k:'45rb'}:{l:'Y BLACK:',r:[-7.5,50,.5],u:'%',f:1,w:5,d:-7.5,k:'45yb'},
 ()=>c45()=='YPbPr CLIP'?{l:'CHROMA :',r:[50,111,.5],u:'%',f:1,w:5,d:111,k:'45yc'}:'']);
const c46=()=>g('46.1')!='OFF'&&c45()=='OFF';
P(46,'COMPOSITE CLIP','CLIP',62,[
 {l:()=>c46()?'MODE:':'CLIP MODE:',o:['OFF','COMPOSITE CLIP'],d:'OFF',na:()=>c45()=='OFF'?null:'NOT ADJUST'},
 ()=>c46()?{l:'WHITE:',r:[50,150,.5],u:'%',f:1,w:6,d:150,k:'46w'}:'',()=>c46()?{l:'BLACK:',r:[-50,50,.5],u:'%',f:1,w:6,d:-50,k:'46b'}:'']);
P(47,'VIDEO INPUT SET','INSEL',64,[
 {l:'IN SEL:',o:()=>['SDI1','SDI2','COMPOSITE'].concat(opt('AIO')?['YPbPr SMPTE','YPbPr BETACAM','RGB','Y/C']:[]),d:'SDI1',na:()=>opt('CO')&&g('47.4')=='ENABLE'?'SDI1':null},
 {l:'LOSS  :',o:['BACK COLOR','AUTO FREEZE','COLOR BAR','OUT DISABLE'],d:'BACK COLOR',v:v=>v=='AUTO FREEZE'&&g('91.1')!='FRAME'?'*'+v:v},
 {l:'BACK COLOR:',o:['BLACK','BLUE','RED','MAGENTA','GREEN','CYAN','YELLOW'],d:'BLACK'},
 ()=>opt('CO')?{l:'CHANGEOVER:',o:['DISABLE','ENABLE'],d:'DISABLE',k:'47.4',na:()=>g('47.1')=='SDI1'?null:'DISABLE'}:'']);
P(48,'SD INPUT ASPECT','INSEL',65,[{l:'ASPECT:',o:['4:3','16:9'],d:'4:3'}]);
const CO={on:()=>opt('CO'),why:'the FA-95CO option'},DE=['DISABLE','ENABLE'],dis=(k)=>()=>g('47.4')!='ENABLE'||(k&&g(k)!='ENABLE')?'CHGOV DISABLED':'';
const sec=['IMMEDIATE'].concat(rng(1,10,i=>(i/2).toFixed(1)+'sec')),frm=['IMMEDIATE'].concat(rng(1,100,i=>i+'FRAME'+(i>1?'S':'')));
P(55,'CHGOV MODE SET','INSEL',66,[{l:'VIDEO TRG:',o:DE,d:'DISABLE'},{l:'AUDIO TRG:',o:DE,d:'DISABLE'},'',dis()],CO);
P(56,'SDI ERROR TRG','INSEL',67,[{l:'TRIGGER :',o:DE,d:'DISABLE'},{l:'DURATION:',o:sec,d:'IMMEDIATE'},'',dis('55.1')],CO);
P(57,'FORMAT ERR TRG','INSEL',67,[{l:'TRIGGER :',o:DE,d:'DISABLE',na:()=>g('91.2')=='AUTO DET'?'DISABLE':null},{l:'DURATION:',o:sec,d:'IMMEDIATE'},()=>g('91.2')=='AUTO DET'?'AUTO SYS FORMAT':'',dis('55.1')],CO);
P(58,'CRC ERROR TRG','INSEL',68,[{l:'TRIGGER :',o:DE,d:'DISABLE'},{l:'DURATION:',o:frm,d:'IMMEDIATE'},'',dis('55.1')],CO);
P(59,'BLACK VIDEO TRG','INSEL',68,[{l:'TRIGGER  :',o:DE,d:'DISABLE'},{l:'THRESHOLD:',r:[-7.5,30,.1],u:'%',f:1,w:5,d:0},{l:'DURATION :',o:frm,d:'IMMEDIATE'},dis('55.1')],CO);
const s1=rng(0,10,i=>(i/10).toFixed(1)+'sec');
P(60,'AUDIO LOSS TRG','INSEL',69,[{l:'GROUP SEL:',o:rng(1,4,i=>'GROUP'+i),d:'GROUP1'},{l:'TRIGGER  :',o:DE,d:'DISABLE',k:()=>'60t'+g('60.1')},{l:'DURATION :',o:s1,d:'0.0sec'},dis('55.2')],CO);
P(61,'AUDIO ERR TRG','INSEL',69,[{l:'CH SEL   :',o:rng(1,16,i=>'CH'+i),d:'CH1'},{l:'TRIGGER  :',o:DE,d:'DISABLE',k:()=>'61t'+g('61.1')},{l:'DURATION :',o:s1,d:'0.0sec'},dis('55.2')],CO);
P(62,'SILENCE TRG','INSEL',70,[{l:'CH SEL   :',o:rng(1,16,i=>'CH'+i),d:'CH1'},{l:'TRIGGER  :',o:DE,d:'DISABLE',k:()=>'62t'+g('62.1')},'',dis('55.2')],CO);
const co=()=>g('47.4')=='ENABLE',tr=(...k)=>()=>co()&&k.every(x=>g(x)=='ENABLE')?'NON-TRG':'DISABLE';
P(63,'CHGOV STATUS','INSEL',70,[()=>'VIDEO:'+tr('55.1')(),()=>'AUDIO:'+tr('55.2')(),()=>'VIDEO IN:'+(g('47.1')=='COMPOSITE'?'Composite':g('47.1')),dis()],CO);
P(64,'CHGOV VID STATUS','INSEL',71,[()=>'SDI ERROR  :'+tr('55.1','56.1')(),()=>'FORMAT ERR :'+tr('55.1','57.1')(),()=>'CRC ERROR  :'+tr('55.1','58.1')(),()=>'BLACK VIDEO:'+tr('55.1','59.1')()],CO);
const any=(p,n,f)=>rng(1,n,i=>p+f(i)).some(k=>(ST[k]||'DISABLE')=='ENABLE'),au=(p,n,f)=>co()&&g('55.2')=='ENABLE'&&any(p,n,f)?'NON-TRG':'DISABLE';
P(65,'CHGOV AUD STATUS','INSEL',71,[()=>'AUDIO LOSS:'+au('60t',4,i=>'GROUP'+i),()=>'AUDIO ERR :'+au('61t',16,i=>'CH'+i),()=>'SILENCE   :'+au('62t',16,i=>'CH'+i)],CO);
P(66,'AUD LOSS STATUS','INSEL',72,rng(1,4,i=>()=>'GROUP'+i+':'+(co()&&g('55.2')=='ENABLE'&&ST['60tGROUP'+i]=='ENABLE'?'NON-TRG':'DISABLE')),CO);
const mat=p=>rng(0,3,r=>()=>rng(1,4,c=>{const n=r*4+c;return (n+':'+(co()&&g('55.2')=='ENABLE'&&ST[p+'CH'+n]=='ENABLE'?'+':'-')).padEnd(5)}).join(''));
P(67,'AUD ERROR STATUS','INSEL',72,mat('61t'),CO);P(68,'SILENCE STATUS','INSEL',72,mat('62t'),CO);
const as={l:'ASSIGN:',o:['CONV1','CONV2'],d:'CONV1'},io=k=>()=>inFmt()+' >>'+outFmt(g(k)),sd=f=>/^(525|625)/.test(f);
P(72,'SDI1/2 OUT SET','OUTSEL',73,[as,'',io('72.1')]);P(73,'SDI3/4 OUT SET','OUTSEL',73,[as,'',io('73.1')]);
const bb=f=>sd(f)?f:/(59|23)/.test(f)&&!/50/.test(f)?'525/60':'625/50';
P(74,'COMPOSITE SET','OUTSEL',74,[as,'',()=>inFmt()+' >>'+bb(outFmt(g('74.1')))]);
P(75,'COMPONENT SET','OUTSEL',75,[as,'',()=>{const f=outFmt(g('75.1'));return inFmt()+' >>'+(g('75.4')=='Y/C'?bb(f):f.replace('1080/59p','1080/59i').replace('1080/50p','1080/50i'))},{l:'OUTPUT:',o:['YPbPr SMPTE','YPbPr BETACAM','RGB','Y/C'],d:'YPbPr SMPTE'}],{on:()=>opt('AIO'),why:'the FA-95AIO option'});
[1,2].forEach(c=>{const a=399+c*2,L=()=>g(a+'.1'),reg=()=>L()==1,ok=()=>reg()&&/^1080/.test(outFmt('CONV'+c)),na=()=>g((a+1)+'.1')=='ON'&&!ok()?'NOT ADJ':!ok()?'NOT ADJ':null;
 P(a,'CONV'+c+' LOGO SEL','VIDEOOP',c==1?76:78,[{l:'LOGO ID:',r:[1,256,1],w:4,d:1},()=>'NAME:'+(reg()?'FOR A':'-----'),()=>'LOGO FORMAT:'+(reg()?'HD 1080':'-----'),()=>'CONV'+c+':'+outFmt('CONV'+c)]);
 P(a+1,'CONV'+c+' KEYER SET','VIDEOOP',c==1?77:79,[{l:'KEYER:',o:['OFF','ON'],d:'OFF'},{l:'LEVEL:',r:[0,100,.1],u:'%',w:3,d:100,na,k:()=>'logoL'+L(),auto:1},{l:'H POS:',r:[0,1918,2],u:'PIXEL',w:4,d:0,na,k:()=>'logoH'+L()},{l:'V POS:',r:[0,1079,1],u:'LINE',w:4,d:0,na,k:()=>'logoV'+L()}])});
const sy=()=>g('91.1');
P(91,'FS MODE SET','VIDEOSYS',80,[{l:'SYNCHRO :',o:['FRAME','LINE','AVDL','INPUT'],d:'FRAME'},{l:'SYNC FRMT:',o:['AUTO DET'].concat(F10),d:'AUTO DET',na:()=>opt('CO')&&g('57.1')=='ENABLE'?g('91.2'):null},
 {l:'FRAME DELAY :',o:['OFF'].concat(rng(1,8,i=>i+' FRAME')),d:'OFF',na:()=>/LINE|AVDL/.test(sy())?'NOT ADJ':null},{l:'FORCED FIELD:',o:['OFF','ODD','EVEN'],d:'OFF',na:()=>sy()!='FRAME'?'NOT ADJ':null}]);
const fz=()=>/LINE|AVDL/.test(sy())?'NOT ADJUST':null;
P(92,'FREEZE SET','VIDEOSYS',81,[{l:'FREEZE:',o:['OFF','ON'],d:'OFF',na:fz},{l:'MODE  :',o:['FRAME','ODD','EVEN'],d:'FRAME',na:()=>fz()||(/p$|PsF|f$/.test(g('91.2')=='AUTO DET'?inFmt():g('91.2'))?'FRAME':null)},{l:'STROBE:',o:['OFF'].concat(rng(1,255,i=>''+i)),d:'OFF',na:fz},()=>fz()?'FS MODE IS NOT FRAME':'']);
P(93,'COMPOSITE SET','VIDEOSYS',82,[{l:'COMB FILTER:',o:['3D','2D','TRAP'],d:'2D'},{l:'NR LEVEL   :',o:['OFF'].concat(rng(1,4,i=>'LEVEL'+i)),d:'OFF'},{l:'CROSS COLOR:',o:['OFF','LEVEL1','LEVEL2','LEVEL3'],d:'OFF'},()=>opt('AIO')?'':{l:'NTSC SETUP :',o:['OFF','ON'],d:'OFF',k:'ntsc'}]);
P(94,'VIDEO SUB','VIDEOSYS',83,[{l:'BLK/WHT:',o:['OFF','ON'],d:'OFF'},{l:'VITS   :',o:['OFF','ON'],d:'OFF'},{l:'CONV DLY ADJ:',o:['OFF','ON'],d:'OFF'}]);
P(95,'TEST SIGNAL','VIDEOSYS',83,[{l:'VIDEO:',o:['OFF','FULL CB','75% CB','SMPTE CB','RAMP'],d:'OFF'},{l:'AUDIO:',o:['OFF','1KHzTONE'],d:'OFF'}]);
// Vertical phase starts at another value per SYNCHRO mode and input (manual pages 84 and 85).
const vd=()=>{const i=g('47.1'),s=sy(),c=i=='COMPOSITE',f=/^625/.test(inFmt());if(s=='FRAME')return 0;if(i=='Y/C')return 4;if(/^SDI/.test(i))return s=='INPUT'?0:1;if(c)return (s=='INPUT'?2:3)+(f?1:0);return 1};
P(96,'HD PHASE SET','VIDEOSYS',84,[{l:'H 1080:',r:[-1375,1375,1],u:'CLK',w:5,d:0},{l:'V 1080:',r:[-563,563,1],u:'LINE',w:5,d:vd,k:()=>'96v'+sy()+vd()},{l:'H 720 :',r:[-2063,2063,1],u:'CLK',w:5,d:0},{l:'V 720 :',r:[-375,375,1],u:'LINE',w:5,d:vd,k:()=>'96w'+sy()+vd()}]);
P(97,'SD PHASE SET','VIDEOSYS',85,[{l:'H PHASE:',r:[-864,864,1],u:'CLK',w:5,d:0},{l:'V PHASE:',r:[-313,313,1],u:'LINE',w:5,d:vd,k:()=>'97v'+sy()+vd()},{l:'SC PHASE:',r:[-179.8,180,.2],u:'\u00b0',f:1,w:6,d:0}]);
const vp=()=>{const f=inFmt();return /^525/.test(f)?[92,30,4]:/^625/.test(f)?[92,36,4]:/^720/.test(f)?[160,90,2]:/p$/.test(f)?[240,135,2]:[240,68,2]};
P(98,'VIDEO POSITION','VIDEOSYS',86,[{l:'H POS:',r:()=>[-vp()[0],vp()[0],vp()[2]],u:'PIXEL',w:5,d:0},{l:'V POS:',r:()=>[-vp()[1],vp()[1],1],u:'LINE',w:5,d:0}]);
[1,2].forEach(c=>{const n=98+c,h=()=>g(n+'.1')=='H/V ANC',same=()=>inFmt()==outFmt('CONV'+c),na=()=>same()?null:'BLANK';
 P(n,'CONV'+c+' ANC SET','VIDEOSYS',86+c,[{l:'ANC MODE:',o:['H/V ANC','DETAIL'],d:'H/V ANC'},()=>h()?{l:'H ANC:',o:['OVERWRITE','IN DATA','BLANK'],d:'OVERWRITE',k:n+'h',na}:'',()=>h()?{l:'V ANC:',o:['PASS','BLANK'],d:'PASS',k:n+'v',na}:''])});
[1,2].forEach(c=>P(100+c,'CONV'+c+' AUDIO GRP','VIDEOSYS',89,rng(1,4,i=>({l:'GROUP'+i+':',o:['ENABLE','DISABLE'],d:'ENABLE'}))));
P(103,'SD LINE MASK','VIDEOSYS',90,[{l:'LINE SEL:',o:rng(6,23,i=>'LINE'+i),d:'LINE6'},{l:'MASK SET:',o:['PASS','BLANK'],d:'PASS',k:()=>'103m'+g('103.1')}]);
const vi=()=>g('104.1')=='RP186 VI',n5=()=>g('104.2')=='525/60';
P(104,'ANC DETECT LINE','VIDEOSYS',90,[{l:'ANC   :',o:['RP186 VI','BT1119 WSS'],d:'RP186 VI'},{l:'FORMAT:',o:['525/60','625/50'],d:'525/60',na:()=>vi()?null:'625/50'},
 ()=>vi()?n5()?{l:'FIELD1:',r:[12,19,1],u:'LINE',w:3,d:14,k:'104a'}:{l:'FIELD1:',r:[8,22,1],u:'LINE',w:3,d:19,k:'104b'}:{l:'FIELD1:',r:[8,23,1],u:'LINE',w:3,d:23,k:'104c'},
 ()=>vi()?n5()?{l:'FIELD2:',r:[275,282,1],u:'LINE',w:3,d:277,k:'104d'}:{l:'FIELD2:',r:[321,335,1],u:'LINE',w:3,d:324,k:'104e'}:'']);
P(105,'ANC DETECT SEL','VIDEOSYS',91,[{l:'CAPTION:',o:['CEA608 CC','S334-1 CC'],d:'CEA608 CC'},{l:'AFD    :',o:['S2016-3 AFD','RP186 VI','BT1119 WSS'],d:'S2016-3 AFD'}]);
const AN=['CEA608 CC','S334-1 CC SD','CEA708 CC HD','S2016-3 AFD','RP186 VI','BT1119 WSS'];
const AF={'CEA608 CC':['525/60'],'S334-1 CC SD':['525/60'],'CEA708 CC HD':['1080i','720p'],'S2016-3 AFD':['525/60','625/50','1080i/PsF','720p','1080p/(3G)'],'RP186 VI':['525/60','625/50'],'BT1119 WSS':['625/50']};
const ff=n=>{const a=AF[g(n+'.1')];return {l:'FORMAT:',o:a,d:a[0],k:n+'f'+g(n+'.1'),na:()=>a.length>1?null:a[0]}};
P(108,'ANC DATA EMBED','VIDEOSYS',91,[{l:'ANC:',o:AN,d:AN[0]},()=>ff(108),()=>({l:'EMBED:',o:['DISABLE','CONV1','CONV2','CONV1/2'],d:'DISABLE',k:'108e'+g('108.1')+g('108f'+g('108.1'))})]);
const pair=(a,b,o)=>rng(a,b,i=>i+'('+(i+o)+')LINE');
P(109,'ANC EMBED LINE','VIDEOSYS',92,[{l:'ANC:',o:AN,d:AN[0]},()=>ff(109),
 ()=>{const a=g('109.1'),f=g('109f'+a),k='109l'+a+f,L=(x,y,d)=>({l:'LINE:',r:[x,y,1],w:3,d,k});
  if(a=='CEA608 CC')return 'FIELD1:21(284)LINE';
  if(a=='RP186 VI')return f=='525/60'?{l:'FIELD1:',r:[12,19,1],u:'LINE',w:3,d:14,k}:{l:'FIELD1:',r:[8,22,1],u:'LINE',w:3,d:11,k};
  if(a=='BT1119 WSS')return {l:'FIELD1:',r:[8,23,1],u:'LINE',w:3,d:23,k};
  if(f=='525/60')return {l:'FIELD1:',o:pair(12,19,263),d:'12(275)LINE',k};
  if(f=='625/50')return {l:'FIELD1:',o:pair(8,22,313),d:'8(321)LINE',k};
  return L(9,f=='720p'?25:f=='1080p/(3G)'?41:20,9)},
 ()=>{const a=g('109.1');if(a!='RP186 VI')return '';const f=g('109f'+a);return f=='525/60'?{l:'FIELD2:',r:[275,282,1],u:'LINE',w:3,d:277,k:'109m1'}:{l:'FIELD2:',r:[321,335,1],u:'LINE',w:3,d:324,k:'109m2'}}]);
const M1=['REMOVE','HOLD','4:3 L 16:9 T','4:3 L14:9 T','4:3 L>16:9','4:3 F 4:3','4:3 L16:9PRTD','4:3 L 14:9','4:3 F ALT14:9','4:3 L ALT14:9','4:3 L ALT 4:3','16:9 L>16:9','16:9 F FRM','16:9 P 4:3','16:9 F PRTD','16:9 P 14:9','16:9P ALT14:9','16:9F ALT14:9','16:9 F ALT4:3'],
 M2=['REMOVE','HOLD','16:9 L>16:9','16:9 F 16:9','16:9 P 4:3','16:9 F PRTD','16:9 P 14:9','16:9P ALT14:9','16:9F ALT14:9','16:9F ALT4:3'],M3=M1.slice(0,9).concat('16:9 F FRM');
P(110,'ANC LOSS SET','VIDEOSYS',94,[{l:'ANC   :',o:['S2016-3 AFD','RP186 VI','BT1119 WSS'],d:'S2016-3 AFD'},{l:'FORMAT:',o:['SD','HD'],d:'SD',na:()=>g('110.1')=='S2016-3 AFD'?null:'SD'},
 ()=>{const a=g('110.1'),h=a=='S2016-3 AFD'&&g('110.2')=='HD';return {l:'MODE:',o:h?M2:a=='BT1119 WSS'?M3:M1,d:'REMOVE',k:'110m'+a+(h?'H':'')}}]);
P(111,'WSS AFD ERROR','VIDEOSYS',95,[{l:'MODE:',o:['REMOVE','F 4:3'],d:'REMOVE'}]);
P(114,'NTSC SETUP','VIDEOSYS',96,[{l:'NTSC SETUP:',o:['OFF','ON'],d:'OFF',k:'ntsc'}],{on:()=>opt('AIO'),why:'the FA-95AIO option'});
P(115,'PAL-M MODE SET','VIDEOSYS',96,[{l:'MODE:',o:['DISABLE','ENABLE'],d:'DISABLE'}]);

/* ---- STATUS, pages 97 to 113: what the manual's own pictures show, with the lines that follow from settings worked out ---- */
P(501,'UNIT ALARM','STATUS',97,['FAN1:NORMAL','FAN2:NORMAL',()=>opt('PS')?'DC POWER1:NORMAL':'',()=>opt('PS')?'DC POWER2:NORMAL':'']);
const comp=()=>/YPbPr|RGB|Y\/C/.test(g('47.1'));
P(502,'VIDEO IN STATUS','STATUS',98,['SDI1:1080/59i',()=>'SDI2:'+(comp()?'-----':'525/60'),'COMPOSITE:525/60',()=>'REFERENCE:'+(sy()=='INPUT'?'NOT USED':g('115.1')=='ENABLE'?'PAL-M':'525/60')]);
P(503,'COMPONENT INPUT','STATUS',99,['FORMAT:525/60',()=>'MODE  :'+(comp()?g('47.1'):'-----')],{on:()=>opt('AIO'),why:'the FA-95AIO option'});
P(511,'VIDEO OUT STATUS','STATUS',99,[()=>'SDI1/2:'+outFmt(g('72.1')),()=>'SDI3/4:'+outFmt(g('73.1')),()=>{const f=bb(outFmt(g('74.1')));return 'COMPOSITE:'+(f=='525/60'&&g('115.1')=='ENABLE'?'PAL-M':f)}]);
P(512,'COMPONENT OUTPUT','STATUS',100,[()=>{const f=outFmt(g('75.1'));return 'FORMAT:'+(g('75.4')=='Y/C'?bb(f):f)},()=>'MODE  :'+g('75.4')],{on:()=>opt('AIO'),why:'the FA-95AIO option'});
const aud=(n,t,N,p,v,on)=>{for(let i=0;i<N/4;i++)P(n+i,t,'STATUS',p,rng(1,4,j=>()=>'CH'+(''+(i*4+j)).padStart(2)+':'+(typeof v=='function'?v():v)),on)};
aud(531,'SOURCE AUDIO',16,101,'LOSS');aud(535,'SDI1 IN AUDIO',16,102,'LOSS');aud(539,'SDI2 IN AUDIO',16,103,()=>comp()?'-----':'LOSS');
const aes=(n,t,p,v,w)=>[0,1].forEach(i=>P(n+i,t,'STATUS',p,rng(1,4,j=>()=>'CH '+(i*4+j)+':'+(g('135.'+(i+1))==w?(w=='OUTPUT'?'OUTPUT SETTING':'INPUT SETTING'):v))));
aes(543,'AES IN AUDIO',104,'LOSS','OUTPUT');P(545,'ANALOG IN AUDIO','STATUS',104,rng(1,4,i=>'CH '+i+':LOSS'));
aud(561,'SDI1/2 OUT AUDIO',16,105,'PCM');aud(565,'SDI3/4 OUT AUDIO',16,106,'PCM');
aes(569,'AES OUT AUDIO',106,'PCM','INPUT');P(571,'ANALOG OUT AUDIO','STATUS',107,rng(1,4,i=>'CH '+i+':SILENCE'));
P(573,'DolBy AUX STATUS','STATUS',107,['INPUT :LOSS','OUTPUT:NONE','REFERENCE:LOSS'],{on:()=>opt('DD'),why:'the FA-95D-D option'});
P(641,'AFD IN STATUS','STATUS',108,()=>({'S2016-3 AFD':['DETECT:S2016-3','AFD:02 AR:0','4:3 L 16:9 T','D:10000000 00000000'],'RP186 VI':['DETECT:RP186 VI','AFD:02   SS:00','4:3 L 16:9 T','D1:10 D2:00 D3:00'],'BT1119 WSS':['DETECT:BT1119 WSS','AFD:01','BOX 14:9 CENTER','BIT13-0:0000']})[g('105.2')]);
const anc=['CEA608:PRESENT L: 21','WSS:ABSENT','VI:PRESENT L:14/277'];
P(651,'ANC IN STATUS','STATUS',108,anc);P(655,'ANC IN STATUS1','STATUS',109,['DID/SDID: **/**','S334-1CDP(708)','S352M VPID','-----']);
P(656,'ANC IN STATUS2','STATUS',109,['-----','-----','-----','-----']);
[1,2].forEach(c=>{const n=661+c*10,q=()=>g((98+c)+'.1')=='H/V ANC',v=()=>inFmt()==outFmt('CONV'+c)?g((98+c)+'v','PASS'):'BLANK',
 em=(a)=>Object.keys(ST).some(k=>k.startsWith('108e'+a)&&(ST[k]=='CONV'+c||ST[k]=='CONV1/2')),st=a=>q()?v():em(a)?'PRESENT':'ABSENT';
 P(n,'CONV'+c+' ANC OUT','STATUS',c==1?109:111,[()=>'CEA608:'+st('CEA608 CC')+(q()||!em('CEA608 CC')?'':' L: 21'),()=>'WSS:'+st('BT1119 WSS')+(q()||!em('BT1119 WSS')?'':' L: '+g('109lBT1119 WSS625/50',23)),()=>'VI:'+st('RP186 VI')+(q()||!em('RP186 VI')?'':' L:'+g('109lRP186 VI525/60',14)+'/'+g('109m1',277))]);
 P(n+1,'CONV'+c+' S2016 OUT','STATUS',c==1?109:111,[()=>'S2016-3:'+st('S2016-3 AFD')]);
 P(n+2,'CONV'+c+' VI OUT','STATUS',c==1?110:112,[()=>'RP186 VI:'+st('RP186 VI')]);
 P(n+3,'CONV'+c+' WSS OUT','STATUS',c==1?110:112,[()=>'BT1119 WSS:'+st('BT1119 WSS')]);
 P(n+4,'CONV'+c+' ANC OUT1','STATUS',c==1?111:113,[()=>em('CEA708 CC HD')&&!q()?'S334-1CDP(708) L '+g('109lCEA708 CC HD1080i',9):em('S334-1 CC SD')&&!q()?'S334-1 CEA608 L '+(''+g('109lS334-1 CC SD525/60','12')).split('(')[0]:'-----'])});
})();
