/* JVC GY-HM790, GY-HM750 and GY-HM700 menu tree. Used by device.js (reference list) and menu.html (working menu).
   Texts from JVC's instructions: LST1108-001A (GY-HM790, pages 70 to 99), LST1190-001A (GY-HM750), LST0904-001B (GY-HM700).
   I(name, page in the GY-HM790 instructions, what it does, 'A|*B' options (* = factory setting, U model), {w:note, m:models, s:sub-items, d:1 indented line, id:path name when two lines share a name, a:'action'}) */
const N9=['790'],N75=['750'],N7=['700'],N97=['790','750'];
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const rng=(a,b,d,st=1,f=v=>v)=>{const r=[];for(let v=b;v>=a;v-=st)r.push((v===d?'*':'')+f(v));return r.join('|')};
/* Max, n to 1, Normal, -1 to -k, Min */
const lvl=(n,k,a='Max',z='Min')=>[a,...Array.from({length:n},(_,i)=>''+(n-i)),'*Normal',...Array.from({length:k},(_,i)=>'-'+(i+1)),z].join('|');
const T=(n,p,what,x={})=>I(n,p,what,'',{a:'text',...x});
const BS=[1,2,3,4,5].map(n=>'B.Stretch'+n).join('|')+'|'+[1,2,3,4,5].map(n=>'B.Compress'+n).join('|');
const USERB=(n,d,m,f)=>I('USER'+n,79,'What the USER'+n+' button does in Camera mode.',f.split('|').map(v=>(v==d?'*':'')+v).join('|'),{m});
const U9='None|Bars|Load File|Clip Review|'+BS,U7='None|Preset Temp.|Bars|Load File|Clip Review|'+BS;
const GAINS=d=>['ALC','18dB','15dB','12dB','9dB','6dB','3dB','0dB'].map(v=>(v==d?'*':'')+v).join('|');
const pct5=(hi,lo,d,over)=>(over?(d=='Over'?'*Over|':'Over|'):'')+rng(lo,hi,d,5,v=>v+'%');
const TZ=(()=>{const r=[];for(let q=28;q>=-24;q--){const a=Math.abs(q),t=q?'UTC'+(q>0?'+':'-')+String(a>>1).padStart(2,'0')+(a%2?':30':':00'):'UTC';r.push((q==-10?'*':'')+t)}return r.join('|')})();
const CT=(d,l='7500K|6500K|5600K|5200K|4800K|4200K|3400K|3200K|2800K')=>l.split('|').map(v=>(v==d?'*':'')+v).join('|');
const col=(n,p,a,b)=>I(n+' Level',p,`Makes colours between ${a} more or less ${b}.`,lvl(19,19));
const STD='Not while Color Matrix is Off. Standard, Cinema Vivid and Cinema Subdued each keep their own values.';

