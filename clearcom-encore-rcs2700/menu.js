/* Working copy of the RCS-2700 panel. What each control does follows the manual; the times are shortened. */
const $=q=>document.querySelector(q),AD=['M','1','2','3','4','5','A','B'];
const s={pwr:1,p:1,pend:0,blank:0,mode:'',cc:0,code:0,lock:0,adr:0,term:Array(8).fill(1),bad:0,boot:0,n:0,CC:0};let cur='front',msg='',tm=[];
const PAGES=[['front','Front panel'],['contact','Contact'],['rear','Rear settings'],['map','Factory presets']];
const INFO={front:'This is one unit, set as main unit. The display shows the current preset.',contact:'A button or relay on the rear can choose a preset. This works with the panel locked too.',rear:'Switch the power off before you turn the address switch.',map:'A new panel has these connections in all 14 presets. You change them with a PC or an RCU-67.'};
const Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,L=(c,t,f='')=>`<div class="r"><i class="l ${c} ${c?f:''}"></i><span>${t}</span></div>`,row=(n,t,b)=>`<div class="s"><span><b>${n}</b><br><small>${t}</small></span>${b||''}</div>`;
const main=()=>s.adr==0,fac=()=>s.adr>5,disp=()=>!s.pwr||s.blank?'':s.CC?'CC':s.boot?'':!main()?(fac()?'':'U'+AD[s.adr]):s.mode=='L'?(s.cc<0?'L_':'L'+s.cc):s.mode=='C'?(s.cc<0?'C_':'C'+s.cc):String(s.pend||s.p);
const lamp=()=>({p:s.pwr,d:s.pwr&&!s.boot&&!s.CC,x:s.pwr&&!s.boot&&(s.bad||!main()),f:s.pwr&&(s.boot||s.bad),l:s.pwr&&s.lock});
const face=()=>{const q=lamp();return `<div class="c" style="gap:18px;align-items:center"><div>${L(q.p?'g1':'','Power')}${L(q.d?'g1':'','Data')}${L(q.x?'g1':'','Sys Exp',s.bad?'fl':'')}${L(q.f?'r1':'','Fault')}</div><div><small>Preset/Code</small><div class="d" role="status" aria-label="Display">${disp()||' '}</div></div>${L(q.l?'a1':'','Locked')}</div>`};
const P={
 front:()=>face()+`<div class="g"><div class="x"><b>Preset</b>${Bt('preset','Press')}${Bt('presetH','Hold until blank')}</div><div class="x"><b>Code</b>${Bt('code','Press')}${Bt('codeH','Hold 3 seconds')}</div><div class="x"><b>Lock</b>${Bt('lock','Press')}${Bt('lockH','Hold 3 seconds')}</div></div><div class="c">${Bt('both','Hold Code and Lock together')}</div>`,
 contact:()=>face()+`<div class="c">${Bt('close','Close it briefly')}${Bt('closeH','Close it for 3 seconds')}${Bt('open','Leave it open')}</div>`,
 rear:()=>face()+`<div class="c">${Bt('pwr',s.pwr?'Power is on':'Power is off',s.pwr)}${Bt('adr','Address: '+AD[s.adr])}${Bt('reset','Hold Code Reset while the power comes on')}</div>`,map:()=>''};
const O={
 front:()=>row('Unlock code',s.code?'Now '+s.code+'. You can lock the panel.':'0, from the factory. With 0 you cannot lock the panel.')+row('Units',s.bad?'Two units have a wrong number. The main unit does not finish its start-up.':'The numbers of all units are right.',Bt('bad',s.bad?'Set them right':'Make a mistake',s.bad)),
 contact:()=>row('Times counted',s.n?s.n+(s.n>14?': there is no such preset.':': preset '+s.n+' when you hold it.'):'None yet. Once is preset 1, twice is preset 2.')+row('Time for counting','Closed for 0.25 to 1 second, open for 0.25 to 1 second.')+row('Time for the change','Closed for 3 seconds or more. Open for 2 seconds cancels it.'),
 rear:()=>row('Address '+AD[s.adr],main()?'Main unit. Also right for a single unit.':fac()?'Only for tests in the factory. Do not use it.':'Expansion unit '+AD[s.adr]+': sources '+(s.adr%2?'8 to 15':'1 to 8, or 1 to 7 if there is a unit 1')+', destinations '+['1 to 24','25 to 48','49 to 72'][s.adr>>1]+'.')+`<h2>Termination switches</h2><div class="c">${s.term.map((v,i)=>Bt('t'+(i+1),(i+1)+(v?' On':' Off'),v)).join('')}</div><small>${s.adr<2?'On this unit they are normally all on. Switch the termination off on the main station and the power supply.':'On this unit they are off, except for sources that you do not use.'}</small>`,
 map:()=>`<table class="t"><tr><th>Source</th><th>Destinations</th></tr>${Array.from({length:8},(_,i)=>`<tr><td>${i+1}</td><td>${i+1}, ${i+9}, ${i+17}</td></tr>`).join('')}</table>`};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const q=lamp();parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:{pwr:s.pwr,disp:disp(),data:q.d?1:0,sys:q.x?1:0,fault:q.f?1:0,lock:q.l?1:0,adr:s.adr,term:[...s.term]}}},'*')}
