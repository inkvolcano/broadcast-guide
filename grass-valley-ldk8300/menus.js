/* System menu of the LDK 8300: user's guide v4.0 (June 2011), pages 70 to 94.
   One line per item: dots = depth; name;user level;what it does;values;page.
   Values: "a, *b, c" = choice with b as start value; "0..99 (50)" = range with start value (/n = step); "exec" = carries out; "?x" = read only, x = what it can show.
   Names, values, levels and start values (bold in the guide) were read from the tables on pages 78 to 94 by script. */
const LDKT=`
VF;0;How things look in the viewfinder.;;70 78
.VF Monitoring;2;Which signal you see in the viewfinder.;*Y, R, G, B, -G;78
.VF Detail;0;Extra sharpness in the viewfinder.;;78
..VF Detail;0;Off: no extra detail in the viewfinder. Boost: extra detail.;*Off, Boost;78
..Level;0;Amount of viewfinder detail.;0..99 (50);78
.Focus Assist;0;Adds a crawling effect to the areas in focus, to help you focus.;On, *Off;78
.Zebra;0;Stripes over parts of the picture above a set video level.;;78
..Zebra;0;Turns the zebra on or off. Not available when the 2-inch viewfinder is used, because that one has its own zebra button.;On, *Off;78
..Zebra Mode;3;Level: stripes in areas brighter than the set level. Band: stripes in a 2.5% band around the set level.;*Level, Band;78
..Zebra Level (%);3;Video level at which the zebra shows. Above 100% it shows overexposed areas.;0..117 (90);78
..Zebra Contrast;3;Contrast of the stripes.;0..99 (15);78
.Center Cross;0;Marks the centre of the picture.;On, *Off;78
.Focus ind.;0;Shows the focus distance: 0 is close-up, 99 is infinity. Turning it on turns the iris indicator off.;On, *Off;79
.Iris ind.;0;Shows the F-stop of the lens. Turning it on turns the focus indicator off.;On, *Off;79
.Zoom Ind.;0;Shows the zoom position: 0 is wide, 99 is tele, and 50 if the lens does not support it.;On, *Off;70 43
.Box downright;0;What shows at the bottom right of the viewfinder: nothing, the optical filter, or the Quality of Service bar (Wireless adapter only).;*Off, Fltr, QoS;79
.Safe area;0;Marks the area that is 80% of the whole viewfinder picture.;On, *Off;79
.Safe area type;0;Aspect ratio of the safe area marker.;*16:9, 15:9, 14:9, 4:3;79
.Marker;0;Turns the cadre marker on or off.;On, *Off;79
.Marker type;0;Aspect ratio of the cadre marker.;15:9, 14:9, *4:3;79
.Marker style;0;Dotted lines, shaded areas, or both.;*Dot, Shad, Both;79
.Marker shading;0;Shad is a transparent area, Black is a black area. For the marker styles Shad and Both.;*Shad, Black;79
.Ind. white;2;White level of the characters: 0 is low, 99 is high.;0..99 (70);79
.Ind. black;2;Shading behind the characters: 0 is black, 99 is no shading.;0..99 (30);79
.Display;2;Keeps the menu on the screen, or lets it disappear after a set time.;On, *Time;79
.Menu time;3;How long the menu stays when Display is set to Time. The guide gives no unit.;3..30 (10);79
.Rotary Speed;3;Sensitivity of the menu rotary control.;1..10 (5);79
.Notch EXT;0;External notch filter.;On, *Off;79
.EXT AspectRatio;0;Aspect ratio of the external picture in the viewfinder.;16:9, *4:3;80
Lens;0;Settings for the lens.;;71 80
.Lens type;0;Standard or wide-angle lens. This changes the white shading compensation.;*Std, WA;80
.AutoIris;0;Turns auto iris on or off.;On, *Off;80
.Peak/Average;3;Balance between peak and average video level.;0..99 (64);80
.AutoIris SetPoint;3;Exposure level of the auto iris.;0..99 (35);80
.Mom. Iris SetPoint;3;Set point of the momentary iris.;0..99 (50);80
.RE Iris Comp;0;Compensates the iris level when a range extender is used.;On, *Off;80
.Auto Iris Const;3;Speed of the auto iris.;;80
..AutoIris Gain;3;Response speed. Lower values are slower.;5..10 (5);80
.Ext.Iris;3;Turns extended auto iris on or off. It sets the iris, the gain and the exposure time together.;On, *Off;80
.Ext.Iris Const;3;Limits and speeds of the extended auto iris.;;80
..Gain Speed;S;Speed of the gain in extended auto iris.;1..20 (5);80
..ExpTime Speed;S;Speed of the exposure time in extended auto iris.;1..20 (4);80
..Min. Iris;3;Smallest iris opening for extended auto iris.;F5.6, F8.0, F11.0, *F16.0;80
..Max. Iris;3;Largest iris opening for extended auto iris.;F1.4, *F2.0, F2.8, F4.0, F5.6;80
..Min. ExpTime;3;Shortest exposure time for extended auto iris.;1/100, 1/200, *1/500;80
..Max. Gain (dB);3;Highest gain for extended auto iris.;0..15 (15);80
.Handgrip ZOOM;0;Turns the zoom control on top of the handgrip on or off.;*On, Off;80
.Zoom speed;3;Speed of that zoom control.;1..10 (5);80
.Zoom curve;3;How the zoom control reacts.;0..3 (0);80
.Zoom/Focus;0;Local or remote control of zoom and focus. Only with a SuperXpander.;*Loc, Rem;80
.Lens I/F;0;Analog or digital lens interface.;*Analog, Digital;80
.Lens I/F State;0;Status of a digital lens interface.;?OK, NotOK;80
Video;0;Everything that changes the picture.;;72 73 81
.Colour temp;2;Colour temperature.;;81
..Colour filter;2;Makes the auto-white memories warmer or colder. The next automatic white balance sets it back to 50.;0..99 (50);81
..Col. Temp Level;2;The current variable colour temperature.;2500..20000 (3200);81
.Detail;2;Detail enhancement.;;81
..Detail;S;Turns detail enhancement on or off.;*On, Off;81
..Level;2;Amount of detail.;0..99 (30);81
..Source Select;3;Signal that the detail is made from.;*R+G, R, G, Y;81
..MORE;3;More detail settings.;;81
...Vert Detail;3;Vertical part of the detail signal.;0..99 (50);81
...Coarse/Fine;3;Coarseness of the detail. 0 is very fine.;0..99 (5);81
...Level;S;Amount of detail.;0..99 (30);81
...Level dep;S;Level where detail starts to work.;0..99 (40);81
...Noise Slicer;S;Level of the noise slicer.;0..99 (10);81
.Soft Detail;2;Less detail on large transitions.;;81
..Soft Detail;2;Turns soft detail on or off.;*On, Off;81
..Level;2;Upper limit of detail for soft detail.;0..99 (70);81
.Knee Detail;3;Detail in the compressed signal above the knee.;*1, 2, 3, 4, Off;81
.Skin;2;Other detail in one colour range, such as skin.;;81
..Skin;2;Turns skin detail on and chooses the memory.;*Off, 1, 2, 1+2;81
..Auto Skin;2;Automatic skin detail.;*On, Off;81
..View;2;Shows the selected skin detail area.;*On, Off;81
..Skin1 Level;2;Detail in skin gate 1.;0..99 (50);81
..Skin2 Level;2;Detail in skin gate 2.;0..99 (50);81
..MORE;3;Colour range of the two skin gates.;;81
...Width1 Red;3;Width of skin gate 1, red.;0..99 (50);81
...Width1 Blue;3;Width of skin gate 1, blue.;0..99 (50);81
...Color1 Red;3;Colour of skin gate 1, red.;0..99 (50);82
...Color1 Blue;3;Colour of skin gate 1, blue.;0..99 (50);82
...Width2 Red;3;Width of skin gate 2, red.;0..99 (50);82
...Width2 Blue;3;Width of skin gate 2, blue.;0..99 (50);82
...Color2 Red;3;Colour of skin gate 2, red.;0..99 (50);82
...Color2 Blue;3;Colour of skin gate 2, blue.;0..99 (50);82
.Flare;S;Flare compensation.;;82
..Flare;S;Turns flare compensation on or off.;*On, Off;82
..Red;S;Flare compensation, red.;0..99 (10);82
..Green;S;Flare compensation, green.;0..99 (15);82
..Blue;S;Flare compensation, blue.;0..99 (25);82
.Black;2;Black levels.;;82
..Blackstretch;3;Level of black stretch. The switch on the left side turns it on.;0..99 (50);82
..Master;2;Master black level.;0..99 (50);82
..MORE;3;Black level per colour.;;82
...Red;3;Black level, red.;0..99 (50);82
...Green;3;Black level, green.;0..99 (50);82
...Blue;3;Black level, blue.;0..99 (50);82
...Master;3;Master black level.;0..99 (50);82
.Gain;2;Video gain.;;82
..Red;2;Gain, red.;0..99 (50);82
..Green;2;Gain, green.;0..99 (50);82
..Blue;2;Gain, blue.;0..99 (50);82
..Range;2;Step size of the gain control.;*3dB, 6dB;82
..Mastergain (dB);2;Video gain in dB, in steps of 0.5 dB.;-6..12 (0)/0.5;82 72
.Knee;2;Compresses the bright parts of the picture.;;82
..Knee;2;Off, variable (manual) or automatic.;*Off, Var, Auto;82
..Knee Type;3;Signal the knee works on: Y is luminance, NAM is the highest of red, green and blue.;*Y, NAM;82
..Slope M;3;Slope of the knee, when Knee is Var.;0..99 (50);82
..Point M;3;Point where the knee starts, when Knee is Var.;0..99 (60);82
..MORE;S;More knee settings.;;82
...Knee Limit;S;Level above which the knee limiter works, when Knee is Var.;0..99 (99);82
...Auto Point;S;Point where the knee starts, when Knee is Auto.;0..30 (30);83
...Auto Ref;S;Slope of the knee, when Knee is Auto.;0..99 (30);83
.Gamma;2;Gamma correction.;;83
..Curve;3;Standard gamma curve.;BBC04, BBC05, BBC06, *ARD, 6xARD, RAI, CCIR, 709-J, 709-S;83 73
..Preset;2;1 is the nominal curve, 2 is a low curve, Lin is a linearised curve, Var is a manual curve.;*1, 2, Lin, Var;83
..Master;3;Gamma, master.;0..99 (76);83
..Red;3;Gamma, red.;0..99 (76);83
..Green;3;Gamma, green.;0..99 (76);83
..Blue;3;Gamma, blue.;0..99 (76);83
.Matrix;2;Colour matrix.;;83
..Matrix;3;Preset for the colour matrix. 1:1 is off. Skin is EBU made better for skin tones. CoolFL is for mixed fluorescent and incandescent light. B/W gives a monochrome picture. XGL is for Asian and Sony reproduction.;EBU, *Skin, B/W, RAI, BBC, 1:1, CoolFL, Var1, Var2, XGL;83
..Saturation;2;Colour saturation.;0..99 (50);83
..R>G;S;Red to green ratio.;0..99 (50);83
..G>R;S;Green to red ratio.;0..99 (50);83
..R>B;S;Red to blue ratio.;0..99 (50);83
..B>R;S;Blue to red ratio.;0..99 (50);83
..G>B;S;Green to blue ratio.;0..99 (50);83
..B>G;S;Blue to green ratio.;0..99 (50);83
..Mat/Gam;S;G/M is first gamma, then matrix. M/G is first matrix, then gamma, advised when matching cameras of other makers.;*G/M, M/G;83
.ColCorr;3;Colour corrector: changes parts of the colour spectrum. Six sets can work at the same time.;;83
..Corrector;3;Turns the colour corrector on or off. All active sets are used.;*Off, On;83
..CC view;3;Shows the selected colour area. Turn it off before going on air. It turns skin detail view off.;*Off, On;84 63
..Set;3;Which of the six sets you change.;*1, 2, 3, 4, 5, 6;84
..Set OnOff;3;Turns the selected set on or off. While it is off, its settings can not be changed.;*Off, On;84
..Color;3;Colour area on the colour wheel, in degrees, in steps of 22.5.;0..337.5 (0)/22.5;84 63
..Width;3;Width of the colour area in degrees. The table lists three start values: 101, 213 and 337.;22.5..360 (101);84 73
..Hue;3;Shift of the hue in degrees. The guide lists three start values: 112, 112 and 135.;-180..180 (112);84
..Sat;3;Saturation of the selected colour area.;0..99 (0);84
..Lum;3;Luminance of the selected colour area.;0..99 (0);84
..Name;3;Name of the colour area.;?MG-, MG, MG+, R, R+, YL-, YL, YL+, G-, G, G+, CY, CY+, B-, B, B+;84
..Smoothing;3;Transition between the changed and unchanged colours.;Sharp, *Medium, Smooth;84
..Reset CC;3;Sets all six sets back to their start values.;exec;84
.White limiter;S;Limits the brightest parts of the picture.;;84
..White Limit;S;Turns the white limiter on or off.;Off, *On;84
..Master;S;Luminance level where white limiting occurs.;0..99 (80);84
.Shading;S;White shading compensation.;;84
..White shading;S;Turns white shading compensation on or off.;Off, *On;84
..HSawRed;S;Horizontal sawtooth, red.;0..99 (50);84
..HSawGreen;S;Horizontal sawtooth, green.;0..99 (50);84
..HSawBlue;S;Horizontal sawtooth, blue.;0..99 (50);84
..VSawRed;S;Vertical sawtooth, red.;0..99 (50);84
..VSawGreen;S;Vertical sawtooth, green.;0..99 (50);84
..VSawBlue;S;Vertical sawtooth, blue.;0..99 (50);84
..HParRed;S;Horizontal parameter, red.;0..99 (0);84
..HParGreen;S;Horizontal parameter, green.;0..99 (0);84
..HParBlue;S;Horizontal parameter, blue.;0..99 (0);84
..VParRed;S;Vertical parameter, red.;0..99 (0);85
..VParGreen;S;Vertical parameter, green.;0..99 (0);85
..VParBlue;S;Vertical parameter, blue.;0..99 (0);85
Install;0;Set-up of the camera.;;74 86
.Video Mode;3;Format and speed the camera records in. The list has the modes of the table on page 55.;MODES;86 55
.Disable Camera;0;Locks the controls on the camera.;*Off, On;86
.Intercom;1;Headset and microphones of the camera operator and the tracker.;;86
..SideTone Level;3;How loud the operators hear themselves in the headset.;0..99 (50);86
..Cam Mic;1;Where the operator's intercom microphone goes. Switch: the switch on the back of the adapter decides.;Off, *Switch, Track, Prod;86
..Cam Mic Gain;1;Gain of the operator's intercom microphone.;0dB, *40dB;86
..Cam Mic Power;1;+12 V bias tee power for that microphone.;*Off, On;86
..Prod volume;1;Which knob sets the volume of the production channel.;*Front, Rear;86
..Cam PROD;1;Ear for the production channel.;Off, Left, Right, *Both;86
..Cam ENG;1;Ear for the engineering channel.;Off, Left, Right, *Both;86
..Cam PROG;1;Ear for the program channel.;Off, Left, Right, *Both;86
..Cam TRACK;1;Ear for the tracker channel.;Off, Left, Right, *Both;86
..Cam TRACK Level;1;Level of the tracker in the operator's headset.;0..99 (50);86
..Track Mic To;1;Where the tracker's microphone goes.;*Off, Cam, Eng, Prod, All;86
..Track Mic Gain;1;Gain of the tracker's microphone.;0dB, *40dB;86
..Track Mic Power;1;+12 V bias tee power for the tracker's microphone.;*Off, On;86
..Track Source;1;Engineering intercom or the tracker's own microphone in the tracker's headset.;Eng, *Side;86
.Audio;1;The two microphone or line inputs.;;86
..Audio ip mode;1;Channel 1, or channels 1 and 2. Only with a Wireless adapter.;Ch1, Ch1&2;86
..Audio Gain Mode;1;Loc: the camera sets the audio gain. Ext: the base station sets it.;Loc, *Ext;86
..Audio 1 Source;1;Source of audio channel 1. Only with a Wireless adapter.;Line, Mic, Mic48, *Front;87
..Audio 1 Level;1;Input gain of channel 1, when Audio Gain Mode is Loc.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, *-64dB;87
..Audio 1 HPF;1;High-pass filter of channel 1, against hum and low noise.;*Off, On;87
..Audio 2 Source;1;Source of audio channel 2. Only with a Wireless adapter.;Line, Mic, Mic48, *Front;87
..Audio 2 Level;1;Input gain of channel 2, when Audio Gain Mode is Loc.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, *-64dB;87
..Audio 2 HPF;1;High-pass filter of channel 2, against hum and low noise.;*Off, On;87
.Tally;0;Tally lamps.;;87
..Onair Lamp;0;Enable: the tally light on the front of the 7-inch viewfinder follows the tally signal. Disable: it never lights.;*Enable, Disable;87
..Tally Lock;3;Locks some camera controls while the camera is on air.;Off, *On;87
.Reverse Scan;0;Turns the picture around.;;87
..Reverse Scan;0;Turns reverse scan on or off.;*Off, On;87
..Mode;0;Flips the picture horizontally, vertically or both.;*Horiz, Vert, Both;87
.Exposure;1;Settings for the exposure time.;;87
..Lighting;1;Fine adjustment for the frequency of the lamps, when the exposure time is set to 50 Hz or 60 Hz.;-10..10 (0);87 65
..Clean Scan;1;For filming computer screens without bars.;;87 66
...Cl.Scan Mode;1;Normal: the shutter runs, no smear. Extended: the shutter stands still, more accurate, but vertical smear is possible.;Extended, *Normal;87
...Value;1;Clean scan frequency: 50.8 to 125.0 Hz in 50 Hz modes, 61.0 to 150.0 Hz in 60 Hz modes, or the same in milliseconds.;;87
...Units;1;Unit on the display.;*Hz, mSec;87
.Gain Preset;2;The gain behind the positions of the Gain switch.;;87
..Gain - (dB);2;Gain of position -.;*-3dB, -6dB;87
..Gain + (dB);2;Gain of position +.;*3dB, 6dB, 9dB;88
..Gain ++ (dB);2;Gain of position ++.;*6dB, 9dB, 12dB;88
..Gain +++ (dB);2;Gain of position +++. Page 58 says it is always +12 dB.;*12dB, 15dB, 18dB;88 58
.AutoWhite;S;Automatic white balance.;;88
..Awb Speed;S;Speed of the automatic white balance.;0..99 (4);88
..Awb Gain;S;Gain of the automatic white balance.;0..99 (10);88
.Timing;0;Timing of the output signal.;;88
..H.Phase;0;Horizontal phase of the output signal.;0..99 (50);88
..V-Shift;0;Synchronises the camera with DLP projectors, or hides the bar of tube monitors. Only in some video modes.;*Off, On;88
..V-Shift Level;0;Video delay from 0 to 1 frame.;0..99 (0);88
.PCI id;S;ID for working from an external PC.;0..8 (1);88
.Main text insert;3;Puts the viewfinder text in the video output of the base station. Auto: when a control panel starts it.;*Auto, On, Off;88
.Extern Output;3;Fiber adapter only. Which external picture from the base station comes out of the HD-SDI (A) connector.;*EXT1, EXT2, EXT3;88 55
.Buttons;0;What the user buttons do.;;88
..Ext2 Assign;0;HD Fiber adapter only. EXT3: the third picture from the base station shows when you select EXT2.;*EXT2, EXT3;88 45
..SW1;0;Job of button SW1 on the side.;Call, *EXT1, EXT2;88
..SW1 Control;0;Works while you hold it, or switches with each press.;*Mom., Alt.;88
..SW2;0;Job of button SW2 on the side. EIris is extended auto iris, FocAst is focus assist.;EIris, FocAst, EXT1, *EXT2;88
..SW2 Control;0;Works while you hold it, or switches with each press.;*Mom., Alt.;88
..VTR Start;1;Job of the VTR start button on the front.;*PROD, ENG, Zoom, EXT1, EXT2;88
..VTR St. Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;89
..VTR Lens;1;Job of the VTR button on the lens.;*PROD, ENG, Zoom, EXT1, EXT2;89
..VTR L. Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;89
..RET Lens;1;Job of the RET button on the lens.;*Zoom, EXT, FocAst;89
..RET Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;89
..RET2 Switch;1;Job of the RET2 button on the lens.;Zoom, *EXT;89
..RET2 Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;89
..2" VF Option;1;Job of the Option switch on the 2-inch viewfinder. Page 38 says that switch is not used.;*None, Disab;89
..Handgrip Left;1;Intercom channel of the left button under the handgrip.;*PROD, ENG;89
Files;0;Stores and recalls settings.;;75 90
.Store scenefile;2;Stores the picture settings.;;90
..FileSelect;2;File to store in: the standard file, one in the camera, one on the card, or a new file.;Standard, SCam1..4, SCard1..20, <new file>;90
..Store;2;Stores the current picture settings in the selected file.;exec;90
.Recall scenefile;1;Brings back stored picture settings.;;90
..FileSelect;1;File to recall.;Standard, SCam1..4, SCard1..20, <new file>;90
..Recall;1;Recalls the selected file and overwrites the current picture settings.;exec;90
.Store oper.file;1;Stores the operator settings.;;90
..FileSelect;1;File to store in.;Standard, OCam1..4, OCard1..20, <new file>;90
..Store;1;Stores the current settings in the selected operator file.;exec;90
.Recall oper.file;1;Brings back stored operator settings.;;90
..FileSelect;1;File to recall.;Standard, OCam1..4, OCard1..20, <new file>;90
..Recall;1;Recalls the selected file and overwrites the current operator settings.;exec;90
.Attributes;2;Protects a file.;;90
..FileSelect;2;File to change.;?the available files;90
..FileName;2;Name of the selected file.;?the file name;90
..Attribute;2;R/W is read and write, R is read only.;*R/W, R;90
.Card;2;The camera card.;;90
..Name;2;Name of the card.;?the card name;90
..Cardtype;2;Type of the inserted card.;?None, Storage, Owner, Serv 1, Serv 2, Unknown;90
..Free (%);2;Free space on the card.;?0 to 99;90
..Num Files;2;Number of files on the card.;?0 to 255;90
..Card Attr;2;Name and format of the card.;;90
...Cardname;2;Changes the name of the card.;?the card name;90
...Format card;3;Formats the card.;exec;90
..Files;2;The files on the card.;;90
...Select;2;Selects a file on the card.;?SCard1 to SCard2, OCard1 to OCard10;90
...Delete;2;Deletes the selected file.;exec;90
...Filename;2;Changes the name of the selected file.;?the name;90
...Attribute;2;R/W is read and write, R is read only.;*R/W, R;90
Security;0;Access to the camera. You need the owner's card or the PIN code.;;75 91
.Installed level;0;User level the camera starts with. Higher levels show more menu items.;User 0, User 1, User 2, *User 3;91
.Cur. user level;0;The current user level.;?No Oper, User 0, User 1, User 2, User 3, Serv 1;91
.PIN Code;0;Four-digit code for access. It leaves the factory as 0000, and Grass Valley strongly advises the owner to change it.;?four digits;91 52
.Customer files;0;Your own standard files.;;91
..Store Cust. Scene;0;Stores the current picture settings as the customer scene file.;exec;91
..Cust. Scene attrib.;0;R/W is read and write, R is read only.;R/W, *R;91
..Store Cust.Oper;0;Stores the current operator settings as the customer operator file.;exec;91
.Green button;0;What the green Standard file button recalls.;;91 49
..Standard;0;Factory defaults or the customer file.;*Fact, Cust;91
..Scene file;0;Recalls the scene file with the green button.;*Yes, No;91
..Operator file;0;Recalls the operator file with the green button.;Yes, *No;91
.Factory Defaults;S;Sets every function of the camera back to the factory defaults.;exec;91
Diagnostics;0;The state of the camera. You can not change values here.;;76 92
.Communication;2;Connection with the base station and control panels.;;92
..BS Connected;2;Base station connected.;?Yes, No;92
..C2IP Panels;2;Number of C2IP control panels connected.;?0 to 99;92
.Cam. Config;2;Configuration of the camera system.;?INVALID, 4000MK2, 5000, 6000, 6200, 8000;92
.Camera ID;2;Identification code of the camera.;?a code;92
.Camera Number;2;Number of the camera in the network.;?0 to 99;92
.Adaptor type;2;Type of the attached adapter.;?None, Triax, Fiber, Wireless, NonTriax;92
.Sensor Voltage;2;Voltage of the sensors.;?OK, NotOK;92
.Shutter Run;2;State of the shutter.;?Run, Off;92
.Front Power;2;Power of the imager front.;?OK, NotOK;92
.Y Carrier;2;State of the Y carrier.;?OK, NotOK;92
.Cam. 12NC;2;Last four digits of the 12NC of the camera.;?four digits;92
.Cam. Version;S;Version of the camera.;?the version;92
.Cam. Status;2;Status of the camera.;?0 to 99;92
.Adap. 12NC;2;Last four digits of the 12NC of the adapter.;?four digits;92
.Adap. Version;S;Version of the adapter.;?the version;92
.Adap. Status;2;Status of the adapter.;?0 to 99;92
.Cam Temp;2;Temperatures and fans.;;92
..Head temp C;2;Temperature of the camera head, Celsius.;?-55 to 128;92
..Head temp F;2;Temperature of the camera head, Fahrenheit.;?-67 to 262;92
..Head fan (V);2;Voltage of the head fan.;?a voltage;92
..Head fan;2;State of the head fan.;?Off, Var;92
..Adaptor temp C;2;Temperature of the adapter, Celsius.;?-55 to 128;92
..Adaptor temp F;2;Temperature of the adapter, Fahrenheit.;?-67 to 262;92
..Adaptor fan;2;State of the adapter fan.;?Off, Var;92
..Adaptor fan (V);2;Voltage of the adapter fan.;?a voltage;92
.PCB Status;2;State of one circuit board.;;92
..Board;2;Board to look at.;DVP, SyncM, PPG, PPGsb, SeDa, LSP, RCB, PrePr, FSP, *DaCam, FrDri, DacOu, FwDri, Front;92
..Board PID;2;Product ID of the board.;?an ID;92
..Board 12NC;2;Last four digits of the 12NC of the board.;?four digits;92
..Board Status;2;Hardware state of the board.;?0 to 99;92
..BootSw Ver.;2;Version of the boot software.;?0 to 99;93
..FPGA Ver.;2;Version of the FPGA.;?0 to 99;93
..Firmw 12NC;2;Last four digits of the 12NC of the firmware.;?four digits;93
..Firmw Status;2;State of the firmware.;?0 to 99;93
..Firmw Version;S;Version of the firmware.;?0 to 99;93
..Softw 12NC;2;Last four digits of the 12NC of the software.;?four digits;93
..Softw Status;2;State of the software.;?0 to 99;93
..Softw Version;S;Version of the software.;?0 to 99;93
.System Status;2;Configuration of each part of the system.;;93
..System;2;Configuration of the system.;?Unknown, HD, HD-HS, SD, Illegal;93
..Camera;2;Configuration of the camera.;?Unknown, HD, HD-HS, SD, Illegal;93
..Head HW;2;Hardware of the camera head.;?Unknown, HD, HD-HS, SD, Illegal;93
..Adaptor;2;Configuration of the adapter.;?Unknown, HD, HD-HS, SD, Illegal;93
..Basestation;2;Configuration of the base station.;?Unknown, HD, HD-HS, SD, Illegal;93
Service;0;For a service engineer.;;77 94
.Test Signal;3;Test signals.;;94
..Test Signal;3;Turns the video test signal on or off.;*Off, On;94
..Test Input;S;Point where the test signal goes in.;DacO, *DVP;94
..Test Select;3;Waveform of the test signal at DVP.;*SawT, Step;94
..Test Select;S;Waveform of the test signal at DAC O.;*SawT, Bars;94
.LPC;S;Leaking Pixel Correction.;Off, *On;94
.BPC;S;Black Pixel Correction.;Off, *On;94
.Calibrations;S;Calibration.;;94
..3200K;S;Runs the 3200 K calibration.;*Off, On;94
..3200K Reset;S;Resets the 3200 K calibration to factory or customer values.;*Fact, Cust;94
.H-Phase Front;S;Horizontal phase of the front.;0..255 (128);94`;
/* video modes from the table on page 55 */
const LDKV={std:['1080i50','1080i59','1080i100','1080i119','1080i150','1080i179','720p50','720p59','720p100','720p119','720p150','720p179']};
const LDKR={n:'MAIN',kids:[]};
{const st=[LDKR];LDKT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v:v=='MODES'?LDKV.std.join(', '):v,modes:v=='MODES',id,up,kids:null,p:p.split(' ')};
 (up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDKL={0:'User 0',1:'User 1',2:'User 2',3:'User 3',S:'Service'};
const LDKO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1):v=='exec'?'Carries out the action':v.replace(/\*(\S.*?)(?=,|$)/,'$1 (start value)').replace(/\/([\d.]+)$/,', steps of $1').replace('..',v.includes('Cam1')||v.includes('.. ')?'..':' to ').replace(/\((-?[\d.]+)\)/,'(start value $1)');
const LDKM=v=>LDKR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' User level: '+LDKL[k.lv]+'.',opts:k.modes?LDKV[v].join(', '):LDKO(k.v),p:k.p,go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
const LDKF=path=>{let o=LDKR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
