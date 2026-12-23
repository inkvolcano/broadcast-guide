/* Working copy of the MT-701: follows the quick start guide and the datasheet. */
const $=q=>document.querySelector(q),s={pa:1,pb:1,c:'',w:0,f:0};let cur='try',msg='';
const PAGES=[['try','Lights and calls'],['con','Connect it'],['fault','Checks']];
const INFO={try:'Start a call on one side, or take the power away.',con:'Choose what you want to do.',fault:'Choose what you notice.'};
const W=[['Take out hum',['Unplug one end of the partyline cable from your equipment. Plug that end into one side of the MT-701.','Plug a new cable into the other side of the MT-701.','Plug the other end of the new cable in where the old cable was.']],['Link two partylines',['Connect partyline A to side A.','Connect partyline B to side B.','Leave just one termination on in the two systems together.']]];
const FT=[['Calls do not pass',[['One side has no power.','Both Power lights must be green for calls. Check the main station or power supply of the side without a light.']]],['No sound',[['Power is not the cause.','Sound passes even without power on either end. Check the cables.']]],['It does not work on HelixNet',[['The MT-701 is for analog partylines only.','It does not work on a digital HelixNet line.']]]];
const both=()=>s.pa&&s.pb,lv=x=>!s.c||!both()?0:s.c==x?.3:1;
const Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,L=(c,t,o=1)=>`<div class="r"><i class="l ${c}" style="opacity:${o}"></i><span>${t}</span></div>`,row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const P={
 try:()=>`<div class="g">${['a','b'].map(x=>{const X=x.toUpperCase(),v=lv(x);return `<div class="x"><b>Side ${X}</b>${L(s['p'+x]?'g1':'','Power')}${L(v?'a1':'',v?(v<1?'Call, dim':'Call, bright'):'Call',v&&v<1?.55:1)}${Bt('p'+x,s['p'+x]?'Take the power away':'Give it power',!!s['p'+x])}${Bt('c'+x,s.c==x?'Stop the call':'Call from side '+X,s.c==x)}</div>`}).join('')}</div>`,
 con:()=>`<div class="c">${W.map(([n],i)=>Bt('w'+i,n,s.w==i)).join('')}</div>`,
 fault:()=>`<label><b>What do you notice?</b><select data-f>${FT.map((f,i)=>`<option value="${i}"${s.f==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`};
const O={
 try:()=>row('Talking','Passes both ways. It does not need power.')+row('Calls',both()?'Pass both ways, because both sides have power.':'Do not pass. Calls need power on both sides.'+(s.c?' What the Call lights do then is not in the documents.':'')),
 con:()=>W[s.w][1].map((t,i)=>row(i+1,t)).join('')+row('Cables','Standard 3-pin microphone cables')+(s.w?'':row('Termination','Only one is needed in all that is connected.')),
 fault:()=>FT[s.f][1].map(([a,b])=>row(a,b)).join('')};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:{pa:s.pa,pb:s.pb,ca:lv('a'),cb:lv('b')}}},'*')}
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(q=/^p([ab])$/.exec(a)){s[a]^=1;cur='try';const X=q[1].toUpperCase();msg=s[a]?`Side ${X} has power: its light is green.`:`Side ${X} has no power. Sound still passes, calls do not.`}
 else if(q=/^c([ab])$/.exec(a)){s.c=s.c==q[1]?'':q[1];cur='try';const X=q[1].toUpperCase(),Y=X=='A'?'B':'A';msg=!s.c?'The call has ended. Both Call lights go out.':both()?`Someone on side ${X} calls. The light on side ${X} is dim, the light on side ${Y} is bright.`:'The call does not reach the other side: both sides need power.'}
 else if(q=/^w([01])$/.exec(a)){s.w=+q[1];cur='con';msg=s.w?'The MT-701 goes between the two systems.':'The MT-701 goes into the cable where the hum comes in.'}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
document.addEventListener('input',e=>{if('f' in e.target.dataset){s.f=+e.target.value;$('#o').innerHTML=O.fault();post()}});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
