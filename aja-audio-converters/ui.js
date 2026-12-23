/* The working copy: DIP switches, the AJA Mini-Config window, the sound channels and the practice signals. */
{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const id=location.hash.slice(1) in MC?location.hash.slice(1):'am12',S=new MiniConv(id),C=S.C,$=(q,r=document)=>r.querySelector(q),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const U={tab:C.tabs[0].t,mark:'',busy:0,bar:0},TK=MC_TASKS(S),F=S.fields();let msg=[],tk=-1;
const opt=(L,v)=>L.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');
const cell=f=>{const r=S.val(f);return `<span class="lb">${esc(f.n)}:</span><select data-k="${f.k}" data-g="${U.tab}/${f.k}" aria-label="${esc(f.n)}" ${S.remote?'':'disabled'}>${opt(f.o,S.v[f.k])}</select>${r?`<span class="v ${r[1]}">${esc(r[0])}</span>`:'<span></span>'}`};
function pane(){const t=C.tabs.find(t=>t.t==U.tab);
 if(t.upd)return `<div class="up"><span>Installed:</span><input class="inp" readonly value="${C.ver}" data-g="Update/ver" aria-label="Installed"><span>Desired:</span><input class="inp" readonly value="${C.ver}" aria-label="Desired"><button class="bt" data-a="upd" data-g="Update/go" ${U.busy?'disabled':''}>Update</button><span>Progress:</span><progress max="1" value="${U.bar}" aria-label="Progress"></progress><span class="m">${S.up}</span></div>`;
 if(t.inf)return `<div class="info"><span>Name:</span><input class="inp" id="nm" maxlength="24" value="${esc(U.typed??S.name)}" data-g="Info/name" aria-label="Name"><button class="bt" data-a="name">Set Name</button>${[['Type',C.name],['Assembly',C.asm||''],['Serial Number',C.sn]].map(([a,b],i)=>`<span>${a}:</span><input class="inp" readonly value="${b}" ${i==2?'data-g="Info/ser"':''} aria-label="${a}"><i></i>`).join('')}</div>`;
 return `<div class="gs">${t.g.map(g=>g.n?`<fieldset><legend>${g.n}</legend><div class="fl">${g.f.map(cell).join('')}</div></fieldset>`:`<fieldset class="no"><div class="fl">${g.f.map(cell).join('')}</div></fieldset>`).join('')}</div>`}
const dips=()=>`<div class="sw">${C.dip.map((d,i)=>`<button data-d="${i}" data-g="dip/${i+1}" role="switch" aria-checked="${!!S.dip[i]}" aria-label="Switch ${i+1}, ${d.n}: ${S.dip[i]?d.r:d.l}"><span class="kn ${S.dip[i]?'r':''}"><i></i></span>${i+1}</button>`).join('')}</div><div class="lab" aria-hidden="true">${C.dip.map((d,i)=>`<div class="${i?'n':''}"><span class="${S.dip[i]?'':'a'}">${d.l}</span><u>${d.n}</u><span class="${S.dip[i]?'a':''}">${d.r}</span></div>`).join('')}</div>`;
function chans(){const R=S.R,nm=x=>!x?'empty':x[0]=='in'?'input '+x[1]:x[0]=='nil'?'?':`${S.src} ${x[1]}`,g=(n,a,f)=>`<div><h4>${n}</h4>${a.map(f).join('')}</div>`;
 const o=[0,1,2,3].map(i=>g(`SDI OUT, group ${i+1}`,[0,1,2,3],j=>{const c=i*4+j,x=R.map[c];return `<p class="${x?x[0]:'z'}"><span>${c+1}</span><span>${nm(x)}</span></p>`})).join('');
 const d=Array.from({length:S.N/4},(_,i)=>g(`${S.src} outputs`,[0,1,2,3],j=>{const x=R.dis[i*4+j];return `<p class="${x?'in':'z'}"><span>${i*4+j+1}</span><span>${x?'input '+x:'empty'}</span></p>`})).join('');return `<div class="ch">${o}${d}</div>`}
function draw(){const a=document.activeElement,D=a?.dataset||{},key=a&&a.closest?.('#view,#sig,#dip')&&(D.k?`[data-k="${D.k}"]`:D.t?`[data-t="${D.t}"]`:D.i?`[data-i="${D.i}"]`:D.d?`[data-d="${D.d}"]`:''),sx=$('.scr').scrollLeft,B=C.big;
 $('#dip').innerHTML=dips();$('#dip').className=S.remote?'off':'';
 $('#lock').innerHTML=S.remote?`<div class="lock"><p>Switch 1 is on REMOTE. The software is the boss, and switches 2 to 8 do nothing.</p></div>`:`<div class="lock"><p>Switch 1 is on LOCAL. The software shows what happens, but it cannot change anything.</p><div class="own"><button data-a="dip:1:1">Put switch 1 on REMOTE</button></div></div>`;
 $('#view').innerHTML=`<div id="win" class="${B?'pc':''}"><div class="ttl">${B?'AJA Mini-Config<b aria-hidden="true">–□×</b>':'<i style="left:14px;background:#ff5f57"></i><i style="left:33px;background:#febc2e"></i><i style="left:52px;background:#cfcfcf"></i>AJA Mini-Config'}</div>${B?'<div class="mbar"><span>File</span><span>Edit</span><span>Help</span></div>':''}<div class="top" data-g="win/pic"><div class="port"><select data-g="win/port" aria-label="Port"><option>Port:${C.port} (${esc(S.name)})</option></select></div>${MC_DRAW(S,C.ver)}</div>
 <div class="tabs" role="tablist">${C.tabs.map(t=>`<button role="tab" aria-selected="${t.t==U.tab}" class="${t.t==U.tab?'on':''}" data-t="${t.t}">${t.t}</button>`).join('')}</div><div class="pane">${pane()}</div><div class="st">Connected to module</div></div>`;
 $('#file').innerHTML=`<button data-a="save" data-g="win/save">Save Preset As…</button><button data-a="open" ${S.preset&&S.remote?'':'disabled'}>Open Preset…</button><button data-a="fac" data-g="win/fac" ${S.remote?'':'disabled'}>Revert to Factory Settings</button>`;
 $('#ch').innerHTML=chans();
 const L=S.list(),so=(l,i,v)=>`<label>${l}<select class="pick" data-i="${i}">${L.map(k=>`<option value="${k}" ${k==v?'selected':''}>${MC_SIG[k].n}</option>`).join('')}</select></label>`,ops=(l,i,O,v)=>`<label>${l}<select class="pick" data-i="${i}">${O.map(([k,n])=>`<option value="${k}" ${k==v?'selected':''}>${n}</option>`).join('')}</select></label>`;
 $('#sig').innerHTML=so('SDI IN','in',S.in)+(B?ops('Fiber module','sfp',MC_SFP,S.sfp)+(S.rx()?so('OPTICAL IN','opt',S.opt):''):'')+ops('Sound that is already in the input signal','grp',Object.entries(MC_GRP),S.grp)+ops(`Sound on the ${S.src} inputs`,'aud',C.aes?[['none','Nothing connected'],['pcm','Normal sound (PCM) on all inputs'],['dolby','Dolby on all inputs']]:[['none','Nothing connected'],['pcm','Sound on all inputs']],S.aud);
 $('#say').innerHTML=msg.length?msg.map(m=>`<p>${esc(m)}</p>`).join(''):`<p>Click a switch to move it. ${esc(res())}</p>`;
 if(key){const e=$(key);if(e&&e!=document.activeElement)e.focus({preventScroll:true})}$('.scr').scrollLeft=sx;
 if(U.mark){const m=$(`[data-g="${U.mark}"]`);if(m){m.classList.add('mk');const v=$('.scr');if(v.contains(m)&&v.scrollWidth>v.clientWidth){const a=m.getBoundingClientRect(),b=v.getBoundingClientRect();if(a.right>b.right||a.left<b.left)v.scrollLeft+=a.left-b.left-30}}}
 task();parent.postMessage({sim:{state:S.lights()}},'*');size()}
let lh=0;function size(){const h=Math.ceil($('#w').getBoundingClientRect().height)+30;if(Math.abs(h-lh)>1){lh=h;parent.postMessage({sim:{h}},'*')}}
const res=()=>[S.out(),...S.R.note].join(' ');
function told(f){msg=[`${f.n}: ${S.v[f.k]}. ${f.w}`,/^(pat|lev|s\d)$/.test(f.k)?f.x+(f.k[0]=='s'&&S.aud=='dolby'?' '+res():''):res()].filter(Boolean)}
function flip(i,x){S.dip[i]=x??+!S.dip[i];S.calc();const d=C.dip[i],r=S.dip[i];msg=[`Switch ${i+1}, ${d.n}: ${r?d.r:d.l}. ${r?d.R:d.L}`,i&&S.remote?'It does nothing now, because switch 1 is on REMOTE.':res()]}
function act(a){U.mark='';if(a=='save'){S.preset=JSON.stringify(S.v);msg=['The settings are saved in a preset. On a real computer you choose a file name here.']}
 else if(a=='open'&&S.preset&&S.remote){S.v=JSON.parse(S.preset);S.calc();S.opened=1;msg=['The preset is loaded. '+res()]}
 else if(a=='fac'&&S.remote){S.v=S.fac();S.calc();S.faced=1;msg=['All settings of the software are back to the starting values. The switches stay where they are. '+res()]}
 else if(a=='upd'){if(U.busy)return;U.busy=1;U.bar=0;S.up='';msg=['The Desired firmware goes into the unit. Leave the power and the USB cable connected.']}
 else if(a=='name'){const n=$('#nm')?.value.trim();if(n){S.name=n;U.typed=null;msg=[`The unit is now called ${n}. You see the name in the port list.`]}}
 else if(a.startsWith('dip:')){const [,i,x]=a.split(':');flip(i-1,+x)}
 else if(/^(in|opt|aud|grp):/.test(a)){const [k,v]=a.split(':');S[k]=k=='grp'?+v:v;S.calc();msg=[res()]}
 else if(a.startsWith('sfp:')){S.sfp=a.slice(4);S.calc();msg=[S.sfp?'The fiber module is in the unit.':'The fiber module is out of the unit.']}
 else if(a.startsWith('tab:')){U.tab=a.slice(4);msg=[]}}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s),a=q('[data-a]'),t=q('[data-t]'),d=q('[data-d]');if(a&&!a.disabled){act(a.dataset.a);draw()}else if(d){U.mark='';flip(+d.dataset.d);draw()}else if(t){U.mark='';U.tab=t.dataset.t;msg=[];draw()}});
