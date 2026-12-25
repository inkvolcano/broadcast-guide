/* Display, menu and dial of the DJI Video Receiver. All of it from the user guide v1.0; p = page.
 v = choices the manual names. scr other = the manual describes it in words only. */
const MENUS={frame:'menu.html',title:'Display and menu',tabs:[
{n:'Home, Control mode',c:'screen',scr:'home',mode:'c',what:'Home screen in Control mode. Tap a part of the display, or use the dial buttons.',items:[
 {id:'h-fmt',n:'Video format',at:'Home screen',p:11,what:'Resolution and frame rate of the picture that comes from the transmitter.',k:'1080p fps'},
 {id:'h-bat',n:'Supply voltage',at:'Home screen',p:11,what:'The voltage of the battery or of the DC-in port.',k:'power battery accu volt'},
 {id:'h-ctrl',n:'Control device',at:'Home screen, Control mode',p:11,what:'Shows if this receiver is Control A or Control B.',k:'ctrl-a ctrl-b'},
 {id:'h-ch',n:'Channel',at:'Home screen, Control mode',p:11,what:'The channel in use, with a dot for its quality. Press the dial twice to change the channel quickly.',opts:'Green dot: strong. Red dot: weak',k:'frequency'},
 {id:'h-sig',n:'Signal strength and bitrate',at:'Home screen',p:11,what:'How strong the video link is, and how many megabits per second arrive.',opts:'Green: strong. Orange: moderate. Red: weak',k:'bars rx mbps reception'}]},
{n:'Home, Broadcast mode',c:'screen',scr:'home',mode:'b',what:'Home screen in Broadcast mode.',items:[
 {id:'h-num',n:'Transmitter you watch',at:'Home screen, Broadcast mode',p:11,what:'The device number of the transmitter. Press the dial twice for the last search results. There you can choose another transmitter or search again.',k:'device number letter'},
 {id:'h-chb',n:'Channel',at:'Home screen, Broadcast mode',p:11,what:'The channel in use. The quality of each channel is in the menu.',k:'frequency'}]},
{n:'Menu',c:'dial',scr:'other',what:'Press the dial on the home screen. Turn it to choose and press it to confirm. The back button goes one screen back. The manual lists these settings in this order, but only shows the Connect page.',items:[
 {id:'q-con',n:'Connect',at:'Menu',scr:'connect',p:[9,10,12],what:'Choose Control or Broadcast. After Control you also choose Control A or Control B.',v:['Control A','Control B','Broadcast'],exp:{'Control A':'Longer range, more channels and less trouble from other signals. Link this receiver first when you use two.','Control B':'The second receiver in Control mode.',Broadcast:'Any number of receivers can watch. The receiver searches for transmitters, and you choose one.'},k:'link pair control broadcast mode'},
 {id:'q-ch',n:'Channel',at:'Menu',p:12,what:'Shows the signal quality of each channel. In Control mode you also choose the channel here. In Broadcast mode it only helps you to choose one on the transmitter.',k:'frequency interference'},
 {id:'q-num',n:'Device Number',at:'Menu, only in Broadcast mode',p:12,what:'Shows the last search results. Choose another transmitter or search again.',k:'switch transmitter refresh'},
 {id:'q-fan',n:'Fan Mode',at:'Menu',p:12,what:'How the fan runs. With Low Noise, the fan goes back to Standard by itself when the receiver gets too hot.',v:['Standard','Low Noise'],k:'silent noise cooling heat'},
 {id:'q-usb',n:'Type-C Function',at:'Menu',p:12,what:'What the USB-C port does.',v:['USB','Voice Call'],exp:{USB:'For firmware updates with DJI Assistant 2.','Voice Call':'For headphones with a microphone, in Control mode. Set it on the transmitter too. You change the volume with the buttons on the headphones.'},k:'headset intercom talk update'},
 {id:'q-lat',n:'Low Latency',at:'Menu',p:12,what:'When it is on, the picture is changed to 60 frames per second.',v:['On','Off'],k:'delay lag 60fps'},
 {id:'q-lang',n:'Language',at:'Menu',p:12,what:'Language of the display.',k:'taal'},
 {id:'q-info',n:'Device Info',at:'Menu',p:12,what:'Shows the serial number and the firmware version.',k:'firmware version serial'}]},
{n:'Dial and buttons',c:'dial',scr:'home',mode:'c',what:'What the dial and the buttons do.',items:[
 {id:'k-press',n:'Press the dial',at:'Home screen or menu',p:6,what:'Opens the menu, or confirms a setting.',k:'enter ok'},
 {id:'k-turn',n:'Turn the dial',at:'Menu',p:6,what:'Goes to another setting.',k:'scroll select'},
 {id:'k-hold',n:'Hold the dial',at:'Home screen',scr:'link',p:[6,9,10],what:'In Control mode it starts linking. In Broadcast mode it searches for transmitters.',k:'pair connect link search refresh'},
 {id:'k-twice',n:'Press the dial twice',at:'Home screen',p:6,what:'In Control mode you choose the channel. In Broadcast mode you choose the transmitter.',k:'channel shortcut device'},
 {id:'k-back',n:'Press the back button',at:'Menu',p:6,what:'Goes back to the screen before.',k:'return exit'},
 {id:'k-pow',n:'Power button',at:'Any time',p:6,what:'Press it once to turn the receiver on. Hold it to turn it off.',k:'on off start'}]},
{n:'LINK light',c:'lled',scr:'home',mode:'c',what:'The light on the corner tells you the state of the connection.',items:[
 {id:'l-r',n:'Red, stays on',at:'LINK light',p:10,what:'The receiver is on, but not connected.'},
 {id:'l-rg',n:'Blinks red and green',at:'LINK light',p:10,what:'Linking.',k:'pairing'},
 {id:'l-g',n:'Green, stays on',at:'LINK light',p:10,what:'Linked in Control mode, and the wireless video works. The manual also gives this color for Broadcast mode.'},
 {id:'l-b',n:'Blinks red',at:'LINK light',p:10,what:'Something is broken. Ask DJI Support.',k:'fault error malfunction'}]}]};
