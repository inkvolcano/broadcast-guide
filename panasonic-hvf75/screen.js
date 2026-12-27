/* What the AK-HVF75 shows, after the pictures on pages 23 to 27 of the manual: status marks, knob and dial display, function display, mode check, key mark, MAIN MENU and MARKER menu.
   Markers, grid and box marker follow the sizes in the table on page 28. The manual draws the picture as plain grey, and so does this. */
window.HVF75_DRAW=(g,W,H,D)=>{
 const w=1280,h=764,oy=22;g.setTransform(W/w,0,0,H/h,0,0);const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},FN=s=>`500 ${s}px Arial,Helvetica,sans-serif`,MO=s=>`500 ${s}px "DejaVu Sans Mono",Menlo,Consolas,monospace`;
 const T=(s,x,y,z=30,c='#fff',al='left',max,f=FN)=>{g.font=f(z);g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y,max)},line=(a,b,c,d,lw=2.5)=>{g.lineWidth=lw;g.strokeStyle='#fff';g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
 R(0,0,w,h,'#000');if(!D||!D.on)return;R(0,0,w,h,'#d3d3d5');R(0,0,w,h,'rgba(70,70,74,.45)');
 g.save();g.translate(0,oy);const ph=720;
 if(D.mark){const M=D.mark,rat={'4:3':4/3,'13:9':13/9,'14:9':14/9,'CNSCO2.39':2.39,'CNSCO2.35':2.35,'2:1':2,VISTA:1.85},shade={HALF:'rgba(0,0,0,.5)',BLACK:'#000'}[M.back],PA=16/9,out=(x,y)=>{if(!shade)return;g.fillStyle=shade;g.beginPath();g.rect(0,x&&!y?-oy:-oy,w,h);g.rect(x,y||-oy,w-2*x,y?ph-2*y:h);g.fill('evenodd')};
  const area=(q,W0,s)=>{const f=q/100,x=(w-W0*f)/2,y=(ph-ph*f)/2;if(s)out(x,y);g.lineWidth=2.5;g.strokeStyle='#fff';g.strokeRect(x,y,W0*f,ph*f)};
  if(M.a){const r=rat[M.a];if(r&&r<PA){const x=(w-w*r/PA)/2;out(x,0);line(x,-oy,x,h);line(w-x,-oy,w-x,h)}else if(r){const y=(ph-ph*PA/r)/2;out(0,y);line(0,y,w,y);line(0,ph-y,w,ph-y)}else area(parseFloat(M.a),w,1)}
  if(M.b)area(parseFloat(M.b),w*.75,0);if(M.c){line(w/2-32,ph/2,w/2+32,ph/2);line(w/2,ph/2-32,w/2,ph/2+32)}}
 if(D.hatch){const c=D.hatch=='HIGH'?'#fff':'rgba(255,255,255,.42)',s=+D.size;for(let x=s;x<w;x+=s)R(x,-oy,1.7,h,c);for(let y=0;y<=ph;y+=s)R(0,y,w,1.7,c)}
 if(D.box){const [t,x,y,a,b]=D.box;if(t=='BOX'){g.lineWidth=3;g.strokeStyle='#fff';g.strokeRect(x-a/2,y-b/2,a,b)}else{line(x-a/2,y,x+a/2,y,3);line(x,y-b/2,x,y+b/2,3)}}
 g.restore();
 if(D.wfm){const a=390,b=250,X=D.wfm[0]=='L'?18:w-a-18,Y=D.wfm[1]=='T'?18:h-b-18;R(X,Y,a,b,'#0a0a0b');g.strokeStyle='#bbb';g.lineWidth=2;g.strokeRect(X,Y,a,b);T('WFM',X+a/2,Y+b/2,34,'#ddd','center')}
 let x=14;const y0=52;if(D.lock){g.strokeStyle='#111';g.lineWidth=11;g.beginPath();g.arc(x+72,y0,15,0,7);g.stroke();R(x,y0-6,58,12,'#111');R(x+6,y0+2,10,18,'#111');R(x+24,y0+2,10,18,'#111');x+=110}
 for(const [t,b,c] of [D.pp&&['P-P','#fff','#111'],D.film&&['FILM','#7b7b7e','#111']].filter(Boolean)){g.font=MO(42);const a=g.measureText(t).width+16;R(x,y0-30,a,60,b);g.strokeStyle='#111';g.lineWidth=3;g.strokeRect(x,y0-30,a,60);T(t,x+8,y0+2,42,c,'left',undefined,MO);x+=a+10}
 if(D.kn){const K=D.kn;R(30,h-108,390,92,'#6f6c6e');T(`[ ${K.n} ]`,46,h-84,26);T(K.v,404,h-84,26,'#fff','right');if(K.f!=null)for(let i=0;i<20;i++)R(48+i*18,i<K.f?h-62:h-46,13,i<K.f?30:14,'#fff')}
 if(D.fn){R(462,560,372,190,'#141315');D.fn.names.forEach((s,i)=>T(`F${i+1}:${s}`,476,588+i*39,29,'#fff','left',345,MO));if(D.fn.st)T(D.fn.st,822,714,28,'#c4c4c6','right',345,MO)}
 const BX=360,BW=560;
 const rows=(t,L,cur,edit)=>{const n=L.reduce((a,r)=>a+(r.gap?2:1),1),st=Math.min(44,(h-60)/n),z=Math.min(33,st*.76),bh=n*st+22,Y=Math.max(8,(h-bh)/2-10);R(BX,Y,BW,bh,'#6f6c6e');let y=Y+11+st/2;T(`[ ${t} ]`,BX+20,y,z);L.forEach((r,i)=>{y+=st*(r.gap?2:1);if(i===cur){g.fillStyle='#fff';g.beginPath();g.moveTo(BX+16,y-z*.36);g.lineTo(BX+29,y);g.lineTo(BX+16,y+z*.36);g.fill()}T(r.n,BX+36+(r.s?22:0),y,z);if(r.v=='▼'){g.fillStyle='#fff';g.beginPath();g.moveTo(BX+BW-46,y-9);g.lineTo(BX+BW-26,y-9);g.lineTo(BX+BW-36,y+9);g.fill()}else if(r.v!=null)T(r.v,BX+BW-26,y,z,i===cur&&edit?(edit=='b'?'#a5dcff':'#5bff6c'):r.dim?'#1d1b1c':'#fff','right')})};
 if(D.check)rows('MODE CHECK',D.check);if(D.menu)rows(D.menu.t,D.menu.rows,D.menu.cur,D.menu.edit)
};
