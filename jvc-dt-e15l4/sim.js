/* Working copy of the menus and buttons. Rules from LCT2710-001A-H, pages 26 to 41. */
{
const $=i=>document.getElementById(i),cv=$('c'),NAME='DT-E15L4',PH=450,ROWS=11;
cv.width=1200;cv.height=PH*1.5;cv.style.aspectRatio='800/'+PH;const g=cv.getContext('2d');
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,key(i)].join('>')};if(c.free)c.val=/Drive|Cut/.test(c.n)?0:null;else if(c.o)c.v=c.d==null?null:c.o.indexOf(c.d);c.v0=c.free?c.val:c.v;if(i.s)c.s=copy(i.s,[...path,key(i)]);return c});
const TREE=copy(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const PF='Main Menu>Picture Function>',AS='Main Menu>Aspect>',MK='Main Menu>Marker>',AU='Main Menu>Audio Setting>',LM=AU+'Level Meter Setting>',FS='Set-Up Menu>Function Setting>',FK=FS+'Function Key Setting>',FI='Without a menu>First Time Installation>',VO='Without a menu>Volume/Embedded Audio>',RS='Set-Up Menu>Remote Setting>',IN='Set-Up Menu>Information>',IM='Set-Up Menu>IMD>';
const FIRST={[FI+'First language']:'Set-Up Menu>Language',[FI+'First no sync']:'Main Menu>Sync Function>No Sync Action',[FI+'First no operation']:'Main Menu>No Operation Action'};
const V=p=>{const i=ALL[p];return i&&i.v!=null?i.o[i.v]:null},set=(p,v)=>{const i=ALL[p];if(i&&i.o){const n=i.o.indexOf(v);if(n>=0)i.v=n}};
/* example signals: SDI 1 as in the information figure and COMPO./RGB as in the status figure (page 29). The others are formats from the table on page 47. */
const SIG={SDI1:{n:'SDI 1',f:['1080/60i']},SDI2:{n:'SDI 2',f:['720/59.94p']},HDMI:{n:'HDMI',f:['1080/60i']},COMPO:{n:'COMPO./RGB',get rgb(){return V('Main Menu>Signal Setting>Component/RGB Select')=='RGB'},get f(){return this.rgb?['1080/60p']:['1080/59.94i','Compo.']}},VIDEO:{n:'VIDEO',f:['NTSC'],four:1}};
const cam={on:true,inp:'SDI1',sync:true,mute:false,mono:false,one:false,area:false,safe:false,chk:0,tc:false,status:0,msg:'',tally:0,k:{phase:0,chroma:0,bright:0,contrast:0},names:{SDI1:'CAMERA-1'},saver:false,fk:0};
let m=null,ch=null,say='',tim=0,mt=0;const CHK=['','R','G','B'];
const flash=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(mt);mt=setTimeout(()=>{cam.msg='';draw()},2500)},tip0=s=>{say=s};
const stat=()=>{if(V(IN+'Status Display')=='Off')return;cam.status=1;clearTimeout(tim);tim=setTimeout(()=>{cam.status=0;draw()},3000)};
const grey=i=>{if(i.off){const base=i.up.path+'>'+i.off.at,v=V(base);if(i.off.is.includes(v))return i.off.why}if(i.no11&&cam.one)return 'Has no effect in 1:1';if(i.path==FS+'LCD Saver>Cancel'&&!cam.saver)return 'The saver is not running';return ''};
const here=()=>m.stack.at(-1),val=i=>{if(i.path==FS+'LCD Saver>Status')return cam.saver?'Ready':'Off';if(i.path=='Set-Up Menu>White Balance Setting>White Balance color temperature')return V(PF+'Color Temperature')||'';if(i.a=='model')return NAME;if(i.free)return i.val==null?'':(i.val<0?'-':i.val>0?'+':'')+String(Math.abs(i.val)).padStart(3,'0');return i.o?(i.v==null?'':i.o[i.v]):i.a=='info'?'':null};
const open=(l,title,of)=>{m=m||{stack:[]};m.stack.push({l,title,of,cur:0,top:0})};
function view(){const s=SIG[cam.inp],v={off:!cam.on,sync:cam.sync};if(!cam.on)return v;const ns=V('Main Menu>Sync Function>No Sync Action');if(!cam.sync){if(ns=='Gray Back')v.gray=1;if(ns=='Power Save')v.black=1;if(ns=='Standby')v.off=1}
 v.four=s.four&&cam.sync;v.mono=cam.mono;v.check=CHK[cam.chk];const K=cam.k;v.sat=1+K.chroma/10;v.hue=K.phase/12;v.bri=K.bright*6;v.con=1+K.contrast/14;
 v.lineHigh=V(MK+'Line Brightness')!='Low';const w=!s.four,a=V(MK+'Area Marker'),sf=V(MK+'Safety Marker');if(cam.area&&w&&a&&a!='Off'){v.area=a;v.areaAsp=V(MK+'Marker Aspect')||'4:3'}if(cam.safe&&sf&&sf!='Off'){v.safety=sf;v.safeSize=parseInt(V(MK+'Safety Area')||'90')}
 if(!cam.one){v.frame=V(MK+'Frame')=='On';v.center=V(MK+'Center Marker')=='On'}
 const sdi=/SDI/.test(cam.inp);if(sdi&&/Vertical|Horizontal/.test(V(LM+'Level Meter Display')||'')){const G={'1G':[1,4],'2G':[5,8],'1-2G':[1,8],'3G':[9,12],'4G':[13,16],'3-4G':[9,16],'1-4G':[1,16]}[V(AU+'Embedded Audio Group')||'1-4G'],c=[];for(let i=G[0];i<=G[1];i++)c.push(i);v.meter={t:V(LM+'Level Meter Display'),ch:c,pos:{1:'Lower Right',2:'Lower Left',3:'Upper Left',4:'Upper Right'}[V(LM+'Vertical Position')]||'Upper Left',low:V(LM+'Horizontal Position')=='Lower',white:V(LM+'Color')=='White',ref:parseInt(V(LM+'Reference Level')||'-20'),over:parseInt(V(LM+'Over Level')||'-10'),clear:/Background|All/.test(V(LM+'Transparent')||'')}}
 if(V(IM+'IMD Display')=='On'){const C={Red:'#e23b3b',Green:'#38b24a',Amber:'#f0a020',Blue:'#3f73e6',Cyan:'#35c9d6',Magenta:'#d74ad0',White:'#fff'};v.imd={size:V(IM+'IMD Size'),col:C[V(IM+'Text Color')],t1:C[V(IM+'Tally 1 Color')],t2:C[V(IM+'Tally 2 Color')],bg:V(IM+'Background Color')}}
 const sd=V(IN+'Status Display'),id=V(IN+'Source ID');v.info={src:/On|Auto/.test(id||'')?cam.names[cam.inp]||'':'',srcCol:id=='Auto'&&cam.tally?tallyCol():null,crc:V(IN+'CRC Error')=='On'&&sdi&&!s.rgb,tc:cam.tc&&sdi?(cam.sync?'12:34:56:01':'- -:- -:- -:- -'):'',fmt:sd=='On'&&cam.sync?s.f[0]:'',big:sd!='On'};
 if(cam.status||!cam.sync&&!m)v.status=cam.sync?[...s.f,...(cam.mute?['Muting On']:[])]:['No Sync'];if(v.status)v.info=null;
 v.msg=cam.msg;if(m&&here().solo){v.vol=V(VO+'Volume');delete v.info;delete v.status}else if(m){const h=here();v.menu={title:ch?'Character Setting':h.title,cur:ch?-1:h.cur-h.top,rows:ch?[]:h.l.slice(h.top,h.top+ROWS).map(i=>({n:i.n,sub:!!(i.s||i.a=='chars'),v:i.s?null:val(i),grey:!!grey(i)})),up:!ch&&h.top>0,down:!ch&&h.top+ROWS<h.l.length,chars:ch,bar:h.title=='Volume/Embedded Audio'&&h.cur==2?+V(VO+'Volume')/30:null,guide:guide(h)};delete v.info;delete v.status}
 return v}
