/* What the unit does when you use a control. Each rule is on the page that hpAct returns: [name, text, page]. */
const SHS=['1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],WBN=['B','A','PRESET'],GSN=['LOW','MID','HIGH'];
const hpSet=()=>Object.fromEntries(Object.values(HMI).map(i=>[i.id,i.d]));
function hpStart(de){const set=hpSet(),f=JSON.stringify(set);return {de:de?1:0,sd:0,pw:1,all:0,tally:0,call:0,fas:0,bars:0,f:[0,0,0,0],sh:0,si:0,vg:0,gv:0,gs:0,paint:0,wb:1,man:1,m:null,tr:null,ok:0,rot:{icom:0,kR:0,kB:0,mblack:0,kiris:0,shutter:0,variable:0},set,files:{A:f,B:f,C:f,D:f}}}
const fnOf=(s,i)=>s.set['5'+'HIJK'[i]],fnOn=(s,n)=>s.f.some((v,i)=>v&&fnOf(s,i)==n);
const hpShut=s=>s.fas||fnOn(s,'ALC + EEI')?'EEI':fnOn(s,'LOLUX')||!s.sh?'OFF':SHS[s.si];
const hpGain=s=>s.fas||fnOn(s,'ALC + EEI')||fnOn(s,'ALC')?'ALC':fnOn(s,'LOLUX')?'LOLUX':s.vg?s.gv.toFixed(1)+' dB':s.set['5'+'DEF'[s.gs]];
const pad=(a,b,c)=>{const l=Array(20).fill(' ');[...a].forEach((x,i)=>l[1+i]=x);[...c].reverse().forEach((x,i)=>l[18-i]=x);const o=Math.round((20-b.length)/2);[...b].forEach((x,i)=>l[o+i]=x);return l.join('')},right=v=>v.padStart(19);
const items=(s,i)=>[...HM[i].items.filter(x=>!(x.au&&s.de)&&(s.all||(!x.x&&(x.sd==null||x.sd==s.sd)))),{id:i+1+'Z',n:'BACK',back:1,p:HM[i].p}],vals=(s,it)=>it.v.filter(v=>s.all||!it.xv?.includes(v));
function hpLines(s){if(!s.pw)return ['',''];if(s.tr)return s.tr;const m=s.m;if(m){if(m.lv==0)return [m.top,m.top+1].map(i=>(i==m.i?'→':' ')+(i+1)+': '+HM[i].n);
  const it=items(s,m.i)[m.j],a=(m.ed?' ':'→')+it.id+': '+it.n;if(it.back)return [a,''];const v=m.ed==2?m.c:it.f?m.val||'A':s.set[it.id],L=m.ed==2||it.r?7:Math.min(14,Math.max(...it.v.map(x=>x.length)));return [a,right((m.ed?'→':'')+v.padStart(m.ed?L:0))]}
 const n=[0,1,2,3].map(i=>FN[fnOf(s,i)][0]);return [pad(n[0],hpShut(s),n[2]),pad(n[1],hpGain(s),n[3])]}
const lit=(s,k)=>!s.pw?0:{call:s.call,fas:s.fas,bars:s.bars,f1:s.f[0],f2:s.f[1],f3:s.f[2],f4:s.f[3],menu:!!s.m,paint:s.paint,awb:s.fas||fnOn(s,'FAW')||s.ok,iris:s.man&&!s.fas&&!fnOn(s,'ALC + EEI'),sh:s.sh&&!s.fas,gain:s.vg}[k]?1:0;
/* ms: how long a passing message stays */
function hpAct(s,a){const T=(n,t,p)=>[n,t,p],bad=w=>{s.tr=['INVALID ENTRY',w];s.ms=2600},eei=()=>fnOn(s,'ALC + EEI'),turn=(k,d)=>{s.rot[k]=(s.rot[k]||0)+d},lim=(k,d)=>{s.rot[k]=Math.max(-5,Math.min(5,(s.rot[k]||0)+d))};
 let d=1;if(/[+-]$/.test(a)){d=a.endsWith('+')?1:-1;a=a.slice(0,-1)}
 if(a=='power'){const on=!s.pw;if(on){s.pw=1}else Object.assign(s,{pw:0,m:null,tr:null,call:0,ok:0});return T('POWER',on?'On.':'Off. Wait at least 10 seconds before you switch it on again.',on?5:11)}
 if(a=='tally'){s.tally=(s.tally+1)%3;return T('TALLY lamp',['No signal on the TALLY terminals.','Red: a signal on the PGM terminal.','Green: a signal on the PVW terminal.'][s.tally],[4,14])}
 if(!s.pw)return T('The unit is off','Press POWER first.',5);
 s.tr=null;s.ok=0;
 if(a=='shutter'||a=='press'){if(a=='shutter')turn('shutter',d);
  if(s.m)return a=='press'?mPress(s):mTurn(s,d);
  if(s.fas){bad('FULL AUTO : ON');return T('SHUTTER knob','FULL AUTO sets the shutter to EEI. The knob does not work.',[16,28])}if(eei()){bad('GAIN : ALC + EEI');return T('SHUTTER knob','ALC + EEI sets the shutter to EEI. The knob does not work.',[16,28])}
  if(a=='press'){s.sh=s.sh?0:1;return T('SHUTTER knob',s.sh?'The light is on. Turn the knob to change the shutter speed.':'The light is off and the shutter is OFF.',16)}
  if(!s.sh)return T('SHUTTER knob','Press the knob first, so that the SHUTTER light is on. Then turn it.',16);
  s.si=Math.max(0,Math.min(6,s.si+d));s.tr=[pad('',SHS[s.si],''),''];s.ms=1800;return T('SHUTTER knob','Shutter speed '+SHS[s.si]+'. With a 50 or 25 frame video format the first step is 1/120.',16)}
 if(a=='menu'){if(s.m){s.m=null;return T('MENU button','The menu closes and the light goes out.',4)}const n=[0,1,2,3].map(i=>FN[fnOf(s,i)][1]);s.tr=[pad(n[0],'',n[2]),pad(n[1],'',n[3])];s.ms=3000;return T('MENU button','A short press shows for about 3 seconds what F1 to F4 do.',15)}
 if(a=='hold'){if(s.sh||s.vg)return T('MENU button','The SHUTTER and GAIN lights must be off before you open the menu. Press the lit knob first.',4);s.m={lv:0,i:0,top:0,j:0,ed:0};return T('MENU button, held','The menu is open. Turn the SHUTTER knob to move the arrow and press it to choose.',20)}
 if(a=='fas'){s.fas=s.fas?0:1;if(s.fas){s.bars=0;s.vg=0;s.paint=0}return T('FULL AUTO button',s.fas?'Full Auto Shooting: colour bars go off. Level, iris and white balance are automatic.':'Off. The controls work again.',[4,16,17,18])}
 if(a=='bars'){if(s.fas)return T('BARS button','FULL AUTO keeps the colour bars off.',4);s.bars=s.bars?0:1;return T('BARS button',s.bars?'The camera sends colour bars.':'The camera sends its picture again.',4)}
 if(a=='call'){s.call=s.call?0:1;return T('CALL button',s.call?'The button lights and the tally lamp on the camera blinks. Press again to stop.':'The button and the tally lamp on the camera go out.',[4,14])}
 if(/^f[1-4]$/.test(a)){const i=a[1]-1,n=fnOf(s,i),o={'BLACK STRETCH':'BLACK COMPRESS','BLACK COMPRESS':'BLACK STRETCH','ALC + EEI':'LOLUX','LOLUX':'ALC + EEI'}[n];if(n=='NONE')return T('F'+(i+1)+' button','NONE is assigned, so the button does nothing.',[15,25]);
  if(!s.f[i]&&o&&fnOn(s,o))return T('F'+(i+1)+': '+n,`${n} and ${o} cannot be on together. Switch ${o} off first.`,15);s.f[i]=s.f[i]?0:1;s.tr=[' '+n,right(s.f[i]?'ON':'OFF')];s.ms=1800;return T('F'+(i+1)+': '+n,s.f[i]?'On, and the button lights.'+({'ALC + EEI':' The shutter becomes EEI, the gain ALC and the iris automatic.','ALC':' The gain becomes ALC.','FAW':' The AUTO button of WHITE lights too.','LOLUX':' The gain becomes Lolux and the shutter goes off.'}[n]||''):'Off.',n=='ALC + EEI'?[15,16,17]:15)}
 if(a=='variable'||a=='vpress'){if(a=='variable')turn('variable',d);if(!s.all)return T('VARIABLE knob','Variable Gain is not available with the GY-HD250 and GY-HD251. Choose "All menu items" to try it.',[5,17]);
  if(s.fas){bad('FULL AUTO : ON');return T('VARIABLE knob','FULL AUTO sets the gain.',[17,28])}for(const n of ['ALC + EEI','ALC','LOLUX'])if(fnOn(s,n)){bad('GAIN : '+n);return T('VARIABLE knob',n+' sets the gain. Switch it off first.',[17,28])}
  if(a=='vpress'){s.vg=s.vg?0:1;return T('VARIABLE knob',s.vg?'Variable Gain is on and goes before the STEP switch. Turn the knob to change the gain.':'Off. The STEP switch sets the gain again.',17)}
  if(!s.vg)return T('VARIABLE knob','Press the knob first, so that the GAIN light is on. Then turn it.',17);const st=parseFloat(s.set['5B']);s.gv=Math.max(0,Math.min(parseFloat(s.set['5C']),+(s.gv+d*st).toFixed(1)));return T('VARIABLE knob','Gain '+s.gv.toFixed(1)+' dB. V. GAIN STEP and V. GAIN MAX in the menu set the step and the maximum.',[17,25])}
 if(a=='step'){s.gs=(s.gs+1)%3;return T('GAIN STEP switch: '+GSN[s.gs],'Gain '+s.set['5'+'DEF'[s.gs]]+(s.fas||eei()||fnOn(s,'ALC')||fnOn(s,'LOLUX')||s.vg?', but another gain mode is on now.':'. The menu sets the value of each position.'),[17,25])}
 if(a=='wbal'){s.wb=(s.wb+1)%3;s.paint=0;return T('W.BAL switch: '+WBN[s.wb],['The white balance stored in memory B (AUTO 2).','The white balance stored in memory A (AUTO 1).','The preset white balance, 3200K.'][s.wb]+(s.fas||fnOn(s,'FAW')?' It has no effect while the white balance is fully automatic.':''),[5,18])}
 if(a=='paint'){if(s.fas||fnOn(s,'FAW'))return T('PAINT button','The white balance is fully automatic. PAINT does nothing now.',18);s.paint=s.paint?0:1;return T('PAINT button',!s.paint?'Off.':s.wb==2?'Manual white balance. R and B now change the colour by a larger amount.':'White paint. Turn R and B for a fine correction.',[5,18])}
 if(a=='kR'||a=='kB'){lim(a,d);const n=a=='kR'?'WHITE R knob':'WHITE B knob',c=a=='kR'?'red':'blue';return T(n,s.fas||fnOn(s,'FAW')?'The white balance is fully automatic. The knob does nothing now.':s.paint?`${d>0?'More':'Less'} ${c}.`:'Press PAINT first, so that its light is on.',[5,18])}
 if(a=='awb'||a=='aset'){const n='AUTO button of WHITE',w=s.fas?'FULL AUTO : ON':s.bars?'BARS : ON':fnOn(s,'FAW')?'W.BAL : FAW':s.wb==2?(s.paint?'W.BAL : MANUAL':'W.BAL : PRESET'):'';if(w){bad(w);return T(n,{B:'Auto white cannot start while the colour bars are on.',F:'Auto white cannot start in FULL AUTO.',W:'Auto white needs the W.BAL switch on A or B.'}[w[0]]+(/FAW/.test(w)?' FAW is on now.':''),[18,28])}
  s.paint=0;s.ok=1;s.tr=[`AUTO WHITE ${WBN[s.wb]} OK`,''];s.ms=2600;return T(n,a=='aset'?'Held for more than a second: a camera with Auto Set also adjusts the black balance.':'The camera measures the white balance and stores it in memory '+WBN[s.wb]+'. The light goes out when it is ready.',[5,18])}
 if(a=='mblack'){lim(a,d);return T('MASTER BLACK knob',`The black level goes ${d>0?'up':'down'}.`,5)}
 if(a=='iris'){if(s.fas||eei())return T('IRIS AUTO/MANU button','FULL AUTO and ALC + EEI force the iris to automatic.',17);s.man=s.man?0:1;return T('IRIS AUTO/MANU button',s.man?'Light on: manual iris. Turn the IRIS knob.':'Light off: automatic iris.',[5,17])}
 if(a=='kiris'){lim(a,d);return T('IRIS knob',s.man&&!s.fas&&!eei()?`The iris ${d>0?'opens':'closes'}.`:`The automatic level goes ${d>0?'up':'down'}. Page 17 says the knob does nothing in AUTO, page 5 says it fine adjusts.`,[5,17])}
 if(a=='icom'){lim(a,d);return T('INTERCOM LEVEL knob',`The headset gets ${d>0?'louder':'softer'}.`,4)}
 return T('Front panel','Tap a control.',4)}
function mTurn(s,d){const m=s.m;if(m.lv==0){m.i=Math.max(0,Math.min(7,m.i+d));if(m.i<m.top)m.top=m.i;if(m.i>m.top+1)m.top=m.i-1;return tipOf(s)}const L=items(s,m.i),it=L[m.j];if(!m.ed){m.j=Math.max(0,Math.min(L.length-1,m.j+d));m.val='A';return tipOf(s)}
 if(m.ed==2){m.c=d>0?'EXECUTE':'CANCEL';return tipOf(s)}const V=vals(s,it),cur=it.f?m.val||'A':s.set[it.id],n=V[Math.max(0,Math.min(V.length-1,V.indexOf(cur)+d))];
 if(it.f)m.val=n;else if(it.id=='1D'&&n==cur&&(d>0?cur=='127':cur=='-128')){const c=HMI['1C'].v,k=c.indexOf(s.set['1C'])+d;if(c[k]){s.set['1C']=c[k];s.set['1D']=d>0?'-128':'127'}}
 else{if(/^5[HIJK]$/.test(it.id)&&/^ALC/.test(n)){const o=n=='ALC'?'ALC + EEI':'ALC';if([0,1,2,3].some(i=>'5'+'HIJK'[i]!=it.id&&fnOf(s,i)==o)){const q=V[V.indexOf(n)+d];if(q)s.set[it.id]=q;s.f['HIJK'.indexOf(it.id[1])]=0;const t=tipOf(s);t[1]+=` ${n} is skipped here because ${o} is on another button.`;return t}}
  if(/^5[HIJK]$/.test(it.id))s.f['HIJK'.indexOf(it.id[1])]=0;s.set[it.id]=n}
 return tipOf(s)}
function mPress(s){const m=s.m;if(m.lv==0){if(m.i==7){s.m=null;return ['8: EXIT','Back to the normal screen.',20]}m.lv=1;m.j=0;m.ed=0;m.val='A';return tipOf(s)}const it=items(s,m.i)[m.j];
 if(it.back){m.lv=0;return tipOf(s)}if(!m.ed){m.ed=1;return tipOf(s)}
 if(it.f){if(m.ed==1){if(m.val=='BACK'){m.ed=0;m.val='A'}else{m.ed=2;m.c='CANCEL'}return tipOf(s)}if(m.c=='CANCEL'){m.ed=0;return tipOf(s)}
  const F=m.val,keep=JSON.parse(s.files[F]);s.m=null;if(it.id=='3B'){s.files[F]=JSON.stringify(s.set);return ['3B: STORE FILE','The settings are saved in file '+F+'.',22]}
  if(it.id=='3C')s.files[F]=JSON.stringify(hpSet());else for(const k in keep)if(/^[45]/.test(k))s.set[k]=keep[k];s.tr=['NOW INITIALIZING','JUST A MOMENT'];s.ms=2200;return [it.id+': '+it.n,it.id=='3C'?'File '+F+' is back to the factory settings.':'The settings of file '+F+' are in use.',22]}
 if(it.r){if(s.set['7A']=='EXECUTE'){const q=hpStart(s.de);Object.assign(s,q,{all:s.all,sd:s.sd,gs:s.gs,wb:s.wb,tally:s.tally,call:s.call,rot:s.rot,files:s.files,tr:['NOW INITIALIZING','JUST A MOMENT'],ms:2200});return ['7A: SYSTEM RESET','Every setting is back to its initial value.',27]}m.ed=0;return tipOf(s)}
 m.ed=0;return tipOf(s)}
function tipOf(s){const m=s.m;if(m.lv==0)return [(m.i+1)+': '+HM[m.i].n,m.i==7?'Press the knob to leave the menu.':'Press the knob to open this menu.',m.i==7?20:HM[m.i].p];const it=items(s,m.i)[m.j];if(it.back)return [it.id+': BACK','Press the knob to return to the list of menus.',it.p];
 if(m.ed==2)return [it.id+': '+it.n,m.c=='EXECUTE'?'Press the knob to carry it out.':'Press the knob to cancel, or turn it to EXECUTE.',22];
 return [it.id+': '+it.n,it.what+(m.ed?' Turn to change, press when ready.':' Press the knob to change it.')+(it.d&&!it.r?` Factory setting: ${it.d}.`:'')+(it.w?' '+it.w:''),it.p]}
/* go: open the unit at one setting */
function hpGo(s,k){s=Object.assign(hpStart(s.de),{all:s.all});const run=(...a)=>{let t;a.forEach(x=>t=hpAct(s,x));return [s,t]};
 if(k=='idle')return [s,['Normal screen','F1 and F2 are on the left, F3 and F4 on the right. The shutter speed is in the middle of the first line and the gain below it.',[4,15]]];if(k=='names')return run('menu');if(k=='open')return run('hold');
 if(k=='mFas')return run('fas','shutter+');if(k=='mEei')return run('f3','shutter+');if(k=='mBars')return run('bars','awb');if(k=='mPre')return run('wbal','awb');if(k=='mMan')return run('wbal','paint','awb');
 if(k=='8'){run('hold');s.m.i=7;s.m.top=6;return [s,tipOf(s)]}
 if(/^\d[A-Z]$/.test(k)){if(HMI[k]?.x)s.all=1;if(HMI[k]?.sd!=null)s.sd=HMI[k].sd;if(HMI[k]?.au)s.de=0;run('hold');const i=k[0]-1;s.m={lv:1,i,top:Math.min(i,6),j:items(s,i).findIndex(x=>x.id==k),ed:0,val:'A'};return [s,tipOf(s)]}
 return run(k)}
