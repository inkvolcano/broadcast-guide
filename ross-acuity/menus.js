/* Explanations of the Acuity menus. One line per setting: id | name | what | page | choices | warning | search words.
   # starts a subject, > gives the place in the menus as the manual writes it (@ = a button on the panel, WEB = the web page of the frame).
   Pages: plain numbers are the Operation Manual (4820DR-110), s = the Setup Manual (4820DR-120). */
const ACT=`
# The menu screen|35,36|The touchscreen shows two menus at a time, with quick buttons on the left.
> 
home|Home|Goes to the Main Menu, the start of all menus.|35
up|Up One|Goes one level up.|35
hold|Hold|Keeps this half of the screen on the menu it shows, so that it does not follow your buttons.|35|||lock menu freeze
back|Back and Forward|Back opens the last menu you had open. Forward goes the other way.|35
copy|Copy Up and Copy Dn|Shows the menu of one half in the other half as well.|35
swap|Swap|Trades the two menus. Use it to move the Installation menu to the top, so that the panel works again.|35||While the Installation menu is in the bottom half, you can't pick sources, do transitions or recall memories.|locked panel blocked
more|More|Opens the next page of a menu. The title shows the page, such as 1-2.|35
quick|Quick buttons on the left|Each one jumps to one menu.|35
follow|Menus that follow the panel|The bottom menu jumps along with what you press, such as the settings of a key when you press SEL.|36|||auto-follow auto follow
knobs|Knobs on the screen|Turn one by moving your finger in a circle, or tap left or right of it. A double tap sets the normal value.|36
num|Menu numbers|Every menu has a number that you can type to jump to it. It opens the first page.|36||Works only if the option Menu Numbers is on.|shortcut
grab|Picture of the menu|Hold STORE ALL and press FADE RATE. The picture goes to the USB stick in the panel.|43|||screenshot screen capture
> Punchpad
pad|Punchpad|Opens when you press a knob with a keypad sign. Type a value and press ENTER.|40|||keypad type number
paddef|DEFAULT|Sets the knob to its normal value.|40
padcopy|Copy, Paste, Copy All, Paste All|Copy takes the value of one knob, Copy All of all three. Paste puts it in another menu.|40
padclr|CLR and CLOSE WINDOW|CLR empties the value. CLOSE WINDOW leaves without a change.|40
> Color picker
wheel|Color wheel|The ring picks the hue. The triangle picks how strong and how bright the color is.|41|||colour picker
hsl|Hue, Sat and Lum; Red, Green and Blue|Type the color in one of the two ways.|42
hex|Color name|Type the color as on web pages. #FF0000 is red.|42
drop|Eyedropper|Click it, then click a color in the menu.|42
pal|Palette|Ready-made colors.|42
> More > Memory PunchPad
mpme|ME Select|Picks the ME that the pad works on.|40
mplocal|LOCAL, ALL ME Inclusion, ME Inclusion|Choose which MEs a memory is for: only this one, all, or the numbers you type.|40
mpmenu|MENU|When it is lit, the keys follow the menu, so that you can pick wipe patterns or stills by number.|40
mpreset|ALL ME RESET, ME RESET|Put all MEs, or one, back to the start state.|40|||default clear
mpkeys|STORE, BANK, UNDO, EFF DISS and the other keys|They do the same as in the memory area of a large TouchDrive panel.|40
# Transitions|53,54,55,56,57,58|How the picture changes, per ME.
> 
trate|Rates|The time of a transition, in frames. Hold ME RATE, KEY RATE or FADE RATE on the Global Memory module, press the ME, type the number and press ENTER.|56,57,58||A cut and the fader do not use the rate.|duration speed faster slower time
split|PGM A and PGM B|Split an ME in two halves that you change on their own. The keys are shared.|53,56|||split me two programs
bkgdkeys|Background and all keys on air|Press BKGD twice to pick them all for the next transition.|53,s46||Works only if the option BKGD Double Press is on.
tprev|Try it on preview|Hold DISS, WIPE or DVE and do the transition. It plays on the preview output only.|61,62|||rehearse test
tlimit|Transition limit|Press TRANS LIMIT, move the fader to the stop point, press TRANS LIMIT again and move the fader back. AUTO TRANS now stops there.|63||Works only with AUTO TRANS.|half way stop
rclip|Roll clip|With ROLL CLIP lit, the clip of a server plays along with the transition.|63|||video server play
pstbk|Preset background|Hold PST BKGD and pick a source. The next transition goes to that source, and the old choice comes back after.|61|||black
> @WIPE
wpat|Pattern|Pick one of 32 fixed patterns or 8 of your own.|58|||wipe shape
wdir|Direction|Forward or reverse.|58,59|Fwd, Rev
wflip|Flip Flop|The wipe goes the other way each time.|59|On, Off
> @WIPE > Modify Pattern
wxy|X / Y|Moves the pattern sideways, or up and down. The positioner does it too.|59
wbord|Border/Soft|Sets the size of the border and how soft the edge is. A border of 0 is no border.|59|||wipe border edge
wbmat|Border Matte|The color of the border.|59
wmult|H-Mult, V-Mult|Repeats the pattern across or down, up to 5 times.|59
waspect|Aspect|Switch it on, then change the shape of the pattern.|59
wrot|Rotation|Turns the pattern: all the time, during the transition, or by a fixed angle. A positive value turns clockwise.|59,132|Continuous, Transition, User-Controlled|Not every pattern can turn.
> @WIPE > Modify Pattern > Pattern Options
wtile|Matrix Tile Size|The shape and the number of tiles in a matrix pattern.|59,132|Square, Tall, Wide
wmod|Wipe Modulation|Puts waves on the edge. You set height, width and speed, for the sides and for top and bottom.|59,132,133|Modulation On or Off, Animation On or Off|A rate of 0 stops the waves.|ripple wave
wuser|User Wipes|Puts a wipe from the library on one of the user buttons.|s59||Changes to the pattern are not kept with it. Use a memory for that.
> @DVE
dvewipe|DVE wipe|Pick a sequence for the transition, or type its number and press ENTER.|60||If there are not enough DVE channels, you get a dissolve.|effect fly
dvedir|Direction and Flip Flop|As with a wipe. Only for a background transition.|60|Fwd, Rev, On, Off
> @DISS twice
whcolor|Color|The color of the flash.|61|||whiteflash white flash
whrate|ME Rate|Yes uses the time of the ME. No uses the times you set for each part.|61|Yes, No
whtime|Timing Settings|Onset is the way to the color, Hold is how long it stays, Fade is the way to the new picture.|61
whdef|Assign As Default|Keeps these settings as the normal ones.|61
> More > Effects > More > More > WhiteFlash > Copy Settings
whcopy|Copy Settings|Pick the ME to copy from in the top row, the MEs to copy to in the bottom row, and press Copy.|61
> @KEY PRIOR
prcur|Current|Changes the order of the keys now, also on air. Layer 1 is at the back, layer 8 at the front.|62|||key order layer front behind priority
prnext|Next|Changes the order with the next transition, a dissolve or wipe.|62||The keys must be all on air or all off air.
prquick|Quick way|Hold KEY PRIOR and press SEL of a key. That key goes to the front.|62
# Keys|64,65,66,67,68,69,70|A key puts a part of one picture over another. Pick the keyer with SEL, then its type.
> @SELF KEY
skclip|Clip/Gain|Clip sets what drops out of the picture, Gain how soft the change is.|64,65|||luma key title
sklin|Make Key Linear|Sets clip and gain to normal.|65
skrate|Trans Rate|The time of this key on its own.|65
sktrans|Transparency|0% is solid, 100% is not visible.|65|||see-through opacity
skadd|Additive|Uses the key as shaped (On) or unshaped (Off) for now.|65|On, Off
> @AUTO SELECT
aukm|Key Mem|Uses the clip and gain kept for this source. Switch it off to change them.|65|On, Off
ausave|Keep the settings|Hold AUTO SELECT and press KEY MEM.|65
auclip|Clip, Gain, Trans Rate, Transparency, Additive|The same as with a self key.|65
> @CHROMA KEY
ckmode|Key Mode|Basic for a simple key. Advanced also works on shadows and glass.|65,66|Basic, Advanced|If you change the mode later, the whole picture may change.|green screen blue screen ultrachrome
ckcolor|Color|The color to remove.|66|||green blue
ckinit|Initialize Key|Starts the key.|66||It sets all chroma key settings back to normal.
ckbg|Background|Basic: Gain. A lower value removes more of the background color.|66
ckfg|Foreground|Clip, Hue and Reject set which colors stay.|66,68
ckspill|Spill Suppress|Takes the green or blue glow off the subject. Basic has Range; Advanced has Clip, Hue and Reject.|66,69|||green edge spill
ckedge|Edge Softness|Softness, Width and Additive Keying for the edge of the subject.|67,69||Not possible with a floating DVE.
ckshadow|Shadow|Advanced: Range and Gain keep the real shadow on the screen.|68
ckglass|Translucency|Advanced: Range and Gain for clear things such as glasses.|68
cktr|Transition|Advanced: Gain for the area between shadow and subject.|68
ckbgadv|Background|Advanced: Sat Range, Positive Hue and Negative Hue set how wide the background color is.|68
cklum|Luminance|Advanced: Reflections and Bkgd Supress change the brightness.|69
ckmap|Color Map, Show Alpha|Show the parts of the key in colors, or its black and white alpha, on the preview of the ME.|70||Only one of the two at a time.
cksave|Keep the settings|Hold CHROMA KEY and press KEY MEM. KEY MEM alone brings them back.|66
> @PST PATT
ppsel|Pattern Selection|The pattern that cuts the hole. You can type its number.|70|||preset pattern shape
pppos|Position, Size and Softness|Move the pattern with the positioner, turn it for the size. A knob sets the soft edge.|70||Switch the DVE off if you do not want to fly the key.
> @MASK
mkbox|Box Mask|Covers a part of the key with a box. Set Position/Size, Top/Left and Bottom/Right.|85,86|||crop hide
mkpat|Pattern Mask|Covers a part of the key with a wipe pattern.|86
mkforce|Force|Puts the masked part on screen.|86|On, Off
mkinv|Invert|Swaps what is covered and what is not.|86|On, Off
> @Split key
splitkey|Another alpha for a key|Hold AUTO SELECT or SELF KEY and pick a source on the key bus. That source cuts the hole.|85|||split key alpha fill
> More > Effects > BKGD Gen Setup
gen|ME, Generator and Generator Type|Pick the color generator that you want to change.|133|||matte background color
gencol|Color 1, Color 2, ME Bkgd Color|Pick the color.|133
gendef|Default Colors|Sets the colors to normal.|133
# Moving a key (DVE)|72,73,74,75,76,77|Press 2D DVE or 3D DVE on the Keyers module. DVE Menu goes from one of these menus to another.
> @2D DVE or 3D DVE
dpos|Position|Moves the key. 3D also moves it to you or away from you.|72,73|||fly picture in picture pip move
dsize|Aspect/Size|Makes the key wider, higher, larger or smaller.|72,74|||resize scale zoom
dpivot|Pivot Position|3D: the point that the key turns around.|73
drot|Rotation|3D: turns the key around its X, Y or Z axis.|73|||tilt spin
dcrop|Crop Horizontal, Crop Vertical|Cuts off the sides, or top and bottom.|72,73,74|||trim
dtrans|Transparency|Makes the key see-through.|73,74
dfreeze|Freeze|Stops the picture in the key.|73|On, Off|You can't move a frozen key.
dsoft|Outer Edge Softness|3D: a soft edge of 1 to 6 pixels against stair steps.|74
> DVE Menu > Border
dbord|Size, Softness and Color|A border around the DVE key.|74||Size cuts into the key when Softness is 0.|frame edge
> DVE Menu > Channel Management
dchan|Key Combiner|Pick the channels in use.|75|Single Channel, Channel 1, Channel 2, Both Channels|Not in UHD.
dlayer|Layering|Which channel lies on top.|75|Automatic, Chan 1 On Top, Chan 2 On Top, Intersecting|Not in UHD.
dalloc|DVE Allocation|Shows which keys use the 3D channels. Press 2D at a key to free its channels.|75|||resources full
dcopy|Copy and paste a channel|Copies the settings of a channel to another key.|75,76
> DVE Menu > Lighting
dlight|Light X, ON|Up to four lights on a 3D key.|76
dlint|Intensity/Ambience|How strong the light and the light around it are.|76
dlpos|Position, Radius, Local or Global, Flat or 3D|Where the light is and what shape it has.|76
dlcol|Specular Color, Ambient Color|The color of the light and of the light around it.|76
> DVE Menu > Preprocessor
dpre|Colorize, Mosaic, Posterize, Defocus, Strobe|Effects on the picture in a 3D key. Press the name to switch one on or off.|76,77|||blur pixel effect
> DVE Menu > Warp
dwarp|Film, Heart, Lens Flare, Magnify, Melt, Obscure and others|Special effects for a 3D key. Each has its own settings. The menu shows how many you can still use.|77,78,79,80,81,82|||pixelate face blur page roll ripple stretch split pixie dust
> DVE Menu > Sequence
sq|Insert, Insert Over, Delete|Put a step of the movement in the sequence, replace it or take it out.|142|||keyframe animation movement
sqdur|Duration and Hold|How long the move to this step takes. With Hold on, it waits for AUTO TRANS.|142
sqtype|Type|How it moves to the step, for example Smooth.|142
sqwipe|Wipe Modifier|How the sequence ends if you use it as a DVE wipe.|143|None, Dissolve, Slide Off
sqsave|Load/Save Sequence|Keep, name, load or delete a sequence. A green dot means there is one.|143
> @SEQ
sqrun|Run a sequence|Pick the keys, press SEQ, then AUTO TRANS or the fader.|143,144
> @BORDER
bomode|Mode|The kind of border.|82|Border, Shadow, Outline, Trails||drop shadow outline title
bopos|Position/Crop|Moves the border and sets its size.|82
boglow|Glow/Density|How soft and how see-through the border is.|82
boghost|Ghost|Takes the key away and leaves the border.|82|On, Off
bomat|Modify Matte|The color of the border.|82
botrail|Trails Mode, Decay|A trail behind what moves. Decay sets how fast it fades.|83,84|Soft, Hard, Key, Key Smear|Key and Key Smear need a key that flies.
# Memories|87,88,89,90|A memory keeps the state of one or more MEs. There are 1,000 for each ME, in banks 00 to 99.
> 
mstore|Store|Press the ME on the STORE side, hold BANK for the bank, press the number and ENTER.|87,88|||save preset snapshot
mrecall|Recall|The same on the RECALL side. RECALL on a Memory module works only for the ME of that row.|88|||load preset snapshot
mundo|Undo|Takes back the last recall.|87||Not after 10 more button presses.
mhold|Keep a source|Hold a source button while you recall. That source stays.|87|||bus hold
mkeys|KEYS ONLY|Recalls only the keys, not the background and preset.|16,87
meff|EFF DISS|Glides from the state now to the memory, at the effects rate.|92||Things like the order of the keys and the pattern jump at once.|effects dissolve morph
mdel|Empty a memory|Reset the ME, then store in that number within 10 seconds.|89|||delete erase
mlockq|Lock from the panel|Hold ALL on the STORE side until both ALL buttons light. Pick the number to lock or unlock it, then press ENTER.|90
> Attributes > Memories Setup
mname|Rename|Gives the memory a name.|89,90
mdesc|Edit Description|A note with the memory.|90
mlock|Lock Memory, Lock Bank|Protects a memory or a whole bank.|90,91||A lock counts for all MEs.|protect
> Attributes > Memories Setup > More
mdont|Don't Recall Memory|Blocks a memory from being recalled.|89||The option Recall Empty Memory must be off.
> Attributes > Memories Setup > More > Copy/Move Memory
mcopy|Copy, Move, Swap|Pick the source and the destination first.|93
> Attributes > ME Attributes
agen|General|Which sources and keys come back with the memory, and whether an auto transition runs after it.|91||Set this first, then store the memory.|attrib run auto trans
aaux|Aux Bus|Which aux buses come back with the memory.|91
acc|Custom Control|Runs a custom control after the recall.|92
avid|Video MediaStore, Audio MediaStore|Which stills, clips and sounds come back with the memory.|92
> Attributes
cpme|Copy ME|Copies an ME to another one.|50,51,52|||duplicate
cpbus|Copy Buses, Relative Copy Buses|Copies the sources of buses.|50,51,52
cpkey|Copy Keys|Copies a key to another key. Quick way: hold SEL of one key and press SEL of the other.|50,51,52
# Stills and clips (Media-Store)|97,98,99,100,101,102,103,104|The switcher plays stills, animations and sound from its own disk.
> 
mfile|Files that work|TGA, PNG or JPEG pictures, with or without alpha in TGA and PNG. An animation is a row of files: Name_0000, Name_0001 and so on. Sound is WAV, 48 kHz.|97,98||Use the size of the video format, at most 1920 x 1080.|image format file type
> More > Effects > MediaStore
msel|Select/Manage|Go to the folder and tap the file twice to load it.|99|||load still image logo
meject|Eject|Empties the channel. Typing 0 as the number does the same.|97
musb|Copy From USB|Copies files from a USB stick to the switcher.|100
mscap|Capture|Records a still, a clip or sound from preview or an aux bus.|100,101||A source that is not in sync can't be recorded.|grab frame store
mcap2|Capture To Disk, Capture To RAM|To RAM is quick, but it is lost until you press Save Capture To Disk.|101
mdir|Create Directory, Rename, Delete, Copy, Cut|Manage the files and folders.|103,104
> More > Effects > MediaStore > On-Air Properties
mbase|Base|Place on the screen, fields, color space, size and alpha.|102|||position still scale
mvideo|Video|For an animation: Reverse Play, Looping, Auto Play and Trim.|102,103|On, Off||loop repeat autoplay
maudio|Audio|Looping, AutoPlay, Muting and Trim for the sound.|103|On, Off
mdef|Set Properties as Default|Keeps these settings with the file.|102,103
mren|Rename/Renumber|Gives the file another name or number.|103
# Custom controls (macros)|105,106,107,108,109,110|A custom control plays back a row of button presses. There is room for 2,304, and 96 can run at once.
> Custom Controls
ccrec|Start Recording, Finish Recording|Pick the bank and the button with the knobs. Then press the buttons that you want to record.|110|||macro record automate
ccrel|Start Relative Recording|Records it so that it also works on other MEs.|110
ccoff|Offline Mode|The switcher records your buttons but does not do them.|110|On, Off
ccins|Insert Event|Adds something special, such as a pause, a clip or a memory.|110,111,124,125|||wait delay
ccedit|Edit|Change, move, copy or delete the steps.|124
ccname|Modify Name|The name and color on the small display of the button.|107,108
> Custom Controls > More > Set Variables
ccvar|Variable|Sets a wait time that several custom controls share.|130
> More > Effects > More > CC Shot Box
ccbox|CC Shot Box|Runs any custom control from the touchscreen.|108
> Setup > Installation > More > Custom Controls > Setup Banks
ccbank|Bank/Function, Panel Button, Type|Puts a bank, or a function such as Record or Stop, on a button.|107,127,128|Normal, Audio, Transport
# Preview overlay|48,49,50|Text and lines over the preview picture. It is not there in UHD, and not if Global-Store 4 is used for stills.
> More > Effects > More > More > Preview Overlay > Safe Title Setup
osafe|Safe ID|Picks the set of lines that you want to change.|48,49|||safe area title guides
osafe2|Top/Left, Bottom/Right|The edges of the safe title area.|49
ocent|Center|The cross in the middle of the picture.|48
otext|Safe Text X/Y, Safe Text W/H|The lines that show the smallest text size.|49
> More > Effects > More > More > Preview Overlay > Source ID
osrc|Source ID|Shows the name on air, the type of transition and the name that comes next. Set its place and size here.|49|||source name label
> More > Effects > More > More > Preview Overlay > VTR TC
ovtr|VTR TC|Time code of the players that are on air or next. Red is on air, yellow is chosen, gray is not chosen.|50|||timecode
> More > Effects > More > More > Preview Overlay > Time Clock Setup
oclk|Position, Transition, Direction|Where the clock is, what starts it and which way it counts.|49|Up, Down, Down->Up||timer countdown
oclkset|Configure Reset|The start time.|50
oclkrun|Reset Time, Start, Stop|Run the clock.|50
> Setup > Personality > Preview Font Colors
ofont|Font, Color|The color of each text.|48
# Program outputs and MEs|44,45,46,47|What each ME sends out, and how you start again.
> @SEL
assme|Assign ME|Gives a row of the panel to another ME.|20|||row delegate
assaux|Select Aux Bus|Gives the key bus of the row to an aux bus.|20|||aux output
asskey|Select Key/Util Bus|Gives the key bus of the row to a key or a utility bus.|20
asscc|Select CC Bank|Uses the key bus of the row for custom controls.|21
asslock|Lock Key Row|Keeps the key bus as it is.|20|On, Off
asspre|Assign As Preset|Keeps this choice under a button, to pick it fast. It is under More.|21
> @SEL > Program Assignment
pgas|Keys and background per output|Pick which keys and which background go to each output of the ME.|46||The output must be set to Flexi Mode in the Installation menu.|clean feed multifeed
> More > System Shutdown
dust|Dusting|The panel ignores all buttons, so that you can clean it. It is under More. Press Exit twice to go back.|s123|||clean panel wipe
off|Shut Down|Prepares the switcher for switching off. After that, use the power switches on the frame and the panel.|46|||turn off power off
restart|Restart|Starts the frame and the panel again.|46||Take the USB stick out of the panel first. The panel does not start well with one in it.|reboot
> 
mereset|Reset|Both ALL buttons reset all MEs. Both buttons of one ME reset that ME. RECALL with STORE on a Memory module resets the ME of the row.|46,47|||default clear start over all+all
reentry|ME in an ME|Pick an ME as a source on another ME. It works up to 4 in a row.|45||A longer row can give faults in the picture.|re-entry
> More > Remote Enables
rem|Remote Enables|Lets other gear control the switcher: Editor, GPI and others.|50|On, Off||overdrive automation
remalt|Alternate Device|Changes to the spare device.|s71
> Disk > Destination / Source
dtype|Disk Type|Work with the disk of the switcher or a USB stick.|94,95|Hard Drive, USB
dset|Set Names|Picks the set (setup) to use.|95
dstore|Store, Store Individual|Keeps all settings, one kind, or one single memory or custom control.|94,95|||backup save show file
drecall|Recall, Recall Individual|Brings them back.|95,96|||restore load
dname|Name Setup|A name for the set. Only on the disk of the switcher.|95
# Network and time|s16,s17,s18,s19|You must restart to use new network settings.
> Setup > Network Setup
netpan|Panel IP address|The address of the panel, the frame it connects to, and the role of the panel.|s16,s17|Main Panel, Satellite Panel X||ip address
netdns|DNS Setup|Name servers for the panel.|s17
> WEB > Other... > Network
netfrm|Address of the frame and the panels|Open the address of the frame in a web browser. Name user, password password. Then press Change and Reboot.|s16,s17|||default ip login
> Setup > More > User Accounts
netuser|User Accounts|Change the passwords.|s18
> Setup > More > Set System Time
time|Time Zone, Date, Time|Sets the clock by hand.|s18,s19||Remove the time servers first.
> WEB > Other > Time
ntp|Time Servers|Up to three time servers that set the clock.|s19|||ntp
# Video format and sync|s20,s21,s22|These are in the Installation menu. Press HOME > Confirm to use a change.
> Setup > Installation > More > Reference
ref|Reference|Internal sync, or from the REF connector. With external sync, also pick the board.|s20,s21|Int, Ext||genlock sync black burst
reffmt|Ref Format, Video Format|The format of the sync and of the switcher.|s20,s21||The sync must have the same frame rate as the video.|resolution 1080i 720p uhd
refhdr|Color Gamut, Dynamic Range|The color space and range that the switcher works in.|s21,s98,s99|BT.709, BT.2020; SDR, HLG, PQ, S-Log3||hdr
refres|Reset Input Formats, Reset Output Formats|Sets all inputs or outputs to the format of the switcher.|s22
# Inputs|s25,s26,s27,s28,s29,s30,s31,s32|Names, types and formats of the inputs.
> Setup > Installation > Source Configuration > Input Type
intype|Input, Type|What kind of device is on the input.|s25,s27|||source type camera server
> Setup > Installation > Source Configuration > BNC Configuration
inbnc|Physical BNC, Video Format|The format of the signal on each connector.|s23,s25,s26|||input format
infs|Frame Sync|Puts a source in step that is not in sync, or delays it by whole frames.|s22,s23|OFF, Sync, Delay|Needs a MultiProcessor Input board.|frame synchronizer format converter
infram|Framing|How 4:3 and 16:9 are fitted into each other.|s23
insync|Non-Sync Detection|Makes the source button flash when a source is not in sync.|s32|All On, All Off, Individual
> Setup > Installation > Source Configuration > Input Type > Auto Key Setup
inkey|Source, Alpha, Mode|Couples a picture with its alpha, so that a title comes in clean.|s27|Shaped, Unshaped||auto key cg fill key
> Setup > Installation > Source Configuration > Names
inname|Names|The name on the small displays, its font and its color.|s27,s28|||label rename source mnemonic
> Setup > Installation > Source Configuration > Tally
intally|Tally|Couples a tally or a contact to an input.|s32|||red light
> Setup > Bus Maps > Edit
bmap|Bus Maps|Which source is under which button.|s29,s30,s31|||assign source button crosspoint
> Setup > Personality > Bus Map > More > Assign Maps
bmapas|Assign Maps|Uses a bus map for the whole panel or for some buses.|s31
> Setup > Installation > More > More > MultiProcessor Input
mpi|Mode X|What the input board can do, such as color correction, frame sync or HDR.|s26||HDR needs Mode 2. Level B to A needs Mode 0 or 1.
# Outputs and multiviewer|s34,s35,s36,s37,s38,s39,s40,s41,s42|What comes out of each connector.
> Setup > Installation > Output
outbnc|Source Group, Source|Pick the source for an output.|s34,s35|||program output aux assign
outcol|Color Gamut, Dynamic Range|Converts this output.|s35|||hdr sdr
> Setup > Installation > Output > Program/Utility Configuration
outflex|Flexi Mode, Program X|Flexi Mode lets you choose the use of the output during the show.|s36,s37
> Setup > Installation > Output > More > More
out352|SMPTE 352|Adds the code that tells the format.|s39|On, Off
> Setup > Installation > Output > More > Ancillary Data
outanc|Pass/Strip|Keeps or removes the extra data, such as sound in the video.|s38,s39|Pass, Strip|Use Pass if the sound is in the video.|embedded audio captions
> Setup > MultiViewer
mvsel|Layouts|Pick a layout, then the multiviewer that uses it.|s40|||multiview monitor wall
mvhead|Layout Editor|Pick the grid, the source of each box, and what is shown with it, such as the name.|s41|||labels tally
mvname|Layout Name, Copy Layout, Paste Layout|Name and copy layouts.|s42
> Setup > Installation > More > Video Processor
mvact|ME X ME Y|Uses half of a Video Processor board for a multiviewer in place of an ME.|s40||That ME is then off.
> Setup > Installation > Output > Mix/DSK
mixdsk|Mix/DSK|Adds a half ME with 2 or 4 keys after the last ME.|s42,s43|None, Mix2K, Mix4K|Takes fixed outputs. Not in UHD.|downstream keyer
> Setup > Installation > Output > Output Boards
auxkey|AuxKey|Makes a mixer of an aux bus, with a group of four outputs.|s43,s44|||aux transition
# Connected gear|s61,s62,s63,s69,s70,s71|Control by contacts, serial or network. Press HOME > Confirm to use a change.
> Setup > Installation > GPI Input/Output
gpiin|GPI inputs|What happens when a contact comes in: a transition, a custom control or a memory.|s61,s62|Off, Auto, Cut, Cust Ctrl, Mem Recall||trigger
> Setup > Installation > GPI Input/Output > Outputs
gpiout|GPI outputs|The kind of signal that goes out.|s61,s63|Pulse Low, Pulse High, Level Low, Level High
> Setup > Installation > Com Setup
comdev|Device, Com Type, Com Settings|Pick the port and the device, then RS-232, RS-422 or network and its settings.|s69,s70|||server audio mixer router robot camera serial
> Setup > Installation > Com Setup > More > Enable/Disable
comoff|Enable/Disable|Switches a device off, so that the switcher does not look for it.|s71|Enable, Disable
> Clips > Assign Clips
clips|Assign Clips|Puts clips of a video server in the clip list.|s80|||vtr server
> Setup > Installation > More > Audio > Assign Source
audsrc|Audio Channel, Audio Source|Couples channels to an audio mixer.|s80,s81
> Setup > Installation > More > Audio
audfade|Fade Rate|Sound fades at the time of the video, or at its own time.|s82|Video, Audio
> Setup > More > Panel Modules
pmod|Panel Modules|Gives the modules and aux panels to a row.|s83,s85
# Color|s95,s96,s97,s66,s67|Correct the color of the video, and change the colors of the buttons.
> @Press a source button twice
ccy|Input Proc Amp, Bus Proc Amp|Adjusts gain, Cr, Cb, hue, black level and gamma of the input or of the bus.|s95,s96|||proc amp brightness color correction saturation
ccrgb|Input RGB, Bus RGB|Adjusts gain, offset and gamma of red, green and blue, for the input or the bus.|s96,s97|||color corrector
cccopy|Copy, Paste|Copies the correction to another source or bus.|s97
> Setup > Personality > Color Scheme
butcol|Color Settings|The colors of the buttons.|s66|||led light
> Setup > Personality > Color Scheme > Setup Xpt Colors
butxpt|Input, Color|A color of its own for a source.|s67
> Setup > Personality > Color Scheme > Load Color Scheme
butload|Scheme|Loads a ready-made set of colors.|s67
> Setup > Personality > Color Scheme > More > Select Skin
skin|Monitor Skin|The look of the menus.|s66|||theme
# Personality options|s45,s46,s47,s48,s49,s50,s51,s52,s53,s54,s55,s56,s57|Open HOME > Setup > Personality and pick the option with the Option knob. The names are as in that list.
> Setup > Personality
o1|0dB Audio Fader Location|Where 0 dB is on the audio faders.|s45
o2|Assign ME|Lets you give a row to another ME.|s45|On, Off
o3|Audio Cut Only|Sound cuts, also when the picture fades.|s45|On, Off
o4|Audio Transition|Changes the sound for any ME, or only for an ME on air.|s45|All, PGM
o5|Auto Key Alpha|The alpha when black is on an auto key: solid or see-through.|s45|Relaxed, Strict
o6|Auto Recall|Memories bring back KEYS ONLY, EFF DISS and the DVE wipe too.|s45|On, Off
o7|Auto Remove Key|Takes a key out of the next transition after you took it off air on its own.|s46|On, Off
o8|Aux Bus Names|Shows the number or the name.|s46|Aux N:M, Name
o9|Aux Bus Row Follow|The key bus follows the aux bus that you pick on an aux panel.|s46|On, Off
o10|Aux Bus Source|Shows the source next to the name.|s46|Name, Name & Source
o11|Bank 0 Lit|BANK is lit in bank 0.|s46|On, Off
o12|BKGD Double Press|A double press of BKGD or KEY also picks the keys on air.|s46|On, Off
o13|CC/Macro Attachments|Runs custom controls that are attached to buttons.|s46|On, Off
o14|CB1/2 Panel Enable|Lets a Carbonite Black panel connect.|s47|On, Off
o15|CC Global Recall|RECALL CLIP/CC runs custom controls (On) or loads clips (Off).|s47|On, Off
o16|CC Held Display|What the button shows while a custom control waits.|s47|Held/Paused, CC Name, Both
o17|CC Memory State|A custom control may change KEYS ONLY and EFF DISS of a memory.|s47|On, Off
o18|Chroma Key Mem Use|KEY MEM also keeps the chroma key settings.|s47|On, Off
o19|Clear Bus Hold|A full reset also clears held buses.|s47|On, Off
o20|DD Key Delegation|Which key bus has which keys on a Double-Down panel.|s47|Even On Top, Odd On Top, On Top, On Bottom
o21|Default Trans Active|Uses your own start times below after a reset.|s48|On, Off||default rate
o22|Default Trans Eff, FTB, Key, ME, Seq|The start times, in frames.|s48
o23|Double Press Rate|How fast a double press must be.|s48
o24|DSK Auto Cut|Takes the DSKs off when you pick a source on the program bus.|s48|On, Off
o25|Editor Pattern Codes|Shows the pattern numbers of an editor on the pattern buttons.|s48,s49
o26|Editor Trans Rates|Doubles the times that come from an editor.|s49|Normal, Double
o27|ExCamMoveOnTrans|A camera move starts with a transition.|s49|Off, On, Roll Clip
o28|Fixed Memories|Recalls a memory on the same ME (On), or as far from the program ME as before (Off).|s49|On, Off
o29|FTB Display|What the display at Fade to Black shows.|s49|FTB, SmrtConv
o30|Global Mem Num Entry|You can type punchpad values on the Global Memory module.|s49|On, Off
o31|GS MediaStore4 Mode|Global-Store 4 or the preview overlay. You can't have both.|s49|Still-Store, Pvw Overlay
o32|Grab Camera Time|Picks the camera on preview some seconds after a transition. 0 is off.|s49,s50
o33|GUI Scroll Controls|Knobs or arrow buttons on the screen.|s50|VKnobs, Buttons
o34|Key Cut Then Fade|CUT cuts a key on air, but fades it off air.|s50|On, Off
o35|Keypad Clip, DVE, Still and Wipe Entry|Which keypad picks a clip, DVE wipe, still or wipe.|s50,s51|None, ME, Global, Both
o36|Key Priority Display|The order of the keys in the display.|s51|Left to Right, Right to Left
o37|Knob List Expansion|How long the list of a knob stays large. 0 is not at all.|s51
o38|Log Level|How much goes into the log.|s51||Change it only if Ross support asks for it.
o39|Matte Limit|Limits colors to the RGB range.|s51|On, Off
o40|ME B Side Color|The button color of the B side of a split ME.|s51
o41|Memory Bank Cycle|How many banks you step through with BANK.|s51||Off if Quick Bank Select is on.
o42|Menu Mod Indicator|A mark on the menu that the Menu Keypad works on.|s52|On, Off
o43|Menu Numbers|Shows the numbers of the menus.|s52|On, Off
o44|Mouse Sensitivity|Speed of the mouse.|s52
o45|Multiple Customs|Run more than one custom control at a time, or only one.|s52|On, Off|The manual says that Off lets several run and that On allows only one. That does not fit the name, so try it first.
o46|Open Shortcut on Top|The quick buttons on the left open their menu in the top half.|s52|On, Off|Not advised by Ross: the panel is then not locked while the Installation menu is open.
o47|Panel Sleep Time|Minutes until the panel goes to sleep. 0 is never.|s52|||screen off sleep
o48|Pbus Memory|Stores and recalls on Pbus devices too.|s52
o49|Quick Bank Select|Press BANK, let go, then pick the bank.|s53|On, Off
o50|Recall Empty Memory|Lets you recall memories with nothing in them.|s53|On, Off
o51|Recall GS MediaStore, Recall ME-Store, Recall Whiteflash|Whether these come back with a memory.|s53|Never, Always, Attributes
o52|Re-entry Depth|More than 4 MEs in a row.|s53,s54|Prevent, Warn, Allow
o53|Re-entry Loops|Lets two MEs feed each other.|s54|On, Off
o54|Roll Clip Mode|What ROLL CLIP does.|s54|Play, Arm, Armed Always
o55|Roll Clip On-Air|Plays always, or only if the ME is on air.|s54|Always, On-Air Only
o56|Router Name on MV|Names of the router or of the switcher in the multiviewer.|s54|Router Name, Set Name
o57|Shift All Buses|SHIFT works for the whole row.|s54|On, Off
o58|Shift Locking|A double press keeps SHIFT on.|s54|On, Off
o59|Show Att'd Macros|Lights the buttons with a custom control attached.|s54,s55|On, Off
o60|Show CCs on Key Bus|Shows the name of the attached custom control.|s55|On, Off
o61|Show Last CC Pressed|The last custom control stays lit.|s55|On, Off
o62|Show Last Mem Recall|The last memory stays lit.|s55|On, Off
o63|Store Mode|Stays in store after storing, or goes back to recall.|s55|Hold, 1-Time
o64|Swap Keyer Cut&Paste|CUT and AUTO TRANS of the keyers trade places.|s55|Swap, Normal|This is the name in the manual. It is about cut and auto.
o65|Swap PGM/PST Buses|The program and preset rows trade places.|s56|Swap, Normal
o66|Swap Trans Cut&Auto|CUT and AUTO TRANS of the transition trade places.|s56|Swap, Normal
o67|Time Clock Source, Time Clock UMD Num|The clock comes from the switcher or from other gear.|s56|Internal, UMD Input
o68|TSL Names Follow|Shows names that come in by TSL.|s56|On, Off
o69|UltraChrome Color, Mode, Edge|How a new chroma key starts.|s56,s57
o70|Virtual Panel Enable|Lets you control the panel from a web browser.|s57|On, Off||remote
o71|Virtual Posn'r Reset|The positioner in the web browser jumps back by itself.|s57|On, Off
o72|VTR POL On-Air, VTR POL Prep'd|Time now or time left in the preview overlay.|s57|Current, Remaining, Off
o73|VNC Enable|Lets another computer look at the panel.|s57|On, Off
o74|Wake Up On Command|OverDrive wakes the panel.|s57|On, Off
> Setup > Personality > ME Maps
memap|ME Maps|Which ME each row has after a start or a full reset.|s57,s58
> Setup > Personality > Autofollow Setup
afol|Auto follow|Makes an ME, bus, keyer or transition copy what another one does.|s58,s59|||link gang mirror
> Setup > More
mlockmenu|Lock/Unlock Installation, Lock/Unlock Personality|Asks for a password before anyone can change these menus.|s124,s125|On, Off||lock menu password
> Setup > More > Exclusive Panel Menu Status
excl|Exclusive Panel Menu Status|Shows which panel is in the Installation menu, and can push it out.|s65
# State, tests and care|s103,s104,s105,s106,s107,s110,s111,s116,s119,s122,s123|Look here first if something is wrong.
> Status
stat|Status|State of the power, fans, temperature, sync and boards.|s104,s105|||error fault fan hot
statv|Version Info|The software versions.|s103
statns|Non-Sync Status|Shows which inputs are in step. Green is good, yellow is not.|s106
> Status > More > FSFC Status
statfs|FSFC Status|Which frame syncs and converters are in use.|s107
> Setup > Installed Options
optl|Installed Options|The options and boards that are in the switcher.|s108,s109,s111,s116|||license
> WEB > Other... > Install Options
optin|Install Options|Put in an option code or serial number.|s108
> Setup > Installation > More > Calibration > ADC Calibration
cal|Fader and positioner|Move them to all their ends and press Accept.|s110|||calibrate t-bar joystick drift
> More > Diagnostics > Panel Diagnostics
diagp|Panel tests|Test the buttons, lights, displays, knobs and ports.|s111,s112,s114,s115|||dead button led test
diaglog|Copy Panel Logs to USB|For Ross support.|s121|||log
> More > Diagnostics > Frame Diagnostics
diagf|Frame tests|Test tallies, contacts, GPI and ports.|s116,s117
> Setup > Installation > More > More > Recall Factory
fact|Factory Reset All|Sets one part, or everything, back to the start values.|s123,s124||The video format and the sync stay as they are.|factory default wipe
> Setup > Installation > More > More > Temperature Alarm
temp|Shutdown|Switches the boards off when the frame gets too hot. You get a warning first and have 15 minutes to stop it.|s124|On, Off||overheat
> WEB > Files > Configuration
bkup|Download All, Upload Configuration|Keeps the configuration of the switcher on a computer, or puts it back.|s122,s123|||backup restore
`;
const ACP=x=>x[0]=='s'?x.slice(1)+' of the Setup Manual':+x,ACM=[];
{let t,path='';for(const l of ACT.trim().split('\n')){if(!l.trim())continue;const c=l[0];if(c=='#'){const [n,p,what]=l.slice(2).split('|');ACM.push(t={n,p:p.split(',').map(ACP),what,items:[]});path='';continue}if(c=='>'){path=l.slice(1).trim();continue}
 const [id,n,what,p,opts,warn,k]=l.split('|');t.items.push({id,n,what,p:p.split(',').map(ACP),opts:opts||'',warn:warn||undefined,k:k||undefined,path,go:'a|'+id})}}
const acAt=p=>!p?'':p[0]=='@'?'Press '+p.slice(1).replace(/^Press /,'').replace(/^([^>]*?)( >|$)/,'$1$2')+' on the panel':p=='Punchpad'||p=='Color picker'||p.startsWith('DVE Menu')?p:p.startsWith('WEB')?p.replace('WEB','Web page of the frame'):'HOME > '+p;
