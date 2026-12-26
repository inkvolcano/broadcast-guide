/* Settings menu of the HD HERO, in the order of GoPro's menu chart. id, name, page, choices [sign, name, what] ; the first choice is the default */
const MAN='https://static.gopro.com/content/dam/help/hd-hero/manuals/HD-HERO-UM-ENG-110110.pdf';
const MENU=[
['one','One Button Mode',1,'The camera starts recording as soon as you turn it on. The Shutter button then does nothing.',[['onF','Off'],['onO','On']]],
['def','Mode after power up',1,'The mode the camera starts in.',[['F ','Video'],['P ','Single photo'],['3 ','Triple shot'],['PES','Photo every X seconds']]],
['res','Video resolution',1,'Outside this menu the number shows without the r, at the bottom left.',[['r4','960p (1280 x 960), 30 or 25 frames a second, 170°'],['r5','1080p (1920 x 1080), 30 or 25 frames a second, 127°'],['r1','WVGA (848 x 480), 60 or 50 frames a second, 170°'],['r2','720p (1280 x 720), 30 or 25 frames a second, 170°'],['r3','720p, 60 or 50 frames a second, 170°']]],
['exp','Exposure',1,'Spot meter is for filming from a dark place to a bright one, such as out of a car.',[['Cnt','Center weighted average'],['SPt','Spot meter']]],
['up','Upside down',1,'For a camera that hangs upside down. The mode symbols then blink fast.',[['UP','Normal'],['UPd','Upside down']]],
['live','Live video to a TV',1,'Off: the camera plays your files when you connect a TV cable. On: the TV shows the live picture.',[['LFF','Off'],['LFO','On']]],
['osd','Symbols on the TV',1,'Battery and recording symbols in the live picture.',[['oSO','On'],['oSF','Off']]],
['lapse','Photo every X seconds',1,'Time between two photos in the time lapse mode.',[['P2','2 seconds'],['P5','5 seconds'],['P10','10 seconds'],['P30','30 seconds'],['P60','60 seconds']]],
['led','Red light',1,'Turn it off if nobody should see that you film.',[['bLO','Blinks'],['bLF','Off']]],
['beep','Beeps',2,'Sound when you turn the camera on, start and stop.',[['bPO','On'],['bPF','Off']]],
['tv','NTSC or PAL',2,'Sets the TV signal and the frames a second. PAL gives 50 or 25, NTSC 60 or 30.',[['nSC','NTSC'],['PAL','PAL']]],
['last','Delete the last file',2,'Press Shutter/Select: LSt blinks for 5 seconds. Press again to delete. Do nothing to keep the file.',[['LSt','Delete last']]],
['all','Delete everything',2,'Press Shutter/Select: ALL blinks for 5 seconds. Press again to format the card. Do nothing to keep your files.',[['ALL','Delete all and format']]],
['off','Turn off by itself',2,'Time after the last button press. Not while the camera records or takes automatic photos.',[['OFF','Never'],['60','60 seconds'],['120','120 seconds'],['300','300 seconds']]],
['dat','Date and time',2,'You lose the date and time when you take out the battery.',[['dAt','Set the date']]],
['esc','Leave the menu',2,'Press Shutter/Select to go back to the modes. Power/Mode starts the menu again.',[['ESC','Exit']]]];
