/* Insta360 Mini Remote: explanations. p: a word is a page in pages.js. */
(()=>{
const C=(g,id,n,what,p,o={})=>({g,id,n,what,p:[].concat(p),...o});
const controls=[
C('front','button','Button','The only button. It has a red dot.',['conn','phone'],{pos:[['Hold about 2 seconds','Switches the remote on']],use:'Insta360 says that you control shooting with it, but has no page online that lists what each press does.',k:'shutter power on record'}),
C('front','indicator-light','Indicator light','The narrow strip below the button.',['conn','phone','specs'],{pos:[['Cyan, blinking','Ready to pair'],['Cyan, steady','Connected to a phone']],use:'If it stays dark, charge the remote. The strip lights up red in one product photo. Insta360 does not explain that.',k:'led color'}),
C('bottom','usb-port','Type-C Port','In the flat bottom of the back half.',['specs','charge'],{spec:[['Charging','5 V, 1 A, about 1.5 hours'],['Lasts','About 11 hours, or 200 days switched off']],est:'Seen in one photo at an angle, so its exact place is estimated.',k:'usb charge cable battery'})];
const tasks=[
{n:'Connect it to a camera',say:'pair, bluetooth, verbinden, koppelen',steps:['Hold the button for about 2 seconds. The light blinks cyan.','On the camera, swipe down and open Bluetooth Remote.','Tap Insta360 Mini Remote.'],c:['button','indicator-light'],p:['conn']},
{n:'Connect it to a phone',say:'pair, iphone, android, telefoon, bluetooth',steps:['Update the remote to firmware 1.0.0.25 or later.','Hold the button for 2 seconds.','On the phone, open Settings, Bluetooth and tap Insta360 Mini Remote. The light stays cyan.','Open the camera of the phone and shoot with the remote.'],c:['button','indicator-light'],p:['phone']},
{n:'Use it with another camera or phone',say:'switch, unpair, andere camera, loskoppelen',steps:['On the old camera, open Bluetooth Remote and tap Delete.','Connect it to the new one. It works with one camera at a time.'],p:['conn','specs']},
{n:'Fix a remote that does not work well',say:'not responding, connection drops, reageert niet, werkt niet',steps:['Hold the button for 2 seconds and check that the light blinks. If not, charge it for about 1.5 hours.','On the camera, delete it under Bluetooth Remote. Restart both and connect again.','Stay within 10 m, away from other signals.','Update the firmware of the camera and the remote.'],c:['button','indicator-light'],p:['conn']},
{n:'Charge the remote',say:'battery, opladen, laden, accu',steps:['Connect the Type-C Port to a 5 V, 1 A adapter.','It takes about 1.5 hours.'],c:['usb-port'],p:['specs']},
{n:'Find out why it does not charge',say:'charging problem, laadt niet',steps:['Let a hot remote cool down first. Charge it between 0 and 40 °C.','Use a 5 V, 1 A adapter. Try another cable and adapter.'],c:['usb-port'],p:['charge','specs']},
{n:'Update the firmware',say:'software, update, bijwerken',steps:['In the Insta360 app, open Me, Accessory Settings, Latest Firmware Upgrade.','Tap Insta360 Mini Remote and then Start Upgrade.'],p:['fw']},
{n:'Reset it',say:'factory reset, terugzetten',steps:['The Mini Remote has no factory reset.','To disconnect it, delete it under Bluetooth Remote on the camera.'],p:['reset']},
{n:'Use it in the rain',say:'waterproof, water, waterdicht, regen',steps:['It can take splashes. Do not use it under water.'],p:['specs']}];
Guide({title:'Insta360 Mini Remote',maker:'Insta360',intro:'A Bluetooth remote of 6.4 grams with one button, from December 2024. It works with one camera or phone, up to 10 meters away. Tap a part to read what it does.',example:'connect it to a phone',
 manual:{url:MRP.url('conn'),name:'Insta360 support pages for remotes',date:'web pages, read December 2026',page:MRP.url,label:MRP.label,note:'The Mini Remote has no manual of its own on Insta360’s site. These shared pages name it.'},
 sources:[{n:'Insta360 product photos, at the shop Adorama',url:'https://www.adorama.com/instcinscavv.html'}],
 dist:12,center:[0,3.2,0],floor:.3,
 views:{front:{n:'Front',az:-14,el:8,d:13,t:[0,3.2,0]},side:{n:'Side',az:58,el:10,d:12,t:[0,3.2,0]},bottom:{n:'Port',az:158,el:-34,d:10,t:[0,2,0]}},
 groups:[{id:'front',n:'Front',zoom:7},{id:'bottom',n:'Bottom',zoom:5}],
 controls,tasks,
 unsure:['The front is measured in Insta360’s photo. The groove, the thickness of both halves and the port are read from photos at an angle and can be about a millimeter off.','Insta360 gives 0 to 40 °C for charging on one page and 0 to 45 °C on another. We give the lower one.'],
 gaps:['The back is drawn plain. Insta360 shows no picture of it.','The holder with the elastic cord is in the photos, but its size is not published. It is not in the 3D model.','What one or more short presses do is not on Insta360’s site, so it is left out here.'],
 modelNote:'19 x 36 x 9.5 mm, about 6.4 g, 60 mAh, Bluetooth 5.0, as published.',
 build:MR.build})})();
