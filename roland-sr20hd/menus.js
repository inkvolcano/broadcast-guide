/* Roland SR-20HD menu, from the Reference Manual (version 2.1 and later), pages 51 to 72. Used by the guide and by the practice panel.
   @ id|title|page|what|at       one menu page. The id starts with the main menu it belongs to; at = which of the similar pages this one stands for
   - Name|values|what|page|when  when = "Item:a,b" (only for those values of another line)
   values: a,b*,c (* = default that the manual states; b~ = only shown so in a picture of the manual)   r:min:start:max:step:unit (start 5* or 5~ or empty; min INF = silent)
   f:min:start:max (a frequency in Hz)   g:start:base (gain in dBu)   >id opens a page   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v,m='*')=>s.split(',').map(x=>x==v?x+m:x).join(','),OF='Off*,On',ON='Off,On*';
const VID='HDMI IN 1,HDMI IN 2,STILL 1/SRT In,STILL 2',LED='Red,Green,Blue,Cyan,Magenta,Yellow',LV='r:INF:INF*:10:0.1:dB',TEN=J(1,8,i=>i);
const EDID='Internal*,720p,1080i,1080p,SVGA (800x600),XGA (1024x768),WXGA (1280x800),FWXGA (1366x768),SXGA (1280x1024),SXGA+ (1400x1050),UXGA (1600x1200),Full HD (1920x1080),WUXGA (1920x1200)';
const pos=(p,z='r:10:100*:1000:0.1:%',sc='Full*',w='The manual fixes this at Full for this source.')=>`- Zoom|${z}|Size of the picture.${z.startsWith('r:100')?' This still cannot be made smaller.':''}|${p}
- Scaling Type|${sc}|${w}|${p}
- Manual Size H|r:-2000:0*:2000:1:|Makes the picture wider or narrower.|${p}
- Manual Size V|r:-2000:0*:2000:1:|Makes the picture taller or lower.|${p}
- Position H|r:-1920:0*:1920:1:|Moves the picture sideways.|${p}
- Position V|r:-1200:0*:1200:1:|Moves the picture up or down.|${p}`;
const pic=p=>`- Brightness|r:-64:0*:63:1:|Lighter or darker.|${p}
- Contrast|r:-64:0*:63:1:|More or less difference between light and dark.|${p}
- Saturation|r:-64:0*:63:1:|Stronger or paler colours.|${p}`;
const SC='How the picture is made to fit. Full fills the screen and may change the shape. Letterbox shows everything in its own shape. Crop fills the screen in its own shape and cuts off the rest. Dot By Dot does not scale.';
const hin=i=>`@ vin.${i}|HDMI IN ${i}|51|Settings of the picture on HDMI IN ${i}.|HDMI IN 1 and 2
- Status|INFO:No Signal|Shows what comes in, such as the format and the size.|51
- EDID|${EDID}|What the unit tells the connected device about the formats it accepts. Internal offers them all. The change takes effect when you press VALUE.|51
${pos(51,undefined,'Full*,Letterbox,Crop,Dot By Dot',SC)}
${pic(51)}
- Color Space|RGB (0-255),RGB (16-235),YCC SD,YCC HD,Auto*|How the colours are sent. Auto finds it by itself.|51
- Flicker Filter|${OF}|Reduces flicker in the picture.|51`;
const hout=(i,n)=>`@ vout.${i}|HDMI OUT ${n}|54|Settings of the ${n=='MAIN'?'final picture':'second output'} on HDMI OUT ${n}.|HDMI OUT MAIN and PVW
- Status|INFO:Not Connected|Shows whether a screen is connected.|54
- Color Space|YPbPr (4:4:4)*,YPbPr (4:2:2),RGB (0-255),RGB (16-235)|How the colours are sent. Match it with your screen when the colours are wrong.|54
- DVI-D/HDMI|HDMI*,DVI-D|Kind of signal on this connector.|54
${n=='PVW'?'- Output Assign|PVW,Multi-View*|What this connector shows: the preview, or the same multi-view as the display on the unit.|54':''}
${pic(54)}
- Red|r:-64:0*:63:1:|More or less red.|54
- Green|r:-64:0*:63:1:|More or less green.|54
- Blue|r:-64:0*:63:1:|More or less blue.|54`;
const pct=(n,a,s,b,w,p,c)=>`- ${n}|r:${a}:${s}*:${b}:0.1:%|${w}|${p}|${c}`;
/* the five SCENE/VIDEO FUNCTION buttons. Factory values: page 57 */
const SF={A:['Scene','PinP','Video Player','Red'],B:['Scene','Split','Video Player','Red'],C:['Scene','PbyP','Video Player','Red'],D:['Video Function','PinP','Input Capture','Blue'],E:['Video Function','PinP','Safety Image','Yellow']};
const VF='Video Player,USB VIDEO IN,Still,Prev Still,Next Still,Safety Image,Input Capture,Save Still,Output Fade';
const win=(c,h)=>[pct(c+' Ch: Position H',-100,h,100,`Moves screen ${c} sideways.`,56,'Type:PbyP'),pct(c+' Ch: Position V',-100,0,100,`Moves screen ${c} up or down.`,56,'Type:PbyP'),`- ${c} Ch: Aspect|1:1,4:3,3:2,16:9*|Shape of screen ${c}.|56|Type:PbyP`,pct(c+' Ch: Size',10,50,100,`Size of screen ${c}.`,56,'Type:PbyP'),pct(c+' Ch: Cropping H',0,0,100,`Cuts off the sides of screen ${c}.`,56,'Type:PbyP'),pct(c+' Ch: Cropping V',0,0,100,`Cuts off the top and bottom of screen ${c}.`,56,'Type:PbyP'),pct(c+' Ch: View Pos H',-100,0,100,`Moves the picture inside screen ${c} sideways.`,56,'Type:PbyP'),pct(c+' Ch: View Pos V',-100,0,100,`Moves the picture inside screen ${c} up or down.`,56,'Type:PbyP'),pct(c+' Ch: View Zoom',100,100,1000,`Zooms the picture inside screen ${c}.`,56,'Type:PbyP')].join('\n');
const sf=(k,q=SF[k])=>`@ fn.${k}|Scene/Video Function ${k}|55|What button ${k} under SCENE/VIDEO FUNCTION does.|Scene/Video Function A to E
- Mode|None,${d('Scene,Video Function',q[0])}|Scene: the button calls up a picture made of two sources. Video Function: the button does a video job. None: it does nothing.|55
- Type|${d('PinP,Split,PbyP',q[1],q[0]=='Scene'?'*':'')}|Kind of scene. PinP is a small picture on a large one. Split divides the screen in two. PbyP puts two screens beside each other.|55|Mode:Scene
- Type (video)|${d(VF,q[2],q[0]=='Scene'?'~':'*')}|The job of the button. Video Player plays the video for STILL 1. USB VIDEO IN, Still, Prev Still and Next Still choose what STILL 1 shows. Safety Image hides the stream behind a still and mutes its sound. Input Capture takes a still for STILL 2. Save Still saves a JPEG on the SD card. Output Fade fades the main picture.|55|Mode:Video Function
- LED Color|${d(LED,q[3])}|Colour of the lit button.|55|Mode:Scene,Video Function
- Background Ch|${d(VID,'HDMI IN 1')}|Source of the large picture.|55|Type:PinP
- Window Ch|${d(VID,'HDMI IN 2')}|Source of the small picture.|55|Type:PinP
${[pct('Window Pos H',-100,28.5,100,'Moves the small picture sideways.',55,'Type:PinP'),pct('Window Pos V',-100,28.5,100,'Moves the small picture up or down.',55,'Type:PinP'),'- Window Aspect|1:1,4:3,3:2,16:9*|Shape of the small picture.|55|Type:PinP',pct('Window Size',10,30,100,'Size of the small picture.',55,'Type:PinP'),pct('Window Crop H',0,0,100,'Cuts off the sides of the small picture.',55,'Type:PinP'),pct('Window Crop V',0,0,100,'Cuts off its top and bottom.',55,'Type:PinP'),pct('View Pos H',-100,0,100,'Moves the picture inside the small window sideways.',55,'Type:PinP'),pct('View Pos V',-100,0,100,'Moves the picture inside the small window up or down.',55,'Type:PinP'),pct('View Zoom',100,100,1000,'Zooms the picture inside the small window.',55,'Type:PinP')].join('\n')}
- Pattern|V.Center*,H.Center,V.Stretch,H.Stretch|How the screen is divided. V puts the pictures left and right, H puts them above each other. Center cuts out the middle of each picture, Stretch shrinks the whole picture.|55|Type:Split
${pct('Center',0,50,100,'Where the dividing line is.',55,'Type:Split')}
- A Ch (Left/Upper)|${d(VID,'HDMI IN 1')}|Source on the left or at the top.|55|Type:Split
- B Ch (Right/Lower)|${d(VID,'HDMI IN 2')}|Source on the right or at the bottom.|55|Type:Split
${pct('A-Center',-25,0,25,'Moves the left picture sideways, or the upper picture up and down.',56,'Pattern:V.Center,H.Center')}
${pct('B-Center',-25,0,25,'Moves the right picture sideways, or the lower picture up and down.',56,'Pattern:V.Center,H.Center')}
- A Ch|${d(VID,'HDMI IN 1')}|Source of screen A.|56|Type:PbyP
- B Ch|${d(VID,'HDMI IN 2')}|Source of screen B.|56|Type:PbyP
- Layer Order|A/B*,B/A|Which screen lies in front where they overlap.|56|Type:PbyP
${win('A',-25)}
${win('B',25)}
- Video Memory|${d(TEN,'1','~')}|Which of the eight stored videos to play.|56|Type (video):Video Player
- Repeat|${ON}|Plays the video again and again.|56|Type (video):Video Player
- Still Memory|${d(TEN,'1','~')}|Which of the eight stored stills to show.|56|Type (video):Still
- Save Still: Mode|One Shot,Interval|One Shot saves a still when you press the button. Interval keeps saving them at a set pace.|56|Type (video):Save Still
- Save Still: Interval|${J(1,10,i=>i+' min')}|Time between two stills.|56|Save Still: Mode:Interval`;
/* sound of one input */
const eq=p=>`- EQ|${OF}|Turns the three-band tone control on.|${p}
- Mid Gain|r:-15:0*:15:0.1:dB|Middle sounds louder or softer.|${p}
- Mid Freq|f:20:500*:20000|Where the middle band is.|${p}
- Mid Q|0.5,1.0*,2.0,4.0,8.0,16.0|How wide the middle band is.|${p}
- Lo Gain|r:-15:0*:15:0.1:dB|Low sounds louder or softer.|${p}
- Lo Freq|f:20:100*:2000|Where the low band is.|${p}
- Hi Gain|r:-15:0*:15:0.1:dB|High sounds louder or softer.|${p}
- Hi Freq|f:1000:10000*:20000|Where the high band is.|${p}`;
const mute=(p,v=OF)=>`- MAIN Mute|${v}|Silences this input in the main mix, and so in the monitor mix too.|${p}
- Monitor Mute|${v}|Silences this input in the monitor mix only.|${p}
- REC Send|${LV}|How much of this input goes to the REC mix, which records sound before the mute and the fader.|${p}`;
const HPF=p=>`- HPF 75 Hz|${OF}|Removes low rumble below 75 Hz.|${p}`,MONO=p=>`- Mono|Off*,L Only,R Only,LR Mix|Sends only the left channel, only the right channel, or a mix of both to left and right.|${p}`,DG=p=>`- Digital Gain|r:-42:0*:42:0.1:dB|Raises or lowers the sound after it has become digital.|${p}`,LVL=(p,v=LV)=>`- Level|${v}|Volume of this input. It moves with the fader or knob on the panel.|${p}`,PH=p=>`- Phase|${OF}|Turns the sound wave upside down, for example when two microphones cancel each other.|${p}`;
const dyn=p=>`- Gate|${OF}|Silences the input while the sound is softer than a set level, for example hiss.|${p}
- Gate: Threshold|r:-80:-50*:0:1:dB|Sound softer than this is removed.|${p}
- Gate: Release|r:30:860*:5000:10:ms|How long it takes to go fully silent.|${p}
- Compressor|${OF}|Makes loud parts softer, so the volume stays more even.|${p}
- Compressor: Threshold|r:-50:-8*:0:1:dB|Sound louder than this is made softer.|${p}
- Compressor: Ratio|${d('1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1','2.50:1')}|How strongly the loud sound is made softer. 1.00:1 does nothing.|${p}
- Compressor: Attack|r:0:3*:100:0.1:ms|How fast it starts working when the sound gets loud.|${p}
- Compressor: Release|r:30:250*:5000:10:ms|How long it keeps working after the sound gets softer.|${p}
- Compressor: Makeup Gain|r:-40:0*:40:1:dB|Sets the volume after the compressor.|${p}`;
const PAN=p=>`- Pan|r:-50:0*:50:1:|Places the sound more to the left or to the right.|${p}`;
const PRE=[['Line Level +4dBu','Flat, for line sound at +4 dBu.'],['Line Level -10dBu','Flat, for line sound at -10 dBu.'],['Condenser Mic Speech','Makes speech on a condenser microphone clearer.'],['Condenser Mic Vocal','Improves singing on a condenser microphone.'],['Dynamic Mic Speech','Makes speech on a dynamic microphone clearer.'],['Dynamic Mic Vocal','Improves singing on a dynamic microphone.']];
const ain=i=>`@ ain.${i}|AUDIO IN ${i}|61|Sound of the AUDIO IN ${i} socket.|AUDIO IN 1 to 4
- Analog Gain|g:0*:4|Sensitivity of this input. Raise it as far as you can without the SIG/PEAK light turning red. With PAD on it runs from +4 to -38 dBu, with PAD off from -10 to -52 dBu.|61
${DG(61)}
${LVL(61)}
${PH(61)}
- PAD|${ON}|Makes the input less sensitive, for loud sound.|61
- Phantom +48 V|${OF}|Sends 48 volts to a condenser microphone.|61
${mute(61)}
${PAN(61)}
${HPF(61)}
${dyn(61)}
${eq(61)}
- Load Preset|>ain.${i}.p|Opens a list of ready-made settings for PAD, Analog Gain, HPF 75 Hz and EQ.|61
@ ain.${i}.p|LOAD PRESET (AUDIO IN ${i})|61|Ready-made settings. Loading one replaces your PAD, Analog Gain, HPF 75 Hz and EQ settings. It never switches phantom power on.|Load Preset, AUDIO IN 1 to 4
${PRE.map(([n,w])=>`- ${n}|EXEC|${w}|61`).join('\n')}`;
const hda=i=>`@ ain.h${i}|HDMI IN ${i}|63|Sound that comes in over HDMI IN ${i}.|HDMI IN 1 and 2
${MONO(63)}
${DG(63)}
${LVL(63)}
${PH(63)}
${mute(63)}
- Delay|r:0:0*:83.3:0.1:ms|Makes the sound later, to match the picture.|63
${eq(63)}`;
const bus=(k,n,p,p2)=>`@ aout.${k}|${n} Bus|${p}|Sound of the ${k=='m'?'main mix':'monitor mix, meant for the headphones'}.
- Level|${k=='m'?LV:'r:INF:0*:10:0.1:dB'}|Volume of this mix.${k=='m'?' It moves with the MAIN knob.':''}|${p}
- Mute|${OF}|Silences this mix.|${p}
- Limiter|${OF}|Keeps the mix from going over a set level.|${p}
- Limiter: Threshold|r:-40:-6*:0:1:dB|That level.|${p}
${k=='m'?`- Delay|r:0:0*:166.6:0.1:ms|Makes the whole main mix later.|${p}`:''}
${eq(p2)}`;
const AS='AUDIO IN 1,AUDIO IN 2,AUDIO IN 3,AUDIO IN 4,LINE IN,HEADSET Mic,HDMI IN 1,HDMI IN 2,USB AUDIO,PLAYER/SRT In',SEL='Off,HDMI IN 1,HDMI IN 2,STILL 1/SRT In,STILL 2,Scene A,Scene B,Scene C,Scene D,Scene E',SEC=J(1,120,i=>i+'sec');
/* the five AUDIO FUNCTION buttons. Factory values: page 67 */
const AF={1:['Auto Mixing','Magenta'],2:['Display Analog Gain','Red'],3:['Display Mute','Red'],4:['Display Delay','Green'],5:['Display Audio Setup','Cyan']};
const af=k=>`@ af.${k}|Audio Function ${k}|67|What button ${k} under AUDIO FUNCTION does.|Audio Function 1 to 5
- Assign|${d('None,Auto Mixing,Audio Player,Display Analog Gain,Display Mute,Display Delay,Display Audio Setup',AF[k][0])}|The job of the button. Auto Mixing switches the automatic mixer. Audio Player plays a sound file. The Display jobs show sound settings at the bottom of the display.|67
- LED Color|${d(LED,AF[k][1])}|Colour of the lit button.|67|Assign:Auto Mixing,Audio Player,Display Analog Gain,Display Mute,Display Delay,Display Audio Setup
- SW Mode|Momentary,Latch*|Momentary: the sound plays while you hold the button. Latch: one press starts it, the next stops it.|67|Assign:Audio Player
- Audio Memory|${TEN}|Which of the eight stored sound files to play.|67|Assign:Audio Player
- Loop|${ON}|Plays the file again and again.|67|Assign:Audio Player
- Level|r:INF:0*:0:0.1:dB|Volume of the file.|67|Assign:Audio Player
- Fade In|Off*,${J(1,100,i=>(i/10).toFixed(1)+'sec')}|How long the start takes to reach full volume.|67|Assign:Audio Player
- Fade Out|Off,${d(J(1,100,i=>(i/10).toFixed(1)+'sec'),'3.0sec')}|How long the end takes to go silent.|67|Assign:Audio Player
- Display Target (mute)|Monitor Mute - AUDIO IN*,Monitor Mute - HDMI IN,Monitor Mute - LINE IN,MAIN Mute - LINE IN|Which mute switches the button shows on the display. The two LINE IN choices also hold USB AUDIO, PLAYER/SRT In and HEADSET Mic.|67|Assign:Display Mute
- Display Target|LINE IN,USB AUDIO,PLAYER/SRT In,HEADSET Mic,MAIN Bus*,Monitor Bus|Which sound settings the button shows on the display.|67|Assign:Display Audio Setup`;
const srt=(io,p,pp)=>`- Mode|${io=='In'?'Caller*,Listener':'Caller,Listener*'}|Caller: this unit makes the connection. Listener: this unit waits for the other device to connect. The other device must be set the other way round.|${p}${io=='In'?'|SRT In:Enable':''}
- Remote IP Address|INFO:0.0.0.0|IP address of the other device.|${p}|Mode:Caller
- Remote Port|r:0:${io=='In'?5000:2000}*:65535:1:|Port number of the other device.|${p}|Mode:Caller
- Local Port|r:0:${io=='In'?2000:5000}*:65535:1:|Port number on which this unit waits.|${pp}|Mode:Listener
- Latency|r:80:80*:8000:10:ms|Time held back to repair lost data. If both devices have a different value, the larger one counts.|${p}${io=='In'?'|SRT In:Enable':''}
- Stream ID|INFO:|Must be the same as on the other device, if it uses one. You type it with a USB keyboard or in the web app.|${p}|Mode:Caller`;
const st=(id,n)=>`@ str.${id}|${n} Setting|70|What the unit switches to when you choose ${n}.|STAND BY and ON AIR Setting
- Audio Player|None*,${J(1,5,i=>'Start Audio Player AF'+i)},Stop Audio Player|Starts the sound file of an AUDIO FUNCTION button, or stops it. None leaves it as it is.|70
- Video Player|None*,${['A','B','C','D','E'].map(i=>'Start Video Player VF '+i)},Stop Audio Player|Starts the video of a VIDEO FUNCTION button, or stops it. The manual prints the last choice as Stop Audio Player and explains that it stops the video player.|70
- Video Input Select|None*,${VID},${['A','B','C','D','E'].map(i=>'Scene '+i)}|Which picture or scene goes on air.|70
- Key|None*,Off,On|Turns the key on or off.|70`;
const src=`@ vin|Video Input|51|Settings of the four picture sources.
- HDMI IN 1|>vin.1|Opens the settings of HDMI IN 1.|51
- HDMI IN 2|>vin.2|Opens the settings of HDMI IN 2.|51
- STILL 1/SRT In|>vin.s1|Opens the settings of STILL 1. This place can hold a still, a video, the USB picture or a picture from the network.|52
- STILL 2|>vin.s2|Opens the settings of STILL 2, the still that you take from a source.|53
${hin(1)}
${hin(2)}
@ vin.s1|STILL 1/SRT In|52|What the STILL 1 button shows, and how.
- SRT In|Disable*,Enable|Enable uses STILL 1 for a picture that comes over the network. Disable uses it for a still, a video or the USB picture.|52
- Type|Still*,USB VIDEO IN,Video Player|What STILL 1 shows.|52|SRT In:Disable
- Still Memory|${d(TEN,'1','~')}|Which of the eight stored stills to show.|52|Type:Still
- Start/Stop|Stop*,Start|Starts or stops receiving.|52|SRT In:Enable
${pos(52)}
${pic(52)}
${srt('In',52,53)}
- Passphrase|INFO:|Must be the same as on the other device, if it encrypts the picture. You type it with a USB keyboard or in the web app.|52|SRT In:Enable
- Use Web App|INFO:[Enter]|Shows a short web address and a QR code. On that page you can fill in the settings above from a computer or phone.|52|SRT In:Enable
@ vin.s2|STILL 2|53|Size and colours of the still that you took from a source.
${pos(53,'r:100:100*:1000:0.1:%')}
${pic(53)}
@ vout|Video Output|54|Settings of the two HDMI outputs.
- HDMI OUT MAIN|>vout.1|Opens the settings of the final picture.|54
- HDMI OUT PVW|>vout.2|Opens the settings of the second output.|54
- PVW Source|${d(VID,'HDMI IN 1')}|Which source goes to HDMI OUT PVW.|54
${hout(1,'MAIN')}
${hout(2,'PVW')}
@ fn|Scene/Video Function|55|The jobs of the buttons A to E.
${Object.keys(SF).map(k=>`- Scene/Video Function ${k}|>fn.${k}|Opens the settings of button ${k}.|55`).join('\n')}
- Scene/Video Function Copy|>fn.copy|Copies the settings of one button to another.|57
${Object.keys(SF).map(k=>sf(k)).join('\n')}
@ fn.copy|Scene/Video Function Copy|57|Copies the settings of one button to another.
- Source|${d(Object.keys(SF).map(k=>'Scene/Video Function '+k).join(),'Scene/Video Function A')}|The button to copy from.|57
- Destination|${d(Object.keys(SF).map(k=>'Scene/Video Function '+k).join(),'Scene/Video Function B')}|The button to copy to.|57
- Copy|EXEC|Copies it.|57
@ tr|Transition|58|How one picture changes into the next.
- Scene Transition|Black Fade,Mix Fade*,Motion|How scenes change. Black Fade goes through black, all screens at the same time. Mix Fade lets each screen fade by itself. Motion moves the screens to their new places.|58
- Time|r:0:1*:5:0.1:sec|How long a change takes. 0.0 cuts at once. Fading the output uses the same time.|58
- Output Fade: Off Color|Black*,White|Colour of the screen when the output is faded out.|58
- Output Fade: Audio Fade|Off,On*|Fades the sound together with the picture.|58
- PGM Direct|Off,On*|On: a source or scene goes on air as soon as you press its button. Off: you check it on the preview first and press AUTO SW/TAKE. Automatic switching only works with On.|58
@ key|Key|58|Puts a logo or a person in front of another picture by making one colour transparent.
- SW|${OF}|Turns the key on. The KEY button does the same.|58
- Key Source Ch|${d(VID,'STILL 1/SRT In','~')}|Source of the logo or video in front.|58
- Key Color|Black*,White,Green 1,Green 2,Green 3,Blue 1,Blue 2,Blue 3|The colour that becomes transparent. Black and White work on brightness, Green and Blue on colour. Try the presets 1 to 3 and keep the best.|58
- Key Level|r:0:32*:127:1:|How much becomes transparent.|58
- Key Gain|r:0:4*:16:1:|How soft the edge is.|58
- Source Zoom|r:10:100*:1000:0.1:%|Size of the logo or video.|58
- Source Scaling Type|Full*,Letterbox,Crop,Dot By Dot|${SC}|58
- Manual Size H|r:-2000:0*:2000:1:|Makes the logo or video wider or narrower.|58
- Manual Size V|r:-2000:0*:2000:1:|Makes it taller or lower.|58
- Source Pos H|r:-1920:0*:1920:1:|Moves it sideways.|58
- Source Pos V|r:-1200:0*:1200:1:|Moves it up or down.|58
@ as|Auto Switching|59|Changes the picture by itself.
- SW|${OF}|Turns automatic switching on. The AUTO SW/TAKE button does the same.|59
- Type|Auto Scan*,Video Follows Audio|Auto Scan changes at set times. Video Follows Audio shows the person who is speaking.|59
- Sequence|Normal*,Random|Normal goes from HDMI IN 1 to STILL 2 and then through scenes A to E. Random picks at random.|59|Type:Auto Scan
${VID.split(',').map(n=>`- Video Input Duration: ${n}|Off,${d(SEC,'7sec')}|How long ${n} stays. Off skips it.|59|Type:Auto Scan`).join('\n')}
${['A','B','C','D','E'].map(n=>`- Scene Duration: Scene ${n}|Off*,${SEC}|How long scene ${n} stays. Off skips it.|59|Type:Auto Scan`).join('\n')}
- Time|${d(SEC,'2sec')}|How long the unit waits after a change before it listens again.|59|Type:Video Follows Audio
- Mic A Source|${d(AS,'AUDIO IN 1')}|Which sound input counts as Mic A.|59|Type:Video Follows Audio
- Mic B Source|${d(AS,'AUDIO IN 2')}|Which sound input counts as Mic B.|59|Type:Video Follows Audio
- Mic A Sense|r:0:50*:100:1:|How easily Mic A counts as speaking. Higher reacts sooner.|59|Type:Video Follows Audio
- Mic B Sense|r:0:50*:100:1:|How easily Mic B counts as speaking.|59|Type:Video Follows Audio
- Mic A Select|${d(SEL,'HDMI IN 1')}|Picture while Mic A speaks.|59|Type:Video Follows Audio
- Mic B Select|${d(SEL,'HDMI IN 2')}|Picture while Mic B speaks.|59|Type:Video Follows Audio
- Mic A+Mic B Select|${d(SEL,'Scene B')}|Picture while both speak.|59|Type:Video Follows Audio
- Silent Select|${d(SEL,'Off')}|Picture while nobody speaks.|59|Type:Video Follows Audio
@ imp|Import|60|Copies stills, videos and sound files to the SD card, and takes a still from a source.
- Import Still File|>imp.s|Opens the page for stills.|60
- Import Video File|>imp.v|Opens the page for videos.|60
- Import Audio File|>imp.a|Opens the page for sound files.|60
- Input Capture|>imp.c|Opens the page that takes a still for STILL 2.|60
@ imp.s|Import Still File|60|Copies a still to one of eight places on the SD card.
- Still Memory|${d(TEN,'1','~')},Safety Image|The place to use. An asterisk marks a place that is taken. Safety Image is the still that hides your stream in an emergency.|60
- Import from Internal|EXEC|Shows the sample stills that are stored in the unit.|60
- Import from USB Memory|INFO:[Enter]|Shows the stills on the USB flash drive.|60
- Delete Still Memory|EXEC|Deletes the still in this place.|60
@ imp.v|Import Video File|60|Copies a video to one of eight places on the SD card.
- Video Memory|${d(TEN,'1','~')}|The place to use. An asterisk marks a place that is taken.|60
- Start Time|INFO:|Where playing starts. It appears once this place holds a video.|60
- End Time|INFO:|Where playing ends. It appears once this place holds a video.|60
- Import from USB Memory|INFO:[Enter]|Shows the videos on the USB flash drive.|60
- Import from SD Card (rec)|INFO:[Enter]|Shows the videos that you recorded on the SD card.|60
- Delete Video Memory|INFO:[Exec]|Deletes the video in this place.|60
@ imp.a|Import Audio File|60|Copies a sound file to one of eight places on the SD card.
- Audio Memory|${d(TEN,'1','~')}|The place to use. An asterisk marks a place that is taken.|60
- Import from Internal|EXEC|Shows the sample sounds that are stored in the unit.|60
- Import from USB Memory|INFO:[Enter]|Shows the sound files on the USB flash drive.|60
- Delete Audio Memory|EXEC|Deletes the sound file in this place.|60
@ imp.c|Input Capture|60|Takes a still from a source and gives it to STILL 2. It is lost when you turn the unit off.
- Capture Source|HDMI IN 1*,HDMI IN 2,STILL 1/SRT In|The source to take it from.|60
- Execute|EXEC|Takes the still. All sound stops while the unit does this.|60
@ ain|Audio Input|61|Sound of every input.
${N(1,4,i=>`- AUDIO IN ${i}|>ain.${i}|Opens the settings of the AUDIO IN ${i} socket.|61`).join('\n')}
- LINE IN|>ain.l|Opens the settings of AUDIO IN 5/L and 6/R.|62
- HEADSET Mic|>ain.hs|Opens the settings of the headset microphone.|62
- Analog Mix|>ain.am|Opens the delay for all analog inputs together.|63
- HDMI IN 1|>ain.h1|Opens the sound settings of HDMI IN 1.|63
- HDMI IN 2|>ain.h2|Opens the sound settings of HDMI IN 2.|63
- PLAYER/SRT In|>ain.pl|Opens the settings for sound files, videos and network sound.|63
- USB AUDIO|>ain.u|Opens the settings for sound from USB VIDEO IN.|64
${N(1,4,ain).join('\n')}
@ ain.l|LINE IN|62|Sound of the sockets AUDIO IN 5/L and 6/R.
${MONO(62)}
${DG(62)}
${LVL(62)}
${PH(62)}
${mute(62)}
${HPF(62)}
${eq(62)}
@ ain.hs|HEADSET Mic|62|Sound of the headset microphone.
- Analog Gain|g:18*:-10|Sensitivity of the headset microphone, from -10 to -52 dBu.|62
${DG(62)}
${LVL(62,'r:INF:0*:10:0.1:dB')}
${PH(62)}
${mute(62,ON)}
${PAN(62)}
${HPF(62)}
${dyn(62)}
${eq(63)}
@ ain.am|Analog Mix|63|AUDIO IN 1 to 4, LINE IN and the headset microphone together.
- Delay|r:0:0*:166.6:0.1:ms|Makes the sound later, to match the picture.|63
${hda(1)}
${hda(2)}
@ ain.pl|PLAYER/SRT In|63|Sound of the files on the SD card and of the network input.
${DG(63)}
${LVL(63)}
${mute(63)}
${eq(63)}
@ ain.u|USB AUDIO|64|Sound that comes in over USB VIDEO IN.
${DG(64)}
${LVL(64)}
${PH(64)}
${mute(64)}
${HPF(64)}
${dyn(64)}
${eq(64)}
@ aout|Audio Output|65|Sound of every output.
- Bus Select|>aout.b|Opens the choice of mix for each output.|65
- MAIN Bus|>aout.m|Opens the settings of the main mix.|65
- Monitor Bus|>aout.o|Opens the settings of the monitor mix.|65
- Test Tone|>aout.t|Opens the test tone.|66
@ aout.b|Bus Select|65|Which mix goes to which output. MAIN is the main mix. Monitor is the main mix with its own mutes. REC records every input before its mute and fader.
${[['HDMI OUT MAIN','HDMI OUT MAIN'],['HDMI OUT PVW','HDMI OUT PVW'],['LINE OUT','the LINE OUT sockets'],['PHONES','the headphones'],['VIDEO REC/STREAM','the stream and the video recording']].map(([n,w])=>`- ${n}|${n=='PHONES'?'MAIN Bus,Monitor Bus*,REC Bus,Test Tone':'MAIN Bus*,Monitor Bus,REC Bus,Test Tone'}|The mix for ${w}.|65`).join('\n')}
- AUDIO REC|MAIN Bus*,Monitor Bus,REC Bus,Test Tone|The mix for the sound recording (WAV).|65
${bus('m','MAIN',65,65)}
${bus('o','Monitor',65,66)}
@ aout.t|Test Tone|66|A steady tone for setting volumes.
- Test Tone|Off,L:1k+R:1k,L:1k+R:2k|Which tone you hear on the left and on the right. 1k is 1 kHz, 2k is 2 kHz.|66
- Level|r:INF:-20*:0:0.1:dB|How loud the tone is.|66
@ afv|Audio Follows Video|66|Lets the sound change together with the picture. It does not work while Auto Switching is set to Video Follows Audio.
${VID.split(',').map(n=>`- Audio Follow SW: ${n}|${ON}|On: you only hear the sound that belongs to ${n} while its picture is chosen. Off: you always hear it.|66`).join('\n')}
${AS.split(',').map(n=>`- Video Source Select: ${n}|Off*,${VID}|Which picture ${n} belongs to. You hear it only while that picture is chosen. Off: you always hear it.|66`).join('\n')}
@ am|Auto Mixing|66|Sets the volumes of the microphones for you.
- SW|${OF}|Turns the automatic mixer on.|66
${['AUDIO IN 1','AUDIO IN 2','AUDIO IN 3','AUDIO IN 4','HEADSET Mic'].map(n=>`- ${n}|${ON}|Whether the automatic mixer also controls ${n}. Turn it off for music.|66`).join('\n')}
${['AUDIO IN 1','AUDIO IN 2','AUDIO IN 3','AUDIO IN 4','HEADSET Mic'].map(n=>`- Weight: ${n}|r:0:100*:100:1:%|How important ${n} is. The higher, the more it stands out. 0% makes it silent.|66`).join('\n')}
@ af|Audio Function|67|The jobs of the AUDIO FUNCTION buttons 1 to 5.
${N(1,5,k=>`- Audio Function ${k}|>af.${k}|Opens the settings of button ${k}.|67`).join('\n')}
- Audio Function Copy|>af.copy|Copies the settings of one button to another.|67
${N(1,5,af).join('\n')}
@ af.copy|Audio Function Copy|67|Copies the settings of one button to another.
- Source|${d(J(1,5,k=>'Audio Function '+k),'Audio Function 1')}|The button to copy from.|67
- Destination|${d(J(1,5,k=>'Audio Function '+k),'Audio Function 2')}|The button to copy to.|67
- Copy|EXEC|Copies it.|67
@ net|Network|68|The connection to the network.
- Priority|LAN*,Tethering|What to use first for streaming when both are connected: the network cable or your phone.|68
- LAN Setup|>net.l|Opens the address settings.|68
- Start Tethering/Stop Tethering|EXEC|Starts or stops using the connection of the phone on USB CONTROL.|68
- Network Information|>net.i|Shows the present addresses.|68
- MAC Address|INFO:--:--:--:--:--:--|Shows the fixed network number of the unit.|68
@ net.l|LAN Setup|68|How the unit gets its network address.
- Configure|Using DHCP*,Manually|Using DHCP: your network gives the address. Manually: you type it yourself.|68
${[['IP Address','Address of the unit.'],['Subnet Mask','Mask of your network.'],['Default Gateway','Address of the router.'],['DNS Server','Address of the name server.']].map(([n,w])=>`- ${n}|INFO:---.---.---.---|${w}|68|Configure:Manually`).join('\n')}
@ net.i|Network Information|68|Shows the present network data. You cannot change them here.
- Link Status|INFO:|Whether there is a connection.|68
${['IP Address','Subnet Mask','Default Gateway','DNS Server'].map(n=>`- ${n}|INFO:---.---.---.---|The ${n} in use.|68`).join('\n')}
@ str|Stream|69|Where and how you stream.
- SRT Out|Disable*,Enable|Enable streams over SRT to a device on the network. Disable streams to the services RTMP 1 and 2.|69
- Service RTMP 1|>str.1|Opens the first streaming service.|69|SRT Out:Disable
- Service RTMP 2|>str.2|Opens the second streaming service.|69|SRT Out:Disable
- Service SRT|>str.s|Opens the SRT settings.|69|SRT Out:Enable
- Encode Profile|High*,Main,Baseline|Kind of H.264 compression.|69
- Encode Mode|Resolution,Motion~|Resolution suits slides and other calm pictures. Motion suits sports and games.|69
- Video Bitrate|r:1000:6000*:20000:100:kbps|Amount of data for the picture. More looks better and needs a faster connection. The manual advises a connection of about twice this value.|69
- Audio Bitrate|${d('32kbps,48kbps,64kbps,96kbps,128kbps,160kbps,192kbps,224kbps,256kbps,320kbps,384kbps','128kbps')}|Amount of data for the sound.|69
- Stream Delay|Off*,${J(1,12,i=>i*5+'sec')}|Sends the stream later. Within that time you can hide a mishap with the safety image.|69
- STAND BY Setting|>str.sb|Opens what happens when you choose STAND BY.|70
- ON AIR Setting|>str.oa|Opens what happens when you choose ON AIR.|70
${N(1,2,i=>`@ str.${i}|Service RTMP ${i}|69|The ${i==1?'first':'second'} streaming service.|Service RTMP 1 and 2
- Service RTMP|Off*,Custom,YouTube Live,Facebook Live,Twitch|The service to stream to. Custom is any other RTMP server.|69
- URL|INFO:|Web address of the streaming server. The web app fills it in, or you type it with a USB keyboard.|69|Service RTMP:Custom,YouTube Live,Facebook Live,Twitch
- Stream Key|INFO:|The secret key of your stream. The web app fills it in, or you type it with a USB keyboard.|69|Service RTMP:Custom,YouTube Live,Facebook Live,Twitch
- Use Web App|EXEC|Shows a short web address and a QR code. On that page you log in and send the settings to the unit.|69|Service RTMP:Custom,YouTube Live,Facebook Live,Twitch`).join('\n')}
@ str.s|Service SRT|69|Streams to a device on the network.
${srt('Out',69,69)}
- Encryption|None*,AES-128,AES-192,AES-256|Scrambles the picture. The other device must use the same method.|69
- Passphrase|INFO:|Password for the encryption. The other device must use the same one.|69|Encryption:AES-128,AES-192,AES-256
- Use Web App|INFO:[Enter]|Shows a short web address and a QR code for filling in these settings.|69
${st('sb','STAND BY')}
${st('oa','ON AIR')}
@ rec|Record|70|What is recorded on the SD card. Recording starts and stops together with the stream.
- AUDIO REC (WAV)|${OF}|Records the sound as a WAV file.|70
- VIDEO REC (MP4)|${OF}|Records the picture as an MP4 file.|70
@ sd|SD Card/USB Memory|70|Removes and prepares cards and drives, and stores your settings.
- SD Card: Access Type|A*,B|Try the other type if the unit does not recognise your SD card. It takes effect the next time you turn the unit on.|70
- SD Card: Eject|EXEC|Do this before you take out the SD card while the unit is on.|70
- SD Card: Format|EXEC|Prepares a new SD card. Everything on it is lost.|70
- SD Card: Speed Test|INFO:[Exec]|Measures how fast the unit can write to the SD card.|70
- USB Memory: Eject|INFO:[Exec]|Do this before you take out the USB flash drive while the unit is on.|70
- Load Settings|>sd.l|Shows the settings files on the SD card and loads one.|70
- Save Settings|>sd.o|Saves your settings over an existing file on the SD card.|70
- Save Settings as|>sd.s|Saves your settings in a new file on the SD card.|70
- Delete Settings|>sd.d|Deletes a settings file from the SD card.|70
@ sd.s|Save Setting as|70|Saves your settings in a new file.
- File Name|INFO:Backup_0001.sr20|Name of the file. Backup_0001.sr20 is the name in the picture on page 48.|70
- Save|EXEC|Saves the file.|70
@ sd.o|Save Settings from SD Card|70|Choose the file to replace.
@ sd.l|Load Settings from SD Card|70|Choose the file to load.
@ sd.d|Delete Settings|70|Choose the file to delete.
@ sys|System|71|Settings of the unit itself.
- Frame Rate|59.94 Hz*,50 Hz|How many pictures per second the unit works with.|71
- Stream/Rec Mode|Standard*,High Quality,SRT In Only|Standard can do everything, up to 1080p29.97 and 10,000 kbps. High Quality streams and records up to 1080p59.94 and 20,000 kbps, but without USB video, video playback and SRT input. SRT In Only receives SRT up to 1080p60 and 20,000 kbps, but does not stream, record or play video.|71
- Stream/Rec Format|1080p59.94,1080p50,1080p29.97,720p59.94,720p29.97,1080p25,720p50,720p25|Size and speed of the stream and recording. The 59.94 and 29.97 formats belong to Frame Rate 59.94 Hz, the others to 50 Hz. 1080p59.94 and 1080p50 need Stream/Rec Mode High Quality.|71
- USB VIDEO IN Mode|Video Only*,Audio Only|What comes in over USB VIDEO IN: only picture, or only sound.|71
- Date & Time Settings|>sys.t|Opens the clock.|71
- Test Pattern|Off*,75% Color Bar,100% Color Bar,Ramp,Step,Hatch|A test picture for adjusting screens. It is always off after switching on.|71
- Auto Input Detect|${OF}|Changes to another picture by itself when the one on air disappears. It does not work with scenes.|71
- Panel Lock|>sys.l|Opens the choice of controls to lock.|72
- LED Dimmer|${TEN}|Brightness of the lights.|72
- LCD Dimmer|${TEN}|Brightness of the display.|72
- Auto Off|${OF}|Turns the unit off after 20 minutes without use, picture, connected screen, stream or recording.|72
- Shut Down|EXEC|Closes the unit down. Do this when you switch it with a power strip.|72
- Factory Reset|EXEC|Puts all settings back to the factory state. Imported stills, videos and sounds stay.|72
- Version|INFO:|Version of the software in the unit.|72
@ sys.t|Date & Time Settings|71|The clock. It names your recordings.
- Configure|Manual,Using NTP*|Using NTP takes the time from the internet. Manual lets you set it.|71
- Time Zone|INFO:|Your time zone. The picture in the manual shows UTC.|71
- Date Format|Month/Day/Year,Day/Month/Year,Year / Month / Day~|How the date is written.|71
- NTP Server|INFO:|The time server on the internet. The picture in the manual shows 0.pool.ntp.org.|71
- Manual|INFO:[Enter]|Opens a page where you set date and time.|71|Configure:Manual
@ sys.l|Panel Lock|72|Chooses which controls are locked. Hold VALUE and MENU together for three seconds to lock or unlock.
${[['All','Everything below together.'],['MENU','The MENU button.'],['VALUE','The VALUE/CURSOR knob.'],['F1-F4','The knobs F1 to F4.'],['AUDIO REC/VIDEO REC/STREAM','These three buttons.'],['REC/ON AIR','The REC/ON AIR button.'],['Video INPUT','The four large INPUT buttons.'],['SCENE/VIDEO FUNCTION','The buttons A to E.'],['AUTO SW','The AUTO SW/TAKE button.'],['KEY','The KEY button.'],['AUDIO FUNCTION','The buttons 1 to 5.'],['Audio SETUP','All SETUP buttons.'],['Audio MUTE','The six MUTE buttons.'],['Audio Knob','The knobs LINE IN, USB AUDIO, PLAYER and MAIN.'],['Audio Fader','The six faders.']].map(([n,w])=>`- ${n}|${OF}|${w}|72`).join('\n')}`;
const pages={};let c;const mk=x=>x.replace(/[*~]$/,'');
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],at:f[4]||'',items:[]};continue}
 const o={n:f[0],what:f[2],p:+f[3]};let r=f[1];if(r==null||!(o.p>50&&o.p<73)||!o.what||f.length>5)throw Error('menu line '+l);
 if(f[4]){const i=f[4].lastIndexOf(':');o.when=[f[4].slice(0,i),f[4].slice(i+1).split(',')]}
 const st=x=>{if(x=='')return;const v=/^INF/.test(x)?-80.1:parseFloat(x);if(x.endsWith('*'))o.def=v;else o.pic=v};
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5)}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',inf:q[1]=='INF',min:q[1]=='INF'?-80.1:+q[1],max:+q[3],step:+q[4],u:q.slice(5).join(':')});st(q[2])}
 else if(r.startsWith('f:')){const q=r.split(':');Object.assign(o,{t:'range',hz:1,min:+q[1],max:+q[3],u:'Hz'});st(q[2])}
 else if(r.startsWith('g:')){const q=r.split(':');Object.assign(o,{t:'range',gain:+q[2],min:0,max:42,step:1,u:'dBu'});st(q[1])}
 else{const a=r.split(','),i=a.findIndex(x=>/[*~]$/.test(x));o.t='opt';o.o=a.map(mk);if(i>=0)o[a[i].endsWith('*')?'def':'pic']=o.o[i];if(i<0){o.pic=o.o[0];o.no=1}}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items){if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);if(o.when&&!q.items.some(x=>x.n==o.when[0]&&o.when[1].every(v=>x.o.includes(v))))throw Error('when '+q.id+' '+o.n)}
