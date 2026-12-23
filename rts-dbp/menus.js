/* Every DBP menu item, for the setting list and for the working copy. go = menu/item. Options and defaults only where the manual (F.01U.380.825, rev. 04) names them. */
const DBP_TABS=[
{n:'Setup: Network',p:49,what:'Name and network address of the beltpack. Changes only take effect when you leave this menu and confirm the save question.',items:[
 {go:'net/name',n:'Device Name',what:'The name of this beltpack on the network. A/C knob moves to another character, B/D knob changes it. Hold A/C to delete a character, hold B/D to insert one.',p:[50,51]},
 {go:'net/dhcp',n:'DHCP',what:'Lets the network hand out the address. Switch it off to type your own.',opts:'Disabled, Enabled',p:51},
 {go:'net/ip',n:'IP Address',what:'Address of the beltpack. Can only be changed with DHCP off. A change restarts the beltpack.',p:[51,52]},
 {go:'net/mask',n:'Netmask',what:'Size of the network the beltpack belongs to. Can only be changed with DHCP off. A change restarts the beltpack.',p:[52,53]},
 {go:'net/gate',n:'Gateway',what:'Address of the router to other networks. Can only be changed with DHCP off. A change restarts the beltpack.',p:[53,54]},
 {go:'net/dns',n:'DNS Server',what:'Address of the server that looks up names, if there is one. A change restarts the beltpack.',p:[54,55]},
 {go:'net/dom',n:'Domain',what:'The network domain the beltpack belongs to.',p:[55,56]},
 {go:'net/mac',n:'MAC Address',what:'Fixed hardware address. Read only.',p:56}]},
{n:'Setup: Offers',p:56,what:'Which intercom port this beltpack uses.',items:[
 {go:'offers/dbp',n:'DBP Offers',what:'Accept an offer from the intercom. It decides which port of which intercom this beltpack is, and its name.',p:[56,57]},
 {go:'offers/aux',n:'Aux Offers',what:'Accept a second audio connection (OMNEO channel 2), to bring in extra audio or to send audio to another device.',p:57}]},
{n:'Setup: Key Assignments',p:57,items:[
 {go:'assign',n:'Key Assignments',what:'Choose who or what is on talk keys A to D. Tap a key, turn a knob to scroll, press SEL/MENU to keep it. Choose ---- to clear a key. In keypanel mode the neighbouring key shows the type of assignment: hold it to change the type.',opts:'Party line mode: PL lines here; relays and UPL resources only from AZedit. Keypanel mode: any type the intercom supports',p:[57,58,59]},
 {go:'assign',n:'Setup page',what:'Another set of assignments for the same four keys, handy when people share a beltpack. In Key Assignments press CALL, choose a page and press SEL/MENU. The active page is green.',opts:'Up to 15 pages for each port',p:[59,60]}]},
{n:'Setup: Service',p:60,items:[
 {go:'service/tone',n:'Tone',what:'Sends a 500 Hz test tone to the intercom, to check the sound path.',opts:'Disabled, Enabled',p:60},
 {go:'service/test',n:'Test Mode',what:'Checks every key, knob, light and the display. Hold CLR/BACK for 3 seconds to leave.',p:61},
 {go:'service/ureset',n:'User Reset',what:'Resets the settings. Hold SEL/MENU for 3 seconds. The beltpack does not restart.',p:[62,63]},
 {go:'service/freset',n:'Factory Reset',what:'Back to how it left the factory. Also deletes paired Bluetooth devices, your own splash and screen saver pictures, selected offers and network settings with the device name. Hold SEL/MENU for 3 seconds, then it restarts.',p:[63,64]}]},
{n:'Setup: Authentication',p:64,what:'A PIN code that locks the menu.',items:[
 {go:'auth/rpin',n:'Require PIN',what:'Asks for the PIN before the menu opens.',opts:'Disabled (default), Enabled',p:[64,65]},
 {go:'auth/pin',n:'Set PIN',what:'Make a code by pressing talk keys A to D in an order you choose. On leaving, you save it and enter it once more.',opts:'1 to 8 key presses',p:[65,66]}]},
{n:'Setup: Key Modes',p:66,items:['A','B','C','D'].map(q=>({go:'modes/key'+q,n:'Key '+q,what:'How talk key '+q+' behaves. Latching: a tap turns it on or off, and holding it talks only while you hold. Momentary: on only while pressed.',opts:'Latching, Momentary, Always on, Always off',p:[66,67]}))},
{n:'Audio: Headset',p:67,items:[
 {go:'headset/side',n:'Sidetone',what:'How loud you hear your own voice. Each microphone type has its own value; the menu shows the one for the active microphone.',opts:'Disabled, -30 dB to 0 dB (default -20 dB)',p:[67,68]},
 {go:'headset/echo',n:'Echo Canceller',what:'Stops feedback between the microphone and the headset speaker. Not available with a Bluetooth headset.',opts:'Disabled, Enabled',p:68}]},
{n:'Audio: Microphone',p:69,items:[
 {go:'mic/micsel',n:'Mic Select',what:'Which microphone is in use. Plugging in or removing a headset can change this by itself.',opts:'XLR, 3.5mm, Bluetooth',p:69},
 {go:'mic/gain',n:'Mic Gain',what:'Microphone level. Use it when people hear you too loud or too soft.',opts:'-10 dB to 10 dB (default 0 dB)',p:[69,70]},
 {go:'mic/hot',n:'Hot Mic',what:'Sends the microphone to the intercom all the time, whether a talk key is on or not.',opts:'Disabled (default), Enabled',p:[70,71]},
 {go:'mic/gate2',n:'Noise Gate',what:'Closes the microphone when it is quieter than this level. The blue arrows show the noise now: set the gate just above them.',opts:'Disabled, -82 dBu to -42 dBu. Default: XLR -72, 3.5mm -66, Bluetooth -62 dBu',p:71},
 {go:'mic/mtype',n:'XLR Mic Type',what:'Type of microphone on the XLR connector. Only there when XLR is the active microphone.',opts:'A automatic (default), E electret, D dynamic',p:72},
 {go:'mic/allow',n:'Allow Mic Kill',what:'Lets an inaudible signal from someone else turn off your talk keys. It does nothing with Hot Mic on or with a key set to Always on. Mic kill does not work on Clear-Com analogue beltpacks.',opts:'On (default) or off',p:[72,73]},
 {go:'mic/kill',n:'Send Mic Kill',what:'Turns off everyone\'s talk keys on the party lines where your talk key is on.',p:[73,74]}]},
{n:'Audio: 3.5mm Aux',p:74,what:'Uses the 3.5 mm socket for extra audio instead of a headset microphone. Switching this on changes the active microphone from 3.5mm to XLR.',items:[
 {go:'aux/mode',n:'Aux Mode',what:'What the 3.5 mm socket does.',opts:'Disabled (headset), Aux Input, Aux Output',p:[74,75]},
 {go:'aux/in',n:'Input Gain',what:'Level of the aux input. The manual shows 0 dB but gives no range.',p:75},
 {go:'aux/out',n:'Output Gain',what:'Level of the aux output. The manual shows 0 dB but gives no range.',p:[75,76]},
 {go:'aux/stereo',n:'Aux Stereo Mix',what:'Puts the aux input, the intercom or OMNEO channel 2 on the left, right or both sides of a 5-pin headset. Set Aux Mode to Input first.',opts:'Disabled, Enabled, L/R Swap',p:[76,77]}]},
{n:'Audio: BT Aux Levels',p:78,items:[
 {go:'btl/in',n:'Input Gain',what:'Level of the sound coming from the Bluetooth device. The manual shows 0 dB but gives no range.',p:78},
 {go:'btl/out',n:'Output Gain',what:'Level of the sound going to the Bluetooth device. The manual shows 0 dB but gives no range.',p:[78,79]}]},
{n:'Audio: OMNEO CH 2 Levels',p:79,items:[
 {go:'oml/in',n:'Input Gain',what:'Level of the sound coming in on OMNEO channel 2.',opts:'-10 dB to 10 dB (default 0 dB)',p:79},
 {go:'oml/out',n:'Output Gain',what:'Level of the sound going out on OMNEO channel 2.',opts:'-10 dB to 10 dB (default 0 dB)',p:80}]},
{n:'Audio: Mixer',p:80,what:'Which sources go to which output. A/C knob moves to a source, B/D knob turns it on or off. Several can be on.',items:[
 {go:'mixer/hslr',n:'Headset L+R',what:'What you hear on both sides.',opts:'From Intercom (default), 3.5mm Aux In, OMNEO Ch2 In, Bluetooth In (default when installed)',p:[80,81]},
 {go:'mixer/hsl',n:'Headset Left',what:'What you hear on the left only.',opts:'From Intercom (default), 3.5mm Aux In, OMNEO Ch2 In, Bluetooth In (default when installed)',p:[81,82]},
 {go:'mixer/hsr',n:'Headset Right',what:'What you hear on the right only.',opts:'From Intercom (default), 3.5mm Aux In, OMNEO Ch2 In, Bluetooth In (default when installed)',p:82},
 {go:'mixer/toic',n:'To Intercom',what:'What the intercom gets from this beltpack.',opts:'Active Mic (default), 3.5mm Aux In, OMNEO Ch2 In, Bluetooth In',p:[82,83]},
 {go:'mixer/auxout',n:'3.5mm Aux Out',what:'What goes out on the 3.5 mm socket.',opts:'From Intercom, Active Mic, OMNEO Ch2 In, Bluetooth In',p:83},
 {go:'mixer/omout',n:'OMNEO Ch2 Out',what:'What goes out on OMNEO channel 2.',opts:'From Intercom, 3.5mm Aux In, Active Mic, Bluetooth In',p:[83,84]},
 {go:'mixer/btout',n:'Bluetooth Out',what:'What the Bluetooth device gets. Only there with a Bluetooth dongle in the USB port.',opts:'From Intercom, 3.5mm Aux In, OMNEO Ch2 In, Active Mic (default)',p:[84,85]}]},
{n:'Call Alerts',p:85,items:[
 {go:'calls/beep',n:'Call Beep',what:'Beeps when a call signal comes in.',opts:'Disabled, Enabled (default)',p:85},
 {go:'calls/vib',n:'Call Vibration',what:'Vibrates when a call signal comes in. You feel each strength as you scroll.',opts:'Off, Low (default), High',p:[85,86]}]},
{n:'Bluetooth',p:87,what:'Needs an IO Gear GBU522 or LM Technologies LM506 dongle in the USB port. While this menu is open, other devices can find the beltpack.',items:[
 {go:'bt/ready',n:'Ready to Pair',what:'Lists Bluetooth devices nearby. Choose one to pair it.',p:[87,88]},
 {go:'bt/heads',n:'Paired Headsets',what:'Connect, disconnect or remove a headset you paired before.',opts:'Connect or Disconnect, Unpair',p:[88,89,90]},
 {go:'bt/devs',n:'Paired Aux Devs',what:'Connect, disconnect or remove a phone or other device you paired before.',opts:'Connect or Disconnect, Unpair',p:[90,91]}]},
{n:'Display',p:91,items:[
 {go:'display/dmode',n:'Display Mode',what:'Three ready-made brightness levels.',opts:'Normal (76%), Dim (26%), Dark (0%)',p:[91,92]},
 {go:'display/bright',n:'Brightness',what:'Brightness of the display mode you selected.',opts:'0% to 100% in steps of 2',p:[92,93]},
 {go:'display/saver',n:'Screen Saver',what:'How long before the screen saver starts. You can load your own picture with AZedit, 16 x 16 to 120 x 120 dots.',opts:'Disabled, 5, 10, 20 or 30 minutes, 1, 2, 4, 6, 8, 10 or 12 hours',p:[93,46]},
 {go:'display/flip',n:'Screen Flip',what:'Turns the picture upside down. The keys and knobs keep their own jobs.',opts:'Disabled, Enabled',p:94}]},
{n:'Information',p:86,what:'Read only: firmware versions, serial number and board revision.',items:[
 {go:'info/ver',n:'DBP Version',what:'Version of the beltpack firmware.',p:[87,97]},{go:'info/boot',n:'Bootcode Version',what:'Version of the start-up software.',p:[87,97]},{go:'info/dsp',n:'DSP Version',what:'Version of the audio processor software.',p:[87,97]},{go:'info/omn',n:'OMNEO Version',what:'Version of the network audio software.',p:[87,97]},{go:'info/sn',n:'Serial Number',what:'Serial number of the beltpack.',p:[87,97]},{go:'info/rev',n:'Hardware Revision',what:'Revision of the main board.',p:[87,97]}]}];
