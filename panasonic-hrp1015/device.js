/* AK-HRP1015: page set-up. Parts, menus and 3D model are in the other files. */
{
const cad='https://pro-av.panasonic.net/en/download/cad/cad_data/ak-hrp1015_cad.pdf';
const SETS=[['Picture menus',m=>(m.no>='01'&&m.no<='28'&&m.no!=='12'&&m.no!=='03'&&m.no!=='04'&&m.no!=='02')||m.no==='45'],['Scene, filter, shutter, iris, lens',m=>['02','03','04','12','29','30','31','44','46'].includes(m.no)],['Camera and CCU',m=>['32','33','34','35','36','43'].includes(m.no)],['Panel, connections, card',m=>['37','38','39','40','41','42','47'].includes(m.no)]];
const str=o=>Array.isArray(o)?(o.length>14?o.slice(0,3).join(', ')+' … '+o.at(-1):o.join(', ')):o||'';
const tabs=SETS.map(([g,f])=>{const l=ROP15.filter(f);return{n:g,p:Math.min(...l.map(m=>m.p)),what:'SETUP, menus '+l.map(m=>m.no+' '+m.n).join(', ')+'.',items:l.flatMap(m=>m.pg.flatMap((rows,pi)=>(m.no==='40'&&pi>0)||(m.no==='38'&&pi>0)?[]:rows.flatMap((r,ri)=>r.c.map((c,ci)=>{if(!c[5])return 0;const x=c[7]||{},o=str(c[6]);return{n:c[3].replace('FREE +','FREE+').replace('EFECT','EFFECT').replace('(pusu)','').replace('(push)',''),at:m.no+' '+m.n+(m.pg.length>1?', page '+(pi+1):''),what:c[5],...(o?{opts:o}:{}),p:x.p||m.p,go:[m.n,pi,ri,ci].join('|')}}).filter(Boolean))))}});
tabs.unshift({n:'Status screen',p:42,what:'The screen while the menu is closed. PAGE PREV and PAGE NEXT change the upper part, SELECT KNOB1 and KNOB2 the values below it.',items:[
 {n:'OPT LEVEL',at:'Status screen',what:'How strong the optical signal arrives at the camera and at the CCU. The tally shows along the top.',p:44,go:'status|0'},
 {n:'CAM INFO',at:'Status screen',what:'The number and name of the chosen camera, and its video format.',p:44,go:'status|1'},
 {n:'SCENE',at:'Status screen',what:'The scene file, ND filter, CC filter, ECC colour temperature and shutter in use.',p:45,go:'status|2'},
 {n:'ASSIGN',at:'Status screen',what:'The genlock state and whether DRS is on.',opts:'G/L: NG not locked, EXT locked to an outside signal, INT internal',p:45,go:'status|3'},
 {n:'GAIN',at:'SELECT KNOB1, upper dials',what:'The white balance: the gain of red, green and blue.',p:[41,43],go:'knob|0'},
 {n:'SKIN',at:'SELECT KNOB1, upper dials',what:'Skin tone detail, or skin correction when SKIN VOL is on S.CORR.',p:[41,43],go:'knob|1'},
 {n:'TEMP',at:'SELECT KNOB1, upper dials',what:'The colour temperature, with the red and blue gain beside it.',p:[41,43],go:'knob|2'},
 {n:'GAM',at:'SELECT KNOB1, upper dials',what:'The gamma of red, the whole picture and blue.',p:[41,43],go:'knob|3'},
 {n:'PED',at:'SELECT KNOB2, lower dials',what:'The black level: the master pedestal, or red, green and blue apart. G/M PED VOL chooses.',p:[41,43],go:'knob2|0'},
 {n:'FLARE',at:'SELECT KNOB2, lower dials',what:'The flare correction of red, green and blue.',p:[41,43],go:'knob2|1'},
 {n:'B.GAM',at:'SELECT KNOB2, lower dials',what:'The black gamma, for SDR or HDR. B.GAMMA VOL chooses.',p:[41,43],go:'knob2|2'},
 {n:'Main menu',at:'SETUP button',what:'The list of all menus, on 8 pages. EXEC opens the one with the cursor.',p:[46,47],go:'menu'}]});
Guide({title:'Panasonic AK-HRP1015',maker:'Panasonic',intro:'Slim remote operation panel for Panasonic studio cameras, for iris, black level, colour and all other picture settings. Every part and every setting is explained from the official manual, with a working copy of the display you can practise on.',example:'lower the gain',
 manual:{url:'https://pro-av.panasonic.net/manual/html/AK-HRP1015G(DVQP2379WA)_E/content/manual/hrp1015/90_appendix/AK-HRP1015G_full(DVQP2379WA)_E.pdf',name:'AK-HRP1015G Operating Instructions, DVQP2379WA',size:'PDF, 137 pages'},
 sources:[{n:'Drawing of the AK-HRP1015 (shape and places of the 3D model)',url:cad},{n:'Product page (photos: colours)',url:'https://pro-av.panasonic.net/en/products/ak-hrp1015gj/'}],
 dist:19.5,center:[0,0,0],floor:-4.95,views:RP1015_VIEWS,
 groups:[{id:'top',n:'Upper buttons',zoom:4.4},{id:'lcd',n:'Display and menu',zoom:4},{id:'menus',n:'Menu buttons',zoom:4},{id:'paint',n:'Paint dials',zoom:4},{id:'val',n:'Values, UP, DOWN and SEL',zoom:4},{id:'iris',n:'Iris and black level',zoom:4},{id:'cam',n:'Camera number and card',zoom:4},{id:'conn',n:'Connections and mounting',zoom:4}],
 controls:HRP1015_CONTROLS,tasks:HRP1015_TASKS,
 menus:{title:'Panel menus',intro:'This is a working copy of the display. The screens follow the pictures on pages 42 to 122 of the manual. The values at the start are the examples from those pictures, not factory settings. For CONNECT SETTING and CAMERA IP SETTING, this list shows the first page only. The other pages are the same for the next cameras, and you find them on the display.',frame:'menu.html',tabs},
 modelNote:'The model is measured from Panasonic’s drawing at real proportions: 82 × 355 × 124.4 mm with the brackets. The maker’s logo is left out on purpose, and the lamps and number displays are off. The big display shows the status screen with the examples from the manual.',
 unsure:['The inside of the memory card slot. The drawing and the photos do not show it.','The two label plates on the back are blank, because the drawing does not show their text.','The size of the lit area behind the glass of the display. It is estimated from the maker’s photo.'],
 gaps:['How far most picture settings go depends on the camera.','The manual has no pictures of the status screen with SKIN, TEMP, GAM, FLARE or B.GAM chosen. The practice screen uses the layout of GAIN and PED for them.','The manual does not show the file list of SD CARD LOAD or the letters for a lens file name.','It does not explain the ON and OFF marks in the title of some menus.','It names an UNDO button under RGB GAIN (page 68). This panel has no such button.','Pages 38 and 95 disagree about SENSE and COARSE in IRIS RELATIVE.','The connections Serial(AK), LAN(AK), Serial(AW) and LAN(AW) are announced for a later software version (page 111).','The ROP Setup Software for a computer (pages 125 to 131) is not copied here.'],
 build:RP1015_BUILD});
}
