// Practice copy of the computer inside a FOR-A clip player: start screen, BIOS setup and the Windows dialogs that the manual shows. The device data is in data.js (const D).
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),pad=(n,l=2)=>String(n).padStart(l,'0');
const S={ph:'win',prot:true,boot:true,wins:[],done:{},msg:'',nameSet:D.name,name:D.name,ip:D.ip,mask:'255.255.255.0',gw:'',dns1:'',dns2:'',desc:'',keep:null,fmt:'1080/59.94i',gen:'bb',H:0,V:0,safe:true,lan:'LAN1'};
const mark=(...a)=>a.forEach(k=>S.done[k]=1);
const A={};                                   // actions, called by data-a="name:argument"
const btn=(a,t,o={})=>`<button class="b ${o.def?'def':''}" data-a="${a}" ${o.off?'disabled':''}>${t}</button>`;
const tw=()=>S.wins[S.wins.length-1],open=(w,...q)=>{S.wins.push(w);S.msg=q[0]||''},close=()=>{S.wins.pop();S.msg=''};
const box=(t,b,o={})=>`<section class="wn" style="max-width:${o.w||420}px" aria-label="${esc(t)}"><header><b>${esc(t)}</b>${o.x===0?'':`<button data-a="x" aria-label="Close">✕</button>`}</header><div class="bd">${b}</div></section>`;
/* ------------------------------------------------ genlock window */
const FM={'1080/59.94i':[-1100,1099,-562,562,'-14.83 to +14.81 μs','-16.67 to +16.67 ms',13.48,29.66],'1080/50i':[-1320,1319,-562,562,'-17.78 to +17.77 μs','-20.00 to +20.00 ms',13.47,35.56],'720/59.94p':[-825,824,-375,374,'-11.12 to +11.11 μs','-8.34 to +8.32 ms',13.48,22.24],'720/50p':[-990,989,-375,374,'-13.34 to +13.32 μs','-10.00 to +9.97 ms',13.47,26.67],'525/60':[-858,857,-262,262,'-31.78 to +31.74 μs','-16.65 to +16.65 ms',37.04,63.56],'625/50':[-864,863,-312,312,'-32.00 to +31.97 μs','-20.00 to +20.00 ms',37.04,64]};
const cl=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v)||0));
const W={
 mc:()=>box('MCServer',`<nav class="mb"><span>File</span><button data-a="mode" aria-expanded="${!!S.mode}">Mode</button><span>View</span><span>Help</span>${S.mode?`<button class="dd" data-a="vc">VIDEO CONFIG...</button>`:''}</nav><p class="fl"><span>Location Name</span><output class="in">Local Location</output></p><div class="ls"></div><p class="rt">${btn('init','Initialize')}${btn('x','Exit')}</p><small>MediaConcierge Server</small>`,{w:560}),
 vc:()=>{const f=FM[S.t.fmt],r=(k,i,n)=>`<div class="ph"><label for="r${k}">${n}</label><button data-a="ph:${k}-" aria-label="${n} down">◄</button><input type="range" id="r${k}" data-i="${k}" min="${f[i]}" max="${f[i+1]}" value="${S.t[k]}"><button data-a="ph:${k}+" aria-label="${n} up">►</button><input type="number" data-i="${k}" min="${f[i]}" max="${f[i+1]}" value="${S.t[k]}" aria-label="${n} value"></div>`;
  return box('VIDEO CONFIG',`<div class="ph"><label for="tf">TV Format:</label><select id="tf" data-i="fmt">${Object.keys(FM).map(x=>`<option ${x==S.t.fmt?'selected':''}>${x}</option>`).join('')}</select>${btn('file','File Select...')}</div><div class="ph"><span>Genlock Format:</span><label class="ck"><input type="checkbox" data-i="bb" ${S.t.gen=='bb'?'checked':''}>B.B.</label><label class="ck"><input type="checkbox" data-i="tri" ${S.t.gen=='tri'?'checked':''}>TRI</label></div>${r('H',0,'H(clock) Phase:')}${r('V',2,'V(line) Phase:')}<p class="sp">${btn('vcok','OK',{def:1})}${btn('x','Cancel')}</p>`,{w:560})+`<p class="nt" id="rg">${rng()}</p>`},
 /* write protection */
 cmd1:()=>box('Command Prompt',`<pre class="cm">${S.dir=='off'?`***************************************************************
The write-protection (EWF) for the boot drive(C:) is set to enable.
The any driver cannot install when write-protection is enabled.
***************************************************************
Press any key to continue . . .`:`Press any key to continue . . .`}</pre>`,{w:640,x:0})+`<p class="rt k">${btn('any','Press any key',{def:1})}</p>`,
 cmd2:()=>{const on=S.dir=='on';return box('Command Prompt',`<pre class="cm">${on?'':'** Enabling overlay\n\n'}Protected Volume Configuration
${on?'':`  Type            ${esc(D.ewf[0])}
  State           ${D.ewf[1]}
`}  <mark>Boot Command    ${on?'ENABLE':'DISABLE'}</mark>
${on?'':`    Param1        0
    Param2        0
  Persistent Data ''  ''
  Volume ID       XX XX XX XX XX XX XX XX XX XX XX XX XX XX XX XX
  Device Name     ''\\Device\\HarddiskVolume1'' [C: ]
  Max Levels      1
  Clump Size      512
  Current Level   N/A

  Memory used for data 0 bytes
  Memory used for mapping 0 bytes

***************************************************************
The write-protection for the boot drive was set to disable.
It is reflected in the next boot. Please restart the Windows.
***************************************************************
`}Press any key to continue . . .</pre>`,{w:640,x:0})+`<p class="rt k">${btn('any','Press any key',{def:1})}</p>`},
 folder:()=>box('D:\\forawork',`<p class="ic">${btn('ewf:off','ewf_disable.bat')}${btn('ewf:on','ewf_enable.bat')}</p>`,{w:420}),
 /* computer name */
 sys:()=>box('System Properties',`<p class="tb">${D.systabs.map(t=>`<span ${t=='Computer Name'?'class="on"':''}>${t}</span>`).join('')}</p><p>Windows uses the following information to identify your computer on the network.</p><p class="fl"><label for="ds">Computer description:</label><input id="ds" data-i="desc" value="${esc(S.desc)}"></p><small>For example: "Kitchen Computer" or "Mary's Computer".</small><p class="fl"><span>Full computer name:</span><b>${esc(S.name)}</b></p><p class="fl"><span>Workgroup:</span><b>WORKGROUP</b></p>${S.pend?`<p>⚠ ${D.xp?'Changes will take effect after you restart this computer.':'Changes will take effect after you restart this computer.'}</p>`:''}<p class="fl"><span>${D.xp?'To use the Network Identification Wizard to join a domain and create a local user account, click Network ID.':'To use a wizard to join a domain or workgroup, click Network ID.'}</span>${btn('nid',D.xp?'Network ID':'Network ID...')}</p><p class="fl"><span>${D.xp?'To rename this computer or join a domain, click Change.':'To rename this computer or change its domain or workgroup, click Change.'}</span>${btn('chg','Change...')}</p><p class="rt">${btn('sysok','OK',{def:1})}${btn('x','Cancel')}${btn('','Apply',{off:1})}</p>`),
 chg:()=>box(D.xp?'Computer Name Changes':'Computer Name/Domain Changes',`<p>You can change the name and the membership of this computer. ${D.xp?'Changes may affect access to network resources.':'Changes might affect access to network resources.'}</p><p><label for="cn">Computer name:</label><input id="cn" data-i="cn" value="${esc(S.cn)}" maxlength="15"></p><p>Full computer name:<br>${esc(S.cn)}</p><p class="rt">${btn('more','More...')}</p><fieldset><legend>Member of</legend><label class="ck"><input type="radio" disabled>Domain:</label><label class="ck"><input type="radio" checked disabled>Workgroup:</label><output class="in">WORKGROUP</output></fieldset><p class="rt">${btn('chgok','OK',{def:1,off:S.cn==S.name||!S.cn})}${btn('x','Cancel')}</p>`),
 cinfo:()=>D.xp?box('Computer Name Changes','<p>ⓘ You must restart this computer for the changes to take effect.</p><p class="ct">'+btn('cinfo','OK',{def:1})+'</p>'):box('Computer Name/Domain Changes','<p>ⓘ <b>You must restart your computer to apply these changes</b></p><p>Before restarting, save any open files and close all programs.</p><p class="rt">'+btn('cinfo','OK',{def:1})+'</p>'),
 rst:()=>D.xp?box('System Settings Change','<p>❔ You must restart your computer before the new settings will take effect.</p><p>Do you want to restart your computer now?</p><p class="ct">'+btn('rst:y','Yes',{def:1})+btn('rst:n','No')+'</p>'):box('Microsoft Windows','<p><b>You must restart your computer to apply these changes</b></p><p>Before restarting, save any open files and close all programs.</p><p class="rt">'+btn('rst:y','Restart Now',{def:1})+btn('rst:n','Restart Later')+'</p>'),
 /* network */
 net7:()=>box('Network',`<p>${btn('nc','Change adapter settings')}</p><p class="q">The manual names this step but shows no picture of the window.</p>`),
 nc:()=>box('Network Connections',`<p>${D.xp?'LAN or High-Speed Internet':'Control Panel ▸ Network and Internet ▸ Network Connections'}</p><p class="ic">${(D.xp?['LAN2','LAN1']:['LAN1','LAN2']).map(x=>btn('lan:'+x,x)).join('')}</p>${S.ctx=='lan'?`<div class="cx"><span>Disable</span><span>Status</span><span>${D.xp?'Repair':'Diagnose'}</span><hr><span>Bridge Connections</span><hr><span>Create Shortcut</span><span>Delete</span><span>Rename</span><hr>${btn('lp','Properties')}</div>`:''}`,{w:480}),
 lp:()=>box(S.lan+' Properties',`<p class="tb">${D.lantabs.map((t,i)=>`<span ${i?'':'class="on"'}>${t}</span>`).join('')}</p><p>Connect using:</p><p class="fl"><output class="in">${D.nic}</output>${btn('cfg','Configure...')}</p><p>This connection uses the following items:</p><ul class="li">${D.items.map(([n,c,t])=>`<li>${c?'☑':'☐'} ${t?`<button data-a="tcp">${n}</button>`:n}</li>`).join('')}</ul><p class="sp">${btn('inst','Install...')}${btn('','Uninstall',{off:1})}${btn('tcp','Properties')}</p><fieldset><legend>Description</legend>Transmission Control Protocol/Internet Protocol. The default wide area network protocol that provides communication across diverse interconnected networks.</fieldset><p class="rt">${btn('lpok','OK',{def:1})}${btn('x','Cancel')}</p>`),
 tcp:()=>{const f=(k,n)=>`<p class="fl"><label for="${k}">${n}</label><input id="${k}" data-i="${k}" value="${esc(S.t[k])}" inputmode="decimal" autocomplete="off"></p>`;return box(D.tcp+' Properties',`<p class="tb"><span class="on">General</span></p><p>You can get IP settings assigned automatically if your network supports this capability. Otherwise, you need to ask your network administrator for the appropriate IP settings.</p><label class="ck"><input type="radio" name="au" data-i="auto" ${S.t.auto?'checked':''}>Obtain an IP address automatically</label><label class="ck"><input type="radio" name="au" data-i="man" ${S.t.auto?'':'checked'}>Use the following IP address:</label>${S.t.auto?'':f('ip','IP address:')+f('mask','Subnet mask:')+f('gw','Default gateway:')}<p><b>Use the following DNS server addresses:</b></p>${f('dns1','Preferred DNS server:')+f('dns2','Alternate DNS server:')}<p class="rt">${btn('tcpok','OK',{def:1})}${btn('x','Cancel')}</p>`)}
};
const rng=()=>{const f=FM[S.t.fmt],s=(v,u,n)=>{const q=v*u/1000;return (q<0?'-':'+')+Math.abs(q).toFixed(2)+n};return `${S.t.fmt}: H ${f[0]} to +${f[1]} (${f[4]}), V ${f[2]} to +${f[3]} lines (${f[5]}). Now H ${s(S.t.H,f[6],' μs')}, V ${s(S.t.V,f[7],' ms')}.`};
const nm=t=>S.msg=t+' The manual doesn’t explain this.';
Object.assign(A,{
 x:()=>close(),mode:()=>{S.mode=!S.mode},init:()=>nm('Initialize.'),file:()=>nm('File Select.'),nid:()=>nm('Network ID.'),more:()=>nm('More.'),cfg:()=>nm('Configure.'),inst:()=>{S.msg='Other drivers are installed here in the same way, with write protection off (page '+D.p.ip2+').'},
 mc:()=>{open('mc');S.mode=false;mark('g1')},vc:()=>{S.mode=false;S.t={fmt:S.fmt,gen:S.gen,H:S.H,V:S.V};open('vc');mark('g2')},
 ph:a=>{const f=FM[S.t.fmt],k=a[0],i=k=='H'?0:2;S.t[k]=cl(S.t[k]+(a[1]=='+'?1:-1),f[i],f[i+1])},
 vcok:()=>{Object.assign(S,S.t);close();mark('g5');S.msg=`Applied: ${S.fmt}, ${S.gen=='bb'?'B.B.':'TRI'}, H ${S.H}, V ${S.V}.`},
 folder:()=>open('folder'),ewf:a=>{S.dir=a;open('cmd1');mark(a=='off'?'e2':'f1');if(a=='on')S.msg='The manual doesn’t show the text of this window.'},
 any:()=>{if(tw()=='cmd1'){S.wins.pop();S.wins.push('cmd2');mark(S.dir=='off'?'e3':'f2');S.msg=`Check that Boot Command says ${S.dir=='off'?'DISABLE':'ENABLE'}.`}else{S.boot=S.dir=='on';mark(S.dir=='off'?'e4':'f3');restart()}},
 pc:()=>{S.ctx=S.ctx=='pc'?0:'pc'},sys:()=>{S.ctx=0;open('sys');mark('n1')},chg:()=>{S.cn=S.name;open('chg');mark('n2')},
 chgok:()=>{if(!/^[A-Za-z0-9-]+$/.test(S.cn)){S.msg='Use only letters, digits and hyphens in the name.';return}hold();S.name=S.cn;S.pend=1;S.wins.pop();open('cinfo');mark('n3')},cinfo:()=>{close();mark('n4')},sysok:()=>{close();if(S.pend){open('rst');mark('n5')}},
 rst:a=>{close();if(a=='y'){mark('n6');restart()}else S.msg='Restart later, when all settings are done.'},
 np:()=>{S.ctx=S.ctx=='np'?0:'np'},net:()=>{S.ctx=0;open(D.xp?'nc':'net7');mark('i1')},nc:()=>{open('nc');mark('i1')},lan:a=>{S.lan=a;S.ctx='lan'},lp:()=>{S.ctx=0;open('lp');mark('i2')},
 tcp:()=>{S.t={auto:S.auto||0,ip:S.ip,mask:S.mask,gw:S.gw,dns1:S.dns1,dns2:S.dns2};open('tcp');mark('i3')},
 tcpok:()=>{const ok=v=>/^(\d{1,3})(\.\d{1,3}){3}$/.test(v)&&v.split('.').every(x=>+x<256);for(const [k,n,q] of [['ip','IP address',!S.t.auto],['mask','subnet mask',!S.t.auto],['gw','default gateway'],['dns1','DNS server'],['dns2','DNS server']])if((q||S.t[k])&&!ok(S.t[k])){S.msg='Enter the '+n+' as four numbers from 0 to 255, with dots.';return}hold();Object.assign(S,S.t);close();mark('i4');warnP()},
 lpok:()=>{close();mark('i5');warnP()},
 down:()=>{S.wins=[];S.ph='off';S.safe=true;S.ctx=0;S.msg='Windows is shut down. You can switch the unit off and on again.'},
 on:()=>{if(S.ph!='off')return;begin()},off:()=>{if(S.ph=='off')return;const bad=!S.prot&&S.ph=='win';S.ph='off';S.wins=[];S.ctx=0;S.pop=S.cf=0;S.msg=bad?`Careful: write protection was off and Windows was still running. This can damage data (page ${D.p.dmg}). Use Shut down first.`:`Wait at least ${D.wait} seconds before you turn the unit on again (page ${D.p.pw}).`},
 bat:()=>{S.ph='post';S.wins=[];S.ctx=0;S.msg=D.postNote},
 go:()=>{S.ph='win';S.msg='Windows starts, and so do the listed programs. Close them before you change settings.'}
});
const hold=()=>{if(S.prot&&!S.keep)S.keep={name:S.name,ip:S.ip,mask:S.mask,gw:S.gw,dns1:S.dns1,dns2:S.dns2,auto:S.auto||0}},warnP=()=>{if(S.prot)S.msg=`Write protection is still on. The manual says to turn it off first (page ${D.p.ewf}).`};
const begin=()=>{const l=S.prot&&S.keep;if(l)Object.assign(S,S.keep);S.keep=null;S.prot=S.boot;S.pend=0;S.wins=[];S.ctx=0;S.ph=D.splash?'post':'win';S.msg=l?`Write protection was on, so this copy went back to the old settings. Turn it off first (page ${D.p.ewf}).`:S.ph=='post'?D.postNote:'Windows starts. Write protection is '+(S.prot?'on':'off')+'.'},restart=()=>{begin();if(S.ph=='post'){S.ph='win';if(S.msg==D.postNote)S.msg='Windows has restarted. Write protection is '+(S.prot?'on':'off')+'.'}else S.msg=S.msg.replace('Windows starts','Windows has restarted')};
/* ------------------------------------------------ BIOS */
const B={tab:0,sub:[],cur:0,f:0,buf:'',v:{...D.bios.v},d:[...D.bios.d],t:[...D.bios.t],ord:[...(D.bios.ord||[])]};
const page=()=>{const s=B.sub[B.sub.length-1];return s?D.bios.subs[s]:D.bios.tabs[B.tab]};
const rows=()=>{const p=page();return p.ord?[['h',p.ord],...B.ord.map((x,i)=>['o',x,i])]:p.rows||[]};
const sel=()=>rows().filter(r=>'vsxodt'.includes(r[0])&&r[0]!='h'),cur=()=>sel()[B.cur];
const wk=()=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(Date.UTC(B.d[2],B.d[0]-1,B.d[1])).getUTCDay()];
const enterTo=(tab,sub=[],cu=0)=>{S.ph='bios';S.wins=[];S.ctx=0;B.tab=tab;B.sub=sub;B.cur=cu;B.f=0;B.buf='';S.pop=0;S.cf=0;S.msg=''};
const saveB=()=>{if(D.bios.d3&&0)0;S.ph='win';S.cf=0;mark('b9');S.msg='The settings are saved and the unit restarts.'};
const field=()=>{const r=cur();return r&&(r[0]=='d'||r[0]=='t')?r[0]:0};
const commit=()=>{const k=field();if(!k)return;if(B.buf!==''){const n=+B.buf,L=k=='t'?[[0,23],[0,59],[0,59]]:[[1,12],[1,new Date(Date.UTC(B.d[2],B.d[0],0)).getUTCDate()],[1980,2099]],[a,b]=L[B.f];if(n<a||n>b){S.msg=`Enter ${a} to ${b}.`;B.buf='';return}(k=='t'?B.t:B.d)[B.f]=n;if(k=='d'){const m=new Date(Date.UTC(B.d[2],B.d[0],0)).getUTCDate();if(B.d[1]>m)B.d[1]=m}mark(k=='t'?'b1':'b2');S.msg=''}B.buf='';B.f=(B.f+1)%3};
const setV=(k,v)=>{B.v[k]=v;S.pop=0;if(k=='b1')S.msg='The manual doesn’t show what 2nd Boot Device says after this change.';chkB()};
const chkB=()=>{for(const [m,q] of D.bios.need)if(q(B))mark(m);else delete S.done[m]};
const key=k=>{if(S.ph=='post'){if(k==D.fkey){enterTo(0);chkB();mark('b0')}else if(k=='F2'&&D.xp){A.go();S.msg='The unit goes on with default values. The manual asks for F1.'}return}
 if(S.ph=='win'){if(['cmd1','cmd2'].includes(tw()))A.any();else if(k=='Escape'&&tw())close();return}
 if(S.ph!='bios')return;S.msg='';
 if(S.cf){if(k=='ArrowLeft'||k=='ArrowRight')S.cf=3-S.cf;else if(k=='Enter')S.cf==1?saveB():S.cf=0;else if(k=='Escape')S.cf=0;return}
 if(S.pop){const o=S.pop.o;if(k=='ArrowDown')S.pop.i=(S.pop.i+1)%o.length;else if(k=='ArrowUp')S.pop.i=(S.pop.i+o.length-1)%o.length;else if(k=='Enter'){const r=S.pop.k;mark('s'+r);setV(r,o[S.pop.i])}else if(k=='Escape')S.pop=0;return}
 const r=cur(),n=sel().length;
 if(/^\d$/.test(k)){const f=field();if(f){const l=f=='d'&&B.f==2?4:2;B.buf=(B.buf+k).slice(-l)}return}
 if(k=='ArrowDown'||k=='ArrowUp'){if(n)B.cur=(B.cur+(k=='ArrowDown'?1:n-1))%n;B.f=0;B.buf=''}
 else if(k=='ArrowLeft'||k=='ArrowRight'){if(field()&&0)0;else if(B.sub.length)S.msg='Press Esc to go back to the menu bar.';else{const m=D.bios.tabs.length;B.tab=(B.tab+(k=='ArrowRight'?1:m-1))%m;B.cur=0;B.f=0;B.buf=''}}
 else if(k=='Tab'&&field()){B.f=(B.f+1)%3;B.buf=''}
 else if(k=='Enter'&&r){if(r[0]=='s'){B.sub.push(r[2]);B.back=[...(B.back||[]),B.cur];B.cur=page().first||0}else if(r[0]=='x')S.msg='The manual doesn’t show this page.';else if(field())commit();else if(r[0]=='v')r[3]?S.pop={k:r[2],o:r[3],i:Math.max(0,r[3].indexOf(B.v[r[2]]))}:S.msg='The manual doesn’t explain this setting.'}
 else if((k=='+'||k=='-')&&r){if(r[0]=='o'){const i=B.cur,j=i+(k=='+'?-1:1);if(j>=0&&j<B.ord.length){[B.ord[i],B.ord[j]]=[B.ord[j],B.ord[i]];B.cur=j;chkB()}}else if(field()){const a=field()=='t'?B.t:B.d,L=field()=='t'?[[0,23],[0,59],[0,59]]:[[1,12],[1,new Date(Date.UTC(B.d[2],B.d[0],0)).getUTCDate()],[1980,2099]],[p,q]=L[B.f];a[B.f]=(a[B.f]-p+(k=='+'?1:q-p))%(q-p+1)+p;const m=new Date(Date.UTC(B.d[2],B.d[0],0)).getUTCDate();if(B.d[1]>m)B.d[1]=m;B.buf='';mark(field()=='t'?'b1':'b2')}else if(r[0]=='v'&&r[3]){const o=r[3];if(o.length<2){S.msg=`The manual only names ${o[0]}.`;mark('s'+r[2]);chkB()}else setV(r[2],o[(o.indexOf(B.v[r[2]])+(k=='+'?1:o.length-1))%o.length])}}
 else if(k=='Escape'){if(B.sub.length){B.sub.pop();B.cur=(B.back||[]).pop()||0}else S.msg='Press F10 to save and leave.'}
 else if(k=='F10')S.cf=1;else if(k=='F1'||k=='F9')S.msg='The manual doesn’t show what comes after '+k+'.'};
