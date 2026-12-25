/* The menus of the V-1600HD in DSK mode, from the Owner's Manual (menu list on pages 48 to 51, details on the pages named). Used by the guide and by the practice panel.
   @ id|title|pages|what     one menu page
   - Name|kind|what|when     when = "Item:a,b" (only for those values of another line). A name like "PinP: Size" is shown without the part before the colon
   kinds: "a,b*,c" choices (* = factory setting, ~ = only the start value of the practice panel)   r:min:start:max:step:unit   REL = can be turned, the manual prints no numbers
   NONE = the manual prints no choices   FIX:value = value as in the picture, the manual prints no limits   >id opens a page   EXEC   LIST opens a list of files */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,f)=>a.map(f).join('\n'),OO='OFF,ON';
const KT='White,Black*,Blue,Green',KTW='The colour that becomes see-through. White and black work on brightness, blue and green on colour.';
const RGB=(k,t,d='NONE')=>L(['Red','Green','Blue'],c=>`- ${k}${c}|${d}|How much ${c.toLowerCase()} is in ${t}.`);
const BCS=(k,t)=>`- ${k}Brightness|NONE|Makes ${t} lighter or darker.
- ${k}Contrast|NONE|More or less difference between light and dark.
- ${k}Saturation|NONE|Stronger or paler colours.`;
const SCL=`- Format|Auto|Limits the kind of signal that this input accepts. With Auto it accepts every format that the unit supports. The other choices are not printed.
- Deinterlacing|Normal,Motion Adaptive|Normal leaves the input as it is. Motion Adaptive corrects movement in interlaced video.
- Scaling Type|Letterbox*,Crop,Squeeze,Manual|What happens when the shape of the picture differs from the output format. The manual uses these words; the exact words on the screen are not shown.
- Manual Scaling H|NONE|Makes the picture wider or narrower.|Scaling Type:Manual
- Manual Scaling V|NONE|Makes the picture taller or lower.|Scaling Type:Manual
- Zoom|r:10:100~:1000:10:%|Makes the picture larger or smaller, from 10% to 1,000%. The SIZE knob does the same when VIEW is lit and PinP is off.
- Position H|REL|Moves the picture sideways.
- Position V|REL|Moves the picture up or down.
${BCS('','the picture')}`;
const SAMP=`- Color Space|Auto|How the colours of the source are read. The manual advises Auto when you do not know what the equipment sends. The other choices are not printed.
- Flicker Filter|${OO}|Switches the flicker prevention on or off.`,SAMP2=`- Auto Sampling|EXEC|Finds the best sampling by itself.
- Sampling Position H|NONE|Where the sampling starts, sideways.
- Sampling Position V|NONE|Where the sampling starts, up or down.
- Sampling Frequency|NONE|How fast the signal is sampled.
- Sampling Phase|NONE|The exact moment of sampling.`;
const LOCK='Selectable*,Locked',LK=c=>`- Ch.${c}|${LOCK}|Locked means that you cannot choose channel ${c} with its buttons.`;
const FM='480i,480p,720p,1080i*,1080p,640x480,800x600,1024x768,1280x768,1280x1024,1600x1200,1920x1200';
const PINS={1:'PGM Ch.@1',2:'PST Ch.@1',5:'PGM Ch.@4',6:'PGM Ch.@2',7:'PST Ch.@2',10:'PST Ch.@4',11:'PGM Ch.@3',12:'PST Ch.@3'},TD={};for(const t of [1,2,3])for(const p in PINS)TD[`TALLY ${t} pin ${p}`]=PINS[p].replace(/@(\d)/,(_,n)=>(t-1)*4+ +n);
const SRC=`@ pp|PinP|48,31|The small picture on top of the main one.
- Status|OFF*,PVW,PGM|Whether the small picture is shown, and where: only in the preview, or on the output. The ON button does the same.
- Crop|NONE|Shape of the small picture.
- PinP: Size|REL|Size of the small picture. The SIZE knob does the same when the PinP light is on.
- PinP: Position H|REL|Moves the small picture sideways. The joystick does the same.
- PinP: Position V|REL|Moves the small picture up or down. The joystick does the same.
- View: Size|r:100:100~:1000:10:%|Zooms into the video inside the small picture, from 100% to 1,000%. The SIZE knob does the same when the VIEW light is on.
- View: Position H|REL|Moves the video inside the small picture sideways.
- View: Position V|REL|Moves the video inside the small picture up or down.
- Border: Width|NONE|Width of the edge around the small picture.
${RGB('Border: ','the edge')}
@ key|KEY|48,34|Makes one colour of a picture see-through and lays the rest over the main picture.
- Status|OFF*,PVW,PGM|Whether the overlay is shown, and where: only in the preview, or on the output. The ON button does the same.
- Type|${KT}|${KTW}
- Level|REL|How much is made see-through. The LEVEL knob does the same.
- Gain|REL|How soft the edge is. The GAIN knob does the same.
@ trn|TRANSITION|49,28,29|How one picture changes to the next.
- Time|r:0:1*:9.9:0.1:s|How long a change takes. The TIME knob does the same. The longest time is not printed; the practice panel stops at 9.9 seconds.
- Unit|Seconds*,Seconds + frames,Frames|How the time is shown.
- Wipe Pattern|Wipe 1,Wipe 2,Wipe 3,Wipe 4,FAM,NAM,CUT,MIX~|Which WIPE PATTERN button is chosen. The buttons do the same.
${L(N(1,4,i=>i),i=>`- Wipe ${i}|>trn.${i}|Opens the settings of WIPE PATTERN button ${i}.`)}
${L(N(1,4,i=>i),i=>`@ trn.${i}|TRANSITION, Wipe ${i}|49|What WIPE PATTERN button ${i} does.
- Pattern|NONE|The shape of this wipe. The specifications count nine patterns; their names are not printed.
- Direction|NONE|Which way the wipe goes.
- Border: Width|NONE|Width of the line along the edge.
${RGB('Border: ','the edge')}`)}
@ dsk|DSK|48,35|Lays a logo or text over everything. It stays while you change the pictures under it.
- PGM Output|OFF*,ON|Shows the logo or text on the output. The large DSK button does the same.
- PVW Output|OFF*,ON|Shows the logo or text in the preview. The PVW button does the same.
- Type|${KT}|${KTW}
- Level|REL|How much is made see-through. The LEVEL knob does the same.
- Gain|REL|How soft the edge is. The GAIN knob does the same.
- Source Channel|r:1:12*:14:1:|Which channel holds the logo or text.
@ in|INPUT|49,13,19,21,42|What each of the 14 channels shows, and whether you can choose it. ENTER opens more settings. With this menu open, a button of the PST/EFFECT row goes straight to its channel.
${L(N(1,8,i=>i),i=>`${LK(i)}
- Ch.${i}: Source|SDI input*,Still image|What channel ${i} shows: the picture on SDI IN ${i}, or a still picture from a USB drive. The words on the screen are not shown in the manual.
- Ch.${i}: Settings|>in.${i}|Opens the other settings of channel ${i}.`)}
${L(N(9,12,i=>i),i=>`${LK(i)}
- Ch.${i}: Source|${i<11?'RGB/COMPONENT*':'RGB/COMPONENT*,DVI-D/HDMI'}|${i<11?`Channel ${i} always shows RGB/COMPONENT IN ${i}.`:'Which input this channel shows. Channels 11 and 12 always change together.'}
- Ch.${i}: Settings|>in.${i}|Opens the other settings of channel ${i}.`)}
${LK(13)}
- Ch.13: Source|COMPOSITE*,S-VIDEO|Which SD IN connector channel 13 shows.
- Ch.13: Settings|>in.13|Opens the other settings of channel 13.
${LK(14)}
- Ch.14: Source|BACKGROUND*,STILL IMAGE|Channel 14 shows one plain colour or a still picture.
- Ch.14: Settings|>in.14|Opens the other settings of channel 14.
${L(N(1,8,i=>i),i=>`@ in.${i}|INPUT, Ch.${i}|49,42|Size, place and colours of channel ${i}.
${SCL}
- Memory Area|1~,2,3,4|Which of the four stored still pictures this channel shows. The manual lists this line under channel 14 and says that channels 1 to 8 work the same way.|@in/Ch.${i}: Source:Still image`)}
${L(N(9,12,i=>i),i=>`@ in.${i}|INPUT, Ch.${i}|49,64|Size, place, colours and sampling of channel ${i}.
${SAMP}
${SCL}
${SAMP2}`)}
@ in.13|INPUT, Ch.13|49|Size, place and colours of channel 13.
${SCL}
@ in.14|INPUT, Ch.14|49,42|The plain colour, or the still picture, of channel 14. With a plain colour only red, green and blue work.
${RGB('','the plain colour').split('\n').map(l=>l+'|@in/Ch.14: Source:BACKGROUND').join('\n')}
- Memory Area|1~,2,3,4|Which of the four stored still pictures is shown.|@in/Ch.14: Source:STILL IMAGE
- Position H|REL|Moves the still sideways.|@in/Ch.14: Source:STILL IMAGE
- Position V|REL|Moves the still up or down.|@in/Ch.14: Source:STILL IMAGE
@ out|OUTPUT|50,25,44,46|The format of the output, and which picture each output gives.
- PGM Format|${FM}|Format of the output. At 50 Hz the 480 formats become 576. The computer formats are written here as sizes; how the screen writes them is not shown.
- PGM Format: Settings|>out.f|Opens the other settings of the output.
- AUX Source|Mixer Input,Mixer Output*,DSK Source,DSK Output|Which point of the signal path goes to AUX. Mixer Input is the channel of the PGM row. Mixer Output is after the change, inset and key. DSK Source is the logo channel. DSK Output is with the logo added.
- Source Assign: SDI 1|PGM*|SDI OUT 1 always gives the final picture. You cannot select this line.
- Source Assign: SDI 2|PGM,PVW,AUX*|Which picture SDI OUT 2 gives.
- Source Assign: DVI-D/HDMI 1|PGM*|DVI-D/HDMI OUT 1 always gives the final picture. You cannot select this line.
- Source Assign: DVI-D/HDMI 2|PGM,PVW,AUX*|Which picture DVI-D/HDMI OUT 2 gives.
- Source Assign: RGB/COMPONENT|PGM,PVW,AUX*|Which picture RGB/COMPONENT OUT gives.
- Source Assign: SD|PGM,PVW,AUX*|Which picture SD OUT gives. There is only a picture with the format 480i or 576i.
@ out.f|OUTPUT, PGM Format|50|Size, place and colours of the output picture.
- DVI Connector Signal|NONE|Which kind of signal DVI-D/HDMI OUT sends.
- DVI-D/HDMI Color Space|YCC 422,RGB 0-255,RGB 16-235|How the colours on DVI-D/HDMI OUT are sent. These three are named in the manual, which misprints the last one as RGB 6-235. There may be more.
- Scaling H|NONE|Makes the picture wider or narrower.
- Scaling V|NONE|Makes the picture taller or lower.
- Zoom|NONE|Makes the picture larger or smaller.
- Position H|NONE|Moves the picture sideways.
- Position V|NONE|Moves the picture up or down.
${BCS('','the output')}
${RGB('','the output. Works on DVI-D/HDMI and RGB/COMPONENT when the colour space is one of the three above')}
- Edge Blending Gamma|NONE|How the brightness falls off at the overlapping edges, to match your projectors.
${L(['Top','Bottom','Right','Left'],s=>`- Edge Blending Width: ${s}|NONE|Width of the blurred ${s.toLowerCase()} edge.`)}
@ sys|SYSTEM|51,52|Settings of the whole unit.
- Bus Structure|DSK*,AUX,Split,Span,Dual|The working mode of the unit. DSK is the normal one. AUX gives two resolutions at once. Split puts two pictures side by side. Span spreads one picture over two outputs. Dual gives a different picture on each output.
- Frame Rate|59.94Hz~,50Hz|Frame rate of all inputs and outputs. Use 50 Hz in Europe.
- Sync Reference|Internal~,External|The clock that the unit runs on: its own, or the signal on REFERENCE IN. Use Internal when the frame rate is 50 Hz and the output is a computer format.
- Sync Clock Adjust|NONE|Fine timing against the sync signal.
- Sync Line Adjust|NONE|Position against the sync signal.
- NTSC Setup Level|NONE|Black level of NTSC video.
- Tally Signal Assign: Destination|${star(Object.keys(TD),'TALLY 1 pin 1')}|Which pin of which TALLY connector you set in the next line.
- Tally Signal Assign: Signal|${N(1,14,i=>`PGM Ch.${i},PST Ch.${i}`).join(',')}|Which channel switches that pin. The factory settings are in the table on page 24.
- MIDI|NONE|Settings for MIDI. They are only in Roland's separate Remote Control document, which is behind a licence page on Roland's site.
- Remote: Active Connector|NONE|Which connector is used for control from another device.
- Output Fade: Time|r:0:1*:9.9:0.1:s|How long OUTPUT FADE takes. The longest time is not printed; the practice panel stops at 9.9 seconds.
${L(['Red','Green','Blue'],c=>`- Output Fade: ${c}|r:0:16*:255:1:|How much ${c.toLowerCase()} is in the colour that the output fades to.`)}
${L([['PinP','the inset settings'],['Key','the key settings'],['Transition','the transition settings'],['DSK','the DSK settings and whether it is on'],['Input','the input settings'],['Output','the output settings'],['System','the system settings that page 52 lists'],['Cross Point','the chosen channels and whether PinP and KEY are on'],['Still Image','the file names of the still pictures']],([n,t],i)=>`- Memory Store Parameters: ${n}|${i==8?'OFF~,ON':'OFF,ON~'}|ON saves ${t} in a memory.`)}
- Memory Protect|OFF~,ON|ON stops you from overwriting a memory.
- USB Memory: Parameter Storage|>usb.p|Copies the 64 memories to a USB drive or back.
- USB Memory: Still Image|>usb.s|Loads still pictures from a USB drive.
- USB Memory: Format|EXEC|Erases the USB drive and prepares it for this unit.
- LCD: Brightness|FIX:0|Brightness of the built-in monitor.
- LCD: Contrast|FIX:0|Contrast of the built-in monitor.
- LCD: Backlight|FIX:32|Backlight of the built-in monitor.
- LED Dimmer|FIX:8|Brightness of the buttons and lights.
- Video Fader Calibrate|EXEC|Sets the ends of the fader again.
- Test Pattern|OFF*|Sends a test picture to the output. It is always off after you switch the unit on. The names of the patterns are not printed.
- Factory Reset|EXEC|Puts everything back to the factory settings. All memories are lost.
@ usb.p|Parameter Storage|51,55|Files with all 64 memories on the USB drive. Their names end in .V16.
- Load|LIST|Brings a file back into the memories. Then press a MEMORY button to use it.
- Save|LIST|Saves over a file that is on the drive.
- Save As|LIST|Saves a new file. You type the name.
- Delete|LIST|Removes a file from the drive.
@ usb.s|Still Image|51,41|Loads .bmp pictures into four places. They are lost when the power goes off.
- Size|WUXGA~|Size of the still picture. It has to match the output format. The picture in the manual shows WUXGA; the other choices are not printed.
${L([1,2,3,4],i=>`- Memory Area ${i}|LIST|Loads a picture into place ${i}.`)}`;
function star(a,d){return a.map(x=>x==d?x+'~':x).join(',')}
const pages={};let P;for(const l of SRC.split('\n')){const f=l.slice(2).split('|');if(l[0]=='@'){P=pages[f[0]]={id:f[0],n:f[1],p:f[2].split(',').map(Number),what:f[3],items:[]};continue}
 const [n,kind,what,when]=f,o={n,l:n.includes(': ')?n.slice(n.indexOf(': ')+2):n,id:P.id+'/'+n,what,p:P.p};if(when){const m=/^(?:@([\w.]+)\/)?(.+?):([^:]+)$/.exec(when);o.when=[m[1]||P.id,m[2],m[3].split(',')]}let m;
 if(kind[0]=='>'){o.t='enter';o.to=kind.slice(1)}else if(kind=='EXEC')o.t='exec';else if(kind=='LIST')o.t='list';else if(kind=='REL')o.t='rel';else if(kind=='NONE')o.t='none';else if((m=/^FIX:(.*)/.exec(kind))){o.t='fix';o.def=m[1]}
 else if(kind.startsWith('r:')){const [,a,s,b,st,un]=kind.split(':');Object.assign(o,{t:'range',min:+a,max:+b,step:+st,unit:un||''});o[/\*/.test(s)?'def':'st']=parseFloat(s)}
 else{o.t='opt';o.o=kind.split(',').map(x=>{const v=x.replace(/[*~]$/,'');if(/\*$/.test(x))o.def=v;if(/~$/.test(x))o.st=v;return v})}P.items.push(o)}
