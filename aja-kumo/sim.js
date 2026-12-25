/* AJA KUMO working copy: one router and one control panel on one network. Behaviour from the KUMO Series Manual v4.9; page numbers in the comments. */
class Kumo{
 constructor(id){const M=KU_MODELS[id];this.id=id;this.rid=M.n?id:M.rtr;this.cid=M.panel?id:M.cp;this.R=KU_MODELS[this.rid];this.C=KU_MODELS[this.cid];this.reset()}
 reset(){this.r={mode:'Normal',...this.fresh('Normal'),salvo:this.noSalvos(),presets:this.noPresets(),al:{ps:'Normal',ref:'Normal',temp:'Normal'},net:this.net(),bad:0};
  this.p={rtr:[1,0,0,0],dim:3,off:{},presets:this.noPresets(),al:{ps:'Normal',temp:'Normal'},net:this.net()};
  this.c={rtr:0,dest:0,ss:0,sd:0,lock:0,armed:0,t:0,flash:''};this.hide={};this.id_={r:0,c:0};this.io={ps2:1,ref:0,net:1,cps2:1};this.files=[];this.now=0;this.say=''}
 net(){return {type:'DHCP',ip:'192.168.1.163',mask:'255.255.255.0',gw:'192.168.1.1',auth:'Disabled',upnp:'Enable'}}
 noSalvos(){return Array.from({length:8},(_,i)=>({n:'Salvo '+(i+1),x:{}}))}
 noPresets(){return Array.from({length:20},(_,i)=>({n:'Preset '+(i+1),d:null}))}
 per(m=this.r.mode){return {Normal:1,'Dual Mode':2,'Quad Mode':4}[m]}
 get n(){return this.R.n/this.per()}
 get nd(){return (this.R.no||this.R.n)/this.per()}
 // buttons after a reset or a change of mode (p. 27)
 fresh(m){const n=this.R.n/this.per(m),nd=(this.R.no||this.R.n)/this.per(m),o=(t,d)=>Array.from({length:d?nd:n},(_,i)=>({a:t+' '+(i+1),b:'',c:3,...(d?{lock:0,long:1}:{})}));return {xp:Array.from({length:nd},(_,i)=>i+1),src:o('Src'),dst:o('Dest',1)}}
 get rname(){return this.R.t+(this.R.sn?'-'+this.R.sn:'')}
 get cname(){return this.C.t+(this.cid=='cp'?'-1RT605573':'')}
 // ---- routing (p. 26, 57)
 take(s,d){if(!(d>=1&&d<=this.nd&&s>=1&&s<=this.n))return false;if(this.r.dst[d-1].lock){this.say=`Destination ${d} is locked, so its source cannot change. Unlock it first.`;return false}this.r.xp[d-1]=s;this.say=`Source ${s} now goes to destination ${d}.`;return true}
 salvoTake(i){const x=this.r.salvo[i].x,k=Object.keys(x).filter(d=>d<=this.nd);let skip=0,did=0;for(const d of k)if(this.r.dst[d-1].lock)skip++;else{this.r.xp[d-1]=x[d];did++}this.say=`Salvo ${i+1} changed ${did} destination${did==1?'':'s'}.${skip?` ${skip} locked destination${skip==1?'':'s'} stayed as ${skip==1?'it was':'they were'}.`:''} Destinations that are not in the salvo stay as they were.`;return did}
 setMode(m){if(m==this.r.mode)return;Object.assign(this.r,{mode:m},this.fresh(m));this.hide={};this.c.dest=0;const k=this.per(m);this.say=k==1?'Every connector carries its own signal again.':`${k} connectors next to each other now work as one signal, so there are ${this.n} sources and ${this.n} destinations left. Button names and colours went back to the factory setting.`}
 factory(){Object.assign(this.r,{mode:'Normal'},this.fresh('Normal'),{salvo:this.noSalvos(),al:{ps:'Normal',ref:'Normal',temp:'Normal'}});this.hide={};this.c.dest=0;this.c.armed=0}
 // ---- control panel (p. 56 to 59)
 on(){return this.p.rtr[this.c.rtr]&&this.io.net}
 num(k){const t=k[0],i=+k.slice(1);return i+((t=='S'?this.c.ss:this.c.sd)?this.C.panel:0)}
 press(k){const c=this.c;this.say='';
  if(k=='PL'){c.lock=c.lock?0:1;c.armed=0;this.say=c.lock?'This panel is locked: PANEL LOCK is red and nothing else on it works. Other panels and the web page still do.':'The panel works again.';return}
  if(c.lock){this.say='The panel is locked. Press PANEL LOCK first.';return}
  if(k=='SS'||k=='SD'){const q=k=='SS'?'ss':'sd';c[q]=c[q]?0:1;const w=k=='SS'?'source':'destination',a=this.C.panel;this.say=c[q]?`You hold ${k=='SS'?'SHIFT SRC':'SHIFT DEST'}. The ${w} buttons now mean ${a+1} to ${a*2}. Tap it again to let go.`:`You let go. The ${w} buttons mean 1 to ${a} again.`;return}
  if(k[0]=='R'){const i=k[1]-1;if(!this.p.rtr[i]){this.say=`No router is assigned to RTR ${i+1}. Do that on the HOME page of the control panel.`;return}c.rtr=i;c.dest=0;this.say=this.io.net?`The panel controls ${this.rname}.`:'The panel cannot reach the router, so the button is pink.';return}
  if(!this.on()){this.say=this.p.rtr[c.rtr]?'The panel cannot reach the router. The network cable is out.':'No router is assigned to this button.';return}
  if(k=='DL'){if(!c.dest){this.say='Choose a destination first.';return}const d=this.r.dst[c.dest-1];d.lock=d.lock?0:1;this.say=d.lock?`Destination ${c.dest} is locked on every panel and web page.`:`Destination ${c.dest} is unlocked.`;return}
  if(k[0]=='V'){const i=k[1]-1;if(this.p.off[k]){this.say='This button is disabled on the BUTTONS page.';return}if(!Object.keys(this.r.salvo[i].x).length){this.say=`Salvo ${i+1} is empty. Fill it on the SALVOS page of the router.`;return}if(c.armed==i+1){c.armed=0;this.salvoTake(i)}else{c.armed=i+1;c.t=this.now+5;this.say=`Salvo ${i+1} is armed and blinks for five seconds. Press it again to take it.`}return}
  const n=this.num(k),d=k[0]=='D';if(this.p.off[k[0]+n]){this.say='This button is disabled on the BUTTONS page.';return}
  if(n>(d?this.nd:this.n)){this.say=`This router has no ${d?'destination':'source'} ${n} in ${this.r.mode=='Normal'?'Normal mode':this.r.mode}.`;return}
  if(d){c.dest=n;const l=this.r.dst[n-1].lock;this.say=`Destination ${n} is chosen. It now gets source ${this.r.xp[n-1]}.${l?' It is locked.':''}`}
  else if(!c.dest)this.say='Choose a destination first, then a source.';else this.take(n,c.dest)}
 // both SHIFT buttons together
 hold(t){const c=this.c;if(c.lock&&t!='boot'){this.say='The panel is locked. Press PANEL LOCK first.';return}c.ss=c.sd=0;if(t=='ip'){c.flash='ip';c.ft=this.now+4;this.p.net={...this.p.net,type:'Static IP',ip:'192.168.101.1',mask:'255.255.255.0'};this.say='The panel now has the temporary address 192.168.101.1, and its source and destination buttons flash in turn. The address is gone after the next restart.'}
  if(t=='pw'){c.flash='pw';c.ft=this.now+3;this.say='PANEL LOCK turns red and goes out: the password is "password" again. The login setting itself does not change.'}
  if(t=='boot'){c.flash='boot';c.ft=this.now+5;this.say='The panel starts with its safe copy of the software. In that state it only does one thing: let you install new software from its web page.'}}
 auto(){this.p.rtr=[1,0,0,0];this.c.rtr=0;this.c.dest=0}
 tick(dt){this.now+=dt;if(this.c.armed&&this.now>=this.c.t){this.c.armed=0;this.say='Five seconds passed, so the salvo is no longer armed.';this.said=1}if(this.c.flash&&this.now>=this.c.ft)this.c.flash=''}
 get busy(){return !!(this.c.armed||this.c.flash||this.id_.r||this.id_.c)}
 // lights of the panel keys and of the router
 lights(){const c=this.c,on=this.on(),k={},b=Math.floor(this.now*2)%2,A=this.C.panel,dest=on?c.dest:0,src=dest?this.r.xp[dest-1]:0;
  const flash=c.flash=='ip'||this.id_.c;
  for(let i=1;i<=A;i++)for(const t of 'SD'){const n=i+((t=='S'?c.ss:c.sd)?A:0),q=t+i;if(flash){k[q]=(t=='S')==!!b?'hi':'off';continue}
   if(!on||n>(t=='D'?this.nd:this.n)||this.p.off[t+n])k[q]='off';else if(t=='D')k[q]=this.r.dst[n-1].lock?'red':n==dest?'hi':'idle';else k[q]=n==src?'hi':'idle'}
  for(let i=0;i<4;i++)k['R'+(i+1)]=!this.p.rtr[i]?'off':!this.io.net?'pink':c.rtr==i?'hi':'idle';
  for(let i=1;i<=8;i++)k['V'+i]=!on||this.p.off['V'+i]||!Object.keys(this.r.salvo[i-1].x).length?'off':c.armed==i?(b?'hi':'off'):'idle';
  k.PL=c.lock||(c.flash=='pw'&&this.now<c.ft-1)?'red':'idle';k.DL=dest&&this.r.dst[dest-1].lock?'red':'idle';k.SS=c.ss?'hi':'idle';k.SD=c.sd?'hi':'idle';
  return {k,ident:(KU_MODELS[this.id].n?this.id_.r:this.id_.c)&&!b?1:0,p1:1,p2:this.io.ps2,alarm:this.alarms('r').some(a=>a.err&&a.set!='Suppress')?1:0}}
 // ---- alarms (p. 54, 64)
 alarms(w){const a=w=='r'?this.r.al:this.p.al,L=[{id:'ps',n:'Power Supply',err:!(w=='r'?this.io.ps2:this.io.cps2),bad:'Power Supply Error'}];if(w=='r')L.push({id:'ref',n:'Reference',err:!this.io.ref,bad:'Sync Error'});L.push({id:'temp',n:'Over Temperature',err:0,bad:'None'});return L.map(x=>({...x,set:a[x.id],t:x.err?x.bad:'None'}))}
 // ---- presets (p. 39 to 49)
 snap(w){return JSON.parse(JSON.stringify(w=='r'?{w,mode:this.r.mode,xp:this.r.xp,src:this.r.src,dst:this.r.dst,salvo:this.r.salvo}:{w,rtr:this.p.rtr,dim:this.p.dim,off:this.p.off,al:this.p.al}))}
 box(w){return w=='r'?this.r.presets:this.p.presets}
 store(w,i){this.box(w)[i].d=this.snap(w)}
 recall(w,i){const {w:_,...d}=JSON.parse(JSON.stringify(this.box(w)[i].d));Object.assign(w=='r'?this.r:this.p,d);if(w=='r'&&this.c.dest>this.nd)this.c.dest=0}
 file(n){let f=n,k=1;while(this.files.some(x=>x.f==f+'.presets'))f=n+'('+(k++)+')';return f+'.presets'}
 export(w,i){const q=i=='all'?this.box(w):this.box(w)[i],f=this.file(i=='all'?'all':q.n);this.files.push({f,w,all:i=='all',d:JSON.parse(JSON.stringify(q))});return f}
 import(w,i,f){const d=JSON.parse(JSON.stringify(f.d));if(i=='all')this.box(w).splice(0,20,...d);else this.box(w)[i]=d}
 erase(w,i){if(i=='all')this.box(w).splice(0,20,...this.noPresets());else this.box(w)[i]=this.noPresets()[i]}
 recallFactory(w){if(w=='r'){this.factory();this.r.presets=this.noPresets()}else{this.p={...this.p,rtr:[1,0,0,0],dim:3,off:{},al:{ps:'Normal',temp:'Normal'},presets:this.noPresets()};this.c.rtr=0}}
}
if(typeof module!='undefined')module.exports=Kumo;
