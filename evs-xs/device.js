/* EVS XS / XS3. Facts: XS hardware technical reference 12.05 (July 2014); screens: XS configuration manual. */
{
const A='https://archive.org/details/manualzilla-id-',TR=A+'7346813',CM=A+'7247872';
EVSOLDDEV({k:'xs',name:'XS',n:6,rs:6,xrec:0,title:'EVS XS server',lo:0,
 intro:'EVS\'s server for the studio: it records cameras and plays clips back in SD, HD and 1080p. Turn the model, tap a connector to read what it is for, and try the setup screens.',
 manual:{url:TR,name:'XS Hardware Technical Reference Manual (EVS)',date:'version 12.05, July 2014',word:'Manual',page:p=>typeof p=='string'?CM+'/page/n'+(+p.slice(1)+5):TR+'/page/n'+(p+9),note:'EVS\'s own manual, in the public library of archive.org. Page numbers with a C are in the XS Configuration Manual.'},
 sources:[{n:'XS Configuration Manual, version 11.00: the pages with a C',url:CM}],
 models:[{id:'u6',n:'6U case, six channels',box:{front:'xs',rear:'xs-6',U:6}},{id:'u4',n:'4U case, four channels',box:{front:'xs',rear:'xs-4',U:4}}],
 six:['u6'],four:['u4'],sig:'SD, HD or 3G-SDI',inb:'Not used in normal SD and HD work. In dual link 1080p or 3D it takes the second cable.',
 has:{mvan:1,aes:['u6'],da:['u4'],an:['u6'],rs232:1,xnet:1,h3x:['u6','u4'],plate:1,sas:1,led:['u4']},
 monc:'XLR on the 6U case, DA-15 on the 4U case',xs:'1485 or 2970 Mbps',
 loop:'Does not work on the XS. EVS covers it with a cap.',
 h3n:'GbE-1 and GbE-2',h3:'Two network ports to copy clips to storage, editing systems and other servers. On the 6U case they are at the top right, on the 4U case at the bottom, where the drawing only shows two holes.',h3x:{spec:[['Speed','1 gigabit per second']],warn:'The network must support jumbo frames of at least 9014 bytes.'},
 lan:'C26',hh:'265.9 mm (6U) or 177 mm (4U)',temp:'10 to 45 °C',watt:[['Current','At most 1.5 A at 230 V (6U)']],
 casetxt:'A 6U or a 4U metal case, 675 mm deep without the handles of the power supplies.',weight:[['Weight','4U with 6 disks: 31 kg. 6U: 35 to 39 kg']],
 P:{rear:[44,51],sdi:[45,51,81,82],mv:[48,54],aud:[46,47,53,16],dapin:57,anpin:58,audmon:[50,55,59],tc:[47,53],vid:14,glk:80,st4:80,rsr:[48,54],rs:60,gpi:[48,55,73,74,75],rs232:[48,54],con:[48,54],xnet:[47,55,62,63],loop:47,sw:70,h3x:[49,55,95],plate:[48,49],sas:[50,54,99],inst:43,pw:12,psu:50,led:51,dims:[6,8],vent:43,env:13},
 inside:EVSOLDIN({slots:[77],list:'6U: slot 1 main computer, slots 2 to 4 video, slot 5 audio, slot 6 controller, slot 7 disks. 4U: slot 1 main computer, slots 2 and 3 video, slot 4 audio, slot 5 controller, slot 6 disks.',vb:'V3X',vp:[78,79,80,81],ap:93,hb:'H3X',ht:'Runs the server and holds the XNet and gigabit connections.',hp:[94,95],xn:1,disks:'One set of 6 disks, two sets of 6 disks (6U only), or none.',dp:98,xp:[99,100],mp:102}),
 gaps:['EVS also used the name XS3 for this server, for instance in its end of support letter. No separate manual for the XS3 was found.','The XS was also sold with fewer channels. This model shows the full versions.','The manual lists other audio connectors for the same place in the 6U case: XLR or DA-15. The model shows BNC with analog DA-15, as in the large drawing.','The way the front door opens and the place of the boards behind it are not pictured, so the door stays closed on the model.','The configuration manual does not picture the monitoring pages of the running server, so they are not in the practice copy.'],
 unsure:['How deep the connector panel and the power supplies sit inside the case. The rear drawings show no depth.','The front of the 4U case: the name and the switch were placed as on the photo of the 6U server.','The shape of the front door, cover and bottom bar in depth. The front was measured from a photo.'],
 modelNote:'Outside sizes follow EVS\'s dimension drawings (pages 6 to 9), and the rear panels follow the drawings on pages 44 and 51. The front follows the photo in the manual. EVS logos are left out.'});
}
