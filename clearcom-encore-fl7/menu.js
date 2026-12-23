/* Working copy of the FL-7: follows the instruction manual. Page numbers in comments are PDF pages. */
const $=q=>document.querySelector(q),s={call:0,mode:1,b:2,t:1,after:0,on:0,left:0};let cur='call',msg='',T=[];
const PAGES=[['call','Call'],['pins','Connection'],['mount','Wall mounting'],['show','Example']];
const INFO={call:'Start a call, as if someone presses the call button on a station.',pins:'Both connectors are wired the same. The line runs through.',mount:'The picture shows the wall, with the front of the FL-7 at the top.',show:'From the manual: a concert with a two-channel main station. Choose a place.'};
const M=['Flash','Both','Tone'],LV=['Low','Middle','High'],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* p.8 to 10 */
const SH=[['Lighting director','A','The spot operators, the stage manager and the audio engineer.'],['House engineer','B','Tech support, the stage manager and the lighting director.'],['Monitor engineer','B','Tech support, the stage manager and the lighting director.']];let sh=0;
const Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const lit=()=>(s.call||s.after)&&s.mode<2,ring=()=>s.call&&s.mode>0;
const P={
 call:()=>`<div class="r"><i class="l big ${lit()&&(s.on||still)?'r1':''}" id="lamp"></i><span id="lt"></span></div><div class="c">${Bt('call',s.call?'Stop the call':'Start a call',s.call)}${Bt('two','Two short calls')}</div><b>Switch</b><div class="c">${M.map((n,i)=>Bt('m'+i,n,s.mode==i)).join('')}</div><div class="two"><div class="x"><b>Brightness</b><div class="c">${LV.map((n,i)=>Bt('b'+i,n,s.b==i)).join('')}</div></div><div class="x"><b>Tone Level</b><div class="c">${LV.map((n,i)=>Bt('t'+i,n,s.t==i)).join('')}</div></div></div>`,
 pins:()=>'',
 mount:()=>`<svg viewBox="0 0 320 214" role="img" aria-label="Two screws, 70 mm apart, 13 mm from the right side of the case, 44 mm below the tips of the controls" style="width:100%;max-width:420px;height:auto;justify-self:center" fill="none" stroke="#dfe6ea" stroke-width="1.5" font-family="Barlow,sans-serif" font-size="13"><path d="M30 200V34H232V200"/><path d="M118 34V22h10V34M157 34V22h10V34M200 34V22h10V34" stroke="#93a3ae"/><circle cx="64" cy="112" r="5"/><circle cx="206" cy="112" r="5"/><g stroke="#6fd3cd"><path d="M64 88H206M206 140H232M250 22V112"/><path d="M64 80v24M206 80v24M206 120v28M232 132v16M214 22h44M216 112h42" stroke-dasharray="3 3"/></g><g stroke="none" fill="#f1f4f6"><text x="135" y="82" text-anchor="middle">70 mm (2 3/4")</text><text x="240" y="156" text-anchor="start">13 mm (1/2")</text><text x="256" y="64">44 mm</text><text x="256" y="80">(1 3/4")</text><text x="131" y="170" text-anchor="middle">Not to scale</text></g></svg>`,
 show:()=>`<div class="c">${SH.map(([n],i)=>Bt('p'+i,n,sh==i)).join('')}</div>`};
const O={
 call:()=>row('Light',s.mode==2?'Off: the switch is on Tone.':s.call?'Flashes twice a second.':s.after?'Flashes for a few more seconds, so nobody misses it.':'Off until a call comes in.')+row('Ringing',!s.mode?'Off: the switch is on Flash.':s.call?'Rings, as long as the call lasts.':'Silent until a call comes in.'),
 pins:()=>row('Pin 1','Ground: shield or drain wire')+row('Pin 2','Power')+row('Pin 3','Sound and call signal')+row('Takes from the line','10 mA at most at rest, 90 mA at most in use. That is about the same as three beltpacks or one speaker station.')+row('Voltage','20 to 30 V DC, from the intercom line. No power supply of its own.'),
 mount:()=>row('Screws','#6, with wall plugs that suit the wall')+row('On the FL-7','Two keyhole slots in the bottom'),
 show:()=>row('Flasher on','Channel '+SH[sh][1])+row('Who can call this person',SH[sh][2])};
function lamp(){const l=$('#lamp'),v=lit()&&(s.on||still);if(l){l.classList.toggle('r1',!!v);l.style.opacity=v?[.45,.7,1][s.b]:1;$('#lt').textContent=(lit()?'Flashing':'Light off')+(ring()?', ringing':', silent')}}
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];lamp();if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:{flash:lit()&&(s.on||still)?1:0,b:[.15,.5,1][s.b],mode:s.mode}}},'*')}
/* two flashes a second (p.11): a change every 250 ms. The manual says "a few seconds" after the call; here 3 */
let clock=0;const run=()=>{if(clock)return;s.on=1;clock=setInterval(()=>{s.on^=1;if(!s.call&&!lit()){clearInterval(clock);clock=0;s.on=0}lamp();post()},250)};
function set(v){clearTimeout(s.left);s.call=v;s.after=v?0:1;if(!v)s.left=setTimeout(()=>{s.after=0;s.on=0;msg='The light is off again.';if(cur=='call')draw();else post()},3000);run()}
const stop=()=>{T.forEach(clearTimeout);T=[]};
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(a=='call'){stop();cur='call';set(s.call?0:1);msg=s.call?(['The light flashes. The tone stays silent.','The light flashes and the tone rings.','The tone rings. The light stays off.'][s.mode]):(s.mode<2?'The call has ended'+(s.mode?', and the ringing stops at once':'')+'. The light goes on for a few seconds.':'The call has ended, and the ringing stops at once.')}
 else if(a=='two'){stop();cur='call';msg=s.mode?'Two rings. The light keeps flashing in between'.replace(/ The light.*/,s.mode==1?' The light keeps flashing in between.':''):'The switch is on Flash, so nobody hears the two rings. The light just keeps flashing.';const M0=msg;set(1);[[700,0],[1200,1],[1900,0]].forEach(([t,v])=>T.push(setTimeout(()=>{set(v);msg=M0;if(cur=='call')draw()},t)))}
 else if(q=/^m([0-2])$/.exec(a)){s.mode=+q[1];cur='call';msg=['Only the light shows a call.','Light and ringing show a call.','Only the ringing shows a call.'][s.mode]}
 else if(q=/^b([0-2])$/.exec(a)){s.b=+q[1];cur='call';msg='Brightness: '+LV[s.b].toLowerCase()+'. It changes only the light.'}
 else if(q=/^t([0-2])$/.exec(a)){s.t=+q[1];cur='call';msg='Tone Level: '+LV[s.t].toLowerCase()+'. It changes only the ringing.'}
 else if(q=/^p([0-2])$/.exec(a)){sh=+q[1];cur='show'}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
