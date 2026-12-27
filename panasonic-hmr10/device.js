/* AG-HMR10: page set-up. Parts, menus and 3D model are in the other files. */
{
const pdf='https://pro-av.panasonic.net/manual/pdf/AG-HMR10PE(VQT2H54-4)_E.pdf',MD={S:'SDI',C:'CAM',P:'playback'};
const op=x=>{const o=x.r||x.o.join(', ');return !o?undefined:o+(x.e&&x.n!='HDMI OUT SEL'?'. At 50 Hz: '+x.e.join(', '):x.e?' (576P at 50 Hz)':'')},df=x=>x.d==''||x.d=='—'?undefined:x.d+(x.de?` (AG-HMR10E: ${x.de})`:'');
const all=n=>{const m=HMR_MENUS.find(x=>x.n==n);return m.s.map(x=>({n:x.n,at:`${n}. Shows in ${[...x.m].map(c=>MD[c]).join(', ').replace(/, ([^,]*)$/,' and $1')} mode.`,what:x.w,p:x.p,opts:op(x),def:df(x),go:HMR_PATH(n,x.n)}))};
const tab=(n,ids,what)=>({n,p:HMR_MENUS.find(x=>x.n==ids[0]).p,what,items:ids.flatMap(all)}),A='act|';
const tabs=[{n:'Buttons',p:44,what:'What you do with the buttons, without a menu.',items:[
 {n:'Move through the menus',at:'MENU',what:'PLAY/STILL goes up and STOP down. FF or ENTER opens, REW goes back, MENU closes.',p:29,go:A+'menu'},
 {n:'Record and pause',at:'REC/PAUSE',what:'The screen changes from PAUSE to REC and the tally lamp turns red.',p:36,go:A+'rec'},
 {n:'Playback',at:'MODE',what:'Shows small pictures of the clips. ENTER plays the chosen one.',p:60,go:A+'mode',k:'thumbnail'},
 {n:'MIC LEV',at:'SHIFT/EXEC with AUDIO MON/ADV',what:'Changes the recording level.',p:47,go:A+'shift',k:'audio gain'},
 {n:'KEY LOCK',at:'SHIFT/EXEC with ENTER, held',what:'Locks and unlocks all buttons.',p:46,go:A+'shift,ent'},
 {n:'WFM',at:'SHIFT/EXEC with STOP',what:'Wave form, vector display, off.',p:46,go:A+'shift,stop',k:'waveform vectorscope'},
 {n:'LCD OFF',at:'SHIFT/EXEC with USER',what:'Switches the screen off and on.',p:47,go:A+'shift,user'},
 {n:'FA, focus assist',at:'SHIFT/EXEC with FF, camera head',what:'Enlarges the middle of the picture.',p:46,go:A+'cam1,shift,ff',k:'expanded focus'},
 {n:'ONE PUSH AF',at:'SHIFT/EXEC with REW, camera head',what:'Focuses automatically while you hold the buttons.',p:46,go:A+'cam1,shift'},
 {n:'AWB',at:'SHIFT/EXEC with PLAY/STILL, held, camera head',what:'Sets the white balance and black balance.',p:45,go:A+'cam1,shift,play',k:'white balance'},
 {n:'Focus, iris, shutter and white balance',at:'ENTER, camera head',what:'Each press goes to the next: F, I, S, W. Change it with REW and FF.',p:52,go:A+'cam1,ent',k:'manual gain'},
 {n:'PC mode',at:'MODE, held for 2 seconds in playback',what:'A computer can read the card over USB.',p:73,go:A+'mode,pc'}]},
 tab('Recording',['RECORDING SETUP'],'Format, automatic start, endless recording and test picture.'),tab('Time code',['TC/UB SETUP'],'Time code and user bits.'),tab('Outputs',['AV OUT SETUP'],'SDI, HDMI and headphones.'),tab('Display',['DISPLAY SETUP'],'What you see on the screen.'),tab('Camera head',['CAMERA SETUP'],'The picture of the camera head AG-HCK10G. This menu shows only with the head connected.'),tab('Playback',['PLAY SETUP','THUMBNAIL SETUP','OPERATION'],'Playing, sorting, deleting and protecting clips.'),tab('Card and clip data',['CARD FUNCTIONS','META DATA'],'Formatting, free space and the notes that go with a clip.'),tab('Other',['OTHER FUNCTIONS'],'USER button, clock, system frequency and reset.')];
Guide({title:'Panasonic AG-HMR10',maker:'Panasonic',intro:'Hand-held recorder that records an HD-SDI signal on an SD card, with a screen of its own. It can also run the small camera head AG-HCK10G. Every button, lamp, connector and menu setting is explained from the official manual.',example:'auto rec',
 manual:{url:pdf,name:'AG-HMR10 Operating Instructions',size:'110 pages',page:p=>pdf+'#page='+p,label:p=>'page '+p},
 sources:[{n:'Panasonic AG-HMR10 brochure, copy at Full Compass (photos from six sides and sizes for the 3D model)',url:'https://www.fullcompass.com/common/files/12068-Brochure.pdf'}],
 floor:-5.2,
 views:{hero:{n:'Overview',az:-24,el:14,d:24,t:[0,0,0]},front:{n:'Front',az:0,el:2,d:25,t:[0,-.3,0]},btn:{n:'Buttons',az:0,el:4,d:10.5,t:[0,-3.4,1.9]},top:{n:'Top',az:-12,el:62,d:16,t:[0,4.7,0]},bottom:{n:'Connectors, bottom',az:0,el:-68,d:12,t:[0,-4.7,0]},right:{n:'Card side',az:90,el:4,d:25,t:[0,-.3,0]},left:{n:'Speaker side',az:-90,el:4,d:25,t:[0,-.3,0]},rear:{n:'Rear',az:180,el:4,d:25,t:[0,-.3,0]}},
 extras:[{id:'card',n:'Card cover open'},{id:'covers',n:'Terminal covers closed'},{id:'nobat',n:'Battery out'}],
 groups:[{id:'scr',n:'Screen',zoom:9},{id:'btn',n:'Buttons',zoom:8},{id:'lamp',n:'Lamps',zoom:6},{id:'conn',n:'Connectors',zoom:8},{id:'card',n:'Memory card',zoom:8},{id:'pow',n:'Power',zoom:8},{id:'body',n:'Body',zoom:10}],
 controls:HMR10_CONTROLS,tasks:HMR10_JOBS,
 menus:{title:'Menus and practice panel',intro:'This is a working copy of the screen and buttons, with all menus. It starts with the factory settings. The clips, times and battery level are examples.',frame:'menu.html',tabs},
 modelNote:'The model is measured from the maker’s photos and drawings at real proportions: 96 mm wide, 133 mm high and 52.6 mm deep, without the battery and the rubber feet. The maker’s logos are left out on purpose. The screen and lamps follow the practice panel.',
 unsure:['The depth inside the battery compartment and the length of the battery inside it. The sources only show them from outside.','How deep the connectors sit in the bottom. The photo shows them from straight below.'],
 gaps:['The manual underlines no factory value for REPEAT REC MODE.','LCD SET has colour, brightness and contrast, but the manual gives no range for them.','The manual names the screens of CLIP COUNT RESET, META DATA PROP, META INITIAL SET, SYSTEM INFO and the hour counters, but does not draw them. The practice panel does not make them up.','The camera head AG-HCK10G has its own manual. Here you find only what the recorder does with it.'],
 build:HMR10_BUILD});
}
