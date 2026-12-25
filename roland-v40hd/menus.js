/* Roland V-40HD: every line of the menu. From the Owner's Manual, menu list on pages 46 to 51.
   Line: - Name | choices (* = from the factory) or r:min:start:max:step:unit | what it does | when it can be set.  st = where the practice panel starts when the manual prints no factory setting. */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),OF='OFF*,ON',FO='OFF,ON*';
const cc=`- Color Correction: Brightness|r:-64:0*:63:1:|Makes the picture lighter or darker.
- Color Correction: Contrast|r:-64:0*:63:1:|Makes the difference between light and dark larger or smaller.
- Color Correction: Saturation|r:-64:0*:63:1:|Makes the colours stronger or weaker.
- Color Correction: Red|r:-64:0*:63:1:|More or less red.
- Color Correction: Green|r:-64:0*:63:1:|More or less green.
- Color Correction: Blue|r:-64:0*:63:1:|More or less blue.`;
const VOL='r:-49:0*:6:1:dB',KEY='Type:Chroma 1 (Blue),Chroma 2 (Green)';
const outp=n=>`@ out.${n}|Output ▸ OUTPUT${n}|47|The settings of the OUTPUT ${n} connectors.
- Color Space|RGB(0-255),RGB(16-235),YCC(422),YCC(444)|How colours are sent. The text of the manual also names Auto, where the unit follows the output format. RGB cannot be chosen with 480i or 576i.
- Bus Assign|PGM*,PST,DSK Source|Which picture comes out: the final one, the next one, or the channel with the text for DSK.
- DVI-D/HDMI Signal|DVI-D,HDMI*|Kind of signal on the HDMI connector. Choose DVI-D for a screen with a DVI cable.
- Tearing Filter|${OF}|Stops torn edges in moving pictures. The output then comes 1 frame later.
- Scaling: Zoom|r:50:100*:200:1:%|Makes the output picture larger or smaller.
- Scaling: Type|Full*,Manual|Full fills the screen. Manual uses your own size.
- Scaling: Size H|r:-1920:0*:1920:1:|Width.|Scaling: Type:Manual
- Scaling: Size V|r:-1200:0*:1200:1:|Height.|Scaling: Type:Manual
- Scaling: Position H|r:-175:0*:175:1:|Moves the picture sideways.
- Scaling: Position V|r:-1200:0*:1200:1:|Moves the picture up or down.
${cc}`;
const SRC=`@ in|Input|46|Which connector each channel uses, and how its picture looks.
${N(1,4,i=>`- Ch.${i}|HDMI*,RGB/Component,Composite${i>1?',Shared Input':''}|Connector of channel ${i}. The line above it shows the format of the signal. ${i>1?'Shared Input uses the source of the channel before it. ':''}ENTER opens more settings of this channel.`).join('\n')}
- Background|>in.bg|The plain colour on the BACKGROUND buttons. ENTER opens it.
${N(1,4,i=>`@ in.${i}|Input ▸ Ch.${i}|46|Colour, size and position of the picture on channel ${i}.
- Color Space|Auto*,RGB(0-255),RGB(16-235),YCC(SD),YCC(HD)|How the colours of the source are read. Not for Composite.|@in/Ch.${i}:HDMI,RGB/Component,Shared Input
- Flicker Filter|${OF}|Softens the difference in brightness between the lines. Not for Composite.|@in/Ch.${i}:HDMI,RGB/Component,Shared Input
- Scaling: Zoom|r:10:100*:1000:1:%|Makes the picture larger or smaller. SIZE does the same while the INPUT light is on.
- Scaling: Type|Full*,Letterbox,Crop,Dot by Dot,Manual|How the picture is fitted into the output. Full fills the screen, Letterbox keeps the shape with black bars, Dot by Dot does not scale.
- Scaling: Manual Size H|r:-2000:0*:2000:1:|Width.|Scaling: Type:Manual
- Scaling: Manual Size V|r:-2000:0*:2000:1:|Height.|Scaling: Type:Manual
- Scaling: Position H|r:-1920:0*:1920:1:|Moves the picture sideways. The joystick does the same.
- Scaling: Position V|r:-1920:0*:1920:1:|Moves the picture up or down. The joystick does the same.
${cc}
- Sampling: Auto Sampling|EXEC|Finds the best settings for an analog signal by itself.|@in/Ch.${i}:RGB/Component
- Sampling: Position H|r:-1920:0*:1920:1:|Moves the analog picture sideways.|@in/Ch.${i}:RGB/Component
- Sampling: Position V|r:-1200:0*:1200:1:|Moves the analog picture up or down.|@in/Ch.${i}:RGB/Component
- Sampling: Frequency|r:-128:0*:127:1:|Fine setting for an analog signal.|@in/Ch.${i}:RGB/Component
- Sampling: Phase|r:-128:0*:127:1:|Fine setting for an analog signal.|@in/Ch.${i}:RGB/Component`).join('\n')}
@ in.bg|Input ▸ Background|47|The plain colour that the BACKGROUND buttons show.
- Color Setting: Red|r:-64:0*:63:1:|More or less red.
- Color Setting: Green|r:-64:0*:63:1:|More or less green.
- Color Setting: Blue|r:-64:0*:63:1:|More or less blue.
@ out|Output|47|Formats of the outputs, and the settings of each output.
- HDMI/RGB Component|480i4:3,480i16:9,480p4:3,480p16:9,720P,1080i,1080P*,VGA,SVGA,XGA,WXGA,FWXGA,SXGA,SXGA+,UXGA,WUXGA|Format of OUTPUT 1 and OUTPUT 2, on HDMI and RGB/COMPONENT. With 480i, 576i or 1080i no picture comes out of RGB/COMPONENT.
- Composite Format|480i4:3*,480i16:9|Format of the COMPOSITE output.
- PVW Out Format|1080p*|Format of the preview monitor. It is fixed.
- Output 1|>out.1|More settings of OUTPUT 1.
- Output 2|>out.2|More settings of OUTPUT 2.
- Composite|>out.c|More settings of the COMPOSITE output.
- PVW Output|>out.p|More settings of PVW OUT.
${outp(1)}
${outp(2)}
@ out.c|Output ▸ Composite|48|The settings of the COMPOSITE output.
- Scaling: Zoom|r:50:100*:100:1:%|Makes the output picture smaller.
- Scaling: Type|Full*,Letterbox,Crop,Manual|How the picture is fitted into the output.
- Scaling: Size H|r:-1000:0*:1000:1:|Width.|Scaling: Type:Manual
- Scaling: Size V|r:-540:0*:540:1:|Height.|Scaling: Type:Manual
- Scaling: Position H|r:-200:0*:200:1:|Moves the picture sideways.
- Scaling: Position V|r:-150:0*:150:1:|Moves the picture up or down.
${cc}
@ out.p|Output ▸ PVW Output|48|The setting of the preview monitor.
- DVI-D/HDMI Signal|DVI-D,HDMI*|Choose DVI-D when the monitor is connected with an HDMI-to-DVI cable.
@ trn|Transition|48|Time and kind of a change between two pictures.
- Time|r:0:1.0*:10:0.1:s|How long a change with AUTO takes. The TIME knob does the same.
- Unit|Seconds*,Seconds + Frames,Frames|How the time is shown.
- Wipe Pattern|1,2,MIX,CUT|Which WIPE PATTERN button is chosen.
- Wipe Pattern 1|>trn.1|The wipe behind button 1.
- Wipe Pattern 2|>trn.2|The wipe behind button 2.
${N(1,2,i=>`@ trn.${i}|Transition ▸ Wipe Pattern ${i}|48|The wipe behind WIPE PATTERN button ${i}.
- Pattern|${['Horizontal','Vertical','Horizontal Open','Vertical Open','Upper Left','Upper Right','Lower Left','Lower Right','Box'].map((x,j)=>x+(j==i-1?'*':'')).join(',')}|Shape of the wipe.
- Direction|Normal*,Reverse,N/R|Which way the wipe goes. N/R turns round every time.`).join('\n')}
@ pp|PinP|48|A small picture on top of the main one.
- Status|OFF*,PVW,PGM|PVW: only in the preview. PGM: on the output.
${N(1,4,i=>`- Position ${i}|>pp.${i}|Size, place and shape for the PinP button ${i}.`).join('\n')}
${N(1,4,i=>`@ pp.${i}|PinP ▸ Position ${i}|48|The small picture of PinP button ${i}.
- Size|r:10:30*:100:1:%|Size of the small picture. SIZE does the same while the PinP light is on.
- Position H|r:-100::100:1:%|Moves the small picture sideways. The joystick does the same.
- Position V|r:-100::100:1:%|Moves the small picture up or down. The joystick does the same.
- Cropping Type|Original*,4:3,5:4,16:9,Manual|Shape of the small picture.
- Manual Cropping H|r:-2000:0*:2000:1:|Width of the cut.|Cropping Type:Manual
- Manual Cropping V|r:-2000:0*:2000:1:|Height of the cut.|Cropping Type:Manual
- View: Size|r:100:100*:1000:1:%|Zooms in inside the small picture.
- View: Position H|r:-1920:0*:1920:1:|Moves the picture sideways inside its frame.
- View: Position V|r:-1200:0*:1200:1:|Moves the picture up or down inside its frame.`).join('\n')}
@ dsk|DSK|49|Text or a logo on top of the output.
- PGM Output|${OF}|Shows the text on the output. The DSK AUTO button does the same.
- Transition|Cut,Mix*|How the text appears: at once, or with a fade. With a colour key it is always at once.
- Type|Luminance 1 (White),Luminance 2 (Black)*,Chroma 1 (Blue),Chroma 2 (Green)|The colour that is cut out.
- Level|r:0::15:1:|How much is cut out. KEY LEVEL does the same.|Type:Luminance 1 (White),Luminance 2 (Black)
- Y Level|r:0::255:1:|Brightness of the colour that is cut out.|${KEY}
- Pb Level|r:0::255:1:|Pb part of the colour that is cut out.|${KEY}
- Pr Level|r:0::255:1:|Pr part of the colour that is cut out.|${KEY}
- Gain|r:0::9:1:|Softness of the edge.|${KEY}
- Source Channel|1,2,3,4*|The channel with the text or logo.
@ aud|Audio|49|The sound on the HDMI outputs.
- HDMI Output|Ch.1 HDMI Audio,Ch.2 HDMI Audio,Ch.3 HDMI Audio,Ch.4 HDMI Audio,Audio In*,Mixer|Which sound goes out. Mixer is all of them together.
- Main Volume|${VOL}|Level of the sound that goes out.
- Mixer|>aud.mix|Opens the level of each source.
- HDMI Audio Delay|r:0:1.0*:12:0.1:f|Holds the sound of the HDMI inputs back, to match the picture. In frames.
- Audio In Delay|r:0:1.0*:12:0.1:f|Holds the sound of the AUDIO INPUT back, to match the picture. In frames.
- Volume Control|${OF}|ON lets VALUE set Main Volume while no menu is open.
- Audio Follow|>aud.fol|Opens the choice which sound follows its picture.
@ aud.mix|Audio ▸ Mixer|49|The level of each sound source.
${N(1,4,i=>`- Ch.${i} HDMI Audio Volume|${VOL}|Level of the sound of channel ${i}.`).join('\n')}
- Audio In Volume|${VOL}|Level of the AUDIO INPUT.
@ aud.fol|Audio ▸ Audio Follow|49|Lets the sound change together with the picture. HDMI Output then goes to Mixer by itself.
${N(1,4,i=>`- Ch.${i} HDMI Audio Follow|${OF}|ON: you hear channel ${i} only when its picture is chosen.`).join('\n')}
- Audio In Audio Follow|OFF*,Ch.1,Ch.2,Ch.3,Ch.4,BG|The channel that the AUDIO INPUT belongs to.
@ sys|System|50|How the whole unit works.
- HDCP|${OF}|Allows copy-protected pictures. COMPOSITE and RGB/COMPONENT outputs then stop.
- Frame Rate|59.94Hz*,50Hz|Frame rate of the whole unit.
- Panel Mode|A/B,PGM-PST*|How the two rows and the fader work.
- Source Assign Mode|OFF,PGM Select*,PST Select|Which channel the HDMI, RGB/COMPONENT and COMPOSITE buttons change: the one on the output (red), or the next one (green).
- NTSC Setup Level|0IRE*,7.5IRE|Black level of composite video. The manual names 7.5 for broadcasts in the USA and 0 for Japan.
- Field Sync Processing|${FO}|Runs OUTPUT 1 in step with the fields of an interlaced input.
- AUTO OFF|${FO}|Switches the unit off after 240 minutes without use, picture or sound.
- Memory Switch Fade|${FO}|Fades the output out and in while a memory is called up.
- Memory Protect|${OF}|ON stops you from saving over a memory.
- Recall Lock|${OF}|ON stops you from calling up a memory by accident.
- Auto Memory|${OF}|Keeps the settings in memory 1-1. It stores when you press MENU or a cursor button, not when you press a channel or move the fader.
- MIDI|>midi|Control over the MIDI connectors.
- Output Fade|>fade|What the OUTPUT FADE button does.
- PVW Label|>lab|Names on the preview monitor.
- USB Memory: Parameter|>usb.p|Save all memories to a USB flash drive, or load them.
- USB Memory: Format|EXEC|Erases a USB flash drive and makes it ready. The unit only knows drives that it has formatted itself.
- LED Dimmer|r:0:7*:7:1:|Brightness of the lights on the panel.
- Video Fader Calibrate|EXEC|Teaches the unit where the ends of the fader are.
- Menu Background|r:0:4*:7:1:|How see-through the background of the menu is.
- Menu Position|Left*,Right|Side of the screen where the menu appears.
- Test Pattern|OFF*,Color Bar 75%,Color Bar 100%,Ramp,Step,Hatch|A picture to check a screen or projector with.
- Factory Reset|EXEC|Puts everything back to the start. All memories are lost.
@ midi|System ▸ MIDI|50|Control over the MIDI connectors.
- Status|OFF,Native*,V-LINK Master,V-LINK Slave,MVC Slave|How the unit talks MIDI.
- Through Output|${OF}|What the MIDI OUT/THRU connector does.
- Channel|r:1:1*:16:1:|MIDI channel. Only used with Native.
@ fade|System ▸ Output Fade|50|What the OUTPUT FADE button does.
- Time|r:0:0.5*:10:0.1:s|How long the fade takes. With 0.0 there is no fade.
- Audio Follow|${FO}|Fades the sound together with the picture.
- Color Setting: Red|r:0:16*:255:1:|Red part of the colour it fades to.
- Color Setting: Green|r:0:16*:255:1:|Green part of the colour it fades to.
- Color Setting: Blue|r:0:16*:255:1:|Blue part of the colour it fades to.
@ lab|System ▸ PVW Label|51|Names on the preview monitor. Each kind of input has its own name.
- Indicate|${FO}|Shows or hides the names and the red and green borders.
- PST|TEXT:PST|Name in the PST view, up to 8 characters.
- PGM|TEXT:PGM|Name in the PGM view, up to 8 characters.
- DSK|TEXT:DSK|Name in the DSK view, up to 8 characters.
${N(1,4,i=>[['HDMI','HDMI'],['RGB/Component','RGB'],['Composite','CMP'],...(i>1?[['Shared Input','SHR']]:[])].map(([n,s])=>`- Ch.${i} ${n}|TEXT:CH.${i} ${s}|Name of channel ${i} while it uses ${n}, up to 8 characters.`).join('\n')).join('\n')}
@ usb.p|Usb Memory ▸ Parameter|51|All 25 memories and the common settings go to one file on the drive.
- Load|LIST|Loads a file. It replaces the memories in the unit.
- Save|LIST|Saves over a file that is on the drive already.
- Save As|LIST|Saves a new file. You type the name first.
- Delete|LIST|Removes a file from the drive.`;
const pages={};let P;
for(const l of SRC.split('\n')){if(l[0]=='@'){const [id,n,p,what]=l.slice(2).split('|');P=pages[id]={id,n,p:+p,what,items:[]};continue}if(l[0]!='-')throw Error('menu line: '+l);
 const f=l.slice(2).split('|');let [n,v,what,when]=f;const o={n,id:P.id+'/'+n,l:n.replace(/^(Scaling|Sampling|Color Correction|Color Setting|USB Memory|View): /,''),what,p:P.p};
 if(when){const q=/^(?:@(\w+)\/)?(.*):([^:]*)$/.exec(when);if(!q)throw Error(when);o.when=[q[1]||P.id,q[2],q[3].split(',')]}
 if(v[0]=='>'){o.t='enter';o.to=v.slice(1)}else if(v=='EXEC')o.t='exec';else if(v=='LIST')o.t='list';else if(v.startsWith('TEXT:')){o.t='text';o.def=v.slice(5)}
 else if(v.startsWith('r:')){const [,a,s,b,st,u]=v.split(':');Object.assign(o,{t:'range',min:+a,def:s?+s.replace('*',''):null,max:+b,step:+st,u})}
 else{o.t='opt';o.o=v.split(',').map(x=>x.endsWith('*')?(o.def=x.slice(0,-1)):x)}P.items.push(o)}
