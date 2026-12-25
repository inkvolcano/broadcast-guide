// the display: a bright title line in reverse, then four lines
const FA_LCD=(c,w,h,s)=>{c.fillStyle='#07100f';c.fillRect(0,0,w,h);if(!s)return;const on='#a9f5e0',L=h/5,cw=w/24.4,f=n=>{c.font='600 '+n+'px "Roboto Mono",Menlo,Consolas,monospace';c.textBaseline='middle'};c.fillStyle=on;c.fillRect(0,0,w-cw*4.6,L*.96);f(L*.86);
 const put=(t,x,y,col)=>{c.fillStyle=col;for(const ch of t){const m=c.measureText(ch).width,k=Math.min(1,cw/m);c.save();c.translate(x+cw/2,y);c.scale(k,1);c.textAlign='center';c.fillText(ch,0,0);c.restore();x+=cw}};
 put(s.t,cw*.3+Math.max(0,(19.6-s.t.length)/2)*cw,L*.5,'#07201c');put((''+s.n).padStart(3),w-cw*3.8,L*.5,on);s.r.forEach((t,i)=>put(t,cw*.3,L*(1.5+i),on))};
