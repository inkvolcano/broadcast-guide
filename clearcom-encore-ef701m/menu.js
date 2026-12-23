/* Working copy of the EF-701M: switches, lights and controls follow the instruction manual. Page numbers in comments are PDF pages. */
const $=q=>document.querySelector(q),s={m1:0,m2:0,pwr:1,ear:0,far:0,send:0,recv:0,R:0,L:0,C:0,b1:0,b2:0,f:0};let cur='mode',msg='',bl=1,tick=0;
const PAGES=[['mode','Mode switches'],['light','Lights'],['null','Null'],['level','Levels'],['pins','Pins'],['baud','Data speed'],['fault','Problems']];
const INFO={mode:'Flip the two switches and see what changes.',light:'Choose a situation and see what the two lights do.',null:'Turn R, L and C to see what an end position tells you about the line.',level:'Turn the two controls and see which way the sound goes.',pins:'Choose a connector to see its pins.',baud:'Two jumpers inside the case set the speed of the data.',fault:'Choose what you notice.'};
const FAR=['Nothing connected','Another EF-701M, all fine','Modem at the far end has no power'];
/* p.19 */
const data=()=>!s.pwr?'off':s.ear?'slow':s.m1?'on':['off','on','fast'][s.far];
const DT={off:'Off: there is no data connection. Call signals do not get through.',on:'On: call signals get through.',fast:'Blinks fast: something is wrong at the far end. Call signals do not get through.',slow:'Blinks slowly: the earphone is plugged in and the test tone is on. Call signals do not get through.'};
/* p.26 */
const PIN={xlr:['Intercom, 3-pin XLR',[['1','Ground'],['2','Power, +30 V DC'],['3','Partyline: sound and call signal']]],
 rj:['Matrix, RJ-45',[['1','Data from the EF-701M, +'],['2','Data from the EF-701M, -'],['3','Sound from the partyline, +'],['4','Sound to the partyline, +'],['5','Sound to the partyline, -'],['6','Sound from the partyline, -'],['7','Data to the EF-701M, +'],['8','Data to the EF-701M, -']]],
 db:['4-wire and data, DB-15',[['1','Sound out, from the partyline, +'],['2','Sound out, from the partyline, -'],['3','Shield of sound out'],['4','Shield of data out'],['5','Data out, +'],['6','Data out, -'],['7','Not used'],['8','Join with 15 for RTS TW'],['9','Sound in, to the partyline, +'],['10','Sound in, to the partyline, -'],['11','Shield of sound in'],['12','Shield of data in'],['13','Data in, +'],['14','Data in, -'],['15','Join with 8 for RTS TW']]],
 two:['Two EF-701M units, DB-15 to DB-15',[['1 to 9','Sound out + to sound in +'],['2 to 10','Sound out - to sound in -'],['5 to 13','Data out + to data in +'],['6 to 14','Data out - to data in -'],['9 to 1','Sound in + to sound out +'],['10 to 2','Sound in - to sound out -'],['13 to 5','Data in + to data out +'],['14 to 6','Data in - to data out -']]]};let pin='xlr';
const PN={xlr:'Intercom',rj:'Matrix',db:'4-wire and data',two:'Two units together'};
/* pp.40-45 */
const FT=[
 ['Squealing, too loud, distorted, or a call signal that stays on',[['Your partyline has no termination.','Check the termination switches. Each channel needs one termination, and only one.']]],
 ['Sound stays soft, whatever you turn',[['Your partyline has more than one termination.','Check the termination switches and leave only one on.']]],
 ['Echo or a hollow sound',[['The null is not right, or digital equipment on the way adds a delay.','Adjust the null as well as you can. Also adjust the sidetone on the stations and beltpacks.']]],
 ['One end is louder than the other',[['Some modems have their own level controls.','Start with those at their normal position.'],['The setting for Clear-Com or RTS is wrong.','Check mode switch 2, and pins 8 and 15 of the DB-15.']]],
 ['Noise, or thin sound',[['Usually the modem or the network, not the partyline.','Check what your transmission system can do.']]],
 ['The level controls seem to work the wrong way round',[['The DB-15 is wired wrongly.','Check the wiring.']]],
 ['Data light is off, with units at both ends',[['Wrong wiring from the DB-15 to the modem, or a bad line.','Correct the wiring.'],['The data speed does not suit the modem.','Set the EF-701M units to match.'],['The two units use different speeds.','Set both to the same speed.'],['One unit is set to Matrix Direct.','Put mode switch 1 at OFF on both.']]],
 ['Data light blinks fast',[['Usually the modem at the far end lost its power.','Check the power of the modems.']]],
 ['A call signal stays on at one end',[['A problem in your partyline.','Check the partyline.'],['The DB-15 at the other end is wired wrongly. This happens when one end is RTS TW and is not set for it.','Check the wiring at that end.']]],
 ['No sound, green light off',[['The unit gets no power.','Each unit must get power from its own partyline.']]],
 ['The null does not get good',[['The partyline is unstable: too much cable, too many stations, or wrong termination.','Check the partyline equipment.'],['There are too many EF-701M units on the channel.','Take units off. If the null gets better on the others, that was the cause. Expect this from about seven units, or earlier on a very large system.']]]];