document.addEventListener('keydown',e=>{const t=e.target.closest?.('[data-t]');if(t&&/^Arrow(Left|Right)$/.test(e.key)){const T=C.tabs.map(x=>x.t),i=(T.indexOf(U.tab)+(e.key=='ArrowRight'?1:T.length-1))%T.length;U.tab=T[i];U.mark='';msg=[];draw();$(`[data-t="${U.tab}"]`).focus({preventScroll:true})}if(e.key=='Enter'&&e.target.id=='nm'){act('name');draw()}});
document.addEventListener('change',e=>{const t=e.target,D=t.dataset;if(t.id=='task'){tk=+t.value;if(tk>=0){S.reset();U.typed=null;U.busy=0;U.bar=0;S.opened=S.faced=0;go(TK[tk].go,1)}else draw();return}U.mark='';
 if(D.k){S.set(D.k,t.value);told(F.find(f=>f.k==D.k))}else if(D.i)act(D.i+':'+t.value);else return;draw()});
document.addEventListener('input',e=>{if(e.target.id=='nm')U.typed=e.target.value});
function task(){const T=TK[tk],o=$('#steps');if(!T){o.innerHTML='';return}let d=0;for(const [,f] of T.s){if(f(S))d++;else break}o.innerHTML=T.s.map(([t],i)=>`<li class="${i<d?'done':i==d?'now':''}">${esc(t)}</li>`).join('')+(d==T.s.length?`<li class="done"><b>Done.</b></li>`:'')}
function go(x,quiet){const [t]=x.split('/');if(t!='win'&&t!='dip')U.tab=t;U.mark=quiet?'':x;const i=MC_MENUS(id).flatMap(m=>m.items).find(i=>i.go==x);msg=i&&!quiet?[`${i.n}. ${i.what}`,...(t!='dip'&&t!='win'&&t!='Info'&&t!='Update'&&!S.remote?['To change it, first put switch 1 on REMOTE.']:[])]:[];draw()}
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)go(m.go);if(m.act!=null){act(m.act);draw()}});
setInterval(()=>{if(U.busy){U.bar=Math.min(1,U.bar+.04);if(U.bar>=1){U.busy=0;S.up='Update Succeeded';msg=['The firmware is in the unit.'];draw()}else{const p=$('progress');if(p)p.value=U.bar}}},100);
$('#task').innerHTML='<option value="-1">Choose a task</option>'+TK.map((t,i)=>`<option value="${i}">${esc(t.n)}</option>`).join('');
addEventListener('resize',size);new ResizeObserver(size).observe($('#w'));window.HU={S,U,act,go,draw,TK};draw();
}
