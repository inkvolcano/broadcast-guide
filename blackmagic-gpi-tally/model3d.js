/* GPI and Tally Interface. Millimetres, measured from Blackmagic's size drawing (3.54 in = 333 px, so 0.27 mm per px) and product pictures.
   Published: 3.78 x 3.54 x 0.91 in. The drawing's proportions only fit when 3.78 in is the box without its connector. */
{
const W=96,D=90,H=23.1,s=.085,IN=[[13,'GND'],[12,'GND'],[11,'GND'],[10,'GPI IN 1'],[9,'GPI IN 2'],[8,'GPI IN 3'],[7,'GPI IN 4'],[6,'GPI IN 5'],[5,'GPI IN 6'],[4,'GPI IN 7'],[3,'GPI IN 8'],[2,'GND'],[1,'GND']],OUT=[[25,'GND'],[24,'GND'],[23,'GPI OUT 1'],[22,'GPI OUT 2'],[21,'GPI OUT 3'],[20,'GPI OUT 4'],[19,'GPI OUT 5'],[18,'GPI OUT 6'],[17,'GPI OUT 7'],[16,'GPI OUT 8'],[15,'GND'],[14,'GND']];
/* the pin plan printed on the underside; positions in px of the maker's picture (539 x 507 for the whole side) */
const plan=(c,CW,CH)=>{const q=CW/539;c.clearRect(0,0,CW,CH);c.save();c.scale(q,q);c.strokeStyle=c.fillStyle='#f3f5f5';c.lineJoin='round';const F=(z,w)=>c.font=`${w} ${z}px Barlow,Arial,sans-serif`;c.textBaseline='middle';
 c.lineWidth=3;c.beginPath();c.moveTo(231,36);c.arcTo(313,36,313,385,4);c.arcTo(313,385,228,385,4);c.arcTo(228,385,228,36,4);c.arcTo(228,36,313,36,4);c.closePath();c.stroke();
 c.lineWidth=1.4;for(const y of [51,369]){c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(270.5+8*Math.cos(a),y+8*Math.sin(a))}c.closePath();c.stroke();c.beginPath();c.arc(270.5,y,4.6,0,7);c.fill()}
 c.lineWidth=1.6;c.beginPath();c.moveTo(238,100);c.arcTo(238,85,303,64,10);c.arcTo(303,64,303,358,10);c.arcTo(303,356,238,335,10);c.arcTo(238,335,238,85,10);c.closePath();c.stroke();
 const row=(L,x,y0,dx,lx1,lx2,tx,al)=>L.forEach(([n,t],i)=>{const y=y0+i*20.08;c.beginPath();c.arc(x,y,4.1,0,7);c.fill();c.lineWidth=1.1;c.beginPath();c.moveTo(lx1,y);c.lineTo(lx2,y);c.stroke();c.textAlign=al;F(10.6,500);c.fillText(t,tx,y+.5);c.save();c.translate(x+dx,y);c.rotate(Math.PI/2);F(9.6,600);c.textAlign='center';c.fillText(n,0,0);c.restore()});
 row(IN,280,91,11,300,373,378,'left');row(OUT,261,101,-10,168,243,161,'right');
 c.textAlign='center';const L=[['INPUTS:',' Optical isolators triggered by',421],['','connection to ground. Max 5V at 14mA.',434],['OUTPUTS:',' Mechanical relay contact',459],['','closure to ground. Max 30V at 1A.',472]];
 for(const [a,t,y] of L){F(11,700);const wa=c.measureText(a).width;F(11,500);const wt=c.measureText(t).width;let x=270-(wa+wt)/2;c.textAlign='left';F(11,700);c.fillText(a,x,y);F(11,500);c.fillText(t,x+wa,y)}c.restore()};
/* 25 pin connector: only its side view is pictured, so the face has no pins */
const dsub=(k,b)=>{const T=THREE,g=new T.Group,Dp=(w,h,d,m,z)=>{const a=w/2,c=h/2,sh=k.shape([[-a,c],[a,c],[a-1.6,-c],[-a+1.6,-c]].reverse().map(p=>p.map(v=>v*s)));k.put(g,k.ext(sh,d*s,m,.5*s),0,0,z*s)},n=b.nickel();
 k.put(g,k.rbox(53*s,12.4*s,.7*s,1.4*s,n,0),0,0,-.7*s);Dp(38.6,8.4,3.4,n,0);Dp(37.2,7.1,.2,b.black(),3.35);
 for(const x of [-1,1]){const c=new T.CylinderGeometry(2.75*s,2.75*s,3.9*s,6);c.rotateX(Math.PI/2);k.put(g,k.mesh(c,n),x*23.52*s,0,1.95*s);k.put(g,k.mesh(new T.CircleGeometry(1.35*s,20),b.black()),x*23.52*s,0,3.93*s)}return g};
const extra=(k,b,F,P)=>{const T=THREE,m=new T.MeshBasicMaterial({color:'#ffffff'}),bar=(x,y,w,h)=>{const q=k.mesh(new T.PlaneGeometry(w*s,h*s),m);q.castShadow=false;return k.put(F.top,q,...P(x,y),.1*s)},px=v=>v*.19,dot=(x,y)=>{const q=k.mesh(new T.CircleGeometry(.72*s,18),m);q.castShadow=false;k.put(F.top,q,...P(px(x),px(y)),.12*s)};
 /* network sign: a line with IN and OUT branching off (px of the maker's picture, 504 wide) */
 bar(px(464),px(192.5),.34,px(45));bar(px(471),px(175),px(14),.34);bar(px(471),px(210),px(14),.34);bar(px(460),px(192),px(8),.34);dot(479,175);dot(479,210);dot(456,192);
 const pl=k.screen(W*s,D*s,1617,plan);pl.material.transparent=true;pl.material.depthWrite=false;pl.castShadow=false;k.put(F.base,pl,0,0,.1*s);k.part('pinout',pl,{zoom:9});
 const h=k.mesh(new T.PlaneGeometry(4.2*s,6.4*s),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.castShadow=false;k.put(F.top,h,...P(W-4,.871*D),.2*s);k.part('tie',h,{zoom:4.2})};
window.GPI={W,D,H,s,c:'#393c3e',ce:'#333638',flush:1,screws:[.26,.74],screws2:[],slot:.871,lh:1.75,dsub,extra,
 L:[['q',.5,'gpio']],
 R:[['r',.2053,'ethin','IN',{y:1.8,rw:15.5,rh:10.9,dark:1,lv:.32,x:4.4}],['r',.435,'ethout','OUT',{y:1.8,rw:15.5,rh:10.9,dark:1,lv:.49,x:4.4}],['o',.601,'holes','',{y:-2.7,c:'#050606'}],['u',.72,'usb','',{y:-1.6}],['o',.799,'holes','',{y:-2.7,c:'#050606'}],['d',.8756,'power','POWER\n+12V',{y:1.3,ring:1,lv:.877,x:7}]],
 names:[['GPI and Tally',.236,.456,7,'#fff',600,.79],['Interface',.331,.557,7,'#fff',600,.694]]};
}
