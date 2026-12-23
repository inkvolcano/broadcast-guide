/* Every DSPK-4 menu item, for the setting list and for the working copy. go = menu/item. Options and defaults only where the manual (F.01U.409.148, V01) names them. */
const DSPK_TABS=(()=>{const G='-10 dB to 10 dB (default 0 dB)',OE='Disabled, Enabled',NET=' Can only be changed with DHCP off. A change restarts the station.';return [
{n:'Setup: Network',p:57,what:'Name and network address of the station. Changes only take effect when you leave this menu and confirm the save question.',items:[
 {go:'net/name',n:'Device Name',what:'The name of this station on the network. The A/C knob moves to another character, the B/D knob changes it. Hold A/C to delete a character, hold B/D to insert one.',p:[57,58]},
 {go:'net/dhcp',n:'DHCP',what:'Lets the network hand out the address. Switch it off to type your own.',opts:OE,p:[58,59]},
 {go:'net/ip',n:'IP Address',what:'Address of the station.'+NET,p:59},
 {go:'net/mask',n:'Netmask',what:'Size of the network the station belongs to.'+NET,p:[59,60]},
 {go:'net/gate',n:'Gateway',what:'Address of the router to other networks.'+NET,p:[60,61]},
 {go:'net/dns',n:'DNS Server',what:'Address of the server that looks up names, if there is one. A change restarts the station.',p:[61,62]},
 {go:'net/dom',n:'Domain',what:'The network domain the station belongs to.',p:62},
 {go:'net/mac',n:'MAC Address',what:'Fixed hardware address. Read only.',p:63}]},
{n:'Setup: Offers',p:63,what:'Which intercom port this station uses.',items:[
 {go:'offers/dspk',n:'DSPK4 Offers',what:'Accept an offer from the intercom. It decides which port of which intercom this station is, and its name.',p:[31,63,64]},
 {go:'offers/aux',n:'Aux Offers',what:'Accept a second, audio-only connection (OMNEO channel 2), to bring in extra audio or to send audio to another device.',p:64}]},
{n:'Setup: Miscellaneous',p:64,items:[
 {go:'misc/beep',n:'Call Beep',what:'Beeps when a call signal comes in.',opts:'Disabled, Enabled (default)',p:64},
 {go:'misc/foot',n:'Footswitch Mode',what:'Lets a foot pedal open the talk keys that are on. Without the pedal those keys wait.',opts:'Disabled (default), Enabled',p:[49,64,65]}]},
{n:'Setup: Service',p:65,items:[
 {go:'service/tone',n:'Tone',what:'Sends a 500 Hz test tone to the intercom, to check the sound path. You also hear it in the headset or speaker.',opts:OE,p:65},
 {go:'service/test',n:'Test Mode',what:'Checks every key, knob, light and the display. Hold CLR/BACK for 3 seconds to leave.',p:[65,66]},
 {go:'service/ureset',n:'User Reset',what:'Resets the settings. Hold SEL/MENU for 3 seconds. The station does not restart.',p:[66,67]},
 {go:'service/freset',n:'Factory Reset',what:'Back to how it left the factory. Also deletes paired Bluetooth devices, your own splash and screen saver pictures, selected offers, and the network settings with the device name. Hold SEL/MENU for 3 seconds, then it restarts.',p:[68,69]}]},
{n:'Setup: Authentication',p:69,what:'A PIN code that locks the menu.',items:[
 {go:'auth/rpin',n:'Require PIN',what:'Asks for the PIN before the menu opens.',opts:'Disabled (default), Enabled',p:[69,70]},
 {go:'auth/pin',n:'Set PIN',what:'Make a code by pressing talk keys A to D in an order you choose. On leaving, you save it and enter it once more.',opts:'1 to 8 key presses',p:[70,71]}]},
{n:'Setup: Key Modes',p:71,items:['A','B','C','D'].map(q=>({go:'modes/key'+q,n:'Key '+q,what:'How talk key '+q+' behaves. Latching: a tap turns it on or off, and holding it talks only while you hold. Momentary: on only while pressed.',opts:'Latching, Momentary, Always on, Always off',p:71}))},
{n:'Audio: Speaker and headphones',p:71,items:[
 {go:'spk/side',n:'Sidetone',what:'How loud you hear your own voice in the headset. Not available with the panel or Bluetooth microphone.',opts:'Disabled, -30 dB to 0 dB (default -20 dB)',p:[71,72]},
 {go:'spk/echo',n:'Echo Canceller',what:'Stops feedback between the microphone and the speaker. The menu shows the one for the active microphone. Not available with a Bluetooth headset.',opts:OE,p:[72,73]}]},
{n:'Audio: Microphone',p:73,items:[
 {go:'mic/micsel',n:'Mic Select',what:'Which microphone is in use. Plugging in or removing one can change this by itself.',opts:'XLR left, XLR front, XLR right, panel microphone, Bluetooth',p:[73,74]},
 {go:'mic/gain',n:'Mic Gain',what:'Level of the active microphone. Use it when people hear you too loud or too soft.',opts:G,p:74},
 {go:'mic/hot',n:'Hot Mic',what:'Sends the microphone to the intercom all the time, whether a talk key is on or not.',opts:'Disabled (default), Enabled',p:[74,75]},
 {go:'mic/gate2',n:'Noise Gate',what:'Closes the microphone when it is quieter than this level. The blue arrows show the noise now: set the gate just above them.',opts:'Disabled, -82 dBu to -42 dBu. Default: XLR and panel microphone -82, Bluetooth -62 dBu',p:[75,76]},
 {go:'mic/mtype',n:'XLR Mic Type',what:'Type of microphone in the headset. Only there when an XLR headset is the active microphone.',opts:'A automatic (default), E electret, D dynamic',p:76},
 {go:'mic/allow',n:'Allow Mic Kill',what:'Lets an inaudible signal from someone else turn off your talk keys.',opts:'On or off',p:[76,77]},
 {go:'mic/kill',n:'Send Mic Kill',what:'Turns off everyone\'s talk keys on the party lines where your talk key is on. It does not work on Clear-Com analog beltpacks.',p:[77,78]},
 {go:'mic/mml',n:'Mic Mute Latches',what:'With latching on, a short press of the MIC MUTE button keeps the microphone muted, and a long press mutes only while you hold. With latching off, it always mutes only while you hold.',opts:OE,p:[78,79]}]},
{n:'Audio: Advanced / DSP',p:79,items:[
 {go:'adv/agc',n:'Mic AGC Level',what:'Automatic gain control. The station makes your voice louder or softer by itself to reach this level.',opts:'Disabled, -30 dB to -10 dB',p:79},
 {go:'adv/nr',n:'Mic Noise Reduction',what:'Takes away steady background noise, such as fans and humming machines.',opts:'Disabled, Enabled (default)',p:[79,80]}]},
{n:'Audio: BT Aux Levels',p:80,items:[
 {go:'btl/in',n:'Input Gain',what:'Level of the sound coming from the Bluetooth device.',opts:G,p:80},
 {go:'btl/out',n:'Output Gain',what:'Level of the sound going to the Bluetooth device.',opts:G,p:[80,81]}]},
{n:'Audio: OMNEO CH 2 Levels',p:81,items:[
 {go:'oml/in',n:'Input Gain',what:'Level of the sound coming in on OMNEO channel 2.',opts:G,p:[81,82]},
 {go:'oml/out',n:'Output Gain',what:'Level of the sound going out on OMNEO channel 2.',opts:G,p:82}]},
{n:'Audio: Mixer',p:82,what:'Where each source goes. The A/C knob moves to an output, the B/D knob turns it on or off. Several can be on. The speaker plays the left and right headset sound together, and its own mix is read only.',items:[
 {go:'mixer/mic',n:'Active Mic',what:'Where your microphone goes.',opts:'To Intercom (default), OMNEO Ch2 Out, Bluetooth Out (default, if available)',p:[82,83]},
 {go:'mixer/fromic',n:'From Intercom',what:'Where the sound from the intercom goes.',opts:'Speaker, Headset L+R, Headset L, Headset R, OMNEO Ch2 Out, Bluetooth Out (if available)',p:83},
 {go:'mixer/omin',n:'OMNEO Ch2 In',what:'Where the sound from OMNEO channel 2 goes.',opts:'Speaker, Headset L+R, Headset L, Headset R, To Intercom, Bluetooth Out (if available)',p:84},
 {go:'mixer/btin',n:'Bluetooth In',what:'Where the sound from the Bluetooth device goes. Only there with a Bluetooth dongle in the USB port.',opts:'Speaker, Headset L+R, Headset L, Headset R, OMNEO Ch2 Out, To Intercom',p:[84,85]}]},
{n:'Key Assignments',p:85,items:[
 {go:'assign',n:'Key Assignments',what:'Choose who or what is on talk keys A to D. Tap a key, turn a knob to scroll, press SEL/MENU to keep it. Choose ---- to clear a key. In keypanel mode the next key shows the type of assignment: hold it to change the type.',opts:'Party line mode: party lines here; relays and UPL resources only from AZedit. Keypanel mode: any type the intercom supports',p:[85,86,87]},
 {go:'assign',n:'Setup page',what:'Another set of assignments for the same four keys, handy when people share a station. In Key Assignments press SHIFT, choose a page and press SEL/MENU. The active page is green.',opts:'Up to 15 pages for each port',p:87}]},
{n:'Information',p:88,what:'Read only: firmware versions, serial number, board revisions and power.',items:[
 {go:'info/ver',n:'Client Version',what:'Version of the station firmware.',p:[56,88]},{go:'info/boot',n:'Bootcode Version',what:'Version of the start-up software.',p:[56,88]},{go:'info/dsp',n:'DSP Version',what:'Version of the audio processor software.',p:[56,88]},{go:'info/omn',n:'OMNEO Version',what:'Version of the network audio software.',p:[56,88]},{go:'info/sn',n:'Serial Number',what:'Serial number of the station.',p:[56,88]},{go:'info/rev',n:'Main Board Revision',what:'Revision of the main board.',p:[56,88]},{go:'info/rev2',n:'Display Board Revision',what:'Revision of the display board.',p:[56,88]},{go:'info/pwr',n:'Power Supply Present',what:'Which power the station gets. With both, local power is in use and PoE is the backup.',opts:'PoE yes or no, Local yes or no',p:[57,88]}]},
{n:'Bluetooth',p:88,what:'Needs an IO Gear GBU522 or LM Technologies LM506 dongle in the USB port. While this menu is open, other devices can find the station.',items:[
 {go:'bt/ready',n:'Ready to Pair',what:'Lists Bluetooth devices nearby. Choose one to pair it.',p:[89,90]},
 {go:'bt/heads',n:'Paired Headsets',what:'Connect, disconnect or remove a headset you paired before.',opts:'Connect or Disconnect, Unpair',p:[90,91]},
 {go:'bt/devs',n:'Paired Aux Devs',what:'Connect, disconnect or remove a phone or other device you paired before.',opts:'Connect or Disconnect, Unpair',p:[91,92]}]},
{n:'Display',p:93,items:[
 {go:'display/dmode',n:'Display Mode',what:'Three ready-made brightness levels.',opts:'Normal (72%), Dim (26%), Dark (0%)',p:[93,94]},
 {go:'display/bright',n:'Brightness',what:'Brightness of the display mode you selected.',opts:'0% to 100% in steps of 2',p:94},
 {go:'display/saver',n:'Screen Saver',what:'How long before the screen saver starts. You can load your own picture with AZedit, 16 x 16 to 120 x 120 dots.',opts:'Disabled, 5, 10, 20 or 30 minutes, 1, 2, 4, 6, 8, 10 or 12 hours',p:[95,99]}]}]})();
