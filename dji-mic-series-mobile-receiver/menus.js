/* The Wireless Mic page of the DJI Mimo app as pictured on p. 10 of the user manual v1.0. p = page, v = choices. */
const MENUS={frame:'menu.html',title:'Wireless Mic page of the DJI Mimo app',tabs:[
{n:'Wireless Mic',c:'plug',scr:'main',what:'The page in the DJI Mimo app with the receiver in the phone. Values are the ones in the picture in the manual.',items:[
 {id:'more',n:'More',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'The name, the serial numbers and the version of the firmware. Tap the version to install the newest one.',k:'firmware update serial'},
 {id:'conn',n:'Connected',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'The receiver is connected.'},
 {id:'rx',n:'RX',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'The name of the receiver.'},
 {id:'chan',n:'Audio Channel',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'Mono or Stereo. The manual does not explain the difference.',v:['Mono','Stereo']},
 {id:'safe',n:'Safety Track',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'Works only in Mono. The app says that you can separate the tracks later in your editing program.',v:['On','Off'],k:'backup'},
 {id:'gain',n:'Gain Control',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'How loud the sound of the microphones is. The picture shows 0 dB in the middle of five steps.',k:'volume level'},
 {id:'mgain',n:'Monitoring Gain',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'How loud you hear it yourself, from -12 to +12 dB.',k:'headphones volume'},
 {id:'spk',n:'Plug-Free External Speaker',at:'DJI Mimo, Wireless Mic',scr:'main',p:[9,10],what:'The app says: when it is on, attach the mobile device adapter to the expansion port of the receiver and connect it to the phone for sound output. The rest of the text is cut off in the picture.',v:['On','Off'],k:'speaker'}]}]};
