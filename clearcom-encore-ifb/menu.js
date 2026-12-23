/* Working copy of an Encore IFB system: MA-704 with AX-704, and the router. What everything does follows the IFB system manual; nothing here is measured. */
const $=q=>document.querySelector(q),M=location.hash.slice(1)||'pic4744',LT=['A','B','C','D'],each=f=>Object.fromEntries(LT.map(c=>[c,f(c)]));
const s={m:[0,0,0,0],x:[0,0,0,0],all:0,ta:'A',pg:each(()=>1),lv:each(()=>0),dip:each(()=>0),wet:each(()=>1),test:'',mon:'Off',T:8,L:1,f:0};let cur=M=='pic4744'?'router':M=='tr50'?'plan':'panel',msg='';
const PAGES=[['panel','Cue a talent'],['router','Router settings'],['plan','Plan a system'],['fault','Find a fault']];
const INFO={panel:'On the real unit you hold a button while you speak. Here, press once to hold and once more to let go.',router:'These are the controls of one talent on the PIC-4744. Choose the talent first.',plan:'Set how many talents and access locations you have. An access location is a place where somebody can cue the talents.',fault:'Choose what you see or hear.'};
const Bt=(a,t,on,c='')=>`<button data-a="${a}"${c?` class="${c}"`:''}${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`;
/* problem, causes and answers: table on page 20 of the manual */
const FT=[['Buttons dim or not lit',[['No power','Check that the power supply works and is connected to the PIC-4744.'],['Not enough power','Use a larger supply, or put fewer stations on each cable run.']]],
['Button does not turn amber',[['Too much load on that IFB line','Find the faulty unit on the line and replace it.'],['Short circuit in the cable','Find the cable and repair it.']]],
['Button stays amber',[['The IFB line has no termination','Check that the stations are connected to the PIC-4744.']]],
['No cue sound from an AX-704',[['The MA-704 of that place does not work','Check that the MA-704 is connected to a PIC-4744.'],['Connection between MA-704 and AX-704 faulty or missing','Check the extension bus cable.']]],
['Hum on the program sound',[['Program source connected wrongly','The inputs are balanced. With an unbalanced source, connect one of the two pins to common.']]],
['The interrupt is always on',[['Pins 2 and 3 are shorted','Find the faulty cable and repair it.']]]];
const on=i=>s.all||(i<4?s.m[i]:s.x[i-4]);
const dipT=a=>a>=120?'does not get quieter, because IFB Atten is fully clockwise':a<=-120?'drops by more than 50 dB':'drops';
const hear=(i,c)=>on(i)?`Your voice. Program ${s.pg[c]} ${dipT(s.dip[c])}.`:`Program ${s.pg[c]}.`;
const row=(a,b,r='')=>`<div class="s"><span><b>${a}</b><br><small>${b}</small></span>${r}</div>`;
const unit=()=>{const g=Math.ceil(s.T/4),ma=s.L,ax=s.L*(g-1);return {g,ma,ax,tr:s.T,ul:g+4*ma+3*ax+Math.ceil(s.T/4)}};
const rg=(id,t,a,b,v,l)=>`<label><span>${t}: <b id="v-${id}">${l}</b></span><input type="range" data-r="${id}" min="${a}" max="${b}" step="${id=='lv'||id=='dip'?10:1}" value="${v}"></label>`;
const kn=(v,lo,hi)=>v<=-120?'fully counter-clockwise'+lo:v>=120?'fully clockwise'+hi:v==0?'middle':v<0?'left of the middle':'right of the middle';
const lab={lv:()=>kn(s.lv[s.ta],'',', about no gain or loss'),dip:()=>kn(s.dip[s.ta],', more than 50 dB',', no dip'),T:()=>s.T,L:()=>s.L};
const P={
 panel:()=>`<div class="two"><div class="x"><b>MA-704</b><div class="c">${[0,1,2,3].map(i=>Bt('m'+(i+1),i+1,s.m[i],'t'+(on(i)?' y':''))).join('')}${Bt('mall','All',s.all,'t'+(s.all?' y':''))}</div></div><div class="x"><b>AX-704 beside it</b><div class="c">${[0,1,2,3].map(i=>Bt('x'+(i+1),i+5,s.x[i],'t'+(on(i+4)?' y':''))).join('')}</div></div></div>`,
 router:()=>{const c=s.ta;return `<div class="c">${LT.map(l=>Bt('ta'+l,'Talent '+l,l==c)).join('')}</div><div class="two"><div class="x"><b>Program Select</b><div class="c">${[1,2,3,4].map(n=>Bt('pg'+c+n,n,s.pg[c]==n)).join('')}</div></div><div class="x"><b>Dry / Wet (back)</b>${Bt('wet'+c,s.wet[c]?'Wet':'Dry')}</div><div class="x">${rg('lv','Program Output Level',-120,120,s.lv[c],lab.lv())}</div><div class="x">${rg('dip','IFB Atten',-120,120,s.dip[c],lab.dip())}</div><div class="x"><b>Atten Test</b>${Bt('test'+c,s.test==c?'Let go':'Hold',s.test==c)}</div><div class="x"><b>Talent Select (monitor)</b><div class="c">${['Off',...LT].map(l=>Bt('mon'+l,l,s.mon==l)).join('')}</div></div></div>`},
 plan:()=>`<div class="two">${rg('T','Talents',1,96,s.T,s.T)}${rg('L','Access locations',1,50,s.L,s.L)}</div>`,
 fault:()=>`<div class="g">${FT.map((f,i)=>Bt('f'+(i+1),f[0],s.f==i+1)).join('')}</div>`};
