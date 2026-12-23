// Working front panel of the AJA FS3. Extends Fs1xSim: the same panel with seven buttons, one video processor and 4K output formats.
// Behaviour: FS3 manual p. 12 to 17 and 33 to 70. FS_BTNS and the menus are in menus.js.
class Fs3Sim extends Fs1xSim{
 constructor(){super();this.ink='#62b8f2';this.wide=25} // the letters in the photo on p. 12 are spaced for 25 places
 key(p){let k=[p.g,'',p.id,p.k||''].join('|');if(p.mem)k+='|'+this.get('VIDEO','1');if(p.fm)k+='|'+this.fam();if(p.tm)k+='|'+this.get('VIDEO','2')+'|'+this.fam();if(p.cv)k+='|'+this.conv();return k}
 // ---- signals. Practice signals: 1080i 59.94 on SDI 1 and on the reference. The unit cannot convert between frame rate families (p. 17)
 fam(){return this.get('SYSTEM','6')}
 oneCh(){return true}
 inp(){return this.get('VIDEO','1')}
 inFmt(c){return c=='VID1'&&this.inp()=='SDI1'&&this.sig.sdi1?'1080i59.94':''}
 outFmt(){const f=this.get('VIDEO','2'),ok=this.fam()==FAM[0];return f=='Follow INPUT'?ok?this.inFmt('VID1'):'':f=='Follow REF'?ok&&this.sig.ref?'1080i59.94':'':f}
 bad(c){return !!this.inFmt(c)&&this.fam()!=FAM[0]}
 conv(){const i=this.inFmt('VID1'),o=this.outFmt();if(!i||!o)return 'none';const a=this.sd(i),b=this.sd(o),n=a&&!b?'8':!a&&b?'24':a?'25':'';return n?n+this.get('VIDEO',n):'none'}
 gen(){const g=this.get('SYSTEM','5'),ok=this.fam()==FAM[0];if(g=='Reference')return !this.sig.ref?['Ref','No Input','No Ref']:['Ref','1080i59',ok?'OK':'incompat'];if(g=='Free run')return [g,'','OK'];const f=this.inFmt('VID1');return [g,f?this.sh(f):'No Input',!f?'No Ref':ok?'OK':'incompat']}
 alarms(){const C=i=>this.get('CONFIG',i)!='Suppress',a=[];if(this.bad('VID1')&&C('6')||this.gen()[2]!='OK'&&C('7'))a.push('Vid Format Alarm Status');if(!(this.sig.ps1&&this.sig.ps2)&&C('5'))a.push('Power/Temp Alarm Status');return a}
 lights(){const L={btn:{},led:{}};if(!this.on||this.boot&&this.boot<1.2)return L;L.on=true;const l=L.led,v=n=>this.get('VIDEO',n),d=n=>v(n)!==this.def(this.find('VIDEO',n)),any=(b,n)=>v(b+'.0')=='On'&&Array.from({length:n},(_,i)=>b+'.'+(i+1)).some(d);
  L.btn[this.g]=1;l.VIN=this.inFmt('VID1')?'b':0;l.UFC=['8','9','24','25'].some(d)||any('14',8)?'b':0;l.PROC=any('12',4)?'b':0;l.FMT=this.bad('VID1')?'b':0;for(const i of [1,2])l['PWR'+i]=this.sig['ps'+i]?'b':0;
  l.REF=this.sig.ref?'b':0;l['2SI']=v('3')=='Interleave'?'b':0;l.LAN=this.sig.lan?'b':0;l.EXT=this.sig.gpi1?'b':0;l.ID=0;l.ALARM=this.alarms().length?'r':0;l.REMOTE={'Local + Remote':'a','Local Only':'g','Remote Only':'r'}[this.get('REMOTE','1')];return L}
 // ---- status pages, p. 34 to 37 and table 2 on p. 17
 pages(){const S=this,ps=[],add=(n,p,rows,q)=>ps.push({n,p,rows,id:n,g:'STATUS',...q}),g=S.gen(),b=S.get('VIDEO','7'),i=S.inFmt('VID1'),o=S.sh(S.outFmt());
  add('Vid Format Status',[17,34,36],[['IN1',S.inp(),S.sh(i)],['BKGD',b,''],['GEN',g[0],g[1]],['OUT',o,'']]);
  add('Vid Format Alarm Status',[17,36],[['IN1',S.inp(),S.bad('VID1')?'incompat':i?'OK':''],['BKGD',b,'OK'],['GEN',g[0],g[2]],['OUT',o,'']]);
  add('Power/Temp Alarm Status',37,[['PS1 Alarm','',S.sig.ps1?'OK':'ERROR'],['PS2 Alarm','',S.sig.ps2?'OK':'ERROR'],['TmpAlarm','','']]);
  add('Caption Status',37,[['Vid CC','','']]);
  const ip=S.get('CONFIG','2.1')=='DHCP'?['','']:[S.get('CONFIG','2.2'),S.get('CONFIG','2.3')];add('System Status',37,[[S.get('CONFIG','1'),'',''],['IP addr',ip[0],''],['IP Mask',ip[1],''],['Version','','']],{col:8});return ps}
 press(b){if(this.on&&!this.boot&&b=='STATUS'&&this.g!='STATUS')this.back=this.g;super.press(b)}
 tell(){if(this.g!='STATUS')return super.tell();this.say=`Status page: ${this.now().n}. Turn SELECT for the next page. Push ADJUST to go back to the last menu.`}
 // ---- ADJUST: back from the status pages, and two menus that set something back
 adjust(d){super.adjust(d);const p=this.now();if(p?.id=='15'&&p.g=='AUDIO'&&this.pick==1){this.msg='Press Adj sets default';this.say='Push ADJUST to set all levels of the mixer back. The unit then asks if you are sure.'}}
 pushAdj(){const p=this.now();if(this.g=='STATUS'){if(this.back){this.g=this.back;this.back=null;this.land();this.tell();this.hit('return')}return}if(p?.t!='take')return super.pushAdj();
  if(this.locked(p)){this.say='Remote Control is set to Remote Only, so the front panel cannot change this.';return}
  const i=this.pick||0,o=this.opts(p)[i],del=re=>{for(const k in this.vals)if(re.test(k))delete this.vals[k];this.hit('reset')};if(!i){this.say=p.id=='15'?'Turn ADJUST to MIX DOWN first.':'Turn ADJUST to an output first.';return}
  if(p.id=='15'){if(!this.ask){this.ask=1;this.msg='Are you sure?';this.say='Push ADJUST again to do it.';return}this.ask=0;this.msg='';del(/^AUDIO\|\|13\.(9|1\d)\|/);this.say='All levels of the mixer are back to the factory values.';return}
  del(o=='All'?/^AUDIO\|\|(17|18|19|20)\.(1\d?|[2-9])\|/:new RegExp(`^AUDIO\\|\\|${16+i}\\.(1\\d?|[2-9])\\|`));this.say=o=='All'?'All four channel maps are back to the factory routing.':`The channel map of output group SDI${i} is back to the factory routing.`}
 keep(x){const o={};for(const k in this.vals)if(/^(SYSTEM|VIDEO|AUDIO)\||^REMOTE\|\|[23]\./.test(k)==!!x)o[k]=this.vals[k];return o}
 // ---- contact input 1, p. 38 and 39
 gpi(on){if(!this.on||this.boot)return;const a=this.get('REMOTE','2.1'),K=id=>this.key(this.find('VIDEO',id));
  if(!on){this.say='The contact is open again.';if(this.gp){const [k,v]=this.gp;if(v===undefined)delete this.vals[k];else this.vals[k]=v;this.gp=null;this.say='The contact is open again, so the input or the freeze goes back.'}return}
  if(a=='No Action'){this.say='Contact input 1 is closed and light EXT is on. Nothing else happens, because 2.1 GPI IN 1 Response is No Action.';return}
  const m=/^PRESET (\d+)/.exec(a);if(m){const s=this.pre[this.mode+'/1.'+m[1]];if(!s?.v){this.say=`Contact input 1 asks for preset ${m[1]}, but that preset is empty.`;return}this.vals={...this.keep(0),...JSON.parse(s.v)};this.hit('gpipre');this.say=`Contact input 1 loaded preset ${m[1]}.`;return}
  const T={Freeze:['22','On',1],'SDI1 In':['1','SDI1',1],'SDI2 In':['1','SDI2',1],'SDI 1-2 DLink':['1','SDI DualLink',1],'Fiber1 In':['1','Fiber1',1],'Fiber2 In':['1','Fiber2',1],'Fbr 1-2 DLink':['1','Fiber DualLink',1],'ARC Off':['25','Off'],'ARC LTBX':['25','Letterbox'],'ARC H CP':['25','H Crop'],'ARC PLBX':['25','Pillarbox'],'ARC V CP':['25','V Crop'],'ARC 14x9':['25','14:9'],'UC 4x3 PB':['8','4x3 Pillar'],'UC 14x9 PB':['8','14x9 Pillar'],'UC FLSCR':['8','Full Screen'],'UC LB FUL':['8','LB to Full'],'UC WDZM':['8','Wide Zoom']}[a],k=K(T[0]);if(T[2])this.gp=[k,this.vals[k]];this.vals[k]=T[1];this.hit('gpi');this.say=`Contact input 1 is closed: ${a}.`+(T[2]?' It stays like this until the contact opens.':'')}
 // after a restart each group shows its last menu again (p. 13)
 tick(dt){const p=this.pos,b=this.boot;super.tick(dt);if(b&&!this.boot){this.pos=p;this.land();this.say='The unit is ready. Every group shows its last menu again.'}}
}
