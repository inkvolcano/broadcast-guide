/* Working copy of the TW-47: lights, switches and jumpers follow the instruction manual. Page numbers in comments are PDF pages. */
const $=q=>document.querySelector(q),s={call:0,rem:0,recv:0,xmit:0,s1:0,s2:1,j6:1,j7:0,j8:0,w:0,f:0};let cur='talk',msg='',bl=1,tick=0;
const PAGES=[['talk','Talk'],['line','Intercom type'],['mic','Microphone level'],['cable','Radio cable'],['fault','Checks']];
const INFO={talk:'Hold Call to transmit. Let somebody talk on a remote walkie-talkie to see the level lights.',line:'Two switches inside choose the kind of intercom and the pin with the sound.',mic:'Three jumpers inside match the TW-47 to the microphone input of the radio.',cable:'Choose a radio or a way of wiring. The jumpers on the model move along.',fault:'Choose what you notice.'};
const REM=['Nobody talks','Normal','Too loud'];
/* pp.13, 14, 21, 22: [name, joined pins, microphone tip, J6, J7, J8, note] */
const WR=[['Way 1: relay across the microphone',['7 and 8','4 and 5'],9,0,0,1,''],['Way 2: relay in line with the microphone',['7 and 8'],4,1,0,1,''],['Way 3: relay between the two shields',['1 and 3','4 and 5'],8,1,0,1,''],
 ['Motorola Radius, GP300, SP-50, Sport 7X',['7 and 8','4 and 5'],9,0,1,1,'Plug to cut up: Motorola headset HMN 9787DR. Its red wire goes to pin 1, black to 6, white to 9 and the shield to 5.'],['Yaesu FT-411, 811, 911, 415, 815, 530, 416, 816, 11R, 41R',['1 and 5','7 and 8'],9,1,0,1,'Plug to cut up: Yaesu speaker microphone MH-32 A2B.'],['Uniden SPH, Motorola Radius P-50',['1 and 3','4 and 5'],8,1,1,1,'']];
const FT=[
 ['The radio does not transmit, Transmit light stays off',[['The call signal is not recognized.','Check that S1 inside matches your intercom: C-C for Clear-Com, TW for RTS and similar. On a TW line, also check the channel with S2.'],['On a TW intercom the detector may be off its frequency. It should not need a change.','See the 20 kHz adjustment on the model.']]],
 ['The radio does not transmit, Transmit light is on',[['The cable does not suit the radio.','Try the three ways of wiring one by one.'],['The radio needs a DC path on the microphone line.','Set J6 to ON.']]],
 ['No sound from the radio on the intercom',[['The radios may not hear each other.','Pull out the plugs of the radio and check that the two radios work together, with fresh batteries.'],['The volume of the radio at the TW-47 is too low.','Start at about half. The green light should flash with speech.'],['Somebody holds Call.','The radio cannot receive while it transmits. Let go of Call.']]],
 ['The red level light is on a lot',[['The radio at the TW-47 is too loud.','Turn down its volume. About 10 percent of the time red is right.']]],
 ['Too soft or too loud on the walkie-talkies',[['The Transmit level is not right.','Turn Transmit on the front.'],['The level does not suit the microphone input of the radio.','Change jumpers J8 and J7.']]],
 ['Noise or interference',[['The radio is too close to the intercom equipment.','Keep the radio and the TW-47 0.6 to 1.5 m away from the intercom station. Keep the cable apart from other intercom cables.']]]];
const Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,L=(c,t,f='')=>`<div class="r"><i class="l ${c} ${f}"></i><span>${t}</span></div>`;
const row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const heard=()=>s.rem&&!s.call,oc=v=>{const h=Math.round((v/30+12)*2)/2,x=((h-1)%12+12)%12+1;return Math.floor(x)+(x%1?':30':' o\'clock')},word=k=>'About '+oc(s[k]);
/* -140 to 140 stands for the way from stop to stop; the manual does not give the angle */
const Kn=(k,n)=>`<label><b>${n}</b><input type="range" data-r="${k}" min="-140" max="140" step="5" value="${s[k]}" aria-valuetext="${word(k)}"></label>`;
/* p.16 */
const LV=()=>!s.j8&&!s.j7?['+11 to -20 dBu','The loudest output.']:s.j8&&!s.j7?['-26 dBu','For most microphone inputs, such as electret.']:s.j8?['-30 to -57 dBu','For dynamic microphone inputs.']:['Not given','The manual does not describe J7 at ON with J8 at OFF. Set J8 to ON as well.'];
const J=k=>`<div class="x"><b>${k.toUpperCase()}</b>${Bt(k,s[k]?'ON':'OFF',s[k])}</div>`;
const P={
 talk:()=>`<div class="c">${L(s.call?'r1':'','Transmit On')}${L(heard()&&s.rem==2?'r1':'','Over','')}${L(heard()?'g1':'','Norm',s.rem==1?'fl':'')}</div><div class="c">${Bt('call','Hold Call on the intercom',s.call)}</div><b>On a remote walkie-talkie</b><div class="c">${REM.map((n,i)=>Bt('re'+i,n,s.rem==i)).join('')}</div><div class="g">${Kn('recv','Receive')}${Kn('xmit','Transmit')}</div>`,
 line:()=>`<div class="g"><div class="x"><b>S1, Intercom Compatibility</b>${Bt('s1',s.s1?'TW':'C-C',s.s1)}</div><div class="x"><b>S2, TW channel</b>${Bt('s2',s.s2?'PIN 3':'PIN 2',s.s2)}</div></div>`,
 mic:()=>`<div class="g">${['j6','j7','j8'].map(J).join('')}</div>`,
 cable:()=>`<label><b>Radio or way of wiring</b><select data-w>${WR.map((f,i)=>`<option value="${i}"${s.w==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`,
 fault:()=>`<label><b>What do you notice?</b><select data-f>${FT.map((f,i)=>`<option value="${i}"${s.f==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`};
const on=v=>v?'ON':'OFF';
const O={
 talk:()=>row('The walkie-talkies hear',s.call?'Your talk channel on the intercom. The radio at the TW-47 transmits.':'Nothing from the intercom. Hold Call to transmit.')+row('The intercom hears',s.call?(s.rem?'Not the person on the walkie-talkie: the radio cannot receive while it transmits. Let go of Call.':'Nothing from the radio while you hold Call.'):['Nothing: nobody talks.','The person on the walkie-talkie. The green light flashes along, with now and then a red flash.','The person on the walkie-talkie, too loud. Turn down the volume of the radio at the TW-47.'][s.rem])+`<div class="s"><span><b>Receive: <span id="wrecv">${word('recv')}</span></b><br><small>Radio to intercom. Only for radios without a volume knob.</small></span></div><div class="s"><span><b>Transmit: <span id="wxmit">${word('xmit')}</span></b><br><small>Intercom to walkie-talkies.</small></span></div>`,
 line:()=>row('Intercom',s.s1?'TW: RTS and similar':'Clear-Com')+row('Sound on the XLR',s.s1?(s.s2?'Pin 3, channel B':'Pin 2, channel A'):'Pin 3')+row('Call signal',s.s1?'A 20 kHz tone on the same pin':'A DC voltage on pin 3')+row('S2',s.s1?'Chooses the channel.':'Does nothing while S1 is at C-C.'),
 mic:()=>row('Level to the radio',LV()[0]+'. '+LV()[1])+row('J6',s.j6?'ON: a DC path on the microphone line, which some radios need before they transmit.':'OFF: no DC path on the microphone line.')+row('From the factory','J6 ON, J7 OFF and J8 OFF')+row('Where is ON?','ON joins the two pins nearest the front, OFF the two nearest the back.'),
 cable:()=>{const w=WR[s.w];return `<h2>${w[0]}</h2><div class="two">${row('Earphone plug','Tip to pin 6, shield to pin 1')+row('Microphone plug',`Tip to pin ${w[2]}, shield to pin 5`)+row('Join inside the 9-pin plug','Pins '+w[1].join(', and pins '))+row('Jumpers',`J6 ${on(w[3])}, J7 ${on(w[4])}, J8 ${on(w[5])}`)}</div>`+(w[6]?row('Good to know',w[6]):'')+row('Then',s.w>2?'Change J7 and J8 if the sound is too loud or too soft.':'If the radio does not transmit, try one of the other two ways.')},
 fault:()=>FT[s.f][1].map(([a,b])=>row(a,b)).join('')};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const h=heard(),st={tx:s.call,norm:h&&(s.rem==2||bl)?1:0,over:h&&s.rem==2?1:0,krecv:s.recv,kxmit:s.xmit,s1:s.s1,s2:s.s2,j6:s.j6,j7:s.j7,j8:s.j8};parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(heard()&&s.rem==1){bl^=1;post()}else bl=1},500);
const wire=()=>{const w=WR[s.w];[s.j6,s.j7,s.j8]=[w[3],w[4],w[5]]};
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(a=='call'){s.call^=1;cur='talk';msg=s.call?'Call is held: the red light is on and the radio transmits.':'Call is released: the radio can receive again.'}
 else if(a=='rem'||(q=/^re([0-2])$/.exec(a))){s.rem=q?+q[1]:(s.rem+1)%3;cur='talk';msg=!s.rem?'Nobody talks on the walkie-talkies.':s.call?'You do not hear them while you hold Call.':s.rem==1?'Good level: green flashes with the speech.':'Too loud: the red light is on.'}
 else if(a=='s1'){s.s1^=1;cur='line';msg=s.s1?'Set for RTS TW and similar.':'Set for Clear-Com.'}
 else if(a=='s2'){s.s2^=1;cur='line';msg='S2 is at PIN '+(s.s2?3:2)+'.'+(s.s1?'':' It does nothing until S1 is at TW.')}
 else if(/^j[678]$/.test(a)){s[a]^=1;cur='mic';msg=`${a.toUpperCase()} is now ${on(s[a])}.`}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';if(i=='cable')wire();draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
document.addEventListener('input',e=>{const k=e.target.dataset.r;if(k){s[k]=+e.target.value;e.target.setAttribute('aria-valuetext',word(k));$('#w'+k).textContent=word(k);post()}else if('f' in e.target.dataset){s.f=+e.target.value;$('#o').innerHTML=O.fault();post()}else if('w' in e.target.dataset){s.w=+e.target.value;wire();$('#o').innerHTML=O.cable();$('#say').textContent='The jumpers on the model now stand right for this wiring.';post()}});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
