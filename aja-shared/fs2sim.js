// Working front panel of the AJA FS2: one button for each menu group, a display of four lines of 23 characters, two knobs and lights.
// Extends FsSim. Behaviour: FS2 manual p. 13 to 19 and 36 to 82. FS_BTNS and the menus are in menus.js of the device.
class Fs2Sim extends FsSim{
 constructor(){super();Object.assign(this,{g:'VIDEO',c:'VID1',cols:23,loop:1,ipn:2,grp:'the lit menu button',sig:{ps1:true,ps2:true,ref:true,sdi1:true,lan:true,gpi1:false},gp:null,say:'Press a button to choose a group of menus. Turn SELECT to a menu and ADJUST to change it.'});this.land()}
 // ---- values. Some are kept per input, frame rate, output format or conversion
 key(p,c){const v=FS_VID.includes(p.g);c=v?c||this.ch:'';let k=[p.g,c,p.id,p.k||''].join('|');if(p.mem)k+='|'+this.get('VIDEO','1',c);if(p.afv&&this.get('AUDIO','3',c)=='On')k+='|'+this.get('VIDEO','1',c);if(p.fm)k+='|'+this.fam();if(p.tm)k+='|'+this.get('VIDEO','2',c)+'|'+this.fam();if(p.cv)k+='|'+this.conv(c);return k}
 list(){if(this.g=='STATUS')return this.pages();const all=this.get('CONFIG','8')=='Show All';return FS_PARAMS.filter(p=>p.g==this.g&&(all||!p.on||p.on(this,this.ch)))}
 // ---- signals. Practice signals: 1080i 59.94 on SDI 1 and on the reference
 fam(){return this.get('SYSTEM','9')}
 inFmt(c){return this.get('VIDEO','1',c)=='SDI1'&&this.sig.sdi1?'1080i59.94':''}
 outFmt(c){const f=this.get('VIDEO','2',c),ok=this.fam()=='59.94/23.98';return f=='Follow INPUT'?ok?this.inFmt(c):'':f=='Follow REF'?ok&&this.sig.ref?'1080i59.94':'':f}
 bad(c){return !!this.inFmt(c)&&(this.fam()!='59.94/23.98'||/^1080(p|PsF)23\.98$/.test(this.outFmt(c)))}
 sh(f){return (f||'').replace(/\.\d+$/,'')}
 sd(f){return /^(525|625)/.test(f)}
 conv(c){const i=this.inFmt(c),o=this.outFmt(c);if(!i||!o)return 'none';return this.sd(i)&&!this.sd(o)?'6'+this.get('VIDEO','6',c):!this.sd(i)&&this.sd(o)?'7'+this.get('VIDEO','7',c):this.sd(i)&&this.sd(o)?'8'+this.get('VIDEO','8',c):'none'}
 gen(){const g=this.get('SYSTEM','8');if(g=='Reference')return !this.sig.ref?[g,'No Input','No Input']:[g,'1080i59',this.fam()!='59.94/23.98'?'Incompat':'OK'];const m=/^Vid(\d)/.exec(g);if(m){const f=this.inFmt('VID'+m[1]);return [g,f?this.sh(f):'No Input',!f?'No Input':this.fam()!='59.94/23.98'?'Incompat':'OK']}return [g,'','OK']}
 alarms(){const C=i=>this.get('CONFIG',i)!='Suppress',a=[];for(const i of [1,2])if(this.bad('VID'+i)&&C('6.'+i))a.push(`Vid${i} Format Alarm Status`);if(this.gen()[2]!='OK'&&C('7'))a.push('Vid1 Format Alarm Status');if(!(this.sig.ps1&&this.sig.ps2)&&C('5'))a.push('Power/Temp Alarm');return a}
 lights(){const L={btn:{},led:{}};if(!this.on)return L;if(this.boot&&this.boot<1.2)return L;L.on=true;const l=L.led,b=FS_BTNS.find(b=>b.g==this.g&&(!b.c||b.c==this.c));if(b)L.btn[b.k]=1;
  for(const i of [1,2]){const c='VID'+i,v=n=>this.get('VIDEO',n,c),d=(n)=>v(n)!==this.def(this.find('VIDEO',n),c);l['VIN'+i]=this.inFmt(c)?'b':0;l['UFC'+i]=['6','7','8','9'].some(d)||v('13.0')=='On'&&[1,2,3,4,5,6,7,8].some(n=>d('13.'+n))?'b':0;l['PROC'+i]=v('11.0')=='On'&&[1,2,3,4].some(n=>d('11.'+n))?'b':0;l['FMT'+i]=this.bad(c)?'b':0;l['PWR'+i]=this.sig['ps'+i]?'b':0}
  l.REF=this.sig.ref?'b':0;l.KEYER=0;l.LAN=this.sig.lan?'b':0;l.EXT=this.sig.gpi1?'b':0;l.ID=0;l.ALARM=this.alarms().length?'r':0;l.REMOTE={'Local + Remote':'a','Local Only':'g','Remote Only':'r'}[this.get('REMOTE','1')];return L}
 // ---- status pages, p. 40 to 42
 pages(){const S=this,ps=[],add=(n,p,rows,no)=>ps.push({n,p,rows,no,id:n,g:'STATUS'}),inp=c=>(S.get('VIDEO','1',c)||'').replace(/^(SDI|Fiber)(\d)$/,'$1 $2'),g=S.gen(),proc=i=>(S.get('OUTPUT',i)||'');
  add('I/O Status',[37,40],[1,2].flatMap(i=>{const c='VID'+i;return [['IN'+i,S.get('VIDEO','1',c),S.sh(S.inFmt(c))||'No Input'],['OUT'+i,S.sh(S.outFmt(c)),S.get('AUDIO','1.0',c)]]}));
  for(const i of [1,2]){const c='VID'+i,b=S.get('VIDEO','4',c);add(`Vid${i} Format Status`,[19,i==1?40:41],[['VID'+i,inp(c),S.sh(S.inFmt(c))||'No Input'],['BKGD',b,''],['GEN',g[0],g[1]],['OUT','',S.sh(S.outFmt(c))]]);
   add(`Vid${i} Format Alarm Status`,[19,i==1?40:41],[['VID'+i,inp(c),S.bad(c)?'Incompat':'OK'],['BKGD',b,'OK'],['GEN',g[0],g[2]],['OUT','',S.bad(c)?'Incompat':'OK']])}
  add('Output Status',41,[],'seven');
  add('Power/Temp Alarm',41,[['PS1 Alarm','',S.sig.ps1?'OK':'ERROR'],['PS2 Alarm','',S.sig.ps2?'OK':'ERROR'],['TmpAlarm','','']]);
  add('Caption Status',41,[['VID1CC','',''],['VID2CC','','']]);
  add('Dolby Status',42,[['DolbyDec','','NotInstl'],['DolBDecM','',''],['DolBDAx0','',''],['DolBDAxM','','']]);
  const fr=c=>{const v=S.get('AUDIO','9.0',c);return v};add('Dolby Framer Status',42,[['Aud1',fr('VID1'),fr('VID1')=='Off'?'':S.get('AUDIO','9.1','VID1')],['Frm1','',''],['Aud2',fr('VID2'),fr('VID2')=='Off'?'':S.get('AUDIO','9.1','VID2')],['Frm2','','']]);
  const ip=S.get('CONFIG','2.1')=='DHCP'?['','']:[S.get('CONFIG','2.2'),S.get('CONFIG','2.3')];add('System Name',42,[[S.get('CONFIG','1'),'',''],['IP addr','',ip[0]],['IP Mask','',ip[1]],['Version','','']]);return ps}
 // ---- buttons
 press(b){if(!this.on||this.boot)return;if(b=='sel')return this.pushSel();if(b=='adj')return this.pushAdj();const q=FS_BTNS.find(x=>x.k==b);if(!q)return;this.edit=null;this.coarse=0;this.g=q.g;if(q.c)this.c=q.c;
  if(b=='STATUS'){const a=this.alarms();this.pos[this.at()]=a.length?this.pages().findIndex(p=>p.n==a[0]):0}
  this.hit(b);this.land();this.tell()}
 tell(){const p=this.now();if(!p)return;this.say=this.g=='STATUS'?`Status page: ${p.n}. `+(p.no?`The manual lists ${p.no} lines for this page and does not show how they fit on the display, so it stays empty here. It tells which processor feeds each video output.`:'Turn SELECT for the next page. You cannot change anything here.'):`${p.id} ${p.n}. ${p.w}${p.x?' '+p.x:''}${p.ns?' '+FsSim.NS:''}`}
 // ---- knobs
 adjust(d){const p=this.now();if(this.on&&!this.boot&&this.g=='STATUS'){this.say='ADJUST does nothing on the status pages. Turn SELECT for another page.';return}const c=this.ch,afv=p&&p.g=='AUDIO'&&p.id=='3'?this.val(p):0;super.adjust(d);
  if(afv&&afv!=this.val(p)&&afv=='On'){const s='|'+this.get('VIDEO','1',c);for(const q of FS_PARAMS)if(q.afv){const k=this.key(q,c);if(k+s in this.vals)this.vals[k]=this.vals[k+s];else delete this.vals[k]}}}
 pushAdj(){const p=this.now();if(this.g=='STATUS'){this.say='ADJUST does nothing on the status pages.';return}if(p?.t=='factory'){if(this.locked(p)){this.say='Remote Control is set to Remote Only, so the front panel cannot change this.';return}this.vals=this.keep(0);this.msg='Complete';this.hit('factory');this.say='Factory values are loaded. Your network settings and stored presets are still there.';return}return super.pushAdj()}
 hold(b){if(b=='adj'&&this.now()?.t=='factory')return this.press('adj');super.hold(b)}
 // a preset holds System, Video, Audio and Output, and what the contact inputs do (p. 44, 48)
 keep(x){const o={};for(const k in this.vals)if(/^(SYSTEM|VIDEO|AUDIO|OUTPUT)\||^REMOTE\|\|[23]\./.test(k)==!!x)o[k]=this.vals[k];return o}
 // ---- power, signals, contact input 1, restart
 cable(k){this.sig[k]=!this.sig[k];const on=this.sig[k];this.hit((on?'in':'out')+k);
  if(k[0]=='p'){const was=this.on,i=k[2];this.on=this.sig.ps1||this.sig.ps2;if(was&&!this.on){this.edit=null;this.boot=0;this.say='Both power cords are out, so the unit is off.';return}if(!was&&this.on)return this.reboot(1);this.say=on?`Power cord ${i} is back.`:`Power cord ${i} is out. The unit keeps running on the other supply. Light PWR ${i} is off`+(this.get('CONFIG','5')=='Suppress'?', and the alarm is suppressed.':' and ALARM is red.');return}
  if(k=='gpi1')return this.gpi(on);
  this.say=`${{ref:'The reference signal',sdi1:'The signal on SDI 1',lan:'The network cable'}[k]} is ${on?'there':'gone'}.`}
 gpi(on){if(!this.on||this.boot)return;const a=this.get('REMOTE','2.1');
  if(!on){if(this.gp){const [k,v]=this.gp;if(v===undefined)delete this.vals[k];else this.vals[k]=v;this.gp=null;this.say='The contact is open again, so the input or the freeze goes back.'}else this.say='The contact is open again.';return}
  let m;if(a=='No Action'){this.say='Contact input 1 is closed and light EXT is on. Nothing else happens, because 2.1 GPI IN 1 Response is No Action.';return}
  if(m=/^PRESET (\d+)/.exec(a)){const s=this.pre[this.mode+'/1.'+m[1]];if(!s?.v){this.say=`Contact input 1 asks for preset ${m[1]}, but that preset is empty.`;return}this.vals={...this.keep(0),...JSON.parse(s.v)};this.hit('gpipre');this.say=`Contact input 1 loaded preset ${m[1]}.`;return}
  m=/^Vid(\d) (.*)/.exec(a);const c='VID'+m[1],x=m[2],G=this.gid(c),set=(id,v,back)=>{const k=this.key(this.find('VIDEO',id),c);if(back)this.gp=[k,this.vals[k]];this.vals[k]=v},I={'SDI1 In':'SDI1','SDI2 In':'SDI2','SDI DLink':'SDI DualLink','Fiber1 In':'Fiber1','Fiber2 In':'Fiber2','Fbr DLink':'Fiber DualLink','HDMI In':'HDMI','Cmpst In':G.an||'Composite','Cmpnt In':G.an||'Component'},V={'ARC Off':[G.a,'Off'],'ARC LTBX':[G.a,'Letterbox'],'ARC H CP':[G.a,'H Crop'],'ARC PLBX':[G.a,'Pillarbox'],'ARC V CP':[G.a,'V Crop'],'ARC 14x9':[G.a,'14:9'],'DC Crop':[G.d,'Crop'],'DC ANA':[G.d,'Anamorphic'],'DC 14x9':[G.d,'14:9'],'DC Auto AFD':[G.d,'Auto AFD'],'DC LTBX':[G.d,'Letterbox'],'UC 4x3 PB':[G.u,'4x3 Pillar'],'UC 14x9 PB':[G.u,'14x9 Pillar'],'UC FLSCR':[G.u,'Full Screen'],'UC LB FUL':[G.u,'LB to Full'],'UC WDZM':[G.u,'Wide Zoom']};
  if(x=='Freeze')set(G.f,'On',1);else if(I[x])set(G.i,I[x],1);else if(V[x])set(...V[x]);this.hit('gpi');this.say=`Contact input 1 is closed: ${a}.`+(this.gp?' It stays like this until the contact opens.':'')+(/Custom$/.test(x)?' The manual does not say which setting this changes, so nothing changes here.':'')}
 // numbers of the settings that a contact changes
 gid(){return {f:'22',i:'1',a:'8',d:'7',u:'6'}}
 reboot(p){super.reboot(p);this.say=(p?'Starting. ':'Restarting. ')+'This takes a few seconds here, and a couple of minutes on the unit.'}
 tick(dt){this.t+=dt;if(this.boot){this.boot+=dt;if(this.boot>4.5){this.boot=0;this.pos={};this.hit('up');this.land();this.say='The unit is ready. Every group starts at its first menu again.'}}}
 open(go){super.open(go);this.back=null}
 // ---- the display (figure 9 and the examples on p. 37 to 39)
 draw(g){const W=g.canvas.width,H=g.canvas.height,cw=W/23.6,lh=H/4;g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle='#9fe6ff';g.textBaseline='middle';g.textAlign='center';
  const put=(t,c,r,b)=>{g.font=`${b?700:500} ${lh*.84}px "Share Tech Mono","DejaVu Sans Mono",Menlo,Consolas,monospace`;[...(''+t)].forEach((ch,i)=>{if(ch!=' '&&c+i<23)g.fillText(ch,(c+i+.8)*cw,(r+.52)*lh,cw*.98)})},right=(t,r)=>put(t,Math.max(0,23-(''+t).length),r),blink=this.t%1<.5;
  if(this.on){if(this.boot){if(this.boot<1.2)put('[Rebooting]',0,0);else if(this.boot>2)put(Math.min(100,Math.round((this.boot-2)/2.4*100))+'%',0,0)}
   else{const p=this.now();if(p&&this.g=='STATUS')p.rows.forEach((r,i)=>{put(r[0],0,i);if(r[1])put(r[1],5,i);if(r[2])right(r[2],i)});
    else if(p){const e=this.edit;put(`${p.id} ${p.dn||p.n}`,0,0);
     if(e){if(e.t=='ip'){let c=0;e.v.forEach((o,i)=>{if(i!=e.f||blink)put(o,c,1,1);c+=(''+o).length;if(i<3)put('.',c++,1,1)})}else e.v.forEach((c,i)=>{if(i!=e.f||blink)put(i==e.f&&c==' '?'_':c,i,1,1)})}else put(this.text(p),0,1,1);
     if(p.g=='VIDEO'&&p.id=='11.0'){const c=this.ch;put(this.get('VIDEO','1',c).replace(/^(SDI|Fiber)(\d)$/,'$1 $2'),0,2);right(this.inFmt(c),2)}
     if(p.t=='preset'&&!e)put(this.pre[this.mode+'/'+p.id]?.n||'',0,2);if(this.msg)put(this.msg,0,3)}}}
  g.restore()}
}
