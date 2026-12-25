/* DashBoard settings of the fiber cards in this guide, as text for ross-og-shared/ogdb.js. Every row comes from the menu tables in the manual of that card; the page number is behind the @.
   The practice choices above the window also set the lights and jumpers of the 3D model. */
const OGCARDS={};
{
const {ONLY,G,R,perm,reset,hard,up,bank,prod}=OGC,sum=(...a)=>a.filter(Boolean).join('\n'),Y='#ffd21f',W='#ffe49a';
const RT=['Auto','Bypass','270M','1.5G','3G'],SIG=[['sd','SD, 270 Mbps'],['hd','HD, 1.5 Gbps'],['3g','3G, 3 Gbps'],['odd','Another data rate']],FIT={sd:2,hd:3,'3g':4},LP={sd:270,hd:15,'3g':3};
const LIGHT=[['none','No light'],['0','Under -18 dBm'],['1','-15 to -18 dBm'],['2','-12 to -15 dBm'],['3','-9 to -12 dBm'],['4','-6 to -9 dBm'],['5','Over -6 dBm']];
/* the five cards on the same circuit board. chs = channels, rx / tx = light in / light out, H = there is a version for weak light, mute = factory value */
function f66(id,{chs,rx,tx,H,mute,eq,nameList,unit='bps',P}){
 const two=chs.length>1,rates=unit=='bps'?['Auto*','Bypass','270Mbps','1.5Gbps',id=='FSR-6605'?'3.0Gbps':'3Gbps']:['Auto*','Bypass','270 Mb/s','1.5 Gb/s','3 Gb/s'],rn=rates.map(r=>r.replace('*','')),ch=c=>two?' '+c:'',H1=(t,c)=>two?`== ${t} - Channel ${c}`:'';
 const jm=c=>c=='A'?'JP2':'JP4',je=c=>c=='A'?'JP3':'JP5';
 OGCARDS[id]={id,name:id,skin:'old',sig:[
   ...(nameList?[{k:'ver',n:'Version of the card',o:nameList.map(n=>[n,n])}]:[]),
   ...chs.flatMap(c=>[...(rx?[{k:'pw'+c,n:`Light into fiber${ch(c)}`,o:H?LIGHT.map(([v,n])=>[v,v=='none'?n:n+' (H: '+['under -26','-23 to -26','-20 to -23','-17 to -20','-14 to -17','over -14'][v]+')']):LIGHT,d:'3'}]:[]),{k:'in'+c,n:rx?`Signal on the fiber${ch(c)}`:`Signal on SDI In${ch(c)}`,o:rx?SIG:[['none','No signal'],...SIG],d:'hd'}]),
   {k:'who',n:'JP1, Card Control',o:[['rem','REMOTE'],['loc','LOCAL (factory setting)']]},
   ...chs.map(c=>({k:'jm'+c,n:`${jm(c)}, Loss of Signal`,o:[['no','NO MUTE (factory setting)'],['mute','MUTE']]})),
   ...(eq?chs.map(c=>({k:'je'+c,n:`${je(c)}, Bypass EQ Mode`,o:[['eq','EQ'],['no','NO EQ']]})):[]),
   ...chs.map(c=>({k:'b'+c,n:`Button SW${c=='A'?1:2}`,b:'sw:'+c,t:'Press'}))],
 st:sum(`#sig Signal @${P.sig} What comes in, and what the card does with it.`,...chs.flatMap(c=>[H1('Signal',c),
  `Channel Status | ro | ch${c} | Tells if the channel works, or what is wrong. | OK: works as it should; No Input: nothing comes in; Reclocker unlocked: the card cannot lock to the signal; SFP Hi Temp: the fiber module is too warm; SFP Lo Temp: the fiber module is too cold; ${id=='FSR-6601'||id=='FSR-6605'?'SFP Hi Power: too much power in the fiber module; SFP Low Power: too little power in the fiber module':'SFP Hi Power: too much power in the fiber module; SFP Lo Power: too little power in the fiber module'}; SFP Tx Fault: the transmitter in the module has a fault; SFP Not Detected: the card sees no fiber module | @${P.sig[0]}`,
  id!='FSR-6601'&&`SDI Input | ro | si${c} | Shows if a signal comes in. | No Signal: nothing comes in; ${id=='FST-6602'?'Signal Present (BNC): there is a signal on the SDI input; Signal Present (Fiber): there is a signal on the fiber':id=='FSR-6605'?'Signal Present (Fiber): there is a signal on the fiber':id=='FDT-6604'?'Signal Present (BNC): there is a signal on the SDI input':'Signal Present: there is a signal'} | @${P.sig[0]}`,
  `SDI Output | ro | so${c} | What goes out. | Locked - #: the card locks to the signal; Undefined Rate: the manual does not explain this one further; Bypass Reclocking: the signal passes as it is; No Signal: nothing comes in; No Signal (muted): nothing comes in, and the outputs are off; Unlocked: the card cannot lock to the signal; Unlocked (muted): the card cannot lock, and the outputs are off | @${P.sig[0]}`,
  `Optical Module Status | ro | om${c} | State of the fiber module. | OK: works as it should; No Signal: no signal; Temp High: too warm; Temp Low: too cold; Rx Power High: too much light comes in; Tx Power High: too much light goes out; Rx Power Low: too little light comes in; Tx Power Low: too little light goes out; Tx Fault: the transmitter has a fault; Tx Disabled: the transmitter is off; Not Detected: the card sees no module | @${P.sig}`,
  rx&&`Optical Rx Power (dBm) | ro | rp${c} | How much light comes in. Can be ${H?'3 dBm off, or 4 dBm on the H version':'3 dBm off'}. | @${P.sig[1]}`,
  tx&&`Optical Tx Power (dBm) | ro | only | How much light goes out.${id=='FST-6602'?' Can be 3 dBm off.':''} | @${P.sig[1]}\nOptical Tx Wavelength (nm) | ro | only | The color of the light that goes out. | @${P.sig[1]}`]),
  hard(P.hw,1,`Optical Module Temperature (C) | ro | only | Temperature ${id=='FSR-6605'?'of':'inside'} the fiber module. | @${P.hw}\n`).replace('Incomp Rear Module: wrong rear module, or the card is in the wrong slot','Incomp I/O Module: this rear module is not supported'),up(P.hw),bank(P.hw),prod(P.prod,'',`Rear Module | ro | only | The rear module that the card sees. | @${P.prod}`)),
 ct:sum(`#set Setup @${P.set} Data rate, ${eq?'equalizer, ':''}mute and the lock.`,...chs.flatMap(c=>[H1('Setup',c),
  `Reclock Rate | sel ${rates.join(', ')} | rate${c} | The data rate that the card cleans up. | Auto: the card finds the rate itself; Bypass: the card does not clean up the signal; ${rn[2]}: only SD; ${rn[3]}: only HD; ${rn[4]}: only 3G | @${P.set}`,
  eq&&`Enable Equalizer | chk* | eq${c} | Makes up for signal loss in the cable to SDI In. | On: the equalizer always works; Off: the equalizer is off while Reclock Rate is on Bypass | @${P.set}`,
  `Mute on Loss of Input | chk${mute?'*':''} | mute${c} | Turns the outputs off when the input signal is lost. The manual advises to leave this off, because the card can mute by mistake when the input reads a low level. | On: the outputs go off; Off: the outputs stay on | @${P.set}`]),two&&'== Setup',
  perm(P.set).replace('Locked |','Locked, Local Only |').replace('can still be changed |','can still be changed; Local Only: jumper JP1 is on LOCAL, so DashBoard can only read |'),reset(P.set),
  `#al Alarms @${P.al} Which problems count as an alarm.
== Alarms - Optical Module Alarms
Alarm on Abnormal Power | chk* | alp | Warns when the power of the fiber module is too high or too low. | On: HW Status reports it; Off: no alarm | @${P.al}
Alarm on Abnormal Temperature | chk* | alt | Warns when the fiber module is too warm or too cold. | On: HW Status reports it; Off: no alarm | @${P.al}`,...chs.map(c=>`== Alarms - Channel ${c}
Alarm on Loss of Input | chk* | al${c} | Warns when the input signal is lost. | On: the status of the signal reports it; Off: no alarm | @${P.al}`)),
 acts:{sw(S,c){const i=(rn.indexOf(S.c['rate'+c])+1)%5;S.c['rate'+c]=rn[i];return `SW${c=='A'?1:2} is pressed. The card is now on ${['AUTO','BYPASS','270M',id=='FDR-6603'||id=='FDT-6604'?'1.5G':'1G5','3G'][i]}${two?' for channel '+c:''}.`}},
 lock:S=>S.s.who=='loc',lockText:S=>S.s.who=='loc'?'Jumper JP1 is on LOCAL. The card then only listens to its own buttons and jumpers. Set JP1 to REMOTE first.':'The settings are locked. Set Edit Permission to Unlocked first.',
 onReset(S){},
 calc(S){const s=S.s,c=S.c,loc=s.who=='loc',v={only:ONLY,hwst:['ok','OK']},leds={pwr:G},say=[],jp={jp1:loc?.5:-.5};let al=null;if(s.ver)v.product=s.ver;
  if(loc)c.perm='Local Only';else if(c.perm=='Local Only')c.perm='Unlocked';
  for(const k of chs){const b=k=='B'?'b':'',dark=rx&&s['pw'+k]=='none',x=dark?'none':s['in'+k],r=rn.indexOf(c['rate'+k]);
   if(loc){c['mute'+k]=s['jm'+k]=='mute';if(eq)c['eq'+k]=s['je'+k]=='eq'}
   jp[k=='A'?'jp2':'jp4']=s['jm'+k]=='mute'?-.5:.5;jp[k=='A'?'jp3':'jp5']=eq&&s['je'+k]=='no'?-.5:.5;
   const mu=c['mute'+k]?' (muted)':'',no=x=='none',lk=!no&&(r==0?x!='odd'||id=='FSR-6605':r>1&&FIT[x]==r),on=c['al'+k];
   v['ch'+k]=no?[on?'err':'ok','No Input']:r!=1&&!lk?['err','Reclocker unlocked']:['ok','OK'];if(v['ch'+k][0]!='ok')al??=v['ch'+k];
   v['si'+k]=no?[on?'err':'ok','No Signal']:'Signal Present'+(id=='FDR-6603'?'':rx?' (Fiber)':' (BNC)');v['so'+k]=no?'No Signal'+mu:r==1?'Bypass Reclocking':lk?'Locked - #':'Unlocked'+mu;v['om'+k]=dark?['err','No Signal']:s['pw'+k]=='0'?['err','Rx Power Low']:['ok','OK'];v['rp'+k]=ONLY;
   leds['ok'+b]=no?R:G;leds['lock'+b]=r==1?undefined:lk?G:R;leds['mode'+b+(r==0?1:2)]=Y;if(r==1)leds['mode'+b+3]=Y;const l=r>1?[0,0,270,15,3][r]:r==0&&lk?LP[x]:0;if(l)leds['rate'+b+l]=Y;if(id=='FSR-6605'&&r==0&&x=='odd')leds.oth=Y;
   if(tx)leds['tx'+b]=G;if(rx&&!dark){const n=+s['pw'+k];[18,15,12,9,6].slice(0,n).forEach(q=>leds['rx'+b+q]=W)}
   const nm=two?`Channel ${k}: `:'';if(no&&!mu)say.push(nm+'nothing comes in. The outputs stay on, because mute is off.');if(!no&&r>1&&!lk)say.push(nm+`the card is fixed on ${rn[r]}, but the signal has another rate. Choose Auto.`);if(x=='odd'&&r==0&&!lk)say.push(nm+'the card does not know this data rate. With Bypass it passes the signal without cleaning it up.');if(eq&&!c['eq'+k]&&r!=1&&!no)say.push(nm+'the equalizer still works. It only goes off when the card is on Bypass.')}
  if(loc)say.unshift('JP1 is on LOCAL. DashBoard can only read the card. Use the button and the jumpers.');
  return {v,leds,al,jp,say}}}}
f66('FSR-6601',{chs:['A'],rx:1,H:1,nameList:['FSR-6601','FSR-6601-H'],P:{sig:[28,29],hw:29,prod:30,set:31,al:32}});
f66('FST-6602',{chs:['A'],tx:1,eq:1,P:{sig:[32,33],hw:33,prod:33,set:34,al:35}});
f66('FDR-6603',{chs:['A','B'],rx:1,H:1,unit:'b/s',nameList:['FDR-6603','FDR-6603-H'],P:{sig:[30,31],hw:31,prod:31,set:32,al:33}});
f66('FDT-6604',{chs:['A','B'],tx:1,eq:1,unit:'b/s',P:{sig:[36,37],hw:37,prod:37,set:38,al:39}});
f66('FSR-6605',{chs:['A'],rx:1,tx:1,mute:1,P:{sig:[28,29],hw:29,prod:30,set:31,al:32}});
/* ---------------- FSR-6201 and FST-6202 */
const env=(p,x)=>`#prod Product @${p} Tells which card this is.
Supplier | ro | supplier | The maker. | @${p}
Product | ro | product | The model of the card. | @${p}
Revision | ro | only | Version of the card. | @${p}
#env Environmental @${p} Measured values of the card itself.
Temperature (deg C) | ro | only | Temperature of the card. | @${p}
Input Voltage (V) | ro | only | Supply voltage. | @${p}
Input Current (mA) | ro | only | How much current the card uses. | @${p}
Power Consumption (W) | ro | only | How much power the card uses. | @${p}
Internal 3.3V Rail (V) | ro | only | One of the voltages on the card. | @${p}
${x?`Internal 1.8V Rail (V) | ro | only | One of the voltages on the card. | @${p}\n`:''}#vid Active Video @${p} The signal through the card.`;
const conf=(p,x='')=>`#cfg Configuration @${p} Settings of the card.
${x}Temperature Alarm | chk* | ta | Warns when the card gets too cold or too warm. | On: the alarm works; Off: no alarm | @${p}
Minimum Temperature Alarm | txt =-10°C | tmin | The lowest temperature before the alarm. The factory value is -10°C. | @${p}
Maximum Temperature Alarm | txt =55°C | tmax | The highest temperature before the alarm. The factory value is 55°C. | @${p}`;
OGCARDS['FSR-6201']={id:'FSR-6201',name:'FSR-6201',skin:'old',sig:[{k:'in',n:'Signal on Fiber In',o:[['hd','HD-SDI'],['sd','SD-SDI'],['none','No signal']]},{k:'b',n:'Reclocker button SW1',b:'sw:1',t:'Press'}],
 st:env(24,1)+`
Link Status | ro | link | Shows if there is a connection over the fiber. | Missing: no connection; Present: there is a connection | @24
RX Signal Type | ro | type | Kind of signal that comes in. | ---: no video, because there is no connection; HD: the video is HD-SDI; SDI: the video is SD-SDI | @24
Data Reclock | ro | rc | Shows if the card cleans up the signal. | OFF: the video passes as it is; ON: the card makes the video again with its own clock | @24
RX Optical Power (dBm) | ro | only | How much light comes in. | @24`,
 ct:conf(24,'Data Reclock | chk* | re | Cleans up the timing of the signal. The button SW1 on the card does the same. | On: the reclocker works; Off: the signal passes as it is | @24\n'),
 acts:{sw(S){S.c.re=!S.c.re;return `SW1 is pressed. The reclocker is ${S.c.re?'on':'off'}.`}},
 calc(S){const x=S.s.in,no=x=='none';return {v:{only:ONLY,link:no?['err','Missing']:['ok','Present'],type:no?'---':x=='hd'?'HD':'SDI',rc:S.c.re?'ON':'OFF'},al:no?['err','Missing']:null,leds:{pwr:G,link:no?R:G,hd:x=='hd'?W:undefined,sd:x=='sd'?W:undefined,rclk:S.c.re?W:undefined}}}};
OGCARDS['FST-6202']={id:'FST-6202',name:'FST-6202',skin:'old',sig:[{k:'in',n:'Signal on SDI In',o:[['ok','A good signal'],['none','No signal'],['puls','The card looks for the signal']]}],
 st:env(25)+`
SDI Input | ro | si | Shows if a signal comes in. | Missing: nothing comes in; Present: there is a signal; Pulsing: the card tries to find the missing input | @25
Laser Bias Current | ro | only | The current through the laser, in mA. | @25`,ct:conf(25),
 calc(S){const x=S.s.in,v=x=='ok'?['ok','Present']:x=='none'?['err','Missing']:['warn','Pulsing'];return {v:{only:ONLY,si:v},al:x=='ok'?null:v,leds:{pwr:G,laser:G,sigin:x=='ok'?G:R}}}};
}
