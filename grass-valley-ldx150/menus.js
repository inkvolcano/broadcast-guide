/* Camera menu of the LDX 100 Series, structure and user levels from Grass Valley application note AN-006 (2024).
   Line: dots = depth, name ; level (O Operate, S Setup, 1 Serv 1) ; what it does ; values ; page.
   Page: a number = 2025 user guide (rev. AC), A.. = AN-006, M.. = 2022 user guide of the LDX 150.
   * = a setting that the 2025 guide lists for the item above it; no source shows its own line on the screen.
   Values: "a, b" is a list, "0..99 (50)" a range with its default. Nothing = the pages read give no values. */
const LDXT=`
Viewfinder;O;What you see in the viewfinder.;;A7
.VF Boxes;O;Adjustable boxes, for example to keep a graphics area free.;;A7
..Box 1;O;First box.;;A7
*Box 1;;Shows box 1. Boxes 2 to 6 have the same settings.;Off, On;103
*Type;;Shape of the box.;Box, Line, Full;103
*Color;;Colour of the box.;White, Red, Green, Blue, Yellow, Magenta, Cyan, Purple;103
*Top;;Top edge of box 1.;0..99 (25);103
*Bottom;;Bottom edge of box 1.;0..99 (75);103
*Left;;Left edge of box 1.;0..99 (25);103
*Right;;Right edge of box 1.;0..99 (75);103
..Box 2;O;Second box, with the same settings as box 1.;;A7 103
..Box 3;O;Third box, with the same settings as box 1.;;A7 103
..Box 4;O;Fourth box, with the same settings as box 1.;;A7 104
..Box 5;O;Fifth box, with the same settings as box 1.;;A7 104
..Box 6;O;Sixth box, with the same settings as box 1.;;A7 104
.Indicators;O;Marks and lamps shown over the viewfinder picture.;;A7
..Zoom Indicator;O;Shows the zoom position in the viewfinder.;Off, On;A7 104
..Iris Indicator;O;Shows the iris value in the viewfinder.;Off, On;A7 104
..Focus Indicator;O;Shows the focus position in the viewfinder.;Off, On;A7 104
..Filter Indicator;O;Shows which optical filter is in use.;Off, On;A7 104
..DOF Indicator;O;Shows the depth of field.;Off, On;A7 104
..Horizon;O;Shows whether the camera is level.;Off, On;A7 104
..Center Cross;O;Shows a cross in the centre of the picture.;Off, On;A7 105
..Safe Area;O;Shows the safe area.;;A7
*Safe Area;;Switches the safe area on or off.;Off, On;105
*Safe Area Type;;Aspect ratio of the safe area.;16:9, 15:9, 14:9, 4:3;105
..Marker;O;Shows an aspect ratio marker.;;A7
*Marker;;Switches the marker on or off.;Off, On;105
*Marker Type;;Aspect ratio of the marker.;15:9, 14:9, 4:3;105
*Marker Style;;Dotted lines, a shaded area outside the frame, or both.;Dot, Shad, Both;105
*Marker Shading;;See-through or solid black shading.;Shad, Black;105
..Zebra;O;Puts stripes over parts of the picture that reach the set level.;;A7
*Zebra;;Switches the stripes on or off.;Off, On;105
*Zebra Mode;;Level marks everything above the zebra level. Band marks only a narrow range around it.;Level, Band;105
*Zebra Level;;Video level at which the stripes appear, in percent.;0..117 (90);105
*Zebra Contrast;;Strength of the stripes.;0..99 (15);105
..Ind White Lvl;O;Brightness of the indicators.;0..99 (70);A7 105
..OnScreen Tally;O;Shows the tally as a bar in the viewfinder.;Off, Top, Bottom;A7 105
..VF Assignments;O;Shows or hides what the viewfinder buttons are set to.;Show, Hide;A7 105
..AutoIris Area;O;Shows the area that auto iris measures.;Off, On;A7 105
..VF Skin View;O;Shows the area that skin detail works on.;Off, On;A7 105
..VF Col Corr View;O;Shows the area that the colour corrector works on.;Off, On;A7 105
.VF Monitoring;O;Picture signal shown in the viewfinder.;YCrCb, Y, R, G, B, -G, R-G, B-G;A7 105
.VF HDR Knee;O;Knee for the HDR picture in the viewfinder.;;A7
..HDR Kn Max In;O;Highest input level of the viewfinder knee.;;A7
..HDR Kn Point;O;Level where the viewfinder knee starts, in percent.;20..100 (70);A7 106
.VF Peaking;O;Sharpens edges in the viewfinder, which helps you focus.;;A7
..Peaking Lvl;O;Strength of the peaking.;0..99 (20);A7 106
..Peaking (Return);O;Strength of the peaking on the return picture.;0..99 (0);A7 106
..Fine Lvl;O;Fine adjustment of the peaking.;-20..50 (0);A7 106
..Color;O;Colour of the peaking.;White, Red, Green, Blue, Yellow, Magenta, Cyan, Purple;A7 106
.VF Detail;O;Extra sharpness in the viewfinder picture only.;;A7
..VF Detail;O;Switches viewfinder detail off, on or to a stronger setting.;Off, On, Boost;A7 106
..Super Coarse;O;Switches super coarse detail on or off.;Off, On;A7 106
..Detail Level;O;Amount of detail in the viewfinder.;0..99 (50);A7 106
..Slicer;O;Keeps detail away from picture noise.;0..99 (10);A7 106
..Vert Detail Lvl;O;Amount of vertical detail.;0..99 (50);A7 106
..Coarse/Fine;O;Balance between coarse and fine structures.;0..99 (90);A7 106
..Level Dep;O;Level where the detail starts to work.;0..99 (30);A7 106
..Soft Detail;O;Switches soft detail on or off.;Off, On;A8 106
..Soft Detail Lvl;O;Upper limit for soft detail.;0..99 (50);A8 106
.Focus Assist;O;Adds a crawling effect to the parts of the picture that are in focus.;;A8
..Focus Assist;O;Switches focus assist on or off.;Off, On;A8 106
..Effect;O;Size of the crawling effect.;Fine, Medium, Coarse;A8 106
..Gain;O;Strength of the effect.;Low, Medium, High;A8 106
..Zoom Follow;O;Makes the effect follow the zoom.;Off, On;A8 106
.VF Zoom;O;Enlarges the viewfinder picture.;Off, On;A8 106
..PIP;O;Picture-in-picture while the viewfinder is enlarged.;Off, On;A8 106
..PIP Line Color;O;Colour of the line around the picture-in-picture.;White, Red, Green, Blue, Yellow, Magenta, Cyan, Purple;A8 106
.Menu Settings;O;How the menu itself behaves.;;A8
..Rotary Speed;O;How quickly the menu reacts to the rotary.;1..10 (5);A8 106
..Menu Display;O;Keeps the menu on screen, or clears it after a set time.;On, Time;A8 106
..Menu Time;O;Seconds until the menu clears.;3..30 (10);A8 106
..Menu White Lvl;O;Brightness of the menu text.;0..99 (70);A8 107
..VF Mon Mode;O;Which menu shows in the viewfinder monitor signal: only the local one, or also the remote one.;Loc, Loc+Rem;A8 107
.Info Settings;O;The information pages in the viewfinder.;;A8
..Info Start Page;O;Page that opens first.;1, 2, 3, 4;A8 107
..Info Display;O;Keeps the information pages on screen, or clears them after Info Time.;On, Off;A8 107
..Info Time;O;Seconds until the information pages clear.;3..30 (10);A8 107
Lens;O;Lens control and lens corrections.;;A9
.Lens Settings;O;How the lens is connected.;;A9
..Lens Connector;O;Which lens connector is used: on the SuperXpander or on the camera.;SXP, Camera;A9 107
..Lens IF Type;O;Digital or analogue lens interface.;Analog, Digital;A9 107
..Lens IF Status;O;Shows whether a digital lens is working.;?OK, Not OK;A9 107
..RE Iris Comp;S;Corrects the iris when the range extender is in use.;Off, On;A9 107
..Remote Iris;S;Remote iris: by the switch on the lens, or always on.;Switch, Forced;A9 107
.Zoom Settings;O;Zoom control from the camera.;;A9
..Handgrip Zoom;O;Zoom control on the handgrip.;Off, On;A9 107
..Zoom Speed;O;Speed of the zoom control.;1..10 (5);A9 107
..Zoom Curve;O;How the zoom reacts: 0 linear, 1 low, 2 medium, 3 steep.;0..3 (3);A9 107
..Zoom/Focus;O;Zoom and focus control at the camera or remote.;Local, Remote;A9 107
.Remote BackFocus;S;Back focus from a distance.;;A9
..Control;S;Switches remote back focus on or off.;Off, On;A9 108
..Position;S;Back focus position.;0..99 (0);A9 108
.Lens Corrections;S;Corrects faults of the lens in the picture.;;A9
..ARIA;S;Corrects light fall-off towards the edges.;Auto, Off;A9 108
..CLASS;S;Corrects colour fringes and sharpness.;Auto, Off;A9 108
..Shading;1;White shading: evens out brightness and colour across the picture.;Off, On;A9 108
..Pixel Alignment;1;Aligns the pixels.;;A9
..Apt Flw Iris;S;Makes the aperture correction follow the iris.;;A9
Audio/Intercom;O;Microphones, audio channels and intercom.;;A10
.Audio;S;Audio inputs.;;A10
..Audio Gain Mode;S;Who sets the microphone level: the camera, or a device outside it.;Local, Extern;A10 109
..Audio Delay;S;Delays the sound to match the picture, in milliseconds.;0..170 (0);A10 109
..Front Mic;S;The microphone input at the front.;;A10
*Source;;Kind of source. Mic48V also switches phantom power on.;Line, Mic, Mic48V;109
*Level;;Input level, in dB.;-22, -28, -34, -40, -46, -52, -58, -64;109
*HPF;;High-pass filter, which cuts low rumble.;Off, On;109
*ALC;;Automatic level control.;Off, On;109
..Audio 1;S;Audio channel 1.;;A10
*Input;;Takes channel 1 from the front microphone or the rear connector.;Front, Rear;109
*Source;;Kind of source. Mic48V also switches phantom power on.;Line, Mic, Mic48V;110
*Level;;Input level, in dB.;-22, -28, -34, -40, -46, -52, -58, -64;110
*HPF;;High-pass filter, which cuts low rumble.;Off, On;110
*ALC;;Automatic level control.;Off, On;110
..Audio 2;S;Audio channel 2.;;A10
*Source;;Kind of source. Mic48V also switches phantom power on.;Line, Mic, Mic48V;M116
..HDMI Audio;S;Sound on the HDMI connector.;Off, Audio1+2, Audio3+4, Cam E&P, Prog 1+2, Program;A10 110
.Intercom;O;Headsets and intercom.;;A10
..Front Vol Ctrl;O;What the front volume control does.;;A10
..Prod Vol Ctrl;O;Makes the Prod volume the production level or the overall volume.;Prod, Master;A10 M97
..Cam Headset;O;Headset of the camera operator.;;A10
..Tracker Headset;O;Headset of the tracker, the assistant.;;A10
..Source Selection;S;Which signal feeds each intercom channel.;;A10 111
Buttons & Leds;O;What the buttons you can assign do.;;A11
.Ret A Preset;O;Picture that the Return A buttons show.;Off, Ext1, Ext2, Ext3, TP;A11 M97
.Ret B Preset;O;Picture that the Return B buttons show.;Off, Ext1, Ext2, Ext3, TP;A11 M97
.Multiview;O;Which return pictures the multiview shows.;;A11 112
.PickMe Btns;O;What the PickMe buttons do.;None, Pick Me, Mix, Fav;A11 112
*PickMe Mode;;Mom works while you hold the button. Alt switches on and off.;Mom, Alt;112
.Front Panel;O;Buttons on the front panel.;;A11
*Eng Mode;;Mom works while you hold the button. Alt switches on and off.;Mom, Alt;112
*Ret A Mode;;The same choice for Return A.;Mom, Alt;112
*Ret B Mode;;The same choice for Return B.;Mom, Alt;112
.Back Panel;O;Buttons and lamps on the back panel.;;A11
*Eng Mode;;Mom works while you hold the button. Alt switches on and off.;Mom, Alt;113
*Ret A Mode;;The same choice for Return A.;Mom, Alt;113
*Ret B Mode;;The same choice for Return B.;Mom, Alt;113
.Side Panel;O;Buttons on the side panel.;;A11
*SW1;;Job of button SW1.;Call, RetA, Select, ND+, Awhite, Back, Horizon, Fav;113
*SW2;;Job of button SW2.;Zoom, RetB, ND-, Call, Back, Select, Horizon, Awhite, Fav;113
*Mode;;Mom works while you hold the button. Alt switches on and off. Each button has its own.;Mom, Alt;113
.Handgrip;O;Buttons on the handgrip.;;A11
*Handgrip Right;;Job of the right handgrip button.;RetA, Zoom, Horizon;113
*Handgrip Left;;Job of the left handgrip button.;RetA, Zoom, Horizon;113
.Lens;O;Buttons on the lens.;;A11
*VTR Lens;;Job of the VTR button on the lens.;Zoom, RetA, Info;113
*RET Lens;;Job of the RET button on the lens.;RetA, Zoom;113
.Viewfinder;O;Buttons and lamps of the viewfinder.;;A11
*Btn A;;Job of viewfinder button A.;None, Call, Box1, Box2, Box3, Box4, Box5, Box6, Mono, Ret A, Zoom, Text, Horizon;114
*Btn B;;Job of viewfinder button B.;None, Call, Box1, Box2, Box3, Box4, Box5, Box6, Mono, Ret A, Zoom, Text, Horizon;114
*Switch C;;Job of switch C. UnderScan makes the picture smaller, so you see its edges.;None, UnderScan;114
*Button Leds;;Brightness of the button lamps.;Off, Low, Medium, High;114
.SuperXpander;O;Buttons on the SuperXpander, the frame for large lenses.;;A11
*F1;;Job of button F1. F2 and F3 have the same choices.;None, ND, FX, Bars, Prog, Back, Info, Pick Me, Fav;114
Configuration;O;General setup of the camera.;;A12
.User Level;O;How much of the menu you can reach. The camera always starts at Operate. Many settings need Setup.;Operate, Setup;A3 A12
.Security;O;PIN code and protected functions.;;A12
..PIN Code;O;Entering the PIN code of the camera opens the Serv 1 level.;;A4 A12
..Max Local Lvl;1;Set to Operate, this stops anyone from choosing Setup at the camera. It stays set when the power is off.;Operate, Setup;A4 A12
..Customer Files;1;Stores your own standard scene and operator files.;>;A4 A12 115
..Green Button;1;Which files the green button recalls.;>;A4 A12 115
..Key;1;Listed without an explanation.;;A12
..DeviceID Reset;1;Resets the device ID.;Exec;A4 A12
..Factory Reset;1;Returns the camera to the factory settings.;Exec;A12 115
..Clear NVRAM Boot;1;Clears the settings memory at the next start.;Off, On;A12 115
.Files;O;Stores and recalls sets of settings.;;A12
..Scene Files;S;Files with picture settings: Standard and four of your own.;;A12 116
..Lens Files;S;Four lens files of your own.;;A12 116
..Media Files;1;Media files: Standard and four of your own.;;A12 116
..Operator Files;O;Files with your own working preferences: Standard and four of your own.;;A12 117
..Favorites Files;O;Files with your favourites.;;A12 117
..File Attributes;S;Protects files: R/W can be changed, R is read only.;R/W, R;A12 117
..USB;O;Copies files to and from a USB stick.;;A12 117
.Signals;S;Video mode, inputs and outputs.;;A12
..Video Mode;S;Resolution and frame rate. The list depends on the licences.;;A12 118
..Video Workflow;S;Whether you work in HDR, SDR or both.;Mixed, HDR, SDR;A12 118
..Sources;S;Settings of the picture sources.;;A12
..Destinations;S;Which signal goes to which output.;;A12
*BNC Profile;;Ready-made set for the BNC outputs.;Default, Phases-1, Phases-2, 6 Phases, 2SI;119
*BNC-A;;Signal on BNC A.;Main, Live;119
.Licenses;O;Licences of the camera.;;A12
..Active Licenses;O;Licences in use now.;?Read only;A12
..Planned Licenses;O;Licences that start later.;?Read only;A12
..New Licenses;S;Adds a licence.;;A12
..Trial License;S;Starts a trial licence.;;A12 122
*Select Type;;Kind of trial licence.;None, GPS, NativeIP, UHD, UHD_3X, DirectIP+;122
.Reference;S;What the camera locks to.;;A12
..Reference;S;Reference signal for the timing.;SDI Input, PTP, TriLvl, Composite, FreeRun;A12 122
..Timing;S;Shifts the timing, in microseconds.;-5000..5000 (0);A12 122
.XCU Conn;S;Connection to the XCU base station.;;A12
..ConnectType;S;Cable is the normal connection to an XCU. DirectIP+ needs a licence.;Cable, DirectIP, DirectIP+;A12 122
..2ry Stream;S;Second stream to the base station.;Off, On;A12 122
..XCU Name;S;Base station to connect to with DirectIP.;;A12 122
.Disable Camera;S;Switches the camera off for operation.;Off, On;A12 122
.Tally;O;On Air lamp and tally signal.;;A12
..Source;S;Where the tally signal comes from.;Ethernet, Serial, GPIO;A12 122
..On Air Lamp;O;Lets the On Air lamp follow the tally.;Enable, Disable;A12 122
..On Air Lamp Lvl;O;Brightness of the On Air lamp.;0..99 (99);A12 122
..On Air Handgrip;O;Tally lamp on the handgrip.;Switch, Input, Off;A12 122
..Aux out;S;Aux out setting of the tally.;Off, On;A12 122
..Lock;S;Locks all camera buttons to prevent mistakes.;Off, On;A12 122
..SDI embedding;S;Puts the tally into the SDI signal.;Off, On;A12 123
.Aux Connector;S;Jobs of pins on the auxiliary connector.;;A13
..Menu Control;S;Lets the auxiliary connector work the menu.;Off, On;A13 123
..Pin_14;S;Tally on pin 14.;Disable, TallyR, TallyY, TallyG;A13 123
..Pin_17;S;Tally on pin 17.;Disable, TallyR, TallyY, TallyG;A13 123
..Pin_18;S;Tally on pin 18.;Disable, TallyR, TallyY, TallyG;A13 123
.CAWB Settings;1;Continuous auto white balance.;;A13
..CAWB Speed;1;How quickly it follows a change of light.;1..40;A13 123
..CAWB Gain;1;How strongly it corrects.;1..40;A13 123
.C2IP Network;S;The camera control network.;;A13
..Camera Number;S;Number of the camera on the control network.;1..99 (1);A13 123
..Grouping;S;Puts cameras in groups, so numbers can repeat.;Off, On;A13 123
..Group Id;S;Group of this camera.;0..99 (0);A13 123
..Mode;S;How the control network reaches the camera.;RJ45only, VLan, Inband;A13 123
..Network Selected;S;Port that carries the control network.;None, SFP1, SFP2, QSFP;A13 123
..IP Settings;S;Address of the camera on the control network.;;A13
*IP Mode;;How the camera gets its address.;DHCP, Auto, Manual;123
..Nameserver 1;S;First name server.;;A13 123
..Nameserver 2;S;Second name server.;;A13
.Proxy Video;S;Low-resolution picture over the network.;;A13
..Control;S;Switches the proxy video on or off.;Off, On;A13 124
..Status;S;State of the proxy video.;?Off, Playing, Error, Busy;A13 124
..Interface;S;Network the proxy video uses.;Outband, Inband;A13 124
..DestIP;S;Address the proxy video is sent to.;;A13 124
..DestPort;S;Port the proxy video is sent to.;0..65535 (8080);A13 124
..SecDestIP;S;Second address.;;A13 124
..SecDestPort;S;Second port.;0..65535 (8080);A13 124
..Listener Port;S;;0..65535 (8080);A13 124
..SecListener Port;S;;0..65535 (8081);A13 124
..Tx Type;S;Way the video is sent.;RTP Multicast, RTP Unicast, SRT Stream;A13 124
.Serial Control;S;Serial connection.;;A13
..RSxx2 Select;S;Type of the second serial connection.;RS232, RS422;A13 124
.Test Tone;1;Test tones for the sound.;;A13
..TestTone MPB;1;Channel that carries a test tone.;Off, ProgInt, ProgExt, PrgMon1, PrgMon2, Eng, Prod, Ch7, Ch8, Mon1Sdi, Mon2Sdi, Mon1Aes, Mon2Aes, Ch13, Ch14, Ch15, TstTrns, All;A13 125
..TestTone Out;1;Output that carries a test tone.;Off, Audio 1, Audio 2, Audio 3, Audio 4, EngCam, ProdCam, USB1, USB2, Audio 5, Audio 6, MicCam, MicTrck, AudioX, AudioY, PrgMon1, PrgMon2, All;A13 125
Transmission;S;How pictures and sound leave the camera.;;A14
.Main;S;Way of working and network link.;;A14
..CameraMode;S;Straight onto an IP network, through an XCU base station, or on its own. IP needs the NativeIP licence.;IP, XCU, Local;A14 125
..ConnectType;S;Cable is the same as XCU mode. DirectIP+ needs a licence.;Cable, DirectIP, DirectIP+;A14 125
..IP Mode;S;Ethernet speed of the IP media network.;10G, 25G, 100G;A14 125
..FEC Mode;S;Forward error correction on the network link. RS is Reed-Solomon.;Off, RS;A14 125
..Jpeg XS;S;JPEG XS compression.;Off, Mixed, On;A14 125
.SFP Modules;S;Addresses of the optical ports.;;A14
..Port QSFP;S;Address of the QSFP port, by DHCP or by hand.;DHCP, Manual;A14 125
..Port SFP1;S;Address of the first SFP port, by DHCP or by hand.;DHCP, Manual;A14 125
..Port SFP2;S;Address of the second SFP port, by DHCP or by hand.;DHCP, Manual;A14 126
..Load Warning at;S;Network load that gives a warning, in percent.;10..98 (90);A14 126
..Load Error at;S;Network load that gives an error, in percent.;20..99 (95);A14 126
.Network Setup;S;Services on the media network.;;A14
..PTP;S;Timing over the network, which keeps all devices in step.;;A14
*PTP Profile;;Timing profile. User lets you set your own values.;SMPTE2059, AES67, AES-SMPTE, User;126
*Domain Nr;;PTP domain number.;0..255 (0);126
*DelayReqInterval;;How often the camera sends delay requests.;-4..1 (-3);126
*ReceiptTimeout;;Timeout for the PTP clock messages.;2..10 (2);126
..Vlan;S;Tags that keep networks apart on one link.;;A14
*C2IP VLAN;;Tags the camera control network.;Off, On;126
*C2IP Tag;;Tag number for camera control.;2..4095 (2);126
*Trunk Tag;;Tag number for the IP trunk.;2..4095 (3);126
*PrivData Tag;;Tag number for private data.;2..4095 (4);126
..Nmos Control;S;NMOS, which lets a control system find and connect the camera.;;A14
*Type;;How the camera finds the NMOS server.;Off, Static, DNS-SD, mDNS;126
*Interface;;Runs NMOS over the C2IP connector or the media network.;C2IP, Media;126
*IS-04;;Version of the NMOS IS-04 protocol.;v1.0, v1.1, v1.2, v1.3;127
..ARPreq to DefGw;S;Sends ARP requests to the default gateway.;Off, On;A14 127
..IGMP;S;Multicast version.;v2, v3;A14 127
..Network Delay;S;;;A14
..Private Data;S;Private data stream.;;A14 127
.Outgoing Streams;S;Streams that the camera sends.;;A14
..Main Video;S;The main picture.;;A14
*Protocol;;Transport standard.;ST2022-6, ST2110-20;127
*Payload;;Payload number.;96..127 (96);127
..Live Video;S;The live picture.;;A14 127
..Live-aux Video;S;The live-aux picture.;;A14
..HighSpeed Video;S;The high-speed picture, with an address for each phase.;;A14 127
..Audio;S;Sound of the camera.;;A14
..Intercom;S;Intercom sound.;;A14
.Incoming Streams;S;Streams that the camera receives.;;A14
..Video RX 1;S;Return picture 1.;;A14
..Video RX 2;S;Return picture 2.;;A14
..Video RX 3;S;Return picture 3.;;A14
..Audio;S;Sound to the camera.;;A14
..Intercom;S;Intercom sound to the camera.;;A14
Diagnostics;O;Shows the state of the camera. Nearly everything here is read only.;;A15
.C2IP Network;O;State of the control network.;;A15
..Communication;O;;?;A15
..DHCP;O;;?;A15
..Ethernet;O;;?;A15
..Ser Stats (DTCP);1;;?;A15
..Ser Stats (PCI);1;;?;A15
..SPI Stats;1;;?;A15
.SFP Modules;S;State of the optical ports. For each port: type, link, speed, data rates, errors and MAC address.;;A15
..QSFP present;S;Whether a QSFP module is fitted.;?;A15
..SFP1 present;S;Whether a module is fitted in SFP 1.;?;A15
..SFP2 present;S;Whether a module is fitted in SFP 2.;?;A15
..Details;S;;?;A16
.Media Network;S;State of the media network.;;A16
..Vlan;S;;?;A16
..Outgoing Streams;S;;?;A16
..Incoming Streams;S;;?;A16
..PTP;S;;?;A16
..Nmos;S;;?;A16
..Private Data;S;;?;A16
.Reference;S;State of the reference signal.;;A16
..Lock Source;S;Signal the camera locks to.;?;A16
..Lock Standard;S;Standard of that signal.;?;A16
..Locked;S;Whether the camera is locked.;?;A16
.Video Inputs;O;Signals on the video inputs.;;A16
..Extern 1;O;;?;A16
..Extern 2;O;;?;A16
..Extern 3;O;;?;A16
..BNC-D;O;;?;A16
.HDMI;O;State of the HDMI output.;;A16
..Connected;O;;?;A16
..VideoMode;O;;?;A16
..SampleFormat;S;;?;A16
..Bits;S;;?;A16
..HdrMode;S;;?;A16
.XF Transmission;O;State of the fibre link to the base station.;;A16
..System Locked;O;;?;A16
..Fiber;O;;?;A16
..Ethernet Tunnel;S;;?;A16
..Transm Details;1;;?;A16
.Audio;O;Audio levels.;;A16
..FrontMic Lvl;O;;?;A16
..Audio1 Lvl;O;;?;A16
..Audio2 Lvl;O;;?;A16
..Audio3 Lvl;O;;?;A16
..Audio4 Lvl;O;;?;A16
.Intercom;O;Intercom levels: Eng Out, Prod Out, Eng In, Prod In, Prog, ProgExt, ProgMon1 and ProgMon2.;?;A16
.Configuration;O;Camera, viewfinder, base station (XCU) and lens.;;A16
..Camera;O;;?;A16
..Viewfinder;O;;?;A16
..XCU;O;;?;A17
..Lens;S;;?;A17
.Package Info;O;Installed software package.;;A17
..Package;O;;?;A17
..Code;O;;?;A17
..Version;O;;?;A17
..Type;1;;?;A17
..Component;S;;?;A17
.Service Package;S;Installed service package.;;A17
..Code;S;;?;A17
..Version;S;;?;A17
..Component;S;;?;A17
.Temperature;O;Temperature and fan.;;A17
..Warning;O;;?;A17
..Fan Mode;S;;;A17
..Fan Profile;O;;;A17
..Manual Speed;S;;;A17
..Fan Speed;O;;?;A17
..Temp (C);O;;?;A17
..Temp (F);O;;?;A17
.Front;O;Product number, code and status of the front part.;;A17
..PID;O;;?;A17
..Code;O;;?;A17
..Status;O;;?;A17
.Status;O;State of the camera.;;A17
..PCB Status;S;;?;A17
..System Status;O;;?;A17
..SXP Status;O;State of the SuperXpander.;?;A17
.Metrics;1;Operating hours, power cycles and lowest and highest temperature.;?;A17
.Location;O;Position of the camera by satellite.;;A17
..Idle scan;O;;;A17
..Quick scan;O;;;A17
..Abort Quick scan;O;;;A17
..Status;O;;?;A17
..Latitude;O;;?;A18
..Longitude;O;;?;A18
.Horizon;O;Level sensor.;;A18
..Horizon;O;;?;A18
..Calibrate;1;;;A18
..Status;1;;?;A18
Video;S;The look of the picture.;;A19
.Setup;S;Basic setup of the video signal.;;A19
..Main;S;Video mode and workflow.;;A19
*Video Workflow;;Whether you work in HDR, SDR or both.;Mixed, HDR, SDR;141
..HDR;S;High dynamic range.;;A19
*HDR;;Switches HDR on or off.;Off, On;142
*HDR Standard;;HDR curve to use.;SMPTE2084, HLG, SLOG3, Lin;142
*HDR Range;;Narrow or full signal range.;Narrow, Full;142
..Effects;S;Effect filter, freeze, and flipping the picture.;;A19
*FX Filter;;Effect filter in front of the sensor: clear, cap, four-point star or soft focus.;Clear, Cap, Star 4P, Sft Fcs;142
*Freeze;;Holds the picture still.;Off, On;142
*Reverse Scan;;Flips the picture.;Off, On;142
*Reverse Scan Mode;;Direction of the flip.;Horiz, Vert, Both;142
*Image Shift Horizontal;;Moves the picture sideways, in pixels.;-16..16 (0);142
*Image Shift Vertical;;Moves the picture up or down, in lines.;-4..4 (0);142
..Test Signals;S;Test pictures.;;A19
*Colour bar;;Switches the colour bar on or off.;Off, On;142
*Test Signal;;Switches the test signal on or off.;Off, On;142
*Test Select;;Shape of the test signal: sawtooth or step.;SawT, Step;143
..Acq Timing;S;Timing of the picture capture.;;A19
*V-Shift;;Switches the shift of the capture time on or off.;Off, On;143
..Flare;1;Corrects stray light that lifts the blacks.;;A19
*Flare;;Switches flare correction on or off.;Off, On;143
*Red;;Flare correction in red.;0..99 (6);143
*Green;;Flare correction in green.;0..99 (9);143
*Blue;;Flare correction in blue.;0..99 (11);143
.Light;S;Sensitivity, gain, filters, iris and exposure.;;A19
..Sensitivity;S;Normal, high quality or high sensitivity.;Nom, HiQ, HiSens;A19 143
..Gain;S;Brightness of the signal.;;A19
*Master Gain;;Gain of all colours together, in dB.;-6..18 (0);143
*SDR Rel Gain;;Gain of SDR compared with HDR, in dB.;-12..12 (0);143
..Filters;S;Optical filters.;;A19
*ND Filter;;Neutral density filter, which lets in less light.;Clear, 1/4, 1/16, 1/64;143
*FX Filter;;Effect filter.;Clear, Cap, Star 4P, Sft Fcs;143
..Iris;S;Auto iris and extended iris.;;A19
*Auto Iris;;Lets the camera set the iris.;Off, On;144
*Auto Iris Area;;Part of the picture that auto iris measures.;Top, Spot S, Spot M, Spot L, Full, Bottom, Custom;144
*Peak/Average;;Balance between the brightest point and the average.;0..99 (64);145
*Auto Iris SP;;Brightness that auto iris aims for.;0..99 (35);145
*Mom Iris SP;;Brightness that momentary iris aims for.;0..99 (50);145
*Auto Iris Gain;;How strongly auto iris reacts.;5..10 (5);145
..Exposure;S;Shutter and exposure time.;;A19
*Shutter Mode;;Reads the sensor all at once or line by line.;Global, Rolling;146
*Exp Time Sel;;Normal or variable exposure time.;Nom, Var;146
*Var Exp Time;;Variable exposure time, in Hz.;50..1000;146
*Lighting;;Fits the exposure to the flicker of the lighting.;Off, On;146
*Correction;;Fine adjustment to the lighting frequency, for an exposure time of 50 or 60 Hz.;-10..10 (0);146
*Units;;Shows a variable exposure time in hertz or milliseconds.;Hz, ms;146
*LED Wall filter;;Reduces patterns from LED walls.;Off, On;146
.Contrast;S;Blacks, knee and gamma.;;A19
..Black;S;Black level.;;A19
*Full Black;;Choose it to run a full black balance.;Off, On;146
*Master Black;;Black level of all colours together.;0..99 (50);146
*Black R;;Black level of red. Green and blue have the same setting.;0..99 (50);146
*HDR Bl ClipLvl;;Lowest level of the HDR signal, in percent.;-6.8..0 (0);146
*SDR Rel BlLvl;;Black level of SDR compared with HDR.;0..99 (50);146
*SDR Bl ClipLvl;;Lowest level of the SDR signal, in percent.;-6.8..0 (0);146
..Knee;S;Keeps detail in the highlights.;Off, Var, Auto;A19 146
*Knee Type;;Kind of knee.;Y, NAM;146
*Point;;Level where the knee starts, in percent.;0..90 (35);146
*Fade Level;;Listed in the guide without an explanation.;0..99 (0);146
*Limit Out;;Highest level that comes out, in percent.;100..109 (100);146
*Max In;;Highest input level, in percent.;150..10000 (200);146
*Saturation;;Listed in the guide without an explanation.;Off, On;146
*Saturation Lvl;;Listed in the guide without an explanation.;0..99 (50);146
*Slope M;;Listed in the guide without an explanation.;0..99 (50);147
*Point M;;Listed in the guide without an explanation.;0..99 (60);147
*Knee Mode;;Listed in the guide without an explanation.;Compat, PwrCurves;147
*Knee Limit;;Listed in the guide without an explanation.;0..99 (99);147
*Desat;;Listed in the guide without an explanation.;Off, On;147
*Desat Level;;Listed in the guide without an explanation.;0..99 (50);147
*Auto Point;;Listed in the guide without an explanation.;0..99 (30);147
*Auto Ref;;Listed in the guide without an explanation.;0..99 (30);147
..Gamma;S;Brightness curve.;;A19
*Gamma Curve;;Base curve.;BBC04, BBC05, BBC06, ARD, ITU709, SQRT709, BT1886;147
*Preset;;Nominal, linear or variable gamma.;Nom, Lin, Var;147
*Master Gamma;;Gamma of all colours together.;0..99 (76);147
*Gamma R;;Gamma of red. Green and blue have the same setting.;0..99 (76);147
..HDR Gamma;S;Brightness curve for HDR.;;A19
*Gamma Low;;Low gamma.;0.8..3.5 (1.2);147
*Gamma High;;High gamma.;0.4..2 (1.0);147
*Gamma BrkPnt Low;;Level of the low break point, in percent.;5..500 (50);147
*Gamma BrkPnt High;;Level of the high break point, in percent.;20..1000 (100);147
..Contrast;S;Shadows, midtones and highlights.;Off, On;A19 147
*Shadows;;Level of the dark parts.;0..99 (50);147
*Midtones;;Level of the middle tones.;0..99 (50);147
*Highlights;;Level of the bright parts.;0..99 (50);147
..Blackstretch;S;Opens up or presses the dark parts.;Off, On;A19 147
*Black Str Level;;Strength of the black stretch.;0..99 (50);147
*Black Str Type;;Presses the dark parts together, or stretches them.;Press, Stretch;147
..White Limit;S;Highest level of the signal.;;A19
*HDR Wh ClipLvl;;Highest level of the HDR signal. The guide gives it in N.;500..10000 (10000);147
*SDR Wh Limit;;Switches the white limit for SDR on or off.;Off, On;147
*SDR Wh Limit Lvl;;Highest level of the SDR signal, in percent.;87.7..109.1 (105);147
.Color;S;Colour temperature, saturation and matrix.;;A19
..Color Gamut;S;Range of colours.;;A19
*HDR Color Gamut;;Colour range in HDR.;REC709, REC2020, LMS;148
*SDR Color Gamut;;Colour range in SDR.;REC709, REC2020;148
..Color Temp;S;White balance.;;A19
*Color Presets;;Ready-made or stored colour temperature. AW1 and AW2 are the auto white memories.;3200K, 5600K, 7500K, FL50, FL60, AW1, AW2, AWC, VAR;148
*Color Temp;;Colour temperature in kelvin, when the preset is VAR.;2000..21000 (3200);148
*Tint;;Shifts between magenta and green.;-150..150 (0);148
*Gain R;;Red level. Green and blue have the same setting.;0..99 (50);148
*Range;;Range of the red, green and blue gain controls.;3dB, 6dB;148
..Saturation;S;Strength of the colours.;;A19
*HDR Saturation;;Strength of the colours in HDR, in percent.;0..200 (100);148
*SDR Saturation;;Strength of the colours in SDR, in percent.;0..200 (100);148
..Col Protect;S;Keeps strong colours from clipping.;Off, On;A19 148
*Col Prot Lvl;;Level of the protection, in percent.;0..150 (75);149
..Col Corr;S;Changes one chosen colour at a time.;Off, On;A19 149
*Set;;Colour set to work on.;1, 2, 3, 4, 5, 6;149
*Hue;;Shifts the chosen colour.;-179..180 (0);149
*Sat;;Strength of the chosen colour.;0..99 (0);149
*Luminance;;Brightness of the chosen colour.;0..99 (0);149
*Smoothing;;How softly the correction blends in.;Sharp, Medium, Smooth;149
*Reset;;Clears the correction.;Exec;149
..Matrix;S;Colour matrix. 1:1 is off.;B/W, 1:1, XGL, WCG, Var1, Var2;A19 149
.Enhance;S;Sharpness.;;A19
..4K Detail;S;Sharpness of the UHD picture.;;A19
*4K Detail;;Switches it on or off.;Off, On;150
*Detail Level;;Amount of detail.;0..99 (50);150
*Detail Source;;Colour that the detail is made from.;R+G, R, G, Y;150
*Soft Detail;;Switches soft detail on or off.;Off, On;150
*Soft Detail Lvl;;Amount of soft detail.;0..99 (50);150
*Vert Detail Lvl;;Sharpness of vertical detail.;0..99 (50);150
*Coarse/Fine;;Balance between coarse and fine detail: 0 is coarse, 99 is fine.;0..99 (90);150
*Level Dep;;Less detail in the dark parts.;0..99 (50);150
*Noise Slicer;;Keeps detail from sharpening noise.;0..99 (10);150
..HD Detail;S;Sharpness of the HD picture.;;A19
*HD Follow 4K;;Lets HD follow the 4K settings.;Off, On;150
*HD Detail;;Switches it on or off.;Off, On;150
*Detail Level;;Amount of detail.;0..99 (35);150
*Detail Source;;Colour that the detail is made from.;R+G, R, G, Y;150
*Soft Detail;;Switches soft detail on or off.;Off, On;150
*Soft Detail Lvl;;Amount of soft detail.;0..99 (50);150
*Vert Detail Lvl;;Sharpness of vertical detail.;0..99 (25);150
*Coarse/Fine;;Balance between coarse and fine detail: 0 is coarse, 99 is fine.;0..99 (90);150
*Level Dep;;Less detail in the dark parts.;0..99 (30);150
*Noise Slicer;;Keeps detail from sharpening noise.;0..99 (10);150
..Keying assist;S;Helps with green or blue screens.;;A19
*Backing;;Colour of the screen.;Off, Green, Blue;150
*Transition Lvl;;Level of the transition.;-100..100 (-50);150
*Width Red;;Keying colour, width in red.;0..99 (0);151
*Width Blue;;Keying colour, width in blue.;0..99 (0);151
*Color Red;;Keying colour, colour in red.;0..99 (0);151
*Color Blue;;Keying colour, colour in blue.;0..99 (0);151
..Skin Detail;S;Softens the detail in skin tones.;;A19
*Skin Gate;;Switches skin detail off, or chooses one or more of the three colour areas it works on.;Off, 1, 2, 3, 1+2, 1+3, 2+3, 1+2+3;151
*Auto Skin Dtl;;Automatic skin detail.;Off, On;151
*VF View;;Shows the chosen area in the viewfinder.;Off, On;151
*Skin1 Level;;Amount of detail in area 1. Areas 2 and 3 have the same setting.;-100..100 (0);151
*Follow Zoom;;Makes skin detail follow the zoom.;Off, On;151
*Width1 Red;;Width of area 1 in red. Areas 2 and 3 have the same setting.;0..99 (29);151
*Width1 Blue;;Width of area 1 in blue. Areas 2 and 3 have the same setting.;0..99 (40);151
*Color1 Red;;Colour of area 1 in red. Areas 2 and 3 have the same setting.;0..99 (37);151
*Color1 Blue;;Colour of area 1 in blue. Areas 2 and 3 have the same setting.;0..99 (6);151
Service;S;Calibration and files for a service engineer.;;A20
.Licenses;1;;;A20
..Write Logfile;1;Writes a log file.;;A20
.Diag Files;1;Files for a service engineer.;;A20
..File Selection;1;Which information goes into the file.;;A20
..Storage;1;Where the files are saved.;None, SD card, USB, SD+USB;A20 M133
..Write Files;1;Writes the files.;Exec;A20 M133
..Current File;1;;?;A20
.SD Card;1;The memory card in the camera.;;A20
..Present;1;;?;A20
..Status;1;;?;A20
..Format;1;Formats the SD card.;Exec;A20 M133
..Copy to USB;1;;;A20
..Data Partition;1;;;A20
.USB;1;The USB stick.;;A20
..Present;1;;?;A20
..Space Left;1;;?;A20
.Calibrations;S;Calibrates the camera.;;A20
..3200K Calibr;1;;;A20
..Vref Calibr;1;;;A20
..Black Calibr;S;;;A20
..White Calibr;1;;;A20`;
/* tree: {n, lv, what, v, p, kids, x (extra from the guide), id} */
const LDXR={n:'Root',kids:[]};
{const st=[LDXR];LDXT.trim().split('\n').forEach((l,id)=>{const x=l[0]=='*',d=x?0:l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(x?1:d).split(';'),u=x?st[st.length-1]:st[d];
 const o={n,lv:lv||u.lv,what:what||'Listed in the application note without an explanation.',v,x,id,up:u,kids:null,p:p.split(' ').map(q=>q[0]=='A'?q.slice(1)+' of note AN-006':q[0]=='M'?q.slice(1)+' of the 2022 guide':q+' of the 2025 guide')};
 (u.kids=u.kids||[]).push(o);if(!x){st.length=d+1;st.push(o)}})}
