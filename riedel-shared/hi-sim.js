/* Working copy of the hiPush setup page, after the two pictures in "Hardware Network Configuration" of the hi manual v3.1. Texts, order and colors follow the pictures; the logo is left out. */
{
const $=q=>document.querySelector(q),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S={mode:'Static',ip:'192.168.1.100',mask:'255.255.255.0',gw:'192.168.1.1',srv:'192.168.1.200',edit:false},E={};let say='';
const F=[['ip','IP Address:'],['mask','Network Mask:'],['gw','Default Gateway (optional):']];
document.head.insertAdjacentHTML('beforeend',`<style>*{box-sizing:border-box;min-width:0}body{margin:0;background:#1d1f22;color:#eef0f1;font:16px/1.4 Barlow,Arial,sans-serif}main{display:block}button,input{font:inherit;color:inherit}button{cursor:pointer;touch-action:manipulation}:focus-visible{outline:3px solid #8bc34a;outline-offset:2px}
.url{background:#2b2e32;padding:9px 14px;font-size:15px;color:#d5d8da;overflow-wrap:anywhere}.pg{background:#424242;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#fff}.hd{height:52px;background:linear-gradient(105deg,#2b2b2b 0 38%,#3b3b3b 38% 47%,#2a2627 47% 58%,#1f5306 58% 61%,#141414 61%);display:flex;align-items:center;padding:0 18px;font-size:19px}
.card{background:#616161;max-width:640px;margin:0 auto;padding:26px 30px;box-shadow:0 1px 6px #0007}.wrap{padding:14px}h2{font-size:28px;font-weight:400;margin:0 0 14px}h3{font-size:20px;font-weight:400;margin:24px 0 8px}p{margin:0;line-height:1.7}
.r{display:grid;grid-template-columns:1.25fr .95fr;gap:10px;padding:0 12px;min-height:40px;align-items:center}.ed .r{grid-template-columns:1.1fr .8fr 1.35fr}.r input[type=text]{width:100%;height:44px;background:none;border:0;border-bottom:1px solid #b5b5b5;padding:0 2px;font-size:16px}.md{display:flex;gap:18px}.md label{display:flex;gap:7px;align-items:center;min-height:44px;font-size:16px;cursor:pointer}.md input{accent-color:#8bc34a;width:18px;height:18px;margin:0}
.bt{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.bt button{min-height:44px;border:0;background:none;color:#a4dd62;padding:0 16px;border-radius:2px;text-transform:uppercase}.bt .s{background:#8bc34a;color:#24310f}.nt{padding:11px 14px;color:#c3c7ca;font-size:15px;line-height:1.45}
@media(max-width:560px){.card{padding:18px 14px}.r,.ed .r{padding:6px 0}.ed .r{grid-template-columns:1fr 1fr}.ed .r>.f{grid-column:1/3}h2{font-size:24px}}</style>`);
document.body.innerHTML='<main></main>';
const val=(k,l)=>`<div class="r"><span>${l}</span><span>${esc(S[k])||'&nbsp;'}</span>${S.edit?`<span class="f"><input type="text" data-f="${k}" value="${esc(E[k])}" aria-label="${l.replace(':','')}" spellcheck="false" autocomplete="off" maxlength="40"></span>`:''}</div>`;
function size(){parent.postMessage({sim:{h:$('main').offsetHeight+2,state:{...S}}},'*')}
function draw(){const e=S.edit;$('main').innerHTML=`<div class="url">http://${esc(S.ip)}:5015</div><div class="pg"><div class="hd">hiPush Setup</div><div class="wrap"><div class="card ${e?'ed':''}"><h2>hiPush ${e?'Edit':'Actual'} Setup</h2><p>This page is used to configure baseline settings for this hiPush panel. For operation settings please refer to the hi system this panel is connected to.</p><h3>IP Settings</h3>
<div class="r"><span>Network Mode:</span><span>${S.mode}</span>${e?`<span class="f md" role="radiogroup" aria-label="Network Mode">${['Static','DHCP'].map(m=>`<label><input type="radio" name="m" data-f="mode" value="${m}" ${E.mode==m?'checked':''}>${m}</label>`).join('')}</span>`:''}</div>${F.map(([k,l])=>val(k,l)).join('')}
<div class="r"><span>MAC:</span><span>80:1F:12:41:7B:EC</span></div><h3>System Settings</h3><p>Setup the address of the server this panel should listen to. If you are using a redundant cluster, please use the virtual IP address to avoid connection loss in a failover scenario.</p>${val('srv','Server Address:')}
<div class="bt">${e?'<button data-a="cancel">Cancel</button><button class="s" data-a="save">Save changes</button>':'<button data-a="edit">Edit</button>'}</div></div></div></div><p class="nt" aria-live="polite">${esc(say||(e?'Change the fields, then select Save changes.':'Select Edit to change the addresses.'))}</p>`;size()}
const act=a=>{say='';if(a=='edit'&&!S.edit){Object.assign(E,S);S.edit=true}
 if(a=='actual'||a=='cancel')S.edit=false;
 if(a=='save'&&S.edit){const was=S.ip;for(const k of ['mode','ip','mask','gw','srv'])S[k]=String(E[k]).trim();S.edit=false;say=S.mode=='DHCP'?'Saved. The manual advises a fixed address: hi recognizes the panel by its address.':S.ip!=was?'Saved. From now on you reach the panel at the new address. Enter the same address for its Node in hi.':'Saved.'}
 const m=/^field:(\w+)$/.exec(a);if(m){act('edit');draw();const q=$(`[data-f="${m[1]}"]`);q&&q.focus({preventScroll:true});return 1}};
document.addEventListener('input',e=>{const f=e.target.dataset.f;if(f)E[f]=e.target.value});
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;act(a);draw();$(a=='edit'?'[data-f=ip]':'[data-a=edit]')?.focus({preventScroll:true})});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.f){act('save');draw()}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(!g)return;let f=0;for(const a of [g.act,g.go])if(a)f=act(a)||f;if(!f)draw()});
new ResizeObserver(size).observe($('main'));document.fonts?.ready.then(size);draw();
}
