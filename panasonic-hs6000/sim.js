/* The practice menu panel AV-HS60C3: buttons, touch screen and rotary encoders of the AV-HS6000 (manual pages 30, 35 to 38, 55, 64). */
(()=>{const $=q=>document.querySelector(q),O=HS_O,T=HS_T,I=HS_I,L=HS_L,M=HS_M,esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);
const MB=[['ME1','IN OUT'],['ME2','MV'],['','PLUG IN'],['','MEM'],['DSK MISC','PRJ'],['SYS','CONF']];
const of={};M.forEach(([n],m)=>n.forEach(x=>of[x]=m));
const s={top:'ME1',f:0,t:0,ln:-1,v:{},mode:0,scope:'WFM',ds:0,caps:0},back=[],fwd=[],recent=[];let dg=null,msg='',scr=0;
const fns=()=>M[of[s.top]][1],tabs=()=>fns()[s.f][2],tab=()=>tabs()[s.t],title=()=>`${s.top} / ${fns()[s.f][0]} / ${tab()[0]}`,path=(x,l)=>`${s.top}/${fns()[s.f][0]}/${tab()[0]}/${L[tab()[2][l]][0]}/${x[0]}`;
/* what the 3D model shows on its screen */
const pageNow=()=>({title:title(),fns:fns().map(f=>f[0]),f:s.f,tabs:tabs().map(t=>t[0]),t:s.t,ln:s.ln,rows:tab()[2].slice(0,7).map((n,l)=>[L[n][0],L[n][1].map((i,k)=>i?[I[i][0],/[xzw]/.test(I[i][1])||I[i][1]=='p'?'':show(I[i],raw(l,k))]:0)])});
const key=(l,k)=>`${s.top}|${s.f}|${s.t}|${l}|${k}`,it=(l,k)=>{const i=L[tab()[2][l]]?.[1][k];return i?I[i]:null};
const raw=(l,k)=>{const q=key(l,k);return q in s.v?s.v[q]:it(l,k)[3]},set=(l,k,v)=>{s.v[key(l,k)]=v};
/* settings elsewhere that this screen depends on */
const find=(top,fn,tb,line,name)=>{const m=of[top],f=M[m][1].findIndex(x=>x[0]==fn),t=M[m][1][f][2].findIndex(x=>x[0]==tb),l=M[m][1][f][2][t][2].findIndex(x=>L[x][0]==line),k=L[M[m][1][f][2][t][2][l]][1].findIndex(i=>i&&I[i][0]==name),q=`${top}|${f}|${t}|${l}|${k}`;return q in s.v?s.v[q]:I[L[M[m][1][f][2][t][2][l]][1][k]][3]};
const fps=()=>({'1080/59.94i':30,'1080/29.97PsF':30,'1080/59.94p':60,'1080/50i':25,'1080/25PsF':25,'1080/50p':50,'1080/23.98PsF':24,'1080/24PsF':24,'720/59.94p':60,'720/50p':50,'480/59.94i':30,'576/50i':25,'2160/59.94p':60,'2160/50p':50})[find('SYS','SYSTEM','Video','Video Format','Video Format')]||25,sec=()=>find('CONF','OPERATE','Transition','Time Unit','Time Unit')!='Frame';
const nf=(v,d)=>(+v).toFixed(d).replace('-','−'),p2=n=>String(n).padStart(2,'0');
const show=(x,v)=>v===''||v==null?'':x[1]=='n'?nf(v,x[2][2])+x[2][3]:x[1]=='f'?(sec()?p2(Math.floor(v/fps()))+'s'+p2(v%fps())+'f':String(v)):x[1]=='s'?v.toUpperCase():String(v);
const locked=()=>{const f=fns()[s.f][0];return (s.top=='SYS'||s.top=='CONF')&&f!='MENU LOCK'&&find(s.top,'MENU LOCK','Menu Lock','Menu Lock',f)=='On'};
const LOCK='This menu is locked. You can look, but not change. Set it to Off in the MENU LOCK menu.';
const rng=x=>x[1]=='n'?` Range ${show(x,x[2][0])} to ${show(x,x[2][1])}.`:x[1]=='f'?` Range ${x[2][0]} to ${x[2][1]} frames.`:'';
const info=(l,k)=>{const x=it(l,k),d=x[3]!==''&&x[1]!='d'&&x[1]!='r'?` Factory setting: ${show(x,x[3])}.`:'';return `<b>${esc(L[tab()[2][l]][0])}, ${esc(x[0])}</b>${esc(T[x[4]])} Page ${x[5]}.${esc(d)}`};
const snap=()=>[s.top,s.f,s.t].join('|'),visit=(top,f,t)=>{const a=snap();s.top=top;s.f=f;s.t=t;s.ln=-1;scr=0;dg=null;if(a!=snap()){back.push(a);if(back.length>10)back.shift();fwd.length=0}head()};
const head=()=>{const t=tab();msg=`<b>${esc(title())}</b>`+(t[2].length?'Tap a line name to select the line. Tap a setting to change it.':'Read the explanation on the screen.')};
const clear=(test)=>{for(const q in s.v)if(test(q.split('|')))delete s.v[q]};
function reset(f,t){clear(q=>q[0]==s.top&&q[1]==f&&(t==null||q[2]==t));s.ds=0;msg=`<b>Default Setting</b>${esc(t==null?fns()[f][0]:fns()[f][2][t][0])} is back at the factory settings. Page 36.`}
/* one of a group; the priority and ME lines swap (pages 75, 79, 137) */
function radio(l,k){L[tab()[2][l]][1].forEach((i,j)=>{if(i&&I[i][1]=='r')set(l,j,j==k?'On':'Off')})}
function pick(l,k,v){const x=it(l,k),n=L[tab()[2][l]][0],row=L[tab()[2][l]][1].map((i,j)=>i?j:-1).filter(j=>j>=0),was=raw(l,k);
 if(/Priority$/.test(n)){const a=O[x[2]],p=a.indexOf(v),q=a.indexOf(was);row.forEach(j=>{const r=a.indexOf(raw(l,j));if(j!=k){if(q>p&&r>=p&&r<q)set(l,j,a[r+1]);if(q<p&&r<=p&&r>q)set(l,j,a[r-1])}})}
 else if(tab()[0]=='MECHG'){row.forEach(j=>{if(j!=k&&raw(l,j)==v)set(l,j,was)})}
 set(l,k,v);msg=info(l,k)+` Now ${esc(v)}.`}
const num=(l,k)=>{const x=it(l,k);return x&&(x[1]=='n'||x[1]=='f')};
const clamp=(x,v)=>{const [a,b,d]=x[2];v=Math.max(a,Math.min(b,v));return x[1]=='n'?+v.toFixed(d):Math.round(v)};
function tap(l,k){const x=it(l,k);s.ln=l;msg=info(l,k);const y=x[1];if(y=='d'){return}if(locked()){msg+=' '+LOCK;return}
 if(y=='s'){set(l,k,raw(l,k)=='On'?'Off':'On');msg+=` Now ${raw(l,k)}.`;}
 else if(y=='r'){radio(l,k);msg+=' Now chosen.'}
 else if(y=='l')dg={y,l,k};
 else if(y=='n'||y=='f'){dg={y:'k',l,k,e:show(x,raw(l,k)).replace(/[%HF]$/,''),fresh:1,was:raw(l,k)};msg+=rng(x)+(y=='f'&&sec()?' Type seconds, a colon and frames, then Enter.':' Type a value and press Enter.')}
 else if(y=='t'){dg={y:'t',l,k,e:raw(l,k),was:raw(l,k)}}
 else if(y=='i'){dg={y:'k',l,k,ip:1,e:raw(l,k),fresh:1,was:raw(l,k)};msg+=' The manual shows no keypad for an address, so this copy uses the number keypad.'}
 else if(y=='p'){const c=L[tab()[2][l]][1].slice(0,3).map((_,j)=>+raw(l,j)||0);dg={y,l,k,c,was:c.slice()};msg='<b>Color Palette</b>Tap the long bar for the hue, the square for saturation (across) and brightness (up). Page 38. The manual prints this screen in grey and does not say which colour belongs to which number, so this copy shows only the numbers.'}
 else if(y=='w')dg={y,l,k,g:+raw(l,k)>90?3:+raw(l,k)>60?2:+raw(l,k)>30?1:0};
 else if(y=='z')dg={y,l,k};
 else act1(l,k,x)}
function act1(l,k,x){const n=x[0],line=L[tab()[2][l]][0];
 if(n=='Initialize'){const a=raw(l,0),g=a=='All'?/./:a=='Process'?/^Process/:a=='Tone'?/^Tone/:/^Matrix/;clear(q=>q[0]==s.top&&q[1]==s.f&&q[2]==s.t&&g.test(L[tab()[2][q[3]]][0]));msg+=` ${a} is back at the factory settings here.`}
 else if(line=='Initial')dg={y:'c',l,k};
 else if(n=='Reset'||n=='Execute')msg+=' Nothing to see here: this copy has no picture.';
 else msg+=' This copy only explains it: it has no picture and no memory.'}
/* keypad */
function enter(){const d=dg,x=it(d.l,d.k);let t=d.e.replace(/−/g,'-').trim();
 if(d.ip){const a=t.split('.');if(t===''||a.length==4&&a.every(n=>/^\d{1,3}$/.test(n)&&+n<256)){set(d.l,d.k,t);d.fresh=1;return 1}msg='<b>Not an address</b>Type four numbers from 0 to 255 with points between them.';return 0}
 if(t===''){return 0}let v;
 if(x[1]=='f'){let m;if(m=/^(\d*)\D(\d+)f?$/.exec(t))v=(+m[1]||0)*fps()+ +m[2];else if(!sec()&&/^\d+$/.test(t))v=+t;else{msg='<b>Time</b>Type seconds, a colon and frames, for example 1:00. The manual does not say how a number without a colon is read.';return 0}}
 else{v=d.trim!=null?d.trim+(parseFloat(d.e.slice(d.tl).replace(/−/g,'-'))||0):parseFloat(t)}
 if(!isFinite(v)){msg='<b>Not a number</b>Type a number and press Enter.';return 0}
 v=clamp(x,v);set(d.l,d.k,v);d.e=show(x,v).replace(/[%HF]$/,'');d.trim=null;d.fresh=1;msg=info(d.l,d.k)+` Now ${show(x,v)}.`;return 1}
function kp(a){const d=dg,x=it(d.l,d.k),r=d.ip?null:x[2],put=v=>{d.e=show(x,v).replace(/[%HF]$/,'');d.trim=null;d.fresh=1};
 if(a=='close'){dg=null;return}if(a=='ok'){if(enter()||d.e===''){const nx=d.next;dg=null;if(nx!=null)tap(d.l,nx)}return}
 if(a=='enter')return void enter();if(a=='clear'){d.e='';d.fresh=0;d.trim=null;return}if(a=='bs'){d.e=d.e.slice(0,-1);d.fresh=0;return}
 if(a=='max')return put(r[1]);if(a=='min')return put(r[0]);if(a=='def'){if(d.ip){d.e=x[3];return}if(x[3]===''){msg='<b>Default</b>The manual does not state the factory value of this setting.';return}return put(x[3])}
 if(a=='trim'){d.trim=+raw(d.l,d.k)||0;d.e=show(x,d.trim).replace(/[%HF]$/,'')+' ';d.tl=d.e.length;d.fresh=0;msg='<b>Trim</b>Type how much to add, or minus and how much to take off, then press Enter. Page 37.';return}
 if(a=='next'){const c=L[tab()[2][d.l]][1];let j=d.k;do j=(j+1)%c.length;while(!num(d.l,j));d.next=j;enter();msg=`<b>Next Field</b>Now press OK to go on to ${esc(it(d.l,j)[0])}.`;return}
 if(d.fresh){d.e='';d.fresh=0}if(d.e.length<18)d.e+=a}
const KB=['1234567890-=','qwertyuiop[]',"asdfghjkl;'",'zxcvbnm,./'];
function kb(a){const d=dg;if(a=='ok'){set(d.l,d.k,d.e);msg=info(d.l,d.k);if(/^SOURCE NAME/.test(fns()[s.f][0])&&raw(d.l,0)!='User')msg+=' Set Type to User to show this name.';dg=null}else if(a=='cancel')dg=null;else if(a=='undo')d.e=d.was;else if(a=='def')d.e=it(d.l,d.k)[3];else if(a=='clear')d.e='';else if(a=='bs')d.e=d.e.slice(0,-1);else if(a=='shift')s.caps^=1;else if(a=='space')d.e+=' ';else d.e+=s.caps?a.toUpperCase():a}
const WG={b:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0,17,0,0,0,0,0,0,24],[31,45,0,47,48,49,50,51,52,53,54],[61,76],[91,102,0,0,113,114]],k:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0,17],[31,46],[61,68],[91,98]]};
const wl=(b,g)=>{if(b=='k'&&g&&/^KEY[34]$/.test(fns()[s.f][0]))return [];const a=WG[b][g];if(!g)return a;const r=[];for(let i=a[0];i<=a[1];i++)r.push(i);return r.concat(a.slice(2))};
const R=(x,y,w,h)=>`<path d="M${x} ${y}h${w}v${h}h-${w}z"/>`,WI={1:R(0,0,12,12),2:R(12,0,12,12),3:R(12,12,12,12),4:R(0,12,12,12),5:R(0,0,12,24),6:R(0,0,24,12),7:R(12,0,12,24),8:R(0,12,24,12),9:R(6,0,12,24),10:R(0,6,24,12),11:R(6,6,12,12),12:'<circle cx="12" cy="12" r="9"/>',13:'<path d="M12 21C-3 11 4 1 12 7c8-6 15 4 0 14z"/>',14:'<path d="M12 2l3 7h7l-6 5 2 8-6-5-6 5 2-8-6-5h7z"/>',15:[0,72,144,216,288].map(a=>`<ellipse cx="12" cy="6" rx="4" ry="5" transform="rotate(${a} 12 12)"/>`).join(''),17:R(9,0,6,24)+R(0,9,24,6)};
const B=(n,a,o='')=>`<button data-a="${esc(a)}"${o}>${n}</button>`,P=c=>` aria-pressed="${!!c}"`;
function dlg(){const d=dg;if(!d)return '';const x=it(d.l,d.k),h=`<h2>${esc(path(x,d.l))}</h2>`,o=(a,b)=>`<div class="dg" role="dialog" aria-label="${esc(x[0])}" style="grid-template-rows:auto minmax(0,1fr)">${a}${b}</div>`;
 if(d.y=='l')return o(h,`<div style="padding-top:10px;overflow:auto"><div class="pl">${O[x[2]].map((v,i)=>B(esc(v),'pick:'+i,P(v==raw(d.l,d.k)))).join('')}</div><p>${B('Close','x')}</p></div>`);
 if(d.y=='k'){const f=x[1]=='f',n='789'.split('').map(c=>B(c,'k:'+c)).join(''),r=!d.ip&&x[2],v=d.ip?0:+raw(d.l,d.k)||0;
  return `<div class="dg" role="dialog" aria-label="${esc(x[0])}"><div class="kp"><output style="grid-column:1/5">${esc(d.e)}</output>${B('BS','k:bs')}${r?`<input type="range" aria-label="Slider" style="grid-column:1/6" min="${r[0]}" max="${r[1]}" step="${f?1:10**-r[2]}" value="${v}">`:''}
  ${B('Clear','k:clear')}${n}${f||d.ip?'<span></span>':B('−','k:−')}${d.ip?'<span></span>':B('Max','k:max')}${'456'.split('').map(c=>B(c,'k:'+c)).join('')}${f||d.ip?'<span></span>':B('Trim','k:trim')}${B('Default','k:def')}${'123'.split('').map(c=>B(c,'k:'+c)).join('')}${B('Enter','k:enter',' style="grid-row:span 2"')}${d.ip?'<span></span>':B('Min','k:min')}${B('0','k:0',' style="grid-column:span 2"')}${f?B(':','k::'):B('.','k:.')}
  ${f||d.ip?'':B('Next Field','k:next',' style="grid-column:1/3"')}${B('OK','k:ok',' style="grid-column:4"')}${B('Close','k:close',' style="grid-column:5"')}</div></div>`}
 if(d.y=='t')return `<div class="dg" role="dialog" aria-label="Keyboard"><div class="kb">${h}<div>${B('Default','t:def',' class="wd"')}${B('Undo','t:undo',' class="wd"')}<output style="flex:1">${esc(d.e)}</output>${B('Clear','t:clear',' class="wd"')}</div>${KB.map((r,i)=>`<div>${[...r].map(c=>B(esc(s.caps?c.toUpperCase():c),'t:'+c)).join('')}${i?'':B('BS','t:bs')}</div>`).join('')}<div>${B('Shift','t:shift',' class="wd"'+P(s.caps))}${B('Space','t:space',' style="flex:0 1 180px"')}${B('Shift','t:shift',' class="wd"'+P(s.caps))}</div><div style="justify-content:end">${B('OK','t:ok',' class="wd"')}${B('Cancel','t:cancel',' class="wd"')}</div></div></div>`;
 if(d.y=='w'){const b=x[2],c=+raw(d.l,d.k);return `<div class="dg" role="dialog" aria-label="Wipe pattern" style="gap:8px">${h}<div class="wp"><div>${(b=='k'&&/^KEY[34]$/.test(fns()[s.f][0])?['WIPE']:['WIPE','SQ','SL','3D']).map((n,i)=>B(n,'wg:'+i,P(i==d.g))).join('')}</div><div class="g">${wl(b,d.g).map(n=>n?B(`${n}${WI[n]?`<svg viewBox="0 0 24 24" aria-hidden="true">${WI[n]}</svg>`:n==24?'<small>Free WIPE</small>':''}`,'wn:'+n,P(n==c)):'<span></span>').join('')}</div></div><p style="text-align:right;margin:0">${B('Close','x')}</p></div>`}
 if(d.y=='p'){const c=d.c;return `<div class="dg" role="dialog" aria-label="Colour" style="gap:8px;grid-template-rows:auto minmax(0,1fr) auto"><h2>${esc(path(x,d.l).replace(/\/[^/]*$/,''))}</h2><div style="display:grid;grid-template-columns:96px 60px minmax(0,1fr) 110px;gap:16px;background:#7b8084;padding:12px;min-height:0"><div><b>Default</b><p style="margin:4px 0">Eight ready-made colours. Which ones, the manual does not say.</p></div>
  <div><b>Hue</b><div data-pad="h" style="position:relative;height:210px;background:#3a3e42;border:1px solid #111;cursor:crosshair"><i style="position:absolute;left:0;right:0;height:3px;background:#fff;top:${100-c[0]/3.599}%"></i></div></div><div><b>Sat and Lum</b><div data-pad="s" style="position:relative;height:210px;background:linear-gradient(#e8e8e8,#0c0c0c);border:1px solid #111;cursor:crosshair"><i style="position:absolute;width:12px;height:12px;border:2px solid #fff;outline:1px solid #000;border-radius:50%;margin:-6px;left:${c[1]}%;top:${100-c[2]/1.08}%"></i></div></div>
  <div><b>Recent</b><div style="display:grid;gap:4px;margin-top:4px">${recent.map((q,i)=>B(q.map(z=>z.toFixed(0)).join(' '),'rc:'+i)).join('')||'Empty until you set a colour.'}</div></div></div>
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="background:#0a0b0c;padding:6px 12px">New: Hue ${c[0].toFixed(1)}, Sat ${c[1].toFixed(1)}, Lum ${c[2].toFixed(1)}</span><span style="background:#0a0b0c;padding:6px 12px;margin-right:auto">Current: ${d.was.map(z=>z.toFixed(1)).join(', ')}</span>${B('OK','pok')}${B('Cancel','x')}</div></div>`}
 if(d.y=='c')return o(h,`<div class="tx" style="background:#17191b">${esc(T[x[4]])} The manual says: choose OK in the confirmation screen. It has no picture of that screen.<p>${B('OK','init')} ${B('Close','x')}</p></div>`);
 return o(h,`<div class="tx" style="background:#17191b">${esc(T[x[4]])}<p>The manual describes this screen in words, on page ${x[5]}, but has no picture of it. So it is not drawn here.</p>${B('Close','x')}</div>`)}
