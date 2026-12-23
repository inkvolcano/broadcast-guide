/* Sony ILME-FX6. Source: ILME-FX6V/FX6VK/FX6T/FX6TK Operating Instructions 5-024-458-11(2), Sony. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const ASG='You can give it another job with Project > Assignable Button.',MFD='turn the multi-function dial',PH='Press and hold it';
const as=(i,g,job,x={})=>({id:'asg'+i,n:'ASSIGN '+i+' button',label:String(i),g,what:job,use:ASG,p:[x.pg||6,48],k:'user button custom '+(x.k||''),go:G('Assignable Button','<'+i+'>'),...(x.t?{try:x.t}:{})});
const controls=[
/* control side, front */
{id:'rec',n:'Record START/STOP button',label:'REC',g:'side',what:'Starts and stops recording. It lights red while you record.',use:'The HOLD switch can lock it.',p:[5,34],k:'record start stop',try:[['Press it','rec']]},
{id:'hold',n:'HOLD switch',label:'HOLD',g:'side',what:'Locks the controls, so you cannot change something by accident.',use:'You choose in the menu if it also locks the record button and the grip.',p:[5,93],k:'lock buttons do nothing',go:G('HOLD Switch Setting')},
{id:'clipflag',n:'Clip Flag button',g:'side',what:'Marks a clip as OK. The mark goes on the clip that you select in the thumbnail screen.',use:'Two more marks, NG and KEEP, are in the Thumbnail menu.',p:[5,50,65],k:'mark good take ok ng keep',go:G('Set Clip Flag')},
{id:'ndpos',n:'ND FILTER POSITION up/down buttons',label:'ND + / −',g:'side',what:'Choose the ND filter, which darkens a scene that is too bright.',pos:[['PRESET mode','Clear, 1, 2 or 3. You set the strength of 1, 2 and 3 in the menu'],['VARIABLE mode','CLEAR or On']],use:'If you change to or from CLEAR while you record, the frame of the filter shows in the picture and its sound is recorded.',p:[5,43,44],k:'neutral density too bright overexposed',go:G('ND Filter'),try:[['Press it','nd']]},
{id:'ndled',n:'ND CLEAR indicator',g:'side',what:'Belongs to the ND filter position CLEAR.',p:[5,43],k:'lamp led neutral density'},
{id:'ndsw',n:'ND PRESET/VARIABLE switch',label:'PRESET / VARIABLE',g:'side',what:'Chooses how the ND filter works.',pos:[['PRESET','Three fixed strengths, 1 to 3'],['VARIABLE','Any strength from 1/4 to 1/128, with the ND VARIABLE dial or automatic']],p:[5,43,131],k:'neutral density',go:G('ND Filter'),try:[['Move it','ndmode']]},
{id:'ndauto',n:'ND VARIABLE AUTO button',label:'ND AUTO',g:'side',what:PH+' until Auto is selected. The ND filter then sets the brightness by itself. Hold it again to choose Manual.',use:'Set the switch to VARIABLE and turn the filter on with the + button first. The button lights green when automatic ND is on.',p:[5,43,44],k:'automatic exposure neutral density',try:[['Hold it','andf']]},
{id:'nddial',n:'ND VARIABLE dial',label:'ND VARIABLE',g:'side',what:'Sets the strength of the ND filter by hand in VARIABLE mode.',use:'If you turn it down from 1/4 the filter goes to CLEAR. You can switch that off in the menu.',p:[5,44],k:'neutral density brighter darker',go:G('ND Dial')},
{id:'mfdial',n:'Multi-function dial',g:'side',what:'Turn it to choose and press it to confirm, in the menu and in the direct menu.',use:'With no menu open, press it for the direct menu. You can also give it a job of its own, such as iris. From the factory it has none.',p:[5,48,49],k:'wheel jog knob',go:G('Multi Function Dial'),try:[['Press it','direct']]},
{id:'iris',n:'IRIS function button',label:'IRIS',g:'side',what:'Press it to set the iris: the value turns white and you '+MFD+'. Press and hold it to choose Auto or Manual.',use:'If the lens has an Auto Iris switch, that must be at AUTO.',p:[5,42],k:'aperture exposure depth of field brighter darker',go:'act:iris',try:[['Press it','iris']]},
{id:'cancel',n:'CANCEL/BACK button',label:'CANCEL/BACK',g:'side',what:'Goes back, cancels, or stops playback.',p:[5,64],k:'return exit'},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'side',what:'Shows the recordings as small pictures, to play or edit them.',use:'It shows only the clips in the recording format that you have selected now.',p:[5,63],k:'playback play clips review missing',go:'act:thumb',try:[['Press it','thumb']]},
{id:'menu',n:'MENU button',label:'MENU',g:'side',what:'Press it for the status screens. Press and hold it for the full menu.',use:'Press it again to go back to the picture.',p:[5,13,68],k:'settings setup status full menu',go:'act:menu',try:[['Press it','status'],['Hold it','menu']]},
{id:'gain',n:'ISO/GAIN function button',label:'ISO/GAIN',g:'side',what:'Press it to set the gain or ISO: the value turns white and you '+MFD+'. Press and hold it to choose Auto or Manual.',use:'In Cine EI mode it sets the exposure index, because the base sensitivity is fixed.',p:[5,42,43],k:'sensitivity agc ei noise brighter',go:G('ISO/Gain/EI'),try:[['Press it','gain'],['Hold it','agc']]},
{id:'wb',n:'WHT BAL function button',label:'WHT BAL',g:'side',what:'Press it to set the colour temperature with the multi-function dial. Press and hold it to choose ATW (automatic) or a fixed value.',use:'ATW does not work in Cine EI mode.',p:[5,45],k:'white balance awb kelvin colour',go:G('White'),try:[['Press it','wbal'],['Hold it','atw']]},
{id:'shutter',n:'SHUTTER function button',label:'SHUTTER',g:'side',what:'Press it to set the shutter: the value turns white and you '+MFD+'. Press and hold it to choose Auto, Speed, Angle or Off.',spec:[['Speed at 23.98P','64F to 1/8000 second'],['Angle','5.6 to 360 degrees, 2 to 64 frames']],use:'Auto shutter does not work in Cine EI mode.',p:[5,42,43,131],k:'motion blur flicker banding',go:G('Shutter'),try:[['Hold it','ash']]},
{id:'gainsw',n:'ISO/GAIN switch',label:'L M H',g:'side',what:'Chooses one of three stored gain or ISO values. In Cine EI mode it chooses the exposure index.',pos:[['L','Low value'],['M','Middle value'],['H','High value']],p:[5,42,43],k:'gain select sensitivity',go:G('ISO/Gain/EI','ISO/Gain<H>')},
{id:'wbsw',n:'WHT BAL switch',label:'B A PRESET',g:'side',what:'Chooses the white balance memory.',pos:[['B','Memory B. Can also be set to ATW'],['A','Memory A'],['PRESET','A fixed value from the menu']],p:[5,45],k:'white balance select',go:G('White Setting','White Switch<B>')},
{id:'phones',n:'Headphone jack',g:'side',what:'For headphones, to listen to the sound that you record or play. It faces the rear.',spec:[['Connector','Stereo mini jack']],p:[5,34,132],k:'headphones audio monitor earphones',go:G('Audio Output','Headphone Out')},
/* control side, rear */
as(1,'side2','Turns Slow & Quick Motion on and off.',{k:'slow motion s&q',t:[['Press it','sq']]}),as(2,'side2','Lets you set the speed and the sensitivity of auto focus.',{k:'af transition speed subject shift'}),as(3,'side2','Opens the focus settings, such as the focus area.',{k:'focus area zone spot'}),
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'side2',what:'Shows or hides the information in the viewfinder.',p:[6,11],k:'hide text overlay',go:G('Display On/Off'),try:[['Press it','display']]},
{id:'intmic',n:'Internal microphone',g:'side2',what:'A small microphone that records the sound around you, for example to match recordings from other devices.',use:'It is off when the handle is on. Then the microphone in the handle works.',spec:[['Sound','Mono']],p:[6,46,132],k:'mic built-in narration',go:G('Audio Input','CH1 Input Select')},
...[1,2].flatMap(i=>[
{id:'ch'+i+'am',n:'CH'+i+' (AUTO/MAN) switch',label:'AUTO / MAN',g:'side2',what:'Chooses how the level of channel '+i+' is set.',pos:[['AUTO','Automatic'],['MAN','With the AUDIO LEVEL dial']],p:[6,46],k:'audio agc volume'},
{id:'lvl'+i,n:'AUDIO LEVEL (CH'+i+') dial',label:'CH-'+i,g:'side2',what:'Sets the recording level of channel '+i+' by hand, from 0 to 10.',use:'Set the CH'+i+' switch to MAN first. '+(i==1?'If channels 1 and 2 both use the internal microphone, this dial sets both.':'If channels 1 and 2 both use the internal microphone, the CH1 dial sets both.'),p:[6,46],k:'volume gain loud quiet sound',go:G('Audio Input','CH'+i+' Level'),try:[['See the sound status','audio']]}]),
{id:'audiocov',n:'Cover of the audio controls',g:'side2',what:'A see-through cover with a hinge at the bottom. The manual draws it but does not name it. This is our name.',p:[5,6],k:'lid door sound dials'},
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SELECT',g:'side2',what:'Chooses the memory card that records, A or B.',use:'It does not work during playback.',p:[6,34],k:'card media switch'},
{id:'speaker',n:'Built-in speaker',g:'side2',what:'Plays the sound of your recordings.',spec:[['Sound','Mono']],p:[6,34,132],k:'monitor audio loud',go:G('Audio Output','Volume')},
{id:'powerled',n:'POWER indicator',g:'side2',what:'Lights when the camcorder is on.',p:[6,34],k:'lamp'},
{id:'power',n:'POWER switch',label:'POWER',g:'side2',what:'Turns the camcorder on and off.',use:'Set it to off before you connect a battery or the AC adaptor. If the camcorder does not start, take the power away, wait about 30 seconds and try again.',p:[5,17,34],k:'on off start'},
/* cards */
{id:'mediadoor',n:'Card cover',g:'cards',what:'Covers the two card slots. The manual draws it but does not name it. This is our name.',p:6,k:'door lid slot media'},
{id:'doorlatch',n:'Latch of the card cover',g:'cards',what:'Opens the card cover. This is our name too.',p:7,k:'open door'},
...['A','B'].flatMap(s=>[
{id:'card'+s,n:'CFexpress Type A/SD card slot '+s,label:s,g:'cards',open:1,what:'For a CFexpress Type A card or an SDXC card.',use:'The label of a CFexpress card faces left. The label of an SD card faces right, with the cut corner at the bottom.'+(s=='B'?' Your settings also go on the card in this slot.':''),p:[6,26,51].concat(s=='B'?[105]:[]),k:'memory card media storage',go:G('Format Media','Media('+s+')')},
{id:'acc'+s,n:'Access indicator '+s,g:'cards',open:1,what:'Shows what the card in slot '+s+' is doing. Red means busy. Take the card out only when the light is off.',p:[6,26,34,51],k:'lamp led'}]),
/* front */
{id:'mount',n:'E-mount',g:'front',what:'Holds an E-mount lens. An A-mount lens fits with an adaptor. Then you set the iris by hand and focus by hand.',use:'Line up the white marks, put the lens in and turn it clockwise until it clicks.',p:[4,22,131],k:'lens attach change bayonet'},
{id:'lensrel',n:'Lens release button',g:'front',what:'Press and hold it and turn the lens counterclockwise to take it off.',use:'Put the body cap on if you do not fit another lens at once.',p:[4,22],k:'lens remove detach'},
{id:'lockpin',n:'Lens lock pin',g:'front',what:'Belongs to the lock of the lens mount. The manual draws it but does not name it. This is our name.',p:4},
{id:'sensor',n:'Image sensor',g:'front',what:'Full-frame CMOS sensor. It can also use a smaller part of its surface, set with Imager Scan Mode.',spec:[['Size','35 mm full frame'],['Pixels','12.9 million in total, 10.2 million used'],['Base ISO, Cine EI mode','800 and 12800'],['Latitude','15+ stops']],use:'Do not point the camcorder at the sun without a cap.',p:[4,22,131],k:'imager crop super 35',go:G('Rec Format','Imager Scan Mode')},
{id:'contacts',n:'Lens signal contacts',g:'front',what:'Carry the signals between the camcorder and the lens. Do not touch them.',p:4,k:'electronic pins lens not recognised'},
{id:'focussw',n:'FOCUS switch',label:'FOCUS',g:'front',what:'Chooses auto focus or manual focus.',pos:[['AUTO','Auto focus. Needs a lens that supports it'],['MAN','Focus with the lens ring']],use:'If the lens has its own focus switch, set that to AF/MF or AF.',p:[4,37],k:'af mf autofocus sharp blurry',go:G('Focus','Focus Area')},
{id:'pushaf',n:'PUSH AUTO FOCUS button',label:'PUSH AUTO',g:'front',what:'Works while you hold it. In manual focus it gives auto focus. In auto focus it gives manual focus.',use:'Push AF Mode in the menu chooses normal or single-shot auto focus.',p:[4,40],k:'af mf autofocus sharp',go:G('Focus','Push AF Mode')},
{id:'wbset',n:'WB SET button',label:'WB SET',g:'front',what:'Measures the white balance.',use:'Choose memory A or B, fill the picture with something white in the same light, set the brightness and press it. The value goes into that memory.',p:[4,45],k:'white balance awb auto white',go:G('White'),try:[['Press it','wbset']]},
{id:'tallyf',n:'Recording/tally lamp, front',g:'front',what:'Lights while you record. It flashes when the card or the battery is nearly empty.',p:[4,34,114],k:'red light on air',go:G('Tally','Front')},
{id:'tape',n:'Tape measure hook',g:'front',what:'Sits exactly level with the image sensor. Hook a tape measure on it to measure the distance to your subject.',p:4,k:'focus distance film plane'},
/* handle */
{id:'handle',n:'Handle',g:'handle',what:'For carrying the camcorder. It has its own record button, zoom lever, dial and microphone, and the two XLR inputs.',use:'You can take it off. Then cover the connector on the body with the supplied cap. The cap is kept in the underside of the handle.',p:[7,8],k:'grip top carry'},
{id:'hscrews',n:'Handle attachment screws',g:'handle',what:'Two screws that hold the handle. Turn them clockwise to tighten, by hand or with a 4 mm hex wrench.',use:'Check that both are tight, or the handle can come off.',p:8,k:'remove detach knob'},
{id:'hrec',n:'Handle record START/STOP button',g:'handle',what:'Starts and stops recording.',p:[7,34],k:'record',try:[['Press it','rec']]},
{id:'hhold',n:'Handle HOLD switch',label:'HOLD',g:'handle',what:'Locks the controls on the handle.',p:7,k:'lock buttons do nothing'},
{id:'hdial',n:'Handle assignable dial',g:'handle',what:'Sets the iris from the factory. You can give it another job, such as gain or the ND filter.',p:[7,48,49],k:'wheel aperture custom',go:G('Assignable Dial','Handle Dial')},
{id:'hzoom',n:'Handle zoom lever',label:'T W',g:'handle',what:'Zooms a power zoom lens. The harder you press, the faster it goes. You can also choose a fixed speed.',use:'With Clear Image Zoom on, it also works with a lens that has no zoom motor.',p:[7,36,93],k:'power zoom servo tele wide',go:G('Handle Zoom')},
as(7,'handle','Turns the focus magnifier on: 3 times larger, then 6 times, then off.',{pg:7,k:'zoom in sharp focus'}),
as(8,'handle','Opens the direct menu.',{pg:7,k:'quick menu',t:[['Press it','direct']]}),
{id:'msel',n:'Multi selector',g:'handle',what:'Moves in eight directions, and press it to confirm. It works in the menu, the thumbnails and the focus area.',use:'Press and hold it to move the focus area back to the centre.',p:[7,37,64],k:'joystick up down left right cursor navigate d-pad'},
{id:'hmic',n:'Handle internal microphone',g:'handle',what:'Records sound when the handle is on.',spec:[['Type','Stereo, electret condenser, omnidirectional']],p:[7,46,132],k:'mic built-in',go:G('Audio Input','CH1 Input Select')},
{id:'mishoe',n:'Multi-interface shoe',g:'handle',what:'For a shoe microphone, a wireless microphone receiver, or an XLR adaptor for two more channels.',spec:[['Contacts','21 pins']],p:[7,46,47,132],k:'hot shoe uwp wireless audio',go:G('Audio Input','CH3 Input Select')},
{id:'accshoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory, such as a lamp.',use:'It comes off after you slide out the spring and remove four screws.',p:[7,8],k:'cold shoe light mount'},
{id:'hholes',n:'Screw holes on the handle',g:'handle',what:'For accessories.',spec:[['Thread','1/4-20 UNC, screw 6 mm or shorter'],['Distance','25 mm']],use:'There are more on the sides and on the rear of the handle.',p:[7,133],k:'thread mount rig 1/4 inch'},
{id:'hros',n:'Rear viewfinder attachment points',g:'handle',what:'Round toothed places with a screw hole, on both sides of the handle. You can also fit the viewfinder here.',spec:[['Thread','1/4-20 UNC, screw 6 mm or shorter']],p:[7,20,133],k:'rosette move viewfinder back'},
{id:'topholes',n:'Screw holes on top of the body',g:'handle',what:'For accessories. The two rear ones have a toothed ring and also take the viewfinder.',spec:[['Thread','1/4-20 UNC, screw 6 mm or shorter'],['Distance','25 mm lengthwise, 60 mm across']],use:'Two more holes and the handle connector are under the handle.',p:[8,20,133],k:'thread mount rig cage 1/4 inch'},
{id:'topclamp',n:'Cable holder for the viewfinder cable',g:'handle',what:'Keeps the viewfinder cable in place.',p:19,k:'clip clamp'},
{id:'hooks',n:'Strap loops',g:'handle',what:'Loops at the front and the rear of the handle. The manual draws them but does not name them. This is our name.',p:7,k:'belt'},
/* viewfinder, microphone holder */
{id:'vf',n:'Viewfinder with touch panel',g:'vf',what:'Shows the picture, the information and the menu. You can also touch it. Touch control can be switched off in the menu.',spec:[['Screen','LCD, 8.8 cm (3.5 inch), 16:9'],['Pixels','1280 x 720']],use:'Turn the camcorder off before you fit or remove it. The supplied hood clips onto it.',p:[9,10,19,20,132],k:'screen monitor lcd display touch',go:G('Touch Operation')},
{id:'peaking',n:'PEAKING button',label:'PEAKING',g:'vf',what:'Marks the sharp edges in the viewfinder, to help you focus.',p:[9,89],k:'focus assist sharp',go:G('Peaking'),try:[['Press it','peaking']]},
{id:'zebra',n:'ZEBRA button',label:'ZEBRA',g:'vf',what:'Shows stripes on parts of the picture with a chosen brightness.',p:[9,89],k:'exposure overexposed stripes',go:G('Zebra'),try:[['Press it','zebra']]},
as(9,'vf','Shows or hides the video signal monitor: a waveform, a vectorscope or a histogram.',{pg:9,k:'waveform vectorscope histogram scope exposure'}),
{id:'mirror',n:'MIRROR switch',label:'MIRROR',g:'vf',what:'Flips the picture, for example when you look at the viewfinder from the front of the camcorder.',p:[9,20],k:'selfie rotate flip upside down'},
{id:'vfhooks',n:'Attachment hooks for the hood',g:'vf',what:'Hold the supplied viewfinder hood. Hook it on at the top and the bottom, and push the lock plate.',p:20,k:'sun shade lcd hood'},
{id:'vfarm',n:'Viewfinder clamp and arm',g:'vf',what:'Hold the viewfinder. The screen can tilt up, down, forward and backward.',use:'Hold the viewfinder by its body when you move it, not by the hood.',p:[19,20],k:'mount bracket position'},
{id:'vfknob',n:'Locking knob of the viewfinder',g:'vf',what:'Turn it clockwise to lock the viewfinder on its clamp. Loosen it to move or remove the viewfinder.',use:'Tighten it well, or the viewfinder can fall off.',p:[19,20],k:'loose tighten'},
{id:'vfadapt',n:'Viewfinder mounting clamp adaptor',g:'vf',what:'The bracket between the handle and the viewfinder. It fits in steps of 45 degrees.',p:19,k:'rod bracket'},
{id:'vfscrew',n:'Screw of the mounting clamp adaptor',g:'vf',what:'Turn it clockwise to fix the adaptor to the handle.',p:19,k:'tighten'},
{id:'vfcable',n:'Viewfinder cable',g:'vf',what:'Goes from the viewfinder to the viewfinder connector on the body.',p:19,k:'no picture'},
{id:'micholder',n:'Microphone holder',g:'vf',what:'Holds a microphone that you buy separately. Use the spacer of the microphone if it does not sit tight.',p:19,k:'shotgun mic mount clamp'},
{id:'micclamp',n:'Cable holder for the microphone cable',g:'vf',what:'Keeps the microphone cable in place.',p:19,k:'clip clamp'},
...[1,2].map(i=>({id:'input'+i,n:'INPUT'+i+' connector',label:'INPUT '+i,g:'vf',what:'Sound input for a microphone or a mixer.',spec:[['Connector','XLR, 3-pin, female'],['Level in the MIC positions','-30 to -80 dBu']],use:'Set the INPUT'+i+' switch to match what you connect. Then choose INPUT'+i+' as the source of a channel.',p:[7,46,132],k:'audio xlr mic phantom sound in',go:G('Audio Input','CH'+i+' Input Select')})),
...[1,2].map(i=>({id:'in'+i+'sw',n:'INPUT'+i+' (LINE/MIC/MIC+48V) switch',label:'LINE MIC +48V',g:'vf',what:'Tells the camcorder what is connected to INPUT'+i+'.',pos:[['LINE','A mixer or another line source. Also use this when nothing is connected and you hear noise'],['MIC','A dynamic microphone, or one with its own battery'],['MIC+48V','A microphone that needs phantom power']],use:'48 V can damage a device that is not made for it. Check before you connect.',p:[7,46],k:'phantom power microphone hum noise'})),
/* grip side */
{id:'wifi',n:'Wi-Fi antenna',g:'grip',what:'Behind the surface of the body here. There is a second one in the rear corner on the control side.',p:[4,6,56],k:'wireless lan network',go:G('Wireless LAN')},
{id:'airout',n:'Air vent',g:'grip',what:'Lets air through. Do not cover it.',p:4,k:'fan hot ventilation',go:G('Fan Control')},
{id:'vfconn',n:'Viewfinder connector',label:'VF',g:'grip',what:'For the cable of the viewfinder.',spec:[['Connector','40 pins']],use:'The triangle on the plug must be on the outside.',p:[4,19,132],k:'vf no picture'},
{id:'gripjack',n:'Grip remote control connector',g:'grip',what:'For the cable of the supplied grip.',spec:[['Connector','3.5 mm, 4-pole mini jack']],use:'Turn the camcorder off first.',p:[4,20,132],k:'cable handgrip'},
{id:'rosette',n:'Grip remote control attachment',g:'grip',what:'For the supplied grip. Line up the mark on the grip, put it on and turn it slowly counterclockwise until it clicks.',use:'You can also screw a rosette on it, which you buy separately.',p:[4,20,21,22],k:'rosette arm handgrip'},
{id:'griprel',n:'Grip remote control release button',label:'GRIP RELEASE',g:'grip',what:'Belongs to the attachment of the grip.',p:[4,20],k:'remove handgrip'},
{id:'iosw',n:'TC IN/OUT select switch',label:'TC IN / OUT',g:'grip',what:'Turns the TC connector into an input or an output.',pos:[['IN','Timecode comes in'],['OUT','Timecode goes out']],p:[4,34,107],k:'timecode sync jam'},
{id:'nmark',n:'N mark',label:'N',g:'grip',what:'Touch it with an NFC phone to make a wireless connection. First start NFC in the menu.',p:[4,56],k:'nfc smartphone wifi',go:G('Wireless LAN','NFC')},
/* rear */
{id:'battery',n:'Battery pack',g:'rear',what:'Push it in as far as it goes, then slide it down until it locks. The model shows the supplied BP-U35.',spec:[['Types','BP-U35, BP-U60, BP-U60T, BP-U70, BP-U90, BP-U100'],['Running time with the BP-U35','about 105 minutes']],use:'The camcorder does not charge it. Use the supplied BC-CU1 charger. The time is for recording 3840x2160 XAVC-I at 59.94P with a lens and the viewfinder.',p:[7,17,18,131],k:'power accu charge',go:G('Camera Battery Alarm')},
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'rear',what:'Press and hold it, slide the battery up and pull it out.',p:[7,17],k:'remove battery'},
{id:'battatt',n:'Battery pack attachment',g:'rear',what:'The place that holds the battery.',p:[7,17],k:'battery slot'},
{id:'airrear',n:'Air inlet',g:'rear',what:'Lets cooling air in. Do not cover it.',p:7,k:'fan hot'},
{id:'tallyr',n:'Recording/tally lamp, rear',g:'rear',what:'Lights while you record. It flashes with a warning.',p:[7,34,114],k:'red light',go:G('Tally','Rear')},
{id:'usbc',n:'USB-C connector',label:'USB-C',g:'rear',open:1,what:'For a USB cable to a computer or a network connection. It is behind a cover.',spec:[['Type','USB 3.2 Gen 1'],['Use with a computer','Shows the memory cards as a drive']],p:[7,60,108,132],k:'pc mac mass storage lan modem tethering',go:G('Wired LAN')},
{id:'hdmi',n:'HDMI OUT connector',label:'HDMI',g:'rear',what:'Sends the picture to a TV, monitor or recorder.',spec:[['Connector','Type A, 19 pins']],p:[7,106,110,132],k:'video output monitor tv',go:G('Output Format','HDMI')},
{id:'sdi',n:'SDI OUT connector',label:'SDI OUT',g:'rear',what:'Sends the picture to a monitor or recorder. It also gives RAW video to an external recorder.',spec:[['Connector','BNC, 75 ohm'],['Signal','12G-SDI, 6G-SDI, 3G-SDI (Level A/B), HD-SDI']],use:'If the camcorder is on, connect the cable to the other device first.',p:[7,55,106,110,132],k:'video output monitor 4k raw',go:G('Output Format','SDI')},
{id:'tc',n:'TC IN/TC OUT connector',label:'TC',g:'rear',what:'Timecode in or out. The TC IN/OUT switch chooses.',spec:[['Connector','BNC']],use:'To follow another device, set Timecode to Preset and Free Run. After about ten seconds you can take the cable off.',p:[7,107,132],k:'timecode sync jam lock',go:G('Timecode')},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'rear',what:'For a remote control that uses LANC.',spec:[['Connector','2.5 mm, 3-pole']],p:[7,132],k:'lanc zoom focus control'},
{id:'multi',n:'USB/multi connector',label:'MULTI',g:'rear',what:'For a USB cable to a computer.',spec:[['Type','USB 2.0, micro B'],['Use with a computer','Shows the memory cards as a drive']],p:[7,108,132],k:'pc mac mass storage'},
{id:'dcin',n:'DC IN connector',label:'19.5V',g:'rear',what:'For the supplied AC adaptor.',spec:[['Voltage','19.5 V DC (18.0 to 20.5 V)'],['Power use','about 18 W, up to about 36 W at 120 frames with SDI and HDMI in use']],use:'You can connect it while the camcorder runs on the battery.',p:[7,17,18,131,132],k:'mains power supply',go:G('Camera DC IN Alarm')},
{id:'m3',n:'Screw holes for external devices',g:'rear',what:'Small holes to fix other devices.',spec:[['Thread','M3, screw 4 mm or shorter']],p:7,k:'mount cage thread'},
/* underside */
{id:'tripod',n:'Tripod screw holes',g:'base',what:'For a tripod or a tripod plate.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Distance','28 mm'],['Screw length','5.5 mm or shorter']],p:[9,133],k:'mount plate'},
{id:'airbot',n:'Air outlets',g:'base',what:'Let warm air out. Do not cover them.',p:9,k:'fan hot ventilation'},
{id:'ndcap',n:'Round cap for the ND filter',g:'base',what:'Behind this cap is a hole for a screwdriver. If the ND filter is stuck, you can turn it to Clear by hand.',use:'Only for emergencies. Follow the manual exactly, and have the camcorder repaired after it.',p:113,k:'nd filter stuck broken'}];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=114)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Record a first clip','Insert a card, turn the camcorder on and press REC. Press it again to stop.',34,{go:'act:rec'}),
 how('Check and change settings on the status screens','Press MENU. Go up and down through the screens. Press the multi selector to change something on a screen.',[13,16],{go:'act:status'}),
 how('Choose Custom or Cine EI mode','Custom sets the picture while you shoot. In Cine EI you finish the look later. Set it under Base Setting.',[24,77],{go:G('Base Setting','Shooting Mode')}),
 how('Choose the recording format','Open Rec Format and set the frequency, the part of the sensor, the codec and the size.',77,{go:G('Rec Format')}),
 how('Choose the base sensitivity','Use Low or ISO 800 in normal light, and High or ISO 12800 in low light.',42,{go:G('ISO/Gain/EI','Base Sensitivity')}),
 how('Pick a look','In Custom mode, choose a base look. You can save your own look in one of 16 scene files.',[52,53,83],{go:G('Base Look','Select')}),
 how('Load a 3D LUT file','Save a .cube file with 17 or 33 points on the card, put it in slot B and use Base Look > Import. You can load up to 16.',52,{go:G('Base Look','Import')}),
 how('Watch with a LUT in Cine EI mode','LUT On/Off chooses where the LUT is seen: on the outputs, in the viewfinder, or in the recording.',54,{go:G('LUT On/Off')}),
 how('Record on two cards at the same time','Set Simul Rec to On.',[50,78],{go:G('Simul Rec')}),
 how('Go on recording when a card is full','Put a card in both slots. The camcorder changes over by itself. Replace the full card when its light is off.',34),
 how('Record a small proxy file as well','Set Proxy Rec to On. This turns Slow & Quick Motion and Interval Rec off.',51,{go:G('Proxy Rec')}),
 how('Record RAW on an external recorder','Connect the recorder to SDI OUT, choose Cine EI, the FF scan mode and a codec with RAW, and start with the button on the camcorder.',55,{go:G('Rec Format','Codec')}),
 how('Record a time lapse','Set Interval Rec to On, then the interval and the number of frames. No sound is recorded.',[46,50],{go:G('Interval Rec')}),
 how('Use the direct menu','Press the multi-function dial. Turn it to an orange item, press, choose and press again.',48,{go:'act:direct'}),
 how('Choose the focus area','Flexible Spot, Zone or Wide. Move the area with the multi selector and hold it down for the centre.',37,{go:G('Focus','Focus Area')}),
 how('Keep a face or an eye sharp','Choose Face/Eye Priority AF or Face/Eye Only AF. You can also register one face.',[40,41],{go:G('Focus','Face/Eye Detection AF')}),
 how('Make auto focus slower or faster','AF Transition Speed goes from 1 (slow) to 7 (fast). AF Subj. Shift Sens. sets how easily it moves to another subject.',75,{go:G('Focus','AF Transition Speed')}),
 how('Zoom with a lens that has no zoom motor','Set Zoom Type to On (Clear Image Zoom). It goes to 1.5 times in 4K and 2 times in HD, but not with RAW or above 60 frames.',36,{go:G('Zoom')}),
 how('Watch the last recording again','Give Rec Review to an ASSIGN button and press it after you stop. The menu sets how much it plays.',35,{go:G('Rec Review')}),
 how('Change the volume','Set Volume in the Audio menu or on the Audio status screen.',34,{go:G('Audio Output','Volume')}),
 how('Record four channels from XLR','Fit an XLR-K2M or XLR-K3M adaptor on the multi-interface shoe. Set CH3 to Shoe CH1 and CH4 to Shoe CH2.',47,{go:G('Audio Input','CH3 Input Select')}),
 how('Set the timecode','Open Timecode. Set the mode, how it runs and the start value.',[34,85],{go:G('Timecode')}),
 how('Show the text on an external monitor','Turn Output Display on for SDI or HDMI.',[87,106],{go:G('Output Display')}),
 how('Start an external recorder together with the camcorder','Set SDI/HDMI Rec Control. For HDMI, also turn HDMI TC Out on.',[79,106],{go:G('SDI/HDMI Rec Control')}),
 how('Play and edit recordings','Press THUMBNAIL. Pick a clip to play it, or hold MENU to lock, mark, send or delete clips.',[63,64,65],{go:'act:thumb'}),
 how('Connect a phone','Set the user name and password under Access Authentication and set Wireless LAN to Access Point Mode. Then use NFC, WPS or the password.',[56,57],{go:G('Access Authentication')}),
 how('Copy clips to a computer','Connect either USB connector to the computer, turn the camcorder on and choose Execute. Modem and Wired LAN must be off.',108),
 how('Save your settings on a card','Put a card in slot B. All File saves the whole setup and User File saves the User menu.',105,{go:G('All File')}),
 how('Set the clock','Open Clock Set.',99,{go:G('Clock Set')}),
 how('Put everything back to the factory settings','Open All Reset. You can keep the network settings. 3D LUT files that you loaded stay.',[52,99],{go:G('All Reset')})]},
{n:'Grip and hood',what:'Parts that are supplied and are not on the 3D model.',p:9,items:[
 how('Grip: zoom lever','Zooms a power zoom lens.',[9,22,36]),how('Grip: record button','Starts and stops recording.',9),how('Grip: multi selector','Moves in eight directions, and press it to confirm.',[9,37]),
 how('Grip: assignable dial','Sets the iris from the factory.',[9,49],{go:G('Assignable Dial')}),
 how('Grip: ASSIGN 4 button','Focus magnifier, 3 and 6 times.',[9,48],{go:G('Assignable Button','<4>')}),how('Grip: ASSIGN 5 button','Opens the direct menu.',[9,48],{go:G('Assignable Button','<5>')}),how('Grip: ASSIGN 6 button','Has no function from the factory.',[9,48],{go:G('Assignable Button','<6>')}),
 how('Grip: rotation lever','Hold it to change the angle: up to 83 degrees to the rear and 90 degrees to the lens.',[9,21]),
 how('Fit the grip','Turn the camcorder off and plug the cable in. Line up the mark, put the grip on and turn it slowly counterclockwise until it clicks. Put the cable under the slit of the grip.',[20,21]),
 how('Take the grip off','Put the camcorder on a flat surface first and unplug the cable of the grip.',22),
 how('Fit the viewfinder hood','Open the metal clips, hook them on the top and the bottom of the viewfinder, and push the lock plate.',20),
 how('Open the viewfinder hood','Pull the bottom centre towards you and then up.',20)]},
{n:'Warnings',what:'Messages in the viewfinder. The red lamp flashes and you hear a beep in the headphones.',p:114,items:[
 W('E and a code','Something is wrong inside. Turn it off and check cables, devices and cards. If it returns, ask Sony service. If it does not turn off, take the power away.'),W('Battery Near End','The battery is getting low. Charge it soon.'),W('Battery End','The battery is empty and recording is not possible. Change it.'),W('Temperature High','Turn the camcorder off and let it cool down.'),W('Media Temperature High','The CFexpress card is hot. Replace it or let it cool down.'),W('Voltage Low','The power on DC IN is low. Check the source.'),W('Insufficient Voltage','The power on DC IN is too low to record. Use another source.'),
 W('Media Near Full','The card is nearly full.'),W('Media Full','There is no space left. Change the card.'),W('Clips Near Full','You are close to the maximum number of clips.'),W('Clips Full','The card has the maximum number of clips. Change it.'),W('Last Clip Recording','This is the last clip that fits. Get another card ready.'),W('Media Life Near End','The card is nearly worn out. Replace it soon.'),W('Media Life End','The card is worn out. Replace it now.'),
 W('Battery Error','Use another battery.',115),W('Backup Battery End','The backup battery is nearly empty. Charge it.',115),W('Unknown Media','The card is partitioned or has too many clips. Use another card.',115),W('Cannot Use Media, Unsupported File System','Format the card in the camcorder or use another one.',115),W('Media Needs to be Restored','Restore the card.',[33,115]),W('Cannot Record to Media','The card may be damaged. It still plays, so copy it and replace it.',115),W('Cannot Use Media','The card may be damaged. Replace it.',115),W('Recording Halted or Playback Halted','A card error. If it returns, replace the card.',115),W('Media Reached Rewriting Limit','The card is worn out. Make a copy and replace it now.',115),
 W('Fan Stopped','Disconnect the power, keep it away from heat and ask Sony service.',115),W('Lens I/F Error','Check how the lens is fitted. If it returns, give Sony service the code.',115),W('This Multi Term. acc is not supported','The only accessory that works there is the supplied grip.',115),W('Failed','No network address was received. Check the DHCP server.',115),W('Cannot add auto upload job','The list of uploads is full. Clear the jobs that you do not need.',115),W('Not found, with a network name','Check the network settings.',115),W('Authentication Failed, with a network name','Check the password.',115),W('An IP address conflict has occurred','Change the address by hand or change the router.',115)]},
{n:'Problems',what:'What Sony says to check first.',p:112,items:[
 how('It does not turn on','Fit a charged battery or connect the AC adaptor. If you connected power with the switch on, turn it off, take the power away and wait about 30 seconds.',[17,112]),how('It turns off while you work','The battery is empty. Change it.',112),how('The battery empties very fast','It is very cold, the battery was not full, or it is worn out.',112),
 how('It does not start recording','The card is full or needs to be restored.',[33,112]),how('There is no sound','Turn the AUDIO LEVEL dials up. In Slow & Quick Motion and Interval Rec no sound is recorded.',[46,112]),how('The sound is distorted','Turn the AUDIO LEVEL dials down.',112),how('The sound has a lot of noise','Turn the AUDIO LEVEL dials up and set the MIC Reference of the input.',[90,112],{go:G('Audio Input','INPUT1 MIC Reference')}),
 how('A clip does not play','Its name was changed, a computer is using it, or another device recorded it.',112),how('A clip is not in the thumbnail screen','The screen shows only clips in the recording format that you have selected now.',63,{go:G('Rec Format')}),how('The computer does not see the camcorder','Unplug the USB cable and plug it in again. Then restart the computer and follow the steps in order.',112),how('A phone cannot connect','Check the wireless settings and the IP address, and go closer.',113,{go:G('Wireless LAN')}),how('You cannot log in to the camcorder','Check the user name and password.',113,{go:G('Access Authentication')}),how('A file upload fails','Check the user name and password of the server, or find a better signal.',113,{go:G('File Transfer')}),
 how('The ND filter does not move','There is an emergency method with a screwdriver through a hole in the underside. Follow the manual exactly, and have the camcorder repaired after it.',113),how('Auto iris does nothing','Set the Auto Iris switch on the lens to AUTO. An A-mount lens has no auto iris here.',42)]},
