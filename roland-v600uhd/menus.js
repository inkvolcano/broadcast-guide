/* Roland V-600UHD menu, from the Reference Manual, pages 33 to 56. Used by the guide and by the practice panel.
   @ id|title|page|what|at       one menu page. The id starts with the main menu it belongs to; at = which of the similar pages this one stands for
   - Name|values|what|page|when  when = "Item:a,b" (only for those values of another line)
   values: a,b*,c (* = default, printed in bold)   r:min:default:max:step:unit (min INF = silent)   >id opens a page   EXEC   INFO:text   TXT:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(','),OF='Off*,On',ON='Off,On*',DIS='Disabled*,Enabled',CC='r:-64:0:63:1:+';
const SH=(n,a=1,b=8)=>N(a,b,i=>i).filter(i=>i!=n).map(i=>'Shared Ch.'+i).join(','),FROM=['HDMI/RGB IN1','HDMI IN2','HDMI IN3','HDMI IN4','SDI IN5','SDI IN6','STILL1','PG/STILL2'];
const NAT='23.98,24,25,29.97,30,50,59.94,60';
const color=(p,x='',w='')=>[['Brightness','How light the picture is.'],['Contrast','Difference between light and dark.'],['Saturation','Strength of the colours.'],['Red','Amount of red.'],['Green','Amount of green.'],['Blue','Amount of blue.']].map(([n,t])=>`- Color Correction: ${n}|${CC}|${t}${x}|${p}${w?'|'+w:''}`).join('\n');
const INP=(i)=>{const k=FROM[i-1],still=i>6;return `
@ input.${i}|${k} (Input)|38|Settings of the source on ${k}.|${i==1?'HDMI/RGB IN1':k}
${i==1?'- Source|HDMI IN1*,RGB IN1|Which socket feeds this source: HDMI IN 1 or RGB IN 1.|38':i==8?'- Source|PG*,STILL2|A test pattern (PG) or a still picture.|38':''}
${i<5?`- EDID|${d('Internal,4096x2160,2160p(DCI),3840x2160,2160p(UHD),1920x1080,1080p,1080i,1920x1200/60Hz,1600x1200/60Hz,2160p(DCI) 23/24Hz,2160p(DCI) 25Hz,2160p(DCI) 29/30Hz,2160p(DCI) 50Hz,2160p(DCI) 59/60Hz,2160p(UHD) 23/24Hz,2160p(UHD) 25Hz,2160p(UHD) 29/30Hz,2160p(UHD) 50Hz,2160p(UHD) 59/60Hz,1080p 23/24Hz,1080p 25Hz,1080p 29/30Hz,1080p 50Hz,1080p 59/60Hz,2560x1440/60Hz,1400x1050/60Hz,1280x1024/60Hz,1280x800/60Hz,1024x768/60Hz,1080p 100Hz,1080p 120Hz,2560x1440/120Hz,2160p(DCI) 50Hz (420),2160p(DCI) 59/60Hz (420),2160p(UHD) 50Hz (420),2160p(UHD) 59/60Hz (420)','Internal')}|What the switcher tells the connected device about the formats it accepts.|38`:''}
${still?`- Still Image Memory|1,2,3,4,5,6,7,8|Which of the eight still pictures to use. A star marks a memory that holds a picture.|38${i==8?'|Source:STILL2':''}`:''}
${color(38,i==8?' Not available for the test pattern.':'',i==8?'Source:STILL2':'')}
- Color Gamut|${still?'RGB Full*,RGB Limited':'Rec.709,Rec.2020,RGB Full,RGB Limited,Auto*'}|How the colours of this source are coded.${still?' For a captured still it shows the coding of the picture.':''}|38
- Dynamic Range: Type|${still?'INFO:SDR':'SDR,HDR PQ,HDR HLG,Auto*'}|${still?'Cannot be changed for stills. A still loaded from USB is always SDR; a captured one shows its own range.':'Normal (SDR) or high dynamic range (HDR) for this source.'}|39
- Dynamic Range: Correction|${CC}|Corrects the dynamic range.|39
${i==1?`- Auto Sampling|EXEC|Sets the sampling of the analog RGB picture by itself. You can fine-tune it afterwards with the lines below.|39|Source:RGB IN1
${[['Frequency',8,'Sampling frequency.'],['Phase',8,'Sampling phase.'],['Gain',20,'Sampling gain.'],['Position H',16,'Horizontal start of the sampling.'],['Position V',16,'Vertical start of the sampling.']].map(([n,m,t])=>`- Sampling: ${n}|r:-${m}:0:${m}:1:+|${t}|39|Source:RGB IN1`).join('\n')}`:''}
${i==8?`- Pattern|Colorbar75%*,Colorbar100%,Ramp,Step,Hatch,Frame,Circle,Red,Green,Blue,White,Black|Which test pattern to show.|39|Source:PG
- Motion|Disabled*,Slow,Medium,Fast|Lets the test pattern scroll.|39|Source:PG`:''}`};
const SCL=i=>`
@ input.scaler${i}|Scaler (Ch.${i} - ${i==1?'HDMI IN1':FROM[i-1]})|36|Size and position of the picture on channel ${i}, and the automatic follow framing (Automatic ROI).|Ch.${i}
- Zoom|r:10:100:1000:1:%|Size of the picture. Above 100% you see only a part of it.|36
- Center Position H|r:-4096:0:4096:1:+|Moves the picture sideways.|36
- Center Position V|r:-2160:0:2160:1:+|Moves the picture up or down.|36
- Type|Full*,Letterbox,Crop,DotByDot,Manual|How the picture is made to fit. Full fills the screen and changes the shape. Letterbox shows everything in its own shape. Crop fills the screen in its own shape. DotByDot does not scale.|36
- Manual Width|r:-4000:0:4000:1:+|Your own width. Works when Type is Manual.|36
- Manual Height|r:-4000:0:4000:1:+|Your own height. Works when Type is Manual.|36
- Adjust to FHD|EXEC|Scales to 1920 x 1080. Not shown when the output format is 2160p(DCI) or 4096x2160.|36
- Adjust to 2K|EXEC|Scales to 2048 x 1080. Only shown when the output format is 2160p(DCI) or 4096x2160.|36
- Reset|EXEC|Puts the scaling back to its default. Type stays as it is.|36
- Automatic ROI|${DIS}|Uses the face position that a supported Canon camera sends to frame this channel by itself.|37
- Automatic ROI: Zoom|Off,Close Up*,Up Shot,Bust Shot,Group,Center Fixed|How the person is framed: only follow, the face, from the neck up, from the chest up, a group, or a fixed centre.|37|Automatic ROI:Enabled
- Automatic ROI: Area|All*,Left,Right,Upper,Lower|Part of the picture in which to look for faces.|37|Automatic ROI:Enabled
- Automatic ROI: Face Number|1*,2|Which person to follow.|37|Automatic ROI:Enabled
- Automatic ROI: Adjust|r:-10:0:10:1:%|Makes the framing a little wider or tighter.|37|Automatic ROI:Enabled
- Automatic ROI: Lost Zoom Out|Off*,Slow,Fast|What happens when the face is lost: stay, or zoom out.|37|Automatic ROI:Enabled
- Automatic ROI: Tracking|Off,Slow*,Fast|How fast the frame follows.|37|Automatic ROI:Enabled
- Automatic ROI: Look Ahead|${OF}|Predicts the movement.|37|Automatic ROI:Enabled
- Automatic ROI: Offset H|r:-4096:0:4096:1:+|Shifts the frame sideways.|37|Automatic ROI:Enabled
- Automatic ROI: Offset V|r:-2160:0:2160:1:+|Shifts the frame up or down.|37|Automatic ROI:Enabled
- Automatic ROI: Hold Time|r:0:0.5:5:.1:s|How long the zoom is held.|37|Automatic ROI:Enabled`;
const LAYER=(c,k,p,src,oth)=>{const lay=c=='comp'?'Composition':'DSK',btn=c=='comp'?'COMPOSITION':'DSK';return `
@ ${c}|${lay}|${p}|Layer ${k}: an inset picture (PinP${k}) and a keyed picture (KEY${k}) over the background.
- Status PGM|${OF}|Puts this layer on the final output. The ${btn} button does the same.|${p}
- Status PVW|${ON}|Shows this layer on the preview.|${p}
- Source Channel|${d(J(1,8,i=>'XPT'+i),src)}|Picture used for PinP${k} and KEY${k}. You can also choose it with the row above PGM.|${p}
- Type|None*,PinP${k}-1,PinP${k}-2,${oth},PinP${k}-1+Key${k},PinP${k}-2+Key${k}|What the layer does: nothing, inset 1, inset 2, a key, or an inset with a key.|${p}
- PinP${k} Position 1|>${c}.pos1|Settings of inset 1.|${p}
- PinP${k} Position 2|>${c}.pos2|Settings of inset 2.|${p}
- Key${k}|>${c}.key|Settings of the key.|${p}
${[1,2].map(n=>`
@ ${c}.pos${n}|PinP${k} Position ${n} (${c=='comp'?'Comp.':'DSK'})|${p}|Size, position and border of inset ${n} of layer ${k}.|Position ${n}
- View: Size|r:10:100:1000:.1:%|Zoom of the video inside the inset.|${p}
- View: Position H|r:-4096:0:4095:1:+|Moves the video inside the inset sideways.|${p}
- View: Position V|r:-2160:0:2159:1:+|Moves the video inside the inset up or down.|${p}
- Window: Size|r:10:30:100:.1:%|Size of the inset.|${p}
- Window: Aspect ratio|1:1,4:3,16:9,System*|Shape of the inset.|${p}
- Window: Correction H|r:-100:0:100:.1:+%|Makes the inset wider or narrower.|${p}
- Window: Correction V|r:-100:0:100:.1:+%|Makes the inset taller or lower.|${p}
- Window: Position H|r:-4096:${n==1?-480:480}:4096:1:+|Moves the inset sideways.|${p}
- Window: Position V|r:-2160:-270:2160:1:+|Moves the inset up or down.|${p}
- Window: Type|Border*,Shadow|A border or a shadow around the inset.|${p}
- Border: Width|r:0:10:40:1:pixel|Width of the border.|${p}|Window: Type:Border
- Border: Color H|r:0:0:359:1:deg.|Hue of the border.|${p}|Window: Type:Border
- Border: Color S|r:0:0:100:1:%|Saturation of the border.|${p}|Window: Type:Border
- Border: Color V|r:0:50:100:1:%|Brightness value of the border.|${p}|Window: Type:Border
- Shadow: Position H|r:-10:0:10:.1:+%|Sideways offset of the shadow.|${p}|Window: Type:Shadow
- Shadow: Position V|r:-10:0:10:.1:+%|Vertical offset of the shadow.|${p}|Window: Type:Shadow
- Shadow: Level|r:0:50:100:1:%|How dark the shadow is.|${p}|Window: Type:Shadow`).join('\n')}

@ ${c}.key|Key${k} (${lay})|${p+1}|Makes one colour or brightness of the picture see-through.
- Type|Luminance White,Luminance Black*,Chroma Blue,Chroma Green,Chroma Manual|What becomes see-through: white, black, blue, green or a colour you set.|${p+1}
- Level|r:0:32:255:1:|How much is taken out. The KEY${k} LEVEL knob does the same.|${p+1}
- Gain|r:0:0:255:1:|How soft the edge is. The KEY${k} GAIN knob does the same.|${p+1}
- Hue Center|r:0:120:359:1:deg.|Middle of the hue that is taken out.|${p+1}|Type:Chroma Manual
- Hue Width|r:0:10:359:1:deg.|Range of the hue that is taken out.|${p+1}|Type:Chroma Manual
- Saturation Center|r:0:90:100:1:%|Middle of the saturation that is taken out.|${p+1}|Type:Chroma Manual
- Saturation Width|r:0:10:100:1:%|Range of the saturation that is taken out.|${p+1}|Type:Chroma Manual
- Shadow: Position H|r:0:0:32:1:pixel|Position of a shadow under the keyed picture.|${p+1}
- Shadow: Level|r:0:255:255:1:|How dark that shadow is.|${p+1}`};
const MIX=p=>N(0,7,i=>`- Mix Ch.${2*i+1}/${2*i+2}|${i?OF:ON}|Sends this sound to channels ${2*i+1} and ${2*i+2} of the main mix.|${p}`).join('\n');
const LV='r:INF:0:10:.1:dB',DLY='r:0:0:500:1:ms',AIN=['HDMI IN1','HDMI IN2','HDMI IN3','HDMI IN4','SDI IN5','SDI IN6','AUDIO IN'];
const AUD=i=>{const n=AIN[i-1];return `
@ audio.${i}|${n} (Audio)|46|Sound that comes in on ${n}.|${n}
- Delay|${DLY}|Delays the sound, so that it matches the picture. The value in frames is shown too.|46
- Mute|${OF}|Silences this input.|46
- Follow|${i<7?OF:d('Off,HDMI/RGB IN1,HDMI IN2,HDMI IN3,HDMI IN4,SDI IN5,SDI IN6','Off')}|${i<7?'Audio follow: the sound is muted when another channel is on the final output.':'Audio follow: AUDIO IN is only heard while the picture you choose here is on the final output.'}|46
- Level|${LV}|Volume of this input in the main mix.|46
- Aux Send|${LV}|Volume of this input in the AUX mix.|46
${i==5||i==6?`- Mix Ch.1-16|${ON}|Sends the 16 channels of this input to the main mix.|46`:MIX(46)}`};
const O16='Ch.1/2*,'+J(1,7,i=>`Ch.${2*i+1}/${2*i+2}`)+',AUX',JOBS='None*,Follow SW,Mute Group,Output Capture,Status Bar SW,STILL1 Image Select,STILL2 Image Select,HDMI OUT1 PGM/AUX Sel,HDMI OUT2 PGM/AUX Sel,HDMI OUT3 PGM/AUX Sel';
const SAFE=[['Video Input',1],['Transition',0],['Composition',0],['DSK',0],['Cross-point',1],['Audio Input',1],['Audio Output',1]];
const cam=(n,v,w,p,q)=>`- ${n}|${v}|${w}|${p}|Protocol:${q=='c'?'Canon':q=='o'?'JVC,Panasonic,VISCA over IP,PTZOptics,Avonic':'JVC,Panasonic,Canon,VISCA over IP,PTZOptics,Avonic'}`;
const src=`
@ signal|Signal Status|34|Shows what comes in and goes out. Nothing can be changed here.
${L(1,8,i=>`- Input Ch.${i}|>signal.${i}|Shows the resolution, No Signal (Ch.7 and 8: No Image) or the shared channel. Push VALUE for the details.|34`)}
- Output|>signal.out|Shows the output resolution. Push VALUE for the details.|34
${L(1,8,i=>`
@ signal.${i}|Input Ch.${i}|34|What comes in on channel ${i}. A value blinks when the signal is not supported.|Ch.${i}
- Source|INFO:${i==1?'HDMI IN1':i==8?'PG':FROM[i-1]}|The source on this channel.|34
${[['Resolution','Format of the incoming picture, or No Signal.'],['Frame Rate','Frame rate of the incoming picture.'],['HDCP','Copy protection of the source: 1.x, 2.2 or None.'],['Color Gamut','Colour coding of the source.'],['Dynamic Range','SDR, HDR PQ or HDR HLG.'],['Scaling','Size in pixels of the part that is taken out of the picture with ROI.']].map(([n,w])=>`- ${n}|INFO:|${w}|34`).join('\n')}`)}

@ signal.out|Output|35|What goes out of the switcher.
${[['Format','Output format.'],['Frame Rate','Output frame rate.'],['HDCP','Whether copy protection is on.'],['Color Gamut','Colour coding of the output.'],['Dynamic Range','SDR, HDR PQ or HDR HLG.']].map(([n,w])=>`- ${n}|INFO:|${w}|35`).join('\n')}
${['HDMI1','HDMI2','HDMI3','SDI'].map(n=>`- ${n}: BUS|INFO:|Picture on this output${n=='SDI'?'. Disabled is shown when HDCP is on or the resolution is a PC format':''}.|35
- ${n}: Down Convert|INFO:|Down conversion on this output.|35`).join('\n')}

@ input|Input|36|Sets up the sources: which source is on which channel, scaling and colours.
- Assign/Scaling|>input.assign|Which source each channel uses, and its scaling.|36
${FROM.map((n,i)=>`- ${n}|>input.${i+1}|Settings of this source.|38`).join('\n')}

@ input.assign|Assign/Scaling (Input)|36|Which source each channel uses. Several channels can share one source and each show another part of it.
${L(1,8,i=>`- Ch.${i} Source|${FROM[i-1]}*,${SH(i)}|Source of channel ${i}. Shared Ch. uses the source of another channel.|36
- Ch.${i} Scaler|>input.scaler${i}|Size and position of the picture on channel ${i}.|36`)}
${L(1,8,SCL)}
${L(1,8,INP)}

@ output|Output|40|Which picture each output carries, and in which form.
${L(1,3,i=>`- HDMI OUT${i}|>output.${i}|Settings of HDMI OUT ${i}.|40`)}
- SDI OUT|>output.sdi|Settings of SDI OUT.|40
${L(1,3,i=>`
@ output.${i}|HDMI OUT${i} (Output)|40|Settings of HDMI OUT ${i}.|HDMI OUT${i}
- Signal Bus|${d('PGM,PVW,AUX',['PGM','PVW','AUX'][i-1])}|Picture on this output: the final output (PGM), the preview (PVW) or AUX.|40
- Down Convert|Disabled*,FHD,YCC420|FHD makes a full HD picture out of 4K (only with 2160p(UHD) or 3840x2160). YCC420 lowers the colour detail (only with 4K formats).|40
- Signal Type|HDMI*,DVI-D|Type of signal. Can be changed when the output format is 1920x1080.|40
- Color Gamut|Rec.709,Rec.2020,RGB Full,RGB Limited|Colour coding. The RGB choices are for PC formats, the Rec. choices for video formats.|40`)}

@ output.sdi|SDI OUT|40|Settings of SDI OUT.
- Signal Bus|INFO:PGM|Always the final output with a video format. With a PC format this output is disabled.|40
- Down Convert|${DIS}|Makes full HD out of 4K. Only with the format 2160p(UHD).|40
- 3G-SDI Mapping|Level A*,Level B|Structure of the 3G-SDI signal. For 1080p, or for 2160p(UHD) with Down Convert on.|40
- Video Payload ID|SMPTE SDR,SMPTE SDR/HDR*|Whether the signal also says that it is HDR.|40

@ trans|Transition|41|The effect used to change from one picture to the next.
- Time|r:0:1:4:.1:s|How long the change takes with the AUTO button.|41
- Pattern|Wipe1*,Wipe2,Wipe3,Mix|The effect. The WIPE PATTERN and MIX buttons do the same.|41
${L(1,3,i=>`- Wipe Preset ${i}|>trans.w${i}|Settings of the WIPE PATTERN ${i} button.|41`)}
- Mix|FAM,NAM,MIX*|Which kind of mix the MIX button uses. The manual does not explain the difference.|41
${L(1,3,i=>`
@ trans.w${i}|Wipe Preset ${i} (Transition)|41|Settings of the WIPE PATTERN ${i} button.|Wipe Preset ${i}
- Pattern|${d('Horizontal,Vertical,Horizontal Open,Vertical Open,Upper Left,Upper Right,Lower Left,Lower Right,Box',['Horizontal','Vertical','Box'][i-1])}|Shape of the wipe.|41
- Direction|Normal*,Reverse,N/R|Direction of the wipe.|41
- Curve|Linear*,Slow In,Cosine,Slow Out|How the speed changes during the wipe.|41
- Position H|r:-100:0:100:.1:+%|Where the wipe starts, sideways. Not for Horizontal, Vertical and Vertical Open.|41
- Position V|r:-100:0:100:.1:+%|Where the wipe starts, up or down. Not for Horizontal, Vertical and Horizontal Open.|41
- Aspect ratio|1:1,4:3,3:2,16:9*|Shape of the opening. Not for the horizontal and vertical wipes.|41
- Correction H|r:-100:0:100:.1:+%|Fine-tunes the start position sideways. Not for Horizontal, Vertical and Vertical Open.|41
- Correction V|r:-100:0:100:.1:+%|Fine-tunes the start position up or down. Not for Horizontal, Vertical and Horizontal Open.|41
- Border: Width|r:0:0:10:1:pixel|Width of the line between the pictures.|41
- Border: Color H|r:0:0:359:1:deg.|Hue of that line.|41
- Border: Color S|r:0:0:100:1:%|Saturation of that line.|41
- Border: Color V|r:0:50:100:1:%|Brightness value of that line.|41`)}
${LAYER('comp',1,42,'XPT3','Key1')}
${LAYER('dsk',2,44,'XPT8','DSK')}

@ audio|Audio|46|Everything about sound: inputs, outputs, delay and mute.
${AIN.map((n,i)=>`- Input: ${n}|>audio.${i+1}|Sound that comes in on ${n}.|46`).join('\n')}
- Input: Test Tone|>audio.tone|A test tone.|47
- Output: Level/Delay|>audio.out|Volume and delay of the outputs.|47
- Output: Source|>audio.src|Which sound each output carries.|47
${L(1,7,AUD)}

@ audio.tone|Test Tone|47|A tone to check the sound connections.
- Test Tone|Off*,L:1k+R:2k,L:1k+R:1k|Tone on the left and right channel.|47
- Level|r:INF:-20:10:.1:dB|Volume of the tone in the main mix.|47
- Aux Send|r:INF:-20:10:.1:dB|Volume of the tone in the AUX mix.|47
${MIX(47)}

@ audio.out|Level/Delay|47|Volume and delay of the outputs.
- Main: Delay|${DLY}|Delays the main mix. The value in frames is shown too.|47
- Main: Level|${LV}|Volume of the main mix.|47
- Aux: Delay|${DLY}|Delays the AUX mix.|47
- Aux: Level|${LV}|Volume of the AUX mix.|47
- AUDIO OUT: Level|${LV}|Volume of the AUDIO OUT sockets.|47
- PHONES: Level|${LV}|Volume of the headphones.|47
- OUTPUT Knob Assign|Main*,AUDIO OUT,PHONES|What the OUTPUT knob controls.|47

@ audio.src|Output Source (Audio)|47|Which sound each output carries.
- SDI OUT|Ch.1-16*,AUX|Sound in the SDI output.|47
${['HDMI OUT1','HDMI OUT2','HDMI OUT3','MULTI-VIEW','AUDIO OUT/PHONES'].map(n=>`- ${n}|${O16}|Sound on ${n}.|47`).join('\n')}

@ user|USER|48|Gives the two USER buttons a job.
${L(1,2,i=>`- USER${i}: Assign|${JOBS}|Job of the USER ${i} button: audio follow, mute a group, capture a still, show the status bar, choose another still, or switch an HDMI output between PGM and AUX.|48
- USER${i}: LED Color|${d('Red,Green,Blue,Cyan,Magenta,Yellow',i==1?'Red':'Green')}|Colour of the button when it is lit.|48
- USER${i}: Mute Group Setup|>user.${i}|Which inputs belong to the mute group of this button.|48`)}
${L(1,2,i=>`
@ user.${i}|Mute Group Setup|48|Inputs that the USER ${i} button mutes together when its job is Mute Group.|USER${i}
${AIN.map(n=>`- ${n}|${OF}|Puts ${n} in the mute group.|48`).join('\n')}`)}

@ still|Still Image/Capture|48|Loads, deletes and captures still pictures. There are eight still memories. They are empty again after the power has been off.
- Still Image Load|>still.load|Loads a BMP or PNG from the USB flash drive.|48
- Still Image Delete|>still.del|Deletes a still picture from the switcher.|48
- Still Image Information|INFO:|Shows information about the still pictures.|48
- Output Capture|>still.cap|Takes a still from the output.|48
- Output Capture Save As|>still.save|Saves a captured still on the USB flash drive.|48

@ still.load|Still Image Load|22|Loads a still picture from the USB flash drive.
- Still Image Memory|1,2,3,4,5,6,7,8|Where to put the picture. A star marks a memory that is in use.|22
- File Name|INFO:--|Push VALUE to choose a file from the list on the flash drive.|22
- Load|EXEC|Loads the file. The switcher asks if you are sure.|22

@ still.del|Still Image Delete|22|Deletes a still picture from the switcher.
- Still Image Memory|1,2,3,4,5,6,7,8|Which picture to delete.|22
- Delete|EXEC|Deletes it.|22

@ still.cap|Output Capture|49|Takes a still from the output.
- Still Image Memory|1*,2,3,4,5,6,7,8|Where to put the still. A star marks a memory that is in use.|49
- Source Bus|PGM*,PVW|Take the final output or the preview.|49
- Execute|EXEC|Takes the still. The switcher asks if you are sure.|49

@ still.save|Captured Image Save As|21|Saves a captured still on the USB flash drive. It is loaded again by itself at the next start, when the drive is connected.
- Still Image Memory|1,2,3,4,5,6,7,8|Which still to save. Only memories with a captured still can be chosen.|21
- File Name|TXT:Captured.tif|Name of the file.|21
- Save|EXEC|Saves it. The switcher asks if you are sure.|21

@ usb|USB Memory|49|Saves all settings on a USB flash drive, or loads them back.
- Parameter Load|>usb.load|Loads a settings file. This replaces the present settings.|49
- Parameter Save|>usb.save|Saves over an existing file.|49
- Parameter Save As|>usb.saveas|Saves as a new file.|49
- Parameter Delete|>usb.del|Deletes a settings file from the drive.|49
- Format|EXEC|Prepares a new flash drive. This erases everything on it.|49

@ usb.load|Parameter Load|30|Loads the settings of the switcher from a file.
- File|INFO:|Choose the file here.|30
- Include Still Image|INFO:|Set this to Enabled to load the stills of the settings file too.|30
- Load|EXEC|Loads the file. The switcher asks if you are sure.|30

@ usb.save|Parameter Save|30|Saves over an existing file.
- File|INFO:|Choose the file here.|30
- Save|EXEC|Saves over it. The switcher asks if you are sure.|30

@ usb.saveas|Parameter Save As|30|Saves all settings in a new file. Still pictures are not included.
- File Name|TXT:V-600UHD.prm|Name of the file.|30
- Save|EXEC|Saves it. The switcher asks if you are sure.|30

@ usb.del|Parameter Delete|30|Deletes a settings file.
- File|INFO:|Choose the file here.|30
- Delete|EXEC|Deletes it. The switcher asks if you are sure.|30

@ mem|Memory|49|How the 64 memories work: 8 banks with 8 memories each.
- Protect|${OF}|Protects the memories, so nothing can be saved over them.|49
- Auto Memory|${ON}|Keeps your present settings by itself, so they come back at the next start.|49
- Start Up|Last Memory*,${N(1,8,b=>J(1,8,n=>`MEMORY ${b}-${n}`)).join(',')}|Which settings are loaded at the start.|49
- Recall Safe|>mem.safe|Keeps chosen settings as they are when you recall a memory.|49
- Delete|>mem.del|Deletes a memory.|49

@ mem.safe|Recall Safe|49|Keeps chosen settings as they are when you recall a memory.
- Recall Safe|${DIS}|Turns the choices below on. At start-up everything is always recalled.|49
${SAFE.map(([n,o])=>`- ${n}|${o?ON:OF}|On: ${n.toLowerCase().replace('dsk','DSK')} settings are not recalled. Off: they are.|49`).join('\n')}

@ mem.del|Delete|49|Deletes a memory. The manual does not show or describe this page further.
- Memory|INFO:|Choose the memory here.|49

@ remote|Remote Control|50|RS-232, network, cameras and contact inputs.
- RS-232|${OF}|Lets a device on the RS-232 connector operate the switcher.|50
- RS-232 Baudrate|9600bps,38400bps*|Speed of the RS-232 connection.|50
- LAN Control|>remote.lan|Network settings, password and web page.|50
- Camera Control|>remote.cam|Remote control of up to six cameras.|50
- GPI|>remote.gpi|Jobs of the eight contact inputs.|50

@ remote.lan|LAN Control|50|Network settings. Changes take effect at the next start.
- Configure|DHCP Server*,DHCP Client,Manually|How the network address is set. Server: the switcher gives addresses to the others. Client: it gets one from the network. Manually: you type it.|50
- IP Address|INFO:192.168.2.254|Address of the switcher. You can change it when Configure is Manually.|50
- Subnet Mask|INFO:255.255.255.0|Subnet mask. You can change it when Configure is Manually.|50
- MAC Address|INFO:|Hardware address.|50
- Password|INFO:|Four characters. Needed to connect a computer or tablet to the switcher.|50
- Password Reset|EXEC|Removes the password.|50
- Remote Control URL|INFO:http://192.168.2.254:8080/|Address of the web page with which you can operate the switcher (WebRCS). Only shown with a network connection.|50

@ remote.cam|Camera Control|50|Operates network cameras. The choices depend on the protocol.
- Camera ID|Camera 1*,${J(2,6,i=>'Camera '+i)}|Which of the six cameras to operate.|50
- Protocol|N/A*,JVC,Panasonic,Canon,VISCA over IP,PTZOptics,Avonic|Make or protocol of the camera. With N/A the lines below are hidden.|50
${cam('IP Address','INFO:192.168.2.101','Network address of the camera. Cameras 1 to 6 start at 192.168.2.101 to 106.',50)}
- Login Name|INFO:|Log-in name for the camera. For JVC and Canon.|50|Protocol:JVC,Canon
- Password|INFO:|Password for the camera. For JVC and Canon.|50|Protocol:JVC,Canon
${cam('Camera Preset: All Cameras Recall',OF,'On: all cameras recall a preset together. Off: only the chosen camera.',51,'o')}
${cam('Camera Preset: Recall','INFO:','Choose preset 1 to 8 and recall it.',51,'o')}
${cam('Camera Preset: Store','INFO:','Choose preset 1 to 8 and store the present position in it. The camera keeps the presets.',51,'o')}
${cam('SD Card Slot','A*,B','Which card slot of the camera to use.',51,'c')}
${cam('REC Status','INFO:','Shows if the camera is recording.',51,'c')}
${cam('Remaining Time','INFO:','Recording time left.',51,'c')}
${cam('Automatic ROI',DIS,'Takes the face position from the camera, for automatic framing.',51,'c')}
${cam('Input Ch','Ch.1*,'+J(2,8,i=>'Ch.'+i),'Channel on which this camera comes in. The camera’s tally light follows it. Cameras 1 to 6 start on channel 1 to 6.',51)}
${cam('SCALING SIZE Knob Assign','Zoom*,Focus','What the SIZE knob controls on the camera.',51)}
${cam('Pan','Left*,Right','Turns the camera sideways while you hold VALUE.',51,'o')}
${cam('Tilt','Down*,Up','Tilts the camera while you hold VALUE.',51,'o')}
${cam('Pan/Tilt Speed','r:1:12:24:1:','Speed of the movement.',51,'o')}
${cam('Zoom','Wide (Fast)*,Wide (Slow),Tele (Slow),Tele (Fast)','Zooms while you hold VALUE.',51,'o')}
${cam('Zoom Reset','EXEC','Puts the zoom back.',51,'o')}
${cam('Zoom (Canon)','Wide*,Tele','Zooms while you hold VALUE.',51,'c')}
${cam('Zoom Position','r:1:1:6:1:','Zoom in six steps, from wide (1) to tele (6).',51,'c')}
${cam('Focus','Far*,Near','Moves the focus while you hold VALUE.',51)}
${cam('Focus Auto',OF,'The camera focuses by itself.',51)}
${cam('Focus Guide',OF,'Shows a focus guide.',52,'c')}
${cam('Exposure','Auto*,Manual','Exposure mode.',51,'o')}
${cam('Exposure (Canon)','Auto*,Tv,Av,Manual','Exposure mode.',52,'c')}
${[['ND','ND filter.'],['IRIS','Aperture.'],['Shutter','Shutter speed.'],['Gain','Gain of the camera.'],['AE Shift','Exposure compensation.']].map(([n,w])=>cam(n,'INFO:',w+' The values depend on the camera.',52,'c')).join('\n')}
${cam('White Balance','Auto*,Daylight,Tungsten,Color Temperature,Set 1,Set 2','White balance of the camera.',52,'c')}
- White Balance: Temperature|r:2000:5600:15000:100:K|Colour temperature.|52|White Balance:Color Temperature
- Set White Balance|EXEC|Reads white from what the camera sees now, and keeps it.|52|White Balance:Set 1,Set 2

@ remote.gpi|GPI|52|Jobs of the eight contact inputs on the TALLY/GPI connector. A contact works when it closes.
${L(1,8,i=>`- GPI${i}|None*,${J(1,8,n=>'PGM XPT'+n)},${J(1,8,n=>'PST XPT'+n)},${J(1,8,n=>'Memory Load1-'+n)},${J(1,8,n=>'DSK SRC Sel'+n)}|Job of contact ${i}: choose the output or preset picture, recall a memory of bank 1, or choose the DSK source.|52`)}

@ system|System|53|Output format, clock, multi-view, panel lock and other general settings.
- Processing|>system.proc|Output format, size, crop and colours of the output.|53
- Frame Rate|${NAT.split(',').map(x=>x+'Hz'+(x=='59.94'?'*':'')).join(',')}|Frame rate of the output.|53
- HDCP|${OF}|On: copy-protected video can come in, and the output is protected too. SDI OUT then carries no picture.|53
- Reference: Source|Internal*,SDI IN5|Clock that the switcher follows: its own, or the signal on SDI IN 5.|53
- Reference: Clock Adjust|r:-4096:0:4096:1:+|Shifts the timing sideways, when following SDI IN 5.|53
- Reference: Line Adjust|r:-2160:0:2160:1:+|Shifts the timing up or down, when following SDI IN 5.|53
- Cross-point Assign|>system.xpt|Which channel each cross-point button shows.|53
- Output Fade|>system.fade|What the OUTPUT FADE button does.|53
- Multi-view|>system.mv|Layout and labels of the multi-view monitor.|53
- Aux/Composition|Composition*,Aux|What the AUX/COMPOSITION button and the row above PGM control. With Aux, layer COMPOSITION cannot be used.|53
- Menu: Background|r:0:4:7:1:|How see-through the menu background is.|53
- Menu: Position|Left*,Right|Side of the screen on which the menu appears.|53
- Fader Calibration|INFO:|Adjusts the video fader. Use it when the picture does not switch completely.|53
- RGB IN1 Calibration|INFO:|Adjusts the colour levels of RGB IN 1. Feed it white and run Auto, or set red, green and blue by hand.|53
- Panel Lock|>system.lock|Chooses which buttons and knobs are locked.|53
- LED Dimmer|r:0:7:7:1:|Brightness of the lights on the panel.|53
- Factory Reset|EXEC|Puts everything back. Settings, memories and stills are lost. The switcher asks if you are sure.|53
- Version|INFO:|Version of the system program.|53

@ system.proc|Processing (System)|54|Format, size and colours of the output.
- Format|1080p,2160p(UHD)*,2160p(DCI),1920x1080,3840x2160,4096x2160|Output format.|54
- Scaling: Zoom|r:10:100:1000:1:%|Size of the output picture.|54
- Scaling: Correction H|r:-4000:0:4000:1:+|Width of the output picture.|54
- Scaling: Correction V|r:-4000:0:4000:1:+|Height of the output picture.|54
- Scaling: Position H|r:-4096:0:4096:1:+|Moves the output picture sideways.|54
- Scaling: Position V|r:-2160:0:2160:1:+|Moves the output picture up or down.|54
- Cropping: Orientation|Upper Left*,Upper Right,Lower Left,Lower Right,Center|From which side the picture is cropped.|54
- Cropping: Type|Full*,4:3,5:4,16:9,Manual|Shape to which the picture is cropped.|54
- Cropping: Manual Width|r:0:512:4096:1:|Your own width. Works when Type is Manual.|54
- Cropping: Manual Height|r:0:512:2160:1:|Your own height. Works when Type is Manual.|54
${color(54)}
- Color Gamut|Rec.709*,Rec.2020|Colour space of the output. For video formats only.|54
- Dynamic Range|SDR*,HDR PQ,HDR HLG|Normal or high dynamic range on the output. For video formats only.|54

@ system.xpt|Cross-point Assign (System)|54|Which channel each cross-point button shows.
${L(1,8,i=>`- XPT${i}|${d(J(1,8,n=>'Ch.'+n)+',Blank,None','Ch.'+i)}|Channel on button ${i}. Blank gives a black picture. None turns the button off.|54`)}

@ system.fade|Output Fade (System)|55|What the OUTPUT FADE button does.
- Mode|Fade to Background*,Output Freeze|Fade the output to one colour, or freeze it.|55
- Time|r:0:0.5:10:.1:s|How long the fade takes.|55|Mode:Fade to Background
- Curve|Linear*,Slow In,Cosine,Slow Out|How the speed changes during the fade.|55|Mode:Fade to Background
- Color: Red|r:0:16:255:1:|Red in the background colour.|55|Mode:Fade to Background
- Color: Green|r:0:16:255:1:|Green in the background colour.|55|Mode:Fade to Background
- Color: Blue|r:0:16:255:1:|Blue in the background colour.|55|Mode:Fade to Background

@ system.mv|Multi-view (System)|55|Layout and labels of the multi-view monitor.
- Layout PGM|Upper Left,Upper Right*,Lower Left,Lower Right|Corner in which the final output is shown.|55
${[['PGM','PGM'],['PVW','PVW'],...N(1,8,i=>['XPT'+i,'CH.'+i])].map(([a,b])=>`- Label ${a}|TXT:${b}|Name shown under this picture.|55`).join('\n')}
- Label|${ON}|Shows or hides the names.|55
- Label Background|r:0:5:7:1:|How see-through the background of the names is.|55
- Label Position|Lower*,Upper|Names at the bottom or at the top.|55
- Label Font|Small,Large*|Size of the names.|55
- Status Bar|${OF}|Shows extra information in each picture, such as the format.|55
- Status Bar Position|Lower,Upper*|Status bar at the bottom or at the top.|55
- ROI Border|Shared Ch,All On*,Off|Draws a frame around the part of the picture that ROI takes out.|55
- ROI Border Color|White*,Red,Green,Blue,Cyan,Magenta,Yellow,Black|Colour of that frame.|55

@ system.lock|Panel Lock|55|Chooses what is locked. The lock itself goes on and off by holding EXIT and MENU for 3 seconds.
- All|${OF}|All buttons and knobs.|55
${[['CUT Switch','The CUT button.'],['AUTO Switch','The AUTO button.'],['COMPOSITION Switch','The large COMPOSITION button.'],['DSK Switch','The large DSK button.'],['OUTPUT FADE Switch','The OUTPUT FADE button.'],['MENU Switch','The MENU button.'],['Video Fader','The fader.'],...N(1,8,i=>[`PGM Switch ${i}`,`Button ${i} of the PGM row.`]),...N(1,8,i=>[`PST Switch ${i}`,`Button ${i} of the PST row.`]),['MODE Block','Both MODE buttons.']].map(([n,w])=>`- ${n}|${OF}|${w}|55`).join('\n')}
${[...N(1,8,i=>[`AUX Switch ${i}`,`Button ${i} above the PGM row, when it chooses AUX.`]),['COMPOSITION source','The row above PGM, when it chooses COMPOSITION.'],['DSK source','The row above PGM, when it chooses DSK.'],['Camera ID Switch','The row above PGM, when it chooses a camera.'],['Camera Preset Switch','The row above PGM, when it chooses a camera preset.'],['WIPE PATTERN Block','The WIPE PATTERN and MIX buttons.'],['PinP/ROI SCALING Block','The stick, the SIZE knob and both PinP buttons beside it.'],['COMPOSITION Block','The buttons and knobs of the COMPOSITION block.'],['DSK Block','The buttons and knobs of the DSK block.'],['MEMORY Block','The MEMORY buttons.'],['USER1 Switch','The USER 1 button.'],['USER2 Switch','The USER 2 button.'],['AUDIO Block','The INPUT and OUTPUT knobs.']].map(([n,w])=>`- ${n}|${OF}|${w}|56`).join('\n')}`;
const pages={};let c;
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],at:f[4]||'',items:[]};continue}
 const o={n:f[0],what:f[2],p:+f[3]},r=f[1];if(!r||!(o.p>20&&o.p<57)||!o.what||f.length>5)throw Error('menu line '+l);
 if(f[4]){const i=f[4].lastIndexOf(':');o.when=[f[4].slice(0,i),f[4].slice(i+1).split(',')]}
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5)}else if(r.startsWith('TXT:')){o.t='text';o.v=r.slice(4)}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',inf:q[1]=='INF',min:q[1]=='INF'?-80.1:+q[1],def:+q[2],max:+q[3],step:+q[4],u:q.slice(5).join(':')})}
 else{const a=r.split(',').reduce((s,x)=>{s.push(x);return s},[]),i=a.findIndex(x=>x.endsWith('*'));o.t='opt';o.o=a.map(x=>x.replace(/\*$/,''));o.def=i<0?null:o.o[i]}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items){if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);if(o.when&&!q.items.some(x=>x.n==o.when[0]&&o.when[1].every(v=>x.o.includes(v))))throw Error('when '+q.id+' '+o.n)}
const cats=['signal','input','output','trans','comp','dsk','audio','user','still','usb','mem','remote','system'];
/* RATE of a range value the way the pictures write it: 100%, 1.0s, 0dB, 0ms(0.0f) */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=o.min)return '-INFdB';const s=o.u[0]=='+'&&v>0?'+':'',t=o.step<1&&!(o.u=='dB'&&v%1==0)?v.toFixed(1):String(v);return s+t+o.u.replace('+','')};
window.V600MENU={pages,cats,fmt,opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+(o.def!=null?'. Default: '+o.def:'. The manual prints no default')+'.':o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}. Default: ${fmt(o,o.def)}.`:o.t=='exec'?'Press VALUE to run it':o.t=='text'?`Default: ${o.v}`:''};
}
