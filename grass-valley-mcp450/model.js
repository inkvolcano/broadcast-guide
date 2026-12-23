/* 3D model of the MCP 450 box computer. Scale: 1 unit = 12 mm. 133.8 x 43.1 x 94.2 mm (guide p. 39).
   Front (power switch) faces +z, rear faces -z. mm(X,Z): X from the centre line of the side you look at, Z from the bottom. Outline and connectors measured from the drawings on p. 13, holes in the sides from p. 40. */
function MCP450Model(k){
const T=k.T,S=k.scene,M=12,u=v=>v/M,put=k.put,CASE=k.mat('#17191b',{roughness:.55,metalness:.25}),PAN=k.mat('#0b0c0d',{roughness:.6}),CH=k.mat('#b4b9bb',{metalness:.75,roughness:.3}),DK=k.mat('#050606',{roughness:.7}),W='#e8ebeb';
const pt=P=>P.map(([x,y])=>[u(x),u(y-21.5)]);
/* case: outline with 30 cooling fins on top and 6 grooves in each side, open at the front and rear for the panels */
{const P=[[-66.9,0],[-61.6,0],[-61.6,35.1],[61.6,35.1],[61.6,0],[66.9,0]],g=(s)=>{const o=[];for(let i=0;i<6;i++){const y=13.9+i*2.9;o.push([s*66.9,y],[s*64.5,y],[s*64.5,y+1.4],[s*66.9,y+1.4])}return o};
 P.push(...g(1),[66.9,38.2],[47.8,41.5]);const n=30,p=95.6/(n+1);for(let i=0;i<=n;i++){const x=47.8-i*p;P.push([x-.55,38],[x-p+.55-.6,38]);if(i<n){const t=[2,3,n-3,n-2].includes(i)?43.1:41.7;P.push([x-p+.25,t],[x-p-.25-.3,t])}}
 P.push([-47.8,41.5],[-66.9,38.2],...g(-1).reverse());
 const o=k.plate(pt(P),u(94.2),CASE,.012);put(S,o,0,0,u(-47.1));k.part('fins',o,{zoom:13,az:.5,el:.5,at:[0,u(20),u(47)]})}
/* inside block, bottom plate, front and rear panels set back */
put(S,k.box(u(123),u(33.2),u(91),PAN),0,u(1.7+16.6-21.5),0);put(S,k.box(u(123),u(1.6),u(94),CASE),0,u(.8-21.5),0);
const front=k.group(S,0,0,u(45.6)),rear=k.group(S,0,0,u(-45.6));rear.rotation.y=Math.PI;
const at=(f,o,X,Z,d=0)=>put(f,o,u(X),u(Z-21.5),u(d)),T_=(f,s,X,Z,h=2,c=W)=>at(f,k.text(s,{h:u(h),color:c}),X,Z,.15);
const screw=(f,X,Z,r=2.7)=>{const g=new T.Group;g.add(k.cyl(u(r),u(1),CH));put(g,k.cyl(u(r*.5),u(.1),DK,{seg:6}),0,0,u(1));return at(f,g,X,Z)};
const usb=()=>{const g=new T.Group;g.add(k.rbox(u(14.4),u(6.1),u(1.4),u(.7),CH));put(g,k.box(u(12.8),u(4.6),u(.2),DK),0,0,u(1.35));put(g,k.box(u(11),u(1.7),u(.5),'#e9e9e6'),0,u(.9),u(1.45));for(let i=0;i<4;i++)put(g,k.box(u(1.2),u(.4),u(.2),'#c9a23a'),u(-3.6+i*2.4),u(-.1),u(1.7));return g};
const rj=()=>{const g=new T.Group;g.add(k.box(u(16.6),u(14.3),u(1.2),CH));put(g,k.box(u(12),u(7.6),u(.2),DK),0,u(-1.5),u(1.15));put(g,k.box(u(6.4),u(2.6),u(.2),DK),0,u(3.4),u(1.15));for(let i=0;i<8;i++)put(g,k.box(u(.5),u(3),u(.15),'#c9a23a'),u(-3.85+i*1.1),u(-3.2),u(1.3));for(const s of [-1,1])put(g,k.box(u(2.4),u(1.4),u(.2),'#4c5a2a'),s*u(5.4),u(3.6),u(1.2));return g};
const dsub=(rows)=>{const g=new T.Group;g.add(k.plate([[-9,5],[-7.4,-5],[7.4,-5],[9,5]].map(p=>p.map(u)).reverse(),u(2.6),CH,.02));put(g,k.plate([[-8,4],[-6.6,-4],[6.6,-4],[8,4]].map(p=>p.map(u)).reverse(),u(.3),rows.n==15?'#17307a':DK,.004),0,0,u(2.5));g.add(k.rbox(u(27.5),u(9),u(.9),u(3.5),CH));
 rows.r.forEach(([c,y,o])=>{for(let i=0;i<c;i++)put(g,k.cyl(u(rows.n==15?.55:.6),u(.2),rows.n==15?DK:'#d8c37a',{seg:10}),u((i-(c-1)/2)*rows.p+(o||0)),u(y),u(2.85))});for(const s of [-1,1])put(g,k.cyl(u(2.2),u(4.5),CH,{seg:6}),s*u(12.4),0,0);return g};
/* ---- front ---- */
for(const x of [-57.9,57.9]){screw(front,x,31.6);screw(rear,x,31.6)}
k.part('com',at(front,dsub({n:9,p:2.8,r:[[5,1.4],[4,-1.4]]}),-37.5,21.9),{zoom:7,az:0,el:.15});T_(front,'COM',-37.5,30.9,2.4);
k.part('eth2',at(front,rj(),-9,24.7),{zoom:7,az:0,el:.15});
{const g=new T.Group;g.add(k.plate([[-8.5,-9.3],[8.5,-9.3],[8.5,9.3],[-4.4,9.3],[-8.5,5.2]].map(p=>p.map(u)),u(1),CASE,.01));put(g,k.box(u(13.4),u(1.5),u(.2),DK),0,u(-8.2),u(1));put(g,k.text('SIM',{h:u(2.2),color:W}),0,u(-3.3),u(1.1));screw(g,0,21.5+5.8,2.4).position.z=u(1);k.part('sim',at(front,g,13.4,24.1),{zoom:7,az:0,el:.15})}
[[32.7],[42.4]].forEach(([x])=>{const g=new T.Group;g.add(k.ring(u(3.4),u(1.7),u(1.2),CH));g.add(k.cyl(u(1.7),u(.2),DK));k.part('audio',at(front,g,x,24.9),{zoom:7,az:0,el:.15})});
{const g=new T.Group;g.add(k.ring(u(4.9),u(4.2),u(1.3),CH));g.add(k.cyl(u(4.1),u(2),k.mat('#2a2d2f',{metalness:.5,roughness:.4})));put(g,k.ring(u(1.3),u(.9),u(.15),'#8b9193'),0,0,u(2));k.part('power',at(front,g,53.5,22.8),{press:1,zoom:7,az:0,el:.15})}
{const g=new T.Group,c=[];for(let i=0;i<=20;i++){const a=Math.PI/2+.6+i/20*(Math.PI*2-1.2);c.push([u(1.1)*Math.cos(a),u(1.1)*Math.sin(a),0])}g.add(k.cable(c,u(.16),W));put(g,k.box(u(.32),u(1.3),u(.1),W),0,u(.9),0);at(front,g,53.5,14.7,.2)}
k.part('usb3',at(front,usb(),-16.1,8.7),{zoom:7,az:0,el:.15});screw(front,-30.7,8.6,2.6);screw(front,-1.8,8.6,2.6);
{const g=new T.Group;g.add(k.ring(u(2.9),u(1.8),u(1),CH));g.add(k.cyl(u(1.7),u(.7),'#4a4f50'));k.part('disk',at(front,g,33.7,8.3),{zoom:7,az:0,el:.15})}
const ant=(f,x,l)=>{k.part('ant',at(f,k.cyl(u(3.3),u(.25),'#202325'),x,8.7),{zoom:7,az:0,el:.15});T_(f,'ANT',l,5.4,2.3)};ant(front,-48.8,-56.2);ant(front,54,45.7);
/* ---- rear ---- */
{const g=new T.Group;g.add(k.cyl(u(5.4),u(2),CH,{seg:6}));put(g,k.ring(u(4.2),u(3),u(2.6),CH),0,0,u(2));put(g,k.cyl(u(3),u(.2),DK),0,0,u(2.4));put(g,k.cyl(u(.9),u(1.8),CH),0,0,u(2.6));k.part('dc',at(rear,g,-42.6,19.4),{zoom:7,az:0,el:.15});T_(rear,'DC 12V',-42.6,32.1,2.3);T_(rear,'–',-47.6,28,2.2);T_(rear,'+',-37.2,28,2.2);put(rear,k.ring(u(1),u(.6),u(.1),W),u(-42.6),u(28-21.5),u(.1));put(rear,k.cyl(u(.4),u(.1),W),u(-42.6),u(28-21.5),u(.1))}
k.part('vga',at(rear,dsub({n:15,p:2.6,r:[[5,2.2],[5,0,-.5],[5,-2.2]]}),-19.6,21.7),{zoom:7,az:0,el:.15});
k.part('usb12',at(rear,usb(),5.2,22.2),{zoom:7,az:0,el:.15});k.part('usb12',at(rear,usb(),5.2,13.5),{zoom:7,az:0,el:.15});T_(rear,'1',9.2,28.1,2.3);T_(rear,'2',9.2,7.8,2.3);
k.part('eth',at(rear,rj(),23.4,19.1),{zoom:7,az:0,el:.15});
{const g=new T.Group,q=(s,m,d)=>k.plate([[-8.5,2.9],[-8.5,-.4],[-6.4,-2.9],[6.4,-2.9],[8.5,-.4],[8.5,2.9]].map(p=>p.map(v=>u(v*s))).reverse(),u(d),m,.01);g.add(q(1,CH,1.4));put(g,q(.84,DK,.2),0,0,u(1.35));put(g,k.box(u(10.5),u(1),u(.5),'#d9d9d5'),0,u(.2),u(1.4));k.part('hdmi',at(rear,g,48.9,21.5),{zoom:7,az:0,el:.15});T_(rear,'HDMI',48.9,27.1,2.3)}
screw(rear,49.4,31.4,2);ant(rear,54.1,45.4);
/* ---- mounting holes in both sides ---- */
for(const s of [-1,1])for(const f of [.36,.62]){const g=new T.Group;g.add(k.ring(u(2),u(1.5),u(.15),CH));g.add(k.cyl(u(1.5),u(.1),DK));g.rotation.y=s*Math.PI/2;g.position.set(s*u(66.95),u(8.5-21.5),u(-47.1+94.2*f));S.add(g);k.part('holes',g,{n:[s,0,0],zoom:11,az:0,el:.15})}
}
