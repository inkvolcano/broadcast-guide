/* Riedel Bolero charger. Every text from the Bolero 3.1 user manual (PDF page = printed page). Model: model.js */
{
const U='https://saleswl.com/wp-content/uploads/2020/01/Riedel_Bolero-6-key-Beltpack_User-Guide.pdf';
Guide({
 title:'Riedel Bolero charger',maker:'Riedel',intro:'Charges up to five Bolero beltpacks or batteries at once, and updates the firmware of beltpacks. Model BL-CHG-1005-R.',example:'red light',
 manual:{url:U,name:'Bolero 3.1 user manual (PDF)',date:'version 3.1, English, copy on the site of dealer SWL',page:p=>U+'#page='+p,note:'Riedel does not offer this manual publicly on its own site, so the page links open the copy of a dealer. A newer edition, 3.3, exists in Japanese.'},
 sources:[{n:'Bolero 3.3 user manual (PDF, Japanese edition)',url:'https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_3_3_manual_202502.pdf'}],
 dist:14,center:[0,0,0],floor:-1.25,
 views:{front:{n:'Front',az:20,el:36,d:14},top:{n:'Slots',az:0,el:62,d:12},rear:{n:'Rear',az:157,el:16,d:13.5},side:{n:'Side',az:90,el:4,d:8}},
 groups:[{id:'top',n:'Slots and lights',zoom:8},{id:'front',n:'Front',zoom:5},{id:'rear',n:'Rear',zoom:8}],
 controls:[
  {id:'slot',n:'Charging slots (5)',g:'top',what:'Push in a beltpack, or a battery by itself. Charging starts by itself.',spec:[['Charging time','Up to 3 hours. Two to three times as long if the beltpack is too hot or too cold']],use:'A beltpack switches its radio off in the slot, and its display shows the charge.',p:[179,182,186],k:'charge battery beltpack laden accu'},
  {id:'cont',n:'Charging contacts',g:'top',what:'Touch the contacts on the battery.',p:[125,157],k:'contacts pins'},
  {id:'sled',n:'Slot lights (5)',g:'top',what:'One at each slot. They show how far the battery is.',pos:[['Off','Slot empty, not charging'],['Red flashing','Charging, below 20%. Also a fault: power off'],['Orange flashing','Charging, 20 to 90%'],['Green flashing','Charging, above 90%'],['Green','Full'],['Green and orange flashing','Full, but the battery is worn: life below 60%'],['Red','Fault: too cold or too hot']],use:'The manual gives red flashing two meanings, low battery and fault, and does not say how they differ.',p:[181,182],k:'led red green orange full worn error'},
  {id:'sys',n:'System light',g:'top',what:'Shows the state of the charger.',pos:[['Off','No power'],['Orange','Starting'],['Green','Ready'],['Green flashing','The charger itself is being updated'],['Orange flashing fast, all lights','Reset to factory settings']],p:[181],k:'led power status update'},
  {id:'usbc',n:'USB-C',label:'1',g:'front',what:'For a USB stick with new firmware, or to charge one more beltpack or a phone.',spec:[['Current','At most 1.5 A (page 180) or 1.8 A (page 186)']],use:'A beltpack that charges here keeps its radio on.',p:[179,180,183,186],k:'usb stick update phone'},
  {id:'usba',n:'USB-A',label:'2',g:'front',what:'The same use as the USB-C socket.',spec:[['Pin 1','Power (VBUS)'],['Pin 2','D-'],['Pin 3','D+'],['Pin 4','Ground'],['Current','At most 1.5 A (page 180) or 1.8 A (page 186)']],p:[180,183,186],k:'usb stick update phone'},
  {id:'ends',n:'End pieces (2)',g:'front',what:'Ribbed ends of the housing.',spec:[['Size of the charger','380 x 95 x 135 mm'],['Weight','1140 g'],['Temperature','0 to +45 °C']],p:[185,186],k:'size weight'},
  {id:'mains',n:'Mains inlet',g:'rear',what:'Power for the charger.',spec:[['Connector','IEC'],['Voltage','100 to 230 V AC, 50 or 60 Hz']],p:[180,186],k:'power stroom mains'},
  {id:'eth',n:'Network port',g:'rear',what:'Reserved for later use.',spec:[['Connector','RJ45, up to 100 Mbps'],['Pins 1 and 2','D1+ and D1-'],['Pins 3 and 6','D2+ and D2-'],['Pins 4 and 5','D3+ and D3-'],['Pins 7 and 8','D4+ and D4-'],['Light green','Connected'],['Light green flashing','Data runs']],p:[180,181],k:'ethernet network rj45 led'},
  {id:'key',n:'Wall mounts (2)',g:'rear',what:'Keyholes to hang the charger on two screws.',use:'It can also stand on a table. For a 19-inch rack there are a kit (BL-RMK-1002-01) and a drawer for two chargers (BL-RMK-1002-00).',p:[186,194,195],k:'wall rack screw drawer'}
 ],
 tasks:[
  {n:'Charge a beltpack or battery',say:'laden, accu, empty battery',steps:['Connect the charger to mains and wait for the green system light.','Push the beltpack or battery into a slot.','Take it out when the slot light stays green.'],c:['slot','sled'],p:[182]},
  {n:'Update beltpacks with a USB stick',say:'firmware, software update, new version',steps:['Put one firmware package in the root of a USB stick. The name starts with Bolero and ends with .package.','Put the beltpacks in the slots, with their rubber USB cover closed.','Plug the stick into USB-C or USB-A. The charger updates itself first, then the beltpacks one by one, about 8 minutes each.','Leave the beltpacks in until their display says done.'],c:['usbc','usba','sys'],p:[183,184]},
  {n:'Find a worn battery',say:'bad battery, battery life, old accu',steps:['Charge it fully.','If the slot light then flashes green and orange, the battery life is below 60%.'],c:['sled'],p:[181,182]}
 ],
 unsure:['Inside of the slots: depth is worked out from the drawing with beltpacks, the rest from a small picture.','Rear: place and size of the recess, sockets, slits and keyholes. The manual has no measured drawing of it.','Color: taken from the picture in the manual, not from a photo.'],
 gaps:['The maker\'s logo is left out.','The beltpacks and batteries themselves are in the beltpack guides.','The rack drawer is only mentioned, not modeled.'],
 modelNote:'The outside is built from the measured drawings on page 185.',
 build(k){BOLCHG(k)}
});
}