const MENU=[
I('Record Set...',74,'Picture and sound settings for recording.','',{w:'Not while you record or in Media mode.',s:[
 I('Record Format...',75,'File type, picture size and frame rate. Choose [Set] at the bottom to use the new format.','',{s:[
  I('System Definition',75,'Records in HD (High Definition) or SD (Standard Definition).','*HD (MPEG2)|SD (DV)',{m:N97}),
  I('File Format',75,'Type of file on the card. In SD the choice is QuickTime or AVI.','*QuickTime|MP4',{m:N97}),
  I('File Format',75,'Type of file on the card.','*QuickTime|MP4',{m:N7,w:'MP4 needs the KA-MR100G memory recorder, sold separately.'}),
  I('Camera Resolution',75,'Picture size.','*1920x1080|1440x1080|1280x720',{w:'In SD it is fixed at 720 x 480 (U model) or 720 x 576 (E model).',m:N97}),
  I('Camera Resolution',75,'Picture size.','*1920x1080|1440x1080|1280x720',{m:N7}),
  I('Frame & Bit Rate',75,'Frame rate and bit rate. HQ is 35 Mbps (variable). SP is 25 or 19 Mbps (constant).','*60i (HQ)|30p (HQ)|50i (HQ)|25p (HQ)|24p (HQ)',{w:'The choices change with the file format and the resolution.'}),
  I('Aspect Ratio',75,'Shape of the picture in SD.','*16:9|4:3',{m:N97,w:'Fixed at 16:9 in HD.'})]}),
 I('Rec Mode...',76,'How the camera records.','',{s:[
  I('Rec Mode',76,'Normal records from when you press REC. Pre Rec starts some seconds earlier. Clip Continuous puts several takes in one clip. Variable Frame gives slow or fast motion.','*Normal|Pre Rec|Clip Continuous|Variable Frame',{w:'Variable Frame needs 1280x720 with 30p (HQ), 25p (HQ) or 24p (HQ).'}),
  I('Frame Rate',76,'Frames per second while you record with Variable Frame. A higher number plays back slower.','60|48|40|*30|24|20|15|12|10',{w:'Only with Variable Frame.'}),
  I('Pre Rec Time',76,'How many seconds before you press REC are recorded too, with Pre Rec.','*5sec|10sec|20sec',{m:N97}),
  I('Slot Mode',76,'Series uses the two cards one after the other. Dual records the same on both cards at once.','*Series|Dual',{m:N75})]}),
 I('Clip Set...',76,'Names and numbers of the clips.','',{s:[
  T('Clip Name Prefix',76,'The first four characters of the clip name. From the factory they are the last three digits of the serial number and a G. You type them on a keyboard on the screen: capital letters, digits, _ and -.'),
  I('Reset Clip Number',76,'Starts the clip numbers at 0001 again. If the card has other clips, it uses the lowest free number.','',{a:'ask',ask:['Reset','Cancel']})]}),
 I('Audio Set...',77,'Sound settings for recording.','',{s:[
  I('Input1 Mic Ref.',77,'Reference level for a microphone on INPUT1.','-50dB|*-60dB',{w:'Counts only with the INPUT1 switch at MIC or MIC+48V.'}),
  I('Input2 Mic Ref.',77,'Reference level for a microphone on INPUT2.','-50dB|*-60dB',{w:'Counts only with the INPUT2 switch at MIC or MIC+48V.'}),
  I('Mic Wind Cut',77,'Takes away low sound, such as wind noise.','Both|Input2|Input1|*Off',{w:'Works with the input switch at MIC or MIC+48V.'}),
  I('Audio Ref. Level',77,'Reference level of the sound on the card, for both channels.','-12dB|*-20dB'),
  I('Audio Limiter',77,'Holds back sound that is too loud when you set the level by hand.','*On|Off'),
  I('Test Tone',77,'Sends out a 1 kHz tone with the colour bars.','On|*Off')]})]}),
I('Camera Function...',78,'How the camera behaves while you shoot. Available in Camera mode only.','',{s:[
 I('Bars',78,'Puts colour bars on the outputs.','On|*Off',{w:'With the FULL AUTO switch on it follows Bars under FULL AUTO.'}),
 I('Shutter',78,'EEI is automatic. Variable moves in fine steps, for filming a computer screen. Step uses fixed speeds.','EEI|Variable|*Step'),
 I('AE LEVEL',78,'Makes automatic exposure brighter or darker.','+3|+2|+1|*Normal|-1|-2|-3'),
 I('AE Speed',78,'How fast automatic exposure reacts.','*Fast|Middle|Slow'),
 I('ALC Limit',78,'The highest gain that automatic gain (ALC) may use.','*18dB|12dB|6dB'),
 I('Auto Iris Limit (OPEN)',78,'How far automatic iris may open.','F5.6|F4|F2.8|F2|*F1.6|F1.4'),
 I('Auto Iris Limit (CLOSE)',78,'How far automatic iris may close.','F16|*F11|F8|F5.6'),
 I('EEI Limit',78,'How far the automatic shutter may go.','4F-stop|*3F-stop|2F-stop'),
 I('Smooth Trans',78,'Softens the jump when you move the GAIN or WHT.BAL switch.','Fast|Middle|Slow|*Off',{w:'Does not work with FULL AUTO on, or when a gain position is at ALC.'}),
 I('Switch Set...',79,'What the buttons and switches do.','',{s:[
  I('FAW',79,'Which position of the WHT.BAL switch gives full-time automatic white balance.','*None|PRESET|A|B',{w:'With FULL AUTO on, the white balance is always automatic, unless the FULL AUTO menu says otherwise.'}),
  I('GAIN L',79,'Gain for position L of the GAIN switch.',GAINS('0dB')),
  I('GAIN M',79,'Gain for position M of the GAIN switch.',GAINS('9dB')),
  I('GAIN H',79,'Gain for position H of the GAIN switch.',GAINS('18dB')),
  USERB(1,'Bars',N97,U9),USERB(2,'B.Stretch3',N97,U9),USERB(3,'Load File',N97,U9),
  USERB(1,'Bars',N7,U7),USERB(2,'B.Compress3',N7,U7),USERB(3,'Load File',N7,U7),
  I('LENS RET',79,'What the RET button on the lens does.','*Clip Review|OK Mark|Focus Assist|Return',{m:N9}),
  I('LENS RET',79,'What the RET button on the lens does.','*Clip Review|OK Mark|Focus Assist|Return',{m:N75,w:'Return works only with the VF-HP790G studio viewfinder, sold separately, with its SDI RETURN function on.'}),
  I('LENS RET',79,'What the RET button on the lens does.','*Clip Review|OK Mark|Focus Assist',{m:N7}),
  I('Clip Review',79,'How much of the last clip you see: about 5 seconds from the end or from the start, or the whole clip.','*Last 5 sec|Top 5 sec|CLIP',{w:'Only when a button has the job Clip Review.'}),
  I('SKIN A./SPOT M.',80,'Job of the SKIN AREA/SPOT METER switch on the front.','*Skin Area|Spot Meter',{w:'With Skin Area, flipping the switch also turns Skin Detect on.'}),
  I('SPOT METER',80,'Which spot the spot meter measures: the brightest and darkest, only one of them, or a spot of your own.','*Max&Min|Min|Max|Manual',{w:'Only with Spot Meter picked in the line above.'}),
  I('AE LEVEL',80,'What left and right on the cross-shaped button do. AE LEVEL/VFR sets the frame rate during Variable Frame.','AE LEVEL/VFR|*AE LEVEL|Disable')]}),
 I('FULL AUTO...',81,'What goes automatic when the FULL AUTO switch is on.','',{s:[
  I('Gain',81,'SW Set keeps the GAIN switch working.','SW Set|*ALC'),
  I('Iris Control',81,'Off leaves the iris as it is.','Off|*Auto'),
  I('Shutter',81,'SW Set keeps your own shutter setting.','SW Set|*EEI'),
  I('White Balance',81,'SW Set keeps the WHT.BAL switch working.','SW Set|*FAW'),
  I('Bars',81,'Menu Set lets you show colour bars with FULL AUTO on. Off always hides them.','Menu Set|*Off'),
  I('Audio',81,'SW Set keeps the AUDIO SELECT switches working.','SW Set|*Auto')]})]}),
I('Camera Process...',82,'The look of the picture.','',{w:'Not in Media mode.',s:[
 I('Detail',82,'Sharpness of outlines.',lvl(9,9)+'|Off'),
 I('Adjust...',84,'Finer settings for the sharpness.','',{d:1,id:'Detail Adjust',w:'Not while Detail is Off.',s:[
  I('V/H Balance',84,'Sharpens more along horizontal (H) or vertical (V) detail.',lvl(4,4,'H-Max','H-Min')),
  I('H Frequency',84,'Which horizontal detail is sharpened. High is for fine patterns, Low for large ones.','High|*Middle|Low'),
  I('V Frequency',84,'Which vertical detail is sharpened.','*High|Low',{w:'Only at 1280x720.'}),
  I('Skin Detect',84,'Softens the detail in skin tones.','On|*Off'),
  I('Level',84,'How much it softens. -3 is the most.','-3|*-2|-1',{d:1,w:'Only with Skin Detect on.'}),
  I('Skin Color Adjust...',84,'Tells the camera which colour is skin.','',{d:1,s:[
   T('Skin Color Detect',84,'Aim the frame on the screen at skin and press Set. The camera takes over that colour.'),
   I('Skin Color Range',84,'How wide the range of skin tones is.',lvl(9,9,'Wide','Narrow'))]})]}),
 I('Master Black',82,'Raises or lowers the black level.',lvl(9,9)),
 I('Black Toe',82,'Stretch shows more in the dark parts. Compress gives a flat picture more contrast.','Compress|Stretch|*Normal'),
 I('Stretch Level',82,'How strong Stretch is.','Level 5|Level 4|*Level 3|Level 2|Level 1',{d:1,w:'Only when Black Toe is Stretch.'}),
 I('Compress Level',82,'How strong Compress is.','Level 5|Level 4|*Level 3|Level 2|Level 1',{d:1,w:'Only when Black Toe is Compress.'}),
 I('Point Level',82,'Below which brightness Black Toe works.',rng(5,15,10,1,v=>v+'%'),{d:1,w:'Not when Black Toe is Normal.'}),
 I('Knee',82,'Holds back very bright parts so they keep detail.','Manual|*Auto'),
 I('Level',82,'From which brightness the knee works.','*100%|95%|90%|85%|80%|75%|70%',{d:1,id:'Knee Level',w:'Only when Knee is Manual.'}),
 I('Sensitivity',82,'How fast the automatic knee reacts. Use Slow when the light changes a lot.','*Fast|Middle|Slow',{d:1,w:'Only when Knee is Auto.'}),
 I('White Clip',83,'The highest brightness the camera lets through.','100%|*108%'),
 I('Gamma',83,'The tone curve. Film Out is for transfer to film. Cinema looks like cinema film.','Film Out|Cinema|*Standard|Off'),
 I('Master Level',83,'More shows better steps in the dark parts. Less does that for the bright parts.',lvl(4,4),{d:1,id:'Gamma Master Level',w:'Not when Gamma is Off.'}),
 ...['R','G','B'].map(c=>I(c+' Level',83,'The tone curve of '+{R:'red',G:'green',B:'blue'}[c]+' alone.',lvl(4,4),{d:1,id:'Gamma '+c+' Level',w:'Not when Gamma is Off.'})),
 I('White Balance...',85,'Colour temperature settings.','',{s:[
  I('Preset Temp.',85,'Colour temperature with the WHT.BAL switch on PRESET.',CT('3200K'),{m:N97}),
  I('Preset Temp.',85,'Colour temperature with the WHT.BAL switch on PRESET.','5600K|*3200K',{m:N7}),
  I('Alternative Temp.',85,'The second colour temperature for PRESET. The AWB button switches between the two.',CT('5600K'),{m:N97}),
  I('White Paint R',85,'More or less red after an automatic white balance.',lvl(30,31),{w:'Only with the WHT.BAL switch on A or B. A and B each keep their own value.'}),
  I('White Paint B',85,'More or less blue after an automatic white balance.',lvl(30,31),{w:'Only with the WHT.BAL switch on A or B. A and B each keep their own value.'}),
  I('Clear Paint After AWB',85,'On puts White Paint back to Normal after each automatic white balance.','*On|Off'),
  I('Shading Mode',85,'Manual lets you even out colour differences between the top and bottom of the picture.','Manual|*Preset'),
  I('Adjust...',85,'White shading for each colour.','',{d:1,id:'Shading Adjust',w:'Only when Shading Mode is Manual.',s:['R','G','B'].map(c=>I(c+' Level',86,'More '+{R:'red',G:'green',B:'blue'}[c]+' at the top and less at the bottom, or the other way round.',lvl(126,127)))})]}),
 I('Color Matrix',83,'The way colours are shown. Cinema Subdued and Cinema Vivid look like cinema film.','Cinema Subdued|Cinema Vivid|*Standard|Off'),
 I('Adjust...',86,'Colours one by one.','',{d:1,id:'Color Matrix Adjust',w:STD,s:[
  col('Mg&R Mg',86,'magenta and red','magenta'),col('Mg&R R',86,'magenta and red','red'),col('R&Yl R',86,'red and yellow','red'),col('R&Yl Yl',86,'red and yellow','yellow'),
  col('Yl&G Yl',86,'yellow and green','yellow'),col('Yl&G G',86,'yellow and green','green'),
  I('Yl&G Mask Range',86,'Which part of the colours between yellow and green the two lines above change.',['Max',...Array.from({length:19},(_,i)=>(i==9?'*':'')+(19-i)),'Min'].join('|')),
  col('G&Cy G',87,'green and cyan','green'),col('G&Cy Cy',87,'green and cyan','cyan'),col('Cy&B Cy',87,'cyan and blue','cyan'),col('Cy&B B',87,'cyan and blue','blue'),col('B&Mg B',87,'blue and magenta','blue'),col('B&Mg Mg',87,'blue and magenta','magenta'),
  I('R Rotation',87,'Turns red toward yellow and cyan toward blue, or the other way.',lvl(4,4)),
  I('G Rotation',87,'Turns green toward blue and magenta toward red, or the other way.',lvl(4,4)),
  I('B Rotation',87,'Turns blue toward magenta and yellow toward green, or the other way.',lvl(4,4))]}),
 I('Color Gain',83,'Strength of the colours. Off gives black and white.',lvl(9,9)+'|Off'),
 I('DNR',83,'Digital noise reduction.','On|*Off',{w:'With On, moving things can leave a trail.'}),
 I('Reverse Picture',83,'Rotate turns the picture upside down, for lenses that show it that way.','Rotate|*Off'),
 I('Reset Process',83,'Puts all settings of Camera Process back to the factory values.','',{a:'reset',ask:['Reset','Cancel']})]}),
I('TC/UB...',88,'Time code and user\'s bit.','',{w:'Not while you record.',s:[
 I('TCG Source',88,'Internal uses the camera\'s own time code. External takes it from TC IN.','*Internal|External',{m:N9}),
 T('TC Preset',88,'Sets the start of the time code: hours, minutes, seconds and frames.',{w:'Not with the TC GENE. switch on REGEN.'}),
 T('UB Preset',88,'Sets the user\'s bit: eight digits from 0 to 9 and A to F.',{w:'Not with the TC GENE. switch on REGEN.'}),
 I('Drop Frame',88,'Drop keeps the time code equal to real time. Non Drop counts every frame.','Non Drop|*Drop',{w:'Only at 60p, 60i and 30p.'})]}),
I('LCD/VF...',88,'What the monitor and viewfinder show.','',{w:'Not in Media mode.',s:[
 I('Shooting Assist...',89,'Focus help, zebra and outlines.','',{s:[
  I('Focus Assist',89,'Normal colours the parts that are sharp. ACCU-Focus also makes the depth of field smaller for about 10 seconds.','ACCU-Focus|*Normal'),
  I('Color',89,'Colour of the sharp parts.','*Blue|Green|Red',{d:1}),
  I('Level',89,'How much of the picture gets the colour.','High|*Middle|Low',{d:1}),
  I('Zebra',89,'One or two kinds of stripes over bright parts.','2 Patterns|*1 Pattern'),
  I('Top 1',89,'Upper limit of the first zebra.',pct5(100,5,80,1),{d:1}),
  I('Bottom 1',89,'Lower limit of the first zebra.',pct5(100,0,70),{d:1}),
  I('Top 2',89,'Upper limit of the second zebra.',pct5(100,5,'Over',1),{d:1,w:'Only with 2 Patterns.'}),
  I('Bottom 2',89,'Lower limit of the second zebra.',pct5(100,0,80),{d:1,w:'Only with 2 Patterns.'}),
  I('Peaking Frequency',89,'Which outlines the peaking controls make sharper on the screens.','High|*Middle|Low')]}),
 I('Marker Setting...',90,'Lines that help you frame the picture. They are not recorded.','',{s:[
  I('Aspect Ratio',90,'The final shape of the picture.','4:3|14:9|*16:9|16:9 (+4:3)|2.35:1 Center|2.35:1C.HeadRM|1.85:1 Center|1.85:1C.HeadRM|1.66:1|1.75:1'),
  I('Aspect Marker',90,'How the part outside that shape is shown: with a line, darker, or both.','Line+Halftone|Halftone|Line|*Off',{w:'Fixed at Off for 16:9.'}),
  I('Safety Zone',90,'Marks the part that every television shows.','95%|93%|90%|88%|80%|*Off'),
  I('Center Mark',90,'A cross in the middle.','On|*Off')]}),
 I('Status Display...',90,'Which readings are on the screens.','',{s:[
  I('F.No/Iris Indicator',90,'The F-number, with or without the arrow that says if the iris is too open or too closed.','F.No+Iris Ind.|F.No|*Off'),
  I('Filter',90,'Position of the ND filter.','On|*Off'),
  I('Video Format',90,'Resolution, frame rate and bit rate.','*On|Off'),
  I('Media Remain',90,'Time left on the cards.','*On|Off'),
  I('TC/UB',91,'Time code or user\'s bit. The TC DISPLAY switch picks which.','*On|Off'),
  I('Audio Meter',91,'Sound level meter.','*On|Off'),
  I('Battery Info',91,'What stands next to the battery mark.','Time|Capacity%|*Voltage',{w:'With an IDX battery, Time is shown as Voltage.'}),
  I('Date Style',91,'Order of the date. From the factory MDY on the U model and DMY on the E model.','DMY|*MDY|YMD'),
  I('Time Style',91,'From the factory 12hour on the U model and 24hour on the E model.','24hour|*12hour'),
  I('Shutter Disp.',91,'Shutter speed in seconds, or in degrees as on a film camera.','DEG|*SEC',{w:'DEG is possible only at 24p and 25p.'})]}),
 I('LCD + VF',88,'On shows the picture in the viewfinder all the time. Off switches the viewfinder off when the monitor is in use.','*On|Off'),
 I('VF Display',88,'Viewfinder picture in black and white or in colour.','B & W|*Color',{m:N97}),
 I('VF Display',88,'Viewfinder picture in black and white (B) or in colour.','B|*Color',{m:N7}),
 I('LCD Mirror Mode',88,'Mirrors the picture when the monitor faces the lens side.','Mirror|*Normal')]}),
I('A/V Out...',92,'Outputs for picture and sound.','',{s:[
 I('Output Terminal',92,'Signal on the Y/VIDEO, PB and PR connectors.','Composite|*Component|Off'),
 I('Set Up',92,'Adds a setup signal to the analog output. From the factory 7.5% on the U model and 0.0% on the E model.','*7.5%|0.0%',{w:'Not at 50p, 50i and 25p.'}),
 I('HD/SD-SDI Out',92,'Signal on the HD/SD-SDI connector. Sound and time code go along.','HD-SDI|SD-SDI|*Off'),
 I('Down Convert',92,'How the wide picture fits on a 4:3 screen: sides cut off, black bars, or squeezed.','Side Cut|*Letter Box|Squeeze'),
 I('Analog Out Char.',92,'Shows the display and menu on the analog output too.','On|*Off'),
 I('SDI Out Char.',92,'Shows the display and menu on the SDI output too.','On|*Off'),
 I('Audio Monitor',93,'Sound on PHONES with the MONITOR SELECT switch on BOTH: both channels mixed, or one in each ear.','Stereo|*Mix')]}),
I('Others...',93,'Alarm, tally, clock and other settings.','',{s:[
 I('Alarm Level',93,'Loudness of the alarm tone.','*High|Middle|Low|Off'),
 I('Genlock Input',93,'Where the sync signal comes in: the BNC connector on the side, or an adapter on the 68-pin terminal at the rear.','*BNC|Adapter',{m:N9}),
 I('Genlock Adjust...',96,'Shifts the picture in time against the sync signal.','',{m:N9,s:[
  I('Analog SD H Phase',96,'For the analog SD signal.','Max|'+rng(-27,81,0)+'|Min'),
  I('Analog HD H Phase',96,'For the analog HD signal.','Max|'+rng(-1023,1022,0)+'|Min',{w:'Not in SD.'}),
  I('SD-SDI H Phase',96,'For the SD-SDI signal.','Max|'+rng(-372,372,0)+'|Min',{w:'Only with HD/SD-SDI Out at SD-SDI.'}),
  I('HD-SDI H Phase',96,'For the HD-SDI signal.','Max|'+rng(-1023,1022,0)+'|Min',{w:'Only with HD/SD-SDI Out at HD-SDI.'})]}),
 I('Return Input',93,'Where the return picture comes in: an adapter on the rear terminal, or the STUDIO connector.','*Adapter|Studio',{m:N9}),
 I('Return Aspect',93,'Shape of the return picture. 16:9 is for a squeezed signal.','*16:9|4:3',{m:N9}),
 I('Tally System',94,'Who controls the tally lamps: a studio signal, mainly an external device, or mainly the camera.','Studio|Ext|*Int'),
 I('Front Tally',94,'The lamp on the front. Blink blinks until the recording has started.','On|*Blink|Off'),
 I('Back Tally',94,'The lamp on the back. Blink blinks until the recording has started.','On|*Blink|Off'),
 I('1394 Rec Trigger',94,'How REC also controls a recorder on the IEEE1394 connector. Split makes REC on the side start only the external recorder.','Ext|Series|Split|Synchronize|*Off',{w:'Only in Camera mode, and not while recording.'}),
 I('1394 Auto Power Off',94,'Switches the external recorder off together with the camera.','Enable|*Disable'),
 I('Mode LED',94,'The lamp that shows the operation mode.','*On|Off'),
 I('Reset All',95,'Puts all menu settings back to the factory values, except the date, time and time zone.','',{a:'reset',ask:['Reset','Cancel'],w:'Not while recording, during clip review or in Media mode.'}),
 T('Date/Time',95,'Sets the clock, always in 24 hours.'),
 I('Time Zone',95,'Time difference with UTC. From the factory UTC-05:00 on the U model and UTC on the E model. The clock moves along.',TZ),
 I('System Information...',95,'Information about the camera.','',{s:[
  I('Version',95,'The firmware version.','',{a:'info',m:N75}),
  I('Fan Hour',95,'How long the fan has run. JVC advises to check and replace the fan after every 9000 hours.','',{a:'info'})]})]}),
I('Media...',97,'Formats and repairs cards.','',{s:[
 I('Format Media',97,'Erases a card and prepares it for this camera.','',{a:'card',verb:'Format'}),
 I('Restore Media',97,'Repairs a card, for example after a power cut while recording.','',{a:'none',w:'The camera shows this line only when a card needs it.'})]}),
I('Setup File Manage...',97,'Keeps your settings in a file, in the camera or on a card. There are four places in the camera and eight on each card.','',{w:'Not while you record or in Media mode.',s:[
 I('Load File...',97,'Loads stored settings.','',{a:'file'}),
 I('Store File...',97,'Stores the settings. A scene file holds everything. A picture file holds only Camera Process.','',{a:'file'}),
 I('Reset File...',97,'Puts a stored file back to its factory values.','',{a:'file'})]})
];
const bare=n=>n.replace(/\.\.\.$/,''),key=i=>i.id||bare(i.n);
/* options as text: long runs of numbers are shortened */
const optText=o=>{const l=o.split('|'),out=[];for(let i=0;i<l.length;){let j=i;const num=v=>/^\*?-?\d+%?$/.test(v)?parseInt(v.replace('*','')):NaN,st=num(l[i+1])-num(l[i]);while(j+1<l.length&&num(l[j+1])-num(l[j])===st&&!l[j+1].startsWith('*')&&!l[j].startsWith('*'))j++;if(j-i>3){out.push(l[i]+' to '+l[j]);i=j+1}else out.push(l[i++])}return out.map(v=>v.startsWith('*')?v.slice(1)+' (factory)':v).join(', ')};
/* pages of the other two manuals. The text is nearly the same, only the numbers differ. */
const P75={102:100,103:101,104:102,105:103,106:104,107:105,108:106,109:107,110:108,111:109,112:110,113:111,114:112,115:113,116:114,117:115,118:116,119:117,120:118,121:119,122:120,123:121,124:122,130:124,131:125,132:126,133:127,134:128,135:129,136:130,137:131,138:132,139:133,97:95,98:96,99:97},
 P70={6:5,7:6,8:7,9:7,10:8,11:9,12:10,13:11,14:12,15:13,16:14,17:15,18:16,19:17,20:18,21:19,22:21,23:22,24:23,25:24,26:25,27:26,28:27,29:28,30:29,31:31,32:31,33:32,34:33,35:35,36:34,37:35,38:36,39:37,40:37,41:39,42:40,43:41,44:42,45:43,46:44,47:45,48:46,49:47,50:48,51:49,52:49,54:50,55:51,56:52,57:53,58:54,59:55,60:56,61:57,62:58,63:59,64:60,65:61,66:62,67:63,68:64,69:65,70:66,71:67,74:70,75:71,76:71,77:72,78:73,79:74,80:75,81:75,82:76,83:77,84:78,85:79,86:80,87:81,88:82,89:83,90:84,91:85,92:86,93:87,94:88,95:88,97:89,98:90,99:91,102:94,103:95,104:96,105:97,106:98,107:99,108:100,109:101,110:102,111:103,112:104,113:105,114:106,115:107,116:108,117:109,118:110,119:111,120:112,121:113,122:114,123:115,124:116,130:118,131:119,132:120,133:121,134:122,135:123,136:124,137:125,138:126,139:127};
const S75={'94Tally System':93,'94Front Tally':93,'94Back Tally':93,'95Reset All':94,'95Date/Time':94},
 S70={'76Clip Set':72,'76Clip Name Prefix':72,'76Reset Clip Number':72,'94Tally System':87,'94Front Tally':87,'94Back Tally':87,'94Mode LED':87,'78FULL AUTO':75};
const pageOf=(p,m,n='')=>{if(m=='790')return p;if(m=='750'){if(p==96||p>=125&&p<=129)throw Error('no GY-HM750 page for '+p);return S75[p+n]||P75[p]||p}const q=S70[p+n]||P70[p]||(p<6?p:0);if(!q)throw Error('no GY-HM700 page for '+p);return q};
function menuTabs(mo){return MENU.filter(t=>!t.m||t.m.includes(mo)).map(t=>{const out=[],P=i=>[...new Set([i.p].flat().map(p=>pageOf(p,mo,bare(i.n))))],walk=(l,path)=>{for(const i of l){if(i.m&&!i.m.includes(mo))continue;out.push({n:i.id||bare(i.n),at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:P(i),warn:i.w,opts:i.o?optText(i.o):'',go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:bare(t.n),what:t.what,p:P(t),items:out}})}
