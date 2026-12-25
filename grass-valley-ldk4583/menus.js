/* Base station menu of the LDK 4583: user's guide v2.0, pages 31 to 33 (look) and 49 to 66 (tables).
   One line per item: dots = depth; name;user level;what it does;values;page. O = Operator, I = Install, S = Service.
   Values: "a, *b" = choice, * = start value (bold in the guide); "0..99 (50)" = range with start value; "exec" = carries out; "?x" = read only, x = what it can show; "#x" = text you type. */
const LDKT=`
Video;O;Settings for the picture quality.;;49
.Colour Bar;O;Test picture.;;56
..Colour Bar;O;Turns the colour bar on or off, when there is no camera signal.;On, *Off;56
..Colour Bar Type;I;Type of colour bar.;*SMPTE-219, SMPTE, Full;56
..Pulse bar;I;The guide lists this line without an explanation.;On, *Off;56
.Lighting;O;Type of AnyLight anti-flicker.;*Optimal, Good, Fair, Poor, Extreme;56
.Combine;O;How the high-speed phases are combined for the viewing output.;*Field, 2-line, 4-line;56
Monitoring;O;How things show on the monitor outputs.;;49
.Monitoring source;O;Signal on the HD monitoring output.;R, G, B, *Y;57
.Menu;O;How the menu shows and what you may change.;;57
..Display;O;Keeps the menu on the screen, or lets it disappear after a set time.;On, *Time;57
..Menu Time;O;How long the menu stays when Display is set to Time. The guide gives no unit.;5..99 (10);57
..Menu Level;O;Access level: Operator, Install or Service.;Oper, *Inst, Serv;57 33
.Status bar;O;What stands in the status bar.;;57
..Studio;O;Studio name.;;57
...Studio;O;Shows the studio name in the status bar.;On, *Off;57
...Name;O;The studio name.;#a name;57
..Operator;O;Operator name.;;57
...Studio;O;Shows the operator's name in the status bar. The table calls this line Studio as well, the overview on page 50 calls it Operator.;On, *Off;57 50
...Name;O;The operator's name.;#a name;57
..Camera number;O;Shows the camera number in the status bar.;On, *Off;57
..Cable length;O;Shows the cable length: the percentage used, the length left, or the attenuation.;*Off, Perc, Length, Atten;57
.HD Out Text;O;Place of the text in the HD picture.;;57
..Warning Y-pos;O;Height of the warning text in the picture.;1..14 (14);57
..CamName Y-pos;O;Height of the camera name in the picture.;1..14 (1);57
Audio/Intercom;O;Sound and intercom.;;49
.Audio;I;Sound level to the studio.;;58
..Audio Level 1;I;Attenuation of audio 1.;0dB, *6dB;58
..Audio Level 2;I;Attenuation of audio 2.;0dB, *6dB;58
.Intercom;O;Intercom between camera and studio.;;58
..Isolate;O;Cuts the intercom of the camera off from the studio.;;58
...Source;O;Local: you set it here. Rmote: you set it on the MCP.;*Local, Rmote;58
...Isolate;I;Isol: program and production intercom are cut off from the camera head. Syst: not cut off.;Isol, *Syst;58
..Eng;O;Engineering channel.;;58
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, *4wire;58 38
...Side Tone;O;Volume of your own voice in a two-wire system.;0..99 (50);58 38
...Level;O;Attenuation of the channel.;0dB, *6dB;58
...In Ref Level;I;Reference level of the input.;0..99 (50);58
...Out Ref Level;I;Reference level of the output.;0..99 (50);58
..Prod;O;Production channel.;;58
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, *4wire;58 38
...Side Tone;O;Volume of your own voice in a two-wire system.;0..99 (50);58 38
...Level;O;Attenuation of the channel.;0dB, *6dB;58
...In Ref Level;I;Reference level of the input.;0..99 (50);58
...Out Ref Level;I;Reference level of the output.;0..99 (50);58
..Prog;O;Program channel.;;58
...Wire Mode;I;Two-wire or four-wire connection to the studio.;2wire, *4wire;58 38
...Level;O;Attenuation of the channel.;0dB, *6dB;58
...In Ref Level;I;Reference level of the input.;0..99 (50);58
..Eng Headset;O;Headset at the front. Needs the optional LDK 4541/10 module.;;58 39
...Phantom Power;O;12 V supply for the headset microphone.;On, *Off;58 39
...Mic Level;O;Sensitivity of the headset microphone.;0dB, *20dB;58 39
...Side Tone;O;Level of your own voice in the headset.;0..99 (50);58 39
...Mic to Headset;O;Turns your own voice in the headset on or off.;*On, Off;58 39
...Cam to Headset;O;Sends the engineering channel of the camera to the headset.;*On, Off;58 39
...Cam Volume;O;Level of the camera in the headset.;0..99 (50);58 39
...Tracker to Headset;O;Sends the engineering channel of the tracker (floor) to the headset.;*On, Off;58 39
...Tracker Volume;O;Level of the tracker in the headset.;0..99 (50);59 39
...Mic Eng-Out;O;Sends the headset microphone to the engineering output of the base station.;*On, Off;59 39
...Mic to Eng-Cam;O;Sends the headset microphone to the engineering channel of the camera.;*On, Off;59 39
..Call;O;What the Call button does: a call signal or voice mail.;*Call, Voice;59 40
..Voice Mail;O;Records intercom messages. Only works when Call is set to Voice.;;59 40
...Record Eng;O;Records messages of the engineering channel.;*On, Off;59 40
...Record Prod;O;Records messages of the production channel.;*On, Off;59 40
...Record Prog;O;Records messages of the program channel.;*On, Off;59 40
SDTV;O;Settings of the SD outputs.;;49
.Contour;O;Sharpness of the SD picture.;;60
..Contour;O;Turns contour on or off.;*On, Off;60
..Source;O;Signal that the contour is made from.;G, R, *Y, R+G;60
..Level;O;Amount of contour.;0..99 (10);60
..Vertical Level;O;Vertical part of the contour.;0..99 (50);60
..Noise Slicer;O;Level of the noise slicer.;0..99 (6);60
..Coarse/Fine;O;Coarseness of the contour. 0 is very fine.;0..99 (25);60
..Level Dependence;O;Dependency level of the noise slicer.;0..99 (25);60
..Soft Contour;O;Less contour on large transitions.;*On, Off;60
..Soft Contour Level;O;Upper limit of the soft contour.;0..99 (70);60
.Aspect Ratio;I;Aspect ratio of the SD picture.;*16:9, 4:3;60
.Letterbox;I;Letterbox, only with aspect ratio 4:3.;*Off, 16:9;60
System;O;General set-up of the base station.;;49
.Camera Number;O;Number of the camera.;1..99 (99);61 29
.IP Address;O;Network addresses of base station and camera.;;61
..IP Config Mode;O;Set the addresses by hand or automatically.;Man, *Auto;61 15
..BS IP digit 1;O;First number of the base station address, when set by hand.;1..250 (69);61
..BS IP digit 2;O;Second number of the base station address.;0..255 (254);61
..BS IP digit 3;O;Third number of the base station address.;0..255 (1);61
..BS IP digit 4;O;Fourth number of the base station address.;1..254 (1);61
..CAM IP digit 1;O;First number of the camera address, when set by hand.;1..250 (69);61
..CAM IP digit 2;O;Second number of the camera address.;0..255 (254);61
..CAM IP digit 3;O;Third number of the camera address.;0..255 (1);61
..CAM IP digit 4;O;Fourth number of the camera address.;1..254 (1);61
..Subnet Mask;O;Subnet mask, when set by hand.;0..31 (24);61
..Apply IP Settings;O;Applies the addresses you set by hand.;exec;61
.Ethernet;I;Network connection.;;61
..Ethernet Speed;I;Speed of the network connection.;100Mb, *10Mb, Auto;61
..Ethernet Duplex;I;Duplex mode of the network connection.;Half, Full, *Auto;61
.Camera power;O;Turns the power of the camera on or off.;*On, Off;61
.No Signal;O;Picture on the outputs when there is no camera signal: colour bar or black.;*Col.Bar, Black;61
.AFD-setting;O;The guide lists this line without an explanation and without a user level.;4:3 (Center), *16:9 (Full);61
.Signalling inputs;O;How the contacts for tally work.;;61
..Yellow On Air;O;Standard: the yellow signal (ISO) goes off when the red On Air is on. Independent: it stays as it is.;*Standard, Independent;61
..Yellow On/Off;O;Which input switches the yellow signal (ISO).;*Low/High, High/Low, Open/High, High/Open;61 18 19 20 21 22 23
..On Air On/Off;O;Which input switches the red On Air signal.;*Low/High, High/Low, Open/High, High/Open;61 18 19 20 21 22 23
.Timing;O;Timing of the output against the reference.;;62 36
..H Phase Coarse;O;Horizontal phase, coarse.;0..99 (50);62 36
..H Phase Fine;O;Horizontal phase, fine.;0..99 (50);62 36
.Clock;I;Date and time.;;62
..Day;I;Day.;#a number from 1 to 31;62
..Month;I;Month.;#a month, January to December;62
..Year;I;Year.;#a number from 0 to 99;62
..Hour;I;Hour.;#a number from 0 to 23;62
..Minute;I;Minute.;#a number from 0 to 59;62
.Video Mode;I;Format of the test picture when no camera is connected. With a camera, the base station switches to the format of the camera by itself.;1080p50, 1080p59, 1080i50, 1080i59, 720p50, 720p59, 720p50-25, 720p59-23, 720p59-29, 1080psf23, 1080i59-23, 1080psf24, 1080psf25, 1080psf29;62 73
Files;O;Stores and recalls settings.;;49
.User Operator Files;O;Your own operator files.;;63
..Operator File;O;File to use.;*O_BS1, O_BS2, O_BS3, O_BS4;63
..Recall;O;Recalls the selected file.;exec;63
..Store;I;Stores in the selected file.;exec;63
.User System Files;I;Your own system files.;;63
..System File;I;File to use.;*S_BS1, S_BS2, S_BS3, S_BS4;63
..Recall;I;Recalls the selected file.;exec;63
..Store;I;Stores in the selected file.;exec;63
.Std. System Files;I;Standard system files.;;63
..System File;I;Customer or factory file.;*Cust, Fact;63
..Recall;I;Recalls the selected file.;exec;63
..Store;I;Stores in the selected file.;exec;63
Diagnostics;O;The state of the base station.;;49
.Board ID;O;Number, state and production date of each board.;;64
..Data Board;O;Number, state and production date.;?12nc, status, date;64
..Sync/Enc Board;O;Number, state and production date.;?12nc, status, date;64
..Digital Output Board;O;Number, state and production date.;?12nc, status, date;64
..HQ SDTV Output Board;O;Number, state and production date.;?12nc, status, date;64
..Fiber Transm. Board;O;Number, state and production date.;?12nc, status, date;64
..Optical Connect Board;O;Number, state and production date.;?12nc, status, date;64
..Power Board;O;Number, state and production date.;?12nc, status, date;64
..Power Fiber Board;O;Number, state and production date.;?12nc, status, date;64
..Local Power Board;O;Number, state and production date.;?12nc, status, date;64
..Ext Video Input Board;O;Number, state and production date.;?12nc, status, date;64
..BNC Connector Board;O;Number, state and production date.;?12nc, status, date;64
..DSC Interf Board;O;Number, state and production date.;?12nc, status, date;64
..Audio/Intercom Board;O;Number, state and production date.;?12nc, status, date;64
..ENG Headset Board;O;Number, state and production date.;?12nc, status, date;64
.Board Diagnostics;O;State of the boards.;;64
..Power Board;O;Power supply.;;64
...Triax Status;O;State of the triax cable. The guide points to its Diagnostics section, but that section only describes fiber.;?DCPWR, TSHRT, ACPWR, COPEN, SOPEN, CSHRT, NOCAM, ERROR, OVRLD, ACODC, PWOFF, UKNOW;64
...Fiber Status;O;State of the fiber cable and its power. The guide does not explain the codes.;?CAMON, TSHRT, POPEN, SOPEN, PSHRT, NOCAM, ERROR, OVRLD, PWOFF, UKNOW;64
...Local Power Status;O;State of the power board.;?Ok, NotOK;64
...Power Overheated;O;Whether the power supply is too hot.;?Yes, No;64
...Fan;O;State of the cooling fan.;?Ok, NotOK;64
..Sync/Encoder Board;O;Reference and external inputs.;;64
...Reference Available;O;Type of reference signal that is there.;?None, SDTV, HDTV;64 43
...Burst Lock;O;Lock on the burst.;?Yes, No;64 43
...Sync Lock;O;Lock on the sync.;?Yes, No;64 43
...Ext1 Input;O;Type of signal on external input 1.;?None, HDSDI, SDI;64
...Ext2 Input;O;Type of signal on external input 2.;?None, HDSDI, SDI;64
..Data Board;O;Software and network.;;64
...Firmware Status;O;State of the firmware.;?the status;64
...Boot Software Id;O;Boot software.;?an id;64
...Base Station 12NC;O;12NC of the base station.;?a number;64
...Base Station Status;O;State of the base station.;?the status;65
...Eth MAC;O;MAC address of the network adapter.;?the address;65
...Eth Link Type;O;Type of the network link.;?Unknown, 10Mb/Half, 10Mb/Full, 100Mb/Half, 100Mb/Full;65
..Audio/Intercom Board;O;Self tests of the intercom.;;65
...Self test;O;Runs the self test.;exec;65
...ENG Test Tone Intern;O;Result of the internal engineering test.;?run, then ok or error;65
...PROD Test Tone Intern;O;Result of the internal production test.;?run, then ok or error;65
...PROG Test Tone Intern;O;Result of the internal program test.;?run, then ok or error;65
...ENG Test Tone Studio;O;Result of the engineering test to the studio.;?run, then ok or error;65
...PROD Test Tone Studio;O;Result of the production test to the studio.;?run, then ok or error;65
..ENG Headset Board;O;Self tests of the headset module.;;65
...Self test;O;Runs the self test.;exec;65
...Test Intern;O;Result of the internal test.;?run, then ok or error;65
...Test Studio;O;Result of the test to the studio.;?run, then ok or error;65
...Test Tone Mic.BS;O;Test tone for the base station microphone. The table prints Test Tome.;On, *Off;65 55
...Test Tone Tr/Flr.Mic;O;Test tone for the tracker or floor microphone.;On, *Off;65
...Test Tone Cam.Mic;O;Test tone for the camera microphone.;On, *Off;65
..Ext Video Input Board;O;State of the external video inputs. The guide lists the lines without an explanation.;;65
...Carrier Eq Ext1;O;The guide lists this line without an explanation.;?Yes, No;65
...Carrier Rcve Ext1;O;The guide lists this line without an explanation.;?Yes, No;65
...SDI Lock Ext1;O;Lock on external video 1.;?Yes, No;65
...SDI TV system Ext1;O;TV system of external video 1.;?625, 525;65
...Carrier Eq Ext2;O;The guide lists this line without an explanation.;?Yes, No;65
...Carrier Rcve Ext2;O;The guide lists this line without an explanation.;?Yes, No;65
...SDI Lock Ext2;O;Lock on external video 2.;?Yes, No;65
...SDI TV system Ext2;O;TV system of external video 2.;?625, 525;65
...BS TV system;O;TV system of the base station.;?PAL, NTSC;65
.Transmission Diag.;O;The connection with the camera.;;65
..CAM->BS;O;Signal from the camera to the base station.;;65
...Fiber Signal Status;O;State of the light from the camera. OK: good. Critic: weak, but it keeps working. Error: too weak, not guaranteed. NoSig: no signal.;?OK, Critic, Error, NoSig;65 42
...Opt. RX Margin (dB);O;Margin left before errors start, in dB. The guide gives this line the same text in both directions.;?0 to 65535;66 42
..BS->CAM;O;Signal from the base station to the camera.;;66
...Fiber Signal Status;O;State of the light to the camera. OK: good. Critic: weak, but it keeps working. Error: too weak, not guaranteed. NoSig: no signal.;?OK, Critic, Error, NoSig;66 42
...Opt. RX Margin (dB);O;Margin left before errors start, in dB.;?0 to 65535;66 42
..Transmission System;O;Type of transmission system in use.;?Triax, Mobox, Fib_A, Fib_D, Unkno, FibHS;66
.Communications Diag.;O;Devices on the network.;;66
..Camera Connected;O;Whether the camera is connected.;?Yes, No;66 42
..C2IP panels;O;Number of control panels (OCP or MCP) set up for this camera.;?0 to 10;66`;
const LDKR={n:'Root',kids:[]};
{const st=[LDKR];LDKT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),up=st[d],o={n,lv,what,v,id,up,kids:null,p:p.split(' ')};(up.kids=up.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDKL={O:'Operator',I:'Install',S:'Service'};
const LDKO=v=>!v?'not given':v[0]=='?'?'Read only: '+v.slice(1):v[0]=='#'?'You fill in: '+v.slice(1)+'. Start value not given.':v=='exec'?'Carries out the action':v.replace(/\*([^,]+)/,'$1 (start value)').replace('..',' to ').replace(/\((-?[\d.]+)\)/,'(start value $1)');
const LDKM=LDKR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(!k.kids)items.push({n:k.n,at,what:k.what+' User level: '+LDKL[k.lv]+'.',opts:LDKO(k.v),p:k.p,go:k.id});else w(k,at+' > '+k.n)});w(m,m.n);return {n:m.n,p:m.p[0],what:m.what,items}});
const LDKF=path=>{let o=LDKR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
