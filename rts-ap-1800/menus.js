/* Light signals of the AP-1800 from the list on p. 92 of the manual, reset steps from p. 120-121. c = colour, b = blinks. */
const AP_LIGHTS=[
 {id:'ok',c:'green',n:'Power is on, normal operation',what:'The access point is ready for use.',p:[29,92]},
 {id:'boot',c:'orange',n:'Starting up',what:'The access point is booting. Wait until the light is solid green.',p:[29,92]},
 {id:'rs',c:'green',b:1,n:'Normal reset',what:'You see this after you have held the reset button for 3 seconds.',p:[92,121]},
 {id:'fr',c:'orange',b:1,n:'Factory reset, or a software update is running',what:'The two have the same signal. During an update, leave the power and the network connected.',p:[92,116,120]},
 {id:'fd',c:'red',b:1,n:'Factory settings are being put back',what:'You see this after the second long press of a factory reset.',p:[92,121]},
 {id:'err',c:'red',n:'Error',what:'The manual does not say which error.',p:[92]}];
const AP_SIG=x=>(x.b?'Blinks ':'Solid ')+x.c;
const AP_TABS=()=>[{n:'Power light',items:AP_LIGHTS.map(x=>({n:AP_SIG(x)+': '+x.n,what:x.what,p:x.p,go:x.id}))},{n:'Reset button',items:[
 {n:'Normal reset',what:'Hold for 3 seconds until the light blinks green, then let go. The access point restarts and keeps its settings.',p:[121],go:'normal'},
 {n:'Factory reset',what:'Hold for 10 seconds until the light blinks orange and let go. Hold again for 10 seconds until it blinks red and let go. The access point restarts with the factory settings. It stops the reset if you do not press the button for 3 seconds.',p:[120,121],go:'factory'},
 {n:'Test mode',what:'Holding the button for 20 seconds starts the TBR-6 test mode. That is only for test agencies. To leave it, unplug the power and plug it in again.',p:[121,122]}]}];
