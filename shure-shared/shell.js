// Practice panel shared by the Shure guides. The page's menu.html sets SH = {Sim, w, h, panel(bt), extra(S), tasks, label} and loads this file.
{
document.head.insertAdjacentHTML('beforeend',`<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0e1414);--ink:light-dark(#0f1717,#eef4f3);--mut:light-dark(#4b5a5a,#a9b9b8);--line:light-dark(#c9d6d5,#2c3b3b);--soft:light-dark(#e6f4f3,#172626);--ok:light-dark(#00605f,#7fdedb)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;padding:14px;background:var(--bg);color:var(--ink);font:16px/1.45 Barlow,system-ui,sans-serif}
#w{display:grid;gap:12px}#dev{background:#33363a;border-radius:8px;padding:14px;display:grid;gap:12px}
canvas{display:block;width:100%;height:auto;border-radius:5px;background:#000;max-width:640px;margin:0 auto}
.r{display:grid;gap:6px;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);align-items:end}.g{display:grid;gap:5px}.g>b{font:600 14px/1.2 Barlow,system-ui,sans-serif;color:#dfe4ea;text-align:center}
.leds{display:flex;flex-wrap:wrap;gap:6px 14px;color:#e6eaee;font-weight:600;font-size:14px;justify-content:center}
i{display:inline-block;width:12px;height:12px;border-radius:50%;background:#15181c;border:1px solid #7b848f;margin:0 2px;vertical-align:-1px}i.b{background:#4bb8ff;border-color:#cfeaff}i.r{display:inline-block;background:#ff2e2e;border-color:#ffc4c4}i.g{display:inline-block;background:#35d65a;border-color:#c9f7d3}i.y{background:#ffd21c;border-color:#fff0b0}i.w{background:#fff;border-color:#fff}i.a{background:#ffb020;border-color:#ffe6b8}
button{font:600 15px/1.1 Barlow,system-ui,sans-serif;min-height:46px;border:0;border-radius:5px;cursor:pointer;touch-action:manipulation;padding:4px;color:#eef1f2;background:#17191c;user-select:none;-webkit-user-select:none}
#dev button.on{background:#f2f5f6;color:#111;box-shadow:0 0 12px #cfe6f5}button:active{transform:translateY(1px)}
:focus-visible{outline:3px solid #ff5a5f;outline-offset:2px}
#say{background:var(--soft);border-radius:4px;padding:10px 12px;min-height:66px}
h3{font:600 21px/1.1 "Barlow Semi Condensed",Barlow,sans-serif;margin:6px 0 0}
.row{display:flex;flex-wrap:wrap;gap:6px}.row button{background:none;border:2px solid var(--ink);color:var(--ink);padding:0 12px}.row button.sel{background:var(--ink);color:var(--bg)}
select{font:inherit;font-size:16px;width:100%;min-height:46px;border:2px solid var(--ink);border-radius:4px;background:var(--bg);color:var(--ink);padding:0 10px}
ol{margin:0;padding:0;list-style:none;display:grid}li{padding:8px 0 8px 32px;position:relative;border-top:1px solid var(--line);color:var(--mut)}li::before{content:"";position:absolute;left:4px;top:12px;width:14px;height:14px;border:2px solid currentColor;border-radius:50%}
li.now{color:var(--ink);font-weight:600}li.done{color:var(--ok)}li.done::before{background:currentColor}
@media(max-width:480px){#dev button{font-size:13px}}
</style>`);
document.body.innerHTML=`<div id="w"><div id="dev"><canvas id="lcd" width="${SH.w}" height="${SH.h}" role="img" aria-label="${SH.label||'Display'}"></canvas><div class="g" id="p" style="gap:12px"></div></div>
<div id="say" aria-live="polite"></div><div class="row" id="med" role="group" aria-label="${SH.around||'Things around the unit'}"></div>
<h3><label for="task">Practice</label></h3><select id="task"></select><ol id="steps"></ol></div>`;
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const S=new SH.Sim,$=i=>document.getElementById(i),g=$('lcd').getContext('2d'),bt=(k,t,a)=>`<button data-k="${k}"${a?` aria-label="${a}"`:''}>${t}</button>`;
$('p').innerHTML=SH.panel(bt);
const T=$('task');T.innerHTML=SH.tasks.map((t,i)=>`<option value="${i}">${t.n} (manual p. ${t.p})</option>`).join('');
let task,done=0,last='',seen='';
const steps=()=>{$('steps').innerHTML=task.s.map((s,i)=>`<li class="${i<done?'done':i==done?'now':''}">${s[0]}</li>`).join('')+(done==task.s.length?'<li class="done">Done. Pick another task above.</li>':'')};
const start=i=>{task=SH.tasks[i];done=0;S.ev={};steps()};
const act=a=>{S.press(a);update()};
const extra=()=>{const h=SH.extra(S).map(([a,t,on])=>`<button data-m="${a}" class="${on?'sel':''}">${t}</button>`).join('');if(h!=seen){const f=[...$('med').children].indexOf(document.activeElement);$('med').innerHTML=h;seen=h;if(f>=0)$('med').children[f]?.focus()}};
const post=()=>{const c={};for(const k in S)if(k!='ev'&&typeof S[k]!='function')c[k]=S[k];parent.postMessage({sim:{state:JSON.parse(JSON.stringify(c)),h:$('w').offsetHeight+30}},'*')};
function update(){S.draw(g,SH.w,SH.h);const L=S.lights();document.querySelectorAll('#dev [data-k]').forEach(e=>e.classList.toggle('on',!!L.btn?.[e.dataset.k]));document.querySelectorAll('[data-l]').forEach(e=>e.className=L.led?.[e.dataset.l]||'');if(S.say!=last){last=S.say;$('say').textContent=last}extra();while(done<task.s.length&&task.s[done][1](S)){done++;steps()}post()}
let held=0,tm=0,rp=0;const stop=()=>{clearTimeout(tm);clearInterval(rp)};
$('dev').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;held=0;stop();const k=b.dataset.k;if(/:-?1$/.test(k))tm=setTimeout(()=>{held=1;rp=setInterval(()=>act(k),80)},450)});
for(const n of ['pointerup','pointercancel','pointerleave'])$('dev').addEventListener(n,stop);$('dev').addEventListener('contextmenu',e=>e.preventDefault());
$('dev').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(held){held=0;return}act(b.dataset.k)});
$('med').addEventListener('click',e=>{const m=e.target.closest('button')?.dataset.m;if(m)act(m)});
T.onchange=()=>{start(+T.value);update()};
addEventListener('message',e=>{const m=e.source==parent&&e.data?.guide;if(!m)return;if(m.go){S.open(m.go);update()}if(m.act)act(m.act)});
start(0);update();
if(SH.tick&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!S.blinks)return;S.tick();update()},SH.tick);
document.fonts?.ready.then(update);new ResizeObserver(post).observe($('w'));
}
