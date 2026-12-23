/* System menu of the LDK 8000: user's guide v3.0 (November 2007), pages 78 to 93.
   One line per item: dots = depth; name;user level;what it does;values;page.
   Values: "a, *b, c" = choice with b as start value; "0..99 (50)" = range with start value; "exec" = carries out; "?x" = read only, x = what it can show.
   Names, values, levels and start values (bold in the guide) were read from the tables by script. */
const LDKT=`
VF;0;How things look in the viewfinder.;;72 78
.VF Monitoring;2;Which signal you see in the viewfinder.;*Y, R, G, B, -G, R-G, B-G;78
.VF detail;0;Extra sharpness in the viewfinder.;;78
..VF detail;0;Turns viewfinder detail on or off. Boost adds more detail.;Off, *On, Boost;78
..Level;0;Amount of viewfinder detail.;0..99 (50);78
.Focus assist;0;Adds a crawling effect to the areas in focus, to help you focus.;*Off, On;78
.Zebra;0;Stripes over parts of the picture above a set video level.;;78
..Zebra;0;Turns the zebra on or off.;*Off, On;78
..Zebra Mode;3;Level: stripes in areas brighter than the set level. Band: stripes in a 2.5% band around the set level.;*Level, Band;78
..Zebra Level (%);3;Video level at which the zebra shows. Above 100% it shows overexposed areas.;0..117 (90);78
..Zebra Contrast;3;Contrast of the stripes.;0..99 (15);78
.Center Cross;0;Marks the centre of the picture.;*Off, On;78
.QoS bar;0;Quality of Service bar. Only with a Wireless adapter.;*Off, On;78
.Iris ind.;0;Shows the F-stop of the lens.;*Off, On;79
.Focus ind.;0;Shows the focus distance: 0 is close-up, 99 is infinity.;*Off, On;79
.Zoom ind.;0;Shows the zoom position, if the lens supports it: 0 is wide, 99 is tele.;*Off, On;79
.Box downright;0;What shows at the bottom right of the viewfinder: nothing, or the selected optical filter.;*Off, Fltr;79
.Safe area;0;Marks the area that is 80% of the whole viewfinder picture.;*Off, On;79
.Safe area type;0;Aspect ratio of the safe area marker.;*16:9, 15:9, 14:9, 4:3;79
.Marker;0;Turns the cadre marker on or off.;*Off, On;79
.Marker type;0;Aspect ratio of the cadre marker.;15:9, 14:9, *4:3;79
.Marker style;0;Dotted lines, shaded areas, or both.;*Dot, Shad, Both;79
.Marker shading;0;Shad is a transparent area, Black is a black area. For the marker styles Shad and Both.;*Shad, Black;79
.Ind. white;2;White level of the characters: 0 is low, 99 is high.;0..99 (70);79
.Ind. black;2;Shading behind the characters: 0 is black, 99 is no shading.;0..99 (30);79
.Display;2;Keeps the menu on the screen, or lets it disappear after a set time.;On, *Time;79
.Menu time;3;How long the menu stays when Display is set to Time. The guide gives no unit.;3..30 (10);79
.Rotary Speed;3;Sensitivity of the menu rotary control.;1..10 (5);79
.Notch EXT;0;External notch filter.;*Off, On;79
.EXT AspectRatio;0;Aspect ratio of the external picture in the viewfinder.;16:9, *4:3;79
Lens;0;Settings for the lens.;;73 80
.Lens type;0;Standard or wide-angle lens. This changes the white shading compensation.;*Std, WA;80
.AutoIris;0;Turns auto iris on or off.;*Off, On;80
.Peak/Average;3;Balance between peak and average video level.;0..99 (64);80
.AutoIris SetPoint;3;Exposure level of the auto iris.;0..99 (35);80
.Mom.Iris SetPoint;3;Set point of the momentary iris.;0..99 (50);80
.RE Iris Comp;0;Compensates the iris level when a range extender is used.;*Off, On;80
.AutoIris Const;3;Speed of the auto iris.;;80
..AutoIris Gain;3;Response speed. Lower values are slower.;5..10 (5);80
.Ext.Iris Const;3;Limits and speeds of the extended auto iris.;;80
..Gain Speed;S;Speed of the gain in extended auto iris.;1..20 (5);80
..ExpTime Speed;S;Speed of the exposure time in extended auto iris.;1..20 (4);80
..Min. Iris;3;Smallest iris opening for extended auto iris.;F5.6, F8.0, F11.0, *F16.0;80
..Max. Iris;3;Largest iris opening for extended auto iris.;F1.4, *F2.0, F2.8, F4.0, F5.6;80
..Min. ExpTime;3;Shortest exposure time for extended auto iris.;1/100, 1/200, *1/500;80
..Max. Gain (dB);3;Highest gain for extended auto iris.;0..15 (15);80
.Handgrip Zoom;0;Turns the zoom control on top of the handgrip on or off.;Off, *On;80
.Zoom speed;3;Speed of that zoom control.;1..10 (5);80
.Zoom curve;3;How the zoom control reacts.;0..3 (0);80
.Zoom/Focus;0;The guide lists this line without an explanation.;*Loc, Rem;80
.Lens I/F;0;Analog or digital lens interface.;*Analog, Digital;80
.Lens I/F State;0;Status of a digital lens interface.;?OK, NotOK;80
Video;2;Everything that changes the picture.;;74 81
.Colour temp;2;Colour temperature.;;81
..Colour Filter;2;Makes the auto-white memories warmer or colder. The next automatic white balance sets it back to 50.;0..99 (50);81
..Col. Temp Level;2;The current variable colour temperature.;2000..21000 (3200);81
.Detail;2;Detail enhancement.;;81
..Detail;S;Turns detail enhancement on or off.;Off, *On;81
..Level;2;Amount of detail.;0..99 (30);81
..Source Select;3;Signal that the detail is made from.;*R+G, R, G, Y;81
..<more>;3;More detail settings.;;81
...Vert Detail;3;Vertical part of the detail signal.;0..99 (50);81
...Coarse/Fine;3;Coarseness of the detail. 0 is very fine.;0..99 (5);81
...Level;S;Amount of detail.;0..99 (30);81
...Level dep;S;Level where detail starts to work.;0..99 (40);81
...Noise Slicer;S;Level of the noise slicer.;0..99 (10);81
.Soft Detail;2;Less detail on large transitions.;;81
..Soft Detail;2;Turns soft detail on or off.;Off, *On;81
..Level;2;Upper limit of detail for soft detail.;0..99 (70);81
.Knee Detail;3;Detail in the compressed signal above the knee.;*Off, 1, 2, 3, 4;81
.Skin;2;Other detail in one colour range, such as skin.;;81
..Skin;2;Turns skin detail on and chooses the memory.;*Off, 1, 2, 1+2;81
..Auto Skin;2;Automatic skin detail.;*Off, On;81
..View;2;Shows the selected skin detail area.;*Off, On;81
..Skin Level;2;Amount of detail in the selected colour range. Below 50 is softer, above 50 is sharper.;0..99 (50);81
..<more>;3;Colour range of the two skin gates.;;81
...Width1 Red;3;Width of skin gate 1, red.;0..99 (50);81
...Width1 Blue;3;Width of skin gate 1, blue.;0..99 (50);81
...Color1 Red;3;Colour of skin gate 1, red.;0..99 (50);81
...Color1 Blue;3;Colour of skin gate 1, blue.;0..99 (50);81
...Width2 Red;3;Width of skin gate 2, red.;0..99 (50);82
...Width2 Blue;3;Width of skin gate 2, blue.;0..99 (50);82
...Color2 Red;3;Colour of skin gate 2, red.;0..99 (50);82
...Color2 Blue;3;Colour of skin gate 2, blue.;0..99 (50);82
.Flare;S;Flare compensation.;;82
..Flare;S;Turns flare compensation on or off.;Off, *On;82
..Red;S;Flare compensation, red.;0..99 (10);82
..Green;S;Flare compensation, green.;0..99 (15);82
..Blue;S;Flare compensation, blue.;0..99 (25);82
.Black;2;Black levels.;;82
..Blackstretch;3;Level of black stretch. The guide contradicts itself: page 60 says above 50 gives more detail in the shadows, page 82 says above 50 is black press.;0..99 (50);82
..Master;2;Master black level.;0..99 (50);82
..<more>;3;Black level per colour.;;82
...Red;3;Black level, red.;0..99 (50);82
...Green;3;Black level, green.;0..99 (50);82
...Blue;3;Black level, blue.;0..99 (50);82
...Master;3;Master black level.;0..99 (50);82
.Gain;2;Video gain.;;82
..Red;2;Gain, red.;0..99 (50);82
..Green;2;Gain, green.;0..99 (50);82
..Blue;2;Gain, blue.;0..99 (50);82
..Range;2;Step size of the gain control.;*3dB, 6dB;82
..Mastergain (dB);2;Shows the current gain in dB.;?the gain in dB;82
.Knee;2;Compresses the bright parts of the picture.;;82
..Knee;2;Off, variable (manual) or automatic.;*Off, Var, Auto;82
..Knee Type;3;Signal the knee works on: Y is luminance, NAM is the highest of red, green and blue.;*Y, NAM;82
..Slope M;3;Slope of the knee, when Knee is Var.;0..99 (50);82
..Point M;3;Point where the knee starts, when Knee is Var.;0..99 (60);82
..<more>;S;More knee settings.;;82
...Knee Limit;S;Level above which the knee limiter works.;0..99 (99);82
...Desat;S;Knee desaturation.;*Off, On;82
...Desat Level;S;Amount of desaturation, when Knee is Var and Desat is on.;0..99 (50);83
...Auto Point;S;Point where the knee starts, when Knee is Auto.;0..30 (30);83
...Auto Ref;S;Slope of the knee, when Knee is Auto.;0..99 (30);83
.Gamma;2;Gamma correction.;;83
..Curve;3;Standard gamma curve. The table marks no start value, the overview on page 74 gives ARD.;BBC04, BBC05, BBC06, ARD, 6xARD, RAI, CCIR, 709-J, 709-S;83
..Preset;2;1 is the nominal curve, 2 is a low curve, Lin is a linearised curve, Var is a manual curve.;*1, 2, Lin, Var;83
..Master;3;Gamma, master.;0..99 (76);83
..Red;3;Gamma, red.;0..99 (76);83
..Green;3;Gamma, green.;0..99 (76);83
..Blue;3;Gamma, blue.;0..99 (76);83
.Matrix;2;Colour matrix.;;83
..Matrix;3;Preset for the colour matrix. 1:1 is off. EBU is the true colour matrix. Skin is made for skin tones. RAI matches Sony cameras, says the guide. CoolFL is for mixed fluorescent and incandescent light. B/W gives a monochrome picture.;EBU, *Skin, B/W, RAI, BBC, 1:1, CoolFL, Var1, Var2;83
..Saturation;2;Colour saturation.;0..99 (50);83
..R>G;S;Red to green ratio.;0..99 (50);83
..G>R;S;Green to red ratio.;0..99 (50);83
..R>B;S;Red to blue ratio.;0..99 (50);83
..B>R;S;Blue to red ratio.;0..99 (50);83
..G>B;S;Green to blue ratio.;0..99 (50);83
..B>G;S;Blue to green ratio.;0..99 (50);83
..Mat/Gam;S;G/M is first gamma, then matrix. M/G is first matrix, then gamma.;*G/M, M/G;83
.White limiter;S;Limits the brightest parts of the picture.;;83
..White limit;S;Turns the white limiter on or off.;Off, *On;83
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
..VParRed;S;Vertical parameter, red.;0..99 (0);84
..VParGreen;S;Vertical parameter, green.;0..99 (0);84
..VParBlue;S;Vertical parameter, blue.;0..99 (0);84
.Freeze;2;Freezes the picture, so you can set up the camera off line.;*Off, On;84
Install;0;Set-up of the camera.;;75 85
.Video mode;3;Format the camera records in. Which modes are listed depends on the camera version.;MODES;85
.Disable Camera;0;Locks the controls on the camera.;*Off, On;85
.Intercom;1;Headset and microphones of the camera operator and the tracker.;;85
..SideTone Level;3;How loud the operators hear themselves in the headset.;0..99 (50);85
..Cam Mic;1;Where the operator's intercom microphone goes. Switch: the switch on the back of the adapter decides.;Off, *Switch, Track, Prod;85
..Cam Mic Gain;1;Gain of the operator's intercom microphone.;0dB, *40dB;85
..Cam Mic Power;1;+48 V phantom power for that microphone.;*Off, On;85
..Prod volume;1;Which knob sets the volume of the production channel.;*Front, Rear;85
..Cam PROD;1;Ear for the production channel.;Off, Left, Right, *Both;85
..Cam ENG;1;Ear for the engineering channel.;Off, Left, Right, *Both;85
..Cam PROG;1;Ear for the program channel.;Off, Left, Right, *Both;85
..Cam TRACK;1;Ear for the tracker channel.;Off, Left, Right, *Both;85
..Cam TRACK Level;1;Level of the tracker in the operator's headset.;0..99 (50);85
..Track Mic To;1;Where the tracker's microphone goes.;*Off, Cam, Eng, Prod, All;85
..Track Mic Gain;1;Gain of the tracker's microphone.;0dB, *40dB;85
..Track Mic Power;1;+48 V phantom power for the tracker's microphone.;*Off, On;85
..Track Source;1;Engineering intercom or the tracker's own microphone in the tracker's headset.;Eng, *Side;85
.Audio;1;The two microphone or line inputs.;;85
..Audio ip mode;1;Channel 1, or channels 1 and 2.;Ch1, Ch1&2;85
..Audio Gain Mode;1;Loc: the camera sets the audio gain. Ext: the base station sets it.;Loc, *Ext;85
..Audio 1 Source;1;Source of audio channel 1.;Line, Mic, Mic48, *Front;85
..Audio 1 Level;1;Input gain of channel 1, when Audio Gain Mode is Loc.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, *-64dB;86
..Audio 1 HPF;1;High-pass filter of channel 1, against hum and low noise.;*Off, On;86
..Audio 2 Source;1;Source of audio channel 2.;Line, Mic, Mic48, *Front;86
..Audio 2 Level;1;Input gain of channel 2, when Audio Gain Mode is Loc.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, *-64dB;86
..Audio 2 HPF;1;High-pass filter of channel 2, against hum and low noise.;*Off, On;86
.Tally;0;Tally lamps.;;86
..Onair Lamp;0;Enable: the tally light on the front of the 7-inch viewfinder follows the tally signal. Disable: it never lights.;*Enable, Disable;86
..Tally Lock;3;Locks some camera controls while the camera is on air.;Off, *On;86
.Reverse Scan;0;Turns the picture around when the camera is used at a rotated angle.;;86
..Reverse Scan;0;Turns reverse scan on or off.;*Off, On;86
..Mode;0;Flips the picture horizontally, vertically or both.;*Horiz, Vert, Both;86
.Exposure;1;Settings for the exposure time.;;86
..Lighting;1;Fine adjustment for the frequency of the lamps, when the exposure time is set to 50 Hz or 60 Hz. Not in the high-speed video modes.;-10..10 (0);86
..Clean Scan;1;For filming computer screens without bars.;;86
...Cl.Scan Mode;1;Normal: the shutter runs, no smear. Extended: the shutter stands still, more accurate, but vertical smear is possible.;Extended, *Normal;86
...Value;1;Clean scan frequency: 50.6 to 103.1 Hz in 50 Hz modes, 54.7 to 121.5 Hz in 60 Hz modes, 122.0 to 200.0 Hz in high-speed modes.;;86
...Units;1;Unit on the display.;*Hz, mSec;86
.Gain Preset;2;The gain behind the positions of the Gain switch.;;86
..Gain - (dB);2;Gain of position -.;*-3dB, -6dB;86
..Gain + (dB);2;Gain of position +.;*3dB, 6dB, 9dB;86
..Gain ++ (dB);2;Gain of position ++.;*6dB, 9dB, 12dB;87
..Gain +++ (dB);S;Gain of position +++. Page 54 says it is always 12 dB.;*12dB, 15dB, 18dB;87
.AutoWhite;S;Automatic white balance.;;87
..Awb Speed;S;Speed of the automatic white balance.;0..99 (4);87
..Awb Gain;S;Gain of the automatic white balance.;0..99 (10);87
.Timing;0;Timing of the output signal.;;87
..H.Phase;0;Horizontal phase of the CVBS output.;0..99 (50);87
..V-Shift;0;Synchronises the camera with DLP projectors, or hides the bar of tube monitors. Only in some video modes.;*Off, On;87
..V-Shift Level;0;Video delay from 0 to 1 frame.;0..99 (0);87
.Private Data;0;Uses the tracker intercom channel for data: C->B from camera to base station, B->C back, B<>C both ways. Off: the channel carries the tracker microphone.;*Off, C->B, B->C, B<>C;87
.PCI id;S;ID for working from an external PC.;0..8 (1);87
.Buttons;0;What the user buttons do.;;87
..SW1;0;Job of button SW1 on the side.;Call, *EXT1, EXT2;87
..SW1 Control;0;Works while you hold it, or switches with each press.;*Mom., Alt.;87
..SW2;0;Job of button SW2 on the side. EIris is extended auto iris, FocAst is focus assist.;EIris, FocAst, EXT1, *EXT2;87
..SW2 Control;0;Works while you hold it, or switches with each press.;*Mom., Alt.;87
..VTR Start;1;Job of the VTR start button on the front.;*PROD, ENG, Zoom, EXT1, EXT2;87
..VTR St. Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;87
..VTR Lens;1;Job of the VTR button on the lens.;*PROD, ENG, Zoom, EXT1, EXT2;88
..VTR L. Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;88
..RET Lens;1;Job of the RET button on the lens.;*Zoom, EXT;88
..RET Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;88
..RET2 Switch;1;Job of the RET2 button on the lens.;Zoom, *EXT;88
..RET2 Control;1;Works while you hold it, or switches with each press.;*Mom., Alt.;88
..Handgrip Left;1;Intercom channel of the left button under the handgrip.;*PROD, ENG;88
.Fan Operation;3;The two fans.;;88
..Head Fan;3;Fan in the camera head. It turns itself on after 120 minutes or when it gets too hot.;Off, *On;88
..Adapter Fan;3;Fan in the adapter. It turns itself on after 120 minutes or when it gets too hot.;Off, *On;88
Files;1;Stores and recalls settings.;;76 89
.Store scenefile;2;Stores the picture settings.;;89
..FileSelect;2;File to store in: the standard file, one in the camera, one on the card, or a new file.;Standard, SCam1..4, SCard1..20, <new file>;89
..Store;2;Stores the current picture settings in the selected file.;exec;89
.Recall scenefile;1;Brings back stored picture settings.;;89
..FileSelect;1;File to recall.;Standard, SCam1..4, SCard1..20, <new file>;89
..Recall;1;Recalls the selected file and overwrites the current picture settings.;exec;89
.Store oper.file;1;Stores the operator settings.;;89
..FileSelect;1;File to store in.;Standard, OCam1..4, OCard1..20, <new file>;89
..Store;1;Stores the current settings in the selected operator file.;exec;89
.Recall oper.file;1;Brings back stored operator settings.;;89
..FileSelect;1;File to recall.;Standard, OCam1..4, OCard1..20, <new file>;89
..Recall;1;Recalls the selected file and overwrites the current operator settings.;exec;89
.Attributes;2;Protects a file.;;89
..FileSelect;2;File to change.;?the available files;89
..FileName;2;Name of the selected file.;?the file name;89
..Attribute;2;R/W is read and write, R is read only.;*R/W, R;89
.Card;2;The camera card.;;89
..Name;2;Name of the card.;?the card name;89
..Type;2;Type of the inserted card.;?None, Storage, Owner, Serv 1, Serv 2, Unknown;89
..Free (%);2;Free space on the card.;?0 to 99;89
..Num Files;2;Number of files on the card.;?0 to 255;89
..Card Atrr;2;Name and format of the card.;;89
...Cardname;2;Changes the name of the card.;?the card name;89
...Format card;3;Formats the card.;exec;89
..Files;2;The files on the card.;;89
...Select;2;Selects a file on the card.;?SCard1 to SCard2, OCard1 to OCard10;89
...Delete;2;Deletes the selected file.;exec;89
...Filename;2;Changes the name of the selected file.;?the name;89
...Attribute;2;R/W is read and write, R is read only.;*R/W, R;89
Security;0;User levels, PIN code and standard files.;;77 90
.Installed level;0;User level the camera starts with. Higher levels show more menu items.;User 0, User 1, User 2, *User 3;90
.Cur. user level;0;The current user level.;?No Oper, User 0, User 1, User 2, User 3, Serv 1;90
.PIN Code;0;Four-digit code. This table says it opens the Serv 1 level, page 70 says it opens the Security menu. It leaves the factory as 0000, and Grass Valley strongly advises the owner to change it.;?four digits, 0000 from the factory;90
.Customer files;0;Your own standard files.;;90
..Store Cust. Scene;0;Stores the current picture settings as the customer scene file.;exec;90
..Cust. Scene attrib.;0;R/W is read and write, R is read only.;R/W, *R;90
..Store Cust.Oper;0;Stores the current operator settings as the customer operator file.;exec;90
.Green button;0;What the green Standard file button recalls.;;90
..Standard;0;Factory defaults or the customer file.;*Fact, Cust;90
..Fact. Filetype;0;Type of factory file: standard, or the LDK 8000 defaults.;*Std, 8000;90
..Scene file;0;Recalls the scene file with the green button.;*Yes, No;90
..Operator file;0;Recalls the operator file with the green button.;Yes, *No;90
Diagnostics;2;The state of the camera. Nothing can be changed here.;;77 91
.Communication;2;Connection with the base station and control panels.;;91
..BS Connected;2;Base station connected.;?Yes, No;91
..C2IP Panels;2;Number of C2IP control panels connected.;?0 to 99;91
..DTCP;3;Counters of the data connection.;;91
...Packets Recv;3;Packets received.;?0 to 65535;91
...Packets Sent;3;Packets sent.;?0 to 65535;91
...Frame Errors;3;Frame errors.;?0 to 65535;91
...Checksum Errors;3;Checksum errors.;?0 to 65535;91
.Cam. Config;2;Configuration of the camera system.;?INVALID, 4000MK2, 5000, 6000, 6200, 8000, SportCam;91
.Camera ID;2;Identification code of the camera.;?an ID;91
.Camera Number;2;Number of the camera in the network.;?0 to 99;91
.Adaptor type;2;Type of the attached adapter.;?None, Triax, Fiber, Wireless, NonTriax;91
.Sensor Voltage;2;Voltage of the sensors.;?OK, NotOK;91
.Shutter Run;2;State of the shutter.;?Run, Off;91
.Front Power;2;Power of the imager front.;?OK, NotOK;91
.Y Carrier;2;State of the Y carrier.;?OK, NotOK;91
.Cam. 12NC;2;Last four digits of the 12NC of the camera.;?four digits;91
.Cam. Version;S;Version of the camera.;?the version;91
.Cam. Status;2;Status of the camera.;?0 to 99;91
.Adap. 12NC;2;Last four digits of the 12NC of the adapter.;?four digits;91
.Adap. Version;S;Version of the adapter.;?the version;91
.Adap. Status;2;Status of the adapter.;?0 to 99;91
.Cam. Temp;2;Temperatures and fans.;;91
..Head temp C;2;Temperature of the camera head, Celsius.;?-55 to 128;91
..Head temp F;2;Temperature of the camera head, Fahrenheit.;?-67 to 262;91
..Head fan;2;State of the head fan.;?Off, Low, Med, High, Max;91
..Adaptor temp C;2;Temperature of the adapter, Celsius.;?-55 to 128;91
..Adaptor temp F;2;Temperature of the adapter, Fahrenheit.;?-67 to 262;91
..Adaptor fan;2;State of the adapter fan.;?Off, Low, Med, High, Max;91
.PCB Status;2;State of one circuit board.;;91
..Board;2;Board to look at.;DVP, SyncM, PPG, PPGsb, SeDa, LSP, RCB, PrePr, FSP, *DaCam, FrDri, DacOu, FwDri, Front;91
..Board PID;2;Product ID of the board.;?an ID;92
..Board 12NC;2;Last four digits of the 12NC of the board.;?four digits;92
..Board Status;2;Hardware state of the board.;?0 to 99;92
..BootSw Ver.;2;Version of the boot software.;?0 to 99;92
..FPGA Ver.;2;Version of the FPGA.;?0 to 99;92
..Firmw 12NC;2;Last four digits of the 12NC of the firmware.;?four digits;92
..Firmw Status;2;State of the firmware.;?0 to 99;92
..Firmw Version;S;Version of the firmware.;?0 to 99;92
..Softw 12NC;2;Last four digits of the 12NC of the software.;?four digits;92
..Softw Status;2;State of the software.;?0 to 99;92
..Softw Version;S;Version of the software.;?0 to 99;92
.System Status;2;Configuration of each part of the system.;;92
..System;2;Configuration of the system.;?Unknown, HD, HD-HS, SD, Illegal;92
..Camera;2;Configuration of the camera.;?Unknown, HD, HD-HS, SD, Illegal;92
..Head HW;2;Hardware of the camera head.;?Unknown, HD, HD-HS, SD, Illegal;92
..Adaptor;2;Configuration of the adapter.;?Unknown, HD, HD-HS, SD, Illegal;92
..Basestation;2;Configuration of the base station.;?Unknown, HD, HD-HS, SD, Illegal;92
Service;3;For a service engineer.;;77 93
.Test Signal;3;Test signals.;;93
..Test Signal;3;Turns the video test signal on or off.;*Off, On;93
..Test Input;S;Point where the test signal goes in.;DacO, *DVP;93
..Test Select;3;Type of waveform of the test signal.;*SawT, Step;93
..Test Select;S;Type of waveform of the test signal.;*SawT, Bars;93
..Encoder colourbar;3;Colour bar of the encoder.;*Off, On;93
.LPC;S;Leaking Pixel Correction.;Off, *On;93
.BPC;S;Black Pixel Correction.;Off, *On;93
.Calibrations;S;Calibration.;;93
..3200K;S;Runs the 3200 K calibration.;*Off, On;93
..3200K Reset;S;Resets the 3200 K calibration to factory or customer values.;*Fact, Cust;93
.H-Phase Front;S;Horizontal phase of the front.;0..255 (128);93
.Scaler;0;The scaler.;;93
..Encoder;3;Turns the encoder for the scaler on or off.;Off, *On;93
..Chroma;0;Turns the colour of the scaler on or off.;Off, *On;93`;
/* video modes per version, from the tables on pages 46 and 47 */
const LDKV={std:['1080i59','1080i50','720p59','720p50'],wc:['1080i59','1080i50','1080psf23','1080i59-23','1080psf24','1080psf25','1080psf29','720p59','720p50','720p59-23','720p50-25','720p59-29'],sport:['1080i59','1080i119','1080i50','1080i100','720p59','720p119','720p50','720p100']};
const LDKR={n:'MAIN',kids:[]};
{const st=[LDKR];LDKT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v:v=='MODES'?LDKV.wc.join(', '):v,modes:v=='MODES',id,up,kids:null,p:p.split(' ')};
 (up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDKL={0:'User 0',1:'User 1',2:'User 2',3:'User 3',S:'Service'};
const LDKO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1):v=='exec'?'Carries out the action':v.replace(/\*(\S.*?)(?=,|$)/,'$1 (start value)').replace(/\/([\d.]+)$/,', steps of $1').replace('..',v.includes('Cam1')||v.includes('.. ')?'..':' to ').replace(/\((-?[\d.]+)\)/,'(start value $1)');
const LDKM=v=>LDKR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' User level: '+LDKL[k.lv]+'.',opts:k.modes?LDKV[v].join(', '):LDKO(k.v),p:k.p,go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
const LDKF=path=>{let o=LDKR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
