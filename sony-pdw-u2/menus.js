/* Practice panel of the PDW-U2: what the lamps and buttons do. Source: Operation Manual 4-291-936-02(1), p. 35, 36, 40 and 41. */
if(document.getElementById('lamps')){const $=i=>document.getElementById(i),URL='https://archive.org/download/manualzilla-id-6561753/6561753.pdf#page=';
/* st: idle, use (the computer uses the disc), hold (waits before it writes the management data) */
const S={on:true,disc:null,st:'idle',t0:0,after:null,os:'win',err:null};let last='';
const LONG='PFD128QLW',need=()=>S.disc==LONG?12:5;
const say=(h,x,...p)=>{$('tip').innerHTML=`<b>${h}</b><p>${x}</p><p>${p.map(n=>`<a href="${URL+n}" target="_blank" rel="noopener">Manual, page ${n}</a>`).join(' ')}</p>`;size()};
const size=()=>parent.postMessage({sim:{h:$('wrap').offsetHeight+2}},'*');
const blink=(hz,t)=>Math.floor(t*hz*2)%2==0;
const out=()=>{S.disc=null;S.st='idle';S.after=null;say('The disc comes out','The DISC IN lamp goes out.',36,41)};
const off=()=>say('The drive is off','Press the power button first.',36);
function lit(){const t=performance.now()/1000,d=t-S.t0;if(!S.on)return {power:false,access:false,error:false,disc:false};return {power:true,disc:!!S.disc,access:S.st=='use'?blink(4,d):S.st=='hold'?blink(1,d):false,error:S.err=='error'?blink(4,d):S.err=='alarm'?blink(1,d):false}}
function tick(){if(S.on&&S.st=='hold'&&performance.now()/1000-S.t0>need()){S.st='idle';if(S.after)out();else say('The management data is written','The ACCESS lamp is out. You can turn the drive off safely now.',35)}
 const l=lit(),j=JSON.stringify(l);if(j!=last){last=j;for(const k in l)document.querySelector('#'+k+' i').classList.toggle('on',l[k]);parent.postMessage({sim:{state:{lit:l}}},'*')}}
const hold=()=>{S.st='hold';S.t0=performance.now()/1000;say('The drive waits before it writes',`The ACCESS lamp flashes once a second. With a ${S.disc} this takes ${S.disc==LONG?'about four minutes. This copy takes 12 seconds.':'about five seconds.'} Do not turn the drive off and do not pull out a cable now.`,35)};
const A={
power(){if(S.on){if(S.st!='idle')return say('Do not turn the drive off now','The ACCESS lamp flashes. Turning the drive off now can cost you data on the disc. This copy keeps it on.',35);S.on=false;S.err=null;say('The drive is off','A disc stays in the drive. EJECT may not work without power. The manual eject mechanism does.',36,41)}else{S.on=true;say('The drive is on','The power lamp lights green.',35,36)}},
load(){if(!S.on)return off();if(S.disc)return say('There is a disc in the drive already','Eject it first.',36);S.disc=$('type').value;S.st='idle';say('The drive pulls the disc in','Put it in with the label side to the right. The DISC IN lamp lights green.',36,41)},
eject(){if(!S.on)return say('The drive is off','EJECT may not work without power. Use the manual eject mechanism.',41);if(!S.disc)return say('There is no disc in the drive','Put a disc in first.',41);if(S.os=='mac')return say('EJECT does nothing now','The button is off while the drive is connected to a Macintosh. Eject from the computer.',36);if(S.st=='use')return say('EJECT does nothing now','The computer uses the disc. Stop that first, or eject from the computer.',36);if(S.st=='hold'){S.after=1;return say('The disc comes out in a moment','The drive writes the management data first.',35)}out()},
peject(){if(!S.on)return off();if(!S.disc)return say('There is no disc in the drive','Put a disc in first.',41);if(S.st=='use')return say('The software may not allow this now','While a file on the disc is in use, the software on the computer limits ejecting. This copy waits until you stop.',36,41);if(S.st=='hold'){S.after=1;return say('The disc comes out in a moment','The drive writes the management data first.',35)}out()},
use(){if(!S.on)return off();if(!S.disc)return say('There is no disc in the drive','Put a disc in first.',41);S.after=null;S.st='use';S.t0=performance.now()/1000;say('The computer uses the disc','The ACCESS lamp flashes blue. The manual does not say how fast, so the speed here is ours.',35)},
stop(){if(S.st!='use')return say('The computer does not use the disc','Choose Use the disc first.',35);hold()},
error(){if(!S.on)return off();S.err='error';S.t0=performance.now()/1000;say('Error','The lamp flashes red four times a second. This is mostly a hardware fault. Look at the alarm log of the utility software. Can you not open it? Contact Sony service.',35,36)},
alarm(){if(!S.on)return off();S.err='alarm';S.t0=performance.now()/1000;say('Alarm','The lamp flashes red once a second. Look at the alarm log of the utility software. Some alarms flash for five seconds only.',36)},
clear(){S.err=null;say('The fault is gone','The red lamp goes out.',36)},
os(v){S.os=v;say(v=='mac'?'Connected to a Macintosh':'Connected to a Windows computer',v=='mac'?'The EJECT button does not work now. Eject from the computer.':'The EJECT button works while the disc is not in use.',36);draw()}};
const draw=()=>document.querySelectorAll('[data-os]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.os==S.os));
const act=a=>{const [c,v]=a.split(':');A[c]?.(v);tick()};
/* a jump from the page puts the drive in the state that the item describes */
function go(g){const [c,v]=String(g).split(':');S.on=true;S.err=null;const ready=()=>{if(!S.disc)S.disc=$('type').value};
 if(c=='disc'){$('type').value=v;S.disc=null;S.st='idle';A.load()}else if(c=='load'){S.disc=null;S.st='idle';A.load()}else if(c=='access'){ready();A.use()}else if(c=='hold'){ready();hold()}else if(c=='eject'){ready();S.st='idle';say('Try the EJECT button','A disc is loaded. Press EJECT, or use the disc first and see what changes.',36)}else if(c=='power'){S.st='idle';say('The drive is on','The power lamp is green. The power button is on the back.',35,36)}else A[c]?.();tick()}
$('type').onchange=()=>{if(S.disc)say('The new choice is for the next disc','Eject the disc that is in the drive first.',41)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',size);
draw();say('The drive is on','Put a disc in, use it from the computer, and see what the lamps and the EJECT button do.',35,36);setInterval(tick,60);tick();document.fonts?.ready?.then(size);window.__sim={act,go,S,lit}}