const guide=h=>{if(ch)return 'Exit: MENU';const i=h.l[h.cur];return (i.s||i.a&&i.a!='info'&&i.a!='model'?'Enter: ▶':'Adjust: ◀▶')+'    Select: ▲▼    Exit: MENU'};
const tallyCol=()=>V(FS+'Tally Setting>Tally Type')=='Half'?'#e23b3b':V(FS+'Tally Setting>Tally Color')=='Red'?'#e23b3b':'#38b24a';
function lamps(){const L={};if(!cam.on)return L;L['in'+cam.inp]=1;L.color=cam.mono;L.area=cam.area;L.safe=cam.safe;L.check=!!cam.chk;L.tc=cam.tc;L.one=cam.one;return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URL0}#page=${x}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';if(m&&!ch){const i=here().l[here().cur],o=optT(i),gr=grey(i);h=`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}${gr?`<p><mark>${esc(gr)}.</mark></p>`:''}${!i.fix&&i.o&&i.v==null&&!i.store?'<p>Empty, because the manual does not give the factory value.</p>':''}<p>${pg(i.p)}</p>`}else if(ch)h=`<b>Character Setting</b><p>Up and down change the character. Right goes to the next one. MENU stores the name for ${SIG[cam.inp].n}.</p><p>${pg(39)}</p>`;
 else h=`<b>${cam.on?SIG[cam.inp].n:'Standby'}</b><p>${cam.on?'Press MENU for the Main Menu. Press the left or right arrow for the volume.':'Press the power button to switch the monitor on.'}</p>`;{const v=view();$('mx').hidden=!(!v.off&&!v.black&&v.meter&&v.sync)}$('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){const st=view();drawScreen(g,1200,PH*1.5,st);tip();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!lamps()[b.dataset.l]));$('sync').setAttribute('aria-pressed',!cam.sync);$('tal').setAttribute('aria-pressed',!!cam.tally);
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:lamps(),on:cam.on,save:cam.on&&st.black,tally:cam.on&&cam.tally?(V(FS+'Tally Setting>Tally Type')=='Half'?'half':tallyCol()):''}}},'*')}
const adj=(i,d)=>{const why=grey(i);if(why){say=why;return}if(i.fix||i.a=='info'||i.a=='model'){if(i.a=='info')say='The manual gives no example value';return}
 if(i.free){if(i.val!=null)i.val=Math.max(-512,Math.min(511,i.val+d));else say='The picture changes. The manual gives no numbers for this setting';return}
 if(!i.o)return;const num=i.o.length>12&&!/^Pin/.test(i.n);if(i.v==null)i.v=d>0?0:i.o.length-1;else if(num)i.v=Math.max(0,Math.min(i.o.length-1,i.v+d));else i.v=(i.v+d+i.o.length)%i.o.length;
 if(/^Pin[1-5]/.test(i.n)&&i.o[i.v]!='---'){const used=[1,2,3,4,5].map(n=>RS+'Pin'+n).filter(p=>p!=i.path).map(V);let n=0;while(used.includes(i.o[i.v])&&i.o[i.v]!='---'&&n++<30)i.v=(i.v+d+i.o.length)%i.o.length}
 if(i.path==VO+'Volume')cam.mute=false;if(FIRST[i.path])set(FIRST[i.path],i.o[i.v]);if(i.path==AU+'Embedded Audio Group')for(const q of ['L','R']){const e=ALL[VO+'Embedded Audio '+q+' ch'],was=e.o[e.v];e.o=CHOF(V(i.path));e.v=Math.max(0,e.o.indexOf(was))}};
