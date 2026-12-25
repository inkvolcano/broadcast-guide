/* RED ONE: working copy of the menus and of the status display on the back. The settings are in menus.js.
   Pictures of the screens: operation guide 955-0001 v31.6.16, p. 24, 28, 34-114 and 118-160. */
{const F='"Open Sans",Tahoma,Verdana,Arial,sans-serif';
/* status display on the back, p. 24. j = state as text */
window.ONE_LCD=(c,W,H,j)=>{const z=j?JSON.parse(j):{on:1,tc:'T 07:33:38:00',iso:'320',fps:'23.98',wb:'5600',sh:'1/48',med:'97',pw:'97',res:'4K2:1',lk:'INT'},u=W/100,ink='#5d6b62',bg='#c3cfca';c.setTransform(1,0,0,1,0,0);c.fillStyle=z.on?bg:'#8f9a95';c.fillRect(0,0,W,H);if(!z.on)return;c.textBaseline='middle';
 const t=(s,x,y,h,a='left',col=ink,mw)=>{c.fillStyle=col;c.font=`700 ${h*u}px Arial,sans-serif`;c.textAlign=a;c.fillText(s,x*u,y*u,mw?mw*u:undefined)};
 c.fillStyle=ink;c.fillRect(1*u,1*u,98*u,12*u);
 if(z.two){t(z.two[0],50,7.4,10,'center',bg,94);z.two.slice(1).forEach((s,i)=>t(s,50,20+i*9.5,8,'center',ink,94));return}
 t(z.tc,50,7.4,11,'center',bg,95);t('I',5,17,5);t(z.iso,9,19,9,'left',ink,22);t(z.fps,49,19,9,'center');t('tc',69,17.5,5);t(z.lk,96,19,9,'right');t(z.wb,2,32,9.4,'left',ink,22);t('o',25,28,4.4);
 {const [a,b]=z.sh.includes('/')?z.sh.split('/'):['',z.sh];if(a)t(a+'/',3,40,4.6);t(b,a?9:3,44,9,'left',ink,20)}
 c.fillStyle=ink;c.fillRect(30*u,25*u,37*u,8*u);t('Media',39.5,29.4,5.6,'center',bg);t('Power',57.5,29.4,5.6,'center',bg);c.strokeStyle=ink;c.lineWidth=.4*u;c.strokeRect(30*u,25*u,18.6*u,23*u);c.strokeRect(48.6*u,25*u,18.4*u,23*u);t(z.med,39.3,40.5,9,'center',ink,16);t(z.pw,57.8,40.5,9,'center',ink,16);t(z.res,96,32,9,'right',ink,26);t('RAW',96,43.5,9.6,'right')};

window.RedOne=(D)=>{
const IX=new Map,GO={};
const walk=(l,par,path)=>l.forEach(n=>{n.path=path?path+'/'+n.n:n.n;n.par=par;IX.set(n.path,n);for(const g of [].concat(n.go||[]))GO[g]=n;if(n.kids)walk(n.kids,n,n.path)});walk(D,null,'');
const kids=n=>n.kids;
const start=()=>{const v={};for(const n of IX.values()){if(n.chk)v[n.path+'?']=n.on?1:0;if(n.d!==undefined)v[n.path]=typeof n.d=='function'?n.d({o:{mx:0}}):n.d}return{on:1,m:null,i:0,ed:0,v,dlg:null,rec:0,play:0,med:'ok',reel:1,clip:3,t:33*60*30,msg:'This works like the picture on a viewfinder, LCD or monitor. Press SENSOR, VIDEO or SYSTEM to open a menu.',mp:20,key:{A:'SENSOR/SENSITIVITY',B:'SENSOR/SHUTTER',C:'SENSOR/COLOR TEMP'},o:{mx:0,media:'RED-DRIVE',sd:1,tc:0,gen:0,two:0},err:'',last:'SYSTEM',mag:0,look:0,prof:0}};
const val=(S,p)=>S.v[p],on=(S,p)=>!!S.v[p+'?'],optsOf=(S,n)=>typeof n.opts=='function'?n.opts(S):n.opts;
const shown=(S,m)=>kids(m).filter(n=>!n.when||n.when(S));
const fps=S=>+val(S,'SYSTEM/PROJECT/CONFIGURE/TIME BASE'),q=S=>val(S,'SYSTEM/PROJECT/CONFIGURE/QUALITY'),res=S=>val(S,'SYSTEM/PROJECT/CONFIGURE/RESOLUTION');
/* tables on p. 80 and 81: highest project time base for each medium */
const TB={'REDCODE 28':{'2K 2:1':[60,60,60,60],'2K 16:9':[60,60,60,60],'2K ANA':[60,60,60,60],'3K 2:1':[50,60,60,60],'3K 16:9':[30,50,50,50],'3K ANA':[60,60,60,60],'4K 2:1':[25,30,30,30],'4K HD':[25,30,30,30],'4K 16:9':[25,30,30,30],'4K ANA':[30,30,30,30],'4.5K WS':[25,30,30,30]},'REDCODE 36':{'2K 2:1':[60,60,60,60],'2K 16:9':[60,60,60,60],'2K ANA':[60,60,60,60],'3K 2:1':[30,30,50,60],'3K 16:9':[30,30,50,50],'3K ANA':[50,60,60,60],'4K 2:1':[25,30,30,30],'4K HD':[0,25,30,30],'4K 16:9':[0,25,25,30],'4K ANA':[25,30,30,30],'4.5K WS':[0,30,30,30]},'REDCODE 42':{'2K 2:1':[0,60,60,60],'2K 16:9':[0,60,60,60],'2K ANA':[0,60,60,60],'3K 2:1':[0,30,30,30],'3K 16:9':[0,30,30,30],'3K ANA':[0,30,30,30],'4K 2:1':[0,25,25,25],'4K HD':[0,25,25,25],'4K ANA':[0,25,25,25],'4.5K WS':[0,25,25,25]}};
const MED=['REDFLASH 8GB','REDFLASH 16GB','RED-DRIVE','RED-RAM / REDMAG'];
/* 1 = valid, 0 = too fast for the medium, -1 = the guide gives no value */
const valid=S=>{const r=TB[q(S)][res(S)];return r?+(Math.round(fps(S))<=r[MED.indexOf(S.o.media)]):-1};
const box=(S,n)=>n&&n.box&&(!n.chk||on(S,n.path))?n:null;
const say=(S,m,p)=>{S.msg=m;S.mp=p||0};
const tell=(S,n)=>say(S,`${n.n}: ${n.what}${n.box&&optsOf(S,n)?.length>1?' Twist the joystick to change it.':''}`,[].concat(n.p).join(', '));
const open=(S,m)=>{S.m=m.path;S.i=0;S.ed=0;S.last=m.path;const l=shown(S,m);const f=l.findIndex(n=>n.first);if(f>0)S.i=f;tell(S,l[S.i])};
const cur=S=>S.m?shown(S,IX.get(S.m))[S.i]:null;
const close=S=>{S.m=null;S.ed=0};
const dlg=(S,d)=>{S.dlg={...d,i:0};if(d.say)say(S,d.say,d.p)};
const noSD=t=>({c:'#e0201a',h:t||'No media present.\nUnable to export profile.',x:'Please attach a SD card\nand try again.',b:['OK'],say:'Put an SD card in the slot on the left side first.',p:'127, 129'});
const ACT={
 awb:S=>{say(S,'The camera measures the middle 25% of the picture and calculates the white balance and the tint. This copy has no picture to measure, so the values stay as they are.','40')},
 tungsten:S=>{S.v['SENSOR/COLOR TEMP/MANUAL WB']='3200°K';S.v['SENSOR/COLOR TEMP/TRIM/TINT']='0';say(S,'White balance is now 3200 K. The tint goes back to zero.','40, 41')},
 daylight:S=>{S.v['SENSOR/COLOR TEMP/MANUAL WB']='5600°K';S.v['SENSOR/COLOR TEMP/TRIM/TINT']='0';say(S,'White balance is now 5600 K. The tint goes back to zero.','40, 41')},
 lookclear:S=>{reset(S,'VIDEO/VIDEO/');dlg(S,{c:'#19e01e',h:'Successfully Restored Settings.',x:"'look' settings restored to Factory Default Values",b:['OK'],say:'Color, gain, tone and FLUT are back at their factory values.',p:'53, 106'})},
 lookexp:S=>S.o.sd?dlg(S,{c:'#19e01e',h:'Export Successful.',x:`The profile was saved as:\n/sdmc/PROFILES/PROFILE_${S.look++}.RLK`,b:['OK'],say:'The look is on the SD card. You can import it on another camera.',p:'54, 127'}):dlg(S,noSD()),
 userexp:S=>S.o.sd?dlg(S,{c:'#19e01e',h:'Export Successful.',x:`The profile was saved as:\n/sdmc/PROFILES/PROFILE_${S.prof++}.RPF`,b:['OK'],say:'The user profile is on the SD card.',p:'93, 94, 128'}):dlg(S,noSD()),
 projsave:S=>S.o.sd?dlg(S,{c:'#19e01e',h:'Export Successful.',x:'The profile was saved as:\n/sdmc/PROFILES/PROFILE_0.RPC',b:['OK'],say:'The project settings are on the SD card.',p:'78, 79'}):dlg(S,noSD()),
 userclear:S=>say(S,'This removes the user profile from the memory of the camera. The guide does not show what the camera reports afterwards.','93'),
 view:S=>dlg(S,{view:1,b:['OK'],say:'All project settings in one screen. OK closes it.',p:'78'}),
 unmount:S=>{if(S.med=='none')return say(S,'There is no medium in the camera.','124');S.med='x';close(S);say(S,'The medium is closed safely. The screen shows Safe to Remove and the display on the back MEDIA X. Now you can take it out.','76, 124, 125')},
 format:S=>{if(S.med=='x'||S.med=='none')return dlg(S,{c:'#d0201a',h:'The Magazine Formatting Failed.',x:'The active drive (INTERNAL) is unmounted.\nPlease re-connect to Format.',b:['OK'],say:'The medium is not connected. Connect it again.',p:'160'});
  if(S.med=='raw')return doFormat(S);dlg(S,{h:'The Digital Magazine is not empty!',x:'The magazine currently contains 2 clips.\nRe-formatting the magazine will permanently erase these clips.\n\nDo you wish to format this magazine?',b:['CANCEL','FORMAT'],ok:{FORMAT:'fmt2'},say:'The camera asks this only when there are clips on the medium. Formatting erases everything.',p:'122'})},
 fmt2:S=>doFormat(S),
 shade:S=>S.mag?dlg(S,{c:'#d0201a',h:'Calibration Failed',x:'Exit Magnify mode\nand try again.',b:['OK'],say:'Switch Magnify off first.',p:'158'}):S.med!='ok'?dlg(S,{c:'#d0201a',h:'No digital magazine present.\nUnable to calibrate.',x:'Attach a formatted a CF card or Red Drive\nand try again.',b:['OK'],say:'The camera needs a formatted medium for this.',p:'158'}):dlg(S,{h:'',x:"You are about to modify the camera's factory calibration. You should\ntake this step only when advised to do so by a factory representative.\n\nBefore continuing, make sure the lens cap is securely in place.\n\nThe sensor must remain unexposed to light\nfor the duration of this process.",b:['OK','CANCEL'],ok:{OK:'shade2'},say:'Put a cap on the lens so that no light reaches the sensor. Then choose OK.',p:'103, 104'}),
 shade2:S=>dlg(S,{seq:['BLACK SHADING: SAMPLING SENSOR...','CALIBRATION: ANALYZING SENSOR (88)...','BLACK SHADING: ANALYZING...','BLACK SHADING: MERGING...','BLACK SHADING: CALCULATING CORRECTIONS...','BLACK SHADING: WRITING...','BLACK SHADING: INSTALLING...'],t:0,then:{c:'#149a22',h:'Black Shading Calibration was\nsuccessful.',x:'Please reboot the camera for the\nnew settings to take effect.',b:['OK'],say:'Restart the camera now.',p:'105'},say:'On the camera the first part takes about 2 minutes and the last part about 3 minutes. Here it goes faster.',p:'104, 105'}),
 shadeback:S=>dlg(S,{h:'',x:"You are about to delete your owner-created black shading\nadjustment, and restore the camera's factory calibration.",b:['OK','CANCEL'],ok:{OK:'shadeback2'},say:'This removes your own black shading.',p:'105'}),
 shadeback2:S=>dlg(S,{c:'#149a22',h:'Restore complete.',x:'The user-created black shading adjustments\nhave been removed.\n\nPlease restart the camera to apply\nthe factory-supplied calibration.',b:[],say:'Switch the camera off and on again.',p:'105, 106'}),
 rlook:S=>ACT.lookclear(S),
 ruser:S=>{reset(S,'SYSTEM/SETUP/PREFERENCES/');dlg(S,{c:'#19e01e',h:'Successfully Restored Settings.',x:"'user' settings restored to Factory Default Values",b:['OK'],say:'All user preferences are back at their factory values. Some need a restart.',p:'106'})},
 rsys:S=>{reset(S,'');dlg(S,{c:'#19e01e',h:'Successfully Restored Settings.',x:"'system' settings restored to Factory Default Values",b:['OK'],say:'All settings of the camera are back at their factory values. A restart may be needed.',p:'107'})},
 update:S=>S.o.sd?dlg(S,{h:'',big:1,x:'A software update is available for your system.\n\nWould you like to upgrade?',b:['Upgrade','Later'],ok:{Upgrade:'update2'},say:'The camera shows this when it finds the folder UPGRADE on an SD card, a medium or a USB memory device.',p:'107, 118'}):say(S,'The camera finds no newer firmware. Put the folder UPGRADE on an SD card, a medium or a USB memory device.','117, 118'),
 update2:S=>dlg(S,{h:'Performing System Upgrade.',x:'This may take several minutes.\n\nDo not power-down during this process.',bar:1,b:[],t:0,wait:4,then:{c:'#149a22',h:'Upgrade Complete.',x:'Power-cycle the camera to continue.',b:[],say:'Switch the camera off and on again. Then do a black shading calibration.',p:'118'},say:'On the camera this takes about 5 minutes.',p:'118'}),
 log:S=>S.med=='ok'?dlg(S,{c:'#19c21e',h:'',xc:1,x:'Camera LOG file successfully written to\nthe attached media.',b:['OK'],say:'RED support can use this file to find a problem.',p:'107'}):dlg(S,{c:'#19c21e',h:'',xc:1,x:'Camera LOG file NOT written\nAttach media and retry.',b:['OK'],say:'Connect a medium and try again.',p:'108'}),
 clock:S=>dlg(S,{c:'#149a22',h:'System clock reset.',x:'Power-cycle the camera to continue.',b:[],say:'The new date and time work after a restart.',p:'110'}),
 set:S=>{close(S);say(S,'The area is stored. The menu closes and the camera works normally again.','90')}
};
const doFormat=S=>dlg(S,{h:'',x:'Formatting the INTERNAL digital magazine...',bar:1,b:[],t:0,wait:3,fin:'fmtok',then:{c:'#19c21e',h:'',sub:'The digital magazine is ready for immediate use.',x:'The Magazine was Successfully Re-formatted.',xc:1,b:['OK'],say:'The medium is empty and ready. The camera gave it the reel number and your camera letter.',p:'121, 123'},say:'A card or REDMAG takes 10 to 15 seconds on the camera, a RED-DRIVE less than a minute.',p:'120, 121'});
const lookx=ACT.lookexp,userx=ACT.userexp,projx=ACT.projsave;ACT.lookexp=S=>{lookx(S);if(S.o.sd)S.v['VIDEO/VIDEO/LOOK/IMPORT']='PROFILE_'+(S.look-1)};ACT.userexp=S=>{userx(S);if(S.o.sd)S.v['SYSTEM/SETUP/PREFERENCES/USER PROFILE/IMPORT']='PROFILE_'+(S.prof-1)};ACT.projsave=S=>{projx(S);if(S.o.sd){S.proj=1;S.v['SYSTEM/PROJECT/STATUS/RECALL']='PROFILE_0'}};
ACT.fmtok=S=>{S.med='ok';S.clip=1;const r=S.fmtn;S.reel=r?+r:Math.min(999,S.reel+1);S.fmtn=0;S.pct=100;S.v['SYSTEM/MEDIA/CHANGE/REEL #']=String(S.reel)};
const reset=(S,pre)=>{for(const n of IX.values())if(n.path.startsWith(pre)){if(n.chk)S.v[n.path+'?']=n.on?1:0;if(n.d!==undefined)S.v[n.path]=typeof n.d=='function'?n.d(S):n.d}if(!pre)S.key={A:'SENSOR/SENSITIVITY',B:'SENSOR/SHUTTER',C:'SENSOR/COLOR TEMP'}};
const twist=(S,d)=>{if(S.dlg)return;if(!S.m){if(S.play){S.clipSel=Math.max(1,(S.clipSel||S.clip-1)+d);say(S,'In playback, twisting the joystick goes to another clip.','18');return}return}const n=box(S,cur(S));if(!n){const c=cur(S);if(c&&c.chk&&c.box)say(S,`Press the joystick first to check ${c.n}.`,[].concat(c.p).join(', '));return}
 const o=optsOf(S,n);let i=o.indexOf(S.v[n.path]);if(i<0)i=0;i=Math.max(0,Math.min(o.length-1,i+d));S.v[n.path]=o[i];after(S,n);if(!n.quiet)tell(S,n)};
const after=(S,n)=>{const p=n.path;if(p=='VIDEO/VIDEO/TONE/DEFINE')for(const a of 'XY')S.v['VIDEO/VIDEO/TONE/TOE '+a]=S.v[p]=='TOE'?'25':'--';if(p=='SYSTEM/PROJECT/CONFIGURE/RESOLUTION'&&fps(S)>30&&/^4/.test(res(S)))S.v['SYSTEM/PROJECT/CONFIGURE/TIME BASE']='29.97';
 for(const k of ['FRAMERATE','END RATE']){const m=IX.get('SENSOR/VARISPEED/'+k),o=optsOf(S,m);if(!o.includes(S.v[m.path]))S.v[m.path]=o.at(-1)}
 if(/ZEBRA/.test(p)){const b=p.replace(/\/[^/]*$/,'');const lo=+S.v[b+'/LO IRE'],hi=+S.v[b+'/HI IRE'];if(lo>=hi)S.v[/LO/.test(p)?b+'/HI IRE':b+'/LO IRE']=String(/LO/.test(p)?lo+1:hi-1)}
 if(p.startsWith('SENSOR/TIME LAPSE/SPEED'))0};
const push=S=>{if(S.dlg)return dlgOK(S);if(!S.m)return say(S,'Press SENSOR, VIDEO or SYSTEM to open a menu.','20');const n=cur(S);if(n.kids)return open(S,n);
 if(n.chk){const p=n.path+'?';S.v[p]=S.v[p]?0:1;
  if(n.path=='SENSOR/VARISPEED/RAMP'&&S.v[p])S.v['SENSOR/VARISPEED/VARISPEED?']=1;if(n.path=='SENSOR/VARISPEED/VARISPEED'&&!S.v[p])S.v['SENSOR/VARISPEED/RAMP?']=0;
  if(n.path=='VIDEO/VIEWFINDER/OPEN GATE'&&S.v[p]&&(fps(S)>25.5||on(S,'SENSOR/VARISPEED/VARISPEED'))){S.v[p]=0;return say(S,'Open Gate works only with a project time base of 23.98, 24.00 or 25.00, and not in Varispeed.','70')}
  tell(S,n);return}
 if(n.act){if(n.reel)S.fmtn=S.v[n.reel];return ACT[n.act](S)}
 if(n.pick)return say(S,n.pick,[].concat(n.p).join(', '));S.ed=S.ed?0:1};
const up=S=>{if(S.dlg||!S.m)return;const m=IX.get(S.m);S.ed=0;if(m.leave){close(S);return say(S,'This screen closes the menu. You cannot go back to the menu from here.','89')}if(!m.par)return close(S),say(S,'The menu is closed.','20');S.m=m.par.path;S.i=shown(S,m.par).indexOf(m);tell(S,m)};
const move=(S,d)=>{if(S.dlg){const n=S.dlg.b.length;if(n)S.dlg.i=(S.dlg.i+d+n)%n;return}if(!S.m)return;const l=shown(S,IX.get(S.m));S.i=(S.i+d+l.length)%l.length;S.ed=0;tell(S,cur(S))};
const dlgOK=S=>{const d=S.dlg;if(!d.b.length)return d.seq||d.wait?0:say(S,'Press the POWER switch to restart the camera.','21');const b=d.b[d.i];S.dlg=null;if(d.ok?.[b])return ACT[d.ok[b]](S);if(d.err)S.err='';say(S,d.b.length>1&&!/OK/.test(b)?'Cancelled.':'The message is closed.',d.p)};
const recKey=S=>{if(!S.on||S.dlg)return;if(S.play){S.play=0}if(S.rec==1){S.rec=0;S.clip++;S.pct=Math.max(3,(S.pct||97)-2);say(S,'Recording stopped. The next clip gets the next number.','35');return}
 if(S.med!='ok'){S.err=S.med=='raw'?'NO_MEDIA_PATH':'NO_DIGMAG';return say(S,S.med=='raw'?'The medium is not formatted. Format it first.':'The camera finds no medium. Connect one, or format it.','13, 159')}
 S.err='';close(S);S.rec=1;S.rt=0;say(S,'The camera records. The timecode and the REC light turn red. Press again to stop.','13, 35')};
const FN={'Record':recKey,'Magnify':S=>{if(S.rec)return say(S,'Magnify is not available during recording.','25');S.mag^=1;say(S,S.mag?'1:1 Focus Check: the middle of the picture, enlarged. Press again to go back.':'The whole picture again.','17, 25')},'Auto WB':ACT.awb,
 'Color':S=>{const p='VIDEO/VIEWFINDER/FALSE COLOR';S.v[p]='EXPOSURE';S.v[p+'?']=S.v[p+'?']?0:1;say(S,'False color Exposure is '+(S.v[p+'?']?'on: purple is too dark, red is clipped.':'off.'),'57, 95')},
 'View RAW':S=>{const p='VIDEO/VIEW';S.v[p]=S.v[p]=='RAW'?'REDcolor':'RAW';say(S,'View is now '+S.v[p]+'.','52, 95')},'Meter':S=>flip(S,'VIDEO/VIEWFINDER/METERS/ASSISTS','The assist meter'),'Ramp':S=>say(S,'Starts the speed ramp, when RAMP is on in the menu VARISPEED.','47, 95'),
 'Timelapse':S=>flip(S,'SENSOR/TIME LAPSE/ENABLE','Time-lapse'),'Zebra 1':S=>flip(S,'VIDEO/VIEWFINDER/ZEBRAS/ENABLE 1','Zebra 1'),'Zebra 2':S=>flip(S,'VIDEO/VIEWFINDER/ZEBRAS/ENABLE 2','Zebra 2'),
 '+ Volume 1':S=>vol(S,1,1),'- Volume 1':S=>vol(S,1,-1),'+ Volume 2':S=>vol(S,2,1),'- Volume 2':S=>vol(S,2,-1),'+ ISO':S=>stepv(S,'SENSOR/SENSITIVITY/ISO RATING',1),'- ISO':S=>stepv(S,'SENSOR/SENSITIVITY/ISO RATING',-1),'+ Shutter':S=>stepv(S,'SENSOR/SHUTTER/SPEED',1),'- Shutter':S=>stepv(S,'SENSOR/SHUTTER/SPEED',-1),
 'Unmount':ACT.unmount,'Multi':S=>{const p='VIDEO/VIEWFINDER/FALSE COLOR',o=['EXPOSURE','FOCUS','VIDEO'];if(!S.v[p+'?']){S.v[p+'?']=1;S.v[p]=o[0]}else{const i=o.indexOf(S.v[p]);if(i==2)S.v[p+'?']=0;else S.v[p]=o[i+1]}say(S,'Goes through the false color settings.','95')}};
const flip=(S,p,n)=>{S.v[p+'?']=S.v[p+'?']?0:1;say(S,n+' is '+(S.v[p+'?']?'on.':'off.'),'95')},stepv=(S,p,d)=>{const n=IX.get(p),o=optsOf(S,n);S.v[p]=o[Math.max(0,Math.min(o.length-1,o.indexOf(S.v[p])+d))];say(S,n.n+' is now '+S.v[p]+'.','95')},vol=(S,c,d)=>{if(S.v['SYSTEM/SOUND/REC ENABLE/CHANNEL '+c]!='MIC')return say(S,'This works only when the channel is set to microphone.','95');stepv(S,'VIDEO/AUDIO/CH '+c+'/MICROPHONE',d)};
const roots={SENSOR:'SENSOR',VIDEO:'VIDEO',SYSTEM:'SYSTEM'};
const press=(S,k)=>{
 if(k=='POWER'){if(S.on){S.on=0;close(S);S.dlg=null;S.rec=S.play=0;say(S,'The camera is off. Press POWER once to switch it on.','21, 30')}else{S.on=1;S.boot=2.5;S.err='';if(S.pending)S.pending=0;say(S,'During the start the camera shows its PIN, build and version.','30, 116')}return}
 if(!S.on)return say(S,'The camera is off. Press POWER.','21');S.boot=0;S.pin=0;S.lcd2=0;
 if(k=='REC'||k=='SIDEREC'){if(k=='SIDEREC'&&!on(S,'SYSTEM/SETUP/PREFERENCES/KEYMAP/SIDE RECORD'))return say(S,'This button is switched off in KEY-MAP.','94');return recKey(S)}
 if(/^U\d$/.test(k)){const p='SYSTEM/SETUP/PREFERENCES/KEYMAP/USER KEYS/USER-'+k[1];if(!on(S,p))return say(S,'This user key is switched off in KEY-MAP.','95');return FN[S.v[p]](S)}
 if(k=='UNDO+EXIT')return ACT.unmount(S);
 if(k=='UNDO+SYSTEM'){if(!S.dlg){const m=IX.get(S.last);open(S,m);say(S,'UNDO and SYSTEM together open the last menu again.','20')}return}
 if(k=='UNDO+JOY'){S.pin=1;return say(S,'The display on the back shows the PIN of the camera and its firmware.','20, 116')}
 if(k=='UNDO+START'){const p='SYSTEM/MONITOR/PREVIEW';S.v[p]=S.v[p][0]=='V'?'MENUS [DVI]':'VIDEO [720p]';return say(S,'The preview output is now '+S.v[p]+'.','20, 90')}
 if(k=='UNDO+REC'){if(!on(S,'SYSTEM/MEDIA/PRE-RECORD'))return say(S,'Switch PRE-RECORD on first, in SYSTEM, MEDIA.','75');if(S.med!='ok')return recKey(S);S.rec=2;close(S);return say(S,'Pre-record runs: the light and the timecode are yellow. Press RECORD to start the real recording.','74, 75')}
 if(k=='UNDO')return say(S,'UNDO works together with other buttons: with EXIT, SYSTEM, RECORD, Clip Start or the joystick. The quick start guide also says that it goes back in the menu.','20');
 if(S.dlg){if(k=='LEFT'||k=='RIGHT')return move(S,k=='LEFT'?-1:1);if(k=='PUSH'||k=='DOWN')return dlgOK(S);return}
 if(roots[k]){S.play=0;return open(S,IX.get(k))}
 if('ABC'.includes(k)){const m=IX.get(S.key[k]);return open(S,m)}
 if(/^HOLD[ABC]$/.test(k)){if(!S.m)return say(S,'Open the menu that you want first. Then hold the button.','19');S.key[k[4]]=S.m;return say(S,`User button ${k[4]} has been assigned to this menu.`,'19')}
 if(k=='EXIT'){if(S.play){S.play=0;return say(S,'Playback is closed.','18')}if(S.m){close(S);return say(S,'The menu is closed. Your settings are kept.','20')}return}
 if(k=='UP')return up(S);if(k=='DOWN'){const n=cur(S);if(n&&n.chk==null&&!n.kids&&!n.act&&!n.pick)return tell(S,n);return push(S)}if(k=='PUSH')return push(S);if(k=='LEFT')return move(S,-1);if(k=='RIGHT')return move(S,1);if(k=='CW')return twist(S,1);if(k=='CCW')return twist(S,-1);
 if(k=='PLAY'){if(S.rec)return;if(S.med!='ok')return say(S,'There is no clip to play.','18');close(S);S.play=S.play==0?'pause':S.play=='1x'?'pause':'1x';return say(S,S.play=='1x'?'The clip plays. Press again to pause.':'Playback: press PLAY again to start or go on.','18')}
 if(k=='FWD'||k=='REV'){if(!S.play)return say(S,'Press PLAY first to open playback.','18');const o=k=='FWD'?['1x','2x','8x','32x']:['-1x','-2x','-8x'];S.play=o[(o.indexOf(S.play)+1)%o.length];return say(S,'Speed '+S.play+'. Each press goes to the next speed.','18')}
 if(k=='START'||k=='END'){if(!S.play)return say(S,'Press PLAY first to open playback.','18');S.play='pause';return say(S,k=='START'?'The clip goes to its first frame. Press again for the clip before it.':'The clip goes to its last frame. Press again for the next clip.','18')}
};
const go=(S,g)=>{S.on=1;S.boot=0;S.dlg=null;S.play=0;if(S.rec)S.rec=0;if(g=='home'){close(S);return}const n=GO[g]||IX.get(g);if(!n)return false;if(n.kids){open(S,n);S.i=0;return tell(S,shown(S,n)[0])}S.m=n.par.path;S.last=S.m;S.i=Math.max(0,shown(S,n.par).indexOf(n));S.ed=0;tell(S,n)};
const tick=(S,dt)=>{let ch=0;if(!S.on)return 0;S.t+=dt*24;if(S.boot>0){S.boot-=dt;if(S.boot<=0)ch=1}if(S.err&&(S.et=(S.et||0)+dt)>5){S.err='';S.et=0;ch=1}const d=S.dlg;if(d&&(d.seq||d.wait)){d.t+=dt;if(d.seq?d.t>d.seq.length*1.1:d.t>d.wait){if(d.fin)ACT[d.fin](S);dlg(S,d.then);ch=1}}if(S.rec==1)S.rt+=dt;return ch};

/* ---------- drawing ---------- */
const p2=n=>String(n).padStart(2,'0'),tcs=S=>{const f=Math.floor(S.t),s=Math.floor(f/24);return `${p2(Math.floor(s/3600)%24)}:${p2(Math.floor(s/60)%60)}:${p2(s%60)}:${p2(f%24)}`},tcode=S=>(val(S,'SYSTEM/PROJECT/TIMECODE/DISPLAY')=='EDGE-CODE'?'E ':'T ')+tcs(S);
const cname=S=>{const pos={LEFT:'L',CENTER:'C',RIGHT:'R'}[val(S,'SYSTEM/SETUP/PROGRAM/POSITION')];return `${val(S,'SYSTEM/PROJECT/SLATE/CAMERA')}${String(S.reel).padStart(3,'0')}_${pos}${String(S.clip).padStart(3,'0')}`};
const vari=S=>on(S,'SENSOR/VARISPEED/VARISPEED'),tl=S=>on(S,'SENSOR/TIME LAPSE/ENABLE');
const shut=S=>{const s=val(S,tl(S)?'SENSOR/TIME LAPSE/SPEED':'SENSOR/SHUTTER/SPEED');return val(S,'SYSTEM/SETUP/PREFERENCES/DISPLAY/STATUS')=='DEGREES'&&!tl(S)?D.deg[D.sh.indexOf(s)]:s};
const lcd=S=>{const z={on:S.on,rec:S.rec,ok:1};if(!S.on)return z;if(S.boot>0||S.pin)z.two=['RED ONE','PIN: ---','BUILD: 31','VERSION: 31.6.16'];
 const d=S.dlg;if(d&&d.fin)z.two=['FORMATTING...'];else if(d&&/Successfully Re-f/.test(d.x))z.two=['FORMAT DONE'];else if(d&&d.seq)z.two=['Calibrating...'];else if(d&&/Performing/.test(d.h))z.two=['Upgrading...'];else if(d&&/Upgrade Complete/.test(d.h))z.two=['OK. Cycle Power'];else if(d&&d.ok?.FORMAT)z.two=['FORMAT?','CANCEL / FORMAT'];
 z.tc=S.rec?cname(S):S.med=='x'?'MEDIA X':S.med=='none'?'NO DIGMAG':S.med=='raw'?'DISK UNFORMATTED':tcode(S).replace(/\d\d$/,'00');z.iso=val(S,'SENSOR/SENSITIVITY/ISO RATING').replace('ISO ','');z.fps=val(S,'SYSTEM/PROJECT/CONFIGURE/TIME BASE');z.wb=val(S,'SENSOR/COLOR TEMP/MANUAL WB').replace('°K','');z.sh=shut(S).replace(' sec','').replace('°','°');z.med=S.med=='ok'?String(S.pct||97):'--';z.pw='DC';z.res=res(S).replace(' ','');z.lk='INT';return z};
const draw=(c,W,H,S)=>{const k=W/1280;c.setTransform(k,0,0,k,0,0);const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},B=(x,y,w,h,s,l=2)=>{c.strokeStyle=s;c.lineWidth=l;c.strokeRect(x,y,w,h)},X=(s,x,y,h,col='#f2f2f2',a='left',mw,wt=400)=>{c.fillStyle=col;c.font=`${wt} ${h}px ${F}`;c.textAlign=a;c.textBaseline='alphabetic';c.fillText(s,x,y,mw)},L=(p,s='#fff',w=2)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](...q));c.stroke()},wd=(s,h)=>{c.font=`400 ${h}px ${F}`;return c.measureText(s).width};
 R(0,0,1280,848,'#000');if(!S.on)return X('Camera off',640,424,34,'#555','center');
 if(S.boot>0){X('RED ONE',640,330,64,'#e0201a','center',900,700);X('PIN, Build 31, Version 31.6.16',640,420,34,'#ddd','center');return}
 const V=p=>val(S,p),dvi=V('SYSTEM/MONITOR/PREVIEW');
 R(0,64,1280,784,'#0b0b0b');R(53,130,1173,586,'#161616');
 /* test signal, p. 91 */
 const ts=on(S,'SYSTEM/MONITOR/TEST SIGNAL')&&V('SYSTEM/MONITOR/TEST SIGNAL');
 if(ts){const x0=53,y0=130,w=1173,h=586;if(ts=='SMPTE BARS'){['#b4b4b4','#b4b410','#10b4b4','#10b410','#b410b4','#b41010','#1010b4'].forEach((q,i)=>R(x0+i*w/7,y0,w/7+1,h*.67,q));['#1010b4','#101010','#b410b4','#101010','#10b4b4','#101010','#b4b4b4'].forEach((q,i)=>R(x0+i*w/7,y0+h*.67,w/7+1,h*.08,q));['#00214c','#fff','#32006a','#131313','#090909','#131313','#1d1d1d','#131313'].reduce((x,q,i)=>{const u=[.178,.178,.178,.18,.048,.048,.048,.142][i]*w;R(x,y0+h*.75,u+1,h*.25,q);return x+u},x0)}
  if(ts=='BLACK FIELD')R(x0,y0,w,h,'#000');if(ts=='WHITE FIELD')R(x0,y0,w,h,'#fff');const gr=(y,hh,a,b)=>{const g=c.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x0,y,w,hh)};if(ts=='LUMA RAMP')gr(y0,h,'#000','#fff');if(ts=='CHROMA RAMP')['#f00','#0f0','#00f'].forEach((q,i)=>gr(y0+i*h/3,h/3,'#000',q));if(/CHIP|FOCUS/.test(ts))X(ts+': picture on p. 91 of the guide',640,520,28,'#999','center')}
 if(S.mag)X('MAGNIFY',640,520,30,'#777','center');
 /* guides */
 if(!S.play){const G=(r,col,w)=>{let ww=1173,hh=586;const a={'2.39':2.39,'1.85':1.85,'4:3':4/3,'16:9':16/9,'14:9':14/9}[r];if(a){if(ww/hh>a)ww=hh*a;else hh=ww/a}return[640-ww/2,423-hh/2,ww,hh]},C=n=>({WHITE:'#fff',BLACK:'#000',RED:'#e0201a',BLUE:'#2b55ff',YELLOW:'#f2df1c'})[n];
  if(on(S,'SYSTEM/MONITOR/FRAME GUIDE/FRAME GUIDE ENABLE')){const g=G(V('SYSTEM/MONITOR/FRAME GUIDE/FRAME GUIDE'));B(...g,C(V('SYSTEM/MONITOR/FRAME GUIDE/FRAME GUIDE ENABLE')),3)}
  if(on(S,'SYSTEM/MONITOR/FRAME GUIDE/SAFETY ENABLE')){const col=C(V('SYSTEM/MONITOR/FRAME GUIDE/SAFETY ENABLE')),sg=V('SYSTEM/MONITOR/FRAME GUIDE/SAFETY'),cu='SYSTEM/MONITOR/FRAME GUIDE/CUSTOM/',g=G(sg);const ar=(p,f,o)=>{if(!on(S,cu+'CURSORS/'+p))return;let x,y,w,h;if(sg=='USER AREAS'){const u=cu+'USER '+p+'/';w=+V(u+'WIDTH')*1173/1280;h=+V(u+'HEIGHT')*586/720;x=640-w/2+parseFloat(V(u+'X POSN'))*11.73;y=423-h/2-parseFloat(V(u+'Y POSN'))*5.86}else{w=g[2]*f;h=g[3]*f;x=640-w/2;y=423-h/2}if(V(cu+'CURSORS/'+p)=='RECTANGLE')return B(x,y,w,h,col);const l=Math.min(90,w*.1),m=Math.min(56,h*.1);for(const [a,b,e,d] of [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]])L([[a+e*l,b],[a,b],[a,b+d*m]],col)};ar('ACTION',.93);ar('TITLE',.84);if(on(S,cu+'CURSORS/CENTER')){L([[613,423],[667,423]],col);L([[640,396],[640,450]],col)}}
 }
 const disp='SYSTEM/SETUP/PREFERENCES/DISPLAY/';
 if(S.play){X('Playback '+(S.play=='pause'?'paused':S.play),640,520,30,'#8a8a8a','center');return}
 /* upper line */
 if(on(S,disp+'STATUS')){R(0,0,1280,64,'#000');const vs=vari(S),fr=tl(S)?'TL':vs?V('SENSOR/VARISPEED/FRAMERATE').replace(' fps',''):String(Math.round(fps(S)));X(fr,5,52,54,vs||tl(S)?'#f2df1c':'#fff');if(!tl(S)){const w=wd(fr,54);X('FPS',10+w,53,19)}
  X('ISO',205,53,19);X(V('SENSOR/SENSITIVITY/ISO RATING').replace('ISO ',''),241,52,42);
  if(S.err){X('Record Error:',640,26,20,'#e0201a','center');X(S.err,640,52,20,'#e0201a','center')}else{
  if(on(S,'SENSOR/SHUTTER/GENLOCK')){R(392,26,34,28,'#e2a800');c.strokeStyle='#caa04a';c.lineWidth=5;c.beginPath();c.arc(409,26,11,PI,0);c.stroke();if(!S.o.gen){c.strokeStyle='#e0201a';c.lineWidth=4;c.beginPath();c.arc(409,34,24,0,7);c.stroke();L([[393,17],[425,51]],'#e0201a',4)}}
  if(on(S,'SYSTEM/PROJECT/TIMECODE/JAM SYNC')&&S.o.tc){c.strokeStyle='#e2a800';c.lineWidth=5;for(const [x,y] of [[452,18],[460,32],[468,46]]){c.beginPath();c.ellipse(x,y,7,10,-.5,0,7);c.stroke()}}
  if(S.o.sd){B(542,5,54,54,'#fff',2);X('SD',569,33,24,'#fff','center',40,700);X('Card',569,53,16,'#fff','center')}
  X('VM',617,56,17);X(V('VIDEO/VIEW')=='RAW'?'RAW':'CLR',645,57,31);if(on(S,'VIDEO/VIEWFINDER/FALSE COLOR'))X('√ '+V('VIDEO/VIEWFINDER/FALSE COLOR')[0],738,57,31);if(S.o.two)X('M',791,57,31)}
  const s=shut(S),ye=V('SENSOR/SHUTTER/MODE')!='NORMAL'?'#f2df1c':'#fff';if(s.includes('/')){X('1/',843,32,22,ye);const t=s.replace('1/','').replace(' sec','');X(t,865,52,54,ye,'left',120);X('sec',870+Math.min(120,wd(t,54)),53,19,ye)}else X(s,850,52,50,ye,'left',150);
  const w=V('SENSOR/COLOR TEMP/MANUAL WB').replace('°K','');X(w,1228,52,52,'#fff','right',190);X('o',1229,26,22)}
 if(S.rec){c.fillStyle=S.rec==2?'#f2df1c':'#e0201a';c.beginPath();c.arc(20,100,12,0,7);c.fill()}
 if(on(S,disp+'LENS DATA'))X('Lens data: '+V(disp+'LENS DATA'),640,100,22,'#ddd','center');
 if(on(S,disp+'EVF MENU')){R(3,100,46,46,'#8a8a8a');X('OFF',26,130,18,'#fff','center')}
 if(on(S,disp+'GREY SCALE'))for(let i=0;i<11;i++){const q=Math.round(255*(1-i/10));R(1254,131+i*53.2,26,53.4,`rgb(${q},${q},${q})`)}
 const tcol=S.rec==1?'#e0201a':S.rec==2?'#f2df1c':'#fff';
 if(!S.m){X(tcode(S),422,777,32,tcol);if(S.med!='x')X(cname(S),702,777,32)}
 /* lower line */
 if(!S.m&&on(S,disp+'METERS')){const as=on(S,'VIDEO/VIEWFINDER/METERS/ASSISTS')&&V('VIDEO/VIEWFINDER/METERS/ASSISTS');
  if(as&&as!='FOCUS OVRLAY'){B(1,786,1278,61,'#555');X(as+': the graph fills this line (guide p. 65 to 67)',640,826,24,'#888','center')}
  else{B(2,786,253,61,'#777');X('Internal',45,814,20,'#fff','center');X('RC'+q(S).slice(-2),45,837,20,'#fff','center');if(S.med=='ok'){X(res(S).replace(' ',''),87,815,20,'#b3b33c','left',62);X(V('SYSTEM/PROJECT/CONFIGURE/TIME BASE'),87,838,20,'#b3b33c');X('RAW',162,836,40,'#8f8f30')}else{const t={raw:['Unformatted'],x:['Safe to','Remove'],none:['None','Attached']}[S.med];t.forEach((s,i)=>X(s,165,t.length>1?814+i*23:826,20,'#e0201a','center'))}
  B(262,786,314,61,'#777');X(V('VIDEO/VIEWFINDER/METERS/METER')=='SPOT METER'?'SPOT METER':'RGB HISTOGRAM',419,826,20,'#666','center');
  B(586,792,22,55,'#777');['#e0201a','#ff7f27','#fff200','#1ca01c','#7f7f7f','#1c8a8a','#1a4a90'].forEach((x,i)=>R(588,794+i*7.6,18,7.6,i<1?'#111':x));B(618,792,22,55,'#777');
  const bx=(x,w,t,v,col='#149a22')=>{B(x,792,w,55,col);X(t,x+w/2,812,17,'#fff','center');X(v,x+w/2,842,v.length>3?20:32,t=='Power'?'#fff':col,'center',w-6)};bx(650,56,'Drop','0');bx(715,56,'Temp','OK');if(S.med=='ok'){const m=S.pct||97;bx(781,56,'Media',String(m),m<=5?'#e0201a':m<=10?'#f2df1c':'#149a22')}bx(847,56,'Power','DC');
  B(912,792,364,55,'#777');if(vari(S)||tl(S))X(vari(S)?'VARISPEED':'TIMELAPSE',1094,829,26,'#aaa','center');else for(let i=1;i<=4;i++){const e=on(S,'SYSTEM/SOUND/REC ENABLE/CHANNEL '+i);X(String(i),916,804+(i-1)*13.4,13);X(e?V('SYSTEM/SOUND/REC ENABLE/CHANNEL '+i)=='LINE'?'LINE':'MIC':'OFF',935,804+(i-1)*13.4,12,'#8a8a8a')}}}
 /* menu bar */
 if(S.m){const m=IX.get(S.m),l=shown(S,m),y=720;for(let i=0;i<32;i++)R(0,y+i*4,1280,4,i%2?'#101010':'#1b1b1b');const n=cur(S),bn=box(S,n);
  c.fillStyle='#050505';c.beginPath();c.moveTo(222,y);c.lineTo(bn?862:1280,y);c.lineTo(bn?780:1280,y+63);c.lineTo(315,y+63);c.closePath();c.fill();
  X(tcode(S),422,y+58,32,tcol);c.save();if(bn){c.beginPath();c.rect(0,y,790,128);c.clip()}X(cname(S),702,y+58,32);c.restore();X(m.t||m.n,120,y+46,34,'#e8100c','center',212);
  if(bn){X(bn.box,948,y+41,26,'#e2e2e2','center',220);c.shadowColor='#e8e6a0';c.shadowBlur=S.ed?22:12;B(1085,y+12,178,36,'#9b9b80',3);c.shadowBlur=0;R(1087,y+14,174,32,'#1c1c1c');X(S.v[bn.path],1174,y+39,24,'#e2e2e2','center',166);const o=optsOf(S,bn),i=Math.max(0,o.indexOf(S.v[bn.path])),w=Math.max(12,176/o.length);R(1086,y+57,176,3,'#777');R(1086+(176-w)*i/Math.max(1,o.length-1),y+54,w,8,'#4a6fd0');R(1088+(176-w)*i/Math.max(1,o.length-1),y+56,w-4,4,'#d02020')}
  const N=l.length,st=m.kids.some(x=>x.when)?240:240;const x0=640-(N-1)*st/2-(m.valid?98:0);S._x=[];l.forEach((n,i)=>{const x=x0+i*st,h=i==S.i,yy=y+76,nm=n.lbl?n.lbl(S):(n.s||n.n);S._x.push([x-110,x+110]);
   if(n.chk){const w=wd(nm,24),a=x-(w+46)/2;if(h){c.shadowColor='#ffffb0';c.shadowBlur=18}R(a,yy+2,36,36,'#cfcfcf');c.shadowBlur=0;R(a,yy+2,32,32,'#0a0a0a');if(on(S,n.path))L([[a+7,yy+18],[a+17,yy+31],[a+42,yy-6]],'#e8100c',9);X(nm,a+46,yy+31,24,h?'#fff':'#cfcfcf','left',190)}
   else{R(x-99,yy,198,38,h?'#474747':'#262626');L([[x-99,yy+38],[x-99,yy],[x+99,yy]],h?'#8a8a8a':'#3a3a3a',2);X(nm,x,yy+28,24,h?'#fff':'#8f8f8f','center',172);if(n.kids){for(const q of [10,20,29])tri(c,x+89,yy+q-4,h&&q==29?'#e8100c':'#777')}}});
  if(m.valid){const v=valid(S),x=1003;if(v>=0){X('VALID SETTINGS',x,y+105,24,'#d5d5d5','center');if(!v){c.strokeStyle='#d01a14';c.lineWidth=6;c.beginPath();c.arc(x,y+97,24,0,7);c.stroke();L([[x-17,y+80],[x+17,y+114]],'#d01a14',6)}}}}
 /* message */
 const d=S.dlg;if(d){for(let i=0;i<212;i++)R(0,i*4,1280,4,i%2?'#131313':'#191919');
  if(d.view){X('VIEW STATUS',640,60,34,'#1d63d8','center',600,700);const yn=p=>on(S,p)?'Yes':'No',ch=i=>[['Audio Ch '+i,yn('SYSTEM/SOUND/REC ENABLE/CHANNEL '+i)],['Mode',V('SYSTEM/SOUND/REC ENABLE/CHANNEL '+i)],['Phantom Power',yn('SYSTEM/SOUND/48V MIC/CHANNEL '+i)],['Level','0']];
   const a=[['Project Time Base',V('SYSTEM/PROJECT/CONFIGURE/TIME BASE')],['Resolution',res(S)],['Jam Sync',yn('SYSTEM/PROJECT/TIMECODE/JAM SYNC')],['Media Model',''],...ch(1),...ch(3)],b=[['Quality',q(S)],['Genlock',yn('SENSOR/SHUTTER/GENLOCK')],['Time Display',V('SYSTEM/PROJECT/TIMECODE/DISPLAY').split('-')[0]],['Media Serial',''],...ch(2),...ch(4)];for(const [x,l] of [[95,a],[715,b]])l.forEach(([n,v],i)=>{X(n,x,122+i*50,28,'#64c8c8','left',250,700);X(v,x+262,121+i*50,22,'#fff','left',240,700)})}
  else{const t=d.seq?[d.seq[Math.min(d.seq.length-1,Math.floor(d.t/1.1))]]:d.x.split('\n'),hh=d.h?d.h.split('\n'):[],fs=d.big?34:d.h?32:28,tot=hh.length*56+t.length*42+(d.sub?44:0)+70,y0=Math.max(40,330-tot/2),bw=1060;R(116,y0+8,bw,tot,'#0a0a0a');R(110,y0,bw,tot,'#000');B(110,y0,bw,tot,'#8a8a8a',2);let y=y0+58;for(const s of hh){X(s,640,y,46,d.c||'#fff','center',1000);y+=56}for(const s of t){X(s,640,y,d.xc?36:fs,d.xc?d.c:'#fff','center',1010);y+=42}if(d.sub)X(d.sub,640,y+4,28,'#fff','center');
   if(d.bar){B(390,y0+tot+70,500,26,'#9a9a9a');R(394+((d.t*160)%466),y0+tot+72,26,22,'#1f6fff')}}
  const y=d.view?770:690;S._d=[];d.b.forEach((b,i)=>{const x=640+(i-(d.b.length-1)/2)*250,h=i==d.i;S._d.push([x-95,x+95,y-34,y+10]);R(x-95,y-34,190,42,h?'#4a4a4a':'#2a2a2a');L([[x-95,y+8],[x-95,y-34],[x+95,y-34]],h?'#999':'#444');X(b,x,y-5,24,h?'#fff':'#9a9a9a','center')})}
};
const PI=Math.PI,tri=(c,x,y,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.lineTo(x,y+6);c.fill()};
/* tap on the screen, in units of 1280 x 848 */
const hit=(S,x,y)=>{if(!S.on)return;if(S.dlg){const i=(S._d||[]).findIndex(q=>x>q[0]&&x<q[1]&&y>q[2]&&y<q[3]);if(i>=0){S.dlg.i=i;dlgOK(S)}return}if(!S.m||y<720)return;if(y>790){const i=S._x.findIndex(q=>x>q[0]&&x<q[1]);if(i<0)return;if(i==S.i)press(S,'PUSH');else{S.i=i;tell(S,cur(S));const n=cur(S);if(n.kids||n.chk||n.act)push(S)}}else if(x>1080){twist(S,x>1174?1:-1)}else if(x<230)up(S)};
/* list of settings for the page */
const optText=n=>{const o=typeof n.opts=='function'?n.optText:n.opts;return n.ot||(o?o.length>12&&!n.all?`${o[0]} to ${o.at(-1)}`:o.join(', '):'')};
const tabs=()=>{const out=[];const add=(l,at,items)=>{for(const n of l){if(!n.hide)items.push({n:n.n,at,what:n.what+(n.chk?' Check box.':''),opts:optText(n)||undefined,p:n.p,go:n.path});if(n.kids)add(n.kids,(at?at+', ':'')+n.n,items)}};for(const r of D)for(const m of r.kids){const items=[];if(m.kids){items.push({n:m.n,at:r.n,what:m.what,p:m.p,go:m.path});add(m.kids,r.n+', '+m.n,items)}else items.push({n:m.n,at:r.n,what:m.what,opts:optText(m)||undefined,p:m.p,go:m.path});out.push({n:r.n[0]+r.n.slice(1).toLowerCase()+': '+m.n,p:[].concat(m.p)[0],items})}return out};
return{start,press,go,tick,draw,hit,lcd,tabs,IX,GO,shown,cur,optsOf,MED,valid,box}};
}
