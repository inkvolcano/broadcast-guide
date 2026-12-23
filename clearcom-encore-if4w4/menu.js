/* Working copy of the IF4W4: what each control does follows the instruction manual, the quick start guide and the datasheet. Page numbers in comments are PDF pages of the manual. */
const $=q=>document.querySelector(q),CH=['A','B','C','D'],s={l:{B:0,C:0,D:0},nt:'',lv:0,tx:{A:0,B:0,C:0,D:0}};let cur='link',msg='',w='line';
const PAGES=[['link','Link'],['null','Null'],['level','Levels'],['wire','Wiring']];
const INFO={link:'Flip the link switches and see who shares a partyline.',null:'Press Null Test for a channel and follow the steps.',level:'Choose a level and see what the light shows.',wire:'Choose what you want to connect.'};
/* p.8 */
const STEPS=['Plug an earphone or headset into Null Monitor. Do not put it on yet: the tone can start very loud.','Press Null Test of the channel. You hear a tone.','Turn R, L and C, each in the direction that makes the tone softer.','Go on until you no longer hear the tone.','Go over R, L and C again a few times for the best result.'];
/* p.9 */
const LV=[['Under -7 dBu','','The light is off. Turn Out up.'],['From -7 to +5 dBu','g1','Green. This is what you want to see most of the time.'],['Above +5 dBu','r1','Red. Now and then is fine. If it stays red, turn Out down.']];
/* pp.11-13 and quick start p.2 */
const WR={line:['Line-level device: camera system, radio, fiber',[['1','Receive +, from the output of the device'],['2','Receive -'],['3','Ground'],['4','Transmit +, to the input of the device'],['5','Transmit -']]],
 xlr:['Dynamic headset plug, 4-pin XLR',[['1','To XLR pin 4'],['2','To XLR pin 3'],['3','Ground'],['4','To XLR pin 1'],['5','To XLR pin 2']]],
 jack:['Dynamic headset plug, jack',[['1','To the ring'],['2 and 4','Together to the sleeve'],['3','Ground'],['5','To the tip']]],
 carbon:['Carbon headset plug, jack',[['1','To the ring'],['2 and 4','Together to the sleeve'],['3','Ground'],['5','To the tip']]],
 pl:['Partyline, 3-pin XLR',[['1','Ground'],['2','Power, 20 to 30 V DC'],['3','Sound']]]};
const WN={line:'Line-level device',xlr:'Headset, XLR',jack:'Headset, jack',carbon:'Carbon headset',pl:'Partyline'};
const L=(c,t)=>`<div class="r"><i class="l ${c}"></i><span>${t}</span></div>`,Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const and=l=>l.length<2?l[0]:l.slice(0,-1).join(', ')+' and '+l[l.length-1];
const P={
 link:()=>`<div class="g">${['B','C','D'].map(c=>`<div class="x"><b>Link A + ${c}</b>${Bt('l'+c,s.l[c]?'On':'Off',s.l[c])}</div>`).join('')}</div>`,
 null:()=>`<div class="g">${CH.map(c=>`<div class="x"><b>Channel ${c}</b>${Bt('nt'+c,'Null Test',s.nt==c)}</div>`).join('')}</div>`,
 level:()=>`<b>Sound to the four-wire device</b><div class="c">${LV.map((v,i)=>Bt('lv'+i,v[0],s.lv==i)).join('')}</div>${L(LV[s.lv][1],'Level')}<b>4-Wire Transmit Level, on the rear</b><div class="g">${CH.map(c=>`<div class="x"><b>${c}</b>${Bt('tx'+c,s.tx[c]+' dB')}</div>`).join('')}</div>`,
 wire:()=>`<div class="c">${Object.keys(WN).map(i=>Bt('w'+i,WN[i],w==i)).join('')}</div>`};
const O={
 link:()=>{const g=['A',...['B','C','D'].filter(c=>s.l[c])],o=['B','C','D'].filter(c=>!s.l[c]);return row(g.length>1?'Channels '+and(g):'Channel A',g.length>1?'These share one partyline: everybody on it hears the devices of all these channels.':'Works alone.')+o.map(c=>row('Channel '+c,'Works alone, on its own partyline.')).join('')},
 null:()=>`<h2>${s.nt?'Channel '+s.nt:'Steps for each channel'}</h2>`+STEPS.map((t,i)=>`<div class="s"><span><b>${i+1}</b> <small>${t}</small></span></div>`).join('')+row('It does not get silent?','Check the termination of the partyline. The null works with 122 to 1219 m of partyline cable.')+row('When to do it again','After you change the length of the cable or the number of stations.'),
 level:()=>row('Out',LV[s.lv][2])+row('In','Sets the other direction: how loud the device is on the partyline. It has no light, so listen at a station.')+row('Start position','Put In and Out in the middle, at 12 o\'clock.')+row('Rear switch','Put it at -20 or -40 dB for a device that expects a softer signal, such as a microphone input.'),
 wire:()=>`<h2>${WR[w][0]}</h2><div class="two">${WR[w][1].map(([a,b])=>`<div class="s"><span><b>${a}</b> <small>${b}</small></span></div>`).join('')}</div>${w=='pl'?row('Good to know','Each channel gets its power from its own partyline: 40 mA, and 50 mA at most.'):row('Good to know','Switch the sidetone of the device fully off.')}`};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const st={};for(const c of CH){st['tx'+c]=s.tx[c];if(c!='A')st['l'+c]=s.l[c]}parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(q=/^l([BCD])$/.exec(a)){s.l[q[1]]^=1;cur='link';msg=s.l[q[1]]?`Channel ${q[1]} now shares the partyline of channel A.`:`Channel ${q[1]} works alone again.`}
 else if(q=/^nt([A-D])$/.exec(a)){s.nt=q[1];cur='null';msg=`The test tone for channel ${q[1]} is in Null Monitor. Now turn R, L and C of channel ${q[1]}. This copy does not play the tone.`}
 else if(q=/^lv([0-2])$/.exec(a)){s.lv=+q[1];cur='level';msg=LV[s.lv][2]}
 else if(a=='lvl'){s.lv=(s.lv+1)%3;cur='level';msg=LV[s.lv][0]+'. '+LV[s.lv][2]}
 else if(q=/^tx([A-D])$/.exec(a)){const c=q[1];s.tx[c]=s.tx[c]==-40?0:s.tx[c]-20;cur='level';msg=`Channel ${c}: the output to the four-wire device is now ${s.tx[c]?'lowered, at '+s.tx[c]+' dB':'at full level, 0 dB'}.`}
 else if(q=/^w(line|xlr|jack|carbon|pl)$/.exec(a)){w=q[1];cur='wire'}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
