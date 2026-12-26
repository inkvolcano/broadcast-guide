/* Working copy of the XSW IEM SR display and menu, from the XSW IEM manual 03/2026, p. 52 and 61 to 75. */
function xisDraw(g,r,s,on=true){g.setTransform(r,0,0,r,0,0);g.fillStyle='#05080a';g.fillRect(0,0,570,180);if(!s||s.off==2)return;
 if(s.off){xseg(g,'0',215,60,60);xt(g,'FF',255,91,74,'left','#eef3f4');return}
 const e=s.e,f=k=>e==k&&!on;
 if(!f('mode'))s.st?xt(g,'STEREO',102,19,17,'center'):xt(g,'MONO',34,19,17,'center');
 for(const [x,n,l] of [[8,'L',s.af],[75,'R',s.st?s.af:0]]){for(let i=0;i<4;i++)if(l>i){g.fillStyle='#e3eaec';g.fillRect(x,136-i*22.5,54,11)}if(l>4)xt(g,'PEAK',x+27,44,17,'center');xt(g,n,x+27,162,21,'center')}
 if(s.fr!=null&&!f('fr'))xseg(g,(s.fr/1000).toFixed(3),138,50,49,{w:.6});if(s.fr!=null)xt(g,'MHz',380,88,22);
 if(!f('b'))xseg(g,s.b=='U'?' U':'0'+s.b,158,118,20);if(!f('ch'))xseg(g,String(s.b=='U'?0:s.ch).padStart(2,'0'),217,118,20);
 if(!f('gain')){xseg(g,(s.gain?'-':' ')+String(s.gain).padStart(2,' '),275,118,20);xt(g,'dB',322,130,21)}
 xt(g,'B',171,162,21,'center');xt(g,'CH',230,162,21,'center');xt(g,'GAIN',314,162,21,'center');
 g.fillStyle='#9aa6aa';g.fillRect(436,8,2,164);
 ['AUDIO','PRESET','TUNE'].forEach((t,i)=>{if(s.m==i)xt(g,t,562,20+i*32,24,'right')});if(s.sync&&on)xt(g,'SYNC',562,162,24,'right')}
function XIS(){const T=['AUDIO','PRESET','TUNE'];let v={st:1,gain:3,b:1,ch:1,fr:572200},d=null,m=0,e=null,off=0,sync=0,msg='',af=4;
 const cur=()=>d||v,home=()=>{e=null;d=null;sync=0};
 const known=x=>x.b==1&&x.ch==1?572200:null;
 const open=()=>{d={...v};e=['mode','b','fr'][m];if(m==1&&d.b=='U'){d.b=1;d.ch=1;d.fr=572200}if(m==2){if(d.fr==null)d.fr=572200;d.b='U'}};
 const step=u=>{const w=(x,n,a)=>(x-a+u+n)%n+a;if(e=='mode')d.st=1-d.st;if(e=='gain')d.gain=Math.max(0,Math.min(21,d.gain-3*u));if(e=='b'){d.b=w(d.b,8,1);d.fr=known(d)}if(e=='ch'){d.ch=w(d.ch,12,1);d.fr=known(d)}if(e=='fr')d.fr=Math.max(572000,Math.min(596000,d.fr+25*u))};
 const D={flashes:()=>!!(e||sync)&&!off,paint:xisDraw,
 act(a){msg='';if(off){if(a=='stby'){off=0;home();m=0;msg='The transmitter is on.'}else msg='The transmitter is on standby. Press STANDBY briefly to switch it on.';return}
  if(a=='hold'){home();off=1;return}
  if(sync){if(['set','up','down'].includes(a)){sync=0;msg='Synchronizing is cancelled.'}else if(a=='rx'){sync=0;msg='The settings are in the receiver. The transmitter goes back to its normal display.'}else if(a=='wait'){sync=0}return}
  if(a=='sync'){if(e){msg='SYNC works only when nothing flashes. Save with SET or leave with STANDBY first.';return}sync=1;return}
  if(a=='stby'){if(e){home();msg='You left the menu without saving.'}else msg='Hold STANDBY until OFF appears to go to standby.';return}
  if(a=='set'){if(!e){open();return}if(e=='mode'){e='gain';return}if(e=='b'){e='ch';return}v=d;home();msg='Saved.';return}
  if(a=='up'||a=='down'){const u=a=='up'?1:-1;if(e)step(u);else m=Math.max(0,Math.min(2,m-u))}},
 go(p){off=0;home();msg='';if(p=='off'){off=1}else if(p=='sync')sync=1;else if(p=='home')m=0;else if(p=='peak'){af=5;return}else{m={mode:0,gain:0,b:1,ch:1,fr:2}[p]??0;open();if(p=='gain')e='gain';if(p=='ch')e='ch'}af=4},
 state(){return {...cur(),m,e,off,sync,af}},
 info(){const s=cur(),F=s.fr==null?'The frequency of this bank and channel is in the frequency table that comes with the device. The manual does not list it, so it is left empty here.':'',tw='The manual says to press SET twice to save. Press it until nothing flashes. STANDBY leaves without saving.';
  if(off)return {t:off==1?'OFF':'Standby',x:['The display then switches off. To switch the transmitter off completely, unplug the power supply.',msg||'Press STANDBY briefly to switch it on again.'],p:61};
  if(sync)return {t:'SYNC flashes for 10 seconds',x:'Hold the infrared window of the receiver, with its battery compartment open, about 10 cm in front of the window next to this display. SET, UP or DOWN cancels.',p:[74,75,77],btn:[['Receiver is in front of it','rx']]};
  if(e=='mode')return {t:(s.st?'STEREO':'MONO')+' flashes',x:[s.st?'Both inputs are sent. The receiver chooses with FOCUS and PAN how you hear them.':'Only the left input is sent, and it is heard in both ears.','UP or DOWN changes it. SET goes on to GAIN.'],p:[65,66,67]};
  if(e=='gain')return {t:'GAIN flashes: '+(s.gain?'-':'')+s.gain+' dB',x:['UP or DOWN changes it in steps of 3 dB. Set it so that the level does not reach PEAK.',tw],p:[65,69]};
  if(e=='b')return {t:'Bank '+s.b+' flashes',x:['UP or DOWN chooses bank 1 to 8. SET goes on to the channel.','The manual says that free frequencies are likely in banks 5 to 8 in Europe and 1 to 4 in America.',F].filter(Boolean),p:[65,70]};
  if(e=='ch')return {t:'Channel '+s.ch+' flashes',x:['UP or DOWN chooses the channel.',tw,F].filter(Boolean),p:[65,71]};
  if(e=='fr')return {t:'The frequency flashes: '+(s.fr/1000).toFixed(3)+' MHz',x:['UP or DOWN changes it in steps of 25 kHz. The bank shows U and the channel 00.',tw],p:72};
  return {t:af>4?'PEAK: the input is too loud':T[m]+' is chosen',x:[msg,af>4?'Lower the input with GAIN until PEAK stays off.':'UP or DOWN chooses AUDIO, PRESET or TUNE. SET opens it.',F].filter(Boolean),p:af>4?[52,69]:[63,64]}}};return xflash(D)}
