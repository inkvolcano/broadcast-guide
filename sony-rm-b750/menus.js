/* Menus of the Sony RM-B750. Source: Operation Manual 3-620-577-01(1), 2002, p. 14(E) to 20(E) = PDF pages 44 to 50.
 Line: name | choices (; between them, = meaning) or %knob | standard value | what | page | search words */
const XDS=(()=>{
const KN='%Control knob',OO='On;Off',
adj=(m,l,p,kw='')=>l.split(';').map(s=>{const [n,w]=s.split('=');return `${m}: ${n}|${KN}||${w}|${p}|${kw}`}),sw=(m,l,p,kw='')=>l.split(';').map(s=>{const [n,w]=s.split('=');return `${m}: ${n}|${/^!/.test(w)?'':OO}||${w.replace('!','')}|${p}|${kw}`});
const rgb=(m,w,p,kw,ms=1)=>adj(m,`R/G/B${ms?'/Master':''}=${w}`,p,kw);
const skin=p=>[...adj('Skin Detail 1/2/3','Level=How strong the skin detail is.;Phase=Which colour counts as skin.;Width=How wide the range of skin colour is.;Saturation=The saturation for the skin detail.',p,'skin tone soften face huid'),...sw('Skin Detail 1/2/3','DTL Gate #=Shows the area that the skin detail works on. Separate for each channel.;Auto Hue #=!Finds the skin colour by itself. Separate for each channel.;Skin DTL #=Turns the skin detail on or off. Separate for each channel.',p,'skin tone face huid')];
const HS='For HD and SD apart. The choice between HD and SD shows only with an HD camera connected.',d12=(m,a,p)=>[...adj(m,a,p,'sharpness detail scherpte'),...sw(m,'Detail Off=Turns the HD detail on or off.;SD DTL Off=Turns the SD detail on or off.',p,'sharpness scherpte')];
const det1=p=>d12('Detail 1',`Level=How strong the detail is. ${HS};Limiter=The limit of the detail. ${HS};Crispening=The crispening of the detail. ${HS};Level Dep=The level dependence of the detail. ${HS}`,p);
const gk=p=>[...adj('Gamma/Knee','Gamma=Master gamma.;Blk Gamma=Master black gamma.;Knee Point=Master knee point.;Knee Slope=Master knee slope.',p,'contrast highlights hooglichten'),...sw('Gamma/Knee','Gamma Off=Turns the gamma on or off.;Knee Off=Turns the knee on or off.',p,'contrast highlights')];
const flare=p=>[...rgb('Flare','Flare balance.',p,'lens flare haze strooilicht',0),...sw('Flare','Flare Off=Turns the flare correction on or off.',p,'lens flare')];
const mt=n=>[...adj(n,(n=='Matrix 1'?'R-G/G-B/B-R':'R-B/G-R/B-G')+'=The matrix values.',46,'colour matrix kleur'),...sw(n,'User Matrix=Turns the user matrix on or off.;Preset Matrix=Turns the preset matrix on or off.;Matrix Off=Turns all matrixes on or off.',46,'colour matrix kleur')];
const D={
st:['Status and buttons',40,'What the screen shows when no menu button is lit. You can only read it here.',`
Shutter|||Shutter speed. Change it in the Function menu.|40|sluitertijd exposure time
M. Gain|||Master gain. Change it in the Function menu.|40|iso versterking brighter
Gamma|||Gamma. Change it in the Function menu.|40|contrast
ND|||Chosen filters. Change them in the Function menu.|40|filter grijsfilter
White|||Values of the two WHITE knobs.|40|white balance witbalans
Black|||Values of the two BLACK knobs.|40|black balance zwartbalans
M. Blk|||Value of the MASTER BLACK knob.|40|pedestal zwart
Iris|||Value of the IRIS knob. CL stands in the picture of the manual.|40|aperture diafragma f stop
White Mem|||Chosen white balance memory.|40|witbalans
Scene File|||Number of the scene file you chose.|40|preset`],
fo:['Function: Operation',43,'Press FUNCTION, then Operation.',`
Filter Ctrl|Remote;Local||Press it to choose the filters from this panel.|43,50|filter remote control nd filter
ND|1;2;3;4;5||Chooses the ND filter with the arrows. How many there are depends on the camera.|43,50|neutral density too bright te licht grijsfilter
CC|A;B;C;D;E||Chooses the CC filter with the arrows. How many there are depends on the camera.|43,50|colour temperature filter kleurtemperatuur
Gamma|%Arrows, in steps of 0.05||The step gamma.|43,50|contrast
Master Gain|%Arrows||The master gain. Up raises it, down lowers it.|43,50|gain iso lower gain brighter noise versterking ruis
Shutter|On;Off||Turns the shutter on or off. The first control knob chooses the speed.|43,50|shutter speed sluitertijd motion blur
ECS|On;Off||Turns ECS on or off. The second control knob chooses the frequency.|43,50|clear scan flicker screen monitor flikkeren`],
fs1:['Function: SW, page 1',43,'Press FUNCTION, then SW. A lit button means on.',sw('','5600K=Electric colour conversion to 5600K.;Auto Knee=Sets the knee point by itself from the light in the picture.;Skin Detail=Skin detail function.;Detail Gate=Shows the range of the skin detail in white on the monitor.;Black Gamma=Black gamma function.;Knee Aperture=Knee aperture function.;Knee Sat=Knee saturation function.;Sat=Saturation function.;Mono=Mixes one hue into the brightness signal, so the picture gets one colour tone.;S-Skin Knee=Super-skin knee function.;Low Key Sat=Corrects the colour level in dark areas.;ATW=The white balance keeps following the light.;PsF=Progressive reading of the camera sensor.',50,'')],
fs2:['Function: SW, page 2',50,'Second page of SW. The function is off when its button is lit.',sw('','Knee Off=Knee compensation.;Gamma Off=Gamma.;Detail Off=Detail compensation.;Matrix Off=Linear matrix for true colours.;White Clip Off=Limiter for very bright parts.;Level Dep Off=Level dependence, for the detail in dark parts.;Chroma Off=Colour of the picture.;SD Detail Off=Detail of the SD output, with an HDTV camera connected.;SD Matrix Off=Linear matrix of the SD output, with an HDTV camera connected.',50,'')],
fw:['Function: WHITE',50,'Press FUNCTION, then WHITE.',`
Preset|||Uses the preset white balance.|50|white balance witbalans
Memory A|||Uses the white balance in memory A.|50|white balance witbalans
Memory B|||Uses the white balance in memory B.|50|white balance witbalans`],
sc:['Scene files',42,'Press SCENE.',`
Recall 1 to 5|1;2;3;4;5||Calls up a scene file. Press the same number again to go back to the settings before it.|42|preset load look laden
Store|||Press Store so that it lights, then the number to save the settings in.|42|save preset look bewaren`],
p1:['Paint 1/8',44,'Press PAINT. First page of the Paint menu.',[...det1(44),...skin(44),...flare(44),...gk(44)]],
p2:['Paint 2/8',44,'Press PAINT and go to page 2.',[...rgb('White','White balance for red, green and blue.',44,'white balance witbalans kleur',0),...sw('White','ATW=The white balance keeps following the light.',44,'auto white witbalans'),...rgb('Black','Black balance for red, green, blue and all together.',44,'black balance pedestal zwartbalans'),...flare(44),...rgb('Gamma','Gamma for red, green, blue and all together.',44,'contrast'),...sw('Gamma','Gamma Off=Turns the gamma on or off.',44,'contrast')]],
p3:['Paint 3/8',45,'Press PAINT and go to page 3.',[...rgb('V Mod Saw','V modulation.',45,'shading'),...sw('V Mod Saw','V Mod Saw Off=Turns the V modulation on or off.',45,'shading'),...skin(45),...adj('Saturation','Saturation=How strong the colours are.',45,'colour strength verzadiging'),...sw('Saturation','On/off=Turns the saturation on or off.',45,'colour verzadiging'),...rgb('Black Gamma RGB','Black gamma for red, green, blue and all together.',45,'shadows schaduwen'),...adj('Black Gamma Y','Y=Black gamma.',45,'shadows schaduwen')]],
p4:['Paint 4/8',45,'Press PAINT and go to page 4.',[...det1(45),...d12('Detail 2',`H/V Ratio=Balance between horizontal and vertical detail. ${HS};Frequency=Boost frequency of the detail. ${HS};Mix Ratio=Mix ratio of the detail. ${HS};Comb=Comb of the detail. ${HS}`,45),...adj('Detail 3 HD','W.Limiter=White limiter of the detail.;B.Limiter=Black limiter of the detail.;Fine=Level of the fine detail.;Knee Apert=Knee aperture.',45,'sharpness scherpte'),...sw('Detail 3 HD','Fine Detail=Turns the fine detail on or off.;Knee Aperture=Turns the knee aperture on or off.',45,'sharpness'),...adj('Detail 3 SD','W.Limiter=White limiter of the detail.;B.Limiter=Black limiter of the detail.;Coring=Coring for less cross colour in SD.;Level=Level for less cross colour in SD.',45,'sharpness scherpte'),...sw('Detail 3 SD','Crs Col Reduce=Turns the cross colour reduction on or off.',45,'moire rainbow'),...adj('Cross Color Suppression','CCS Level=Level of the cross colour suppression.;N. Level=Notch level.;Frequency=Notch frequency.',46,'moire rainbow'),...sw('Cross Color Suppression','CCS=Turns the cross colour suppression on or off.',46,'moire rainbow')]],
p5:['Paint 5/8',46,'Press PAINT and go to page 5.',[...rgb('Knee Point','Knee point for red, green, blue and all together.',46,'highlights hooglichten'),...sw('Knee Point','Knee Off=Turns the knee on or off.',46,'highlights'),...rgb('Knee Slope','Knee slope for red, green, blue and all together.',46,'highlights hooglichten'),...sw('Knee Slope','Knee Off=Turns the knee on or off.',46,'highlights'),...mt('Matrix 1'),...mt('Matrix 2'),...adj('Multi Matrix','Phase=The colour that you want to change.;Hue=Hue of the multi matrix.;Sat=Saturation of the multi matrix.',46,'one colour kleur'),...sw('Multi Matrix','Multi Matrix=Turns the multi matrix on or off.;Matrix Off=Turns all matrixes on or off.;All Clear=!Clears all settings of the matrix.',46,'colour kleur')]],
p6:['Paint 6/8',46,'Press PAINT and go to page 6.',[...gk(46),...adj('Knee Saturation','Knee Point=Master knee point.;Knee Slope=Master knee slope.;Level=Knee saturation.',46,'highlights colour'),...sw('Knee Saturation','Knee Off=Turns the knee on or off.;Knee Sat=Turns the knee saturation on or off.',46,'highlights colour'),...adj('Low Key Saturation','Level=Colour level in dark areas.',46,'shadows schaduwen'),...sw('Low Key Saturation','Low Key Sat=Turns the low key saturation on or off.',46,'shadows'),...rgb('White Clip','White clip for red, green, blue and all together.',46,'highlights overexposed overbelicht'),...sw('White Clip','White Clip Off=Turns the white clip on or off.',46,'highlights')]],
p7:['Paint 7/8',46,'Press PAINT and go to page 7.',[...adj('Gamma Table','Standard (knob)=Chooses a standard gamma table.;User (knob)=Chooses a user gamma table.',46,'gamma curve'),...sw('Gamma Table','Standard=!Uses the standard gamma table.;User=!Uses the user gamma table.;Gamma Off=Turns the gamma on or off.',46,'gamma curve'),...adj('Auto Knee','Point Limit=Limit of the point for the auto knee.;Auto Slope=Slope for the auto knee.',46,'highlights'),...sw('Auto Knee','Adaptive=Adaptive highlight control for the auto knee.;Knee Off=Turns the knee on or off.',46,'highlights'),...adj('Auto Iris','Phase=Phase of the skin colour for the auto iris.;Width=Width of the skin colour for the auto iris.',47,'exposure skin belichting'),...sw('Auto Iris','Normal Mode=!Auto iris works in the normal way.;Skin Mode=!Auto iris follows the skin colour.;Iris Auto Hue=!Finds the skin colour by itself.;Auto Iris Gate=Turns the gate of the skin tone auto iris on or off.',47,'exposure skin belichting'),...adj('ECS/S-EVS','Shutter (knob)=Shutter speed.;ECS (knob)=ECS frequency.;S-EVS (knob)=Super EVS.',47,'flicker sluitertijd flikkeren'),...sw('ECS/S-EVS','Shutter=Turns the shutter on or off.;ECS=Turns ECS on or off.;S-EVS=Turns Super EVS on or off.',47,'flicker sluitertijd flikkeren')]],
p8:['Paint 8/8',47,'Press PAINT and go to page 8.',[...adj('SD Gamma','SD Gamma=Gamma of the SD signal.;Blk Gamma=Black gamma.;M Gamma=Master gamma.',47,'contrast'),...sw('SD Gamma','Gamma Off=Turns the gamma on or off.',47,'contrast'),...adj('Cross Color Reduce','Comb=Comb for less cross colour.;Coring=Coring for less cross colour.;Level=Level for less cross colour.',47,'moire rainbow'),...sw('Cross Color Reduce','Crs Col Reduce=Turns the cross colour reduction on or off.',47,'moire rainbow')]],
wf:['Paint: WF/PIX Monitor Select',42,'Opens when you press WF/PIX Select in an adjustment screen of the Paint menu.',`
R, G, B|||Sends the red, green or blue signal by itself.|42|waveform monitor picture monitor
RGB|||Sends the red, green and blue signals together.|42|waveform monitor
SEQ|||Works for the waveform output only. Shows the waves of red, green and blue one after the other.|42|waveform parade
ENC|||Sends the encoded signal.|42|encoded monitor`],
ma:['Maintenance: Adjusting',48,'Press MAINTENANCE, then Adjusting.',[...adj('Black Shading','R/G/B: H Saw/H Para/V Saw/V Para=Corrects uneven black.',48,'uneven dark'),...sw('Black Shading','Auto B Shading=!Corrects uneven black by itself.',48,'uneven dark'),...adj('White Shading','R/G/B: H Saw/H Para/V Saw/V Para=Corrects uneven white.',48,'uneven colour'),...sw('White Shading','Auto W Shading=!Corrects uneven white by itself.',48,'uneven colour'),...adj('H Phase','H Step/H Coarse/H Fine=Phase of the horizontal sync.',48,'genlock timing sync'),...adj('SC Phase','SC=Phase of the subcarrier.;BF=Phase of the black burst signal.',48,'genlock timing sync'),...adj('Auto Iris','Patterns=Chooses the pattern of the auto iris.;Level=Level of the auto iris.;APL Ratio=APL ratio of the auto iris.;Iris Gain=Gain of the auto iris.',48,'exposure window belichting diafragma')]],
mu:['Maintenance: Auto Setup',48,'Press MAINTENANCE, then Auto Setup. Each button starts an automatic adjustment.',sw('','Auto White=!White balance.;Auto Black=!Black balance.;Auto White Shading=!White shading.;Auto Black Shading=!Black shading.;Auto Level=!Level.',48,'automatic balance automatisch').concat(sw('Auto Hue','Skin Detail 1, 2, 3=!Finds the skin colour for skin detail 1, 2 or 3.;Skin Auto Iris=!Finds the skin colour for the auto iris.',48,'skin huid'))],
mc:['Maintenance: Camera, files and Memory Stick',48,'Press MAINTENANCE, then the name of the item.',`
Camera Config: Preset Matrix|SMPTE-240M;ITU-709;SMPTE Wide;NTSC;EBU;ITU-601||Chooses the preset matrix.|48|colour space matrix kleurruimte
Reference File Store|||Stores a reference file.|49|save baseline
Reference File Transfer|CAM to MS;MS to CAM||Copies a reference file from the camera to a Memory Stick, or back.|49|copy settings kopieren
Scene File Transfer|CAM to MS;MS to CAM||Copies a scene file from the camera to a Memory Stick, or back.|49|copy look kopieren
OHB File Store|||Stores an OHB file.|49|
Super Motion: Field Rate|x1;x3||Field rate with a Super-Motion camera.|49|slow motion slomo
Super Motion: Frame Interpolation|OFF;A;B;C||Pattern that makes the reference output picture at three times the speed.|49|slow motion
Super Motion: Flicker Reduction|OFF;Normal;Strong||Reduces flicker at three times the speed.|49|slow motion flikkeren
Memory Stick: Format|||Formats a Memory Stick.|49|erase card wissen`],
mr:['Maintenance: RM Config and LCD',51,'Press MAINTENANCE, then RM Config or LCD. These settings belong to this panel, not to the camera.',`
Buzzer Volume: Call|%Control knob|50|Volume when a call comes in.|52|sound loud beep geluid piep
Buzzer Volume: Touch|%Control knob|50|Volume when you press the touch screen.|52|beep piep
Buzzer Volume: Switch|%Control knob|50|Volume when you press a button.|52|beep piep
Buzzer Volume: Master|%Control knob|50|Volume of all buzzers together.|52|beep piep
Call Buzzer|On;Off||Buzzer for a call.|52|beep intercom
Touch Click|On;Off||Buzzer for the touch screen.|52|beep silent stil
SW Click|On;Off||Buzzer for the buttons.|52|beep silent stil
All Off|||Turns all buzzers off.|52|mute silent stil geluid uit
LED Bright: Switch|%Control knob|50|Brightness of the light in the buttons.|53|led brightness helderheid
LED Bright: Other|%Control knob|50|Brightness of the other lamps.|53|led brightness
LED Bright: Master|%Control knob|50|Brightness of all lamps together.|53|led brightness
LCD Brightness: Bright|%Control knob|50|Brightness of the screen.|53|display brightness helderheid scherm
Date Time: Date|%Year, Month and Day with the first three control knobs||Date of the clock. Press Set to keep it or Cancel to go back.|51|clock datum
Date Time: Time|%Hour, Minute and Second with the first three control knobs||Time of the clock. Press Set to keep it or Cancel to go back.|52|clock tijd klok
SW Setting: Active Mode|Mode 2=FULL and LOCK;Mode 3=FULL, PART and LOCK|Mode 3|What the PANEL ACTIVE button goes through.|49,35|panel active lock vergrendelen
SW Setting: TEST Mode|Saw;3STEP;10STEP||The signal of the TEST button.|49,35|test signal
SW Setting: SW Mode|VTR;CALL||What the VTR START/STOP button does.|49,35|call button record intercom
Cable Comp: Length|||Corrects the video signal for the length of the cable.|49|long cable kabel
VR Setting: White R/B|Absolute;Relative|Relative|How the WHITE knobs work.|49,37|knob mode
VR Setting: White Scale|1/1;1/2;1/4||Range of the WHITE knobs in Relative mode.|49|knob sensitivity gevoeligheid
VR Setting: Black R/B|Absolute;Relative|Relative|How the BLACK knobs work. On Absolute, the ABB button does nothing.|49,37|knob mode
VR Setting: Black Scale|1/1;1/2;1/4||Range of the BLACK knobs in Relative mode.|49|knob sensitivity gevoeligheid
VR Setting: Master Black|Absolute;Relative|Relative|How the MASTER BLACK knob works.|49,37|knob mode
VR Setting: Master Black Scale|1/1;1/2;1/4||Range of the MASTER BLACK knob in Relative mode.|49|knob sensitivity gevoeligheid
VR Setting: IRIS|Absolute;Relative|Absolute|How the IRIS knob works.|49,37|knob mode iris
VR Setting: IRIS Min, Max|%Control knobs||Lowest and highest iris level.|49|iris range limit diafragma
Information|||Shows the software version.|49|firmware
Security|||Sets the security of this panel. The manual gives no choices.|49|password lock beveiliging`]};
const pages={};for(const k in D){const [n,p,what,t]=D[k];pages[k]={n,p:p-30,what,items:(Array.isArray(t)?t:t.trim().split('\n')).map(l=>{let [nm,o,def,w,pg,kw]=l.split('|');nm=nm.replace(/^: /,'');return {key:nm,n:nm,no:'',opts:o&&o[0]!='%'?o.split(';').map(s=>{const [f,m]=s.split('=');return {f,m:m||''}}):null,range:o&&o[0]=='%'?o.slice(1):'',def:def||'',what:w,p:pg.split(',').map(n=>n-30),kw:kw||''}})}}
const flat=k=>pages[k].items,id=(k,i)=>i.key;
return {pages,flat,id,go:(k,n)=>{const i=flat(k).find(i=>i.key==n)||flat(k).find(i=>i.key.startsWith(n));if(!i)throw Error('no item '+k+' '+n);return i.key+'|'+k}}})();
