// Working front panel of the AJA FS1: Remote and Status buttons, Select and Adjust pairs, a two-line display and twelve lights.
// Behaviour: FS1 manual, PDF p. 18 to 23 and 43 to 85. The settings are in menus.js.
const F1_FONT={};{const f='0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0000070000 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43 007F414141 0204081020 004141417F 0402010204 4040404040 0003070800 2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 7F08040478 00007A0000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44'.split(' ');f.forEach((h,i)=>{const c=h.match(/../g).map(x=>parseInt(x,16));while(c.length>1&&!c[0])c.shift();while(c.length>1&&!c[c.length-1])c.pop();F1_FONT[String.fromCharCode(32+i)]=i?c:[0,0,0,0]})}
const F1_ABC='-.ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
class Fs1Sim{
 constructor(){Object.assign(this,{on:true,boot:0,view:'status',sp:0,id:'1.1',v:{},mem:{},pre:{},edit:null,step:0,pick:1,msg:'',mt:0,sv:0,t:0,gz:null,ident:0,ev:{},sig:{ps1:1,ps2:1,sdi1:1,cv:1,ref:1,gpi1:0,gpi2:0},say:'The display shows the main status: input and output format, and the chosen video and audio input. Press Select or Adjust for the settings.'})}
 hit(e){this.ev[e]=1}
 // ---- values. Proc Amp is kept per input, timing per output format, the output format per frame rate
 p(id){return F1_PARAMS.find(p=>p.id==id)}
 key(p){return p.id+(p.src?'|'+this.get('2.1'):p.fr?'|'+this.get('3.3'):p.tm?'|'+this.get('1.1'):'')}
 val(p){const k=this.key(p);return k in this.v?this.v[k]:p.d}
 get(id){return this.val(this.p(id))}
 set(p,x){this.v[this.key(p)]=x;if(p.af&&this.get('4.5')=='On')(this.mem[this.get('2.1')]??={})[p.id]=x}
 opts(p){return typeof p.o=='function'?p.o(this):p.o}
 range(p){return typeof p.r=='function'?p.r(this):p.r}
 text(p){const x=this.val(p);if(p.t=='ip'){const m=this.get('50.1');if(m=='Default Addr'&&p.id=='50.2')return '10.65.74.65';if(m=='Default Addr'&&p.id=='50.3')return '255.0.0.0';return x}if(p.r){if(p.zero&&!x)return p.zero;return (p.plus&&x>=0?'+':'')+x.toFixed(p.f||0)+(p.u?' '+p.u:'')}return x==null?'':''+x}
 now(){return this.p(this.id)}
 size(){const f=this.out()||'1080i',h=/^(525|625)/.test(f)?720:/^720/.test(f)?1280:1920;return [h,/^525/.test(f)?262:/^625/.test(f)?312:h==1280?375:562]}
 // sound settings that Audio Follow Video brings back
 load(){const m=this.mem[this.get('2.1')]||{};for(const p of F1_PARAMS)if(p.af){if(p.id in m)this.v[p.id]=m[p.id];else delete this.v[p.id]}}
 // ---- practice signals: 1080i59.94 on SDI 1 and on Ref, 525i59.94 on Composite
 inf(n=this.get('2.1')){return n=='SDI 1'&&this.sig.sdi1?'1080i59.94':n=='Composite'&&this.sig.cv?'525i59.94':''}
 ref(){return this.sig.ref?'1080i59.94':''}
 out(){const f=this.get('1.1'),an=!/^SDI/.test(this.get('2.1'));if(f=='Follow INPUT'||f=='Follow REF'&&this.get('6.1')=='Input'&&an)return this.inf();if(f=='Follow REF')return this.ref();return f.slice(3)}
 sd(f){return /^(525|625)/.test(f)}
 rate(f){return /(59\.94|23\.98)$/.test(f)?1:/(60|24)$/.test(f)?2:3}
 sh(f){return f.replace(/^(\d+(?:i|psf|p))(\d+)(\.\d+)?$/,'$1 $2')}
 check(){const S=this,i=S.inf(),o=S.out(),r=S.ref(),need=S.get('1.1')=='Follow REF'||S.get('6.1')=='Reference',R={in:0,ref:0,sb:0,sbo:0};
  if(i&&o&&i!=o&&(S.rate(i)!=S.rate(o)||/psf/.test(o)))R.in=1;
  if(need&&!r)R.ref=2;else if(need&&o&&S.rate(o)!=S.rate(r))R.ref=1;
  const k=S.get('7.1');if(k!='OFF'){const an=n=>!/^SDI/.test(n);if(an(k)&&an(S.get('2.1')))R.sb=R.sbo=1;else{if(!S.sd(i)||S.get('1.1')=='Follow INPUT'||S.sd(o))R.sbi=1;if(S.inf(k)!=o)R.sb=1}}return R}
 alarms(){const c=this.check(),n=i=>this.get('60.'+i)=='Normal',a=[];if((c.in||c.sb||c.sbi)&&n(2))a.push(c.in?'form':'side');if(c.ref&&n(3))a.unshift('form');if(!(this.sig.ps1&&this.sig.ps2)&&n(1))a.push('power');return a}
 proc(){return this.get('10.1')=='On'&&['10.2','10.3','10.4','10.5'].some(i=>this.get(i)!=this.p(i).d)}
 frozen(){return this.get('40.1')=='On'||this.gp(1)=='Freeze'||this.gp(2)=='Freeze'}
 gp(i){return this.sig['gpi'+i]?this.get('36.'+i):''}
 lights(){const L={led:{},remote:0,status:0,on:false};if(!this.on||this.boot&&this.boot<3)return L;L.on=true;L.dim=this.get('70.2');L.status='#ffffff';L.remote={'LOCAL + REMOTE':'#ffffff','REMOTE ONLY':'#ff3a30','LOCAL ONLY':'#35d65a'}[this.get('35.1')];
  const l=L.led,i=this.inf(),o=this.check().in?'':this.out();l.HDIN=i&&!this.sd(i)?1:0;l.SDIN=i&&this.sd(i)?1:0;l.HDOUT=o&&!this.sd(o)?1:0;l.SDOUT=o&&!/(60|24)$/.test(o)?1:0;l.AUX=[1,2].some(n=>this.gp(n)&&this.gp(n)!='No Action')?1:0;l.PROC=this.proc()?1:0;l.LAN=0;l.REF=this.sig.ref?1:0;l.PS1=this.sig.ps1?1:0;l.PS2=this.sig.ps2?1:0;l.ID=this.ident&&this.t%1<.5?1:0;l.ALARM=this.alarms().length?1:0;return L}
 // ---- status pages, p. 19 and 22. Texts that the manual does not give stay empty
 pages(){const S=this,c=S.check(),i=S.inf(),o=S.out(),k=S.get('7.1'),au=S.get('2.2').replace('Embed ',''),g=S.get('6.1'),sb=k=='OFF'?'':S.inf(k)?S.sh(S.inf(k)):'No Input';
  return [{k:'main',n:'Main status',r:[['IN '+(i||'No Input'),S.get('2.1')],['OUT '+(o||''),au]],w:'Input format with the chosen video input, output format with the chosen audio input.'},
  {k:'form',n:'Video format status',r:[['IN '+(c.in?'Incompat':i?S.sh(i):'No Input'),'GEN '+(g=='Reference'?'Ref':g)],['OUT '+(S.get('1.1')=='Follow REF'&&!S.ref()?'No Ref':o?S.sh(o):''),'REF '+(c.ref==1?'Incompat':S.ref()?S.sh(S.ref()):'No Ref')]],w:'Input, output, what the unit is locked to and the reference. A problem shows as Incompat, No Input or No Ref.'},
  {k:'side',n:'Sidebar status',r:[['IN '+(c.sbi||c.in?'Incompat':i?S.sh(i):'No Input'),'SB '+(c.sb?'Incompat':sb)],['OUT '+(o?S.sh(o):''),'SB '+(c.sbo?'Incompat':k)]],w:'Main input, input for the side bars, output, and which input the side bars use.'},
  {k:'sidein',n:'Sidebar input',r:[['IN '+(i?S.sh(i):'No Input'),''],['SB '+sb,'']],w:'Always shows the formats found on the main input and on the side bar input.'},
  {k:'power',n:'Power and temperature',r:[[S.sig.ps1&&S.sig.ps2||S.get('60.1')=='Suppress'?'Power OK':S.sig.ps1?'PS 2 OFF':'PS 1 OFF',''],['','']],w:'The first line is about the power supplies. The second line says OVERHEATED when the unit is too hot; the manual does not say what it shows otherwise.'},
  {k:'cc',n:'Closed captions',r:[['',''],['','']],w:'Tells if the video input has closed captions. The manual does not give the text, so it stays empty here.'},
  {k:'logo',n:'AJA logo',roll:'AJA',w:'The rolling logo that also appears after 60 minutes without a button press.'},
  {k:'name',n:'System name',roll:S.get('50.5'),w:'The name of the unit, from 50.5 System Name.'}]}
 // ---- buttons
 press(b){if(!this.on||this.boot)return;const was=this.sv;this.sv=0;this.idle=0;
  if(b=='status'){this.drop();if(was&&this.view=='status'){}else{const a=this.alarms();if(a.length&&!(this.view=='status'&&this.pages()[this.sp].k!='main'))this.sp=this.pages().findIndex(q=>q.k==a[0]);else if(this.view=='status')this.sp=(this.sp+1)%8}
   this.view='status';const q=this.pages()[this.sp];this.hit('st:'+q.k);if(a_(this))this.hit('alarmpage');this.say=`${q.n}. ${q.w}`;return}
  if(b=='remote'){this.drop();const p=this.p('35.1');if(this.view=='set'&&this.id=='35.1'){const l=p.o;this.set(p,l[(l.indexOf(this.val(p))+1)%3]);this.hit('remote')}else{this.view='set';this.id='35.1';this.hit('remoteopen')}
   this.say={'LOCAL + REMOTE':'White: the front panel, the web page and a remote panel all work.','REMOTE ONLY':'Red: only the web page or a remote panel works. On the front panel, only this Remote button still works.','LOCAL ONLY':'Green: only the front panel works.'}[this.val(p)]+' Press Remote again for the next choice.';return}
  if(this.view=='status'||was){this.view='set';this.hit('menu');this.tell();return}
  const p=this.now();if(b[0]=='s')return this.select(b=='sel+'?1:-1,p);
  if(this.get('35.1')=='REMOTE ONLY'&&p.id!='35.1'){this.say='Remote Control is on REMOTE ONLY, so the front panel cannot change this. Press Remote.';return}
  this.adjust(b=='adj+'?1:-1,p)}
 drop(){this.edit=null;this.step=0;this.msg=''}
 go(id){this.drop();this.id=id;this.hit('at:'+id);this.pick=1;this.tell()}
 tell(){const p=this.now();this.say=`${p.id} ${p.n}. ${p.w}${p.x?' '+p.x:''}`}
 select(d,p){
  if(this.edit){const e=this.edit,n=e.v.length;
   if(e.f>=n){if(d>0){this.save(p);return}this.edit=null;this.hit('drop');this.say='The old address is back, nothing is saved.';return}
   e.f+=d;if(e.f<0){this.edit=null;this.hit('drop');this.say='You left without saving.';return}
   if(e.f>=n){if(p.t=='name')return this.save(p);this.say='The whole address blinks. Press Select up to save it, or Select down to keep the old one.'}return}
  if((p.t=='recall'||p.t=='save')&&!this.msg){if(!this.step&&d>0){this.step=1;this.hit('ask'+p.t);this.say=`Press Adjust up to ${p.t=='save'?'store your settings in':'load'} preset ${this.pick}, or Select down to cancel. Select up again goes on to the next setting.`;return}if(this.step&&d<0){this.step=0;this.say='Cancelled.';return}}
  if(p.t=='boot'&&this.step){this.step=0;this.say='Cancelled.';return}
  const l=F1_PARAMS,i=l.indexOf(p)+d;if(i<0||i>=l.length)return;this.go(l[i].id);this.hit('select')}
 save(p){const e=this.edit;this.edit=null;if(p.t=='ip'){this.set(p,e.v.join('.'));this.hit('saveip')}else{const s=e.v.join('').replace(/[- ]+$/,'');this.set(p,s||p.d);this.hit('savename')}this.say=`Saved: ${this.val(p)}.`}
 adjust(d,p){this.msg='';
  if(p.t=='read'){this.say='You can only read this. The practice panel leaves it empty.';return}
  if(p.t=='afv'){if(d<0)return;const m={};for(const q of F1_PARAMS)if(q.af&&q.id in this.v)m[q.id]=this.v[q.id];this.mem[this.get('2.1')]=m;this.hit('afv');this.say=`The sound settings of now are stored for ${this.get('2.1')}. The manual does not say what the display shows then.`;return}
  if(p.t=='boot'){if(d<0){if(this.step)this.say='Cancelled.';this.step=0;return}if(this.step<2)this.step++;this.hit('boot'+this.step);this.say=this.step==1?'Press Adjust up again to go on. Any other button cancels.':'Now press both Adjust buttons together, with the button under the panel.';return}
  if(p.t=='recall'||p.t=='save'){if(!this.step){this.pick=(this.pick+d+9)%10+1;return}if(d<0)return;this.step=0;const n=this.pick;
   if(p.t=='save'){const o={};for(const k in this.v)if(!this.p(k.split('|')[0]).np)o[k]=this.v[k];this.pre[n]=JSON.stringify(o);this.busy='[Saving]';this.after='[Saved]';this.hit('saved');this.say=`Your settings are in preset ${n}. Network, alarm and display settings are not part of a preset.`}
   else if(!this.recall(n)){this.say=`Preset ${n} is empty on this practice panel. Store something in it first with 92.1 Preset Save.`;return}else{this.busy='[Recalling]';this.after='[Recalled]';this.say=`Preset ${n} is loaded.`}
   this.msg=this.busy;this.mt=.9;return}
  if(p.t=='factory'){if(d<0)return;this.reset(0);return}
  if(p.t=='ip'||p.t=='name'){if(p.t=='ip'&&this.get('50.1')=='Default Addr'&&/^50\.[23]$/.test(p.id)){this.say='50.1 IP Config is on Default Addr, so this address is fixed. Choose STATIC Addr first.';return}
   if(!this.edit){this.edit={f:0,v:p.t=='ip'?this.val(p).split('.').map(Number):[...this.val(p).padEnd(20,' ')]};this.hit('edit');this.say=p.t=='ip'?'The blinking number is the one you change with Adjust. Select up goes to the next number, Select down goes back.':'The blinking letter is the one you change with Adjust. Select up goes to the next letter. After the last one the name is saved.';return}
   const e=this.edit;if(e.f>=e.v.length)return;if(p.t=='ip')e.v[e.f]=(e.v[e.f]+d+256)%256;else{const i=F1_ABC.indexOf(e.v[e.f]);e.v[e.f]=F1_ABC[i<0?0:(i+d+F1_ABC.length)%F1_ABC.length]}return}
  const old=this.val(p);let x;
  if(p.o){const l=this.opts(p);x=l[(l.indexOf(old)+d+l.length)%l.length]}else{const [a,b,s]=this.range(p);x=Math.max(a,Math.min(b,Math.round((old+d*s)/s)*s));x=+x.toFixed(2)}
  if(x!==old){this.change(p,x);this.hit('adjust')}}
 change(p,x){const afv=p.id=='4.5'&&x=='On'||p.id=='2.1'&&this.get('4.5')=='On';this.set(p,x);if(afv)this.load();this.hit('set:'+p.id);
  const c=this.check(),a=this.alarms();this.say=`${p.id} ${p.n} is now ${this.text(p)}.`+(a.length?' The Alarm light is on. Press Status to see why.':'')}
 recall(n){if(!this.pre[n])return false;const o={};for(const k in this.v)if(this.p(k.split('|')[0]).np)o[k]=this.v[k];this.v={...o,...JSON.parse(this.pre[n])};this.hit('recalled');return true}
 reset(all){const o={};if(!all)for(const k in this.v)if(this.p(k.split('|')[0]).web)o[k]=this.v[k];this.v=o;this.mem={};this.hit(all?'factoryall':'factory');this.say=all?'All settings are at their factory value now, also network, alarms and display.':'Factory settings are loaded. Password, network, SNMP, alarm and display settings stayed as they were.'}
 // both buttons of a pair together
 both(k){if(!this.on||this.boot)return;this.sv=0;if(k=='sel'){this.drop();this.view='set';this.go('1.1');this.hit('bothsel');this.say='Both Select buttons together always bring you back to 1.1 Output Format. Changes to an address or name are dropped.';return}
  if(this.view=='status'){this.say='Go to a setting first. Both Adjust buttons then bring back its factory value.';return}const p=this.now();
  if(this.get('35.1')=='REMOTE ONLY'&&p.id!='35.1'){this.say='Remote Control is on REMOTE ONLY, so the front panel cannot change this. Press Remote.';return}
  if(p.t=='boot'){if(this.step==2){this.drop();this.boot=.01;this.hit('reboot');this.say='Restarting. This takes a few seconds here, and a couple of minutes on the unit.'}else this.say='First press Adjust up twice.';return}
  if(p.t=='factory'){this.reset(1);return}if(p.d===undefined)return;this.edit=null;this.change(p,p.d);this.hit('default');this.say=`${p.id} ${p.n} is back at its factory value: ${this.text(p)}.`}
 // ---- cables, contacts, web page, time
 cable(k){if(k=='wait'){if(!this.on||this.boot)return;this.drop();this.sv=1;this.hit('saver');this.say={'AJA Logo':'After 60 minutes without a button press the AJA logo rolls over the display.','System Name':'After 60 minutes without a button press the name of the unit rolls over the display.',Disabled:'After 60 minutes without a button press the display only gets dimmer.'}[this.get('70.1')]+' Press any button to go back.';return}
  if(k=='ident'){this.ident=this.ident?0:1;this.hit('ident');this.say=this.ident?'Identify is on, as from the web page. The Identify light blinks, and the ID light on the back too.':'Identify is off again.';return}
  const on=this.sig[k]=this.sig[k]?0:1;this.hit((on?'in':'out')+k);
  if(k[0]=='p'&&k!='pre'){const was=this.on;this.on=!!(this.sig.ps1||this.sig.ps2);if(was&&!this.on){this.drop();this.boot=0;this.say='Both power cords are out, so the unit is off.';return}if(!was){this.boot=2;this.view='status';this.sp=0;this.say='The unit starts.';return}
   this.say=on?`Power cord ${k[2]} is back.`:`Power cord ${k[2]} is out. The unit keeps running on the other supply.`+(this.get('60.1')=='Suppress'?' The alarm for this is off.':' The Alarm light comes on.');return}
  if(k.startsWith('gpi')){const i=k[3],a=this.get('36.'+i);if(!on){this.say=`Contact ${i} is open again.`+(a=='Freeze'?' The picture moves again.':'');return}
   if(a=='No Action'){this.say=`Contact ${i} is closed. Nothing happens, because 36.${i} is on No Action. The Aux light stays off.`;return}
   const I={'SDI1 In':'SDI 1','SDI2 In':'SDI 2','Composite In':'Composite','S-Video In':'S-Video','Component In':'Component'},V={'UC 14x9 Pillar':['5.1','14x9 Pillar'],'UC Fullscrn':['5.1','Full Screen'],'UC LB to Full':['5.1','LB to Full'],'UC Wide Zoom':['5.1','Wide Zoom'],'UC 4x3 Pillar':['5.1','4x3 Pillar'],'DC Letterbox':['5.2','Letterbox'],'DC Crop':['5.2','Crop'],'DC Anamorph':['5.2','Anamorphic'],'DC 14x9':['5.2','14:9'],'DC Auto AFD':['5.2','Auto AFD'],'ARC Off':['5.3','Off'],'ARC Lettrbox':['5.3','Letterbox'],'ARC H Crop':['5.3','H Crop'],'ARC Pillarbox':['5.3','Pillarbox'],'ARC V Crop':['5.3','V Crop'],'ARC 14x9':['5.3','14:9']},q=I[a]?['2.1',I[a]]:V[a];
   this.hit('gpi');if(q){this.change(this.p(q[0]),q[1]);this.say=`Contact ${i} is closed: ${a}. Setting ${q[0]} is now ${q[1]} and stays so, also when the contact opens. The Aux light is on.`}
   else if(a=='Freeze')this.say=`Contact ${i} is closed. The picture on all outputs stands still until it opens. The Aux light is on.`;
   else{const n=a.match(/\d+$/)[0];this.say=this.recall(n)?`Contact ${i} loaded preset ${n}.`:`Contact ${i} asks for preset ${n}, but that one is empty here.`}return}
  this.say=`${{sdi1:'The picture on SDI 1',cv:'The picture on Composite',ref:'The reference'}[k]} is ${on?'there':'gone'}.`+(this.on&&this.alarms().length?' The Alarm light is on. Press Status to see why.':'')}
 moving(){return !!(this.boot||this.mt||this.edit||this.ident||this.on&&(this.sv&&this.get('70.1')!='Disabled'||this.view=='status'&&this.pages()[this.sp].roll))}
 tick(dt){this.t+=dt;if(this.mt){this.mt-=dt;if(this.mt<=0){this.mt=0;if(this.msg==this.busy){this.msg=this.after;this.hit('done')}}}
  if(this.boot){this.boot+=dt;if(this.boot>7){this.boot=0;this.view='status';this.sp=0;this.hit('up');this.say='The unit is ready and shows the main status.'}}}
 open(id){if(!this.on){this.sig.ps1=this.sig.ps2=1;this.on=true}this.boot=0;this.sv=0;if(id[0]=='@'){this.drop();this.view='status';this.sp=this.pages().findIndex(q=>q.k==id.slice(1));const q=this.pages()[this.sp];this.say=`${q.n}. ${q.w}`;return}this.view='set';this.go(id)}
 // ---- the display: two lines of dots, letters as in AJA's photo of the front
 static w(s){let w=0;for(const c of s)w+=(F1_FONT[c]||F1_FONT['?']).length+1;return Math.max(0,w-1)}
 draw(g){const W=g.canvas.width,H=g.canvas.height,D=112,x0=W*.095,aw=W*.85,px=aw/D,Y=[H*.29,H*.575],py=H*.0322,S=this;g.fillStyle='#010207';g.fillRect(0,0,W,H);if(!S.on)return;
  const dim=S.sv&&S.get('70.1')=='Disabled'?.3:.5+.5*S.get('70.2')/8;g.save();g.beginPath();g.rect(x0,0,aw,H);g.clip();g.fillStyle=`rgba(120,214,255,${dim})`;g.shadowColor='#1173ff';g.shadowBlur=W/110;
  const put=(s,row,x,o={})=>{s=''+s;const n=Fs1Sim.w(s),c=o.c||1,m=(o.max||D)/(n*c),q=c*Math.min(1,m);let X=(o.right?D-n*q:x);[...s].forEach((ch,i)=>{const f=F1_FONT[ch]||F1_FONT['?'];if(!o.hide||!o.hide(i))f.forEach((b,j)=>{for(let r=0;r<8;r++)if(b>>r&1)g.fillRect(x0+(X+j*q)*px,Y[row]+r*py,q*px*.9,py*.88)});X+=(f.length+1)*q})},roll=s=>{const n=Fs1Sim.w(s)*2,X=D-(S.t*26)%(D+n);[...s].reduce((x,ch)=>{const f=F1_FONT[ch]||F1_FONT['?'];f.forEach((b,j)=>{for(let r=0;r<8;r++)if(b>>r&1)g.fillRect(x0+(x+j*2)*px,Y[0]+r*py*2.1,px*1.9,py*2)});return x+(f.length+1)*2},X)};
  if(S.boot){if(S.boot<1)put('[Rebooting]',0,0);else if(S.boot>2&&S.boot<5)put(Math.min(100,Math.round((S.boot-2)/2.8*100))+'%',0,0);else if(S.boot>=5)roll('AJA')}
  else if(S.sv&&S.get('70.1')!='Disabled')roll(S.get('70.1')=='AJA Logo'?'AJA':S.get('50.5'));
  else if(S.view=='status'){const q=S.pages()[S.sp];if(q.roll)roll(q.roll);else q.r.forEach((r,i)=>{const a=Fs1Sim.w(r[0]),b=Fs1Sim.w(r[1]),t=a+b+(b?6:0),k=Math.min(1,D/t);put(r[0],i,0,{c:k});if(r[1])put(r[1],i,0,{right:1,c:k})})}
  else{const p=S.now(),e=S.edit,b=S.t%.8<.4;put(`${p.id}  ${p.dn||p.n}`,0,0);
   if(e&&p.t=='ip'){let i=0;const all=e.f>=4,z=[];e.v.forEach((n,k)=>{for(const _ of ''+n)z[i++]=k;if(k<3)z[i++]=-1});put(e.v.join('.'),1,0,{c:1.6,hide:n=>b&&(all||z[n]==e.f)})}
   else if(e){const s=e.v.map((c,i)=>i==e.f&&c==' '?'_':c).join('').replace(/ +$/,'');put(s,1,0,{c:1.6,hide:n=>b&&n==e.f})}
   else put(S.msg||(p.t=='boot'?['','[UP to Confirm]','[Both=Reboot]'][S.step]:p.t=='recall'?S.step?'[UP=Recall]':S.pick:p.t=='save'?S.step?'[UP=Save]':S.pick:p.t?p.t=='ip'||p.t=='name'?S.text(p):'':S.text(p)),1,0,{c:1.6})}
  g.restore()}
}
const a_=S=>S.alarms().includes(S.pages()[S.sp].k);
