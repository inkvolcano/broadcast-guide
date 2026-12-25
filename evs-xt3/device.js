/* EVS XT3. Facts: XT3 hardware technical reference 14.00 (June 2015); setup and configuration screens: configuration manual 11.01; monitoring pages (M): configuration manual 14.00. */
{
const A='https://archive.org/details/manualzilla-id-',TR=A+'5920956',C1=A+'5805690',C2=A+'5644595';
EVSOLDDEV({k:'xt',name:'XT3',n:6,rs:6,xrec:1,title:'EVS XT3 server',lo:0,
 intro:'EVS\'s replay server in SD, HD and 1080p: it records without stopping and plays the clips back, also in slow motion. Turn the model, tap a connector to read what it is for, and try the setup screens.',
 manual:{url:TR,name:'XT3 Hardware Technical Reference Manual (EVS)',date:'version 14.00, June 2015',word:'Manual',page:p=>typeof p=='string'?(p[0]=='M'?C2:C1)+'/page/n'+(+p.slice(1)+9):TR+'/page/n'+(p+9),note:'EVS\'s own manual, in the public library of archive.org. Page numbers with a C are in the configuration manual 11.01, and with an M in the configuration manual 14.00.'},
 sources:[{n:'XT3 Configuration Manual, version 11.01: the pages with a C',url:C1},{n:'XT3 Configuration Manual, version 14.00: the pages with an M',url:C2}],
 models:[{id:'u6',n:'6U case, six codec modules',box:{front:'xt3',rear:'xt3-6',U:6}},{id:'u4',n:'4U case, four codec modules',box:{front:'xt3',rear:'xt3-4',U:4}}],
 six:['u6'],four:['u4'],sig:'SD, HD or 3G-SDI',
 has:{mvin:1,mvan:1,da:['u6'],madi:1,an:['u6','u4'],rs232:1,xnet:1,gbe:1,h3x:['u6'],sas:1,led:['u6','u4'],m3:1},
 monc:'XLR on the 6U case, DA-15 on the 4U case',xs:'1485 or 2970 Mbps',
 loop:'Sends the first program output (PGM1) back into the first recorder (REC1), for the internal loop function.',
 h3n:'GbE-1 and GbE-2 (covered)',h3:'Two network ports that EVS covered with a cap. The manual says that you cannot use them.',
 lan:'C25',hh:'265.9 mm (6U) or 177 mm (4U)',temp:'10 to 45 °C',watt:[['Power','At most 400 W (6U)'],['Current','At most 1.7 A at 230 V, 3.6 A at 115 V']],
 casetxt:'A 6U or a 4U metal case, 675 mm deep without the handles of the power supplies.',weight:[['Weight','4U with 6 disks: 31 kg. 6U: 35 to 39 kg']],
 P:{rear:[47,54],sdi:[48,55,85,86],mv:[51,58,112],mvin:58,aud:[49,50,56,16],dapin:61,anpin:62,audmon:[53,58,63],tc:[51,56],vid:14,glk:84,st4:84,rsr:[52,57],rs:64,gpi:[51,58,77,78,79],rs232:[51,57],con:[51,57],xnet:[51,58,67,68],loop:[51,57],sw:74,gbe:[52,58],gbr:74,h3x:53,sas:[53,57,107],inst:46,pw:12,psu:54,led:[47,54],dims:[6,8],vent:46,env:13},
 mon:it=>({n:'Monitoring',p:'M295',what:'Pages with the state of the running server, from the configuration manual 14.00. They are only on the screen of the server.',items:[
  it('General information','Version, serial number, number of clips, and commands.','M296',{go:'m1',at:'page 1',k:'serial number version clips count'}),
  it('Timecode status','Shows if the reference and the timecode are good, and when a jump in the timecode counts.','M301',{go:'m3',at:'page 3',k:'genlock ltc drift lost sync'}),
  it('Timecode monitoring','Shows the timecode of every recorder.','M303',{go:'m4',at:'page 4',k:'ltc vitc'}),
  it('Log management','Chooses how much each part of the software writes to its log file.','M304',{go:'m5',at:'page 5',k:'support debug'}),
  it('XNet network, page 1','Shows the servers on the network. Red text means that more than 90% of the network is in use.','M306',{go:'x1',at:'SHIFT + F4',k:'other servers connected overload'}),
  it('XNet network, page 2','Counts network errors per server.','M308',{go:'x2',at:'SHIFT + F4, right arrow',k:'crc cplk frm cable error'})]}),
 inside:EVSOLDIN({slots:[81],list:'6U: slot 1 main computer, slots 2 to 4 video, slot 5 audio, slot 6 controller, slot 7 disks. 4U: slot 1 main computer, slots 2 and 3 video, slot 4 audio, slot 5 controller, slot 6 disks.',vb:'V3X',vp:[82,83,84,85],ap:99,hb:'H3X or H3XP',ht:'Runs the server and holds the XNet connection.',hp:[100,101,102,103],xn:1,disks:'One set of 6 disks, two sets of 6 disks, or none.',dp:106,xp:[107,108],mp:110}),
 gaps:['The XT3 was also sold with 2 or 4 codec modules in the 6U case, and with 2 in the 4U case. This model shows the full versions.','The manual lists other audio connectors for the same place: XLR, BNC or DA-15. The 6U model shows DA-15 with MADI, and the 4U model MADI with analog, as in the two large drawings.','The way the front door opens and the place of the boards behind it are not pictured, so the door stays closed on the model.','Page 2 of the monitoring screens (disks) is not in the practice copy, and neither are the clip and playlist pages of the running server.'],
 unsure:['How deep the connector panel and the power supplies sit inside the case. The rear drawings show no depth.','The front of the 4U case: the name and the switch were placed as on the photo of the 6U server.','The shape of the front door, cover and bottom bar in depth. The front was measured from a photo.'],
 modelNote:'Outside sizes follow EVS\'s dimension drawings (pages 6 to 9), and the rear panels follow the drawings on pages 47 and 54. The front follows the photo in the manual. EVS logos are left out.'});
}
