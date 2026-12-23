/* KAIROS control panels AT-KC10C1 and AT-KC10C2: the screens of the numeric keypad (large panel) and of the upper transition display (both panels).
   Source: KAIROS Operating Guide DVQP2366PB, pages 183 to 207. Screens, key places and example values are those of the pictures there. */
/* keypad screen: t = title lines, x = cancel top left, b = backspace top right, a = arrows left and right, k = place 0 to 11: [name, icon, action, what it does, page] */
const KC_NUM=(dot)=>({...Object.fromEntries([1,2,3,4,5,6,7,8,9].map((n,i)=>[i,[String(n),'','d:'+n]])),...(dot?{9:['.','','d:.']}:{}),10:['0','','d:0'],11:['OK','ok','ok']});
window.KC_PAD={
 home:{t:'core',p:189,k:{0:['Connect','core','s:connect','Enter the IP address of the KAIROS core and connect the panel to it.',189],1:['Config','gears','s:config','Opens the settings for the user: brightness, profile, contrast, font size and screensaver.',193],2:['Extens.','core','m:ext','Holds Connect and Disconnect for a second core. They work like those of the first core.',189],3:['Discon.','net','discon','Ends the connection with the core.',189],9:['Setup','gears','s:setup','Opens the network settings, the calibration, Reboot and Restart.',189],11:['Lock','lock','s:lock','Locks the panel with a code.',195]}},
 connect:{t:'Enter Server address',x:1,b:1,v:'server',p:189,up:'home',k:KC_NUM(1)},
 setup:{t:'Setup',x:1,p:189,up:'home',k:{0:['IP-Addr.','net','s:ip','The IP address of the control panel itself.',190],1:['Netm.','net','s:mask','The netmask of the control panel.',190],2:['Gatew.','net','s:gate','The gateway address of the control panel.',190],3:['DNS','net','s:dns','The address of the DNS server for the control panel.',190],6:['Calibr.','fader','cal:f','Calibrates the faders. Follow the steps on the upper transition display.',191],7:['Calibr.','joy','cal:j','Calibrates the joystick. Follow the steps on the upper transition display.',192],9:['Reboot','reboot','s:reboot','Restarts the whole panel, operating system and software, like switching it off and on.',192],10:['Restart','restart','s:restart','Restarts only the software of the panel.',193]}},
 ip:{t:'Enter IP-Address',x:1,b:1,v:'ip',p:190,up:'setup',k:KC_NUM(1)},
 mask:{t:'Enter Netmask',x:1,b:1,v:'mask',p:190,up:'setup',k:KC_NUM(1)},
 gate:{t:'Enter Gateway',x:1,b:1,v:'gate',p:190,up:'setup',k:KC_NUM(1)},
 dns:{t:'Enter DNS',x:1,b:1,v:'dns',p:190,up:'setup',k:KC_NUM(1)},
 reboot:{t:'System is going|to reboot.|Continue?',x:1,p:192,up:'setup',k:{11:['OK','ok','boot']}},
 restart:{t:'Software is going|to be restarted.|Continue?',x:1,p:193,up:'setup',k:{11:['OK','ok','boot']}},
 config:{t:'Config',x:1,p:193,up:'home',k:{0:['Brightn.','sun','s:bright','How bright the light in the buttons is, from 0 to 100%.',193],1:['Profile','user','s:profile','Chooses one of the panel profiles 1 to 8.',194],2:['Info','info','s:info','Shows the software version. You only read it here.',194],3:['Contrast','contr','s:contrast','The contrast of the lit buttons: High, Mid, Low or Sapphire.',194],4:['Fontsize','font','s:font','The size of the text in the displays above the crosspoint buttons.',195],5:['ScreenS.','saver','s:saver','Switches the screensaver on or off and sets when it starts.',195]}},
 bright:{t:'Brightness',x:1,b:1,v:'bright',p:193,up:'config',k:KC_NUM()},
 profile:{t:'Select Profile',x:1,ch:'profile',p:194,up:'config',k:{...Object.fromEntries([1,2,3,4,5,6,7,8].map((n,i)=>[i,['Profile-'+n,'user','c:Profile '+n]])),11:['OK','ok','ok']}},
 info:{t:'Version|2.0.0',x:1,p:194,up:'config',k:{}},
 contrast:{t:'LED Contrast',x:1,ch:'contrast',p:194,up:'config',k:{0:['High','contr','c:High'],1:['Mid','contr','c:Mid'],2:['Low','contr','c:Low'],3:['Sapphire','contr','c:Sapphire'],11:['OK','ok','ok']}},
 font:{t:'Font Size',x:1,ch:'font',p:195,up:'config',k:{0:['Auto','font','c:Auto'],1:['Small','font','c:Small'],2:['Big','font','c:Big'],11:['OK','ok','ok']}},
 saver:{t:'Screensaver',x:1,ch:'saver',p:195,up:'config',k:{0:['Off','saver','c:Off'],1:['10 Min','saver','c:10 Min.'],2:['30 Min','saver','c:30 Min.'],3:['60 Min','saver','c:60 Min.'],4:['120 Min','saver','c:120 Min.'],5:['180 Min','saver','c:180 Min.'],6:['On','saver','c:On'],11:['OK','ok','ok']}},
 lock:{t:'Set unlock code',x:1,b:1,v:'code',p:195,up:'home',k:KC_NUM()},
 locked:{t:'',b:1,v:'code',p:195,k:{...KC_NUM(),11:['Unlock','ok','unlock']}},
 dur:{t:'Kairos|All duration',x:1,b:1,v:'dur',p:184,up:'back',k:KC_NUM()},
 dur1:{t:'Panasonic|Duration',x:1,b:1,v:'dur1',p:184,up:'back',k:KC_NUM()},
 macro:{t:'macro',a:1,p:197},
 delay:{t:'Insert Delay',a:1,p:197,k:{...Object.fromEntries([1,3,5,10,30,50,100,300,500].map((n,i)=>[i,[n+' Frm','time','delay:'+n]])),11:['Record','rec','rec',null,null,1]}},
 vtr:{t:'vtr',a:1,p:198,k:{0:['Begin','begin','vt:Begin'],2:['End','end','vt:End'],3:['Step-','stepb','vt:Step-'],4:['Loop','loop','vloop'],5:['Step+','stepf','vt:Step+'],6:['Reverse','rev','vt:Reverse'],7:['Pause','pause','vt:Pause'],8:['Play','play','vt:Play']}},
 tl:{t:'Scene Snapshots|1-10',a:1,p:199}
};
/* transition display, pages 2 to 4: [id, row, from, width (of 12), label, icon, kind, what, page] */
window.KC_TD={
 2:[['core',0,0,3.9,'core','ok','ip','The connection with the KAIROS core and its IP address.',[203,204]],['discore',0,3.95,1,'','net','net','Ends the connection with the core.',204],['ext',0,5,3.9,'ext','ok','ip','The connection with the second core and its IP address.',[203,204]],['disext',0,8.95,1,'','net','net','Ends the connection with the second core.',204],
  ['profile',1,.6,1.85,'Profile','user','c','The panel profile. Each size of panel has its own profiles 1 to 8.',202],['font',1,2.48,1.85,'Font Size','font','c','The size of the text in the displays above the crosspoint buttons: Auto, Small or Big.',203],['contrast',1,4.36,1.85,'Contrast','contr','c','The contrast of the source buttons: High, Mid, Low, or the blue colour scheme Sapphire.',203],['bright',1,6.24,1.85,'Brightness','sun','n','How bright all buttons are, from 0 to 100%.',203],['saver',1,8.12,1.83,'Screensaver','saver','c','Switches the screensaver on or off, or sets the time before it starts.',204]],
 3:[['ip',0,0,2.45,'IP-Address','net','ip','The IP address of the control panel.',204],['mask',0,2.5,2.45,'Netmask','net','ip','The netmask of the control panel.',204],['gate',0,5,2.45,'Gateway','net','ip','The gateway address of the control panel.',204],['dns',0,7.5,2.45,'DNS','net','ip','The address of the DNS server.',204],
  ['ver',1,1.25,2.45,'Version 2.0.0','','i','The software version that runs on the panel. You only read it here.',204],['host',1,3.75,2.45,'Hostname','','i','The name of the panel in the network. The standard name is panel_os. You can change it only through EasyIP.',204],['cal',1,6.25,1.2,'','fader','cal','Calibrates the faders.',[204,205]],['restart',1,7.5,1.2,'','restart','boot','Restarts only the software of the panel.',[204,205]],['reboot',1,8.75,1.2,'','reboot','boot','Restarts the whole control panel.',[204,205]]],
 4:[['webapi',0,.6,1.9,'WebAPI','net','c','Lets you reach the control panel with a web browser. Type its IP address with :8080 behind it.',205],['webpw',0,2.55,1.9,'Web Passwd.','net','p','The password for access with a web browser.',206],['auth',0,4.5,1.9,'Auth. Method','net','c','How the browser signs in: Basic or Digest. From software 2.0 you must choose one.',207],['easyip',1,.6,1.9,'EasyIP','net','c','Allows access with EasyIP, which you need to change the hostname.',[204,206]],['easypw',1,2.55,1.9,'EasyIP Passwd.','net','p','The password for EasyIP.',206]]
};
window.KC_OPT={profile:[1,2,3,4,5,6,7,8].map(n=>'Profile '+n),font:['Auto','Small','Big'],contrast:['High','Mid','Low','Sapphire'],saver:['Off','10 Min.','30 Min.','60 Min.','120 Min.','180 Min.','On'],webapi:['On','Off'],easyip:['On','Off'],auth:['Basic','Digest']};
window.KC_CHARS=[['[0-9]','1234567890'],['[a-j]','abcdefghij'],['[k-t]','klmnopqrst'],['[u-z]','uvwxyz@!()'],['[#+-]','.,-+=&*:;$'],['[A-J]','ABCDEFGHIJ'],['[K-T]','KLMNOPQRST'],['[U-Z]','UVWXYZ~?[]']];
/* macros on the pictures on page 196 and 197 */
window.KC_MAC={Global:['Set R…','Spin F…','Spin S…','Zoom…','Reset','Audio…','Audio…','ComP…','ComP…','ComP…'],Scene:['TL-Play','TL-Rev','TR-Play','TR-Rev','Left Full','Split','Right …','Split …','Run','Rev'],Panel:['Rec-1','M-1']};
