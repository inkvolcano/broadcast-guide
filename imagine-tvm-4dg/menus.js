/* Menus of the TVM-4DG: tables 3-5, 3-6, 3-8, 3-13, 3-15 and 4-1 to 4-11 of the handbook. p = PDF page (printed page + 17).
   k = key in the state, o = options, r = range, m = screen of its own, act = command, t = text field, d = what it does. */
const TM=(()=>{
const F=['AUTODETECT','1080i/60','1080i/59.94','1080i/50','1080p/30','1080p/29.97','1080p/25','1080p/24','1080p/23.98','1080p/30sF','1080p/29.97sF','1080p/25sF','1080p/24sF','1080p/23.98sF','720p/60','720p/59.94','720p/50','720p/30','720p/29.97','720p/24','720p/23.98','625/50','525/59.94'];
const P7=['NORMAL','1','2','3','4','5','6','INFINITE'],AT=['LOW','2','3','4','5','6','MAX'],BR=['Min','2','3','4','5','6','7','8','9','Max'];
const inten=(k,w,p)=>({n:w.toUpperCase()+' INTENSITY',k,r:[25,200],u:'%',p,d:`Makes the ${w.toLowerCase()} brighter or darker. 100% is normal.`}),contr=(k,w,p)=>({n:w.toUpperCase()+' CONTRAST',k,r:[25,200],u:'%',p,d:`Sets the difference between the lightest and the darkest parts of the ${w.toLowerCase()}. 100% is normal.`}),pers=(k,p)=>({n:'PERSISTENCE',k,o:P7,p,d:'Sets how long a point stays on the display.'}),att=(k,p)=>({n:'ATTACK',k,o:AT,p,d:'Sets how bright a point is when it first appears.'});
const M={
wfm:{n:'Waveform pane menu',open:'Hold WFM',p:[39,40],items:S=>[
 {n:'COMPONENT FILTER',k:'cf',o:['FLT','LP','BOW'],on:['FLT (FLAT)','LP (LOW PASS)','BOW (BOWTIE)'],p:40,d:'FLT does not filter. LP is a low pass filter. BOW checks the timing between the components and needs a bowtie test signal.'},
 {n:'COMPOSITE FILTER',k:'xf',o:['FLT','LP','F/LP'],on:['FLT (FLAT)','LP (LOW PASS)','F/LP (parade of both)'],p:41,d:'Only works when the waveform is shown as composite. F/LP shows the flat and the filtered signal side by side.'},
 {n:'PARADE/OVERLAY',k:'po',o:['PARADE','OVERLAY'],p:40,d:'PARADE puts the components side by side. OVERLAY puts them on top of each other.'},
 {n:S=='SD'?'SD FORMAT':'HD FORMAT',k:S=='SD'?'fmtSD':'fmtHD',o:['COMPOSITE','YCBCR','RGB','YRGB'],p:41,d:'Chooses how the signal is shown: as components, as RGB, as Y with RGB, or converted to composite.'},
 {n:'BLANKING',k:'bl',o:['BLANK ALL','SHOW SAV/EAV','SHOW ALL'],p:41,d:'BLANK ALL only shows the active video. SHOW SAV/EAV adds the headers. SHOW ALL also adds the ancillary data.'},
 {n:'CENTER WAVEFORM',act:'cwfm',p:41,d:'Puts the waveform back in the middle after you moved it with the knobs.'},
 {n:'WAVEFORM SETUP',go:'ws',p:41,d:'Opens the waveform part of the Setup menu.'}]},
vec:{n:'Vector pane menu',open:'Hold VEC on the vector display',p:45,items:S=>[
 {n:S=='SD'?'SD STANDARD':'HD STANDARD',k:S=='SD'?'stdSD':'stdHD',o:S=='SD'?['75%','100%']:['75%','100%','75%+100%'],p:45,d:'Places the boxes for color bars of 75% or 100%. The choice with both sets of boxes is for HD only.'},
 {n:'POSITION',note:'USE H POS and V POS knob',p:45,d:'Move the vector with the up/down and left/right knobs.'},
 {n:'CENTER VECTOR',act:'cvec',p:45,d:'Puts the vector back in the middle.'},
 {n:'SETUP',go:'vs',p:46,d:'Opens the vector part of the Setup menu.'}]},
gam:{n:'Gamut pane menu',open:'Hold VEC on the gamut display',p:51,items:()=>[
 {n:'COLOR SPACE',k:'cs',o:['RGB','CMPST'],p:51,d:'RGB checks the limits for RGB. CMPST checks the limits for composite video.'},
 {n:'GAMUT SETUP',go:'gs',p:51,d:'Opens the gamut part of the Setup menu.'}]},
time:{n:'Timing pane menu',open:'Hold TIME on the timing display',p:54,items:()=>[
 {n:'TIMING MODE',sub:[
  {n:'FACTORY',act:'tf',p:54,d:'Uses the reference point from the factory. The offset is not shown on the screen.'},
  {n:'OFFSET',act:'to',p:54,d:'Shows the offset field. The offset only counts after SET ZERO REF.'},
  {n:'SET ZERO REF',act:'tz',p:54,d:'Makes the timing you see now the new zero point.'},
  {n:'CLEAR ZERO REF',act:'tc',p:54,d:'Clears your own zero point. The offset field stays on the screen.'}],p:54,d:'Chooses the zero point of the timing display.'}]},
setup:{n:'Setup menu',open:'Press SETUP',p:[56,57],items:()=>[
 {id:'vf',n:'VIDEO FORMAT',p:61,d:'Tells the unit which video format each input has.',sub:[
  {n:'VIDEO A CONFIGURE',k:'va',o:F,p:[57,61],d:'Format of input A. AUTODETECT finds the format by itself. The format also sets the units and limits on the display.'},
  {n:'VIDEO B CONFIGURE',k:'vb',o:F,p:[58,61],d:'Format of input B. AUTODETECT finds the format by itself.'}]},
 {id:'ws',n:'WAVEFORM SETUP',p:61,d:'Look and units of the waveform.',sub:[
  {n:'DIGITAL WAVEFORM GRATICULE',k:'dg',o:['PERCENT','VOLTS'],p:61,d:'Chooses the unit of the waveform scale.'},
  {n:'NTSC PEDESTAL',k:'ped',o:['OFF','ON (7.5 IRE)'],p:61,d:'For 525/60 as composite. Choose OFF for a signal with a pedestal of 0 IRE.'},
  inten('wi','Waveform',61),contr('wc','Waveform',61),pers('wp',61),att('wa',61)]},
 {id:'vs',n:'VECTOR SETUP',p:61,d:'Look of the vector display.',sub:[
  {n:'SD I/Q LINES',k:'iq',o:['OFF','ON'],p:62,d:'Shows the I and Q lines on the vector display for SD.'},
  inten('vi','Vector',62),contr('vc','Vector',62),pers('vp',62),att('vat',62)]},
 {id:'gs',n:'GAMUT SETUP',p:62,d:'Look of the gamut display.',sub:[
  inten('gi','Gamut',62),contr('gc','Gamut',62),pers('gp',62),
  {n:'COLOR PLOT',k:'cp',o:['SINGLE COLOR','RGB'],p:62,d:'RGB draws red, green and blue in their own color, so you see which one goes over the limit.'}]},
 {id:'ds',n:'DISPLAY SETUP',p:63,d:'Colors, screen saver and backlight.',sub:[
  {n:'DISPLAY COLORS',m:'col',p:[59,60,63],d:'A table to choose the color of input A, input B, the scales and the background. Black squares cannot be chosen.'},
  {n:'GRATICULE INTENSITY',k:'gr',r:[25,200],u:'%',p:63,d:'Makes the scales on the display brighter or darker. 100% is normal.'},
  {n:'SCREEN SAVER',k:'ss',o:['OFF',...Array.from({length:60},(_,i)=>`${i+1} MIN`)],p:63,d:'Makes the screen black when nobody has touched a control for this long.'},
  {n:'BACKLIGHT CONTROL',k:'bk',r:[1,100],u:'%',p:64,d:'Brightness of the light behind the display.'}]},
 {id:'cs',n:'COMMUNICATIONS',p:64,d:'Network, unit number and GPI contacts.',sub:[
  {n:'IP CONFIGURATION',p:[27,28,64,65],d:'Network settings, used for software updates with VFlash.',sub:[
   {n:'DHCP',k:'dhcp',o:['OFF','ON'],p:[27,65],d:'ON lets the network give the unit its addresses each time it starts.'},
   {n:'IP Address',k:'ip',t:1,p:[64,69],d:'Fixed address. It must be different from every other device on the network.'},
   {n:'Subnet mask',k:'sm',t:1,p:[64,69],d:'Must be the same as the subnet mask of your network.'},
   {n:'Gateway',k:'gw',t:1,p:[64,69],d:'Only needed to reach another network.'}]},
  {n:'UNIT ID',k:'id',r:[1,99],u:'',p:65,d:'Number of this unit for updates with VFlash. Give each unit its own number.'},
  {n:'GPI INPUT',m:'gpi',p:[60,65],d:'A table to choose what each of the four contacts does: an input or a display.'}]},
 {id:'sys',n:'SYSTEM',p:65,d:'Clock and light of the buttons.',sub:[
  {n:'SET TIME',m:'time',p:[65,66],d:'Sets the date and the time.'},
  {n:'CONTROL ILLUMINATION',p:66,d:'Light of the buttons on the front panel.',sub:[
   {n:'CONTRAST',k:'con',o:BR,p:66,d:'Brightness of the buttons when they are lit high.'},
   {n:'BRIGHTNESS',k:'bri',o:BR,p:66,d:'Brightness of the buttons when they are lit low.'}]}]},
 {id:'ab',n:'ABOUT',m:'about',p:66,d:'Shows the model, the serial number and the software versions.'}]}};
return M})();