const doIt=i=>{const why=grey(i);if(why){say=why;return}switch(i.a){case 'reset':{const base=i.path=='Set-Up Menu>all reset'?'':i.up.path+'>';for(const p in ALL)if(p.startsWith(base)){const q=ALL[p];if(q.free)q.val=q.v0;else q.v=q.v0}if(!base)cam.saver=false;say=base?`${i.up.n} is back to its default`:'All settings are back to their defaults';break}
 case 'sub':say='The items now show in a small display over the whole picture. The manual does not show what it looks like, so it is not drawn';break;case 'first':m=null;say='The settings are stored. You can change them later in the Main Menu and the Set-Up Menu';break;case 'exec':cam.saver=true;say='The saver is ready. Any use of the monitor may stop it';break;case 'cancel':cam.saver=false;say='The saver has stopped';break;case 'chars':ch={t:(cam.names[cam.inp]||'').padEnd(10).split(''),i:0};break;default:adj(i,1)}};
const CHARS=' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&()*+,-./:<>_';
const close=()=>{if(ch)store();m=null},store=()=>{cam.names[cam.inp]=ch.t.join('').trimEnd();ch=null};
const locked=k=>{const l=V('Set-Up Menu>Control Lock');return l=='All Lock'||k&&l=='Volume Lock'};
const volPage=()=>{const e=ALL['Without a menu>Volume/Embedded Audio'];if(/SDI/.test(cam.inp))open(e.s,e.n,e);else{open([ALL[VO+'Volume']],'Volume',e);here().solo=1}};
function act(a){let [c,v]=a.split(':');if(a.includes(':'))v=a.slice(a.indexOf(':')+1);say='';
 if(c=='power'){cam.on=v?v=='ON':!cam.on;m=null;ch=null;if(cam.on)stat();draw();return}
 if(c=='close'){if(!cam.on)cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');set(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;stat();draw();return}
 if(!cam.on){say='The monitor is on standby';draw();return}
 if(c=='setup'){close();open(ALL['Set-Up Menu'].s,'Set-Up Menu',ALL['Set-Up Menu']);draw();return}
 const inLock=m&&m.stack[0].of==ALL['Set-Up Menu']&&V('Set-Up Menu>Control Lock')=='All Lock';if(locked(c=='knob')&&!inLock){flash('Control lock on!','The front panel is locked. Open the Set-Up Menu and set Control Lock to Off');draw();return}
 const NE=t=>flash('No Effect',t);
 switch(c){
 case 'menu':if(ch)store();else if(m){m.stack.pop();if(!m.stack.length)m=null}else open(ALL['Main Menu'].s,'Main Menu',ALL['Main Menu']);break;
 case 'up':case 'down':if(ch){const i=CHARS.indexOf(ch.t[ch.i]);ch.t[ch.i]=CHARS[(i+(c=='up'?1:-1)+CHARS.length)%CHARS.length];break}
  if(m){const h=here();h.cur=(h.cur+(c=='up'?-1:1)+h.l.length)%h.l.length;if(h.cur<h.top)h.top=h.cur;if(h.cur>=h.top+ROWS)h.top=h.cur-ROWS+1}
  else if(c=='up'){cam.mute=!cam.mute;stat();say=cam.mute?'The sound is off':'The sound is on again'}else{const e=ALL[FK.slice(0,-1)];open(e.s,e.n,e)}break;
 case 'left':if(ch){ch.i=Math.max(0,ch.i-1);break}if(m){const i=here().l[here().cur];if(i.o||i.free)adj(i,-1)}else volPage();break;
 case 'right':if(ch){ch.i=Math.min(9,ch.i+1);break}if(m){const i=here().l[here().cur];if(i.s){const w=grey(i);if(w)say=w;else open(i.s,i.n,i)}else if(i.a)doIt(i);else adj(i,1)}else volPage();break;
 case 'in':close();if(cam.inp!=v){cam.inp=v;cam.area=cam.safe=false;cam.chk=0;cam.mono=false;cam.one=false}stat();break;
 case 'color':SIG[cam.inp].rgb?NE('COLOR OFF does not work with an RGB signal'):cam.mono=v?v=='ON':!cam.mono;break;
 case 'check':cam.chk=(cam.chk+1)%4;break;
 case 'area':if(SIG[cam.inp].four)NE('The area marker needs a 16:9 picture');else if(!V(MK+'Area Marker')||V(MK+'Area Marker')=='Off')NE('Pick a style in the Marker menu first, under Area Marker');else cam.area=v?v=='ON':!cam.area;break;
 case 'safe':if(!V(MK+'Safety Marker')||V(MK+'Safety Marker')=='Off')NE('Pick a style in the Marker menu first, under Safety Marker');else if(cam.one||SIG[cam.inp].four&&V(AS+'SD4:3 Size')=='H Full')NE('The safety marker does not work in 1:1, or with SD4:3 Size at H Full');else cam.safe=v?v=='ON':!cam.safe;break;
 case 'one':cam.one=v?v=='ON':!cam.one;say=cam.one?'The picture shows in its own resolution. The example picture looks the same':'';break;
 case 'tc':cam.tc=!cam.tc;if(cam.tc&&!/SDI/.test(cam.inp))say='The time code comes from an SDI signal';break;
 case 'f':{const w=V(FK+'Function'+v);if(!w||w=='---'){say=`F${v} has no job yet. Press FUNCTION to pick one`;break}const p={Aperture:PF+'Aperture','I/P Mode':'Main Menu>Signal Setting>I/P Mode',Frame:MK+'Frame','Center Marker':MK+'Center Marker','Level Meter Display':LM+'Level Meter Display',Gamma:PF+'Gamma','Color Temperature':PF+'Color Temperature','CRC Error':IN+'CRC Error','Manual Aspect':AS+'Manual Aspect'}[w],i=ALL[p],md=V(FK+'Function Display'),first=md=='Mode-2'&&cam.fk!=v;if(!first)adj(i,1);cam.fk=v;clearTimeout(cam.ft);cam.ft=0;if(md&&md!='Off')flash(w+' : '+(V(p)||''),first?'Press it again to change the setting':'');else say=w+' is now '+(V(p)||'');break}
 case 'knob':{const [k,d]=v.split(':'),n=d=='+'?1:-1;if(/phase|chroma/.test(k)&&SIG[cam.inp].rgb){NE('PHASE and CHROMA can not be changed for some signals');break}if(k=='phase'&&V(FS+'Component Phase')=='Disable'&&cam.inp!='VIDEO'){NE('With Component Phase at Disable, PHASE works only for an NTSC signal');break}cam.k[k]=Math.max(-5,Math.min(5,cam.k[k]+n));break}
 }draw()}
function go(path){if(path=='Without a menu')path=VO+'Volume';for(const p in FIRST)set(p,V(FIRST[p]));if(!cam.on)cam.on=true;say='';ch=null;m=null;const it=ALL[path];if(!it){draw();return}const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);for(let n=1;n<chain.length;n++){const u=chain[n-1];open(u.s,u.n,u);const h=here();h.cur=u.s.indexOf(chain[n]);h.top=Math.max(0,h.cur-ROWS+1)}if(!m)open(it.s,it.n,it);if(m.stack.length>1&&m.stack[0].title=='Without a menu')m.stack.shift();if(/^Volume/.test(here().title)&&!/SDI/.test(cam.inp))cam.inp='SDI1';draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(m&&here().solo){act('right');return}if(!m){act(cam.on?'menu':'power:ON');return}if(ch)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*PH,h=here(),n=Math.min(ROWS,h.l.length),hh=Math.max(230,n*26+88),y0=Math.max(8,(PH-hh)/2),i=Math.floor((y-y0-41)/26);if(x>165&&x<635&&i>=0&&i<n){if(h.top+i==h.cur)act('right');else{h.cur=h.top+i;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('400 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
