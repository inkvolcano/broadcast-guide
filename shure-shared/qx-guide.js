// Guide text of the QLX-D transmitters QLXD1 (bodypack) and QLXD2 (handheld), with their views.
{
const S=TX_SET,url='https://pubs.shure.com/view/guide/QLXD/en-US.pdf',op=TB?'Open the battery door.':'Unscrew the handle.',oc=TB?['door']:['handle'],nx=n=>`Press menu until ${n} shows.`,K=(...x)=>[...oc,'menu','up','enter',...x];
const controls=[
{id:'lcd',n:'Display',g:'main',what:'Shows the group and channel, the frequency or the battery time, and the battery.',use:'Choose what it shows with the arrow buttons. Any button switches the light on.',pos:[['Key','The sound is encrypted'],['Lock','The buttons are locked']],p:[18,19,20],k:'screen LCD'},
{id:'irp',n:'Infrared window',g:'main',what:'Gets the frequency from the receiver.',use:'Press sync on the receiver, then hold the windows less than 15 cm apart.',p:[9,18],try:[['Sync','sync']],k:'pair IR koppelen'},
{id:'menu',n:'Menu button',label:'menu',g:'btn',what:'Goes to the next menu. Also cancels a change.',use:'Hold it to unlock the transmitter.',p:[18,23],try:[['Press','menu'],['Hold','hold']],k:'unlock cancel'},
{id:'enter',n:'Enter button',label:'enter',g:'btn',what:'Saves a change.',p:18,try:[['Press','enter']],k:'save'},
{id:'down',n:'Down button',label:'▼',g:'btn',what:'Lowers a value, or changes the home screen.',p:18,try:[['Press','down']]},
{id:'up',n:'Up button',label:'▲',g:'btn',what:'Raises a value, or changes the home screen.',p:18,try:[['Press','up']]},
{id:'sw',n:'Power switch',label:TB?'off  on':'on',g:TB?'top':'main',what:'Switches the transmitter on or off.',use:'It does not work while the transmitter is locked.',p:[18,39],try:[['Switch','power']],go:'lock',k:'aan uit'},
...(TB?[
{id:'jack',n:'Audio input',g:'top',what:'Connect the microphone or instrument here.',spec:[['Connector','TA4M (4-pin mini): 1 ground, 2 bias voltage, 3 sound, 4 ground'],['Most it can take','8.5 dBV'],['Impedance','1 MΩ']],p:[19,48,49,51],k:'lavalier headset guitar microfoon'},
{id:'led',n:'Power light',g:'top',what:'Shows the state of the transmitter.',pos:[['Green','On'],['Red','Low battery']],p:18,k:'LED'},
{id:'sma',n:'Antenna connector',g:'top',what:'The antenna screws on here.',spec:[['Connector','SMA, 50 Ω']],p:49},
{id:'ant',n:'Antenna',g:'top',what:'Sends the radio signal.',use:'Tighten it by hand. Do not use tools.',spec:[['Power','1 or 10 mW'],['Range','100 m, depends on the place']],p:[8,46,49],go:'pow',k:'range bereik'},
{id:'door',n:'Battery door',g:'bat',what:'Covers the buttons and the battery.',use:'Press the tabs on both sides to open it.',p:[9,23]},
{id:'bay',n:'Battery compartment',g:'bat',what:'Holds two AA batteries or a Shure SB900-series battery.',p:[19,23]},
{id:'batt',n:'Battery',g:'bat',what:'A Shure rechargeable battery. Two AA batteries also fit.',use:'With a Shure battery, take out the AA adapter first.',spec:[['Lasts, 470 to 865 MHz','SB900C more than 11 hours, alkaline 8 hours']],p:[24,47],go:'aa',k:'batterij accu'},
{id:'aa',n:'AA adapter',g:'bat',what:'Holds two AA batteries in place. Take it out for a Shure battery.',p:[19,24]},
{id:'clip',n:'Belt clip',g:'back',what:'Clip the transmitter to a belt or a guitar strap.',use:'Push the belt all the way into the clip.',spec:[['Size','86 x 65 x 23 mm'],['Weight','138 g without batteries']],p:[11,48],k:'riem'}]:[
{id:'cart',n:'Microphone head',g:'main',what:'The microphone itself. You can swap it for other Shure heads. The model shows the SM58.',p:[5,6,19],k:'capsule cartridge SM58 KSM9 Beta'},
{id:'handle',n:'Handle',g:'bat',what:'Take it off to reach the buttons and the battery. The antenna is built into the bottom.',spec:[['Size','269 mm long, 51 mm thick'],['Weight','307 g without batteries'],['Power','1 or 10 mW']],p:[9,19,49,50],go:'pow',k:'greep grip antenna'},
{id:'batt',n:'Battery',g:'bat',what:'Two AA batteries, or a Shure SB900-series battery.',spec:[['Lasts, 470 to 865 MHz','SB900C more than 11 hours, alkaline 8 hours']],p:[23,24,47],go:'aa',k:'batterij accu'},
{id:'aa',n:'AA adapter',g:'bat',what:'Holds two AA batteries in place. For a Shure battery, stow it in the door.',p:[19,24]},
{id:'door',n:'Battery door',g:'bat',what:'Closes over the battery.',p:[18,23]}])];
const it=id=>({n:S[id].n,p:[].concat(S[id].p)[0],go:id,what:S[id].what+' '+S[id].use,opts:S[id].o?.join(', ')});
const V=TB?{dist:22,center:[0,1,0],floor:-4.7,views:{front:{n:'Front',az:-24,el:14,d:19,t:[0,.9,0]},face:{n:'Straight on',az:0,el:4,d:12,t:[0,0,.6]},keys:{n:'Display and buttons',az:0,el:8,d:7,t:[0,1.2,.6]},top:{n:'Top',az:0,el:62,d:7.4,t:[0,2.6,0]},back:{n:'Back',az:156,el:12,d:13.5,t:[0,-.2,0]}},groups:[{id:'main',n:'Front'},{id:'btn',n:'Buttons'},{id:'top',n:'Top'},{id:'bat',n:'Battery'},{id:'back',n:'Back'}]}
:{dist:21,center:[0,0,0],floor:-6.1,extras:[{id:'grip',n:'Handle on',on:true}],views:{front:{n:'Front',az:-24,el:8,d:15},disp:{n:'Display',az:0,el:3,d:6,t:[0,.9,.8]},keys:{n:'Buttons',az:0,el:3,d:6,t:[0,-.4,.7]},batt:{n:'Under the handle',az:-14,el:4,d:12,t:[.8,-2,0]},back:{n:'Back',az:160,el:6,d:15}},groups:[{id:'main',n:'Front'},{id:'btn',n:'Buttons (under the handle)'},{id:'bat',n:'Handle and battery'}]};
Guide({title:`QLX-D ${TM}`,maker:'Shure',intro:`${TB?'Bodypack':'Handheld'} transmitter, from Shure’s QLX-D range of digital wireless microphones. Turn the model, tap a control and try it out.`,example:'lock, power, battery',
 manual:{name:'QLX-D guide (PDF)',url,date:'version 8.2, 2025-H'},
 sources:[{n:`Shure product page of the ${TM}: photo of the front, used for shape, colours and positions`,url:'https://www.shure.com/en-US/products/wireless-systems/qlx-d_digital_wireless/'+(TB?'qlxd1':'qlxd2_sm58')}],
 ...V,start:{n:'Tap any control',what:`Drag to turn the transmitter. Tap a part to read what it does. The buttons also work: the display reacts.${TH?' Tap a button in the list and the handle comes off.':' The door is open, so you can see the buttons.'}`},controls,build,
 tasks:[
 {n:'Sync with a receiver',say:'pair, koppelen, IR sync, verbinden, connect, frequency, frequentie',steps:['Scan for a free channel on the receiver.','Switch the transmitter on.','Press sync on the receiver.','Hold the infrared windows less than 15 cm apart until the receiver shows good.'],c:['irp','sw'],p:[9,29]},
 {n:'Set the group and channel by hand',say:'channel, kanaal, groep, instellen',steps:[op,nx('group'),'Choose it with the arrows and press enter.','Press menu, choose the channel and press enter.','Set the receiver to the same.'],c:K(),go:'group',p:[21,30]},
 {n:'Set the frequency by hand',say:'tune, MHz, frequentie instellen',steps:[op,nx('MHz'),'Change it with the arrows and press enter.','Set the receiver to the same.'],c:K(),go:'freq',p:31},
 {n:'Set the transmit power',say:'RF power, zendvermogen, range, bereik, mW, dropouts',steps:[op,nx('rf power'),'Choose Lo (1 mW) or Hi (10 mW) and press enter.'],c:K(),go:'pow',p:32},
 {n:'Match the level of two transmitters',say:'offset, volume verschil, louder, softer, gain',steps:[op,nx('mic offset'),'On the softest transmitter, raise the value until both sound the same.'],c:K(),go:'offs',p:32},
 {n:'Lock the transmitter',say:'vergrendelen, slot, lock',steps:[op,nx('the lock'),'Choose On and press enter.'],c:K('sw'),go:'lock',p:23},
 {n:'Unlock the transmitter',say:'ontgrendelen, unlock, blocked, does not switch off, gaat niet uit, slot',steps:[op,'Hold menu until OFF and the open lock show.','Press enter.'],c:[...oc,'menu','enter','sw'],p:23},
 {n:'Use AA batteries',say:'alkaline, NiMH, lithium, penlite, batterij',steps:[op,TB?'Put in the AA adapter and the batteries.':'Open the battery door. Put in the AA adapter and the batteries.',nx('the battery and AL, nH or Li'),'Choose the type and press enter.'],c:[...oc,'aa','batt','menu'],go:'aa',p:[23,24]},
 {n:'Check the battery',say:'battery left, runtime, accu, batterij, hours',steps:['The home screen shows the battery.','With a Shure battery, press an arrow until the hours and minutes show.'],c:['lcd',...oc,'up'],p:[19,20]},
 {n:'Stop distortion',say:'too loud, distortion, vervorming, clip, TxOL, overload, te hard',steps:['Does the receiver show TxOL? Turn the microphone or instrument down.','Set mic offset to 0 dB.','Otherwise lower the gain on the receiver.'],c:K(TB?'jack':'cart'),go:'offs',p:[14,27,32]},
 {n:'Encrypt the sound',say:'encryption, versleutelen, afluisteren, key',steps:['Switch encryption on in the receiver.','Sync the transmitter again. A key shows on the display.'],c:['irp','lcd'],p:[27,28]}],
 menus:{title:'Working menus',intro:'A copy of the display and buttons you can operate. Press menu for the menus, or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs:[{n:'Menus',p:20,items:Object.keys(S).map(it)}]},
 modelNote:'The 3D model follows the size in the guide, its drawing, and Shure’s product photo.',
 unsure:[TB?'Shure’s photo shows only the front with the door closed. The drawing on p. 18 shows the open door and the top. The colours inside, the back and the clip are those of the ULXD1, which has the same shape in the drawings.':'Shure has no photo without the handle, so the buttons, battery space and thread follow the drawing in the guide (p. 18). The size of the parts inside is that of the ULXD2.','The back is not visible in the photos.',...(TB?[]:['The photo is slightly different in length from the size in the guide.','The guide shows a power light only on the bodypack, so there is none here.'])],
 gaps:['All screens follow the pictures in the guide. The second choices (On, Hi, nH and Li) are drawn with the same figures.','780.200 MHz and 8:30 hours are examples from the guide. The group and channel are those in Shure’s photo.','How many groups and channels there are depends on your model, so the practice panel lets you choose any number.','Shure’s logo is left off on purpose.']});
}
