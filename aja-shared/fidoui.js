/* The working copy of the FiDO units: power, signals, lights, and the light level on the fiber. */
{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const id=location.hash.slice(1) in FIDO?location.hash.slice(1):'t',f=FIDO[id],g=f.g,CH=FIDO_CH(f),$=q=>document.querySelector(q),N=p=>FIDO_NAME(f,p),R=FIDO_RATES,isT=/t$/.test(f.k)||f.k=='tr',isR=/r$/.test(f.k),MAX=g?12:3;
const base=()=>({pw:1,on:CH.map((_,i)=>i==0?1:0),sig:g?'12g':'3g',fib:'sm',loss:3,seen:0}),S=base();let msg=[],mark='',tk=-1;
const rates=Object.keys(R).filter(k=>R[k][2]<=MAX);
const lit=i=>S.pw&&S.on[i],bad=(o)=>!g&&f.k=='r'&&o=='out2'&&S.sig=='asi';
const LV=()=>{const L=S.fib=='mm'?FIDO_MM:f,rx=L.rx,sens=g?S.sig=='12g'?rx[3]:S.sig=='6g'?rx[2]:rx[0]:rx[0];return {lo:L.tx[0]-S.loss,hi:L.tx[1]-S.loss,sens,over:rx[1],tx:L.tx}};
const n1=x=>(Math.round(x*10)/10).toString().replace('-','−');
const verdict=()=>{const v=LV();if(v.lo<v.sens&&v.hi<v.sens)return ['bad','Too weak. Even the strongest sender in the manual leaves less light than the receiver needs.'];if(v.lo<v.sens)return ['mid','Perhaps too weak. A strong sender still reaches the receiver, but a weak one does not.'];if(v.hi>v.over)return ['mid',`Perhaps too strong. The receiver is only sure to take up to ${n1(v.over)} dBm, and a strong sender leaves more.`];return ['ok','Fits. Both the weakest and the strongest sender in the manual stay inside what the receiver takes.']};
const T=[[isT?'Send a signal over fiber':'Turn fiber back into SDI',[['Connect the power.',()=>S.pw],[`Connect ${N(CH[0].i)}. The ${FIDO_LED(f,CH[0].l)} light turns green.`,()=>S.pw&&S.on[0]]],()=>{S.pw=0;S.on.fill(0)}],
 ...(CH.length>1?[['Use every channel',[[`Connect all ${CH.length} inputs.`,()=>S.pw&&S.on.every(Boolean)]]]]:[]),
 ...(f.k=='r'&&!g?[['Find the output for DVB-ASI',[['Choose DVB-ASI as the signal.',()=>S.seen||S.sig=='asi'],['Look at the two outputs. Only the upper one works. Then choose SD-SDI: both work again.',()=>S.seen&&S.sig=='sd']],()=>{S.sig='3g'}]]:[]),
 ['Find the loss that is just too much',[['Move the slider until the result says that the light is perhaps too weak.',()=>LV().lo<LV().sens&&S.loss<=Math.ceil(LV().tx[0]-LV().sens)+1]],()=>S.loss=0]];
const res=()=>{if(!S.pw)return 'The unit has no power, so nothing comes out.';const on=CH.filter((_,i)=>S.on[i]),[n,r]=R[S.sig];if(!on.length)return 'No signal is connected.'+(isR?' An optical light may still flicker or glow dimly without a fiber.':'');
 const re=S.sig=='oth'?'It goes through as it is, without reclocking.':'The unit cleans up its timing (reclocking).';
 return `${n} (${r}) from ${on.map(c=>N(c.i)).join(', ')}. ${S.sig=='asi'?'The unit carries DVB-ASI too.':re}${bad('out2')&&S.on[0]?' The second output is inverted, so it does not work for DVB-ASI.':''}`};
const sel=(k,go,name,opts)=>`<label class="f">${name}<select class="pick" data-k="${k}" data-f="${k}" data-g="${go}">${opts.map(([v,n])=>`<option value="${v}" ${v==S[k]?'selected':''}>${n}</option>`).join('')}</select></label>`;
const tog=(on,attr,name,key)=>`<button class="tg ${on?'a':''}" role="switch" aria-checked="${!!on}" ${attr} data-f="${key}"><i></i><span>${name}</span></button>`;
function draw(){const key=document.activeElement?.dataset?.f;
 $('#top').innerHTML=`<div class="two">${sel('sig','sig','Kind of signal',rates.map(k=>[k,R[k][0]+', '+R[k][1]]))}<div class="f" data-g="pw">Power${tog(S.pw,'data-p',S.pw?'Connected':'Not connected','p')}</div></div>`;
 $('#flow').innerHTML=`<div class="chs ${CH.length>2?'q':''}" data-g="in">${CH.map((c,i)=>`<div class="flow"><div>${tog(S.on[i],`data-i="${i}"`,N(c.i),'i'+i)}</div><div class="bx unit"><b class="dir">${c.i[0]=='f'?'Fiber to SDI':'SDI to fiber'}</b><span class="ld" data-g="led"><i class="lamp ${lit(i)?'gr':''}"></i>${FIDO_LED(f,c.l)} ${lit(i)?'green':'off'}</span></div><div class="outs">${c.o.map(o=>`<div class="bx ${lit(i)&&!bad(o)?'on':''}"><b>${N(o)}</b><span>${lit(i)?bad(o)?'not for DVB-ASI':R[S.sig][0]:'nothing'}</span></div>`).join('')}</div></div>`).join('')}</div>`;
 $('#lvl').innerHTML=`<h3>Is the light strong enough?</h3><div class="two">${f.mm?sel('fib','fib','Kind of fiber and unit',[['sm',`Single-mode, ${f.t}`],['mm',`Multi-mode, ${f.t}-MM`]]):`<div class="f" data-g="fib">Kind of fiber<b class="fx">Single-mode, up to 10 km</b></div>`}<label class="f"><span>Loss in cable and plugs: <b id="ln">${S.loss} dB</b></span><input type="range" min="0" max="20" step="0.5" value="${S.loss}" data-loss data-f="l" data-g="loss"></label></div><div id="bar"></div>`;
 flow();if(key)$(`[data-f="${key}"]`)?.focus({preventScroll:true});if(mark)document.querySelectorAll(`[data-g="${mark}"]`).forEach(e=>e.classList.add('mk'))}
function flow(){$('#say').innerHTML=(msg.length?msg:[res()]).map(m=>`<p>${m}</p>`).join('');
 const v=LV(),A=-28,B=6,x=d=>((Math.max(A,Math.min(B,d))-A)/(B-A)*100).toFixed(1),[c,t]=verdict(),far=S.fib=='mm'?' The manual gives up to 700 m with OM4 fiber and 300 m with OM3.':'';
 $('#bar').innerHTML=`<div class="br" role="img" aria-label="Receiver takes ${n1(v.sens)} to ${n1(v.over)} dBm. Arriving light ${n1(v.lo)} to ${n1(v.hi)} dBm."><div class="rw"><span>Receiver takes</span><div class="tr"><i class="rx" style="left:${x(v.sens)}%;width:${x(v.over)-x(v.sens)}%"></i></div><b>${n1(v.sens)} to ${n1(v.over)} dBm</b></div><div class="rw"><span>Light that arrives</span><div class="tr"><i class="tx ${c}" style="left:${x(v.lo)}%;width:${Math.max(1,x(v.hi)-x(v.lo))}%"></i></div><b>${n1(v.lo)} to ${n1(v.hi)} dBm</b></div></div><p class="vd ${c}" aria-live="polite">${t}</p><p class="note">Our own sum from the numbers in the manual: the sender gives ${n1(v.tx[0])} to ${n1(v.tx[1])} dBm, minus the loss.${g?` The receiver needs ${n1(v.sens)} dBm for ${R[S.sig][0]=='Another rate'?'lower rates':R[S.sig][0]}.`:''}${far}</p>`;
 const q=T[tk];if(!q)$('#steps').innerHTML='';else{if(S.sig=='asi')S.seen=1;let d=0;for(const [,h] of q[1]){if(h())d++;else break}$('#steps').innerHTML=q[1].map(([y],i)=>`<li class="${i<d?'done':i==d?'now':''}">${y}</li>`).join('')+(d==q[1].length?'<li class="done"><b>Done.</b></li>':'')}
 const L={pw:S.pw?'on':'off'};CH.forEach((_,i)=>L['l'+i]=lit(i)?'green':'off');parent.postMessage({sim:{state:{L}}},'*');size()}
let lh=0;function size(){const h=Math.ceil($('#w').getBoundingClientRect().height)+30;if(Math.abs(h-lh)>1){lh=h;parent.postMessage({sim:{h}},'*')}}
function act(a){mark='';msg=[];const [k,v,w]=a.split(':');if(k=='in')S.on[+v]=+w;else if(k=='pw')S.pw=+v;else if(k=='loss')S.loss=+v;else S[k]=v;if(k=='in'&&+w)S.pw=1}
document.addEventListener('click',e=>{const p=e.target.closest('[data-p]'),i=e.target.closest('[data-i]');if(p)act('pw:'+(S.pw?0:1));else if(i){mark='';msg=[];S.on[+i.dataset.i]^=1}else return;draw()});
document.addEventListener('input',e=>{if('loss' in e.target.dataset){S.loss=+e.target.value;$('#ln').textContent=S.loss+' dB';msg=[];mark='';flow()}});
document.addEventListener('change',e=>{if(e.target.dataset.k){act(e.target.dataset.k+':'+e.target.value);draw()}else if(e.target.id=='task'){tk=+e.target.value;msg=[];mark='';if(tk>=0){Object.assign(S,base());T[tk][2]?.()}draw()}});
function go(x){mark=x;const i=FIDO_MENUS(id).flatMap(m=>m.items).find(i=>i.go==x);msg=i?[`${i.n}. ${i.what}`,i.opts+'.']:[];draw()}
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)go(m.go);if(m.act!=null){act(m.act);draw()}});
$('#note').textContent='This overview is our own drawing of the block diagram in the manual. The manual gives no colour for the power light, so it is white here.';
$('#task').innerHTML='<option value="-1">Choose a task</option>'+T.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('');
addEventListener('resize',size);new ResizeObserver(size).observe($('#w'));window.HU={S,act,go,draw,T,rates,LV};draw();
}
