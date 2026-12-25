/* Menu system of the LDK 23HS mkII, from the tables on PDF pages 63 to 68. One line per item: dots = depth; then
   name; user level; values; start value; condition in the same menu; page; what it does.
   0..99 = a number, exec = a list with commands, ? = only shown. No values = a submenu. */
const L23T=`Operate;2;;;;63;What you use while shooting.
.Gain;2;;;;63;Gain, color temperature and auto white.
..Gain dB;2;-6,-3,0,3,6,9,12,15,18,21,24,27,30;0;;63;The gain switch. You can only choose the four steps that are set in the Install menu.
..Ctemp;2;3k2,5k6,7k5,aw1,aw2;3k2;;63;Color temperature.
..Autowh;2;Off,Win,On,Fai;Off;Ctemp=aw1|aw2;63;Automatic white balance. It goes to Off when the measurement is ready.
.Black;2;;;;63;Master black and black stretch.
..MBlack;2;0..99;50;;63;Master black.
..Blackstr;2;On,Off;Off;;63;Black stretch. It is not available while the color bars are on.
..level;2;0..99;50;Blackstr=On;63;Amount of black stretch.
.Contour;2;;;;63;Sharpness of edges.
..Contour;2;On,Off;On;;63;Turns contour on or off.
..Contour Src;2;R,G,Y,R+G;Y;;63;The signal that contour is made from.
..Contour Lev.;2;0..99;50;Contour=On;63;Amount of contour.
..V-cont;2;0..99;50;Contour=On;63;Amount of vertical contour.
..Noise sl;2;0..99;05;Contour=On;63;Noise slicer level.
..Softcont;2;On,Off;On;Contour=On;63;Soft contour.
..Soft lev;3;0..99;70;Softcont=On;63;Amount of soft contour.
.Sensor;2;;;;63;Exposure time and picture shape.
..Shutter;2;;;;63;Exposure time.
...Exp.time;2;Nom,200,500,1k,Var;Nom;;63;Exposure time: nominal, 1/200, 1/500, 1/1000 or variable.
...Exp. Var;2;151..829;151;Exp.time=Var;63;The variable exposure time in Hz.
..Asp Ratio;2;;;;63;Picture shape.
...input;2;Loc,Ext;Loc;;63;Where the choice of picture shape comes from. Ext is analog channel 1 from the CPU.
...select;2;4:3,169;4:3;input=Loc;63;Picture shape: 4:3 or 16:9.
.Iris;2;;;;63;Automatic iris.
..Auto Iris;2;On,Off;On;;63;Turns the automatic iris on or off.
.Audio;2;;;;63;Level of the two microphone inputs.
..Audio1;2;-22,-28,-34,-40,-46,-52,-58,-64;-64;;63;Level of audio 1. Only in triax mode.
..Audio2;2;-22,-28,-34,-40,-46,-52,-58,-64;-64;;63;Level of audio 2. Only in triax mode.
.Test;2;;;;63;Test signals.
..Cbar;2;On,Off;Off;;63;Color bars. Black stretch, white limiter, zebra, center cross, safe area and cadre are off while they show.
..Sawt;2;On,Off;Off;;63;Sawtooth test signal. Shading, flare, center cross, safe area and cadre are off and the filter goes to Cap.
.Knee;2;Off,Aut,Var;Var;;63;Knee: keeps detail in very bright parts.
.Matrix;2;1,2;2;;63;Color matrix.
Setup;2;;;;64;What you set before shooting, often for red, green and blue apart.
.Gain;2;;;;64;Gain for each color.
..Gain dB;2;-6,-3,0,3,6,9,12,15,18,21,24,27,30;0;;64;The gain switch. You can only choose the four steps that are set in the Install menu.
..Red;3;0..99;50;;64;Red gain, limited to the color temperature setting.
..Green;3;0..99;50;;64;Green gain, limited to the color temperature setting.
..Blue;3;0..99;50;;64;Blue gain, limited to the color temperature setting.
.Black;2;;;;64;Black level.
..Black;2;text;;;64;Only a name in the menu.
..Auto;2;On,Off;Off;;64;Automatic black level.
..Red;3;0..99;50;;64;Red black level.
..Green;3;0..99;50;;64;Green black level.
..Blue;3;0..99;50;;64;Blue black level.
.Gamma;2;;;;64;Gamma curve.
..Gamma;2;Lin,1,2,Var;1;;64;Chooses the gamma curve.
..Red;4;0..99;76;Gamma=Var;64;Red gamma.
..Master;2;0..99;76;Gamma=Var;64;Master gamma.
..Blue;4;0..99;76;Gamma=Var;64;Blue gamma.
.Knee;2;;;;64;Knee: keeps detail in very bright parts.
..Knee;2;Off,Aut,Var;Var;;64;Knee off, automatic or variable.
..Slope R;4;0..99;50;Knee=Var;64;Red knee slope.
..Slope M;3;0..99;00;Knee=Var;64;Master knee slope.
..Slope B;4;0..99;50;Knee=Var;64;Blue knee slope.
..Point R;4;0..99;50;Knee=Var;64;Red knee point.
..Point M;3;0..99;10;Knee=Var;64;Master knee point.
..Point B;4;0..99;50;;64;Blue knee point.
..Limit;4;0..99;;Knee=Var;64;Knee limit level. The manual gives no start value.
.Contour;2;;;;64;More contour settings.
..Contour;3;Off,On;On;;64;Turns contour on or off.
..Cont Src;3;R,G,Y,R+G;Y;;64;The signal that contour is made from.
..Lev.dep;3;0..99;50;Contour=On;64;Contour level dependence.
..Co / Fine;3;0..99;25;Contour=On;64;Coarse or fine contour.
.Wh. Limit;4;;;;64;White limiter.
..Wh. Limit;4;On,Off;On;;64;Turns the white limiter on or off.
..Master;4;0..99;60;Wh. Limit=On;64;Level of the white limiter.
.Flare;2;;;;64;Correction for stray light in the lens.
..Flare;2;On,Off;On;;64;Turns flare correction on or off. Not available with the sawtooth signal.
..Red;4;0..99;15;Flare=On;64;Red flare level.
..Green;4;0..99;15;Flare=On;64;Green flare level.
..Blue;4;0..99;15;Flare=On;64;Blue flare level.
.Intercom;2;;;;64;Microphones and headset sound.
..Cam.mic;2;On,Off;Off;;64;The microphone of the camera operator's headset.
..Tr.mic;2;On,Off;On;;64;The tracker microphone.
..Cam prod;2;Off,L,R,L+R;L+R;;64;Production channel in the left ear, right ear or both.
..Cam prog;2;Off,L,R,L+R;L+R;;64;Program channel in the left ear, right ear or both.
..Cam eng;2;Off,L,R,L+R;L+R;;64;Engineering channel in the left ear, right ear or both.
..Sidetone;2;0..99;50;;64;Level of your own voice in the headset. Only if the audio board is present.
.Shading;4;;;;65;White shading.
..Shading;4;On,Off;On;;65;Turns white shading on or off.
..Shad R;4;;;;65;White shading for red.
...H saw R;4;0..99;50;;65;Horizontal saw, red.
...H par R;4;0..99;0;;65;Horizontal parabola (par), red.
...V saw R;4;0..99;50;;65;Vertical saw, red.
...V par R;4;0..99;0;;65;Vertical parabola (par), red.
...RE saw R;4;0..99;0;;65;Range extender offset, red. Only with the range extender in.
..Shad G;4;;;;65;White shading for green.
...H saw G;4;0..99;50;;65;Horizontal saw, green.
...H par G;4;0..99;0;;65;Horizontal parabola (par), green.
...V saw G;4;0..99;50;;65;Vertical saw, green.
...V par G;4;0..99;0;;65;Vertical parabola (par), green.
...RE saw G;4;0..99;0;;65;Range extender offset, green. Only with the range extender in.
..Shad B;4;;;;65;White shading for blue.
...H saw B;4;0..99;50;;65;Horizontal saw, blue.
...H par B;4;0..99;0;;65;Horizontal parabola (par), blue.
...V saw B;4;0..99;50;;65;Vertical saw, blue.
...V par B;4;0..99;0;;65;Vertical parabola (par), blue.
...RE saw B;4;0..99;0;;65;Range extender offset, blue. Only with the range extender in.
VF/Lens;0;;;;66;The viewfinder and the lens.
.Vf Inst;0;;;;66;What the viewfinder shows.
..Vf mon;0;Y,R,G,B;Y;;66;The camera signal in the viewfinder.
..Vf Ext;0;Ex1,Ex2,YE1,YE2;Ex1;;66;The external signal in the viewfinder.
..Vf Cont;0;;;;66;Contour in the viewfinder.
...Vf Cont;0;On,Off,Bst;On;;66;Viewfinder contour on, off or boost (Bst).
...Level;0;0..99;50;Vf Cont=On|Bst;66;Amount of viewfinder contour.
..Zebra;0;;;;66;Lines over bright parts of the picture.
...Zebra;0;On,Off,Win;Off;;66;Zebra on, off or window (Win).
...level;3;0..99;50;Zebra=On|Win;66;The video level at which zebra appears.
...contr;3;0..99;50;Zebra=On|Win;66;Contrast of the zebra lines.
..Indicat.;0;;;;66;Lens values in the viewfinder.
...Zoom Ind;0;On,Off;Off;;66;Shows the zoom position. Only if the lens board (LLA) is present.
...Iris Ind;0;On,Off;Off;;66;Shows the iris value.
...Focus Ind;0;On,Off;Off;;66;Shows the focus position. Only if the lens board (LLA) is present.
..Markers;0;;;;66;Lines in the picture.
...Wh. Ind;0;0..99;50;;66;White level of the markers.
...C cross;0;On,Off;On;;66;Center cross.
...Safe Ar;0;On,Off;On;;66;Safe area. Not available with the color bars.
...Cadre;0;On,Off;On;;66;Cadre marker. Not available with the sawtooth signal.
..PIP;0;;;;66;Picture in picture in the viewfinder.
...PIP;0;On,Off;Off;;66;Turns picture in picture on or off.
...Location;0;1,2,3,4;1;PIP=On;66;Place of the small picture. The manual does not say which number is which corner.
...Reverse;0;On,Off;Off;PIP=On;66;PIP reverse mode.
...Size;0;S,L;S;PIP=On;66;Small or large.
...Border;0;On,Off;Off;PIP=On;66;A border around the small picture.
.Iris;3;;;;66;Settings of the automatic iris.
..Iris;3;text;;;66;Only a name in the menu.
..Setpnt;4;0..99;50;;66;Iris set point.
..Peak/av;3;0..99;50;;66;Whether the automatic iris looks at the peaks or the average. Only with auto iris on.
.Lens;4;;;;66;Filter and lens information.
..Filter;4;Clr,2,3,4,5,6,Cap;Clr;;66;Filter wheel: clear, ND 0.6, ND 1.2, ND 1.8, four-point star, six-point star, cap.
..Zoom;4;0..99;50;;66;Lens zoom indication.
..Focus;4;0..99;50;;66;Lens focus indication.
..Range Ext;4;On,Off;Off;;66;Range extender indication. Depends on the type of lens.
..Heater;4;On,Off;Off;;66;Lens heater. Only if the lens board (LLA) is present.
..Man Id;4;Ang,Fuj,Can;Ang;;66;Maker of the lens. Only if the lens board (LLA) is present.
..Remote;4;On,Off;On;;66;Enables the remote lens indication. Only if the lens board (LLA) is present.
Install;0;;;;67;Sets the camera up for your system and your preferences.
.User Lev;0;0,1,2,3,4;4;;67;User level. It decides which menu items you see. The master control panel can set a maximum.
.Cam Nr;2;1,2,3,4,5,6,7,8,9,10,11,12,13,14,15;0;;67;Camera number. The table gives 1-15 as choices and 0 as start value.
.Timing;2;;;;67;Timing of the video signal.
..Timing;2;CPU,On;CPU;;67;CPU or On.
..Subc Crs;2;0,90,180,270;0;Timing=On;67;Subcarrier timing, coarse.
..Subc Fine;2;0..99;50;Timing=On;67;Subcarrier timing, fine.
..H-Phase;2;0..99;50;Timing=On;67;Horizontal phase.
..Notch;2;On,Off;Off;;67;Notch filter. Not available with the color bars.
.Vf;0;;;;67;Menu text in the viewfinder.
..Txt Mode;0;On,Tim;Tim;;67;On keeps the menu on screen. Tim lets it disappear after some time.
..Txt Time;0;0..99;10;Txt Mode=Tim;67;How long the menu stays, in 0.1 second.
..Dual PIP;0;On,Off;Off;;67;Support for two small pictures in the viewfinder.
.Gain;2;;;;67;The dB value of each gain step.
..Gain;2;text;;;67;Only a name in the menu.
..-=;2;-6,-3;-3;;67;Value of the - step.
..0;2;text;;;67;The 0 step is always 0 dB.
..+=;2;3,6,9,12,15,18,21,24,27;6;;67;Value of the + step. It must be lower than ++.
..++=;2;6,9,12,15,18,21,24,27,30;12;;67;Value of the ++ step. It must be higher than +.
.Combine;2;On,Off;On;;67;Interpolation mode.
.Diskrec;2;EVS,STD;STD;;67;The disk recorder: EVS or standard. For the mkII.
.Lighting;2;;;;67;Settings against flicker from artificial light.
..Advanced;2;Opt,Goo,Fai,Poo,Ext;Opt;;67;Lighting preset of the mkII: optimal, good, fair, poor or extreme. Page 5-7 explains them.
..Basic;2;On,Off;Off;;67;Basic correction for artificial light. Only when the system does not work as mkII.
Files;2;;;;68;Stores and recalls scene files.
.Filenr;2;1,2,3,4,Std,Ins;;;68;Number of the scene file.
.Recall;2;?Ok, Nok, Exe;;;68;Recalls the scene file. With NOK the old values come back.
.Store;2;?Ok, Nok, Exe;;;68;Stores the scene file.
Diagnostic;2;;;;68;Shows the state of the camera. The table calls it Diagn.
.Software;2;;;;68;Software of the camera.
..Camera;2;?12NC number and status;;;68;Shows the 12NC number and status of the software.
.Battery;2;;;;68;State of the batteries.
..Memory;2;?Ok, Nok, Low;;;68;State of the memory battery.
..Power;2;?Ok, Nok, Low;;;68;State of the power battery.
.Comm;2;;;;68;Connections with the control system.
..CPU;2;?Yes, No, Illegal;;;68;Connection with the CPU.
..OCP;2;?Yes, No;;;68;Connection with the operational control panel.
..MCP;2;?Yes, No;;;68;Connection with the master control panel.
.Boards1;2;;;;68;Information on circuit boards.
${['Video1','Video 2','SyncShad','Data Cam','Vid Misc'].map(b=>`..${b};2;?12NC, status, serial number, date;;;68;Shows the 12NC number, status, serial number and production date of this board.`).join('\n')}
.Boards 2;2;;;;68;Information on circuit boards.
${['VideoMux','AudioTxR','Audio Lf','Pulse Pat','ShutFilt','CntlUnit'].map(b=>`..${b};2;?12NC, status, serial number, date;;;68;Shows the 12NC number, status, serial number and production date of this board.`).join('\n')}
.Boards 3;2;;;;68;Information on circuit boards.
${['BckPanel','DC Conv','LLA','5" VF','7" VF'].map(b=>`..${b};2;?12NC, status, serial number, date;;;68;Shows the 12NC number, status, serial number and production date of this part.`).join('\n')}`;
const L23R=(()=>{const root={n:'MAIN',sub:[],d:-1,path:''},st=[root];
 L23T.split('\n').forEach(l=>{const d=l.match(/^\.*/)[0].length,[n,ul,v,def,c,p,...w]=l.slice(d).split(';'),o={n,ul:+ul,v,def,c,p:+p,what:w.join(';'),d,up:st[d]};o.path=(d?st[d].path+' / ':'')+n;o.i=st[d].sub.push(o);if(!v)o.sub=[];st.length=d+1;st[d+1]=o;
  if(/^-?\d+\.\.\d+$/.test(v))o.r=v.split('..').map(Number);else if(v&&v[0]!='?'&&v!='text')o.l=v.split(',');o.val=def});
 /* menu numbers: page 6-4 gives a digit per level, up to three. */
 const num=(o,k)=>o.sub.forEach(s=>{s.num=s.d<3?k+s.i:'';if(s.sub)num(s,s.num)});num(root,'');return root})();
