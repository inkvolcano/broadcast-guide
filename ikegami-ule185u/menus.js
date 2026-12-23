/* ULE-185U menu, from the Installation and User's Guide, REV.H (page = PDF page). Only screens that the guide pictures are drawn. */
window.U185_MANUAL='https://www.ikegami.com/dl/_en/c117ddc243b5727b4e77c5344f65f6a0';
{
const O=['Off','On'];
/* kinds: mode = pop-up with a fixed set of values per mode, list = pop-up list, scr = VGA pop-up, cyc = changes in place, ask = are you sure, none */
window.U185={p:{n:'PICTURE',p:12,r:[
['Picture Mode','Standard','mode','Set of picture values. Only User can be changed.',13,{names:['Contrast','Brightness','Color','Sharpness','Tint'],m:{Standard:[50,50,50,50,50],Mild:[45,48,45,50,50],User:[60,50,60,60,50],Dynamic:[60,50,60,60,50]}}],
['Color Temperature','Medium','mode','Color of white. Only User can be changed.',13,{t:'Color Tempera..',names:['Red','Green','Blue'],m:{Cool:[43,50,68],Medium:[50,50,55],Warm:[60,50,25],User:[50,50,50]}}],
['Aspect Ratio','16:9','list','Picture shape. Which ones you can choose depends on the input.',14,['Auto','4:3','16:9','Zoom 1','Zoom 2','Just Scan']],
['Noise Reduction','On','list','Takes noise out of the picture.',14,['Off','Low','Middle','High','Default']],
['Screen','','scr','Place and size of the picture. Only for the VGA input (PC-RGB).',14,[['Auto Adjust'],['Horizontal Pos.',4],['Vertical Pos.',91],['Size',100],['Phase',100]]],
['Pixel Shift','On','cyc','Shifts the picture by itself.',15,['On','Off']],
['Trigger','Off','cyc','Video input that the trigger signal chooses.',15,['Off','VIDEO 1','VIDEO 2']],
['Backlight','80','none','Backlight. The picture of the menu shows it, the text does not explain it.',12]]},
o:{n:'OPTION',p:15,r:[
['OSD Language','English','list','Language of the menu.',16,['English','Español','Français','Deutsch','Italiano']],
['Blending','0%','cyc','How far you see the picture through the menu.',16,['Off','Low','Middle','High']],
['OSD Duration','Off','cyc','How long the menu stays on the screen.',16,['Off','5 Sec','10 Sec','15 Sec']],
['Restore Factory Default','','ask','Sets the monitor back to the factory settings.',16],
['Firmware Update(USB)','','ask','Updates the software of the monitor.',16],
['Key Lock','Off','lock','Locks the buttons.',17],
['DPMS','Off','cyc','Saves power when there is no signal.',15,O],
['Cycle Setup','Off','cyc','Goes through the inputs by itself. This is what page 15 says. Page 17 says pixel shift.',15,O]]}};
window.U185_SRC=['PC - RGB','HDMI','SDI','VIDEO 1','VIDEO 2'];
const opts=r=>r[2]=='mode'?Object.keys(r[5].m).join(', '):r[2]=='list'||r[2]=='cyc'?r[5].join(', '):r[2]=='scr'?r[5].map(x=>x[0]).join(', '):r[2]=='lock'?'On, Off':r[2]=='ask'?'Yes, No':'';
window.U185_TABS=[...Object.entries(U185).map(([k,g])=>({n:g.n[0]+g.n.slice(1).toLowerCase(),p:k=='p'?[12,13,14,15]:[15,16,17],items:g.r.map((r,i)=>({n:r[0],what:r[3],opts:opts(r),p:[r[4]],go:k+':'+i}))})),{n:'Input Source',p:[17],items:[{n:'Input Source',what:'Input that the monitor shows. Opens with the SOURCE button.',opts:U185_SRC.join(', '),p:[17],go:'src:0'}]}];
/* s = {pg, c, src, v:[values], pop:{...}} ; hit(key,x,y,w,h) */
window.U185_DRAW=(c,W,H,s,hit=()=>{})=>{
 c.fillStyle='#050607';c.fillRect(0,0,W,H);if(!s)return;c.save();c.scale(W/1280,H/720);const h=(k,x,y,w,q)=>hit(k,x*W/1280,y*H/720,w*W/1280,q*H/720),SA='Arial,Helvetica,sans-serif',SE='"Century Schoolbook","Century",Georgia,serif';
 const tx=(t,x,y,f,col,al='left')=>{c.font=f;c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y)},poly=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.closePath();c.fill()};
 if(s.pg){const X=74,Y=62;c.fillStyle='#0081c4';c.fillRect(X,Y,1133,531);c.fillStyle='#212121';c.fillRect(X,Y+531,1133,65);const G=c.createLinearGradient(X+850,0,X+1133,0);G.addColorStop(0,'#212121');G.addColorStop(1,'#0070ab');c.fillStyle=G;c.fillRect(X+850,Y+531,283,65);
  c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.moveTo(X+56,Y+244);c.lineTo(X+45,Y+260);c.lineTo(X+56,Y+276);c.stroke();h('left',X+20,Y+220,60,80);
  if(s.pg=='p'){c.fillStyle='#e9e9ec';c.fillRect(X+120,Y+156,221,147);const g=c.createLinearGradient(0,Y+166,0,Y+290);g.addColorStop(0,'#5aa9e6');g.addColorStop(1,'#1c5fae');c.fillStyle=g;c.fillRect(X+130,Y+166,201,126);poly([[X+200,Y+303],[X+262,Y+303],[X+270,Y+330],[X+286,Y+345],[X+178,Y+345],[X+192,Y+330]],'#c9c9cd')}
  else{poly([[X+178,Y+190],[X+206,Y+190],[X+206,Y+246],[X+160,Y+246]],'#e9e9ea');for(const x of [140,218])poly(x<200?[[X+152,Y+250],[X+212,Y+250],[X+212,Y+312],[X+138,Y+312]]:[[X+220,Y+250],[X+276,Y+250],[X+288,Y+312],[X+220,Y+312]],'#e1e1e3');poly([[X+224,Y+160],[X+316,Y+128],[X+340,Y+206],[X+224,Y+244]],'#2f8fdc')}
  tx(U185[s.pg].n,X+234,Y+404,`400 40px ${SA}`,'#fff','center');
  const R=U185[s.pg].r;R.forEach((r,i)=>{const y=Y+94+i*36,off=r[0]=='Screen'&&s.src!='PC - RGB',col=off?'#5e6d75':'#fff';tx(r[0],X+452,y,`400 25px ${SA}`,col);tx(s.v[i],X+1014,y,`400 25px ${SA}`,col,'right');h('r'+i,X+445,y-18,580,36);if(s.c==i&&!s.pop){c.setLineDash([7,5]);c.lineWidth=2;c.strokeStyle='#fff';c.strokeRect(X+443,y-17,580,34);c.setLineDash([])}});
  const a=s.pg=='p'?'#fff':'#5a5a5a',b=s.pg=='o'?'#fff':'#5a5a5a';c.strokeStyle=a;c.lineWidth=4;c.strokeRect(X+170,Y+553,22,16);c.fillStyle=a;c.fillRect(X+178,Y+571,6,5);c.fillRect(X+172,Y+576,18,4);for(const x of [0,13])for(const y of [0,13]){c.fillStyle=b;c.fillRect(X+240+x,Y+552+y,11,11)}h('gp',X+155,Y+535,55,55);h('go',X+225,Y+535,55,55);
  tx('ULE-185U',X+1094,Y+555,`400 25px ${SA}`,'#e8e8e8','right');if(s.src=='HDMI')tx('HDMI: 1080p@60',X+1094,Y+581,`400 25px ${SA}`,'#e8e8e8','right')}
 const P=s.pop;if(P){const YE='#dbe000',GR='#878987',DK='#5a5856',LN='#565654',w=300,rh=50,x=640-w/2;
  if(P.k=='mode'||P.k=='list'||P.k=='scr'||P.k=='src'){const y=360-rh*4,mode=P.k=='mode';c.fillStyle=mode?YE:DK;c.fillRect(x,y,w,rh);c.fillStyle=GR;c.fillRect(x,y+rh,w,rh*6);c.fillStyle=DK;c.fillRect(x,y+rh*7,w,rh);for(let i=2;i<7;i++){c.fillStyle=LN;c.fillRect(x,y+rh*i-1,w,2)}
   if(mode){tx(P.t,x+16,y+rh/2,`600 21px ${SE}`,'#2b2b10');tx(P.v,x+w-16,y+rh/2,`600 21px ${SE}`,'#2b2b10','right');h('i-1',x,y,w,rh)}else if(P.k=='src')tx(P.t,x+w/2,y+rh/2,`600 22px ${SE}`,'#fff','center');else tx(P.t,x+16,y+rh/2,`600 21px ${SE}`,'#fff');
   P.r.forEach((r,i)=>{const yy=y+rh*(i+1),on=P.c==i;if(on){c.fillStyle=YE;c.fillRect(x,yy,w,rh-1)}tx(r,x+w/2,yy+rh/2,`600 21px ${SE}`,on?'#2b2b10':mode&&(!P.user||r.startsWith('Tint'))?'#5f615f':'#fff','center');if(on&&(P.k=='scr'&&i||mode)){poly([[x+8,yy+rh/2],[x+18,yy+rh/2-7],[x+18,yy+rh/2+7]],'#fff');poly([[x+w-8,yy+rh/2],[x+w-18,yy+rh/2-7],[x+w-18,yy+rh/2+7]],'#fff')}h('i'+i,x,yy,w,rh)});
   if(mode&&P.c<0){poly([[x-26,y+rh/2],[x-12,y+rh/2-8],[x-12,y+rh/2+8]],YE);poly([[x+w+26,y+rh/2],[x+w+12,y+rh/2-8],[x+w+12,y+rh/2+8]],YE);h('left',x-40,y,40,rh);h('right',x+w,y,40,rh)}
   if(P.k!='src'){if(!mode)poly([[640,y-24],[630,y-9],[650,y-9]],YE);poly([[640,y+rh*8+24],[630,y+rh*8+9],[650,y+rh*8+9]],YE);tx('↖ MENU',640,y+rh*7.5,`400 23px ${SA}`,'#fff','center');h('menu',x,y+rh*7,w,rh)}else{tx('▶ OK',640,y+rh*7.5,`400 23px ${SA}`,'#fff','center');h('right',x,y+rh*7,w,rh)}}
  else if(P.k=='vol'){c.fillStyle=GR;c.fillRect(540,328,200,76);c.fillStyle='#fff';c.beginPath();c.arc(583,366,33,0,7);c.fill();poly([[565,356],[574,356],[588,343],[588,389],[574,376],[565,376]],'#111');c.strokeStyle='#111';c.lineWidth=3;c.beginPath();c.arc(588,366,14,-1,1);c.stroke();tx(P.v,672,367,`400 32px ${SE}`,'#fff','center')}
  else{c.fillStyle=DK;c.fillRect(420,160,440,400);c.strokeStyle='#777';c.lineWidth=2;c.strokeRect(420,160,440,400);if(P.k=='ask'){tx('Are you sure?',640,308,`600 25px ${SE}`,'#fff','center');c.fillStyle='#120c0b';c.fillRect(420,500,440,60);tx('◀ Yes',438,530,`600 23px ${SE}`,'#fff');tx('No ▶',842,530,`600 23px ${SE}`,'#fff','right');h('left',420,500,220,60);h('right',640,500,220,60)}else if(P.k=='fw'){c.fillStyle=GR;c.fillRect(420,160,440,60);tx('Firmware Update',640,350,`400 20px ${SA}`,'#fff','center');tx('48%',640,384,`600 21px ${SE}`,'#fff','center')}else tx(P.k,640,355,`600 25px ${SE}`,'#fff','center')}}
 c.restore()};
}
