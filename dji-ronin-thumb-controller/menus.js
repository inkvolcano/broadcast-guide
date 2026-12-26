/* Menu of the Ronin Thumb Controller, from the user manual v1.0, pages 11 to 15. p = page, scr = page of the practice screen, v = choices, def = default (underlined in the diagram on p. 12). */
const MENUS={frame:'menu.html',title:'Screen of the Thumb Controller',tabs:[
{n:'First page',c:'oled',scr:'home',what:'What you see after you turn it on, as pictured on p. 11. Hold the center of the stick to open the menu.',items:[
 {id:'sig',n:'Signal',at:'First page',scr:'home',p:11,what:'The strength of the signal.'},
 {id:'bars',n:'Axis position',at:'First page',scr:'home',p:11,what:'The position of the axes. The picture shows T for tilt and P for pan.',k:'pan tilt roll'},
 {id:'sicon',n:'SmoothTrack mode',at:'First page',scr:'home',p:[11, 15],what:'ST means SmoothTrack is on. STA means Auto Center. The manual does not show the icon for ST Off.'},
 {id:'spi',n:'Follow speed',at:'First page',scr:'home',p:[11, 15],what:'S>>> is Fast, S>> is Normal and S> is Slow.'},
 {id:'bat',n:'Battery',at:'First page',scr:'home',p:11,what:'How full the battery is.'}]},
{n:'Gimbal',c:'stick',scr:'gim',what:'How the gimbal follows, and calibration.',items:[
 {id:'mode',n:'Mode',at:'Gimbal',scr:'gim',p:13,what:'ST On: the gimbal follows softly, and the stick moves pan. ST Off: pan stays where the stick left it. Auto Center: it follows softly, and pan goes back to the front when you let the stick go.',v:['ST On','ST Off','Auto Center'],def:'ST On',k:'smoothtrack'},
 {id:'fspeed',n:'Follow Speed',at:'Gimbal',scr:'gim',p:13,what:'How fast SmoothTrack follows. You set the value of each speed in the DJI Assistant app or on a computer.',v:['Slow','Normal','Fast'],def:'Slow'},
 {id:'cali',n:'Calibration',at:'Gimbal',scr:'gim',p:[13, 14],what:'Cali System repairs drift and takes about 90 seconds. Auto Tune sets the stiffness of the motors and takes about 20 seconds. Do not touch the gimbal, and do not use the stick.',v:['Cali System','Auto Tune'],k:'drift stiffness'}]},
{n:'Channel',c:'stick',scr:'cha',what:'What the stick does.',items:[
 {id:'m-ud',n:'Mapping, Up/Down',at:'Channel',scr:'cha',p:[12, 14],what:'The axis that you move with up and down. If both directions get the same axis, only the last choice counts.',v:['Pan','Roll','Tilt','None'],def:'Tilt'},
 {id:'m-lr',n:'Mapping, Left/Right',at:'Channel',scr:'cha',p:[12, 14],what:'The axis that you move with left and right. If both directions get the same axis, only the last choice counts.',v:['Pan','Roll','Tilt','None'],def:'Pan'},
 {id:'d-ud',n:'Direction, Up/Down',at:'Channel',scr:'cha',p:[12, 14],what:'Normal: the gimbal moves in the direction of the stick. Reverse: the other way.',v:['Normal','Reverse'],def:'Normal'},
 {id:'d-lr',n:'Direction, Left/Right',at:'Channel',scr:'cha',p:[12, 14],what:'Normal: the gimbal moves in the direction of the stick. Reverse: the other way.',v:['Normal','Reverse'],def:'Normal'}]},
{n:'Settings',c:'stick',scr:'set',what:'Settings of the Thumb Controller itself.',items:[
 {id:'sens',n:'Sensitivity',at:'Settings',scr:'set',p:[12, 14],what:'How strongly the gimbal reacts to the stick.',v:['Low','High'],def:'Low'},
 {id:'sleep',n:'Sleep',at:'Settings',scr:'set',p:[12, 15],what:'Turns the screen off when you do not use it for this time.',v:['1min','5min','10min','Never'],def:'Never'},
 {id:'poff',n:'Power off',at:'Settings',scr:'set',p:[12, 15],what:'Turns the Thumb Controller off when you do not use it for this time.',v:['10min','30min','60min','Never'],def:'Never'},
 {id:'short',n:'Shortcut',at:'Settings',scr:'set',p:[12, 15],what:'Lets you tap the stick twice on the first page. Right: ST Off. Left: ST On. Down: Auto Center. Up: the next follow speed.',v:['On','Off'],def:'Off',k:'double tap'},
 {id:'def',n:'Default Setting',at:'Settings',scr:'set',p:[12, 15],what:'Restore puts all settings back to the defaults.',k:'reset factory'},
 {id:'about',n:'About',at:'Settings',scr:'set',p:[12, 15],what:'The version of the firmware.',k:'version'}]}]};
