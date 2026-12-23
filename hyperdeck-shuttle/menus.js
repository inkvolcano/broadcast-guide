// Shuttle HD settings (menu on the HDMI output), in our own words, with the page of the September 2025 manual.
var ALPHA='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), NUMS=Array.from({length:20},function(_,i){return ''+(i+1)});
var LANGS=['English','中文','日本語','한국어','Español','Deutsch','Français','Русский','Italiano','Português','Türkçe','Polski','Українська'];
var HD_MENUS=[
{id:'rec',n:'Record',p:14,items:[
 {id:'input',n:'Input',v:'HDMI',t:'ro',p:14,what:'Shows the source. The Shuttle HD has one: the HDMI input.'},
 {id:'codec',n:'Codec',v:'H.264 High',o:['H.264 High','ProRes HQ','Teleprompter'],p:14,optsText:'H.264, Apple ProRes, DNxHD and Teleprompter. The manual does not print the list; the working menu has only the names it does mention (p.14, 75).',what:'The compression for new recordings. It must also match the clips you want to play (p.10). Choose Teleprompter to show a script instead of video.'},
 {id:'trigger',n:'Trigger Record',v:'None',o:['None','Video Start/Stop','Timecode Run'],p:14,what:'Lets the camera start the recorder. Video Start/Stop follows the camera’s record button over HDMI. Timecode Run records for as long as valid timecode comes in. None switches it off.'}]},
{id:'mon',n:'Monitor',p:15,items:[
 {h:'Teleprompter Layout'},
 {id:'font',n:'Font Size',v:450,t:'num',min:100,max:600,step:50,unit:'%',p:15,what:'Size of the script text. Turn the dial clockwise for bigger letters.'},
 {id:'line',n:'Line Spacing',v:120,t:'num',min:100,max:400,step:10,unit:'%',p:15,what:'Space between the lines of the script.'},
 {id:'margin',n:'Side Margin',v:10,t:'num',min:0,max:20,step:1,unit:'%',p:15,what:'Empty space on both sides of the script.'},
 {id:'fliph',n:'Flip Horizontally',v:'Off',o:['Off','On'],t:'toggle',p:15,what:'For a mirror glass prompter with the bottom of the monitor closest to the base of the glass.'},
 {id:'flipv',n:'Flip Vertically',v:'Off',o:['Off','On'],t:'toggle',p:15,what:'For a mirror glass prompter with the bottom of the monitor facing away from the base of the glass.'}]},
{id:'aud',n:'Audio',p:16,items:[
 {id:'chan',n:'Recorded Audio Channels',v:'AAC 2',o:['PCM 2','PCM 4','PCM 8','AAC 2'],p:16,what:'How many channels are recorded. AAC 2 works with the H.264 codec and suits direct uploads to YouTube.'}]},
{id:'sto',n:'Storage',p:16,items:[
 {id:'active',n:'Active Media',v:'',t:'active',p:16,optsText:'Everything that is connected: SD card, USB disk, network folder.',what:'Chooses what is used for recording and playback when more than one is connected.'},
 {id:'media1',n:'Media 1',v:'',t:'ro',p:16,what:'The name of the SD card.'},
 {id:'media2',n:'Media 2',v:'',t:'media3',p:17,optsText:'Connected USB drives, network folders, Remove Network Location.',what:'The second position is shared by the USB disk on EXT DISK and network folders. Pick here which one is used.'},
 {id:'net',n:'Set Network Location',v:'›',t:'net',p:17,what:'Browses servers on your network and picks a folder to record to and play from. Finish with Set This Location. Here it logs in as a guest only (p.18).'},
 {id:'spill',n:'USB Spill',v:'On',o:['Off','On'],t:'toggle',p:18,what:'With several drives on a USB dock, On lets a recording continue from one disk to the next.'},
 {id:'format',n:'Format Media',v:'›',t:'format',p:18,optsText:'HFS+ or exFAT',what:'Erases and prepares a card or disk. HFS+ is recommended because recovery after damage is more likely. exFAT works on Mac and Windows without extra software.'}]},
{id:'set',n:'Setup',p:18,items:[
 {id:'name',n:'Name',v:'HyperDeck Shuttle HD',t:'ro',p:19,what:'The name on the network. You change it in the HyperDeck Setup software or with the Ethernet Protocol.'},
 {id:'lang',n:'Language',v:'English',o:LANGS,p:19,what:'Language of the menu. There are 13.'},
 {id:'sw',n:'Software',v:'8.4.1',t:'ro',p:19,what:'The installed software version.'},
 {id:'front',n:'Front Panel',v:'Light Appearance',t:'ro',p:18,what:'Visible in the manual’s picture of this menu, but not explained for the Shuttle HD. You set the look of the menu further down, under Menu, Appearance.'},
 {id:'cam',n:'Camera',v:'A',o:NUMS.concat(ALPHA),t:'cam',p:19,optsText:'1 to 20 or A to Z',what:'Writes a camera letter or number into the files, so DaVinci Resolve can sort the angles of a multi-camera recording.'},
 {id:'std',n:'Default Standard',v:'1080p30',o:['1080p30'],p:19,optsText:'The manual shows only 1080p30.',what:'A hint for when the recorder cannot tell which format you want, such as a disk with clips in two formats and nothing connected. It never overrides the format of a source or of the only clips on a disk.'},
 {id:'max',n:'Shuttle Max Speed',v:'x50',o:['x50'],p:20,optsText:'x50 and slower presets. The manual does not list the slower ones.',what:'The highest speed in shuttle mode. Lower it if x50 is too fast to follow.'},
 {h:'Date and Time'},
 {id:'autodt',n:'Auto Set Date and Time',v:'On',o:['Off','On'],t:'toggle',p:20,what:'Takes date and time from the network time server. Switch it off to set them by hand.'},
 {id:'ntp',n:'NTP',v:'time.cloudflare.com',t:'ro',p:20,what:'The time server in use. Enter another one in the HyperDeck Setup software.'},
 {id:'date',n:'Date',v:[13,6,2025],t:'seg',max:[31,12,2099],min:[1,1,2000],sep:'/',pad:2,p:20,what:'Sets day, month and year by hand.'},
 {id:'time',n:'Time',v:[14,32],t:'seg',max:[23,59],min:[0,0],sep:':',pad:2,p:20,what:'Sets hours and minutes on a 24 hour clock.'},
 {h:'Menu'},
 {id:'app',n:'Appearance',v:'Light Mode',o:['Light Mode','Dark Mode'],p:21,what:'Light gives more contrast over dark pictures and with the teleprompter.'},
 {id:'opa',n:'Opacity',v:100,t:'num',min:20,max:100,step:10,unit:'%',p:21,what:'How solid the menu is over the picture, from 100% down to 20%.'},
 {id:'pos',n:'Position',v:'Bottom Left',o:['Top Left','Top Right','Bottom Left','Bottom Right'],p:21,what:'The corner of the HDMI picture where the menu appears.'},
 {h:'Network'},
 {id:'proto',n:'Protocol',v:'DHCP',o:['DHCP','Static IP'],p:22,what:'DHCP lets the network give the recorder an address and is the factory setting. Static IP lets you type it.'},
 {id:'ip',n:'IP Address',v:[192,168,1,10],t:'seg',max:[255,255,255,255],min:[0,0,0,0],sep:'.',p:22,stat:1,what:'The network address. Edit it with Static IP selected: turn, press SET, go on to the next number.'},
 {id:'mask',n:'Subnet Mask',v:[255,255,255,0],t:'seg',max:[255,255,255,255],min:[0,0,0,0],sep:'.',p:22,stat:1,what:'Entered the same way as the IP address.'},
 {id:'gw',n:'Gateway',v:[192,168,1,1],t:'seg',max:[255,255,255,255],min:[0,0,0,0],sep:'.',p:22,stat:1,what:'Entered the same way as the IP address.'},
 {id:'dns1',n:'Primary DNS',v:[8,8,8,8],t:'seg',max:[255,255,255,255],min:[0,0,0,0],sep:'.',p:22,stat:1,what:'First name server, entered by hand with Static IP.'},
 {id:'dns2',n:'Secondary DNS',v:[8,8,8,8],t:'seg',max:[255,255,255,255],min:[0,0,0,0],sep:'.',p:22,stat:1,what:'Second name server, entered by hand with Static IP.'},
 {h:'Timecode'},
 {id:'tcin',n:'Input',v:'Video Input',o:['Video Input','Internal','Last Clip Regen','Preset'],p:22,what:'Where the recorded timecode comes from: inside the HDMI signal, the built-in time of day clock, one frame after the previous clip ended, or a start time you set yourself.'},
 {id:'df',n:'Drop Frame',v:'Default',o:['Default','Drop Frame','Non-Drop Frame'],p:23,what:'For NTSC rates of 29.97 and 59.94. Default follows the input, or uses drop frame when there is no valid timecode.'},
 {id:'preset',n:'Preset',v:[0,0,0,0],t:'seg',max:[23,59,59,29],min:[0,0,0,0],sep:':',pad:2,p:23,what:'The start timecode for new clips. It only works with timecode Input set to Preset.'},
 {id:'tcout',n:'Output',v:'Timeline',o:['Timeline','Clip'],p:23,what:'Timeline sends one continuous timecode for everything on the card or drive. Clip sends each clip’s own.'},
 {h:'File Settings'},
 {id:'prefix',n:'Filename Prefix',v:'HyperDeck',t:'ro',p:23,what:'First part of each file name, followed by the clip number, such as HyperDeck_0001. Change it in HyperDeck Setup.'},
 {id:'stamp',n:'Timestamp File Suffix',v:'Off',o:['Off','On'],t:'toggle',p:24,what:'On adds year, month, day, hour and minute to the file name.'},
 {h:'Remote'},
 {id:'remote',n:'Remote',v:'Off',o:['Off','On'],t:'toggle',p:24,what:'On lets other equipment, such as an ATEM Mini Extreme, control the recorder over Ethernet. Turn it off to use the buttons.'},
 {h:'Reset'},
 {id:'reset',n:'Factory Reset',v:'↺',t:'reset',p:24,what:'Puts every setting back to the factory state after asking you to confirm.'}]}];
