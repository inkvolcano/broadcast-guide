// Parts, tasks and texts that all AJA openGear guides share. P holds the pages of the card's own manual.
// OGG({id, title, name, manual:{url,date}, P:{...}, controls, tasks, ...rest of Guide})
const OGG=o=>{const P=o.P,id=o.id,has=x=>P[x]!=null,only=o.only||{};
const common=[
 {id:'eject',n:'White tab',g:'crd',what:'Pushes the card into the frame and helps to take it out. Pushing has two stages, each with a click.',use:'When the tab stands straight up, the card is fully in. When it leans forward, push again.',p:P.insert},
 {id:'rearm',n:'Rear module',g:'crd',what:o.rearText||'The board with the connectors. It is screwed to the back of the frame, and the card plugs into it from the front.',spec:[['Slots',o.slots||'Takes 2 slots of the frame'],['Fixing','1 screw at the top; the lower edge stands in the groove of the frame']],use:'Fit the rear module first, then the card.',warn:'Keep every open slot at the back covered with a rear module or a blank plate, for the cooling.',...(o.badrear?{try:[['Wrong rear module',o.badrear],['The right one',o.goodrear]]}:{}),p:P.rear},
 {id:'usb',n:'USB connector',g:'crd',what:o.usbText||'A small USB connector on the front edge of the card. The manual does not say what it is for.',p:P.photo},
 {id:'reset',n:'RESET button',label:'RESET',g:'crd',what:'A small button on the card. The manual does not explain it.',use:'To start the card again, the manual uses the Reboot button in DashBoard.',try:[['Reboot in DashBoard','reboot']],p:P.reboot}];
const ct=[...o.controls,...common.filter(c=>!(only.skip||[]).includes(c.id))];
const tasks=[...o.tasks,
 {n:'Put the card in the frame',say:'install, installeren, kaart plaatsen, insert card, rear module, slot, frame, inbouwen',steps:o.installSteps||['Screw the rear module to the back of the frame.','Open the frame door and slide the card into '+(o.slotText||'the right, even numbered slot of the pair')+'.','Press until you feel two clicks and the white tab stands straight up.'],c:['eject','rearm'],p:[].concat(P.rear,P.insert)},
 ...(has('ident')?[{n:'Find this card in a full frame',say:'identify, which card, welke kaart, blink, knipperen, zoeken',steps:['Open the Setup tab.','Tick Identify Card. A light on the front of the card blinks.'],c:['eject'],go:'ct/set/id',p:P.ident}]:[]),
 {n:'Update the software',say:'firmware, update, bijwerken, upgrade, bin file',steps:['Download the new software from AJA and unzip it.','Click Upload in DashBoard, choose Browse and open the .bin file.','Click Finish, and OK when it says Complete.','Check the version on the Card tab.'],c:[],go:o.verGo||'st/card/8',p:P.upload},
 {n:'Restart a card that no longer responds',say:'reboot, herstart, hangs, vastgelopen, frozen, not responding, reageert niet',steps:['Click Reboot in DashBoard and answer Yes.',o.bootText||'The picture stops for a few seconds. The settings stay.'],c:['reset'],p:P.reboot},
 ...(has('factory')?[{n:'Go back to the factory settings',say:'factory reset, fabrieksinstellingen, restore, default, standaard',steps:['Open the Setup tab.','Click Restore and answer Yes.'],c:[],go:'ct/set/restore',p:P.factory}]:[])];
Guide({maker:'AJA Video Systems',dist:15.5,center:[1.15,0,0],floor:-(76.2*.04/2)-.06,
 groups:[{id:'vid',n:'Connectors on the rear module'},{id:'lgt',n:'Lights'},...(o.dipGroup?[{id:'sw',n:'Switches on the card'}]:[]),{id:'crd',n:'Card and frame'}],
 views:{front:{n:'Card',az:-22,el:14,d:15.5},face:{n:'Card, straight on',az:0,el:0,d:14.5},edge:{n:'Front edge',az:-38,el:10,d:7.5,t:[-5.6,0,0]},rear:{n:'Rear module',az:90,el:0,d:7.5,t:[8,0,-.3]},rside:{n:'Rear module, at an angle',az:56,el:14,d:8,t:[7.9,0,-.2]}},
 start:{n:'Tap a connector, a light or a part of the card',what:'Drag to turn the model. The rear module is drawn a little apart from the card. Below it is a working copy of the DashBoard window for this card.'},
 ...o,controls:ct,tasks,
 manual:{name:o.name+' manual (PDF)',note:'Page links open the PDF on AJA’s site. AJA may first send you on to its download server; if the PDF then opens at the start, go to the page number shown.',...o.manual},
 modelNote:o.modelNote,
 unsure:[...(o.unsure||[]),'No manual gives the size of the card in millimetres. The model is scaled from the connectors and the 0.6 inch slot distance of the frame, so its sizes are close, not exact.','The heights of the parts on the board are judged from photos.']})};
