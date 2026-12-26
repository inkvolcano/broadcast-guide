/* Working touch screen of the JVC GY-HMZ1. How the menu moves: instructions page 85. Recording: pages 26 to 47. Playback: pages 57 to 59. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://archive.org/download/manualsbase-id-29355/29355.pdf#page=';
const ALL={};for(const m of MENU)for(const i of [m,...m.s]){const up=i==m?null:ALL[m.n],o=i.o?i.o.split('|'):null,path=up?m.n+'>'+i.n:m.n,x={...i,up,m:m.m||'vspq',path,opts:o?.map(v=>v.replace(/^\*/,'')),v:o?o.findIndex(v=>v[0]=='*'):-1,s:null};x.d0=x.v;ALL[path]=x}
for(const m of MENU)ALL[m.n].s=m.s.map(i=>ALL[m.n+'>'+i.n]);
const cam={on:true,still:false,play:false,d3:true,auto:true,rec:false,t0:0,t:0,adj:'',lock:false,zoom:1,zoomT:0,note:'',noteT:0,par:null,wt:1};
const A0=()=>({sh:'1/30',br:0,ir:'F1.8'});let vals={v:A0(),s:A0()};
/* values between the limits in the manual: whole shutter steps are not listed, so only the example and the limits are offered */
const RANGE={sh:()=>cam.still?['1/2','1/30','1/500']:['1/2','1/30','1/4000'],ir:()=>['F1.2','F1.8','F5.6']};
let nav=[],sayT='',ck=null;const pb={view:'index',i:0,pau:false,p:.11,info:false};
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},say=t=>{sayT=t},top=()=>nav.at(-1);
const cur=()=>cam.still?'IMAGE':'VIDEO',root=()=>cam.play?cur()+' PLAYBACK':cur(),K=()=>cam.still?'s':'v',mode=()=>cam.play?(cam.still?'q':'p'):K();
const V=(n,m=cur())=>{const i=ALL[m+'>'+n];return i&&i.v>=0?i.opts[i.v]:''},on=n=>V(n)=='ON';
const fmt=()=>V('3D VIDEO REC FORMAT','VIDEO');
const legal=i=>i.n=='VIDEO QUALITY'?(!cam.d3?['UXP','XP','SP','EP']:fmt()=='AVCHD'?['TXP','TSP']:['THR','TSR']):i.n=='HDMI OUTPUT'?(cam.d3?i.opts:['AUTO','480p']):i.opts;
const kids=i=>i.s.filter(k=>!(k.man&&cam.auto)&&!(k.d=='2D'&&cam.d3)&&!(k.d=='3D'&&!cam.d3));
const no=i=>i.n=='SYSTEM SELECT'&&(!cam.d3||fmt()=='AVCHD')?'Fixed at 60i in 2D and with 3D VIDEO REC FORMAT at AVCHD.':i.n=='SCENE SELECT'&&on('CINEMA')?'Not available while CINEMA is ON.':i.n=='SMILE LEVEL'&&V('TOUCH PRIORITY AE/AF')!='FACE TRACKING'?'Set TOUCH PRIORITY AE/AF to FACE TRACKING first.':'';
const DUR=754,t2=n=>String(n).padStart(2,'0'),hms=t=>{t=Math.floor(t);return Math.floor(t/3600)+':'+t2(Math.floor(t/60)%60)+':'+t2(t%60)};
const zmax=()=>cam.d3?5:cam.still?10:({'40x/DIGITAL':40,'200x/DIGITAL':200}[V('ZOOM')]||10);
const sg=(n)=>n==0?'±0':(n>0?'+':'')+(cam.still&&cam.adj!='par'?n.toFixed(1):n);
const manual=n=>!cam.auto&&V(n)=='MANUAL';
function view(hits){const T=now(),o={hits,off:!cam.on,v:cam.still?0:1,d3:cam.d3?1:0};if(o.off)return o;const n=top();
 {const m=V(cam.still?'REC MEDIA FOR IMAGE':'REC MEDIA FOR VIDEO','COMMON');if(m)o.sd=m=='SD CARD'?1:0}
 if(n){Object.assign(o,{k:n.k,title:n.title});const pg=l=>{n.pages=Math.max(1,Math.ceil(l.length/4));n.page=Math.min(n.page||0,n.pages-1);o.pages=n.pages;o.page=n.page;return l.slice(n.page*4,n.page*4+4)};
  if(n.k=='list'){o.gear=n.it.path=='COMMON';o.rows=pg(kids(n.it)).map(i=>{const v=i.v>=0&&legal(i).includes(i.opts[i.v])?i.opts[i.v]:'';return [i.n,v=='AUTO'?'A':v=='MANUAL'?'M':/^(OFF|ON)$/.test(v)?v:'']});o.cur=n.cur||o.rows[0]?.[0]}
  if(n.k=='choice')o.opts=pg(legal(n.it)).map(t=>({t,on:n.it.v>=0&&t==n.it.opts[n.it.v]}));
  if(n.k=='clock'){o.val=[''+ck[0],''+ck[1],''+ck[2],''+ck[3],t2(ck[4])];o.i=n.i}
  if(n.k=='parq')o.pm=cam.par!=null;return o}
 if(cam.play){if(pb.view=='index')return Object.assign(o,{k:'index'});return Object.assign(o,{k:'play',file:pb.i,pau:pb.pau,p:pb.p,t0:hms(pb.p*DUR),info:pb.info})}
 const a=vals[K()],q=V('VIDEO QUALITY');
 return Object.assign(o,{k:'cam',auto:cam.auto,adj:cam.adj,val:sg(cam.par||0),lock:cam.lock,fmt:fmt()=='AVCHD'?'AVCHD':'MP4',q:!cam.still?(V('SYSTEM SELECT')=='24p'&&cam.d3?'24P':legal(ALL['VIDEO>VIDEO QUALITY']).includes(q)?q:''):'',sz:cam.still&&!cam.d3?V('IMAGE SIZE').replace(/^.*\((.*)\)/,'$1'):'',
  dis:cam.still?0:{ON:1,'ON (AIS)':2}[V('DIS')]||0,br:manual('BRIGHTNESS ADJUST')||cam.adj=='br'?sg(a.br):'',sh:manual('SHUTTER SPEED')||cam.adj=='sh'?a.sh:'',ir:manual('APERTURE PRIORITY')||cam.adj=='ir'?a.ir:'',par:cam.d3&&cam.par!=null?sg(cam.par):'',
  scene:cam.auto||V('SCENE SELECT')=='OFF'||on('CINEMA')?'':V('SCENE SELECT'),wb:cam.auto||V('WHITE BALANCE')=='AUTO'?'':V('WHITE BALANCE'),grid:on('GRID'),macro:!cam.auto&&!cam.d3&&on('TELE MACRO'),back:!cam.auto&&on('BACKLIGHT COMP.'),zebra:!cam.auto&&/%/.test(V('ZEBRA')),touch:/ /.test(V('TOUCH PRIORITY AE/AF')),
  tl:V('TIME-LAPSE RECORDING').replace(/ .*|OFF/,''),wind:!cam.still&&on('WIND CUT'),xv:!cam.d3&&on('x.v.Color'),timer:cam.still?V('SELF-TIMER').replace('OFF','').replace('FACE DETECTION','FACE'):'',cs:cam.still&&/CONT/.test(V('SHUTTER MODE')),mic:on('MIC LEVEL'),zoomT:cam.zoomT>T,zoom:cam.zoom,zmax:zmax(),count:hms(cam.t),rec:cam.rec,note:cam.noteT>T?cam.note:''})}
