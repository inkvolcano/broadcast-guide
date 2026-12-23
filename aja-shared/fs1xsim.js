// Working front panel of the AJA FS1-X. Extends Fs2Sim: the same panel, with nine buttons, one set of video menus and an optional frame rate converter (FRC).
// Behaviour: FS1-X manual p. 16 to 23 and 42 to 90. FS_BTNS and the menus are in menus.js of the device.
class Fs1xSim extends Fs2Sim{
 constructor(){super();this.c='';this.sig.frc=false;this.land()}
 key(p){let k=[p.g,'',p.id,p.k||''].join('|');if(p.mem)k+='|'+this.get('VIDEO','1.1');if(p.fm)k+='|'+this.fam();if(p.tm)k+='|'+(p.tm==1?this.get('VIDEO','2')+'|'+this.fam():this.inFmt('VID2'));if(p.cv)k+='|'+this.conv();return k}
 list(){return this.g=='STATUS'?this.pages():super.list().filter(p=>!p.frc||this.sig.frc)}
 show(q){if(q.frc)this.sig.frc=true;super.show(q)}
 // ---- signals. One processor when the frame rate converter is fitted and enabled (p. 16, 61, 62)
 oneCh(){return !!this.sig.frc&&this.get('SYSTEM','10')=='Enable'}
 inp(c){return this.get('VIDEO','1.'+c[3])}
 inFmt(c){return this.inp(c)=='SDI1'&&this.sig.sdi1?'1080i59.94':''}
 // Follow INPUT with another frame rate family: the example on p. 42 gives 1080i50 for a 1080i59.94 input
 outFmt(c){if(c=='VID2')return this.oneCh()?'':this.inFmt(c);const f=this.get('VIDEO','2'),r=this.fam(),i=this.inFmt(c);return f=='Follow INPUT'?!i?'':r==FAM[0]?i:r==FAM[1]?'1080i50':'':f=='Follow REF'?r==FAM[0]&&this.sig.ref?'1080i59.94':'':f}
 bad(c){return c=='VID1'&&!!this.inFmt(c)&&this.fam()!=FAM[0]&&!this.oneCh()}
 conv(){const i=this.inFmt('VID1'),o=this.outFmt('VID1');if(!i||!o)return 'none';const a=this.sd(i),b=this.sd(o),n=a&&!b?'7':!a&&b?'8':a?'9':'';return n?n+this.get('VIDEO',n):'none'}
 gen(){const g=this.get('SYSTEM','8'),ok=this.fam()==FAM[0];if(g=='Reference')return !this.sig.ref?['Ref','No Input','No Ref']:['Ref','1080i59',ok?'OK':'No Ref'];if(g=='Free run')return [g,'','OK'];const f=this.inFmt('VID1');return [g,this.sh(f),f&&ok?'OK':'No Ref']}
 lights(){const L={btn:{},led:{}};if(!this.on||this.boot&&this.boot<1.2)return L;L.on=true;const l=L.led,v=n=>this.get('VIDEO',n),d=n=>v(n)!==this.def(this.find('VIDEO',n)),any=(b,n)=>v(b+'.0')=='On'&&Array.from({length:n},(_,i)=>b+'.'+(i+1)).some(d),one=this.oneCh();
  L.btn[this.g]=1;l.VIN1=this.inFmt('VID1')?'b':0;l.VIN2=!one&&this.inFmt('VID2')?'b':0;l.UFC=['7','8','9','10'].some(d)||any('14',8)?'b':0;l.PROC=any('12',4)?'b':0;l.FMT1=this.bad('VID1')?'b':0;l.FMT2=0;l.FRCP=this.sig.frc?'b':0;l.FRCA=one&&this.inFmt('VID1')&&this.fam()!=FAM[0]?'b':0;
  for(const i of [1,2])l['PWR'+i]=this.sig['ps'+i]?'b':0;l.REF=this.sig.ref?'b':0;l.KEYER=0;l.LAN=this.sig.lan?'b':0;l.EXT=this.sig.gpi1?'b':0;l.ID=0;l.ALARM=this.alarms().length?'r':0;l.REMOTE={'Local + Remote':'a','Local Only':'g','Remote Only':'r'}[this.get('REMOTE','1')];return L}
 // ---- status pages, p. 49 to 51; the first one as in AJA's product photo
 pages(){const S=this,ps=[],add=(n,p,rows,q)=>ps.push({n,p,rows,id:n,g:'STATUS',...q}),src=c=>(S.inp(c)||'').replace(/^(SDI|Fiber)(\d)$/,'$1 $2'),g=S.gen(),one=S.oneCh(),b=S.get('VIDEO','6'),F=c=>S.sh(S.inFmt(c)),O=c=>c=='VID2'&&one?'No Output':S.sh(S.outFmt(c));
  add('I/O Status',[45,49],(one?[1]:[1,2]).flatMap(i=>[['IN'+i,S.inp('VID'+i),F('VID'+i)],['OUT'+i,O('VID'+i),'']]));
  add('Vid1 Format Status',[23,42,49],[['IN1',src('VID1'),F('VID1')],['BKGD',b,''],['GEN',g[0],g[1]],['OUT1',O('VID1'),'']]);
  add('Vid1 Format Alarm Status',[23,42,49],[['IN1',src('VID1'),S.bad('VID1')?'incompat':'OK'],['BKGD',b,'OK'],['GEN',g[0],g[2]],['OUT1',O('VID1'),'']]);
  add('Vid2 Format Status',49,[['IN2',src('VID2'),F('VID2')],['GEN',g[0],g[1]],['OUT2',O('VID2'),'']]);
  add('Vid2 Format Alarm Status',49,[['IN2',src('VID2'),'OK'],['GEN',g[0],g[2]],['OUT2',O('VID2'),'']]);
  add('Output Status',50,[],{no:'six'});
  add('Power/Temp Alarm',50,[['PS1 Alarm','',S.sig.ps1?'OK':'ERROR'],['PS2 Alarm','',S.sig.ps2?'OK':'ERROR'],['TmpAlarm','','']]);
  add('Caption Status',50,[['VID1CC','',''],['VID2CC','','']]);
  if(S.sig.frc)add('FRC Status',50,[['FRC','Present',''],['Mode',one?'Enabled':'Disabled',one?S.lights().led.FRCA?'Active':'Bypass':''],['IN',S.inp('VID1'),F('VID1')],['OUT',O('VID1'),'']]);
  add('MADI Status',50,[['BNC In','',''],['BNC Out',S.get('SYSTEM','15.1'),''],['FIB In','',''],['FIB Out',S.val(FS_PARAMS.find(p=>p.g=='SYSTEM'&&p.k=='f')),'']],{col:9});
  const ip=S.get('CONFIG','2.1')=='DHCP'?['','']:[S.get('CONFIG','2.2'),S.get('CONFIG','2.3')];add('System Status',51,[[S.get('CONFIG','1'),'',''],['IP addr',ip[0],''],['IP Mask',ip[1],''],['Version','','']],{col:8});return ps}
 // ---- ADJUST pushed: two menus that set something back
 pushAdj(){const p=this.now();if(p?.t!='take')return super.pushAdj();if(this.locked(p)){this.say='Remote Control is set to Remote Only, so the front panel cannot change this.';return}
  const i=this.pick||0,o=this.opts(p)[i];if(p.g=='AUDIO'){for(const k in this.vals)if(new RegExp(`^AUDIO\\|\\|${28+i}\\.(9|1\\d)\\|`).test(k))delete this.vals[k];this.hit('reset');this.say=o+': all levels are back to the factory values.';return}
  if(!i){this.say='Turn ADJUST to an output first.';return}for(const k in this.vals)if(k.startsWith('AOUT|')&&!k.startsWith('AOUT||11|')&&(o=='All'||k.startsWith(`AOUT||${i}.`)))delete this.vals[k];this.hit('reset');this.say=o=='All'?'All outputs have their factory routing again.':o+' has its factory routing again.'}
 keep(x){const o={};for(const k in this.vals)if(/^(SYSTEM|VIDEO|VOUT|AUDIO|AOUT)\||^REMOTE\|\|[23]\./.test(k)==!!x)o[k]=this.vals[k];return o}
 cable(k){if(k!='frc')return super.cable(k);this.sig.frc=!this.sig.frc;this.hit((this.sig.frc?'in':'out')+k);if(!this.sig.frc&&this.g=='STATUS')this.pos={};this.land();this.say=this.sig.frc?'You now practise with a unit that has the frame rate converter. Light FRC PRES is on, and only processor 1 works until you set FRC Enable to Disable in SYSTEM.':'You now practise with a unit without the frame rate converter. Both video processors work.'}
 gid(c){const n=c[3];return {f:'22.'+n,i:'1.'+n,a:'9',d:'8',u:'7',an:'Analog'}}
 // ---- the display: name from the sixth place, value in double width when it fits (AJA's photo in the manual, p. 18); figures on p. 44 to 47
 draw(g){const W=g.canvas.width,H=g.canvas.height,C=this.wide||23,cw=W/(C+.6),lh=H/4;g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle=this.ink||'#4fd8f4';g.textBaseline='middle';g.textAlign='center';
  const put=(t,c,r,w=1,skip)=>[...(''+t)].forEach((ch,i)=>{if(ch==' '||c+i*w>=C)return;g.save();g.translate((c+.3+(i+.5)*w)*cw,(r+.52)*lh);g.scale(w,1);g.font=`500 ${lh*.84}px "Share Tech Mono","DejaVu Sans Mono",Menlo,Consolas,monospace`;g.fillText(ch,0,0,cw*.98);g.restore()}),right=(t,r)=>put(t,Math.max(0,C-(''+t).length),r),blink=this.t%1<.5;
  if(this.on){if(this.boot){if(this.boot<1.2)put('[Rebooting]',0,0);else if(this.boot>2)put(Math.min(100,Math.round((this.boot-2)/2.4*100))+'%',0,0)}
   else{const p=this.now();if(p&&this.g=='STATUS')p.rows.forEach((r,i)=>{put(r[0],0,i);if(r[1])put(r[1],p.col||5,i);if(r[2])right(r[2],i)});
    else if(p){const e=this.edit,n=p.dn||p.n;put(p.id,0,0);put(n,n.length<=C-5&&p.id.length<5?5:p.id.length+1,0);
     if(e){if(e.t=='ip')e.v.forEach((o,i)=>{if(i!=e.f||blink)put(o,i*5,1);if(i<3)put('.',i*5+(''+o).length,1)});else e.v.forEach((c,i)=>{if(i!=e.f||blink)put(i==e.f&&c==' '?'_':c,i,1)})}
     else if(p.t=='ip')this.val(p).split('.').forEach((o,i)=>put(o+(i<3?'.':''),i*5,1));else{const t=this.text(p);put(t,0,1,t.length<12?2:1)}
     if(p.g=='VIDEO'){put(this.ink?this.inp('VID1'):this.inp('VID1').replace(/^(SDI|Fiber)(\d)$/,'$1 $2'),0,3);right(this.outFmt('VID1'),3)}
     if(p.t=='preset'&&!e)put(this.pre[this.mode+'/'+p.id]?.n||'',0,2);if(this.msg)put(this.msg,0,3)}}}
  g.restore()}
}
