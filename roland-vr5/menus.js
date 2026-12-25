/* Roland VR-5 menus, from the Owner's Manual (menu list, pages 61 to 64; screens on pages 32 and 42 to 62). Used by the guide and by the practice panel.
   The menu list names every setting, but gives almost no choices, ranges or start values. Only what another page states or a picture shows is filled in.
   A line: name|choices (* = start value)|shown value without known choices|what|pages. x = a step to carry out, not a value. */
{
const OF='OFF,ON',ON_='OFF,ON*',OO='OFF*,ON';
const T=`
@rec|Recording folder|RECORDER|61,49
MODE|TV-XP*,TV-SP,TV-LP,WEB-SP,WEB-LP||The recording quality. TV-XP is 6 Mbps, about 80 minutes in one file. TV-SP is 4 Mbps, about 2 hours. TV-LP is 2 Mbps, about 4 hours. The manual does not explain WEB-SP and WEB-LP.|61,49,47
INFO|x||Shows how much space is left on the SD card.|61
NEW|x||Makes a new folder. The unit asks “Are you sure ?”. Touch OK.|61
@thumb|Thumbnail time (recorder)|RECORDER|61
THUMBNAIL TIME||1 second|Which frame of a new recording becomes its small picture in the list. From the factory it is the frame at 1 second.|61
@play|Playback list|PLAYER|62,43
VIDEO / PICTURE / AUDIO|x||Shows only movies (V), still pictures (P) or sound files (A).|62,43
PLAYBACK MODE|ONE SHOT*,LOOP,SEQUENTIAL,FOLDER LOOP||ONE SHOT plays the file once. LOOP repeats it. SEQUENTIAL plays the files of the folder one after another. FOLDER LOOP repeats the whole folder. Not for still pictures.|62,43,44
@pset|Start of playback (tool button)|PLAYER|62,43
TOUCH ICON START|${ON_}||Playback starts as soon as you select a file. Page 62 calls this FILE SEL START.|43,62,42
VIDEO SEL START|${OF}||Playback starts as soon as you select PLAYER.|43,62
PLAY + VIDEO SEL|${OF}||PLAY/PAUSE also puts PLAYER on the output. Only page 43 names this one.|43
@util|Work with a file|FILE UTILITY|54,63
COPY|x||Copies a file, also between the SD card and a USB memory. For a USB memory, set USB MODE to STORAGE first.|54,55
DELETE|x||Deletes a file or a folder.|55,56
RENAME|x||Changes the name of a file or a folder with a keyboard on the screen.|56
USER LOGO|x||Stores a still picture as the logo behind the USER LOGO button. Only for still pictures.|53
CREATE THUMBNAIL|x||Chooses the frame that you see as the small picture of a movie. Only for movies.|57
MARKER EDIT|x||Moves or deletes the markers in a movie. Only for movies.|57
@tr|TRANSITION SETUP|VIDEO MIX|63,28,67
TRANSITION TIME||0.5 s|How long a mix or wipe takes, and how long an inset or key fades. From the factory 0.5 seconds. 0 means no effect.|63,28,35,38,67
CHANNEL SCAN|${OF}||Switches channels 1 to 3 one after another by itself.|63
SCANNING TIME|||How long each picture stays during CHANNEL SCAN.|63
@wipe|WIPE SETUP|VIDEO MIX|63,28
DIRECTION|||The direction of the wipe.|63,28
SOFT EDGE|${OF}||Makes the edge of the wipe soft.|63,28
PATTERN|||The kind of wipe. There are eight. From the factory it is a vertical wipe.|63,28
@pinp|PinP SETUP|VIDEO MIX|63,34,35
H.POSITION|||Moves the inset left or right. You can also drag it on the right screen.|63,35
V.POSITION|||Moves the inset up or down. You can also drag it on the right screen.|63,35
4:3HV.SIZE|||Makes the inset larger or smaller in the shape 4:3.|63
H.SIZE|||Makes the inset wider or narrower. From the factory it is about one third of the picture.|63,34
V.SIZE|||Makes the inset higher or lower. From the factory it is about one third of the picture.|63,34
BORDER|||Width of the border around the inset.|63,34
BORDER COLOR||white|Colour of the border. From the factory it is white.|63,34
SHADOW|||Width of the shadow behind the inset. From the factory there is none.|63,34
SHADOW COLOR|||Colour of the shadow.|63
TRIMMING|||Cuts off the edges of the inset.|63
@split|SPLIT|VIDEO MIX|63,36
PATTERN|V. CENTER*,H. CENTER,V. STRETCH,H. STRETCH||V. puts the pictures next to each other, H. one above the other. CENTER cuts them off, STRETCH pulls them out of shape.|63,36
@key|KEY SETUP|VIDEO MIX|63,18
CHROMA KEY COLOR|BLUE*,GREEN||The background colour that CHROMA KEY takes away.|63,18
CHROMA KEY SRC|||The channel in front for the chroma key.|63
CHROMA KEY BACK|||The channel behind for the chroma key.|63
CHROMA KEY EDGE|||How soft the edge of the chroma key is.|63
LUMI KEY COLOR|BLACK*,WHITE||The background colour that LUMI KEY takes away.|63,18
LUMI KEY SRC|||The channel in front for the luminance key.|63
LUMI KEY BACK|||The channel behind for the luminance key.|63
LUMI KEY EDGE|||How soft the edge of the luminance key is.|63
@pc|PC INPUT SETUP|VIDEO MIX|63
H.POSITION|||Moves the computer picture left or right.|63
V.POSITION|||Moves the computer picture up or down.|63
H.SIZE|||Makes the computer picture wider or narrower.|63
V.SIZE|||Makes the computer picture higher or lower.|63
CONTRAST|||Changes the contrast of the computer picture.|63
BRIGHTNESS|||Changes the brightness of the computer picture.|63
SHARPNESS|||Makes outlines in the computer picture sharper.|63
FLICK FILTER|||Makes flicker weaker.|63
COLOR|||Changes the colours of the computer picture.|63
ZOOM|${OF}||Shows the computer picture zoomed in.|63
AUTO DETECT|${OF}||The unit finds the format of the computer picture by itself.|63
${[1,2].map(i=>`@mic${i}|MIC/LINE ${i}|AUDIO MIX|64,31,32
HIGH PASS|${OF}||Takes away low rumble.|64,31
NOISE GATE|||Makes sound below a certain level softer, such as hiss in the pauses.|64,31
EQ Lo (dB)|||Makes the low tones louder or softer.|64,31
EQ Hi (dB)|||Makes the high tones louder or softer.|64,31`).join('\n')}
@ain|AUDIO INPUT|AUDIO MIX|64,31
FOLLOW CH1|${ON_}||AUDIO FOLLOW works for channel 1.|64,31
FOLLOW CH2|${ON_}||AUDIO FOLLOW works for channel 2.|64,31
FOLLOW CH3|${ON_}||AUDIO FOLLOW works for channel 3.|64,31
FOLLOW PLAYER|${ON_}||AUDIO FOLLOW works for PLAYER.|64,31
ST/MONO CH1|STEREO,MONO||MONO uses only the left connector of channel 1, in the middle.|64
ST/MONO CH2|STEREO,MONO||MONO uses only the left connector of channel 2, in the middle.|64
ST/MONO CH3|STEREO,MONO||MONO uses only the left connector of channel 3, in the middle.|64
@mas|MASTERING|AUDIO MIX|64,31,32
MASTERING EFF SW|Off,On||Switches the effects on the main sound on or off. The four lines below work only when this is On.|64,31,32
NOISE SUPPRESSOR||0|Silences the output while there is no sound coming in.|64,31
ENHANCER||0|Adds overtones to give the sound more accent.|64,31
MASTER Lo||0|Against distortion in the low tones, 220 Hz and lower.|64,31
MASTER Hi||0|Against distortion in the high tones, 2 kHz and higher.|64,31
@sd|SD CARD SETUP|SYSTEM|64,48
LOAD PARAMETER|x||Gets the settings back from the SD card.|64
SAVE PARAMETER|x||Saves all settings on the SD card.|64
FORMAT|x||Prepares the SD card for this unit. Everything on the card is lost.|64,48
@midi|MIDI SETUP|SYSTEM|64,66
@va|VIDEO/AUDIO|SYSTEM|64,51,58
LIP SYNC DELAY||OFF|Holds back the sound, so that it matches the picture. A higher value is a longer delay.|64,31
PHONES OUTPUT||MASTER|Makes the headphone volume follow AUDIO OUT LEVEL, or not.|64,21
USB MODE|VIDEO OUT*,STORAGE||VIDEO OUT sends picture and sound to a computer. STORAGE is for a USB memory.|64,15,51,54
HDMI SOURCE|OUTPUT*,PREVIEW||What HDMI OUT shows: the main picture or the four inputs.|64,27
NTSC/PAL|NTSC*,PAL||The TV standard. The change works after you turn the unit off and on.|64,58
@sys|SYSTEM SETUP|SYSTEM|64,59
DISP BRIGHT||HIGH|Brightness of the screens. The menu list calls this LCD BRIGHTNESS.|64,59
INFO POSITION|UPPER*,LOWER||Where the line of the INFO button stands: at the top or at the bottom.|64,59,14
TOUCH CALIBRATE|x||Adjusts the touch screens.|64
DATE & TIME|x||Sets the clock. Recordings get the date and time as their name.|64,59
@init|INITIALIZE|SYSTEM|64,58
FACTORY RESET|x||Puts everything back to the factory settings. Your own logo stays.|64,58
VIDEO MIX INIT|x||Puts only the VIDEO MIX settings back.|64
AUDIO MIX INIT|x||Puts only the AUDIO MIX settings back.|64
SYSTEM INIT|x||Puts only the SYSTEM settings back.|64`;
const PIC=['mas','va','sys','init','sd'],pages={};let P;
for(const l of T.split('\n')){if(!l.trim())continue;if(l[0]=='@'){const [id,t,cat,p]=l.slice(1).split('|');P=pages[id]={id,t,cat,p:p.split(',').map(Number),pic:PIC.includes(id),items:[]};continue}
 const [n,c,v,w,p]=l.split('|');if(!w||!p)throw Error('line '+l);const it={n,w,p:p.split(',').map(Number),id:P.id+'/'+n,v,pg:P.id};if(c=='x')it.x=1;else if(c){it.o=c.replace('*','').split(',');const d=c.split(',').find(s=>s.endsWith('*'));if(d)it.d=d.slice(0,-1)}P.items.push(it)}
const CATS=['RECORDER','PLAYER','FILE UTILITY','VIDEO MIX','AUDIO MIX','SYSTEM'],range=o=>o.o?o.o.join(', '):'';
window.VR5MENU={pages,range,CATS};
}
