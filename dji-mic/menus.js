/* Touchscreen and buttons of the first DJI Mic. From the user manual v1.2; p = printed page. src = where a page comes from when it is not the manual.
 scr = page in ui.js; other = the manual describes the page in words only; v = choices that are named; d = set when new. */
const MENUS={frame:"menu.html",title:"Touchscreen and buttons",tabs:[
{n:"Home screen",c:"screen",scr:"home",what:"The top bar is the receiver. The two bars below are the transmitters. The values are those in the picture of the manual. There, transmitter 2 uses an external microphone.",items:[
 {id:"h-ch",n:"Recording mode",at:"Top bar",p:8,what:"S is stereo, M is mono and Ms is mono with a safety track.",k:"stereo mono safety track channel",v:["Stereo","Mono","Mono Safety Track"]},
 {id:"h-gain",n:"Receiver gain",at:"Top bar",p:8,what:"How loud the receiver sends its sound out.",k:"volume level output"},
 {id:"h-hp",n:"Headphones connected",at:"Top bar",p:8,what:"Shows when headphones are in the monitor port.",k:"headset monitor"},
 {id:"h-sig",n:"Signal",at:"Top bar",p:8,what:"How strong the signal of transmitter 1 and 2 is. With one transmitter you see only one.",k:"range wireless bars"},
 {id:"h-bat",n:"Battery of the receiver",at:"Top bar",p:8,what:"How full the battery of the receiver is.",k:"accu power"},
 {id:"t-one",n:"Transmitter 1",at:"Bottom left",p:8,what:"You see its gain, channel, battery and sound level. The round dot shows that it records.",k:"tx1 level meter left channel speaker"},
 {id:"t-two",n:"Transmitter 2",at:"Bottom right",p:8,what:"The same for the second transmitter. The microphone picture shows that an external microphone is connected.",k:"tx2 level meter right channel lavalier"},
 {id:"h-charge",n:"Screen while charging",at:"In the charging case",p:11,what:"With the case open, the screen shows the battery of the three parts, and how long each transmitter can still record.",k:"charge battery case",scr:"charge",src:"From a photo on DJI's product page"}]},
{n:"Swipe up",c:"screen",scr:"other",what:"Swipe up from the bottom left of the screen for transmitter 1, or from the bottom right for transmitter 2.",items:[
 {id:"o-rec",n:"Record in the transmitter",at:"Swipe up",p:9,what:"Shows if the transmitter records, and starts or stops it.",k:"internal record rec"},
 {id:"o-mute",n:"Mute the transmitter",at:"Swipe up",p:9,what:"Turns the sound of this transmitter off or on.",k:"mute silence speaker"},
 {id:"o-time",n:"Recording time left",at:"Swipe up",p:9,what:"Shows how long the transmitter can still record.",k:"memory storage hours"}]},
{n:"Settings",c:"screen",scr:"other",what:"Swipe down from the top of the screen. Swipe left or right to choose, and swipe up to go back.",items:[
 {id:"s-mode",n:"Recording Mode",at:"Settings",p:[8,9],what:"How the sound goes to the camera.",k:"stereo mono safety track channel",v:["Stereo","Mono","Mono Safety Track"],exp:{Stereo:"Each transmitter has its own channel, left or right.",Mono:"Both transmitters are in one channel.","Mono Safety Track":"Like mono, with a second recording that is 6 dB softer. It is a backup for sudden loud sounds."}},
 {id:"s-gain",n:"RX Gain",at:"Settings",p:9,what:"How loud the receiver sends its sound out. Lower it when the sound is distorted.",k:"volume output level receiver gain"},
 {id:"s-vol",n:"Monitor Volume",at:"Settings",p:9,what:"The volume of the headphones.",k:"headphones monitor"}]},
{n:"TX Settings",c:"screen",scr:"other",what:"The settings of the transmitters. Swipe down to open the settings.",items:[
 {id:"x-low",n:"Low Cut",at:"TX Settings",p:9,what:"Takes away sounds of 150 Hz and lower.",k:"bass rumble high pass",v:["On","Off"]},
 {id:"x-gain",n:"Transmitter Gain",at:"TX Settings",p:9,what:"How loud the transmitter picks up sound. Lower it when the volume bar turns red. It also changes the recording in the transmitter.",k:"input volume level"},
 {id:"x-lock",n:"REC Stop Lock",at:"TX Settings",p:9,what:"The record button can no longer stop a recording. It is off when new.",k:"record lock button",v:["On","Off"],d:"Off"},
 {id:"x-auto",n:"Auto Record",at:"TX Settings",p:9,what:"The transmitter records as soon as it turns on. It is off when new.",k:"automatic record start",v:["On","Off"],d:"Off"},
 {id:"x-vib",n:"Vibration Notification",at:"TX Settings",p:9,what:"The transmitter shakes to confirm what you do.",k:"haptic feedback",v:["On","Off"],opts:"Turn on: short. Turn off: long. Start recording: short. Stop recording: two times"},
 {id:"x-led",n:"LED Brightness",at:"TX Settings",p:9,what:"Sets how bright the lights of the transmitter are. Since the firmware of January 2023 you can also turn them off.",k:"lights lamp dark led off"}]},
{n:"General Settings",c:"screen",scr:"other",what:"The other settings. Swipe down to open the settings.",items:[
 {id:"g-link",n:"Link Device",at:"General Settings",p:[6,9],what:"Links a transmitter with the receiver.",k:"pair connect"},
 {id:"g-bri",n:"Brightness",at:"General Settings",p:9,what:"The brightness of the screen.",k:"light dim"},
 {id:"g-lan",n:"Language",at:"General Settings",p:9,what:"The language of the screen.",k:"taal",opts:"English. Simplified Chinese. Traditional Chinese. Japanese. Korean. Thai. German. Spanish. French. Portuguese. Italian. Russian. Turkish. Indonesian. Polish"},
 {id:"g-date",n:"Date and Time",at:"General Settings",p:9,what:"Sets the date and the time for the recordings.",k:"clock datum"},
 {id:"g-res",n:"Restore",at:"General Settings",p:9,what:"Sets everything back as it was when new.",k:"factory default reset"},
 {id:"g-ver",n:"Version",at:"General Settings",p:9,what:"Shows the serial number and the firmware versions.",k:"firmware sn"},
 {id:"g-cert",n:"Compliance Information",at:"General Settings",p:9,what:"Shows the compliance information.",k:"legal certificate"}]},
{n:"Transmitter buttons",c:"trec",scr:"home",what:"What the buttons of transmitter 1 do. Try them and look at the bar of transmitter 1.",items:[
 {id:"p-rec",n:"Record button",at:"Side of the transmitter",p:[3,10],what:"Press once to start or stop the recording in the transmitter.",k:"record rec internal",bt:"rec",lab:"Press once"},
 {id:"p-mute",n:"Power button",at:"Side of the transmitter",p:3,what:"Press twice to turn the sound of the transmitter off or on.",k:"mute power silence",bt:"mute",lab:"Press twice"}]}]};
