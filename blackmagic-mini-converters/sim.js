/* Practice switches. The meaning of every switch comes from models.js. */
{
const $=q=>document.querySelector(q),m=MINI.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||MINI[0],L=m.legend,T=L?.table,rows=T?[...T.rows,...(T.more||[])]:[],sw=[0,0,0,0,0,0,0,0];
/* the UpDownCross and Multiplex tables only count while switch 1 is on */
const live=()=>!(T&&rows[0][1][1]!=null&&!T.sw.includes(1))||sw[0],hit=()=>rows.find(r=>T.sw.every(i=>(r[1][i]||0)==sw[i-1]));
const nice=n=>n.replace(/^(\d+) \+ (\d+)$/,'channels $1 and $2').replace(/^(\S+) \| AES (\S+)$/,'analog $1, or AES/EBU $2').replace(/^(\d+-\d+)$/,'analog $1');
$('#t').textContent='Mini Converter '+m.n;
$('#s').innerHTML=[1,2,3,4,5,6,7,8].map(i=>`<button class="sw" data-i="${i}" role="switch"><span class="tr"><i></i></span><b>${i}</b></button>`).join('');
if(T)$('#p').innerHTML=`<label>Set the switches for <select><option value="">choose ${T.say}</option>${rows.map((r,i)=>`<option value="${i}">${nice(r[0])}</option>`).join('')}</select></label>`;
let tab=L?'sw':'win';const usb=!/^(sdi-da|fiber$|fiber-12g)/.test(m.id);
function draw(){$('#tabs').hidden=!L||!usb;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));$('#A').hidden=tab!='sw';$('#B').hidden=tab!='win';if(!L)return post();document.querySelectorAll('.sw').forEach(b=>{const i=+b.dataset.i;b.setAttribute('aria-checked',!!sw[i-1]);b.setAttribute('aria-label',`Switch ${i}, ${sw[i-1]?'on':'off'}`)});
 const h=T&&hit(),l=[];if(T){const aes=m.id.includes('audio')&&T.from==6&&sw[7],n=h&&nice(h[0]);l.push([T.sw.slice().reverse().join(', '),T.say[0].toUpperCase()+T.say.slice(1),!live()?'Has no effect while switch 1 is off':!h?'This combination is not in the manual':aes?(h[0].includes('AES')?'AES/EBU '+h[0].split('AES ')[1]:'Not in the manual for AES/EBU'):T.from==6?'Analog '+h[0].split(' |')[0]:n[0].toUpperCase()+n.slice(1)]);const s=$('#p select');if(s)s.value=h&&live()?rows.indexOf(h):''}
 for(let i=8;i;i--){const w=m.what[i];if(w)l.push([i,sw[i-1]?'ON':'OFF',w[sw[i-1]]])}
 $('#o').innerHTML=l.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
 const un=[1,2,3,4,5,6,7,8].filter(i=>!m.what[i]&&!(T&&T.sw.includes(i)));$('#u').textContent=un.length?`The manual gives no function for switch ${un.join(', ')}.`:'';post()}
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{sw:[...sw]}}},'*');
$('#s').onclick=e=>{const b=e.target.closest('.sw');if(b){sw[b.dataset.i-1]^=1;draw()}};$('#p').onchange=e=>{const r=rows[e.target.value];if(!r)return;for(let i=1;i<9;i++)if(r[1][i]!=null)sw[i-1]=r[1][i];draw()};
$('#r').onclick=()=>{sw.fill(0);draw()};const W=usb&&SETUP_WIN($('#B'),MINI_WIN(m),()=>post()),go=g=>{if(!W)return false;tab='win';const ok=W.go(g.replace('setup:',''));draw();return ok};$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;draw()}};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go)});draw();addEventListener('resize',post);document.fonts?.ready.then(post);window.__sim={go,W};
}
