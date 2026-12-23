/* Working copy of the TWC-701 and TWC-704: follows the instruction manual. Page numbers in comments are PDF pages. */
const $=q=>document.querySelector(q),four=location.hash.slice(1)=='twc704',N=four?4:1,NM=four?'TWC-704':'TWC-701',s={sh:[0,0,0,0],trip:0,f:0};let cur='over',msg='';
const PAGES=[['over','Short and overload'],['call','Call signals'],['pins','Pins'],['fault','Checks']];
const INFO={over:four?'Make a short on one of the four TW lines and take it away again.':'Make a short on the TW line, take it away and press Reset.',call:'Choose where the call starts.',pins:'Choose a connector to see its pins.',fault:'Choose what you notice.'};
/* p.8 and the partyline guide, PDF p.17 */
const CL=[['Call on channel A',0],['Call on channel B',1]];let ch=1,pin='tw';
const PIN={tw:['TW, male XLR',[['1','Common for sound and power, and the shield'],['2','DC power and the sound of channel A'],['3','Channel B: sound and call signal']]],cc:['Channel A and Channel B, female XLR',[['1','Common for sound and power, and the shield'],['2','DC power'],['3','Sound and call signal of this channel']]]},PN={tw:'TW output',cc:'Channel A and B inputs'};
const FT=[
 [four?'A PWR light is off':'The Short light is on',[['Short or overload on the TW line.','Check the cables, or take off some stations.'+(four?' The unit starts again by itself.':' Then press Reset.')],...(four?[['No power on the Clear-Com lines of that unit.','Check the main station or power supply.']]:[])]],
 ['Only channel B works on a TW station',[['The station is on a normal Clear-Com line.','Connect it to the TW output of the adapter.']]],
 ['Channel A is soft or sounds different',[['A station without TW is on the TW line. It loads channel A.','Take that station off. Nothing is damaged.']]],
 ['No call signal on channel A',[['The Clear-Com call signal is a DC voltage. The adapter cannot pass it on channel A.','Use channel B for calls, or the newer TWC-703, which translates the call signal.']]]];
const Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,L=(c,t)=>`<div class="r"><i class="l ${c}"></i><span>${t}</span></div>`,row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const P={
 over:()=>four?`<div class="g">${s.sh.map((v,i)=>`<div class="x"><b>Unit ${i+1}</b>${L(v?'':'g1','PWR')}${Bt('sh'+i,v?'Take the short away':'Make a short',v)}</div>`).join('')}</div>`:`${L(s.trip?'r1':'','Short')}<div class="c">${Bt('sh0',s.sh[0]?'Take the short away':'Make a short',s.sh[0])}${Bt('reset','Reset')}</div>`,
 call:()=>`<div class="c">${CL.map(([n],i)=>Bt('ch'+i,n,ch==i)).join('')}</div>`,
 pins:()=>`<div class="c">${Object.keys(PN).map(k=>Bt('pn'+k,PN[k],pin==k)).join('')}</div>`,
 fault:()=>`<label><b>What do you notice?</b><select data-f>${FT.map((f,i)=>`<option value="${i}"${s.f==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`};
const O={
 over:()=>(four?s.sh.map((v,i)=>row('TW output '+(i+1),v?'Off, because of the short. It comes back by itself.':'Has power.')).join(''):row('TW output',s.trip?'Off. '+(s.sh[0]?'Take the short away first, then press Reset.':'The short is gone. Press Reset.'):'Has power.'))+row('Trips at',four?'1.1 A per TW output':'1.6 A'),
 call:()=>ch?row('Through the adapter','Yes. Channel B passes straight through, sound and call signal.')+row('On an RS-703 beltpack','Gets and sends calls on channel B.'):row('Through the adapter','No. The Clear-Com call signal is a DC voltage, and channel A shares its wire with the DC power.')+row('On an RS-703 beltpack','No calls on channel A. Talking and listening works on both channels.')+row('Calls on both channels','The newer TWC-703 translates the call signal.'),
 pins:()=>`<h2>${PIN[pin][0]}</h2>`+PIN[pin][1].map(([a,b])=>row('Pin '+a,b)).join(''),
 fault:()=>FT[s.f][1].map(([a,b])=>row(a,b)).join('')};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const st={short:s.trip};s.sh.forEach((v,i)=>st['p'+i]=v?0:1);parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if((q=/^sh([0-3])$/.exec(a))&&+q[1]<N){const i=+q[1];s.sh[i]^=1;cur='over';if(four)msg=s.sh[i]?`Short on TW line ${i+1}: its green light goes out. The other three keep working.`:`The short is gone. Unit ${i+1} starts again by itself.`;else{if(s.sh[0])s.trip=1;msg=s.sh[0]?'Short on the TW line: the red light comes on and the output switches off.':'The short is gone, but the output stays off until you press Reset.'}}
 else if(a=='reset'&&!four){cur='over';if(s.trip&&!s.sh[0]){s.trip=0;msg='The output is on again.'}else msg=s.trip?'The short is still there. Take it away first.':'Nothing to reset: the output is on.'}
 else if(q=/^ch([01])$/.exec(a)){ch=+q[1];cur='call';msg=ch?'A call on channel B gets through.':'A call on channel A does not get through.'}
 else if(q=/^pn(cc|tw)$/.exec(a)){pin=q[1];cur='pins';msg=pin=='tw'?'Both channels and the power share three pins.':'Standard Clear-Com wiring, the same on both inputs.'}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
document.addEventListener('input',e=>{if('f' in e.target.dataset){s.f=+e.target.value;$('#o').innerHTML=O.fault();post()}});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
