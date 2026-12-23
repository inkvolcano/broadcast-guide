/* Roland VR-1HD menu, from the Reference Manual, pages 32 to 47. Used by the guide and by the practice panel.
   @ id|title|page|what|at       one menu page. The id starts with the main menu it belongs to; at = which of the similar pages this one stands for
   - Name|values|what|page|when  when = "Item:a,b" (only for those values of another line). A name like "PinP: WINDOW CH" is shown on the screen without the part before the colon
   values: a,b*,c (* = default)   r:min:start:max:step:unit (min INF = silent)   f:min:start:max (a frequency in Hz)
   >id opens a page   EXEC   INFO:text   LIST opens a list   =id/Name the same setting as on another page */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),J=(a,b,f)=>N(a,b,f).join(','),L=(a,f)=>a.map(f).join('\n');
const d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(','),OF='OFF*,ON',ON='OFF,ON*',LV='r:INF:0*:10:0.1:dB',LVN='r:INF:INF*:10:0.1:dB',DG=(v=0)=>`r:-42:${v}*:42:0.1:dB`,P='%',IN='INPUT 1,INPUT 2,INPUT 3',DL='r:0:0*:500:0.1:ms';
const KSW=d('UNCHANGED,OFF (BEFORE TR),OFF (AFTER TR),ON (BEFORE TR),ON (AFTER TR)','UNCHANGED'),KT='BEFORE TR: at the moment the change starts. AFTER TR: when the change is finished.',CS='RGB 0-255*,RGB 16-235,YCC';
const pic=(p,i='')=>L(['BRIGHTNESS|Lighter or darker.','CONTRAST|More or less difference between light and dark.','SATURATION|Stronger or paler colours.','RED|More or less red.','GREEN|More or less green.','BLUE|More or less blue.'],x=>{const [n,w]=x.split('|');return `- ${n}|r:-64:0*:64:1:|${w}|${p}`});
const SC='FULL*,LETTERBOX,CROP,DOT BY DOT',SCW='How the picture is made to fit. FULL fills the screen and may change the shape. LETTERBOX shows everything in its own shape. CROP fills the screen in its own shape and cuts off the rest. DOT BY DOT does not scale.';
const size=(p,s)=>`- MANUAL SIZE H|r:-2000:0*:2000:1:|Fine width of the picture. How far it goes depends on the format.|${p}
- MANUAL SIZE V|r:-2000:0*:2000:1:|Fine height of the picture. How far it goes depends on the format.|${p}
- ${s}POSITION H|r:-1920:0*:1920:1:|Moves the picture sideways.|${p}
- ${s}POSITION V|r:-1200:0*:1200:1:|Moves the picture up or down.|${p}`;
const zoom=(p,n='ZOOM')=>`- ${n}|r:10:100*:1000:0.1:%|Size of the picture. A still in the unit cannot be made smaller than it is.|${p}`;
const inp=i=>`@ vin.${i}|VIDEO INPUT ${i}|32|What button INPUT ${i} shows, and how that picture looks.|INPUT 1 to 3
- STATUS|INFO:|Shows the format that comes in. Without a signal it says NO SIGNAL, without a still NO IMAGE.|32
- INPUT SOURCE|HDMI*,STILL IMAGE 1,STILL IMAGE 2,BLACK,WHITE,GRAY,GREEN,BLUE|What this button shows: its HDMI connector, a still picture in the unit, or one plain colour.|32
- EDID|DEFAULT*,720p,1080i,1080p,1024x768,1280x800,1366x768,1280x1024,1400x1050,1600x1200,1920x1080,1920x1200|What the unit tells the connected device about the formats it takes. DEFAULT offers all formats. The change works after you press VALUE.|32
${zoom(32)}
- SCALING TYPE|${SC}|${SCW}|32
${size(32,'')}
${pic(32)}
- COLOR SPACE|RGB 0-255,RGB 16-235,YCC SD,YCC HD,AUTO*|How the colours of the source are read. AUTO picks the right one.|32
- FLICKER FILTER|${OF}|Reduces flicker in the picture.|32
- KEY SW|${KSW}|Turns the key on or off by itself when you switch to this input. ${KT}|32`;
const wn=(k,n,p,x)=>L([['POSITION H','r:-100:'+x[0]+':100:0.1:%','Moves '+n+' sideways.'],['POSITION V','r:-100:'+x[1]+':100:0.1:%','Moves '+n+' up or down.'],['ASPECT','1:1,4:3,3:2,16:9*','Shape of '+n+'.'],['SIZE','r:10:'+x[2]+':100:0.1:%','Size of '+n+'.'],['CROPPING H','r:0:0*:100:0.1:%','Cuts '+n+' narrower.'],['CROPPING V','r:0:0*:100:0.1:%','Cuts '+n+' lower.']],([a,v,w])=>`- ${k.replace('#',a)}|${v}|${w}|${p}`);
const vw=(k,n,p)=>L([['VIEW POSITION H','r:-100:0*:100:0.1:%','Moves the video inside '+n+' sideways.'],['VIEW POSITION V','r:-100:0*:100:0.1:%','Moves the video inside '+n+' up or down.'],['VIEW ZOOM','r:100:100*:1000:0.1:%','Zooms in on the video inside '+n+'.']],([a,v,w])=>`- ${k.replace('#',a)}|${v}|${w}|${p}`);
/* factory scenes, page 35: type, background, window, position, or split pattern, centre, A, B. Values that the table does not give for a scene (it has another type) stay blank */
const FS={A:['PinP','INPUT 1','INPUT 2',28.5],B:['PinP','INPUT 1','INPUT 3',-28.5],C:['SPLIT','V.CENTER',50,'INPUT 1','INPUT 2'],D:['SPLIT','H.CENTER',50,'INPUT 1','INPUT 2'],E:['SPLIT','V.CENTER',31.6,'INPUT 3','INPUT 2']};
const W=(l,t)=>l.split('\n').map(x=>x+'|TYPE:'+t).join('\n');
const scn=k=>{const f=FS[k],pp=f[0]=='PinP',D=(v)=>v+'*',b=x=>x;return `@ scn.${k}|SCENE ${k}|34|Layout that button SCENE ${k} calls up.|SCENE A to E
- TYPE|${d('PinP,SPLIT,PbyP',f[0])}|Kind of layout. PinP puts one picture as an inset over another. SPLIT divides the screen in two. PbyP puts two windows beside each other; you place and size each one.|34
- KEY SW|${KSW}|Turns the key on or off by itself when you call up this scene. ${KT}|34
${W(`- PinP: BACKGROUND CH|${pp?d(IN,f[1]):IN}|The picture behind.|34
- PinP: WINDOW CH|${pp?d(IN,f[2]):IN}|The picture in the inset.|34
${pp?wn('PinP: WINDOW #','the inset',34,[D(f[3]),D(f[3]),'30*']):wn('PinP: WINDOW #','the inset',34,['','','']).replace(/\*/g,'')}
${pp?vw('PinP: #','the inset',34):vw('PinP: #','the inset',34).replace(/\*/g,'')}`,'PinP')}
${W(`- SPLIT: PATTERN|${d('V.CENTER,H.CENTER,V.STRETCH,H.STRETCH',pp?'':f[1])}|V puts the pictures left and right, H above each other. CENTER cuts the middle out of each picture, STRETCH squeezes the whole picture.|34
- SPLIT: CENTER|r:0:${pp?'':D(f[2])}:100:0.1:%|Where the screen is divided.|34
- SPLIT: A CH(LEFT/UPPER)|${pp?IN:d(IN,f[3])}|The picture on the left or on top.|34
- SPLIT: B CH(RIGHT/LOWER)|${pp?IN:d(IN,f[4])}|The picture on the right or below.|34
- SPLIT: A-CENTER|r:-25:${pp?'':'0*'}:25:0.1:%|With a CENTER pattern: shifts the picture on the left or on top.|34
- SPLIT: B-CENTER|r:-25:${pp?'':'0*'}:25:0.1:%|With a CENTER pattern: shifts the picture on the right or below.|34`,'SPLIT')}
${W(`- PbyP: A CH|${d(IN,'INPUT 1')}|The picture in window A.|35
- PbyP: B CH|${d(IN,'INPUT 2')}|The picture in window B.|35
- PbyP: LAYER ORDER|A/B*,B/A|Which window lies in front.|35
${wn('PbyP: A #','window A',35,['-25*','0*','50*'])}
${vw('PbyP: A #','window A',35)}
${wn('PbyP: B #','window B',35,['25*','0*','50*'])}
${vw('PbyP: B #','window B',35)}`,'PbyP')}`};
/* sound */
const vol=(p,o)=>`- DIGITAL GAIN|${DG(o.dg||0)}|Sensitivity of this input, after it was made digital.|${p}
- LEVEL|${LV}|Volume of this input.|${p}
- MUTE|${OF}|Silences this input for the moment.|${p}
- SOLO|${OF}|Lets you hear only this input in the headphones. Other outputs do not change.|${p}${o.loop?`
- LOOP-BACK|${ON}|Sends the sound of the computer back to the computer, mixed with the rest.|${p}`:''}
- REVERB SEND|${LV}|How much of this sound goes to the reverb.|${p}
- AUX SEND|${LV}|How much of this sound goes to the AUX bus.|${p}${o.nodl?'':`
- DELAY|${DL}|Makes the sound later, to match the picture.|${p}`}`;
const eqp=(id,n,p)=>`@ ${id}.q|EQ|${p}|Equalizer: high, middle and low sounds louder or softer.|${n}
- SW|${OF}|Turns the equalizer on.|${p}
- HI|r:-15:0*:15:0.1:dB|High sounds louder or softer.|${p}
- HI FREQ|f:1000:10000*:20000|Where the high band is.|${p}
- MID|r:-15:0*:15:0.1:dB|Middle sounds louder or softer.|${p}
- MID FREQ|f:20:500*:20000|Where the middle band is.|${p}
- MID Q|r:0.5:1*:16:0.1:|How wide the middle band is.|${p}
- LO|r:-15:0*:15:0.1:dB|Low sounds louder or softer.|${p}
- LO FREQ|f:20:100*:500|Where the low band is.|${p}`;
const EQ=(id,p)=>`- EQ|>${id}.q|Opens the equalizer. Behind it you see whether it is on.|${p}`;
const mic=i=>`@ ain.m${i}|INPUT MIC ${i}|38|Sound of the MIC ${i} jack.|MIC 1 and 2
- HEAD AMP GAIN|r:0:36*:64:1:dB|Sensitivity of the microphone input. Raise it as far as possible without the SIG/PEAK light turning red at the loudest voice.|38
${vol(38,{})}
- PAN|LEFT,CENTER*,RIGHT|Puts the microphone more to the left or to the right. The steps between are not printed.|38
- HOWLING CANCELLER|${OF}|Suppresses feedback when a microphone comes near a speaker.|38
- DYNAMICS|>ain.m${i}.d|Opens the noise gate and the compressor. Behind it you see whether one is on.|38
${EQ('ain.m'+i,38)}
- HPF 75Hz|${OF}|Removes low rumble below 75 Hz.|38
- LOAD PRESET|LIST|Six ready-made sounds for a microphone. Loading one overwrites the high-pass filter and the equalizer.|38
- PHANTOM +48V|INFO:|Shows whether the PHANTOM switch on the left side is on.|38
@ ain.m${i}.d|DYNAMICS|38|Noise gate and compressor of MIC ${i}.|MIC 1 and 2, DYNAMICS
- GATE|${OF}|Silences the microphone while the sound is softer than a set level, for example hiss.|38
- GATE THRESHOLD|r:-80:-50*:0:0.1:dB|Sound softer than this is removed.|38
- GATE RELEASE|r:30:860*:5000:10:ms|How long it takes to go fully silent.|38
- COMP/LMT|${OF}|Turns the compressor or the limiter on.|38
- COMP/LMT TYPE|COMP1*,COMP2,LIMITER|COMP1 suits music. COMP2 works faster and suits speech. LIMITER prevents distortion from sudden loud sounds.|38
- COMP/LMT THRESHOLD|r:-80:-50*:0:0.1:dB|Sound louder than this is made softer.|38
${eqp('ain.m'+i,'MIC 1 and 2, EQ',38)}`;
const bus=(id,n,p,x)=>`- LEVEL|${x?LVN:LV}|Volume of this ${id=='u'?'output':'bus'}.|${p}
- MUTE|${OF}|Silences it for the moment.|${p}`;
const lim=p=>`- LIMITER|${OF}|Keeps the mixed sound from going over a set level.|${p}
- LIMITER THRESHOLD|r:-40:-6*:0:0.1:dB|That level.|${p}`;
/* AUDIO EFFECTS, pages 43 and 44. Factory values of the four buttons: table on page 44 */
const AS=['NONE','VOICE CHANGER','PLAYBACK(BGM/SE)','REVERB','MUTE','SOLO'],COL='RED,GREEN,YELLOW,BLUE,MAGENTA,CYAN',FX={1:['VOICE CHANGER','MAGENTA'],2:['PLAYBACK(BGM/SE)','CYAN','BriskAfternoon','ON*','3'],3:['PLAYBACK(BGM/SE)','BLUE','Applause','OFF*','1'],4:['REVERB','YELLOW']};
const CH='HDMI 1,HDMI 2,HDMI 3,MIC 1*,MIC 2,LINE,USB FROM PC',FT='OFF,'+J(1,100,i=>(i/10).toFixed(1)+'sec');
const fx=i=>{const f=FX[i],pl=f[0][0]=='P';return `@ fx.${i}|AUDIO EFFECTS ${i}|43|What button AUDIO EFFECTS ${i} does.|EFFECTS 1 to 4
- ASSIGN|${d(AS.join(','),f[0])}|The job of this button. VOICE CHANGER changes the voice of a microphone. PLAYBACK plays a music file or a sound effect. REVERB adds echo. MUTE silences a sound, SOLO lets you hear one sound in the headphones.|43
- SW|${OF}|Turns the effect on or off, just like the button.|43|ASSIGN:${AS.slice(1)}
- SW MODE|MOMENTARY,LATCH*|LATCH: each press switches on or off. MOMENTARY: on only while you hold the button.|43|ASSIGN:${AS.slice(1)}
- TARGET|MIC 1*,MIC 2|Which microphone is changed.|43|ASSIGN:VOICE CHANGER
- PITCH|r:-12:12*:12:1:+|Higher or lower in steps of a semitone. 0 is the original pitch.|43|ASSIGN:VOICE CHANGER
- FORMANT|r:-10:4*:10:1:+|Character of the voice: minus is more masculine, plus is more feminine, 0 is the original voice.|43|ASSIGN:VOICE CHANGER
- ROBOT|${OF}|Holds the voice at one pitch, like a robot.|43|ASSIGN:VOICE CHANGER
- MIX|r:0:100*:100:1:|Balance between the original voice (0) and the changed voice (100).|43|ASSIGN:VOICE CHANGER
- AUDIO ASSIGN|LIST|The music file that this button plays: one of the two samples in the unit, or a WAV file on a USB flash drive.|43|ASSIGN:PLAYBACK(BGM/SE)
- PLAYBACK: LEVEL|r:INF:${pl?'0*':''}:10:0.1:dB|Volume of the music file.|43|ASSIGN:PLAYBACK(BGM/SE)
- LOOP|${pl?d('OFF,ON',f[3].slice(0,-1)):'OFF,ON'}|Starts the file again when it has ended.|43|ASSIGN:PLAYBACK(BGM/SE)
- FADE IN|${pl?FT.replace('OFF','OFF*'):FT}|How long the file takes to come up.|43|ASSIGN:PLAYBACK(BGM/SE)
- FADE OUT|${pl?FT.replace(','+(+f[4]).toFixed(1)+'sec',x=>x+'*'):FT}|How long the file takes to go away.|43|ASSIGN:PLAYBACK(BGM/SE)
- REVERB: LEVEL|r:INF:-20*:10:0.1:dB|How much reverb you hear in total.|44|ASSIGN:REVERB
- TIME|r:0:0.5*:5:0.1:sec|How long the reverb rings on.|44|ASSIGN:REVERB
- TYPE|ROOM*,HALL|ROOM sounds like a room, HALL like a concert hall.|44|ASSIGN:REVERB
- MUTE: CH|${CH},USB STREAM,AUX,MAIN|Which sound is silenced.|44|ASSIGN:MUTE
- SOLO: CH|${CH}|Which sound you hear in the headphones.|44|ASSIGN:SOLO
- LED COLOR|${d(COL,f[1])}|Colour of the button when it is on.|43|ASSIGN:${AS.slice(1)}`};
const SCS=['A','B','C','D','E'],SEL='OFF,INPUT 1,INPUT 2,INPUT 3,'+SCS.map(k=>'SCENE '+k),DUR=J(1,120,i=>i+'sec');
const LSI=[['MIC 1','ain.m1'],['MIC 2','ain.m2'],['LINE','ain.l'],['HDMI 1','ain.h1'],['HDMI 2','ain.h2'],['HDMI 3','ain.h3'],['USB FROM PC','ain.u'],['PLAYBACK(BGM/SE)','ain.p']];
const src=`
@ vin|VIDEO INPUT|32|What the three INPUT buttons show, and how those pictures look.
${L([1,2,3],i=>`- INPUT ${i}|>vin.${i}|Settings of button INPUT ${i}.|32`)}
${L([1,2,3],inp)}
@ vout|VIDEO OUTPUT|33|Format and look of the outputs.
- OUTPUT FORMAT|720p,1080i,1080p*,1024x768,1280x800,1366x768,1280x1024,1400x1050,1600x1200,1920x1080,1920x1200|Format of MAIN and MONITOR (MENU). After the change you have ten seconds to answer YES; otherwise the old format comes back.|33
- USB FORMAT|1920x1080/29.97p*,1280x720/59.94p,1280x720/29.97p,854x480/59.94p,854x480/29.97p|Format that goes to the computer. At 50 Hz the frame rates are 25 and 50.|33
- MAIN OUTPUT|>vout.m|Settings of the MAIN connector.|33
- MONITOR(MENU) OUTPUT|>vout.o|Settings of the MONITOR (MENU) connector.|33
- USB STREAM|>vout.u|Settings of the picture that goes to the computer.|33
@ vout.m|MAIN OUTPUT|33|Settings of the MAIN connector.
- STATUS|INFO:|Shows the state of the MAIN connector.|33
- COLOR SPACE|${CS}|How colours are sent. Match it with your screen when the colours are wrong.|33
- DVI-D/HDMI|HDMI*,DVI-D|Kind of signal on this connector.|33
${zoom(33).replace(/ A still.*?is\./,'')}
- POSITION H|r:-1920:0*:1920:1:|Moves the picture sideways.|33
- POSITION V|r:-1200:0*:1200:1:|Moves the picture up or down.|33
${pic(33)}
@ vout.o|MONITOR(MENU) OUTPUT|33|Settings of the MONITOR (MENU) connector.
- STATUS|INFO:|Shows the state of the MONITOR (MENU) connector.|33
- COLOR SPACE|${CS}|How colours are sent. Match it with your screen when the colours are wrong.|33
- DVI-D/HDMI|HDMI*,DVI-D|Kind of signal on this connector.|33
${pic(33)}
@ vout.u|USB STREAM|33|Settings of the picture that goes to the computer.
- STATUS|INFO:NOT CONNECTED|Shows HIGH SPEED for USB 2.0, SUPER SPEED for USB 3.0, or NOT CONNECTED without a computer.|33
${zoom(33).replace(/ A still.*?is\./,'')}
- SCALING TYPE|${SC}|${SCW}|33
${size(33,'')}
- CONNECTION RESET|EXEC|Connects to the computer again when the picture is broken or the link is unstable.|33
@ scn|SCENE|34|The five layouts behind the SCENE buttons. The SCENE EDIT button opens this page directly.
${L(SCS,k=>`- SCENE ${k}|>scn.${k}|Layout of button SCENE ${k}. Behind it you see its type.|34`)}
- COPY|>scn.c|Copies a scene to another button.|35
${L(SCS,scn)}
@ scn.c|SCENE COPY|35|Copies a scene to another button.
- SOURCE|${d(SCS.map(k=>'SCENE '+k).join(','),'SCENE A')}|The scene that you copy.|35
- DESTINATION|${d(SCS.map(k=>'SCENE '+k).join(','),'SCENE B')}|The button that gets the copy.|35
- COPY|EXEC|Does the copy.|35
@ trn|TRANSITION|36|How the picture changes, and how long that takes.
- SCENE TRANSITION|BLACK FADE,MIX FADE*,MOTION|What happens when you go to another scene. BLACK FADE goes through black. MIX FADE blends. With MOTION the pictures move to their new place. The inputs change with a mix, except with MOTION.|36
- TIME|r:0:1*:5:0.1:sec|Length of the change between scenes and inputs, and of the ON AIR fade. At 0.0 it is a cut.|36
@ key|KEY|36|Puts a logo or a person in front of a plain background over the picture.
- SW|${OF}|Turns the key on or off, just like the KEY button.|36
- KEY SOURCE CH|HDMI 1*,HDMI 2,HDMI 3,STILL IMAGE 1,STILL IMAGE 2|The picture that goes on top: one of the HDMI connectors, or a still in the unit.|36
- KEY COLOR|BLACK*,WHITE,GREEN 1,GREEN 2,GREEN 3,BLUE 1,BLUE 2,BLUE 3|What becomes see-through. BLACK and WHITE work on brightness and suit a logo. GREEN and BLUE work on colour, for a green or blue screen; pick the one of the three that looks best.|36
- KEY LEVEL|r:0:32*:127:1:|How much of the picture becomes see-through.|36
- KEY GAIN|r:0:4*:16:1:|How soft the edge is.|36
${zoom(36,'SOURCE ZOOM').replace('picture','picture on top')}
- SOURCE SCALING|${SC}|${SCW}|36
${size(36,'SOURCE ').replace(/the picture/g,'the picture on top')}
@ auto|AUTO SWITCHING|37|Lets the unit switch by itself.
- SW|${OF}|Turns automatic switching on or off, just like the AUTO SW button.|37
- TYPE|AUTO SCAN,BEAT SYNC*,VIDEO FOLLOWS AUDIO|AUTO SCAN switches after a set time. BEAT SYNC switches on the beat of the music. VIDEO FOLLOWS AUDIO shows the picture that belongs to the microphone that is speaking.|37
- SCAN: SEQUENCE|NORMAL*,RANDOM|NORMAL goes through INPUT 1 to 3 and then SCENE A to E. RANDOM takes any order. An input without a picture is skipped.|37|TYPE:AUTO SCAN
${L([1,2,3],i=>`- INPUT ${i} DURATION|OFF,${d(DUR,'7sec')}|How long INPUT ${i} stays. OFF leaves it out.|37|TYPE:AUTO SCAN`)}
${L(SCS,k=>`- SCENE ${k} DURATION|OFF*,${DUR}|How long SCENE ${k} stays. OFF leaves it out.|37|TYPE:AUTO SCAN`)}
- SYNC SOURCE|HDMI 1,HDMI 2,HDMI 3,MIC 1,MIC 2,LINE,USB FROM PC,PLAYBACK(BGM/SE)*|The sound that the unit listens to for the beat.|37|TYPE:BEAT SYNC
- CYCLE|r:1:4*:10:1:|After how many beats it switches.|37|TYPE:BEAT SYNC
- BEAT: SEQUENCE|NORMAL*,RANDOM|NORMAL goes through INPUT 1 to 3 and then SCENE A to E. RANDOM takes any order. An input without a picture is skipped.|37|TYPE:BEAT SYNC
${L([1,2,3],i=>`- INPUT ${i} SW|${ON}|Whether INPUT ${i} takes part.|37|TYPE:BEAT SYNC`)}
${L(SCS,k=>`- SCENE ${k} SW|${OF}|Whether SCENE ${k} takes part.|37|TYPE:BEAT SYNC`)}
- TIME|${d(DUR,'2sec')}|How long the unit waits after a change before it listens again.|37|TYPE:VIDEO FOLLOWS AUDIO
- MIC 1 SENSE|r:0:50*:100:1:|How easily MIC 1 is noticed. Higher is easier.|37|TYPE:VIDEO FOLLOWS AUDIO
- MIC 2 SENSE|r:0:50*:100:1:|How easily MIC 2 is noticed. Higher is easier.|37|TYPE:VIDEO FOLLOWS AUDIO
- MIC 1 SELECT|${d(SEL,'INPUT 1')}|The picture when someone speaks into MIC 1.|37|TYPE:VIDEO FOLLOWS AUDIO
- MIC 2 SELECT|${d(SEL,'INPUT 2')}|The picture when someone speaks into MIC 2.|37|TYPE:VIDEO FOLLOWS AUDIO
- MIC1+MIC2 SELECT|${d(SEL,'INPUT 3')}|The picture when both microphones are used.|37|TYPE:VIDEO FOLLOWS AUDIO
- SILENT SELECT|${d(SEL,'OFF')}|The picture when nobody speaks.|37|TYPE:VIDEO FOLLOWS AUDIO
@ air|ON AIR|37|What the ON AIR button does when you fade out.
- OFF COLOR|BLACK*,WHITE|Colour that the main picture fades to.|37
- AUDIO FADE|${ON}|ON fades the sound together with the picture. OFF fades only the picture.|37
@ ain|AUDIO INPUT|38|Gain, volume and effects of every sound that comes in.
${L(LSI,([n,id])=>`- ${n}|>${id}|Sound of ${n=='PLAYBACK(BGM/SE)'?'the music files':n=='USB FROM PC'?'the computer':n}.|${/MIC/.test(n)?38:/USB|PLAY/.test(n)?40:39}`)}
${mic(1)}
${mic(2)}
@ ain.l|INPUT LINE|39|Sound of the LINE IN jacks.
${vol(39,{})}
${EQ('ain.l',39)}
${eqp('ain.l','INPUT LINE, EQ',39)}
${L([1,2,3],i=>`@ ain.h${i}|INPUT HDMI ${i}|39|Sound that comes in over VIDEO INPUT ${i}.|HDMI 1 to 3
${vol(39,{})}
${EQ('ain.h'+i,39)}
${eqp('ain.h'+i,'HDMI 1 to 3, EQ',39)}`)}
@ ain.u|INPUT USB FROM PC|40|Sound that comes from the computer.
${vol(40,{loop:1})}
${EQ('ain.u',40)}
${eqp('ain.u','USB FROM PC, EQ',40)}
@ ain.p|INPUT PLAYBACK(BGM/SE)|40|Sound of the music files.
${vol(40,{dg:-12,nodl:1})}
${EQ('ain.p',40)}
${eqp('ain.p','PLAYBACK, EQ',40)}
@ aout|AUDIO OUTPUT|41|The two mixes, and which mix goes to which output.
- BUS SELECT|>aout.b|Which mix each output gets.|41
- MAIN BUS|>aout.m|The mix of all sounds.|41
- AUX BUS|>aout.x|A second mix, with only what you send to it.|41
- USB STREAM|>aout.u|The sound that goes to the computer.|41
@ aout.b|BUS SELECT|41|Which mix each output gets. MAIN is the mix of all sounds, AUX holds only the sounds that you send to it.
${L([['MONITOR(MENU)','the MONITOR (MENU) connector'],['USB STREAM','the computer'],['LINE OUT','the LINE OUT jacks'],['PHONES','the headphones']],([n,w])=>`- ${n}|MAIN*,AUX|The mix for ${w}.|41`)}
@ aout.m|MAIN BUS|41|The mix of all sounds. The MAIN connector always gets this one.
${bus('m','',41)}
${lim(41)}
${EQ('aout.m',41)}
${eqp('aout.m','MAIN BUS, EQ',41)}
@ aout.x|AUX BUS|41|A second mix, with only what you send to it with AUX SEND.
${bus('x','',41,1)}
${lim(41)}
- DELAY|${DL}|Makes the sound later, to match the picture.|41
${EQ('aout.x',41)}
${eqp('aout.x','AUX BUS, EQ',41)}
@ aout.u|AUDIO USB STREAM|41|The sound that goes to the computer.
${bus('u','',41,1)}
- DELAY|${DL}|Makes the sound later, to match the picture.|41
@ afv|AUDIO FOLLOWS VIDEO|42|Lets the sound change together with the picture.
${L([1,2,3],i=>`- HDMI ${i} SW|${ON}|ON: you hear the sound of HDMI ${i} only while its picture is chosen. OFF: you always hear it.|42`)}
${L([['MIC 1','MIC 1'],['MIC 2','MIC 2'],['LINE','LINE'],['USB FROM PC','the computer'],['PLAYBACK(BGM/SE)','the music files']],([n,w])=>`- ${n} SW|OFF*,${IN}|You hear ${w} only while the chosen input is on. OFF: you always hear it.|42`)}
@ amix|AUTO MIXING|42|Lets the unit adjust the volumes by itself.
- SW|${OF}|Turns auto mixing on.|42
${L([['MIC 1',1],['MIC 2',1],['LINE'],['HDMI 1'],['HDMI 2'],['HDMI 3'],['USB FROM PC']],([n,o])=>`- ${n} SW|${o?ON:OF}|Whether auto mixing works on ${n}. Choose OFF for background music.|42`)}
@ echo|ECHO CANCELLER|42|Keeps the voice of the other person out of your microphone in an online meeting. Meant for a room of about 20 square metres.
- MIC 1 SW|${OF}|Turns it on for MIC 1.|42
- MIC 2 SW|${OF}|Turns it on for MIC 2.|42
- MIC 1 DEPTH|r:1:5*:10:1:|How strongly it works on MIC 1. Use the value with the least echo.|42
- MIC 2 DEPTH|r:1:5*:10:1:|How strongly it works on MIC 2. Use the value with the least echo.|42
@ fx|AUDIO EFFECTS|43|The job of the four AUDIO EFFECTS buttons.
${L([1,2,3,4],i=>`- EFFECTS ${i}|>fx.${i}|Settings of button AUDIO EFFECTS ${i}.|43`)}
${L([1,2,3,4],fx)}
@ usb|USB MEMORY|45|Keeps settings on a USB flash drive and loads stills from it.
- LOAD SETTINGS|LIST|Loads a settings file from the USB flash drive. It replaces the present settings.|45
- SAVE SETTINGS|LIST|Saves the present settings over a file on the USB flash drive.|45
- SAVE SETTINGS AS|EXEC|Saves the present settings in a new file. The unit gives it a name: SYS and a number. Stills, test pattern, test tone, the ON AIR state, playing music and the positions of knobs and faders are not saved.|45
- LOAD STILL IMAGE|1*,2|Loads a still picture into place 1 or 2. It must be a 24-bit .bmp of at most 1920 x 1200, with a name of at most eight letters or digits. A star marks a place that is filled. Switching the power off deletes the stills.|45
- FORMAT|EXEC|Prepares a USB flash drive for this unit. Needed once for every drive. It erases everything on the drive.|45
@ sys|SYSTEM|46|Copy protection, frame rate, test signals, panel lock and factory reset.
- HDCP|${OF}|ON lets in copy-protected video, such as from a Blu-ray player. With ON nothing goes out to USB STREAM.|46
- FRAME RATE|59.94Hz*,50Hz|Frame rate of the unit. The change works after you press VALUE.|46
- TEST PATTERN|OFF*,75% COLOR BAR,100% COLOR BAR,RAMP,STEP,HATCH|A test picture to set up a screen.|46
- TEST TONE|OFF*,-20dB,-10dB,0dB,0dB-L,0dB-R|A test tone to set the volume. L and R sound on one side only.|46
- PANEL LOCK|>sys.l|Which controls are locked by the panel lock.|46
- LED DIMMER|r:0:7*:7:1:|Brightness of the buttons and lights. At 0 they are not completely dark.|46
- AUTO INPUT DETECT|${ON}|ON switches to another input when the picture on air drops out. It does not work while a scene is chosen.|46
- DELETE STILL IMAGE|1*,2|Deletes the still in place 1 or 2. A star marks a place that is filled.|46
- AUTO POWER OFF|${OF}|ON switches the unit off after 240 minutes without use, signal and connected screens.|46
- FACTORY RESET|EXEC|Puts all settings back to the factory state and deletes the stills.|46
- VERSION|INFO:1.01|Shows the version of the system program. 1.01 is the version in the manual’s picture.|46
@ sys.l|PANEL LOCK|46|Chooses which controls the panel lock works on. Hold MENU and SCENE EDIT for three seconds to lock or unlock.
- ALL|${OF}|Sets all lines below at once.|46
${L([['MENU','the MENU button'],['VALUE','the VALUE knob'],['INPUT SELECT','the INPUT buttons'],['SCENE EDIT','the SCENE EDIT button'],['SCENE SELECT','the SCENE A to E buttons'],['AUTO SW','the AUTO SW button'],['ON AIR','the ON AIR button'],['KEY','the KEY button'],['AUDIO EFFECTS','the AUDIO EFFECTS buttons'],['MIC 1 FADER','the MIC 1 fader'],['MIC 2 FADER','the MIC 2 fader'],['LINE IN FADER','the LINE fader'],['MAIN VOLUME','the MAIN knob'],['USB STREAM VOLUME','the USB STREAM knob'],['PHONES VOLUME','the PHONES knob'],['LEVEL SETUP','the LEVEL SETUP button']],([n,w])=>`- ${n}|${OF}|ON: the panel lock also blocks ${w}.|46`)}
@ ls|LEVEL SETUP|47|Volume, gain, solo and mute of all sounds together. The LEVEL SETUP button opens it. These are the same settings as in AUDIO INPUT and AUDIO OUTPUT.
${L([...LSI.slice(3),['AUX BUS','aout.x']],([n,id])=>`- LEVEL: ${n}|=${id}/LEVEL|Volume of ${n}.|47`)}
- GAIN: MIC 1|=ain.m1/HEAD AMP GAIN|Sensitivity of MIC 1.|47
- GAIN: MIC 2|=ain.m2/HEAD AMP GAIN|Sensitivity of MIC 2.|47
${L(LSI,([n,id])=>`- SOLO: ${n}|=${id}/SOLO|ON: you hear only ${n} in the headphones.|47`)}
${L([...LSI,['MAIN BUS','aout.m'],['AUX BUS','aout.x'],['USB STREAM','aout.u']],([n,id])=>`- MUTE: ${n}|=${id}/MUTE|ON silences ${n} for the moment.|47`)}`;
const pages={};let c;const mk=x=>x.replace(/\*$/,'');
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],at:f[4]||'',items:[]};continue}
 const o={n:f[0],l:f[0].replace(/^(PinP|SPLIT|PbyP|SCAN|BEAT|PLAYBACK|REVERB|MUTE|SOLO|LEVEL|GAIN): /,''),what:f[2],p:+f[3]};let r=f[1];if(!r||!(o.p>31&&o.p<48)||!o.what||f.length>5)throw Error('menu line '+l);
 if(f[4]){const i=f[4].indexOf(':');o.when=[f[4].slice(0,i),f[4].slice(i+1).split(',')]}
 const st=x=>{if(x!='')o.def=/^INF/.test(x)?-80.1:parseFloat(x)};
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r[0]=='='){o.same=r.slice(1)}else if(r=='EXEC'||r=='LIST')o.t=r.toLowerCase();else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5)}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',inf:q[1]=='INF',min:q[1]=='INF'?-80.1:+q[1],max:+q[3],step:+q[4],u:q[5]});st(q[2])}
 else if(r.startsWith('f:')){const q=r.split(':');Object.assign(o,{t:'range',hz:1,min:+q[1],max:+q[3],u:'Hz'});st(q[2])}
 else{const a=r.split(','),i=a.findIndex(x=>/\*$/.test(x));o.t='opt';o.o=a.map(mk);if(i>=0)o.def=o.o[i]}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items){if(o.same){const i=o.same.indexOf('/'),t=pages[o.same.slice(0,i)].items.find(x=>x.n==o.same.slice(i+1));for(const k of ['t','inf','min','max','step','u','o','def'])if(k in t)o[k]=t[k]}if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);if(o.when&&!q.items.some(x=>x.n==o.when[0]&&o.when[1].every(v=>x.o.includes(v))))throw Error('when '+q.id+' '+o.n)}