A.key=k=>key(k);A.row=i=>{if(S.pop||S.cf)return;if(+i==B.cur)key(field()?'Tab':'Enter');else{B.cur=+i;B.f=0;B.buf='';S.msg=''}};A.opt=i=>{S.pop.i=+i;key('Enter')};A.cf=i=>{S.cf=+i;key('Enter')};A.tab=i=>{if(!S.pop&&!S.cf)enterTo(+i)};
const bios=()=>{const p=page(),R=rows();let n=-1;const tm=(a,s,l)=>a.map((x,i)=>{const on=field()==l&&B.f==i;return `<i ${on?'class="f"':''}>${on&&B.buf!==''?B.buf.padStart(i==2&&l=='d'?4:2,' ').replace(/ /g,'_'):pad(x,i==2&&l=='d'?4:2)}</i>`}).join(s);
 const h=R.map(r=>{const q='vsxodt'.includes(r[0]),c=q&&++n==B.cur;if(q){const v=r[0]=='v'?`[${c?`<u>${esc(B.v[r[2]])}</u>`:esc(B.v[r[2]])}]`:r[0]=='d'?`[${D.xp?wk()+' ':''}${tm(B.d,'/','d')}]`:r[0]=='t'?`[${tm(B.t,':','t')}]`:'';const l=r[0]=='s'||r[0]=='x'?'▸ '+r[1]:r[0]=='o'?`${r[2]+1}. ${r[1]}`:r[1];return `<button class="br ${c?'c':''}" data-a="row:${n}" ${c?'aria-current="true"':''}><span>${esc(l)}</span><span>${v}</span></button>`}return r[0]=='-'?'<br>':`<p class="${r[0]}"><span>${esc(r[1])}</span><span>${esc(r[2]||'')}</span></p>`}).join('')||'<p class="q">The manual doesn’t show this page.</p>';
 const cr=cur(),hp=(cr&&(cr[0]=='o'?p.help:cr[cr[0]=='v'?4:cr[0]=='s'?3:2]))||'';
 return `<div class="bi ${D.xp?'ami':'phx'}"><div class="bt">${D.bios.title}</div><nav>${D.bios.tabs.map((t,i)=>`<button data-a="tab:${i}" class="${i==B.tab?'on':''}" ${B.sub.length&&i!=B.tab?'style="visibility:hidden"':''}>${t.n}</button>`).join('')}</nav><div class="bc"><div class="bl">${p.t?`<p class="tt">${p.t}</p>`:''}${h}</div><aside>${D.xp?'':'<p class="tt">Item Specific Help</p>'}<p>${esc(hp)}</p><p class="ky">${D.xp?'← Select Screen<br>↑↓ Select Item<br>+- Change<br>F10 Save and Exit<br>ESC Exit':''}</p></aside></div><div class="bf">${D.bios.foot}</div>
 ${S.pop?`<div class="pp" role="dialog" aria-label="Options"><p>Options</p>${S.pop.o.map((o,i)=>`<button data-a="opt:${i}" class="${i==S.pop.i?'on':''}">${esc(o)}</button>`).join('')}</div>`:''}${S.cf?`<div class="pp cf" role="dialog" aria-label="Save"><p>${D.xp?'Save the settings and exit?':'Setup Confirmation'}</p>${D.xp?'':'<p>Save configuration changes and exit now?</p>'}<div><button data-a="cf:1" class="${S.cf==1?'on':''}">[Yes]</button><button data-a="cf:2" class="${S.cf==2?'on':''}">[No]</button></div></div>`:''}</div>`};
