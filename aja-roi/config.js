/* AJA ROI units: settings of the Mini-Config window per unit, from the ROI series manual v1.10. Read by the guide and by the working copy.
   Field: k key, n name, o choices, d start value, t kind (chk tick box, num number, rad round buttons, btn button), w what it does, x what the choices do, p page. */
{
const CH=['Ch 1-2','Ch 3-4','Ch 5-6','Ch 7-8'];
window.ROI={hdmi:{t:'ROI-HDMI',v:'HDMI',ver:'1.7',sn:'K0652704',asm:'106399-R0'},dp:{t:'ROI-DP',v:'DP',ver:'1.10',sn:'K0277259'},dvi:{t:'ROI-DVI',v:'DVI',ver:''},sdi:{t:'ROI-SDI',v:'SDI',ver:'1.4',sn:'K0652704'}};
window.ROI_FMT={'525i 29.97':[720,486,29.97,1],'625i 25':[720,576,25,1],'720p 50':[1280,720,50],'720p 59.94':[1280,720,59.94],'720p 60':[1280,720,60],'1080i 25':[1920,1080,25,1],'1080i 29.97':[1920,1080,29.97,1],'1080i 30':[1920,1080,30,1],'1080p 23.98':[1920,1080,23.98],'1080p 24':[1920,1080,24],'1080p 25':[1920,1080,25],'1080p 29.97':[1920,1080,29.97],'1080p 30':[1920,1080,30],'1080p 50 3G':[1920,1080,50],'1080p 59.94 3G':[1920,1080,59.94],'1080p 60 3G':[1920,1080,60]};
// signals to practise with: name, width, height, rate, interlaced, too fast
window.ROI_SIG={
 pc:{n:'Computer, 1920 x 1080, 59.94 Hz',w:1920,h:1080,r:59.94},ux:{n:'Computer, 1920 x 1200, 59.94 Hz',w:1920,h:1200,r:59.94},vga:{n:'Computer, 640 x 480, 60 Hz',w:640,h:480,r:60},
 i:{n:'Video, 1080i 59.94',w:1920,h:1080,r:59.94,i:1,s:1},p7:{n:'Video, 720p 50',w:1280,h:720,r:50,s:1},p1:{n:'Video, 1080p 59.94',w:1920,h:1080,r:59.94,s:1},
 uhd:{n:'Computer, 3840 x 2160, 30 Hz (too fast for the ROI)',w:3840,h:2160,r:30,fast:1},none:{n:'No signal',s:1}};
window.ROI_REF={none:'No reference','59':'Reference 1080i 59.94','50':'Reference 625i 25'};
window.ROI_TABS=id=>{const S=id=='sdi',DP=id=='dp',V=DP?'DP':'HDMI',VN=DP?'DisplayPort':'HDMI';return [
{t:'Input',p:21,w:'Choose which part of the picture is used, the region of interest. These settings are grey when no signal comes in.',f:[
 {k:'sel',n:'ROI Selection',o:['Auto','Variable','Fixed Aspect','Fixed Size'],d:'Auto',w:'Chooses how you pick the part of the picture.',x:{Auto:'Uses the whole picture and makes it as large as possible in the output. Choosing Auto here also sets ROI Out Scaling to Auto.',Variable:'Pick any part you like, with the numbers, by dragging, or with the Monitor Matrix.','Fixed Aspect':'You can change the size and place, but the shape stays the same.','Fixed Size':'You can move the part, but its size stays the same.'},p:[21,22]},
 {k:'asp',n:'ROI Fixed Aspect',o:['4:3','16:9','3:4','9:16'],d:'16:9',w:'The shape that is kept with Fixed Aspect.',x:{'4:3':'The shape of SD pictures.','16:9':'The shape of HD pictures.','3:4':'For a monitor on its side.','9:16':'For a monitor on its side.'},p:22},
 {k:'siz',n:'ROI Fixed Size',o:['DV','NTSC','PAL','720HD','1080HD','SDI Out'],d:'720HD',w:'The size that is kept with Fixed Size: standard video sizes.',x:{'SDI Out':'Gives the part the same shape as the SDI output format.'},p:22},
 ...(S?[]:[{k:'rgb',n:'RGB Range',o:['Full','SMPTE'],d:'Full',w:'The range of RGB colours that comes in.',x:{Full:'0 to 1023.',SMPTE:'Typically 64 to 940.'},p:22}]),
 {k:'xywh',n:'X, Y, W, H',t:'num',w:'Place (X, Y) and size (W, H) of the part, in pixels. You can also drag the green box, or use the arrow keys for one pixel at a time.',r:'Whole pixels, inside the picture that comes in',p:[21,23]},
 ...(S?[]:[{k:'pick',n:'Screen Picker...',t:'btn',w:'Shows the box over the whole screen of the monitor on the pass-through output. Drag it and press Enter. Works with Variable, and only when the picture comes from the same computer that runs Mini-Config.',p:[22,23,24]}]),
 {k:'full',n:'Full Screen',t:'btn',w:'Makes the part as large as the whole picture that comes in.',p:22},
 {k:'cen',n:'Center',t:'btn',w:'Puts the part exactly in the middle.',p:22},
 {k:'abp',n:'Auto Bypass Mode',t:'chk',d:1,w:'What happens when another kind of signal comes in than the one you set up.',x:{1:'The ROI drops your cut-out, rotation and flips, and takes them up again when the first signal returns.',0:'The ROI also uses your settings for the new signal, and changes the cut-out if needed.'},p:[22,23]}]},
...(S?[]:[{t:'EDID',p:[24,25],w:'What the ROI tells the source about itself, so that the source knows which picture to send.'+(DP?'':' Only used when no monitor is connected to the output.'),f:[
 {k:'pvf',n:'Preferred Video Format',o:['Auto','1280x720p50','1280x720p60','1920x1080i25','1920x1080i30','1920x1080p50','1920x1080p60'],d:'Auto',w:'The picture that the ROI asks for.',p:25},
 {k:'ycc',n:'YCbCr Support',o:['Yes','No'],d:'Yes',w:'Tells the source if it may send YCbCr colours. RGB is always allowed.',p:25},
 {k:'mac',n:'Max Audio Channels',o:['2 Channels','8 Channels'],d:'2 Channels',w:'How many sound channels the source may send.',p:25}]}]),
{t:'Output',p:26,w:'How the chosen part is placed in the output picture, and the format of the SDI output.',f:[
 {k:'scl',n:'ROI Out Scaling',o:['Auto','Fixed Aspect - Matte','Full Screen','None - Crop/Matte','Variable'],d:'Auto',w:'How the part fills the output picture.',x:{Auto:'As large as possible in the shape of the input format. Choosing Auto here also sets ROI Selection to Auto.','Fixed Aspect - Matte':'As large as possible with its own shape. Empty space gets the matte colour.','Full Screen':'Fills the whole picture. The shape can change, and there is no matte.','None - Crop/Matte':'No scaling. The part sits in the middle.',Variable:'Choose the place and size yourself.'},p:26},
 {k:'fmt',n:'SDI Out Format',o:Object.keys(ROI_FMT),d:'1080i 29.97',w:'The format of the SDI output'+(S?' and the HDMI output':'')+'.',p:27},
 {k:'mat',n:'Matte...',t:'btn',w:'The colour of the empty space around the picture.',p:27},
 {k:'oxywh',n:'X, Y, W, H',t:'num',w:'Place and size of the picture in the output, with Variable.',r:'Whole pixels, inside the output picture',p:26},
 {k:'ocen',n:'Center',t:'btn',w:'Puts the picture in the middle of the output.',p:27},
 {k:'rot',n:'Rotation',o:['0°','90°','180°','270°'],d:'0°',w:'Turns the picture clockwise. This always adds one frame of delay.',p:28},
 {k:'ref',n:'Raster Edge Filtering',t:'chk',d:1,w:'Softens the left and right edge of the whole output picture.',x:{0:'Useful with four ROIs on one 4K monitor matrix: it takes away the vertical line.'},p:27},
 {k:'flk',n:'Flicker Filtering',t:'chk',d:0,w:'Calms thin horizontal lines that flicker.',x:{1:'Helps with interlaced outputs, and when a detailed picture is made much smaller.'},p:27},
 {k:'ied',n:'ROI Edge Filtering',t:'chk',d:1,w:'Softens the left and right edge of the part itself.',p:28},
 {k:'fd',n:'Frame Delay',t:'chk',d:0,w:'Adds one frame of delay. It goes on by itself with a rotation or a flip.',x:{1:'Useful for a second ROI, so that it stays in time with one that rotates or flips.'},p:28},
 {k:'hf',n:'Horizontal Flip',t:'chk',d:0,w:'Mirrors the picture from left to right.',p:28},
 {k:'vf',n:'Vertical Flip',t:'chk',d:0,w:'Turns the picture upside down as in a mirror, from top to bottom.',p:28}]},
{t:'Output 2',p:30,w:'What the output does when the signal is lost.',f:[
 {k:'loi',n:'Loss of Input',o:['Black','Freeze','Mute'],d:'Black',w:'What the output shows when the signal is lost.',x:{Black:'The output goes black.',Freeze:'The output keeps the last good picture.',Mute:'The output stops, after the time in Mute Delay. Until then it is black.'},p:30},
 {k:'mdl',n:'Mute Delay',t:'num',w:'How long the output is black before it stops, with Mute.',r:'0 to 15 seconds',p:30}]},
...(S?[{t:'HDMI',p:31,w:'Settings of the HDMI output.',f:[
 {k:'hdv',n:'HDMI/DVI',o:['Auto','HDMI','DVI'],d:'Auto',w:'The kind of signal on the HDMI output.',x:{Auto:'Follows what the connected device can do.',DVI:'No sound goes along.'},p:31},
 {k:'hrg',n:'RGB Range',o:['Auto','SMPTE','Full'],d:'Auto',w:'The range of RGB colours on the HDMI output.',p:31},
 {k:'hbd',n:'Bit Depth',o:['Auto','8-bit','10-bit'],d:'Auto',w:'The number of bits per colour.',x:{Auto:'Follows the input and the connected device.'},p:31},
 {k:'hcs',n:'Color Space',o:['Auto','4:2:2 YCbCr','4:4:4 RGB','4:4:4 YCbCr'],d:'Auto',w:'The colour format of the HDMI output.',x:{Auto:'Follows the input and the connected device.'},p:31}]}]:[]),
{t:S?'Matrix':'Monitor Matrix',p:32,w:'Works out which part of the picture belongs on this monitor, when several monitors together show one picture. Every monitor needs its own ROI.',f:[
 {k:'mr',n:'Rows',t:'num',w:'How many monitors stand above each other.',r:'1 to 20',p:32},
 {k:'mc',n:'Columns',t:'num',w:'How many monitors stand next to each other.',r:'1 to 20',p:32},
 {k:'mb',n:'Bezel Width',o:['0','(other)'],d:'0',w:'The width of the edge around the monitor. The ROI uses it in the calculation.',x:{'(other)':'The manual does not say how the edge is counted, so this copy cannot show the numbers.'},p:32},
 {k:'mcell',n:'Picture of the matrix',t:'btn',w:'Tap the monitor that this ROI feeds. It turns yellow, and green after Apply.',p:32},
 {k:'map',n:'Apply',t:'btn',w:'Copies the numbers to the Input tab.',p:33}]},
{t:'Genlock',p:DP?34:33,w:'What the output is timed to.',f:[
 ...(DP?[{k:'eft',n:'EDID Flow Through',o:['ROI-DP','ROI/Monitor'],d:'ROI/Monitor',w:'Which data the computer sees: that of the ROI or that of the monitor behind it.',x:{'ROI-DP':'The computer only sees the ROI. This helps when a 4K monitor makes the computer send a picture that is too fast.','ROI/Monitor':'The computer sees the monitor if one is connected, and else the ROI.'},p:34}]:[]),
 {k:'gen',n:'Genlock',o:DP?['Free-run','Ref In']:['Auto','Free-run','Ref In',S?'SDI':'HDMI'],d:DP?'Free-run':'Auto',w:'What the output is timed to.',x:{Auto:'Uses the reference if there is one, then the input, and else its own clock.','Free-run':'Uses its own clock.','Ref In':'Uses the REF IN connector.',HDMI:'Uses the picture that comes in, if its size and rate fit.',SDI:'Uses the SDI signal that comes in, if its rate fits.'},p:DP?34:33},
 {k:'hd',n:'H-Delay',t:'num',w:'Moves the output in time, in pixels. Only when the output format fits the reference.',r:'Pixels. The manual gives no range',p:[33,34]},
 {k:'vd',n:'V-Delay',t:'num',w:'Moves the output in time, in lines. Only when the output format fits the reference.',r:'Lines. The manual gives no range',p:[33,34]}]},
{t:'Audio',p:S?38:DP?36:35,w:S?'Which sound goes to the analog and HDMI outputs.':'Which sound goes along with the SDI output.',f:S?[
 {k:'aom',n:'Analog Output Map',o:CH,d:'Ch 1-2',w:'Which two channels go to the red and white audio outputs.',p:38},
 {k:'hom',n:'HDMI Output Map',o:['Ch 1-8',...CH],d:'Ch 1-8',w:'Which channels go to the HDMI output.',p:38},
 {k:'am',n:'Analog Mute',t:'chk',d:0,w:'Turns off the sound on the analog outputs.',p:38},{k:'hm',n:'HDMI Mute',t:'chk',d:0,w:'Turns off the sound on the HDMI output.',p:38},{k:'sm',n:'SDI Mute',t:'chk',d:0,w:'Turns off the sound on the processed SDI output.',p:38}]:[
 {k:'ais',n:DP?'Embed into SDI':'Input Select',o:[V,'Analog','Analog + '+V,'None'],d:V,w:'Which sound goes into the SDI output.',x:{[V]:`The sound of the ${VN} input, up to 8 channels.`,Analog:'Only the sound of the AUDIO IN connector.',['Analog + '+V]:`The sound of the ${VN} input, with one pair replaced by the AUDIO IN connector.`,None:'No sound.'},p:DP?36:35},
 ...(DP?[{k:'aid',n:'Embed into DP',o:['None','DP','Analog','Analog + DP'],d:'None',w:'Which sound goes into the DisplayPort output.',x:{None:'No sound.',DP:'The sound of the DisplayPort input, up to 8 channels.',Analog:'AUDIO IN on channels 1 and 2. Channels 3 to 8 are silent.','Analog + DP':'The sound of the DisplayPort input, with channels 1 and 2 replaced by AUDIO IN.'},p:36}]:[]),
 {k:'acv',n:V+' Conversion',t:'rad',o:['Convert Rate','Pass Through'],d:'Convert Rate',w:'Changes incoming sound of 32 to 96 kHz to 48 kHz, the rate that SDI uses.',x:{'Pass Through':'The sound is not changed.'},p:DP?37:35},
 {k:'aom',n:'Analog Out Map',o:CH,d:'Ch 1-2',w:'Which two SDI channels carry the sound of AUDIO IN.',p:DP?37:36}]},
{t:'Update',p:[39,40],w:'Shows the software in the unit and puts in the newer version.',f:[{k:'upd',n:'Update',t:'btn',w:'Puts the Desired version into the unit. Installed is the version that is in it now.',p:[39,40]}]},
{t:'Info',p:40,w:'Name, type and serial number of the unit.',f:[{k:'nam',n:'Name',t:'num',w:'Give the unit a name. Useful when more units are connected.',r:'Your own text',p:40},{k:'ser',n:'Serial Number',t:'num',w:'AJA support may ask for it.',r:'Set by the factory',p:40}]}]};
const opts=f=>f.t=='chk'?`On or off${f.d==null?'':`. Starts ${f.d?'on':'off'}`}`:f.o?f.o.join(', ')+(f.k=='fmt'?'':`. Starts at ${f.d}`):f.r||'A button';
window.ROI_MENUS=id=>[...ROI_TABS(id).map(t=>({id:id+t.t.replace(/\W/g,''),n:t.t,m:[id],p:t.p,what:t.w,items:t.f.map(f=>({n:f.n,go:t.t+'/'+f.k,p:f.p,what:f.w,opts:opts(f)}))})),
 {id:id+'win',n:'Window and File menu',m:[id],p:[19,20],what:'AJA Mini-Config is a free program for Windows and Mac. Connect the unit with the USB cable. Every change is used and saved at once.',items:[
 {n:'Picture of the unit',go:'win/pic',p:[19,20],what:'Shows what is connected. Blue is chosen by the unit, black is chosen by you, red means no signal or a setting that cannot work.',opts:'Only shows'},
 {n:'Save Preset As...',go:'win/save',p:19,what:'Saves all settings in a file on the computer.',opts:'A button in the File menu'},{n:'Open Preset...',go:'win/open',p:19,what:'Loads the settings from a file.',opts:'A button in the File menu'},
 {n:'Revert to Factory Settings',go:'win/fac',p:19,what:'Sets everything back to the factory values.',opts:'A button in the File menu'}]}];
}
