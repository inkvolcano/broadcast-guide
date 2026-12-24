/* Working copy of the menus and buttons. Rules from LCT2014-001A, pages 4 to 20. */
{
const $=i=>document.getElementById(i),cv=$('c'),NAME='DT-V1710CG',PH=600;
cv.width=1200;cv.height=PH*1.5;cv.style.aspectRatio='800/'+PH;const g=cv.getContext('2d');
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,key(i)].join('>')};if(c.free)c.val=0;else if(c.o){c.v=c.o.indexOf(c.d);if(c.v<0)throw Error('bad start '+c.path)}c.v0=c.free?c.val:c.v;if(i.s)c.s=copy(i.s,[...path,key(i)]);return c});
const TREE=copy(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const MM='MAIN MENU>',SU='SET-UP MENU>',AM=MM+'AREA MARKER>',CM=MM+'COLOR MATRIX>',AP=MM+'APERTURE CONTROL>',FS=SU+'FUNCTION SETTING>',PS=SU+'PICTURE SUB ADJ.>',CT=SU+'COLOR TEMP./BAL.>',SP=SU+'SIZE/POSI. ADJ.>',DA=SU+'DISTORTION ADJ.>',ST=SU+'STATUS DISPLAY>';
const V=p=>{const i=ALL[p];return i&&i.v!=null?i.o[i.v]:null},set=(p,v)=>{const i=ALL[p];if(i&&i.o){const n=i.o.indexOf(v);if(n>=0)i.v=n}};
/* example: the video card in SLOT 1, the component/RGB card in SLOT 2 and the IF-C51HSDG in SLOT 3. The formats are in the table on page 27 */
const SIG={A:{c:'VIDEO',f:'NTSC',four:1,ntsc:1},B:{c:'VIDEO',f:'PAL',four:1,pal:1},C:{c:'COMPO.',f:'480/60i',four:1,sd:1},D:{c:'RGB',f:'720/60p',rgb:1},E:{c:'HDSDI-1',f:'1080/60i',sdi:1},F:{c:'---',none:1}};
const cam={on:true,inp:'E',sync:true,mute:false,mono:false,area:false,under:false,cross:false,asp:false,deg:0,chk:0,status:0,msg:'',tally:0,rset:0,k:{phase:0,chroma:0,bright:0,contrast:0},ch:0};
let m=null,ask=null,sm=null,vol=0,say='',tim=0,mt=0,dt=0;const CHK=['','R','G','B'],S0=()=>SIG[cam.inp],four=()=>!!S0().four&&!cam.asp,on=()=>cam.sync&&!S0().none;
const flash=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(mt);mt=setTimeout(()=>{cam.msg='';draw()},2500)};
const stat=()=>{if(V(ST+'STATUS DISPLAY')=='OFF')return;cam.status=1;clearTimeout(tim);tim=setTimeout(()=>{cam.status=0;draw()},3000)};
/* page 17: the channels that each group offers, in the order of the manual */
const chans=()=>({'1G':['1ch','2ch','3ch','4ch','1-2ch','3-4ch','1-4ch'],'2G':['5ch','6ch','7ch','8ch','5-6ch','7-8ch','5-8ch'],'1-2G':['1ch','2ch','3ch','4ch','5ch','6ch','7ch','8ch','1-2ch','3-4ch','5-6ch','7-8ch','1-4ch','5-8ch','AUTO']})[V(FS+'E.AUDIO GROUP')];
/* rows that depend on the signal */
const vis=i=>{const s=S0();return {rgbx:!s.rgb,wide:!four(),phase:!s.rgb&&!s.pal,ntsc:s.ntsc,sd:s.sd,man:V(CM+'SELECT')=='MANUAL'}[i.sig]??true};
const here=()=>m.stack.at(-1),rows=h=>h.l.filter(vis);
const val=i=>{if(i.free){const [a,b]=i.lim;return i.val==a?'MIN':i.val==b?'MAX':a?n3(i.val):'';}if(i.path==CM+'SELECT'&&i.v==0)return /NTSC|PAL|480|576/.test(S0().f)?'ITU601':'ITU709';return i.o?i.o[i.v]:null};
const barOf=i=>{if(i.free){const [a,b]=i.lim;return (i.val-a)/(b-a)}return i.o&&i.o.length>6?i.v/(i.o.length-1):null};
const open=(l,title,of)=>{m=m||{stack:[]};m.stack.push({l,title,of,cur:0})};
function view(){const s=S0(),v={off:!cam.on,sync:on()};if(!cam.on)return v;v.four=four();v.wide=!v.four;v.under=cam.under;v.mono=cam.mono;v.check=CHK[cam.chk];const K=cam.k,P=n=>(+V(PS+n))/4;v.sat=Math.max(0,1+(K.chroma+(s.rgb?0:P('CHROMA')))/10);v.hue=(K.phase+(vis(ALL[PS+'PHASE'])?P('PHASE'):0))/12;v.bri=(K.bright+P('BRIGHT'))*6;v.con=1+(K.contrast+P('CONTRAST'))/14;
 const N=n=>+V(SP+n);v.adj={hs:N('H.SIZE'),vs:N('V.SIZE'),hp:N('H.POSITION'),vp:N('V.POSITION'),rot:+V(DA+'ROTATION')};
 if(cam.area){const r=cam.rset?'R-':'';v.marks={sel:V(AM+r+'MARKER SELECT'),asp:V(AM+r+'ASPECT SELECT'),safe:V(AM+r+'SAFETY MARKER')};if(s.rgb&&/HALF/.test(v.marks.sel))v.marks.sel='OFF'}
 const c=V(ST+'LEVEL METER ch');if(c!='OFF'&&s.sdi){const [l,r]=c=='1-8'?['1234','5678']:c.split(':'),t=V(ST+'BAR TYPE');v.meter={l:l.split(''),r:r.split(''),white:t=='3COLORS'?'':'#fff',half:t=='W.50',high:V(ST+'BAR BRIGHTNESS')=='HIGH',ref:parseInt(V(ST+'REFERENCE LEVEL')),over:parseInt(V(ST+'OVER LEVEL'))}}
 /* status figure on page 19 */
 if(cam.status&&!m)v.status=['INPUT '+cam.inp,...(s.none?[]:[s.c]),on()?s.f:'NO SYNC',V(CT+'COLOR TEMP.'),...(V(FS+'SYNC SELECT')=='EXT.'?['EXT. SYNC']:[])];
 v.msg=cam.msg;if(sm){const i=sm.l[sm.i];v.sub={n:i.n,v:val(i),bar:barOf(i),up:V(MM+'sub menu POSI.')=='UPPER'}}
 else if(m){const h=here(),l=rows(h),top=m.stack.length==1,info=h.of.info;v.menu={title:h.title,cur:info?-1:h.cur,rows:l.map(i=>({n:i.n,ic:i.a?(i.a=='sub'?'sub':'reset'):'',v:i.s?null:val(i)})),vx:info?300:h.of==ALL['MAIN MENU']?404:h.of==ALL['SET-UP MENU']?420:520,guide:info?['EXIT:','[MENU']:top?['EXIT:','[MENU','ENTER:','[+','SELECT:','[UD']:['EXIT:','[MENU','ADJUST:','[-','[+','SELECT:','[UD']}}
 return v}
