/* Panasonic AV-HS410: page set-up. Parts, menus, display picture and 3D model are in the other files. */
/* the crosspoint buttons that are lit on the model (from 0): on air in the PGM/A row, next in the PST/B row */
window.HS4_LIT=[3,0];
{
const OPS='https://pro-av.panasonic.net/manual/pdf/AV-HS410N_Operations(VQT3U71A-3(E))_E.pdf',BAS='https://pro-av.panasonic.net/manual/pdf/AV-HS410N_Basics(VQT3U71-3(E))_E.pdf',isB=p=>/^b/.test(p);
const mn=v=>String(v).replace(/^-(?=\d)/,'−'),KIND={sdi:'SDI',ana:'analogue component board',dvi:'DVI',cmp:'composite board',dvid:'DVI-D',dvii:'DVI-I board'},ONLY={up:'inputs with an up-converter',ab:'option inputs',std:'SDI IN1 to IN8',dl:'SDI IN7 and IN8',m3:'AV-HS04M3 board',m7:'AV-HS04M7 board'};
const opts=x=>{const u=x.u||'',def=x.nodef||x.d==null||x.d===''||x.src||['x','d','c'].includes(x.t)&&x.d===''?'':` Factory setting: ${mn(x.d)}${x.t=='r'?u:''}.`;
 if(x.hp)return `The range depends on the system format.${def}`;if(x.ip!=null)return 'Four numbers from 0 to 255.'+def;
 if(x.t=='l'||x.t=='L'){const a=x.a;return (a.length>16?a.slice(0,6).join(', ')+' and '+(a.length-6)+' more':a.map(mn).join(', '))+'.'+def+(x.t=='L'?' Press the dial to make the choice work.':'')}
 if(x.t=='b')return 'Off or On.'+def;if(x.t=='r')return x.norange?'The manual gives no range.':`${mn((+x.a[0]).toFixed(x.a[2]))} to ${mn((+x.a[1]).toFixed(x.a[2]))}${u}.`+def;
 if(x.t=='x')return 'Press the dial to carry it out.';if(x.t=='d')return 'Only shown, you cannot change it.';if(x.t=='c')return x.a?`Up to ${x.a} characters.`:'Text.';return ''};
const kinds=q=>{const l=[].concat(q||[]).map(k=>KIND[k]||ONLY[k]).filter(Boolean);return l.length?' ('+l.join(', ')+')':''};
const tabs=HS4_M.map((m,i)=>({n:m.n,p:m.p,what:m.what,items:m.c.flatMap((s,r)=>s.c.flatMap((x,j)=>!x||x.dup||x.hide?[]:[{n:x.as||x.n,at:s.n+kinds([].concat(s.q||[],x.q||[])),what:x.what+(x.need?` Only with ${x.need[0].split('/').pop()} at ${x.need[1]}.`:''),p:x.p||s.p,go:[i,r,j].join('.'),opts:opts(x)}]))}));
/* the display of the model starts with a picture of the practice menu, so wait until that is decoded */
HS4_PIC.decode().catch(()=>0).then(()=>Guide({title:'Panasonic AV-HS410',maker:'Panasonic',intro:'Live switcher with a built-in display: every button, dial, connector and menu setting explained from the official manuals, with a working copy of its menus to practise on.',example:'picture in picture',
 manual:{url:OPS,name:'AV-HS410 Operating Instructions, Operations and Settings, VQT3U71A',size:'PDF, 144 pages',page:p=>(isB(p)?BAS:OPS)+'#page='+String(p).replace('b',''),label:p=>isB(p)?'Basics p. '+p.slice(1):'p. '+p,note:'The switcher has two manuals. “p.” is the book Operations and Settings, “Basics p.” is the book Basics.'},
 sources:[{n:'Basics, VQT3U71 (parts, connections, drawing, specifications; PDF, 40 pages)',url:BAS},{n:'Maker’s brochure (photos: colours and option boards)',url:'https://www.avbroadcast.fr/media/productfile/p/a/pansonic_av-hs410_brochure.pdf'}],
 dist:22,center:[0,0,0],floor:-2,
 views:{hero:{n:'Overview',az:22,el:42,d:23},top:{n:'Panel',az:0,el:77,d:21},disp:{n:'Display',az:0,el:58,d:11,t:[-3.1,1.3,-2]},keys:{n:'Menu and memory',az:0,el:70,d:11.5,t:[2.4,1.2,-2]},bus:{n:'Buses',az:0,el:68,d:11.5,t:[-2.2,.4,1.8]},trans:{n:'Transitions',az:0,el:66,d:10,t:[3.6,.4,1.8]},rear:{n:'Rear',az:180,el:10,d:23},side:{n:'Right side',az:90,el:10,d:19}},
 groups:[{id:'xpt',n:'Crosspoint rows',zoom:9},{id:'dele',n:'What the AUX row controls',zoom:7},{id:'trans',n:'Transitions',zoom:7},{id:'on',n:'On and off with a fade',zoom:7},{id:'disp',n:'Built-in display',zoom:8},{id:'menu',n:'Menu buttons',zoom:7},{id:'user',n:'User buttons',zoom:7},{id:'mem',n:'Memories',zoom:7},{id:'num',n:'Number, video memory and pattern keys',zoom:7},{id:'pos',n:'Positioner',zoom:8},{id:'lamp',n:'Lamps',zoom:5},{id:'card',n:'Memory card',zoom:6},{id:'in',n:'Rear: inputs',zoom:8},{id:'out',n:'Rear: outputs',zoom:8},{id:'ctl',n:'Rear: control and sync',zoom:7},{id:'board',n:'Rear: option slots and boards',zoom:9},{id:'power',n:'Power and cooling',zoom:8}],
 controls:HS4_CONTROLS,tasks:HS4_JOBS,
 extras:[['m1','SDI in, slot A','A'],['m2','Analogue in, slot A','A'],['m6','Composite in, slot A','A'],['m7','SDI out, slot A','A'],['m3','DVI-I in, slot B','B'],['m4','Analogue out, slot B','B'],['m5','DVI + analogue, slot B','B'],['m8','DVI-D in, slot B','B']].map(([id,n,slot])=>({id,n,slot})),
 menus:{title:'Menus on the built-in display',intro:'This is a working copy of the built-in display, with the buttons and dials that work it. The look follows the pictures in both manuals and the photos in the brochure. The 19 menus, their lines, choices and factory settings come from the table on pages 116 to 137. The colour bars stand for a picture. What you change here also shows on the display of the 3D model.',frame:'menu.html',tabs},
 modelNote:'The model is measured from Panasonic’s drawing at real proportions: 440 × 158 × 361 mm. The lit buttons are an example. The maker’s logo and the SD logo are left out on purpose. Each option board fits in both slots; the model shows it in one of them.',
 unsure:['The colour of the blank panels of the option slots: the photo shows boards in both slots.','The left side and the underside: no official picture shows them, so they are plain, with a text that says so.','The colour of the lamp at the memory card, and how deep the sockets and dials are.'],
 gaps:['The drawing of the right side is a few per cent higher than the sizes that are printed next to it. The model follows the printed sizes and the drawing of the rear.',
  'The table of the menus calls the ready-made colours Load, while photos of the display show the word Color at that place. This guide follows the table.',
  'The values of the eight ready-made colours are not printed, so Load does not change the three colour values here.',
  'The manual does not say in which order MENU MODE goes through its three layouts, or how large one step of a dial is. The practice menu uses its own order and steps.',
  'The symbols of the keyboard screen and the Yes or No question are not pictured. The practice menu says so and does not invent them.',
  'XPT Disable: page 46 tells you to choose Off to store the pictures, page 51 says that On stores them.',
  'Your own name for an input has at most 7 characters on pages 77 and 98, and 10 in the table on page 129. Page 98 also describes a name type Preset that the table does not have.',
  'Copy From (page 79): the text speaks of the input that you copy to, the name of the setting says from.',
  'R-Sat, R-Lum, Key Enable and System Menu Lock are in the table with hardly any explanation. The ranges of Event Duration are not printed.',
  'The wipe patterns that are chosen from the factory are not printed. The practice display shows the two of the picture in the manual.',
  'Values that come from an input signal or a memory card stay empty, because nothing is connected.'],
 build:HS4_BUILD}));
}
