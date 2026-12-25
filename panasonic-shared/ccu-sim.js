/* Simulator of the menu that a Panasonic camera control unit puts on the picture monitor.
   Needs ccu-tree.js and window.CCU_MENU = {n:'CCU MENU', k:[…], flags:{id:label}, pm(get, page): lines, pages, user:[…], hint}.
   The menu page holds #pm (screen), #lamp, #say and buttons with data-a. */
(()=>{const M=window.CCU_MENU,X=CCU_TREE,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
 const CH=[..." 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#%&'()*+,-./:;<=>?[]_~"];
 let on=false,path=[],cur=[-1],edit=null,part=null,ask=null,pm=-1,lock=false,bars=false,note='',keep=null;const flag={};for(const f in M.flags||{})flag[f]=false;const val=new Map;
 const E=l=>l[4]||{},menu=()=>path.reduce((m,i)=>m.k[i],M),okf=x=>!x||flag[x];
 const parts=l=>E(l).v||(E(l).t?Array.from({length:E(l).t},(_,i)=>['','','']):null);
 const get=(l,i)=>{const v=val.get(l);if(E(l).t){const s=(v??l[2]??'').padEnd(E(l).t);return i==null?s:s[i]}if(E(l).v){const a=v||E(l).v.map(q=>q[2]);return i==null?a:a[i]}if(E(l).nd&&!flag[E(l).nd])return '-----';if(E(l).d)return E(l).d(by);if(E(l).lk?.[3]&&(typeof E(l).lk[1]=='function'?E(l).lk[1](by(E(l).lk[0])):by(E(l).lk[0])==E(l).lk[1]))return E(l).lk[3];if(E(l).by){const o=list(l);return o.includes(v??l[2])?v??l[2]:o[0]}return v??l[2]??''};
 const list=(l,i)=>{const e=E(l);if(e.t)return CH;if(e.v)return X.opts(e.v[i][1],e.pad);let o=X.opts(e.by?e.by[1][by(e.by[0])]:l[1],e.pad);if(e.fo&&!flag[e.f0||'kit'])o=o.filter(x=>!new RegExp(e.fo).test(x));if(e.fq)o=o.filter(x=>!Object.entries(e.fq).some(([f,q])=>!flag[f]&&new RegExp(q).test(x)));return o};
 const set=(l,i,x)=>{if(E(l).t){const s=[...get(l)];s[i]=x;val.set(l,s.join(''))}else if(E(l).v){const a=[...get(l)];a[i]=x;val.set(l,a)}else val.set(l,x)};
 const pgOf=(m,i)=>(m.br||[]).filter(b=>i>=b).length;
 const rows=()=>{const m=menu();return m.k?m.k.map((c,i)=>({c,i,n:c.li||c.n,p:pgOf(m,i)})).filter(r=>okf(r.c.f)):m.i.map((l,i)=>({l,i,n:l[0],p:pgOf(m,i)})).filter(r=>okf(E(r.l).f))};
 const line=n=>X.walk(M).find(x=>x.at.concat(x.l[0]).join('/').endsWith(n))?.l,by=n=>{const l=line(n);return l?get(l):''},put=(n,v)=>{const l=line(n);if(l)val.set(l,v)};
 const stars=()=>M.stars?M.stars(path.length):'*'.repeat(path.length+1);
 const leave=()=>{if(keep&&keep.size){for(const [l,v] of keep)v===undefined?val.delete(l):val.set(l,v);note='You left without SET EXECUTE = YES, so the network settings went back to what they were.'}keep=null};
 const enter=()=>{keep=menu().apply?new Map:null};
 const touch=l=>{if(keep&&!keep.has(l)){const v=val.get(l);keep.set(l,Array.isArray(v)?[...v]:v)}};
 function screen(){if(bars)return ['','','','        Colour bars are on.'].map(t=>[{t}]);
  if(!on)return pm<0?[]:M.pm(by,pm).map(t=>[{t}]);
  const R=rows(),c=cur.at(-1),m=menu(),pg=c<0?0:R[c].p,N=m.br?m.br.length+1:0,out=[[{t:(c==-1?'→':' ')+(m.gt?'>> '+m.n+(N?` ${pg+1}/${N}`:''):stars()+' '+m.n+(N?`(${pg+1}/${N})`:'')+' '+stars())}],[{t:''}]];
  R.forEach((r,q)=>{if(r.p!=pg)return;const here=q==c,e=r.l&&E(r.l),d=e?.s?'   ':'',L=[{t:(here&&part==null?'→':' ')+d+r.n,go:q}];
   if(r.l&&!e.h){let v=[];
    if(ask!=null&&here&&M.q&&(M.q==2||!/SET EXECUTE/.test(r.n)))v=[{t:ask?'YES?':'NO?',f:true}];
    else if(ask!=null&&here)v=[{t:ask?'NO ':'NO',f:!ask},{t:ask?'YES':' YES',f:!!ask}];
    else if(e.v)e.v.forEach((x,i)=>v.push({t:(here&&part==i&&edit==null?M.arr||'↓':i&&!e.dot&&!M.arr?' ':'')+(i&&e.dot?'.':'')+x[0]},{t:e.nl&&e.dot?get(r.l,i).padStart(3):get(r.l,i),f:here&&part==i&&edit!=null})),e.end&&v.push({t:e.end});
    else if(e.t){const s=get(r.l);if(here&&part!=null)[...s].forEach((ch,i)=>v.push({t:ch==' '?'_':ch,f:part==i&&edit!=null,u:part==i&&edit==null}));else v=[{t:s.trimEnd()}]}
    else v=[{t:e.x?(M.q&&(M.q==2||!/SET EXECUTE/.test(r.n))?'NO?':''):get(r.l),f:here&&edit!=null}];if(e.nl){out.push(L);out.push([{t:' ',go:q},{v}]);return}L.push({v})}
   out.push(L)});return out}
 function say(){if(note)return note;if(bars)return 'Press the USER button with BARS again to switch the colour bars off.';if(!on)return pm<0?(lock?'The MENU and USER 1 buttons are locked. Press USER 2 to unlock them.':'Normal picture. '+M.hint):M.pmsay[Math.min(pm,M.pmsay.length-1)];
  const c=cur.at(-1),r=rows()[c];if(c==-1)return path.length?'The arrow is at the title. Press SELECT to go back, or turn to choose a line.':M.q==2?'Turn the SEL/SET dial to choose a line, then press.':'Turn SELECT to choose a line, then press.';if(!r)return '';if(ask!=null)return 'Turn SELECT to choose NO or YES, then press.';
  if(edit!=null)return 'The value flashes. Turn SELECT to change it, press to confirm.';if(part!=null)return 'The mark shows which '+(E(r.l).t?'character':'value')+' you change. Press to change it. Turn back past the first one and press to leave this line.';
  return r.c?r.c.w:r.l[3]+(E(r.l).note?' '+E(r.l).note:'')+(E(r.l).warn?' '+E(r.l).warn:'')}
 function draw(){const S=screen();$('#pm').innerHTML=S.map(L=>`<div class="r"${L[0].go!=null?` data-i="${L[0].go}"`:''}>${L.map(x=>x.v?`<b>${x.v.map(y=>`<i class="${y.f?'fl':''}${y.u?' u':''}">${esc(y.t)}</i>`).join('')}</b>`:`<span>${esc(x.t)}</span>`).join('')}</div>`).join('')||'<div class="r"><span> </span></div>';
  $('#lamp').textContent=M.q==2?'MENU switch '+(on?'ON':'OFF'):'MENU button '+(on?'lit':'off');$('#say').textContent=M.q==2?say().replace(/(Press|Turn) SELECT/g,'$1 SEL/SET'):say();for(const b of document.querySelectorAll('[data-f]'))b.setAttribute('aria-pressed',flag[b.dataset.f]);
  M.ondraw?.({on,pm,lock,bars,S});parent.postMessage({sim:{h:document.documentElement.offsetHeight+4,state:{on,lock,pm,title:on?menu().n:'',lines:S.map(L=>L.map(x=>x.v?x.v.map(y=>y.t).join(''):x.t).join(' ')),...M.state?.()}}},'*')}
 function press(){const c=cur.at(-1),r=rows()[c];if(c==-1){if(path.length){leave();path.pop();cur.pop()}return}if(!r)return;
  if(r.c?.need&&!flag[r.c.need]){note='The manual says that this menu can be set only when '+M.flags[r.c.need].replace(' fitted','')+' is fitted. Switch it on with the button below.';return}
  if(r.c){path.push(r.i);cur.push(-1);enter();return}const l=r.l,e=E(l);if(e.only||e.h)return;if(e.nd&&!flag[e.nd]){note='This line shows ----- until '+M.flags[e.nd].replace(' fitted','')+' is fitted.';return}if(e.lk&&(typeof e.lk[1]=='function'?e.lk[1](by(e.lk[0])):by(e.lk[0])==e.lk[1])){note=e.lk[2];return}
  if(e.x){if(ask==null)ask=0;else{if(ask&&menu().apply&&/SET EXECUTE/.test(l[0])){if(menu().apply==2){for(const q of [...keep.keys()])if(pgOf(menu(),menu().i.indexOf(q))==r.p)keep.delete(q)}else keep=new Map;note='YES: the network settings now apply.'}else if(ask&&typeof e.x=='function')note=e.x(by,put);else if(ask)note=e.x===1?'YES chosen. In this practice copy nothing more happens.':e.x;if(ask&&e.reset){const kp=new Map;if(e.keeps)for(const f of X.walk(M))if(val.has(f.l)&&new RegExp(e.keeps).test(f.at.concat(f.l[0]).join('/')))kp.set(f.l,val.get(f.l));val.clear();for(const [q,v] of kp)val.set(q,v);keep=null}ask=null}return}
  if(parts(l)){if(part==null)part=0;else if(part==-1)part=null;else if(edit==null)edit=Math.max(0,list(l,part).indexOf(get(l,part)));else{touch(l);set(l,part,list(l,part)[edit]);edit=null}return}
  const o=list(l);if(o.length<2)return;if(edit==null)edit=Math.max(0,o.indexOf(get(l)));else{touch(l);val.set(l,o[edit]);edit=null;const w=e.aft?.(by,put);if(w)note=w}}
 function live(){const r=rows()[cur.at(-1)];if(edit!=null&&r?.l){touch(r.l);set(r.l,part??0,list(r.l,part??0)[edit])}}
 function turn(d,n=1){const R=rows(),c=cur.at(-1),l=R[c]?.l;if(ask!=null)ask=d>0?1:0;else if(edit!=null){edit=Math.max(0,Math.min(list(l,part??0).length-1,edit+d*n));live()}
  else if(part!=null)part=Math.max(-1,Math.min(parts(l).length-1,part+d));else{let i=c+d;while(R[i]&&R[i].l&&E(R[i].l).h)i+=d;if(i>=-1&&i<R.length)cur[cur.length-1]=i}}
 const user=n=>{const f=M.user?.[n]||by('USER BUTTON'+n);if(n==1&&lock)return;if(f=='CHARA'){if(on)return;pm=pm+1>=(typeof M.pages=='function'?M.pages(by,flag):M.pages)?0:pm+1;if(pm==0&&(by('/IRIS LEVEL')||by('/Iris Level'))=='OFF')pm=1}else if(/LOCK/.test(f)){lock=!lock;note=lock?'Locked: MENU and USER 1 do nothing now.':'Unlocked.'}else if(f=='BARS')bars=!bars;else if(f=='CLEAN'){const l=line('/NORMAL/PM'),v=get(l)=='PM'?'NORMAL':'PM';val.set(l,v);note='Output 8/PM now gives '+(v=='PM'?'the picture with menu and status (PM).':'the normal picture (NORMAL).')}else if(f=='HS PLAY')note='Output 8 plays back in slow motion. This practice copy does not show that.';else note='This button has no function (NONE).'};
 function act(a){note='';if(M.onact?.(a,on))return draw();
  if(a=='menu'){if(lock){note='MENU is locked by USER 2. Press USER 2 first.'}else{if(on)leave();on=!on;pm=-1;path=[];cur=[-1];edit=part=ask=null}}
  else if(a=='user1')user(1);else if(a=='user2')user(2);else if(a=='hold')pm=-1;
  else if(on){if(a=='press')press();if(a=='up')turn(-1);if(a=='down')turn(1);if(a=='fup')turn(-1,20);if(a=='fdown')turn(1,20)}draw()}
 function go(g){note='';if(M.ongo?.(g)){edit=part=ask=null;leave();note='';on=false;path=[];cur=[-1];pm=-1;bars=lock=false;return draw()}edit=part=ask=null;bars=false;lock=false;if(/^pm/.test(g)){on=false;path=[];cur=[-1];pm=+g.slice(2);return draw()}
  const t=g.split('.').map(Number);leave();note='';let m=M;for(const i of t.slice(0,-1)){m=m.k[i];if(m.f)flag[m.f]=true;if(m.need)flag[m.need]=true}const l=m.i?.[t.at(-1)];if(!l)return;if(E(l).f)flag[E(l).f]=true;if(E(l).nd)flag[E(l).nd]=true;on=true;pm=-1;path=[];cur=[];for(const i of t.slice(0,-1)){cur.push(rows().findIndex(r=>r.i==i));path.push(i)}cur.push(rows().findIndex(r=>r.i==t.at(-1)));enter();draw()}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-a]'),f=e.target.closest('[data-f]'),r=e.target.closest('.r[data-i]');if(b)act(b.dataset.a);else if(f){const k=f.dataset.f;leave();flag[k]=!flag[k];path=[];cur=[-1];edit=part=ask=null;for(const x of X.walk(M))if(E(x.l).fq&&!list(x.l).includes(get(x.l)))val.delete(x.l);for(const x of X.walk(M))if(E(x.l).fo&&new RegExp(E(x.l).fo).test(get(x.l)))val.delete(x.l);draw()}
  else if(r&&on){note='';const i=+r.dataset.i;if(i==cur.at(-1))press();else if(edit==null&&part==null&&ask==null&&!(rows()[i].l&&E(rows()[i].l).h)){cur[cur.length-1]=i;press()}draw()}});
 $('#pm').addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',Enter:'press',Escape:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
 addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);document.fonts?.ready.then(draw);
 window.__sim={act,go,get rows(){return rows()},state:()=>({on,path:[...path],cur:[...cur],edit,part,ask,pm,lock,bars,note,title:menu().n}),screen,by,put,draw,flag};act('menu')})();
