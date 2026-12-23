/* Touch screen of the JVC RM-LP100. Every screen follows a picture in the instructions B5A-1936-00 (pages 9, 12, 16 to 18, 20);
   the STREAMING mark and the unlit PT ACTIVE button follow the firmware V0323 notes B5A-4601-00.
   panelBoxes(state) gives the boxes of the current screen on an 800 x 480 grid. The working menu makes buttons of them and the 3D model draws them. */
const SETS={LIVE:['AE LEVEL','SPEED','NONE','FOCUS','REC'],EXPOSURE:['GAIN','SHUTTER','IRIS','EXPOSURE','STREAMING'],'WHITE BALANCE':['WB R','WB B','NONE','WB','AWB TRIGGER']};
const KEYS=['F1','F2','F3','USER1','USER2'],FKN=['WB R/B','AE LEVEL','SPEED','SHUTTER','GAIN','IRIS','FOCUS','DETAIL'],FF3=['NONE','ZOOM','IRIS','FOCUS'],FUS=['EXPOSURE','WHITE BALANCE','AWB TRIGGER','FOCUS','STREAMING','REC'];
const panelStart=()=>({scr:'home',mode:'VIEW',tab:'Position',pg:1,cg:1,cam:0,pos:0,pt:true,fn:['AE LEVEL','SPEED','NONE','EXPOSURE','FOCUS'],ex:'',wb:'',fo:'',stream:false,rec:false,store:{},sel:null,on:'',grp:{},def:false,ip:{},fld:'ip0',mg:10,mc:10});
const posKey=(s,p,g=s.pg)=>[s.cg,s.cam,g,p].join('.');
function panelBoxes(s){const o=[],b=(k,x,y,w,h,t,a,x2={})=>o.push({k,x,y,w,h,t,a,...x2});
 const grid=(k,x,y,fn,act)=>{for(let i=0;i<10;i++)b(k,x+(i%5)*96,y+(i/5|0)*81,81,63,String(i+1),act&&act(i+1),fn?fn(i+1):{})};
 const home=()=>b('blk',7,408,121,66,'HOME','home',{ic:'home'}),enter=(on=true)=>b('blk',143,408,121,66,'ENTER',on?'enter':null,{ic:'enter',dis:!on});
 const val=n=>n=='EXPOSURE'?s.ex:n=='WB'||n=='WHITE BALANCE'?s.wb:n=='FOCUS'?s.fo:'';
 const keys=on=>{[[0,7],[1,7]].forEach(([i,x])=>b('fn',x,75+i*80,122,68,s.fn[i],'assign:'+i,{hd:KEYS[i],on:on==i,v:''}));b('fn',7,236,122,68,s.fn[2],'assign:2',{hd:'F3',on:on==2});[3,4].forEach(i=>b('fn',148,75+(i-3)*80,122,68,s.fn[i],'assign:'+i,{hd:i==3?'USER 1':'USER 2',on:on==i,v:val(s.fn[i])}))};
 const crumbs=(t,back)=>{b('txt',150,12,500,30,t);if(back)b('blk',708,6,84,50,'↩',back,{big:1,n:'Back'});b('line',12,64,776,2)};
 const pad=(x,y)=>{b('panel',x,y,790-x,470-y);['1','2','3','4','5','6','7','8','9','CLEAR','0','BS'].forEach((t,i)=>b('wht',x+16+(i%3)*96,y+46+(i/3|0)*79,82,66,t,'pad:'+t,{sm:t.length>1}))};
 const field=(id,x,y,w)=>b('field',x,y,w,40,s.ip[id]??'0','field:'+id,{on:s.fld==id,n:'Number field'});
 if(s.scr=='home'){
  for(const [i,t,x,c] of [[0,'VIEW',7,'cyan'],[1,'STORE',117,'orange'],[2,'DELETE',227,'green']])b('top',x,7,107,54,t,'mode:'+t,{c:s.mode==t?c:''});
  b('top',338,7,107,54,'PT\nACTIVE','pt',{c:s.pt?'purple':''});b('stat',459,3,160,58,'Position\nGroup',null,{v:s.pg});b('stat',628,3,160,58,'CAM\nGroup',null,{v:s.cg});
  keys(-1);if(s.stream)b('pill',152,253,120,22,'STREAMING');
  ['LIVE','EXPOSURE','WHITE\nBALANCE'].forEach((t,i)=>b('top',7+i*89,319,87,62,t,'set:'+t.replace('\n',' '),{sm:1}));b('line',7,396,264,2);
  b('blk',7,408,121,66,'SETTINGS','settings',{ic:'gear'});if(s.mode!='VIEW')enter(!!s.pos&&s.tab=='Position');
  b('panel2',292,115,498,177);b('panel',292,292,498,182);['Position','Position Group','CAM Group'].forEach((t,i)=>b('tab',292+i*167,76,163,39,t,'tab:'+t,{on:s.tab==t}));
  const has=(p,g)=>s.cam&&s.store[posKey(s,p,g)];
  grid('dk',307,131,n=>s.tab=='Position'?{on:s.pos==n,yel:has(n)}:s.tab=='Position Group'?{on:s.pg==n,yel:Array.from({length:10},(_,i)=>has(i+1,n)).some(Boolean)}:{on:s.cg==n},n=>'num:'+n);
  b('cap',441,295,200,22,'CAMERA');grid('wht',307,322,n=>({on:s.cam==n}),n=>'cam:'+n);
 }else if(s.scr=='assign'){const i=s.key,l=i<2?FKN:i==2?FF3:FUS;keys(i);b('line',7,320,264,2);b('panel',288,62,502,248);
  l.forEach((t,j)=>{const plain=i>1&&!['IRIS','FOCUS'].includes(t);b(plain?'pick':'fn2',310+(j%3)*154,76+(j/3|0)*80,136,68,t,'pick:'+t,{on:s.sel==t,v:i>2&&t=='FOCUS'?'AUTO/MANU':''})});home();enter();
 }else if(s.scr=='settings'){b('txt',150,12,500,30,'SETTINGS');b('frame',48,86,704,148,'CAMERA');b('frame',48,250,704,148,'CONTROLLER');
  b('blk',218,128,166,96,'Video','scr:video',{ic:'video',up:1});b('blk',416,128,166,96,'MENU Control','scr:menu',{ic:'menu',up:1});b('blk',115,292,170,96,'Function','scr:function',{ic:'func',up:1});b('blk',314,292,170,96,'Network','scr:network',{ic:'net',up:1});b('blk',515,292,170,96,'Touch Screen','scr:touch',{ic:'touch',up:1});home();b('blk',558,408,232,66,'Open Source License','osl',{up:0});
 }else if(s.scr=='video'){crumbs('SETTINGS > Video','settings');['ALL CAMERAS','CAMERA Group','Single'].forEach((t,i)=>b('blk',119+i*199,165,168,96,t,'scr:'+['all','group','single'][i],{ic:['all','grp','cam'][i],up:1}));home();
 }else if(['all','group','single'].includes(s.scr)){crumbs('SETTINGS > Video > '+{all:'ALL CAMERAS',group:'CAMERA Group',single:'Single'}[s.scr],'scr:video');b('blk',12,326,121,66,'ON','on:ON',{chg:s.on=='ON'});b('blk',146,326,121,66,'OFF','on:OFF',{chg:s.on=='OFF'});home();enter(!!s.on);
  if(s.scr!='all'){b('panel2',292,82,498,198);b('cap',412,88,260,24,'CAMERA Group',null,{lt:1});grid('dk',307,122,n=>({chg:s.scr=='group'?s.grp[n]:s.grp.g==n}),n=>'vg:'+n)}
  if(s.scr=='single'){b('panel',292,280,498,194);b('cap',441,286,200,24,'CAMERA');grid('wht',307,317,n=>({chg:s.grp.c==n}),n=>'vc:'+n)}
 }else if(s.scr=='menu'){crumbs('SETTINGS > MENU Control','settings');b('blk',220,172,166,92,'MENU','cmenu',{ic:'menu',up:1});b('blk',418,172,166,92,'BACK','cback',{ic:'back',up:1});home();enter();
 }else if(s.scr=='function'){crumbs('SETTINGS > Function','settings');for(const [t,v,x,y] of [['Touch Screen Volume','Standard',20,88],['Brightness','Standard',420,88],['Power Save','10min',20,190]]){b('txt',x,y,360,26,t,null,{sm:1});b('blk',x,y+32,84,54,'<','nov:'+t,{big:1,n:t+', left'});b('val',x+92,y+32,176,54,v);b('blk',x+276,y+32,84,54,'>','nov:'+t,{big:1,n:t+', right'})}
  b('blk',448,222,308,54,'Default Setting','def',{yel2:s.def});b('line',12,308,776,2);b('txt',420,324,360,26,'Setting Data <=> USB',null,{sm:1});b('blk',448,354,148,54,'Import','imp');b('blk',608,354,148,54,'Export','exp');b('txt',560,436,300,24,'V01-00',null,{sm:1});home();enter(s.def);
 }else if(s.scr=='network'){crumbs('SETTINGS > Network','settings');b('blk',218,172,172,96,'CAMERA\nREGISTRATION','scr:camreg',{ic:'cnet',up:1});b('blk',418,172,166,96,'CONTROLLER','scr:controller',{ic:'func',up:1});home();
 }else if(s.scr=='camreg'){crumbs('SETTINGS > Network > CAMERA','scr:network');b('blk',220,172,166,92,'AUTO','auto',{ic:'net',up:1});b('blk',418,172,166,92,'MANUAL','scr:manual',{ic:'touch',up:1});home();
 }else if(s.scr=='manual'){crumbs('SETTINGS > Network > CAMERAS > MANUAL','scr:camreg');b('lab',160,70,130,22,'CAM Group');b('lab',268,70,130,22,'CAM No.');b('blk',58,94,97,40,'<','mc:-1',{big:1,n:'Previous camera'});b('val',163,94,97,40,String(s.mg));b('val',268,94,97,40,String(s.mc));b('blk',373,94,97,40,'>','mc:1',{big:1,n:'Next camera'});b('lab',12,136,130,22,'IP Address',null,{l:1});for(let i=0;i<4;i++)field('m'+i,58+i*105,156,97);b('lab',12,320,130,22,'Port No.',null,{l:1});field('port',58,342,133);b('blk',268,342,202,40,'Password * * * *','field:pw',{chg:s.fld=='pw'});home();enter();pad(486,80);
 }else if(s.scr=='controller'){crumbs('SETTINGS > Network > CONTROLLER','scr:network');['IP Address','Subnet Mask','Default Gateway'].forEach((t,r)=>{b('lab',12,112+r*65,180,22,t,null,{l:1});for(let i=0;i<4;i++)field('c'+r+i,58+i*105,134+r*65,97)});b('lab',12,306,180,22,'MAC Address',null,{l:1});b('val',58,330,305,40,'ff:ff:ff:ff:ff:ff');home();enter();pad(486,80);
 }else if(s.scr=='touch'){b('txt',200,150,400,28,'[ Touch Panel Adj. ]',null,{sm:1});b('txt',200,276,400,28,'Push「USER2」to EXIT.',null,{sm:1});b('box',132,342,26,26,'☒','cal',{n:'Touch here'});b('txt',160,341,180,28,'← Touch here',null,{sm:1})}
 return o}
