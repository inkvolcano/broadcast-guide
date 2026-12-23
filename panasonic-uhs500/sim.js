/* The practice display: what the menu buttons, the dials F1 to F5 and the number keys of the AV-UHS500 do (pages 22, 23, 28 to 30). */
(()=>{const $=q=>document.querySelector(q),U=UHS,s=U.S0(),cv=$('canvas'),c=cv.getContext('2d'),T=UHS_T,O=UHS_O,M=UHS_M,esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`);let msg='';
const MB=[['BKGD','CBGD'],['KEY1','CKEY'],['KEY2','KEY3'],['DSK1','DSK2'],['TIME','CAM'],['PRJ','SD Card'],['VMEM','MACRO'],['SHOT','EVENT'],['XPT','MV'],['IN','OUT'],['CONF','SYS']];
const B=(n,a,l)=>`<button data-a="${a}"${l?` aria-label="${l}"`:''}>${n}</button>`;
$('#mb').innerHTML=MB.map(([a,b],i)=>B(`${a}<small>${b}</small>`,'m'+i,`${a} ${b} menu`)).join('')+B('MENU<small>HOLD</small>','hold');
$('#db').innerHTML=B('MENU<small>MODE</small>','mode')+B('PICT','pict')+B('MENU<small>OFF</small>','off')+B('WFM<small>VECT</small>','wfm');
$('#nk').innerHTML=['7','8','9','-','C','4','5','6','.','','1','2','3','0','e'].map(k=>k===''?'<span></span>':B(k=='e'?'TAKE<small>ENTER</small>':k=='-'?'−/+':k,'k'+k,k=='-'?'Plus or minus':k=='C'?'C, undo':k=='.'?'Decimal point':'')).join('');
$('#f').innerHTML=[1,2,3,4,5].map(n=>`<div><b>F${n}</b>${B('↺',`f${n}-`,`Turn F${n} left`)}${B('↻',`f${n}+`,`Turn F${n} right`)}${n>1?`<span class="w g" style="grid-template-columns:1fr 1fr;display:grid">${B('Press','p'+n,`Press F${n}`)}${B('Hold','h'+n,`Hold F${n}`)}</span>`:B('Press','p1','Press F1').replace('<button','<button class="w"')}</div>`).join('');
$('#kb').innerHTML='<h2 style="grid-column:1/6;margin:0">Positioner and Z</h2>'+[['←','xl','left'],['↑','xu','up'],['↓','xd','down'],['→','xr','right'],['Press Z','xz','']].map(([n,a,l])=>B(n,a,l&&'Positioner '+l)).join('');
const R=()=>U.rows(s),row=()=>Math.min(s.last[s.g]||0,R().length-1),cell=k=>U.cell(s,R()[row()],k),K=k=>U.key(s,R()[row()],k),V=k=>U.val(s,R()[row()],k);
const sub=()=>{const [m,i]=R()[row()];return M[m][2][i]};
const see=()=>{const n=U.vis(s),r=row(),t=s.top[s.g]||0;s.top[s.g]=Math.max(0,Math.min(r<t?r:r>=t+n?r-n+1:t,R().length-n))};
const rng=p=>p[1]=='n'?`Range ${U.show(s,p,p[2][0])} to ${U.show(s,p,p[2][1])}.`:p[1]=='f'?`Range ${p[2][0]} to ${p[2][1]} frames.`:'';
const info=k=>{const p=cell(k);return `<b>${esc(sub()[0])}, ${esc(p[0])}</b>${esc(T[p[4]])} Page ${p[5]}.`};
const head=()=>`<b>${esc(U.title(s))}, ${esc(sub()[0])}</b>Turn F1 for another line. F2 to F5 work the four settings.`;
const CAM='This value comes from the connected camera. No camera is connected to this copy.';
const kmsg=()=>'<b>Keyboard screen</b>Move with the positioner, press Z to choose a character. F1 moves the text cursor, F2 changes capitals, F3 clears, F4 is OK, F5 cancels.';
const set=(k,v)=>{s.v[K(k)]=v};
function f(n,d){if(s.kb)return kf(n,d);if(s.view!='menu'){msg='The menu is off. Press MENU MODE or a menu button.';return}
 if(s.num){s.num=null}
 if(n==1){s.open=null;s.last[s.g]=Math.max(0,Math.min(R().length-1,row()+d));see();msg=head();return}
 const k=n-2,p=cell(k);if(!p){msg=`Nothing on F${n} in this line.`;return}if(U.locked(s)){msg='The System menu is locked. Set Lock to Off under Config, System Menu.';return}
 if(s.open&&s.open.k!=k)s.open=null;msg=info(k);
 if(p[1]=='l'){if(!s.open){msg+=` Press F${n} first to open the list.`;return}const L=O[p[2]],i=L.indexOf(V(k));set(k,L[Math.max(0,Math.min(L.length-1,i+d))]);if(p[0]=='Load')msg+='';see();return}
 if(p[1]=='n'){const [a,b,q]=p[2];let v=V(k);v=v===''||v=='−'?a:+v+d*10**-q;set(k,+Math.max(a,Math.min(b,v)).toFixed(q));msg+=' '+rng(p);return}
 if(p[1]=='f'){set(k,Math.max(p[2][0],Math.min(p[2][1],U.frames(s,V(k))+d)));msg+=' '+rng(p);return}
 if(p[1]=='c')msg+=' '+CAM;else if(p[1]=='s'||p[1]=='x')msg+=` Press F${n} for this one.`;else if(p[1]=='t'||p[1]=='i')msg+=` Press F${n} for the keyboard screen.`}
function press(n){if(s.kb)return kp(n);if(s.view!='menu'){msg='The menu is off. Press MENU MODE or a menu button.';return}
 if(n==1){msg=head();return}const k=n-2,p=cell(k);if(!p){msg=`Nothing on F${n} in this line.`;return}if(U.locked(s)){msg='The System menu is locked. Set Lock to Off under Config, System Menu.';return}msg=info(k);const was=s.open;s.open=null;
 if(p[1]=='l'){if(was&&was.k==k){msg=`<b>${esc(p[0])}</b>Now ${esc(V(k))}.`+(p[0]=='Load'?' The colour values themselves are not in the manual, so Hue, Sat and Lum stay as they are here.':'');return}s.open={r:row(),k};msg+=` Turn F${n} to choose, press it to close the list.`;return}
 if(p[1]=='s'){set(k,V(k)=='On'?'Off':'On');msg+=` Now ${V(k)}.`;return}
 if(p[1]=='n'||p[1]=='f'){if(s.num){s.num=null;return}s.num={r:row(),k,t:''};msg+=` Type a value with the number keys${p[1]=='f'?', here in frames':''}, then press TAKE ENTER. ${rng(p)}`;return}
 if(p[1]=='t'||p[1]=='i'){const v=V(k)||'';s.kb={k,t:v,c:v.length,i:0,up:0,ip:p[1]=='i'};msg=kmsg();return}
 if(p[1]=='x'){if(/^Factory Default/.test(p[0])){const g=s.g;s.v={};s.g=g;msg+=' All settings in this copy are back at the factory values.'}else if(p[0]=='Copy To Key1'||p[0]=='Copy To BKGD'){const [a,b]=p[0]=='Copy To Key1'?['Background','Key1']:['Key1','Background'];for(const j of [0,1])s.v[b+'|Position|'+j]=s.v[a+'|Position|'+j]??0;msg+=' Copied in this copy too.'}else msg+=' Nothing is really changed here.';return}
 if(p[1]=='c')msg+=' '+CAM;else msg+=' This is only shown, you cannot change it.'}
function hold(n){if(s.kb||s.view!='menu')return press(n);const k=n-2,p=cell(k);if(!p){msg=`Nothing on F${n} in this line.`;return}s.open=s.num=null;if(U.locked(s))return press(n);if('lsnfti'.includes(p[1])){delete s.v[K(k)];if(p[0]=='Select')see();msg=`<b>${esc(p[0])}</b>Holding the dial brings back the initial value${V(k)===''?'':': '+esc(U.show(s,p,V(k)))}.`}else msg=info(k)+(p[1]=='c'?' '+CAM:'')}
/* keyboard screen */
const type=q=>{const b=s.kb;if(q=='BS'){if(b.c){b.t=b.t.slice(0,b.c-1)+b.t.slice(b.c);b.c--}}else if(q=='DEL')b.t=b.t.slice(0,b.c)+b.t.slice(b.c+1);else{if(b.t.length>=(b.ip?15:32)){msg='<b>Keyboard screen</b>The text is full.';return}q=b.up?q.toUpperCase():q;b.t=b.t.slice(0,b.c)+q+b.t.slice(b.c);b.c++}msg=kmsg()};
function kf(n,d){if(n==1){s.kb.c=Math.max(0,Math.min(s.kb.t.length,s.kb.c+d))}msg=kmsg()}
function kp(n){const b=s.kb;if(n==2)b.up^=1;if(n==3){b.t='';b.c=0}msg=kmsg();if(n==4){if(b.ip&&!/^((25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(25[0-5]|2[0-4]\d|1?\d?\d)$/.test(b.t)){msg='<b>Keyboard screen</b>Type four numbers from 0 to 255 with points between them.';return}s.kb=null;const p=cell(b.k);s.v[K(b.k)]=b.t;msg=`<b>${esc(p[0])}</b>Now ${esc(b.t)||'empty'}.`+(b.ip&&/^Network/.test(sub()[0])?' The unit uses it after you switch the power off and on.':'')}if(n==5){s.kb=null;msg='<b>Cancelled</b>The old text stays.'}}
const move=(x,y)=>{const a=U.keys[s.kb.i],mx=a[1]+a[3]/2,my=a[2];let best=-1,bd=1e9;U.keys.forEach((q,i)=>{const dx=q[1]+q[3]/2-mx,dy=q[2]-my;if(x?dy||dx*x<=0:dy*y<=0)return;const d=x?Math.abs(dx):Math.abs(dy)*9+Math.abs(dx);if(d<bd){bd=d;best=i}});if(best>=0)s.kb.i=best;msg=kmsg()};
function num(q){if(s.kb){q=='C'?type('BS'):q=='e'?kp(4):q=='-'?msg='<b>Keyboard screen</b>Choose the minus on the screen.':type(q);return}const b=s.num;if(!b){msg='Press the dial of a number setting first. Then you can type its value here.';return}
 const p=cell(b.k);if(q=='C'){s.num=null;msg=`<b>${esc(p[0])}</b>The value stays ${esc(U.show(s,p,V(b.k)))}.`;return}
 if(q=='-'){b.t=b.t[0]=='-'?b.t.slice(1):'-'+b.t;return}if(q!='e'){if(b.t.length<8&&!(q=='.'&&b.t.includes('.')))b.t+=q;return}
 const v=+b.t;s.num=null;if(!/\d/.test(b.t)||isNaN(v)||v<p[2][0]||v>p[2][1]){msg=`<b>${esc(p[0])}</b>That is outside the range, so the old value stays. ${rng(p)}`;return}set(b.k,p[1]=='f'?Math.round(v):+v.toFixed(p[2][2]));msg=`<b>${esc(p[0])}</b>Now ${esc(U.show(s,p,V(b.k)))}.`}
function menu(g){s.g=g;s.view='menu';s.open=s.num=s.kb=null;see();msg=head()}
function act(a){let m;if(m=/^m(\d+)$/.exec(a)){if(s.hold){msg='MENU HOLD is lit, so the menu on the display stays. Press MENU HOLD again first.'}else{const b=U.BTN[m[1]];menu(s.view=='menu'&&!s.kb&&s.g==b[0]?b[1]:b[0])}}
 else if(a=='hold'){s.hold^=1;msg=s.hold?'<b>MENU HOLD on</b>The menu buttons no longer change the menu on the display.':'<b>MENU HOLD off</b>'}
 else if(a=='mode'){s.kb=s.open=s.num=null;if(s.view=='menu')s.mode=(s.mode+1)%3;s.view='menu';see();msg='<b>MENU MODE</b>'+['Menu only.','One menu line under a full picture.','Menu, transition times, user buttons and a small picture.'][s.mode]}
 else if(a=='off'){s.view='pict';s.kb=null;msg='<b>MENU OFF</b>The menu is gone and only the picture is left.'}
 else if(a=='pict'){if(s.view=='menu'&&!s.mode)s.mode=1;msg='<b>PICT</b>Shows pictures on the display. The bars stand for the source you choose on the DISP bus.'}
 else if(a=='wfm')msg='<b>WFM/VECT</b>On the switcher this shows the waveform monitor, and with another press the vectorscope. This copy has no picture to measure. You set both in the Config menu, WFM and Vector.';
 else if(m=/^f([1-5])([+-])$/.exec(a))f(+m[1],m[2]=='+'?1:-1);else if(m=/^p([1-5])$/.exec(a))press(+m[1]);else if(m=/^h([2-5])$/.exec(a))hold(+m[1]);
 else if(m=/^k(.)$/.exec(a))num(m[1]);else if(m=/^x(.)$/.exec(a)){if(!s.kb)msg='';else if(m[1]=='z')type(U.keys[s.kb.i][0]);else move({l:-1,r:1}[m[1]]||0,{u:-1,d:1}[m[1]]||0)}
 else if(m=/^menu:(.+)$/.exec(a))menu(m[1]);draw()}
/* go to a setting: menu.sub menu.setting, as numbers in UHS_M */
function go(a){const [m,i,k]=String(a).split('.').map(Number),n=M[m][0],sn=M[m][2][i][0];s.hold=0;s.view='menu';s.open=s.num=s.kb=null;
 if(/^Input \(/.test(n)){const h=/HDMI/.test(n),full=i>(h?4:3);s.card=h?'HDMI':'SDI';const x=full?(h?'IN-A1':'SDI IN5'):h?'IN1':/^SDI|^IN-/.test(U.input(s))?U.input(s):'IN1';s.v['Input|Input|0']=x;if(x=='IN1')s.v['Input|Input|3@IN1']=h?'HDMI IN':'SDI IN';s.g='Input'}
 else if(/^Output \(/.test(n)){const h=/HDMI/.test(n);s.card=h?'HDMI':'SDI';s.v['Output|Output|0']=h?'HDMI OUT1':i?'OUT-A1':'SDI OUT1';s.g='Output'}
 else if(/^Video/.test(n)){s.v['Video Memory (Still)|Video Memory1|0']=/Clip/.test(n)?'Clip1':'Still1';s.g='Video Memory'}
 else if(/^Multi View Display \(/.test(n)){s.v['Multi View Display|MV|0']=/2/.test(n)?'MV2':'MV1';s.g='Multi View Display'}else s.g=n;
 const r=R().findIndex(q=>q[0]==m&&q[1]==i);s.last[s.g]=Math.max(0,r);s.top[s.g]=Math.max(0,r-1);see();msg=k>=0&&cell(k)?info(k):head();draw()}
function draw(){U.draw(c,cv.width,cv.height,s);$('#s').innerHTML=msg;$('#kb').hidden=!s.kb;
 document.querySelectorAll('[data-a]').forEach(b=>{const a=b.dataset.a,m=/^m(\d+)$/.exec(a);if(m)b.setAttribute('aria-pressed',s.view=='menu'&&U.BTN[m[1]].includes(s.g));if(a=='hold')b.setAttribute('aria-pressed',!!s.hold);if(a=='pict')b.setAttribute('aria-pressed',s.view=='pict'||s.mode>0)});
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify(s))}},'*')}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const q=cv.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*800,y=(e.clientY-q.top)/q.height*480;if(s.kb){const i=U.keys.findIndex(z=>x>=z[1]&&x<z[1]+z[3]&&y>=z[2]&&y<z[2]+45);if(i>=0){s.kb.i=i;type(U.keys[i][0])}else if(y>430)kp(1+Math.floor(x/160.5))}else msg='Use the dials F1 to F5 to work the display.';draw()});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',draw);
menu('Background');draw();window.UHS_SIM={act,go,s};})();
