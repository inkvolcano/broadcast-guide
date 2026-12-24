/* Draws the display: routing screen (2110 IP Converters manual pp. 106-107), menus (pp. 107-109, 122-125) and the picture screen of Blackmagic's product photos. st = {route:{src,dst,on:'src'|'dst'}}, {home:{std,big}} or {menu:{t,ic,hot,opt,dark,rows:[{h}|{n,v,ro,off,hot,tick,re (round arrow),sel:[a,b]}]}} */
{
const F='Lato,"Barlow",system-ui,sans-serif',BLUE='#0079d0';
const icon=(c,k,x,y,r,col)=>{c.save();c.translate(x,y);c.strokeStyle=c.fillStyle=col;c.lineWidth=r*.17;c.lineCap='round';c.lineJoin='round';c.beginPath();
 if(k=='cam'){c.strokeRect(-r,-r*.7,r*1.3,r*1.4);c.moveTo(r*.3,-r*.1);c.lineTo(r,-r*.6);c.lineTo(r,r*.6);c.lineTo(r*.3,r*.1);c.stroke()}
 else if(k=='note'){c.moveTo(-r*.45,r*.6);c.lineTo(-r*.45,-r*.75);c.lineTo(r*.7,-r*.9);c.lineTo(r*.7,r*.4);c.stroke();for(const [a,b] of [[-.68,.62],[.47,.42]]){c.beginPath();c.arc(a*r,b*r,r*.26,0,7);c.fill()}}
 else if(k=='gear'){for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4);c.fillRect(-r*.17,-r,r*.34,r*.4);c.restore()}c.lineWidth=r*.34;c.arc(0,0,r*.52,0,7);c.stroke()}
 else if(k=='lut'){c.strokeRect(-r*.35,-r*.4,r*1.3,r*1.1);c.fillRect(-r*.95,-r*.85,r*1.3,r*1.1)}
 else if(k=='out'||k=='in'){const o=k=='out';c.arc(0,0,r*.85,o?.7:-2.44,o?5.58:2.44);c.stroke();c.beginPath();if(o){c.moveTo(-r*.1,0);c.lineTo(r*1.05,0);c.moveTo(r*.7,-r*.35);c.lineTo(r*1.05,0);c.lineTo(r*.7,r*.35)}else{c.moveTo(-r*1.05,0);c.lineTo(r*.2,0);c.moveTo(-r*.15,-r*.35);c.lineTo(r*.2,0);c.lineTo(-r*.15,r*.35)}c.stroke();c.beginPath();c.arc(o?-r*.1:-r*1.05,0,r*.2,0,7);c.fill()}
 else if(k=='net'){c.strokeRect(-r*.9,-r*.1,r*1.8,r*.9);for(const a of [-.45,.45]){c.beginPath();c.moveTo(a*r,-r*.1);c.lineTo(a*r,-r*.75);c.stroke();c.beginPath();c.arc(a*r,-r*.8,r*.18,0,7);c.fill()}}
 else if(k=='rj'){c.moveTo(-r*.9,-r*.6);c.lineTo(r*.9,-r*.6);c.lineTo(r*.9,r*.3);c.lineTo(r*.45,r*.3);c.lineTo(r*.45,r*.7);c.lineTo(-r*.45,r*.7);c.lineTo(-r*.45,r*.3);c.lineTo(-r*.9,r*.3);c.closePath();c.stroke()}
 else if(k=='bolt'){c.moveTo(r*.2,-r);c.lineTo(-r*.55,r*.15);c.lineTo(0,r*.15);c.lineTo(-r*.2,r);c.lineTo(r*.55,-r*.2);c.lineTo(0,-r*.2);c.closePath();c.fill()}
 else if(k=='xlr'){c.arc(0,0,r*.85,0,7);c.stroke();for(const [a,b] of [[-.38,-.1],[.38,-.1],[0,.4]]){c.beginPath();c.arc(a*r,b*r,r*.15,0,7);c.fill()}}
 c.restore()};