const hits=[],pages=p=>[].concat(p).map(n=>`<a href="${PDF}${n}" target="_blank" rel="noopener">page ${n}</a>`).join(', ');
function draw(){hits.length=0;const s=view(hits);drawScreen(cv.getContext('2d'),800,450,s);const n=top(),it=n?.it;let h='';
 if(it)h=`<b>${it.n}</b><p>${it.what}</p>${it.w?`<p><mark>${it.w}</mark></p>`:''}${it.opts&&it.v<0?'<p>The manual does not say which choice is the factory setting, so none is marked.</p>':''}<p>Manual ${pages(it.p)}</p>`;
 else{const d=!cam.on?['The camera is off','Hold the power button, or open the monitor.',[26,122]]:n?({max:['Time left','Press INFO again, or tap the battery, for the battery. 0h46m is the example in the manual.',54],batt:['Battery left','The manual shows no example for the minutes, so they are empty. INFO closes this.',54],clock:['Clock setting','Tap a part of the date or time, change it with ∧ and ∨, then tap SET.',14],parq:['Parallax','AUTO is the factory setting. MANUAL lets you move the left and right pictures.',32]})[n.k]:cam.play?(pb.view=='index'?['Files on the camera','Tap a picture to open it. The pictures are our own drawings.',[57,58]]:['Playing','The times are the example in the manual. The buttons on the screen work.',58]):cam.adj?['Adjusting','Change the value, then tap SET.'+(/sh|ir/.test(cam.adj)?' The manual gives only the limits and one example, so the practice screen stops only there.':''),{par:32,br:38,sh:39,ir:40}[cam.adj]]:[cam.still?'Taking still images':'Recording video',(cam.auto?'i.A. is Intelligent Auto.':'M is Manual: the menu now also has focus, brightness, shutter, aperture and white balance.')+' The live picture is left black, as in the manual.',cam.still?[29,30]:[26,27]];h=`<b>${d[0]}</b><p>${d[1]}</p><p>Manual ${pages(d[2])}</p>`}
 if(sayT)h=`<p><mark>${sayT}</mark></p>`+h;$('tip').innerHTML=h;
 $('sws').innerHTML=[['',[['power',cam.on?'Power is on':'Power is off',cam.on],['d3','3D button '+(cam.d3?'(lit)':'(dark)'),cam.d3]]]].map(([n,b])=>`<div class="sw"><span>Power and 3D</span><div>${b.map(([a,t,p])=>`<button data-a="${a}" aria-pressed="${!!p}">${t}</button>`).join('')}</div></div>`).join('');
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify({...s,hits:undefined}))}}},'*')}
const openMenu=p=>nav.push({k:'list',title:p.replace(' PLAYBACK',''),it:ALL[p],page:0}),stop=()=>{cam.rec=false;cam.t=0},clear=()=>{nav=[];cam.adj=''};
const ADJ={'BRIGHTNESS ADJUST':'br','SHUTTER SPEED':'sh','APERTURE PRIORITY':'ir'};
const OTHER={'CLOCK ADJUST':()=>{ck=[1,1,2011,10,0];nav.push({k:'clock',title:'',i:null})}};
let act=function(a){sayT='';const c=a.indexOf(':'),q=c<0?'':a.slice(c+1),n=top();if(c>=0)a=a.slice(0,c);
 if(!cam.on&&a!='power'){say('The camera is off. Press the power button first');draw();return}
 const move=d=>{const v=vals[K()];if(cam.adj=='par')cam.par=(cam.par||0)+d;else if(cam.adj=='br'){const st=cam.still?.1:1,m=cam.still?2:6;v.br=Math.max(-m,Math.min(m,Math.round((v.br+d*st)*10)/10))}else if(cam.adj){const l=RANGE[cam.adj](),i=Math.max(0,l.indexOf(v[cam.adj]));v[cam.adj]=l[Math.max(0,Math.min(l.length-1,i+d))]}};
 switch(a){
 case 'power':cam.on=!cam.on;stop();clear();cam.play=false;cam.par=null;break;
 case 'd3':if(cam.d3&&V('SYSTEM SELECT','VIDEO')=='24p'){say('In 24p the camera cannot change to 2D');break}if(cam.rec){say('Stop recording first');break}cam.d3=!cam.d3;clear();cam.zoom=1;say(cam.d3?'3D mode. On the camera, hold the button until its light comes on':'2D mode. On the camera, hold the button until its light goes out');break;
 case 'vs':if(!cam.still&&V('SYSTEM SELECT','VIDEO')=='24p'&&cam.d3){say('In 24p the camera cannot change to still images');break}cam.still=!cam.still;stop();clear();pb.view='index';break;
 case 'iauto':if(cam.play){say('Works while recording');break}cam.auto=!cam.auto;clear();break;
 case 'mode':cam.play=!cam.play;stop();clear();pb.view='index';break;
 case 'rec':if(cam.still||cam.play){say('Choose video and the recording mode first');break}clear();if(cam.rec)stop();else{cam.rec=true;cam.t0=now()}break;
 case 'snap':if(cam.play){say('Choose the recording mode first');break}clear();cam.note='PHOTO';later('noteT',1200);break;
 case 'wide':case 'tele':if(cam.play){say('During video playback the zoom lever changes the volume');break}{const d=a=='tele'?1:-1,m=zmax(),st=cam.zoom+d>10?10:1;cam.zoom=Math.max(1,Math.min(m,cam.zoom+d*st));later('zoomT',2500)}break;
 case 'wt':act(cam.zoom>=zmax()?'wide':'tele');return;
 case 'info':if(cam.play){if(pb.view=='play'&&(pb.pau||cam.still))pb.info=!pb.info;else say('Pause a video first');break}if(n?.k=='max')nav=[{k:'batt'}];else if(n?.k=='batt')nav=[];else nav=[{k:cam.still?'batt':'max'}];break;
 case 'disp':cam.lock=!cam.lock;say(cam.lock?'All marks stay on the screen':'Some marks go away after about 3 seconds');break;
 case 'disp3':if(cam.play){act('d3');return}say(cam.d3?'Changes only what the monitor shows: 3D, LR MIX, the left picture or the right picture. This screen cannot show the difference':'Works in 3D mode');break;
 case 'par':nav.push({k:'parq'});break;
 case 'adj':if(cam.play){say('Works while recording');break}say('On the camera, hold ADJ for about 3 seconds, choose a function with the control dial and press ADJ. The manual does not picture that screen readably, so it is left out');break;
 case 'adjx':cam.adj='';break;case 'adjset':cam.adj='';say('Confirmed');break;case 'adj+':case 'dial+':case 'adj-':case 'dial-':if(cam.adj)move(/\+/.test(a)?1:-1);else say('Nothing to change. Set FOCUS, BRIGHTNESS ADJUST, SHUTTER SPEED or APERTURE PRIORITY to MANUAL first');break;
 case 'user':{const u=V('USER BUTTON SETTING');if(!u){say('The manual does not name the factory function of USER. Choose one in USER BUTTON SETTING');break}go((cur())+'>'+u);return}
 case 'menu':clear();openMenu(root());break;case 'gear':openMenu('COMMON');break;
 case 'x':clear();break;case 'back':nav.pop();break;case 'help':say(n?.it?.path&&!n.it.s?n.it.what:'On the camera, tap ? and then an item to read about it');break;
 case 'prev':n.page--;n.cur=null;break;case 'next':n.page++;n.cur=null;break;
 case 'item':{const i=ALL[n.it.path+'>'+q],w=no(i);n.cur=i.n;if(w){say(w);break}if(OTHER[i.n])OTHER[i.n]();else if(i.opts)nav.push({k:'choice',title:i.n,it:i,page:0});else{nav.at(-1).info=i;sayT=i.n+': '+i.what+' The next screens are not copied here, see page '+[].concat(i.p)[0]}break}
 case 'opt':{const i=n.it;if(!i.opts.includes(q))i.opts=[...i.opts,q];i.v=i.opts.indexOf(q);nav.pop();if(q=='MANUAL'&&ADJ[i.n]){nav=[];cam.adj=ADJ[i.n]}else if(q=='MANUAL'){nav=[];say('Move the focus with the buttons on the screen or the control dial, then tap SET')}else say(i.n+': '+q);if(i.n=='ZOOM')cam.zoom=1;break}
 case 'ck':n.i=+q;break;case 'ck+':case 'ck-':{const i=n.i,d=a=='ck+'?1:-1,r=[[1,12],[1,31],[2011,2099],[0,23],[0,59]][i];ck[i]+=d;if(ck[i]>r[1])ck[i]=r[0];if(ck[i]<r[0])ck[i]=r[1];break}case 'ckset':nav.pop();say('Next the camera asks for your region. Tap SAVE there');break;
 case 'file':pb.i=+q;pb.view='play';pb.pau=false;pb.info=false;pb.p=.11;break;case 'toindex':pb.view='index';break;case 'mediasw':{const i=ALL['COMMON>REC MEDIA FOR '+cur()];i.v=i.v==1?0:1;break}
 case 'trash':say('Opens the pictures to choose what to delete, see page 70');break;case 'page':say('Shows other files. This practice camera has only these');break;
 case 'pb':if(q=='pp'){pb.pau=!pb.pau;pb.info=false}else if(q=='prev'){pb.p=0;if(cam.still)pb.i=(pb.i+6)%7}else if(q=='next'){pb.i=(pb.i+1)%7;pb.p=0}else pb.p=Math.max(0,Math.min(1,pb.p+(q=='ff'?.1:-.1)));break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.t=(now()-cam.t0)/1000;draw()},500)};
