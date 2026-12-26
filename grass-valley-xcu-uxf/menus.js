/* Menu of the XCU UXF: user's guide v1.3, pages 29 (look) and 63 to 85 (tables). Made by a script from the tables; the levels follow the indents that are printed.
   One line per item: dots = depth; name;user level;what it does;values;pages. Level 0 to 3 = User 0 to 3, S = Service.
   Values: "a, *b" = choice, * = start value; "0..99 (50)" = range with start value; "exec" = carries out; "?x" = read only, x = what it can show; "#x" = text you fill in. */
const XCUT=`
Video;0;Color bars, and the sharpness of the SD picture.;;63
.Colour Bar;0;Test picture.;;63
..Colour Bar;1;Turns the color bar on or off, when there is no camera signal.;*Off, On;63 33
..Bar Type;1;Type of color bar.;*Split, Full;63 33
.Anylight;3;How flicker is reduced in the HiSpeed and XtremeSpeed video modes. Only for the XCU Universe UXF with a camera that has these modes.;*Optimal, Good, Fair, Poor, Extreme;63
.SD Detail;0;Sharpness of the SD outputs.;;63
..Detail;1;Turns SD detail on or off.;*Off, On;63
..Source;1;Color signal that the detail is made from.;R, G, *Y, R+G;63
..Level;1;How much detail is added to the SD picture.;0..99 (25);63
..Vertical Lvl;1;Level of the vertical part of the detail.;0..99 (50);63
..Noise Slicer;1;Level of the noise slicer.;0..99 (10);63
..Coarse/Fine;1;Balance between coarse and fine structures: 0 is coarse, 99 is fine.;0..99 (90);63
..Level Dependence;1;Lowers the detail in shadow areas.;0..99 (30);63
..Soft Detail;1;Lowers the detail that is added at large transitions.;*Off, On;63
..Soft Detail Lvl;1;Highest detail level for Soft Detail.;0..99 (50);63
Monitoring;0;How the menu shows, and what stands in the status bar.;;64
.Display;2;Keeps the menu on the screen, or lets it disappear after a set time.;On, *Time;64
.Menu time;3;How long the menu stays when Display is set to Time. The table gives no unit.;3..30 (10);64 30
.Statusbar;0;What stands in the status bar.;;64
..Camera Number;1;Shows the camera number.;*Off, On;64
..Name;1;Shows a name: the alias, the device ID or the head ID.;*Off, Alias, Dev ID, Head ID;64
..Cable Info;1;Shows information about the camera cable.;*Off, On;64
Audio/Intercom;0;Sound and intercom.;;65
.Audio;0;Sound level.;;65
..Audio1 Level;1;Studio attenuation level for audio 1.;0dB, *6dB;65
..Audio2 Level;1;Studio attenuation level for audio 2.;0dB, *6dB;65
.Intercom;0;Intercom between camera and studio.;;65
..Input Source;1;Where the Eng and Prod channels come from. Analog: the Intercom connector. Ext1: sound inside external video 1. AES67: the intercom stream of the Media Network.;*Analog, Ext1, AES67;65 31
..Program Source;1;Where the Prog channel comes from: the Intercom connector, or embedded sound.;*Intercom, Audio;65
..Isolate;0;Cuts the intercom off.;;65
...Isolate;1;Isolate: program and production intercom are cut off from the camera head. System: not cut off.;Isolate, *System;65 32
..Eng;0;The engineering channel.;;65
...Wire Mode;1;Four-wire or two-wire connection to the studio.;*4wire, 2wire;65 31
...Volt/Cur drive;S;The guide only calls this an advanced setting.;*4wire, 2wire;65
...2/4 wire;S;The guide only calls this an advanced setting.;*4wire, 2wire;65
...Level;1;Attenuation of the channel. Only with four-wire. With two-wire it is always 0 dB.;0dB, *6dB;65 32
...Side Tone;1;Volume of your own voice.;0..99 (50);65 32
..Prod;0;The production channel.;;65
...Wire Mode;1;Four-wire or two-wire connection to the studio.;*4wire, 2wire;65 31
...Volt/Cur drive;S;The guide only calls this an advanced setting.;*4wire, 2wire;65
...2/4 wire;S;The guide only calls this an advanced setting.;*4wire, 2wire;65
...Level;1;Attenuation of the channel. Only with four-wire. With two-wire it is always 0 dB.;0dB, *6dB;65 32
...Side Tone;1;Volume of your own voice.;0..99 (50);65 32
..Prog;0;The program channel.;;65
...Wire Mode;1;Four-wire or two-wire connection to the studio.;*4wire, 2wire;65 31
...Level;1;Attenuation of the channel. Only with four-wire. With two-wire it is always 0 dB.;0dB, *6dB;65 32
Install;0;Camera number, timing, clock, tally, networks and video formats.;;66
.Cam Conn;0;The connection with the camera.;;66
..ConnectType;2;Cable: camera and XCU are joined by the camera cable. Network: by the Media Network. Only with the GVLC-XF-Direct-IP eLicense.;*Cable, Network;66
..Name;2;Network name of the XCU. Only with the GVLC-XF-Direct-IP eLicense.;#a name;66
..Number;2;The camera number.;1..99 (1);66 26
..Streams;0;Pictures that go to the camera.;;66
...BackPanel ExtOut;S;Sends the external video to the camera adapter. Off saves bandwidth in Direct IP mode.;Off, *On;66
...Teleprompter;S;Sends the teleprompter picture to the camera adapter. Off saves bandwidth in Direct IP mode.;Off, *On;66
.Alias;2;Your own name for the camera system.;#a name;66
.Device ID;2;Name of this XCU.;#a name;66
.Timing;0;Puts the outputs in time with the studio.;;66
..H Phase;0;Horizontal synchronization phase.;0..99 (50);66 32
..IP Video Out;0;Moves the outgoing pictures on the Media Network earlier or later than the reference, in microseconds.;-5000..5000 (0);66 56
..UHD Out;0;Moves the outgoing UHD pictures earlier or later than the reference, in microseconds.;-5000..5000 (0);66 57
..HS;0;Moves the outgoing HS pictures earlier or later than the reference, in microseconds.;-5000..5000 (0);66
..TICO Out;0;Moves the outgoing TICO pictures earlier or later than the reference, in microseconds.;-5000..5000 (0);66 57
..Audio Delay;0;Delays the outgoing sound, in milliseconds.;0..170 (0);66
..Shift;0;Moves the outputs in time. One frame at most.;;66
...Pixels;S;Shift in pixels.;0..1920 (0);66 32
...Lines;S;Shift in video lines.;0..1080 (0);66 32
.Time/Date;0;The clock.;;66
..Time;2;Shows the time.;?the time;66
..Date;2;Shows the date.;?the date;66
..Change Time;0;Sets the time.;;66
...Hours (24h);2;Hours.;0..23 (0);66
...Minutes;2;Minutes.;0..59 (0);67
...Set time;2;Uses the new time.;exec;67
..Change Date;0;Sets the date.;;67
...Day;2;Day.;1..31 (1);67
...Month;2;Month.;1..12 (1);67
...Year;2;Year.;2000..2199 (2015);67
...Set date;2;Uses the new date.;exec;67
..Status;2;State of the clock.;?*NotSet, DataLoss, Error, Ok;67
..Batt. Status;2;State of the battery inside.;?*Ok, Low, Error;67
..Battery;2;Level of the battery inside.;?0..9999;67
.Signalling input;0;Tally and call inputs.;;67
..Onair Source;0;Where On Air comes from. GPIO: the Signalling connector. Ethernet: the C2IP network, such as an OCP 400.;*GPIO, Ethernet;67
..Onair R Inp.;0;Which state of the input switches the red On Air on. The first word is the state that means active.;*Low/High, High/Low, Open/High, High/Open;67 20
..Onair Y Inp.;0;The same for the yellow On Air (ISO).;*Low/High, High/Low, Open/High, High/Open;67 20
..Call Input;0;The same for the Call input.;*Low/High, High/Low, Open/High, High/Open;67 20
.Signalling Outp.;0;Tally outputs.;;67
..Crash2Air;1;The guide only calls this an advanced setting.;On, *Off;67
.C2IP Network;0;The control network.;;67
..IP Settings;0;Addresses on the control network.;;67
...IP mode;0;Automatic or manual addresses.;*Auto, Manual;67
...Subnet Mask;0;Subnet mask, for manual addresses.;0..31 (0);67
...BS;0;Address of the XCU, for manual addresses. The table lists BS, CAM and Def GW under a line IPs.;#an IP address;67
...CAM;0;Address of the camera head, for manual addresses.;#an IP address;67
...Def GW;0;Address of the default gateway, for manual addresses.;#an IP address;67
...Apply settings;0;Uses the new addresses.;exec;67
..Nameserver 1;0;Name server 1.;;67
...Use server;0;Turns the name server on. Camera Connect needs the Nameserver eLicense.;*No, Yes;68
...Status;0;State of the name server.;?*Off, Unknown, Active, Unavail;68
...IP;0;Address of the name server.;#an IP address;68
...Apply settings;0;Uses the new address.;exec;68
..Nameserver 2;0;Name server 2.;;68
...Use server;0;Turns the name server on. Camera Connect needs the Nameserver eLicense.;*No, Yes;68
...Status;0;State of the name server.;?*Off, Unknown, Active, Unavail;68
...IP;0;Address of the name server.;#an IP address;68
...Apply settings;0;Uses the new address.;exec;68
.Media Network;0;Pictures and sound over 10 gigabit Ethernet.;;68
..Port A;0;Primary network.;;68
...Local IP;0;Own addresses of these ports.;;68
....Subnet Mask;0;Subnet mask of ports A1 and A2.;0..31 (0);68
....A1 IP;0;Address of port A1.;#an IP address;68
....A2 IP;0;Address of port A2.;#an IP address;68
....GW IP;0;Gateway for ports A1 and A2.;#an IP address;68
...Outgoing Streams;0;Where pictures and sound are sent to.;;68
....Main Video;0;The main picture.;;68
.....Protocol;0;Protocol of the main picture. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;68
.....IP;0;Address that the main picture goes to, or its first part when it is sent in parts.;#an IP address;68
.....PortNr;0;Port number that the main picture goes to.;0..65535 (0);68
.....4K IP Output;3;4K compressed with TICO, or uncompressed. Uncompressed only works with an LDX 86N camera.;*Tico, Uncompr;68
.....SubStrConf;0;With uncompressed 4K: how the addresses of parts 2 to 4 are filled in.;AutofillIP, AutofillPrt, *Manual;69
.....Stream 2;0;Part 2 of the main picture.;;69
......IP;0;Address that part 2 goes to.;#an IP address;69
......PortNr;0;Port number that part 2 goes to.;0..65535 (0);69
.....Stream 3;0;Part 3 of the main picture.;;69
......destIP;0;Address that part 3 goes to.;#an IP address;69
......destPortNr;0;Port number that part 3 goes to.;0..65535 (0);69
.....Stream 4;0;Part 4 of the main picture.;;69
......IP;0;Address that part 4 goes to.;#an IP address;69
......PortNr;0;Port number that part 4 goes to.;0..65535 (0);69
....Live Video;0;The live picture. In XDR mode it can be HDR or SDR, and in 4K mode it is a 1080p picture. It needs the XDR eLicense on the camera.;;69
.....Protocol;0;Protocol of the live picture. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;69
.....IP;0;Address that the live picture goes to.;#an IP address;69
.....PortNr;0;Port number that the live picture goes to.;0..65535 (0);69
....Monitoring Video;0;The monitoring picture.;;69
.....Protocol;0;Protocol of the monitoring picture. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;69
.....IP;0;Address that the monitoring picture goes to.;#an IP address;69
.....PortNr;0;Port number that the monitoring picture goes to.;0..65535 (0);69
....Audio;0;The sound, as an AES67 stream.;;69
.....IP;0;Address that the sound goes to.;#an IP address;69
.....PortNr;0;Port number that the sound goes to.;0..65535 (0);69
.....Number of Ch;0;Number of channels in the stream. What each channel carries is fixed.;2, 4, 6, *8, 16;69
.....Packet Time;0;Packet time of the stream.;0.125 ms, 0.250 ms, *1 ms;69
....Intercom;0;The intercom, as an AES67 stream.;;70
.....IP;0;Address that the intercom goes to.;#an IP address;70
.....PortNr;0;Port number that the intercom goes to.;0..65535 (0);70
.....Number of Ch;0;Number of channels in the stream. What each channel carries is fixed.;2, 4, 6, *8, 16;70
.....Packet Time;0;Packet time of the stream.;0.125 ms, 0.250 ms, *1 ms;70
...Incoming Streams;0;Pictures and sound that the XCU receives.;;70
....Extern 1;0;Incoming external picture 1.;;70
.....Protocol;0;Protocol of the external picture 1. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;70
.....PortNr;0;Port number on which the external picture 1 arrives.;0..65535 (0);70
.....Multicast;0;Yes for a multicast address, No for unicast.;*No, Yes;70
.....IP;0;Multicast address, when Multicast is Yes.;#an IP address;70
....Extern 2;0;Incoming external picture 2.;;70
.....Protocol;0;Protocol of the external picture 2. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;70
.....PortNr;0;Port number on which the external picture 2 arrives.;0..65535 (0);70
.....Multicast;0;Yes for a multicast address, No for unicast.;*No, Yes;70
.....IP;0;Multicast address, when Multicast is Yes.;#an IP address;70
....Teleprompter;0;Incoming teleprompter picture.;;70
.....Protocol;0;Protocol of the teleprompter picture. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;70
.....PortNr;0;Port number on which the teleprompter picture arrives.;0..65535 (0);70
.....Multicast;0;Yes for a multicast address, No for unicast.;*No, Yes;70
.....IP;0;Multicast address, when Multicast is Yes.;#an IP address;70
....Audio;0;Incoming sound.;;70
.....PortNr;0;Port number on which the sound arrives.;0..65535 (0);70
.....Multicast;0;Yes for a multicast address, No for unicast.;*No, Yes;70
.....IP;0;Multicast address, when Multicast is Yes.;#an IP address;70
.....Number of ch;0;Number of channels in the stream. What each channel carries is fixed.;2, 4, 6, *8, 16;71
.....Buffer size;0;Buffer for the AES67 packets.;0.33 ms, 0.67 ms, 1 ms, 2 ms, *3 ms, 4 ms, 8 ms, 15 ms;71
....Intercom;0;Incoming intercom.;;71
.....PortNr;0;Port number on which the intercom arrives.;0..65535 (0);71
.....Multicast;0;Yes for a multicast address, No for unicast.;*No, Yes;71
.....IP;0;Multicast address, when Multicast is Yes.;#an IP address;71
.....Number of ch;0;Number of channels in the stream. What each channel carries is fixed.;2, 4, 6, *8, 16;71
.....Buffer size;0;Buffer for the AES67 packets.;0.33 ms, 0.67 ms, 1 ms, 2 ms, *3 ms, 4 ms, 8 ms, 15 ms;71
..Port B;0;Secondary network.;;71
...Local IP;0;Own addresses of these ports.;;71
....Subnet Mask;0;Subnet mask of ports B1 and B2.;0..31 (0);71
....B1 IP;0;Address of port B1.;#an IP address;71
....B2 IP;0;Address of port B2.;#an IP address;71
....GW IP;0;Gateway for ports B1 and B2.;#an IP address;71
...Outgoing Streams;0;Where pictures and sound are sent to.;;71
....Main Video;0;The main picture.;;71
.....SubStrConf;0;With uncompressed 4K: how the addresses of parts 2 to 4 are filled in.;AutofillIP, AutofillPrt, *Manual;71
.....Stream 1;0;Part 1 of the main picture.;;71
......IP;0;Address that part 1 goes to.;#an IP address;71
......PortNr;0;Port number that part 1 goes to.;0..65535 (0);71
.....Stream 2;0;Part 2 of the main picture.;;71
......IP;0;Address that part 2 goes to.;#an IP address;71
......PortNr;0;Port number that part 2 goes to.;0..65535 (0);71
.....Stream 3;0;Part 3 of the main picture.;;71
......destIP;0;Address that part 3 goes to.;#an IP address;71
......destPortNr;0;Port number that part 3 goes to.;0..65535 (0);72
.....Stream 4;0;Part 4 of the main picture.;;72
......IP;0;Address that part 4 goes to.;#an IP address;72
......PortNr;0;Port number that part 4 goes to.;0..65535 (0);72
....Live Video;0;The live picture. In XDR mode it can be HDR or SDR, and in 4K mode it is a 1080p picture. It needs the XDR eLicense on the camera.;;72
.....Protocol;0;Protocol of the live picture. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;72
.....IP;0;Address that the live picture goes to.;#an IP address;72
.....PortNr;0;Port number that the live picture goes to.;0..65535 (0);72
....Monitoring Video;0;The monitoring picture.;;72
.....Protocol;0;Protocol of the monitoring picture. ST2022-6 carries SDI signals over IP, ST2110-20 only the picture.;*ST2022-6, ST2110-20;72
.....IP;0;Address that the monitoring picture goes to.;#an IP address;72
.....PortNr;0;Port number that the monitoring picture goes to.;0..65535 (0);72
....Audio;0;The sound, as an AES67 stream.;;72
.....IP;0;Address that the sound goes to.;#an IP address;72
.....PortNr;0;Port number that the sound goes to.;0..65535 (0);72
.....Number of Ch;0;Number of channels in the stream. What each channel carries is fixed.;2, 4, 6, *8, 16;72
.....Packet Time;0;Packet time of the stream.;0.125 ms, 0.250 ms, *1 ms;72
....Intercom;0;The intercom, as an AES67 stream.;;72
.....IP;0;Address that the intercom goes to.;#an IP address;72
.....PortNr;0;Port number that the intercom goes to.;0..65535 (0);72
.....Number of Ch;0;Number of channels in the stream. What each channel carries is fixed.;2, 4, 6, *8, 16;72
.....Packet Time;0;Packet time of the stream.;0.125 ms, 0.250 ms, *1 ms;72
..Stream Enabling;0;Which streams are sent, and on which ports.;;72
...Main;0;Off, only on port A, or on both ports as a spare (redundant).;Off, *Port A, Port A+B;73 54
...Live;0;Off, only on port A, or on both ports as a spare (redundant).;Off, *Port A, Port A+B;73 54
...Monitoring;0;Off, only on port A, or on both ports as a spare (redundant).;Off, *Port A, Port A+B;73 54
...Audio;0;Off, only on port A, or on both ports as a spare (redundant).;Off, *Port A, Port A+B;73 54
...Intercom;0;Off, only on port A, or on both ports as a spare (redundant).;Off, *Port A, Port A+B;73 54
..ARPreq to DefGw;0;Sends ARP requests to the default gateway. ARP finds the hardware address that belongs to a network address.;*Off, On;73
..IGMP Version;0;Version of IGMP for multicast. v3 allows multicast from one chosen source.;*v2, v3;73
.Reference Source;0;What the camera system locks to.;;73
..Source;0;RefVideoIn: the sync on Ref in. PTP: the clock on the Media Network.;*RefVideoIn, PTP;73 52
..PTP Profile;0;Kind of PTP. With User you fill in the PTP Settings yourself. The table gives no start value.;SMPTE2059, AES67, AES-SMPTE, User;74 52
..PTP Settings;0;Only for the profile User.;;74
...Domain Nr;0;PTP domain number.;0..255 (0);74
...DelayReqInterval;0;PTP delay request interval.;-4..1 (-2);74
...ReceiptTimeout;0;PTP receipt timeout. The table repeats the text of the line above it here.;2..10 (3);74
.AFD;0;Active Format Description: a code in the picture that tells its shape.;;74
..Insert;S;The guide only calls this an advanced setting.;On, *Off;74
..Setting;3;Which code goes in.;*16:9 (Full), 4:3 (Center);74
.Video inputs;0;Whether external pictures come from the BNC connectors or from the Media Network.;;74
..Pref. EXT1 Src;3;Preferred source for external input 1: the BNC connector or the Media Network.;BNC, *IP;74
..Used Src;S;The guide only calls this an advanced setting.;BNC, *IP;74
..Pref. EXT2 Src;3;Preferred source for external input 2: the BNC connector or the Media Network.;BNC, *IP;74
..Used Src;S;The guide only calls this an advanced setting.;BNC, *IP;74
..Pref. TP Src;3;Preferred source for the teleprompter input: the BNC connector or the Media Network.;BNC, *IP;74
..Used Src;S;The guide only calls this an advanced setting.;BNC, *IP;74
.No Signal;3;What the outputs show when no camera is connected.;*Col.Bar, Black;74
.Video Mode;3;Video mode of the test signal, when no camera is connected. The table only prints 1080i50 ... 1080p59.;#a video mode;74
.4K Mode;3;How 4K is split over four connectors. 4 Quad: four squares. IntLeave: 2 Sample Interleave (2SI).;*4 Quad, IntLeave;74 98
.SDI Live Out;3;Format of connectors D, when the XCU is not in a 4K mode. The choice depends on the video mode. The table gives no single start value.;SD, 1080i, 720p, 1080p;74 96 99
.4K Live Out;3;Format of connectors E, when the XCU is in a 4K mode.;*1080i, 720p, 1080p;74 98
.SDI Live Src;3;SDR or HDR on the Live output, when HDR is on in the camera. It needs the XDR eLicense. The table names connectors E, pages 96 and 97 name connectors D.;*SDR, HDR;75 96
.SDI Live Mode;3;In high speed modes: how the Live picture on connectors D is made from the phases. Combined gives the highest signal level but can blur. 1 Phase is the sharpest, with a lower level. 2 and 3 Phases only work at 6 times speed.;*Combined, 1 Phase, 2 Phases, 3 Phases;75 99
.3G Output;3;SMPTE 425M mapping of the main outputs in 1080p. Level A: direct. Level B: dual link.;*Level A, Level B;75 97
.2SI Payload ID;3;Payload ID in the 4K modes. Only for older equipment.;*2SI, 3G;75
.SD AspectRatio;3;Picture shape of the SD outputs.;*16:9, 4:3;75
.HDSDI LensData;S;The guide only calls this an advanced setting.;*Off, On;75
Security;0;What the operator may change.;;75
.Installed level;0;The user level of the XCU. Switch the unit off and on to use the change.;*User 0, User 1, User 2, User 3;75 30
.PIN Code;2;Opens the Service level.;#a PIN code;75 30
.DeviceID Reset;S;Puts the device ID back to its factory value.;exec;75
.Factory Defaults;S;Puts all settings back to the factory settings.;exec;75
.Clear NVRAM;S;Clears the memory that keeps its contents without power.;exec;75
Diagnostics;0;State of the camera power, cable, networks and boards.;;76
.Cable Power;0;Power to the camera.;;76
..Camera Power;2;The guide only calls this an advanced setting.;*On, Off;76
..Connector;2;The guide only calls this an advanced setting.;?*None, Fiber, Error;76
..Status;2;The guide only calls this an advanced setting.;?*Unknown, Open, Power Off, Overload, Short, Cam Off, Cam On, Error;76
..Int.Error;2;The guide only calls this an advanced setting.;?*Unknown, VMtest, STtest, CStest, FBtest, Start, Shutdown, nonFlex, Family;76
.Transmission;0;The connection with the camera.;;76
..Transm. path;0;The guide only calls this an advanced setting.;?*XF;76
..Transm. select;0;Kind of connection.;;76
...Priority;0;The guide only calls this an advanced setting.;*Auto, Fiber;76
...Transmission;0;The guide only calls this an advanced setting.;*Fiber, XF Fiber;76
..Fiber Detected;0;The guide only calls this an advanced setting.;?Yes, *No;76
..Video Detected;0;The guide only calls this an advanced setting.;?Yes, *No;76
..Fiber;0;The two glass fibers.;;76
...Fib A (CAM->XCU);0;Fiber from the camera to the XCU.;;76
....Cable Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;76
....Signal Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;76
....RX Margin;0;The guide only calls this an advanced setting.;?-100..100;76
....Signal Error cnt;0;The guide only calls this an advanced setting.;?0..65535;76
...Fib B (XCU->CAM);0;Fiber from the XCU to the camera.;;76
....Cable Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;76
....Signal Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;76
....RX Margin;0;The guide only calls this an advanced setting.;?-100..100;76
....Signal Error cnt;S;The guide only calls this an advanced setting.;?0..65535;76
..Ethernet Tunnel;0;The network connection through the camera cable.;;76
...XCU;0;The guide only calls this an advanced setting.;*Off, 10Mb, 100Mb, 1000Mb;76
...CAM;0;The guide only calls this an advanced setting.;*Off, On;76
...Active;0;The guide only calls this an advanced setting.;?Yes, *No;76
..F2T Converter;0;Fiber to triax converter. Only when that unit is connected.;;76
...Temperature;0;The guide only calls this an advanced setting.;?Ok, *Unknown, Critic, Error;76
...FPGA Temp;S;The guide only calls this an advanced setting.;?-128..127;76
...Package;0;The guide only calls this an advanced setting.;?Ok, *Not Ok;77
...Package 12NC;0;The guide only calls this an advanced setting.;?0..65535;77
...Package Version;0;The guide only calls this an advanced setting.;?0..65535;77
..Transm. Details;0;Measured values of the connection.;;77
...Fiber;0;Measured values of the fiber connection.;;77
....Fiber Locked;S;The guide only calls this an advanced setting.;?Yes, *No;77
....-> BS;0;To the base station.;;77
.....RX Margin;S;The guide only calls this an advanced setting.;?-100..100;77
.....Signal Err Count;S;The guide only calls this an advanced setting.;?0..65535;77
.....Ethernet Err/sec;S;The guide only calls this an advanced setting.;?a number;77
.....EYE value;S;The guide only calls this an advanced setting.;?0..65535;77
....-> CAM;0;To the camera. The table prints RX Margin twice.;;77
.....RX Margin;S;The guide only calls this an advanced setting.;?-100..100;77
.....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;77
.....RX Margin;S;The guide only calls this an advanced setting.;?-100..100;77
.....Signal Err Count;S;The guide only calls this an advanced setting.;?0..65535;77
.....Ethernet Err/sec;S;The guide only calls this an advanced setting.;?a number;77
.....EYE value;S;The guide only calls this an advanced setting.;?0..65535;77
....<- CAM;0;From the camera.;;77
.....RX Margin;S;The guide only calls this an advanced setting.;?-100..100;77
.....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;77
....SFP Module;0;The optical module for the camera cable.;;77
.....Opt. Module;S;The guide only calls this an advanced setting.;?*Unavail, Unknown, EOLP139610, EOLP139620, BI1696-9AD, BI1696-9DA;77
.....RX Power;S;The guide only calls this an advanced setting.;?-100..100;77
.....TX Power;S;The guide only calls this an advanced setting.;?-100..100;77
.....Temp;S;The guide only calls this an advanced setting.;?-128..127;77
.....Loss Count;S;The guide only calls this an advanced setting.;?0..65535;77
....Ethernet Load;0;Network traffic.;;77
.....Rx Mb/sec;S;The guide only calls this an advanced setting.;?0..65535;77
.....Tx Mb/sec;S;The guide only calls this an advanced setting.;?0..65535;77
....Ethernet Packets;0;Network packets.;;77
.....valid/sec;S;The guide only calls this an advanced setting.;?no values given;77
.....error;S;The guide only calls this an advanced setting.;?no values given;77
.....error/sec;S;The guide only calls this an advanced setting.;?no values given;77
.....FEC Corr;S;The guide only calls this an advanced setting.;?no values given;77
.....FEC Corr/sec;S;The guide only calls this an advanced setting.;?no values given;77
.....Reset Errors;S;The guide only calls this an advanced setting.;exec;77
....Ethernet Network;0;State of the network connection.;;77
.....Status;S;The guide only calls this an advanced setting.;?0..255;78
.....IP;S;The guide only calls this an advanced setting.;?no values given;78
.....Stream Locked;S;The guide only calls this an advanced setting.;?0..65535;78
.....Stream RxBuf_0;S;The guide only calls this an advanced setting.;?0..65535;78
.....Stream RxBuf_1;S;The guide only calls this an advanced setting.;?0..65535;78
.....Stream RxBuf_2;S;The guide only calls this an advanced setting.;?0..65535;78
....Streams;0;Streams through the camera cable.;;78
.....Tx Available;S;The guide only calls this an advanced setting.;?no values given;78
.....Tx Not Used;S;The guide only calls this an advanced setting.;?no values given;78
.....Rx Requested;S;The guide only calls this an advanced setting.;?no values given;78
.....Rx Subscribed;S;The guide only calls this an advanced setting.;?no values given;78
....Ethernet Tunnel;0;Details of the network connection through the camera cable.;;78
.....MDIO;S;The guide only calls this an advanced setting.;?*Ok, Error;78
.....SGMII;S;The guide only calls this an advanced setting.;?*Ok, Error;78
.....PhySpeed;S;The guide only calls this an advanced setting.;?*Off, 10Mb, 100Mb, 1000Mb;78
.....Tunnel Active;S;The guide only calls this an advanced setting.;?Yes, *No;78
.....XCU;S;The guide only calls this an advanced setting.;*Off, On;78
.....CAM;S;The guide only calls this an advanced setting.;*Off, On;78
.....Rx Packets;S;The guide only calls this an advanced setting.;?no values given;78
.....Tx Packets;S;The guide only calls this an advanced setting.;?no values given;78
...Audio mute;S;The guide only calls this an advanced setting.;Off, *On;78
...Video mute;S;The guide only calls this an advanced setting.;Off, *On;78
..Data Error Stats;0;Counted data errors.;;78
...UART Errors;S;The guide only calls this an advanced setting.;?0..65335;78
...Decompr Errors;S;The guide only calls this an advanced setting.;?0..65335;78
...IP Errors;S;The guide only calls this an advanced setting.;?0..65335;78
...TCP Errors;S;The guide only calls this an advanced setting.;?0..65335;78
...TCP Retries;S;The guide only calls this an advanced setting.;?0..65335;78
...Reset Statistics;S;The guide only calls this an advanced setting.;*Off, On;78
.C2IP Network;0;The control network.;;78
..Communication;0;Devices on the control network.;;78
...Cam Connected;2;The guide only calls this an advanced setting.;?Yes, *No;78
...C2IP Panels;2;The guide only calls this an advanced setting.;?0..99;78
...LDK Connect Gw;2;The guide only calls this an advanced setting.;?0..99;78
..Ethernet;0;The network connection.;;78
...MAC-Address 1;2;The guide only calls this an advanced setting.;?the address;78
...MAC-Address 2;2;The guide only calls this an advanced setting.;?the address;78
...Link state;2;The guide only calls this an advanced setting.;?Connected, Disconn;78
...Link type;2;The guide only calls this an advanced setting.;?*Unknown, 10Mb/Half, 10Mb/Full, 100Mb/Half, 100Mb/Full, Negotiate;79
...Loopback test;0;Test of the data connection.;;79
....Loopback test;S;The guide only calls this an advanced setting.;*Off, On;79
....Data count;S;The guide only calls this an advanced setting.;?no values given;79
....Data errors;S;The guide only calls this an advanced setting.;?0..65535;79
....Data loss;S;The guide only calls this an advanced setting.;?0..65535;79
.Media Network;0;State of the 10 gigabit ports and the streams.;;79
..SFP Modules;0;Which modules are in the slots.;;79
...Port A1;1;The guide only calls this an advanced setting.;?*Unavail, Present;79
...Port A2;1;The guide only calls this an advanced setting.;?*Unavail, Present;79
...Port B1;1;The guide only calls this an advanced setting.;?*Unavail, Present;79
...Port B2;1;The guide only calls this an advanced setting.;?*Unavail, Present;79
..SFP Module Info;0;Measured values of one module.;;79
...Module;1;The guide only calls this an advanced setting.;*port A1, port A2, port B1, port B2;79
...Type;1;The guide only calls this an advanced setting.;?*Unavail, Unknown, Optical, Passive, Active, BNC_12G;79
...RX Power;1;The guide only calls this an advanced setting.;?-100..100;79
...TX Power;1;The guide only calls this an advanced setting.;?-100..100;79
...EYE Value;1;The guide only calls this an advanced setting.;?0..65535;79
...Voltage;1;The guide only calls this an advanced setting.;?2020..4570;79
...Current;1;The guide only calls this an advanced setting.;?0..510;79
...Cable Length;1;The guide only calls this an advanced setting.;?0..500;79
...Temp;1;The guide only calls this an advanced setting.;?-128..127;79
...Link;1;The guide only calls this an advanced setting.;?Yes, No;79
...Loss Count;1;The guide only calls this an advanced setting.;?0..65535;79
...Name;1;The guide only calls this an advanced setting.;?no values given;79
..Outgoing Streams;0;Used speed per port, and whether each stream is locked.;;79
...Port A1 Mb/s;1;The guide only calls this an advanced setting.;?0..65535;79
...Port A2 Mb/s;1;The guide only calls this an advanced setting.;?0..65535;79
...Port B1 Mb/s;1;The guide only calls this an advanced setting.;?0..65535;79
...Port B2 Mb/s;1;The guide only calls this an advanced setting.;?0..65535;79
...Main video;0;The main picture. A is port A, B is port B.;;79
....Stream 1A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;79
....Stream 1B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;79
....Stream 2A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;79
....Stream 2B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;79
....Stream 3A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;79
....Stream 3B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
....Stream 4A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
....Stream 4B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
...Live video;0;State of this stream on port A and port B.;;80
....Stream A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
....Stream B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
...Monitoring video;0;State of this stream on port A and port B.;;80
....Stream A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
....Stream B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
...Audio;0;State of this stream on port A and port B.;;80
....Stream A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
....Stream B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
...Intercom;0;State of this stream on port A and port B.;;80
....Stream A Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
....Stream B Locked;1;The guide only calls this an advanced setting.;?Yes, *No;80
..Incoming Streams;0;What arrives at the ports.;;80
...Port A1;0;Traffic at this port.;;80
....Mbit/Sec;1;The guide only calls this an advanced setting.;?0..65535;80
....Ethernet Packets;0;Network packets. The table gives no user level.;;80
.....valid/sec;1;The guide only calls this an advanced setting.;?no values given;80
.....error;1;The guide only calls this an advanced setting.;?no values given;80
.....error/sec;1;The guide only calls this an advanced setting.;?no values given;80
...Port A2;0;Traffic at this port.;;80
....Mbit/Sec;1;The guide only calls this an advanced setting.;?0..65535;80
....Ethernet Packets;0;Network packets. The table gives no user level.;;80
.....valid/sec;1;The guide only calls this an advanced setting.;?no values given;80
.....error;1;The guide only calls this an advanced setting.;?no values given;80
.....error/sec;1;The guide only calls this an advanced setting.;?no values given;80
...Port B1;0;Traffic at this port.;;80
....Mbit/Sec;1;The guide only calls this an advanced setting.;?0..65535;80
....Ethernet Packets;0;Network packets. The table gives no user level.;;80
.....valid/sec;1;The guide only calls this an advanced setting.;?no values given;80
.....error;1;The guide only calls this an advanced setting.;?no values given;80
.....error/sec;1;The guide only calls this an advanced setting.;?no values given;80
...Port B2;0;Traffic at this port.;;80
....Mbit/Sec;1;The guide only calls this an advanced setting.;?0..65535;80
....Ethernet Packets;0;Network packets. The table gives no user level.;;80
.....valid/sec;1;The guide only calls this an advanced setting.;?no values given;80
.....error;1;The guide only calls this an advanced setting.;?no values given;80
.....error/sec;1;The guide only calls this an advanced setting.;?no values given;80
...Extern 1;0;State of this picture.;;80
....Locked;1;The guide only calls this an advanced setting.;?Yes, *No;81
....Valid;1;The guide only calls this an advanced setting.;?Yes, *No;81
....Stream;1;The guide only calls this an advanced setting.;?*unknown, 2022-6;81
....Pkt Buffer;1;The guide only calls this an advanced setting.;?0..65535;81
....Stream Info;0;What the picture is.;;81
.....Map;1;The guide only calls this an advanced setting.;?0..255;81
.....Frame;1;The guide only calls this an advanced setting.;?*unknown, NTSC, PAL, 1080i, 1080p, 1080psf, 720p;81
.....FrameRate;1;The guide only calls this an advanced setting.;?*unknown, 60, 59.95, 50, 48, 47.95, 30, 29.95, 25, 24, 23.95;81
.....Sample;1;The guide only calls this an advanced setting.;?*unknown, 422_10, 444_10, 4444_10, 422_12, 444_12, 4444_12, 4224_12;81
...Extern 2;0;State of this picture.;;81
....Locked;1;The guide only calls this an advanced setting.;?Yes, *No;81
....Valid;1;The guide only calls this an advanced setting.;?Yes, *No;81
....Stream;1;The guide only calls this an advanced setting.;?*unknown, 2022-6;81
....Pkt Buffer;1;The guide only calls this an advanced setting.;?0..65535;81
....Stream Info;0;What the picture is.;;81
.....Map;1;The guide only calls this an advanced setting.;?0..255;81
.....Frame;1;The guide only calls this an advanced setting.;?*unknown, NTSC, PAL, 1080i, 1080p, 1080psf, 720p;81
.....FrameRate;1;The guide only calls this an advanced setting.;?*unknown, 60, 59.95, 50, 48, 47.95, 30, 29.95, 25, 24, 23.95;81
.....Sample;1;The guide only calls this an advanced setting.;?*unknown, 422_10, 444_10, 4444_10, 422_12, 444_12, 4444_12, 4224_12;81
...TelePrompter;0;State of this picture.;;81
....Locked;1;The guide only calls this an advanced setting.;?Yes, *No;81
....Valid;1;The guide only calls this an advanced setting.;?Yes, *No;81
....Stream;1;The guide only calls this an advanced setting.;?*unknown, 2022-6;81
....Pkt Buffer;1;The guide only calls this an advanced setting.;?0..65535;81
....Stream Info;0;What the picture is.;;81
.....Map;1;The guide only calls this an advanced setting.;?0..255;81
.....Frame;1;The guide only calls this an advanced setting.;?*unknown, NTSC, PAL, 1080i, 1080p, 1080psf, 720p;81
.....FrameRate;1;The guide only calls this an advanced setting.;?*unknown, 60, 59.95, 50, 48, 47.95, 30, 29.95, 25, 24, 23.95;82
.....Sample;1;The guide only calls this an advanced setting.;?*unknown, 422_10, 444_10, 4444_10, 422_12, 444_12, 4444_12, 4224_12;82
...Audio;0;State of this stream.;;82
....Stream;1;The guide only calls this an advanced setting.;?Yes, *No;82
....Locked;1;The guide only calls this an advanced setting.;?Yes, *No;82
....Min.Buffer;1;The guide only calls this an advanced setting.;?0..65535;82
....Max.Buffer;1;The guide only calls this an advanced setting.;?0..65535;82
....Overflow;1;The guide only calls this an advanced setting.;?0..65535;82
....Underflow;1;The guide only calls this an advanced setting.;?0..65535;82
....Reset Counters;1;The guide only calls this an advanced setting.;exec;82
...Intercom;0;State of this stream.;;82
....Stream;1;The guide only calls this an advanced setting.;?Yes, *No;82
....Locked;1;The guide only calls this an advanced setting.;?Yes, *No;82
....Min.Buffer;1;The guide only calls this an advanced setting.;?0..65535;82
....Max.Buffer;1;The guide only calls this an advanced setting.;?0..65535;82
....Overflow;1;The guide only calls this an advanced setting.;?0..65535;82
....Underflow;1;The guide only calls this an advanced setting.;?0..65535;82
....Reset Counters;1;The guide only calls this an advanced setting.;exec;82
..PTP;0;The clock on the Media Network.;;82
...Status;1;Whether the XCU is locked to the PTP clock.;?*Listening, Calibrating, Locked, Off;82 52
...Path Delay;1;The table gives no explanation.;?no values given;82
...Offset to Master;1;The table gives no explanation.;?no values given;82
...GM Info;0;The clock that the XCU is locked to (the grandmaster).;;82
....ID;1;ID of that clock.;?no values given;82
....IP Addr;1;Address of that clock.;?no values given;82
....Prio 1;1;The table gives no explanation.;?0..255;82
....Prio 2;1;The table gives no explanation.;?0..255;82
....Class;1;The table gives no explanation.;?0..255;82
....Accuracy;1;The table gives no explanation.;?0..255;82
.Temperature;0;Temperatures and fan.;;82
..Warning;2;The guide only calls this an advanced setting.;?*None, Transm, Fan, Fan+T, !STOP!, FactKey;82
..Fan;0;Fan speed. The table gives no unit.;;82
...Actual;0;The guide only calls this an advanced setting.;?0..6000;82
...Required;0;The guide only calls this an advanced setting.;?0..6000;83
..Temp (C);0;Temperatures in degrees C.;;83
...Power;0;The guide only calls this an advanced setting.;?-128..127;83
...Generic FPGA0;0;The guide only calls this an advanced setting.;?-128..127;83
...Generic FPGA1;0;The guide only calls this an advanced setting.;?-128..127;83
...Transm FPGA;0;The guide only calls this an advanced setting.;?-128..127;83
...SFP Module;0;The guide only calls this an advanced setting.;?-128..127;83
..Temp (F);0;Temperatures in degrees F.;;83
...Power;0;The guide only calls this an advanced setting.;?-197..261;83
...Generic FPGA0;0;The guide only calls this an advanced setting.;?-197..261;83
...Generic FPGA1;0;The guide only calls this an advanced setting.;?-197..261;83
...Transm FPGA;0;The guide only calls this an advanced setting.;?-197..261;83
...SFP Module;0;The guide only calls this an advanced setting.;?-197..261;83
.Video inputs;0;State of the external pictures and the sync.;;83
..Extern 1;0;State of this input.;;83
...Source;1;The guide only calls this an advanced setting.;?BNC, *IP;83
...SignalDetect;1;The guide only calls this an advanced setting.;?Yes, *No;83
...Locked;1;The guide only calls this an advanced setting.;?Yes, *No;83
...VideoMode;1;The guide only calls this an advanced setting.;?*Unknown, or a video mode;83
..Extern 2;0;State of this input.;;83
...Source;1;The guide only calls this an advanced setting.;?BNC, *IP;83
...SignalDetect;1;The guide only calls this an advanced setting.;?Yes, *No;83
...Locked;1;The guide only calls this an advanced setting.;?Yes, *No;83
...VideoMode;1;The guide only calls this an advanced setting.;?*Unknown, or a video mode;83
..Extern 3;0;State of this input.;;83
...SignalDetect;1;The guide only calls this an advanced setting.;?Yes, *No;83
...Locked;1;The guide only calls this an advanced setting.;?Yes, *No;83
...VideoMode;1;The guide only calls this an advanced setting.;?*Unknown, or a video mode;83
..Teleprompter;0;State of this input.;;83
...Source;1;The guide only calls this an advanced setting.;?BNC, *IP;83
...SignalDetect;1;The guide only calls this an advanced setting.;?Yes, *No;83
...Locked;1;The guide only calls this an advanced setting.;?Yes, *No;83
...VideoMode;1;The guide only calls this an advanced setting.;?*Unknown, or a video mode;83
..Reference In;0;The guide only calls this an advanced setting.;?*Unknown, 1080i59, 1080i50, 720p59, 720p50, 1080p59, 1080p50, 1080i48, PAL, NTSC;84
..Gen Lock;0;The guide only calls this an advanced setting.;?Yes, *No;84
.Audio/Intercom;0;Test tones.;;84
..TestTone Cam;S;The guide only calls this an advanced setting.;*Off, Eng, Prod, Prog;84
..TestTone Analog;S;The guide only calls this an advanced setting.;*Off, Cam, Tracker, Audio 1, Audio 2, AES 3, AES 4;84
..TestTone IP;S;The guide only calls this an advanced setting.;*Off, Eng, Prod, Audio 1, Audio 2, AES 3, AES 4;84
.BS Type;2;The guide only calls this an advanced setting.;?*Unknown, or an XCU type;84
.BS Status;2;The guide only calls this an advanced setting.;?*Ok, Not Ok;84
.BS PID;2;The guide only calls this an advanced setting.;?no values given;84
.CAM Type;2;The guide only calls this an advanced setting.;?no values given;84
.Package Info;0;Software versions.;;84
..Package;2;The guide only calls this an advanced setting.;?*Ok, Not Ok;84
..Package Code;2;The guide only calls this an advanced setting.;?0..65535;84
..Package Version;2;The guide only calls this an advanced setting.;?0..65535;84
..Component;2;The guide only calls this an advanced setting.;*Appl SW, GEB FW, GEB Nios, TRB FW, PFB SW, Config SW, Bootloader;84
..Valid;2;The guide only calls this an advanced setting.;?Ok, *Not Ok, N/A;84
..Code;2;The guide only calls this an advanced setting.;?0..65535;84
..Version;2;The guide only calls this an advanced setting.;?0..65535;84
.PCB Info;0;The circuit boards.;;84
..Board;2;The guide only calls this an advanced setting.;*GEB, UIB, COB, IDB, TRB, PDB, PFB;84
..PID;2;The guide only calls this an advanced setting.;?no values given;84
..Code;2;The guide only calls this an advanced setting.;?0..65535;84
..Status;2;The guide only calls this an advanced setting.;?0..255;84
.Metrics;0;Hours of use and temperatures.;;84
..Metrics;2;The guide only calls this an advanced setting.;?*??, NoAccess, Recovered, Init, Valid;84
..Run Hours;2;The guide only calls this an advanced setting.;?0..65535;84
..Total Run Hours;2;The guide only calls this an advanced setting.;?0..65535;84
..Power Cycles;2;The guide only calls this an advanced setting.;?0..65535;84
..Minimum Temp;2;The guide only calls this an advanced setting.;?no values given;84
..Maximum Temp;2;The guide only calls this an advanced setting.;?no values given;85
Service;0;Log files and memory cards, for service.;;85
.Diag Files;0;Files for fault finding.;;85
..File Selection;0;Which files to write.;;85
...BS Applog;S;The guide only calls this an advanced setting.;*Yes, No;85
...Config Info;S;The guide only calls this an advanced setting.;*Yes, No;85
...Settings Info;S;The guide only calls this an advanced setting.;*Yes, No;85
...Usage Info;S;The guide only calls this an advanced setting.;*Yes, No;85
...Network Info;S;The guide only calls this an advanced setting.;*Yes, No;85
..Storage;S;The guide only calls this an advanced setting.;*None, SDcard, USB, SD+USB;85
..Write Files;S;The guide only calls this an advanced setting.;exec;85
..Current File;S;The guide only calls this an advanced setting.;?*None, Config, Usage, Settings, AppLog;85
.SD Card;0;The memory card.;;85
..Present;S;The guide only calls this an advanced setting.;?Yes, *No;85
..Status;S;The guide only calls this an advanced setting.;?*Unknown, Busy..., OK, Error, NonGV, Init...;85
..Format;S;The guide only calls this an advanced setting.;exec;85
..Copy to USB;S;The guide only calls this an advanced setting.;exec;85
..Data Partition;0;Space on the memory card.;;85
...Status;S;The guide only calls this an advanced setting.;?*Unknown, Busy..., OK, Error, NonGV, Init...;85
...Space Left;S;The guide only calls this an advanced setting.;?a number;85
...Format;S;The guide only calls this an advanced setting.;?*Off, Running;85
.SD Card;0;The table has a second, shorter block with this name.;;85
..Present;S;The guide only calls this an advanced setting.;?Yes, *No;85
..Space Left;S;The guide only calls this an advanced setting.;?0..65535;85`;
const XCUR={n:'Root',kids:[]};
{const st=[XCUR];XCUT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p,s]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v,id,up,kids:null,p:p.split(' '),s};(up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const XCUL=l=>l=='S'?'Service':'User '+l;
const XCUO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1).replace(/\*([^,]+)/,'$1 (start value)').replace(/(\d)\.\.(\d)/,'$1 to $2'):v[0]=='#'?'You fill in: '+v.slice(1)+'. Start value not given.':v=='exec'?'Carries out the action':v.replace(/\*([^,]+)/,'$1 (start value)').replace(/(\d)\.\.(\d)/,'$1 to $2').replace(/\((-?[\d.]+)\)$/,'(start value $1)');
const XCUS={c:' Stored in the cradle.',x:' Stored in the XCU box.'};
const XCUM=XCUR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' Level: '+XCUL(k.lv)+'.'+(XCUS[k.s]||''),opts:XCUO(k.v),p:k.p.map(Number),go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:+m.p[0],what:m.what,items}});
const XCUF=path=>{let o=XCUR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