const cats=['vin','vout','scn','trn','key','auto','air','ain','aout','afv','amix','echo','fx','usb','sys'];
/* values as the pictures write them: 100.0%, 1.0sec, 0.0dB, 36dB, -INFdB, +12 */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=-80.05)return '-INFdB';if(o.hz)return v>=1000?(v/1000).toPrecision(3)+'kHz':v.toPrecision(3)+'Hz';if(o.u=='+')return (v>0?'+':'')+v;return (o.step<1?v.toFixed(1):String(v))+o.u};
const start=o=>o.def!=null?` Default: ${fmt(o,o.def)}.`:' The manual prints no default.';
window.VR1MENU={pages,cats,fmt,opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+'.'+start(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+start(o):o.t=='exec'?'Press VALUE to run it':o.t=='list'?'Press VALUE to open the list':''};

/* The menu pages that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   Row: 'Item' (its label and value), '>Item' = one step further in, '' = empty row. n = page number and count in the picture, t = another title. */
const M9=[1,2,3];
const one={
main:()=>[{p:[6,7],n:'1/2',r:cats.slice(0,7).map(c=>pages[c].n)}],
vin:()=>[{p:8,n:'1/1',r:M9.map(i=>'INPUT '+i)}],
'vin.':()=>[{p:[8,9,17],n:'1/2',r:['STATUS','INPUT SOURCE','EDID','ZOOM','SCALING TYPE','>MANUAL SIZE H','>MANUAL SIZE V','POSITION H','POSITION V']}],
vout:()=>[{p:[7,8],n:'1/1',r:['OUTPUT FORMAT','USB FORMAT','','MAIN OUTPUT','MONITOR(MENU) OUTPUT','USB STREAM']}],
scn:()=>[{p:[13,14],n:'1/1',r:['SCENE A','SCENE B','SCENE C','SCENE D','SCENE E','','COPY']}],
'scn.':g=>({PinP:[{p:13,n:'1/2',r:['TYPE','KEY SW','PinP: BACKGROUND CH','PinP: WINDOW CH']}],SPLIT:[{p:13,n:'1/1',r:['TYPE','KEY SW','SPLIT: PATTERN','SPLIT: CENTER','SPLIT: A CH(LEFT/UPPER)','SPLIT: B CH(RIGHT/LOWER)','SPLIT: A-CENTER','SPLIT: B-CENTER']}],PbyP:[{p:14,n:'1/3',r:['TYPE','KEY SW','PbyP: A CH','PbyP: B CH','PbyP: LAYER ORDER']}]})[g('TYPE')],
'scn.c':()=>[{p:14,n:'1/1',r:['SOURCE','DESTINATION','COPY']}],
key:()=>[{p:[15,16],n:'1/2',r:['SW','KEY SOURCE CH','KEY COLOR','KEY LEVEL','KEY GAIN']}],
auto:g=>[{p:11,n:'1/2',r:['SW','TYPE',...{'AUTO SCAN':['SCAN: SEQUENCE'],'BEAT SYNC':['SYNC SOURCE','CYCLE','BEAT: SEQUENCE'],'VIDEO FOLLOWS AUDIO':['TIME','MIC 1 SENSE','MIC 2 SENSE','MIC 1 SELECT','MIC 2 SELECT','MIC1+MIC2 SELECT','SILENT SELECT']}[g('TYPE')]]}],
'ain.m':()=>[{p:[21,23,24],n:'1/2',r:['HEAD AMP GAIN','DIGITAL GAIN','LEVEL','MUTE','SOLO','REVERB SEND','AUX SEND','DELAY','PAN']},{p:[20,21,22],n:'2/2',r:['HOWLING CANCELLER','DYNAMICS','EQ','HPF 75Hz','LOAD PRESET','PHANTOM +48V']}],
'aout.b':()=>[{p:27,n:'1/1',r:['MONITOR(MENU)','USB STREAM','LINE OUT','PHONES']}],
'aout.m':()=>[{p:[22,24],n:'1/1',r:['LEVEL','MUTE','LIMITER','LIMITER THRESHOLD','EQ']}],
afv:()=>[{p:25,n:'1/1',r:pages.afv.items.map(o=>o.n)}],
amix:()=>[{p:25,n:'1/1',r:pages.amix.items.map(o=>o.n)}],
echo:()=>[{p:27,n:'1/1',r:pages.echo.items.map(o=>o.n)}],
'fx.':g=>({'VOICE CHANGER':[{p:23,n:'1/1',r:['ASSIGN','SW','SW MODE','TARGET','PITCH','FORMANT','ROBOT','MIX','LED COLOR']}],'PLAYBACK(BGM/SE)':[{p:26,n:'1/1',r:['ASSIGN','SW','SW MODE','AUDIO ASSIGN','PLAYBACK: LEVEL','LOOP','FADE IN','FADE OUT','LED COLOR']}],REVERB:[{p:21,n:'1/1',r:['ASSIGN','SW','SW MODE','REVERB: LEVEL','TIME','TYPE','LED COLOR']}]})[g('ASSIGN')]||[],
usb:()=>[{p:[17,29,30],n:'1/1',r:['LOAD SETTINGS','SAVE SETTINGS','SAVE SETTINGS AS','','LOAD STILL IMAGE','','FORMAT']}],
sys:()=>[{p:[9,17,30],n:'1/2',r:['HDCP','FRAME RATE','TEST PATTERN','TEST TONE','PANEL LOCK','LED DIMMER','AUTO INPUT DETECT','DELETE STILL IMAGE','AUTO POWER OFF']},{p:31,n:'2/2',r:['FACTORY RESET','VERSION']}],
'sys.l':()=>[{p:30,n:'1/2',r:['ALL','MENU','VALUE','INPUT SELECT','SCENE EDIT','SCENE SELECT','AUTO SW','ON AIR','KEY']}],
ls:()=>[{p:19,t:'LEVEL SETUP (LEVEL)',n:'1/5',r:['LEVEL: HDMI 1','LEVEL: HDMI 2','LEVEL: HDMI 3','LEVEL: USB FROM PC','LEVEL: PLAYBACK(BGM/SE)','','LEVEL: AUX BUS']},{p:19,t:'LEVEL SETUP (GAIN)',n:'2/5',r:['GAIN: MIC 1','GAIN: MIC 2']}]
};
window.VR1PIC=id=>one[id]||(/^(vin|fx)\.\d$|^scn\.[A-E]$/.test(id)?one[id.slice(0,-1)]:/^ain\.m\d$/.test(id)?one['ain.m']:null);
}
