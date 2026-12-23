/* Draws the display of the Teranex, for the 3D model and the practice panel. s = {kind:'home'|'menu'|'ask'|'off', ...}. Layouts: manual pages 17, 35 to 69 and the product pictures. */
window.TX_LCD=(c,W,H,s)=>{
 const u=W/512,F=(z,w=600)=>c.font=`${w} ${z*u}px Barlow,Arial,sans-serif`,ink='#33393b';c.textBaseline='middle';c.textAlign='center';
 const lines=(t,x,y,h,w)=>String(t).split('\n').forEach((l,i,a)=>c.fillText(l,x,y+(i-(a.length-1)/2)*h,w));
 const wrap=(t,w)=>{const o=[''];for(const q of t.split(' ')){const n=o[o.length-1]+(o[o.length-1]?' ':'')+q;if(c.measureText(n).width>w&&o[o.length-1])o.push(q);else o[o.length-1]=n}return o};
 if(!s||s.kind=='off'){c.fillStyle='#0b0d0e';c.fillRect(0,0,W,H);return}
 c.fillStyle='#fafafa';c.fillRect(0,0,W,H);
 if(s.kind=='home'){
  c.fillStyle='#d9dadb';c.fillRect(0,0,W,H*.095);c.fillStyle='#4a5052';F(28);c.fillText(s.title,W/2,H*.052);F(92,500);if(s.tc)c.fillText(s.tc,W/2,H*.24,W*.93);
  const y=H*(s.tc?.365:.095),h=H-y,w=s.meters?W*.8:W;/* the picture is our own: a plain card, not the maker's photo */
  if(s.pic=='black'){c.fillStyle='#000';c.fillRect(0,y,w,h)}else if(s.pic=='bars'){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(w*i/7,y,w/7+1,h)})}
  else{const g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,'#7fa9bd');g.addColorStop(.55,'#cfdcd6');g.addColorStop(.56,'#6f8f55');g.addColorStop(1,'#3f5a33');c.fillStyle=g;c.fillRect(0,y,w,h);c.fillStyle='#2d3a2a';c.beginPath();c.arc(w*.3,y+h*.45,h*.17,0,7);c.fill();c.fillRect(w*.285,y+h*.5,w*.03,h*.28)}
  if(s.tag){c.fillStyle='#000a';c.fillRect(0,H-46*u,w,46*u);c.fillStyle='#fff';F(28);c.fillText(s.tag,w/2,H-22*u)}
  if(s.meters)for(const i of [0,1]){const x=W*(.845+i*.085),mw=W*.035;c.fillStyle='#777';c.fillRect(x,y+h*.04,mw,h*.88);if(s.sound!==false){c.fillStyle='#2fa84a';c.fillRect(x,y+h*(i?.32:.42),mw,h*(i?.6:.5));if(i){c.fillStyle='#e2b81d';c.fillRect(x,y+h*.24,mw,h*.08)}}}return}
 if(s.kind=='ask'){F(34,700);c.fillStyle='#17191a';let y=H*(s.warn?.13:.36);F(s.warn?28:36,700);for(const l of wrap(s.q,W*.84)){c.fillText(l,W/2,y);y+=(s.warn?32:42)*u}
  if(s.warn){const x=W/2;y+=2*u;c.fillStyle='#c22';c.beginPath();c.moveTo(x,y);c.lineTo(x+28*u,y+46*u);c.lineTo(x-28*u,y+46*u);c.fill();c.fillStyle='#fff';F(32,700);c.fillText('!',x,y+30*u);y+=68*u;c.fillStyle='#c22';F(26,700);for(const l of wrap(s.warn,W*.6)){c.fillText(l,W/2,y);y+=30*u}}
  for(const [t,x] of [[s.a,0],[s.b,W*.75]]){c.fillStyle='#d5d6d7';c.fillRect(x,H*.84,W*.25,H*.16);c.fillStyle='#17191a';F(28,700);c.fillText(t,x+W*.125,H*.925,W*.22)}return}
 const cw=W*.28,rh=H/4;
 for(const [side,L] of [[0,s.L],[1,s.R]])L.forEach((k,i)=>{const x=side?W-cw:0,y=i*rh,on=k&&k.on;c.fillStyle=on?'#1f6fd0':'#e9eaea';c.fillRect(x,y,cw,rh);c.fillStyle='#cfd1d2';c.fillRect(x,y+rh-1.5*u,cw,1.5*u);if(!k)return;c.fillStyle=on?'#fff':k.dim?'#a9adaf':ink;
  if(k.n=='↩'){c.strokeStyle=ink;c.lineWidth=5*u;const X=x+cw/2,Y=y+rh/2;c.beginPath();c.moveTo(X-20*u,Y-8*u);c.lineTo(X+12*u,Y-8*u);c.arc(X+12*u,Y+3*u,11*u,-Math.PI/2,Math.PI/2);c.lineTo(X-6*u,Y+14*u);c.stroke();c.beginPath();c.moveTo(X-8*u,Y-20*u);c.lineTo(X-22*u,Y-8*u);c.lineTo(X-8*u,Y+4*u);c.stroke();return}
  F(28);lines(k.n,x+cw/2,y+rh/2,30*u,cw-10*u)});
 const x=cw,w=W-2*cw,m=W/2;c.fillStyle=ink;F(28,700);lines(s.t,m,H*.09,30*u,w-8*u);const q=s.c;if(!q)return;
 if(q.link!=null){if(!q.link){const y=H*.24;c.fillStyle='#d9d7d9';c.strokeStyle='#8f9294';c.lineWidth=2*u;c.fillRect(x+10*u,y,w-20*u,H*.34);c.strokeRect(x+10*u,y,w-20*u,H*.34);c.fillStyle='#c4c6c7';c.fillRect(m-w*.2,H*.6,w*.4,5*u);c.fillStyle='#4a5052';F(24);c.fillText('Out A',m,y+H*.17);c.fillStyle='#8d9193';F(18);lines('Use this for Single\nLink SD or HD',m,H*.72,20*u,w-4*u)}for(const i of [0,1]){c.fillStyle=i==q.link?'#1f6fd0':'#cfd1d2';c.beginPath();c.arc(m+(i?18:-18)*u,H*.89,13*u,0,7);c.fill()}return}
 if(q.list){const n=q.list.length,h=H*.125,vis=5,from=Math.max(0,Math.min(n-vis,q.i-(q.i>3?3:0)-(q.i>3&&q.i<n-1?0:0)));if(from>0){F(22);c.fillStyle=ink;c.fillText('▲',m,H*.2)}q.list.slice(from,from+vis).forEach((t,j)=>{const y=H*.225+j*h;if(from+j==q.i&&q.i>=0){c.fillStyle='#1f6fd0';c.fillRect(x,y,w,h)}c.fillStyle=from+j==q.i?'#fff':ink;F(27);c.fillText(t,m,y+h/2,w-8*u)});if(from+vis<n||q.more){F(22);c.fillStyle=ink;c.fillText('▼',m,H*.92)}return}
 if(q.num!=null){const y=H*.55,r=H*.235;c.lineWidth=7*u;c.strokeStyle='#b9bcbe';c.beginPath();c.arc(m,y,r,0,7);c.stroke();if(q.f!=null){c.strokeStyle='#1f6fd0';const z=Math.PI*.75;c.beginPath();c.arc(m,y,r,z,z+Math.PI*1.5*Math.max(.001,q.f));c.stroke()}c.fillStyle=ink;F(50);c.fillText(q.num,m,y+2*u,r*1.8);return}
 if(q.reg){F(30);let y=H*.28;for(const g of q.reg){if(g.h){c.fillStyle=ink;c.fillText(g.h,m,y);y+=36*u}const z=g.d.map((d,i)=>(i?g.sep:'')+d).join(''),tw=c.measureText(z).width,k=Math.min(1,(w-6*u)/tw);let X=m-tw*k/2;c.save();c.textAlign='left';g.d.forEach((d,i)=>{for(const [t,sel] of [[i?g.sep:'',0],[d,g.cur==i]]){if(!t)continue;const l=c.measureText(t).width*k;if(sel){c.fillStyle='#1f6fd0';c.fillRect(X-1,y-18*u,l+2,36*u)}c.fillStyle=sel?'#fff':ink;c.save();c.translate(X,y);c.scale(k,1);c.fillText(t,0,0);c.restore();X+=l}});c.restore();y+=62*u}return}
 if(q.text){F(28);c.fillStyle=ink;lines(q.text,m,H*.3,34*u,w-6*u)}};
