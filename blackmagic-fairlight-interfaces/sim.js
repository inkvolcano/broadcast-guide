/* Practice switches of the HDMI Monitor Interface. The meanings are those printed on the base (FI.sw in models.js). */
{
const $=q=>document.querySelector(q),sw=[0,0,0,0,0,0,0,0];
$('#s').innerHTML=sw.map((_,i)=>`<button class="sw" data-i="${i+1}" role="switch"><span class="tr"><i></i></span><b>${i+1}</b></button>`).join('');
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{sw:[...sw]}}},'*');
function draw(){document.querySelectorAll('.sw').forEach(b=>{const i=+b.dataset.i;b.setAttribute('aria-checked',!!sw[i-1]);b.setAttribute('aria-label',`Switch ${i}, ${sw[i-1]?'on':'off'}`)});$('#o').innerHTML=[8,7].map(i=>`<tr><th>${i}</th><td>${sw[i-1]?'ON':'OFF'}</td><td>${FI.sw[i][sw[i-1]]}</td></tr>`).join('');post()}
const act=i=>{if(!(i>=1&&i<=8))return false;sw[i-1]^=1;draw();return true},go=g=>{const m=/^sw:([1-8])$/.exec(g);if(!m)return false;const b=$(`.sw[data-i="${m[1]}"]`);b.focus({preventScroll:true});return true};
$('#s').onclick=e=>{const b=e.target.closest('.sw');if(b)act(+b.dataset.i)};$('#r').onclick=()=>{sw.fill(0);draw()};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go)});draw();addEventListener('resize',post);document.fonts?.ready.then(post);window.__sim={act,go,state:()=>[...sw]};
}
