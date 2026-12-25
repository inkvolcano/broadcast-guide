/* JVC GY-HM150 menu tree. Used by device.js (reference list) and menu.html (working menu).
   Texts from JVC's instructions LST1229-001A-M, printed pages 60 to 79 (PDF page = printed + 4).
   I(name, page, what it does, 'A|*B' options (* = factory setting, U model), {w:note, s:sub-items, d:1 indented line, id:path name when two lines share a name, a:'action'}) */
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const rng=(a,b,d,st=1,f=v=>v)=>{const r=[];for(let v=b;v>=a;v-=st)r.push((v===d?'*':'')+f(v));return r.join('|')};
/* Max, n to 1, Normal, -1 to -k, Min */
const lvl=(n,k,a='Max',z='Min')=>[a,...Array.from({length:n},(_,i)=>''+(n-i)),'*Normal',...Array.from({length:k},(_,i)=>'-'+(i+1)),z].join('|');
const T=(n,p,what,x={})=>I(n,p,what,'',{a:'text',...x});
const JOBS='None|Load File|OK Mark|Clip Cutter Trig|Backup Trig|AE Area|Clip Review|Rec Stop|Zebra|Lolux|Tele Macro|TC/UB|Bars|Focus Assist';
const USERB=(n,d,o=JOBS)=>I(n,66,`What the ${n} button does in Camera mode.`,o.split('|').map(v=>(v==d?'*':'')+v).join('|'),n=='REC/6'?{w:'Only this button can have the job Rec.'}:{});
const GAINS=d=>['AGC','18dB','15dB','12dB','9dB','6dB','3dB','0dB'].map(v=>(v==d?'*':'')+v).join('|');
const TZ=(()=>{const r=[];for(let q=28;q>=-24;q--){const a=Math.abs(q),t=q?'UTC'+(q>0?'+':'-')+String(a>>1).padStart(2,'0')+(a%2?':30':':00'):'UTC';r.push((q==-10?'*':'')+t)}return r.join('|')})();
const PAINT='Only in the Manual mode with the WHT.BAL switch on A or B, and not where FAW is assigned. A and B each keep their own value.';

