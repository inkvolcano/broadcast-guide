/* Sony RCP-3100: working copy of the panel. Source: Operating Instructions 5-001-747-11 (1), 2018, p. 6 to 22. Shared by the guide page and menu.html. */
/* settings: [item number, name, [[sub number, name, kind, a, b, factory value, category, note]]]; kind: n = number, o = options, x = no range in the manual, i = shown only, r = start over */
const IPB=(v,c)=>[1,2,3,4].map((n,i)=>[n,'Block '+n,'n',0,255,v[i],c]),Q=['1/4','1/2','1/1'],OO=['OFF','ON'],DE=['Disable','Enable'];
const CFG=[
[1,'Connection mode (CNS)',14,[[0,'','o',['Legacy','Bridge','MCS'],0,0,'net']],'How the panel talks to the camera system. Restart all camera systems after a change.'],
[2,'IP address',14,IPB([192,168,1,1],'net'),'Network address of the panel, in four parts.'],
[3,'Subnet mask',14,IPB([255,255,255,0],'net'),'Subnet mask, in four parts.'],
[4,'Default gateway',14,IPB([192,168,1,254],'net'),'Address of the gateway, in four parts.'],
[5,'RCP number',14,[[0,'','n',0,96,0,'net']],'Number of this panel in the camera system.'],
[7,'Master IP address',14,IPB([0,0,0,0],'net'),'For MCS mode: address of the master device, in four parts.'],
[8,'Target IP address',14,IPB([0,0,0,0],'net'),'For Bridge mode: address of the CCU, in four parts.'],
[11,'Sound',15,[[1,'MASTER volume','n',0,99,50,'oth'],[2,'CALL sound','n',1,15,1,'oth','Press ON to hear the sound.'],[3,'CALL volume','n',0,99,50,'oth'],[4,'Button sound','n',1,2,1,'oth'],[5,'Button volume','n',0,99,50,'oth'],[6,'Knob sound','n',1,2,1,'oth'],[7,'Knob volume','n',0,99,50,'oth'],[8,'PREVIEW volume','n',0,99,50,'oth']],'Sounds of the panel and how loud they are.'],
[12,'LED brightness',15,[[1,'MASTER','n',1,99,50,'oth'],[2,'BACK LIGHT','n',1,99,1,'oth'],[3,'SW','n',1,99,50,'oth'],[4,'TALLY','n',1,99,50,'oth'],[5,'OTHER','n',1,99,50,'oth']],'Brightness of the lights on the panel.'],
[13,'Knob sensitivity',15,[[1,'IRIS','o',Q,0,0,'oth'],[2,'MASTER BLACK','o',Q,0,0,'oth'],[3,'WHITE','o',Q,0,1,'oth'],[4,'BLACK','o',Q,0,1,'oth']],'How much a turn of a knob changes the value.'],
[14,'Extend Call',15,[[1,'ON/OFF','o',OO,0,1,'oth'],[2,'Ext Time','n',1,60,3,'oth','In seconds.'],[3,'Mode','o',['Only Camera Call Extended','Not Own Call Extended','Always Extended'],0,1,'oth']],'Makes a call signal last longer.'],
[15,'Preview',15,[[1,'JOYSTICK','o',DE,0,1,'oth','Preview signal when you press the IRIS lever down.'],[2,'PREVIEW SW','o',DE,0,1,'oth','Preview signal with the PREVIEW button.'],[3,'RCP','o',OO,0,1,'oth','Preview signal on the EXT I/O connector.'],[4,'CCU','o',OO,0,1,'oth','Preview signal to the CCU.'],[5,'CNU S-BUS','o',OO,0,0,'oth','Preview signal to the CNU.']],'What gives a preview signal, and where it goes.'],
[20,'Date/Time',16,[...['Year','Month','Day','Hour','Minute','Second'].map((n,i)=>[i+1,n,'x',0,0,null,'','The manual gives no range or start value.']),[7,'Time Zone','n',-11,11,0,'']],'Date, time and time zone.'],
[50,'ALL Preset',16,[[1,'All settings except network','r',0,0,0,''],[2,'Network settings','r',0,0,0,''],[3,'All items','r',0,0,0,'']],'Goes back to the factory settings. Turn the knob to 0050 and press SAVE.'],
[90,'Version information',16,[[1,'APP','i',0,0,null,'','The software version. The knob and SAVE do not work here.'],[2,'PLD (SY)','i',0,0,null,'','The knob and SAVE do not work here.']],'Shows the versions of the software.'],
[99,'Web access',16,[[0,'','o',['Deny','Allow'],0,0,'net']],'Allows the web menu in a browser.']];
const cid=(i,s)=>i+'.'+s,FAC=()=>{const o={};for(const c of CFG)for(const s of c[3])o[cid(c[0],s[0])]=s[5];return o};
const CAT={};for(const c of CFG)for(const s of c[3])CAT[cid(c[0],s[0])]=s[6];
const GAINS=['-3','0','3','6'],NDS=['1','2','3','4','5'],CCS=['A','B','C','D','E'];
const FJ=['NO ASSIGN','AUTO KNEE','SKIN DETAIL','GATE (SKIN DETAIL CH1)','BLACK GAMMA','KNEE APERTURE','KNEE SATURATION','SATURATION','MONO COLOR','LOW KEY SATURATION','KNEE OFF','GAMMA OFF','DETAIL OFF','MATRIX OFF','LEVEL DEPEND OFF','CHROMA OFF','SD DETAIL OFF','SD MATRIX OFF','WHITE CLIP OFF','NOISE SUPPRESSION','ALAC','Digital Extender ×2','Digital Extender ×3','Digital Extender ×4','SEQ/ENC'];
/* jobs for BLACK GAMMA and SATURATION: name, what the knob changes, what ON switches */
const MJ=[['NO ASSIGN','',''],['BLACK GAMMA','BLACK GAMMA MASTER','BLACK GAMMA'],['GAMMA','GAMMA MASTER','GAMMA'],['MASTER FLARE','MASTER FLARE','FLARE'],['KNEE POINT','KNEE POINT MASTER','KNEE'],['KNEE SLOPE','KNEE SLOPE MASTER','KNEE'],['SATURATION','SATURATION','SATURATION'],['SKIN DETAIL (ch1 Level)','SKIN DETAIL 1 LEVEL','SKIN DETAIL 1'],['SD DETAIL','SD DETAIL LEVEL','SD DETAIL'],['MASTER WHITE GAIN','MASTER WHITE GAIN',''],['ZOOM','ZOOM','ZOOM/FOCUS ACTIVE'],['FOCUS','FOCUS','ZOOM/FOCUS ACTIVE'],['ZOOM/FOCUS CONTROL MODE','ZOOM/FOCUS CONTROL MODE','ZOOM/FOCUS ACTIVE'],['COLOR TEMPERATURE','COLOR TEMPERATURE',''],['WHITE BALANCE','WHITE BALANCE','']];
const S0=()=>({on:1,pa:1,para:0,im:1,cam:'on',test:0,bars:0,close:0,chr:0,std:0,k56:0,atw:0,awb:0,abb:0,fk:[0,0,0],tgt:'CCU',disp:0,menu:0,scene:1,store:0,fn:'SHUTTER',fon:{},nd:0,cc:1,filt:1,gain:1,num:1,asg:0,flare:0,ai:0,rel:0,call:0,pv:0,tally:'',net:'',cable:'g',alarm:'',ext:{},
 cfg:0,it:0,sub:0,v:null,run:FAC(),sav:FAC(),fj:['NO ASSIGN','NO ASSIGN','NO ASSIGN'],mj:['BLACK GAMMA','SATURATION'],sn:[],sc:[],sg:[],web:0,find:0,msg:'The panel controls camera 1. Press a button to try it.',p:[6]});
