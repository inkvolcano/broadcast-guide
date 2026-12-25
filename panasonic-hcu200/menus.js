/* AK-HCU200: menu and picture monitor displays. Source: Operating Instructions, Operations and Settings (VQT4T42A), pages 3 to 26 and 37 to 39. Our own words. Format: see ccu-tree.js. */
(()=>{const oo='ON|OFF',MO='SETTING1/CCU MODE',
 db=(a,b)=>Array.from({length:(b-a)*2+1},(_,i)=>{const x=a+i/2;return (x%1?x.toFixed(1):x)+'dB'}).join('|'),lv=(n,w,b=20,d='0dB',e={})=>[n,db(-40,b),d,w,{o:`−40 to ${b} dB in steps of 0.5`,...e}],
 show=(n,w)=>[n,oo,'ON','Shows or hides '+w+' on the picture monitor.'],op=(n,w)=>[n,oo,'ON','Shows a short message on the picture monitor when '+w+'.'],
 cc='You can use letters, digits, spaces and most punctuation marks.',ph=(n,w,o,m)=>[n,'','0',w,{by:[MO,m],o}],
 pos=(n,v,w)=>[n,'','',w,{v:[['V:','0..5',v],['H:','0..15','00']],pad:2,o:'V: line 00 to 05. H: place in the line, 00 to 15'}],
 ip=(n,a,w)=>[n,'','',w,{v:a.split('.').map(q=>['','0..255',q]),dot:1,o:'Four numbers from 0 to 255'}],
 r=n=>[`-${n}..${n}`],R=(a,b,c,d,e)=>({'1080/59.94i':r(a)[0],'720/59.94p':r(b)[0],'1080/23.98PsF':r(c)[0],'1080/50i':r(d)[0],'720/50p':r(e)[0]}),
 v3='0H|ADVANCE|0H_SD_DLAY',nA=['/HD BAR SELECT',x=>x!='ARIB','You can set this line only when HD BAR SELECT is ARIB.','----'],
 one=(a,b,t)=>(by,put)=>{if(by(a)=='NORMAL'&&by(b)=='NORMAL'){put(b,'PM');return t+' went to PM, because the two lines cannot both be NORMAL.'}},
 P1='SETTING1/NORMAL/PM',P2='SETTING1/NORMAL/PM\u200b';
 const outs='HD|SD',o24={'1080/59.94i':outs,'1080/50i':outs,'720/59.94p':outs,'720/50p':outs,'1080/23.98PsF':outs+'|HD/23.98PsF'},out=(n,w)=>[n,outs,'HD',w,{by:[MO,o24],o:'HD, SD, and HD/23.98PsF when CCU MODE is 1080/23.98PsF'}];
 const M=window.CCU_MENU={n:'TOP MENU',np:1,p:12,arr:'→',q:1,user:{1:'CHARA'},hint:'Hold MENU to open the menu, or press CHARA on the remote panel to show the camera status.',k:[
 {n:'OPERATION',p:12,w:'Formats, inputs and outputs, colour bars, phase, intercom and microphones.',k:[
  {n:'SETTING1',p:12,w:'Formats of the inputs and outputs.',i:[
   ['CCU MODE','1080/59.94i|1080/50i|720/59.94p|720/50p|1080/23.98PsF','1080/59.94i','The picture format of the unit.',{note:'Factory setting 1080/59.94i on the P and PS versions, 1080/50i on the E and ES versions. Set the camera to the same format too.',warn:'Restart the unit after a change.'}],
   ['SDI RETURN1',outs,'HD','HD or SD for the return picture at HD/SD SDI 1.'],['SDI RETURN2',outs,'HD','HD or SD for the return picture at HD/SD SDI 2.'],
   out('SDI OUTPUT1&2','HD or SD at outputs 1 and 2.'),out('SDI OUTPUT3&4','HD or SD at outputs 3/PM and 4/PM.'),
   ['NORMAL/PM','NORMAL|PM','PM','PM puts the menu and the status on outputs 3/PM and 4/PM. NORMAL gives the clean picture.',{s:1,g:'SDI OUTPUT3&4',aft:one(P1,P2,'COMPOSITE NORMAL/PM')}],
   ['COMPOSITE','','','',{h:1}],['NORMAL/PM\u200b','NORMAL|PM','PM','PM puts the menu and the status on the analogue output OUT/PM. NORMAL gives the clean picture.',{s:1,g:'COMPOSITE',aft:one(P2,P1,'SDI OUTPUT3&4 NORMAL/PM')}]]},
  {n:'SETTING2',p:13,w:'Delay of the return picture, colour bars and test signal.',i:[
   ['FS DELAY','NORMAL|SHORT','NORMAL','Delay of the HD return picture. NORMAL: one frame. SHORT: 5 lines.',{note:'SHORT works only with an HD signal, with SD-HD V on ADVANCE or 0H_SD_DLAY, and with less than 3 lines of delay in the equipment outside. Otherwise the delay is one frame and 5 lines.'}],
   ['HD BAR SELECT','FULL|BARS-1|ARIB|BARS-2|BARS-3|BARS-4|BARS-5|BARS-6','ARIB','The kind of colour bars. FULL: 75% over the full picture. BARS-1: SMPTE. ARIB: multi-format. BARS-2: EIAJ. BARS-3: split field. BARS-4, 5 and 6: like FULL, BARS-1 and BARS-2, but in a 4:3 area with grey at the sides.',{note:'Switch the bars on with BAR on the remote panel.'}],
   ['BAR LPF','OFF|3TAP|5TAP|7TAP|9TAP','7TAP','Filter for the bars at the SDI outputs. A higher number gives softer edges with less overshoot.'],
   ['BAR USER1','75%WHITE|100%WHITE|+I_SIGNAL|-I_SIGNAL','75%WHITE','The first free field in the ARIB bars.',{lk:nA,warn:'Only with HD BAR SELECT on ARIB.'}],['BAR USER2','0%BLACK|+Q_SIGNAL','0%BLACK','The second free field in the ARIB bars.',{lk:nA,warn:'Only with HD BAR SELECT on ARIB.'}],
   ['SETUP 7.5%',oo,'OFF','Adds the black level of 7.5% to the analogue output.',{note:'It has no effect in 1080/50i.',p:[13,29]}],['PATHO',oo,'OFF','Test signal that is hard for SDI cables and inputs.']]},
  {n:'HD/SD PHASE',p:14,w:'Lines the outputs up with the sync of the studio.',i:[
   ph('HD H PHASE','Horizontal phase of the HD outputs.','The range depends on CCU MODE: 1080/59.94i ±1099, 720/59.94p ±824, 1080/23.98PsF ±1374, 1080/50i ±1319, 720/50p ±989',R(1099,824,1374,1319,989)),
   ph('SD H PHASE','Horizontal phase of the SD outputs.','±857 at 59.94 Hz and 23.98 Hz, ±863 at 50 Hz',R(857,857,857,863,863)),
   ['SD-HD V','','0H','Vertical phase of HD against SD. ADVANCE: HD comes 90 lines earlier at 59.94 Hz, 75 lines at 50 Hz. 0H_SD_DLAY: SD is delayed until it is in step with HD.',{by:[MO,{'1080/59.94i':v3,'1080/50i':v3,'720/59.94p':'0H','720/50p':'0H','1080/23.98PsF':'0H_SD_DLAY'}],o:'0H, ADVANCE, 0H_SD_DLAY. In 720p always 0H, in 1080/23.98PsF always 0H_SD_DLAY'}]]},
  {n:'BAR ID',p:21,w:'Two lines of text over the colour bars.',i:[
   ['BAR ID SWITCH',oo,'OFF','Shows the text over the colour bars.'],['BRIGHTNESS','0%|10%|20%|30%|40%|50%|60%|70%|80%|90%|100%','100%','Shade of the letters: 0% is black, 100% is white.'],
   pos('ID1 POSITION','00','Where text 1 starts, counted from the top left.'),['ID1','','##','Text 1.',{t:16,note:'## becomes the camera number, 1 to 19. '+cc}],
   pos('ID2 POSITION','01','Where text 2 starts.'),['ID2','','##','Text 2.',{t:16,note:'## becomes the camera number, 1 to 19. Text 2 lies under text 1 when both have the same place. '+cc}],
   ['OFFSET','','','Moves both texts within the size of one letter.',{v:[['V:','0..79','00'],['H:','0..89','00']],pad:2,o:'V: down, 00 to 79. H: to the right, 00 to 89'}]]},
  {n:'INCOM/MIC',p:22,w:'Levels of the intercom and the microphones. Set the intercom of the camera on the camera itself.',i:[
   lv('4W/RTS IN LEVEL','Level of the intercom signal that comes in.'),lv('4W/RTS OUT LEVEL','Level of the intercom signal that goes out.'),
   lv('RTS CANCEL','How much noise is taken out of the intercom line with an RTS system.',31.5,'0dB',{note:'The manual calls the start value "Factory setting". The picture shows 0dB.'}),
   ['GAIN PGM','0dB|20dB','0dB','Gain for the programme sound.'],lv('MIC1 LEVEL','Fine adjustment of output MIC OUT 1.'),lv('MIC2 LEVEL','Fine adjustment of output MIC OUT 2.'),
   ['CM/DM','CM|DM','DM','Kind of microphone in the headset at INCOM: carbon (CM) or dynamic (DM).'],lv('CCU INCOM MIC','Level of the headset microphone.',12),lv('CCU SIDE TONE','How loud you hear your own voice in the headset.',0,'-6dB')]}]},
 {n:'MAINTENANCE',p:22,w:'Start-up, analogue level, names, network, displays, reset and memory card.',k:[
  {n:'START UP',p:23,w:'What gets power when you switch the unit on.',i:[
   ['CAM POWER','OFF|ON|REMOTE','REMOTE','Power for the camera when the unit starts. REMOTE goes back to the last HEAD POWER state of the remote panel.',{note:'With OFF, switch HEAD POWER on at the remote panel.'}],
   ['VF POWER','OFF|ON|REMOTE','REMOTE','Power for the viewfinder when the unit starts. REMOTE goes back to the last VF POWER state of the remote panel.',{note:'With OFF, switch VF POWER on at the remote panel. With ON, the switch on the viewfinder must be on too.'}]]},
  {n:'ANALOG GAIN',p:23,w:'Level of the analogue output.',i:[['COMPOSITE','-50..50','-50','Picture level of the analogue output OUT/PM.',{o:'−50 to 50',note:'The unit leaves the factory with its own value. −50 is only the value in the picture.'}]]},
  {n:'ND NAME',p:23,w:'Names of the ND filters, as the status displays show them.',i:[1,2,3,4].map(i=>[`ND FILTER${i} NAME`,'',''+i,`Name of ND filter ${i} in the status displays.`,{t:4,note:cc}])},
  {n:'NETWORK',p:24,w:'Addresses for the web page and the remote panel over the network.',i:[
   ip('IP ADDRESS','192.168.0.20','The address of the unit.'),['SUBNET MASK',[0,128,192,224,240,248,252,254,255].map(x=>'255.255.255.'+x).join('|'),'255.255.255.0','The subnet mask.'],ip('DEFAULT GATEWAY','192.168.0.1','The address of the router.'),
   ['PORT','1..65535','80','Port number for the web page.',{p:[24,38],note:'Not possible: 20, 21, 23, 25, 42, 53, 67, 68, 69, 110, 123, 161, 162, 995, 10669 and 10670.'}],['MAC ADDRESS','','**-**-**-**-**-**','The hardware address. You cannot change it. The manual shows no real one.',{only:1}]]},
  {n:'VERSION',p:24,w:'Versions of the software.',i:[['SOFTWARE','','*.**-**-*.**','Version of the software. The manual shows no real number here.',{only:1}],...[1,2,3].map(i=>['HARDWARE FPGA'+i,'','*.**-**-*.**','Version of program '+i+' in the unit. The manual shows no real number here.',{only:1}])]},
  {n:'PM VIEW SETTING',p:25,w:'What the iris and status displays show.',i:[show('CAMERA NO.','the camera number'),show('CAM MODE','the format of the camera'),show('SCENE FILE NO.','the scene file'),show('SHUTTER','the shutter speed'),show('ND FILTER','the ND filter'),show('GAIN','the gain'),show('EXTENDER INFO','the lens extender'),show('IRIS','the F value'),['IRIS LEVEL',oo,'ON','Shows or hides the iris bar. With OFF the whole iris display is skipped.'],['IRIS SCALE','FULL|2STOP','FULL','Range of the iris bar.'],show('COLOR TEMP VALUE','the colour temperature')]},
  {n:'PM OPERATION STATUS',p:25,w:'Short messages when someone changes a setting.',i:[['STATUS DISPLAY TIME','0|2|4','4','How many seconds a message stays. 0: no messages.'],op('MASTER GAIN','the gain changes'),op('SHUTTER','the shutter changes'),op('LENS EXTENDER','the lens extender changes'),op('FILTER','the filter changes'),op('SCENE FILE','another scene file is used'),op('REF LOAD','a reference file is loaded'),['AUTO OPERATION STATUS',oo,'ON','Shows a message during automatic white balance, black balance and setup.']]},
  {n:'SYSTEM',p:26,w:'Back to the factory settings, and how the remote panel is connected.',i:[
   ['INITIALIZE','','NO?','Puts the menu lines back to the factory settings.',{x:'YES: the menu lines have their factory settings again. NETWORK, VERSION, SYSTEM and SD CARD stay as they were.',reset:1,keeps:'^MAINTENANCE/(NETWORK|VERSION)',warn:'It also resets part of the REMOTE OPERATION menu, which you open from the remote panel.'}],
   ['ROP CONNECT','','','',{h:1}],['SERIAL','','CONNECT','Shows CONNECT when a remote panel is connected with the ROP cable.',{s:1,g:'ROP CONNECT',only:1,note:'Without one it shows a row of dashes.',p:[26,39]}],['NETWORK','','CONNECT','Shows CONNECT when a remote panel is connected over the network.',{s:1,g:'ROP CONNECT',only:1,note:'Without one it shows a row of dashes.',p:[26,39]}]]},
  {n:'SD CARD',p:26,w:'Save and load settings and update the software with a memory card.',i:[
   ['DOWNLOAD DATA BACK UP','','NO?','Saves the settings of this unit on the memory card.',{x:'YES: the unit writes the settings to the card. Leave the power on until it is done. This practice copy saves nothing.'}],
   ['UPLOAD DATA BACK UP','','NO?','Loads the settings from the memory card into this unit.',{x:'YES: the unit loads the settings from the card. This practice copy loads nothing.',note:'NETWORK, VERSION, SYSTEM and SD CARD are not loaded.'}],
   ['UPDATE','','NO?','Updates the software with files on the memory card.',{x:'YES: the unit updates itself from the card. This practice copy does nothing.'}],
   ['CARD FORMAT','','NO?','Formats the memory card. That can take about 5 minutes.',{x:'YES: the unit formats the card. This practice copy does nothing.',warn:'Formatting erases what is on the card.'}]]}]}]};
 /* picture monitor, with the example values of pages 5 to 7 */
 const L=(a,b)=>' '.repeat(4)+a.padEnd(30-b.length)+b,W=x=>' '.repeat(4)+x;
 M.pm=(by,i)=>{const sh=n=>by('PM VIEW SETTING/'+n)!='OFF',b=(n,t)=>sh(n)?t:' '.repeat(t.length);
  if(i==0)return [' '+b('CAMERA NO.','C1'),...Array(11).fill(''),' '.repeat(26)+b('IRIS','F4.8'),'    C--■--+-----O'];
  if(i==1)return [' '+b('CAMERA NO.','C1')+'   '+b('CAM MODE','CAM59.94i')+' '+b('SCENE FILE NO.','SCENE1')+'  '+b('SHUTTER','1500'),' '+b('EXTENDER INFO','EX DZ×2'),' '+b('EXTENDER INFO','EX ×2'),...Array(10).fill(''),' '+b('ND FILTER','1')+'  '+b('COLOR TEMP VALUE','2000K')+'      '+b('GAIN','12dB')+'   '+b('IRIS','CLOSE')];
  return [[W('1/4   -STATUS1-'),'',L('CAM NO.','1'),L('MASTER GAIN','0dB'),...['5600K','GAMMA','KNEE','WHITE CLIP','BLACK GAMMA','HD DETAIL','HD SKIN DETAIL','MATRIX'].map(x=>L(x,'OFF'))],
   [W('2/4   -STATUS2-'),'',L('SHUTTER','OFF'),L('ND FILTER','1'),L('LENS EXTENDER','1.0'),L('AUTO IRIS','OFF'),L('SCENE FILE','SCENE1'),L('SD DETAIL','OFF'),'',L('ASU REF','USER1'),L('ASU MODE','OUT FULL')],
   [W('3/4   -STATUS3-'),'',L('DOWNCONVERT MODE','SC'),L('UPCONVERT MODE','SC'),L('RETURN1','HD SDI1'),L('RETURN2','HD SDI2'),L('RETURN3','HD SDI1'),L('RETURN4','HD SDI2'),L('SDI RETURN1','HD'),L('SDI RETURN2','HD'),L('SDI OUTPUT1&2','HD'),L('SDI OUTPUT3&4','HD'),L('   NORMAL/PM','NORMAL'),W('COMPOSITE'),L('   NORMAL/PM','PM')],
   [W('4/4   -STATUS4-'),'',L('HOURS CCU','******H'),'',W('CABLE OPEN'),W('CABLE SHORT'),'',L('CAM RECEIVE LEVEL','■■■■■'),L('CCU RECEIVE LEVEL','■■■■■'),'',L('VERSION','1.00-00-0.00')]][i-2]};
 M.pages=6;M.pmsay=['Iris display, with the example values from page 5.','Status display, with the example values from page 5. Switch each item on or off in PM VIEW SETTING.','Status screen, with the example values from pages 6 and 7. Press CHARA again for the next one.'];
})();