const L=(c,t,f='')=>`<div class="r"><i class="l ${c} ${f}"></i><span>${t}</span></div>`,Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`;
const lights=()=>{const d=data();return `<div class="c">${L(s.pwr?'g1':'','On')}${L(d=='off'?'':'a1','Data',{slow:'fl',fast:'ff'}[d]||'')}</div>`};
const row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
/* -140 to 140 stands for the way from stop to stop; the manual does not give the angle */
const Kn=(k,n)=>`<label><b>${n}</b><input type="range" data-r="${k}" min="-140" max="140" step="5" value="${s[k]}" aria-valuetext="${word(k)}"></label>`;
const oc=v=>{const h=Math.round((v/30+12)*2)/2,x=((h-1)%12+12)%12+1;return Math.floor(x)+(x%1?':30':' o\'clock')};
const word=k=>/send|recv/.test(k)?'About '+oc(s[k]):s[k]<=-140?'Fully left':s[k]>=140?'Fully right':Math.abs(s[k])<=5?'Middle':s[k]<0?'Left of the middle':'Right of the middle';
const NT={R:v=>v<=-140?'Fully left: the line has more than one termination, or a load on it.':v>=140?'Fully right: the line has no termination.':'Turn it until the tone is as soft as possible.',
 L:v=>Math.abs(v)>=140?'Fully to one side: probably a problem in the partyline.':'With a Clear-Com partyline, expect it just beside the middle.',
 C:v=>v<=-140?'Fully left: a very short line, under 3 m. That is fine.':v>=140?'Fully right: the line is too long, over 1200 m.':'Depends on the length of the cable.'};
const RATE=()=>['19.2','9.6','4.8','2.4'][s.b1+2*s.b2];
const P={
 mode:()=>`<div class="g"><div class="x"><b>Switch 1, Matrix Direct</b>${Bt('m1',s.m1?'ON':'OFF',s.m1)}</div><div class="x"><b>Switch 2, CC/TW</b>${Bt('m2',s.m2?'ON':'OFF',s.m2)}</div></div>`,
 light:()=>`${lights()}<div class="g">${Bt('pwr','Power from the partyline',s.pwr)}${Bt('m1','Matrix Direct',s.m1)}${Bt('ear','Earphone in Test',s.ear)}</div><b>On the DB-15</b><div class="c">${FAR.map((n,i)=>Bt('far'+i,n,s.far==i)).join('')}</div>`,
 null:()=>`<div class="c">${Bt('ear','Earphone in Test',s.ear)}${lights()}</div><div class="g">${Kn('R','R')}${Kn('L','L')}${Kn('C','C')}</div>`,
 level:()=>`<div class="g">${Kn('send','Send')}${Kn('recv','Recv')}</div>`,
 pins:()=>`<div class="c">${Object.keys(PN).map(k=>Bt('pn'+k,PN[k],pin==k)).join('')}</div>`,
 baud:()=>`<div class="g"><div class="x"><b>BAUD 1</b>${Bt('b1',s.b1?'Closed':'Open',s.b1)}</div><div class="x"><b>BAUD 2</b>${Bt('b2',s.b2?'Closed':'Open',s.b2)}</div></div>`,
 fault:()=>`<label><b>What do you notice?</b><select data-f>${FT.map((f,i)=>`<option value="${i}"${s.f==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`};
const zone=v=>Math.abs(v)<=60?'Normal range (10 to 2 o\'clock).':'Outside the normal range. That can be right with two different intercom brands. If not, look for a problem elsewhere.';
const O={
 mode:()=>row('Connector in use',s.m1?'RJ-45 (Matrix), straight to a port of the matrix frame':'DB-15, to a modem, another EF-701M or a 4-wire device')+row('Call signal on the partyline',s.m2?'20 kHz tone':'DC voltage')+row('Sound level',s.m2?'RTS TW':'Clear-Com')+row('Data light',s.m1?'Stays on, except during the null adjustment':'Follows the connection on the DB-15'),
 light:()=>row('On',s.pwr?'Green: the unit gets power from the partyline.':'Off: no power on pin 2 of the partyline. Nothing works.')+row('Data',s.pwr?DT[data()]:'Off: no power.')+(s.pwr?row('Sound','Goes through as long as a unit is connected, whatever the Data light does.'):''),
 null:()=>['R','L','C'].map(k=>`<div class="s"><span><b>${k}: <span id="w${k}">${word(k)}</span></b><br><small id="t${k}">${NT[k](s[k])}</small></span></div>`).join('')+row('How to do it','Turn R, L and C one after the other until the tone is as soft as possible. Go round several times. This copy does not play the tone: on the real unit you work by ear.'),
 level:()=>[['send','Send','from your partyline to the 4-wire side'],['recv','Recv','from the 4-wire side to your partyline']].map(([k,n,t])=>`<div class="s"><span><b>${n}: <span id="w${k}">${word(k)}</span></b><br><small>Sound ${t}. <span id="t${k}">${zone(s[k])}</span></small></span></div>`).join(''),
 pins:()=>`<h2>${PIN[pin][0]}</h2><div class="two">${PIN[pin][1].map(([a,b])=>`<div class="s"><span><b>${a}</b> <small>${b}</small></span></div>`).join('')}</div>`,
 baud:()=>row('Speed',RATE()+' kBaud'+(s.b1|s.b2?'':' (from the factory)'))+row('Always the same','8 data bits, 1 stop bit, no parity')+row('With Matrix Direct','The jumpers do nothing. The speed is then always 19.2 kBaud.')+row('Closed or open','Closed: the jumper sits on both pins. Open: it sits on one pin only.'),
 fault:()=>FT[s.f][1].map(([a,b])=>row(a,b)).join('')};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const d=data(),st={pwr:s.pwr,m1:s.m1,m2:s.m2,data:d=='on'||d!='off'&&bl?1:0,ksend:s.send,krecv:s.recv,kR:s.R,kL:s.L,kC:s.C};parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
/* the light on the 3D model blinks along */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const d=data();tick++;if(d=='fast'||d=='slow'&&tick%5==0){bl^=1;post()}else if(d=='on'||d=='off')bl=1},200);
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(a=='m1'){s.m1^=1;if(cur!='light')cur='mode';msg=s.m1?'Matrix Direct: the RJ-45 works, the DB-15 does not.':'4-wire or fiber: the DB-15 works, the RJ-45 does not.'}
 else if(a=='m2'){s.m2^=1;cur='mode';msg=s.m2?'For an RTS TW partyline: 20 kHz call signal and TW levels.':'For a Clear-Com partyline: DC call signal and Clear-Com levels.'}
 else if(a=='pwr'){s.pwr^=1;cur='light';msg=s.pwr?'The green light is on.':'The partyline gives no power, so the unit is off. It has no power input of its own.'}
 else if(a=='ear'){s.ear^=1;if(cur!='null')cur='light';msg=s.ear?(s.pwr?'The test tone is on. Everybody on the channel hears it.':'No tone: the unit has no power.'):'The test tone is off.'}
 else if(a=='far'){s.pwr=1;s.ear=0;s.m1=0;s.far=(s.far+1)%3;cur='light';msg=FAR[s.far]+'.'}
 else if(q=/^far([0-2])$/.exec(a)){s.far=+q[1];cur='light';msg=FAR[s.far]+'.'+(s.m1?' Matrix Direct is on, so the DB-15 is not in use.':'')}
 else if(q=/^pn(xlr|rj|db|two)$/.exec(a)){pin=q[1];cur='pins';msg=pin=='two'?'Wire them crosswise: what goes out of one unit goes into the other. Four pairs in total.':pin=='rj'?'Works with mode switch 1 at ON.':pin=='db'?'Works with mode switch 1 at OFF.':'This connector also powers the unit.'}
 else if(a=='b1'||a=='b2'){s[a]^=1;cur='baud';msg='The data speed is now '+RATE()+' kBaud. Set the unit at the other end to the same speed.'}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
document.addEventListener('input',e=>{const k=e.target.dataset.r;if(k){s[k]=+e.target.value;e.target.setAttribute('aria-valuetext',word(k));$('#w'+k).textContent=word(k);$('#t'+k).textContent=NT[k]?NT[k](s[k]):zone(s[k]);post()}else if('f' in e.target.dataset){s.f=+e.target.value;$('#o').innerHTML=O.fault();post()}});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
