/* Practice display of the Zoom H2n. Page numbers are those printed in the operation manual; its PDF shows two printed pages on each sheet. */
const H2N_DOC = 'https://www.zoom.co.jp/sites/default/files/products/downloads/pdfs/E_H2n.pdf', H2N_URL = p => H2N_DOC + '#page=' + (Math.floor(p / 2) + 1);
const H2N_F = ['ZOOM0001.WAV', 'ZOOM0002.MP3', 'ZOOM0003.WAV', 'ZOOM0004.WAV'], H2N_RAW = 'ZOOM0001MS.WAV', H2N_4 = ['SR001MS/XY.WAV', 'SR002MS/XY.WAV'];
const H2N_DIR = Array.from({ length: 10 }, (_, i) => 'FOLDER' + String(i + 1).padStart(2, '0')).join(';'), H2N_DB = '-24..6/1+';
const H2N_FILE = (n, raw) => ` ${n} ~~~42~ Press PLAY to open the menu of this file.
  INFORMATION ~~x:pics.114~43~ Name, date, format, size and time of the file.
${H2N_4.includes(n) ? '' : `  RENAME ~~x:pics.124~45~ Changes the name. Turn to a letter, press PLAY to change it, and choose OK when you are done.
`}${/MP3/.test(n) || H2N_4.includes(n) ? '' : `  MP3 ENCODE ~~~46~ Makes an MP3 copy of a WAV file.
   BIT RATE ~ 128kbps ~c:128kbps;160kbps;192kbps;224kbps~46~ The bit rate of the copy. The list goes on; the manual pictures these four.
   EXECUTE ~~p:132~47~ Makes the copy. If the name exists already, the recorder asks you to rename or cancel.
`}${/MP3/.test(n) ? '' : `  NORMALIZE ~~y:Are you sure?>139~48~ Raises the level of the file so that its loudest peak is as loud as it can be.
`}${H2N_4.includes(n) ? '' : `  DIVIDE ~~x:pics.144~50~ Cuts the file in two at the place you choose. Press REC to divide.
`}  MARK LIST ~~x:pics.119~41~ The marks in this file. Choose one to start playback there. An E mark was set by the recorder when sound skipped.
${raw ? `  MS-RAW TO STEREO ~~~54~ Makes an ordinary stereo file with the side level you choose.
   MS SIDE MIC LEVEL ~ ±0 ~n:OFF;-24..6/1+~54~ The level of the side microphone in the new file.
   EXECUTE ~~p:159~55~ Makes the stereo file.
` : ''}${H2N_4.includes(n) ? `  STEREO ENCODE ~~~56~ Makes a stereo file from a 4-channel surround recording.
   MIXER ~ ENABLE ~c:DISABLE;ENABLE~56~ ENABLE uses the levels and pans of the surround mixer.
   STORE IN ~ FOLDER01 ~c:${H2N_DIR}~56~ The folder for the new file.
   EXECUTE ~~p:169~57~ Makes the stereo file.
