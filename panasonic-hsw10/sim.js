/* Panasonic AV-HSW10: practice copy of the on-screen menu. The look follows the pictures on pages 26 to 29 and 31 of the operating instructions.
   Everything is drawn in the 1920 x 1080 size of those pictures. */
(()=>{
const $=q=>document.querySelector(q),cv=$('canvas'),c=cv.getContext('2d'),F='"Noto Sans","Open Sans","Segoe UI",Arial,sans-serif';
const X0=287,Y0=160,H=63,N=12,W=603,PW=150,GOLD='#a18428',DARK='#4d3b1c',TXT='#c4c4c4',DIM='#55565a';
/* path: the line chosen on each level. The last one is where you are now. */
const s={on:true,view:'menu',path:[0],top:[0],edit:null,kb:null,v:{},say:''};
const menu=n=>s.path.slice(0,n).reduce((l,i)=>l[i].c,HSW_M),cur=()=>menu(s.path.length-1)[s.path.at(-1)];
/* values: one for each line, and separate ones for CBGD1/CBGD2 and Key1/Key2 */
const pick=(m)=>s.v[m+'.0']??HSW_M[m].c[0].d;
const key=p=>p.join('.')+((p[0]==1&&p[1]>0)||(p[0]==2&&p[1]>0)?'@'+pick(p[0]):'');
const DEF={'1.1.0@CBGD2':'Red','1.1.1@CBGD2':'0.0'};
const at=p=>p.reduce((o,i)=>(o.c||o)[i],HSW_M),val=p=>{const k=key(p);return s.v[k]??DEF[k]??at(p).d};
const seen=(x,p)=>!x.if||x.if(n=>{const q=p.slice(0,-1),l=q.reduce((l,i)=>l[i].c,HSW_M),i=l.findIndex(y=>'~'+y.n==n);return val([...q,i])});
const list=d=>{const q=s.path.slice(0,d);return menu(d).map((x,i)=>({x,i,p:[...q,i]})).filter(o=>seen(o.x,o.p))};
/* seconds and frames: 60 frames a second in the factory format 1080/59.94p */
const fps=()=>{const f=val([12,1]);return /59|60/.test(f)?(/i$/.test(f)?30:60):/50/.test(f)?(/i$/.test(f)?25:50):/29/.test(f)?30:/25/.test(f)?25:24};
const p2=n=>String(n).padStart(2,'0'),frames=v=>typeof v=='number'?v:v=='1s00f'?fps():+v;
const show=(x,v)=>{if(v==null)return '';if(x.t=='s'){const n=frames(v),f=fps();return val([11,0,4])=='Frame'?String(n):p2(n/f|0)+'s'+p2(n%f)+'f'}if(x.t=='z')return v;if(x.t=='r')return v===''?'':String(v).replace('-','−')+(x.u||'');return String(v)};

/* ---------- drawing ---------- */
const t=(q,x,y,o={})=>{c.fillStyle=o.c||TXT;c.font=`${o.b||400} ${o.s||31}px ${F}`;c.textAlign=o.a||'left';c.textBaseline='middle';if(o.w){c.save();c.beginPath();c.rect(x-2,y-40,o.w,80);c.clip()}c.fillText(q,x,y);if(o.w)c.restore()};
const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const pat=(n,x,y,w,fg='#d0d0d0',bg='#0b0b0c')=>{box(x-3,y-3,w+6,w+6,fg);box(x,y,w,w,fg);c.fillStyle=bg;const h=w/2,r=(a,b,q,z)=>c.fillRect(x+a*w,y+b*w,q*w,z*w),poly=l=>{c.beginPath();l.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](x+a*w,y+b*w));c.fill()};
 [()=>r(0,0,.5,.5),()=>r(.5,0,.5,.5),()=>r(.5,.5,.5,.5),()=>r(0,.5,.5,.5),()=>r(0,0,.5,1),()=>r(0,0,1,.5),()=>r(.5,0,.5,1),()=>r(0,.5,1,.5),()=>r(.25,.25,.5,.5),()=>{c.beginPath();c.arc(x+h,y+h,w*.25,0,7);c.fill()},
 ()=>{c.beginPath();c.moveTo(x+h,y+w*.77);c.bezierCurveTo(x+w*.1,y+w*.45,x+w*.3,y+w*.15,x+h,y+w*.38);c.bezierCurveTo(x+w*.7,y+w*.15,x+w*.9,y+w*.45,x+h,y+w*.77);c.fill()},
 ()=>{for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.4;c.beginPath();c.ellipse(x+h+Math.cos(a)*w*.19,y+h+Math.sin(a)*w*.19,w*.17,w*.12,a,0,7);c.fill()}},
 ()=>poly(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.1:.26;return [.5+Math.cos(a)*r,.5+Math.sin(a)*r]})),()=>r(.3,0,.4,1),()=>r(0,.3,1,.4),()=>{for(const [a,b] of [[0,0],[.66,0],[0,.66],[.66,.66]])r(a,b,.34,.34)}][n-1]?.()};
