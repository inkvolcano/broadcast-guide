// Cobalt 9902-2UDX: texts per part, tasks and views. The card is in ../cobalt-shared/card-9902.js, the rear modules in rears-9902.js, the DashBoard copy in menus.js.
{
const NEW='https://cobaltdigital.com/wp-content/uploads/2024/12/9902-2UDX-OM_V1.3b.pdf',nr=(n,p)=>({t:'Newer manual V1.3b',n:'page '+p,s:'V1.3b, p. '+p,u:NEW+'#page='+p});
const SDI=[['Signals','3G, HD and SD SDI'],['Load','75 Ω. Unused inputs need no terminator']];
const RLY={
 c:{rly:['Sends a copy of SDI OUT 1. When the card loses power, the signal on SDI IN B goes straight through to this connector.']},
 f:{rly:['A processed SDI output that is protected by a relay. The module names it RLY BYP A/B OUT.']},
 k:{o1:['When the card loses power, a relay connects SDI IN D straight to this output.']},
 n:{o1b:['The second copy of output 1, protected by a relay bypass.']},
 p:{o2b:['When the card loses power, a relay connects SDI IN B straight to this output.'],o3b:['When the card loses power, a relay connects SDI IN D straight to this output.']}};
// text for one connector; mk = rear module, id without the ending of the second card
const con=(mk,id,label)=>{const L=x=>'ABCD'[x],R=RLY[mk]?.[id],pg=CB9902R[mk].p;let m;
 if(m=/^in([a-d])$/.exec(id)){const X=m[1].toUpperCase(),i='abcd'.indexOf(m[1]);return{n:'SDI input '+X,g:'vin',what:`Video input ${X}. Choose on the Input Video tab which path uses it.`,spec:SDI,p:[pg,28,49],go:'in/src1',try:[[`Use ${X} for path 1`,`set:0:src1:SDI ${X}|tab:in`],[`HD signal on ${X}`,`sig:${m[1]}:ia|tab:in`],['Take the signal away',`sig:${m[1]}:none|tab:in`]]}}
 if(id=='indc')return{n:'SDI or CVBS input',g:'vin',what:'Takes SDI or composite video. You choose which.',p:[pg],go:'in/src1'};
 if(id=='cvi')return{n:'CVBS input',g:'vin',what:'Input for one SD composite video signal.',spec:[['Load','75 Ω']],p:[pg,23],go:'in/src1',try:[['Connect 525i composite','sig:v:525|tab:in'],['Use it for path 1','set:0:src1:CVBS|tab:in']]};
 if(id=='cvo')return{n:'CVBS output',g:'vout',what:'SD composite video out. Choose on the Output Video tab whether it shows path 1 or path 2.',spec:[['Impedance','75 Ω']],p:[pg,24,50],go:'out/cv',try:[['Show path 2','set:0:cv:Path 2 Program|tab:out'],['Test bars on','set:0:ctp:Enable|tab:out']]};
 if(id=='rly')return{n:'Relay protected output',g:'vout',what:R[0],p:[pg],go:'out/o1'};
 if(m=/^o(\d)(b?)$/.exec(id)){const n=m[1],pair=CB9902R[mk].c.some(c=>c[0]=='o'+n+(m[2]?'':'b'));return{n:`SDI output ${n}${m[2]?'B':pair?'A':''}`,g:'vout',what:(R?R[0]+' ':'')+(m[2]?`Second copy of SDI output ${n}.`:`SDI output ${n}. It can send path 1, path 2, or an unchanged copy of an input.`),spec:[['Signals','3G, HD and SD SDI'],['Level','800 mV ±10%'],['Impedance','75 Ω']],p:[pg,23,50],go:'out/o'+n,try:[['Path 1',`set:0:o${n}:Path 1 Program|tab:out`],['Path 2',`set:0:o${n}:Path 2 Program|tab:out`],['Copy of input A',`set:0:o${n}:SDI Input A Reclock|tab:out`]]}}
 if(m=/^ai(\d)$/.exec(id))return{n:'AES input '+m[1],g:'aud',what:`Digital audio input, channels ${2*m[1]-1} and ${2*m[1]}.`,spec:[['Kind','AES-3id, unbalanced'],['Load','75 Ω']],p:[pg,23,58],go:'ias/aes'};
 if(m=/^ao(\d)$/.exec(id))return{n:'AES output '+m[1],g:'aud',what:`Digital audio output, channels ${2*m[1]-1} and ${2*m[1]}.`,spec:[['Kind','AES-3id, unbalanced'],['Impedance','75 Ω']],p:[pg,24,72],go:'oar/ao'};
 if(m=/^aai(\d)$/.exec(id))return{n:'Analog audio input '+m[1],g:'aud',what:'Balanced analog audio in, with a plug that has three screw terminals.',spec:[['Terminals','+, − and G (ground)'],['Level','0 dBFS = +24 dBu']],use:'Wire the plug first, with the screws up. The connectors on the module do not all face the same way.',p:[pg,23,37,38],go:'ias/ana'};
 if(m=/^aao(\d)$/.exec(id))return{n:'Analog audio output '+m[1],g:'aud',what:'Balanced analog audio out, with a plug that has three screw terminals.',spec:[['Terminals','+, − and G (ground)'],['Level','0 dBFS = +24 dBu']],use:'Wire the plug first, with the screws up. The connectors on the module do not all face the same way.',p:[pg,24,37,38],go:'oar/an'};
 const GI=[['Low','below 1.5 V'],['High','above 2.3 V'],['Most','9 V']],GO=[['Most','120 mA, 30 V, 120 mW']];
 if(id=='gpi')return{n:'GPI inputs 1 and 2',g:'ctl',what:'Two contacts to control the card from outside, for example to load a preset.',spec:GI,p:[pg,38,100],go:'ev/'};
 if(id=='gpi1')return{n:'GPI input 1',g:'ctl',what:'Contact input on a coaxial connector. It also takes a 6 Hz reference.',spec:GI,p:[pg,38,100],go:'ev/'};
 if(id=='gpo')return{n:'GPO outputs 1 and 2',g:'ctl',what:'Two contacts that the card opens and closes, for example as an alarm.',spec:GO,warn:'Stay below the limits. For 5 V, the manual advises a pull-up resistor above 500 Ω.',p:[pg,38,99],go:'gpo/'};
 if(id=='gpo1')return{n:'GPO output 1',g:'ctl',what:'Contact output on a coaxial connector, with its own return.',spec:GO,p:[pg,38,99],go:'gpo/'};
 if(id=='gpio')return{n:'COMM/GPIO connector',g:'ctl',what:'Serial port and contacts together on one RJ-45. It is not a network port.',pos:[['Pins 1 and 2','GPI 1 and GPI 2'],['Pin 3','return of the GPOs'],['Pins 4 and 5','GPO 1 and GPO 2'],['Pin 6','serial out'],['Pin 7','serial in'],['Pin 8','ground, also for the GPIs']],p:[pg,38,96],go:'com/'};
 if(id=='eth')return{n:'Ethernet connector',g:'ctl',what:"The card's own network port. Ancillary data over IP and Syslog can use it.",spec:[['Speed','100/1000BASE-T']],p:[pg,94,105,110],go:'anc/ap'};
 return null};
const rearCtl=mk=>{const r=CB9902R[mk],out=[],add=(raw,label)=>{const id=raw.replace(/_2$/,''),c=con(mk,id,label);if(!c){console.warn('no text',mk,raw);return}if(raw!=id){c.n+=', second card';c.use='The left half of this module belongs to a second 9902-2UDX.';delete c.try}out.push({id:raw,k:'r',...c,...(label&&label.length>1?{label}:{})})};
 r.c.forEach(c=>add(c[0],c[3]));(r.ph||[]).forEach(h=>h.ids.forEach(i=>add(i)));(r.rj||[]).forEach(j=>add(j[0]));return out.sort((a,b)=>a.n.localeCompare(b.n,'en',{numeric:true}))};
const card=[
 {id:'disp',n:'Display',g:'lgt',what:'Four letters. It shows BOOT while the card starts, and then the name of the card.',p:112,go:'adm/',try:[['Restart the card','reboot']]},
 {id:'com',n:'COM light',label:'COM',g:'lgt',what:'Flashes blue when the card gets a command over the network, from DashBoard or a Cobalt panel.',p:112,try:[['Change a setting','set:0:o1:Path 2 Program|tab:out']]},
 {id:'ref',n:'REF light',label:'REF',g:'lgt',what:'Blue when the card receives the reference that you chose for the frame sync.',p:[112,54],go:'fs/lm',try:[['Reference present','sig:ref:1'],['No reference','sig:ref:none']]},
 {id:'err',n:'ERR light',label:'ERR',g:'lgt',what:'Has no function yet. The manual calls it reserved.',p:112},
 {id:'lia',n:'Input A lights',label:'A IN',g:'lgt',what:'Blue when there is a signal on SDI input A.',est:'The card on the photo has a row of four lights per input (LOCK, 3G, HD, SD). The manual only describes one light per input, so only LOCK works here.',p:[112,116],go:'in/',try:[['Signal on A','sig:a:ia'],['No signal on A','sig:a:none']]},
 {id:'lib',n:'Input B lights',label:'B IN',g:'lgt',what:'Blue when there is a signal on SDI input B.',est:'The manual only describes one light per input, so only LOCK works here.',p:[112,116],go:'in/',try:[['Signal on B','sig:b:7a'],['No signal on B','sig:b:none']]},
 {id:'eject',n:'Ejector tab',g:'brd',what:'Pull the card out with this. Press it down to free the card from the rear module, then slide the card out evenly.',use:'Put the card in with this tab at the bottom.',p:28},
 {id:'rearm',n:'Rear module',g:'brd',what:'The part at the back of the frame that holds all the connectors. Choose one of the twelve types at the top of this page.',use:'Hook the tab into the frame, hold the top flat against the frame and tighten the screw lightly.',warn:'Install the rear module before you put the card in. Doing it with the card in place can damage both.',p:[27,29,30]},
 {id:'sd',n:'SD card slot',g:'brd',what:'Holds a card with recovery files. With it you can bring back a card that no longer answers.',est:'The photo of the card shows this slot on the front side. The manual says it is underneath.',warn:'Cards made before December 2015 with the Text to Speech option may not have the recovery files.',p:[117,118],go:'adm/'},
 {id:'usb',n:'USB socket',g:'brd',what:'The manual shows this socket on its photo, but does not say what it is for.',p:1},
 {id:'btn',n:'Button S1',g:'brd',what:'The manual shows this button on its photo, but does not explain it.',est:'It may be the MMC BOOT button for recovery. The drawing in the manual shows that button in another place.',p:[1,119]},
 {id:'hdr',n:'Pin header',g:'brd',what:'The manual shows these pins on its photo, but does not say what they are for.',p:1}];
const F=Object.keys(CB9902R),per=Object.fromEntries(F.map(k=>[k,rearCtl(k)])),all=[];
for(const k of F)for(const c of per[k]){const q=all.find(x=>x.id==c.id);q?q.m.push(k):all.push({...c,m:[k]})}
const flat=r=>r.flatMap(x=>Array.isArray(x)?flat(x):x&&(x.n&&(x.what||x.k))?[x]:[]),opts=r=>Array.isArray(r.o)?(r.o.length>9?r.o.slice(0,8).join(', ')+' and more':r.o.join(', ')):r.tg?r.tg.join(', '):r.max!=null?`${r.min} to ${r.max}${r.u?' '+r.u:''}`:undefined;
const tabs=CB9902.pages.map(pg=>({n:pg.n,p:pg.p,items:(pg.sub||[pg]).flatMap(sb=>flat(sb.rows).filter(r=>r.what).map(r=>({n:(pg.sub?sb.n+': ':'')+r.n,what:r.what,opts:opts(r),p:r.p||pg.p,go:pg.id+'/'+(r.k||r.n)})))})).filter(t=>t.items.length);
tabs.push({n:'New in firmware 2.101',p:[],items:[
 ['Output marks (ST 352)','Output Video tab, per path. Regenerate marks the output as what it really is. Pass-Through keeps the marks of the input. You can also mark the output as SDR, HLG or PQ, and as BT.709 or BT.2020.',50],
 ['CVBS gain and Cb calibration','Small corrections for the composite output. Best left at the factory value.',51],
 ['Noise Reduction and Detail Enhancement','Two controls on the Scaler tab for a source that does not suit the new format.',52],
 ['Scaler follow AFD','The scaler picks the picture shape from the AFD code. The same control is on the AFD tab.',54],
 ['Downscale Filtering','How sharp the picture is after making it smaller. 0.50 to 1.50, normally 1.00.',55],
 ['SRC on or off','Turn off the sample rate converter of an audio pair. It turns off by itself when a pair carries Dolby.',59],
 ['Warning about large delay changes','Changing the audio delay by more than 500 ms can cause a loud burst of noise. Lower the output gain first.',62],
 ['Gray and thickness for reticules','More overlay colors, and the line thickness in pixels.',83],
 ['Wings Width Mode','Manual, or Follow Scaler, which keeps the wings as wide as the bars from the scaler. Path 2 only has Manual.',85],
 ['Update and rename presets','You can now also update or rename a preset, delete all of them, and choose what happens to old presets when you upload a file.',100],
 ['Card DashBoard Name','Give the card its own name in DashBoard, or add text to its product name.',106],
 ['Networking tab','A sub-tab for the network port of the card itself. The manual says that control over this port is not complete yet.',108]].map(([n,what,p])=>({n,what,ref:nr(n,p)}))});
const T=(n,say,p,c,go,...steps)=>({n,say,p,c,go,steps});
Guide({title:'Cobalt 9902-2UDX',maker:'Cobalt Digital',
intro:'An openGear card with two video paths. Each path converts SD, HD and 3G up, down or across, locks the picture to your reference and handles the sound. Choose your rear module, tap a part, and try the DashBoard window.',
manual:{url:'https://www.markertek.com/Attachments/Manuals/Cobalt/9902-2UDX-Manual.pdf',name:'9902-2UDX product manual V1.1, for firmware 2.010',date:'23 February 2018',note:'Page links open the copy of this manual on the site of the dealer Markertek. Page numbers are those of the PDF.'},
sources:[{n:'9902-2UDX product manual V1.3b, for firmware 2.101 (Cobalt Digital). Used for the list "New in firmware 2.101"',u:NEW}],
models:F.map(k=>({id:k,n:'Rear '+CB9902R[k].n,over:{controls:[...per[k],...card]}})),
dist:15.5,center:[1.15,0,0],floor:-1.6,
views:{front:{n:'Card',az:-22,el:14,d:15.5},face:{n:'Straight on',az:0,el:0,d:20},edge:{n:'Lights and display',az:-30,el:14,d:7.5,t:[-4.6,0,0]},rear:{n:'Rear module',az:90,el:0,d:7.5,t:[8,0,-.3]},rside:{n:'Rear at an angle',az:56,el:14,d:8,t:[7.9,0,-.2]}},
groups:[{id:'lgt',n:'Lights and display'},{id:'vin',n:'Video inputs'},{id:'vout',n:'Video outputs'},{id:'aud',n:'Audio'},{id:'ctl',n:'Control and network'},{id:'brd',n:'Card and rear module'}],
controls:[...all,...card],
menus:{title:'Working copy of DashBoard',intro:'You set this card in DashBoard, a free program. Change a setting or connect another signal, and see what goes out. The window follows the pictures in the manual for firmware 2.010.',frame:'menu.html',tabs},
tasks:[
 T('Turn an SD signal into HD','upconvert, sd naar hd, opschalen, scale, format omzetten',[49,51,52],['ina','o1'],'sc/fmt/1','On the Input Video tab, choose the input for the path.','On the Scaler tab, set Scaler to Enabled.','Choose the new format at Output Format.','Choose Pillar Box if a 4:3 picture must keep its shape.'),
 T('Lock the picture to the house reference','genlock, sync, framesync, reference, black burst, synchroniseren',[28,54,55],['ref'],'fs/lm/1','Connect the reference to REF 1 or REF 2 on the frame. The card has no reference input of its own.','On the Framesync tab, choose Framesync Enabled.','Choose Reference 1 or Reference 2 at Lock Mode.','The REF light on the card is blue when the reference comes in.'),
 T('Change the audio volume','gain, volume, sound, audio level, louder, softer, quieter, geluid, geluid harder zachter, lower gain, level',[58,59,69],['ina'],'iar/ib/1','Open Input Audio Routing/Controls to change a channel for the whole path, or Output Audio Routing/Controls for one output.','Move the gain slider of the channel. The range is −80 to +20 dB.','Leave Dolby channels at 0. Any other gain damages Dolby data.'),
 T('Delay the sound to match the picture','lip sync, audio delay, geluid vertragen, a/v sync, lipsync',[58,60],['ina'],'iar/ab/1','Open Input Audio Routing/Controls, then Audio Delay.','Set Bulk Delay. The range is −33 to +3000 ms.'),
 T('Switch to a backup input by itself','failover, backup, los, signal lost, reserve ingang, noodsignaal',49,['ina','inb'],'in/src1','On the Input Video tab, open the list of Path 1 Input Source.','Choose Failover A to B or another pair.'),
 T('Send the same signal to another output','copy, reclock, crosspoint, distribution, kopie, uitgang kiezen',50,['o1','o2'],'out/o1','On the Output Video tab, find the output.','Choose Path 1, Path 2 or a Reclock copy of an input.'),
 T('Correct color and brightness','proc amp, video gain, black level, hue, saturation, kleur, helderheid',[66,67],['o1'],'vp/lg/1','On the Video Proc tab, set Video Proc to Enabled.','Change Luma Gain, Luma Lift, Color Gain or Color Phase.'),
 T('Save and load your settings','preset, opslaan, laden, memory, bewaren, factory default, fabrieksinstelling',[98,99],['disp'],'pre/pname','On the Presets tab, click Protected so that it changes to Protect.','Type a name and press Save.','Load it later from the list.'),
 T('Install the card','insert, remove, slot, plaatsen, verwijderen, uitnemen',[27,28,29],['eject','rearm'],'','Install the rear module first.','Hold the card by its edges with the ejector tab at the bottom, and slide it in until it sits fully in the rear module.','To take it out, press the ejector tab down and draw the card out evenly.'),
 T('Recover a card that no longer answers','recovery, sd card, unresponsive, kapot, reset, hangt, herstellen, mmc boot',[117,118,119],['sd','com'],'adm/','Check that the SD card is in its slot. Turn the power off.','Hold the MMC BOOT button, turn the power on and let go after 3 seconds.','Wait about a minute and a half, until the COM light goes off, on and off again.','Turn the power off and on. The card now shows as UNLICENSED.','On the Admin tab, click Restore from SD Card.')],
gaps:['The manual pictures only a part of some lists, such as the output formats, bit rates and event actions. The copy shows what is pictured.','Text to Speech and SCTE 104 have their own manuals, which are not part of this one. Their tabs are left out.','The USB socket, the pin headers and button S1 are not explained.','The photo of the card and the drawings differ: the photo shows other input lights and another place for the SD slot. The model follows the photo.','Temperatures, addresses and versions of the card are left empty, because they differ per card.'],
unsure:['The drawings of the rear modules are not to scale. Their width was fitted to one slot.','The small connectors are drawn as HD-BNC. You can also order them as DIN 1.0/2.3.','The color of the screw terminal sockets is not documented.','The size of the card follows the openGear standard. The heights of the parts are estimated from the photo.','Which parts of the board are which chip is not documented, so the chips have no explanation.'],
build(k,m){OGCard(k,{card:OGC['9902'],rear:CBREAR(CB9902R[m||'as']),pcb:'#16423a',s:.04})}});
}