const FULL={SLS:'SLS',SHUTTER:'SHUTTER',ECS:'ECS',BG:'BLACK GAMMA',SAT:'SATURATION',DETAIL:'DETAIL'};
const cur=S=>{const c=CFG[S.it],s=c[3][S.sub];return{c,s,id:cid(c[0],s[0])}};
const showV=(s,v)=>v===null?'':s[2]=='r'?String(v).padStart(4,'0'):String(v);
const loadV=S=>{const{s,id}=cur(S);S.v=s[2]=='r'?0:S.run[id]};
const cfgMsg=S=>{const{c,s}=cur(S),n=s[1]?', '+s[1]:'',nr=String(c[0]).padStart(2,'0')+(s[0]?', '+s[0]:'');let t='Item '+nr+': '+c[1]+n+'. ';if(s[2]=='o')t+=(S.v===null?'Values: ':'Now '+S.v+', '+s[3][S.v]+'. Values: ')+s[3].map((o,i)=>i+' '+o).join(', ')+'.';else if(s[2]=='n')t+='Range '+String(s[3]).replace('-','−')+' to '+s[4]+'.';if(s[7])t=t.trim()+' '+s[7];if(s[2]=='r')t+=S.v==50?' Now press SAVE.':'Turn the adjustment knob to 0050 and press SAVE.';return t.replace(/ +/g,' ').trim()};
function say(S,t,...p){S.msg=t;S.p=p}
const EVT={
 camoff:S=>{S.cam='slow';S.cable='';say(S,'The camera has no power, so CAM PW blinks slowly. Press it to turn the camera on.',7,11)},
 camup:S=>{if(S.cam=='fast'){S.cam='on';S.cable='g';say(S,'The camera has started. CAM PW is lit.',7)}else say(S,'The camera is not starting up now.',7)},
 other:S=>{S.pa=S.para=S.im=0;S.asg=0;say(S,'Another panel has taken control. PANEL ACTIVE is off, so this panel only shows the state of the camera.',6,11)},
 filt:S=>{S.filt=0;say(S,'The camera has control of the filters. The ND and CC buttons are not lit.',8,9)},
 done:S=>{if(S.awb||S.abb){S.awb=S.abb=0;say(S,'The adjustment is finished. The lamp goes out.',7)}else say(S,'No automatic adjustment is running.',7)}};
