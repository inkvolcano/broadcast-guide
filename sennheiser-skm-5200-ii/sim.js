/* Working copy of the SKM 5200-II menu, manual Publ. 11/10 (542645/A01) p. 13 to 28. Start values are the ones pictured there. */
function SKM52(){const M=['CHAN','TUNE','NAME','ATTEN','LOWCUT','VIEW','RESET','LOCK','POWER','SW--REV','EXIT'],DM=['TUNE','CHAN','NAME','AF','ATTEN','LOWCUT','POWER'],w=(x,n)=>(x%n+n)%n,p2=n=>String(n).padStart(2,'0'),AB=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-';
 const init=()=>({bank:'VAR',ch:20,var:Array(20).fill(776000),name:'VOCAL ',att:12,low:120,view:'FREQ',auto:0,pwr:'LO'});
 let S=init(),on=1,mode='disp',di=0,mi=0,d=null,locked=0,step='',msg='',check=0,pos=0;
 const std=()=>{mode='disp';di=DM.indexOf({FREQ:'TUNE',CHAN:'CHAN',NAME:'NAME'}[S.view])},fr=n=>(n/1000).toFixed(3),cur=s=>s.bank=='VAR'?s.var[s.ch-1]:null;
 const relock=()=>{if(S.auto)locked=1};
 const pc=p=>p+1;/* printed page to PDF page */
 function begin(){const m=M[mi];if(m=='EXIT'){std();relock();return}mode='set';d=JSON.parse(JSON.stringify(S));pos=0;step='v';if(m=='RESET')d.r='NO';if(m=='TUNE'&&S.bank!='VAR'){d.bank='VAR';d.ch=1;msg='The microphone was in bank FIX, so it goes to VAR 01.'}}
 function change(u){const m=M[mi];if(m=='CHAN'){let i=d.bank=='VAR'?d.ch-1:19+d.ch;i=w(i+u,79);d.bank=i<20?'VAR':'FIX';d.ch=i<20?i+1:i-19}
  else if(m=='TUNE'){if(step=='c')d.ch=w(d.ch-1+u,20)+1;else d.var[d.ch-1]+=5*u}
  else if(m=='NAME'){const a=[...d.name];a[pos]=AB[w(AB.indexOf(a[pos])+u,AB.length)];d.name=a.join('')}
  else if(m=='ATTEN')d.att=Math.max(0,Math.min(40,d.att-u+(u>0?0:0)));
  else if(m=='LOWCUT'){const L=[0,120,190];d.low=L[Math.max(0,Math.min(2,L.indexOf(d.low)+u))]}
  else if(m=='VIEW'){const L=['FREQ','CHAN','NAME'];d.view=L[w(L.indexOf(d.view)-u,3)]}
  else if(m=='RESET')d.r=d.r=='NO'?'OK':'NO';else if(m=='LOCK')d.auto=1-d.auto;
  else if(m=='POWER'){const L=['LO','HI','LoI'];d.pwr=L[w(L.indexOf(d.pwr)+u,3)]}}
 function store(){const m=M[mi];if(m=='SW--REV'){mode='sel';return}if(m=='NAME'&&pos<5){pos++;return}if(m=='TUNE'&&step=='c'){step='v';return}
  if(m=='RESET'){if(d.r=='OK'){S={...init(),bank:'FIX',ch:1,var:S.var,name:'5200  ',att:20,low:0,view:'FREQ',auto:0,pwr:'HI'};std();msg='The default settings are loaded. The manual does not give the default frequencies of bank VAR.';return}mode='sel';return}
  delete d.r;S=d;mode='stored'}
 const chT=s=>s.bank+'. '+p2(s.ch);
 const D={flashes:()=>on&&(mode=='set'||mode=='sel'||mode=='warn'),paint:(g,r,s,o)=>s52Draw(g,r,s,o),draw:(g,r,s)=>{D._=[g,r,s];s52Draw(g,r,s,true)},
 act(a){msg='';if(!on){if(a=='on'){on=1;check=0;std();locked=0}else if(a=='hold'){on=1;check=1;std();locked=0}else msg='The microphone is off. Press ON/OFF.';return}
  if(a=='wait'){if(mode=='stored')mode='sel';else if(check)check=0;else if(mode=='disp'&&S.auto){locked=1;std()}return}
  if(mode=='stored'){mode='sel';if(a=='set'||a=='on')return}
  if(a=='hold'){if(locked||mode=='lock'){msg='The microphone is locked, so it cannot be switched off.';return}if(mode!='disp'){msg='Holding ON/OFF switches off from the normal display only. A short press leaves the menu.';return}on=0;return}
  if(a=='setlong'){if((mode=='sel'||mode=='set')&&M[mi]=='TUNE'){if(mode=='sel')begin();step='c'}else msg='Holding SET has a function in TUNE only.';return}
  if(mode=='disp'){if(a=='up'||a=='dn')di=w(di+(a=='dn'?1:-1),DM.length);else if(locked){mode='lock';step='LOCK'}else if(a=='set'){mode='sel';mi=M.indexOf(DM[di]=='AF'?'ATTEN':DM[di])}else if(a=='on'){if(S.auto){locked=1;msg='Locked at once.'}else msg='Hold ON/OFF for 3 seconds to switch off.'}return}
  if(mode=='lock'){if(a=='up'||a=='dn')step=step=='LOCK'?'UNLOCK':'LOCK';else if(a=='set'){if(step=='UNLOCK')locked=0;std()}else std();return}
  if(mode=='sel'){if(a=='up'||a=='dn')mi=w(mi+(a=='dn'?1:-1),M.length);else if(a=='set')begin();else{std();relock()}return}
  if(mode=='set'){if(a=='up'||a=='dn')change(a=='up'?1:-1);else if(a=='set')store();else{std();msg='Not stored: the old setting stays.'}}},
 go(p){on=1;locked=0;check=0;msg='';S=init();std();if(p=='check'){check=1;return}if(p=='lock'){S.auto=1;locked=1;return}if(p=='std')return;const m=p.split('-');mi=M.indexOf(m[0]=='SWREV'?'SW--REV':m[0]);if(mi<0){mi=0;return}mode='sel';if(m[1]!='0')begin()},
 state(){if(!on)return {off:1};const rf=!check,L=locked?{lock:1,lit:false}:{};if(mode=='lock')return {t:step,lock:step=='LOCK'};if(mode=='stored')return {t:'STORED',rf};if(mode=='sel')return {t:M[mi],f:'all',rf};
  if(mode=='disp'){const m=DM[di];return {...L,rf,...(m=='TUNE'?{t:cur(S)?fr(cur(S)):'',mhz:1}:m=='CHAN'?{t:chT(S),ch:1}:m=='NAME'?{t:S.name}:m=='AF'?{t:'',af:8,dB:1}:m=='ATTEN'?{t:'    '+p2(S.att),dB:1}:m=='LOWCUT'?S.low?{t:'  '+S.low,hz:1}:{t:'FLAT'}:{t:'PWR.'+S.pwr.replace('oI','oI')})}}
  const m=M[mi];return m=='CHAN'?{t:chT(d),ch:1,f:'all'}:m=='TUNE'?step=='c'?{t:chT(d),ch:1,f:'all'}:{t:fr(d.var[d.ch-1]),mhz:1,f:'all'}:{rf,...(m=='NAME'?{t:d.name,f:pos}:m=='ATTEN'?{t:'    '+p2(d.att),dB:1,f:'all'}:m=='LOWCUT'?d.low?{t:'  '+d.low,hz:1,f:'all'}:{t:'FLAT',f:'all'}:m=='VIEW'?{t:d.view,f:'all'}:m=='RESET'?{t:'RST. '+d.r,f:'all'}:m=='LOCK'?{t:d.auto?'LOC. ON':'LOC.OFF',f:'all'}:m=='POWER'?{t:'PWR.'+d.pwr,f:'all'}:{t:'NET.200'})}},
 info(){const X=(t,x,p,o={})=>({t,x:[msg,...[].concat(x)].filter(Boolean),p:[].concat(p).map(pc),...o});
  if(!on)return X('The microphone is off','A short press on ON/OFF switches it on. Hold ON/OFF while switching on to check the frequency first.',13);
  if(check)return X('Frequency check','The microphone shows its frequency but does not transmit yet. Five seconds after you release ON/OFF, RF appears and it starts to transmit. Use that time to change CHAN or TUNE.',14,{btn:[['Let 5 seconds pass','wait']]});
  if(mode=='lock')return X(step=='LOCK'?'LOCK: the menu is locked':'UNLOCK',step=='LOCK'?'Slide the switch up or down until UNLOCK appears.':'Press SET. You can now change settings.',15);
  if(mode=='stored')return X('STORED','The setting is saved. The display then goes back to the menu name.',20,{btn:[['Go on','wait']]});
  if(mode=='disp'){const m=DM[di],T={TUNE:['Frequency','The frequency of the selected channel.'],CHAN:['Channel','The bank and the channel.'],NAME:['Name','The name of this microphone.'],AF:['Sound level','The bars show the level of your voice, about 3 dB per bar.'],ATTEN:['Sensitivity','The attenuation: -'+S.att+' dB. The display leaves out the minus sign.'],LOWCUT:['Low-cut filter',S.low?'Low tones under '+S.low+' Hz are reduced.':'The filter is off.'],POWER:['Transmitting power',{LO:'10 mW',HI:'50 mW',LoI:'10 mW, low intermodulation'}[S.pwr]]}[m];
   return X(T[0],[T[1],locked?'The key means that the menu is locked. You can still look at the settings.':'UP and DOWN show the other settings. SET opens the menu.'],[18,21,22],{...(m=='TUNE'&&!cur(S)?{none:'The frequencies of bank FIX are in a separate supplement.'}:m=='POWER'&&S.pwr=='LoI'?{}:{}),...(S.auto&&!locked?{btn:[['Let 10 seconds pass','wait']]}:{})})}
  const m=M[mi],W={CHAN:['Choose a channel',23],TUNE:['Set the frequency of a VAR channel',23],NAME:['Give the microphone a name',25],ATTEN:['Set the sensitivity',26],LOWCUT:['Reduce rumble and wind',26],VIEW:['Choose what the display normally shows',26],RESET:['Go back to the default settings',27],LOCK:['Switch the automatic lock on or off',27],POWER:['Set the transmitting power',28],'SW--REV':['See the software version',28],EXIT:['Leave the menu',28]}[m];
  if(mode=='sel')return X(m,[W[0]+'.','SET opens it. UP and DOWN go to the other menus.'],[W[1],17],m=='SW--REV'?{none:'SW--REV. The manual names this menu but does not picture it.'}:{});
  const T={CHAN:['Bank VAR has 20 channels you can tune, bank FIX has up to 59 fixed ones. After 1 second the display shows the frequency.','The microphone does not transmit now. The new channel only counts after SET.'],TUNE:step=='c'?['Choose the channel you want to tune, then press SET.']:['UP and DOWN change the frequency in steps of 5 kHz. Hold SET to choose another channel first.','The microphone does not transmit now. The new frequency only counts after SET.'],NAME:['Up to six letters, digits or special characters. SET goes to the next character. After the last one it saves the name.'],ATTEN:['From -40 to 0 dB in steps of 1 dB. A smaller number makes the microphone more sensitive. AF may only be full in the loudest parts.'],LOWCUT:['FLAT is off. 120 Hz and 190 Hz cut low noise, such as engines, wind and rumble.'],VIEW:['FREQ is the frequency, CHAN the channel, NAME the name.'],RESET:['OK resets, NO cancels.'],LOCK:['LOC.ON locks the menu 10 seconds after the last key press. LOC.OFF switches that off.'],POWER:['LO is 10 mW and lasts longest. HI is 50 mW. LoI is 10 mW with less interference between channels, for systems with many channels.'],'SW--REV':['NET.200 is the version in the manual. Yours can be different. SET goes back.']}[m];
  return X(W[0],[...T,'SET saves. ON/OFF cancels.'].slice(0,m=='SW--REV'?1:9),W[1])}};
 if(typeof SennSim!='undefined'&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let o=true;setInterval(()=>{if(!D._||!D.flashes())return;o=!o;const [g,r]=D._;s52Draw(g,r,D.state(),o)},550)}return D}