const cellH=(l,k)=>{const x=it(l,k);if(!x)return '<span></span>';const v=raw(l,k),y=x[1],t=show(x,v);let b;
 if(y=='n'||y=='f'){const w=v===''?0:(v-x[2][0])/(x[2][1]-x[2][0])*100;b=`<span>${esc(t)||'&nbsp;'}</span><span class="br"><i style="width:${w}%"></i></span>`}
 else if(y=='l')b=`<span class="v li">${esc(t)}</span>`;else if(y=='s')b=`<span class="ck${v=='On'?' y':''}">${t}</span>`;else if(y=='r')b=`<span class="rd${v=='On'?' y':''}"></span>`;
 else if(y=='w'||y=='t'||y=='i')b=`<span class="v li" style="padding-right:3px">${esc(t)}</span>`;else if(y=='d')b=`<span class="v">${esc(t)}</span>`;else b='';
 return B(`<span>${esc(x[0])}</span>${b}`,`c:${l}:${k}`)};
function draw(){const t=tab(),keep=$('#fn')?.scrollTop||0,kt=$('#tb')?.scrollLeft||0,ae=document.activeElement?.dataset?.a;
 $('#mb').innerHTML=MB.map(r=>r.map(n=>n?B(n.replace(' ','<br>'),'m:'+n,P(n==s.top)):B('','none',' aria-label="Button without print"')).join('')).join('')+B('MENU<br>MODE','mode',' class="q"')+B('WFM<br>VECT','scope',' class="q"');
 $('#l').className=s.mode?'split':'';
 $('#l').innerHTML=(s.mode?`<div id="pv"><div>Picture of the DISP bus</div><div>${s.scope=='WFM'?'WFM, waveform':'VECTOR, vectorscope'} of the DISP bus</div></div>`:'')+`<div id="hd">${B('ALARM','alarm',' class="i"')}${B('MACRO','macro',' class="i"')}<h1>${esc(title())}</h1>${B('←','back',(back.length?'':' disabled')+' aria-label="Previous screen"')}${B('→','fwd',(fwd.length?'':' disabled')+' aria-label="Next screen"')}${B('Default Setting','ds',' class="d"'+P(s.ds))}</div><div id="fn">${fns().map((f,i)=>B(esc(f[0]),'f:'+i,i==s.f?' aria-current="true"':'')).join('')}</div><div id="pg"><div id="tb" role="tablist">${tabs().map((q,i)=>`<button role="tab" data-a="t:${i}" aria-selected="${i==s.t}">${esc(q[0])}</button>`).join('')}</div><div id="ls">${t[2].map((q,l)=>`<div class="ln${l==s.ln?' on':''}">${B(esc(L[q][0]),'n:'+l,' class="lb"')}${[0,1,2,3,4].map(k=>cellH(l,k)).join('')}</div>`).join('')||`<div class="tx">${esc(T[t[3]])}<p>Page ${t[1]}. The manual has no picture of this screen, so it is not drawn here.</p></div>`}</div></div>${dlg()}`;
 $('#ls').scrollTop=scr;$('#fn').scrollTop=keep;$('#tb').scrollLeft=kt;{const e=$('#fn [aria-current]'),f=$('#fn');if(e){const y=e.offsetTop-f.offsetTop;if(y<f.scrollTop)f.scrollTop=y;else if(y+e.offsetHeight>f.scrollTop+f.clientHeight)f.scrollTop=y+e.offsetHeight-f.clientHeight}}
 const st=$('#tb [aria-selected=true]'),tb=$('#tb');if(st.offsetLeft<tb.scrollLeft)tb.scrollLeft=st.offsetLeft-8;else if(st.offsetLeft+st.offsetWidth>tb.scrollLeft+tb.clientWidth)tb.scrollLeft=st.offsetLeft+st.offsetWidth-tb.clientWidth+8;
 $('#s').innerHTML=msg;if(ae)[...document.querySelectorAll('[data-a]')].find(b=>b.dataset.a==ae)?.focus({preventScroll:true});
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:{top:s.top,pg:pageNow()}}},'*')}catch(e){}}
function knob(k,d){if(dg){return}if(s.ln<0||!num(s.ln,k)){msg=s.ln<0?'<b>Rotary encoders</b>Select a line first: tap its name.':`<b>Encoder ${k+1}</b>No number above this encoder in the selected line.`;return}
 const x=it(s.ln,k);if(locked()){msg=info(s.ln,k)+' '+LOCK;return}
 if(d==0){if(x[3]===''){msg=info(s.ln,k)+' The manual does not state its factory value.';return}set(s.ln,k,x[3])}else set(s.ln,k,clamp(x,(raw(s.ln,k)===''?x[2][0]:+raw(s.ln,k))+d*(x[1]=='n'?10**-x[2][2]:1)));msg=info(s.ln,k)+` Now ${show(x,raw(s.ln,k))}.`}
