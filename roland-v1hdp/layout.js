/* The menu pages of the V-1HD+ that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   A row is typed as it stands on the screen, 32 characters wide:  'label>Item'  puts the value of Item at the right;  '~text'  text only;  ''  empty row;  '!label>Item' = no value at the right.
   n = page number and count that the picture shows. A screen holds nine lines under the title. */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),num=(i,n,o=n)=>`! ${String(i).padStart(2)}:${n}>${o}`,one=(i,n,o=n)=>`! ${String(i).padStart(2)}:${n}>${o}`;
const CAT=['VIDEO INPUT','VIDEO OUTPUT','TRANSITION TIME','MIX/WIPE','SPLIT','PinP','DSK','AUDIO INPUT','AUDIO OUTPUT','AUDIO FOLLOW','PRESET MEMORY','STILL IMAGE','FREEZE','AUTO SWITCHING','USB MEMORY','TALLY/RS-232','SYSTEM'];
const COL6=['BRIGHTNESS','CONTRAST','SATURATION','RED','GREEN','BLUE'],AUX=['AUDIO IN 1','AUDIO IN 2','LINE IN','MIC/AUX IN'],ALL8=[...N(1,4,i=>'INPUT '+i),...AUX];
const W=(...a)=>a.map(n=>` ${n}>WINDOW: ${n}`),V=(...a)=>a.map(n=>` ${n}>VIEW: ${n}`);
const ps=g=>[{p:g('TYPE')=='BPM SYNC'?19:[18,19],n:g('TYPE')=='BPM SYNC'?'1/ 1':'1/ 2',r:['AUTO SWITCHING','TYPE','',...g('TYPE')=='BPM SYNC'?['BPM','MODE','SPEED','TAP RESET']:g('TYPE')=='INPUT SCAN'?['SCAN SEQUENCE','SCAN TRANSITION TIME']:['SCAN SEQUENCE']]},...g('TYPE')=='BPM SYNC'?[]:[{p:g('TYPE')=='INPUT SCAN'?18:19,n:'2/ 2',r:g('TYPE')=='INPUT SCAN'?N(1,4,i=>`INPUT ${i} TIME`):N(1,8,i=>`MEMORY ${i} TIME`)}]];
const pic={
main:()=>[{p:[10,16],n:'1/ 2',r:CAT.slice(0,9).map((c,i)=>num(i+1,c))},{p:10,n:'2/ 2',r:CAT.slice(9).map((c,i)=>num(i+10,c))}],
vin:()=>[{p:[11,12],n:'1/ 1',r:['INPUT 1','INPUT 2','INPUT 3','INPUT 4 (SCALER)'].map((c,i)=>one(i+1,c))}],
vin1:()=>[{p:[12,22],n:'1/ 1',r:['INPUT STATUS','INPUT ASSIGN','FLIP H','FLIP V','BRIGHTNESS','CONTRAST','SATURATION']}],
'vin.4':()=>[{p:11,n:'1/ 3',r:['INPUT STATUS','INPUT ASSIGN','FLICKER FILTER','FLIP H','FLIP V','EDID']},{p:12,n:'2/ 3',r:['ZOOM','SCALING TYPE',' -MANUAL SIZE H>MANUAL SIZE H',' -MANUAL SIZE V>MANUAL SIZE V','POSITION H','POSITION V']},{p:12,n:'3/ 3',r:COL6}],
vinS:()=>[{p:13,n:'1/ 1',r:['STATUS','H PIXELS','V PIXELS','FRAME RATE','SCAN TYPE','HDCP'].map(n=>`${n}:>${n}`)}],
vout:()=>[{p:[12,13],n:'1/ 1',r:['OUTPUT 1','OUTPUT 2'].map((c,i)=>one(i+1,c))}],
vout1:()=>[{p:[12,13],n:'1/ 2',r:['OUTPUT STATUS','OUTPUT ASSIGN','COLOR SPACE','DVI-D/HDMI SIGNAL']},{p:[12,42],n:'2/ 2',r:[...COL6,'','REC CONTROL']}],
mix:()=>[{p:16,n:'1/ 1',r:['TRANSITION TYPE','','MIX TYPE','','WIPE TYPE','WIPE DIRECTION','WIPE BORDER COLOR','WIPE BORDER WIDTH']}],
pip:g=>g('PinP TYPE')=='PinP'?[{p:25,n:'1/ 3',r:['PinP SOURCE','PinP TYPE','PinP TARGET']},{p:27,n:'2/ 3',r:['~WINDOW',...W('POSITION H','POSITION V','SIZE','CROPPING H','CROPPING V')]},{p:27,n:'3/ 3',r:['~WINDOW',...W('SHAPE','BORDER COLOR','BORDER WIDTH'),'','~VIEW',...V('POSITION H','POSITION V','ZOOM')]}]:[],
dsk:g=>[{p:[29,30],n:'1/ 4',r:['DSK PVW','DSK','DSK SOURCE','DSK TYPE','DSK LEVEL','DSK GAIN','MIX LEVEL']},...g('DSK TYPE')=='CHROMA'?[{p:30,n:'2/ 4',r:['~CHROMA',...['COLOR','HUE WIDTH','HUE FINE','SATURATION WIDTH','SATURATION FINE'].map(n=>` ${n}>${n}`)]},{p:31,n:'3/ 4',r:['~CHROMA',' SAMPLING MARKER>SAMPLING MARKER','  -POSITION H>MARKER POSITION H','  -POSITION V>MARKER POSITION V','',' SAMPLING EXECUTE>SAMPLING EXECUTE']}]:[]],
ain:g=>g('LINK')?[]:[{p:34,n:'1/ 1',r:[...ALL8,'MUTE/SOLO'].map((c,i)=>one(i+1,c))}],
ain1:()=>[{p:[33,37],n:'1/ 4',r:['DIGITAL GAIN','','INPUT LEVEL','INPUT MUTE','SOLO','','MONO','REVERB SEND','DELAY']}],
aina:g=>g('LINK')?[]:[{p:[34,35],n:'2/ 5',r:['PAN','REVERB SEND','DELAY','','EFFECT PRESET','','HIGH PASS FILTER 80Hz']}],
'ain.m':()=>[{p:32,n:'1/ 5',r:['ANALOG GAIN','DIGITAL GAIN','INPUT LEVEL','INPUT MUTE','SOLO','','PLUG-IN POWER']}],
'ain.x':()=>[{p:37,n:'1/ 2',r:ALL8.map(a=>a+' MUTE')},{p:36,n:'2/ 2',r:[...ALL8.map(a=>a+' SOLO'),'SOLO CLEAR']}],
aout:()=>[{p:35,n:'1/ 1',r:['MAIN OUTPUT','PHONES','REVERB'].map((c,i)=>one(i+1,c))}],
'aout.m':()=>[{p:37,n:'1/ 3',r:['OUTPUT LEVEL','OUTPUT MUTE','','LIMITER',' -THRESHOLD>LIMIT THRESHOLD',' -MAKEUP GAIN>LIMIT MAKEUP GAIN',' -SOFT CLIP>SOFT CLIP']}],
'aout.r':()=>[{p:35,n:'1/ 1',r:['REVERB',' -LEVEL>LEVEL',' -TYPE>TYPE',' -SIZE>SIZE']}],
follow:()=>[{p:36,n:'1/ 1',r:['ALL AUDIO FOLLOW',...ALL8]}],
mem:()=>[{p:[10,39],n:'1/ 3',r:['LOAD','SAVE','INITIALIZE','','START UP','MEMORY PROTECT','PinP FADE TIME','PRIORITY']}],
still:()=>[{p:[20,21],n:'1/ 1',r:['LOAD FROM USB MEMORY','DELETE STILL IMAGE','CAPTURE IMAGE']}],
freeze:g=>[{p:23,n:'1/ 1',r:['FREEZE','TYPE',...g('TYPE')=='SELECT'?N(1,4,i=>` -INPUT ${i}>INPUT ${i}`):[]]}],
scan:ps,
usb:()=>[{p:[39,40,41],n:'1/ 1',r:['RESTORE ALL SETTINGS','BACKUP ALL SETTINGS','','','FORMAT']}],
sys:()=>[{p:[11,13,14],n:'1/ 4',r:['HDCP','FRAME RATE','SYSTEM FORMAT','CUT SW ASSIGN','AUTO SW ASSIGN','PANEL OPERATION','PANEL LOCK','CONTROL KNOB PRIORITY']},{p:[41,42],n:'2/ 4',r:['~OUTPUT FADE ASSIGN',' -TURN LEFT>FADE TURN LEFT',' -TURN RIGHT>FADE TURN RIGHT','','DSK PVW SW ASSIGN','DSK ON  SW ASSIGN>DSK ON SW ASSIGN','','LED DIMMER']},{p:43,n:'4/ 4',r:['OUTPUT 2 OSD','AUTO INPUT DETECT','AUTO OFF','TEST PATTERN','TEST TONE','VIDEO FADER CALIBRATE','FACTORY RESET','VERSION']}],
'sys.l':()=>[{p:42,n:'1/ 3',r:['ALL SW & VOLUME',...N(1,4,i=>`A/PGM ${i} SW`),...N(1,4,i=>`B/PST ${i} SW`)]}]
};
window.V1PPIC=id=>pic[id]||pic[/^vin\.\d$/.test(id)?'vin1':/^vin\.\d\.s/.test(id)?'vinS':/^vout\./.test(id)?'vout1':/^ain\.\d/.test(id)?'ain1':/^ain\.[ab]/.test(id)?'aina':'-'];
}
