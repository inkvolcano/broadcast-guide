/* Light signals of the CB-1000, from the tables on p. 33 and 215 of the manual. c = colour, b = blinks. */
const CB_LIGHTS=[
 {id:'empty',n:'Nothing in the bay',sig:'Light off',what:'The bay is empty. All bay lights are also off when the charger itself is off.',p:[33]},
 {id:'low',c:'amber',b:1,n:'Charging, below 75%',sig:'Blinks amber',what:'The battery is charging and is less than 75% full.',p:[33,215]},
 {id:'high',c:'green',b:1,n:'Charging, above 75%',sig:'Blinks green',what:'The battery is more than 75% full and still charging.',p:[33,215]},
 {id:'full',c:'green',n:'Fully charged',sig:'Solid green',what:'The battery is full.',p:[33,215]},
 {id:'temp',c:'red',b:1,n:'Battery too hot or too cold',sig:'Blinks red',what:'The temperature of the battery in this bay is too high or too low.',p:[33,215]},
 {id:'error',c:'red',n:'Battery error',sig:'Solid red',what:'There is an error in the battery, or a problem with its connection in the bay.',p:[33,215]}];
const CB_TABS=()=>[{n:'Bay lights',what:'Each bay has its own light, B1 to B5.',items:CB_LIGHTS.map(x=>({n:x.sig+': '+x.n,what:x.what,p:x.p,go:x.id}))},
 {n:'Power button',items:[
 {n:'Switch on',what:'Hold the button for 2 seconds. All bay lights flash red, go out, and flash green. Then the button lights up green.',p:[25,33],go:'on'},
 {n:'Switch off',what:'Hold the button for 4 seconds. The green light in the button goes out.',p:[25,33],go:'off'},
 {n:'ECO mode',what:'The charger saves power by itself: 10 minutes after a full charger has finished charging, or 10 minutes after you switched it on while empty. The button then flashes at half brightness, 1 second on and 2 seconds off. Press it for 1 second to leave this mode.',p:[33],go:'eco'}]}];
