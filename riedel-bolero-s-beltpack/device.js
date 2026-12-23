/* Riedel Bolero S beltpack. Every text from the Bolero 3.1 user manual (PDF page = printed page). Model: model.js */
{
const U='https://saleswl.com/wp-content/uploads/2020/01/Riedel_Bolero-6-key-Beltpack_User-Guide.pdf',D=['dect'];
Guide({
 title:'Riedel Bolero S beltpack',maker:'Riedel',intro:'Small wireless intercom beltpack with four talk keys, two volume keys and no display. Pick the DECT or the 2.4 GHz version. They work the same, but only the DECT version has Bluetooth.',example:'volume',
 manual:{url:U,name:'Bolero 3.1 user manual (PDF)',date:'version 3.1, English, copy on the site of dealer SWL',page:p=>U+'#page='+p,note:'Riedel does not offer this manual publicly on its own site, so the page links open the copy of a dealer. A newer edition, 3.3, exists in Japanese.'},
 sources:[{n:'Bolero 3.3 user manual (PDF, Japanese edition)',url:'https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_3_3_manual_202502.pdf'}],
 dist:14,center:[0,0,-1],floor:-3.75,
 views:{front:{n:'Front',az:26,el:20,d:14.5},top:{n:'Top',az:16,el:56,d:12,t:[0,2,-1]},rear:{n:'Rear',az:205,el:14,d:14.5},side:{n:'Side',az:90,el:4,d:14.5},bottom:{n:'Bottom',az:158,el:-46,d:12,t:[0,-2,-1]}},
 extras:[{id:'clip',n:'Belt clip',on:true},{id:'cov',n:'Rubber cover',on:true}],
 groups:[{id:'keys',n:'Keys',zoom:6},{id:'led',n:'Lights',zoom:6},{id:'house',n:'Housing',zoom:9},{id:'bottom',n:'Bottom',zoom:5},{id:'under',n:'Under the rubber cover',zoom:3,off:'cov'}],
 controls:[
  {id:'k12',n:'Keys 1 and 2',label:'1, 2',g:'keys',what:'Talk to channel 1 or 2. You can use several at once.',pos:[['Press','Talk on. It stays on (latching)'],['Press again','Talk off']],use:'In an Artist system, Director sets whether keys latch, and there new keys start as push to talk.',p:[162,165],k:'talk channel ptt latch praten spreken'},
  {id:'k34',n:'Keys 3 and 4',label:'3, 4',g:'keys',what:'Talk to channel 3 or 4. They work like keys 1 and 2.',p:[162,165],k:'talk channel ptt latch side'},
  {id:'vol',n:'Volume keys 5 and 6',label:'5 -, 6 +',g:'keys',what:'Volume of all channels together.',pos:[['Key 5 (-)','Softer'],['Key 6 (+)','Louder']],p:[162,165,168],k:'volume louder softer harder zachter'},
  {id:'stled',n:'Status light',g:'led',what:'Shows the state of the beltpack.',pos:[['Off','Beltpack off'],['Green','Ready, or charged by USB while off'],['Green flashing','USB charging, above 90%'],['Red','Starting, not registered or connected, battery below 15%, or out of reach'],['Red flashing','Battery below 8%'],['Red flashing fast','Serious fault, does not work'],['Orange','Microphone is open'],['Orange flashing','USB charging, below 90%'],['Orange flashing fast','Locate is on'],['Orange and red flashing','Not registered and USB charging below 90%, or microphone open and battery below 8%'],['Green and red flashing','Not registered and USB charging above 90%']],p:[164],k:'led battery low empty error no signal'},
  {id:'keyled',n:'Call lights (6)',g:'led',what:'One at each key. They show who calls and which channels are on.',pos:[['Off','No call'],['Green','Someone calls you'],['Green flashing','Volume goes up or down'],['Orange','You are calling'],['Orange flashing','Someone sends you a beep'],['Red flashing','Beltpack not registered or connected']],use:'During a firmware update, the lights of keys 1 and 2 show the progress: orange in turn is busy, green is done, two red flashes is an error.',p:[164,165,167],k:'led call incoming flash update'},
  {id:'nfc',n:'Contact point (NFC)',g:'house',what:'For Touch & Go: hold it against the contact point of an antenna to register the beltpack.',use:'Registration by touch must be on in the antenna, or on a registered beltpack with a display.',p:[162,151],k:'register pair touch and go aanmelden'},
  {id:'body',n:'Housing',g:'house',what:'Splash-proof housing with the antennas, battery and vibration motor inside.',spec:[['Size','76 x 118 x 28 mm'],['Weight','165 g without clip'],['Protection','IP65'],['Battery','Built in, about 7 hours'],['Temperature','-10 to +40 °C'],['Audio','200 Hz to 7 kHz'],['Encryption','AES256']],p:[162,165,168],k:'size weight battery accu water'},
  {id:'grip',n:'Grips',g:'house',what:'Raised bands around the sides, with the volume keys in them.',p:[167],k:'grip'},
  {id:'lany',n:'Holes for a cord (2)',g:'house',what:'For a lanyard or safety cord.',p:[162],k:'lanyard neck strap'},
  {id:'cont',n:'Charging contacts',g:'house',what:'Connect the beltpack to the Bolero charger. The radio switches off in the charger.',p:[162,166],k:'charger laden'},
  {id:'clip',n:'Belt clip',g:'house',what:'Holds the beltpack on a belt. It is optional.',p:[162,168],k:'belt'},
  {id:'hole',n:'Screw mount and bottle opener',g:'house',what:'Opening in the clip: hang the beltpack on a screw head, or open a bottle.',p:[162],k:'wall hang bottle'},
  {id:'hir',n:'Headset connector',g:'bottom',what:'For a mono headset with a dynamic or electret microphone.',spec:[['Connector','Hirose HR10, 6 pins, male'],['Pin 1','Microphone +, +5 V for electret'],['Pin 2','Talk button, ground'],['Pin 3','Earphones +'],['Pin 4','Microphone -, shield'],['Pin 5','Talk button, signal'],['Pin 6','Earphones -']],use:'The +5 V only comes on if the headset type is set to Auto or Electret and such a microphone is there. Revision 12.00 or higher can use two talk buttons on the headset cable.',p:[163,166,168],k:'headset mic pinout ptt',est:'how deep it sits. The manual does not show it.'},
  {id:'power',n:'Power button',g:'bottom',what:'Switches the beltpack on or off.',p:[162],k:'on off aan uit'},
  {id:'cover',n:'Rubber cover',g:'bottom',what:'Keeps water and dirt out of the USB socket.',p:[162],k:'water usb'},
  {id:'usb',n:'USB-C',g:'under',what:'Charges the beltpack. You can keep using it while it charges.',spec:[['Connector','USB Type-C'],['Current','500 mA; ports that give less do not charge']],use:'Firmware updates go through the Bolero charger.',p:[162,163,165,167],k:'charge usb-c laden'}
 ],
 tasks:[
  {n:'Change the volume',say:'louder, softer, harder, zachter',steps:['Press key 6 (+) for louder, or key 5 (-) for softer.'],c:['vol'],p:[165]},
  {n:'Register the beltpack by touch',say:'pair with antenna, touch and go, add beltpack, red light, aanmelden',steps:['Switch on registration by NFC in the antenna.','Switch on the beltpack.','Hold its contact point against that of any antenna of the net.'],c:['nfc'],p:[151,162]},
  {n:'See how full the battery is',say:'battery level, accu, charging',steps:['Red status light: below 15%. Flashing red: below 8%.','While it charges by USB: flashing orange is below 90%, flashing green is above 90%.','In the charger: look at the light of the slot.'],c:['stled'],p:[164,165,166]},
  {n:'Update the firmware',say:'software update, usb stick',steps:['Put the beltpack in a Bolero charger.','Plug a USB stick with the firmware package into the charger.','Wait until the lights of keys 1 and 2 are green. Do not take the beltpack out before that.'],c:['keyled','cont'],p:[167,183,184]}
 ],
 unsure:['Bottom and rear: place and size of the parts. The manual shows them in one small picture.','How deep the headset connector sits.','Holes for a cord: shape and place.','Two small words beside the power button and the USB cover are not readable in the manual, so they are left out.','Color: taken from the picture in the manual, not from a photo.'],
 gaps:['The beltpack has no display and no menu. Its keys, headset type and other settings are made in the web interface of the antenna, which is not in this guide.','The maker\'s logo is left out.',{t:'The manual shows one picture for both versions.',m:['24']}],
 modelNote:'The model is built from the measured drawing on page 167.',
 models:[{id:'dect',n:'DECT (1.9 GHz)',over:{}},{id:'24',n:'2.4 GHz',over:{}}],
 build(k){BOLEROS(k)}
});
}
