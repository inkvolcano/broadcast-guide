/* Touch screen of the T2 Elite, Pro and Express. Source: user manual v2.2 (March 2014); printed page = PDF page.
   Line: id;name;what it does;values the manual names;page;value shown in the manual's picture. "#" starts a group: #group;page */
const T2TXT=`
#Right side of every screen;52
nav-bin;Bin;Opens the bin view, with your clips and playlists.;;52,79
nav-1;1ch View;Shows one channel in full: R1, P1 or P2.;;52,49,91
nav-3;3ch View;Shows R1, P1 and P2 below each other.;;52,53,96
nav-cfg;Config.;Opens the setting screen.;;52,170
nav-tr;Transfer;Opens the list of files that are being copied or converted.;;52,67
nav-rem;Remaining;The recording time that is left on the disk. The icon turns red when little is left.;;52
nav-eject;Remove Device;Disconnects a removable drive. It appears when a USB, XDCAM, P2 or GF drive is connected.;;52,69
nav-time;Time;The current time.;;52
#R1, record: one channel;49
r-tab;R1 channel tab;Selects the R1 channel.;;49
r-stat;Status;Shows how far the recording is.;;49
r-lock;Locked (R1);Locks the R1 channel. The lock and the R1 button light red. Tap again to unlock.;;50
r-prev;Preview;The picture of R1. Tap it for the full screen.;;50
r-cur;Cur;The current timecode.;;50
r-bar;Scrubbing bar;Shows how far the recording is.;;50
r-elap;Elap;The time that you have been recording.;;50
r-aud;Audio level;The level of the sound that comes in.;;50
r-menu;Menu (R1);Opens a list with Unload, Properties, Rename and Tools. Under Tools: T2 to T2 Sync backup, Maintenance, About T2 and Exit.;;46,48,50,55
r-live;Live;Records a live picture from a device you do not control.;;50,56
r-vtr;VTR;The T2 controls a tape recorder and records from it.;;50,54
r-remote;Remote;Another controller works the R1 channel.;;50,214
r-clear;Clear In/Out;Clears the In and Out points.;;51
r-cuein;Cue In (R1);Moves the tape recorder to the In point. Only in VTR mode.;;51
r-in;Mark In (R1);Puts the In point at the current position.;;51
r-out;Mark Out (R1);Puts the Out point at the current position.;;51
r-cueout;Cue Out (R1);Moves the tape recorder to the Out point. Only in VTR mode.;;51
r-sub;Create Subclip (R1);Saves the part between In and Out as a separate clip while you record. Only in Live mode, and not when you record to an external drive.;;51,57
r-clip;Clip (R1);The name of the clip you are recording. Tap it to change the name.;;50,57
r-dest;Saving destination;Chooses where the clip goes. The name of the bin is next to it. It turns green for an external drive.;;50
r-len;Length;How long to record. Works when Fixed Length is on. Tap the timecode to set it.;;50
r-ioi;In, Out and Dur (R1);The timecode of the In and Out points and the time between them. Tap In or Out to type one, when Fixed Length is off.;;50
r-sched;Schedule;In Live mode: starts and stops recording at set times. Here you turn the schedule on or off and see the list. Add or change one in workstation mode.;;51,127
r-fmt;Format (R1);Size, frame rate, codec, input and timecode source.;;51
r-fix;Fixed Length;Stops the recording by itself after the time in Length.;;51
#P1 and P2, play a clip: one channel;91
p-tab;P1 or P2 channel tab;Selects the channel.;;91
p-mode;Playback mode;Tap to turn E to E, Loop or Sync (P2) on. A mode that is on is white.;E to E, Loop, Sync;92,102,103,104
p-stat;Status (P1/P2);Shows how far the playback is.;;92
p-lock;Locked (P1/P2);Locks the channel. The lock and the P1 or P2 button light red. Tap again to unlock.;;92
p-prev;Preview (P1/P2);The picture that plays. Tap it for the full screen.;;92
p-cur;Cur and speed;The current timecode, and next to it the playback speed.;;92
p-bar;Scrubbing bar (P1/P2);Shows where you are, with marks at the In and Out points.;;92
p-rem;Rem;The time that is left.;;92
p-zoom;Zoom;Makes the bar show only the part between In and Out. The icon turns red. Tap again for the whole clip.;;92
p-aud;Audio level (P1/P2);The level of the sound that goes out.;;92
p-menu;Menu (P1/P2);Opens the list for this channel. The manual names Unload, Properties, Rename, Set Thumbnail Frame, Now recording, Playout Mode, Remote and Tools. It has no picture of this list.;;46,92,99,102,107,108,215
p-plv;Playlist View;Changes to the playlist of this channel.;;92,108
p-clear;Clear In/Out (P1/P2);Clears the In and Out points of the clip.;;93
p-cuein;Cue In;Moves to the In point.;;93
p-in;Mark In;Puts the In point at the current position.;;93,106
p-out;Mark Out;Puts the Out point at the current position.;;93,106
p-cueout;Cue Out;Moves to the Out point.;;93
p-sub;Create Subclip;Saves the part between In and Out as a separate clip, in the same bin.;;93,107
p-set;Set;Trims the clip to the part between In and Out. Nothing is deleted: you can set new points later.;;93,107
p-clip;Clip;The name of the clip. Tap it to change the name.;;93
p-ioi;In, Out and Dur;Tap a timecode to type the In point, the Out point or the length.;;93
p-fmt;Format;Size and frame rate of the clip.;;93
#P1 and P2, play a playlist;94
l-add;Add Event;Adds a clip or playlist after the selected event.;;95,108
l-del;Delete Event;Takes the selected event out of the playlist. The clip itself stays.;;95,109
l-up;Move Up;Moves the selected event up.;;95
l-down;Move Down;Moves the selected event down.;;95
l-clv;Clip View;Changes to the clip view.;;95
l-list;Event list;The events of the playlist. The selected one has a blue frame, the one that plays is blue. Tap twice to jump to an event.;;96,109
l-trim;TRIM;Turns the TRIM mode on, so that you can set new In and Out points for the selected event. Tap again when you are done.;;96,110,111
l-name;P.List;The name of the playlist. Tap it to change the name.;;95
l-cur;Current Event;In, Out, length and format of the event that plays.;;95
#Bin view;79
b-prev;Preview (filmstrip);Shows or hides six pictures of the selected clip.;;79,80
b-tbin;Bin tab;Your clips and playlists on the T2.;;79
b-tbr;Browse tab;Files on USB, XDCAM, P2 or GF media, or on a network drive.;;58,59
b-trec;Recycle Bin tab;What you deleted. You can restore it here.;;87
b-empty;Empty Recycle Bin;Deletes everything in the recycle bin. You cannot get it back.;;80,87
b-new;New Bin;Makes a new bin.;;80
b-exp;Export;Copies the selected clip or playlist to a file. Choices: Export Media Files, Export Media Files to XDCAM Drive, Export in T2 Format (TWF Files).;;71,73,80
b-del;Delete;Moves the selected clip or playlist to the recycle bin.;;80,87
b-p1;>P1;Loads the selected item into the P1 channel.;;59,80,99
b-p2;>P2;Loads the selected item into the P2 channel.;;59,80,99
b-menu;Menu (bin view);Opens the list for the bin view. The manual names Properties, View, Move, Convert, Unpairing, Rename Folder, Delete Folder, Disconnect, Refresh and Tools. It has no picture of this list.;;60,63,68,80,81,83,85,86,88
b-list;Bin list;The bins. The selected bin is blue.;;80
b-cont;Contents list;The clips and playlists in the bin. The selected item is blue.;;80,82
b-film;Filmstrip;Six pictures of the selected item.;;59,80
b-conn;New connection;Chooses which medium to show in the Browse tab.;Removable Media, XDCAM, XDCAM EX, P2, GF;59,60
b-imp;Import;Copies the selected file to the T2 as a clip. Choices: Import, and Import (Sequence) for numbered still images.;;59,63,66
b-res;Restore;Puts the item back in the bin it came from.;;87
#Transfer screen;67
t-list;Job list;The files that are being copied or converted: name, progress, bin and path.;;68
t-del;Delete (job);Deletes the selected job. A job that is running is cancelled.;;68
t-clr;Clear (jobs);Deletes all jobs from the list.;;68
#VAR speed control;100
v-step;Slower and faster;Each tap changes the speed by 0.1.;;100
v-bar;Speed control bar;Tap the bar to choose a speed.;-2 to +2 times;100
v-spd;Play Speed;The current speed.;;100
v-close;Close (VAR);Closes the speed control. You can still change the speed with the jog/shuttle dial.;;100
#Config.: buttons of the setting screen;170
c-cat;Main category;General, R1, P1, P2, Transfer, GPI or Miscellaneous.;;170
c-def;Default...;Puts all settings back to the default. You must restart the T2.;;170
c-ok;OK;Saves the settings and closes the screen.;;170
c-can;Cancel;Closes the screen without saving.;;171
c-app;Apply;Saves the settings and stays on the screen.;;171
#General > Hardware;171
g-ref;Reference;Chooses the sync signal. The line below shows NO SIGNAL or SYNC OK.;External, Input, Internal;171;Internal
g-refp;P1 and P2 (sync status);Shows SYNC OK when the sync signal is locked to that channel.;;171
g-tri;Tri-Level HD H-shift;Adjusts the phase with a tri-level reference. Only with External.;;171;0
g-bbh;BB HD H-shift;Adjusts the phase when you use SD black burst as reference for HD. Only with External.;;172;0
g-bbs;BB SD H-shift;Adjusts the phase when you use SD black burst as reference for SD. Only with External.;;172;0
g-arl;Audio reference level;The reference level (headroom), in dB.;;172;-20
g-aio;Audio Input/Output level;The level of the analog audio inputs and outputs, in dBu.;;172;+4
#General > Network-1 and Network-2;172
n-ip;IP address;Gets an address by itself (DHCP), or uses the one you fill in.;Obtain automatically, Use the following;172,173;Obtain automatically
n-ipf;IP address, Subnet mask, Default gateway;The fixed address of the T2 on the network.;;173
n-dns;DNS server address;Gets the DNS server by itself, or uses the ones you fill in.;Obtain automatically, Use the following;173;Obtain automatically
n-dnsf;Preferred and Alternate DNS server;The addresses of the DNS servers.;;173
#General > Network-3;173
n-drv;Network Drive;The network drives of the T2. You can add or disconnect one only in workstation mode.;;174
#General > FTP;175
f-set;Settings (FTP server);User name, password, the most users at once, and the bin for files that come in.;;176,177
f-run;FTP server;Start makes the T2 an FTP server. Stop ends it.;Start, Stop;176;Start
f-lim;Limit the FTP transfer rate while recording or playing;Keeps the speed of FTP down while you record or play. The manual advises to leave this on.;on, off;176;on
f-rate;Transfer rate;The limit in Kbps. Uploading and downloading have their own value.;;176;512
f-list;FTP Export List;The FTP servers you can send files to, with Add, Delete, Change and Connection Test.;;176,177
#General > Watch Folder;178
w-dst;Destination;The bin for files that come in through the watch folder.;;178;Default
w-loc;Set folder in local storage as watch folder;Files that you copy to this shared folder are imported, and then deleted from it. Restart the T2 to use it.;on, off;178;off
w-ext;Set external folder in external media / storage as watch folder;Uses a folder on an external drive. Path chooses the folder. Restart the T2 to use it.;on, off;178;off
#General > Misc.;179
i-lang;Language;The language of the T2. Restart the T2 to use it.;;179;English
i-df;DF mode;Shows timecode as drop frame (DF) or non-drop frame (NDF).;DF, NDF;179;DF
i-scr;Playlist auto scroll;Scrolls the event list along while a playlist plays.;ON, OFF;179;ON
i-tpl;Playlist event template;Start and end effects that every new event gets.;;179,181
i-dt;Date and Time;Sets the date and time.;;180,183
i-kb;Keep the connections on the browse tab;Remembers the connected media at the next start.;on, off;180;off
i-kc;Keep the contents mounted on P1/P2;Loads the same clips in P1 and P2 at the next start. You can also keep the position, or start playing by itself.;on, off;180;on
#R1 > Input Settings;184
a-vin;Video input type;The connector that R1 records from.;;184;SDI
a-vfm;Input format;The format of the picture that comes in.;;184;1920x1080 59.94i
a-asp;Aspect (R1);The aspect ratio, for SD.;;184;16:9
a-ped;Pedestal (R1);The black level for NTSC. Japan uses 0, North America 7.5.;0, 7.5;184;0
a-wht;Correct white peak;Turns the white peak correction on.;on, off;184;on
a-ain;Audio input type;The input for the sound.;Analog, Digital, SDI-Embedded;184;SDI-Embedded
a-ft;File type;The kind of file that R1 records.;Grass Valley HQ (AVI), XDCAM HD422 (MXF), XDCAM HD (MXF), XDCAM IMX (MXF), XDCAM DV (MXF);185;Grass Valley HQ (AVI)
a-hq;HQ 150Mbps MAX;Keeps Grass Valley HQ at 150 Mbps or less.;on, off;185;on
a-af;Audio format;An audio format that fits the file type.;;185
a-gop;ClosedGOP (R1);For MXF. Makes bigger files that editing software can edit again. The manual advises to leave it off.;on, off;185
a-grow;Allow to edit growing MXF File;For MXF. You can edit or send the file by FTP while it records. The manual advises to leave it off.;on, off;185
#R1 > Timecode & Remote;186
k-sel;Select Timecode;Where the timecode comes from.;TC(LTC), SDI(VITC);186;TC(LTC)
k-rec;Record Timecode;The timecode that goes into the recording.;External, Internal - System time, Internal - Specified start TC;186;Internal - Specified start TC
k-anc;Record ancillary data;Saves the extra data in the SDI signal (VANC), for XDCAM HD and HD422 files.;ON, OFF;186;OFF
k-vtr;Remote Protocol (VTR Mode);How the T2 controls a tape recorder.;AMP, BVW;186;BVW
k-amp;AMP Connection;The IP address and channel of the tape recorder. Only with AMP.;;186
k-rem;Remote Protocol (Remote Mode);How another controller works the R1 channel. You can also keep the T2 itself working in remote mode.;AMP, BVW;187
#R1 > Capture;187
u-dst;Destination settings;Where clips are saved and how they are named.;;187,188,189
u-sig;Split the clip when the input signal has discontinued;Starts a new clip when the picture was lost.;on, off;188;off
u-tc;Split clip when time code has discontinued;Splits the clip when the timecode jumps.;on, off;188;off
u-aut;Automatically export a clip being recorded;Copies the recording by itself to the folder in Export path.;on, off;188;off
#P1 or P2 > Video;189
o-fmt;Output format;The format that comes out of the channel.;;189;1920x1080 23.98p
o-dvi;DVI option;The resolution for DVI or RGB.;;189;SXGA(1280x1024)
o-cap;Output capability;The outputs that work with this format are green.;;190
o-asp;Aspect;The aspect ratio, for SD.;4:3, 16:9;190;16:9
o-cmp;Component type;The analog signal on the DVI-I connector.;;190;YPbPr
o-ped;Pedestal;The black level for NTSC. Japan uses 0, North America 7.5.;0, 7.5;190;0
o-stl;Still image;The picture when you pause. Field is a steady picture. Frame shows both fields, and shakes.;Field, Frame;190;Field
o-arc;Aspect Ratio Conversion;For a clip with another shape. Bars adds black bars, Crop cuts the edges off.;Bars, Crop;190;Bars
o-ap;Auto Play;Plays a clip as soon as you load it.;on, off;190;on
o-rec;Automatically mount a clip being recorded;Loads what R1 records in this channel as soon as it can play.;on, off;191
o-sub;Automatically mount a subclip in the playlist;Adds a subclip you make in R1 to the playlist in this channel.;on, off;191
#P1 or P2 > Monitor & Remote;191
m-ch;Monitor out channel;The channel on the monitor output. P1 is fixed. For P2 you can choose.;R1, P1, P2;192;P1
m-osd;OSD;Shows text on the monitor output.;ON, OFF;192;OFF
m-cur;Show Cur timecode;Adds the current timecode to the text.;on, off;192;on
m-rmt;Show Remain timecode;Adds the time that is left to the text.;on, off;192;off
m-pl;Playlist Remain TC;The time that is left of the event, or of the whole playlist.;Event, Total;192;Event
m-pro;Remote protocol;How another controller works this channel.;AMP, BVW;192;BVW
m-loc;Enable local operations while being remote controlled;Keeps the T2 itself working in remote mode.;on, off;192;off
m-roll;Preroll and Postroll;Starts a bit before the In point, and goes on a bit after the Out point.;;192
#P1 or P2 > ProcAmp;193
q-vg;Video gain;The brightness gain (Y) of composite and SD component.;;194;128
q-cg;Chroma gain;The color gain of composite and SD component.;;194;128
q-cp;Chroma phase;The hue of composite.;;194;128
q-bl;Black level;The black level of composite and SD component.;;194;0
q-vl;Video output level;Fine adjustment of the level of composite and component.;;194;0
q-def;Restore default;Puts the settings of this tab back.;;194
#Transfer > Common;195
x-pau;Pause file transfers while recording or playing out;Stops copying and converting while you record or play. The manual advises to leave this on.;on, off;195;on
x-fld;Field order when importing;The field order for WMV and QuickTime H.264 files. Auto finds it by itself.;;195;Auto
x-siz;Size;The size for clips that the T2 does not support.;;196;1920x1080
x-scl;Scaling (clips);Fits the picture: with bars, cut off, or stretched.;Bars, Crop, Stretch;196;Bars
x-ifm;Format (images);The format for still images and numbered images.;;197;1920x1080 59.94i
x-ias;Aspect (images);The aspect ratio, for SD.;4:3, 16:9;197;16:9
x-isc;Scaling (images);Fits the picture: with bars, cut off, or stretched.;Bars, Crop, Stretch;197;Bars
x-idu;Duration (still image);How long a still image plays, in seconds.;;197;5
#Transfer > AVCHD, MXF, XDCAM, P2, GF, Playlist;198
y-avc;AVCHD: File format after import;Keeps the file as it is, or converts it to Grass Valley HQ AVI.;Native, HQ;198;HQ
y-mxf;MXF: File format after import;Keeps the file as it is, or converts it to Grass Valley HQ AVI.;Native, AVI(HQ);201;AVI(HQ)
y-xd;XDCAM: File format after import;Keeps the file as it is, or converts it to Grass Valley HQ AVI.;Native, HQ;202;HQ
y-xe;XDCAM EX: File format after import;Keeps the file as it is, or converts it to Grass Valley HQ AVI.;Native, HQ;202;HQ
y-p2;P2: File format after import;P2 MXF keeps the file as it is. MXF (OP-1a) and HQ convert it.;P2 MXF (OP-Atom), MXF (OP-1a), HQ;203;HQ
y-gf;GF: File format after import;GF MXF keeps the file as it is. HQ converts it.;GF MXF (OP-Atom), HQ;204;HQ
y-pl;Playlist: File format after export;The kind of file you get when you export a playlist.;MXF(XDCAM), HQ;205;HQ
#Transfer > AVI;199
z-ex;Execute transcoding when exporting AVI file;Converts to the format below when you export.;on, off;199;off
z-ft;File type (AVI export);The kind of file.;;199;MXF(XDCAM HD422)
z-fm;Format (AVI export);The format of the file.;;199;1920x1080 59.94i
z-q;Quality/Speed;The quality.;;199;Normal
z-sc;Scaling (AVI export);Fits the picture: with bars, cut off, or stretched.;Bars, Crop, Stretch;199,200;Bars
z-au;Audio format (AVI export);The audio format.;;200;24bit8ch
z-gop;ClosedGOP (AVI export);Makes bigger files that editing software can edit again. The manual advises to leave it off.;on, off;200;off
#GPI > Input;206
e-pin;GPI-Input;The input pin that you set. Previous and Next choose another pin.;1, 2, 3, 4, 5, 6;206;1
e-ch;Channel (GPI);The channel that the input works on.;R1, P1, P2;206
e-act;Action;What happens when the input comes on.;Stop, Play, Record, Rewind, FastFwd, CueStart, CueEnd, Eject, Preview, CueNextEvent, CuePrevEvent, VARPlayback, VARPlay+0.1, VARPlay-0.1, VARPlay+0.01, VARPlay-0.01, Keyboard Shortcut;206,207;Stop
e-hl;Active (input);The level that counts as on.;High, Low;206;High
#GPI > Output;208
h-pin;GPI-Output;The output pin that you set. Previous and Next choose another pin.;1, 2, 3, 4, 5, 6;208;1
h-nm;Name (GPI output);A name for this output.;;208
h-hl;Active (output);The level that counts as on.;High, Low;208;High
h-md;Mode;Trigger follows an event in the playlist of P1. Tally is on while that channel records or plays.;Trigger, Tally-R1, Tally-P1, Tally-P2;208;Trigger
#Miscellaneous;209
j-sh;Shuttle speed;The highest speed of the shuttle, in times normal speed.;16, 32;101,209;16
j-var;VAR setting;The speed for the GPI action VARPlayback.;;209;1/8
j-er;EraseID;What the AMP command Erase ID does: move to the recycle bin, or delete for good.;Recycle, Delete;210;Recycle
j-dly;Remote (GPI/RS422) Start/Stop Delay;Adds a delay, so that several T2s start together.;No (Minimum), Yes (Sync Multiple T2s), Custom;211;Yes (Sync Multiple T2s)
`;
const T2S={},T2TABS=[];
for(const l of T2TXT.trim().split('\n')){if(l[0]=='#'){const [n,p]=l.slice(1).split(';');T2TABS.push({n,p:+p,items:[]});continue}
 const [id,n,what,o,p,d]=l.split(';'),x={id,n,what,opts:o?o.split(', '):null,p:p.split(',').map(Number),d};T2S[id]=x;
 T2TABS[T2TABS.length-1].items.push({n,what,...(o?{opts:o}:{}),p:x.p,go:id})}
