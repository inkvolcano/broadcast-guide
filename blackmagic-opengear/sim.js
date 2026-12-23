/* Practice switches: the label on the card, with every switch working. Names and codes come from models.js. */
{
const $=q=>document.querySelector(q),m=OG_CARDS.find(c=>c.id==decodeURIComponent(location.hash.slice(1)))||OG_CARDS[0],on=new Set,ord=m.down?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8],t=m.tab,one=s=>s.replace(/\n/g,' ');let hot=0;
const lab=n=>{const r=m.rows[n-1];return m.down&&n==7?m.rows[7]:m.down&&n==2?m.rows[2]:r};
/* choices that take more than one switch */
const SETS=!t?[]:t.k=='pair'?[{n:'SDI audio channels',sw:t.sw,l:t.rows}]:t.k=='grp'?[{n:'SDI audio group',sw:t.sw,l:t.rows.map(([a,b,c])=>[`Analog ${b}${a?', or AES/EBU '+a:''}`,c])}]:t.k=='sync'?[{n:'Reference format',sw:t.sw,l:t.rows}]:[{n:'Picture shape',sw:[7,8],l:t.asp.map(([a,b,c])=>[`Down: ${one(a).toLowerCase()}. Up: ${one(b).toLowerCase()}`,c])},{n:'Output format',sw:[2,3],l:t.fmt}];
const hit=S=>S.l.findIndex(([,c])=>S.sw.every(i=>c.includes(i)==on.has(i)));
const SAY={'PROCESSING':m.id=='udc'?['The card is an SDI distribution amplifier','Conversion on']:['Processing off','Processing on'],'COMPONENT':['Component video','Composite or S-Video'],'SMPTE':['SMPTE levels','Betacam levels'],'7.5 IRE':['7.5 IRE','0.0 IRE'],'ANALOG':['Analog audio','AES/EBU audio'],'SAMPLE':['Sample rate conversion','No sample rate conversion']};
const word=n=>{const r=m.rows[n-1];if(!Array.isArray(r)||!r.join(''))return null;const k=Object.keys(SAY).find(k=>r[0].startsWith(k));if(k){const w=[...SAY[k]];if(!r[1])w[1]='Not on the label';return w}return r.map(x=>one(x)[0]+one(x).slice(1).replace('EMBED','is embedded').replace('BYPASS','is bypassed'))};
$('#t').innerHTML=`${m.down?'Mini Converter':'OpenGear Converter'}<b>${m.n}</b>`;
$('#s').innerHTML=ord.map(n=>{const r=lab(n),c=i=>Array.isArray(r)?r[i]:r;return`<div class="rw" data-r="${n}"><b>${n}</b>${[0,1].map(i=>`<button data-i="${n}" data-v="${i}" aria-label="Switch ${n} ${i?'on':'off'}${c(i)?': '+one(c(i)):''}">${c(i)||'&nbsp;'}</button>`).join('')}</div>`}).join('');
$('#p').innerHTML=SETS.map((S,j)=>`<label>${S.n}<select data-j="${j}"><option value="-1" hidden>Not in the table</option>${S.l.map(([n],i)=>`<option value="${i}">${n}</option>`).join('')}</select></label>`).join('');
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{on:[...on]}}},'*');
function draw(){document.querySelectorAll('.rw button').forEach(b=>b.setAttribute('aria-pressed',on.has(+b.dataset.i)==(b.dataset.v=='1')));document.querySelectorAll('.rw').forEach(r=>r.classList.toggle('hot',+r.dataset.r==hot));
 const rows=SETS.map((S,j)=>{const i=hit(S);document.querySelector(`[data-j="${j}"]`).value=i;return[S.sw.join(', '),S.n,i<0?'This combination is not in the manual':S.l[i][0]]});
 for(const n of ord){const w=word(n);if(w)rows.push([n,on.has(n)?'ON':'OFF',w[+on.has(n)]])}
 $('#o').innerHTML=rows.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
 const un=[1,2,3,4,5,6,7,8].filter(n=>Array.isArray(m.rows[n-1])&&!m.rows[n-1].join(''));$('#u').textContent=(un.length?`The label is empty for switch ${un.join(', ')}. `:'')+'The manual does not say how the switches are set from the factory. Here they all start off.';post()}
const go=g=>{let x;if(x=/^sw(\d)$/.exec(g)){hot=+x[1]}else if(x=/^set:(\d):(\d+)$/.exec(g)){const S=SETS[x[1]],r=S?.l[x[2]];if(!r)return false;hot=0;S.sw.forEach(i=>r[1].includes(i)?on.add(i):on.delete(i))}else if(x=/^put(\d):([01])$/.exec(g)){hot=+x[1];x[2]=='1'?on.add(hot):on.delete(hot)}else return false;draw();return true};
$('#s').onclick=e=>{const b=e.target.closest('button');if(b){hot=0;b.dataset.v=='1'?on.add(+b.dataset.i):on.delete(+b.dataset.i);draw()}};$('#p').onchange=e=>go(`set:${e.target.dataset.j}:${e.target.value}`);$('#r').onclick=()=>{on.clear();hot=0;draw()};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)go(g.act)});draw();addEventListener('resize',post);document.fonts?.ready.then(post);window.__sim={go,act:go,state:()=>({on:[...on].sort(),out:$('#o').innerText})};
}
