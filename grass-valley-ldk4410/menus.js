/* Base station menu of the LDK 4410: user's guide 3922 496 31761, pages 24 to 26 (look) and 47 to 57 (tables).
   One line per item: dots = depth; name;user level;what it does;values;page. O = Operator, I = Install, S = Service.
   Values: "a, b" = choice; "0..99 (50)" = range with start value; "exec" = carries out; "?x" = read only, x = what it can show; "#x" = text you type.
   The guide marks the start value of a choice in bold. The copy read here lost the bold type, so choices have no start value. */
const LDKT=`
Video;O;Settings for the picture quality.;;47
.Colour Bar;O;Test picture.;;48
..Colour Bar;O;Turns the colour bar on or off, when there is no camera signal.;On, Off;48
..Colour bar type;I;Type of colour bar.;SMPTE-219, SMPTE, Full;48
Monitoring;O;How things show on the monitor outputs.;;47
.Monitoring source;O;Signal on the monitoring output.;R, G, B, Y;49
.Menu;O;How the menu shows and what you may change.;;49
..Display;O;Keeps the menu on the screen, or lets it disappear after a set time.;On, Time;49
..Menu Time;O;How long the menu stays when Display is set to Time. The guide gives no unit.;5..99 (10);49
..Menu Level;O;Access level: Operator or Install. Service shows only after Service Mode.;Oper, Inst, (Serv);49 26
..Service Mode;O;Asks "Are you sure?" and then opens the service level.;exec;49 29
.Status bar;O;What stands in the status bar.;;49
..Studio;O;Studio name.;;49
...Studio;O;Shows the studio name in the status bar.;On, Off;49
...Name;O;The studio name.;#a name;49
..Operator;O;Operator name.;;49
...Studio;O;Shows the operator's name in the status bar. The guide calls this line Studio as well.;On, Off;49
...Name;O;The operator's name.;#a name;49
..Camera Number;O;Shows the camera number in the status bar.;On, Off;49
..Cable Length;O;Shows the cable length: the percentage used, or the length left.;Off, Perc, Lngth;49
.HD Out Text;I;Text in the HD picture.;;49
..Warning Y-pos;I;Line on which warnings stand.;1..14 (14);49
..CamName Y-pos;I;Line on which the camera name stands.;1..14 (1);49
Audio/Intercom;O;Sound and intercom.;;47
.Audio;I;Sound level to the studio.;;50
..Audio Level 1;I;Attenuation of audio 1.;0dB, 6dB;50
..Audio Level 2;I;Attenuation of audio 2.;0dB, 6dB;50
.Intercom;O;Intercom between camera and studio.;;50
..Isolate;O;Cuts the intercom of the camera off from the studio.;;50
...Source;O;Local: you set it here. Rmote: you set it on the MCP.;Local, Rmote;50
...Isolate;I;Isol: program and production intercom are cut off from the camera head. Syst: not cut off.;Isol, Syst;50
..Eng;O;Engineering channel.;;50
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, 4wire;50 27
...Side Tone;O;Volume of your own voice in a two-wire system.;0..99 (50);50 27
...Level;O;Attenuation of the channel.;0dB, 6dB;50
...In Ref Level;I;Reference level of the input.;0..99 (50);50
...Out Ref Level;I;Reference level of the output.;0..99 (50);50
..Prod;O;Production channel.;;50
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, 4wire;50 27
...Side Tone;O;Volume of your own voice in a two-wire system.;0..99 (50);50 27
...Level;O;Attenuation of the channel.;0dB, 6dB;50
...In Ref Level;I;Reference level of the input.;0..99 (50);50
...Out Ref Level;I;Reference level of the output.;0..99 (50);50
..Prog;O;Program channel.;;50
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, 4wire;50 27
...Level;O;Attenuation of the channel.;0dB, 6dB;50
...In Ref Level;I;Reference level of the input.;0..99 (50);50
.Call;O;What the Call button does: a call signal or voice mail.;Call, Voice;50
.Voice Mail;O;Records intercom messages.;;50
..Record Eng;O;Records messages of the engineering channel.;On, Off;50
..Record Prod;O;Records messages of the production channel.;On, Off;50
..Record Prog;O;Records messages of the program channel.;On, Off;50
SDTV;O;SD outputs. Only there with the optional LDK 4531/30 High Quality SD board.;;51
.Contour;O;Sharpness of the SD picture.;;51
..Contour;O;Turns contour on or off.;On, Off;51
..Source;O;Signal that the contour is made from.;G, R, Y, R+G;51
..Level;O;Amount of contour.;0..99 (10);51
..Vertical Level;O;Vertical part of the contour.;0..99 (50);51
..Noise Slicer;O;Level of the noise slicer.;0..99 (6);51
..Coarse/fine;O;Coarseness of the contour. 0 is very fine.;0..99 (25);51
..Level Dependence;O;Dependency level of the noise slicer.;0..99 (25);51
..Soft Contour;O;Less contour on large transitions.;On, Off;51
..Soft Contour Level;O;Upper limit of the soft contour.;0..99 (70);51
.Video Output;I;Signal type of the SD outputs.;GRB, YPrPb, CVBS, Off;51
.Aspect Ratio;I;Aspect ratio of the SD picture.;16:9, 4:3;51
.Letterbox;I;Letterbox, only with aspect ratio 4:3.;Off, 16:9;51
System;O;General set-up of the base station.;;52
.Cable;O;State of the camera cable.;;52
..% of max. Spec. Att.;O;Cable loss as a percentage of the specified maximum. The guide speaks of triax cable here.;?0 to 255;52
..Remaining Length (mtr);O;Length of cable that can still be added, in metres. The guide speaks of triax cable here.;?0 to 5000;52
.Camera Comm;I;Connection with the camera.;;52
..CamComm.Mode;I;The guide lists this line without an explanation.;Auto, Manual;52
..CamComm. Type;I;The guide lists this line without an explanation.;Serial, GSC;52
.Camera Number;O;Number of the camera.;1..99 (99);52
.IP Address;O;Network addresses of base station and camera.;;52
..IP Config Mode;O;Set the addresses by hand or automatically.;Man, Auto;52 15
..BS IP digit 1;O;First number of the base station address, when set by hand.;1..250 (69);52
..BS IP digit 2;O;Second number of the base station address.;0..255 (254);52
..BS IP digit 3;O;Third number of the base station address.;0..255 (1);52
..BS IP digit 4;O;Fourth number of the base station address.;1..254 (1);52
..CAM IP digit 1;O;First number of the camera address, when set by hand.;1..250 (69);52
..CAM IP digit 2;O;Second number of the camera address.;0..255 (254);52
..CAM IP digit 3;O;Third number of the camera address.;0..255 (1);52
..CAM IP digit 4;O;Fourth number of the camera address.;1..254 (1);52
..Subnet Mask;O;Subnet mask, when set by hand.;0..31 (24);52
..Apply IP Settings;O;Applies the addresses you set by hand.;exec;52
.Ethernet;I;Network connection.;;52
..Ethernet Speeds;I;Speed of the network connection.;10Mb, 100Mb, Auto;52
..Ethernet Duplex;I;Duplex mode of the network connection.;Half, Full, Auto;52
.Serial;I;Serial connection.;;52
..Serial Speed;I;Speed of the serial connection.;9600, 19200, 38400, 57600, 115200;52
..Serial Compress;I;Data compression on the serial connection.;On, Off;52
.Camera power;O;Turns the power of the camera on or off.;On, Off;52
.Control Mode;I;Network that controls the camera.;C2IP, Serial;52
.No Signal;O;Picture on the outputs when there is no camera signal: colour bar or black.;Col.Bar, Black;53
.MCP Available;O;The guide lists this line without an explanation.;Yes, No;53
.Signalling inputs;O;How the contacts for tally work.;;53
..Yellow On Air;O;Standard: the yellow signal (ISO) goes off when the red On Air is on. Independent: it stays as it is.;Standard, Independent;53
..Yellow On/Off;O;Which input switches the yellow signal (ISO).;Low/High, High/Low, Open/High, High/Open;53 17 18 19 20
..On Air On/Off;O;Which input switches the red On Air signal.;Low/High, High/Low, Open/High, High/Open;53 17 18 19 20
.Timing;O;Timing of the output against the reference.;;53 28
..H Phase Coarse;O;Horizontal phase, coarse.;0..99 (50);53 28
..H Phase Fine;O;Horizontal phase, fine.;0..99 (50);53 28
.Teleprompter;I;Turns the teleprompter channel on or off.;On, Off;53
.OCP Contour mode;I;Which contour the OCP controls.;SDTV, HDTV;53
Files;O;Stores and recalls settings.;;54
.User Operator Files;O;Your own operator files.;;54
..Operator File;O;File to use.;O_BS1, O_BS2, O_BS3, O_BS4;54
..Recall;O;Recalls the selected file.;exec;54
..Store;I;Stores in the selected file.;exec;54
.Std Operator Files;I;Standard operator files.;;54
..Operator File;I;Customer or factory file.;Cust, Fact;54
..Recall;I;Recalls the selected file.;exec;54
..Store;I;Stores in the selected file.;exec;54
.User System Files;I;Your own system files.;;54
..System File;I;File to use.;S_BS1, S_BS2, S_BS3, S_BS4;54
..Recall;I;Recalls the selected file.;exec;54
..Store;I;Stores in the selected file.;exec;54
.Std. System Files;I;Standard system files.;;54
..System File;I;Customer or factory file.;Cust, Fact;54
..Recall;I;Recalls the selected file.;exec;54
..Store;I;Stores in the selected file.;exec;54
Diagnostics;O;The state of the base station.;;55
.Camera Type;O;Type of the camera.;?for example LDK 8000;55
.BS Type;O;Type of the base station.;?for example LDK 4400;55
.BS Package;O;Software package.;;55
..Package;O;State of the package.;?Ok, NotOK;55
..Package 12NC;O;12NC of the package.;?a number;55
..Package version;O;Version of the package.;?the version;55
.Board ID;O;Number, state and production date of each board.;;55
..Data Board;O;Number, state and production date.;?12nc, status, date;55
..Sync/Enc Board;O;Number, state and production date.;?12nc, status, date;55
..Digital output Board;O;Number, state and production date.;?12nc, status, date;55
..HQ SDTV output Board;O;Number, state and production date. Only when this board is installed.;?12nc, status, date;55
..Fiber Transmission Board;O;Number, state and production date.;?12nc, status, date;55
..Optical Connect Board;O;Number, state and production date.;?12nc, status, date;55
..Power Detection Board;O;Number, state and production date.;?12nc, status, date;55
..Audio/Intercom Board;O;Number, state and production date.;?12nc, status, date;55
.Board Diagnostics;O;State of the boards.;;55
..Power Board;O;Power supply.;;55
...Fiber Status;O;State of the fibre connection.;?CAMON, TSHRT, POPEN, SOPEN, PSHRT, NOCAM, ERROR, OVRLD, PWOFF, UKNOW;55
...Local Power Status;O;State of the power board.;?Ok, NotOK;55
...Power Overheated;O;Whether the power supply is too hot.;?Yes, No;55
...Temperature;O;Temperature inside the power supply.;?a temperature;55
...Fan;O;State of the cooling fan.;?Ok, NotOK;55
...Fan (V);O;Voltage of the fan.;?a voltage;55
..Sync/Encoder Board;O;Reference and external inputs.;;55
...Reference Available;O;Type of reference signal that is there.;?None, SDTV, HDTV;55
...Burst Lock;O;Lock on the burst.;?Yes, No;55
...Sync Lock;O;Lock on the sync.;?Yes, No;55
...Ext1 Input;O;Type of signal on external input 1.;?None, HDSDI, SDI;55
...Ext2 Input;O;Type of signal on external input 2.;?None, HDSDI, SDI;55
..Data Board;O;Software and network.;;55
...Firmware Status;O;State of the firmware.;?the status;55
...Boot Software Id;O;Boot software.;?an id;55
...Base Station 12NC;O;12NC of the base station.;?a number;55
...Software Status;O;State of the software.;?the status;55
...Eth MAC;O;MAC address of the network adapter.;?the address;56
...Eth Link Type;O;Type of the network link.;?Unknown, 10Mb/Half, 10Mb/Full, 100Mb/Half, 100Mb/Full;56
...Eth Link State;O;State of the network link.;?Connected, disconnected;56
..Audio/Intercom Board;O;Self tests of the intercom.;;56
...Self test;O;Runs the self test.;exec;56
...ENG Test Tone Intern;O;Result of the internal engineering test.;?run, then ok or error;56
...PROD Test Tone Intern;O;Result of the internal production test.;?run, then ok or error;56
...PROG Test Tone Intern;O;Result of the internal program test.;?run, then ok or error;56
...ENG Test Tone Studio;O;Result of the engineering test to the studio.;?run, then ok or error;56
...PROD Test Tone Studio;O;Result of the production test to the studio.;?run, then ok or error;56
..Digital Output Board;O;Temperature of the output board.;;56
...FPGA Temp (C);O;Temperature of the FPGA, Celsius.;?a temperature;56
...FPGA Temp (F);O;Temperature of the FPGA, Fahrenheit.;?a temperature;56
.Transmission Diag.;O;The connection with the camera.;;56
..Transmission System;O;Type of transmission system in use.;?HDDT, Triax, Mobox, Fib_A, Fib_D, Unkno, FibHS;56
..CAM -> BS;O;From camera to base station.;;56
...Fiber Cable Status;O;State of the fibre cable.;?not given in the guide;56
...Fiber Signal Status;O;OK: works. Critic: critical, but it goes on. Error: too low, not guaranteed. NoSig: no signal.;?OK, Critic, Error, NoSig;56
...Opt. RX Margin (dB);O;Margin of the received light.;?0 to 65535;56
..BS -> CAM;O;From base station to camera.;;56
...Fiber Cable Status;O;State of the fibre cable.;?not given in the guide;56
...Fiber Signal Status;O;OK: works. Critic: critical, but it goes on. Error: too low, not guaranteed. NoSig: no signal.;?OK, Critic, Error, NoSig;56
...Opt. RX Margin (dB);O;Margin of the received light.;?0 to 65535;56
.Communications Diag.;O;Devices on the network.;;56
..Camera Connected;O;Whether the camera is connected.;?Yes, No;56
..C2IP panels;O;Number of control panels connected.;?0 to 10;57
..LDK Connect Gatew;O;Whether an LDK Connect Gateway is in the network.;?No, Yes;57`;
const LDKR={n:'Root',kids:[]};
{const st=[LDKR];LDKT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v,id,up,kids:null,p:p.split(' ')};(up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDKL={O:'Operator',I:'Install',S:'Service'};
const LDKO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1):v[0]=='#'?'Text':v=='exec'?'Carries out the action':v.replace('..',' to ').replace(/\((-?[\d.]+)\)/,'(start value $1)');
const LDKM=LDKR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' User level: '+LDKL[k.lv]+'.',opts:LDKO(k.v),p:k.p,go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
const LDKF=path=>{let o=LDKR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
