// Shure P3RA bodypack (PSM300): texts and settings for psm-pack.js. Guide of 16 pages, version 2.4, PDF page = printed page.
{for(const k in PK_SET)delete PK_SET[k];const BO=['OFF','+2 dB','+4 dB','+6 dB'];
Object.assign(PK_SET,{
 root:{n:'MAIN MENU',p:7,what:'The menus of the bodypack.',it:['radio','audio','util']},
 radio:{n:'RADIO',p:8,what:'Group and channel. They must be the same as on the transmitter.',f:[{l:'GROUP',v:'01',t:1},{l:'CHANNEL',v:'05',t:1}]},
 audio:{n:'AUDIO',p:[7,8,9],what:'How you hear the mix.',f:[{l:'MODE',o:['STEREO','MIXMODE'],d:['Channel 1 in the left ear, channel 2 in the right ear.','Both channels in both ears. The arrows set the balance between them.']},{l:'VLIMIT',o:['OFF',...[3,6,9,12,15,18,21].map(v=>`-${v} dB`)]},{l:'BAL ST',v:'',t:1}],it:['eq']},
 eq:{n:'EQ',p:7,what:'More bass or treble.',f:[{l:'LOW BOOST',o:BO},{l:'HIGH BOOST',o:BO}]},
 util:{n:'UTILITIES',p:8,what:'Display, lock and battery.',f:[{l:'CONTRAST',o:['LOW','HIGH'],v:'HIGH'},{l:'LOCK PANEL',o:['OFF','ON'],d:['The buttons work.','All controls except the volume knob are locked.']},{l:'AUTO OFF',o:['5 min','30 min','60 min']}],it:['batt','rest']},
 batt:{n:'BATTERY',p:8,what:'Details of a Shure rechargeable battery.',info:['Hrs:Min left','Temperature','Status','Cycle count','Health','Voltage']},
 rest:{n:'RESTORE',p:8,what:'Brings back all factory settings.'}});
PK_TASKS.splice(0,99,
 {n:'Find a free channel and sync',p:7,s:[['Press scan.',S=>S.scan==1],['Press sync on the transmitter (button below the display).',S=>!!S.ev.sync]]},
 {n:'Switch to MixMode and change the mix',p:9,s:[['Press enter and choose AUDIO.',S=>S.id=='audio'],['Set MODE to MIXMODE and press enter.',S=>S.vals.audio0=='MIXMODE'&&!S.ed&&!!S.ev['save:audio0']],['Go back with exit and press an arrow on the home screen.',S=>!S.path.length&&!!S.ev.bal]]},
 {n:'Limit the volume to -12 dB',p:7,s:[['Press enter and choose AUDIO.',S=>S.id=='audio'],['Go to VLIMIT and press enter.',S=>S.id=='audio'&&S.cur==1&&!!S.ed],['Choose -12 dB and press enter.',S=>S.vals.audio1=='-12 dB'&&!S.ed]]},
 {n:'Give the bass 4 dB more',p:7,s:[['Choose AUDIO, then EQ.',S=>S.id=='eq'],['Set LOW BOOST to +4 dB and press enter.',S=>S.vals.eq0=='+4 dB'&&!S.ed&&!!S.ev['save:eq0']]]},
 {n:'Lock the bodypack and unlock it again',p:8,s:[['Press enter and choose UTILITIES.',S=>S.id=='util'],['Set LOCK PANEL to ON and press enter.',S=>S.vals.util1=='ON'&&!S.ed],['Press exit, choose OFF and press enter.',S=>S.vals.util1=='OFF'&&!!S.ev.unlock]]});
}
function P3RA_GUIDE(){
const ar=(id,t)=>({id,n:t+' button',g:'front',what:'Goes through the menus and changes settings.',use:'On the home screen the arrows change the balance, or the mix in MixMode.',p:[6,10],try:[['Press',id]],go:'audio:0',k:'arrow balance balans'});
const controls=[
{id:'lcd',n:'Display',g:'front',what:'Shows the group and channel, the sound level A, the signal strength RF, the battery and the mode.',use:'The guide does not explain the signs. This is how we read them from Shure’s photo.',p:6,k:'screen LCD'},
ar('down','Down'),ar('up','Up'),
{id:'vol',n:'Volume knob and power switch',g:'top',what:'Turn it to switch the bodypack on or off and to change the volume.',warn:'Listen as softly as you can. Loud sound can damage your ears for good.',p:[4,5,6],try:[['Switch','power']],go:'audio:1',k:'volume on off aan uit'},
{id:'hp',n:'Earphone socket',g:'top',what:'Connect your earphones here.',use:'Without earphones the bodypack goes to power-save mode after 5 minutes. The battery light then fades on and off.',spec:[['Connector','3.5 mm jack'],['Lowest impedance','4 Ω']],p:[6,13,14],k:'headphone oortjes'},
{id:'blt',n:'Battery light',g:'top',what:'Shows how full the battery is.',pos:[['Green','More than about 1 hour left'],['Amber','30 minutes to about 1 hour left'],['Red','Less than about 30 minutes left'],['Fading on and off','Power-save mode']],p:[6,12,13],try:[['Next color','batt']],go:'batt'},
{id:'rf',n:'Signal light',g:'top',what:'Lights up while the bodypack gets a signal from the transmitter.',p:6,try:[['Signal on or off','tx']],k:'RF blue'},
{id:'ant',n:'Antenna',g:'top',what:'Receives the signal of the P3T transmitter.',spec:[['Reach','90 m']],p:[6,13]},
{id:'exit',n:'Exit button',label:'exit',g:'door',what:'Goes back to the previous screen. When the bodypack is locked, press it to unlock.',p:[7,8],try:[['Press','exit']]},
{id:'enter',n:'Enter button',label:'enter',g:'door',what:'Opens a menu or confirms a setting.',p:7,try:[['Press','enter']]},
{id:'ir',n:'Infrared window',label:'sync',g:'door',what:'Copies the group and channel between the bodypack and the transmitter.',use:'Hold it in front of the window of the transmitter.',p:7,try:[['Press scan','scan'],['Press sync on the transmitter','sync']],k:'IR sync koppelen'},
{id:'scan',n:'Scan button',label:'scan',g:'door',what:'Looks for a free frequency.',p:7,try:[['Press','scan']],go:'scan',k:'search frequency'},
{id:'batt',n:'Batteries',g:'door',what:'Two AA batteries or a Shure SB900-series rechargeable battery.',spec:[['Time on AA','5:30 hours'],['Time on SB900C','8:10 hours'],['Bodypack','99 x 66 x 23 mm, 196 g with batteries']],p:[7,12,13,14],go:'batt',k:'accu charge'},
{id:'door',n:'Battery door and AA adapter',g:'door',what:'The adapter inside is for AA batteries.',use:'Slide it out for the Shure rechargeable battery. To put it back, press it on until it clicks.',p:7},
{id:'chg',n:'Charging contacts',g:'back',what:'For a Shure SBC200 or SBC220 charger, which charges the battery inside the bodypack.',p:11},
{id:'clip',n:'Belt clip',g:'back',what:'Hooks the bodypack on a belt or strap. You see it in Shure’s photo. The guide does not describe it.',p:6}];
const s=id=>PK_SET[id],T=(id,i,n,what)=>{const f=s(id).f[i];return{n:n||f.l,p:id=='audio'?[7,8,9]:s(id).p,go:`${id}:${i}`,what,opts:f.o?f.o.join(', '):undefined}},I=(id,o)=>({n:s(id).n,p:s(id).p,go:id,what:s(id).what,opts:o});
const tabs=[{n:'RADIO',p:8,items:[T('radio',0,0,'The group of the transmitter.'),T('radio',1,0,'The channel in that group. The frequency and band are shown below it.')]},
 {n:'AUDIO',p:7,items:[T('audio',0,0,'Stereo, or both channels in both ears.'),T('eq',0,0,'More bass: below 100 Hz.'),T('eq',1,0,'More treble: above 10 kHz.'),T('audio',1,0,'Lowers the loudest possible volume. The knob still works.'),T('audio',2,'BAL ST / BAL MX','Left and right balance in stereo, or the mix of the two channels in MixMode.')]},
 {n:'UTILITIES',p:8,items:[T('util',0,0,'Contrast of the display, between low and high.'),T('util',1,0,'Locks everything except the volume knob. To unlock, press exit, choose OFF and press enter.'),I('batt','Time left, temperature, status, cycle count, health, voltage'),I('rest'),T('util',2,0,'Switches the bodypack off after this time in power-save mode, or when it is on a charger. Turn the switch off and on again to use it.')]}];
const op='Open the battery door and press enter.',A=['enter','up','down'],g3={n:'PSM300 guide (PDF): how to scan and sync with the transmitter',url:'https://pubs.shure.com/view/guide/PSM300/en-US.pdf'};
Guide({title:'PSM300 P3RA',maker:'Shure',intro:'Metal bodypack receiver for in-ear monitors, from Shure’s PSM300 range. It works with the P3T transmitter. Turn the model, tap a control and try it out.',example:'MixMode, volume limit, bass',
 manual:{name:'P3RA guide (PDF)',url:'https://pubs.shure.com/view/guide/P3RA/en-US.pdf',date:'version 2.4, 2025-H'},
 sources:[g3,{n:'Shure product page of the P3RA: photos, used for shape, colors, positions and the home screen',url:'https://www.shure.com/en-US/products/in-ear-monitoring/psm300/p3ra'},{n:'Shure product page of the P10R+: photo of the back of the same kind of housing',url:'https://www.shure.com/en-GB/products/in-ear-monitoring/psm1000/p10rp'}],
 dist:20,center:[0,1.4,0],floor:-4.6,
 views:{front:{n:'Front',az:24,el:14,d:21,t:[0,1.8,0]},face:{n:'Straight on',az:0,el:0,d:12,t:[0,-.6,.7]},panel:{n:'Display',az:0,el:4,d:6,t:[0,1.5,.7]},keys:{n:'Buttons behind the door',az:0,el:22,d:6,t:[0,-.2,.4]},top:{n:'Top',az:180,el:66,d:7.5,t:[0,2.6,0]},back:{n:'Back',az:200,el:8,d:13,t:[0,.2,0]}},
 groups:[{id:'front',n:'Front'},{id:'top',n:'Top'},{id:'door',n:'Behind the battery door'},{id:'back',n:'Back'}],
 start:{n:'Tap any control',what:'Drag to turn the bodypack. Tap a button or connector to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Find a free frequency and sync',say:'scan, pair, koppelen, vrije frequentie, storing, interference',steps:['Switch the transmitter off.','Press scan.','Switch the transmitter on and hold the windows together, 6 to 11 cm apart.','Press sync on the transmitter.'],c:['scan','ir','rf'],go:'scan',p:7},
 {n:'Hear more of yourself',say:'more me, MixMode, balance, own voice, eigen stem, balans',steps:[op,'Choose AUDIO, then MODE, then MIXMODE.','Change the mix with the arrows on the home screen.'],c:A,go:'audio:0',p:[9,10]},
 {n:'Set the group and channel by hand',say:'frequency, frequentie instellen, tune',steps:[op,'Choose RADIO.','Set the same group and channel as on the transmitter.'],c:A,go:'radio',p:8},
 {n:'Protect your ears with a volume limit',say:'limiter, max volume, gehoorbescherming, te hard, too loud',steps:[op,'Choose AUDIO, then VLIMIT.','Choose a value from -3 to -21 dB.'],c:[...A,'vol'],go:'audio:1',p:7},
 {n:'Get more bass or treble',say:'equalizer, EQ, tone, lage tonen, hoge tonen, klank',steps:[op,'Choose AUDIO, then EQ.','Set LOW BOOST or HIGH BOOST, up to +6 dB.'],c:A,go:'eq',p:7},
 {n:'Lock the buttons',say:'vergrendelen, slot, unlock, ontgrendelen',steps:[op,'Choose UTILITIES, then LOCK PANEL, then ON.','To unlock, press exit, choose OFF and press enter.'],c:[...A,'exit'],go:'util:1',p:8},
 {n:'Change the battery',say:'batterij, accu, AA, SB900, opladen',steps:['Open the door.','For a Shure battery, slide the AA adapter out first.','Put in the battery and close the door.'],c:['door','batt','blt'],go:'batt',p:7},
 {n:'See how long the battery lasts',say:'battery status, hours left, hoe lang nog, accu',steps:['Look at the battery light.','With a Shure battery: choose UTILITIES, then BATTERY.'],c:['blt','enter'],go:'batt',p:[8,12]},
 {n:'Save battery when nobody listens',say:'auto off, power save, automatisch uit',steps:[op,'Choose UTILITIES, then AUTO OFF.','Choose 5, 30 or 60 minutes.'],c:A,go:'util:2',p:[8,13]},
 {n:'Go back to the factory settings',say:'reset, default, fabrieksinstellingen',steps:[op,'Choose UTILITIES, then RESTORE.'],c:A,go:'rest',p:8}],
 menus:{title:'Working menus',intro:'A copy of the display and buttons you can operate. Press enter for the menus, or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs},
 modelNote:'The 3D model follows the size in the guide, its drawing, and Shure’s product photos. The battery door is open, so you can see all buttons.',
 unsure:['The photos do not show the back of this model. The back and the charging contacts are those of the P10R+, which has the same kind of housing.','The inside of the door and the depth of the parts are simplified.'],
 gaps:['The home screen is a copy of Shure’s photo, with the values in that photo. The guide gives the menus as text, so the panel shows those words on a plain card, not a copy of the real screen.','The guide does not show what the display looks like during a scan.','The guide says that EQ goes up to +6 dB on p. 7, but gives -6 to +6 dB in the specifications on p. 13. The panel follows p. 7.','The guide gives no list of groups and channels, and no range for the balance.','The guide gives no order for the menu items. Here the settings come first and the submenus after them.','Shure’s logo is left off on purpose.']})}
