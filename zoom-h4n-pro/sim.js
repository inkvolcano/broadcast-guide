/* Practice display of the Zoom H4n Pro. Page numbers are those printed in the operation manual; the page in the PDF is one higher. */
const H4N_DOC = 'https://www.zoom.co.jp/sites/default/files/products/downloads/pdfs/E_H4nPro_0.pdf', H4N_URL = p => H4N_DOC + '#page=' + (p + 1);
const H4N_FL = { stereo: ['STE-000.WAV', 'STE-001.WAV', 'STE-002.WAV', 'STE-003.MP3'], '4ch': ['4CH000M/I.WAV', '4CH001M/I.WAV', '4CH002M/I.WAV'], mtr: ['TRK1-00.WAV'] };
const H4N_DIR = Array.from({ length: 10 }, (_, i) => 'FOLDER' + String(i + 1).padStart(2, '0')).join(';'), H4N_KB = [48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320].map(n => n + 'kbps').join(';') + ';VBR', H4N_DB = 'MUTE;-48..12/0.1++;=#dB', H4N_PAN = [...Array.from({ length: 100 }, (_, i) => 'L' + String(100 - i).padStart(3)), 'CENTER', ...Array.from({ length: 100 }, (_, i) => 'R' + String(i + 1).padStart(3))].join(';');
/* patches of the list on pages 147 and 148: name, PRE AMP module, EFX module */
const H4N_PATCH = `Tweed Clean,FD TWEED,SPRING;Liverpool,UK 30A,AIR;Clean Chorus,FD TWNR,CHORUS;Clean Delay,FD TWNR,ECHO;Clean Trem,HW 100,TREMOLO;Aco.Simulate,ACO SIM,AIR;Spy's Shadow,FD TWNR,M SPRING;Wah Cutting,FD TWNR,AUTO WAH;Glossy Blues,FD TWEED,ROOM;UK Crunch,UK 30A,AIR;Box Of Edge,UK 30A,ECHO;HW Crunch,HW 100,ROOM;Melody,TS+FDcmb,ANALOG;ZEP Drive,MScrunch,RackComp;Mellow Vibe,MScrunch,VIBE;70's Drive,MS DRIVE,ECHO;Boogie Drive,BGcrunch,ROOM;MS Drive,GD+MSstk,ARENA;XTASY Riff,SD+XTASY,OFF;Jet MS Drive,GD+MSstk,FLANGER;Talking Guy,GD+MSstk,CRY;Oct Lead,GD+MSstk,PITCH;Dirty Drive,FZ+MSstk,ANALOG;Fuzz Lead,FZ+MSstk,ARENA;XTASY Lead,XTASY BL,ECHO;SVT,SVT,OFF;SMR,SMR,LIMITER;BASSMAN,BASSMAN,OFF;SUP-BASS,SUP-BASS,OFF;SANSAMP,SANSAMP,OFF;TUBE PRE,TUBE PRE,OFF;Funk Wah,SMR,AUTO WAH;Slap Comp,TUBE PRE,RackComp;Bass Phaser,TUBE PRE,PHASER;Fuzz Room,SUP-BASS,ROOM;StandardComp,FlatMPRE,RackComp;Studio Comp,VO MPRE,RackComp;Chorus Vocal,VO MPRE,CHORUS;Flange Vocal,VO MPRE,FLANGER;Light Vocal,FlatMPRE,ROOM;Spring,VO MPRE,SPRING;Arena,VO MPRE,ARENA;Doubling,VO MPRE,DELAY;Lead Vocal,VO MPRE,DELAY;Analog Echo,VO MPRE,ANALOG;Reverse Trip,VO MPRE,RvsDelay;AG Reverb,AG MPRE,ARENA;AG Arpeggio,AG MPRE,CHORUS;AG Ensemble,AG MPRE,ENSEMBLE;AG Lead,AG MPRE,DELAY`.split(';').map(l => l.split(','));
const H4N_FILE = (n, m) => ` ${n} ~~~104~ Press the DIAL to open the menu of this file.
${m == 'mtr' ? '' : `  SELECT ~~p:~104~ Makes this the file that plays.
`}${n == 'STE-000.WAV' ? '  INFORMATION ~~x:pics.840~105~ Name, date, format, size and time of the file. Turn the DIAL for the rest.\n' : '  INFORMATION ~~i:~105~ Name, date, format, size and time of the file.\n'}${m == '4ch' ? `  STEREO ENCODE ~~~113~ Mixes the two stereo files of a 4CH recording into one stereo file.
   MIXER ~ ENABLE ~c:ENABLE;DISABLE~113~ ENABLE uses the settings of the mixer. DISABLE mixes both files equally.
   SAVE IN ~ FOLDER01 ~c:${H4N_DIR}~114~ The folder of STEREO mode for the new file.
   EXECUTE ~~p:~114~ Makes the stereo file. M/I in the name becomes MIX.
` : `  RENAME ~~x:pics.870,872,874,876,878~109~ Turn to a letter, press the DIAL to change it, and choose OK when you are done.
`}${m == 'stereo' && !/MP3/.test(n) ? `  MP3 ENCODE ~~~111~ Makes an MP3 copy of a WAV file.
   BIT RATE ~ 128kbps ~c:${H4N_KB}~111~ The bit rate of the copy.
   EXECUTE ~~p:~111~ Makes the copy, with the same name and the ending .mp3.
` : ''}${m != 'mtr' && !/MP3/.test(n) ? `  NORMALIZE ~~y:Are You Sure?>1024~112~ Raises the level of the file. For WAV files only.
` : ''}${m == 'stereo' ? `  DIVIDE ~~x:pics.924,926~116~ Cuts the file in two at the place you choose. Press REC to divide.
` : ''}  MOVE ~~~117~ Moves the file to another folder or mode.
   MOVE TO ~ ${m == 'stereo' ? 'STEREO FOLDER' : m == 'mtr' ? 'MTR PROJECT' : '4CH FOLDER'} ~${m == '4ch' ? 'i:' : 'c:STEREO FOLDER;MTR PROJECT'}~117~ Stereo files go to a stereo folder, 4CH files only to a 4CH folder. An MTR project takes only 44.1kHz/16bit files.
   NEXT ~~c:${H4N_DIR}~117~ Choose the new place and press the DIAL.
${m == 'mtr' ? `  COPY ~~~108~ Makes a copy in the same project.
   NAME ~ COPY-000 ~x:pics.866~108~ The name of the copy.
   EXECUTE ~~p:~108~ Makes the copy.