` : ''}  DELETE ~~y:Are you sure?~52~ Deletes this file. It cannot be undone.
  DELETE ALL ~~y:Are you sure?~53~ Deletes every file in this folder. It cannot be undone.
`;
const H2N_TREE = `
FOLDER ~ FOLDER01 ~c:${H2N_DIR}~23~ The folder for new recordings and for playback. Stereo and 4-channel recordings have their own ten folders.
FILE ~~~42~ The files in the current folder. Choose one to see what you can do with it.
${H2N_FILE(H2N_RAW, 1)}${H2N_F.map(n => H2N_FILE(n)).join('')}${H2N_4.map(n => H2N_FILE(n)).join('')}INPUT ~~~66~ Settings for the microphones and the LINE IN jack.
 LO CUT ~ OFF ~c:OFF;ON~66~ Takes away wind noise, breath and other low sounds.
 COMP/LIMITER ~ OFF ~c:OFF;COMP1(GENERAL);COMP2(VOCAL);COMP3(DRUM);LIMIT1(GENERAL);LIMIT2(CONCERT);LIMIT3(STUDIO)~68~ A compressor makes soft sounds louder, a limiter holds back the loudest. It cannot be used together with AUTO GAIN.
 MONITOR ~ HOME AND REC ~c:HOME AND REC;ALWAYS ON;ALWAYS OFF~67~ When you hear the input in the headphones.
 AUTO GAIN ~ OFF ~c:OFF;CONCERT;SOLO;MEETING~70~ Sets the input level for you. The MIC GAIN dial then does nothing. It cannot be used with auto recording.
 PLUG-IN POWER ~ OFF ~c:OFF;ON~16~ Power for a microphone in the LINE IN jack that needs it. Leave it off for everything else.
 MS-RAW MONITOR ~ STEREO ~c:STEREO;RAW~71~ What you hear while you record in MS-RAW mode.
REC ~~~72~ Settings for recording.
 REC FORMAT ~ WAV44.1kHz/16bit ~c:WAV44.1kHz/16bit;WAV44.1kHz/24bit;WAV48kHz/16bit;WAV48kHz/24bit;WAV96kHz/16bit;WAV96kHz/24bit;MP3 48kbps;MP3 56kbps;MP3 64kbps;MP3 80kbps;MP3 96kbps;MP3 112kbps;MP3 128kbps;MP3 160kbps;MP3 192kbps;MP3 224kbps;MP3 256kbps;MP3 320kbps~72~ WAV sounds best, MP3 makes small files. 4-channel surround works only with the 44.1 and 48 kHz WAV formats.
 AUTO REC ~~~74~ Starts and stops recording by itself, by the input level. It needs an SD card.
  ON/OFF ~ OFF ~c:OFF;ON~26~ With ON, press REC to wait for a signal.
  REC START LEVEL ~ -24dB ~x:pics.230~74~ Recording starts above this level. Use the PLAY control to change it.
  REC STOP LEVEL ~ -24dB ~x:pics.230~75~ Recording stops below this level. The manual pictures only the start level screen, shown here.
  AUTO STOP ~ OFF ~c:OFF;0sec;1sec;2sec~75~ How long the level must stay below the stop level. The list goes on; the manual pictures these four.
 PRE REC ~ OFF ~c:OFF;ON~28~ Also keeps the seconds before you pressed REC.
 FILE NAME ~ DEFAULT ~c:DEFAULT;DATE~76~ DEFAULT gives names like ZOOM0001, DATE uses the date.
 PLAY KEY FUNCTION ~ MARK ONLY ~c:MARK ONLY;PAUSE AND MARK~77~ What PLAY does while you record: set a mark, or set a mark and pause.
TOOL ~~~62~ Tuner and metronome.
 TUNER ~~~62~ Tunes an instrument by the built-in microphones.
  CALIBRATION ~ 440Hz ~c:440Hz;441Hz;442Hz;443Hz~62~ The pitch of the A above middle C. The list goes on; the manual pictures these four.
  CHROMATIC ~~x:pics.191~63~ Shows the nearest note. Tune until the middle lamp is lit.
  GUITAR ~~x:pics.192~63~ Standard guitar tuning. Turn to choose the string. BASS and the open tunings work the same way.
  BASS ~~i:~63~ Standard bass tuning.
  OPEN A ~~i:~63~ Open A guitar tuning.
  OPEN D ~~i:~63~ Open D guitar tuning.
  OPEN E ~~i:~63~ Open E guitar tuning.
  OPEN G ~~i:~63~ Open G guitar tuning.
  DADGAD ~~i:~63~ DADGAD guitar tuning.
 METRONOME ~~~64~ A click to play along with, also as a count before recording.
  CLICK ~ OFF ~c:OFF;REC AND PLAY;REC ONLY;PLAY ONLY~64~ When the click sounds.
  PRE COUNT ~ OFF ~c:OFF;1;2;3~29~ How many clicks before recording starts. The list goes on; the manual pictures these four.
  TEMPO ~ 120.0 ~n:40..250/0.1~65~ Beats per minute.
  SOUND ~ BELL ~c:BELL;CLICK;STICK;COWBELL~65~ The sound of the click. The list goes on; the manual pictures these four.
  PATTERN ~ 4/4 ~c:4/4;5/4;6/4;7/4~65~ The beat. The list goes on; the manual pictures these four.
  LEVEL ~ 5 ~i:~65~ The loudness of the click. The manual shows 5 and does not give the range.
SYSTEM ~~~78~ Settings of the recorder itself.
 DATE/TIME ~~x:pics.037~17~ Set the date and time and choose OK.
 BACK LIGHT ~ 15sec ~c:OFF;ON;15sec;30sec~78~ How long the light of the display stays on.
 DISPLAY CONTRAST ~ 5 ~n:1..8/1~79~ How dark the display is.
 BATTERY TYPE ~ ALKALINE ~c:ALKALINE;Ni-MH~18~ Choose the type you put in, so that the battery symbol is right.
 SOFTWARE VERSION ~~x:pics.253~80~ The versions of the software.
 FACTORY RESET ~~y:Are you sure?~81~ Puts every setting back to its start value.
SD CARD ~~~82~ Free space and formatting.
 REMAIN ~~x:pics.261~82~ How much space is left on the card.
 FORMAT ~~y:Are you sure?~83~ Prepares a new card. Everything on it is deleted.
USB ~~~58~ Choose before or after you connect the USB cable.
 SD CARD READER ~~x:pics.177~58~ A computer sees the card in the recorder. Press MENU to disconnect.
 AUDIO I/F ~~~60~ Use the recorder as a microphone for a computer.
  SAMPLING FREQUENCY ~ 44.1kHz ~c:44.1kHz;48kHz~60~ The same as in the software on the computer.
  CONNECT ~~~61~ Connects. During use this menu opens with MENU.
   MONITOR ~~i:~61~ The input in the headphones.
   INPUT ~~i:~61~ The settings of the input menu.
   AUTO GAIN ~~i:~61~ Automatic input level.
   DISCONNECT ~~y:Are you sure?~61~ Ends the connection.
PLAYBACK ~~~31~ Opens with MENU while a file plays.
 FILE LIST ~~~32~ Choose another file in this folder.
${[H2N_RAW, ...H2N_F, ...H2N_4].map(n => `  ${n} ~~p:~32~ Plays this file.\n`).join('')} EDIT ~~p:~42~ Opens the menu of this file, the same as under FILE.
 AB REPEAT ~~p:~34~ Repeats a part of the file. Press REC at the start and again at the end of the part.
 STOP REPEAT ~~p:~35~ Ends the repeat. Press REC.
 SPEED ~ 100% ~n:50..150/1;=#%~33~ Plays slower or faster at the same pitch, from 50% to 150%.
 KEY CONTROL ~ ±0 ~n:-6..6/1+~38~ Plays higher or lower at the same speed, in half tones. It does not work with 96 kHz files.
 PLAY MODE ~ PLAY ALL ~c:PLAY ALL;PLAY ONE;REPEAT ONE;REPEAT ALL~36~ What plays after this file.
 MS SIDE MIC LEVEL ~ ±0 ~n:OFF;${H2N_DB}~39~ Changes the stereo width of an MS-RAW file during playback.
 SURROUND MIXER ~~p:~40~ Level and pan of the MS and XY microphones of a 4-channel file.
`;
(() => {
  const own = (S, n) => S.mode == '4ch' ? H2N_4.includes(n) : S.raw && S.mode != 'xy' ? [H2N_RAW, ...H2N_F.slice(1)].includes(n) : H2N_F.includes(n);
  const cur = S => S.mode == '4ch' ? H2N_4[S.fi % 2] : S.raw && S.mode != 'xy' && S.fi == 0 ? H2N_RAW : H2N_F[S.fi];
  const MODE = { ms: ['025', 'MS stereo', 'The MS microphone on the back of the recorder. Turn the PLAY control up or down to set the stereo width.', 20], xy: ['075', 'XY stereo', 'The XY microphone on the display side, at a 90 degree angle.', 20], '2ch': ['008', '2-channel surround', 'All microphones together in one stereo file.', 21], '4ch': ['000', '4-channel surround', 'MS and XY are recorded in two separate stereo files. This needs an SD card and a 44.1 or 48 kHz WAV format.', 21] };
  const SL = [['OFF', '047', 'Only the middle microphone: mono.'], ['-9', '048', 'A narrow stereo image.'], ['±0', '049', 'A stereo image of 120 degrees.'], ['+6', '046', 'The widest stereo image, 150 degrees.']];
  const home = (S, get) => { const X = { ms: 81, '2ch': 86, '4ch': 77 }[S.mode]; const [pic] = MODE[S.mode], o = [], v = { t: 'pic', pic, over: o };
    if (S.st == 'rec') { o.push(['r', 29, 14, 99, 9, 0]); o.push(['t', cur(S).replace('MP3', 'WAV'), 29, 15]); if (S.mode == '4ch') return { t: 'pic', pic: '000' }; return { ...v, pic: '057' }; }
    if (S.st == 'play' || S.st == 'pause') { const n = cur(S), f = n == H2N_RAW ? '019' : S.mode == '4ch' ? '106' : '080'; if (f == '080' && S.fi) o.push(['r', 29, 14, 99, 9, 0], ['t', n, 29, 15]); if (S.mode == '4ch' && S.fi) o.push(['r', 29, 14, 99, 9, 0], ['t', n, 29, 15]); if (S.ab) o.push(['cut', '091', 0, 14, 28, 9]); tags(o, S, get, f); return { t: 'pic', pic: f, over: o }; }
    if (S.wait) return { t: 'pic', pic: '064', over: [] };
    if (S.mode == '2ch') o.push(['r', 0, 13, 22, 10, 0]);
    if (!S.ag && S.mode == '2ch') o.push(['r', 88, 0, 22, 13, 1]); if (S.ag && S.mode != '2ch') o.push(['cut', '008', 88, 1, 20, 11]); if (S.arec) o.push(['cut', '063', 88, 1, 20, 11]);
    if (S.lc) o.push(['cut', '008', 34, 56, 13, 7]); else if (S.mode == '2ch') o.push(['r', 34, 56, 13, 7, 1]); if (S.cl) o.push(['cut', '008', 47, 56, 20, 7]); else if (S.mode == '2ch') o.push(['r', 47, 56, 21, 7, 1]);
    if (S.mode != 'xy') S.raw ? o.push(['r', X, 14, 34, 9, 0]) : o.push(['cut', SL[S.sl][1], 86, 23, 34, 9, X, 14]);
    if (S.fmt != 'WAV44.1kHz/16bit') { o.push(['r', 2, 57, 28, 5, 0]); const m = S.fmt.match(/^WAV([\d.]+)kHz\/(\d+)/); o.push(['s', m ? m[1] + '/' + m[2] : S.fmt.replace('kbps', ''), 3, 57]); } return v; };
  const tags = (o, S, get, f) => { const sp = get('PLAYBACK/SPEED'), k = get('PLAYBACK/KEY CONTROL'); if (S.ab) o.push(['cut', '088', 106, 55, 22, 9]); else if (f == '019') o.push(['r', 106, 55, 22, 9, 1]); };
  const vmenu = (v, f, get) => { const e = f.e, p = e.path, pb = p.startsWith('PLAYBACK'), S = SIM.S;
    if (v.t == 'yes') { v.btns = v.btns && ['YES', 'NO']; v.foot = 'CANCEL'; if (/DELETE$/.test(p)) v.title = ('DELETE:' + p.split('/').slice(1, -1).join('/')).slice(0, 18); if (/DELETE ALL$/.test(p)) v.title = 'DELETE ALL ' + get('FOLDER'); }
    if (v.t == 'num') { v.foot = 'CANCEL'; if (/SIDE MIC/.test(p)) v.lev = 1; if (/TEMPO|CONTRAST/.test(p)) v.sp = 1; if (pb) { v.name = e.n; v.title = cur(S); v.tag = S.ab ? 'ab' : 'play'; } }
    if (v.t == 'list') { if (v.choice) v.foot = 'CANCEL'; else { const c = e.ch.filter(q => !REC.hide(q, get))[f.sel]; v.foot = c && c.d ? get(c.path) : ''; if (p == 'FILE' || p == 'PLAYBACK/FILE LIST') { v.foot = ''; v.over = [['cut', '112', 58, 55, 70, 9], ['r', 113, 56, 14, 7, 1], ['t', get('FOLDER').slice(-2), 113, 56, 0]]; } if (p == 'PLAYBACK') { v.foot = ''; const n = cur(S); v.over = [['cut', n == H2N_RAW ? '019' : S.mode == '4ch' ? '106' : '080', 0, 55, 106, 9]]; if (S.ab) v.over.push(['cut', '088', 106, 55, 22, 9]); } } if (pb && p != 'PLAYBACK/PLAY MODE') { v.title = cur(S); v.tag = S.ab ? 'ab' : 'play'; } }
    return v; };
  const mode = m => a => { const S = a.S; a.home(); S.st = 'stop'; S.wait = 0; S.fi = 0; S.mode = m; a.say(...MODE[m].slice(1)); };
  window.REC = { name: 'H2n', doc: H2N_DOC, url: H2N_URL, w: 128, h: 87, px: 6, max: 470, rows: 4, tree: H2N_TREE, draw: H2NLCD.draw, tap: { y: 21.8, h: 12.2, foot: 75 }, menuPage: 9, offPage: 19, state: { mode: 'ms', sl: 2, fi: 0, fmt: 'WAV44.1kHz/16bit' },
    hello: ['Press MENU, or turn the mode dial', 'This is a working copy of the display. It has no sound: levels, counter and names are those in the manual’s pictures.', 9], menuSay: 'Move the PLAY control up or down to choose a menu, and press it.', off: ['Off', 'Slide the switch down again to switch on.', 19],
    titles: { FOLDER: 'FOLDER SELECT', FILE: 'FILE MENU', INPUT: 'INPUT SETTING', REC: 'REC SETTING', 'INPUT/MONITOR': 'INPUT MONITOR', 'REC/AUTO REC/ON/OFF': 'AUTO REC ON/OFF', 'REC/AUTO REC/AUTO STOP': 'AUTO REC STOP', 'TOOL/TUNER/CALIBRATION': 'TUNER CALIBRATION', ...Object.fromEntries(['CLICK', 'TEMPO', 'SOUND', 'PATTERN'].map(k => ['TOOL/METRONOME/' + k, 'METRONOME ' + k])), 'TOOL/METRONOME/PRE COUNT': 'METRONOME PRECOUNT', 'SYSTEM/BACK LIGHT': 'DISPLAY BACK LIGHT', 'SD CARD/FORMAT': 'CARD FORMAT', 'USB/AUDIO I/F': 'USB AUDIO I/F', 'USB/AUDIO I/F/CONNECT': 'USB AUDIO MENU', 'USB/AUDIO I/F/CONNECT/DISCONNECT': 'USB DISCONNECT' },
    vm: (v, f, get) => vmenu(v, f, get), hide: (e, get) => { const S = window.SIM?.S || REC.state; if (e.path == 'PLAYBACK') return 1; if (/^FILE\/|FILE LIST\//.test(e.path)) { const m = [...H2N_F, H2N_RAW, ...H2N_4].find(n => e.path.endsWith('/' + n)); return m ? !own(S, m) : 0; } if (e.path == 'PLAYBACK/AB REPEAT') return !!S.ab; if (e.path == 'PLAYBACK/STOP REPEAT') return !S.ab; if (e.path == 'PLAYBACK/MS SIDE MIC LEVEL') return cur(S) != H2N_RAW; if (e.path == 'PLAYBACK/SURROUND MIXER') return S.mode != '4ch'; return 0; },
    pick(e, a) { const S = a.S, done = (p, ...t) => { S.pop = p; a.say(...t); return 1; }; if (e.k != 'p') return 0;
      if (e.a == '132') return done('132', 'Now processing', 'The recorder makes the MP3 copy.', 47); if (e.a == '159' || e.a == '169') return done(e.a, 'Now processing', 'The recorder makes the new stereo file.', e.p[0]);
      if (/FILE LIST\//.test(e.path)) { S.fi = Math.max(0, H2N_F.indexOf(e.n), H2N_4.indexOf(e.n)); a.home(); a.say('Playback', e.n + ' plays.', 32); return 1; }
      if (e.path == 'PLAYBACK/EDIT') { a.go('FILE/' + cur(S)); return 1; } if (e.path == 'PLAYBACK/AB REPEAT') return done('087', 'AB REPEAT', 'Press REC where the repeat starts.', 34); if (e.path == 'PLAYBACK/STOP REPEAT') return done('089', 'Stop the repeat', 'Press REC to end the repeat.', 35);
      if (e.path == 'PLAYBACK/SURROUND MIXER') return done('108', 'SURROUND MIXER', 'Up and down change the value, a press goes to the next one: level and pan of MS and XY. REC switches the mixer off and on.', 40); return 0; },
    exec(e, a, f) { const r = e.a.split('>')[1], S = a.S; if (/DELETE|FORMAT/.test(e.n)) { a.W.back(); a.say(e.n, 'Done. In this copy nothing is really deleted.', e.p[0]); return 0; } if (e.n == 'FACTORY RESET') { S.v = {}; S.lc = S.cl = S.ag = S.arec = 0; S.fmt = REC.state.fmt; a.W.back(); a.say('FACTORY RESET', 'All settings of this copy are back at their start values.', 81); return 0; } if (e.n == 'DISCONNECT') { a.home(); a.say('Disconnected', 'The USB connection has ended.', 61); return 0; } if (r) { a.W.back(); S.pop = r; a.say(e.n, 'The recorder works on the file.', e.p[0]); return 0; } },
    after(e, v, a) { const S = a.S; if (e.path == 'INPUT/LO CUT') S.lc = v == 'ON'; if (e.path == 'INPUT/COMP/LIMITER') { S.cl = v != 'OFF'; if (S.cl) { a.set('INPUT/AUTO GAIN', 'OFF'); S.ag = 0; } } if (e.path == 'INPUT/AUTO GAIN') { S.ag = v != 'OFF'; if (S.ag) { a.set('INPUT/COMP/LIMITER', 'OFF'); S.cl = 0; a.set('REC/AUTO REC/ON/OFF', 'OFF'); S.arec = 0; } } if (e.path == 'REC/AUTO REC/ON/OFF') { S.arec = v == 'ON'; if (S.arec) { a.set('INPUT/AUTO GAIN', 'OFF'); S.ag = 0; } } if (e.path == 'REC/REC FORMAT') S.fmt = v; },
    dim: (e, get) => e.path == 'PLAYBACK/KEY CONTROL' && /96kHz/.test(get('REC/REC FORMAT')) ? 0 : 0,
    home: [{ vm: home, t: 'Home screen', s: 'Press REC to record, PLAY to play, MENU for the settings.', p: 24 }],
    acts: {
      'go:FILE/SR00': (a, p) => { a.home(); a.S.mode = '4ch'; a.go(p); }, 'go:FILE/ZOOM0001MS': (a, p) => { a.home(); a.S.mode = 'ms'; a.S.raw = 1; a.go(p); }, 'go:FILE/': (a, p) => { a.home(); a.S.mode = 'ms'; a.S.raw = 0; a.go(p); },
      'go:PLAYBACK': (a, p) => { const S = a.S; a.home(); S.st = 'play'; S.fi = 0; S.mode = /SURROUND/.test(p) ? '4ch' : 'ms'; S.raw = /MS SIDE/.test(p) ? 1 : 0; S.ab = /STOP/.test(p) ? 1 : 0; a.go(p); },
      ms: mode('ms'), xy: mode('xy'), '2ch': mode('2ch'), '4ch': a => { if (!/WAV4/.test(a.S.fmt)) return a.say('4-channel surround needs another format', 'Choose a WAV format with 44.1 or 48 kHz under REC, REC FORMAT first.', 22); mode('4ch')(a); },
      menu: a => { const S = a.S; if (S.st == 'rec') return a.say('Recording', 'Stop recording first: press REC.', 25); if (S.pop) { S.pop = null; if (a.W.on) return a.say('Back', 'One step back.', 9); return a.home(); } S.wait = 0; if (!a.W.on && S.st != 'stop') return a.go('PLAYBACK'); if (a.W.top() && a.W.top().e.path == 'PLAYBACK') return a.home(); return 0; },
      menuH: a => { a.S.st = 'stop'; a.S.wait = 0; a.home(); a.say('Home screen', 'Hold MENU to come back here from anywhere.', 9); },
      enc: a => { const S = a.S; if (S.pop && /087|089|090|108|109/.test(S.pop)) return a.say(S.pop > '100' ? 'SURROUND MIXER' : 'AB REPEAT', S.pop > '100' ? 'A press goes on to the next value: MS level, XY level, MS pan and XY pan.' : 'Use the REC button here.', S.pop > '100' ? 40 : 34); if (S.pop || a.W.on) return 0; if (S.st == 'rec') { const p = a.get('REC/PLAY KEY FUNCTION') == 'PAUSE AND MARK'; return a.say(p ? 'Pause and mark' : 'Mark', p ? 'Sets a mark and pauses. Press again to go on.' : 'Sets a mark in the recording. A file can have 99 marks.', 25); } if (S.wait) return; S.st = S.st == 'play' ? 'pause' : 'play'; a.say(S.st == 'play' ? 'Playback' : 'Pause', S.st == 'play' ? 'Move PLAY up or down for the next or previous mark or file, and hold it to search. MENU opens the playback menu.' : 'Press PLAY again to go on.', 31); },
      ...Object.fromEntries([['enc+', 1], ['enc-', -1]].map(([k, d]) => [k, a => { const S = a.S; if (S.pop && /04[6789]/.test(S.pop)) S.pop = null; if (S.pop && /10[89]/.test(S.pop)) return a.say('SURROUND MIXER', 'Level: MUTE or -48 to +12 dB. Pan: L100 to R100.', 40); if (S.pop || a.W.on) return 0; if (S.st == 'rec' || S.wait) return; if (S.st != 'stop') { const n = S.mode == '4ch' ? 2 : 4; S.fi = (S.fi + d + n) % n; return a.say(d > 0 ? 'Next' : 'Previous', cur(S) + '. With marks in the file, this goes to the next or previous mark first.', 31); } if (S.mode == 'xy') return a.say('XY stereo', 'The width of the XY microphone is fixed at 90 degrees.', 20); if (S.raw) { S.raw = 0; S.sl = 0; } else S.sl = Math.max(0, Math.min(3, S.sl - d)); S.pop = SL[S.sl][1]; a.say('Side level ' + SL[S.sl][0], SL[S.sl][2] + ' On the recorder it goes from -24 to +6 dB, and OFF. This copy has the four settings that the manual pictures.', 22); }])),
      raw: a => { const S = a.S; if (a.W.on || S.st != 'stop' || S.mode == 'xy') return a.say('MS-RAW', 'This works on the home screen in MS, 2ch and 4ch mode.', 23); if (!/WAV/.test(S.fmt)) return a.say('MS-RAW needs WAV', 'Choose a WAV format first.', 23); S.raw = 1; S.pop = '052'; a.say('MS-RAW', 'Middle and side are recorded separately, so that you can choose the width later.', 23); },
      rec: a => { const S = a.S; if (S.pop == '087') { S.pop = '090'; return a.say('Point A is set', 'Press REC where the repeat ends.', 35); } if (S.pop == '090') { S.ab = 1; S.st = 'play'; a.home(); return a.say('The part repeats', 'To stop, choose STOP REPEAT in the playback menu.', 35); } if (S.pop == '089') { S.ab = 0; S.st = 'play'; a.home(); return a.say('The repeat has ended', 'Playback goes on.', 35); } if (/10[89]/.test(S.pop)) { S.pop = S.pop == '108' ? '109' : '108'; return a.say(S.pop == '108' ? 'Mixer on' : 'Mixer off', 'REC switches the surround mixer on and off.', 41); }
        const t = a.W.top(); if (t && /DIVIDE$/.test(t.e.path)) { a.W.back(); return a.say('DIVIDE', 'The recorder asks if you are sure, and cuts the file in two.', 51); } if (a.W.on) return a.say('REC', 'Leave the menu first: hold MENU.', 9); if (S.st == 'play' || S.st == 'pause') return a.say('REC', 'Go to the home screen first: hold MENU.', 31); S.pop = null;
        if (S.st == 'rec') { S.st = 'stop'; a.home(); return a.say('Stopped', 'The recording is saved in ' + a.get('FOLDER') + '.', 25); } if (S.arec && !S.wait) { S.wait = 1; return a.say('Waiting for a signal', 'Recording starts when the sound is louder than the start level. Press REC again to stop waiting.', 27); } if (S.wait) { S.wait = 0; return a.say('Stopped waiting', 'Automatic recording is still on.', 27); } S.st = 'rec'; a.say('Recording', 'The light above the display is red. PLAY sets a mark. Press REC again to stop.', 25); },
      gain: a => a.say('MIC GAIN', a.S.ag ? 'AUTO GAIN is on, so the dial does nothing.' : 'Turn it so that the loudest sounds stay near -12 dB.', a.S.ag ? 70 : 24), vol: a => a.say('VOLUME', 'The loudness of the headphones and the speaker.', 31),
      hold: a => { const S = a.S; S.hold ^= 1; S.pop = S.hold ? '029' : null; a.say(S.hold ? 'HOLD' : 'HOLD is off', S.hold ? 'The buttons do nothing. This keeps a recording safe. Slide the switch back to use them again.' : 'The buttons work again.', 19); }
    },
    led: S => ({ pw: S.on ? 'g' : '', rec: S.on && S.st == 'rec' ? 'r' : '', play: S.on && S.st == 'play' ? 'g' : '', hold: S.hold ? 1 : '', ms: S.on && S.mode != 'xy' ? 1 : '', xy: S.on && S.mode != 'ms' ? 1 : '', m: S.mode, on: S.on }),
    keys: [['PLAY control and MENU', [['enc-', '&#9650; PLAY up'], ['enc', 'Press PLAY'], ['enc+', 'PLAY down &#9660;'], ['menu', 'MENU / HOME', 'menuH'], ['rec', '&#9210; REC', '', 'rec']]], ['Mode dial', [['ms', 'MS'], ['xy', 'XY'], ['2ch', '2ch'], ['4ch', '4ch'], ['raw', 'Hold PLAY down (RAW)']]], ['More', [['gain', 'MIC GAIN'], ['vol', 'VOLUME'], ['hold', 'HOLD', '', 'hold'], ['power', 'POWER']]]],
    hint: 'Hold MENU for the home screen.' };
  for (const k of Object.keys(REC.acts)) if (k != 'hold') { const f = REC.acts[k]; REC.acts[k] = (a, t) => { if (a.S.hold) { a.S.pop = '029'; return a.say('HOLD is on', 'Slide the HOLD switch back first.', 19); } return f(a, t); }; }
})();
