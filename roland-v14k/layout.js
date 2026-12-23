/* The menu pages of the V-1-4K that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   A row is typed as it stands on the screen, 32 characters wide:  'label>Item'  puts the value of Item at the right;  '~text'  text only;  ''  empty row;  '!label>Item' = no value at the right.
   n = page number and count that the picture shows; cut:1 = the picture stops there, so the lines after it are in the list. */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),num=(i,n)=>`! ${String(i).padStart(2)}:${n}>${n}`;
const CAT=['VIDEO ASSIGN','VIDEO INPUT','VIDEO OUTPUT','MIX/WIPE','PinP&KEY/SPLIT','DSK','ROI','AUDIO KNOB ASSIGN','AUDIO INPUT','AUDIO OUTPUT'],AI=['AUDIO IN','USB IN',...N(1,5,i=>'HDMI IN '+i)],SEND=['AUDIO IN','USB IN','',...AI.slice(2)];
const EQ=['Hi GAIN','Hi FREQUENCY','Hi-Mid GAIN','Hi-Mid FREQUENCY','Hi-Mid Q','Lo-Mid GAIN','Lo-Mid FREQUENCY','Lo-Mid Q','Lo GAIN','Lo FREQUENCY'].map(n=>` -${n}>${n}`);
const WIN=['POSITION H','POSITION V','SIZE','CROPPING H','CROPPING V'].map(n=>` ${n}>WINDOW: ${n}`),VIEW=['POSITION H','POSITION V','ZOOM'].map(n=>` ${n}>VIEW: ${n}`);
const roi=i=>['~ROI '+i,...['ZOOM','POSITION H','POSITION V'].map(n=>` -${n}>ROI ${i}: ${n}`)];
const pic={
main:()=>[{p:9,n:'1/ 2',cut:1,r:CAT.map((c,i)=>num(i+1,c))}],
assign:()=>[{p:[12,13],n:'1/ 1',r:[...N(1,8,i=>'INPUT '+i),'','HDMI OUT 3',' -FADE TIME>OUT 3 FADE TIME','HDMI OUT 4/USB OUT',' -FADE TIME>OUT 4 FADE TIME']}],
vin1:()=>[{p:[11,13],n:'1/ 1',r:['INPUT STATUS','','DYNAMIC RANGE','','EDID','','ZOOM','SCALING TYPE',' -MANUAL SIZE H>MANUAL SIZE H',' -MANUAL SIZE V>MANUAL SIZE V','POSITION H','POSITION V']}],
vinS:()=>[{p:14,n:'1/ 1',r:['STATUS','H PIXELS','V PIXELS','FRAME RATE','SCAN TYPE','COLOR SPACE','BIT DEPTH','DYNAMIC RANGE','COLOR GAMUT','HDCP']}],
vout1:()=>[{p:14,n:'1/ 1',r:['OUTPUT STATUS']}],
vout3:()=>[{p:12,n:'1/ 1',r:['OUTPUT STATUS','','COLOR GAMUT','DYNAMIC RANGE','','1080p DOWN CONVERT']}],
mix:()=>[{p:17,n:'1/ 1',r:['!MIX>MIX','!WIPE>WIPE']}],
'mix.wipe':()=>[{p:17,n:'1/ 1',r:['WIPE TYPE','WIPE TIME','','WIPE DIRECTION']}],
'pip.p':g=>g('TYPE')=='PinP'?[{p:25,n:'1/ 2',r:['TYPE','','~WINDOW',...WIN]},{p:25,n:'2/ 2',r:['~WINDOW',' BORDER COLOR>WINDOW: BORDER COLOR','  -EDIT>WINDOW: EDIT',' BORDER WIDTH>WINDOW: BORDER WIDTH','','~VIEW',...VIEW]}]:[{p:25,n:'1/ 2',cut:1,r:['TYPE','','~WINDOW',...WIN]}],
'pip.s':()=>[{p:23,n:'1/ 1',r:['SPLIT TYPE','','PGM/A-CENTER','PST/B-CENTER','CENTER POSITION','','BORDER COLOR',' -EDIT>EDIT','BORDER WIDTH']}],
dsk:g=>g('Fill')?[{p:26,n:'1/ 1',r:['~DSK MODE         Roland FILL+KEY','~DSK SOURCE               HDMI 5','','MIX LEVEL','','~Roland FILL+KEY MODE IS ENABLED.']}]:[{p:26,n:'1/ 1',r:['DSK SOURCE','TIME','','DSK TYPE','DSK LEVEL','DSK GAIN','MIX LEVEL']}],
roi:()=>[{p:22,n:'1/ 2',r:['MODE','',...roi(1),'',...roi(2)]}],
knob:()=>[{p:28,n:'1/ 1',r:['~AUDIO INPUT',' -INPUT KNOB AUDIO IN>INPUT KNOB AUDIO IN','','~AUDIO OUTPUT',' -OUTPUT KNOB USB OUT>OUTPUT KNOB USB OUT',' -OUTPUT KNOB MAIN>OUTPUT KNOB MAIN']}],
ain:()=>[{p:9,n:'1/ 1',r:AI.map((c,i)=>num(i+1,c))}],
ain1:()=>[{p:[28,29,30],n:'1/ 4',r:['DIGITAL GAIN','INPUT LEVEL','INPUT MUTE','MONO','SOLO','DELAY']},{p:29,n:'3/ 4',cut:1,r:['HIGH PASS FILTER',' -FREQUENCY>FREQUENCY','','NOISE GATE',' -THRESHOLD>GATE THRESHOLD',' -RELEASE>GATE RELEASE','','COMPRESSOR',' -THRESHOLD>THRESHOLD',' -RATIO>RATIO',' -ATTACK>ATTACK',' -RELEASE>COMP RELEASE',' -MAKEUP GAIN>MAKEUP GAIN']}],
'aout.x':()=>[{p:33,n:'1/ 1',r:['AUDIO OUT','PHONES OUT/MONITOR','USB OUT',...N(1,5,i=>'HDMI OUT '+i)]}],
'aout.m':()=>[{p:[30,32],n:'1/ 5',r:['LEVEL','MUTE','SOLO','DELAY']},{p:30,n:'2/ 5',r:['EQUALIZER',...EQ]}],
aux:g=>[{p:34,n:'1/ 5',r:['LEVEL','MUTE','SOLO','DELAY',`AUX ${g('Aux')} SEND LEVEL`,`AUX ${g('Aux')} SEND POINT`]}],
send:()=>[{p:34,n:'1/ 1',r:SEND}],
follow:()=>[{p:31,n:'1/ 1',r:['ALL AUDIO FOLLOW','',...N(1,5,i=>'HDMI IN '+i),'','AUDIO IN','USB IN','','DSK FOLLOW']}],
auto:()=>[{p:32,n:'1/ 2',r:['AUDIO AUTO MIXING',...AI.slice(0,2).flatMap(a=>[` -${a}>${a}`,`  -WEIGHT>${a}: WEIGHT`])]},{p:32,n:'2/ 2',r:AI.slice(2).flatMap(a=>[` -${a}>${a}`,`  -WEIGHT>${a}: WEIGHT`])}],
still:()=>[{p:[19,21],n:'1/ 1',r:['LOAD FROM STORAGE','','CAPTURE SAVE','','DELETE STILL IMAGE']}],
mem:()=>[{p:[38,39],n:'1/ 3',r:['LOAD','SAVE','INITIALIZE','NAME EDIT','','START UP',' -PRIORITY>PRIORITY','MEMORY PROTECT','','LOAD FROM STORAGE','SAVE TO STORAGE']}],
pads:()=>[{p:36,n:'1/ 4',r:['~BANK A',...N(1,8,i=>`PAD A-${i}`)]}],
pad:()=>[{p:36,n:'1/ 1',r:['CATEGORY','FUNCTION','VALUE','','COPY','SWAP']}],
fill:()=>[{p:27,n:'1/ 1',r:['MODE']}],
scan:()=>[{p:18,n:'1/ 1',r:['AUTO SWITCHING','','SCAN SEQUENCE','SCAN TRANSITION TIME','',...N(1,8,i=>`INPUT ${i} TIME`)]}],
'net.st':()=>[{p:46,n:'1/ 1',r:['STATUS:>STATUS','IP ADDRESS:>IP ADDRESS','SUBNET MASK:>SUBNET MASK','DEFAULT GATEWAY:>DEFAULT GATEWAY','MAC ADDRESS:>MAC ADDRESS']}],
cam:()=>[{p:[44,45],n:'1/ 2',r:['CAMERA ID','PROTOCOL','IP ADDRESS','PORT','LOGIN NAME','PASSWORD','','CAMERA PRESET RECALL',' -ALL CAMERAS RECALL>ALL CAMERAS RECALL','CAMERA PRESET STORE']},{p:44,n:'2/ 2',r:['PAN','TILT','SPEED','ZOOM','FOCUS','AUTO FOCUS','AUTO EXPOSURE','TALLY CH']}],
usb:()=>[{p:10,n:'1/ 1',r:['RESTORE ALL SETTINGS','BACKUP ALL SETTINGS','','','FORMAT']}],
sys:()=>[{p:[14,15,17],n:'1/ 4',r:['HDCP','SYSTEM FORMAT','','PANEL OPERATION','CUT SW ASSIGN','AUTO SW ASSIGN','','AUDIO KNOB MODE','PANEL LOCK']},{p:47,n:'4/ 4',r:['TEST PATTERN','','~TEST TONE',...['LEVEL','FREQUENCY L','FREQUENCY R'].map(n=>` -${n}>TEST TONE: ${n}`),'','VIDEO FADER CALIBRATE','','FACTORY RESET','VERSION']}],
'sys.f':()=>[{p:11,n:'1/ 1',r:['SYSTEM FORMAT','FRAME RATE','','COLOR GAMUT','DYNAMIC RANGE']}],
'sys.l':()=>[{p:47,n:'1/ 5',r:['ALL','','PGM/A ALL',...N(1,8,i=>` -PGM/A ${i} BUTTON>PGM/A ${i} BUTTON`)]}]
};
window.V14PIC=id=>pic[id]||pic[/^vin\.\d$/.test(id)?'vin1':/^vin\.\d\.s/.test(id)?'vinS':/^vout\.[125]$/.test(id)?'vout1':/^vout\.[34]$/.test(id)?'vout3':/^ain\./.test(id)?'ain1':/^aout\.[12]$/.test(id)?'aux':/^aout\.[12][sp]$/.test(id)?'send':/^pads\./.test(id)?'pad':'-'];
}
