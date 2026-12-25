window.V8GEN=2; /* which V-800HD: 1 = the first one, 2 = MK II. Everything below is the same file for both */
/* The whole setup menu, from the Reference Manual (menu list). Used by the guide and by the practice panel.
   @ id|title|page|what     one menu page
   - Name|values|what|when  when = "Item:a,b" (only for those values of another line). A name like "PinP: Size" is shown on the screen without the part before the colon
   values: a,b*,c (* = default)   r:min:start:max:step:unit   >id opens a page   EXEC   INFO   LIST opens a list */
{
const G2=window.V8GEN==2;
/* page of the Reference Manual (+100 in this guide) for each menu: MK II, first V-800HD */
const PP={main:[102,102],in:[102,103],vin:[103,104],still:[104,105],bg:[104,105],out:[104,106],main_:[105,107],rgb:[105,108],cmp:[105,108],trn:[106,109],wipe:[106,109],pp:[107,110],pos:[107,110],key:[108,111],dsk:[108,112],sys:[109,113],midi:[110,115],cap:[110,115],fade:[110,116],lab:[111,117],xp:[111,118],usb:[112,118]},pg=k=>PP[k][G2?0:1];
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,f)=>a.map(f).join('\n'),OF='OFF*,ON',A6=['Brightness','Contrast','Saturation','Red','Green','Blue'];
const CC={Brightness:'Lighter or darker.',Contrast:'More or less difference between light and dark.',Saturation:'Stronger or paler colours.',Red:'More or less red.',Green:'More or less green.',Blue:'More or less blue.'};
const cc=(q='')=>L(A6,n=>`- Color Correction: ${n}|r:-64:0*:63:1:|${CC[n]}${q}`),ccO=L(A6,(n,i)=>`- Color Correction: ${n}|${i<3?'r:-128:0*:127:1:':'r:-64:0*:63:1:'}|${CC[n]}`),rgb=(k,v,t,h='255')=>L(A6.slice(3),n=>`- ${k}: ${n}|r:0:${v}*:${h}:1:|How much ${n.toLowerCase()} is in ${t}.`);
const SCL=`- Scaling: Zoom|r:10:100*:1000:1:%|Makes this picture larger or smaller.
- Scaling: Type|Full*,Letterbox,Crop,Dot by Dot,Manual|How the picture is made to fit. Full fills the screen and may change the shape. Letterbox shows everything in its own shape. Crop fills the screen in its own shape. Dot by Dot does not scale. Manual uses the two sizes below.
- Scaling: Manual Size H|r:-2000:0*:2000:1:|Width of the picture. How far it goes depends on the formats.|Scaling: Type:Manual
- Scaling: Manual Size V|r:-2000:0*:2000:1:|Height of the picture. How far it goes depends on the formats.|Scaling: Type:Manual
- Scaling: Position H|r:-1920:0*:1920:1:|Moves the picture sideways.
- Scaling: Position V|r:-1200:0*:1200:1:|Moves the picture up or down.`;
const CSP='Auto*,RGB(0-255),RGB(16-235),YCC(SD),YCC(HD)',MO='480i4:3,480i16:9,720p,1080i*,1080p,480p4:3,480p16:9,VGA,SVGA,XGA,WXGA,SXGA,FWXGA,SXGA+,UXGA,WUXGA',RO='480p4:3,480p16:9,720p,1080p,VGA,SVGA,XGA,WXGA,SXGA*,FWXGA,SXGA+,UXGA,WUXGA';
const IN14=n=>`3G/HD/SD-SDI*,Composite${n>1?',Shared Input':''}`,IN58=n=>`DVI-D/HDMI*,RGB/Component${n>5?',Shared Input':''}`;
const OSC=`- Scaling: Zoom|r:10:100*:1000:1:%|Makes the whole output picture larger or smaller.
- Scaling: Size H|r:-2000:0*:2000:1:|Width of the output picture.
- Scaling: Size V|r:-2000:0*:2000:1:|Height of the output picture.
- Scaling: Position H|r:-1920:0*:1920:1:|Moves the output picture sideways.
- Scaling: Position V|r:-1200:0*:1200:1:|Moves the output picture up or down.`;
const KT='Luminance 1 (White),Luminance 2 (Black)*,Chroma 1 (Blue),Chroma 2 (Green)',KTW='Which colour becomes see-through. Luminance 1 removes white, Luminance 2 removes black, Chroma 1 removes blue and Chroma 2 removes green.',CH10=N(1,10,i=>'Ch.'+i);
const keyset=`- Level|r:0:32*:255:1:|How much of the colour is removed.
- Hue: Fine|r:-128:0*:127:1:|Shifts the centre of the colour that is removed.|Type:Chroma 1 (Blue),Chroma 2 (Green)
- Hue: Width|r:-128:0*:127:1:|How wide the range of the colour is.|Type:Chroma 1 (Blue),Chroma 2 (Green)
- Saturation|r:-128:0*:127:1:|Saturation of the colour that is removed.|Type:Chroma 1 (Blue),Chroma 2 (Green)
- Gain|r:0:0*:255:1:|How soft the edge is.`;
const W=['Horizontal','Vertical','Upper Left','Upper Right','Lower Left','Lower Right','Box'],WP=['Horizontal','Vertical','Horizontal Open','Vertical Open','Upper Left','Upper Right','Lower Left','Lower Right','Box'];
const star=(l,v)=>l.map(x=>x==v?x+'*':x).join(','),LB=['PVW','PGM'];
const labs=['PVW=PVW','PGM=PGM',...N(1,4,i=>[`Ch.${i} SDI=CH.${i} SDI`,`Ch.${i} Composite=CH.${i} CMP`,...(i>1?[`Ch.${i} Shared Input=CH.${i} SHR`]:[])]).flat(),...N(5,8,i=>[`Ch.${i} DVI-I=CH.${i} DVI`,`Ch.${i} RGB/Component=CH.${i} RGB`,...(i>5?[`Ch.${i} Shared Input=CH.${i} SHR`]:[])]).flat(),'Ch.9 Still Image=CH.9 STL','Ch.10 Still Image=CH10 STL','Ch.10 Background=CH10 BG'].map(s=>s.split('='));
const SRC=`@ in|Input|in|What each of the ten channels shows. ENTER opens more settings for the chosen channel.
${L(N(1,4,i=>i),i=>`- Ch.${i}|${IN14(i)}|What channel ${i} shows: its SDI input or its COMPOSITE input.${i>1?' Shared Input takes the picture of the channel before it.':''}`)}
${L(N(5,8,i=>i),i=>`- Ch.${i}|${IN58(i)}|What channel ${i} shows: its DVI-I/HDMI input or its RGB/COMPONENT input.${i>5?' Shared Input takes the picture of the channel before it.':''} With the SIGNAL switch on the back at DVI-A, this line shows DVI-A.`)}
- Ch.9|Still Image*|Channel 9 always shows a still picture from the memory of the unit.
- Ch.10|Background*,Still Image|Channel 10 shows one plain colour or a still picture.
${L(N(1,4,i=>i),i=>`@ in.${i}|Input ▸ Ch.${i}|vin|Size, place and colours of channel ${i}.
${SCL}
${cc()}`)}
${L(N(5,8,i=>i),i=>`@ in.${i}|Input ▸ Ch.${i}|vin|Size, place, colours and other settings of channel ${i}.
- Color Space|${CSP}|How the colours of the source are read.|@in/Ch.${i}:DVI-D/HDMI,RGB/Component
- Flicker Filter|${OF}|Reduces flicker in the picture.|@in/Ch.${i}:DVI-D/HDMI,RGB/Component
${SCL}
${cc()}
- Sampling: Auto Sampling|EXEC|Finds the best sampling by itself. Only for analog sources.|@in/Ch.${i}:RGB/Component
- Sampling: Position H|r:-1920:0*:1920:1:|Where the sampling starts, sideways.|@in/Ch.${i}:RGB/Component
- Sampling: Position V|r:-1200:0*:1200:1:|Where the sampling starts, up or down.|@in/Ch.${i}:RGB/Component
- Sampling: Frequency|r:-128:0*:127:1:|Speed of the sampling.|@in/Ch.${i}:RGB/Component
- Sampling: Phase|r:-128:0*:127:1:|Exact moment of the sampling.|@in/Ch.${i}:RGB/Component`)}
@ in.9|Input ▸ Ch.9 (Still Image)|still|Which still picture channel 9 shows, and how it looks.
- Still Image Memory No.|r:1:1*:16:1:|Which of the 16 stored pictures is shown. A mark beside the number means that a picture is stored there.
- Position H|r:-1920:0*:1920:1:|Moves the still sideways.
- Position V|r:-1200:0*:1200:1:|Moves the still up or down.
${cc()}
@ in.10|Input ▸ Ch.10|bg|The plain colour, or the still picture, of channel 10.
${rgb('Color',16,'the plain colour').split('\n').map(l=>l+'|@in/Ch.10:Background').join('\n')}
- Still Image Memory No.|r:1:1*:16:1:|Which of the 16 stored pictures is shown.|@in/Ch.10:Still Image
- Position H|r:-1920:0*:1920:1:|Moves the still sideways.|@in/Ch.10:Still Image
- Position V|r:-1200:0*:1200:1:|Moves the still up or down.|@in/Ch.10:Still Image
${cc().replace(/\.(?=\n|$)/g,'.|@in/Ch.10:Still Image')}
@ out|Output|out|Formats of the outputs, and which picture each output gives.
- Format: Main|${MO}|Format of SDI OUT and DVI-D/HDMI OUT. At 50 Hz the 480 formats become 576. ENTER opens more settings.
- Format: RGB/Component|${RO}|Format of RGB/COMPONENT OUT. ENTER opens more settings.
- Format: Composite|480i4:3*,480i16:9|Shape of the picture on SD OUT. ENTER opens more settings.
- AUX Source|Mixer Input,Mixer Output,DSK Source,DSK Output,${CH10.map(x=>'Input '+x).join(',')}|What goes to the AUX bus. With one of the input channels, DSK cannot be used.
${L([['SDI 1','PGM','SDI OUT 1'],['SDI 2','PVW','SDI OUT 2'],['DVI-D/HDMI 1','PGM','DVI-D/HDMI OUT 1'],['DVI-D/HDMI 2','PVW','DVI-D/HDMI OUT 2'],['RGB/Component','PGM','RGB/COMPONENT OUT']],([a,d,o])=>`- Source Assign: ${a}|${star(['PGM','PVW','AUX'],d)}|Which picture ${o} gives: the final picture (PGM), the next one (PVW) or the extra one (AUX).${a[0]=='R'?' Composite always follows this setting.':''}`)}
- Source Assign: Composite|PGM*,PVW,AUX|Which picture SD OUT gives. It is the same setting as RGB/Component.
- Source Assign: HDMI|Multi-view*|HDMI OUT always gives the multi-view with the menu.
@ out.m|Output ▸ Main|main_|Size, cut-out and colours of SDI OUT and DVI-D/HDMI OUT.
${OSC}
- Cropping: Orientation|Upper Left*,Upper Right,Lower Left,Lower Right,Center|From which corner the picture is cut.
- Cropping: Type|Full*,4:3,5:4,16:9,Manual|Shape of the cut-out.
- Cropping: Manual Size H|r:0:128*:2000:1:|Width of the cut-out.|Cropping: Type:Manual
- Cropping: Manual Size V|r:0:128*:2000:1:|Height of the cut-out.|Cropping: Type:Manual
${ccO}
- 3G-SDI Mapping|Level A*,Level B|How a 3G-SDI signal is built up. Change it when the connected equipment shows no 1080p picture.
${L([1,2],i=>`- Output ${i}: Signal Mode|DVI-D*,HDMI|Kind of signal on DVI-D/HDMI OUT ${i}.
- Output ${i}: Color Space|RGB(0-255)*,RGB(16-235),YCC(444),YCC(422)|Colours on DVI-D/HDMI OUT ${i}.`)}
@ out.r|Output ▸ RGB/Component|rgb|Size and colours of RGB/COMPONENT OUT.
- Color Space|${CSP}|How the colours are sent.
${OSC}
${ccO}
@ out.c|Output ▸ Composite|cmp|Size and colours of SD OUT.
${OSC}
${ccO}
@ trn|Transition|trn|How one picture changes to the next.
- Time|r:0:1*:10:0.1:s|How long a change takes. The TIME knob sets the same value.
- Unit|Seconds*,Seconds.Frames,Frames|How the time is shown.
- Wipe Pattern|${N(1,7,i=>i).join(',')},MIX*|The effect that AUTO and the fader use. The WIPE PATTERN buttons choose the same thing.
${L(N(1,7,i=>i),i=>`- Wipe Pattern ${i}|>trn.${i}|Opens the settings of WIPE PATTERN button ${i}.`)}
${L(N(1,7,i=>i),i=>`@ trn.${i}|Transition ▸ Wipe Pattern ${i}|wipe|What WIPE PATTERN button ${i} does.
- Pattern|${star(WP,W[i-1])}|Shape of this wipe.
- Direction|Normal*,Reverse,N/R|Which way the wipe goes. N/R stands for normal and reverse.
- Border: Width|r:0:0*:63:1:|Width of the line along the edge.
${rgb('Border',128,'the edge')}`)}
@ pp|PinP|pp|A small picture on top of the main one.
- Status|OFF*,PVW,PGM|Where the small picture is seen: nowhere, only in the preview, or on the output.
${L([1,2,3,4],i=>`- Position ${i}|>pp.${i}|Opens the settings of PinP button ${i}.`)}
${L([1,2,3,4],i=>`@ pp.${i}|PinP ▸ Position ${i}|pos|Size, place, shape and border of the small picture of PinP button ${i}.
- PinP: Size|r:-10:30*:100:1:%|Size of the small picture.
- PinP: Position H|r:-100:${i%2?-25:25}*:100:1:%|Moves the small picture sideways.
- PinP: Position V|r:-100:${i<3?-25:25}*:100:1:%|Moves the small picture up or down.
- PinP: Cropping Type|Original*,4:3,5:4,16:9,Manual|Shape of the small picture.
- PinP: Manual Cropping H|r:-2000:0*:2000:1:|Cuts the width.|PinP: Cropping Type:Manual
- PinP: Manual Cropping V|r:-2000:0*:2000:1:|Cuts the height.|PinP: Cropping Type:Manual
- Border: Width|r:0:5*:63:1:|Width of the border.
${rgb('Border',128,'the border')}
- View: Size|r:10:100*:1000:1:%|Zooms the video inside the small picture.
- View: Position H|r:-1920:0*:1920:1:|Moves the video inside the small picture sideways.
- View: Position V|r:-1200:0*:1200:1:|Moves the video inside the small picture up or down.`)}
@ key|Key|key|Makes one colour of a picture see-through and lays the rest over the main picture.
- Status|OFF*,PVW,PGM|Where the key is seen: nowhere, only in the preview, or on the output.
- Mode|Self Key*,External Key|Self Key uses the colours of the picture itself. External Key uses a second channel that says what is see-through. DSK then cannot be used.
- Type|${KT}|${KTW}|Mode:Self Key
${keyset.split('\n').map(l=>{const f=l.split('|');return f[3]?l:l+'|Mode:Self Key'}).join('\n')}
- Type (External)|White,Black*|Which colour of the key channel becomes see-through.|Mode:External Key
${L(CH10,c=>`- Key Coupling: ${c}|${star(CH10,'Ch.8')}|Which channel cuts out the picture of ${c}.|Mode:External Key`)}
@ dsk|DSK|dsk|Lays a logo or text over everything. It stays while you switch pictures.
- PGM Output|${OF}|Shows the logo or text on the output. The DSK button does the same.
- PVW Output|${OF}|Shows the logo or text in the preview only. The DSK PVW button does the same.
- Type|${KT}|${KTW}
${keyset}
- Source Channel|r:1:8*:10:1:|Which channel holds the logo or text.
@ sys|System|sys|Settings of the whole unit.
- HDCP|${OF}|ON lets copy-protected video in. Only DVI-D/HDMI OUT and HDMI OUT then give a picture.
- Color Space|RGB,YCC*|Colour system inside the unit.
- NTSC Setup Level|0IRE*,7.5IRE|Black level of NTSC video.
- Frame Rate|59.94Hz*,50Hz|Frame rate of all inputs and outputs. Use 50 Hz in Europe. Sources at another rate may show nothing.
- Reference|Internal*,External,Input SDI 1,Input SDI 2,Input SDI 3,Input SDI 4|The clock the unit runs on: its own, the signal on REFERENCE IN, or one of the SDI inputs.
- Reference: Clock Adjust|r:-1920:0*:1920:1:|Shifts the output sideways in time, to match other equipment on the same clock.
- Reference: Line Adjust|r:-1200:0*:1200:1:|Shifts the output line by line, to match other equipment on the same clock.
- Field Sync Processing|${OF}|Lines up the two fields of interlaced video by itself. The picture then takes longer to go through the unit.
- Panel Operation|PGM/PST*,A/B|How the two button rows work. PGM/PST: the upper row is always the output. A/B: the row at the side of the fader is the output.
- Output Capture|>cap|Makes a still picture of what you see now.
- Output Fade|>fade|What the OUTPUT FADE button does.
- Multi-view Label|>lab|Names in the multi-view.
- Cross-point Assign|>xp|Which channel is behind each button.
- Remote|${OF}|Lets a device on RS-232 control the unit.
- MIDI|>midi|Settings for control over MIDI.
- Memory Recall Parameters|All*,Cross-point|What comes back when you call up a memory: everything, or only channels, key, PinP, DSK, wipe and input connectors.
- Memory Switch Fade|${OF}|Fades the output out and in while a memory is called up.
- Memory Protect|${OF}|ON stops you from saving over a memory.
- Auto Memory|${OF}|Keeps the last settings in memory 1-1, so the unit starts the way you left it.
- USB Memory: Parameter|>usb.p|Save all memories to a USB flash drive, or load them.
- USB Memory: Still Image|>usb.s|Load a still picture from a USB flash drive.
- USB Memory: Format|EXEC|Erases a USB flash drive and makes it ready. The unit only reads drives it has formatted itself.
- Still Image Delete|>del|Removes a still picture from the memory of the unit.
- Video Fader Calibrate|EXEC|Teaches the unit where the ends of the fader are.
- LED Dimmer|r:0:7*:7:1:|Brightness of the lights on the panel.
- Menu Background|r:0:4*:7:1:|How see-through the background of the menu is.
- Menu Position|Left*,Right|Side of the screen where the menu appears.
- Test Pattern|OFF*,ColorBar75%,ColorBar100%,Ramp,Step,Hatch,Frame,Frame (PVW)|A picture to check a screen or projector with.
- Factory Reset|EXEC|Puts everything back to the start. All memories and still pictures are lost.
- System Information|INFO|Shows the version of the software in the unit.
@ midi|System ▸ MIDI|midi|Control over the MIDI connectors.
- Status|OFF,Native*,V-LINK Master,V-LINK Slave,MVC Slave|How the unit talks MIDI. Native is standard MIDI. The V-LINK and MVC choices work with Roland equipment that has them.
- Through Output|${OF}|Sends the MIDI that comes in on again from OUT/THRU.
- Channel|r:1:1*:16:1:|MIDI channel for standard MIDI.
@ cap|System ▸ Output Capture|cap|Makes a still picture. Channel 10 must be set to Background first.
- Source Bus|PGM*,PVW,AUX|Which picture is taken: the final one, the next one or the extra one.
- Destination: Still Image Memory No.|r:1:1*:16:1:|Where the still is stored. A mark beside the number means that a picture is stored there already.
- Execute|EXEC|Takes the still picture now.
@ fade|System ▸ Output Fade|fade|What the OUTPUT FADE button does.
- Mode|Fade to Background*,Fade to Still Image,Output Freeze|Fade to a plain colour, fade to a still picture, or freeze the picture. The last two need channel 10 set to Background.
- Time|r:0:0.5*:10:0.1:s|How long the fade takes.|Mode:Fade to Background,Fade to Still Image
${rgb('Color Setting',16,'the plain colour').split('\n').map(l=>l+'|Mode:Fade to Background').join('\n')}
- Still Image Memory No.|r:1:1*:16:1:|Which stored picture is shown after the fade.|Mode:Fade to Still Image
- Position H|r:-1920:0*:1920:1:|Moves the still sideways.|Mode:Fade to Still Image
- Position V|r:-1200:0*:1200:1:|Moves the still up or down.|Mode:Fade to Still Image
${cc().replace(/\.(?=\n|$)/g,'.|Mode:Fade to Still Image')}
@ lab|System ▸ Multi-view Label|lab|Names in the multi-view. Each kind of input has its own name.
- Indicate|OFF,ON*|Shows or hides the names and the red and green borders.
${L(labs,([n,d])=>`- Label: ${n}|TEXT:${d}|Name for ${n}, up to 8 characters. ENTER opens it.`)}
@ xp|System ▸ Cross-point Assign|xp|Puts another channel behind a button. None switches the button off.
${L(N(1,10,i=>i),i=>`- Cross-point ${i}|${star([...CH10,'None'],'Ch.'+i)}|Which channel button ${i} chooses. The multi-view follows the order of the buttons.`)}
@ usb.p|USB Memory ▸ Parameter|usb|All 64 memories go to one file on the drive.
- Load|LIST|Loads a file. It replaces all memories in the unit.
- Save|LIST|Saves over a file that is on the drive already.
- Save As|LIST|Saves a new file. You type the name first.
- Delete|LIST|Removes a file from the drive.
@ usb.s|USB Memory ▸ Still Image|usb|Loads a still picture: a .bmp of at most 1920 x 1200, 24-bit, with a name of at most 8 letters and digits.
- Still Image Memory No.|r:1:1*:16:1:|Where the picture is stored. A mark beside the number means that a picture is stored there already.
- Load|LIST|Opens the list of pictures on the drive.
@ del|System ▸ Still Image Delete|usb|Removes a still picture. With fewer pictures the unit starts faster.
- Still Image Memory No.|r:1:1*:16:1:|Which stored picture is removed.
- Execute|EXEC|Removes the picture now.`;
const pages={};let P;
for(const l of SRC.split('\n')){if(l[0]=='@'){const [id,n,p,what]=l.slice(2).split('|');P=pages[id]={id,n,p:pg(p),what,items:[]};continue}if(l[0]!='-')throw Error('menu line: '+l);
 const f=l.slice(2).split('|');let [n,v,what,when]=f;const o={n,id:P.id+'/'+n,l:n=='Type (External)'?'Type':n.replace(/^[^:]*: /,''),what,p:P.p};
 if(when){const q=/^(?:@(\w+)\/)?(.*):([^:]*)$/.exec(when);if(!q)throw Error(when);o.when=[q[1]||P.id,q[2],q[3].split(',')]}
 if(v[0]=='>'){o.t='enter';o.to=v.slice(1)}else if(v=='EXEC')o.t='exec';else if(v=='LIST')o.t='list';else if(v=='INFO')o.t='info';else if(v.startsWith('TEXT:')){o.t='text';o.def=v.slice(5)}
 else if(v.startsWith('r:')){const [,a,s,b,st,u]=v.split(':');Object.assign(o,{t:'range',min:+a,def:+s.replace('*',''),max:+b,step:+st,u})}
 else{o.t='opt';o.o=v.split(',').map(x=>x.endsWith('*')?(o.def=x.slice(0,-1)):x)}P.items.push(o)}
