/* Working copy of the two SE-500MU control programs for Windows, drawn after the pictures in the manual (printed pages 6, 7, 11, 15, 16 and 20 to 36). Lines and values: menus.js. */
(()=>{
const $=(q,e=document)=>e.querySelector(q),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PDF='http://resource.datavideo.com/Instruction_Manuals/SE-500MU_E4_A4_EN.pdf',OFF=6,{M,B,own,COL,SIZE}=SM,{W,H,mk}=Pic,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cells=M.flatMap((m,mi)=>m.c.map(c=>({c,mi}))),D0={};for(const {c} of cells)if('d' in c)D0[c.id]=c.d;
const V={...D0},S={app:0,mode:'cam',pgm:1,pst:2,on:{},bar:0,dir:1,win:0,mi:0,pick:null,user:0,cam:null,con:1,speed:.5,jx:0,jy:0,store:0,box:''};
const cams=['A','B','C','D'].map((n,i)=>({n,in:i+1,x:0,y:0,z:1,f:0,i:0,wb:'a',fa:1,ia:1,r:128,b:128,m:'Off',jp:'Normal',jt:'Normal',v:'1080p59.94',t:'OFF',pos:{},last:0}));
let info=null,note='',run=null,T0=0,last=0,push=0;const mem={},cur={};
const snap=c=>{const q=mk();q.getContext('2d').drawImage(c,0,0);return q};

/* ---------- picture ---------- */
const raw=mk(),inp=[0,1,2,3,4].map(()=>mk()),mat=mk(),bars=mk(),black=mk();
{const g=black.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);const b=bars.getContext('2d');['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{b.fillStyle=c;b.fillRect(i*W/7,0,W/7+1,H)})}
const CS={White:'#fff',Yellow:'#ff0',Cyan:'#0ff',Green:'#0f0',Magenta:'#f0f',Red:'#f00',Blue:'#00f',Black:'#000'},BW=n=>[0,3,7,13][SIZE.indexOf(n)];
const src=n=>n=='Black'?black:n=='Color Bar'?bars:n=='Background'?mat:inp[+n.slice(-1)],rowSrc=i=>i==0?black:i<5?inp[i]:mat,rowName=i=>['Black','Input 1','Input 2','Input 3','Input 4','Background'][i];
/* what a camera does to its picture. Input 2 is a title, because it is the factory source of the key and the small picture */
function sources(t){const R=raw.getContext('2d');for(let i=1;i<5;i++){const g=inp[i].getContext('2d'),c=S.app&&[...cams].reverse().find(c=>c.in==i),kind=i==2?5:i==4?2:i;if(!c){Pic.source(g,kind,t,i);continue}
  Pic.source(R,kind,t,i);const z=c.z,fx=/H/.test(c.m)?-1:1,fy=/V/.test(c.m)?-1:1;g.save();g.fillStyle='#000';g.fillRect(0,0,W,H);g.filter=`blur(${c.fa?0:Math.abs(c.f)*1.2}px) brightness(${c.ia?1:Math.max(.1,1+c.i*.12)})`;g.translate(W/2,H/2);g.scale(fx*z,fy*z);g.drawImage(raw,-W/2-c.x*W/2*(1-1/z),-H/2+c.y*H/2*(1-1/z));g.restore();
  if(c.wb!='a'){const d=(c.r-c.b)/255;if(d){g.globalCompositeOperation='multiply';g.fillStyle=d>0?`rgb(255,${255-d*110|0},${255-d*190|0})`:`rgb(${255+d*190|0},${255+d*110|0},255)`;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}}}
 const g=mat.getContext('2d');g.fillStyle=CS[V.bc];g.fillRect(0,0,W,H)}
function keyed(im){const c=mk(),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const I=g.getImageData(0,0,W,H),d=I.data,cl=V['k.c']/100,op=V['k.t']/64;for(let i=0;i<d.length;i+=4){let y=(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])/255;if(V['k.m']=='White')y=1-y;d[i+3]=Math.max(0,Math.min(1,(y-cl)/.12+.5))*op*255}g.putImageData(I,0,0);return c}
function pip(g){const z=V['p.z']/100,w=W*z,h=H*z,x=W/2+V['p.x']/100*W-w/2,y=H/2-V['p.y']/100*H-h/2,q=n=>Math.min(100,V['pc.'+n]+V['pc.a']/2)/100,l=q('l')*W,r=q('r')*W,t=q('t')*H,b=q('b')*H,sw=W-l-r,sh=H-t-b;if(sw<=0||sh<=0)return;const bw=BW(V.pw)*.6,X=x+l*z,Y=y+t*z;if(bw){g.fillStyle=CS[V.pc];g.fillRect(X-bw,Y-bw,sw*z+2*bw,sh*z+2*bw)}g.drawImage(src(V['p.src']),l,t,sw,sh,X,Y,sw*z,sh*z)}
function layer(bg,p,k){const c=snap(bg),g=c.getContext('2d');if(p)pip(g);if(k)g.drawImage(keyed(src(V['k.src'])),0,0);return c}
function mix(A,C,f){const o=snap(A),g=o.getContext('2d');if(f<=0)return o;if(f>=1){g.drawImage(C,0,0);return o}
 if(V.tr=='Mix'){g.globalAlpha=f;g.drawImage(C,0,0);g.globalAlpha=1}
 else{const rev=V.rev=='Reverse',n={'Left Right':1,'Top Bottom':2,Center:17}[V.wn],p=Pic.region(n,rev?1-f:f),b=BW(V.ww),clip=im=>{g.save();g.clip(p);g.drawImage(im,0,0);g.restore()};if(rev){g.drawImage(C,0,0);clip(A)}else clip(C);if(b){g.save();g.strokeStyle=CS[V.wc];g.lineWidth=b;g.stroke(p);g.restore()}}return o}
const prog=()=>run?Math.max(0,Math.min(1,run.f)):S.dir>0?S.bar:1-S.bar;
function draw(t){sources(t);const a=rowSrc(S.pgm),b=rowSrc(S.pst),sp=S.on.split&&S.on.ppg,A=layer(a,S.on.ppg&&!sp,S.on.kpg),C=layer(b,S.on.ppv&&!sp,S.on.kpv);let pg=mix(A,C,prog());if(sp){pg=mk();const g=pg.getContext('2d');g.drawImage(src(V['s.src']),W/4,0,W/2,H,0,0,W/2,H);g.drawImage(src(V['p.src']),W/4,0,W/2,H,W/2,0,W/2,H)}
 const put=(id,im)=>$(id).getContext('2d').drawImage(im,0,0,$(id).width,$(id).height);put('#pg',pg);put('#pv',C);const g=$('#mv').getContext('2d');g.fillStyle='#000';g.fillRect(0,0,480,270);for(let i=0;i<4;i++)g.drawImage(inp[i+1],i%2*240+1,(i>>1)*135+1,238,133)}

/* ---------- buttons ---------- */
const swap=k=>{const a=S.on[k+'pg'];S.on[k+'pg']=S.on[k+'pv'];S.on[k+'pv']=a},done=()=>{[S.pgm,S.pst]=[S.pst,S.pgm];swap('p');swap('k')},cam=()=>cams.find(c=>c.n==S.cam);
const show=c=>Object.assign(V,{'c.n':c.n,'c.in':'Input '+c.in,'c.v':c.v,'c.m':c.m,'c.jp':c.jp,'c.jt':c.jt,'c.r':c.r,'c.b':c.b,'c.t':c.t});
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
function zoom(d,k=1){const c=cam();if(!c)return note='Choose a camera first: CAM A to CAM D.';if(!S.speed)note='The slider is at the bottom, so the zoom speed is zero (page 18).';c.z=lim(c.z*(1+d*S.speed*.3*k),1,6)}
function turn(x,y){const c=cam();if(!c)return note='Choose a camera first: CAM A to CAM D.';if(c.jp=='Reverse')x=-x;if(c.jt=='Reverse')y=-y;c.x=lim(c.x+x,-1,1);c.y=lim(c.y+y,-1,1);if(c.z==1)note='The camera shows its widest picture here. Zoom in first, then you see it turn.'}
function press(id){note='';info={b:own(id)};const m=/^([pq])(\d)$/.exec(id);
 if(id=='menu')S.win=+!S.win;
 else if(!S.con)note='The program is not connected to the switcher. Open Menu, Connect, choose Connect and click apply.';
 else if(S.bar>.3&&S.bar<.7&&!/^(z|cam|po|st|wb|fo|ir)/.test(id))note='The T-bar is halfway, so the buttons do not work (page 14). Move it to an end first.';
 else if(m){const i=+m[2];if(m[1]=='q'&&S.pick){V[S.pick]=rowName(i);note=`${S.pick=='p.src'?'The small picture':'The logo'} now uses ${rowName(i)}.`;S.pick=null}else if(m[1]=='p')S.pgm=i;else S.pst=i}
 else if(id=='psrc'||id=='ksrc'){const n=id=='psrc'?'p.src':'k.src';S.pick=S.pick==n?null:n;if(S.pick)note='Now click a button on the PREVIEW row to choose the source.'}
 else if(id=='split'){if(!S.on.ppg&&!S.on.split)note='First turn on the small picture with PIP PGM (page 13).';else S.on.split=+!S.on.split}
 else if(/^(shift|ppg|ppv|kpg|kpv)$/.test(id)){S.on[id]=+!S.on[id];if(id=='ppg'&&!S.on.ppg)S.on.split=0}
 else if(id=='mix')V.tr='Mix';else if(id=='wipe')V.tr='Wipe';else if(id=='w1')V.wn='Left Right';else if(id=='w2')V.wn='Top Bottom';else if(id=='rev')V.rev=V.rev=='Normal'?'Reverse':'Normal';
 else if(id=='cut')done();else if(id=='auto'){if(!run){run={f:0,ms:V.me*(/i\//.test(V.ro)?1000/25:1000/50)};if(/6|5\d\./.test(V.ro.split('/')[1]||''))run.ms*=.833;T0=performance.now()}}
 else if(/^u\d$/.test(id))load(+id[1]+(S.on.shift?3:0));
 else if(/^cam[A-D]$/.test(id)){S.cam=id[3];show(cam());S.store=0}
 else if(!cam())note='Choose a camera first: CAM A to CAM D.';
 else{const c=cam();
  if(id=='wba'){c.wb='a';push=0}else if(id=='wbm'){c.wb='m';push=0;note='Set R-Gain and B-Gain in Menu, Camera.'}else if(id=='wbo'){push=1-push;c.wb='o';if(push)note='Measured. Click One Push again to use the result.';else{c.r=c.b=128;show(c);note='The white balance is set and stored in R-Gain and B-Gain.'}}
  else if(id=='foa')c.fa=1;else if(id=='fom')c.fa=0;else if(id=='ira')c.ia=1;else if(id=='irm')c.ia=0;
  else if(/^fo[-+]$/.test(id)){if(c.fa)note='Focus is on Auto. Click Manual first.';else c.f=lim(c.f+(id[2]=='+'?1:-1),-5,5)}
  else if(/^ir[-+]$/.test(id)){if(c.ia)note='Iris is on Auto. Click Manual first.';else c.i=lim(c.i+(id[2]=='+'?1:-1),-6,6)}
  else if(id=='zin'||id=='zout')zoom(id=='zin'?1:-1);
  else if(id=='store'){S.store=+!S.store;note=S.store?'Store mode. Click 1 to 4 to keep the present position there.':'Store mode is off.'}
  else if(/^po\d$/.test(id)){const n=id[2];if(S.store){c.pos[n]=[c.x,c.y,c.z];c.last=+n;note=`Position ${n} of camera ${c.n} is stored. Click store to leave the store mode.`}else if(!c.pos[n])note=`Position ${n} is empty. Click store and then ${n} to fill it.`;else{[c.x,c.y,c.z]=c.pos[n];c.last=+n}}}
 ui()}
const KEEP=cells.filter(q=>/^(start|pip|crop|key|audio)$/.test(M[q.mi].id)).map(q=>q.c.id);
function load(n){const m=mem[n];if(!m)return note=`User ${n} is empty in this practice copy. Save one first: Menu, User Mems.`;Object.assign(V,m.V);S.on={...m.on,shift:S.on.shift};S.user=n;note=`User ${n} is loaded.`}
function act(id){note='';if(id=='mload')load(+V.m1.slice(-1));else if(id=='msave'){const n=+V.m2.slice(-1);mem[n]={V:Object.fromEntries(KEEP.map(i=>[i,V[i]])),on:{...S.on}};note=`Saved in User ${n}.`}
 else if(id=='conn'){S.con=+(V.co=='Connect');if(S.con)S.box='Connect to machine success!'}
 else if(id=='fd'){for(const i of KEEP)V[i]=D0[i];S.on={};S.user=0;note='The settings are back to the factory values.'}
 else if(id=='scan')note='On a real system the program now looks for cameras. Here four cameras are found: A to D.';
 else if(id=='nscan')note='On a real system the program now looks for the switcher. Then choose its address under IP Select.';
 else note={ss:'The setup is saved.',up:'On a real computer a window opens now to choose the firmware file. The upgrade works only over RS-232 (page 42).',ips:'The address is stored in the switcher.'}[id]||''}
function change(c,v){note='';V[c.id]=v;info={c};if(c.id=='rs'&&v!='none')note='At the next start the program asks which of the two windows you want. Here, use the two buttons at the top.';
 if(c.id=='c.n'){if(v){S.cam=v;show(cam())}else S.cam=null}else if(c.id.startsWith('c.')){const q=cam();if(!q)note='Choose a camera first.';else{const f={'c.in':['in',+String(v).slice(-1)],'c.v':['v',v],'c.m':['m',v],'c.jp':['jp',v],'c.jt':['jt',v],'c.r':['r',v],'c.b':['b',v],'c.t':['t',v]}[c.id];if(f)q[f[0]]=f[1];if(/^c\.[rb]$/.test(c.id)&&q.wb!='m')note='The camera is on '+(q.wb=='a'?'Auto':'One Push')+'. Click Manual under WHITE BALANCE to use these values.'}}
 if(c.id=='is')Object.assign(V,v?{hn:'SE-500MU',mn:'SE-500MU'}:{hn:'',mn:''});if(c.id=='la'&&v!='English')note='Start the program again to see the other language. This copy stays in English.'}

/* ---------- drawing the windows. Places are pixels in the pictures of the manual ---------- */
const at=(x,y,w,h)=>`left:calc(var(--u)*${x});top:calc(var(--u)*${y});width:calc(var(--u)*${w});height:calc(var(--u)*${h})`;
const bt=(id,t,x,y,w,h,fs=14)=>`<button class="k" data-b="${id}" style="${at(x,y,w,h)};font-size:calc(var(--u)*${fs})" aria-label="${esc(/^[pq]\d$/.test(id)?(id[0]=='p'?'PROGRAM ':'PREVIEW ')+t:/^(wb|fo|ir)/.test(id)?{wb:'White balance ',fo:'Focus ',ir:'Iris '}[id.slice(0,2)]+t:/^po/.test(id)?'Position '+t:B[id]?.[0]||t.replace('<br>',' '))}"><span>${t}</span></button>`;
const box=(t,x,y,x2,y2,fs=17)=>`<fieldset style="${at(x,y,x2-x,y2-y)}"><legend style="font-size:calc(var(--u)*${fs})">${t}</legend></fieldset>`,bar=(t,x,y,x2,y2,h,fs)=>`<div class="hb" style="${at(x,y,x2-x,y2-y)}"><b style="height:calc(var(--u)*${h});font-size:calc(var(--u)*${fs})">${t}</b></div>`,st=(x,y,w,h)=>`<i class="st" style="${at(x,y,w,h)}"></i>`;
const row=(r,x,dx,y,w,h,fs)=>['BLK',1,2,3,4,'BKG'].map((t,i)=>bt(r+i,String(t),x+dx*i,y,w,h,fs)).join(''),ic=n=>`<i class="w${n}"></i>`;
const side=h=>`<div class="sd" style="${at(0,0,84,h)}" aria-hidden="true"><span><b>datavideo</b> 4 CHANNEL HD VIDEO SWITCHER <em>SE-500MU</em></span></div>`;
function win0(){const y=v=>v-31;return `<div class="win" style="--w:1330;aspect-ratio:1330/697">${side(697)}<div class="rt" style="${at(938,0,392,697)}"></div><div class="mb" style="${at(938,0,392,75)}"></div>
${box('WIPE',135,y(77),407,y(175))}${box('TRANSITION',135,y(210),316,y(290))}${box('USER MEMORY',135,y(326),398,y(406))}${box('PIP/<br>SPLIT',499,y(77),604,y(407))}${box('LUMAKEY',605,y(77),710,y(407))}${st(490,y(243),10,16)}${st(398,y(358),10,16)}${st(546,y(150),13,66)}${st(652,y(150),13,66)}
${bt('w1',ic(1),147,y(97),74,58)}${bt('w2',ic(2),234,y(97),74,58)}${bt('rev','REV',320,y(97),75,58)}${bt('mix','MIX',147,y(221),74,58)}${bt('wipe','WIPE',234,y(221),74,58)}${bt('split','SPLIT',416,y(221),74,58)}
${[1,2,3].map(i=>bt('u'+i,`USER<br>${i}`,147+(i-1)*87,y(337),74,58)).join('')}${bt('shift','SHIFT',407,y(337),75,58)}${bt('ppg','PGM',515,y(97),75,56)}${bt('ppv','PVW',515,y(214),75,56)}${bt('psrc','SOURCE',515,y(335),75,56)}${bt('kpg','PGM',621,y(97),74,56)}${bt('kpv','PVW',621,y(214),74,56)}${bt('ksrc','SOURCE',621,y(335),74,56)}
${bar('PROGRAM',134,y(441),713,y(572),33,27)}${bar('PREVIEW',134,y(595),713,y(725),33,27)}${row('p',147,92.8,y(486),76,75,20)}${row('q',147,92.8,y(640),76,75,20)}
<button class="mn" data-b="menu" style="${at(1003,y(39),130,62)};font-size:calc(var(--u)*17)"><i><u></u><u></u><u></u></i>Menu</button>
<div class="tb" style="${at(1014,y(142),232,320)}"><i></i><b id="hd"></b><input type="range" id="bar" min="0" max="1" step=".01" aria-label="T-bar"></div>${bt('cut','CUT',1016,y(548),100,92,24)}${bt('auto','AUTO',1148,y(548),100,92,24)}<p class="co" style="font-size:calc(var(--u)*22)">${S.con?'Connected':'not connected'}</p></div>`}
function win1(){const y=v=>v-29,c=S.mode=='cam',R=(i,t,x,Y)=>bt(i,t,x,Y,92,54);return `<div class="win ptc" style="--w:1312;aspect-ratio:1312/685">${side(685)}<div class="pa" style="${at(94,62,573,320)}"></div><div class="jp" style="${at(667,62,645,269)}"></div>
<div class="tabs" style="font-size:calc(var(--u)*20)"><button data-mode="cam" aria-pressed="${c}" style="${at(94,1,215,61)}">CAMERA</button><button data-mode="sw" aria-pressed="${!c}" style="${at(309,1,180,61)}">SWITCHER</button></div><button class="mn" data-b="menu" style="${at(1112,8,130,48)};font-size:calc(var(--u)*20)"><i><u></u><u></u><u></u></i>Menu</button>
${c?`${box('WHITE BALANCE',135,77,626,162,20)}${R('wba','Auto',223,100)}${R('wbm','Manual',335,100)}${R('wbo','One Push',447,100)}${box('FOCUS',135,184,626,270,20)}${R('foa','Auto',177,207)}${R('fom','Manual',289,207)}${R('fo-','-',401,207)}${R('fo+','+',513,207)}${box('IRIS',135,288,627,373,20)}${R('ira','Auto',178,310)}${R('irm','Manual',290,310)}${R('ir-','-',402,310)}${R('ir+','+',514,310)}`
:`${box('TRANSITION',146,y(133),266,y(290),19)}${box('PIP/<br>SPLIT',279,y(133),399,y(290),19)}${box('LUMAKEY',400,y(133),521,y(290),19)}${box('USER MEMORY',146,y(313),521,y(391),19)}${st(521,y(207),32,10)}${st(521,y(347),26,10)}${st(335,y(209),10,20)}${st(455,y(209),10,20)}${R('mix','MIX',161,y(157))}${R('wipe','WIPE',161,y(226))}${R('ppg','PGM',294,y(157))}${R('ppv','PVW',294,y(226))}${R('kpg','PGM',415,y(157))}${R('kpv','PVW',415,y(226))}${R('split','SPLIT',552,y(185))}${[1,2,3].map(i=>R('u'+i,`USER<br>${i}`,161+(i-1)*117.5,y(324))).join('')}${R('shift','SHIFT',546,y(324))}`}
${bt('zin','ZOOM<br>In',739,y(153),72,60)}${bt('zout','ZOOM<br>Out',739,y(237),72,60)}<div class="zs" style="${at(862,y(111),40,228)}"><b id="zh"></b><input type="range" id="zsp" min="0" max="1" step=".05" aria-label="Zoom speed"></div>
<div class="joy" tabindex="0" role="application" aria-label="Joystick, use the arrow keys" style="${at(1030,y(106),236,236)}"><i>▲</i><i>◀</i><i>▶</i><i>▼</i><b id="kn"></b></div>
${'ABCD'.split('').map((n,i)=>bt('cam'+n,`CAM<br>${n}`,903+i*77.3,y(383),57,45,11)).join('')}${bar('POSITION',832,y(435),1260,y(545),20,17)}${[1,2,3,4].map(i=>bt('po'+i,''+i,842+(i-1)*82,y(475),71,55)).join('')}${bt('store','store',1169,y(475),71,55)}
${bar('PROGRAM',94,y(435),810,y(545),20,18)}${bar('PREVIEW',94,y(562),810,y(672),20,18)}${row('p',109,114.8,y(467),95,64,17)}${row('q',109,114.8,y(594),95,66,17)}${bt('cut','CUT',917,y(562),123,87,23)}${bt('auto','AUTO',1081,y(562),123,87,23)}</div>`}
const tabs=()=>M.filter(m=>S.app||!m.m);
function menu(){const m=M[S.mi],one=c=>{const v=V[c.id];let h='';
 if(c.k=='sel')h=`<span class="se ${c.ap?'sh':''}"><select data-s="${c.id}" aria-label="${esc(c.l)}">${c.v.map(x=>`<option${x==v?' selected':''}>${esc(x)}</option>`).join('')}</select></span>${c.ap?`<button class="or sm" data-a="${c.ap}">apply</button>`:''}`;
 else if(c.k=='num')h=`<input type="range" data-n="${c.id}" min="${c.r[0]}" max="${c.r[1]}" value="${v}" style="--f:${(v-c.r[0])/(c.r[1]-c.r[0])*100}%" aria-label="${esc(c.l)}"><button class="ar" data-d="-1" data-i="${c.id}" aria-label="${esc(c.l)} lower">◀</button><button class="ar" data-d="1" data-i="${c.id}" aria-label="${esc(c.l)} higher">▶</button><input class="nb" data-t="${c.id}" value="${v}" inputmode="numeric" aria-label="${esc(c.l)} number">`;
 else if(c.k=='btn')h=`<button class="or" data-a="${c.id}">${esc(c.t)}</button>`;else if(c.k=='ip')h=`<input class="ip" data-t="${c.id}" value="${esc(v)}" aria-label="${esc(c.l)}">`;else h=`<span class="nf">${esc(c.id=='c.ip'?(S.cam?'(not shown in the manual)':''):v)}</span>`;
 return `<div class="ln ${info?.c==c?'on':''}"><button class="lb" data-l="${c.id}">${esc(c.l)}</button><div>${h}</div>${m.reset?`<button class="rs" data-r="${c.id}" aria-label="Reset ${esc(c.l)}">↻</button>`:''}</div>`};
 return `<div class="mw"><nav aria-label="Menu tabs">${tabs().map(q=>`<button data-m="${q.id}" aria-pressed="${q==m}">${q.n}</button>`).join('')}</nav><div class="pg">${m.c.map(one).join('')}<div class="ft">${m.reset?'<button class="gy" data-ra="1">RESET ALL</button>':''}<button class="or" data-ok="1">OK</button></div></div>${S.box?`<div class="dl" role="alertdialog" aria-label="Message"><p>${S.box}</p><button data-bx="1">OK</button></div>`:''}</div>`}
const pages=p=>`<p class="pp">${[].concat(p||[]).map(n=>`<a href="${PDF}#page=${n+OFF}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(' ')}</p>`;
function why(){let h=note?`<p class="note">${esc(note)}</p>`:'';if(info?.c){const c=info.c;h+=`<h2>${esc(c.l)}</h2><p>${esc(c.what)}</p>${c.r?`<p class="s">From ${c.r[0]} to ${c.r[1]} ${c.u}</p>`:''}${c.own&&c.k!='btn'?'<p class="s">The manual gives no factory value for this line.</p>':''}${pages(c.p)}`}else if(info?.b){const b=B[info.b];h+=`<h2>${esc(b[0])}</h2><p>${esc(b[1])}</p>${pages(b[2])}`}
 else h+='<h2>Practice with the control program</h2><p>The switcher has no buttons of its own. You work it with this program. Click 3 on the PREVIEW row, then AUTO. Click Menu for the settings. The pictures stand in for your cameras; input 2 is a title on black.</p>';if($('#why').innerHTML!=h)$('#why').innerHTML=h}
$('#a').innerHTML=`<div class="app" role="group" aria-label="Window Select"><span>Window Select</span><button data-app="0">Se500Mu Control</button><button data-app="1">Se500Mu Ptc Control</button></div><div class="mon"><figure><canvas id="mv" width="480" height="270"></canvas><figcaption>MULTIVIEW output: the four inputs</figcaption></figure><figure><canvas id="pg" width="480" height="270"></canvas><figcaption>PROGRAM output</figcaption></figure><figure><canvas id="pv" width="240" height="135"></canvas><figcaption>Next picture. Only here for practice: the switcher has no output for it</figcaption></figure></div><div class="sc" id="w"></div><div class="mid"><div id="mw" class="sc"></div><div id="why" aria-live="polite"></div></div>`;
let wkey='',mkey='';
function ui(){if(M[S.mi].m&&!S.app)S.mi=0;const k=[S.app,S.mode,S.con].join();if(k!=wkey){wkey=k;$('#w').innerHTML=S.app?win1():win0()}
 const c=cam(),L={mix:V.tr=='Mix'&&'b',wipe:V.tr=='Wipe'&&'b',w1:V.wn=='Left Right'&&'o',w2:V.wn=='Top Bottom'&&'o',rev:V.rev=='Reverse'&&'o',psrc:S.pick=='p.src'&&'r',ksrc:S.pick=='k.src'&&'r',store:S.store&&'r'};for(const i in S.on)if(S.on[i])L[i]='r';L['p'+S.pgm]='r';L['q'+S.pst]='g';if(S.user)L['u'+((S.user-1)%3+1)]='r';if(c){L['cam'+c.n]='r';L[{a:'wba',m:'wbm',o:'wbo'}[c.wb]]='r';L[c.fa?'foa':'fom']='r';L[c.ia?'ira':'irm']='r';if(c.last)L['po'+c.last]='r'}
 document.querySelectorAll('#w [data-b]').forEach(b=>{const i=b.dataset.b,q=L[i];for(const x of 'rgbo')b.classList.toggle(x,q==x);b.classList.toggle('fl',!!(S.pick&&/^q\d/.test(i)||S.store&&/^po/.test(i)&&c?.last!=+i[2]));if(!/^(cut|auto|menu|z|fo[-+]|ir[-+])/.test(i))b.setAttribute('aria-pressed',!!q)});
 document.querySelectorAll('.app button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.app==S.app));handles();
 const mk=S.win?[S.mi,S.app,S.box,S.cam,info?.c?.id,JSON.stringify(M[S.mi].c.map(c=>V[c.id]))].join('|'):'';if(mk!=mkey){mkey=mk;const f=document.activeElement,q=f&&$('#mw').contains(f)?Object.entries(f.dataset).map(([a,b])=>`[data-${a}="${b}"]`).join(''):'';$('#mw').innerHTML=S.win?menu():'';if(q)$('#mw '+q)?.focus({preventScroll:true})}$('#mw').hidden=!S.win;$('.mid').classList.toggle('one',!S.win);
 why();draw(last/1000);size()}
function handles(){const b=$('#bar');if(b){if(+b.value!=S.bar)b.value=S.bar;$('#hd').style.bottom=S.bar*89+'%'}const z=$('#zsp');if(z){if(+z.value!=S.speed)z.value=S.speed;$('#zh').style.bottom=19+S.speed*54+'%';$('#kn').style.transform=`translate(${S.jx*26}%,${-S.jy*26}%)`}}
let sent=0;function size(){const h=document.documentElement.offsetHeight;if(h!=sent){sent=h;parent.postMessage({sim:{h}},'*')}}
function go(g){const [k,a,...r]=g.split(':');note='';S.box='';if(k=='b'){const m=B[a]?.[3];if(m!=null)S.app=m;if(/^(wb|focus|iris)$/.test(a))S.mode='cam';if(B[a])info={b:a}}else{const mi=M.findIndex(m=>m.id==a),c=M[mi]?.c.find(c=>c.id==r.join(':'));if(!c)return false;if(M[mi].m)S.app=1;S.win=1;S.mi=mi;info={c}}ui();return !!info}

/* ---------- input ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,find=i=>cells.find(q=>q.c.id==i).c;if(d.b)return press(d.b);note='';
 if(d.app){S.app=+d.app;info=null}else if(d.mode)S.mode=d.mode;else if(d.m){S.mi=M.findIndex(m=>m.id==d.m);info=null}else if(d.l)info={c:find(d.l)};else if(d.a){const c=cells.find(q=>q.c.id==d.a||q.c.ap==d.a);info={c:c.c};act(d.a)}
 else if(d.i){const c=find(d.i);change(c,lim(+V[c.id]+ +d.d,...c.r))}else if(d.r){const c=find(d.r);change(c,D0[c.id])}else if(d.ra){M[S.mi].c.forEach(c=>V[c.id]=D0[c.id]);note='All lines of this page are back to their factory values.'}else if(d.ok){S.win=0}else if(d.bx)S.box='';else return;ui()});
document.addEventListener('change',e=>{const d=e.target.dataset,i=d.s||d.t||d.n;if(!i)return;const c=cells.find(q=>q.c.id==i).c;let v=e.target.value;if(c.k=='num'){v=Math.round(+v);if(isNaN(v))v=V[i];v=lim(v,...c.r)}change(c,v);mkey='';ui()});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.n){const c=cells.find(q=>q.c.id==d.n).c,n=note;change(c,+t.value);t.style.setProperty('--f',(t.value-c.r[0])/(c.r[1]-c.r[0])*100+'%');$(`[data-t="${d.n}"]`).value=t.value;mkey=[S.mi,S.app,S.box,S.cam,info?.c?.id,JSON.stringify(M[S.mi].c.map(c=>V[c.id]))].join('|');why()}
 else if(t.id=='bar'){if(!S.con){t.value=S.bar;return press('cut')}const v=+t.value;S.bar=v;info={b:'tbar'};note='';if(S.dir>0&&v>=1||S.dir<0&&v<=0){S.dir=-S.dir;done()}ui()}else if(t.id=='zsp'){S.speed=+t.value;info={b:'zoom'};note='';ui()}});
let hold=0;document.addEventListener('pointerdown',e=>{const z=e.target.closest('[data-b=zin],[data-b=zout]'),j=e.target.closest('.joy');if(z&&cam())hold=z.dataset.b=='zin'?1:-1;if(j){info={b:'joy'};note='';const mv=q=>{const r=j.getBoundingClientRect(),x=(q.clientX-r.left)/r.width*2-1,y=1-(q.clientY-r.top)/r.height*2,l=Math.max(1,Math.hypot(x,y)*1.4);S.jx=x*1.4/l;S.jy=y*1.4/l;handles()},up=()=>{S.jx=S.jy=0;handles();removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);ui()};e.preventDefault();mv(e);turn(0,0);why();addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}});
for(const t of ['pointerup','pointercancel'])addEventListener(t,()=>hold=0);
document.addEventListener('keydown',e=>{if(!e.target.closest?.('.joy'))return;const q={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(q){e.preventDefault();note='';info={b:'joy'};turn(...q);ui()}});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)press(g.act);if(g.go)go(g.go)});
function loop(t){const dt=Math.min(.1,(t-last)/1000);if(!document.hidden&&(run||hold||S.jx||S.jy||t-last>(calm?1e9:90))){last=t;if(run){run.f=(t-T0)/run.ms;if(run.f>=1){run=null;done();ui()}}if(hold)zoom(hold,dt*4);if(S.jx||S.jy){const c=cam();if(c)turn(S.jx*dt*1.5,S.jy*dt*1.5)}draw(t/1000)}requestAnimationFrame(loop)}
new ResizeObserver(size).observe($('#a'));ui();requestAnimationFrame(loop);window.__sim={S,V,press,go,act,cells,mem,cams,get note(){return note},get run(){return run}};
})();
