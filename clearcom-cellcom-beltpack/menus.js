/* Menu tree of the CEL-BP beltpack. Order, icons and lines follow the pictures on pages 118 to 134 of the CellCom manual; p is the page. */
window.CB={
 fresh:()=>({master:-4,contrast:63,limiter:-8,mlevel:65,mgate:8,batt:1,sig:0,alert:0,off:3,loud:0,mic:1,lock:0,tap:0,ptt:0,page:0}),
 LOUD:['NORM','LOUD','CUST'],
 M:{
  main:{p:[118,119],say:'Main menu. The two small buttons move, the large button chooses.',it:()=>[{i:'master',t1:'Master Level',go:'s:master'},{i:'tool',t1:'Settings',go:'settings'},{i:'hand',w:20,dx:0,y:3,t1:'Button Options',go:'buttons'},{i:'info',t1:'View Status',go:'status'},{i:'pages',t1:'Page Options',go:'pages'},{i:'exit',t1:'Exit Menu',back:1}]},
  settings:{p:[119,122,125,130],say:'Headphone, contrast, alarms, microphone and factory settings.',it:()=>[{i:'phones',t1:'Headphone Options',go:'phones'},{i:'contrast',t1:'Adjust Contrast',go:'s:contrast'},{i:'bell',t1:'Alarm Options',go:'alarm'},{i:'mic',t1:'Microphone Options',go:'micm'},{i:'factory',t1:'Set Factory Defaults',go:'factory'},{i:'exit',back:1}]},
  alarm:{p:[119,120,122],say:'Choose what warns you: a low battery, a weak signal, or a call. Each press on the last one steps through vibrate, beep, both and none.',it:d=>[{i:'batt',t1:'Low Battery Alarm',go:'lowbatt'},{i:'ant',t1:'Low Signal Alarm',go:'lowsig'},{i:['vib','beep','vibbeep','noalert'][d.alert],t1:['Vibra Call Alert','Beep Call Alert','VibraBeep Call Alert','No Call Alert'][d.alert],step:['alert',4],...(d.alert>1?{w:21,dx:0,y:3}:{})},{i:'exit',back:1}]},
  lowbatt:{p:[120,121],say:'Off, On 1 (warns when the batteries need charging) or On 2 (warns at the level that you set under Threshold). The box marks the setting in use.',box:'batt',it:()=>[{i:'belloff',t1:'Low Batt Alarm Off',set:0},{i:'bell1',t1:'Low Batt Alarm On 1',set:1},{i:'bell2',t1:'Low Batt Alarm On 2',set:2},{i:'bellthr',t1:'Low Batt Threshold',go:'s:thr'},{i:'exit',back:1}]},
  lowsig:{p:121,say:'On: you hear beeps when you are almost out of range. The box marks the setting in use.',box:'sig',it:()=>[{i:'bell',t1:'Low Signal Alarm On',set:0},{i:'belloff',t1:'Low Signal Alarm Off',set:1},{i:'exit',back:1}]},
  phones:{p:[122,123,124],say:'Level at which the headphone switches off, sidetone (your own voice), loudness and limiter. Press on the word to step through NORM, LOUD and CUST. LOUD also switches the limiter off.',it:d=>[{i:'off',x:4,t1:'Headphone Off Level',go:'offlev'},{i:'side',x:24,w:20,dx:0,t1:'Sidetone Level',go:'s:side'},{t:CB.LOUD[d.loud],x:45,w:26,t1:'Loudness - '+['Normal','Loud','Custom'][d.loud],step:['loud',3]},...(d.loud!=1?[{i:'lim',x:72,t1:'Headphone Limiter',go:'s:limiter'}]:[]),...(d.loud==2?[{t:'BASS',x:90,w:19,t1:'Bass Level',go:'s:bass'},{t:'TREB',x:109,w:19,t1:'Treble Level',go:'s:treb'}]:[{i:'exit',x:d.loud==1?72:91,back:1}])]},
  offlev:{p:123,say:'The headphone switches off below this level. The manual calls -70 dB the usual setting: always on.',box:'off',it:()=>[...['m6','m12','m18','m70'].map((i,n)=>({i,t1:'Off Level (dB)',set:n})),{i:'exit',back:1}]},
  micm:{p:[125,126],say:'Kind of microphone, its level and its noise gate.',it:()=>[{i:'mtype',t1:'Microphone Type',go:'mictype'},{i:'mlevel',t1:'Microphone Level',go:'s:mlevel'},{i:'mgate',t1:'MIC Noisegate',go:'s:mgate'},{i:'exit',back:1}]},
  mictype:{p:125,say:'Balanced dynamic, unbalanced dynamic or electret. The box marks the setting in use. Only the line of the middle one is in the picture; the others follow the text.',box:'mic',it:()=>[{i:'bal',t1:'Dynamic (Bal) Mic',set:0},{i:'unbal',t1:'Dynamic (UnBal) Mic',set:1},{i:'electret',t1:'Electret Mic',set:2},{i:'exit',back:1}]},
  status:{p:[126,127,128],say:'Facts about this beltpack and its radio link.',it:()=>[{i:'face',t1:'Role Information',go:'i:role'},{i:'ver',t1:'Beltpack Version',go:'i:ver'},{i:'idq',t1:'Beltpack ID',go:'i:id'},{i:'mask',t1:'RF Carrier Mask',go:'i:mask'},{i:'conn',t1:'Connection Info',go:'i:conn'},{i:'exit',back:1}]},
  buttons:{p:[131,132],say:'Key lock and the way the talk knobs latch. Press the large button to change the one that is highlighted.',it:d=>[{i:d.lock?'lockon':'lockoff',t1:'Keylock '+(d.lock?'On':'Off'),step:['lock',2]},{i:d.tap?'tap2':'tap1',w:20,dx:0,y:3,t1:(d.tap?2:1)+' Tap Latch',step:['tap',2]},...(d.pd?[{i:'ptt',t1:'Configure PTT Switch',go:'pttm'}]:[]),{i:'exit',back:1}]},
  pttm:{p:132,say:'Switches the PTT switch on or off. The manual says that only PD2202 beltpacks have this.',box:'ptt',it:()=>[{i:'ptton',t1:'PTT Switch Enabled',set:0},{i:'pttoff',t1:'PTT Switch Disabled',set:1},{i:'exit',back:1}]},
  factory:{p:130,say:'YES puts all settings back to the factory settings. NO leaves them alone.',it:()=>[{i:'no',t1:'No',back:1},{i:'yes',t1:'Yes',go:'warn'},{i:'exit',back:1}]},
  pages:{p:134,say:'Page Change Locked keeps the beltpack on the page it is on.',it:d=>[{i:d.page?'pglock':'pgok',t1:'Page Change '+(d.page?'Locked':'Allowed'),step:['page',2]},{i:'exit',back:1}]}
 },
 /* sliders: v text, f position 0 to 1, lo hi st range where the manual gives one */
 S:{
  master:{t:'Master Level',p:[118,133],lo:-12,hi:0,st:1,v:x=>x.toFixed(1)+'dB',say:'Overall volume: -12 to 0 dB.'},
  contrast:{t:'Adjust Contrast',p:130,lo:0,hi:100,st:1,v:x=>x+'%',say:'Contrast of the display.'},
  thr:{t:'Low Batt Threshold',p:121,fix:'13% Now at:56%',f:.26,say:'Battery level at which alarm On 2 warns you. The manual does not give the range of this slider, so it stays as in the picture.'},
  side:{t:'Sidetone Level',p:123,fix:'-16dB',f:.35,say:'How loudly you hear your own voice. The manual does not give the range of this slider, so it stays as in the picture.'},
  bass:{t:'Bass Level',p:124,fix:'Bass : 3dB',f:.68,say:'Less bass takes away hum. The manual does not give the range of this slider, so it stays as in the picture.'},
  treb:{t:'Treble Level',p:124,fix:'Treb : 6dB',f:.68,say:'Less treble takes away noise. The manual does not give the range of this slider, so it stays as in the picture.'},
  limiter:{t:'Limiter Level',p:[125,160],lo:-32,hi:16,st:1,v:x=>x+'dBu',say:'Loudest signal that may reach the headphone, in steps of 1. The range of -32 to +16 comes from page 160; page 124 says -6 to +16, but its picture shows -8.'},
  mlevel:{t:'Mic Level (dB)',p:126,lo:20,hi:65,st:5,v:x=>''+x,say:'Microphone gain: 20 to 65 dB in steps of 5. The factory setting is 55.'},
  mgate:{t:'Mic Noisegate Level',p:126,lo:0,hi:14,st:1,v:x=>''+x,say:'Keeps background noise out: 0 (off) to 14.'}
 },
 I:{
  role:{p:127,s:{k:'info',i:'face',t:'Role Information',l:[['Name: ANGLO',18,17],['Role No.: 701',18,25]]},say:'The name of the beltpack and its role number.'},
  ver:{p:127,s:{k:'info',i:'ver',t:'Clear-Com Beltpack',l:[['App Ver: 1K000i01',18,16],['DECT Ver:v20_k19',18,25]]},say:'The software in the beltpack.'},
  id:{p:127,s:{k:'info',i:'idq',t:'Beltpack ID (IPEI)',l:[['EMC',18,17],['PSN',54,17],['C',102,17],['01091',18,25],['0005108',54,25],['2',102,25]]},say:'The number that is unique to this beltpack: maker code, serial number and check digit.'},
  mask:{p:128,s:{k:'info',i:'mask',t:'RF Carrier Mask',l:[['Std Ext',42,16],['0x00000003E0',30,25]]},say:'The radio channels for the country, as a code.'},
  conn:{p:[128,129],s:{k:'text',l:[['RFPI: EIC  FPN/S  RPN',1,0],['1-00236-177-04-011',13,8],['Carr:27 Slot:4',1,16],['RS:46 E:00.0% B:196',1,24]]},say:'The radio link: antenna, carrier and time slot. RS is the signal (0 to 52), E the errors, B the raw battery level.'}
 },
 PG:{1:{l:['KATIE','LTCTL','MTRS'],pp:133},2:{l:['','',''],pp:0},3:{l:['WES','LTCTL','Lites'],pp:134}}
};
/* what the display shows for a place in the menu */
CB.view=(id,d,sel,pg)=>{if(id=='home')return {k:'main',p:pg,l:CB.PG[pg].l,n:'ANGLO'};if(id=='warn')return {k:'warn'};const [a,b]=id.split(':');if(a=='s'){const q=CB.S[b];return {k:'slide',t:q.t,v:q.fix||q.v(d[b]),f:q.f??(d[b]-q.lo)/(q.hi-q.lo)}}if(a=='i')return CB.I[b].s;const m=CB.M[id],it=m.it(d);return {k:'icons',it,sel,o:/^(alarm|lowbatt|lowsig)$/.test(id)||id=='micm'&&sel==2?4:1,t:it[sel]?.t1||'',box:m.box?it.findIndex(q=>q.set===d[m.box]):undefined}};
