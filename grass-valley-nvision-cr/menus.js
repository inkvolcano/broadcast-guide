/* List beside the working copies. p = printed page. */
const CR_MENUS=(()=>{const I=(n,what,p,go,opts)=>({n,what,p,go,...(opts&&{opts})});return{title:'Panels and setup program',intro:'Two button panels that work by the rules in the manual, and the pages of the setup program (Compact Router System Configurator, CRSC) that the manual pictures. Names, addresses and values are the examples from those pictures.',frame:'menu.html',tabs:[
{n:'Button panels',p:[93,94],what:'Press a destination first, then a source.',items:[
 I('CP1616 in standard mode','Switch, lock, and split levels.',[68,99,100,107,110],'cp'),
 I('CP1602-CQX','Smooth transitions: kind and speed.',[97,107],'cqx','Cut, V-Fade, Cut-Fade, Fade-Cut; Slow, Med, Fast')]},
{n:'Network and levels',p:[8,19,25],what:'Find the devices and divide the routers.',items:[
 I('Show Products Online','All devices that the computer finds.',[17],'prod'),
 I('Ethernet Settings','Addresses of routers and remote panels.',[20,22],'eth'),
 I('Configure Router Levels','Divide a router into levels.',[26,28],'lev'),
 I('Setup Machine Control Router','Kind of each machine control port.',[33,34],'mach','Dynamic, Master, Slave, Controlling, Controlled')]},
{n:'Panels',p:[37,40],what:'What the buttons of a remote panel do.',items:[
 I('Program Remote Panels','Give each button a function and a name.',[40,41,42,43,44],'prog','Destination, Level, Salvo, Source, Unused'),
 I('Setup NV9000 Remote Panel','Use the panel in an NV9000 system.',[59,60],'nv')]},
{n:'Check and maintain',p:[49,53,57],what:'See routes, clear locks, update.',items:[
 I('View Router Crosspoints','See and make connections in a grid.',[50,52],'xp','Undo Last Take'),
 I('Firmware Updates','Update or reset devices.',[53,54,55,56],'fw'),
 I('Lock Maintenance','Clear locks that a panel cannot clear.',[57,58],'lock')]}
]}})();