let tick=0;
const act0=act;act=function(a){if(a=='par:auto'){cam.par=null;nav=[];sayT='';draw();return}if(a=='par:man'){nav=[];cam.adj='par';cam.par=cam.par||0;sayT='';draw();return}act0(a)};
/* open a setting straight away: go to a mode that shows it and walk down its path */
function go(path){sayT='';const it=ALL[path];clear();cam.on=true;stop();if(!it){draw();return}const top0=it.up||it;
 if(top0.m!='vspq'){cam.still=/s|q/.test(top0.m);cam.play=/p|q/.test(top0.m);pb.view='index'}
 if(it.man)cam.auto=false;if(it.d)cam.d3=it.d=='3D';if(top0.path=='COMMON')openMenu(root());openMenu(top0.path);
 if(it.up){const l=top();l.page=Math.floor(Math.max(0,kids(it.up).indexOf(it))/4);l.cur=it.n;const w=no(it);if(w)sayT=w;if(OTHER[it.n])OTHER[it.n]();else if(it.opts)nav.push({k:'choice',title:it.n,it,page:0})}
 draw();if(it.up&&!it.opts&&!OTHER[it.n])$('tip').innerHTML=`<b>${it.n}</b><p>${it.what}</p>${it.w?`<p><mark>${it.w}</mark></p>`:''}<p>Its next screens are not copied here. Manual ${pages(it.p)}</p>`}
const tap=(x,y)=>{for(let i=hits.length;i--;){const [a,b,w,h,c]=hits[i];if(c&&x>=a&&x<=a+w&&y>=b&&y<=b+h){if(c=='seek'){sayT='';pb.p=Math.max(0,Math.min(1,(x-180)/430));draw()}else act(c);return true}}return false};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();tap((e.clientX-r.left)/r.width*800,(e.clientY-r.top)/r.height*450)});
cv.addEventListener('keydown',e=>{const a={Escape:nav.length>1?'back':'x',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act:a=>act(a),go,cam,ALL,view,tap,hits,get nav(){return nav}};
}
