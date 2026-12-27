/* What the BT-LH2550 shows, drawn from the pictures in the manual: status, ADJUST menu and sharpness (page 15), functions, sound level and menu (16), time code and captions (17),
   menus (18 to 20), markers (24), grid (25), scopes (40), split screen (41 to 43), key (45). The manual draws the picture itself as plain grey, and so does this. */
window.LH25_DRAW=(g,W,H,D)=>{
 g.setTransform(W/1280,0,0,H/800,0,0);const w=1280,h=800,PY=40,PH=720,F=(s,b=500)=>`${b} ${s}px Barlow,Arial,sans-serif`,sub=s=>String(s).replace(/YPBPR/g,'YPʙPʀ');
 const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(s,x,y,z=30,c='#fff',al='left',b)=>{g.font=F(z,b);g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';if(c!='#111'){g.lineWidth=z*.16;g.strokeStyle='rgba(0,0,0,.55)';g.strokeText(sub(s),x,y)}g.fillStyle=c;g.fillText(sub(s),x,y)};
 const box=(x,y,a,b,r,c,lw=3)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath();if(lw){g.lineWidth=lw;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}};
 const line=(p,c,lw=3,d=[])=>{g.setLineDash(d);g.lineWidth=lw;g.strokeStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])};
 R(0,0,w,h,'#000');if(!D||!D.on)return;
 const col=D.blue?'#000091':'#8f8f91';
 /* the panel is 16:10: a 16:9 picture leaves a bar above and below (page 25), an SD picture in 4:3 also at the sides; the menu pages show no bars in the manual */
 const nx=D.sd43&&!D.tw?(w-PH*4/3)/2:0;
 if(D.menu||D.ask)R(0,0,w,h,col);
 else if(D.tw){const z=D.tw.z=='L/S'?.667:D.tw.z=='S/L'?.333:.5,a0=D.tw.a?4/3:16/9,b0=D.tw.b?4/3:16/9;let x=z*w;if(D.tw.a&&D.tw.b&&D.tw.z!='M/M')x=(D.tw.z=='L/S'?.74:.26)*w;for(const [q,a,r,s] of [[0,x,a0,D.tw.still?'Still image':'Video'],[x,w-x,b0,'Video']]){const b=Math.min(PH,a/r),a1=b*r;R(q+(a-a1)/2+1,(h-b)/2,a1-2,b,col);T(s,q+a/2,h/2+(b>300?70:44),b>300?34:26,'#e8e8e8','center')}}
 else R(nx,PY,w-2*nx,PH,col);
 if(D.mark&&!D.tw){const M=D.mark,cx=w/2,cy=h/2,H0=PH,rat={'4:3':4/3,'13:9':13/9,'14:9':14/9},wide={CNSCO:2.35,VISTA:1.85},t1=M.type=='TYPE1',shade=M.back=='HALF'?'rgba(0,0,0,.5)':M.back=='BLACK'?'#000':null;
  const out=(x,y)=>{if(!shade)return;g.fillStyle=shade;g.beginPath();g.rect(nx,PY,w-2*nx,H0);g.rect(x,y,w-2*x,h-2*y);g.fill('evenodd')},area=(p,W0,sh,a43)=>{const v=parseFloat(p),V=t1?v==93&&!a43?93.1:v==88?(a43?89:89.5):v:v,a=W0*v/100,b=H0*V/100,x=cx-a/2,y=cy-b/2;if(sh)out(x,y);line([[x,y],[x+a,y],[x+a,y+b],[x,y+b],[x,y]],'#fff',3,[30,20])};
  const a=M.a&&!D.sd43?M.a:'',b=M.b&&(D.sd43||a)?M.b:'';
  if(a){if(rat[a]){const x=(w-w*rat[a]/(16/9))/2;out(x,PY);for(const q of [x,w-x])line([[q,PY],[q,h-PY]],'#fff',3)}else if(wide[a]){const y=PY+(H0-H0*(16/9)/wide[a])/2;out(0,y);for(const q of [y,h-y])line([[0,q],[w,q]],'#fff',3,[30,20])}else area(a,w,1)}
  if(b)area(b,D.sd43?w-2*nx:w*.75,D.sd43,1);if(M.c)for(const [p,q] of [[1,0],[0,1]])line([[cx-p*30,cy-q*30],[cx+p*30,cy+q*30]],'#fff',3)}
 if(D.hatch){const c=D.hatch=='HIGH'?'#fff':'rgba(255,255,255,.38)';for(let x=80;x<w;x+=80)R(x,0,1.6,h,c);for(let y=80;y<h;y+=80)R(0,y,w,1.6,c)}
 /* scopes, page 26: the field, and the marks of the vectorscope; without a trace */
 if(D.scope&&!D.tw){const a=w/2,b=PH/2,p=D.pos||'RB',X=p[0]=='L'?0:a,Y=p[1]=='T'?PY:PY+b;
  if(D.scope=='WFM'){R(X,Y,a,b,'#6b6b6d');T('WFM',X+a/2,Y+b/2,40,'#dcdcdc','center')}
  else{R(X,Y,a,b,'#0a0a0a');const cx=X+a/2,cy=Y+b/2;line([[cx-9,cy],[cx+9,cy]],'#ddd',2);line([[cx,cy-9],[cx,cy+9]],'#ddd',2);for(const [x,y] of [[-.2,-.86],[.7,-.8],[.86,.05],[.22,.85],[-.72,.77],[-.86,-.05]])R(cx+x*b*.46-4,cy+y*b*.46-4,8,8,'#ddd');T('VECTOR '+D.vm,X+16,Y+b-28,26,'#ddd');T(D.vs,X+a-16,Y+b-28,26,'#ddd','right')}}
 /* sound level, page 13: the scale without sound */
 if(D.meter){for(let i=0;i<D.meter.n/2;i++){const y=74+i*60;for(const s of [0,1]){const m=x=>s?w-x:x,X=m(s?78:42);if(D.meter.info){box(X,y-19,36,38,7,'#fff',0);T(2*i+1+s,X+18,y+1,27,'#111','center',700)}for(const [q,z] of [[92,452],[466,490],[504,528]])g.strokeStyle='#fff',g.lineWidth=2.5,g.strokeRect(Math.min(m(q),m(z)),y-18,z-q,36)}}
  if(D.meter.point)for(const x of [566,w-566])line([[x,50],[x,98+(D.meter.n/2-1)*60]],'#fff',3,[8,6])}
 if(D.cc&&!D.ask){box(300,180,680,220,2,'#ddd');T('CLOSED CAPTION',w/2,250,46,'#fff','center');T(D.cc+', 32 columns, 15 rows',w/2,320,32,'#e8e8e8','center')}
 if(D.tc){const z=D.tc.large?92:46,p=D.tc.pos;T(D.tc.t,p=='LEFT'?66:p=='RIGHT'?w-66:w/2,p=='TOP'?90:h-84,z,'#fff',p=='LEFT'?'left':p=='RIGHT'?'right':'center')}
 /* status, page 12 */
 const key=(x,y)=>{g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(x+100,y,16,0,7);g.stroke();line([[x,y],[x+84,y]],'#fff',9);line([[x+10,y],[x+10,y+18]],'#fff',8);line([[x+30,y],[x+30,y+18]],'#fff',8)};
 const mark=(s,x,y,c)=>{box(x,y-24,40,48,0,c);T(s,x+20,y+2,40,c,'center')};
 if(!D.menu&&!D.ask){let y=D.meter?110+D.meter.n*30:92;for(const r of D.rows||[]){const c=r.w?'#fff':'#ffe04a';if(D.stat){mark(r.m,60,y,c);T(r.t+(r.f?'  '+r.f:''),112,y,50,c)}y+=62;let x=112;if(r.film){box(x,y-26,112,50,2,'#fff',4);T('FILM',x+56,y+2,42,'#fff','center');x+=122}if(D.lock&&r==D.rows[0])key(Math.max(x+30,420),y);if(r.film||D.lock&&r==D.rows[0])y+=62;else y+=4}}
 /* ADJUST menu, pages 15 and 19 */
 if(D.adj&&!D.menu&&!D.ask){const K=D.adj,n=22,f=Math.round((K.v-K.a)/(K.b-K.a)*n),y=h-150,tri=(x,y,d,c)=>{g.fillStyle=c;g.beginPath();const p={l:[[13,-15],[-13,0],[13,15]],r:[[-13,-15],[13,0],[-13,15]],u:[[-13,10],[0,-12],[13,10]],d:[[-13,-10],[0,12],[13,-10]]}[d];p.forEach(([a,b],i)=>i?g.lineTo(x+a,y+b):g.moveTo(x+a,y+b));g.fill()};
  for(const [x,d] of [[62,'d'],[w-62,'u']]){box(x-24,y-22,48,44,8,'#111',4);tri(x,y,d,'#111')}for(let i=0;i<n;i++)R(112+i*39.5,i<f?y-26:y+6,30,i<f?50:18,'#111');T(K.v,1080,y,46,'#111','center',600);tri(62,h-78,'l','#111');tri(w-62,h-78,'r','#111');
  K.names.forEach((s,i)=>{const a=[180,190,190,200,196][i],x=100+[0,206,422,638,864][i],c=i==K.i?'#fff':'#111';box(x,h-104,a,52,14,c,4);T(s,x+a/2,h-76,38,c,'center',600)});if(K.lock)key(600,h-230)}
 if(D.fn&&!D.menu&&!D.adj){const L=D.fn;L.names.forEach((s,i)=>T(`F${i+1}:${s}`,500,h*.395+i*h*.108,48));if(L.st)T(L.st,L.names.length?850:w/2,h*.93,46,L.st=='INVALID FUNCTION'?'#ffb3aa':'#fff','center')}
 const arrow=(x,y)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(x-14,y-15);g.lineTo(x+14,y);g.lineTo(x-14,y+15);g.fill()};
 const foot=(sel,last)=>{const y=h-74;let x=96;for(const [a,b] of [[['MENU'],'EXIT'],[sel,'SEL.'],[['ENTER'],last]]){for(const s of a){g.font=F(44);const m=g.measureText(s).width+18;box(x,y-27,m,54,12,'#fff');T(s,x+m/2,y+2,44,'#fff','center');x+=m+6}T(b,x+4,y+2,44);g.font=F(44);x+=g.measureText(b).width+44}};
 if(D.line)T(D.line,60,h-110,48);
 else if(D.ask){const A=D.ask;T(`[${A.t}]`,96,180,50);if(A.l)T(A.l,390,320,50);if(A.run)T(A.run,520,410,50);else ['YES','NO'].forEach((s,i)=>{const y=410+i*76;T(s,530,y,50);if(A.cur==i)arrow(492,y)});foot(['∨','∧'],'SET')}
 else if(D.menu){const M=D.menu,n=M.rows.length,vis=12,top=Math.max(0,Math.min(M.cur-vis+1,n-vis)),st=Math.min(58,590/Math.max(Math.min(n,vis),9)),z=Math.min(46,st*.86);T(`[${M.t}]`,112,62,48,'#111','left',600);M.rows.slice(top,top+vis).forEach((r,q)=>{const i=q+top,y=122+q*st,on=i==M.cur,c=on?'#fff':'#141416';if(on)R(120,y-st*.47,1060,st*.94,'rgba(0,0,0,.28)');const t=(s,x,al,cc)=>{g.font=F(z,on?600:500);g.textAlign=al;g.textBaseline='middle';g.fillStyle=cc;g.fillText(sub(s),x,y)};t(r.n,142+(r.s?56:0),'left',r.dim?'#5c5c60':c);if(on)arrow(106,y);if(r.v!=null)t(r.v,r.v=='▼'?1100:1160,r.v=='▼'?'center':'right',on&&M.edit?(M.edit=='b'?'#9dbcff':'#4dff5a'):r.dim?'#5c5c60':c)});foot(['∨','∧'],M.t=='MARKER'?'SET':'ENTER')}
 if(D.menu&&D.lock)key(1000,66);
};
