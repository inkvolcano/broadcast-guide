/* Small display of the Kiloview D350 and D260, 128 x 64 dots, drawn from the pictures on page 27 of the manual V2.1.
   L.p: page 0-4 (IP Address, Network1, Network2, Output1, Output2). L.o: [{v:'HDMI|SDI', r:'1920x1080@60'}, ...] */
const D3L=()=>({p:0,o:[{v:'–',r:'1920x1080@60'},{v:'–',r:'1920x1080@60'}]});
function D3draw(c,W,H,L){c.save();c.scale(W/128,H/64);c.fillStyle='#050506';c.fillRect(0,0,128,64);c.fillStyle='#fff';c.fillRect(0,0,128,20);c.textBaseline='middle';
 const t=(s,x,y,z,o={})=>{c.font=`${z}px ${o.f||'"Courier New",Courier,monospace'}`;c.textAlign=o.a||'left';c.fillStyle=o.c||'#fff';c.fillText(s,x,y,o.m)},ln=(...p)=>{c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()},
  port=(x,y,n)=>{ln([x+3,y+9],[x+.5,y+9],[x+.5,y+3],[x+2.5,y+3],[x+2.5,y+.5],[x+6.5,y+.5],[x+6.5,y+3],[x+8.5,y+3]);t(n,x+6,y+7,6,{f:'Arial,sans-serif'})},ar=(x,y,u)=>{ln([x,y-4.5],[x,y+4.5]);u?ln([x-2.5,y-2],[x,y-4.5],[x+2.5,y-2]):ln([x-2.5,y+2],[x,y+4.5],[x+2.5,y+2])};
 t(['IP Address','Network1','Network2','Output1','Output2'][L.p],64,10.5,12,{a:'center',c:'#050506'});
 if(!L.p){port(8,31,'1');port(8,48,'2');t('192.168.1.168',26,35,10,{f:'Arial,sans-serif'});t('192.168.2.168',26,52,10,{f:'Arial,sans-serif'})}
 else if(L.p<3){port(8,28,L.p);ar(26,32.5,1);ar(26,56,0);for(const y of [33,57]){t('–',40,y,12);t('Mbps',120,y,10,{a:'right'})}}
 else{const o=L.o[L.p-3];ln([11,28],[8.5,28],[8.5,38],[11,38]);ln([19,28],[21.5,28],[21.5,38],[19,38]);c.strokeRect(12.5,30.5,5,5);t(o.v,26,33.5,13,{m:98});c.strokeRect(8.5,50.5,12,9);ln([13,52.5],[17,55],[13,57.5],[13,52.5]);t(o.r,26,56,13,{m:98})}
 c.restore()}
