/* The practice touch screen: what each touch, button and dial does. */
(()=>{const $=q=>document.querySelector(q),L=RP_LCD,s=L.S0(),c=$('canvas').getContext('2d'),esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);
let msg='',held=0,pend=null,en=true;
const GB=['PAINT','FUNCTION','MAINTENANCE','PMEM/TMEM','SYSTEM'];
$('#b').innerHTML=[['',''],['PAINT','g0'],['',''],['FUNCTION','g1'],['',''],['MAINTENANCE','g2'],['ENABLE','en'],['PMEM/TMEM','g3'],['▲','up','Cursor up'],['SYSTEM','g4'],['▼','down','Cursor down'],['PICTURE','pic']].map(([n,a,l])=>n?`<button data-a="${a}"${l?` aria-label="${l}"`:''}>${n}</button>`:'<i></i>').join('');
$('#f').innerHTML=[1,2,3,4].map(n=>`<div><b>F${n}</b><button data-a="f${n}-" aria-label="Turn F${n} left">↺</button><button data-a="f${n}+" aria-label="Turn F${n} right">↻</button><button class="ok" data-a="p${n}">Press</button></div>`).join('');
const M=()=>L.menu(s),X=()=>M()[3]||{},rows=()=>M()[2],cellAt=(r,col)=>{let k=0,j=0;for(const e of rows()[r]||[]){const w=e?.[4]?.w||1;if(col>=j&&col<j+w)return e?k:-1;j+=w;k++}return -1};
const drop=()=>{if(pend){delete s.v[pend.k];if(pend.old!=null)s.v[pend.k]=pend.old;pend=null}};
function openMenu(g,m){drop();s.scr='menu';s.g=g;s.m=m;s.mp=Math.floor(m/10);s.pg=0;s.row=0;s.type='';held=0;const x=X();msg=`<b>${esc(M()[0])}</b>`+esc(x.what||(x.pad?`Type the preset number and touch EXEC. The preset is then ${x.pad}.`:'Touch a row number, then turn F1 to F4 for the four columns.')+(x.warn?' '+x.warn:''))}
const isP=n=>s.scr=='menu'&&s.g=='PMEM/TMEM'&&s.m==n;
function info(e){const m=e[4]||{};return `<b>${esc(e[0])}</b>${esc(e[2]||(m.blk!=null?'Part '+(m.blk+1)+' of the address.':'The same choice as the first one of this row type.'))}${m.warn?' '+esc(m.warn):''}`}
function first(e,r){if(e[2])return e;const all=rows().flat().filter(Boolean),same=all.filter(z=>z[2]&&z[0].replace(/\d+/g,'')==e[0].replace(/\d+/g,''));const f=e[4]?.blk!=null?rows()[r][0]:same[0]||e;return [e[0],e[1],f[2],e[3],{...e[4]}]}
function turn(col,d){if(s.scr=='status'){const f=s.v['MAINTENANCE|1|0|'+col]??['GAIN','SHTER SPD','SCENE','COLOR TMP'][col];if(f=='SCENE'){const k='PAINT|0|0|0',o=RP_MENU.PAINT.m[0][2][0][0][3],i=o.indexOf(s.v[k]??'SCENE1');s.v[k]=o[Math.max(0,Math.min(3,i+d))];msg=`<b>F${col+1}: SCENE</b>Switches the scene.`}else msg=`<b>F${col+1}: ${esc(f)}</b>${esc(RP_DEP)}`;return}
 if(X().list){msg='<b>PMEM LIST</b>Hold F1 to store and F4 to delete. Turning does nothing described in the manual.';return}
 const r=s.row,k=cellAt(r,col);if(k<0){msg=`Nothing on F${col+1} in this row.`;return}
 const raw=rows()[r][k],e=first(raw,r),[n,v0,,o,m={}]=e,key=L.key(s,r,k),cur=L.val(s,r,k);msg=info(e);if(pend&&pend.k!=key)drop();
 if(m.fix||m.act||m.pre){if(m.act)msg+=' '+esc(m.act);return}
 if(m.when&&L.val(s,1,0)!=m.when){msg+=` Works only with SELECT on ${m.when}.`;return}
 if(n=='SELECT'&&L.val(s,0,0)=='FORMAT'){msg+=' Not used with FORMAT.';return}
 if(!o){msg+=' '+esc(s.g=='PMEM/TMEM'?'The manual does not list the choices.':RP_DEP);return}
 let nv;if(Array.isArray(o)){const i=o.indexOf(cur);nv=o[Math.max(0,Math.min(o.length-1,i<0?0:i+d))]}else{const [a,b]=o.r||[0,255];nv=String(Math.max(a,Math.min(b,+cur+d)))}
 if(m.go){if(!pend)pend={k:key,old:s.v[key],r,c:k,f:col};s.v[key]=nv;msg+=` Press F${col+1} to carry it out.`;if((s.v[key]??v0)==(pend.old??v0))pend=null}
 else{s.v[key]=nv;if(m.part)msg+=' These are only the values named in the manual. '+esc(RP_DEP);
  if(n=='MODE'&&M()[0]=='FILES'){const f=nv=='FORMAT';s.v[L.key(s,1,0)]=f?'---':'CAMERA ALL';s.v[L.key(s,2,0)]=f?'---':'–'}
  if(n=='SELECT')s.v[L.key(s,2,0)]=nv=='SCENE'?'SCENE1':'–';
  if(n=='CAM SEL'&&M()[0]=='CONNECT SETTING'){const i=+nv-1;s.v[L.key(s,0,1)]=s.v[L.key(s,1+(i>>2),i%4)]??(i?'NON':'Serial')}
  if(n=='CAM SEL'&&M()[0]=='MANUAL IP SET')s.v[L.key(s,1,3)]=String(9+ +nv);
  if(n=='CORRECT'){s.v[L.key(s,1,1)]='0';s.v[L.key(s,1,2)]='0'}}}
function press(col){if(X().list&&s.scr=='menu'){if(col==0||col==3){held=held==col+1?0:col+1;msg=held?`<b>F${held} is held down</b>Now touch a preset number to ${held==1?'store':'delete'} it.`:'F'+(col+1)+' is released.'}return}
 if(!pend||pend.f!=col){if(s.scr=='menu'){const k=cellAt(s.row,col);if(k>=0){const e=first(rows()[s.row][k],s.row);msg=info(e)+(e[4]?.act?' '+esc(e[4].act):e[4]?.go?` Turn F${col+1} first to choose.`:'')}}return}
 const {k,r,c:cc}=pend,e=rows()[r][cc],v=s.v[k],n=e[0],old=pend.old;pend=null;
 if(/^YES/.test(v)){s.v[k]='NO?';const A={UPLOAD:'The new network settings count from now on. In RP IP SET you also have to switch the unit off and on.','DATA SAVE':'The unit writes to the memory card and shows SAVING... until it is ready.','DATA LOAD':'A screen to choose the file appears. Turn F1 to the file and press F1. This copy has no card with files.','CARD FRMT':'The unit formats the memory card.','PM NM SV':'A screen to choose the file appears. Turn F1 to the file and press F1.','PM NM LD':'A screen to choose the file appears. Turn F1 to the file and press F1.',EXECUTE:'The unit carries out the choice. With LOAD a screen to choose the file appears first.',UPGRADE:'The unit updates its software from the memory card.','INIT ALL':'All settings go back to the factory state, network settings too.',INIT:'All settings except the network settings go back to the factory state.',START:'Recording of the tracing memory starts.'};
  if(n=='START'&&L.val(s,0,0)!='STORE'){msg='<b>START</b>Works only with MODE on STORE.';return}
  msg=`<b>${esc(n)}</b>${esc(A[n]||'Done.')} Nothing is really changed here.`;if(/^INIT/.test(n)){const keep=Object.entries(s.v).filter(([q])=>n=='INIT'&&/^SYSTEM\|(1|2|4|5)\|/.test(q));s.v=Object.fromEntries(keep)}return}
 if(/^CAM\d+$/.test(n)||n=='CNNCT MD'){const i=n=='CNNCT MD'?+L.val(s,0,0)-1:+n.slice(3)-1;if(v=='Serial'&&i>4){old==null?delete s.v[k]:s.v[k]=old;msg=`<b>CAM${i+1}</b>Serial can be used only for CAM1 to CAM5.`;return}s.v[L.key(s,1+(i>>2),i%4)]=v;if(+L.val(s,0,0)-1==i)s.v[L.key(s,0,1)]=v;msg=`<b>CAM${i+1}</b>Now on ${v}.`;return}
 if(n=='CAM POWER'||n=='EXEC'||n=='AUTO SET'){msg=`<b>${n}: ${v}</b>`+({RENEW:'The unit searches the network. NEW and TOTAL then show what it found. This copy finds no cameras.',KEEP:'The unit searches the network. NEW and TOTAL then show what it found. This copy finds no cameras.',SETTING:'Shows AUTO IP SETTING while it works, then COMPLETE, or SET UP ERR when it fails.',RETRY:'Searches again.'}[v]||'The cameras get this command.');return}
 msg=`<b>${esc(n)}: ${esc(v)}</b>Done.`}
function touch(h){const n=+h.slice(1);
 if(h.startsWith('rock')){const i=+h[4],o=[['ZOOM','FOCUS'],['ENABLE','DISABLE']][i];s.rocker[i]=o[1-o.indexOf(s.rocker[i])];s.v['MAINTENANCE|1|1|'+i]=s.rocker[i];msg=i?'<b>MODE</b>Switches the rocker on the lever on or off.':'<b>SELECT</b>Gives the rocker on the lever zoom or focus.';return}
 if(h.startsWith('user')){const i=+h.slice(4),k=`FUNCTION|0|${i>>2}|${i%4}`,v=s.v[k]??RP_MENU.FUNCTION.m[0][2][i>>2][i%4][1];msg=`<b>USER${i+1}: ${esc(v)}</b>Uses the function of this user button. Change it under FUNCTION, USER ASSIGN.`;return}
 if(h=='ml'||h=='mr'){const q=L.mpages(s),t=L.mp(s)+(h=='ml'?-1:1);if(t<0||t>=q){msg='There are no more menus on this side.';return}s.mp=t;msg=`Menu page ${t+1} of ${q}.`;return}
 if(h=='pu'||h=='pd'){const q=L.pages(s),t=L.pg(s)+(h=='pu'?-1:1);if(t<0||t>=q){msg='There are no more pages.';return}drop();s.pg=t;s.row=t*5;msg=`Page ${t+1} of ${q}.`;return}
 if(h[0]=='m'){openMenu(s.g,n);return}
 if(h[0]=='r'){drop();s.row=n;msg=`<b>Row ${n+1}</b>F1 to F4 now change: ${esc(rows()[n].map(e=>e?.[0]).filter(Boolean).join(', ')||'nothing in this row')}.`;return}
 if(h[0]=='n'){if(held==1){if(!s.reg.includes(n))s.reg.push(n);msg=`<b>Preset ${n} stored</b>The camera position is now under this number.`}else if(held==4){s.reg=s.reg.filter(x=>x!=n);if(s.sel==n)s.sel=0;msg=`<b>Preset ${n} deleted</b>`}else{s.sel=n;msg=`<b>Preset ${n}</b>The camera goes to this preset.`}held=0;return}
 if(h[0]=='t'){const t=s.tm||=[],md=L.val(s,0,0);s.v[L.key(s,0,2)]=String(n);msg=`<b>Tracing memory ${n}</b>`+{STORE:'Choose YES? in START with F2 and press F2 to record.',RECALL:'The unit plays this movement, if one is recorded.',DEL:'The unit deletes this movement.',RESTORE:'You can edit this movement.'}[md];return}
 if(h[0]=='k'){const d=h[1],K=L.key(s,0,3),act=X().pad,del=act=='deleted',md=del&&L.val(s,0,0);
  if(d=='C'){s.type='';s.v[K]=del?'':'1';msg='The number is cleared.'}
  else if(d=='E'){if(md=='ALL')msg='<b>EXEC</b>Every preset is deleted.';else if(md=='RANGE')msg=`<b>EXEC</b>Presets ${L.val(s,0,1)} to ${L.val(s,0,2)} are deleted.`;else{const v=+L.val(s,0,3);msg=v?`<b>EXEC</b>Preset ${v} is ${act}.`:'Type a number first.';if(act=='stored'&&v&&!s.reg.includes(v))s.reg.push(v);if(act=='recalled')s.sel=v}
   if(del){const a=+L.val(s,0,1),b=+L.val(s,0,2),v=+L.val(s,0,3);s.reg=s.reg.filter(x=>md=='ALL'?false:md=='RANGE'?x<a||x>b:x!=v)}s.type=''}
  else{if(del&&md!='DIRECT'){msg='Numbers are used with MODE on DIRECT.';return}const t=String(+(s.type+d));if(+t>100||+t<1){msg='Presets go from 1 to 100.';return}s.type=t;s.v[K]=t;msg='Touch EXEC to continue, or CLEAR to start again.'}}}
function act(a){if(a=='en'){en=!en;msg=en?'<b>ENABLE on</b>The menu buttons, user buttons and screen work.':'<b>ENABLE off</b>The menu buttons, user buttons and screen do not react. Holding this button down switches the screen off.';return draw()}
 if(!en){msg='<b>ENABLE is off</b>Press ENABLE to use the menu buttons and the screen.';return draw()}
 if(/^g\d/.test(a)){const g=GB[+a[1]];if(s.scr=='menu'&&s.g==g){drop();s.scr='status';held=0;msg='<b>Status screen</b>It returns when no menu button is lit.'}else openMenu(g,0)}
 else if(a=='up'||a=='down'){if(s.scr!='menu')msg='The cursor buttons work in a menu.';else if(!X().list){const n=rows().length,t=s.row+(a=='up'?-1:1);if(t>=0&&t<n){drop();s.row=t;s.pg=Math.floor(t/5);msg=`<b>Row ${t+1}</b>F1 to F4 change this row.`}}}
 else if(a=='pic')msg='<b>PICTURE</b>Shows the picture that comes in on 3G SDI. The manual has no picture of this screen, so this copy does not show it.';
 else if(/^st/.test(a)){drop();s.scr='status';s.page=+a[2];msg=''}
 else if(/^f\d/.test(a))turn(+a[1]-1,a[2]=='+'?1:-1);else if(/^p\d/.test(a))press(+a[1]-1);else touch(a);draw()}
let last='';function draw(){L.draw(c,1000,588,s);const H=L.hits(s),sig=H.map(x=>x.join()).join(';');if(sig!=last){last=sig;$('#h').innerHTML=H.map(([a,x,y,w,h,n])=>`<button data-a="${a}" aria-label="${esc(n)}" style="left:${x/10}%;top:${y/5.88}%;width:${w/10}%;height:${h/5.88}%"></button>`).join('')}
 const m=$('#mk'),r=s.row-L.pg(s)*5,show=s.scr=='menu'&&!X().list&&r>=0&&r<5&&rows()[s.row]?.length;m.hidden=!show;m.style.display=show?'':'none';if(show){m.style.top=L.ROW[r]/5.88+'%';m.style.height=70/5.88+'%'}
 document.querySelectorAll('#b button').forEach(b=>{const a=b.dataset.a;if(a=='en')b.setAttribute('aria-pressed',en);else if(a[0]=='g')b.setAttribute('aria-pressed',s.scr=='menu'&&GB[+a[1]]==s.g)});
 document.querySelectorAll('#f .ok').forEach((b,i)=>{b.setAttribute('aria-pressed',held==i+1);b.textContent=isP(0)&&(i==0||i==3)?(held==i+1?'Release':'Hold down'):'Press'});
 $('#x').hidden=s.scr!='status';if(s.scr=='status')$('#x').innerHTML='Status page (shortcut of this guide): '+[1,2].map(n=>`<button data-a="st${n}" aria-pressed="${s.page==n}">${n}</button>`).join('');
 $('#s').innerHTML=msg||'Press PAINT, FUNCTION, MAINTENANCE, PMEM/TMEM or SYSTEM to open a menu.';
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify({...s,en}))}},'*')}catch(e){}}
function go(g){en=true;drop();const [a,b,r,k]=g.split('|');if(a=='status'){s.scr='status';s.page=+b;msg=''}else{const i=RP_MENU[a]?.m.findIndex(x=>x[0]==b);if(!(i>=0))return;openMenu(a,i);if(r!=null){s.row=+r;s.pg=Math.floor(r/5);const e=rows()[r]?.[k];if(e)msg=info(first(e,+r))}}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* keep a dial turned */
let rep;const stop=()=>clearTimeout(rep);document.addEventListener('pointerdown',e=>{const a=e.target.closest('#f [data-a]')?.dataset.a;stop();if(a?.[0]=='f'){const f=()=>{act(a);rep=setTimeout(f,40)};rep=setTimeout(f,450)}});for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,stop);
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
window.__sim={s,act,go,msg:()=>msg};draw();document.fonts?.load('600 30px "Barlow Condensed"').then(()=>document.fonts.ready).then(draw)})();
