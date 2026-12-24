// AJA Io 4K, 3D model. Sizes in mm. x and y from the upper left corner of the front or rear, measured in the photos of the manual (p. 1, 10 and 16).
const IO4K_BUILD=k=>{const s=.055,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,HOLE}=P,u=P.u,W=222,D=167,H=40.2,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=y=>H/2-y;
 const FP=[[15.2,2.2,3],[207,2.2,3],[207,30.3,5],[180,36.1,8],[42,36.1,8],[15.2,30.3,5]],F=k.face(root,'left',0,0,u(D/2-8)),R=k.face(root,'right',0,0,u(-D/2+2)),cs=Q.tube(root,D,FP);part('case',cs,{zoom:9});
 const lights=[];
 // ---- front
 put(F,AJA_LOGO(k,P,18.6),X(32.3),Y(11.7),.06);Q.badge(F,'4K',X(190.9),Y(12.7),15.7,3.8,8.8);
 const kn=G();{kn.add(cy(5.1,5.2,P.dk('#0d0e0f',.45),{top:4.95}));put(kn,cy(4.6,.4,P.dk('#1b1c1f',.4)),0,0,5.2);put(kn,P.flat(bx(.75,3.9,.04,P.ink('#c9cbd0'))),0,2.55,5.62)}
 {const g=G();g.add(rg(5.7,5.15,.4,P.dk('#0a0b0c',.4)));g.add(kn);put(F,g,X(37.5),Y(24.6));part('knob',g,{zoom:3.4,press:0})}
 part('phones',put(F,Q.jack(3.5),X(54.4),Y(24.5)),{zoom:3});put(F,Q.ear(3.6),X(54.4),Y(31.9),.05);
 {const g=G(),cx=110.8;put(F,g,X(cx),Y(18.6));[76.2,84.4,96.8,105,116.9,125,137.4,145.3].forEach((x,c)=>Q.col(g,x-cx,[10.3,13.1,16,18.8,21.5,24.3,27].map(y=>18.6-y),2,2,.05,(m,i)=>lights.push([m,'v',c,i])));part('meter',g,{zoom:4.2})}
 {const g=G();[['y',1.4],['g',-1.4]].forEach(([q,y])=>{const m=P.ink('#0b0c0d');put(g,P.flat(rb(2,2,.04,.2,m,0)),0,y,0);lights.push([m,q])});put(F,g,X(179.8),Y(22.8),.05);part('pled',g,{zoom:2.6})}
 // ---- rear, seen from behind
 const rt=(t,x,y,h,o)=>Q.tx(R,t,X(x),Y(y),h,o);
 for(const [x,y] of [[9.6,5.4],[10.3,26.8],[72.1,20.3],[212.1,5.8],[211.4,27.2]])put(R,P.screw(x==72.1?2:2.4,1.1,'#1c1d1f'),X(x),Y(y));put(R,cy(1.2,.05,HOLE),X(54),Y(9.7));
 const bnc=(id,x,y)=>part(id,put(R,P.bnc(15.4,'#161618'),X(x),Y(y)),{zoom:3.2});
 bnc('ltcout',28.2,10.6);bnc('sdi1',45,10.6);bnc('sdi2',62.8,10.6);bnc('mon',97.4,10.6);bnc('ltcin',27.7,27.1);bnc('sdi3',44.8,27.1);bnc('sdi4',62.5,27.1);
 rt('LTC OUT',13.9,11.8,2,{w:10.4});rt('LTC IN',15.4,18.9,2,{w:8});rt('REF IN',15.4,21.2,2,{w:8});rt('1',52.3,17.6,2);rt('2',56.7,17.6,2);rt('SDI',54.4,20.9,2,{w:3.9});rt('3',52.6,34.1,2);rt('4',56.5,34.1,2);rt('AUDIO',80.9,3.8,2,{w:7.6});rt('MONITOR',81.1,6.4,2,{w:11.2});rt('SDI MONITOR',97,20.3,2,{w:16.4});
 {const g=G();put(g,P.rca('#b9b9b7'),0,7,0);put(g,P.rca('#8c1a24'),0,-7,0);part('rca',put(R,g,X(80.9),Y(21.2)),{zoom:3.4})}
 const hd=()=>{const g=G(),o=P.hdmi();o.rotation.z=Math.PI;g.add(o);return g};
 part('hdmiout',put(R,hd(),X(116.1),Y(10.6)),{zoom:3});part('hdmiin',put(R,hd(),X(136.7),Y(10.6)),{zoom:3});rt('HDMI OUT',116,16.2,2,{w:12.5});rt('HDMI IN',136.1,16.2,2,{w:9.9});
 part('tb1',put(R,Q.mdp(),X(156.2),Y(10.5)),{zoom:2.8});part('tb2',put(R,Q.mdp(),X(175.2),Y(10.5)),{zoom:2.8});put(R,AJA_BOLT(P,5),X(165.6),Y(9.8),.05);
 put(R,AJA_LOGO(k,P,18.5,{c:'#f4f5f6'}),X(154.8),Y(18.9),.06);Q.badge(R,'4K',X(175),Y(18.7),15.2,3.6,8.5);
 const ds=(n,w,p)=>{const g=G(),o=P.dsub(n,w,p,0,1);o.rotation.z=Math.PI;g.add(o);return g};
 rt('AUDIO OUT',120.2,23.6,2,{w:13.9});part('audio',put(R,ds(25,38.6,23.4),X(119.4),Y(29.7)),{zoom:4});part('rs422',put(R,ds(9,16.8,12.9),X(165),Y(29.7)),{zoom:3});rt('RS-422',165,36.2,2,{w:8.3});
 rt('POWER 12V',197.4,3.8,2,{w:15});part('power',put(R,Q.xlr([[-5.4,-.2],[3.6,1],[-3,-4],[1.4,-3.2]],12,{key:[-2.6,5.4],t:3}),X(196.8),Y(18.4)),{zoom:3.4});
 Q.run(root,lights,kn);P.backlight(root);return root};
