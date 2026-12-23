/* XS-1HD practice panel: a working copy of the three screen modes, the memories, quick edit and the whole menu. */
{
const S=X1.start(),M=X1MENU,PG=M.pages,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),J=x=>JSON.parse(JSON.stringify(x)),lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const K=(a,t,x,c='')=>`<button class="k ${c}" data-a="${a}" data-l="${a}" aria-label="${x}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,KN=(a,n,p=1)=>`<div class="kn"><span>${n}</span><div${p?'':' style="--m:2"'}>${B(a+':-1','◀',n+' left')}${p?B(a+':0','●',n+' press'):''}${B(a+':1','▶',n+' right')}</div></div>`,sp=(t,c='')=>`<span class="${c}">${t}</span>`;
const UN=[['OVER','OUTPUT<br>POSITION','INPUT<br>POSITION','PinP<br>VIEW','PinP<br>WINDOW',''],['−18dB','OUTPUT<br>COLOR','INPUT<br>COLOR','','KEY',''],['−48dB','','','','',''],['','1','2','3','4','LEVEL']],RN=['','PinP KEY AUX','PGM','PST'];
$('#a').innerHTML=`<div class="mons"><div class="three">${N(1,3).map(n=>`<div class="mon"><p id="t${n}"></p><canvas id="c${n}" width="480" height="270" role="img" aria-label="Screen on VIDEO OUTPUT ${n}"></canvas></div>`).join('')}</div><div class="mon"><p id="t4"></p><canvas id="c4" width="960" height="540" role="img" aria-label="Screen on VIDEO OUTPUT 4"></canvas><div id="list" hidden></div><div id="why" aria-live="polite"></div></div></div>
<h3 id="ph"></h3>
<div class="pan"><div class="lft"><div class="xp">${sp('')}${N(1,4).map(i=>sp('INPUT '+i)).join('')}${sp('COLOR')}
${N(1,4).map(r=>sp(`XPT${r}`+(RN[r-1]?`<br><small>${RN[r-1]}</small>`:''),'l')+N(1,4).map(c=>K(`x${r}${c}`,'',`XPT${r}, input ${c}`,r>2?'hi':'')).join('')+K('c'+r,'',`XPT${r} COLOR`,r>2?'hi':'')+UN[r-1].map(t=>sp(t,'d')).join('')).join('')}</div>
<div class="col">${sp('MAIN')}${sp('<i class="led" data-l="meter"></i>OVER')}${sp('<i class="led" data-l="meter"></i>−18')}${sp('<i class="led" data-l="meter"></i>−48')}${KN('kt','TIME',0)}<div class="kn">${sp('AUTO')}${K('auto','','AUTO','au')}${sp('MAIN','d')}</div></div></div>
<div class="rgt"><div class="top"><div class="kn">${sp('MEMORY')}${K('mem','','MEMORY')}</div><div class="kn">${sp('HDCP')}<span><i class="led" data-l="hdcp" style="margin:0"></i></span></div><div class="modes">${['Switcher','Split','Matrix'].map(m=>sp(`<i class="led" data-l="m${m}"></i>${m.toUpperCase()}`)).join('')}</div></div>
<div class="set"><div class="kn">${sp('MENU<br>(EXIT)')}${K('menu','','MENU, EXIT')}</div><div class="kn">${sp('ENTER')}${K('ent','','ENTER')}</div>${KN('cur','CURSOR')}${KN('val','VALUE')}</div>
<div class="set qe"><div class="kn">${sp('VIDEO')}${K('vid','','QUICK EDIT VIDEO')}</div><div class="kn">${sp('AUDIO')}${K('aud','','QUICK EDIT AUDIO')}</div>${N(1,3).map(i=>KN('k'+i,'C'+i)).join('')}</div>
<div class="row" style="--n:4">${B('hold:mem','MEMORY (hold)')}${B('eh','Keep ENTER held')}${B('kp','Turn knobs pressed')}${B('hold:val','VALUE press, hold')}</div></div>
<div class="fd"><span>FADER</span><input type="range" id="fd" min="0" max="100" value="0" aria-label="Video fader, from top to bottom"></div></div>
<div class="g"><h3>Practice: what is connected to the inputs</h3><div class="row" style="--n:5">${N(1,4).map(n=>B('sig'+n,'HDMI '+n)).join('')}${B('power','POWER')}</div></div>`;

/* ---------- settings ---------- */
let gl={},sy={},sySaved={},mem=[],m=null,view=null,note='',dlg=null,keep=null,eh=0,kp=0,anim=0,end=0,nameV,ncur=0,pend=null;
const it=(id,n)=>{const l=PG[id]?.items.filter(x=>x.n==n);if(!l?.length)throw Error(id+'/'+n);return l.find(vis)||l[0]},vis=o=>(!o.on||o.on.includes(S.mode))&&!(o.pk&&S.cm=='AUX');
const box=o=>o.sy?sy:gl,key=(id,o)=>(o.k||id)+'|'+o.n,raw=(id,o)=>box(o)[key(id,o)]??o.def??null,look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{const o=it(id,n);box(o)[key(id,o)]=v},on_=(id,n)=>look(id,n)=='Enabled';
const sh=(id,o,v=raw(id,o))=>o.t=='enter'||o.ent?'Enter':o.t=='exec'?'Execute':o.t=='info'?o.v?.startsWith('sig')?S.sig[o.v[3]-1]?'a picture comes in':'nothing comes in':o.v=='name'?nameV:'':M.fmt(o,v);
/* a memory holds the settings and the state of the panel (Owner's Manual page 21) */
const snap=()=>J({gl,x:S.x,cd:S.cd,pin:S.pin}),auto=()=>{sySaved=J(sy);if(on_('sys','Auto Memory'))mem[0]=snap()},stop=()=>{S.tr=[0,0,0,0];S.f=0;pend=null;end=Math.round(S.fd)},load=q=>{q=J(q);gl=q.gl;S.x=q.x;S.cd=q.cd;S.cf=[...q.cd];S.pin=q.pin;stop()};
function factory(){gl={};sy={};S.x=[0,1,2,3];S.cd=[0,0,0,0];S.cf=[0,0,0,0];S.pin=0;S.st=[];S.stl=0;S.cur=1;mem=Array(16).fill(null);nameV='NEW_FILE';stop();mem[0]=snap();sySaved={}}
let tk=.5;
/* ---------- pictures ---------- */
const geo=(id,pre='Scaling: ')=>({z:look(id,pre+'Zoom'),fh:look(id,pre+'Size H'),fv:look(id,pre+'Size V'),ph:look(id,'Position H'),pv:look(id,'Position V')}),ASP={'1:1':1,'4:3':4/3,'3:2':1.5,'16:9':16/9};
const WN=id=>{const q=n=>look(id,n),s=q('PinP Window: Size'),a=ASP[q('PinP Window: Aspect')]/(16/9);return [s*a*(1+q('PinP Window: Correction H')/100),s*(1+q('PinP Window: Correction V')/100),q('PinP Window: Position H'),q('PinP Window: Position V'),q('PinP View: Zoom'),q('PinP View: Position H'),q('PinP View: Position V')]};
const rgb=(h,s,v)=>{s/=255;v/=255;const f=n=>{const k=(n+h/60)%6;return Math.round(255*(v-v*s*Math.max(0,Math.min(k,4-k,1))))};return `rgb(${f(5)},${f(3)},${f(1)})`};
function sync(){S.mode=look('sys','Screen Mode');S.cm=look('cw','Mode');const wx=look('out','Format')=='1920 x 1200';S.bt=+wx;S.bg=wx?'#000':rgb(look('in.b','Hue'),look('in.b','Saturation'),look('in.b','Value'));
 S.src=N(1,4).map(i=>look('in.'+i,'Input Source')=='HDMI'?S.sig[i-1]?'h'+i:'':S.stl?'s':'');S.ig=N(1,4).map(i=>{const id='in.'+i,man=look(id,'Scaling: Type')=='Manual';return {z:look(id,'Scaling: Zoom'),fh:man?look(id,'Scaling: Manual Size H'):0,fv:man?look(id,'Scaling: Manual Size V'):0,ph:look(id,'Position H'),pv:look(id,'Position V')}});
 S.og=N(1,4).map(i=>S.mode=='Matrix'?geo('out.'+i):geo('outs.s',''));S.asg=N(1,4).map(i=>{const v=look('sys.m','HDMI '+i);return v=='Off'?-1:+v.slice(4)-1});S.lay=N(1,4).map(i=>+(look('sys.p','HDMI '+i)!='Off'));S.win=N(1,4).map(i=>WN('cs.'+i));S.pw2=WN('cw.s');S.key=+on_(S.mode=='Split'?'cs.1':'cw.s','Key');
 S.dim=look('sys','LED Dimmer');S.hdcp=+on_('sys','HDCP Mode');const t=look('sys.t','Pattern');S.pat=t=='Disabled'?'':t;S.kn={kt:-150+300*tk};S.has=mem.map(q=>+!!q);S.st=N(1,4).map(i=>look('aud',(i<4?'HDMI ':'Input ')+i+' State')).concat(look('aud','Output State'));S.lv=N(1,4).map(i=>look('aud',(i<4?'HDMI ':'Input ')+i+' Level')).concat(look('aud','Output Level'))}
/* ---------- changes over time ---------- */
const dur=()=>tk*2000;let last=0;
function tick(now){anim=0;if(!S.pw)return;const dt=last?now-last:16;last=now;const d=Math.max(1,dur()),st=dt/d;let busy=0;
 for(let r=0;r<4;r++){const q=S.tr[r];if(q){q.t+=st;if(q.t>=1)S.tr[r]=0;else busy=1}const c=S.cd[r]-S.cf[r];if(c){S.cf[r]=Math.abs(c)<=st?S.cd[r]:S.cf[r]+Math.sign(c)*st;if(S.cf[r]!=S.cd[r])busy=1}}
 if(pend){S.f+=st;if(S.f>=1)swap();else busy=1}
 S.bl=Math.floor(now/350)%2;post();if(busy)go_();else last=0}
const go_=()=>{if(!anim)anim=requestAnimationFrame(tick)},run=()=>{if(!anim)last=0;go_()};
function swap(){const a=S.x[2];S.x[2]=S.x[3];S.x[3]=a;S.f=0;pend=null}
function pick(r,c){const old=S.x[r],was=S.cd[r];S.x[r]=c;if(was){S.cd[r]=0;S.tr[r]=0;note=S.mode=='Split'?`Layer XPT${r+1} is shown again, with input ${c+1}.`:`The picture of XPT${r+1} fades in, with input ${c+1}.`;return run()}
 if(old==c)return;if(S.mode=='Switcher'||dur()==0){S.tr[r]=0;return}
 /* four outputs or layers in use: through the background colour. Three: one row at a time goes over directly. Two: both do (Owner's Manual pages 13 and 14) */
 const n=S.mode=='Matrix'?S.asg.filter(q=>q>=0).length:S.lay.filter(Boolean).length,busy=S.tr.some((q,i)=>q&&!q.bg&&i!=r);S.tr[r]={f:old,t:0,bg:+(n>3||S.mode=='Matrix'&&n==3&&busy)};run()}
function xpt(r,c){if(!X1.used(S,r)){note=S.mode=='Switcher'?'XPT1 is not used in switcher mode.':S.mode=='Matrix'?`XPT${r+1} feeds no output now. See System, XPT Assign.`:`Layer XPT${r+1} is off now. See System, XPT Assign.`;return}
 if(S.mode!='Switcher'){const was=S.cd[r];pick(r,c);if(!was)note=S.mode=='Matrix'?`Input ${c+1} now goes to ${outs(r)}.`:`Layer XPT${r+1} now shows input ${c+1}.`}
 else if(r==1){if(S.cm=='AUX'){S.x[1]=c;note=`VIDEO OUTPUT 3 now sends input ${c+1}.`}else{if(S.x[1]==c)S.pin=1-S.pin;else S.x[1]=c;note=S.pin?`Input ${c+1} is the small picture, also in the final picture.`:`Input ${c+1} is the small picture, only in the preview on VIDEO OUTPUT 2. Press it again to put it in the final picture.`}}
 else if(r==2){const w=S.cd[2];pick(2,c);if(!w)note=`Input ${c+1} is on air now.`}else{S.x[3]=c;note=`Input ${c+1} is next. Press AUTO or move the fader.`}}
const outs=r=>S.asg.map((q,i)=>q==r?'VIDEO OUTPUT '+(i+1):'').filter(Boolean).join(' and ');
function color(r){if(!X1.used(S,r)){note='This row is not in use now.';return}if(m){note='Fading does not work while the menu is open. Close the menu first.';return}
 if(S.mode=='Switcher'&&r!=2){note=`The manual does not say what COLOR does in the XPT${r+1} row in switcher mode. Use the one in the XPT3 (PGM) row to fade the final picture.`;return}
 if(S.cd[r]){note='To bring the picture back, press an input button in this row.';return}S.cd[r]=1;S.tr[r]=0;note=S.mode=='Split'?`Layer XPT${r+1} is hidden. Press an input button in this row to show it.`:`${S.mode=='Matrix'?'The picture of XPT'+(r+1):'The final picture'} fades to the background colour. Press an input button in this row to bring it back.`;if(S.mode=='Split'||!dur())S.cf[r]=1;run()}
function fade(v){const p=S.fd;S.fd=v;if(!S.pw||S.mode!='Switcher'){note=S.pw?'The fader only works in switcher mode.':'The power is off.';return}if(pend){if(v==0||v==1)end=v;return}S.f=Math.abs(v-end);if(S.f==1){swap();end=v;note=`Input ${S.x[2]+1} is on air now.`}}
/* ---------- quick edit ---------- */
const QI=()=>{const mx=S.mode=='Matrix';return ['op','ip',mx?null:'pv',mx?null:'pw','oc','ic',null,mx?null:'key']},QN={op:'OUTPUT POSITION',ip:'INPUT POSITION',pv:'PinP VIEW',pw:'PinP WINDOW',oc:'OUTPUT COLOR',ic:'INPUT COLOR',key:'KEY'},CC=['Brightness','Contrast','Saturation'].map(q=>'Color Correction: '+q),W=a=>['Position H','Position V',a];
function qset(k){const mx=S.mode=='Matrix',sp=S.mode=='Split',c=S.q.c+1,comp=sp?'cs.'+(k=='key'?1:c):'cw.s';S.q.k=k;S.q.it=QI();S.q.n=+!(k=='key'||k=='op'&&!mx||/^p/.test(k)&&!sp);
 return {op:mx?['out.'+c,W('Scaling: Zoom')]:['outs.s',W('Zoom')],oc:[(mx?'out.':'outs.')+c,CC],ip:['in.'+c,W('Scaling: Zoom')],ic:['in.'+c,CC],pw:[comp,['PinP Window: Position H','PinP Window: Position V','PinP Window: Size']],pv:[comp,['PinP View: Position H','PinP View: Position V','PinP View: Zoom']],key:[comp,['Key: Level','Key: Gain','Key: Type']]}[k]}
const qwho=()=>S.q.n?({o:'output',i:'input',p:'layer XPT'}[S.q.k[0]]+' '+(S.q.c+1)).replace('XPT ','XPT'):'';
const AN=c=>c==4?'Output':(c<3?'HDMI ':'Input ')+(c+1);
function qknob(i,d){if(!S.q){note='C1, C2 and C3 only work while VIDEO or AUDIO is lit.';return}let id,n;
 if(S.q.t=='v')[id,n]=(a=>[a[0],a[1][i-1]])(qset(S.q.k));else{id='aud';if(i==1&&S.q.c==4){note='The output is chosen. C3 sets its volume.';return}n=i==3?'Output Level':AN(S.q.c)+(i==1?' Level':' State')}
 const o=it(id,n);if(d==0){if(!eh){note='Hold ENTER and press the knob to bring back the default value.';return}delete box(o)[key(id,o)]}else turn(id,o,d);sync();const who=S.q.t=='v'?qwho():'';note=`${who?who[0].toUpperCase()+who.slice(1)+', ':''}${n}: ${sh(id,o)}.${n=='Key: Type'||/^Key/.test(n)?S.key?'':' The key itself is switched on in the menu, under Composition.':''}`}
/* ---------- menu ---------- */
const top=()=>m.at(-1),rows=id=>{const P=PG[id],l=P.items.filter(vis);return P.scr.length?l.filter(o=>!(o.t=='info')):l},cur=()=>rows(top().id)[top().cur]||PG[top().id].items[0];
const close=()=>{m=dlg=keep=view=null;auto()};
const SL=['HDMI 1','HDMI 2','HDMI 3','Input 4','Output'];
const pageOf=(id,o)=>PG[id].scr.findIndex(s=>id=='aud'?s[0]=='A1'?!/^(Follow|Delay)/.test(o.n):/^(Follow|Delay)/.test(o.n):s.some(r=>r.replace(/^_/,'')==o.n));
function move(d){if(keep){keep.i=1;return}if(dlg){if(!dlg.done)dlg.i=1;return}view=null;const id=top().id;if(id=='file.as'){if(kp){note='On the unit this inserts or deletes a letter. That is not copied here.';return}ncur=lim(ncur+d,0,7);return}
 const l=rows(id);if(kp&&PG[id].scr.length>1){const p=pageOf(id,cur()),j=l.findIndex(o=>pageOf(id,o)==p+d);if(j>=0){top().cur=j;return}if(p>=0)return}top().cur=lim(top().cur+d*(kp&&!PG[id].scr.length?8:1),0,l.length-1)}
function turn(id,o,d){if(o.t=='opt')put(id,o.n,o.o[lim(o.o.indexOf(raw(id,o))+d*(kp?3:1),0,o.o.length-1)]);else{const v=raw(id,o)+d*(kp?10:1)*o.step;put(id,o.n,Math.round(lim(v,o.min,o.max)*10)/10)}}
const AB=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_'];
function step(d){if(keep||dlg)return;const {id}=top(),o=cur();view=null;if(id=='file.as'){const a=[...nameV.padEnd(8,'_')];a[ncur]=AB[(AB.indexOf(a[ncur])+d+AB.length)%AB.length];nameV=a.join('');return}
 if(o.t!='opt'&&o.t!='range'){note=o.t=='info'?'You can only read this line here.':'Press ENTER on this line.';return}const old=raw(id,o);turn(id,o,d);after(id,o,old)}
function after(id,o,old){const v=raw(id,o),md=S.mode;sync();if(v==old)return;if(o.n=='Format')keep={old,i:0};
 if(S.mode!=md){stop();S.cd=[0,0,0,0];S.cf=[0,0,0,0];note=`The unit now works in ${S.mode.toLowerCase()} mode.`}if(o.n=='Mode'&&id=='cw')S.pin=0;
 if(o.n=='Input Source'&&v=='Still Image'&&!S.stl)note='No still is loaded yet. Load one with File, Still Image, Load.'}
function defv(all){if(!m||dlg||keep){note='Holding ENTER and pressing VALUE works on a line of the menu.';return}if(!eh){note='Hold ENTER and press VALUE to bring back the default value.';return}const {id}=top(),o=cur();view=null;if(all){for(const q of rows(id))if(q.def!=null)delete box(q)[key(id,q)];const md=S.mode;sync();if(md!=S.mode)stop();top().cur=Math.min(top().cur,rows(id).length-1);note='All lines on this level are back to their default values.';return}if(o.def==null){note='This line has no default value.';return}const old=raw(id,o);delete box(o)[key(id,o)];after(id,o,old);if(!note)note='Back to the default value.'}
const done=t=>{dlg={l:'Completed.',done:1,x:t}};
function enter(){if(!m){note='ENTER works in the menu. Press MENU first.';return}if(keep){const k=keep;keep=null;if(!k.i){put('out','Format',k.old);note='You did not choose Yes, so the old format is back.'}else note='The new format stays.';return}
 if(dlg){const d=dlg;if(d.done){dlg=null;return}if(!d.i){note='Choose Execute with CURSOR first, then press ENTER. MENU goes back.';return}if(d.f=='usb')return done('On the unit the USB flash drive is now erased and prepared. There is no drive here.');factory();sync();m=[{id:'main',cur:0},{id:'sys',cur:rows('sys').findIndex(o=>o.n=='Factory Reset')}];return done('Everything is back to the factory settings.')}
 view=null;const {id}=top(),o=cur();if(o.t=='enter'){m.push({id:o.to,cur:0});if(o.to=='file.as'){nameV='NEW_FILE';ncur=0}return}
 if(id=='file.as'){m.pop();return done(`On the unit there is now a folder ${nameV} on the USB flash drive. There is no drive here.`)}
 if(o.t!='exec'){note='Change this line with VALUE.';return}
 if(o.n=='Factory Reset')return void(dlg={l:'Factory Reset',i:0,f:'reset',p:23});if(id=='file'&&o.n=='Format')return void(dlg={l:'USB Memory Format',i:0,f:'usb',p:23});
 if(o.n=='Still Image: Load'){S.stl=1;return done('On the unit you first choose a file from a list. Here a practice picture is loaded. Give it to an input with Input Source.')}
 if(o.n=='Fader Calibration'){note=S.fd?'Move the fader all the way up first.':'On the unit the fader is now measured again.';return}
 if(id=='sys.e'){note=`On the unit ${look(id,'Destination')} now tells computers what ${look(id,'Source')=='Default'?'the factory setting says':'the screen on VIDEO OUTPUT 1 says'}.`;return}
 note='The unit now shows the folders on the USB flash drive. There is no drive here, and the manual does not picture that screen.'}
function back(){if(keep){put('out','Format',keep.old);keep=null;note='The old format is back.';return}if(dlg){dlg=null;return}view=null;m.pop();if(!m.length)close()}
/* ---------- buttons ---------- */
function act(a){note='';const k=/^(kt|cur|val|k[123]):(-?1|0)$/.exec(a),x=/^x([1-4])([1-4])$/.exec(a),c=/^c([1-4])$/.exec(a);
 if(a=='power'){S.pw=1-S.pw;m=dlg=keep=view=S.q=null;S.mm='';if(!S.pw){note='The power is off.';S.stl=0}else{sy=J(sySaved);if(mem[0])load(mem[0]);S.cur=1;note='Memory 1 is loaded.'}sync();return post()}
 if(/^sig/.test(a)){const i=a[3]-1;S.sig[i]=1-S.sig[i];note=`HDMI ${i+1} is ${S.sig[i]?'connected':'not connected'} now.`;sync();return post()}
 if(!S.pw){note='The power is off. Press POWER to turn it on.';return post()}
 if(a=='eh')eh=1-eh;else if(a=='kp')kp=1-kp;
 else if(a=='menu'){if(m)back();else{S.q=null;S.mm='';m=[{id:'main',cur:0}];view=null}}else if(a=='ent')enter();
 else if(a=='mem'||a=='hold:mem'){if(S.mm){S.mm='';note='The memory function is off.'}else{if(m)close();S.q=null;S.mm=a=='mem'?'recall':'save';note=S.mm=='save'?'Press a cross-point button, 1 to 16, to save the present settings there.':'Press a white button to recall that memory.'}}
 else if(a=='vid'||a=='aud'){const t=a[0];if(S.q?.t==t){S.q=null;note='Quick edit is off.'}else{if(m)close();S.mm='';S.q={t,c:0};if(t=='v')qset('op');note=t=='v'?'Choose a job in the rows XPT1 and XPT2, and an input or output in row XPT4. Then turn C1, C2 and C3.':'Choose an input in row XPT4, or the output with AUTO. Then turn C1, C2 and C3.'}}
 else if(k){const d=+k[2];if(k[1]=='kt'){tk=lim(Math.round((tk+d*.05)*100)/100,0,1);note=`Changes now take ${(tk*2).toFixed(1)} seconds.`}else if(k[1]=='cur'||k[1]=='val'){if(!m)note=`${k[1]=='cur'?'CURSOR':'VALUE'} works in the menu. Press MENU first.`;else if(d==0){if(k[1]=='val')defv(0);else note='Turn CURSOR while you press it to go a whole page further.'}else k[1]=='cur'?move(d):step(d)}else qknob(+k[1][1],d)}
 else if(a=='hold:val')defv(1);
 else if(x){const r=x[1]-1,c=x[2]-1;if(S.mm){const n=r*4+c;if(S.mm=='save'){mem[n]=snap();S.cur=n+1;note=`The present settings are saved in memory ${n+1}.${n==0&&on_('sys','Auto Memory')?' Memory 1 is overwritten by itself while Auto Memory is Enabled.':''}`}else if(!mem[n])note=`Memory ${n+1} is empty.`;else{load(mem[n]);S.cur=n+1;sync();auto();note=`Memory ${n+1} is recalled.`}}
  else if(S.q?.t=='v'){if(r<2){const j=QI()[r*4+c];if(!j)note=S.mode=='Matrix'&&r*4+c!=6?'This one has no job in matrix mode.':'This button has no job here.';else{qset(j);note=`${QN[j]} is chosen.${S.q.n?' Choose '+({o:'an output',i:'an input',p:'a layer'}[j[0]])+' in row XPT4.':''}`}}else if(r==3&&S.q.n){S.q.c=c;note=`C1, C2 and C3 now work on ${qwho()}.`}else note='This row has no job now.'}
  else if(S.q?.t=='a'){if(r!=3)note='These three rows show how loud the chosen input is. There is no sound here.';else if(S.q.c==c){cyc();}else{S.q.c=c;note=`Input ${c+1} is chosen. Level ${S.lv[c]}, ${S.st[c]}.`}}
  else xpt(r,c)}
 else if(c){if(S.q||S.mm)note=S.q?.t=='a'?'These buttons show the level of the chosen channel.':'COLOR has no job now.';else color(c[1]-1)}
 else if(a=='auto'){if(S.q?.t=='a'){if(S.q.c==4)cyc();else{S.q.c=4;note=`The output is chosen. Level ${S.lv[4]}, ${S.st[4]}.`}}else if(S.mode!='Switcher')note='AUTO works in switcher mode, and in audio quick edit.';else if(pend||S.f>0)note='A change is already running.';else{note='AUTO changes over to the next picture.';pend=1;if(!dur())swap();else run()}}
 sync();post()}
function cyc(){const n=AN(S.q.c)+' State',o=it('aud',n),i=o.o.indexOf(raw('aud',o));put('aud',n,o.o[(i+1)%o.o.length]);sync();note=`${S.q.c==4?'The output':'Input '+(S.q.c+1)} is on ${raw('aud',o)} now.`}
setInterval(()=>{if(S.q?.t!='a'||anim||document.hidden)return;S.bl=1-S.bl;post()},400);
/* open a line from the list beside the panel: "page/line" */
const par=id=>Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),ln=s.slice(i+1);dlg=keep=S.q=null;S.mm='';note='';const path=[id];while(path[0]!='main')path.unshift(par(path[0]));const o0=PG[id].items.find(q=>q.n==ln),need=[o0?.on,...path.map(p=>PG[p].on)].filter(Boolean)[0];
 if(need&&!need.includes(S.mode)){put('sys','Screen Mode',need[0]);S.cd=[0,0,0,0];S.cf=[0,0,0,0];stop();note=`Only in ${need.join(' and ').toLowerCase()} mode, so the practice panel is now in ${need[0].toLowerCase()} mode.`}if((id=='cw.s'||o0?.pk)&&look('cw','Mode')=='AUX')put('cw','Mode','PinP & Key');sync();
 const o=it(id,ln);m=path.map((p,k)=>({id:p,cur:k<path.length-1?Math.max(0,rows(p).findIndex(x=>x.to==path[k+1])):0}));if(id=='file.as'){nameV='NEW_FILE';ncur=0}const r=rows(id).indexOf(o);view=null;if(r<0){view=o;if(id!='file.as')top().cur=rows(id).length-1}else top().cur=r}
/* ---------- drawing and messages ---------- */
const only=P=>!P.only||P.only==S.mode;
function screen(){if(!m||dlg&&!dlg.done)return null;const {id}=top(),P=PG[id],o=cur();if(!only(P))return null;const R=[],T=(r,c,s,h)=>s&&R.push({r,c,s,h:+!!h}),rt=(r,s,h,e=26)=>T(r,e-s.length,s,h);
 if(id=='file.as'){T(0,0,P.n);T(2,8,`"${nameV}"`);R.push({r:2,c:9+ncur,s:nameV[ncur],h:1});[['[MENU(EXIT)] : ','Cancel'],['[ENTER]      : ','Execute'],['[CURSOR]     : ','Cursor'],['[CURSOR+PUSH]: ','Ins/Del'],['[VALUE]      : ','Character']].forEach(([a,b],i)=>T(4+i,1,a+b));return R}
 const k=pageOf(id,view||o);if(k<0)return null;T(0,0,P.n);if(k>0||P.up)T(0,25,'▲');if(k<P.scr.length-1)T(8,25,'▼');
 if(id=='aud'&&k==0){T(1,0,'[Input]');T(1,11,'[State]');T(1,19,'[Level]');T(6,0,'[Output]');T(6,11,'[State]');T(6,19,'[Level]');SL.forEach((n,i)=>{const r=i<4?2+i:7,st=it(id,n+' State'),lv=it(id,n+' Level'),nm=i==3?it(id,'Input 4'):null;T(r,0,nm?raw(id,nm):i<4?n:'All',nm&&nm==o);rt(r,sh(id,st),st==o,18);rt(r,sh(id,lv),lv==o)});return R}
 let r=1;for(const q of P.scr[k]){if(q==''){r++;continue}if(q[0]=='#'){T(r++,1,q.slice(1));continue}const x=it(id,q.replace(/^_/,''));T(r,q[0]=='_'?2:1,x.n.replace(/^.*: /,''));if(x.t!='info')rt(r,sh(id,x),x==o);r++}return R}
function list(){const el=$('#list');if(!m||S.menu){el.hidden=true;return}const {id}=top(),r=rows(id),i=top().cur;el.hidden=false;
 const h=`<b>${esc(PG[id].n)}</b><p>The manual lists ${PG[id].scr.length&&only(PG[id])?'these lines':'this page'}, but does not picture ${PG[id].scr.length&&only(PG[id])?'them':'it'}${id=='main'?' for this mode':''}, so this is a plain list, not the real layout.</p>${r.map((o,k)=>`<button data-r="${k}" class="${k==i?'on':''}"><span>${esc(o.n)}</span><span>${esc(o.t=='exec'||o.t=='enter'?'ENTER':sh(id,o))}</span></button>`).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const cx=N(1,4).map(n=>$('#c'+n).getContext('2d')),pg=p=>[].concat(p).map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${p>100?M.label(p):'Owner’s Manual '+M.label(p)}</a>`).join(' ');
const HELP={Matrix:['Matrix mode','Every row of buttons feeds one output. Press a button to send that input there.',13],Split:['Split mode','Every row is a layer of one picture. All four outputs send the same.',14],Switcher:['Switcher mode','XPT3 is on air, XPT4 is next, XPT2 is the small picture or the extra output. AUTO or the fader changes over.',15]};
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(keep)h+=`<b>Keep output format?</b><p>${keep.i?'<b style="display:inline">[Yes]</b>':'Not chosen yet'}</p><p class="o">Choose Yes with CURSOR and press ENTER. The manual describes this question but does not show it.</p>${pg(12)}`;
 else if(dlg?.done)h+=`<b>Completed.</b><p>${esc(dlg.x)}</p><p class="o">Press ENTER to close this message. The manual does not picture it.</p>`;
 else if(dlg)h+=`<b>${esc(dlg.l)}</b><p>${dlg.i?'<b style="display:inline">[Execute]</b>':'Execute is not chosen yet'}</p><p class="o">Choose Execute with CURSOR, then press ENTER. The manual describes this message but does not picture it.</p>${pg(dlg.p)}`;
 else if(m){const {id}=top(),o=view||cur(),ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${esc(ot)}</p>`:''}${pg(o.p)}`}
 else if(S.mm)h+=`<b>Memory, ${S.mm=='save'?'saving':'recalling'}</b><p>The rows are memories 1 to 4, 5 to 8, 9 to 12 and 13 to 16. White buttons hold a memory.</p>${pg(21)}`;
 else if(S.q)h+=`<b>Quick edit, ${S.q.t=='v'?'video: '+QN[S.q.k]:'audio'}</b><p>${S.q.t=='v'?'C1, C2 and C3: '+qset(S.q.k)[1].map(q=>q.replace(/^.*: /,'')).join(', ')+'.':'C1: level of the input. C2: Mute, Mix or Follow. C3: level of the output.'}</p>${pg(S.q.t=='v'?19:20)}`;
 else{const q=HELP[S.mode];h+=`<b>${q[0]}</b><p>${q[1]}</p><p class="o">The coloured tiles stand in for your pictures. Only for practice: which inputs are chosen at the start.${S.mode=='Switcher'?' The colour of the frame on VIDEO OUTPUT 4 is not in the manual: here it is red like the PGM button.':''}</p>${pg([q[2],6,7])}`}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
function post(){S.mo=+!!m;S.menu=S.pw?screen():null;const L=X1.lights(S);document.querySelectorAll('[data-l]').forEach(b=>b.style.background=L[b.dataset.l]);document.querySelectorAll('[data-a^=sig]').forEach(b=>b.setAttribute('aria-pressed',!!S.sig[b.dataset.a[3]-1]));$('[data-a=eh]').setAttribute('aria-pressed',!!eh);$('[data-a=kp]').setAttribute('aria-pressed',!!kp);
 document.querySelectorAll('.xp [data-a^=x]').forEach(b=>{const r=b.dataset.a[1]-1,c=+b.dataset.a[2];b.textContent=S.mm?r*4+c:c});
 for(let n=1;n<5;n++){const t=S.mode=='Matrix'?S.asg[n-1]<0?'off':'XPT'+(S.asg[n-1]+1):S.mode=='Split'?'split picture':n==4?'multi-view':n==3&&S.cm=='AUX'?'AUX':n==2&&S.cm!='AUX'?'preview':'final';$('#t'+n).textContent=`OUTPUT ${n}: ${t}${n==4?', with the menu':''}`}
 $('#ph').textContent=!S.pw?'The power is off':m?'The menu is open':S.mm?`MEMORY: ${S.mm}`:S.q?`QUICK EDIT: ${S.q.t=='v'?'video':'audio'}`:S.mode+' mode';
 cx.forEach((g,i)=>X1.draw(g,0,0,g.canvas.width,g.canvas.height,S,i+1));list();why();const r=$('#fd');if(document.activeElement!=r||+r.value/100!=S.fd)r.value=S.fd*100;parent.postMessage({sim:{state:J(S),h:document.documentElement.offsetHeight}},'*')}
$('#fd').addEventListener('input',e=>{note='';fade(+e.target.value/100);sync();post()});
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;dlg=keep=view=null;top().cur=k;note='';if(same&&/enter|exec/.test(cur().t))enter();sync();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(a=='mem')ht=setTimeout(()=>{held=1;act('hold:mem')},700);if(a=='val:0')ht=setTimeout(()=>{held=1;act('hold:val')},900);if(/^(cur|val|k[123t]):-?1$/.test(a))ht=setTimeout(()=>{held=1;const r=()=>{act(a);ht=setTimeout(r,90)};r()},500)});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act){if(g.act=='fader')fade(S.fd>.5?0:1),sync(),post();else act(g.act)}if(g.go){if(!S.pw)act('power');go(g.go);sync();post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
sync();factory();sync();post();document.fonts?.ready.then(post);window.__sim={S,act,go,look,put,screen,fade,sync,post,get m(){return m},get note(){return note},get dlg(){return dlg},get keep(){return keep},get mem(){return mem}};
}
