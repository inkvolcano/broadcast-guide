// Working front panel of the AJA FS frame synchronisers: four-line display, SELECT and ADJUST knobs, menu buttons and lights.
// Behaviour: FS4 manual p. 15 to 22, 42, 46 to 96. The menus themselves are in menus.js of each device.
class FsSim{
 constructor(){Object.assign(this,{on:true,mode:4,boot:0,c:'VID1',g:'FORMAT',back:null,lastG:{},pos:{},vals:{},undo:null,edit:null,ask:0,msg:'',coarse:0,t:0,ev:{},pre:{},sig:{ps1:true,ps2:true,ref:true,sdi1:true,aes:false},say:'The unit runs in Four Channel Mode, as from the factory. Press a button, turn SELECT to a menu and ADJUST to change it.'});this.land()}
 get ch(){return /^VID\d/.test(this.c)?this.c:'VID1'}
 hit(e){this.ev[e]=1}
 // ---- values. Some are kept per channel, mode, input, frame rate or output format
 key(p,c){const v=FS_VID.includes(p.g);c=v?c||this.ch:'';let k=[p.g,p.a||c,p.id,p.k||''].join('|');if(v||p.pm)k+='|m'+this.mode;if(p.mem)k+='|'+this.get('INPUT','1',c);if(p.fm)k+='|'+this.get('VIDEO','1');if(p.tm)k+='|'+this.get('FORMAT','1',c)+'|'+this.get('VIDEO','1');return k}
 def(p,c){return typeof p.d=='function'?p.d(this,c||this.ch):p.d??null}
 val(p,c){const k=this.key(p,c);return k in this.vals?this.vals[k]:this.def(p,c)}
 find(g,id,x){return FS_PARAMS.find(p=>p.g==g&&p.id==id&&(!p.m||p.m==this.mode)&&(!p.a||p.a==(x||this.c)))}
 get(g,id,x){const p=this.find(g,id,x);return p?this.val(p,/^VID/.test(x||'')?x:undefined):null}
 opts(p){return typeof p.o=='function'?p.o(this,this.ch):p.o}
 range(p){return typeof p.r=='function'?p.r(this):p.r}
 name(p){return p.dn||(typeof p.n=='function'?p.n(this.ch):p.n)}
 list(){if(this.g=='STATUS')return this.pages();return FS_PARAMS.filter(p=>p.g==this.g&&(!p.a||p.a==this.c)&&(!p.m||p.m==this.mode)&&(!p.enh||this.enh())&&(!p.on||p.on(this,this.ch)))}
 at(){return `${this.g}|${FS_AUD.includes(this.g)||FS_VID.includes(this.g)?this.c:''}|${this.mode}`}
 now(){const l=this.list();let i=this.pos[this.at()]||0;if(typeof i=='string'){i=l.findIndex(p=>p.id+(p.k||'')==i);if(i<0)i=0}return l[Math.min(i,l.length-1)]}
 land(){const p=this.now();this.edit=null;this.ask=0;this.msg='';this.undo=p&&this.g!='STATUS'?{k:this.key(p),v:this.vals[this.key(p)]}:null;if(p&&(p.t=='take'||p.t=='preset'))this.pick=0}
 // ---- signals. The practice input is 1080i 59.94, as in the manual's first power-up (p. 42)
 inFmt(c){const s=this.get('INPUT','1',c);return s=='SDI1'&&this.sig.sdi1?'1920x1080i 59.94':''}
 fam(){return this.get('VIDEO','1')}
 bad(c){return !!this.inFmt(c)&&this.fam()!='59/29/23'}
 outFmt(c){const f=this.get('FORMAT','1',c);if(f=='Follow Input'||f=='Follow Ref')return this.fam()=='59/29/23'?'1920x1080i 59.94':'';return f}
 enh(){return this.mode==1&&/^(3840|4096)/.test(this.outFmt('VID1')||'')&&/^(3840|4096)/.test(this.inFmt('VID1'))}
 sh(f){return {'1920x1080i 59.94':'1080i59','1920x1080i 50':'1080i50','3840x2160p 59.94':'UHDp59'}[f]||f||''}
 gen(){const g=this.get('VIDEO','2');if(g=='Reference')return !this.sig.ref?['Ref','No Input','No Ref']:this.fam()!='59/29/23'?['Ref','1080i59','incompat']:['Ref','1080i59','OK'];if(/^SDI/.test(g))return g=='SDI1'&&this.sig.sdi1?['SDI 1','1080i59',this.fam()!='59/29/23'?'incompat':'OK']:[g.replace('SDI','SDI '),'No Input','No Ref'];return ['Free run','','']}
 lights(){const L={btn:{},led:{}};if(!this.on)return L;if(this.boot&&this.boot<1.2)return L;L.on=true;const l=L.led,V=this.mode==4?['VID1','VID2','VID3','VID4']:['VID1'];
  L.btn[this.c]=1;L.btn[FS_SYS.includes(this.g)?'S'+this.g:this.g]=1;
  for(const c of V){const sup=this.mode==4?this.get('CONFIG','6.'+c[3]):this.get('CONFIG','6');l[c]=this.bad(c)?(sup=='Suppress'?0:'r'):this.inFmt(c)?'b':0}
  l.EMBED=this.sig.sdi1?'b':0;l.AES=this.sig.aes?'b':0;for(const i of [1,2])l['PS'+i]=this.sig['ps'+i]?'b':this.get('CONFIG','5.'+i)=='Suppress'?0:'r';
  l['2SI']=this.mode==1&&this.get('FORMAT','5','VID1')=='2SI'?'b':0;const g=this.gen();l.REF=g[2]=='OK'?'b':g[2]?(this.get('CONFIG','7')=='Suppress'?0:'r'):0;l.ID=0;l.REMOTE={'Local + Remote':'p','Local Only':'b','Remote Only':'r'}[this.get('REMOTE','1')];return L}
 // ---- status pages, p. 48 to 50. Each row is a list of cells
 pages(){const S=this,ps=[],add=(n,p,k,rows)=>ps.push({n,p,k,rows,id:n,g:'STATUS'}),inp=c=>(S.get('INPUT','1',c)||'').replace(/^SDI(\d)$/,'SDI $1'),F=c=>S.bad(c)||S.inFmt(c)?S.sh(S.inFmt(c)):'No Input',O=c=>S.sh(S.outFmt(c)),bk=c=>S.get('KEYER','1',c),g=S.gen();
  const au=c=>{const m=S.get('AUDIO','8');return m!='Off'?m:S.get('MAP',c[3]+'.0','EMBED')},ip=S.get('CONFIG','3.1')=='DHCP'?['192.168.0.2','255.255.255.0']:[S.get('CONFIG','3.2'),S.get('CONFIG','3.3')];
  add('System Status',48,1,[[S.get('CONFIG','1')],['IP addr',ip[0]],['IP Mask',ip[1]],['Version','']]);
  if(S.mode==4){for(const [a,b] of [[1,2],[3,4]])add(`Vid ${a}/${b} I/O`,48,3,[a,b].flatMap(i=>[['IN'+i,inp('VID'+i),F('VID'+i)],['OUT'+i,O('VID'+i),au('VID'+i)]]));
   for(const i of [1,2,3,4]){const c='VID'+i;add(`Vid ${i} Format`,[42,48],3,[['IN'+i,inp(c),F(c)],['BKGD',bk(c),bk(c)=='Black'?O(c):''],['GEN',g[0],g[1]],['OUT'+i,O(c),'']])}
   for(const i of [1,2,3,4]){const c='VID'+i;add(`Vid ${i} Alarm`,[22,42,49],3,[['IN'+i,inp(c),S.bad(c)?'Incompat':'OK'],['BKGD',bk(c),'OK'],['GEN',g[0],g[2]],['Rate',S.fam(),'']])}}
  else{add('Vid I/O',48,3,[['IN',inp('VID1'),F('VID1')],['GEN',g[0],g[1]],['OUT',O('VID1'),au('VID1')],['Vid CC','','']]);add('Vid Alarm',49,3,[['IN',inp('VID1'),S.bad('VID1')?'Incompat':'OK'],['GEN',g[0],g[2]],['Rate',S.fam(),'']])}
  add('Channel Name',49,2,(S.mode==4?[1,2,3,4]:[1]).map(i=>['Vid '+i,'.']));
  add('SDI Input',49,4,[1,2,3,4].map(i=>['SDI'+i,i==1&&S.sig.sdi1?'1080i59':'No Input','SDI'+(i+4),'No SFP']));
  add('Monitor Output',49,2,[['Monit',S.mode==4?S.get('VIDEO','3.3').replace('VID','Vid').replace('put',''):'Vid1 Out'],['SDI Fmt',''],['HDMI Fmt',''],['Crop',S.get('VIDEO','3.1')=='Off'?'Off':'On']]);
  add('AES Input',50,4,[1,2,3,4].map(i=>['AES'+i,S.sig.aes?'Present':'No Input','AES'+(i+4),S.sig.aes?'Present':'No Input']));
  const mo=S.get('AUDIO','1');add('MADI In/Out',50,3,[['BNC In','','No Input'],['BNC Out',mo,''],['Fib In','','No Input'],['Fib Out',mo,'']]);
  add('Power/Temp Alarm',[42,50],2,[['PS1 Alarm',S.sig.ps1?'OK':'PS1 OFF'],['PS2 Alarm',S.sig.ps2?'OK':'PS2 OFF'],['TmpAlarm','']]);
  if(S.mode==4)add('Caption Status',50,2,[1,2,3,4].map(i=>[`Vid${i} CC`,'']));return typeof fsPages=='function'?fsPages(this,ps):ps}
 // ---- buttons
 press(b){if(!this.on||this.boot)return;if(this.edit&&b!='sel'&&b!='adj')this.edit=null;
  if(b=='sel')return this.pushSel();if(b=='adj')return this.pushAdj();
  if(FS_SYS.includes(b[0]=='S'?b.slice(1):'')){b=b.slice(1);if(b=='STATUS'&&this.g!='STATUS')this.back=[this.c,this.g];if(!FS_SYS.includes(this.g))this.lastG[this.c]=this.g;this.c='';this.g=b;this.coarse=0;this.hit('g'+b);this.land();return this.tell()}
  if(/^VID|^EMBED$|^AES$/.test(b)){if(!FS_SYS.includes(this.g)&&this.c)this.lastG[this.c]=this.g;if(this.mode==1&&b[0]=='V')b='VID1';this.c=b;this.g=this.lastG[b]||(b[0]=='V'?'INPUT':'LEVEL');this.coarse=0;this.hit(b);this.land();return this.tell()}
  const v=FS_VID.includes(b);if(v?!/^VID/.test(this.c):!/^(EMBED|AES)$/.test(this.c)){this.say=v?'The VIDEO buttons work after you choose a channel with VID 1 to 4.':'The AUDIO buttons work after you press EMBED or AES.';return}
  this.g=b;this.lastG[this.c]=b;this.coarse=0;this.hit(b);this.land();this.tell()}
 tell(){const p=this.now();if(!p){this.say='The manual gives no names or numbers for these menus, only that they work like the ones under EMBED.';return}this.say=this.g=='STATUS'?`Status page: ${p.n}. Turn SELECT for the next page. ADJUST takes you back to the menu you came from.`:`${p.id} ${typeof p.n=='function'?p.n(this.ch):p.n}. ${p.w}${p.x?' '+p.x:''}${p.ns?' '+FsSim.NS:''}${p.t=='preset'||p.t=='factory'?' '+FsSim.CF:''}`}
 locked(p){return this.get('REMOTE','1')=='Remote Only'&&!(p.g=='REMOTE'&&p.id=='1')}
 // ---- SELECT
 select(d){if(!this.on||this.boot)return;if(this.edit){const n=this.edit.t=='ip'?4:this.edit.len;this.edit.f=Math.max(0,Math.min(n-1,this.edit.f+d));return}
  const l=this.list();if(!l.length)return;const i=Math.max(0,Math.min(l.length-1,l.indexOf(l.find(q=>q.id==this.now().id&&q.k==this.now().k))+d));this.pos[this.at()]=this.g=='STATUS'?i:l[i].id+(l[i].k||'');this.hit('select');this.land();this.tell()}
 pushSel(){const p=this.now();if(!p||this.g=='STATUS')return;if(this.edit){this.edit=null;this.hit('undo');this.say='Your changes are dropped.';return}
  if(this.undo&&this.undo.k==this.key(p)&&this.undo.v!==this.vals[this.undo.k]){if(this.undo.v===undefined)delete this.vals[this.undo.k];else this.vals[this.undo.k]=this.undo.v;this.hit('undo');this.say='The previous setting is back.'}else this.say='SELECT, when pushed, brings back the setting from before your last change. Nothing was changed here.'}
 dhcp(p){const n=this.ipn||3;return p.g=='CONFIG'&&p.id[0]==n&&/^.\.[234]$/.test(p.id)&&this.get('CONFIG',n+'.1')=='DHCP'}
 // ---- ADJUST
 adjust(d){if(!this.on||this.boot)return;if(this.g=='STATUS'){this.say='ADJUST changes nothing on the status pages. Push it to go back to the last menu.';return}const p=this.now();if(!p)return;if(this.locked(p)){this.say='Remote Control is set to Remote Only, so the front panel cannot change this.';return}
  const e=this.edit,big=this.coarse==2?100:this.coarse==1?10:1;
  if(e){if(e.t=='ip')e.v[e.f]=Math.max(0,Math.min(255,e.v[e.f]+d*big));else{const A=FsSim.CH,i=A.indexOf(e.v[e.f]||' ');e.v[e.f]=A[(i+d+A.length)%A.length]}return}
  this.msg='';this.ask=0;
  if(p.t=='ip'||p.t=='name'){this.say='Push ADJUST first. The part you can change then blinks.';return}
  if(p.t=='take'||p.t=='preset'){const o=this.opts(p);this.pick=this.loop?((this.pick||0)+Math.sign(d)+o.length)%o.length:Math.max(0,Math.min(o.length-1,(this.pick||0)+d));this.hit('pick');return}
  if(p.t)return;const k=this.key(p),v=this.val(p);
  if(p.r){const [a,b,s]=this.range(p);let n=(v??0)+d*s*(((b-a)/s>10)?((b-a)/s>2000||big<100?big:10):1);if(p.wrap)n=n>b?a:n<a?b:n;n=Math.max(a,Math.min(b,n));this.vals[k]=+n.toFixed(4)}
  else{const o=this.opts(p);if(o.length<=10&&big>1)d=Math.sign(d);else d*=Math.min(big,10);const i=o.indexOf(v);this.vals[k]=o[i<0?(d>0?0:o.length-1):this.loop?((i+d)%o.length+o.length)%o.length:Math.max(0,Math.min(o.length-1,i+d))]}
  this.hit('adjust');const t=this.text(p);if(t.length>(this.cols||26))this.say='Chosen: '+t+'. The display shows only the first part here.';if(this.key(p)!=k)this.undo=null}
 pushAdj(){const p=this.now();if(this.g=='STATUS'){if(this.back){[this.c,this.g]=this.back;this.land();this.tell();this.hit('return')}return}if(!p||!p.t)return this.say=p?'This setting works at once. Push ADJUST only for actions, names and addresses.':this.say;
  if(this.locked(p)){this.say='Remote Control is set to Remote Only, so the front panel cannot change this.';return}
  if(p.t=='ip'){if(this.edit){this.vals[this.key(p)]=this.edit.v.join('.');this.edit=null;this.hit('save');this.say='Saved.';return}if(this.dhcp(p)){this.say=`IP Config is DHCP, so the network gives the address. Set ${this.ipn||3}.1 to Static Addr first.`;return}this.edit={t:'ip',f:0,v:this.val(p).split('.').map(Number)};this.say='The first number blinks. ADJUST changes it, SELECT goes to the next one, and pushing ADJUST saves. Push SELECT to drop your changes.';return}
  const name=(cur,len)=>{this.edit={t:'name',f:0,len,v:[...cur.padEnd(len)]};this.say='The first character blinks. ADJUST changes it, SELECT goes to the next one, and pushing ADJUST saves.'};
  if(p.t=='name'){if(this.edit){this.vals[this.key(p)]=this.edit.v.join('').trimEnd();this.edit=null;this.hit('save');this.say='Saved.';return}return name(this.val(p),p.len)}
  if(p.t=='take'){const o=this.opts(p)[this.pick||0];if(p.id=='9'){if(!this.pick){this.say='Turn ADJUST to an output first.';return}this.resetMap(o);this.hit('reset');this.say=o=='All'?'All outputs have their factory routing again.':o+' has its factory routing again.';return}
   if(!this.ask){this.ask=1;this.msg=p.ask;this.say=p.id=='2'?'Push ADJUST again to change the mode. The unit then restarts.':'Push ADJUST again to do it.';return}this.ask=0;this.msg='';
   if(p.rs){for(const k in this.vals)if(p.rs.test(k)&&k.startsWith(`${p.g}|${this.ch}|`))delete this.vals[k];this.hit('reset');this.say='These adjustments are back to their default values for this channel. This cannot be undone.';return}
   if(p.id=='2'){this.next=o=='4K/UHD'?1:4;this.reboot()}else{const b=this.pick?4:3;for(const k in this.vals)if(new RegExp(`^AUDIO\\|\\|${b}\\.(9|1\\d)\\|`).test(k))delete this.vals[k];this.hit('reset');this.say=o+': all levels are back to the factory values.'}return}
  if(p.t=='preset'){const n=this.mode+'/'+p.id,s=this.pre[n]??={};if(this.edit){s.n=this.edit.v.join('').trimEnd();this.edit=null;this.hit('named');this.say='Name saved.';return}const o=this.opts(p)[this.pick||0];
   if(o=='Edit Name')return name(s.n||'',20);if(o=='Store'){s.v=JSON.stringify(this.keep(1));this.msg='Complete';this.hit('store');this.say=`All settings are stored in preset ${p.id.slice(2)}.`;return}
   if(!s.v){this.msg='Empty';this.say='This preset is empty, so nothing changes. Store something in it first.';return}this.vals={...this.keep(0),...JSON.parse(s.v)};this.msg='Complete';this.hit('recall');this.say='The stored settings are back.';return}
  if(p.t=='factory')return this.say='Hold ADJUST for 4 seconds to load the factory values.';
  this.say=p.boot?'To restart, press and hold both knobs at the same time.':'You can only read this.'}
 // values that go into a preset (1) or stay outside it (0): this mode only, and not the network or the stored name
 keep(x){const o={};for(const k in this.vals){const other=/\|m\d/.exec(k)?.[0]&&!k.includes('|m'+this.mode),net=k.startsWith('CONFIG|');if(x?!(other||net):(other||net))o[k]=this.vals[k]}return o}
 resetMap(o){for(const k in this.vals)if(k.startsWith('MAP|')&&k.includes('|m'+this.mode)&&(o=='All'||k.startsWith('MAP|EMBED|'+(/^SDI(\d)/.exec(o)?.[1]||'x')+'.')))delete this.vals[k]}
 hold(b){if(!this.on||this.boot)return;const p=this.now();
  if(b=='both'){this.hit('reboot');return this.reboot()}
  if(b=='group'){const l=!p||this.g=='STATUS'?0:p.r?(this.range(p)[1]-this.range(p)[0])/this.range(p)[2]:p.o?this.opts(p).length:p.t=='ip'?256:0;if(l<=10){this.say='Faster turning works only for settings with more than 10 choices.';return}this.coarse=(this.coarse+1)%(l>2000?3:2);this.hit('coarse');this.say=['Normal speed.','About 10 times faster. On the unit you hold '+(this.grp||'the lit SYSTEM or CHANNEL SELECT button')+' while you turn ADJUST; it turns '+(this.grp?'blue.':'dark blue.'),'About 100 times faster. On the unit you let go and press that button again; it turns light blue.'][this.coarse];return}
  if(b=='adj'&&p&&this.g!='STATUS'){if(this.locked(p)){this.say='Remote Control is set to Remote Only, so the front panel cannot change this.';return}
   if(p.t=='factory'){this.vals=this.keep(0);this.msg='Factory values';this.hit('factory');this.say='Factory values are loaded. Network settings and stored presets are still there. '+FsSim.CF;return}
   if(p.t&&p.t!='ip'&&p.t!='name')return this.press('adj');if(p.t=='ip'&&this.dhcp(p))return this.pushAdj();this.edit=null;delete this.vals[this.key(p)];this.hit('default');this.say=this.def(p)==null?'The manual gives no default for this setting, so it is empty here.':'The factory setting is back.';return}
  this.press(b)}
 // ---- power, signals, restart
 cable(k){this.sig[k]=!this.sig[k];this.hit((this.sig[k]?'in':'out')+k);const s={ps1:'Power cord 1',ps2:'Power cord 2',ref:'The reference signal',sdi1:'The signal on SDI 1',aes:'The AES sound'}[k];
  if(k[0]=='p'){const was=this.on;this.on=this.sig.ps1||this.sig.ps2;if(was&&!this.on){this.edit=null;this.boot=0;this.say='Both power cords are out, so the unit is off.';return}if(!was&&this.on){this.next=this.mode;this.reboot(1);return}this.say=this.sig[k]?`${s} is back.`:`${s} is out. The unit keeps running on the other supply.`+(this.lights().led['PS'+k[2]]=='r'?` Light PS${k[2]} is red.`:` Light PS${k[2]} stays off, because its alarm is suppressed.`);return}
  this.say=`${s} is ${this.sig[k]?'there':'gone'}.`}
 reboot(p){this.boot=.01;this.edit=null;this.say=(p?'Starting. ':'Restarting. ')+'This takes a few seconds here, and up to 90 seconds on the unit.'}
 tick(dt){this.t+=dt;if(this.boot){this.boot+=dt;if(this.boot>4.5){this.boot=0;this.mode=this.next||this.mode;this.next=0;if(this.mode==1&&/^VID/.test(this.c))this.c='VID1';this.hit('up');this.hit('mode'+this.mode);this.land();this.say=this.mode==4?'The unit runs in Four Channel Mode.':'The unit runs in Single Channel Mode: one channel, up to 4K. All four VID buttons now choose VID 1.'}}}
 moving(){return !!this.boot||!!this.edit}
 open(go){let [g,id,a]=go.split('/');if(!this.on||this.boot)return;const q=FS_PARAMS.find(p=>p.g==g&&p.id+(p.k||'')==id&&(!a||p.a==a));if(g!='STATUS'&&!q)return;if(q?.m&&q.m!=this.mode){this.mode=q.m}
  if(FS_SYS.includes(g)){if(g=='STATUS'&&this.g!='STATUS')this.back=[this.c,this.g];this.c='';this.g=g}else{const v=FS_VID.includes(g);if(v?!/^VID/.test(this.c):this.c!=(a||q.a))this.c=v?'VID1':a||q.a;this.g=g;this.lastG[this.c]=g}
  if(q){this.show(q);this.pos[this.at()]=id}else this.pos[this.at()]=Math.max(0,this.pages().findIndex(p=>p.n==id));this.land();this.tell()}
 // switches on the parent setting of a hidden menu
 show(q){if(q.s){if(!q.on(this,this.ch))for(const [i,v] of q.s){const p=this.find(q.g,i);this.vals[this.key(p)]=v}return}if(!q.on||q.on(this,this.ch))return;const set=(g,i,v,x)=>{const p=this.find(g,i,x||this.c);if(p)this.vals[this.key(p)]=v},b=q.id.split('.')[0];
  if(q.g=='AUDIO'){set('AUDIO',b+'.0','7.1 Channel');if(/map$/.test(q.fam))set('AUDIO',b+'.1','Map')}else if(q.g=='CONFIG')set('CONFIG','4.0','Enable Both');else if(q.g=='MAP')set('MAP',b+'.0','Map');else if(q.g=='LEVEL')set('LEVEL',b+'.0','Adjust');else if(q.g=='DELAY')set('DELAY',b+'.0',q.k?'Global':'Channel Pair');else if(q.g=='ANC')set('ANC','4','On');else if(q.g=='FORMAT')set('FORMAT','3.0','Sngl Link LvlB');else if(b=='16')set('COLOR','16.0','YUV');else set(q.g,b+'.0',b=='2'&&q.g=='SCALE'?'Setup':'On')}
 text(p){const v=this.val(p);if(p.t=='take'||p.t=='preset')return this.opts(p)[this.pick||0];if(p.t=='factory')return 'Factory Recall';if(p.t=='view'||v==null)return '';if(p.smp)return `${(v/48).toFixed(2)} ms`;if(p.r)return (v>0&&this.range(p)[0]<0?'+':'')+v.toFixed(p.f||0)+(p.u?(p.u=='%'?'%':' '+(p.u=='deg'?'degrees':p.u)):'');return ''+v}
 // ---- the display: 26 characters wide, line 2 in double width when it fits (AJA's product photo and p. 17)
 draw(g){const W=g.canvas.width,H=g.canvas.height,cw=W/27,lh=H/4;g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle='#9fe6ff';g.textBaseline='middle';
  const put=(t,c,r,w=1,skip=-1)=>{[...(''+t)].forEach((ch,i)=>{if(ch==' '||i==skip)return;g.save();g.translate((c+.5+(i+.5)*w)*cw,(r+.52)*lh);g.scale(w,1);g.font=`600 ${lh*.86}px "Share Tech Mono","DejaVu Sans Mono",Menlo,Consolas,monospace`;g.textAlign='center';g.fillText(ch,0,0,cw*.98);g.restore()})},mid=(t,r)=>put(t,Math.max(0,(26-(''+t).length)/2),r),blink=this.t%1<.5;
  if(this.on){if(this.boot){if(this.boot<1.2)put('[Rebooting]',0,0);else if(this.boot>2)put(Math.min(100,Math.round((this.boot-2)/2.4*100))+'%',0,0)}
   else{const p=this.now();if(p&&this.g=='STATUS'){const X={1:[0,9],2:[0,14],3:[0,6,16],4:[0,5,14,19],5:[0,10]}[p.k];p.rows.forEach((r,i)=>r.length==1?mid(r[0],i):r.forEach((c,j)=>c&&put((''+c).slice(0,(X[j+1]||26)-X[j]),X[j],i)))}
    else if(p){const n=this.name(p),e=this.edit;put(p.id,0,0);put(n.slice(0,25-p.id.length),n.length<=24-2&&p.id.length<3?2+(24-n.length)/2:Math.min(p.id.length+1.0,26-Math.min(n.length,25-p.id.length)),0);
     if(e){if(e.t=='ip'){let c=0;e.v.forEach((o,i)=>{const s=o+(i<3?'.':'');if(i!=e.f||blink)put(o,c,1,1.6);if(i<3)put('.',c+(''+o).length*1.6,1,1.6);c+=s.length*1.6})}else e.v.forEach((c,i)=>{if(i==e.f)blink?put(c==' '?'_':c,i,1):0;else put(c,i,1)})}
     else{const t=this.text(p);put(t.slice(0,26),0,1,t.length<=13?2:t.length<=16?1.6:1)}
     if(p.t=='preset'&&!e)put((this.pre[this.mode+'/'+p.id]?.n||'').slice(0,26),0,2);if(this.msg)put(this.msg,0,3)}}}
  g.restore()}
}
FsSim.CH=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-. '];
// said on the panel where the manual is silent
FsSim.NS='The manual gives no step size; here one click is the smallest digit it prints.';FsSim.CF='The manual does not say which Config settings a preset leaves alone, so nothing in Config changes here.';