const MENU=[
I('Record Set...',63,'Picture and sound settings for recording.','',{w:'Not while you record or in Media mode.',s:[
 I('Record Format...',63,'File type, picture size and frame rate. Choose [Set] at the bottom to use the new format.','',{s:[
  I('System Definition',63,'Records in HD (High Definition) or SD (Standard Definition).','*HD (MPEG2)|SD (DV)'),
  I('File Format',63,'Type of file on the card. In SD the choice is QuickTime or AVI.','*QuickTime|MP4'),
  I('Camera Resolution',63,'Picture size.','*1920x1080|1440x1080|1280x720',{w:'In SD it is fixed at 720 x 480 (U model) or 720 x 576 (E model).'}),
  I('Frame & Bit Rate',63,'Frame rate and bit rate. HQ is 35 Mbps (variable). SP is 25 or 19 Mbps (constant).','*60i (HQ)|30p (HQ)|50i (HQ)|25p (HQ)|24p (HQ)',{w:'The choices change with the file format and the resolution.'}),
  I('Aspect Ratio',63,'Shape of the picture in SD.','*16:9|4:3',{w:'Fixed at 16:9 in HD.'})]}),
 I('Rec Mode',[45,64],'How the camera records. Pre Rec starts about 5 seconds before you press REC. Clip Continuous puts several takes in one clip. Frame Rec records a few frames per press. Interval Rec does that by itself at a fixed interval.','*Normal|Pre Rec|Clip Continuous|Frame Rec|Interval Rec',{w:'Fixed at Normal while Slot Mode is Backup.'}),
 I('Rec Frames',64,'How many frames Frame Rec and Interval Rec record each time.','*1frame|3frames|6frames',{d:1,w:'Only with Rec Mode at Frame Rec or Interval Rec.'}),
 I('Rec Interval',64,'Time between two recordings with Interval Rec.','*1sec|2sec|5sec|10sec|30sec|1min|2min|5min|10min|30min|1hour',{d:1,w:'Only with Rec Mode at Interval Rec.'}),
 I('Slot Mode',[42,43,64],'Series uses the two cards one after the other. Dual records the same on both cards at once. Backup records on card B by its own start and stop, apart from the REC button.','*Series|Dual|Backup',{w:'Backup can only be chosen with Rec Mode at Normal.'}),
 I('Backup Rec',[44,64],'Starts ([REC]) or stops ([STBY]) the backup recording on card B.','*STBY|REC',{d:1,w:'Only with Slot Mode at Backup. A user button with the job Backup Trig does the same.'}),
 I('Clip Set...',64,'Names and numbers of the clips.','',{s:[
  T('Clip Name Prefix',64,'The first four characters of the clip name. From the factory they are the last three digits of the serial number and a G. You type them on a keyboard on the screen: capital letters, digits, _ and -.'),
  I('Reset Clip Number',64,'Starts the clip numbers at 0001 again. If the card has other clips, it uses the lowest free number.','',{a:'ask',ask:['Reset','Cancel']})]}),
 I('Audio Set...',65,'Sound settings for recording.','',{s:[
  I('Input1 Mic Wind Cut',65,'Takes away low sound, such as wind noise, on INPUT1.','On|*Off'),
  I('Input2 Mic Wind Cut',65,'Takes away low sound, such as wind noise, on INPUT2.','On|*Off'),
  I('Internal Mic Wind Cut',65,'Takes away low sound, such as wind noise, on the built-in microphone.','On|*Off'),
  I('Audio Ref. Level',65,'Reference level of the recorded sound, for both channels.','*-20dB|-12dB'),
  I('Internal Mic Level',65,'Input level of the built-in microphone. The level knobs do not work for this microphone.','2|1|*Normal|-1|-2')]})]}),
I('Camera Function...',65,'How the camera behaves while you shoot.','',{w:'Not in Media mode.',s:[
 I('Bars',[37,65],'Shows colour bars instead of the picture.','On|*Off',{w:'Only in the Manual mode and in HD. Opening the menu switches the bars off.'}),
 I('Tele Macro',[32,65],'Lets you film closer when zoomed all the way in: from about 80 cm instead of 1 m.','On|*Off',{w:'Always off with Program AE at Twilight.'}),
 I('AE Area',[36,65],'Picks the part of the picture that sets the brightness: the whole screen, or a frame on the left, in the centre or on the right.','',{a:'area',w:'Not in the Full Auto mode.'}),
 I('Switch Set...',66,'What the switches and user buttons do.','',{s:[
  I('FAW',[34,66],'Puts full-time automatic white balance on one position of the WHT.BAL switch.','*None|PRESET|A|B'),
  I('GAIN L',[35,66],'Gain with the GAIN switch at L. AGC is automatic gain.',GAINS('0dB')),
  I('GAIN M',[35,66],'Gain with the GAIN switch at M. AGC is automatic gain.',GAINS('9dB')),
  I('GAIN H',[35,66],'Gain with the GAIN switch at H. AGC is automatic gain.',GAINS('18dB')),
  I('Zoom Speed',66,'Zoom speed of the set lever on the monitor and of the remote control. -2 is the slowest, 1 the fastest.','1|*Normal|-1|-2'),
  USERB('USER1','Focus Assist'),USERB('USER2','TC/UB'),USERB('LOLUX/3','Lolux'),USERB('C.REVIEW/4','Clip Review'),USERB('ZEBRA/5','Zebra'),USERB('REC/6','Rec','Rec|'+JOBS),
  I('Clip Review',67,'Which part of the last clip a button with the job Clip Review plays.','*Last 5sec|Top 5sec|CLIP',{id:'Clip Review part',w:'Only when a button has the job Clip Review.'})]})]}),
I('Camera Process...',67,'Sharpness, contrast and colour of the picture.','',{w:'Not in Media mode.',s:[
 I('Detail',67,'Sharpness of the outlines. Higher is sharper, lower is softer.',lvl(9,9)+'|Off'),
 I('V/H Balance',67,'Moves the sharpening to the horizontal (H) or vertical (V) direction.',lvl(4,4,'H-Max','H-Min'),{d:1}),
 I('Knee',67,'Keeps detail in bright areas by compressing them. Auto finds the starting point by itself.','Manual|*Auto'),
 I('Level',67,'Brightness where the knee starts.','*100%|95%|90%|85%',{d:1,id:'Knee Level',w:'Only when Knee is Manual.'}),
 I('Gamma',67,'Shape of the tone curve. Cinema looks like film.','Cinema|*Standard|Off'),
 I('Level',67,'Higher shows more in dark areas and less in bright areas. Lower does the opposite. Standard and Cinema each keep their own value.',lvl(4,4),{d:1,id:'Gamma Level',w:'Not while Gamma is Off.'}),
 I('Preset Temp.',68,'Colour temperature for the PRST position of the WHT.BAL switch.','5600K|*3200K',{w:'Only in the Manual mode with the WHT.BAL switch on PRST.'}),
 I('White Paint R',[34,68],'Makes the picture more or less red after automatic white balance.',lvl(14,14),{w:PAINT}),
 I('White Paint B',[34,68],'Makes the picture more or less blue after automatic white balance.',lvl(14,14),{w:PAINT}),
 I('Color Matrix',68,'Character of the colours.','Cinema Subdued|Cinema Vivid|*Standard|Off'),
 I('Color Gain',68,'Strength of the colours. Off gives a black-and-white picture.',lvl(4,4)+'|Off')]}),
I('TC/UB...',69,'Time code and user bits.','',{w:'Not while you record or in Media mode.',s:[
 I('TC Generator',[39,69],'Free Run always counts, even with the camera off. Rec Run counts only while you record. Regen carries on from the last time code on the card.','Free Run|*Rec Run|Regen'),
 I('TC Preset',[40,69],'Sets the time code: hours, minutes, seconds and frames.','',{a:'tc',w:'Not with TC Generator at Regen.'}),
 I('UB Preset',[40,69],'Sets the user bits, eight characters from 0 to 9 and A to F.','',{a:'ub',w:'Not with TC Generator at Regen.'}),
 I('Drop Frame',69,'Drop keeps the time code equal to real time. Non Drop counts every frame.','Non Drop|*Drop',{w:'Only at 60p, 60i and 30p.'})]}),
I('LCD/VF...',70,'The monitor, the viewfinder and what they show.','',{s:[
 I('Shooting Assist...',70,'Help with focus and exposure.','',{s:[
  I('Focus Assist',[29,70],'Makes the picture black and white and colours the outlines that are in focus.','On|*Off'),
  I('Color',70,'Colour of the outlines that are in focus.','*Blue|Green|Red',{d:1}),
  I('Zebra',[32,70],'Shows stripes on parts within a brightness range that you choose.','On|*Off'),
  I('Top',[33,70],'Upper limit of the range for the stripes.','Over|'+rng(5,100,80,5,v=>v+'%'),{d:1,w:'Always higher than Bottom. The camera corrects it.'}),
  I('Bottom',[33,70],'Lower limit of the range for the stripes.',rng(0,100,70,5,v=>v+'%'),{d:1,w:'Always lower than Top. The camera corrects Top.'})]}),
 I('Marker Setting...',[71,87],'Lines that help you frame the picture. They are not recorded.','',{s:[
  I('Aspect Ratio',71,'Picture shape that you want to use in the end.','4:3|13:9|14:9|1.66:1|1.75:1|*16:9|1.85:1|2.35:1',{w:'Fixed at 4:3 when you record SD in 4:3.'}),
  I('Aspect Marker',71,'Lines at the edge of that shape.','On|*Off'),
  I('Safety Zone',71,'A frame that marks how much of that shape is safe for titles and action.','95%|93%|90%|80%|*Off'),
  I('Center Mark',71,'A cross in the centre.','On|*Off')]}),
 I('Status Display...',71,'Which readings show on the status screens.','',{s:[
  I('Filter',71,'Shows ND when the ND filter is on.','On|*Off'),
  I('Video Format',71,'Shows the picture size and frame rate.','*On|Off'),
  I('Media Remain',71,'Shows the recording time left on the cards.','*On|Off',{w:'A warning about little space always shows.'}),
  I('TC/UB',72,'Shows the time code, the user bits or nothing.','*TC|UB|Off'),
  I('Audio Meter',72,'Shows the sound level.','*On|Off'),
  I('Battery Info',72,'Shows the battery in minutes or in percent.','*Time|Capacity%'),
  I('Time Display',72,'Shows the clock on the STATUS 1 screen.','HH:MM:SS|HH:MM|*Off'),
  I('Date Style',72,'Order of the date. MDY is the factory setting of the U model, DMY of the E model.','DMY|*MDY|YMD'),
  I('Time Style',72,'12-hour is the factory setting of the U model, 24-hour of the E model.','24hour|*12hour')]}),
 I('LCD Bright',70,'Brightness of the monitor.',rng(0,10,5)),
 I('VF Bright',70,'Brightness of the viewfinder.',rng(0,10,5)),
 I('LCD Backlight',70,'Light behind the monitor.','Auto|*Standard|Brighter'),
 I('VF Slide SW',[22,70],'Enable shows a picture in the viewfinder only when it is pulled out.','Disable|*Enable',{w:'With the monitor off, the viewfinder always shows the picture.'})]}),
I('A/V Out...',73,'Outputs to a monitor or recorder.','',{s:[
 I('Display On TV',73,'Shows the readings and the menu on the external monitor too.','On|*Off'),
 I('Video Output',73,'Shape of the monitor on the A/V OUT terminal.','4:3|*16:9',{w:'Not in SD.'}),
 I('Component Output',73,'Resolution of COMPONENT OUT. The E model has 576i instead of 480i.','*480i|720p|1080i',{w:'Not while HDMI is in use.'}),
 I('HDMI Output',73,'Resolution of the HDMI terminal. Auto follows the monitor. At 50i, 50p and 25p the choices are 576i and 576p.','480i|480p|*Auto'),
 I('HDMI Color Setting',73,'Colour format of the HDMI signal.','RGB|*Auto'),
 I('HDMI Enhance Setting',73,'Colour range of the HDMI signal. Set it to On for a computer monitor.','On|*Off'),
 I('Audio Monitor',73,'Sound in the headphones: both channels mixed, or in stereo.','*Mix|Stereo')]}),
I('Others...',74,'Power, tally, remote control, clock and reset.','',{s:[
 I('Auto Power Off',74,'Switches the camera off when you do not use it for more than 5 minutes.','On|*Off',{w:'Works only on battery power.'}),
 I('Tally',74,'Lets the tally lamps light while you record.','*On|Off'),
 I('Wireless Remote',74,'Lets the camera listen to the wireless remote control.','*On|Off',{w:'With a wired remote control connected, the wireless one never works.'}),
 I('Reset All',74,'Puts all menu settings back to the factory values. The date, the time zone, the Favorites Menu and the clip number stay.','',{a:'reset',ask:['Reset','Cancel'],w:'Not while recording, during clip review or in Media mode.'}),
 T('Date/Time',74,'Sets the clock, always in 24 hours.'),
 I('Time Zone',74,'Time difference with UTC. From the factory UTC-05:00 on the U model and UTC on the E model. The clock moves along.',TZ),
 I('System Information...',74,'Information about the camera.','',{s:[I('Version',74,'The firmware version.','',{a:'info'})]})]}),
I('Media...',75,'Formats and repairs cards.','',{s:[
 I('Format Media',[21,75],'Erases a card and prepares it for this camera.','',{a:'card'}),
 I('Restore Media',[75,92],'Repairs a card, for example after a power cut while recording.','',{a:'none',w:'The camera shows this line only when a card needs it.'})]}),
I('Setup File Manage...',75,'Keeps your settings in a file on a card. Each card holds up to eight files.','',{w:'Not while you record or in Media mode.',s:[
 I('Load Scene File',[75,89],'Loads stored settings. The camera restarts after it.','',{a:'file'}),
 I('Store Scene File',[75,88],'Stores the settings on a card, with a name of up to 8 characters.','',{a:'file'})]})
];
const bare=n=>n.replace(/\.\.\.$/,''),key=i=>i.id||bare(i.n);
/* options as text: long runs of numbers are shortened */
const optText=o=>{const l=o.split('|'),out=[];for(let i=0;i<l.length;){let j=i;const num=v=>/^\*?-?\d+%?$/.test(v)?parseInt(v.replace('*','')):NaN,st=num(l[i+1])-num(l[i]);while(j+1<l.length&&num(l[j+1])-num(l[j])===st&&!l[j+1].startsWith('*')&&!l[j].startsWith('*'))j++;if(j-i>3){out.push(l[i]+' to '+l[j]);i=j+1}else out.push(l[i++])}return out.map(v=>v.startsWith('*')?v.slice(1)+' (factory)':v).join(', ')};
function menuTabs(){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.id||bare(i.n),at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:i.o?optText(i.o):'',go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:bare(t.n),what:t.what,p:t.p,items:out}})}