const cats=['vin','vout','fn','tr','key','as','imp','ain','aout','afv','am','af','net','str','rec','sd','sys'];
/* values as the pictures write them: 100.0%, 1.0sec, 0.0dB, -50dB, +4dBu, 6,000kbps, Center */
const fmt=(o,v,pad)=>{if(v==null)return '';if(o.t!='range')return v;if(o.gain!=null){const g=(o.gain==4&&pad===0?-10:o.gain)-v;return (g>0?'+':'')+g+'dBu'}if(o.n=='Pan')return v==0?'Center':(v<0?'L':'R')+Math.abs(v);if(o.inf&&v<=-80.05)return '-INFdB';if(o.hz)return v>=1000?(v/1000).toPrecision(3)+'kHz':v>=100?v.toFixed(0)+'Hz':v.toPrecision(3)+'Hz';return (o.step<1?v.toFixed(1):o.u=='kbps'?v.toLocaleString('en-US'):String(v))+o.u};
const start=o=>o.def!=null?` Default: ${fmt(o,o.def)}.`:!o.no&&o.pic!=null?` The manual prints no default; its picture shows ${fmt(o,o.pic)}.`:' The manual prints no default.';
window.SR20MENU={pages,cats,fmt,opts:o=>o.gain!=null?`${fmt(o,0)} to ${fmt(o,42)}.${start(o)}`:o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+'.'+start(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+start(o):o.t=='exec'?'Press VALUE to run it':''};
}
