/* The menu pages of the V-02HD MK II that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   A row is typed as it stands on the screen, 32 characters wide:  'label>Item'  puts the value of Item at the right;  '~text'  text only;  ''  empty row;  '!label>Item' = no value at the right.
   n = page number and count that the picture shows. A screen holds seven lines under the title. */
{
const one=(i,n,o=n)=>`!  ${i}:${n}>${o}`,COL6=['BRIGHTNESS','CONTRAST','SATURATION','RED','GREEN','BLUE'];
const pic={
main:()=>[{p:7,n:'1/ 2',r:['VIDEO INPUT','VIDEO OUTPUT','TRANSITION TIME','MIX/WIPE','PinP','KEY','VFX'].map((c,i)=>one(i+1,c))}],
'vin.1':()=>[{p:9,n:'1/ 3',r:['INPUT STATUS','FLICKER FILTER','FLIP H','FLIP V','EDID']},{p:10,n:'2/ 3',r:['ZOOM','SCALING TYPE',' -MANUAL SIZE H>MANUAL SIZE H',' -MANUAL SIZE V>MANUAL SIZE V','POSITION H','POSITION V']}],
'vin.2':()=>[{p:11,n:'1/ 3',r:['INPUT STATUS','FLICKER FILTER','FLIP H','FLIP V','EDID','SHARED INPUT']},{p:10,n:'2/ 3',r:['ZOOM','SCALING TYPE',' -MANUAL SIZE H>MANUAL SIZE H',' -MANUAL SIZE V>MANUAL SIZE V','POSITION H','POSITION V']}],
vout:()=>[{p:[8,9,10],n:'1/ 1',r:['PROGRAM OUT','PREVIEW OUT','SCALING','USB OUT'].map((c,i)=>one(i+1,c))}],
'vout.1':()=>[{p:9,n:'2/ 2',r:COL6}],
'vout.2':()=>[{p:10,n:'1/ 2',r:['OUTPUT STATUS','OUTPUT ASSIGN','COLOR SPACE','DVI-D/HDMI SIGNAL']},{p:9,n:'2/ 2',r:COL6}],
'vout.3':()=>[{p:8,n:'1/ 1',r:['FORMAT','ZOOM','SIZE H','SIZE V','POSITION H','POSITION V']}],
'vout.4':()=>[{p:30,n:'1/ 1',r:['OUTPUT STATUS','','CONNECTION RESET']}],
time:()=>[{p:7,n:'1/ 1',r:['MIX/WIPE TIME','PinP TIME','KEY TIME']}],
key:()=>[{p:[14,16],n:'1/ 6',r:['KEY SOURCE','KEY TYPE','KEY LEVEL','KEY GAIN','MIX LEVEL']},{p:16,n:'4/ 6',r:['~CHROMA',...['COLOR','HUE WIDTH','HUE FINE','SATURATION WIDTH','SATURATION FINE'].map(n=>` ${n}>${n}`)]},{p:17,n:'5/ 6',r:['~CHROMA',' SAMPLING MARKER>SAMPLING MARKER','  -POSITION H>MARKER POSITION H','  -POSITION V>MARKER POSITION V','',' SAMPLING EXECUTE>SAMPLING EXECUTE']}],
vfx:g=>g('VFX TYPE')=='COLOR PASS'?[{p:18,n:'1/ 1',r:['VFX','VFX TYPE','CONTROL 1 TYPE>COLOR PASS: CONTROL 1 TYPE','~CONTROL 2 N/A                ---','MIX LEVEL>COLOR PASS: MIX LEVEL']}]:[],
ain:()=>[{p:[22,24],n:'1/ 1',r:['AUDIO IN 1','AUDIO IN 2','USB IN','HDMI IN 1','HDMI IN 2'].map((c,i)=>one(i+1,c))}],
aina:()=>[{p:[22,27],n:'1/ 7',r:['ANALOG GAIN','INPUT LEVEL','INPUT MUTE','PLUG-IN POWER','MONO','SOLO']},{p:[24,25,26],n:'2/ 7',r:['EFFECT PRESET','DELAY','REVERB SEND']}],
aout:()=>[{p:[23,29],n:'1/ 1',r:['OUTPUT ASSIGN','MASTER OUTPUT','AUX','USB OUT'].map((c,i)=>one(i+1,c))}],
'aout.o':()=>[{p:29,n:'1/ 1',r:['PHONES OUT','USB OUT','HDMI OUT PROGRAM','HDMI OUT PREVIEW']}],
'aout.m':()=>[{p:27,n:'1/ 5',r:['MASTER OUTPUT LEVEL','OUTPUT MUTE','OUTPUT DELAY','LIMITER',' -THRESHOLD>LIMIT THRESHOLD']},{p:26,n:'2/ 5',r:['REVERB',' -LEVEL>LEVEL',' -TYPE>TYPE',' -SIZE>SIZE']}],
'aout.x':()=>[{p:29,n:'1/ 1',r:['AUX LEVEL','AUX MUTE','AUX DELAY','LIMITER',' -THRESHOLD>LIMIT THRESHOLD','AUX SEND','AUX EFFECT']}],
follow:()=>[{p:28,n:'1/ 1',r:['HDMI IN 1','HDMI IN 2','','AUDIO IN 1','AUDIO IN 2','USB IN']}],
mem:()=>[{p:[31,32],n:'1/ 3',r:['LOAD','SAVE','INITIALIZE','NAME EDIT','START UP','MEMORY PROTECT','FADE TIME']}],
exp:(g,val)=>g('CTL/EXP TYPE')=='EXP'?[{p:34,n:'1/ 1',r:['CTL/EXP TYPE','','~EXP ASSIGN',' -CATEGORY>EXP CATEGORY',val('EXP'),'','EXP CALIBRATE']}]:g('CTL/EXP TYPE')=='OFF'?[{p:[32,34],n:'1/ 1',r:['CTL/EXP TYPE']}]:[{p:32,n:'1/ 1',r:['CTL/EXP TYPE',...['A','B'].flatMap(k=>[`~CTL ${k} ASSIGN`,` -CATEGORY>CTL ${k} CATEGORY`,val('CTL '+k)])]}],
cap:g=>[{p:21,n:'1/ 1',r:['CAPTURE SOURCE','CAPTURE EXECUTE','SHORTCUT (INPUT SW)','SAVE TO INTERNAL STORAGE',g('SAVE TO INTERNAL STORAGE')=='ENABLE'?'~(MAX 640x360 RESOLUTION)':'','','DELETE STILL IMAGE']}],
sys:()=>[{p:11,n:'1/ 5',r:['HDCP','FRAME RATE','INPUT 1 SW ASSIGN','INPUT 2 SW ASSIGN','~OUTPUT FADE ASSIGN',' -TURN LEFT>FADE TURN LEFT',' -TURN RIGHT>FADE TURN RIGHT']},{p:36,n:'2/ 5',r:['~AUDIO FX ASSIGN',' -CTR 1>AUDIO FX CTR 1',' -CTR 2>AUDIO FX CTR 2','','PANEL LOCK']},{p:37,n:'3/ 5',r:['PREVIEW LABEL','AUDIO LEVEL METER','','AUTO SWITCHING',' -TYPE>TYPE',' -TIME>TIME',' -SEQUENCE>SEQUENCE']},{p:36,n:'5/ 5',r:['AUTO INPUT DETECT','AUTO OFF','VIDEO FADER CALIBRATE','OUTPUT FADE CALIBRATE','FACTORY RESET','VERSION']}],
'sys.l':()=>[{p:36,n:'1/ 2',r:['ALL SW & VOLUME',' -INPUT 1 SW>INPUT 1 SW',' -INPUT 2 SW>INPUT 2 SW',' -VIDEO FADER>VIDEO FADER',' -OUTPUT FADE>OUTPUT FADE']}]
};
window.V02PIC=id=>pic[id]||pic[/^ain\.[ab]$/.test(id)?'aina':'-'];
}