const later=(f,t)=>tm.push(setTimeout(()=>{f();draw()},t)),stop=()=>{tm.forEach(clearTimeout);tm=[];s.blank=s.boot=s.CC=0};
const change=n=>{s.pend=0;s.p=n;s.blank=1;msg='The relays click while the panel changes. A real unit needs about 2 seconds.';later(()=>{s.blank=0;msg='Preset '+n+' is in use.'},1200)};
const boot=()=>{s.boot=1;msg='The unit starts: Power and Fault are on. This takes about '+(main()?5:2)+' seconds.';later(()=>{s.boot=0;msg=main()?'Ready. The display shows the current preset.':fac()?'A and B are only for tests in the factory.':'Ready. An expansion unit shows its own number.'},1500)};
const wake=()=>{if(!s.pwr){msg='The panel has no power. Switch it on under Rear settings.';return 0}if(s.boot||s.blank||s.CC)return 0;if(!main()){msg='You choose presets on the main unit. Set the address back to M to try it.';return 0}if(s.bad){msg='The start-up does not finish, because of a wrong unit number.';return 0}return 1};
const C={
 preset(){s.mode='';if(s.lock){msg='The Preset button is locked.';return}s.pend=(s.pend||s.p)%14+1;msg='Preset '+s.pend+' is chosen, but not in use yet. Hold Preset until the display goes blank.'},
 presetH(){s.mode='';if(s.lock){msg='The Preset button is locked.';return}change(s.pend||s.p)},
 code(){if(!s.mode){msg='Hold Code for 3 seconds to unlock, or hold it together with Lock to change the code.';return}s.cc=(s.cc+1)%10;msg='Press Code until you see '+(s.mode=='L'?'the new code':'your code')+'. Then press Lock. A real unit also has letters and signs.'},
 codeH(){s.pend=0;if(!s.lock){msg='The panel is not locked.';return}s.mode='C';s.cc=-1;msg='C_ : enter the unlock code with Code.'},
 lock(){if(!s.mode){msg='Hold Lock for 3 seconds to lock the panel.';return}if(s.cc<0){msg='Press Code first, until you see a number.';return}if(s.mode=='L'){s.code=s.cc;s.mode='';msg=s.code?'The new code is '+s.code+'. Write it down.':'The code is 0. The panel cannot be locked now.'}else{const ok=s.cc==s.code;s.mode='';if(ok)s.lock=0;msg=ok?'The panel is unlocked.':'That is not the code. The panel stays locked.'}},
 lockH(){s.pend=0;s.mode='';if(s.lock){msg='The panel is already locked.';return}if(!s.code){msg='The code is still 0, so the panel does not lock. Hold Code and Lock together to choose a code.';return}s.lock=1;msg='Locked. The Preset button does nothing until you enter the code.'},
 both(){s.pend=0;if(s.lock){msg='Unlock the panel before you change the code.';return}s.mode='L';s.cc=-1;msg='L_ : choose a new code with Code.'},
 close(){s.n++;msg='Counted: '+s.n+'.'},
 closeH(){s.n++;const n=s.n;s.n=0;if(n>14)msg='There are only 14 presets. Nothing changes here; the manual does not say what the real unit does.';else{s.mode='';change(n)}},
 open(){s.n=0;msg='After 2 seconds open, the count is cancelled. The next time starts at 1 again.'}};
function act(a){const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);const t=/^t([1-8])$/.exec(a),pg=/^(close|closeH|open)$/.test(a)?'contact':C[a]||a=='bad'?'front':t||/^(pwr|adr|reset)$/.test(a)?'rear':'';if(!pg)return;cur=pg;msg='';
 if(t){const i=t[1]-1;s.term[i]^=1;msg='Termination of source '+t[1]+' is '+(s.term[i]?'on.':'off.')}
 else if(a=='pwr'){stop();s.mode='';s.pend=0;s.n=0;s.pwr^=1;if(s.pwr)boot();else msg='The power is off. The relays keep their position, so all connections stay as they were.'}
 else if(a=='adr'){if(s.pwr)msg='Switch the power off first. A new number only works after the power comes back.';else{s.adr=(s.adr+1)%8;msg='The arrow points at '+AD[s.adr]+'.'}}
 else if(a=='reset'){stop();s.pwr=1;s.CC=1;s.mode='';s.pend=0;s.p=1;s.code=0;s.lock=0;s.bad=0;msg='CC: let the button go. All presets and names in this unit are erased, and the code is 0 again.';later(()=>{s.CC=0;boot()},1800)}
 else if(a=='bad'){if(!s.pwr)msg='Switch the power on first.';else{stop();s.mode='';s.pend=0;s.bad^=1;msg=s.bad?'Fault stays on and Sys Exp blinks. Switch the power off and check the address switches.':'The numbers are right again.'}}
 else if(wake())C[a]();draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
