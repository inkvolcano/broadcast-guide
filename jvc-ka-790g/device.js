/* JVC KA-790G guide. Everything comes from JVC's instructions LST1095-001A, two large sheets: sheet 1 = specifications and safety, sheet 2 = installation (it carries the page numbers 2 and 3). */
{
const C=[
{id:'barl',n:'Bar on the left side',label:'Left bar',g:'carry',what:'Hold both bars to carry the unit, with or without the camera in it.',warn:'Do not lift it by the handle of the camera. The unit can fall off.',p:[1],k:'handle grip carry transport lift'},
{id:'barr',n:'Bar on the right side',label:'Right bar',g:'carry',what:'Hold both bars to carry the unit, with or without the camera in it.',warn:'Do not lift it by the handle of the camera. The unit can fall off.',p:[1],k:'handle grip carry transport lift',off:'open'},
{id:'door',n:'Side that opens',label:'Door',g:'open',what:'The right half folds down, so you can put the camera in from the side.',use:'Use the switch above the model to open it.',warn:'Watch your fingers when you open or close it.',p:[2],k:'open close cover side camera in out',off:'open'},
{id:'scr1',n:'Upper side screw',label:'Upper screw',g:'open',what:'Holds the door closed at the top. Loosen it to open the unit.',warn:'Tighten both screws again before you use or carry the unit.',p:[2],k:'lock fix coin screw',off:'open'},
{id:'scr2',n:'Lower side screw',label:'Lower screw',g:'open',what:'Holds the door closed at the bottom. Loosen it to open the unit.',warn:'Tighten both screws again before you use or carry the unit.',p:[2],k:'lock fix coin screw',off:'open'},
{id:'mount',n:'Front mount',label:'Front mount',g:'mount',what:'The front mounting bracket of the camera slides in here until it clicks.',p:[2],k:'camera plate slide click'},
{id:'clip',n:'Front mount clip',label:'Mount clip',g:'mount',what:'Locks the camera at the front.',use:'It must not stick out before you put the camera in. Does it stick out? Pull the lock lever while you press the safety lever.',p:[2],k:'lock release stuck'},
{id:'lever',n:'Lock lever and safety lever',label:'Lock lever',g:'mount',what:'Release the front mount clip. Press the safety lever and pull the lock lever at the same time.',p:[2],k:'release unlock camera out red'},
{id:'pin',n:'Rear pin',label:'Rear pin',g:'mount',what:'The rear mounting bracket of the camera goes around this pin.',use:'Line the bracket up with the pin, then slide the camera forward.',p:[2],k:'bracket align back'},
{id:'floor',n:'Floor',label:'Floor',g:'mount',what:'The camera stands on this.',p:[2],k:'inside bottom'},
{id:'shoe',n:'Viewfinder mount',label:'VF mount',g:'top',what:'Attach a VF-HP790G viewfinder or another accessory here.',p:[2],k:'studio viewfinder rail shoe top accessory'},
{id:'col',n:'Column',label:'Column',g:'top',what:'Goes over the camera and carries the viewfinder.',p:[1],k:'arch frame'},
{id:'cap',n:'Cap',label:'Cap',g:'cables',what:'Take it off to make room for the cables at the rear.',p:[2],k:'cover opening cable',off:'open'},
{id:'strap',n:'Cable clamp',label:'Cable clamp',g:'cables',what:'Bundles the cables at the rear.',p:[2],k:'strap velcro cable tie strain relief'},
{id:'loop',n:'Bar at the rear',label:'Rear bar',g:'cables',what:'A low bar behind the camera. The manual draws it without a name.',p:[1],k:'bumper frame'},
{id:'holes',n:'Tripod holes',label:'Tripod holes',g:'under',what:'Screw the unit on a tripod with the hole that suits the balance of your camera.',spec:[['Holes','11 in one line, 6 large and 5 small'],['Distance between holes','16 mm, with one gap of 22 mm'],['First hole','107.45 mm from the front edge']],warn:'Use a tripod that can carry 20 kg or more.',p:[1,2],k:'mount head plate screw balance'},
{id:'foot',n:'Bottom',label:'Bottom',g:'under',what:'Three plates and three feet. The manual draws them without names.',p:[1],k:'feet plates'},
{id:'plate',n:'Front edge',label:'Front',g:'under',what:'The front of the base, with the JVC name.',p:[1],k:'front lip'},
{id:'base',n:'Base',label:'Base',g:'under',what:'A frame that turns the camera into a studio camera with a large viewfinder on top.',spec:[['Length x width x height','400 x 262 x 285.4 mm'],['Weight','About 5.4 kg'],['Use at','0 to 40 degrees C, 30 to 80% humidity'],['Store at','-20 to 60 degrees C']],use:'Clean it with a soft cloth. Use a little neutral cleaner when it is very dirty.',warn:'Do not use benzene or thinner.',p:[1],k:'size weight dimensions studio sled clean'}];
const T=[
{n:'Put the camera in the studio adapter',say:'mount camera, install, gy-hm790, attach, camera plaatsen',steps:['Screw the unit on a tripod that can carry 20 kg or more.','Loosen the two screws on the side and open the unit.','Check that the front mount clip does not stick out.','Line the rear bracket of the camera up with the pin.','Slide the camera forward until it clicks.'],c:['holes','scr1','scr2','clip','pin','mount'],p:[2]},
{n:'Close the unit',say:'close door, connect cables, dichtmaken',steps:['Connect the cables to the camera.','Close the unit. Watch your fingers.','Tighten the two screws on the side.'],c:['door','scr1','scr2'],p:[2]},
{n:'Release the front mount clip',say:'clip stuck, unlock, lock lever, ontgrendelen',steps:['Press the safety lever.','Pull the lock lever while you press.'],c:['lever','clip'],p:[2]},
{n:'Carry the unit safely',say:'transport, lift, move, dragen, verplaatsen',steps:['Tighten the two screws on the side.','Hold the bars on both sides. Never hold the handle of the camera.'],c:['barl','barr','scr1','scr2'],p:[1,2]},
{n:'Attach a studio viewfinder',say:'vf-hp790g, monitor on top, zoeker',steps:['Attach the VF-HP790G to the mount on top.','The manual of the VF-HP790G shows how.'],c:['shoe'],p:[2]},
{n:'Bundle the cables',say:'cable clamp, tidy cables, kabels bundelen',steps:['Take off the cap if the cables need room.','Bundle the cables with the cable clamp.'],c:['cap','strap'],p:[2]},
{n:'Mount the unit on a tripod',say:'tripod, balance, statief',steps:['Pick the hole that balances the camera.','Use a tripod that can carry 20 kg or more.'],c:['holes'],p:[1,2]}];
Guide({title:'JVC KA-790G',maker:'JVC',dist:21,center:[0,0,0],
 intro:'A studio adapter: a frame that holds a camera with a large studio viewfinder on top. The manual shows it with the VF-HP790G. Open the side with the switch and pick a part to see what it does.',
 manual:{url:'https://manuals.jvckenwood.com/download/files/LST1095-001A.pdf',name:'JVC KA-790G instructions (PDF)',date:'2 large sheets, LST1095-001A',offset:0,note:"From JVC's own manual site. Page 1 is the sheet with the sizes, page 2 the sheet with the installation."},
 sources:[{n:'Adorama, product photos (colours)',url:'https://www.adorama.com/images/Large/jvka790g.jpg'}],
 controls:C,tasks:T,floor:-5.75,extras:[{id:'open',n:'Side open',on:false}],
 views:{start:{n:'Three-quarter',az:-38,el:20,d:24,t:[0,0,0]},left:{n:'Left side',az:90,el:0,d:23,t:[0,0,0]},right:{n:'Right side',az:-90,el:0,d:23,t:[0,0,0]},front:{n:'Front',az:0,el:4,d:23,t:[0,0,0]},rear:{n:'Rear',az:180,el:0,d:23,t:[0,0,0]},inside:{n:'Inside',az:-50,el:48,d:17,t:[0,-3,1]},bottom:{n:'Bottom',az:0,el:-88,d:22,t:[0,0,0]}},
 groups:[{id:'open',n:'Opening',zoom:12,off:'open'},{id:'mount',n:'Camera mount',zoom:10},{id:'carry',n:'Bars',zoom:12},{id:'top',n:'Top',zoom:10},{id:'cables',n:'Cables',zoom:10},{id:'under',n:'Base and tripod',zoom:14}],
 unsure:['The front mount, its clip, the levers and the rear pin. The manual shows them only at an angle, so their size and exact place are read from those pictures and a photo.','The red colour of the safety lever. It is read from a photo.','The right side. The manual draws it only at an angle, from the rear and from below.','How far the side folds down.','The size of the cable clamp and how it hangs.'],
 gaps:['The manual does not list the cameras that fit. Its pictures show a GY-HM790 type camera, and it names the VF-HP790G as viewfinder.','The manual gives no thread size for the tripod holes.','The unit has no electronics, so there is no working copy of a screen or menu.'],
 modelNote:'The model is measured from the three drawings on sheet 1 of the manual.',
 build:k=>buildK79(k)
})}
