// Every LCD menu setting, in our own words, with the page of the February 2026 HyperDeck manual.
// v = value shown at start, o = choices, t = editor type (pick by default), need = model feature required.
var ALPHA='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), NUMS=Array.from({length:20},function(_,i){return ''+(i+1)});
var HD_MENUS = [
{id:'rec', n:'Record', p:15, items:[
  {id:'input', n:'Input', v:'SDI', o:['SDI','HDMI'], need:'input', p:15, what:'Chooses which connected source is recorded. The INPUT button on the front does the same job.'},
  {id:'codec', n:'Codec', v:'H.264/5 SDI', o:['H.264/5 SDI','ProRes HQ','ProRes Proxy'], p:15, optsText:'H.264, Apple ProRes and DNxHD. For 4K media the 4K Pro uses H.265, Apple ProRes and DNxHR. The manual does not print the list; the working menu has only the names it does mention (p.10, 15).', what:'Sets the compression used for new recordings. It also has to match the files you want to play back (p.11). ProRes HQ needs much faster media than ProRes Proxy (p.10).'},
  {id:'trigger', n:'Trigger Record', v:'None', o:['None','Video Start/Stop','Timecode Run'], p:15, what:'Lets something else start the recorder. Video Start/Stop follows the record button of a camera that sends start and stop over SDI. Timecode Run records for as long as valid timecode is arriving. None switches triggering off.'},
  {id:'resync', n:'Input Re-Sync', v:'Off', o:['Off','On'], t:'toggle', p:15, what:'Retimes a source that is not locked to your reference, such as a computer, so that its timecode stays in step with other recorders. It does this by repeating or dropping frames, so leave it off unless the source cannot be locked any other way.'},
  {id:'m2', n:'Internal M.2 SSD', v:'Network Storage', o:['None','Record Cache','Network Storage'], need:'m2', p:16, what:'Decides how the optional internal drive is used. Network Storage records onto it and shares it over the network. Record Cache holds the recording briefly and copies it to your chosen media in 5 second pieces, so slower media can keep up.'}
]},
{id:'mon', n:'Monitor', p:18, need:'monitor', items:[
  {id:'clean', n:'Clean Feed', v:'Off', o:['Off','On'], t:'toggle', p:18, what:'On removes the status text from the MONITOR OUT picture. Off keeps the overlays visible.'},
  {id:'lut', n:'3D LUT', v:'On', o:['Off','On'], t:'toggle', p:18, what:'Applies a display look to MONITOR OUT, useful when a camera sends a flat “film” picture. You load the LUT with the HyperDeck Setup software. It is not recorded into the file (p.51).'}
]},
{id:'aud', n:'Audio', p:19, items:[
  {id:'chan', n:'Recorded Audio Channels', v:'PCM 2', o:['PCM 2','PCM 4','PCM 8','PCM 16','AAC 2'], p:19, what:'How many audio channels are recorded. AAC 2 is only available with H.264 or H.265 and suits direct uploads to YouTube. The same number of channels appears on MONITOR OUT.'},
  {id:'mch', n:'Monitor Channels', v:'1 and 2', o:['1 and 2'], p:19, optsText:'The manual shows only “1 and 2”.', what:'Chooses which recorded pair you see on the LCD meters. On models with a speaker it is also the pair you hear.'},
  {id:'meter', n:'Audio Meters', v:'VU (-20dBFS)', o:['VU (-18dBFS)','VU (-20dBFS)','PPM (-18dBFS)','PPM (-20dBFS)'], p:19, what:'Chooses the type of audio meter on the LCD: VU or PPM, each with a reference level of -18 or -20 dBFS.'},
  {id:'hp', n:'Headphone Level', v:50, t:'num', min:0, max:100, step:5, unit:'%', need:'speaker', p:19, what:'Volume of the front headphone socket.'},
  {id:'spk', n:'Speaker Level', v:50, t:'num', min:0, max:100, step:5, unit:'%', need:'speaker', p:19, what:'Volume of the built-in speaker. It starts at 50%.'}
]},
{id:'sto', n:'Storage', p:20, items:[
  {id:'active', n:'Active Media', v:'', t:'active', p:20, optsText:'Lists the media that is connected.', what:'Chooses which card, drive or network folder is used for recording and playback when more than one is connected.'},
  {id:'media1', n:'Media 1', v:'', t:'ro', p:20, what:'Shows the name of the connected card or SSD.'},
  {id:'media2', n:'Media 2', v:'', t:'ro', p:20, what:'Shows the name of the second connected card or SSD.'},
  {id:'media3', n:'Media 3', v:'', t:'media3', p:21, optsText:'Connected USB drives, connected network folders, Remove Network Location. On the 4K Pro also the internal M.2 SSD.', what:'The third position is shared by USB disks on EXT DISK and network folders. Pick here which of them is used.'},
  {id:'net', n:'Set Network Location', v:'›', t:'net', p:21, what:'Browses servers on your local network and picks a folder to record to and play from. Finish with Set This Location. From the front panel it logs in as a guest only. A name and password can be sent with the HyperDeck Ethernet Protocol.'},
  {id:'spill', n:'USB Spill', v:'On', o:['Off','On'], t:'toggle', p:22, what:'With several drives on a USB dock, On lets a recording continue from one external disk to the next.'},
  {id:'format', n:'Format Media', v:'›', t:'format', p:22, optsText:'HFS+ or exFAT', what:'Erases and prepares a card, SSD or USB disk. HFS+ is recommended because its journaling makes recovery after damage more likely, and Macs read it directly. exFAT works on both Mac and Windows without extra software but has no journaling.'}
]},
{id:'set', n:'Setup', p:22, items:[
  {id:'name', n:'Name', v:'', t:'ro', p:22, what:'The name of this recorder on the network. You change it in the HyperDeck Setup software or with the Ethernet Protocol, not on the front panel.'},
  {id:'lang', n:'Language', v:'English', o:['English','中文','日本語','한국어','Español','Deutsch','Français','Русский','Italiano','Português','Türkçe','Polski','Українська'], p:22, what:'Language of the LCD. There are 13. You are also asked for it the first time the recorder is switched on (p.6).'},
  {id:'sw', n:'Software', v:'8.4', t:'ro', p:23, what:'Shows which internal software version is installed. You update it from a computer (p.52).'},
  {id:'front', n:'Front Panel', v:'Light Appearance', o:['Dark Appearance','Light Appearance'], p:23, what:'Light gives a bright LCD. Dark is easier on the eyes in a dim room or a rack full of recorders.'},
  {id:'cam', n:'Camera', v:'Q', o:NUMS.concat(ALPHA), t:'cam', p:23, optsText:'1 to 20 or A to Z', what:'Writes a camera letter or number into the file data, so DaVinci Resolve can sort the angles when you edit a multi-camera recording.'},
  {id:'std', n:'Default Standard', v:'1080p30', o:['525i59.94 NTSC','625i50 PAL','720p50','720p59.94','720p60','1080i50','1080i59.94','1080i60','1080p30'], p:23, optsText:'SD: 525i59.94 NTSC, 625i50 PAL. HD: 720p50, 720p59.94, 720p60, 1080i50, 1080i59.94, 1080i60 and more. The manual shows only the start of the list.', what:'A hint for when the recorder cannot tell which format you want, for example with no input and a disk holding two formats. It never overrides a connected input or the only format on a disk.'},
  {h:'Date and Time'},
  {id:'autodt', n:'Auto Set Date and Time', v:'On', o:['Off','On'], t:'toggle', p:24, what:'Takes date and time from a network time server. Switch it off to set them by hand. A correct clock avoids conflicts with some network systems.'},
  {id:'ntp', n:'NTP', v:'time.cloudflare.com', t:'ro', p:25, what:'The network time server in use. You can enter a different one in the HyperDeck Setup software.'},
  {id:'date', n:'Date', v:[24,2,2024], t:'seg', max:[31,12,2099], min:[1,1,2000], sep:'/', pad:2, p:25, what:'Sets day, month and year by hand.'},
  {id:'time', n:'Time', v:[7,6], t:'seg', max:[23,59], min:[0,0], sep:':', pad:2, p:25, what:'Sets hours and minutes on a 24 hour clock.'},
  {id:'tz', n:'Time Zone', v:'UTC +11:00', t:'ro', p:24, what:'Shown in the manual’s Date and Time screen, but not explained there. The Setup software also has a time zone field (p.46).'},
  {h:'Network'},
  {id:'proto', n:'Protocol', v:'DHCP', o:['DHCP','Static IP'], p:25, what:'DHCP lets the network give the recorder an address and is the factory setting. Choose Static IP to type the address yourself.'},
  {id:'ip', n:'IP Address', v:[192,168,1,10], t:'seg', max:[255,255,255,255], min:[0,0,0,0], sep:'.', p:25, stat:1, what:'The recorder’s network address. You need it to connect an ATEM switcher (p.58). Edit it with Static IP selected: turn, press SET, and move on to the next number.'},
  {id:'mask', n:'Subnet Mask', v:[255,255,255,0], t:'seg', max:[255,255,255,255], min:[0,0,0,0], sep:'.', p:25, stat:1, what:'Must be the same on all units that need to talk to each other (p.46).'},
  {id:'gw', n:'Gateway', v:[192,168,1,1], t:'seg', max:[255,255,255,255], min:[0,0,0,0], sep:'.', p:25, stat:1, what:'Must be the same on all units that need to talk to each other (p.46).'},
  {h:'Timecode'},
  {id:'tcin', n:'Input', v:'Video Input', o:['Video Input','External','Internal','Last Clip Regen','Preset'], p:26, what:'Where the recorded timecode comes from: inside the video signal, the TIMECODE IN connector, the recorder’s own time of day clock, one frame after the previous clip ended, or a start time you set yourself with Preset.'},
  {id:'df', n:'Drop Frame', v:'Default', o:['Default','Drop Frame','Non-Drop Frame'], p:26, what:'For NTSC rates of 29.97 and 59.94. Default follows the incoming signal, or uses drop frame when there is no valid timecode.'},
  {id:'preset', n:'Preset', v:[0,0,0,0], t:'seg', max:[23,59,59,29], min:[0,0,0,0], sep:':', pad:2, p:26, what:'The start timecode for new clips. It only works when timecode Input is set to Preset.'},
  {id:'tcout', n:'Output', v:'Timeline', o:['Timeline','Clip'], p:26, what:'Timeline sends one continuous timecode across all clips on the card or drive. Clip sends each clip’s own timecode.'},
  {h:'SDI Output'},
  {id:'3g', n:'3G-SDI Output', v:'Level A', o:['Level A','Level B'], p:27, what:'Some equipment accepts only one type of 3G-SDI. Level A is direct stream and Level B is dual stream multiplexed. Switch it if a connected device does not accept the signal.'},
  {h:'Genlock'},
  {id:'ref', n:'Reference Source', v:'Auto', o:['Auto','Input','External'], p:27, what:'What the recorder locks its timing to. Auto uses REF IN when a signal is there and otherwise the video input. A REF mark appears on the LCD once it is locked to an external reference.'},
  {id:'rlines', n:'Reference Timing Lines', v:0, t:'num', step:1, unit:'', p:27, optsText:'The manual gives no range.', what:'Coarse timing shift against the reference, used for example when archiving from analog tape decks. Turn clockwise to increase.'},
  {id:'rpix', n:'Reference Timing Pixels', v:0, t:'num', step:1, unit:'', p:27, optsText:'The manual gives no range.', what:'Fine timing shift, down to a single sample.'},
  {h:'File Settings'},
  {id:'prefix', n:'Filename Prefix', v:'HyperDeck', t:'ro', p:28, what:'The first part of every file name, followed by a clip number, such as HyperDeck_0001. You change it in the HyperDeck Setup software.'},
  {id:'stamp', n:'Timestamp File Suffix', v:'Off', o:['Off','On'], t:'toggle', p:28, what:'On adds year, month, day, hour and minute to the file name, such as HyperDeck_2105061438_0001.'},
  {h:'HDR Format Override', need:'uhd'},
  {id:'hdrp', n:'Playback', v:'Auto', o:['Auto','Rec.709','Rec.2020 SDR','HLG','ST2084 (300)','ST2084 (500)','ST2084 (800)','ST2084 (1000)','ST2084 (2000)','ST2084 (4000)'], need:'uhd', p:28, what:'Auto follows the HDR information in the clip. Override it when a file is tagged wrongly or your display does not support HDR. The number behind ST2084 is the peak brightness in cd/m².'},
  {id:'hdrr', n:'Record', v:'Auto', o:['Auto','Rec.709','Rec.2020 SDR','HLG','ST2084 (300)','ST2084 (500)','ST2084 (800)','ST2084 (1000)','ST2084 (2000)','ST2084 (4000)'], need:'uhd', p:28, what:'The same choice for the signal you record. Use it when the incoming signal is tagged wrongly.'},
  {h:'Remote'},
  {id:'remote', n:'Remote', v:'Off', o:['Off','On'], t:'toggle', p:29, what:'On hands control to another device over RS-422, or to an ATEM switcher over the network (p.58). Turn it off to work from the front panel. On models with a REM button, the button lights up.'},
  {h:'Cache', need:'m2'},
  {id:'fcache', n:'Format Cache', v:'›', t:'fcache', need:'m2', p:30, what:'Erases the optional internal cache drive.'},
  {h:'Reset'},
  {id:'reset', n:'Factory Reset', v:'↺', t:'reset', p:30, what:'Puts every setting back to the factory state after asking you to confirm. It also makes an installed security certificate invalid (p.51).'}
]}];
function hdMenus(M){ // the menus this model has
  return HD_MENUS.filter(function(g){return !g.need||M[g.need]}).map(function(g){
    var c=Object.assign({},g); c.items=g.items.filter(function(i){return !i.need||M[i.need]}); return c;});
}
