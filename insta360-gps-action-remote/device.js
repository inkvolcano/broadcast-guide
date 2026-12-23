/* Insta360 GPS Action Remote: explanations. p: a word is a page in pages.js. */
(()=>{
const C=(g,id,n,what,p,o={})=>({g,id,n,what,p:[].concat(p),...o});
const controls=[
C('front','screen','Screen','Shows the remote’s settings and the GPS signal.',['reset','gps'],{use:'An x in the GPS bar, or a blinking bar, means no signal. The model shows the maker’s name, as in Insta360’s photo.',k:'display'}),
C('front','indicator-light','Indicator light','The light above the screen.','specs',{use:'Insta360 lists an indicator light but does not explain its colors. Drawn green, as in the photo.',k:'led color'}),
C('front','shutter-button','Shutter Button','The large button with the red ring.','reset',{pos:[['Press','Opens the Settings menu'],['In Settings','Confirms your choice']],use:'This is how the page about resetting describes it. Insta360 has no page online that explains filming with this remote.',k:'record enter'}),
C('side','mode-button','Mode Button','The upper button on the left side.','reset',{pos:[['In Settings','Goes to the next setting']],k:'next menu switch'}),
C('side','power-button','Button with the power symbol','The lower button on the left side.','reset',{est:'Insta360 shows this button in a drawing and in photos but gives it no name or text.',k:'on off power'}),
C('side','side-hole','Small hole','A tiny hole on the right side, near the bottom.','specs',{est:'It can be seen in Insta360’s photo. Insta360 does not say what it is for.'}),
C('bottom','usb-port','Type-C Port','On the bottom, behind a cover.',['specs','charge'],{spec:[['Charging','5 V, 1 A, about 70 minutes'],['Lasts','About 10 hours']],est:'The photos show only the edge of a cover with a notch. The port itself and the depth of the cover are not shown.',k:'usb charge cable battery'}),
C('back','strap-bar','Bar for the strap','A round hollow with a curved bar on the back.','specs',{spec:[['Strap','25 cm'],['Universal strap for a selfie stick','14 cm']],est:'Insta360 shows it in photos but gives it no name. That the strap goes under the bar is our reading of its shape.',k:'mount wrist clip'})];

const tasks=[
{n:'Connect it to a camera',say:'pair, bluetooth, verbinden, koppelen',steps:['Switch on the camera and the remote and stay within 20 m.','On the camera, swipe down and tap Bluetooth Remote.','Choose the remote.'],p:['conn']},
{n:'Use it with more than one camera',say:'multiple cameras, meerdere camera’s',steps:['Connect each camera in its own Bluetooth Remote menu.','The remote works with up to 3 cameras.'],p:['conn','specs']},
{n:'Disconnect it from a camera',say:'unbind, unpair, delete, loskoppelen, verwijderen',steps:['On the camera, swipe down and tap Bluetooth Remote.','Tap Delete.'],p:['conn']},
{n:'Fix a connection that fails',say:'not connecting, disconnects, verbinding valt weg, connecting',steps:['Stay within 20 m, in the open, away from other signals.','Update the firmware of the camera and the remote.','Delete the remote in the camera, restart both and connect again.','After the remote wakes the camera, 10 seconds of waiting is normal.'],p:['conn']},
{n:'Get a GPS signal',say:'no gps, x mark, geen signaal, location, satellite',steps:['Go outside, in the open, away from buildings and trees.','Update the firmware of the camera and the remote.','If it still fails, reset both. Copy your files first.'],c:['screen'],p:['gps']},
{n:'Fix a wrong slope in the video',say:'stats, slope, incline, helling, dashboard',steps:['Update the Insta360 app to version 1.70.0 or later.','Film in an open place.'],p:['gps']},
{n:'Charge the remote',say:'battery, opladen, laden, accu',steps:['Open the cover and connect the Type-C Port to a 5 V, 1 A adapter.','It takes about 70 minutes.'],c:['usb-port'],p:['specs']},
{n:'Find out why it does not charge',say:'charging problem, laadt niet',steps:['Let a hot remote cool down first. Charge it between 0 and 40 °C.','Use a 5 V, 1 A adapter. Try another cable and adapter.'],c:['usb-port'],p:['charge','specs']},
{n:'Update the firmware',say:'software, update, bijwerken',steps:['In the Insta360 app, open Me, Accessory Settings, Latest Firmware Upgrade.','Tap the name of your remote and then Start Upgrade.'],p:['fw']},
{n:'Reset it to factory settings',say:'factory reset, restore, terugzetten, fabrieksinstellingen',steps:['Press the Shutter Button to open Settings.','Press the Mode Button until Factory Reset is chosen.','Press the Shutter Button and choose Yes. The remote stays paired with the camera.'],c:['shutter-button','mode-button'],p:['reset']},
{n:'Use it under water',say:'waterproof, diving, swimming, waterdicht, duiken',steps:['It is waterproof to 5 m (IPX8).','Close the cover of the port first.'],c:['usb-port'],p:['specs']}];

const I=(n,what,p,o={})=>({n,what,p:[].concat(p),...o});
Guide({title:'Insta360 GPS Action Remote',maker:'Insta360',intro:'A waterproof remote with GPS and a red Shutter Button, for up to 3 cameras. The shop Adorama sells it as GPS Smart Remote (New Version). Tap a part to read what it does.',example:'connect it to a camera',
 manual:{url:ARP.url('specs'),name:'Insta360 GPS Action Remote support pages',date:'web pages, read December 2026',page:ARP.url,label:ARP.label,note:'Insta360 has support pages for this remote, but no full manual on its own site.'},
 sources:[{n:'Insta360 product photos of all sides, at the shop Adorama',url:'https://www.adorama.com/inst360gpsr.html'}],
 dist:14,center:[0,3.4,0],floor:.3,
 views:{front:{n:'Front',az:-14,el:8,d:14.5,t:[0,3.4,0]},side:{n:'Buttons on the side',az:-66,el:8,d:13,t:[0,3.4,0]},back:{n:'Back',az:160,el:8,d:14.5,t:[0,3.4,0]},bottom:{n:'Bottom',az:18,el:-46,d:12,t:[0,2.6,0]}},
 groups:[{id:'front',n:'Front',zoom:8},{id:'side',n:'Sides',zoom:7},{id:'bottom',n:'Bottom',zoom:6},{id:'back',n:'Back',zoom:8}],
 controls,tasks,menus:{title:'Settings',intro:'Insta360 shows no picture of the menu, and names one setting.',tabs:[{n:'Settings',p:['reset'],what:'Press the Shutter Button to open Settings and the Mode Button to go to the next setting.',items:[I('Factory Reset','Press the Shutter Button and choose Yes. Erases your own settings.','reset',{k:'restore'})]}]},
 unsure:['The sizes on the front, the back and both sides are measured in Insta360’s photos and can be some tenths of a millimeter off.','How deep the hollows on the back are is estimated.','Insta360 gives 0 to 40 °C for charging on one page and 0 to 45 °C on another. We give the lower one.'],
 gaps:['How to switch the remote on and film with it is not on Insta360’s own site, so it is left out here.','The strap and the universal strap are not in the 3D model. Only their length is published.','The maker’s logo on the screen is left out. Its name is written in plain letters.'],
 modelNote:'41 x 61.5 x 20 mm, about 41 g, 475 mAh, IPX8 to 5 m, as published. The sound cannot be switched off.',
 build:AR.build})})();
