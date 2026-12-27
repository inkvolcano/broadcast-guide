/* AG-HCK10G: page set-up. Menus, screen and practice panel are those of the AG-HMR10 guide. */
{
const own='https://pro-av.panasonic.net/manual/pdf/AG-HCK10G(VQT2H60-3)_EGFISJ.pdf',rec='https://pro-av.panasonic.net/manual/pdf/AG-HMR10PE(VQT2H54-4)_E.pdf';
const op=x=>{const o=x.r||x.o.join(', ');return !o?undefined:o+(x.e&&x.n!='HDMI OUT SEL'?'. At 50 Hz: '+x.e.join(', '):x.e?' (576P at 50 Hz)':'')},df=x=>x.d==''||x.d=='—'?undefined:x.d+(x.de?` (AG-HMR10E: ${x.de})`:'');
const all=(n,re)=>HMR_MENUS.find(x=>x.n==n).s.filter(x=>x.m.includes('C')&&(!re||re.test(x.n))).map(x=>({n:x.n,at:n+', on the recorder',what:x.w,p:[].concat(x.p).map(p=>p+1000),opts:op(x),def:df(x),go:HMR_PATH(n,x.n)})),A='act|cam1,';
const tabs=[{n:'Buttons on the recorder',p:11,what:'The camera head has no buttons. This is how you work it from the AG-HMR10.',items:[
 {n:'Zoom',at:'PLAY/STILL (T) and STOP (W)',what:'T zooms in, W zooms out.',p:[11,1050],go:A+'play'},
 {n:'Record and pause',at:'REC/PAUSE',what:'Starts and stops recording.',p:[11,1037],go:A+'rec'},
 {n:'Focus, iris, shutter and white balance',at:'ENTER, then REW and FF',what:'Each press on ENTER goes to the next: F, I, S, W. REW and FF change it.',p:1052,go:A+'ent',k:'manual gain f i s w'},
 {n:'FA, focus assist',at:'SHIFT/EXEC with FF',what:'Enlarges the middle of the picture.',p:1046,go:A+'shift,ff',k:'expanded'},
 {n:'ONE PUSH AF',at:'SHIFT/EXEC with REW',what:'Focuses automatically while you hold the buttons.',p:1046,go:A+'shift',k:'autofocus'},
 {n:'AWB',at:'SHIFT/EXEC with PLAY/STILL, held',what:'Sets the white balance and black balance.',p:1045,go:A+'shift,play',k:'white balance'},
 {n:'WFM',at:'SHIFT/EXEC with STOP',what:'Wave form, vector display, off.',p:1046,go:A+'shift,stop',k:'waveform vectorscope'},
 {n:'MIC LEV',at:'SHIFT/EXEC with AUDIO MON/ADV',what:'Changes the recording level.',p:1047,go:A+'shift',k:'audio gain'}]},
 {n:'Camera',p:1086,what:'The menu CAMERA SETUP. The recorder shows it only with the camera head connected.',items:all('CAMERA SETUP')},
 {n:'Recording',p:1088,what:'Recording settings that work with the camera head.',items:all('RECORDING SETUP')},
 {n:'Display',p:1092,what:'Zebra, lines, focus bar and the other information on the screen.',items:all('DISPLAY SETUP')},
 {n:'Headphones and USER',p:1091,what:'Two more settings that matter with the camera head.',items:[...all('AV OUT SETUP',/HP MODE/),...all('OTHER FUNCTIONS',/^USER$|CAMERA OP/)]}];
Guide({title:'Panasonic AG-HCK10G',maker:'Panasonic',intro:'Compact camera head for the AG-HMR10 recorder. It has three sensors and a 12× zoom, and gets its power and commands through one cable. Every part is explained from the official manual, together with the recorder’s camera menu.',example:'zoom',
 manual:{url:own,name:'AG-HCK10G Operating Instructions',size:'104 pages, English first',page:p=>p>1000?rec+'#page='+(p-1000):own+'#page='+p,label:p=>p>1000?'AG-HMR10 page '+(p-1000):'page E-'+(p-1)},
 sources:[{n:'AG-HMR10 Operating Instructions (menus and operation)',url:rec},{n:'Panasonic AG-HMR10 brochure, copy at Full Compass (photos and sizes for the 3D model)',url:'https://www.fullcompass.com/common/files/12068-Brochure.pdf'}],
 floor:-2.16,
 views:{hero:{n:'Overview',az:38,el:20,d:17.5,t:[0,0,0]},front:{n:'Front',az:0,el:4,d:12,t:[0,0,3]},side:{n:'Air inlet side',az:90,el:4,d:17,t:[0,0,0]},other:{n:'Air outlet side',az:-90,el:4,d:17,t:[0,0,0]},top:{n:'Top',az:90,el:78,d:17,t:[0,0,0]},rear:{n:'Rear',az:180,el:6,d:12,t:[0,0,-3]},bottom:{n:'Underside',az:90,el:-82,d:17,t:[0,0,0]}},
 extras:[{id:'cable',n:'Camera cable'}],
 groups:[{id:'front',n:'Lens',zoom:7},{id:'body',n:'Body',zoom:7},{id:'rear',n:'Connection',zoom:7},{id:'under',n:'Mounting',zoom:8}],
 controls:HCK10_CONTROLS,tasks:HCK10_JOBS,
 menus:{title:'Working it from the recorder',intro:'The camera head has no buttons or menus of its own. This is a working copy of the AG-HMR10 with the camera head connected.',frame:'menu.html',tabs},
 modelNote:'The model is measured from the maker’s photos and drawings at real proportions: 123.8 mm long, 56 mm high and 53.5 mm wide at the lens. The maker’s logo is left out on purpose.',
 unsure:['The two small screw holes on top. One photo shows them at an angle, so their place is not exact.','The inside of the lens. It is drawn as you see it from the front in the maker’s photo.','The size of the cable plug. The manual draws it without measurements.'],
 gaps:['The manual gives the tripod thread as 1/4-20 UNC. The brochure prints 1/4-16 UNC. The guide follows the manual.','The manual mentions a lens cap, but does not show it.','The pins of the connector are not explained.'],
 build:HCK10_BUILD});
}
