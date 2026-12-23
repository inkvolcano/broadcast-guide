/* AK-HRP1010: page set-up. Parts, menus and 3D model are in the other files. */
{
const upd='https://pro-av.panasonic.net/manual/pdf/AK-HRP1010G_guide(DVQP2969ZA)_E.pdf',cad='https://pro-av.panasonic.net/en/download/cad/cad_data/ak-hrp1010_cad.pdf';
const UP={'AW CONTROLLER LINK':7,'SWITCHER LINK':8};
const oo=o=>!o?'':Array.isArray(o)?(o.length>14?o.slice(0,3).join(', ')+' … '+o.at(-1):o.join(', '))+'.':o.cam!=null?'':o.r?`${o.r[0]} to ${o.r[1]}, in steps of ${o.r[2]}.`:'';
const ref=n=>({t:'Functions Added by Version Updates',n:'page '+n,s:'update sheet',u:upd+'#page='+n});
const tabs=Object.entries(ROP_LISTS).map(([g,l])=>{const items=l.flatMap(m=>{const M=ROP_MENU[m];return M.pg.flatMap((rows,pi)=>rows.flatMap((r,ri)=>r.filter(e=>e[2]&&e[4]).map(e=>({n:e[2],at:m,what:e[4],opts:oo(e[5]),...(M.p?{p:M.p}:{ref:ref(UP[m]||7)}),go:`${m}|${pi}|${ri}|${e[0]}`}))))});return {n:g,p:Math.min(...l.map(m=>ROP_MENU[m].p||999)),what:'MENU, '+g+': '+l.length+' menus.',items}});
tabs.unshift({n:'Status screen',p:49,what:'The screen while the menu is closed. The arrows at the sides change the upper part.',items:[
 {n:'OPT LEVEL',at:'Status screen',what:'How strong the optical signal arrives at the camera and at the CCU.',p:50,go:'status|0'},
 {n:'CAM INFO',at:'Status screen',what:'The number and name of the chosen camera, and its video format.',p:50,go:'status|1'},
 {n:'SCENE',at:'Status screen',what:'The scene file, ND filter, CC filter, ECC colour temperature and shutter in use.',p:51,go:'status|2'},
 {n:'ASSIGN',at:'Status screen',what:'The genlock state and whether DRS is on.',opts:'G/L: NG not locked, EXT locked to an outside signal, INT internal.',p:51,go:'status|3'},
 {n:'Assign status screen',at:'ASSIGN STATUS button',what:'Which functions sit on buttons 1 to 5, ASSIGN and USER, and which stored panel setting was loaded.',p:52,go:'assign'}]});
Guide({title:'Panasonic AK-HRP1010',maker:'Panasonic',intro:'Remote operation panel for Panasonic studio cameras, for iris, black level, colour and all other picture settings. Every part and every setting is explained from the official manual, with a touch panel you can practise on.',example:'lower the gain',
 manual:{url:'https://pro-av.panasonic.net/manual/html/AK-HRP1010G(DVQP2583WA)_E/content/manual/hrp1010/90_appendix/AK-HRP1010G_full(DVQP2583WA)_E.pdf',name:'AK-HRP1010G Operating Instructions, DVQP2583WA',size:'PDF, 142 pages'},
 sources:[{n:'Functions Added by Version Updates (version 1.10-00-0.04: AW-RP150 and switcher link)',url:upd},{n:'Drawing of the AK-HRP1010 (shape and places of the 3D model)',url:cad},{n:'Product page (photos: colours)',url:'https://pro-av.panasonic.net/en/products/ak-hrp1010gj/'}],
 dist:19.5,center:[0,0,0],floor:-4.95,views:RP1010_VIEWS,
 groups:[{id:'top',n:'Upper buttons',zoom:5},{id:'lcd',n:'Touch panel and menu',zoom:4.4},{id:'scene',n:'Scene files',zoom:4},{id:'filt',n:'Filters, gain, shutter',zoom:4},{id:'paint',n:'Paint and SELECT',zoom:4},{id:'iris',n:'Iris and black level',zoom:4},{id:'cam',n:'Camera, lock and card',zoom:4},{id:'conn',n:'Connections',zoom:4}],
 controls:HRP1010_CONTROLS,tasks:HRP1010_TASKS,
 menus:{title:'Panel menus',intro:'This is a working copy of the touch panel. The screens follow the pictures on pages 49 to 130 of the manual. The values at the start are the examples from those pictures, not factory settings.',frame:'menu.html',tabs},
 modelNote:'The model is measured from Panasonic’s drawing at real proportions: 102 × 385 × 113 mm with the brackets. The lit buttons are an example, after the maker’s photo. The maker’s logo is left out on purpose, and the displays are off.',
 unsure:['The inside of the memory card compartment. The drawing and the photos show it closed.','The two label plates on the back are blank, because the drawing does not show their text.'],
 gaps:['How far most picture settings go depends on the camera. The manual of the panel gives no ranges for them, so the practice screen keeps those values as they are and says so.','The manual has no pictures of the list pages after page 1 of PAINT. Their order comes from the menu list on pages 56 to 68, their look from page 1.','MENU OPE on Legacy, working the menu with the dials only, has just two pictures in the update sheet. The practice screen stays on Touch.','The update sheet shows SYSTEM CAM INFO as the title above its pictures of SYSTEM CCU INFO. This guide uses the name from the text.','The frame round the chosen row on the practice screen is ours, so that you can see which row the dials work.','The manual does not say what the buttons do when a camera from the PTZ range is connected. Panasonic has separate sheets for those cameras.'],
 build:RP1010_BUILD});
}
