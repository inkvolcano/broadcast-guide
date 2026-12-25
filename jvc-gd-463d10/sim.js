/* Working copy of the menus and buttons of the GD-463D10. Rules from LCT2574-001A-H, pages 6, 7, 12 to 14 and 17 to 22. */
{
const $=i=>document.getElementById(i),cv=$('c');cv.width=1600;cv.height=900;const g=cv.getContext('2d');
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,i.id].join('>'),v:i.d??null};if(i.o&&!i.o.includes(i.d))throw Error('bad start '+c.path);if(i.s){c.s=copy(i.s,[...path,i.id]);c.s.forEach(q=>q.up=c)}return c}),TREE=copy(menuOf(),[]),ALL={};(function w(l){for(const i of l){ALL[i.path]=i;if(i.s)w(i.s)}})(TREE);
const V=p=>ALL[p].v,PF='Picture>Features>',INP=['VIDEO-1','VIDEO-2','HDMI1','HDMI2','HDMI3','PC'],ZOOM=['Auto','Regular','Panoramic','14:9 Zoom','16:9 Zoom','16:9 Zoom Subtitle','Full','Full Native','Slim','Panoramic Zoom'],D3=['LINE BY LINE','SIDE BY SIDE 1','SIDE BY SIDE 2'];
/* example signals */
const SIG={'VIDEO-1':'an ordinary 4:3 picture',HDMI1:'a side-by-side 3D picture',PC:'a computer picture'};
const cam={on:true,inp:'VIDEO-1',d3:'LINE BY LINE',zoom:'Auto',move:0,mute:false,px:0,py:0};
let nav=null,pop=null,scr=null,strip='',say='',t1=0,t2=0,save=null;
const top=()=>nav&&nav[nav.length-1],cur=()=>{const n=top();return n&&n.l.s[n.i]},hdmi=()=>/HDMI/.test(cam.inp),pc=()=>cam.inp=='PC';
function dead(i){const p=i.path;if(p=='Picture>Sharpness')return hdmi()&&'Sharpness is not available with an HDMI input';if(p=='Set Up>PC Setting')return !pc()&&'PC Setting only works with the input PC';if(p=='Picture>Tint')return cam.inp!='VIDEO-1'&&'Tint only works with NTSC';
 if(p.startsWith(PF)){const n=i.n;if(/^(Clear SD|Digital VNR|DigiPure|MPEG Noise Reduction)$/.test(n)&&(hdmi()||pc()))return n+' is not available with this input';if(/^(Pull Down|Color System)$/.test(n)&&pc())return n+' is not available with the input PC';if(/^(Digital VNR|DigiPure|MPEG Noise Reduction|Picture Management)$/.test(n)&&V(PF+'Clear SD')!='Off')return n+' does not work while Clear SD is on';if(n=='Smart Picture'&&V('Picture>Picture Mode')=='Bright')return 'Smart Picture is not available when Picture Mode is Bright'}return 0}