const LOCK='This panel has no control of the camera. Press PANEL ACTIVE or PARA first.',MSGIM='IRIS/MB ACTIVE must be lit to change the iris or master black.';
function press(S,k){let m;
 if(k=='power'){const o=S.on;Object.assign(S,S0(),{on:o?0:1,sav:S.sav,run:{...S.sav},fj:S.fj,mj:S.mj,sn:S.sn,sc:S.sc,sg:S.sg});return S.on?say(S,'The panel has started again. Settings that were not stored with CONFIG are gone.',13):say(S,'The panel has no power. It has no power switch: power comes over a cable.',11,23)}
 if(!S.on)return say(S,'The panel has no power.',23);
 /* ---- situations ---- */
 if(EVT[k])return EVT[k](S);
 if(m=/^ta(\w*)$/.exec(k)){S.tally=m[1]=='0'?'':m[1];return say(S,{'':'No tally signal. The camera number is amber.',r:'Red tally: a black number on red.',g:'Green tally: a black number on green.',o:'Third tally: a black number on orange.',rg:'Two tally signals at once: the background is split into their colours.'}[S.tally],10)}
 if(m=/^cb(\w)$/.exec(k)){S.cable=m[1]=='0'?'':m[1];return say(S,{g:'CABLE green: reception is good.',y:'CABLE yellow: the reception level is low.',r:'CABLE red: the reception level is extremely low.','':'CABLE off: the camera is off, or the connection failed.'}[S.cable],11)}
 if(m=/^al(\w)$/.exec(k)){S.alarm=m[1]=='0'?'':m[1];return say(S,{r:'ALARM red: an error on the device that the panel controls.',g:'ALARM green: the panel is starting up.',y:'ALARM blinks yellow: an error on the panel, a USB device that it does not support, or a wrong time.','':'ALARM off: the panel works normally.'}[S.alarm],11)}
 if(m=/^ne(\w)$/.exec(k)){S.net=m[1]=='0'?'':m[1];return say(S,{l:'NETWORK on: connected to a control device.',f:'NETWORK blinks: it cannot find a control device.','':'NETWORK off: no camera network, or Legacy mode is used.'}[S.net],11)}
 if(m=/^ex(\w)$/.exec(k)){S.ext[m[1]]^=1;return say(S,{e:'EXT lights when the lens extender is used.',d:'D EXT lights when the digital extender is on.',f:'F DROP lights when the F-drop function is active.'}[m[1]],10)}
 /* ---- configuration mode ---- */
 if(k=='config'){
  if(S.web){S.web=0;S.find=0;return say(S,'You have taken control back from the web menu. The panel works again.',20)}
  if(S.cfg){S.cfg=0;S.sav={...S.run};return say(S,'The settings are stored and configuration mode is off.',13)}
  S.cfg=1;S.it=S.sub=0;S.asg=0;S.store=0;loadV(S);return say(S,'Configuration mode is on. '+cfgMsg(S)+' Choose an item with the MASTER GAIN buttons.',13,14)}
 if(S.cfg){const{c,s,id}=cur(S),P=c[2];
  if(k=='gu'||k=='gd'){S.it=Math.min(CFG.length-1,Math.max(0,S.it+(k=='gu'?1:-1)));S.sub=0;loadV(S);return say(S,cfgMsg(S),13,CFG[S.it][2])}
  if(k=='cu'||k=='cd'){if(c[3].length<2)return say(S,'This item has no sub items, so you do not need the CC buttons.',13);S.sub=Math.min(c[3].length-1,Math.max(0,S.sub+(k=='cu'?1:-1)));loadV(S);return say(S,cfgMsg(S),13,P)}
  if(m=/^k([ud])(10)?$/.exec(k)){const d=(m[1]=='u'?1:-1)*(m[2]?10:1);if(s[2]=='i')return say(S,'The knob does not work while version information shows.',16);if(s[2]=='x')return say(S,'The knob sets this value. The manual gives no range, so this copy leaves it blank.',16);
   const lo=s[2]=='n'?s[3]:0,hi=s[2]=='n'?s[4]:s[2]=='o'?s[3].length-1:50;S.v=S.v===null?0:Math.min(hi,Math.max(lo,S.v+d));return say(S,cfgMsg(S)+(s[2]!='r'&&S.v!==S.run[id]?' Press SAVE to apply it.':''),13,P)}
  if(k=='save'){if(s[2]=='i')return say(S,'SAVE does not work while version information shows.',16);if(s[2]=='x')return say(S,'SAVE applies the date and time. This copy leaves them blank.',16);
   if(s[2]=='r'){if(S.v!=50)return say(S,'Nothing happens. Turn the knob to 0050 first. This protects you against mistakes.',16);const f=FAC();for(const i in f)if(CAT[i]&&(s[0]==3||(s[0]==2)==(CAT[i]=='net')))S.run[i]=f[i];S.v=0;return say(S,s[1]+': back to the factory settings. The display goes back to 0000.',16)}
   if(S.v===null)return say(S,'Turn the knob first to choose a value.',13);S.run[id]=S.v;return say(S,'The setting is applied. Hold CONFIG to store it. If the panel restarts before that, the change is lost.',13)}
  if(k=='on'&&id=='11.2')return say(S,'The panel plays CALL sound '+S.v+'.',15);
  return say(S,'In configuration mode you cannot control the camera. Hold CONFIG to leave.',13)}
 if(S.web)return say(S,'The web menu has Configuration Mode on, so the panel does not control the camera. Hold CONFIG to take over.',20);
 /* ---- panel buttons ---- */
 if(k=='save')return say(S,'SAVE works in configuration mode. Hold CONFIG first.',8);
 if(k=='call'){S.call^=1;return say(S,S.call?'While you press CALL, the button lights, the call sound plays and the tally lamp of the camera or CCU changes. Press again here to let go.':'You let go of CALL.',11)}
 if(k=='panel'){if(S.pa)return say(S,'PANEL ACTIVE is lit already. This panel controls the camera.',11);S.pa=S.im=1;S.para=0;return say(S,'This panel controls the camera now. IRIS/MB ACTIVE lights too.',10,11)}
 if(k=='para'){if(S.pa&&!S.para)return say(S,'You turn PARA on from a panel that does not have PANEL ACTIVE. This panel has it.',6);S.para^=1;return say(S,S.para?'PARA is on. This panel controls the camera together with the active panel. Iris and master black are not included.':'PARA is off.',6)}
 if(k=='prev'){if(!S.run['15.2'])return say(S,'Preview with this button is turned off, in item 15, sub item 2.',15);S.pv^=1;return say(S,S.pv?'The panel gives a preview signal for as long as you hold PREVIEW. Press again here to let go.':'You let go of PREVIEW.',11)}
 if(/^asg|^num/.test(k)){if(S.run['1.0']!=2)return say(S,'RCP ASSIGN works only in MCS mode and PC Control mode. Set item 01 to 2, MCS, first. The panel is in '+['Legacy','Bridge'][S.run['1.0']]+' mode now.',10,14);
  if(k=='asg'){if(S.asg){S.asg=0;S.num=S.tmp;return say(S,'The panel is now assigned to camera '+S.num+'.',10)}S.asg=1;S.tmp=S.num;return say(S,'The camera number blinks. Turn RCP ASSIGN to choose, then hold it again.',10)}
  if(!S.asg)return say(S,'Hold RCP ASSIGN first, until the number blinks.',10);S.tmp=Math.min(96,Math.max(1,S.tmp+(k=='numu'?1:-1)));return say(S,'Camera '+S.tmp+' blinks. Hold RCP ASSIGN to confirm.',10)}
 if(k=='ov')return say(S,'You cannot use the OVERLAY button. It only shows the OVERLAY status of the camera or BPU.',7);
 if(/^(iris|coarse|sens|mb|lever|im|ai|rel)/.test(k)){
  if(k=='im'){if(S.im)return say(S,'IRIS/MB ACTIVE is lit already.',10);S.im=1;return say(S,'You can now change the iris and master black from this panel.',10)}
  if(k=='lever')return S.run['15.1']?say(S,'Pressing the lever down gives a preview signal.',10,15):say(S,'Preview with the lever is turned off, in item 15, sub item 1.',15);
  if(!S.im)return say(S,MSGIM,10);
  if(k=='ai'){S.ai^=1;return say(S,S.ai?'Automatic iris is on. With the lever you now fine-tune the reference value.':'You set the iris yourself, with the lever.',10)}
  if(k=='rel'){S.rel^=1;return say(S,S.rel?'Relative mode: the lever and the ring change the values from where they are now. The range is '+Q[S.run['13.1']]+' for the iris and '+Q[S.run['13.2']]+' for master black.':'Absolute mode: the place of the lever and the ring sets the value directly.',10)}
  if(k=='sens')return S.rel?say(S,'SENS does nothing in relative mode.',10):say(S,'SENS sets the open end of the lever. Set the closed end first, with COARSE.',10);
  if(k=='coarse')return say(S,S.rel?'COARSE changes the iris over a wider range than the lever.':'COARSE sets the closed end of the lever.',10);
  if(k=='iris')return S.close?say(S,'The iris is closed with CLOSE. Press CLOSE again to open it.',7):say(S,'The lever changes the iris. The display shows the F-number that the camera sends, so it is blank in this copy.',10);
  return say(S,'The ring changes master black. The display shows the value that the camera sends, so it is blank in this copy.',10)}
 if(!S.pa&&!S.para)return say(S,LOCK,6,11);
 const T=(f,a,b,...p)=>{S[f]^=1;say(S,S[f]?a:b,...p)};
 switch(k){
 case'campw':if(S.cam=='slow'){S.cam='fast';return say(S,'The CCU gives power to the camera. CAM PW blinks fast while it starts up.',7)}return say(S,S.cam=='fast'?'The camera is still starting up.':'CAM PW is lit: the camera has power. Choose "The camera has no power" below to try this button.',7);
 case'test':if(S.bars)return say(S,'BARS comes first. Press BARS to turn it off, then press TEST.',7);return T('test','The camera sends its test signal.','The test signal is off.',7);
 case'bars':S.bars^=1;S.test=0;if(S.bars&&/CAM|BPU/.test(S.tgt)){S.tgt='';S.menu=S.disp=0;return say(S,'Colour bars are on. CAM or BPU is no longer chosen for the menu.',7)}return say(S,S.bars?'The camera sends colour bars.':'Colour bars are off.',7);
 case'close':if(!S.im)return say(S,MSGIM,10);S.close^=1;return say(S,S.close?(S.ai?'The iris closes and the IRIS display shows CLS.':'The iris closes. With AUTO IRIS off, the IRIS display does not change.'):'The iris goes back to where it was.',7);
 case'chr':{const w=S.chr;S.chr=1;return say(S,w?'The CCU shows the next page of text. Hold the button to go to the last page.':'The CCU shows text in the picture. Each press shows the next page.',7)}
 case'std':return T('std','The camera is back in its standard state. Press again to undo.','The standard state is undone.',7);
 case'k56':return T('k56','The 5600K colour correction is on.','The 5600K colour correction is off.',7);
 case'atw':return T('atw','The camera follows the white balance all the time.','ATW is off.',7);
 case'awb':case'abb':{const n=k=='awb'?'white':'black';S[k]=(S[k]+1)%3;return say(S,['The lamp stops blinking.','The camera adjusts its '+n+' balance. The button stays lit until it is ready.','You stopped the adjustment, so the button blinks. Press again to stop the blinking.'][S[k]],7)}
 case'f1':case'f2':case'f3':{const i=k[1]-1;if(S.fj[i]=='NO ASSIGN')return say(S,'F'+k[1]+' has no job yet. Give it one in the web menu, on the Switch Assignment page.',17,21);S.fk[i]^=1;return say(S,'F'+k[1]+' switches '+S.fj[i]+(S.fk[i]?' on.':' off.'),21)}
 case'CAM':case'BPU':if(S.bars)return say(S,'You cannot choose '+k+' while BARS is on.',7);case'CCU':S.tgt=k;S.menu=S.disp=0;return say(S,'The menu buttons now work for the '+({CAM:'camera',BPU:'BPU',CCU:'CCU'})[k]+'.',7);
 case'disp':if(S.tgt=='CCU')return say(S,'DISP does not work when CCU is chosen.',7);if(!S.tgt)return say(S,'Choose CAM or BPU first.',7);S.disp^=1;return say(S,S.disp?'The picture shows the status of the '+(S.tgt=='CAM'?'camera':'BPU')+'.':'The status is hidden.',7);
 case'menu':if(!S.tgt)return say(S,'Choose CAM, BPU or CCU first.',7);S.menu^=1;return say(S,S.menu?'The menu of the '+(S.tgt=='CAM'?'camera':S.tgt)+' shows on its video output, not on the panel.':'The menu is closed.',7);
 case'selu':case'seld':case'sel':case'cancel':if(!S.menu&&!S.disp)return say(S,'Press MENU first.',7);return say(S,k=='sel'?'You choose the line at the cursor.':k=='cancel'?'You cancel the chosen item.':'The cursor in the menu moves.',7);
 case's1':case's2':case's3':case's4':case's5':S.scene=+k[1];if(S.store){S.store=0;return say(S,'The settings are saved in scene file '+k[1]+'. STORE goes out.',8)}return say(S,'The camera reads scene file '+k[1]+'.',8);
 case'store':S.store^=1;return say(S,S.store?'STORE blinks. Press the number of the scene file to save in, or STORE to cancel.':'Saving is cancelled.',8);
 case'SLS':case'SHUTTER':case'ECS':case'BG':case'SAT':case'DETAIL':{S.fn=k;const i={BG:0,SAT:1}[k];if(i===undefined||S.mj[i]==FULL[k])return say(S,k.length<4&&k!='BG'&&k!='SAT'||k=='SHUTTER'?'The display is now for '+k+'. Turn the knob to change it and press ON to switch it on or off.':'The knob, display and ON button now work for '+FULL[k]+'.',8);return say(S,FULL[k]+' now has the job '+S.mj[i]+', from the web menu.',8,22)}
 case'on':{const j=job(S);if(j&&!j[2])return say(S,'ON has no job here.',22);S.fon[S.fn]^=1;return say(S,(j?j[2]:S.fn)+(S.fon[S.fn]?' is on.':' is off.'),8)}
 case'ku':case'kd':case'ku10':case'kd10':{const j=job(S);return say(S,j&&!j[1]?'The knob has no job here.':'The knob changes '+(j?j[1]:S.fn)+'. The values depend on the camera, so this copy does not change the display.',8)}
 case'nu':case'nd':case'cu':case'cd':if(!S.filt){S.filt=1;return say(S,'The panel now has control of the filters. The buttons light.',8,9)}{const a=k[0]=='n'?'nd':'cc',n=S[a]+(k[1]=='u'?1:-1);S[a]=Math.min(4,Math.max(0,n));return say(S,a=='nd'?'ND filter '+NDS[S.nd]+'.':'CC filter '+CCS[S.cc]+'.',8,9)}
 case'gu':case'gd':S.gain=Math.min(3,Math.max(0,S.gain+(k=='gu'?1:-1)));return say(S,'Master gain '+GAINS[S.gain].replace('-','−')+' dB. '+(k=='gu'?'More gain gives a brighter picture.':'Less gain gives a darker picture.'),9);
 case'wr':case'wg':case'wb':return say(S,'This knob changes the '+{r:'red',g:'green',b:'blue'}[k[1]]+' signal in the white balance.',9);
 case'br':case'bg':case'bb':return say(S,'This knob changes the '+{r:'red',g:'green',b:'blue'}[k[1]]+' signal in the '+(S.flare?'flare balance.':'black balance.'),9);
 case'flare':return T('flare','The BLACK/FLARE knobs now set the flare balance.','The BLACK/FLARE knobs set the black balance.',9);
 }
}
const job=S=>{const i={BG:0,SAT:1}[S.fn];return i===undefined?(S.fn=='DETAIL'?['DETAIL','DETAIL','DETAIL']:0):MJ.find(m=>m[0]==S.mj[i])};
const setItem=(S,n,s)=>{S.cfg=1;S.it=Math.max(0,CFG.findIndex(c=>c[0]==n));S.sub=Math.max(0,CFG[S.it][3].findIndex(a=>a[0]==(s||CFG[S.it][3][0][0])));loadV(S);say(S,cfgMsg(S),13,CFG[S.it][2])};
/* lamps: colour, f = blinks slowly, F = blinks fast */
function lamps(S){const L={};if(!S.on)return L;const o=(k,v,c)=>{if(v)L[k]=c},fl=S.asg;
 o('panel',S.pa,'g');o('para',S.para,'y');o('im',S.im,'g');L.campw={on:'g',slow:'gf',fast:'gF'}[S.cam]||0;o('call',S.call,'r');if(S.find)L.call='rf';o('prev',S.pv,'w');
 for(const k of['test','bars','chr','k56','atw'])o(k,S[k],'w');o('close',S.close,'w');o('std',S.std,'t');L.awb=[0,'r','rf'][S.awb];L.abb=[0,'r','rf'][S.abb];S.fk.forEach((v,i)=>o('f'+(i+1),v,'w'));
 if(S.tgt)L[S.tgt]=S.tgt=='CCU'?'b':'w';o('disp',S.disp,'w');o('menu',S.menu,'w');if(S.scene){L['s'+S.scene]='w';L.scl='w'}o('store',S.store,'rf');
 if(S.cfg)L.config='w';if(S.web)L.config='wf';L[S.fn]='w';o('on',S.fon[S.fn],'w');if(S.filt||S.cfg)for(const k of['cu','cd'])L[k]='w';if(S.filt)L.nu=L.nd='w';o('flare',S.flare,'w');o('ai',S.ai,'w');o('rel',S.rel,'w');
 const st=(k,a,v)=>{if(a.length)L[k]=a.includes(v)?'g':'y'};if(!S.cfg){st('ln',S.sn,NDS[S.nd]);st('lc',S.sc,CCS[S.cc]);st('lg',S.sg,GAINS[S.gain])}
 if(S.net)L.net=S.net=='f'?'wf':'w';if(S.cable)L.cable=S.cable;if(S.alarm)L.alarm=S.alarm=='y'?'yf':S.alarm;for(const k in S.ext)if(S.ext[k])L['e'+k]='w';return L}
