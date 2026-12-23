/* Draws the built-in display of the AV-UHS500 as pictured in the operating instructions (pages 22, 23, 28 to 30).
   UHS.draw(ctx, w, h, state) is used by the practice menu and by the screen on the 3D model. Grid: 800 x 480. */
window.UHS=(()=>{
const W=800,H=480,M=UHS_M,O=UHS_O,BTN=[['Background','Color Background'],['Key1','Chroma Key'],['Key2','Key3'],['DSK1','DSK2'],['Time','Camera'],['Project File','SD Card'],['Video Memory','Macro'],['Shot Memory','Event Memory'],['XPT','Multi View Display'],['Input','Output'],['Config','System']];
const idx=n=>M.findIndex(m=>m[0]==n),S0=()=>({on:true,mode:0,g:'Background',top:{},v:{},open:null,num:null,kb:null,hold:0,view:'menu',last:{}});
/* the same setting on two screens keeps one value */
const SAME={'Time|BKGD':'Background|Transition Time','Video Memory (Clip)|Video Memory1':'Video Memory (Still)|Video Memory1','Video Memory (Clip)|Rec1':'Video Memory (Still)|Rec1','Video Memory (Clip)|Rec2':'Video Memory (Still)|Rec2','Video Memory (Clip)|Memory':'Video Memory (Still)|Memory'};
const key=(s,row,k)=>{const [m,i]=row,mn=M[m][0],sn=M[m][2][i][0],p=M[m][2][i][2][k];if(/^(Key|DSK) Priority$/.test(sn))return sn+'|'+k;let b=mn+'|'+sn;
 if(b=='Video Memory (Clip)|Video Memory1'&&k>1)return b+'|'+k;b=(SAME[b]||b)+'|'+k;
 if(/^Input/.test(mn)&&!(sn=='Input'&&!k))b+='@'+(s.v['Input|Input|0']||'IN1');if(/^Output/.test(mn)&&!(sn=='Output'&&!k))b+='@'+(s.v['Output|Output|0']||'SDI OUT1');return b};
const OUTS={'SDI OUT1':'PGM','SDI OUT2':'PVW','SDI OUT3':'AUX1','SDI OUT4':'AUX2','SDI OUT5':'AUX3','HDMI OUT1':'MV1','HDMI OUT2':'MV2'};
const start=(s,row,k)=>{const p=M[row[0]][2][row[1]][2][k],mn=M[row[0]][0];if(mn=='Input'&&p[0]=='Audio Assign')return s.v['Input|Input|0']||'IN1';if(/^Output \(/.test(mn)&&p[0]=='Source'){const o=s.v['Output|Output|0']||'SDI OUT1';return OUTS[o]||'AUX'+o.slice(-1)}return p[3]};
const val=(s,row,k)=>s.v[key(s,row,k)]??start(s,row,k);
const input=s=>s.v['Input|Input|0']||'IN1',output=s=>s.v['Output|Output|0']||'SDI OUT1';
const isH=s=>{const i=input(s);return /^IN\d/.test(i)?s.v['Input|Input|3@'+i]=='HDMI IN':/^IN-/.test(i)&&s.card=='HDMI'},outH=s=>/^HDMI/.test(output(s))||(/^OUT-/.test(output(s))&&s.card=='HDMI');
/* the rows of the menu that is showing: [menu index, sub menu index]. Which rows an input has follows page 110. */
function rows(s){const all=n=>M[idx(n)][2].map((_,i)=>[idx(n),i]);
 if(s.g=='Video Memory')return all(/^Clip/.test(s.v['Video Memory (Still)|Video Memory1|0'])?'Video Memory (Clip)':'Video Memory (Still)');
 if(s.g=='Multi View Display')return [...all(s.g),...all(s.v['Multi View Display|MV|0']=='MV2'?'Multi View Display (MV2)':'Multi View Display (MV1)')];
 if(s.g=='Input'){const i=input(s),h=isH(s),a=all('Input'),b=all(h?'Input (HDMI)':'Input (SDI)'),full=/^IN-/.test(i)||/^SDI IN[5-8]/.test(i);return [...a.slice(0,2),...b.filter(r=>full||r[1]<(h?5:4)),...a.slice(2)]}
 if(s.g=='Output'){const h=outH(s),b=all(h?'Output (HDMI)':'Output (SDI)');return [...all('Output'),...b.filter(r=>h||/^OUT-/.test(output(s))||r[1]<1)]}
 return all(s.g)}
const cell=(s,row,k)=>{const p=M[row[0]][2][row[1]][2][k];return p&&p[0]=='SDI/HDMI'&&!/^IN\d/.test(input(s))?0:p};
const name=s=>{const i=input(s),h=isH(s),t=s.v[(h?'Input (HDMI)':'Input (SDI)')+'|Name|1@'+i];return t?` (${t})`:''};
const title=s=>s.g=='Input'?`Input (${isH(s)?'HDMI':'SDI'}) / ${input(s)}${name(s)}`:s.g=='Output'?`Output (${outH(s)?'HDMI':'SDI'}) / ${output(s)}`:s.g;
const locked=s=>s.g=='System'&&s.v['Config|System Menu|0']=='On';
const FPS=s=>{const f=s.v['System|Format|0']||'1080/59.94i',r=parseFloat(f.split('/')[1]),i=/i$/.test(f);return Math.round(i?r/2:r)};
const time=(s,f,two)=>{if(s.v['Config|Operate|1']=='Frame')return f+'f';const q=FPS(s),z=n=>String(n).padStart(2,'0'),t=Math.floor(f/q);return (t>59?Math.floor(t/60)+'m'+z(t%60):two?z(t):t)+'s'+z(f%q)+'f'};
const frames=(s,v)=>{if(typeof v=='number')return v;const m=/^(\d+)s(\d+)f$/.exec(v);return m?m[1]*FPS(s)+ +m[2]:0};
const show=(s,p,v)=>p[1]=='f'?time(s,frames(s,v)):p[1]=='n'?(v===''||v=='−'?'−':(+v).toFixed(p[2][2]).replace('-','−')+p[2][3]):String(v??'');
const vis=s=>[8,1,4][s.mode];
const KB=['!@#$%^&*()-=789','qwertyuiop[]456',"asdfghjkl;'`123",'zxcvbnm,./ 0'];
/* keyboard keys: [text, x, y, w] on the 800 x 480 grid */
const keys=(()=>{const o=[];KB.forEach((r,y)=>{let x=0;for(const c of r){const w=c==' '?2:1;o.push([c,40+x*48,127+y*47.6,w*48-2]);x+=w}if(y==3)o.push(['DEL',40+13*48,127+y*47.6,46],['BS',40+14*48,127+y*47.6,46])});return o})();
const BARS=['#f4f4f4','#c8c25a','#6ff0ee','#5bd962','#c98cf5','#d01c1e','#2f8ff5','#1a1819'];
function draw(c,w,h,st){const s={...S0(),...st};c.save();c.setTransform(w/W,0,0,h/H,0,0);c.textBaseline='middle';
 const box=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)},t=(q,x,y,z,f='#f2f2f2',al='left',max)=>{c.font=`${z}px Arial,Helvetica,sans-serif`;c.fillStyle=f;c.textAlign=al;max?c.fillText(q,x,y,max):c.fillText(q,x,y)};
 box(0,0,W,H,'#000');if(!s.on){c.restore();return}
 if(s.kb){kb();c.restore();return}
 const pic=(x,y,a,b)=>BARS.forEach((f,i)=>box(x+a*i/8,y,a/8+.5,b,f));
 if(s.view=='pict'){pic(0,0,W,H);c.restore();return}
 const y0=[0,398,240][s.mode],th=26,n=vis(s),rh=[56.4,55,53][s.mode];
 if(s.mode==1)pic(0,0,W,398);if(s.mode==2)sub();
 const R=rows(s),r=Math.min(s.last[s.g]||0,R.length-1),top=Math.max(0,Math.min(s.top[s.g]||0,R.length-n)),lk=locked(s);
 const g=c.createLinearGradient(0,y0,0,y0+th);g.addColorStop(0,'#24262b');g.addColorStop(1,'#050506');box(0,y0,W,th,g);t('MENU: '+title(s),8,y0+th/2+1,17,'#fff','left',780);
 let drop=null;
 for(let i=0;i<n;i++){const q=R[top+i],y=y0+th+i*rh,hh=rh-4,me=top+i==r;if(!q)break;
  box(0,y,132,hh,me?'#ffee33':'#404040');wrap(M[q[0]][2][q[1]][0],8,y+hh/2,me?'#111':'#f2f2f2');
  for(let k=0;k<4;k++){const x=135+k*161,p=cell(s,q,k),v=p&&val(s,q,k),dim=lk?'#6a6a6a':'#f2f2f2';box(x,y,159,hh,'#3d3d3d');if(!p)continue;const ny=y+hh*.27,vy=y+hh*.74,bt=y+hh*.5;
   if(p[1]=='s'||p[1]=='x'){t(p[0],x+79,ny,16,dim,'center',152);if(p[1]=='x'){box(x+30,bt,99,hh*.44,'#0a0a0a');t('Execute',x+79,vy,16,dim,'center')}else for(const [j,z] of ['Off','On'].entries()){const on=v==z;box(x+5+j*75,bt,74,hh*.44,on?'#0a0a0a':'#4a4a4a');t(z,x+42+j*75,vy,16,on?dim:'#6d6d6d','center')}continue}
   if(p[1]=='n'||p[1]=='f'){const z=s.num&&s.num.r==top+i&&s.num.k==k?s.num.t+'_':show(s,p,v),[a,b]=p[2],f=p[1]=='f'?frames(s,v):+v;t(z,x+154,ny,16,dim,'right');c.font='16px Arial';const zw=c.measureText(z).width;t(p[0],x+5,ny,16,dim,'left',146-zw);box(x+5,y+hh*.68,149,7,'#0a0a0a');if(v!==''&&v!='−')box(x+5,y+hh*.68,Math.max(0,149*(f-a)/(b-a)),7,'#1b6fd8');continue}
   t(p[0],x+5,ny,16,dim,'left',150);box(x+2,bt,155,hh*.46,'#0c0c0c');t(String(v||''),x+5,vy,16,dim,'left',p[1]=='l'?130:148);if(p[1]=='l'){c.fillStyle=dim;c.beginPath();c.moveTo(x+143,vy-5);c.lineTo(x+155,vy-5);c.lineTo(x+149,vy+5);c.fill()}
   if(s.open&&s.open.r==top+i&&s.open.k==k)drop=[x+2,bt+hh*.46,bt,p,v]}
  if(me)box(0,y+hh,780,2,'#ffee33')}
 box(784,y0+th,14,n*rh-4,'#2a2b2f');if(R.length>n){const L=n*rh-4,bh=Math.max(16,L*n/R.length);box(785,y0+th+(L-bh)*top/(R.length-n),12,bh,'#4d6a94')}else box(785,y0+th,12,n*rh-4,'#4d6a94');
 if(drop){const [x,yb,ya,p,v]=drop,L=O[p[2]],at=Math.max(0,L.indexOf(v)),lh=21,room=Math.max(H-yb,ya),m=Math.min(L.length,Math.floor(room/lh),9),up=H-yb<m*lh,y=up?ya-m*lh:yb,f=Math.max(0,Math.min(L.length-m,at-(m>>1)));for(let i=0;i<m;i++){const on=f+i==at;box(x,y+i*lh,155,lh,on?'#ffee33':'#5e5e5e');t(L[f+i],x+5,y+i*lh+lh/2+1,16,on?'#111':'#e8e8e8','left',146)}}
 c.restore();
 function wrap(q,x,y,f){c.font='16px Arial,Helvetica,sans-serif';const L=[''];for(const w of q.split(' ')){const z=L.at(-1)?L.at(-1)+' '+w:w;c.measureText(z).width>120&&L.at(-1)?L.push(w):L[L.length-1]=z}const z=L.length>2?14:16,lh=z+1.5;L.slice(0,3).forEach((l,i)=>t(l,x,y+(i-(Math.min(3,L.length)-1)/2)*lh+1,z,f,'left',120))}
 function sub(){box(0,0,400,240,'#000');pic(402,0,398,240);const gr='#6b6b6b';box(4,4,100,22,gr);t('CBAR',54,16,16,'#fff','center');box(4,32,192,24,gr);t('WIPE PATTERN',100,45,16,'#fff','center');c.strokeStyle='#777';c.strokeRect(4,32,192,122);t('BKGD',52,70,15,'#fff','center');t('PATT',52,94,15,'#fff','center');t('KEY',146,70,15,'#fff','center');t('PATT',146,94,15,'#fff','center');for(const x of [32,126]){c.strokeStyle='#ddd';c.strokeRect(x,110,38,36);box(x+20,112,16,32,'#fff')}
  box(204,4,192,22,gr);t('TRANSITION TIME',300,16,16,'#fff','center');c.strokeRect(204,4,192,150);const ti=idx('Time');M[ti][2].slice(0,6).forEach((q,i)=>{t(q[0].toUpperCase(),220,38+i*20,15);t(time(s,frames(s,val(s,[ti,i],0)),1),384,38+i*20,15,'#f2f2f2','right')});
  box(4,162,392,20,gr);t('USER BUTTON',200,173,15,'#fff','center');const cf=idx('Config'),u=M[cf][2].findIndex(q=>q[0]=='User Button1-4'),AB={'AUX Trans':'AUX TRAN','Effect Dissolve':'EFF DSLV'};for(let i=0;i<8;i++){const x=4+i*49,v=val(s,[cf,u+(i>>2)],i%4),w=(AB[v]||v.toUpperCase()).split(' ');c.strokeStyle='#777';c.strokeRect(x,182,49,56);t('U'+(i+1),x+24,192,14,'#fff','center');t(w[0],x+24,209,13,'#fff','center',46);t(w.slice(1).join(' '),x+24,225,13,'#fff','center',46)}}
 function kb(){const k=s.kb;box(40,28,718,32,'#404040');c.font='18px Arial';const a=k.t.slice(0,k.c);t(k.t,43,45,18);box(43+c.measureText(a).width,54,11,2,'#fff');
  keys.forEach(([q,x,y,w],i)=>{const on=i==k.i,z=q==' '?'Space':q.length>1?q:k.up?q.toUpperCase():q;box(x,y,w,45,on?'#ffee33':'#404040');t(z,x+w/2,y+24,20,on?'#111':'#f2f2f2','center',w-2)});
  ['CURSOR','SHIFT','CLEAR','OK','CANCEL'].forEach((q,i)=>{const x=2+i*160.5;box(x,430,154,42,'#404040');t(`F${i+1}:`,x+4,442,17);t(q,x+4,461,17)});
  t('POSITION',597,341,10,'#aaa','right');t('SELECT',662,341,10,'#aaa','center');t('(PUSH)',662,352,10,'#aaa','center');const j=(x,y,r)=>{c.fillStyle='#4a4a4a';c.beginPath();c.arc(x,y,r,0,7);c.fill()};j(632,388,29);j(632,357,9);box(625,357,14,30,'#666');j(732,380,13);j(732,366,9)}}
return {W,H,BTN,S0,idx,key,val,start,rows,cell,title,locked,frames,time,show,vis,keys,draw,input,output}})();
