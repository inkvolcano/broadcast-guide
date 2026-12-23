/* Lists beside the working menu copy, and the menu on the screen of the 3D model. Uses HLM_MENU. */
{
const M=HLM_MENU,clean=n=>n.replace(/^(\d+\.\s*|>(?=[A-Z]))/,'').replace(/[→□]/g,'').replace(/ ?:$/,'').trim();
const item=k=>([n,l,v,o,w,p,x],i)=>({n:l?clean(n):n,what:w,opts:o&&o.length?(o.length>24?`${o[0]} to ${o[o.length-1]}`:o.join(', '))+(v&&v[0]!='@'&&!/[*□]/.test(v)?`. Start value: ${v}`:''):'',p:[p||(M.pages[k]||M.sub[k]).p],go:k+':'+i});
const list=(k,g,n,what)=>({n,p:g.p2||[g.p],what:what||'',items:g.r.map(item(k)).filter((x,i)=>g.r[i][3]!==0)});
window.HLM_TABS=()=>[...M.left.map(k=>list(k,M.pages[k],M.pages[k].n,M.pages[k].w)),...Object.entries(M.sub).map(([k,g])=>list(k,g,g.n,g.w))];
/* s.ft = bottom line of the older menus, s.two = pin list in two columns. s = {l:left list, li, t:title, r:[[name, level, value]], c:row, e:level, msg, pre, num} */
window.HLM_DRAW=(c,w,h,s)=>{c.fillStyle='#050607';c.fillRect(0,0,w,h);if(!s)return;const u=Math.min(h/30,w/40),W=u*34,X=(w-W)/2,H=u*20.6,Y=(h-H)/2,L=s.pre?0:u*9.4;c.font=`600 ${u*.78}px Barlow,Arial,sans-serif`;c.textBaseline='middle';c.lineWidth=u*.08;c.strokeStyle='#222';
 const box=(b,y,bw)=>{const bh=u*(b.length*1.2+.7);c.fillStyle='#fff';c.fillRect((w-bw)/2,y,bw,bh);c.strokeRect((w-bw)/2,y,bw,bh);c.fillStyle='#111';b.forEach((t,i)=>c.fillText(t,(w-bw)/2+u*.6,y+u*(.95+i*1.2)))};
 if(s.only)return box(s.msg.split('\n'),h*.6,u*20);
 c.fillStyle='#fff';c.fillRect(X,Y,W,H);c.strokeRect(X,Y,W,H);c.fillStyle='#111';
 const put=(t,x,y,b,m)=>{c.fillText(t,x,y,m);if(b){c.strokeStyle=s.num?'#d400c8':'#222';c.strokeRect(x-u*.25,y-u*.52,Math.min(m,c.measureText(t).width)+u*.5,u*1.04);c.strokeStyle='#222'}};
 if(!s.pre){c.beginPath();c.moveTo(X+L,Y);c.lineTo(X+L,Y+H);c.stroke();s.l.forEach((n,i)=>{const y=Y+u*(1.2+i*1.12);put(n,X+u*(s.num?.7:1.2),y,!s.num&&i==s.li,L-u*1.9);if(s.num&&i==s.li)c.fillText('>',X+L-u*.8,y)})}
 const rows=[[s.t,0,''],...s.r];if(s.two){const h=Math.ceil((s.r.length-1)/2);rows.forEach(([n,l,v],i)=>{const j=i-2,q=j>=0?Math.floor(j/h):0,y=Y+u*(1.2+(j>=0?2+j%h:i)*1.12),a=X+L+u*(.6+q*11);put(n,a,y,s.e>0&&i-1==s.c,u*11);if(v)put(v,a+u*(j<0?11:3),y,s.e>1&&i-1==s.c,u*7)});put('(P1:GND)',X+L+u*.6,Y+u*(1.2+(2+h)*1.12),0,u*8);if(s.ft)put(s.ft,X+L+u*.6,Y+H-u*.9,0,u*20);return}const st=Math.min(1.08,(s.ft?18:19.2)/rows.length);rows.forEach(([n,l,v],i)=>{const y=Y+u*(1.2+i*st),a=X+L+u*(.6+(s.num?0:l==1?1.4:l==2?2.2:0));if(!s.num&&l){c.beginPath();c.moveTo(a-u*.95,y-u*.3);c.lineTo(a-u*.35,y);c.lineTo(a-u*.95,y+u*.3);c.fill()}put(n,a,y,s.e>0&&i-1==s.c,u*13);if(v)put(v,X+L+u*14.5,y,s.e>1&&i-1==s.c,u*9.4)});if(s.ft)put(s.ft,X+L+u*.6,Y+H-u*.9,0,u*20);if(s.msg)box(s.msg.split('\n'),Y+H-u*5.2,u*20)};
}