/* lines with a value that also open a page of their own */
for(let i=1;i<11;i++)pages.in.items[i-1].sub='in.'+i;pages.out.items.slice(0,3).forEach((o,i)=>o.sub=['out.m','out.r','out.c'][i]);
/* What the first V-800HD has its own words for. Lines without a default in its manual get none here; st = where the practice panel starts. "1.5" marks lines that came with version 1.5 */
if(!G2){const I=q=>{const [p,n]=q.split('/');const o=pages[p]&&pages[p].items.find(x=>x.n==q.slice(p.length+1));if(!o)throw Error(q);return o},nd=q=>{const o=I(q);o.st=o.def;o.def=null},v15=q=>{I(q).what+=' Added with version 1.5.'};
 ['out.m/3G-SDI Mapping','key/Hue: Fine','key/Hue: Width','dsk/Hue: Fine','dsk/Hue: Width','sys/Reference','sys/Field Sync Processing','sys/Panel Operation','sys/Memory Recall Parameters','sys/Auto Memory'].forEach(nd);
 I('sys/Panel Operation').def='PGM/PST';
 ['out/AUX Source','out.m/3G-SDI Mapping','key/Hue: Fine','key/Hue: Width','dsk/Hue: Fine','dsk/Hue: Width','sys/Field Sync Processing','sys/Panel Operation','sys/Memory Recall Parameters','sys/Auto Memory','sys/System Information'].forEach(v15);
 I('sys/Reference').what+=' The SDI inputs came with version 1.5.';I('sys/Auto Memory').what='Keeps the settings in memory 1-1, so the unit starts the way you left it. It stores when you work the menu, not when you press a channel or move the fader. Added with version 1.5.';
 I('sys/Still Image Delete').l='Still Image Memory Delete';pages['usb.p'].n='Usb Memory ▸ Parameter';pages['usb.s'].n='Usb Memory ▸ Still Image';
 let q=0;for(const o of pages.sys.items){if(o.n=='Memory Switch Fade')q=1;if(q)o.p=114}}
