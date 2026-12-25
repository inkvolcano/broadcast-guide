/* Menus of the Zoom F8n Pro (p) and F8n (n), as pictured in their operation manuals. Start values are those in the pictures. Pages: F8n Pro / F8n. */
const F8_TREE = (t => {
  /* window.F8_V = 'o' is the first F8 (2015): the same menu as the F8n with these differences */
  if (typeof window == 'undefined' || window.F8_V != 'o') return t;
  const put = (a, b) => { if (!t.includes(a)) throw Error('F8 menu: ' + a); t = t.replace(a, b); };
  put(' Input Source ~~~51/80~ What each input takes. USB 1 to 4 is sound from a computer.', ' Input Source ~~~51/80~ What each track takes. Analog Input is the connector. USB 1 to 4 is sound from a computer, with Audio Interface with Rec on.');
  put('~ Mic ~c:Mic;Line;USB 1;', '~ Analog Input ~c:Analog Input;USB 1;');
  put('~ Line (+4dBu) ~c:Line (+4dBu);Normal (-10dBV)~105/115~ Match this with the device that is connected.', '~ Normal (-10dBV) ~c:Normal (-10dBV);Mic (-40dBV)~105/115~ Mic is for a device with only a microphone input.');
  put('n|*8 Trim Knob #', 'n|*8 Track Knob #'); put('F8n_Settings_180101', 'F8_Settings_140930');
  t = t.replace(/\n  USB Bus Power [^\n]*/, '').replace(/\n n\|Audio Out from USB[^\n]*/, '\n n|Audio Interface with Rec ~ Off ~c:Off;On~147~ Records on the SD cards and sends the sound to a computer at the same time.');
  put('~250/155~', '~250/155~');
  return t;
})(`
FINDER ~~x:finder~204/55~ Shows the SD cards, folders and takes. Here you select what to play, rename, copy, delete, and make a sound report.
META DATA (for Next Take) ~~~160/41~ Names and notes that go into the next recording.
 Note ~~~162/41~ A text that is saved with the take.
  Edit ~ No Slate ~k:40~162/41~ Type the note. Up to 40 characters.
  History ~~x:hist~163/42~ Choose a note that was used before.
 Scene Name Mode ~ Date ~c:None;Current Folder;Date;User Name~164/43~ How the recorder names a scene. None gives only a number. Current Folder uses the folder name, User Name your own text.
 User Scene Name ~~~166/44~ Your own scene name, for the mode User Name.
  Edit ~ Scene001 ~k:40~166/44~ Type the scene name.
  History ~~x:hist~167/45~ Choose a scene name that was used before.
 Scene Increment Mode ~ Numeric ~c:Numeric;Character~168/45~ What goes up when you press STOP and FF for the next scene: the number or the letter.
 Track Name ~~~173/48~ A name for each track. It goes into the file.
  *8 Track # ~~~174/48~
   Edit ~ Tr# ~k:16~174/48~ Type the track name. Up to 16 characters.
   History ~~x:hist~175/49~ Choose a track name that was used before.
 Take Reset Mode ~ Folder Change ~c:Off;Folder Change~170/46~ Folder Change starts the take number again at 001 in a new folder.
 Take Name Format ~ "Scene"-T*** ~c:"Scene"-T***;"Scene"_***~172/47~ How the take number stands behind the scene name.
INPUT ~~~51/80~ Everything about the eight inputs.
 Input Source ~~~51/80~ What each input takes. USB 1 to 4 is sound from a computer.
  *8+ Input # ~ Mic ~c:Mic;Line;USB 1;USB 2;USB 3;USB 4~52/80~
 Ambisonic Mode ~~~85/101~ For a recording with an Ambisonics microphone on inputs 1 to 4, or 1 to 8.
  p|Format ~ Off ~c:Off;FuMa;AmbiX;Ambisonics A (Stereo Monitor);FuMa (Dual);AmbiX (Dual);FuMa+AmbiX;FuMa+Ambisonics A;AmbiX+Ambisonics A~86~ The Ambisonics format of the recording. Ambisonics A keeps the raw signal. The choices with Dual or + record two versions.
  n|Format ~ Off ~c:Off;FuMa;AmbiX;Ambisonics A (Stereo Monitor);FuMa (Dual);AmbiX (Dual);FuMa+AmbiX;FuMa+Ambisonics A;AmbiX+Ambisonics A~102~ The Ambisonics format of the recording. Ambisonics A keeps the raw signal. The choices with Dual or + record two versions.
  Mic Position ~ Upright ~c:Upright;Upside Down;Endfire~91/106~ How the microphone stands, so that directions stay right.
 HPF ~~~55/82~ High-pass filter. Cuts wind, popping and other low noise.
  *8+ Input # ~ Off ~n:Off;10..240/10;=#Hz~56/82~
 Input Limiter ~~~58/83~ Holds back loud peaks so that they do not distort.
  *8+ Input # ~~~58/83~
   On/Off ~ Off ~c:Off;On (Normal);On (Advanced)~59/84~ On (Advanced) looks ahead and stops distortion better, but adds 1 ms delay.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~62/86~ Hard Knee only touches peaks above the threshold. Soft Knee starts about 6 dB earlier and is gentler.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~62/86~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~63/86~ How fast the limiter starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~63/86~ How long the limiter goes on after the peak.
   Target Level ~ ±0dBFS ~n:-16..0/1+;=#dBFS~65/88~ Only with On (Advanced). The signal never gets louder than this.
 Phase Invert ~~~66/89~ Turns the phase of an input around. Useful when two microphones cancel each other out.
  *8+ Input # ~ Off ~c:Off;On~67/89~
 Phantom ~~~68/90~ Power for condenser microphones.
  On/Off ~~~69/90~ Phantom power for each input.
   *8+ Input # ~ Off ~c:Off;On~69/91~
  Voltage (For All Inputs) ~ +48V ~c:+24V;+48V~71/92~ A microphone that is fine with a lower voltage saves battery power at +24V.
  Power Saving (For All Inputs) ~ Off ~c:Off;On (Phantom off during play back)~73/92~ Stops the phantom power during playback.
 Plugin Power ~ Off ~c:Off;On~74/93~ For a microphone on the MIC/LINE input jack of a mic capsule. Grey until such a capsule is connected.
 Input Delay ~~~75/94~ Delays an input, to line up microphones that stand at different distances.
  *8+ Input # ~ 0.0ms ~n:0..30/0.1;=#ms~76/94~
 Stereo Link Mode ~~~78/95~ What a linked pair does: normal stereo, or change mid-side sound into left and right.
  *4+ Input @ ~ Stereo Link ~c:Stereo Link;MS Stereo Link~78/96~
 Trim Link ~~x:trimlink~80/97~ Joins the trim of several inputs, so that one knob moves them together.
 PFL Mode ~~~53/81~ What you hear on the PFL screen: PFL is the sound before the fader, SOLO after it.
  *8+ Input # ~ PFL ~c:PFL;SOLO~54/81~
 Auto Mix ~~~83/99~ Mixes the microphones by itself. Useful when several people speak.
  *8+ Input # ~ Off ~c:Off;On~83/99~
OUTPUT ~~~93/108~ Headphones, MAIN OUT and SUB OUT.
 Headphone ~~~93/108~ What you hear on the headphones, and how loud.
  Headphone Routing ~~x:route.H~93/108~ Which tracks go to the left and the right ear, before or after the fader. There are ten settings.
  Alert Tone Level ~ -20dBFS ~n:Off;-48..-12/1;=#dBFS~97/111~ Volume of the beeps, such as at the start and stop of a recording.
  Volume Curve ~ Linear ~c:Linear;A Curve;S Curve~99/112~ How the volume grows when you turn the headphone knob.
  Digital Boost ~ ±0dB ~n:0..24/1+;=#dB~101/113~ Makes the headphones louder, so that you hear less of the sound around you.
 Output On/Off ~~~102/114~ Switches outputs off that you do not use.
  MAIN OUT 1/2 ~ On ~c:Off;On~103/114~ The two TA3 connectors.
  SUB OUT 1/2 ~ On ~c:Off;On~103/114~ The mini jack.
  All ~~all:~102/114~ Sets every output at once.
 Output Level ~~~104/115~ The standard level of the outputs.
  MAIN OUT 1/2 ~ Line (+4dBu) ~c:Line (+4dBu);Normal (-10dBV)~105/115~ Match this with the device that is connected.
  SUB OUT 1/2 ~ Normal (-10dBV) ~c:Normal (-10dBV);Mic (-40dBV)~105/115~ Mic is for a device with only a microphone input.
 Output Delay ~~~108/117~ Delays an output, to match other devices.
  MAIN OUT 1 ~ 0.0Frames ~n:0..10/0.1;=#Frames~109/117~ How long a frame lasts depends on the timecode frame rate.
  MAIN OUT 2 ~ 0.0Frames ~n:0..10/0.1;=#Frames~109/117~ The same for MAIN OUT 2.
  SUB OUT 1 ~ 0.0Frames ~n:0..10/0.1;=#Frames~109/117~ The same for SUB OUT 1.
  SUB OUT 2 ~ 0.0Frames ~n:0..10/0.1;=#Frames~109/117~ The same for SUB OUT 2.
  All ~~all:~102/114~ Sets every output at once.
 Output Limiter ~~~110/118~ Protects devices on the outputs against loud peaks.
  MAIN OUT 1/2 ~~~111/118~ The limiter of MAIN OUT.
   On/Off ~ Off ~c:Off;On~111/118~ Switches the limiter on.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~113/120~ Hard Knee only touches peaks above the threshold. Soft Knee starts earlier and is gentler.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~113/120~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~114/121~ How fast it starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~114/121~ How long it goes on.
   Link ~ On ~c:Off;On~114/121~ Lets the limiter work on both outputs of the pair at the same time.
  SUB OUT 1/2 ~~~111/118~ The limiter of SUB OUT, with the same settings.
   On/Off ~ Off ~c:Off;On~111/118~ Switches the limiter on.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~113/120~ The same as for MAIN OUT.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~113/120~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~114/121~ How fast it starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~114/121~ How long it goes on.
   Link ~ On ~c:Off;On~114/121~ Works on both outputs at the same time.
  All ~~all:~102/114~ Sets every output at once.
 MAIN OUT Routing ~~x:route.M~115/122~ Which tracks go to MAIN OUT 1 and 2, before or after the fader.
 SUB OUT Routing ~~x:route.S~117/123~ Which tracks go to SUB OUT 1 and 2.
REC ~~~119/25~ File format, sampling rate and other recording settings.
 Rec to SD1 ~ Track1-8 (Poly WAV) ~c:None;Track1-8 (Poly WAV);Track1-8 (Mono/Stereo WAV);Track1-8 + L/R (Poly WAV);Track1-8 + L/R (Mono/Stereo WAV);L/R (Stereo WAV);L/R (Stereo MP3)~120/25~ What goes on card 1. Poly is one file for all tracks. Give both cards the same setting to make a backup at once.
 Rec to SD2 ~ Track1-8 (Poly WAV) ~c:None;Track1-8 (Poly WAV);Track1-8 (Mono/Stereo WAV);Track1-8 + L/R (Poly WAV);Track1-8 + L/R (Mono/Stereo WAV);L/R (Stereo WAV);L/R (Stereo MP3)~120/25~ What goes on card 2.
 Sample Rate ~ 48kHz ~c:44.1kHz;47.952kHz;47.952kHz (F);48kHz;48.048kHz;48.048kHz (F);88.2kHz;96kHz;192kHz~124/30~ The sampling rate. The rates with (F) work the same, but the file says 48 kHz, for software that does not know the other rates.
 p|WAV Bit Depth ~ 32-bit Float ~c:16-bit Linear;24-bit Linear;32-bit Float~125~ 32-bit Float can hold very loud and very soft sound without a perfect trim.
 n|WAV Bit Depth ~ 24 ~c:16;24~31~ The bit depth of WAV files.
 MP3 Bit Rate ~ 320kbps ~c:128kbps;192kbps;320kbps~127/32~ The quality of MP3 files.
 n|Dual Channel Rec ~~~33~ Records inputs 1 to 4 a second time on tracks 5 to 8, at another level, as a safety copy.
  *4 Input # ~ Off ~c:Off;On~33~
 Pre Rec ~ Off ~c:Off;On (6sec)~129/35~ Keeps the last 6 seconds before you press REC.
 File Max Size ~~~130/36~ How large a file may get, and what the counter does then.
  Size ~ 2GB ~c:512MB;640MB;1GB;2GB~131/36~ Longer recordings go on in a new take, with no gap.
  Time Counter ~ Reset ~c:Continuous;Reset~133/37~ Let the counter go on, or start at zero, when a new file starts.
PLAY ~~~199/54~ Settings for playback.
 Play Mode ~ Play All ~c:Play One;Play All;Repeat One;Repeat All~200/54~ One take, all takes after each other, or repeated.
TIMECODE ~~~137/126~ Timecode in and out, frame rate and clock.
 Timecode ~~x:tc~137/126~ The timecode screen, with the internal and the external timecode.
 Auto Rec Delay Time ~ 0.0s ~n:0..8/0.1;=#s~152/133~ For the mode Ext Auto Rec: how long timecode must come in before the recording starts.
 Start Timecode ~~~153/134~ What the timecode does when you switch on.
  Mode ~ Restart Time ~c:Restart Time;RTC~154/134~ Start at the Restart Time, or at the time of the clock.
  RTC Timecode Calibration ~~y:Execute RTC Timecode Calibration.|Are you sure?|( Execution Time :  2h 00m )>Complete !|%~156/135~ Makes the clock agree with the timecode, for a smaller error after the power was off. Takes 2 hours.
SLATE ~~~178/137~ The built-in microphone and test tone.
 Slate Mic ~~~178/137~ The microphone in the front, for spoken notes.
  Level ~ +20dB ~n:0..24/1+;=#dB~179/137~ How loud the slate mic is.
  Routing ~~x:slate.Mic~180/138~ Which tracks get the slate mic.
  On/Off ~ On ~c:Off (Lock);On~184/139~ Off (Lock) stops the slate switch, so that nobody records it by accident.
 Slate Tone ~~~185/140~ The test tone.
  Level ~ -20dBFS ~n:-20..0/1+;=#dBFS~186/140~ How loud the tone is.
  Frequency ~ 1000Hz ~n:100..10000/100;=#Hz~188/141~ How high the tone is.
  Routing ~~x:slate.Tone~189/142~ Which tracks get the tone.
  On/Off ~ On ~c:Off (Lock);On~193/143~ Off (Lock) stops the slate switch.
SYSTEM ~~~278/161~ Clock, power, displays, buttons and firmware.
 Date/Time (RTC) ~~~278/19~ The clock.
  Date Format ~ yy/mm/dd ~c:mm/dd/yy;dd/mm/yy;yy/mm/dd~280/20~ The order of the date. It is also used in file names.
  Set Date/Time ~~x:date~279/19~ Sets the clock.
 Power Source ~~x:power~283/22~ Tells the recorder which battery is connected, so that it can show the charge and switch in time.
 Auto Power Off ~ On ~c:Off;On~281/21~ Switches off after 10 hours without use.
 Home Timecode Display Size ~ Small ~c:Small;Big~263/161~ Big shows the timecode larger than the counter on the home screen.
 Level Meter ~~~264/162~ How the level meters look.
  Type ~ Peak Only ~c:Peak Only;Peak + VU;VU Only~265/162~ Peak shows the highest level, VU a slower average.
  Peak Hold Time ~ 2sec ~c:Off;1sec;2sec;3sec;4sec;5sec;6sec;7sec;8sec;9sec;10sec~265/163~ How long the highest level stays in sight.
  Resolution ~ Segment ~c:Segment;Solid~266/163~ Segment shows blocks, Solid a smooth bar.
  Level Meter View ~~~267/164~ Which meters the four meter screens show.
   *4 View# ~~~267/164~
    Track 1/2 ~ 1 ~b:box~267/164~ Shown when ticked.
    Track 3/4 ~ 1 ~b:box~267/164~ Shown when ticked.
    Track 5/6 ~ 1 ~b:box~267/164~ Shown when ticked.
    Track 7/8 ~ 1 ~b:box~267/164~ Shown when ticked.
    Track L/R ~ 1 ~b:box~267/164~ Shown when ticked.
    MAIN OUT 1/2 ~ 1 ~b:box~267/164~ Shown when ticked.
    SUB OUT 1/2 ~ 1 ~b:box~267/164~ Shown when ticked.
  Track Name View ~ Off ~c:Off;On~268/165~ Shows the track names over the meters.
  Reference Level ~ Normal Level ~c:Normal Level;Low Level~269/166~ Which level counts as the reference on the meters.
 LED Brightness ~ 60 ~n:5..100/5~270/167~ Brightness of the meter lights on the front.
 LCD ~~~271/168~ The display.
  Brightness ~ 60 ~n:5..100/5~272/168~ Brightness of the display.
  Power Saving ~ On (Low-Backlight) ~c:Off;On (Low-Backlight);On (Backlight-Off)~272/169~ Dims the display after 30 seconds without use. Works on batteries or external DC power.
  Outdoor Mode ~ Off ~c:Off;On~273/169~ Black on white, easier to read in sunlight.
 PLAY Key Option ~~~274/170~ What the PLAY button does during recording and playback.
  Recording ~ Pause & Mark ~c:Pause Only;Pause & Mark;Mark Only~275/171~ During recording.
  Playing ~ Pause Only ~c:Pause Only;Pause & Mark;Mark Only~275/171~ During playback.
 Track Knob Option ~ Fader ~c:Trim;Fader;Mixer~46/76~ What the eight track knobs do, and how the home screen looks.
 Key Hold Target ~~~276/172~ Which buttons the key hold locks. A lock means: locked during key hold.
  Track 1 - 8 ~ 1 ~b:lock~276/172~ The track buttons.
  PFL 1 - 8 ~ 1 ~b:lock~276/172~ The PFL buttons.
  p|*8 Track Knob # ~ 1 ~b:lock~276/172~
  n|*8 Trim Knob # ~ 1 ~b:lock~276/172~
  Slate Mic ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  Slate Tone ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  Encoder ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  MENU ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  HP Volume ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  REW ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  STOP ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  FF ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  PLAY ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
  REC ~ 1 ~b:lock~276/172~ Locked during key hold when the lock shows.
 Shortcut List ~~~300/178~ Shows the button combinations.
  Display Next Take ~ STOP (hold) ~i:~300/178~ Shows the name of the next take.
  Scene Increment ~ STOP + FF ~i:~300/178~ Goes to the next scene.
  False Take ~ REW (hold) ~i:~300/178~ Moves the last take to the FALSE TAKE folder.
  Take Number -1 / +1 ~ FF (hold) ~i:~300/178~ Changes the next take number.
  User Scene Name Edit ~ STOP + Tr1 ~i:~300/178~ Opens the scene name.
  Track Name Edit ~ STOP + Tr2 ~i:~300/178~ Opens the track names.
 Backup/Load Settings ~~~286/179~ Saves the settings on a card, or gets them back.
  *2 SD# ~~~286/179~
   p|Backup ~ F8nP_Settings_210101 ~k:20~287~ Saves the settings under this name.
   n|Backup ~ F8n_Settings_180101 ~k:20~179~ Saves the settings under a name of your own.
   Load/Delete ~~x:load~289/180~ Chooses a saved file.
 Factory Reset ~~y:Reset all settings.|Are you sure?~290/181~ Puts every setting back to how it left the factory.
 Firmware Version ~~x:fw~298/182~ Shows the versions of the software.
SD CARD ~~~291/173~ Looks after the cards.
 Information ~~x:sdinfo~291/173~ Free space, size and time left on both cards.
 Performance Test ~~~292/174~ Checks if a card is fast enough.
  *2 SD# ~~~292/174~
   Quick Test ~~y:Execute Quick Test.|Are you sure?>Result : OK|0%              50%              100%|%~293/174~ A short check.
   Full Test ~~y:Execute Full Test.|Are you sure?|( Estimated Time :  0h 03m )>Result : OK|0%              50%              100%|%~295/175~ Checks the whole card.
 Format ~~~296/177~ Makes a card ready for the recorder. This deletes everything on it.
  *2 SD# ~~y:Format SD Card.|Are you sure?~297/177~
USB ~~~231/144~ What the recorder does on a computer, phone or tablet.
 SD Card Reader ~~x:reader~231/144~ Lets a computer open the cards.
 p|Audio Interface ~~~234~ Turns the recorder into an audio interface for a computer or tablet.
  Stereo Mix (iPad) ~~x:aif~235~ Two inputs and two outputs, for an iPad.
  Multi Track (PC/Mac) ~~~235~ Every track goes to the computer.
   Linear ~~x:aif~235~ Normal sound files.
   Float ~~x:aif~235~ 32-bit float sound.
 n|Audio Interface ~~~145~ Turns the recorder into an audio interface for a computer or tablet.
  Stereo Mix (PC/Mac) ~~x:aif~145~ Two inputs and two outputs.
  Stereo Mix (iPad) ~~x:aif~145~ Two inputs and two outputs, for an iPad.
  Multi Track (PC/Mac) ~~x:aif~145~ Every track goes to the computer.
 FRC-8 ~~~245/152~ The optional ZOOM FRC-8 fader controller.
  Connect ~~x:frc~245/152~ Connects the FRC-8.
  User Key ~~~250/155~ What the three user keys of the FRC-8 do.
   User 1 ~ Slate Tone ~c:None;Slate Mic;Slate Tone;Mark;Set Trim Link;Hold;Clear Clip Indicator~251/155~ What user key 1 does.
   User 2 ~ Mark ~c:None;Slate Mic;Slate Tone;Mark;Set Trim Link;Hold;Clear Clip Indicator~251/155~ What user key 2 does.
   User 3 ~ Clear Clip Indicator ~c:None;Slate Mic;Slate Tone;Mark;Set Trim Link;Hold;Clear Clip Indicator~251/155~ What user key 3 does.
  Knob/Fader Mode ~ Absolute ~c:Absolute;Safety~249/154~ What happens when a fader of the FRC-8 does not stand where the setting is.
  Power Source ~~i:~252/156~ The battery settings of the FRC-8.
  Keyboard Type ~ US ~c:US;JP~247/153~ The computer keyboard that is connected to the FRC-8.
  USB Bus Power ~ Not Supply ~c:Not Supply;Supply to FRC-8~255/157~ Lets the recorder power the FRC-8.
  LED Brightness ~ 60 ~n:5..100/5~257/158~ Brightness of the lights on the FRC-8.
  Firmware Version ~~i:~259/159~ The version of the FRC-8.
  Update Firmware ~~i:~259/160~ Updates the FRC-8.
 p|Audio Interface with Rec ~ Off ~c:Off;On~238~ Audio interface and recording on the cards at the same time.
 n|Audio Out from USB ~ Off ~c:Off;On~147~ Sends the sound to a computer while the recorder records on the cards.
`);
if (typeof module != 'undefined') module.exports = F8_TREE;
