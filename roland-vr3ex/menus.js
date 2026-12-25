/* Roland VR-3EX menus, from the Owner's Manual (menu list, pages 47 to 51; screens on pages 18 to 45).
   Used by the guide and by the practice panel.
   A page: @id|title|page that opens it|manual pages (N in front: not pictured in the manual)|button. Then its lines: place|name|values|what|pages
   values: a,b*,c (* = default)  r:min:default:max:step:unit (? after the default = the manual gives none, this is only where the practice panel starts)  x (does something)  >page  ! in front = only used after you press VALUE */
{
const OO='OFF*,ON',ON='OFF,ON*',RES='480/576i,480/576p,720p,1080i,1080p,640 x 480,800 x 600,1024 x 768,1280 x 768,1280 x 1024,1366 x 768,1400 x 1050,1600 x 1200,1920 x 1200',COL=d=>'BLACK,WHITE,GRAY,RED,GREEN,BLUE,YELLOW,CYAN,MAGENTA,ORANGE,GREN-CYAN,BLUE-MGNT,YELW-GREN,BLUE-CYAN,PINK'.replace(d,d+'*');
const nn=(p,n)=>Array.from({length:n},(_,i)=>p+String(i+1).padStart(2,'0')).join(','),RAT='1.0:1,1.2:1,1.5:1,2.0:1,2.8:1,4.0:1,8.0:1,16:1,INF:1*',FX='OFF*,STROBE,NEGATIVE,COLORIZE,FINDEDGE,SILHOUETTE,MONOCHROME,SEPIA,EMBOSS,POSTERIZE,COLOR PASS,MULTI';
const FXT='STROBE makes the picture move in steps. NEGATIVE turns light and colours around. COLORIZE adds colour. FINDEDGE keeps only the outlines. SILHOUETTE makes dark parts black and colours the light parts. MONOCHROME is black and white. SEPIA gives a brown tint. EMBOSS looks like relief. POSTERIZE uses fewer steps of brightness. COLOR PASS keeps one colour. MULTI repeats the picture several times.';
const eq=(k,q,p)=>`${k}1|EQ HI|r:-15:0${q}:15:1:dB|Makes the high tones louder or softer.|${p},36
${k}2|EQ MID|r:-15:0${q}:15:1:dB|Makes the middle tones louder or softer.|${p},36
${k}3|EQ LO|r:-15:0${q}:15:1:dB|Makes the low tones louder or softer.|${p},36`;
const eqp=(id,t,p,pic)=>`@${id}hi|${t}: EQ HI|${id}|N${p},36
c1|FREQ|r:700:8000:11000:100:Hz|Which high tones EQ HI changes.|${p},36
@${id}mid|${t}: EQ MID|${id}|${pic?'':'N'}${p},36
c1|FREQ|r:20:2500:10000:10:Hz|Which middle tones EQ MID changes.|${p},36
c2|Q|r:0.5:0.5:16:.1:|How wide the changed part is.|${p},36
@${id}lo|${t}: EQ LO|${id}|N${p},36
c1|FREQ|r:55:110:800:5:Hz|Which low tones EQ LO changes.|${p},36`;
const gc=(id,t,p,th)=>`@${id}gate|${t}: GATE|${id}|N${p},36
c1|THRESHOLD|r:-50:${th}:0:1:dB|Sound below this level is taken away.|${p},36
c2|RELEASE|r:30:500:5000:10:ms|How long it takes until the sound is fully gone.|${p},36
@${id}comp|${t}: COMP|${id}|N${p},36
c1|THRESHOLD|r:-50:-16:0:1:dB|Sound above this level is made softer.|${p},36
c2|RATIO|${RAT}|How strongly it is made softer. 1.0:1 does nothing.|${p},36
c3|ATTACK|r:0.2:50:100:.1:ms|How quickly it starts.|${p},36
c4|RELEASE|r:30:500:5000:10:ms|How long it goes on after the sound drops below the threshold.|${p},36`;
const sm=(w,p)=>`h1|SOLO|${OO}|Only channels with SOLO on are heard in the headphones. The other outputs do not change. Blue is on.|${p},38
h2|MUTE|${OO}|Silences ${w}. Red is on.|${p},38`;
const lv=(k,n0,w,p,d,aux=100,x='')=>`${k}${n0}|LEVEL|r:0:${d}?:127:1:|Volume of ${w}. The same as its fader or knob.${x}|${p},35
${k}${n0+1}|AUX SEND|r:0:${aux}:127:1:|How much of ${w} goes to the AUX bus.|${p},39
${k}${n0+2}|REV SEND|r:0:100:127:1:|How much of ${w} goes to the reverb.|${p},37`;
const dl=p=>`e4|DELAY|r:0:0:500:.1:ms|Holds the sound back, so that it matches the picture.|${p},38
e5|AUX DELAY|r:0:0:500:.1:ms|Holds back the sound that goes to the AUX bus.|${p},38`,G=`d4|GATE|${OO}|Takes away sound below a level that you set, such as hiss in the pauses.|P,36
d5|COMP|${OO}|Compressor: makes loud parts softer, so that loud and soft lie closer together.|P,36
e1|HPF|${OO}|Takes away low rumble, below 75 Hz.|P,36`;
const ch=i=>`
@a${i}|CH${i} SETUP|0|49,34,36|SETUP of channel ${i}
${sm('channel '+i,49)}
c1|GAIN|r:0:32?:64:1:dB|How sensitive the input is. The same as the GAIN knob.|49,34
${lv('c',2,'channel '+i,49,93)}
c5|PAN|pan|Places the sound left or right.|49,34
${eq('d','?',49)}
${G.replace(/P(?=,36)/g,49)}
${dl(49)}
${eqp('a'+i,'CH'+i,49,1)}
${gc('a'+i,'CH'+i,49,-48)}`;
const line=(id,t,b,w,p,q,d)=>`
@${id}|${t} SETUP|0|N${p},36|${b}
${sm(w,p)}
${lv('c',1,w,p,d)}
${eq('d',q,p)}
${dl(p)}
${eqp(id,t,p)}`;
const T=`
@r|MENU|0|18|MENU
@ch4|VIDEO CH4|r|47,22
1|RESOLUTION|!AUTO*,${RES}|The format of the picture on channel 4. AUTO finds it by itself.|47,22
2|H. POSITION|r:-200:0:500:1:|Moves the picture left or right. How far it can go depends on the format.|47,22
3|V. POSITION|r:-200:0:500:1:|Moves the picture up or down. How far it can go depends on the format.|47,22
4|H. SIZE|r:100:100:150:.1:%|Makes the picture wider.|47,22
5|V. SIZE|r:100:100:150:.1:%|Makes the picture higher.|47,22
6|CONTRAST|r:0:64:127:1:|Changes the contrast of channel 4.|47,22
7|BRIGHTNESS|r:0:64:127:1:|Changes the brightness of channel 4.|47,22
8|SHARPNESS|r:0:0:127:1:|Makes outlines sharper.|47,22
9|FLICK FILTER|r:0:7:10:1:|Makes flicker weaker.|47,22
10|COLOR|r:0:64:127:1:|Changes the strength of the colours of channel 4.|47,22
@pinp|PinP|r|47,28
1|H. POSITION|r:0:450?:705:1:|Moves the inset left or right. You can also drag it on the screen.|47,28
2|V. POSITION|r:0:160?:239:1:|Moves the inset up or down. You can also drag it on the screen.|47,28
3|HV. SIZE|r:1:70?:220:1:|Makes the inset larger or smaller in the same shape. The unit shows this line as 4:3 HV.SIZE.|47,28
4|H. SIZE|r:1:70?:220:1:|Makes the inset wider or narrower.|47,28
5|V. SIZE|r:1:70?:220:1:|Makes the inset higher or lower.|47,28
6|BORDER|r:0:3:15:1:|Width of the border around the inset.|47,28
7|BORDER COLOR|${COL('WHITE')}|Colour of the border.|47,28
8|SHADOW|r:0:0:15:1:|Length of the shadow behind the inset.|47,28
9|SHADOW COLOR|${COL('BLACK')}|Colour of the shadow.|47,28
10|TRIMMING|r:0:5:30:1:|Cuts off the edges of the inset.|47,28
11|PREVIOUS SELECT|${OO}|ON: when you press PinP, the inset uses the same channel as last time.|47,28
@split|SPLIT|r|N47,29
1|A-CENTER|r:0:50:100:1:%|Which part of picture A you see. Does nothing with a STRETCH pattern.|47,29
2|B-CENTER|r:0:50:100:1:%|Which part of picture B you see. Does nothing with a STRETCH pattern.|47,29
3|SOFT EDGE|${OO}|Makes the edge between the two pictures soft. Does nothing with a STRETCH pattern.|47,29
4|PATTERN|V. CENTER*,H. CENTER,V. STRETCH,H. STRETCH|V. puts the pictures next to each other, H. one above the other. CENTER cuts them off, STRETCH pulls them out of shape.|47,28
5|PREVIOUS SELECT|${OO}|ON: when you press SPLIT, both sides use the same channels as last time.|47,29
@key|KEY|r|47,30,31
1|KEY CHANNEL|CH1,CH2,CH3,CH4*,OFF|The channel that goes on top of the picture. OFF: the KEY button does nothing.|47,30
2|CHROMA KEY COLOR|BLUE*,GREEN|The background colour that disappears when you turn KEY LEVEL to CHR.|47,31
3|CHROMA KEY EDGE|r:0:128:255:1:|How soft the edge is with a chroma key.|47,31
4|LUMI KEY COLOR|BLACK*,WHITE|The background that disappears when you turn KEY LEVEL to LUMI.|47,30
5|LUMI KEY EDGE|r:0:128:255:1:|How soft the edge is with a luminance key.|47,30
@vout|VIDEO OUTPUT|r|48,20,21
1|OUTPUT RESOLUTION|!AUTO*,${RES}|The format on the HDMI and RGB/COMPONENT outputs. Both always give the same one. AUTO looks at the connected screen.|48,20
2|OUTPUT H. POSITION|r:-200:0:500:1:|Moves the main picture left or right.|48,21
3|OUTPUT V. POSITION|r:-200:0:500:1:|Moves the main picture up or down.|48,21
4|OUTPUT H. SIZE|r:50:100:150:.1:%|Makes the main picture wider or narrower.|48,21
5|OUTPUT V. SIZE|r:50:100:150:.1:%|Makes the main picture higher or lower.|48,21
6|OUTPUT CONTRAST|r:0:64:127:1:|Changes the contrast of the main picture.|48,21
7|OUTPUT BRIGHTNESS|r:0:64:127:1:|Changes the brightness of the main picture.|48,21
8|OUTPUT COLOR|r:0:64:127:1:|Changes the strength of the colours of the main picture.|48,21
9|OUTPUT COLOR SPACE|AUTO*,RGB-FULL,RGB-LIMIT,YCbCr|How colours are sent on the HDMI and RGB/COMPONENT outputs.|48,21
10|OUTPUT DVI-D/HDMI|!AUTO*,DVI-D,HDMI|What kind of signal the HDMI output gives.|48,21
11|OUTFADE WHITE LEVEL|r:0:255:255:1:|How white the picture gets when you turn OUTPUT to WHITE.|48,26
12|OUTFADE BLACK LEVEL|r:0:0:255:1:|How dark the picture gets when you turn OUTPUT to BLACK.|48,26
@mem|MEMORY|r|48,42
1|SAVE SETTING|!1*,2,3,4|Saves all settings and the state of the panel in this memory. Press VALUE, read the question and press VALUE again.|48,42
2|LOAD SETTING|!1*,2,3,4|Brings back the settings of this memory. Press VALUE, read the question and press VALUE again.|48,42
3|MANUAL MODE|${OO}|ON: knobs and faders keep the value of their present position when you load a memory.|48,42
4|POWER ON LOAD|OFF*,1,2,3,4|The memory that is loaded when you turn the unit on.|48,42
@midi|MIDI|r|N48,43
1|STD: Tx BULK DUMP|x|Sends all settings to the computer, for a backup with the VR-3EX RCS program.|43
2|STD: Rx BULK DUMP|x|Receives a backup from the computer.|43
@sys|SETUP|r|48,23,44,45
1|HDCP|!OFF*,ON|ON: copy-protected pictures can come in. Then only the HDMI connectors give a picture and sound, and the headphones keep working.|48,23
2|AUTO CHANNEL SCAN|${OO}|ON: the unit goes through channels 1 to 4 by itself and skips channels without a picture. You cannot switch by hand then.|48,25
3|AUTO SCAN TIME|r:1:5:120:1:sec|How long each channel stays.|48,25
4|LCD PREVIEW ASPECT|16:9*,4:3|Shape of the pictures on the built-in screen.|48,17
5|LCD BRIGHTNESS|LOW,HIGH*|Brightness of the built-in screen.|48,17
6|MENU DISPLAY LEVEL|r:5:13:15:1:|Brightness of the menu.|48,18
7|BCKGND LEV - OVERLAY|r:1:12:12:1:|Brightness of the four pictures behind the output picture in the IN+OUT view.|48,17
8|LEVEL METER DISPLAY|${ON}|Shows or hides the sound meters at the bottom of the screen.|48,17
9|NO SIGNAL BACK|BLACK*,BLUE|Colour of an input without a picture.|48
10|COLOR BAR OUTPUT|${OO}|Sends colour bars to the output, to adjust a screen.|48,21
11|AUTO OFF|${ON}|Turns the unit off after 240 minutes without any press, picture or sound.|48,44
12|NTSC/PAL|!NTSC*,PAL|NTSC runs at 59.94, PAL at 50 pictures a second. Turn the unit off and on after you change it. The manual marks no default: the practice panel starts at NTSC, as in its pictures.|48,45
13|FACTORY RESET|x|Puts everything back to the factory settings. This also erases the four memories.|48,44
@inout|IN/OUT SETUP|0|20,21|IN/OUT SETUP
i1|CH1|VIDEO,HDMI*|Which connector feeds channel 1: the yellow VIDEO socket or HDMI.|20
i2|CH2|VIDEO*,HDMI|Which connector feeds channel 2.|20
i3|CH3|VIDEO,HDMI*|Which connector feeds channel 3.|20
i4|CH4|VIDEO,HDMI*,RGB/COMPONENT|Which connector feeds channel 4.|20
o1|PVW OUT|MAIN*,INPUTS|MAIN gives the main picture, INPUTS the four inputs together.|21
o2|OUTPUT VIDEO|MAIN,INPUTS*|The same choice for the yellow VIDEO output. With INPUTS it follows the MONITOR buttons.|21
o3|USB|MAIN*,INPUTS|The same choice for the USB port. With INPUTS it follows the MONITOR buttons.|21
@tr|TRANSITION SETUP|0|51,25,52|SETUP of TRANSITION
c1|MIX|MIX*,FAM,NAM|What the MIX button does. MIX blends. FAM keeps both pictures at full brightness. NAM starts with the brightest parts.|51,52
c2|WIPE|${nn('Wipe',99).replace('Wipe01','Wipe01*')},${nn('SWipe',99)},${nn('Slide',26)},${nn('Stretch',26)}|The pattern of the WIPE button. SWipe has a soft edge, Slide moves the pictures, Stretch pulls them. Pages 52 to 54 picture all 250.|51,52,53,54
@fx|VIDEO FX SETUP|0|51,33|SETUP of VIDEO FX
c1|FX1|${FX}|The effect when you turn VIDEO FX to the left. ${FXT}|51,33
c2|FX2|${FX}|The effect when you turn VIDEO FX to the right. ${FXT}|51,33
${[1,2,3,4].map(ch).join('')}
${line('a5','CH5/6','SETUP of channel 5/6','channels 5 and 6',49,'?',93)}
${line('a7','CH7/8','SETUP of channel 7/8','channels 7 and 8',49,'?',93)}
${[1,2,3,4].map(i=>line('h'+i,'HDMI'+i,'HDMI SETUP','the sound of HDMI input '+i,50,'',0)).join('')}
@mic|INTERNAL MIC SETUP|0|N50,36|SETUP of INTERNAL MIC
${sm('the built-in microphones',50)}
${lv('c',1,'the built-in microphones',50,0,0)}
${eq('d','',50)}
${G.replace(/P(?=,36)/g,50)}
${dl(50)}
${eqp('mic','INTERNAL MIC',50)}
${gc('mic','INTERNAL MIC',50,-24)}
@main|MAIN SETUP|0|51,37,39|SETUP of MAIN
c1|MAIN LEVEL|r:0:93?:127:1:|Volume of the main mix. The same as the MAIN fader.|51,35
c2|AUX LEVEL|r:0:0:127:1:|Volume of the AUX mix.|51,39
c3|PHONES LVL|r:0:48?:127:1:|Volume of the headphones. The same as the PHONES knob.|51
c4|USB LEVEL|r:-63:0?:63:1:|Volume of the sound that goes to the computer. The same as the USB LEVEL knob.|51,35
c5|USB DELAY|r:0:0:500:.1:ms|Holds back the sound that goes to the computer.|51,41
${eq('d','',51).replace(/,36/g,',37')}
d4|REVERB|r:0:0?:127:1:|How much reverb you hear. The same as the REVERB knob. 0 is none.|51,37
d5|MASTERING|${OO}|Makes the whole mix sound cleaner and fuller. Set the parts with EDIT.|51,37
e1|BUS SELECT|>bus|Opens the screen where you choose the mix for each output.|51,39
e2|AUDIO FOLLOW|>follow|Opens the AUDIO FOLLOW screen.|51,40
e4|SOLO CLEAR|x|Turns every SOLO off at once.|51,38
e5|MUTE CLEAR|x|Turns every MUTE off at once.|51,38
${eqp('main','MAIN',51).replace(/,36/g,',37')}
@mainrev|MAIN: REVERB|main|51,37
c1|TIME|r:0:1:5:.1:s|How long the reverb lasts.|51,37
c2|TYPE|Room*,Hall|The sound of a room, or of a concert hall.|51,37
@mainmas|MAIN: MASTERING|main|N51,37
c1|NS|r:0:0:127:1:|How strongly noise is suppressed.|51
c2|ENHANCER|r:0:0:127:1:|How strongly the enhancer works.|51
c3|MASTER HIGH|r:0:0:127:1:|Takes away distortion in the high tones and makes them last longer.|51,37
c4|MASTER MID|r:0:0:127:1:|Takes away distortion in the middle tones and makes them clear.|51,37
c5|MASTER LO|r:0:0:127:1:|Takes away distortion in the low tones and makes them steady.|51,37
@bus|BUS SELECT|main|39
1|MAIN OUT|MAIN?,AUX|The mix on AUDIO OUT.|39
2|VIDEO OUT|MAIN?,AUX|The mix on the HDMI output.|39
3|PVW OUT|MAIN?,AUX|The mix on the PVW OUT connector.|39
4|AUX OUT|MAIN?,AUX|The mix on AUX OUT. The picture in the manual has it on MAIN: choose AUX to hear the AUX mix there.|39
5|PHONES|MAIN?,AUX|The mix in the headphones.|39
6|USB OUT|MAIN?,AUX|The mix that goes to the computer.|39
@follow|AUDIO FOLLOW|main|51,40
sw|AUDIO FOLLOW|${OO}|ON: you hear only the sounds that are set to ON for the picture on the output.|51,40
${['CH1','CH2','CH3','CH4','CH5/6','CH7/8','HDMI1','HDMI2','HDMI3','HDMI4','INT MIC'].map((n,r)=>[1,2,3,4].map(c=>`${r}.${c}|${n} with video ${c}|${(r<4&&r==c-1)||(r>5&&r<10&&r-6==c-1)?'OFF,ON?':'OFF?,ON'}|Whether you hear ${n} while video channel ${c} is on the output.|51,40`).join('\n')).join('\n')}
`;
const pages={};let P;
const parse=v0=>{const ap=v0[0]=='!',v=ap?v0.slice(1):v0,X=o=>ap?{...o,ap:1}:o;if(v=='x')return {t:'exec'};if(v=='pan')return {t:'num',pan:1,min:-50,d:0,max:50,step:1,u:''};if(v[0]=='>')return {t:'go',to:v.slice(1)};let m;if(m=/^r:([^:]*):([^:]*):([^:]*):([^:]*):(.*)$/.exec(v))return {t:'num',min:+m[1],d:parseFloat(m[2]),max:+m[3],step:+m[4],u:m[5],...(m[2].endsWith('?')?{und:1}:{})};
 const o=v.split(','),i=o.findIndex(x=>/[*?]$/.test(x));return X({t:'opt',o:o.map(x=>x.replace(/[*?]$/,'')),d:o[i].slice(0,-1),...(o[i].endsWith('?')?{und:1}:{})})};
for(const l of T.split('\n')){if(!l.trim())continue;if(l[0]=='@'){const [id,t,up,p,b]=l.slice(1).split('|');P=pages[id]={id,t,up,b:b||'',pic:p[0]!='N',p:p.replace('N','').split(',').map(Number),items:[]};continue}
 const [k,n,v,w,p]=l.split('|');if(!w||!p)throw Error('line '+l);const it={k,n,w,p:p.split(',').map(Number),id:P.id+'/'+n,...parse(v)};if(P.items.some(z=>z.n==n))throw Error('twice '+it.id);P.items.push(it)}
for(const i of ['CH1','CH2','CH3','CH4','PVW OUT','OUTPUT VIDEO','USB'])pages.inout.items.find(o=>o.n==i).und=1;pages.sys.items.find(o=>o.n=='NTSC/PAL').und=1;
/* EDIT next to a setting opens this page */
const edit=id=>{const [p,n]=id.split('/');return ({'EQ HI':p+'hi','EQ MID':p+'mid','EQ LO':p+'lo',GATE:p+'gate',COMP:p+'comp',REVERB:'mainrev',MASTERING:'mainmas'})[n]};
const fmt=(o,v)=>{if(v==null||v==='')return '';if(o.pan)return v==0?'CENTER':v<=-50?'LEFT':v>=50?'RIGHT':(v<0?'L':'R')+Math.abs(v);if(o.t=='num'){if(o.u=='Hz')return v>=1000?(v/1000).toFixed(v>=10000?1:2)+'KHz':/MID|mid/.test(o.id)?v.toFixed(1)+'Hz':v+'Hz';return (o.step<1?v.toFixed(1):String(v))+(o.u||'')}return String(v)};
const range=o=>o.t=='opt'?(o.o.length>40?'Wipe01 to 99, SWipe01 to 99, Slide01 to 26, Stretch01 to 26':o.o.join(', ')):o.pan?'LEFT, CENTER, RIGHT':o.t=='num'?fmt(o,o.min)+' to '+fmt(o,o.max):'';
window.VR3EXMENU={pages,edit,fmt,range,CATS:[['ch4','VIDEO\nCH4'],['pinp','PinP'],['split','SPLIT'],['key','KEY'],['vout','VIDEO\nOUTPUT'],['mem','MEMORY'],['midi','MIDI'],['sys','SETUP']]};
}
