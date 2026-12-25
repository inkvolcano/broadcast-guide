/* Menus of the Zoom F3 as pictured in its operation manual. Read by ../zoom-f8n-pro/zmenu.js. */
const F3_IN = n => `
Input${n} ~~~31~ Settings of input ${n}. You open them with the ⚙ button of this input.
 On/Off ~ On ~c:Off;On~32~ Switches the input off when you do not use it. That saves battery and space on the card. With File Format on Stereo, both inputs change together.
 Source ~ Mic ~c:Mic;Mic (+48V);Line;Line (+48V)~33~ What is connected. Line is 20 dB lower than Mic. Use +48V only for equipment that needs phantom power: it can damage other equipment.
 Phantom Volt. ~ +48V ~c:+24V;+48V~35~ The voltage of the phantom power, for both inputs together. 24 V makes the batteries last longer.
 HPF ~ Off ~n:Off;10..240/10;=#Hz~36~ Low cut. Takes away wind, pops and other low noise.
 Invert Phase ~ Off ~c:Off;On~37~ Turns the polarity of this input around.
 Delay ~ 0.0ms ~n:0..30/0.1;=#ms~38~ Holds this input back, to line it up with another. Off at 192 kHz.`;
const F3_TREE = `
Finder ~~x:finder~62~ The list of recordings on the card. Play one, read its information, or delete it.
Recording ~~~48~ The name, quality and form of the recordings.
 Rec File Name ~~x:name~48~ How new files are named: with the date, or with a name of your own.
 Sample Rate ~ 48kHz ~c:44.1kHz;48kHz;88.2kHz;96kHz;192kHz~50~ The sample rate of new files. The bit depth is always 32-bit float.
 File Format ~ Mono ~c:Mono;Stereo~51~ Mono makes one file for each input. Stereo puts both inputs in one file. It also changes what you hear: Mono is a mono mix, Stereo is left and right.
 Pre Rec ~ Off ~x:prerec~53~ Also records the last seconds before you slide the switch to REC: 6 seconds at 44.1 and 48 kHz, 3 at 88.2 and 96 kHz, 1 at 192 kHz.
 Sound Marker ~ Off ~c:Off;On~54~ Gives a half-second tone when recording starts, on both outputs and in the file. It helps to line up sound and picture.
 Rec Counter ~ Elapsed Time ~c:Elapsed Time;Remaining Time~55~ The time shown while you record.
Output ~~~39~ The headphone alert and the line output.
 HP Alert Vol ~ -20dBFS ~n:Off;-48..-12/1;=#dBFS~39~ The volume of the warning tones in the headphones, for example when recording starts or the battery is low.
 Line Out Level ~ ±0dB ~x:lol~41~ The level of LINE OUT: Mute, or −48 to +24 dB. ▶/II plays a test tone of 1 kHz at −6 dBFS, on LINE OUT and on the headphones.
 Line Out Limiter ~ On ~c:Off;On~43~ Protects the equipment on LINE OUT against signals that are too loud.
 Line Out Delay ~ 0ms ~n:0..400/1;=#ms~44~ Holds back LINE OUT, to line it up with other equipment. Off at 192 kHz.
USB Audio I/F ~~~65~ Uses the recorder as a sound interface with 2 inputs and 2 outputs.
 PC/Mac ~~~66~ For a computer.
  Linear ~~x:aif~66~ 24-bit linear.
  Float ~~x:aif~66~ 32-bit float. Needs firmware 2.0 or later, and on Windows the driver. Set the headphone volume and the line output to 0 first.
 Tablet ~~~66~ For a phone or tablet. Use batteries to power the recorder.
  Linear ~~x:aif~66~ 24-bit linear.
  Float ~~x:aif~66~ 32-bit float. Needs firmware 2.0 or later.
USB File Transfer ~~x:usb~95~ Shows the card on a computer, so that you can copy files. Eject it on the computer before you unplug the cable.
System ~~~76~ Language, clock, display, power, card, Bluetooth, timecode and firmware.
 Language ~ English ~c:English;Français;Deutsch~80~ The language of the display.
 Date/Time ~~~81~ The clock, for the names and dates of files.
  Set Date/Time ~~x:date~81~ Sets the clock.
  Date Format ~ YYMMDD ~c:YYMMDD;MMDDYY;DDMMYY~83~ The order of year, month and day in file names. Changing it starts the take number again.
 LCD ~~~78~ The light and contrast of the display.
  Backlight ~ On ~c:Off;On;1 min~78~ 1 min switches the light off after a minute without use.
  Contrast ~ 5 ~n:1..10/1~79~ Makes the display easier to read when it is too light or too dark.
 Power ~~~76~ The batteries and the automatic switch-off.
  Battery Type ~ Alkaline ~c:Alkaline;Ni-MH;Lithium~77~ Set the type that you use, so that the battery icon is right.
  Auto Power Off ~ Off ~c:Off;10 min;60 min~85~ Switches the recorder off when nobody uses it. Not during recording, playback, USB use or a Bluetooth connection.
 SD Card ~~~97~ Formats and tests the microSD card.
  Format ~~y:|>~101~ Erases the card and prepares it. Do this with every new card.
  Quick Test ~~y:|>quick~97~ Tests if the card is fast enough. Pass is no guarantee against write errors.
  Full Test ~~y:|>full~99~ Tests the whole card. It shows how long that takes.
 Bluetooth Function ~~~75~ What the wireless adapter on the REMOTE connector is for.
  Off ~~x:bt~75~ No Bluetooth.
  F3 Control ~~x:bt~75~ The app on a phone or tablet.
  Timecode ~~x:bt~89~ Timecode from an UltraSync BLUE.
 Timecode ~~~91~ Timecode from an UltraSync BLUE.
  Information ~~x:tcinfo~91~ The timecode, user bits, frame rate and name of the connected device.
  Home Time Display ~ Rec Time ~c:Rec & Timecode;Timecode;Rec Time~93~ The time on the home screen.
 Versions ~~x:ver~103~ The firmware versions.
 Factory Reset ~~y:|>~102~ Puts back all settings and switches the recorder off.
Exit USB Audio I/F ~~y:|>~69~ Stops the use as a sound interface. Only in the menu while it is one.
Loop Back ~ Off ~c:Off;On~70~ Mixes the sound of the computer with the inputs and sends it back to the computer.
Mono Mix ~ Off ~c:Off;On~71~ Mixes both inputs to mono, for the outputs and for the computer. Needs firmware 2.0.
Direct Monitor ~ Off ~c:Off;On~73~ Lets you hear the inputs directly, without delay. Needs firmware 2.0.
` + F3_IN(1).trimStart() + F3_IN(2);
