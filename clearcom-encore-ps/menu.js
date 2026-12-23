/* Working copy of the PS-702 and PS-704 panels. What each switch and light does follows the two manuals; nothing here is measured. */
const $=q=>document.querySelector(q),four=location.hash=='#ps704',CH=four?['A','B','C','D']:['A','B'],each=v=>Object.fromEntries(CH.map(c=>[c,v]));
const s={pwr:1,pg:each(0),ov:each(0),n:each(0),tm:each(1),link:0,tone:0,sel:0};let cur='panel',msg='',tm=[];
/* recent shorts and the seconds until power comes back (Figure 1-1 in both manuals) */
const RT=[[2,.5],[4,2],[6,4],[10,7],[14,14],[20,20]],wait=n=>(RT.find(r=>n<=r[0])||RT[5])[1];
const PAGES=[['panel','Front panel'],['fault','Short circuits'],['term','Termination']];
const INFO={panel:'Press the switches. The table shows what each channel hears.',fault:'Make a short circuit on a channel and see what the light does.',term:'Each channel in the whole intercom system needs one termination, and only one.'};
const L=(c,t,f='')=>`<div class="r"><i class="l ${c} ${c?f:''}"></i><span>${t}</span></div>`,Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`;
const lamp=c=>L(s.pwr&&s.ov[c]?'r1':'','Overload',s.ov[c]==2?'fl':'');
/* what is fed into one channel */
const own=c=>[s.pg[c]?'program sound':'',s.tone&&!s.pg[c]?'test tone (440 Hz)':''].filter(Boolean);
const hears=c=>{if(!s.pwr)return 'Nothing: the power is off.';if(s.ov[c]==2)return 'Nothing: this channel has no power.';const o=[...new Set((s.link?CH:[c]).flatMap(own))];return (s.link?'Everybody on A and B':'Everybody on channel '+c)+(o.length?', plus the '+o.join(' and the '):'')+'.'};
const P={
 panel:()=>`<div class="c">${Bt('pwr','Power switch',s.pwr)}${L(s.pwr?'g1':'','Power')}</div><div class="g">${CH.map(c=>`<div class="x"><b>Channel ${c}</b>${Bt('pg'+c,'Program: '+(s.pg[c]?'On':'Off'),s.pg[c])}${lamp(c)}</div>`).join('')}</div>${four?'':`<div class="g"><div class="x"><b>A-B Link</b>${Bt('link',s.link?'On':'Off',s.link)}${L(s.pwr&&s.link?'a1':'','Link Indicator')}</div><div class="x"><b>Test Tone</b>${Bt('tone',s.tone?'On':'Off',s.tone)}</div><div class="x"><b>Intercom, Select</b>${Bt('sel',s.sel?'B':'A')}</div></div>`}`,
 fault:()=>`<div class="g">${CH.map(c=>`<div class="x"><b>Channel ${c}</b>${lamp(c)}${Bt('sh'+c,s.ov[c]?'Remove the short circuit':'Short circuit')}</div>`).join('')}</div>`,
 term:()=>`<div class="g">${CH.map(c=>`<div class="x"><b>TERM ${c}</b>${Bt('tm'+c,s.tm[c]?'ON':'OFF',s.tm[c])}</div>`).join('')}</div>`};
const O={
 panel:()=>CH.map(c=>`<div class="s"><span><b>Heard on channel ${c}</b><br><small>${hears(c)}</small></span></div>`).join('')+(four?'':`<div class="s"><span><b>Intercom connector on the front</b><br><small>Works on channel ${s.sel?'B':'A'}.</small></span></div>`),
 fault:()=>`<h2>How long until the power comes back</h2><small>The more shorts or overloads in a short time, the longer the wait.</small>${RT.map(([a,t],i)=>`<div class="s"><span>${i?RT[i-1][0]+1:1} to ${a} recent shorts</span><b>${t} seconds</b></div>`).join('')}`,
 term:()=>CH.map(c=>`<div class="s"><span><b>Channel ${c}</b><br><small>${s.tm[c]?'Terminated here. All other stations and power supplies on this channel must have it off.':'Not terminated here. That is only right when one other main station or power supply terminates this channel.'}</small></span></div>`).join('')};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const st={pwr:s.pwr,link:s.link,tone:s.tone,sel:s.sel};for(const c of CH){st['pg'+c]=s.pg[c];st['ov'+c]=s.ov[c]?1:0;st['tm'+c]=s.tm[c]}parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 const pg=/^(pwr|pg|link|tone|sel)/.test(a)?'panel':a.startsWith('sh')?'fault':a.startsWith('tm')?'term':'';if(!pg)return;if(!(q=/^(?:pwr|link|tone|sel|(pg|sh|tm)([A-D]))$/.exec(a))||q[2]&&!CH.includes(q[2])||four&&/^(link|tone|sel)$/.test(a))return;cur=pg;const c=q[2];
 if(a=='pwr'){s.pwr^=1;if(!s.pwr){tm.forEach(clearTimeout);tm=[];s.ov=each(0);s.n=each(0)}msg=s.pwr?'The green light is on.':'The power is off. All stations on the lines lose their power too.'}
 else if(q[1]=='pg'){s.pg[c]^=1;msg=s.pg[c]?'Channel '+c+' now gets the program sound. Send Level sets how loud.':'Channel '+c+' gets no program sound.'+(s.tone?' With Test Tone on, it hears the tone instead.':'')}
 else if(a=='link'){s.link^=1;msg=s.link?'Channels A and B hear each other now. The yellow light is on.':'Channels A and B are separate again.'}
 else if(a=='tone'){s.tone^=1;msg=s.tone?(CH.every(c=>s.pg[c])?'You hear the tone only on a channel with Program at Off. Both are On now.':'The tone sounds on each channel with Program at Off. Send Level sets how loud.'):'The test tone is off.'}
 else if(a=='sel'){s.sel^=1;msg='The front connector now works on channel '+(s.sel?'B':'A')+'.'}
 else if(q[1]=='tm'){s.tm[c]^=1;msg=s.tm[c]?'ON: this is right when no other station or power supply terminates channel '+c+'.':'OFF: check that one other main station or power supply terminates channel '+c+'. Without termination the line gets too loud and can start to howl.'}
 else if(!s.pwr)msg='Switch the power on first.';
 else if(s.ov[c]){tm.forEach(clearTimeout);tm=[];for(const x of CH)if(s.ov[x]==1)s.ov[x]=2;const t=wait(s.n[c]);s.ov[c]=0;msg=`The short circuit is gone. The channel gets its power back by itself, after about ${t} seconds. You do not have to reset anything.`}
 else{s.ov[c]=1;s.n[c]=Math.min(20,s.n[c]+1);msg='The light stays on: channel '+c+' has a short circuit or too many stations.';tm.push(setTimeout(()=>{if(s.ov[c]==1){s.ov[c]=2;msg='The light blinks: the power of channel '+c+' is off. The other '+(four?'channels keep':'channel keeps')+' working.';draw()}},1500))}
 draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
