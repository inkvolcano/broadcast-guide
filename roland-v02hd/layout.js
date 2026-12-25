/* The menu pages of the V-02HD (first version) that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   A row is typed as it stands on the screen, 32 characters wide:  'label>Item'  puts the value of Item at the right;  '~text'  text only;  ''  empty row;  '!label>Item' = no value at the right.
   n = page number and count that the picture shows. A screen holds seven lines under the title. */
{
const one=(i,n,o=n)=>`!  ${i}:${n}>${o}`,COL6=['BRIGHTNESS','CONTRAST','SATURATION','RED','GREEN','BLUE'],nums=l=>l.map((c,i)=>one(i+1,c)),SIZE={p:10,n:'2/ 3',r:['ZOOM','SCALING TYPE',' -MANUAL SIZE H>MANUAL SIZE H',' -MANUAL SIZE V>MANUAL SIZE V','POSITION H','POSITION V']};
const pic={
main:()=>[{p:7,n:'1/ 2',r:nums(['VIDEO INPUT','VIDEO OUTPUT','TRANSITION TIME','MIX/WIPE','PinP','KEY','VFX'])}],
vin:()=>[{p:[9,10],n:'1/ 1',r:nums(['INPUT 1','INPUT 2'])}],
'vin.1':()=>[{p:9,n:'1/ 3',r:['INPUT STATUS','FLICKER FILTER','FLIP H','FLIP V','EDID']},SIZE],
'vin.2':()=>[{p:11,n:'1/ 3',r:['INPUT STATUS','FLICKER FILTER','FLIP H','FLIP V','EDID','SHARED INPUT']},SIZE],
vout:()=>[{p:[8,9,10],n:'1/ 1',r:nums(['PROGRAM OUT','PREVIEW OUT','SCALING'])}],
'vout.1':()=>[{p:9,n:'2/ 2',r:COL6}],
'vout.2':()=>[{p:10,n:'1/ 2',r:['OUTPUT STATUS','OUTPUT ASSIGN','COLOR SPACE','DVI-D/HDMI SIGNAL']},{p:9,n:'2/ 2',r:COL6}],
'vout.3':()=>[{p:8,n:'1/ 1',r:['FORMAT','ZOOM','SIZE H','SIZE V','POSITION H','POSITION V']}],
key:()=>[{p:[14,16],n:'1/ 4',r:['KEY SOURCE','KEY TYPE','KEY LEVEL','KEY GAIN','MIX LEVEL']},{p:16,n:'2/ 4',r:['~CHROMA',...['COLOR','HUE WIDTH','HUE FINE','SATURATION WIDTH','SATURATION FINE'].map(n=>` ${n}>${n}`)]},{p:17,n:'3/ 4',r:['~CHROMA',' SAMPLING MARKER>SAMPLING MARKER','  -POSITION H>MARKER POSITION H','  -POSITION V>MARKER POSITION V','',' SAMPLING EXECUTE>SAMPLING EXECUTE']}],
vfx:g=>g('VFX TYPE')=='PART MOSAIC'?[{p:18,n:'1/ 2',r:['VFX','VFX TYPE','CONTROL 1 POSITION H>PART MOSAIC: CONTROL 1 POSITION H','CONTROL 2 POSITION V>PART MOSAIC: CONTROL 2 POSITION V','MIX LEVEL>PART MOSAIC: MIX LEVEL']}]:[],
ain:()=>[{p:[22,23,24],n:'1/ 1',r:nums(['INPUT 1','INPUT 2','AUDIO IN'])}],
snd:()=>[{p:[22,23,24],n:'1/ 5',r:['INPUT LEVEL','INPUT MUTE','EFFECT PRESET','','DELAY']}],
aout:()=>[{p:[22,24],n:'1/ 4',r:['OUTPUT LEVEL','OUTPUT MUTE','','LIMITER',' -THRESHOLD>LIMIT THRESHOLD']}],
follow:()=>[{p:25,n:'1/ 1',r:['INPUT 1','INPUT 2','','AUDIO IN']}],
mem:()=>[{p:26,n:'1/ 1',r:['LOAD','SAVE','INITIALIZE','START UP','MEMORY PROTECT']}],
exp:()=>[{p:[27,28],n:'1/ 1',r:['CTL/EXP TYPE','','CTL A ASSIGN','CTL B ASSIGN','','EXP ASSIGN','EXP CALIBRATE']}],
cap:g=>[{p:21,n:'1/ 1',r:['CAPTURE SOURCE','CAPTURE EXECUTE','SHORTCUT (INPUT SW)','SAVE TO INTERNAL STORAGE',g('SAVE TO INTERNAL STORAGE')=='ENABLE'?'~(MAX 640x360 RESOLUTION)':'','','DELETE STILL IMAGE']}],
sys:()=>[{p:11,n:'1/ 4',r:['HDCP','FRAME RATE','INPUT 1 SW ASSIGN','INPUT 2 SW ASSIGN','~OUTPUT FADE ASSIGN',' -TURN LEFT>FADE TURN LEFT',' -TURN RIGHT>FADE TURN RIGHT']},{p:29,n:'2/ 4',r:['PANEL LOCK','LED ASSIGN','EFFECT TYPE SW ASSIGN','PREVIEW LABEL','AUDIO LEVEL METER']},{p:30,n:'3/ 4',r:['AUTO SWITCHING',' -TYPE>TYPE',' -TIME>TIME',' -SEQUENCE>SEQUENCE','','AUTO INPUT DETECT','AUTO OFF']},{p:29,n:'4/ 4',r:['TEST PATTERN','TEST TONE','VIDEO FADER CALIBRATE','FACTORY RESET','','','VERSION']}],
'sys.l':()=>[{p:29,n:'1/ 2',r:['ALL SW & VOLUME',' -INPUT 1 SW>INPUT 1 SW',' -INPUT 2 SW>INPUT 2 SW',' -VIDEO FADER>VIDEO FADER',' -OUTPUT FADE>OUTPUT FADE']}]
};
window.V02PIC=id=>pic[id]||pic[/^ain\./.test(id)?'snd':'-'];
}