const col=d=>X0+PW*d; let hit=[];
function draw(){
 c.setTransform(cv.width/1920,0,0,cv.width/1920,0,0);box(0,0,1920,1080,'#0f0f10');hit=[];
 if(!s.on)return;if(s.kb)return keys();if(s.view=='status')return status();
 const L=s.path.length-1;
 for(let d=0;d<=L;d++){const l=list(d),x=col(d),top=s.top[d]||0,last=d==L;box(x,Y0,last?W:PW,N*H,last?'#141414':'#29292c');
  l.slice(top,top+N).forEach((o,r)=>{const y=Y0+r*H,on=o.i==s.path[d],m=y+H/2+1;if(on)box(x,y,last?W:PW,H,last?GOLD:DARK);
   const nm=d?o.x.n:`[${o.i+1}] ${o.x.n}`,ink=last?(on?'#101010':TXT):on?'#141210':DIM;t(nm,x+8,m,{c:ink,w:last?(o.x.c?W-75:o.x.t=='s'||o.x.t=='r'?W*.6:W*.5):PW-9});
   if(!last)return;hit.push([x,y,W,H,()=>{if(s.edit)return act('press');s.path[d]=o.i;act('press')}]);
   if(o.x.c){c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(x+552,m-15);c.lineTo(x+567,m);c.lineTo(x+552,m+15);c.stroke();return}
   const v=val(o.p),ed=on&&s.edit&&s.edit.v!==undefined?s.edit.v:v,q=o.x.t=='x'?'Execute':show(o.x,ed);
   if(on&&s.edit?.num){c.fillStyle='#141414';c.beginPath();c.roundRect(x+316,m-22,250,42,7);c.fill();c.strokeStyle='#8a8a8a';c.lineWidth=2.5;for(const e of [-1,1]){c.beginPath();c.moveTo(x+535,m+e*7);c.lineTo(x+543,m+e*15);c.lineTo(x+551,m+e*7);c.stroke()}}
   const vi=on&&!s.edit?.num?'#101010':TXT;
   if(o.x.t=='w'){t(String(ed),x+345,m,{c:vi,a:'right'});pat(ed,x+372,m-21,42)}
   else if(o.x.t=='s'||o.x.t=='r')t(q,x+516,m,{c:vi,a:'right'});
   else t(q,x+(o.x.t=='z'?345:314),m,{c:vi,w:W-355});
   if('lrswcz'.includes(o.x.t)){c.fillStyle=ink;c.beginPath();c.moveTo(x+577,m-8);c.lineTo(x+594,m-8);c.lineTo(x+585.5,m+9);c.fill()}});
  c.fillStyle='#4a4a4e';c.fillRect(x-2,Y0,3,N*H);if(last)c.fillRect(x+W-1,Y0,3,N*H)}
 if(s.edit?.l){const l=s.edit.l,n=Math.min(N,l.length),x=col(L)+477,row=list(L).findIndex(o=>o.i==s.path[L])-(s.top[L]||0),y0=Y0+Math.max(0,Math.min(row,N-n))*H,tp=Math.max(0,Math.min(s.edit.i-(n>>1),l.length-n)),w=263;
  box(x,y0,w,n*H,'#141414');l.slice(tp,tp+n).forEach((q,r)=>{const y=y0+r*H,on=tp+r==s.edit.i;if(on)box(x,y,w,H,GOLD);if(s.edit.w){t(String(q),x+60,y+H/2+1,{c:on?'#101010':TXT,a:'right'});pat(q,x+90,y+11,42)}else t(q,x+8,y+H/2+1,{c:on?'#101010':TXT,w:w-10});hit.unshift([x,y,w,H,()=>{s.edit.i=tp+r;act('press')}])});
  c.fillStyle='#4a4a4e';c.fillRect(x-2,y0,3,n*H);c.fillRect(x+w-1,y0,3,n*H)}}