const fit=(c,t,x,y,w,al,f)=>{c.font=f;c.textAlign=al;c.textBaseline='middle';const q=c.measureText(t).width;if(q>w){c.save();c.translate(x,y);c.scale(w/q,1);c.fillText(t,0,0);c.restore()}else c.fillText(t,x,y);return Math.min(q,w)};
window.IPC_LCD=(c,W,H,st)=>{const u=W/134;c.clearRect(0,0,W,H);
 if(st.route){const q=st.route,h=H/2;[['src','SOURCE','in',0],['dst','DESTINATION','out',h]].forEach(([k,n,ic,y])=>{const on=q.on==k;c.fillStyle=on?BLUE:q.dark?'#0a0f18':'#ececec';c.fillRect(0,y,W,h);if(q.on==null&&y&&!q.dark){c.fillStyle='#d9d9d9';c.fillRect(W*.05,y-u*.3,W*.9,u*.6)}icon(c,ic,W*.085,y+h*.27,3.4*u,on?'#fff':'#9a9a9a');c.fillStyle=on?'#fff':'#9a9a9a';fit(c,n,W*.135,y+h*.28,W*.7,'left',`600 ${7.4*u}px ${F}`);c.fillStyle=on||q.dark?'#fff':'#444';fit(c,q[k],W*.055,y+h*.66,W*.89,'left',`700 ${16.5*u}px ${F}`)});return}
 if(st.home){const q=st.home,b=14.5*u;c.fillStyle='#0a0f18';c.fillRect(0,0,W,H);c.fillStyle='#141c28';c.fillRect(0,0,W,b);c.fillStyle='#fff';fit(c,q.std,W/2,b/2+.4*u,W*.6,'center',`500 ${8.4*u}px ${F}`);
  c.fillStyle='#fff';fit(c,q.big,W/2,b+12*u,W*.93,'center',`800 ${21*u}px ${F}`);
  const y=b+23.5*u,iw=W*.8;if(q.pic!==false){const g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,'#8fb3c9');g.addColorStop(.55,'#d5d9cf');g.addColorStop(.56,'#8b7a5b');g.addColorStop(1,'#5b4c36');c.fillStyle=g;c.fillRect(0,y,iw,H-y);c.fillStyle='#56684a';c.beginPath();c.moveTo(0,y+(H-y)*.57);c.quadraticCurveTo(iw*.3,y+(H-y)*.32,iw*.55,y+(H-y)*.52);c.quadraticCurveTo(iw*.8,y+(H-y)*.36,iw,y+(H-y)*.57);c.fill()}
  for(const [i,l] of [[0,.62],[1,.47]]){const x=W*(.845+i*.07),w=W*.05,t=y+4*u,h=H-y-8*u,n=[[0,.72,'#14d23c','#0b3a16'],[.72,.86,'#f3e33b','#46420f'],[.86,1,'#e3262b','#43100f']];for(const [a,b2,on,off] of n){c.fillStyle=off;c.fillRect(x,t+h*(1-b2),w,h*(b2-a)-u*.5);const e=Math.min(l,b2);if(e>a){c.fillStyle=on;c.fillRect(x,t+h*(1-e),w,h*(e-a))}}}
  return}
 const m=st.menu,D=m.dark,C=D?{hd:'#4b5563',ht:'#fff',hx:'#9aa4b2',sec:'#161e2b',st:'#7d8794',row:'#0f1622',ln:'#273140',tx:'#e6eaef',val:'#fff',ro:'#8d97a5',off:'#4d5866'}:{hd:'#d8d8d8',ht:'#333',hx:'#999',sec:'#f7f7f7',st:'#b0b0b0',row:'#ececec',ln:'#d9d9d9',tx:'#444',val:'#1a78c2',ro:'#9a9a9a',off:'#bdbdbd'},h=H/5;
 c.fillStyle=C.row;c.fillRect(0,0,W,H);c.fillStyle=m.hot?BLUE:C.hd;c.fillRect(0,0,W,h);const ht=m.hot?'#fff':C.ht;c.fillStyle=ht;fit(c,m.t,W/2,h/2,W*.66,'center',`700 ${8.6*u}px ${F}`);
 if(!m.opt){if(m.ic)icon(c,m.ic,W*.1,h/2,4.6*u,ht);c.strokeStyle=m.hot?'#fff':C.hx;c.lineWidth=u;c.beginPath();c.moveTo(W*.925,h/2-2.6*u);c.lineTo(W*.942,h/2);c.lineTo(W*.925,h/2+2.6*u);c.stroke()}
 m.rows.slice(m.top||0,(m.top||0)+4).forEach((r,i)=>{const y=h*(i+1),mid=y+h/2;if(r.h){c.fillStyle=C.sec;c.fillRect(0,y,W,h);c.fillStyle=C.st;fit(c,r.h,W/2,mid,W*.9,'center',`500 ${8.4*u}px ${F}`)}
  else{if(r.hot){c.fillStyle=BLUE;c.fillRect(0,y,W,h)}c.fillStyle=r.hot?'#fff':r.off?C.off:r.blue?C.val:C.tx;const v=r.v||'',f=`500 ${7.6*u}px ${F}`,nw=fit(c,r.n,W*.055,mid,v?W*.6:W*.76,'left',f);
   if(v){c.fillStyle=r.hot?'#fff':r.off?C.off:r.ro?C.ro:C.val;const x2=W*.945;if(r.sel!=null){c.font=f;c.textAlign='left';const P=r.parts,s=r.sep,full=c.measureText(P.join(s)).width;let x=x2-full;P.forEach((q,j)=>{const w=c.measureText(q).width;if(j==r.sel){if(r.ed){c.fillStyle='#fff';c.fillRect(x-u,mid-5.6*u,w+2*u,11.2*u);c.fillStyle=BLUE}else c.fillRect(x,mid+4.6*u,w,u*.9)}c.fillText(q,x,mid);c.fillStyle='#fff';x+=w;if(j<P.length-1){c.fillText(s,x,mid);x+=c.measureText(s).width}})}else fit(c,v,x2,mid,W*.89-nw-4*u,'right',f)}
   if(r.re){c.strokeStyle=r.hot?'#fff':C.ro;c.lineWidth=.9*u;c.beginPath();c.arc(W*.925,mid,3.6*u,-2.5,2.2);c.stroke();c.beginPath();c.moveTo(W*.925-4.6*u,mid-3.6*u);c.lineTo(W*.925-3*u,mid-1.9*u);c.lineTo(W*.925-1*u,mid-3*u);c.stroke()}
   if(r.tick){c.strokeStyle=r.hot?'#fff':BLUE;c.lineWidth=1.4*u;c.beginPath();c.moveTo(W*.87,mid);c.lineTo(W*.895,mid+2.8*u);c.lineTo(W*.945,mid-3.4*u);c.stroke()}}
  c.fillStyle=C.ln;if(!r.hot)c.fillRect(0,y+h-u*.5,W,u*.5)});
};
}
