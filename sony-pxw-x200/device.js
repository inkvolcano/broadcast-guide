/* Sony PXW-X200. Source: PXW-X200 Operating Instructions, Sony, 2014. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return (m=='PICTURE PROFILE'?m+'>':'')+t+'|'+i}throw Error('No menu page '+t)};
const AB=n=>G('Assign Button','<'+n+'>'),ASG='Choose another job under OTHERS > Assign Button.';
const pair=f=>[f(1),f(2)];
const controls=[
/* lens */
{id:'hood',n:'Lens hood',g:'lens',what:'Keeps stray light off the lens. Line up the marks on the hood and the camcorder, then turn the hood until it locks.',p:8},
{id:'hoodshut',n:'Lens cap',g:'lens',what:'Two flaps in the lens hood that protect the lens. The lever on the hood opens and closes them.',p:[8,28],k:'lens cover shutter'},
{id:'hoodsw',n:'Lens cap open/close lever',g:'lens',what:'Opens and closes the lens cap in the hood. Pull it up to open.',p:[8,28],k:'lens cover black picture'},
{id:'hoodrel',n:'PUSH button (lens hood release)',label:'PUSH',g:'lens',what:'Hold it down and turn the hood to take the hood off.',p:8},
{id:'focus',n:'Focus ring',g:'lens',what:'Turn it to focus by hand. Slide it to change how focus works.',pos:[['Pulled back, toward the camcorder','Full MF: only the ring focuses, and the distance marks are valid'],['Pushed forward, toward the hood','The FOCUS switch decides: automatic or manual']],use:'When you pull the ring back, focus jumps at once to the distance on the ring.',p:[11,34,35],k:'sharp manual focus',go:G('MF Assist')},
{id:'distwin',n:'Distance marks',g:'lens',what:'Show the focus distance. They are valid only in Full MF, with the focus ring pulled back.',p:34,k:'focus scale'},
{id:'zoomring',n:'Zoom ring',g:'lens',what:'Zooms by hand when the ZOOM switch under the camcorder is at MANUAL.',spec:[['Focal length','5.6 to 95.2 mm'],['Same view on a 35 mm camera','29.3 to 499 mm'],['Optical zoom','17x']],p:[11,34,172]},
{id:'steady',n:'STEADY SHOT button',label:'STEADY SHOT',g:'lens',what:'Turns image stabilisation on and off. The screen shows the setting.',use:'Turn it off when the camcorder is fixed on a tripod.',p:[11,35],k:'shaky stabilizer'},
{id:'irissw',n:'IRIS switch',label:'MANUAL / AUTO',g:'lens',what:'Chooses who sets the iris.',pos:[['MANUAL','You, with the iris ring'],['AUTO','The camcorder']],use:'In full auto mode the iris is always automatic.',p:[11,33],k:'aperture exposure',go:G('TLCS','Level')},
{id:'irisring',n:'Iris ring',g:'lens',what:'Sets the iris by hand when the IRIS switch is at MANUAL and full auto mode is off.',spec:[['Range','F1.9 to F16, and C (closed)']],use:'A lower F-number opens the iris and gives a brighter picture.',p:[11,33,172],k:'aperture exposure brighter darker'},
{id:'macro',n:'MACRO switch',label:'OFF / ON',g:'lens',what:'Lets the camcorder focus on very close subjects.',pos:[['OFF','From 800 mm to infinity'],['ON','From 50 mm to infinity at the wide end of the zoom, from 800 mm at the tele end']],use:'It does nothing in Full MF.',p:[11,35,172]},
{id:'focussw',n:'FOCUS switch',label:'MANUAL / AUTO',g:'lens',what:'Chooses auto focus or manual focus.',pos:[['MANUAL','You focus with the ring'],['AUTO','The camcorder focuses']],use:'It only works with the focus ring pushed forward.',p:[11,35],k:'af mf sharp'},
{id:'pushaf',n:'PUSH AUTO button',label:'PUSH AUTO',g:'lens',what:'Focuses automatically once, while you use manual focus. It stops when the subject is sharp.',use:'It works with the focus ring pushed forward and the FOCUS switch at MANUAL.',p:[11,35],k:'sharp one push auto focus'},
/* operator's side */
{id:'ndsw',n:'ND FILTER select switch',label:'ND FILTER',g:'side',what:'Puts a grey filter in front of the sensors when the scene is too bright.',pos:[['CLEAR','No filter'],['1','Lets through 1/8 of the light'],['2','Lets through 1/64 of the light']],p:[11,31,172],k:'neutral density darker too bright',try:[['Next position','nd']]},
{id:'wbset',n:'WHITE BAL button (auto white balance)',g:'side',what:'Measures the white in the picture and sets the white balance. With the switch at memory A or B, the value is stored there.',use:'It does not work with the WHITE BAL switch at PRST. The button is on the front of the body, beside the lens.',p:[8,32],k:'awb white card',try:[['Press it','wbset']]},
{id:'asg1',n:'ASSIGN 1 / ZEBRA button',label:'ZEBRA 1',g:'side',what:'Shows stripes on the bright parts of the picture. They are not recorded.',use:ASG,p:[11,32,40],k:'exposure too bright',try:[['Press it','zebra']],go:AB(1)},
{id:'asg2',n:'ASSIGN 2 / PEAKING button',label:'PEAKING 2',g:'side',what:'Marks the edges of what is in focus. They are not recorded.',use:ASG,p:[11,34,40],k:'sharp focus',try:[['Press it','peaking']],go:AB(2)},
...[3,4,5].map(i=>({id:'asg'+i,n:'ASSIGN '+i+' button',label:'ASSIGN '+i,g:'side',what:'A button you can give a job. From the factory it does nothing.',use:ASG,p:[11,40,119],go:AB(i)})),
{id:'fullauto',n:'FULL AUTO button',label:'FULL AUTO',g:'side',what:'Makes iris, gain, shutter and white balance automatic. The light in the button is on when it is active.',use:'It does not turn on auto focus.',p:[11,28,29],k:'exposure automatic',try:[['Press it','full']],go:G('TLCS')},
{id:'pprofile',n:'PICTURE PROFILE button',label:'PICTURE PROFILE',g:'side',what:'Opens the picture profiles: stored settings for the look of the picture, such as gamma, detail and colour.',p:[11,45],k:'gamma colour look paint',try:[['Press it','pp']],go:G('Gamma')},
{id:'shutter',n:'SHUTTER switch',label:'SHUTTER OFF / ON',g:'side',what:'Turns the fixed shutter on.',pos:[['ON','The shutter uses the speed or angle from the menu'],['OFF','No fixed shutter']],use:'It has no effect while auto shutter, full auto mode or SLS/EX SLS is on.',p:[11,33],k:'motion blur flicker speed angle',try:[['Switch it','shutter']],go:G('Shutter')},
{id:'audcover',n:'Cover of the audio controls',g:'side',what:'Covers the audio switches and AUDIO LEVEL knobs.',p:11},
...pair(c=>({id:'audin'+c,n:'AUDIO IN switch, CH-'+c,label:'INT / EXT',g:'side',what:'Chooses the sound for channel '+c+'.',pos:[['INT','The built-in microphone'],['EXT','The XLR connector, or a microphone on the front shoe']],use:'Choose the connector or the shoe in the menu under AUDIO SET > Audio Input.',p:[11,36],k:'audio source microphone',go:G('Audio Input','CH'+c+' EXT Input')})),
...pair(c=>({id:'audsel'+c,n:'AUDIO SELECT switch, CH-'+c,label:'AUTO / MANUAL',g:'side',what:'Chooses who sets the recording level of channel '+c+'.',pos:[['AUTO','The camcorder'],['MANUAL','You, with the AUDIO LEVEL knob']],p:[11,37],k:'audio volume agc'})),
...pair(c=>({id:'lev'+c,n:'AUDIO LEVEL knob, CH-'+c,label:'CH-'+c,g:'side',what:'Sets the recording level of channel '+c+' when AUDIO SELECT is at MANUAL.',pos:[['0','No sound'],['5','Normal setting (0 dB)'],['10','Loudest (+12 dB)']],p:[11,37],k:'audio volume sound louder softer'})),
{id:'gain',n:'GAIN switch',label:'H / M / L',g:'side',what:'Makes the picture brighter electronically. More gain also gives more noise.',pos:[['L','Least gain: 0 dB from the factory'],['M','9 dB from the factory'],['H','Most gain: 18 dB from the factory']],use:'It has no effect while automatic gain (AGC) or full auto mode is on.',p:[11,32,96],k:'dark brighter exposure iso',go:G('Gain Setup'),try:[['Next position','gain']]},
{id:'whtbal',n:'WHITE BAL switch',label:'B / A / PRST',g:'side',what:'Chooses the white balance.',pos:[['B','Automatic (ATW) from the factory. You can change it to memory B'],['A','Memory A'],['PRST','A fixed value: 3200K from the factory']],p:[11,31],k:'colour temperature awb',go:G('White Switch<B>'),try:[['Next position','wbal']]},
{id:'menu',n:'MENU button',label:'MENU',g:'side',what:'Opens and closes the setup menu.',p:[11,94],k:'settings',try:[['Press it','menu']]},
{id:'dial',n:'SEL/SET dial (jog dial)',label:'SEL/SET',g:'side',what:'Turn it to move the cursor or change a value. Press it to choose.',p:[11,94],k:'jog menu wheel',go:'act:open'},
{id:'cancel',n:'CANCEL button',label:'CANCEL',g:'side',what:'Goes back one step in the menu.',p:[11,94]},
/* handle */
{id:'shoe',n:'Front accessory shoe (Multi Interface Shoe)',g:'top',what:'Holds and connects Sony accessories, such as a wireless microphone receiver or a video light.',use:'It has a cover. A microphone here gets no power while NW&Proxy/USB is at Network&Proxy.',p:[9,37],k:'mi shoe wireless mic light',go:G('Video Light Set')},
{id:'shoemount',n:'Rear accessory shoe',g:'top',what:'The mount for the supplied accessory shoe. It is fixed with four screws.',p:[9,10],k:'cold shoe'},
{id:'rechandle',n:'REC START/STOP button, handle',g:'top',what:'Starts recording and stops it.',p:[10,29],k:'record start stop',try:[['Press it','rec']]},
{id:'rechold',n:'REC HOLD lever',label:'HOLD',g:'top',what:'Locks the record button on the handle, so you cannot press it by accident.',use:'The record button on the grip still works.',p:[10,29],k:'record lock'},
{id:'handlezoom',n:'ZOOM button, handle',g:'top',what:'Zooms with the motor.',use:'From the factory it is off. Choose a speed under CAMERA SET > Handle Zoom. With Vari, pressing further zooms faster.',p:[10,34,98],go:G('Handle Zoom'),try:[['Press it','hzoom']]},
{id:'gps',n:'GPS module',g:'top',what:'Receives GPS, to store where you recorded. It sits inside the handle.',use:'Do not hold this part while you use GPS. That can make the position less exact.',p:[9,56],k:'location position',go:G('GPS')},
{id:'hookfront',n:'Hook for shoulder strap, front',g:'top',what:'Holds one end of the supplied shoulder strap.',p:9},
{id:'hookrear',n:'Hook for shoulder strap, rear',g:'top',what:'Holds the other end of the supplied shoulder strap.',p:9},
{id:'power',n:'Power switch',label:'I / ⏻',g:'top',what:'Turns the camcorder on and off.',pos:[['I','On'],['⏻','Off']],use:'It still uses a little power when it is off. Take the battery off if you will not use it for a long time.',warn:'Turn it off before you take the battery off or unplug the adapter. Otherwise the camcorder or the card can be damaged.',p:[8,19]},
{id:'phones',n:'Headphone connector',g:'top',what:'Takes headphones, to hear the sound you record or play.',spec:[['Connector','Stereo mini jack']],use:'The built-in speaker is silent while you shoot, and when headphones are connected.',p:[8,37,82,173],k:'audio monitor',go:G('Audio Output','Monitor CH')},
{id:'sensorrear',n:'Rear remote sensor',g:'top',what:'Receives the signal of the infrared remote from behind.',p:[8,21],k:'infrared',go:G('IR Remote')},
/* screens and playback */
{id:'lcd',n:'LCD monitor',g:'lcd',what:'Shows the picture, the information and the menus. It turns on when you open it.',spec:[['Size','3.5 inch']],use:'It turns 90 degrees toward the subject and 180 degrees the other way. Facing the subject, it shows a mirror image.',p:[9,20,174],k:'screen display',go:G('LCD','Brightness')},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'lcd',what:'Shows your clips as small pictures. Press STOP/CAM to go back to the camera.',p:[10,79],k:'playback clips',try:[['Press it','thumb']]},
{id:'frev',n:'F REV button',label:'F REV',g:'lcd',what:'Plays backwards fast.',p:[10,82],k:'rewind'},
{id:'play',n:'PLAY/PAUSE button',label:'PLAY/PAUSE',g:'lcd',what:'Starts playback and pauses it.',p:[10,81],try:[['Press it','play']]},
{id:'ffwd',n:'F FWD button',label:'F FWD',g:'lcd',what:'Plays forwards fast.',p:[10,82]},
{id:'lcdbright',n:'LCD BRIGHT button',label:'LCD BRIGHT',g:'lcd',what:'Changes the brightness of the light behind the LCD monitor.',p:[10,20]},
{id:'status',n:'STATUS button',label:'STATUS',g:'lcd',what:'Shows the status screens, where you can check the settings.',p:[10,89],try:[['Press it','status']]},
{id:'prev',n:'PREV button',label:'PREV',g:'lcd',what:'Goes to the start of the clip or to the clip before.',use:'Press it together with F REV to go to the first clip.',p:[10,82],go:G('Clip','Find Mode')},
{id:'stop',n:'STOP/CAM button',label:'STOP/CAM',g:'lcd',what:'Stops playback and Rec Review.',p:[10,39,79],try:[['Press it','stop']]},
{id:'next',n:'NEXT button',label:'NEXT',g:'lcd',what:'Goes to the next clip.',use:'Press it together with F FWD to go to the last clip.',p:[10,82],go:G('Clip','Find Mode')},
{id:'arrows',n:'Arrow and SEL/SET buttons',label:'SEL/SET',g:'lcd',what:'The arrows move the cursor in menus. SEL/SET in the middle chooses.',p:[10,94],k:'menu'},
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'lcd',what:'Shows or hides the information on the screen.',p:[10,14],try:[['Press it','display']],go:G('Display On/Off')},
{id:'menu2',n:'MENU button, handle',label:'MENU',g:'lcd',what:'Opens and closes the setup menu, like the MENU button on the side.',p:[10,94],try:[['Press it','menu']]},
{id:'cancel2',n:'CANCEL button, handle',label:'CANCEL',g:'lcd',what:'Goes back one step in the menu.',p:[10,94]},
{id:'volume',n:'VOLUME buttons',label:'VOLUME',g:'lcd',what:'Set the volume of the headphones and the built-in speaker.',p:[10,38,82],k:'audio sound loud'},
{id:'duration',n:'DURATION/TC/U-BIT button',label:'DURATION/TC/U-BIT',g:'lcd',what:'Switches the time on the screen: timecode, user bits or recording time.',p:[10,36],go:G('Users Bit')},
{id:'vf',n:'Viewfinder',g:'lcd',what:'Shows the same picture as the LCD monitor, for your eye. It turns on when the LCD monitor is closed or faces the subject.',spec:[['Size','0.45 inch']],use:'To keep it on all the time, set LCD/VF SET > EVF > Power to On.',warn:'Do not leave the eyepiece facing the sun. That can cause fire.',p:[9,20,21],k:'evf',go:G('EVF','Power')},
{id:'diopter',n:'Eyepiece focusing knob',g:'lcd',what:'Makes the viewfinder sharp for your eye.',p:[9,21],k:'glasses diopter'},
{id:'eyecup',n:'Large eyecup',g:'lcd',what:'Keeps light out while you look in the viewfinder. Stretch it a little and fit it in the groove.',p:9},
/* sound and microphones */
{id:'intmic',n:'Built-in stereo microphone',g:'mic',what:'Records the sound around the camcorder.',use:'Set the AUDIO IN switches to INT to record it on channels 1 and 2.',p:[9,36],k:'mic audio sound internal',go:G('Audio Input','INT MIC Level')},
{id:'tally',n:'REC/TALLY lamp',g:'mic',what:'Lights while you record. It flashes with a warning, for example when the card or battery is nearly empty.',p:[9,29,157],go:G('Tally')},
{id:'ir',n:'Front remote sensor',g:'mic',what:'Receives the signal of the infrared remote from the front.',p:[9,21],k:'infrared',go:G('IR Remote')},
{id:'micholder',n:'External microphone holder',g:'mic',what:'Holds a microphone. Lift the handle, open the cover, put the microphone in and close it.',p:[9,36,37]},
...pair(c=>({id:'xlr'+c,n:'AUDIO IN connector, CH-'+c,g:'mic',what:'Takes a microphone or other sound equipment.',spec:[['Connector','XLR 3-pin, female'],['Line level','+4 dBu'],['Microphone level','-70 to -30 dBu']],use:'Set the AUDIO IN switch of this channel to EXT, and AUDIO SET > Audio Input > CH'+c+' EXT Input to XLR.',p:[9,36,173],k:'xlr mic audio sound input',go:G('Audio Input','CH'+c+' EXT Input')})),
...pair(c=>({id:'micsw'+c,n:'Input selection switch, CH-'+c,label:'LINE / MIC / MIC+48V',g:'mic',what:'Tells the camcorder what is on the AUDIO IN CH-'+c+' connector.',pos:[['LINE','A mixer or other line signal'],['MIC','A microphone that needs no power'],['MIC+48V','A microphone that needs 48 V phantom power']],use:'It has no effect when the menu is set to SHOE MIC.',p:[9,36,37],k:'phantom power audio',go:G('Audio Input','EXT MIC CH'+c+' Ref')})),
{id:'cablehold',n:'Microphone cable holder',g:'mic',what:'Keeps a microphone cable in place.',p:[9,37]},
{id:'speaker',n:'Built-in speaker',g:'mic',what:'Plays the sound of your clips.',spec:[['Sound','Mono, 250 mW']],use:'It is silent while you shoot, and when headphones are connected.',p:[9,38,82,173],k:'audio monitor'},
/* grip */
{id:'gripzoom',n:'Power zoom lever',g:'grip',what:'Zooms with the motor. Press further to zoom faster.',pos:[['W','Wide view: zooms out'],['T','Close view: zooms in']],use:'Set the ZOOM switch under the camcorder to SERVO.',p:[13,34],go:G('Zoom Transition')},
{id:'recreview',n:'REC REVIEW button',label:'REC REVIEW',g:'grip',what:'Plays your last recording: 3 seconds, 10 seconds or the whole clip.',use:'Press it again or press STOP/CAM to stop.',p:[13,39],k:'check last clip',try:[['Press it','review']],go:G('Rec Review')},
{id:'focusmag',n:'FOCUS MAG button',label:'FOCUS MAG',g:'grip',what:'Magnifies the middle of the picture on the screen, for focusing.',use:'Press it again to go back. It also goes back when you leave the focus ring alone for 5 seconds.',p:[13,34],k:'sharp expanded focus',try:[['Press it','mag']]},
{id:'recgrip',n:'REC START button, grip',g:'grip',what:'Starts recording and stops it.',p:[13,29],k:'record start stop',try:[['Press it','rec']]},
{id:'lensremote',n:'LENS REMOTE connector',g:'grip',what:'Takes an optional lens remote controller, for example to zoom.',spec:[['Connector','8-pin, round']],p:[13,34,173],k:'zoom control'},
{id:'belt',n:'Grip belt',g:'grip',what:'Holds your hand against the grip.',use:'Also support the camcorder from below with your left hand.',p:28},
{id:'vent',n:'Air vent',g:'grip',what:'Openings that let air through to cool the camcorder.',warn:'Do not cover the camcorder while it is on.',p:134,k:'fan heat hot',go:G('Fan Control')},
/* cards and power */
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SELECT',g:'cards',what:'Switches between card A and card B when both are in.',use:'It does not work during playback. When a card fills up while you record, the camcorder switches by itself.',p:[12,23],k:'memory card'},
{id:'carddoor',n:'Card slot cover',g:'cards',what:'Covers the two card slots and the EJECT buttons.',p:[12,23]},
{id:'slota',n:'SxS card slot A',label:'A',g:'cards',what:'Takes an SxS memory card. Put it in with the SxS label facing right.',use:'An XQD card fits with the optional QDA-EX1 adaptor.',p:[12,22,23,25],k:'memory card',go:G('Format Media')},
{id:'slotb',n:'SxS card slot B',label:'B',g:'cards',what:'Takes a second SxS card. Recording goes on here by itself when card A is full.',p:[12,23],k:'memory card relay backup',go:G('Simul Rec')},
{id:'acca',n:'ACCESS lamp A',g:'cards',what:'Shows what card A is doing.',pos:[['Red','In use. Do not take the card out or turn the power off'],['Green','Ready'],['Off','No card, a card that does not work here, or the other slot is active']],p:[12,23]},
{id:'accb',n:'ACCESS lamp B',g:'cards',what:'Shows what card B is doing, in the same colours as lamp A.',p:[12,23]},
...['A','B'].map(c=>({id:'eject'+c.toLowerCase(),n:'EJECT button '+c,g:'cards',what:'Press it, pull the button out, then press it again to take card '+c+' out.',warn:'Wait until the ACCESS lamp is green or off.',p:[12,23]})),
{id:'battery',n:'Battery pack receptacle',g:'cards',what:'Push the battery in fully, then slide it down until it locks.',spec:[['Batteries','BP-U30, BP-U60, BP-U60T or BP-U90'],['Time with a BP-U30','About 1.5 hours'],['Time with a BP-U60','About 3 hours'],['Time with a BP-U90','About 4.5 hours']],use:'These times are for recording with the viewfinder on, and the LCD monitor, outputs and network off.',p:[8,18,169],go:G('Battery Alarm')},
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'cards',what:'Hold it down, slide the battery up and pull it out.',p:[8,18]},
{id:'dcin',n:'DC IN connector',g:'cards',what:'Takes the cable of the BC-U1 or BC-U2 adaptor. Set the adaptor to DC OUT.',spec:[['Voltage','12 V DC (11 to 17 V)'],['Power','About 18 W, or 23 W with the LCD monitor, SDI output and network on']],use:'You cannot connect the adaptor while a battery is in.',p:[8,18,19,169],k:'mains power supply charger',go:G('Battery Alarm','DC Low Volt1')},
/* connectors */
{id:'option',n:'External device connector',g:'conn',what:'Takes the supplied Wi-Fi module IFU-WLM3, an optional modem or network adaptor, or a USB flash drive.',spec:[['Connector','USB type A']],use:'Set NETWORK SET > NW&Proxy/USB to Network&Proxy for the network, or to USB A for a flash drive of 4 to 32 GB.',p:[12,26,59,114],k:'usb wifi wireless lan modem 4g',go:G('NW&Proxy/USB')},
{id:'usb',n:'PC connector',g:'conn',what:'Connects a computer. The memory cards appear there as drives, so you can copy clips.',spec:[['Connector','USB mini-B']],use:'The camcorder needs its own power. It does not run on power from the computer.',p:[12,127,173],k:'usb computer copy clips'},
{id:'ilink',n:'i.LINK (HDV/DV) connector',g:'conn',what:'Sends or takes an HDV or DVCAM signal, for older recorders and monitors.',spec:[['Connector','4-pin, S400, IEEE 1394']],use:'It works only with the FAT file system, and not with NW&Proxy/USB at Network&Proxy.',p:[12,127,129],k:'firewire ieee1394 dv',go:G('SDI/HDMI/i.LINK I/O Select')},
{id:'avout',n:'A/V OUT connector',g:'conn',what:'Sends an SD picture and two channels of sound to a monitor, with the supplied AV cable.',use:'It does not work with 1080/59.94P or 50P, or with NW&Proxy/USB at Network&Proxy or USB A.',p:[12,127],k:'composite analog',go:G('SDI/HDMI/i.LINK I/O Select')},
{id:'nfc',n:'N mark',g:'conn',what:'Hold a phone with NFC here to connect it over Wi-Fi.',use:'First start NFC in the menu.',p:[12,115],k:'nfc phone',go:G('NFC')},
{id:'hdmi',n:'HDMI OUT connector',g:'conn',what:'Sends the picture to a monitor or recorder.',spec:[['Connector','Type A']],use:'Turn it on under VIDEO SET > SDI/HDMI/i.LINK I/O Select. It does not work with NW&Proxy/USB at Network&Proxy.',p:[12,126],go:G('SDI/HDMI/i.LINK I/O Select')},
{id:'sdlamp',n:'SD card ACCESS lamp',g:'conn',what:'Is red while the SD card is in use. Do not take the card out then.',p:[12,58]},
{id:'sdslot',n:'SD card slot for proxy recording',g:'conn',what:'Takes an SD card, for a small extra copy of each clip.',spec:[['Card','SDHC, up to 32 GB, faster than Class 4, FAT32']],use:'Put it in with the label facing right, and format it in the camcorder first.',p:[12,58],k:'memory card proxy',go:G('Proxy')},
{id:'sdi',n:'SDI OUT connector',g:'conn',what:'Sends picture and sound over one 75-ohm coaxial cable.',spec:[['Connector','BNC'],['Signal','3G, HD or SD']],use:'From the factory it sends an HD signal. It can also start an external recorder together with the camcorder.',p:[12,126,173],go:G('SDI/HDMI/i.LINK I/O Select')},
{id:'tc',n:'TC IN/TC OUT connector',g:'conn',what:'Takes timecode from other equipment, or sends the timecode of this camcorder.',spec:[['Connector','BNC'],['Input','0.5 to 18 V'],['Output','1.0 V, 75 ohm']],use:'The IN/OUT switch chooses the direction.',p:[12,132,133,173],k:'time code sync',go:G('Timecode')},
{id:'inout',n:'IN/OUT switch',label:'IN / OUT',g:'conn',what:'Chooses the direction of the TC and GENLOCK/VIDEO connectors.',pos:[['IN','TC IN and GENLOCK IN'],['OUT','TC OUT and VIDEO OUT']],p:[12,132,133],k:'genlock timecode sync'},
{id:'genlock',n:'GENLOCK IN/VIDEO OUT connector',g:'conn',what:'Takes a reference signal, to keep several cameras in step, or sends an analog picture to a monitor.',spec:[['Connector','BNC'],['Level','1.0 V, 75 ohm']],use:'The IN/OUT switch chooses the direction.',p:[12,126,131,173],k:'sync reference composite',go:G('Genlock')},
{id:'lids',n:'Connector covers',g:'conn',what:'Rubber covers over the connectors at the rear. The button under the model opens them.',p:12},
{id:'sdcover',n:'Cover of the HDMI and SD section',g:'conn',what:'Covers the HDMI OUT connector and the SD card slot.',p:12},
{id:'bnccaps',n:'Caps of the BNC connectors',g:'conn',what:'Protect the three BNC connectors when you do not use them.',p:12},
/* underside */
{id:'servo',n:'ZOOM switch',label:'SERVO / MANUAL',g:'base',what:'Chooses how you zoom.',pos:[['SERVO','With a zoom lever and the motor'],['MANUAL','With the zoom ring']],p:[13,34]},
{id:'tripod',n:'Tripod receptacles',g:'base',what:'Fix the camcorder on a tripod.',warn:'Check that the screw of the tripod fits the hole. If it does not, the camcorder can fall.',p:13},
{id:'backup',n:'Backup battery holder',g:'base',what:'Holds a CR2032 battery. It keeps the date, time and timecode when there is no power.',use:'A message appears when it is nearly empty. Turn the camcorder off, remove the screw and the cover, and put the new battery in with the + side out.',p:[13,154],k:'coin cell clock',go:G('Clock Set')},
/* infrared remote */
...[['ircode','DATA CODE button','DATA CODE','Does nothing on this camcorder.'],['irtc','TC RESET button','TC RESET','Sets the timecode back to zero.'],['irscan','SCAN/SLOW buttons','SCAN/SLOW','Play backwards or forwards fast.'],['irprev','PREV and NEXT buttons','⏮ ⏭','Go to the clip before or after.'],['irplay','PLAY button','PLAY','Starts playback.'],['irstop','STOP button','STOP','Stops playback.'],['irdisp','DISPLAY button','DISPLAY','Shows or hides the information on the screen.'],['irsend','Transmitter','','Sends the infrared signal. Aim it at a sensor on the front or rear of the camcorder.'],['irrec','START/STOP button','START/STOP','Starts recording and stops it.'],['irzoom','Power zoom lever','W / T','Zooms with the motor.'],['irpause','PAUSE button','PAUSE','Pauses playback.'],['irmode','MODE button','MODE','Does nothing on this camcorder.'],['irarrows','Arrow and ENTER buttons','ENTER','The arrows move the cursor. ENTER chooses.']].map(([id,n,label,what])=>({id,n:n+', remote',label:label||undefined,g:'remote',x:'remote',what,use:id=='irrec'?'First set OTHERS > IR Remote to On. It goes back to Off when you turn the camcorder off.':undefined,p:id=='irrec'?[13,21,120]:id=='irzoom'?[13,34]:[13,21],k:'infrared remote commander',go:id=='irzoom'?G('Zoom Speed','Remote'):G('IR Remote')}))
];
/* Model. mm: x from the front of the lens hood to the rear, h from the bottom, z from the lens axis towards the operator. Scaled to the 331 mm depth in the manual. 1 unit = 30 mm. */
const A=Math.PI,mm=m=>m/30,X=m=>(m-185)/30,H=m=>m/30-2.7,Z=m=>m/30,sx=X,sy=H;
/* pixels to mm: lens drawing p. 11 (LE), side panel drawing p. 11 (EX, EH), rear picture (rz, rh), grip side picture (gx, gh), handle panel drawing p. 10 (dx, dz) */
const EX=x=>177.7+.0943*x,EH=y=>121.5-.0943*y,rz=x=>(552-x)*.092,rh=y=>(1290-y)*.092,gx=x=>351.5-.1923*x,gh=y=>201.5-.1923*y,dx=y=>164.4+(y-1145)*.084,dz=x=>(762-x)*.084;
function build(k){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 /* extruded shapes without double points: where a line meets an arc those can give spikes in the bevel */
 {const ext=k.ext,cl=(o,C)=>{const q=[];for(const v of o.getPoints(8)){const l=q[q.length-1];if(!l||l.distanceTo(v)>1e-5)q.push(v)}while(q.length>3&&q[0].distanceTo(q[q.length-1])<1e-5)q.pop();const s=new C;q.forEach((v,i)=>i?s.lineTo(v.x,v.y):s.moveTo(v.x,v.y));s.closePath();return s};
  k.ext=(s,...a)=>{const n=cl(s,T.Shape);n.holes=(s.holes||[]).map(h=>cl(h,T.Path));return ext(n,...a)}}
 const BODY=M('#1b1c1e',.62),DARK=M('#121315',.7),SAT=M('#26282b',.46,.25),RUB=M('#141516',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#3c3f42',.45,.25),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#d9782a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0b03a';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline in drawing pixels, from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
 /* bar: rear outline in rear drawing pixels, from x0 to x1 mm */
 const RG=k.face(null,'rear',0,0,0),rp=a=>a.map(([x,y,r])=>[-Z(rz(x)),H(rh(y)),(r||0)/233]);
 const bar=(pts,x0,x1,m,b=.04,hole,par=RG)=>{const s=rs(rp(pts));if(hole)s.holes.push(rs(rp(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,X(x0))};
 /* body: rear outline carried along x, with the lower corners rounded in the side view */
 const body=(pts,xs,lift,m)=>{const q=rs(rp(pts)).getPoints(6).slice(0,-1);return add(sc,k.loft(xs.map(x=>({x:X(x),pts:q.map(p=>[Math.max(p.y,H(lift(x))),-p.x])})),m))};
 /* open: wall between rings, without end caps */
 const open=(R,m)=>{const v=[],n=R[0].pts.length,q=(r,i)=>[r.x,...r.pts[i%n]];for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=q(R[r],i),b=q(R[r],i+1),c=q(R[r+1],i),d=q(R[r+1],i+1);v.push(...a,...c,...b,...b,...c,...d)}return mesh(v,[...Array(v.length/3).keys()],m)};
 /* skin: smooth surface through sections [x mm, [[z,h],...]] */
 const skin=(S,m,nr=72,nx=48)=>{const C=S.map(([x,p])=>new T.CatmullRomCurve3(p.map(([z,h])=>new T.Vector3(x,h,z)),true,'catmullrom',.45).getPoints(nr).slice(0,-1)),pos=[],idx=[],L=[];
  for(let j=0;j<nr;j++)L.push(new T.CatmullRomCurve3(C.map(c=>c[j]),false,'catmullrom',.4).getPoints(nx));
  for(let i=0;i<=nx;i++)for(let j=0;j<nr;j++){const p=L[j][i];pos.push(X(p.x),H(p.y),Z(p.z))}
  for(let i=0;i<nx;i++)for(let j=0;j<nr;j++){const a=i*nr+j,b=i*nr+(j+1)%nr;idx.push(a,b,a+nr,b,b+nr,a+nr)}
  for(const [i,f] of[[0,0],[nx,1]]){const c=pos.length/3,s=i*nr;let q=[0,0,0];for(let j=0;j<nr;j++)for(let v=0;v<3;v++)q[v]+=pos[(s+j)*3+v]/nr;pos.push(...q);for(let j=0;j<nr;j++){const a=s+j,b=s+(j+1)%nr;f?idx.push(c,a,b):idx.push(c,b,a)}}
  return add(sc,mesh(pos,idx,m))};
 /* put something on a surface: shoot a ray from o (x mm, h mm, z mm) */
 const RC=new T.Raycaster;
 const hit=(objs,o,d)=>{objs=[objs].flat();sc.updateMatrixWorld(true);RC.set(new T.Vector3(X(o[0]),H(o[1]),Z(o[2])),new T.Vector3(...d).normalize());const h=RC.intersectObjects(objs,true)[0];if(!h)throw Error('no surface at '+o);const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.dot(RC.ray.direction)>0)n.negate();return{p:h.point,n}};
 const on=(objs,o,d,ax,obj,up=0,n)=>{const h=hit(objs,o,d),g=plane(h.p.toArray(),ax,n||h.n.toArray());add(g,obj,0,0,up);return g};
 const lathe=(pr,m,seg=96)=>{const g=new T.LatheGeometry(pr.map(([x,r])=>new T.Vector2(mm(r),X(x))),seg);g.rotateZ(-A/2);const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return add(sc,o,0,H(LC),0)};
 /* small parts */
 const pb=(r,o={})=>{const g=new T.Group,m=o.m||SAT;g.add(k.ring(r*1.22,r,.03,o.e||BLK));g.add(k.cyl(r*.96,.05,m,{top:r*.88}));if(o.s)add(g,k.text(o.s,{h:o.h||r*.8}),0,0,.054);if(o.dot)add(g,k.cyl(r*.18,.01,WHT),0,0,.05);return g};
 const oval=(w,h,s,o={})=>{const g=new T.Group;g.add(k.frame(w+.05,h+.05,.03,.03,(h+.05)/2,BLK));g.add(k.rbox(w,h,.055,h/2,SAT,.012));if(s)add(g,k.text(s,{h:o.h||.055}),0,0,.058);return g};
 const pill=(w,h,at=0,hor=1,m=LEV)=>{const g=new T.Group,L=hor?w:h,S=hor?h:w,r=S/2,q=(L-S*.95)/2*at;g.add(k.rbox(w,h,.02,r,HOLE,0));g.add(k.frame(w+.045,h+.045,.035,.026,r+.022,SAT));const n=new T.Group;n.add(hor?k.rbox(S*.95,h*.82,.09,.04,m,.015):k.rbox(w*.82,S*.95,.09,.04,m,.015));add(n,hor?k.box(.014,h*.55,.006,WHT):k.box(w*.55,.014,.006,WHT),0,0,.09);add(g,n,hor?q:0,hor?0:q,.012);if(!hor){g.userData.nub=n;g.userData.h=(L-S*.95)/2*.9}return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.02,m,{seg:20}));add(g,k.cyl(r*.5,.006,HOLE,{seg:6}),0,0,.017);return g};
 const thread=(r,d=.02)=>{const g=new T.Group;g.add(k.cyl(r*.98,.01,HOLE));g.add(k.ring(r*1.3,r,d,DSIL));add(g,k.ring(r*.98,r*.82,.008,DSIL),0,0,.008);return g};
 const stick=(r)=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.04,BLK));g.add(k.cyl(r*.92,.05,SAT,{top:r*.86}));add(g,k.cyl(r*.5,.05,RUB,{top:r*.56}),0,0,.05);add(g,k.ring(r*.56,r*.4,.012,SAT),0,0,.1);return g};
 const rec=(r)=>{const g=new T.Group;g.add(k.ring(r*1.55,r*1.05,.05,SAT));const l=new T.Group;add(l,k.rbox(r*.7,r*.55,.07,.03,LEV,.015),r*1.55,0,0);for(let i=-1;i<2;i++)add(l,k.box(.012,r*.4,.01,BLK),r*1.55+i*r*.16,0,.07);g.add(l);g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.2,.008,M('#c22a33',.45,.1)),0,0,.075);return g};
 const doors=[],LC=57.5;

 const w1=w=>w/14.2/30,sec=p=>p.map(([z,h,r])=>[-Z(z),H(h),(r||0)/30]);
 /* bodies are made from cross-sections in mm: [out from the lens axis, height, corner radius] */
 const solid=(pts,xs,lo,hi,m)=>{const q=rs(sec(pts)).getPoints(6).slice(0,-1);return add(sc,k.loft(xs.map(x=>({x:X(x),pts:q.map(p=>[Math.min(Math.max(p.y,H(lo(x))),H(hi(x))),-p.x])})),m))};
 const barm=(pts,x0,x1,m,b=.04,hole,par=RG)=>{const s=rs(sec(pts));if(hole)s.holes.push(rs(sec(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,X(x0))};
 const RS=k.face(null,'right',0,0,0),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(-z)),FF=k.face(null,'front',0,0,0),RP=(z,h,xm,o)=>add(RG,o,-Z(z),H(h),X(xm)),RQ=(x,y,xm,o)=>RP(rz(x),rh(y),xm,o),r1=w=>w*.092/30;
 const fr=(pts,x0,x1,m,b=.05,par=FF)=>add(par,k.ext(rs(pts.map(([z,h,r])=>[Z(z),H(h),(r||0)/30])),mm(x1-x0),m,b),0,0,-X(x1));
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,z,h,o)=>add(TG,o,-Z(z),-X(x),H(h));
 const lamp=(c,e,r=.05)=>k.cyl(r,.02,k.mat(c,{emissive:e,emissiveIntensity:.7}),{seg:20});

 /* ===== lens, all round parts turn about the lens axis ===== */
 lathe([[36,0],[36,37],[40,41.5],[54,43.5],[63.6,43.5],[63.6,42.6],[67.6,42.6],[67.6,41],[86,41],[86,43.6],[100.5,43.6],[107,39.6],[108.4,38],[117,38],[117,38.6],[120.4,36.8],[145.4,36.8],[145.4,35.6],[166,35.6],[166,0]],DARK);
 {const g=new T.SphereGeometry(mm(70),48,24,0,2*A,0,.33);g.rotateZ(A/2);const o=k.mesh(g,M('#101a2c',.06,.6));add(sc,o,X(37)+mm(70),H(LC),0);lathe([[37.5,22.6],[34.5,24],[35.5,31],[34,38.5],[36,41.5]],BLK);lathe([[36.4,12],[35,12.6],[36.2,21.5],[36.6,21.5]],GLOSS)}
 lathe([[63.7,42.4],[63.7,44],[66.8,44],[66.8,42.4]],ORG);
 const LS=(x,h,R,obj,d=0)=>{const a=Math.asin((h-LC)/R),g=plane([X(x),H(LC)+Math.sin(a)*mm(R+d),Math.cos(a)*mm(R+d)],[1,0,0],[0,Math.sin(a),Math.cos(a)]);return add(g,obj)};
 const ribs=(g,x,w,r,n,d,m)=>{for(let i=0;i<n;i++){const a=i/n*2*A,b=k.box(mm(w),mm(2*A*r/n*.55),d,m);b.position.set(X(x),H(LC)+Math.sin(a)*mm(r),Math.cos(a)*mm(r));b.rotation.x=-a;g.add(b)}};
 const LX=x=>120.5+(x-873)*.104,LH=y=>LC+(667-y)*.103,LB=(x,y,o,d=0)=>LS(LX(x),LH(y),36.8,o,d);
 {const g=new T.Group;sc.add(g);g.add(lathe([[67.8,41],[67.8,44.2],[68.8,45],[84.8,45],[85.8,44.2],[85.8,41]],RUB));ribs(g,76.8,15.4,45.1,62,.05,RUB);P('focus',g,{zoom:8,at:[X(76.8),H(LC)+mm(14.6),mm(44.4)],n:[0,.2,1]})}
 LS(94,LH(290),43.6,k.text('17x',{h:.2}),.15);LS(94,LH(358),43.6,k.text('OPTICAL\nZOOM',{h:.075}),.15);
 /* distance window */
 {const R=43.8,h0=LH(812),h1=LH(400),n=14;const pos=[],idx=[];for(let i=0;i<=n;i++){const h=h0+(h1-h0)*i/n,a=Math.asin((h-LC)/R);for(const x of[91.4,97])pos.push(X(x),H(LC)+Math.sin(a)*mm(R),Math.cos(a)*mm(R))}for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}const w=mesh(pos,idx,M('#2a2d30',.15,.2));sc.add(w);P('distwin',w,{zoom:7,n:[0,.1,1]});
  const tt=(s,x,y,h=.075,c)=>{const t=k.text(s,{h,color:c});t.rotation.z=A/2;const g=LS(x,LH(y),44,t,.05)};tt('ft',92.8,428,.08,'#e58a3c');tt('mm',95.6,428,.07);tt('∞',94.3,505,.12);for(const[a,b,y]of[['30','10',603],['15','5',702],['10','3',780]]){tt(a,92.8,y,.08,'#e58a3c');tt(b,95.6,y,.08)}LS(89.6,LH(455),43.6,k.box(.12,.018,.004,WHT),.1)}
 {const g=new T.Group;sc.add(g);g.add(lathe([[109,37],[109,39.2],[109.6,39.8],[116.2,39.8],[116.8,39.2],[116.8,37]],RUB));ribs(g,112.9,6.4,39.9,90,.03,RUB);
  const a=Math.asin((LH(925)-LC)/39.6),pin=plane([X(112.9),H(LC)+Math.sin(a)*mm(39.6),Math.cos(a)*mm(39.6)],[1,0,0],[0,Math.sin(a),Math.cos(a)]);sc.remove(pin);g.add(pin);pin.add(k.rbox(.23,.44,.08,.06,SAT,.02));pin.add(k.cyl(.11,.36,SAT,{top:.1}));add(pin,k.cyl(.095,.02,LEV),0,0,.36);P('zoomring',g,{zoom:8,at:[X(112.9),H(LC)+mm(12.9),mm(38.6)],n:[0,.2,1]})}
 {const tt=(s,x,y)=>{const t=k.text(s,{h:.07});t.rotation.z=A/2;LS(x,LH(y),37.4,t,.2)};for(const[s,y]of[['95.2',372],['40',482],['25',577],['15',663],['10',760],['5.6',875]])tt(s,118.7,y);for(const[s,y]of[['1.9',428],['2.8',481],['4',534],['5.6',592],['8',650],['16',703],['C',784]])tt(s,149.7,y)}
 {const g=new T.Group;sc.add(g);g.add(lathe([[145.5,36],[145.5,38.2],[147.6,38.2],[147.8,37.2],[152,37.2],[152,36]],SAT));ribs(g,146.5,1.8,38.2,110,.03,RUB);P('irisring',g,{zoom:8,at:[X(146.6),H(LC)+mm(12.4),mm(36.4)],n:[0,.2,1]})}
 lathe([[158,35],[158,36.6],[166,36.6],[166,35]],DARK);
 P('steady',LB(988,359,oval(.3,.12)),{press:1,zoom:7,az:.04,el:.05});LB(988,325,k.text('STEADY SHOT',{h:.052}),.2);LB(1098,489,k.box(.08,.018,.004,WHT),.1);LB(882,489,k.box(.06,.018,.004,WHT),.1);
 LB(985,433,k.text('IRIS',{h:.065}),.2);P('irissw',LB(982,489,pill(.46,.22,-1)),{zoom:7,el:-.08});LB(971,556,k.text('▫  ▫\nMANUAL  AUTO',{h:.056}),.3);
 LB(985,618,k.text('MACRO',{h:.065}),.1);P('macro',LB(988,673,pill(.44,.2,-1)),{zoom:7});LB(983,735,k.text('▫  ▫\nOFF  ON',{h:.056}),.2);
 LB(985,787,k.text('FOCUS',{h:.065}),.2);P('focussw',LB(985,846,pill(.46,.22,-1)),{zoom:7});LB(971,905,k.text('▫  ▫\nMANUAL  AUTO',{h:.056}),.3);LB(1008,953,k.text('PUSH AUTO',{h:.056}),.3);P('pushaf',LB(988,980,oval(.3,.11)),{press:1,zoom:7,el:-.3});

 /* ===== lens hood ===== */
 {const g=new T.Group;sc.add(g);const oct=(x,w,h0,h1,c)=>({x:X(x),pts:[[h0,-w+c],[h0,w-c],[h0+c*.75,w],[h1-c*.75,w],[h1,w-c],[h1,-w+c],[h1-c*.75,-w],[h0+c*.75,-w]].map(([h,z])=>[H(h),Z(z)])});
  g.add(open([oct(1,66.6,5,109,15),oct(20,65.4,6,108.2,15)],BODY));g.add(open([oct(20,65,6.2,108,15),oct(37,62.4,8,106.4,15),oct(45,56,10,105,18),oct(52,46,13,102,24)],BODY));
  const F=[[-66.6,97.8],[-51.6,109],[51.6,109],[66.6,97.8],[66.6,16.2],[51.6,5],[-51.6,5],[-66.6,16.2]].map(([z,h])=>[Z(z),H(h),.12]),s=rs(F);s.holes.push(rs([[-59,93.5],[59,93.5],[59,20],[-59,20]].map(([z,h])=>[Z(z),H(h)]),.06,T.Path));
  const f=k.face(null,'front',0,0,0);sc.remove(f);g.add(f);add(f,k.ext(s,.07,DARK,.02),0,0,-X(1)-.07);for(const z of[-39,39])for(const h of[101.2,13.4])add(f,scr(.06),Z(z),H(h),-X(1));
  const q=(x,a,b,c,d)=>({x:X(x),pts:[[a,c],[b,c],[b,d],[a,d]].map(([z,h])=>[H(h),Z(z)])});g.add(open([q(2.5,-59,59,93.5,20),q(31,-39.5,39.5,86.5,30.5)],BLK));
  for(let i=1;i<9;i++)for(const s1 of[-1,1]){const t=i/9,b=k.box(.012,mm(68-14*t),.012,SAT);b.position.set(X(2.5+28.5*t),H(57.3),Z(s1*(59-19.5*t)));g.add(b)}
  for(const s1 of[-1,1])for(let i=0;i<3;i++){const pg=plane([X(26+i*3.4),H(107.6-i*.3)+.005,Z(s1*50)],[0,0,-1],[0,1,0]);sc.remove(pg);pg.add(k.box(mm(13),.045,.02,HOLE));pg.position.z=Z(s1*41);g.add(pg)}
  P('hood',g,{zoom:14,n:[-.4,.2,1],at:[X(12),H(45),Z(66)]})}
 {const g=new T.Group,s=rs([[-39.5,86.5],[39.5,86.5],[39.5,30.5],[-39.5,30.5]].map(([z,h])=>[Z(z),H(h)])),R=mm(35.5),hl=new T.Path,cy=H(LC),y1=H(84.6),y0=H(32);for(let i=0;i<=72;i++){const a=i/72*2*A,px=Math.max(-mm(34.6),Math.min(mm(34.6),Math.cos(a)*R)),py=Math.min(y1,Math.max(y0,cy+Math.sin(a)*R));i?hl.lineTo(px,py):hl.moveTo(px,py)}s.holes.push(hl);add(g,k.ext(s,.06,DARK,.01),0,0,-X(31)-.06);for(const z of[-37.4,37.4])add(g,k.box(mm(3),mm(10),.04,SAT),Z(z),H(LC),-X(31));P('hoodshut',add(FF,g),{zoom:12,az:0,el:.02,at:[Z(28),H(84),-X(30)]})}
 {const g=plane([X(48.5),H(63),Z(52)],[1,0,.6],[.6,0,1]),q=new T.Group;q.add(k.rbox(.26,.86,.04,.05,HOLE,0));q.add(k.frame(.32,.94,.09,.03,.06,SAT));const n=k.rbox(.24,.2,.16,.05,LEV,.03);for(let i=-2;i<3;i++)add(n,k.box(.22,.012,.01,BLK),0,i*.032,.16);add(q,n,0,.24,.03);add(q,k.text('OPEN',{h:.055}),0,.52,.05);add(q,k.text('CLOSE',{h:.055}),0,-.52,.05);P('hoodsw',add(g,q),{zoom:7})}
 {const g=plane([X(50.5),H(80),Z(-42.5)],[1,0,0],[0,.35,-1]),q=new T.Group;q.add(k.rbox(.32,.7,.1,.08,SAT,.03));add(q,k.cyl(.12,.16,LEV,{top:.1}),0,.05,.08);P('hoodrel',add(g,q),{press:1,zoom:8})}
 {const b=k.rbox(.32,.4,.34,.08,SAT,.03);b.rotation.x=A/2;add(sc,b,X(28),H(6.4),0);b.rotation.x=A/2}

 /* ===== body ===== */
 const top=x=>x<204?101:x<214?101-(x-204)*.6:x<240?95:x<276?95+(x-240)/36*6.6:101.6,no=()=>400,zero=()=>0;
 const xs0=[163,164,166,170,180,196,204,208,212],lf=x=>x<171?15*(1-Math.sqrt(Math.max(0,1-((171-x)/9)**2))):0;
 const BF=solid([[-46,3,4],[28,3,8],[38,18,10],[43.5,38,24],[43.5,72,24],[33,91,16],[20,101.5,8],[-24,101.5,3],[-24,84,1],[-46,84,3]],xs0,lf,top,BODY);
 const sect=[[-50,2,4],[36,2,6],[40,8,2],[42.4,30,2],[42.4,86,2],[32,100.6,3],[-24,101.6,3],[-24,84,1],[-50,84,3]],xr=[208,212,226,240,250,260,270,276,296];
 const BO=solid(sect,xr,zero,top,BODY);
 const BR=barm([[19,2,3],[36,2,6],[40,8,2],[42.4,30,2],[42.4,86,2],[32,100.8,3],[17,101.4],[17,2]],295,316.5,BODY,.04);
 barm([[19,2],[19,100.6,4],[14.6,100.6],[14.6,2]],295,331,BODY,.03);barm([[17,87],[17,101.4,3],[-29.4,101.4,3],[-29.4,87]],295,331,BODY,.03);barm([[17,1.4,3],[17,8],[-29.4,8],[-29.4,1.4,3]],295,331,BODY,.03);
 barm([[-28.4,1.4,3],[-28.4,100,3],[-51,100,3],[-51,1.4,3]],284,328,BODY,.04);
 /* connector block: narrower above, wider below */
 const BK=barm([[-49,58],[-49,99.4,2],[-64,99.4,6],[-69,94,6],[-69,58]],282,328,BODY,.06),BL=barm([[-49,4,2],[-49,59],[-69,59,3],[-72.5,55,4],[-72.5,8,5],[-66,3.4,4]],271,330,BODY,.06);
 for(const h of[52,33.6,16]){const c=k.cyl(mm(12.4),mm(8),BODY,{seg:48});RP(-60,h,324,c)}
 const S=(x,h,o,up=0,b=[BO,BF])=>{on(b,[x,h,90],[0,0,-1],[1,0,0],o,up);return o},St=(s,x,h,z=.06,o={})=>S(x,h,k.text(s,{h:z,...o}),.006),W=(b)=>(ex,ey,o,up=0)=>S(EX(ex),EH(ey),o,up,b);
 /* front section: ND FILTER panel, ridges, SHUTTER */
 {const ND=slab([[163,79],[185,79,3],[185.6,40,3],[163,40]].map(([x,h,r])=>[x,h,r||.5]),40,44.6,BODY,.05);
  const N=(x,h,o,up=0)=>S(x,h,o,up,[ND]);N(174,76.4,k.text('ND FILTER',{h:.062}),.006);
  P('ndsw',N(177,58.4,(()=>{const g=new T.Group,n=new T.Group;g.add(k.rbox(.3,.98,.02,.07,HOLE,0));g.add(k.frame(.36,1.04,.04,.03,.09,SAT));n.add(k.rbox(.27,.29,.1,.05,LEV,.02));for(let i=-1;i<2;i++)add(n,k.box(.24,.014,.008,BLK),0,i*.06,.1);add(g,n,0,-.32,.012);return g})()),{zoom:7});
  for(const[t,h]of[['2',64],['1',56.6],['▪',49.6]])N(169,h,k.text(t,{h:.085}),.006);N(169.6,42.8,k.text('CLEAR',{h:.062}),.006);
  const RD=slab([[189.4,84.5,3],[205,84.5,2],[208.5,80,2],[207.6,42,2],[209,33,2],[189.4,33]],40,45.6,BODY,.06);
  S(198.6,75.6,k.rbox(mm(13),mm(9.6),.012,.03,HOLE,0),0,[RD]);for(let i=0;i<3;i++)S(198.6,78.6-i*3,k.rbox(mm(12.4),mm(2.2),.05,.02,SAT),0,[RD]);
  S(198,40.4,k.text('SHUTTER',{h:.06}),.006,[RD]);S(191.4,37.2,k.text('OFF',{h:.05}),.006,[RD]);S(203.6,37.2,k.text('ON',{h:.05}),.006,[RD]);P('shutter',S(197.8,36.4,pill(.25,.15,-1),0,[RD]),{zoom:6});
  for(let i=0;i<3;i++)on([BF],[186,150,17+i*4.4],[0,-1,0],[1,0,0],k.rbox(mm(22),mm(2.4),.05,.02,SAT))}
 /* side panel */
 const SP=slab([[210.4,83.4,1],[318,83.4,2],[318,32,2],[210.4,32,1]],40,44,BODY,.05),AP=slab([[261.4,82.4,4],[314.6,82.4,5],[314.6,34.4,5],[261.4,34.4,4]],43,45.4,BODY,.06);
 const V=W([SP]),K=W([AP]),vt=(s,x,y,h=.062)=>V(x,y,k.text(s,{h}),.006),kt=(s,x,y,h=.05,o={})=>K(x,y,k.text(s,{h,...o}),.006);
 V(545,440,k.box(mm(42),.02,.006,LEV));
 const zp=()=>{const g=new T.Group;g.add(k.ring(.165,.145,.02,BLK));g.add(k.cyl(.143,.05,SAT,{top:.136}));const s=k.rbox(.075,.25,.035,.036,SAT,.01);s.rotation.z=-.55;add(g,s,0,0,.05);return g};
 V(520,588,k.box(mm(29),.03,.01,BLK));V(520,726,k.box(mm(29),.03,.01,BLK));V(672,657,k.box(.02,mm(14),.01,BLK));
 P('asg1',V(453,580,zp()),{press:1,zoom:6});P('asg2',V(600,580,zp()),{press:1,zoom:6});vt('ZEBRA',453,518);vt('PEAKING',600,518);vt('1',501,617,.08);vt('2',648,617,.08);
 P('asg3',V(453,738,pb(.105)),{press:1,zoom:6});P('asg4',V(600,738,pb(.105)),{press:1,zoom:6});vt('3',501,697,.08);vt('4',648,697,.08);vt('ASSIGN',575,657);
 const rb=()=>{const g=new T.Group;g.add(k.ring(.148,.112,.045,SAT));g.add(k.cyl(.104,.05,SAT,{top:.098}));return g};
 P('fullauto',V(747,579,(()=>{const g=rb();add(g,k.cyl(.022,.01,k.mat('#5b8cff',{emissive:'#23479c',emissiveIntensity:.8})),0,0,.05);return g})()),{press:1,zoom:6});vt('FULL AUTO',750,518);P('pprofile',V(747,739,rb()),{press:1,zoom:6});vt('PICTURE\nPROFILE',747,664);
 P('asg5',V(638,889,(()=>{const g=new T.Group;g.add(k.frame(.36,.4,.03,.03,.16,SAT));add(g,k.cyl(.1,.05,SAT,{top:.094}),0,.02,.0);return g})()),{press:1,zoom:6});vt('ASSIGN 5',638,806,.05);vt('▪',638,935,.06);
 /* sound controls under a clear flap */
 {K(1155,685,k.frame(mm(50),mm(36),.02,.02,.1,BLK));
  for(const[c,y]of[[1,593],[2,772]]){P('audin'+c,K(1000,y,pill(.17,.2,.9,0,LEV)),{zoom:6});P('audsel'+c,K(1124,y,pill(.17,.2,.9,0,LEV)),{zoom:6});
   kt('INT',1000,y-46);kt('EXT',1000,y+47);kt('AUTO',1124,y-46);kt('MANU',1130,y+47);
   P('lev'+c,K(1287,y,(()=>{const g=new T.Group;g.add(k.ring(.25,.225,.02,BLK));g.add(k.knob(.215,.12,{mark:0,n:44,m:SAT}));const l=k.box(.028,.11,.012,WHT);l.rotation.z=.78;add(g,l,.105,-.105,.12);return g})()),{zoom:6,turn:0});K(1190,y,k.cyl(.018,.006,WHT))}
  kt('AUDIO\nIN',985,686,.058);kt('AUDIO\nSELECT',1118,686,.058);kt('AUDIO LEVEL',1287,684,.05);kt('CH-1',1366,522,.052);kt('CH-2',1366,843,.052);K(1185,915,k.rbox(mm(23),mm(5),.006,.03,DARK,0));
  const h=add(sc,new T.Group,X(EX(822)),H(EH(683)),Z(45.6)),d=new T.Group,w=mm((1190-822)*.0943),t=mm((860-504)*.0943);h.add(d);const cl=k.mat('#7d868c',{roughness:.25,metalness:.1,transparent:true,opacity:.34}),s=rs([[0,t/2,.02],[w,t/2,.05],[w,-t/2,.05],[0,-t/2,.02]]);s.holes.push(rs([[.0+w*.22,t*.42],[w*.93,t*.42],[w*.93,-t*.42],[w*.22,-t*.42]],.03,T.Path));add(d,k.ext(s,.07,SAT,.015),0,0,.12);add(d,k.box(w*.72,t*.85,.012,cl),w*.575,0,.15);for(const q of[-1,1])add(d,k.box(w*.2,t*.18,.12,SAT),w*.1,q*t*.41,0);
  P('audcover',h,{zoom:7,at:[mm(4),mm(14),.18],n:[0,0,1]});doors.push(f=>h.rotation.y=-f*2.4)}
 /* lower strip */
 const PD=(()=>{const q=rs(sec([[14,1.4],[33,1.4,5],[43,8,9],[47.4,17,9],[45.6,28.4,3],[41,31.4,1],[14,31.4]])).getPoints(6).slice(0,-1),X0=[169.6,171,174,180,190,200,240,290,306,316,321],f=x=>x<200?1-.10*((200-x)/30.4)**2-(x<172?.06:0):x>306?1-.20*((x-306)/15)**2:1,lo=x=>x<198?7.4*((198-x)/28)**1.4:0;return add(sc,k.loft(X0.map(x=>({x:X(x),pts:q.map(p=>[Math.max(p.y,H(1.4+lo(x))),-p.x>Z(14)+.01?Z(14)+(-p.x-Z(14))*f(x):-p.x])})),BODY))})();
 const U=W([PD]),ut=(s,x,y,h=.06)=>U(x,y,k.text(s,{h}),.006);
 {U(558,1068,k.rbox(mm(34),mm(12),.012,.06,DARK,0));for(const[x,w]of[[459,130],[631,182]])U(x,1068,k.frame(mm(w*.0943),mm(10.4),.03,.02,.04,SAT));P('gain',U(481,1072,pill(.12,.26,1,0),.01),{zoom:6});P('whtbal',U(657,1072,pill(.12,.26,-1,0),.01),{zoom:6});U(440,1075,k.text('L ▫\nM ▫\nH ▫',{h:.05}),.02);U(600,1075,k.text('    B ▫\n    A ▫\nPRST ▫',{h:.05}),.02);ut('GAIN',459,994);ut('WHITE BAL',633,994)}
 P('menu',U(904,1074,k.btn(.27,.13,'',{d:.05,r:.03,m:SAT})),{press:1,zoom:6});ut('MENU',906,1030);P('cancel',U(1146,1074,k.btn(.27,.13,'',{d:.05,r:.03,m:SAT})),{press:1,zoom:6});ut('CANCEL',1143,1030);ut('SEL/SET',1025,1000,.055);
 {const g=new T.Group;g.add(k.rbox(.2,.42,.012,.03,HOLE,0));g.add(k.frame(.3,.46,.04,.05,.04,SAT));const w=k.wheel(.22,.12,{m:RUB});w.position.z=-.08;g.add(w);g.userData.turn=w.userData.turn;P('dial',U(1025,1082,g),{turn:1,zoom:6})}
 U(20,1000,k.text('[2] 1/64ND\n[1] 1/8ND',{h:.045}),.006);
 P('wbset',(()=>{const b=pb(.16);on(PD,[120,16,33],[1,0,0],[0,0,1],b);return b})(),{press:1,zoom:8,az:1.35,el:0});

 /* ===== cards ===== */
 {const cz=x=>19+(890-x)*.068,ch=y=>83-(y-320)*.066,u=.068/30,C=(x,y,o,up=0)=>RP(cz(x),ch(y),316.6+up,o);
  C(746,750,k.rbox(mm(19),mm(48),.012,.05,DARK,0));
  for(const[id,x]of[['a',680],['b',812]]){const s=new T.Group;s.add(k.rbox(100*u,570*.066/30,.012,.03,HOLE,0));s.add(k.frame(118*u,618*.066/30,.05,.02,.05,SAT));P('slot'+id,C(x,768,s,.4),{zoom:6});C(x+8,425,k.text(id.toUpperCase(),{h:.1}),.5);P('acc'+id,C(x-33,428,lamp('#4fd06a','#1f8a3a',.035),.4),{zoom:6});P('eject'+id,C(x+(id=='a'?-2:-2),1015,k.btn(68*u,68*.066/30,'',{d:.09,r:.03,m:LEV}),.5),{press:1,zoom:6})}
  P('slotsel',RP(26,17.5,316.5,oval(.3,.13)),{press:1,zoom:6});RP(26,23.4,316.6,k.text('SLOT\nSELECT',{h:.07}));
  const hg=k.group(sc,X(317),0,Z(46.6)),c=new T.Group;hg.add(c);c.position.set(-X(317),0,-Z(46.6));const R=k.face(c,'rear',0,0,0),o=[[46.8,82,5],[19.8,83.6,2],[19.8,28,2],[40,28,3],[47,34,6]];
  const cv=k.ext(rs(sec(o)),mm(9.4),LEV,.08);add(R,cv,0,0,X(317));const G=(px,py,ob,up)=>add(R,ob,-Z(rz(px)),H(rh(py)),X(326.4+(up||0)));G(215,590,k.rbox(r1(160),r1(330),.012,.05,GLOSS,0));G(215,590,k.frame(r1(176),r1(346),.03,.02,.06,SAT));G(168,708,k.text('A',{h:.09}),.5);G(252,708,k.text('B',{h:.09}),.5);
  G(230,840,k.rbox(r1(180),r1(90),.012,.12,DARK,0));G(205,840,k.rbox(r1(90),r1(78),.08,.05,SAT,.02),.4);G(215,910,k.text('◂ OPEN',{h:.07}),.1);P('carddoor',hg,{zoom:8,n:[1,0,.3],at:[X(327)-X(317),H(66),Z(33)-Z(46.6)]});doors.push(f=>hg.rotation.y=-f*1.6)}

 /* ===== battery recess, power, rear connectors ===== */
 {const g=new T.Group,L=(z,h,o,d=0)=>add(g,o,-Z(z+6.4),mm(h-47.5),d);L(-6.4,47.5,k.rbox(mm(42.4),mm(78),.02,.02,DARK,0));for(const z of[13,-26])for(const h of[74,46]){L(z,h,k.box(.08,.26,.7,SAT));L(z>0?z-1:z+1,h+3,k.box(.12,.08,.85,SAT))}L(-6.4,16,k.box(mm(26),mm(7),.5,DARK));for(let i=-2;i<3;i++)L(-6.4+i*4.6,16,k.box(.045,.14,.53,GOLD));P('battery',RP(-6.4,47.5,296.4,g),{zoom:9,at:[0,.2,.1]})}
 P('dcin',RP(-4,79,297,(()=>{const j=new T.Group;j.add(k.cyl(.2,.02,BLK));add(j,k.ring(.18,.12,.05,M('#d8b23a',.4,.3)),0,0,.01);add(j,k.cyl(.035,.05,DSIL),0,0,.01);return j})()),{zoom:7,az:.1,el:-.05});
 P('power',RQ(510,272,331,(()=>{const g=pill(.62,.26,-1);add(g,k.frame(.72,.36,.02,.03,.17,ORG),0,0,0);return g})()),{zoom:7,el:-.1});RP(3.9,99.5,331.2,k.text('I  ▪▪  ⏻',{h:.055}));
 {const g=new T.Group,b=k.rbox(r1(192),r1(92),.3,.05,SAT,.04);g.add(b);add(g,k.text('BATT\nRELEASE',{h:.075}),0,0,.304);P('battrel',RQ(748,285,331,g),{press:1,zoom:7,el:-.1})}
 RQ(925,483,328,k.rbox(r1(96),r1(244),.05,.04,SAT,.015));RQ(1037,590,328,k.rbox(r1(130),r1(640),.01,.03,DARK,0));
 const trap=(w,h,c=.18)=>rs([[-w/2,h/2,.02],[w/2,h/2,.02],[w/2,-h*c,.03],[w*.38,-h/2,.03],[-w*.38,-h/2,.03],[-w/2,-h*c,.03]]);
 P('hdmi',RQ(1037,510,328.3,(()=>{const g=new T.Group,q=new T.Group;q.add(k.ext(trap(.47,.17),.03,SIL,.008));add(q,k.ext(trap(.42,.12),.004,HOLE,0),0,0,.032);add(q,k.box(.32,.03,.014,BLK),0,.015,.033);q.rotation.z=-A/2;g.add(q);return g})()),{zoom:6});RQ(1037,390,328.3,scr(.06));RQ(1037,636,328.3,scr(.06));
 P('usb',RQ(945,730,328,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(r1(90),r1(120),.012,.04,DARK,0));q.add(k.ext(rs([[-.13,.05,.02],[.13,.05,.02],[.13,-.01,.02],[.09,-.05,.02],[-.09,-.05,.02],[-.13,-.01,.02]]),.02,SIL,.004));add(q,k.ext(rs([[-.11,.035],[.11,.035],[.11,-.005],[.08,-.035],[-.08,-.035],[-.11,-.005]]),.004,HOLE,0),0,0,.021);add(q,k.box(.13,.018,.012,BLK),0,.004,.022);q.rotation.z=A/2;add(g,q,0,0,.012);return g})()),{zoom:6});
 P('ilink',RQ(955,940,328,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(r1(96),r1(110),.012,.04,DARK,0));q.add(k.rbox(.19,.24,.02,.02,SIL,0));add(q,k.rbox(.13,.18,.004,.01,HOLE,0),0,0,.02);add(q,k.box(.045,.12,.014,BLK),.01,0,.022);for(const s of[-1,1])add(q,k.box(.03,.05,.006,SIL),-.05,s*.055,.022);add(g,q,0,0,.012);return g})()),{zoom:6});
 P('avout',RQ(960,1095,328,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(r1(110),r1(104),.012,.04,DARK,0));q.add(k.ext(rs([[-.1,.11,.03],[.08,.11,.05],[.1,.05,.02],[.1,-.05,.02],[.08,-.11,.05],[-.1,-.11,.03]]),.02,SIL,.004));add(q,k.ext(rs([[-.07,.085,.02],[.055,.085,.04],[.07,.03],[.07,-.03],[.055,-.085,.04],[-.07,-.085,.02]]),.004,HOLE,0),0,0,.021);add(q,k.box(.035,.11,.012,BLK),-.01,0,.022);add(g,q,0,0,.012);return g})()),{zoom:6});
 for(const y of[640,1010])RQ(955,y,328,scr(.05));
 P('sdlamp',RQ(1133,325,328,(()=>{const g=lamp('#c9453b','#5a120c',.04);g.add(k.ring(.065,.042,.025,SAT));return g})()),{zoom:6});
 P('sdslot',RQ(1228,440,328,(()=>{const g=new T.Group;g.add(k.rbox(r1(124),r1(304),.012,.03,DARK,0));add(g,k.rbox(r1(34),r1(250),.006,.01,HOLE,0),r1(14),0,.013);add(g,k.frame(r1(70),r1(290),.03,.012,.02,SAT),r1(14),0,.012);return g})()),{zoom:6});RQ(1135,550,328,k.rbox(.06,.24,.01,.01,HOLE,0));
 const bnc=(r,l)=>{const g=new T.Group;g.add(k.cyl(r*1.4,.09,DSIL,{seg:48}));g.add(k.cyl(r,l,SIL,{seg:36}));for(const s of[-1,1]){const p=k.cyl(r*.18,.08,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*r*.95,0,l*.72)}add(g,k.cyl(r*.8,.01,HOLE),0,0,l);add(g,k.ring(r*.62,r*.3,.012,WHT),0,0,l+.004);add(g,k.cyl(r*.14,.02,GOLD,{seg:12}),0,0,l+.004);return g};
 for(const[id,h]of[['sdi',52],['tc',33.6],['genlock',16]]){RP(-60,h,332,k.ring(mm(12),mm(9.6),mm(3),DARK));P(id,RP(-60,h,332,bnc(.16,.2)),{zoom:6})}
 /* rubber lids */
 {const g=new T.Group;RG.add(g);const lid=(z0,z1,h0,h1,side,xm,d=3)=>{const w=mm(z1-z0),hh=mm(h1-h0),hg=k.group(g,-Z(side<0?z0:z1),H((h0+h1)/2),X(xm)),c=new T.Group;hg.add(c);add(c,k.rbox(w,hh,mm(d),.05,RUB,.025),side<0?-w/2:w/2,0,.035);doors.push(f=>hg.rotation.y=side*f*-1.75)};
  lid(-41.6,-29.6,45,58.4,1,328);lid(-41.6,-29.6,25.6,39,1,328);lid(-41.6,-29.6,11,24.6,1,328);lid(-50.4,-39.6,61,82.6,1,328.4);
  P('lids',g,{zoom:8,at:[-Z(-36),H(52),X(331)]});
  const s2=new T.Group;RG.add(s2);const hg=k.group(s2,-Z(-69),H(79),X(328)),c=new T.Group;hg.add(c);add(c,k.rbox(mm(13.6),mm(29),mm(4),.06,RUB,.03),-mm(6.8),0,.05);doors.push(f=>hg.rotation.y=f*2.2);P('sdcover',s2,{zoom:7,at:[-Z(-62),H(79),X(332)]});
  const b=new T.Group;RG.add(b);for(const h of[52,33.6,16]){const t=k.group(b,-Z(-48.6),H(h),X(332)),q=new T.Group;t.add(q);const cp=k.cyl(mm(8.8),mm(9),RUB,{top:mm(8.2),seg:40,open:false});add(q,cp,mm(11.4),0,.02);add(q,k.box(mm(6),mm(3),.05,RUB),mm(1.6),0,.02);doors.push(f=>{t.rotation.y=-f*1.5;t.visible=f<.9})}P('bnccaps',b,{zoom:8,at:[-Z(-60),H(33.6),X(342)]})}
 /* grip side of the block */
 P('nfc',Q(gx(265),gh(663),-69,(()=>{const g=new T.Group;g.add(k.rbox(.18,.18,.01,.03,WHT,0));add(g,k.text('N',{h:.13,color:'#111'}),0,0,.012);return g})()),{zoom:7});
 {const g=new T.Group;g.add(k.rbox(mm(30),mm(27),.012,.03,HOLE,0));for(let i=0;i<8;i++)add(g,k.box(mm(30),.05,.06,SAT),0,mm(11.8-i*3.4),.0);add(g,k.box(.05,mm(27),.062,SAT),0,0,0);P('vent',Q(292.4,24.2,-72.5,g),{zoom:7})}
 P('inout',Q(gx(192),gh(930),-72.5,pill(.13,.26,1,0)),{zoom:7});Q(320,26.4,-72.5,k.text('TC IN ▫\nOUT ▫',{h:.05}));Q(321,45,-72.5,k.text('SDI OUT',{h:.05}));Q(320.6,13,-72.5,k.text('GENLOCK IN/\nVIDEO OUT',{h:.05}));
 {const g=new T.Group;add(g,k.rbox(mm(17),mm(23),.03,.06,DARK,0));const u=new T.Group;u.add(k.rbox(.19,.46,.03,.01,SIL,0));add(u,k.rbox(.15,.42,.004,.005,HOLE,0),0,0,.03);add(u,k.box(.06,.38,.02,BLK),.02,0,.032);add(g,u,0,0,.03);D(293.5,-53,99.4,g);const hg=k.group(g,0,mm(11.5),.03),l=new T.Group;hg.add(l);add(l,k.rbox(mm(15),mm(21.6),mm(8.6),.1,RUB,.05),0,-mm(11.2),0);P('option',g,{zoom:7,n:[0,0,1],at:[0,0,.25]});doors.push(f=>hg.rotation.x=f*2.0)}

 /* ===== handle ===== */
 const g4=a=>a.map(([x,y,r])=>[gx(x),gh(y),r||0]);
 const HG=slab(g4([[384,268,5],[330,330,6],[300,420,6],[262,470,8],[240,500,2],[235,552],[366,552],[372,478,3],[400,420,12],[440,365,14],[480,345,8],[560,360,4],[790,385,4],[860,385,6],[875,430,8],[835,527],[900,540],[965,410,6],[985,405],[985,283,2],[880,290,4],[845,280]]),-12.8,12.8,BODY,.14);
 for(let i=0;i<17;i++)D(gx(520+i*15),0,gh(364+i*1.6),k.box(mm(20),.03,.05,RUB)).position.z+=.06;
 slab(g4([[262,470,3],[238,498,2],[232,556],[368,556],[372,492,2]]),-16,16,BODY,.05);
 {const s=rs([[152,24.6,3],[157,26,3],[168,24,8],[178,16,8],[184,12.6],[184,-12.6],[178,-16,8],[168,-24,8],[157,-26,3],[152,-24.6,3]].map(([x,z,r])=>[-Z(z),-X(x),(r||0)/30]));add(TG,k.ext(s,mm(18),BODY,.06),0,0,H(129.4))}
 const ht=147.4;
 P('handlezoom',D(dx(1165),dz(703),ht,(()=>{const g=new T.Group;g.add(k.rbox(.3,.62,.02,.08,HOLE,0));g.add(k.frame(.36,.68,.05,.03,.09,SAT));add(g,k.rbox(.22,.52,.09,.04,LEV,.02),0,0,.02);add(g,k.text('T',{h:.09}),0,.13,.115);add(g,k.text('W',{h:.09}),0,-.13,.115);return g})()),{zoom:6});
 for(let i=0;i<11;i++)D(dx(1078+i*16),dz(564+i*3.4),ht,k.box(mm((134-i*8)*.084),.018,.012,BLK));
 {const g=new T.Group,r=.155;g.add(k.ring(r*1.5,r*1.05,.05,SAT));g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.24,.008,M('#c22a33',.45,.1)),0,0,.075);P('rechandle',D(dx(1145),dz(885),ht,g),{press:1,zoom:6});const l=new T.Group;add(l,k.rbox(.18,.19,.09,.03,LEV,.015),0,0,0);for(let i=-2;i<3;i++)add(l,k.box(.17,.012,.012,BLK),0,i*.034,.09);P('rechold',D(dx(1143),dz(972),ht,l),{zoom:6})}
 D(dx(1032),dz(887),ht+.1,k.text('REC\nSTART/STOP',{h:.052}));D(dx(1283),dz(865),ht+.1,k.text('HOLD ◦',{h:.06}));
 P('gps',D(212,0,148.7,k.rbox(mm(20),mm(44),.02,.08,BODY,.01)),{zoom:8});D(207,0,149.4,scr(.05));
 P('shoemount',D(254.5,0,148.6,(()=>{const g=new T.Group;g.add(k.rbox(mm(16),mm(24),.07,.12,DARK,.02));add(g,k.cyl(.1,.012,DSIL,{seg:24}),0,0,.07);add(g,k.cyl(.05,.006,HOLE,{seg:24}),0,0,.082);for(const x of[-1,1])for(const y of[-1,1])add(g,thread(.036,.012),x*.16,y*.24,.07);return g})()),{zoom:7});
 P('phones',add(k.face(null,'left',0,0,0),(()=>{const g=new T.Group;g.add(k.cyl(mm(6.4),.06,SAT,{top:mm(6)}));add(g,k.ring(.12,.06,.02,DSIL),0,0,.06);add(g,k.cyl(.06,.006,HOLE),0,0,.065);const hg=k.group(g,0,mm(6),.07),l=new T.Group;hg.add(l);add(l,k.cyl(mm(6.2),.06,RUB,{top:mm(5.4)}),0,-mm(6),0);doors.push(f=>hg.rotation.x=-f*2.3);return g})(),X(299),H(114.8),Z(12.8)),{zoom:7});
 P('sensorrear',(()=>{const b=k.rbox(.34,.2,.025,.07,GLOSS,.005);on(HG,[345,113.5,0],[-1,0,0],[0,0,-1],b);return b})(),{zoom:7,el:-.53});
 {const loop=(w=.66,h=.2)=>{const s=rs([[-w/2,-h/2,.08],[w/2,-h/2,.08],[w/2,h/2,.08],[-w/2,h/2,.08]]);s.holes.push(rs([[-w/2+.1,-h*.17,.03],[w/2-.1,-h*.17,.03],[w/2-.1,h*.17,.03],[-w/2+.1,h*.17,.03]],0,T.Path));return k.ext(s,.11,SAT,.02)};
  const a=new T.Group,q=loop();q.rotation.z=A/2+.12;a.add(q);P('hookfront',D(dx(1060),dz(443),137,a),{zoom:7,n:[0,.1,1]});
  const b=plane([X(303.5),H(103),Z(-16)],[-1,0,0],[0,1,0]);const q2=loop();add(b,q2,0,.1,0);P('hookrear',q2,{zoom:7,n:[0,-1,.5],at:[-.28,0,.11]})}

 /* ===== viewfinder and eyecup ===== */
 const sup=(x,a,h0,h1,p=4)=>({x:X(x),pts:Array.from({length:48},(_,i)=>{const t=i/48*2*A,c=Math.cos(t),s=Math.sin(t),f=q=>Math.sign(q)*Math.abs(q)**(2/p);return[H((h0+h1)/2+(h1-h0)/2*f(s)),Z(a*f(c))]})});
 {const g=new T.Group;sc.add(g);g.add(k.loft([sup(276,13.4,140,150,3.4),sup(284,17.6,135,154.4,3.2),sup(300,20.8,129.6,158,3),sup(322,21.6,127.6,160.6,3),sup(344.6,22,126.8,161.6,3)],BODY));g.add(k.loft([sup(345,22.6,126.2,162,3),sup(370,23.2,126.6,162.6,3)],BODY));
  const f=k.face(g,'rear',X(371),H(145),0);add(f,k.rbox(mm(40),mm(31),.05,.4,BLK,.02),0,0,-.05);add(f,k.frame(mm(34),mm(26),.08,.07,.34,SAT));add(f,k.rbox(mm(17),mm(12.5),.012,.02,GLOSS,0),0,0,.01);P('vf',g,{zoom:11,n:[.75,.1,.6],at:[X(330),H(146),Z(18)]})}
 {const g=new T.Group;sc.add(g);const n=72,xs=[[43,367],[-2,373],[-26,385],[-39,397],[-45,405]],xz=z=>{for(let i=0;i<4;i++){const[a,x]=xs[i],[b,y]=xs[i+1];if(z<=a&&z>=b){const t=(a-z)/(a-b);return x+(y-x)*t}}return z>0?367:405},hc=146,R=(fx,az,ah,p,q)=>Array.from({length:n},(_,i)=>{const t=i/n*2*A,c=Math.cos(t),s=Math.sin(t),f=v=>Math.sign(v)*Math.abs(v)**(2/p),z=q+az*f(c);return[X(fx(z)),H(hc+ah*f(s)),Z(z)]}),b0=364,L=[R(()=>352,23.8,18.6,3,0),R(()=>353.5,25.2,19.8,3,0),R(()=>b0-1,26.4,21,2.8,0),R(z=>b0+(xz(z)-b0)*.42,34,27,2.3,-.5),R(z=>b0+(xz(z)-b0)*.8,41,32,2.1,-1),R(xz,44,34.4,2,-1),R(z=>xz(z)-1.2,42.8,33.2,2,-1),R(z=>b0+3+(xz(z)-b0-3)*.5,32,26,2.2,-.6),R(()=>371,21,16.5,2.8,0)];
  const pos=[],idx=[];L.forEach(r=>r.forEach(p=>pos.push(...p)));for(let r=0;r<L.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;idx.push(a,b,a+n,b,b+n,a+n)}g.add(mesh(pos,idx,RUB));P('eyecup',g,{zoom:12,n:[.8,.1,.6],at:[X(376),H(hc),Z(37)]})}
 {const g=new T.Group;g.add(k.rbox(.26,.6,.05,.06,SAT,.02));for(let i=-3;i<4;i++)add(g,k.box(.24,.03,.03,RUB),0,i*.07,.05);const o=plane([X(348.6),H(126.6),0],[1,0,0],[0,-1,0]);P('diopter',add(o,g),{zoom:8,n:[0,0,1]})}

 /* ===== playback deck, front microphone, screen ===== */
 const dk=141;
 fr([[-46,129.6,3],[40,129.6,3],[42,dk,2],[-46,dk,2]],96,153,BODY,.05);fr([[40,129.4,3],[52,129.4,6],[57.6,144,5],[53,153.4,5],[45,153.4,4],[40,146]],96,103.5,BODY,.05);fr([[40,129.4,3],[52,129.4,6],[57.6,144,5],[53,153.4,5],[45,153.4,4],[40,146]],140,153,BODY,.05);fr([[30,129.4],[46,129.4,2],[46,133],[30,133]],103,141,BODY,.02);
 fr([[-19,131,8],[19,131,8],[22,140],[-22,140]],103,160,BODY,.05);
 {const u=dz,v=dx,h=dk+.1,B=(id,ex,ey,o)=>P(id,D(v(ey),u(ex),h,o),{press:1,zoom:5}),t=(s,ex,ey,z=.044)=>D(v(ey),u(ex),h+.1,k.text(s,{h:z})),e=.084/30,rbt=(s,r=30)=>{const g=new T.Group;g.add(k.ring(r*1.18*e,r*1.0*e,.02,BLK));g.add(k.cyl(r*.95*e,.045,SAT,{top:r*.88*e}));if(s)add(g,k.text(s,{h:.06}),0,0,.048);return g},sq=s=>{const g=new T.Group;g.add(k.rbox(96*e,58*e,.045,.02,SAT,.01));add(g,k.text(s,{h:.055}),0,0,.048);return g};
  D(v(570),u(790),dk,k.rbox(mm(66),mm(50),.004,.05,DARK,0));for(const y of[385,500])D(v(y),u(834),h,k.frame(322*e,76*e,.018,.01,.1,SAT));
  B('thumb',583,384,rbt());B('frev',732,385,sq('◀◀'));B('play',834,385,sq('▶/❚❚'));B('ffwd',936,385,sq('▶▶'));B('lcdbright',1090,384,rbt());B('status',610,499,rbt());B('prev',732,500,sq('❘◀◀'));B('stop',834,500,sq('■'));B('next',936,500,sq('▶▶❘'));B('display',1090,499,rbt());B('menu2',583,784,rbt());B('cancel2',959,784,rbt());B('duration',1090,784,rbt());
  t('THUMBNAIL',583,328);t('F REV',732,328);t('PLAY/PAUSE',834,328);t('F FWD',936,328);t('LCD BRIGHT',1090,328);t('STATUS',610,443);t('PREV',732,443);t('STOP/CAM',834,443);t('NEXT',936,443);t('DISPLAY',1090,443);t('MENU',583,730);t('CANCEL',959,730);t('DURATION\nTC/U-BIT',1090,722);t('VOLUME',1032,578);
  const w=new T.Group;D(v(631),u(1032),h,w);add(w,rbt('−'),-58*e,0,0);add(w,rbt('+'),58*e,0,0);P('volume',w,{press:1,zoom:5,at:[-58*e,0,.05]});
  const a=new T.Group;D(v(709),u(772),h,a);for(const[s,x,y]of[['⇧',0,92],['⇩',0,-92],['⇦',-92,0],['⇨',92,0]])add(a,rbt(s),x*e,y*e,0);add(a,rbt('SEL\nSET',36),0,0,0);P('arrows',a,{press:1,zoom:5});
  for(const[x,y]of[[1273,367],[1273,959],[760,893]])D(v(y),u(x),dk,scr(.05));D(v(594),u(1263),dk,k.rbox(32*e,190*e,.02,.04,HOLE,0));}
 P('speaker',(()=>{const o=plane([X(118),H(129.5),Z(-30)],[1,0,0],[0,-1,0]),g=new T.Group;g.add(k.rbox(.7,.4,.02,.06,DARK,0));for(let i=-3;i<4;i++)for(let j=-1;j<2;j++)add(g,k.cyl(.03,.006,HOLE,{seg:10}),i*.085,j*.1,.02);return add(o,g)})(),{zoom:8,n:[0,0,1],el:.99});
 /* front block with microphone and shoe */
 fr([[-21.6,130.6,8],[21.6,130.6,8],[21.6,153.6,4],[-21.6,153.6,4]],61,97,BODY,.08);fr([[-19.4,133.6,5],[19.4,133.6,5],[19.4,151,3],[-19.4,151,3]],58.6,62,BODY,.04);
 {const g=new T.Group;add(g,k.rbox(mm(36.4),mm(8.6),.03,.03,DARK,.01));for(let i=-17;i<18;i++)for(let j=-2;j<3;j++)add(g,k.cyl(.011,.005,HOLE,{seg:8}),i*.033+(j%2)*.016,j*.05,.03);P('intmic',add(FF,g,0,H(146),-X(58.6)),{zoom:8,az:0})}
 add(FF,k.rbox(mm(36.4),mm(6.6),.03,.06,GLOSS,.01),0,H(137.6),-X(58.6));P('tally',add(FF,k.rbox(.42,.1,.012,.03,k.mat('#6b1a16',{emissive:'#8a1510',emissiveIntensity:.35,roughness:.3}),.003),mm(-9),H(137.6),-X(58.6)+.03),{zoom:7,az:0});P('ir',add(FF,(()=>{const g=new T.Group;g.add(k.cyl(.06,.014,M('#241c22',.15,.3)));add(g,k.ring(.07,.058,.012,SAT));return g})(),0,H(137.6),-X(58.6)+.03),{zoom:7,az:0});
 {const s=k.loft([[153,13.4],[158,12.8],[163.2,11]].map(([h,w])=>({x:H(h),pts:[[X(72-w),-Z(w)],[X(74+w),-Z(w)],[X(74+w),Z(w)],[X(72-w),Z(w)]]})),BODY);s.rotation.z=A/2;s.scale.y=-1;add(sc,s,0,0,0);
  P('shoe',D(73,0,163.2,(()=>{const g=new T.Group,w=mm(17.4);g.add(k.rbox(w,mm(17.6),.03,.02,SIL,.005));for(const s1 of[-1,1]){add(g,k.box(mm(1.6),mm(17.6),.07,SIL),s1*w/2,0,0);add(g,k.box(mm(3.4),mm(17.6),.025,SIL),s1*(w/2-mm(1)),0,.06)}add(g,k.box(mm(9),mm(1.6),.012,BLK),0,mm(5),.03);add(g,k.cyl(.06,.014,SAT,{seg:24}),0,-mm(1),.03);for(const x of[-1,1])add(g,k.cyl(.02,.008,HOLE,{seg:12}),x*.12,-mm(2.4),.03);for(let i=-2;i<3;i++)add(g,k.box(.03,.1,.012,GOLD),i*.09,-mm(10.4),0);return g})()),{zoom:7})}
 /* hinge and screen, opened to the side and facing the rear */
 {const c=k.cyl(mm(6.6),mm(36.4),SAT,{seg:48});add(FF,c,Z(49.6),H(146.4),-X(140));for(const x of[95.9,153.1])add(sc,(()=>{const q=k.cyl(mm(2.6),.02,BLK,{seg:24});q.rotation.y=A/2;return q})(),X(x)-(x<100?.02:0),H(146.4),Z(50));add(sc,k.cyl(mm(11.5),mm(4),DARK,{seg:48}),X(121.6),H(148),Z(54.6))}
 {const g=add(sc,new T.Group,X(121.6),H(151.6),Z(58)),Wd=mm(94),Hh=mm(60),r=k.face(g,'rear',0,0,Wd/2);add(r,k.ext(rs([[-Wd/2,Hh/2,.1],[Wd/2,Hh/2,.05],[Wd/2,-Hh/2,.05],[-Wd/2,-Hh/2,.1]]),mm(12),BODY,.06),0,0,-mm(6));add(r,k.rbox(mm(86),mm(52),.012,.03,GLOSS,.002),-mm(1),0,mm(6));add(r,k.rbox(mm(77.5),mm(43.6),.004,.01,M('#16181b',.25,.2),0),-mm(1),0,mm(6)+.014);P('lcd',g,{zoom:11,n:[1,0,0],at:[mm(7),0,Wd/2]})}

 /* ===== XLR box, microphone holder, cable holder ===== */
 barm([[-76.5,142.5,2],[-64,151.5,2],[-44,151.5,2],[-44,129],[-42.6,121,1],[-66,111.8,2]],96,150.6,BODY,.05);
 {const n=[0,-(76.5-66),-(142.5-111.8)],m=[-71.4,127.4],g=plane([X(123.3),H(m[1]),Z(m[0])],[-1,0,0],n);add(g,k.rbox(mm(53),mm(32),.03,.05,DARK,.01),0,0,-.012);
  const xl=()=>{const q=new T.Group,r=.36;q.add(k.ring(r,r*.88,.06,DSIL));q.add(k.cyl(r*.88,.03,BLK));q.add(k.cyl(r*.68,.05,SAT));for(const[x,y]of[[-.13,.02],[.13,.02],[0,-.12]])add(q,k.cyl(.036,.006,HOLE,{seg:18}),x,y,.05);add(q,k.rbox(.24,.17,.09,.05,DSIL,.02),0,r+.03,0);for(const s of[[-1,1],[1,-1]])add(q,scr(.06),s[0]*.29,s[1]*.29,0);return q};
  for(const[i,x]of[[1,-1],[2,1]]){P('xlr'+i,add(g,xl(),x*.405,-.02,.018),{zoom:6});add(g,k.text('CH-'+i,{h:.055}),x*.72,.47,.022);const s=pill(.24,.075,-1);P('micsw'+i,add(g,s,x*.405-.06,-.47,.02),{zoom:6});add(g,k.text('LINE',{h:.04}),x*.405-.26,-.47,.022);add(g,k.text('MIC+48V',{h:.036}),x*.405+.2,-.47,.022)}add(g,k.text('AUDIO IN',{h:.055}),0,.47,.022)}
 {const g=new T.Group;RG.add(g);const C=[-76.5,171.4],h0=[-55,171.7],R=16.4,r=3,d=21.5,a=Math.acos((R-r)/d),VV=(c,q,t)=>[-Z(c[0])-mm(q)*Math.cos(t),H(c[1])+mm(q)*Math.sin(t)],s=new T.Shape,pts=[];
  for(let i=0;i<=16;i++)pts.push(VV(h0,r,-a+i/16*2*a));for(let i=0;i<=48;i++)pts.push(VV(C,R,a+i/48*(2*A-2*a)));pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const hl=new T.Path;Array.from({length:49},(_,i)=>VV(C,13,i/48*2*A)).reverse().forEach(([x,y],i)=>i?hl.lineTo(x,y):hl.moveTo(x,y));s.holes.push(hl);
  add(g,k.ext(s,mm(35.4),SAT,.03),0,0,X(128));for(const t of[.86,2.28,4,5.42]){const p=VV(C,12.6,t);add(g,k.cyl(.09,mm(33),RUB,{seg:16}),p[0],p[1],X(129.2))}
  const p=VV(h0,0,0);add(g,k.cyl(.045,mm(36.4),DSIL,{seg:16}),p[0],p[1],X(127.5));const arc=[],back=[];for(let i=0;i<=16;i++){arc.push(VV(C,17,A-.6+i/16*1.9));back.push(VV(C,18.8,A+1.3-i/16*1.9))}add(g,k.ext(new T.Shape([...arc,...back].map(([x,y])=>new T.Vector2(x,y))),mm(14),LEV,.02),0,0,X(138.6));
  barm([[-66,157.6,2],[-54,168.4,2],[-46.4,153,4],[-46.4,150],[-62,150]],128,163.4,SAT,.04,0,g);P('micholder',g,{zoom:9,n:[1,.3,.4],at:[-Z(-76),H(156.6),X(163.4)]})}
 {const g=new T.Group;RG.add(g);for(const x of[106,143])add(g,(()=>{const pts=[[-66,152],[-73,154.6],[-77.6,152],[-76.6,147]].map(([z,h])=>[-Z(z),H(h),0]);return tube(pts,.035,SAT)})(),0,0,X(x));const hk=[[-61,113],[-60.4,110],[-57.6,108.6],[-55.6,110.4]].map(([z,h])=>[-Z(z),H(h),0]);add(g,tube(hk,.03,SAT),0,0,X(122));P('cablehold',g,{zoom:7,n:[1,.2,-.6],at:[-Z(-75),H(153.6),X(143)]})}

 /* ===== grip ===== */
 const GR=skin([[92,[[-30,8],[-48,8],[-62,9],[-67,18],[-68,42],[-67,64],[-62,75],[-52,77.4],[-44,77.4],[-40,35]]],[95,[[-30,7.4],[-48,7.4],[-63,8],[-68.6,18],[-69.6,42],[-68.6,65],[-63,76.6],[-52,78.6],[-44,78.6],[-40,35]]],
  [118,[[-30,7],[-48,7],[-63,8],[-69,20],[-71,44],[-70,66],[-64,78],[-54,80],[-44,80],[-40,35]]],
  [140,[[-30,7],[-48,7],[-61,10],[-68,24],[-73,48],[-75,68],[-68,82],[-56,86.6],[-42,86.6],[-36,40]]],
  [160,[[-30,7],[-46,7],[-56,14],[-64,34],[-74,56],[-80,72],[-74,88],[-58,95],[-36,95],[-32,50]]],
  [182,[[-30,10],[-44,10],[-52,18],[-59,42],[-74,62],[-86,76],[-82,92],[-62,99],[-36,99],[-30,55]]],
  [202,[[-30,20],[-44,22],[-50,32],[-57,54],[-76,66],[-90,76],[-88,92],[-66,102.6],[-36,102.6],[-30,64]]],
  [214,[[-30,40],[-44,42],[-50,50],[-58,62],[-76,68],[-88,76],[-86,90],[-64,100],[-37,100],[-31,68]]],
  [221,[[-34,58],[-44,58],[-50,60],[-59,66],[-74,70],[-83,77],[-80,87],[-62,95],[-41,95],[-35,72]]]],BODY,96,80);
 const GT=(x,z,o)=>{on(GR,[x,160,z],[0,-1,0],[0,0,-1],o);return o};
 {const g=new T.Group,s=rs([[-.7,0,.05],[-.7,.17,.08],[-.46,.2,.08],[-.14,.07,.3],[.14,.07,.3],[.46,.2,.08],[.7,.17,.08],[.7,0,.05]]),e=k.ext(s,.34,LEV,.04);g.add(k.rbox(.44,1.5,.03,.1,HOLE,0));g.add(k.frame(.48,1.54,.05,.03,.12,SAT));e.rotation.set(A/2,A/2,0);e.position.set(-.17,0,.03);g.add(e);for(const s1 of[-1,1])for(let i=0;i<3;i++)add(g,k.box(.26,.016,.012,BLK),0,s1*(.47+i*.07),.23);GT(176,-51,g);P('gripzoom',g,{zoom:7})}
 {const o=oval(.17,.32);GT(204,-44,o);P('recreview',o,{press:1,zoom:7})}{const o=pb(.11);GT(206,-59,o);P('focusmag',o,{press:1,zoom:7})}
 {const t=k.text('REC REVIEW',{h:.045});t.rotation.z=A/2;GT(203,-49.6,t).position.z=.01;const u=k.text('FOCUS MAG',{h:.045});u.rotation.z=A/2;GT(203,-53.4,u).position.z=.01}
 {const g=new T.Group,r=.18;g.add(k.ring(r*1.5,r*1.05,.05,SAT));g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.2,.008,M('#c22a33',.45,.1)),0,0,.075);on(GR,[300,81,-68],[-1,0,0],[0,0,-1],g);P('recgrip',g,{press:1,zoom:7,az:.35});for(let i=0;i<9;i++){const q=k.box(.3-.02*Math.abs(i-4),.02,.012,BLK);on(GR,[300,88-i*2.1,-78.6],[-1,0,0],[0,0,-1],q)}}
 /* LENS REMOTE behind a rubber cover */
 {const o=plane([X(91.6),H(40),Z(-60)],[0,0,-1],[-1,0,-.55]),g=new T.Group;sc.updateMatrixWorld(true);add(o,g);g.add(k.cyl(mm(8.4),.1,SAT,{top:mm(8)}));add(g,k.ring(.17,.14,.05,DSIL),0,0,.1);add(g,k.cyl(.14,.02,BLK),0,0,.1);for(let i=0;i<8;i++){const a=i<7?i/7*2*A:0,q=i<7?.09:0;add(g,k.cyl(.013,.03,GOLD,{seg:10}),Math.cos(a)*q,Math.sin(a)*q,.12)}
  const hg=k.group(g,0,-mm(8),.1),l=new T.Group;hg.add(l);const sp=new T.SphereGeometry(mm(8.6),32,12,0,2*A,0,A/2);sp.rotateX(A/2);sp.scale(1,1,.8);add(l,k.mesh(sp,RUB),0,mm(8),0);doors.push(f=>hg.rotation.x=f*2.4);P('lensremote',g,{zoom:7,az:-.2})}
 /* belt */
 {const strip=(P0,w,th,m,n=60)=>{const c=new T.CatmullRomCurve3(P0.map(p=>new T.Vector3(X(p[0]),H(p[1]),Z(p[2]))),false,'catmullrom',.5),v=new T.Vector3(.32,.94,-.1).normalize(),pos=[],idx=[];for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),g=c.getTangentAt(t),u=v.clone().addScaledVector(g,-v.dot(g)).normalize(),o=u.clone().cross(g).normalize(),Wd=typeof w=='function'?w(t):w;for(const[a,b]of[[-.5,-1],[-.46,1],[.46,1],[.5,-1]]){const q=p.clone().addScaledVector(u,a*mm(Wd)).addScaledVector(o,b*th/2);pos.push(q.x,q.y,q.z)}}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;idx.push(a,a+4,b,b,a+4,b+4)}const o=mesh([...pos],[...idx],m);o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();return o};
  const g=new T.Group,path=[[236,72,-88],[232,66,-97],[215,58,-104],[194,49,-105],[172,39,-101],[152,29,-93],[138,23,-80],[133,24,-68]];g.add(strip(path,19,.05,RUB));g.add(strip([[232,62,-94],[212,55,-103.5],[190,46,-104.5],[168,36,-100],[146,26,-89]],t=>54-16*Math.abs(t-.5)**2*4,.13,RUB));g.add(strip([[224,63,-102],[210,57,-107],[192,50,-108.4],[176,43,-106.6]],19,.06,SAT));
  sc.add(g);for(const[x,h,z]of[[236,73,-87],[132,24,-67]]){const f=k.frame(.72,.2,.09,.05,.06,DSIL),pl=plane([X(x),H(h),Z(z)],[.32,.94,0],[x>200?1:-1,0,-1]);pl.add(f);g.attach(pl)}P('belt',g,{zoom:10,n:[0,.2,-1],at:[X(196),H(51),Z(-109)]})}

 /* ===== underside. ux, uz: drawing on p. 13 ===== */
 const BU=k.face(null,'bottom',0,0,0),ux=q=>147+(q-345)*.232,uz=q=>(274-q)*.232,B=(x,y,h,o)=>add(BU,o,X(ux(x)),Z(uz(y)),-H(h)),bw=v=>v*.232/30;
 slab([[97,14.4,2],[176,14.4],[176,8],[140,7.2,2],[97,7.2,2]],-40,8,BODY,.04);
 B(775,308,1.4,k.rbox(bw(410),bw(330),.03,.1,SAT,.01));
 {const g=new T.Group;g.add(k.rbox(bw(250),bw(126),.012,.06,DARK,0));for(const x of[-67,0,67])add(g,thread(.1,.02),bw(x),0,.012);P('tripod',B(709,306,.5,g),{zoom:7,n:[0,0,1]})}
 {const g=new T.Group,s=rs([[-55,68,3],[0,68,40],[55,34,46],[55,-34,46],[0,-70,20],[-55,-70,3]].map(([x,y,r])=>[bw(x),bw(y),bw(r)]));g.add(k.ext(s,.03,SAT,.01));add(g,scr(.055),bw(-38),bw(-52),.03);P('backup',B(911,311,.5,g),{zoom:7,n:[0,0,1]})}
 B(784,433,.5,k.rbox(bw(294),bw(94),.006,.02,DARK,0));for(const[x,y]of[[610,205],[613,437],[521,464]])B(x,y,y==464?1.4:.5,scr(.055));
 for(const y of[190,474]){for(let i=0;i<11;i++)B(662+i*30,y,.5,k.box(bw(24),bw(42),.02,RUB))}
 {const g=new T.Group;for(let i=0;i<15;i++)add(g,k.box(bw(72),bw(9),.012,HOLE),0,bw(140-i*20),0);B(505,300,1.4,g)}
 {const g=new T.Group;g.add(k.rbox(bw(176),bw(116),.012,.05,DARK,0));add(g,k.text('ZOOM',{h:.07}),0,bw(44),.014);add(g,k.text('SERVO ▪ ▪ MANUAL',{h:.055}),0,bw(28),.014);add(g,pill(bw(84),bw(30),-1),bw(-4),bw(-12),.012);P('servo',B(204,446,6.3,g),{zoom:7})}

 /* ===== infrared remote commander, p. 13 ===== */
 {const g=new T.Group,q=new T.Group,w=v=>v*.0045;const Rm=(x,y,o)=>add(q,o,(x-1425)*w(1),(433-y)*w(1),.2),rt=(s,x,y,h=.075)=>add(q,k.text(s,{h}),(x-1425)*w(1),(433-y)*w(1),.206);
  q.add(k.rbox(296*w(1),660*w(1),.2,.12,BODY,.04));add(q,k.box(200*w(1),.02,.12,GLOSS),0,329*w(1),.04);
  const bt=(id,x,y,ww,hh,s,r=.08)=>{const b=k.rbox(ww*w(1),hh*w(1),.06,Math.min(r,ww*w(1)/2.1,hh*w(1)/2.1),LEV,.015),o=new T.Group;o.add(b);if(s)add(o,k.text(s,{h:.11}),0,0,.062);P(id,Rm(x,y,o),{press:1,zoom:7})},tri=a=>{const o=k.ext(rs([[-.09,.12,.03],[.12,0,.03],[-.09,-.12,.03]]),.06,LEV,.015);o.rotation.z=a;return o};
  bt('ircode',1424,216,52,26);rt('DATA CODE',1430,192,.055);bt('irtc',1352,216,52,26);rt('TC RESET',1346,192,.055);bt('irrec',1500,213,44,44,'',.2);rt('START/STOP',1471,162);
  const pr=(id,y,a,b)=>{const o=new T.Group;for(const[x,s]of[[-36,a],[36,b]]){const b1=k.rbox(52*w(1),26*w(1),.06,.12,LEV,.015);add(o,b1,x*w(1),0,0);add(o,k.text(s,{h:.07}),x*w(1),24*w(1),.006)}P(id,Rm(1388,y,o),{press:1,zoom:7,at:[-36*w(1),0,.06]})};
  pr('irscan',278,'◀❙ ◀◀','▶▶ ❙▶');rt('SCAN/SLOW',1388,243,.06);pr('irprev',333,'❙◀◀','▶▶❙');
  {const o=new T.Group;o.add(k.rbox(44*w(1),130*w(1),.07,.12,LEV,.02));add(o,k.text('T',{h:.13}),0,34*w(1),.072);add(o,k.text('W',{h:.13}),0,-34*w(1),.072);add(o,k.box(40*w(1),.012,.006,BLK),0,0,.07);P('irzoom',Rm(1498,328,o),{press:1,zoom:7})}
  P('irplay',Rm(1355,394,(()=>{const o=tri(0);return o})()),{press:1,zoom:7});rt('PLAY',1353,366);bt('irpause',1424,394,36,36,'❚❚');rt('PAUSE',1424,366);bt('irstop',1353,461,36,36);rt('STOP',1353,434);bt('irmode',1496,461,38,38,'',.2);rt('MODE',1496,434);bt('irdisp',1355,604,50,26);rt('DISPLAY',1355,582);
  {const o=new T.Group;for(let i=0;i<4;i++){const a=i*A/2;add(o,tri(a),Math.cos(a)*70*w(1),Math.sin(a)*70*w(1),0)}add(o,k.rbox(46*w(1),46*w(1),.06,.08,LEV,.015),0,0,0);add(o,k.text('ENTER',{h:.07}),0,32*w(1),.006);P('irarrows',Rm(1425,533,o),{press:1,zoom:7,at:[0,0,.06]})}
  P('irsend',add(q,k.box(160*w(1),.03,.1,GLOSS),0,330*w(1),.05),{zoom:8,n:[0,.6,.8]});
  g.add(q);q.rotation.x=-.5;add(sc,g,X(200),H(16),Z(130));k.extra('remote',g)}
 build.set=f=>doors.forEach(d=>d(f));
}
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=157)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Start using the camcorder','Fit a full battery, put in an SxS card, open the lens cap with the lever on the hood and turn the power on. Press FULL AUTO, then a record button. Press the record button again to stop.',[28,29],{go:'act:rec',k:'first time record'}),
 how('Open the menu','Press MENU. Turn the SEL/SET dial and press it to choose. CANCEL goes back.',94,{go:'act:menu'}),
 how('Change a setting on the shooting screen','Press the SEL/SET dial, turn it to the value you want to change and press again. Choose the new value and press. OTHERS > Direct Menu decides how much you can change this way.',[16,17],{go:G('Direct Menu')}),
 how('Choose the recording format','Open OTHERS > System. Set F.Sys. and HD/SD first, then Format. The camcorder restarts after the first two.',[30,31,121],{go:G('System')}),
 how('Format an SxS card','Choose OTHERS > Format Media, then card A or B, then Execute twice. This erases everything on the card.',23,{go:G('Format Media')}),
 how('Record on two cards at the same time','Set CAMERA SET > Simul Rec to Simul. Use two cards of the same type and size, and an XAVC format.',[43,44],{go:G('Simul Rec'),k:'backup'}),
 how('Go on recording when a card is full','Put a card in both slots. The camcorder moves to the other card by itself.',[23,28],{k:'relay'}),
 how('Hold the white balance still','Give ATW Hold to an ASSIGN button. While white balance is automatic, that button freezes it.',31,{go:AB(3)}),
 how('Correct the lens if zooming loses focus','Set ND FILTER to CLEAR, ZOOM to SERVO and SLS/EX SLS to OFF. Put a well-lit chart 3 m away, in the middle of the picture at full tele. Then run CAMERA SET > Auto FB Adjust, and do not touch the camcorder until it is done.',45,{go:G('Auto FB Adjust'),k:'back focus flange'}),
 how('Use a picture profile','Press PICTURE PROFILE, choose SEL and one of PP1 to PP6. Choose SET to change its settings. From the factory all six are the same as Off.',[45,46],{go:'act:pp',k:'look gamma'}),
 how('Record slow or fast motion','Turn on CAMERA SET > S&Q Motion and choose the frame rate. There is no sound when the two frame rates differ.',[43,100],{go:G('S&Q Motion'),k:'slow motion'}),
 how('Record the seconds before you press the button','Turn on CAMERA SET > P.Cache Rec. It keeps up to 15 seconds, or 4 seconds in XAVC-I.',42,{go:G('P.Cache Rec'),k:'pre record cache'}),
 how('Record a time lapse','Turn on CAMERA SET > Interval Rec, and set Interval Time and Number of Frames. There is no sound.',40,{go:G('Interval Rec')}),
 how('Record stop motion','Turn on CAMERA SET > Frame Rec and set Number of Frames. Each press of the record button records that number of frames.',[40,41],{go:G('Frame Rec'),k:'animation'}),
 how('Record many takes in one clip','Turn on CAMERA SET > Clip Cont. Rec. It works with UDF and exFAT.',[41,42],{go:G('Clip Cont. Rec')}),
 how('Line up a shot with an older one','Give Freeze Mix to an ASSIGN button. Press it while you record or use REC REVIEW. A still of that moment stays over the live picture.',44,{go:AB(4),k:'overlay'}),
 how('Record a small copy on an SD card','Set NW&Proxy/USB to Network&Proxy, format the SD card under Proxy File, and turn on CAMERA SET > Proxy. Some formats do not allow it.',58,{go:G('Proxy File','Format SD Card'),k:'proxy'}),
 how('Save your settings','Put in an SxS card and choose OTHERS > Camera Data > Store. Recall brings the settings back.',53,{go:G('Camera Data')}),
 how('Delete a clip','Press THUMBNAIL, move to the clip and press SEL/SET. Choose DELETE CLIP.',[82,83],{go:'act:thumb'}),
 how('Copy clips to a computer','Connect the PC connector to the computer with the supplied USB cable. Each memory card appears as a drive.',127),
 how('Connect a phone with one touch','Turn the camcorder off and put the Wi-Fi module IFU-WLM3 in the external device connector. Turn it on, set NW&Proxy/USB to Network&Proxy, and wait until the signal mark on the screen stops flashing. Choose NFC > Execute, then hold the phone against the N mark.',[60,61],{go:G('NFC'),k:'wifi nfc'}),
 how('Match timecode with another camcorder','Set Timecode to Preset and Free Run. Set the IN/OUT switch to IN. Connect the reference video to GENLOCK IN and the timecode to TC IN. The screen shows EXT-LK when it is locked.',132,{go:G('Timecode'),k:'jam sync genlock'})]},
{n:'Warnings',what:'Messages on the screen. Many also make the tally lamp flash and sound a tone.',p:157,items:[
 W('E and an error code','Something may be wrong with the camcorder, and recording stops. Turn it off and check the cables, connected equipment and cards. If it returns, contact Sony service.'),
 W('Media Near Full','Card space is getting low. Change the card soon.'),W('Media Full','The card is full. Change it to record, copy or divide clips.'),W('SD Card Full','The SD card for the small copy is full. Change it.'),
 W('Battery Near End','The battery is getting low. Charge it soon.'),W('Battery End','The battery is empty and you cannot record. Change it.'),W('Temperature High','Turn the camcorder off and let it cool down.'),W('Voltage Low','The voltage on DC IN is low. Check the power supply.'),
 W('Insufficient Voltage','The voltage on DC IN is too low to record. Use another power source.',158),W('Record Only Media(A)','You chose to record on two cards, but only one is recording. Stop, and put a good card in both slots.',158),W('Battery Error','There is a fault in the battery. Use another one.',158),W('Backup Battery End','The small backup battery is nearly empty. Change it.',158),
 W('Unknown Media','The card is partitioned or holds too many clips. Use another one.',158),W('Needs to be Restored','Something went wrong on the card. Take it out, put it in again and let the camcorder restore it.',158),W('Media Error, Cannot Record','You cannot record on this card, but you may be able to play it. Copy the clips and use another card.',158),W('Media Error, Cannot Use','You cannot record on this card or play it. Use another card.',158),
 W('Will Switch Slots Soon','Recording is about to go on, on the other card.',158),W('No Clip','There are no clips on the card.',158),W('Cannot Use Media, Unsupported File System','The card is not formatted, or uses another file system. Format it or use another card.',158),W('Video Format Mismatch','The signal on i.LINK has another format than the camcorder is set to. Change Format under OTHERS > System.',158),
 W('Copy Protected Input','The signal on i.LINK is protected, so you cannot record it.',159),W('Playback Halted','The card could not be read. If it happens often, copy the clips and change the card.',159),W('Media Reached Rewriting Limit','The card is worn out. Copy what is on it and change it now.',159),W('Media Write Protected','The card is locked. Take it out and unlock it.',159),
 W('Power supply to MI Shoe disabled','An accessory on the front shoe gets no power, because NW&Proxy/USB is at Network&Proxy.',160),W('Unsupported Device','The device on the external device connector does not work here. Turn the camcorder off before you change it.',160),W('Cannot Start Streaming','The address or port in the streaming settings may be wrong.',160)]},
{n:'Problems',what:'What Sony says to check first.',p:155,items:[
 how('It does not turn on','Fit a full battery, or connect the AC adaptor.',155),how('It turns off by itself','The battery is empty. Fit a full one.',155),how('The battery is empty very quickly','It may be cold or not fully charged. If it goes on after a full charge, the battery may be worn out.',155),
 how('It does not start recording','The power may be off, or the card may be locked, full or in need of repair.',155),
 how('The infrared remote does not work','Turn on OTHERS > IR Remote, or change the CR2025 battery in the remote.',155,{go:G('IR Remote')}),
 how('There is no sound','The AUDIO LEVEL knobs may be at their lowest.',155),how('The sound is distorted','The level is too high. Turn the AUDIO LEVEL knobs down and record again.',155),how('The sound has a lot of noise','The level is too low. Turn the AUDIO LEVEL knobs up.',155),
 how('The device on i.LINK does nothing','Wait 15 seconds. Then plug the cable in again, or use another cable.',156),
 how('The web menu does not open','Check the IP address, and put :8080 after it.',156,{go:G('IP Address')}),how('A phone cannot connect','Check the IP address settings of the phone.',156)]},
