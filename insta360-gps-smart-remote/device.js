/* Insta360 GPS Smart Remote: explanations. p: a word is a page in pages.js. */
(()=>{
const C=(g,id,n,what,p,o={})=>({g,id,n,what,p:[].concat(p),...o});
const controls=[
C('front','status-screen','Status screen','Shows the mode of the camera, both batteries and the GPS signal.',['use','r'],{go:'on.mode',k:'display battery gps wifi'}),
C('front','status-indicator','Status indicator','A small light above the Shutter / Enter button.',['use','r'],{pos:[['Red','Charging, remote off'],['Green','Full, remote off'],['Blue and green in turn','Ready to pair'],['Same as the camera','Connected']],use:'Drawn green, as in Insta360’s photo.',k:'led color blinking'}),
C('front','shutter-button','Shutter / Enter button','The half with the circle.',['use','r'],{pos:[['Press','Takes a photo, or starts and stops a video']],use:'Once connected, the buttons work like the ones on the camera.',go:'on.mode',k:'record start stop trigger'}),
C('front','power-button','Power / Switch button','The half with the square.',['use','r'],{pos:[['Hold','Switches the remote on. When connected: camera and remote on or off'],['Press','Next mode'],['Hold about 9 seconds','Resets and restarts the remote'],['Press together with Shutter / Enter','Forgets the camera, so that you can pair another one']],go:'on.mode',k:'on off mode reset unbind'}),
C('bottom','usb-port','Micro-USB charging port','On the bottom, behind a cover.',['use','r'],{spec:[['Charging','About 2 hours with a 5 V, 2 A charger, remote off'],['Lasts','About 11 hours']],est:'Insta360’s pictures show only the front edge of the cover. How deep it is, and the port behind it, are not shown.',k:'charge cable battery'})];

const I=(n,what,p,o={})=>({n,what,p:[].concat(p),...o});
const tabs=[{n:'Status screen',p:['use','r'],what:'The remote has no menu of its own. It shows what the camera is doing.',items:[
 I('Remote GPS status','Dots or an X: no signal. Bars: signal found.',['use','r'],{go:'on.gps',k:'satellite'}),I('Remote battery','What is left in the remote.',['use','r'],{go:'on.rbatt'}),I('Camera battery','What is left in the camera.',['use','r'],{go:'on.cbatt'}),I('Camera WiFi status','The Wi-Fi of the camera.',['use','r'],{go:'on.wifi'}),I('Mode','Follows the screen of the camera.',['use','r'],{go:'on.mode',k:'photo video'}),I('Pls connect in app','The remote waits for its first camera.',['use','r'],{go:'setup.msg',k:'pair'}),I('Reconnecting','The remote looks for the camera it knows.',['use','r'],{go:'back.search'})]}];

const tasks=[
{n:'Connect it to an X3, ONE R or ONE RS',say:'pair, bluetooth, verbinden, koppelen',steps:['Switch on the camera. Hold the Power / Switch button to switch on the remote. Its light changes between blue and green.','On the camera, swipe down and open Settings, Bluetooth Remote.','Choose Insta360 Remote. The remote shows Connected.'],c:['power-button','status-indicator'],go:'setup.msg',p:['r','x3']},
{n:'Connect it to a ONE X',say:'pair, app, bluetooth, verbinden, koppelen',steps:['Switch on the camera and the remote. The light changes between blue and green.','Connect the app to the camera with Wi-Fi.','In the app, open Settings, Shoot with Bluetooth remote, Scan Bluetooth remote. Choose Insta360 Remote and tap Next.'],c:['power-button','status-indicator'],go:'setup.msg',p:['use']},
{n:'Use it with another camera',say:'unbind, change camera, andere camera, loskoppelen',steps:['Press both buttons on the remote at the same time. It forgets the old camera.','Connect it to the new camera.'],c:['shutter-button','power-button'],p:['use','x3']},
{n:'Take a photo',say:'picture, foto maken',steps:['Press the Shutter / Enter button.'],c:['shutter-button'],p:['use']},
{n:'Start and stop a video',say:'record, film, opnemen, filmen',steps:['Press the Power / Switch button until the camera is in video mode.','Press the Shutter / Enter button. Press it again to stop.'],c:['power-button','shutter-button'],go:'rec.mode',p:['use']},
{n:'Switch the camera off with the remote',say:'power off, turn off, uitzetten',steps:['Hold the Power / Switch button. The camera and the remote both switch off.'],c:['power-button'],p:['use']},
{n:'Get a GPS signal',say:'no gps, geen signaal, location, satellite',steps:['Go outside, to an open place.','Hold or mount the remote with its top facing up.','Wait up to a minute, until bars show under GPS.'],c:['status-screen'],go:'on.gps',p:['use']},
{n:'Put speed and route in your video',say:'stats, dashboard, speed, snelheid, telemetry',steps:['Connect the remote before you film and wait for the GPS signal.','Film in video mode.','Add the Stats dashboard to the video in the app.'],go:'on.gps',p:['stats','use']},
{n:'Charge the remote',say:'battery, opladen, laden, accu',steps:['Connect the Micro-USB port to a 5 V, 2 A charger.','The light is red while it charges and green when it is full. With the remote off it takes about 2 hours.'],c:['usb-port','status-indicator'],p:['use']},
{n:'Reset the remote',say:'frozen, restart, hangs, vastgelopen, herstarten',steps:['Hold the Power / Switch button for about 9 seconds. The remote restarts.'],c:['power-button'],p:['use']},
{n:'Put it on a selfie stick',say:'mount, clip, bevestigen',steps:['Fix the clip from the box on the stick. It fits a stick of 25 mm.','Slide the remote into the clip.'],p:['use']},
{n:'Wear it on your wrist',say:'strap, wrist, polsband, bike, fiets',steps:['Put the remote in the rubber case.','Pull the strap through the slots on the back of the case and close it.','It also fits backpack straps, ski poles and bike frames.'],p:['use']}];

Guide({title:'Insta360 GPS Smart Remote',maker:'Insta360',intro:'The first Insta360 remote with GPS, for the ONE X, ONE R, ONE RS, ONE X2 and X3. Two buttons and a small screen, up to 10 meters from the camera. Tap a part to read what it does.',example:'use it with another camera',
 manual:{url:SRP.url('use'),name:'Insta360 GPS Smart Remote Tutorial',date:'web pages, read December 2026',page:SRP.url,label:SRP.label,note:'This remote has no manual of its own online. It is explained in the manuals of the cameras. The later GPS Action Remote looks different and has its own guide.'},
 sources:[{n:'Insta360 product photos and the size, at the shop Adorama',url:'https://www.adorama.com/inst1xbtc.html'}],
 dist:18,center:[0,4.4,0],floor:.3,
 views:{front:{n:'Front',az:-14,el:8,d:18.5,t:[0,4.3,0]},screen:{n:'Screen',az:-8,el:8,d:8,t:[0,6.8,0]},buttons:{n:'Buttons',az:-10,el:10,d:9,t:[0,2.9,0]},bottom:{n:'Bottom',az:18,el:-46,d:13,t:[0,3.4,0]}},
 groups:[{id:'front',n:'Front',zoom:9},{id:'bottom',n:'Bottom',zoom:6}],
 controls,tasks,menus:{title:'Status screen',intro:'The four screens Insta360 shows.',frame:'menu.html',tabs},
 unsure:['Insta360 gives no size. The length of 81.3 mm and the depth of 17.8 mm come from the shop Adorama. The width follows from Insta360’s front photo: 34.4 mm. The shop says 33 mm.','Everything on the front is measured in that photo. How deep the round hollow is, and how round the edges are, is estimated.'],
 gaps:['The back is drawn plain. Insta360 shows no picture of it.','The mount clip, the rubber case and the wrist strap are not in the 3D model, because no sizes are published.','The word Connected, which the manual mentions, is not shown as a screen, so it is not drawn.'],
 modelNote:'81.3 x 34.4 x 17.8 mm. Length and depth from the shop Adorama, width from the photo.',
 build:SR.build})})();
