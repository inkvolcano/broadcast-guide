/* What the BT-LH1710 and BT-LH1760 show, drawn from the pictures in the manual: status, knobs, functions, sound level, menus (pages 12, 13), time code and captions (14),
   questions (16), markers (19), split screen and scopes (25, 26), grid (28). The manual draws the picture itself as plain grey, and so does this. */
window.LH17_DRAW=(g,W,H,D)=>{
 g.setTransform(W/1280,0,0,H/768,0,0);const w=1280,h=768,F=(s,b=500)=>`${b} ${s}px Barlow,Arial,sans-serif`,sub=s=>String(s).replace(/YPBPR/g,'YPʙPʀ');
 const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(s,x,y,z=30,c='#fff',al='left',b)=>{g.font=F(z,b);g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';if(c!='#111'){g.lineWidth=z*.16;g.strokeStyle='rgba(0,0,0,.55)';g.strokeText(sub(s),x,y)}g.fillStyle=c;g.fillText(sub(s),x,y)};
 const box=(x,y,a,b,r,c,lw=3)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath();if(lw){g.lineWidth=lw;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}};
 const line=(p,c,lw=3,d=[])=>{g.setLineDash(d);g.lineWidth=lw;g.strokeStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])};
 R(0,0,w,h,'#000');if(!D||!D.on)return;
 const col=D.blue?'#000091':'#8f8f91';
 /* picture; an SD picture in 4:3 is narrower */
 const nx=D.sd43&&!D.subw&&!D.menu&&!D.ask?(w-h*4/3)/2:0;
 if(D.subw)for(const [i,t] of [[0,D.subw=='STILL'?'Still image':'Video'],[1,'Video']]){const f=D.full!='PART';R(i*640,f?204:0,638,f?360:h,col);T(t,i*640+319,h/2,34,'#e8e8e8','center')}
 else R(nx,0,w-2*nx,h,col);
 if(D.mark&&!D.subw){const M=D.mark,cx=w/2,cy=h/2,rat={'4:3':4/3,'13:9':13/9,'14:9':14/9},wide={CNSCO:2.35,VISTA:1.85},t1=M.type=='TYPE1',shade=M.back=='HALF'?'rgba(0,0,0,.5)':M.back=='BLACK'?'#000':null;
  const out=(x,y)=>{if(!shade)return;g.fillStyle=shade;g.beginPath();g.rect(0,0,w,h);g.rect(x,y,w-2*x,h-2*y);g.fill('evenodd')},area=(p,W0,sh,a43)=>{const v=parseFloat(p),V=t1?v==93&&!a43?93.1:v==88?(a43?89:89.5):v:v,a=W0*v/100,b=h*V/100,x=cx-a/2,y=cy-b/2;if(sh)out(x,y);line([[x,y],[x+a,y],[x+a,y+b],[x,y+b],[x,y]],'#fff',3,[30,20])};
  const a=M.a&&!D.sd43?M.a:'',b=M.b&&(D.sd43||a)?M.b:'';
  if(a){if(rat[a]){const x=(w-w*rat[a]/(16/9))/2;out(x,0);for(const q of [x,w-x])line([[q,0],[q,h]],'#fff',3)}else if(wide[a]){const y=(h-h*(16/9)/wide[a])/2;out(0,y);for(const q of [y,h-y])line([[0,q],[w,q]],'#fff',3,[30,20])}else area(a,w,1)}
  if(b)area(b,D.sd43?w-2*nx:w*.75,D.sd43,1);if(M.c)for(const [p,q] of [[1,0],[0,1]])line([[cx-p*30,cy-q*30],[cx+p*30,cy+q*30]],'#fff',3)}
 if(D.hatch){const c=D.hatch=='HIGH'?'#fff':'rgba(255,255,255,.38)';for(let x=80;x<w;x+=80)R(x,0,1.6,h,c);for(let y=80;y<h;y+=80)R(0,y,w,1.6,c)}
 /* scopes, page 26: the field, and the marks of the vectorscope; without a trace */
 if(D.scope&&!D.subw){const a=w/2,b=h/2,p=D.pos||'RB',X=p[0]=='L'?0:a,Y=p[1]=='T'?0:b;
  if(D.scope=='WFM'){R(X,Y,a,b,'#6b6b6d');T('WFM',X+a/2,Y+b/2,40,'#dcdcdc','center')}
  else{R(X,Y,a,b,'#0a0a0a');const cx=X+a/2,cy=Y+b/2;line([[cx-9,cy],[cx+9,cy]],'#ddd',2);line([[cx,cy-9],[cx,cy+9]],'#ddd',2);for(const [x,y] of [[-.2,-.86],[.7,-.8],[.86,.05],[.22,.85],[-.72,.77],[-.86,-.05]])R(cx+x*b*.46-4,cy+y*b*.46-4,8,8,'#ddd');T('VECTOR '+D.vm,X+16,Y+b-28,26,'#ddd')}}
 /* sound level, page 13: the scale without sound */
 if(D.meter){for(let i=0;i<D.meter.n/2;i++){const y=74+i*60;for(const s of [0,1]){const m=x=>s?w-x:x,X=m(s?78:42);if(D.meter.info){box(X,y-19,36,38,7,'#fff',0);T(2*i+1+s,X+18,y+1,27,'#111','center',700)}for(const [q,z] of [[92,452],[466,490],[504,528]])g.strokeStyle='#fff',g.lineWidth=2.5,g.strokeRect(Math.min(m(q),m(z)),y-18,z-q,36)}}
  if(D.meter.point)for(const x of [566,w-566])line([[x,50],[x,98+(D.meter.n/2-1)*60]],'#fff',3,[8,6])}
 if(D.cc&&!D.ask){box(300,180,680,220,2,'#ddd');T('CLOSED CAPTION',w/2,250,46,'#fff','center');T(D.cc+', 32 columns, 15 rows',w/2,320,32,'#e8e8e8','center')}
 if(D.tc)T(D.tc,w-66,h-76,46,'#fff','right');
 /* status, page 12 */
 const key=(x,y)=>{g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(x+100,y,16,0,7);g.stroke();line([[x,y],[x+84,y]],'#fff',9);line([[x+10,y],[x+10,y+18]],'#fff',8);line([[x+30,y],[x+30,y+18]],'#fff',8)};
 if(!D.menu&&!D.ask){let y=D.meter?110+D.meter.n*30:72;if(D.stat)T(D.inp+(D.fmt?'  '+D.fmt:''),72,y,50);y+=66;let x=72;for(const t of [D.pp&&'P-P',D.film&&'FILM'].filter(Boolean)){g.font=F(42);const a=g.measureText(t).width+28;box(x,y-28,a,56,3,'#fff');T(t,x+14,y+2,42);x+=a+10}if(D.lock)key(Math.max(x+20,540),y)}
 /* knobs, page 12 */
 if(D.kn&&!D.menu&&!D.ask){const K=D.kn,n=20,f=Math.round((K.v-K.a)/(K.b-K.a)*n);T(`[${K.n}]`,36,h-150,44);T(K.v,620,h-150,44,'#fff','right');for(let i=0;i<n;i++)R(36+i*29.5,h-(i<f?112:78),20,i<f?48:14,'#fff')}
 if(D.fn&&!D.menu&&!D.kn){const L=D.fn;L.names.forEach((s,i)=>T(`F${i+1}:${s}`,500,h*.395+i*h*.108,48));if(L.st)T(L.st,L.names.length?850:w/2,h*.93,46,L.st=='INVALID FUNCTION'?'#ffb3aa':'#fff','center')}
 const arrow=(x,y)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(x-14,y-15);g.lineTo(x+14,y);g.lineTo(x-14,y+15);g.fill()};
 const foot=(sel,last)=>{const y=h-74;let x=96;for(const [a,b] of [[['MENU'],'EXIT'],[sel,'SEL.'],[['ENTER'],last]]){for(const s of a){g.font=F(44);const m=g.measureText(s).width+18;box(x,y-27,m,54,12,'#fff');T(s,x+m/2,y+2,44,'#fff','center');x+=m+6}T(b,x+4,y+2,44);g.font=F(44);x+=g.measureText(b).width+44}};
 if(D.line)T(D.line,60,h-110,48);
 else if(D.ask){const A=D.ask;T(`[${A.t}]`,96,180,50);if(A.l)T(A.l,390,320,50);if(A.run)T(A.run,520,410,50);else ['YES','NO'].forEach((s,i)=>{const y=410+i*76;T(s,530,y,50);if(A.cur==i)arrow(492,y)});foot(['∧'],'SET')}
 else if(D.menu){const M=D.menu,n=M.rows.length,st=Math.min(61,552/Math.max(n,9));T(`[${M.t}]`,112,66,48);M.rows.forEach((r,i)=>{const y=132+i*st,on=i==M.cur,c=on?'#fff':'#141416',z=Math.min(46,st*.84);if(on)R(120,y-st*.47,1060,st*.94,'rgba(0,0,0,.28)');const t=(s,x,al,cc)=>{g.font=F(z,on?600:500);g.textAlign=al;g.textBaseline='middle';g.fillStyle=cc;g.fillText(sub(s),x,y)};t(r.n,142+(r.s?56:0),'left',r.dim?'#66666a':c);if(on)arrow(106,y);if(r.v!=null)t(r.v,r.v=='▼'?1100:1160,r.v=='▼'?'center':'right',on&&M.edit?(M.edit=='b'?'#9dbcff':'#4dff5a'):r.dim?'#66666a':c)});foot(['∨','∧'],M.t=='MARKER'?'SET':'ENTER')}
 if(D.menu&&D.lock)key(1000,66);
};
