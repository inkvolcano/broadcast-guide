/* HXII-DPL powerline device, 3D model. 1 unit = 14.3 mm. 107 x 39.5 mm, 197.6 mm deep with the handles (user guide page 273).
   Measured on Clear-Com's own photos and on the picture of the base on page 158. */
function buildDPL(k){
 const S=.07,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line,glow}=L,A=k.scene,D=184.5,W=107,H=39.5,W1='#e9eef5';
 const F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;const pnt=()=>mat('#28343f',{roughness:.8,envMapIntensity:.12});
 const P=(i,o,z=4,n=[0,0,1],x={})=>k.part(i,o,{n,zoom:z,...x}),tx=(g,t,x,y,h=1.85,o={})=>L.txt(g,t,x,y,h,{color:W1,w:600,...o});
 /* case: one extrusion with five grooves in two groups on the top and bottom */
 {const hw=W/2-.6,hh=H/2-.5,gx=[17,21.4,24.4,28.4],top=[],r=2.6;const arc=(cx,cy,a)=>{for(let i=0;i<=5;i++){const t=(a+i*18)*Math.PI/180;top.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}};
  const cut=(s,y,d)=>{const l=[...gx.map(v=>-v),...gx].sort((a,b)=>s*(a-b));l.forEach(v=>top.push([v-s*.65,y],[v-s*.35,y-d*.9],[v+s*.35,y-d*.9],[v+s*.65,y]))};
  arc(hw-r,hh-r,0);cut(-1,hh,1);arc(-hw+r,hh-r,90);arc(-hw+r,-hh+r,180);cut(1,-hh,-1);arc(hw-r,-hh+r,270);
  const o=k.ext(shp(top),m(D-6),mat('#28343f',{roughness:.95,envMapIntensity:.09}),0);const g=k.group(A,0,0,0);at(g,o,0,0,-(D-6)/2);for(const s of [-1,1]){const l=k.box(m(.08),m(.4),m(D-6),flat('#1d2632'));at(g,l,s*(hw+.02),-1.2)}k.part('case',g,{n:[1,.3,0],zoom:12})}
 const plate=g=>at(g,k.ext(shp(rr(0,0,W,H,3.2)),m(3),pnt(),m(.25)),0,0,-3);plate(F);plate(B);
 const torx=(g,x,y,mt,r=2.55)=>{const o=k.group(g,m(x),m(y),0),st=[];for(let i=0;i<24;i++){const a=i/24*6.28318,q=r*(.42+.07*Math.cos(6*a));st.push([q*Math.cos(a),q*Math.sin(a)])}o.add(turn([[r,0],[r,.4],[r*.8,.75],[0,.8]],mt||blk({roughness:.4}),30));o.add(at(o,k.ext(shp(st),m(.06),flat('#040505'),0),0,0,.8))};
 for(const g of [F,B])for(const x of [-48.4,48.4])for(const y of [-15.4,15.2])torx(g,x,y);
 /* front */
 const X=p=>(p-882)*.0656,Y=p=>(408-p)*.0656;tx(F,'HelixNet',X(214),Y(200),3,{align:'left',w:500});tx(F,'HXII-DPL',X(216),Y(261),2.1,{align:'left'});tx(F,'Clear-Com',X(1358),Y(220),3.5,{w:700});tx(F,'LAN',X(419),Y(470));tx(F,'DIGITAL',X(727),Y(425));tx(F,'INTERCOM',X(727),Y(470));tx(F,'OVERLOAD',X(1037),Y(470));tx(F,'POWER',X(1346),Y(470));
 const col={y:'#ffae2a',g:'#36f04e',r:'#ff2a1c'},lamp=(i,k1,x)=>{const g=k.group(F,m(X(x)),m(Y(552)),0);g.add(turn([[2.9,.02],[2.7,.25],[1.7,.1]],mat('#2b3542',{roughness:.6}),36));const o=turn([[1.65,.05],[1.6,.4],[1,.75],[0,.85]],mat('#4a4f57',{roughness:.3}),28);g.add(o);const f=s=>glow(o.material,s.l?col[s.l[k1]]:null,'#4a4f57',.35);f({});k.screens.push(f);P(i,g,2.8)};
 lamp('llan','lan',419);lamp('ldig','dig',727);lamp('lovl','ovl',1036);lamp('lpwr','pwr',1344);
 /* rear */
 const U=p=>(p-912)*.0639,V=p=>(1389-p)*.0639;tx(B,'Clear-Com',U(500),V(1143),2.8,{w:700});tx(B,'LAN',U(800),V(1117));tx(B,'DIGITAL INTERCOM',U(1493),V(1117),1.85,{align:'right'});tx(B,'59V',U(1493),V(1167),1.85,{align:'right'});tx(B,'POWER',U(450),V(1274));tx(B,'48V',U(355),V(1573),1.75);tx(B,'1.8A MAX',U(490),V(1573),1.75);
 {const x=U(404),y=V(1573);line(B,x-1.7,y+.35,x+1.7,y+.35,.3,W1,.07);for(const i of [-1,0,1])line(B,x+i*1.3-.35,y-.35,x+i*1.3+.35,y-.35,.3,W1,.07);for(const s of [-1,1]){const a=U(450)+s*7;line(B,a,V(1322),a-s*2.4,V(1322),.4,W1);line(B,a,V(1322),a,V(1360),.4,W1)}}
 {const g=k.group(B,m(U(454)),m(V(1440)),0);g.add(turn([[7,0],[7,.5],[6.5,1],[5.9,1],[5.7,.3]],mat('#5b6066',{metalness:.6,roughness:.35}),48));g.add(turn([[5.7,.3],[5.6,-.2],[0,-.2]],flat('#08090a'),40));at(g,k.ext(shp(circ(0,0,4.6,36)),m(.7),blk({roughness:.5}),m(.1)),0,0,0);for(const [x,y,r] of [[-1.5,1.1,1],[2.3,1.9,.75],[1.5,-1,.9]])at(g,k.cyl(m(r),m(.1),flat('#000')),x,y,.85);at(g,k.box(m(3),m(1),m(.4),flat('#050606')),0,5,.5);P('dcin',g,3)}
 const ring=(g,id)=>{const o=turn([[8.4,.6],[8.6,1.9],[9.6,2.2],[10.7,1.6],[11,0]],mat('#c9a070',{transparent:true,opacity:.92,roughness:.3}),64);g.add(o);const f=s=>{const c=s.l&&s.l[id];glow(o.material,c?col[c]:null,'#8d8478',.25)};f({});k.screens.push(f)};
 {const g=k.group(B,m(U(870)),m(V(1364)),0);ring(g,'rlan');at(g,k.ext(shp(circ(0,0,8.5,48)),m(.2),mat('#55534a',{roughness:.8}),0),0,0,.1);at(g,k.box(m(11.8),m(8.2),m(.3),flat('#0a0b0c')),0,.3,.35);at(g,k.box(m(6.4),m(3),m(.3),flat('#0a0b0c')),0,-4.9,.35);for(let i=0;i<8;i++)at(g,k.box(m(.35),m(2.6),m(.2),steel('#d9b45c')),-3.6+i*1.02,2.8,.5);for(const s of [-1,1])at(g,k.box(m(1.1),m(3.6),m(.6),steel()),s*6.4,.2,.5);
  const t=k.ext(shp([[-3,10.2],[-1.5,12],[3.5,12.4],[7,14.6],[9.5,14.2],[11.4,9.4],[10.4,7.6],[7.6,7.8],[4.4,9.8]]),m(1.4),mat('#3b4148',{roughness:.6}),m(.3));at(g,t,0,0,1.6);const p=k.text('PUSH',{h:m(1.7),color:'#8d959e',w:600});p.rotation.z=-.42;at(g,p,7,11.4,3.45);torx(g,-10,10.3);torx(g,10.1,-9.6);P('lan',g,3.6)}
 {const g=k.group(B,m(U(1314)),m(V(1357)),0);ring(g,'rxlr');at(g,k.ext(shp(circ(0,0,8.5,48)),m(.1),flat('#120d08'),0),0,0,.05);for(const [x,y] of [[-3.95,.1],[3.8,.1],[-.1,-3.8]])at(g,turn([[1,0],[1,2],[.6,2.6],[0,2.7]],steel('#e2bd62'),18),x,y,.1);at(g,k.box(m(3),m(.8),m(.6),mat('#7a4a18')),0,8.3,2);torx(g,-9.8,9.8,steel());torx(g,10,-10,steel());P('xlr',g,3.6)}
 {const g=k.group(B,0,0,0);for(const s of [-1,1]){const x=s*43.5,pts=[];const c=new T.CatmullRomCurve3([[0,13.6,0],[0,13.6,7],[0,12.8,10],[0,10.6,10.9],[0,0,10.9],[0,-10.6,10.9],[0,-12.8,10],[0,-13.6,7],[0,-13.6,0]].map(v=>new T.Vector3(...v.map(m))),false,'catmullrom',.25);const o=k.mesh(new T.TubeGeometry(c,60,m(2.2),18),blk({roughness:.55}));o.position.x=m(x);g.add(o)}P('handles',g,7)}
 {const x=U(858)+.3,g=k.group(B,m(-3.1),m(-14.3),0);line(g,-8.6,3,8.6,3,.3,W1);line(g,-8.6,-3,8.6,-3,.3,W1);line(g,-9.4,-2.2,-9.4,2.2,.3,W1);line(g,9.4,-2.2,9.4,2.2,.3,W1);for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]])line(g,a*8.6,b*3,a*9.4,b*2.2,.3,W1);tx(g,'MAC ADDRESS',0,0,1.75);P('mac',g,3)}
 {const g=k.group(B,m(23.2),m(-14.3),0);g.add(k.ext(shp(rr(0,0,31.8,6.8,.6)),m(.12),mat('#c3cad6',{roughness:.6}),0));P('serial',g,3)}
 /* base: four M4 threads, 75 x 75 mm */
 {const g=k.group(A,0,-m(H/2-.5),0);g.rotation.x=Math.PI/2;for(const x of [-37.5,37.5])for(const z of [D/2-52.8,D/2-127.8]){at(g,turn([[2.6,0],[2.6,.08],[2,.08],[2,.02]],nk(),24),x,z,0);at(g,k.cyl(m(2),m(.06),flat('#040505')),x,z,.04)}P('vesa',g,9,[0,-1,0])}
}
