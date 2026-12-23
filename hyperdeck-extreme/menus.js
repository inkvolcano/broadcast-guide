// Extreme touchscreen settings in our own words, with the page of the August 2025 manual. Tile types: see hyperdeck-shuttle/menus.js.
function xdash(k8){
 var XT='Line: -6 to +6 dB. Mic: -8 to +50 dB.',xlr=function(a){return [].concat.apply([],[
  [a,a+1].map(function(n){return {id:'xi'+n,n:'XLR '+n+' Input',t:'seg',w:2,o:['Mic','Line'],v:n%2?'Line':'Mic',p:34,what:'Mic boosts the weak signal of a microphone. Line is for other audio equipment. If the sound is far too loud, check that it is on Line.'}}),
  [a,a+1].map(function(n){return {id:'xl'+n,n:'XLR '+n+' Level',t:'sl',w:2,min:-6,max:6,mic:'aud.xi'+n,step:1,unit:'dB',v:0,meter:1,p:34,optsText:XT,what:'Input level of this XLR channel. Drag left for quieter, right for louder.'}}),
  [].concat.apply([],[a,a+1].map(function(n){return [{id:'xp'+n,n:'Pad XLR '+n+' -15dB',t:'tog',v:'Off',need:'aud.xi'+n+'=Mic',p:34,what:'Lowers the input a little, for noisy places or sudden loud sounds.'},{id:'xf'+n,n:'XLR '+n+' Phantom Power',t:'tog',v:'Off',need:'aud.xi'+n+'=Mic',p:34,what:'Sends power over the cable to microphones that need it.'}]}))])};
 return [
 {id:'rec',n:'Record',p:28,pages:[[
  {id:'input',n:'Input',t:'seg',w:4,o:k8?['SDI','4 x SDI','HDMI','Component','Composite']:['SDI','HDMI','Component','Composite'],v:'SDI',p:29,what:'Chooses the source. SDI covers standard definition up to '+(k8?'8K over four cables. 4 x SDI records the four SDI inputs as separate files at the same time (p.69).':'Ultra HD.')+' Component suits analog decks such as Betacam SP.'},
  {id:'codec',n:'Codec',t:'seg',w:4,o:['H.265','H.264','ProRes','DNxHR'],v:'H.265',p:29,what:'The compression for new recordings. H.264 works up to 1080p. DNxHR becomes DNxHD with an HD source. The recorder plays H.265 files that a HyperDeck Extreme made, but not H.265 from other equipment (p.30).'},
  {id:'q',n:'Codec Quality',t:'qual',w:4,v:'High',p:29,optsText:'H.265: High, Medium, Low. H.264: SDI, High, Medium, Low. ProRes: HQ, 422, LT. DNxHR: HQX, SQ, LB, as QuickTime or MXF.',what:'Higher quality makes bigger files. CFast cards can take '+(k8?'8K with H.265 and ':'')+'4K with ProRes HQ. The M.2 drive takes everything.'}],[
  {id:'trigger',n:'Trigger Record',t:'seg',w:4,o:['None','Video Start/Stop','Timecode Run'],v:'None',p:30,what:'Lets the camera start the recorder. Video Start/Stop follows the camera’s record button over SDI. Timecode Run records while valid timecode comes in.'},
  {id:'spill',n:'USB Spill',t:'tog',v:'On',p:31,what:'With several drives on a USB dock, recording continues from one drive to the next.'}]]},
 {id:'mon',n:'Monitor',p:31,out:1,pages:[[
  {id:'clean',n:'Clean Feed',t:'tog',v:'Off',out:1,p:31,what:'Removes all status text and overlays at once.'},
  {id:'lut',n:'Display 3D LUT',t:'tog',v:'Off',out:1,p:32,what:'Shows the picture through the active LUT. It needs an active LUT, chosen on the LUTs tab. The 3D LUT button on the front does the same for the screen.'},
  {id:'zebra',n:'Zebra',t:'tog',v:'Off',out:1,p:31,what:'Diagonal lines over areas brighter than the zebra level.'},
  {id:'focus',n:'Focus Assist',t:'tog',v:'Off',out:1,p:31,what:'Marks the sharpest edges in the picture.'},
  {id:'guide',n:'Frame Guides',t:'tog',v:'Off',out:1,p:32,what:'Shows the frame of a film, television or online format. You pick the format with the monitor overlay icon.'},
  {id:'grid',n:'Grid',t:'tog',v:'Off',out:1,p:32,what:'Shows thirds, a crosshair or a centre dot. You pick which one with the monitor overlay icon.'},
  {id:'false',n:'False Color',t:'tog',v:'Off',out:1,p:32,what:'Replaces the picture with colours that stand for exposure levels.'},
  {id:'scopes',n:'Scopes',t:'tog',v:'On',out:1,p:24,what:'Allows the video scopes. Switch it on if the scopes icon shows nothing.'}],[
  {id:'ftype',n:'Focus Assist Type',t:'seg',w:2,o:['Peaking','Colored Lines'],v:'Peaking',p:32,what:'Peaking highlights the areas with the most contrast. Colored Lines draws lines over everything in focus.'},
  {id:'fcol',n:'Focus Assist Color',t:'seg',w:2,o:['Red','Blue','White','Green'],v:'Red',p:33,what:'Colour of the focus lines when you use Colored Lines.'},
  {id:'ana',n:'Anamorphic De-squeeze',t:'arr',w:2,o:['None','1.5x'],v:'None',p:33,optsText:'The manual shows None and 1.5x, and does not list the rest.',what:'Shows a squeezed picture from an anamorphic lens or tape at the right width.'}]]},
 {id:'aud',n:'Audio',p:33,pages:[[
  {id:'chan',n:'Recorded Audio Channels',t:'arr',w:1.33,o:['PCM 2','PCM 4','PCM 8','PCM 16','PCM 32','PCM 64','AAC 2'].concat(k8?['4 x 2 AAC','4 x 16 PCM']:[]),v:'PCM 2',p:33,what:'How many channels are recorded, up to 64. AAC 2 works with H.264 and H.265 and suits direct uploads to YouTube.'+(k8?' With 4 x SDI you choose per input, for example 4 x 16 PCM (p.71).':'')},
  {id:'xto',n:'Record XLR Inputs To',t:'arr',w:1.33,o:['None','Chs 1 - 2','Chs 5 - 8'],v:'Chs 1 - 2',p:33,optsText:'None, or a group of recorded channels. The manual names channels 1 - 2 and 5 - 8, and does not list the rest.',what:'Which recorded channels take the sound of the XLR inputs.'},
  {id:'rto',n:'Record RCA Inputs To',t:'arr',w:1.33,o:['None'],v:'None',p:33,optsText:'None, or recorded channels that the manual does not list.',what:'Which recorded channels take the sound of the red and white RCA inputs.'},
  {id:'view',n:'Audio Meters',t:'meters',w:4,p:33,what:'Meters for 16 channels. With 32 or 64 channels the view grows to match.'}],
  xlr(1),xlr(3),
  [1,2,3,4].map(function(n){return {id:'xo'+n,n:'XLR '+n+' Output Level',t:'sl',w:2,min:-6,max:6,step:1,unit:'dB',v:0,meter:1,p:35,what:'Level of this analog XLR output.'}}),[
  {id:'mch',n:'Monitor Channels',t:'arr',w:2,o:['1 and 2'],v:'1 and 2',p:35,optsText:'Pairs of recorded channels. The manual shows only “1 and 2”.',what:'The second pair you see on the meters, and the pair you hear on the speaker and headphones.'},
  {id:'meter',n:'Audio Meters',t:'seg',w:4,o:['VU (-18dBFS)','VU (-20dBFS)','PPM (-18dBFS)','PPM (-20dBFS)'],v:'VU (-18dBFS)',p:36,what:'PPM holds peaks for a moment and falls slowly. VU averages short peaks. Both have a reference level of -18 or -20.'},
  {id:'hp',n:'Headphone Level',t:'sl',w:2,min:0,max:100,step:1,unit:'%',v:50,p:36,what:'Volume of the headphone socket on the front.'},
  {id:'spk',n:'Speaker Level',t:'sl',w:2,min:0,max:100,step:1,unit:'%',v:50,p:36,what:'Volume of the built-in speaker. It starts at 50%.'}]]},
 {id:'set',n:'Setup',p:36,pages:[[
  {id:'name',n:'HyperDeck Name',t:'edit',w:2,v:'HyperDeck Extreme HDR',p:36,what:'The name on the network. It also appears at the lower left of the SDI monitor output.'},
  {id:'lang',n:'Language',t:'list',w:2,o:['English','中文','日本語','한국어','Español','Deutsch','Français','Русский','Italiano','Português','Türkçe','Polski','Українська'],v:'English',p:37,what:'Language of the screen. There are 13. You are also asked for it at the first start.'},
  {id:'date',n:'Date and Time',t:'edit',w:2,num:1,v:'2024/08/16 - 14:32',p:37,what:'Set automatically from a time server (time.cloudflare.com unless you change it), or by hand. Automatic is recommended when you record to the network.'},
  {id:'sw',n:'Software',t:'ro',w:2,v:'8.5',p:38,what:'The installed software version. 8.5 is the one in the manual’s picture.'},
  {id:'cam',n:'Camera',t:'list',w:2,o:['A'],v:'A',p:38,optsText:'A camera letter. The manual shows only A.',what:'Writes a camera letter into the files, so DaVinci Resolve can sort the angles of a multi-camera recording.'},
  {id:'std',n:'Default Standard',t:'arr',w:2,o:['1080p30'],v:'1080p30',p:38,optsText:'The manual shows only 1080p30.',what:'A hint for when the recorder cannot tell which format you want. It never overrides a source or the only clips on a card.'}],[
  {id:'tcin',n:'Timecode Input',t:'seg',w:4,o:['Video Input','External XLR','Internal','Last Clip Regen','Preset'],v:'Video Input',p:39,what:'Where the recorded timecode comes from: inside the SDI or HDMI signal, the XLR timecode input, the built-in clock, one frame after the previous clip, or a start time you set.'},
  {id:'df',n:'Timecode Preference',t:'seg',w:4,o:['Default','Drop Frame','Non-Drop Frame'],v:'Default',p:39,what:'For 29.97 and 59.94 frames per second. Default follows the source, or uses drop frame without valid timecode.'},
  {id:'preset',n:'Timecode Preset',t:'edit',w:2,num:1,v:'00:00:00:00',need:'set.tcin=Preset',p:39,what:'The start timecode for new clips, used when Timecode Input is Preset.'},
  {id:'tcout',n:'Timecode Output',t:'seg',w:2,o:['Timeline','Clip'],v:'Timeline',p:39,what:'Timecode on the SDI outputs: one continuous count for the whole timeline, or each clip’s own.'}],[
  {id:'proto',n:'Network Protocol',t:'seg',w:2,o:['DHCP','Static IP'],v:'DHCP',p:40,what:'DHCP lets the network give an address. Static IP lets you type it.'},
  {id:'ip',n:'IP Address',t:'edit',w:2,num:1,v:'192.168.24.100',need:'set.proto=Static IP',p:40,what:'The network address. You can edit it when the protocol is Static IP.'},
  {id:'mask',n:'Subnet Mask',t:'edit',w:2,num:1,v:'255.255.255.0',need:'set.proto=Static IP',p:40,what:'Typed on the number pad, then Update.'},
  {id:'gw',n:'Gateway',t:'edit',w:2,num:1,v:'192.168.24.1',need:'set.proto=Static IP',p:40,what:'Typed on the number pad, then Update.'}],[
  {id:'ref',n:'Reference Source',t:'seg',w:3,o:['Auto','Input','External'],v:'Auto',p:41,what:'What the recorder locks to. Auto uses REF IN when a signal is there and otherwise the video input.'},
  {id:'rlines',n:'Reference Timing Lines',t:'step',w:2,nl:1,unit:' Lines',v:0,optsText:'The manual gives no range.',p:41,what:'Coarse timing shift against the reference, for example when archiving analog tape.'},
  {id:'rpix',n:'Reference Timing Pixels',t:'step',w:2,unit:' Pixels',v:0,optsText:'The manual gives no range.',p:41,what:'Fine timing shift, down to a single sample.'},
  {id:'ire',n:'NTSC Setup',t:'seg',w:2,o:['0.0% IRE','7.5% IRE'],v:'0.0% IRE',p:41,what:'Black level of analog NTSC inputs. It depends on the region you work in.'},
  {id:'acl',n:'Analog Component Levels',t:'seg',w:2,o:['SMPTE','Betacam'],v:'SMPTE',p:41,what:'SMPTE levels are the most common. Choose Betacam only if you are sure your deck uses them.'}],[
  {id:'prefix',n:'Filename Prefix',t:'edit',w:2,v:'HyperDeck',p:42,what:'First part of each file name, followed by the clip number, such as HyperDeck_0001.'},
  {id:'stamp',n:'Timestamp File Suffix',t:'tog',v:'Off',p:42,what:'Adds year, month, day, hour and minute to the file name.'},
  {id:'histo',n:'Display Histogram',t:'tog',v:'Off',p:43,what:'Shows a small RGB histogram on the lower toolbar.'},
  {id:'m2',n:'Internal M.2 SSD Function',t:'seg',w:4,o:['None','Record Cache','Network Storage'],v:'Record Cache',p:43,what:'Record Cache holds the recording briefly and copies it to slower media in 5 second pieces. Network Storage records onto the internal drive and shares it on the network, even while recording. None switches it off.'},
  {id:'3g',n:'3G-SDI Output',t:'seg',w:2,o:['Level A','Level B'],v:'Level A',p:43,what:'Some equipment accepts only one type of 3G-SDI. Switch it if a connected device does not take the signal.'}],[
  {id:'hdrp',n:'Playback HDR Format Override',t:'arr',w:2,o:HDR,v:'Auto',p:44,what:'Auto follows the HDR information in the clip. Override it when a file is tagged wrongly or your display has no HDR. The number behind ST2084 is the peak brightness in cd/m².'},
  {id:'hdrr',n:'Record HDR Format Override',t:'arr',w:2,o:HDR,v:'Auto',p:44,what:'The same choice for the signal you record.'},
  {id:'cal',n:'LCD White Balance Calibration',t:'btn',w:2,v:'Calibrate Screen',p:44,what:'Adjust temperature and tint until the two reference patches look neutral. Reset goes back to the factory setting, Restore brings your new setting back to compare.'},
  {id:'reset',n:'Factory Reset',t:'btn',w:2,v:'Reset HyperDeck',p:44,what:'Puts every setting back to the factory state.'}]]},
 {id:'luts',n:'LUTs',p:44,pages:[[
  {id:'active',n:'Active LUT',t:'luts',w:4,o:['Pocket Cinema Camera 4K Film to Video','Pocket Cinema Camera 4K Film to Extended Video','URSA Broadcast Film to Extended Video','URSA Broadcast Film to Video','URSA Mini Pro 4.6K G2 Film to Extended Video'],v:'',p:45,optsText:'Preloaded LUTs plus the ones you import. These five are in the manual’s picture.',what:'Tap a LUT, then the tick, to make it active. Then use the 3D LUT button on the front. The double arrow imports and exports (p.45).'}]]}]}
var HDR=['Auto','Rec.709','Rec.2020 SDR','HLG','ST2084 (300)','ST2084 (500)','ST2084 (800)','ST2084 (1000)','ST2084 (2000)','ST2084 (4000)'],GUIDES=['2.40:1','2:1','16:9'],DASH=[];
function hdMenus(){return []}
HD_MODELS.x8k.dash=xdash(1);HD_MODELS.x4k.dash=xdash(0);
