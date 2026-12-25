/* Menus of the Zoom F6 as pictured in its operation manual. Start values are those in the pictures. Read by ../zoom-f8n-pro/zmenu.js. */
const F6_TREE = `
FINDER ~~x:finder~57~ The SD card with its folders and takes. Here you choose what to play, make folders, rename, delete, and make a sound report.
INPUT ~~~25~ Everything about the six inputs.
 PFL ~~~77~ The screen of one track. You hear only that track, and set its source, trim, filter and more.
  *6 Input # ~~~77~ The PFL screen of this input.
   Source ~ Mic ~c:Mic;Mic(PH);Line;Line(PH);USB 1;USB 2;USB 3;USB 4~78~ What comes in. PH means with phantom power. USB is sound from a computer, with AIF with Rec on.
   Trim ~ +22dB ~n:-35..75/1+;=#dB~25~ The input level. The range is +12 to +75 dB for Mic, −8 to +55 dB for Line and −35 to +30 dB for USB.
   HPF/Limiter ~~~82~ The high-pass filter and the limiter of this input.
    HPF ~ Off ~n:Off;10..240/10;=#Hz~82~ High-pass filter. Cuts wind, popping and other low noise.
    Limiter ~~~84~ Holds back loud peaks so that they do not distort.
     On/Off ~ Off ~c:Off;On(Normal);On(Advanced)~85~ On(Advanced) looks ahead and stops distortion better, but adds 1 ms delay.
     Type ~ Hard Knee ~c:Hard Knee;Soft Knee~87~ Hard Knee only touches peaks above the threshold. Soft Knee starts about 6 dB earlier and is gentler.
     Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~87~ The level where the limiter starts.
     Attack Time ~ 1ms ~n:1..4/1;=#ms~88~ How fast the limiter starts.
     Release Time ~ 200ms ~n:1..500/1;=#ms~88~ How long the limiter goes on after the peak.
     Target Level ~ ±0dBFS ~n:-16..0/1+;=#dBFS~89~ Only with On(Advanced). The signal never gets louder than this.
   Phase/Delay ~~~90~ Turns the phase around, or delays this input.
    Phase Invert ~ Off ~c:Off;On~91~ Turns the phase around. Useful when two microphones cancel each other out.
    Delay ~ 0.0ms ~n:0..30/0.1;=#ms~94~ Lines up microphones that stand at different distances. Off at 192 kHz.
   Pan ~ Center ~n:L100;L95;L90;L85;L80;L75;L70;L65;L60;L55;L50;L45;L40;L35;L30;L25;L20;L15;L10;L5;L4;L3;L2;L1;Center;R1;R2;R3;R4;R5;R10;R15;R20;R25;R30;R35;R40;R45;R50;R55;R60;R65;R70;R75;R80;R85;R90;R95;R100~53~ Places the sound left or right in the mix.
   Monitor ~ PFL ~c:PFL;SOLO~80~ What you hear on this screen: PFL is the sound before the fader, SOLO after it.
 Phantom Settings ~~~92~ Power for condenser microphones. You switch it on for each input with Source.
  Voltage ~ +48V ~c:+24V;+48V~93~ A microphone that is fine with a lower voltage saves battery power at +24V.
  Power Saving ~ Off ~c:Off;On (PH off during playback)~93~ Stops the phantom power of all tracks during playback.
 Link Settings ~~~96~ Joins inputs: as a stereo pair, as Ambisonics, or only their trim.
  Input Link ~~x:link~97~ Links 1/2, 3/4 or 5/6 as stereo or mid-side, or 1 to 4 for an Ambisonics microphone.
  Trim Link ~~x:trimlink~98~ Joins the trim of several inputs, so that they change together.
 Auto Mix ~~~99~ Turns down microphones that nobody speaks into. Useful in a meeting. Not at 192 kHz or with Ambisonics.
  *6 Input # ~ Off ~c:Off;On~99~ Joins this input to the automatic mix.
 Track Knob ~ Reference ~i:~78~ Always grey in the pictures. The manual does not explain this line.
OUTPUT ~~~106~ Headphones and the LINE OUT jack.
 Headphone Out ~~~106~ What you hear on the headphones, and how loud.
  Routing ~~x:route.H~106~ Which tracks go to the left and the right ear, before or after the fader. There are ten settings.
  Digital Boost ~ ±0dB ~n:0..24/1+;=#dB~111~ Makes the headphones louder, so that you hear less of the sound around you.
  Vol Curve ~ Linear ~c:Linear;A Curve;S Curve~110~ How the volume grows when you turn the headphone wheel.
  Alert Vol ~ -20dBFS ~n:Off;-48..-12/1;=#dBFS~109~ Volume of the beeps, such as at the start and stop of a recording.
 Line Out ~~~113~ The LINE OUT jack.
  Level ~~x:lr.1~113~ The output level: Mute, or −48.0 to +12.0 dB. This screen also has a test tone.
  Routing ~~x:route.L~120~ Which tracks go to LINE OUT, before or after the fader.
  Limiter ~~~116~ Protects devices on the output against loud peaks.
   On/Off ~ Off ~c:Off;On~117~ Switches the limiter on.
   Type ~ Hard Knee ~c:Hard Knee;Soft Knee~117~ Hard Knee only touches peaks above the threshold. Soft Knee starts about 6 dB earlier and is gentler.
   Threshold ~ -2dBFS ~n:-16..-2/1;=#dBFS~118~ The level where the limiter starts.
   Attack Time ~ 1ms ~n:1..4/1;=#ms~118~ How fast it starts.
   Release Time ~ 200ms ~n:1..500/1;=#ms~119~ How long it goes on.
   Link ~ On ~c:Off;On~119~ Lets the limiter work on left and right at the same time.
  Delay ~ 0.0Frames ~n:0..10/0.1;=#Frames~115~ Delays the output, to match another device. Off at 192 kHz.
REC ~~~23~ Recording mode, sampling rate, file format and names.
 Mode ~ Linear(24bit) ~c:Linear(16bit);Linear(24bit);Float(32bit);Dual(16+32bit);Dual(24+32bit);MP3~29~ Linear needs a good trim. Float needs no trim. Dual records both at once. MP3 makes small files.
 Sample Rate ~ 48kHz ~c:44.1kHz;48kHz;88.2kHz;96kHz;192kHz;47.952kHz;47.952kHz(F);48.048kHz;48.048kHz(F)~27~ The sampling rate. The rates with (F) work the same, but the file says 48 kHz. MP3 only has 44.1 and 48 kHz.
 File Format ~ Poly ~c:Poly;Mono/Stereo~23~ Poly is one file for all tracks. Mono/Stereo gives each track its own file.
 Bit Rate ~ 320kbps ~c:128kbps;192kbps;320kbps~31~ Only with the mode MP3. The quality of the file.
 Metadata ~~~43~ Names and notes that go into the next recording.
  Scene Name ~~~45~ How the recorder names a scene.
   Mode ~ Date ~c:Current Folder;Date;User Name~45~ The folder name, the date, or your own text.
   User Name ~~~46~ Your own scene name, for the mode User Name.
    Edit ~ Scene001 ~k:40~46~ Type the scene name. Not with a space or @ in front.
    History ~~x:hist~47~ Choose a scene name that was used before.
  Note ~~~43~ A text that is saved with the take.
   Edit ~ No Slate ~k:40~43~ Type the note.
   History ~~x:hist~44~ Choose a note that was used before.
  Track Name ~~~48~ A name for each track. It goes into the file.
   *6 Track # ~~~48~
    Edit ~ Tr# ~k:40~49~ Type the track name.
    History ~~x:hist~49~ Choose a track name that was used before.
 LR Track ~~~33~ The stereo mix that is recorded next to the separate tracks.
  On/Off ~ On ~c:Off;On;On(LR Only)~33~ On(LR Only) records only the mix. On is not possible at 192 kHz or in Float mode.
  LR Fader ~~x:lr.0~34~ The volume of the stereo mix.
 Pre Rec ~ Off ~c:Off;On(6sec)~35~ Keeps the last 6 seconds before you press REC. It is 3 seconds at 88.2 and 96 kHz, and 1 second at 192 kHz.
PLAY ~~~56~ Only during playback. This line takes the place of REC.
 LR Fader ~~x:lr.0~34~ The volume of the stereo mix.
 Repeat ~ Play All ~c:Play One;Play All;Repeat One;Repeat All~56~ One take, all takes after each other, or repeated.
TIMECODE ~~~124~ Timecode in and out, frame rate and clock.
 Mode ~~~125~ How the timecode runs, and if it comes from inside or outside.
  Mode ~ Int Free Run ~c:Off;Int Free Run;Int Rec Run;Int RTC Run;Ext;Ext Auto Rec~125~ Free Run always runs. Rec Run only runs while you record. RTC Run follows the clock. Ext follows the timecode that comes in; Ext Auto Rec also starts the recording.
  TC Out ~ Always ~c:Always;Rec Only~126~ Rec Only stops the timecode output while the recorder is stopped.
  Ext Audio Sync ~ Off ~c:Off;On~127~ Lets the audio clock follow the timecode that comes in. Only with Ext.
  Ext Continuous ~ Off ~c:Off;On~127~ Goes on with the internal timecode when the external one drops out. Only with Ext.
 FPS ~ 29.97D ~c:23.976ND;24ND;25ND;29.97ND;29.97D;30ND;30D~130~ The frame rate. Set the same one on every device that works together. 25ND is for PAL countries.
 Jam ~~x:jam~131~ Shows the internal and the external timecode. Jam copies the external one; Restart sets your own value.
 Ubits ~~~128~ User bits: eight numbers or letters that travel with the timecode.
  Mode ~ uu uu uu uu ~c:uu uu uu uu;mm dd yy uu;dd mm yy uu;yy mm dd uu~128~ uu is free to fill in. The date parts are filled in by the clock.
  Edit ~~x:ubed~129~ Numbers 0 to 9 and letters A to F.
 Auto Rec Delay ~ 0.0s ~n:0..8/0.1;=#s~133~ For the mode Ext Auto Rec: how long timecode must come in before the recording starts.
 Start TC ~~~134~ What the timecode does when the recorder is switched on.
  Mode ~ Restart Time ~c:Restart Time;RTC~134~ Restart Time starts at the value of Restart. RTC goes on with the clock, as if the recorder stayed on.
  RTC TC Calib ~~y:%c|Execution Time|2h 00m>~135~ Makes the clock more precise while the power is off. It takes two hours. Only with the mode RTC.
SYSTEM ~~~171~ Card, USB, Bluetooth, clock, buttons, display and firmware.
 SD Card ~~~171~ Check, test and format the card, and keep your settings on it.
  Backup Settings ~~~177~ Saves the settings on the card, or brings them back.
   Backup ~ F6_Settings_190101 ~k:40~178~ Type the name of the file. It goes in the folder F6_SETTINGS.
   Load/Delete ~~x:load~178~ Choose a file to load. Hold the enter button to delete it.
  Information ~~x:sdinfo~171~ Free space, size and recording time left.
  Performance Test ~~~172~ Checks if a card is fast enough.
   Quick Test ~~y:>%r|Result : OK~173~ Takes about 30 seconds.
   Full Test ~~y:%c|Estimated Time|0h 03m>%r|Result : OK~174~ Tests the whole card. If Max reaches 100%, the card fails.
  Format ~~y:>~175~ Deletes everything on the card. Do this with every new card.
 USB ~~~136~ Work with a computer, a phone or an FRC-8 controller.
  SD Card Reader ~~x:reader~136~ Shows the card as a drive on the computer.
  Audio Interface ~~~138~ Makes the recorder an audio interface.
   Stereo Mix(PC/Mac) ~~x:aif~138~ Two channels in and two out. The computer gets the stereo mix.
   Stereo Mix(iPad) ~~x:aif~138~ The same for an iPad or iPhone.
   Multi Track(PC/Mac) ~~x:aif~138~ Six channels to the computer and four back. Windows needs the driver from Zoom.
  AIF with Rec ~ Off ~c:Off;On~140~ Records on the card and works as an audio interface at the same time. Only at 44.1 or 48 kHz.
  FRC-8 ~~~143~ For the FRC-8 controller with faders. It does not work on AA batteries.
   Connect ~~x:frc~143~ Gives power to the USB port for the FRC-8. Connect no other device then.
   LED Brightness ~ 60 ~n:5..100/5~149~ How bright the lights of the FRC-8 are.
   User Key ~~~147~ What the three user keys of the FRC-8 do.
    U 1 ~ Mark ~c:None;Mark;Key Hold;Clear Clip Indicator;Circled~148~ The job of user key 1.
    U 2 ~ Clear Clip Indicator ~c:None;Mark;Key Hold;Clear Clip Indicator;Circled~148~ The job of user key 2.
    U 3 ~ Circled ~c:None;Mark;Key Hold;Clear Clip Indicator;Circled~148~ The job of user key 3.
   Keyboard Type ~ US ~c:US;JP~145~ The computer keyboard that is connected to the FRC-8.
   Firmware ~~~151~ The firmware of the FRC-8.
    Version ~~x:ffw~152~ Shows the version.
    Update ~~y:>~152~ Updates the FRC-8 with a file on the SD card.
 Bluetooth ~~~154~ Needs a Zoom wireless adapter, such as the BTA-1.
  iOS(F6 Control) ~~~155~ Control from an iPhone or iPad with the app F6 Control.
   Connect ~~x:bt~155~ Shows a password for the app.
   Disconnect ~~x:bt~156~ Ends the connection.
  Timecode ~~~157~ Takes timecode from an UltraSync BLUE.
   Connect ~~x:bt~157~ Searches for the UltraSync BLUE.
   Disconnect ~~x:bt~158~ Ends the connection.
 Settings ~~~18~ Clock, power, buttons and display.
  Date/Time ~~~18~ The clock. Files get this date.
   Date Format ~ yy/mm/dd ~c:mm/dd/yy;dd/mm/yy;yy/mm/dd~19~ The order of day, month and year.
   Set Date/Time ~~x:date~19~ Sets the clock.
  Power Source ~~x:power~20~ Shows each supply with its voltage. Set the type of AA batteries, so that the charge is shown right.
  Key Settings ~~~167~ What the PLAY button does, and which buttons can be locked.
   PLAY Key Option ~~~167~ Pause, add a mark, or both.
    Recording ~ Pause & Mark ~c:Pause Only;Pause & Mark;Mark Only~168~ What PLAY/PAUSE does while you record a WAV file.
    Playing ~ Pause Only ~c:Pause Only;Pause & Mark;Mark Only~168~ What PLAY/PAUSE does while you play a WAV file.
   Key Hold Target ~~~169~ Which buttons are locked when you hold the headphone wheel.
    *6 Track Knob # ~ 1 ~b:lock~169~ Locked while hold is on.
    MENU ~ 1 ~b:lock~170~ Locked while hold is on.
    ENTER ~ 1 ~b:lock~170~ Locked while hold is on.
    UP ~ 1 ~b:lock~170~ Locked while hold is on.
    DOWN ~ 1 ~b:lock~170~ Locked while hold is on.
    PLAY ~ 1 ~b:lock~170~ Locked while hold is on.
    REC ~ 1 ~b:lock~170~ Locked while hold is on.
    STOP ~ 1 ~b:lock~170~ Locked while hold is on.
    HP Volume Push ~ 1 ~b:lock~170~ Holding the wheel still switches hold off.
    HP Volume Turn ~ 1 ~b:lock~170~ Locked while hold is on.
   Shortcut List ~~x:short~176~ Shows the button combinations.
  Power Saving ~~~164~ Brightness of the display and the lights.
   Power Saving ~ On(Low-Backlight) ~c:Off;On(Low-Backlight);On(Backlight-Off)~165~ Dims the display after 30 seconds without use, or switches the backlight off.
   LCD Brightness ~ 60 ~n:5..100/5~164~ How bright the display is.
   LED Brightness ~ 60 ~n:5..100/5~162~ How bright the lights on the front are.
  Display ~~~36~ What the counter and the meters show.
   Time Display ~~~36~ Time that has passed, or time that is left.
    Recording ~ Elapsed Time ~c:Elapsed Time;Remain Time~37~ The counter while you record.
    Playing ~ Elapsed Time ~c:Elapsed Time;Remaining Time~38~ The counter while you play.
    Rec Time Reset ~ On ~c:Off;On~37~ On starts the counter again when a new file begins after 2 GB.
   Peak Hold Time ~ 2sec ~c:Off;1sec;2sec;3sec;4sec;5sec~161~ How long the meters keep the highest level.
   Outdoor Mode ~ Off ~c:Off;On~166~ Dark text on white, to read the display in sunlight.
  Factory Reset ~~y:>~180~ Puts all settings back. The recorder then switches off.
 Firmware Version ~~x:fw~181~ Shows the versions of the software.
 Language ~ English ~c:English;Français;Deutsch;Italiano;Español;日本語~17~ The language of the menus. This copy stays in English.
LOOP BACK ~ Off ~c:Off;On~142~ Only while it works as an audio interface with Stereo Mix. Mixes the sound of the computer with the inputs and sends it back.
Exit ~~y:>~139~ Only while it works as an audio interface. Leaves that mode.
Take options ~~~57~ Opens in the FINDER when you hold the enter button on a take.
 Select ~~x:sel~58~ Chooses this take for playback.
 Mark List ~~x:marks~59~ The marks in the take. Choose one to play from there. A flag is your own mark, an E is a place where recording skipped.
 Rename ~ Scene001_001 ~k:40~59~ Changes the name of the take. Not with a space or @ in front.
 Metadata Edit ~~~64~ Changes the names and notes that are stored in the take.
  Note ~~~65~ The note of this take.
   Edit ~ No Slate ~k:40~65~ Type the note.
   History ~~x:hist~66~ Choose a note that was used before.
  Scene/Take ~~~66~ The scene name and the take number.
   Scene ~~~66~ The scene name.
    Edit ~ Scene001 ~k:40~66~ Type the scene name.
    History ~~x:hist~67~ Choose a scene name that was used before.
   Take ~ 1 ~x:take~68~ The take number, from 1 to 999.
  Circle ~ Not Circled ~c:Not Circled;Circled~69~ Circled puts an @ in front of the name of a good take.
  Tape Name ~ Scene001 ~k:40~69~ The name of the folder where the take was recorded.
  Project Name ~ 190101 ~k:40~70~ The name of the project.
  Track Name ~~~70~ The names of the tracks in this take.
   *6 Track # ~~~70~
    Edit ~ Tr# ~k:40~71~ Type the track name.
    History ~~x:hist~72~ Choose a track name that was used before.
 Delete ~~x:del~60~ Moves takes to the TRASH folder. Tick them, then hold the enter button.
 Info ~~x:tinfo~61~ Timecode, frame rate, length, format, date, time and size.
Card or folder options ~~~57~ Opens in the FINDER when you hold the enter button on the card or on a folder.
 Select ~~x:sel~58~ The first take in it becomes the playback take. A folder also becomes the place for new recordings.
 Sound Report ~~~73~ A list of recording times and takes, as a CSV file for a spreadsheet.
  Create ~~y:>~74~ Writes the report on the card. An older report with the same name is replaced.
  Info ~~~74~ A comment in the report.
   Edit ~~k:40~74~ Type the comment.
   History ~~x:hist~75~ Choose a comment that was used before.
 Info ~~x:finfo~61~ Free space, size and recording time left, or the date of a folder.
TRASH and FALSE TAKE options ~~~62~ Opens in the FINDER when you hold the enter button on TRASH or FALSE TAKE.
 Empty ~~y:>~62~ TRASH: deletes everything in it. FALSE TAKE: moves everything in it to the TRASH folder.
 Info ~~x:finfo~61~ The date and time.
`;
