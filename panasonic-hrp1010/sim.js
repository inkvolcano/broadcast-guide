/* The practice panel: what a touch, the four MENU dials and the buttons round the screen do. */
(()=>{const $=q=>document.querySelector(q),L=ROP_LCD,M=ROP_MENU,LI=ROP_LISTS,s=L.S0(),c=$('canvas').getContext('2d'),esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);let msg='';
const B=(n,a,l,x='')=>`<button data-a="${a}"${l?` aria-label="${esc(l)}"`:''}${x}>${n}</button>`;
$('#n').innerHTML=[1,2,3,4,5].map(i=>B(i,'b'+i,'Button '+i)).join('')+B('CONTROL / MODE','cm','',' class="w"')+B('ASSIGN STATUS','as','',' class="w"');
$('#f').innerHTML=[1,2,3,4].map(i=>`<div class="d"><b>MENU dial ${i}</b>${B('↺',`f${i}-`,`Turn dial ${i} left`)}${B('↻',`f${i}+`,`Turn dial ${i} right`)}${B('Press','p'+i,`Press dial ${i}`)}</div>`).join('');
$('#k').innerHTML=B('EXIT','exit')+B('UNDO','undo','',' id="undo"')+B('MENU','menu');
const DEP='How far this value goes depends on the connected camera. The manual of the panel does not give it, so it stays as it is in the picture.';
const TO={'PNT.S':'PAINT SW',SHUT:'SHUTTER','B.SHD':'BLACK SHADING',PED:'PEDESTAL','H.CHRM':'HD CHROMA','U.CHRM':'UHD CHROMA',GAIN:'RGB GAIN',TEMP:'COLOR TEMP',ECC:'ECC','TEMP U':'CAM USER SW TEMP','W.SHD':'WHITE SHADING',FLARE:'FLARE',GAMMA:'GAMMA','B.GAM':'BLACK GAMMA',KNEE:'KNEE','W.CLIP':'WHITE CLIP',DRS:'DRS','HD.D':'HD DTL','UHD.D':'UHD DTL','SD.D':'SD DTL','H.S.DTL':'HD SKIN TONE DTL','U.S.DTL':'UHD SKIN TONE DTL',MATRIX:'LINEAR MATRIX','C.CORR':'COLOR CORRECTION','S.CORR':'SKIN CORRECTION',DNR:'DNR','HDR.P':'HDR-PAINT','N.MTRX':'NON LINEAR MATRIX','CLR.A':'COLOR ADJUSTMENT','A.IRIS':'AUTO IRIS SETTING','S.SEL':'SHUTTER SELECT',REF:'REFERENCE',CAM_MN:'CAMERA/CCU MENU CONTROL'};
const row=(r=s.row)=>M[s.m].pg[s.pg][r]||[],cellAt=c=>row().find(e=>c>=e[0]&&c<e[0]+e[1]),nm=e=>{if(e[2])return e[2];const f=row().find(x=>x[2]);return f?f[2]+', part '+(e[0]+1):''},wh=e=>e[4]||row().find(x=>x[2])?.[4]||'';
const fresh=()=>{s.tmp=null;s.un=null};
const info=e=>`<b>${esc(nm(e))}</b>${esc(wh(e))}`;
const rowMsg=()=>row().length?`<b>${esc(s.m)}, row ${s.row+1}</b>Turn the MENU dial below an item to change it. Dial 1 is the first column, dial 4 the last.`:'This row is empty.';
function open(m,pg=0,r=0){fresh();s.scr='cells';s.m=m;s.g=M[m].g;s.lp=Math.floor(LI[s.g].indexOf(m)/6);s.pg=pg;s.row=r}
const top=()=>{fresh();s.scr='top';msg='<b>MENU</b>Touch one of the four groups.'};
const stat=t=>{fresh();s.scr='status';msg=t||'<b>Status screen</b>It shows while the menu is closed.'};
const listMsg=()=>`<b>${esc(s.g)}, page ${s.lp+1}</b>Touch a menu to open it.${s.g=='PAINT'&&!s.lp?'':' The manual has no picture of this page. The names and their order come from its menu list, the look from page 1 of PAINT.'}`;
function opts(e){let o=e[5];if(s.m=='SD CARD DATA LOAD'&&e[2]=='PUT FILE'){const k=L.val(s,0,0),n=(a,b,q='')=>Array.from({length:b},(_,i)=>a+(i+1)+q);o={SETTING:n('SET.',5,'?'),SCENE:['CURRENT',...n('SCENE',8)],USER:n('USER',3),REF:n('REF',3),LENS:n('LENS',32)}[k]||null}
 if(o?.cam!=null)o=[...(o.cam?[o.cam]:[]),...Array.from({length:99},(_,i)=>o.cam=='NoAssign'?String(i+1):'CAM'+(i+1))];return o}
function turn(col,d){if(s.scr!='cells'){msg=s.scr=='kb'?'Use the keys on the screen.':'The MENU dials work when a menu with settings is open. Press MENU first.';return}const e=cellAt(col);if(!e){msg=`There is nothing above dial ${col+1} in this row.`;return}
 const f=e[6]||{},o=opts(e),k=L.key(s,e[0]);msg=info(e);if(f.i){if(!/only|Shows/.test(wh(e)))msg+=' Display only.';return}if(f.t){msg+=' The dial works directly here, no value appears.';return}if(f.w){msg+=' Press the dial.';return}if(e[3]=='(push)'){msg+=' Press the dial.';return}
 if(!o){msg+=' '+(s.m=='SD CARD DATA LOAD'?'For this kind of file there is nothing to choose.':/NO\?$/.test(e[3])?'The manual shows only NO? here and does not picture the other choices.':/AW CON|SWITCHER/.test(s.m)?'The manual does not give the range.':M[s.m].g=='PAINT'||M[s.m].g=='FUNCTION'?DEP:'The manual does not list the choices.');return}
 const cur=L.val(s,e[0]);let v;if(Array.isArray(o)){const i=o.indexOf(cur);v=o[Math.max(0,Math.min(o.length-1,i<0?0:i+d))]}else{const [a,b,q]=o.r;v=(Math.max(a,Math.min(b,Math.round((+cur+d*q)*10)/10))).toFixed(q<1?1:0)}
 if(v==cur){msg+=' This is the last value.';return}
 if(s.m=='ROP SETTING'&&e[2]=='MENU OPE'){stat('<b>MENU OPE: Legacy</b>The menu closes, as on the panel. With Legacy you choose with the MENU dials instead of by touch: dial 4 picks the menu or row, dials 1 to 3 change the values. The practice screen stays on Touch, because the manual pictures only two Legacy screens.');return}
 if(f.x){(s.tmp??={})[k]=v;msg+=' Press the dial to '+(e[2]=='PRI.MEM (push)'?'store.':e[2]=='REF.CALL (push)'?'recall.':'confirm.');return}
 if(!s.un||s.un.k!=k)s.un={k,o:s.v[k]};s.v[k]=v;msg+=e[2]=='GAIN ABS'?'':' UNDO brings the old value back while you stay in this row.';if(/^SAVE$/.test(e[2]))msg=info(e);
 if(s.m=='SD CARD DATA LOAD'&&e[2]=='FILE SELECT'){for(const q of ['1|0','2|0'])delete s.v[`${s.m}|0|${q}`]}}
function press(col){if(s.scr!='cells'){msg='Pressing a MENU dial works in a menu with settings.';return}const e=cellAt(col);if(!e){msg=`There is nothing above dial ${col+1} in this row.`;return}const f=e[6]||{},k=L.key(s,e[0]);msg=info(e);
 if(f.w){if(s.m=='LENS FILE EDIT'&&L.val(s,0,0)!='STORE'){msg+=' MODE is on LOAD now, so the name cannot be changed.';return}s.kb={k,t:e[2],x:L.val(s,e[0])||'',p:'l'};s.kb.c=s.kb.x.length;s.scr='kb';msg=`<b>${esc(e[2])}</b>Type with the keys on the screen and press ENTER. Nothing you type here is kept or sent.`;return}
 if(s.m=='SD CARD DATA LOAD'&&/^GET/.test(e[2])){s.scr='files';msg='<b>Files on the card</b>Touch a file. The names are the placeholders from the manual.';return}
 if(f.x&&s.tmp&&k in s.tmp){const v=s.tmp[k];if(s.m=='CONNECT SETTING'&&e[2]=='CONNECT MODE'){const n=L.val(s,0,0),has=Array.from({length:99},(_,i)=>'CAM'+(i+1)).find(q=>q!=n&&(s.con?.[q]||(q=='CAM1'?'Serial':'NON'))=='Serial');if(v=='Serial'&&has){delete s.tmp[k];msg=`<b>Not possible</b>${has} uses Serial already, and only one camera can.`;return}(s.con??={})[n]=v;delete s.tmp[k];msg=`<b>${n}: ${v}</b>The list below shows it too.`;return}
  delete s.tmp[k];if(/^SETTING (STORE|LOAD)$/.test(e[2])){if(v!='NO?'){if(/LOAD/.test(e[2]))s.set=v.replace('?','');msg=`<b>${esc(e[2])}: ${v.replace('?','')}</b>Done. The assign status screen shows the number that is loaded.`}return}
  s.v[k]=v;msg+=` ${esc(v)} is set.`;return}
 if(e[3]=='(push)'||f.x){msg+=/^SAVE/.test(e[2])?' Saved.':' Done.';return}
 if(s.m=='ROP AUTH SETTING'&&e[2]=='SAVE'){const g=n=>s.v['ROP AUTH SETTING|0|'+n]||'',id=g('0|0'),p=g('1|0'),q=g('2|0');msg='<b>SAVE</b>'+(id.length<8||id.length>16||/[^A-Za-z0-9]/.test(id)?'The ID needs 8 to 16 letters and figures.':p.length<8||p.length>16||!/[A-Za-z]/.test(p)||!/\d/.test(p)||!/[^A-Za-z0-9]/.test(p)?'The password needs 8 to 16 characters with letters, figures and signs together.':p==id?'The password must differ from the ID.':p!=q?'The two passwords are not the same.':(s.acc=1,'The account is set, and the titles are no longer red.'));return}
 msg+=' Pressing does nothing more here.'}
function key(k){const b=s.kb;if(k=='cap')b.p=b.p=='l'?'u':'l';else if(k=='num')b.p=/[st]/.test(b.p)?'l':'s';else if(k=='sym')b.p=b.p=='s'?'t':'s';else if(k=='bs'){if(b.c){b.x=b.x.slice(0,b.c-1)+b.x.slice(b.c);b.c--}}else if(k=='left')b.c=Math.max(0,b.c-1);else if(k=='right')b.c=Math.min(b.x.length,b.c+1);
 else if(k=='esc'){s.scr='cells';msg='Back without a change.'}else if(k=='ent'){s.v[b.k]=b.x;s.scr='cells';msg=`<b>${esc(b.t)}</b>The text is in. Use SAVE to keep it.`}
 else if(b.x.length<16){b.x=b.x.slice(0,b.c)+k+b.x.slice(b.c);b.c++}else msg='16 characters is the most.'}
function act(a){
 if(a=='menu')s.scr=='status'||s.scr=='assign'?top():stat();
 else if(a=='exit'||a=='back'){if(s.scr=='kb'||s.scr=='files'){s.scr='cells';msg=rowMsg()}else if(s.scr=='cells'){fresh();s.scr='list';msg=listMsg()}else if(s.scr=='list')top();else if(s.scr=='top')stat();else msg='EXIT goes back one level in the menu.'}
 else if(a=='undo'){if(s.un){if(/RGB GAIN\|0\|0\|[012]/.test(s.un.k)&&s.v['RGB GAIN|0|1|0']=='ON')msg='UNDO is lit but does not work here while GAIN ABS is on.';else{s.un.o===undefined?delete s.v[s.un.k]:s.v[s.un.k]=s.un.o;s.un=null;msg='<b>UNDO</b>The value from before the change is back.'}}else msg='UNDO works only when it is lit: right after a change, while you stay in the same row.'}
 else if(a=='as'){if(!/status|assign/.test(s.scr))msg='ASSIGN STATUS does not work while the menu is open. Close the menu first.';else{s.scr=s.scr=='assign'?'status':'assign';msg=s.scr=='assign'?'<b>Assign status screen</b>It shows what is on buttons 1 to 5 in both modes, on ASSIGN and on USER, and which stored setting is loaded.':'<b>Status screen</b>'}}
 else if(a=='cm'){s.cm^=1;msg=s.cm?'<b>MODE</b>Buttons 1 to 5 now switch functions on and off.':'<b>CONTROL</b>Buttons 1 to 5 now open menus.'}
 else if(/^b\d/.test(a)){const i=+a[1]-1;if(s.cm){const n=L.mode(s,i),k=L.swKey(n),on=!L.isOn(s,n);k?s.v[k]=on?'ON':'OFF':s.on[n]=on;msg=`<b>${esc(n)}: ${on?'ON':'OFF'}</b>`+(k?'The light of this button works the other way round: it is lit while the function is off.':'The button is lit while the function is on.')}else{const n=L.ctl(s,i);open(TO[n]);msg=`<b>${esc(TO[n])}</b>Button ${i+1} opens this menu. Change that in ROP VOL/BUTTON.`}}
 else if(a=='sp+'||a=='sp-'){s.sp=(s.sp+(a[2]=='+'?1:3))%4;msg=['<b>OPT LEVEL</b>How strong the optical signal arrives at the camera and at the CCU.','<b>CAM INFO</b>The camera you work and its format.','<b>SCENE</b>The scene file, ND and CC filter, colour temperature and shutter.','<b>ASSIGN</b>G/L is the sync: NG not locked, EXT locked to an outside signal, INT the internal one. DRS shows the dynamic range stretcher.'][s.sp]}
 else if(a=='up'||a=='dn'){const d=a=='up'?-1:1;if(s.scr=='list'){const n=L.pages(s);if(s.lp+d>=0&&s.lp+d<n)s.lp+=d;msg=listMsg()}else if(s.scr=='cells'){const n=L.pages(s);if(s.pg+d>=0&&s.pg+d<n){fresh();s.pg+=d;s.row=0;msg=rowMsg()}else msg=d>0?s.m=='CAM IP SEARCH'?'The manual pictures the first two of 34 pages.':'This is the last page.':'This is the first page.'}else msg='There is only one page.'}
 else if(/^g\d/.test(a)){s.g=L.GS[+a[1]];s.lp=0;s.scr='list';msg=listMsg()}
 else if(/^m\d/.test(a)){open(LI[s.g][+a.slice(1)]);msg=rowMsg()}
 else if(/^row/.test(a)){if(s.row!=+a[3])fresh();s.row=+a[3];msg=rowMsg()}
 else if(/^file/.test(a)){s.scr='cells';s.v['SD CARD DATA LOAD|0|1|0']='FILE NAMAE'+(+a[4]+1);msg='<b>GET FILE</b>The file is chosen. Choose PUT FILE if it is offered, then EXECUTE.'}
 else if(a[0]=='k'&&s.scr=='kb')key(a.slice(1));
 else if(/^f\d/.test(a))turn(+a[1]-1,a[2]=='+'?1:-1);else if(/^p\d/.test(a))press(+a[1]-1);draw()}
const paint=()=>L.draw(c,945,509,s);
let sig='';function draw(){paint();
 /* a frame round the chosen row, ours, so that you see what the dials work on */
 const A=L.areas(s),g=JSON.stringify(A);if(g!=sig){const had=document.activeElement?.dataset?.a;sig=g;$('#t').innerHTML=A.map(([x,y,w,h,a,n])=>`<button data-a="${esc(a)}" aria-label="${esc(n)}" style="left:${x/9.45}%;top:${y/5.09}%;width:${w/9.45}%;height:${h/5.09}%"></button>`).join('');if(had)[...document.querySelectorAll('[data-a]')].find(b=>b.dataset.a==had)?.focus({preventScroll:true})}
 document.querySelectorAll('#t [data-a^=row]').forEach(b=>b.style.boxShadow=s.scr=='cells'&&b.dataset.a=='row'+s.row?'0 0 0 2px #86d3d1':'none');
 const P=(a,v)=>[...document.querySelectorAll('[data-a]')].filter(b=>b.dataset.a==a).forEach(b=>b.setAttribute('aria-pressed',!!v));P('menu',!/status|assign/.test(s.scr));P('undo',s.un);P('as',s.scr=='assign');P('cm',s.cm);for(let i=1;i<6;i++)P('b'+i,s.cm&&(L.swKey(L.mode(s,i-1))?!L.isOn(s,L.mode(s,i-1)):L.isOn(s,L.mode(s,i-1))));
 $('#s').innerHTML=msg||'<b>Status screen</b>Press MENU to open the menu, or touch the arrows for more information.';
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify(s))}},'*')}catch(e){}}
function go(g){const [m,p,r,k]=g.split('|');if(m=='status'){stat();s.sp=+p||0;act('sp+');act('sp-');return}if(m=='assign'){fresh();s.scr='status';act('as');return}if(m=='top'){top();draw();return}if(m=='list'){s.g=p;s.lp=0;s.scr='list';msg=listMsg();draw();return}if(!M[m])return;open(m,+p||0,+r||0);const e=row().find(x=>x[0]==k);msg=e?info(e):rowMsg();draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* keep a dial turned */
let rep;const stop=()=>clearTimeout(rep);document.addEventListener('pointerdown',e=>{const a=e.target.closest('.d [data-a]')?.dataset.a;stop();if(a?.[0]=='f'){const f=()=>{act(a);rep=setTimeout(f,60)};rep=setTimeout(f,450)}});for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,stop);
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
window.__sim={s,act,go,msg:()=>msg};draw();document.fonts?.ready.then(draw)})();
