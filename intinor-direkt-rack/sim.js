/* State of the unit, and the 4 x 20 display with its keypad. The web interface in menu.html works on the same state. */
{
const pad=(t,n=20)=>{t=String(t).slice(0,n);const p=Math.floor((n-t.length)/2);return (' '.repeat(p)+t).padEnd(n)};
const head=t=>{const n=18-t.length,a=Math.ceil(n/2);return ' '+'_'.repeat(a)+t+'_'.repeat(n-a)+' '};
const ipf=v=>v.split('.').map(x=>x.padStart(3,'0')).join('.'),ipn=v=>v.split('.').map(x=>Math.min(255,+x)).join('.');
window.DirektSim=class{
 constructor(id){this.id=id;Object.assign(this,{usb:false,dhcp:true,ip:'192.168.1.109',mask:'',gw:'',dns:'',draft:null,ip2:'172.50.99.1',ip2mode:'Management',mode:9,adaptive:false,smooth:'0.10',profile:'Manual settings',profiles:['Studio','Arena','OB van'],test:false,rec:false,used:0,level:-18,aspect:0,stereo:0,tracks:[1,0,0,0,0,0,0,0],acc:false,fmt:'automatic',ev:{},pass:'1234'});
  this.streams=[{on:true}];   /* addresses and ports are never shown: no picture has them */
  this.inputs=[...Array(id=='router'?6:1)].map(()=>({}));
  this.stack=[]}
 log(e){this.ev[e]=(this.ev[e]||0)+1}
 manual(){if(this.profile!='Manual settings')this.profile='Manual settings'}
 get rate(){return this.id=='link'?ID_MODES[this.mode][2]:4}
 get out_(){return this.streams.filter(s=>s.on).length}
 /* ---------- menus ---------- */
 line(t,key,o){return {t,key,...o}}
 /* the guide neither pictures nor lists what is behind this line */
 stop(t,key,o){return {t,key,...o,act:()=>{this.hid=true}}}
 toggle(t,key,get,set){return {t,key,star:get,act:()=>{set(!get());this.manual()}}}
 note(...l){return {title:null,text:()=>l}}
 confirm(title,t,fn,done){return {title,items:()=>[{t,act:()=>{fn();return done?this.note(...done):'back'}}]}}
 edit(title,kind,get,set){return {title,edit:kind,get,set}}
 addr(o,ip='IP address',p='Port'){return [...(o.ip!=null?[this.line(ip,'ip',{open:()=>this.edit(ip,'ip',()=>o.ip,v=>o.ip=v)})]:[]),this.line(p,'port',{open:()=>this.edit(p,'port',()=>o.port,v=>o.port=v)})]}
 main(){const S=this,L=[],r=this.id,usb=()=>S.usb;
  L.push(S.line('Network','net',{open:()=>S.net()}));
  if(r=='link')L.push(S.line('Encoder:Streams','enc',{open:()=>S.enc()}));
  if(r=='router')S.inputs.forEach((x,i)=>L.push(S.line('IP stream in '+(i+1),'in'+(i+1),{open:()=>S.inp(x,'IP stream in')})));
  if(r=='receiver')L.push(S.line('IP stream in','in',{open:()=>S.inp(S.inputs[0],'IP stream in')}));
  if(r!='receiver')L.push(S.line('Profiles','prof',{open:()=>S.prof()}));
  if(r!='router')L.push(S.line('View audio levels','aud',{open:()=>({audio:0})}));
  if(r=='link')L.push(S.stop('Advanced','adv'));
  if(r!='receiver'&&S.usb)L.push({t:S.rec?'Stop recording':'Start recording',key:'rec',star:()=>S.rec,act:()=>{S.rec=!S.rec;if(S.rec){S.used++;S.log('rec')}}},S.stop('Recording status','recs'));
  if(r!='router')L.push({t:'Test picture',key:'test',star:()=>S.test,act:()=>{S.test=!S.test;S.log('test')}});
  if(r=='link'&&S.usb)L.push(S.stop('Upgrade from USB','upg'));
  return L}
 net(){const S=this;return {title:'Network',items:()=>[
  S.line('Test Internet conn.','test',{open:()=>{S.log('nettest');return S.note('Internet Connection','is working','and ISS is working.')}}),
  S.line('Current IP','cur',{open:()=>{S.log('curip');return {title:'Current IP',text:()=>['IP1: '+S.ip,'IP2: '+S.ip2]}}}),
  S.line('Static IP','static',{star:()=>!S.dhcp,open:()=>{const d=S.draft??={ip:S.ip,mask:S.mask,gw:S.gw,dns:S.dns},f=(t,k)=>S.stop(t,k);return {title:'Static IP',items:()=>[f('IP address','ip'),f('Network mask','mask'),f('Gateway','gw'),f('DNS','dns'),{t:'Activate static IP',key:'go',act:()=>{Object.assign(S,d);S.dhcp=false;S.manual();S.log('static');return 'back'}}]}}}),
  S.line('Dynamic IP','dyn',{star:()=>S.dhcp,open:()=>S.confirm('Dynamic IP','Activate dynamic IP',()=>{S.dhcp=true;S.ip='192.168.1.109';S.draft=null;S.manual();S.log('dyn')})}),
  S.stop('Show network status','stat'),
  S.stop('Show MAC-address','mac'),
  S.stop('Test bandwidth','bw')]}}
 out(){const S=this;return [S.stop('List streams','list'),S.line('New UDP stream','udp',{open:()=>({title:'New UDP stream',items:()=>[S.stop('IP address','ip'),S.stop('Port','port'),{t:'Aktivate stream',key:'go',act:()=>{S.streams.push({on:true});S.manual();S.log('newUDP');return 'back'}}]})}),
  S.stop('New TCP stream','tcp'),S.stop('TCP on request','req'),S.stop('New RTP stream','rtp'),S.stop('New RTP+FEC stream','fec'),S.stop('New Bifrost stream','bif'),S.stop('UDP smoothing buf.','buf')]}
 enc(){const S=this;return {title:'Encoder:Streams',items:()=>[S.stop('Encoding mode','mode'),{t:'Adaptive bitrate',key:'adapt',star:()=>S.adaptive,act:()=>{S.adaptive=!S.adaptive;S.manual()}},...S.out()]}}
 inp(x,title){const S=this;return {title,items:()=>[S.stop('UDP unicast','uni',{star:()=>true}),S.stop('UDP multicast','multi'),S.stop('TCP (receive)','tcp'),S.stop('TCP (on request)','req'),
  ...(S.id=='router'?[S.line('Output streams','out',{open:()=>({title:'Output streams',items:()=>S.out()})})]:[]),S.stop('TCP recv. buffer','buf')]}}
 prof(){const S=this;return {title:'Profiles',items:()=>[S.stop('Select profile','sel'),S.stop('Save new profile','save')]}}
 /* ---------- keys ---------- */
 top(){return this.stack.at(-1)}
 push(s){if(s.edit){const v=s.get();s.v=s.edit=='ip'?ipf(v):s.edit=='port'?v.padStart(5,'0'):s.edit=='sec'?v.padStart(4,'0'):v.padStart(4,'0');s.c=0}else s.i??=0;this.stack.push(s)}
 key(a){const S=this,s=S.top();S.hid=false;if(!s){if(a=='ok'){S.push({title:'Main menu',items:()=>S.main()});S.log('main')}return}
  if(a=='back'){S.stack.pop();return}
  if(s.edit){const d=a=='up'?1:a=='down'?-1:0,skip=n=>{let c=s.c;do c=(c+n+s.v.length)%s.v.length;while(s.v[c]=='.');s.c=c};if(a=='right')skip(1);if(a=='left')skip(-1);if(d){const q=[...s.v];q[s.c]=(+q[s.c]+d+10)%10;s.v=q.join('')}
   if(a=='ok'){const v=s.edit=='ip'?ipn(s.v):s.edit=='port'?String(Math.max(1,Math.min(65535,+s.v))):s.edit=='sec'?Math.max(.01,+s.v).toFixed(2):String(Math.max(.1,+s.v));s.set(v);S.stack.pop()}return}
  if(s.audio!=null){if(a=='ok')s.audio=(s.audio+1)%3;if(a=='right'||a=='left'||S.id=='link'&&(a=='up'||a=='down'))S.hid=true;if(a=='ok')S.log('audview');return}
  if(s.text){if(a=='up'&&s.up)S.push(s.up());else if(a=='ok'){if(s.ok)S.push(s.ok());else S.stack.pop()}return}
  const l=s.items();s.i=Math.min(s.i,l.length-1);if(a=='down')s.i=Math.min(l.length-1,s.i+1);if(a=='up')s.i=Math.max(0,s.i-1);
  if(a=='ok'){const x=l[s.i];if(x.open)S.push(x.open());else if(x.act){const r=x.act();if(r=='back')S.stack.pop();else if(r)S.push(r)}}}
 /* jump: 'net.static' opens Main menu, Network and puts Static IP on the middle line */
 go(path){this.stack=[];this.key('ok');const ks=path.split('.');ks.forEach((k,n)=>{const s=this.top(),i=s?.items?s.items().findIndex(x=>x.key==k):-1;if(i<0)return;s.i=i;if(n<ks.length-1)this.key('ok')})}
 where(){const p=this.stack.map(s=>s.items?s.items()[Math.min(s.i,s.items().length-1)]?.key:null).filter(Boolean);return p.join('.')}
 view(){const S=this,s=S.top();let l,cur=null;
  if(!s){const n=S.out_;l=S.id=='receiver'?['','Receiving stream','6.5 Mbps in']:S.id=='router'?[S.profile,`Streaming ${n} of ${n}`,n==1?'in:6.5 out:6.5 mbps':'']:['Coop Arena',`Streaming ${n} of ${n}`,n==1?'3.5 Mbps out':''];l=[head('Status'),...l.map(t=>pad(t))]}
  else if(s.edit){l=[s.title.length>18?pad(s.title):head(s.title),pad(''),pad(s.v),pad('')];cur=[2,Math.floor((20-s.v.length)/2)+s.c]}
  else if(s.audio!=null){const n=S.id=='link'?'SDI in':'IP stream in 1';if(s.audio==2)l=[head(n),'-6'.padEnd(20),S.id=='link'?'-12'.padEnd(20):'-12   xxxxxxxxxxxxxx','-21 ::'.padEnd(20)];
   else{const T=head(n+':1/8'),bar=c=>[...Array(20)].map((_,i)=>i>=c?' ':i==2||i==5||i==9?'\u2588':'\u25ac').join('');l=s.audio?[T,'   Left:  -18.0 dBFS','  Right:  -18.0 dBFS',' Clips V:0000 H:0000']:[T,bar(10),bar(8),'- 40 30  20   10   0']}}
  else if(s.text){const t=s.text();l=s.title?[s.title.length>18?pad(s.title):head(s.title),...t]:[...t];l=l.map((x,i)=>i||!s.title?pad(x):x);while(l.length<4)l.push(pad(''))}
  else{const a=s.items(),i=s.i=Math.min(s.i,a.length-1),row=j=>{const x=a[j];if(!x)return pad('');const t=(x.star?.()?'*':'')+x.t;return pad(t,19)+' '};const few=a.length<4;l=[s.title.length>18?pad(s.title):head(s.title),...(few?[row(0),row(1),row(2)]:[row(i-1),row(i),row(i+1)])];
   if(!few&&i>0)l[1]=l[1].slice(0,19)+'\u2191';if(!few&&i<a.length-1)l[3]=l[3].slice(0,19)+'\u2193'}
  return {lcd:l,cur,ppm:S.ppm(),hid:S.hid,title:!s?'Status':s.audio!=null?'Audio':s.title||'Test',sel:s?.items?s.items()[s.i]?.t:'',key:s?.edit?null:S.where()}}
 ppm(){const v=this.test?-18:this.level;if(v>=0)return ['r','r','r','r'];return [v>=-6?'r':v>=-9?'o':v>=-12?'g':'off',v>=-3?'r':v>=-15?'g':'off',v>=-1?'r':v>=-21?'g':'off',v>=-27?'g':'off']}
};
}
