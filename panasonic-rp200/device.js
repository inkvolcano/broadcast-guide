/* AW-RP200: page set-up. Parts, menus and 3D model are in the other files. */
{
const oo=(o,v)=>!o&&o!==''?'Depends on the camera.':Array.isArray(o)?(o.length>14?o.slice(0,3).join(', ')+' … '+o.at(-1):o.join(', '))+'.':o=='cam'?'On and off; which other values there are depends on the camera.':o=='ro'?'Display only.':o=='push'?'Press the dial.':o=='grid'?'Numbers 1 to 100.':o=='ip'?'Four numbers.':`${o.r[0]} to ${o.r[1]}.`;
const G=Object.entries(RP2),fac={0:0,1:0};
const tabs=G.map(([g,M],gi)=>({n:g,p:M.p,what:M.what,items:M.m.flatMap(([n,p,items],mi)=>items.map((it,i)=>({n:it[0],at:n.replace('\n',' '),what:it[2],opts:oo(it[3]),p,go:`${gi}|${mi}|${i}`})))}));
tabs.unshift({n:'Status screen',p:30,what:'What the touch panel shows without a menu. Pages change with the page buttons, and ▲ ▼ go to the cameras, presets and macros.',items:[
 {n:'Page 1',at:'Status screen',what:'Iris, zoom, focus, pan and tilt of the chosen camera, with gain, shutter, colour temperature, ND and black level, and the values of red, green and blue.',p:31,go:'status|1'},
 {n:'Page 2',at:'Status screen',what:'The same values, and what the joystick, rockers and dials work.',p:31,go:'status|2'},
 {n:'Page 3',at:'Status screen',what:'The same values, and the state of automatic tracking.',p:31,go:'status|3'},
 {n:'Page 4',at:'Status screen',what:'The user buttons. Touch one to use it.',p:31,go:'status|4'},
 {n:'Cameras',at:'Status screen',what:'Choose camera 1 to 200 by touch, 20 or 50 at once.',p:60,go:'view|cam'},
 {n:'Presets',at:'Status screen',what:'Recall presets 1 to 100. Press F1 while you touch to store, F4 to delete.',p:62,go:'view|pre'},
 {n:'Macros',at:'Status screen',what:'Run macros 1 to 100. CANCEL stops one.',p:64,go:'view|mac'},
 {n:'Picture',at:'VIDEO/WFM',what:'The incoming picture on the whole screen, with the crop settings under it.',p:69,go:'video|1'},
 {n:'Picture and waveform',at:'VIDEO/WFM',what:'Lens values, picture and waveform.',p:69,go:'video|2'},
 {n:'Waveform',at:'VIDEO/WFM',what:'Lens values and a large waveform. Touch it for RGB or YCbCr.',p:69,go:'video|3'},
 {n:'Picture and vectorscope',at:'VIDEO/WFM',what:'Lens values, picture and vectorscope.',p:69,go:'video|4'},
 {n:'Waveform and vectorscope',at:'VIDEO/WFM',what:'Lens values with both scopes.',p:69,go:'video|5'}]},
 {n:'Shortcuts and modes',p:48,what:'The shortcut buttons and the 20 multi select switches.',items:[
 ...Object.entries(RP2_LCD.SC).map(([n,l])=>({n,at:'Shortcut buttons',what:'Puts these on F1 to F4: '+l.join(', ')+'.',p:n=='PMEM'||n=='PAN/TILT'?66:65,go:'short|'+n})),
 ...['20 cameras, in two groups of 10.','20 presets of the chosen camera.','10 cameras above, 10 presets below.','20 macros.','10 cameras above, 10 macros below.'].map((w,i)=>({n:'MODE '+(i+1),at:'Multi select switches',what:w,p:[52,53,54,56,57][i],go:'mode|'+(i+1)}))]});
Guide({title:'Panasonic AW-RP200',maker:'Panasonic',intro:'Controller for up to 200 remote cameras, with two joysticks, a 7-inch touch panel and 20 lit switches for cameras, presets and macros. Every part and every setting is explained from the official manual, with a touch panel you can practise on.',example:'store a preset',
 manual:{url:'https://pro-av.panasonic.net/manual/pdf/AW-RP200GJ_full(DPQP1748YA)_E.pdf',name:'AW-RP200G / AW-RP200GJ Operating Instructions, DPQP1748YA',size:'PDF, 155 pages'},
 sources:[{n:'Drawing of the AW-RP200 (shape and places of the 3D model)',url:'https://pro-av.panasonic.net/en/download/cad/cad_data/AW-RP200_cad.pdf'},{n:'Product page (photos: colours)',url:'https://pro-av.panasonic.net/en/products/aw-rp200gj/'}],
 dist:21,center:[0,0,0],floor:-2,views:RP200_VIEWS,
 groups:[{id:'lcd',n:'Touch panel and dials',zoom:6},{id:'menu',n:'Menu section',zoom:4},{id:'user',n:'User buttons',zoom:4},{id:'short',n:'White balance and shortcuts',zoom:4},{id:'lens',n:'Focus, zoom, iris, L-joystick',zoom:4.4},{id:'multi',n:'Modes and multi select',zoom:4.6},{id:'pt',n:'Pan and tilt',zoom:6},{id:'conn',n:'Connections and case',zoom:4}],
 controls:RP200_CONTROLS,tasks:RP200_TASKS,
 menus:{title:'Touch panel and menus',intro:'This is a working copy of the touch panel, the dials, the shortcut buttons and the multi select switches. The screens follow the pictures in the manual. The camera values on the status screen are the examples from page 30. The Web page button shows the page that you open in a browser.',frame:'menu.html',tabs:[...tabs,...WEBP_TABS()]},
 modelNote:'The model is measured from Panasonic’s drawing at real proportions: 364 × 245 mm, 178 mm high with the joystick. Which switches are lit follows the maker’s photo. The maker’s logo is left out on purpose.',
 unsure:['The oval recess with a slot at the rear, above the USB-C socket. The drawing shows it, but the manual does not name it.','The fan behind its grille is not drawn, only the openings.'],
 gaps:['The manual pictures only 13 of the 57 menus with their settings in place. For the others the practice screen keeps the rows empty, as the manual does, and gives the settings in a list below the screen.','How far most settings of the camera go depends on the camera, and this manual gives no ranges for them.','The second page of RP MENU, BASIC CONFIG has no picture. Its two settings, TALLY DISP and SER BAUD RATE, are in the list.','A few names on the pictured BASIC CONFIG screen differ from the list on page 96. This guide uses the names from the list.','The factory value of R-STICK PT CURV is not clear in the manual, so it starts empty.','The copy of the web page has the screens that the manual pictures on pages 118 to 146, with the values printed there. The small windows that ask for a confirmation are left out, except the one that clears all cameras. Macros can only be written on the web page.','The start-up question for 59.94 Hz or 50 Hz and the ON/OFF question for one camera are explained in words only.'],
 build:RP200_BUILD});
}
