/* Settings of the HD HERO2 in the order of the manual. Two printed pages stand on one sheet of the PDF: sheet = printed page / 2 + 1 */
const MAN='https://archive.org/download/manualzilla-id-7040814/7040814.pdf',PG=p=>MAN+'#page='+(Math.floor(p/2)+1);
/* id, name, page, what, choices (the first is the default unless a star says otherwise) */
const MAIN=[
['mode','Mode after power up',18,'The mode the camera starts in.',['Video','Photo','Burst','Time Lapse']],
['res','Video resolution',18,'How large the picture is and how many frames a second. The field of view is 170°, and 1080-30 can also have 127°.',['1080-30','960-48','*960-30','720-60','720-30','WVGA-120','WVGA-60']],
['fov','Field of view',20,'Wide is 170° and Medium is 127°. Only for video in 1080p.',['Wide','Medium']],
['mp','Photo resolution',20,'Counts for Photo, Burst, Self Timer and Time Lapse. A smaller photo leaves room for more photos.',['11 MP','8 MP','5 MP']],
['lapse','Time lapse interval',21,'Time between two photos. For 0.5 seconds, use a Class 10 card or faster.',['0.5 seconds','*1 second','2 seconds','5 seconds','10 seconds','30 seconds','60 seconds']],
['up','Upside down',21,'For a camera that hangs upside down. The picture comes out the right way up.',['Camera right side up','Camera upside down']],
['spot','Spot meter',21,'For filming from a dark place to a bright one, such as out of a car.',['Off','On']],
['one','One Button Mode',22,'The camera starts recording as soon as you turn it on. The Shutter button then does nothing.',['Off','On']],
['more','MORE',24,'Opens the other settings: delete, TV, lights, sound, auto power off and the date.',null],
['exit','EXIT',29,'Press Power/Mode to go back to the mode the camera starts in.',null]],
MORE=[
['del','Delete',24,'Deletes the last file, or everything on the card.',['Cancel','Last','All / reformat']],
['ntsc','NTSC or PAL',26,'Sets the TV signal and the frame rate of the video. PAL is for most countries outside North America.',['NTSC','PAL']],
['osd','On Screen Display',26,'Shows or hides the recording symbols on a TV or on the LCD BacPac.',['Off','On']],
['led','Lights',26,'4 uses all red lights. 2 uses only the front and the back.',['4','2','Off']],
['beep','Camera sound',27,'Volume of the beeps.',['100%','70%','Off']],
['aoff','Auto power off',27,'Turns the camera off after a time without photos, video or a button press.',['Manual','60 seconds','120 seconds','300 seconds']],
['date','Date and time',28,'Set it again when the battery has been out for a long time.',null],
['exit','EXIT',29,'Press Power/Mode to go back to the mode the camera starts in.',null]],
OP=m=>(m[4]||[]).map(c=>c.replace('*','')),DF=m=>Math.max(0,(m[4]||[]).findIndex(c=>c[0]=='*'));
