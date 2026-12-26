/* Segment digits and flashing for the displays of the XSW IEM guides. */
var XSEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abfgcd','-':'g',U:'bcdef',L:'def',R:'aefbgr',' ':''};
function xseg(g,s,x,y,h,o={}){const w=h*(o.w||.52),t=h*(o.t||.1),sk=0;g.save();g.lineWidth=t;g.lineCap='butt';g.strokeStyle=g.fillStyle=o.c||'#eef3f4';for(const c of s){if(c=='.'){g.fillRect(x-t*.2,y+h-t,t*1.2,t*1.2);x+=t*1.8;continue}
 const m=h/2,q=t*.62,P={a:[q,t/2,w-q,t/2],b:[w-t/2,q,w-t/2,m-q/2],c:[w-t/2,m+q/2,w-t/2,h-q],d:[q,h-t/2,w-q,h-t/2],e:[t/2,m+q/2,t/2,h-q],f:[t/2,q,t/2,m-q/2],g:[q,m,w-q,m],r:[w*.4,m,w-t/2,h]};
 for(const k of XSEG[c]||''){const p=P[k];g.beginPath();g.moveTo(x+p[0],y+p[1]);g.lineTo(x+p[2],y+p[3]);g.stroke()}x+=w+h*.17}g.restore();return x}
function xt(g,s,x,y,h,a='left',c='#dfe7ea',w=500){g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.font=w+' '+h+'px Barlow,sans-serif';g.fillText(s,x,y)}
/* the chosen value flashes on the practice display (not on the 3D model) */
function xflash(D){let on=true,G=null,R=1;D.draw=(g,r,s)=>{G=g;R=r;on=true;D.paint(g,r,s,true)};if(typeof parent!='undefined'&&typeof SennSim!='undefined'&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!G||!D.flashes())return;on=!on;G.setTransform(1,0,0,1,0,0);G.clearRect(0,0,G.canvas.width,G.canvas.height);D.paint(G,R,D.state(),on)},550);return D}
