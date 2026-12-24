/* AK-HCU250: CCU menu and picture monitor displays. Source: operating instructions DVQP2430UA, pages 23 to 55. Our own words.
   Format: see panasonic-shared/ccu-tree.js. kit = the optional 4K board is fitted. */
(()=>{const FMT='1080/59.94p|1080/29.97PsF|1080/23.98PsF|1080/23.98p over 59.94i|720/59.94p|2160/59.94p|2160/29.97PsF|2160/29.97p|2160/23.98PsF|2160/23.98p|1080/50p|1080/25PsF|720/50p|2160/50p|2160/25PsF|2160/25p',oo='ON|OFF';
 const show=(n,w,d='ON')=>[n,oo,d,'Shows or hides '+w+' on the picture monitor.'],op=(n,w)=>[n,oo,'ON','Shows a short message on the picture monitor when '+w+'.',{s:1,g:'MANUAL OPERATION STATUS'}];
 const NP='The unit uses these numbers itself, so you cannot choose them: 20, 21, 23, 25, 42, 53, 67 to 69, 110, 123, 161, 162, 546, 547, 554, 995, 5960 to 5985, 7960 to 8060, 10669, 10670, 10672, 49152, 49200 to 49299 and 59000 to 61000';
 const ip=(n,d,w,x)=>[n,'','',w,{v:d.split('.').map(q=>['','0..255',q]),dot:1,...x}],chars='You can use letters, digits, spaces and most punctuation marks.';
 const M=window.CCU_MENU={n:'CCU MENU',p:42,flags:{kit:'4K board fitted'},hint:'Press MENU to open the menu, or USER 1 to show the camera status.',k:[
 {n:'OPERATION',p:43,w:'Picture format, inputs and outputs, colour bars and sync phase.',k:[
  {n:'SYSTEM MODE',p:43,w:'Picture format, camera number and HDR.',i:[
   ['FORMAT',FMT,'1080/59.94p','Sets the picture format of the whole system.',{fo:'^2160',note:'The 2160 formats are there only with the optional 4K board. Factory setting on the PJ and PSJ versions 1080/59.94p, on the EJ and ESJ versions 1080/50p.',warn:'The camera and the CCU must use the same format, otherwise FORMAT NG appears.',p:[43,25]}],
   ['CAMERA NUMBER','1..99','1','The number shown in the camera, in the CCU status and on the remote panel.'],
   ['HDR SW','OFF|ON','OFF','Switches the HDR mode on or off.'],
   ['HD SDI OUTPUT3(HDR)','OFF|ON','OFF','Switches HDR on or off for output HD SDI OUT 3.',{s:1}],
   ['HD SDI OUTPUT1&2(HDR)','OFF|ON','OFF','Switches HDR on or off for outputs HD SDI OUT 1 and 2.',{s:1,note:'Works only with the optional 4K board.'}]]},
  {n:'IN/OUT SELECT',p:44,w:'Signal type of the SDI outputs.',i:[
   ['SDI OUTPUT1&2','3G|1.5G','1.5G','Signal type of outputs 1 and 2.',{note:'Always 1.5G in the 720p formats.'}],
   ['SDI OUTPUT3','3G|1.5G','1.5G','Signal type of output 3.',{note:'Always 1.5G in the 720p formats.'}],
   ['3G SDI','LEVEL-A|LEVEL-B','LEVEL-A','Which of the two 3G layouts the outputs use.',{note:'With the 4K board this also counts for the outputs of that board.'}]]},
  {n:'IN/OUT SELECT(4K OPTION)',t:'IN/OUT SELECT (4K)',f:'kit',p:44,w:'Outputs of the optional 4K board. The unit shows this menu only when the board is fitted.',i:[
   ['UHD/HD SDI OUT(1-4)','1.5G|3G|6G|12G|UHD','3G','Signal type of the four outputs of the board.',{note:'What you can choose depends on FORMAT. 720p, 29.97PsF, 23.98PsF and 25PsF in 1080: 1.5G only. 1080/59.94p and 1080/50p: 1.5G or 3G. 2160/59.94p and 2160/50p: UHD or 12G. 2160 PsF: UHD only. 2160/29.97p, 23.98p and 25p: UHD or 6G. This practice copy lists them all.'}],
   ...[1,2,3,4].map(i=>['SDI OUT'+i,'','','Shows the signal type of output '+i+', or "no signal" when nothing comes out.',{s:1,only:1}]),
   ['UHD OUTPUT FORMAT','SQUARE|INTERLEAVE','SQUARE','How a 4K picture is divided over the four cables: four quarters, or interleaved.',{note:'Only in the 2160 formats. The PsF formats always use SQUARE. With 29.97p, 23.98p or 25p and INTERLEAVE the outputs use LEVEL B.'}],
   ['COLORIMETRY','BT.709|BT.2020','BT.709','Which standard is used to convert the colour signals.',{note:'Only in the 2160 formats.'}],
   ['GAMUT','NORMAL|WIDE_G2','NORMAL','The range of colours.',{note:'Only in the 2160 formats.'}]]},
  {n:'SETTING',p:45,w:'Return picture delay and colour bars.',i:[
   ['RETURN FS',oo,'OFF','Delay mode for the HD return pictures.'],
   ['BAR SELECT','STD|SMPTE|ARIB|EIAJ','ARIB','Which colour bars the unit makes.'],
   ['BAR LPF','OFF|3TAP|5TAP|7TAP|9TAP','9TAP','Filter on the colour bars.',{note:'The factory value is underlined as 9TAP in the table on page 45. The pictures on pages 37 and 38 show OFF.',p:[45,37]}],
   ['BAR USER1','75%WHITE|100%WHITE|+I_SIGNAL|-I_SIGNAL','100%WHITE','The first field you can choose yourself in the ARIB bars.'],
   ['BAR USER2','0%BLACK|+Q_SIGNAL','0%BLACK','The second field you can choose yourself in the ARIB bars.']]},
  {n:'HD PHASE',p:45,w:'Timing of the unit against the reference signal (genlock).',i:[
   ['HD H COARSE','-127..127','0','Large steps for the horizontal timing.'],['HD H FINE','-100..100','0','Small steps for the horizontal timing.'],
   ['V ADVANCE','-3|-2|-1|0','0','Lets the picture start earlier than the reference, in lines. −3 is the earliest.',{note:'One step is one line of 720p in the 720 formats, of 1080/23.98PsF in that format, and of 1080/59.94i or 1080/50i in the others.'}]]},
  {n:'BAR ID',p:46,w:'Texts over the colour bars, to see which camera it is.',i:[
   ['BAR ID SWITCH',oo,'OFF','Shows the texts over the colour bars.'],['BRIGHTNESS','0..100%','100%','Brightness of the texts.'],
   ['ID1 POSITION','','','Where the first text starts: V down, H to the right.',{v:[['V:','0..5','00'],['H:','0..15','00']],pad:2}],
   ['ID1','','##','The first text.',{t:16,note:'## is replaced by the camera number (1 to 15). '+chars}],
   ['ID2 POSITION','','','Where the second text starts: V down, H to the right.',{v:[['V:','0..5','00'],['H:','0..15','00']],pad:2}],
   ['ID2','','','The second text.',{t:16,note:'Empty at the factory. ## is replaced by the camera number (1 to 15). '+chars}],
   ['OFFSET','','','Moves the whole text area, in pixels from the top left.',{v:[['V:','0..89','000'],['H:','0..79','000']],pad:3}]]}]},
 {n:'AUDIO',p:47,w:'Microphone outputs, intercom and programme sound.',k:[
  {n:'MIC OUT',p:47,w:'Level of the two microphone outputs on the rear.',i:[1,2].map(i=>[`MIC${i} OUT LV`,'-40..20dB','0dB',`Analogue output level of MIC ${i}.`])},
  {n:'CCU INTERCOM TALK',p:47,w:'The headset microphone on the front of the unit.',i:[
   ['MIC TYPE','DYN|ECM|CBN','DYN','Type of headset microphone: dynamic, electret or carbon.',{warn:'Choose the type that matches your headset before you use it.',p:[47,81]}],['MIC POWER',oo,'OFF','Supplies power to the headset microphone.'],
   ['MIC GAIN','-40..12dB','0dB','Volume of the headset microphone.'],['SIDE TONE','OFF|-36..0dB','-6dB','How loud you hear your own voice in the headset.']]},
  {n:'INTERCOM',p:48,w:'The link to the intercom system, on the COMMUNICATION connector.',i:[
   ['4W/RTS','4W|RTS','4W','Type of intercom line: four-wire or RTS.'],...['4W','RTS'].flatMap(a=>[[a+' INPUT LEVEL','-40..20dB','0dB',`Level of the intercom sound that comes in (${a}).`],[a+' OUTPUT LEVEL','-40..20dB','0dB',`Level of the intercom sound that goes out (${a}).`]]),
   ['RTS CANCEL LEVEL','-20..20/0.5dB','','Balances the RTS line so that incoming sound does not go out again.',{note:'The manual does not mark a factory value.'}]]},
  {n:'PGM',p:48,w:'Programme sound for the headset.',i:[['PGM GAIN','0dB|20dB','0dB','Gain of the programme sound that comes in on COMMUNICATION.']]}]},
 {n:'MAINTENANCE',p:49,w:'Start-up, buttons, network, what the monitor shows, card and update.',k:[
  {n:'START UP',p:49,w:'What happens when you switch the unit on.',i:[
   ['CAM POWER','OFF|ON|REMOTE','ON','Whether the camera gets power when the unit starts.',{note:'OFF: the camera stays off until HEAD POWER is set to ON on the remote panel. ON: the camera starts with the unit. REMOTE: the manual says the camera comes on when the power of the unit is turned off, and explains no more.'}],
   ['VF POWER','OFF|ON|REMOTE','ON','Whether the viewfinder gets power when the unit starts.',{note:'OFF: it stays off until VF POWER is set to ON on the remote panel. ON: it starts with the unit. The manual gives REMOTE the same line as for CAM POWER.'}],
   ['CONNECT MODE','HC3900|PLV100','HC3900','Which camera is connected: AK-HC3900 or AK-PLV100.']]},
  {n:'SETUP',p:50,w:'Iris scale, cable type, USER buttons and tally input.',i:[
   ['IRIS SCALE','FULL|2STOP','FULL','Range of the iris bar on the monitor: closed to open, or around the stored value.',{p:[50,26]}],
   ['CABLE CONNECTION','HYBRID|FIBER','HYBRID','Which cable goes to the camera: the optical fibre multi cable, or fibre only.',{warn:'With FIBER the camera gets no power from the unit, and the OPEN and SHORT warnings do not appear.'}],
   ['USER BUTTON1','NONE|CHARA|BARS','CHARA','What the USER 1 button does: nothing, status on the monitor, or colour bars.'],
   ['USER BUTTON2','NONE|CHARA|MENU/USER1 LOCK|BARS','MENU/USER1 LOCK','What the USER 2 button does: nothing, status on the monitor, lock the MENU and USER 1 buttons, or colour bars.'],
   ['TALLY','MAKE|V','MAKE','How the tally signal comes in: a closed contact (MAKE) or a voltage (V).',{warn:'MAKE: at most 20 mA. V: at most 24 V and 20 mA, with TALLY IN C to ground.',p:[50,82]}]]},
  {n:'ND NAME',p:50,w:'Names of the camera’s ND filters for the status display.',i:[1,2,3,4].map(i=>[`ND FILTER${i} NAME`,'','',`Name of ND filter ${i}.`,{t:5,note:chars}])},
  {n:'NETWORK',p:51,w:'Network settings.',k:[
   {n:'NETWORK(1/2)',apply:1,p:51,w:'Address of the unit. Changes count only after SET EXECUTE.',i:[
    ip('IP ADDRESS','192.168.0.20','Network address of the unit.'),ip('SUBNETMASK','255.255.255.0','Subnet mask.'),ip('DEFAULT GATEWAY','192.168.0.1','Address of the router.'),
    ['HTTP PORT','1..65535','80','Port number for the web page (HTTP).',{note:NP+'. 443 is not possible either.'}],['HTTPS PORT','1..65535','443','Port number for the secure web page (HTTPS).',{note:NP+'. 80 is not possible either.'}],
    ['ROP PORT','49152..49299','49152','Port number for the remote panel.'],
    ['SET EXECUTE','','','Asks NO or YES. YES makes the unit use the network settings on this page.',{x:1,warn:'Without YES the old settings come back when you leave the menu.'}],
    ['WEB CONNECTION','HTTP|HTTPS','HTTP','How a computer connects to the unit.',{warn:'With HTTPS the network connection to AK-HRP1000, AK-HRP1005, AK-HRP1010, AK-HRP250 and AK-MSU1000 stops working.',p:[51,73]}],['MAC ADDRESS','','','Shows the MAC address.',{only:1}]]},
   {n:'NETWORK(2/2)',apply:1,p:51,w:'Tally over the network. Changes count only after SET EXECUTE.',i:[
    ['IP TALLY','','','Tally over the network (TSL protocol 5.0).',{h:1}],['INDEX NO','1..65534','1','The index number that the tally device sends.',{s:1,g:'IP TALLY',p:[51,64]}],['PORT','60000..65535','60000','Port number on which the tally comes in.',{s:1,g:'IP TALLY',note:'The menu table gives 60000 as the factory value, the web page chapter 62000.',p:[51,64]}],
    ['SET EXECUTE','','','Asks NO or YES. YES makes the unit use the settings on this page.',{x:1,warn:'Without YES the old settings come back when you leave the menu.'}]]},
   {n:'NTP SETTING',apply:1,p:52,w:'Time from a time server.',i:[
    ['NTP SERVER ADDRESS','','','Address of the time server.',{v:['192','168','0','123'].map(q=>['','0..255',q]),dot:1,note:'The menu table gives no factory address, the web page chapter gives 192.168.0.123.',p:[52,77]}],['NTP PORT','1..65535','123','Port number of the time server.',{warn:'Do not use a number that another function uses.'}],['TIME ADJUSTMENT INTERVAL','1..24h','1h','How often the unit asks for the time.'],
    ['SET EXECUTE','','','Asks NO or YES. YES makes the unit use the settings on this page.',{x:1}]]}]},
  {n:'VERSION',p:52,w:'Software versions.',i:[['SYSTEM','','','Version of the system software.',{only:1}],['MAIN FPGA','','','Version of the MAIN FPGA.',{only:1}],['RET FPGA','','','Version of the RET FPGA.',{only:1}],['USC FPGA','','','Version of the USC FPGA.',{only:1,f:'kit',note:'Only shown with the optional 4K board.'}]]},
  {n:'PM VIEW SETTING(1/2)',t:'PM VIEW SETTING 1',p:52,w:'What the status display shows, first page.',i:[show('CAMERA NO','the camera number'),show('SYSTEM MODE','the picture format'),show('SCENE FILE No','the number of the scene file'),show('SHUTTER','the shutter value'),show('ND FILTER','the name of the ND filter'),show('GAIN','the gain'),show('EXTENDER INFO','the extender'),show('IRIS','the F value'),show('IRIS LEVEL','the iris bar'),show('COLOR TEMP VALUE','the colour temperature'),show('IRIS MEMORY','the iris value in the camera memory')]},
  {n:'PM VIEW SETTING(2/2)',t:'PM VIEW SETTING 2',p:53,w:'What the status display shows, second page.',i:[show('TALLY INFO','the tally marks in the corners'),show('F.DROP','F.DROP','OFF'),show('ZOOM POSITION','the zoom position'),show('FOCUS POSITION','the focus position'),show('OPT_CAM','the strength of the optical signal at the camera'),show('OPT_CCU','the strength of the optical signal at the unit'),show('COLORIMETRY','the colour standard'),show('HDR','the HDR state'),show('G/L','the genlock state'),show('V-LOG','the V-LOG state')]},
  {n:'PM OPERATION STATUS',p:53,w:'Short messages on the monitor when someone changes something.',i:[
   ['STATUS DISPLAY TIME','0|2|4','4','How long the message stays.',{note:'The manual writes 0, 2 and 4 in the table and "approx. 4 seconds" on page 34.',p:[53,34]}],['MANUAL OPERATION STATUS','','','',{h:1}],
   op('MASTER GAIN','the gain changes'),op('SHUTTER','the shutter changes'),op('LENS EXTENDER','the lens extender changes'),op('FILTER','the filter changes'),op('SCENE FILE','the scene file changes'),op('REF LOAD','a reference file is loaded'),['AUTO OPERATION STATUS',oo,'ON','Shows a message for the automatic functions, such as white balance.',{p:[53,35]}]]},
  {n:'SYSTEM',p:54,w:'Factory reset and connection of the remote panel.',i:[
   ['INITIALIZE','','','Puts the menu lines back to the factory values.',{x:'YES: the menu lines are back at the factory values.',reset:1,note:'The manual shows the NO/YES question only for FACTORY INITIALIZE.'}],['FACTORY INITIALIZE','','','Puts the whole unit back to the factory state. It asks NO or YES.',{x:'YES: the whole unit is back in the factory state.',reset:1,warn:'This also clears the user names for the web page. During the reset the camera, remote panel and master setup unit have no control.',p:[54,59]}],
   ['ROP CONNECT SERIAL','','','Shows CONNECT when a remote panel is connected with the ROP cable, ------- when not.',{only:1}],['ROP CONNECT NETWORK','','','Shows CONNECT when a remote panel is connected over the network, ------- when not.',{only:1}]]},
  {n:'SD CARD',p:54,w:'Save and load settings with a memory card.',i:[
   ['DATA SAVE','','','Saves the settings to the memory card.',{x:1,note:'The manual does not show what appears after you press.'}],['DATA LOAD','','','Loads settings that were saved on the memory card.',{x:1,note:'The manual does not show what appears after you press.'}],
   ['CARD FORMAT','','','Formats the memory card.',{x:1,warn:'Formatting empties the card.',p:[54,10]}],['OSS LICENSE','YES|NO','NO','Writes the licence texts of the open source software to the card, as LICENSE.TXT.']]},
  {n:'ACCOUNT SETTING',p:54,w:'Accounts that let a remote panel connect over the network.',i:[
   ['LOAD','','','',{h:1}],['EXECUTE','','','Loads the accounts from the memory card. Make them first with the User Account Setup Software.',{s:1,x:1,g:'LOAD',p:[54,16]}],...[1,2,3].map(i=>['NO.'+i,'','','Shows account name '+i+' on the card.',{s:1,only:1,g:'LOAD'}]),
   ['DELETE','','','',{h:1}],['EXECUTE','','','Deletes the accounts with the list numbers you chose below.',{s:1,x:1,g:'DELETE'}],...[1,2,3].map(i=>['DELETE NO.'+i,'NONE|1..12','NONE','List number of an account to delete.',{s:1,g:'DELETE'}]),['LIST','','','Shows the accounts stored in the unit.',{only:1}]]},
  {n:'UPDATE',p:55,w:'New software from a memory card.',i:[['UPDATE','','','YES starts the update with the file on the memory card.',{x:1,note:'The lamp beside the card slot flashes during the update.'}]]}]}]};
 /* picture monitor displays, with the example values from the pictures on pages 26 to 33 */
 const L=(a,b,n=38)=>a+' '.repeat(Math.max(1,n-a.length-b.length))+b,mid=s=>' '.repeat(Math.max(0,Math.round((38-s.length)/2)))+s;
 M.pages=9;M.pmsay=['Iris display, with the example values from page 26. The marks in the corners are for the tally.','Status display, with the example values from page 27. Switch each item on or off in PM VIEW SETTING.','Status screen, with the example values from pages 28 to 33. Press USER 1 again for the next one.'];
 M.pm=(get,p)=>{const v=(n,s)=>get('/'+n)=='ON'?s:'',t=v('TALLY INFO','■')||' ';
  if(p==0){const e=Array(9).fill(''),two=get('IRIS SCALE')=='2STOP';return [L(t+v('CAMERA NO','C1'),t),...e,L(' '+v('IRIS MEMORY','MEM:F5.6'),v('IRIS','F4.8')+' '),v('IRIS LEVEL',mid(two?'---------+--*------':'C-----*----+---------O')),L(t,t)]}
  if(p==1)return [L(t+v('CAMERA NO','C1')+'       '+v('SYSTEM MODE','1080/59.94p'),t),L(' '+v('HDR','HDR')+'            '+v('SCENE FILE No','SCENE1'),v('SHUTTER','1500')+' '),L(' '+v('COLORIMETRY','BT.2020')+'  '+v('GAIN','12dB  -2.9dB'),v('ZOOM POSITION','Z00')+' '),L(' '+v('EXTENDER INFO','EX DZx2'),v('FOCUS POSITION','F00')+' '),' '+v('EXTENDER INFO','EX x2'),' '+v('F.DROP','F.DROP'),' '+v('V-LOG','V-LOG'),'','','',L('',v('OPT_CAM','OPT_CAM:■■■■■')+' '),L(' '+v('ND FILTER','ND:*****'),v('OPT_CCU','OPT_CCU:■■■■■')+' '),L(t+'              '+v('COLOR TEMP VALUE','15000K'),v('IRIS','CLOSE')+t)];
  const S=[[['HLG MODE','VAR'],['SDR MODE','VAR'],['HLG B.GAMMA','ON'],['HLG KNEE','ON'],['SDR CONV GAIN','0'],['SDR CONV POINT','0'],['SDR CONV SLOPE','0']],
   [['CAM No.','1'],...['BLACK SHADING','WHITE SHADING','FLARE','GAMMA','BLACK GAMMA','KNEE','WHITE CLIP','DRS SW','MATRIX','SHUTTER'].map(x=>[x,'OFF'])],
   [['GAMMA MODE','FLIKE1'],['M.GAIN','36dB'],['M.GAIN VAR','-2.9dB'],['DETAIL','OFF'],['SKIN TONE DETAIL','OFF'],['DC DETAIL','OFF'],['DC SKIN TONE DETAIL','OFF'],['ND FILTER','****'],['LENS EXTENDER','1.0'],['AUTO IRIS','OFF'],['SCENE FILE','SCENE0']],
   [['RETURN1','RET1'],['RETURN2','RET2']],[['HD SDI OUTPUT1',''],['HD SDI OUTPUT2',''],['','1080p-HDR'],['HD SDI OUTPUT3',''],['','1080p-HDR'],['HD SDI OUTPUT4',''],['','1080i']],[['HD TRUNK','HD TRUNK']],
   [['BUTTON ASSIGN',''],['   USER1',get('USER BUTTON1')],['   USER2',get('USER BUTTON2')],['HOURS CCU','****** H'],['CABLE OPEN',''],['CABLE SHORT',''],['CAM RECEIVE LEVEL','■■■■■'],['CCU RECEIVE LEVEL','■■■■■'],['VERSION','xx.xx-xxx-xx.xx']]][p-2];
  return [` ${p==6?'5-1':p-1}/7   -Status${p-1}-`,'',...S.map(([a,b])=>L(' '+a,b+' '))]}})();