const tl=()=>cam.on&&cam.tally?(V(FS+'TALLY SELECT')=='RED'?'#e23b3b':'#38b24a'):'';
function lamps(){const L={};if(!cam.on)return L;L['in'+cam.inp]=1;L.color=cam.mono;L.under=cam.under;L.cross=cam.cross;L.area=cam.area;L.check=!!cam.chk;L.aspect=cam.asp;L.degauss=!!cam.deg;return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URL0}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';const one=i=>{const o=optT(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(i.p)}</p>`};
 if(ask)h=`<b>${esc(ask.n)}</b><p>The monitor now asks you to confirm. The manual does not show that message. The right arrow resets, and MENU goes back without a change.</p><p>${pg(ask.p)}</p>`;else if(sm)h=one(sm.l[sm.i])+'<p>Up and down go to the next setting. MENU goes back to the menu.</p>';
 else if(m)h=one(here().of.info?here().of:rows(here())[here().cur]);
 else if(vol)h=`<b>VOLUME</b><p>A volume bar shows on the screen now. The manual does not show what it looks like. Left and right change the volume.${S0().sdi?` Up and down pick the embedded sound. Chosen now: ${chans()[cam.ch%chans().length]}.`:''}</p><p>${pg([4,17])}</p>`;
 else h=`<b>${cam.on?'INPUT '+cam.inp:'Standby'}</b><p>${cam.on?'Press MENU for the MAIN MENU, or hold down and press left for the SET-UP MENU.':'Press the power button to switch the monitor on.'}</p>`;{const v=view();$('mx').hidden=!(!v.off&&!v.black&&v.meter&&v.sync&&!v.menu&&!v.status)}$('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){const st=view();drawScreen(g,1200,PH*1.5,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));$('sync').setAttribute('aria-pressed',!cam.sync);$('tal').setAttribute('aria-pressed',!!cam.tally);$('rs').setAttribute('aria-pressed',!!cam.rset);
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:cam.on,tally:tl()}}},'*')}
const adj=(i,d)=>{if(i.fix||i.a)return;if(i.free){const [a,b]=i.lim;i.val=Math.max(a,Math.min(b,i.val+d));return}
 if(!i.o)return;const num=i.o.length>6;if(num)i.v=Math.max(0,Math.min(i.o.length-1,i.v+d));else i.v=(i.v+d+i.o.length)%i.o.length;if(i.path==SP+'H.SIZE'&&cam.under&&i.v<20){i.v=20;say='In under scan H.SIZE only goes from 00 to +20'}
 if(S0().rgb&&/MARKER SELECT/.test(i.n))while(/HALF/.test(i.o[i.v]))i.v+=d;if(/ZOOM$/.test(i.n))say='The picture here does not zoom, because the manual does not show the result';
 if(m&&!sm)here().cur=Math.max(0,rows(here()).indexOf(i))};
