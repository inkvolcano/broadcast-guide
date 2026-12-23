/* The working copy of the AJA Mini-Config window for the 12GM. */
{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const S=new GM,$=(q,r=document)=>r.querySelector(q),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),U={tab:'Input',mark:'',busy:0,bar:0},TK=GM_TASKS();let msg=[],tk=-1,lh=0;
const opt=(L,v)=>L.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join(''),sel=f=>`<select data-k="${f.k}" data-g="${U.tab}/${f.k}" aria-label="${esc(f.n)}">${opt(f.o,S.v[f.k])}</select>`,val=f=>{const r=S.val(f);return r?`<span class="v ${r[1]}">${esc(r[0])}</span>`:'<span></span>'};
const NM=['Status','Standard','Data Rate','Mapping','Level','Sampling','Bit Depth','RGB Range','HDR Metadata'];
function pane(){const t=GM_TABS.find(t=>t.t==U.tab);
 if(t.upd)return `<div class="up"><span>Installed:</span><input class="inp" readonly value="1.16" data-g="Update/ver" aria-label="Installed"><span>Desired:</span><input class="inp" readonly value="1.16" aria-label="Desired"><button class="bt" data-a="upd" data-g="Update/go" ${U.busy?'disabled':''}>Update</button><span>Progress:</span><progress max="1" value="${U.bar}" aria-label="Progress"></progress><span class="m">${S.up}</span></div>`;
 if(t.inf)return `<div class="info"><span>Name:</span><input class="inp" id="nm" maxlength="24" value="${esc(U.typed??S.name)}" data-g="Info/name" aria-label="Name"><button class="bt" data-a="name">Set Name</button>${[['Type','12GM'],['Assembly',''],['Serial Number','K0344813']].map(([a,b],i)=>`<span>${a}:</span><input class="inp" readonly value="${b}" ${i==2?'data-g="Info/ser"':''} aria-label="${a}"><i></i>`).join('')}</div>`;
 if(t.det){const D=S.detail(t.det);return `<div class="dt" data-g="${t.t}/d"><span></span>${[1,2,3,4].map(i=>`<span>SDI ${t.det} ${i}:</span>`).join('')}${NM.map((n,r)=>`<span class="lb">${n}:</span>${D.map(c=>`<span class="${c[0]=='No signal'?'r':'b'}">${esc(c[r]??'')}</span>`).join('')}`).join('')}</div>`}
 if(t.tim){const D=S.timing(),c=S.red?'r':'b',us=x=>(x/148.35).toFixed(3)+'µs',row=(n,f)=>`<span class="lb">${n}</span>${D.map(x=>`<span class="${c}">${x==null?'------':f(x)}</span>`).join('')}`;return `<div class="dt" data-g="Timing/d"><span></span>${[1,2,3,4].map(i=>`<span>SDI IN ${i}:</span>`).join('')}<span></span><span></span>${[1,2,3].map(i=>`<span class="${c}">${D[i]==null?'':'Advanced'}</span>`).join('')}${row('Lines:',()=>0)}${row('Pixels:',x=>x)}${row('',us)}${row('Total:',us)}</div><p class="ct">Link Timing Differences Measured Relative to SDI IN 1</p>`}
 if(t.hdr)return `<div class="ovw"><div class="bx"><h4>Output Overrides</h4><div class="ov">${t.f.map(x=>`<label>${x.n}:</label>${sel(x)}${val(x)}`).join('')}</div></div></div>`;
 return `<div class="set ${t.t=='Input'?'in':''}">${t.f.map(f=>{const c=f.c*3+1,r=`grid-row:${f.r+1};grid-column:`;return `<span class="lb" style="${r}${c}">${f.n}:</span><div style="${r}${c+1}">${sel(f)}</div><div style="${r}${c+2}">${val(f)}</div>`}).join('')}</div>`}
function draw(){const D=document.activeElement?.dataset||{},key=D.k?`[data-k="${D.k}"]`:D.t?`[data-t="${D.t}"]`:D.i?`[data-i="${D.i}"]`:D.a?`[data-a="${D.a}"]`:'',sx=$('.scr').scrollLeft;if(U.tab=='Timing'&&S.late)S.seenT=1;
 $('#view').innerHTML=`<div id="win"><div class="ttl"><i style="left:14px;background:#ff5f57"></i><i style="left:33px;background:#febc2e"></i><i style="left:52px;background:#cfcfcf"></i>AJA Mini-Config</div><div class="top" data-g="win/pic"><div class="port"><select data-g="win/port" aria-label="Port"><option>Port:2 (${esc(S.name)})</option></select></div>${GM_DRAW(S)}</div>
 <div class="tabs" role="tablist">${GM_TABS.map(t=>`<button role="tab" aria-selected="${t.t==U.tab}" class="${t.t==U.tab?'on':''}" data-t="${t.t}">${t.t}</button>`).join('')}</div><div class="pane">${pane()}</div><div class="st">Connected to module</div></div>`;
 $('#file').innerHTML=`<button data-a="save" data-g="win/save">Save Preset As…</button><button data-a="open" ${S.preset?'':'disabled'}>Open Preset…</button><button data-a="fac" data-g="win/fac">Revert to Factory Settings</button>`;
 $('#sig').innerHTML=`<label>What comes in<select class="pick" data-i="src">${Object.entries(GM_SIG).map(([k,s])=>`<option value="${k}" ${k==S.src?'selected':''}>${s.n}</option>`).join('')}</select></label><label class="ck"><input type="checkbox" data-i="hdr" ${S.hdr?'checked':''}> The signal is HDR (PQ, BT.2020)</label><label class="ck"><input type="checkbox" data-i="late" ${S.late?'checked':''} ${GM_SIG[S.src].l==4?'':'disabled'}> SDI IN 1 arrives late (needs four cables)</label>`;
 $('#say').innerHTML=(msg.length?msg:[res()]).map(m=>`<p>${esc(m)}</p>`).join('');
 if(key)$(key)?.focus({preventScroll:true});$('.scr').scrollLeft=sx;
 if(U.mark){const m=$(`[data-g="${U.mark}"]`);if(m){m.classList.add('mk');const v=$('.scr');if(v.contains(m)&&v.scrollWidth>v.clientWidth){const a=m.getBoundingClientRect(),b=v.getBoundingClientRect();if(a.right>b.right||a.left<b.left)v.scrollLeft+=a.left-b.left-30}}}
 task();parent.postMessage({sim:{state:S.lights()}},'*');size()}
