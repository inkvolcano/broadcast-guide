/* The practice panel: what the five function buttons, the three menu dials and the menu buttons do. */
(()=>{const $=q=>document.querySelector(q),L=ROP15_LCD,M=ROP15,s=L.S0(),c=$('canvas').getContext('2d'),esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);let msg='';
const ix=n=>M.findIndex(m=>m.n==n),B=(n,a,l)=>`<button data-a="${a}"${l?` aria-label="${esc(l)}"`:''}>${n}</button>`;
$('#n').innerHTML=[1,2,3,4,5].map(i=>B('■','n'+i,'Function button '+i)).join('');
$('#f').innerHTML=[1,2,3].map(i=>`<div class="d"><b>Menu dial ${i}</b>${B('↺',`f${i}-`,`Turn menu dial ${i} left`)}${B('↻',`f${i}+`,`Turn menu dial ${i} right`)}${B('Press','p'+i,`Press menu dial ${i}`)}</div>`).join('');
$('#k').innerHTML=B('FILES','files')+B('FILES, hold','filesh')+B('SETUP','setup')+B('AUTO IRIS, hold','airis');
$('#b').innerHTML=['GAIN','SHT','COLOR','FILTER','GAMMA','FLARE','KNEE','DTL'].map(n=>B(n,'b'+n)).join('')+B('IRIS RELATIVE, hold','irel');
const CY={GAIN:['RGB GAIN'],SHT:['SHUTTER SPEED'],COLOR:['COLOR TEMP','UHD CHROMA','HD CHROMA','LINEAR MATRIX','COLOR CORRECTION','SKIN CORRECTION'],FILTER:['FILTER'],GAMMA:['GAMMA','BLACK GAMMA','HDR-PAINT'],FLARE:['FLARE'],KNEE:['KNEE','WHITE CLIP']};
const row=()=>M[s.m].pg[s.pg][s.row],cellAt=q=>row().c.find(e=>q>=e[0]&&q<e[0]+e[1]),fresh=()=>{s.tmp=null};
const info=e=>`<b>${esc(e[3])}</b>${esc(e[5])}`;
const rowMsg=()=>`<b>${esc(M[s.m].no+' '+M[s.m].n)}, page ${s.pg+1} of ${M[s.m].pg.length}</b>The yellow frame shows the row that the menu dials work on. Turn the dial in the same place as the setting.`;
const menuMsg=()=>`<b>MENU</b>Move the frame with ▲ and ▼, press EXEC to open ${esc(M[s.cur].no+' '+M[s.cur].n)}.`;
function open(m,pg=0,r=0){fresh();s.scr='items';s.m=s.cur=m;s.pg=pg;s.row=r;msg=rowMsg()}
const stat=()=>{fresh();s.scr='status';msg='<b>Status screen</b>It shows while the menu is closed.'};
const get=(m,n)=>{const i=ix(m);for(const [p,pg] of M[i].pg.entries())for(const [r,q] of pg.entries())for(const e of q.c)if(e[3]==n)return s.v[[i,p,r,e[0]].join('.')]??e[4]},setv=(m,n,v)=>{const i=ix(m);for(const [p,pg] of M[i].pg.entries())for(const [r,q] of pg.entries())for(const e of q.c)if(e[3]==n){const k=[i,p,r,e[0]].join('.');v==null?delete s.v[k]:s.v[k]=v}};
const n=(a,b)=>Array.from({length:b},(_,i)=>a+(i+1));
function opts(e){const m=M[s.m].n;let o=e[6];
 if(m=='SD CARD STORE'&&e[3]=='FILE NUMBER')o={SCENE:['CURR',...n('',8)],USER:n('',3),LENS:n('',32),REF:n('',3)}[get(m,'FILE SELECT')]||null;
 if(m=='SD CARD LOAD'&&e[3]=='PUT FILE')o={SCENE:['CURR',...n('SCENE',8),'EXT1','EXT2'],USER:n('USER',3),LENS:n('LENS',32),REF:n('REF',3)}[get(m,'FILE SELECT')]||null;
 if(o?.cam!=null)o=n('CAM',99);return o}
function why(e){const m=M[s.m].n;return /^SD CARD/.test(m)?'For this kind of file there is nothing to choose.':/NO\?/.test(e[4])?'The manual shows only NO? here and does not picture the other choices.':/RECEIVE/.test(e[3])?'The manual does not give the range.':+M[s.m].no<37||+M[s.m].no>43?'The choices depend on the connected camera or CCU. The manual of the panel does not list them, so it stays as it is in the picture.':'The manual does not list the choices.'}
function turn(q,d){if(s.scr!='items'){msg='The menu dials work when a menu with settings is open. Press SETUP first.';return}const e=cellAt(q);if(!e){msg=`There is nothing above menu dial ${q+1} in this row.`;return}const f=e[7],o=opts(e),k=L.key(s,e[0]);msg=info(e);
 if(f.i){if(!/Shows/.test(e[5]))msg+=' Display only.';return}if(f.t){msg+=' The dial works directly here, no value appears.';return}if(f.x==2||(M[s.m].n=='SCENE'&&/^(SCENE|EXT)\d$/.test(e[3]))||/PW$/.test(e[3])){msg+=' Press the dial.';return}if(f.b&&!o){if(/FILE NAME/.test(e[3]))msg+=' The manual does not list the characters, so it cannot be practised here.';return}
 if(!o){msg+=' '+why(e);return}const cur=String(L.val(s,e,s.row));let v;if(Array.isArray(o)){const i=o.indexOf(cur);v=i<0?o[0]:o[Math.max(0,Math.min(o.length-1,i+d))]}else{const [a,b,z]=o.r;v=Math.max(a,Math.min(b,Math.round((+cur+d*z)*10)/10)).toFixed(z<1?1:0)}
 if(v==cur){msg+=' This is the last value.';return}
 if(v=='YES?'){msg+=' On the panel YES? starts it. In this practice screen nothing is done, and it stays on NO?.';return}
 if(f.x==1){(s.tmp??={})[k]=v;msg+=' Press the dial to confirm.';return}
 s.v[k]=v;if(e[3]=='FILE SELECT'){const m=M[s.m].n;setv(m,m=='SD CARD STORE'?'FILE NUMBER':'PUT FILE',null)}}
function press(q){if(s.scr!='items'){msg='Pressing a menu dial works in a menu with settings.';return}const e=cellAt(q);if(!e){msg=`There is nothing above menu dial ${q+1} in this row.`;return}const f=e[7],k=L.key(s,e[0]),m=M[s.m].n;msg=info(e);
 if(m=='SCENE'){const a=/^SCENE(\d)$/.exec(e[3]);if(a){s.sc=s.sc==a[1]?0:+a[1];if(s.sc)s.ls=s.sc;msg=`<b>${e[3]}: ${s.sc?'ON':'OFF'}</b>${s.sc?'This scene file is in use now, the others are off.':'No scene file is in use now.'}`;return}if(/^EXT/.test(e[3])){s.sc=0;msg+=' Done.';return}}
 if(/PW$/.test(e[3])){s.v[k]=L.val(s,e,s.row)=='ON'?'OFF':'ON';return}
 if(e[3]=='GET FILE'){msg+=' The manual has no picture of the list of files, so it is not shown here.';return}
 if(s.tmp&&k in s.tmp){const v=s.tmp[k];if(m=='CONNECT SETTING'&&/^Serial/.test(v)){const has=n('CAM',99).find(q=>'CONNECT MODE '+q!=e[3]&&/^Serial/.test(get(m,'CONNECT MODE '+q)));if(has){delete s.tmp[k];msg=`<b>Not possible</b>${has} uses the serial connection already, and only one camera can.`;return}}s.v[k]=v;delete s.tmp[k];msg+=` ${esc(v)} is set.`;return}
 if(f.x==2){msg+=/UPLOAD/.test(e[3])?' Stored.':' Done.';return}
 msg+=/^(SENSE|COARSE)$/.test(e[3])?' Pressing while you turn makes bigger steps.':' Pressing does nothing more here.'}
function step(d){if(s.scr=='menu'){s.cur=(s.cur+d+M.length)%M.length;if(d>0&&!s.cur||d<0&&s.cur==M.length-1){s.cur=d>0?M.length-1:0;msg=d>0?'This is the last menu.':'This is the first menu.';return}msg=menuMsg()}
 else if(s.scr=='items'){fresh();let p=s.pg,r=s.row+d;if(r>1){p++;r=0}if(r<0){p--;r=1}const P=M[s.m].pg[p];if(!P){msg='There are no more rows this way.';return}if(!P[r].c.length){if(d>0){msg='There are no more rows this way.';return}r=0}s.pg=p;s.row=r;msg=rowMsg()}
 else msg='This button has no function on the status screen.'}
const SP=['<b>OPT LEVEL</b>How strong the optical signal arrives at the camera and at the CCU. The fields above show tally: green left and right, red in the middle.','<b>CAM INFO</b>The camera you work and its format.','<b>SCENE</b>The scene file, ND and CC filter, colour temperature and shutter.','<b>ASSIGN</b>G/L is the sync: NG not locked, EXT locked to an outside signal, INT the internal one. DRS shows the dynamic range stretcher.'];
const KN={GAIN:'The upper three dials now change the white balance.',SKIN:'The upper three dials now change the skin tone detail or the skin correction, depending on SKIN VOL.',TEMP:'The upper three dials now change the colour temperature.',GAM:'The upper three dials now change the gamma.',PED:'The lower three dials now change the pedestal.',FLARE:'The lower three dials now change the flare.','B.GAM':'The lower three dials now change the black gamma.'};
function act(a){
 if(a=='setup')s.scr=='status'?(s.scr='menu',msg=menuMsg()):stat();
 else if(a=='files'||a=='filesh'){const hold=a=='filesh',mode2=get('SCENE','BUTTON SEL MODE')=='MODE2';if(hold!=mode2)open(ix('SCENE'));else{s.sc=s.sc?0:s.ls||1;msg=`<b>FILES</b>${s.sc?'Scene file '+s.sc+' is recalled and the button is lit.':'The scene file is off.'} Hold the button for the list, or change that in BUTTON SEL MODE.`}}
 else if(a=='airis')open(ix('AUTO IRIS SETTING'));else if(a=='irel')open(ix('IRIS RELATIVE'));
 else if(/^b[A-Z]/.test(a)){const b=a.slice(1),l=b=='DTL'?{HD:['HD DETAIL','HD SKIN TONE DTL','DNR'],UHD:['UHD DETAIL','UHD SKIN TONE DTL','DNR'],SD:['SD DETAIL','DNR']}[get('ROP SETTING','DTL BUTTON')]:CY[b],i=s.scr=='items'?l.indexOf(M[s.m].n):-1;
  if(l.length==1&&i==0){msg=`<b>${b}</b>This menu is open already. Press SETUP to go back to the status screen.`}else if(i==l.length-1)stat();else{open(ix(l[i+1]));msg=`<b>${esc(M[s.m].no+' '+M[s.m].n)}</b>`+(l.length>1?`${b} goes through ${l.length} menus: ${esc(l.join(', '))}. After the last one the menu closes.`:'Turn the menu dials to change it.')}}
 else if(/^n\d/.test(a)){const i=+a[1];if(s.scr=='status'){if(i==1||i==5){s.sp=(s.sp+(i==5?1:3))%4;msg=SP[s.sp]}else if(i==2){s.k1=(s.k1+1)%4;msg=`<b>${L.K1[s.k1]}</b>${KN[L.K1[s.k1]]}`}else if(i==3){s.k2=(s.k2+1)%3;msg=`<b>${L.K2[s.k2]}</b>${KN[L.K2[s.k2]]}`}else step(0)}
  else if(i==4)step(-1);else if(i==5)step(1);
  else if(s.scr=='menu'){if(i==3)open(s.cur);else{const p=Math.floor(s.cur/6)+(i==1?-1:1);if(p>=0&&p<=Math.floor((M.length-1)/6))s.cur=p*6;msg=menuMsg()}}
  else if(i==1){fresh();s.scr='menu';msg=menuMsg()}else msg='This button has no function in this screen.'}
 else if(/^f\d/.test(a))turn(+a[1]-1,a[2]=='+'?1:-1);else if(/^p\d/.test(a))press(+a[1]-1);draw()}
function draw(){L.draw(c,960,596,s);const P=(a,v)=>document.querySelector(`[data-a="${a}"]`)?.setAttribute('aria-pressed',!!v);P('setup',s.scr!='status');P('files',s.sc);
 L.bar(s).forEach((n,i)=>document.querySelector(`[data-a=n${i+1}]`).setAttribute('aria-label',`Function button ${i+1}: ${n.replace('\n',' ').replace('▲','up').replace('▼','down')||'no function'}`));
 $('#s').innerHTML=msg||'<b>Status screen</b>Press SETUP to open the menu, or one of the buttons below the dials to go straight to a menu.';
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify(s))}},'*')}catch(e){}}
function go(g){const [m,p,r,k]=g.split('|');if(m=='status'){stat();s.sp=+p||0;msg=SP[s.sp];draw();return}if(m=='knob'){stat();if(p in L.K1)s.k1=+p;msg=`<b>${L.K1[s.k1]}</b>${KN[L.K1[s.k1]]}`;draw();return}if(m=='knob2'){stat();s.k2=+p;msg=`<b>${L.K2[s.k2]}</b>${KN[L.K2[s.k2]]}`;draw();return}if(m=='menu'){fresh();s.scr='menu';s.cur=0;msg=menuMsg();draw();return}const i=ix(m);if(i<0)return;open(i,+p||0,+r||0);const e=row().c.find(x=>x[0]==k);if(e)msg=info(e);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* keep a dial turned */
let rep;const stop=()=>clearTimeout(rep);document.addEventListener('pointerdown',e=>{const a=e.target.closest('.d [data-a]')?.dataset.a;stop();if(a?.[0]=='f'){const f=()=>{act(a);rep=setTimeout(f,60)};rep=setTimeout(f,450)}});for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,stop);
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
window.__sim={s,act,go,msg:()=>msg};draw();document.fonts?.ready.then(draw)})();