function act(a){scr=$('#ls')?.scrollTop||0;const [c,...r]=a.split(':'),q=r.join(':');
 if(c=='m'){const f=0;visit(q,f,0)}
 else if(c=='none')msg='<b>Button without print</b>The manual shows this button without a name and does not say what it does. Page 30.';
 else if(c=='mode'){s.mode^=1;msg='<b>MENU MODE</b>'+(s.mode?'Split display: the DISP picture, its waveform or vectorscope, and the menu below. This copy has no picture to show. Page 30.':'The menu fills the screen again. Page 30.')}
 else if(c=='scope'){if(s.mode)s.scope=s.scope=='WFM'?'VECT':'WFM';msg='<b>WFM VECT</b>'+(s.mode?`Now the ${s.scope=='WFM'?'waveform monitor':'vectorscope'}. Page 31.`:'Works only with the split display. Press MENU MODE first. Page 31.')}
 else if(c=='alarm'){go2('SYS','MAINTENANCE','Alarm');msg='<b>ALARM</b>Lights red when there is an alarm. It opens the Alarm page. Page 35.'}
 else if(c=='macro'){go2('MEM','MACRO','Macro');msg='<b>MACRO</b>Red while recording, green while playing, orange while waiting. It opens the Macro page. Page 35.'}
 else if(c=='back'||c=='fwd'){const A=c=='back'?back:fwd,Z=c=='back'?fwd:back;if(A.length){Z.push(snap());const [t,f,b]=A.pop().split('|');s.top=t;s.f=+f;s.t=+b;s.ln=-1;scr=0;dg=null;head()}}
 else if(c=='ds'){s.ds^=1;msg='<b>Default Setting</b>'+(s.ds?'Now tap a tab or a name in the list on the left: everything in it goes back to the factory settings. Page 36.':'Off again.')}
 else if(c=='f'){if(s.ds){if(!lockF(+q))reset(+q)}else visit(s.top,+q,0)}
 else if(c=='t'&&r.length==1&&/^\d+$/.test(q)&&!dg){if(s.ds){if(locked())msg='<b>Locked</b>'+LOCK;else reset(s.f,+q)}else visit(s.top,s.f,+q)}
 else if(c=='n'){s.ln=+q;msg=`<b>${esc(L[tab()[2][q]][0])}</b>This line is selected. The encoders below the screen now change its numbers. The first three also follow the positioner (X, Y, Z) on the control panel. Page 37.`}
 else if(c=='c')tap(+r[0],+r[1]);
 else if(c=='x')dg=null;
 else if(c=='pick'){const {l,k}=dg;dg=null;pick(l,k,O[it(l,k)[2]][+q])}
 else if(c=='k'&&dg)kp(q);else if(c=='t'&&dg)kb(q);
 else if(c=='wg')dg.g=+q;else if(c=='wn'){set(dg.l,dg.k,+q);msg=info(dg.l,dg.k)+` Now pattern ${q}.`}
 else if(c=='rc')dg.c=recent[+q].slice();else if(c=='pok'){dg.c.forEach((v,j)=>set(dg.l,j,clamp(it(dg.l,j),v)));recent.unshift(dg.c.slice());recent.splice(8);dg=null;msg='<b>Color Palette</b>Hue, Sat and Lum of this line now have the new colour.'}
 else if(c=='init'){s.v={};dg=null;msg='<b>Initial</b>All settings in this copy are back at the factory settings.'}
 else if(c=='e')knob(+r[0],+r[1]);
 draw()}
