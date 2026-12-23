/* Which lines stand on which menu page of the V-160HD. Only pages that the Reference Manual shows as a picture are here (p = that page).
   Everything else is shown as a plain list, never as a screen.
   Row: ''  empty line   '=TEXT'  heading   'ITEM'   'label>ITEM'   'label>ITEM?OTHER=value'  shows --- unless OTHER has that value   'label>~text'  fixed text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),AI=['AUDIO IN 1','AUDIO IN 2','AUDIO IN 3/4','USB IN','Bluetooth IN'];
const VAL=(v,def,show)=>v==def?show:v==null||v=='N/A'?'---':'';           // the VALUE line under a CATEGORY line
const S=(h,a)=>a.map(x=>` ${x}>${h}: ${x}`);
const hdmi14=()=>[{p:14,i:1,t:1,r:['INPUT STATUS','FLIP H','FLIP V','BRIGHTNESS','CONTRAST','SATURATION']}];
const lines3=p=>()=>[{p,i:1,t:3,r:['DIGITAL GAIN','INPUT LEVEL','INPUT MUTE','MONO','SOLO','EFFECT PRESET','','DELAY','REVERB SEND']}];
const pic={
'VIDEO ASSIGN/0':()=>[{p:13,i:1,t:2,r:N(1,10,i=>'INPUT '+i)},{p:14,i:2,t:3,r:[...N(1,3,i=>'HDMI OUT '+i),...N(1,3,i=>'SDI OUT '+i),'USB OUT','',...N(1,3,i=>`AUX ${i} SOURCE`)]}],
'VIDEO INPUT/0':hdmi14,
'VIDEO INPUT/1':()=>[{p:12,i:1,t:2,r:['INPUT STATUS','FLICKER FILTER','FLIP H','FLIP V','EDID','','ZOOM','SCALING TYPE',' -MANUAL SIZE H>MANUAL SIZE H',' -MANUAL SIZE V>MANUAL SIZE V','POSITION H','POSITION V']}],
'VIDEO OUTPUT/0':()=>[{p:13,i:1,t:1,r:['OUTPUT STATUS','COLOR SPACE','DVI-D/HDMI SIGNAL','BRIGHTNESS','CONTRAST','SATURATION','RED','GREEN','BLUE','REC CONTROL']}],
'VIDEO OUTPUT/1':()=>[{p:13,i:1,t:1,r:['OUTPUT STATUS','3G-SDI MAPPING','BRIGHTNESS','CONTRAST','SATURATION']}],
'VIDEO OUTPUT/2':()=>[{p:53,i:1,t:1,r:['OUTPUT STATUS','OUTPUT FORMAT','','CONNECTION RESET']}],
'MIX/WIPE/0':()=>[{p:20,i:1,t:1,r:['TRANSITION TYPE','','MIX TYPE','','WIPE TYPE','WIPE DIRECTION','WIPE BORDER COLOR','WIPE BORDER WIDTH']}],
'SPLIT/0':()=>[{p:30,i:1,t:1,r:['SPLIT','SPLIT TYPE','PGM/A-CENTER','PST/B-CENTER','CENTER POSITION','BORDER COLOR',' -EDIT>BORDER COLOR: EDIT','BORDER WIDTH']}],
'PinP&KEY/0':g=>g('TYPE')!='PinP'?[]:[{p:32,i:1,t:2,r:['SOURCE','TYPE','COPY SETTINGS FROM','SWAP SETTINGS WITH','','=WINDOW',...S('WINDOW',['POSITION H','POSITION V','SIZE','CROPPING H','CROPPING V'])]},{p:32,i:2,t:2,r:['=WINDOW',...S('WINDOW',['SHAPE','BORDER COLOR']),'  -EDIT>WINDOW: BORDER COLOR: EDIT',' BORDER WIDTH>WINDOW: BORDER WIDTH','','=VIEW',...S('VIEW',['POSITION H','POSITION V','ZOOM'])]}],
'DSK/0':(g,n)=>{const m=g('DSK MODE'),e=['',`COPY SETTINGS FROM DSK ${2-n}>COPY SETTINGS`,`SWAP SETTINGS WITH DSK ${2-n}>SWAP SETTINGS`],t=['DSK TYPE','DSK LEVEL','DSK GAIN','MIX LEVEL'];
 if(m=='ALPHA KEY')return [{p:38,i:1,t:1,r:['DSK MODE','DSK SOURCE','','',...t,...e]}];if(m=='EXTERNAL KEY')return [{p:39,i:1,t:1,r:['DSK MODE','KEY SOURCE','FILL SOURCE','',...t,...e]}];if(m!='SELF KEY')return [];
 const M='CHROMA: SAMPLING MARKER=ON';return [{p:34,i:1,t:3,r:['DSK MODE','DSK SOURCE','','',...t,...e]},...(g('DSK TYPE')=='CHROMA'?[{p:37,i:2,t:3,r:['=CHROMA',...S('CHROMA',['COLOR','HUE WIDTH','HUE FINE','SATURATION WIDTH','SATURATION FINE']),'',' SAMPLING MARKER>CHROMA: SAMPLING MARKER','  -POSITION H>CHROMA: MARKER POSITION H?'+M,'  -POSITION V>CHROMA: MARKER POSITION V?'+M,'',' SAMPLING EXECUTE>CHROMA: SAMPLING EXECUTE?'+M]}]:[])]},
'AUDIO INPUT/0':()=>[{p:43,i:1,t:5,r:['ANALOG GAIN','DIGITAL GAIN','INPUT LEVEL','INPUT MUTE','PHANTOM +48V','PAN','STEREO LINK','SOLO','EFFECT PRESET','','DELAY','REVERB SEND']},{p:44,i:2,t:5,r:['HIGH PASS FILTER 80Hz','','ECHO CANCELLER',' -DEPTH>ECHO CANCELLER: DEPTH','','ANTI-FEEDBACK','','NOISE GATE',' -THRESHOLD>NOISE GATE: THRESHOLD',' -RELEASE>NOISE GATE: RELEASE']},{p:45,i:5,t:5,r:['VOICE CHANGER',...['PITCH','FORMANT','ROBOT','MIX'].map(x=>` -${x}>VOICE CHANGER: ${x}`)]}],
'AUDIO INPUT/1':lines3(46),'AUDIO INPUT/4':lines3(42),
'AUDIO OUTPUT/0':()=>[{p:51,i:1,t:1,r:['AUDIO OUT(XLR)','AUDIO OUT(RCA)','PHONES OUT','USB OUT',...N(1,3,i=>'HDMI OUT '+i),...N(1,3,i=>'SDI OUT '+i)]}],
'AUDIO OUTPUT/1':()=>[{p:46,i:1,t:5,r:['OUTPUT LEVEL','OUTPUT MUTE','OUTPUT SOLO','OUTPUT DELAY','','LIMITER',' -THRESHOLD>LIMITER: THRESHOLD','REVERB',...['LEVEL','TYPE','SIZE','RETURN'].map(x=>` -${x}>REVERB: ${x}`)]}],
'AUDIO OUTPUT/2':(g,n)=>[{p:51,i:1,t:1,r:[...['LEVEL','MUTE','SOLO','DELAY'].map(x=>`AUX ${n+1} ${x}>${x}`),'','REVERB RETURN LEVEL','','LIMITER',' -THRESHOLD>LIMITER: THRESHOLD','',`AUX ${n+1} SEND>AUX SEND`,`AUX ${n+1} SEND POINT>AUX SEND POINT`]}],
'AUX SEND':()=>[{p:51,i:1,t:3,r:AI}],'AUX SEND POINT':()=>[{p:51,i:1,t:3,r:AI}],
'AUDIO OUTPUT/4':()=>[{p:52,i:1,t:4,r:['HDMI','SDI'].flatMap((q,i)=>[...(i?['']:[]),`=${q} OUT 1-3 SEND`,...['CH3-4','CH5-6','CH7-8'].map(c=>` -${c}>${q} OUT 1-3 SEND: ${c}`)])},{p:52,i:2,t:4,r:AI}],
'AUDIO FOLLOW/0':()=>[{p:47,i:1,t:3,r:['ALL AUDIO FOLLOW','',...N(1,8,i=>'HDMI IN '+i)]},{p:47,i:3,t:3,r:AI}],
'AUDIO AUTO MIXING/0':()=>[{p:47,i:1,t:5,r:['AUDIO AUTO MIXING',...AI.flatMap(x=>[` -${x}>${x}`,`  -WEIGHT>${x}: WEIGHT`])]}],
'PRESET MEMORY/0':()=>[{p:55,i:1,t:5,r:['LOAD','SAVE','INITIALIZE','NAME EDIT','','START UP','MEMORY PROTECT','','LOAD FROM USB MEMORY','SAVE TO USB MEMORY','','NUMBER OF MEMORY SW']}],
'MACRO/0':()=>[{p:58,i:1,t:1,r:['EXECUTE','INITIALIZE','LIST EDIT','NAME EDIT','','LOAD FROM USB MEMORY','SAVE TO USB MEMORY','','','NUMBER OF MACRO SW',' -SW ASSIGN>SW ASSIGN']}],
'SEQUENCER/0':()=>[{p:66,i:1,t:1,r:['LIST EDIT','','REPEAT EXECUTE','','INITIALIZE','','LOAD FROM USB MEMORY','SAVE TO USB MEMORY']}],
'STILL IMAGE/0':()=>[{p:25,i:1,t:1,r:['LOAD FROM USB MEMORY','SAVE TO USB MEMORY','','SAVE TO INTERNAL STORAGE','','DELETE STILL IMAGE']}],
'FREEZE/0':g=>g('TYPE')=='ALL'?[{p:28,i:1,t:1,r:['FREEZE','TYPE']}]:[],
'AUTO SWITCHING/0':g=>{const t=g('TYPE'),a=['AUTO SWITCHING','TYPE',''];return t=='INPUT SCAN'?[{p:22,i:1,t:2,r:[...a,'SCAN SEQUENCE','SCAN TRANSITION TIME','SCAN TARGET']},{p:22,i:2,t:2,r:N(1,10,i=>`INPUT ${i} TIME`)}]:t=='PRESET MEMORY SCAN'?[{p:22,i:1,t:4,r:[...a,'SCAN SEQUENCE']},{p:22,i:2,t:4,r:N(1,12,i=>`MEMORY ${i} TIME`)}]:t=='BPM SYNC'?[{p:23,i:1,t:1,r:[...a,'BPM','MODE','SPEED']}]:[{p:23,i:1,t:5,r:['AUTO SWITCHING','TYPE','SCAN SEQUENCE']},{p:23,i:2,t:5,r:N(1,8,i=>`HDMI IN ${i} TIME`)}]},
'CTL/EXP/0':g=>g('CTL/EXP TYPE')=='OFF'?[]:[{p:g('CTL/EXP TYPE')=='EXP'?81:80,i:1,t:1,r:['CTL/EXP TYPE','=ASSIGN',...['CTL A','CTL B','EXP'].flatMap(x=>[`= -${x}`,`  -CATEGORY>${x}: CATEGORY`,`  -VALUE>~${g(x+': CATEGORY',1)=='---'?'---':VAL(g(x+': CATEGORY'),'VIDEO FADER','FADE')}`]),'EXP CALIBRATE']}],
'RS-232/TALLY/GPO/GPI/KEY/1':()=>[{p:83,i:1,t:3,r:['TEMPLATE','',...N(1,10,i=>'TALLY/GPO '+i)]},{p:83,i:2,t:3,r:N(11,16,i=>'TALLY/GPO '+i)}],
'RS-232/TALLY/GPO/GPI/KEY/3':g=>[1,5].map((a,i)=>({p:82,i:i+1,t:2,r:N(a,a+3,k=>['=GPI '+k,` -CATEGORY>GPI ${k}: CATEGORY`,` -VALUE>~${VAL(g(`GPI ${k}: CATEGORY`))}`]).flat()})),
'RS-232/TALLY/GPO/GPI/KEY/4':g=>[['0','1','2','3'],['4','5','6','7'],['8','9','+','-'],['*','/','.','ENTER']].map((q,i)=>({p:84,i:i+1,t:4,r:q.flatMap(k=>['=KEY '+k,` -CATEGORY>KEYPAD ${k}`,` -VALUE>~${VAL(g('KEYPAD '+k))}`])})),
'LAN CONTROL/0':()=>[{p:85,i:1,t:1,r:['CONFIGURE','IP ADDRESS','SUBNET MASK','DEFAULT GATEWAY','NETWORK PASSWORD','INFORMATION']}],
'Yamaha MIXER CONTROL':()=>[{p:78,i:1,t:4,r:['CONTROL','STATUS','MIXER IP ADDRESS','','=AUDIO FADER ASSIGN',...AI.map(x=>` -${x}>${x}`)]}],
'CAMERA CONTROL/0':g=>g('PROTOCOL')!='JVC'?[]:[{p:76,i:1,t:2,r:['CAMERA ID','PROTOCOL','IP ADDRESS','PORT','LOGIN NAME','PASSWORD','','CAMERA PRESET RECALL',' -ALL CAMERAS RECALL>ALL CAMERAS RECALL','CAMERA PRESET STORE']}],
'USB MEMORY/0':()=>[{p:72,i:1,t:1,r:['RESTORE ALL SETTINGS','BACKUP ALL SETTINGS','','','FORMAT']}],
'SYSTEM/0':()=>[{p:12,i:1,t:5,r:['HDCP','FRAME RATE',' -USB OUT>USB OUT: FRAME RATE','SYSTEM FORMAT','','REFERENCE',' -CLOCK ADJUST>CLOCK ADJUST',' -LINE ADJUST>LINE ADJUST','','Bluetooth']},
 {p:17,i:2,t:5,r:['PANEL OPERATION','EFFECTS TRANSITION SYNC','EFFECTS SPOT','PANEL LOCK','AUX LINKED PGM','CUT SW ASSIGN','AUTO SW ASSIGN','=OUTPUT FADE ASSIGN',' -VIDEO FADE>OUTPUT FADE: VIDEO FADE',' -AUDIO FADE>OUTPUT FADE: AUDIO FADE','USER SW ASSIGN','MONITOR SW ASSIGN']},
 {p:86,i:5,t:5,r:['AUTO INPUT DETECT','=TEST PATTERN',' -PATTERN>TEST PATTERN: PATTERN',' -MOTION>TEST PATTERN: MOTION','=TEST TONE',' -LEVEL>TEST TONE: LEVEL',' -FREQUENCY L>TEST TONE: FREQUENCY L',' -FREQUENCY R>TEST TONE: FREQUENCY R','VIDEO FADER CALIBRATE','FACTORY RESET','VERSION']}],
'Bluetooth':()=>[{p:8,i:1,t:1,r:['Bluetooth',' -PAIRING>PAIRING',' -STATUS>STATUS']}],
'PANEL LOCK':()=>[{p:86,i:1,t:5,r:['ALL SW & VOLUME','',...N(1,10,i=>`PGM/A ${i} SW`)]}],
'USER SW ASSIGN':g=>[{p:74,i:1,t:1,r:N(1,4,i=>{const v=g(`USER ${i} SW: CATEGORY`);return [`=USER ${i} SW`,` -CATEGORY>USER ${i} SW: CATEGORY`,` -VALUE>~${/FREEZE|REC CONTROL|CAMERA CONTROL/.test(v)?'---':VAL(v,'AUTO SWITCHING','AUTO SWITCHING SW')}`]}).flat()}]
};
/* lists of submenus that the manual pictures: page, page number and total, and how many lines each page holds */
const subs={'VIDEO INPUT':[14,2,[8,8]],'VIDEO OUTPUT':[10,1,[7]],'PinP&KEY':[32,1,[4]],'AUDIO INPUT':[43,3,[5]],'AUDIO OUTPUT':[46,1,[7]]};
/* questions that the manual shows on the screen */
const ask={'Bluetooth/PAIRING':[8,['BLUETOOTH PAIRING']],'DSK/CHROMA: SAMPLING EXECUTE':[37,['CHROMA SAMPLING']],'STILL IMAGE/DELETE STILL IMAGE':[26,['DELETE STILL #']],'PRESET MEMORY/INITIALIZE':[55,['INITIALIZE MEMORY #']],'MACRO/EXECUTE':[61,['EXECUTE MACRO']],'MACRO/INITIALIZE':[58,['INITIALIZE MACRO']],'SEQUENCER/INITIALIZE':[71,['SEQUENCER INITIALIZE']],'CAMERA CONTROL/CAMERA PRESET STORE':[76,['STORE PRESET #']],'CAMERA CONTROL/CAMERA PRESET RECALL':[77,['RECALL PRESET #']],'USB MEMORY/FORMAT':[73,['FORMAT USB MEMORY']],'SYSTEM/FACTORY RESET':[86,['FACTORY RESET']]};
window.V160PIC={pic,subs,ask};
}