/* status screen, page 31 */
const SRC=v=>({IN1:val([9,0,0])=='SDI'?'IN1|(SDI1)':'IN1|(HDMI1)',IN2:'IN2|(SDI2)',IN3:'IN3|(SDI3)',IN4:'IN4|(SDI4)',IN5:'IN5|(HDMI2)',IN6:'IN6|(IP1)',IN7:'IN7|(IP2)',IN8:'IN8|(IP3)',IN9:'IN9|(IP4)',Still1V:'Still|1V',Still1K:'Still|1K',Still2V:'Still|2V',Still2K:'Still|2K'})[v]||v;
const UB=v=>({'Key1 PVW':'KEY1|PVW','Key2 PVW':'KEY2|PVW'})[v]||v.replace('Shot Memory','SMEM|').replace(' ','|');
function status(){const G='#7e8187',w={c:'#f0f0f0'},f=(x,y,W,H,h)=>{box(x,y,W,H,G);if(h){t(h,x+W/2,y+24,{...w,a:'center'});box(x+13,y+44,W-26,H-56,'#141415')}},two=(q,x,y,o)=>{const l=q.split('|');l.forEach((r,i)=>t(r,x,y+(i-(l.length-1)/2)*33,{...w,a:'center',s:28,...o}))};
 f(329,210,388,310,'WIPE PATTERN');f(762,210,390,310,'TRANSITION TIME');f(1198,210,392,310);t('USER BUTTON',1394,234,{...w,a:'center'});
 two('BKGD|PATT',432,312);two('KEY|PATT',614,312);pat(val([0,0]),409,379,46,'#fff');pat(val([0,2]),591,379,46,'#fff');const nr={Normal:'N',Reverse:'R','N/R':'N/R'};t(nr[val([0,1,0])],432,478,{...w,a:'center',s:28});t(nr[val([0,3,1])],614,478,{...w,a:'center',s:28});
 [['BKGD',[4,0]],['KEY1',[4,1]],['KEY2',[4,2]],['FTB',[4,3,0]]].forEach(([n,p],i)=>{t(n,863,290+i*59,{...w,a:'center',s:28});t(show({t:'s'},val(p)),1048,290+i*59,{...w,a:'center',s:28})});
 for(let i=0;i<6;i++){const x=1211+(i%3)*127,y=254+(i/3|0)*133;box(x,y,115,124,'#141415');t('U'+(i+1),x+57,y+22,{...w,a:'center',s:28});box(x+2,y+42,111,3,'#e8e8e8');two(UB(val([11,4,i])),x+57,y+84,{s:27})}
 [0,1].forEach(r=>{const y=565+r*165;f(329,y,1261,142);t('XPT:',414,y+35,{...w,a:'center'});t('ASSIGN:',414,y+95,{...w,a:'center'});for(let i=0;i<6;i++){const x=511+i*174;box(x,y+12,159,40,'#141415');box(x,y+56,159,76,'#141415');t(String(r*6+i+1),x+80,y+33,{...w,a:'center'});two(SRC(val([7,r*6+i])),x+80,y+95,{s:28})}})}