` : /MP3/.test(n) ? '' : '  MARK LIST ~~x:pics.918~115~ The marks in this file. The recorder itself sets an E mark where sound dropped out.\n'}  DELETE ~~y:Are You Sure?~106~ Deletes this file. It cannot be undone.
  DELETE ALL ~~y:Are You Sure?~107~ Deletes every file in this folder or project. It cannot be undone.
`;
const H4N_CUT = 'OFF;80Hz;98Hz;115Hz;133Hz;150Hz;168Hz;185Hz;203Hz;220Hz;237Hz', H4N_COMP = 'OFF;COMP1(GENERAL);COMP2(VOCAL);COMP3(DRUM);LIMIT1(GENERAL);LIMIT2(CONCERT);LIMIT3(STUDIO)';
const H4N_TREE = `
FOLDER ~ FOLDER01 ~c:${H4N_DIR}~103~ The folder for new recordings and for playback. STEREO and 4CH each have ten folders.
PROJECT ~~~118~ MTR mode keeps tracks and settings in projects.
 NEW PROJECT ~~~118~ Makes a new project. A card can hold 1000.
  NAME ~ PRJ001 ~x:pics.954,956,960,958~118~ Up to 8 characters. Turn to a letter, press the DIAL to change it, and choose OK.
  EXECUTE ~~p:~118~ Makes the project.
 SELECT ~ NO.000   PRJ000 ~c:NO.000   PRJ000;NO.001   09-04-01~119~ Opens another project.
 RENAME ~~x:pics.986,990,988,994,992,996~121~ Choose the project, change the letters and choose OK. The number stays the same.
 COPY ~~~122~ Copies the project to a new number.
  COPY TO ~ NO.002 ~x:pics.1010~122~ The number of the copy. The recorder shows the lowest free number.
  NAME ~ PRJ002 ~i:~122~ The name of the copy.
  EXECUTE ~~p:~122~ Makes the copy.
 PROTECT ~ OFF ~c:OFF;ON~125~ With ON the project cannot be changed. A lock shows on the top screen.
 DELETE ~~x:pics.976~120~ Choose a project and press the DIAL. A protected project cannot be deleted.
  Delete this project ~~y:Are You Sure?~120~ Deletes the project. It cannot be undone.
FILE ~~~104~ The files in the current folder or project. Choose one to see what you can do with it.
${H4N_FL.stereo.map(n => H4N_FILE(n, 'stereo')).join('')}${H4N_FL['4ch'].map(n => H4N_FILE(n, '4ch')).join('')}${H4N_FL.mtr.map(n => H4N_FILE(n, 'mtr')).join('')}EFFECT ~~x:fx~83~ Effects for MTR mode. There are 60 patches, 50 of them filled.
 ON/OFF ~ OFF ~c:OFF;ON~83~ Switches the effects on or off. In a new MTR project they are off.
 PATCH ~ 00 ~c:${Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')).join(';')}~83,147~ The effect sound. The patch list is on pages 147 and 148.
 EDIT ~~~84~ Changes the chosen patch.
  PRE AMP ~~x:pre~85~ The amplifier or microphone preamplifier of the patch.
   OFF/ON ~ ON ~c:OFF;ON~85~ Switches this module on or off.
   TYPE ~~c:FD TWNR;UK 30A;HW 100;FD TWEED;BGcrunch;MScrunch;MS DRIVE;XTASY BL;SD+XTASY;TS+FDcmb;GD+MSstk;FZ+MSstk;ACO SIM;SVT;BASSMAN;SMR;SUP-BASS;SANSAMP;TUBE PRE;VO MPRE;AG MPRE;FlatMPRE~141,142~ Which amplifier or preamplifier it copies.
   CABINET ~ 1 ~n:0..2/1~141~ The depth of the speaker cabinet sound.
   GAIN ~ 60 ~n:0..100/1~141~ The distortion of a guitar amplifier type. After GAIN come BASS, MIDDLE and TREBLE (-12 to +12), LEVEL (1 to 100) and ZNR noise reduction (OFF, 1 to 16). Other types have other lines.
  EFX ~~x:efx~86~ Compressor, chorus, delay, reverb and other effects.
   OFF/ON ~ ON ~c:OFF;ON~86~ Switches this module on or off. When it is off, there is nothing else to set.
   TYPE ~~c:RackComp;LIMITER;AUTO WAH;PHASER;TREMOLO;RING MOD;SLOW ATK;FLANGER;STEP;VIBE;CHORUS;ENSEMBLE;CRY;PITCH;DELAY;ECHO;ANALOG;RvsDelay;AIR;HALL;ROOM;SPRING;ARENA;T ROOM;M SPRING~143,144,145,146~ The kind of effect. Each has its own three or four values, listed on these pages.
  LEVEL ~ 80 ~n:1..100/1~87~ The loudness of the patch.
  RENAME ~~x:pics.626,678,680~87~ Changes the name of the patch.
  STORE ~~~88~ Saves the patch. ED shows what you changed since the last save.
   STORE TO ~ NO.00 ~x:pics.684~88~ The number to save it under. Saving replaces the patch that is there.
   EXECUTE ~~p:~88~ Saves the patch.
 IMPORT ~~~89~ Takes patches from another project.
  MODE ~ EACH PATCH ~c:EACH PATCH;ALL PATCHES~89~ One patch or all patches.
  PROJECT ~ NO.001 ~i:~89~ The project to take them from.
  NEXT ~~x:pics.710,712,706~89,90~ With EACH, choose the patch to import, then the place for it, and choose YES.
INPUT ~~~66~ Settings for the microphones and the inputs. Which lines you see depends on the mode.
 LO CUT ~~~66~ Takes away wind noise and other low sounds.
  MIC ~ OFF ~c:${H4N_CUT}~66~ For the built-in or external stereo microphone. A higher number takes away more.
  INPUT ~ OFF ~c:${H4N_CUT}~66~ For INPUT 1 and 2. A higher number takes away more.
 COMP/LIMIT ~~~67~ Evens out loud and soft sounds.
  MIC ~ OFF ~c:${H4N_COMP}~67,68~ A compressor makes soft sounds louder and loud sounds softer. A limiter holds back only the loudest.
  INPUT ~ OFF ~c:${H4N_COMP}~67,68~ A compressor makes soft sounds louder and loud sounds softer. A limiter holds back only the loudest.
 MONITOR ~ OFF ~c:OFF;ON~70~ With ON you always hear the input in the headphones. The speaker does not play it.
 1/2 LINK ~ ON ~c:OFF;ON~71~ With OFF you can set the levels of INPUT 1 and 2 separately.
 LEVEL AUTO ~ OFF ~c:OFF;ON~69~ Sets the recording level by itself during recording standby. It cannot be used with AUTO REC.
 MONO MIX ~ OFF ~c:OFF;ON~72~ Records a mono file. It cannot be used with MS MATRIX.
 MS MATRIX ~~~73~ Makes a stereo signal from a middle and a side microphone.
  ON/OFF ~ OFF ~c:OFF;ON~73~ Switches it on or off.
  MID LEVEL ~ +0.0dB ~n:${H4N_DB}~73~ The level of the middle microphone.
  SIDE LEVEL ~ +0.0dB ~n:${H4N_DB}~74~ The level of the side microphone. More makes the sound wider.
  SOURCE ~ MIC ~c:MIC;INPUT~74~ Which input it works on, in 4CH mode.
  CH SETTING ~ Lch=MID Rch=SIDE ~c:Lch=MID Rch=SIDE;Lch=SIDE Rch=MID~74~ Which side is the middle microphone.
 PHANTOM ~ OFF ~c:OFF;+24V;+48V~30~ Power for condenser microphones on INPUT 1 and 2. Some do not work on +24V, but it saves the batteries.
 PLUG-IN ~ OFF ~c:OFF;ON~29~ Power for a microphone in the EXT MIC jack that needs it.
REC ~~~49~ Settings for recording.
 REC FORMAT ~ WAV44.1kHz/16bit ~c:WAV44.1kHz/16bit;WAV44.1kHz/24bit;WAV48kHz/16bit;WAV48kHz/24bit;WAV96kHz/16bit;WAV96kHz/24bit;${H4N_KB.split(';').map(q => 'MP3 ' + q).join(';')}~49~ WAV sounds best, MP3 makes small files. 4CH mode has only the 44.1 and 48 kHz WAV formats.
 AUTO REC ~~~63~ Starts and stops recording by itself, by the input level.
  ON/OFF ~ OFF ~c:OFF;ON~63~ With ON, recording waits for a signal. It cannot be used with LEVEL AUTO, PRE REC or PRE COUNT.
  START LVL ~ -24dB ~x:pics.441~63~ Recording starts above this level. Turn the DIAL to set it.
  STOP LVL ~ -24dB ~x:pics.455~64~ Recording stops below this level.
  AUTO STOP ~ OFF ~c:OFF;0sec;1sec;2sec;3sec;4sec;5sec~64~ How long the sound must stay below the stop level.
 PRE REC ~ OFF ~c:OFF;ON~65~ Also keeps the 2 seconds before you started. In 4CH mode at 96 kHz it is 1 second.
 FILE NAME ~ DEFAULT ~c:DEFAULT;DATE~50~ DEFAULT gives names like STE-000, DATE uses the date, for example 090531-000.
REC MODE ~ OVER WRITE ~c:OVER WRITE;ALWAYS NEW~53~ OVER WRITE records over the file of the track. ALWAYS NEW makes a new file each time.
TOOL ~~~75~ Tuner, metronome and playback tools.
 TUNER ~~~75~ Tunes an instrument on the chosen input.
  CALIB ~ 440Hz ~n:435..445/1;=#Hz~77~ The pitch of the A above middle C.
  INPUT ~ MIC ~c:MIC;INPUT~78~ Which input to listen to. Only in 4CH mode.
  CHROMATIC ~~x:pics.548~75~ Shows the nearest note. Tune until both arrows are lit.
  GUITAR ~~x:pics.556~76~ Standard guitar tuning. Turn the DIAL to choose the string. BASS and the open tunings work the same way.
  BASS ~~i:~76~ Standard bass tuning.
  OPEN A ~~i:~76~ Open A guitar tuning.
  OPEN D ~~i:~76~ Open D guitar tuning.
  OPEN E ~~i:~76~ Open E guitar tuning.
  OPEN G ~~i:~76~ Open G guitar tuning.
  DADGAD ~~i:~76~ DADGAD guitar tuning.
 METRONOME ~~~79~ A click to play along with, also as a count before recording.
  CLICK ~ OFF ~c:OFF;●/▶;●;▶~79~ When the click sounds: with ●/▶ during recording and playback, with ● only during recording, with ▶ only during playback.
  PRE COUNT ~ OFF ~c:OFF;1;2;3;4;5;6;7;8;SPECIAL~79~ How many beats before recording starts. It does not work with PRE REC or AUTO REC.
  TEMPO ~ 120.0 ~n:40..250/0.1~80~ Beats per minute.
  SOUND ~ BELL ~c:BELL;CLICK;STICK;COWBELL;HI-Q~80~ The sound of the click.
  PATTERN ~ 4/4 ~c:0/4;1/4;2/4;3/4;4/4;5/4;6/4;7/4;8/4;6/8~80~ The beat. 0/4 has no accent.
  LEVEL ~ 5 ~i:~80~ The loudness of the click, in eleven steps.
 AB REPEAT ~~p:~97~ Repeats a part of a file. Press REC at the start and again at the end of the part.
 SPEED ~ 100% ~n:50..150/5;=#%~99~ Plays the file slower or faster.
 MEMORY REC ~~~127~ Records up to 35 seconds without an SD card.
  REC&PLAY ~~i:~127~ Uses the built-in memory. Each new recording replaces the last one.
  BACK-UP ~~~128~ Copies the recording to an SD card.
   NAME ~ MEM-000 ~i:~128~ The name of the file.
   FOLDER ~ FOLDER01 ~c:${H4N_DIR}~128~ The folder of STEREO mode for the file.
   EXECUTE ~~y:Are You Sure?~128~ Copies the recording and clears the built-in memory.
MIXER ~~x:mix~100~ Level and left-right position of the two stereo files of a 4CH recording during playback.
 MIC LEVEL ~ +0.0dB ~n:${H4N_DB}~100~ The level of the microphone file.
 MIC PAN ~ CENTER ~c:${H4N_PAN}~100~ The position of the microphone file, from L100 to R100.
 INPUT LEVEL ~ +0.0dB ~n:${H4N_DB}~100~ The level of the INPUT 1 and 2 file.
 INPUT PAN ~ CENTER ~c:${H4N_PAN}~100~ The position of the INPUT 1 and 2 file, from L100 to R100.
PLAY MODE ~ PLAY ALL ~c:PLAY ALL;PLAY ONE;REPEAT ONE;REPEAT ALL~95~ What plays after this file.
SYSTEM ~~~126~ Settings of the recorder itself.
 DATE/TIME ~~x:pics.061,063,065,087,091~26~ Set the date and time and choose OK.
 LIGHT ~ 15sec ~c:OFF;ON;15sec;30sec~126~ How long the light of the display stays on.
 CONTRAST ~ 5 ~n:1..8/1~129~ How dark the display is.
 BATTERY ~ ALKALINE ~c:ALKALINE;Ni-MH~130~ Choose the type you put in, so that the battery symbol is right.
 VERSION ~~x:pics.1071~131~ The versions of the software.
 FAC RESET ~~y:Are You Sure?~132~ Puts every setting back to its start value.
SD CARD ~~~133~ Free space and formatting.
 REMAIN ~~x:pics.1085~133~ How much space and recording time is left on the card.
 FORMAT ~~y:Are You Sure?~134~ Prepares a new card. Everything on it is deleted.
USB ~~~31~ Choose this with the USB cable connected.
 STORAGE ~~x:pics.128~33~ A computer sees the card in the recorder.
 AUDIO I/F ~~~31~ Use the recorder as a two-in, two-out sound card for a computer.
  FREQUENCY ~ 44.1kHz ~c:44.1kHz;48kHz~31~ The same as in the software on the computer.
  CONNECT ~~x:pics.120~31~ The connection is on. Choose the inputs with the INPUT buttons. Press the DIAL here for the menu, on the recorder it is the MENU button.
   Audio interface menu ~~x:pics.124~32~ Effects, tuner, monitor, phantom and plug-in power during use. DISCONNECT ends the connection.
MODE ~ STEREO ~c:STEREO;4CH;MTR~36~ STEREO records one stereo file, 4CH two stereo files at once, MTR up to four tracks.
TRACK MENU ~~x:tm~57~ The settings of a track in MTR mode. On the top screen, choose the round icon of the track and press the DIAL.
 LEVEL ~ +0.0dB ~n:${H4N_DB}~57~ How loud the track plays.
 PAN ~ CENTER ~c:${H4N_PAN}~57~ The position between left and right, from L100 to R100.
 LINK ~ OFF ~c:OFF;ON~58~ Joins tracks 1 and 2, or 3 and 4, to one stereo track.
 FILE ~ TRK1-00.WAV ~c:TRK1-00.WAV;TRK1-01.WAV;NONE~58~ Which file is on the track.
 KARAOKE ~ OFF ~c:OFF;ON~58~ Makes a stereo pair the backing track. You cannot record on it.
KARAOKE TRACK ~~x:km~92~ The menu of a track with KARAOKE on.
 LEVEL ~ +0.0dB ~n:${H4N_DB}~92~ How loud the backing track plays.
 CNT CANCEL ~ OFF ~c:OFF;ON~92~ Makes the sound in the middle, often the singer, softer.
 KEY ~ OFF ~i:~92~ Changes the key of the song in half steps.
 FINE ~ OFF ~i:~93~ Changes the pitch in small steps.
 FILE ~ BACK-TRACK00.WAV ~c:BACK-TRACK00.WAV;NONE~91~ The file with the music.
 KARAOKE ~ ON ~c:OFF;ON~91~ Switches this track back to normal.
PUNCH IN/OUT ~~x:pics.401,407,411~59,60~ Records a part of a track again, by itself. Press the DIAL during playback where recording must start and again where it must end. It needs OVER WRITE.
BOUNCE ~~~123~ Mixes the tracks of a project to one stereo or mono file.
 NAME ~ BOUNCE00 ~x:pics.1018~123~ The name of the new file.
 FORMAT ~ STEREO ~c:STEREO;MONO~124~ One stereo or one mono file.
 EXECUTE ~~p:~124~ Makes the file in the same project.
`;
(() => {
  const TOPS = ['TRACK MENU', 'KARAOKE TRACK', 'PUNCH IN/OUT', 'BOUNCE'], S0 = () => window.SIM?.S || REC.state, md = S => S.stam ? 'stamina' : S.mode, files = S => H4N_FL[S.mode], cur = S => files(S)[S.fi % files(S).length];
  /* which mode has which line, from the table on page 140 */
  const ONLY = { FOLDER: 'stereo 4ch stamina', PROJECT: 'mtr', EFFECT: 'mtr', REC: 'stereo 4ch stamina', 'REC MODE': 'mtr', TOOL: 'stereo 4ch mtr', MIXER: '4ch', 'PLAY MODE': 'stereo 4ch stamina', USB: 'stereo 4ch mtr', MODE: 'stereo 4ch mtr', 'INPUT/LO CUT': 'stereo 4ch stamina', 'INPUT/COMP/LIMIT': 'stereo 4ch', 'INPUT/1/2 LINK': 'stereo 4ch stamina', 'INPUT/LEVEL AUTO': 'stereo 4ch stamina', 'INPUT/MONO MIX': 'stereo stamina', 'INPUT/MS MATRIX': 'stereo 4ch', 'INPUT/MS MATRIX/SOURCE': '4ch', 'REC/REC FORMAT': 'stereo 4ch', 'REC/PRE REC': 'stereo 4ch', 'REC/FILE NAME': 'stereo stamina', 'TOOL/AB REPEAT': 'stereo 4ch', 'TOOL/SPEED': 'stereo', 'TOOL/MEMORY REC': 'stereo', 'TOOL/TUNER/INPUT': '4ch' };
  const hide = e => { const S = S0(), m = md(S); if (TOPS.includes(e.path)) return 1; if (e.path.startsWith('FILE/')) { const g = Object.keys(H4N_FL).find(k => H4N_FL[k].some(n => e.path == 'FILE/' + n)); if (g) return g != S.mode; if (m == 'stamina' && /MP3 ENCODE|NORMALIZE|DIVIDE|MOVE$/.test(e.path)) return 1; } const o = ONLY[e.path]; return o ? !o.split(' ').includes(m) : 0; };
  /* these can also be opened during recording and playback, so they show the state at the bottom left */
  const LIVE = p => p == '' || /^(INPUT(\/(LO CUT|COMP|MONITOR|1\/2|MS M|PHANTOM).*)?|TOOL|TOOL\/METRONOME.*|EFFECT.*|SYSTEM(\/(LIGHT|CONTRAST|BATTERY))?|MIXER.*|TRACK MENU.*|KARAOKE TRACK.*)$/.test(p);
  const patch = get => { const n = get('EFFECT/PATCH'); return [n, ...(H4N_PATCH[+n] || ['EMPTY', 'FlatMPRE', 'OFF'])]; }, val = (get, p) => { const v = get(p), q = patch(get); return p == 'EFFECT/EDIT/PRE AMP/TYPE' ? v || q[2] : p == 'EFFECT/EDIT/EFX/TYPE' ? v || (q[3] == 'OFF' ? 'RackComp' : q[3]) : p == 'EFFECT/EDIT/EFX/OFF/ON' ? (S0().v[p] || (q[3] == 'OFF' ? 'OFF' : 'ON')) : v; };
  const SHORT = v => v.replace(/^WAV([\d.]+)kHz\/(\d+)bit$/, '$1/$2').replace(/^MP3 /, '').replace('ALKALINE', 'ALKALI').replace(/ Rch=.*/, '').replace('COMP1(GENERAL)', 'COMP1').replace(/^((COMP|LIMIT)\d)\(.*/, '$1').replace('STEREO FOLDER', 'STEREO').replace('MTR PROJECT', 'MTR').replace('4CH FOLDER', '4CH').replace(/ PATCH(ES)?$/, '');
  /* two fields next to each other, as in the track menu: picture, index of the left and the right line, side of the chosen one */
  const PAIR = { tm: [['362', 0, 1, 0], ['370', 0, 1, 1], ['376', 1, 2, 1], ['382', 2, 3, 1], ['386', 3, 4, 1]], km: [['746', 0, 1, 0], ['746', 0, 1, 1], ['754', 2, 3, 0], ['754', 2, 3, 1], ['390', 4, 5, 0], ['390', 4, 5, 1]], pre: [['622', 0, 1, 0], ['636', 0, 1, 1], ['638', 2, 3, 0], ['638', 2, 3, 1]], efx: [['668', 0, 1, 0], ['668', 0, 1, 1]] };
  const pair = (k, e, i, get, ed) => { const [pic, a, b, side] = PAIR[k][i], o = [], v = { t: 'pic', pic, over: o }; if (k == 'efx' && val(get, e.path + '/OFF/ON') == 'OFF' && ed == null) return { t: 'pic', pic: '666' };
    const F = k == 'pre' || k == 'efx' ? [2, k == 'efx' ? 67 : 68, 57] : [6, 58, 50];
    [a, b].forEach((n, j) => { const c = e.ch[n], X = F[j], w = F[2], on = j == side; if (c.n == 'FILE') { if (!on) o.push(['r', X, 42, 3, 11, 0], ['r', X + w - 1, 42, 3, 11, 0]); else o.push(['brk', X, 42, w + 2, 11]); return; } const s = String(on && ed != null ? ed : val(get, c.path)), x = X + 2 + Math.floor((w - 7 * s.length) / 2); o.push(['r', X, 42, w + 2, 11, 0]); if (on && ed != null) o.push(['r', X + 1, 43, w, 9, 1], ['t', s, x, 44, 0]); else { o.push(['t', s, x, 44]); if (on) o.push(['brk', X, 42, w + 2, 11]); } }); if (k == 'km' && pic == '390') o.push(['cut', '746', 0, 0, 128, 11]); return v; };
  const cust = k => ({ open: f => { f.sel = 0; f.off = 0; }, turn: (f, d) => { f.sel = Math.max(0, Math.min((k == 'efx' && val(SIM.get, f.e.path + '/OFF/ON') == 'OFF' ? 1 : f.e.ch.length) - 1, f.sel + d)); said(f.e.ch[f.sel]); }, press: f => { const c = f.e.ch[f.sel]; if (c.k != 'i') SIM.W.enter(c); else said(c); }, vm: f => pair(k, f.e, f.sel, SIM.get) });
  const said = e => window.SIM && SIM.did(e);
  const mixvm = (i, get, ed) => { const pan = i % 2, o = [], v = { t: 'pic', pic: ['798', '806', '802', '806'][i], over: o }, s = String(ed != null ? ed : get('MIXER/' + ['MIC LEVEL', 'MIC PAN', 'INPUT LEVEL', 'INPUT PAN'][i])), X = pan ? 65 : 68, w = pan ? 43 : 50; if (i == 3) o.push(['cut', '802', 7, 12, 23, 8, 11, 12], ['cut', '802', 106, 22, 22, 32]); o.push(['r', X, 12, w, 9, ed != null ? 1 : 0], ['t', pan ? s.padEnd(6) : s.padStart(7), X + 1, 13, ed != null ? 0 : 1]); return v; };
  const fx = { open: f => { f.sel = val(SIM.get, 'EFFECT/ON/OFF') == 'ON' ? 1 : 0; f.off = 0; }, turn: (f, d) => { if (SIM.get('EFFECT/ON/OFF') == 'OFF') return; const O = [1, 0, 2, 3]; f.sel = O[Math.max(0, Math.min(3, O.indexOf(f.sel) + d))]; said(f.e.ch[f.sel]); }, press: f => { const on = SIM.get('EFFECT/ON/OFF') == 'ON'; if (!on) { SIM.S.v['EFFECT/ON/OFF'] = 'ON'; f.sel = 1; return said(f.e.ch[1]); } if (f.sel == 0) { SIM.S.v['EFFECT/ON/OFF'] = 'OFF'; return said(f.e.ch[0]); } SIM.W.enter(f.e.ch[f.sel]); }, vm: f => fxvm(f, SIM.get) };
  const pn = q => `No.${q[0]}:${q[1]}`, fxvm = (f, get) => { if (get('EFFECT/ON/OFF') == 'OFF') return { t: 'pic', pic: '608' }; const o = [['r', 0, 22, 128, 11, 0], ['t', pn(patch(get)), 1, 24], ['r', 35, 39, 37, 2, 0], ['r', 35, 52, 37, 2, 0], ['r', 35, 41, 1, 11, 0], ['r', 71, 41, 1, 11, 0]]; o.push(['brk', ...[[2, 39, 30, 15], [0, 22, 128, 11], [35, 39, 37, 15], [75, 39, 51, 15]][f.sel]]); return { t: 'pic', pic: '618', over: o }; };
  /* the top screens */
  const ST = { stop: '025', stby: '279', recp: '279', rec: '283', play: '399', pause: '279' }, tagIcons = (o, get, S) => { let x = 0; const add = (p, a, w) => { o.push(['cut', p, a, 55, w, 9, x, 55]); x += w - 1; }; if (S.stam) add('145', 0, 35); if (S.mode == 'mtr') { if (get('EFFECT/ON/OFF') == 'ON') add('157', 0, 29); } else if (get('INPUT/LO CUT/MIC') != 'OFF' || get('INPUT/LO CUT/INPUT') != 'OFF') add('141', 0, 12); if (S.mode != 'mtr' && (get('INPUT/COMP/LIMIT/MIC') != 'OFF' || get('INPUT/COMP/LIMIT/INPUT') != 'OFF')) add('141', 11, 16); if (get('INPUT/PHANTOM') != 'OFF') add('141', 26, 16); if (S.mode != 'mtr' && get('INPUT/MS MATRIX/ON/OFF') == 'ON') add('141', 41, 14); if (S.mode == 'mtr' && get('PROJECT/PROTECT') == 'ON') o.push(['cut', '1036', 45, 55, 16, 9]); };
  const home = (S, get) => { const o = [], st = S.st, base = { stereo: '025', '4ch': '836', mtr: '360' }[S.mode], v = { t: 'pic', pic: base, over: o };
    if (S.wait) return { t: 'pic', pic: '447' }; if (S.mode != 'mtr') { const n = cur(S), f = get('REC/REC FORMAT'), m = f.match(/^WAV([\d.]+)kHz\/(\d+)/); if (S.mode == '4ch') o.push(['r', 0, 0, 8, 12, 0], ['cut', '025', 113, 0, 15, 13]);
      if (n != files(S)[0] || S.mode == '4ch') o.push(['r', 35, 15, 93, 8, 0], ['t', n, 36, 16]); if (f != 'WAV44.1kHz/16bit' || /MP3/.test(n)) { const s = m && !/MP3/.test(n) ? m[1] + '/' + m[2] : /MP3/.test(f) ? f.slice(4).replace(/kbps/, '') : '128'; o.push(['r', 7, 16, 28, 7, 0], ['s', s, 14, 17]); } if (st == 'recp') return S.mode == 'stereo' ? { t: 'pic', pic: '296' } : v; }
    else { o.push(['cut', '360', 24, 24, 24, 12, 0, 24]); const c = S.cur; if (c == 0) o.push(['cut', '067', 0, 0, 128, 13]); if (c > 0 && c < 5) o.push(['cut', '360', 0, 24, 24, 12, 24 * (c - 1), 24]); if (c == 5) o.push(['cut', '401', 96, 14, 32, 12]); if (c == 6) o.push(['cut', '1012', 96, 26, 32, 10]); if (S.trk) o.push(['inv', 24 * S.trk - 22, 16, 19, 7]); if (st == 'rec' || st == 'play') o.push(['cut', st == 'rec' ? '346' : '401', 0, 36, 128, 19]); }
    o.push(['cut', st == 'stby' && S.mode == 'mtr' && get('REC MODE') == 'OVER WRITE' ? '025' : ST[st], 0, 0, 8, 12]); tagIcons(o, get, S); return v; };
  const TT = { FOLDER: 'FOLDER SELECT', FILE: 'FILE MENU', INPUT: 'INPUT SETTING', REC: 'REC SETTING', 'PROJECT/SELECT': 'PROJECT SELECT', 'PROJECT/COPY': 'PROJECT COPY', 'PROJECT/PROTECT': 'PROJECT PROTECT', 'PROJECT/DELETE/Delete this project': 'PROJECT DELETE', 'EFFECT/EDIT/LEVEL': 'EFFECT PATCH LEVEL', 'EFFECT/EDIT/STORE': 'EFFECT PATCH STORE', 'EFFECT/IMPORT': 'EFFECT PATCH IMPORT', 'EFFECT/IMPORT/MODE': 'PATCH IMPORT MODE', 'INPUT/LO CUT/MIC': 'MIC LO CUT', 'INPUT/LO CUT/INPUT': 'INPUT LO CUT', 'INPUT/COMP/LIMIT': 'COMP/LIMITER', 'INPUT/COMP/LIMIT/MIC': 'MIC COMP/LIMITER', 'INPUT/COMP/LIMIT/INPUT': 'INPUT COMP/LIMITER', 'INPUT/1/2 LINK': 'IN1/2 LEVEL LINK', 'INPUT/LEVEL AUTO': 'REC LEVEL AUTO', 'INPUT/MS MATRIX': 'MS STEREO MATRIX', 'INPUT/MS MATRIX/ON/OFF': 'MS MATRIX ON/OFF', 'INPUT/MS MATRIX/SOURCE': 'MS MATRIX SOURCE', 'INPUT/PLUG-IN': 'PLUG-IN POWER', 'REC/AUTO REC/ON/OFF': 'AUTO REC ON/OFF', 'REC/AUTO REC/AUTO STOP': 'AUTO REC STOP', 'TOOL/TUNER/CALIB': 'TUNER CALIB', 'TOOL/TUNER/INPUT': 'TUNER INPUT', ...Object.fromEntries(['CLICK', 'TEMPO', 'SOUND', 'PATTERN'].map(k => ['TOOL/METRONOME/' + k, 'METRONOME ' + k])), 'TOOL/METRONOME/PRE COUNT': 'METRONOME PRECOUNT', 'TOOL/MEMORY REC': 'BLT-IN MEMORY REC', 'TOOL/MEMORY REC/BACK-UP': 'BACK-UP FILE', 'TOOL/MEMORY REC/BACK-UP/FOLDER': 'FOLDER SELECT', 'TOOL/MEMORY REC/BACK-UP/EXECUTE': 'BACK-UP FILE', 'SYSTEM/LIGHT': 'DISPLAY BACK LIGHT', 'SYSTEM/CONTRAST': 'DISPLAY CONTRAST', 'SYSTEM/BATTERY': 'BATTERY TYPE', 'SYSTEM/FAC RESET': 'FACTORY RESET', 'SD CARD/FORMAT': 'CARD FORMAT', 'USB/AUDIO I/F': 'USB AUDIO I/F', 'BOUNCE/FORMAT': 'BOUNCE FILE FORMAT' };
  for (const n of Object.values(H4N_FL).flat()) Object.assign(TT, Object.fromEntries([['STEREO ENCODE', 'FILE STEREO ENCODE'], ['STEREO ENCODE/MIXER', 'MIXER ENABLE'], ['STEREO ENCODE/SAVE IN', 'SAVE IN'], ['MP3 ENCODE', 'FILE MP3 ENCODE'], ['MP3 ENCODE/BIT RATE', 'MP3 BIT RATE'], ['NORMALIZE', 'FILE NORMALIZE'], ['MOVE', 'FILE MOVE'], ['MOVE/MOVE TO', 'FILE MOVE TO'], ['MOVE/NEXT', 'FOLDER SELECT'], ['COPY', 'FILE COPY'], ['DELETE', 'DELETE:' + n]].map(([k, t]) => ['FILE/' + n + '/' + k, t])));
  const vmenu = (v, f, get) => { const e = f.e, p = e.path, S = S0(), par = p.slice(0, -(e.n || '').length - 1);
    for (const [q, k] of [['TRACK MENU', 'tm'], ['KARAOKE TRACK', 'km'], ['EFFECT/EDIT/PRE AMP', 'pre'], ['EFFECT/EDIT/EFX', 'efx']]) if (par == q && e.n != 'FILE') { const E = ZM.find(SIM.root, q); return pair(k, E, E.ch.findIndex(c => c.n == e.n), get, f.o[f.sel]); }
    if (par == 'MIXER') return mixvm(['MIC LEVEL', 'MIC PAN', 'INPUT LEVEL', 'INPUT PAN'].indexOf(e.n), get, f.o[f.sel]); if (p == 'EFFECT/PATCH') { const w = fxvm({ sel: 1 }, q => q == 'EFFECT/ON/OFF' ? 'ON' : get(q)), n = f.o[f.sel]; w.over = w.over.filter(o => o[0] != 'brk').concat([['r', 0, 22, 128, 11, 0], ['r', 1, 23, 126, 9, 1], ['t', pn([n, (H4N_PATCH[+n] || ['EMPTY'])[0]]), 1, 24, 0]]); w.pic = '612'; return w; } if (p == 'EFFECT/ON/OFF') return fxvm({ sel: 0 }, get);
    if (p == 'TOOL/SPEED') { const s = f.o[f.sel]; return { t: 'pic', pic: '794', over: s == '100%' ? [] : [['r', 44, 15, 29, 9, 0], ['r', 58 - Math.floor((7 * s.length + 1) / 2), 15, 7 * s.length + 1, 9, 1], ['t', s, 59 - Math.floor((7 * s.length + 1) / 2), 16, 0]] }; }
    if (LIVE(p) && v.t != 'pic') v.tag2 = S.st == 'rec' ? 'rec' : S.st == 'stop' ? 'stop' : 0; const F = S.mode == 'mtr' ? 'PRJ' : 'F' + get('FOLDER').slice(-2);
    if (v.t == 'list') { if (v.choice) { v.foot = /MP3 ENCODE\/|STEREO ENCODE\/|^FOLDER$|PROJECT\/SELECT|TUNER\/INPUT/.test(p) ? F : 'CANCEL'; if (p == 'TRACK MENU/FILE' || p == 'KARAOKE TRACK/FILE') { v.title = 'FILE SELECT'; v.tag = p[0] == 'T' ? '384' : '732'; v.foot = p[0] == 'T' ? F : 'CANCEL'; } } else { v.foot = /^(SYSTEM|SD CARD|USB)/.test(p) ? '' : F; v.two = p != '' && p != 'FILE' && p != 'PROJECT' && !Object.values(H4N_FL).flat().some(n => p == 'FILE/' + n); v.rows.forEach(r => { r.v = SHORT(r.v || ''); if (r.v == '' && v.two) r.a = 1; if (p == 'EFFECT/EDIT') { const q = { 'PRE AMP': 'PRE AMP/', EFX: 'EFX/' }[r.n]; if (q) { r.a = 0; r.v = val(get, p + '/' + q + 'OFF/ON') == 'OFF' ? 'OFF' : val(get, p + '/' + q + 'TYPE'); } } }); if (p == 'EFFECT/EDIT') v.title = 'EDIT:' + patch(get)[1]; } }
    if (v.t == 'num') v.foot = 'CANCEL'; if (v.t == 'yes') { v.btns = v.btns && ['YES', 'NO']; v.foot = 'CANCEL'; if (/DELETE ALL$/.test(p)) v.title = 'DELETE ALL ' + (S.mode == 'mtr' ? 'PRJ000' : get('FOLDER')); } return v; };
  const setMode = (a, m) => { const S = a.S; S.mode = m; S.stam = 0; S.fi = 0; S.trk = 0; S.st = 'stop'; S.wait = 0; S.v.MODE = m.toUpperCase(); S.inp = m == '4ch' ? 'M12' : 'M'; if (m == '4ch' && !/WAV4/.test(a.get('REC/REC FORMAT'))) delete S.v['REC/REC FORMAT']; };
  const NEED = p => /^(PROJECT|EFFECT|REC MODE|TRACK MENU|KARAOKE|PUNCH|BOUNCE|FILE\/TRK)/.test(p) ? 'mtr' : /^(MIXER|FILE\/4CH|TOOL\/TUNER\/INPUT|INPUT\/MS MATRIX\/SOURCE)/.test(p) ? '4ch' : /^(FILE\/STE|TOOL\/SPEED|TOOL\/MEMORY|INPUT\/MONO|REC\/FILE)/.test(p) ? 'stereo' : 0;
  const TOP = { stereo: ['STEREO mode', 'REC starts recording standby, PLAY plays, MENU opens the settings. Turn the DIAL for another file.', 38], '4ch': ['4CH mode', 'Two stereo files at once: the microphones and INPUT 1 and 2.', 39], mtr: ['MTR mode', 'Turn the DIAL to move over the counter, the tracks, punch in/out and BOUNCE. Press it to open one.', 40], stamina: ['STAMINA mode', 'Fewer functions, longer on the batteries. It records only WAV 44.1kHz/16bit and MP3.', 35] };
  const LV = { M: 'MIC', 1: 'INPUT1', 2: 'INPUT2' }, popup = (S, txt) => { const o = [['r', 4, 5, 118, 13, 0], ['t', txt, Math.ceil((128 - 7 * txt.length) / 2), 8]]; S.pop = { t: 'pic', pic: S.mode == '4ch' ? '275' : '057', over: o }; };
  const isTool = S => typeof S.pop == 'string' && /^(782|786|788)$/.test(S.pop), dirs = d => a => { const S = a.S; if (isTool(S)) return a.say('AB REPEAT', 'Here you use REW and FF to search, PLAY to listen and REC to set the points.', 98); if (S.pop) return 0; if (a.W.on) return 0; if (S.mode == 'mtr') { S.cur = Math.max(0, Math.min(6, S.cur + d)); return a.say(['Counter', 'Track 1', 'Track 2', 'Track 3', 'Track 4', 'Punch in/out', 'BOUNCE'][S.cur], ['Press the DIAL to jump to a time.', ...Array(4).fill('Press the DIAL for the track menu.'), 'Press the DIAL to set where recording starts and ends by itself.', 'Press the DIAL to mix the tracks to one file.'][S.cur], [102, 57, 57, 57, 57, 59, 123][S.cur]); } if (S.st != 'stop') return; const n = files(S).length; S.fi = (S.fi + d + n) % n; a.say(cur(S), 'Press PLAY to hear this file.', 94); };
  const inpKey = c => a => { const S = a.S; if (S.pop) S.pop = null; if (S.mode == '4ch') { S.tgt = c; popup(S, `${c == 'M' ? 'MIC' : 'INPUT' + c} LEVEL:${S.lv[c]}`); return a.say('4CH mode', 'All inputs record. The button chooses which level REC LEVEL changes.', 21); } if (S.st == 'play') return; if (S.mode == 'mtr') { if (c == 'M') S.inp = 'M'; else S.inp = S.inp == 'M' ? c : S.inp.includes(c) ? (S.inp.length > 1 ? S.inp.replace(c, '') : c) : '12'; S.tgt = c; return a.say(S.inp == 'M' ? 'Microphones' : S.inp.length > 1 ? 'INPUT 1 and 2' : 'INPUT ' + S.inp, S.inp.length == 1 && S.inp != 'M' ? 'Mono recording on the chosen track.' : 'With one track chosen both sides are mixed, with two tracks they go left and right.', 54); } S.inp = c == 'M' ? 'M' : '12'; S.tgt = c; a.say(c == 'M' ? 'Microphones' : 'INPUT 1 and 2', c == 'M' ? 'The built-in microphones, or a microphone in the EXT MIC jack.' : 'Both inputs together make one stereo file.', 45); };
  const now = (a, t) => { a.S.pop = t || '1026'; };
  window.REC = { name: 'H4n Pro', doc: H4N_DOC, url: H4N_URL, w: 128, h: 87, px: 6, max: 470, rows: 4, tree: H4N_TREE, draw: H4NLCD.draw, tap: { y: 20.4, h: 12.2, foot: 75 }, menuPage: 41, offPage: 17, titles: TT, state: { mode: 'stereo', fi: 0, trk: 0, cur: 1, inp: 'M', tgt: 'M', vol: 100, lv: { M: 100, 1: 100, 2: 100 } },
    hello: ['Press MENU, or REC to record', 'This is a working copy of the display. It has no sound: levels, counter and names are those in the manual’s pictures.', 38], menuSay: 'Turn the DIAL to choose a menu, and press it.', off: ['Off', 'Slide the switch again to switch on.', 18], foot: () => '', vm: vmenu, hide,
    custom: { tm: cust('tm'), km: cust('km'), pre: cust('pre'), efx: cust('efx'), fx, mix: { ...cust('mix'), vm: f => mixvm(f.sel, SIM.get) } },
    pick(e, a) { const S = a.S, p = e.path; if (S.st != 'stop' && !LIVE(p) && !/^(FILE|TOOL|PROJECT)$/.test(p)) { a.say(e.n, 'This cannot be set during recording or playback.', 140); return 1; }
      if (p == 'INPUT/1/2 LINK' && (a.get('INPUT/MONO MIX') == 'ON' || a.get('INPUT/MS MATRIX/ON/OFF') == 'ON')) { a.say('1/2 LINK', 'This works only with MS MATRIX and MONO MIX off.', 71); return 1; }
      if (e.k != 'p') return 0; if (/SELECT$/.test(p)) { S.fi = files(S).findIndex(n => p.includes(n)); a.home(); a.say(cur(S), 'This file is chosen. Press PLAY to hear it.', 94); return 1; } if (p == 'TOOL/AB REPEAT') { S.pop = '782'; a.say('AB REPEAT', 'Press PLAY and then REC where the repeat starts.', 97); return 1; }
      if (p == 'PROJECT/NEW PROJECT/EXECUTE' || p == 'EFFECT/EDIT/STORE/EXECUTE') { a.W.back(); a.say(p[0] == 'P' ? 'NEW PROJECT' : 'STORE', 'Done. In this copy nothing is really stored.', e.p[0]); return 1; } now(a); a.say(e.n, 'The recorder makes the file and shows Complete! In this copy nothing is really made.', e.p[0]); return 1; },
    exec(e, a) { const S = a.S; if (e.n == 'FAC RESET') { S.v = {}; setMode(a, 'stereo'); a.home(); a.say('Factory reset', 'All settings of this copy are back at their start values.', 132); return 0; } if (/\/DELETE( ALL)?$/.test(e.path) || e.n == 'FORMAT' || /^Delete this/.test(e.n)) { a.W.back(); a.say(e.n, 'Done. In this copy nothing is really deleted.', e.p[0]); return 0; } a.W.back(); now(a); a.say(e.n, 'The recorder works on the file and shows Complete!', e.p[0]); return 0; },
    after(e, v, a) { const S = a.S, off = p => { if (a.get(p) != 'OFF') a.set(p, 'OFF'); }; if (e.path == 'MODE') { setMode(a, { STEREO: 'stereo', '4CH': '4ch', MTR: 'mtr' }[v]); } if (e.path == 'REC/REC FORMAT' && S.mode == '4ch' && !/WAV4/.test(v)) { delete S.v['REC/REC FORMAT']; } if (v == 'ON') { if (e.path == 'INPUT/MONO MIX') off('INPUT/MS MATRIX/ON/OFF'); if (e.path == 'INPUT/MS MATRIX/ON/OFF') off('INPUT/MONO MIX'); if (e.path == 'INPUT/LEVEL AUTO') off('REC/AUTO REC/ON/OFF'); if (e.path == 'REC/AUTO REC/ON/OFF') { off('INPUT/LEVEL AUTO'); off('REC/PRE REC'); off('TOOL/METRONOME/PRE COUNT'); } if (e.path == 'REC/PRE REC') { off('REC/AUTO REC/ON/OFF'); off('TOOL/METRONOME/PRE COUNT'); } } if (e.path == 'TOOL/METRONOME/PRE COUNT' && v != 'OFF') { off('REC/PRE REC'); off('REC/AUTO REC/ON/OFF'); } if (e.path == 'EFFECT/PATCH') for (const k of ['PRE AMP/TYPE', 'EFX/TYPE', 'EFX/OFF/ON']) delete S.v['EFFECT/EDIT/' + k]; if (e.path == 'FOLDER') S.fi = 0; },
    home: [{ vm: home, get t() { return TOP[md(S0())][0]; }, get s() { return TOP[md(S0())][1]; }, get p() { return TOP[md(S0())][2]; } }],
    acts: {
      'go:': (a, p) => { const S = a.S; a.home(); S.st = 'stop'; S.wait = 0; let m = NEED(p); const mark = p.replace(/^mode:/, ''); if (mark != p) { setMode(a, mark); return a.home(); } if (!m && hide({ path: p.split('/')[0], n: '' }) || !m && ['COMP/', 'MS M', 'LO C', '1/2 ', 'LEVE'].some(k => p.startsWith('INPUT/' + k)) && S.mode == 'mtr') m = 'stereo'; if (m && (m != S.mode || S.stam)) setMode(a, m); if (/^EFFECT\/(P|E|I)/.test(p)) a.set('EFFECT/ON/OFF', 'ON'); if (S.stam) S.stam = 0; if (p == 'TOOL/AB REPEAT') { a.go('TOOL'); return REC.pick(ZM.find(a.root, p), a); } a.go(p); },
      menu: a => { const S = a.S; if (isTool(S)) { S.pop = null; return a.W.on ? a.say('Back', 'One step back.', 23) : a.home(); } if (S.pop) { S.pop = null; return a.W.on ? 1 : a.home(); } return 0; }, menuH: a => { a.S.wait = 0; a.home(); },
      enc: a => { const S = a.S; if (isTool(S)) return a.say('AB REPEAT', 'Use the REC button to set the points.', 98); if (S.pop || a.W.on) return 0; if (S.mode == 'mtr') { if (S.cur == 0) { S.pop = '820'; return a.say('Counter', 'Choose hours, minutes or seconds, press the DIAL and turn it to the time you want.', 102); } if (S.cur < 5) return a.go('TRACK MENU'); if (S.cur == 5) { if (a.get('REC MODE') != 'OVER WRITE') return a.say('PUNCH IN/OUT', 'This works only with REC MODE set to OVER WRITE.', 60); return a.go('PUNCH IN/OUT'); } return S.st == 'stop' ? a.go('BOUNCE') : a.say('BOUNCE', 'Stop first.', 124); } a.say(cur(S), 'Press PLAY to hear this file.', 94); }, 'enc+': dirs(1), 'enc-': dirs(-1),
      rec: a => { const S = a.S, t = a.W.top(); if (S.pop == '782') { S.pop = '786'; return a.say('Point A is set', 'Press REC where the repeat ends.', 97); } if (S.pop == '786') { S.pop = '788'; return a.say('The part repeats', 'Press REC to clear the points, or MENU to leave.', 97); } if (S.pop == '788') { S.pop = '782'; return a.say('Points cleared', 'Press REC where the repeat starts.', 98); } S.pop = null; if (t && /DIVIDE$/.test(t.e.path)) { a.W.back(); S.pop = '928'; return a.say('DIVIDE', 'Choose YES to cut the file in two. The names get an A and a B at the end.', 116); } if (a.W.on) { a.home(); }
        if (S.mode == 'mtr') { if (!S.trk) return a.say('Choose a track first', 'Press TRACK 1, 2, 3 or 4. Its light goes on.', 55); if (a.get('PROJECT/PROTECT') == 'ON') return a.say('The project is protected', 'Switch PROTECT off in the PROJECT menu to record.', 150); const ow = a.get('REC MODE') == 'OVER WRITE'; if (S.st == 'rec') { S.st = ow ? 'play' : 'stop'; return a.say(ow ? 'Recording ends, playback goes on' : 'Stopped', ow ? 'Press STOP to stop playback.' : 'The recording is a new file.', 43); } S.st = 'rec'; return a.say('Recording track ' + S.trk, ow ? 'It records over the file of the track.' : 'It makes a new file.', ow ? 55 : 56); }
        if (S.st == 'rec' || S.st == 'play') return a.say('Mark', 'Sets a mark in the WAV file. FF and REW jump to marks. A file can have 99.', 96); if (S.wait) { S.wait = 0; S.st = 'rec'; return a.say('Recording', 'You started it by hand.', 63); } if (S.st == 'stby' || S.st == 'recp') { S.st = 'rec'; return a.say('Recording', 'Press REC for a mark, PLAY/PAUSE to pause, STOP to end.', 47); } if (S.st == 'pause') return; S.fi = 1 % files(S).length; if (a.get('REC/AUTO REC/ON/OFF') == 'ON') { S.wait = 1; S.st = 'stby'; return a.say('Waiting for a signal', 'Recording starts when the sound is louder than the start level.', 63); } S.st = 'stby'; a.say('Recording standby', 'The REC button blinks. Set the level with REC LEVEL, then press REC again.', 47); },
      play: a => { const S = a.S, t = a.W.top(); if (isTool(S)) return a.say('AB REPEAT', 'PLAY starts and pauses the file.', 98); S.pop = null; if (t && /DIVIDE$/.test(t.e.path)) return a.say('DIVIDE', 'The file plays. Press REC where you want to cut.', 116); if (S.wait) return; const n = { stop: 'play', play: 'pause', pause: 'play', stby: 'rec', rec: S.mode == 'mtr' && a.get('REC MODE') == 'OVER WRITE' ? 'stop' : 'recp', recp: 'rec' }[S.st]; if (n == 'recp' && S.mode == 'mtr') return S.st = 'pause', a.say('Recording is paused', 'Press PLAY/PAUSE again to go on.', 56); S.st = n; if (a.W.on) a.W.st = []; a.say(...{ play: ['Playback', 'Press PLAY/PAUSE again to pause, STOP to stop.', 94], pause: ['Pause', 'Press PLAY/PAUSE again to go on.', 19], rec: ['Recording', 'Press STOP to end.', 47], recp: ['Recording is paused', 'The recorder also sets a mark here. Press PLAY/PAUSE to go on in the same file.', 48], stop: ['Stopped', 'Recording has stopped.', 43] }[n]); },
      stop: a => { const S = a.S; if (isTool(S)) return a.say('AB REPEAT', 'STOP stops the file.', 98); S.pop = null; const r = S.st; S.st = 'stop'; S.wait = 0; a.say('Stopped', /rec/.test(r) ? 'The recording is saved.' : 'The counter ' + (S.mode == 'mtr' ? 'stays where it is.' : 'goes back to 0.'), 19); },
      ff: a => a.S.mode != 'mtr' && !a.W.on && !a.S.pop && a.S.st != 'rec' ? (a.S.fi = (a.S.fi + 1) % files(a.S).length, a.say('FF: ' + cur(a.S), 'A short press goes to the next file or mark. Hold the button to search.', 19)) : a.say('FF', 'Hold the button to search forward.', 19), rew: a => a.say('REW', 'A short press goes to the start of the file or to the last mark. Hold the button to search back.', 19),
      b1: a => tkey(a, 1), b2: a => tkey(a, 2), b3: a => tkey(a, 3), b4: a => tkey(a, 4), mic: inpKey('M'), in1: inpKey('1'), in2: inpKey('2'),
      ...Object.fromEntries([['lv+', 1], ['lv-', -1]].map(([k, d]) => [k, a => { const S = a.S; const c = S.tgt; if (S.mode != '4ch' && !S.inp.includes(c)) S.tgt = S.inp[0]; const L = a.get('INPUT/1/2 LINK') == 'ON' && S.tgt != 'M' ? ['1', '2'] : [S.tgt]; for (const q of L) S.lv[q] = Math.max(1, Math.min(100, S.lv[S.tgt] + d)); popup(S, `${S.tgt == 'M' ? 'MIC' : 'INPUT' + S.tgt} LEVEL:${S.lv[S.tgt]}`); if (a.W.on) a.W.st = []; a.say('REC LEVEL', a.get('INPUT/LEVEL AUTO') == 'ON' ? 'LEVEL AUTO is on, so the recorder sets the level by itself.' : 'The recording level, from 1 to 100. Choose the input with the INPUT buttons.', 22); }])),
      ...Object.fromEntries([['vol+', 1], ['vol-', -1]].map(([k, d]) => [k, a => { const S = a.S; S.vol = Math.max(0, Math.min(100, S.vol + d)); if (a.W.on) a.W.st = []; const t = String(S.vol).padStart(3); S.pop = { t: 'pic', pic: '059', over: S.vol == 100 ? [] : [['r', 87, 8, 24, 7, 0], ['t', t, 87, 8]] }; a.say('VOLUME', 'The headphones and the speaker, from 0 to 100.', 22); }])),
      stam: a => { const S = a.S; a.home(); setMode(a, 'stereo'); S.stam = S.wasStam ? 0 : 1; S.wasStam = S.stam; delete S.v['REC/REC FORMAT']; a.home(); if (!S.stam) a.say('STAMINA off', 'All functions work again.', 15); else a.say('STAMINA mode', 'On the recorder, set the switch in the battery compartment before you switch on. Some menus are missing in this mode.', 15); },
      hold: a => { const S = a.S; S.hold ^= 1; S.pop = S.hold ? '052' : null; a.say(S.hold ? 'HOLD' : 'HOLD is off', S.hold ? 'The buttons do nothing. Slide the switch back to use them again.' : 'The buttons work again.', 18); }
    },
    led: S => { const b = S.on && S.st == 'stby' && !S.wait; return { rec: S.on && /^(rec|stby)$/.test(S.st) ? 'r' : '', M: S.on && S.inp.includes('M') ? 1 : '', 1: S.on && S.inp.includes('1') ? 1 : '', 2: S.on && S.inp.includes('2') ? 1 : '', m: S.on ? S.mode : '', trk: S.on && S.mode == 'mtr' ? S.trk : 0, hold: S.hold ? 1 : '', on: S.on }; },
    keys: [['DIAL and MENU', [['enc-', '&#8630;', '', '', 'DIAL back'], ['enc', 'Press DIAL'], ['enc+', '&#8631;', '', '', 'DIAL forward'], ['menu', 'MENU', 'menuH']]], ['Transport', [['stop', '&#9632;', '', '', 'STOP'], ['play', '&#9654;/&#10074;&#10074;', '', '', 'PLAY/PAUSE'], ['rew', '|&#9664;&#9664;', '', '', 'REW'], ['ff', '&#9654;&#9654;|', '', '', 'FF'], ['rec', '&#9210; REC', '', 'rec']]], ['Buttons 1 to 4', [['b1', '1 FOLDER'], ['b2', '2 FILE'], ['b3', '3 SPEED'], ['b4', '4 WAV/MP3']]], ['Inputs and levels', [['mic', 'MIC'], ['in1', '1'], ['in2', '2'], ['lv-', 'REC LEVEL &#8722;'], ['lv+', '+', '', '', 'REC LEVEL up'], ['vol-', 'VOL &#8722;'], ['vol+', '+', '', '', 'Volume up']]], ['Switches', [['power', 'POWER'], ['hold', 'HOLD', '', 'hold'], ['stam', 'STAMINA']]]],
    hint: 'Hold MENU for the top screen. Change the mode under MENU, MODE.' };
  const tkey = (a, n) => { const S = a.S; S.pop = null; if (S.st != 'stop' && S.st != 'stby') return a.say('Button ' + n, 'This does not work during recording and playback.', 20); if (S.mode == 'mtr') { a.home(); S.trk = S.trk == n ? 0 : n; S.cur = n; S.st = S.trk ? 'stby' : 'stop'; return a.say(S.trk ? 'Track ' + n + ' is ready to record' : 'Track ' + n + ' plays', S.trk ? 'Choose the input, set the level and press REC.' : 'It is no longer ready to record.', 20); }
    if (n == 3 && (S.mode != 'stereo' || S.stam)) return a.say('SPEED', 'This works only in STEREO mode.', 99); if (n == 4 && S.stam) return a.say('WAV/MP3', 'The format cannot be changed here in STAMINA mode.', 140); S.st = 'stop'; a.go(['FOLDER', 'FILE', 'TOOL/SPEED', 'REC/REC FORMAT'][n - 1]); };
  for (const k of Object.keys(REC.acts)) if (k != 'hold' && k != 'go:') { const f = REC.acts[k]; REC.acts[k] = (a, t) => { if (a.S.hold) { a.S.pop = '052'; return a.say('HOLD is on', 'Slide the switch back first.', 18); } return f(a, t); }; }
})();
