/* What the AK-HVF70 shows, after the pictures on pages 9 and 10 of the manual: status marks, knob display, function display, MAIN MENU and FUNCTION menu.
   Markers and grid follow the sizes in the tables on page 11. The manual draws the picture as plain grey, and so does this. */
window.HVF70_DRAW=(g,W,H,D)=>{
 g.setTransform(W/1024,0,0,H/600,0,0);const w=1024,h=600,R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},FN=s=>`500 ${s}px "DejaVu Sans Mono",Menlo,Consolas,monospace`;
 const T=(s,x,y,z=26,c='#fff',al='left',max)=>{g.font=FN(z);g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(s,x,y,max);g.fillStyle=c;g.fillText(s,x,y,max)},line=(a,b,c,d,col='#fff',lw=2)=>{g.lineWidth=lw;g.strokeStyle=col;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
 R(0,0,w,h,'#000');if(!D||!D.on)return;R(0,0,w,h,'#8f8f91');
 if(D.mark){const M=D.mark,rat={'4:3':4/3,'13:9':13/9,'14:9':14/9,'CNSCO2.39':2.39,'CNSCO2.35':2.35,'2:1':2,VISTA:1.85},shade={HALF:'rgba(0,0,0,.5)',BLACK:'#000'}[M.back],pw=w,ph=h,PA=16/9,out=(x,y)=>{if(!shade)return;g.fillStyle=shade;g.beginPath();g.rect(0,0,w,h);g.rect(x,y,w-2*x,h-2*y);g.fill('evenodd')};
  const area=(q,W0,s)=>{const f=q/100,x=(w-W0*f)/2,y=(h-h*f)/2;if(s)out(x,y);g.lineWidth=2;g.strokeStyle='#fff';g.strokeRect(x,y,W0*f,h*f)};
  if(M.a){const r=rat[M.a];if(r&&r<PA){const x=(pw-pw*r/PA)/2;out(x,0);line(x,0,x,h);line(w-x,0,w-x,h)}else if(r){const y=(ph-ph*PA/r)/2;out(0,y);line(0,y,w,y);line(0,h-y,w,h-y)}else area(parseFloat(M.a),w,1)}
  if(M.b)area(parseFloat(M.b),w*.75,0);if(M.c){line(w/2-26,h/2,w/2+26,h/2);line(w/2,h/2-26,w/2,h/2+26)}}
 if(D.hatch){const c=D.hatch=='HIGH'?'#fff':'rgba(255,255,255,.38)',s=+D.size;for(let x=s;x<w;x+=s)R(x,0,1.4,h,c);for(let y=s;y<h;y+=s)R(0,y,w,1.4,c)}
 if(D.wfm){const a=310,b=200,X=D.wfm[0]=='L'?14:w-a-14,Y=D.wfm[1]=='T'?14:h-b-14;R(X,Y,a,b,'#0a0a0b');g.strokeStyle='#bbb';g.lineWidth=2;g.strokeRect(X,Y,a,b);T('WFM',X+a/2,Y+b/2,28,'#ddd','center')}
 let x=10;for(const [t,b,c] of [D.pp&&['P-P','#fff','#111'],D.film&&['FILM','#6b6b6e','#111']].filter(Boolean)){g.font=FN(36);const a=g.measureText(t).width+14;R(x,22,a,48,b);g.strokeStyle='#111';g.lineWidth=2.5;g.strokeRect(x,22,a,48);g.fillStyle=c;g.textAlign='left';g.textBaseline='middle';g.fillText(t,x+7,48);x+=a+8}
 if(D.kn){R(26,516,398,80,'rgba(0,0,0,.35)');T(`[${D.kn.n}]`,38,540,24);T(D.kn.v,412,540,24,'#fff','right');for(let i=0;i<19;i++)R(40+i*20,i<16?562:578,12,i<16?26:9,'#fff')}
 if(D.fn){R(356,438,322,158,'#141315');D.fn.names.forEach((s,i)=>T(`F${i+1}:${s}`,368,462+i*32,25,'#fff','left',298));if(D.fn.st)T(D.fn.st,668,562,25,'#b9b9bb','right',298)}
 if(D.menu){const M=D.menu,X=240;let y=134;T(`[${M.t}]`,X,y,27);y+=33;M.rows.forEach((r,i)=>{if(r.gap)y+=30;const on=i==M.cur;if(on&&!M.edit||on&&M.edit){g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=4;g.beginPath();g.moveTo(X+2,y-11);g.lineTo(X+16,y);g.lineTo(X+2,y+11);g.closePath();g.stroke();g.fill()}T(r.n,X+22+(r.s?18:0),y,27);if(r.v!=null)T(r.v,744,y,27,on&&M.edit?(M.edit=='b'?'#8fd4ff':'#46ff5a'):'#fff','right');y+=30})}
};