function size(){const h=Math.ceil($('#w').getBoundingClientRect().height)+30;if(Math.abs(h-lh)>1){lh=h;parent.postMessage({sim:{h}},'*')}}
const res=()=>[S.out(),...S.R.note].join(' ');
function told(k){const f=S.fields().find(f=>f.k==k);msg=[`${f.n}: ${S.v[k]}. ${f.w}`,/^(np|un|ib)$/.test(k)?f.x:res()]}
function act(a){U.mark='';if(a=='save'){S.preset=JSON.stringify(S.v);msg=['The settings are saved in a preset. On a real computer you choose a file name here.']}
 else if(a=='open'&&S.preset){S.v=JSON.parse(S.preset);S.calc();S.opened=1;msg=['The preset is loaded. '+res()]}
 else if(a=='fac'){S.v=S.fac();S.calc();S.faced=1;msg=['All settings are back to the factory values. '+res()]}
 else if(a=='upd'){if(U.busy)return;U.busy=1;U.bar=0;S.up='';msg=['The Desired firmware goes into the unit. Leave the power and the USB cable connected.']}
 else if(a=='name'){const n=$('#nm')?.value.trim();if(n){S.name=n;U.typed=null;msg=[`The unit is now called ${n}. You see the name in the port list.`]}}
 else if(a.startsWith('sig:')){S.src=a.slice(4);if(GM_SIG[S.src].l!=4)S.late=0;S.calc();msg=[]}
 else if(a.startsWith('late:')){S.late=+a.slice(5);if(S.late&&GM_SIG[S.src].l!=4)S.src='q3a';S.calc();msg=[]}
 else if(a.startsWith('hdr:')){S.hdr=+a.slice(4);S.calc();msg=[]}
 else if(a.startsWith('set:')){const [,k,x]=a.split(':');S.set(k,x);const t=GM_TABS.find(t=>t.f?.some(f=>f.k==k));U.tab=t.t;told(k)}
 else if(a.startsWith('tab:')){U.tab=a.slice(4);msg=[]}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]'),t=e.target.closest('[data-t]');if(a&&!a.disabled){act(a.dataset.a);draw()}else if(t){U.mark='';U.tab=t.dataset.t;msg=[GM_TABS.find(x=>x.t==U.tab).w];draw()}});
document.addEventListener('keydown',e=>{const t=e.target.closest?.('[data-t]');if(t&&/^Arrow(Left|Right)$/.test(e.key)){const T=GM_TABS.map(x=>x.t),i=(T.indexOf(U.tab)+(e.key=='ArrowRight'?1:T.length-1))%T.length;U.tab=T[i];U.mark='';msg=[];draw();$(`[data-t="${U.tab}"]`).focus({preventScroll:true})}if(e.key=='Enter'&&e.target.id=='nm'){act('name');draw()}});
document.addEventListener('change',e=>{const t=e.target,D=t.dataset;if(t.id=='task'){tk=+t.value;if(tk>=0){S.reset();S.seenT=0;S.src=TK[tk].src;S.calc();U.typed=null;U.busy=0;U.bar=0;go(TK[tk].go,1)}else draw();return}U.mark='';
 if(D.k){S.set(D.k,t.value);told(D.k)}else if(D.i=='src')act('sig:'+t.value);else if(D.i)act(D.i+':'+ +t.checked);else return;draw()});
document.addEventListener('input',e=>{if(e.target.id=='nm')U.typed=e.target.value});
function task(){const T=TK[tk],o=$('#steps');if(!T){o.innerHTML='';return}let d=0;for(const [,f] of T.s){if(f(S))d++;else break}o.innerHTML=T.s.map(([t],i)=>`<li class="${i<d?'done':i==d?'now':''}">${esc(t)}</li>`).join('')+(d==T.s.length?`<li class="done"><b>Done.</b></li>`:'')}
function go(x,quiet){const [t]=x.split('/');if(t!='win'&&!(quiet&&t=='Timing'))U.tab=t;U.mark=quiet?'':x;const i=GM_MENUS.flatMap(m=>m.items).find(i=>i.go==x);msg=i&&!quiet?[`${i.n}. ${i.what}`]:[];draw()}
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)go(m.go);if(m.act!=null){act(m.act);draw()}});
setInterval(()=>{if(U.busy){U.bar=Math.min(1,U.bar+.04);if(U.bar>=1){U.busy=0;S.up='Update Succeeded';msg=['The firmware is in the unit.'];draw()}else{const p=$('progress');if(p)p.value=U.bar}}},100);
$('#task').innerHTML='<option value="-1">Choose a task</option>'+TK.map((t,i)=>`<option value="${i}">${esc(t.n)}</option>`).join('');
addEventListener('resize',size);new ResizeObserver(size).observe($('#w'));window.HU={S,U,act,go,draw,TK};draw();
}
