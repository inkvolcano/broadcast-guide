/* Practice panel of the Roland HT-TX01 / HT-RX01: connect the parts and see the lights. */
{
const $=s=>document.querySelector(s),B=(a,t,c='b',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`,TX=HT.TX;
const S={pw:1,lan:1,src:1,f:8,foc:'link',note:''};
const SW=[['pw','AC adaptor'],['lan',`LAN cable to a working ${HT.ot}`],['src',TX?'HDMI cable from the source':'Source on the '+HT.ot]];
$('#a').innerHTML=`<h3>Lights on the front</h3><div class="leds" id="leds"></div><div id="why" aria-live="polite"></div><h3>For practice: what is connected</h3><div class="pr" id="pr"></div><h3>The signal</h3><label class="f">Format <select id="f">${HT.FM.map((f,i)=>`<option value="${i}">${f}</option>`).join('')}<option value="99">Something else</option></select></label><p id="out" aria-live="polite"></p>`;
const link=()=>S.pw&&S.lan,GR='#19e35a',YE='#ffb400',OF='#26292a';
function leds(){return {pw:S.pw?YE:0,link:link()?GR:0}}
function out(){if(!S.pw)return 'No picture: this unit has no power.';if(!S.lan)return 'No picture: there is no link to the other unit.';if(!S.src)return 'No picture: no source is connected.';const f=HT.FM[S.f];if(!f)return 'This format is not in the list of the manual. Choose another output format on the source.';const b=/x/.test(f)?` Highest refresh rate: ${/^1600|^1920/.test(f)?60:75} Hz${/^1920/.test(f)?', with reduced blanking':''}.`:'';return `${f} goes through to the screen.${b}`}
function post(){const L=leds(),o=HT.by(S.foc);$('#leds').innerHTML=[['link','LINK'],['pw','Power']].map(([k,n])=>`<span><i style="background:${L[k]||OF}"></i>${n}</span>`).join('');
 $('#why').innerHTML=`<b>${o.n}</b><p>${o.what}</p>${S.note?`<p class="nt">${S.note}</p>`:''}<p>${o.p.map(p=>`<a href="${HT.url(p)}" target="_blank" rel="noopener">${HT.label(p)}</a>`).join(' ')}</p>`;
 $('#pr').innerHTML=SW.map(([k,n])=>B('in:'+k,`${n}: ${S[k]?'yes':'no'}`,'b',`aria-pressed="${!!S[k]}"`)).join('');$('#f').value=S.f;$('#out').textContent=out();
 parent!==window&&parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:{...S,L}}},'*')}
function act(a){const [k,v]=a.split(':');S.note='';if(k=='in'&&v in S&&SW.some(x=>x[0]==v)){S[v]^=1;S.foc=v=='pw'?'pw':v=='lan'?'link':'fmt';if(v=='pw'&&S.pw)S.note='After it gets power, the unit needs a few seconds before it works.';if(v=='lan'&&S.lan)S.note='Use a shielded LAN cable, Cat5e or higher, up to 100 m.'}else if(k=='fmt'){S.f=+v;S.foc='fmt'}post()}
function go(p){HT.by(p);S.foc=p;S.note=''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});$('#f').addEventListener('change',e=>act('fmt:'+e.target.value));
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post()}});
addEventListener('resize',()=>post());window.__sim={act,go,post,S,out,leds};post();document.fonts?.ready.then(()=>post());
}
