/* EVS XTnano. Facts: XTnano hardware technical reference 14.00 (June 2015); screens: XTnano configuration manual 11.02. */
{
const A='https://archive.org/details/manualzilla-id-',TR=A+'5710062',CM=A+'5817139';
EVSOLDDEV({k:'nano',name:'XTnano',nano:1,n:4,rs:4,xrec:1,title:'EVS XTnano server',lo:1,
 intro:'EVS\'s smaller slow motion replay server, with 4 or 6 channels in SD and HD. Turn the model, tap a connector to read what it is for, and try the setup screens.',
 manual:{url:TR,name:'XTnano Hardware Technical Reference Manual (EVS)',date:'version 14.00, June 2015',word:'Manual',page:p=>(typeof p=='string'?CM:TR)+'/page/n'+((typeof p=='string'?+p.slice(1):p)+7),note:'EVS\'s own manual, in the public library of archive.org. Page numbers with a C are in the XTnano Configuration Manual.'},
 sources:[{n:'XTnano Configuration Manual, version 11.02: the pages with a C',url:CM}],
 models:[{id:'u4',n:'4U',box:{front:'nano',rear:'nano',U:4}}],six:0,four:0,sig:'SD or HD SDI',
 has:{da:1,an:1,gbe:1,led:1},monc:'DA-15',
 loop:'Sends the first program output (PGM1) back into the first recorder (REC1), for the internal loop function.',
 lan:'C25',hh:'4U, 177 mm',temp:'10 to 45 °C',watt:[['Power','At most 300 W'],['Current','At most 1.3 A at 230 V, 2.8 A at 115 V']],
 casetxt:'A 4U metal case, 675 mm deep without the handles of the power supplies.',weight:[['Weight','31 kg with 6 disks']],
 P:{rear:28,sdi:[29,49,50],mv:31,aud:[30,11],dapin:34,anpin:35,audmon:[30,36],tc:30,vid:10,glk:48,st4:47,rsr:31,rs:37,gpi:[31,41,42,43],con:31,loop:31,sw:39,gbe:32,gbr:39,inst:27,pw:8,psu:32,led:28,dims:[5,6],vent:27,env:9},
 inside:EVSOLDIN({slots:[45],list:'Slot 1 main computer, slots 2 and 3 video, slot 4 audio, slot 5 controller, slot 6 disks.',vb:'V3X',vp:[46,47,48,49],ap:58,hb:'H3X or H3XP',ht:'Runs the server. The part for XNet is not installed, so an XTnano cannot join an XNet network.',hp:[59,60],xn:0,disks:'One set of 6 disks, or none.',dp:63,mp:64}),
 gaps:['XSnano: EVS lists it as a server from 2011, but no hardware manual with its rear panel was found, so there is no model of it.','The XTnano was also sold with 2 codec modules. This model shows the version with 4.','The way the front door opens and the place of the boards behind it are not pictured, so the door stays closed on the model.','The configuration manual does not picture the monitoring pages of the running server, so they are not in the practice copy.'],
 unsure:['The slots in the sides follow EVS\'s photo. The dimension drawing shows a field of small round holes instead.','How deep the connector panel and the power supplies sit inside the case. The rear drawing shows no depth.','The shape of the front door, cover and bottom bar in depth. The front was measured from a photo.'],
 modelNote:'Outside sizes follow EVS\'s dimension drawings (pages 5 and 6), and the rear panel follows the drawing on page 28. The front follows the photo in the manual. EVS logos are left out.'});
}
