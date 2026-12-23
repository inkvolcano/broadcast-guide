/* V-600UHD: what the external multi-view monitor shows, how a menu page looks, and which buttons are lit. Used by the 3D model and the practice panel.
   Multi-view: Reference Manual page 9. Menu pages: the pictures on pages 10 to 32. Button colours: pages 5, 6, 18, 20, 23, 24 and 29; where the text gives no colour, Roland's product photos. */
{
const C={off:'#a9acaf',red:'#ff4040',green:'#00c94a',yellow:'#ffd52b',magenta:'#e24fe0',blue:'#2f63ff',light:'#86d6ff',cyan:'#35e0f0',dark:'#7d8083'};
const start=()=>({pw:1,A:1,B:2,t:0,f:0,busy:0,pat:'Wipe1',wp:{k:'Horizontal',r:0},fade:0,fc:[16,16,16],frz:0,ch:[1,2,3,4,5,6,7,8],valid:[1,1,1,1,1,1,0,1],src:['HDMI IN1','HDMI IN2','HDMI IN3','HDMI IN4','SDI IN5','SDI IN6','STILL1','PG'],
 l:[{src:3,pip:0,key:0,pgm:0,pvw:1,h:-480,v:-270,s:30,z:100,vh:0,vv:0,b:10},{src:8,pip:0,key:0,pgm:0,pvw:1,h:-480,v:-270,s:30,z:100,vh:0,vv:0,b:10}],
 mode:'comp',useaux:0,aux:null,sel:'p1w',bank:1,mem:null,saved:[],bk:0,st:0,usr:[0,0],led:['Red','Green'],hdcp:0,mo:0,lab:1,lup:0,big:1,sb:0,sup:1,names:['PGM','PVW',...[1,2,3,4,5,6,7,8].map(i=>'CH.'+i)],lay:'Upper Right',rate:'59.94',fmt:'2160p(UHD)',menu:null});
const HUE=[8,205,40,285,165,335,120,225];
/* a plain tile with the name of the source stands in for every picture */
function scene(g,x,y,w,h,S,xp){const c=S.ch[xp-1];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(!c||!S.valid[c-1]){g.fillStyle='#000';g.fillRect(x,y,w,h);g.restore();return}
 g.fillStyle=`hsl(${HUE[c-1]} 34% 36%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${HUE[c-1]} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.17}px Barlow,Arial,sans-serif`;g.fillText('Ch.'+c,x+w/2,y+h*.27);g.font=`500 ${h*.1}px Barlow,Arial,sans-serif`;g.fillText(S.src[c-1],x+w/2,y+h*.42);g.restore()}
const wipe=(g,x,y,w,h,p,k)=>{const a=p*w,b=p*h;g.beginPath();if(k=='Vertical')g.rect(x,y,w,b);else if(k=='Horizontal Open')g.rect(x+(w-a)/2,y,a,h);else if(k=='Vertical Open')g.rect(x,y+(h-b)/2,w,b);else if(k=='Upper Left')g.rect(x,y,a,b);else if(k=='Upper Right')g.rect(x+w-a,y,a,b);else if(k=='Lower Left')g.rect(x,y+h-b,a,b);else if(k=='Lower Right')g.rect(x+w-a,y+h-b,a,b);else if(k=='Box')g.rect(x+(w-a)/2,y+(h-b)/2,a,b);else g.rect(x,y,a,h)};
/* one layer: an inset, a key (drawn as a title strip) or both. Offsets are drawn on a 1920 x 1080 picture */
function layer(g,x,y,w,h,S,l,i){const q=w/1920;if(l.pip){const W=w*l.s/100,H=h*l.s/100,cx=x+w/2+l.h*q,cy=y+h/2+l.v*q;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.save();g.beginPath();g.rect(cx-W/2,cy-H/2,W,H);g.clip();const z=l.z/100;scene(g,cx-W/2*z+l.vh*q*l.s/100,cy-H/2*z+l.vv*q*l.s/100,W*z,H*z,S,l.src);g.restore();if(l.b){g.lineWidth=Math.max(1,l.b*q);g.strokeStyle='#808080';g.strokeRect(cx-W/2,cy-H/2,W,H)}g.restore()}
 if(l.key){const t=`KEY${i+1}: Ch.${S.ch[l.src-1]||'-'}`;g.font=`700 ${h*.09}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(t).width+h*.1,Y=y+h*(i?.8:.62);g.fillStyle='#fff';g.fillRect(x+w/2-m/2,Y-h*.07,m,h*.14);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.005)}}
function program(g,x,y,w,h,S){scene(g,x,y,w,h,S,S.A);if(S.t>0){g.save();const o=document.createElement('canvas');o.width=Math.ceil(w);o.height=Math.ceil(h);scene(o.getContext('2d'),0,0,o.width,o.height,S,S.B);if(S.pat=='Mix')g.globalAlpha=S.t;else{wipe(g,x,y,w,h,S.t,S.wp.k);g.clip()}g.drawImage(o,x,y,w,h);g.restore()}
 S.l.forEach((l,i)=>l.pgm&&layer(g,x,y,w,h,S,l,i));if(S.fade&&!S.fz){g.save();g.globalAlpha=S.fade;g.fillStyle=`rgb(${S.fc})`;g.fillRect(x,y,w,h);g.restore()}}
const MF='"M PLUS 1 Code","DejaVu Sans Mono",Menlo,Consolas,monospace';
function draw(g,w,h,S){g.save();g.fillStyle='#000';g.fillRect(0,0,w,h);if(!S.pw){g.restore();return}g.scale(w/960,h/540);
 const lab=(n,x,y,a,b)=>{if(!S.lab)return;const z=S.big?(a>300?30:30):15;g.font=`${S.big?700:500} ${z}px ${MF}`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(n).width+10,Y=S.lup?y+z*.66+2:y+b-z*.66-3;g.fillStyle='rgba(40,42,43,.45)';g.fillRect(x+a/2-m/2,Y-z*.6,m,z*1.2);g.fillStyle='#fff';g.fillText(n,x+a/2,Y)};
 if(S.lay!='Upper Right'){g.fillStyle='#fff';g.font='500 24px Barlow,Arial';g.textAlign='center';g.fillText('PGM: '+S.lay,480,250);g.font='400 19px Barlow,Arial';g.fillText('The manual only shows the layout with PGM at the upper right.',480,284);g.restore();return}
 scene(g,0,0,480,270,S,S.B);S.l.forEach((l,i)=>l.pvw&&layer(g,0,0,480,270,S,l,i));program(g,480,0,480,270,S);lab(S.names[1],0,0,480,270);lab(S.names[0],480,0,480,270);
 for(let n=1;n<9;n++){const x=(n-1)%4*240,y=n>4?405:270;scene(g,x,y,240,135,S,n);lab(S.names[n+1],x,y,240,135);
  if(S.sb&&S.ch[n-1]){const Y=S.sup?y+11:y+124;g.font='500 14px '+MF;g.textBaseline='middle';g.fillStyle='#fff';g.textAlign='left';g.fillText('Ch.'+S.ch[n-1],x+5,Y);g.textAlign='right';g.fillText(S.fmt+S.rate,x+235,Y)}
  const c=n==S.A||S.t>0&&n==S.B?'#ff2a22':n==S.B?'#1fdc45':0;g.strokeStyle='#3a3d3e';g.lineWidth=1;g.strokeRect(x+.5,y+.5,239,134);if(c){g.strokeStyle=c;g.lineWidth=4;g.strokeRect(x+2,y+2,236,131)}}
 g.strokeStyle='#3a3d3e';g.lineWidth=2;g.beginPath();g.moveTo(480,0);g.lineTo(480,270);g.moveTo(0,270);g.lineTo(960,270);g.stroke();g.restore()}
/* one menu page: 32 x 17 characters, white on grey, the chosen line or value inverted. M = {title, page, mem, rows:[{t, v, w, cur, ed}], box} */
function menu(g,M){const BG='#565656',cw=31,X=c=>31+c*cw,Y=r=>193+64*r;g.fillStyle=BG;g.fillRect(0,0,1054,1088);g.textBaseline='middle';
 const put=(s,c,y,f)=>{g.fillStyle=f;g.textAlign='center';g.font=`600 58px ${MF}`;[...String(s)].forEach((q,i)=>{if(q==' ')return;if(q=='0')q='O';const m=g.measureText(q).width;g.save();g.translate(X(c+i)+cw/2,y);if(m>cw)g.scale(cw/m,1);g.fillText(q,0,2);g.restore()})},right=(s,y,f)=>put(s,32-String(s).length,y,f);
 const head=(M.mem?M.mem+' ':'')+`[${M.page}]`;put(M.title,0,64,'#fff');right(head,64,'#fff');g.fillStyle='#fff';g.fillRect(31,103,992,5);
 M.rows.forEach((r,i)=>{const y=Y(i),v=r.v??'',w=Math.max(v.length,r.w||0);if(r.cur&&!r.ed){const a=/\S {2,}\S/.test(r.t)?r.t.search(/ {2,}\S/)+r.t.slice(r.t.search(/ {2,}\S/)).search(/\S/):r.t.search(/\S/)<0?(r.t.length||32-v.length):r.t.search(/\S/);g.fillStyle='#fff';g.fillRect(X(a),y-32,X(32)-X(a),64);put(r.t.slice(a),a,y,BG);put(r.t.slice(0,a),0,y,'#fff');right(v,y,BG)}
  else{put(r.t,0,y,'#fff');if(r.ed){g.fillStyle='#fff';g.fillRect(X(32-w),y-32,w*cw,64);right(v,y,BG)}else right(v,y,'#fff')}});
 if(M.box){const b=M.box,y0=Y(b.row)-52,H=5*64-20;g.fillStyle=BG;g.fillRect(20,Y(b.row)-96,1014,448);g.strokeStyle='#fff';g.lineWidth=7;g.strokeRect(40,y0,974,H);const y=Y(b.row),c0=1+b.label.length+(b.label?31-b.label.length-b.s.length-3-b.ext.length:0);if(b.label)put(b.label,1,y,'#fff');put('"',c0,y,'#fff');put('"'+b.ext,c0+1+b.s.length,y,'#fff');
  if(b.ed&&b.pos<b.s.length){g.fillStyle='#fff';g.fillRect(X(c0+1+b.pos),y-32,cw,64)}[...b.s].forEach((q,i)=>put(q,c0+1+i,y,b.ed&&i==b.pos?BG:'#fff'));if(!b.ed&&b.pos<b.s.length){g.fillStyle='#fff';g.fillRect(X(c0+1+b.pos),y+30,cw,5)}
  const cy=y+128,at=(s,c,on)=>{if(on){g.fillStyle='#fff';g.fillRect(X(c),cy-32,s.length*cw,64)}put(s,c,cy,on?BG:'#fff')};at('Cancel',22,b.pos==b.s.length);at('OK',29,b.pos>b.s.length);put(b.ed?'[EXIT]:Del  [MENU]+[ENTER]:Ins':'[ENTER]:Edit',1,y+192,'#fff')}}
/* colour of every button and light. A second colour means it blinks between the two. */
function lights(S){if(!S||S.A==null)S={...start(),...S};const L={},P=S.pw,z=(k,v)=>L[k]=P?v:C.dark,o=C.off,mid=S.t>0&&S.t<1;
 const m=S.mode,sel=m=='dsk'?S.l[1].src:S.useaux?S.aux:S.l[0].src,sc=m=='dsk'?C.blue:S.useaux?C.red:C.yellow;
 for(let n=1;n<9;n++){z('a'+n,S.A==n?C.red:o);z('b'+n,S.B==n?(mid?C.red:C.green):o);const c=S.ch[n-1];z('x'+n,m=='id'||m=='pre'?o:sel==n?sc:c&&S.valid[c-1]?C.green:o);
  const k=S.bank+'-'+n;z('m'+n,S.bk?(S.bank==n?C.green:o):S.mem==k?C.light:S.saved.includes(k)?(S.wait?[C.blue,o]:C.blue):o)}
 z('bank',S.bk?C.green:o);z('store',S.st?C.red:o);z('maux',m=='id'?C.light:m=='comp'?(S.useaux?C.red:C.yellow):o);z('mdsk',m=='pre'?C.light:m=='dsk'?C.blue:o);
 const s={p1w:[C.green,o],p1v:[C.red,o],p2w:[o,C.green],p2v:[o,C.red],roi:[C.magenta,C.magenta],cam:[C.light,C.light]}[S.sel]||[o,o];z('s1',s[0]);z('s2',s[1]);
 S.l.forEach((l,i)=>{const q=i?'d':'c',c=l.pgm?C.red:C.green;z(q+'1',l.pip==1?c:o);z(q+'2',l.pip==2?c:o);z(q+'k',l.key?c:o)});z('comp',S.l[0].pgm?C.red:o);z('dskb',S.l[1].pgm?C.red:o);
 for(const i of [1,2,3])z('w'+i,S.pat=='Wipe'+i?C.green:o);z('w0',S.pat=='Mix'?C.green:o);z('menu',S.mo?C.green:o);for(const k of ['exit','cut','auto','fade'])z(k,o);S.usr.forEach((u,i)=>z('u'+(i+1),u?C[S.led[i].toLowerCase()]:o));
 L.sig='#4b4e50';L.hdcp=P&&S.hdcp?C.red:'#4a2524';L.strip=P?'#19d765':'#223028';return L}
window.V600={start,draw,menu,lights,C};
}