function hdMenus(){return HD_MENUS}
var HDR=['Auto','Rec.709','Rec.2020 SDR','HLG','ST2084 (300)','ST2084 (500)','ST2084 (800)','ST2084 (1000)','ST2084 (2000)','ST2084 (4000)'];
var GUIDES=['2.40:1','2:1','16:9'];
// Shuttle 4K Pro touchscreen settings. Every tab has pages, every page has tiles.
// t: seg = choice row, tog = switch, sl = slider, arr = arrows, edit = pencil, ro = information, btn = action. w = width in quarters. out = set separately for LCD and Monitor.
var DASH=[
{id:'rec',n:'Record',p:39,pages:[[
 {id:'input',n:'Input',t:'seg',w:2.4,o:['SDI','HDMI'],v:'SDI',p:39,what:'Chooses the source to record.'},
 {id:'codec',n:'Codec',t:'seg',w:4,o:['H.264/5','ProRes','DNxHR','Teleprompter'],v:'H.264/5',p:39,what:'The compression for new recordings. It must also match the clips you want to play. DNxHR records as DNxHD when the source is HD. Teleprompter shows a script on the LCD and the monitor outputs.'},
 {id:'q',n:'Codec Quality',t:'qual',w:4,v:'SDI',p:40,optsText:'H.264/5: H.264 or H.265, then SDI, High, Medium, Low. ProRes: HQ, 422, LT, Proxy. DNxHR: HQX, SQ, LB, as QuickTime or MXF.',what:'Higher quality makes bigger files. H.264 works up to 1080p. SD cards and external disks can record up to 2160p60 with H.265 or ProRes HQ. With the M.2 drive every choice is available.'}],[
 {id:'trigger',n:'Trigger Record',t:'seg',w:4,o:['None','Video Start/Stop','Timecode Run'],v:'None',p:41,what:'Lets the camera start the recorder. Video Start/Stop follows the camera’s record button over SDI. Timecode Run records while valid timecode comes in.'},
 {id:'spill',n:'USB Spill',t:'tog',v:'On',p:41,what:'With several drives on a USB dock, recording continues from one disk to the next.'},
 {id:'resync',n:'Input Re-Sync',t:'tog',v:'Off',p:42,what:'Retimes a source that cannot be locked to your reference, such as a computer, so its timecode stays in step with other recorders. It repeats or drops frames, so leave it off unless you need it.'}]]},
{id:'mon',n:'Monitor',p:43,out:1,pages:[[
 {id:'clean',n:'Clean Feed',t:'tog',v:'Off',out:1,p:43,what:'Removes all status text and overlays from the LCD or the monitor output at once.'},
 {id:'lut',n:'Display 3D LUT',t:'tog',v:'Off',out:1,p:43,what:'Shows the picture through the active LUT. It needs an active LUT, chosen on the LUTs tab.'},
 {id:'zebra',n:'Zebra',t:'tog',v:'Off',out:1,p:44,what:'Diagonal lines over areas brighter than the zebra level.'},
 {id:'focus',n:'Focus Assist',t:'tog',v:'Off',out:1,p:44,what:'Marks the sharpest edges in the picture.'},
 {id:'guide',n:'Frame Guide',t:'tog',v:'Off',out:1,p:44,what:'Shows the frame of a film, television or online format.'},
 {id:'grid',n:'Grid',t:'tog',v:'Off',out:1,p:44,what:'Shows thirds, a crosshair or a centre dot. You pick which one with the monitor overlay icon.'},
 {id:'false',n:'False Color',t:'tog',v:'Off',out:1,p:44,what:'Replaces the picture with colours that stand for exposure levels.'},
 {id:'scopes',n:'Scopes',t:'tog',v:'On',out:1,p:34,what:'Allows the video scopes. Switch it on if the scopes icon shows nothing.'}],[
 {id:'status',n:'Status Text',t:'tog',v:'On',out:1,p:45,what:'Off hides the lower toolbar on the LCD, or the top and bottom text on the monitor outputs.'},
 {id:'ana',n:'Anamorphic De-squeeze',t:'arr',w:2,o:['None'],v:'None',out:1,p:45,optsText:'None, plus de-squeeze choices that the manual does not list.',what:'Shows a squeezed picture from an anamorphic lens or tape at the right width.'},
 {id:'fcol',n:'Focus Assist Color',t:'arr',w:2,nl:1,o:['Red','Blue','White','Green'],v:'Red',out:1,p:45,what:'Colour of the focus lines.'},
 {id:'ftype',n:'Focus Assist Type',t:'seg',w:2,o:['Peaking','Colored Lines'],v:'Colored Lines',out:1,p:45,what:'Peaking highlights the areas with the most contrast. Colored Lines draws lines over everything in focus and is easier to see but more in the way.'}],[
 {id:'gsel',n:'Frame Guide',t:'arr',w:2,o:GUIDES,v:'2.40:1',p:46,optsText:'Including 2.40:1, 2:1 and 16:9. The manual does not print the full list.',what:'Which format the frame guide shows, on the LCD and the monitor outputs together.'},
 {id:'gop',n:'Guides Opacity',t:'arr',w:2,o:['50%'],v:'50%',p:46,optsText:'The manual shows only 50%.',what:'How dark the area outside the guide is.'},
 {id:'gcol',n:'Guides Color',t:'arr',w:2,o:['White','Black','Red','Blue','Green'],v:'White',p:46,what:'Colour of the frame guide and grid.'}],[
 {id:'font',n:'Teleprompter Font Size',t:'sl',w:2,min:100,max:600,step:10,unit:'%',v:450,p:47,optsText:'Up to 600%. The manual gives no lowest value.',what:'Size of the script text, up to 600%.'},
 {id:'line',n:'Teleprompter Line Spacing',t:'sl',w:2,min:100,max:400,step:10,unit:'%',v:200,p:47,what:'Space between lines, from 100% to 400%.'},
 {id:'margin',n:'Teleprompter Side Margin',t:'sl',w:2,min:0,max:20,step:1,unit:'%',v:10,p:47,optsText:'The manual shows 10% and gives no range.',what:'Empty space on both sides of the script.'},
 {id:'fliph',n:'Flip Horizontally',t:'tog',v:'Off',p:47,what:'For mirror glass with the bottom of the monitor closest to the base of the glass.'},
 {id:'flipv',n:'Flip Vertically',t:'tog',v:'Off',p:47,what:'For mirror glass with the bottom of the monitor away from the base of the glass.'}]]},
{id:'aud',n:'Audio',p:48,pages:[[
 {id:'chan',n:'Recorded Audio Channels',t:'arr',w:2,o:['PCM 2','PCM 4','PCM 8','PCM 16','PCM 32','PCM 64','AAC 2'],v:'AAC 2',p:48,what:'How many channels are recorded, up to 64. AAC 2 works with H.264 and H.265 and suits direct uploads to YouTube.'},
 {id:'view',n:'Audio Meters',t:'meters',w:4,h:2,p:48,what:'Shows all recorded channels in groups of four. With 32 or 64 channels the view grows to match.'}],[
 {id:'mch',n:'Monitor Channels',t:'arr',w:2,o:['1 and 2'],v:'1 and 2',p:49,optsText:'Pairs of recorded channels. The manual shows only “1 and 2”.',what:'The second pair you see on the meters, and the pair you hear on the speaker and headphones.'},
 {id:'meter',n:'Audio Meters',t:'seg',w:4,o:['VU (-18dBFS)','VU (-20dBFS)','PPM (-18dBFS)','PPM (-20dBFS)'],v:'VU (-20dBFS)',p:49,what:'PPM holds peaks for a moment and falls slowly. VU averages short peaks. Both have a reference level of -18 or -20.'},
 {id:'hp',n:'Headphone Level',t:'sl',w:2,min:0,max:100,step:1,unit:'%',v:50,p:49,what:'Volume of the headphone socket on the back.'},
 {id:'spk',n:'Speaker Level',t:'sl',w:2,min:0,max:100,step:1,unit:'%',v:50,p:49,what:'Volume of the built-in speaker. It starts at 50%.'}]]},
{id:'set',n:'Setup',p:49,pages:[[
 {id:'name',n:'HyperDeck Name',t:'edit',w:2,v:'HyperDeck Shuttle 4K Pro',p:50,what:'The name on the network. It also appears at the lower left of the monitor output.'},
 {id:'lang',n:'Language',t:'list',w:2,o:LANGS,v:'English',p:50,what:'Language of the screen. There are 13. You are also asked for it at the first start.'},
 {id:'date',n:'Date and Time',t:'edit',w:2,num:1,v:'2025/06/13 - 14:32',p:50,what:'Set automatically from a time server (time.cloudflare.com unless you change it), or by hand. Automatic is recommended when you record to the network.'},
 {id:'sw',n:'Software',t:'ro',w:2,v:'9.0',p:51,what:'The installed software version.'},
 {id:'cam',n:'Camera',t:'list',w:2,o:NUMS.concat(ALPHA),v:'A',p:51,optsText:'1 to 20 or A to Z',what:'Writes a camera letter or number into the files, so DaVinci Resolve can sort the angles.'},
 {id:'std',n:'Default Standard',t:'arr',w:2,o:['1080p30'],v:'1080p30',p:51,optsText:'The manual shows only 1080p30.',what:'A hint for when the recorder cannot tell which format you want. It never overrides a source or the only clips on a disk.'}],[
 {id:'tcin',n:'Timecode Input',t:'seg',w:4,o:['Video Input','External','Internal','Last Clip Regen','Preset'],v:'Video Input',p:52,what:'Where the recorded timecode comes from: inside the SDI or HDMI signal, the TC IN connector, the built-in clock, one frame after the previous clip, or a start time you set.'},
 {id:'df',n:'Timecode Preference',t:'seg',w:4,o:['Default','Drop Frame','Non-Drop Frame'],v:'Default',p:52,what:'For 29.97 and 59.94 frames per second. Default follows the source, or uses drop frame without valid timecode.'},
 {id:'preset',n:'Timecode Preset',t:'edit',w:2,num:1,v:'00:00:00:00',need:'set.tcin=Preset',p:53,what:'The start timecode for new clips. You can edit it when Timecode Input is Preset.'},
 {id:'tcout',n:'Timecode Output',t:'seg',w:2,o:['Timeline','Clip'],v:'Timeline',p:53,what:'Timecode on the SDI outputs: one continuous count for everything on the media, or each clip’s own.'}],[
 {id:'proto',n:'Protocol',t:'seg',w:2,o:['DHCP','Static IP'],v:'DHCP',p:53,what:'DHCP lets the network give an address. Static IP lets you type it.'},
 {id:'ip',n:'IP Address',t:'edit',w:2,num:1,v:'192.168.24.100',need:'set.proto=Static IP',p:54,what:'The network address. You can edit it when Protocol is Static IP.'},
 {id:'mask',n:'Subnet Mask',t:'edit',w:2,num:1,v:'255.255.255.0',need:'set.proto=Static IP',p:54,what:'Typed on the number pad, then Update.'},
 {id:'gw',n:'Gateway',t:'edit',w:2,num:1,v:'192.168.24.1',need:'set.proto=Static IP',p:54,what:'Typed on the number pad, then Update.'},
 {id:'dns1',n:'Primary DNS',t:'edit',w:2,num:1,v:'8.8.8.8',need:'set.proto=Static IP',p:53,what:'Shown in the manual’s picture of this page, but not explained there.'},
 {id:'dns2',n:'Secondary DNS',t:'edit',w:2,num:1,v:'8.8.8.8',need:'set.proto=Static IP',p:53,what:'Shown in the manual’s picture of this page, but not explained there.'}],[
 {id:'ref',n:'Reference Source',t:'seg',w:4,o:['Auto','Input','External'],v:'Auto',p:55,what:'What the recorder locks to. Auto uses REF IN when a signal is there and otherwise the video input.'},
 {id:'rlines',n:'Reference Timing Lines',t:'step',w:2,unit:' Lines',v:0,optsText:'The manual gives no range.',p:55,what:'Coarse timing shift against the reference, for example when archiving analog tape.'},
 {id:'rpix',n:'Reference Timing Pixels',t:'step',w:2,unit:' Pixels',v:0,optsText:'The manual gives no range.',p:55,what:'Fine timing shift, down to a single sample.'}],[
 {id:'prefix',n:'Filename Prefix',t:'edit',w:2,v:'HyperDeck',p:56,what:'First part of each file name, followed by the clip number, such as HyperDeck_0001.'},
 {id:'stamp',n:'Timestamp File Suffix',t:'tog',v:'Off',p:56,what:'Adds year, month, day, hour and minute to the file name.'},
 {id:'histo',n:'Display Histogram',t:'tog',v:'Off',p:56,what:'Shows a small RGB histogram on the lower toolbar.'},
 {id:'m2',n:'Internal M.2 SSD Function',t:'seg',w:4,o:['None','Record Cache','Network Storage'],v:'Network Storage',p:56,what:'Network Storage records onto the internal drive and shares it on the network, even while recording. Record Cache holds the recording briefly and copies it to slower media in 5 second pieces. None switches it off.'},
 {id:'3g',n:'3G-SDI Output',t:'seg',w:2,o:['Level A','Level B'],v:'Level A',p:57,what:'Some equipment accepts only one type of 3G-SDI. Switch it if a connected device does not take the signal.'},
 {id:'remote',n:'Remote',t:'tog',v:'Off',p:57,what:'On lets another device control this recorder over RS-422. Turn it off to use the buttons here. This model can be controlled but cannot be the controller.'}],[
 {id:'hdrp',n:'Playback HDR Format Override',t:'arr',w:2,o:HDR,v:'Auto',p:58,what:'Auto follows the HDR information in the clip. Override it when a file is tagged wrongly or your display has no HDR. The number behind ST2084 is the peak brightness in cd/m².'},
 {id:'hdrr',n:'Record HDR Format Override',t:'arr',w:2,o:HDR,v:'Auto',p:58,what:'The same choice for the signal you record.'},
 {id:'cal',n:'LCD White Balance Calibration',t:'btn',w:2,v:'Calibrate Screen',p:58,what:'Adjust temperature and tint until the two reference patches look neutral. Reset goes back to the factory setting, Restore brings your new setting back to compare.'},
 {id:'reset',n:'Factory Reset',t:'btn',w:2,v:'Reset HyperDeck',p:58,what:'Puts every setting back to the factory state.'}]]},
{id:'luts',n:'LUTs',p:59,pages:[[
 {id:'active',n:'Active LUT',t:'luts',w:4,h:3,o:['Pocket Cinema Camera 4K Film to Extended Video','Pocket Cinema Camera 4K Film to Video','URSA Broadcast Film to Extended Video','URSA Broadcast Film to Video','URSA Mini Pro 4.6K Film to Extended Video'],v:'',p:59,optsText:'A list of built-in LUTs plus the ones you import: .cube files of 17, 33 or 65 points.',what:'Tap a LUT, then the tick, to make it active. Then switch it on for the LCD or the monitor output on the Monitor tab. The double arrow imports and exports, the bin deletes.'}]]}];
