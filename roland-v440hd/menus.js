/* The menus of the V-440HD (version 2.0), from the Owner's Manual (menu list on pages 58 to 65, factory values from the pages named). Used by the guide and by the practice panel.
   @ id|title|pages|what     one menu page
   - Name|kind|what|when     when = "Item:a,b" (only for those values of another line)
   kinds: "a,b*,c" choices (* = factory setting, ~ = only the start value of the practice panel)   r:min:start:max:step:unit   >id opens a page   DO runs with ENTER   YES asks "Are You Sure?" first */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,f)=>a.map(f).join('\n'),R64='r:-64:0~:64:1',OO='Off,On',CC='Off,CC#01 to CC#95,ChAftTt,PitchBD';
const COL=R64+'|',KT='Luminance Key1 (White),Luminance Key2 (Black)*,Chroma Key1 (Blue),Chroma Key2 (Green)',BC='Black,Red,Green,Yellow,Blue,Magenta,Cyan,White';
const PIC=['Brightness|makes it lighter or darker','Contrast|more or less difference between light and dark','Saturation|stronger or paler colours'];
const CIN='480/60p,576/50p,1080/60i,1080/50i,720/60p,720/50p,640x480/60,640x480/75,800x600/60,800x600/75,1024x768/60,1024x768/75,1280x768/60,1280x768/75,1280x1024/60';
const inp=c=>`${c?`- Format Auto Detect|Auto*,Manual|With Auto the unit finds out by itself what comes in. Manual makes switching quicker.
- Input Format|${CIN.replace('480/60p','480/60p~')}|The format of the source.|Format Auto Detect:Manual
`:''}- Pre Scaling Mode|Auto~,Manual|Switches the size correction on or off.
- Manual Pre Scaling|r:90:100~:110:0.1:%|Size correction when Scaling Type is Full Scale. The menu also has Auto here.|Pre Scaling Mode:Manual
- Scaling Type|Full Scale*,Fixed Aspect: Letter,Fixed Aspect: Crop,Manual|What happens when the shape of the picture differs from the output. Full Scale stretches it, Letter leaves black bars, Crop cuts off the edges.
- Manual X Scale|r:10:100~:1000:1:%|Width of the picture. The menu also has Auto here.|Scaling Type:Manual
- Manual Y Scale|r:10:100~:1000:1:%|Height of the picture. The menu also has Auto here.|Scaling Type:Manual
- X Position|r:-200:0~:200:1|Moves the picture sideways.
- Y Position|r:-200:0~:200:1|Moves the picture up or down.
${L(['Brightness|Makes the picture lighter or darker.','Contrast|More or less difference between light and dark.','Saturation|Stronger or paler colours.','Red|More or less red.','Green|More or less green.','Blue|More or less blue.'],x=>{const [a,b]=x.split('|');return `- ${a}|${COL}${b}`})}
${c?`- Frequency|r:-200:0~:200:1|Fine setting of how fast an analog signal is sampled.
- Phase|${COL}Fine setting of the moment of sampling.
`:''}- Sw Enable|Off,On~|Off blocks the button of this channel.
- Input Ch Reset|DO|Puts the lines on this page back to the factory settings.`;
const wp=(q,b)=>L(N(1,6,i=>i),i=>`@ ${q}.${i}|${b} Wipe Sw ${i}|${q=='5'?61:62},31|What WIPE PATTERN button ${i} does.
- Wipe Pattern|${['Horizontal','Vertical','Horizontal Open','Vertical Open','Box','Cross'].map((x,j)=>x+(j==i-1?'~':'')).join(',')}|The shape of the wipe. The manual does not print which shape each button has at first.
- Wipe Reverse|Off~,On|The wipe goes the other way.
- Wipe Edge Type|Hard~,Soft|A sharp or a soft edge. Soft does not work while a key is on.
- Wipe Reset|DO|Puts this button back to the factory setting.`);
const F_N='1080/60i,720/60p,480/60p,480/60i,1080/50i,720/50p,576/50p,576/50i',F_R='1366x768/75,1366x768/60,1280x1024/60,1280x768/75,1280x768/60,1024x768/75,1024x768/60*,800x600/75,800x600/60,640x480/75,640x480/60';
const POS=[[-30,30],[30,30],[30,-30],[-30,-30],[0,0]];
const PRE=['P in P PATTERN Buttons (SD)','P in P LOCK Button (SD)','KEY LEVEL Knob (SD)','KEY ON Button (SD)','Key Type (SD)','Key Soft Edge (SD)','A-BUS Channel Button (SD)','B-BUS Channel Button (SD)','TIME Knob (SD)','Video Fader (SD)','TRANSITION Button (SD)','P in P PATTERN Buttons (HD/RGB)','P in P LOCK Button (HD/RGB)','PAN/ZOOM Button (HD/RGB)','KEY LEVEL Knob (HD/RGB)','KEY ON Button (HD/RGB)','Key Type (HD/RGB)','Key Soft Edge (HD/RGB)','C-BUS Channel Button (HD/RGB)','D-BUS Channel Button (HD/RGB)','TIME Knob (HD/RGB)','Video Fader (HD/RGB)','TRANSITION Button (HD/RGB)','Panel Operation Mode','OUTPUT FADE MODE','OUTPUT FADE LEVEL','Multi Screen On/Off','Multi Screen Type'];
const SRC=`@ 1|HD/RGB Output|58,26,50|The final output: its format, colours, fade and test pattern.
- Output Format (1080i) Sw|${F_N.replace('1080/60i','1080/60i*')}|The format behind the 1080i button. At 60 Hz you can choose the first four, at 50 Hz the last four.
- Output Format (720p) Sw|${F_N.replace('720/60p','720/60p*')}|The format behind the 720p button. At 60 Hz you can choose the first four, at 50 Hz the last four.
- Output Format (RGB) Sw|${F_R}|The format behind the RGB button. The last number is the refresh rate.
- Output Format Sw Lock|Off~,On|On blocks the OUTPUT FORMAT buttons.
- Zooming|r:80:100~:120:0.1|Makes the final picture larger or smaller, for example for screens in a frame.
${L(['Bright|Makes the final picture lighter or darker.','Contrast|More or less difference between light and dark.','Saturation|Stronger or paler colours.','Red|More or less red.','Green|More or less green.','Blue|More or less blue.'],x=>{const [a,b]=x.split('|');return `- ${a}|${COL}${b}`})}
- Output Fade Mode|Auto*,Manual|Auto: the OUTPUT FADE button fades in the time of the TIME knob. Manual: the TIME knob itself fades the picture and the button only shows the state.
- Output Fade Color|Black~,White|The colour that the output fades to.
- Output Fade Sw Motion|Change*,Continue,Jump,Cancel|What a second press of OUTPUT FADE does during a fade. Change and Continue stop it; press once more to go on. Jump finishes at once. Cancel goes back.
- Test Pattern Select|Off~,75% Color Bar,100% Color Bar|Sends colour bars to the final output.
- HD/RGB Reset|DO|Puts the lines on this page back to the factory settings.
@ 2|HD/RGB Input|59,27,28|Settings of each input of the HD/RGB section.
- HD/RGB Ch A/B|>2.0|The picture that comes from the SD section.
${L(N(1,4,i=>i),i=>`- HD/RGB Ch ${i}|>2.${i}|Input ${i} of HD/RGB IN.`)}
${L(N(0,4,i=>i),i=>`@ 2.${i}|HD/RGB Ch ${i||'A/B'}|59,27,28|${i?`Format, size and colours of HD/RGB input ${i}.`:'Size and colours of the SD picture in the HD/RGB section.'}
${inp(i)}`)}
@ 3|HD/RGB PinP/Zoom|60,35|What the five PinP PATTERN buttons of the HD/RGB section do.
${L(N(1,5,i=>i),i=>`- HD/RGB PinP${i}|>3.${i}|P in P PATTERN button ${i}, at first ${['upper left','upper right','lower right','lower left','centre'][i-1]}.`)}
${L(N(1,5,i=>i),i=>`@ 3.${i}|HD/RGB PinP${i}|60,35|The small picture of P in P PATTERN button ${i} (HD/RGB).
- Size|r:20:30~:100:1:%|Size of the small picture. The SIZE/ZOOM knob does the same while PinP is lit.
- X Position|r:-50:${POS[i-1][0]}~:50:1|Moves the small picture sideways. The joystick does the same.
- Y Position|r:-50:${POS[i-1][1]}~:50:1|Moves the small picture up or down. The joystick does the same.
- Zoom|r:100:100~:1000:10:%|Zooms into the video inside the small picture. The SIZE/ZOOM knob does the same while PAN/ZOOM is lit.
- Pan X Position|r:-100:0~:100:1:%|Moves the video inside the small picture sideways.
- Pan Y Position|r:-100:0~:100:1:%|Moves the video inside the small picture up or down.
- Border Size|r:0:0~:15:1|Width of the edge. It does not work while a key or Multi Screen is on.
- Border Color|${BC.replace('White','White~')}|Colour of the edge.
- Border Edge|Hard~,Soft|A sharp or a soft edge.
- Crop|Original~,4:3,16:9|Shape of the small picture. Original keeps the shape of the source.
- PinP Reset|DO|Puts this button back to the factory setting.`)}
@ 4|HD/RGB Key|60,36,42|Makes one colour see-through in the HD/RGB section.
- HD/RGB Key Type|${KT}|The colour that becomes see-through. White and black work on brightness, blue and green on colour.
- HD/RGB Key Level|r:0:128*:255:1|How much becomes see-through. The LEVEL knob does the same.
- HD/RGB Key Soft Edge|r:0:3*:15:1|How soft the edge is. Set it lower when too much of the picture disappears.
- HD/RGB Key Reset|DO|Puts the lines on this page back to the factory settings.
@ 5|HD/RGB Wipe Select|61,31|What the six WIPE PATTERN buttons of the HD/RGB section do.
${L(N(1,6,i=>i),i=>`- HD/RGB Wipe Sw ${i}|>5.${i}|WIPE PATTERN button ${i} (HD/RGB).`)}
${wp('5','HD/RGB')}
@ 6|SD Output|61,41,50|The output of the SD section.
- SD Output Brightness|r:-128:0~:127:1|Makes the SD output lighter or darker.
- SD Output Contrast|r:-32:0~:32:1|More or less difference between light and dark.
- SD Output Cb|r:-32:0~:32:1|Adjusts Cb, the blue part of the colour signal.
- SD Output Cr|r:-32:0~:32:1|Adjusts Cr, the red part of the colour signal.
- SD Output Saturation|r:-64:0~:64:1|Stronger or paler colours.
- SD Output Fader|Off~,On|On: the OUTPUT FADE button also fades the SD output.
- Color Bar|Off~,On|Sends colour bars to the SD output.
- SD Output Reset|DO|Puts the lines on this page back to the factory settings.
@ 7|SD Input|61,29|Settings of each input of the SD section.
${L(N(1,4,i=>i),i=>`- SD Ch ${i}|>7.${i}|Input ${i} of SD IN.`)}
${L(N(1,4,i=>i),i=>`@ 7.${i}|SD Ch ${i}|61,29,19|Connector and colours of SD input ${i}.
- SD Input Select|Auto*,S-Video,Composite|Which connector this channel uses. With Auto, S-Video goes first when both have a signal.
- SD Brightness|r:-63:0~:63:1|Makes the picture lighter or darker.
- SD Contrast|r:-8:0~:7:1|More or less difference between light and dark.
- SD Saturation|r:-128:0~:127:1|Stronger or paler colours.
- SD Hue|r:-128:0~:127:1|Shifts all colours.
- SD Sw Enable|Off,On~|Off blocks the button of this channel.
- SD Reset|DO|Puts the lines on this page back to the factory settings.`)}
@ 8|SD PinP|62,40|What the five PinP PATTERN buttons of the SD section do.
${L(N(1,5,i=>i),i=>`- SD PinP${i}|>8.${i}|P in P PATTERN button ${i}, at first ${['upper left','upper right','lower right','lower left','centre'][i-1]}.`)}
${L(N(1,5,i=>i),i=>`@ 8.${i}|SD PinP${i}|62,40|The small picture of P in P PATTERN button ${i} (SD).
- PinP Size|r:20:30~:100:1:%|Size of the small picture. The SIZE knob does the same.
- PinP X Position|r:-40:${POS[i-1][0]}~:40:1:%|Moves the small picture sideways. The joystick does the same.
- PinP Y Position|r:-40:${POS[i-1][1]}~:40:1:%|Moves the small picture up or down. The joystick does the same.
- PinP Border Size|r:0:0~:15:1|Width of the edge.
- PinP Border Color|${BC.replace('White','White~')}|Colour of the edge.
- PinP Trimming|r:0:0~:15:1|Cuts off a strip along the edge of the small picture.
- PinP Reset|DO|Puts this button back to the factory setting.`)}
@ 9|SD Key|62,41,42|Makes one colour see-through in the SD section.
- SD Key Type|${KT}|The colour that becomes see-through. White and black work on brightness, blue and green on colour.
- SD Key Level|r:0:128*:255:1|How much becomes see-through. The LEVEL knob does the same.
- SD Key Soft Edge|r:0:3*:15:1|How soft the edge is. Set it lower when too much of the picture disappears.
- SD Key Reset|DO|Puts the lines on this page back to the factory settings.
@ 10|SD Wipe Select|62,31|What the six WIPE PATTERN buttons of the SD section do.
${L(N(1,6,i=>i),i=>`- SD Wipe Sw ${i}|>10.${i}|WIPE PATTERN button ${i} (SD).`)}
${wp('10','SD')}
@ 11|Panel Preset Edit|63,43|Copies and swaps panel presets, and chooses what they call up.
- Copy|PAIR|Copies one preset to another button. The preset that was there is lost.
- Exchange|PAIR|Swaps two presets.
- Set Preset Fade Time|r:0:0~:4:0.1:s|The output fades out and in again when you call up a preset, in this time.
- Preset Play Select|>11.4|Chooses which controls a preset changes.
- Preset Reset|DO|Puts the lines on this page back to the factory settings.
@ 11.4|Preset Play Select|43,42|Free means that a preset leaves this control alone. Load means that it calls it up. The names are those of the list on page 42.
${L(PRE,x=>`- ${x}|Free,Load~|Load: a preset calls this up. Free: it stays as it is.`)}
@ 12|Multi Screen|63,44,46|One picture over 2, 3, 4 or 6 screens, with one V-440HD for each screen. The units are linked by MIDI.
- Multi Screen On / Off|Off*,On|Switches the large picture on or off. Use it on the master.
- Multi Screen Type|2x1*,2x2,3x1,3x2|How many screens there are, across and down.
- Multi Screen ID|Screen1 - Master~,Screen2 - Slave,Screen3 - Slave,Screen4 - Slave,Screen5 - Slave,Screen6 - Slave|Which part of the picture this unit shows. The master controls the others.
${L(N(1,6,i=>i),i=>L(['X Size|How wide','Y Size|How high','X Position|Where, sideways,','Y Position|Where, up and down,'],x=>{const [a,b]=x.split('|');return `- Screen${i} ${a}|LIM:0 to 2000. It depends on the final output|${b} the part of screen ${i} is.`}))}
- Multi Reset|DO|Puts the lines on this page back to the factory settings.
@ 13|System|64,49,30,52|Settings for the whole unit.
- System Frame Rate|60 - NTSC~,50 - PAL|NTSC (60 Hz) or PAL (50 Hz).
- SD Deinterlacer|Off,On~|Turns the interlaced picture of the SD section into full frames.
- SD Input Sync Threshold|${COL}Helps when a source with a weak sync signal does not lock.
- SD V-FdrCaribrate A|YES|Learns the A end of the SD fader. Put the fader on A-BUS first.
- SD V-FdrCaribrate B|YES|Learns the B end of the SD fader. Put the fader on B-BUS first.
- HD/RGB V-FdrCaribrate C|YES|Learns the C end of the HD/RGB fader. Put the fader on C-BUS first.
- HD/RGB V-FdrCaribrate D|YES|Learns the D end of the HD/RGB fader. Put the fader on D-BUS first.
- REMOTE Baudrate|9600bps*,19200bps|Speed of the REMOTE connector.
- HD Seamless Delay Time|LIM:0 to 50 fields|How long the unit waits when you press a C-BUS or D-BUS button. Shorter is quicker, but can show noise.
- SD Seamless Delay Time|LIM:0 to 50 fields|How long the unit waits when you press an A-BUS or B-BUS button. Shorter is quicker, but can show noise.
- HD On Screen Display|On,Off~|Shows the menu on the HD or RGB outputs too. SHIFT and MENU together do the same.
- Tally Signal|Type1~,Type2,Type3,Type4,Type5,Type6|Which pins of the TALLY connectors give the signals. The table is on page 52.
- SD Previewout Select|Preview Out*,PGM Out|What the SD PREVIEW OUT connector gives.
- Panel Operation Mode|A/B Mode*,PGM-PST Mode|A/B: the fader chooses between the rows. PGM-PST: the upper row is on the output, the lower row is next, and they swap after each change.
- Input Sw LED Color|PGM=YEL:PRV=GRN*,PGM=YEL:PRV=RED,PGM=RED:PRV=GRN,PGM=RED:PRV=YEL,PGM=GRN:PRV=RED,PGM=GRN:PRV=YEL|Colours of the channel buttons.
- Double Click Short Cut|Off~,On|On: press a button twice quickly to open its menu.
- Autotake Sw Motion|Change*,Continue,Jump,Cancel|What a second press of AUTO does during a change. Change and Continue stop it; press once more to go on. Jump finishes at once. Cancel goes back.
- All Data Transmit|YES|Sends all settings to a computer on the REMOTE connector. It takes about 30 seconds.
- System Reset|DO|Puts the lines on this page back to the factory settings.
- Memory Protect|Off~,On|Protects the memory. The manual says no more about it.
@ 14|MIDI Setup|65,54,56|MIDI, V-LINK and control from a PR-80 or PR-50.
- MIDI Sw Mode|MIDI In/Out Sw~,V-LINK Indicator|What the MIDI button does: switch MIDI, or show that V-LINK is on.
- MIDI Tx Channel|${N(1,16,i=>i).join(',').replace('1,','1~,')}|The MIDI channel for sending.
- MIDI Rx Channel|${N(1,16,i=>i).join(',').replace('1,','1~,')},Off|The MIDI channel for receiving.
- MIDI Out/Thru Switch|Out~,Thru|What the MIDI OUT/THRU connector does.
- V-LINK Switch|Off~,On|Switches V-LINK, which links pictures to music instruments.
- Note Mode|Off~,On|Lets MIDI notes control the unit.
- Note Lower Key Assign|LIM:00H to 07H|The lowest note for Note Mode.
- Note Lower Key Assign (highest)|LIM:00H to 07H|The highest note for Note Mode. The manual prints the same name for both lines.
- Device ID|LIM:0x00 to 0x1F|Number of this unit for special MIDI messages. Give linked units the same number.
- Panel Preset Tx Type|Settings~,Number Only|Whether a preset is sent as all its settings or only as its number.
${L([['SD Auto Sw Assign','AUTO button (SD)'],['SD Transition Assign','TRANSITION buttons (SD)'],['SD Transition Time','TIME knob (SD)'],['SD Video Fader Assign','video fader (SD)'],['SD Key Sw Assign','KEY ON button (SD)'],['SD P in P Sw Assign','P in P PATTERN buttons (SD)'],['SD P in P Lock Sw Assign','LOCK button (SD)'],['HD Auto Sw Assign','AUTO button (HD/RGB)'],['HD Transition Assign','TRANSITION buttons (HD/RGB)'],['HD Transition Time','TIME knob (HD/RGB)'],['HD Video Fader Assign','video fader (HD/RGB)'],['HD Key Sw Assign','KEY ON button (HD/RGB)'],['HD P in P Sw Assign','P in P PATTERN buttons (HD/RGB)'],['HD P in P Lock Sw Assign','LOCK button (HD/RGB)'],['P in P/Zoom Sw Assign','PinP button (HD/RGB)'],['Panel preset Sw Assign','PANEL PRESET buttons'],['Output Format Sw Assign','OUTPUT FORMAT buttons'],['Fade Sw Assign','OUTPUT FADE button'],['Fade Level Assign','TIME knob of the output fade']],([a,b])=>`- ${a}|LIM:Off, CC#01 to CC#95, ChAftTt or PitchBD|Which MIDI message controls the ${b}.`)}
- PR Control|Off~,On|Lets a PR-80 or PR-50 (version 1.2 or later) control this unit.
- MIDI Bulk Dump|YES|Sends all settings to other V-440HDs by MIDI. Their own settings are lost.
- MIDI Reset|DO|Puts the lines on this page back to the factory settings.
@ 15|Factory Reset|65,25|Puts everything back.
- Factory Reset|YES|Puts every setting back to the factory value. All your settings are lost.`;
const pages={};let P;for(const l of SRC.split('\n')){const f=l.slice(2).split('|');if(l[0]=='@'){P=pages[f[0]]={id:f[0],n:f[1],p:f[2].split(',').map(Number),what:f[3],items:[]};continue}
 const [n,kind,what,when]=f,o={n,id:P.id+'/'+n,what,p:P.p};if(when){const i=when.indexOf(':');o.when=[P.id,when.slice(0,i),when.slice(i+1).split(',')]}
 if(kind[0]=='>'){o.t='enter';o.to=kind.slice(1)}else if(kind=='DO')o.t='do';else if(kind=='YES')o.t='yes';else if(kind=='PAIR')o.t='pair';else if(kind.startsWith('LIM:')){o.t='lim';o.lim=kind.slice(4)}
 else if(kind.startsWith('r:')){const [,a,s,b,st,un]=kind.split(':');Object.assign(o,{t:'range',min:+a,max:+b,step:+st,unit:un||''});o[/\*/.test(s)?'def':'st']=parseFloat(s)}
 else{o.t='opt';o.o=kind.split(',').map(x=>{const v=x.replace(/[*~]$/,'');if(/\*$/.test(x))o.def=v;if(/~$/.test(x))o.st=v;return v})}P.items.push(o)}
const cats=N(1,15,String);
/* the first level of the menu is the only page that the manual shows as a picture (page 24) */
pages.root={id:'root',n:'Menu',p:[24],what:'The fifteen menu pages.',items:cats.map(c=>({n:pages[c].n,id:'root/'+pages[c].n,t:'enter',to:c,what:pages[c].what,p:pages[c].p}))};
const fmt=(o,v)=>v==null?'':o.t=='range'?(o.step<1?(+v).toFixed(1):v)+(o.unit=='%'?'%':o.unit?' '+o.unit:''):String(v);
const opts=o=>o.t=='opt'?o.o.join(', ')+(o.def!=null?`. Factory setting: ${o.def}`:''):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}${o.def!=null?`. Factory setting: ${fmt(o,o.def)}`:''}`:o.t=='lim'?o.lim:o.t=='enter'?'Press ENTER to open it':o.t=='pair'?'Preset 1 to 15 for both':o.t=='yes'?'ENTER asks “Are You Sure?”. Choose Yes':'Press ENTER to run it';
window.M440={pages,cats,fmt,opts};
}
