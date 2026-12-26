/* What the one button and the light of an XSW-D device do. Pages are PDF pages of the manual, chapter "Portable ENG Set". */
const XC={green:'#35d94b',red:'#ff3126',yellow:'#ffd02e'};
function XSWD(){let on=true,oth=true,mute=false,m='',bat='full',msg='';const D={};
 const base=()=>{m=''};
 D.act=a=>{msg='';if(a=='on'){if(!on){on=true;mute=false;m='check';return}if(m=='check'||m=='pair'){m='';return}if(!oth){msg='There is no radio link, so there is nothing to mute.';return}mute=!mute;return}
  if(a=='hold'){if(on){on=false;m='';mute=false;return}on=true;m='pair';return}
  if(a=='next')m='';if(a=='oth')oth=!oth;if(a=='ok'){oth=true;m=''}if(a=='bat')bat={full:'mid',mid:'low',low:'empty',empty:'full'}[bat]};
 D.go=g=>{on=true;oth=true;mute=false;m='';bat='full';if(g=='mute')mute=true;if(g=='check'||g=='pair')m=g;if(g=='link')oth=false;if(g=='low')bat='low';if(g=='empty')bat='empty';if(g=='off')on=false};
 const led=()=>!on?'':m=='check'?{full:'green',mid:'yellow',low:'yellow',empty:'red'}[bat]:m=='pair'?'red/green!':!oth?'green!':bat=='empty'?'red!':bat=='low'?'red/green!':mute?'yellow':'green';
 D.state=()=>({on,led:{st:led().split('/')[0]}});
 D.draw=(g,z)=>{g.save();g.scale(z,z);g.fillStyle='#26282a';g.fillRect(0,0,420,200);g.fillStyle='#1c1e1f';g.fillRect(0,0,420,34);g.fillRect(0,166,420,34);const l=led(),c=l.replace('!','').split('/').map(q=>XC[q]);
  if(c[0]){const q=g.createRadialGradient(120,100,4,120,100,46);q.addColorStop(0,c[0]);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.55;g.fillStyle=q;g.fillRect(70,50,100,100);g.globalAlpha=1}
  g.fillStyle=c[0]||'#0d0e0e';g.beginPath();g.arc(120,100,13,0,7);g.fill();if(c[1]){g.fillStyle=c[1];g.beginPath();g.arc(120,100,13,-Math.PI/2,Math.PI/2);g.fill()}
  g.fillStyle='#1a1c1d';g.beginPath();g.arc(255,100,42,0,7);g.fill();g.strokeStyle='#e9ecec';g.lineWidth=8;g.beginPath();g.arc(255,100,27,0,7);g.stroke();g.restore()};
 const b=()=>[[oth?'Switch the other device off':'Switch the other device on','oth'],['Battery: '+{full:'full',mid:'half',low:'below 15 %',empty:'below 5 %'}[bat]+'. Change','bat']];
 D.info=()=>{const x=msg?[msg]:[];if(!on)return {t:'Off',x:['Press the button briefly to switch it on.','Hold the button while it is off to pair it.'],p:[119,126]};
  if(m=='check')return {t:'Battery check',x:['For four seconds the light shows the battery: green is more than 70 %, yellow is 5 to 75 %, red is below 5 %.','Red that flashes means it is too empty to work. Charge it first.'],p:119,btn:[['After four seconds','next'],['Battery: '+{full:'full',mid:'half',low:'below 15 %',empty:'below 5 %'}[bat]+'. Change','bat']]};
  if(m=='pair')return {t:'Pairing',x:['The light flashes green and red in turn. Do the same on the other device. Both lights stay green when they are paired.','One receiver can know up to four transmitters, but only one may be on at a time.'],p:126,btn:[['The other device is paired too','ok']]};
  if(!oth)return {t:'Looking for the other device',x:[...x,'The light flashes green. It stays green as soon as there is a radio link.'],p:119,btn:b()};
  if(bat=='empty')return {t:'Battery below 5 %',x:['The light flashes red. Charge the device now.','If it flashes red twice with a pause, it is the other device that is below 5 %.'],p:123,btn:b()};
  if(bat=='low')return {t:'Battery below 15 %',x:['The light is green with one short red flash. With two short red flashes, it is the other device that is below 15 %.'],p:123,btn:b()};
  if(mute)return {t:'Muted',x:['The light is yellow. Press the button on the transmitter or on the receiver to switch the sound on again.'],p:122,btn:b()};
  return {t:'Radio link',x:[...x,'The light stays green. A short press mutes the sound.'],p:[119,122],btn:b()}};
 return D}