...Object.entries({Shooting:'Exposure, colour, focus and slow motion.',Project:'Recording formats, special recording and buttons.','Paint/Look':'The look of the picture in Custom mode, and LUT files.','TC/Media':'Timecode, clip names and cards.',Monitoring:'Outputs and what the viewfinder shows.',Audio:'Sound inputs and listening.',Thumbnail:'Mark, send and delete clips.',Technical:'Lamps, zoom, lens and warnings.',Network:'Wi-Fi, LAN and file transfer.',Maintenance:'Language, clock, reset and version.'}).map(([m,w])=>({n:m,what:w,p:MENU[m][0].p,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:g.t+'|0',opts:g.i.length>12?g.i.length+' settings: '+g.i.slice(0,12).map(i=>i.n).join(', ')+' and more':g.i.map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return(g.i.length>1?i.n:'')+(o?(g.i.length>1?': ':'')+o:'')}).filter(Boolean).join('. ')}))}))];
/* ---------- model. Scale: 1 unit = 30 mm. Sizes from the dimension drawing on p. 133 (153 mm body, 258 mm with handle, 228 mm high, 143 mm wide with the microphone holder).
   Positions are measured in its five views. The front face comes from the drawing on p. 4 and Sony's three-quarter picture. The viewfinder comes from the rear and top pictures.
   X, H and Z turn millimetres (behind the front foot, above the base, out from the lens axis to the control side) into model units.
   ox, oh: control side view. gx, gh: grip side view. tx, tz: top view. rz, rh: rear view. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-62)/30,H=m=>m/30-4.1,Z=m=>m/30,LC=72;
const ox=q=>(q-799)/6.5,oh=q=>(1602-q)/6.49,gx=q=>(1171-q)/7.09,gh=q=>(1742-q)/7.09,tx=q=>9+(q-895)/6.48,tz=q=>(q-626)/6.6,rz=q=>(585-q)/7.43,rh=q=>(1747-q)/7.27;
function build(k,id){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#303235',.72,.1),HAN=M('#1c1d1f',.7),DARK=M('#0b0c0d',.72),SAT=M('#191a1c',.5,.2),RUB=M('#0d0e0f',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#282a2d',.48,.2),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#b8321a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0a02a',dim='#cfd3d4';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline in pixels of the operator's side picture, from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[X(ox(x)),H(oh(y)),(r||0)/195]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
 const RG=k.face(null,'rear',0,0,0),FF=k.face(null,'front',0,0,0),LF=k.face(null,'left',0,0,0),RS=k.face(null,'right',0,0,0);
 /* fr, barm: outline [out from the lens axis, height, corner] in mm, seen from the front or the rear, carried from x0 to x1 */
 const fr=(pts,x0,x1,m,b=.05,par=FF,hole)=>{const f=a=>a.map(([z,h,r])=>[Z(z),H(h),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,-X(x1))};
 /* pr: solid from rings [z mm, [[x,h],...]] with flat faces */
 const pr=(R,m)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(...p)),P=R.map(([z,p])=>p.map(([x,h])=>[X(x),H(h),Z(z)])),n=P[0].length;for(let r=0;r<P.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(P[r][i],P[r][j],P[r+1][i]);q(P[r][j],P[r+1][j],P[r+1][i])}for(const r of[P[0],P.at(-1)])T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])));return add(sc,mesh(v,[...Array(v.length/3).keys()],m))};
 /* open: wall between rings, without end caps */
 const open=(R,m)=>{const v=[],n=R[0].pts.length,q=(r,i)=>[r.x,...r.pts[i%n]];for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=q(R[r],i),b=q(R[r],i+1),c=q(R[r+1],i),d=q(R[r+1],i+1);v.push(...a,...c,...b,...b,...c,...d)}return mesh(v,[...Array(v.length/3).keys()],m)};
 /* vext: outline seen from the top [x mm, z mm, corner mm], from height h0 to h1 */
 const vext=(pts,h0,h1,m,b=.04,par=sc,hole)=>{const g=plane([0,0,0],[1,0,0],[0,1,0],par),f=a=>a.map(([x,z,r])=>[X(x),-Z(z),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(g,k.ext(s,mm(h1-h0),m,b),0,0,H(h0))};
 /* skin: smooth surface through sections [x mm, [[z,h],...]] */
 const skin=(S,m,nr=72,nx=48)=>{const C=S.map(([x,p])=>new T.CatmullRomCurve3(p.map(([z,h])=>new T.Vector3(x,h,z)),true,'catmullrom',.45).getPoints(nr).slice(0,-1)),pos=[],idx=[],L=[];
  for(let j=0;j<nr;j++)L.push(new T.CatmullRomCurve3(C.map(c=>c[j]),false,'catmullrom',.4).getPoints(nx));
  for(let i=0;i<=nx;i++)for(let j=0;j<nr;j++){const p=L[j][i];pos.push(X(p.x),H(p.y),Z(p.z))}
  for(let i=0;i<nx;i++)for(let j=0;j<nr;j++){const a=i*nr+j,b=i*nr+(j+1)%nr;idx.push(a,b,a+nr,b,b+nr,a+nr)}
  for(const [i,f] of[[0,0],[nx,1]]){const c=pos.length/3,s=i*nr;let q=[0,0,0];for(let j=0;j<nr;j++)for(let v=0;v<3;v++)q[v]+=pos[(s+j)*3+v]/nr;pos.push(...q);for(let j=0;j<nr;j++){const a=s+j,b=s+(j+1)%nr;f?idx.push(c,a,b):idx.push(c,b,a)}}
  return add(sc,mesh(pos,idx,m))};
 /* put something on a surface: shoot a ray from o (x mm, h mm, z mm) */
 const RC=new T.Raycaster;
 const hit=(objs,o,d)=>{objs=[objs].flat();sc.updateMatrixWorld(true);RC.set(new T.Vector3(X(o[0]),H(o[1]),Z(o[2])),new T.Vector3(...d).normalize());const h=RC.intersectObjects(objs,true)[0];if(!h)throw Error('no surface at '+o);const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.dot(RC.ray.direction)>0)n.negate();return{p:h.point,n}};
 const on=(objs,o,d,ax,obj,up=0,n)=>{const h=hit(objs,o,d),g=plane(h.p.toArray(),ax,n||h.n.toArray());add(g,obj,0,0,up);return g};
 const lathe=(pr,m,seg=96)=>{const g=new T.LatheGeometry(pr.map(([x,r])=>new T.Vector2(mm(r),X(x))),seg);g.rotateZ(-A/2);const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return add(sc,o,0,H(LC),0)};
 /* small parts */
 const pb=(r,o={})=>{const g=new T.Group,m=o.m||SAT;g.add(k.ring(r*1.22,r,.03,o.e||BLK));g.add(k.cyl(r*.96,.05,m,{top:r*.88}));if(o.s)add(g,k.text(o.s,{h:o.h||r*.8}),0,0,.054);if(o.dot)add(g,k.cyl(r*.18,.01,WHT),0,0,.05);return g};
 const oval=(w,h,s,o={})=>{const g=new T.Group;g.add(k.frame(w+.05,h+.05,.03,.03,(h+.05)/2,BLK));g.add(k.rbox(w,h,.055,h/2,SAT,.012));if(s)add(g,k.text(s,{h:o.h||.055}),0,0,.058);return g};
 const pill=(w,h,at=0,hor=1,m=LEV)=>{const g=new T.Group,L=hor?w:h,S=hor?h:w,r=S/2,q=(L-S*.95)/2*at;g.add(k.rbox(w,h,.02,r,HOLE,0));g.add(k.frame(w+.045,h+.045,.035,.026,r+.022,SAT));const n=new T.Group;n.add(hor?k.rbox(S*.95,h*.82,.09,.04,m,.015):k.rbox(w*.82,S*.95,.09,.04,m,.015));add(n,hor?k.box(.014,h*.55,.006,WHT):k.box(w*.55,.014,.006,WHT),0,0,.09);add(g,n,hor?q:0,hor?0:q,.012);if(!hor){g.userData.nub=n;g.userData.h=(L-S*.95)/2*.9}return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.02,m,{seg:20}));add(g,k.cyl(r*.5,.006,HOLE,{seg:6}),0,0,.017);return g};
 const thread=(r,d=.02)=>{const g=new T.Group;g.add(k.cyl(r*.98,.01,HOLE));g.add(k.ring(r*1.3,r,d,DSIL));add(g,k.ring(r*.98,r*.82,.008,DSIL),0,0,.008);return g};
 const stick=(r)=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.04,BLK));g.add(k.cyl(r*.92,.05,SAT,{top:r*.86}));add(g,k.cyl(r*.5,.05,RUB,{top:r*.56}),0,0,.05);add(g,k.ring(r*.56,r*.4,.012,SAT),0,0,.1);return g};
 const rec=(r)=>{const g=new T.Group;g.add(k.ring(r*1.55,r*1.05,.05,SAT));const l=new T.Group;add(l,k.rbox(r*.7,r*.55,.07,.03,LEV,.015),r*1.55,0,0);for(let i=-1;i<2;i++)add(l,k.box(.012,r*.4,.01,BLK),r*1.55+i*r*.16,0,.07);g.add(l);g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.2,.008,M('#c22a33',.45,.1)),0,0,.075);return g};
 const doors=[];
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,z,h,o)=>add(TG,o,-Z(z),-X(x),H(h)),L=(x,h,z,o)=>add(LF,o,X(x),H(h),Z(z)),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(z)),RP=(z,h,x,o)=>add(RG,o,-Z(z),H(h),X(x)),F=(z,h,x,o)=>add(FF,o,Z(z),H(h),-X(x));
 const LS=(x,h,R,obj,s=1)=>{const a=Math.asin((h-LC)/R);return add(plane([X(x),H(LC)+Math.sin(a)*mm(R),s*Math.cos(a)*mm(R)],[s,0,0],[0,Math.sin(a),s*Math.cos(a)]),obj)};
 const ribs=(g,x,w,r,n,d,m,f=.6)=>{for(let i=0;i<n;i++){const a=i/n*2*A,b=k.box(mm(w),mm(2*A*r/n*f),d,m);b.position.set(X(x),H(LC)+Math.sin(a)*mm(r),Math.cos(a)*mm(r));b.rotation.x=-a;g.add(b)}};
 /* small silver-centred button, as on the camcorder */
 const bt=(r=.085)=>{const g=new T.Group;g.add(k.ring(r*1.35,r*1.02,.03,BLK));g.add(k.cyl(r,.05,DSIL,{top:r*.9}));return g},dk=(r=.11)=>{const g=new T.Group;g.add(k.ring(r*1.2,r,.02,BLK));g.add(k.cyl(r*.97,.04,SAT,{top:r*.9}));return g};
 {
 const s2=a=>a.map(([x,y,r])=>[ox(x),oh(y),r]),bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc,r=.03)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),r,m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0));
 const lab=(x,y,t,z=47,h=.075,c=dim)=>L(ox(x),oh(y),z+.05,k.text(t,{h,color:c}));
 const cir=(r,n=72)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*2*A)*r,LC+Math.sin(i/n*2*A)*r]);
 /* ===== central body ===== */
 const CORE=[[-34,3.4],[39,3.4,1],[39,24.6],[47,24.6],[47,116,15],[-34,116]];
 fr(CORE,10.5,30,BODY,.04,FF,cir(24.4));fr(CORE,29,91,BODY,.02);
 fr([[37,26],[47,26],[47,7,3],[43,4,2],[37,4]],10.5,30,BODY,.05);
 /* grip side: front block, lip above the vents, floor, rear block */
 fr([[-32,115],[-51,115,11],[-51,1.4,3],[-32,1.4]],10.5,38.5,BODY,.07);
 bx(38,85,-38,-33,110.5,116,BODY,.03);bx(38,85,-40,-33,3.4,8,BODY,.03);
 const GR=[[-20,116],[-37.5,116,2],[-48.6,113,9],[-48.6,8,3],[-45.5,3,2],[-20,3]];
 fr(GR,106.8,132.4,BODY,.03);fr([[-20,116],[-38.4,116,2],[-42,112,4],[-42,3],[-20,3]],84,107,BODY,.02);
 slab([[1440,1000],[1492,1000],[1492,1582],[1405,1582,60],[1405,1130]],-48.6,-40,BODY,.05);
 /* rear pod on the control side: rounded at the rear, notched for the card door */
 const arc=(cx,cy,r,a0,a1,n=9)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
 const xr=z=>{const t=Math.max(0,Math.min(1,(z-27)/20));return 154-21*(1-Math.sqrt(1-t*t*.999))},ht=z=>{const t=Math.max(0,(z-34)/13);return 116-15*(1-Math.sqrt(1-Math.min(1,t*t)*.999))};
 const pod=(z,lo)=>{const x=xr(z),t=ht(z),R=23*(x-126)/28+.5,b=lo?3.4:24.6,rb=lo?Math.min(24,x-128):1;return[[90,b],[90,t],...arc(x-R,t-R,R,A/2,0).map(([a,c])=>[a,Math.max(c,92.6)]),[128,92.6],[128,31.2],[x,31.2],...arc(x-rb,b+rb,rb,0,-A/2).map(([a,c])=>[a,Math.min(c,31)])]};
 pr([26,31,35,39].map(z=>[z,pod(z,1)]),BODY);pr([39,40.5,42,43.5,45,46,46.7,47].map(z=>[z,pod(z,0)]),BODY);
 /* rear frame around the battery */
 const SO=[[100,3.4],[100,116],...arc(131.5,92,24,A/2,0),...arc(130.5,28,25,0,-A/2),[126,1]],ck=(a,b)=>{const s=rs(SO.map(([x,h])=>[X(x),H(h)]));return add(sc,k.ext(s,mm(b-a),BODY,.05),0,0,Z(a))};ck(21,26);ck(-26,-21);
 {const s=rs([[112,101],[112,116],...arc(131.5,92,24,A/2,.38),[153.4,100.7]].map(([x,h])=>[X(x),H(h)]));add(sc,k.ext(s,mm(43),BODY,.02),0,0,Z(-21.5))}
 bx(91,113,-21.4,21.4,3.4,116,DARK,0);bx(112,113.4,-21,21,3.4,101,HOLE,0);
 slab([[1520,1512],[1625,1512,4],[1640,1545,4],[1622,1602,3],[1520,1602]],-21.2,21.2,BODY,.03);for(const z of[-15.7,15.7])RP(z,7.3,130.2,scr(.05));
 for(const z of[-20.6,19])for(const h of[67,32])bx(120,143,z,z+1.6,h-3,h+3,DARK);
 /* battery BP-U35 */
 {const g=new T.Group;sc.add(g);const bh=13.6+34.75,xb=142;add(g,k.rbox(mm(29),mm(69.5),mm(41.5),.1,SAT,.04),X(xb-14.5),H(bh),Z(-20.75));const f=k.face(g,'rear',X(xb),H(bh),0);add(f,k.rbox(mm(26),mm(62),.012,.05,M('#1b1d20',.5),.003),mm(2),mm(1),0);add(f,k.rbox(mm(5.4),mm(56),.014,.02,M('#2f7f9c',.5,.1),.003),mm(11.4),mm(4),0);add(f,k.ring(mm(3.8),mm(3.3),.006,WHT),mm(2),mm(16),.012);add(f,k.cyl(mm(1.7),.01,WHT),mm(2),mm(16),.012);const t=k.text('CHECK',{h:.075});t.rotation.z=A/2;add(f,t,mm(1.8),mm(6),.016);for(let i=0;i<4;i++)add(f,k.cyl(.02,.01,LEV,{seg:12}),mm(2),-mm(6+i*4.2),.012);add(f,k.frame(mm(3.6),mm(18),.006,.008,.02,WHT),mm(2),-mm(12.3),.012);const e=k.text('F',{h:.08}),e2=k.text('E',{h:.08});e.rotation.z=e2.rotation.z=A/2;add(f,e,mm(5.6),-mm(5),.016);add(f,e2,mm(5.6),-mm(20),.016);add(f,k.frame(mm(8),mm(8.4),.02,.03,.03,DARK),mm(1),-mm(30),0);add(f,k.text('▽',{h:.13,color:'#8a8f92'}),mm(1),-mm(30),.01);P('battery',g,{zoom:8,n:[1,.1,0],at:[X(xb),H(bh),0]})}
 {const g=new T.Group;add(g,k.rbox(mm(20.6),mm(10.6),mm(7),.1,SAT,.02),0,0,-mm(6));add(g,k.text('BATT\nRELEASE',{h:.085,color:'#8a8f92'}),-mm(1),-mm(.4),mm(1)+.004);P('battrel',RP(10.4,95.3,149,g),{press:1,zoom:7})}
 {const g=new T.Group;add(g,k.rbox(mm(17),mm(9),.02,.04,HOLE,0));for(let i=0;i<4;i++)add(g,k.box(mm(1.2),mm(8),.06,BLK),mm(-6+i*4),0,.02);P('airrear',RP(-11,92,116,g),{zoom:7})}
 P('battatt',(()=>{const g=new T.Group;for(const s of[-1,1])add(g,k.box(mm(1.6),mm(60),mm(2),LEV),s*mm(19.6),0,0);return RP(0,50,143,g)})(),{zoom:7,at:[mm(19.6),0,mm(1)]});
 {const g=plane([X(149.6),H(107.6),0],[0,0,-1],[1,.72,0]),l=new T.Group;add(l,k.rbox(mm(14.6),mm(1.8),.03,mm(.9),M('#6b6e72',.3,.1),.008));g.add(l);P('tallyr',l,{zoom:7})}
 /* top plate with its screw holes */
 const TP=[[13,25],[22,25,4],[37,36.4,6],[91,36.4,8],[103,24,8],[112,16,6],[122,18,5],[130,25,3],[132,25]];
 vext([...TP.map(([x,z,r])=>[x,-z,r]).reverse(),...TP],115.6,116.6,BODY,.012);
 {const g=new T.Group;sc.add(g);const t=plane([0,H(116.6),0],[1,0,0],[0,1,0],g);for(const z of[-30,30]){for(const x of[39,64,89]){const o=add(t,thread(mm(3.1)),X(x),-Z(z),0);o.scale.z=.6}add(t,k.cyl(.055,.006,HOLE),X(80),-Z(z),0);for(const x of[47.6,55.4])add(t,k.rbox(mm(3),mm(.9),.006,.01,HOLE,0),X(x),-Z(z),0);add(t,k.cyl(.03,.006,HOLE),X(51.6),-Z(z),0);
   const r=new T.Group;r.add(k.cyl(mm(8.4),mm(1.6),DARK,{seg:60}));add(r,k.ring(mm(4.2),mm(3.1),mm(2),DSIL),0,0,0);for(let i=0;i<8;i++){const a=i*A/4;const q=add(r,k.rbox(mm(2.6),mm(1.9),.012,.03,HOLE,0),Math.cos(a)*mm(6.2),Math.sin(a)*mm(6.2),mm(1.6));q.rotation.z=a}add(r,k.cyl(mm(3),.012,HOLE),0,0,mm(1.6));add(t,r,X(115),-Z(z),0)}
  P('topholes',g,{zoom:9,n:[0,1,.3],at:[X(64),H(117),Z(30)]})}
 for(const[x,z]of[[27,-19],[27,19],[128.6,19]])D(x,z,116.6,scr(.06));
 /* tape measure hook, exactly above the sensor plane */
 {const g=new T.Group;add(g,k.cyl(mm(4),mm(2),DSIL,{top:mm(3)}));add(g,k.cyl(mm(1.5),mm(6),SIL,{seg:24}),0,0,mm(2));add(g,k.cyl(mm(3),mm(1.8),SIL,{seg:32}),0,0,mm(7));P('tape',D(26.8,-44,112.5,g),{zoom:6})}
 /* clip for the viewfinder cable */
 {const g=new T.Group;add(g,k.rbox(mm(9),mm(8),mm(4),.03,SAT,.02));for(const s of[-1,1])add(g,k.rbox(mm(1.6),mm(8),mm(8),.02,SAT,.01),s*mm(3.7),0,0);add(g,k.rbox(mm(3),mm(8),mm(1.4),.02,SAT,.01),-mm(2.6),0,mm(7.2));add(g,scr(.045),0,0,mm(4));P('topclamp',D(51,-29,116.8,g),{zoom:7,at:[mm(3.7),0,mm(8.2)]})}

 /* ===== front and lens mount ===== */
 {const cy=(r,x0,x1,m,o)=>add(FF,k.cyl(mm(r),mm(x1-x0),m,{seg:120,...o}),0,H(LC),-X(x1)),rn=(r,ri,x0,x1,m,par=FF)=>add(par,k.ring(mm(r),mm(ri),mm(x1-x0),m),0,H(LC),-X(x1));
  rn(35.6,29.7,9.1,11,BODY);
  {const g=new T.Group;sc.add(g);const f=k.face(g,'front',0,0,0);rn(29.9,23.6,8.8,11.4,M('#d8d9d6',.25,.9),f);for(const a of[1.62,3.72,5.85]){const s=new T.Shape;s.absarc(0,0,mm(23.8),a-.42,a+.42,false);s.absarc(0,0,mm(22),a+.4,a-.4,true);add(f,k.ext(s,mm(1.6),DSIL,.006),0,H(LC),-X(11.6))}rn(29.9,23.6,11.4,18,DARK,f);
   for(const a of[.66,2.4,3.12,3.86,5.58,-.12])add(f,scr(.06,DSIL),Math.cos(a)*mm(26.8),H(LC)+Math.sin(a)*mm(26.8),-X(8.8));add(f,k.cyl(mm(1.5),.008,WHT),mm(18.6),H(LC)+mm(19.2),-X(8.8));P('mount',g,{zoom:8,az:-.1,n:[-1,0,0],at:[X(8.8),H(LC+26.8),0]})}
  P('lockpin',F(-20.4,LC-17.4,8.8,k.cyl(mm(1.2),mm(1.6),SIL,{seg:20})),{zoom:6});
  F(0,LC,28.6,k.cyl(mm(24.2),.02,BLK));F(0,LC,28,k.rbox(mm(40),mm(32),.03,.03,DARK,.008));
  {const g=new T.Group,c=k.screen(mm(36),mm(24),512,(x,w,h)=>{const q=x.createLinearGradient(0,0,w,h*.4);q.addColorStop(0,'#6a4a9c');q.addColorStop(.45,'#2f58a8');q.addColorStop(1,'#1f6b4e');x.fillStyle=q;x.fillRect(0,0,w,h)});g.add(k.rbox(mm(37.4),mm(25.4),.02,.01,BLK,0));add(g,c,0,0,.024);P('sensor',F(0,LC,26.9,g),{zoom:7})}
  {const g=new T.Group,s=new T.Shape,a=A*1.5;s.absarc(0,0,mm(22.6),a-.72,a+.72,false);s.absarc(0,0,mm(18.4),a+.72,a-.72,true);add(g,k.ext(s,mm(4),SAT,.01),0,0,0);for(let i=0;i<10;i++){const q=a-.55+i*.122;add(g,k.cyl(mm(.55),.03,GOLD,{seg:12}),Math.cos(q)*mm(20.4),Math.sin(q)*mm(20.4),mm(4))}add(FF,g,0,H(LC),-X(20));P('contacts',g,{zoom:6,n:[0,.1,1],at:[0,-mm(20.4),mm(4)]})}}
 {const g=new T.Group;add(g,k.ring(mm(8),mm(5.6),mm(2),BODY));add(g,k.rbox(mm(8.6),mm(10.4),mm(4.6),mm(3.6),SAT,.03));P('lensrel',F(-34.7,59.4,10.5,g),{press:1,zoom:6})}
 {const g=new T.Group;add(g,k.rbox(mm(6),mm(1.7),.02,mm(.8),M('#85898c',.35,.1),.006));add(g,k.frame(mm(6.2),mm(1.9),.014,.01,mm(.9),BLK));P('tallyf',F(-39.5,105,10.5,g),{zoom:6})}
 F(38,38,10.5,scr(.05));
 {const g=new T.Group;g.add(k.ring(mm(6.8),mm(5),.07,BODY));g.add(k.cyl(mm(4.8),.06,BLK,{top:mm(4.5)}));P('wbset',F(39.5,18.6,10.5,g),{press:1,zoom:6});F(39.5,28,10.46,k.text('WB SET',{h:.085,color:dim}))}
 /* foot */
 vext([[.2,-25.6,10],[.2,25.6,10],[14,25.6],[14,-25.6]],0,7,BODY,.08);vext([[9,-26],[9,26],[78.6,26],[78.6,-26]],0,4,BODY,.03);vext([[86,-26],[86,26],[126,26],[126,-26]],0,4,BODY,.03);

 /* ===== control side: raised block ===== */
 const CB=[[44,100.6],[52,100.2,5],[56.7,96.5,5],[56.7,41,4],[52,37.6,4],[44,37.4]],mh=65.4,mz=51.7;
 fr(CB,23,68.6,BODY,.02);
 fr([[44,100.6],[52,100.2,5],[56.7,96.5,5],[56.7,76.4,2],[44,76.4]],10,23.4,BODY,.05);fr([[44,54.6],[56.7,54.6,2],[56.7,41,4],[52,37.6,4],[44,37.4]],10,23.4,BODY,.05);bx(17,23.4,43,50,54,77,DARK,0);
 vext([[68.4,44],[68.4,56.7],[77.8,47.6],[77.8,44]],39.6,98.6,BODY,.02);
 bx(78,86.4,46,47.02,37.4,100.8,M('#26282a',.75,.1),0);
 {/* dial and its rounded housing */
  add(LF,(()=>{const g=new T.Group,c=k.mesh(new T.CylinderGeometry(mm(9.9),mm(9.9),mm(10.5),48),BODY);c.rotation.z=A/2;g.add(c);const s=k.mesh(new T.SphereGeometry(mm(9.9),40,28),BODY);s.scale.x=.8;s.position.x=mm(5.2);g.add(s);return g})(),X(28.4),H(mh),Z(mz));
  const g=new T.Group;g.add(k.cyl(mm(8.4),mm(13),SAT,{seg:60}));for(let i=0;i<44;i++)for(let j=0;j<7;j++){const t=i/44*2*A,b=k.box(.028,.028,mm(1.2),SAT);b.position.set(Math.cos(t)*mm(8.5),Math.sin(t)*mm(8.5),mm(1.6+j*1.45));b.rotation.z=t+A/4;g.add(b)}add(g,k.ring(mm(8.6),mm(5.8),.03,SAT),0,0,mm(13));add(g,k.cyl(mm(5.6),.05,SAT,{top:mm(5.2)}),0,0,mm(13));P('mfdial',F(mz,mh,23,g),{turn:1,press:1,zoom:7,az:.7,n:[.6,.1,1]})}
 {const g=new T.Group;g.add(k.cyl(mm(3.8),.01,HOLE));g.add(k.ring(mm(4.4),mm(3.8),.02,SAT));add(g,k.rbox(mm(6),mm(2.6),.08,.02,SAT,.012),0,mm(.8),.01);add(g,k.box(mm(4.6),.012,.004,WHT),0,mm(.8),.09);P('focussw',F(50.4,84,10,g),{zoom:6});F(50.2,95.4,9.96,k.text('FOCUS\nAUTO',{h:.075,color:dim}));F(50.4,77.8,9.96,k.text('MAN',{h:.06,color:dim}));for(const s of[-1,1])F(55,84+s*1.2,9.96,k.cyl(.012,.004,WHT,{seg:10}))}
 const rb=r=>{const g=new T.Group;g.add(k.ring(mm(r+.9),mm(r+.1),.025,SAT));g.add(k.cyl(mm(r),.06,BLK,{top:mm(r-.3)}));return g},pl=(w=11.6,h=4.8)=>{const g=new T.Group;g.add(k.frame(mm(w+1.8),mm(h+1.8),.03,.03,mm(h/2+.8),SAT));g.add(k.rbox(mm(w),mm(h),.06,mm(h/2-.1),BLK,.015));return g};
 P('pushaf',F(50.2,46,10,rb(3.3)),{press:1,zoom:6});F(49.6,52.4,9.96,k.text('PUSH AUTO',{h:.058,color:dim}));
 /* flat face */
 const z1=56.7,B=(x,y,o,z=z1)=>L(ox(x),oh(y),z,o);
 {const g=new T.Group;g.add(k.rbox(mm(9.6),mm(16),.012,.06,DARK,0));g.add(k.frame(mm(11.6),mm(17.8),.03,.04,.1,SAT));P('ndpos',B(945,1050,g),{zoom:6});for(const[s,t,c]of[[1,'ND ON','+'],[-1,'CLEAR','−']]){const b=new T.Group;b.add(k.rbox(mm(8.6),mm(6.4),.06,.04,BLK,.015));s>0&&add(b,k.text(t,{h:.062,color:YEL}),0,s*.05,.064);add(b,k.text(c,{h:.12}),0,-s*.045,.064);add(g,b,0,s*mm(4.5),.012)}{const l=new T.Group;l.add(k.rbox(mm(7),mm(2.2),.006,.02,BLK,0));add(l,k.text('CLEAR',{h:.062,color:YEL}),0,0,.008);add(g,l,0,-mm(6),.074);P('ndled',l,{zoom:5})}add(g,k.box(mm(8.6),mm(1.2),.045,SAT),0,0,.012);lab(945,972,'ND\nPRESET',z1,.07)}
 {const g=new T.Group;g.add(k.frame(mm(8.6),mm(8.6),.02,.025,.04,SAT));g.add(k.rbox(mm(7.6),mm(7.6),.008,.03,HOLE,0));add(g,k.rbox(mm(2.4),mm(6.4),.08,.02,SAT,.01),-mm(1),0,.008);add(g,k.box(.014,mm(5),.004,WHT),-mm(1),0,.089);P('ndsw',B(1043,1019,g),{zoom:6});for(const s of[-1,1]){B(1043+s*6,987,k.cyl(.012,.004,WHT,{seg:10}));B(1043+s*28,979,k.box(.2,.012,.004,WHT))}}
 P('ndauto',B(1043,1087,pl(9.6,4.2)),{press:1,zoom:6});lab(1043,1057,'ND AUTO',z1,.07,YEL);
 {const g=new T.Group;g.add(k.frame(mm(14),mm(18),.03,.05,.08,SAT));g.add(k.rbox(mm(17),mm(8),.02,.05,SAT,0));g.add(k.rbox(mm(11.4),mm(16),.024,.04,HOLE,0));const w=k.wheel(mm(8.6),mm(9.8),{m:BLK});w.position.z=-mm(4);g.add(w);g.userData.turn=w.userData.turn;P('nddial',B(1150,1050,g),{turn:1,zoom:6});lab(1150,972,'ND\nVARIABLE',z1,.072,YEL)}
 P('iris',B(1150,1180,pl(13.6,5)),{press:1,zoom:6});lab(1150,1140,'IRIS',z1,.085);
 {const g=rb(3.6);add(g,k.rbox(mm(2),mm(5),.03,.02,SAT,.01),-mm(5.8),0,0);P('cancel',B(955,1290,g),{press:1,zoom:6});lab(925,1254,'CANCEL/\nBACK',z1,.064)}
 P('thumb',B(1044,1290,rb(3.6)),{press:1,zoom:6});lab(1044,1250,'THUMBNAIL',z1,.066);
 {const g=pl(13.4,5.2);add(g,k.text('MENU',{h:.085}),0,0,.064);P('menu',B(1151,1290,g),{press:1,zoom:6});lab(1156,1250,'– FULL MENU',z1,.066)}
 /* slope with buttons 1 to 3 and DISPLAY */
 const nb=(r,s,h)=>{const g=new T.Group;g.add(k.ring(r*1.3,r*1.02,.04,SAT));g.add(k.cyl(r,.06,BLK,{top:r*.92}));if(s)add(g,k.text(s,{h:h||r*1.05}),0,0,.064);return g};
 const CO=(y,t=.5)=>plane([X(68.4+9.4*t),H(oh(y)),Z(56.7-9.1*t)],[9.4,0,-9.1],[9.1,0,9.4]);
 for(const[i,y,s]of[['asg1',1030,'1'],['asg2',1113,'2'],['asg3',1198,'3']]){const b=nb(mm(3.6),s);CO(y).add(b);P(i,b,{press:1,zoom:6})}
 {const b=nb(mm(3.6),'');CO(1288).add(b);P('display',b,{press:1,zoom:6})}add(CO(985),k.text('S&Q',{h:.08,color:dim}),0,0,.002);add(CO(1250),k.text('DISPLAY',{h:.066,color:dim}),0,0,.002);add(CO(1156),k.box(.13,.012,.004,WHT),0,0,0);
 {const g=new T.Group;g.add(k.rbox(mm(1.6),mm(4),.02,mm(.8),HOLE,0));g.add(k.frame(mm(1.8),mm(4.2),.02,.012,mm(.9),SAT));P('intmic',L(ox(1346),oh(1156),47.02,g),{zoom:6})}

 /* controls on the rounded upper edge */
 const sn=[0,.7,.72],SL=(x)=>plane([X(x),H(111.4),Z(42.5)],[1,0,0],sn);
 {const g=new T.Group;g.add(k.ring(mm(6),mm(4.7),.07,SAT));g.add(k.cyl(mm(4.6),.05,BLK,{top:mm(4.3)}));add(g,k.text('REC',{h:.095,color:'#c8322c'}),0,0,.055);SL(26.7).add(g);P('rec',g,{press:1,zoom:7})}
 {const g=new T.Group;g.add(k.ring(mm(5),mm(3.9),.06,SAT));g.add(k.cyl(mm(3.9),.012,HOLE));add(g,k.cyl(mm(1.7),.08,SAT,{top:mm(1.5)}),-mm(1),0,.012);SL(49.7).add(g);P('hold',g,{zoom:6});add(SL(39.6),k.text('HOLD\n→',{h:.075,color:dim}),0,0,.02)}
 {const g=new T.Group;g.add(k.ring(mm(4.9),mm(3.8),.06,SAT));g.add(k.cyl(mm(3.7),.05,BLK,{top:mm(3.4)}));const f=new T.Shape;f.moveTo(-.055,-.07);f.lineTo(-.055,.07);f.lineTo(.07,.06);f.lineTo(.045,.02);f.lineTo(.065,-.02);f.lineTo(-.03,-.012);f.lineTo(-.03,-.07);add(g,k.ext(f,.006,WHT,0),0,0,.05);SL(64.8).add(g);P('clipflag',g,{press:1,zoom:6})}

 /* row below the block */
 for(const[i,x,t]of[['gain',1046,'ISO/GAIN'],['wb',1153,'WHT BAL'],['shutter',1260,'SHUTTER']]){P(i,B(x,1406,pl(12.4,4.6),47),{press:1,zoom:6});lab(x,1375,t,47,.075)}add(LF,k.box(.12,.01,.006,WHT),X(ox(1153)),H(oh(1406)),Z(47)+.06);
 /* block with the two switches and the headphone jack */
 fr([[37,25.4],[50,25.2,3],[53.4,22.4,3],[53.4,12.6,4],[47,6,3],[37,4]],27,79,BODY,.1);
 B(1121,1476,k.frame(mm(36.4),mm(10.6),.03,.03,.06,SAT),53.4);B(1121,1476,k.box(.02,mm(10.6),.03,SAT),53.4);
 const tog=()=>{const g=new T.Group;g.add(k.frame(mm(3.4),mm(7),.02,.02,mm(1.6),SAT));g.add(k.rbox(mm(2.6),mm(6.2),.008,mm(1.2),HOLE,0));add(g,k.cyl(mm(.95),.13,SIL,{top:mm(.7),seg:20}),0,mm(1),.008);return g};
 P('gainsw',B(1057,1481,tog(),53.4),{zoom:6});P('wbsw',B(1154,1481,tog(),53.4),{zoom:6});for(const[x,y,t]of[[1078,1465,'• L'],[1078,1481,'• M'],[1078,1497,'• H'],[1175,1465,'• B'],[1175,1481,'• A'],[1194,1497,'• PRESET']])lab(x,y,t,53.4,.058);
 {const g=new T.Group;g.add(k.cyl(mm(6),mm(3),SAT));add(g,k.ring(mm(4),mm(2.4),.06,SIL),0,0,mm(3));add(g,k.cyl(mm(2.4),.01,HOLE),0,0,mm(3));add(g,k.ring(mm(2.4),mm(1.75),.03,GOLD),0,0,mm(3)+.01);P('phones',RP(46.4,16.6,79,g),{zoom:7,az:-.5})}
 /* audio panel under its cover */
 const zA=47;B(1498,1143,k.rbox(mm(32),mm(42),.012,.09,DARK,0),zA);
 const sws=()=>{const g=new T.Group;g.add(k.frame(mm(4.8),mm(6.6),.02,.014,.03,SAT));g.add(k.rbox(mm(4),mm(5.8),.01,.02,HOLE,0));const n=new T.Group;n.add(k.rbox(mm(3.4),mm(2.6),.05,.02,SAT,.01));add(n,k.box(mm(2.4),.012,.004,WHT),0,0,.052);add(g,n,0,mm(1.2),.01);return g},dl=()=>{const g=new T.Group;g.add(k.ring(mm(7.6),mm(6.8),.02,SAT));g.add(k.cyl(mm(6.6),.07,BLK,{top:mm(6.4)}));for(let i=0;i<=10;i++){const a=-A/2-.65-i*(2*A-1.3)/10;add(g,k.cyl(.013,.004,WHT,{seg:10}),Math.cos(a)*mm(5.2),Math.sin(a)*mm(5.2),.07)}add(g,k.text('5',{h:.065}),0,mm(3.8),.076);add(g,k.text('0',{h:.065}),mm(3.6),-mm(3.6),.076);add(g,k.text('10',{h:.065}),-mm(3.4),-mm(3.8),.076);return g};
 for(const[n,y]of[[1,1081],[2,1198]]){P('ch'+n+'am',B(1432,y,sws(),47.4),{zoom:6});P('lvl'+n,B(1522,y,dl(),47.4),{turn:1,zoom:6});lab(1432,y-30,'AUTO',47.4,.052);lab(1432,y+30,'MAN',47.4,.052);lab(1573,y-52,'CH-'+n,47.4,.056);lab(1522,y-54,'▼',47.4,.035);for(const s of[-6,6])B(1456,y+s,k.cyl(.012,.004,WHT,{seg:10}),47.4)}
 {const h0=oh(1283),g=k.group(sc,0,H(h0+1),Z(49)),c=new T.Group;g.add(c);const m=new T.MeshStandardMaterial({color:'#9aa4a8',transparent:true,opacity:.16,roughness:.15,metalness:.1,depthWrite:false});add(c,k.rbox(mm(32.6),mm(42),.03,.1,m,.004),X(ox(1498)),mm(21),mm(.6));add(c,k.frame(mm(32.8),mm(42.2),.05,.03,.1,SAT),X(ox(1498)),mm(21),mm(.4));add(c,k.rbox(mm(12.6),mm(5),mm(1.6),.05,BODY,.02),X(ox(1463)),mm(43),mm(.4));add(c,k.rbox(mm(32.6),mm(2.4),mm(1.8),.03,BODY,.02),X(ox(1498)),0,-mm(.6));P('audiocov',c,{zoom:7,n:[0,0,1],at:[X(ox(1498)),mm(43),mm(2)]});doors.push(f=>g.rotation.x=f*2.1)}
 P('slotsel',B(1577,1371,rb(3.7),47),{press:1,zoom:6});lab(1577,1325,'SLOT\nSELECT',47,.068);
 {const g=new T.Group;g.add(k.rbox(mm(7.4),mm(1.4),.012,mm(.6),HOLE,0));add(g,k.rbox(mm(3),mm(1),.012,.01,HOLE,0),0,-mm(1.2),0);P('speaker',B(1424,1401,g,47),{zoom:6})}
 {const l=k.rbox(mm(.9),mm(2.4),.03,mm(.4),M('#58c46a',.4,.1),.004);P('powerled',B(1590,1434,l,47),{zoom:5})}
 {const g=new T.Group;g.add(k.frame(mm(18),mm(8.4),.03,.035,.13,SAT));g.add(k.rbox(mm(16),mm(6.4),.008,.1,HOLE,0));add(g,k.rbox(mm(6.6),mm(5.4),.08,.03,SAT,.012),0,0,.008);add(g,k.box(.014,mm(4),.004,WHT),0,0,.09);P('power',L(ox(1598),oh(1518),39,g),{zoom:7,el:-.2});L(ox(1524),oh(1512),39.05,k.text('|',{h:.09,color:dim}));L(ox(1672),oh(1512),39.05,k.text('⏻',{h:.1,color:dim}));for(const s of[-1,1])L(ox(1598+s*5),oh(1480),39,k.cyl(.012,.004,WHT,{seg:10}))}

 /* ===== cards ===== */
 bx(126,131,26,46,31,92.6,DARK,0);bx(128,139,26,38,31.4,92.4,DARK,.02);
 for(const[s,h]of[['A',77.6],['B',46.4]]){const g=new T.Group;g.add(k.rbox(mm(3),mm(25),.012,.03,HOLE,0));g.add(k.frame(mm(4),mm(26),.03,.014,.04,SAT));P('card'+s,RP(31,h,139,g),{zoom:6});const l=k.rbox(mm(1.6),mm(2.6),.03,.01,M('#7d8184',.35,.1),.006);P('acc'+s,RP(35.6,h+(s=='A'?6:-6),139,l),{zoom:5});RP(28,h,139.04,(()=>{const g=new T.Group;g.add(k.rbox(mm(2.6),mm(4),.006,.02,WHT,0));add(g,k.text(s,{h:.085,color:'#111',w:800}),0,0,.01);return g})())}
 {const hx=X(128),hz=Z(47),g=k.group(sc,hx,0,hz),w=new T.Group;g.add(w);const zs=Array.from({length:12},(_,i)=>47-i*21/11),out=zs.map(z=>[Math.max(128.2,xr(z)-.1),z]),pts=[[128.2,46.9],...out,[151.4,26],...zs.slice().reverse().map(z=>[Math.max(128.4,xr(z)-2.6),Math.max(26,z-1.8)]),[128.4,45]];const o=vext(pts,31.6,92.2,BODY,.0);sc.remove(o.parent);o.parent.position.set(-hx,0,-hz);w.add(o.parent);
  /* window strips and latch on the part that faces the rear */
  const f=k.face(w,'rear',X(xr(34))-hx+.0,0,-hz);const tilt=plane([X(150.6)-hx,0,Z(34)-hz],[.45,0,-1],[1,0,.45],w);const q=(y0,y1,wd,o)=>add(tilt,o,0,H((rh(y0)+rh(y1))/2),0);
  add(tilt,k.rbox(mm(8.2),mm(39.6),.03,.1,GLOSS,.01),0,H(rh(1296)),0);for(const y of[1198,1394])add(tilt,k.rbox(mm(7.2),mm(12),.02,.06,M('#6f757a',.25,.3),.004),0,H(rh(y)),.02);
  const c=new T.Group;c.add(k.rbox(mm(7.4),mm(14.4),.05,.03,SAT,.01));for(let i=-1;i<2;i++)add(c,k.box(mm(.8),mm(13),.05,BLK),i*mm(1.6),0,.05);add(tilt,c,0,H(rh(1296)),.02);P('doorlatch',c,{zoom:7});add(tilt,k.text('A',{h:.1}),0,H(rh(1228)),.05);add(tilt,k.text('B',{h:.1}),0,H(rh(1364)),.05);{const t=k.text('CFexpress A / SD',{h:.075,color:dim});t.rotation.z=-A/2;add(tilt,t,mm(6.6),H(rh(1296)),.012)}
  add(w,k.text('4K',{h:.17,color:'#8d9295'}),X(133.4)-hx,H(88.6),.012).visible=false;P('mediadoor',w,{zoom:8,n:[.4,0,1],at:[X(134)-hx,H(62),.05]});doors.push(f=>g.rotation.y=-f*1.35)}
 /* USB-C under its cover */
 {const g=new T.Group;g.add(k.rbox(mm(9.4),mm(21),.02,.06,HOLE,0));const u=k.usbc?k.usbc():k.rbox(mm(3.2),mm(8.6),.05,mm(1.5),DSIL,.01);u.rotation.z=k.usbc?A/2:0;add(g,u,0,mm(1),.02);P('usbc',RP(31,18.4,146,g),{zoom:7});const q=k.group(RG,-Z(31),H(8),X(147.4)),c=new T.Group;q.add(c);add(c,k.rbox(mm(9.4),mm(21.4),.07,.07,SAT,.02),0,mm(10.6),0);add(c,k.rbox(mm(7.4),mm(3.8),.05,.04,SAT,.015),0,mm(18),.06);const tx2=k.text('USB-C',{h:.06,color:'#8a8f92'});tx2.rotation.z=A/2;add(c,tx2,0,mm(9),.075);doors.push(f=>q.rotation.x=f*2.3)}
 /* ===== grip side ===== */
 /* vents */
 {const g=new T.Group;sc.add(g);const c=k.screen(mm(46),mm(102),1024,(x,w,h)=>{x.fillStyle='#0a0b0c';x.fillRect(0,0,w,h);x.strokeStyle='#26282a';x.lineWidth=5;const r=22;for(let j=0;j*r*1.5<h+r;j++)for(let i=0;i*r*1.74<w+r;i++){const a=i*r*1.74+(j%2)*r*.87,b=j*r*1.5;x.beginPath();for(let q=0;q<6;q++){const t=q*A/3+A/6;x[q?'lineTo':'moveTo'](a+Math.cos(t)*r,b+Math.sin(t)*r)}x.closePath();x.stroke()}});
  add(k.face(g,'right',0,0,0),c,-X(61),H(59.5),Z(34)+.02);for(let i=0;i<16;i++)add(g,k.box(mm(46),mm(1.9),mm(5.4),BODY),X(61),H(12+i*6.5),-Z(37)-mm(1.4));P('airout',g,{zoom:9,n:[.2,.1,-1],at:[X(74),H(90),-Z(41)]})}
 /* attachment for the grip */
 {const g=new T.Group,m=41.7,h=62;add(RS,k.cyl(mm(25.6),mm(15),BODY,{seg:96}),-X(m),H(h),Z(35));g.add(k.ring(mm(25),mm(20.6),.03,SAT));g.add(k.cyl(mm(20.6),.02,DARK,{seg:80}));for(const a of[1.62,3.7,5.8]){const s=new T.Shape;s.absarc(0,0,mm(20.4),a-.6,a+.6,false);s.absarc(0,0,mm(18.6),a+.6,a-.6,true);add(g,k.ext(s,.05,SAT,.01),0,0,.02)}
  g.add(k.cyl(mm(17),.045,BLK,{seg:72}));add(g,k.ring(mm(6.2),mm(3.3),.05,SAT),0,0,.045);add(g,k.cyl(mm(3.2),.01,HOLE),0,0,.046);for(let i=0;i<4;i++)add(g,k.cyl(mm(2.2),.06,DSIL,{seg:24}),Math.cos(i*A/2)*mm(12.8),Math.sin(i*A/2)*mm(12.8),.045);for(const s of[-1,1])add(g,k.cyl(mm(1.3),.012,HOLE,{seg:20}),s*mm(8.4),-s*mm(8.4),.046);for(const a of[0,1,2,3,4,5])add(g,scr(.045),Math.cos(a*A/3+A/2)*mm(23),Math.sin(a*A/3+A/2)*mm(23),.03);add(g,k.cyl(mm(1.2),.01,WHT),mm(22),mm(6),.03);P('rosette',Q(m,h,50.4,g),{zoom:8});for(const y of[90.6,33.4])Q(34.7,y,51,scr(.05))}
 {const g=new T.Group;bx(37,53,-46,-38,23.6,38,BODY,.03);g.add(k.frame(mm(10.8),mm(6.2),.03,.03,.06,SAT));g.add(k.rbox(mm(9.4),mm(5),.07,.05,BLK,.015));P('griprel',Q(46.7,29.5,46,g),{press:1,zoom:6});add(RS,k.text('GRIP RELEASE',{h:.058,color:dim}),-X(46.7),H(25.2),Z(46)+.004)}
 P('wifi',(()=>{const g=new T.Group;g.add(k.rbox(mm(15),mm(15),.006,.08,BODY,0));add(g,k.frame(mm(7),mm(3.4),.004,.01,.03,LEV),0,0,.006);add(g,k.text('Wi-Fi',{h:.055,color:'#8a8f92'}),0,0,.01);return Q(22,20,51,g)})(),{zoom:8});
 /* viewfinder connector, tilted, and the grip jack in the recess below */
 {const e=plane([X(95.5),H(91),-Z(42)],[-.55,-.835,0],[.0,0,-1]),g=new T.Group;add(g,k.rbox(mm(28),mm(14),mm(4),.06,BODY,.03));add(g,k.frame(mm(22),mm(9),.05,.024,.04,SAT),0,0,mm(4));add(g,k.rbox(mm(21),mm(8),.01,.03,HOLE,0),0,0,mm(4));add(g,k.rbox(mm(16),mm(2.2),.06,.01,BLK,.005),0,0,mm(4));e.add(g);P('vfconn',g,{zoom:6,xray:1});add(RS,k.text('VF',{h:.08,color:dim}),-X(91),H(107),Z(42.05))}
 Q(88.4,gh(1095),42,scr(.05));
 {const g=new T.Group;g.add(k.ring(mm(4.8),mm(3.2),.06,SAT));g.add(k.cyl(mm(3.2),.012,HOLE));add(g,k.ring(mm(3),mm(2),.03,GOLD),0,0,.012);P('gripjack',Q(gx(512),gh(1419),42,g),{zoom:6})}
 {const g=new T.Group;g.add(k.frame(mm(7),mm(11.4),.03,.03,.08,SAT));g.add(k.rbox(mm(5.8),mm(10.2),.008,.05,HOLE,0));add(g,k.rbox(mm(5),mm(5.6),.06,.03,SAT,.012),0,mm(1.4),.008);add(g,k.box(mm(3.6),.014,.004,WHT),0,mm(1.4),.07);P('iosw',Q(gx(405),gh(1353),48.6,g),{zoom:6});add(RS,k.text('IN •\nOUT •',{h:.062,color:dim}),-X(115.4),H(55),Z(48.65));add(RS,k.text('TC',{h:.075,color:dim}),-X(125),H(54),Z(48.65))}
 {const g=new T.Group;g.add(k.rbox(.13,.15,.008,.02,WHT,0));add(g,k.text('N',{h:.1,color:'#222',w:800}),0,0,.012);P('nmark',Q(109,39,48.6,g),{zoom:6})}
 for(const[t,h]of[['HDMI',96],['SDI OUT',74],['REMOTE',39],['MULTI',30],['19.5V',20]])add(RS,k.text(t,{h:.075,color:dim}),-X(125),H(h),Z(48.65));
 /* ===== connector panel: recessed and turned a little to the grip side ===== */
 {const a=[132.4,-47.6],b=[138.6,-26],d=[b[0]-a[0],0,b[1]-a[1]],n=[21.6,0,-6.2],len=Math.hypot(d[0],d[2]);
  vext([[120,-26],[120,-47.6],[132.4,-47.6],[138.6,-26]],8,108,DARK,.02);
  const CP=(z,h,o,u=.02)=>{const t=(z+47.6)/21.6;return add(plane([X(a[0]+d[0]*t),H(h),Z(z)],[-d[0],0,-d[2]],n),o,0,0,u)};
  CP(-36.8,58,k.rbox(mm(20.4),mm(97),.02,.12,SAT,.004),0);CP(-36.8,46.6,k.box(mm(20),.012,.024,BLK),0);
  const RC1=slab;slab([[1640,860],[1662,870,8],[1662,1560,8],[1640,1575]],-48.6,-46.8,BODY,.03);
  {const g=new T.Group;g.add(k.rbox(mm(5.8),mm(15.4),.03,.05,DSIL,.01));g.add(k.rbox(mm(4.4),mm(13.8),.034,.04,HOLE,0));add(g,k.box(mm(1.4),mm(11),.05,BLK),0,0,.03);P('hdmi',CP(-33,95.9,g),{zoom:6})}
  const bnc=(r,l,nut)=>{const g=new T.Group;g.add(k.cyl(nut,.07,SIL,{seg:6}));add(g,k.cyl(nut*.84,.04,DSIL,{seg:48}),0,0,.07);g.add(k.ring(r,r*.8,l,SIL));add(g,k.cyl(r*.8,.02,WHT,{seg:36}),0,0,l*.45);add(g,k.cyl(r*.14,l*.5,GOLD,{seg:16}),0,0,l*.45);for(const s of[-1,1])add(g,k.box(mm(1.6),mm(1.6),mm(1.8),SIL),0,s*(r+mm(.5)),l*.72);return g};
  P('sdi',CP(-36.4,74,bnc(mm(5.4),mm(12.5),mm(8))),{zoom:6});P('tc',CP(-36.8,55.3,bnc(mm(5),mm(11.5),mm(6.2))),{zoom:6});
  const jk=(R,r)=>{const g=new T.Group;g.add(k.ring(mm(R),mm(r),.06,SAT));g.add(k.cyl(mm(r),.01,HOLE));add(g,k.ring(mm(r),mm(r*.74),.03,GOLD),0,0,.01);return g};
  P('remote',CP(-31.4,40.6,jk(2.9,1.5)),{zoom:6});
  {const g=new T.Group;g.add(k.rbox(mm(3.4),mm(8.2),.04,.03,DSIL,.01));g.add(k.rbox(mm(2.3),mm(7),.044,.02,HOLE,0));add(g,k.box(mm(.6),mm(5),.05,BLK),0,0,.02);P('multi',CP(-32.4,29.3,g),{zoom:6})}
  {const g=new T.Group;g.add(k.ring(mm(4.9),mm(3.3),.08,SAT));g.add(k.cyl(mm(3.3),.01,HOLE));add(g,k.cyl(mm(.9),.07,SIL,{seg:20}),0,0,.01);P('dcin',CP(-33.4,15.6,g),{zoom:6})}
  for(const[z,h]of[[-29,106],[-40,106],[-34,83.6],[-41,41],[-29,17+6]])CP(z,h,scr(.045));
  {const g=new T.Group;for(const[z,h]of[[-44.6,104],[-44.6,84],[-44.6,65],[-44.6,34],[-44.6,23]])add(g,k.cyl(mm(1.3),.01,HOLE,{seg:20}),-mm((z+44.6)),mm(h-84),0);P('m3',CP(-44.6,84,g),{zoom:7,at:[0,0,.02]})}}

 /* ===== handle ===== */
 const HO=[[880,851,40],[606,690,80],[553,600,40],[545,460],[573,292],[690,345,10],[848,400,10],[1400,404,24],[1602,635,70],[1640,705,40],[1602,785,50],[1560,851,4]],HI=[[650,655,60],[648,540,60],[692,512,50],[750,522,40],[830,562,60],[1190,530,30],[1330,530,80],[1490,690,60],[1500,750,50],[1445,786,60],[880,786,30],[765,708,40],[700,690,40]];
 {const g=new T.Group;sc.add(g);slab(HO,-15,15,HAN,.08,HI,g);P('handle',g,{zoom:13,n:[.1,.2,1],at:[X(60),H(181),Z(15)]})}
 const HT=e=>[[122,300],[150,288],[315,270],[573,290],[690,345],[e,345+(e-690)*.35],[e,345+(e-690)*.35+42],[520,378],[300,378],[280,413],[165,413],[130,390]];
 pr([[-20.6,s2(HT(800))],[-15,s2(HT(850))],[15,s2(HT(850))],[22,s2(HT(810))]],HAN);pr([[-27,s2([[592,302],[690,345],[738,362],[738,392],[600,385]])],[-14,s2([[540,290],[690,345],[850,401],[850,440],[540,385]])]],HAN);
 const TS=(x,z,o,up=0)=>{const f=x<-35,h=f?205.2-(x+74.5)/39.7*3:201.5-(x+34.8)*.3735;return add(plane([X(x),H(h),Z(z)],[0,0,-1],f?[0,1,0]:[.35,.9367,0]),o,0,0,up)};
 {const g=new T.Group;g.add(k.rbox(mm(29),mm(22),.05,.2,SAT,.02));const c=k.screen(mm(26),mm(18),512,(x,w,h)=>{x.fillStyle='#1b1c1e';x.fillRect(0,0,w,h);x.fillStyle='#050506';for(let j=0;j*8<h;j++)for(let i=0;i*9<w;i++){x.beginPath();x.arc(i*9+(j%2)*4.5,j*8,2.6,0,7);x.fill()}});add(g,c,0,0,.054);P('hmic',TS(-89.4,.6,g),{zoom:7})}
 {const g=new T.Group;g.add(k.rbox(mm(21),mm(21),mm(2),.05,SAT,.02));add(g,k.rbox(mm(18),mm(16),.012,.02,HOLE,0),0,0,mm(2)-.004);for(const s of[-1,1]){add(g,k.box(mm(1.2),mm(17),mm(1.6),SIL),s*mm(9.6),0,mm(2));add(g,k.box(mm(3.4),mm(17),.02,SIL),s*mm(8.3),0,mm(3.6))}add(g,k.box(mm(15),mm(6),.02,SIL),0,mm(5.4),mm(2.1));add(g,k.cyl(mm(2.4),.02,DSIL,{seg:24}),0,-mm(1),mm(2.1));P('mishoe',TS(-60.5,1.2,g),{zoom:7})}
 {const g=new T.Group;g.add(k.rbox(mm(15),mm(15),.03,.08,SAT,.01));add(g,k.ring(mm(5.4),mm(4.4),.05,LEV),0,0,.03);add(g,k.cyl(mm(4.3),.06,BLK,{top:mm(4)}),0,0,.03);add(g,k.cyl(mm(1),.008,M('#c22a33',.45,.1)),0,0,.09);P('hrec',TS(-31,-17,g),{press:1,zoom:6})}
 {const g=new T.Group;g.add(k.rbox(mm(9.6),mm(20),.02,.08,HOLE,0));const w=k.wheel(mm(9),mm(3),{m:BLK});w.rotation.z=0;w.position.z=-mm(5);g.add(w);g.userData.turn=w.userData.turn;P('hdial',TS(-30,-1.6,g),{turn:1,zoom:6})}
 {const g=new T.Group;g.add(k.frame(mm(9),mm(20),.03,.03,.08,SAT));g.add(k.rbox(mm(8),mm(19),.01,.07,HOLE,0));add(g,k.rbox(mm(7),mm(15),mm(3.4),.08,SAT,.06),0,mm(1.4),0);add(g,k.text('T',{h:.07,color:'#8a8f92'}),0,mm(6),mm(3.4)+.01);add(g,k.text('W',{h:.07,color:'#8a8f92'}),0,-mm(4),mm(3.4)+.01);P('hzoom',TS(-30,14,g),{zoom:6})}
 for(const[i,z]of[['7',1],['8',-12]])P('asg'+i,TS(-12.6,z,nb(mm(3),i)),{press:1,zoom:6});
 {const g=new T.Group;g.add(k.rbox(mm(6),mm(4),.02,.03,HOLE,0));add(g,k.rbox(mm(3.4),mm(3.2),.09,.02,SAT,.015),mm(.8),0,.01);P('hhold',TS(-20,-22,g),{zoom:6});add(TS(-20.6,-14.6,new T.Group),k.text('HOLD ↓',{h:.06,color:dim}),0,0,.01)}
 {const g=stick(mm(5.2));for(let i=0;i<12;i++)add(g,k.cyl(.012,.012,LEV,{seg:8}),Math.cos(i*A/6)*mm(1.6),Math.sin(i*A/6)*mm(1.6),.1);P('msel',TS(1,-5,g),{press:1,zoom:6})}
 {const g=new T.Group;for(const x of[31.7,57])add(g,(()=>{const q=new T.Group;q.add(k.ring(mm(4.8),mm(3.4),.02,DSIL));q.add(k.cyl(mm(3.3),.012,HOLE));return q})(),-Z(0),-X(x)+X(44),0);P('hholes',D(44,0,184.9,g),{zoom:8,at:[0,X(44)-X(31.7),.03]})}
 {const g=new T.Group;g.add(k.rbox(mm(18),mm(24),mm(1.6),.03,SAT,.01));for(const s of[-1,1]){add(g,k.box(mm(1.6),mm(24),mm(4.4),SAT),s*mm(8.4),0,mm(1.6));add(g,k.box(mm(4),mm(24),mm(1.2),SAT),s*mm(7.2),0,mm(4.8))}add(g,k.box(mm(10),mm(21),.02,LEV),0,0,mm(1.6));add(g,k.text('↓',{h:.3,color:'#4a4d50'}),0,0,mm(1.6)+.024);P('accshoe',D(79,0,184.6,g),{zoom:7})}
 const RO=(par,o={})=>{const g=new T.Group;g.add(k.cyl(mm(8.6),mm(1.6),DARK,{seg:60}));for(let i=0;i<8;i++){const a=i*A/4;const q=add(g,k.rbox(mm(2.6),mm(1.9),.012,.03,HOLE,0),Math.cos(a)*mm(6.1),Math.sin(a)*mm(6.1),mm(1.6));q.rotation.z=a}add(g,k.ring(mm(4),mm(3.1),.06,DSIL),0,0,mm(1.4));add(g,k.cyl(mm(3),.012,HOLE),0,0,mm(1.6));return g};
 P('hros',L(ox(1365),oh(482),15,RO()),{zoom:7});Q(gx(552),gh(517),15,RO());
 {const e=plane([X(112),H(164.5),0],[0,0,-1],[231,202,0]);const q=new T.Group;q.add(k.ring(mm(4.6),mm(3.2),.02,DSIL));q.add(k.cyl(mm(3.1),.012,HOLE));e.add(q);RP(0,133.5,121.6,scr(.05))}
 {const g=new T.Group;sc.add(g);for(const x of[27,76.8]){const d=plane([X(x),H(125.8),0],[1,0,0],[0,1,0],g);const c=k.cyl(mm(14),mm(7),SAT,{seg:80});d.add(c);for(let i=0;i<36;i++){const a=i/36*2*A,b=k.box(mm(1.3),mm(1.4),mm(6),BLK);b.position.set(Math.cos(a)*mm(14),Math.sin(a)*mm(14),mm(.6));b.rotation.z=a;d.add(b)}add(d,k.cyl(mm(4),.02,DARK),0,0,mm(7));add(d,k.cyl(mm(2.3),.01,HOLE,{seg:6}),0,0,mm(7)+.02)}P('hscrews',g,{turn:0,zoom:9,n:[0,.6,1],at:[X(27),H(131),Z(13)]})}
 {const lp=(par,x,h,z,dx,w)=>{const s=rs([[0,-w/2,.05],[dx,-w/2,.12],[dx,w/2,.12],[0,w/2,.05]]);s.holes.push(rs([[dx*.42,-w/2+.12,.04],[dx*.8,-w/2+.12,.04],[dx*.8,w/2-.12,.04],[dx*.42,w/2-.12,.04]].map(p=>p),0,T.Path));const o=k.ext(s,mm(5),HAN,.02);o.rotation.x=-A/2;const q=k.group(par,X(x),H(h),Z(z));q.add(o);return q};const g=new T.Group;sc.add(g);lp(g,124,134.6,-14,.36,.42);const f=lp(g,-16,187,21,.24,.62);f.rotation.y=-A/2;P('hooks',g,{zoom:9,n:[.6,.4,-.6],at:[X(133),H(138),Z(-14)]})}

 /* ===== sound inputs under the handle head ===== */
 fr([[14,192],[14,154,5],[-29.6,152,3],[-42.6,188.4,4],[-36,193,4],[-14,197]],-89,-30,HAN,.12);
 {const u=[-13,-36.4],l=Math.hypot(...u),nz=36.4/l,nh=13/l,XP=(x,t)=>plane([X(x),H(152+36.4*t),Z(-29.6-13*t)],[-1,0,0],[0,-nh,-nz]),tq=h=>(h-152)/36.4;
  for(const[i,x]of[[1,gx(1504)],[2,gx(1674)]]){const g=new T.Group,r=mm(10.7);g.add(k.ring(r,r*.93,.09,SIL));g.add(k.cyl(r*.93,.02,HOLE));add(g,k.cyl(r*.76,.1,BLK),0,0,0);for(const[px,py]of[[-.37,-.02],[.37,-.02],[0,-.37]]){add(g,k.cyl(r*.13,.012,HOLE,{seg:16}),px*r,py*r,.1);add(g,k.ring(r*.17,r*.12,.012,GOLD),px*r,py*r,.1)}const p=k.rbox(mm(9.6),mm(4.4),.07,.06,SIL,.015);add(g,p,0,mm(12.4),0);add(g,k.text('PUSH',{h:.055,color:'#333'}),0,mm(12.4),.075);for(const[a,b]of[[-1,1],[1,-1]])add(g,scr(.075),a*mm(9.8),b*mm(9.3),0);const e=XP(x,tq(171.4));e.add(g);P('input'+i,g,{zoom:7});
   const s=new T.Group;s.add(k.frame(mm(7),mm(3.8),.02,.02,mm(1.8),SAT));s.add(k.rbox(mm(6.2),mm(3),.008,mm(1.4),HOLE,0));add(s,k.cyl(mm(1.1),.1,SAT,{top:mm(.9)}),mm(1.6),0,.008);XP(x,tq(157.6)).add(s);P('in'+i+'sw',s,{zoom:6});add(XP(x,tq(162)),k.text(i+'  •••',{h:.055,color:dim}),0,0,.004);add(XP(x,tq(154.6)),k.text('LINE MIC +48V',{h:.05,color:dim}),0,0,.004)}}
 {const g=new T.Group;add(g,k.rbox(mm(13),mm(9),mm(2),.03,SAT,.01));for(const s of[-1,1])add(g,k.rbox(mm(2),mm(9),mm(8),.02,SAT,.01),s*mm(5.4),0,0);add(g,k.rbox(mm(6),mm(9),mm(1.6),.02,SAT,.01),-mm(3),0,mm(6.4));const e=plane([X(-46.6),H(152.4),Z(-20)],[1,0,0],[0,-1,0]);e.add(g);P('micclamp',g,{zoom:7,n:[0,.75,.35],xray:1})}
 /* ===== microphone holder ===== */
 {const g=new T.Group;sc.add(g);const G=k.face(g,'front',0,0,0),cz=-57.9,ch=210.3,x0=-77,x1=-36;
  add(G,k.ring(mm(17.3),mm(14.4),mm(x1-x0),SAT),Z(cz),H(ch),-X(x1));for(const a of[.72,2.42,3.86,5.56])for(const x of[-70,-43])add(G,k.cyl(mm(2.4),mm(6),RUB,{seg:16}),Z(cz)+Math.cos(a)*mm(13.8),H(ch)+Math.sin(a)*mm(13.8),-X(x+3));
  add(G,k.ext(rs([[-31.2,212.5,3],[-31,205.6,2],[-40,203],[-44.4,214],[-47.6,224.4]].map(([z,h,r])=>[Z(z),H(h),(r||0)/30])),mm(x1-x0),SAT,.04),0,0,-X(x1));add(G,k.cyl(mm(1.2),mm(x1-x0+.6),SIL,{seg:16}),Z(-33),H(210.3),-X(x1)-.01);
  add(G,k.ext(rs([[-31.4,205.4],[-27,194],[-40.6,188],[-41,193],[-46.4,198.6,2],[-44,204]].map(([z,h,r])=>[Z(z),H(h),(r||0)/30])),mm(x1-x0-2),SAT,.03),0,0,-X(x1-1));
  {const s=new T.Shape;s.absarc(0,0,mm(21),A-.95,A+1.05,false);s.absarc(0,0,mm(17.2),A+1.05,A-.95,true);add(G,k.ext(s,mm(19),SAT,.02),Z(cz),H(ch),-X(-47))}
  P('micholder',g,{zoom:10,n:[-.4,.4,-1],at:[X(-57),H(224),Z(-68)]})}

 /* ===== viewfinder on its arm: the position in Sony's rear picture ===== */
 {const rx=-104,rhh=191,a=new T.Group;sc.add(a);const lf=k.face(a,'left',0,0,0);
  L(-63,rhh-1.5,14,k.cyl(mm(12.8),mm(7.6),HAN,{seg:72}));L(-63,rhh,22,RO());const ad=new T.Group;sc.add(ad);const al=k.face(ad,'left',0,0,0);add(al,k.ext(rs([[X(-73),H(181),.3],[X(-53),H(181),.3],[X(-53),H(201),.3],[X(-73),H(201),.3]]),mm(5),SAT,.03),0,0,Z(24));add(al,k.ext(rs([[X(-112),H(183),.24],[X(-63),H(183),.1],[X(-63),H(199),.1],[X(-112),H(199),.24]]),mm(5),SAT,.03),0,0,Z(24));add(al,k.cyl(mm(6.6),mm(47),M('#26282a',.35,.5),{seg:48}),X(rx),H(rhh),Z(28));add(al,k.cyl(mm(4),.01,HOLE),X(rx),H(rhh),Z(75));P('vfadapt',ad,{zoom:9,n:[.9,.55,.35],at:[X(-84),H(191),Z(29)]});
  {const g=new T.Group;g.add(k.cyl(mm(11.8),mm(8),SAT,{seg:72}));for(let i=0;i<40;i++){const t=i/40*2*A,b=k.box(mm(1),mm(1),mm(7),BLK);b.position.set(Math.cos(t)*mm(11.8),Math.sin(t)*mm(11.8),mm(.5));b.rotation.z=t;g.add(b)}add(g,k.cyl(mm(9),.02,DARK),0,0,mm(8));P('vfscrew',L(-63,rhh,29.2,g),{turn:0,zoom:7})}
  add(lf,k.ring(mm(11),mm(6.8),mm(21),SAT),X(rx),H(rhh),Z(42));bx(rx-9,rx+9,43,62,178,184,SAT,.05,a);
  {const g=new T.Group;g.add(k.cyl(mm(8.4),mm(15),SAT,{seg:60}));for(let i=0;i<30;i++){const t=i/30*2*A,b=k.box(mm(1),mm(1),mm(14),BLK);b.position.set(Math.cos(t)*mm(8.4),Math.sin(t)*mm(8.4),mm(.5));b.rotation.z=t;g.add(b)}plane([X(rx),H(179),Z(52.5)],[1,0,0],[0,-1,0]).add(g);P('vfknob',g,{zoom:7,n:[.4,0,.3]})}
  add(k.face(a,'front',0,0,0),k.ext(rs([[41,202],[65,202],[66,212],[66,220],[60,247,2],[43,247,3],[41,240,2]].map(([z,h,r])=>[Z(z),H(h),(r||0)/30])),mm(22),SAT,.08),0,0,-X(rx+11));{const d=plane([X(rx),H(200),Z(52.5)],[1,0,0],[0,1,0],a);d.add(k.cyl(mm(10.6),mm(3),SAT,{seg:60}))}
  add(lf,k.cyl(mm(8.6),mm(10),SAT,{seg:60}),X(rx),H(232),Z(63));P('vfarm',a,{zoom:10,n:[.7,.3,1],at:[X(rx+11),H(226),Z(54)]});
  /* screen unit: scaled from the 3.5 inch screen in the rear picture */
  const V=k.group(sc,X(rx),H(232),Z(118+1.4)),f=k.face(V,'rear',0,0,0),b=k.face(V,'front',0,0,0),W=mm(107),HTT=mm(60),D0=mm(9);
  f.add(add(new T.Group,k.rbox(W,HTT,D0,.2,HAN,.06)));b.add(k.rbox(W,HTT,mm(12),.2,HAN,.06));for(const s of[-1,1])for(const q of[-1,1])add(b,k.ring(mm(3),mm(2.8),.006,BLK),s*mm(39),q*mm(21.6),mm(12));
  add(f,k.frame(mm(91),mm(54),.04,.04,.1,SAT),mm(1),0,D0-.01);const c=k.screen(mm(77.4),mm(43.5),1280,(x,w,h)=>{x.fillStyle='#07090a';x.fillRect(0,0,w,h)}),sg=new T.Group;add(sg,k.rbox(mm(83),mm(47),.012,.03,GLOSS,0));add(sg,c,0,0,.014);add(f,sg,-mm(1),0,D0);P('vf',sg,{zoom:9});
  for(const[t,y]of[['PEAKING',13],['ZEBRA',-1],['ASSIGN',-15.4]]){const q=k.text(t,{h:.07,color:dim});q.rotation.z=A/2;add(f,q,-mm(49.6),mm(y),D0+.004)}add(f,k.text('MIRROR',{h:.07,color:dim}),mm(17),-mm(28.4),D0+.004);
  const sd=k.face(V,'left',0,0,W/2);for(const[i,y]of[['peaking',13],['zebra',-1],['asg9',-15.4]]){const g=new T.Group;g.add(k.cyl(mm(3.8),.02,BLK));g.add(k.cyl(mm(3.1),.06,SAT,{top:mm(2.8)}));if(i=='asg9')add(g,k.text('9',{h:.09}),0,0,.064);for(const s of[-1,1]){const h=new T.Shape;h.absarc(0,0,mm(5.2),s*A/2-.7,s*A/2+.7,false);h.absarc(0,0,mm(4.2),s*A/2+.7,s*A/2-.7,true);add(g,k.ext(h,.07,SAT,.012),0,0,0)}add(sd,g,mm(0),mm(y),-.02);P(i,g,{press:1,zoom:6})}
  const und=plane([0,-HTT/2,0],[0,0,-1],[0,-1,0],V);{const g=new T.Group;g.add(k.rbox(mm(13),mm(4.6),.03,.03,HOLE,0));add(g,k.rbox(mm(7),mm(4),.1,.02,SAT,.015),mm(2),0,.01);add(und,g,mm(17),-mm(3),0);P('mirror',g,{zoom:6})}
  {const g=new T.Group;V.add(g);for(const s of[1,-1]){const u=new T.Group;u.add(k.rbox(mm(15),mm(12),mm(4),.05,SAT,.03));add(u,k.rbox(mm(13),mm(4),mm(1.6),.03,SAT,.01),0,-mm(4),mm(3.6));const q=plane([0,s*HTT/2,0],[0,0,-1],[0,s,0],g);add(q,u,-mm(4),0,-.01)}P('vfhooks',g,{zoom:8,n:[1,.5,.2],at:[0,HTT/2+mm(3),0]})}
  /* cable to the viewfinder connector */
  {const g=new T.Group;sc.add(g);const q=k.face(V,'front',-mm(12),0,0);const bxk=k.rbox(mm(30),mm(14),mm(12),mm(5),SAT,.06);add(q,bxk,mm(-6)*-1,-mm(2),0);
   const w=(x,h,z)=>[X(x),H(h),Z(z)];g.add(tube([w(-122,230,98),w(-122,228,84),w(-117,212,72),w(-110,176,64),w(-96,160,46),w(-76,149,14),w(-50,146,-18),w(-24,143,-28),w(4,128,-31),w(28,122.6,-31),w(51,121.6,-29),w(70,120.6,-33),w(84,113,-41),w(90,104,-47)],mm(2.3),RUB));const e=plane([X(94.6),H(92),-Z(46)],[-.55,-.835,0],[0,0,-1],g);add(e,k.rbox(mm(23),mm(11.6),mm(9),.08,SAT,.05));P('vfcable',g,{zoom:12,n:[-.4,.4,-1],at:w(28,122.6,-31)})}}

 /* ===== underside ===== */
 {const U=plane([0,H(0),0],[1,0,0],[0,-1,0]),g=new T.Group;add(U,g,X(46),0,0);g.add(k.rbox(mm(47.6),mm(19),.02,mm(9.4),M('#26282a',.7,.1),.004));add(g,thread(mm(3.1)),mm(-13.8),0,.02);add(g,thread(mm(4.7)),mm(14.4),0,.02);add(g,k.cyl(mm(2.6),.01,HOLE),0,0,.02);add(g,k.ring(mm(3.6),mm(2.7),.012,DSIL),0,0,.02);P('tripod',g,{zoom:8});
  {const q=new T.Group;add(U,q,X(82.2),0,-mm(3.6));for(let i=0;i<12;i++)add(q,k.rbox(mm(5.4),mm(2.8),.02,.02,HOLE,0),0,mm(-22+i*4),0);for(let i=0;i<7;i++)add(q,k.rbox(mm(4.4),mm(3),.02,.02,HOLE,0),mm(-33+i*5),mm(28.8),mm(1));P('airbot',q,{zoom:8,at:[0,mm(2),.03]})}
  for(const[x,z]of[[21.6,21],[21.6,-21],[118,21],[118,-21]])add(U,k.rbox(mm(14),mm(5.2),.03,mm(2.5),RUB,.008),X(x),Z(z),0);for(const[x,z]of[[10.8,21],[10.8,-21],[30.8,21],[30.8,-21],[73,21],[73,-21],[122.6,16],[122.6,-16]])add(U,scr(.06),X(x),Z(z),0);
  {const q=k.cyl(mm(3.6),.014,DARK,{seg:40});P('ndcap',add(U,q,X(36.2),Z(-17.4)*-1*-1,0),{zoom:6})}add(U,k.rbox(mm(29),mm(40),.012,.12,M('#26282a',.7,.1),0),X(101),0,0)}
 }

 build.set=f=>doors.forEach(d=>d(f));
}
const url='https://www.adorama.com/col/productManuals/SOFX6.pdf',img=n=>'https://www.adorama.com/images/xlarge/sofx6'+n+'.jpg';
Guide({title:'Sony ILME-FX6',maker:'Sony',intro:'A small full-frame camcorder with an E-mount and a variable ND filter. Click any part to see what it does.',example:'gain',
 manual:{name:'ILME-FX6V/FX6T Operating Instructions (PDF)',url,date:'Sony, document 5-024-458-11(2)',note:'Hosted by the dealer Adorama. The product pictures there were used only to check the shape of the 3D model.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Control side, front half',zoom:9},{id:'side2',n:'Control side, rear half',zoom:9},{id:'cards',n:'Cards',zoom:8,open:1},{id:'front',n:'Lens mount and front',zoom:9},{id:'handle',n:'Handle and top',zoom:10},{id:'vf',n:'Viewfinder and sound inputs',zoom:10},{id:'grip',n:'Grip side',zoom:9},{id:'rear',n:'Rear, power and outputs',zoom:9},{id:'base',n:'Underside',zoom:9}],
 views:{three:{n:'Overview',az:-38,el:16,d:20,t:[-1.2,.4,1]},side:{n:'Control side',az:0,el:3,d:21,t:[-1.4,0,0]},front:{n:'Front',az:-90,el:3,d:18,t:[-4,.2,1.4]},rear:{n:'Rear',az:90,el:4,d:18,t:[2,.2,1.4]},right:{n:'Grip side',az:180,el:5,d:20,t:[-1.2,0,0]},top:{n:'Top',az:0,el:80,d:23,t:[-1.4,0,1.4]},under:{n:'Underside',az:0,el:-70,d:19,t:[.4,-2,0]}},
 center:[0,0,0],floor:-4.15,dist:21,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, iso, too dark, noisy, versterking',steps:['Use the ISO/GAIN switch: L, M or H.','For small steps, press the ISO/GAIN button until the value turns white.','Turn the multi-function dial.','In Cine EI mode this changes the exposure index, not the sensitivity.'],c:['gainsw','gain','mfdial'],go:'act:gain',p:[42,43]},
 {n:'Let the camcorder set the gain',say:'automatic gain, agc, auto iso, agc limit',steps:['Press and hold the ISO/GAIN button.','Choose Auto in the direct menu.','AGC Limit in the menu sets how high it may go.'],c:['gain'],go:G('Auto Exposure','AGC'),p:[42,73]},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Set the WHT BAL switch to A or B.','Fill the picture with white paper in the same light as your subject.','Set the brightness with the iris.','Press WB SET.'],c:['wbsw','wbset'],go:'act:wbset',p:45},
 {n:'Let the white balance follow the light',say:'automatic white balance, atw, auto wb',steps:['Press and hold the WHT BAL button.','Choose ATW. This does not work in Cine EI mode.'],c:['wb'],go:'act:atw',p:45},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set the ND switch to VARIABLE.','Press the + button to turn the filter on.','Turn the ND VARIABLE dial, or hold ND AUTO until Auto is selected.'],c:['ndsw','ndpos','nddial','ndauto'],go:'act:nd',p:[43,44]},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma',steps:['Press and hold the IRIS button and choose Manual.','Turn the dial on the handle or on the grip. Both set the iris from the factory.','Or press IRIS so the value turns white, and turn the multi-function dial.'],c:['iris','hdial','mfdial'],go:'act:iris',p:[42,49]},
 {n:'Change the shutter speed',say:'motion blur, flicker, banding, shutter angle, sluitertijd',steps:['Press and hold the SHUTTER button and choose Speed or Angle.','Press SHUTTER so the value turns white.','Turn the multi-function dial.'],c:['shutter','mfdial'],go:G('Shutter'),p:43},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Set the FOCUS switch to MAN.','Turn the focus ring on the lens.','Press ASSIGN 7 on the handle to enlarge the picture, or press PEAKING on the viewfinder.'],c:['focussw','asg7','peaking'],go:G('Peaking'),p:[37,48]},
 {n:'Record in slow motion',say:'slow motion, high frame rate, s&q, 120 frames, 240 frames, vertraagd',steps:['Press ASSIGN 1 (S&Q).','Choose the frame rate in the menu or the direct menu. The fastest rates need 1920x1080.','Press REC. No sound is recorded.'],c:['asg1','rec'],go:G('S&Q Motion','Frame Rate'),p:[46,49]},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set the CH1 or CH2 switch to MAN.','Turn its AUDIO LEVEL dial.','For channels 3 and 4, set the level control to Manual in the menu first.'],c:['ch1am','lvl1','ch2am','lvl2'],go:G('Audio Input','CH3 Level Control'),p:46},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Plug the microphone into INPUT1 on the handle.','Set the INPUT1 switch to MIC+48V.','Set CH1 Input Select to INPUT1.'],c:['input1','in1sw'],go:G('Audio Input','CH1 Input Select'),p:[46,90]},
 {n:'Send the picture to a monitor',say:'sdi out, hdmi out, external monitor, no picture on tv',steps:['Connect the monitor to SDI OUT or HDMI OUT.','Turn that output on under Output On/Off.','Choose the signal under Output Format.'],c:['sdi','hdmi'],go:G('Output On/Off'),p:[87,106]},
 {n:'Give several cameras the same timecode',say:'timecode in, sync, multicam, jam sync',steps:['Set the TC IN/OUT switch to IN.','Set Timecode to Preset and Free Run.','Connect the timecode to TC. EXT-LK appears on the screen.','Wait a few seconds before you record.'],c:['iosw','tc'],go:G('Timecode'),p:107},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Hold MENU and open Format Media in the TC/Media menu.','Choose Media(A) or Media(B).','Choose Execute. This erases everything on the card.'],c:['menu','cardA','cardB'],go:G('Format Media'),p:86}],
 menus:{frame:'menu.html',title:'Viewfinder and menus',intro:'A working copy of the viewfinder and the menus, so you can practise before you touch a real one. It has all 87 pages of the full menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'Drawn from the five views on page 133. The front comes from the drawing on page 4 and Sony\'s product picture. No maker logos are shown. The viewfinder is on a movable arm, so its place here is one of many.',
 unsure:['The front face. The manual and the pictures show it only at an angle, so the height of the lens and the places of the FOCUS switch, PUSH AUTO, WB SET and the lamp are worked out from that.','The size and the place of the viewfinder. They are scaled from its 3.5 inch screen in the rear picture.','How deep the battery sits, and the depth of the card slots and the recess on the grip side.','How the card cover opens. The product picture shows it open, but the manual does not show the hinge.','The contacts inside the connectors, and the exact place of the Wi-Fi antennas.'],
 gaps:['The grip and the viewfinder hood are supplied but not on the model. The manual draws them without sizes. They are listed under "Grip and hood".','The handle hides the handle connector and two of the screw holes on top. Page 8 shows them.','The manual does not draw the full menu itself. The simulator shows it as a plain list with the names and choices from the manual. The shooting, playback, thumbnail, audio and project screens follow the drawings in the manual.','Where the manual gives no factory value or step size, the simulator leaves it out.','This is an early edition of the manual. Sony added functions with later software, and those are not in this guide.'],
 sources:[['three-quarter front',''],['control side','_1'],['rear with the card cover open','_2'],['grip side and rear','_3'],['rear','_4'],['top','_5']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}
