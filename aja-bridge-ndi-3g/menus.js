// AJA BRIDGE NDI 3G: every setting of the web page, with what it does and its page in the manual (v1.10).
const BN_PAT=['Bars 100%','Bars 75%','Ramp','Multi Burst','Line Sweep','Check Field','Flat Field','Multi Pattern','Black','White','Border','Linear Ramp','Slant Ramp','Zone Plate'],
 BN_BUF=[['Minimum','shortest delay, least stable'],['Low','short delay, less stable'],['Medium','medium delay, medium stability'],['High','long delay, stable'],['Maximum','longest delay, most stable']],
 BN_RECV=['Single-TCP','Auto','Reliable UDP','UDP','Multi-TCP'],BN_TC=['None','Auto','VITC1','VITC2','LTC','Time of day','UTC'],
 BN_PRE=[['Encode',['HD x16 SDI>NDI (Default)','4K x4 SDI>NDI','HD x8 SDI>NDI + V+K x4 SDI>NDI','HD x8 SDI>NDI + 4K x2 SDI>NDI']],['Decode',['HD x16 NDI>SDI','4K x4 NDI>SDI','HD x8 NDI>SDI + V+K x4 NDI>SDI','HD x8 NDI>SDI + 4K x2 NDI>SDI']],['Encode / Decode',['HD x8 SDI>NDI + HD x8 NDI>SDI','4K x2 SDI>NDI + 4K x2 NDI>SDI','V+K x4 SDI>NDI + V+K x4 NDI>SDI','4K x1, HD x4 SDI>NDI + 4K x2 NDI>SDI']],['Audio Domain',['NDI 0 dBFS (Default)','SMPTE -20 dBFS','EBU -14 dBFS']]];