const lockF=f=>{const o=s.f;s.f=f;const k=locked();s.f=o;if(k)msg='<b>Locked</b>'+LOCK;return k};
const go2=(top,fn,tb)=>{const F=M[of[top]][1],f=F.findIndex(x=>x[0]==fn);visit(top,f,F[f][2].findIndex(x=>x[0]==tb))};
/* go to a setting: menu.function.tab.line.item */
function go(a){const [m,f,t,l,k]=String(a).split('.').map(Number);visit(M[m][0].includes(s.top)?s.top:M[m][0][0],f,t||0);if(l>=0){s.ln=l;msg=info(l,k||0)}draw();if(l>=0){const e=$('#ls').children[l];$('#ls').scrollTop=Math.max(0,e.offsetTop-$('#ls').offsetTop-60);scr=$('#ls').scrollTop}}
$('#kn').innerHTML=[0,1,2,3,4].map(k=>`<div>${B('↺',`e:${k}:-1`,` aria-label="Turn encoder ${k+1} left"`)}${B('↻',`e:${k}:1`,` aria-label="Turn encoder ${k+1} right"`)}${B('Double-click',`e:${k}:0`,` class="w" aria-label="Double-click encoder ${k+1}"`)}</div>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){act(b.dataset.a);return}const p=e.target.closest('[data-pad]');if(p&&dg){const q=p.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-q.left)/q.width)),y=1-Math.max(0,Math.min(1,(e.clientY-q.top)/q.height));if(p.dataset.pad=='h')dg.c[0]=+(y*359.9).toFixed(1);else{dg.c[1]=+(x*100).toFixed(1);dg.c[2]=+(y*108).toFixed(1)}draw()}});
document.addEventListener('change',e=>{if(e.target.type=='range'&&dg){const x=it(dg.l,dg.k),v=clamp(x,+e.target.value);set(dg.l,dg.k,v);dg.e=show(x,v).replace(/[%HF]$/,'');dg.fresh=1;draw()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&dg){dg=null;draw()}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
head();draw();window.HS_SIM={act,go,s,get dg(){return dg},raw,find}})();
