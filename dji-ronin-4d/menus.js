/* DJI Ronin 4D, menus of the High-Bright Main Monitor. User manual v1.4 (December 2023), p. 32 to 60.
 t = tile on the screen: [row, column, width] on a grid of 12 columns, measured from the pictures of the menu in the manual.
 d = value that the picture in the manual shows (not a factory setting; def = default that the manual states). v = choices the manual names. */
const MENUS=(M=>{M.tabs.forEach(t=>t.items.forEach(x=>{x.range=x.opts;x.at=x.live?'Camera view':t.n.replace(': ',' > ');const o=[x.v&&(x.vn?x.vn+': ':'')+x.v.join(', '),x.opts,x.def&&'default '+x.def].filter(Boolean).join('. ');x.opts=o||undefined}));return M})((()=>{
const S=(id,n,t,d,what,p,o={})=>({id,go:id,n,t,d,what,p,...o}),L=(id,n,d,what,p,o={})=>({id,go:id,n,live:1,d,what,p,...o});
const LUT=['Rec.709','D-Log','HLG','LOOK'],SPD=['Slow','Medium','Fast','Custom'],AX=['Tilt','Pan','Roll'];
const sp=(id,n,row)=>S(id,n,[row,4,4],'50','How fast this axis follows the main body. Slow is 25, Medium is 50 and Fast is 100.',56,{k:'smooth quick'}),db=(id,n,row)=>S(id,n,[row,8,4],"0'",'How much movement the gimbal tolerates before the camera follows on this axis.',56,{k:'dead zone'});
const jr=(a,row)=>[S(a+'-max','Max Speed',[row,3,3],'50','How fast the axis turns when you push the control all the way. A higher value is faster.',57),S(a+'-expo','Expo Curve',[row,6,3],'50','How the speed follows the push. Medium is linear and High is quadratic. With Slow the speed stays almost the same however far you push.',57),S(a+'-smooth','Smoothing',[row,9,3],'5','How softly the movement ends when you let go. At 0 it stops abruptly.',57)];
return {title:'Main monitor',frame:'menu.html',intro:'A working copy of the touchscreen on the main monitor. Every menu page is laid out as in the pictures of the manual, and the values at the start are the ones in those pictures. They are not factory settings.',tabs:[
{n:'Camera view',p:[32,33,34,35,36],what:'What is on the screen while you shoot. Tap a value, or press the button next to it on the monitor.',items:[
 L('battery','Battery level','100','Shows the charge, or the voltage with a DC power supply. It turns red under 10%.',32),
 L('ei','EI','800','Exposure index, the sensitivity. Tap it or press the button above it.',[32,22,23,68],{opts:'X9-6K: EI 200 to 12800, native 800 and 5000. X9-8K: EI 200 to 6400, native 320 and 1600, or 800 and 4000 with Dynamic Range Expansion',k:'iso gain sensitivity brightness'}),
 L('iris','Iris','F8','The aperture. After you turn on Auto, you can set an exposure correction from -3 to +3 EV.',33,{k:'aperture f-stop',warn:'F-- means that the camera does not recognize the lens.'}),
 L('shutter','Shutter speed or angle','1/80','Tap to set it, hold for more settings. There you choose Angle or Speed and add your own values.',33,{v:['Speed','Angle'],vn:'Shutter Unit',opts:'1/30 to 1/8000 s, or 11.2° to 358°. With Auto on: correction from -3 to +3 EV',k:'exposure time ss'}),
 L('fps','Frame rate','29.97','Sets the frame rate. With S&Q on, the project and the sensor can have different frame rates.',33,{warn:'No sound is recorded when the sensor and project frame rates differ. Some frame rates change the image area and the codec.',k:'slow motion s&q'}),
 L('mf','MF readings','','The focus distance. The yellow triangle is the current focus position. It shows with a DL lens or after you calibrate another lens.',33,{k:'focus distance scale feet meter'}),
 L('reel','Reel information','A001C0001','The name of the last clip.',33,{k:'clip name file'}),
 L('res','Resolution','8K/16:9','Tap to choose the resolution. Some resolutions change the image area and the codec.',[33,22,23],{k:'size 4k 6k 8k'}),
 L('tc','Timecode or clip duration','08:02:16:06','Tap to switch between the timecode and the length of the clip. Hold for the timecode settings. It is red while recording.',33,{k:'time code'}),
 L('tc-run','Timecode run mode','','In the timecode settings. Free Run adds a frame for every frame of the sensor, also when you do not record. REC Run only counts while you record.',33,{v:['Free Run','REC Run'],k:'time code'}),
 L('tc-mode','Timecode mode','','Regen goes on from the last frame and needs REC Run. With Preset you type the start. Jam Synced takes the timecode from an external device and needs Free Run.',34,{v:['Regen','Preset','Jam Synced'],k:'time code sync external'}),
 L('tc-count','Timecode count mode','','Drop Frame is for 29.97 fps and multiples of it. It skips the first two frames of each minute, except every tenth.',34,{v:['Drop Frame','Non-Drop Frame'],k:'time code'}),
 L('wb','White balance','10000 +0.0','Tap for the list, hold to add your own color temperature and color cast. Measure WB measures it from a white or gray surface.',34,{v:['3200K','4000K','5600K','6500K'],vn:'List at the start',opts:'2000K to 11000K, color cast -99 (green) to +99 (magenta). Up to 10 presets',k:'color temperature kelvin tint warm cold'}),
 L('nd','ND filter','128(2.1)','Moves one of the built-in filters in front of the sensor.',[35,68],{v:['Clear','2(0.3)','4(0.6)','8(0.9)','16(1.2)','32(1.5)','64(1.8)','128(2.1)','256(2.4)','512(2.7)'],k:'neutral density too bright darker'}),
 L('stby','Camera status','STBY','Standby, recording or busy. You can only start recording in standby. No icon means that the camera cannot record.',35,{k:'rec'}),
 L('vol','Audio volume','','The level of the two sound channels. Tap to set the gain and the headphone volume. The lock changes both channels together.',35,{k:'sound level headphones mic'}),
 L('track','Track','Track','Starts ActiveTrack. The button only shows when ROI Mode is Smart.',[35,64],{k:'follow subject activetrack'}),
 L('af','AF/MF','AF','Tap to switch between manual focus and autofocus. Yellow means autofocus is on.',[35,65],{v:['MF','AF'],def:'MF',warn:'Autofocus only works with the LiDAR range finder.',k:'focus auto manual'}),
 L('bal','Gimbal balance','','White: balanced. Orange: balance it again if you can. Red: you must balance it. A yellow exclamation mark: an axis is still locked. Tap it for help.',[15,35],{k:'balance gimbal unbalanced warning'}),
 L('gmode','Gimbal mode, speed and Z-axis mode','','Shows the gimbal mode, its speed and the mode of the Z-axis.',35,{k:'follow lock fpv pf pt'}),
 L('media','Remaining recording time','193:32','Time left on the chosen storage. Yellow means that it is almost full. A red time means very little is left, and with a red icon too it is full.',36,{k:'storage card ssd space full'}),
 L('wave','LiDAR waveform','','Shows from above where things are in front of the camera, measured by the LiDAR range finder. The yellow line is your focus.',36,{k:'focus distance'})]},
{n:'Recording',tab:0,p:[37,38,39,40],sub:'Video',items:[
 S('area','Image Area',[0,0,4],'Full Frame','Which part of the sensor is used. Full Frame is 36 × 19 mm on the 8K camera and 35.7 × 18.8 mm on the 6K camera. Super 35 is 24.5 × 13 and 24.3 × 12.8 mm.',37,{v:['Full Frame','Super 35'],k:'crop sensor'}),
 S('codec','Recording Codec',[0,4,4],'ProRes RAW','The recording format. Which ones you can choose depends on the resolution, the frame rate and the storage.',[22,23,49],{opts:'ProRes RAW, ProRes 4444XQ (6K camera), ProRes 422HQ, ProRes 422LT (6K camera), H.264',k:'format file',warn:'ProRes RAW needs the DJI RAW License.'}),
 S('resol','Resolution',[0,8,4],'6K','The size of the picture. The tables in the manual show what goes together.',[22,23],{k:'4k 6k 8k 2k'}),
 S('sfps','Sensor FPS',[1,0,4],'24','How many pictures a second the sensor takes.',[22,23],{k:'frame rate slow motion'}),
 S('stor','Storage',[1,4,4],'DJI PRO SSD','Where the camera records.',38,{v:['DJI PRO SSD','CFexpress','USB-C SSD'],k:'card media'}),
 S('reclut','Rec LUT',[1,8,4],'D-Log','The look that is recorded into the picture. The LUT of the monitor is a separate setting.',38,{v:LUT,k:'log rec709 hlg look'}),
 S('cam','Camera Index',[2,0,4],'B','A letter for this camera. It is in the file name, and in the camera name in Broadcast mode.',38,{step:'az',opts:'A to Z',k:'name'}),
 S('nreel','Next Reel Count',[2,4,4],'002','The number for the next storage medium. It is in the file name.',38,{step:'reel',opts:'1 to 999'}),
 S('clip','Clip',[2,8,4],'0001','The number of the last clip. You cannot change it.',38,{dim:1})]},
{n:'Recording: Audio',tab:0,p:39,sub:'Audio',items:[
 S('src1','CH1 Source',[0,0,6],'3.5mm Mic L','Where the sound of channel 1 comes from.',39,{v:['Main Mic L','3.5mm Mic L','3.5mm Line L'],k:'microphone input'}),
 S('src2','CH2 Source',[0,6,6],'3.5mm Mic R','Where the sound of channel 2 comes from. The microphone and line input of the 3.5 mm jack cannot be used at the same time.',39,{v:['Main Mic R','3.5mm Mic R','3.5mm Line R'],k:'microphone input'}),
 S('gain1','CH1 Gain',[1,0,6],'+0dB','The recording level of channel 1. Lower it when the meter turns yellow or red.',39,{arrows:1,def:'0 dB',opts:'-50 dB to +24 dB',k:'sound level louder softer'}),
 S('gain2','CH2 Gain',[1,6,6],'+0dB','The recording level of channel 2. Lower it when the meter turns yellow or red.',39,{arrows:1,def:'0 dB',opts:'-50 dB to +24 dB',k:'sound level louder softer'}),
 S('vol1','CH1 Volume',[2,0,6],'','The level right now, in dBFS. Green is safe, yellow is close to distortion and red is distorted.',39,{meter:1}),
 S('vol2','CH2 Volume',[2,6,6],'','The level right now, in dBFS. Green is safe, yellow is close to distortion and red is distorted.',39,{meter:1}),
 S('micf','3.5mm Mic Function',[3,0,6],'Sync TC','What the 3.5 mm microphone port is for: sound, or an external timecode.',39,{v:['Audio Input','Sync TC'],warn:'Sync TC turns off the sound of 3.5mm Mic L.',k:'timecode jam sync'})]},
{n:'Recording: Settings',tab:0,p:40,sub:'Settings',items:[
 S('sharp','Image Sharpness',[0,0,6],0,'How sharp the picture is made. DJI advises 0. At -2 it is off.',40,{sl:[-2,2,1],def:'0',warn:'Not for ProRes RAW.'}),
 S('nr','Noise Reduction',[0,6,6],0,'Takes away noise in dark parts. DJI advises 0. At -2 it is off.',40,{sl:[-2,2,1],def:'0',warn:'Not for ProRes RAW.',k:'grain'}),
 S('beep','Rec Sound Alert',[1,0,6],true,'A sound when you start or stop recording. You also hear it in the recording.',40,{k:'beep'}),
 S('tally','Tally Light',[1,6,6],true,'Lets the recording lights glow red while you record.',40,{k:'red light lamp'}),
 S('dre','Dynamic Range Expansion',null,null,'More dynamic range, on the 8K camera only, with Full Frame and a sensor frame rate under 30 fps. The native values become 800 and 4000 instead of 320 and 1600. The picture in the manual does not show this switch.',[23,40],{k:'hdr iso'})]},
{n:'Display',tab:1,p:[40,41,42],sub:'Exposure Assistant',items:[
 S('zebra','Zebra Stripes',[0,0,6],false,'Puts stripes on parts that are brighter than the zebra level.',[40,41],{one:'exp',k:'overexposed too bright'}),
 S('zlevel','Zebra Level',[0,6,6],50,'Above this brightness the stripes appear.',41,{sl:[50,100],pc:1,need:'zebra',def:'50%'}),
 S('wform','Waveform',[1,0,6],false,'A graph of the brightness, from left to right as in the picture. The top is overexposed and the bottom is black.',[40,41],{one:'exp',k:'scope exposure'}),
 S('wsize','Waveform Size',[1,6,6],'1/3 Liveview','The size of the waveform on the screen: small, 1/3 or 1/4.',41,{need:'wform'}),
 S('wchan','Waveform Channels',[2,0,6],'One Channel','Shows the waveform as one or as three channels.',41,{need:'wform',v:['One Channel','Three Channels']}),
 S('false','False Color',[2,6,6],false,'Colors the picture by brightness. Magenta (52 to 56%) is right for light skin, green (38 to 42%) for dark skin, and yellow to red is overexposed.',[40,42],{one:'exp',k:'exposure skin'})]},
{n:'Display: Focus Assistant',tab:1,p:43,sub:'Focus Assistant',items:[
 S('peakb','PEAK Button Function',[0,0,6],'LiDAR Waveform','What the PEAK button on the right hand grip and the monitor does.',43,{v:['Focus Peaking','LiDAR Waveform','Focus Mag'],def:'Focus Peaking'}),
 S('lwave','LiDAR Waveform',[0,6,6],false,'Shows the distances in the focus area as a view from above.',43,{warn:'Not available at every resolution.'}),
 S('peak','Focus Peaking',[1,0,6],true,'Marks what is in focus. It is not recorded.',43,{k:'sharp'}),
 S('peakm','Peaking Mode',[1,6,6],'Color','How the sharp parts are marked.',43,{v:['Color','Aperture']}),
 S('peakc','Peaking Color',[2,0,6],'Red','The color of the marks.',43,{v:['Red','Green','Blue']}),
 S('peakl','Peaking Level',[2,6,6],85,'How strong the marks are, as a percentage.',43,{sl:[0,100]}),
 S('tapz','Tap Twice to Zoom In',[3,0,6],true,'Lets the safety zone and the frame guide grow along when you magnify the focus.',43,{k:'magnify'})]},
{n:'Display: Monitor',tab:1,p:[43,44],sub:'Monitor',items:[
 S('fguide','Frame Guide',[0,0,6],'Off','Lines for another picture shape. Only on the monitor, not in the recording. With Manage you add your own.',44,{v:['Off','16:9','17:9','2.35:1','2.39:1'],k:'aspect ratio lines'}),
 S('fgt','Frame Guide Transparency',[0,6,6],80,'How see-through the area outside the frame guide is. At 0% it is black.',44,{sl:[0,100],pc:1}),
 S('safe','Safety Zone',[1,0,6],false,'A frame that keeps room for captions or icons.',44,{def:'on'}),
 S('safer','Safety Zone Ratio',[1,6,6],80,'The size of the safety zone. At 100% it is the same as the frame guide.',44,{sl:[80,100,1],pc:1,need:'safe',def:'80%'}),
 S('monlut','Monitor LUT',[2,0,6],'Rec.709','The look on the main monitor and the HDMI output. It does not change the recording.',44,{v:LUT,k:'log look'}),
 S('lcd','LCD Brightness',[2,6,6],80,'The brightness of the main monitor.',44,{sl:[0,100],pc:1,k:'dark bright screen'}),
 S('ana','Anamorphic Desqueeze Display',[3,0,4],'Off','Stretches the picture of an anamorphic lens back to its normal shape. You choose a ratio. The manual does not name them.',44),
 S('cmark','Center Marker',[3,4,4],'Large','Marks the middle of the picture.',[34,44],{v:['Off','Small','Large'],def:'Off'}),
 S('rot','Rotate',[3,8,4],false,'Turns the picture on the monitor upside down. The buttons around it change along.',44,{k:'flip'})]},
{n:'Display: HDMI',tab:1,p:44,sub:'HDMI',items:[
 S('hlut','HDMI LUT',[0,0,4],'Rec.709','The look on the HDMI output. Only when the HDMI output is clean, so without the screen information.',44,{k:'log look'}),
 S('osd','OSD',[0,4,4],false,'Shows the information on the screen on the HDMI output too.',44,{dim:1,k:'clean output overlay'})]},
{n:'Display: LOOK',tab:1,p:45,sub:'LOOK',items:[
 S('look','LOOK',[0,0,6],'Rec.709','Choose your own LUT.',45,{k:'lut'}),
 S('lutf','LUT File Settings',[0,6,6],null,'Import and delete LUT files, up to 16. Use a 33 point 3D LUT with .CUBE at the end, in the main folder of the storage, with only letters and numbers in the name.',45,{b:1,k:'cube import'})]},
{n:'User Settings',tab:2,p:[46,47],items:[
 S('c1','Button C1',[0,0,6],'Recenter','What the C1 button on the main body does.',[26,46]),
 S('c2','Button C2',[0,6,6],'Z-Axis Mode','What the C2 button on the main body does. As in the picture, it switches the Z-axis between Follow and Lock.',[26,46]),
 S('mfd','Multi-Function Dial Function',[1,0,6],'Pan','What the dial on the main body does. By default it is the focus. It can also move a gimbal axis.',[25,46]),
 S('mfds','Multi-Function Dial Speed',[1,6,6],'3','The speed of that dial.',46),
 S('rtrig','Press & Hold Right Hand Grip Trigger',[2,0,6],'Zoom','With Zoom, hold the trigger and turn the dial of the right hand grip to zoom.',46),
 S('prof','User Profile',[2,6,6],'NA','The profile in use. A profile holds the camera and gimbal settings and the lens calibrations.',46),
 S('profs','User Profile Settings',[3,0,6],null,'Import, export, overwrite, add or delete a profile. Only use letters, numbers and underscores in its name.',[46,47],{b:1,open:'profile',k:'save settings backup'})]},
{n:'Storage',tab:3,p:[48,49],items:[
 S('fmt','Format',null,null,'Erases the storage. Confirm, and then hold the button on the screen.',48,{special:'fmt',open:'format',k:'erase delete card',warn:'Back up your footage first. Format the DJI PROSSD 1TB only in the Ronin 4D, and do not take it out or power off while it formats.'}),
 S('left','Remaining space and time',null,null,'Shows how much space and recording time is left on each storage medium.',48,{special:'left',k:'full'})]},
{n:'System',tab:4,p:50,items:[
 S('fan','Fan Mode',[0,0,4],'Normal','Rec Low stops the fan while you record, until the camera gets too warm. It needs the Z-axis off. Low Noise runs the fan slowly.',50,{v:['Rec Low','Normal','Low Noise'],k:'noise temperature quiet'}),
 S('time','System Time',[0,4,4],'2022-02-02 02:02','Date and time. The date is in the file name.',50,{k:'clock'}),
 S('lang','Language',[0,8,4],'English','The language of the monitor.',50,{v:['English','Chinese']}),
 S('about','About',[1,0,4],null,'Firmware versions and the serial number. Under the three dots you can save a still picture as JPEG.',50,{b:1,k:'version screenshot'}),
 S('log','Export Log',[1,4,4],null,'Saves the logs on the chosen storage.',50,{b:1}),
 S('reset','Factory Reset',[1,8,4],null,'Puts every setting back, also your own. Hold the button on the screen to confirm.',50,{b:1,k:'default'})]},
{n:'Lens',tab:5,p:[51,52],sub:'Focus',items:[
 S('afmode','AF Mode',[0,0,6],'AMF','AF focuses by itself. With AMF the dial of the right hand grip turns along, and you can take over by turning it.',51,{v:['AF','AMF'],k:'autofocus automated manual focus',warn:'Both need the LiDAR range finder.'}),
 S('roi','ROI Mode',[0,6,6],'Spot','Where it focuses. Spot: the center, or where you tap. Wide: the nearest clear subject in a yellow box. Smart: finds people, and you need it for ActiveTrack.',51,{v:['Spot','Wide','Smart'],k:'face area autofocus'}),
 S('mfmode','MF Mode',[1,0,6],'Distance','Distance uses the lens calibration, from one inch to infinity. Position runs from the closest focus of the lens to infinity.',51,{v:['Position','Distance']}),
 S('afc','AFC Sensitivity',[1,6,6],'High','High reacts quickly. Medium and Low change focus more smoothly.',52,{v:['High','Medium','Low']}),
 S('ats','ActiveTrack Speed',[2,0,6],'Medium','How fast the gimbal follows the subject.',52,{v:['Fast','Medium','Slow'],k:'track'}),
 S('invz','Invert Zoom Direction on Right Hand Grip',[2,6,6],false,'Turns the zoom direction of the dial around.',52),
 S('unit','Unit',[3,0,6],'Imperial','The unit of the focus distance: inch or mm.',[33,52],{k:'feet meter metric'}),
 S('invf','Invert Focus Direction on Right Hand Grip',[3,6,6],false,'Turns the focus direction of the dial around.',52)]},
{n:'Lens: Calibration',tab:5,p:[53,54,55],sub:'Calibration',items:[
 S('cal','Lens Calibration Information',[0,0,12],'NA','The lens calibration in use. Tap to choose a saved lens. NA means none.',53,{b2:1,warn:'Use NA when you focus by hand closer than 1 foot (about 0.3 m).'}),
 S('calm','Manual Calibration',[1,0,6],null,'For a manual lens. Type the name and focal length. Then set the focus to infinity and to the closest distance and record each point. Five points are best.',[53,54],{b:1,warn:'Set the shutter to auto first, and do not point the camera at metal or glass.'}),
 S('cala','Auto Calibration',[1,6,6],null,'For an autofocus lens. Fill in the lens information and wait.',55,{b:1})]},
{n:'Lens: Motor',tab:5,p:55,sub:'Motor',items:[
 S('motor','Focus Motor Initialize',[0,0,6],null,'Lets the X9 Focus Motor find the range of a manual lens. It is gray when no motor is found.',55,{b:1,dim:1})]},
{n:'Stabilizer',tab:6,p:[19,56],sub:'Gimbal Settings',items:[
 S('gm','Gimbal Mode',[0,0,4],'Pan & Tilt Follow','Which axes follow the main body. Lock: none. FPV: all three. Custom: you choose per axis.',[19,56],{v:['Lock','Pan Follow','Pan & Tilt Follow','FPV','Custom'],k:'follow pf pt'}),
 S('fs','Follow Speed',[0,4,4],'Medium','The follow speed of the three axes together. Slow is 25, Medium is 50 and Fast is 100.',56,{v:SPD}),
 S('zm','Z-Axis Mode',[0,8,2],'Follow','Follow goes along and returns to the middle. Lock keeps the camera at one height, within 6 cm up or down. Car Mount filters fast vibration.',[24,56],{v:['Follow','Lock','Car Mount'],k:'fourth axis vertical'}),
 S('sport','Sport Mode',[0,10,2],false,'The gimbal follows much faster, for sudden movement.',[19,56]),
 S('pf','Pan Follow',[1,0,4],true,'The pan axis follows the main body.',56),sp('ps','Pan Follow Speed',1),db('pd','Pan Follow Deadband',1),
 S('tf','Tilt Follow',[2,0,4],true,'The tilt axis follows the main body.',56),sp('ts','Tilt Follow Speed',2),db('td','Tilt Follow Deadband',2),
 S('rf','Roll Follow',[3,0,4],false,'The roll axis follows the main body.',56),sp('rs','Roll Follow Speed',3),db('rd','Roll Follow Deadband',3)]},
{n:'Stabilizer: Joystick',tab:6,p:57,sub:'Joystick',items:[
 S('jspeed','Speed',[0,0,6],'Medium','The top speed when you push the joystick. Slow is 25, Medium is 50 and Fast is 100.',57,{v:['Slow','Medium','Fast']}),
 S('jinv','Invert Joystick Up/Down',[0,6,6],false,'Turns up and down around, for the joystick and for the slider on the top handle.',57,{k:'reverse'}),
 S('jud','Joystick Up/Down',[1,0,3],'Tilt','Which axis you move with up and down.',57,{v:AX,def:'Tilt'}),...jr('jud',1),
 S('jlr','Joystick Left/Right',[2,0,3],'Pan','Which axis you move with left and right.',57,{v:AX,def:'Pan'}),...jr('jlr',2),
 S('jth','Top Handle Joystick',[3,0,3],'Tilt','Which axis the slider on the top handle moves.',57,{v:AX,def:'Tilt'}),...jr('jth',3)]},
{n:'Stabilizer: Gimbal Calibration',tab:6,p:[58,59],sub:'Gimbal Calibration',items:[
 S('ppan','Push Pan',[0,0,6],true,'Lets you turn the pan axis by hand while the gimbal is on.',58),
 S('ptilt','Push Tilt',[0,6,6],true,'Lets you turn the tilt axis by hand while the gimbal is on.',58),
 S('tune','Auto Tune',[1,0,6],null,'Sets the motor strength for your lens. Do this every time you change the lens or the weight, after balancing.',[15,58],{b:1,k:'stiffness shaking vibration',warn:'Unlock the three axes and put the Ronin 4D on a flat, steady surface. It vibrates and makes a sound.'}),
 S('hcal','Horizontal Calibration',[1,6,6],null,'For when the picture is not level although the gimbal is still.',58,{b:1,k:'horizon crooked level'}),
 S('padj','Pan Adjustment',[2,0,6],null,'A small correction of the pan position, with the dial or with + and -. Confirm saves it.',58,{b:1}),
 S('radj','Roll Adjustment',[2,6,6],null,'A small correction with the dial or with + and -. The text of the manual calls it tilt adjustment, but the picture says roll.',58,{b:1,k:'horizon tilt'}),
 S('greset','Reset Gimbal Parameters',[3,0,12],null,'Puts all gimbal settings back. Run Auto Tune afterwards.',59,{b:1,red:1,k:'default'})]},
{n:'Transmission',tab:7,p:[59,60],items:[
 S('mona','Control Monitor A',[0,0,4],'Disconnected','Shows if a remote monitor is linked as A.',59,{dim:1,k:'wireless'}),
 S('monb','Control Monitor B',[0,4,4],'Disconnected','Shows if a remote monitor is linked as B.',59,{dim:1,k:'wireless'}),
 S('link','Link Device',[0,8,4],null,'Starts linking a remote monitor. Choose Link Control Monitor A/B on the remote monitor first.',60,{b:1,k:'pair connect wireless'}),
 S('bcast','Broadcast Mode',[1,0,6],false,'For any number of remote monitors. First link at least one. It is off again after a restart.',[59,60],{dim:1,k:'wireless many',warn:'It affects the transmission performance.'}),
 S('mirror','Mirror Control Mode',[1,6,6],false,'Shows the main monitor on the remote monitor. Turning it on or off restarts the Ronin 4D.',[59,60],{warn:'As the screen says, there is then no HDMI output on the Ronin 4D.'})]}
]}})());
