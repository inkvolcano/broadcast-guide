/* List of the menu screens beside the working copy. */
const KORONA_MENUS=(()=>{const I=(n,what,p,go,opts)=>({n,what,p:[].concat(p),...(go&&{go}),...(opts&&{opts})});return{title:'Menus',intro:'A working copy of 12 menu screens and of the small Status Display beside the lever. They are drawn after the pictures in the user manual, with the names and values of those pictures. Karrera and Kayenne have the same menus.',frame:'menu.html',tabs:[
{n:'Everyday use',p:[202,203],what:'The bottom row of buttons chooses a menu, the row above it a page of that menu.',items:[
 I('Keyer, Mode','Choose a keyer and the kind of key.',[203],'keyer','Fixed Linear, Adj Linear, Luma Key, Chroma Key, Preset Pattern'),
 I('Source Ops, Aux Buses','Sources of the aux buses, with mix and wipe.',[216,217],'aux','Cut/Normal, Mix, Wipe'),
 I('ME, User Trans','Your own mixes, such as a camera flash.',[214,215],'utr','Mix Thru Matte, FAM, NAM'),
 I('DPM, Corner Pinning','Pull the corners of a picture to a new place.',[329],'pin'),
 I('Router, Control','Choose what an external router sends to the switcher.',[255],'rtr'),
 I('Devices, Event List','A list of clips or graphics to play.',[225,226,227],'evl')]},
{n:'Status Display',p:[148,252],what:'The small touch screen beside the lever. The manual pictures two of its modes.',items:[
 I('Macros (MAC)','Record, show and delete macros.',[148,149,150,152],'mac_sd','Attach Enable, Show Attach, Replace Attach, Delete, Append, Record'),
 I('Players (DEV)','Load and play clips from an external player.',[252,253],'dev_sd','Cue/Load, Play, Prev, Next')]},
{n:'Effects and macros',p:[125,137],what:'Memories that store settings (E-MEMs) and actions (macros).',items:[
 I('E-MEM, Register Ops','Copy and clear registers.',[126,127,128,129],'reg','Get, Put, Clear, Clear Sequence'),
 I('E-MEM, Timeline Edit','Change the keyframes of an effect.',[277],'tle'),
 I('Macros, Catalog','Find, record and play macros.',[152,153,154],'mac'),
 I('Macros, Attach','Tie macros to buttons.',[158],'att','Pre-Attach, Replace-Attach, Post-Attach'),
 I('Copy Swap, Macro','Copy, swap or delete macros.',[343],'cps','Copy, Swap, Delete')]},
{n:'Setup',p:[33],what:'How the panel behaves.',items:[
 I('Button Mapping','Which source each button gets.',[33,34,35],'map'),
 I('Panel Color Scheme','Rainbow, Tinted or Opal, and a color for each delegation button.',36),
 I('Source Colors','A color for each source.',[36,37]),
 I('Panel Saver Mode','The panel sleeps when nobody touches it. Set it on the Multi-Function Module: Panl, Bri.',179,null,'10, 20, 30 or 60 minutes')]}
]}})();