function disp(S){if(!S.on)return{adj:'',nd:'',cc:'',gain:'',iris:'',mb:'',num:'',tally:''};if(S.cfg){const{c,s}=cur(S);return{adj:showV(s,S.v),nd:'',cc:s[0]?String(s[0]):'',gain:String(c[0]).padStart(2,'0'),iris:'',mb:'',num:'',tally:''}}
 return{adj:S.fn=='SHUTTER'?'125':'',nd:NDS[S.nd],cc:CCS[S.cc],gain:GAINS[S.gain],iris:S.close&&S.ai?'CLS':'',mb:'',num:String(S.asg?S.tmp:S.num),tally:S.tally}}
/* seven segments: a b c d e f g */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcfgd','-':'g',A:'abcefg',B:'cdefg',C:'adef',D:'bcdeg',E:'adefg',L:'def',S:'afgcd'};
function seg(c,W,H,s,n){c.fillStyle='#07100a';c.fillRect(0,0,W,H);const h=H*.66,w=h*.5,t=h*.11,st=Math.min(w*1.55,W/n);s=String(s);let x=W-(W-st*n)/2-st*s.length+(st-w)/2,y=(H-h)/2;c.save();c.transform(1,0,-.1,1,H*.05,0);
 for(const ch of s){const o=SEG[ch.toUpperCase()]||'';c.fillStyle='#b4f53c';const H_=(yy)=>{c.beginPath();c.moveTo(x+t*.6,yy);c.lineTo(x+t,yy-t/2);c.lineTo(x+w-t,yy-t/2);c.lineTo(x+w-t*.6,yy);c.lineTo(x+w-t,yy+t/2);c.lineTo(x+t,yy+t/2);c.fill()},V_=(xx,y0)=>{const l=h/2;c.beginPath();c.moveTo(xx,y0+t*.6);c.lineTo(xx+t/2,y0+t);c.lineTo(xx+t/2,y0+l-t);c.lineTo(xx,y0+l-t*.6);c.lineTo(xx-t/2,y0+l-t);c.lineTo(xx-t/2,y0+t);c.fill()};
  for(const q of o)q=='a'?H_(y):q=='g'?H_(y+h/2):q=='d'?H_(y+h):q=='b'?V_(x+w,y):q=='c'?V_(x+w,y+h/2):q=='f'?V_(x,y):V_(x,y+h/2);x+=st}c.restore()}