const O={
 panel:()=>`<div class="two">${[...Array(8)].map((_,i)=>row('Talent '+(i+1)+' hears',hear(i,LT[i%4]))).join('')}</div><small>Talents 1 to 4 are on the first PIC-4744, 5 to 8 on a second one with the same settings.</small>`,
 router:()=>{const c=s.ta;return row('Talent '+c+' between cues',`Program ${s.pg[c]}, at the level of Program Output Level.`)+row('Talent '+c+' during a cue',`The voice from the station. Program ${s.pg[c]} ${dipT(s.dip[c])}.`)+row('You, on the monitor output',s.mon=='Off'?'Nothing. Talent Select is at Off.':`What talent ${s.mon} hears: program ${s.pg[s.mon]}${s.test==s.mon?', which '+dipT(s.dip[s.mon])+' while you hold Atten Test':''}.`)+row('Output Talent '+c,s.wet[c]?'With power, for a beltpack such as the TR-50.':'Without power, for example for a wireless IFB transmitter. A TR-50 does not work here.')},
 plan:()=>{const u=unit(),r=(n,c,l)=>row(n,l,`<b>${c}</b>`);return r('PIC-4744',u.g,'One for every four talents. 1 unit load each.')+r('MA-704',u.ma,'One at every location. 4 unit loads each.')+r('AX-704',u.ax,'One at every location for each extra group of four talents. 3 unit loads each.')+r('TR-50',u.tr,'One per talent. Four together are 1 unit load.')+r('Unit loads in total',u.ul,`1 unit load is 50 mA, so this is ${u.ul*50} mA. One PS-702 gives 24 unit loads: ${u.ul<=24?'one is enough':'one is not enough for this system'}. Long cables also cost voltage, so do not put too many stations on one run.`)},
 fault:()=>s.f?FT[s.f-1][1].map(([a,b])=>row(a,b)).join(''):''};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const b=M=='ax704'?s.x:s.m,st={all:s.all,pg:s.pg,lv:s.lv,dip:s.dip,wet:s.wet,test:s.test,mon:s.mon};b.forEach((v,i)=>st['t'+(i+1)]=v);parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
function go(p,foc){if(!P[p])return;cur=p;msg='';draw(foc)}
function act(a){if(a.startsWith('go:'))return go(a.slice(3),a);let q;msg='';
 if(q=/^([mx])([1-4])$/.exec(a)){cur='panel';const l=s[q[1]],i=q[2]-1,n=i+1+(q[1]=='x'?4:0);l[i]^=1;msg=l[i]?`Talent ${n} hears you now. The button is amber.`:s.all?'All is still held, so everybody still hears you.':`Talent ${n} hears only the program again. The button is blue.`}
 else if(a=='mall'){cur='panel';s.all^=1;msg=s.all?'Everybody hears you now, also the talents of the AX-704. All buttons are amber.':'You let go of All.'}
 else if(q=/^ta([A-D])$/.exec(a)){cur='router';s.ta=q[1]}
 else if(q=/^pg([A-D])([1-4])$/.exec(a)){cur='router';s.ta=q[1];s.pg[q[1]]=+q[2];msg=`Talent ${q[1]} hears program input ${q[2]}.`}
 else if(q=/^wet([A-D])$/.exec(a)){cur='router';s.ta=q[1];s.wet[q[1]]^=1;msg=s.wet[q[1]]?'Wet: the output gives power.':'Dry: the output gives no power.'}
 else if(q=/^test([A-D])$/.exec(a)){cur='router';s.ta=q[1];s.test=s.test==q[1]?'':q[1];msg=!s.test?'You let go of Atten Test.':s.mon==q[1]?'You hear how the program sounds to this talent during a cue.':'Set Talent Select to '+q[1]+' to hear it on the monitor output.'}
 else if(q=/^mon(Off|[A-D])$/.exec(a)){cur='router';s.mon=q[1];msg=q[1]=='Off'?'The monitor outputs are silent.':'You hear on the monitor outputs what talent '+q[1]+' hears.'}
 else if(q=/^f([1-6])$/.exec(a)){cur='fault';s.f=+q[1];msg=FT[s.f-1][0]+': check this.'}
 else return;draw(a)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
document.addEventListener('input',e=>{const i=e.target.dataset.r;if(!i)return;const v=+e.target.value;if(i=='lv'||i=='dip')s[i][s.ta]=v;else s[i]=v;$('#v-'+i).textContent=lab[i]();$('#o').innerHTML=O[cur]();post()});
addEventListener('message',e=>{const g=e.source===parent&&e.data&&e.data.guide;if(!g)return;if(g.go)go(g.go);if(g.act)act(g.act)});addEventListener('resize',post);draw();
