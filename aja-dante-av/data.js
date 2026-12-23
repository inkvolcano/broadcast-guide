/* AJA Dante AV 4K-T and 4K-R: every setting, from the manual v1.1r2. Read by the guide and the working copy (ui.js).
   Settings list: n name, go key of the part in the working copy, what it does, p page, opts choices. No go = only explained, not copied. */
const DAV_FORCE=['Auto',...['720p50 (1280x720)','720p60 (1280x720)','1080p50 (1920x1080)','1080p24 (1920x1080)','1080p25 (1920x1080)','1080p30 (1920x1080)','1080p60 (1920x1080)','2160p24 (3840x2160)','2160p25 (3840x2160)','2160p30 (3840x2160)','2160p50 (3840x2160)','2160p60 (3840x2160)'].map(t=>t+' 16:9'),...[24,25,30,50,60].map(n=>`4Kp${n} (4096x2160)`),'768p60 (1024x768)','1024p60 (1280x1024)','1200p60 (1600x1200)','1200p60 (1920x1200)','1200p60_RB (1920x1200) Reduced Blanking'],
 DAV_REF=['NTSC 525i 59.94','PAL 625i 50','1280x720p 50','1280x720p 59.94','1280x720p 60','1920x1080i 50','1920x1080i 59.94','1920x1080i 60','1920x1080p 23.98','1920x1080p 24','1920x1080p 25','1920x1080p 29.97','1920x1080p 30'],DAV_CH=['ch 1/2','ch 3/4','ch 5/6','ch 7/8'],
 DAV_CROP=['Auto','Native','Crop 4K to UHD/Scale UHD to HD'];
