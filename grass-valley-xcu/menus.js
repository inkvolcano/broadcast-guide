/* Menu of the XCU: user's guide v1.6 (February 2018), pages 28 and 29 (look) and 37 to 48 (tables).
   One line per item: dots = depth; name;user level;what it does;values;page;stored in (c = cradle, x = XCU box). Level 0 to 3 = User 0 to 3, S = Service.
   Values: "a, *b" = choice, * = start value; "0..99 (50)" = range with start value; "exec" = carries out; "?x" = read only, x = what it can show; "#x" = text you type. */
const XCUT=`
Video;0;Color bars, and the sharpness of the SD picture.;;37
.Colour Bar;0;Test picture.;;37
..Colour Bar;1;Turns the color bar on or off, when there is no camera signal.;*Off, On;37 32
..Bar Type;1;Type of color bar.;*Split, Full;37 32;c
.SD Detail;0;Sharpness of the SD outputs.;;37
..Detail;1;Turns SD detail on or off.;*Off, On;37;x
..Source;1;Color signal that the detail is made from.;R, G, *Y, R+G;37;x
..Level;1;How much detail is added to the SD picture.;0..99 (25);37;x
..Vertical Lvl;1;Level of the vertical part of the detail.;0..99 (50);37;x
..Noise Slicer;1;Level of the noise slicer.;0..99 (10);37;x
..Coarse/Fine;1;Balance between coarse and fine structures: 0 is coarse, 99 is fine.;0..99 (90);37;x
..Level Dependence;1;Lowers the detail in shadow areas.;0..99 (30);37;x
..Soft Detail;1;Lowers the detail that is added at large transitions.;*Off, On;37;x
..Soft Detail Lvl;1;Highest detail level for Soft Detail.;0..99 (50);37;x
Monitoring;0;How the menu shows, and what stands in the status bar.;;38
.Display;2;Keeps the menu on the screen, or lets it disappear after a set time.;On, *Time;38;x
.Menu time;3;How long the menu stays when Display is set to Time. The guide gives no unit.;3..30 (10);38;x
.Statusbar;0;What stands in the status bar.;;38
..Camera Number;1;Shows the camera number.;*Off, On;38
..Name;1;Shows a name: the alias, the device ID of the XCU, or the head ID of the camera.;*Off, Alias, Dev ID, Head ID;38
..Cable Info;1;Shows information about the camera cable.;*Off, On;38
Audio/Intercom;0;Sound and intercom.;;38
.Audio;0;Sound level to the studio.;;38
..Audio 1 Level;1;Studio attenuation level for audio 1.;0dB, *6dB;38
..Audio 2 Level;1;Studio attenuation level for audio 2.;0dB, *6dB;38
.Intercom;0;Intercom between camera and studio.;;38
..Isolate;0;Cuts the intercom of the camera off from the studio.;;38
...Isolate;1;Isolate: program and production intercom are cut off from the camera head. System: not cut off.;Isolate, *System;38 31;c
..Eng;0;The engineering channel.;;38
...Wire Mode;1;Four-wire or two-wire connection to the studio.;*4wire, 2wire;38 31;c
...Volt/Cur drive;S;Voltage or current drive mode. The table prints 4wire and 2wire as the values.;*4wire, 2wire;38
...2/4 wire;S;Two-wire or four-wire intercom mode.;*4wire, 2wire;38
...Level;1;Attenuation of the channel.;0dB, *6dB;38 31;x
...Side Tone;1;Volume of your own voice.;0..99 (50);38 31;c
..Prod;0;The production channel.;;38
...Wire Mode;1;Four-wire or two-wire connection to the studio.;*4wire, 2wire;38 31;c
...Volt/Cur drive;S;Voltage or current drive mode. The table prints 4wire and 2wire as the values.;*4wire, 2wire;38
...2/4 wire;S;Two-wire or four-wire intercom mode.;*4wire, 2wire;38
...Level;1;Attenuation of the channel.;0dB, *6dB;38 31;x
...Side Tone;1;Volume of your own voice.;0..99 (50);38 31;c
..Prog;0;The program channel.;;38
...Wire Mode;1;Four-wire or two-wire connection to the studio.;*4wire, 2wire;39 31;c
...Level;1;Attenuation of the channel.;0dB, *6dB;39 31;x
Install;0;Camera number, timing, clock, tally inputs, network and video formats.;;39
.Camera Number;2;The number of the camera. The guide prefers that you set it on the front panel.;1..99 (1);39 27;c
.Alias;2;Your own name for the camera system.;#a text;39;x
.Device ID;2;Name of this XCU.;#a text;39;c
.Timing;0;Puts the outputs in time with the studio.;;39
..H Phase;0;Horizontal synchronization phase.;0..99 (50);39 32;c
..Shift;0;Moves all video outputs in time. One frame at most.;;39
...Pixels;S;Shift in pixels.;0..1920 (0);39 32;c
...Lines;S;Shift in video lines.;0..1080 (0);39 32;c
.Time/Date;0;The clock.;;39
..Time;2;Shows the time.;?the time;39
..Date;2;Shows the date.;?the date;39
..Change Time;0;Sets the time.;;39
...Hours (24h);2;Hours.;0..23 (0);39
...Minutes;2;Minutes.;0..59 (0);39
...Set time;2;Uses the new time.;exec;39
..Change Date;0;Sets the date.;;39
...Day;2;Day.;1..31 (1);39
...Month;2;Month.;1..12 (1);39
...Year;2;Year.;2000..2199 (2012);39
...Set date;2;Uses the new date.;exec;39
..Status;2;State of the time and date setting.;?NotSet, DataLoss, Error, *Ok;39
..Batt. Status;2;State of the battery inside. When it is low, have it replaced.;?*Ok, Low, Error;39
.Signalling input;0;Tally and call inputs.;;39
..Onair Source;0;Where On Air comes from. GPIO: the Signalling connector. Ethernet: the C2IP network, such as an OCP 400.;*GPIO, Ethernet;39;c
..Onair R Inp.;0;Which state of the input switches the red On Air lamp on. The first word is the state that means active.;*Low/High, High/Low, Open/High, High/Open;39 22;c
..Onair Y Inp.;0;The same for the yellow On Air lamp (ISO).;*Low/High, High/Low, Open/High, High/Open;40 22;c
..Call Input;0;The same for the Call input.;*Low/High, High/Low, Open/High, High/Open;40 22;c
.Signalling Outp.;0;Tally outputs.;;40
..Crash2Air;S;The guide only says: special purpose.;On, *Off;40;x
.Network;0;Network addresses.;;40
..IP mode;0;Automatic or manual addresses.;*Auto, Manual;40 20
..Subnet Mask;0;Subnet mask, for manual addresses.;0..31 (0);40
..BS IP digit 1;0;Part 1 of the address of the XCU, for manual addresses. The table prints 0 as the start value.;1..250 (0);40;c
..BS IP digit 2;0;Part 2 of the address of the XCU, for manual addresses. The table prints 0 as the start value.;0..255 (0);40;c
..BS IP digit 3;0;Part 3 of the address of the XCU, for manual addresses. The table prints 0 as the start value.;0..255 (0);40;c
..BS IP digit 4;0;Part 4 of the address of the XCU, for manual addresses. The table prints 0 as the start value.;1..254 (0);40;c
..CAM IP digit 1;0;Part 1 of the address of the camera head, for manual addresses. The table prints 0 as the start value.;1..250 (0);40;c
..CAM IP digit 2;0;Part 2 of the address of the camera head, for manual addresses. The table prints 0 as the start value.;0..255 (0);40;c
..CAM IP digit 3;0;Part 3 of the address of the camera head, for manual addresses. The table prints 0 as the start value.;0..255 (0);40;c
..CAM IP digit4;0;Part 4 of the address of the camera head, for manual addresses. The table prints 0 as the start value.;1..254 (0);40;c
..Apply IP settings;0;Uses the new addresses.;exec;40
.AFD;0;Active Format Description: a code in the picture that tells its shape.;;40
..Insert;S;Puts the code in the video signal.;On, *Off;40;x
..Setting;3;Which code goes in.;*16:9 (Full), 4:3 (Center);40
.Extern Video;0;The external video inputs.;;40
..Aspect Ratio;3;Picture shape of the external inputs.;*16:9, 4:3;40;c
.No Signal;3;What the outputs show when no camera is connected.;*Col.Bar, Black;40
.Video Mode;3;Video mode of the test signal, when no camera is connected. The guide only prints 1080i50 and dots.;#a video mode;40;x
.3G Output;3;SMPTE 425M mapping of the 3G outputs.;*Level A, Level B;40;x
.HD-SDI Out D;3;Makes connectors D carry HD or SD.;*HD, SD;40;x
.Out D Scaling;3;Format of connectors D, when HD-SDI Out D is HD.;*1080i, 720p;40;x
.SD AspectRatio;3;Picture shape of the SD outputs.;*16:9, 4:3;40
.SD LetterBox;3;Letterbox on the SD outputs.;*Off, 16:9;40
.HDSDI LensData;S;Puts lens data in the HD-SDI signal.;*Off, On;40;c
Security;0;What the operator may change.;;41
.Installed level;S;The user level of the XCU. Switch the unit off and on to use the change.;*User 0, User 1, User 2, User 3;41 30
.Cur. User Level;S;The user level in use now.;No Oper, *User 0, User 1, User 2, User 3, Serv1;41 30
.PIN Code;S;Opens the Service level.;#a PIN code;41 30
.Key;0;The guide does not explain this menu.;;41
..Type;S;The guide only calls this an advanced setting.;?*Unknown;41
..Number;S;The guide only calls this an advanced setting.;0..1000 (0);41
.Factory Defaults;S;Puts all XCU settings back to the factory settings.;exec;41
Diagnostics;0;State of the camera power, cable, network and boards.;;42
.Cable Power;0;Power to the camera.;;42
..Camera Power;2;The guide only calls this an advanced setting.;*On, Off;42
..Connector;2;The guide only calls this an advanced setting.;?*None, Fiber, Triax, Error;42
..Status;2;The guide only calls this an advanced setting.;?*Unknown, Open, Power Off, Overload, Short, Cam Off, Cam On, Error;42
..Int.Error;2;The guide only calls this an advanced setting.;?*Unknown, VMtest, STtest, CStest, FBtest, Start, Shutdown, nonFlex, Family;42
.Communication;0;Devices on the network.;;42
..Cam Connected;2;The guide only calls this an advanced setting.;?Yes, *No;42
..C2IP Panels;2;The guide only calls this an advanced setting.;?0..99;42
..LDK Connect Gw;2;The guide only calls this an advanced setting.;?Yes, *No;42
.Ethernet;0;The network connection.;;42
..MAC-Address;2;The guide only calls this an advanced setting.;?the address;42;c
..Link state;2;The guide only calls this an advanced setting.;?Connected, *Disconn;42
..Link type;2;The guide only calls this an advanced setting.;?*Unknown, 10Mb/Half, 10Mb/Full, 100Mb/Half, 100Mb/Full, Negotiate;42
.Loopback test;0;Test of the data connection.;;42
..Loopback test;S;The guide only calls this an advanced setting.;*Off, On;42
..Data count;S;The guide only calls this an advanced setting.;?a number;42
..Data errors;S;The guide only calls this an advanced setting.;?0..65535;42
..Data loss;S;The guide only calls this an advanced setting.;?0..65535;42
.Transmission;0;The connection with the camera.;;42
..Transm. path;0;The guide only calls this an advanced setting.;?T2F Conv, F2T Conv, 3GTriax, 3GFiber, Unknown, *None;42
..Transm. select;0;Triax or fiber.;;42
...Priority;0;The guide only calls this an advanced setting.;*Auto, Triax, Fiber;42
...Transmission;0;The guide only calls this an advanced setting.;*Triax, Fiber;43
..Transm. profile;0;Way of transmission.;;43
...Selection Mode;S;The guide only calls this an advanced setting.;*Auto, Manual;43;x
...Profile;S;The guide only calls this an advanced setting.;*3G Optimal, HD Optimal, 3G Robot, HD Robot;43;x
..Triax;0;The triax cable.;;43
...Cable Length;0;The guide only calls this an advanced setting.;?a number;43
...Cable Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;43
...Rx Sig.Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;43
...Tx Sig.Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;43
..Fiber;0;The fiber cable.;;43
...Fib A (CAM->XCU);0;Fiber from the camera to the XCU.;;43
....Cable Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;43
....Signal Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;43
....RX Margin;0;The guide only calls this an advanced setting.;?no values given;43
....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;43
...Fib B (XCU->CAM);0;Fiber from the XCU to the camera.;;43
....Cable Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;43
....Signal Status;0;The guide only calls this an advanced setting.;?OK, Critic, Error, *NoSig, Unknown;43
....RX Margin;0;The guide only calls this an advanced setting.;?no values given;43
....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;43
..T2F Converter;0;Triax to fiber converter.;;43
...Temperature;0;The guide only calls this an advanced setting.;?Ok, *Unknown, Critic, Error;43
...FPGA Temp;S;The guide only calls this an advanced setting.;?a temperature;43
...Fan;0;The guide only calls this an advanced setting.;?no values given;43
...Cable Power;0;The guide only calls this an advanced setting.;?Unknown, Open, Power Off, Overload, Short, Cam Off, Cam On, *Error;43
...Int.Error;0;The guide only calls this an advanced setting.;?*Unknown, VMtest, STtest, CStest, FBtest, Start, Shutdown, nonFlex, Family;43
...Package;0;The guide only calls this an advanced setting.;?Ok, *Not Ok;43
...Package 12NC;0;The guide only calls this an advanced setting.;?0..65535;43
...Package Version;0;The guide only calls this an advanced setting.;?0..65535;43
..F2T Converter;0;Fiber to triax converter.;;44
...Temperature;0;The guide only calls this an advanced setting.;?Ok, *Unknown, Critic, Error;44
...FPGA Temp;S;The guide only calls this an advanced setting.;?a temperature;44
...Package;0;The guide only calls this an advanced setting.;?Ok, *Not Ok;44
...Package 12NC;0;The guide only calls this an advanced setting.;?0..65535;44
...Package Version;0;The guide only calls this an advanced setting.;?0..65535;44
..Transm. Details;0;Measured values of the connection.;;44
...Triax;0;Measured values of the triax cable.;;44
....Triax Locked;S;The guide only calls this an advanced setting.;?Yes, *No;44
....->XCU;0;To the XCU.;;44
.....Cable Length;S;The guide only calls this an advanced setting.;?0..65535;44
.....Total Quality;S;The guide only calls this an advanced setting.;?0..65535;44
.....Cable Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Signal Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Avg MER;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Max MER;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....EQ Taps;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....RS Error;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Filter MER;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
....<-XCU;0;From the XCU.;;44
.....Cable Length;S;The guide only calls this an advanced setting.;?0..65535;44
.....Total Quality;S;The guide only calls this an advanced setting.;?0..65535;44
.....Cable Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Signal Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
....->Conv;0;To the converter.;;44
.....Cable Length;S;The guide only calls this an advanced setting.;?0..65535;44
.....Total Quality;S;The guide only calls this an advanced setting.;?0..65535;44
.....Cable Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Signal Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Avg MER;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....Max MER;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;44
.....EQ Taps;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;45
.....RS Error;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;45
.....Filter MER;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;45
....<-Conv;0;From the converter.;;45
.....Cable Length;S;The guide only calls this an advanced setting.;?0..65535;45
.....Total Quality;S;The guide only calls this an advanced setting.;?0..65535;45
.....Cable Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;45
.....Signal Quality;S;The guide only calls this an advanced setting.;?Good, Average, Bad, *Undef;45
...Fiber;0;Measured values of the fiber cable.;;45
....Fiber Locked;S;The table lists this line twice.;?Yes, *No;45
....-> XCU;0;To the XCU.;;45
.....RX Margin;S;The guide only calls this an advanced setting.;?no values given;45
.....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;45
....<- XCU;0;From the XCU.;;45
.....RX Margin;S;The guide only calls this an advanced setting.;?no values given;45
.....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;45
....-> CAM;0;To the camera.;;45
.....RX Margin;S;The guide only calls this an advanced setting.;?no values given;45
.....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;45
....<- CAM;0;From the camera.;;45
.....RX Margin;S;The guide only calls this an advanced setting.;?no values given;45
.....CRC Error Count;S;The guide only calls this an advanced setting.;?0..65535;45
...SFP Module;0;The optical module.;;45
....Opt. Module;S;The guide only calls this an advanced setting.;?*Unknown, FTLF1424P2;45
....RX Power;S;The table lists this line twice.;?no values given;45
....TX Power;S;The table lists this line twice.;?no values given;45
...Audio mute;S;The guide only calls this an advanced setting.;Off, *On;45
...Video mute;S;The guide only calls this an advanced setting.;Off, *On;45
.Data Error Stats;0;Counted errors.;;45
..UART Errors;S;The guide only calls this an advanced setting.;?0..65335;45
..Decompr Errors;S;The guide only calls this an advanced setting.;?0..65335;45
..IP Errors;S;The guide only calls this an advanced setting.;?0..65335;46
..TCP Errors;S;The guide only calls this an advanced setting.;?0..65335;46
..TCP Retries;S;The guide only calls this an advanced setting.;?0..65335;46
..Reset Statistics;S;The guide only calls this an advanced setting.;*Off, On;46
.Temperature;0;Fan and temperatures.;;46
..Fan;0;The fan.;;46
...Actual;0;The guide only calls this an advanced setting.;?no values given;46
...Required;0;The guide only calls this an advanced setting.;?no values given;46
..Temp (C);0;Temperatures in Celsius.;;46
...Power;0;The guide only calls this an advanced setting.;?no values given;46
...Generic FPGA0;0;The guide only calls this an advanced setting.;?no values given;46
...Generic FPGA1;0;The guide only calls this an advanced setting.;?no values given;46
...Transm FPGA;0;The guide only calls this an advanced setting.;?no values given;46
...SFP Module;0;The guide only calls this an advanced setting.;?no values given;46
..Temp (F);0;Temperatures in Fahrenheit.;;46
...Power;0;The guide only calls this an advanced setting.;?no values given;46
...Generic FPGA0;0;The guide only calls this an advanced setting.;?no values given;46
...Generic FPGA1;0;The guide only calls this an advanced setting.;?no values given;46
...Transm FPGA;0;The guide only calls this an advanced setting.;?no values given;46
...SFP Module;0;The guide only calls this an advanced setting.;?no values given;46
.Video inputs;0;What comes in on the video inputs.;;46
..Extern 1;0;External video input 1.;;46
...Carrier;1;The guide only calls this an advanced setting.;?Yes, *No;46
...Locked;1;The guide only calls this an advanced setting.;?Yes, *No;46
...VideoMode;1;The guide only calls this an advanced setting.;?*Unknown, SD, 1080i59, 1080i50, 720p59, 720p50, 1080p59, 1080p50, 1080i47;46
..Extern 2;0;External video input 2.;;46
...Carrier;1;The guide only calls this an advanced setting.;?Yes, *No;46
...Locked;1;The guide only calls this an advanced setting.;?Yes, *No;46
...VideoMode;1;The guide only calls this an advanced setting.;?*Unknown, SD, 1080i59, 1080i50, 720p59, 720p50, 1080p59, 1080p50, 1080i47;46
..Extern 3;0;External video input 3.;;46
...Carrier;1;The guide only calls this an advanced setting.;?Yes, *No;46
...Locked;1;The guide only calls this an advanced setting.;?Yes, *No;46
...VideoMode;1;The guide only calls this an advanced setting.;?*Unknown, SD, 1080i59, 1080i50, 720p59, 720p50, 1080p59, 1080p50, 1080i47;46
..Teleprompter;0;The guide only calls this an advanced setting.;?*Unknown, None, PAL, NTSC;47
..Reference In;0;The guide only calls this an advanced setting.;?*Unknown, 1080i59, 1080i50, 720p59, 720p50, 1080p59, 1080p50, 1080i48, PAL, NTSC;47
..Gen Lock;0;The guide only calls this an advanced setting.;?Yes, *No;47
.XCU Type;2;The guide only calls this an advanced setting.;?*Unknown, the XCU types;47
.XCU Status;2;The guide only calls this an advanced setting.;?*Unknown, Ok, Illegal;47
.XCU PID;2;The guide only calls this an advanced setting.;?a number;47
.Package Info;0;Software versions.;;47
..Package;2;The guide only calls this an advanced setting.;?*Ok, Not Ok;47
..Package 12NC;2;The guide only calls this an advanced setting.;?0..65535;47
..Package Version;2;The guide only calls this an advanced setting.;?0..65535;47
..Component;2;The guide only calls this an advanced setting.;*Appl SW, GEB FW, GEB Nios, TRB FW, PFB SW, Config SW, Bootloader;47
..Valid;2;The guide only calls this an advanced setting.;?Ok, *Not Ok, N/A;47
..12NC;2;The guide only calls this an advanced setting.;?0..65535;47
..Version;2;The guide only calls this an advanced setting.;?0..65535;47
.PCB Info;0;The boards.;;47
..Board;2;The guide only calls this an advanced setting.;*GEB, UIB, COB, IDB, TRB, PDB, PFB;47
..PID;2;The guide only calls this an advanced setting.;?no values given;47
..12NC;2;The guide only calls this an advanced setting.;?0..65535;47
..Status;2;The guide only calls this an advanced setting.;?0..255;47
.Metrics;0;Running time and temperatures.;;47
..Metrics;2;The guide only calls this an advanced setting.;?*??, NoAccess, Recovered, Init, Valid;47
..Run Hours;2;The guide only calls this an advanced setting.;?0..65535;47
..Total Run Hours;2;The guide only calls this an advanced setting.;?0..65535;47
..Power Cycles;2;The guide only calls this an advanced setting.;?0..65535;47
..Minimum Temp;2;The guide only calls this an advanced setting.;?no values given;47
..Maximum Temp;2;The guide only calls this an advanced setting.;?no values given;47
Licenses;0;The WorldCam license, which adds 1080p.;;41
.Active Licenses;0;The license in the unit.;;41
..WorldCam;2;State of the WorldCam license.;?*Unknown, Not Applicable, Not Present, Temporary, Perpetual, Trial, Clock Error;41
..Time Left;2;Seconds left of the WorldCam license.;?0..65535 sec;41
.New Licenses;0;Adds a license.;;41
..Find Licenses;0;Looks for a license on a USB stick or in the internal memory.;;41
...Search Next;2;Searches the next license.;exec;41
...Add License;2;Adds the license that was found.;exec;41
...Type;2;Type of the license that was found.;?*None, WorldCam;41
...Status;2;State of the license that was found.;?*Unknown, Not Applicable, Not Present, Temporary, Perpetual, Trial, Clock Error;41
..Trial License;0;Tries WorldCam for a short time.;;41
...Select Type;2;License to try.;*None, WorldCam;41
...Activate;2;Starts the trial. It works for 3 minutes.;exec;41
...Time Left;2;Seconds left of the trial.;?0..179 sec;42
Service;0;Log files, memory card and USB.;;48
.Licenses;0;License log.;;48
..Write Logfile;S;The guide only calls this an advanced setting.;exec;48
.Info Files;0;Writes information to a memory.;;48
..Storage;S;The guide only calls this an advanced setting.;*None, SDcard, USB, SD+USB;48
..Write Config;S;The guide only calls this an advanced setting.;exec;48
..Write Settings;S;The guide only calls this an advanced setting.;exec;48
..Write Usage;S;The guide only calls this an advanced setting.;exec;48
.Log Files;0;Writes the log.;;48
..Storage;S;The guide only calls this an advanced setting.;*None, SDcard, USB, SD+USB;48
..Write Applog;S;The guide only calls this an advanced setting.;exec;48
.SD Card;0;The memory card inside.;;48
..Present;S;Whether there is an SD card. The table prints No Yes, No.;?Yes, *No;48
..Status;S;State of the formatting.;?*Unknown, Running, OK, Error, No Card;48
..Format;S;Formats the SD card. This takes about one minute.;*Off, Running;48
..Copy to USB;S;Copies the files on the SD card to the USB stick.;exec;48
..Data Partition;0;Data part of the SD card.;;48
...Status;S;State of the data part.;?*Unknown, Busy..., OK, Error, NonGV, Init...;48
...Space left;S;Free space in MB.;?0..65535MB;48
...Format;S;Formats the data part.;*Off, Running;48
..Lic. Partition;0;License part of the SD card.;;48
...Status;S;State of the license part.;?Unknown, Busy..., OK, Error, NonGV, Init...;48
.USB Available;S;Yes when a USB stick is plugged in.;?*No, Yes;48`;
const XCUR={n:'Root',kids:[]};
{const st=[XCUR];XCUT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p,s]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v,id,up,kids:null,p:p.split(' '),s};(up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const XCUL=l=>l=='S'?'Service':'User '+l;
const XCUO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1).replace(/\*([^,]+)/,'$1 (start value)').replace(/(\d)\.\.(\d)/,'$1 to $2'):v[0]=='#'?'You fill in: '+v.slice(1)+'. Start value not given.':v=='exec'?'Carries out the action':v.replace(/\*([^,]+)/,'$1 (start value)').replace(/(\d)\.\.(\d)/,'$1 to $2').replace(/\((-?[\d.]+)\)$/,'(start value $1)');
const XCUS={c:' Stored in the cradle.',x:' Stored in the XCU box.'};
const XCUM=XCUR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' Level: '+XCUL(k.lv)+'.'+(XCUS[k.s]||''),opts:XCUO(k.v),p:k.p.map(Number),go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:+m.p[0],what:m.what,items}});
const XCUF=path=>{let o=XCUR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