const PCOL={cyan:['#8be9e6','#2fb5b4'],orange:['#f8bd84','#e08a3c'],green:['#8fe58f','#46b04a'],purple:['#b896ea','#8a5fd0']};
/* canvas version for the 3D model */
function drawPanel(g,W,H,s){const u=W/800;g.save();g.setTransform(u,0,0,H/480,0,0);g.fillStyle='#0b0c0c';g.fillRect(0,0,800,480);g.textAlign='center';g.textBaseline='middle';
 const gr=(b,a,c)=>{const q=g.createLinearGradient(0,b.y,0,b.y+b.h);q.addColorStop(0,a);q.addColorStop(1,c);g.fillStyle=q;g.fillRect(b.x,b.y,b.w,b.h)},tx=(b,t,c,h,dy=0,x)=>{g.fillStyle=c;const L=String(t).split('\n');let z=h;g.font=`600 ${z}px Barlow,Arial,sans-serif`;const m=Math.max(...L.map(l=>g.measureText(l).width));if(m>b.w-6){z=h*(b.w-6)/m;g.font=`600 ${z}px Barlow,Arial,sans-serif`}L.forEach((l,i)=>g.fillText(l,x??b.x+b.w/2,b.y+b.h/2+dy+(i-(L.length-1)/2)*z*1.05))};
 for(const b of panelBoxes(s)){const k=b.k;
  if(k=='top'){const c=PCOL[b.c]||['#efefef','#a9a9ab'];gr(b,...c);if(!b.sm){g.fillStyle=b.c=='purple'?'#7a4fc4':'#b9c94a';g.fillRect(b.x,b.y+b.h-5,b.w,5)}tx(b,b.t,'#111',b.sm?18:21)}
  else if(k=='stat'){g.fillStyle='#4a4c52';g.fillRect(b.x,b.y,b.w/2,b.h);tx({...b,w:b.w/2},b.t,'#d6e64a',17);tx({...b,x:b.x+b.w/2,w:b.w/2},b.v,'#d6e64a',46)}
  else if(k=='fn'||k=='fn2'){gr(b,...(b.on?['#fbc98f','#e3913f']:['#f2f2f2','#a8a8aa']));if(b.hd){g.fillStyle=b.on?'#d8502a':'#3d3f44';g.fillRect(b.x,b.y,b.w,18);tx({...b,h:18},b.hd,'#fff',17)}if(b.v!=null){g.fillStyle='#0b0c0c';g.fillRect(b.x+4,b.y+b.h-24,b.w-8,20);if(b.v)tx({...b,y:b.y+b.h-24,h:20},b.v,'#5fe07a',17)}tx(b,b.t,'#111',19,b.v!=null?(b.hd?-2:-10):b.hd?8:0)}
  else if(k=='pick'){gr(b,...(b.on?['#fbc98f','#e3913f']:['#f2f2f2','#a8a8aa']));tx(b,b.t,'#111',18)}
  else if(k=='tab'){gr(b,...(b.on?['#d39a35','#a8741c']:['#6d6f75','#4d4f55']));tx(b,b.t,'#fff',20)}
  else if(k=='panel2'){g.fillStyle='#85878d';g.fillRect(b.x,b.y,b.w,b.h)}else if(k=='panel'){g.fillStyle='#e6e7e8';g.fillRect(b.x,b.y,b.w,b.h)}
  else if(k=='dk'){gr(b,...(b.on?['#d9973f','#a96a17']:['#6f7177','#4a4c52']));tx(b,b.t,b.yel?'#e6f04a':'#fff',40);if(b.chg){g.strokeStyle='#e6f04a';g.lineWidth=4;g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4)}}
  else if(k=='wht'){gr(b,...(b.on?['#f8b65f','#e08a2c']:['#fff','#aeafb2']));tx(b,b.t,'#111',b.sm?20:40);if(b.chg){g.strokeStyle='#c46a10';g.lineWidth=4;g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4)}}
  else if(k=='blk'){gr(b,...(b.yel2?['#f3e35a','#c9b321']:['#6a6c70','#161718']));tx(b,b.t,b.dis?'#6b6d72':b.yel2?'#111':'#fff',b.big?32:19,b.ic?b.h*.24:0);if(b.chg){g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4)}}
  else if(k=='line'){g.fillStyle='#4a4c50';g.fillRect(b.x,b.y,b.w,b.h)}
  else if(k=='cap')tx(b,b.t,b.lt?'#fff':'#111',20);else if(k=='pill'){g.fillStyle='#1c74c8';g.fillRect(b.x,b.y,b.w,b.h);tx(b,b.t,'#fff',17)}
  else if(k=='frame'){g.strokeStyle='#4a4c50';g.lineWidth=2;g.strokeRect(b.x,b.y,b.w,b.h);tx({...b,h:36},b.t,'#fff',18)}
  else if(k=='val'||k=='field'){if(k=='val'){g.fillStyle='#c9cacc';g.fillRect(b.x,b.y,b.w,b.h)}else gr(b,b.on?'#8a8d93':'#55575c','#161718');tx(b,b.t,k=='val'?'#111':'#fff',20)}
  else tx(b,b.t,'#fff',b.sm?19:21)}
 g.restore()}