const BN_MENUS=(()=>{const I=(go,n,what,p,...v)=>({go,n,what,p,...(v.length?{v}:{})}),pat=BN_PAT.map(n=>[n]);return [
{id:'io',n:'I/O',what:'The main screen: live pictures of all channels. Blue goes from SDI to NDI, orange from NDI to SDI.',p:[25,28],items:[
 I('io/tile','Video tile','One tile is one channel or group. Click it to select it: the frame turns light yellow. Double-click it to open its own screen.',[24,30]),
 I('io/dir','Direction button','Turns an engine around, from SDI to NDI or back. Two banks change together. It works only while the Video Setup tab is open.',[30,50,56]),
 I('io/mode','HD, V+K, 4K','How the four connectors of a bank work together: four HD channels, two pairs of video and key, or one 4K group. Shows only with the Video Setup tab open.',[61,62],['HD','four separate channels'],['V+K','two pairs of picture and key'],['4K','one 4K or UltraHD picture']),
 I('io/src','NDI source','Pick the NDI signal that this channel sends out on SDI. Select an orange tile first.',[67,68]),
 I('io/buf','Buffer','How much picture is stored before it goes out on SDI. More gives a steadier picture and a longer delay. Shows only for NDI to SDI, with the Video Setup tab open.',69,...BN_BUF)]},
{id:'sd',n:'Source/Destination',what:'Two tables: what each channel does now, and which NDI sources the unit finds on the network.',p:[31,33],items:[
 I('sd/map','Active Mapping','One row for each channel or group, with its direction, source, name and formats.',[31,32]),
 I('sd/src','Source Name','For an orange channel you choose the NDI source here.',[32,33]),
 I('sd/custom','Custom Name','Your own name for a channel, up to 45 characters. The tiles and the menu show it.',[32,38]),
 I('sd/scan','Scan Mode','How the unit looks for NDI sources.',37,['All Details','names, formats and status. Uses more of the network'],['Only Names','only the names. Lighter for the network'],['Off','stops looking']),
 I('sd/find','Search','Finds sources by any text in the list.',37),
 I('sd/net','NDI Network list','Green means the source is online, amber that it was there before. In Use shows which ones this unit receives.',[33,34]),
 I('sd/fav','Favorite','Click the star to mark a source. The star also shows in the upper table.',[32,38]),
 I('sd/recv','Receive Mode','In Advanced NDI Config. The way NDI signals come in. AJA found Single-TCP the most reliable.',[35,36],['Single-TCP','the default'],['Auto','Multi-TCP and UDP both on'],['Reliable UDP','only with NDI 5'],['UDP','for older NDI devices'],['Multi-TCP','uses several network paths']),
 I('sd/disc','Use Discovery Server','In Advanced NDI Config. Reads the list of sources from a separate server. That helps in networks with dozens or hundreds of sources.',[34,36]),
 I('sd/ip','Discovery Server IPs','In Advanced NDI Config. The address of that server. With NDI 5 or 6 you can fill in more, with a comma between them.',36)]},
{id:'ce',n:'Channel SDI>NDI',what:'The own screen of a blue channel. Double-click a tile, or click its name in the left column.',p:[44,59,60],items:[
 I('ce/en','Channel Enable','Off stops this channel, so nothing goes to the network. That saves capacity.',[56,57]),
 I('ce/fmt','Video formats','What comes in on SDI and what goes out as NDI. They are always the same.',[32,60]),
 I('ce/pix','Pixel Format','The colour depth of the NDI output.',[32,60],['8 Bit UYVY'],['16 Bit P216','not with NDI version 4']),
 I('ce/black','Blackout','Makes the picture black. The sound stays on.',60),I('ce/tp','Test Pattern','Sends a test picture instead of the input.',60),I('ce/pat','Pattern','Which test picture.',60,...pat),
 I('ce/mute','Mute','Turns the sound of this channel off.',60),I('ce/lvl','Reference Level','Makes quiet SDI sound louder for NDI.',[52,53,60],['0'],['+6'],['+10'],['+14'],['+20','20 dB louder']),
 I('ce/tc','Timecode','Which timecode goes along with the picture. Auto takes the first one it finds, in this order.',61,['None','ignore timecode'],['Auto'],['VITC1'],['VITC2'],['LTC'],['Time of day'],['UTC'])]},
{id:'cd',n:'Channel NDI>SDI',what:'The own screen of an orange channel.',p:[44,58,59],items:[
 I('cd/en','Channel Enable','Off stops this channel, so nothing leaves the SDI connector.',[56,57]),
 I('cd/fmt','Transport','Shows the frame rate family, the format that comes in, the format that goes out and the buffer.',58),
 I('cd/fs','NDIFrameSync','Steadies NDI signals with an uneven flow, such as NDI HX cameras and Teams meetings. Often used with the minimum buffer.',[58,69,70]),
 I('cd/black','Blackout','Makes the picture black.',58),I('cd/tp','Test Pattern','Sends a test picture instead of the source.',58),I('cd/pat','Pattern','Which test picture.',[58,59],...pat),
 I('cd/conv','Video Convert','What to do with a picture that is smaller than the output.',[32,59],['Actual','keep its size, with black around it'],['Scale','fill the frame']),
 I('cd/mute','Mute','Turns the sound of this channel off.',59),I('cd/lvl','Reference Level','Makes loud NDI sound softer for SDI.',[53,59],['0'],['-6'],['-10'],['-14'],['-20','20 dB softer']),
 I('cd/tc','Timecode','The way timecode counts on SDI. The unit writes it as VITC1, VITC2 and LTC.',59,['Non Drop'],['Drop'])]},
{id:'st',n:'Status',what:'The health of the unit, now and over the last minutes.',p:[38,39],items:[
 I('st/sys','System Health','How busy the processor and memory are, and three temperatures. The light in the menu takes the worst colour of these.',39),
 I('st/net','Network 1 and 2','Speed and use of both networks. The top light is green when a cable is connected and red when not. Received and Transmitted turn amber from 80% and red from 90%.',[39,78])]},
{id:'sy',n:'System Settings',what:'Name, clock, NDI version, network, updates and restart.',p:[27,40],items:[
 I('sy/name','System Name','The name of the unit on the network. Letters, digits and dashes, no spaces. The new name works after a restart.',[16,40]),
 I('sy/date','System Date / Time','Automatic takes the time from a time server. Manual lets you set it. The unit uses UTC until you choose a time zone.',[16,17,40,41]),
 I('sy/ndi','NDI Version','Choose NDI 4, 5 or 6, to match other NDI devices.',[8,41,42],['4'],['5'],['6','the default']),
 I('sy/log','Support Log','Makes a file for AJA support.',40),I('sy/res','Resources','Links to the product page and the support page of AJA, and a window with information.',43),
 I('sy/ref','Refresh App','Clears problems: resets all channels and the counters of lost frames. The outputs stop for a few seconds.',[43,78]),
 I('sy/restart','Restart','Restarts the unit.',43),I('sy/shut','Shutdown','Turns the unit off.',44),
 I('sy/net1','Network 1 (Media)','The addresses of the network that carries the NDI signals. You can also open this web page through it.',[14,42,43]),
 I('sy/net2','Network 2 (Control)','The addresses of the second network, only for control. It cannot carry video.',[14,42,43]),
 I('sy/upd','Update Software','Click Browse, pick the .ajas file and click Submit. The unit restarts by itself. Do not take the power off.',[18,19])]},
{id:'um',n:'User Management',what:'Change the password of the administrator.',p:[15,16,44],items:[
 I('um/pw','Change Password','Type the old password once and the new one twice, up to 22 characters. After that you sign in again.',[15,16,44])]},
{id:'lc',n:'Left column',what:'The menu, the list of channels and two panels with information.',p:[23,28],items:[
 I('lc/ch','Channels/Groups','Opens the own screen of a channel or group.',[28,44]),I('lc/conn','Connection','Name, serial number, software version and both network addresses.',28),I('lc/net','Network','Other AJA devices on the same network.',28)]},
{id:'mo',n:'Monitoring tab',what:'What you see on the I/O screen. Nothing here changes the real outputs.',p:[45,46],items:[
 I('mo/view','Video Display','Show all banks or only one.',[45,46]),I('mo/rate','Refresh Rate','How often the small pictures change. Lower it when the web page stutters. It starts at 75%.',46),
 I('mo/name','Name','Shows the name in each tile.',46),I('mo/edit','Edit','Lets you change names in the tiles.',47),
 I('mo/status','Status','Shows a small circle in each tile.',47,['X','blackout is on'],['T','test pattern is on'],['Green','somebody receives this NDI output'],['Red','this NDI output is live in a program']),
 I('mo/fd','Frame Drop','Counts lost frames. A number that keeps growing can mean that it is time for Refresh App.',47),
 I('mo/mc','Audio meter with 8 channels','The real sound of the selected channel.',48)]},
{id:'am',n:'Audio Monitor',what:'On the right of every tab. It changes only what you see and hear yourself.',p:[47,48,49],items:[
 I('am/met','Meters on or off','Shows or hides the meters next to the tiles. Off saves capacity.',48),I('am/spk','Speaker','Turns the sound of the USB sound card on or off. It works only on a screen connected to the unit itself.',48),
 I('am/pair','Pair of channels','Which two sound channels you see and hear.',[48,49])]},
{id:'vs',n:'Video Setup tab',what:'Direction and grouping of the banks, and the frame rate of the SDI outputs.',p:[49,50],items:[
 I('vs/dir','Direction button','Turns engine A (banks 1 and 2) or engine B (banks 3 and 4) around.',[49,50]),
 I('vs/mode','Bank mode','Four HD channels, two pairs of video and key, or one 4K group.',[50,61,62,64],['HD'],['V+K'],['4K']),
 I('vs/info','Channel information','The format and timecode of each channel.',[50,51]),
 I('vs/rate','SDI Output: frame rate','Which family of frame rates the SDI outputs use. A source from another family gives no SDI output, except between the two NTSC families: those are converted.',[51,52],['NTSC Int','24, 30, 60'],['NTSC Frac','23.98, 29.97, 59.94'],['PAL','25, 50']),
 I('vs/ref','SDI Output: reference','Free run, or in step with the signal on the reference connector.',52,['Freerun'],['Reference'])]},
{id:'as',n:'Audio Setup tab',what:'Sound level and mute of every channel.',p:[52,53],items:[
 I('as/lvl','Reference level','Louder for SDI to NDI, softer for NDI to SDI.',[52,53]),I('as/on','Sound on or off','The small switch under each channel.',52),
 I('as/max','Max Audio Channels','How many sound channels go along. Some NDI receivers have trouble with 16.',53,['2'],['8','the default'],['16'])]},
{id:'pr',n:'Presets tab',what:'Sets all banks at once.',p:[53,70],items:[
 I('pr/0','Encode','All banks from SDI to NDI.',53),I('pr/1','Decode','All banks from NDI to SDI.',53),I('pr/2','Encode / Decode','Banks 1 and 2 to NDI, banks 3 and 4 to SDI.',53),
 I('pr/3','Audio Domain','One sound level for all channels. SMPTE and EBU make NDI louder and SDI softer.',53)]},
{id:'ca',n:'Cabling tab',what:'A map of the connectors on the back. The ones of the selected tile light up.',p:54,items:[I('ca/map','Video Connections','Select a tile and see which cables belong to it.',54)]}]})();
