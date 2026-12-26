/* The screen and the keys of the DJI Focus remote controller. All of it from the user manual v1.2; p = page. scr = the page of the screen; other = the manual describes it in words only; btn = keys.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',title:'Screen and menu',tabs:[
{n:'Main page',c:'oled',scr:'main',what:'What you see when the remote controller and the motor are on. Choose Calibrate or Menu with the arrow keys and OK.',items:[
 {id:'bat',n:'Battery level',at:'Main page, top right',p:15,what:'The battery of the remote controller.',k:'accu'},
 {id:'calst',n:'OK icon',at:'Main page, top',p:[15,16],what:'Shows if the motor is calibrated.',opts:'On: the motor works normally. Blinking: the motor was moved, calibrate it again. No icon: the motor does not follow the wheel well, calibrate it',k:'calibration status'},
 {id:'sig',n:'Signal',at:'Main page, top left',p:15,what:'The strength of the wireless signal.',k:'wireless antenna'},
 {id:'pct',n:'Percentage',at:'Main page',p:15,what:'How far the focus wheel is turned.',k:'travel position'},
 {id:'bar',n:'Bar',at:'Main page',p:15,what:'The same as the percentage: how far the focus wheel is turned.',k:'travel position'}]},
{n:'Calibrate',c:'oled',scr:'cal',what:'Finds the two ends of the lens. Needed when you change the lens or move the motor. The motor remembers the last calibration. It keeps 1 mm free at both ends.',items:[
 {id:'c-auto',n:'Auto',at:'Calibrate',p:15,what:'For a lens with hard stops. The motor turns to both ends by itself. Then choose Back to keep it, or Stop to cancel. You can also press A and B together.',k:'automatic lens'},
 {id:'c-rem',n:'Manual-Remote',at:'Calibrate',p:15,what:'For a lens that turns without end. Choose Start. Hold the up arrow until the upper end and choose OK. Hold the down arrow until the lower end and choose OK.'},
 {id:'c-hand',n:'Manual-Hand',at:'Calibrate',p:15,what:'For a lens that turns without end. Choose Start. Turn the lens by hand to the upper and the lower end, and choose OK at each.'}]},
{n:'Motor Parameters',c:'gear',scr:'mot',what:'How the motor works. In the Menu.',items:[
 {id:'m-ct',n:'Calibration Torque',at:'Menu, Motor Parameters',p:16,what:'How strongly the motor pushes while it calibrates.',v:['Min','Normal','Max'],k:'force'},
 {id:'m-rt',n:'Run Torque',at:'Menu, Motor Parameters',p:16,what:'How strongly the motor pushes in normal use.',v:['Min','Normal','Max'],k:'force stiff lens'},
 {id:'m-sp',n:'Speed',at:'Menu, Motor Parameters',p:16,what:'How fast the motor turns.',v:['Slow','Medium','Fast']},
 {id:'m-ac',n:'Acceleration',at:'Menu, Motor Parameters',p:16,what:'How fast the motor gets up to speed.',v:['Slow','Medium','Fast']},
 {id:'m-rs',n:'Rack Speed',at:'Menu, Motor Parameters',p:16,what:'How fast the motor goes from one Quick Focus point to another. From 1% to 100%. It also depends on Speed and Acceleration.',k:'focus pull quick focus'},
 {id:'m-dir',n:'Direction',at:'Menu, Motor Parameters',p:16,what:'Which way the motor turns.',v:['Normal','Reversed'],k:'invert'},
 {id:'m-def',n:'Default',at:'Menu, Motor Parameters',p:16,what:'Puts the motor settings back to the default.',k:'reset'}]},
{n:'Settings',c:'oled',scr:'set',what:'Settings of the remote controller. In the Menu. The picture in the manual shows the first two lines.',items:[
 {id:'s-off',n:'Power Off',at:'Menu, Settings',p:16,what:'After this time without use, the remote controller turns off.',v:['10 min','30 min','60 min','Never'],k:'auto standby timer'},
 {id:'s-con',n:'Connect Motor',at:'Menu, Settings',p:[14,16],what:'Connects a new motor. Choose it, and press the link button on the motor within 5 seconds. Both lights blink slowly when it worked.',k:'link pair'},
 {id:'s-end',n:'Endpoints',at:'Menu, Settings',scr:'cal',p:16,what:'Makes a small turn of the wheel enough for the whole lens. Turn the wheel to the upper end and choose Set Point 1. Turn it to the lower end and choose Set Point 2.',k:'range limit'},
 {id:'s-led',n:'LED Control',at:'Menu, Settings',scr:'cal',p:16,what:'Turns the light of the remote controller and the light of the motor on or off, each by itself.',v:['On','Off'],k:'light dark'},
 {id:'s-def',n:'Default',at:'Menu, Settings',scr:'cal',p:16,what:'Puts the settings of the remote controller back to the default.',k:'reset'},
 {id:'s-ab',n:'About',at:'Menu, About',scr:'cal',p:16,what:'Shows the firmware version of the remote controller.',k:'version'}]},
{n:'Locked',c:'ok',scr:'lock',what:'The screen when the keys are locked.',items:[
 {id:'lockic',n:'Lock icon',at:'Main page, top',p:17,what:'The keys are locked. Only the power button and the OK button work. Press and hold OK to lock or unlock.',k:'lock keys'}]},
{n:'With Zenmuse X5',c:'comm',scr:'x5',what:'The screen when the remote controller is connected to the remote of a DJI Inspire 1 Pro or Raw. You do not have to calibrate then.',items:[
 {id:'x5con',n:'Connection icon',at:'Main page with Zenmuse X5, top left',p:19,what:'The manual shows a plug here. It means that the remote controller is connected with the cable.',k:'can bus cable'},
 {id:'x5ap',n:'Aperture',at:'Menu, Zenmuse X5 Settings',scr:'cal',p:[19,20],what:'Turns aperture control on or off. When it is on, the D key switches the wheel between focus and aperture.',v:['On','Off'],k:'iris'},
 {id:'x5dir',n:'Direction',at:'Menu, Zenmuse X5 Settings',scr:'cal',p:19,what:'Which way the lens turns.',v:['Normal','Reversed']},
 {id:'x5def',n:'Default',at:'Menu, Zenmuse X5 Settings',scr:'cal',p:19,what:'Puts these settings back to the default.'}]},
{n:'Keys',c:'nav',scr:'btn',what:'What the keys on the front do.',items:[
 {id:'k-nav',n:'Arrow keys',at:'Front',p:[7,16],what:'Move through the menu. On the main page the right arrow opens the Menu.'},
 {id:'k-ok',n:'OK key',at:'Front',p:[16,17],what:'Confirms a choice. On the main page it opens the Menu. Press and hold it to lock the keys.'},
 {id:'k-q',n:'A, B, C and D',at:'Front',p:17,what:'Each key remembers one focus point.',opts:'Press and hold until it blinks: save the point. Press: go to the point. Press the lit key again: leave Quick Focus. Press and hold a used key: erase the point',k:'quick focus preset'}]}]};