/* ------------------------------------------------ whole screen */
const desk=()=>{const m=(a,n,ac)=>`<div class="di"><button data-a="${a}">${n}</button>${S.ctx&&S.ctx==a?`<div class="cx">${btn(ac,'Properties')}</div>`:''}</div>`;return `<div class="dk"><div class="ds">${D.xp?`<div class="di"><button data-a="mc">MCServer</button></div>`:''}${m('pc',D.xp?'My Computer':'Computer','sys')}${m('np',D.xp?'My Network Places':'Network','net')}<div class="di"><button data-a="folder">D:\\forawork</button></div><div class="di"><button data-a="down">Shut down</button></div></div><div class="wa">${tw()?W[tw()]():''}</div></div>`};
const draw=()=>{const act=document.activeElement,id=act&&act.id,a=act&&act.dataset&&act.dataset.a;
 $('#st').innerHTML=S.ph=='off'?'<div class="bk"><p>The unit is off.</p></div>':S.ph=='post'?`<div class="bk">${D.post}</div>`:S.ph=='bios'?bios():desk();
 $('#pw').innerHTML=(S.ph=='off'?btn('on','Turn on',{def:1}):btn('off','Turn off'))+btn('bat',D.batt)+(S.ph=='post'&&!D.xp?btn('go','Go on to Windows'):'')+`<span class="wp ${S.prot?'':'w'}">Write protection of drive C: <b>${S.prot?'on':'off'}</b></span>`;
 const K=S.ph=='bios'?[['ArrowLeft','←'],['ArrowRight','→'],['ArrowUp','↑'],['ArrowDown','↓'],['Enter','Enter'],['Escape','Esc'],['-','-'],['+','+'],['F10','F10'],...(field()&&!S.pop&&!S.cf?[...'0123456789'].map(x=>[x,x]):[])]:S.ph=='post'?[[D.fkey,D.fkey]]:[];
 $('#ks').innerHTML=K.map(([k,n])=>`<button data-a="key:${k}">${n}</button>`).join('');$('#ks').hidden=!K.length;
 $('#ms').textContent=S.msg||'';
 $('#tk').innerHTML=D.steps.map(([t,p,L,g])=>`<details ${S.op==t?'open':''} data-t="${esc(t)}"><summary>${t} <em>${L.filter(x=>S.done[x[0]]).length}/${L.length}</em></summary><ol>${L.map(x=>`<li class="${S.done[x[0]]?'ok':''}">${x[1]}</li>`).join('')}</ol><p><button data-a="jump:${g}">Open this part</button> <a href="${D.pdf}#page=${p+D.off}" target="_blank" rel="noopener">Manual p. ${p}</a></p></details>`).join('');
 if(id&&$('#'+id))$('#'+id).focus({preventScroll:true});else if(a){const e=[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a==a);e&&e.focus({preventScroll:true})}
 post()};