const LDXL={O:'Operate',S:'Setup','1':'Serv 1'},LDXV=v=>!v?'not given':v=='>'?'Opens a submenu':v[0]=='?'?'Read only'+(v.length>1&&v!='?Read only'?': '+v.slice(1):''):v;
const LDXM=LDXR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids||k.v)items.push({n:k.n,at,what:k.what+(k.lv=='O'?'':' Needs user level '+LDXL[k.lv]+'.'),opts:LDXV(k.v),p:k.p,go:k.id});if(k.kids)w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
/* what is different on the LDX 110 (2025 guide, page 92; no BNC C, BNC E or HDMI, page 156; no NativeIP, pages 32 and 34) */
const LDX110={'FX Filter':{v:'',opts:'not given',what:'Effect filter. On the LDX 110 a 2K optical low-pass filter takes the place of soft focus. The sources do not give the menu name of that choice.',p:['92 of the 2025 guide']},
'HDMI Audio':{what:'Sound on the HDMI connector. The LDX 110 has no HDMI connector.'},HDMI:{what:'State of the HDMI output. The LDX 110 has no HDMI connector.'},
CameraMode:{what:'Straight onto an IP network, through an XCU base station, or on its own. The LDX 110 has no NativeIP.'}};
/* find by path, for links from the controls */
const LDXF=path=>{let o=LDXR;for(const s of path.split(' > ')){const c=(o.kids||[]).filter(k=>k.n==s);o=c.find(k=>k.x)||c[0];if(!o)throw Error('No menu item '+path)}return o.id};
