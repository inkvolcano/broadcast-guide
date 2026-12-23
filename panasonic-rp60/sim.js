/* The practice screen: what each button and dial of the AW-RP60 does with the menus. */
(()=>{const $=q=>document.querySelector(q),L=RP_LCD,s=L.S0(),c=$('canvas').getContext('2d'),N=RP_NAME,esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);let msg='';
const B=(n,a,l,x='')=>`<button data-a="${a}"${l?` aria-label="${l}"`:''}${x}>${n}</button>`,dial=n=>`<div class="d"><b>F${n}</b>${B('↺',`f${n}-`,`Turn F${n} left`)}${B('↻',`f${n}+`,`Turn F${n} right`)}${B('Press','p'+n,`Press F${n}`)}</div>`;
$('#lt').innerHTML=B('MENU','menu')+B('STORE','store')+B('DELETE','del');
$('#rt').innerHTML=dial(5)+B('EXIT','exit')+[1,2,3,4].map(n=>B('USER '+n,'u'+n)).join('')+B('SHIFT','shift');
$('#f').innerHTML=[1,2,3,4].map(dial).join('');$('#n').innerHTML=Array.from({length:10},(_,i)=>B(i+1,'n'+(i+1),'Preset button '+(i+1))).join('');
const G=()=>RP_MENU[s.g],M=()=>L.menu(s),R=()=>L.rows(s),sv=(g,m,r,k,d)=>s.v[[g,m,r,k].join('|')]??d;
const cellAt=(r,col)=>{let j=0;const a=R()[r]||[];for(let k=0;k<a.length;k++){const w=a[k]?.[4]?.w||1;if(col>=j&&col<j+w)return [a[k]?k:-1,col-j];j+=w}return [-1,0]};
const title=()=>`<b>${esc(M()[0])}</b>`+esc((M()[3]?.warn?M()[3].warn+' ':'')+'Turn F5 to move to another row. F1 to F4 change the four columns.');
const drop=()=>{s.pend=null;s.ch=null};
/* the explanation of a cell, also for the second and later ones of a kind */
function expl(r,k){const e=R()[r][k];if(e[2])return e[2];if(e[4]?.blk!=null)return R()[r][0][2]+` This is part ${e[4].blk+1} of the address.`;return R().flat().find(z=>z&&z[2]&&z[0].replace(/\d+/g,'')==e[0].replace(/\d+/g,''))?.[2]||''}
const nameOf=(r,k)=>N(R()[r][k][0]||R()[r][0][0]);
const info=(r,k)=>`<b>${esc(R()[r][k][4]?.pre?'Preset '+R()[r][k][4].pre:nameOf(r,k))}</b>${esc(expl(r,k))}${R()[r][k][4]?.warn?' '+esc(R()[r][k][4].warn):''}`;
const step=(o,cur,d)=>{if(Array.isArray(o)){const i=o.indexOf(cur);return o[Math.max(0,Math.min(o.length-1,i<0?0:i+d))]}const [a,b]=o.r||[0,255];return String(Math.max(a,Math.min(b,+cur+d)))};
/* the choices, with the two settings where the camera number matters */
function choices(r,k){const e=R()[r][k];if(M()[0]=='CONNECT SETTING'&&!r&&k==1)return +L.val(s,0,0).slice(3)>5?['NON','LAN']:e[3];return e[3]}
function status(col,d){const n=RP_STATUS[col][0];if(s.sel!=col){msg=`<b>${n}</b>Press F${col+1} first to select it.`;return}
 if(col<2)s.tmp=Math.max(0,Math.min(col?39:9,s.tmp+d));else s.tmp=step(col==2?['SCENE1','SCENE2','SCENE3','SCENE4']:['AWB A','ATW'],s.tmp,d);
 msg=`<b>${n}</b>Press F${col+1} to confirm, or EXIT to cancel.`+(col==3?' These are only the values named in the manual.':'')}
function statusPress(col){const n=RP_STATUS[col][0];if(s.sel!=col){s.sel=col;s.tmp=[s.pg,s.cg,...L.foot(s).slice(2)][col];msg=`<b>${n}</b>${esc(RP_STATUS[col][1])}`;return}
 if(col==0){s.pg=s.tmp;msg=`<b>${n}</b>The preset buttons 1 to 10 now stand for presets ${s.pg*10+1} to ${s.pg*10+10}.`}else if(col==1){s.cg=s.tmp;msg=`<b>${n}</b>The camera buttons 1 to 5 now stand for CAM${s.cg*5+1} to CAM${s.cg*5+5}.`}
 else{s.v[col==2?'PAINT|0|0|0':'PAINT|4|0|0']=s.tmp;msg=`<b>${n}</b>Now ${esc(s.tmp)}.`}s.sel=null}
const CH=['ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',"~!@#$%^&*()_+\\|{}[]<>.,/?'"];
function text(r,k,off,d,press){const e=R()[r][k],set=CH[0]+(e[4].txt>1?CH[1]:''),K=L.key(s,r,k),v=s.v[K]||'';msg=info(r,k);
 if(off==1){s.v[K]=v.slice(0,-1);msg+=' The last character is deleted.';return}if(off>1){msg='Nothing on this dial in this row.';return}
 if(!press){const i=s.ch?.k==K?set.indexOf(s.ch.c)+d:0;s.ch={k:K,c:set[(i+set.length)%set.length]};msg+=' Press the dial to set this character. The order of the characters is our own.';return}
 if(s.ch?.k!=K){msg+=' Turn the dial to choose a character.';return}if(v.length>=16&&M()[0]=='RP SETTING'){msg='At most 16 characters.';return}s.v[K]=v+s.ch.c;s.ch=null;msg+=' The character is set. Turn for the next one.'}
function turn(col,d){if(s.scr=='status')return status(col,d);if(s.scr!='menu'){msg='Use F5 in a list, or a numbered button for the first list.';return}
 const r=s.row,[k,off]=cellAt(r,col);if(k<0){msg=`Nothing on F${col+1} in this row.`;return}
 const e=R()[r][k],m=e[4]||{},o=choices(r,k),K=L.key(s,r,k);if(m.txt)return text(r,k,off,d);msg=info(r,k);if(s.pend&&s.pend.k!=K)drop();
 if(m.fix||off)return;if(m.pre){msg+=` Press F${col+1} to recall, store or delete.`;return}if(m.push){msg+='';return}
 if(!o){msg+=' '+esc(/^PORT/.test(e[0])?'The manual does not give the range.':RP_DEP);return}
 const v=step(o,L.val(s,r,k),d);s.pend=v==(s.v[K]??e[1])&&!m.go?null:{k:K,v,r,c:k,f:col};if(s.pend)msg+=` Press F${col+1} to confirm.`;if(m.part)msg+=' These are only the values named in the manual. '+esc(RP_DEP)}
function preset(n,lit){if(s.store){if(!s.reg.includes(n))s.reg.push(n);s.store=0;msg=`<b>Preset ${n} stored</b>The camera keeps its position and settings under this number.`}else if(s.del){s.reg=s.reg.filter(x=>x!=n);if(s.cur==n)s.cur=0;s.del=0;msg=`<b>Preset ${n} deleted</b>`}else if(!s.reg.includes(n))msg=`<b>Preset ${n}</b>Nothing is stored here yet in this copy. Press and hold STORE first, then choose the number.`;else{s.cur=n;msg=`<b>Preset ${n}</b>The camera goes to this preset.`}}
function press(col){if(s.scr=='status')return statusPress(col);if(s.scr!='menu'){msg='Press F5 to choose from a list.';return}
 const r=s.row,[k,off]=cellAt(r,col);if(k<0){msg=`Nothing on F${col+1} in this row.`;return}const e=R()[r][k],m=e[4]||{},n=nameOf(r,k),K=L.key(s,r,k);
 if(m.pre)return preset(m.pre);if(m.txt)return text(r,k,off,0,1);
 if(m.push){msg=`<b>SAVE</b>${s.g=='SYSTEM'&&M()[0]=='RP IP SET'?'The new network settings are saved. Switch the unit off and on to use them.':'The settings on this screen are applied.'} Nothing is really changed here.`;return}
 if(s.pend?.k!=K){if(m.go&&n=='PMEM GP CAL'){msg=`<b>${esc(n)}</b>The presets of ${esc(L.val(s,r,k))} are recalled.`;return}msg=info(r,k)+(m.fix?'':choices(r,k)?` Turn F${col+1} first to choose.`:'');return}
 const v=s.pend.v,mn=M()[0];s.pend=null;
 if(/^YES/i.test(v)){if(n=='INIT ALL'||n=='INIT'){const old=s.v;s.v={};if(n=='INIT')for(const q in old)if(/^SYSTEM\|[245]\||^MAINTENANCE\|0\|[345]/.test(q))s.v[q]=old[q];msg=`<b>${n}</b>The settings are back in the factory state${n=='INIT'?', except the network settings, the ID and the password':''}.`}
  else if(n=='HOME')msg='<b>HOME</b>The camera turns to its home position.';
  else if(mn=='RP SETTING'){const g=i=>s.v[`MAINTENANCE|0|${i}|0`]||'',id=g(3),pw=g(4);if(!/^.{8,16}$/.test(id)||!/^.{8,16}$/.test(pw))msg='<b>SAVE</b>The ID and the password both need 8 to 16 characters.';else if(!/[a-z]/i.test(pw)||!/\d/.test(pw)||!/[^a-z\d]/i.test(pw)||pw==id)msg='<b>SAVE</b>The password needs letters, digits and symbols, and may not be the same as the ID.';else if(pw!=g(5))msg='<b>SAVE</b>Type the same password under Retype PASSWORD.';else{s.v.id3=s.v.id4=1;msg='<b>SAVE</b>The ID and the password are saved. Nothing is really changed here.'}}
  else msg='<b>SAVE</b>The user name and password for this camera are applied. Nothing is really changed here.';return}
 if(/^NO/i.test(v)&&m.go&&!/^NON/.test(v)){msg=`<b>${esc(n)}</b>Nothing is changed.`;return}
 s.v[K]=v;msg=`<b>${esc(n)}: ${esc(v)}</b>Confirmed.`;
 if(mn=='CONNECT SETTING'){if(!r&&!k)s.v[L.key(s,0,1)]=L.val(s,1+((+v.slice(3)-1)>>2),(+v.slice(3)-1)%4);else{const i=r?+n.slice(3)-1:+L.val(s,0,0).slice(3)-1;s.v[L.key(s,1+(i>>2),i%4)]=v;if(+L.val(s,0,0).slice(3)-1==i)s.v[L.key(s,0,1)]=v;msg=`<b>CAM${i+1}: ${v}</b>Confirmed.`}}
 if(mn=='MANUAL IP SET/USER AUTH'&&n=='CAM SEL')s.v[L.key(s,1,3)]=String(9+ +v.slice(3));
 if(n=='CAM POWER'||n=='EXEC'||n=='AUTO SET')msg=`<b>${n}: ${v}</b>`+({RENEW:'The unit searches the network. NEW and TOTAL then show what it found. This copy finds no cameras.',KEEP:'The unit searches the network. NEW and TOTAL then show what it found. This copy finds no cameras.',SETTING:'Shows AUTO IP SETTING while it works, then COMPLETE, or SET UP ERR when it fails.',RETRY:'Searches again.',NON:'Nothing is carried out.'}[v]||'The cameras get this command.');
 if(n=='PMEM GP CAL')msg=`<b>${n}: ${v}</b>The presets of this group are recalled.`}
function openTop(i){s.scr='list';s.g=L.GS()[i];s.top=i;s.m=0;msg=`<b>${esc(s.g)}</b>${esc(G().what)}`}
function openMenu(i){drop();s.m=i;s.scr='menu';s.row=0;msg=title()}
function f5(d){if(s.scr=='status'){msg='F5 works in the menus. Press MENU first.';return}
 if(s.scr=='top')s.top=Math.max(0,Math.min(4,s.top+d));else if(s.scr=='list')s.m=Math.max(0,Math.min(G().m.length-1,s.m+d));
 else{const t=s.row+d;if(t<0||t>=R().length)return;drop();s.row=t;const q=['MAINTENANCE',0,2,0].join('|');msg='';if(s.v[q]=='ENABLE'){s.v[q]='DISABLE';msg='<b>PC_TOOL LINK</b>Back on DISABLE, because you turned F5.'}else{const k=R()[t].findIndex(Boolean);if(k>=0)msg=info(t,k)}return}msg=`<b>${esc(s.scr=='top'?L.GS()[s.top]:G().m[s.m][0])}</b>Press F5 to open it.`}
function act(a){
 if(a=='menu'){drop();s.sel=null;if(s.scr=='status'){s.scr='top';msg='<b>TOP MENU</b>Turn F5 and press it to choose, or press a numbered button 1 to 5.'}else{s.scr='status';msg='<b>Status screen</b>It is back because the menu is closed.'}}
 else if(a=='exit'){if(s.scr=='status'){if(s.sel!=null){s.sel=null;msg='The change is cancelled.'}else msg='EXIT goes back one menu, or cancels a change on the status screen.'}else if(s.scr=='menu'){drop();s.scr='list';msg=`<b>${esc(s.g)}</b>${esc(G().what)}`}else if(s.scr=='list'){s.scr='top';msg='<b>TOP MENU</b>'}else msg='This is the first menu. Press MENU to close it.'}
 else if(a=='store'||a=='del'){const o=a=='store'?'del':'store';s[o]=0;s[a]=s[a]?0:1;msg=s[a]?`<b>${a=='del'?'DELETE':'STORE'} is lit</b>On the unit you hold the button down until it lights. Now choose a preset number. Press the button again to cancel.`:'Cancelled.'}
 else if(a=='shift'){s.shift=s.shift?0:1;msg=s.shift?'<b>SHIFT is lit</b>USER 1 to USER 4 are now USER 5 to USER 8.':'<b>SHIFT is off</b>The buttons are USER 1 to USER 4 again.'}
 else if(/^u\d/.test(a)){const i=+a[1]-1+(s.shift?4:0),f=L.user(s,i),g=f.match(/^(ND|SCENE|C\.OT|C\.AJ|C\.MK)/)?.[0],on=s.act.includes(f);if(g)s.act=s.act.filter(x=>!x.startsWith(g));s.act=on&&!g?s.act.filter(x=>x!=f):[...s.act.filter(x=>x!=f),f];msg=`<b>USER${i+1}: ${esc(f)}</b>The button is lit while its function is on. Change the function under FUNCTION, USER ASSIGN.`}
 else if(/^n\d/.test(a)){const n=+a.slice(1),on=s.scr!='status'&&sv('MAINTENANCE',0,1,1,'PMEM OFF')=='PMEM OFF';if(on){if(s.scr=='top'&&n<6)openTop(n-1);else msg='While the menu is open, buttons 1 to 5 choose from the TOP MENU. MENU BT MODE in RP SETTING can change that.'}else preset(s.pg*10+n)}
 else if(a=='f5-'||a=='f5+')f5(a[2]=='+'?1:-1);
 else if(a=='p5'){if(s.scr=='top')openTop(s.top);else if(s.scr=='list')openMenu(s.m);else msg=s.scr=='status'?'F5 works in the menus. Press MENU first.':'Use F1 to F4 to change the values in this row.'}
 else if(/^f\d/.test(a))turn(+a[1]-1,a[2]=='+'?1:-1);else if(/^p\d/.test(a))press(+a[1]-1);draw()}
function paint(){L.draw(c,1000,562,s)}
function draw(){s.off=0;paint();document.querySelectorAll('[data-a]').forEach(b=>{const a=b.dataset.a,o={menu:s.scr!='status',store:!!s.store,del:!!s.del,shift:!!s.shift}[a];if(o!=null)b.setAttribute('aria-pressed',o);if(/^u\d/.test(a))b.setAttribute('aria-pressed',s.act.includes(L.user(s,+a[1]-1+(s.shift?4:0))))});
 $('#s').innerHTML=(msg||'Press MENU to open the menu, or press F1 to F4 to change the items in the bottom row.')+(s.scr=='list'?s.g=='PAINT'?'<br>The manual shows this list only up to number 106. The look of the rest is not documented.':'<br>The manual has no picture of this list. The names and their order are from the manual, the look is taken from the PAINT list.':'');
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify({...s,off:0}))}},'*')}catch(e){}}
function go(g){drop();s.sel=null;const [a,b,r,k]=g.split('|');if(a=='status'){s.scr='status';msg=b!=null?`<b>${RP_STATUS[b][0]}</b>${esc(RP_STATUS[b][1])}`:'<b>Status screen</b>It shows after switching on and whenever the menu is closed.'}else{const i=RP_MENU[a]?.m.findIndex(x=>x[0]==b);if(!(i>=0))return;s.g=a;s.top=L.GS().indexOf(a);openMenu(i);if(r!=null){s.row=+r;if(R()[r]?.[k])msg=info(+r,+k)}}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* a changed value blinks until you confirm it */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(s.pend||s.ch||s.sel!=null){s.off=s.off?0:1;paint()}},500);
/* keep a dial turned */
let rep;const stop=()=>clearTimeout(rep);document.addEventListener('pointerdown',e=>{const a=e.target.closest('.d [data-a]')?.dataset.a;stop();if(a?.[0]=='f'){const f=()=>{act(a);rep=setTimeout(f,60)};rep=setTimeout(f,450)}});for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,stop);
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
window.__sim={s,act,go,msg:()=>msg};draw();document.fonts?.load('600 30px "Barlow Condensed"').then(()=>document.fonts.ready).then(draw)})();
