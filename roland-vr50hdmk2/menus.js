/* Roland VR-50HD MK II menu, from the Reference Manual, version 2.0 and later (menu list, pages 39 to 59; pictures on pages 10 to 38 and 60).
   Used by the guide and by the practice panel.
   A page: id|title|page that opens it|manual page. Then its lines:
     kind x y [w]|Name|values|what|page|only when Item=a,b
   kind: f value box  F wide value box  k value box with a knob  g row of buttons with a heading  h the same without a heading  s heading with an ON/OFF switch
         b wide button  q square button  - in the list only: the manual does not picture it
     and without a setting: l text  c text in the middle  v upright line  m sound meter  t arrow head  > next page  < page before
   x and y are measured in the pictures of the manual (920 dots wide). A capital N before the page number: the manual does not picture the page at all.
   values: a,b*,c (* = default)   r:min:default:max:step:unit   db:default (from -Inf to +10.0 dB)   x (does something)   >page (opens a page)   i:text (only shows something)   text */
{
const OO='OFF*,ON',ON='OFF,ON*',RAT='1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1*,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',BUS='MAIN*,AUX 1,AUX 2',I4='OFF*,Input 1,Input 2,Input 3,Input 4,Still';
const CH=['1','2','3','4','5/6','7/8','9/10','11/12'];
const eq=(p,pre='')=>`-|${pre}High|r:-15:0:15:.1:dB|Makes the high tones louder or softer.|${p}
-|${pre}High Frequency|r:1:10:20:.1:kHz|Which high tones.|${p}
-|${pre}Hi-Mid|r:-15:0:15:.1:dB|Makes the tones above the middle louder or softer.|${p}
-|${pre}Hi-Mid Frequency|r:20:2000:20000:10:Hz|Which of these tones.|${p}
-|${pre}Hi-Mid Q|r:.3:1:16:.1:|How wide the changed part is.|${p}
-|${pre}Lo-Mid|r:-15:0:15:.1:dB|Makes the tones below the middle louder or softer.|${p}
-|${pre}Lo-Mid Frequency|r:20:500:20000:10:Hz|Which of these tones.|${p}
-|${pre}Lo-Mid Q|r:.3:1:16:.1:|How wide the changed part is.|${p}
-|${pre}Low|r:-15:0:15:.1:dB|Makes the low tones louder or softer.|${p}
-|${pre}Low Frequency|r:20:100:2000:10:Hz|Which low tones.|${p}`;
const comp=(p,pre='',w='')=>`-|${pre}Threshold|r:-50:-8:0:1:dB|Sound above this level is made softer.|${p}${w}
-|${pre}Ratio|${RAT}|How strongly it is made softer. 1.00:1 does nothing.|${p}${w}
-|${pre}Attack|r:0:30:100:1:ms|How quickly it starts.|${p}${w}
-|${pre}Release|r:30:250:5000:10:ms|How long it goes on after the sound drops below the threshold.|${p}${w}
-|${pre}Makeup|r:-40:0:40:1:dB|The volume after the compressor.|${p}${w}`;
const FXW=n=>n>3?'Input=MIC':'';
const sends=(p,P)=>`${P?'k 489 75':'-'}|AUX 1 Send|db:-Inf|How much of this channel goes to the AUX 1 sound mix.|${p},31
${P?'f 691 75':'-'}|Send Point 1|Pre,Post*|Takes the sound for AUX 1 before the fader (Pre) or after it (Post).|${p}
${P?'q 819 75':'-'}|Unity 1|x|Sets AUX 1 Send to 0.0 dB.|${p}
${P?'k 489 167':'-'}|AUX 2 Send|db:-Inf|How much of this channel goes to the AUX 2 sound mix.|${p},31
${P?'f 691 167':'-'}|Send Point 2|Pre,Post*|Takes the sound for AUX 2 before the fader (Pre) or after it (Post).|${p}
${P?'q 819 167':'-'}|Unity 2|x|Sets AUX 2 Send to 0.0 dB.|${p}
${P?'k 489 259':'-'}|Reverb Send|r:0:0:127:1:|How much of this channel goes to the reverb.|${p},26`;
const chan=i=>{const s=i>3,mic=i<6,P=i<6,p=s?41:39,n=CH[i],id='ch'+(i+1),src=[0,0,0,0,'MIC 5 or LINE 1','MIC 7 or LINE 2','LINE 3','LINE 4'][i],z=(a)=>P?a:'-';return `
@${id}|Audio Ch.${n}|main|${P?'':'N'}${p},24
${P?`m 15 74
> 852 380`:''}
${s?`${z('g 144 56')}|Input|${mic?'MIC,LINE*,VIDEO':'LINE*,VIDEO'}|Chooses what this channel hears: ${src}, or the sound that comes in with SDI IN ${i-3} or HDMI IN ${i-3}.|41,24
${z('f 16 167')}|Follow|${OO}|Audio Follow: the sound is only heard while the picture of input ${i-3} is chosen.|41,27`:`f 16 167|+48V|${OO}|Phantom power for a condenser microphone on the XLR part of AUDIO IN ${n}.|39,6`}
${z('f 16 259')}|Solo|${OO}|You hear only channels with Solo ON in the headphones. The same as the SOLO button.|${p},28
${z('f 16 351')}|Mute|${OO}|Silences the channel. The same as the MUTE button.|${p},28
${mic?`k 145 167|A.Gain|r:0:0:68:.1:dB|Gain of the microphone input. The same as the ${s?`MIC ${i==4?5:7} GAIN`:'GAIN'} knob.|${p},24${s?'|Input=MIC':''}\n`:''}${z('k 145 259')}|D.Gain|r:-42:0:42:.1:dB|Extra gain after the sound has become digital.|${p}
${z('k 145 351')}|Level|db:-Inf|Volume of the channel. The same as its fader.|${p},25
${z('f 347 167')}|HPF|${OO}|Takes away low rumble, below 80 Hz.|${p},26
${z('f 347 259')}|Delay|r:0:0:500:.1:ms|Holds the sound back, to match the picture.|${p},25
${mic?`f 347 351|Pan|pan|Places the sound left or right.|${p},24${s?'|Input=MIC':''}\n`:''}${s?`-|Mono|OFF*,L MONO,R MONO,LR MIX|Makes the stereo sound mono: only the left side, only the right side, or both mixed.|41${mic?'|Input=LINE,VIDEO':''}\n`:''}${sends(p,P)}
@${id}b|Audio Ch.${n}|${id}|${s?'N':''}${s?'41,42':'39,40'}
${s?`-|Gate|${OO}|Takes away sound that is softer than the threshold, such as hiss in the pauses.|41,26
-|Gate Threshold|r:-80:-48:0:1:dB|Sound below this level is taken away.|41
-|Gate Release|r:30:500:5000:10:ms|How long it takes until the sound is fully gone.|41
-|Compressor|${OO}|Makes loud parts softer, so that loud and soft lie closer together.|42,26
${comp(42,'Comp ')}
-|Equalizer|${ON}|Turns the four-band equalizer on.|42,26
${eq(42)}
${mic?`-|FX|${OO}|Turns the voice changer or the anti-feedback on.|42,26|Input=MIC
-|FX Type|Voice Change*,Anti-Feedback|Voice Change alters the voice. Anti-Feedback fights the howl of a microphone near a loudspeaker.|42,26|Input=MIC
-|Pitch|r:-12:12:12:1:|Makes the voice higher or lower, in semitones. 0 is the real voice.|42|Input=MIC
-|Formant|r:-10:4:10:1:|The character of the voice: lower is more masculine, higher more feminine.|42|Input=MIC
-|Robot|${OO}|Keeps the voice at one pitch, like a robot.|42|Input=MIC
-|Mix|r:0:100:100:1:|From only the real voice (0) to only the changed voice (100).|42|Input=MIC`:''}`:`< 7 380
v 116 52 150
s 124 52 184|Gate|${OO}|Takes away sound that is softer than the threshold, such as hiss in the pauses.|39,26
k 126 94|Threshold|r:-80:-48:0:1:dB|Sound below this level is taken away.|39
e 125 171|Edit Gate|>${id}g|Opens all settings of the gate.|39
v 116 254 150
s 124 254 184|Compressor|${OO}|Makes loud parts softer, so that loud and soft lie closer together.|39,26
k 126 296|Comp Threshold|r:-50:-8:0:1:dB|Sound above this level is made softer.|39
e 125 373|Edit Compressor|>${id}c|Opens all settings of the compressor.|39
v 355 52 386
s 363 52 184|Equalizer|${ON}|Turns the four-band equalizer on.|40,26
k 365 94|High|r:-15:0:15:.1:dB|Makes the high tones louder or softer.|40
k 365 172|Hi-Mid|r:-15:0:15:.1:dB|Makes the tones above the middle louder or softer.|40
k 365 250|Lo-Mid|r:-15:0:15:.1:dB|Makes the tones below the middle louder or softer.|40
k 365 328|Low|r:-15:0:15:.1:dB|Makes the low tones louder or softer.|40
e 363 405|Edit Equalizer|>${id}e|Opens all settings of the equalizer.|40
v 584 52 150
s 592 52 184|FX|${OO}|Turns the voice changer or the anti-feedback on.|40,26
h 594 94|FX Type|Voice Change*,Anti-Feedback|Voice Change alters the voice. Anti-Feedback fights the howl of a microphone near a loudspeaker.|40,26
e 592 171|Edit Voice Change|>${id}v|Opens the settings of the voice changer.|40
@${id}g|Audio Ch.${n}: Gate|${id}b|N39
=${id}b|Threshold
-|Release|r:30:500:5000:10:ms|How long it takes until the sound is fully gone.|39
@${id}c|Audio Ch.${n}: Compressor|${id}b|N39
=${id}b|Comp Threshold
${comp(39).split('\n').slice(1).join('\n')}
@${id}e|Audio Ch.${n}: Equalizer|${id}b|N40
${eq(40).replace(/^-\|(High|Hi-Mid|Lo-Mid|Low)\|.*$/gm,(m,a)=>`=${id}b|${a}`)}
@${id}v|Audio Ch.${n}: Voice Change|${id}b|N40
-|Pitch|r:-12:12:12:1:|Makes the voice higher or lower, in semitones. 0 is the real voice.|40
-|Formant|r:-10:4:10:1:|The character of the voice: lower is more masculine, higher more feminine.|40
-|Robot|${OO}|Keeps the voice at one pitch, like a robot.|40
-|Mix|r:0:100:100:1:|From only the real voice (0) to only the changed voice (100).|40`}`};
const col=(p,x,y)=>{const N=['Brightness','Contrast','Saturation','Red','Green','Blue'],T=['the picture brighter or darker','the contrast stronger or weaker','the colours stronger or weaker','red stronger or weaker','green stronger or weaker','blue stronger or weaker'];return N.map((n,i)=>`${x!=null?`f ${x+119.5*(i%3)} ${y[i>2?1:0]}`:'-'}|${n}|r:-64:0:63:1:|Makes ${T[i]}.|${p}`).join('\n')};
const TYPES='Full*,Letterbox,Crop,Dot by Dot,Manual',PCF='1024 x 768,1280 x 720,1280 x 800,1280 x 1024,1400 x 1050,1920 x 1080';
const vin=i=>`
@vin${i}|Video Input ${i}|main|N48,49
-|Type|${TYPES}|Full fills the screen. Letterbox shows the whole picture in its own shape. Crop fills the screen and cuts off what sticks out. Dot by Dot does not scale. Manual uses Size H and Size V.|48
-|Size H|r:-1920:0:1920:1:|Makes the picture wider or narrower.|48|Type=Manual
-|Size V|r:-1080:0:1080:1:|Makes the picture higher or lower.|48|Type=Manual
-|Zoom|r:10:100:1000:.1:%|Makes the whole picture larger or smaller.|48
-|Position H|r:-1920:0:1920:1:|Moves the picture left or right.|48
-|Position V|r:-1080:0:1080:1:|Moves the picture up or down.|48
${col(48)}
-|Color Space|Auto*,RGB 0-255,RGB 16-235,YCC SD,YCC HD|How the colours are coded. For HDMI and RGB/COMPONENT.|48,49|@src=HDMI,RGB/Component
-|Flicker Filter|${OO}|Makes a flickering picture calmer. For HDMI and RGB/COMPONENT.|48,49|@src=HDMI,RGB/Component
-|EDID|Internal*,480/576i 4:3,480/576i 16:9,480/576p 4:3,480/576p 16:9,720p,1080i,1080p,${PCF}|Tells the connected device which picture format to send. For HDMI. The list for RGB is shorter: Internal and the six computer formats.|48,49|@src=HDMI,RGB/Component
${i<3?`-|Auto Sampling Execute|x|Looks for the best position of the picture. For RGB/COMPONENT.|49|@src=RGB/Component
-|Sampling Position H|r:-1920:0:1920:1:|Moves the picture left or right.|49|@src=RGB/Component
-|Sampling Position V|r:-1200:0:1200:1:|Moves the picture up or down.|49|@src=RGB/Component
-|Phase|r:-128:0:127:1:|For a picture that flickers or is blurred.|49|@src=RGB/Component
-|Frequency|r:-128:0:127:1:|For upright stripes or a blurred picture.|49|@src=RGB/Component`:''}`;
const border=(p,w)=>`-|Border Red|r:0:128:255:1:|Amount of red in the border.|${p}
-|Border Green|r:0:128:255:1:|Amount of green in the border.|${p}
-|Border Blue|r:0:128:255:1:|Amount of blue in the border.|${p}
-|Border Width|${w}|How wide the border is.|${p}`;
const pinp=(p,w,q)=>`-|PinP|${ON}|Turns the inset of this layer on.|${p},${q}
-|Size|r:10:25:100:.1:%|How large the inset is.|${p},${q}
-|Position H|r:-100:-30:100:.1:%|Moves the inset left or right.|${p},${q}
-|Position V|r:-100:-25:100:.1:%|Moves the inset up or down.|${p},${q}
-|Cropping|Original*,4:3,16:9,Manual|The shape of the inset. Manual uses Size H and Size V.|${p}
-|Size H|r:-2000:0:2000:1:|Makes the inset wider or narrower.|${p}|Cropping=Manual
-|Size V|r:-2000:0:2000:1:|Makes the inset higher or lower.|${p}|Cropping=Manual
-|View Zoom|r:100:100:1000:.1:%|Enlarges the picture inside the inset.|${p}
-|View Position H|r:-1920:0:1920:1:|Moves the picture inside the inset left or right.|${p}
-|View Position V|r:-1080:0:1080:1:|Moves the picture inside the inset up or down.|${p}
${border(p,w)}`;
const key=(p,d)=>`-|KEY|${ON}|Turns the key of this layer on.|${p}
-|Type|${'Lumi White,Lumi Black,Chroma Blue,Chroma Green'.split(',').map(x=>x==d?x+'*':x).join(',')}|Which part becomes see-through: white, black, blue or green.|${p},21,22
-|Level|r:0:32:255:1:|How much becomes see-through. The same as the KEY LEVEL knob.|${p}
-|Gain|r:0:0:255:1:|How soft the edge is.|${p}
-|Hue Width|r:-128:0:127:1:|How many neighbouring colours become see-through.|${p}|Type=Chroma Blue,Chroma Green
-|Hue Fine|r:-128:0:127:1:|Moves the middle of these colours.|${p}|Type=Chroma Blue,Chroma Green
-|Saturation Width|r:-128:0:127:1:|From how pale to how strong the colour may be.|${p}|Type=Chroma Blue,Chroma Green
-|Saturation Fine|r:0:0:255:1:|Moves the middle of that range.|${p}|Type=Chroma Blue,Chroma Green`;
const S8='SDI 1,SDI 2,SDI 3,SDI 4,ANALOG/HDMI 1,ANALOG/HDMI 2,HDMI 3,HDMI 4',AN='HDMI*,Composite,RGB/Component';
const psrc=(id,t,d,det,b)=>`
@${id}|${t} Source|comp|52,${b}
g 108 102|Source|${S8.split(',').map(x=>x==d?x+'*':x).join(',')}|The picture for this layer.|52,${b}
t 476 217 up
h 257 239|Analog 1|${AN}|Which input 1 is used when ANALOG/HDMI 1 is chosen.|${b}|
t 556 217 up
h 541 239|Analog 2|${AN}|Which input 2 is used when ANALOG/HDMI 2 is chosen.|${b}|
q 17 350|Detail|>${det}|Opens the detailed settings of this layer.|52
b 788 349|Edit|>@vin|Opens the settings of the chosen input. They are the same as on the Video Input page.|52`;
const T=`
@main|Menu|main|7
> 852 380
@main2|Menu|main|7,35
< 3 380
${CH.map((_,i)=>chan(i)).join('')}
@out|Audio Output|main|43,31
> 852 380
l 35 58|MAIN
v 24 44 100
m 31 72 2
k 115 73|MAIN Level|db:-Inf|Volume of the main output. The same as the MAIN fader.|43,25
f 24 153|MAIN Solo|${OO}|Puts the main output alone in the headphones.|43,28
f 138 153|MAIN Mute|${OO}|Silences the main output.|43,28
l 35 246|AUX 1
v 24 232 100
m 31 260 2
k 115 261|AUX 1 Level|db:-Inf|Volume of the AUX 1 mix.|43,31
f 24 341|AUX 1 Solo|${OO}|Puts the AUX 1 mix alone in the headphones.|43,28
f 138 341|AUX 1 Mute|${OO}|Silences the AUX 1 mix.|43,28
l 494 58|AUX 2
v 482 44 100
m 490 72 2
k 574 73|AUX 2 Level|db:-Inf|Volume of the AUX 2 mix.|43,31
f 482 153|AUX 2 Solo|${OO}|Puts the AUX 2 mix alone in the headphones.|43,28
f 597 153|AUX 2 Mute|${OO}|Silences the AUX 2 mix.|43,28
k 574 261|MON Level|db:0|Volume of the AUX 2/MONITOR jacks, when AUDIO AUX 2 on the next page is MON.|43|@mon=1
@out2|Audio Output|out|43,31
< 3 380
l 107 51|Output Bus
v 94 37 367
g 104 65|AUDIO MAIN|${BUS}|Which mix goes to the MAIN jacks.|43,31
g 358 65|AUDIO AUX 1|MAIN,AUX 1*,AUX 2|Which mix goes to the AUX 1 jacks.|43,31
g 613 65|AUDIO AUX 2|MAIN,AUX 1,AUX 2*,MON|Which mix goes to the AUX 2/MONITOR jacks. MON is the same sound as in the headphones.|43,31
g 104 184|SDI PGM|${BUS}|Which mix goes with the picture of SDI OUT PGM.|43
g 358 184|SDI AUX|MAIN,AUX 1*,AUX 2|Which mix goes with the picture of SDI OUT AUX.|43
g 104 303|HDMI PGM|${BUS}|Which mix goes with the picture of HDMI OUT PGM.|43
g 358 303|HDMI AUX|MAIN,AUX 1*,AUX 2|Which mix goes with the picture of HDMI OUT AUX.|43
g 613 303|PHONES|${BUS}|Which mix goes to the headphones.|43
@eq|Output EQ/Dynamics|main|44,27
> 852 380
${['MAIN','AUX 1','AUX 2'].map((n,i)=>{const x=90+252*i;return `v ${x-9} 51 386
s ${x} 51 184|${n} EQ|${ON}|Turns the four-band equalizer of the ${n} mix on.|44,27
k ${x+1} 93|${n} High|r:-15:0:15:.1:dB|Makes the high tones louder or softer.|44
k ${x+1} 171|${n} Hi-Mid|r:-15:0:15:.1:dB|Makes the tones above the middle louder or softer.|44
k ${x+1} 249|${n} Lo-Mid|r:-15:0:15:.1:dB|Makes the tones below the middle louder or softer.|44
k ${x+1} 327|${n} Low|r:-15:0:15:.1:dB|Makes the low tones louder or softer.|44
e ${x} 404|Edit ${n}|>eq${i}|Opens all settings of this equalizer.|44`}).join('\n')}
@dyn|Dynamics|eq|N44
${['MAIN','AUX 1','AUX 2'].map(n=>`-|${n} Dynamics|${OO}|Turns the compressor or limiter of the ${n} mix on.|44,27
-|${n} Comp/Lim|Comp*,Lim|Comp makes loud parts softer. Lim keeps the sound below the threshold.|44,27
${comp(44,n+' Comp ',`|${n} Comp/Lim=Comp`)}
-|${n} Lim Threshold|r:-50:-6:0:1:dB|The sound stays below this level.|44|${n} Comp/Lim=Lim
-|${n} Lim Output|r:-40:0:40:1:dB|The volume after the limiter.|44|${n} Comp/Lim=Lim
-|${n} Lim Attack|r:0:0:100:1:ms|How quickly it starts.|44|${n} Comp/Lim=Lim
-|${n} Lim Release|r:30:500:5000:10:ms|How long it goes on.|44|${n} Comp/Lim=Lim
-|${n} Lim Soft|${OO}|Less distortion when the limiter works hard.|44|${n} Comp/Lim=Lim`).join('\n')}
@anr|Adaptive Noise Reduction / Loudness AGC|dyn|45,29,30
< 3 380
s 103 53 225|Noise Reduction|${OO}|Finds steady noise in the pauses and takes it away.|45,29
k 103 100|Depth|r:0:80:127:1:|How strong the noise reduction is.|45,29
o 306 100|Auto Learn|${ON}|Finds the noise by itself.|45,29
o 384 100|Manual Measure|x|Measures the noise once. It lights up while it measures and goes out by itself.|45,29
s 103 182 225|Low Frequency Cut|${OO}|Cuts low noise below 200 Hz without making the voice weaker.|45,29
l 107 320|Talking Detector
T 103 338|Talk|i:|The talking detector tells whether someone is speaking.|29
k 305 338|Sens Talk|r:0:80:127:1:|How easily talking is noticed. Higher helps in a noisy room.|45,29
s 550 53 225|Loudness AGC|${OO}|Keeps the average loudness right. For sound with loud and soft parts that you want to keep, such as music.|45,30
k 550 100|Sens AGC|r:0:100:127:1:|How quickly it moves to the target.|45,30
s 550 182 225|Auto Leveler|${OO}|Keeps the loudness steady all the time. For voices, such as a talk show.|45,30
k 550 229|Sens Leveler|r:0:80:127:1:|How quickly it moves to the target.|45,30
f 608 338|Target LKFS|r:-34:-24:-10:1:dB|The loudness it aims for.|45,30
b 755 338|Forget Learning|x|Puts what it has learned, and the values, back.|45,30
${[0,1,2].map(i=>{const n=['MAIN','AUX 1','AUX 2'][i];return `@eq${i}|${n} EQ|eq|N44\n${eq(44,n+' ').replace(new RegExp(`^-\\|(${n} (?:High|Hi-Mid|Lo-Mid|Low))\\|.*$`,'gm'),'=eq|$1')}`}).join('\n')}
@geq|15Band EQ|main|N46,27
${['MAIN','AUX 1','AUX 2'].map(n=>`-|${n} 15Band EQ|${ON}|Turns the 15-band equalizer of the ${n} mix on.|46,27
${'25,40,63,100,160,250,400,630,1k,1.6k,2.5k,4k,6.3k,10k,16k'.split(',').map(f=>`-|${n} ${f}|r:-15:0:15:.1:dB|Makes the tones around ${f.replace('k',' k')}${f.endsWith('k')?'':' '}Hz louder or softer.|46`).join('\n')}
-|${n} Flat|x|Sets all 15 bands to 0.0 dB.|46`).join('\n')}
@amix|Auto Mixing|main|46,28
v 70 59 356
s 78 59 186|Auto Mixing|${OO}|The unit keeps the volume of several microphones in balance by itself.|46,28
${CH.map((n,i)=>{const x=[80,273,465,658][i%4],y=i>3?270:108;return `o ${x} ${y}|${n}|${OO}|Uses automatic mixing for channel ${n}.|46,28
k ${x} ${y+79}|Weight ${n}|r:0:100:100:1:|How important channel ${n} is in the automatic mix. 0 gives no sound.|46,28`}).join('\n')}
@vfa|Video Follows Audio|main|47,16
> 852 380
s 26 60 247|Video Follows Audio|${OO}|Switches the picture by itself to the person who speaks. Audio Follow turns off.|47,16
l 182 160|Target
${[1,2,3,4,5,7].map((n,i)=>`f ${[179,326,473,620,179,326][i]} ${i>3?279:176}|MIC ${n}|${I4}|The picture that is shown when microphone ${n} is heard.|47,16${n>4?`|@mic=${n}`:''}`).join('\n')}
@vfa2|Video Follows Audio|vfa|N47,16
${[1,2,3,4,5,7].map(n=>`-|Threshold MIC ${n}|r:-50:-16:0:1:dB|Microphone ${n} counts as heard when it is louder than this.|47,16${n>4?`|@mic=${n}`:''}`).join('\n')}
-|Mix|${I4}|The picture that is shown when several microphones are heard.|47,16
-|Silent|${I4}|The picture that is shown when no microphone is heard. OFF keeps the last one.|47,16
-|Time|r:0:4:30:.1:sec|How long the unit waits after a switch before it listens again.|47,16
@rev|Reverb/Delay|main|47,26
v 25 54 313
s 33 54 184|Reverb|${OO}|Adds the sound of a room.|47,26
k 35 101|Level|r:0:0:127:1:|How much reverb you hear.|47,26
k 35 184|Time|r:.1:1:5:.1:sec|How long the reverb lasts.|47,26
G 33 265|Return|AUX 1,AUX 2|Sends the reverb to the AUX 1 or AUX 2 mix too.|47
f 218 294|Type|ROOM*,STUDIO1,STUDIO2,HALL 1,HALL 2,HALL 3,PLATE|The kind of room.|47,26
v 452 54 128
l 464 68|Delay
d 462 84 384
l 464 98|MAIN
l 602 98|AUX 1
l 740 98|AUX 2
f 463 112|Delay MAIN|r:0:0:500:.1:ms|Holds the main sound back, to match the picture.|47,25
f 601 112|Delay AUX 1|r:0:0:500:.1:ms|Holds the AUX 1 sound back.|47,25
f 739 112|Delay AUX 2|r:0:0:500:.1:ms|Holds the AUX 2 sound back.|47,25
${[1,2,3,4].map(vin).join('')}
@vst|Video Input Still|main|N50
=skey|Still
=skey|Position H
=skey|Position V
${['Brightness','Contrast','Saturation','Red','Green','Blue'].map(n=>'=skey|'+n).join('\n')}
@vout|Video Output|main|50,10
> 852 380
f 34 75|Format|>vfmt|The picture format of the outputs.|50,10
l 36 170|Scaling
f 34 186|Zoom|r:10:100:1000:.1:%|Makes the output picture larger or smaller.|50
f 182 186|Size H|r:-2000:0:2000:1:|Makes the output picture wider or narrower.|50
f 301 186|Size V|r:-2000:0:2000:1:|Makes the output picture higher or lower.|50
f 34 296|Position H|r:-1920:0:1920:1:|Moves the output picture left or right.|50
f 153 296|Position V|r:-1080:0:1080:1:|Moves the output picture up or down.|50
v 463 184 194
l 476 199|Color Correction
f 474 215|Red|r:-64:0:63:1:|Makes red stronger or weaker.|50
f 593.5 215|Green|r:-64:0:63:1:|Makes green stronger or weaker.|50
f 713 215|Blue|r:-64:0:63:1:|Makes blue stronger or weaker.|50
f 474 306|Brightness|r:-64:0:63:1:|Makes the picture brighter or darker.|50
f 593.5 306|Contrast|r:-64:0:63:1:|Makes the contrast stronger or weaker.|50
f 713 306|Saturation|r:-64:0:63:1:|Makes the colours stronger or weaker.|50
@vfmt|Video Format|vout|10,50
H 181 147|Format|480i 4:3,480i 16:9,480p 4:3,480p 16:9,720p,1080i,1080p*,1024x768,1280x720,1280x800,1280x1024,1400x1050,1920x1080|The format of the PGM and AUX outputs. The six computer formats do not come out of SDI OUT. At a frame rate of 50 Hz, 480i and 480p become 576i and 576p.|50,10
@vout2|Video Output|vout|50,12
< 3 380
> 852 380
l 89 51|Output Bus
v 95 68 247
l 107 83|SDI
g 104 96|SDI PGM|PGM*,PVW,AUX|What comes out of SDI OUT PGM.|50,12
g 104 215|SDI AUX|PGM,PVW,AUX*|What comes out of SDI OUT AUX.|50,12
v 350 68 247
l 361 83|HDMI
g 358 96|HDMI PGM|PGM*,PVW,AUX|What comes out of HDMI OUT PGM.|50,12
g 358 215|HDMI AUX|PGM,PVW,AUX*|What comes out of HDMI OUT AUX.|50,12
v 604 68 247
l 616 83|RGB/COMPONENT
g 613 96|RGB PGM|PGM*,AUX|What comes out of RGB/COMPONENT OUT PGM.|50,12
g 613 215|RGB AUX|PGM,AUX*|What comes out of RGB/COMPONENT OUT AUX.|50,12
g 104 330|AUX Bus Source|Input 1,Input 2,Input 3,Input 4,PinP,PinP KEY,PGM*|The picture on the AUX bus. The same as the AUX buttons.|51,12
@vout3|Video Output|vout2|N51
-|Cropping|${OO}|Makes the output picture smaller, to the size below.|51
-|Crop Size H|r:0:128:1920:1:|Width.|51|Cropping=ON
-|Crop Size V|r:0:64:1080:1:|Height.|51|Cropping=ON
-|Orientation|i:five drawings|Turns the smaller picture. The manual shows five drawings to choose from, without names.|51
-|3G-SDI Mapping|Level A,Level B*|How a 3G-SDI signal is built up.|51
${['PGM','AUX','MULTI-VIEW'].map(n=>`-|Signal HDMI ${n}|HDMI*,DVI-D|The kind of signal on HDMI OUT ${n}.|51`).join('\n')}
${['PGM','AUX','MULTI-VIEW'].map(n=>`-|Color Space HDMI ${n}|RGB 0-255*,RGB 16-235,YCC 4:4:4,YCC 4:2:2|How the colours are coded on HDMI OUT ${n}.|51`).join('\n')}
@assign|Input Assign|main|51,10
h 70 5|Video Input 1|SDI*,HDMI,Composite,RGB/Component|Which connector button 1 uses: SDI IN 1, HDMI IN 1, COMPOSITE IN 1 or RGB/COMPONENT IN 1.|51,10
h 527 5|Video Input 2|SDI*,HDMI,Composite,RGB/Component|Which connector button 2 uses.|51,10
h 153 261|Video Input 3|SDI*,HDMI|Which connector button 3 uses: SDI IN 3 or HDMI IN 3.|51,10
h 611 261|Video Input 4|SDI*,HDMI|Which connector button 4 uses.|51,10
@tr|Transition Setup|main|N51
-|Time|r:0:1:4:.1:sec|How long a mix or wipe takes. The same as the TIME knob.|51,13
-|Wipe Pattern|i:nine drawings|The shape of the wipe. The manual shows nine drawings, without names. The factory choice is an upright edge.|51,13
-|Direction|Normal*,Reverse,N/R|Which way the wipe moves. The manual does not explain N/R.|51,13
-|Border Red|r:0:128:255:1:|Amount of red in the edge of the wipe.|51
-|Border Green|r:0:128:255:1:|Amount of green in the edge.|51
-|Border Blue|r:0:128:255:1:|Amount of blue in the edge.|51
-|Border Width|r:0:0:63:1:|How wide the edge is.|51
@comp||main|52,18,19
G 34 377|Preview|PinP*,PinP KEY*,STILL KEY*|Which layers you see on the preview (PVW).|52,19
g 327 377|Edit|PinP*,PinP KEY,STILL KEY|The layer that you want to change.|52,19
t 570 437 right
q 603 405|Source|>@csrc|Opens the source page of the chosen layer.|52,19
q 685 405|Detail|>@cdet|Opens the detailed settings of the chosen layer.|52,19
q 805 405|Layer|>layer|Opens the order of the layers.|52,18
${psrc('psrc','PinP','HDMI 3','pdet','19')}
${psrc('ksrc','PinP/KEY','HDMI 4','kdet','20')}
@skey|STILL KEY Source|comp|52,23
f 72 80|Still|>stsel|The still picture for the STILL button and for this layer.|50,52
f 72 163|Position H|r:-1920:0:1920:1:|Moves the still picture left or right.|50,52
f 191 163|Position V|r:-1080:0:1080:1:|Moves the still picture up or down.|50,52
l 533 66|Color Correction
${col('50,52',531,[80,163])}
q 17 346|Detail|>sdet|Opens the settings of the key.|52
@pdet|PinP|psrc|N53,19
${pinp(53,'r:0:128:255:1:',19)}
@kdet|PinP/KEY: PinP|ksrc|N54,20
${pinp(54,'r:0:5:63:1:',20)}
@kdet2|PinP/KEY: KEY|kdet|N54,21,22
${key(54,'Chroma Blue')}
@sdet|STILL KEY|skey|N53,23
${key(53,'Lumi Black')}
@layer||comp|54,18
d 272 147 349
l 276 161|Layer
f 273 175|PinP|Bottom*,Middle,Top|Touch the layer that must be in front: it becomes Top. Touch it again to swap the other two.|54,18
f 392.5 175|PinP/KEY|Bottom,Middle*,Top|Touch the layer that must be in front: it becomes Top. Touch it again to swap the other two.|54,18
f 512 175|STILL KEY|Bottom,Middle,Top*|Touch the layer that must be in front: it becomes Top. Touch it again to swap the other two.|54,18
@test|Test Pattern|main|N55
-|Test Pattern|OFF*,75% Color Bar,100% Color Bar,Ramp,Step,Hatch,Frame|Puts a test picture on the outputs. It is always OFF after switching on.|55
-|Test Tone|${OO}|Puts a test tone on the outputs. It is always OFF after switching on.|55
@still|Still Load/Delete|main|55,15
B 235 91|Box|i:|Four places for a still picture. Touch the one that you want to use.|15
q 511 180|Reload|x|Loads the still picture from the USB flash drive again.|55,15
b 511 294|Load|>fstill|Shows the still pictures on the USB flash drive.|55,15
b 659 294|Delete|x|Takes the chosen still picture out of the unit.|55,15
@fstill|File Select|still|15
@cap|Capture/Freeze/Logo|main|55,14,17
l 109 68|Freeze / User Logo
g 105 82|Mode|Freeze*,User Logo|What the FREEZE/USER LOGO button does: hold the picture, or show a still picture.|55,17
t 266 152 right
f 299 110|Still Logo|>stlogo|The still picture for the FREEZE/USER LOGO button.|55,17
l 109 234|Output Capture
g 105 248|Source|PGM*,AUX|From which picture you want to make a still.|55,14
t 266 317 right
f 299 276|Still Capture|>stcap|The place where the still picture is kept.|55,14
t 412 317 right
b 446 276|Execute|x|Makes a still picture of the output.|55,14
@stsel|Still Select|skey|14,17,23
@stlogo|Still Select|cap|17
@stcap|Still Select|cap|14
@usb|USB Streaming|main2|56,34
l 64 70|Audio
v 51 55 118
m 60 84 2
k 145 84|Level|r:-80:0:12:.1:dB|Volume of the sound that goes to the computer. The same as the USB AUDIO knob.|56,34
g 60 175|Audio Bus|${BUS}|Which mix goes to the computer.|56,34
f 310 204|Delay|r:0:0:500:.1:ms|Holds the sound for the computer back, to match the picture.|56,34
l 506 70|Video
v 494 55 248
g 503 84|Resolution|480p,720p,1080p*|Picture size for the computer.|56,34
g 503 203|Frame Rate|59.94Hz,29.97Hz|Pictures per second for the computer. The choices follow the frame rate of the unit: 59.94 and 29.97, or 50 and 25.|56,34
g 684 203|Video Bus|PGM*,AUX|Which picture goes to the computer.|56,34
f 53 351|Connection|i:NC|Shows USB2.0 or USB3.0. NC means that no computer is connected.|56,34
f 172 351|Dropped Frames|i:0|Normally 0. If it rises, choose a smaller resolution or a lower frame rate.|56,34
b 300 351|Reset|x|Connects to the computer again.|56,34
@mem|Memory|main2|56,35
f 52 111|Recall|x|Touch it so that it turns green, then touch a memory number to call it up.|56,35
f 52 203|Store|x|Touch it so that it turns red, then touch a memory number to save.|56,35
t 174 193 right
M 215 82|Memory No.|i:|Eight memories. A number in white holds settings.|56,35
f 602 203|Start Up|LAST*,1,2,3,4,5,6,7,8|What the unit starts with: the last state, or a memory.|56,35
f 731 203|Priority|PANEL*,MEMORY|After a recall or a start, use the real positions of the faders and knobs (PANEL), or the saved values (MEMORY).|56,35
l 366 317|USB Memory
b 364 332|Load|>fload|Loads settings from a file on the USB flash drive.|56,36
b 483 332|Save|>fsave|Writes the settings over a file on the USB flash drive.|56,36
b 602 332|Save As|>fnew|Saves the settings in a new file.|56,36
b 722 332|Format|x|Erases the USB flash drive and prepares it for this unit.|56,37
@fload|File Select|mem|36
@fsave|File Select|mem|36
@fnew|Save As|mem|36
@sys|System|main2|57,11
> 852 380
f 106 110|HDCP|${OO}|Lets copy-protected pictures in, for instance from a Blu-ray player. The outputs are then protected too.|57,11
g 454 81|NTSC Setup|0IRE*,7.5IRE|Black level of NTSC video.|57
g 638 81|Frame Rate|59.94Hz,50Hz|The frame rate of the unit. Pictures must come in with the same frame rate. The manual does not mark a default.|57,64
f 106 275|Field Sync|${ON}|A better picture with interlaced video, but a little more delay.|57
g 253 247|Reference|Internal*,SDI 1|The clock: from the unit itself, or from the signal on SDI IN 1.|57
t 418 307 right
f 455 275|Clock Adj.|r:-1920:0:1920:1:|Moves the clock sideways, when the output is shifted left or right compared to another device.|57|Reference=SDI 1
f 584 275|Line Adj.|r:-1080:0:1080:1:|Moves the clock up or down, when the output is shifted up or down.|57|Reference=SDI 1
@sys2|System|sys|57,37,38
< 3 380
g 106 83|Panel Lock|OFF*,Part,All|Locks the panel, so that nothing changes by accident. Part leaves the VIDEO INPUT SELECT buttons and the faders free.|57
l 416 97|232C
f 412 111|232C|${ON}|Lets a controller work the unit over RS-232C.|57,60
f 541 111|Rate|9600,38400*|Speed of the RS-232C connection.|57,60
l 716 69|Output Fade
g 712 83|Color|Black*,White|The colour that OUTPUT FADE goes to.|57,16
l 110 262|Touch Panel
b 107 276|Label|>label|Change the names on the screen.|57,37
f 236 276|Video Input Select|${ON}|Lets you switch the picture by touching it on the screen.|57,13
f 364 276|Mat Transparency|r:0:2:7:1:|How much of the picture you see through the menu.|57
f 493 276|Dimmer|r:0:7:7:1:|How bright the buttons are. 0 is not completely dark.|57
f 659 276|Version|i:|Shows the version of the system program.|57
b 787 276|Factory Reset|x|Puts everything back to the factory settings. Memories and still pictures are lost too.|57,38
@label|Label|sys2|37
> 852 380
@lname|Label|label|37
@label2|Label|label|N57,37
-|MULTI-VIEW Label|${ON}|Shows the names and the red borders on the MULTI-VIEW output.|57,37
@lan|LAN|main2|N58,60
-|Status|i:|Shows whether there is a connection.|58,60
-|IP Address|i:|Shows the IP address.|58,60
-|MAC Address|i:|Shows the MAC address.|58,60
-|Subnet Mask|i:|Shows the subnet mask.|58,60
-|Setup|>lan2|Opens the page where you set the address.|58,60
@lan2|LAN|lan|60,58
f 108 75|Config|MANUAL,DHCP*|DHCP gets the address by itself. MANUAL lets you fill it in.|58,60
F 108 158|IP Address|ip:192.168.2.1|The address of the unit in the network.|58,60|Config=MANUAL
F 108 241|Subnet Mask|ip:255.255.255.0|The subnet mask of the network.|58,60|Config=MANUAL
@cam|Camera|main2|58,32,33
> 852 380
g 225 63|Camera|1*,2,3,4,5,6|The camera that you want to work.|58,32
s 32 197 219|All Camera Recall|${ON}|ON calls up the preset on all six cameras at once.|58,33
f 144 312|Store|x|Touch it so that it turns red, then touch a preset number to save.|58,33
t 283 317 right
P 340 177|Camera Preset|i:|Calls up one of eight presets. They are kept in the camera.|58,33
b 777 175|Setup|>cam3|Opens the network settings of the cameras.|58,32
@cam2|Camera|cam|58,32
< 3 380
z 19 59|Positioner
z 248 59|Zoom
z 478 59|Focus
z 708 59|Exposure
y 91 106 up|Up|x|Turns the camera up while you touch it.|58,32
y 10 152 left|Left|x|Turns the camera to the left while you touch it.|58,32
y 171 152 right|Right|x|Turns the camera to the right while you touch it.|58,32
y 91 198 down|Down|x|Turns the camera down while you touch it.|58,32
f 90 347|Speed|r:1:12:24:1:|How quickly the camera turns.|58,32
l 250 110|Fast
q 273 129|Wide fast|x|Zooms out quickly while you touch it.|58,32
q 365 129|Tele fast|x|Zooms in quickly while you touch it.|58,32
l 250 225|Slow
q 273 244|Wide slow|x|Zooms out slowly while you touch it.|58,32
q 365 244|Tele slow|x|Zooms in slowly while you touch it.|58,32
b 319 347|Reset Zoom|x|Puts the zoom back.|58,32
q 503 129|Near|x|Focuses closer while you touch it.|58,32
q 595 129|Far|x|Focuses farther away while you touch it.|58,32
o 595 244|Focus Auto|OFF,ON|Focuses by itself.|58,32
o 825 244|Exposure Auto|OFF,ON|Sets the exposure by itself.|58,32
l 526 328|TALLY
f 549 347|Ch|1*,2,3,4|The input that shows this camera. Its red light turns on when that input is on the output.|58,32
@cam3|Camera Setup|cam|59,32
g 225 63|Camera ID|1*,2,3,4,5,6|The camera that you want to set up.|59,32
F 112 203|Protocol|N/A*,JVC,Panasonic,VISCA over IP,PTZOptics,Avonic|The language of the camera.|59,32
F 341 203|Login Name|i:|The name for logging in to a JVC camera.|59,32|Protocol=JVC
F 571 203|IP Address|ip:192.168.2.101|The address of the camera.|59,32
F 341 295|Password|i:|The password of a JVC camera.|59,32|Protocol=JVC`;
const pages={};let P;
const parse=v=>{if(v=='x')return {t:'exec'};if(v=='pan')return {t:'pan',d:0};if(v[0]=='>')return {t:'go',to:v.slice(1)};let m;if(m=/^i:(.*)$/.exec(v))return {t:'info',v:m[1]};if(m=/^ip:(.*)$/.exec(v))return {t:'ip',d:m[1]};if(m=/^db:(.*)$/.exec(v))return {t:'db',d:m[1]=='-Inf'?-80.1:+m[1]};if(m=/^r:([^:]*):([^:]*):([^:]*):([^:]*):(.*)$/.exec(v))return {t:'num',min:+m[1],d:+m[2],max:+m[3],step:+m[4],u:m[5]};
 const o=v.split(',').map(x=>x.trim()),d=o.filter(x=>x.endsWith('*')).map(x=>x.slice(0,-1));return {t:'opt',o:o.map(x=>x.replace(/\*$/,'')),d:d[0]??'',D:d}};
for(const l of T.split('\n')){if(!l.trim())continue;if(l[0]=='@'){const [id,t,up,p]=l.slice(1).split('|');P=pages[id]={id,t,up,pic:p[0]!='N',p:p.replace('N','').split(',').map(Number),items:[],deco:[]};continue}
 if(l[0]=='='){const [a,b]=l.slice(1).split('|');P.items.push({same:[a,b]});continue}
 const [pos,n,v,w,p,wh]=l.split('|'),q=pos.trim().split(' ');if('lcvmt><dz'.includes(q[0])&&q[0]!='-'){P.deco.push([q[0],+q[1],+q[2],n??q[3]]);continue}
 if(!w||!p)throw Error('line '+l);const it={k:q[0],n,w,p:p.split(',').map(Number),id:P.id+'/'+n,...parse(v)};if(q[0]!='-'){it.x=+q[1];it.y=+q[2];it.a=q[3]}if(wh){const i=wh.indexOf('=');it.when=[wh.slice(0,i),wh.slice(i+1).split(',')]}if(P.items.some(z=>z.n==n))throw Error('twice '+it.id);P.items.push(it)}
for(const p of Object.values(pages))p.items=p.items.map(i=>{if(!i.same)return i;const o=pages[i.same[0]].items.find(x=>x.n==i.same[1]);if(!o)throw Error('same '+i.same);return {...o,k:'-',when:undefined}});
/* order for the arrows, as far as the manual tells */
const next={main:'main2',out:'out2',eq:'dyn',dyn:'anr',vfa:'vfa2',vout:'vout2',vout2:'vout3',kdet:'kdet2',sys:'sys2',label:'label2',cam:'cam2'};for(let i=1;i<9;i++)next['ch'+i]='ch'+i+'b';
const step=v=>v<1?1:0,fmt=(o,v)=>{if(v==null||v==='')return '';if(o.t=='db')return v<-80?'-InfdB':(v>0?'+':'')+v.toFixed(1)+'dB';if(o.t=='pan')return v==0?'Center':v<=-50?'Left':v>=50?'Right':(v<0?'L':'R')+String(Math.abs(v)).padStart(2,'0');if(o.t=='num'){if(o.u=='Hz'&&v>=1000)return (v/1000).toFixed(1)+'kHz';return (o.n=='Level'&&o.id=='usb/Level'&&v<=-80?'-Inf':v.toFixed(step(o.step)))+(o.u||'')}return String(v)};
const range=o=>o.t=='opt'?o.o.join(', '):o.t=='num'?(o.id=='usb/Level'?'-Inf':fmt(o,o.min))+' to '+fmt(o,o.max):o.t=='db'?'-Inf to +10.0 dB':o.t=='pan'?'Left, L49 to L01, Center, R01 to R49, Right':o.t=='ip'?'an address':'';
window.VR50MENU={pages,next,fmt,range,CH};
}
