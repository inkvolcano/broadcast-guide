/* Practice copy of the menu of the convertible cameras. Four buttons, as on the rear of the camera. CONV_SIM(id) builds it in the page. */
window.CONV_SIM=id=>{
 const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),HE=id=='he870',MD=['Halogen','Fluorescent','Outdoor','User'];
 document.head.insertAdjacentHTML('beforeend',`<style>*{box-sizing:border-box}body{margin:0;font:16px/1.45 Barlow,Arial,sans-serif;color:#eef2f2;background:#26282b;padding-bottom:12px}
 #mon{position:relative;overflow:hidden;background:#20303a}#pic,#bars{position:absolute;inset:0;width:100%;height:100%}#bars{background:linear-gradient(90deg,#c0c0c0 0 14.3%,#c0c000 0 28.6%,#00c0c0 0 42.9%,#00c000 0 57.1%,#c000c0 0 71.4%,#c00000 0 85.7%,#0000c0 0)}
 #osd{position:relative;min-height:400px;padding:16px 18px;display:flex;flex-direction:column;font:500 15px/1.75 ui-monospace,Menlo,Consolas,monospace;color:#fff;text-shadow:0 0 3px #000,0 0 2px #000}#osd.on{background:#0007}
 #osd h1{font:inherit;margin:0 0 8px 1.3em}#osd button{all:unset;box-sizing:border-box;display:grid;grid-template-columns:1.3em minmax(0,1fr) auto;width:100%;min-height:27px;cursor:pointer;white-space:pre-wrap}#osd button>:last-child{text-align:right}#osd .hd{padding-left:1.3em}#osd .ret{margin-top:auto}#osd .na{opacity:.6}#osd p{margin:12px 0 12px 1.6em;white-space:pre-line}
 #osd button:focus-visible{outline:2px solid #ffe04a}.fl{animation:f 1s steps(2) infinite}@keyframes f{50%{opacity:.15}}@media(prefers-reduced-motion:reduce){.fl{animation:none;text-decoration:underline}}
 .k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:12px 10px 6px}.k button,.x button{font:600 15px Barlow,Arial,sans-serif;min-height:44px;padding:6px 8px;border:1px solid #6b7779;border-radius:6px;background:#22292b;color:#eef2f2;cursor:pointer}.k button:focus-visible,.x button:focus-visible{outline:3px solid #86d3d1;outline-offset:2px}
 @media(max-width:480px){.k{gap:6px}.k button{font-size:14px;padding:4px 2px}}.x{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:4px 10px}.x span{font-size:14px;opacity:.85}.x button{min-height:40px}.x [aria-pressed=true]{background:#86d3d1;color:#111}#say{padding:4px 12px;margin:0;min-height:5em}#say b{display:block}#note{padding:0 12px;margin:0;font-size:14px;opacity:.8}[hidden]{display:none!important}</style>`);
 const B=HE?[['menu','MENU'],['ok','ENTER/AWB'],['up','UP/ABB'],['dn','DOWN/BAR']]:[['menu','MENU ↑'],['item','ITEM/AWC ↓'],['yes','YES/ABC +'],['no','NO/BAR −']];
 document.body.innerHTML=`<div id="mon"><svg id="pic" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="400" fill="#7a5a48"/><rect y="250" width="640" height="150" fill="#3c3432"/><rect x="60" y="40" width="150" height="150" fill="#a9c8dc"/><rect x="430" y="60" width="140" height="190" fill="#4d6b52"/><path d="M445 90h110M445 130h110M445 170h110M445 210h110" stroke="#d9c188" stroke-width="16"/><ellipse cx="320" cy="400" rx="120" ry="130" fill="#2b4a7c"/><rect x="298" y="235" width="44" height="50" fill="#c58a68"/><ellipse cx="320" cy="200" rx="46" ry="58" fill="#d29a78"/><path d="M270 195c0-90 100-90 100 0-20-35-80-35-100 0z" fill="#32221a"/></svg><div id="bars" hidden></div><div id="osd" role="group" aria-label="Camera menu on the monitor"></div></div>
 <div class="k" role="group" aria-label="Buttons on the rear of the camera">${B.map(([a,n])=>`<button data-a="${a}">${n.replace("/","/<wbr>")}</button>`).join('')}</div>
 <div class="x"><span>Hold a button:</span><button data-h="menu">MENU, ${HE?3:5} s</button><button data-h="wb">${HE?'ENTER/AWB':'ITEM/AWC'}, 2 s</button><button data-h="bb">${HE?'UP/ABB':'YES/ABC'}, 2 s</button><button data-h="bar">${HE?'DOWN/BAR, 2 s':'NO/BAR, 5 s'}</button><button data-h="mode">MENU while switching on</button></div>
 <div class="x" id="pg" hidden></div>${HE?'<div class="x" id="ver"><span>Version of the camera:</span><button data-v="0">E, 50 Hz</button><button data-v="1">N, 59.94 Hz</button></div>':''}<p id="say" aria-live="polite"></p><p id="note">${HE?'The settings start with the factory values.':'The settings start with the factory values. A value in brackets can also be set on a control unit.'} Pictures behind the menu are a drawing.</p>`;
 let ver=0,M,V,mode='Halogen',on=0,scr='main',c=0,ed=null,dlg=null,flash=null,msg='',bar=0;
 const load=()=>{M=CONV_MENU(id,ver);V=new Map;for(const s in M.S)for(const x of M.S[s].items)x.s=s};load();
 const grp=s=>s[0]=='c'?'c':mode,find=n=>{const u=mode=='User'?'u':'s';for(const s in M.S)if(s[0]==u||s[0]=='c')for(const x of M.S[s].items)if((x.key||x.n)==n&&x.v)return x};
 /* two detail screens of the HD camera have lines with the same name: look on the own screen (and its other page) first */
 const near=(it,n)=>{const S=M.S,l=[it.s,S[it.s].next,S[it.s].prev].filter(Boolean);for(const s of l){const x=S[s].items.find(x=>(x.key||x.n)==n);if(x)return x}return find(n)};
 const key=x=>grp(x.s)+'|'+x.s+'|'+(x.key||x.n),D=x=>Array.isArray(x.d)?x.d[Math.max(0,MD.indexOf(mode))%3]:x.d;
 const raw=x=>V.get(key(x))??D(x),G=it=>n=>get(near(it,n)),opts=x=>typeof x.v=='function'?x.v(n=>/Detail Level/.test(n)?raw(near(x,n)):G(x)(n)):x.v;
 function get(x){const f=x.fix?.(G(x));if(f!=null)return f;if(x.if&&!x.if[1](G(x)))return x.keep||'---';const o=opts(x),v=raw(x);return o.includes(v)?v:o.includes(D(x))?D(x):o[0]}
 const free=x=>!(x.fix?.(G(x))!=null)&&(!x.if||x.if[1](G(x)));
 const main=()=>[...M.main[mode=='User'?'u':'s'].map(s=>({n:M.S[s].m,to:s,what:'Opens this screen. '+(s[0]=='c'?'These settings count for all use modes.':'')})),{...M.init},...(HE?[]:[{n:'(End)',end:1,ret:1,what:'Closes the menu.'}])];
 const list=()=>scr=='main'?main():scr=='mode'?M.S.mode.items:[...M.S[scr].items,...(HE||!M.S[scr].next?[{n:'Return',ret:1,what:'Goes back to the main menu.'}]:[])];
 const store=(x,v)=>{V.set(key(x),v);x.set?.(v,(n,w)=>{const y=find(n);if(y)V.set(key(y),w)})};
 const show=(a,f)=>{flash=a;draw();clearTimeout(show.t);show.t=setTimeout(()=>{flash=null;f?.();draw()},1800)};
 const go=(s,i=0)=>{scr=s;c=i;ed=null;while(list()[c]?.head)c++};
 function draw(){const L=list(),q=L[c],O=$('#osd'),n=x=>parseFloat(String(x).replace('−','-').replace('±',''))||0,F=k=>{const x=find(k);return x?get(x):''};
  const g=F('Gain')||F('Manual Gain Up'),lv=F('Picture Level')||F('A.Iris Level'),st=F('Step/Synchro')||F('Shutter Speed'),wb=F('White Bal'),ch=n(F('Chroma Level'));
  let b=1+n(lv)/120;if(/dB/.test(g))b*=1+n(g)/24;if(/Eye/.test(g))b*=2.4;if(/^1\//.test(st))b*=.85;if(/ND/.test(F('Filter')))b*=.6;b*=1+n(F('Pedestal'))/900;
  $('#pic').style.filter=`brightness(${Math.max(.2,Math.min(3,b))}) saturate(${1+ch/6}) contrast(${{Low:.85,High:1.15}[F('Contrast(Gamma)')]||1})${/3200/.test(wb)?' sepia(.12) hue-rotate(170deg)':/5600/.test(wb)?' sepia(.25)':''}${F('Nega/Posi')=='Nega'?' invert(1)':''}`;$('#pic').style.transform=F('Digital Extender')=='ON'?'scale(1.5)':'';$('#bars').hidden=!bar;
  O.className=on?'on':'';let h='';
  if(flash)h=`<p style="margin-top:80px">${esc(flash.join('\n\n'))}</p>`;
  else if(on&&dlg)h=`<h1>** ${esc(dlg.t)} **</h1><p>${esc(dlg.x.join('\n'))}</p>`+(HE?['O.K.','CANCEL'].map((o,i)=>`<button data-d="${i}"><span>${dlg.c==i?'➔':''}</span><span>${o}</span><span></span></button>`).join(''):'<p>  O.K.   : YES SW\n  Cancel :  NO SW</p>');
  else if(on){const s=M.S[scr],t=scr=='main'?mode+' Mode Set':s.t,k=s?.mark||'**';h=`<h1>${HE?`${k} ${esc(t)} ${k}`:`**${esc(t)}**`}</h1>`+L.map((x,i)=>{if(x.head)return `<div class="hd">${esc(x.n)}</div>`;const cur=i==c;let v=x.v?(ed!=null&&cur?ed:get(x)):'';if(!HE&&x.r&&v!=='')v=`(${v})`;return `<button data-i="${i}" class="${x.ret||x.init?'ret':''} ${x.v&&!free(x)?'na':''}" tabindex="${cur?0:-1}"><span>${HE&&cur?'➔':''}</span><span class="${!HE&&cur?'fl':''}">${' '.repeat(x.in||0)}${esc(x.n)}</span><span class="${ed!=null&&cur?'fl':''}">${esc(v)}</span></button>`}).join('')}
  const f=O.contains(document.activeElement);O.innerHTML=h;if(f)O.querySelector('[tabindex="0"]')?.focus();
  const P=[];if(on&&!dlg&&!flash&&M.S[scr]&&(M.S[scr].next||M.S[scr].prev)){let a=scr;while(M.S[a].prev)a=M.S[a].prev;while(a){P.push(a);a=M.S[a].next}}$('#pg').hidden=!P.length;$('#pg').innerHTML='<span>Page (button of this guide, the manual does not say how the camera turns the page):</span>'+P.map((p,i)=>`<button data-p="${p}" aria-pressed="${p==scr}" aria-label="${esc(M.S[p].t)}">${i+1}</button>`).join('');
  document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v==ver));
  $('#say').innerHTML=msg?esc(msg):flash?'':!on?(bar?'The colour bar is on. Hold the same button again to see the picture.':`The menu is closed. Hold MENU for ${HE?'3 seconds or longer':'about 5 seconds'} to open it.`):dlg?(HE?'Choose with UP and DOWN, then press ENTER. The camera waits about 10 seconds. This copy waits for you.':'Press YES to do it or NO to cancel. The camera waits about 10 seconds. This copy waits for you.'):ed!=null?'The value blinks. Change it with UP and DOWN, press ENTER to keep it, or MENU to get the old value back.':`<b>${esc((q.key||q.n).replace(/ +/g,' '))}</b>${esc(q.what)}${q.v&&!free(q)?` <em>${esc(q.if?.[0]||'Another setting decides this value.')}</em>`:''}`;msg='';
  parent.postMessage({sim:{h:document.documentElement.offsetHeight+4,state:{on,scr,row:c,tally:0}}},'*')}
 const step=(x,o,v,d)=>{if(x.end?.call?.(null,G(x)))msg='The manual gives only the lowest and highest value, so this copy has just those two.';return o[Math.max(0,Math.min(o.length-1,o.indexOf(v)+d))]};
 const move=d=>{const L=list();let n=c+d;while(L[n]?.head)n+=d;if(L[n])c=n};
 const ask=(d,yes)=>dlg={...d,c:0,yes};
 function commit(x,v){if(x.ask&&v!=get(x)){const a=x.ask(v);ask(a,()=>{store(x,v);show(a.ok,()=>go('main'))});dlg.nof=()=>show(a.no,()=>go('main'))}else store(x,v)}
 function reset(){for(const k of[...V.keys()])if(k.startsWith(mode+'|')||(k.startsWith('c|')&&!/\|(Format|Component)$/.test(k)))V.delete(k)}
 function enter(){const x=list()[c];if(!x)return;
  if(x.mode){mode=x.mode;on=0;msg=`The camera now works in ${mode} mode. Open the menu to see its settings.`;go('main');return}
  if(x.end===1){on=0;return}if(x.ret){const i=main().findIndex(y=>{let a=scr;while(M.S[a].prev)a=M.S[a].prev;return y.to==a});go('main',Math.max(0,i));return}
  if(x.to){go(x.to);return}
  if(x.init){ask({t:'Initialize Data',x:[`(${mode} Mode)`,'','Do you want to',`initialize ${mode}`,'Mode settings?']},()=>{reset();show([mode+' Mode',HE?'initialized':'Initialized'],()=>go('main'))});dlg.nof=()=>show([mode+' Mode',HE?'unchanged':'Unchanged'],()=>go('main'));return}
  if(!free(x)){msg=x.if?.[0]||'Another setting decides this value.';return}
  if(ed==null)ed=get(x);else{const v=ed;ed=null;commit(x,v)}}
 function act(a){if(flash)return;const x=on&&list()[c];
  if(!on){if(a=='menu')msg=`Hold MENU for ${HE?3:5} seconds to open the menu.`;else msg='With the menu closed, hold this button. Use the buttons below.';return draw()}
  if(HE){if(dlg){if(a=='ok'){const d=dlg;dlg=null;d.c?d.nof():d.yes()}else if(a!='menu')dlg.c=a=='dn'?1:0}
   else if(ed!=null){if(a=='ok')enter();else if(a=='menu')ed=null;else ed=step(x,opts(x),ed,a=='up'?1:-1)}
   else if(a=='ok')enter();else if(a=='up')move(-1);else if(a=='dn')move(1)}
  else if(dlg){if(a=='yes'||a=='no'){const d=dlg;dlg=null;a=='yes'?d.yes():d.nof()}}
  else if(a=='menu')move(-1);else if(a=='item')move(1);
  else if(x.v){if(!free(x))msg=x.if?.[0]||'Another setting decides this value.';else store(x,step(x,opts(x),get(x),a=='yes'?1:-1))}
  else if(a=='yes')enter();else move(1);
  draw()}
 function hold(a){if(flash)return;if(a=='menu'){if(on&&!HE){msg='To close the menu, choose (End) and press YES.'}else{on=!on;dlg=null;go('main')}}
  else if(a=='mode'){on=1;dlg=null;bar=0;go('mode',MD.indexOf(mode));msg='Hold MENU while you switch the camera on. The camera then asks for the use mode.'}
  else if(on)msg='Close the menu first. With the menu open, this button moves or changes something.';
  else if(a=='bar')bar=!bar;
  else{const w=HE?'AWB':'AWC',k=HE?'ABB':'ABC',s=get(find('White Bal'));if(a=='wb'&&!s.startsWith(w))msg=`White Bal is ${s}. Set it to ${w} A or ${w} B first.`;else{msg=a=='wb'?`The camera measures the white object in the middle of the picture and keeps the result in ${s}.`:`The camera closes a motor lens and sets the black balance. This takes ${HE?'up to 30':'about 10'} seconds.`;if(mode=='User')for(const n of a=='wb'?['R Gain','B Gain']:['R Pedestal','B Pedestal'])V.delete(key(find(n)));if(HE&&get(find('Status'))=='On'){const t=a=='wb'?'AWB':'ABB';flash=[t+' ACTIVE'];draw();return setTimeout(()=>{flash=null;show([t+' OK'])},1200)}}}
  draw()}
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.a)return act(d.a);if(d.h)return hold(d.h);if(flash)return;if(d.p)go(d.p);else if(d.v){if(+d.v!=ver){ver=+d.v;load();on=0;ed=dlg=null;go('main');msg='The menu now has the names and values of this version. All settings are back at the factory values.'}}else if(d.d){dlg.c=+d.d;return act('ok')}else if(d.i){if(+d.i!=c){ed=null;c=+d.i;const x=list()[c];if(!x.v)enter()}else if(HE||!list()[c].v)enter();else msg='Change this value with YES (+) and NO (−).'}draw()});
 document.addEventListener('keydown',e=>{const k={ArrowUp:HE?'up':'menu',ArrowDown:HE?'dn':'item',ArrowRight:HE?null:'yes',ArrowLeft:HE?null:'no',Escape:HE?'menu':null}[e.key];if(k&&on){e.preventDefault();act(k)}});
 let rep;const stop=()=>{clearTimeout(rep);clearInterval(rep)};document.addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a;stop();const x=on&&list()[c];if(a&&(HE?ed!=null&&/up|dn/.test(a):x?.v&&/yes|no/.test(a)))rep=setTimeout(()=>{rep=setInterval(()=>act(a),50)},450)});for(const t of['pointerup','pointercancel','blur'])addEventListener(t,stop);
 addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(!g?.go)return;clearTimeout(show.t);flash=dlg=null;const j=g.go.indexOf('|'),s=g.go.slice(0,j),n=g.go.slice(j+1);on=1;bar=0;if(s=='main'){go('main');c=main().findIndex(x=>x.init);return draw()}if(!M.S[s])return;if(s=='mode'){go('mode',Math.max(0,MD.indexOf(n)));return draw()}if(s[0]=='u')mode='User';if(s[0]=='s'&&mode=='User')mode='Halogen';go(s);c=Math.max(0,list().findIndex(x=>(x.key||x.n)==n));draw()});
 window.__conv={get M(){return M},get:n=>get(find(n)),state:()=>({on,scr,c,ed,mode,dlg:!!dlg,flash,ver}),go:(m,s,i)=>{clearTimeout(show.t);flash=dlg=null;mode=m;on=1;go(s,i);draw()},act,hold,list,free,opts,getx:get};
 addEventListener('resize',draw);document.fonts?.ready.then(draw);on=1;draw();
};