const post=()=>parent!=window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{mbp:{on:S.ph!='off'}}}},'*');
const jump=g=>{const [a,b]=g.split(':');S.ctx=0;S.mode=false;S.msg='';if(a=='bios'){if(!b)A.bat();else{enterTo(Math.max(0,D.bios.tabs.findIndex(t=>t.id==b)));chkB();mark('b0')}S.op=D.steps.find(s=>s[3]=='bios')[0];return}
 S.ph='win';S.wins=[];S.pop=S.cf=0;const w={desk:[],mc:['mc'],vc:['mc','vc'],ewf:['folder'],name:['sys'],nc:['nc']}[a]||[];if(a=='vc')S.t={fmt:S.fmt,gen:S.gen,H:S.H,V:S.V};S.wins=w;const s=D.steps.find(s=>s[3]==a||(a=='mc'&&s[3]=='vc'));if(s)S.op=s[0];if(a=='mc')mark('g1');if(a=='vc')mark('g1','g2');if(a=='name')mark('n1');if(a=='nc')mark('i1')};
A.jump=g=>jump(g);
const run=s=>{const i=s.indexOf(':'),a=i<0?s:s.slice(0,i);A[a]&&A[a](i<0?'':s.slice(i+1));draw()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&b.dataset.a)run(b.dataset.a)});
document.addEventListener('toggle',e=>{const t=e.target.dataset&&e.target.dataset.t;if(t){if(e.target.open)S.op=t;else if(S.op==t)S.op='';post()}},true);
const inp=(e,fin)=>{const i=e.target.dataset&&e.target.dataset.i;if(!i)return;const v=e.target.value;
 if(i=='fmt'){S.t.fmt=v;const f=FM[v];S.t.H=cl(S.t.H,f[0],f[1]);S.t.V=cl(S.t.V,f[2],f[3]);mark('g3');draw()}
 else if(i=='bb'||i=='tri'){S.t.gen=i;mark('g3');draw()}
 else if(i=='H'||i=='V'){const f=FM[S.t.fmt],k=i=='H'?0:2;if(!fin&&e.target.type=='number'&&!/^-?\d+$/.test(v))return;S.t[i]=cl(v,f[k],f[k+1]);mark('g4');if(fin)draw();else{for(const x of document.querySelectorAll(`[data-i=${i}]`))if(x!=e.target)x.value=S.t[i];$('#rg').textContent=rng()}}
 else if(i=='auto'||i=='man'){S.t.auto=i=='auto'?1:0;draw()}
 else if(i=='cn'){S.cn=v.trim();if(fin)draw();else{const o=document.querySelector('[data-a=chgok]');o.disabled=S.cn==S.name||!S.cn}}
 else if(i=='desc')S.desc=v;else if(S.t)S.t[i]=v.trim()};
