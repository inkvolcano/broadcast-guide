/* Working menu of the JVC GY-HC500 series. How the menu moves: manual pages 107, 108, 155 and 156. Camera behaviour: pages 59 to 73. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://www.adorama.com/col/productManuals/JVGYHC500.pdf#page=',M=/m=(\w+)/.exec(location.hash)?.[1]||'500';
/* the tree for this model. Every item keeps its own value. */
const prep=(l,path,mm)=>l.filter(i=>(i.m||mm||[M]).includes(M)).map(i=>{const p=[...path,bare(i.n)],o=i.o?i.o.split('|'):null,d=!o?-1:o.length==1?0:o.findIndex(x=>x[0]=='*'); /* -1: the manual gives no factory setting, so the value stays empty */
 const x={...i,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p,i.m||mm):null;return x});
const TREE=prep(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}},flip=p=>setV(p,V(p)=='On'?'Off':'On');
const CF='Camera Function>',LV='LCD/VF>',AS=LV+'Shooting Assist>',MK=LV+'Marker Settings>Marker';
/* camera state that is not a menu setting */
const cam={on:true,full:false,irisA:true,gainA:true,shutA:true,wbA:true,focusA:true,lockF:false,F:2.8,sh:false,shi:3,gsw:'L',wsw:'PRESET',alt:false,memA:'',memB:'',nd:'1/64',lock:false,keys:false,rec:false,live:false,exp:false,disp:true,tc:0};
const STEP=['1/7.5','1/15','1/30','1/60','1/100','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],FN=[2.8,4,5.6,8,11,16];cam.sh=true;
const fav=[ALL[CF+'GAIN L'],ALL['System>Media>Format Media']].filter(Boolean).slice(0,0);
/* m: open menu. stack holds the way back. */
let m=null;
const rootList=()=>({title:'Main Menu',list:TREE,cur:0,top:0}),favList=()=>({title:'Favorites Menu',fav:true,list:[...fav.map(i=>({ref:i,n:i.n})),{n:'Edit Favorites',edit:1}],cur:0,top:0});
const real=i=>i.ref||i,has=i=>!!i.s&&!i.opts,here=()=>m&&m.stack.at(-1);
const grey=i=>{const p=i.path||'',x=V(CF+'Zoom>Dynamic Zoom')=='On',y=V(CF+'Zoom>Digital Extender')=='On',sys=V('System>Record Set>Record Format>System'),cs=V('Camera Process>Color Space'),full=cam.full;
 if(cam.rec&&/^(TC\/UB|System>Record Set>Record Format|System>Media)/.test(p))return 'Not available while recording.';
 if(p==CF+'Zoom>Digital Extender'&&(x||/4K|High/.test(sys)))return x?'Fixed at Off while Dynamic Zoom is on.':'Fixed at Off in 4K EXT (SSD), 4K and High-Speed.';
 if(p==CF+'Zoom>Dynamic Zoom'&&(y||/4K|High/.test(sys)))return y?'Fixed at Off while Digital Extender is on.':'Fixed at Off in 4K EXT (SSD), 4K and High-Speed.';
 if(full&&/^Camera Function>(AGC Limit|Auto Iris Limit|EEI Limit)/.test(p))return 'Not available while FULL AUTO is on.';
 if(p==MK+'>Aspect Marker'&&/^16:9/.test(V(MK+'>Aspect Ratio')))return 'Fixed at Off while Aspect Ratio is 16:9 or 16:9(+4:3).';
 if(p==MK+'>Aspect Ratio'&&V('System>Record Set>Record Format>System')=='SD'&&V('System>Record Set>Record Format>SD Aspect')=='4:3')return 'Fixed at 4:3 while SD Aspect is 4:3.';
 if(p=='System>Reset All'&&(cam.rec||cam.live))return 'Not available while recording or streaming.';
 if(p==CF+'OIS>Hard Lock'&&V(CF+'OIS')=='On')return 'OIS must be off first.';
 if(p==CF+'Smooth Trans'&&/J-Log1|HLG/.test(cs))return 'Fixed at Off with J-Log1 or HLG.';
 if(p=='Camera Process>Color Space>Colorimetry'&&!/HLG|ITU2020/.test(cs))return 'Only for HLG and ITU2020.';
 if(p=='A/V Set>Video Set>SDI OUT'&&sys=='4K EXT (SSD)')return 'Nothing comes out of SDI in 4K EXT (SSD).';
 if(p=='A/V Set>Audio Set>Equalizer'&&(V('A/V Set>Audio Set>INPUT1/2 Wind Cut')!='Off'||V('A/V Set>Audio Set>Int. Mic Wind Cut')=='On'))return 'Works only with both Wind Cut settings off.';
 return ''};
const shown=i=>{const r=real(i);if(i.edit||has(r)||r.a||!r.opts)return r.s||i.edit||r.a=='text'?'':r.a=='info'?'':'';return r.opts[r.v]??''};
/* a setting with its own sub-items opens a list that starts with the setting itself */
const kids=i=>i.opts?[{...i,s:null,self:i},...i.s]:i.s;
const self=i=>i.self||real(i);

/* ---------- picture ---------- */
const dBv=s=>+String(s).replace('dB','');
function exposure(){ /* how much lighter or darker the drawn picture gets, in stops. Zero is the set of values in the figure on page 64: F2.8, 1/60, ND 1/64. */
 const F=cam.full||cam.irisA,G=cam.full||cam.gainA,S=cam.full||cam.shutA,iso=V(LV+'Display Type>Gain')=='ISO',gv=V(CF+'GAIN '+cam.gsw),sh=cam.sh?STEP[cam.shi]:'1/60';
 const stops=iso?Math.log2(+gv.slice(3)/800):dBv(gv)/6;
 const e=F||G||S?+V(CF+'AE Level')/3:{OFF:6,'1/4':4,'1/16':2,'1/64':0}[cam.nd]+2*Math.log2(2.8/cam.F)+stops+Math.log2(eval1(sh)*60);
 return {e,f:F?2.8:cam.F,g:G?(iso?'ISO102400':''):gv,sh:S?'1/60':sh}}
/* GAIN L, M and H have a list in dB and one in ISO (page 112) */
function gainList(){const iso=V(LV+'Display Type>Gain')=='ISO';for(const [k,q,z] of [['L','0dB','ISO800'],['M','6dB','ISO1600'],['H','12dB','ISO3200']]){const i=ALL[CF+'GAIN '+k];if(iso==/ISO/.test(i.opts[0]))continue;i.db??=i.opts;i.opts=iso?[12800,10000,8000,6400,5000,4000,3200,2500,2000,1600,1250,1000,800,640,500,400].map(v=>'ISO'+v):i.db;i.v=i.d=i.opts.indexOf(iso?z:q)}}
const eval1=s=>1/+s.slice(2);
function view(){
 const x=exposure(),A=cam.full,t=n=>String(n).padStart(2,'0'),fr=cam.tc%60,s=Math.floor(cam.tc/60);
 const sys=V('System>Record Set>Record Format>System'),fr0=V('System>Record Set>Record Format>A Frame Rate')||'30p',fmt={'4K EXT (SSD)':'2160/'+fr0,'4K':'2160/'+fr0,HD:'1080/'+fr0,'High-Speed':'120/60fps\n1080/30p'}[sys]??'';
 const gl=cam.full||cam.gainA,L=V(CF+'User Switch Set>AE Lock'),wb=cam.wsw=='PRESET'?'P '+V('Camera Process>White Balance>'+(cam.alt?'Alternative Temp.':'Preset Temp.')):cam.wsw+' '+(cam.wsw=='A'?cam.memA:cam.memB);
 const lk=cam.lock&&/AE/.test(L);
 const o={off:!cam.on,bars:V(CF+'Bars')=='On',ev:x.e,zebra:V(AS+'Zebra')=='On',assist:V(AS+'Focus Assist')=='On'?{Blue:'#3f7dff',Red:'#ff3a3a',Green:'#38e05a'}[V(AS+'Focus Assist>Color')]:null,marker:V(MK)=='On'?{grid:V(MK+'>Grid Marker')=='On',safe:parseFloat(V(MK+'>Safety Zone'))||0,centre:V(MK+'>Center Mark')=='On',ar:V(MK+'>Aspect Ratio'),am:V(MK+'>Aspect Marker')}:null,
  expand:cam.exp,rec:cam.rec,info:cam.disp,fmt,live:cam.live,tc:`00:00:${t(s)}.${t(fr)}`,focus:(cam.focusA?'AF ':'MF ')+(V(LV+'Display Type>Focus')=='Feet'?'5.6ft':''),focusLock:cam.lockF,lock:cam.keys,ois:V(CF+'OIS')=='On',cs:V('Camera Process>Color Space'),toe:V('Camera Process>Black Toe')=='Normal'?'':V('Camera Process>Black Toe').toUpperCase(),ub:V(LV+'Display Type>TC/UB')=='UB',
  battery:V(LV+'Display Type>Battery')=='Time'?'282min':'',nd:cam.nd=='OFF'?'':'ND'+cam.nd,irisA:A||cam.irisA?(lk?'L':'A'):'',iris:'F'+x.f,shutA:A||cam.shutA?(lk?'L':'A'):'',shut:A||cam.shutA||cam.sh?x.sh:cam.shOff?'[OFF]':x.sh,ae:A||cam.irisA||cam.gainA||cam.shutA?'AE'+(V(CF+'AE Level')=='0'?'±0':V(CF+'AE Level')):' ',gainA:gl?(lk?'L':'A'):'',gain:x.g,wbA:A||cam.wbA?(cam.lock&&/FAW/.test(L)?'L':'A'):'',wb,awb:cam.awb,blink:cam.blink,mono:V('Camera Process>Color Gain')=='Off',sat:+V('Camera Process>Color Gain')||0};
 if(m&&cam.on){const h=here(),list=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-5);o.menu={title:h.title,fav:h.fav,edit:h.editing,n:list.length,top:h.top,cur:h.cur-h.top,rows:m.format?[]:list.slice(h.top,h.top+6).map(i=>{const r=self(i);return [(h.marks?.has(i)?'✗ ':'')+i.n,h.editing?'':shown(i),!!(r.path&&grey(r))]}),format:!!m.format,
   guide:m.ask?[['●','Set']]:m.pop?[['●','Set'],['◀','Cancel']]:h.editing?[['USER1','Exit'],['USER2','Delete'],['●','Move']]:h.fav?[['DISPLAY','Main']]:[['DISPLAY','Favorites'],['USER1','Add',fav.includes(self(list[h.cur]))||fav.length>=20]],pop:m.pop&&{opts:m.pop.opts,i:m.pop.i,old:m.pop.old},ask:m.ask}}
 return o}
