/* SET UP menu of the JVC SR-DVM700 and SR-DVM600, from JVC's instructions LPT1135-001A (88 pages) and LPT1138-001A (72 pages). PDF page = printed page in both.
   Pages are those of the SR-DVM700; PG6 gives the page in the manual of the SR-DVM600. * factory setting. v value that the manual shows as an example. m only on that model. */
const IDS=['700','600'],FILE={700:'LPT1135-001A.pdf',600:'LPT1138-001A.pdf'},PGS={700:88,600:72},urlOf=m=>'https://manuals.jvckenwood.com/download/files/'+FILE[m];
const PG6={lib:43,45:44,46:45,47:46,48:47,49:48,50:49,51:50,52:51,53:52,54:0,55:53,56:54,57:55,58:56,59:57,60:58,61:59,62:60,quick:59,63:61,64:62,65:63,66:64,67:64,68:65,69:66,70:67,71:68,72:69,73:0,85:70,86:71},P7={lib:44,quick:62};
const pageOf=(p,m)=>m=='600'?(PG6[p]??p):(P7[p]??p),pagesOf=(l,m)=>[...new Set([l].flat().map(p=>pageOf(p,m)).filter(Boolean))].sort((a,b)=>a-b);
const I=(n,p,what,o,x={})=>({n,p:[p].flat(),what,o,...x});
const MENU=[
{n:'DVD VIDEO SET UP',p:60,what:'Languages, sound outputs and playback of DVD video discs.',s:[
 {n:'LANGUAGE SET',p:20,items:[
  I('MENU LANGUAGE',[20,72],'Language of the menu on a DVD video disc.','',{v:'ENGLISH',x:'If the disc does not have this language, you get the language that the disc uses by itself.'}),
  I('AUDIO LANGUAGE',[20,72],'Language that you hear from a DVD video disc.','',{v:'ENGLISH'}),
  I('SUBTITLE',[20,72],'Language of the subtitles of a DVD video disc.','',{v:'ENGLISH'})]},
 {n:'AUDIO OUTPUT',p:60,items:[
  I('DIGITAL AUDIO OUT',60,'What goes out of the two digital sound outputs. Match it to the amplifier.','DOLBY DIGITAL/PCM|*STREAM/PCM|PCM ONLY',{x:'STREAM/PCM is for an amplifier that also decodes DTS or MPEG multichannel. PCM ONLY is for equipment with a linear PCM input. It also works for the hard disk.'}),
  I('ANALOG AUDIO OUT',60,'What goes out of the analog sound outputs while a DVD video disc plays.','*STEREO|DOLBY SURROUND',{x:'STEREO is for normal stereo equipment. DOLBY SURROUND is for an amplifier with a surround decoder.'}),
  I('D. RANGE CONTROL',60,'Makes the difference between loud and soft Dolby Digital sound smaller when you play softly.','*NORMAL|WIDE RANGE|TV MODE',{x:'NORMAL switches it on, WIDE RANGE switches it off and TV MODE is for TV speakers.',w:'It does nothing while the simulated surround effect is on.'}),
  I('OUTPUT LEVEL',60,'Level of the analog sound output.','*STANDARD|LOW')]},
 {n:'DISC PLAY SET UP',p:61,items:[
  I('RESUME',[61,24],'Lets a disc go on where you stopped it.','OFF|*ON|DISC RESUME',{x:'ON remembers the place of the disc in the tray. DISC RESUME remembers the places of the last 30 discs, also after you take them out.',w:'DISC RESUME works for DVD video, VCD, SVCD and finalized DVD-R and DVD-RW discs in Video mode.'})]}]},
{n:'HDD/DVD SET UP',p:60,what:'Settings of the hard disk and DVD deck, and the jobs to finalize or format a disc.',s:[
 {n:'HDD SET UP',p:61,items:[
  I('LIVE MEMORY',[61,37],'Records the input all the time on the hard disk, for the length that you choose, so that you can still go back to something you missed.','*OFF|30 MIN|1 HR|3 HR',{x:'With RetroActive Recording you can keep a part of it afterwards.'})]},
 {n:'DVD SET UP',p:61,items:[
  I('SAVE AS LIBRARY',[61,'lib'],'Puts the information about your recordings in the library by itself.','OFF|*ON'),
  I('CONTINUOUS PLAY',61,'Plays the titles on a disc one after another.','OFF|*ON'),
  I('VIDEO MODE RECORDING ASPECT',61,'Picture shape when you copy titles to a disc in Video mode.','*PRIORITIZE 4:3|PRIORITIZE 16:9',{x:'A disc in Video mode gets one shape. Titles with the other shape are changed.'}),
  I('MP3&WMA / JPEG',61,'Which files play when a disc has both music and photos.','*MP3&WMA|JPEG'),
  I('DISC TYPE',64,'What a disc does when you load it after you finalized it here.','*MANUAL START|MENU STOP|AUTO REPEAT',{x:'MANUAL START waits for PLAY. MENU STOP starts by itself and stops at the disc menu. AUTO REPEAT starts by itself and keeps repeating.',w:'It is for DVD-R and DVD-RW discs in Video mode. Set it before you finalize.'})]},
 {n:'DISC SET UP',p:63,icons:1,items:[
  I('FINALIZE',64,'Makes a DVD-R or DVD-RW disc playable on other DVD players.','',{act:'fin',x:'For a disc in Video mode you first choose the background of the disc menu.',w:'After this you cannot record more on the disc. Marks are deleted, and titles in Video mode get a chapter about every 5 minutes.'}),
  I('CANC. FINALIZ.',65,'Undoes the finalizing of a DVD-RW disc, so that you can record and edit again.','',{act:'canc'}),
  I('FORMAT',63,'Prepares a disc for recording.','',{act:'fmt',x:'A DVD-RW disc gets VR mode, to edit again and again, or Video mode, for other players. A new DVD-R disc is in Video mode, and formatting it gives VR mode. That works only once.',w:'Formatting erases everything on the disc, also protected titles.'})]},
 {n:'COMMON SET UP',p:61,items:[
  I('DV AUTO CHAPTERING',61,'Makes chapter marks while you copy from tape or from a camcorder on DV.','OFF|*ON',{w:'This does not work when you record straight to a DVD in Video mode. Record to the hard disk first and then copy to the DVD.'}),
  I('DV 12-BIT AUDIO',61,'Which sound you hear from a recording on the hard disk in DV mode.','*SOUND1|SOUND2|MIX',{m:'700',x:'SOUND1 is the original sound, SOUND2 is the sound added later and MIX is both.'}),
  I('MOTION INDEX',61,'Shows a moving picture at the top left of the navigation and editing screens.','OFF|*ON')]}]},
{n:'FUNCTION SET UP',p:60,what:'Recording sound, jump time, texts, display and video connections.',s:[
 {n:'REC/PLAY SET UP',p:61,items:[
  I('XP MODE REC AUDIO',[61,14],'Sound format when you record in XP mode.','*DOLBY DIGITAL|LINEAR PCM',{x:'LINEAR PCM gives the best sound. LPCM then lights on the front display.'}),
  I('JUMP TIME',[61,24,32],'How far one jump goes with the jump search during playback.','*15 MIN|30 MIN|1 HR')]},
 {n:'DISPLAY SET',p:61,items:[
  I('SUPERIMPOSE',[61,53],'Shows texts about what the recorder does over the picture.','OFF|ON|*AUTO',{x:'AUTO shows them for about five seconds.',w:'Set it to OFF before you copy from this recorder to another one, or the texts are recorded too.'}),
  I('DIMMER (DURING POWER ON)',61,'Brightness of the front display while the recorder is on.','*BRIGHT|DIMMED'),
  I('DIMMER (DURING POWER OFF)',61,'Lights the front display while the recorder is off.','OFF|*ON'),
  I('QUICK STARTUP',['quick',13],'Lets the recorder react faster after you switch it on.','*OFF|ON',{w:'It then uses more power while it is off, and the fan can run.'}),
  I('ON SCREEN LANGUAGE',20,'Language of the texts on the monitor. There are 3 languages.','',{v:'ENGLISH'})]},
 {n:'VIDEO IN/OUT',p:62,items:[
  I('MONITOR TYPE',[21,62],'Shape of the connected monitor, for wide discs.','*4:3LB|4:3PS|16:9AUTO|16:9FIX',{x:'4:3LB shows the whole wide picture with black bars above and below. 4:3PS fills a 4:3 screen and cuts off the sides. The 16:9 settings are for a wide monitor.'}),
  I('FRONT AUX F-1',[62,52],'Which video connector on the front you use for input F-1.','*VIDEO|S-VIDEO'),
  I('REAR AUX L-1',[62,53],'Which video connector on the rear you use for input L-1.','*VIDEO|S-VIDEO')]}]},
{n:'INITIAL SET UP',p:60,what:'Background of the disc menu and the clock.',s:[
 {n:'MENU BACKGROUND',p:66,plain:1,items:[
  I('MENU BACKGROUND',[66,67],'Background of the menu on a finalized disc. You choose one of 18.','')]},
 {n:'CLOCK SET',p:19,items:[
  I('TIME',19,'Sets the time.','',{v:'--:--',x:'Hold ▲ or ▼ to go in steps of 30 minutes.'}),
  I('DATE',19,'Sets the date.','',{v:'1/1 (SUN)',x:'Hold ▲ or ▼ to go in steps of 15 days.'}),
  I('YEAR',19,'Sets the year.','',{v:'2006'}),
  I('D.S.T.',19,'Daylight saving time. ON moves the clock by itself.','ON|OFF',{x:'The clock starts when you close the menu with SET UP.'})]}]},
{n:'DV SET UP',p:62,dv:1,what:'Sound of the MiniDV deck. Press SET UP while the DV deck is chosen. The manual does not picture this screen.',s:[
 {n:'DV SET UP',p:62,plain:1,items:[
  I('DV AUDIO REC',[62,56],'Sound format for recording on a MiniDV tape.','*12BIT|16BIT',{x:'12BIT leaves room to add sound later. 16BIT sounds better, but then you cannot add sound.'}),
  I('AUDIO MODE',[62,56],'Which sound you hear from a tape with added sound.','*SOUND1|SOUND2|MIX',{x:'SOUND1 is the original sound, SOUND2 is the added sound and MIX is both.'})]}]}];
const optText=o=>o.split('|').map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', '),valOf=i=>i.o?i.o.split('|').find(x=>x[0]=='*')?.slice(1)||i.o.split('|')[0]:i.v||'';
const own=(l,m)=>l.filter(i=>!i.m||i.m==m);
const BGX={700:'You can choose a background with REGISTER. UPDATE reads your own pictures from a disc and DEFAULT brings back the original ones.',600:'A preview of about 2 seconds shows your choice.'};
const xOf=(i,m)=>i.n=='MENU BACKGROUND'?BGX[m]:i.x;
const menuTabs=m=>MENU.map(t=>({n:t.n,what:t.what,p:pagesOf(t.p,m),items:t.s.flatMap(s=>own(s.items,m).map(i=>({n:i.n,at:s.n==t.n||s.n==i.n?'':s.n,what:[i.what,xOf(i,m),i.v?`The manual shows ${i.v}.`:''].filter(Boolean).join(' '),p:pagesOf(i.p,m),warn:i.w,opts:i.o?optText(i.o):'',go:t.n+'>'+s.n+'>'+i.n})))}));