/* camera number: dots, 5 x 7 per figure */
const DOT={0:'01110100011001110101110011000101110',1:'00100011000010000100001000010001110',2:'01110100010000100010001000100011111',3:'11111000100010000010000011000101110',4:'00010001100101010010111110001000010',5:'11111100001111000001000011000101110',6:'00110010001000011110100011000101110',7:'11111000010001000100010000100001000',8:'01110100011000101110100011000101110',9:'01110100011000101111000010001001100'};
function drawNum(c,W,H,S){const d=disp(S),t=d.tally,A={r:'#ff2a1c',g:'#25d65a',o:'#ff8a1c'};c.fillStyle='#0a0605';c.fillRect(0,0,W,H);if(t)[...t].forEach((k,i)=>{c.fillStyle=A[k];c.fillRect(W*.05+W*.9*i/t.length,H*.05,W*.9/t.length,H*.9)});const s=d.num,n=s.length,p=Math.min(W/(n*6+1),H/9),x0=(W-(n*6-1)*p)/2,y0=(H-7*p)/2;c.fillStyle=t?'#0a0605':'#ffa524';[...s].forEach((ch,i)=>[...DOT[ch]].forEach((b,j)=>{if(b=='1'){c.beginPath();c.arc(x0+(i*6+j%5+.5)*p,y0+((j/5|0)+.5)*p,p*.43,0,7);c.fill()}}))}
const WIN={adj:4,nd:1,cc:1,gain:3,iris:3,mb:4};
if(typeof module!='undefined')module.exports={S0,press,lamps,disp,CFG,FAC,CAT,setItem,FJ,MJ,EVT,cid};
