/* Roland VR-50HD (first version) menu, from its Reference Manual (menu list, pages 3 to 12; page + 100 here) and the pictures in its Owner's Manual (pages 13 to 41).
   Used by the guide and by the practice panel.
   A page: id|title|page that opens it|manual page. Then its lines:
     kind x y [w]|Name|values|what|page|only when Item=a,b
   kind: f value box  k value box with a knob  g row of buttons with a heading  h the same without a heading  s heading with an ON/OFF switch  e Edit
         b wide button  q square button  - in the list only: the manual does not picture it
     and without a setting: l text  v upright line  m sound meter  t arrow head  > next page  < page before
   x and y are measured in the pictures of the manual (800 dots wide). A capital N before the page number: the manual does not picture the page at all.
   values: a,b*,c (* = default)   r:min:default:max:step:unit   db:default (from -INF to +6.0 dB)   x (does something)   >page (opens a page)   i:text (only shows something) */
{
const OO='OFF*,ON',ON='OFF,ON*',BUS='MAIN*,AUX',BUX='MAIN,AUX*',CH=['1','2','3','4','5/6','7/8','9/10','11/12'];
const eq=(p,w,pre='')=>[['High',89,'high tones'],['Mid',161,'middle tones'],['Low',233,'low tones']].map(([n,y,s])=>`k ${w} ${y}|${pre}${n}|r:-15:0:15:1:dB|Makes the ${s} louder or softer.|${p}`).join('\n');
const eqe=(p,id,pre='')=>`=${id}|${pre}High
-|${pre}High Frequency|r:700:8000:11000:10:Hz|Which high tones.|${p}
=${id}|${pre}Mid
-|${pre}Mid Frequency|r:20:2500:10000:10:Hz|Which middle tones.|${p}
-|${pre}Mid Q|r:.5:1:16:.1:|How wide the changed part is. A higher number makes it narrower.|${p}
=${id}|${pre}Low
-|${pre}Low Frequency|r:55:110:800:5:Hz|Which low tones.|${p}`;
const chan=i=>{const s=i>3,n=CH[i],id='ch'+(i+1),v=i-3,p=s?104:103,o=s?30:29,X=s?424:424;return `
@${id}|Audio Ch.${n}|main|${o},${p}
m 16 64
${s?`g 128 48|Input|LINE*,VIDEO|Chooses what this channel hears: the LINE ${v} jacks, or the sound that comes in with SDI IN ${v} or HDMI IN ${v}.|104,18
f 17 145|Follow|${OO}|Audio Follow: the sound is only heard while the picture of input ${v} is on the output.|104,32`:`k 129 65|Gain|r:0:0:72:.1:dB|Sensitivity of AUDIO IN ${n}. The same as the GAIN knob.|103,29
f 305 65|HPF|${OO}|Takes away low rumble, below 75 Hz.|103,29
f 17 145|+48V|${OO}|Phantom power for a condenser microphone on the XLR part of AUDIO IN ${n}.|103,18`}
k 129 145|Level|db:-INF|Volume of the channel in the MAIN mix. The same as its fader.|${p},${o}
f 305 145|Delay|r:0:0:500:.1:ms|Holds the sound back, to match the picture.|${p},32
f 17 225|Solo|${OO}|You hear only the channels with Solo ON in the headphones.|${p},${o}
k 129 225|AUX Send|db:-INF|How much of this channel goes to the AUX mix.|${p},${o}
f 305 225|AUX Delay|r:0:0:500:.1:ms|Holds the sound for the AUX mix back, to match the picture.|${p},32
f 17 305|Mute|${OO}|Silences the channel.|${p},${o}
k 129 305|Reverb Send|r:0:0:127:1:|How much of this channel goes to the reverb.|${p},33
${s?`f 305 305|Mono|${OO}|Sends the left sound to both sides. The right sound is then not heard.|104,30`:`f 305 305|Pan|pan|Places the sound left or right.|103,29`}
v 424 48 284
s 432 48|Equalizer|${OO}|Turns the three-band equalizer of the channel on.|${p},${o}
${eq(`${p},${o}`,433)}
e 432 304|Edit Equalizer|>${id}e|Opens all settings of the equalizer.|${o}
${s?'':`v 616 48 140
s 624 48|Gate|${OO}|Takes away sound that is softer than the threshold, such as hiss in the pauses.|103,29
k 625 89|Gate Threshold|r:-50:-48:0:1:dB|Sound below this level is taken away.|103,29
e 624 160|Edit Gate|>${id}g|Opens all settings of the gate.|29
v 616 224 140
s 624 224|Compressor|${OO}|Makes loud parts softer, so that loud and soft lie closer together.|103,29
k 625 265|Comp Threshold|r:-50:-16:0:1:dB|Sound above this level is made softer.|103,29
e 624 336|Edit Compressor|>${id}c|Opens all settings of the compressor.|29
@${id}g|Audio Ch.${n}: Gate|${id}|N103
=${id}|Gate Threshold
-|Release|r:30:500:5000:10:ms|How long it takes until the sound is fully gone.|103
@${id}c|Audio Ch.${n}: Compressor|${id}|N103
=${id}|Comp Threshold
-|Ratio|1.0:1,INF:1*|How strongly the loud parts are made softer. The manual gives only the lowest and the highest value.|103
-|Attack|r:.2:50:100:.1:ms|How quickly it starts.|103
-|Release|r:30:500:5000:10:ms|How long it goes on after the sound drops below the threshold.|103
`}
@${id}e|Audio Ch.${n}: Equalizer|${id}|N${p}
${eqe(p,id)}`};
const N6=['Brightness','Contrast','Saturation','Red','Green','Blue'],T6=['the picture brighter or darker','the contrast stronger or weaker','the colours stronger or weaker','red stronger or weaker','green stronger or weaker','blue stronger or weaker'];
const TYPES='Full*,Letterbox,Crop,Dot by Dot,Manual';
const vin=i=>`
@vin${i}|Video Input ${i}|main|N106
-|Type|${TYPES}|Full fills the screen and changes the shape. Letterbox shows the whole picture in its own shape. Crop fills the screen in its own shape. Dot by Dot does not scale. Manual uses Size H and Size V.|106
-|Size H|r:-1920:0:1920:1:|Makes the picture wider or narrower.|106|Type=Manual
-|Size V|r:-1080:0:1080:1:|Makes the picture higher or lower.|106|Type=Manual
-|Zoom|r:10:100:1000:1:%|Makes the whole picture larger or smaller.|106
-|Position H|r:-1920:0:1920:1:|Moves the picture left or right.|106
-|Position V|r:-1080:0:1080:1:|Moves the picture up or down.|106
${N6.map((n,j)=>`-|${n}|r:-64:0:63:1:|Makes ${T6[j]}.|106`).join('\n')}
-|Color Space|AUTO*,RGB 0-255,RGB 16-235,YCC SD,YCC HD|How the colours are coded. For HDMI and RGB/COMPONENT.|106|@src=HDMI,RGB/Component
-|Flicker Filter|${ON}|Makes a flickering picture calmer. For HDMI and RGB/COMPONENT.|106|@src=HDMI,RGB/Component
${i<3?`-|Auto Sampling Execute|x|Looks for the best position of the picture. For RGB/COMPONENT.|106|@src=RGB/Component
-|Sampling Position H|r:-1920:0:1920:1:|Moves the start of the picture left or right.|106|@src=RGB/Component
-|Sampling Position V|r:-1200:0:1200:1:|Moves the start of the picture up or down.|106|@src=RGB/Component
-|Phase|r:-128:0:127:1:|Fine setting for an analog picture.|106|@src=RGB/Component
-|Frequency|r:-128:0:127:1:|Fine setting for an analog picture.|106|@src=RGB/Component`:''}`;
const border=`-|Border Red|r:0:128:255:1:|Amount of red in the border.|109
-|Border Green|r:0:128:255:1:|Amount of green in the border.|109
-|Border Blue|r:0:128:255:1:|Amount of blue in the border.|109
-|Border Width|r:0:5:63:1:|How wide the border is.|109`;
const pinp=`-|PinP|${ON}|Turns the inset of this layer on.|109
-|Size|r:10:25:100:1:%|How large the inset is.|109,27
-|Position H|r:-100:-30:100:1:%|Moves the inset left or right.|109,27
-|Position V|r:-100:-25:100:1:%|Moves the inset up or down.|109,27
-|Cropping|Original*,4:3,16:9,Manual|The shape of the inset. Manual uses Manual H and Manual V.|109
-|Manual H|r:-2000:0:2000:1:|Makes the inset wider or narrower.|109|Cropping=Manual
-|Manual V|r:-2000:0:2000:1:|Makes the inset higher or lower.|109|Cropping=Manual
-|View Zoom|r:100:100:1000:1:%|Enlarges the picture inside the inset.|109
-|View Position H|r:-1920:0:1920:1:|Moves the picture inside the inset left or right.|109
-|View Position V|r:-1080:0:1080:1:|Moves the picture inside the inset up or down.|109
${border}`;
const key=`-|KEY|${ON}|Turns the key of this layer on.|109
-|Type|Lumi White,Lumi Black,Chroma Blue*,Chroma Green|Which part becomes see-through: white, black, blue or green.|109,27
-|Level|r:0:32:255:1:|How much becomes see-through. The same as the KEY LEVEL knob.|110,28
-|Gain|r:0:0:255:1:|How soft the edge is.|110,28
-|Hue Width|r:-128:0:127:1:|How many neighbouring colours become see-through.|110,28|Type=Chroma Blue,Chroma Green
-|Hue Fine|r:-128:0:127:1:|Moves the middle of these colours.|110,28|Type=Chroma Blue,Chroma Green
-|Saturation Width|r:-128:0:127:1:|From how pale to how strong the colour may be.|110,28|Type=Chroma Blue,Chroma Green
-|Saturation Fine|r:0:0:255:1:|Moves the middle of that range.|110,28|Type=Chroma Blue,Chroma Green`;
const S8='SDI 1,SDI 2,SDI 3,SDI 4,ANALOG/HDMI 1,ANALOG/HDMI 2,HDMI 3*,HDMI 4',AN='HDMI*,Composite,RGB/Component';
const psrc=(id,t,b)=>`
@${id}|${t} Source|comp|26,109
g 96 88|Source|${S8}|The picture for this layer.|109,26
t 417 190 up
h 225 209|Analog 1|${AN}|Which connector 1 is used when ANALOG/HDMI 1 is chosen. PinP and PinP/KEY share this choice.|26
t 487 190 up
h 473 209|Analog 2|${AN}|Which connector 2 is used when ANALOG/HDMI 2 is chosen. PinP and PinP/KEY share this choice.|26
b 689 305|Edit|>@vin|Opens the settings of the chosen input. They are the same as on the Video Input page.|109`;
const T=`
@main|Menu|main|13
${CH.map((_,i)=>chan(i)).join('')}
@out|Audio Output|main|30,104
l 34 60|MAIN
v 23 48 88
m 31 72 2
k 104 74|MAIN Level|db:-INF|Volume of the main output. The same as the MAIN fader.|104,30
l 34 204|AUX
v 23 192 88
m 31 216 2
k 104 218|AUX Level|db:-INF|Volume of the AUX mix.|104,30
l 346 44|Output Bus
v 335 32 320
g 343 56|AUDIO MAIN|${BUS}|Which mix goes to the AUDIO OUT MAIN connectors.|104,30
g 495 56|AUDIO AUX|${BUX}|Which mix goes to the AUDIO OUT AUX jacks.|104,30
g 647 56|PHONES|${BUS}|Which mix goes to the headphones.|104,30
g 343 160|SDI PGM|${BUS}|Which mix goes with the picture of SDI OUT PGM.|104,30
g 495 160|SDI AUX|${BUX}|Which mix goes with the picture of SDI OUT AUX.|104,30
g 343 264|HDMI PGM|${BUS}|Which mix goes with the picture of HDMI OUT PGM.|104,30
g 495 264|HDMI AUX|${BUX}|Which mix goes with the picture of HDMI OUT AUX.|104,30
@rev|Reverb/Mastering|main|33,105
v 24 48 272
s 32 48|Reverb|${OO}|Adds the sound of a room.|105,33
k 33 89|Level|r:0:0:127:1:|How much reverb you hear. The same as the REVERB knob.|105,33
k 33 161|Time|r:.1:1:5:.1:s|How long the reverb lasts.|105,33
g 32 232|Type|Room*,Hall|The kind of room.|105,33
v 264 48 284
s 272 48|Equalizer|${OO}|Turns the equalizer of the final sound on.|105,33
${eq('105,33',273,'EQ ')}
e 272 304|Edit Equalizer|>reve|Opens all settings of the equalizer.|33
v 448 48 248
s 456 48|Mastering|${OO}|Evens out loud and soft parts and the tone of the final sound.|105,33
k 457 89|Mastering High|r:0:0:127:1:|Reduces distortion in the high tones.|105,33
k 457 161|Mastering Mid|r:0:0:127:1:|Reduces distortion in the middle tones.|105,33
k 457 233|Mastering Low|r:0:0:127:1:|Reduces distortion in the low tones.|105,33
k 625 89|NS|r:0:0:127:1:|Noise suppressor: how strongly it works.|105,33
k 625 161|Enhancer|r:0:0:127:1:|How strongly the enhancer works.|105,33
@reve|Reverb/Mastering: Equalizer|rev|N105
${eqe(105,'rev','EQ ')}
${[1,2,3,4].map(vin).join('')}
@vst|Video Input Still|main|35,107
f 65 73|Still|>stsel|The still picture for the STILL button and for STILL KEY.|107,35
f 65 145|Position H|r:-1920:0:1920:1:|Moves the still picture left or right.|107
f 169 145|Position V|r:-1080:0:1080:1:|Moves the still picture up or down.|107
v 456 48 160
l 467 61|Color Correction
${N6.map((n,j)=>`f ${465+104*(j%3)} ${j>2?145:73}|${n}|r:-64:0:63:1:|Makes ${T6[j]}.|107`).join('\n')}
@vout|Video Output|main|22,38,107
> 745 329
f 33 65|Format|>vfmt|The picture format of the outputs.|107,22
l 37 148|Scaling
f 33 161|Zoom|r:10:100:1000:1:%|Makes the output picture larger or smaller.|107
f 161 161|Size H|r:-2000:0:2000:1:|Makes the output picture wider or narrower.|107
f 265 161|Size V|r:-2000:0:2000:1:|Makes the output picture higher or lower.|107
f 33 257|Position H|r:-1920:0:1920:1:|Moves the output picture left or right.|107
f 137 257|Position V|r:-1080:0:1080:1:|Moves the output picture up or down.|107
v 408 40 168
l 420 53|Color Correction
${[3,4,5,0,1,2].map((j,i)=>`f ${417+104*(i%3)} ${i>2?145:65}|${N6[j]}|r:-128:0:127:1:|Makes ${T6[j]}.${j>2?' It has no effect on SDI OUT.':''}|107${j>2?',22':''}`).join('\n')}
g 416 232|AUX Bus Source|Input 1,Input 2,Input 3,Input 4,Mixer Output*|The picture on the AUX bus: one of the inputs, or the switched picture without the insets.|107,38,10
@vfmt|Video Format|vout|22,107
H 160 128|Format|480i 4:3,480i 16:9,480p 4:3,480p 16:9,720p,1080i*,1080p,1024x768,1280x720,1280x800,1280x1024,1400x1050,1920x1080|The format of the outputs. The six computer formats do not come out of SDI OUT. At a frame rate of 50 Hz, 480i and 480p become 576i and 576p.|107,22
@vout2|Video Output|vout|37,107
< 5 329
> 745 329
l 35 53|Output Bus
v 40 72 216
l 51 85|SDI
g 48 96|SDI PGM|PGM*,PVW,AUX|What comes out of SDI OUT PGM.|107,37
g 48 200|SDI AUX|PGM,PVW*,AUX|What comes out of SDI OUT AUX.|107,37
v 280 72 216
l 291 85|HDMI
g 288 96|HDMI PGM|PGM*,PVW,AUX|What comes out of HDMI OUT PGM.|107,37
g 288 200|HDMI AUX|PGM,PVW*,AUX|What comes out of HDMI OUT AUX.|107,37
v 520 72 216
l 531 85|RGB/COMPONENT
g 528 96|RGB PGM|PGM*,AUX|What comes out of RGB/COMPONENT OUT PGM.|107,37
g 528 200|RGB AUX|PGM,AUX*|What comes out of RGB/COMPONENT OUT AUX.|107,37
@vout3|Video Output|vout2|N108
-|Cropping|${OO}|Turns the cropping of the output picture on.|108
-|Crop Size H|r:0:128:1920:1:|Width.|108|Cropping=ON
-|Crop Size V|r:0:64:1080:1:|Height.|108|Cropping=ON
-|Orientation|i:five drawings|Sets the direction of the cropping. The manual shows five drawings to choose from, without names.|108
-|3G-SDI Mapping|Level A,Level B*|How a 3G-SDI signal is built up at the output.|108
${['PGM','AUX','MULTI-VIEW'].map(n=>`-|Signal Type HDMI ${n}|HDMI*,DVI-D|The kind of signal on HDMI OUT ${n}.|108,42\n-|Color Space HDMI ${n}|RGB 0-255*,RGB 16:235,YCC 4:4:4,YCC 4:2:2|How the colours are coded on HDMI OUT ${n}.|108`).join('\n')}
@assign|Input Assign|main|16,108
h 60 20|Video Input 1|SDI*,HDMI,Composite,RGB/Component|Which connector input 1 uses: SDI IN 1, HDMI IN 1, COMPOSITE IN 1 or RGB/COMPONENT IN 1.|108,16
h 460 20|Video Input 2|SDI*,HDMI,Composite,RGB/Component|Which connector input 2 uses.|108,16
h 132 259|Video Input 3|SDI*,HDMI|Which connector input 3 uses: SDI IN 3 or HDMI IN 3.|108,16
h 532 259|Video Input 4|SDI*,HDMI|Which connector input 4 uses.|108,16
@tr|Transition Setup|main|N108,24
-|Time|r:0:1:4:.1:s|How long a mix or wipe takes. The same as the TIME knob.|108,24
-|Wipe Pattern|i:nine drawings|The shape of the wipe. The manual shows nine drawings, without names.|108,24,44
-|Direction|Normal*,Reverse,N/R|Which way the wipe moves. The manual does not explain N/R.|108
-|Border Red|r:0:128:255:1:|Amount of red in the edge of the wipe.|108,24
-|Border Green|r:0:128:255:1:|Amount of green in the edge.|108
-|Border Blue|r:0:128:255:1:|Amount of blue in the edge.|108
-|Border Width|r:0:0:63:1:|How wide the edge is.|108
@comp||main|26,109
G 32 322|Preview|PinP*,PinP KEY*,STILL KEY*|Which layers you see on this page and on the preview (PVW).|109,26
g 288 322|Edit|PinP*,PinP KEY,STILL KEY|The layer that you want to change.|109,26
q 529 346|Source|>@csrc|Opens the source page of the chosen layer.|109,26
q 601 346|Detail|>@cdet|Opens the detailed settings of the chosen layer.|109,26
q 705 346|Layer|>layer|Opens the order of the layers.|109,26
${psrc('psrc','PinP')}
${psrc('ksrc','PinP KEY')}
@pdet|PinP|comp|N109
${pinp}
@kdet|PinP/KEY: PinP|comp|N109
${pinp}
@kdet2|PinP/KEY: KEY|kdet|N109,110,28
${key}
@sdet|STILL KEY|comp|N109,110,28
${key}
@layer|Composition Layer|comp|N110
-|PinP|Bottom*,Middle,Top|Touch the layer that must be in front: it becomes Top. Touch it again to swap the other two.|110
-|PinP/KEY|Bottom,Middle*,Top|Touch the layer that must be in front: it becomes Top. Touch it again to swap the other two.|110
-|STILL KEY|Bottom,Middle,Top*|Touch the layer that must be in front: it becomes Top. Touch it again to swap the other two.|110
@usb|USB Streaming|main|21,111
l 58 61|Audio
v 47 48 192
m 55 72 2
k 128 74|Level|usb|Volume of the sound that goes to the computer. The same as the USB AUDIO LEVEL knob.|111,21
g 55 152|Audio Bus|${BUS}|Which mix goes to the computer.|111,21
f 208 177|Delay|r:0:0:500:.1:ms|Holds the sound for the computer back, to match the picture.|111,21
l 394 61|Video
v 383 48 216
g 391 72|Resolution|480p*,720p,1080p|Picture size for the computer.|111,21
g 391 176|Frame Rate|59.94Hz*,29.97Hz|Pictures per second for the computer. At a system frame rate of 50 Hz the unit works with 50 and 25.|111,21,44
g 559 176|Video Bus|PGM*,AUX|Which picture goes to the computer.|111,21
f 48 305|Connection|i:NC|Shows USB 2.0 or USB 3.0. The picture in the manual shows NC.|111,21
f 152 305|Dropped Frames|i:0|Normally 0. If it rises, choose a lower Resolution or Frame Rate.|111,21
b 264 305|Reset|x|Breaks the USB connection and makes it again.|111,21
@mem|Memory|main|39,111
f 49 97|Recall|x|Touch it so that it turns green, then touch a memory number to call it up.|111,39
f 49 177|Store|x|Touch it so that it turns red, then touch a memory number to save.|111,39
t 168 169 right
M 192 72|Memory No.|i:|Eight memories. A number in black has never been used.|111,39
f 49 289|Auto Store|${OO}|ON saves the state in memory 1 by itself when you close the menu or change the page. The unit starts with memory 1.|111,39,13
l 323 277|USB Memory
b 321 289|Load|>fload|Loads settings from a file on the USB flash drive.|111,40
b 425 289|Save|>fsave|Writes the settings over a file on the USB flash drive.|111,40
b 529 289|Save As|>fnew|Saves the eight memories and the system settings in a new file.|111,40
b 633 289|Format|x|Erases the USB flash drive and prepares it for this unit.|111,34
@fload|File Select|mem|40
@fsave|File Select|mem|40
@fnew|Save As|mem|40
@still|Still Load/Delete|main|35,111
B 208 80|Box|i:|Four places for a still picture. Touch the one that you want to use.|35
b 449 256|Load|>fstill|Shows the still pictures on the USB flash drive.|111,35
b 577 256|Delete|x|Takes the chosen still picture out of the unit.|111
@fstill|File Select|still|35
@stsel|Still Select|vst|35
@stlogo|Still Select|sys2|36
@stcap|Still Select|sys2|38
@sys|System|main|23,112
> 745 329
f 97 97|HDCP|${OO}|Lets copy-protected pictures in, for instance from a Blu-ray player. Only the HDMI outputs then give a picture and sound.|112,23
g 400 72|NTSC Setup|0IRE*,7.5IRE|Black level of NTSC video.|112
g 560 72|Frame Rate|59.94Hz*,50Hz|The frame rate of the unit. Pictures must come in with the same frame rate.|112,22,41
f 97 241|Field Sync|${ON}|A better picture, but more delay between input and output.|112
g 224 216|Reference|Internal*,SDI 1|The clock: from the unit itself, or from the signal on SDI IN 1.|112
t 380 269 right
f 401 241|Line Adj.|r:-1080:0:1080:1:|Fine setting of the clock from SDI IN 1.|112|Reference=SDI 1
f 513 241|Clock Adj.|r:-1920:0:1920:1:|Fine setting of the clock from SDI IN 1.|112|Reference=SDI 1
@sys2|System|sys|36,38,112
< 5 329
> 745 329
l 99 61|Freeze / User Logo
g 96 72|Mode|Freeze*,User Logo|What the FREEZE/USER LOGO button does: hold the picture, or show a still picture.|112,36
t 248 133 right
f 265 97|Still Logo|>stlogo|The still picture for the FREEZE/USER LOGO button.|112,36
l 427 61|Output Fade
g 424 72|Color|Black*,White|The colour that OUTPUT FADE goes to.|112,25
l 99 229|Output Capture
f 97 241|Still Capture|>stcap|The place where the still picture is kept.|112,38
t 208 276 right
b 225 241|Execute|x|Makes a still picture of the output.|112,38
l 403 229|MIDI
f 401 241|Status|Native,V-LINK,MVC|How the unit talks over MIDI: standard MIDI, V-LINK or MIDI Visual Control. It is always Native after switching on.|112,113
f 513 241|Channel|r:1:1:16:1:|MIDI channel for standard MIDI.|112
f 625 241|OUT/THRU|OUT*,THRU|What the MIDI OUT/THRU connector does.|112
@sys3|System|sys2|41,112
< 5 329
g 96 72|Test Pattern|OFF*,75% Color Bar,100% Color Bar,Ramp,Step,Hatch,Frame|Puts a test picture on the outputs. It is not kept in a memory.|112
f 657 97|Test Tone|${OO}|Puts a test tone on the outputs. It is not kept in a memory.|112
l 99 229|Touch Panel
f 97 241|Beep|${OO}|Gives a beep when you touch the screen.|112
b 209 241|Label|>label|Change the names on the screen.|112,37
f 545 241|Version|i:|Shows the version of the system program. Touch it to see the build number.|112
b 657 241|Factory Reset|x|Puts everything back to the factory settings. All data in the unit is lost.|112,41
@label|Label|sys3|37
@lname|Label|label|37`;
const pages={};let P;
const parse=v=>{if(v=='x')return {t:'exec'};if(v=='pan')return {t:'pan',d:0};if(v=='usb')return {t:'num',min:-80.1,d:-80.1,max:12,step:.1,u:'dB'};if(v[0]=='>')return {t:'go',to:v.slice(1)};let m;if(m=/^i:(.*)$/.exec(v))return {t:'info',v:m[1]};if(/^db:/.test(v))return {t:'db',d:-80.1};if(m=/^r:([^:]*):([^:]*):([^:]*):([^:]*):(.*)$/.exec(v))return {t:'num',min:+m[1],d:+m[2],max:+m[3],step:+m[4],u:m[5]};
 const o=v.split(',').map(x=>x.trim()),d=o.filter(x=>x.endsWith('*')).map(x=>x.slice(0,-1));return {t:'opt',o:o.map(x=>x.replace(/\*$/,'')),d:d[0]??'',D:d}};
const Z=v=>+v*1.15;/* the parts are drawn on a page of 920 wide */
for(const l of T.split('\n')){if(!l.trim())continue;if(l[0]=='@'){const [id,t,up,p]=l.slice(1).split('|');P=pages[id]={id,t,up,pic:p[0]!='N',p:p.replace('N','').split(',').map(Number),items:[],deco:[]};continue}
 if(l[0]=='='){const [a,b]=l.slice(1).split('|');P.items.push({same:[a,b]});continue}
 const [pos,n,v,w,p,wh]=l.split('|'),q=pos.trim().split(' ');if('lvmt><'.includes(q[0])&&q[0]!='-'){P.deco.push([q[0],Z(q[1]),Z(q[2]),n??(q[0]=='v'?Z(q[3]):q[3])]);continue}
 if(!w||!p)throw Error('line '+l);const it={k:q[0],n,w,p:p.split(',').map(Number),id:P.id+'/'+n,...parse(v)};if(q[0]!='-'){it.x=Z(q[1]);it.y=Z(q[2])}if(wh){const i=wh.indexOf('=');it.when=[wh.slice(0,i),wh.slice(i+1).split(',')]}if(P.items.some(z=>z.n==n))throw Error('twice '+it.id);P.items.push(it)}
for(const p of Object.values(pages))p.items=p.items.map(i=>{if(!i.same)return i;const o=pages[i.same[0]].items.find(x=>x.n==i.same[1]);if(!o)throw Error('same '+i.same);return {...o,k:'-',when:undefined}});
const next={vout:'vout2',vout2:'vout3',kdet:'kdet2',sys:'sys2',sys2:'sys3'};
const dec=v=>v<1?1:0,low=o=>o.t=='db'||o.id=='usb/Level',fmt=(o,v)=>{if(v==null||v==='')return '';if(low(o))return v<-80?'-INFdB':v.toFixed(1)+'dB';if(o.t=='pan')return v==0?'Center':v<=-63?'Left':v>=63?'Right':(v<0?'L':'R')+String(Math.abs(v)).padStart(2,'0');if(o.t=='num'){if(o.u=='Hz'&&v>=1000)return (v/1000).toFixed(2)+'kHz';return v.toFixed(dec(o.step))+(o.u||'')}return String(v)};
const range=o=>o.t=='opt'?o.o.join(', '):o.t=='num'?fmt(o,o.min)+' to '+fmt(o,o.max):o.t=='db'?'-INF to +6.0 dB':o.t=='pan'?'Left, L62 to L01, Center, R01 to R62, Right':'';
window.VR50MENU={pages,next,fmt,range,CH};
}
