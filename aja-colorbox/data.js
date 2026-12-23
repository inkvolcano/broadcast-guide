/* AJA ColorBox: every setting on its web page. Source: ColorBox manual v3.0 (PDF page = printed page). n = name on the page, d = value at the start, r = [lowest, highest, step], free = the manual gives no range. */
const CB_DR_LIVE=['SDR BT.709 100 Nits','SDR Extended BT.709','PQ BT.2020 1000 Nits','PQ P3D65 1000 Nits','Hybrid Log Gamma BT.2100','HLG Extended BT.709','HLG Extended BT.2100','Sony SLog3 S-Gamut3','Sony SLog3 S-Gamut3 Cine','Sony SLog3 BT.2020','ARRI Log C Wide Gamut','ARRI LogC4 Wide Gamut 4','ARRI LogC4 Wide Gamut 4 WVO','Panasonic V-Log','RED Log3G10 Wide Gamut','Canon Log 2','Canon Log 3'];
const CB_TV=['SDR BT.709','HLG BT.2020','PQ BT.2020','Sony SLog3 BT.2020'];
const CB_PAT=['Off','Black','Color Bars 100%','Color Bars 75%','Color Bars SMPTE','Linear Ramp','Slant Ramp','Zone Plate','Quad Border','Circle','EBU HDR HLG Color Bars','BT.2111 HLG Narrow','BT.2111 PQ Narrow','BT.2111 PQ Wide','NBCU HLG Fancy BT.2111 Color Bars'];
const CB_M1=['LUT','Dynamic','Color Corrector','SMPTE Narrow to SMPTE FULL','SMPTE FULL to SMPTE Narrow','ARRI WVO to LogC4 Decoder'],CB_M3=['Matrix','Dynamic','ProcAmp','SMPTE Narrow to SMPTE FULL','SMPTE FULL to SMPTE Narrow'],CB_MD=['LUT','Dynamic'];
const CB_DIR=['HLG to SDR','SDR to HLG','HLG Compress','PQ to SDR','SDR to PQ','PQ Compress','HLG to PQ','PQ to HLG'];
// BBC table 2 to 4: [name, output, what, page]
const CB_BBC=[
['SDR Scene > HLG, #4-1a','HLG / BT.2020','For small SDR cameras with a normal, square-root-like curve. The picture gets the look of a real HLG camera. 100% white becomes 75% HLG, with no extra boost in the highlights.',49],
['SDR Scene > HLG Strict, #4-2a','HLG / BT.2020','Like #4-1a, for SDR cameras that follow the BT.709 curve to the letter. Such cameras lose detail in the shadows, which becomes visible after the conversion.',49],
['SDR Scene UpMap > HLG, #6-1a','HLG / BT.2020','For SDR cameras with a normal curve. The highlights get a small boost, so the picture sits closer to real HDR. 100% white becomes 79% HLG.',49],
['SDR Scene UpMap > HLG Strict, #6-2a','HLG / BT.2020','Like #6-1a, for SDR cameras that follow the BT.709 curve to the letter.',49],
['SDR Display > HLG, #3c','HLG / BT.2020','For SDR graphics. Keeps the look exactly as it was made. 100% white becomes 75% HLG.',49],
['SDR Display UpMap > HLG, #5c','HLG / BT.2020','For finished SDR programs. Keeps the look and gives the highlights a modest boost. 100% white becomes 82% HLG. Made to go together with #8c and #9c.',49],
['SDR BT.2020 Disp > HLG, #17c','HLG / BT.2020','For finished SDR programs in BT.2020 color. Keeps the look. 100% white becomes 75% HLG.',49],
['SDR BT.2020 Disp UpMap > HLG, #18c','HLG / BT.2020','For finished SDR programs in BT.2020 color, with a modest boost in the highlights. 100% white becomes 82% HLG.',50],
['PQ 1000 Nits Display > HLG, #1e','HLG / BT.2020','For finished PQ programs of 1000 nits. 1000 nits becomes 100% HLG.',50],
['PQ 4000 Nits Display > HLG, #2e','HLG / BT.2020','For finished PQ programs of 4000 nits. They are first brought down to 1000 nits, then converted to HLG.',50],
['S-Log3 100% Scene > HLG, #10a','HLG / BT.2020','For Sony S-Log3 cameras outside live work, with the 100% method. 100% input becomes 73% HLG.',50],
['S-Log3 200% Scene > HLG, #11a','HLG / BT.2020','For Sony S-Log3 cameras in live work, with the SR Live or 200% method. 200% input becomes 73% HLG.',50],
['HLG > SDR Scene, #12-1c','SDR / BT.709','Makes HLG match SDR cameras with a normal curve further on. The exact opposite of #6-1a. 75% HLG becomes 95%.',50],
['HLG > SDR Scene Strict, #12-2c','SDR / BT.709','Like #12-1c, for SDR cameras that follow the BT.709 curve to the letter. The exact opposite of #6-2a.',51],
['HLG > SDR Display CAM, #8c','SDR / BT.709','Based on how the eye sees color, so colors and dark parts look better after the conversion. The manual does not recommend it for live production, because converting back and forth loses more.',51],
['HLG > SDR Display Super, #9c','SDR / BT.709','Keeps colors, mid-tones and dark parts, and lets highlights go up to 105%. Best when the picture goes from SDR to HDR and back. Use #8c when something further on cuts off everything above 100%.',52],
['HLG > PQ 1000 Nits Display, #7c','PQ / BT.2020','Turns HLG into PQ. 100% HLG becomes 1000 nits.',52],
['HLG > SDR BT.2020 Disp Super, #21c','SDR / BT.2020','For special use, such as a bright SDR monitor with wide color on set.',52],
['SDR Scene>HLG>SDR Display, #22c','SDR / BT.709','Combines #4-1a and #9c. Lets a camera shader see the SDR picture that viewers at home get.',52]];
const CB_NBCU=[
['SDR > HLG DL, #1','HLG / BT.2020','For SDR recordings that you play back in an HLG program. Keeps the look (display light).',54],
['SDR > HLG SL, #2','HLG / BT.2020','For SDR cameras. Makes them match the look of HLG cameras (scene light).',54],
['HLG > SDR DL, #3','SDR / BT.709','For shading cameras in SDR and for the SDR program output. Brings HLG down to SDR.',54],
['SDR > PQ DL, #4','PQ / BT.2020','Turns SDR into PQ and keeps the SDR look.',54],
['PQ > SDR DL, #5','SDR / BT.709','Brings a PQ program down to SDR for transmission.',54],
['HLG 1000 > PQ, #7','PQ / BT.2020','Turns HLG into PQ without a visible change. 100% HLG becomes 1000 nits. There is no #6.',54]];
const CB_IT=['ARRI LogC3 (E1800)','ARRI LogC4','CanonLog2 CinemaGamut D55','CanonLog2 CinemaGamut D65','V-Log V-Gamut','Log3G10 REDWideGamutRGB','S-Log3 S-Gamut3','S-Log3 S-Gamut3.Cine','S-Log3 Venice S-Gamut3','S-Log3 Venice S-Gamut3.Cine'];
const CB_OT=['Rec.1886 Rec.709 - Display/ACES 1.0 - SDR Video','Rec.2100-HLG - Display/ACES 1.1 - HDR Video (1000 nits & Rec.2020 lim)','Rec.2100-PQ - Display/ACES 1.1 - HDR Video (1000 nits & Rec.2020 lim)','Rec.2100-PQ - Display/ACES 1.1 - HDR Video (2000 nits & Rec.2020 lim)','Rec.2100-PQ - Display/ACES 1.1 - HDR Video (4000 nits & Rec.2020 lim)'];
const CB_KEYS=[['Changing Modes',[['ctrl + 1','Put into <i>AJA Color</i> mode','pl/acp'],['ctrl + 2','Put into <i>Colorfront</i> mode','pl/cf'],['ctrl + 3','Put into <i>ORION-CONVERT</i> mode','pl/orion'],['ctrl + 4','Put into <i>BBC HLG LUTs</i> mode','pl/bbc'],['ctrl + 5','Put into <i>NBCU LUTs</i> mode','pl/nbcu']]],['Navigating Nodes',[['ctrl + [','Change the currently selected node to the <i>previous</i> node','kn/-1'],['ctrl + ]','Change the currently selected node to the <i>next</i> node','kn/1'],['ctrl + enter','Toggle on/off the currently selected node','kt'],['ctrl + space','Toggle on/off Bypass mode','byp']]],['Preview Tap',[['ctrl + 9','Change the Preview Tap to the <i>INPUT</i>','tap/in'],['ctrl + 0','Change the Preview Tap to the <i>OUTPUT</i>','tap/out']]]];
const R1=[-1,1,.01],R2=[0,2,.01],R5=[0,5,.01],ONOFF=['Off','On'];
const LG=(c,n)=>[['lift','Lift','the dark parts',R1,0],['gam','Gamma','the middle tones',R2,1],['gain','Gain','the bright parts',R5,1]];
const LGG=(pre,p)=>LG().flatMap(([k,N,w,r,d],j)=>['Master','Red','Green','Blue'].map((c,i)=>({k:pre+k+'mrgb'[i],n:`${c} ${N}`,what:`Changes ${w} of ${i?c.toLowerCase()+' only':'red, green and blue together'}.`,r,d,p:p?(j*4+i<2?40:41):37})));
const CAM=p=>(L=>p?[L[0],L[2],L[1]]:L)([{k:'exp',n:'Exposure',what:'Works as if more or less light reaches the camera.',r:[-4,4,.01],d:0,p:p||38},{k:'temp',n:'Color Temp',what:'Works as if the light in front of the camera becomes warmer or cooler.',r:[-10,10,.01],d:0,p:p?42:38},{k:'tint',n:'Tint',what:'Corrects the color tint that most neutral-density (ND) filters add.',r:[-16,16,.01],d:0,p:p?42:38}]);
// groups: id, name, page, what, items. go = id/k
const CB_SET=[
{id:'pl',n:'Color pipelines',p:[25,26],what:'The lower part of the page. It draws the way of the picture from input to output. Only one of the six pipelines works at a time.',items:[
 {k:'tabs',n:'Pipeline tabs',what:'Six ways to process color: AJA Color, Colorfront, ORION-CONVERT, BBC HLG LUTs, NBCU LUTs and ACES. The one you click works at once on the outputs. Switching takes a few seconds, so do not do it during a live show.',p:[25,26]},
 {k:'node',n:'Node',what:'One step in the processing. Click the box to see its settings on the right. The yellow line shows which node you chose.',p:26},
 {k:'sw',n:'On/off switch of a node',what:'Turns this step on or off. A blue box is on.',p:26},
 {k:'tap',n:'INPUT and OUTPUT',what:'Choose which picture you see in Video Preview: the picture that comes in, or the processed picture. Capture in the Frame Store takes the same one.',p:27},
 {k:'in',n:'Input triangle',what:'Shows the facts about the incoming picture on the right.',p:27},
 {k:'out',n:'Output triangle and HDMI sign',what:'Shows the facts and the settings of the SDI and HDMI outputs on the right.',p:[27,58]},
 {k:'byp',n:'Bypass',what:'Sends the picture from input to output without any color processing or overlay. Turns orange with "HW override" when somebody holds the SELECT button on the unit.',p:30}]},
{id:'top',n:'Main menu and side panes',p:[17,23],what:'The left column: the menu, the facts about this unit, alarms and other AJA devices. The round blue arrows open and close each part.',items:[
 {k:'prev',n:'Video Preview',what:'A small, slow picture to check that something comes in and that the processing works. Do not judge colors with it.',p:17},
 {k:'con',n:'Connection',what:'Name, serial number, software version and network address of this unit.',p:23},
 {k:'al',n:'Alarms',what:'Green "None" is good. Here you read a warning, such as Overtemp when the unit gets too hot.',p:23},
 {k:'net',n:'Network',what:'Other AJA devices in your network. Click a name to open the page of that device.',p:23}]},
{id:'lib',n:'Library',p:[15,18],what:'Keeps your files in the unit, also without power. Each tab has 16 places.',items:[
 {k:'tabs',n:'Library tabs',what:'1D LUTs, 3D LUTs and 3x3 Matrix are for the AJA Color pipeline. AMF is for ACES. Images and Overlays work in all pipelines.',p:18},
 {k:'row',n:'File in the library',what:'Click a file to see its details. A small blue number before it tells which node uses it.',p:19},
 {k:'imp',n:'Import',what:'Loads a file from your computer into this place.',p:[15,19]},
 {k:'exp',n:'Export',what:'Saves the file on your computer. You can load it into another ColorBox.',p:[15,19]},
 {k:'del',n:'Delete',what:'Removes the file from the unit.',p:19}]},
{id:'pre',n:'Presets',p:[16,19],what:'Each pipeline has 10 presets. A preset keeps the files, corrections and on/off switches of that pipeline, and also Bypass, the overlay and the Frame Store.',items:[
 {k:'rec',n:'Recall',what:'Uses this preset now. FP 00 brings back the factory settings.',p:[16,19]},
 {k:'sto',n:'Store',what:'Saves the current setup in this preset.',p:[16,19]},
 {k:'imp',n:'Import a preset',what:'Loads a preset file from your computer.',p:19},
 {k:'exp',n:'Export a preset',what:'Saves the preset as a file on your computer.',p:19},
 {k:'del',n:'Delete a preset',what:'Empties this preset.',p:19},
 {k:'start',n:'Startup Preset',what:'The preset that the unit loads by itself when it starts. It belongs to the pipeline that was chosen when the power went off. Handy when somebody else sets up the box.',p:[16,19]}]},
{id:'fs',n:'Frame Store',p:[29,30],what:'Holds a still picture or a test pattern. Turn it on and it takes the place of the input. All pipelines share it. While it is on there is no overlay.',items:[
 {k:'test',n:'Test Pattern',what:'Puts one of 14 test patterns in the Frame Store.',ty:'s',o:CB_PAT,d:'Off',p:29},
 {k:'fmt',n:'Output Format',what:'The format of the still picture. Auto follows the input. The manual shows only Auto.',ty:'s',o:['Auto'],d:'Auto',p:29},
 {k:'rng',n:'RGB Range',what:'The value range of the still picture. The manual shows only Auto. The blue text tells what is in use now.',ty:'s',o:['Auto'],d:'Auto',p:29},
 {k:'conv',n:'Video Convert',what:'What happens to a still picture of another size. The manual shows only Actual and does not explain it.',ty:'s',o:['Actual'],d:'Actual',p:29},
 {k:'name',n:'File Name',what:'The name for the picture that you capture.',ty:'t',d:'',p:29},
 {k:'type',n:'File Type',what:'The kind of file for a captured picture.',ty:'s',o:['TIFF','PNG','JPEG'],d:'TIFF',p:[29,71]},
 {k:'cap',n:'Capture Input or Capture Output',what:'Takes a still from the picture and puts it in the library. The INPUT and OUTPUT buttons choose which one. An overlay can come along in the output picture.',p:[15,27]},
 {k:'rec',n:'Recall',what:'Loads the image that you clicked in the list. Then turn the Frame Store node on to send it out.',p:24}]},
{id:'ov',n:'Overlay',p:[27,28],what:'Puts text or a graphic over the picture on the outputs. All pipelines share it.',items:[
 {k:'ut',n:'User Text',what:'Two lines of your own text, for example the camera name or the lens.',ty:'c',d:0,p:28},
 {k:'l1',n:'Line 1',what:'The first line of your own text.',ty:'t',d:'Line One',p:28},{k:'l2',n:'Line 2',what:'The second line of your own text.',ty:'t',d:'Line Two',p:28},
 {k:'in',n:'Input information',what:'Shows format, range, HDR and bit depth of the incoming picture. The unit reads them from the signal (VPID).',ty:'x',p:28},
 {k:'out',n:'Output information',what:'Shows format, range, HDR and bit depth of the outgoing picture.',ty:'x',p:28},
 {k:'tc',n:'Timecode',what:'Shows if the picture carries timecode. The manual shows only the choice Off, so the name "On" is ours.',ty:'s',o:ONOFF,d:'Off',p:28},
 {k:'cc',n:'Closed Caption',what:'Shows if the picture carries closed captions. The manual shows only the choice Off, so the name "On" is ours.',ty:'s',o:ONOFF,d:'Off',p:28},
 {k:'pc',n:'Pipeline Config',what:'Shows how the pipeline is set up. The manual shows only the choice Off, so the name "On" is ours.',ty:'s',o:ONOFF,d:'Off',p:28},
 {k:'loc',n:'Location',what:'Where the text is on the picture. The manual shows only Bottom Center.',ty:'s',o:['Bottom Center'],d:'Bottom Center',p:28},
 {k:'uo',n:'User Overlay',what:'Shows your own PNG picture, such as frame lines or a logo. Tick it after you have loaded the file with Recall. For a still with the overlay in it, tick this before you turn on the Frame Store.',ty:'c',d:0,p:[24,28]},
 {k:'rec',n:'Recall',what:'Loads the overlay that you clicked in the list. PNG, up to 4096 x 2160. It scales to your picture by itself.',p:28}]},
{id:'out',n:'SDI and HDMI outputs',p:[58,59],what:'Click the output triangle or the HDMI sign. The two outputs can have a different size.',items:[
 {k:'cs',n:'Color Space',what:'The color format of both outputs. It also sets the bit depth on SDI: YCbCr is 10 bit, RGB is 12 bit.',ty:'s',o:['Auto','4:2:2 YCbCr','4:4:4 RGB'],d:'Auto',p:59},
 {k:'sf',n:'SDI Video Format',what:'Follow Input leaves the size alone. 2K/1080p makes 4K into 2K, or UltraHD into 1080p. Other formats do not change.',ty:'s',o:['Follow Input','2K/1080p'],d:'Follow Input',p:58},
 {k:'hf',n:'HDMI Video Format',what:'The same choice for HDMI. So SDI can stay UltraHD while a small HDMI monitor gets 1080p.',ty:'s',o:['Follow Input','2K/1080p'],d:'Follow Input',p:58},
 {k:'hb',n:'HDMI Bit Depth',what:'Auto looks at the input and at what the monitor can take.',ty:'s',o:['Auto','8-bit','10-bit','12-bit'],d:'Auto',p:59},
 {k:'cr',n:'4K/2K Crop',what:'For HDMI only. Cuts the sides of a 4096 or 2048 wide picture, so it fits a UltraHD or HD monitor without scaling. Auto decides by the monitor and always crops 2K.',ty:'s',o:['Auto','Off','On'],d:'Auto',p:59}]},
{id:'ctl',n:'System Settings: Controls',p:[31,32],what:'These settings tell the unit what your LUTs expect. They count only in the AJA Color and ACES pipelines and are gray in the others.',items:[
 {k:'ic',n:'In Colorspace',what:'The colors of the incoming picture.',ty:'s',o:['BT.709','BT.2020'],d:'BT.709',p:32},
 {k:'oc',n:'Out Colorspace',what:'The colors of the outgoing picture.',ty:'s',o:['BT.709','BT.2020'],d:'BT.709',p:32},
 {k:'ir',n:'In Range',what:'Full uses all values, 0 to 1023 in 10 bit. Narrow uses 64 to 940. It must match the way your LUT was made.',ty:'s',o:['SMPTE Full','SMPTE Narrow'],d:'SMPTE Full',p:32},
 {k:'or',n:'Out Range',what:'The same choice for the outgoing picture.',ty:'s',o:['SMPTE Full','SMPTE Narrow'],d:'SMPTE Full',p:32},
 {k:'tc',n:'Transfer Characteristic',what:'The label that monitors read from the signal: SDR, HLG or PQ. It does not change the picture itself.',ty:'s',o:['SDR','HLG','PQ'],d:'SDR',p:32}]},
{id:'net',n:'System Settings: Network',p:[20,21],what:'The network address of the unit. On a new unit you set it with the eMini-Setup program over USB.',items:[
 {k:'type',n:'IP Address Type',what:'DHCP: the network gives an address. Static: you fill it in yourself. If DHCP finds nothing, the unit uses the last fixed address, or one that starts with 169.254.',ty:'s',o:['DHCP','Static'],d:'DHCP',p:20},
 {k:'ip',n:'IP Address',what:'The address that you type in the web browser to open this page.',ty:'t',d:'10.8.250.10',p:20},
 {k:'mask',n:'Subnet Mask',what:'Must fit your network. From the factory it is 255.255.255.0.',ty:'t',d:'255.255.0.0',p:20},
 {k:'gw',n:'Gateway',what:'The address of the router. Without a good one the unit does not see other ColorBoxes.',ty:'t',d:'10.8.0.2',p:21},
 {k:'d1',n:'Primary DNS',what:'The server that finds addresses by name.',ty:'t',d:'10.0.0.8',p:21},{k:'d2',n:'Secondary DNS',what:'The spare server for names.',ty:'t',d:'10.0.0.12',p:21},{k:'ds',n:'DNS Search Path',what:'The domain where the unit looks for names.',ty:'t',d:'aja.com',p:21},
 {k:'st',n:'Ethernet Status',what:'The hardware address (MAC) and the speed of the connection. The manual does not explain the LLDP lines.',p:21},
 {k:'wifi',n:'Wi-Fi Control',what:'Control over WiFi with a USB stick of another brand. AJA lists the Linksys WUSB6300 and the Netgear A7000. Follow the instructions of the stick to fill in the network.',ty:'s',o:ONOFF,d:'Off',p:[21,72]},
 {k:'upnp',n:'UPnP Host',what:'Enable makes the unit visible in the network list of Windows.',ty:'s',o:['Enable','Disable'],d:'Enable',p:21}]},
{id:'fw',n:'System Settings: Firmware',p:[13,21],what:'Shows which software is inside and installs a new version.',items:[
 {k:'up',n:'Update',what:'Choose the file from AJA with Browse, click Submit and restart when the page asks for it. If an update fails, start in Safeboot: hold SELECT for five seconds while you turn the power on.',p:[13,14]},
 {k:'ver',n:'System Versions',what:'The versions of the color engines inside.',p:21}]},
{id:'sys',n:'System Settings: System',p:[12,22],what:'Name, licenses and restart.',items:[
 {k:'name',n:'System Name',what:'Give the unit a clear name. You see it in the network list of other AJA devices.',p:22},
 {k:'res',n:'Product, Support and About',what:'Product and Support open the AJA website. About shows a small window about the unit.',p:22},
 {k:'id',n:'Identify',what:'Makes the STATUS light on the unit flash blue, so you can find it between others.',ty:'s',o:['Disable','Enable'],d:'Disable',p:22},
 {k:'rs',n:'Restart',what:'Starts the unit again.',p:22},
 {k:'lic',n:'Licensing',what:'Load the license file that you bought for this serial number. Do not rename the file. Without a license, ORION-CONVERT, BBC HLG LUTs and parts of Colorfront put a watermark in the picture, so you can try them first. Turn the power off and on afterwards.',p:[12,13]}]},
{id:'sc',n:'System Settings: Shortcuts',p:[22,23],what:'Keys that work faster than the mouse.',items:[{k:'keys',n:'Shortcuts',what:'Hold Ctrl and press the key. In this copy you click the line instead, because your browser uses some of these keys itself.',p:23}]},
{id:'um',n:'User Management',p:25,what:'A login for the web page.',items:[
 {k:'auth',n:'Authentication',what:'Enabled asks for a name and password each time. From the factory both are "admin". It is a light protection only.',ty:'s',o:['Disabled','Enabled'],d:'Disabled',p:25},
 {k:'pw',n:'Change Password',what:'Type the old password once and the new one twice.',p:25}]},
{id:'acp',n:'AJA Color',p:[31,34],what:'Seven nodes in a row: 1D LUT, 3x3 Matrix, 1D LUT, 3D LUT, 1D LUT, 3x3 Matrix, 1D LUT. You load your own files.',items:[
 {k:'m1',n:'1D LUT: Mode',what:'What this node does: use a LUT file, take a live LUT from a program, work as a color corrector, change the value range, or decode wireless ARRI Alexa 35 pictures.',ty:'s',o:CB_M1,d:'LUT',p:[32,60]},
 {k:'m3',n:'3x3 Matrix: Mode',what:'Use a matrix file, take a live one from a program, work as a proc amp, or change the value range.',ty:'s',o:CB_M3,d:'Matrix',p:33},
 {k:'md',n:'3D LUT: Mode',what:'LUT uses a file. Dynamic lets a program such as Pomfort Livegrade or Assimilate Live Looks change the look live over the network.',ty:'s',o:CB_MD,d:'LUT',p:34},
 {k:'pick',n:'File list',what:'Click a file to load it into this node. It works as soon as the node is on.',p:24},
 {k:'clear',n:'Clear',what:'Takes the file out of this node. It stays in the library.',p:24}]},
{id:'cc',n:'Color Corrector',p:33,what:'Corrects red, green and blue apart. In AJA Color it is a mode of the 1D LUT nodes. BBC HLG LUTs and NBCU LUTs have it as node RGB CC.',items:['Red','Green','Blue'].flatMap(c=>[{k:c[0]+'g',n:c+' Gain',what:`Changes the bright parts of ${c.toLowerCase()}.`,r:[0,1.5,.01],d:1,p:33,free:1},{k:c[0]+'b',n:c+' Black (IRE)',what:`Changes the black level of ${c.toLowerCase()}.`,r:[-50,50,.1],d:0,p:33,free:1},{k:c[0]+'y',n:c+' Gamma',what:`Changes the middle tones of ${c.toLowerCase()}.`,r:[-1,1,.01],d:0,p:33,free:1}])},
{id:'pa',n:'ProcAmp',p:[33,34],what:'Corrects the whole picture. In AJA Color it is a mode of the 3x3 Matrix nodes. BBC HLG LUTs and NBCU LUTs have it as a node.',items:[
 {k:'g',n:'Gain',what:'Makes the whole picture brighter or darker.',r:[0,1.5,.01],d:1,p:33,free:1},{k:'b',n:'Black (IRE)',what:'Lifts or lowers the black level.',r:[-50,50,.1],d:0,p:33,free:1},{k:'h',n:'Hue (degrees)',what:'Turns all colors around the color circle.',r:[-180,180,1],d:0,p:33,free:1},{k:'s',n:'Sat',what:'More or less color. At 0 the picture is black and white.',r:[0,1.5,.01],d:1,p:33,free:1}]},
{id:'cf',n:'Colorfront',p:[35,43],what:'Converts between SDR and HDR by how the eye sees color. Tell it what comes in and what must go out.',items:[
 {k:'mode',n:'Mode',what:'TV is made for television. Live also knows camera log formats and needs a license. SDR to Dolby Vision Preview shows an SDR grade as HDR and needs a license too.',ty:'s',o:['TV','Live','SDR to Dolby Vision Preview'],d:'TV',p:[36,38,42]},
 {k:'in',n:'TV: Dyn Range&Gamut IN',what:'What comes in: SDR, HLG, PQ or Sony S-Log3. S-Log3 needs a license.',ty:'s',o:CB_TV,d:'SDR BT.709',p:36},
 {k:'out',n:'TV: Dyn Range&Gamut OUT',what:'What must go out. PQ BT.2020 ConstrainP3 keeps the colors within P3.',ty:'s',o:[...CB_TV.slice(0,3),'PQ BT.2020 ConstrainP3',CB_TV[3]],d:'SDR BT.709',p:36},
 {k:'lin',n:'Live: Dyn Range&Gamut IN',what:'What comes in. Live mode also knows the log formats of Sony, ARRI, Panasonic, RED and Canon.',ty:'s',o:CB_DR_LIVE,d:CB_DR_LIVE[0],p:39},
 {k:'lout',n:'Live: Dyn Range&Gamut OUT',what:'What must go out.',ty:'s',o:[0,1,2,3,4,5,6,7,9,10,11].map(i=>CB_DR_LIVE[i]),d:CB_DR_LIVE[0],p:39},
 {k:'eng',n:'Colorfront Engine',what:'Adjust uses your own corrections. Default ignores them but remembers them, so you can compare quickly.',ty:'s',o:['Default','Adjust'],d:'Default',p:[37,40]},
 {k:'reset',n:'Reset',what:'Puts all corrections back to neutral. You cannot undo it.',p:[37,40,43]}]},
{id:'tv',n:'Colorfront TV corrections',p:[37,38],what:'These appear when Colorfront Engine is on Adjust. They need a license.',items:[
 {k:'bri',n:'Brightness',what:'Makes the whole picture brighter or darker. Colors stay the same and highlights do not clip.',r:R1,d:0,p:37},
 {k:'hi',n:'Highlight',what:'Changes the part from middle tones to highlights. Often used together with Brightness.',r:R1,d:0,p:37},
 {k:'sh',n:'Super Highlight',what:'Changes only the very brightest parts.',r:R1,d:0,p:37},
 {k:'col',n:'Colorfulness',what:'Makes colors look stronger or weaker. The middle is the ideal match for the eye.',r:R1,d:0,p:37},
 {k:'cc',n:'Color Corrector',what:'Opens Lift, Gamma, Gain and Saturation. This one is separate from the other color correctors.',ty:'s',o:ONOFF,d:'Off',p:37},
 ...LGG('').map(i=>({...i,when:'cc'})),{k:'sat',n:'Saturation',what:'More or less color.',r:R2,d:1,p:37,when:'cc'},
 {k:'cam',n:'Camera Correction',what:'Opens Exposure, Color Temp and Tint.',ty:'s',o:ONOFF,d:'Off',p:38},...CAM().map(i=>({...i,when:'cam'})),
 {k:'rt',n:'Roundtrip',what:'Use it only when SDR becomes HDR and later SDR again. Colors then return exactly on the vectorscope, but look a little less ideal. Leave it off otherwise.',ty:'s',o:ONOFF,d:'Off',p:38},
 {k:'cl',n:'Clamp to Legal',what:'Brightness can reach 108%. On keeps it at 100% at most, without hard clipping.',ty:'s',o:ONOFF,d:'Off',p:38}]},
{id:'live',n:'Colorfront Live corrections',p:[39,42],what:'Live mode for live broadcast. It needs a license.',items:[
 {k:'sp',n:'SDR Preview',what:'Shows an HDR output as SDR, so you can compare on one monitor. Leave it off during a show. Works only when the output is PQ or HLG.',ty:'s',o:ONOFF,d:'Off',p:39},
 {k:'hdr',n:'HDR Amount',what:'How strongly the engine opens up or closes the brightness and color.',r:R1,d:0,p:40},{k:'amb',n:'Amb Light Comp',what:'Corrects for a dark or bright room, for example a big screen in a sunny stadium.',r:R1,d:0,p:40},
 {k:'log',n:'HDR Log Look',what:'From dramatic, like cinema (0), to television (1). Works only when the input is a camera log format.',r:[0,1,.01],d:.5,p:40},{k:'soft',n:'SDR Softness',what:'How the highlights of an SDR picture are spread over the HDR range. Works only when the input is SDR.',r:[0,1,.01],d:0,p:40},
 ...LGG('',1),{k:'sat',n:'Saturation',what:'More or less color. At 0 the picture is black and white.',r:R2,d:1,p:41},...CAM(41),
 {k:'nit',n:'PQ Output Nit Level',what:'The highest brightness of a PQ output. Everything above it is brought down softly.',r:[48,4000,1],d:1000,p:42},
 {k:'p3',n:'P3 Colorspace Clamp',what:'Keeps the colors of a PQ output within P3.',ty:'s',o:ONOFF,d:'Off',p:42},
 {k:'b24',n:'BT.2408 Mode',what:'Follows the ITU advice: SDR white becomes 203 nits in HDR, which is 75% in HLG or 58% in PQ. 0 is off, 1 is fully on. Works between SDR and HDR only.',r:[0,1,.01],d:0,p:42}]},
{id:'dv',n:'SDR to Dolby Vision Preview',p:[42,43],what:'Shows how an SDR grade will look as Dolby Vision HDR. The unit does not make Dolby Vision metadata.',items:[
 {k:'hl',n:'Highlights',what:'How bright the brightest parts become: Low 300, Mid 600, High 1000 nits.',ty:'s',o:['Low','Mid','High'],d:'Mid',p:43},{k:'con',n:'Contrast',what:'Low makes blacks and whites softer. High makes them stronger.',ty:'s',o:['Low','Mid','High'],d:'Mid',p:43},{k:'by',n:'Bypass',what:'Works like turning the Colorfront node off.',ty:'s',o:ONOFF,d:'Off',p:43}]},
{id:'or',n:'ORION-CONVERT',p:[44,47],what:'Calculates the conversion between SDR and HDR instead of using a table. It needs a license.',items:[
 {k:'k1',n:'Pre: Knee',what:'The level where compression or expansion starts in the incoming picture.',r:[0,100,1],d:100,p:45},{k:'a1',n:'Pre: Amount',what:'How strong it is. 0 does nothing. 1 flattens everything above the knee.',r:[0,1,.01],d:0,p:45},
 {k:'dir',n:'Conversion direction',what:'What goes in and what comes out. Turn the direction around and the two knees change places, so you get the exact opposite.',ty:'s',o:CB_DIR,d:'HLG to SDR',p:45},
 {k:'mode',n:'Mode',what:'Display Light keeps the look as it was made, for example for graphics. Scene Light makes one camera match another.',ty:'s',o:['Display Light','Scene Light'],d:'Display Light',p:[45,46]},
 {k:'hr',n:'HDR Ref (IRE)',what:'The HDR level that must match SDR Ref. At the start 75% HLG becomes exactly 100% SDR.',nr:[1],d:75,p:46},{k:'sr',n:'SDR Ref (IRE)',what:'The SDR level that must match HDR Ref.',nr:[1],d:100,p:46},
 {k:'pk',n:'HDR Peak (nits)',what:'The brightest point of the HLG display that the calculation assumes. Normally 1000. Scene Light does not use it.',nr:[1],d:1000,p:46},
 {k:'gc',n:'Gamma Comp',what:'An extra correction of the middle tones between SDR and HDR.',ty:'c',d:0,p:46},
 {k:'k2',n:'Post: Knee',what:'The level where compression or expansion starts after the conversion. 50 means 50% IRE.',r:[0,100,1],d:100,p:46},{k:'a2',n:'Post: Amount',what:'How strong it is. 0 does nothing. 1 flattens everything above the knee.',r:[0,1,.01],d:0,p:46},
 {k:'cl',n:'Clamping',what:'Cuts off values that are too low or too high. -7 to 109 IRE is what SDI allows. -5 to 105 IRE is what the EBU prefers.',ty:'s',o:['Unclamped','Clip sub-blacks','-7 to 109 IRE','-5 to 105 IRE','0 to 100 IRE'],d:'-7 to 109 IRE',p:47},
 {k:'reset',n:'Reset Sliders',what:'Puts the sliders back to their starting values.',p:47}]},
{id:'bbc',n:'BBC HLG LUTs',p:[48,52],what:'19 ready conversions to and from HLG by the BBC, version 1.7. They need a license. Scene matches cameras, Display keeps the look.',items:CB_BBC.map((b,i)=>({k:''+i,n:b[0],what:b[2],p:b[3]}))},
{id:'nbcu',n:'NBCU LUTs',p:[53,54],what:'Six ready conversions by NBCUniversal. You need no license. DL is display light, SL is scene light.',items:CB_NBCU.map((b,i)=>({k:''+i,n:b[0],what:b[2],p:b[3]}))},
{id:'aces',n:'ACES',p:[54,58],what:'Reads the color recipe of a film production from an ACES Metadata File (AMF).',items:[
 {k:'pick',n:'AMF file list',what:'Click a file to use it. The details show which camera format and which monitor it is for. Not every AMF file works. The page warns you if one does not.',p:[55,56]},
 {k:'wvo',n:'ARRI WVO to LogC4 Decoder on Input',what:'Turn it on when the picture comes from an ARRI Alexa 35 over a wireless link with WVO.',ty:'c',d:0,p:[56,60]},
 {k:'it',n:'Input Transform',what:'Uses another camera format than the one in the AMF file. Without an AMF file you must set this one and the Output Transform.',ty:'s',o:['',...CB_IT],d:'',p:57},
 {k:'ot',n:'Output Transform',what:'Uses another monitor format than the one in the AMF file.',ty:'s',o:['',...CB_OT],d:'',p:[57,58]}]},
{id:'em',n:'eMini-Setup program',p:[61,66],words:1,what:'A free program for Windows and Mac. It sets the network address over the USB cable. This copy does not include it.',items:[
 {k:'net',n:'Network tab',what:'Set IP Address Type, IP Address, Subnet Mask, Gateway and UPnP Host. Click Apply to use them.',p:65},{k:'web',n:'Open Web Page',what:'Opens the web page of the ColorBox in your browser.',p:66},{k:'info',n:'Info tab',what:'Change the name of the unit, or turn off the login when you forgot the password.',p:66},{k:'fac',n:'Revert to Factory Settings',what:'In the File menu. Brings back the factory settings.',p:64}]}];
const CB_MENUS=CB_SET.map(g=>({n:g.n,what:g.what,p:g.p,items:g.items.map(i=>({n:i.n,...(g.words?{}:{go:g.id+'/'+i.k}),p:i.p,what:i.what+(i.r&&!i.free?` From ${i.r[0]} to ${i.r[1]}, normally ${i.d}.`:'')+(i.free?' The manual gives no range.':''),...(i.o?{opts:i.o.filter(x=>x)}:{})}))}));
if(typeof module!='undefined')module.exports={CB_SET,CB_MENUS};