const DAV_MENUS=[
 {id:'t',n:'AJA Config, 4K-T',what:'The settings of the sender. Changes work after you press Save.',p:[22,23,24,25],items:[
  {n:'Video Input Status',go:'T/in',p:[24,25],what:'What comes in on HDMI and SDI: size, frame rate, bit depth, colour and copy protection. When both have a signal, the preferred input is in bold.'},
  {n:'Video Codestream Status',go:'T/cs',p:[24,25],what:'The signal as it goes into the JPEG 2000 codec. Bit depth and colour can differ from the input and from the receiver.'},
  {n:'Force HDMI Input Format',go:'T/force',p:[24,25],what:'Makes the HDMI source send another size and frame rate. Useful when you cannot change it on the source.',opts:DAV_FORCE},
  {n:'Audio Selection',go:'T/aud',p:[24,25],what:'Which two of the eight sound channels you hear on the AUDIO OUT plugs.',opts:DAV_CH},
  {n:'Preferred Video Input',go:'T/pref',p:[24,25],what:'Which input goes out when both have a signal. HDMI is the default. With only SDI connected, the unit takes SDI.',opts:['HDMI','SDI']},
  {n:'Compression Profile',go:'T/prof',p:[24,29],what:'How the picture is compressed. Lock to Ref In on the receiver works only with Broadcast.',opts:['Broadcast','Ultra Low Latency']},
  {n:'Video Stream Bandwidth Cap',go:'T/mb',p:[6,24,25],what:'The most bandwidth that the picture may use. The factory value is 250 Mbps and the limit is 700. AJA advises 150 to 250 for HD and 400 to 500 for UHD and 4K.'},
  {n:'Ref Out Format',go:'T/ref',p:[7,24,25],what:'The format for the REF OUT connector. The list of connectors calls that output “for future use”.',opts:DAV_REF},
  {n:'Save',go:'T/save',p:[22,24],what:'Sends the changes to the unit.'}]},
 {id:'r',n:'AJA Config, 4K-R',what:'The settings of the receiver. Changes work after you press Save.',p:[27,28,29],items:[
  {n:'Video Codestream Status',go:'R/cs',p:[28,29],what:'The signal as it arrives over the network.'},
  {n:'Video Output Status',go:'R/out',p:[28,29],what:'What goes out on HDMI and SDI, with the state of the HDMI connection and the copy protection.'},
  {n:'Crop/Scale Selection',go:'R/crop',p:[28,29],what:'Makes a 4K picture as wide as UHD by cutting the sides, or makes UHD smaller to HD. The manual does not explain Auto and Native.',opts:DAV_CROP},
  {n:'SDR/HDR',go:'R/sdr',p:[7,28,29],what:'Auto passes on what the sender says. The other choices put your own HDR label on the output.',opts:['Auto','SDR','PQ','HLG']},
  {n:'Colorimetry',go:'R/col',p:[7,28,29],what:'The same for the colour space.',opts:['Auto','BT.709','BT2020']},
  {n:'Ref In and Lock to Ref In',go:'R/lock',p:[9,28,29],what:'Locks the timing of the output to the signal on REF IN. The checkbox is only there when a reference signal is connected. Its rate must match the video, and the sender must use Broadcast.'},
  {n:'Analog Selection',go:'R/aud',p:[28,29],what:'Which two of the eight sound channels you hear on the AUDIO OUT plugs.',opts:DAV_CH},
  {n:'Save',go:'R/save',p:[22,28],what:'Sends the changes to the unit.'}]},
 {id:'n',n:'Network View',what:'The first window of Dante Controller. It shows all Dante devices on the network.',p:[18,19,20],items:[
  {n:'Routing grid',go:'net/grid',p:[19,20,34],what:'Click the square where a transmit channel (top) and a receive channel (left) meet. A green tick means that the connection works. Click again to remove it.'},
  {n:'Video channel',go:'net/video',p:[34,35,36],what:'A picture can go to one receiver only, unless you make a multicast flow. A second receiver shows a red blocked icon.'},
  {n:'Audio channels',go:'net/audio',p:[34,39],what:'Eight channels that you route apart from the picture, also to other Dante devices.'},
  {n:'IR, Serial and USB channels',go:'net/aux',p:[40,41,42,43,44,45],what:'Remote control over the network, between any two units and in both directions.'},
  {n:'Device Info',go:'net/info',p:[20,21],what:'Names, models, versions, addresses and link speeds of all devices. Double-click a device to open its Device View.'},
  {n:'Clock Status, Network Status, Events',p:20,what:'Three more tabs. The manual names them but does not show them.'},
  {n:'Save Preset',p:[46,47],what:'The star icon. Saves the settings and routes of the devices that you choose in one file.'},
  {n:'Load Preset',p:[47,48,49],what:'File, Load Preset. You choose which settings go to which device, solve what does not fit, and press Apply.'}]},
 {id:'d',n:'Device View',what:'The window of one unit. Choose the unit in the list at the top.',p:[21,22,31],items:[
  {n:'Choose the unit',go:'dev/pick',p:[23,27],what:'Switches between the units without closing the window.'},
  {n:'Receive',go:'dev/rx',p:[60,61],what:'What this unit receives, from whom, and if a signal arrives. Unsubscribe ends the connection.'},
  {n:'Transmit',go:'dev/tx',p:[37,38],what:'What this unit sends, and its multicast flows. Delete removes a flow.'},
  {n:'Create Multicast',go:'dev/mc',p:[36,37,38],what:'Makes a flow that many receivers can take at the same time. Choose the channels and press Create.'},
  {n:'Rename Device',go:'dev/name',p:[31,32,33],what:'Up to 31 characters: letters, digits and a dash, but no dash at the start or the end. Each name may be used once. Renaming removes all connections of the unit.'},
  {n:'Sample Rate and Encoding',go:'dev/rate',p:21,what:'48 kHz and PCM 24.'},
  {n:'Device Latency',go:'dev/lat',p:21,what:'The delay of the unit. Only useful on the 4K-R.'},
  {n:'Audio/Video Sync',go:'dev/sync',p:21,what:'A slider for when the sound and the lips do not match. The picture of the 4K-R does not have it.'},
  {n:'Reset Device',go:'dev/boot',p:21,what:'Reboot starts the unit again. The manual does not explain Clear Config.'},
  {n:'Status, Latency, AJA Serial Config, AJA Support, Network Config',p:[21,24],what:'More tabs that the manual names but does not show.'}]},
 {id:'o',n:'Updates and problems',what:'Explained in the manual, not copied here.',p:[50,60],items:[
  {n:'Dante Updater',p:[50,51,52,53,54,55],what:'A program that updates the software of the units. It needs internet the first time.'},
  {n:'Name in red',p:[60,63],what:'The device has a problem with its IP address or is in failsafe mode. Double-click the name to read more.'},
  {n:'Blocked icon',p:60,what:'The picture already goes to another receiver without multicast, or nothing is connected to the 4K-T.'},
  {n:'IP addresses',p:[17,18,62,63],what:'The units get an address by themselves. The computer must be on the same network and also get its address automatically.'}]}];