/* character screen, page 29. Only the letters are shown in the manual. */
const KEYS=[...'QWERTYUIOP'].map((k,i)=>[k,273+i*139.5,240,118]).concat([...'ASDFGHJKL'].map((k,i)=>[k,343+i*139.5,434,118]),[['A-a',273,628,186]],[...'ZXCVBNM'].map((k,i)=>[k,478+i*139.5,628,118]),[['BS',1458,628,186],['Load|TEXT',273,822,186],['123|#+=',511,822,186],[' ',749,822,186],['◀',987,822,186],['▶',1222,822,186],['Enter',1458,822,186]]);
function keys(){const k=s.kb;t(k.x.n.length>14?'Name':k.x.n,485,126,{a:'right',c:'#e8e8e8',s:38});c.strokeStyle='#77797d';c.lineWidth=3;c.strokeRect(537,67,1243,121);const shown=k.v.slice(0,k.pos)+'_'+k.v.slice(k.pos),mw=46;t(shown.length>mw?shown.slice(Math.max(0,k.pos-mw+2)):shown,590,130,{c:'#f0f0f0',s:42,w:1170});
 KEYS.forEach(([q,x,y,w],i)=>{const off=q=='Load|TEXT';box(x,y,w,158,off?'#2b2c2f':'#53555c');if(i==k.i){c.strokeStyle='#f0cf3c';c.lineWidth=11;c.strokeRect(x+4,y+4,w-8,150)}const n=k.low&&q.length==1&&/[A-Z]/.test(q)?q.toLowerCase():q;if(q==' '){c.strokeStyle='#f0f0f0';c.lineWidth=4;c.beginPath();c.moveTo(x+72,y+82);c.lineTo(x+72,y+96);c.lineTo(x+114,y+96);c.lineTo(x+114,y+82);c.stroke()}else n.split('|').forEach((r,j,l)=>t(r,x+w/2,y+81+(j-(l.length-1)/2)*62,{a:'center',c:off?'#68696d':'#f4f4f4',s:q.length>3?56:76}));hit.push([x,y,w,158,()=>{k.i=i;act('press')}])})}

/* ---------- working it ---------- */
const clampTop=()=>{for(let d=0;d<s.path.length;d++){const r=list(d).findIndex(o=>o.i==s.path[d]);let v=s.top[d]||0;v=Math.min(Math.max(v,r-N+1),r);s.top[d]=Math.max(0,v)}s.top.length=s.path.length};
const here=()=>{const x=cur();s.say=x.what+(x.warn?' '+x.warn:'')};
const LIM={Left:['Right',-1],Right:['Left',1],Top:['Bottom',1],Bottom:['Top',-1]};
function turn(d){
 if(s.kb){s.kb.i=(s.kb.i+(d>0?1:-1)+KEYS.length)%KEYS.length;return}
 if(s.view=='status'){s.say='The manual does not say that the dial does anything in the status display.';return}
 const x=cur(),e=s.edit;
 if(e?.l){e.i=Math.max(0,Math.min(e.l.length-1,e.i+Math.sign(d)));return}
 if(e?.z){const p=e.v.split(e.sep).map(Number),m=e.sep=='/'?[[2000,2099],[1,12],[1,new Date(p[0],p[1],0).getDate()]]:[[0,23],[0,59],[0,59]],[a,b]=m[e.z-1];p[e.z-1]=Math.max(a,Math.min(b,p[e.z-1]+d));if(e.sep=='/')p[2]=Math.min(p[2],new Date(p[0],p[1],0).getDate());e.v=p.map(p2).join(e.sep);return}
 if(e?.num){if(x.t=='s'){e.v=Math.max(0,Math.min(999,frames(e.v)+d));return}const [a,b,k]=x.a,q=LIM[x.n];let v=(e.v===''?0:+e.v)+d*10**-k,lo=a,hi=b;
  if(q){const l=menu(s.path.length-1),i=l.findIndex(y=>y.n==q[0]);if(i>=0){const o=+val([...s.path.slice(0,-1),i]);if(q[1]<0)hi=Math.min(b,o);else lo=Math.max(a,o)}}
  e.v=Math.max(lo,Math.min(hi,v)).toFixed(k);if(+e.v==0)e.v=(0).toFixed(k);return}
 const l=list(s.path.length-1),i=l.findIndex(o=>o.i==s.path.at(-1));s.path[s.path.length-1]=l[Math.max(0,Math.min(l.length-1,i+Math.sign(d)))].i;clampTop();here()}