const L23F=path=>{let o=L23R;for(const n of path.split(' / ')){o=o&&o.sub&&o.sub.find(s=>s.n==n)}return o};
const L23W=v=>v.r?v.r[0]+' to '+v.r[1]:v.l?v.l.join(', '):v.v&&v.v[0]=='?'?v.v.slice(1):'';
const LDK23M=[{n:'Viewfinder display',p:40,what:'The lamps and marks around and in the picture, and the displays that the switches open.',items:[
{n:'REC',at:'REC',go:'v-rec',p:40,what:'Red. Lights when the camera is on air. It flashes if something is wrong with the recording system.'},
{n:'TAPE',at:'TAPE',go:'v-tape',p:40,what:'Yellow. Lights when the camera signal is being recorded but is not on air (ISO).'},
{n:'RE',at:'RE',go:'v-re',p:40,what:'Green. Lights with the range extender of the lens. It also goes on and off when a call switch is used.'},
{n:'BATT',at:'BATT',go:'v-batt',p:40,what:'This lamp has no function on this camera.'},
{n:'Gain lamps',at:'-, +, ++',go:'v-gain',p:40,what:'Green. Show the chosen gain step.'},
{n:'Color temperature lamps',at:'AW2, AW1, 3,2, 5,6',go:'v-wb',p:40,what:'Green. Show the chosen color temperature or memory.'},
{n:'Safe area marker',go:'v-safe',p:40,what:'Marks 80% of the whole picture, the least that a TV set shows.'},
{n:'Center marker',go:'v-cross',p:40,what:'A cross at the center of the picture.'},
{n:'Cadre marker',go:'v-cadre',p:40,what:'Dotted lines for the limits of a 16:9 picture in a 4:3 picture, or the other way around.'},
{n:'Zoom indication',at:'31',go:'v-zoom',p:40,what:'How far the lens is zoomed in or out, if the lens sends it.'},
{n:'Iris indication',at:'F3.7',go:'v-iris',p:40,what:'The iris position, if the lens sends it.'},
{n:'Focus indication',at:'f00',go:'v-focus',p:40,what:'Where the lens is focused, if the lens sends it.'},
{n:'Zebra pattern',go:'v-zebra',p:40,what:'Diagonal lines over parts of the picture above a set level.'},
{n:'Gain list',at:'Gain dB',go:'p-gain',p:49,what:'Appears when you press the Gain switch. It goes away 1 second after you let go.'},
{n:'Filter list',at:'Filter',go:'p-filter',p:50,what:'Appears when you press the Filter switch.'},
{n:'Color temperature list',at:'Ctemp',go:'p-ctemp',p:50,what:'Appears when you press the Col temp switch.'},
{n:'Auto white window',at:'Autowh  Win',go:'p-awb',p:51,what:'Appears after the first press of the AWB button. Fill it with something white.'}]},
...L23R.sub.map(m=>{const items=[],w=o=>o.sub.forEach(s=>{const v=L23W(s);items.push({n:'\u2003'.repeat(s.d-1)+s.n,go:s.path,p:s.p,what:s.what+(s.c?' Only with '+s.c.replace('=',' on ').replace('|',' or ')+'.':''),...(v?{opts:v+(s.def?'. Start: '+s.def:'')}:{})});if(s.sub)w(s)});w(m);return {n:m.n,p:m.p,what:m.what+(m.ul?' You need user level '+m.ul+'.':' You see it at every user level.'),items}})];
