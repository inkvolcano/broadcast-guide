/* Working copy of the XSW IEM EK display and menu, from the XSW IEM manual 03/2026, p. 27 to 49. Drawn in 1/10 mm of the 25 x 19 mm display. */
function xieDraw(g,r,s,on=true){g.setTransform(r,0,0,r,0,0);g.fillStyle='#05080a';g.fillRect(0,0,250,190);if(!s||s.off==2)return;if(s.off){xt(g,'OFF',125,95,60,'center','#eef3f4');return}
 const e=s.e,f=k=>e==k&&!on;
 for(const [y,n,l] of [[14,'RF',s.rf],[46,'AF',s.af]]){xt(g,n,8,y+10,17);for(let i=0;i<7;i++)if(l>i){g.fillStyle='#e3eaec';g.fillRect(38+i*19.5,y,i==6?38:14,20)}}
 if(!(s.bat==0&&!on)){g.strokeStyle='#e3eaec';g.lineWidth=1.6;g.strokeRect(211,13,27,58);g.fillStyle='#e3eaec';g.fillRect(216,7,17,5);for(let i=0;i<s.bat;i++)g.fillRect(215.5,60-i*13,18,7)}
 const oo=(k)=>e==k?[s[k]?'ON':'OFF']:null;
 if((s.lim||e=='lim')&&!f('lim'))xt(g,'LIM',8,92,17);if((s.eq||e=='eq')&&!f('eq'))xt(g,'EQ',58,92,17);if((s.focus||e=='focus')&&!f('focus'))xt(g,'FOCUS',114,92,17);
 if(['lim','eq','focus'].includes(e))s[e]?xt(g,'ON',240,92,17,'right'):xt(g,'OFF',240,116,17,'right');
 xt(g,'B',8,116,17);if(!f('b'))xseg(g,s.b=='U'?' U':'0'+s.b,22,107,18);xt(g,'CH',58,116,17);if(!f('ch'))xseg(g,String(s.b=='U'?0:s.ch).padStart(2,'0'),82,107,18);xt(g,'PAN',114,116,17);if(!f('pan'))xseg(g,s.pan?(s.pan<0?'L':'R')+Math.abs(s.pan):'--',148,107,18);
 if(s.fr!=null&&!f('fr'))xseg(g,(s.fr/1000).toFixed(3),8,136,43);if(s.fr!=null)xt(g,'MHz',241,170,17,'right')}
function XIE(){const O=['b','ch','lim','eq','focus','pan','fr'],H={b:40,ch:41,lim:43,eq:44,focus:[45,46,47],pan:49,fr:42};let v={b:1,ch:1,lim:0,eq:0,focus:0,pan:0,fr:572200},d=null,e=null,off=0,msg='',sc='';
 const cur=()=>d||v,known=x=>x.b==1&&x.ch==1?572200:null;
 const step=u=>{const w=(x,n,a)=>(x-a+u+n)%n+a;if(e=='b'){d.b=d.b=='U'?1:w(d.b,8,1);d.fr=known(d)}if(e=='ch'){if(d.b=='U')d.b=1;d.ch=w(d.ch,12,1);d.fr=known(d)}if(['lim','eq','focus'].includes(e))d[e]=1-d[e];if(e=='pan')d.pan=Math.max(-9,Math.min(9,d.pan+u));if(e=='fr'){d.fr=Math.max(572000,Math.min(596000,(d.fr??572200)+25*u));d.b='U'}};
 const SC={low:{t:'Batteries almost empty',x:'The battery sign flashes and the LINK light flashes red. Put in two new AA batteries.',p:[29,32],bat:0,rf:6,af:4,l:'red!'},norf:{t:'No radio signal',x:['The LINK light is red. Check that the transmitter is on and that both devices use the same frequency.'],p:[29,37],bat:4,rf:0,af:0,l:'red'},loud:{t:'The sound is too loud',x:'The AF bar is full and the LINK light is yellow. Lower the input with GAIN on the transmitter.',p:[29,38,69],bat:4,rf:7,af:7,l:'yellow'},audio:{t:'Sound comes in',x:'The LINK light pulses yellow with the sound.',p:29,bat:4,rf:7,af:5,l:'yellow!'}};
 const D={flashes:()=>(!!e||sc=='low')&&!off,paint:xieDraw,
 act(a){msg='';if(a=='vol'){off=off?0:1;e=d=null;sc='';return}if(off){msg='The receiver is off. Turn the volume knob clockwise past the click.';return}sc='';
  if(a=='wait'){e=d=null;msg='15 seconds passed without a button. The changes are gone.';return}
  if(a=='holdset'){if(e){v=d;d=e=null;msg='Saved, and out of the menu.'}else msg='No value is open.';return}
  if(a=='set'){if(!e){d={...v};e='b';return}const i=O.indexOf(e);if(i<O.length-1)e=O[i+1];else{v=d;d=e=null;msg='All menu items are done, so the changes are saved.'}return}
  if(e)step(a=='up'?1:-1);else msg='Press SET first. UP and DOWN change the value that flashes.'},
 go(p){off=0;sc=msg='';d=e=null;if(p=='off')off=1;else if(SC[p])sc=p;else if(O.includes(p)){d={...v};e=p}},
 state(){const q=SC[sc]||{bat:4,rf:7,af:5,l:'green'};return {...cur(),e,off,rf:q.rf,af:q.af,bat:q.bat,led:{link:off?'':q.l}}},
 info(){const s=cur(),F=s.fr==null?'The frequency of this bank and channel is in the frequency table that comes with the device. The manual does not list it, so it is left empty here.':'',N='SET goes to the next item. Hold SET for two seconds to save at once.',w=[['Wait 15 seconds','wait']];
  if(off)return {t:'OFF',x:msg||'Turning the volume knob counterclockwise until it clicks switches the receiver off.',p:28};if(sc)return SC[sc];
  const R={b:['Bank '+(s.b=='U'?'U, your own frequency':s.b),'UP or DOWN chooses bank 1 to 8. Free frequencies are likely in banks 5 to 8 in Europe and 1 to 4 in America.'],ch:['Channel '+(s.b=='U'?'00':s.ch),'UP or DOWN chooses the channel.'],lim:['Limiter '+(s.lim?'ON':'OFF'),'ON makes the headphone output 10 dB softer. Switch it on before you put the earphones in.'],eq:['High boost '+(s.eq?'ON':'OFF'),'ON lifts the high tones by 10 dB at 13 kHz.'],focus:['FOCUS '+(s.focus?'ON':'OFF'),s.focus?'Both channels go to both ears as a mono mix. PAN sets which of the two is louder.':'You hear the stereo mix. PAN sets the balance between the left and right ear. FOCUS does nothing when the transmitter is set to MONO.'],pan:['PAN '+(s.pan?(s.pan<0?'L':'R')+Math.abs(s.pan):'--'),['UP or DOWN moves the sound from L9 through -- to R9.',s.focus?'With FOCUS on, R9 lets you hear only the right channel, in both ears.':'With FOCUS off, R9 lets you hear only the right ear.']],fr:['Frequency '+(s.fr==null?'':(s.fr/1000).toFixed(3)+' MHz'),'UP or DOWN changes it in steps of 25 kHz. This is the last item: SET saves everything.']}[e];
  if(R)return {t:R[0]+', flashing',x:[].concat(R[1],e=='fr'?'':N,F).filter(Boolean),p:H[e],btn:w};
  return {t:'Normal display',x:[msg,'RF is the radio signal, AF the sound level. Press SET to open the menu.',F].filter(Boolean),p:[30,34]}}};return xflash(D)}
