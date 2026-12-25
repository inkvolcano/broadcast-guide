// FA-9500 menus: audio (manual pages 114 to 145), other settings (146 to 153) and events (154 to 156). Form of the rows: see pages-video2.js.
(function(){
const rng=(a,b,f)=>{const o=[];for(let i=a;i<=b;i++)o.push(f(i));return o};
const DD={on:()=>opt('DD'),why:'the FA-95D-D option'},DE={on:()=>opt('DE'),why:'the FA-95DE-E option'},ALA={on:()=>opt('ALA'),why:'the FA-95ALA option'};
const gain=(l,k,mk,d)=>({l,r:[-20,20,.1],u:'dB',f:1,w:5,d:0,k,show:(v)=>{const m=ST[mk]||0,s=v+m;return s>20.001?'* 20.0dB':s<-20.001?'*-20.0dB':null}});
const mas=(k,l)=>({l:l||'MASTER  :',r:[-20,20,.1],u:'dB',f:1,w:5,d:0,k});
const DM=()=>opt('DD')?rng(1,8,i=>'DEC CH'+i).concat('DolbyDM-L','DolbyDM-R'):[];
const LD=()=>opt('ALA')?[1,2].flatMap(n=>['L','R','C','LFE','Ls','Rs'].map(c=>'LOUD'+n+'-'+c)):[];
const ASG=(enc)=>rng(1,16,i=>'SOURCE'+i).concat('500Hz','1KHz','SILENCE','DOWNMIX-L','DOWNMIX-R',opt('DD')?rng(1,8,i=>'Dolby DEC'+i).concat('Dolby DM-L','Dolby DM-R'):[],enc&&opt('DE')?['Dolby ENC1','Dolby ENC2']:[],LD());
// SOURCE pairs: which input each SOURCE channel carries (menu 155)
window.srcOf=n=>{const p=Math.ceil(n/2),k='155sCH'+(p*2-1)+'/'+p*2,v=ST[k]||('SDI'+(p*2-1)+'/'+p*2),m=/^(\D+)(\d+)/.exec(v);return m[1]+(+m[2]+(n+1)%2)};
const srcRow=(k)=>()=>{const m=/^SOURCE(\d+)$/.exec(ST[k()]||'');const v=ST[k()]===undefined?'SOURCE'+/\d+/.exec(k().slice(4))[0]:null;const n=m?+m[1]:v?+v.slice(6):0;return n?'SOURCE:'+srcOf(n):''};
const remap=(n,t,b,p,pre,N,enc,star)=>{const k=()=>n+'.a'+/\d+/.exec(g(n+'.1'))[0];P(n,t,b,p,[{l:'CH SEL:',o:rng(1,N,i=>pre+i),d:pre+1,v:v=>star&&star(+v.slice(pre.length))?'*'+v:v},{l:'ASSIGN:',o:()=>ASG(enc),d:()=>'SOURCE'+/\d+/.exec(g(n+'.1'))[0],k},srcRow(k)],{a:1})};
const pairs=(N,p)=>rng(1,N/2,i=>(p||'CH')+(i*2-1)+'/'+i*2);
const mono=(n,t,b,p,N,star)=>P(n,t,b,p,[{l:'CH SEL  :',o:pairs(N),d:'CH1/2',v:v=>star&&star(+/\d+/.exec(v)[0])?'*'+v:v},{l:'MONO SUM:',o:['DISABLE','ENABLE'],d:'DISABLE',k:()=>n+'m'+g(n+'.1')}],{a:1});
const gm=(n,t,b,p,N)=>P(n,t,b,p,[{l:'CH SEL  :',o:rng(1,N,i=>'CH'+i),d:'CH1'},gain('GAIN SET:',()=>n+'g'+g(n+'.1'),n+'M'),mas(n+'M')],{a:1});
gm(121,'SDI AUDIO GAIN','PROCESS',114,16);
remap(122,'SDI REMAPPING','PROCESS',115,'CH',16,1);mono(123,'SDI MONO SUM','PROCESS',117,16);
P(124,'SDI AUDIO CLOCK','PROCESS',117,rng(1,4,i=>({l:'GROUP'+i+':',o:['AUTO','REFERENCE','CH'+(i*4-3)+'/'+(i*4-2),'CH'+(i*4-1)+'/'+i*4],d:'REFERENCE'})),{a:1});
P(125,'SDI IN AUDIO','PROCESS',118,[{l:'ALIGNMENT:',o:['ENABLE','DISABLE'],d:'DISABLE'},{l:'HD-SDI ACLK:',o:['AUTO','SYNC SDI','AUD CLK'],d:'AUTO'}],{a:1});
const aesOut=n=>g(n<5?'135.1':'135.2')=='INPUT';
gm(131,'AES IN GAIN','CC',119,8);
P(132,'AES HYSTERESIS','CC',119,[{l:'CH SEL :',o:pairs(8),d:'CH1/2'},{l:'HYS SET:',o:['OFF','GROUP A','GROUP B'],d:'OFF',k:()=>'132h'+g('132.1')}],{a:1});
remap(133,'AES REMAPPING','CC',120,'CH',8,1,aesOut);mono(134,'AES MONO SUM','CC',122,8,aesOut);
P(135,'AES I/O SETUP','CC',122,[{l:'AES1-4 I/O:',o:['INPUT','OUTPUT'],d:'INPUT'},{l:'AES5-8 I/O:',o:['INPUT','OUTPUT'],d:'INPUT'}],{a:1,on:()=>!opt('DACBL'),why:'no FA-95DACBL option'});
const lv=['-10dBm','0dBm','+4dBm','+8dBm'],lev=(n,t,p)=>P(n,t,'CONV1',p,[{l:'CH SEL   :',o:rng(1,4,i=>'CH'+i),d:'CH1'},{l:'LEVEL SET:',o:lv,d:'+4dBm',k:()=>n+'l'+g(n+'.1')}],{a:1});
lev(141,'ANALOG IN LEVEL',123);gm(142,'ANALOG IN GAIN','CONV1',123,4);lev(143,'ANALOG OUT LEVEL',123);gm(144,'ANALOG OUT GAIN','CONV1',124,4);
remap(145,'ANALOG REMAPPING','CONV1',124,'ANALOG',4,0);mono(146,'ANALOG MONO SUM','CONV1',125,4);
P(147,'ANALOG SYSTEM','CONV1',125,[{l:'TERMINAL SET:',o:['600\u03a9','Hi-Z'],d:'600\u03a9'},{l:'SILENCE TIME:',r:[1,10,1],u:'sec',d:2},{l:'SILENCE LVL :',o:['-72dBFS','-66dBFS','-60dBFS','-54dBFS','-48dBFS'],d:'-72dBFS'}],{a:1});
P(151,'MASTER OUT GAIN','CONV2',126,[{l:'CH SEL  :',o:()=>rng(1,16,i=>'CH'+i).concat(DM()),d:'CH1'},gain('GAIN SET:',()=>'151g'+g('151.1'),'151M'),mas('151M'),{l:'MASTER MUTE:',o:['OFF','ON'],d:'OFF'}],{a:1});
P(155,'SOURCE/SRC SEL','AVO',127,[{l:'SOURCE SEL:',o:pairs(16),d:'CH1/2'},{l:'SOURCE SET:',o:pairs(16,'SDI').concat(pairs(8,'AES'),pairs(4,'ANA')),d:()=>'SDI'+g('155.1').slice(2),k:()=>'155s'+g('155.1'),v:v=>/^AES/.test(v)&&!aesOut(+v[3])?'*'+v:v},
 {l:'SRC MODE  :',o:['AUTO','BY-PASS','SRC IN'],d:'SRC IN',k:()=>'155m'+g('155.1')}],{a:1});
const fr=()=>{if(g('94.3')!='ON'||(outFmt('CONV1')==inFmt()&&outFmt('CONV2')==inFmt()))return 0;const f=inFmt(),h=+f.split('/')[1].replace(/\D/g,'');const p=/p$/.test(f);const H=h==59?59.94:h==23?23.976:h,fps=p?H:(/PsF/.test(f)?H:H/2);return Math.round((p?2:1)*1000/fps)};
P(161,'AUDIO DELAY','CLIP',128,[{l:'CH SEL:',o:rng(1,16,i=>'CH'+i),d:'CH1'},{l:'OFFSET:',r:[-996,996,1],u:'ms',w:5,d:0,k:()=>'161o'+g('161.1')},{l:'MASTER:',r:[4,1000,1],u:'ms',w:5,d:4,show:v=>fr()?(''+v).padStart(5)+'ms+'+fr()+'ms':null},
 ()=>{const t=g('161o'+g('161.1'),0)+g('161.3'),f=fr();return 'TOTAL :'+(t>1000?'*1000':t<2?'*   2':(''+(t+f)).padStart(5))+'ms'}],{a:1});
P(165,'DOWN MIX SET','INSEL',129,[{l:'MODE:',o:['STEREO','SURROUND','MONAURAL'],d:'STEREO'},{l:'SURROUND MIX:',o:['-3dB','-6dB','-9dB','0'],d:'-3dB'},{l:'CENTER MIX  :',o:['-3dB','-4.5dB','-6dB'],d:'-3dB'},{l:'MASTER LVL  :',o:['-3dB','AUTO'],d:'-3dB'}],{a:1});
const DC=['LEFT','RIGHT','CENTER','LEFT SRRND','RIGHT SRRND'],D0=[1,2,3,5,6],ds=c=>ST['166s'+c]||'SOURCE'+D0[DC.indexOf(c)];
P(166,'DOWN MIX ASSIGN','INSEL',131,[{l:'CH SEL:',o:DC,d:'LEFT'},{l:'SOURCE:',o:rng(1,16,i=>'SOURCE'+i),d:()=>'SOURCE'+D0[DC.indexOf(g('166.1'))],k:()=>'166s'+g('166.1'),v:v=>DC.filter(c=>ds(c)==v).length>1?'*'+v:v}],{a:1});
P(175,'AUDIO MODE SET','OUTSEL',131,[{l:'SOURCE SEL  :',o:()=>rng(1,16,i=>'CH'+i).concat(DM()),d:'CH1'},{l:'POLARITY SET:',o:['NORMAL','INVERT'],d:'NORMAL',k:()=>'175p'+g('175.1')}],{a:1});
P(301,'Dolby AUX OUT','VIDEOOP',132,[{l:'OUTPUT:',o:()=>['DEC CH1/2','DEC CH3/4','DEC CH5/6','DEC CH7/8','DolbyDM L/R'].concat(opt('DE')?['ENC CH1/2']:[],['500Hz TONE','1kHz TONE','SILENCE','NONE']),d:'DEC CH1/2'}],{a:1,...DD});
P(302,'Dolby DEC INPUT','VIDEOOP',133,[{l:'INPUT  :',o:['AUX IN'].concat(rng(1,8,i=>'SOURCE'+(i*2-1)+'/'+i*2)),d:'AUX IN'},()=>g('302.1')=='AUX IN'?'STREAM :LOSS':'STREAM :LOSS','PROGRAM:LOSS'],{a:1,...DD});
P(303,'Dolby DEC REF','VIDEOOP',134,[{l:'INPUT :',o:['OUTPUT VIDEO','AUX REF IN','INPUT VIDEO'],d:'AUX REF IN'}],{a:1,...DD});
P(304,'Dolby DOWNMIX','VIDEOOP',134,[{l:'MODE:',o:['SURROUND','STEREO','MONAURAL'],d:'SURROUND'}],{a:1,...DD});
P(305,'Dolby DEC GAIN','VIDEOOP',134,[{l:'CH SEL  :',o:()=>DM(),d:'DEC CH1'},gain('GAIN SET:',()=>'305g'+g('305.1'),'305M'),mas('305M')],{a:1,...DD});
const dir=()=>g('306.1')=='DIRECT IN SEL';
P(306,'Dolby ENC INPUT','VIDEOOP',135,[{l:'INPUT :',o:()=>opt('DD')?['DIRECT IN SEL','Dolby DEC OUT']:['DIRECT IN SEL'],d:'DIRECT IN SEL'},{l:'CH SEL:',o:rng(1,8,i=>'CH'+i),d:'CH1'},
 {l:'ASSIGN:',o:()=>dir()?rng(1,16,i=>'SOURCE'+i).concat('PCM DOWNMIX-L','PCM DOWNMIX-R','500Hz TONE','1KHz TONE','SILENCE',LD()):rng(1,8,i=>'Dolby DEC'+i).concat('DolbyDM-L','DolbyDM-R','500Hz TONE','1KHz TONE','SILENCE'),d:()=>(dir()?'SOURCE':'Dolby DEC')+g('306.2').slice(2),k:()=>'306a'+(dir()?'S':'D')+g('306.2')}],{a:1,...DE});
const P20='5.1+2,5.1+2x1,4+4,4+2x2,4+2+2x1,4+4x1,4x2,3x2+2x1,2x2+4x1,2+6x1,8x1'.split(','),PG=P20.concat('5.1,4+2,4+2x1,3x2,2x2+2x1,2+4x1,6x1,2+2,2+2x1,4x1'.split(','),'7.1','7.1 Screen');
P(307,'Dolby ENC SET','VIDEOOP',136,[{l:'PROGRAM  :',o:PG,d:'5.1+2',v:v=>g('307.2')=='16bit'&&(P20.includes(v)||/^7/.test(v))?'*'+v:v},{l:'BIT DEPTH:',o:['20bit','16bit'],d:'20bit'},{l:'FRAME REF:',o:['CONV1','CONV2'],d:'CONV1'}],{a:1,...DE});
P(308,'METADATA INPUT','VIDEOOP',136,[{l:'SELECT  :',o:()=>opt('DD')?['INTERNAL','Dolby DEC OUT']:['INTERNAL'],d:'INTERNAL'}],{a:1,...DE});
const tm=c=>{const s=Math.floor(loudTime(c))%25200;return Math.floor(s/3600)+':'+(''+Math.floor(s/60)%60).padStart(2,'0')+':'+(''+s%60).padStart(2,'0')};
[1,2].forEach(c=>{const n=311+c*10,run=()=>LRUN[c-1].on;
 P(n,'LOUD MEASURE '+c,'VIDEOOP',137,['  MOMENT SHORT LONG','I:  NA    NA    NA','O: ----- ----- -----',()=>'F3>'+(run()?'STP':'STR')+' F4>CL '+tm(c)],{a:1,...ALA,f:{3:()=>loudKey(c),4:()=>loudClr(c)}});
 const R=['NA','-4','-3','-2','-1','NORMAL','+1','+2','+3','+4'];
 P(n+1,'LOUD CTRL ENA'+c,'VIDEOOP',138,[{l:'CONTROL  :',o:['OFF','ON'],d:'OFF',na:()=>run()?g((n+1)+'.1')+'(LOCK)':null},{l:'RESPONSE S:',o:R,d:'NORMAL'},{l:'RESPONSE F:',o:R,d:'NORMAL'}],{a:1,...ALA});
 P(n+2,'LOUD CTRL SET'+c,'VIDEOOP',139,[{l:'TARGET  :',r:[-2,2,.1],u:'LU',f:1,d:0,sg:1,pre:()=>g('340.1')=='EBUR128'?'-23.0':'-24.0'},{l:'MIN GAIN:',r:[-20,0,1],u:'dB',f:1,w:5,d:-20},{l:'MAX GAIN:',r:[0,5,1],u:'dB',f:1,w:5,d:0}],{a:1,...ALA});
 const m=()=>g((n+3)+'.1'),src=()=>rng(1,16,i=>'SOURCE'+i).concat('DOWNMIX-L','DOWNMIX-R',opt('DD')||opt('DE')?rng(1,8,i=>'Dolby DEC-'+i).concat('Dolby DM-L','Dolby DM-R'):[]),
  ch=(l,i)=>({l,o:src,d:'SOURCE'+((c-1)*8+i),k:n+'c'+i,na:()=>(m()=='MONAURAL'&&i>1)||(m()=='STEREO'&&i>2)?'INVALID':null});
 P(n+3,'LOUD CH ASGN'+c,'VIDEOOP',140,[{l:'MODE:',o:['MONAURAL','STEREO','5.1 CH'],d:'STEREO'},ch('L   :',1),ch('R   :',2),ch('C   :',3)],{a:1,...ALA});
 P(n+4,'LOUD CH ASGN'+c,'VIDEOOP',140,[ch('LFE :',4),ch('Ls  :',5),ch('Rs  :',6)],{a:1,...ALA})});
const ls=()=>g('340.1');
P(340,'LOUD STANDARD','VIDEOOP',141,[{l:'STANDARD  :',o:['ARIB','ATSC A85','EBUR128','ITU R1770'],d:'ARIB'},()=>'TARGET LVL:'+(ls()=='EBUR128'?'-23.0LUFS':'-24.0LKFS'),()=>'MOMENTARY :  '+(ls()=='ATSC A85'?125:400)+'msec',()=>'SHORT TERM:'+(ls()=='ATSC A85'?'10000':' 3000')+'msec'],{a:1,...ALA});
P(181,'FADE IN/OUT','VIDEOSYS',142,[{l:'FADE MODE:',o:['DISABLE','ENABLE'],d:'DISABLE'},{l:'FADE TIME:',o:['12msec','24msec'],d:'12msec'}],{a:1});
P(182,'DIGITAL AUDIO','VIDEOSYS',143,[{l:'REF LEVEL :',o:['-18dBFS','-20dBFS','-24dBFS'],d:'-20dBFS'},{l:'GRADE:',o:['PROFESSIONAL','CONSUMER'],d:'PROFESSIONAL'},{l:'RESOLUTION:',o:['24bit','20bit','16bit'],d:'24bit'}],{a:1});
const er=['SRC BYPASS','PCM','MUTE'];
P(183,'AUDIO ERR SENSE','VIDEOSYS',143,[{l:'CH SEL   :',o:pairs(16,'SDI').concat(pairs(8,'AES')),d:'SDI1/2'},{l:'CH STATUS:',o:er,d:er[0],k:()=>'183s'+g('183.1')},{l:'VALIDITY :',o:er,d:er[0],k:()=>'183v'+g('183.1')},{l:'CORRECTION:',o:['DISABLE','NORMAL','SENSITIVE'],d:'NORMAL'}],{a:1});
P(184,'DIGITAL SILENCE','VIDEOSYS',145,[{l:'SILENCE TIME:',r:[1,10,1],u:'sec',d:2},{l:'SILENCE LVL :',o:['-72dBFS','-66dBFS','-60dBFS','-54dBFS','-48dBFS'],d:'-72dBFS'}],{a:1});
/* OTHER */
P(195,'CONTROL SETTING','STATUS',146,[{l:'CONTROL:',o:['LOCAL','REMOTE'],d:'LOCAL'}],{a:1});
P(196,'FRONT OPERATION','STATUS',146,[{l:'MODE:',o:['NORMAL','LIVE SAFE'],d:'NORMAL'}],{a:1});
P(197,'FRONT PANEL SET','STATUS',147,[{l:'VFD BRIGHT  :',r:[10,50,1],d:50,u:''},{l:'VFD AUTO OFF:',o:['DISABLE','5min','10min','30min'],d:'DISABLE'},{l:'LED BRIGHT  :',o:rng(1,8,i=>'LEVEL'+i),d:'LEVEL4'},{l:'BUZZER      :',o:['DISABLE','ENABLE'],d:'ENABLE'}],{a:1});
const A4=()=>opt('AIO')?['YPbPr SMPTE','YPbPr BETACAM','RGB','Y/C']:[],gi=()=>g('198.1'),gin=()=>g('198i'+gi(),'INPUT')=='INPUT';
const GI=()=>['NONE','BY-PASS','FREEZE','FULL CB','75% CB','SMPTE CB','RAMP','SDI1','SDI2','COMPOSITE'].concat(A4(),'DEFAULT',rng(1,100,i=>'EVENT'+i),opt('CO')?['CHGOV ENABLE','CHGOV DISABLE']:[],'CONV1 KEYER','CONV2 KEYER',rng(1,7,i=>'CONV1 LOAD'+i),rng(1,7,i=>'CONV2 LOAD'+i),opt('ALA')?['LOUD1 START','LOUD2 START','LOUD1 CLEAR','LOUD2 CLEAR']:[]);
const GO=()=>['NONE','FREEZE','VIDEO IN','AUDIO IN','REF IN','FAN ALARM'].concat(opt('PS')?['DC POWER1','DC POWER2']:[],'SDI1','SDI2','COMPOSITE',A4(),opt('CO')?['CHANGEOVER','CHGOV ENABLE']:[],'CONV1 KEYER','CONV2 KEYER',opt('ALA')?['LOUD1 CTRL','LOUD2 CTRL']:[]);
P(198,'GPI SETTING','STATUS',148,[{l:'GPI1-7 SEL:',o:rng(1,7,i=>'GPI'+i),d:'GPI1'},{l:'IN/OUT SEL:',o:['INPUT','OUTPUT'],d:'INPUT',k:()=>'198i'+gi(),set:()=>{ST['198a'+gi()]='NONE'}},
 {l:'ASSIGN:',o:()=>gin()?GI():GO(),d:'NONE',k:()=>'198a'+gi(),v:v=>gin()&&((v=='FREEZE'&&g('91.1')!='FRAME')||(/^SDI|^COMPOSITE/.test(v)&&opt('CO')&&g('47.4')=='ENABLE'))?'*'+v:v},
 ()=>{const a=g('198a'+gi(),'NONE');return gin()&&/LOAD/.test(a)?{l:'LOGO ID:',r:[1,256,1],d:1,w:3,u:'',k:'198L'+a}:''}],{a:1});
P(199,'NETWORK INFO','STATUS',151,['NAME:FA-9500','IP :192.168.  0. 10','SUB:255.255.255.  0','GW :  0.  0.  0.  0'],{a:1});
P(200,'UNIT Ver.','STATUS',151,['FPGA1:01.00','FPGA2:01.00','FPGA3:01.00','SOFT :01.00'],{a:1});
P(201,'OPTION A Ver.','STATUS',152,()=>['NAME:'+slotName('A'),'FPGA1:--.--','FPGA2:--.--','SOFT :--.--'],{a:1});
P(202,'OPTION B Ver.','STATUS',152,()=>['NAME:'+slotName('B'),'FPGA1:--.--','FPGA2:--.--','SOFT :--.--'],{a:1});
const ins=o=>opt(o)?'INSTALLED':'NONE';
P(204,'OTHER OPTION','STATUS',153,[()=>'FA-95PS  :'+ins('PS')],{a:1});
P(205,'SOFT OPTION1','STATUS',153,['FA-95AVO :INSTALLED','FA-95SCNV:INSTALLED','FA-95-3G :INSTALLED','FA-95FRC :NONE'],{a:1});
P(203,'SOFT OPTION2','STATUS',153,['FA-95LG  :INSTALLED',()=>'FA-95CO  :'+ins('CO')],{a:1});
/* EVENT */
const au=()=>g('193.2')=='ENABLE',EV=rng(1,100,i=>'EVENT'+i);
P(191,'EVENT LOAD','EVENT',154,()=>au()?['NO.:----','','AUTO LOAD ENABLE!','']:[{l:'NO.:',o:['VIDEO FORMAT','DEFAULT'].concat(EV),d:'VIDEO FORMAT',k:'191n'},'LOAD START F2 UNITY',g('191n','VIDEO FORMAT')=='VIDEO FORMAT'?'FORMAT:'+inFmt():'',''],{u:{2:()=>au()||eventLoad(g('191n','VIDEO FORMAT'))}});
P(192,'EVENT SAVE','EVENT',155,()=>au()?['NO.:----','','AUTO LOAD ENABLE!','']:[{l:'NO.:',o:['VIDEO FORMAT'].concat(EV),d:'VIDEO FORMAT',k:'192n'},'SAVE START F2 UNITY',g('192n','VIDEO FORMAT')=='VIDEO FORMAT'?'FORMAT:'+inFmt():'',''],{u:{2:()=>au()||eventSave(g('192n','VIDEO FORMAT'))}});
P(193,'EVENT SETUP','EVENT',155,[{l:'START:',o:['LAST SETTING','VIDEO FORMAT','DEFAULT'].concat(EV),d:'LAST SETTING'},{l:'AUTO LOAD:',o:['DISABLE','ENABLE'],d:'DISABLE'}]);
})();
