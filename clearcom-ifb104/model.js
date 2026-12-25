/* IFB-104, 3D model. 1 unit = 25 mm. 482.6 x 44.5 x 51 mm (manual, specifications). Measured on Clear-Com's own line drawing and photos. */
function buildIFB(k){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,at,turn,shp,rr,circ,ink,line,cs,glow}=L,A=k.scene,W=482.6,H=43.8,D=51;
 const F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;const P=(i,o,z=4,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x});
 const pn=(o={})=>mat('#30383d',{roughness:.62,envMapIntensity:.16,...o}),al=()=>steel('#cdcbc6'),cw=438.6;
 const sl=[];for(const s of [-1,1])for(const t of [-1,1])sl.push(rr(s*234,t*15.6,9.2,6.4,3.2));
 {const p=k.ext(shp(rr(0,0,W,H,.6),sl),m(2.6),pn(),m(.2));p.position.z=-m(2.6);F.add(p);const g=k.group(F,0,0,0);for(const [x,y] of [[-234,15.6],[-234,-15.6],[234,15.6],[234,-15.6]])at(g,k.ext(shp(rr(x,y,10,7.2,3.6),[rr(x,y,9.2,6.4,3.2)]),m(.05),pn(),0),0,0,.02);P('ears',g,10)}
 {const c=k.box(m(cw),m(H-2),m(D-3.2),steel('#d3d1cc'));c.position.z=-m(1.4);const g=k.group(A,0,0,0);g.add(c);k.part('case',g,{n:[0,1,0],zoom:14})}
 /* front print: name slanted, dotted purple block, power light */
 {const g=k.group(F,m(-227.6),m(8.2),0);const o=k.text('IFB-104',{h:m(2.6),color:'#d9dde0',w:600});const w=o.geometry.parameters?.width||1;o.scale.x=m(27)/w;at(g,o,0,0,.1);ink(g,rr(0,-9.4,26.7,13.4,.2),'#2b2340',.06);const d=[];for(let i=0;i<22;i++)for(let j=0;j<11;j++)d.push([(i-10.5)*1.2,-9.4+(j-5)*1.2]);for(const [x,y] of d)ink(g,circ(x,y,.28,6),'#4d3a68',.08);L.txt(g,'Matrix',-1,-6.4,3.6,{color:'#dfe2e4',w:600,z:.12});L.txt(g,'Plus',2.6,-12.4,3.6,{color:'#dfe2e4',w:600,z:.12})}
 {const g=k.group(F,m(-165.6),m(-7.3),0);g.add(turn([[3,.02],[2.9,.2],[2.4,.1]],flat('#0b0e10'),30));const o=turn([[2.4,.1],[2.3,.9],[1.5,1.8],[0,2.1]],mat('#17402a',{roughness:.25}),30);g.add(o);const f=s=>glow(o.material,s.l&&s.l.pwr?'#1fe04a':null,'#17402a',.22);f({});k.screens.push(f);P('pwr',g,3);L.txt(F,'Power',-165.4,-1.6,1.9,{color:'#dfe2e4',w:500})}
 /* rear */
 const X=(r,p)=>r?(p-1973)*.1222+241.3:(p-28)*.1222-241.3,Y=(r,p)=>((r?665:225)-p)*.1222,ik='#26282a';
 {const p=k.box(m(cw),m(H-2),m(1),al());at(B,p,0,0,-.5);for(const s of [-1,1])at(B,k.box(m((W-cw)/2),m(H),m(.1),steel('#b8b6b0')),s*(W+cw)/4,0,-(D-2.8)).visible=false}
 const xl=(i,r,x,ml)=>{const g=k.group(B,m(X(r,x)),m(Y(r,r?651:211)),0);g.add(L.xlr(ml,{w:26.6,h:31.6,cy:-.4,r:2.6}));P(i,g,4)};
 const lab=(r,x,t)=>L.txt(B,t,X(r,x),Y(r,r?806:366),2.7,{color:ik,w:500}),seg=(r,a,b)=>line(B,X(r,a),Y(r,r?808:368),X(r,b),Y(r,r?808:368),.3,ik),div=(r,x)=>line(B,X(r,x),Y(r,r?513:73),X(r,x),Y(r,r?808:368),.3,ik);
 const net=(n,r,x)=>{const g=k.group(B,m(X(r,x)),m(Y(r,r?693:253)),0);g.add(L.rj(0,{w:17.4,h:15.4,d:1.6}));P(`j${n}02`,g,3.4)};
 const sw=(n,r,x)=>{const y=Y(r,r?712:272),g=k.group(B,m(X(r,x)),m(y),0);g.add(k.frame(m(6),m(3.4),m(1),m(.5),m(.2),steel('#b5b3ad')));at(g,k.box(m(5),m(2.4),m(.1),flat('#090a0b')),0,0,.1);const c=k.box(m(2.6),m(2.3),m(2.6),mat('#e4e2da'));at(g,c,0,0,1.2);const f=s=>{c.position.x=m(s['s'+n]?1.2:-1.2)};f({});k.screens.push(f);P('s'+n,g,2.4);
  L.txt(B,'DRY',X(r,x-1),Y(r,(r?677:237)),2.2,{color:ik,w:500});L.txt(B,'WET',X(r,x),Y(r,(r?751:311)),2.2,{color:ik,w:500});const u=(a,b,c1,d)=>line(B,X(r,x+a),Y(r,(r?712:272)+b),X(r,x+c1),Y(r,(r?712:272)+d),.25,ik);u(-24,0,-42,0);u(-42,0,-42,-36);u(-42,-36,-28,-36);u(24,0,37,0);u(37,0,37,38);u(37,38,28,38)};
 xl('j101',0,332);net(1,0,525);sw(1,0,645);xl('j103',0,804,1);xl('j201',0,1102);net(2,0,1296);sw(2,0,1416);xl('j203',0,1575,1);
 /* third group: its first plug is in the left half of the drawing, the rest in the right half */
 xl('j301',0,1877);net(3,1,71);sw(3,1,191);xl('j303',1,350,1);xl('j401',1,654);net(4,1,848);sw(4,1,968);xl('j403',1,1127,1);xl('j1',1,1420);xl('j2',1,1659,1);
 for(const [r,x,t] of [[0,326,'J101'],[0,525,'J102'],[0,802,'J103'],[0,1101,'J201'],[0,1298,'J202'],[0,1575,'J203'],[0,1875,'J301'],[1,70,'J302'],[1,350,'J303'],[1,651,'J401'],[1,843,'J402'],[1,1125,'J403'],[1,1421,'J1'],[1,1659,'J2']])lab(r,x,t);
 for(const [r,a,b] of [[0,228,285],[0,367,482],[0,570,758],[0,848,1060],[0,1142,1254],[0,1342,1530],[0,1617,1834],[1,-3,26],[1,114,304],[1,393,610],[1,692,797],[1,889,1080],[1,1167,1396],[1,1444,1634],[1,1680,1769]])seg(r,a,b);
 line(B,X(0,1915),Y(0,368),X(1,-3),Y(0,368),.3,ik);div(0,954);div(0,1728);div(1,501);div(1,1273);
}
