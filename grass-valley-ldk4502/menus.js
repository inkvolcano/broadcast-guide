/* Base station menu of the LDK 4502: user's guide v1.0, pages 31 to 33 (look) and 51 to 67 (tables).
   One line per item: dots = depth; name;user level;what it does;values;page. O = Operator, I = Install, S = Service.
   Values: "a, *b" = choice, * = start value (bold in the guide); "0..99 (50)" = range with start value; "exec" = carries out; "?x" = read only, x = what it can show; "#x" = text you type. */
const LDKT=`
Video;O;Settings for the picture quality.;;51
.Colour Bar;O;Test picture.;;58
..Colour Bar;O;Turns the colour bar on or off, when there is no camera signal.;On, *Off;58
..Colour Bar Type;I;Type of colour bar.;*SMPTE, Full;58
.Ext Black Clamp;I;The guide lists this line without an explanation.;0..99 (50);58
Monitoring;O;How things show on the monitor outputs.;;51
.Monitoring source;O;Signal on the analog HD monitoring output.;R, G, B, *Y;59
.Menu;O;How the menu shows and what you may change.;;59
..Display;O;Keeps the menu on the screen, or lets it disappear after a set time.;On, *Time;59
..Menu Time;O;How long the menu stays when Display is set to Time. The guide gives no unit.;5..99 (10);59
..Menu Level;O;Access level: Operator or Install. Service shows only after Service Mode.;*Oper, Inst, (Serv);59 33
..Service Mode;O;Asks "Are you sure?" and then opens the service level.;exec;59 35
.Status bar;O;What stands in the status bar.;;59
..Studio;O;Studio name.;;59
...Studio;O;Shows the studio name in the status bar.;On, *Off;59
...Name;O;The studio name.;#a name;59
..Operator;O;Operator name.;;59
...Studio;O;Shows the operator's name in the status bar. The table calls this line Studio as well, the overview on page 52 calls it Operator.;On, *Off;59 52
...Name;O;The operator's name.;#a name;59
..Camera Number;O;Shows the camera number in the status bar.;On, *Off;59
..Cable Length;O;Shows the cable length: the percentage used, or the length left.;*Off, Perc, Lngth;59
Audio/Intercom;O;Sound and intercom.;;51
.Audio;I;Sound level to the studio.;;60
..Audio Level 1;I;Attenuation of audio 1.;0dB, *6dB;60
..Audio Level 2;I;Attenuation of audio 2.;0dB, *6dB;60
.Intercom;O;Intercom between camera and studio.;;60
..Private Data;I;Uses an intercom channel for serial data.;;60
...Tracker Channel;I;Channel from the camera to the base station: intercom or private data.;*Inter, Priva;60 25
...Prog Channel;I;Channel from the base station to the camera: intercom or private data.;*Inter, Priva;60 25
..Isolate;O;Cuts the intercom of the camera off from the studio.;;60
...Source;O;Local: you set it here. Rmote: you set it on the MCP.;*Local, Rmote;60
...Isolate;I;Isol: program and production intercom are cut off from the camera head. Syst: not cut off.;Isol, *Syst;60
..Eng;O;Engineering channel.;;60
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, *4wire;60 37
...Side Tone;O;Volume of your own voice in a two-wire system.;0..99 (50);60 37
...Level;O;Attenuation of the channel.;0dB, *6dB;60
...In Ref Level;I;Reference level of the input.;0..99 (50);60
...Out Ref Level;I;Reference level of the output.;0..99 (50);60
..Prod;O;Production channel.;;60
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, *4wire;60 37
...Side Tone;O;Volume of your own voice in a two-wire system.;0..99 (50);60 37
...Level;O;Attenuation of the channel.;0dB, *6dB;60
...In Ref Level;I;Reference level of the input.;0..99 (50);60
...Out Ref Level;I;Reference level of the output.;0..99 (50);60
..Prog;O;Program channel.;;60
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, *4wire;60 37
...Level;O;Attenuation of the channel.;0dB, *6dB;60
...In Ref Level;I;Reference level of the input.;0..99 (50);60
..Eng Headset;O;Headset at the front. Needs the optional LDK 4541/10 module.;;60 38
...Phantom Power;O;12 V supply for the headset microphone.;On, *Off;60 38
...Mic Level;O;Sensitivity of the headset microphone.;0dB, *20dB;60 38
...Side Tone;O;Level of your own voice in the headset.;0..99 (50);60 38
...Mic to Headset;O;Turns your own voice in the headset on or off.;*On, Off;60 38
...Cam to Headset;O;Sends the engineering channel of the camera to the headset.;*On, Off;61 38
...Cam Volume;O;Level of the camera in the headset.;0..99 (50);61 38
...Tracker to Headset;O;Sends the engineering channel of the tracker (floor) to the headset.;*On, Off;61 38
...Tracker Volume;O;Level of the tracker in the headset.;0..99 (50);61 38
...Mic Eng-Out;O;Sends the headset microphone to the engineering output of the base station.;*On, Off;61 38
...Mic to Eng-Cam;O;Sends the headset microphone to the engineering channel of the camera.;*On, Off;61 38
..Call;O;What the Call button does: a call signal or voice mail.;*Call, Voice;61 39
..Voice Mail;O;Records intercom messages. Only works when Call is set to Voice.;;61 39
...Record Eng;O;Records messages of the engineering channel.;*On, Off;61 39
...Record Prod;O;Records messages of the production channel.;*On, Off;61 39
...Record Prog;O;Records messages of the program channel.;*On, Off;61 39
SDTV;O;Settings of the SD outputs.;;51
.Chroma;O;Colour of the CVBS output.;;62
..Chroma;O;Turns the colour on or off. Only for the CVBS output.;*On, Off;62
..Level;I;Amount of colour. Only for the CVBS output.;0..99 (50);62
.Contour;O;Sharpness of the SD picture.;;62
..Contour;O;Turns contour on or off.;*On, Off;62
..Source;O;Signal that the contour is made from.;G, R, *Y, R+G;62
..Level;O;Amount of contour.;0..99 (10);62
..Vertical Level;O;Vertical part of the contour.;0..99 (50);62
..Noise Slicer;O;Level of the noise slicer.;0..99 (6);62
..Coarse/fine;O;Coarseness of the contour. 0 is very fine.;0..99 (25);62
..Level Dependence;O;Dependency level of the noise slicer.;0..99 (25);62
..Soft Contour;O;Less contour on large transitions.;*On, Off;62
..Soft Contour Level;O;Upper limit of the soft contour.;0..99 (70);62
.Notch;I;Notch filter of the CVBS output.;;62
..Notch;I;Turns the notch filter on or off. Only for the CVBS output.;On, *Off;62
..Level;I;Level of the notch filter. Only for the CVBS output.;0..99 (50);62
.Video Output;I;Signal type of the three analog SD outputs.;GRB, YPrPb, *CVBS, Off;62
.Aspect Ratio;I;Aspect ratio of the SD picture.;*16:9, 4:3;62
.Letterbox;I;Letterbox, only with aspect ratio 4:3.;*Off, 16:9;62
.NTSC Pedestal;I;Turns the NTSC pedestal on the CVBS output on or off.;*On, Off;62
.Extern Video;I;Level of the external pictures. Needs the external video input module.;;62
..SDI Amplitude EXT1;I;Signal level of external video 1.;0..99 (50);62
..SDI Amplitude EXT2;I;Signal level of external video 2.;0..99 (50);62
System;O;General set-up of the base station.;;51
.Cable;O;The triax cable.;;63
..% of max. Spec. Att.;O;Cable loss as a percentage of the specified maximum.;?0 to 255;63
..Size;O;Diameter of the triax cable in use.;*8mm, 11mm, 14mm, 3/8", 1/2", 5/8";63
..Remaining Length (mtr);O;Length of triax cable that can still be added, in metres.;?0 to 5000;63
.Camera Comm;I;Connection with the camera.;;63
..CamComm.Mode;I;The guide lists this line without an explanation.;*Auto, Manual;63
..CamComm. Type;I;The guide lists this line without an explanation.;*Serial, GSC;63 55
.Camera Number;O;Number of the camera.;1..99 (99);63 29
.IP Address;O;Network addresses of base station and camera.;;63
..IP Config Mode;O;Set the addresses by hand or automatically.;Man, *Auto;63 15
..BS IP digit 1;O;First number of the base station address, when set by hand.;1..250 (69);63
..BS IP digit 2;O;Second number of the base station address.;0..255 (254);63
..BS IP digit 3;O;Third number of the base station address.;0..255 (1);63
..BS IP digit 4;O;Fourth number of the base station address.;1..254 (1);63
..CAM IP digit 1;O;First number of the camera address, when set by hand.;1..250 (69);63
..CAM IP digit 2;O;Second number of the camera address.;0..255 (254);63
..CAM IP digit 3;O;Third number of the camera address.;0..255 (1);63
..CAM IP digit 4;O;Fourth number of the camera address.;1..254 (1);63
..Subnet Mask;O;Subnet mask, when set by hand.;0..31 (24);63
..Apply IP Settings;O;Applies the addresses you set by hand.;exec;63
.Ethernet;I;Network connection.;;63
..Ethernet Speeds;I;Speed of the network connection. The overview on page 55 shows 10Mb as the start value.;10Mb, 100Mb, *Auto;63 55
..Ethernet Duplex;I;Duplex mode of the network connection.;Half, Full, *Auto;63
.Serial;I;Serial connection.;;63
..Serial Speed;I;Speed of the serial connection.;9600, 19200, 38400, 57600, *115200;63
..Serial Compress;I;Data compression on the serial connection.;On, *Off;63
.Camera power;O;Turns the power of the camera on or off.;*On, Off;63
.Control Mode;I;Network that controls the camera.;*C2IP, Serial;64
.No Signal;O;Picture on the outputs when there is no camera signal: colour bar or black.;*Col.Bar, Black;64
.MCP Available;I;The guide lists this line without an explanation.;*Yes, No;64 55
.Signalling inputs;O;How the contacts for tally work.;;64
..Yellow On Air;O;Standard: the yellow signal (ISO) goes off when the red On Air is on. Independent: it stays as it is.;*Standard, Independent;64
..Yellow On/Off;O;Which input switches the yellow signal (ISO).;*Low/High, High/Low, Open/High, High/Open;64 19 20 21 22 23
..On Air On/Off;O;Which input switches the red On Air signal.;*Low/High, High/Low, Open/High, High/Open;64 19 20 21 22 23
.Extern Video;I;The external pictures. Needs the external video input module.;;64
..Extern Aspect Ratio;I;Aspect ratio of the external picture.;*16:9, 4:3;64
..Extern Video Input;I;Analog or digital input.;Analog, *Digital;64
..Extern Video Source;I;Type of the external picture.;CVBS, *SDI;64
..SDI Chroma Ext1;I;Colour of external video 1.;On, *Off;64
..SDI Chroma Ext2;I;Colour of external video 2.;On, *Off;64
.Timing;O;Timing of the output against the reference.;;64 35
..H Phase Coarse;O;Horizontal phase, coarse.;0..99 (50);64 35
..H Phase Fine;O;Horizontal phase, fine.;0..99 (50);64 35
..Subcarrier Coarse;O;Subcarrier phase, coarse.;0, 90, *180, 270;64 30
..Subcarrier Fine;O;Subcarrier phase, fine.;0..99 (50);64 30
..Subc H Phase Coarse;I;The guide lists this line without an explanation.;0, 90, *180, 270;64
..Subc H Phase Fine;I;The guide lists this line without an explanation.;0..99 (50);64
.Teleprompter;I;Turns the teleprompter channel on or off. The overview on page 55 shows Off as the start value.;*On, Off;64 55
.OCP Contour mode;I;Which contour the OCP 400 controls. The overview on page 55 shows HDTV as the start value.;*SDTV, HDTV;64 55
Files;O;Stores and recalls settings.;;51
.User Operator Files;O;Your own operator files.;;65
..Operator File;O;File to use.;*O_BS1, O_BS2, O_BS3, O_BS4;65
..Recall;O;Recalls the selected file.;exec;65
..Store;I;Stores in the selected file.;exec;65
.Std Operator Files;I;Standard operator files.;;65
..Operator File;I;Customer or factory file.;*Cust, Fact;65
..Recall;I;Recalls the selected file.;exec;65
..Store;I;Stores in the selected file.;exec;65
.User System Files;I;Your own system files.;;65
..System File;I;File to use.;*S_BS1, S_BS2, S_BS3, S_BS4;65
..Recall;I;Recalls the selected file.;exec;65
..Store;I;Stores in the selected file.;exec;65
.Std. System Files;I;Standard system files.;;65
..System File;I;Customer or factory file.;*Cust, Fact;65
..Recall;I;Recalls the selected file.;exec;65
..Store;I;Stores in the selected file.;exec;65
Diagnostics;O;The state of the base station.;;51
.Camera Type;O;Type of the camera.;?the camera type;66
.BS Type;O;Type of the base station.;?the base station type;66
.Board ID;O;Number, state and production date of each board.;;66
..Power;O;Number, state and production date.;?12nc, status, date;66
..HP/LP Board;O;Number, state and production date.;?12nc, status, date;66
..Sync/Enc Board;O;Number, state and production date.;?12nc, status, date;66
..Data Board;O;Number, state and production date.;?12nc, status, date;66
..Video Rec Board;O;Number, state and production date.;?12nc, status, date;66
..Front End Board;O;Number, state and production date.;?12nc, status, date;66
..Audio/Intercom Board;O;Number, state and production date.;?12nc, status, date;66
..FM Transc. Board;O;Number, state and production date.;?12nc, status, date;66
..Aux Rec Board;O;Number, state and production date.;?12nc, status, date;66
..DSC Interf. Board;O;Number, state and production date.;?12nc, status, date;66
..Local Power Board;O;Number, state and production date.;?12nc, status, date;66
..Digital output Board;O;Number, state and production date.;?12nc, status, date;66
..HQ SDTV output Board;O;Number, state and production date.;?12nc, status, date;66
.Board Diagnostics;O;State of the boards.;;66
..Power Board;O;Power supply.;;66
...Triax Status;O;State of the triax cable. TSHRT: total short. COPEN: core open. SOPEN: shield open. CSHRT: core short. The guide does not explain the others.;?DCPWR, TSHRT, ACPWR, COPEN, SOPEN, CSHRT, NOCAM, ERROR, OVRLD, ACODC, PWOFF, UKNOW;66 43 44 45
...Local Power Status;O;State of the power board.;?Ok, NotOK;66
...Power Overheated;O;Whether the power supply is too hot.;?Yes, No;66
...Fan;O;State of the cooling fan.;?Ok, NotOK;66
..Sync/Encoder Board;O;Reference and external inputs.;;66
...Reference Available;O;Type of reference signal that is there.;?None, SDTV, HDTV;66
...Burst Lock;O;Lock on the burst.;?Yes, No;66 45
...Sync Lock;O;Lock on the sync.;?Yes, No;66 45
...Ext1 Input;O;Type of signal on external input 1. Only with the external video input module.;?None, HDSDI, SDI;66
...Ext2 Input;O;Type of signal on external input 2. Only with the external video input module.;?None, HDSDI, SDI;66
..Data Board;O;Software and network.;;66
...Firmware Status;O;State of the firmware.;?the status;66
...Boot Software Id;O;Boot software.;?an id;66
...Base Station 12NC;O;12NC of the base station.;?a number;66
...Software Status;O;State of the software.;?the status;67
...Eth MAC;O;MAC address of the network adapter.;?the address;67
...Eth Link Type;O;Type of the network link.;?Unknown, 10Mb/Half, 10Mb/Full, 100Mb/Half, 100Mb/Full;67
...Eth Link State;O;State of the network link.;?Connected, disconnected;67
..Audio/Intercom Board;O;Self tests of the intercom.;;67
...Self test;O;Runs the self test.;exec;67
...ENG Test Tone Intern;O;Result of the internal engineering test.;?run, then ok or error;67
...PROD Test Tone Intern;O;Result of the internal production test.;?run, then ok or error;67
...PROG Test Tone Intern;O;Result of the internal program test.;?run, then ok or error;67
...ENG Test Tone Studio;O;Result of the engineering test to the studio.;?run, then ok or error;67
...PROD Test Tone Studio;O;Result of the production test to the studio.;?run, then ok or error;67
..ENG Headset Board;O;Self tests of the headset module.;;67
...Self test;O;Runs the self test.;exec;67
...Test Intern;O;Result of the internal test.;?run, then ok or error;67
...Test Studio;O;Result of the test to the studio.;?run, then ok or error;67
...Test Tone Mic.BS;O;Test tone for the base station microphone. The table prints Test Tome.;On, *Off;67 57
...Test Tone Tr/Flr.Mic;O;Test tone for the tracker or floor microphone.;On, *Off;67
...Test Tone Cam.Mic;O;Test tone for the camera microphone.;On, *Off;67
..Ext Video Input Board;O;State of the external video inputs. The guide lists the lines without an explanation.;;67
...Carrier Eq Ext1;O;The guide lists this line without an explanation.;?Yes, No;67
...Carrier Rcve Ext1;O;The guide lists this line without an explanation.;?Yes, No;67
...SDI Lock Ext1;O;Lock on external video 1.;?Yes, No;67
...SDI TV system Ext1;O;TV system of external video 1.;?625, 525;67
...Carrier Eq Ext2;O;The guide lists this line without an explanation.;?Yes, No;67
...Carrier Rcve Ext2;O;The guide lists this line without an explanation.;?Yes, No;67
...SDI Lock Ext2;O;Lock on external video 2.;?Yes, No;67
...SDI TV system Ext2;O;TV system of external video 2.;?625, 525;67
...BS TV system;O;TV system of the base station.;?PAL, NTSC;67
.Transmission Diag.;O;The connection with the camera.;;67
..Transmission System;O;Type of transmission system in use.;?Triax, Mobox, Fib_A, Fib_D, Unkno, FibHS;67
..Carrier detected;O;The guide lists this line without an explanation.;?Yes, No;67
..DataIcom Muted;O;The guide lists this line without an explanation.;?Yes, No;67
.Communications Diag.;O;Devices on the network.;;67
..Camera Connected;O;Whether the camera is connected.;?Yes, No;67 42
..C2IP panels;O;Number of control panels (OCP or MCP) set up for this camera.;?0 to 10;67`;
const LDKR={n:'Root',kids:[]};
{const st=[LDKR];LDKT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v,id,up,kids:null,p:p.split(' ')};(up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDKL={O:'Operator',I:'Install',S:'Service'};
const LDKO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1):v[0]=='#'?'Text':v=='exec'?'Carries out the action':v.replace(/\*([^,]+)/,'$1 (start value)').replace('..',' to ').replace(/\((-?[\d.]+)\)/,'(start value $1)');
const LDKM=LDKR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' User level: '+LDKL[k.lv]+'.',opts:LDKO(k.v),p:k.p,go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
const LDKF=path=>{let o=LDKR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
