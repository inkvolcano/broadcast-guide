/* Touchscreen, dial and buttons of the DJI Mic 2. From the user manual v1.2; p = page. src = where a page comes from when it is not the manual.
 scr = page in ui.js, lv = list of the menu, mi = entry in that list, v = choices that are named. */
const MENUS={frame:"menu.html",title:"Touchscreen, dial and buttons",tabs:[
{n:"Home screen",c:"screen",scr:"home",what:"The top bar is the receiver. The two bars below are the transmitters. Swipe down for the menu, or swipe up for one transmitter. The values are those in the picture of the manual.",items:[
 {id:"h-ch",n:"Recording mode",at:"Top bar",p:[16,18],what:"S is stereo, M is mono and Ms is the safety track. Tap it on the receiver to change it.",k:"stereo mono safety track channel",v:["Stereo","Mono","Safety Track"]},
 {id:"h-gain",n:"Receiver gain",at:"Top bar",p:[16,18],what:"How loud the receiver sends its sound out.",k:"volume level output"},
 {id:"h-hp",n:"Headphones connected",at:"Top bar",p:16,what:"Shows when headphones are in the monitor port.",k:"headset monitor"},
 {id:"h-dev",n:"Phone or computer connected",at:"Top bar",p:16,what:"Shows when the receiver is connected to a phone or a computer.",k:"usb smartphone pc"},
 {id:"h-32",n:"32-bit float is on",at:"Top bar",p:[16,19],what:"32BF shows here when the transmitters record in 32-bit float. Its place follows a DJI photo.",k:"32bf",v:["Off","On"]},
 {id:"h-more",n:"Camera name and lock",at:"Top bar",p:16,what:"The name of the camera, such as A7S3, shows when you chose one. A lock shows when the screen is locked. The picture in the manual has neither.",k:"a7s3 lock camera model"},
 {id:"h-sig",n:"Signal",at:"Top bar",p:16,what:"How strong the signal of transmitter 1 and 2 is.",k:"range wireless bars"},
 {id:"h-bat",n:"Battery of the receiver",at:"Top bar",p:16,what:"How full the battery of the receiver is.",k:"accu power"},
 {id:"t-one",n:"Transmitter 1",at:"Bottom left",p:[17,21],what:"You see its channel, gain, battery and sound level. A red frame shows that it records by itself. The yellow bars show that noise reduction is on.",k:"tx1 level meter left channel",to:0},
 {id:"t-two",n:"Transmitter 2",at:"Bottom right",p:[17,21],what:"The same for the second transmitter.",k:"tx2 level meter right channel",to:1},
 {id:"h-charge",n:"Screen while charging",at:"In the charging case",p:24,what:"With the case open, the screen shows the battery of the three parts, and how long each transmitter can still record.",k:"charge battery case",scr:"charge",src:"From a photo on DJI's product page"},
 {id:"b-dial",n:"Dial",at:"Next to the screen",p:8,what:"Turn it to go through a menu and press it to open the entry. On the home screen, press it once and then turn it to change the gain.",k:"knob wheel volume gain",dial:1},
 {id:"b-rp",n:"Power button of the receiver",at:"Right side",p:8,what:"Hold it to turn the receiver on or off. Press it once on the home screen to lock or unlock the screen. On any other page a press goes back to the home screen.",k:"on off lock back",pw:1}]},
{n:"One transmitter",c:"screen",scr:"ctl",lv:"",what:"Swipe up on the left half of the home screen for transmitter 1, and on the right half for transmitter 2.",items:[
 {id:"o-rec",n:"Record in the transmitter",at:"Left button",p:21,what:"Starts the recording in the memory of the transmitter. REC turns red. Tap again to stop.",k:"internal record rec",flip:"rec"},
 {id:"o-mute",n:"Mute the transmitter",at:"Middle button",p:21,what:"Turns the sound of this transmitter off. A line goes through the speaker.",k:"mute silence speaker",flip:"mute"},
 {id:"o-nc",n:"Noise reduction",at:"Right button",p:21,what:"Takes away background noise. The bars are yellow when it is on.",k:"noise cancelling",flip:"nc"}]},
{n:"Menu",c:"screen",scr:"menu",lv:"main",what:"Swipe down on the home screen. Swipe left or right, or turn the dial, to go through the entries.",items:[
 {id:"m-cur",n:"Open the entry",at:"Menu",p:18,what:"",k:"",hide:1}]},
{n:"Receiver Settings",c:"screen",scr:"menu",lv:"rx",what:"The settings of the receiver. The manual prints them as one long row, so how many fit on the screen is not known.",items:[
 {id:"r_mode",n:"Recording mode",at:"Receiver Settings",p:18,what:"How the sound goes to the camera.",k:"stereo mono safety track channel",v:["Stereo","Mono","Safety Track"],exp:{Stereo:"Each transmitter has its own channel, left or right.",Mono:"Left and right are the same.","Safety Track":"Like mono, but the right channel is 6 dB softer. It is a backup for sudden loud sounds."},mi:0,scr:"menu"},
 {id:"r_cam",n:"Recommended Camera Settings",at:"Receiver Settings",p:18,what:"Choose the brand and the model of your camera. The receiver then sets the gain that fits it best.",k:"sony canon camera brand model gain",scr:"brand",src:"From a photo on DJI's product page",mi:1},
 {id:"r_gain",n:"Receiver Gain",at:"Receiver Settings",p:18,what:"A slider for how loud the receiver sends its sound out.",k:"volume output level",mi:2,scr:"menu"},
 {id:"r_vol",n:"Volume",at:"Receiver Settings",p:18,what:"A slider for the volume of the headphones.",k:"headphones monitor",mi:3,scr:"menu"},
 {id:"r_pow",n:"Power On/Off Camera Simultaneously",at:"Receiver Settings",p:18,what:"The receiver turns on and off together with the camera, when they are connected with the 3.5 mm cable.",k:"auto power sync",v:["On","Off"],mi:4,scr:"menu"},
 {id:"r_off",n:"Receiver Auto Off",at:"Receiver Settings",p:18,what:"Turns the receiver off after 30 minutes without a transmitter.",k:"power save",v:["On","Off"],mi:5,scr:"menu"},
 {id:"r_link",n:"Link Device",at:"Receiver Settings",p:[12,18],what:"Links a transmitter. The receiver then forgets the devices that were linked before.",k:"pair connect",mi:6,scr:"menu"}]},
{n:"Transmitter Settings",c:"screen",scr:"menu",lv:"tx",what:"The settings of the transmitters.",items:[
 {id:"t_low",n:"Low Cut",at:"Transmitter Settings",p:19,what:"Takes away sounds of 100 Hz and lower.",k:"bass rumble high pass",v:["On","Off"],mi:0,scr:"menu"},
 {id:"t_gain",n:"Transmitter Gain",at:"Transmitter Settings",p:19,what:"How loud the transmitter picks up sound. Lower it when the volume bar turns red. It also changes the recording in the transmitter.",k:"input volume level",mi:1,scr:"menu"},
 {id:"t_32",n:"32-Bit Float Recording",at:"Transmitter Settings",p:19,what:"The transmitter records in 32-bit float, so very loud and soft sounds can be repaired later. The memory then holds less time.",k:"32bf float",v:["On","Off"],mi:2,scr:"menu"},
 {id:"t_lock",n:"REC Stop Lock",at:"Transmitter Settings",p:19,what:"The record button can no longer stop a recording.",k:"record lock button",v:["On","Off"],mi:3,scr:"menu"},
 {id:"t_nc",n:"Noise Reduction via Button",at:"Transmitter Settings",p:19,what:"Lets the power button of the transmitter turn noise reduction on and off.",k:"noise cancelling button",v:["On","Off"],mi:4,scr:"menu"},
 {id:"t_auto",n:"Auto Record",at:"Transmitter Settings",p:19,what:"The transmitter records as soon as it turns on or comes out of the case.",k:"automatic record start",v:["On","Off"],mi:5,scr:"menu"},
 {id:"t_sto",n:"Storage",at:"Transmitter Settings",p:19,what:"Shows how many hours each transmitter can still record. You can also format the memory here.",k:"memory format emmc space",mi:6,scr:"menu"},
 {id:"t_vib",n:"Vibration Notification",at:"Transmitter Settings",p:19,what:"The transmitter shakes to confirm what you do.",k:"haptic feedback",v:["On","Off"],opts:"Turn on: short. Turn off: long. Start recording: short. Stop recording: two times. Noise reduction on or off: short. Mute on or off: short",mi:7,scr:"menu"},
 {id:"t_led",n:"LED Indicator",at:"Transmitter Settings",p:19,what:"Turn it off to keep both lights of the transmitter dark.",k:"lights lamp dark",v:["On","Off"],mi:8,scr:"menu"},
 {id:"t_off",n:"Transmitter Auto Off",at:"Transmitter Settings",p:19,what:"Turns the transmitter off after 15 minutes without a connection and without a recording. It is on when new.",k:"power save",v:["On","Off"],mi:9,scr:"menu"}]},
{n:"Settings",c:"screen",scr:"menu",lv:"gen",what:"The general settings.",items:[
 {id:"s_bri",n:"Brightness",at:"Settings",p:20,what:"A slider for the brightness of the screen.",k:"light dim",mi:0,scr:"menu"},
 {id:"s_lan",n:"Language",at:"Settings",p:20,what:"Sets the language of the screen.",k:"taal",mi:1,scr:"menu"},
 {id:"s_date",n:"Time/Date",at:"Settings",p:20,what:"Sets the date and the time for the recordings.",k:"clock datum",mi:2,scr:"menu"},
 {id:"s_res",n:"Reset",at:"Settings",p:20,what:"Sets everything back as it was when new. The receiver restarts.",k:"factory default",mi:3,scr:"menu"},
 {id:"s_ver",n:"Version",at:"Settings",p:20,what:"Shows the serial number and the firmware versions.",k:"firmware sn",mi:4,scr:"menu"},
 {id:"s_cert",n:"Certificate",at:"Settings",p:20,what:"Shows the compliance information.",k:"compliance legal",mi:5,scr:"menu"}]},
{n:"Transmitter buttons",c:"trec",scr:"home",what:"What the buttons of transmitter 1 do. Try them and look at the bar of transmitter 1.",items:[
 {id:"p-rec",n:"Record button",at:"Side of the transmitter",p:[5,23],what:"Press once to start or stop the recording in the transmitter.",k:"record rec internal",bt:"rec",lab:"Press once"},
 {id:"p-nc",n:"Power button",at:"Side of the transmitter",p:6,what:"Press once to turn noise reduction on or off.",k:"noise reduction power",bt:"nc",lab:"Press once"}]}]};