document.addEventListener('input',e=>{if(e.target.tagName!='SELECT'&&!['checkbox','radio'].includes(e.target.type))inp(e,false)});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.i=='cn'){S.cn=t.value.trim();return}if(t.dataset.i=='H'||t.dataset.i=='V'){inp(e,false);const f=FM[S.t.fmt],k=t.dataset.i=='H'?0:2;S.t[t.dataset.i]=cl(t.value,f[k],f[k+1]);t.value=S.t[t.dataset.i];return}inp(e,true)});
document.addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(S.ph=='win'&&!['cmd1','cmd2'].includes(tw())&&k!='Escape')return;if(S.ph=='off')return;const onB=e.target.tagName=='BUTTON'||e.target.tagName=='SUMMARY'||e.target.tagName=='A';if(onB&&(k=='Enter'||k==' ')&&!e.target.classList.contains('br'))return;if(k=='Tab'||k=='Shift')return;if(e.target.closest&&e.target.closest('#tk'))return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Escape','+','-','F1','F2','F9','F10',' '].includes(k)||/^\d$/.test(k)||S.ph=='win'){e.preventDefault();key(k);draw();const c=document.querySelector('.br.c');c&&S.ph=='bios'&&c.focus({preventScroll:true})}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g||e.source!==parent)return;if(g.go){jump(g.go);draw()}if(g.act)run(g.act)});
addEventListener('resize',post);
S.op=D.steps[0][0];draw();
