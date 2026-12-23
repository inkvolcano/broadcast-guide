/* Light signals of the AP-1000, from the tables on p. 15-16 and the reset steps on p. 200-201 of the manual. l = light, c = colour, b = blinks. */
const AP_LIGHTS=[
 {id:'p1',l:'power',c:'green',n:'Power source present',what:'Any valid power source gives a solid green light.',p:[15]},
 {id:'p2',l:'power',c:'green',b:1,n:'Reset started',what:'You see this during a normal reset.',p:[16]},
 {id:'p3',l:'power',c:'amber',b:1,n:'Factory reset, first long press',what:'The first press of 10 seconds has started the factory reset.',p:[16]},
 {id:'p4',l:'power',c:'red',b:1,n:'Factory reset, second long press',what:'The second press of 10 seconds confirms the factory reset.',p:[16]},
 {id:'p5',l:'power',c:'red',n:'Reset failure',what:'The reset did not work.',p:[16]},
 {id:'s1',l:'status',c:'green',n:'Fully started, DECT module connected',what:'The access point has started and its radio part is connected.',p:[16]},
 {id:'s2',l:'status',c:'green',b:1,n:'Still starting or connecting',what:'There is only a partial connection, or none.',p:[16]},
 {id:'s3',l:'status',c:'amber',n:'DECT OTA enabled',what:'The table gives this name only and does not explain it.',p:[16]},
 {id:'s4',l:'status',c:'amber',b:1,n:'Flash update in progress',what:'The unit is being updated. Leave the power and the network connected.',p:[16,195,197]},
 {id:'f1',l:'fault',c:'red',n:'Firmware update failed',what:'You see this only when you update the firmware.',p:[16]},
 {id:'f2',l:'fault',c:'red',b:1,n:'Settings not saved, DECT error or temperature out of range',what:'Three causes share this signal: settings could not be written to memory, the radio part has an error, or the temperature is out of range. For a radio error, IPedit shows the error.',p:[16]},
 {id:'f3',l:'fault',c:'amber',n:'OMNEO connection error',what:'There is a problem with the OMNEO audio connection over the network.',p:[16]},
 {id:'f4',l:'fault',c:'amber',b:1,n:'Ethernet not connected',what:'The fault code is visible in IPedit, for example NETWORK-3.',p:[16]},
 {id:'l1',l:'locate',c:'green',b:1,n:'Locate activated',what:'Blinks for 60 seconds so you can find this unit among others.',p:[16]}];
const AP_LN={power:'Power light',status:'Status light',locate:'Location light',fault:'Fault light'};
const AP_SIG=x=>(x.b?'Blinks ':'Solid ')+x.c;
const AP_TABS=()=>Object.keys(AP_LN).map(l=>({n:AP_LN[l],items:AP_LIGHTS.filter(x=>x.l==l).map(x=>({n:AP_SIG(x)+': '+x.n,what:x.what,p:x.p,go:x.id}))})).concat([{n:'Reset button',what:'The button sits behind a small hole inside the cable door.',p:[200,201],items:[
 {n:'Normal reset',what:'Hold for 3 seconds until the power light blinks green, then let go. The unit restarts and keeps its settings.',p:[201],go:'normal'},
 {n:'Factory reset',what:'Hold for 10 seconds until the power light blinks amber. Let go and press again within 1 second, then hold for another 10 seconds until it blinks red. Let go: the unit restarts with the factory settings.',warn:'Never unplug the unit while this runs.',p:[200,201],go:'factory'}]}]);
