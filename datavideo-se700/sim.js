/* Working copy of the SE-700: buttons and on-screen menu. Lines and values: menus.js, from the instruction manual. */
(()=>{
const $=(q,e=document)=>e.querySelector(q),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PDF='http://resource.datavideo.com/Instruction_Manuals/SE-700_E4_A4_EN.pdf',{M,B,own}=SM,{W,H,mk,rgb,css}=Pic,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* every cell of both menu versions: b = 1 for Basic */
const cells=[];M.forEach((m,mi)=>[m.rows,m.basic].forEach((R,b)=>R&&R.forEach((r,ri)=>r&&r[1].forEach((c,ci)=>c&&cells.push({c,mi,ri,ci,b,row:r[0]||[...R.slice(0,ri)].reverse().find(q=>q&&q[0])?.[0]})))));
const D0={};for(const q of cells)if(q.c.d!==undefined)D0[q.c.id]=q.c.d;const basic=mi=>+(V.mm=='Basic'&&!!M[mi].basic),rows=mi=>basic(mi)?M[mi].basic:M[mi].rows;
const V={...D0},S={pgm:1,pst:2,on:{bg:1},tr:'mix',bon:0,bar:0,dir:1,menu:0,mi:0,cur:null,edit:0,user:0,f1:0,save:0,sp:0,fs:1,ftb:0,push:'',pick:null};
let info=null,note='',run=null,T0=0,last=0,fbk=0,da=0;const lib={},mem={},slot={},frz={},cur={};
const snap=c=>{const q=mk();c&&q.getContext('2d').drawImage(c,0,0);return q};
const fr=()=>/50$/.test(V.std)?40:1000/30,SPD=()=>/50$/.test(V.std)?[0,12,25,50]:[0,15,30,60];
/* the 12 patterns with a button, row by row, in the numbers of picture.js. The manual does not show the other 20 */
const PAT=[0,1,5,25,20,2,6,28,18,17,19,29,32];

/* ---------- picture ---------- */
const live=[0,1,2,3,4].map(()=>mk()),inp=live.map(()=>mk()),mat=mk(),bars=mk(),black=mk();
{const g=black.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);const b=bars.getContext('2d');['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{b.fillStyle=c;b.fillRect(i*W/7,0,W/7+1,H)})}
const num0=q=>+q.slice(-1),src=n=>n=='Bars'?bars:n=='Matte'?mat:n=='Freeze'?slot.Freeze||black:n=='Still'?slot['Still FS'+S.fs]||black:/^Input/.test(n)?inp[num0(n)]:slot[n]||black,rowName=i=>i==0?'Black':i==7?'Matte':V['x'+i];
/* input 4 is a title on black, because it is the printed source of the DSK */
function sources(t){for(let i=1;i<5;i++){Pic.source(live[i].getContext('2d'),i==4?5:i,t,i);const g=inp[i].getContext('2d'),m=V['fz'+i];g.filter=`brightness(${V['iw'+i]/100}) saturate(${V['ic'+i]})`;g.drawImage(m=='Freeze'?frz[i]||live[i]:m=='Still'?slot['Input '+i]||black:live[i],0,0);g.filter='none';if(V['ib'+i]){g.globalCompositeOperation='lighter';const b=V['ib'+i]*1.2|0;g.fillStyle=`rgb(${b},${b},${b})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}}
 const g=mat.getContext('2d');g.fillStyle=css(rgb(V['mt.l'],V['mt.s'],V['mt.h']));g.fillRect(0,0,W,H)}
function keyed(im,key,mode,a,m){const c=mk(),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const I=g.getImageData(0,0,W,H),d=I.data;let e=d;if(key){const q=mk().getContext('2d');q.drawImage(key,0,0);e=q.getImageData(0,0,W,H).data}
 const li=V[a+'li']/100,ga=V[a+'g'],op=V[a+'o']/100,hu=V[a+'h'],half=V[a+'r']/2;for(let i=0;i<d.length;i+=4){let v=1;const r=e[i],G=e[i+1],b=e[i+2];if(mode=='Chroma'){const mx=Math.max(r,G,b),mn=Math.min(r,G,b),df=mx-mn;let h=0;if(df)h=mx==r?((G-b)/df+6)%6*60:mx==G?((b-r)/df+2)*60:((r-G)/df+4)*60;let q=Math.abs(h-hu)%360;if(q>180)q=360-q;v=df>50&&q<half?0:1}else if(mode)v=Math.max(0,Math.min(1,(.2126*r+.7152*G+.0722*b)/255*ga+li));d[i+3]=v*op*255}
 g.putImageData(I,0,0);const x=V[m+'l']/100*W,y=V[m+'t']/100*H,r=W-V[m+'r']/100*W,b=H-V[m+'b']/100*H;if(x||y||r<W||b<H){const o=snap(c);g.clearRect(0,0,W,H);if(r>x&&b>y)g.drawImage(o,x,y,r-x,b-y,x,y,r-x,b-y)}return c}
function pip(g){const z=V['p.z']/100;if(!z)return;const c=keyed(src(V['p.src']),null,V.pt=='Chroma'?'Chroma':'','q.','qm.'),w=W*z,h=H*z,x=W/2+V['p.x']/100*W-w/2,y=H/2-V['p.y']/100*H-h/2,q=n=>Math.min(100,V['pc.'+n]+V['pc.a']/2)/100,l=q('l')*W,r=q('r')*W,t=q('t')*H,b=q('b')*H,sw=W-l-r,sh=H-t-b;if(sw<=0||sh<=0)return;const bw=V['pb.w']/100*w*.5,X=x+l*z,Y=y+t*z;
 if(bw){g.fillStyle=css(rgb(V['pb.l'],V['pb.s'],V['pb.h']));g.beginPath();g.rect(X-bw,Y-bw,sw*z+2*bw,sh*z+2*bw);g.rect(X,Y,sw*z,sh*z);g.fill('evenodd')}g.drawImage(c,l,t,sw,sh,X,Y,sw*z,sh*z)}
const key=g=>g.drawImage(V.ks=='Self'?keyed(src(V['k.src']),null,V.kt,'k.','km.'):keyed(src(V['k.fill']),src(V['k.src']),V.kt,'k.','km.'),0,0);
/* the printed Gain of the DSK is 0.0; one is added here, so that the title is visible with the printed values */
const title=(g,a)=>{const k=V['l.g'];V['l.g']=k+1;const im=V.ls=='Self'?keyed(src(V['l.src']),null,V.lt,'l.','lm.'):keyed(src(V['l.fill']),src(V['l.src']),V.lt,'l.','lm.');V['l.g']=k;g.save();g.globalAlpha=a;g.drawImage(im,0,0);g.restore()};
/* page 18 and 51: PIP at the bottom, keyer in the middle, DSK on top */
function layer(bg,p,k){const c=snap(bg),g=c.getContext('2d'),L=V.kp=='Top'&&V.kp2=='Bot'?[[p,pip],[k,key]]:[[k,key],[p,pip]];for(const [a,f] of L)if(a)f(g);return c}
const moves=n=>n==17||n==19||n>28;
function mix(A,C,f){const o=snap(A),g=o.getContext('2d');if(f<=0)return o;if(f>=1){g.drawImage(C,0,0);return o}
 if(S.tr=='mix'||!PAT[V.wn]){g.globalAlpha=f;g.drawImage(C,0,0);g.globalAlpha=1}
 else{const rev=!!S.on.rev,n=PAT[V.wn],p=new Path2D,soft=V.ws/100*70,t=mk(),q=t.getContext('2d');p.addPath(Pic.region(n,rev?1-f:f),new DOMMatrix(moves(n)?[1,0,0,1,V.wx/100*W/2,-V.wy/100*H/2]:[1,0,0,1,0,0]));
  const paint=(im,grow,c)=>{q.globalCompositeOperation='source-over';q.filter='none';q.clearRect(0,0,W,H);q.filter=soft>.5?`blur(${soft/2}px)`:'none';q.fillStyle=q.strokeStyle='#fff';q.fill(p);if(grow){q.lineWidth=grow;q.stroke(p)}q.filter='none';q.globalCompositeOperation='source-in';if(im)q.drawImage(im,0,0);else{q.fillStyle=c;q.fillRect(0,0,W,H)}g.drawImage(t,0,0)};
  if(rev)g.drawImage(C,0,0);if(V.ww&&S.bon)paint(null,V.ww/100*160,css(rgb(V['wb.l'],V['wb.s'],V['wb.h'])));paint(rev?A:C,0)}return o}
const prog=()=>run?Math.max(0,Math.min(1,run.f)):S.dir>0?S.bar:1-S.bar,nx=k=>+(!!S.on[k+'pg']!==!!S.on[k+'pv']);
const with1=(im,a)=>{const c=snap(im);if(a>0)title(c.getContext('2d'),a);return c};
function draw(t){sources(t);const a=src(rowName(S.pgm)),b=src(rowName(S.pst)),A=layer(a,S.on.ppg,S.on.kpg),C=layer(S.on.bg?b:a,nx('p'),nx('k')),f=prog(),Ad=with1(A,da),Cd=with1(C,nx('d'));
 let cp=S.on.pt?A:mix(A,C,f),pg=S.on.pt?Ad:mix(Ad,Cd,f),pv=S.on.pt?mix(Ad,Cd,f):Cd;cur.pgm=snap(pg);if(fbk)for(const q of [pg,cp]){const g=q.getContext('2d');g.fillStyle=`rgba(0,0,0,${fbk})`;g.fillRect(0,0,W,H)}
 const O={'CLN PVW':C,'CLN PGM':cp,'PG + DSK':pg,PVW:pv,PGM:pg},put=(id,im)=>$(id).getContext('2d').drawImage(im,0,0,$(id).width,$(id).height),out=v=>v=='MultiV'?mv:O[v]||src(v);multi(pg,pv,out);put('#pg',pg);for(const i of [1,2,3])put('#o'+i,out(V['o'+i]));put('#mv',mv)}
/* the multiview of page 17 */
const mv=mk(960,540),BX={r:'#ff2a32',g:'#27d35c',b:'#2f6bff'};
function tally(){const R=new Set([rowName(S.pgm)]),G=new Set([rowName(S.pst)]),k=[['p',['p.src']],['k',V.ks=='Split'?['k.src','k.fill']:['k.src']],['d',V.ls=='Split'?['l.src','l.fill']:['l.src']]];for(const [q,L] of k)for(const i of L){if(S.on[q+'pg'])R.add(V[i]);if(nx(q))G.add(V[i])}return [R,G]}
function multi(pg,pv,out){const g=mv.getContext('2d'),[R,G]=tally(),sm=snap(null);g.fillStyle='#000';g.fillRect(0,0,960,540);
 const w=(im,x,y,a,b,t,c)=>{g.drawImage(im,x+2,y+2,a-4,b-4);g.font=`600 ${a>300?24:16}px Barlow,Arial`;g.textAlign='center';const tw=g.measureText(t).width+14,h=a>300?30:21;if(V.ml=='Off'){g.fillStyle='#22262e';g.fillRect(x+a/2-tw/2,y+b-h-4,tw,h)}g.fillStyle='#fff';g.fillText(t,x+a/2,y+b-h*.28-4);if(c){g.strokeStyle=BX[c];g.lineWidth=5;g.strokeRect(x+4.5,y+4.5,a-9,b-9)}};
 w(pv,0,0,480,270,'PVW');w(pg,480,0,480,270,'PGM');if(V.am=='Analog'){g.strokeStyle='#000';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();g.moveTo(494,118+i*22);g.lineTo(500,118+i*22);g.stroke()}g.beginPath();g.moveTo(499,118);g.lineTo(499,248);g.stroke();g.fillStyle='#27d35c';const q=calm?0:Math.sin(last/300)*8;g.fillRect(502,150+q,4,98-q);g.fillRect(508,166-q,4,82+q)}
 [1,2,3,4,5,6].forEach((i,n)=>{const v=V['x'+i],z=/^Input/.test(v)?{Live:'live',Freeze:'frozen',Still:'still',Clip:'clip'}[V['fz'+num0(v)]]:'still',c=R.has(v)&&v!='OFF'?'r':G.has(v)&&v!='OFF'?'g':0;w(src(v),n%4*240,270+(n>3)*135,240,135,(V.mn=='On'?i+' ':'')+v+(V.mi=='On'&&v!='OFF'?' '+z:''),c)});
 [1,2].forEach(i=>w(V['o'+i]=='MultiV'?sm:out(V['o'+i]),240+i*240,405,240,135,'SDI '+i,'b'))}

/* ---------- buttons ---------- */
function done(){if(S.on.pt)return;if(S.on.bg)[S.pgm,S.pst]=[S.pst,S.pgm];for(const k of 'pkd')S.on[k+'pg']=nx(k);da=S.on.dpg}
const PICK={ppv:['p.src','small picture'],kpv:['k.src','key'],kse:['k.fill','fill of the key'],dpv:['l.src','title'],dse:['l.fill','fill of the title']},SET={pse:'pip',kse:'keyer',dse:'dsk'};
function press(id,hold){note='';info={b:own(id)};const m=/^([pq])(\d)$/.exec(id);
 if(hold&&PICK[id]){S.pick=S.pick==id?null:id;if(S.pick){if(/v$/.test(id))S.on[id]=1;note='Now press a button on the PRESET row to choose the source.'}return ui()}
 if(m){const i=+m[2],r=m[1],n=rowName(i);if(r=='q'&&S.pick){const [k,t]=PICK[S.pick];V[k]=n=='OFF'?'Black':n;note=`The ${t} now uses ${V[k]}.`;S.pick=null;return ui()}
  if(r=='p')S.pgm=i;else S.pst=i;if(n=='Still'&&!slot['Still FS'+S.fs])note=`FS${S.fs} is still empty, so the picture is black. Use the menu Stills to load a picture.`;if(n=='Freeze'&&!slot.Freeze)note='Nothing is grabbed yet, so the picture is black. Press GRAB.'}
 else if(/^(bg|rev|pt|ppg|ppv|kpg|kpv|dpv)$/.test(id)){S.on[id]=+!S.on[id];S.pick=null;if(id=='pt'&&S.on.pt)note='Transitions now show on preview only. Program does not change.'}
 else if(id=='dpg')S.on.dpg=+!S.on.dpg;
 else if(SET[id]){S.menu=1;S.mi=M.findIndex(q=>q.id==SET[id]);S.cur=null;S.edit=0;S.pick=null}
 else if(id=='mix'||id=='wipe'){S.tr=id;if(id=='wipe'&&!PAT[V.wn])note='The manual shows only the 12 patterns that have a button. For the others this practice panel shows a mix.'}
 else if(/^w\d+$/.test(id))V.wn=+id.slice(1);
 else if(id=='bon'){S.bon=+!S.bon;if(S.bon&&!V.ww)V.ww=10}else if(id=='bso')V.ws=(V.ws+25)%125;else if(id=='bco')V['wb.h']=(V['wb.h']+60)%360;else if(id=='bsi'){V.ww=V.ww%50+10;S.bon=1}
 else if(id=='grab'){slot.Freeze=snap(cur.pgm);note='The program picture is now behind the FREEZE button.'}
 else if(/^fs\d$/.test(id)){S.fs=+id[2];if(!slot['Still FS'+S.fs])note=`FS${S.fs} is still empty. Use the menu Stills to load a picture.`}
 else if(id=='cut'){if(!run)done()}
 else if(id=='auto'){if(!run){run={f:0,ms:(S.sp?SPD()[S.sp]:V.me)*fr()};T0=performance.now();S.push='auto';if(S.tr=='wipe'&&!PAT[V.wn])note='The manual shows only the 12 patterns that have a button. For the others this practice panel shows a mix.'}}
 else if(id=='ftb')S.ftb=+!S.ftb;else if(/^s\d$/.test(id))S.sp=S.sp==id[1]?0:+id[1];
 else if(id=='f1')S.f1=+!S.f1;else if(id=='f2'){S.save=+!S.save;if(S.save)note='On the switcher you hold F2 for 2 seconds. Now press a USER button to save there, or F2 to stop.'}
 else if(/^u\d$/.test(id)){const n=+id[1]+(S.f1?6:0);if(S.save){mem[n]=keep();S.save=0;note=`Saved in memory ${n}.`}else load(n)}
 else if(id=='menu'){S.menu=+!S.menu;S.cur=null;S.edit=0}
 else if(id=='enter'){if(!S.menu)note='Press MENU first.';else if(!S.cur)step(1);else enter()}
 else if(id=='f3'){if(!S.menu)note='F3 resets while the menu is open.';else{const L=mine().filter(q=>!S.cur||q.ri==S.cur.ri);L.forEach(q=>q.c.d!==undefined&&(V[q.c.id]=q.c.d));note=(S.cur?'This line':'This menu')+' is back to the values that the manual prints.'}}
 else if(/^(up|dn|lt|rt)$/.test(id)){if(!S.menu)note='Press MENU first.';else if(S.edit)change(S.cur.c,/up|rt/.test(id)?1:-1);else if(id=='up'||id=='dn'){const d=id=='up'?-1:1;if(!S.cur)S.mi=(S.mi+d+M.length)%M.length;else row(d)}else step(id=='lt'?-1:1)}
 ui()}
/* moving in the menu */
const mine=()=>cells.filter(q=>q.mi==S.mi&&q.b==basic(S.mi)&&q.c.k!='info'&&q.c.k!='thumb');
function step(d){const L=mine();if(!S.cur){if(d>0)S.cur=L[0]}else{const R=L.filter(q=>q.ri==S.cur.ri),i=R.indexOf(S.cur)+d;S.cur=i<0?null:R[Math.min(i,R.length-1)]}if(S.cur)info={c:S.cur}}
function row(d){const L=mine(),R=[...new Set(L.map(q=>q.ri))],i=R.indexOf(S.cur.ri)+d;if(i<0||i>=R.length)return;const q=L.filter(x=>x.ri==R[i]);S.cur=q.find(x=>x.ci==S.cur.ci)||q[0];info={c:S.cur}}
function enter(){const c=S.cur.c;info={c:S.cur};if(c.k=='act')act(c.id);else S.edit=+!S.edit}
function change(c,d,big=1){const o=V[c.id];if(c.k=='list'){const i=c.v.indexOf(o);set(c,c.v[(i+d+c.v.length)%c.v.length])}else if(c.k=='num'){const [a,b]=c.r,s=(c.st||1)*big;set(c,+Math.max(a,Math.min(b,o+d*s)).toFixed(3))}}
function set(c,v){V[c.id]=v;const f=/^fz(\d)$/.exec(c.id);if(f&&v=='Freeze')frz[f[1]]=snap(live[f[1]]);if(f&&v=='Still'&&!slot['Input '+f[1]])note='No still picture is loaded to this input yet. Use Stills, Load Still.';if(f&&v=='Clip')note='The manual does not explain Clip. In this practice panel the picture stays live.';
 if(/^o[123]$/.test(c.id)&&![V.o1,V.o2,V.o3].includes('MultiV')){V.o3='MultiV';note='One output must show the multiview, so the switcher puts HDMI back to MultiV (page 50).'}
 if(c.id=='mm'){const q=cells.find(q=>q.c==c);S.cur=S.cur&&q;}if(c.id=='wn'&&!PAT[v])note='The manual does not show patterns 13 to 32, so this practice panel shows a mix for them.';if(/^(ww|ws|wb\.)/.test(c.id)&&!S.bon&&V.ww)S.bon=1}
const keep=()=>JSON.parse(JSON.stringify({V,on:S.on,tr:S.tr,bon:S.bon}));
function load(n){const m=JSON.parse(JSON.stringify(mem[n]||null));if(!m){note=`Memory ${n} is empty in this practice panel. Save one first: F2 and a USER button, or the menu User Mems.`;return}Object.assign(V,m.V);Object.assign(S,{on:m.on,tr:m.tr,bon:m.bon});da=S.on.dpg||0;S.user=n<13?n:0;note=`Memory ${n} is loaded.`}
function toSlot(n,im){slot[n]=im;if(/^Input/.test(n))V['fz'+num0(n)]='Still';if(/^Still/.test(n))S.fs=num0(n)}
function act(id){
 if(id=='sload'){const im=lib[V.sn];if(!im)note=`Number ${V.sn} is empty in this practice panel. Press GRAB, then save the picture: Save Still, from Freeze.`;else{toSlot(V.sd,snap(im));note=`Still picture ${V.sn} is now in ${V.sd}.`}}
 else if(id=='ssave'){const im=/^Input/.test(V.ss)?inp[num0(V.ss)]:slot[V.ss];if(!im)note=V.ss+' is empty. Grab or load a picture first.';else{lib[V.sn2]=snap(im);note=`Saved as number ${V.sn2}.`}}
 else if(id=='mload')load(V.m1);else if(id=='msave'){mem[V.m2]=keep();note=`Saved in memory ${V.m2}.`}
 else if(id=='k.auto'||id=='q.auto'){const p=id[0]+'.';V[p+'h']=/Input 1/.test(V[p=='k.'?'k.src':'p.src'])?135:V[p+'h'];note='The switcher looks for the best Hue and Luma by itself.'}
 else if(id=='fd'){Object.assign(V,D0);Object.assign(S,{on:{bg:1},tr:'mix',bon:0,sp:0,ftb:0,cur:null});note='Reset. You see the values that the manual prints.'}
 else note={'std.s':'The format is confirmed.',rn:'The names of the inputs are back to the start.',up:'This works only with a USB stick with the firmware file in the port F/W UPGRADE (page 48).'}[id]||''}

/* ---------- screen ---------- */
const nice=(c,v=V[c.id])=>c.k=='num'?(c.f?(+v).toFixed(c.f):v)+(c.u||''):v===''?'–':v;
const LB={up:'Up',dn:'Down',lt:'Left',rt:'Right'},WN=['','from the left','from the middle to the sides','from the top left corner','cross of two diagonals','from the top','from the middle to top and bottom','from the bottom left corner','plus','square','diamond','circle','heart'];
const bt=(id,t,cl='')=>`<button class="k ${cl}" data-b="${id}" aria-label="${esc(LB[id]||(/^[pq]\d$/.test(id)?(id[0]=='p'?'PROGRAM ':'PRESET ')+t:/^w\d/.test(id)?'Wipe '+WN[id.slice(1)]:/^s\d$/.test(id)?'SPEED '+t:t.replace(/<br>/g,' ')))}">${t}</button>`;
const ic=n=>{const P=['','M0 0h12v24H0z','M8 0h8v24H8z','M0 0h12v12H0z','','M0 0h24v12H0z','M0 8h24v8H0z','M0 12h12v12H0z','M10 0h4v10h10v4H14v10h-4V14H0v-4h10z','M6 6h12v12H6z','M12 3l9 9-9 9-9-9z','M12 5a7 7 0 1 0 .01 0z','M12 21C-3 11 6 1 12 8c6-7 15 3 0 13z'][n];return `<svg viewBox="-2 -2 28 28" aria-hidden="true"><path class="o" d="M0 0h24v24H0z"/>${n==4?'<path class="x" d="M0 0l24 24M24 0L0 24"/>':`<path d="${P}"/>`}</svg>`};
const fs=(t,n,h,x='')=>`<fieldset style="--n:${n}" class="${x}"><legend>${t}</legend>${h}</fieldset>`,seq=(p,L)=>L.map((t,i)=>bt(p+(i+1),t)).join(''),RW=['BLK',1,2,3,4,'STILL','FREEZE','BKG'];
$('#a').innerHTML=`<div class="mon"><figure><canvas id="mv" width="960" height="540"></canvas><figcaption>Multiview, on the HDMI output from the factory. The layout is that of page 17.</figcaption></figure><div><figure><canvas id="pg" width="480" height="270"></canvas><figcaption>Program</figcaption></figure><div class="outs">${[1,2,3].map(i=>`<figure><canvas id="o${i}" width="192" height="108"></canvas><figcaption>${i<3?'SDI '+i:'HDMI'}</figcaption></figure>`).join('')}</div></div></div>
<div class="mid"><div><p class="doc">The menu as the tables of the manual show it. On the switcher it appears on the multiview.</p><div id="osd"></div></div><div id="why" aria-live="polite"></div></div>
<p class="doc">After CUT or AUTO, program and preset change places here. The manual does not describe this.</p><div class="desk"><div class="up">${fs('USER',3,seq('u',[1,2,3,4,5,6].map(i=>'USER<br>'+i))+bt('f1','F1')+bt('f2','F2')+bt('f3','F3'))}<div class="pad">${bt('menu','MENU')}${bt('up','▲')}${bt('lt','◀')}${bt('enter','ENTER')}${bt('rt','▶')}${bt('dn','▼')}</div>
${fs('WIPES and BORDER',6,[[1,2,3,4],['bon','bso'],[5,6,7,8],['bco','bsi'],[9,10,11,12],['rev','grab']].map(r=>r.map(i=>typeof i=='number'?bt('w'+i,ic(i)):bt(i,{bon:'BDR<br>ON/OFF',bso:'BDR<br>SOFT',bco:'BDR<br>COLOR',bsi:'BDR<br>SIZE',rev:'REV',grab:'GRAB'}[i])).join('')).join(''),'wp')}${fs('FRAME STORE',2,bt('fs1','FS1')+bt('fs2','FS2')+bt('fs3','FS3')+bt('bg','TRANS<br>BG'))}
${fs('PIP, KEYER, DSK',3,[['ppg','kpg','dpg','PGM'],['ppv','kpv','dpv','PVW'],['pse','kse','dse','SETUP']].map(r=>[0,1,2].map(i=>bt(r[i],['PIP','KEYER','DSK'][i]+'<br>'+r[3])).join('')).join(''))}</div>
<div class="low"><div class="rows">${['p','q'].map(r=>fs(r=='p'?'PROGRAM':'PRESET',8,RW.map((t,i)=>bt(r+i,String(t),'b')).join(''))).join('')}</div><div class="tb"><label for="bar">T-bar</label><input type="range" id="bar" min="0" max="1" step=".01" value="0"></div><div class="tk"><span></span>${bt('ftb','FTB')}<span></span>${seq('s',['1','2','3'])}${bt('pt','PVW<br>TRANS')}${bt('mix','MIX')}${bt('wipe','WIPE')}<div class="ct">${bt('cut','CUT','b')}${bt('auto','AUTO','b')}</div></div></div></div>`;
function osd(){const o=$('#osd');if(!S.menu){o.className='off';o.innerHTML='<p>The menu is closed. Press MENU.</p>';return}
 const R=rows(S.mi),n=Math.max(M.length,R.length),d=document.activeElement?.dataset||{},f=d.c?`[data-c="${d.c}"]`:d.m?`[data-m="${d.m}"]`:'';o.className=V.mc=='Grey'?'gy':'';
 o.innerHTML=`<table><caption>${esc(M[S.mi].n)}</caption>${[...Array(n).keys()].map(ri=>{const r=R[ri],m=M[ri];return `<tr><th class="${ri==S.mi?S.cur?'sel':'on':m?'':'no'}">${m?`<button data-m="${ri}" ${ri==S.mi?'aria-current="true"':''}>${m.n}</button>`:''}</th><th class="${r?'':'e'}">${r?esc(r[0]):''}</th>${[0,1,2].map(ci=>{const c=r?.[1][ci];if(!c)return '<td class="n"></td>';const on=S.cur?.c==c;return `<td class="${on?S.edit?'ed':'on':''}">${c.k=='thumb'?thumb(c):`<button data-c="${ri}.${ci}" aria-label="${esc((r[0]||'')+' '+(c.n||c.l)+(c.k=='num'||c.k=='list'?', '+nice(c):''))}">${c.l?`<span>${esc(c.l)}</span>`:''}${c.k=='num'||c.k=='list'?`<b>${esc(nice(c))}</b>`:''}</button>`}</td>`}).join('')}</tr>`}).join('')}</table>`;
 /* page 51: the three small pictures are black and white, in 8 steps */
 o.querySelectorAll('canvas').forEach(c=>{const im=lib[c.dataset.n];if(im){const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,96,54);const I=g.getImageData(0,0,96,54),d=I.data;for(let i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=Math.round((.21*d[i]+.72*d[i+1]+.07*d[i+2])/36.43)*36.43;g.putImageData(I,0,0)}});if(f)o.querySelector(f)?.focus({preventScroll:true})}
const thumb=c=>{const n=V.sn+ +c.id.slice(1);return n<0?'<div class="th">–</div>':`<div class="th"><canvas width="96" height="54" data-n="${n}"></canvas><small>${n}</small></div>`};
const pages=p=>`<p class="pg">${[].concat(p||[]).map(n=>`<a href="${PDF}#page=${n}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(' ')}</p>`;
function why(){let h=note?`<p class="note">${esc(note)}</p>`:'';if(info?.c){const {c,row}=info.c,n=c.n||(c.k=='act'?c.l:[row,c.l].filter(Boolean).join(': '));h+=`<h2>${esc(n)}</h2><p>${esc(c.what)}</p>`;
  if(c.k=='num')h+=`<div class="ed2"><button data-d="-10" aria-label="10 steps down">−10</button><button data-d="-1" aria-label="Down">−</button><output>${esc(nice(c))}</output><button data-d="1" aria-label="Up">+</button><button data-d="10" aria-label="10 steps up">+10</button></div>${c.rp?`<p class="s">From ${c.r[0]} to ${c.r[1]}.</p>`:`<p class="s">The manual does not give the range. This copy goes from ${c.r[0]} to ${c.r[1]}.</p>`}`;
  if(c.k=='list')h+=`<div class="ch">${c.v.map(v=>`<button data-v="${esc(v)}" aria-pressed="${v===V[c.id]}">${v===''?'–':esc(v)}</button>`).join('')}</div>`;if(c.k=='act')h+=`<div class="ch"><button data-run="1">${esc(c.l)}</button></div>`;h+=pages(c.p)}
 else if(info?.b){const b=B[info.b];h+=`<h2>${esc(b[0])}</h2><p>${esc(b[1])}</p>${pages(b[2])}`}
 else h+='<h2>Practice panel</h2><p>Press 3 on the PRESET row, then AUTO. Tap a line in the menu to read what it does and to change it. The pictures stand in for your cameras; input 4 is a title on black.</p>';if($('#why').innerHTML!=h)$('#why').innerHTML=h}
/* r red, g green, b blue. Blue: SPEED on page 27, USER while saving on page 11, DSK in photos */
const lamp=()=>{const L={...Object.fromEntries(Object.entries(S.on).map(([k,v])=>[k,v&&(/^d/.test(k)?'b':'r')])),['w'+V.wn]:'r',['fs'+S.fs]:'r',mix:S.tr=='mix'&&'r',wipe:S.tr=='wipe'&&'r',bon:S.bon&&'r',menu:S.menu&&'r',f1:S.f1&&'r',f2:S.save&&'r',ftb:(S.ftb||fbk>0)&&'r',auto:S.push&&'r',['p'+S.pgm]:'r',['q'+S.pst]:'g'};if(S.sp)L['s'+S.sp]='b';if(S.user&&S.user>6==!!S.f1)L['u'+((S.user-1)%6+1)]='r';if(S.save)for(let i=1;i<7;i++)L['u'+i]='b';for(const k in L)L[k]=L[k]||0;return L};
let sent='';function post(){const L=lamp(),pk=S.pick&&V[PICK[S.pick][0]];document.querySelectorAll('[data-b]').forEach(b=>{const i=b.dataset.b,c=L[i];for(const q of 'rgb')b.classList.toggle('c'+q,c==q);b.classList.toggle('fl',!!(S.save&&/^u/.test(i)||S.pick&&/^q/.test(i)&&(rowName(+i[1])==pk||!RW.some((_,n)=>rowName(n)==pk))));if(!/^(up|dn|lt|rt|enter|cut|auto|f3|grab|bso|bco|bsi|.se)$/.test(i))b.setAttribute('aria-pressed',!!c)});if(+$('#bar').value!=S.bar)$('#bar').value=S.bar;
 const s={lamp:L,pgm:S.pgm,pst:S.pst,bar:S.bar},j=JSON.stringify(s);if(j!=sent){sent=j;parent.postMessage({sim:{state:s,h:document.documentElement.offsetHeight}},'*')}}
function ui(){if(S.cur&&(S.cur.mi!=S.mi||S.cur.b!=basic(S.mi)))S.cur=null,S.edit=0;osd();why();draw(last/1000);post()}
function go(g){const [k,a,...r]=g.split(':');note='';if(k=='b'){if(!B[a])return false;info={b:a}}else{const id=r.join(':'),mi=M.findIndex(m=>m.id==a);let q=cells.find(q=>q.mi==mi&&q.c.id==id&&q.b==basic(mi));if(!q&&basic(mi)){q=cells.find(q=>q.mi==mi&&q.c.id==id);V.mm='Advanced';note='This line is only in the Advanced menu, so Menu Mode is Advanced now.'}if(!q)return false;S.menu=1;S.mi=mi;S.edit=0;S.cur=/info|thumb/.test(q.c.k)?null:q;info={c:q}}ui();return !!info}

/* ---------- input ---------- */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const b=e.target.closest('[data-b]')?.dataset.b;if(PICK[b])ht=setTimeout(()=>{held=1;press(b,1)},600);if(b=='f2')ht=setTimeout(()=>{held=1;if(!S.save)press('f2')},2000)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.b){if(held&&e.detail){held=0;return}return press(d.b)}note='';const c=info?.c?.c;
 if(d.m!=null){S.mi=+d.m;S.cur=null;S.edit=0;info=null}else if(d.c){const [ri,ci]=d.c.split('.').map(Number),q=cells.find(q=>q.mi==S.mi&&q.ri==ri&&q.ci==ci&&q.b==basic(S.mi));info={c:q};if(q.c.k!='info'){if(S.cur?.c==q.c&&q.c.k!='act')S.edit=+!S.edit;else{S.cur=q;S.edit=0}}}
 else if(d.d)change(c,Math.sign(d.d),Math.abs(d.d));else if(d.v!=null)set(c,c.v.find(v=>String(v)==d.v));else if(d.run)act(c.id);else return;ui()});
function bar(v){if(run)return 0;S.bar=v;if(S.dir>0&&v>=1||S.dir<0&&v<=0){S.dir=-S.dir;done()}return 1}
$('#bar').oninput=e=>{info={b:'tbar'};note='';if(!bar(+e.target.value))e.target.value=S.bar;ui()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act){if(g.act=='bar'){info={b:'tbar'};note='';bar(S.dir>0?1:0);ui()}else if(/^hold:/.test(g.act))press(g.act.slice(5),1);else press(g.act)}if(g.go)go(g.go)});
function loop(t){const dt=Math.min(200,t-last);if(!document.hidden){const to=S.on.dpg?1:0,mv=run||fbk!=S.ftb||da!=to;if(mv||dt>(calm?1e9:90)){last=t;const st=(v,to,n)=>v<to?Math.min(to,v+dt/(n*fr())):Math.max(to,v-dt/(n*fr()));if(da!=to)da=st(da,to,V.dt);if(fbk!=S.ftb){fbk=st(fbk,S.ftb,V.ft);if(fbk==S.ftb)post()}if(run){run.f=(t-T0)/run.ms;if(run.f>=1){run=null;S.push='';done();ui()}}draw(t/1000)}}requestAnimationFrame(loop)}
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
S.menu=1;ui();requestAnimationFrame(loop);window.__sim={S,V,press,go,act,cells,slot,lib,mem,get note(){return note},get run(){return run},get fbk(){return fbk},get da(){return da}};
})();