function press(){
 if(s.kb)return keyPress();if(s.view=='status')return;
 const x=cur(),p=s.path.slice(),k=key(p),e=s.edit;
 if(e){if(e.z&&e.z<3){e.z++;s.say=['','','Now the month, or the minutes.','Now the day, or the seconds.'][e.z]+' Turn to change, press for the next part.';return}
  s.v[k]=e.l?e.l[e.i]:e.v;s.edit=null;s.say=`${x.n} is now ${x.t=='w'?'pattern ':''}${show(x,s.v[k])}.`;
  if(x.n=='Load'&&x.t=='l')s.say+=' On the switcher this also sets Hue, Sat and Lum. The manual does not print those numbers, so this copy leaves them as they were.';
  if(x.n=='System Format')s.say+=' Times are now counted in frames of this format.';return}
 if(x.c){const l=x.c.findIndex((y,i)=>seen(y,[...p,i]));s.path.push(l);clampTop();here();return}
 const v=val(p);
 if(x.t=='l'){s.edit={l:x.a,i:Math.max(0,x.a.indexOf(v))};s.say=`Turn the dial to a choice and press it. ${x.what}`}
 else if(x.t=='w'){s.edit={l:Array.from({length:16},(_,i)=>i+1),i:v-1,w:1};s.say='Turn the dial to a pattern and press it.'}
 else if(x.t=='r'||x.t=='s'){s.edit={num:1,v};s.say=(x.t=='s'?'Turn the dial to change the time, up to 999 frames.':`Turn the dial to change the value, from ${show(x,x.a[0].toFixed(x.a[2]))} to ${show(x,x.a[1].toFixed(x.a[2]))}.`)+' Press to confirm. Hold the dial for the factory setting.'}
 else if(x.t=='z'){s.edit={z:1,sep:x.a=='date'?'/':':',v:v||(x.a=='date'?'2020/01/01':'00:00:00'),num:0};s.say=`First the ${x.a=='date'?'year':'hours'}. Turn to change, press for the next part.`}
 else if(x.t=='c'){s.kb={x,p,v:v||'',pos:(v||'').length,i:0,low:false};s.say='Turn the dial to a character and press it. Enter goes back to the menu.'}
 else if(x.t=='i')s.say=`${x.n}: four numbers from 0 to 255. The manual does not show how you enter an address, so you can not practise that here.`;
 else if(x.t=='x')s.say=x.usb?`${x.n} needs a USB memory. There is none in this copy, and then the switcher shows this line in grey.`:x.ask?`The switcher now asks YES or NO. Turn to YES and press to go on. The manual has no picture of that question.`:`The switcher does this now: ${x.what[0].toLowerCase()+x.what.slice(1)}`;
 else s.say=`${x.n} can only be read. ${x.what}`}
function keyPress(){const k=s.kb,q=KEYS[k.i][0];if(q=='Enter'){s.v[key(k.p)]=k.v;s.kb=null;s.say=`${k.x.n} is now ${k.v||'empty'}.`;return}
 if(q=='A-a')k.low=!k.low;else if(q=='BS'){if(k.pos){k.v=k.v.slice(0,k.pos-1)+k.v.slice(k.pos);k.pos--}}else if(q=='◀')k.pos=Math.max(0,k.pos-1);else if(q=='▶')k.pos=Math.min(k.v.length,k.pos+1);
 else if(q=='Load|TEXT')s.say='Load TEXT works only with a USB memory in the switcher. It loads a text file from the folder HS\\HSW10\\TEXT.';else if(q=='123|#+=')s.say='This key opens the numbers and signs. The manual has no picture of them, so they are left out here.';
 else if(k.x.a&&k.v.length>=k.x.a)s.say=`This line takes at most ${k.x.a} characters.`;else{k.v=k.v.slice(0,k.pos)+(k.low?q.toLowerCase():q)+k.v.slice(k.pos);k.pos++}}
