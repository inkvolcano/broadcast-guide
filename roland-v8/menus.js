/* Roland V-8: the on-screen menu (Owner's Manual, pages 81 to 89) and the lists of transitions and effects. Used by the guide and by the practice panel.
   @ id|title on the screen|page|1 if the manual pictures this page|what
   - Name|values|what|page|key (only for settings that belong to a memory)
   values: a,b,c   r:min:max:factory   >id opens a page   EXEC   a trailing * marks the factory value
   An empty line ("-") is an empty line on the screen. */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),pad=(n,l)=>String(n).padStart(l,'0'),L=(a,b,f)=>N(a,b,f).join('\n'),n2=i=>pad(i,2);
/* transitions 001 to 263 and effects 001 to 150 (page 81), the shorter list for User Transition (page 82), transformer 01 to 41 (page 81). Index = number */
const TR=['','Mix01','Fam01','Fam*','Nam01','Nam*',...N(1,99,i=>'Wipe'+n2(i)),...N(1,99,i=>'SWipe'+n2(i)),...N(1,4,i=>'Key0'+i),...N(1,26,i=>'Slide'+n2(i)),...N(1,26,i=>'Stretch'+n2(i)),...N(1,4,i=>'User0'+i)];
const UT=['','Mix01','Fam01','Nam01',...N(1,99,i=>'Wipe'+n2(i)),...N(1,99,i=>'SWipe'+n2(i)),...N(1,20,i=>'Slide'+n2(i))];
const FX=['','STILL1','STILL2'],run=(n,c)=>FX.push(...N(1,c,i=>n+i),n+'*');
for(const [n,c] of [['STROBE',9],['AFTERIMAGE',4],['FEEDBACK',4]])run(n,c);FX.push(...N(1,6,i=>`SHAKE${i}*`),'NOSYNC');
for(const [n,c] of [['NEGATIVE',3],['COLORIZE',8],['FINDEDGE',8],['SILHOUETTE',8],['MONOCOLOR',8],['EMBOSS',8],['POSTERIZE',4],['COLORPASS',8]])run(n,c);
FX.push('W-LUMIKEY','W-LUMIKEY*','B-LUMIKEY','B-LUMIKEY*','CHROMAKEY','CHROMAKEY*','FLIP-H','FLIP-V','FLIP-HV','FLIP*');for(const [n,c] of [['MULTI-H',7],['MULTI-V',7],['MULTI-HV',7],['MIRROR-H',4],['MIRROR-V',4],['MIRROR-HV',4],['PinP',8]])run(n,c);
const TF=b=>['','None','Trans',...N(0,9,i=>b=='A'?`A<->${9-i}`:`${9-i}<->B`),...N(0,9,i=>b=='A'?`A<-${9-i}`:`${9-i}->B`),...N(0,9,i=>b=='A'?`A->${9-i}`:`${9-i}<-B`),'White','Black','MIX','WIPE','EFX',...N(1,4,i=>`EFX${b}${i}`)];
const chk=(l,o)=>{for(const k in o)if(l[k]!=o[k])throw Error('list '+k+' '+l[k])};chk(TR,{8:'Wipe03',104:'Wipe99',192:'SWipe88',207:'Key04',233:'Slide26',259:'Stretch26',263:'User04'});chk(UT,{8:'Wipe05',102:'Wipe99',201:'SWipe99',221:'Slide20'});
chk(FX,{12:'STROBE*',17:'AFTERIMAGE*',22:'FEEDBACK*',28:'SHAKE6*',29:'NOSYNC',33:'NEGATIVE*',42:'COLORIZE*',51:'FINDEDGE*',60:'SILHOUETTE*',69:'MONOCOLOR*',78:'EMBOSS*',83:'POSTERIZE*',92:'COLORPASS*',96:'B-LUMIKEY*',98:'CHROMAKEY*',102:'FLIP*',110:'MULTI-H*',126:'MULTI-HV*',141:'MIRROR-HV*',142:'PinP1',150:'PinP*'});chk(TF('A'),{3:'A<->9',12:'A<->0',22:'A<-0',32:'A->0',41:'EFXA4'});
if(TR.length!=264||FX.length!=151||UT.length!=222||TF('B').length!=42)throw Error('lists');
const num=(l,w)=>l.slice(1).map((x,i)=>pad(i+1,w)+':'+x).join(',');
const CC=[...N(1,5,n2),...N(7,31,n2),...N(64,95,n2)].map(x=>'CC '+x).join(',')+',ChAftTt,PitchBD',as=(n,w,p,d='OFF')=>`- ${n} Assign|${(d=='CC 00+CC 32+PC'?d+',':'OFF,')+CC}|Which MIDI message works ${w}.|${p},65`.replace(new RegExp(`([|,]${d.replace(/\+/g,'\\+')})(?=[,|])`),'$1*');
const NOTE=n=>{const o=Math.floor(n/12)-1;return ['C','C','D','D','E','F','F','G','G','A','A','B'][n%12]+(o<0?'':'+')+o+([1,3,6,8,10].includes(n%12)?'*':'')+` [0X${n.toString(16).toUpperCase().padStart(2,'0')}]`},notes=d=>N(0,127,i=>NOTE(i)+(i==d?'*':'')).join(',');
const EK='A star after the name means that CONTROL works on it.',P8=[[450,187,40,3,1,0,0],[65,187,40,3,1,0,0],[450,64,40,3,1,0,0],[65,64,40,3,1,0,0],[0,207,160,6,1,0,0],[163,150,160,6,9,0,0],[210,131,80,6,1,11,0],[87,178,160,4,1,11,14]];
const U4=[[97,94,92,91,93,95,96,97],[8,9,12,13,15,16,17,19],[52,58,55,56,52,58,55,56],[90,79,102,47,27,71,27,90]];
const mark=(l,i)=>l.split(',').map((x,j)=>j==i-1?x+'*':x).join(',');
const src=`
@ main|Menu|24|1|All settings of the V-8, on the screen of the preview output.
- 1.Mix (Trans1)|>T1|What the 1 MIX button does with the fader.|36
- 2.Wipe(Trans2)|>T2|What the 2 WIPE button does with the fader.|36
- 3.Efx (Trans3)|>T3|What the 3 EFX button does with the fader.|36
- Effects-A|>ea|Which effects the four buttons of bus A have.|53
- Effects-B|>eb|Which effects the four buttons of bus B have.|53
- Transformer-A|>TA|What the TRANSFORMER button of bus A does.|41
- Transformer-B|>TB|What the TRANSFORMER button of bus B does.|41
- Output Fade|>OF|What the OUTPUT FADE fader does.|32
- BPM SYNC|>bpm|How BPM SYNC switches.|62
- PC Input Setup|>pc|Place, size and colour of the computer picture. PC1 and PC2 each have their own settings.|54
${L(1,4,i=>`- User Transition${i}|>u${i}|Builds transition User0${i} from eight other ones.|38`)}
${L(1,8,i=>`- PinP${i} Setup|>p${i}|Place, size, border and shadow of picture in picture ${i}.|44`)}
- Key Setup|>key|How luminance key and chroma key cut out the picture.|47
- Memory Edit|>mem|Copies or exchanges memories.|29,30
- MIDI Setup|>midi|MIDI channels and messages.|65
- Utility|>util|Everything else: fader, picture, preview and protection.|86
- Factory Reset|>fac|Puts everything back to the factory state.|33
@ T1|Menu-Transition1|36|1|Transition of the 1 MIX button.
- 1.Mix|${num(TR,3)}|The transition that the 1 MIX button uses.|36,81,99|T1
@ T2|Menu-Transition2|36|1|Transition of the 2 WIPE button.
- 2.Wipe|${num(TR,3)}|The transition that the 2 WIPE button uses.|36,81,99|T2
@ T3|Menu-Transition3|36|1|Transition of the 3 EFX button.
- 3.Efx|${num(TR,3)}|The transition that the 3 EFX button uses.|36,81,99|T3
@ ea|Menu-Effects-A|53|1|The four effect buttons of bus A.
${L(1,4,i=>`- A-Efx${i}|${num(FX,3)}|The effect of bus A button ${i}. ${EK}|53,105|A${i}`)}
@ eb|Menu-Effects-B|53|1|The four effect buttons of bus B.
${L(1,4,i=>`- B-Efx${i}|${num(FX,3)}|The effect of bus B button ${i}. ${EK}|53,105|B${i}`)}
@ TA|Transformer-A|41|0|What TRANSFORMER does on bus A.
- Transformer-A|${num(TF('A'),2)}|01 does nothing. 02 shows bus A while you hold the button. 03 to 12 change over with each press. 13 to 22 go to bus A, 23 to 32 go to bus B. The numbers 9 to 0 are the duration: higher takes longer. 33 and 34 show white or black. 35 to 37 choose a TRANSITION button and 38 to 41 switch on an effect, while you hold it.|41|TA
@ TB|Transformer-B|41|0|What TRANSFORMER does on bus B.
- Transformer-B|${num(TF('B'),2)}|01 does nothing. 02 shows bus B while you hold the button. 03 to 12 change over with each press. 13 to 22 go to bus B, 23 to 32 go to bus A. The numbers 9 to 0 are the duration: higher takes longer. 33 and 34 show white or black. 35 to 37 choose a TRANSITION button and 38 to 41 switch on an effect, while you hold it.|41|TB
@ OF|Output Fade|32|0|What the OUTPUT FADE fader does.
- Output Fade|01:No Control,02:Manual,03:Auto|No Control switches the fader off. Manual fades by hand. Auto fades out and in again and again; the lower the fader, the longer the time between.|32,81|OF
@ bpm|Menu-BPM SYNC|62|1|How BPM SYNC switches.
- Mode|DirectA/B,TransitionA/B|Direct switches with a cut. Transition uses the transition that is chosen on the panel.|62|MODE
- Speed|BPMx1/4,BPMx1/2,BPMx1,BPMx2|How fast it switches, compared with the BPM on the display.|62|SPEED
@ pc|PC Input Setup|54,82|0|The computer picture of PC1 or PC2.
- Hposition|r:1:300:155|Moves the picture sideways. The factory value is 155 for NTSC and 222 for PAL. With Zoom on it goes from 0 to 550.|54,82
- Vposition|r:1:137:33|Moves the picture up and down. With Zoom on it goes from 0 to 990.|54,82
- Hsize|r:550:870:680|Width of the picture. In PAL 550 to 990.|54,82
- Vsize|r:250:523:430|Height of the picture. In PAL 350 to 623.|54,82
- Contrast|r:0:63:32|Contrast of the picture.|54,82
- Brightness|r:0:127:0|Brightness of the picture.|54,82
- Sharpness|r:0:31:31|How sharp the outlines are.|54,82
- Flick Filter|r:0:31:0|Reduces flicker.|54,82
- Color|r:0:63:32|Colour of the picture.|54,82
- Zoom|Off*,On|Enlarges the picture.|54,82
- Auto Detect|Off,On*|Finds the resolution of the computer by itself. Switch it off if a dark screen is read wrongly.|55
- PC Reset|EXEC|Puts this page back to the factory settings.|34
${U4.map((u,k)=>`@ u${k+1}|Menu-UserTrans${k+1}|39|1|User0${k+1}: the way of the fader is cut into eight parts, each with its own transition.
${L(1,8,i=>`- Position${i}|${mark(num(UT,3),u[i-1])}|The transition in part ${i} of the way of the fader.|38,82`)}
- Switching|${mark('Off,BPMx1,BPMx2,BPMx4',k==2?3:1)}|Off follows the fader. The others change the transition in the speed of the BPM display.|39`).join('\n')}
${P8.map(([h,v,s,b,c,d,e],k)=>`@ p${k+1}|PinP${k+1} Setup|44|0|Picture in picture ${k+1}.
- PinP-Hposi|r:0:600:${h}|Moves the small picture sideways. How far depends on the size.|44,83
- PinP-Vposi|r:0:207:${v}|Moves the small picture up and down. How far depends on the size.|44,83
- PinP-4:3 HVsize|r:0:220:${s}|Size of the small picture in the shape 4:3.|44,83
- PinP-Hsize|r:0:220:${s}|Width of the small picture.|44,83
- PinP-Vsize|r:0:220:${s}|Height of the small picture.|44,83
- PinP-Border|r:0:15:${b}|Width of the border. Not shown while a key effect is on.|44,83
- PinP-BColor|r:0:15:${c}|Colour of the border.|44,83
- PinP-Shadow|r:0:15:${d}|Length of the shadow. Not shown while a key effect is on.|44,83
- PinP-SColor|r:0:15:${e}|Colour of the shadow.|44,83
- PinP-Trimming|r:0:30:5|Cuts off the edges of the small picture.|44,83
- PinP-Reset|EXEC|Puts this page back to the factory settings.|34`).join('\n')}
@ key|Key Setup|47|0|How the keys cut out the picture.
- White-LumiKey Level|r:0:255:128|How much is cut out when white is removed.|47,83
- White-LumiKey Edge|r:1:15:14|How soft the edge is when white is removed.|47,83
- Black-LumiKey Level|r:0:255:128|How much is cut out when black is removed.|47,83
- Black-LumiKey Edge|r:1:15:14|How soft the edge is when black is removed.|47,83
- ChromaKey Color|Blue-Magenta,Blue-Cyan*,Red-Magenta,Red-Yellow,Magenta-Red,Magenta-Blue,Cyan-Green,Green-Cyan,Green-Red,Cyan-Blue,Yellow-Green,Yellow-Red|The colour that is cut out.|47,83
- ChromaKey Level|r:0:255:128|How much of the colour is cut out.|47,83
- ChromaKey Edge|r:1:15:14|How soft the edge is with chroma key.|47,83
- Silhouette Level|r:0:255:128|Where the border between dark and light lies for the SILHOUETTE effects.|47,83
- Key Reset|EXEC|Puts this page back to the factory settings.|34
@ mem|Menu-Memory Edit|29|1|Copies or exchanges memories. The first number is the position of the MEMORY knob.
- MEM|EXEC|Copy puts the present memory into another number. Exchange swaps the two. Press ENTER twice.|29,30
@ midi|Menu-MIDI|66|1|MIDI settings.
- MIDI Tx Channel|${N(1,16,i=>i==1?'1*':i).join(',')}|The MIDI channel that the V-8 sends on.|66
- MIDI Rx Channel|${N(1,16,i=>i==1?'1*':i).join(',')},Off|The MIDI channel that the V-8 listens to.|68
- MIDI Out/Thru Switch|Out,Thru*|Out sends the messages of the V-8 itself. Thru passes on what comes in at MIDI IN.|66
- V-LINK Switch|Off*,On|Switches V-LINK on, so the V-8 can control an RSS M-400.|73
- Note Mode|Off*,49Keys Mode,Assign Mode|Lets the keys of a MIDI keyboard choose the inputs. 49Keys uses the white keys from C2 to D4.|68
- Note Lower Key Assign|${notes(36)}|The lowest key for Assign Mode.|84
- Note Upper Key Assign|${notes(51)}|The highest key for Assign Mode.|84
- Device ID|${N(0,31,i=>'0x'+i.toString(16).toUpperCase().padStart(2,'0')+(i==16?'*':'')).join(',')}|The number of this unit for system messages. Both units need the same one when you copy settings.|69,84
${['A','B'].map(b=>as(`Input Select ${b}`,`the INPUT SELECT buttons of bus ${b}`,84,'CC 00+CC 32+PC')).join('\n')}
${['A','B'].map(b=>L(1,4,i=>as(`Effects-${b}${i}`,`effect button ${i} of bus ${b}`,84))).join('\n')}
${as('Fade A Switch','the FADE button of bus A',85)}
${as('Fade B Switch','the FADE button of bus B',85)}
${as('Control A','the CONTROL fader of bus A',85)}
${as('Control B','the CONTROL fader of bus B',85)}
${as('Video Fader','the video fader',85,'CC 11')}
${as('Transition','the TRANSITION buttons',85)}
${as('Transformer A','the TRANSFORMER button of bus A',85)}
${as('Transformer B','the TRANSFORMER button of bus B',85)}
${as('BPM SYNC','the BPM SYNC button',85)}
${as('Transition Time','the time of the transition in PR Control mode',85,'CC 07')}
${as('BPM/CONTROL','the BPM/CONTROL knob',85)}
${as('Output Fade','the OUTPUT FADE fader',85)}
${as('White/Black','the WHITE/BLACK switch',85)}
${as('PC Input Select','the PC INPUT SELECT switch',85)}
${as('Preview Output','the PREVIEW OUTPUT SELECT buttons',85)}
${as('Memory','the MEMORY knob',85,'CC 00+CC 32+PC')}
- Panel Mode|01:Video+MidiOut,02:Video Only,03:Midi Out Only|Chooses if the panel works the picture, sends MIDI, or both. With Midi Out Only most buttons no longer change the picture.|67|PANEL
- PR Control|Off*,On|Lets an EDIROL PR-80 or PR-50 (version 1.2 or later) control the V-8.|75
- MIDI Bulk Dump|EXEC|Sends all settings to another MIDI device or another V-8.|69,71
- MIDI Reset|EXEC|Puts this page back to the factory settings.|34
@ util|Menu-Utility|25|1|General settings.
- Memory Protect|Off*,On|On blocks changes to the settings.|25
- Video Sync Threshold|r:-48:79:0|Try this if a picture is distorted because its sync signal is weak.|56,86
-
- VideoA Bright Adjust|r:-60:61:0|Brightness of bus A.|56,86
- VideoA Color Adjust|r:-10:11:0|Colour of bus A.|56,86
- VideoA Hue Adjust|r:-125:126:0|Hue of bus A.|56,86
- VideoB Bright Adjust|r:-60:61:0|Brightness of bus B.|56,86
- VideoB Color Adjust|r:-10:11:0|Colour of bus B.|56,86
- VideoB Hue Adjust|r:-125:126:0|Hue of bus B.|56,86
- Video Display Range H|r:0:30:0|Width of the output picture.|57,86
- Video Display Range V|r:0:30:0|Height of the output picture.|57,86
- Video Out Black Level|0 IRE*,7.5 IRE|Black level of the output. PAL and Japan use 0 IRE, the United States 7.5 IRE.|57,86
-
- Video Fader Mode|Normal*,Quick|What happens when the fader does not match the output, for example after BPM SYNC. Normal waits until the fader passes that point. Quick jumps to the fader at once.|78
- Video Fader Curve|Curve-A*,Curve-B,Curve-C|How the picture follows the fader. The manual shows the three curves on page 78.|78
- Video Fader Calibrate A|EXEC|Sets the A end of the fader. Put the fader all the way at A first.|77
- Video Fader Calibrate B|EXEC|Sets the B end of the fader. Put the fader all the way at B first.|77
- Input Select Delay Time|r:0:30:10|The time for changing the input, in fields. A higher value avoids a disturbed picture.|35,86
-
- OutFade White Level|r:0:255:200|How white the picture gets with OUTPUT FADE.|32,87
- OutFade Black Level|r:0:255:0|How black the picture gets with OUTPUT FADE.|32,87
-
- Preview Display Mode|No Display,Mode1,Mode2*,Mode3|How much text the preview shows over the final picture.|27
- Preview Switch Pattern|Manual*,Prev Auto,${N(1,8,i=>'Always-'+i).join(',')},Always-Out,${N(2,8,i=>'Auto1-'+i).join(',')},Auto1-Out|Manual follows the buttons. Prev Auto shows the bus that is not on the output. Always stays on one picture. Auto goes round by itself.|22
- Preview Auto Speed|r:1:10:5|How fast the preview goes round with Auto.|22,87
- Preview Signal Check|Off,On*|On shows “No Signal” on the preview when an input is empty. Off shows black.|22
- Preview No Signal Color|Cyan*,Yellow,Red,Blue,SkyBlue,Green,Orange,Magenta|The background of “No Signal”. It cannot be changed for channel 8.|22,87
-
- No Signal Blueback|Off*,On|On shows blue on the output when there is no signal. Off shows black.|21
- OSD Horizontal Locate|r:-15:15:0|Moves the menu and the settings text sideways.|25,87
- OSD Vertical Locate|r:-5:5:0|Moves the menu and the settings text up and down.|25,87
- Color Bar Out|Off*,On|Sends colour bars to the output.|58
- Utility Reset|EXEC|Puts this page back to the factory settings.|34
- NTSC/PAL|NTSC,PAL|The video format of all inputs and outputs. The factory setting depends on the country.|59,87
@ fac|Factory Reset|33|0|Clears all your settings.
- Yes [ENTER] Sw|EXEC|Puts everything back to the factory state. All your settings are lost.|33`;
/* factory settings of the eight memories, page 88 */
const row=(...a)=>a,MT=[row(1,1,1,2,4,1,1,1),row(8,7,53,93,172,38,8,8),row(192,137,208,260,233,93,214,107),row(22,17,60,17,22,12,1,12),row(33,83,69,69,78,33,33,33),row(42,51,28,28,92,42,42,42),row(126,141,126,126,141,83,69,126),row(102,102,102,102,12,142,1,141),row(98,98,98,98,98,145,94,98),row(96,96,96,96,96,147,96,96),row(150,150,150,150,150,149,144,142),row(2,2,2,40,33,2,2,2),row(2,2,2,38,34,2,2,2),row(2,2,2,2,2,2,2,2),row(2,2,2,2,2,2,2,2),row(3,4,4,4,4,4,4,3),row(1,1,1,1,1,1,1,1)],KEY=['T1','T2','T3','A1','A2','A3','A4','B1','B2','B3','B4','TA','TB','OF','MODE','SPEED','PANEL'];
const MEMS=[null,...N(0,7,m=>Object.fromEntries(KEY.map((k,i)=>[k,MT[i][m]])))];
const pages={};let c;
for(const l of src.split('\n')){if(!l.trim())continue;if(l=='-'){c.items.push({gap:1});continue}const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2].split(',')[0],pic:+f[3],what:f[4],items:[]};continue}
 const o={n:f[0],what:f[2],p:f[3].split(',').map(Number),k:f[4]||''},r=f[1];if(!o.what||f.length>5||o.p.some(p=>!(p>19&&p<107)))throw Error('menu line '+l);
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';
 else if(/^r:/.test(r)){const q=r.split(':').map(Number);Object.assign(o,{t:'num',min:q[1],max:q[2],def:q[3]});if([o.min,o.max,o.def].some(isNaN)||o.def<o.min||o.def>o.max)throw Error('range '+l)}
 else{const a=r.split(',');o.t='opt';if(!o.k){const i=a.findIndex(x=>x.endsWith('*')&&!(c.id[0]=='u'&&c.id!='util'&&/am\*$/.test(x)));o.o=a.map((x,j)=>j==i?x.slice(0,-1):x);if(i>=0)o.def=o.o[i]}else{o.o=a;o.def=a[MEMS[1][o.k]-1]}}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items)if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);
/* PC input: other limits in PAL and with Zoom on (page 82) */
const ALT={Hposition:{pal:[1,300,222],zoom:[0,550,0]},Vposition:{zoom:[0,990,0]},Hsize:{pal:[550,990,840]},Vsize:{pal:[350,623,520]}},rng=(o,pal,zoom)=>{const a=ALT[o.n],q=a&&(zoom&&a.zoom||pal&&a.pal);return q?{...o,min:q[0],max:q[1],def:q[2]}:o};
const fmt=(o,v)=>v==null?'':o.t=='num'&&o.min<0&&v>0?'+'+v:String(v);
window.V8MENU={pages,TR,FX,UT,TF:{A:TF('A'),B:TF('B')},MEMS,pad,fmt,rng,opts:o=>{const s=o.def!=null?` Factory setting${o.k?' of memory 1':''}: ${fmt(o,o.def)}.`:'';return o.t=='opt'?(o.o.length>18?`${o.o[0]} … ${o.o.at(-1)}`:o.o.join(', '))+'.'+s:o.t=='num'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+s:o.t=='exec'?'Press ENTER to run it.':''}};
}
