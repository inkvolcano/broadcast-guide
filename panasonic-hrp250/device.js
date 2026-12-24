/* AK-HRP250: page set-up. Parts, menus and 3D model are in the other files. */
{
const cad='https://pro-av.panasonic.net/en/download/cad/cad_data/ak-hrp250_cad.pdf';
const tabs=Object.entries(HRP250_MENUS).map(([k,m])=>({n:m.n,p:m.p,what:'SHIFT, then '+m.btn+'. '+m.what,items:m.l.map((e,i)=>({n:e.d+': '+e.n,at:m.n+' menu, number '+e.no,what:e.w+(e.note?' '+e.note:''),...(e.v&&!e.show&&!e.why?{opts:e.v.length>14?e.v[0]+' to '+e.v.at(-1):e.v.map((v,j)=>v+(e.vn?' ('+e.vn[j]+')':'')).join(', ')}:e.yn||!e.v?{opts:'n (no), y (yes)'}:{}),p:e.p,go:k+'|'+i}))}));
tabs.unshift({n:'Displays',p:20,what:'What the two number displays show while no menu is open.',items:[
 {n:'Iris',at:'All three DISPLAY SELECT buttons off',what:'The iris value. A short press of SELECT/EXIT shows the camera number instead.',p:[20,21],go:'mode|iris'},
 {n:'ND filter',at:'ND/CC button',what:'The position of the ND filter. Green lamp at 1.',p:[20,28],go:'mode|nd'},
 {n:'CC filter',at:'ND/CC button, second press',what:'The position of the CC filter. Green lamp at A.',p:[20,29],go:'mode|cc'},
 {n:'Master gain',at:'M.GAIN/M.PED button',what:'The gain of the whole picture. Green lamp at 0.',p:[21,30],go:'mode|mg'},
 {n:'Master pedestal',at:'M.GAIN/M.PED button, second press',what:'The black level of the whole picture. Green lamp at 0.',p:[21,32],go:'mode|mp'},
 {n:'Shutter',at:'SHUTTER button',what:'The shutter speed, or the synchro shutter.',p:[21,31],go:'mode|sht'},
 {n:'Camera number',at:'SELECT/EXIT, hold',what:'Which camera the panel works, 1 to 19.',p:[21,35],go:'cam'}]});
Guide({title:'Panasonic AK-HRP250',maker:'Panasonic',intro:'Compact remote operation panel for Panasonic studio cameras, for iris, black level, colour and the other picture settings. Every part and every setting is explained from the official manual, with a working copy of the number displays you can practise on.',example:'lower the gain',
 manual:{url:'https://pro-av.panasonic.net/manual/html/AK-HRP250G(DVQP2372VA)_E/content/manual/hrp250/90_appendix/AK-HRP250G_full(DVQP2372VA)_E.pdf',name:'AK-HRP250G Operating Instructions, DVQP2372VA',size:'PDF, 62 pages'},
 sources:[{n:'Drawing of the AK-HRP250 (shape and places of the 3D model)',url:cad},{n:'Product page (photos: colours)',url:'https://pro-av.panasonic.net/en/products/ak-hrp250gj/'}],
 dist:19,center:[0,0,0],floor:-4.85,views:RP250_VIEWS,
 groups:[{id:'top',n:'Upper buttons and scenes',zoom:4.4},{id:'paint',n:'Paint dials',zoom:4},{id:'val',n:'Displays and values',zoom:4},{id:'iris',n:'Iris and black level',zoom:4},{id:'cam',n:'Tally, warnings, lock, card',zoom:4},{id:'conn',n:'Connections and mounting',zoom:4}],
 controls:HRP250_CONTROLS,tasks:HRP250_TASKS,
 menus:{title:'Displays and menus',intro:'This is a working copy of the two number displays with their lamps and buttons. The menus follow pages 36 to 48 of the manual. The values are the examples from its pictures. The Setup program button shows the program for a Windows computer.',frame:'menu.html',tabs:[...tabs,...WEBP_TABS('')]},
 modelNote:'The model is measured from Panasonic’s drawing at real proportions: 92 × 308 × 67 mm with the brackets, and 132 mm deep with the lever. The maker’s logo is left out on purpose, and all lamps and displays are off, as in the maker’s photo.',
 unsure:['The inside of the memory card slot. The drawing and the photos show it closed.','The two label plates on the back are blank, because the drawing does not show their text.'],
 gaps:['The copy of the setup program shows the tabs that the manual pictures, with the values printed there. Its lists go on below the lines shown here, and small question windows are left out.','The menus of the camera and of the CCU, which CHARA/MENU opens on a monitor, are not in the manual of the panel. They depend on the camera and CCU.','The steps for gain, filters and shutter depend on the camera. The manual gives no ranges and shows no iris or shutter values, so the practice panel does not make them up.','The manual does not say whether SHIFT stays lit in the menus and goes out when you leave. The practice panel does it that way.','After saving or loading, the manual shows Fin and then how to leave the menu. What another press of SELECT does is not described.','Parts of the display flash while you choose. The practice panel keeps them steady.','The manual describes the AK-HC3800 and the tally functions as planned for a later software version.','ROP Setup Software for a computer (pages 51 to 55) is not copied here.'],
 build:RP250_BUILD});
}
