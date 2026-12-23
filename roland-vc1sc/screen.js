/* VC-1-SC practice panel: draws the three outputs with plain pictures of our own, so that you can see scaling and cropping. */
{
const V=window.VC1SC,NC={SDI:'#0d2b3d',HDMI:'#222',RGB:'#fff',YPbPr:'#fff',VIDEO:'#2a1a40'};
const src=(g,n,w,h)=>{const f=(c,...r)=>{g.fillStyle=c;g.fillRect(...r)};if(n=='SDI'){f('#6fb3d9',0,0,w,h);g.fillStyle='#ffe08a';g.beginPath();g.arc(w*.8,h*.24,h*.12,0,7);g.fill();g.fillStyle='#3f7d54';g.beginPath();g.moveTo(0,h*.72);g.quadraticCurveTo(w*.3,h*.4,w*.62,h*.74);g.quadraticCurveTo(w*.8,h*.6,w,h*.68);g.lineTo(w,h);g.lineTo(0,h);g.fill()}
 else if(n=='HDMI'){f('#f0ede4',0,0,w,h);f('#b5482f',0,0,w,h*.16);for(let i=0;i<4;i++)f('#3a6ea5',w*(.12+i*.2),h*(.8-.12*(i+1)),w*.12,h*.12*(i+1))}
 else if(n=='VIDEO'){f('#d9c9ee',0,0,w,h);g.fillStyle='#7d5aa8';for(let i=0;i<3;i++){g.beginPath();g.arc(w*(.25+i*.25),h*.78,h*.1,0,7);g.fill()}}
 else{f('#2c5d63',0,0,w,h);for(let i=0;i<6;i++)f(i%2?'#e08a3c':'#e8d9a0',w*(.08+i*.145),h*.62,w*.11,h*.26)}
 g.strokeStyle='#fff';g.lineWidth=h*.02;g.strokeRect(h*.01,h*.01,w-h*.02,h-h*.02);g.fillStyle=NC[n];g.font=`700 ${h*.2}px Barlow,Arial`;g.textAlign='center';g.fillText(n,w*.44,h*.45)};
/* place of the input on the output, as parts of the output. a = shape of the input, A = shape of the output */
V.rect=o=>{let w=1,h=1;if(o.sc=='Dot by dot'){w=o.iw/o.W;h=o.ih/o.H}else if(o.sc!='Full'){const wide=o.a>o.A,fit=o.sc=='Letterbox';if(wide==fit)h=o.A/o.a;else w=o.a/o.A}return {x:(1-w)/2,y:(1-h)/2,w,h}};
V.mon=(g,W,H,S)=>{g.fillStyle='#0b0c0d';g.fillRect(0,0,W,H);const w=(W-60)/3,h=w*9/16;S.o.forEach((o,i)=>{const x=15+i*(w+15),y=10;g.fillStyle='#17191a';g.fillRect(x,y,w,h);if(o.on){const pw=h*o.A;g.save();g.translate(x+(w-pw)/2,y);g.beginPath();g.rect(0,0,pw,h);g.clip();g.fillStyle='#000';g.fillRect(0,0,pw,h);const d=V.rect(o);if(o.col){const [b,c,s]=o.col;g.filter=`brightness(${1+b/100}) contrast(${1+c/100}) saturate(${1+s/50})`}g.translate(d.x*pw,d.y*h);g.scale(d.w*pw/(900*o.a),d.h*h/900);src(g,o.src,900*o.a,900);
   if(o.rgb&&o.rgb.some(Boolean)){g.filter='none';o.rgb.forEach((v,j)=>{if(v){g.globalCompositeOperation=v>0?'lighter':'multiply';const c=v>0?[0,0,0]:[255,255,255];c[j]=v>0?v*2.4:255+v*3.2;g.fillStyle=`rgb(${c})`;g.fillRect(0,0,900*o.a,900)}})}g.restore()}
  g.textAlign='left';if(!o.on){g.fillStyle='#b9c4c4';g.font='500 24px Barlow,Arial';g.textAlign='center';(o.why||'').split('\n').forEach((l,j,a)=>g.fillText(l,x+w/2,y+h/2+8+(j-(a.length-1)/2)*30));g.textAlign='left'}
  g.fillStyle='#fff';g.font='600 26px "Barlow Semi Condensed",Barlow,Arial';g.fillText(o.n,x,y+h+32);g.fillStyle='#b9c4c4';g.font='500 22px "Barlow Semi Condensed",Barlow,Arial';g.fillText(o.cap||'',x,y+h+61,w);g.fillText(o.snd||'',x,y+h+88,w)})};
}
