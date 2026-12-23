/* The practice panel of the AW-RP200: what each touch, button, dial and switch does (manual pages 27 to 33, 48 to 69, 84 to 117). */
(()=>{const $=q=>document.querySelector(q),L=RP2_LCD,s=L.S0(),c=$('canvas').getContext('2d'),esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);
Object.assign(s,{mode:1,A:1,B:2,pA:1,mA:1,sh:'',held:0});let msg='',mark=-1;
const DEP='What you can choose here depends on the camera, and the manual gives no list. This copy leaves it as it is.',NAME=['PAINT','CAMERA SETTING','RP MENU','PMEM/TMEM/MACRO','CONNECT'];
$('#g').innerHTML=NAME.map((n,i)=>`<button data-a="g${i}">${n.replace(/\//g,'/<wbr>')}</button>`).join('')+'<button data-a="vid">VIDEO/<wbr>WFM</button><button class="h" data-a="up" aria-label="Up button">▲</button><button class="h" data-a="dn" aria-label="Down button">▼</button>';
$('#f').innerHTML=[1,2,3,4].map(n=>`<div class="d"><b>F${n}</b><button data-a="f${n}-" aria-label="Turn F${n} left">↺</button><button data-a="f${n}+" aria-label="Turn F${n} right">↻</button><button data-a="p${n}">Press</button></div>`).join('');
$('#c').innerHTML=Object.keys(L.SC).map(n=>`<button data-a="sc:${n}">${n}</button>`).join('');
$('#mo').innerHTML=[1,2,3,4,5].map(n=>`<button data-a="mode${n}">MODE ${n}</button>`).join('');
const mt=()=>L.menu(s)[0].replace('\n',' '),lst=o=>Array.isArray(o),inf=(it,x='')=>`<b>${esc(it[0])}</b>${esc(it[2])}${x?' '+x:''}`;
const st=()=>{s.scr='status';s.view='status';s.held=0;mark=-1};
function openG(g,m=0){s.scr='menu';s.g=g;s.m=m;s.tp=Math.floor(m/10);s.row=0;s.rp=0;s.held=0;mark=-1;const k=L.kind(s);msg=`<b>${esc(NAME[g])}: ${esc(mt())}</b>`+(k=='pre'?'Touch a number to recall a preset. Press F1 and touch a number to store one, press F4 and touch a number to delete one.':k=='mac'?'Touch a number to run a macro. F2 cancels it.':L.rows(s)?'Touch a setting or press ▲ and ▼ for a row, then turn the dial below the column. The list below the screen says what each setting does.':'The settings of this menu are in the list below the screen.')}
/* change one setting */
function set(g,m,i,v){const it=L.item(g,m,i);s.v[L.key(g,m,i)]=v;
 if(g==4&&m==0){const n=+L.val(s,0,4,0).slice(3),w=(n,v)=>n<=16?s.v[L.key(4,0,n+1)]=v:s.v['cam'+n]=v;if(i==0)s.v[L.key(4,0,1)]=L.con(s,n);else if(i==1){if(v=='SERIAL'&&n>3){s.v[L.key(4,0,1)]=L.con(s,n);return ' SERIAL is only for cameras 1 to 3.'}w(n,v)}else if(i-1==n)s.v[L.key(4,0,1)]=v}
 if(g==1&&(m==8)&&i==0||g==2&&m==10&&i==0){s.v[L.key(g,m,4)]=v=='LOAD'?'XXXX':''}
 if(/^(NO|YES)$/.test(v)&&v=='YES'&&lst(it[3])&&it[3].length==2&&it[3][0]=='NO'){
  if(it[0]=='EXECUTE'&&(g==1||g==2)){const mo=L.val(s,0),cam=g==1;s.pop={q:(mo=='LOAD'?`Load ${cam?'Camera':L.val(s,1)} data\nfrom USB drive?`:mo=='FORMAT'?'FORMAT':`Save ${cam?'Camera':L.val(s,1)} data\nto USB drive?`),b:['No','Yes'],k:'usb',key:L.key(g,m,i)};if(mo=='FORMAT'){s.pop=null;s.v[L.key(g,m,i)]='NO';return ' The stick would be emptied. The manual does not picture the question for FORMAT.'}return ' Touch No or Yes on the screen.'}
  s.v[L.key(g,m,i)]='NO';return ' YES carries it out. In this copy it goes straight back to NO.'}
 if(lst(it[3])&&/NOT EXECUTED|^NONE$/.test(it[3][0])&&/GROUP CAM|AUTO IP/.test(RP2[NAME[g]].m[m][0].replace('\n',' '))&&v!=it[3][0]&&it[0]!='AUTO SET'){s.v[L.key(g,m,i)]=it[3][0];return ` ${v} carries it out. In this copy it goes back to ${it[3][0]}.`}
 return ''}
function step(g,m,i,d,q=0){const it=L.item(g,m,i),o=it[3],cur=L.val(s,i,g,m);let nv,x='';mark=i;
 if(o=='ro'||o=='grid'){msg=inf(it);return}if(o=='push'){msg=inf(it,'Press the dial to do it.');return}
 if(o===0){msg=inf(it,DEP);return}
 if(o=='cam'){nv=d>0?'ON':'OFF';if(cur==nv){msg=inf(it);return}}
 else if(o=='ip'){const p=cur.split('.');p[q]=String(Math.max(0,Math.min(255,+p[q]+d)));nv=p.join('.')}
 else if(lst(o)){const k=o.indexOf(cur);nv=o[Math.max(0,Math.min(o.length-1,k<0?0:k+d))]}
 else nv=String(cur===''||isNaN(cur)?o.r[0]:Math.max(o.r[0],Math.min(o.r[1],+cur+d)));
 if(nv!=cur)x=set(g,m,i,nv);msg=inf(it,esc(x.trim()))}
const page=(k,d)=>{const n=L.pages(s,k);s.p[k]=Math.max(0,Math.min(n-1,s.p[k]+d));msg=`<b>Page ${s.p[k]+1} of ${n}</b>`+(k=='cam'?'Touch a camera to choose it.':k=='pre'?'Touch a preset to recall it.':'Touch a macro to run it.')};
/* cameras, presets and macros */
function cam(n){const t=L.con(s,n);if(t=='NO ASSIGN'){msg=`<b>Camera ${n}</b>This camera is on NO ASSIGN, so you cannot choose it. Connect it first in CONNECT, CONNECT SETTING.`;return}s.cam=n;const g=Math.ceil(n/10);
 if(s.mode==1&&s.A!=g&&s.B!=g||s.mode!=1&&s.A!=g)s.A=g;msg=`<b>Camera ${n}</b>The controller now works camera ${n}.`}
function pre(n,op){const h=s.preReg.includes(n);op=op||(s.sc=='PMEM'?s.op:'RECALL');
 if(op=='STORE'){if(h&&L.val(s,12,3,3)=='NO OVERWRITE'){msg=`<b>Preset ${n}</b>STORE MODE is on NO OVERWRITE, so a preset in use stays as it is.`;return}if(!h)s.preReg.push(n);msg=`<b>Preset ${n}</b>The position and look of camera ${s.cam} are stored.`}
 else if(op=='DELETE'){s.preReg=s.preReg.filter(x=>x!=n);if(s.pre==n)s.pre=0;msg=`<b>Preset ${n}</b>Deleted, the number is empty again.`}
 else if(h||L.val(s,13,3,3)=='ANY NUMBER'){s.pre=n;msg=`<b>Preset ${n}</b>Camera ${s.cam} goes to preset ${n}.`+(h?'':' It is empty in this controller, but RECALL MODE is on ANY NUMBER.')}else msg=`<b>Preset ${n}</b>This number is empty. Store something in it first.`}
function mac(n){if(!s.macReg.includes(n)){msg=`<b>Macro ${n}</b>This number is empty. You write macros on the web page of the controller, under Macro Edit.`;return}
 if(s.mac==n){s.mac=0;msg=`<b>Macro ${n}</b>Stopped.`}else{s.mac=n;msg=`<b>Macro ${n}</b>The macro runs. When it ends the button goes back to its normal colour. Press the switch again, or CANCEL, to stop it.`}}
/* F dials */
function dial(q,d){if(s.pop){msg='Answer the question on the screen first.';return}
 const k=L.kind(s);if(k){if(q==3)return page(k,d);if(k=='pre'&&q==0)return step(3,3,1,d);if(k=='pre'&&q==1){s.su=d>0?'TIME':'STEP';msg='<b>SPEED UNIT</b>STEP moves at a set speed, TIME takes a set time. It works with MODE on CAMERA.';return}msg=k=='pre'&&q==2?'<b>SPEED</b>Shows the speed or the time to the preset.':`Nothing on F${q+1} here.`;return}
 if(s.scr=='menu'){const R=L.rows(s);if(!R){msg='The manual does not show where each setting of this menu stands. Use the list below the screen.';return}const e=(R[s.row]||[]).find(([i,co,sp])=>q>=co&&q<co+sp);
  if(!e){msg=s.g==4&&s.m==0&&s.row>4?'Choose this camera with CAM SEL in row 1.':`Nothing on F${q+1} in this row.`;return}return step(s.g,s.m,e[0],d,q)}
 if(s.scr=='video'&&s.vp==1){const i=[0,1,4][q];if(i==null){msg='Nothing on F4 here.';return}if(i==0)return step(1,4,0,d);const o=['YL','G','MG'],kk=L.key(1,4,i),n=o[Math.max(0,Math.min(2,o.indexOf(s.v[kk]||'YL')+d))];s.v[kk]=n;msg=inf(L.item(1,4,i),{YL:'Yellow frame.',G:'Green frame.',MG:'Magenta frame.'}[n]);return}
 const [n,v,...o]=L.bar(s)[q];if(!n){msg=`Nothing on F${q+1} here.`;return}
 if(n=='PAGE SWITCHING'){if(s.scr=='status'){s.pg=Math.max(1,Math.min(4,s.pg+d))}msg='<b>PAGE SWITCHING</b>Changes the page of the status screen.';return}
 if(/OP(ERATION)? MODE$/.test(n)&&n!='ZOOM OP MODE'){const a=['RECALL','STORE','DELETE'];s.op=a[Math.max(0,Math.min(2,a.indexOf(s.op)+d))];msg=`<b>OPERATION MODE: ${s.op}</b>What the preset switches do in modes 2 and 3 while PMEM is lit.`;return}
 if(n=='SCENE'){msg=inf(L.item(0,0,0),DEP);return}
 if(o.length)return step(o[0],o[1],o[2],d);
 let it=null;for(const g in RP2)for(const m of RP2[g].m)it=it||m[2].find(x=>x[0]==n);msg=`<b>${esc(n)}</b>${it?esc(it[2]):''} ${DEP}`}
const isHold=()=>L.kind(s)=='pre'&&s.scr=='menu';
function push(q){if(isHold()&&(q==0||q==3)){s.held=s.held==q+1?0:q+1;msg=s.held?`<b>F${q+1} is held down</b>Now touch a number to ${q?'delete':'store'} it.`:`F${q+1} is released.`;return}
 if(L.kind(s)=='mac'&&q==1){s.mac=0;msg='<b>CANCEL</b>Stops the running macro.';return}
 if(s.scr=='menu'&&L.rows(s)){const e=(L.rows(s)[s.row]||[]).find(([i,co,sp])=>q>=co&&q<co+sp);if(e){const it=L.menu(s)[2][e[0]];msg=inf(it,it[3]=='push'?'Done.':'');mark=e[0];return}}
 msg=`The manual gives no job for pressing F${q+1} here.`}
function rowmove(d){const R=L.rows(s);if(!R){msg='The settings of this menu are in the list below the screen.';return}const n=Math.max(0,Math.min(R.length-1,s.row+d));s.row=n;s.rp=Math.floor(n/5);const e=R[n][0];if(e){mark=e[0];msg=inf(L.menu(s)[2][e[0]])}}
/* multi select switches */
function sw(i){const m=s.mode,n=i%10+1;if(s.sh=='A'||s.sh=='B'&&m==1){if(s.sh=='A')s.A=i+1;else s.B=i+1;msg=`<b>Camera group G${i+1}</b>Cameras ${i*10+1} to ${i*10+10}. Release SHIFT ${s.sh} to see them.`;return}
 if(s.sh=='B'&&i>9){if(m==3)s.pA=n;else s.mA=n;msg=`<b>${m==3?'Preset':'Macro'} group G${n}</b>${m==3?'Presets':'Macros'} ${n*10-9} to ${n*10}. Release SHIFT B to see them.`;return}
 if(m==2)return pre(s.p2*20+i+1);if(m==4)return mac(s.p4*20+i+1);if(i<10)return cam((s.A-1)*10+n);if(m==1)return cam((s.B-1)*10+n);m==3?pre((s.pA-1)*10+n):mac((s.mA-1)*10+n)}
s.p2=0;s.p4=0;
function lab(i){const m=s.mode,n=i%10+1,C=n=>['C'+n,s.cam==n?'cs':L.con(s,n)=='NO ASSIGN'?'':'on'],P=n=>['P'+n,s.pre==n?'ys':s.preReg.includes(n)?'pr':''],K=n=>['M'+n,s.mac==n?'ys':s.macReg.includes(n)?'ma':''];
 if(s.sh=='A'||s.sh=='B'&&m==1)return ['G'+(i+1),'gr',(s.sh=='A'?s.A:s.B)==i+1];if(s.sh=='B'&&i>9)return ['G'+n,'gr',(m==3?s.pA:s.mA)==n];
 if(m==2)return P(s.p2*20+i+1);if(m==4)return K(s.p4*20+i+1);if(i<10)return C((s.A-1)*10+n);return m==1?C((s.B-1)*10+n):m==3?P((s.pA-1)*10+n):K((s.mA-1)*10+n)}
const MODES=['20 cameras, in two groups of 10','20 presets of the chosen camera','10 cameras above, 10 presets below','20 macros','10 cameras above, 10 macros below'];
const VP=['','<b>Whole picture</b>The dials set the crop. With manual focus, touch the picture to focus there.','<b>Lens values, picture and waveform</b>Touch the waveform to change between RGB and YCbCr.','<b>Lens values and large waveform</b>Touch it to change between RGB and YCbCr.','<b>Lens values, picture and vectorscope</b>','<b>Lens values, waveform and vectorscope</b>'];
const VW={status:'<b>Status screen</b>▲ and ▼ change to the cameras, presets and macros.',cam:'<b>Cameras</b>Touch a camera to choose it. F4 turns the pages.',pre:'<b>Presets</b>Touch a preset to recall it. F4 turns the pages.',mac:'<b>Macros</b>Touch a macro to run it. F4 turns the pages.'};
function act(a){const n=+a.replace(/^\D+/,'');
 if(s.pop&&!a.startsWith('pop')){if(!/^(g\d|vid)$/.test(a)){msg='Answer the question on the screen first.';return draw()}s.v[s.pop.key]='NO';s.pop=null}
 if(a.startsWith('pop:')){const y=n==1;s.v[s.pop.key]='NO';s.pop=null;msg=y?'<b>Yes</b>The controller works with the USB stick. This copy has no stick, so nothing is saved.':'<b>No</b>Nothing happens.'}
 else if(/^g\d$/.test(a)){if(s.scr=='menu'&&s.g==n){st();msg=VW.status}else openG(n)}
 else if(a=='vid'){if(s.scr=='video'){st();msg=VW.status}else{s.scr='video';mark=-1;msg=VP[s.vp]}}
 else if(a=='up'||a=='dn'){const d=a=='up'?-1:1;if(s.scr=='menu'){const k=L.kind(s);k?msg='The grid turns its pages with F4 or the page buttons.':rowmove(d)}else if(s.scr=='video'){s.vp=(s.vp+d+4)%5+1;msg=VP[s.vp]}else{const o=['status','cam','pre','mac'];s.view=o[(o.indexOf(s.view)+d+4)%4];msg=VW[s.view]}}
 else if(/^f\d/.test(a))dial(+a[1]-1,a[2]=='+'?1:-1);else if(/^p\d/.test(a))push(+a[1]-1);
 else if(a.startsWith('sc:')){const k=a.slice(3);s.sc=s.sc==k?'':k;if(s.scr=='menu')st();s.view='status';msg=s.sc?`<b>${esc(k)}</b>F1 to F4 now work: ${L.SC[k].join(', ')}. Press the button again to go back.`:'The dials are back to their own functions.'}
 else if(/^mode/.test(a)){s.mode=n;s.sh='';msg=`<b>Mode ${n}</b>The switches now show ${MODES[n-1]}.`}
 else if(a=='shA'||a=='shB'){const x=a[2];if(s.mode==2||s.mode==4){const k=s.mode==2?'p2':'p4';s[k]=Math.max(0,Math.min(4,s[k]+(x=='A'?-1:1)));msg=`<b>Page ${s[k]+1} of 5</b>${s.mode==2?'Presets':'Macros'} ${s[k]*20+1} to ${s[k]*20+20}.`}else{s.sh=s.sh==x?'':x;msg=s.sh?`<b>SHIFT ${x} is held down</b>Choose a ${x=='A'||s.mode==1?'camera':s.mode==3?'preset':'macro'} group. Press SHIFT ${x} again here to release it.`:`SHIFT ${x} is released.`}}
 else if(/^sw/.test(a))sw(n);
 else if(a.startsWith('lay:')){s.lay=n;s.p={cam:0,pre:0,mac:0};msg=`The screen shows ${n} at once.`}
 else if(/^gp/.test(a)){const k=L.kind(s);if(a=='gp+'||a=='gp-')page(k,a=='gp+'?1:-1);else page(k,n-s.p[k])}
 else if(/^pg/.test(a)){s.pg=a=='pg+'?Math.min(4,s.pg+1):a=='pg-'?Math.max(1,s.pg-1):n;msg=`<b>Status page ${s.pg}</b>`+['Gain, shutter, colour temperature, ND and black level, with the values of red, green and blue.','The same values, and what the joystick, rockers and dials work.','The same values, and the state of automatic tracking.','The user buttons. Touch one to use it.'][s.pg-1]}
 else if(a.startsWith('cam:'))cam(n);else if(a.startsWith('pre:')){pre(n,s.scr=='menu'&&s.held?(s.held==1?'STORE':'DELETE'):'RECALL')}else if(a.startsWith('mac:'))mac(n);
 else if(a.startsWith('u:')){const v=L.val(s,n,2,1);msg=`<b>${n==10?'STICK BTN':'USER '+(n+1)}: ${esc(v)}</b>`+(v=='NONE'?'Nothing is on this button.':'The controller carries out this function.')+' You choose the function in RP MENU, USER ASSIGN.'}
 else if(/^m:/.test(a)){openG(s.g,n)}
 else if(a=='tp+'||a=='tp-'){const np=Math.ceil(RP2[NAME[s.g]].m.length/10);s.tp=Math.max(0,Math.min(np-1,s.tp+(a=='tp+'?1:-1)));msg=np>1?`Menu page ${s.tp+1} of ${np}.`:'This group has one page of menus.'}
 else if(a=='rp+'||a=='rp-'){const np=L.rpages(s);s.rp=Math.max(0,Math.min(np-1,s.rp+(a=='rp+'?1:-1)));const R=L.rows(s);if(R&&R[s.rp*5]){s.row=s.rp*5}msg=np>1?`Page ${s.rp+1} of ${np}.`+(s.g==2&&s.m==0&&s.rp?' The manual does not picture this page. TALLY DISP and SER BAUD RATE are in the list below.':''):'There is only one page of settings.'}
 else if(a.startsWith('r:')){const [,r,i]=a.split(':');s.row=+r;mark=+i;msg=inf(L.menu(s)[2][mark],'Turn the dial below it.')}
 else if(a=='otaf')msg='<b>One touch autofocus</b>With manual focus, the camera focuses on the spot that you touch.';
 else if(a=='wfm'){s.wfm=s.wfm=='RGB'?'YCbCr':'RGB';msg=`<b>Waveform: ${s.wfm}</b>Touch it again to change back.`}
 else if(/^[+-]:/.test(a))step(s.g,s.m,n,a[0]=='+'?1:-1);
 draw()}
const paint=()=>L.draw(c,1000,600,s);let sig='',ls='';
function list(){const on=s.scr=='menu'&&!L.kind(s);$('#li').hidden=!on;if(!on){ls='';return}
 const M=L.menu(s),k=s.g+'|'+s.m;$('#lh').textContent='Settings in '+mt();
 $('#n').textContent=L.rows(s)?(s.g==2&&s.m==0?'The names on the pictured screen differ a little from the list in the manual: LED LEVEL reads LED BRIGHTNESS, LCD LEVEL reads LCD BRIGHTNESS, MULTI-SEL LEVEL reads M-SEL SW BRT, CAM LOCK MODE reads CAM SEL/LK LINK. This copy uses the names from the list.':''):'The manual does not picture where each of these stands on the screen, so the rows there stay empty. Work them here.';
 if(k!=ls){ls=k;$('#i').innerHTML=M[2].map((it,i)=>{const o=it[3];let u;if(o==0&&o!=='')u='<span class="no">Depends on the camera</span>';else if(o=='ro'||o=='grid')u='<output></output>';else if(o=='push')u=`<button data-p="${i}">Press</button>`;else if(lst(o))u=`<select data-i="${i}" aria-label="${esc(it[0])}">${it[1]===''?'<option value="">–</option>':''}${o.map(v=>`<option>${esc(v)}</option>`).join('')}</select>`;else if(o=='cam')u=`<button data-a="-:${i}">OFF</button><button data-a="+:${i}">ON</button>`;else if(o=='ip')u=[0,1,2,3].map(q=>`<input inputmode="numeric" data-i="${i}" data-q="${q}" aria-label="${esc(it[0])} part ${q+1}">`).join('');else u=`<button data-a="-:${i}" aria-label="${esc(it[0])} down">−</button><output></output><button data-a="+:${i}" aria-label="${esc(it[0])} up">+</button>`;
  return `<div class="r" data-r="${i}"><div><b>${esc(it[0])}</b><p>${esc(it[2])}${o&&o.r?` From ${o.r[0]} to ${o.r[1]}.`:''}</p></div><div>${u}</div></div>`}).join('')}
 document.querySelectorAll('.r').forEach(r=>{const i=+r.dataset.r,v=L.val(s,i),o=r.querySelector('output'),q=r.querySelector('select');r.classList.toggle('now',i==mark);if(o)o.textContent=v||'–';if(q)q.value=v;r.querySelectorAll('input').forEach((n,j)=>n.value=v.split('.')[j]);if(M[2][i][3]=='cam')r.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent==v))})}
