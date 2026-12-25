/* EVS XT2+. Facts: XT2+ hardware technical reference 10.05 (July 2011); screens: XT2+ configuration manual 11.01. */
{
const TR='https://www.easymanua.ls/evs/xt2plus/manual',CM='https://archive.org/details/manualzz-id-1317905';
EVSOLDDEV({k:'xt',name:'XT2+',coh:1,coax:'c',n:6,rs:6,title:'EVS XT2+ server',lo:0,
 intro:'EVS\'s replay server from before the XT3: it records without stopping and plays the clips back, also in slow motion. Turn the model, tap a connector to read what it is for, and try the setup screens.',
 manual:{url:TR,name:'XT2+ Hardware Technical Reference Manual (EVS)',date:'version 10.05, July 2011',word:'Manual',page:p=>typeof p=='string'?CM+'/page/n'+(+p.slice(1)+9):TR+'?p='+(p+8),note:'EVS\'s own manual, as shown page by page on easymanua.ls. Page numbers with a C are in the XT2+ Configuration Manual on archive.org.'},
 sources:[{n:'XT2+ Configuration Manual, version 11.01: the pages with a C',url:CM}],
 models:[{id:'v3x',n:'V3X video boards',box:{front:'xt2',rear:'xt2-v',U:6}},{id:'cohx',n:'COHX video boards',box:{front:'xt2',rear:'xt2-c',U:6}}],
 six:0,four:0,sig:'SD or HD SDI',
 has:{mvan:1,aes:['cohx'],da:['v3x'],an:1,rs232:1,xnet:1,h3x:0,sas:1,gbh:1,h3x:['v3x','cohx']},
 monc:'XLR',xs:'1485 Mbps',
 loop:'Marked LOOP, IN. The table of the video boards says that the spare input J9 is used for the loop. The manual does not explain more.',
 h3n:'Gigabit Ethernet 1 and 2',h3l:'GIGABIT ETHERNET 1, 2',h3:'Network ports to copy clips to storage, editing systems and other servers.',h3x:{warn:'Give the two ports addresses in different networks, and use switches that support jumbo frames.'},
 lan:'C25',hh:'6U, 265.9 mm',temp:'10 to 50 °C',watt:[['Current','8 A at 100 to 120 V, 4 A at 220 to 240 V']],
 casetxt:'A 6U metal case.',weight:[['Weight','35 kg with 6 disks, 37 kg with 12 disks']],
 P:{rear:[26,27],sdi:[26,27,49,56],mv:[26,27],aud:[26,27,11,32],dapin:32,anpin:33,audmon:[27,32],tc:27,vid:10,glk:54,st4:53,rsr:27,rs:[31,32],gpi:[28,29,30],rs232:[27,6],con:27,xnet:[33,34,36],loop:[27,56],sw:42,h3x:[27,39,42],sas:[27,72],inst:6,pw:9,psu:27,dims:[2,3],vent:10,env:9},
 inside:EVSOLDIN({slots:[45,46],list:'Slot 1 main computer, slots 2 to 4 video, slot 5 audio, slot 6 controller, slot 7 disks.',vb:'V3X or COHX',vp:[46,48,52,54],ap:65,hb:'HCTX',ht:'Runs the server and holds the XNet and gigabit connections.',hp:[66,67],xn:1,disks:'One set of 6 disks, two sets of 6 disks, or none.',dp:[69,71],xp:[72,73],mp:74}),
 gaps:['The first XT2, without the plus: only its configuration manual was found, not a hardware manual with its panels. So there is no model of it.','The rear drawings show most connectors only as holes. The kind of connector comes from the text of the manual where it says so.','The way the front door opens and the place of the boards behind it are not pictured, so the door stays closed on the model.','The configuration manual does not picture the monitoring pages of the running server, so they are not in the practice copy.'],
 unsure:['The network plugs: PC LAN and Gigabit Ethernet are drawn as large round holes. They got the round RJ45 shells that EVS draws on the XS.','Which analog audio plugs have pins and which have holes.','The keyboard connector: only a round hole is drawn.','How deep the connector panel and the power supplies sit inside the case.','The shape of the front door, cover and bottom bar in depth, and the holes in the sides. The front was measured from a photo, and the sides follow the XT3.'],
 modelNote:'The rear panels follow the drawings on pages 26 and 27, and the front the photo on page 1. The outside sizes are those of the 6U case that EVS also used for the XT3. EVS logos are left out.'});
}