pages.out.items.find(o=>o.n=='AUX Source').st='DSK Source';
const cats=['in','out','trn','pp','key','dsk','sys'];
const fmt=(o,v)=>o.t!='range'?String(v??''):o.u=='s'?Number(v).toFixed(1)+'s':v+(o.u||'');
const opts=o=>o.t=='opt'?`Choices: ${o.o.join(', ')}.`+(o.def!=null?` From the factory: ${o.def}.`:' The manual does not print the factory setting.'):o.t=='range'?`From ${fmt(o,o.min)} to ${fmt(o,o.max)}.${o.def==null?' The manual does not print the factory setting.':` From the factory: ${fmt(o,o.def)}.`}`:o.t=='text'?`From the factory: ${o.def}.`:o.t=='exec'?'Press ENTER to run it. The unit asks for ENTER once more.':o.t=='list'?'Press ENTER to open it.':'';
window.V8M={pages,cats,fmt,opts};

/* The menu pages that the Owner's Manual shows as a picture (p = that page). Everything else is a plain list, never a screen.
   Row: 'Item' (label and value), '>Item' = one step in, '>>Item' two steps, '=text' = only text, '' = empty row, '^Item' = value alone on its row, '!Item' = label alone. */
const S1=['HDCP','Color Space','NTSC Setup Level','Frame Rate','Reference','>Reference: Clock Adjust','>Reference: Line Adjust','Field Sync Processing','Panel Operation','Output Capture','Output Fade','Multi-view Label','Cross-point Assign'],S2=['Remote','MIDI','!Memory Recall Parameters','^Memory Recall Parameters','Memory Switch Fade','Memory Protect','Auto Memory','=USB Memory','>USB Memory: Parameter','>USB Memory: Still Image','>USB Memory: Format','Still Image Delete'];
const col=['=Color Correction',...A6.map(x=>'>Color Correction: '+x)];
const chn=(a,b)=>N(a,b,i=>['*Ch.'+i,'^Ch.'+i,'']).flat();
window.V8PIC=G2?{
in:()=>[{p:[13,16],r:chn(1,4)},{p:20,r:chn(5,8)}],
'in.9':()=>[{p:25,r:['Still Image Memory No.','Position H','Position V',...col]}],
out:()=>[{p:[15,17],r:['=Format','>Format: Main','>>Format: RGB/Component','>>Format: Composite','AUX Source','=Source Assign',...['SDI 1','SDI 2','DVI-D/HDMI 1','DVI-D/HDMI 2','RGB/Component','Composite','HDMI'].map(x=>'>Source Assign: '+x)]}],
key:g=>g('Mode')=='Self Key'?(/^Lum/.test(g('Type'))?[{p:28,r:['Status','Mode','Type','Level','Gain']}]:[]):[{p:29,r:['Status','Mode','Type (External)','=Key Coupling','KC']}],
dsk:g=>/^Lum/.test(g('Type'))?[{p:30,r:['PGM Output','PVW Output','Type','Level','Gain','Source Channel']}]:[],
sys:()=>[{p:[17,21,22],r:S1},{p:[24,32,33],r:S2},{p:33,r:['Video Fader Calibrate','LED Dimmer','Menu Background','Menu Position','Test Pattern','Factory Reset']}],
cap:()=>[{p:24,r:['Source Bus','','=Destination','>Destination: Still Image Memory No.','','^Execute']}],
fade:g=>({'Fade to Background':[{p:26,r:['Mode','Time','=Color Setting','>Color Setting: Red','>Color Setting: Green','>Color Setting: Blue']}],'Fade to Still Image':[{p:26,r:['Mode','Time','Still Image Memory No.','Position H','Position V',...col]}]})[g('Mode')]||[],
'usb.p':()=>[{p:32,r:['Load','Save','Save As','Delete']}],'usb.s':()=>[{p:24,r:['Still Image Memory No.','','Load']}],del:()=>[{p:25,r:['Still Image Memory No.','^Execute']}]}:
/* the first V-800HD. Its pictures are from before version 1.5: the lines that came later are listed in words */
{in:()=>[{p:21,r:chn(1,4)},{p:23,r:chn(5,8)},{p:47,r:chn(9,10)}],out:()=>[{p:27,r:['=Format','>Format: Main','>>Format: RGB/Component','>>Format: Composite']}],
sys:()=>[{p:[42,48],r:['HDCP','Frame Rate','Reference','>Reference: Clock Adjust','>Reference: Line Adjust','NTSC Setup Level','Remote','MIDI','Output Capture','Output Fade','Memory Switch Fade','Memory Protect','Multi-view Label','Cross-point Assign']},{p:[44,47,50],r:['=USB Memory','>USB Memory: Parameter','>USB Memory: Still Image','>USB Memory: Format','!Still Image Delete','^Still Image Delete','LED Dimmer','Video Fader Calibrate','Test Pattern','Factory Reset']}],
cap:()=>[{p:48,r:['Source Bus','','=Destination','>Destination: Still Image Memory No.','','^Execute']}],xp:()=>[{p:49,r:['XP',...N(1,10,i=>'Cross-point '+i)]}],
'usb.p':()=>[{p:45,r:['Load','Save','Save As','Delete']}],'usb.s':()=>[{p:47,r:['Still Image Memory No.','','Load']}]};
}
