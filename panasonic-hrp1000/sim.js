/* The practice panel: what the MENU dials and the buttons round the display do. */
(()=>{const $=q=>document.querySelector(q),L=ROP_LCD,M=ROP1000,s=L.S0(),c=$('canvas').getContext('2d'),esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);let msg='';
const B=(n,a,l,x='')=>`<button data-a="${a}"${l?` aria-label="${esc(l)}"`:''}${x}>${n}</button>`,ix=n=>M.findIndex(m=>m.n==n),RS='ROP SETTING';
$('#n').innerHTML=[1,2,3,4,5].map(i=>B(i,'b'+i,'Button '+i)).join('')+B('CONTROL / MODE','cm','',' class="w"')+B('ASSIGN STATUS','as','',' class="w"');
$('#f').innerHTML=[1,2,3,4].map(i=>`<div class="d"><b>MENU dial ${i}</b>${B('↺',`f${i}-`,`Turn dial ${i} left`)}${B('↻',`f${i}+`,`Turn dial ${i} right`)}${B('Press','p'+i,`Press dial ${i}`)}</div>`).join('');
$('#k').innerHTML=B('EXIT','exit')+B('UNDO','undo','',' id="undo"')+B('MENU','menu');
const TO={PAINT:'PAINT SWITCH',SHUT:'SHUTTER SPEED','B.SHD':'BLACK SHADING',PED:'PEDESTAL','H.CHRM':'HD CHROMA','U.CHRM':'UHD CHROMA',GAIN:'RGB GAIN',TEMP:'COLOR TEMP',ECC:'ECC','TEMP U':'CAM USER SW TEMP','W.SHD':'WHITE SHADING',FLARE:'FLARE',GAMMA:'GAMMA','B.GAM':'BLACK GAMMA',KNEE:'KNEE','W.CLIP':'WHITE CLIP',DRS:'DRS','HD.D':'HD DETAIL','UHD.D':'UHD DETAIL','SD.D':'SD DETAIL','HD S.DTL':'HD SKIN TONE DTL','UHD S.DTL':'UHD SKIN TONE DTL',MATRIX:'LINEAR MATRIX','C.CORR':'COLOR CORRECTION','S.CORR':'SKIN CORRECTION',DNR:'DNR','S.SEL':'SHUTTER SELECT',REF:'REFERENCE','A.IRIS':'AUTO IRIS SETTING','HDR PAINT':'HDR-PAINT'};
const row=()=>M[s.m].pg[s.pg][s.row],cellAt=q=>row().c.find(e=>q>=e[0]&&q<e[0]+e[1]),fresh=()=>{s.tmp=null;s.un=null},info=e=>`<b>${esc(e[3].replace(/ (store|in the memory)$/,''))}</b>${esc(e[5])}`;
const rowMsg=()=>`<b>${esc(M[s.m].no+' '+M[s.m].n)}, page ${s.pg+1} of ${M[s.m].pg.length}</b>The yellow frame shows the row that dials 1 to 3 work on. Turn the dial in the same place as the setting. Dial 4 moves the frame.`,menuMsg=()=>`<b>MENU</b>Turn dial 4 to move the frame and press it to open ${esc(M[s.cur].no+' '+M[s.cur].n)}.`;
function open(m,pg=0,r=0){fresh();s.scr='items';s.m=s.cur=m;s.pg=pg;s.row=r;msg=rowMsg()}
const stat=()=>{fresh();s.scr='status';msg='<b>Status screen</b>It shows while the menu is closed. Turn dial 4 to change the upper part.'};
const n=(a,b)=>Array.from({length:b},(_,i)=>a+(i+1));
function opts(e){const m=M[s.m].n;let o=e[6];
 if(m=='SD CARD STORE'&&e[3]=='FILE NUMBER')o={SCENE:n('',8),USER:n('',3),LENS:n('',32),REF:n('',3)}[L.get(s,m,'FILE SELECT')]||null;
 if(m=='SD CARD LOAD'&&e[3]=='PUT FILE')o={SCENE:[...n('SCENE',8),'EXT1','EXT2'],USER:n('USER',3),LENS:n('LENS',32),REF:n('REF',3)}[L.get(s,m,'FILE SELECT')]||null;
 if(o?.cam!=null)o=n('CAM',99);return o}
const why=e=>/^SD CARD/.test(M[s.m].n)?'For this kind of file there is nothing to choose.':/NO\?/.test(e[4])?'The manual shows only NO? here and does not picture the other choices.':+M[s.m].no<34||+M[s.m].no>40?'The choices depend on the connected camera or CCU. The manual of the panel does not list them, so it stays as it is in the picture.':'The manual does not list the choices.';
function move(d){let p=s.pg,r=s.row+d;const P=M[s.m].pg;if(r<0){p--;r=(P[p]?.length||1)-1}else if(r>=P[p].length){p++;r=0}if(!P[p]){msg=d>0?'This is the last row.':'This is the first row.';return}fresh();s.pg=p;s.row=r;msg=rowMsg()}
function turn(q,d){
 if(q==3){if(s.scr=='status'){s.sp=(s.sp+d+4)%4;msg=SP[s.sp]}else if(s.scr=='menu'){const c=s.cur+d;if(c<0||c>=M.length)msg=d>0?'This is the last menu.':'This is the first menu.';else{s.cur=c;msg=menuMsg()}}
  else if(s.scr=='items')move(d);else if(s.scr=='files'){const f=s.fi+d;if(f<0||f>5)msg=d>0?'This is the last file.':'This is the first file.';else{msg=s.fi==2&&f==3?'<b>Files on the card</b>The manual has no picture of page 3, so the practice screen goes on with page 4.':fileMsg;s.fi=f}}else msg='The dial has no function on this screen.';return}
 if(s.scr!='items'){msg='Dials 1 to 3 work when a menu with settings is open. Press MENU first.';return}
 const e=cellAt(q);if(!e){msg=`There is nothing above dial ${q+1} in this row.`;return}const f=e[7],o=opts(e),k=L.key(s,e[0]);msg=info(e);
 if(f.i){if(!/Shows|Display only/.test(e[5]))msg+=' Display only.';return}if(f.t){msg+=' The dial works directly here, no value appears.';return}if(f.x==2||e[4]=='(push)'||e[3]=='GET FILE'){msg+=' Press the dial.';return}if(f.b){msg+=' The manual does not list the characters, so it cannot be practised here.';return}
 if(!o){msg+=' '+why(e);return}const cur=String(L.val(s,e,s.row));let v;if(Array.isArray(o)){const i=o.indexOf(cur);v=i<0?o[0]:o[Math.max(0,Math.min(o.length-1,i+d))]}else{const [a,b,z]=o.r;v=Math.max(a,Math.min(b,Math.round((+cur+d*z)*10)/10)).toFixed(z<1?1:0)}
 if(v==cur){msg+=' This is the last value.';return}
 if(v=='YES?'){msg+=' On the panel YES? starts it. In this practice screen nothing is done, and it stays on NO?.';return}
 if(f.x==1){(s.tmp??={})[k]=v;msg+=' Press the dial to confirm.';return}
 if(!s.un||s.un.k!=k)s.un={k,o:s.v[k]};s.v[k]=v;msg+=' UNDO brings the old value back.';
 if(e[3]=='PRI.MEM')for(const c of [...M[s.m].pg[1][1].c,...M[s.m].pg[1][2].c]){const m=s.mem?.[v],r=c[3].startsWith('COLOR')?1:2,kk=[s.m,1,r,c[0]].join('.');s.v[kk]=m?m[r==1?0:c[0]+1]:c[4]}
 if(e[3]=='FILE SELECT'){const m=M[s.m].n;delete s.v[L.loc(m,m=='SD CARD STORE'?'FILE NUMBER':'PUT FILE').k];if(m=='SD CARD LOAD')delete s.v[L.loc(m,'GET FILE').k]}}
const fileMsg='<b>Files on the card</b>Turn dial 4 to a file and press it. The names and dates are the ones in the manual.';
function press(q){
 if(q==3){if(s.scr=='menu'){open(s.cur);return}if(s.scr=='files'){s.v[L.loc('SD CARD LOAD','GET FILE').k]='FILE NAME '+(s.fi<3?s.fi+1:s.fi+4);s.scr='items';msg='<b>GET FILE</b>The file is chosen. Choose PUT FILE if it is needed, then EXECUTE.';return}msg=s.scr=='items'?'Dial 4 only moves the frame in this screen.':'Turn dial 4 to change the upper part of the status screen.';return}
 if(s.scr!='items'){msg='Pressing dials 1 to 3 works in a menu with settings.';return}const e=cellAt(q);if(!e){msg=`There is nothing above dial ${q+1} in this row.`;return}const f=e[7],k=L.key(s,e[0]),m=M[s.m].n;msg=info(e);
 if(e[3]=='GET FILE'){s.scr='files';s.fi=0;msg=fileMsg;return}
 if(e[3]=='PRI.MEM store'){const v=L.val(s,e,s.row),g=x=>L.get(s,'ECC',x);(s.mem??={})[v]=[g('COLOR TEMP'),g('GAIN R'),g('AXIS G'),g('GAIN B')];s.v[k]=v;s.tmp=null;msg+=` The values are stored in memory ${v}.`;return}
 if(s.tmp&&k in s.tmp){const v=s.tmp[k];if(m=='CONNECT SETTING'&&/^Serial/.test(v)){const has=n('CAM',99).find(q=>'CONNECT MODE '+q!=e[3]&&/^Serial/.test(L.get(s,m,'CONNECT MODE '+q)));if(has){delete s.tmp[k];msg=`<b>Not possible</b>${has} uses the serial connection already, and only one camera can.`;return}}s.v[k]=v;delete s.tmp[k];msg+=` ${esc(v)} is set.`;return}
 if(f.x==2||e[4]=='(push)'){msg+=/UPLOAD/.test(e[3])?' Stored.':' Done.';return}
 msg+=' Pressing does nothing more here.'}
const SP=['<b>OPT LEVEL</b>How strong the optical signal arrives at the camera and at the CCU.','<b>CAM INFO</b>The camera you work and its format.','<b>SCENE</b>The scene file, ND and CC filter, colour temperature and shutter.','<b>ASSIGN</b>G/L is the sync: NG not locked, EXT locked to an outside signal, INT the internal one. DRS shows the dynamic range stretcher.'];
function act(a){
 if(a=='menu'){if(s.scr=='status'||s.scr=='assign'){fresh();s.scr='menu';s.cur=0;msg=menuMsg()}else stat()}
 else if(a=='exit'){if(s.scr=='files'){s.scr='items';msg=rowMsg()}else if(s.scr=='items'){fresh();s.scr='menu';msg=menuMsg()}else if(s.scr=='menu')msg='EXIT goes back one level. The list of menus is the first level: press MENU to close it.';else msg='EXIT goes back one level in the menu.'}
 else if(a=='undo'){if(s.un){if(M[s.m].n=='RGB GAIN'&&s.row==0&&L.get(s,'RGB GAIN','GAIN ABS')=='ON')msg='UNDO is lit but does not work here while GAIN ABS is on.';else{s.un.o===undefined?delete s.v[s.un.k]:s.v[s.un.k]=s.un.o;s.un=null;msg='<b>UNDO</b>The value from before the change is back.'}}else msg='UNDO works only when it is lit, for the one setting that you are changing.'}
 else if(a=='as'){if(!/status|assign/.test(s.scr))msg='ASSIGN STATUS does not work while the menu is open. Close the menu first.';else{s.scr=s.scr=='assign'?'status':'assign';msg=s.scr=='assign'?'<b>Assign status screen</b>It shows what is on buttons 1 to 5 in both modes, on ASSIGN and on USER.':'<b>Status screen</b>'}}
 else if(a=='cm'){s.cm^=1;msg=s.cm?'<b>MODE</b>Buttons 1 to 5 now switch functions on and off.':'<b>CONTROL</b>Buttons 1 to 5 now open menus.'}
 else if(/^b\d/.test(a)){const i=+a[1]-1;if(s.cm){const f=L.mode(s,i),k=L.swk(f);if(/^(UP|DOWN)$/.test(f)){msg=`<b>${f}</b>It changes the page of the TOP MENU. The manual does not explain that name, so nothing changes here.`}else{const on=!L.isOn(s,f);k?s.v[k]=on?'ON':'OFF':s.on[f]=on;msg=`<b>${esc(f)}: ${on?'ON':'OFF'}</b>`+(k?'The light of this button works the other way round: it is lit while the function is off.':'The button is lit while the function is on.')}}
  else{const f=L.ctl(s,i);if(!TO[f])msg=`<b>${esc(f)}</b>The manual has no page for the menu of the SD skin tone detail.`;else{open(ix(TO[f]));msg=`<b>${esc(M[s.m].no+' '+TO[f])}</b>Button ${i+1} opens this menu. Change that in ROP SETTING.`}}}
 else if(/^f\d/.test(a))turn(+a[1]-1,a[2]=='+'?1:-1);else if(/^p\d/.test(a))press(+a[1]-1);draw()}
function draw(){L.draw(c,960,600,s);const P=(a,v)=>document.querySelector(`[data-a="${a}"]`)?.setAttribute('aria-pressed',!!v);P('menu',!/status|assign/.test(s.scr));P('undo',s.un);P('as',s.scr=='assign');P('cm',s.cm);
 $('#s').innerHTML=msg||'<b>Status screen</b>Press MENU to open the menu, or one of the buttons 1 to 5 to go straight to a menu.';
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify(s))}},'*')}catch(e){}}
function go(g){const [m,p,r,k]=g.split('|');if(m=='status'){stat();s.sp=+p||0;msg=SP[s.sp];draw();return}if(m=='assign'){fresh();s.scr='status';act('as');return}if(m=='menu'){fresh();s.scr='menu';s.cur=0;msg=menuMsg();draw();return}if(m=='files'){open(ix('SD CARD LOAD'));s.scr='files';s.fi=0;msg=fileMsg;draw();return}const i=ix(m);if(i<0)return;open(i,+p||0,+r||0);const e=row().c.find(x=>x[0]==k);if(e)msg=info(e);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* keep a dial turned */
let rep;const stop=()=>clearTimeout(rep);document.addEventListener('pointerdown',e=>{const a=e.target.closest('.d [data-a]')?.dataset.a;stop();if(a?.[0]=='f'){const f=()=>{act(a);rep=setTimeout(f,60)};rep=setTimeout(f,450)}});for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,stop);
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
window.__sim={s,act,go,msg:()=>msg};draw();document.fonts?.ready.then(draw)})();