const g=cv.getContext('2d');
function draw(){const st=view();drawScreen(g,800,480,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
let sayT='';const say=t=>{sayT=t};

/* ---------- explanation under the screen ---------- */
let last='',note='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'';const pg=p=>` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`;
 if(!m){h=note||`<b>${cam.on?'Shooting':'Camera off'}</b><p>${cam.on?'Press MENU/THUMB to open the menu, or try the buttons and switches. The layout and the readings come from the figures in the manual (pages 64, 68 and 159). They are examples, not live values: automatic iris and shutter always show the figure, and a reading the manual does not give stays empty. The picture is our own drawing.':'Turn POWER to ON to start.'}</p><p>${pg(cam.on?107:38)}</p>`}
 else{const i=here().list[here().cur],r=i&&self(i);if(i?.slot)h=`<b>System › Media › Format Media › Slot ${i.slot}</b><p>Choose the card to erase. Everything on it is deleted.</p><p>${pg(51)}</p>`;else if(!i||i.edit)h=`<b>${here().fav?'Favorites Menu':''}</b><p>${fav.length?'Your own menu, up to 20 items. Edit Favorites changes the order or removes items.':'Your own menu is still empty. In the Main Menu, select a setting and press FOCUS ASSIST/1 to add it.'}</p><p>${pg(155)}</p>`;
  else{const gr=grey(r);h=`<b>${r.path.split('>').join(' › ')}</b><p>${r.what}</p>${gr?`<p>${gr}</p>`:r.w?`<p>${r.w}</p>`:''}${r.opts?.length>1&&r.d>=0?`<p>Factory setting: ${r.opts[r.d]}</p>`:r.opts?.length>1&&r.v<0&&!/does not/.test(r.w||'')&&r.n!='Setup File'?'<p>The manual does not state a factory setting, so nothing is filled in.</p>':''}<p>${pg(r.p)}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=last){$('tip').innerHTML=h;last=h}}

/* ---------- switches ---------- */
const SW=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['FULL AUTO',['ON','OFF'],()=>cam.full?'ON':'OFF','full'],['IRIS',['Auto','Manual'],()=>cam.irisA?'Auto':'Manual','irissw'],['GAIN',['Auto','L','M','H'],()=>cam.gainA?'Auto':cam.gsw,'gainpick'],['SHUTTER',['Auto','Manual'],()=>cam.shutA?'Auto':'Manual','shutsw'],['WHT BAL',['Auto','B','A','PRESET'],()=>cam.wbA?'Auto':cam.wsw,'wbpick'],['ND FILTER',['OFF','1/4','1/16','1/64'],()=>cam.nd,'nd'],['KEYLOCK',['ON','OFF'],()=>cam.keys?'ON':'OFF','lock']];
$('sws').innerHTML=SW.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SW.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- actions ---------- */
const open=()=>{m={stack:[lastFav?favList():rootList()]}};let lastFav=false;
const enter=i=>{const r=self(i);if(i.slot){if(i.slot=='EXT'){say('No SSD adapter is inserted in this example.');return}m.format=1;m.ask={opts:['Format','Cancel'],i:1};m.do=()=>say('On the camera, the card would now be erased. Page 52 shows the progress screens.');return}if(i.edit){if(!fav.length){say('No items yet');return}const h={title:'Edit Favorites',editing:true,list:fav.map(x=>({ref:x,n:x.n})),cur:0,top:0,marks:new Set};m.stack.push(h);return}
 const gr=r.path&&grey(r);if(gr&&!i.s){say(gr);return}
 if((i.s||(i.ref&&r.s))&&!i.self){m.stack.push({title:bare(r.n),list:kids(r),cur:0,top:0,of:r});return}
 if(r.opts){m.pop={opts:r.opts,i:Math.max(0,r.v),old:r.v,item:r};return}
 if(r.a=='reset'){const scope=r.path=='System>Reset All'?'':r.up.path+'>';for(const p in ALL)if(p.startsWith(scope)&&ALL[p].opts)ALL[p].v=ALL[p].d;gainList();say('Settings are back at the factory values the manual marks. It does not show what the camera displays at this point.');return}
 if(r.path=='System>Media>Format Media'){m.stack.push({title:'Format Media',list:['A','B','EXT'].map(q=>({n:'Format Slot '+q,slot:q,s:0})),cur:0,top:0,of:r});return}
 if(r.a=='text'){say('On the camera this opens a screen of its own. It is explained here, not copied.');return}
 say('For information only.')};
const close=()=>{m=null};
const KEYOK=/^(power|nd|menuclose|close)/;
function act(a){sayT='';
 const [c,v]=a.split(/:(.*)/);
 if(!cam.on&&c!='power')return;
 if(cam.keys&&!m&&!/^(power|nd|lock|irisopen|irisclose|irismanual)/.test(c)&&!(c=='rec'&&V(CF+'KEYLOCK')!='Keylock All')&&c!='close'){say('Keys are locked');return}
 note='';const h=here();
 const A=(k,t)=>{if(cam.full){say('Fixed while FULL AUTO is on');return}cam[k]=t};
 switch(c){
 case 'power':cam.on=v=='ON';if(!cam.on){m=null;cam.rec=cam.live=false}break;
 case 'close':close();cam.exp=false;break;
 case 'menu':if(m)close();else open();break;
 case 'menuhold':case 'display':if(m){if(!m.pop&&!m.ask){lastFav=!m.stack[0].fav;m={stack:[lastFav?favList():rootList()]}}}else if(c=='display')cam.disp=!cam.disp;else if(V(CF+'Menu Access')=='Press and Hold')open();break;
 case 'cancel':if(!m){cam.exp=false}else if(m.pop)m.pop=null;else if(m.ask){m.ask=m.more=null;m.format=0}else back();break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(!m){if(cam.exp)break;if(cam.shutA||cam.full)say('Shutter is automatic');else if(!cam.sh)say('Shutter is off: press Set');else cam.shi=Math.max(0,Math.min(STEP.length-1,cam.shi-d));break}
  if(m.ask){m.ask.i=Math.max(0,Math.min(m.ask.opts.length-1,m.ask.i+d));break}if(m.pop){m.pop.i=(m.pop.i+d+m.pop.opts.length)%m.pop.opts.length;break}
  if(h.move){const j=h.cur+d;if(j>=0&&j<h.list.length){const t=h.list[h.cur];h.list[h.cur]=h.list[j];h.list[j]=t;h.cur=j}break}h.cur=(h.cur+d+h.list.length)%h.list.length;break}
 case 'left':case 'right':if(!m){if(cam.exp)break;const i=ALL[CF+'AE Level'],n=i.v+(c=='left'?1:-1);if(!cam.full&&!cam.irisA&&!cam.gainA&&!cam.shutA){say('AE level needs an automatic setting');break}i.v=Math.max(0,Math.min(i.opts.length-1,n));cam.lock=false;break}
  if(m.ask)break;if(m.pop){if(c=='left')m.pop=null;break}if(c=='left')back();else if(h.editing)h.move=!h.move;else enter(h.list[h.cur]);break;
 case 'set':if(!m){if(cam.exp)break;if(cam.shutA||cam.full)say('Press SHUTTER for manual first');else{cam.sh=!cam.sh;if(!cam.sh){cam.shOff=true;setTimeout(()=>{cam.shOff=false;draw()},3000)}}break}
  if(m.ask){const f=m.ask.i==0?m.do:m.more?.[m.ask.i];m.ask=m.more=null;m.format=0;f?.();break}if(m.pop){const it=m.pop.item;if(it.n=='Setup File')say('This step is explained here, not acted out.');else it.v=m.pop.i;m.pop=null;gainList();break}if(h.editing){h.move=!h.move;break}enter(h.list[h.cur]);break;
 case 'assist':if(!m){flip(AS+'Focus Assist');break}if(m.pop||m.ask)break;
  if(h.editing){m.ask={opts:['Save & Exit','Exit without Saving','Cancel'],i:0};m.do=()=>{const l=h.list.filter(i=>!h.marks.has(i)).map(i=>i.ref);fav.splice(0,99,...l);m={stack:[favList()]}};m.more={1:()=>{m={stack:[favList()]}}};break}
  if(!h.fav){const r=self(h.list[h.cur]);if(fav.includes(r))say('Already in Favorites');else if(fav.length>=20)say('Favorites is full (20 items)');else if(!r.path)say('This line cannot be added.');else{m.ask={t:'Add to Favorites Menu?',sub:bare(r.n),opts:['Add','Cancel'],i:0};m.do=()=>{fav.push(r);say('Added to Favorites')}}}break;
 case 'ois':if(m){if(h.editing){const i=h.list[h.cur];h.marks.has(i)?h.marks.delete(i):h.marks.add(i)}break}flip(CF+'OIS');if(V(CF+'OIS')=='On')setV(CF+'OIS>Hard Lock','Off');break;
 case 'online':if(m)break;if(V('System>Record Set>Record Format>System')!='HD'&&V('System>Record Set>Record Format>System')!='SD'){say('Live streaming works in HD and SD only');break}cam.live=!cam.live;setV('Network>Live Streaming>Live Streaming',cam.live?'On':'Off');break;
 case 'aelock':if(m)break;if(!cam.full&&!cam.irisA&&!cam.gainA&&!cam.shutA){say('AE Lock needs an automatic setting');break}cam.lock=!cam.lock;break;
 case 'zebra':if(!m)flip(AS+'Zebra');break;
 case 'marker':if(!m)flip(MK);break;
 case 'expand':if(m)break;if(V('System>Record Set>Record Format>System')=='SD')say('Not available in SD');else{cam.exp=!cam.exp;if(cam.exp&&V(CF+'User Switch Set>Expanded Focus')=='Limited Time')setTimeout(()=>{cam.exp=false;draw()},3000)}break;
 case 'rec':cam.rec=!cam.rec;if(cam.rec){m=null;cam.t0=performance.now()-cam.tc*1000/60}break;
 case 'full':cam.full=v=='ON';cam.lock=false;break;
 case 'lock':cam.keys=v=='ON';break;
 case 'nd':cam.nd=v;break;
 case 'gain':A('gainA',!cam.gainA);break;case 'gainman':A('gainA',false);break;case 'gainsw':cam.gsw=v;break;case 'gainpick':if(v=='Auto')A('gainA',true);else{A('gainA',false);cam.gsw=v}break;
 case 'wb':A('wbA',!cam.wbA);break;case 'wbman':A('wbA',false);break;case 'wbsw':cam.wsw=v;break;case 'wbpick':if(v=='Auto')A('wbA',true);else{A('wbA',false);cam.wsw=v}break;
 case 'awb':if(cam.full||cam.wbA){say('Press WHT BAL for manual first');break}if(cam.wsw=='PRESET')cam.alt=!cam.alt;else{const k='mem'+cam.wsw;cam.awb=cam.wsw;let n=0;const iv=setInterval(()=>{cam.blink=!cam.blink;if(++n>5){clearInterval(iv);cam.awb='';cam.blink=false;cam[k]='5600K'}draw()},300)}break;
 case 'shutter':A('shutA',!cam.shutA);break;case 'shutsw':A('shutA',v=='Auto');break;
 case 'iris':A('irisA',!cam.irisA);break;case 'irissw':A('irisA',v=='Auto');break;case 'irismanual':A('irisA',false);break;
 case 'irisopen':case 'irisclose':if(!cam.irisA&&!cam.full){const i=FN.indexOf(cam.F);cam.F=FN[Math.max(0,Math.min(FN.length-1,i+(c=='irisopen'?-1:1)))]}break;
 case 'irispush':if(cam.irisA||cam.full){say('Iris is already automatic');break}cam.F=2.8;break;
 case 'focus':cam.focusA=v=='AUTO';cam.lockF=false;break;
 case 'pushfocus':if(cam.focusA)cam.lockF=!cam.lockF;else say('The camera focused once and is back in manual.');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.tc=Math.floor((performance.now()-cam.t0)*60/1000);draw()},500)}
let tick=0;
const back=()=>{if(m.stack.length>1)m.stack.pop();else close()};
/* jump to a setting: walk down its path and put the cursor on it */
function go(path){if(!cam.on)cam.on=true;const it=ALL[path];if(!it){m=null;draw();return}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);m={stack:[rootList()]};lastFav=false;
 chain.forEach((c,n)=>{const h=here();h.cur=Math.max(0,h.list.findIndex(x=>(x.self||x)==c));if(n<chain.length-1)m.stack.push({title:bare(c.n),list:kids(c),cur:0,top:0,of:c})});
 if(it.s&&it.opts){m.stack.push({title:bare(it.n),list:kids(it),cur:0,top:0,of:it})}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*480;if(!m||m.pop||m.ask){act(m?'set':'menu');return}const n=Math.floor((y-54)/61),h=here();if(x>80&&x<720&&n>=0&&n<6&&h.top+n<h.list.length){if(h.top+n==h.cur)act('set');else{h.cur=h.top+n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',Escape:'cancel',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
