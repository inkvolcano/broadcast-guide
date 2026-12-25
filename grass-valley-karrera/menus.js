/* List of the menu screens beside the working copy. */
const KARRERA_MENUS=(()=>{const I=(n,what,p,go,opts)=>({n,what,p:[].concat(p),...(go&&{go}),...(opts&&{opts})});return{title:'Menus',intro:'A working copy of 12 menu screens. The menu application is the same for Karrera, Kayenne and GV Korona. The screens are drawn after the pictures in the 2021 user manual for all three, so older software can look a little different. Names and values are the examples from those pictures.',frame:'menu.html',tabs:[
{n:'Everyday use',p:[195,196,197],what:'The bottom row of buttons chooses a menu, the row above it a page of that menu.',items:[
 I('Keyer, Mode','Choose a keyer and the kind of key.',[197],'keyer','Fixed Linear, Adj Linear, Luma Key, Chroma Key, Preset Pattern'),
 I('Source Ops, Aux Buses','Sources of the aux buses, with mix and wipe.',[213,214],'aux','Cut/Normal, Mix, Wipe'),
 I('ME, User Trans','Your own mixes, such as a camera flash.',[210,211],'utr','Mix Thru Matte, FAM, NAM'),
 I('Corner Pinning','Pull the corners of a picture to a new place.',[279,281,282],'pin'),
 I('Router, Control','Choose what an external router sends to the switcher.',[172,173],'rtr'),
 I('Devices, Event List','A list of clips or graphics to play.',[162,168],'evl')]},
{n:'Effects and macros',p:[127,132],what:'Memories that store settings (E-MEMs) and actions (macros).',items:[
 I('E-MEM, Register Ops','Copy and clear registers.',[130],'reg','Get, Put, Clear, Clear Sequence'),
 I('E-MEM, Timeline Edit','Change the keyframes of an effect.',[224],'tle'),
 I('Macros, Catalog','Find, record and play macros.',[138],'mac'),
 I('Macros, Attach','Tie macros to buttons.',[140],'att','Pre-Attach, Replace-Attach, Post-Attach'),
 I('Copy Swap, Macro','Copy, swap or delete macros.',[295],'cps','Copy, Swap, Delete')]},
{n:'Setup',p:[23],what:'How the panel behaves.',items:[
 I('Button Mapping','Which source each button gets.',[23,24,25,26],'map')]}
]}})();