const doReset=i=>{const all=i.path==SU+'all reset',base=all?'':i.up.path+'>';for(const p in ALL)if(p.startsWith(base)){const q=ALL[p];if(q.free)q.val=0;else if(q.o)q.v=q.v0}
 if(all){cam.mono=cam.area=cam.under=cam.cross=cam.asp=false;cam.chk=0;m=null;stat();say='All settings are back to their first values'}else{say=`${i.up.n} is back to its first values`;here().cur=Math.min(here().cur,rows(here()).length-1)}};
const doIt=i=>{if(i.a=='reset')ask=i;else sm={l:rows(here()).filter(q=>!q.a&&!q.s),i:0}};
const close=()=>{m=ask=sm=null;vol=0},locked=()=>V(SU+'CONTROL LOCK')=='ON';
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined,tog=k=>cam[k]=v?v=='ON':!cam[k];say='';
 if(c=='power'){cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat();draw();return}
 if(c=='close'){if(!cam.on)cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');set(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;stat();draw();return}if(c=='rset'){cam.rset=cam.rset?0:1;say=cam.rset?'The markers now use the R- settings':'';draw();return}
 if(!cam.on){say='The monitor is on standby';draw();return}
 if(c=='setup'){close();open(ALL['SET-UP MENU'].s,'SET-UP MENU',ALL['SET-UP MENU']);draw();return}
 const inLock=m&&m.stack[0].of==ALL['SET-UP MENU']&&locked();if(locked()&&!inLock){flash('Control lock on!','The monitor is locked. Open the SET-UP MENU and set CONTROL LOCK to OFF');draw();return}
 const RGB=()=>{if(!S0().rgb)return false;say='This button does not work with an RGB signal';return true};
 switch(c){
 case 'menu':vol=0;if(ask)ask=null;else if(sm)sm=null;else if(m){m.stack.pop();if(!m.stack.length)m=null}else open(ALL['MAIN MENU'].s,'MAIN MENU',ALL['MAIN MENU']);break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(ask)break;if(sm){sm.i=(sm.i+d+sm.l.length)%sm.l.length;break}
  if(m){const h=here(),n=rows(h).length;if(!h.of.info)h.cur=(h.cur+d+n)%n}else if(vol&&S0().sdi){const n=chans().length;cam.ch=(cam.ch%n-d+n)%n}
  else if(c=='up'){cam.mute=!cam.mute;say=cam.mute?'The sound is off':'The sound is on again'}else say='Without a menu the down arrow has no job of its own. Hold it and press the left arrow for the SET-UP MENU';break}
 case 'left':case 'right':{const d=c=='left'?-1:1;if(ask){if(d>0){const i=ask;ask=null;doReset(i)}break}if(sm){adj(sm.l[sm.i],d);break}
  if(m){if(here().of.info)break;const i=rows(here())[here().cur];if(i.s){if(d>0)open(i.s,i.n,i)}else if(i.a){if(d>0)doIt(i)}else adj(i,d)}
  else{vol=1;cam.mute=false}break}
 case 'in':close();if(cam.inp!=v){cam.inp=v;cam.mono=cam.asp=cam.cross=false;cam.chk=0}stat();if(S0().none)say='The card in SLOT 3 has only one input, so F has no signal';break;
 case 'color':if(!RGB())tog('mono');break;
 case 'check':if(!RGB())cam.chk=v!=null?+v:(cam.chk+1)%4;break;
 case 'cross':if(!RGB()){tog('cross');if(cam.cross)say='The monitor now shows the sync parts of the signal. The manual does not picture this, so the picture here stays the same'}break;
 case 'under':tog('under');break;
 case 'aspect':if(!S0().four){say='The example signal on this input is already 16:9. Try it on input A, B or C';break}tog('asp');break;
 case 'area':tog('area');if(cam.area&&[...rows({l:ALL[MM+'AREA MARKER'].s})].filter(i=>!/ASPECT/.test(i.n)&&/^R-/.test(i.n)==!!cam.rset).every(i=>V(i.path)=='OFF'))say='Nothing shows yet. First pick a marker under AREA MARKER in the MAIN MENU';break;
 case 'degauss':cam.deg=1;say='The monitor removes magnetism from the tube. The lamp goes off when it is ready';clearTimeout(dt);dt=setTimeout(()=>{cam.deg=0;say='';draw()},2500);break;
 case 'knob':{const [k,d]=v.split(':'),n=d=='+'?1:-1;cam.k[k]=Math.max(-5,Math.min(5,cam.k[k]+n));break}
 }draw()}
function go(path){if(!cam.on)cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}for(let i=it;i;i=i.up)if(!vis(i)){if(i.sig=='man')set(CM+'SELECT','MANUAL');else cam.inp={ntsc:'A',sd:'C'}[i.sig]||'E',cam.asp=false}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);for(let n=1;n<chain.length;n++){const u=chain[n-1];open(u.s,u.n,u);here().cur=rows(here()).indexOf(chain[n])}if(!m)open(it.s,it.n,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(!m){act(cam.on?'menu':'power:ON');return}if(ask||sm){act('right');return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*PH,h=here(),n=rows(h).length,i=Math.floor((y-139)/37);if(h.of.info){act('menu');return}if(i>=0&&i<n){const k=i;if(k==h.cur)act('right');else{h.cur=k;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('400 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