document.addEventListener('change',e=>{const d=e.target.dataset;if(!d||d.i==null)return;const i=+d.i,it=L.menu(s)[2][i];mark=i;let v=e.target.value,x='';if(d.q!=null){const p=L.val(s,i).split('.');if(/^\d{1,3}$/.test(v)&&+v<256)p[d.q]=String(+v);v=p.join('.')}if(v)x=set(s.g,s.m,i,v);msg=inf(it,esc(x.trim()));draw()});
document.addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){const it=L.menu(s)[2][+p.dataset.p];mark=+p.dataset.p;msg=inf(it,'Done.');return draw()}const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
function draw(){paint();const A=L.hits(s),g=JSON.stringify(A);
 if(g!=sig){const had=document.activeElement?.dataset?.a;sig=g;$('#t').innerHTML=A.map(([x,y,w,h,a,n])=>`<button data-a="${esc(a)}" aria-label="${esc(n)}" style="left:${x/10}%;top:${y/6}%;width:${w/10}%;height:${h/6}%"></button>`).join('');if(had)[...document.querySelectorAll('#t [data-a]')].find(b=>b.dataset.a==had)?.focus({preventScroll:true})}
 $('#x').innerHTML=[...Array(20)].map((_,i)=>{const [t,k,p]=lab(i);return `<button data-a="sw${i}" class="${k||''}"${p!=null?` aria-pressed="${!!p}"`:''}>${t}</button>`}).join('');
 const P=(a,v)=>document.querySelectorAll('[data-a]').forEach(b=>b.dataset.a==a&&b.setAttribute('aria-pressed',!!v));
 for(let i=0;i<5;i++){P('g'+i,s.scr=='menu'&&s.g==i);P('mode'+(i+1),s.mode==i+1)}P('vid',s.scr=='video');P('shA',s.sh=='A');P('shB',s.sh=='B');P('p1',s.held==1);P('p4',s.held==4);for(const k in L.SC)P('sc:'+k,s.sc==k);
 list();$('#s').innerHTML=msg||VW.status+' The values are the examples from the manual.';
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify(s))}},'*')}catch(e){}}
/* go: g|m|i a setting, status|n a status page, view|cam, video|n, mode|n, short|NAME */
function go(q){const [g,m,i]=q.split('|');s.pop=null;s.sh='';if(g=='status'){st();s.sc='';act('pg:'+m);return}if(g=='view'){st();s.view=m;msg=VW[m];return draw()}if(g=='video'){s.scr='video';s.vp=+m;msg=VP[s.vp];return draw()}if(g=='mode')return act('mode'+m);if(g=='short'){st();s.sc='';return act('sc:'+m)}
 if(!RP2[NAME[+g]]?.m[+m])return;openG(+g,+m);if(i!=null&&L.menu(s)[2][+i]){mark=+i;const R=L.rows(s);if(R){const r=R.findIndex(r=>r.some(e=>e[0]==mark));if(r>=0){s.row=r;s.rp=Math.floor(r/5)}}msg=inf(L.menu(s)[2][mark])}draw()}
let rep;const stop=()=>clearTimeout(rep);document.addEventListener('pointerdown',e=>{const a=e.target.closest('.d [data-a],.r [data-a]')?.dataset.a;stop();if(a&&/^(f\d|[+-]:)/.test(a)){const f=()=>{act(a);rep=setTimeout(f,60)};rep=setTimeout(f,450)}});for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,stop);
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
window.__sim={s,act,go,msg:()=>msg};draw();document.fonts?.ready.then(draw)})();
