/* Working copy of the EM-XSW 2 display and menu, from the manual 05/2026 p. 47 to 53, its photo and the quick guide 571344/A03. Drawn in tenths of a millimetre. */
function xs2Draw(g,r,s,on=true){g.setTransform(r,0,0,r,0,0);g.fillStyle='#262c36';g.fillRect(0,0,625,181);if(!s||s.off)return;const I='#dfe6ee',M='#7fc4ff',e=s.e,c=k=>e==k?M:I;g.fillStyle=I;
 for(let i=0;i<5;i++){g.fillStyle=I;if(s.rf>i)g.fillRect(18,118-i*21.5,29,11);if(s.af>i)g.fillRect(65,118-i*21.5,30,11)}
 xt(g,'RF',32,150,25,'center',I,600);xt(g,'AF',80,150,25,'center',I,600);g.fillStyle=I;g.fillRect(111,21,3,140);g.fillRect(475,21,3,140);
 const fl=e=='tune'||e=='found';xseg(g,(s.fr/1000).toFixed(3),133,41,51,{w:.6,c:fl?M:I,t:.11});xt(g,'MHz',407,84,25,'left',fl?M:I,600);
 if(!s.lo||on){g.strokeStyle=g.fillStyle=I;g.lineWidth=4;g.strokeRect(140,127,45,20);g.fillRect(187,131,4,12)}
 xt(g,'B.',242,136,29,'left',c('b'),600);xseg(g,String(s.b),276,119,29,{w:.6,c:c('b'),t:.12});xt(g,'CH.',346,136,29,'left',c('ch'),600);xseg(g,String(s.ch).padStart(2,'0'),415,119,29,{w:.6,c:c('ch'),t:.12});
 xt(g,'ANT'+(s.rf?' A':''),492,32,26,'left',I,600);['TUNE','PRESET','SCAN'].forEach((t,i)=>{if(s.m==i)xt(g,t,492,63+i*30.5,26,'left',s.pick||e?M:I,600)});if(s.sync&&on)xt(g,'SYNC',492,155,26,'left',I,600)}
function XS2(){const N=['TUNE','PRESET','SCAN'];let v={b:1,ch:1,fr:606500},d=null,m=1,pick=0,e=null,sync=0,off=0,link=1,lo=0,af=3,msg='';const w=(x,n)=>((x-1)%n+n)%n+1,F=s=>s.fr=XSWF[s.b-1][s.ch-1],ms=s=>(s.fr/1000).toFixed(3)+' MHz';
 const home=()=>{e=d=null;pick=sync=0},open=()=>{d={...v};if(m==0){if(d.b!='U')d.fr=606000;d.b='U';d.ch=0;e='tune'}else{if(d.b=='U')Object.assign(d,{b:1,ch:1});F(d);e='b'}};
 const save=()=>{if(d.fr!=v.fr)link=0;v=d;home();msg=link?'Saved.':'Saved. The transmitter is still on the old frequency, so the link is gone. Synchronize now.'};
 const D={flashes:()=>!off&&!!(sync||lo),paint:xs2Draw,
 act(a){msg='';if(off){if(a=='onoff'){off=0;msg='The receiver is on.'}else msg='The receiver is on standby. Press ON/OFF to switch it on.';return}
  if(a=='hold'){home();off=1;return}if(a=='lo'){lo=!lo;return}
  if(sync){if(a=='tx'){sync=0;link=1;msg='The radio link is there: RF and ANT show it.'}else if(a=='stop'||a=='onoff')sync=0;return}
  if(a=='onoff'){if(e||pick){home();msg='Cancelled. The previous frequency stays.'}else msg='Hold ON/OFF until the display goes dark to go to standby.';return}
  if(a=='sync'){if(e){msg='Save with SET or leave with ON/OFF first.';return}sync=1;return}
  if(a=='set'){if(!e){open();return}if(e=='b'&&m==2){d.b=2;d.ch=3;F(d);e='found';return}if(e=='b'){e='ch';return}save();return}
  if(a=='up'||a=='down'){const u=a=='up'?1:-1;if(!e){m=(m-u+3)%3;pick=1;return}if(e=='tune')d.fr=Math.max(606000,Math.min(630000,d.fr+25*u));else if(e=='b'){d.b=w(d.b+u,8);if(m==1)d.ch=1;F(d)}else{d.ch=w(d.ch+u,12);F(d)}}},
 go(p){off=0;home();lo=0;msg='';if(p=='off')off=1;else if(p=='sync')sync=1;else if(p=='batt')lo=1;else if(p!='home'){m={tune:0,b:1,ch:1,scan:2,found:2}[p]??1;open();if(p=='ch')e='ch';if(p=='found')D.act('set')}},
 state(){return {...(d||v),m,pick,e,sync,off,lo,rf:link&&!off?5:0,af:link&&!off?af:0}},
 info(){const s=d||v,C='The value that you change is blue here, as in the manual.';
  if(off)return {t:'Standby',x:['The display is dark. To switch the receiver off completely, unplug the power supply.',msg||'Press ON/OFF to switch it on.'],p:46};
  if(sync)return {t:'SYNC flashes',x:'Hold SYNC on the transmitter until its light flashes red and green, then press SYNC on the receiver.',p:[78,79],btn:[['The transmitter answers','tx'],['Stop','stop']]};
  if(e=='tune')return {t:'TUNE: '+ms(s),x:['UP and DOWN change it in steps of 25 kHz. SET accepts it, ON/OFF cancels.',C],p:53};
  if(e=='found')return {t:'Free frequency: '+ms(s),x:['This is the example in the manual. SET accepts it, UP or DOWN shows the next free one, ON/OFF cancels.','This copy cannot scan, so UP and DOWN just step through the channels.'],p:50};
  if(e=='b')return {t:N[m]+': bank '+s.b,x:['UP and DOWN choose bank 1 to 8. '+(m==2?'SET starts the scan in this bank. All transmitters must be off.':'SET goes on to the channel.'),C],p:m==2?50:51};
  if(e=='ch')return {t:'PRESET: channel '+s.ch,x:['UP and DOWN choose channel 1 to 12: '+ms(s)+'. SET saves it, ON/OFF cancels.',C],p:[51,52]};
  if(lo)return {t:'The battery symbol flashes',x:'The batteries of the transmitter are nearly empty.',p:60,btn:[['New batteries','lo']]};
  return {t:pick?N[m]+' is chosen':'Normal display',x:[msg,link?'':'No link: RF shows no bars.',pick?'SET opens it.':'UP and DOWN choose TUNE, PRESET or SCAN.','The frequencies are those of range GB, 606 to 630 MHz.'].filter(Boolean),p:[47,48,49]}}};return xflash(D)}
var XS2_0=null;