for(let i=1;i<5;i++){const o=pages.in.items[i-1];o.sub='in.'+i;for(const x of pages['in.'+i].items)if(/^Sampl/.test(x.n))x.p=47}
/* where the practice panel starts when the manual prints no factory setting (a colour key: the values of the picture on page 36) */
const st=(q,v)=>{const i=q.indexOf('/'),o=pages[q.slice(0,i)].items.find(x=>x.n==q.slice(i+1));if(!o)throw Error(q);o.st=v};
st('dsk/Level',2);st('dsk/Y Level',200);st('dsk/Pb Level',130);st('dsk/Pr Level',125);st('dsk/Gain',4);st('out/HDMI/RGB Component','1080i');for(const i of [1,2])st('out.'+i+'/Color Space','RGB(0-255)');
[[-25,-25],[25,-25],[-25,25],[25,25]].forEach(([h,v],i)=>{st(`pp.${i+1}/Position H`,h);st(`pp.${i+1}/Position V`,v)});
const cats=['in','out','trn','pp','dsk','aud','sys'];
const fmt=(o,v)=>o.t!='range'?String(v??''):v==null?'':o.u=='s'||o.u=='f'?Number(v).toFixed(1)+o.u:o.u=='dB'?v<=-49?'Mute':(v>=0?'+':'')+v+'dB':v+(o.u||'');
const opts=o=>o.t=='opt'?o.o.length<2?`Always ${o.o[0]}.`:`Choices: ${o.o.join(', ')}.`+(o.def!=null?` From the factory: ${o.def}.`:' The manual does not print the factory setting.'):o.t=='range'?`From ${fmt(o,o.min)} to ${fmt(o,o.max)}.${o.def==null?' The manual does not print the factory setting.':` From the factory: ${fmt(o,o.def)}.`}`:o.t=='text'?`From the factory: ${o.def}.`:o.t=='exec'?'Press ENTER to run it. The unit asks for ENTER once more.':o.t=='list'?'Press ENTER to open it.':'';
window.V40M={pages,cats,fmt,opts};
/* The menu pages that the manual shows as a picture (p = that page). Everything else is a plain list, never a screen.
   Row: 'Item' (label and value), '>Item' = one step in, '=text' = only text, '' = empty row, 'IN n' = the two lines of a channel, 'OF' = the output format with its size, 'Label#Item' = printed label. */
