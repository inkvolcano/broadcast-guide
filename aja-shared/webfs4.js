// Screens that look the same on the web pages of the AJA FS4 (manual v3.1r1, p. 105 to 116) and FS-HDR (manual v4.3r1, p. 131 to 148).
const FS4_CH='Input,Format,Timing,Scale,Keyer,Test Gen,Color,ANC,Freeze',FS4_AU='Level,Delay,Map';
const FS4_MENU=(sys,v1)=>[['System',sys],['Channels',null],[v1||'Vid 1 .',FS4_CH,'Vid 1'],['Vid 2 .',FS4_CH,'Vid 2'],['Vid 3 .',FS4_CH,'Vid 3'],['Vid 4 .',FS4_CH,'Vid 4'],['EMBED',FS4_AU,'EMBED'],['AES',FS4_AU,'AES']];
// p: page numbers in the order of the list below
const FS4_WEB=(p,pat)=>{const o={},S=[1,2,3,4,5,6,7,8],V=(n,i,w,r,x)=>o['Vid 1/'+n]={p:p[i],g:'VIDEO',t:'Video 1 - '+n,w,r,...x};
V('Input',0,'Which input this channel uses, and what happens when the signal is lost.',`Input | SDI1
Loss of Input | Black
Reverse Telecine | Auto
Input Scan Format | Auto`);
V('Format',1,'Output format, link settings and how the picture is converted.',`Output Format | Follow INPUT
Link Cfg SDI1 | Sngl Lnk LvlA
Link Cfg SDI5 | Sngl Lnk LvlA
SD Aspect Ratio | Off
Up Convert Mode | 4x3 Pillar
Down Convert Mode | Crop`);
V('Timing',2,'Output timing and picture delay.',`Maintain A/V Sync | Off
Output Timing H ~ 0 pixels ~ 0
Output Timing V ~ 0 lines ~ .5
Frame Delay ~ 0 Frames ~ 0
Ch to Ch HFR Sync | Off`);
V('Scale',3,'Own size and position, region of interest, and deinterlacing.',`Custom Size/Pos | Off
Region Of Interest | Off
1080i Output Filter | Off
Deinterlacer | Max`);
V('Keyer',4,'The background beside the picture.',`Background Fill | Black
Sidebar Edge ~ 0 ~ 0
Matte Luma ~ 50 % ~ .5
Matte Chroma ~ 50 % ~ .5
Matte Hue ~ 0 degrees ~ 0`);
V('Test Gen',5,'The built-in test picture.',`Test Pattern Gen | Off
Test Pattern | ${pat}`);
V('ANC',7,'AFD, captions, VPID and timecode.',`AFD Out | Off
AFD Output Lines ~ 10 ~ 0
Down Convert AFD dflt | Hold Last
Caption Xlator | Off
SD Line 21 Blanking | Blank
Override VPID | Off
Timecode Xlator | Off`);
V('Freeze',8,'Holds the output picture.',`Freeze Output | Off`);
for(const v of [2,3,4])for(const n of FS4_CH.split(','))o[`Vid ${v}/${n}`]={p:p[0],no:'The manual only pictures the screens of Vid 1. In four channel mode Vid 1 to Vid 4 each have their own group in the menu.'};
o['EMBED/Level']={p:p[9],g:'AUDIO',end:1,t:'EMBED - Level',w:'Level and phase of the sound in the SDI inputs.',r:S.map(i=>`SDI${i} Level | Unity`).join('\n')+'\nSDI1 Phase | Unity'};
o['EMBED/Delay']={p:p[10],g:'AUDIO',end:1,t:'EMBED - Delay',w:'Delay of the sound in the SDI inputs.',r:[1,2,3,4].map(i=>`SDI${i} Delay | Global
SDI${i} Delay Global ~ 0 Samples (0.0 ms) ~ 0`).join('\n')};
o['EMBED/Map']={p:p[11],g:'AUDIO',t:'EMBED - Map',w:'Which sound goes into each picture channel.',r:[1,2,3,4].map(i=>`Vid${i} Audio Out | SDI${i} Input`).join('\n')};
o['AES/Level']={p:p[12],g:'AUDIO',t:'AES - Level',w:'Level and phase of the AES and MADI inputs.',r:['Level','Phase'].flatMap(x=>['AES','MADIBNC','MADIFIB'].map(s=>`${s} ${x} | Unity`)).join('\n')};
o['AES/Delay']={p:p[13],g:'AUDIO',t:'AES - Delay',w:'Delay of the AES and MADI inputs.',r:['AES','MADIBNC','MADIFIB'].map(s=>`${s} Delay | Global
${s} Delay Global ~ 0 Samples (0.0 ms) ~ 0`).join('\n')};
o['AES/Map']={p:p[14],g:'AUDIO',t:'AES - Map',w:'Which sound goes to the AES and MADI outputs.',r:`AES Audio Out | AES/EBU In
MADI BNC Audio Out | MADI BNC In
MADI Fiber Audio Out | MADI Fiber In`};
return o};
const FS4_REMOTE=`Remote Control | Local+Remote
Authentication | Disabled
GPI IN1 Response | No Action
GPI IN2 Response | No Action
GPI IN3 Response | No Action
GPI IN4 Response | No Action
GPI 1 Out | No Action
GPI 2 Out | No Action
GPI 3 Out | No Action
GPI 4 Out | No Action`;
const FS4_4K=(a,b,c,m,tr)=>[{t:'4K/UHD Enhanced Single Channel Mode',c:[['',['Video',`Channel Name;.
INPUT;1-4 QuadLink;UHD2160p2997
OUTPUT;Follow INPUT;UHD2160p2997
Input Image Mapping;Auto
Output Image Mapping;Quadrant
${tr}Caption Translator;Off;HD CC Not Detected
Proc Amp;Off
UFC Custom;Off;Off
Override VPID;Off
SDI Mon Override VPID;Off`]],['',['Video Input Status',[1,2,3,4].map(i=>`SDI ${i};1080p2997;${a};${b}`).join('\n')+'\n'+[5,6,7,8].map(i=>`SDI ${i};No SFP`).join('\n')]]]},{c:[['',['Genlock',`Genlock Source;Reference;1080i5994`]],['',['Monitor',`Monitor Out;1080p2997`]]]},{t:'Audio Output',c:[['',['',[`Global Audio Output;Off
AES;AES/EBU In
MADI BNC;MADI BNC In
MADI Fiber;${c}`,`Vid 1 Embed;SDI1 Input`]]]]},{t:'MADI',c:[['',['MADI Inputs',`MADI BNC;64ch;Absent
MADI Fiber;64ch;Absent`]],['',['MADI Outputs',`MADI Output Mode;${m}`]]]}];
const FS4_LOW=(sig,gen,mon,fib,m)=>[{c:[['',['Genlock',`Genlock Source;Reference;${gen}`]],['',['Monitor',`Monitor Out;Vid1 Output;${mon}`]]]},{c:[['',['Video Input Status',[[1,2,3,4].map(i=>`SDI ${i};${sig};BT.709;SDR`).join('\n'),[5,6,7,8].map(i=>`SDI ${i};No SFP`).join('\n')]]]]},{t:'Audio Output',c:[['',['',[`Global Audio Output;Off
AES;AES/EBU In
MADI BNC;MADI BNC In
MADI Fiber;${fib}`,[1,2,3,4].map(i=>`Vid ${i} Embed;SDI${i} Input`).join('\n')]]]]},{t:'MADI',c:[['',['MADI Inputs',`MADI BNC;64ch;Absent
MADI Fiber;64ch;Absent`]],['',['MADI Outputs',`MADI Output Mode;${m}`]]]}];
