/* Display, menu and dial of the DJI Video Transmitter. All of it from the user guide v1.2; p = printed page.
 v = choices the manual names. scr other = the manual describes it in words only. */
const MENUS={frame:'menu.html',title:'Display and menu',tabs:[
{n:'Home, Control mode',c:'screen',scr:'home',mode:'c',what:'Home screen when Broadcast mode is off. Tap a part of the display, or use the dial buttons.',items:[
 {id:'h-vid',n:'Video input status',at:'Home screen',p:9,what:'Shows if a video signal comes in.',opts:'White icon: there is a signal. Red icon with a cross: there is no signal',k:'no signal source camera'},
 {id:'h-bat',n:'Supply voltage',at:'Home screen',p:9,what:'The voltage of the battery or of the DC-in port.',k:'power battery accu volt'},
 {id:'h-num',n:'Device number',at:'Home screen',p:9,what:'The letter of this transmitter, A to P. You set it in the menu.',k:'name id letter'},
 {id:'h-sig',n:'Signal and connection',at:'Home screen, Broadcast mode off',p:9,what:'The connection with the receiver and the quality of the signal.',opts:'Green: connected. Orange: weak signal. Red: strong interference. Gray: disconnected',k:'bars reception connected'}]},
{n:'Home, Broadcast mode',c:'screen',scr:'home',mode:'b',what:'Home screen when Broadcast mode is on.',items:[
 {id:'h-code',n:'Broadcast code',at:'Home screen, Broadcast mode on',p:9,what:'The unique code of this transmitter.',k:'id identifier'},
 {id:'h-ch',n:'Channel',at:'Home screen, Broadcast mode on',p:9,what:'The channel in use, when you choose channels by hand. Press the dial twice to change it. AUTO means that the transmitter chooses, and that you can\'t change it by hand.',v:['CH1','AUTO'],k:'frequency'}]},
{n:'Menu',c:'dial',scr:'other',what:'Press the dial on the home screen. Turn it to choose and press it to confirm. The back button goes one screen back. The manual names these settings, but does not show the pages or their order.',items:[
 {id:'m-num',n:'Device number',at:'Menu',p:[9,10],what:'Gives this transmitter a letter.',v:'ABCDEFGHIJKLMNOP'.split(''),k:'name id letter'},
 {id:'m-bc',n:'Broadcast',at:'Menu',p:[8,10],what:'Turns Broadcast mode on or off. When it is on, any number of receivers can watch. After that, choose the channel.',v:['On','Off'],k:'many receivers unlimited monitors'},
 {id:'m-q',n:'Broadcast Quality',at:'Menu, only when Broadcast mode is on',p:10,what:'Picture quality in Broadcast mode. With Smooth you can choose from more channels.',v:['HD','Smooth'],exp:{HD:'40M for the downlink bandwidth on the remote monitor.',Smooth:'20M for the downlink bandwidth on the remote monitor.'},k:'bitrate bandwidth 40m 20m'},
 {id:'m-ch',n:'Channel status',at:'Menu',p:10,what:'Shows the state of the channels of the video link.',k:'frequency interference'},
 {id:'m-usb',n:'Type-C Function',at:'Menu',p:10,what:'What the USB-C port does.',v:['USB','Voice Call'],exp:{USB:'For firmware updates with DJI Assistant 2.','Voice Call':'For headphones with a microphone, in Control mode. Set it on the receiver too. You change the volume with the buttons on the headphones.'},k:'headset intercom talk update'},
 {id:'m-lang',n:'Language',at:'Menu',p:10,what:'Language of the display.',k:'taal'},
 {id:'m-info',n:'Device information',at:'Menu',p:10,what:'Shows information about the transmitter.',k:'firmware version serial'}]},
{n:'Dial and buttons',c:'dial',scr:'home',mode:'c',what:'What the dial and the buttons do.',items:[
 {id:'k-press',n:'Press the dial',at:'Home screen or menu',p:[2,10],what:'Opens the menu, or confirms a setting.',k:'enter ok'},
 {id:'k-turn',n:'Turn the dial',at:'Menu',p:[2,10],what:'Goes to another setting.',k:'scroll select'},
 {id:'k-hold',n:'Hold the dial',at:'Control mode',p:7,what:'Starts linking. The LINK light blinks red and green.',k:'pair connect link'},
 {id:'k-twice',n:'Press the dial twice',at:'Home screen',p:9,what:'Changes the channel quickly, when channels are chosen by hand.',k:'channel shortcut'},
 {id:'k-back',n:'Press the back button',at:'Menu',p:[2,10],what:'Goes back to the screen before.',k:'return exit'},
 {id:'k-pow',n:'Power button',at:'Any time',p:2,what:'Press it once to turn the transmitter on. Hold it to turn it off.',k:'on off start'}]},
{n:'LINK light',c:'lled',scr:'home',mode:'c',what:'The light on the corner tells you the state of the connection.',items:[
 {id:'l-r',n:'Red, stays on',at:'LINK light',p:8,what:'The transmitter is on, but not connected.'},
 {id:'l-rg',n:'Blinks red and green',at:'LINK light',p:8,what:'Linking.',k:'pairing'},
 {id:'l-g',n:'Green, stays on',at:'LINK light',p:8,what:'Linked in Control mode, and the wireless video works. It is also green when Broadcast mode is on.'},
 {id:'l-b',n:'Blinks red',at:'LINK light',p:8,what:'Something is broken. Ask DJI Support.',k:'fault error malfunction'}]}]};
