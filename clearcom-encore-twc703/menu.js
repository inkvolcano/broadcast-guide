/* Working copy of the TWC-703: switches, jumpers and light follow the user guide. Page numbers in comments are its pages. */
const $=q=>document.querySelector(q),s={mode:0,over:0,cta:1,ctb:1,oa:0,ob:0,j8:1,j9:1,j10:0,f:0};let cur='mode',msg='',bl=1;
const PAGES=[['mode','Ways of working'],['call','Call translation'],['jump','Jumpers'],['pins','Pins'],['fault','Problems']];
const INFO={mode:'Choose a way of working and see what to connect.',call:'Flip the two switches. Add a second adapter to see when it goes wrong.',jump:'Three jumpers on the circuit board. The manual expects you to need them only rarely.',pins:'Choose a connector to see its pins.',fault:'Choose what you notice.'};
/* pp.12-15; quick start p.1 */
const MODE=['Normal','With extra power','On its own'];
const MT=[['Two Clear-Com channels','Beltpacks set for TW, or a TW station','Nothing','The Clear-Com system'],['Two Clear-Com channels','Beltpacks set for TW, or a TW station','External power supply, PSU-EXT-003 or 453G042','The external supply powers the TW side, so the main station has less to do'],['Nothing: disconnect every Clear-Com line','Up to 12 RS-703 beltpacks, set for TW','External power supply, PSU-EXT-003 or 453G042','The external supply']];
const led=()=>!s.over?'g':s.mode?'f':'r';
const LT={g:'Green: normal.',r:'Red and steady: overload, without an external power supply.',f:'Red and flashing: overload, with an external power supply.'};
/* p.11 */
const PIN={cc:['Channel A and Channel B, female XLR',[['1','Common for sound and power, and the shield'],['2','DC power, 30 V nominal'],['3','Sound and call signal of this channel']]],tw:['TW, male XLR',[['1','Common for sound and power, and the shield'],['2','DC power and the TW sound channel'],['3','Sound of Clear-Com channel B']]]};let pin='tw';
const PN={tw:'TW output',cc:'Channel A and B inputs'};
const FT=[
 ['The light is red',[['Overload: too many beltpacks, or a short in a cable.','Take off beltpacks and check the cable on the TW output.'],['It flashes instead of staying on.','The meaning is the same. It flashes when an external power supply is connected.']]],
 ['The call signal keeps going round',[['Two or more TWC-703 adapters translate the call signal on the same channel.','Leave Call Translation at ON on one adapter for that channel, and OFF on the others.']]],
 ['Call signals do not reach an RS-703',[['The beltpack is not set for TW.','Set DIP switch 8 of the beltpack to RTS.'],['Call Translation is OFF and no other adapter does it.','Set the switch for that channel to ON.']]],
 ['On a TW station only channel B works',[['The station is on a normal Clear-Com line, without an adapter.','Put a TWC-703 in between.']]],
 ['Unstable sound or jumping level, used on its own',[['The channels are not terminated.','Open the case and check that jumpers J8 and J9 are ON.']]],
 ['Buzz on channel B during a call signal',[['Some RTS TW beltpacks cause this.','Open the case and set jumper J10 to ON.']]],
 ['A tone from radio interference',[['Clear-Com heard this at certain frequencies in its immunity tests.','Put ferrite clamps on the cables: one near the TWC-703 on the power supply cable, and one per XLR cable near the main station. Loop the cable once around the clamp.']]]];
const Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,L=(c,t,f='')=>`<div class="r"><i class="l ${c} ${f}"></i><span>${t}</span></div>`;
const row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`,Sw=(k,n)=>`<div class="x"><b>${n}</b>${Bt(k,s[k]?'ON':'OFF',s[k])}</div>`;
const lamp=()=>{const l=led();return L(l=='g'?'g1':'r1',l=='g'?'Power':'Short',l=='f'?'fl':'')};
const P={
 mode:()=>`${lamp()}<div class="c">${MODE.map((n,i)=>Bt('md'+i,n,s.mode==i)).join('')}</div><div class="c">${Bt('over','Overload or short on TW',s.over)}</div>`,
 call:()=>`<div class="g">${Sw('cta','Channel A')}${Sw('ctb','Channel B')}</div><b>A second TWC-703 on the same line</b><div class="c">${Bt('oa','Translates on A too',s.oa)}${Bt('ob','Translates on B too',s.ob)}</div>`,
 jump:()=>`<div class="g">${Sw('j8','J8, termination A')}${Sw('j9','J9, termination B')}${Sw('j10','J10, RTS mode')}</div><b>Way of working</b><div class="c">${MODE.map((n,i)=>Bt('jm'+i,n,s.mode==i)).join('')}</div>`,
 pins:()=>`<div class="c">${Object.keys(PN).map(k=>Bt('pn'+k,PN[k],pin==k)).join('')}</div>`,
 fault:()=>`<label><b>What do you notice?</b><select data-f>${FT.map((f,i)=>`<option value="${i}"${s.f==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`};
const ct=(me,ot)=>me&&ot?'Wrong: both adapters translate, so the call signal goes round in a loop. Switch one of them off.':me?'This adapter translates the call signal both ways.':ot?'Right: the other adapter translates, this one does not.':'No adapter translates the call signal on this channel.';
const tm=(j,n)=>s.mode<2?'Clear-Com power comes in on this channel, so the adapter adds no termination. Your main station or power supply normally does that.':j?`No Clear-Com power on this channel, so the adapter terminates channel ${n} by itself.`:`No termination on channel ${n}. The sound can become unstable: set the jumper to ON.`;
const O={
 mode:()=>['Channel A and B','TW','D.C. IN','Power comes from'].map((n,i)=>row(n,MT[s.mode][i])).join('')+row('Light',LT[led()])+(s.mode==1?row('Remote Mic Kill','From a Clear-Com main station it does not work with extra power.'):''),
 call:()=>row('Channel A',ct(s.cta,s.oa))+row('Channel B',ct(s.ctb,s.ob))+row('On the beltpacks','Set DIP switch 8 of an RS-703 to RTS.'),
 jump:()=>row('Channel A',tm(s.j8,'A'))+row('Channel B',tm(s.j9,'B'))+row('RTS Compatibility Mode',s.j10?'ON: extra termination on channel B, against a buzz with certain RTS TW beltpacks during a call signal.':'OFF: normal.')+row('From the factory','The manual says J8 ON, J9 ON and J10 OFF. In its photo the cap of J10 sits on the side marked ON, so look at your own unit.'),
 pins:()=>`<h2>${PIN[pin][0]}</h2>`+PIN[pin][1].map(([a,b])=>row('Pin '+a,b)).join(''),
 fault:()=>FT[s.f][1].map(([a,b])=>row(a,b)).join('')};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const l=led(),st={led:l=='g'?'g':l=='r'||bl?'r':0,cta:s.cta,ctb:s.ctb,j8:s.j8,j9:s.j9,j10:s.j10};parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(led()=='f'){bl^=1;post()}else bl=1},500);
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(a=='mode'||(q=/^md([0-2])$/.exec(a))){s.mode=q?+q[1]:(s.mode+1)%3;cur='mode';msg=MODE[s.mode]+': '+['two Clear-Com channels go to one TW cable.','as normal, but a separate power supply feeds the TW side.','a small two-channel system without a main station.'][s.mode]}
 else if(q=/^jm([0-2])$/.exec(a)){s.mode=+q[1];cur='jump';msg=s.mode<2?'J8 and J9 only do something when no Clear-Com power comes in.':'No Clear-Com power comes in, so J8 and J9 matter now.'}
 else if(a=='over'){s.over^=1;cur='mode';msg=s.over?LT[led()]+' The adapter limits the current.':'The overload is gone. '+LT.g}
 else if(a=='cta'||a=='ctb'){s[a]^=1;cur='call';msg=`Channel ${a=='cta'?'A':'B'}: call translation ${s[a]?'on':'off'}.`}
 else if(a=='oa'||a=='ob'){s[a]^=1;cur='call';msg=s[a]?'A second adapter now translates on this channel.':'The second adapter does not translate on this channel.'}
 else if(/^j(8|9|10)$/.test(a)){s[a]^=1;cur='jump';msg=`${a.toUpperCase()} is now ${s[a]?'ON':'OFF'}.`}
 else if(q=/^pn(cc|tw)$/.exec(a)){pin=q[1];cur='pins';msg=pin=='tw'?'Both channels and the power share three pins.':'Standard Clear-Com wiring, the same on both inputs.'}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
document.addEventListener('input',e=>{if('f' in e.target.dataset){s.f=+e.target.value;$('#o').innerHTML=O.fault();post()}});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
