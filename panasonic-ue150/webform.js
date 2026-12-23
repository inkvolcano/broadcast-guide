/* Practice copy of the camera's web setup forms, shared by the AW-UE150 and AW-UE150A guides. The data is web.js in each guide.
   A form: { id, nav: page of the setup menu, t: title bar, p: manual page, set: 0 = no Set button, x(api) = reason why the form cannot be used, rows }
   A row: { n: name, y: 'r' choice buttons | 's' list | 't' text box | 'k' box you type a name or password in, kept empty here | 'b' buttons | 'h' heading | 'v' text,
            o: options (list or function), d: value from the factory, w: explanation, p, rg: range beside the box, sub: indent, if: [name, values...] = only works when } */
{
const X=window.UE150_WEB,esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const tx=v=>Array.isArray(v)?v.join(', '):v,fac=r=>r.fac||(r.y=='r'||r.y=='s'?`Factory setting: ${typeof r.d=='function'?'depends on the frequency':r.d}.`:r.y=='t'&&r.d?`Factory setting: ${r.d}.`:'');
const cond=r=>r.if?` Works only when ${r.if[0]} is ${r.if.slice(1).join(' or ')}.`:'';
/* list for the guide page */
const names=[...new Set(X.forms.map(f=>f.nav))];
const BIG='Video over IP',tabs=[[BIG,[BIG]],...X.menu.map(([g,L])=>[g=='Image/Audio'?'Audio':g,L.filter(n=>n!=BIG)])];
/* JPEG(1) to JPEG(3), H.264(1) to H.264(4) and so on have the same rows: the list names each row once and gives what differs per stream */
const stem=f=>/^(.+)\((\d)\)$/.exec(f.t)?.[1],opts=r=>r.all||(r.y=='r'||r.y=='s'?tx(typeof r.o=='function'?r.o({hz:'59.94Hz',mode:'H.264',uhd:1}):r.o):r.rg?r.rg.replace(/[()]/g,'').replace(/ ?- ?/,' to '):'');
const item=(F,f,r,i)=>{if(r.y=='h'||r.y=='v')return null;const G=stem(f)?F.filter(g=>stem(g)==stem(f)):[f];if(G[0]!=f)return null;
 const each=(fn,cut)=>{const v=G.map(g=>[g.t,fn(g.rows.find(q=>q.n==r.n)||r)]);return v.every(x=>x[1]==v[0][1])?v[0][1]:v.map(x=>x[0]+': '+x[1].replace(cut,'').replace(/\.$/,'')).join('; ')};
 const fc=each(fac,/^Factory setting: /),t=G.length>1?`${f.t} to ${G[G.length-1].t}`:f.t;
 return{n:r.n,at:f.nav==f.t||f.nav==BIG?t:f.nav+', '+f.t.replace(/\.$/,''),what:r.w+cond(r)+(fc?' '+(G.length>1&&fc.startsWith(f.t)&&!/picture/.test(fc)?'Factory settings: '+fc+'.':fc.replace(/\.?$/,'.')):''),opts:each(opts),warn:r.warn,p:r.p||f.p,go:`web|${f.id}|${i}`}};
UE150_TABS.push(...tabs.map(([n,L])=>{const F=X.forms.filter(f=>L.includes(f.nav));return{n:'Web: '+n,p:F[0].p,what:X.what?.[n],items:F.flatMap(f=>f.rows.map((r,i)=>item(F,f,r,i)).filter(Boolean))}}),...(X.extra||[]));
const el=document.querySelector('#web');if(el){
 const val={},cam=()=>window.__sim?.V('Frequency')||'59.94Hz',mode=()=>get('mode','Mode'),api=()=>({hz:cam(),mode:mode(),uhd:/UHD/.test(mode()),V:get}),form=id=>X.forms.find(f=>f.id==id);
 const opt=r=>typeof r.o=='function'?r.o(api()):r.o,def=r=>typeof r.d=='function'?r.d(api()):r.d;
 function get(id,n){const r=form(id).rows.find(q=>q.n==n),v=val[id+'/'+n];return(r.y=='r'||r.y=='s')&&v!=null&&!opt(r).includes(v)?def(r):v??def(r)??''}
 const on=(f,r)=>!r.if||(r.if.slice(1).includes(get(f.id,r.if[0]))&&on(f,f.rows.find(q=>q.n==r.if[0])));
 let nav=names[0],sel=null,msg='',one=null;const at=n=>X.forms.filter(f=>f.nav==n),many=()=>at(nav).length>2;
 const box=(f,r,i)=>{const id=`${f.id}|${i}`,v=get(f.id,r.n),bad=f.x?.(api())||!on(f,r),D=bad?' disabled':'',L=`aria-label="${esc(r.n)}"`;
  if(r.y=='h'||r.y=='v')return r.y=='v'?`<b>${esc(r.d)}</b>`:'';
  if(r.y=='r')return opt(r).map(o=>`<label><input type="radio" name="${id}" data-w="${id}" value="${esc(o)}"${o==v?' checked':''}${D}>${esc(o)}</label>`).join('');
  if(r.y=='s')return(r.pre?`<i>${r.pre}</i>`:'')+`<select data-w="${id}" ${L}${D}>${opt(r).map(o=>`<option${o==v?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
  if(r.y=='b')return r.b.map((b,j)=>`<button data-x="${id}|${j}"${bad||r.off?.includes(b)?' disabled':''}>${b}</button>`).join('');
  return`<input data-w="${id}" ${L} value="${esc(r.y=='k'?'':v)}"${r.y=='k'?' readonly':''}${D} autocomplete="off" spellcheck="false">${r.rg?`<i>${r.rg}</i>`:''}`};
 const F1=f=>{const no=f.x?.(api());return`<section id="f-${f.id}"><h2>${esc(f.t)} <a data-p="${f.p}">p. ${f.p}</a></h2>${no?`<p class="no">${esc(no)}</p>`:''}${f.rows.map((r,i)=>`<div class="r${r.sub?' sub'+(r.sub>1?2:''):''}${sel==f.id+'|'+i?' on':''}" data-r="${f.id}|${i}"><button class="nm" data-s="${f.id}|${i}">${esc(r.n)}</button><div class="vl">${box(f,r,i)}</div></div>${sel==f.id+'|'+i?say():''}`).join('')}${f.set===0?'':`<div class="r"><span></span><div class="vl"><button data-set="${f.id}"${no?' disabled':''}>Set</button></div></div>${sel=='set:'+f.id?say():''}`}</section>`};
 const say=()=>`<p class="wi" role="status">${esc(info())}</p>`,info=()=>{if(msg)return msg;const[id,i]=sel.split('|'),f=form(id),r=f.rows[i];return(r.w||'')+(on(f,r)?'':cond(r))+(r.y=='k'?' In this copy the box stays empty.':'')};
 function draw(){if(at(nav).every(f=>f.id!=one))one=at(nav)[0].id;el.innerHTML=`<p class="wn">${X.note}</p><nav aria-label="Setup menu">${X.menu.map(([g,L])=>`<div><span>${g}</span>${L.map(n=>`<button data-n="${n}" aria-pressed="${n==nav}"${names.includes(n)?'':' disabled'}>${n}</button>`).join('')}</div>`).join('')}</nav>${many()?`<div class="fm" role="group" aria-label="Forms on this page">${at(nav).map(f=>`<button data-f="${f.id}" aria-pressed="${f.id==one}">${esc(f.t)}</button>`).join('')}</div>`:''}<p class="wn">Tap a name to read what it does.</p>${at(nav).filter(f=>!many()||f.id==one).map(F1).join('')}`;post()}
 const post=()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight+4}},'*');
 const show=w=>{el.hidden=!w;document.querySelector('#rem').hidden=w;document.querySelectorAll('#sw button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.v=='web')==w));post()};
 const keep=(fn)=>{const y=scrollY,a=document.activeElement?.dataset||{},k=['w','s','x','set','n','f'].find(q=>a[q]!=null),v=k&&a[k],rv=document.activeElement?.value;fn();if(k)[...el.querySelectorAll(`[data-${k}]`)].find(e=>e.dataset[k]==v&&(e.type!='radio'||e.value==rv))?.focus({preventScroll:true});scrollTo(0,y)};
 document.querySelector('#sw').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.v=='web')});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;msg='';
  if(d.n){nav=d.n;sel=null}else if(d.f){one=d.f;sel=null}else if(d.s)sel=d.s;else if(d.set){const f=form(d.set);sel='set:'+d.set;msg=f.done?.(api())||`${f.t}: Set confirms these settings.`}
  else if(d.x){const[id,i,j]=d.x.split('|'),r=form(id).rows[i];sel=id+'|'+i;msg=r.do?.[j]||r.w}else return;keep(draw)});
 el.addEventListener('change',e=>{const w=e.target.dataset.w;if(!w)return;const[id,i]=w.split('|'),r=form(id).rows[i];let v=e.target.value;msg='';
  if(r.y=='t'){const m=/^\((\d+) ?- ?(\d+)\)$/.exec(r.rg||'');if(m&&!(/^\d+$/.test(v)&&+v>=+m[1]&&+v<=+m[2])){msg=`${r.n} must be a number from ${m[1]} to ${m[2]}.`;v=get(id,r.n)}else if(r.even&&(v%2||v=='10670')){msg='Only even numbers are allowed, and not 10670.';v=get(id,r.n)}else if(r.busy&&X.busy(+v,r)&&v!=String(def(r))){msg='The camera uses this port number itself, so it cannot be set.';v=get(id,r.n)}}
  val[id+'/'+r.n]=v;sel=w;keep(draw)});
 addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(!g)return;const q=g.go?.split('|');if(q?.[0]!='web')return show(false);const f=form(q[1]);nav=f.nav;one=f.id;sel=q[1]+'|'+q[2];msg='';show(true);draw()});
 draw();show(false);window.__web={get,form,draw,go:(n,f)=>{nav=n;one=f||null;sel=null;draw()},post}
}}