const wait=()=>{clearTimeout(t1);t1=setTimeout(()=>{if(nav||pop){close();draw()}},60000)},close=()=>{nav=pop=scr=null},bar=s=>{strip=s;clearTimeout(t2);t2=setTimeout(()=>{strip='';draw()},5000)};
const row=i=>({n:i.n,v:i.s||i.scr?null:i.bar?null:i.v,q:i.bar?i.v/30:null,sub:!!(i.s||i.scr)&&!(i.path=='Set Up>PC Setting'&&!pc()),dead:!!dead(i)});
function view(){if(!cam.on)return {off:true};const n=k=>(V('Picture>'+k)-15)/15,s=cam.inp,v={src:s=='VIDEO-1'?'sd':s=='HDMI1'?'sbs':s=='PC'?'pc':'none',d3:cam.d3,px:cam.px,py:cam.py,move:cam.move,blue:V('Features>Blue Back')=='On'&&cam.d3!='SIDE BY SIDE 2'};
 v.zoom=cam.zoom=='Auto'?V(PF+'Zoom'):cam.zoom;v.con=1+n('Contrast')*.45;v.bri=1+n('Brightness')*.35;v.sat=Math.max(0,1+n('Color')*.9);v.hue=s=='VIDEO-1'?n('Tint')*30:0;v.bl=1+(V('Picture>Backlight')-24)/60;if(strip)v.strip=strip;
 if(pop)v.menu=pop.k=='av'?{k:'av',cur:pop.i}:pop.k=='zoom'?{k:'zoom',rows:ZOOM,cur:pop.i,v:V(PF+'Zoom')}:{k:'snd',cur:pop.i,rows:[['Cinema Surround',V('Sound>Cinema Surround')],['MaxxBass',V('Sound>MaxxBass')]]};
 else if(scr){const i=scr;v.menu=i.scr=='color'?{k:'color',v:i.v}:i.scr=='zoom'?{k:'zoom',rows:ZOOM,cur:0,v:i.v}:i.scr=='video'?{k:'video',cur:scr.row||0,v:i.v}:{k:'pos'}}
 else if(nav){const l=top().l;v.menu=nav.length==1?{k:'bar',cur:top().i}:l.scr=='hdmi'?{k:'hdmi',cur:top().i,rows:l.s.map(q=>({n:q.id,v:q.v}))}:{k:'list',icon:nav[1].l.n,lv:nav.length-2,title:l.n,cur:top().i,rows:l.s.map(row)}}
 return v}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';if(!cam.on)h=`<b>Standby</b><p>The power lamp is dark. Press the power button.</p><p>${pg(7)}</p>`;
 else if(pop)h=pop.k=='av'?`<b>AV Select</b><p>Pick an input with ▲ ▼ and press OK.</p><p>${pg(13)}</p>`:pop.k=='zoom'?`<b>Zoom</b><p>Pick a picture shape with ▲ ▼ and press OK. Auto follows the signal.</p><p>${pg([14,25])}</p>`:`<b>Sound Effect</b><p>▲ ▼ picks an item and ◀ ▶ changes it.</p><p>${pg(14)}</p>`;
 else if(nav){const i=scr||cur(),o=optT(i),d=dead(i);h=`<b>${esc(i.id)}</b><p>${esc(i.what)}</p>${o?`<p>${i.bar?'From':'Choices:'} ${esc(o)}</p>`:''}${d?`<p><mark>${esc(d)}</mark></p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(i.p)}</p>`}
 else h=`<b>${cam.inp}: ${SIG[cam.inp]||'no signal'}</b><p>3D mode: ${cam.d3}. Zoom: ${cam.zoom}.${cam.mute?' The sound is off.':''}${cam.inp=='HDMI1'?' Press 3D to put the left and the right picture on alternate lines. The lines are drawn thicker than on the real panel.':''}</p>`;
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
let raf=0,last;function draw(){const st=last=view();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,1600,900,last)});tip();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),on:cam.on,lamp:V('Features>Power Lamp')=='On'}}},'*')}
const input=n=>{cam.inp=n;cam.move=0};
const change=(i,d)=>{const q=dead(i);if(q){say=q;return}if(i.bar)i.v=Math.max(0,Math.min(30,i.v+d));else if(i.o)i.v=i.o[(i.o.indexOf(i.v)+d+i.o.length)%i.o.length]};
const wipe=l=>{for(const i of l){if(i.s)wipe(i.s);else if(i.d!=null)i.v=i.d}};
function ok(){if(pop){if(pop.k=='av')input(INP[pop.i]);if(pop.k=='zoom'){cam.zoom=ZOOM[pop.i];cam.move=0;bar(cam.zoom);if(/Subtitle|Native|Slim|Panoramic Zoom/.test(cam.zoom))say='This copy does not draw the effect of '+cam.zoom+', because the manual does not picture it'}pop=null;return}
 if(scr){if(scr.scr=='pos')save=null;scr=null;return}if(!nav)return;const i=cur(),q=dead(i);if(q){say=q;return}if(i.scr&&i.scr!='hdmi'){scr=i;scr.row=0;save=i.scr=='pos'?[cam.px,cam.py]:null;return}if(i.s)nav.push({l:i,i:0})}
const zoomWhy='Moves the picture up or down while the bar with the name of the shape shows';
function act(a){say='';const c0=a.replace(/^m:/,''),front=a!=c0;let c=c0.split(':')[0];const v=c0.includes(':')?c0.slice(c0.indexOf(':')+1):undefined;wait();
 if(front&&V('Features>Control Lock')=='On'){say='Control Lock is on, so the touch buttons do nothing. Use the remote control';draw();return}
 if(c=='close'){cam.on=true;close();strip='';draw();return}if(c=='power'){close();strip='';cam.on=v?v=='ON':!cam.on;draw();return}
 if(!cam.on){say='The monitor is in standby';draw();return}
 if(c=='menuok')c=nav||pop?'ok':'menu';
 const w=front&&!nav&&!pop;if(w&&(c=='up'||c=='down'))c=c=='up'?'chu':'chd';if(w&&(c=='left'||c=='right'))c=c=='left'?'vold':'volu';
 const d=c=='up'||c=='left'?-1:1;
 switch(c){
 case 'menu':if(nav||pop)close();else nav=[{l:{s:TREE,n:''},i:0}];break;case 'ok':ok();break;
 case 'back':if(pop)pop=null;else if(scr){if(save)[cam.px,cam.py]=save;save=scr=null}else if(nav){nav.length>1?nav.pop():nav=null}break;
 case 'up':case 'down':if(pop){const n=pop.k=='av'?6:pop.k=='zoom'?ZOOM.length:2;pop.i=(pop.i+d+n)%n}else if(scr){if(scr.scr=='pos')cam.py=Math.max(-15,Math.min(15,cam.py-d));else if(scr.scr=='video')scr.row=1-(scr.row||0)}else if(nav){const n=top();n.i=(n.i+d+n.l.s.length)%n.l.s.length}else if(strip){if(/Zoom/.test(strip)&&cam.inp=='VIDEO-1'){cam.move=Math.max(-15,Math.min(15,cam.move+d));bar(strip)}say=zoomWhy}break;
 case 'left':case 'right':if(pop){if(pop.k=='zoom'&&!pop.i)change(ALL[PF+'Zoom'],d);if(pop.k=='snd')change(ALL[pop.i?'Sound>MaxxBass':'Sound>Cinema Surround'],d)}else if(scr){if(scr.scr=='pos')cam.px=Math.max(-15,Math.min(15,cam.px+d));else if(scr.scr!='video')change(scr,d)}else if(nav&&nav.length>1){const i=cur();if(!i.s&&!i.scr)change(i,d);else if(dead(i))say=dead(i)}break;
 case 'chu':case 'chd':close();input(INP[(INP.indexOf(cam.inp)+(c=='chu'?1:-1)+6)%6]);break;
 case 'volu':case 'vold':cam.mute=false;say='The volume goes '+(c=='volu'?'up':'down')+'. The manual does not give the range or show the reading';break;
 case 'mute':cam.mute=!cam.mute;say=cam.mute?'The sound is off':'The sound is back';break;
 case 'av':{const o=pop&&pop.k=='av';close();if(!o)pop={k:'av',i:INP.indexOf(cam.inp)};break}
 case 'in':close();input(v);break;case 'zoom':close();pop={k:'zoom',i:ZOOM.indexOf(cam.zoom)};break;case 'sound':close();pop={k:'snd',i:0};break;
 case 'picture':{close();const i=ALL['Picture>Picture Mode'];change(i,1);say='Picture Mode: '+i.v;break}
 case 'd3':cam.d3=D3[(D3.indexOf(cam.d3)+1)%3];say='3D mode: '+cam.d3+(cam.inp=='HDMI1'?'':'. The example 3D signal is on HDMI1');break;
 case 'mode3':cam.d3=v;break;
 case 'display':say='Shows information about the input. The manual does not picture it';break;
 case 'red':say='Turns on Clear SD. The manual does not say which of the two modes it picks, so set it in the menu here';break;
 case 'yellow':if(scr&&scr.scr=='video'&&!scr.row)scr.v=scr.v=='Component'?'Composite':'Component';else say='The yellow button works for VIDEO-1 in Video Setting';break;
 case 'blue':if(scr&&scr.scr=='pos')cam.px=cam.py=0;else if(scr&&scr.scr=='video')say='Opens a list of names for the device. The manual names only DVD and SAT, so this copy leaves the list out';else if(nav&&nav.length>1&&nav[1].l.n=='Picture'&&!scr){ALL['Picture'].s.forEach(i=>{if(i.bar||i.n=='White Balance')i.v=i.d});say='The adjustments of this picture mode are back to where this copy starts'}else say='The blue button works in the Picture menu, in PC Position and in Video Setting';break;
 case 'setv':{const n=v.lastIndexOf('='),i=ALL[v.slice(0,n)],q=v.slice(n+1);i.v=i.bar?+q:q;break}
 }draw()}
function go(path){cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}if(path.startsWith('Set Up>PC Setting'))cam.inp='PC';else if(dead(it)){ALL[PF+'Clear SD'].v='Off';cam.inp='VIDEO-1';if(V('Picture>Picture Mode')=='Bright')ALL['Picture>Picture Mode'].v='Standard'}
 const ch=[];for(let i=it;i;i=i.up)ch.unshift(i);nav=[{l:{s:TREE,n:''},i:TREE.indexOf(ch[0])}];for(let n=1;n<ch.length;n++)nav.push({l:ch[n-1],i:ch[n-1].s.indexOf(ch[n])});if(it.s)nav.push({l:it,i:0});else if(it.scr){scr=it;scr.row=0;save=it.scr=='pos'?[cam.px,cam.py]:null}wait();draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>act(cam.on?(nav||pop?'down':'menu'):'power:ON'));
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Escape:'back',m:'menu',M:'menu',Enter:'ok'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('700 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return nav}};
}
