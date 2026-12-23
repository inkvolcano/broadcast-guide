/* Working copy of the TR-701: follows the quick start guide and the datasheet. */
const $=q=>document.querySelector(q),s={power:1,call:0,vol:1,dip:[0,0,1,1,0,1],f:0,ear:0};let cur='sw',msg='';
const PAGES=[['sw','Lights and switches'],['con','Connect it'],['fault','Checks']];
const INFO={sw:'Tap a switch, send a call or change the volume.',con:'Choose your earphones.',fault:'Choose what you notice.'};
const SW=[0,['Headset output level','High','Low'],['Lowest volume','Silent','Not silent'],['Lights','Work normally','All stay dark'],0,0];
const EARS=[['Mono earphone','You hear the intercom sound. The output is mono.'],['Stereo earphones','Only one ear works. The jack is a stereo type, but its ring contact is not connected.']];
const FT=[['One ear is silent',[['This is normal with stereo earphones.','The ring contact of the jack is not connected, so only one ear works.']]],
 ['No lights',[['Switch 4 may be OFF.','All lights then stay dark. Put it ON.'],['Or the line brings no power.','The beltpack gets its power from the intercom cable, pin 2.']]],
 ['Too soft',[['Turn the volume up.','Clockwise is louder.'],['Still too soft?','Put switch 2 ON for the high headset level.']]],
 ['I still hear sound at the lowest volume',[['Switch 3 is OFF.','Put it ON. The lowest position is then silent.']]],
 ['Nobody hears me',[['The TR-701 is for listening only.','It has no microphone connection and no Talk key.']]]];
const VT=['Lowest','Halfway','Highest'],on=()=>s.power&&s.dip[3];
const Bt=(a,t,o)=>`<button data-a="${a}"${o==null?'':` aria-pressed="${!!o}"`}>${t}</button>`,L=(c,t)=>`<div class="r"><i class="l ${c}"></i><span>${t}</span></div>`,row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const dip=()=>`<svg class="dip" viewBox="0 0 430 200" role="group" aria-label="DIP switches"><rect x="2" y="2" width="426" height="196" rx="16" fill="#4d6885"/><rect x="20" y="16" width="390" height="168" rx="6" fill="#141618"/><text x="62" y="46">ON</text>${s.dip.map((v,i)=>`<g class="k" data-a="d${i+1}" tabindex="0" role="switch" aria-checked="${!!v}" aria-label="Switch ${i+1}${SW[i]?', '+SW[i][0]:', not used'}"><rect class="q" x="${32+i*62}" y="54" width="56" height="124" fill="#141618"/><rect x="${44+i*62}" y="58" width="32" height="76" fill="#4b4f52"/><rect x="${44+i*62}" y="${v?61:95}" width="32" height="36" fill="#f4f1e8"/><text x="${60+i*62}" y="166">${i+1}</text></g>`).join('')}</svg>`;
const P={
 sw:()=>`<div class="g"><div class="x"><b>Top</b>${L(on()?'g1':'','Power')}${L(on()&&s.call?'a1':'','CALL')}${Bt('power',s.power?'Take the power away':'Connect the power',s.power)}${Bt('call',s.call?'Stop the call':'Receive a call',s.call)}</div><div class="x"><b>Volume</b>${VT.map((t,i)=>Bt('v'+i,t,s.vol==i)).join('')}</div></div><b>Switches behind the belt clip</b>${dip()}`,
 con:()=>`<div class="c">${EARS.map(([n],i)=>Bt('e'+i,n,s.ear==i)).join('')}</div>`,
 fault:()=>`<label><b>What do you notice?</b><select data-f>${FT.map((f,i)=>`<option value="${i}"${s.f==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`};
const snd=()=>!s.power?'No sound: the beltpack has no power.':s.vol?'You hear the line'+(s.vol==2?', at the loudest position of the wheel.':'.'):s.dip[2]?'Silent, because switch 3 is ON.':'You still hear the line, because switch 3 is OFF.';
const O={
 sw:()=>row('What you hear',snd())+SW.map((q,i)=>q?row(`Switch ${i+1}: ${q[0]}`,`${s.dip[i]?'ON':'OFF'}. ${s.dip[i]?q[1]:q[2]}${s.dip[i]==[0,0,1,1][i]?' (factory setting)':''}`):'').join('')+row('Switches 1, 5 and 6','Not used'),
 con:()=>row('Result',EARS[s.ear][1])+row('Intercom cable','Standard microphone cable, 3-pin XLR, up to 500 feet (about 150 m). Pin 1 common, pin 2 power, pin 3 audio.')+row('Earphone plug','3.5 mm (1/8 inch) mini jack, 30 ohm or more'),
 fault:()=>FT[s.f][1].map(([a,b])=>row(a,b)).join('')};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:{power:s.power,call:s.power&&s.call,dip:s.dip}}},'*')}
function act(a){let q;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';const dark=s.power&&!s.dip[3]?' The light stays dark, because switch 4 is OFF.':'';
 if(a=='power'){s.power^=1;cur='sw';msg=s.power?'The intercom line brings power.'+(dark||' The Power light is green.'):'No power: all lights are off.'}
 else if(a=='call'){s.call^=1;cur='sw';msg=!s.call?'The call has ended.':!s.power?'Without power the Call light cannot work.':'Someone on the line calls.'+(s.dip[3]?' The Call light is on.':dark)}
 else if(q=/^v([012])$/.exec(a)){s.vol=+q[1];cur='sw';msg='Volume: '+VT[s.vol].toLowerCase()+'. '+snd()}
 else if(q=/^d([1-6])$/.exec(a)){const i=q[1]-1;s.dip[i]^=1;cur='sw';const o=s.dip[i];msg=`Switch ${i+1} is ${o?'ON':'OFF'}. `+(SW[i]?`${SW[i][0]}: ${SW[i][o?1:2].toLowerCase()}.`:'It is not used on the TR-701.')}
 else if(q=/^e([01])$/.exec(a)){s.ear=+q[1];cur='con';msg=EARS[s.ear][0]+' connected.'}
 else return;draw(a)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a)act(a)});
document.addEventListener('keydown',e=>{const g=e.target.closest?.('g[data-a]');if(g&&/^( |Enter)$/.test(e.key)){e.preventDefault();act(g.dataset.a)}});
document.addEventListener('input',e=>{if('f' in e.target.dataset){s.f=+e.target.value;$('#o').innerHTML=O.fault();post()}});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