const chroma=g=>/^Chroma/.test(g('Type'));
window.V40PIC={
in:()=>[{p:27,r:['IN 1','','IN 2','','IN 3','','IN 4','','BG']}],
out:()=>[{p:[24,27],r:['=OUTPUT1/2 Format','OF','>Composite#Composite Format','PVW Out Format','','OUTPUT1#Output 1','OUTPUT2#Output 2','Composite','PVW Output']}],
dsk:g=>chroma(g)?[{p:36,r:['PGM Output','Trantision#Transition','Type','Y Level','Pb Level','Pr Level','Gain','Source Channel']}]:[],
aud:()=>[{p:37,T:'AUDIO',r:['HDMI Output','Main Volume','','HDMI Audio Delay','Audio In Delay','Volume Control','Audio Follow']}],
sys:()=>[{p:[26,31,43],r:['HDCP','Frame Rate','Panel Mode','Source Assign Mode','NTSC Setup Level','Field Sync Processing','AUTO OFF','Memory Switch Fade','Memory Protect','Recall Lock','Auto Memory','MIDI','Output Fade','PVW Label']},{p:[41,42,44],r:['=USB Memory','>USB Memory: Parameter','>USB Memory: Format','','LED Dimmer','Video Fader Calibrate','Menu Background','Menu Position','Test Pattern','Factory Reset','','','','VER']}],
'usb.p':()=>[{p:42,r:['Load','Save','Save As','Delete']}]};
}
