/* Practice panel of the PR-1000HD and the PR-80: a working copy of their screens. What the Owner's Manual does not say is told under the screen. */
{
const $=s=>document.querySelector(s),M=PRM,{H,DATA,LOOP}=M,DEV=H?'PR-1000HD':'PR-80',clone=o=>JSON.parse(JSON.stringify(o)),FPS=30,KEY='12345678QWERTYUIASDFGHJKZXCVBNM,';
const FAC={};for(const o of M.items)if(!['clip','pro','sch'].includes(o.tab)&&(o.o.length||o.k=='in'||o.id=='play/aud'||o.id=='play/spd'))FAC[o.id]=o.d;
const MIDI=M.items.filter(o=>o.tab=='midi').map(o=>o.id);
const par=(loop='Loop')=>({loop,tp:1,tc:1,dis:H?'OFF':'OFF',dt:'0.0',col:'OFF',lev:.79,pb:100,sca:'Scale to Screen',st:'Start From In Point'});
let sd=1;const mk=(n,len,loop)=>({n,m:n,s:sd++,len,i:0,o:len,th:0,par:par(loop)});
const project=(name,full)=>{sd=1;const c=full?DATA.clips.map(([n,l,p])=>mk(n,l,p)):[];const pal=Array.from({length:20},(_,i)=>({n:'Palette '+(i+1),c:Array.from({length:32},(_,j)=>i?null:c[j]||null)}));
 const mats=(full?DATA.mats:[]).map((n,i)=>{const k=c.find(x=>x.n==n);return {n,s:k?k.s:40+i,len:k?k.len+1:300,th:0,off:DATA.off.includes(i)}});if(full)for(let j=0;j<8;j++)pal[1].c[j]={...clone(c[(j*5+8)%32])};
 return {name,pal,mats,auto:full&&!H?'ON':'OFF',ap:1,ac:1,keep:'OFF',dirty:0,sch:[],on:'OFF'}};
const IDS=new Set(M.items.map(o=>o.id));
const S={door:0,tray:0,sw:1,scr:'sel',dlg:[],menu:null,drop:null,v:{...FAC},sl:{},dr:'',pr:'',im:null,projs:{},pal:0,cl:H?7:0,mt:H?2:0,cs:0,adv:0,pf:0,prev:0,scrub:0,find:'',ty:'',play:null,main:null,ins:null,bus:0,dual:0,tb:0,wh:null,aud:.8,spd:H?1:.5,cc:{h:0,s:0,v:0},ccp:0,fx:[0,0,0,0],fxon:1,bar:0,mask:0,fade:null,old:null,q:null,vl:0,cap:{rec:0,n:0,d:0,deck:0,auto:0,cut:0},sch:[],si:-1,quick:0,palw:0,clip:null,rc:0,foc:'play/loop',note:'',saved:{}};
S.projs=Object.fromEntries(DATA.dr.map((d,i)=>[d[0],i==(H?1:0)?DATA.pr.slice():[]]));if(H)S.projs['Removable HDD1']=[];S.prj=project(DATA.name,1);S.sch=S.prj.sch;S.disk=clone(S.prj);
const J=()=>S.prj,C=()=>J().pal[S.pal].c[S.cl],say=t=>{S.note=t},dirty=()=>{J().dirty=1},ask=(q,b,x={})=>S.dlg.push({t:'ask',q:[].concat(q),b,pw:!/shut down|current project|empty trash/.test(q),...x}),topd=()=>S.dlg[S.dlg.length-1],close=()=>{S.dlg.pop();S.ty=''};
const CT=()=>S.v['sys/sk']||'Ctrl';
const inP=()=>S.scr=='play'||S.scr=='edit',tnum=()=>parseFloat(S.v['play/time'])||0;
/* ---------- playing ---------- */
const q0=(p,k)=>{const c=J().pal[p].c[k];return c&&{p,k,c,f:c.par.st&&c.par.st[11]=='t'&&!H?c.th:c.i,run:1}};
function playc(p,k){const n=q0(p,k);if(!n)return;S.wh=null;if(S.v['play/auto']!='OFF'&&p!=S.pal)S.pal=p;if(S.dual){if(S.bus)S.ins=n;else S.main=n;return}
 const same=S.play&&S.play.p==p&&S.play.k==k;if(same&&!S.play.run){S.play.run=1;return}const tt=n.c.par.dis=='ON'?+n.c.par.dt:tnum(),ty=S.v['play/type'];
 if(tt&&(S.play||!ty.includes('cut'))){S.tr={n,tt:tt*FPS,t:S.play||ty=='Dissolve'?0:tt*FPS/2,ty,half:0};S.old=S.play}else{S.play=n;S.tr=null;S.fade=null}}
function stop(){const j=J();if(S.dual){if(S.bus)S.ins=null;else S.main=null;return}if(S.play&&tnum()&&S.v['play/type']!='Dissolve'){S.tr={n:null,tt:tnum()*FPS,t:0,ty:S.v['play/type'],half:0};S.old=S.play}else{S.play=null;S.fade=null;S.tr=null}if(j.keep=='ON'&&j.auto=='ON'&&S.v['play/loop']=='ON')keep()}
const keep=()=>{const j=J(),n=q0(j.ap-1,j.ac-1);if(n){S.play=n;S.tr=null;S.fade=null;if(S.v['play/auto']!='OFF')S.pal=j.ap-1}};
const next=(p,k,d=1)=>{const c=J().pal[p].c;for(let i=1;i<=32;i++){const j=(k+d*i+64)%32;if(c[j])return j}return k};
const rng=()=>(S.v['midi/rng']||'0.5-1.0-1.0').replace(/^-/,'m').split('-').map(x=>parseFloat(x.replace('m','-'))),speed=()=>{const [a,b,c]=rng(),s=S.spd;if(H)return .5+.5*s;return s<.5?a+(b-a)*s*2:b+(c-b)*(s-.5)*2};
function step(q){if(!q||!q.run)return 0;const c=q.c,L=c.par.loop,on=S.v['play/loop']=='ON',v=speed()*c.par.pb/100;q.f+=3*v;const end=q.f>=c.o||q.f<c.i;if(!end)return 1;const st=v<0?c.o:c.i;
 if(!on||L=='One Shot'){q.f=v<0?c.i:c.o;q.run=0;if(J().keep=='ON'&&J().auto=='ON'&&on&&q==S.play)keep();return 1}if(L=='Loop'){q.f=st;return 1}
 if(L=='Select Next Clip'){const n=next(q.p,q.k);if(H&&q==S.play){S.play=q0(q.p,n);S.play.run=0}else{q.f=c.o;q.run=0;S.wh=n}return 1}
 let [p,k]=L=='Play Target Clip'?[c.par.tp-1,c.par.tc-1]:[q.p,next(q.p,q.k)];const n=q0(p,k);if(!n){q.f=c.o;q.run=0;return 1}if(q==S.play)playc(p,k);else Object.assign(q,n);return 1}
function tick(){let m=0;const x=S.tr;if(S.scr=='play'&&!S.dlg.length||S.scr=='play'){if(x){x.t+=3;const u=Math.min(1,x.t/x.tt),w=x.ty.startsWith('White')?'#fff':'#000',cut=x.ty.includes('cut');m=1;if(x.ty=='Dissolve'){if(!x.half){x.half=1;S.play=x.n}S.fade=['x',1-u];if(u>=1){S.tr=S.fade=S.old=null}}else if(cut){S.fade=[w,u];if(u>=1){S.play=x.n;S.tr=S.fade=S.old=null}}else{if(u>=.5&&!x.half){x.half=1;S.play=x.n}S.fade=[w,u<.5?u*2:2-2*u];if(u>=1){S.tr=S.fade=S.old=null}}}
  m|=S.dual?step(S.main)|step(S.ins):step(S.play)}
 if(S.scr=='edit'&&S.prev){const c=C();if(c){S.pf+=3;if(S.pf>=(S.prev==2?c.o:c.len)){S.pf=S.prev==2?c.o:c.len;S.prev=0}m=1}}
 if(S.cap.deck==1){S.cap.d+=3;m=1}if(S.cap.rec){S.cap.n+=3;if(S.cap.auto&&S.cap.n%90==0)S.cap.cut++;m=1}return m}
/* ---------- windows ---------- */
const openW=k=>{S.menu=S.drop=null;if(k=='open'||k=='imp'){S.dr=k=='open'?DATA.dr[H?1:0][0]:DATA.dr[1][0];S.pr='';S.im=null;if(k=='imp'&&!H)S.projs['DVHD120']=['DV-HD120N1','Project-2','Promotion','Project-1']}if(k=='sch'){S.si=-1;S.schb=clone(S.sch)}if(k=='midi')S.bak=clone(S.v);if(k=='vid'){S.bak=clone(S.v);S.bsl=clone(S.sl)}if(k=='cap')S.cap={rec:0,n:0,d:0,deck:0,auto:0,cut:0};S.dlg.push({t:k})};
const toSel=()=>{S.scr='sel';S.dlg=[];S.play=S.main=S.ins=null;S.tr=S.fade=null;S.prev=0};
function off(){S.scr='off';S.dlg=[];S.menu=S.drop=null;S.play=S.main=S.ins=null;S.tr=S.fade=null;say(H?'The unit is off. For good: also set the power switch on the rear to [o].':'The unit is off.')}
function boot(){S.scr='boot';S.b=6}
function booted(){const b=S.v['sys/boot'];toSel();if(b[7]=='P'){S.scr='play';autoplay()}else if(b[7]=='E')say('Now the Editor starts. It is explained in the DV-7DL PRO manual, not here.')}
const autoplay=()=>{const j=J();if(j.auto=='ON'&&S.v['play/loop']=='ON'){const n=q0(j.ap-1,j.ac-1);if(n){S.pal=j.ap-1;S.play=n;S.wh=null}}};
const reboot=t=>{off();boot();say(t)};
const saveq=f=>{if(!J().dirty)return f();ask('Would you like to save the current project?',[['Save','svq'],['Discard','dsq'],['Cancel','cancel']],{f})};
const matof=n=>J().mats.findIndex(m=>m.n==n),uniq=(l,n)=>{let k=n,i=2;while(l.includes(k))k=n+' '+i++;return k};
const addm=(n,len)=>{J().mats.push({n:uniq(J().mats.map(m=>m.n),n),s:sd++,len,th:0,off:1});S.mt=J().mats.length-1;dirty()};
const assign=(m,k)=>{const x=J().mats[m];if(!x)return;J().pal[S.pal].c[k]=mk(x.n,Math.max(1,x.len-1));Object.assign(J().pal[S.pal].c[k],{s:x.s,m:x.n});x.off=0;S.cl=k;S.pf=0;dirty()};
/* ---------- menus with the right mouse button ---------- */
const mnu=(x,y,it,o={})=>{S.menu={x,y,it,...o}},chkm=(n,i)=>[n,()=>{S.v[i]=S.v[i]=='OFF'?'ON':'OFF';S.foc=i},{chk:S.v[i]!='OFF'}];
function right(h,x,y){const [a,...r]=(h?.[4]||'').split(':'),n=+r[0];
 if(a=='mon')return mnu(x,y,[chkm('Show remain time','play/rem'),chkm('Show current time','play/cur'),0,chkm('Pause at fields','play/fld'),0,chkm('Change palette view automatically','play/auto'),chkm('Show transport control','play/tra')],{c:1,w:220});
 if(a=='clip'){const q=S.play;if(q&&q.p==S.pal&&q.k==n&&q.run){q.run=0;return}const nq=q0(S.pal,n);if(nq){nq.run=0;S.wh=null;if(S.dual)S[S.bus?'ins':'main']=nq;else S.play=nq}return}
 if(!H&&(a=='bar'||a=='mask'||a=='fx')){const i=a=='fx'?'play/fx'+n:'play/'+a;S.foc=i;return mnu(x,y,M.by(i).o.map(o=>[o,()=>{S.v[i]=o;if(a=='bar')S.bar=1;if(a=='mask')S.mask=1},{chk:S.v[i]==o}]),{c:1,w:220})}
 if(a=='epal'){S.pal=n;S.foc='clip/loop';const sw=d=>()=>{const p=J().pal,j=n+d;if(p[j]){[p[n],p[j]]=[p[j],p[n]];S.pal=j;dirty()}};return mnu(x,y,[['Rename',()=>type('paln')],0,['Swap with previous',sw(-1),{dim:!n}],['Swap with next',sw(1),{dim:n>18}],0,['Clear palette',()=>{J().pal[n].c.fill(null);dirty()}],0,...(H?[]:[['Open palette window',()=>{S.palw=1}],0]),['Set loop mode of all clips to ...',null,{sub:1}]])}
 if(a=='eclip'){S.cl=n;S.pf=C()?.i||0;const c=C();return mnu(x,y,[...(S.palw?[]:[['Rename',()=>type('clipn'),{dim:!c}],0]),['Cut',()=>{S.clip=clone(c);J().pal[S.pal].c[n]=null;dirty()},{dim:!c}],['Copy',()=>{S.clip=clone(c)},{dim:!c}],['Paste',()=>{J().pal[S.pal].c[n]=clone(S.clip);dirty()},{dim:!S.clip}],['Clear',()=>{J().pal[S.pal].c[n]=null;dirty()},{dim:!c}],0,['Find material',()=>{S.mt=Math.max(0,matof(c.m));S.palw=0;if(matof(c.m)<0)say('This clip has no material with the same name in the picture of the manual.')},{dim:!c}],['Import material to here',()=>{S.palw=0;S.here=n;openW('imp')}],...(H||S.palw?[]:[0,['Appearance: Large, Medium or Small',()=>say('Makes the small pictures in the list larger or smaller. The manual shows only one size, so it stays the same here.')]])],{w:230})}
 if(a=='emat'){S.mt=n;const m=J().mats[n];return mnu(x,y,[['Rename',()=>type('matn')],0,['Copy',()=>{S.clip={...mk(m.n,Math.max(1,m.len-1)),s:m.s};m.off=0}],0,['Delete',()=>{J().mats.splice(n,1);S.mt=0;dirty();say('The real unit now removes the material from the disk. It can not be brought back.')}]])}
 if(a=='tsl'&&C()){const c=C(),f=S.pf,j=v=>()=>{S.pf=v},st=o=>()=>{Object.assign(c,o);dirty()};return mnu(x,y,[['Jump to top frame',j(0)],['Jump to end frame',j(c.len)],0,['Jump to in point',j(c.i)],['Jump to out point',j(c.o)],0,['Set in point',st({i:Math.min(f,c.o-1),th:Math.min(f,c.o-1)})],['Set out point',st({o:Math.max(f,c.i+1)})],['Delete in/out point',st({i:0,o:c.len})],0,['Set thumbnail frame',st({th:f})]])}
 if(a=='sl'&&h[5]=='clip/lev'&&C())return mnu(x,y,[['Defaults',()=>{C().par.lev=.79;dirty()}]],{w:90});
 if(a=='dr'&&S.scr=='util'){const d=r.join(':');S.dr=d;S.pr='';if(d=='Trash')return mnu(x,y,[['Empty Trash',()=>ask('Do you want to empty trash?',[['OK',()=>{S.projs.Trash=[]}],['Cancel',0]])]],{w:110});if(H)return mnu(x,y,[['Scan disk',()=>ask('Scan Disk checks and repairs the drive. It may take hours.',[['Start',()=>say('On the real unit this can take several hours. Never switch it off meanwhile.')],['Cancel',0]])],['Defrag',()=>ask('Defragment this drive? It may take hours.',[['Start',()=>say('On the real unit this can take several hours. Never switch it off meanwhile.')],['Cancel',0]])],['Initialize',()=>{S.quick=0;ask('Initialize '+d+'? All data on it is deleted.',[['Initialize',()=>{if(!S.shift){say('Hold [Shift] while you click [Initialize]. Use the Shift button under the screen.');return 1}S.projs[d]=[]}],['Cancel',0]],{chk:'Quick format'})}]],{w:110});if(d!='Internal HDD')return mnu(x,y,[['Initialize',()=>ask('Initialize '+d+'? All projects on it are deleted.',[['OK',()=>{S.projs[d]=[]}],['Cancel',0]])]],{w:110});return}
 if(a=='pr'&&(S.scr=='util'||!H&&topd()?.t=='open')){const p=r.join(':');S.pr=p;const l=S.projs[S.dr];return mnu(x,y,[['Duplicate',()=>{l.push(uniq(l,H?'Copy of '+p:p+' copy'))}],['Change Name',()=>type('pr')],H?['Delete',()=>ask('Delete '+p+' and its material?',[['Delete',()=>{if(!S.shift){say('Hold [Shift] while you click [Delete]. Use the Shift button under the screen.');return 1}l.splice(l.indexOf(p),1);S.pr=''}],['Cancel',0]])]:['Move to Trash',()=>{l.splice(l.indexOf(p),1);(S.projs.Trash=S.projs.Trash||[]).push(p);S.pr=''}]],{w:120})}
 if(a=='mth'||a=='tsl')return;say('Nothing happens with the right button here.')}
/* ---------- typing ---------- */
const get=t=>t=='find'?S.find:t=='pr'?S.pr:t=='paln'?J().pal[S.pal].n:t=='clipn'?C()?.n||'':t=='matn'?J().mats[S.mt].n:S.v[t]||'';
function put(t,v){if(t=='find')S.find=v;else if(t=='pr'){const l=S.projs[S.dr],i=l.indexOf(S.pr);l[i]=v;S.pr=v}else if(t=='paln'){J().pal[S.pal].n=v;dirty()}else if(t=='clipn'){C().n=v;dirty()}else if(t=='matn'){const m=J().mats[S.mt];J().pal.forEach(p=>p.c.forEach(c=>{if(c?.m==m.n)c.m=v}));m.n=v;dirty()}else S.v[t]=v}
const type=t=>{S.ty=t;if(M.items.some(o=>o.id==t))S.foc=t;say('Type the text in the box under the screen and press Enter.');setTimeout(()=>{const i=$('#kb input');if(i){i.focus({preventScroll:true});i.select()}},60)};
/* ---------- what a click does ---------- */
function setv(i,v){S.foc=i;if(i.startsWith('play/')&&!['play/loop'].includes(i)&&0);S.v[i]=v;if(i=='sys/res')ask('The new resolution works after a restart.',[['Restart',()=>reboot('The unit starts again with the new resolution.')]]);if(i=='sys/tp'&&v=='Use')say('The setting works after a restart. Click [Calibration].')}
const pick=(x,y,o,v,f,w)=>{S.drop={x,y,o,v,f,w}};
function act(a,h){const [k,...r]=a.split(':'),v=r.join(':'),n=+r[0],j=J(),c=C();S.note='';if(IDS.has(h?.[5]))S.foc=h[5];if(!['type','key'].includes(k))S.ty='';
 if(k=='door'){S.door^=1;return done()}if(k=='tray'){if(H&&!S.door)S.door=1;S.tray^=1;return done()}if(k=='shift'){S.shift^=1;return done()}if(k=='rc'){S.rc^=1;return done()}if(k=='tosel'){if(S.scr!='off'&&S.scr!='boot')toSel();return done()}if(k=='vl'){S.vl^=1;return done()}
 if(k=='sw'){S.sw^=1;if(!S.sw)off();else say('Now press POWER on the front.');return done()}
 if(k=='power'){if(H&&!S.sw){say('First set the power switch on the rear to [-].');return done()}if(S.scr=='off')boot();else if(S.scr!='boot')ask('Are you sure you want to shut down?',[['OK',()=>j.dirty&&inP()?saveq(off):off()],['Cancel',0]]);return done()}
 if(S.scr=='off'||S.scr=='boot')return done();
 if(k=='menux'){S.menu=null}else if(k=='dropx'){S.drop=null}
 else if(k=='mi'){const m=S.menu,i=m.it[n];if(i[2]?.sub){m.sub=LOOP;return done()}S.menu=null;i[1]?.()}
 else if(k=='ms'){j.pal[S.pal].c.forEach(q=>{if(q)q.par.loop=LOOP[n]});S.foc='clip/loop';S.menu=null;dirty()}
 else if(k=='di'){const d=S.drop;S.drop=null;d.f(d.o[n])}
 else if(typeof topd()?.b?.[n]?.[1]=='function'&&k=='bt'){const f=topd().b[n][1],d=S.dlg.pop();if(f()==1)S.dlg.push(d)}
 else if(k=='bt'){close()}
 else if(k=='quick')S.quick^=1;
 else if(k=='presenter'){if(S.scr=='sel'){S.scr='play';if(!S.play)autoplay()}}
 else if(k=='editor')say('This starts the Editor, the video editing program of the DV-7DL PRO. It has its own manual, so it is not copied here.');
 else if(k=='utility'){S.scr='util';S.dr=DATA.dr[H?1:0][0];S.pr=H?'Capture':'Artbeats Sample';S.foc='play/loop'}
 else if(k=='sys'){S.scr='sys';S.bak=clone(S.v)}else if(k=='net'){S.scr='net';S.nb=clone(S.v);S.foc='net/ip'}
 else if(k=='off')off();
 else if(k=='svq'){S.disk=clone({...j,dirty:0});const f=topd().f;j.dirty=0;close();f()}else if(k=='dsq'){const f=topd().f;S.prj=clone(S.disk);S.sch=S.prj.sch;close();f()}
 else if(k=='exit')saveq(()=>ask(H?'Do you want to shut down?':'Do you want to shut down?',[['Power off',off],['Cancel',0]]));
 else if(k=='clock'){openW('sch');S.foc='sch/mo'}
 else if(k=='pref')S.dlg.push({t:'pref',q:[],w:260,b:[['MIDI Preferences','w:midi'],[H?'Adjust Video Output Color':'DV-7DLC Preferences',H?'w:vid':'w:dlc'],['Cancel','cancel']]}),S.foc='midi/rx';
 else if(k=='w'){if(topd()?.t=='pref')S.dlg.pop();S.here=null;openW(v);const f={midi:'midi/rx',vid:'vid/ch',dlc:'dlc/s1',cap:'cap/in',imp:H?null:'imp/fs'}[v];if(f)S.foc=f}
 else if(k=='ver')S.dlg.push({t:'ask',q:[DEV,'Version '+DATA.ver],b:[['OK',0]]});
 else if(k=='save'){S.disk=clone({...j,dirty:0});j.dirty=0;say('The project is saved.')}
 else if(k=='playmode'){S.scr='play';S.prev=0;S.palw=0}else if(k=='editmode'){S.scr='edit';S.play=S.main=S.ins=null;S.tr=S.fade=null;S.pf=c?.i||0;S.foc='clip/loop'}
 else if(k=='stop')stop();else if(k=='loop'){S.v['play/loop']=S.v['play/loop']=='ON'?'OFF':'ON'}
 else if(k=='pal'){S.pal=n;S.wh=null}else if(k=='clip'){if(j.pal[S.pal].c[n])playc(S.pal,n)}
 else if(k=='bar')S.bar^=1;else if(k=='mask')S.mask^=1;
 else if(k=='dual'){S.dual^=1;S.v['play/dual']=S.dual?'ON':'OFF';if(S.dual){S.main=S.play;S.ins=null;S.bus=1;S.tb=0;S.tr=S.fade=null;say('INSERT is chosen. Click a clip for it, then move the T bar.')}else{S.play=S.tb>.5&&S.ins?S.ins:S.main;S.main=S.ins=null}}
 else if(k=='bus')S.bus=n;else if(k=='tbd')S.tb=0;
 else if(k=='fx'){S.fx[n-1]^=1;if(n==2&&!S.fx[0])say('Effect 2 works only while Effect 1 is on.')}else if(k=='fxon')S.fxon^=1;
 else if(k=='cc')S.ccp^=1;else if(k=='ccinit')S.cc={h:0,s:0,v:0};
 else if(k=='def'){const i=h?.[5]||'play/'+v;if(i=='play/time')S.v[i]='0.0 sec.';if(i=='play/aud'){S.aud=.8;S.v[i]='0.0 dB'}if(i=='play/spd'){S.spd=H?1:.5;S.v[i]='100 %'}}
 else if(k=='defs'){S.v['play/time']='0.0 sec.';S.aud=.8;S.v['play/aud']='0.0 dB';S.spd=H?1:.5;S.v['play/spd']='100 %';if(!H){S.fx=[0,0,0,0];S.cc={h:0,s:0,v:0};S.tb=0}}
 else if(k=='tr'){const q=S.dual?(S.bus?S.ins:S.main):S.play;if(q){const d={b10:-10,b1:-1,f1:1,f10:10}[v];if(d){q.run=0;q.f=Math.max(q.c.i,Math.min(q.c.o,q.f+d))}if(v=='stop')q.run=0;if(v=='play')q.run=1;if(v=='in')q.f=q.c.i;if(v=='out')q.f=q.c.o}}
 else if(a=='set')say('The clock is set.');else if(k=='set')setv(h?h[5]:S.foc,v);
 else if(k=='tog'){const i=h?h[5]:v;S.v[i]=S.v[i]=='ON'?'OFF':'ON';S.foc=i;if(i=='sch/on'){j.on=S.v[i]}}
 else if(k=='drop'){const i=h[5];pick(h[0],h[3],M.by(i).o,S.v[i],x=>setv(i,x))}
 else if(k=='type')type(h[5]);
 else if(k=='kdef'){delete S.sl['sys/rate'];delete S.sl['sys/dly'];S.foc='sys/rate'}else if(k=='mdef'){delete S.sl['sys/dbl'];delete S.sl['sys/ms'];delete S.sl['sys/acc'];S.foc='sys/dbl'}else if(k=='vdef'){for(const q of 'bcgs')delete S.sl['vid/'+q];S.v['vid/de']='ON'}
 else if(k=='cal'){S.foc='sys/tp';ask('The system restarts for the calibration.',[['OK',()=>reboot('After the restart you touch the center of each target on the touch panel.')],['Cancel',0]])}
 else if(k=='freset'){S.foc='sys/fr';ask('Put the system settings back? The unit restarts.',[['OK',()=>{for(const i in FAC)if(i.startsWith('sys/')||i.startsWith('net/'))S.v[i]=FAC[i];S.sl={};reboot('The system settings are back.')}],['Cancel',0]])}
 else if(k=='nsave'){S.scr='sys';say('The network starts again with the new settings.')}else if(k=='nrev'){for(const i in S.nb)if(i.startsWith('net/'))S.v[i]=S.nb[i]}
 else if(k=='done'){if(topd()){if(S.vl&&topd().t=='midi'){S.v=S.bak;say('With V-LINK on, changes to the MIDI settings are not kept.')}close()}else S.scr='sel'}
 else if(k=='cancel'){if(topd()){if(topd().t=='vid'){S.v=S.bak;S.sl=S.bsl}close()}else if(S.scr=='net'){S.v=S.nb;S.scr='sys'}else S.scr='sel'}
 else if(k=='udone')S.scr='sel';
 else if(k=='dr'){S.dr=v;S.pr='';S.im=null}else if(k=='pr'){if(S.dr=='Trash')return done();S.pr=v}else if(k=='im')S.im=n;
 else if(k=='pnew'){const l=S.projs[S.dr];if(l){const p=uniq(l,'New Project');l.push(p);S.pr=p;type('pr')}}
 else if(k=='popen'){if(!S.pr)say('First choose a project in the list.');else{const p=S.pr;close();saveq(()=>{const full=['AterierVision','AtelierVision','Artbeats Sample','ArtbeatsSample'].includes(p);S.prj=project(full?DATA.name:p,full);S.disk=clone(S.prj);S.sch=S.prj.sch;S.pal=0;S.cl=0;S.mt=0;S.pf=0;S.play=S.main=S.ins=null;S.tr=S.fade=null;if(!full)say('This project is empty here. The manual shows the content of one project only.');else if(S.scr=='play')autoplay()})}}
 else if(k=='rescan')say('The list of disks is read again.');
 else if(k=='iimp'){if(S.im==null)say('First choose a disk, a project and a material.');else{const e=H?430:450;addm(DATA.im[S.im],e);if(S.here!=null){assign(S.mt,S.here);S.here=null;close();return done()}say(DATA.im[S.im]+' is now in the Materials list.')}}
 else if(k=='deck'){const q=S.cap;if(v=='play')q.deck=1;if(v=='stop'||v=='pause')q.deck=v=='stop'?0:2;const d={b10:-90,f10:90,b1:-1,f1:1}[v];if(d)q.d=Math.max(0,q.d+d)}
 else if(k=='cstart'||k=='cauto'){const q=S.cap;if(q.deck!=1)say('First start the playback of the video deck.');else if(!q.rec){q.rec=1;q.n=0;q.auto=k=='cauto'?1:0;q.cut=1}}
 else if(k=='cframe'){if(S.cap.deck!=1)say('First start the playback of the video deck.');else{addm(S.v['cap/name'],1);say('One frame is captured.')}}
 else if(k=='cstop'){const q=S.cap;if(q.rec){q.rec=0;const nm=S.v['cap/name'];if(q.n<30){say('A material shorter than one second can not be used.')}else if(q.auto)for(let i=1;i<=q.cut;i++)addm(nm+'-'+String(i).padStart(4,'0'),i<q.cut?90:Math.max(30,q.n-90*(q.cut-1)));else addm(nm,q.n);if(q.n>=30)say('The captured video is in the Materials list.')}}
 else if(k=='cclose'){if(S.cap.rec)say('Click [Stop] first. The window can not close while it captures.');else close()}
 else if(k=='share'||k=='ftp'){if(!H&&S.v['net/smb']!='ON')say('First switch on Disk Sharing (SMB) in the Network Settings.');else S.dlg.push({t:'share',q:[k=='ftp'?'The import folder is open for FTP.':'The import folder is shared on the network.'],b:[['Stop Sharing',0]]})}
 else if(k=='sadd'){if(S.sch.length<Math.min(100,H?12:13)){S.sch.push({mo:'*',da:'*',we:'*',ho:'*',mi:'00',ac:'None',pa:1,cl:1});S.si=S.sch.length-1;S.foc='sch/mo'}else say('This copy has room for the lines you see.'+(H?'':' The PR-80 holds up to 100.'))}
 else if(k=='sdel'){if(S.si>=0){S.sch.splice(S.si,1);S.si=-1}else say('First click the line you want to delete.')}
 else if(k=='srow')S.si=n;else if(k=='sf'){const l=S.sch[n],f=r[1];S.si=n;pick(h[0],h[3],f=='pa'?Array.from({length:20},(_,i)=>''+(i+1)):f=='cl'?Array.from({length:32},(_,i)=>''+(i+1)):M.by('sch/'+f).o,''+l[f],x=>{l[f]=x})}
 else if(k=='ssave'){j.sch=S.sch;dirty();S.schb=null;close();say('The schedule is saved with the project.')}
 else if(k=='sclose'){const same=JSON.stringify(S.sch)==JSON.stringify(S.schb);const ex=()=>{S.sch=S.schb;close()};if(same||H)ex();else ask('Save the changes of the schedule?',[['Save',()=>{j.sch=S.sch;S.dlg.pop()}],["Don't save",()=>{S.sch=S.schb;S.dlg.pop()}]])}
 else if(k=='setmidi')say('On the real unit: hold the lowest key of your MIDI keyboard and press the highest one.');
 /* edit mode */
 else if(k=='epal'){S.pal=n;S.pf=C()?.i||0;S.prev=0}else if(k=='eclip'){S.cl=n;S.pf=C()?.i||0;S.prev=0;if(!S.foc.startsWith('clip/'))S.foc='clip/loop'}else if(k=='emat')S.mt=n;else if(k=='cs')S.cs=Math.max(0,Math.min(9,S.cs+n));
 else if(k=='palwx')S.palw=0;else if(k=='adv'){S.adv=n;S.foc=n?'clip/pb':'clip/loop'}
 else if(k=='scrub'){S.scrub^=1;say(S.scrub?'You now hear the sound while you drag the time slider.':'The sound is off while you drag.')}
 else if(k=='io'&&c){if(v=='si'){c.i=Math.min(S.pf,c.o-1);c.th=c.i}if(v=='so')c.o=Math.max(S.pf,c.i+1);if(v=='di')c.i=0;if(v=='do')c.o=c.len;if(v=='ji')S.pf=c.i;if(v=='jo')S.pf=c.o;if(v=='pio'){S.pf=c.i;S.prev=2}if('si so di do'.includes(v))dirty()}
 else if(k=='etr'&&c){S.prev=0;if(v=='play')S.prev=1;const d={b10:-10,b1:-1,f1:1,f10:10}[v];if(d)S.pf=Math.max(0,Math.min(c.len,S.pf+d));if(v=='top')S.pf=0;if(v=='end')S.pf=c.len}
 else if(k=='cset'&&c){c.par[(h?h[5]:S.foc).slice(5)]=v;dirty()}else if(k=='ctog'&&c){const f=(h?h[5]:S.foc).slice(5);c.par[f]=c.par[f]=='ON'?'OFF':'ON';dirty()}
 else if(k=='cdrop'&&c)pick(h[0],h[3],Array.from({length:v=='tp'?20:32},(_,i)=>''+(i+1)),''+c.par[v],x=>{c.par[v]=+x;dirty()});
 else if(k=='ptog'){j[v]=j[v]=='ON'?'OFF':'ON';dirty()}else if(k=='pdrop')pick(h[0],h[3],Array.from({length:v=='ap'?20:32},(_,i)=>''+(i+1)),''+j[v],x=>{j[v]=+x;dirty()});
 else if(k=='find'||k=='fnext'||k=='fprev'){const q=S.find.toLowerCase(),l=j.mats.map((m,i)=>i).filter(i=>q&&(H?j.mats[i].n.toLowerCase().includes(q):j.mats[i].n.toLowerCase().startsWith(q)));if(!l.length)say(q?'No material with that name.':'First type a word in the box.');else S.mt=k=='find'?l[0]:k=='fnext'?l.find(i=>i>S.mt)??l[0]:[...l].reverse().find(i=>i<S.mt)??l[l.length-1]}
 else if(k=='vlink')S.vl=0;
 else if(k=='key')key(v);
 return done()}
const done=()=>{post();return 1};
/* sliders: u = 0 to 1 */
function slide(a,it,u,x,y){const [k,p,q,...r]=a.split(':');u=Math.max(0,Math.min(1,u));if(IDS.has(it))S.foc=it;const c=C();
 if(k=='sl'){const f=r.join(':');if(f=='mth'){const m=J().mats[S.mt];if(m){m.th=Math.round(u*m.len);dirty()}}else if(f=='cv')S.cc.v=Math.round(200*u-100);else if(f.startsWith('cs:')&&c){const z=f.slice(3);if(z=='dt')c.par.dt=(4*u).toFixed(1);else if(z=='pb')c.par.pb=H?Math.round(50+50*u):Math.round(400*u-200);else c.par[z]=u;dirty()}else if(it){S.sl[it]=u;if(it=='sys/lat')S.v[it]=''+Math.round(6+12*u);if(it.startsWith('dlc/v'))S.v[it]=''+Math.round(127*u)}}
 if(k=='vs'){if(it=='play/tbar')S.tb=u;if(it=='play/time')S.v[it]=(4*u).toFixed(1)+' sec.';if(it=='play/aud'){S.aud=u;S.v[it]=Math.abs(u-.8)<.02?'0.0 dB':u<.8?'lower':'higher'}if(it=='play/spd'){S.spd=u;S.v[it]=Math.round(100*speed())+' %'}}
 if(k=='tsl'&&c){S.pf=Math.round(u*c.len);S.prev=0}if(k=='prog'){const z=S.dual?(S.bus?S.ins:S.main):S.play;if(z)z.f=Math.round(z.c.i+u*(z.c.o-z.c.i))}
 if(k=='wheel'){const X=x-p,Y=y-q,d=Math.hypot(X,Y);S.cc.s=Math.round(Math.min(100,d/.43));S.cc.h=Math.round((Math.atan2(Y,X)*180/Math.PI+450)%360)}}
/* keyboard */
function key(k,sh=S.shift){const ctl=k.startsWith('^')?k.slice(1):'';if(S.scr=='off'||S.scr=='boot')return;if(S.dlg.length||S.menu||S.drop||!inP()){if(k=='Esc'){S.menu=S.drop=null}return}
 if(ctl){if(ctl=='O')act('w:open');if(S.scr=='play'){if(ctl=='M')act('w:midi');if(ctl=='B'){S.bar^=1;S.foc='play/bar'}if(ctl=='E')act('editmode')}else{if(ctl=='S')act('save');if(ctl=='P')act('playmode');if(ctl=='←')act(sh?'etr:b10':'etr:b1');if(ctl=='→')act(sh?'etr:f10':'etr:f1')}return}
 if(S.scr!='play')return;if(k=='Esc')return stop();if(k=='Caps'){S.caps^=1;say(S.caps?'Caps Lock is on: the letter keys do not play clips.':'Caps Lock is off.');return}
 const now=S.wh??S.play?.k??0;if(k=='+'||k=='-')return playc(S.pal,S.wh==null&&!S.play?now:next(S.pal,now,k=='+'?1:-1));if('←→↑↓'.includes(k)){let q=now+{'←':-1,'→':1,'↑':-8,'↓':8}[k];q=(q+32)%32;if(J().pal[S.pal].c[q])S.wh=q;return}if(k=='Space'){if(S.wh!=null)playc(S.pal,S.wh);return}
 if(k=='PgUp'||k=='PgDn'){S.v['play/time']=Math.max(0,Math.min(4,tnum()+(k=='PgUp'?.1:-.1))).toFixed(1)+' sec.';S.foc='play/time';return}if(/^F\d+$/.test(k)){let n=+k.slice(1)-1;if(sh)n+=10;if(n<20&&(!sh||n<20))S.pal=n;return}if(k=='Ins'&&!H)return act('dual');const i=KEY.indexOf(k.toUpperCase());if(i>=0&&!S.caps&&J().pal[S.pal].c[i])playc(S.pal,i)}
/* ---------- page ---------- */
const Bt=(a,t,c='b',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
$('#a').innerHTML=`<div class="unit"><div class="sc"><div id="wr"><canvas id="cv" width="1024" height="768" tabindex="0" role="img" aria-label="Computer screen of the ${DEV}"></canvas></div><p id="note" aria-live="polite"></p><div id="kb"></div></div><div id="ctl"></div></div><div id="why"></div>`;
const cv=$('#cv'),g=cv.getContext('2d');let hits=[];
const vals=()=>{const c=C();S.cv={};if(c&&S.scr=='edit'){const l=c.par.lev;S.cv['clip/lev']=l<.02?'-∞':Math.abs(l-.79)<.015?'0.0':l>.79?'+'+(6*(l-.79)/.21).toFixed(1):''}};
const draw=()=>{vals();const d=S.dlg.map(x=>x.b?{...x,b:x.b.map((b,i)=>[b[0],typeof b[1]=='string'?b[1]:'bt:'+i])}:x),T=new Proxy(S,{get:(o,k)=>k=='dlg'?d:o[k]});hits=PRDraw(g,T)};
const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1024/r.width,(e.clientY-r.top)*768/r.height]},find=(x,y)=>{for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(x>=h[0]&&x<h[2]&&y>=h[1]&&y<h[3])return h}};
const isS=h=>/^(sl|vs|tsl|prog|wheel):?/.test(h?.[4]||''),uOf=(h,x,y)=>{const [k,p,q]=h[4].split(':');return k=='vs'?(q-y)/(q-p):k=='prog'?(x-350)/322:(x-p)/(q-p)};
let dn=null,lp=0;
cv.addEventListener('pointerdown',e=>{if(e.button==2)return;const [x,y]=at(e),h=find(x,y);dn={h,x,y,t:e.pointerType,m:0};if(S.rc)return;if(isS(h)){cv.setPointerCapture(e.pointerId);slide(h[4],h[5],uOf(h,x,y),x,y);S.note='';post();e.preventDefault()}else if(/^(emat|eclip|epal|pr)/.test(h?.[4]||'')&&e.pointerType=='mouse')cv.setPointerCapture(e.pointerId);if(e.pointerType!='mouse')lp=setTimeout(()=>{if(dn&&!dn.m){dn=null;S.menu=null;right(h,x,y);post()}},600)});
cv.addEventListener('pointermove',e=>{if(!dn)return;const [x,y]=at(e);if(Math.hypot(x-dn.x,y-dn.y)>8){dn.m=1;clearTimeout(lp)}if(S.rc)return;if(isS(dn.h)){slide(dn.h[4],dn.h[5],uOf(dn.h,x,y),x,y);draw();lights()}else if(dn.m&&/^(emat|eclip|epal|pr)/.test(dn.h?.[4]||'')){const [k,n]=dn.h[4].split(':');S.drag={n:k=='emat'?J().mats[n].n:k=='eclip'?J().pal[S.pal].c[n]?.n||'':k=='epal'?J().pal[n].n:n,x,y};draw()}});
const drop=(a,h)=>{const [k,...r]=a.split(':'),v=r.join(':'),[k2,...r2]=(h?.[4]||'').split(':'),w=r2.join(':'),c=J().pal[S.pal].c;if(k=='emat'&&k2=='eclip')assign(+v,+w);else if(k=='eclip'&&k2=='eclip'&&v!=w){const [m]=c.splice(+v,1);c.splice(+w,0,m);S.cl=+w;dirty()}else if(k=='epal'&&k2=='epal'&&v!=w){const p=J().pal,[m]=p.splice(+v,1);p.splice(+w,0,m);S.pal=+w;dirty()}else if(k=='pr'&&k2=='dr'&&S.scr=='util'&&w!=S.dr){if(w=='Trash'){const l=S.projs[S.dr];l.splice(l.indexOf(v),1)}(S.projs[w]=S.projs[w]||[]).push(uniq(S.projs[w]||[],v));S.pr='';say(w=='Trash'?v+' is in the trash.':v+' is copied to '+w+'.')}};
cv.addEventListener('pointerup',e=>{clearTimeout(lp);const d=dn;dn=null;if(!d)return;const [x,y]=at(e),h=find(x,y);if(S.drag){S.drag=null;S.note='';drop(d.h[4],h);post();return}if(isS(d.h)&&!S.rc)return post();if(d.m&&d.t!='mouse')return;if(!h){post();return}if(S.rc){S.rc=0;S.menu=null;S.note='';if(/^(mi|ms|di|menux|dropx)/.test(h[4]))act(h[4],h);else right(h,x,y);post();return}act(h[4],h)});
cv.addEventListener('pointercancel',()=>{clearTimeout(lp);dn=null;S.drag=null});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(S.scr=='off'||S.scr=='boot')return;const [x,y]=at(e);S.menu=null;S.note='';draw();const h=find(x,y);if(S.dlg.length&&!H&&topd().t!='open')return;right(h,x,y);post()});
cv.addEventListener('dblclick',e=>{const h=find(...at(e));if(!H&&h?.[4].startsWith('epal')){S.palw=1;post()}});
cv.addEventListener('keydown',e=>{const m={Escape:'Esc',' ':'Space',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',PageUp:'PgUp',PageDown:'PgDn',Insert:'Ins'},k=m[e.key]||e.key;if(e.key=='Tab'||e.metaKey)return;if(e.ctrlKey||!H&&e.altKey){if('MOBESP←→'.includes(k.toUpperCase())){e.preventDefault();key('^'+k.toUpperCase(),e.shiftKey);post()}return}if(k.length==1||/^(Esc|Space|PgUp|PgDn|Ins|F\d+)$/.test(k)){if(/^F\d/.test(k)&&S.scr!='play')return;e.preventDefault();key(k,e.shiftKey);post()}});
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
const lights=()=>{const on=S.scr!='off';document.querySelectorAll('.lt i').forEach(i=>i.className=on&&i.dataset.l=='p'?'g':on&&i.dataset.l=='h'&&(S.cap.rec||S.play?.run||S.main?.run||S.scr=='boot')?'r':'')};
function ctl(){const p=S.scr=='play',k=(t,n=t)=>Bt('key:'+t,n,'b kb');$('#ctl').innerHTML=`<div class="bx"><h3>Front and rear</h3><div>${Bt('power','POWER')}<span class="lt"><i data-l="p"></i>${H?'PWR':'POWER'}</span><span class="lt"><i data-l="h"></i>HDD</span></div><div>${H?Bt('sw','Power switch, rear','b',`aria-pressed="${!!S.sw}"`)+Bt('door',S.door?'Close the door':'Open the door'):Bt('door',S.door?'Close the front flap':'Open the front flap')}${Bt('tray',S.tray?'Close the disc tray':'Eject button')}</div></div><div class="bx"><h3>Mouse and keyboard</h3><div>${Bt('rc','Next click = right button','b',`aria-pressed="${!!S.rc}"`)}${Bt('shift','Hold Shift','b',`aria-pressed="${!!S.shift}"`)}</div><div>${k('^O',CT()+' + O')}${(p?['^B','^M','^E']:['^S','^P','^←','^→']).map(q=>k(q,CT()+' + '+q[1])).join('')}</div>${p?`<div>${['-','+','←','↑','↓','→','Space','Esc','PgDn','PgUp','F1','F2',...(H?[]:['Ins']),'Caps'].map(q=>k(q,q=='Caps'?'Caps Lock':q)).join('')}</div>`:''}</div><div class="bx"><h3>For practice</h3><div>${Bt('vl',S.vl?'V-LINK device: on':'V-LINK device: off','b',`aria-pressed="${!!S.vl}"`)}${Bt('tosel','To the Selector')}</div><p style="margin:0;font-size:15px">You can also use your own mouse, right button and keyboard on the screen. On a phone, hold your finger down for the right button.</p></div>`;
 const K=$('#kb');if(S.ty){if(K.dataset.t!=S.ty){K.dataset.t=S.ty;K.innerHTML='<input aria-label="Text" style="width:100%;min-height:44px;font:16px Barlow,sans-serif;background:#0c0d0e;color:inherit;border:1px solid #525b5e;border-radius:8px;padding:4px 10px">';const i=K.firstChild;i.value=get(S.ty);i.oninput=()=>{put(S.ty,i.value);draw()};i.onkeydown=e=>{if(e.key=='Enter'){const f=S.ty=='find';S.ty='';S.note='';if(f)act('find');else post()}}}}else if(K.dataset.t){K.dataset.t='';K.innerHTML=''}}
function why(){const o=M.by(S.foc),c=C(),v=o.tab=='clip'?c?.par[o.id.slice(5)]:o.tab=='pro'?J()[{auto:'auto',pal:'ap',clip:'ac',keep:'keep'}[o.id.slice(4)]]:o.tab=='sch'&&o.id!='sch/on'?S.sch[S.si]?.[o.id.slice(4)]:S.v[o.id],esc=s=>(''+s).replace(/[<&]/g,x=>({'<':'&lt;','&':'&amp;'}[x])),show=v!=null&&v!==''&&(o.o.length||o.k=='in'||['play/aud','play/spd','clip/pb'].includes(o.id));$('#why').innerHTML=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${show?`<p>Now: ${esc(v)}</p>`:''}${o.o.length>1?`<p class="o">Choices: ${esc(o.o.length>14?o.o.slice(0,4).join(', ')+' … '+o.o.slice(-3).join(', '):o.o.join(', '))}</p>`:''}<p>${o.p.map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${M.label(p)}</a>`).join(', ')}</p>`}
const leds=()=>S.scr=='off'?{}:{pwr:1,hdd:S.cap.rec||S.play?.run||S.main?.run||S.scr=='boot'?1:0};let ls='';
const send=()=>{const L=leds(),s={L,door:S.door,tray:S.tray,sw:S.sw},j=JSON.stringify(s)+document.documentElement.scrollHeight;if(j!=ls){ls=j;parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:s}},'*')}};
const NOTE={sel:'This is the Selector, the first screen after switching on.',util:'The Utility window: copy, rename and delete projects with the right mouse button.',sys:'System Preferences: the settings of the whole unit.',net:'Network Settings.',play:'Play Mode: click a clip to play it. Right-click pauses it.',edit:'Edit Mode: drag a material to a clip place, or choose a clip and set it in the middle.',off:'The unit is off. Press POWER.',boot:'The unit starts.'};
let sc='';
function post(){draw();const kk=S.scr+(topd()?.t||'');if(kk!=sc){sc=kk;const w=$('#wr');w.scrollLeft=S.dlg.length||!inP()?(w.scrollWidth-w.clientWidth)/2:0}ctl();why();lights();$('#note').innerHTML=(S.note?`<span>${S.note}</span>`:'')+(topd()?.pw?'The manual does not print the words of this message, so they are ours.':NOTE[S.scr]);send()}
const PRNEED={'cap/fmt':'for NLE','clip/dt':H?'Enable transition time':'Enable dissolve time','clip/cb':'Color Correction','clip/cc':'Color Correction','clip/cs':'Color Correction','clip/cr':'Color Correction','clip/cbl':'Color Correction','clip/cg':'Color Correction','midi/lo':'Note Mode','midi/hi':'Note Mode','sys/tz':'Time and date','pro/pal':'Start playing automatically','pro/clip':'Start playing automatically','pro/keep':'Start playing automatically'};
/* go to a setting */
function go(i){const o=M.by(i);S.foc=i;S.menu=S.drop=null;S.dlg=[];S.ty='';S.palw=0;S.note='';S.shift=S.rc=0;S.sw=1;const t=o.tab;if(t=='sys'||t=='net'){S.scr=t;S.bak=clone(S.v);S.nb=clone(S.v);S.play=S.main=S.ins=null;draw();if(PRNEED[i]&&!hits.some(h=>h[5]==i))say('It is grey now. First switch on '+PRNEED[i]+'.');return}
 if(t=='play'){S.scr='play';if(!S.play&&!S.dual){const n=q0(S.pal,H?10:2);if(n)S.play=n}if(i=='play/cc')S.ccp=1;if(['play/mix','play/tbar'].includes(i)&&!S.dual)act('dual');S.foc=i;S.note='';if(['play/rem','play/cur','play/fld','play/auto','play/tra'].includes(i))right([0,0,0,0,'mon'],430,90);if(H&&i=='play/bar'){S.bar=1;say('There is no button for it on this screen: press '+CT()+' + B.')}return}
 if(['clip','pro','cap','imp'].includes(t)){S.scr='edit';S.play=S.main=S.ins=null;S.tr=S.fade=null;if(!C())S.cl=J().pal[S.pal].c.findIndex(c=>c);if(S.cl<0){S.pal=0;S.cl=0}S.adv=['clip/pb','clip/sca','clip/st'].includes(i)?1:0;if(t=='cap'||t=='imp')openW(t)}else{if(!inP())S.scr='play';openW(t);if(t=='sch'&&!S.sch.length&&i!='sch/on')act('sadd')}S.foc=i;if(i=='clip/thu')right([0,0,0,0,'tsl:0:1'],440,190);draw();const n=PRNEED[i];if(n&&!hits.some(h=>h[5]==i))say('It is grey now. First switch on '+n+'.')}
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go){try{go(m.go)}catch{return}post()}if(m.act){act(m.act)}});
const loop=()=>{let m=0;if(S.scr=='boot'){if(--S.b<=0){booted();post();return}m=1}const o=S.play,b=o?.run,n=S.note;m|=tick();if(S.play!=o||S.play?.run!=b||S.note!=n){post();return}if(m){draw();lights();send()}};
setInterval(()=>{if(!document.hidden)loop()},100);let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!=W){W=innerWidth;ls='';send()}});
window.__sim={act,go,post,S,leds,loop,right,find,slide,drop,key,hits:()=>hits,done:()=>S.dlg.length};post();document.fonts?.ready.then(post);
}