const open=(path,say)=>{s.on=true;s.view='menu';s.edit=s.kb=null;s.path=path.slice();s.top=[];clampTop();here();if(say)s.say=say+' '+s.say};
/* page 31: pressing a button twice opens its menu */
const keyMenu=n=>{const k='@Key'+n,pip=s.v['2.8.0'+k]??'Off',ty=s.v['2.1'+k]??'Linear';s.v['2.0']='Key'+n;return pip=='On'?[2,8,0]:n==1&&ty=='Chroma'?[3,0]:[2,0]};
const TW={auto:['AUTO, FTB, KEY ON',()=>[4,0]],mix:['MIX/WIPE',()=>[0,0]],k1:['KEY 1',()=>keyMenu(1)],k2:['KEY 2',()=>keyMenu(2)],user:['USER',()=>[11,4,0]]};
function act(a){
 if(a=='menuhold'){s.on=!s.on;s.edit=s.kb=null;if(s.on){s.view='menu';s.path=[s.path[0]];s.top=[];clampTop();here();s.say='The menu is on the monitor. '+s.say}else s.say='The menu is hidden. Hold MENU to bring it back.'}
 else if(TW[a]){if(val([11,0,5])=='Off'){s.say='Nothing happens, because Delegation under Config, Operate is Off.'}else open(TW[a][1](),TW[a][0]+' pressed twice opens this menu.')}
 else if(!s.on)s.say='The menu is hidden. Hold MENU to bring it back.';
 else if(a=='menu'){s.edit=s.kb=null;s.view=s.view=='status'?'menu':'status';if(s.view=='menu'){s.path=[s.path[0]];s.top=[];clampTop();here()}else s.say='The status display shows the wipe patterns, the times, the USER buttons and the sources under the crosspoint buttons.'}
 else if(a=='exit'){if(s.kb){s.say='Use Enter to leave this screen. The manual does not say what EXIT does here.'}else if(s.view=='status')s.say='The manual does not say what EXIT does in the status display.';else if(s.edit){s.say='Press the dial to confirm first. The manual does not say what EXIT does while you change a setting.'}else if(s.path.length>1){s.path.pop();clampTop();here()}else s.say='This is the main menu. Hold MENU to hide it.'}
 else if(a=='press')press();
 else if(a=='hold'){const x=s.view=='menu'&&!s.kb&&cur();if(x&&s.edit){const k=key(s.path),d=DEF[k]??x.d;if(d===''||d==null)s.say='The manual prints no factory setting for this line.';else{if(s.edit.l)s.edit.i=Math.max(0,s.edit.l.indexOf(d));else s.edit.v=d;s.say=`Back to the factory setting, ${show(x,d)}. Press the dial to confirm.`}}else s.say='First press the dial on a setting. While you change it, holding the dial brings back the factory setting.'}
 else if(/^t/.test(a))turn(+a.slice(1));
 paint()}
function go(g){const p=g.split('.').map(Number);for(let i=1;i<=p.length;i++){const q=p.slice(0,i),x=at(q);if(x.if&&!seen(x,q)){const l=i>1?at(q.slice(0,-1)).c:HSW_M,m=l.findIndex(y=>y.t=='l'&&y.a.some(v=>{const k=key([...q.slice(0,-1),l.indexOf(y)]),o=s.v[k];s.v[k]=v;const r=seen(x,q);if(!r)o===undefined?delete s.v[k]:s.v[k]=o;return r}));if(m<0)return}}open(p);paint()}
const B=(id,l)=>{$(id).innerHTML=l.map(([a,n,cl,h])=>`<button type="button" data-a="${a}" class="${cl||''}"${h?` aria-label="${h}"`:''}>${n}</button>`).join('')};
B('#dl',[['t-10','◀◀','','Turn fast to the left'],['t-1','◀','','Turn to the left'],['t1','▶','','Turn to the right'],['t10','▶▶','','Turn fast to the right'],['press','Press','w'],['hold','Hold down','w']]);
B('#mb',[['menuhold','Hold MENU'],['menu','Press MENU'],['exit','EXIT','','']]);B('#tw',Object.entries(TW).map(([a,[n]])=>[a,n]));
function paint(){draw();const x=s.on&&s.view=='menu'?cur():null,names=x?s.path.map((_,i)=>at(s.path.slice(0,i+1)).n).join(' > '):s.on?'Status display':'Menu hidden';
 $('#s').innerHTML='<b></b><span></span>';$('#s b').textContent=names;$('#s span').textContent=s.say;$('[data-a=menuhold]').setAttribute('aria-pressed',s.on);
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:{on:s.on}}},'*')}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1920,y=(e.clientY-r.top)/r.height*1080,h=hit.find(([a,b,w,q])=>x>=a&&x<a+w&&y>=b&&y<b+q);if(h){h[4]();paint()}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',paint);document.fonts?.ready.then(paint);
here();window.HSW_SIM={act,go,s,val,show,cur};paint();
})();
