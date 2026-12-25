/* The two-digit camera number display of the XCU. Seven-segment shape and yellow color: guide pages 27 and 33. */
function XSEG(c,w,h,t){const G={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',n:'egc'};c.fillStyle='#0b0c0d';c.fillRect(0,0,w,h);
 const d=t=='nn'?['n','n']:[...String(t).padStart(2,' ')].slice(-2),sw=w*.25,sh=h*.68,th=w*.045,y0=h*.16;
 d.forEach((q,i)=>{const x0=w*(i?.55:.2),on=G[q]||'',S={a:[0,0,1,0],b:[1,0,1,.5],c:[1,.5,1,1],d:[0,1,1,1],e:[0,.5,0,1],f:[0,0,0,.5],g:[0,.5,1,.5]};
  for(const k in S){const [a,b,e,f]=S[k];c.strokeStyle=on.includes(k)?'#ffd21f':'#24272a';c.lineWidth=th;c.lineCap='round';const m=th*.75,v=a==e;const X=p=>x0+p*sw,Y=p=>y0+p*sh;c.beginPath();c.moveTo(X(a)+(v?0:m),Y(b)+(v?m:0));c.lineTo(X(e)-(v?0:m),Y(f)-(v?m:0));c.stroke()}})}
