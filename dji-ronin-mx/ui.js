/* The pages of the DJI Assistant app as the manual pictures them on p. 18 to 23, drawn with HTML. Values are the ones in those pictures. */
const APP=(()=>{const e=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),V=x=>`<b class="v">${x}</b>`,AX=['Pan Axis','Tilt Axis','Roll Axis'];
const hd=t=>`<h3>${t}</h3>`,B=(id,h,c='')=>`<button data-a="${id}" class="r ${c}">${h}</button>`,box=h=>`<div class="x">${h}</div>`;
const tab=(cols,rows)=>`<table>${cols?`<tr><th></th>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td>${typeof v=='string'?v:V(v)}</td>`).join('')}</tr>`).join('')}</table>`;
const sw=(id,n,on)=>B(id,`<span>${n}</span><i class="sw ${on?'on':''}"></i>`),seg=(id,a,s)=>B(id,a.map(x=>`<span class="sg ${s==x?'on':''}">${x}</span>`).join(''),'seg'),go=(id,n)=>B(id,`<span>${n}</span><u>›</u>`),mid=(id,n)=>B(id,n,'c');
const conf=(P)=>hd('Configuration')+`<div class="x">${B('stiff',tab(['Stiffness','Strength','Outfilter','Control'],[['Pan Axis',55,40,0,20],['Tilt Axis',45,40,0,60],['Roll Axis',45,40,0,60]]))}${B('ctype',`<span>Camera Type</span><span>${e(P.ctype||'DSLR Camera')}</span>`)}</div>`+hd('Live Data')+box(B('live',tab(['Power','Angle'],['Pan','Tilt','Roll'].map(n=>[n,'0','0']))));
const st=()=>box(sw('stmode','Pan SmoothTrack',1)+sw('stmode','Tilt SmoothTrack',0)+sw('stmode','Roll SmoothTrack',0))+hd('SmoothTrack Adjustments')+box(B('stadj',tab(['Speed','Deadband','Accel'],AX.map(n=>[n,0,0,0]))));
const two=(id,a,b)=>box(B(id,tab(['Pan','Tilt'],[['Thumb<br>Controller',a,a==40?15:a],['Remote<br>Operator',b,b]])));
const grid=a=>`<div class="gr">${a.map(([id,n])=>`<button data-a="${id}">${n}</button>`).join('')}</div>`;
const on=(P,id,d)=>P[id]?P[id]=='On':d;
const S={
wiz:['Wizard','Gimbal',P=>conf(P)+st()+hd('SmoothTrack Test')+box(['Pan','Tilt','Roll'].map(n=>mid('sttest','Test '+n+' Speed')).join(''))+hd('Control Speed Adjustment')+two('ctlspd',40,15)],
gim:['Gimbal','Wizard',P=>grid([['g-mot','Motor'],['g-st','SmoothTrack'],['g-push','Push Mode']])],
mot:['Motor','Gimbal',P=>box(mid('atune','Auto Tune Stability'))+conf(P)],
smt:['SmoothTrack','Gimbal',P=>hd('SmoothTrack Mode')+st()+hd('Test')+box(mid('sttest','Test Pan Speed')+mid('sttest','Test Tilt Speed'))],
push:['Push Mode','Gimbal',P=>hd('Manual Adjustment')+box(sw('man','Pan Axis',1)+sw('man','Tilt Axis',1))+hd('Trim')+box(B('trim',tab(['Trim'],AX.map(n=>[n,0]))))],
ctl:['Control','Wizard',P=>grid([['c-dead','Deadband'],['c-max','Maximum Speed'],['c-smo','Smoothing'],['c-end','Endpoint'],['c-chan','Channels'],['c-set','Settings']])],
dead:['Deadband','Control',P=>hd('Deadband Adjustment')+two('c-dead',6,6)],
max:['Maximum Speed','Control',P=>hd('Control Speed Adjustment')+two('c-max',40,15)],
smo:['Smoothing','Control',P=>hd('Smoothing Adjustment')+two('c-smo',15,15)],
end:['Endpoint','Control',P=>hd('Endpoint Adjustments')+box(B('c-end',tab(['Left','Right'],[['Pan Axis',0,0]])+tab(['Up','Down'],[['Tilt Axis',0,0]])))+hd('Test')+box(mid('endt','Test Pan Endpoints')+mid('endt','Test Tilt Endpoints'))],
chan:['Channels','Control',P=>hd('Channels')+box(B('chan','<table>'+[['Normal','Pan'],['Normal','Tilt'],['Normal'],['REV'],['REV','Roll'],['REV'],['Normal'],['Normal']].map((c,i)=>`<tr><td>CH ${i}</td><td class="ln"></td><td><b class="v g">${c[0]}</b></td><td>${c[1]?V(c[1]):''}</td></tr>`).join('')+'</table>'))],
set:['Settings','Control',P=>hd('Controller Priority')+seg('prio',['Remote Operator','Thumb Controller'],P.prio)+hd('Pan/Tilt Remote Speed Adjustment')+seg('ptspd',['Combined','Independent'],P.ptspd)+hd('Speed Toggle Presets')+box(B('speedpre',tab(['Pan','Tilt','Roll'],['Fast','Normal','Slow'].map(n=>[n,0,0,0]))))],
view:['Viewer','',P=>`<div class="x f">${B('vdat',tab(['Power','Angle'],[['Pan Axis','2','1.89°'],['Tilt Axis','-2','-0.45°'],['Roll Axis','0','-0.01°']]))}${seg('vdat',['Power','Angle'],P.vdat||'Power')}<svg viewBox="0 0 300 90" aria-hidden="true"><path d="M20 22h38l8 14h70l8-3 8 3h128M20 60h60q10 6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0h60" fill="none" stroke="#777"/></svg>${B('vbat',tab(0,[['Voltage','14.50V'],['Temperature','35.40°'],['Time','0:01:59']]))}</div>`],
more:['More','',P=>seg('hmode',['Handheld','Car Mount Mode'],P.hmode||'Handheld')+box(sw('brief','Briefcase Mode',on(P,'brief',1))+sw('mkill','Motor Kill',on(P,'mkill',0))+sw('rollc','Roll Control',on(P,'rollc',1))+sw('irec','Internal Receiver',on(P,'irec',1))+sw('invert','Camera Base Invert',on(P,'invert',0))+go('asleep','Auto Sleep')+go('cal','Calibrate System')+go('btest','Balance Test')+go('reset','Restore Default Settings'))]};
const top={wiz:0,gim:0,mot:0,smt:0,push:0,ctl:1,dead:1,max:1,smo:1,end:1,chan:1,set:1,view:2,more:3},back={Gimbal:'gim',Control:'ctl',Wizard:'wiz'};
return {S,html:(s,P)=>{const [t,b,f]=S[s];return `<div class="st">Mode: N/A</div><div class="nb">${b?`<button data-a="to:${back[b]}">${s=='gim'||s=='ctl'?'':'‹ '}${b}</button>`:'<span></span>'}<strong>${t}</strong><span></span></div><div class="pg">${f(P)}</div><div class="tb">${[['gim','Gimbal'],['ctl','Control'],['view','Viewer'],['more','More']].map(([a,n],i)=>`<button data-a="to:${a}" class="${top[s]==i?'on':''}">${n}</button>`).join('')}</div>`}}})();