...Object.entries({'CAMERA SET':'Settings for shooting and special ways to record.','AUDIO SET':'Sound in and out.','VIDEO SET':'Video outputs and input.','LCD/VF SET':'What the screens show.','TC/UB SET':'Timecode and user bits.','NETWORK SET':'Network, streaming, and the small copies on the SD card.',OTHERS:'Format, buttons, clips, clock and reset.','PICTURE PROFILE':'The look of the picture. You open this menu with its own button.'}).map(([m,w])=>({n:m[0]+m.slice(1).toLowerCase().replace('lcd/vf','LCD/VF').replace('cd/vf','CD/VF').replace('c/ub','C/UB'),what:w,p:MENU[m][0].p,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:(m=='PICTURE PROFILE'?m+'>':'')+g.t+'|0',opts:g.i.slice(0,24).map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return i.n+(o?': '+o:'')}).join('. ')}))}))];
const url='https://www.lensrentals.com/product-assets/aba44cc3cb43626af5feb2dc81af23b02eaba929/pmw-x200_manual.pdf',img=n=>'https://www.adorama.com/images/Large/sopxwx200'+n+'.jpg';
Guide({title:'Sony PXW-X200',maker:'Sony',intro:'An HD handheld camcorder with a 17x zoom lens, three 1/2-inch sensors and two SxS card slots. Click any part to see what it does.',example:'gain',
 manual:{name:'PXW-X200 Operating Instructions (PDF)',url,date:'Sony, 2014, document 4-549-307-13(1), hosted by the rental company Lensrentals',note:'The product pictures, hosted by the dealer Adorama, were used only to check the shape of the 3D model.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},extras:[{id:'remote',n:'Infrared remote'}],
 groups:[{id:'side',n:'Operator\'s side',zoom:7},{id:'lens',n:'Lens',zoom:8},{id:'lcd',n:'Screens and playback',zoom:7},{id:'top',n:'Handle',zoom:7},{id:'mic',n:'Microphones and speaker',zoom:7},{id:'grip',n:'Grip',zoom:7},{id:'cards',n:'Cards and power',zoom:7,open:1},{id:'conn',n:'Connectors',zoom:7,open:1},{id:'base',n:'Underside',zoom:8},{id:'remote',n:'Infrared remote',zoom:8,x:'remote'}],
 views:{three:{n:'Overview',az:-38,el:18,d:26},side:{n:'Operator\'s side',az:0,el:3,d:22},front:{n:'Front',az:-90,el:3,d:20},rear:{n:'Rear',az:90,el:4,d:21},right:{n:'Grip side',az:180,el:5,d:22},top:{n:'Top',az:0,el:80,d:24},under:{n:'Underside',az:0,el:-70,d:24}},
 center:[0,0,0],floor:-2.75,dist:27,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, iso, versterking',steps:['Turn full auto mode off, and set CAMERA SET > TLCS > AGC to Off.','Move the GAIN switch to L, M or H. From the factory these are 0, 9 and 18 dB, so L is the least gain and H the most.','To change the values, open CAMERA SET > Gain Setup.'],c:['fullauto','gain'],go:G('Gain Setup','Low'),p:[32,96,102]},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Set the WHITE BAL switch to A. Position B is automatic from the factory.','Put something white in the same light as your subject and zoom in on it.','Set the brightness with the iris, by hand.','Press the WHITE BAL button on the front. The value is stored in memory A.'],c:['whtbal','irisring','wbset'],go:'act:wbset',p:[31,32]},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Move the ND FILTER switch from CLEAR to 1. It lets through 1/8 of the light.','Still too bright? Move it to 2, which lets through 1/64.'],c:['ndsw'],go:'act:nd',p:31},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma, f-stop',steps:['Turn full auto mode off.','Set the IRIS switch to MANUAL.','Turn the iris ring.'],c:['fullauto','irissw','irisring'],p:33},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Pull the focus ring back toward the camcorder for full manual focus.','Turn the ring while you watch the screen.','Press FOCUS MAG on the grip to magnify the picture, or ASSIGN 2 to mark the sharp edges.'],c:['focus','focusmag','asg2'],p:34},
 {n:'Let the camcorder focus',say:'auto focus, autofocus, af',steps:['Push the focus ring forward, toward the lens hood.','Set the FOCUS switch to AUTO.'],c:['focus','focussw'],p:35},
 {n:'Change the shutter speed',say:'motion blur, flicker, sluitertijd',steps:['Turn full auto mode off, and set CAMERA SET > TLCS > Auto Shutter to Off.','Set the SHUTTER switch to ON.','Set the speed or angle under CAMERA SET > Shutter.'],c:['fullauto','shutter','menu'],go:G('Shutter','Shutter Speed'),p:[33,96]},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Press MENU and choose OTHERS > Format Media.','Choose Media(A) or Media(B), then Execute.','Choose Execute again. This erases everything on the card.'],c:['menu','slota','slotb'],go:G('Format Media'),p:23},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid harder zachter',steps:['Set the AUDIO SELECT switch of the channel to MANUAL.','Turn the AUDIO LEVEL knob. 5 is the normal setting, a higher number is louder.'],c:['audsel1','audsel2','lev1','lev2'],p:37},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Set the AUDIO IN switch of the channel to EXT.','Set AUDIO SET > Audio Input > CH1 EXT Input to XLR.','Set the input switch beside the connector to MIC+48V.','Put the microphone in the holder and plug its cable into AUDIO IN CH-1.'],c:['audin1','micsw1','micholder','xlr1'],go:G('Audio Input','CH1 EXT Input'),p:[36,37]},
 {n:'Zoom with the button on the handle',say:'handle zoom does not work, zoom rocker, zoomen handgreep',steps:['Set the ZOOM switch under the camcorder to SERVO.','Set CAMERA SET > Handle Zoom to Low, High or Vari. From the factory it is Off.','Use the ZOOM button on the handle.'],c:['servo','handlezoom'],go:G('Handle Zoom'),p:[34,98]}],
 menus:{frame:'menu.html',title:'Screen and menus',intro:'A working copy of the shooting screen and menus, so you can practise before you touch a real one. Turn and press the dial, or choose a page from the list. It has all '+Object.values(MENU).flat().length+' pages of the menus with their choices, and the factory values where Sony gives them. The manual does not draw the menus, so they are plain lists. The web menu for a phone or computer is there too, drawn after the pictures in the manual.',tabs:[...tabs,...SONYWEB200(url).map(WEBUI.tab)]},
 modelNote:'The manual has no dimension drawing. The shape is measured from Sony\'s product pictures and the drawings in the manual, and set to the size on page 169. No maker logos are shown.',
 unsure:['The curved shape of the grip and the belt. Sony shows them only at an angle or in line drawings.','The size of the infrared remote. The manual draws it, but gives no size.','How deep the battery attachment is, and what its contacts look like.','How far the card slot cover and the connector covers move when they open.','The exact place of the speaker openings and of the hooks for the shoulder strap.','Which way the IN/OUT switch points for each position.','The contacts inside the connectors and shoes.'],
 gaps:['The manual does not draw the setup menu. The practice screen shows it as a plain list with the names and choices from the manual.','Where the manual gives no factory value or step size, the practice screen leaves it out or says so.','The model shows the LCD monitor open. A battery, memory cards, the Wi-Fi module and the shoulder strap are not on the model.','In the web menu, these parts are left out: Media Info, the remote control page, the sign-in window and the Sony Ci window. The manual describes them on pages 67 to 72 and 77.','The settings and formats of software versions after this manual are not in this guide.'],
 sources:[['three-quarter front',''],['operator\'s side','_1'],['grip side','_2'],['three-quarter rear','_3'],['rear','_4'],['front','_5'],['top','_6']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}
