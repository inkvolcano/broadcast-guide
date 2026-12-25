/* Menus of the Zoom F4, as pictured in the operation manual. Start values are those in the pictures. pics.### = picture of the display from the manual. */
const F4_TREE = `
FINDER ~~x:pics.150,151,152,154~52~ Shows the SD cards, folders and takes. Turn to see the pictured steps. OPTION opens what you can do with the card or the take.
 SD card menu ~~~67~ Press OPTION while a card is selected.
  Select ~~i:~54~ Uses this card, folder or take for playback and recording.
  Create Sound Report ~~~68~ Makes a list of the takes with their notes (a CSV file) on the card.
   Create ~~y:Are you sure?~68~ Makes the report.
   Info Edit ~~~68~ A comment for the report.
    Comments ~~~68~ The text of the comment.
     Edit ~~k:40~68~ Type the comment.
     History ~~c:<None>~69~ Comments used before.
 Take menu ~~~54~ Press OPTION while a take is selected.
  Select ~~y:Are you sure?~54~ Plays this take next, and goes back to the home screen.
  Metadata Edit ~~~60~ Changes the notes and names that are saved in the take.
   Note ~~~61~ The note of this take.
    Edit ~ Good Take ~k:40~61~ Type the note.
    History ~~c:Good Take;Bad Take;Scratch Take;Tail Slate;No Slate~61~ Choose a note used before.
   Scene ~~~62~ The scene name of this take.
    Edit ~ Scene001 ~k:40~62~ Type the scene name.
    History ~~c:Scene001;Scene002;<None>~62~ Choose a scene name used before.
   Take ~~x:pics.205,206~63~ The take number.
   Circle ~ Not Circled ~c:Not Circled;Circled~63~ Marks a good take.
   Folder(Tape) ~ Project1 ~k:40~64~ The folder or tape name.
   Project ~ Project1 ~k:40~64~ The project name.
   Track Name ~~~65~ The track names of this take.
    *6 Track # ~~~65~
     Edit ~ Tr# ~k:16~65~ Type the track name.
     History ~~c:Boom;Mic;Line;Wireless;Mix~66~ Choose a track name used before.
  Rename ~ Scene_001 ~k:45~54~ Changes the name of the folder or take.
  Information ~~x:pics.166~55~ Date, time, timecode, format, length and size of the take.
  Mark List ~~x:pics.162,164~55~ The marks in this take. Choose one to start playback there. An E mark was set by the recorder when sound skipped.
  Copy ~~x:pics.171,168,169~56~ Tick the takes, press OPTION and choose where they go.
  Delete ~~x:pics.175,173~57~ Tick the takes and press OPTION. They go to the TRASH folder.
 New Folder ~ Folder001 ~k:40~53~ Makes a folder. It becomes the recording folder.
 Empty TRASH or FALSE TAKE ~~x:pics.180,181,177~58~ Select the folder and press OPTION. Emptying TRASH deletes for good. Emptying FALSE TAKE moves the takes to TRASH.
METADATA (Next Take) ~~~40~ Names and notes that go into the next recording.
 Note ~~~40~ A text that is saved with the take.
  Edit ~ Good Take ~k:40~40~ Type the note.
  History ~~c:Good Take;Bad Take;Scratch Take;Tail Slate;No Slate~41~ Choose a note used before.
 Scene ~~~42~ How scenes are named and numbered.
  Name Mode ~ Date ~c:None;Current Folder;Date;User Name~42,43~ None gives only a number. Current Folder uses the folder name, Date the date, User Name your own text.
  User Scene Name ~~~43~ Your own scene name, for the mode User Name.
   Edit ~ Scene001 ~k:40~43~ Type the scene name.
   History ~~c:Scene001;Scene002;<None>~44~ Choose a scene name used before.
  Increment Mode ~ Numeric ~c:Numeric;Character~44~ What goes up when you press STOP and FF for the next scene: the number or the letter.
 Take ~~~45~ How takes are numbered.
  Reset Mode ~ Folder Change ~c:Off;Folder Change~45~ Folder Change counts on from the highest number in the new folder. With Off the number simply goes on.
  Number Format ~ "_***" ~c:"-T***";"_***"~46~ How the take number stands behind the scene name.
 Track Name ~~~47~ A name for each track.
  *6 Track # ~~~47~
   Edit ~ Tr# ~k:16~48~ Type the track name. Up to 16 characters.
   History ~~c:Boom;Mic;Line;Wireless;Mix~48~ Choose a track name used before.
INPUT ~~~73~ Everything about the inputs.
 HPF ~~~74~ High-pass filter. Cuts wind, popping and other low noise.
  *4+ Input # ~ Off ~n:Off;80..240/10;=#Hz~74~
  Input 5/6 ~ Off ~n:Off;80..240/10;=#Hz~74~ The same for the pair 5/6.
 Input Limiter ~~~75~ Holds back loud peaks so that they do not distort.
  *4+ Input # ~~~75~
   On/Off ~ Off ~c:Off;On~76~ Switches the limiter on.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~76~ Hard Knee only touches peaks above the threshold. Soft Knee starts about 6 dB earlier and is gentler.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~77~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~77~ How fast the limiter starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~78~ How long the limiter goes on after the peak.
  Input 5/6 ~~~75~ The same settings for the pair 5/6.
   On/Off ~ Off ~c:Off;On~76~ Switches the limiter on.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~76~ How the limiter works near the threshold.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~77~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~77~ How fast the limiter starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~78~ How long the limiter goes on.
 Phase Invert ~~~79~ Turns the phase of an input around, for microphones that cancel each other out.
  *6+ Input # ~ Off ~c:Off;On~79~
 Phantom ~~~80~ Power for condenser microphones.
  On/Off ~~~81~ Phantom power for each input. Only use it with equipment that is made for it.
   *4+ Input # ~ Off ~c:Off;On~81~
  Voltage (All) ~ +48V ~c:+24V;+48V~81~ A microphone that is fine with less voltage saves power at +24V.
  Power Saving (All) ~ Off ~c:Off;On (During playback)~82~ Stops the phantom power during playback.
 Plugin Power ~ Off ~c:Off;On~83~ For a microphone on the MIC/LINE jack of a mic capsule.
 Input Delay ~~~84~ Delays an input, to line up microphones that stand at different distances. Not at 192 kHz.
  *6+ Input # ~ 0.0ms ~n:0..30/0.1;=#ms~84~
 Stereo Link ~~~85~ Joins two inputs to a stereo pair, or turns mid-side sound into stereo.
  *2+ Input @ ~~~85~
   On/Off ~ Off ~c:Off;On~86~ Links the two inputs.
   Mode ~ Stereo Link ~c:Stereo Link;MS Stereo Link~86~ MS Stereo Link: the odd input is the mid microphone, the even one the side microphone.
 Trim Link ~~x:pics.307~87~ Joins the trim of several inputs. The knob of the first one then moves them all.
 PFL Mode ~~~73~ What you hear on the PFL screen: PFL is the sound before the fader, SOLO after it.
  *4+ Input # ~ PFL ~c:PFL;SOLO~73~
  Input 5/6 ~ PFL ~c:PFL;SOLO~73~ The same for the pair 5/6.
OUTPUT ~~~90~ Headphones, MAIN OUT and SUB OUT.
 Fader ~~~96~ The volume of the outputs. The manual shows this line after a press on the OUTPUT button.
  MAIN OUT 1/2 ~ ±0.0dB ~n:Mute;-48..12/0.5+;=#dB~96~ Volume of the XLR outputs.
  SUB OUT 1/2 ~ ±0.0dB ~n:Mute;-48..12/0.5+;=#dB~96~ Volume of the mini jack.
  All ~~all:~96~ Sets both at once.
 Routing ~~~90~ Which tracks go to which output, before or after the fader.
  Headphone Routing ~~x:pics.319,322,323~90,91~ Press on a box to go through before the fader, after the fader and off. MS turns mid-side sound into stereo. MONO MIX makes it mono.
  MAIN OUT Routing ~~x:pics.325~92~ Tracks 1 to 6 or the L/R mix, not both.
  SUB OUT Routing ~~x:pics.329~93~ Tracks 1 to 6 or the L/R mix, not both.
 On/Off ~~~94~ Switch off an output that you do not use, to save power.
  MAIN OUT 1/2 ~ On ~c:Off;On~94~ The two XLR outputs.
  SUB OUT 1/2 ~ On ~c:Off;On~94~ The mini jack.
  All ~~all:~94~ Sets both at once.
 Level ~~~95~ The standard level of SUB OUT.
  SUB OUT 1/2 ~ Normal (-10dBV) ~c:Normal (-10dBV);Mic (-40dBV)~95~ Mic is for a camera with only a microphone input.
 Output Delay ~~~97~ Delays an output, to match other devices. Not at 192 kHz.
  MAIN OUT 1 ~ 0.0Frames ~n:0..10/0.1;=#Frames~97~ How long a frame lasts depends on the timecode frame rate.
  MAIN OUT 2 ~ 0.0Frames ~n:0..10/0.1;=#Frames~97~ The same for MAIN OUT 2.
  SUB OUT 1 ~ 0.0Frames ~n:0..10/0.1;=#Frames~97~ The same for SUB OUT 1.
  SUB OUT 2 ~ 0.0Frames ~n:0..10/0.1;=#Frames~97~ The same for SUB OUT 2.
  All ~~all:~97~ Sets every output at once.
 Output Limiter ~~~98~ Protects devices on the outputs against loud peaks.
  MAIN OUT 1/2 ~~~98~ The limiter of MAIN OUT.
   On/Off ~ Off ~c:Off;On~98~ Switches the limiter on.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~99~ Hard Knee only touches peaks above the threshold. Soft Knee starts earlier.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~99~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~100~ How fast it starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~100~ How long it goes on.
   Link ~ On ~c:Off;On~101~ Lets the limiter work on both outputs of the pair at the same time.
  SUB OUT 1/2 ~~~98~ The limiter of SUB OUT, with the same settings.
   On/Off ~ Off ~c:Off;On~98~ Switches the limiter on.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~99~ The same as for MAIN OUT.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~99~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~100~ How fast it starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~100~ How long it goes on.
   Link ~ On ~c:Off;On~101~ Works on both outputs at the same time.
  All ~~all:~98~ Sets both at once.
 HP Alert Tone Lvl ~ -20dBFS ~n:Off;-48..-12/1;=#dBFS~102~ Volume of the beeps in the headphones, such as at the start and stop of a recording.
REC/PLAY ~~~23~ File format, sampling rate and playback.
 Rec to SD1 ~ Tr1-6 (POLY WAV) ~c:None;Tr1-6 (POLY WAV);Tr1-6 (MONO/ST WAV);Tr1-6+L/R (POLY WAV);Tr1-6+L/R (MONO/ST WAV);L/R (STEREO WAV);L/R (STEREO MP3)~23~ What goes on card 1. POLY is one file for all tracks. Give both cards the same setting to make a backup at once.
 Rec to SD2 ~ Tr1-6 (POLY WAV) ~c:None;Tr1-6 (POLY WAV);Tr1-6 (MONO/ST WAV);Tr1-6+L/R (POLY WAV);Tr1-6+L/R (MONO/ST WAV);L/R (STEREO WAV);L/R (STEREO MP3)~23~ What goes on card 2.
 Sample Rate ~ 48kHz ~c:44.1kHz;47.952kHz;47.952kHz (F);48kHz;48.048kHz;48.048kHz (F);88.2kHz;96kHz;192kHz~30~ The sampling rate.
 WAV Bit Depth ~ 24 ~c:16;24~31~ The bit depth of WAV files.
 MP3 Bit Rate ~ 320kbps ~c:128kbps;192kbps;320kbps~32~ The quality of MP3 files.
 Dual Channel Rec ~~~33~ Records inputs 1 and 2 a second time on tracks 3 and 4, at another level, as a safety copy.
  *2+ Input # ~ Off ~c:Off;On~33~
 Pre Rec ~ Off ~c:Off;On (6sec)~35~ Keeps the last 6 seconds before you press REC.
 File Max Size ~ 2GB ~c:512MB;640MB;1GB;2GB~36~ Longer recordings go on in a new take, with no gap.
 Play Mode ~ Play All ~c:Play One;Play All;Repeat One;Repeat All~51~ One take, all takes after each other, or repeated.
TIMECODE (TC) ~~~105~ Timecode in and out, frame rate and clock.
 Mode ~~~105~ How the timecode runs.
  Mode ~ Int Free Run ~c:Off;Int Free Run;Int Record Run;Int RTC Run;Ext;Ext Auto Rec~106~ Free Run always runs. Record Run only runs while you record. RTC Run follows the clock. Ext follows the TIME CODE input. Ext Auto Rec also starts the recording by itself.
  Int Auto Mute ~ Off ~c:Off;On~107~ Stops the timecode output while you do not record.
  Ext Audio CLK Sync ~ Off ~c:Off;On~107~ Lets the audio clock follow the incoming timecode. Only with Ext.
  Ext Continuous ~ Off ~c:Off;On~108~ Counts on by itself when the incoming timecode stops. Only with Ext.
 FPS ~ 29.97D ~c:23.976ND;24ND;25ND;29.97ND;29.97D;30ND;30D~109~ The frame rate. Give it the same value as the camera.
 Jam ~~x:pics.398~110~ Sets the internal timecode to the one that comes in.
 Restart ~~x:pics.402,403~111~ Starts the internal timecode from a value that you set.
 Auto Rec Delay ~ 0.0s ~n:0..8/0.1;=#s~112~ For Ext Auto Rec: how long timecode must come in before the recording starts.
 Ubits ~~~113~ Up to eight numbers and letters that travel with the timecode, for example the date.
  Mode ~ uu uu uu uu ~c:uu uu uu uu;mm dd yy uu;dd mm yy uu;yy mm dd uu~113~ uu is yours to fill in. The others take the date from the clock.
  Edit ~~x:pics.414,416~114~ Set each uu with 0 to 9 and A to F.
 Start TC ~ Restart Time ~c:Restart Time;RTC~115~ What the timecode does when you switch on: start at the Restart value, or go on with the clock.
SLATE TONE ~~~116~ The test tone.
 Level ~ -20dBFS ~n:-20..0/1+;=#dBFS~116~ How loud the tone is.
 Frequency ~ 1000Hz ~n:100..10000/100;=#Hz~117~ How high the tone is.
 Routing ~~x:pics.429~117~ Which tracks and outputs get the tone.
 On/Off ~ On ~c:Off (Lock);On~118~ Off (Lock) stops the button, so that nobody records the tone by accident.
SYSTEM ~~~133~ Clock, power, display and firmware.
 Power Source ~~x:pics.044,049,051~20~ Tells the recorder which supply is connected, so that it can show the charge. Turn to choose, press to change.
  Shutdown Voltage ~ 9.0V ~i:~20~ Below this voltage of the external supply, the recorder stops the recording and switches to the batteries, or off.
  Battery Type ~ Alkaline ~c:Alkaline;Ni-MH;Lithium~21~ Choose the kind of AA batteries.
  Nominal Voltage ~ 12.0V ~c:12.0V;13.2V;14.4V;14.8V~21~ The normal voltage of the external supply.
 Level Meter ~~~133~ How the level meters look.
  Type ~ Peak Only ~c:Peak Only;Peak + VU;VU Only~134~ Peak shows the highest level, VU a slower average.
  Peak Hold Time ~ 2sec ~c:Off;1sec;2sec;3sec;4sec;5sec;6sec;7sec;8sec;9sec;10sec~134~ How long the highest level stays in sight.
  Level Meter View ~~~135~ Which meters the four meter screens show. At most four can be ticked.
   *4 View# ~~~135~
    Track 1/2 ~ 1 ~b:box~135~ Shown when ticked.
    Track 3/4 ~ 1 ~b:box~135~ Shown when ticked.
    Track 5/6 ~ 1 ~b:box~135~ Shown when ticked.
    Track L/R ~ 1 ~b:box~135~ Shown when ticked.
    MAIN OUT 1/2 ~~b:box~135~ Shown when ticked.
    SUB OUT 1/2 ~~b:box~135~ Shown when ticked.
 LCD ~~~136~ The display.
  Backlight ~ 3min ~c:Off;On;1min;2min;3min;4min;5min~136~ When the light goes off without use.
  Contrast ~ 5 ~n:1..10/1~137~ How dark the letters are.
  Home TC Size ~ Small ~c:Small;Big~137~ Big shows the timecode larger than the counter on the home screen.
 LED Brightness ~ 60 ~n:5..100/5~138~ Brightness of the lights on the front.
 PLAY Key Option ~~~139~ What the PLAY button does during recording and playback.
  Recording ~ Pause & Mark ~c:Pause Only;Pause & Mark;Mark Only~139~ During recording.
  Playing ~ Pause Only ~c:Pause Only;Pause & Mark;Mark Only~140~ During playback.
 Date/Time (RTC) ~~~18~ The clock.
  Date Format ~ yy/mm/dd ~c:mm/dd/yy;dd/mm/yy;yy/mm/dd~19~ The order of the date.
  Set Date/Time ~~x:pics.037,042~18~ Sets the clock. You must do this the first time.
 Auto Power Off ~ On ~c:Off;On~17~ Switches off after 10 hours without use.
 Shortcut List ~~x:pics.551~145~ Shows the button combinations.
 Factory Reset ~~y:Reset all settings.|Are you sure?~146~ Puts every setting back and switches the recorder off.
 Firmware Version ~~x:pics.559~147~ The version of the software.
SD CARD ~~~141~ Check, test and format the cards.
 Information ~~x:pics.530~141~ Free space, size and recording time left.
 Performance Test ~~~142~ Tests if a card is fast enough.
  *2 SD# ~~~142~
   Quick Test ~~y:Execute Quick Test.|Are you sure?>538~142~ Takes about 30 seconds.
   Full Test ~~y:Execute Full Test.|Are you sure?>542~143~ Tests the whole card. The card fails when MAX reaches 100%.
 Format ~~~144~ Prepares a new card. Everything on it is deleted.
  *2 SD# ~~y:Format SD Card.|Are you sure?~144~
USB ~~~119~ Connection with a computer, tablet, phone or the FRC-8 controller.
 SD Card Reader ~~i:~119~ The computer sees the two cards as two drives. The manual has no picture of this screen.
 Audio Interface ~~~120~ Use the recorder as a USB sound interface.
  Stereo Mix (PC/Mac) ~~x:pics.449~120~ 2 in, 2 out. Sends tracks 1 to 6 as a stereo mix.
  Stereo Mix (iOS Devices) ~~x:pics.449~120~ The same for an iPhone or iPad.
  Multi Track (PC/Mac) ~~x:pics.449~120~ 6 in, 4 out. Sends each track by itself. Windows needs a driver.
 FRC-8 ~~~125~ Settings for the FRC-8, the controller with faders.
  Connect ~~x:pics.454~125~ Turns the USB port on for the FRC-8. Do not connect a computer then.
  User Key ~~~127~ What the user keys of the FRC-8 do.
   *3 User # ~ None ~c:None;Tone;Mark;Set Trim Link;Knob Lock;Clear Clip Indicator;Circled;Option~127~ What this key does.
  Power Source ~~i:~128~ The power supply of the FRC-8. Its lines are the same as under SYSTEM.
  Keyboard Type ~ US ~c:US;JP~126~ The computer keyboard on the FRC-8.
  USB Bus Power ~ Not Supply ~c:Not Supply;Supply to FRC-8~129~ Lets the F4 power the FRC-8.
  LED Brightness ~ 60 ~n:5..100/5~130~ Brightness of the lights on the FRC-8.
  Firmware Version ~~x:pics.488~132~ The software version of the FRC-8.
  Update Firmware ~~x:pics.485,486~132~ Updates the FRC-8 from the card in slot 1.
`;
/* the display writes one figure below ten with a space, and the file type in lists in small capitals */
const F4_DRAW = (c, W, H, v) => { const d = s => String(s || '').replace(/^-(\d)dBFS/, '- $1dBFS').replace(/WAV\)|MP3\)|\(POLY|\(MONO|\(STEREO/g, q => ({ '(POLY': '(Poly', '(MONO': '(Mono', '(STEREO': '(Stereo' })[q] || q); ZLCD(c, W, H, v.t == 'list' && !v.choice ? { ...v, rows: v.rows.map(r => ({ ...r, v: d(r.v) })) } : v.t == 'num' ? { ...v, v: d(v.v) } : v); };
