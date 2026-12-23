/* Practice copy of the XHub-VIA command line. Every command, prompt and answer comes from the XHub-VIA v2 technical reference 1.5, pages 31 to 65.
   Where the manual gives no answer text, a line of kind 'n' (note) says so. Line kinds: i typed, o answer, e error, n note from this guide. */
const XHC=(()=>{
const col=(s,n)=>String(s).padEnd(n);
const init=()=>({mode:'',ask:null,usb:false,ip:'192.168.1.1',cfg:['LiveIP','XNet-VIA'],
 vlan:{1:'17-28',10:'1-8,29',20:'9-16,30'},prs:{1:['25/1','26/1','IsOnWorkingPath'],2:['29/1','30/1','IsOnProtectionPath']},lag:{},
 route:[['1.1.1.1','239.1.1.1','4','eth1/1']],eth:{},gone:new Set,cur:null,out:[],topic:'start'});
/* ---- port lists ---- */
const expand=s=>{const r=[],bad=x=>{throw Object.assign(new Error,{x})};for(const q of s.split(',')){const [a,b,...z]=q.split('-');if(z.length||!a)bad(q);const one=t=>{const m=/^(\d+)(?:\/(\d))?$/.exec(t||'');if(!m)bad(t);const n=+m[1],l=m[2];if(n<1||n>30||(n>24&&l&&(l<1||l>4))||(n<25&&l&&l!='1'))throw Object.assign(new Error,{x:t,range:1});return n<25?n+'/1':n+'/'+(l||1)};
  const all=[];for(let i=1;i<25;i++)all.push(i+'/1');for(let i=25;i<31;i++)for(let j=1;j<5;j++)all.push(i+'/'+j);
  if(b===undefined)r.push(one(a));else{const i=all.indexOf(one(a)),j=all.indexOf(one(b));if(j<i)bad(q);r.push(...all.slice(i,j+1))}}return [...new Set(r)]};
const vl=S=>{for(const v in S.vlan)if(typeof S.vlan[v]=='string'){const L=[];for(const q of S.vlan[v].split(',')){const [a,b]=q.split('-');for(let i=+a;i<=+(b||a);i++)L.push('eth'+i+'/1')}S.vlan[v]=L}return S.vlan};
const vids=s=>{const r=[];for(const q of s.split(',')){const [a,b]=q.split('-').map(Number);if(!(a>=1&&a<=4094)||(q.includes('-')&&!(b>=a&&b<=4094)))return null;if(b)for(let i=a;i<=b;i++)r.push(i);else r.push(a)}return r};
const same=(a,b)=>a.replace(/\/1$/,'')==b.replace(/\/1$/,'');
const OK={KR:{'10G':1,'12,5G':1,'20G':'Q','25G':'Q'},KR2:{'20G':'S','25G':'S','40G':'Q','50G':'Q'},KR4:{'40G':'S','50G':'S','100G':'Q'}};
const prompt=S=>'evsxhub'+(S.mode?` (${S.mode})`:'')+'#';
const COUNT=['Good Bytes Received','Bad Bytes Received','Frame Not Transmitted','Good Packets Broadcast','Good Packets Multicast','Received Packets of 64 Bytes','Received Packets of 65 to 127 Bytes','Received Packets of 128 to 255 Bytes','Received Packets of 256 to 511 Bytes','Received Packets of 512 to 1023 Bytes','Received Packets of 1024 Bytes','Good Bytes Sent','Packets Drop Due To Collision','Good Multicast Packets Sent','Good Broadcast Packets Sent','Good Flow Control Frame Sent','Good Flow Control Frame Received','Internal Drop Packets BW','Packets Size Less 64 Bytes Received','Fragmented Packets Received','Oversized Packets Received','Jabber Packets Received','Received Error From Mac','Crc Error Events','Mac Collision','Late Mac Collision','Good Unicast Frame Received','Good Unicast Frame Sent','Valid Frame Sent Half Dup With Collision','Valid Frame Sent Half Dup With Out Collision','Good Packets 1024 to 1518 Bytes','Good Packets 1519 to MaxBytes'];

function run(S,line){
 vl(S);const P=(k,...t)=>t.forEach(x=>S.out.push([k,x])),o=(...t)=>P('o',...t),e=(...t)=>P('e',...t),n=(...t)=>P('n',...t);
 line=line.trim().replace(/\s+/g,' ');
 if(S.ask){const a=S.ask;S.ask=null;S.out.push(['i',a.q+' '+line]);if(/^y$/i.test(line))a.yes();else n('Not confirmed. Nothing changes.');return}
 S.out.push(['i',prompt(S)+' '+line]);if(!line)return;
 const ask=(q,yes)=>{S.ask={q,yes}},cf=()=>{if(S.mode)return 1;n('The manual gives this command in Configuration Mode. Type configure first (page 35).');return 0};
 const ports=(s,f)=>{try{return f(expand(s))}catch(x){if(x.x===undefined)throw x;if(x.range)e(`Error: Invalid value for "<interface_id>": '${x.x}' is not an available Ethernet Interface ID [1-24] or [25-30]/[1-4]`);else e(`Error: Invalid value for "<interface_id>": '${x.x}' is not a valid Ethernet Interface ID.`)}};
 let m;const is=r=>m=r.exec(line);
 const eth='(?:ethernet)',grp=(id,k,w)=>{const add=id;return add};
 /* basics */
 if(is(/^show license$/i))return n('This shows the software license agreement. The manual does not print its text (page 35).');
 if(is(/^show version$/i))return o('XHub Via   Package - x.x.x.xx - dd/mm/yy'),n('Your switch shows its own version and date here (page 35).');
 if(is(/^(configure|config)$/i)){S.mode='config';S.cur=null;return}
 if(is(/^management$/i))return cf()&&(S.cur='mgmt');
 if(is(/^address (\S+)$/i)){if(S.cur!='mgmt')return n('Type management first (page 36).');const [ip,mk,gw]=m[1].split('|');S.ip=ip;return o(`Ip address change to ${ip}|${mk||'<subnet_mask>'}|${gw||'<default_gateway>'}`),n('Check it with show management (page 36).')}
 if(is(/^hostname (\S+)$/i)){if(S.cur!='mgmt')return n('Type management first (page 36).');S.host=m[1];return o('Configuring hostname to '+m[1]),n('Check it with show management (page 36).')}
 if(is(/^show management$/i))return n('This shows the management address and the host name. The manual does not picture the answer (page 36).',`In this practice copy: address ${S.ip}${S.host?', host name '+S.host:''}.`);
 /* VLANs */
 if(is(/^show vlan$/i)){o('Vlan  |  Interfaces','');for(const v in S.vlan)o(String(v).padStart(4)+'  |  '+[...S.vlan[v]].sort().join(', '));return}
 if(is(/^show vlan (-p|--properties)$/i)){const H=['UnknownUcCmd','UnregedIpv6McCmd','UnregedIpv4McCmd','UnregedNoIpMcCmd','UnregedNoIpv4BcCmd','UnregedIpv4BcCmd','UnknownMacSaCmd'];o('Vlan  | '+H.map(h=>col(h,18)).join(' | '),'');for(const v of [1,10,20])if(S.vlan[v])o(String(v).padStart(4)+'  | '+H.map((h,i)=>col(i==2&&v>1?'DropSoft':'Forward',18)).join(' | '));if(Object.keys(S.vlan).some(v=>![1,10,20].includes(+v)))n('The manual shows this only for VLAN 1, 10 and 20 (page 37).');return}
 if(is(/^(?:config|configure) vlan (\S+)$/i)){if(!cf())return;const v=+m[1];if(!(Number.isInteger(v)&&v>=1&&v<=4094))return n('The number must be a whole number from 1 to 4094 (page 38).');if(!S.vlan[v]){S.vlan[v]=[];o('Configuring Vlan '+v,`Vlan ${v} created`)}S.mode='config-vlan'+v;S.cur=null;return}
 if(is(/^no vlan (\S+)$/i)){if(!cf())return;const L=vids(m[1]);if(!L)return n('Use a number, a range such as 1-5, or a list such as 7,20,40 (page 40).');const one=/^\d+$/.test(m[1]);if(one&&!S.vlan[L[0]])return e(`The vlan ${L[0]} does not exist.`);const t=one?L[0]:`[${L.join(',')}]`;return ask(`Are you sure you want to delete vlan ${t}? [y/N]`,()=>{L.forEach(v=>delete S.vlan[v]);o((one?'Vlan ':'Vlan ')+t+' deleted')})}
 if(is(/^clear vlan$/i))return cf()&&ask('Are you sure you want to delete all vlans? [y/N]',()=>{S.vlan={};o('All vlans removed')});
 /* ethernet */
 if(is(/^show interface ethernet (\S+)( -c)?$/i)){if(!cf())return;return ports(m[1],L=>{
  if(m[2]){const T=L.filter(p=>p=='17/1'||p=='18/1');if(T.length){o(col('Counter name (Number of)',46)+T.map(p=>col('eth'+p,10)).join(''));COUNT.forEach(c=>o(col(c,46)+T.map(()=>col(0,10)).join('')))}if(T.length<L.length)n('The manual shows the counters only for ports 17 and 18 (page 42).');return}
  const rows=L.filter(p=>p=='17/1'&&!S.gone.has(p)||S.eth[p]);if(rows.length){o(['Interface','Speed','Mode','FEC','State','Failure','Physical used','TxSpeed (B/s)','RxSpeed (B/s)'].map((h,i)=>col(h,[11,7,6,9,8,11,15,15,0][i])).join(''));for(const p of rows){const q=S.eth[p];o(q?col('eth'+p,11)+col('S'+(q.speed||'?'),7)+col(q.mode||'?',6)+col(q.fec||'?',9):col('eth'+p,11)+'S10G   KR    Unknown  LinkUp  NoFailure  1              0              0')}}
  const miss=L.length-L.filter(p=>p=='17/1').length;if(miss)n('The manual shows this table only for port 17 (page 41). Ports that you set here show your own settings, without a state.')})}
 if(is(/^(?:config|configure) interface ethernet (\S+)((?: --(?:speed|mode|fec) \S+)*)$/i)){if(!cf())return;return ports(m[1],L=>{const a={},re=/--(speed|mode|fec) (\S+)/gi;let q;while(q=re.exec(m[2]))a[q[1].toLowerCase()]=q[2].replace('.',',');S.cur={eth:L,id:m[1]};S.mode='config';
   if(!Object.keys(a).length)return n(`You are now in the Configuration Mode of ethernet ${m[1]}. Next: add_to_vlan or remove_from_vlan (page 45).`);
   if(a.speed&&!/^(10|12,5|20|25|40|50|100)G$/i.test(a.speed))return n('Speeds in the manual: 10G, 12,5G, 20G, 25G, 40G, 50G, 100G (page 43).');
   if(a.mode&&!/^KR[24]?$/i.test(a.mode))return n('Modes in the manual: KR, KR2, KR4 (page 43).');
   if(a.fec&&!/^(disabled|rs|fc)$/i.test(a.fec))return n('FEC values in the manual: Disabled, RS, FC (page 43).');
   if(a.speed)a.speed=a.speed.toUpperCase();if(a.mode)a.mode=a.mode.toUpperCase();
   if(a.speed&&a.mode){const w=OK[a.mode][a.speed];if(!w)return n(`The table in the manual says that ${a.speed} with ${a.mode} is not supported (page 43).`);if(w=='Q'&&L.some(p=>parseInt(p)<25))return n(`The table in the manual gives ${a.speed} with ${a.mode} only for the QSFP ports, 25 to 30 (page 43).`)}
   else if(a.speed&&!/^(10|12,5)G$/.test(a.speed))n('Above 12,5G the manual says that you must set the mode together with the speed (page 43).');
   L.forEach(p=>{S.gone.delete(p);S.eth[p]={...S.eth[p],...a}});const [f,...r]=Object.entries(a);o(`Setting ${f[0]} ${f[1]} on ethernet interface ${m[1]}`+(r.length?' with '+r.map(x=>x.join(' ')).join(' '):''))})}
 if(is(/^no interface ethernet (\S+)$/i)){if(!cf())return;return ports(m[1],L=>{const one=!/[-,]/.test(m[1]),t=one?m[1]:`[${L.join(',')}]`;if(one&&S.gone.has(L[0]))return e(`The interface ethernet ${m[1]} does not exist.`);ask(`Are you sure you want to delete interface ethernet ${t}? [y/N]`,()=>{L.forEach(p=>{S.gone.add(p);delete S.eth[p];for(const v in S.vlan)S.vlan[v]=S.vlan[v].filter(x=>x!='eth'+p)});o(`Interface ethernet ${t} deleted`);n('The port also leaves its VLANs (page 47).')})})}
 if(is(/^clear interface ethernet$/i))return cf()&&ask('Are you sure you want to delete all interface ethernet? [y/N]',()=>{expand('1-30/4').forEach(p=>S.gone.add(p));S.eth={};for(const v in S.vlan)S.vlan[v]=[];o('All ethernet interface removed')});
 /* add to and remove from a VLAN */
 if(is(/^(add|remove)[_-](?:to|from)[_-]vlan (\S+)$/i)){const c=S.cur,add=/add/i.test(m[1]),L=vids(m[2]);if(!c||c=='mgmt')return n('Choose the port first, for example configure interface ethernet 1 (page 45).');if(!L)return n('Use a number, a range such as 1-4, or both, such as 1-4,10 (page 45).');
  const names=c.eth?c.eth.map(p=>'eth'+p):[c.t+c.id],put=()=>L.forEach(v=>{S.vlan[v]??=[];S.vlan[v]=[...new Set([...S.vlan[v],...names])]}),cut=()=>L.forEach(v=>{if(S.vlan[v])S.vlan[v]=S.vlan[v].filter(x=>!names.includes(x))});
  const miss=L.filter(v=>!S.vlan[v]);
  if(add){if(miss.length)return n(`VLAN ${miss.join(', ')} does not exist here. Make it first with config vlan (page 38).`);put();if(c.eth)L.forEach(v=>o(`Add interface ethernet [${c.eth.map(p=>`'${p}'`).join(', ')}] to Vlan ${v}`));else n('The switch confirms that it was added. The manual does not print the text.');return}
  if(miss.length)return e('The current interface is not part of VLAN '+miss[0]);
  const q=c.eth?`Are you sure you want to remove interface ethernet [${c.eth.join(',')}] from vlan [${L.join(',')}]? [y/N]:`:c.t=='prs'?`Are you sure you want to delete interface protection switching ${c.id} from vlan ${L}? [y/N]`:`Are you sure you want to remove link aggregation interface ${c.id} from vlan ${L}? [y/N]`;
  return ask(q,()=>{cut();if(c.eth)o(`Interface ethernet [${c.eth.join(',')}] removed`);else n('The switch confirms that it was removed. The manual does not print the text.')})}
 /* protection switching */
 if(is(/^show interface protection[-_]switching(?: (\d+))?$/i)){const L=Object.keys(S.prs).filter(i=>!m[1]||i==m[1]);if(!L.length)return n('No protection switching here. The manual does not say what the switch answers.');o(col('Interface',12)+col('Status',21)+col('Primary',10)+'Secondary');L.forEach(i=>o(col('prs'+i,12)+col(S.prs[i][2]||'?',21)+col('eth'+S.prs[i][0],10)+'eth'+S.prs[i][1]));return}
 const busy=(p,skip)=>[...Object.entries(S.prs).filter(([i])=>'prs'+i!=skip).flatMap(([,q])=>q.slice(0,2)),...Object.entries(S.lag).filter(([i])=>'lag'+i!=skip).flatMap(([,q])=>q)].some(q=>same(q,p));
 if(is(/^(?:config|configure) interface protection[-_]switching (\d+)(?: (\S+) (\S+))?$/i)){if(!cf())return;const id=+m[1];if(id<1||id>2999)return n('The number must be from 1 to 2999 (page 51).');if(!m[2]){if(!S.prs[id])return e(`The interface protection_switching ${id} does not exist.`);S.cur={t:'prs',id};return n(`Next: add-to-vlan or remove-from-vlan (page 52).`)}
  return ports(m[2]+','+m[3],L=>{if(L.length!=2||L.some(p=>parseInt(p)<25))return n('Protection switching links two QSFP ports, from 25/1 to 30/4 (page 51).');const b=L.find(p=>busy(p,'prs'+id));if(b)return n(`Port ${b} is already in a protection switching or link aggregation here. A port cannot be in both (page 51).`);S.prs[id]=[...L,''];S.cur={t:'prs',id};o(`Configure protection switching prs${id} with eth${L[0]} and eth${L[1]}`,'Configuring interface protection switching '+id);n('Next: add-to-vlan and the VLAN number (page 52).')})}
 if(is(/^no interface protection[-_]switching (\d+)$/i)){if(!cf())return;const i=m[1];if(!S.prs[i])return e(`The interface protection_switching ${i} does not exist.`);return ask(`Are you sure you want to delete interface protection_switching ${i}? [y/N]`,()=>{delete S.prs[i];n('The switch confirms that it was deleted. The manual does not print the text (page 53).')})}
 if(is(/^clear interface protection[-_]switching$/i))return cf()&&ask('Are you sure you want to delete all interface protection_switching? [y/N]',()=>{S.prs={};o('All interface protection switching removed')});
 /* link aggregation */
 if(is(/^show interface link[-_]aggregation(?: (\d+))?$/i)){const L=Object.keys(S.lag).filter(i=>!m[1]||i==m[1]);if(!L.length)return n('No link aggregation here yet. Make one with configure interface link_aggregation 1 25/1,26/1 (page 54).');for(const i of L){o('lag'+i,['Ethernet','Interface','Speed','Mode','FEC','State','Failure'].map((h,j)=>col(h,[10,11,8,6,9,10,0][j])).join(''));S.lag[i].forEach((p,j)=>o(col(j+1,10)+col(p,11)+col('S100G',8)+col('KR4',6)+col('RS_FEC',9)+col(['LinkUp','LinkDown'][j]||'?',10)+'NoFailure'))}return n('Speed, state and the rest are the example values from page 54. The manual shows three more columns: Physical Used, TxSpeed and RxSpeed.')}
 if(is(/^(?:config|configure) interface link[-_]aggregation (\d+)(?: (\S+))?$/i)){if(!cf())return;const id=+m[1];if(id<1||id>2999)return n('The number must be from 1 to 2999 (page 55).');if(!m[2]){if(!S.lag[id])return n('This link aggregation does not exist here.');S.cur={t:'lag',id};return n('Next: add-to-vlan or remove-from-vlan (page 55).')}
  return ports(m[2],L=>{if(L.some(p=>parseInt(p)<25))return n('Only the QSFP ports can be joined, from 25/1 to 30/4 (page 55).');if(L.length<2||L.length>6)return n('You can join 2 to 6 ports (page 55).');if(!S.lag[id]&&Object.keys(S.lag).length>2)return n('The switch takes at most 3 link aggregations (page 55).');const b=L.find(p=>busy(p,'lag'+id));if(b)return n(`Port ${b} is already in a protection switching or link aggregation here. A port cannot be in both (page 55).`);S.lag[id]=L;S.cur={t:'lag',id};o(`Configure link aggregation lag${id} with eth${L[0]}`,'Configuring link aggregation interface '+id);n('Next: add-to-vlan and the VLAN number (page 55).')})}
 if(is(/^no interface link[-_]aggregation (\d+)$/i)){if(!cf())return;const i=m[1];if(!S.lag[i])return e("Can't Delete lag"+i);return ask(`Are you sure you want to remove link aggregation interface(s) ${i}? [y/N]`,()=>{delete S.lag[i];n('The switch confirms that it was deleted. The manual does not print the text (page 56).')})}
 if(is(/^clear interface link[-_]aggregation$/i))return cf()&&ask('Are you sure you want to remove all link aggregation interface(s)? [y/N]',()=>{S.lag={};o('All link aggregation interfaces removed')});
 /* routes */
 if(is(/^show route$/i)){o(col('From',12)+col('To',14)+col('Vlan',7)+'Interfaces');S.route.forEach(r=>o(col(r[0],12)+col(r[1],14)+col(r[2],7)+`['${r[3]}']`));return}
 if(is(/^(?:config|configure) route (\d+) (\S+) (\S+) (\S+)$/i)){S.route.push([m[2],m[3],m[1],m[4]]);return n('Route added here. The manual does not say what the switch answers (page 57).')}
 if(is(/^no route (\d+) (\S+) (\S+) (\S+)$/i)){if(!cf())return;const i=S.route.findIndex(r=>r[2]==m[1]&&r[0]==m[2]&&r[1]==m[3]&&same(r[3],m[4]));return ask('Are you sure you want to delete route? [y/N]',()=>{if(i<0)return n('There was no such route here. The manual does not say what the switch answers.');S.route.splice(i,1);n('The switch confirms that the route was deleted. The manual does not print the text (page 58).')})}
 if(is(/^no route --(source|destination|vlan|interfaces)=(\S+)$/i)){if(!cf())return;const c={source:0,destination:1,vlan:2,interfaces:3}[m[1].toLowerCase()],v=m[2];return ask('Are you sure you want to delete route? [y/N]',()=>{S.route=S.route.filter(r=>!same(r[c],v));n('The switch confirms that the routes were deleted. The manual does not print the text (page 58).')})}
 if(is(/^clear route$/i))return cf()&&ask('Are you sure you want to delete all route? [y/N]',()=>{S.route=[];o('All route removed')});
 /* configuration files */
 if(is(/^show config$/i))return o(...S.cfg),n('The manual names these files but does not picture the list (page 60).');
 if(is(/^(write|save startup-config)$/i))return o('Configuration running save as startup');
 if(is(/^write erase$/i))return ask('Are you sure you want to erase the startup configuration? [y/N]:',()=>o('Erasing startup configuration file.','Configuration read from disk','Configuration running save as startup'));
 if(is(/^save (\S+)$/i)){const f=m[1],w=()=>{if(!S.cfg.includes(f))S.cfg.push(f);o(`Configuration ${f} written to disk`);if(/^start/.test(f))n('A name that starts with "start" counts as a startup configuration (page 60).')};if(f.length>248)return n('A file name can have at most 248 characters (page 60).');return S.cfg.includes(f)?ask(`Are you sure you want to overwrite existing '${f}' file with this configuration ? [y/N]`,w):w()}
 const has=f=>S.cfg.includes(f)||(n(`There is no file ${f} here. The manual does not say what the switch answers.`),0);
 if(is(/^load (\S+)$/i))return has(m[1])&&(o(`Configuration ${m[1]} red from disk`),n('The manual prints the word "red" here. The new configuration replaces the running one (page 61). This practice copy keeps its example VLANs.'));
 if(is(/^delete (\S+)$/i)){const f=m[1];return has(f)&&ask(`Are you sure you want to delete the '${f}' configuration file? [y/N]:`,()=>{S.cfg=S.cfg.filter(x=>x!=f);o(`Configuration '${f}' deleted from disk.`)})}
 if(is(/^rename (\S+) (\S+)$/i))return has(m[1])&&(S.cfg=S.cfg.map(x=>x==m[1]?m[2]:x),o(`Configuration '${m[2]}' renamed on disk`));
 if(is(/^copy (\S+) (\S+)$/i))return has(m[1])&&(S.cfg.includes(m[2])||S.cfg.push(m[2]),o(`Configuration '${m[2]}' copied on disk.`));
 /* upgrade and logs */
 if(is(/^install( --no-reboot)? from(USB|FileSystem) (\S+)$/i)){if(/usb/i.test(m[2])&&!S.usb)return n('Put the USB key in first (page 31).');return n(m[1]?'The switch installs the package and does not restart by itself (page 31).':'The switch installs the package and restarts by itself. You have 30 seconds before it restarts (page 31).','The manual does not picture what appears on the screen.')}
 if(is(/^unmountUSB$/i))return n('You can now take the USB key out safely (page 31).');
 if(is(/^extractLogs toUSB$/i))return S.usb?n('The logs are now on the USB key, in a file named xhubLogs_<DateTime>.tar.gz (page 65).'):o('Extract logs Failed, No mounted usb stick');
 if(is(/^extractLogs toFileSystem$/i))return n('The logs are now in the folder /data/extractedLogs on the switch, in a file named xhubLogs_<DateTime>.tar.gz. The previous log file is removed (page 65).');
 n('The manual does not give this command, or not in this form. Pick one from the list below.');
}
/* topics: name, page, commands to tap */
const TOPICS={
 start:['Version, license and Configuration Mode',35,['show version','show license','configure']],
 mgmt:['Address and host name',36,['configure','management','address 192.168.1.20','hostname evsxhub','show management']],
 vlan:['VLANs',37,['show vlan','show vlan -p','configure','config vlan 30','no vlan 30','no vlan 1-5','clear vlan']],
 eth:['Ethernet ports: look',41,['configure','show interface ethernet 17','show interface ethernet 17-18 -c']],
 port:['Ethernet ports: set',43,['configure','configure interface ethernet 1 --speed 10G','configure interface ethernet 25/1 --speed 100G --mode KR4 --fec RS','no interface ethernet 1','clear interface ethernet']],
 assign:['Put a port in a VLAN',45,['configure','configure interface ethernet 1','add_to_vlan 20','remove_from_vlan 10','show vlan']],
 prs:['Protection switching',51,['configure','show interface protection-switching','no interface protection_switching 1','configure interface protection_switching 1 25/1 26/1','add-to-vlan 10','clear interface protection_switching']],
 lag:['Link aggregation',54,['configure','configure interface link_aggregation 1 27/1,28/1','add-to-vlan 10','show interface link-aggregation','no interface link_aggregation 1','clear interface link_aggregation']],
 route:['Multicast routes',57,['show route','configure route 10 10.0.0.1 239.1.1.1 eth1','configure','no route 10 10.0.0.1 239.1.1.1 eth1','no route --source=1.1.1.1','clear route']],
 conf:['Configuration files',60,['show config','save test','load XNet-VIA','rename test test2','copy test2 test3','delete test2','write','write erase']],
 inst:['Software upgrade',31,['install fromUSB xh5_update_package.bin','install --no-reboot fromUSB xh5_update_package.bin','install fromFileSystem xh5_update_package.bin','unmountUSB']],
 logs:['Log files',65,['extractLogs toFileSystem','extractLogs toUSB']]};
return {init,run,prompt,TOPICS};
})();
if(typeof module!='undefined')module.exports=XHC;
