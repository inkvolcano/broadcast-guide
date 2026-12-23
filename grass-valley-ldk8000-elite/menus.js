/* System menu of the LDK 8000 Elite and 4000 Elite: user's guide v1.01, pages 74 to 100.
   One line per item: dots = depth; name;user level;what it does;values;page.
   Values: "a, *b, c" = choice with b as start value; "0..99 (50)" = range with start value (/n = step); "exec" = carries out; "?x" = read only, x = what it can show.
   Names, values, levels and start values (bold in the guide) come from the tables on pages 83 to 100. */
const LDKT=`
VF;0;How things look in the viewfinder.;;75
.VF Monitoring;2;Which signal you see in the viewfinder.;*Y, R, G, B, -G;83
.VF Detail;0;Extra sharpness in the viewfinder.;;83
..VF Detail;0;Turns viewfinder detail on or off. Boost adds more detail.;Off, *On, Boost;83
..Level;0;Amount of viewfinder detail.;0..99 (50);83
.Focus Assist;0;Adds a crawling effect to the areas in focus, to help you focus.;On, *Off;83
.Zebra;0;Stripes over parts of the picture above a set video level.;;83
..Zebra;0;Turns the zebra on or off. Not available when the 2-inch viewfinder is used, because that one has its own zebra button.;On, *Off;83
..Zebra Mode;3;Level: stripes in areas brighter than the set level. Band: stripes in a 2.5% band around the set level.;*Level, Band;83
..Zebra Level (%);3;Video level at which the zebra shows. Above 100% it shows overexposed areas.;0..117 (90);83
..Zebra Contrast;3;Contrast of the stripes.;0..99 (15);83
.Center Cross;0;Marks the centre of the picture.;On, *Off;83
.QoS bar;0;Quality of Service bar. Only with a Wireless adaptor.;On, *Off;83
.Focus ind.;0;Shows the focus distance: 0 is close-up, 99 is infinity. Turning it on turns the iris indicator off.;On, *Off;84
.Iris ind.;0;Shows the F-stop of the lens. Turning it on turns the focus indicator off.;On, *Off;84
.Zoom ind.;0;Shows the zoom position, if the lens supports it: 0 is wide, 99 is tele.;On, *Off;84
.Box downright;0;What shows at the bottom right of the viewfinder: nothing, the optical filter, or the Quality of Service bar (Wireless adaptor only).;*Off, Fltr, QoS;84
.Safe area;0;Marks the area that is 80% of the whole viewfinder picture.;On, *Off;84
.Safe area type;0;Aspect ratio of the safe area marker.;*16:9, 15:9, 14:9, 4:3;84
.Marker;0;Turns the cadre marker on or off.;On, *Off;84
.Marker type;0;Aspect ratio of the cadre marker.;15:9, 14:9, *4:3;84
.Marker style;0;Dotted lines, shaded areas, or both.;*Dot, Shad, Both;84
.Marker shading;0;Shad is a transparent area, Black is a black area. For the marker styles Shad and Both.;*Shad, Black;84
.Ind. white;2;White level of the characters: 0 is low, 99 is high.;0..99 (70);84
.Ind. black;2;Shading behind the characters: 0 is black, 99 is no shading.;0..99 (30);84
.Display;2;Keeps the menu on the screen, or lets it disappear after a set time.;On, *Time;84
.Menu time;3;How long the menu stays when Display is set to Time. The guide gives no unit.;3..30 (10);84
.Rotary Speed;3;Sensitivity of the menu rotary control.;1..10 (5);84
.Notch EXT;0;External notch filter.;On, *Off;84
.EXT AspectRatio;0;Aspect ratio of the external picture in the viewfinder.;16:9, *4:3;85
Lens;0;Settings for the lens.;;76
.Lens type;0;Standard or wide-angle lens. This changes the white shading compensation.;*Std, WA;85
.AutoIris;0;Turns auto iris on or off.;On, *Off;85
.Peak/Average;3;Balance between peak and average video level.;0..99 (64);85
.AutoIris SetPoint;3;Exposure level of the auto iris.;0..99 (35);85
.Mom. Iris SetPoint;3;Set point of the momentary iris.;0..99 (50);85
.RE Iris Comp;0;Compensates the iris level when a range extender is used.;On, *Off;85
.Auto Iris Const;3;Speed of the auto iris.;;85
..AutoIris Gain;3;Response speed. Lower values are slower.;5..10 (5);85
.Ext.Iris;3;Turns extended auto iris on or off. It sets the iris, the gain and the exposure time together.;On, *Off;85
.Ext.Iris Const;3;Limits and speeds of the extended auto iris.;;85
..Gain Speed;S;Speed of the gain in extended auto iris.;1..20 (5);85
..ExpTime Speed;S;Speed of the exposure time in extended auto iris.;1..20 (4);85
..Min. Iris;3;Smallest iris opening for extended auto iris.;F5.6, F8.0, F11.0, *F16.0;85
..Max. Iris;3;Largest iris opening for extended auto iris.;F1.4, *F2.0, F2.8, F4.0, F5.6;85
..Min. ExpTime;3;Shortest exposure time for extended auto iris.;1/100, 1/200, *1/500;85
..Max. Gain (dB);3;Highest gain for extended auto iris.;0..15 (15);85
.Handgrip Zoom;0;Turns the zoom control on top of the handgrip on or off.;*On, Off;85
.Zoom speed;3;Speed of that zoom control.;1..10 (5);85
.Zoom curve;3;How the zoom control reacts.;0..3 (0);85
.Zoom/Focus;0;Local or remote control of zoom and focus. Only with a SuperXpander.;*Loc, Rem;85
.Lens I/F;0;Analog or digital lens interface.;*Analog, Digital;85
.Lens I/F State;0;Status of a digital lens interface.;?OK, NotOK;85
Video;0;Everything that changes the picture.;;77
.Color Temp;2;Colour temperature.;;86
..Colour filter;2;Makes the auto-white memories warmer or colder. The next automatic white balance sets it back to 50.;0..99 (50);86
..Col. Temp Level;2;The current variable colour temperature.;2500..20000 (3200);86
.Detail;2;Detail enhancement.;;86
..Detail;S;Turns detail enhancement on or off.;*On, Off;86
..Level;2;Amount of detail.;0..99 (30);86
..Source Select;3;Signal that the detail is made from.;*R+G, R, G, Y;86
..MORE;3;More detail settings.;;86
...Vert Detail;3;Vertical part of the detail signal.;0..99 (50);86
...Coarse/Fine;3;Coarseness of the detail. 0 is very fine.;0..99 (5);86
...Level;S;Amount of detail.;0..99 (30);86
...Level dep;S;Level where detail starts to work.;0..99 (40);86
...Noise Slicer;S;Level of the noise slicer.;0..99 (10);86
.Soft Detail;2;Less detail on large transitions.;;86
..Soft Detail;2;Turns soft detail on or off.;*On, Off;86
..Level;2;Upper limit of detail for soft detail.;0..99 (70);86
.Knee Detail;3;Detail in the compressed signal above the knee.;*1, 2, 3, 4, Off;86
.Skin;2;Other detail in one colour range, such as skin.;;86
..Skin;2;Turns skin detail on and chooses the memory.;*Off, 1, 2, 1+2;86
..Auto Skin;2;Automatic skin detail.;*On, Off;86
..View;2;Shows the selected skin detail area.;*On, Off;86
..Skin1 Level;2;Detail in skin gate 1.;0..99 (50);86
..Skin2 Level;2;Detail in skin gate 2.;0..99 (50);86
..MORE;3;Colour range of the two skin gates.;;86
...Width1 Red;3;Width of skin gate 1, red.;0..99 (50);86
...Width1 Blue;3;Width of skin gate 1, blue.;0..99 (50);86
...Color1 Red;3;Colour of skin gate 1, red.;0..99 (50);87
...Color1 Blue;3;Colour of skin gate 1, blue.;0..99 (50);87
...Width2 Red;3;Width of skin gate 2, red.;0..99 (50);87
...Width2 Blue;3;Width of skin gate 2, blue.;0..99 (50);87
...Color2 Red;3;Colour of skin gate 2, red.;0..99 (50);87
...Color2 Blue;3;Colour of skin gate 2, blue.;0..99 (50);87
.Flare;S;Flare compensation.;;87
..Flare;S;Turns flare compensation on or off.;*On, Off;87
..Red;S;Flare compensation, red.;0..99 (10);87
..Green;S;Flare compensation, green.;0..99 (15);87
..Blue;S;Flare compensation, blue.;0..99 (25);87
.Black;2;Black levels.;;87
..Blackstretch;3;Level of black stretch. The switch on the left side turns it on.;0..99 (50);87
..Master;2;Master black level.;0..99 (50);87
..MORE;3;Black level per colour.;;87
...Red;3;Black level, red.;0..99 (50);87
...Green;3;Black level, green.;0..99 (50);87
...Blue;3;Black level, blue.;0..99 (50);87
...Master;3;Master black level.;0..99 (50);87
.Gain;2;Video gain.;;87
..Red;2;Gain, red.;0..99 (50);87
..Green;2;Gain, green.;0..99 (50);87
..Blue;2;Gain, blue.;0..99 (50);87
..Range;2;Step size of the gain control.;*3dB, 6dB;87
..Mastergain (dB);2;Video gain in dB, in steps of 0.5 dB.;-6..12 (0)/0.5;87 77
.Knee;2;Compresses the bright parts of the picture.;;87
..Knee;2;Off, variable (manual) or automatic.;*Off, Var, Auto;87
..Knee Type;3;Signal the knee works on: Y is luminance, NAM is the highest of red, green and blue.;*Y, NAM;87
..Slope M;3;Slope of the knee, when Knee is Var.;0..99 (50);87
..Point M;3;Point where the knee starts, when Knee is Var.;0..99 (60);87
..MORE;S;More knee settings.;;87
...Knee Limit;S;Level above which the knee limiter works, when Knee is Var.;0..99 (99);87
...Auto Point;S;Point where the knee starts, when Knee is Auto.;0..30 (30);88
...Auto Ref;S;Slope of the knee, when Knee is Auto.;0..99 (30);88
.Gamma;2;Gamma correction.;;88
..Curve;3;Standard gamma curve.;BBC04, BBC05, BBC06, *ARD, 6xARD, RAI, CCIR, 709-J, 709-S;88 78
..Preset;2;1 is the nominal curve, 2 is a low curve, Lin is a linearised curve, Var is a manual curve.;*1, 2, Lin, Var;88
..Master;3;Gamma, master.;0..99 (76);88
..Red;3;Gamma, red.;0..99 (76);88
..Green;3;Gamma, green.;0..99 (76);88
..Blue;3;Gamma, blue.;0..99 (76);88
.Matrix;2;Colour matrix.;;88
..Matrix;3;Preset for the colour matrix. 1:1 is off. Skin is EBU made better for skin tones. CoolFL is for mixed fluorescent and incandescent light. B/W gives a monochrome picture. XGL is for Asian and Sony reproduction.;EBU, *Skin, B/W, RAI, BBC, 1:1, CoolFL, Var1, Var2, XGL;88
..Saturation;2;Colour saturation.;0..99 (50);88
..R>G;S;Red to green ratio.;0..99 (50);88
..G>R;S;Green to red ratio.;0..99 (50);88
..R>B;S;Red to blue ratio.;0..99 (50);88
..B>R;S;Blue to red ratio.;0..99 (50);88
..G>B;S;Green to blue ratio.;0..99 (50);88
..B>G;S;Blue to green ratio.;0..99 (50);88
..Mat/Gam;S;G/M is first gamma, then matrix. M/G is first matrix, then gamma, advised when matching cameras of other makers.;*G/M, M/G;88
.ColCorr;3;Colour corrector: changes parts of the colour spectrum. Six sets can work at the same time.;;88
..Corrector;3;Turns the colour corrector on or off. All active sets are used.;*Off, On;88
..CC View;3;Shows the selected colour area. Turn it off before going on air. It turns skin detail view off.;*Off, On;89 65
..Set;3;Which of the six sets you change.;*1, 2, 3, 4, 5, 6;89
..Set OnOff;3;Turns the selected set on or off. While it is off, its settings can not be changed.;*Off, On;89
..Color;3;Colour area on the colour wheel, in degrees, in steps of 22.5.;0..337.5 (0)/22.5;89 65
..Width;3;Width of the colour area in degrees. The guide lists three start values: 101, 213 and 337.;22.5..360 (101);89
..Hue;3;Shift of the hue in degrees. The guide lists three start values: 112, 112 and 135.;-180..180 (112);89
..Sat;3;Saturation of the selected colour area.;0..99 (0);89
..Lum;3;Luminance of the selected colour area.;0..99 (0);89
..Name;3;Name of the colour area.;?MG-, MG, MG+, R, R+, YL-, YL, YL+, G-, G, G+, CY, CY+, B-, B, B+;89
..Smoothing;3;Transition between the changed and unchanged colours.;Sharp, *Medium, Smooth;89
..Reset CC;3;Sets all six sets back to their start values.;exec;89
.White limiter;S;Limits the brightest parts of the picture.;;89
..White Limit;S;Turns the white limiter on or off.;Off, *On;89
..Master;S;Luminance level where white limiting occurs.;0..99 (80);89
.Shading;S;White shading compensation.;;89
..White shading;S;Turns white shading compensation on or off.;Off, *On;89
..HSawRed;S;Horizontal sawtooth, red.;0..99 (50);89
..HSawGreen;S;Horizontal sawtooth, green.;0..99 (50);89
..HSawBlue;S;Horizontal sawtooth, blue.;0..99 (50);89
..VSawRed;S;Vertical sawtooth, red.;0..99 (50);89
..VSawGreen;S;Vertical sawtooth, green.;0..99 (50);89
..VSawBlue;S;Vertical sawtooth, blue.;0..99 (50);89
..HParRed;S;Horizontal parameter, red.;0..99 (0);89
..HParGreen;S;Horizontal parameter, green.;0..99 (0);89
..HParBlue;S;Horizontal parameter, blue.;0..99 (0);89
..VParRed;S;Vertical parameter, red.;0..99 (0);90
..VParGreen;S;Vertical parameter, green.;0..99 (0);90
..VParBlue;S;Vertical parameter, blue.;0..99 (0);90
.Freeze;2;Freezes the picture, so you can set up the camera off line.;*Off, On;90
.Noise reduction;2;Digital noise reduction: 1 is low, 2 is medium, 3 is strong. Strong noise reduction can add unwanted artifacts.;*Off, 1, 2, 3;90 61
Install;0;Set-up of the camera.;;79
.Video Mode;3;Format the camera records in. Which modes are listed depends on the camera version.;MODES;91 57 58 59
.Disable Camera;0;Locks the controls on the camera.;*Off, On;91
.Intercom;1;Headset and microphones of the camera operator and the tracker.;;91
..SideTone Level;3;How loud the operators hear themselves in the headset.;0..99 (50);91
..Cam Mic;1;Where the operator's intercom microphone goes. Switch: the switch on the back of the adaptor decides.;Off, *Switch, Track, Prod;91
..Cam Mic Gain;1;Gain of the operator's intercom microphone.;0dB, *40dB;91
..Cam Mic Power;1;+12 V bias tee power for that microphone.;*Off, On;91
..Prod volume;1;Which knob sets the volume of the production channel.;*Front, Rear;91
..Cam PROD;1;Ear for the production channel.;Off, Left, Right, *Both;91
..Cam ENG;1;Ear for the engineering channel.;Off, Left, Right, *Both;91
..Cam PROG;1;Ear for the program channel.;Off, Left, Right, *Both;91
..Cam TRACK;1;Ear for the tracker channel.;Off, Left, Right, *Both;91
..Cam TRACK Level;1;Level of the tracker in the operator's headset.;0..99 (50);91
..Track Mic To;1;Where the tracker's microphone goes.;*Off, Cam, Eng, Prod, All;91
..Track Mic Gain;1;Gain of the tracker's microphone.;0dB, *40dB;91
..Track Mic Power;1;+12 V bias tee power for the tracker's microphone.;*Off, On;91
..Track Source;1;Engineering intercom or the tracker's own microphone in the tracker's headset.;Eng, *Side;91
.Audio;1;The two microphone or line inputs.;;91
..Audio ip mode;1;Channel 1, or channels 1 and 2. Only with a Wireless adaptor.;Ch1, Ch1&2;91
..Audio Gain Mode;1;Loc: the camera sets the audio gain. Ext: the base station sets it.;Loc, *Ext;91
..Audio 1 Source;1;Source of audio channel 1. Only with a Wireless adaptor.;Line, Mic, Mic48, *Front;92
..Audio 1 Level;1;Input gain of channel 1, when Audio Gain Mode is Loc.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, *-64dB;92
..Audio 1 HPF;1;High-pass filter of channel 1, against hum and low noise.;*Off, On;92
..Audio 2 Source;1;Source of audio channel 2. Only with a Wireless adaptor.;Line, Mic, Mic48, *Front;92
..Audio 2 Level;1;Input gain of channel 2, when Audio Gain Mode is Loc.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, *-64dB;92
..Audio 2 HPF;1;High-pass filter of channel 2, against hum and low noise.;*Off, On;92
.Tally;0;Tally lamps.;;92
..Onair Lamp;0;Enable: the tally light on the front of the 7-inch viewfinder follows the tally signal. Disable: it never lights.;*Enable, Disable;92
..Tally Lock;3;Locks some camera controls while the camera is on air.;Off, *On;92
.Reverse Scan;0;Turns the picture around when the camera is used at a rotated angle.;;92 69
..Reverse Scan;0;Turns reverse scan on or off.;*Off, On;92
..Mode;0;Flips the picture horizontally, vertically or both.;*Horiz, Vert, Both;92
.Exposure;1;Settings for the exposure time.;;92
..Lighting;1;Fine adjustment for the frequency of the lamps, when the exposure time is set to 50 Hz or 60 Hz.;-10..10 (0);92 67
..Clean Scan;1;For filming computer screens without bars.;;92 68
...Cl.Scan Mode;1;Normal: the shutter runs, no smear. Extended: the shutter stands still, more accurate, but vertical smear is possible.;Extended, *Normal;92
...Value;1;Clean scan frequency: 50.8 to 125.0 Hz in 50 Hz modes, 61.0 to 150.0 Hz in 60 Hz modes, or the same in milliseconds.;;92
...Units;1;Unit on the display.;*Hz, mSec;92
.Gain Preset;2;The gain behind the positions of the Gain switch.;;92
..Gain - (dB);2;Gain of position -.;*-3dB, -6dB;92
..Gain + (dB);2;Gain of position +.;*3dB, 6dB, 9dB;93
..Gain ++ (dB);2;Gain of position ++.;*6dB, 9dB, 12dB;93
.AutoWhite;S;Automatic white balance.;;93
..Awb Speed;S;Speed of the automatic white balance.;0..99 (4);93
..Awb Gain;S;Gain of the automatic white balance.;0..99 (10);93
.Timing;0;Timing of the output signal.;;93
..H.Phase;0;Horizontal phase of the output signal.;0..99 (50);93
..V-shift;0;Synchronises the camera with DLP projectors, or hides the bar of tube monitors. Only in some video modes.;*Off, On;93
..V-shift Level;0;Video delay from 0 to 1 frame.;0..99 (0);93
.PCI id;S;ID for working from an external PC.;0..8 (1);93
.Main text insert;3;Puts the viewfinder text in the video output of the base station. Auto: when a control panel starts it.;*Auto, On, Off;93
.HD-SDI(B) Video;3;Signal on the HD-SDI(B)/VF connector: the main picture, or the viewfinder picture with markers and text.;Main, *VF;93
.Buttons;0;What the user buttons do.;;93
..Ext2 Assign;0;HD Fiber adaptor only. EXT3: the third picture from the base station shows when you select EXT2.;*EXT2, EXT3;93
..SW1;0;Job of button SW1 on the side.;Call, *EXT1, EXT2;93
..SW1 Control;0;Works while you hold it, or switches with each press.;*Mom., Alt.;93
..SW2;0;Job of button SW2 on the side. EIris is extended auto iris, FocAst is focus assist.;EIris, FocAst, EXT1, *EXT2;93
..SW2 Control;0;Works while you hold it, or switches with each press.;*Mom., Alt.;93
..VTR Start;1;Job of the VTR start button on the front.;*PROD, ENG, Zoom, EXT1, EXT2;94
..VTR St. Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;94
..VTR Lens;1;Job of the VTR button on the lens.;*PROD, ENG, Zoom, EXT1, EXT2;94
..VTR L. Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;94
..RET Lens;1;Job of the RET button on the lens.;*Zoom, EXT, FocAst;94
..RET Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;94
..RET2 Switch;1;Job of the RET2 button on the lens.;Zoom, *EXT;94
..RET2 Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;94
..2" VF Option;1;Job of the Option switch on the 2-inch viewfinder.;*None, Disab;94
..Handgrip Left;1;Intercom channel of the left button under the handgrip.;*PROD, ENG;94
.Fan Operation;3;The two fans.;;94
..Head Fan;3;Fan in the camera head. It turns itself on after 120 minutes or when it gets too hot.;Off, *On;94
..Adaptor Fan;3;Fan in the adaptor. It turns itself on after 120 minutes or when it gets too hot.;Off, *On;94
Files;0;Stores and recalls settings.;;80
.Store scenefile;2;Stores the picture settings.;;95
..FileSelect;2;File to store in: the standard file, one in the camera, one on the card, or a new file.;Standard, SCam1..4, SCard1..20, <new file>;95
..Store;2;Stores the current picture settings in the selected file.;exec;95
.Recall scenefile;1;Brings back stored picture settings.;;95
..FileSelect;1;File to recall.;Standard, SCam1..4, SCard1..20, <new file>;95
..Recall;1;Recalls the selected file and overwrites the current picture settings.;exec;95
.Store oper.file;1;Stores the operator settings.;;95
..FileSelect;1;File to store in.;Standard, OCam1..4, OCard1..20, <new file>;95
..Store;1;Stores the current settings in the selected operator file.;exec;95
.Recall oper.file;1;Brings back stored operator settings.;;95
..FileSelect;1;File to recall.;Standard, OCam1..4, OCard1..20, <new file>;95
..Recall;1;Recalls the selected file and overwrites the current operator settings.;exec;95
.Attributes;2;Protects a file.;;95
..FileSelect;2;File to change.;?the available files;95
..FileName;2;Name of the selected file.;?the file name;95
..Attribute;2;R/W is read and write, R is read only.;*R/W, R;95
.Card;2;The camera card.;;95
..Name;2;Name of the card.;?the card name;95
..Cardtype;2;Type of the inserted card.;?None, Storage, Owner, Serv 1, Serv 2, Unknown;95
..Free (%);2;Free space on the card.;?0 to 99;95
..Num Files;2;Number of files on the card.;?0 to 255;95
..Card Attr;2;Name and format of the card.;;95
...Cardname;2;Changes the name of the card.;?the card name;95
...Format card;3;Formats the card.;exec;95
..Files;2;The files on the card.;;95
...Select;2;Selects a file on the card.;?SCard1 to SCard2, OCard1 to OCard10;95
...Delete;2;Deletes the selected file.;exec;95
...Filename;2;Changes the name of the selected file.;?the name;95
...Attribute;2;R/W is read and write, R is read only.;*R/W, R;95
Security;0;Access to the camera. You need the owner's card or the PIN code.;;80 96
.Installed level;0;User level the camera starts with. Higher levels show more menu items.;User 0, User 1, User 2, *User 3;96 80
.Cur. user level;0;The current user level.;?No Oper, User 0, User 1, User 2, User 3, Serv 1;96
.PIN Code;0;Four-digit code for access. It leaves the factory as 0000, and Grass Valley strongly advises the owner to change it.;?four digits;96 54
.Customer files;0;Your own standard files.;;96
..Store Cust. Scene;0;Stores the current picture settings as the customer scene file.;exec;96
..Cust. Scene attrib.;0;R/W is read and write, R is read only.;R/W, *R;96
..Store Cust.Oper;0;Stores the current operator settings as the customer operator file.;exec;96
.Green button;0;What the green Standard file button recalls.;;96
..Standard;0;Factory defaults or the customer file.;*Fact, Cust;96
..Scene file;0;Recalls the scene file with the green button.;*Yes, No;96
..Operator file;0;Recalls the operator file with the green button.;Yes, *No;96
.Factory Defaults;S;Sets every function of the camera back to the factory defaults.;exec;96
Diagnostics;0;The state of the camera. You can not change values here.;;81 97
.Communication;2;Connection with the base station and control panels.;;97
..BS Connected;2;Base station connected.;?Yes, No;97
..C2IP Panels;2;Number of C2IP control panels connected.;?0 to 99;97
.Transmission;0;The fibre connection.;;97
..BS->CAM;0;From base station to camera.;;97
...Signal Status;0;State of the optical signal.;?OK, Critic, Error, NoSig;97
...RX Margin (dB);0;Optical margin.;?-100 to 100;97
..CAM->BS;0;From camera to base station.;;97
...Signal Status;0;State of the optical signal.;?OK, Critic, Error, NoSig;97
...RX Margin (dB);0;Optical margin.;?-100 to 100;97
..Transm. Details;S;Details of the optical module.;;97
...Opt. Module;S;Type of the optical module.;?Unknown, FTLF1424P2;97
...RX Power (uW);S;Received optical power in microwatts.;?0 to 65535;97
...RX Power (dBm);S;Received optical power in dBm.;?-100 to 100;97
...TX Power (uW);S;Transmitted optical power in microwatts.;?0 to 65535;97
...TX Power (dBm);S;Transmitted optical power in dBm.;?-100 to 100;97
...Module Temp (C);S;Temperature in the module, Celsius.;?-40 to 125;97
...Module Temp (F);S;Temperature in the module, Fahrenheit.;?-40 to 125;97
...Optical Signal;S;Optical connection.;?OK, Loss;97
...RX Locked;S;Lock of the received signal.;?No, Yes;97
...Frame Locked;S;Lock of the frame.;?No, Yes;97
.Cam. Config;2;Configuration of the camera system.;?INVALID, 4000MK2, 5000, 6000, 6200, 8000;97
.Camera ID;2;Identification code of the camera.;?a code;97
.Camera Number;2;Number of the camera in the network.;?0 to 99;97
.Adaptor type;2;Type of the attached adaptor.;?None, Triax, Fiber, Wireless, NonTriax;97
.Sensor Voltage;2;Voltage of the sensors.;?OK, NotOK;97
.Shutter Run;2;State of the shutter.;?Run, Off;97
.Front Power;2;Power of the imager front.;?OK, NotOK;97
.Y Carrier;2;State of the Y carrier.;?OK, NotOK;97
.Cam. 12NC;2;Last four digits of the 12NC of the camera.;?four digits;97
.Cam. Version;S;Version of the camera.;?the version;97
.Cam. Status;2;Status of the camera.;?0 to 99;98
.Adap. 12NC;2;Last four digits of the 12NC of the adaptor.;?four digits;98
.Adap. Version;S;Version of the adaptor.;?the version;98
.Adap. Status;2;Status of the adaptor.;?0 to 99;98
.Cam Temp;2;Temperatures and fans.;;98
..Head temp C;2;Temperature of the camera head, Celsius.;?-55 to 128;98
..Head temp F;2;Temperature of the camera head, Fahrenheit.;?-67 to 262;98
..Head fan (V);2;Voltage of the head fan.;?a voltage;98
..Head fan;2;State of the head fan.;?Off, Var;98
..Adaptor temp C;2;Temperature of the adaptor, Celsius.;?-55 to 128;98
..Adaptor temp F;2;Temperature of the adaptor, Fahrenheit.;?-67 to 262;98
..Adaptor fan;2;State of the adaptor fan.;?Off, Var;98
..Adaptor fan (V);2;Voltage of the adaptor fan.;?a voltage;98
.PCB Status;2;State of one circuit board.;;98
..Board;2;Board to look at.;DVP, SyncM, PPG, PPGsb, SeDa, LSP, RCB, PrePr, FSP, *DaCam, FrDri, DacOu, FwDri, Front;98
..Board PID;2;Product ID of the board.;?an ID;98
..Board 12NC;2;Last four digits of the 12NC of the board.;?four digits;98
..Board Status;2;Hardware state of the board.;?0 to 99;98
..BootSw Ver.;2;Version of the boot software.;?0 to 99;98
..FPGA Ver.;2;Version of the FPGA.;?0 to 99;98
..Firmw 12NC;2;Last four digits of the 12NC of the firmware.;?four digits;98
..Firmw Status;2;State of the firmware.;?0 to 99;98
..Firmw Version;S;Version of the firmware.;?0 to 99;98
..Softw 12NC;2;Last four digits of the 12NC of the software.;?four digits;98
..Softw Status;2;State of the software.;?0 to 99;98
..Softw Version;S;Version of the software.;?0 to 99;98
.System Status;2;Configuration of each part of the system.;;98
..System;2;Configuration of the system.;?Unknown, HD, HD-HS, SD, Illegal;98
..Camera;2;Configuration of the camera.;?Unknown, HD, HD-HS, SD, Illegal;98
..Head HW;2;Hardware of the camera head.;?Unknown, HD, HD-HS, SD, Illegal;99
..Adaptor;2;Configuration of the adaptor.;?Unknown, HD, HD-HS, SD, Illegal;99
..Basestation;2;Configuration of the base station.;?Unknown, HD, HD-HS, SD, Illegal;99
Service;0;For a service engineer.;;82 100
.Test Signal;3;Test signals.;;100
..Test Signal;3;Turns the video test signal on or off.;*Off, On;100
..Test Input;S;Point where the test signal goes in.;DacO, *DVP;100
..Test Select;3;Waveform of the test signal at DVP.;*SawT, Step;100
..Test Select;S;Waveform of the test signal at DAC O.;*SawT, Bars;100
.LPC;S;Leaking Pixel Correction.;Off, *On;100
.BPC;S;Black Pixel Correction.;Off, *On;100
.Calibrations;S;Calibration.;;100
..3200K;S;Runs the 3200 K calibration.;*Off, On;100
..3200K Reset;S;Resets the 3200 K calibration to factory or customer values.;*Fact, Cust;100
.H-Phase Front;S;Horizontal phase of the front.;0..255 (128);100`;
/* video modes per version, from the tables on pages 58 and 59 */
const LDKV={wc:['1080p50','1080p59','1080i50','1080i59','720p50','720p59','720p50-25','720p59-23','720p59-29','1080psf23','1080i59-23','1080psf24','1080psf25','1080psf29'],ent:['1080i50','1080i59','720p50','720p59'],i4000:['1080i50','1080i59'],p4000:['720p50','720p59']};
const LDKR={n:'MAIN',kids:[]};
{const st=[LDKR];LDKT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v:v=='MODES'?LDKV.wc.join(', '):v,modes:v=='MODES',id,up,kids:null,p:p.split(' ')};
 (up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDKL={0:'User 0',1:'User 1',2:'User 2',3:'User 3',S:'Service'};
const LDKO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1):v=='exec'?'Carries out the action':v.replace(/\*(\S.*?)(?=,|$)/,'$1 (start value)').replace(/\/([\d.]+)$/,', steps of $1').replace('..',v.includes('Cam1')||v.includes('.. ')?'..':' to ').replace(/\((-?[\d.]+)\)/,'(start value $1)');
const LDKM=v=>LDKR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' User level: '+LDKL[k.lv]+'.',opts:k.modes?LDKV[v].join(', '):LDKO(k.v),p:k.p,go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
const LDKF=path=>{let o=LDKR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
