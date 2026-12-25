/* System menu of the LDK 6000: user's guide, November 2005, PDF pages 94 to 111.
   One line per item: dots = depth; name;user level;what it does;values;PDF page.
   Values: "a, *b, c" = choice with b as start value; "0..99 (50)" = range with start value; "exec" = carries out; "?x" = read only, x = what it can show.
   Names and levels: overview pages 94 to 99. Values and start values (bold): tables pages 100 to 111. */
const LDKT=`
VF;0;How things look in the viewfinder.;;94 100
.VF mon;2;Which signal you see in the viewfinder.;*Y, R, G, B, -G;100
.VF Contour;2;Extra sharpness in the viewfinder.;;100
..VF Contour;2;Turns the viewfinder contours on or off.;*On, Off;100
..Level;2;Amount of viewfinder contour.;0..99 (50);100
.Focus assist;0;Adds a crawling effect to the areas in focus, to help you focus.;On, *Off;100
.Zebra;3;Stripes over parts of the picture above a set video level.;;100
..Zebra;3;Turns the zebra on or off.;On, *Off;100
..Zebra mode;3;Level: stripes in all overexposed areas. Band: stripes between two exposure levels.;*Level, Band;100
..Zebra level (%);3;Exposure level at which the zebra shows.;0..99 (90);100
..Zebra contrast;3;Contrast of the stripes.;0..99 (15);100
.Centre Cross;0;Marks the center of the picture.;On, *Off;100
.Audio Bar;0;The overview on page 5-2 lists this line. The guide does not explain it.;On, *Off;94
.Iris Indicator;0;Shows the F-stop of the lens. The table adds "SuperXpander" to this line.;On, *Off;100
.Focus Indicator;0;Shows the focus position: 0 is close-up, 99 is infinity.;On, *Off;100
.Zoom Indicator;0;Shows the zoom position, if the lens supports it: 0 is wide, 99 is tele.;On, *Off;100
.Box downright;0;What the message box at the bottom right shows. FLTR is the filter.;Time, Battery, Tape, FLTR, *Off;100
.Safe area;0;Marks 80% of the whole viewfinder picture.;On, *Off;101
.Safe area type;0;Aspect ratio of the safe area marker.;*16:9, 15:9, 14:9, 4:3;101
.Marker;0;Shows the limits of the used area.;On, *Off;101
.Marker type;0;Aspect ratio of the used area.;15:9, 14:9, *4:3;101
.Marker style;0;Dotted lines, shading, or both.;*Dot, Shad, Both;101
.Marker shading;0;Kind of shading.;*Shad, Black;101
.Indicator White;2;Contrast of the characters. The overview gives user level 0.;0..99 (70);101
.Indicator Black;2;Shading of the characters: 0 is black, 99 is no shading. The overview gives user level 0.;0..99 (30);101
.Display;2;Keeps the menu on the screen, or lets it disappear after a set time. The overview gives user level 0.;On, *Time;101
.Menu Time;3;How long the menu stays when Display is set to Time. The guide gives no unit. The overview gives user level 0.;0..10 (10);101
.Info Time;3;How long pop-up messages stay. The guide gives no unit. The overview gives user level 0.;0..20 (5);101
.Rotary speed;3;Sensitivity of the menu rotary control. The overview gives user level 0.;0..10 (5);101
.EXT AspectRatio;0;Aspect ratio of the external picture in the viewfinder.;*4:3, 16:9;101
.LOC AspectRatio;0;Aspect ratio for the SD 5-inch viewfinder. Only with a modification.;4:3, *16:9;101
Lens;0;Settings for the lens.;;95 102
.Lens Type;0;Standard or wide angle lens. This changes the white shading.;*STD, WA;102
.AutoIris;0;Turns auto iris on or off. The overview on page 5-3 gives Off as start value.;*On, Off;102
.Peak/Average;3;Balance between peak and average video level.;0..99 (65);102
.AutoIris Setpoint;3;Exposure level of the auto iris.;0..99 (35);102
.Mom.Iris Setpoint;3;Exposure of the center of the picture. At 50 it is exposed to 70%.;0..99 (35);102
.Manufacturer;0;Maker of the lens: Angenieux, Canon, Fujinon or other. This corrects differences in the iris feedback.;Ang, *Fuj, Can, Other;102
.RE Iris comp.;0;Compensates the light loss of the range extender.;On, *Off;102
.Extended Iris;3;Limits of the extended iris, which changes iris, gain and exposure time by itself.;;102
..Min Iris;3;Smallest iris opening.;F5.6, F8, F11, *F16;102
..Max Iris;3;Largest iris opening.;F1.4, *F2.0, F2.8, F4.0, F5.6;102
..Min Exp.Time;3;Shortest exposure time. The guide gives a range from 1/100 to 1/500 without the steps between them.;1/100, *1/500;102
..Max Gain (dB);3;Highest gain.;0..15 (15);102
.Autoiris const;3;Speed of the auto iris.;;102
..Iris gain;3;5 is a slow response, 10 is fast. The overview gives 5 as start value.;5..10 (5);102
Video;0;Everything that changes the picture.;;96 103
.Colour Filter;2;Makes the picture warmer or colder in the auto-white memories. The next automatic white balance sets it back to 50.;0..99 (50);103
.Contour Level;2;Amount of contour, the sharpening of edges.;0..99 (30);103
.Contour;3;More contour settings.;;103
..Level;3;Amount of contour.;0..99 (50);103
..Source Select;3;Signal the contour is made from. R+G is the average of both.;Y, R, G, *R+G;103
..<more>;3;More contour settings.;;96
...vert cont;3;Vertical part of the contour.;0..99 (50);103
...coarse/fine;3;Coarseness of the contour. 0 is very fine.;0..99 (5);103
.Soft Contour;2;Less contour on large transitions.;;103
..Soft Contour;2;Turns soft contour on or off.;Off, *On;103
..Level;2;Upper limit of the contour.;0..99 (70);103
.Knee Contour;3;Contour in the bright parts above the knee. 4 is a lot.;*Off, 1, 2, 3, 4;103
.Skin;2;Other contour in one color range, such as skin.;;103
..Skin;2;Turns skin contour on and chooses the memory.;*Off, 1, 2, 1+2;103
..Auto;2;Takes a sample of the skin color.;*Off, On;103
..View;2;Shows the selected area.;*Off, On;103
..Skin Level;2;Below 50 softens the selected area, above 50 adds contour. The overview gives 50 as start value.;0..99 (15);103
..<more>;3;Color range of the two skin memories.;;103
...width1 Red;3;Manual correction of the skin gate of memory 1: range, red.;0..99 (50);103
...width1 Blue;3;Manual correction of the skin gate of memory 1: range, blue.;0..99 (50);103
...color1 Red;3;Manual correction of the skin gate of memory 1: color, red.;0..99 (50);103
...color1 Blue;3;Manual correction of the skin gate of memory 1: color, blue.;0..99 (50);104
...width2 Red;3;Manual correction of the skin gate of memory 2: range, red.;0..99 (50);104
...width2 Blue;3;Manual correction of the skin gate of memory 2: range, blue.;0..99 (50);104
...color2 Red;3;Manual correction of the skin gate of memory 2: color, red.;0..99 (50);104
...color2 Blue;3;Manual correction of the skin gate of memory 2: color, blue.;0..99 (50);104
.Black;2;Black levels.;;104
..Dyn Black;2;The overview on page 5-4 lists this line, without a value. The guide does not explain it.;;96
..Blackstretch;3;Amount of black stretch. 0 is none.;0..99 (99);104
..Master;2;Black level of red, green and blue together.;0..99 (50);104
..<more>;3;Black level per color.;;104
...Red;3;Black level, red.;0..99 (50);104
...Green;3;Black level, green.;0..99 (50);104
...Blue;3;Black level, blue.;0..99 (50);104
...Master;3;Black level of all three.;0..99 (50);104
.Gain;2;Gain per color.;;104
..Red;2;Red gain.;0..99 (50);104
..Green;2;Green gain.;0..99 (50);104
..Blue;2;Blue gain.;0..99 (50);104
..Range;2;Step size of the gain control.;*3dB, 6dB;104
.Knee ;2;Compresses the bright parts: off, automatic or by hand. The line below opens more settings.;*Off, Auto, Var;104
.Knee;3;More knee settings.;;104
..Knee;3;Off, automatic or by hand.;*Off, Auto, Var;104
..Knee Type;3;Signal the knee works on: Y is luminance, NAM is the highest of red, green and blue.;*Y, NAM;104
..Slope M;3;Slope of the knee, by hand.;0..99 (60);104
..Point M;3;Point where the knee starts, by hand.;0..99 (50);104
.Gamma ;2;Normal, low, or a curve set by hand (Pre). The line below opens more settings.;*Nom, Low, Pre;104
.Gamma;3;More gamma settings.;;104
..Gamma;3;Normal, low, or a curve set by hand (Pre).;*Nom, Low, Pre;104
..Master;3;Gamma of red, green and blue together.;0..99 (76);104
..Red;3;Gamma, red.;0..99 (76);104
..Green;3;Gamma, green.;0..99 (76);105
..Blue;3;Gamma, blue.;0..99 (76);105
.Matrix;3;Color matrix. EBU is true color. Skin is for skin tones. B/W is monochrome. RAI looks like Sony cameras, says the guide. BBC is tuned for the BBC. 1:1 is off. CoolFL is for cheap fluorescent lamps.;EBU, *Skin, B/W, RAI, BBC, 1:1, CoolFL;105
.Saturation;0;Color saturation.;0..99 (50);105
Install;0;Set-up of the camera. The lines are those of the triax and fibre adapters.;;97 106
.Videomode;3;Format the camera records in. Which modes are listed depends on the version of the camera.;MODES;106 69
.HD Aspect Ratio;2;Aspect ratio of the HD picture.;*16:9, Wide;106
.Disable camera;0;Locks the controls on the camera, like user level 0.;On, *Off;97 83
.IR receiver;0;Infrared remote control.;*Off, On;106
.Tally Handgrip (2");0;On: the lamp at the back of the handle follows the tally signal. Switch: the switch on the viewfinder can turn it off.;*On, Switch;106
.OnAir Lamp (7");0;On: the lamp on the front of the 7-inch viewfinder follows the tally signal. Off: it never lights.;Off, *On;106
.Intercom;1;Headset and microphones of the camera operator and the tracker.;;106
..SideTone;1;How loud the operators hear themselves in the headset.;0..99 (50);106
..Cam.Mic;1;Operator's intercom microphone. Switch: the switch on the back of the adapter decides.;Off, On, *Switch;106
..Cam.Mic gain;1;Gain of the operator's intercom microphone.;0dB, *40dB;106
..Cam.Mic power;1;48 V phantom power for that microphone.;*Off, On;106
..Cam.Production;1;Ear for the production channel.;Off, Left, Right, *Both;106
..Cam.Engeneering;1;Ear for the engineering channel. The guide spells it this way.;Off, Left, Right, *Both;106
..Cam.Program;1;Ear for the program sound.;Off, Left, Right, *Both;106
..Cam.Track;1;Ear for the tracker.;*Off, Left, Right, Both;106
..Cam.Track level;1;Level of the tracker in the operator's headset.;0..99 (50);106
..Track Mic to;1;Where the tracker's microphone goes.;*Off, Cam, Eng, Prod, All;106
..Track Mic gain;1;Gain of the tracker's microphone.;0dB, *40dB;106
..Track Mic Power;1;48 V phantom power for the tracker's microphone.;On, *Off;106
..Track Source;1;Engineering intercom or the tracker's own microphone in the tracker's headset.;*Side, Eng;106
.Audio;1;The two microphone channels.;;107
..Cam. Mic to;1;Channel for the camera microphone. The guide gives no explanation, and lists this line just above Audio in the table.;*CH1, CH2;107
..Audio1 Gain;1;Gain of audio channel 1.;*-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, -64dB;107
..Audio1 HPF;1;High-pass filter of channel 1.;On, *Off;107
..Audio2 Gain;1;Gain of audio channel 2.;*-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, -64dB;107
..Audio2 HPF;1;High-pass filter of channel 2.;On, *Off;107
.Notch;3;Notch filter of the CVBS output.;On, *Off;107
.Exposure;1;Settings for the exposure time.;;107
..Lighting;1;Fine adjustment to the frequency of the lamps, for the 50 Hz and 60 Hz settings.;-10..10 (0);107
..Clean Scan;1;For filming computer screens without bars.;;107
...Cl. Scan Mode;1;Normal: the shutter runs and there is no smear. Extended: the shutter stands still, more accurate, but vertical smear is possible.;*Normal, Extended;107
...Value;1;Clean scan frequency: 50.6 to 103.1 Hz in 50 Hz modes (start value 50), 54.7 to 121.5 Hz in 60 Hz modes (start value 60).;;107
...Units;1;Unit on the display.;*Hz, msec;107
.Gain preset;2;The gain behind the positions of the gain switch.;;107
..gain -;2;Gain of position -.;-6dB, *-3dB;107
..gain +;2;Gain of position +.;*3dB, 6dB, 9dB;107
..gain ++;2;Gain of position ++.;*6dB, 9dB, 12dB;107
..gain +++;2;Gain of position +++.;*12dB, 15dB;107
.Timing;0;Timing of the output signal.;;107
..H.Phase;0;Horizontal phase of the CVBS output.;0..99 (50);107
..V-shift;0;Synchronizes the camera with DLP projectors.;*Off, On;107
..V-shift level;0;Video delay from 0 to 1 frame, set with a number from 0 to 99. The guide gives no start value.;;107
.Quick Smart Touch;1;On: the green Std. button opens the Smart-Touch menu, if that option is installed.;*On, Off;107
.Private Data;0;Uses the tracker intercom channel for data between camera (C) and base station (B). Off: the channel carries the tracker microphone.;*Off, C->B, B->C, B<->C;107
.Fan operation;3;The two fans.;;107
..Head fan;3;Fan in the camera head. When off, it turns itself on after 2 hours or when it gets too hot.;*On, Off;108
..Adapter fan;3;Fan in the adapter. When off, it turns itself on after 2 hours or when it gets too hot.;*On, Off;108
.VTR lens;1;Job of the VTR button on the lens.;*Inter, Zoom, EXT 1, EXT 2;108
.VTR camera;1;Job of the VTR Start button on the front.;*Inter, Zoom, EXT 1, EXT 2;108
.Zoom switch;1;Mom.: the viewfinder zoom works while you hold the button. Alt.: each press turns it on or off.;*Mom., Alt.;108
Files;1;Stores and recalls settings.;;98 109
.Store Scenefile;2;Stores the picture settings.;;109
..file select;2;File in the camera (SCAM) or on the card (SCARD).;SCAM 1, SCAM 2, SCAM 3, SCAM 4, SCARD 1, SCARD 2, SCARD 3, SCARD 4;109
..store;2;Stores the current settings in the selected file.;exec;109
.Recall Scenefile;1;Brings back stored picture settings.;;109
..file select;1;File to recall.;?the available files;109
..recall;1;Replaces the current settings with those of the file.;exec;109
.Store Oper.file;1;Stores the operator settings.;;109
..file select;1;File in the camera (OCAM) or on the card (OCARD).;OCAM 1, OCARD 1, OCARD 2;109
..store;1;Stores the current settings in the selected file.;exec;109
.Recall Oper.file;1;Brings back stored operator settings.;;109
..file select;1;File to recall.;?the available files;109
..recall;1;Replaces the current settings with those of the file.;exec;109
.Attributes;2;Protects a file.;;109
..file select;2;File to change.;?the available files;109
..file name;2;Name of the file.;?the file name;109
..attribute;2;R is read only, R/W is read and write.;R, *R/W;109
.Standard Files;2;The ready files of the Smart-Touch option.;;109 86
..Standard Settings;2;Recalls the standard settings of the camera.;exec;109
..Night;2;Lighting: shows more in dark scenes.;exec;109
..Fluorescent;2;Lighting: less green from fluorescent light.;exec;109
..Extreme Contrast;2;Lighting: keeps detail in the bright and dark parts at the same time.;exec;109
..Sport Warm Color;2;Creative: rich contrast that brings out team colors.;exec;109
..Sport Interview;2;Creative: the sport setting with control of two skin tones.;exec;109
..HI Film;2;Creative: film look with high contrast.;exec;109
..HI Film + Skin;2;Creative: the same with control of two skin tones, for close-ups.;exec;109
..LO Film;2;Creative: film look with low contrast, for the studio.;exec;109
..LO Film + Skin;2;Creative: the same with control of two skin tones, for close-ups.;exec;109
..Sepia Film;2;Creative: sepia tone.;exec;109
..LDK9x + LDK10;2;Matching: for older Philips cameras.;exec;110
..DVW-xxx;2;Matching: for Sony camcorders.;exec;110
..HL-xxx;2;Matching: for Ikegami camcorders.;exec;110
Security;0;User levels, PIN code and standard files. Only with an owner's card or the PIN code.;;99 110
.Installed Level;2;User level the camera starts with. Higher levels show more menu lines.;user0, user1, user2, *user3;110
.Run Hours;2;Operating time.;;110
..days ago;2;Shows the operating time over this number of days.;?a number of days;110
..set time;2;The clock.;;110
...Hour;2;Hour, 00 to 23.;;110
...Minute;2;Minute, 00 to 59.;;110
..set date;2;The date.;;110
...Year;2;Year, 1900 to 2100.;;110
...Month;2;Month, 1 to 12.;;110
...Day;2;Day, 1 to 31.;;110
.PIN code;0;Four-digit code that opens this menu. It leaves the factory as 0000, and the guide strongly advises the owner to change it. The camera does not ask you to confirm the new code.;?four digits, 0000 from the factory;110 85
.Station Name;0;Shows the station name.;?the name;110
.Customer Files;0;Your own standard files.;;110
..Store Cust.Scene;0;Stores the current settings as the customer scene file.;exec;110
..Store Cust.Oper;0;Stores the current settings as the customer operator file.;exec;110
.Green Button;0;What the green Std. button recalls.;;110
..Standard;0;Factory or customer file. The overview gives Fact as start value.;*Fact, Cust;110
..Scene File;0;Recalls the scene file with the green button.;*On, Off;110
..Operator File;0;Recalls the operator file with the green button.;*On, Off;110
Diagnostics;0;The state of the camera. Nothing can be changed here.;;111
.Adaptor Type;2;Type of the adapter.;?Triax, DVCPRO and others;111
.Sensor Type;2;Type of the sensors.;?IT, ITW, FT, DPM;111
.Sensor Voltage;2;Voltage of the sensors.;?Ok, NotOK;111
.Shutter Run;2;State of the shutter.;?Run, Stop;111
.Front Power;2;Front power.;?Ok, NotOk;111
.Camera 12nc;2;Last four digits of the type number of the camera.;?four digits;111
.Camera Status;2;Status of the camera.;?two digits;111
.Adapter 12nc;2;Last four digits of the type number of the adapter.;?four digits;111
.Adapter Status;2;Status of the adapter.;?two digits;111
.PPG Status;0;PPG status.;?0 to 255;111
.DVP Status;0;DVP status.;?0 to 255;111
.Cam. temp;0;Camera temperature.;?a temperature;111
.Head temp C;0;Temperature of the head, Celsius.;?-55 to 128;111
.Head temp F;0;Temperature of the head, Fahrenheit.;?-67 to 262;111
.Head fan;0;State of the head fan.;?Off, Low, Mid, High, Max;111
.Adaptor temp C;0;Temperature of the adapter, Celsius.;?-55 to 128;111
.Adaptor temp F;0;Temperature of the adapter, Fahrenheit.;?-67 to 262;111
.Adaptor fan;0;State of the adapter fan.;?Off, Low, Mid, High, Max;111
Service;0;The main menu on page 4-6 shows this line. The guide does not say what is in it.;;66`;
/* video modes per version, from table 4-2 on page 4-9 (PDF page 69). The names are those the viewfinder shows */
const LDKV={std:['1080i59','1080i50','720p59','720p50'],wc:['1080i59','1080i50','1080psf23','1080i59-23','1080psf24','1080psf25','1080psf29','720p59','720p50','720p59-23','720p50-25','720p59-29']};
const LDKR={n:'MAIN',kids:[]};
{const st=[LDKR];LDKT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v:v=='MODES'?LDKV.wc.join(', '):v,modes:v=='MODES',id,up,kids:null,p:p.split(' ')};
 (up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDKL={0:'User 0',1:'User 1',2:'User 2',3:'User 3',S:'Service'};
const LDKO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1):v=='exec'?'Carries out the action':v.replace(/\*(\S.*?)(?=,|$)/,'$1 (start value)').replace(/\/([\d.]+)$/,', steps of $1').replace('..',v.includes('Cam1')||v.includes('.. ')?'..':' to ').replace(/\((-?[\d.]+)\)/,'(start value $1)');
const LDKM=v=>LDKR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' User level: '+LDKL[k.lv]+'.',opts:k.modes?LDKV[v].join(', '):LDKO(k.v),p:k.p,go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
const LDKF=path=>{let o=LDKR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
