/* Roland VR-3 menus, from the Owner's Manual (menu list, pages 45 to 47; screens on pages 42 to 44). Used by the guide and by the practice panel.
   The menu list names every setting, but gives almost no choices, ranges or start values. Only what another page states or a picture shows is filled in.
   A line: name|choices (* = start value)|shown value without known choices|what|pages */
{
const OO='OFF*,ON',O_='OFF,ON',PS='ON: the unit picks the same channels as last time when you press the button.';
const T=`
@tr|TRANS~-ITION|VIDEO|45,22,24
TRANSITION TIME||0.5s|How long a mix or wipe takes, and how long an inset or key fades. 0 means no effect.|45,22,30,49
CH SCAN|${OO}||Switches channels 1 to 4 one after another by itself. Channels without a picture are skipped, and you cannot switch by hand.|45,24
SCAN TIME|sec||How long each picture stays, from 1 to 120 seconds.|45,24
@wipe|WIPE|VIDEO|45,22
DIRECTION|||The direction of the wipe.|45,22
SOFT EDGE|${O_}||Makes the edge of the wipe soft.|45,22
PATTERN|||The kind of wipe. There are eight. From the factory it is a vertical wipe.|45,22
@pinp|PinP|VIDEO|45,29,31
H.POSITION|||Moves the inset left or right. You can also drag it on the screen.|45,31
V.POSITION|||Moves the inset up or down. You can also drag it on the screen.|45,31
4:3 HV.SIZE|||Makes the inset larger or smaller in the shape 4:3.|45
H.SIZE|||Makes the inset wider or narrower. From the factory it is about one third of the picture.|45,29
V.SIZE|||Makes the inset higher or lower. From the factory it is about one third of the picture.|45,29
BORDER|||Width of the border around the inset.|45,29
BORDER COLOR||WHITE|Colour of the border. From the factory it is white.|45,29
SHADOW|||Width of the shadow behind the inset. From the factory there is none.|45,29
SHADOW COLOR|||Colour of the shadow.|45
TRIMMING|||Cuts off the edges of the inset.|45
PREVIOUS SELECT|${OO}||${PS}|45,30
@split|SPLIT|VIDEO|45,32,33
A-CENTER||center|Which part of picture A you see. Does nothing with a STRETCH pattern.|45,32
B-CENTER||center|Which part of picture B you see. Does nothing with a STRETCH pattern.|45,32
SOFT EDGE|${O_}||Makes the edge between the two pictures soft. Does nothing with a STRETCH pattern.|45,32
PATTERN|V. CENTER*,H. CENTER,V. STRETCH,H. STRETCH||V. puts the pictures next to each other, H. one above the other. CENTER cuts them off, STRETCH pulls them out of shape.|45,32
PREVIOUS SELECT|${OO}||${PS}|45,33
@key|KEY|VIDEO|45,34,36
CHROMA KEY COLOR|BLUE*,GREEN||The background colour that CHR KEY takes away.|45,36
CHROMA KEY EDGE|||How soft the edge of the chroma key is.|45
LUMI KEY COLOR|BLACK*,WHITE||The background colour that LUMI KEY takes away.|45,34
LUMI KEY EDGE|||How soft the edge of the luminance key is.|45
PREVIOUS SELECT|${OO}||${PS}|45,37
@a1|1-4|AUDIO|46,42
${[1,2,3,4].map(i=>`HIGH PASS  / IN ${i}|${OO}||Takes away low rumble on channel ${i}.|46,41,42`).join('\n')}
${[1,2,3,4].map(i=>`NOISE GATE / IN ${i}||0|Makes sound below a certain level softer on channel ${i}, such as hiss in the pauses.|46,41,42`).join('\n')}
@a5|5-8~INT MIC|AUDIO|46,41
${['IN 5/6','IN 7/8','INT MIC'].map(i=>`EQ Lo (dB) / ${i}|||Makes the low tones of ${i=='INT MIC'?'the built-in microphones':'channel '+i.slice(3)} louder or softer.|46,41\nEQ Hi (dB) / ${i}|||Makes the high tones of ${i=='INT MIC'?'the built-in microphones':'channel '+i.slice(3)} louder or softer.|46,41`).join('\n')}
HIGH PASS / INT MIC|${O_}||Takes away low rumble on the built-in microphones.|46,41
NOISE GATE / INT MIC|||Makes sound below a certain level softer on the built-in microphones.|46,41
@rev|REVERB|AUDIO|46,28
REVERB SW|${O_}||Switches the reverb on or off. When it is OFF, the REVERB knob does nothing.|46,28
REVERB TYPE|||The kind of reverb.|46
REVERB TIME|||How long the reverb goes on.|46
REVERB DAMP|||How the reverb dies away.|46
REVERB LEVEL|||How much reverb is mixed in. The REVERB knob also sets this.|46,28
@send|REVERB~SEND|AUDIO|46,28
${['IN1','IN2','IN3','IN4','IN5/6','IN7/8','INT MIC'].map(i=>`REVERB SEND / ${i}|||How much of ${i=='INT MIC'?'the built-in microphones':'channel '+i.slice(2)} goes to the reverb.|46,28`).join('\n')}
@mas|MASTER~-ING|AUDIO|46,41
MASTERING FX SW|${O_}||Switches the effects on the main sound on or off. The four lines below work only when this is ON.|46,41
NOISE SUPPRESSOR|||Silences the output while there is no sound coming in.|46,41
ENHANCER|||Adds overtones to give the sound more accent.|46,41
MASTER Lo|||Against distortion in the low tones, 220 Hz and lower.|46,41
MASTER Hi|||Against distortion in the high tones, 2 kHz and higher.|46,41
@pc|PC IN|SYSTEM|47,20
H.POSITION|||Moves the computer picture left or right. It goes back to 0 when you change the size.|47
V.POSITION|||Moves the computer picture up or down. It goes back to 0 when you change the size.|47
H.SIZE|||Makes the computer picture wider or narrower.|47
V.SIZE|||Makes the computer picture higher or lower.|47
CONTRAST|||Changes the contrast of the computer picture.|47
BRIGHTNESS|||Changes the brightness of the computer picture.|47
SHARPNESS|||Makes outlines in the computer picture sharper.|47
FLICK FILTER|||Makes flicker weaker. The change takes about a second.|47
COLOR|||Changes the colours of the computer picture.|47
INPUT RESOLUTION|||The format of the computer picture. AUTO finds it by itself. If that goes wrong, choose the format by hand.|47,20
CH4 INPUT SOURCE|||Fixes channel 4 to PC IN or VIDEO. Without this, PC IN goes first when both are connected.|47,14
@delay|AUDIO~DELAY|SYSTEM|47,40,41
ANALOG OUT DELAY|||Holds back the sound on AUDIO OUTPUT, so that it matches the picture.|47,41
USB OUT DELAY|||Holds back the sound on USB, so that it matches the picture.|47,40
@midi|MIDI|SYSTEM|47,48
@mem|MEMORY|SYSTEM|47,43
SAVE SETTING|mem||Saves all settings and the state of the buttons in memory 1 to 8.|47,43
LOAD SETTING|mem||Gets saved settings back from memory 1 to 8.|47,43
POWER ON LOAD|mem||The unit starts with this memory when you turn it on.|47,43
@setup|SETUP|SYSTEM|47,43
NTSC / PAL|NTSC*,PAL||The TV standard of all video connectors. The change works after you turn the unit off and on.|47,43
LCD BRIGHTNESS||HIGH|Brightness of the screen.|47,43
MENU DISPLAY LEVEL||10|Brightness of the menu.|47,43
BCKGND LEV - OVERLAY||7|Brightness of the four pictures behind the output picture in the overlay view.|47,41,43
USB VIDEO FILTER|${OO}||ON gives a better picture over USB. Choose OFF if you see stripes in fast movement.|47,40,43
AUTO OFF|OFF,ON*||ON: the unit turns itself off after 240 minutes without a press, picture or sound.|47,9
FACTORY RESET|x||Puts everything back to the factory settings. The eight memories are lost too.|47,43
VERSION||1.000|The version of the software in the unit. 1.000 is the number in the manual’s picture.|47,43`;
const pages={};let P;
for(const l of T.split('\n')){if(!l.trim())continue;if(l[0]=='@'){const [id,t,cat,p]=l.slice(1).split('|');P=pages[id]={id,l:t.replace('~','\n'),t:cat+': '+t.replace('~-','').replace('~',' '),cat,p:p.split(',').map(Number),pic:id=='a1'||id=='setup',items:[]};continue}
 const [n,c,v,w,p]=l.split('|');if(!w||!p)throw Error('line '+l);const it={n,w,p:p.split(',').map(Number),id:P.id+'/'+n,v};if(c=='x')it.x=1;else if(c=='mem'){it.o=['1','2','3','4','5','6','7','8'];it.d='1'}else if(c=='sec'){it.o=Array.from({length:120},(_,i)=>i+1+'sec')}else if(c){it.o=c.replace('*','').split(',');const d=c.split(',').find(s=>s.endsWith('*'));if(d)it.d=d.slice(0,-1)}P.items.push(it)}
const range=o=>!o.o?'':o.o.length>100?'1 to 120 seconds':o.o.join(', ');
window.VR3MENU={pages,range,CATS:['VIDEO','AUDIO','SYSTEM']};
}
