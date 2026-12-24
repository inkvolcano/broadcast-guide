/* Practice panel: draws the outputs, the delay and the sound channels with plain pictures of our own. */
{
const V=window.VC1,F='"Barlow Semi Condensed",Barlow,Arial';
const src=(g,n,w,h)=>{const f=(c,...r)=>{g.fillStyle=c;g.fillRect(...r)};if(n=='SDI'){f('#6fb3d9',0,0,w,h);g.fillStyle='#ffe08a';g.beginPath();g.arc(w*.8,h*.24,h*.12,0,7);g.fill();g.fillStyle='#3f7d54';g.beginPath();g.moveTo(0,h*.72);g.quadraticCurveTo(w*.3,h*.4,w*.62,h*.74);g.quadraticCurveTo(w*.8,h*.6,w,h*.68);g.lineTo(w,h);g.lineTo(0,h);g.fill()}
 else{f('#f0ede4',0,0,w,h);f('#b5482f',0,0,w,h*.16);for(let i=0;i<4;i++)f('#3a6ea5',w*(.12+i*.2),h*(.8-.12*(i+1)),w*.12,h*.12*(i+1))}
 g.fillStyle=n=='SDI'?'#0d2b3d':'#222';g.font=`700 ${h*.2}px ${F}`;g.textAlign='center';g.fillText(n,w*.44,h*.45)};
V.mon=(g,W,H,S)=>{const O=S.o,n=O.m.length+(O.dl?1:0),w=n==2?(W-60)*.42:(W-60)/3,h=(W-60)/3*9/16,x0=(W-n*w-(n-1)*15)/2,T=(t,x,y,s=22,c='#b9c4c4',m,b=500)=>{g.fillStyle=c;g.font=`${b} ${s}px ${F}`;m?g.fillText(t,x,y,m):g.fillText(t,x,y)};g.fillStyle='#0b0c0d';g.fillRect(0,0,W,H);
 O.m.forEach((o,i)=>{const x=x0+i*(w+15),y=10;g.fillStyle='#17191a';g.fillRect(x,y,w,h);if(o.on){const pw=h*o.A;g.save();g.translate(x+(w-pw)/2,y);g.beginPath();g.rect(0,0,pw,h);g.clip();src(g,o.src,pw,h);g.restore()}else{g.textAlign='center';(o.why||'').split('\n').forEach((l,j,a)=>T(l,x+w/2,y+h/2+8+(j-(a.length-1)/2)*30,24))}
  g.textAlign='left';T(o.n,x,y+h+32,26,'#fff',0,600);T(o.cap||'',x,y+h+61,22,undefined,w)});
 if(O.dl){const x=x0+2*(w+15),y=10,d=O.dl,k=(w-24)/9.9;g.fillStyle='#17191a';g.fillRect(x,y,w,h);g.textAlign='left';for(let i=0;i<=9;i++){g.fillStyle='#394144';g.fillRect(x+12+i*k,y+16,1.5,h-52);g.textAlign='center';T(''+i,x+12+i*k,y+h-12,20)}g.textAlign='left';
  [['Picture',d.v,d.vf,'#5a9fd0'],['Sound',d.a,d.af,'#e0a23c']].forEach(([t,v,f,c],i)=>{const yy=y+30+i*74;g.fillStyle=c;g.fillRect(x+12,yy,Math.max(4,v*k),46);T(`${t}: ${v}${f?` + ${f} lines`:''}`,x+20,yy+32,26,'#fff',0,600)});
  T('Delay, in half frames',x,y+h+32,26,'#fff',0,600);T(d.cap,x,y+h+61,22,undefined,w);T(d.cap2||'',x,y+h+88,22,'#ffd27d',w)}
 /* sixteen sound channels of the SDI signal */
 const y=h+118,c=O.ch;g.textAlign='left';T(c.n,15,y+10,26,'#fff',0,600);const bw=(W-30-3*14)/16;for(let i=0;i<16;i++){const x=15+i*bw+Math.floor(i/4)*14,e=c.em.includes(i),q=c.de.includes(i);g.fillStyle='#1d2325';g.fillRect(x,y+24,bw-4,62);if(e){g.fillStyle='#e0a23c';g.fillRect(x,y+24,bw-4,q?31:62)}if(q){g.fillStyle='#5a9fd0';g.fillRect(x,y+24+(e?31:0),bw-4,e?31:62)}g.textAlign='center';T(''+(i+1),x+bw/2-2,y+64,24,e||q?'#0b0c0d':'#7f8a8c',0,700);if(i%4==0){g.textAlign='left';T('Group '+(i/4+1),x,y+108,20)}}
 g.textAlign='left';g.fillStyle='#e0a23c';g.fillRect(15,y+124,20,20);T(c.t1,44,y+142,22,'#d9dede',W-60);g.fillStyle='#5a9fd0';g.fillRect(15,y+154,20,20);T(c.t2,44,y+172,22,'#d9dede',W-60)};
}
