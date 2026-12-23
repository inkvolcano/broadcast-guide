/* Working copy of the lights and buttons of the MD-DUCC. Settings from menus.js. val = 0: the lights show the menu number (power LED red); val = 1: they show the setting (power LED green). */
{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const $=i=>document.getElementById(i),{SET,CN,code}=MENU,SRC=['None','SD','HD','3G'],V=SET.map(s=>s.d??null);let r=0,val=0,inp=0,dirty=0,blink=0,tm,tb;
const leds=()=>!val?code(r):r==0?[inp,0,0,0]:V[r]==null?[0,0,0,0]:SET[r].c(V[r]),pw=()=>blink?0:val?1:2;
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const dots=c=>`<span class="l" role="img" aria-label="${c.map((x,i)=>`LED ${i+1} ${CN[x]}`).join(', ')}">${c.map(x=>`<i class="c${x}"></i>`).join('')}</span>`;
function say(){const s=SET[r];if(!val)return [`Menu ${r}: ${s.n}`,'The power LED is red: the lights show the menu number.','Up and Down choose another menu. MENU opens this one.'];
 const a=[`${s.n}`,'The power LED is green: the lights show the setting. MENU goes back to the menu numbers.',s.what];if(r==0)return [...a,'Choose below what comes in, and see LED1 change. The manual says that the button is disabled in this menu.'];if(!s.o)return [...a,'The practice copy does nothing here.'];
 a.push(V[r]==null?'The manual marks no default, so nothing is chosen here yet and the lights are drawn off.':`Now: ${s.o[V[r]]}${V[r]===s.d?' (default)':''}.`);if(dirty)a.push('The power LED flashes until the change is saved, after 5 seconds without another change.');return a}
function flow(){const f=V[7],on=V[6],fm=SET[7].o[f],a=V[2],q=a==null?null:SET[2].o[a].split(', '),comp=q?.includes('CVBS'),N=['Rear','Middle','Front'];
 const out=on==null?'depends on menu 6, for which the manual gives no default':on?fm:'not scaled';
 const an=i=>!q?'choose menu 2':on&&f>22?'nothing, 3G has no analogue video':comp&&on&&f>1?['Y','Pb','Pr'][i]+', because CVBS needs 487i or 576i':q[i];
 return [['ACTIVE LOOP OUTPUT','copy of the SDI input'],['SDI OUTPUTS and HDMI OUTPUT',out],...N.map((n,i)=>[n+' CVBS socket',an(i)]),['LEFT / AES 1, RIGHT / AES 2',`${SET[3].o[V[3]]}, from ${SET[4].o[V[4]]}`]]}
function draw(){const L=leds();$('dev').innerHTML=[['POWER',pw()],...L.map((c,i)=>['LED'+(i+1),c])].map(([t,c])=>`<div><i class="c${c}"></i>${t}</div>`).join('');$('dev').setAttribute('aria-label',`Power LED ${val?'green':'red'}. `+L.map((x,i)=>`LED ${i+1} ${CN[x]}`).join(', '));
 const [n,...l]=say(),s=SET[r];$('say').innerHTML=`<b>${esc(n)}</b>`+l.map(t=>`<p>${esc(t)}</p>`).join('');
 $('list').innerHTML=!val?SET.map((m,i)=>`<div class="${i==r?'cur':''}">${dots(code(i))}<span>${i}. ${esc(m.n)}</span></div>`).join(''):s.o?s.o.map((o,i)=>`<div class="${i===V[r]?'cur':''}">${dots(s.c(i))}<span>${esc(o)}${i===s.d?' <small>default</small>':''}</span></div>`).join(''):'';
 const c=$('list').querySelector('.cur');if(c)$('list').scrollTop=c.offsetTop-90;
 $('extra').innerHTML=val&&r==0?`<div class="fmt">${SRC.map((f,j)=>`<button data-f="${j}" aria-pressed="${inp==j}">${f}</button>`).join('')}</div>`:'';
 $('flow').innerHTML=flow().map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('');post()}
function post(){parent.postMessage({sim:{h:$('w').offsetHeight+30,state:{led:leds(),pw:pw()}}},'*')}
function changed(){clearTimeout(tm);clearInterval(tb);dirty=1;blink=0;tb=setInterval(()=>{blink^=1;$('dev').querySelector('i').className='c'+pw();post()},400);tm=setTimeout(()=>{clearInterval(tb);dirty=blink=0;draw()},5000)}
function act(a){const d=a=='up'?1:-1;if(a=='menu')val^=1;else if(a!='up'&&a!='down')return;else if(!val)r=Math.max(0,Math.min(SET.length-1,r+d));
 else if(SET[r].o){const n=V[r]==null?0:Math.max(0,Math.min(SET[r].o.length-1,V[r]+d));if(n!==V[r]){V[r]=n;changed()}}draw()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]'),f=e.target.closest('[data-f]');if(a)act(a.dataset.a);else if(f){inp=+f.dataset.f;draw()}});
addEventListener('keydown',e=>{const k={ArrowUp:'up',ArrowDown:'down'}[e.key];if(k){e.preventDefault();act(k)}});
addEventListener('message',e=>{const g=e.source==parent&&e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){r=+g.go;val=1;draw()}});
draw();new ResizeObserver(post).observe($('w'));
}
