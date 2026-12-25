/* Working copy of the SE-2800: buttons and on-screen menu. Lines and values: menus.js, from the instruction manual. */
(()=>{
const $=(q,e=document)=>e.querySelector(q),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PDF='http://resource.datavideo.com/Instruction_Manuals/SE-2800_E7_A4_EN.pdf',{M,B,own,IN,PV,fmts}=SM,{W,H,mk}=Pic,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cells=[],lists={[PV]:IN,wb:[1,2,3,4,5,6]};M.forEach((m,mi)=>m.rows.forEach((r,ri)=>r[1].forEach((c,ci)=>{cells.push({c,mi,ri,ci,r,row:r[0]||[...m.rows.slice(0,ri)].reverse().find(q=>q[0])?.[0]});if(c.k=='list'&&/sel$/.test(c.id))lists[c.id]=c.v})));
const V={};for(const {c} of cells)if(c.d!==undefined){if(c.sel)for(const o of lists[c.sel])V[o+'|'+c.id]=c.d;else V[c.id]=c.d}for(let i=1;i<7;i++)V[i+'|we']=i;const D0={...V},MON=M.length;

const S={pgm:1,pst:2,onp:2,tr:'mix',inv:0,sp:2,bar:0,dir:1,g:[0,0,0,0,0],v:[0,0,0,0,0],src:[0,'Input 5','Input 6','Input 9','Input 10'].map(n=>n&&+n.split(' ')[1]),aux:1,fs:{},frz:0,l1:0,l2:0,clock:0,timer:0,fix:0,pc:0,ftb:0,push:'',hold:null,blip:null,menu:0,mi:0,cur:null,edit:0};
let info=null,note='',run=null,T0=0,last=0,fbk=0,cd=null;const lay=[0,0,0,0,0],frz={},clk={t:performance.now(),s:10*3600+31*60};
const label=c=>c.sel==PV?'Input '+S.onp:c.sel?(c.sel=='wb'?'Button '+V.wb:V[c.sel]):'',kid=c=>c.sel?(c.sel==PV?'Input '+S.onp:V[c.sel])+'|'+c.id:c.id,val=c=>V[kid(c)],vals=c=>c.id=='fmt'?fmts(+V.isel.split(' ')[1]):c.v;
const nice=(c,v=val(c))=>c.f=='t'?String(v/60|0).padStart(2,0)+':'+String(v%60).padStart(2,0):c.k=='num'?v+(c.u||''):v;

/* ---------- picture ---------- */
const live=[...Array(13).keys()].map(()=>mk()),btn=[...Array(14).keys()].map(()=>mk()),COL=['#fff','#ff0','#0ff','#0f0','#f0f','#f00','#00f','#000'],bars=mk(),still=[...Array(13).keys()].map(()=>mk());
{const b=bars.getContext('2d');['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{b.fillStyle=c;b.fillRect(i*W/7,0,W/7+1,H)});for(let i=1;i<13;i++){const g=still[i].getContext('2d');g.fillStyle='#5b616c';g.fillRect(0,0,W,H);g.strokeStyle='#d5d9e0';g.lineWidth=4;g.strokeRect(24,24,W-48,H-48);g.fillStyle='#fff';g.font='700 40px Arial';g.textAlign='center';g.fillText('STILL '+i,W/2,H/2+14)}}
const snap=c=>{const q=mk();q.getContext('2d').drawImage(c,0,0);return q};
function sources(t){for(let i=1;i<13;i++)Pic.source(live[i].getContext('2d'),i,t);
 for(let i=1;i<13;i++){const n='Input '+i,g=btn[i].getContext('2d'),q=k=>V[n+'|'+k];g.filter=`brightness(${q('br')/128}) contrast(${q('ct')/64}) saturate(${q('sa')/64})`;g.drawImage(frz[i]||(S.fs[i]?still[i]:live[i]),0,0);g.filter='none'}
 const g=btn[13].getContext('2d'),c=+V.bg[0];if(c>8)g.drawImage(bars,0,0);else{g.fillStyle=COL[c-1];g.fillRect(0,0,W,H)}}
function pip(g,i,a){const q=k=>V['p'+i+k],z=q('s')/33,w=W*z,h=H*z,x=q('x')/97*(W-w),y=(1-q('y')/108)*(H-h),b=q('w')*.8;g.save();g.globalAlpha=a;if(b){g.fillStyle=COL[+V[`p${i}c`][0]-1];g.fillRect(x-b,y-b,w+2*b,h+2*b)}g.drawImage(btn[S.src[i]],x,y,w,h);g.restore()}
function dsk(g,i,a){const im=btn[S.src[i+2]],L=V['dv'+i],c=mk(),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);if(V['dm'+i]=='Luma Key mode'){const I=x.getImageData(0,0,W,H),d=I.data;for(let k=0;k<d.length;k+=4)if(.2126*d[k]+.7152*d[k+1]+.0722*d[k+2]<=L)d[k+3]=0;x.putImageData(I,0,0)}g.save();g.globalAlpha=a;g.drawImage(c,0,0);g.restore()}
function logo(g,i){const n=V[`l${i}n`],w=92,h=28,x=V[`l${i}x`]/110*(W-w),y=(1-V[`l${i}y`]/135)*(H-h);g.save();g.fillStyle=n==8&&!calm?`hsl(${last/12%360} 45% 45%)`:'#8a93a0';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.font='700 18px Arial';g.textAlign='center';g.fillText('LOGO '+n,x+w/2,y+20);g.restore()}
const time=()=>{const s=Math.floor(clk.s+(performance.now()-clk.t)/1000)%86400;return [s/3600|0,s/60%60|0,s%60].map(v=>String(v).padStart(2,0)).join(':')};
function top(im,L,pgm){const g=im.getContext('2d');for(let i=1;i<3;i++)if(L[i]>0)pip(g,i,L[i]);const nd=snap(im);for(let i=1;i<3;i++)if(L[i+2]>0)dsk(g,i,L[i+2]);const nl=snap(im);for(const i of [1,2])if(S['l'+i])logo(g,i);if(S.clock){g.fillStyle='#fff';g.font='600 22px Arial';g.textAlign='left';g.fillText(time(),V.cx/110*(W-92),H-8-V.cy/135*(H-34))}if(pgm&&fbk)for(const q of [im,nd,nl]){const h=q.getContext('2d');h.fillStyle=`rgba(0,0,0,${fbk})`;h.fillRect(0,0,W,H)}return [im,nl,nd]}
/* the eight patterns in the left column of page 13, as numbers of picture.js. Pattern 2 runs from the bottom to the top. INV gives the right column */
const PAT=[0,1,2,5,6,29,19,17,3],flip=n=>!!S.inv!=(n==2);
function mix(A,C,f){const o=snap(A),g=o.getContext('2d');if(f<=0)return o;if(f>=1){g.drawImage(C,0,0);return o}const w=S.tr=='mix'?0:V[S.tr+'|we'],n=PAT[w],inv=flip(w);if(!n){g.globalAlpha=f;g.drawImage(C,0,0);g.globalAlpha=1;return o}
 const e=V[S.tr+'|ws'],p=Pic.region(n,inv?1-f:f),t=mk(),q=t.getContext('2d'),paint=(im,grow,c)=>{q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);q.filter=e?`blur(${e*1.5}px)`:'none';q.fillStyle=q.strokeStyle='#fff';q.fill(p);if(grow){q.lineWidth=grow;q.stroke(p)}q.filter='none';q.globalCompositeOperation='source-in';if(im)q.drawImage(im,0,0);else{q.fillStyle=c;q.fillRect(0,0,W,H)}g.drawImage(t,0,0)};
 if(inv)g.drawImage(C,0,0);if(e)paint(null,e*5,COL[+V[S.tr+'|wc'][0]-1]);paint(inv?A:C,0);return o}
/* one way: the way back of the T-bar changes nothing */
const prog=()=>run?Math.max(0,Math.min(1,run.f)):S.dir>0?S.bar:V.tb=='One Way Mode'?0:1-S.bar;
let O={};
function draw(t){sources(t);const a=btn[S.pgm],b=btn[S.pst],pg=top(mix(a,b,prog()),lay,1),pv=top(snap(b),S.v,0);status();O={Program:pg[0],'Program Logo Free':pg[1],'Program Logo & Titles Free':pg[2],Preview:pv[0],Aux:btn[S.aux]};
 multi(mv1,HSMV[V.mv][0],pg[0],pv[0]);multi(mv2,HSMV[V.mv][1],pg[0],pv[0]);
 for(const i of [1,2,3]){const g=$('#o'+i).getContext('2d'),q=V['os'+i]=='SD SDI 4:3';g.fillStyle='#000';g.fillRect(0,0,192,108);const im=O[V['om'+i]];q?g.drawImage(im,24,0,144,108):g.drawImage(im,0,0,192,108)}for(const [n,c] of [[1,mv1],[2,mv2]])$('#h'+n).getContext('2d').drawImage(c,0,0)}
const mv1=mk(960,540),mv2=mk(960,540),left=()=>cd?Math.max(0,cd.n-Math.floor((performance.now()-cd.t)/1000)):0;
/* wipe pictures as in the status bar on page 13: black comes in, the arrows point the way it runs. n = 0 is the mix */
function icon(g,b,x,y,on,s=26){const n=b?V[b+'|we']:0,k=s/26;g.save();g.translate(x,y);g.scale(k,k);g.beginPath();g.rect(0,0,26,26);g.clip();
 if(!n){g.fillStyle='#f2f3f5';g.fillRect(0,0,26,26);g.font='800 16px Arial';g.textAlign='center';g.fillStyle='#d0263a';g.fillText('A',8,19);g.fillStyle='#3a56c0';g.fillText('B',18,19)}
 else{const f=flip(n),d=f?-1:1;g.fillStyle=f?'#000':'#8a8d92';g.fillRect(0,0,26,26);g.fillStyle=f?'#8a8d92':'#000';g.fill(Pic.region(PAT[n],n==7?.6:n>4&&n<7?.42:.5,26,26));g.strokeStyle='#27d35c';g.lineWidth=2.4;const ar=(px,py,a)=>{g.save();g.translate(px,py);g.rotate(a+(d<0?Math.PI:0));g.beginPath();g.moveTo(-2.5,-4);g.lineTo(2,0);g.lineTo(-2.5,4);g.stroke();g.restore()},P=Math.PI/2;
  if(n==1)ar(13,13,0);else if(n==2)ar(13,13,P);else if(n==3){ar(20,13,0);ar(6,13,2*P)}else if(n==4){ar(13,20,P);ar(13,6,-P)}else if(n==8)ar(10,10,P/2);else for(let i=0;i<4;i++)ar(13+Math.cos(i*P)*6,13+Math.sin(i*P)*6,i*P)}
 g.strokeStyle=on?'#ffc21a':'#7a5a10';g.lineWidth=on?4:1.5;g.strokeRect(1,1,24,24);g.restore()}
const tcode=()=>{const n=left();return S.timer||cd?String(n/60|0).padStart(2,0)+':'+String(n%60).padStart(2,0):''};
/* the places in the bar come from a photo of the SE-2800 with layout C or E; the countdown stands to the right of the clock, page 14 */
function strip(g,w,y){g.font='700 13px Barlow,Arial';g.textBaseline='middle';g.textAlign='left';g.fillStyle='#e8d9a0';g.fillText(S.pc?'PC CONTROL':'CONSOLE CONTROL',w*.025,y);g.fillText(S.fix?'AUDIO FIXED':'AUDIO-F-VIDEO',w*.2,y);for(let i=0;i<7;i++)icon(g,(i+1)%7,w*.345+i*17,y-8,S.tr=='mix'?i==6:S.tr==i+1,16);g.font='700 17px Barlow,Arial';g.fillText(time().slice(0,5),w*.486,y);if(tcode())g.fillText(tcode(),w*.55,y);g.textBaseline='alphabetic'}
function multi(c,L,pg,pv){const g=c.getContext('2d'),w=960,h=540;g.fillStyle='#000';g.fillRect(0,0,w,h);for(const [t,x,y,a,b] of L){const X=x*w+2,Y=y*h+2,A=a*w-4,Z=b*h-4,big=typeof t!='number',im=t=='Preset'?pv:t=='Program'?pg:btn[t],full=a==1,th=big?24:20,iw=Math.min(A,Z*16/9),ih=iw*9/16,ix=X+(A-iw)/2,iy=big&&!full?Y:Y+(Z-ih)/2;g.drawImage(im,ix,iy,iw,ih);if(full)continue;
  g.font=`600 ${big?18:15}px Barlow,Arial`;g.textAlign='center';const txt=big?t=='Preset'?'PREVIEW':'PROGRAM':'INPUT '+t,tw=g.measureText(txt).width+12,ly=iy+ih-th-1;g.fillStyle=big?'#000':'#22262e';g.fillRect(ix+iw/2-tw/2,ly,tw,th);g.fillStyle='#fff';g.fillText(txt,ix+iw/2,ly+th*.76);
  if(!big){const tag=[['P1',1],['P2',2],['T1',3],['T2',4]].filter(q=>S.src[q[1]]==t).map(q=>q[0]).join(' ');if(tag){g.textAlign='left';g.fillText(tag,ix+7,iy+ih-7)}const red=S.pgm==t||S.src.some((s,i)=>s==t&&S.g[i]);if(red||S.pst==t){g.strokeStyle=red?'#ff2a32':'#ffd400';g.lineWidth=5;g.strokeRect(ix+2,iy+2,iw-4,ih-4)}}}if(L[0][3]<1&&L[0][0]=='Preset')strip(g,w,h*.495)}
/* the same status in large type under the picture */
function status(){const c=$('#wi'),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);for(let i=0;i<7;i++)icon(g,(i+1)%7,4+i*32,3,S.tr=='mix'?i==6:S.tr==i+1);const L={sc:time().slice(0,5),sd:tcode()||'off',sw:S.tr=='mix'?'mix':'wipe '+S.tr,sk:S.pc?'PC control':'console control',sa:S.fix?'AUDIO FIXED':'AUDIO-F-VIDEO'};for(const k in L){const e=$('#'+k);if(e.textContent!=L[k])e.textContent=L[k]}}

/* ---------- buttons ---------- */
const nm=i=>i==13?'BG':'button '+i;
function count(){const n='Input '+S.pgm;if(S.pgm<13&&S.timer&&V[n+'|te']=='On')cd={t:performance.now(),n:V[n+'|tv']};else cd=null}
function done(){[S.pgm,S.pst]=[S.pst,S.pgm];if(S.pst<13)S.onp=S.pst;count()}
const HOLD={fs:'Now press an input on the PRESET row.',aux:'Now press an input on the PRESET row.'};
const end=(id,t)=>{S.hold=null;S.blip=id;note=t;setTimeout(()=>{if(S.blip==id){S.blip=null;ui()}},1500)};
/* which buttons of a row wait for a press while another button is held */
const waits=(r,i)=>!!S.hold&&i<13&&r=='q';
function held(r,i){const h=S.hold,id=r+i;if(!waits(r,i))return note='Press one of the lit buttons on the PRESET row, or press the first button again to stop.';
 if(h.k=='fs'){S.fs[i]=+!S.fs[i];delete frz[i];return end(id,S.fs[i]?`Button ${i} now shows its still picture. The grey card stands in for the picture that you load with the SEConfig software.`:`Button ${i} is live again.`)}
 if(h.k=='aux'){S.aux=i;return end(id,`AUX now has input ${i}. To see it on an SDI output, choose Aux in the menu under Outputs Mode.`)}
 S.src[h.n]=i;end(id,`${h.n<3?'PIP '+h.n:'DSK '+(h.n-2)} now uses input ${i}.`)}
function press(id,long){note='';info={b:own(id)};const m=/^([pq])(\d+)$/.exec(id);
 if(m){const i=+m[2],r=m[1];if(S.hold){held(r,i);return ui()}S.menu=0;S.cur=null;S.edit=0;if(run||S.bar>0&&S.bar<1){note='The rows do not react while a transition is running.';return ui()}if(r=='p'){if(S.pgm!=i){S.pgm=i;count()}}else{S.pst=i;if(i<13)S.onp=i}}
 else if(/^(fs|aux)$/.test(id)){S.hold=S.hold?.k==id?null:{k:id};if(S.hold)note='On the switcher you keep this button pressed. '+HOLD[id]}
 else if(/^v\d$/.test(id)&&(long||S.hold?.n==id[1]&&S.hold.k=='v')){S.hold=long?{k:'v',n:+id[1]}:null;if(S.hold)note='The PRESET row lights up. Now press the source.'}
 else if(/^[gv]\d$/.test(id)){const a=S[id[0]],i=+id[1];a[i]=+!a[i]}
 else if(id=='pc')S.pc=+!S.pc;else if(/^w\d$/.test(id)){S.tr=+id[1];S.menu=0;S.cur=null;S.edit=0}else if(/^l[ud]$/.test(id))note='This practice panel has no sound. The manual does not say what you see on the screen when you press this button.';else if(id=='mix')S.tr='mix';else if(id=='inv'){S.inv=+!S.inv;if(S.tr=='mix')note='INV turns wipes around. Choose a wipe to see it.'}
 else if(id=='fix')S.fix=+!S.fix;else if(id=='freeze'){const i=S.pgm;if(i>12)note='BG is on program. It does not move.';else if(frz[i])delete frz[i];else frz[i]=snap(S.fs[i]?still[i]:live[i])}
 else if(id=='l2'&&S.clock)note='LOGO 2 does not work while CLOCK is on. Turn CLOCK off first.';else if(id=='clock'&&S.l2)note='CLOCK does not work while LOGO 2 is on. Turn LOGO 2 off first.';
 else if(/^l[12]$/.test(id)){S[id]=+!S[id];if(S[id])note='The grey box stands in for the logo that you load with the SEConfig software.'}else if(id=='clock')S.clock=+!S.clock;
 else if(id=='timer'){S.timer=+!S.timer;if(!S.timer)cd=null;else note=IN.some(n=>V[n+'|te']=='On')?'The countdown starts when you switch to an input that has a countdown.':'No input has a countdown yet. Turn it on in the menu, under Countdown Timer Settings.'}
 else if(/^s\d$/.test(id))S.sp=+id[1];else if(id=='ftb')S.ftb=+!S.ftb;
 else if(id=='cut'){if(!run&&(S.bar==0||S.bar==1))done()}else if(id=='auto'){if(!run&&(S.bar==0||S.bar==1)){run={f:0,ms:V['sp'+S.sp]*40};T0=performance.now();S.push='auto'}}
 else if(id=='enter'||/^(up|dn|lt|rt)$/.test(id)){if(!S.menu){S.menu=1;S.cur=null;S.edit=0}else if(id=='enter')S.cur?enter():into();else arrow(id)}
 ui()}
const mine=()=>cells.filter(q=>q.mi==S.mi&&q.c.k!='info');
function into(){S.cur=mine()[0]||null;info={c:S.cur||cells.find(q=>q.mi==S.mi)}}
function walk(d){const L=mine();S.cur=L[Math.max(0,Math.min(L.length-1,L.indexOf(S.cur)+d))];info={c:S.cur}}
function arrow(id){const ud=id=='up'?-1:1;if(S.edit)change(S.cur.c,/up|rt/.test(id)?1:-1);else if(!S.cur){if(/up|dn/.test(id))S.mi=(S.mi+ud+MON)%MON;else if(id=='rt')into()}else if(/up|dn/.test(id))walk(ud);else if(id=='lt')S.cur=null;else enter()}
function enter(){const c=S.cur.c;info={c:S.cur};if(c.k=='act')act(c.id);else S.edit=+!S.edit}
function change(c,d,big=1){const id=kid(c),o=V[id];if(c.k=='list'){const v=vals(c),i=v.indexOf(o);set(c,v[(i+d+v.length)%v.length])}else set(c,Math.max(c.r[0],Math.min(c.r[1],o+d*big)))}
function set(c,v){V[kid(c)]=v;if(c.id=='ch'||c.id=='cm'){const s=(clk.s+(performance.now()-clk.t)/1000)%60;clk.t=performance.now();clk.s=V.ch*3600+V.cm*60+s}
 if(/^dm/.test(c.id)&&v=='Titles + a-CH mode')note='The practice pictures have no key signal with them, so the whole picture shows.';if(/^p[12]/.test(c.id)&&!S.v[c.id[1]]&&!S.g[c.id[1]])note=`Press PIP ${c.id[1]} in the PRESET row of buttons to see the window on preview.`}
function act(id){if(id=='pvr'){for(const k of ['br','ct','sa'])V[`Input ${S.onp}|${k}`]=D0[`Input ${S.onp}|${k}`];note=`The picture of input ${S.onp} is back to its start values.`}else if(id=='par'){V[`Input ${S.onp}|al`]=0;note=`The level of input ${S.onp} is back to 0.`}else if(id=='cs'){clk.s=Math.floor((clk.s+(performance.now()-clk.t)/1000)/60)*60;clk.t=performance.now();note='The seconds are 0.'}
 else if(id=='fd'){for(const k in D0)V[k]=D0[k];S.aux=1;note='The factory settings are back. The manual gives only some of the factory values, so the other values here are only a start.'}
 }

/* ---------- screen ---------- */
const bt=(id,t,cl='',l)=>`<button class="k ${cl}" data-b="${id}" aria-label="${esc(l||(/^[pq]\d/.test(id)?(id[0]=='p'?'PROGRAM ':'PRESET '):/^g\d/.test(id)?'PROGRAM ':/^v\d/.test(id)?'PRESET ':/^s\d/.test(id)?'SPEED ':'')+({up:'Up',dn:'Down',lt:'Left',rt:'Right'}[id]||String(t).replace(/<br>/g,' ').replace(/<.*/,'')))}">${t}</button>`;
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${['<path d="M4 4h16v16H4z"/><path class="f" d="M4 4h8v16H4z"/>','<path d="M4 4h16v16H4z"/><path class="f" d="M4 4h16v8H4z"/>','<path d="M4 4h16v16H4z"/><path class="f" d="M9 4h6v16H9z"/>','<path d="M4 4h16v16H4z"/><path class="f" d="M4 9h16v6H4z"/>','<path d="M4 4h16v16H4z"/><circle class="f" cx="12" cy="12" r="5"/>','<path d="M4 4h16v16H4z"/><path class="f" d="M12 6l6 6-6 6-6-6z"/>'][n-1]}</svg>`,WN=['from left to right','from bottom to top','from the middle to the sides','from the middle to top and bottom','circle','diamond'];
const fs=(t,n,h,x='')=>`<fieldset style="--n:${n}" ${x}><legend>${t}</legend>${h}</fieldset>`,two=r=>[1,2].map(i=>bt(r+i,'PIP<br>'+i)).join('')+[3,4].map(i=>bt(r+i,'DSK<br>'+(i-2))).join('');
$('#a').innerHTML=`<div class="mon"><figure><canvas id="h1" width="960" height="540"></canvas><figcaption>Screen on MULTI-VIEW OUT, HDMI 1</figcaption><div class="sta"><p>The black bar, in larger type:</p><dl><div><dt>Clock</dt><dd id="sc"></dd></div><div><dt>Countdown</dt><dd id="sd"></dd></div><div><dt>Control</dt><dd id="sk"></dd></div><div><dt>Sound</dt><dd id="sa"></dd></div><div><dt>Transition</dt><dd><span id="sw"></span><canvas id="wi" width="232" height="32" aria-hidden="true"></canvas></dd></div></dl></div></figure><div><figure><canvas id="h2" width="960" height="540"></canvas><figcaption>Screen on MULTI-VIEW OUT, HDMI 2</figcaption></figure><div class="outs">${[1,2,3].map(i=>`<figure><canvas id="o${i}" width="192" height="108"></canvas><figcaption class="so"></figcaption></figure>`).join('')}</div></div></div>
<div class="mid"><div><p class="doc">A plain list of the menu. The manual gives its names and ranges in tables on pages 17 and 18, and has no picture of the menu on the screen.</p><div id="osd"></div></div><div id="why" aria-live="polite"></div></div>
<p class="doc">After CUT or AUTO TAKE, program and preset change places here. The manual does not describe this. </p><div class="desk"><div class="up">${fs('&nbsp;',1,bt('fs','FS')+bt('aux','AUX'))}${fs('AUDIO LEVEL',1,bt('lu','▲','','Audio level up')+bt('ld','▼','','Audio level down'))}${fs('MENU',3,bt('pc','PC<br>CTL')+bt('up','▲')+bt('enter','ENTER')+bt('lt','◀')+bt('dn','▼')+bt('rt','▶'))}${fs('WIPES',5,[1,2,3].map(i=>bt('w'+i,ic(i),'',`Wipe ${i}, ${WN[i-1]}`)).join('')+bt('inv','INV')+bt('fix','FIX<br>A+V')+[4,5,6].map(i=>bt('w'+i,ic(i),'',`Wipe ${i}, ${WN[i-1]}`)).join('')+bt('mix','MIX')+bt('freeze','FREEZE'))}${fs('&nbsp;',2,bt('l1','LOGO<br>1')+bt('l2','LOGO<br>2')+bt('timer','TIMER')+bt('clock','CLOCK'))}${fs('PROGRAM',4,two('g')+`<span class="ln">PRESET</span>`+two('v'))}</div>
<div class="low"><div class="rows">${['p','q'].map(r=>`<fieldset class="r13"><legend>${r=='p'?'PROGRAM':'PRESET'}</legend>${[1,2,3,4,5,6,7,8,9,10,11,12,'BG'].map((t,i)=>bt(r+(i+1),t,'b')).join('')}</fieldset>`).join('')}</div><div class="tb"><label for="bar">T-bar</label><input type="range" id="bar" min="0" max="1" step=".01" value="0"></div>${fs('SPEED',3,bt('s1',1,'b')+bt('s2',2,'b')+bt('s3',3,'b')+`<span></span>${bt('ftb','FTB')}<span></span>${bt('cut','CUT')}<span></span>${bt('auto','AUTO<br>TAKE')}`)}</div></div>`;
function osd(){const o=$('#osd');if(!S.menu){o.className='off';o.innerHTML='<p>The menu is closed. Press ENTER.</p>';return}
 const m=M[S.mi],f=document.activeElement?.dataset||{},fk=f.c?`[data-c="${f.c}"]`:f.i?`[data-i="${f.i}"]`:'',sc=$('#osd ol')?.scrollTop||0;o.className='';const n=Math.max(...m.rows.map(r=>r[1].length));
 o.innerHTML=`<ol>${M.slice(0,MON).map((q,i)=>`<li><button data-i="${i}" class="${i==S.mi?S.cur?'sel':'on':''}" ${i==S.mi?'aria-current="true"':''}>${esc(q.n)}</button></li>`).join('')}</ol>`+`<div class="tw"><table><caption>${esc(m.n)}</caption>${m.rows.map((r,ri)=>`<tr>${m.rows.some(q=>q[0])?`<th>${esc(r[0])}</th>`:''}${[...Array(n).keys()].map(ci=>{const c=r[1][ci];if(!c)return '<td class="n"></td>';const on=S.cur?.c==c,v=c.t?c.t:c.id=='auxn'?'Input '+S.aux:/^pvn/.test(c.id)?'Input '+S.onp:c.k=='num'||c.k=='list'?nice(c):'';return `<td class="${on?S.edit?'ed':'on':''}"><button data-c="${ri}.${ci}" aria-label="${esc([r[0],c.n||c.l].filter(Boolean).join(' ')+(v!==''?', '+v:''))}">${c.l&&c.l!=r[0]?`<span>${esc(c.l)}</span>`:c.k=='act'?`<span>Press ENTER</span>`:''}${v!==''?`<b>${esc(v)}</b>`:''}</button></td>`}).join('')}</tr>`).join('')}</table></div>`;
 const l=$('#osd ol');if(l){l.scrollTop=sc;const e=$('#osd [aria-current]');if(l.scrollHeight>l.clientHeight+2){const t=e.offsetTop-l.offsetTop;if(t<l.scrollTop)l.scrollTop=t;else if(t+e.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=t+e.offsetHeight-l.clientHeight}}if(fk)$('#osd '+fk)?.focus({preventScroll:true})}
const pages=p=>`<p class="pg">${[].concat(p||[]).map(n=>`<a href="${PDF}#page=${n}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(' ')}</p>`;
function why(){let h=note?`<p class="note">${esc(note)}</p>`:'';if(info?.c){const {c,row}=info.c,n=c.n||(c.k=='act'?c.l:[...new Set([row,c.l])].filter(Boolean).join(': '));h+=`<h2>${esc(n)}${c.sel?` <small>${esc(label(c))}</small>`:''}</h2><p>${esc(c.what)}</p>`;
  {if(c.k=='num'){const q=c.f=='t'?x=>x>59?x/60+' min':x+' s':x=>x,R=c.f=='t'?[1,10,60,600]:[1,10,100],L=R.filter(x=>x*4<=c.r[1]-c.r[0]);if(!L.length)L.push(1);h+=`<div class="ed2">${[...L].reverse().map(x=>`<button data-d="${-x}" aria-label="Down by ${q(x)}">−${q(x)}</button>`).join('')}<output>${esc(nice(c))}</output>${L.map(x=>`<button data-d="${x}" aria-label="Up by ${q(x)}">+${q(x)}</button>`).join('')}</div><p class="s">${c.rn?esc(c.rn):`From ${c.r[0]} to ${c.r[1]}${c.u||''}.`}${c.df&&!c.rn?` The factory value is ${c.d}.`:''}</p>`}
  if(c.k=='list')h+=`<div class="ch">${vals(c).map(v=>`<button data-v="${esc(v)}" aria-pressed="${v==val(c)}">${esc(v)}</button>`).join('')}</div>`;if((c.k=='num'||c.k=='list')&&!c.df&&!/^(isel|ssel|tsel|asel|wb)$/.test(c.id))h+='<p class="s">The manual does not give the factory value. The value here is only a start.</p>';if(c.k=='act')h+=`<div class="ch"><button data-run="1">${esc(c.l)}</button></div>`}h+=pages(c.p)}
 else if(info?.b){const b=B[info.b];h+=`<h2>${esc(b[0])}</h2><p>${esc(b[1])}</p>${pages(b[2])}`}
 else h+='<h2>Practice panel</h2><p>Press 3 on the PRESET row, then AUTO TAKE. Press ENTER to open the menu, and tap a line to read what it does and to change it. The pictures stand in for your cameras.</p>';if($('#why').innerHTML!=h)$('#why').innerHTML=h}
/* the lamp of every button: r = red, g = green, from Keys Mode in the menu; 0 = off */
let blink=1;const lamp=()=>{const K=V.km=='On'?'r':'g',L={fs:S.hold?.k=='fs',aux:S.hold?.k=='aux',pc:S.pc,inv:S.inv,mix:S.tr=='mix',fix:S.fix,freeze:frz[S.pgm],l1:S.l1,l2:S.l2,timer:S.timer,clock:S.clock,ftb:S.ftb,cut:0,auto:S.push};
 for(let i=1;i<7;i++)L['w'+i]=S.tr==i;for(let i=1;i<4;i++)L['s'+i]=S.sp==i;for(let i=1;i<5;i++){L['g'+i]=S.g[i];L['v'+i]=S.hold?.k=='v'&&S.hold.n==i?blink:S.v[i]}
 for(let i=1;i<14;i++)for(const r of ['p','q']){const id=r+i;L[id]=S.blip==id?blink:S.hold&&r=='q'?waits(r,i):(r=='p'?S.pgm:S.pst)==i}for(const k in L)L[k]=L[k]?K:0;return L};
let sent='';function post(){const L=lamp();document.querySelectorAll('[data-b]').forEach(b=>{const i=b.dataset.b,c=L[i];for(const q of 'rgbony')b.classList.toggle(q+'l',c==q);if(i in L&&!/^(cut|auto)$/.test(i)){const on=!!c;if(b.getAttribute('aria-pressed')!=String(on)&&!(S.hold||S.blip))b.setAttribute('aria-pressed',on)}});
 document.querySelectorAll('.outs figcaption').forEach((e,i)=>{const t=`SDI OUT ${i+1}: ${V['om'+(i+1)]}`;if(e.textContent!=t)e.textContent=t});if(+$('#bar').value!=S.bar)$('#bar').value=S.bar;
 const s={lamp:L,pgm:S.pgm,pst:S.pst,bar:S.bar,mv:V.mv},j=JSON.stringify(s);if(j!=sent){sent=j;parent.postMessage({sim:{state:s,h:document.documentElement.offsetHeight}},'*')}}
function ui(){if(S.cur&&S.cur.mi!=S.mi)S.cur=null,S.edit=0;osd();why();draw(last/1000);post()}
function go(g){const [k,a,...r]=g.split(':');note='';if(k=='b'){info={b:own(a)||a}}else{const id=r.join(':'),mi=M.findIndex(m=>m.id==a),q=cells.find(q=>q.mi==mi&&q.c.id==id);S.menu=1;S.mi=mi;S.edit=0;S.cur=q&&q.c.k!='info'?q:null;info=q?{c:q}:null}ui();return !!info}

/* ---------- input ---------- */
let ht,heldDown=0;document.addEventListener('pointerdown',e=>{heldDown=0;const b=e.target.closest('[data-b]')?.dataset.b;if(/^v[1-4]$/.test(b))ht=setTimeout(()=>{heldDown=1;press(b,1)},700)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.b){if(heldDown&&e.detail){heldDown=0;return}return press(d.b)}note='';const c=info?.c?.c;
 if(d.i!=null){S.mi=+d.i;S.edit=0;into()}else if(d.c){const [ri,ci]=d.c.split('.').map(Number),q=cells.find(q=>q.mi==S.mi&&q.ri==ri&&q.ci==ci);info={c:q};if(q.c.k!='info'){if(S.cur==q&&q.c.k!='act')S.edit=+!S.edit;else{S.cur=q;S.edit=0}}}
 else if(d.d)change(c,Math.sign(d.d),Math.abs(d.d));else if(d.v!=null)set(c,c.v.find(v=>String(v)==d.v));else if(d.run)act(c.id);else return;ui()});
function bar(v){if(cd&&left()>0){note='The T-bar does not work while the countdown runs.';return 0}if(run)return 0;const one=V.tb=='One Way Mode';if(one&&S.dir<0){S.bar=v;if(v<=0)S.dir=1;return 1}S.bar=v;if(S.dir>0&&v>=1||S.dir<0&&v<=0){S.dir=-S.dir;done()}return 1}
$('#bar').oninput=e=>{info={b:'tbar'};note='';if(!bar(+e.target.value))e.target.value=S.bar;ui()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act){const h=/^hold:(v\d)$/.exec(g.act);if(h)press(h[1],1);else if(g.act=='bar'){info={b:'tbar'};note='';bar(S.bar>0?0:1);ui()}else press(g.act)}if(g.go)go(g.go)});
function loop(t){const dt=Math.min(200,t-last);if(!document.hidden){if(S.hold||S.blip){const b=calm?1:+(t%700<350);if(b!=blink){blink=b;post()}}else blink=1;
 const to=i=>S.g[i],mv=run||fbk!=S.ftb||[1,2,3,4].some(i=>lay[i]!=to(i));if(mv||t-last>(calm?1e9:100)){last=t;const go1=(v,to,ms)=>v<to?Math.min(to,v+dt/ms):Math.max(to,v-dt/ms);if(fbk!=S.ftb)fbk=go1(fbk,S.ftb,1000);for(let i=1;i<5;i++)lay[i]=go1(lay[i],to(i),500);if(run){run.f=(t-T0)/run.ms;if(run.f>=1){run=null;S.push='';done();ui()}}draw(t/1000)}}requestAnimationFrame(loop)}
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
ui();requestAnimationFrame(loop);window.__sim={S,V,press,go,act,cells,kid,vals,lay,time,left,get O(){return O},get note(){return note},get run(){return run},get fbk(){return fbk}};
})();
