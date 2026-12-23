/* Practice copy of the LSM Remote display. Every screen is redrawn from a picture in EVS's MulticamLSM operation manual, release 21.3;
   p = the page printed in that manual. 40 characters by 8 lines; a soft key box is two lines high.
   t = text lines [row, column, text, 1 = light on dark]; up = boxes of the secondary menu, lo = boxes of the operational menu:
   first the four upper halves (SHIFT + A to D), then the four lower halves (A to D). */
{
const TOP=['PGM1 CAM A       *PRV1* CAM B'],W=240,H=64;
const ex='In this example. ';
const nd='EVS does not show what the display does next.';
const info=n=>[[3,0,`P.1 B.1 Clips: ${n} Records: ${n}`],[4,0,'PL 11: <'],[5,0,'Msg:']];
const mix=['Mix','Wipe L>R','Wipe R>L','Wipe U>D','Wipe D>U','Cut'];
const list=[[1,0,'F1:action_1'],[1,17,'F6:action_6'],[2,0,'F2:action_2'],[2,17,'F7:action_7'],[3,0,'F3:action_3'],[3,17,'F8:action_8'],[4,0,'F4:action_4'],[5,0,'F5:action_5'],[5,17,'F0:Next page']];
const op=S=>['Trains',S.vm==2?'VarMax':'PgmSpd','Sort->TC','PostRoll',S.scr=='pgm'?'':mix[S.mix],'Sw to IN','Search','Pref'];
const opOn=S=>[S.scr=='prv'&&'u4',S.vm&&'u1',S.post&&'u3',S.sw&&'u5',S.pref&&'u7'];
const ask=(a,b,c='')=>[[0,a[1]||0,a[0]],...(b?[[1,b[1]||0,b[0]]]:[]),[3,1,'[Menu]: Cancel'],[4,1,'[Enter]: '+(c||'Confirm')]];
const ed=[[0,0,'PL11 LSM01 MICHEL  LOC TDUR=00:00:58:22'],[1,0,'152A/03 Clip 0112   00:01:20 Unk W00:10'],[2,0,'111A/04 Clip Foot   00:10:25 Unk W00:10'],[3,0,'112B    Clipname456 00:04:29 Unk W00:10'],[4,0,'112B/02 Clip 0113   00:01:10 Unk W00:10'],[5,0,'552C/08 noname0123  00:02:50 Unk W00:10']];
const spl=S=>({t:[[0,0,'PGM1 CAM A       *PGM2* CAM B'],...info('LOCAL')],up:['Trains',...op({...S,scr:'pgm'}).slice(1)],on:opOn(S)});
const sc={
 main:{n:'Main menu',p:12,d:S=>({t:[[0,3,'4Rec 4Play'],[0,14,'   Server   ',1],[0,27,'Ver:20.07.xx'],[1,0,'F1: 1 Remote'],[1,20,'F6: Exit'],[2,0,'F2: 2 Remotes'],[2,20,'F7: Clear clips & PL'],[3,0,'F3: 3 Remotes'],[3,20,'F8: Stop Record'],[4,0,'F4: 4 Remotes'],[4,20,'F9: Fill Playlist'],[5,0,'F5: Char. On/Off'],[5,20,'F0: Technical setup']],lo:['Split','','','Setup','1PGM+PRV','2 PGM','','Aud.Met.'],on:[S.aud&&'l7']})},
 prv:{n:'PGM+PRV mode, recordings loaded',p:24,d:S=>({t:[[0,0,`PGM1 CAM ${'ABCD'[S.cam]}       *PRV1* CAM B`],...info('LOCAL')],up:op(S),lo:['Rst Cam','Local','Sync Prv','2nd CTRL','Cam A','Cam B','Cam C','Cam D'],on:[...opOn(S),'l1','l'+(4+S.cam)]})},
 pgm:{n:'Multi PGM mode, with three programs',p:30,d:S=>({t:[[0,0,'PGM1 CAM A  *PGM2* CAM B  PGM3 CAM C'],...info('LOCAL')],up:['Trains',...op(S).slice(1)],lo:['Rst Cam','Local','Sync To','2nd CTRL','PGM 1','PGM 2','PGM 3','TOGGLE'],on:[...opOn(S),'l1',...S.pg.map(i=>'l'+(4+i)),S.tog&&'l7']})},
 pgmcam:{n:'Choose a camera for a program (keys only)',p:32,part:1,d:S=>({t:[],lo:['Rst Cam','Local','','','CAM A','CAM B','CAM C','CAM D'],on:[]})},
 mark:{n:'After marking IN or OUT on a recording',p:186,d:S=>({t:[[0,0,'PGM1 Cam A       *PRV1* Cam B'],...info('Local')],up:['Push','PgmSpd','Sw To In','Pref','>Archive','***','Name','Cam'],lo:['***','Local','Sync Prv','2nd CTRL','Cam A','Cam B','Cam C','Cam D'],on:[]})},
 clip:{n:'A clip is loaded',p:46,d:S=>({t:[[0,0,'PGM1 112A *PRV1* 112B'],[3,1,'P.1 B.1 Clips: Local  Records: Local'],[4,0,'PL 11: <               >'],[5,0,'Msg:']],up:['Push','Aux Clip','Sort->TC','PostRoll','>Archive','***','Name',S.clipm?'Clip':'Cam'],lo:['Rst Cam','Local','Sync Prv','2nd CTRL','Cam A','Cam B','Cam C','Cam D'],on:['u7',S.post&&'u3','l4']})},
 clip2:{n:'Clip menu, no keyword file chosen',p:47,d:S=>({t:[[0,0,'1'],[0,1,'keyword8901',1],[0,13,'2'],[0,14,'keyword8901',1],[0,26,'3'],[0,27,'keyword8901',1],[2,14,'111A']],lo:['Push','Aux Clip','Sort->TC','PostRoll','>Archive','***','Search',S.clipm?'Clip':'Cam'],on:['l7',S.post&&'l3',S.arch&&'l4']})},
 kw:{n:'Clip menu with a keyword file',p:47,d:S=>({t:[[0,0,'1'],[0,1,'keyword8901',1],[0,13,'2'],[0,14,'keyword8901',1],[0,26,'3'],[0,27,'keyword8901',1],...list,[4,17,'F9:'],[2,34,'111A'],[4,34,'p.01']],lo:['Push','Aux Clip','Sort->TC','PostRoll','>Archive','***','Name',S.clipm?'Clip':'Cam'],on:['l7',S.post&&'l3',S.arch&&'l4']})},
 num:{n:'Keywords by number',p:186,d:S=>({t:[[0,0,'1'],[0,1,'player_B101',1],[0,13,'2'],[0,14,'action_89012',1],[0,27,'3'],[0,28,'keyword8901',1],[2,0,'action_889012',1],[2,16,'111A'],[4,0,'Enter keyword # 8 with F_ keys + ENTER']],lo:['Push','Aux Clip','Sort->TC','PostRoll','>Archive','***','Name',S.clipm?'Clip':'Cam'],on:['l7']})},
 search:{n:'Search by keyword, stars or date',p:88,d:S=>({t:[[0,0,'1'],[0,1,'keyword89012',1],[0,13,'2'],[0,14,'keyword89012',1],[0,26,'3'],[0,27,'keyword89012',1],...list,[4,17,'F9:Prev.page'],[4,34,'p.01']],lo:['Reset',S.arch2?'>Archive':'Archive','FromDate','ToDate','Return','***','Srch Loc','Srch Net'],on:['l7']})},
 sort:{n:'Search by timecode',p:86,d:S=>({t:[[0,7,'Sort TC '+tc(S)],[2,9,'[Menu] : Cancel'],[3,9,'[Enter] : Search']],lo:['Reset','Set TC','FromDate','To Date','Return',['Clip','Rec','Clip+Rec'][S.what],['LTC','USER','LTC+USER'][S.tct],S.loc?'Srch Loc':'Srch Net'],on:[]})},
 goto:{n:'Go to a timecode',p:19,d:S=>({t:[[0,10,'Go to TC '+tc(S)],[2,11,'[Menu] : Cancel'],[3,11,'[Enter] : Go to TC']],lo:['Reset','','FromDate','To Date','Return','',['LTC','USER','LTC/USER'][S.tct],''],on:[]})},
 copy:{n:'Copy or move a clip',p:81,d:S=>({t:[[0,1,'Copy Clip  113 to Clip 141'],[1,3,'Cam A B'],[3,1,'[Menu]: Cancel'],[4,1,'[Enter]: Confirm']],lo:['','','','','COPY','MOVE',S.long?'LONG':'SHORT',S.camc?'CAM':'CLIP'],on:[S.move?'l5':'l4','l6','l7']})},
 cancel:{n:'Stop a copy over the network',p:[83,84],d:()=>({t:[[0,0,'Cancel network copy ?'],[2,0,'[MENU]: Do not cancel copy'],[3,0,'[ENTER]: Cancel copy']],on:[]})},
 delall:{n:'Delete all unprotected clips',p:70,d:S=>({t:[[1,0,'Delete unprotected clips and playlists?'],[3,14,'[Menu] : Cancel'],[4,14,'[Enter] : Delete']],lo:['','','','','All','Clips','',''],on:[S.del!=null&&'l'+(4+S.del)]})},
 delbank:{n:'Delete the clips of a bank',p:69,d:S=>({t:[[0,12,'Caution:'],[2,1,'This will delete all unprotected clips'],[3,9,'stored on bank '+(S.bank||'X')],[5,2,'[Menu] : Cancel'],[5,20,'[Enter] : Confirm']],on:[]})},
 delpl:{n:'Delete the playlists of a bank',p:112,d:()=>({t:[[0,12,'Caution:'],[2,5,'This will delete all playlists/'],[3,5,'timelines stored on bank X'],[5,2,'[Menu] : Cancel'],[5,20,'[Enter] : Confirm']],on:[]})},
 pledit:{n:'Playlist Edit mode',p:194,d:S=>({t:ed,lo:['','','EFFECT','EDIT ALL','INSERT','SPEED','FX Dur','DELETE'],on:[S.pe!=null&&'l'+S.pe,S.all&&'l3']})},
 pledit2:{n:'Playlist Edit, second menu (keys only)',p:101,part:1,d:S=>({t:[],lo:['Clr Unav','','OtherAng','Add cut','Replace','MakeLoc','Redo','Undo'],on:[]})},
 vbase:{n:'Split audio, V Base (keys only)',p:136,part:1,d:S=>({t:[],lo:['V Base','A Base','Swap','Edit All','A Advance','A Delay','A Fx Dur','A Split'],on:['l0',S.pe!=null&&'l'+S.pe]})},
 repl:{n:'Replace a part of a playlist (keys only)',p:149,part:1,d:S=>({t:[],lo:['','','Cam A','+2fields','Replace','Int.Loop','Ext.Loop',''],on:[]})},
 plplay:{n:'Playlist Playout mode',p:104,d:S=>({t:[[0,0,'PL11 LSM 04 Albert LOC LEFT=00:00:02:22'],[2,0,'111A    Clipname012 00:00:29 Unk W00:10'],[3,0,'112B/03 Clipname456 00:53:29 Unk M00:10'],[4,0,'112B    Clipname891 00:53:29 Unk M00:10']],lo:['','','','2nd CTRL','Film FX','Next','Skip','Edit'],on:[S.film&&'l4']})},
 newpl:{n:'Choose an empty playlist',p:114,d:()=>({t:ask(['Select New Playlist 13 ?']),lo:['','','','','COPY','','','NEW PLST'],on:['l7']})},
 copypl:{n:'Copy a playlist',p:114,d:()=>({t:ask(['Copy Playlist 11/03'],['to Playlist 13 ?',1]),lo:['','','','','COPY','PLST+CLP','','NEW PLST'],on:[]})},
 copypl2:{n:'Copy a playlist with its clips',p:114,d:S=>({t:ask(['Copy Playlist and all net. clips'],['to Playlist 13 ?',1]),lo:['','','','','COPY','PLST+CLP',S.long?'LONG':'SHORT','NEW PLST'],on:['l5','l6']})},
 net:{n:'Network menu',p:189,d:S=>({t:[[0,0,'Select a LSM on XNET'],[0,26,'Page 1/4'],[1,0,'F1 MICHEL'],[1,20,'F6 MACHINE6'],[2,0,'F2 PIERRE'],[2,20,'F7 MACHINE7'],[3,0,'F3 PAUL'],[3,20,'F8 MACHINE8'],[4,0,'F4 JACQUES'],[4,20,'F9 MACHINE9'],[5,0,'F5 ANDRE (LOCAL)'],[5,20,'F0 MACHINE0']],lo:['','','Previous','Next','Local','Clips','Records','Clip+Rec'],on:['l'+(4+S.nm)]})},
 netmain:{n:'Working with clips of another server',p:190,d:S=>({t:[[0,0,'PGM1 112B/04      *PRV1* CAM B'],[3,0,'P.1 B.1  Clips: ALBERT Records: MICHEL'],[4,0,'PL 11: <'],[5,0,'Msg:']],up:['','AUX Clip','','','MIX','Sw to IN','PGMSpd','PREF'],lo:['','LOCAL','SYNC PRV','','CAM A','CAM B','CAM C','CAM D'],on:[]})},
 vsplit:{n:'Split screen, left and right',p:199,d:S=>({...spl(S),lo:['V Split','Swap','Sync','',...(S.sh?['<-Lf->','<-Rg->','<-WP->']:['Left','Right','L & R']),'SHIFT'],on:[...opOn(S),'l0',...(S.sh?['l4']:['l4','l5'])]})},
 hsplit:{n:'Split screen, top and bottom',p:201,d:S=>({...spl(S),lo:['H Split','Swap','Sync','',...(S.sh?['<-Tp->','<-Bt->','<-WP->']:['Top','Bottom','T & B']),'SHIFT'],on:[...opOn(S),'l0',...(S.sh?[]:['l4','l5'])]})},
 msplit:{n:'Split screen, mixed',p:203,d:S=>({...spl(S),lo:['SplitMix','Swap','Sync','','Left','Right','L & R','050-050%'],on:[...opOn(S),'l0','l4','l5']})},
 locrec:{n:'All recorders of the server (keys only)',p:41,part:1,d:S=>({t:[],lo:S.rec2?['Rst Cam','Local','Sync Prv','2nd CTRL','Cam G','Cam H','','<<--']:['Rst Cam','Local','Sync Prv','2nd CTRL','Cam A','Cam B','Cam C','--->'],on:[]})},
 assoc:{n:'Camera Association',p:40,d:S=>({t:[[0,0,'Camera Association'],...[1,2,3,4,5,6,7,8,9,10].map(i=>[(i-1)%5+1,i>5?15:0,'F'+i%10+':'+(i<9?' Cam '+'ABCDEFGH'[i-1]:'')])],lo:['Reset','','','',...S.as.map(i=>'Cam '+'ABCDEFGH'[i])],on:[S.ask!=null&&'l'+(4+S.ask)]})},
 tlnew:{n:'New timeline (keys only)',p:159,part:1,d:()=>({t:[],lo:['','','','','Copy','','New TL','New PLST'],on:[]})},
 tlcopy:{n:'Playlist to timeline (keys only)',p:159,part:1,d:()=>({t:[],lo:['','','','','Copy','CopyToTL','New TL','New PLST'],on:[]})},
 tl:{n:'Timeline Edit mode',p:157,d:S=>({t:[[0,0,'TL13 <NAME>    LEFT=00:00:37:09'],...['V ','A1','A2'].map((t,i)=>[i+2,0,t+(S.tr[i]?'*':' ')+' 126A '+(i?'02/07 00:07:13 11:15:10:08':'01/07 00:00:25 11:15:15:11')])],lo:['Speed','','Fx Dur','Effect','Video','Audio 1','Audio 2',S.tio?'Extend':''],on:S.tr.map((x,i)=>x&&'l'+(4+i))})},
 tl2:{n:'Timeline Edit, second menu (keys only)',p:154,part:1,d:()=>({t:[],lo:['Film FX','Delete','','','Match','Add Cut','Redo','Undo'],on:[]})},
 tlspeed:{n:'Speed and transitions in a timeline',p:[175,176,177],d:S=>({t:[[0,0,'TL13 LEFT=00:00:37:09'],...['V ','A1','A2'].map((t,i)=>[i+2,0,t+(S.tr[i]?'*':' ')+' 126A/16 100 Cut 00:00'])],lo:['Speed','','Fx Dur',S.tall?'Edit All':'Effect','Video','Audio 1','Audio 2',S.tall?'':'Overw.'],on:S.tr.map((x,i)=>x&&'l'+(4+i))})},
 tldel:{n:'Delete a part of a timeline',p:169,d:S=>({t:[[1,17,'Delete?'],[3,0,'[Menu]: Cancel'],[3,23,'[Enter]: Delete']],lo:['','','','','Overwr.','Insert','',''],on:['l'+(4+(S.ti||0))]})},
 tlext:{n:'Extend a timeline element',p:172,d:S=>({t:[[1,17,'Extend?'],[3,0,'[Menu]: Cancel'],[3,23,'[Enter] : Confirm']],lo:['','','','','From In','From Out','',''],on:[S.te!=null&&'l'+(4+S.te)]})},
 hyp:{n:'Hypermotion camera (keys only)',p:[207,208],part:1,d:S=>({t:[],lo:['Off','Ramp UP','SpeedBrk','LSM Mode','Block 1','Block 2','',''],on:['l'+(4+S.hb),S.hs&&'l2']})},
 hyp2:{n:'Hypermotion settings (keys only)',p:[208,209],part:1,d:()=>({t:[],lo:['# Blocks','Pre-Roll','PGMSpeed','2ndLever','2','00s10fr','50%','+- 1000'],on:[]})},
 lock:{n:'Lock this remote?',p:11,d:()=>({t:[[0,0,' '.repeat(40),1],[1,0,'Do you really want to lock this remote?'],[3,4,'[Menu] : Cancel'],[4,4,'[Enter]: Confirm'],[7,0,' '.repeat(40),1]],on:[]})},
 locked:{n:'The remote is locked',p:11,d:()=>({t:[[3,0,'Msg: Clear+Menu to unlock the remote']],on:[]})}
};
const tc=S=>{const d=(S.tc+'xxxxxxxx').slice(0,8);return d.replace(/(..)(?=.)/g,'$1:')};
const opm=S=>['prv','pgm','clip','mark','netmain'].includes(S.scr);
const go=(S,id,m)=>{S.scr=id;S.sec=0;S.sh=0;S.pe=null;S.te=null;S.ti=0;S.tc='';if(m!=null)S.msg=m};
const init=()=>({scr:'main',msg:'This is the main menu. Press A for PGM+PRV mode, or SHIFT and then a key for the upper function.',shift:0,clr:0,sec:0,cam:0,mix:0,sw:1,pref:1,post:0,vm:0,pg:[0],tog:1,tct:0,what:0,loc:0,nm:1,del:null,tc:'',home:'prv',as:[0,1,2,3],ask:null,tr:[1,1,1],hb:0});
const back=S=>go(S,S.home,'Back to '+(S.home=='prv'?'PGM+PRV':'Multi PGM')+' mode.');
/* soft key i = 0..3 (A to D), u = with SHIFT */
function soft(S,i,u){
 const d=sc[S.scr].d(S),sec=S.sec&&d.up,b=sec?d.up:d.lo;S.msg='';
 if(!b){S.msg='This screen has no soft key functions.';return}
 const L=b[u?i:i+4];if(!L){S.msg='This soft key has no function here.';return}
 const say=m=>{S.msg=m};
 switch(S.scr){
 case 'main':
  if(L=='1PGM+PRV'){S.home='prv';return go(S,'prv','PGM+PRV mode: one program output with a preview.')}
  if(L=='2 PGM'){S.home='pgm';return go(S,'pgm','Multi PGM mode. The manual draws it with three programs; what you get depends on your setup.')}
  if(L=='Aud.Met.'){S.aud=!S.aud;return say('Audio meters on the monitoring outputs: '+(S.aud?'on. Clip information is hidden meanwhile.':'off.'))}
  if(L=='Split'){S.home='pgm';return go(S,'vsplit','Split screen. It needs license 113.')}
  return say('Opens the Operational Setup menu. EVS lists its settings but does not show the screens, so they are not drawn here.');
 case 'delall':S.del=i;return say(i?'Only clips will be deleted. Playlists and the clips in them stay. Press ENTER.':'Clips and playlists will be deleted. Press ENTER.');
 case 'search':
  if(L=='Return')return back(S);if(L=='***')return say('Press B again and again to choose one, two or three stars.');
  if(/Archive/.test(L)){S.arch2=!S.arch2;return say('Changes which clips you find: all, not archived, waiting to be archived, or archived.')}
  if(L=='Reset')return say('Empties all search fields.');if(/Date/.test(L))return say('Type the date as dd/mm/yy with the F keys.');
  return say((L=='Srch Net'?'Searches the whole network. ':'Searches your own server. ')+'Results open in Browse mode: turn the jog dial to go through them.');
 case 'sort':case 'goto':
  if(L=='Return')return back(S);if(L=='Reset'){S.tc='';S.tct=S.what=S.loc=0;return say('Back to the default values.')}
  if(/Date/.test(L))return say('Type the date as dd/mm/yy with the F keys, then press ENTER.');
  if(L=='Set TC')return say('Set TC is for changing the timecode of a clip.');
  if(i==1){S.what=(S.what+1)%3;return say('Looks in '+['clips','recordings','clips and recordings'][S.what]+'.')}
  if(i==2){S.tct=(S.tct+1)%3;return say('Uses '+['the LTC timecode','the user timecode','both kinds of timecode'][S.tct]+'.')}
  S.loc=!S.loc;return say(S.loc?'Searches your own server.':'Searches the whole network.');
 case 'copy':if(i==0)S.move=0;if(i==1)S.move=1;if(i==2)S.long=!S.long;if(i==3)S.camc=!S.camc;
  return say(['Copy: you get a second clip.','Move: playlists follow the clip to its new place.',S.long?'Long: the whole clip, with the extra pictures around it.':'Short: only the part between IN and OUT, plus the standard extra pictures.',S.camc?'Only the camera angles you control.':'All camera angles of the clip.'][i]);
 case 'newpl':if(!i)return go(S,'copypl','Copies playlist 11 to the empty place. ENTER copies only the list, not the clips.');return say('Chooses a new, empty playlist. Press ENTER.');
 case 'copypl':if(i==1)return go(S,'copypl2','Copies the list and its clips.');return say(i?'Chooses a new, empty playlist instead.':'Copies only the list. Press ENTER.');
 case 'copypl2':if(i==2){S.long=!S.long;return say(S.long?'Long: the clips are copied whole.':'Short: only the used parts are copied.')}if(!i)return go(S,'copypl','Copies only the list.');return say(i==3?'Chooses a new, empty playlist instead.':'Copies the list and its clips. Press ENTER.');
 case 'net':if(u)return say(i==2?'Goes to the previous page of servers.':'Goes to the next page of servers.');S.nm=i;return say(['Local: work with your own server only.','Clips: use the clips of another server. RECORD keeps your own recordings.','Records: use the recordings of another server.','Clip+Rec: use both the clips and the recordings of another server.'][i]+' Now press the F key of the server.');
 case 'pledit':if(u&&i==3){S.all=!S.all;return say(S.all?'The next change goes to all clips of the playlist.':'The next change goes to the chosen clip only.')}
  if(L=='INSERT')return say('Puts the clip that is on the preview into the playlist.');if(L=='DELETE')return say('Takes this clip out of the playlist. You can insert it again somewhere else.');
  S.pe=u?2:i+4;return say({SPEED:'Speed: set it with the lever, then press ENTER.','FX Dur':'Length of the transition: set it with the lever, then press ENTER.',EFFECT:'Kind of transition: choose it with the lever, then press ENTER. C cut, M mix, W wipe, >, < and V fades.'}[L]);
 case 'pledit2':if(L=='Replace')return go(S,'repl','The manual shows these keys after you mark the IN point of the part to replace.');
  return say({'Clr Unav':'Takes out all clips that are not available on the network.',OtherAng:'Finds the same moment from another camera. Turn the jog dial, then press ENTER.','Add cut':'Cuts this clip in two at the current picture.',MakeLoc:'Replaces clips of other servers by copies on your own server.',Undo:'Undoes the last change, up to nine.',Redo:'Does the undone change again.'}[L]);
 case 'repl':return say(L=='Int.Loop'||L=='Ext.Loop'?(i==1?'Internal loop. ':'External loop: you connect the output back to an input yourself. ')+'Then the display says: Start Replace: lever or play button.':nd);
 case 'vbase':if(u)return i?say(['','Works from the sound: the picture change moves.','Changes which audio tracks you hear, from the marked point.','The next change goes to all clips.'][i]):go(S,'pledit','V Base off.');S.pe=i+4;return say(['The sound changes before the picture. Type a value or use the lever.','The sound changes after the picture. Type a value or use the lever.','Length of the sound change. Use the lever.','Turn the jog dial to the moment you want. Mark IN for sound first, or OUT for sound later.'][i]);
 case 'locrec':if(!u&&i==3){S.rec2=!S.rec2;return say('Shows the next or the previous recorders.')}if(L=='Local')return go(S,'prv','Local: back to the camera keys you had.');break;
 case 'assoc':if(u){S.as=[0,1,2,3];S.ask=null;return say('Reset: A to D are cameras A to D again.')}S.ask=i;return say('Now press the F key of the recorder for this key.');
 case 'tlnew':case 'tlcopy':if(L=='CopyToTL'||L=='New TL')return go(S,'tl',L=='New TL'?'A new timeline starts with only a black clip of 24 hours.':'Copies the playlist into a timeline. Press ENTER to confirm on the real remote.');if(L=='Copy')return go(S,'copypl','Copy the playlist as a playlist.');return say('Chooses a new, empty playlist.');
 case 'tl':case 'tlspeed':
  if(!u&&i<3){S.tr[i]=!S.tr[i];return say((S.tr[i]?'This track is chosen. ':'This track is not chosen. ')+'Your next change goes to the tracks with a star.')}
  if(L=='Extend')return go(S,'tlext','Choose which end to extend, then press ENTER.');
  if(L=='Overw.')return say('Switches between Overwrite and Insert. The manual shows only the label Overw.');
  if(L=='Fx Dur')return say('Length of the transition: set it with the lever, then press ENTER.');
  if(S.scr=='tl')S.scr='tlspeed',S.tall=0;else if(L=='Effect')S.tall=1;
  return say(S.tall?'Edit All: the transition goes to all elements of the timeline.':L=='Speed'?'Speed: set it with the lever, then press ENTER.':'Transition: choose it with the lever, then press ENTER. Press SHIFT + D again for all elements.');
 case 'tl2':if(L=='Delete')return go(S,'tldel','First mark IN, OUT or both on the timeline. Then choose how to delete.');return say({'Film FX':'Film look. The sound is muted.',Match:'Loads the recording on the player at the same moment.','Add Cut':'Cuts this element in two at the current picture.',Undo:'Undoes the last change, up to ten.',Redo:'Does the undone change again.'}[L]);
 case 'tldel':S.ti=i;return say(i?'Insert: the rest of the timeline moves up, so no gap stays.':'Overwrite: a black element fills the gap.');
 case 'tlext':S.te=i;return say(i?'From OUT: the element with the OUT point starts earlier, at the IN point.':'From IN: the element with the IN point goes on until the OUT point.');
 case 'hyp':if(L=='LSM Mode')return go(S,S.home,'Back to controlling the server.');if(!u){S.hb=i;return say('Memory block '+(i+1)+' of the camera.')}if(i==2){S.hs=!S.hs;return say('Speedbreak '+(S.hs?'on.':'off.')+' Only for Vision Research and NAC Hi-Motion II cameras.')}return say(i?'What Last Cue does while the cue points are off: a faster and faster replay, or one fixed speed.':'Cue points of the camera on or off.');
 case 'hyp2':return say(['How many memory blocks you use, 1 to 4.','How much earlier Last Cue stops before a cue point.','The speed for SHIFT + PLAY.','The second range of the lever.'][i]+' Turn the jog dial to change it.');
 case 'plplay':if(u)return say('Hands an output to another controller, or takes it back.');if(i==3)return go(S,'pledit','Playlist Edit mode.');if(!i){S.film=!S.film;return say('Film look '+(S.film?'on. The sound is muted.':'off.'))}return say(i==1?'Starts the transition to the next clip now.':'Skips the clip on the preview. It stays in the playlist.');
 case 'pgmcam':return say(u?(i?'Local: your own server.':'Puts the cameras back on their default outputs.'):`Camera ${'ABCD'[i]} goes to the chosen program. Press TAKE to go back.`);
 case 'vsplit':case 'hsplit':case 'msplit':
  if(!u&&i==3){if(S.scr=='msplit')return say('Now set the mix between the two pictures with the lever.');S.sh=!S.sh;return say(S.sh?'Special commands: choose a side and shift the picture with the jog dial.':'Back to the normal commands.')}
  if(u&&!i&&S.scr!='msplit'){const n=S.scr=='vsplit'?'hsplit':'vsplit';return go(S,n,'Switches between left/right and top/bottom.')}
  return say(u?(i==1?'Swaps the two pictures.':i==2?'Puts one side at the same time as the other.':nd):S.sh?(i==2?'Move the dividing line with the jog dial.':'Shift this picture with the jog dial.'):i==2?'You now control both sides.':'You now control this side.');
 }
 /* operational and secondary menus */
 if(sec||S.scr=='clip2'||S.scr=='kw'||S.scr=='num'){
  if(/^(Mix|Wipe|Cut)/.test(L)){S.mix=(S.mix+1)%6;return say('Transition for TAKE: '+mix[S.mix]+'.')}
  if(L=='PgmSpd'||L=='VarMax'){S.vm=(S.vm+1)%3;return say(['Off: the lever and PLAY work normally.','Program speed: the lever gives one fixed speed, or 0% at the bottom.','VarMax: the lever runs from 0% to the speed set in the setup menu.'][S.vm])}
  if(L=='PostRoll'){S.post=!S.post;return say('Post-roll '+(S.post?'on: a clip plays on past its OUT point.':'off.'))}
  if(L=='Sw to IN'||L=='Sw To In'){S.sw=!S.sw;return say(S.sw?'On: another camera starts at its IN point.':'Off: another camera shows the same moment.')}
  if(L=='Pref'||L=='PREF'){S.pref=!S.pref;return say(S.pref?'On: a clip opens with its preferred camera.':'Off: a clip opens with the camera you are on.')}
  if(L=='Trains'){if(S.scr!='prv')return say('Changes which recorder each camera key uses. The manual explains it for PGM+PRV mode.');return go(S,'assoc','Choose A, B, C or D first. This works in Dual LSM mode.')}
  if(L=='Sort->TC')return go(S,'sort','Type eight digits with the F keys. F10 is 0.');
  if(L=='Search')return go(S,'search','Choose keywords with the F keys, or stars with B.');
  if(L=='Cam'||L=='Clip'){S.clipm=!S.clipm;return say(S.clipm?'Clip: your changes go to all camera angles.':'Cam: your changes go to the angles you control.')}
  if(L=='>Archive'){S.arch=!S.arch;return say('Marks the clip for the archive. The label blinks until that is done, then it stays lit.')}
  return say({Push:'Sends a copy of the clip to another server.','Aux Clip':'Uses this clip as extra sound for the playlist.','AUX Clip':'Uses this clip as extra sound for the playlist.','***':'Gives the clip one, two or three stars.',Name:'Builds the clip name from keywords. Press C again for Search.',PGMSpd:'Turns program speed on or off.'}[L]||nd);
 }
 if(/^(Cam|CAM) /.test(L)){if(S.scr=='prv')S.cam=i;return say(`Camera ${'ABCD'[i]}. It goes to the program, or to the preview when PRV CTL is on.`)}
 if(/^PGM /.test(L)){S.pg=S.tog?(S.pg.includes(i)&&S.pg.length>1?S.pg.filter(x=>x!=i):[...new Set([...S.pg,i])]):[i];return say('You control program '+S.pg.map(x=>x+1).sort().join(', ')+'.')}
 if(L=='TOGGLE'){S.tog=!S.tog;return say(S.tog?'Toggle on: a program key adds or removes that program.':'Toggle off: a program key takes only that program.')}
 if(L=='LOCAL'){S.home='prv';return go(S,'prv','Back to your own server.')}
 say({'Rst Cam':'Puts the cameras back on their default outputs.',Local:'Lit while you work on your own server.','Sync Prv':'Puts the preview at the same moment and speed as the program.','SYNC PRV':'Puts the preview at the same moment and speed as the program.','Sync To':'Then choose the program to follow.','2nd CTRL':'Hands an output to another controller, or takes it back. Choose the output, then press D (Done).','***':'Gives the coming clip its stars.'}[L]||nd);
}
function fkey(S,n){
 const u=S.shift,c=S.clr,say=m=>{S.msg=m};S.shift=S.clr=0;
 if(S.scr=='main'){if(u||c)return say('Nothing documented for this here.');
  if(n==7){S.del=null;return go(S,'delall','Choose All or Clips, then press ENTER.')}
  return say({1:'One remote is used. Press ENTER to confirm.',2:'Two remotes are used. Press ENTER to confirm.',3:'Three remotes are used. Press ENTER to confirm.',4:'Four remotes are used. Press ENTER to confirm.',5:'Shows or hides the text on the monitoring outputs. Press ENTER to confirm.',6:'Leaves the Multicam software. Press ENTER to confirm.',8:'Stops the recording. The same key starts it again. Press ENTER to confirm.',9:'Puts all clips at the end of the playlist. Use an empty playlist. Press ENTER to confirm.',10:'Opens the Technical Setup menu. EVS does not show its screens, so they are not drawn here.'}[n])}
 if(S.scr=='sort'||S.scr=='goto'){if(S.tc.length<8)S.tc+=n%10;if(S.tc.length==8&&S.scr=='goto')return go(S,S.home,'With eight digits it goes to the timecode by itself.');return say('Timecode: '+tc(S)+'. '+(S.scr=='sort'?'Press ENTER to search.':'ENTER goes there with fewer digits too.'))}
 if(S.scr=='net'){if(n==5||!S.nm)return go(S,'prv','Your own server.');return go(S,'netmain','Now you work with '+['','the clips','the recordings','the clips and recordings'][S.nm]+' of that server. The names on this display are the ones in the manual.')}
 if(S.scr=='assoc'){if(S.ask==null)return say('First press A, B, C or D.');if(n>8)return say('No recorder on this key.');S.as[S.ask]=n-1;return say('Key '+'ABCD'[S.ask]+' is now camera '+'ABCDEFGH'[n-1]+'. Press ENTER when you are ready.')}
 if(['tlnew','tlcopy','tldel','tlext'].includes(S.scr))return say('First answer the question on the display.');
 if(S.scr=='kw'||S.scr=='search')return say(c?(n<4?'Clears keyword '+n+'.':'CLEAR works with F1, F2 and F3 here.'):n==10?'Next page of keywords.':n==9?'Previous page of keywords.':'Chooses keyword action_'+n+'.');
 if(S.scr=='num')return say('Types the number of the keyword. ENTER confirms.');
 if(['lock','locked','copy','delall','delbank','delpl','newpl','copypl','copypl2','cancel'].includes(S.scr))return say('First answer the question on the display.');
 if(c&&u){S.bank=n;return n==10?go(S,'delpl','ENTER deletes all playlists of the bank.'):go(S,'delbank','ENTER deletes all unprotected clips of this bank.')}
 if(c)return say('Deletes the clip on F'+n+'. You may have to confirm with ENTER.');
 if(u&&S.pagek){S.pagek=0;return say('Goes to page '+n+'.')}
 if(S.pagek){S.pagek=0;return say('Goes to page '+n+'.')}
 if(u){S.plb=n==10;return say(n==10?'Playlist bank. Press F3 for an empty playlist in this example.':'Goes to bank '+n+'.')}
 if(S.plb){S.plb=0;return n==3?go(S,'newpl','Playlist 13 is empty. Copy the current playlist into it, or start a new one.'):say('Chooses playlist 1'+(n%10)+'.')}
 if(S.scr=='mark')return go(S,'clip','The clip is saved on this key.');
 if(n==2)return go(S,'clip','Clip 112 is loaded: page 1, bank 1, place 2.');
 say('Loads the clip in place '+n+' of this bank. In this example only F2 holds a clip.');
}
function key(S,k){
 const say=m=>{S.msg=m},u=S.shift,c=S.clr;
 if(S.scr=='locked'&&k!='clear'&&k!='menu')return say('Locked: this key only beeps. Press CLEAR, then MENU within 2 seconds.');
 if(k=='shift'){S.shift=!S.shift;return say(S.shift?'SHIFT is on until you press another key.':'SHIFT is off.')}
 if(k=='clear'){if(S.scr=='sort'||S.scr=='goto'){S.tc=S.tc.slice(0,-1);return}S.clr=1;return say('CLEAR: now press what you want to clear.')}
 if(/^[ABCD]$/.test(k)){if(['lock','locked'].includes(S.scr))return;S.shift=S.clr=0;return soft(S,'ABCD'.indexOf(k),u)}
 if(/^f\d+$/.test(k))return fkey(S,+k.slice(1));
 S.shift=S.clr=0;
 if(k=='menu'){
  if(c)return S.scr=='locked'?back(S):go(S,'lock','ENTER locks this remote.');
  if(S.scr=='locked')return say('Press CLEAR first.');
  if(u)return ['pledit','pledit2','plplay','vbase','repl','tl','tl2','tlspeed','tldel','tlext'].includes(S.scr)?say('Not from a playlist. Press RECORD first.'):go(S,'main','Main menu.');
  if(S.scr=='clip')return go(S,'clip2','Clip menu. The keys A to D now belong to this menu.');
  if(S.scr=='clip2'||S.scr=='kw'||S.scr=='num')return go(S,'clip','Back to the operational menu.');
  if(opm(S)||/split/.test(S.scr)){S.sec=!S.sec;return say(S.sec?'The keys A to D now control the upper row of boxes.':'The keys A to D control the lower row of boxes again.')}
  if(S.scr=='tl')return go(S,'tl2','Second timeline menu.');if(['tl2','tlspeed','tldel','tlext'].includes(S.scr))return go(S,'tl','Timeline Edit mode.');
  if(S.scr=='hyp')return go(S,'hyp2','Settings for the hypermotion camera.');if(S.scr=='hyp2')return go(S,'hyp','Saved.');
  if(S.scr=='pledit')return go(S,'pledit2','Second playlist menu.');if(S.scr=='pledit2'||S.scr=='vbase')return go(S,'pledit','Playlist Edit mode.');if(S.scr=='repl')return go(S,'pledit','Canceled.');
  if(S.scr=='delall')return go(S,'main','Canceled.');if(S.scr=='main')return say('You are in the main menu.');if(S.scr=='plplay')return say(nd);
  return go(S,S.home,'Canceled.')}
 if(k=='enter'){
  if(S.scr=='lock')return go(S,'locked','The keys light red and only CLEAR and MENU work.');
  if(S.scr=='sort')return go(S,S.home,'The results open in Browse mode. Turn the jog dial to go through them.');
  if(S.scr=='goto')return go(S,S.home,'Goes to the timecode, if it still exists on the disks.');
  if(S.scr=='delall')return S.del==null?say('First choose All or Clips.'):go(S,'main','You confirm once more, and a second time on a network. Then the clips are gone.');
  if(['copy','newpl','copypl','copypl2','delbank','delpl','cancel'].includes(S.scr))return go(S,S.home,'Confirmed.');
  if(['tlspeed','tldel','tlext','tl2'].includes(S.scr)){S.tio=0;return go(S,'tl','Done.')}
  if(['tlnew','tlcopy'].includes(S.scr))return say('First choose A, B, C or D.');if(S.scr=='assoc')return go(S,'prv','The camera keys are saved until the server restarts.');
  if(S.scr=='pledit'&&S.pe!=null){S.pe=null;return say('Saved.')}
  if(S.scr=='main')return say('Confirms the F key you chose.');
  if(S.scr=='kw'||S.scr=='num')return say('Confirms.');
  return say(u?'Puts all found clips at the end of the playlist.':'Puts the loaded clip at the end of the playlist.')}
 if(['main','assoc','tlnew','tlcopy','tldel','tlext','lock','goto','sort','net','copy','delall','delbank','delpl','newpl','copypl','copypl2','cancel'].includes(S.scr)&&k!='net')return say('Finish or cancel this screen first.');
 if(S.scr=='hyp'||S.scr=='hyp2')return say({record:'Starts recording in the camera. This deletes what is in the chosen memory block, or in all blocks if none is chosen.',take:'Stops the recording in this block and loads it for playback.'}[k]||'The manual describes this key for the camera, but not on this display.');
 if(S.scr=='locrec'&&k!='net')return go(S,'prv','Back to PGM+PRV mode.');
 if(k=='record')return go(S,S.home,u?'Return: the same picture, but in the recording.':'Live. All outputs show the camera.');
 if(k=='plst'&&/^tl/.test(S.scr))return say(u?'Turns the loop on or off, as chosen in the setup menu.':'A second press opens the timeline to play it, a third goes to its beginning. The manual does not show that display.');
 if(k=='plst'){if(u)return say('Turns the loop on or off, as chosen in the setup menu.');if(S.scr=='pledit'||S.scr=='pledit2')return go(S,'plplay','Playlist Playout mode, ready to play.');if(S.scr=='plplay')return say('The playlist is back at its beginning.');return go(S,'pledit','Playlist Edit mode.')}
 if(k=='net')return go(S,'net','Choose what you need, then the server.');
 if(k=='goto')return go(S,'goto','Type eight digits with the F keys. F10 is 0.');
 if(k=='page'){S.pagek=1;return say('Now press the F key of the page.')}
 if(k=='in'&&/^tl/.test(S.scr)){S.tio=1;return go(S,'tl','IN is marked. Mark OUT too. Then D shows Extend.')}
 if(k=='take'&&S.scr=='tl')return say('Puts the marked part of the clip on the player over this part of the timeline.');
 if(k=='in'){if(S.scr=='prv')return go(S,'mark','IN is marked. Now the keyword keys are here before you save the clip.');return say('IN is marked.')}
 if(k=='take'){if(S.scr=='pgm')return go(S,'pgmcam','Choose the camera for this program.');if(S.scr=='pgmcam')return go(S,'pgm','Back to the programs.');return say('Swaps the program and the preview.')}
}
window.LCD={W,H,init,screens:sc,act(S,a){const [t,v]=a.split(':');if(t=='go'){if(sc[v]){if(['pgm','pgmcam','vsplit','hsplit','msplit'].includes(v))S.home='pgm';else if(v!='main')S.home='prv';go(S,v,'');S.sec=0;S.shift=S.clr=0}}else key(S,v)},
 rows:S=>{const s=sc[S.scr],d=s.d(S);return{...d,part:s.part,n:s.n,p:s.p}},
 draw(g,S,c={}){const bg=c.bg||'#b9c0c4',ink=c.ink||'#2b3190',cw=5.95,ch=8,d=this.rows(S);g.save();g.fillStyle=bg;g.fillRect(0,0,W,H);g.textBaseline='middle';
  const word=(t,x,y,w,col,al)=>{g.fillStyle=col;g.font='600 7.4px "DejaVu Sans Mono","Roboto Mono",Consolas,Menlo,monospace';if(al){g.textAlign='center';g.fillText(t,x+w/2,y+4.4,w-2)}else{g.textAlign='left';const m=g.measureText('M').width;g.save();g.translate(x,0);g.scale(cw/m,1);g.fillText(t,0,y+4.4);g.restore()}};
  for(const [r,x,t,inv] of d.t){if(inv){g.fillStyle=ink;g.fillRect(x*cw,r*ch,t.length*cw,ch)}word(t.slice(0,40-x),x*cw+1,r*ch,0,inv?bg:ink)}
  const on=new Set(d.on.filter(Boolean)),box=(b,row,p)=>{for(let i=0;i<4;i++)for(let h=0;h<2;h++){const x=[4,64,124,184][i],y=(row+h)*ch,l=b[h*4+i],o=on.has(p+(h*4+i));if(o){g.fillStyle=ink;g.fillRect(x,y,52,ch)}g.strokeStyle=ink;g.lineWidth=.8;g.strokeRect(x,y+.2,52,ch-.4);if(l)word(l,x,y,52,o?bg:ink,1)}};
  if(d.up)box(d.up,1,'u');if(d.lo)box(d.lo,6,'l');g.restore()}};
}
