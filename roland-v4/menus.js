/* Roland V-4: the on-screen menu (Owner's Manual, pages 75 to 82) and the lists of transitions and effects. Used by the guide and by the practice panel.
   @ id|title on the screen|page|1 if the manual pictures this page|what
   - Name|values|what|page|key (only for settings that belong to a memory)
   values: a,b,c   r:min:max:format   >id opens a page   EXEC   a trailing * marks a value that the manual gives as the factory value
   An empty line ("-") is an empty line on the screen. */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),pad=(n,l)=>String(n).padStart(l,'0'),L=(a,b,f)=>N(a,b,f).join('\n');
/* transitions 001 to 248 (page 75), effects 01 to 96 (pages 75 to 77), transformer 01 to 36 (page 78). Index = number */
const TR=['','Mix01',...N(1,72,i=>'Wipe'+pad(i,2)),...N(1,72,i=>'SWipe'+pad(i,2)),...N(1,72,i=>'MWipe'+pad(i,2)),...N(1,4,i=>'Key0'+i),...N(1,27,i=>'Slide'+pad(i,2))];
const FX=['','STILL1','STILL2',...N(1,9,i=>'STROBE'+i),'STROBE*',...N(1,4,i=>'SHAKE'+i),...N(1,3,i=>'NEGATIVE'+i),'NEGATIVE*',...N(1,8,i=>'COLRIZE'+i),'COLRIZE*',...N(1,8,i=>'MONOCOLOR'+i),'MONOCOLOR*',...N(1,4,i=>'POSTERIZE'+i),'POSTERIZE*',...N(1,8,i=>'COLORPASS'+i),'COLORPASS*','W-LUMIKEY','W-LUMIKEY*','B-LUMIKEY','B-LUMIKEY*','CHROMAKEY','CHROMAKEY*'];
for(const k of ['MULTI-H','MULTI-V','MULTI-HV','MIRROR-H','MIRROR-V','MIRROR-HV'])FX.push(...N(1,4,i=>k+i),k+'*');FX.push(...N(1,8,i=>'PinP-'+i));
const TF=['','none -none','Trans-Trans',...N(0,9,i=>`A<->${9-i}-${9-i}<->B`),...N(0,9,i=>`A<-${9-i} - ${9-i}->B`),...N(0,9,i=>`A->${9-i} - ${9-i}<-B`),'White-White','Black-Black','White-Black','Black-White'];
if(TR.length!=249||TR[218]!='Key01'||FX.length!=97||FX[58]!='CHROMAKEY*'||FX[88]!='MIRROR-HV*'||FX[73]!='MULTI-HV*'||FX[29]!='COLRIZE*'||FX[52]!='COLORPASS*'||TF.length!=37||TF[33]!='White-White')throw Error('lists');
const num=(l,w)=>l.slice(1).map((x,i)=>pad(i+1,w)+':'+x).join(','),AS='OFF,'+N(1,95,i=>'CC '+pad(i,2)).join(',')+',ChAftTt,PitchBD',MI={'Video Fader Assign':'CC 11','Transition Time Assign':'CC 07'};
const as=(n,w)=>`- ${n} Assign|${AS.split(',').map(x=>x==(MI[n+' Assign']||'OFF')?x+'*':x).join(',')}|Which MIDI message works ${w}.|80`;
const src=`
@ main|Menu|40|1|All settings of the V-4, on the screen of the preview output.
- 1.Mix (Trans1)|>T1|What the MIX button does with the fader.|42
- 2.Wipe(Trans2)|>T2|What the WIPE button does with the fader.|43
- 3.Efx (Trans3)|>T3|What the EFX button does with the fader.|44
- Effects-A|>ea|Which effects the four buttons of channel A have.|48
- Effects-B|>eb|Which effects the four buttons of channel B have.|48
- Transformer|>TF|What the two TRANSFORMER buttons do.|51
- Output Fade|>OF|What the OUTPUT FADE dial does.|46
- BPM/SYNC|>bpm|How BPM SYNC switches.|50
${L(1,8,i=>`- PinP${i} Setup|>p${i}|Place, size, border and shadow of picture in picture ${i}.|79`)}
- Key Setup|>key|How luminance key and chroma key cut out the picture.|79
- Memory Edit|>mem|Copies or exchanges memories.|54
- MIDI Setup|>midi|MIDI channels and messages.|60
- Utility|>util|Everything else: fader, picture, preview and protection.|64
- Factory Preset|>fac|Puts everything back to the factory state.|55
@ T1|Menu-Transition1|42|1|Transition of the MIX button.
- 1.Mix|${num(TR,3)}|The transition that the MIX button uses. The factory setting is the dissolve for all eight memories.|42|T1
@ T2|Menu-Transition2|44|1|Transition of the WIPE button.
- 2.Wipe|${num(TR,3)}|The transition that the WIPE button uses.|43|T2
@ T3|Menu-Transition3|45|1|Transition of the EFX button.
- 3.Efx|${num(TR,3)}|The transition that the EFX button uses.|44|T3
@ ea|Menu-Effects A|49|1|The four effect buttons of channel A.
${L(1,4,i=>`- A-Efx${i}|${num(FX,2)}|The effect of channel A button ${i}. A star means that the CONTROL dial works on it.|49|A${i}`)}
@ eb|Menu-Effects B|49|1|The four effect buttons of channel B.
${L(1,4,i=>`- B-Efx${i}|${num(FX,2)}|The effect of channel B button ${i}. A star means that the CONTROL dial works on it.|49|B${i}`)}
@ TF|Menu-Transfomer|52|1|What the TRANSFORMER buttons do.
- Transfom|${num(TF,2)}|01 does nothing. 02 shows the other channel while you hold the button. 03 to 12 change over with each press. 13 to 22 go to the channel of the button you press, 23 to 32 to the opposite one. The numbers 0 to 9 give the duration. 33 to 36 fade to white or black.|78|TF
@ OF|Menu-OutputFader|47|1|What the OUTPUT FADE dial does.
- Out-Fade|01:No Control,02:Black-White,03:AutoB/W|No Control switches the dial off. Black-White fades to black on the left and to white on the right. AutoB/W fades by itself.|78|OF
@ bpm|Menu-BPM/SYNC|51|1|How BPM SYNC switches.
- Mode|Direct A/B,TransitionA/B|Direct switches with a cut. Transition uses the transition that is chosen on the panel.|79|MODE
- Speed|BPMx1/4,BPMx1/2,BPMx1,BPMx2|How fast it switches, compared with the BPM on the display.|79|SPEED
${L(1,8,i=>`@ p${i}|PinP${i} Setup|79|0|Picture in picture ${i}.
- PinP${i} HPosi|r:0:153:HPosi|Moves the small picture sideways.|79
- PinP${i} VPosi|r:0:207:VPosi|Moves the small picture up and down.|79
- PinP${i} 4:3 HVSize|r:0:110:4%3 HVSize|Size of the small picture in the shape 4:3.|79
- PinP${i} HSize|r:0:110:HSize|Width of the small picture.|79
- PinP${i} VSize|r:0:220:VSize|Height of the small picture.|79
- PinP${i} Border|r:0:15:Border|Width of the border.|79
- PinP${i} BColor|r:0:15:BColor|Colour of the border.|79
- PinP${i} Shadow|r:0:15:Shadow|Distance of the shadow.|79
- PinP${i} SColor|r:0:15:SColor|Colour of the shadow.|79`)}
@ key|Key Setup|79|0|How the keys cut out the picture.
- White-LumiKey Level|r:0:255|How much of the bright part is cut out.|79
- White-LumiKey Edge|r:1:15|How soft the edge is when bright parts are cut out.|79
- Black-LumiKey Level|r:0:255|How much of the dark part is cut out.|79
- Black-LumiKey Edge|r:1:15|How soft the edge is when dark parts are cut out.|79
- ChromaKey Color|INFO|The colour that is cut out. The factory setting is blue. The list runs from Blue-Magenta to Yellow-Red; the manual does not print the colours in between.|79
- ChromaKey Level|r:0:255|How much of the colour is cut out.|79
- ChromaKey Edge|r:1:15|How soft the edge is with chroma key.|79
@ mem|Menu-Memory Edit|54|1|Copies or exchanges memories. The first number is the position of the MEMORY dial.
- MEM|EXEC|Copy puts the present memory into another number. Exchange swaps the two. Press ENTER twice.|54
@ midi|Menu-MIDI|60|1|MIDI settings.
- MIDI Tx Channel|${N(1,16,i=>i==1?'1*':i).join(',')}|The MIDI channel that the V-4 sends on.|60
- MIDI Rx Channel|${N(1,16,i=>i==1?'1*':i).join(',')},OFF|The MIDI channel that the V-4 listens to.|61
- MIDI Out/Thru Switch|Out,Thru|Out sends the messages of the V-4 itself. Thru passes on what comes in.|80
- V-LINK Switch|Off,On|Switches V-LINK on or off. V-LINK also turns on Presentation mode.|58,80
- Note Mode On/Off|Off*,On|Lets MIDI notes work the V-4.|80
- Device ID|${N(0,31,i=>'0x'+i.toString(16).padStart(2,'0')).join(',')}|The number of this unit for system messages.|80
${['A','B'].map(b=>L(1,4,i=>as(`Effects-${b}${i}`,`effect button ${i} of channel ${b}`))).join('\n')}
${as('Video Fader','the video fader')}
${as('Transition','the choice of the transition')}
${as('Transformer-A','TRANSFORMER A')}
${as('Transformer-B','TRANSFORMER B')}
${as('BPM/Sync','BPM SYNC')}
${as('Transition Time','the duration of the transition')}
${as('Output Fade','OUTPUT FADE')}
@ util|Menu-Utility|64|1|General settings.
- V-4 Mode|Normal Mode,Presen Mode|Presentation mode is made for a background picture with one other picture on top.|69,81
- Memory Protect|Off,On|On blocks changes to memories 2 to 8.|53
- Video Sync Threshold|r:-48:79|How sensitive the V-4 is to the sync of the incoming video.|81
-
- VideoA Bright Adjust|r:-60:61|Brightness of channel A.|81
- VideoA Color Adjust|r:-10:11|Colour strength of channel A.|81
- VideoA Hue Adjust|r:-125:126|Hue of channel A.|81
- VideoB Bright Adjust|r:-60:61|Brightness of channel B.|81
- VideoB Color Adjust|r:-10:11|Colour strength of channel B.|81
- VideoB Hue Adjust|r:-125:126|Hue of channel B.|81
- Video Horizontal Locate|r:-15:16|Moves the output picture sideways.|81
- Video Vertical Locate|r:-15:16|Moves the output picture up and down.|81
- Video Display Range H|r:0:80|Width of the output picture.|81
- Video Display Range V|r:0:80|Height of the output picture.|81
- Video Out Black Level|0 IRE,7.5IRE|Black level of the output: 0% or 7.5%.|81
-
- Video Fader Mode|Normal,Quick|Quick uses only the middle part of the fader.|81
- Video Fader Curve|A,B,C|Changes how the fader reacts. The manual does not show the curves.|81
- Video Fader Calibrate A|EXEC|Sets the A end of the fader. Put the fader all the way at A first.|66
- Video Fader Calibrate B|EXEC|Sets the B end of the fader. Put the fader all the way at B first.|67
- Input Select Delay Time|r:0:30|A time for changing the picture. The manual explains it in only half a sentence.|81
-
- OutFade White Level|r:0:255|How white the picture gets with OUTPUT FADE.|82
- OutFade Black Level|r:0:255|How black the picture gets with OUTPUT FADE.|82
- Preview Display Mode|No Display,Mode 1,Mode 2,Mode 3|How much text the preview shows. The manual does not describe the three modes.|82
- Preview Switch Pattern|Manual,Always-1,Always-2,Always-3,Always-4,Always-Out,Auto 1-2,Auto 1-3,Auto 1-4,Auto 1-Out|Manual follows the buttons. Always fixes the preview on one picture. Auto goes round by itself.|82
- Preview Auto Speed|r:0:9|How fast Auto goes round.|82
- Preview Signal Check|Off,On|Switches the check of the preview on or off.|82
- Preview No Signal Color|INFO|The colour of the preview without a signal. The list runs from Cyan to Magenta; the manual does not print the colours in between.|82
- No Signal Blueback|Off,On|Shows a blue picture on the output when there is no signal.|20,82
- OSD Horizontal Locate|r:-15:16|Moves the menu sideways.|82
- OSD Vertical Locate|r:-5:6|Moves the menu up and down.|82
- Color Bar Out|Off,On|Sends colour bars to the output.|82
@ fac|Factory Preset|55|0|Clears all your settings.
- Yes[ENTER]SW|EXEC|Puts everything back to the factory state. Your own settings are gone. Write them down first if you need them.|55,56`;
/* factory values of memory 1, from the pictures on pages 21, 49 and 51. The Transformer and Output Fade numbers follow from pages 21 and 78 */
const MEM1={T1:1,T2:4,T3:148,A1:12,A2:20,A3:29,A4:73,B1:88,B2:58,B3:54,B4:89,TF:2,OF:2,MODE:2,SPEED:3};
const pages={};let c;
for(const l of src.split('\n')){if(!l.trim())continue;if(l=='-'){c.items.push({gap:1});continue}const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],pic:+f[3],what:f[4],items:[]};continue}
 const o={n:f[0],what:f[2],p:f[3].split(',').map(Number),k:f[4]||''},r=f[1];if(!o.what||f.length>5||o.p.some(p=>!(p>19&&p<83)))throw Error('menu line '+l);
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r=='INFO')o.t='info';
 else if(/^r:-?\d+:-?\d+(:|$)/.test(r)){const q=r.split(':');Object.assign(o,{t:'num',min:+q[1],max:+q[2],u:(q[3]||'').replace('%',':')})}
 else{const a=r.split(',');o.t='opt';if(!o.k){const i=a.findIndex(x=>x.endsWith('*'));o.o=a.map(x=>x.replace(/\*$/,''));if(i>=0)o.def=o.o[i]}else{o.o=a;o.def=a[MEM1[o.k]-1]}}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items)if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);
const fmt=(o,v)=>v==null?'':o.t=='num'?(o.u?o.u+' ':'')+(o.min<0?(v<0?'-':'+')+pad(Math.abs(v),3):pad(v,3)):String(v);
window.V4MENU={pages,TR,FX,TF,MEM1,pad,fmt,opts:o=>{const s=o.def!=null?` Factory setting: ${o.def}.`:' The manual prints no factory setting.';return o.t=='opt'?(o.o.length>18?`${o.o[0]} … ${o.o.at(-1)}`:o.o.join(', '))+'.'+s:o.t=='num'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+s:o.t=='exec'?'Press ENTER to run it.':''}};
}
