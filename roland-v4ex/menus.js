/* Roland V-4EX: the menus (Owner's Manual, pages 41 to 44), the MIDI menu (Remote Control Guide, pages 4 to 10) and the two effect lists (pages 46 to 53).
   Page numbers above 100 mean the Remote Control Guide (page + 100). Used by the guide and by the practice panel.
   @ id|title|page|what       one menu page
   - Name|values|what|page
   values: a,b*,c (* = default that the manual states)   r:min:start:max:step:unit (start 5* or empty)   >id opens a page   EXEC   INFO:text (only described; the manual prints no list of values) */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),n3=n=>String(n).padStart(3,'0'),n2=n=>String(n).padStart(2,'0');
/* transition effects 001 to 259 and filter/compositing effects 001 to 148. Index = number */
const TR=['','Mix01','Fam01','Fam*','Nam01','Nam*',...N(1,99,i=>'Wipe'+n2(i)),...N(1,99,i=>'SWipe'+n2(i)),...N(1,4,i=>'Key0'+i),...N(1,26,i=>'Slide'+n2(i)),...N(1,26,i=>'Stretch'+n2(i)),'USER 1','USER 2','USER 3','USER 4'];
const FX=[''];for(const q of ['STILL','STROBE:9*','AFTERIMAGE:4*','FEEDBACK:4*','SHAKE*6','NEGATIVE:3*','COLORIZE:8*','FINDEDGE:8*','SILHOUETTE:8*','MONOCOLOR:8*','EMBOSS:8*','POSTERIZE:4*','COLORPASS:8*','W-LUMIKEY:0*','B-LUMIKEY:0*','CHROMAKEY:0*','FLIP-H','FLIP-V','FLIP-HV','FLIP*','MULTI-H:7*','MULTI-V:7*','MULTI-HV:7*','MIRROR-H:4*','MIRROR-V:4*','MIRROR-HV:4*','PinP:8*']){const m=/^(.*):(\d)\*$/.exec(q);if(m){if(m[2]=='0')FX.push(m[1]);else for(let i=1;i<=+m[2];i++)FX.push(m[1]+i);FX.push(m[1]+' *')}else if(q=='SHAKE*6')for(let i=1;i<7;i++)FX.push(`SHAKE${i} *`);else FX.push(q.replace(/\*$/,' *'))}
if(TR[227]!='Slide20'||TR[259]!='Stretch26'||FX.length!=149||FX[100]!='FLIP *'||FX[148]!='PinP *'||FX[94]!='B-LUMIKEY *')throw Error('effect lists');
const POS=[...N(1,203,i=>i),...N(208,227,i=>i)].map(i=>`${n3(i)} : ${TR[i]}`);
const USER=[[94,91,89,88,90,92,93,94],[5,6,9,10,12,13,14,16],[49,55,52,53,49,55,52,53],[87,76,99,44,24,68,24,87]].map(a=>a.map(i=>`${n3(5+i)} : Wipe${n2(i)}`)),SW=['OFF','OFF','BPMx2','OFF'];
const COL='BLACK,WHITE,GRAY,RED,GREEN,BLUE,YELLOW,CYAN,MAGENTA,ORANGE,GREN-CYAN,BLUE-MGNT,YELW-GREN,BLUE-CYAN,PINK',OF='OFF*,ON',H='r:0:64*:127:1:',PC='r:50:100*:150:0.1:%',P1='r:100:100*:150:0.1:%',POSN='r:-200:0*:500:1:';
const RES='AUTO*,480/576i,480/576p,720p,1080i,1080p,640x480,800x600,1024x768,1280x768,1280x1024,1366x768,1400x1050,1600x1200,1920x1200';
const pip=(a,b)=>`@ p${a}|PinP ${a}-${b}|42|Eight settings for the picture in picture, in two menus.
${L(a,b,i=>`- PinP ${i}|>p${a}.${i}|Position, size, border and shadow of picture in picture number ${i} (effect ${139+i}).|42`)}
${L(a,b,i=>`@ p${a}.${i}|PinP ${i}|42|Picture in picture number ${i}.
- SAVE CURRENT PinP|EXEC|Saves the inset as it is now under this number, for example after you moved it with your finger.|42
- H.POSITION|r:0::705:1:|Where the inset stands, sideways.|42
- V.POSITION|r:0::239:1:|Where the inset stands, up and down.|42
- HV.SIZE|r:1::220:1:|Size of the inset. Its shape stays the same.|42
- H.SIZE|r:1::220:1:|Width of the inset.|42
- V.SIZE|r:1::220:1:|Height of the inset.|42
- BORDER|r:0::15:1:|Width of the border around the inset.|42
- BORDER COLOR|${COL}|Colour of the border.|42
- SHADOW|r:0::15:1:|Length of the shadow of the inset.|42
- SHADOW COLOR|${COL}|Colour of the shadow.|42
- TRIMMING|r:0::30:1:|How much is cut off the edges of the inset.|42`)}`;
/* lines that return in the three MIDI modes */
const ctl=(p,p2,x)=>{const w={'VIDEO FADER':'the video fader','TRANSITION TIME':'the transition time','TRANSITION SEL':'the choice of the transition','TRANSFORMER A':'TRANSFORMER A','TRANSFORMER B':'TRANSFORMER B','BPM/SYNC':'BPM SYNC'};return Object.entries(w).filter(([n])=>!(p=='MVC'&&/FORMER/.test(n))).map(([n,t])=>`- ${p}:${n}|INFO:|Which MIDI message works ${t}.${n=='TRANSITION TIME'?p=='STD'?' For when AUTO TRANSITION is on.':' The standard uses control change 5.':''}|${p2}`).join('\n')};
const eff=(p,pa,pb,c)=>'AB'.split('').map(b=>L(1,4,i=>`- ${p}:EFFECTS ${b}${i}|INFO:|Which MIDI message switches ${b}-bus effect button ${i} on and off.|${(b=='A'?i<=c:pb==pa)?pa:pb}`)).join('\n');
const note=(p,a,u)=>`- ${p}:NOTE CTRL MODE|INFO:|How notes from a keyboard choose the input.${u?' The standard has this off.':''}|${a}
- ${p}:NOTE CTRL UPPKEY|INFO:|The highest note that chooses an input.${u?' The standard is note 84.':''}|${a}
- ${p}:NOTE CTRL LOWKEY|INFO:|The lowest note that chooses an input.${u?' The standard is note 36.':''}|${a}`;
const src=`
@ key|KEY|41|How chroma key, luminance key and silhouette cut out the picture.
- WHITE LUMI KEY LEVEL|r:0:128*:255:1:|How much white becomes see-through with the white luminance key.|41
- WHITE LUMI KEY EDGE|r:1:14*:15:1:|How soft the edge is with the white luminance key.|41
- BLACK LUMI KEY LEVEL|r:0:128*:255:1:|How much black becomes see-through with the black luminance key.|41
- BLACK LUMI KEY EDGE|r:1:14*:15:1:|How soft the edge is with the black luminance key.|41
- CHROMA KEY COLOR|BLUE-MGNT,BLUE-CYAN*,RED-MGNT,RED-YELW,MGNT-RED,MGNT-BLUE,CYAN-GREN,GREN-CYAN,GREN-RED,CYAN-BLUE,YELW-GREN,YELW-RED|Which colour chroma key makes see-through.|41
- CHROMA KEY LEVEL|r:0:128*:255:1:|How much of that colour becomes see-through.|41
- CHROMA KEY EDGE|r:1:14*:15:1:|How soft the edge is with chroma key.|41
- SILHOUETTE LEVEL|r:0:128*:255:1:|Where the silhouette effect draws the line between light and dark.|41
@ tr|TRANSITION|41|Your own transitions: eight effects spread over the travel of the video fader.
${L(1,4,i=>`- USER ${i}|>tr.${i}|The eight effects of your own transition number ${i}.|41`)}
${L(1,4,i=>`@ tr.${i}|USER ${i}|41|Your own transition number ${i}.
${L(1,8,j=>`- POSITION ${j}|${POS.map(x=>x==USER[i-1][j-1]?x+'*':x).join(',')}|The effect at position ${j} of the fader${j==1?', the A-bus end':j==8?', the B-bus end':''}.|41`)}
- SWITCHING|${['OFF','BPMx1','BPMx2','BPMx4'].map(x=>x==SW[i-1]?x+'*':x).join(',')}|Steps through the eight effects by itself, in time with the BPM.|41`)}
${pip(1,4)}
${pip(5,8)}
@ ch4|CH4 ADJUST|43|Corrections for the picture on channel 4. They do not work for its composite input.
- H.POSITION|${POSN}|Moves the picture sideways. Which part of the range works depends on the input resolution.|43
- V.POSITION|${POSN}|Moves the picture up or down. Which part of the range works depends on the input resolution.|43
- H.SIZE|${P1}|Width of the picture.|43
- V.SIZE|${P1}|Height of the picture.|43
- CONTRAST|${H}|More or less difference between light and dark.|43
- BRIGHTNESS|${H}|Lighter or darker.|43
- SHARPNESS|r:0:0*:127:1:|Sharper outlines.|43
- FLICK FILTER|r:0:7*:10:1:|Reduces flicker by evening out the brightness of neighbouring lines.|43
- COLOR|${H}|Stronger or paler colours.|43
- INPUT RESOLUTION|${RES}|The resolution of the input. It works when channel 4 uses HDMI or RGB/COMPONENT.|43
@ mem|MEMORY|43|Copies, exchanges or protects the settings of the memory you chose with the MEMORY dial.
- COPY MEMORY|DO:2*,3,4,5,6,7,8,ALL|Copies the present memory to another number. ALL copies it to every number except 1.|43
- EXCHANGE MEMORY|DO:2*,3,4,5,6,7,8|Exchanges the present memory with another number.|43
- MEMORY PROTECT|${OF}|With ON, the settings of the present memory cannot be overwritten.|43
@ midi|MIDI|104|Remote control over MIDI or USB, explained in the separate Remote Control Guide. COM lines are common, STD is the standard mode, MVC is MIDI Visual Control, V-L is V-LINK.
- COM:Rx SOURCE|INFO:USB|Where MIDI messages come in: USB or MIDI IN.|104
- COM:MIDI OUT|INFO:OUT|Whether MIDI OUT sends its own messages or passes on what comes in. Passing on (thru) stops its own messages.|104
- COM:Tx CHANNEL|INFO:1|The MIDI channel for sending.|104
- COM:V-LINK MASTER|INFO:OFF|Turns the remote control of a Roland V-Mixer on or off.|104
- COM:Rx TEMPO CLOCK|INFO:OFF|Lets the MIDI tempo clock set the pace of BPM SYNC.|104
- STD:DEVICE ID|INFO:17(10h)|The number of this unit for system exclusive messages.|105
- STD:Tx BULK DUMP|INFO:|Sends all settings of the unit over MIDI. COM:MIDI OUT must be set to OUT.|105
- STD:Rx BULK DUMP|INFO:|Receives all settings over MIDI.|105
- STD:Rx CHANNEL|INFO:|The MIDI channel for receiving. When it is off, channel messages are ignored.|105
- STD:AUTO TRANSITION|INFO:|Turns the automatic transition on or off.|105
${note('STD',105)}
${ctl('STD',105)}
- STD:AUDIO LEVEL|INFO:|Which MIDI message sets the output volume.|105
${L(1,4,i=>`- STD:AUDIO CH${i} LEVEL|INFO:|Which MIDI message sets the sound level of channel ${i}.|105`)}
- STD:AUDIO IN LEVEL|INFO:|Which MIDI message sets the level of AUDIO IN.|105
- STD:AUDIO DELAY 1|INFO:|Which MIDI message sets the delay of the output sound.|105
- STD:AUDIO DELAY 2|INFO:|Which MIDI message sets the delay of AUDIO IN.|106
${eff('STD',106,106,4)}
- STD:OUTPUT FADE|INFO:|Which MIDI message works the output fade.|106
- STD:FREEZE|INFO:|Which MIDI message works FREEZE.|106
- MVC:DEVICE ID|INFO:|The number of this unit for MVC messages.|107
- MVC:CLIP CTRL CH|INFO:|The MIDI channel that chooses the input. The standard is channel 1.|107
- MVC:AUTO TRANSITION|INFO:|Turns the automatic transition on or off. Normally on.|107
${note('MVC',107,1)}
${ctl('MVC',107)}
- MVC:AUDIO LEVEL CTRL|INFO:|Which MIDI message sets the output volume.|107
- MVC:EFFECT CTRL CH|INFO:|The MIDI channel for the effects and the output fade. The standard is channel 1.|107
${eff('MVC',107,108,3)}
- MVC:OUTPUT FADE CTRL|INFO:|Which MIDI message works the output fade.|108
- V-L:DEVICE ID|INFO:|The number of this unit for V-LINK messages.|109
- V-L:CLIP CTRL CH|INFO:|The MIDI channel that chooses the input. The standard is channel 1.|109
- V-L:AUTO TRANSITION|INFO:|Turns the automatic transition on or off. The standard is on.|109
${note('V-L',109,1)}
${ctl('V-L',109)}
- V-L:AUDIO LEVEL CTRL|INFO:|Which MIDI message sets the output volume.|109
- V-L:COLOR CTRL CH|INFO:|The MIDI channel for the effects and the output fade. The standard is channel 1.|109
${eff('V-L',109,110,4).replace(/(EFFECTS B1\|.*\|)110/,'$1109')}
- V-L:OUTPUT FADE CTRL|INFO:|Which MIDI message works the output fade.|110
@ set|SETUP|44|Settings of the whole unit.
- HDCP|${OF}|Turn it on for copy-protected sources. The composite, RGB/COMPONENT and USB outputs then stop.|44
- OUTPUT RESOLUTION|${RES}|The resolution of the output.|44
- OUTPUT H.POSITION|${POSN}|Moves the output picture sideways. Which part of the range works depends on the output resolution.|44
- OUTPUT V.POSITION|${POSN}|Moves the output picture up or down. Which part of the range works depends on the output resolution.|44
- OUTPUT H.SIZE|${PC}|Width of the output picture.|44
- OUTPUT V.SIZE|${PC}|Height of the output picture.|44
- OUTPUT CONTRAST|${H}|More or less difference between light and dark.|44
- OUTPUT BRIGHTNESS|${H}|Lighter or darker.|44
- OUTPUT COLOR|${H}|Stronger or paler colours.|44
- OUTPUT COLOR SPACE|AUTO*,RGB-FULL,RGB-LIMIT,YCbCr|How the colours are coded at the output.|44
- OUTPUT DVI-D/HDMI|AUTO*,DVI-D,HDMI|What kind of signal the HDMI output sends.|44
- OUTFADE WHITE LEVEL|r:0:255*:255:1:|How white the picture gets when you fade to white.|44
- OUTFADE BLACK LEVEL|r:0:0*:255:1:|How black the picture gets when you fade to black.|44
- AUTO CHANNEL SCAN|${OF}|Goes through channels 1 to 4 by itself. Channels without a picture are skipped.|44
- AUTO SCAN TIME|r:1:5*:120:1:sec|How long each channel stays.|44
- AUTO TRANSITION TIME|r:0:0.5*:4:0.1:sec|How long the change between the channels takes.|44
- AUDIO IN-CH4 FOLLOW|${OF}|With ON, AUDIO IN comes up when you switch to channel 4.|44
- NAM/FAM CROSS POINT|r:0:50*:100:1:|Where the two pictures cross with the transitions Fam* and Nam*.|44
- FADER MODE|NORMAL*,QUICK|What happens when the fader does not match the output. NORMAL waits until it matches, QUICK jumps at once.|44
- FADER CURVE|CURVE-A*,CURVE-B,CURVE-C|How the picture follows the fader. A uses the whole travel, B reacts most in the middle, C only in the middle.|44
- FADER CALIBRATE A|EXEC|Sets the A-bus end of the fader again.|44
- FADER CALIBRATE B|EXEC|Sets the B-bus end of the fader again.|44
- LCD PREVIEW ASPECT|16:9*,4:3|Shape of the picture on the built-in monitor.|44
- LCD BRIGHTNESS|LOW,HIGH*|Brightness of the built-in monitor.|44
- MENU DISPLAY LEVEL|r:5:13*:15:1:|How strongly the menu is shown.|44
- BCKGND LEV - OVERLAY|r:1:12*:12:1:|Brightness of the four pictures behind the output picture in the INPUT + OUTPUT view.|44
- NO SIGNAL BACK|BLACK*,BLUE|The colour of a channel without a picture.|44
- COLOR BAR OUTPUT|${OF}|Sends colour bars to the output.|44
- AUTO OFF|OFF,ON*|Switches the unit off after 240 minutes without operation and without video input.|44
- USB STREAMING|OUTPUT*,MONITOR|What the USB port sends: the final picture or the picture of the monitor.|44
- NTSC/PAL|NTSC,PAL|The TV standard, for 59.94 Hz or 50 Hz.|44
- FACTORY RESET|EXEC|Puts all settings back to the factory state.|44`;
const pages={};let c;const mk=x=>x.replace(/\*$/,'');
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],items:[]};continue}
 const o={n:f[0],what:f[2],p:+f[3]};let r=f[1];if(r==null||!(o.p>40&&o.p<45||o.p>103&&o.p<111)||!o.what||f.length>4)throw Error('menu line '+l);
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5);if(/BULK/.test(o.n))o.nobox=1}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',min:+q[1],max:+q[3],step:+q[4],u:q[5]||''});if(q[2])o.def=parseFloat(q[2])}
 else{if(r.startsWith('DO:')){o.do=1;r=r.slice(3)}const a=r.split(','),i=c.id.startsWith('tr.')&&o.n!='SWITCHING'?a.findIndex(x=>x.endsWith('**')||/\d\*$/.test(x)):a.findIndex(x=>x.endsWith('*'));o.t='opt';o.o=a.map(mk);if(i>=0)o.def=o.o[i]}
 if(o.t=='exec'&&/CALIB|RESET/.test(o.n))o.nobox=1;if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items)if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);
const cats=['key','tr','p1','p5','ch4','mem','midi','set'],fmt=(o,v)=>v==null?'':o.t!='range'?String(v):(o.step<1?v.toFixed(1):String(v))+o.u;
window.V4MENU={pages,cats,TR,FX,n3,fmt,opts:o=>{const s=o.def!=null?` Default: ${fmt(o,o.def)}.`:' The manual prints no default.';return o.t=='opt'?(o.o.length>18?`${o.o[0]} … ${o.o.at(-1)}, except the Key effects`:o.o.join(', '))+'.'+s:o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+s:o.t=='exec'?'Press VALUE to run it.':o.t=='info'?(o.v?`The picture in the guide shows ${o.v}. `:'')+(o.nobox?'':'Roland prints no list of values for this line.'):''}};
}