const fmt=(o,v)=>v==null?'':o.t=='range'?(o.step<1?(+v).toFixed(1):v)+(o.unit=='%'?'%':o.unit?' '+o.unit:''):String(v);
const opts=o=>o.t=='opt'?(o.o.length>12&&/Tally/.test(o.n)?/Dest/.test(o.n)?'Every signal pin of TALLY 1, 2 and 3':'PGM or PST of channel 1 to 14':o.o.join(', '))+(o.def!=null&&o.o.length>1?`. Factory setting: ${o.def}`:''):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}${o.def!=null?`. Factory setting: ${fmt(o,o.def)}`:''}`:o.t=='rel'?'The manual prints no numbers':o.t=='none'?'The manual prints no choices':o.t=='fix'?`${o.def} in the picture on page 51. The manual prints no limits`:o.t=='exec'?'Press ENTER to run it':'Press ENTER to open it';
window.V16M={pages,cats:['pp','key','trn','dsk','in','out','sys'],fmt,opts,tally:TD};

/* The pages that the manual shows as a picture. [text, column, item] : the item gives the value and can be chosen. Everything else is a plain list, never a screen. */
const ch=n=>[[['Ch.'+n,0],['',32,`Ch.${n}`,'r']],[['',0,`Ch.${n}: Source`],['(',14],[')',31]],[['',32,`Ch.${n}: Settings`,'r']]];
const row=(l,ind,it)=>[[l,ind],['',32,it||l,'r']],sa=n=>[[n,1],['',17,'Source Assign: '+n],['(',20],['',31,'!'+n,'r'],[')',31]];
window.V16PIC={in:[{list:N(1,8,i=>[`Ch.${i}`,`Ch.${i}: Source`,`Ch.${i}: Settings`]).flat()},{p:[20,22],rows:N(9,12,ch).flat()},{p:[19,42],rows:[...ch(13),...ch(14)]}],
 out:[{p:[25,45],rows:[row('PGM Format',0),[['',32,'PGM Format: Settings','r']],row('AUX Source',0),[['Source Assign',0]],...['SDI 1','SDI 2','DVI-D/HDMI 1','DVI-D/HDMI 2','RGB/COMPONENT','SD'].map(sa)]}],
 sys:[{list:'rest',p:57},{p:[40,56],rows:[[['USB Memory',0]],row('Parameter Storage',1,'USB Memory: Parameter Storage'),row('Still Image',1,'USB Memory: Still Image'),row('Format',1,'USB Memory: Format'),[['LCD',0]],row('Brightness',1,'LCD: Brightness'),row('Contrast',1,'LCD: Contrast'),row('Backlight',1,'LCD: Backlight'),row('LED Dimmer',0),row('Video Fader Calibrate',0),row('Test Pattern',0),row('Factory Reset',0)]}],
 'usb.p':[{p:55,rows:['Load','Save','Save As','Delete'].map(x=>row(x,0))}],
 'usb.s':[{p:41,rows:[row('Size',0),...N(1,4,i=>[[['Memory Area '+i,0],['(',18],['',19,'#'+i],[')',31]],[['',32,'Memory Area '+i,'r']]]).flat()]}]};
}
