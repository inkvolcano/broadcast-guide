/* The Web Presenter uses the Teranex Mini housing (blackmagic-shared/tmini.js). Here: the parts that housing does not have. */
{
const flaps=window.WP_FLAPS=[];
WP_MODEL.rear=({k,b,PR,s,io,part,put})=>{const T=THREE;
 {const g=b.iecf(179,198,1);put(g,117,128.5);part('power',g)}
 /* USB type B: metal frame, square opening with two cut corners, tongue with four contacts */
 {const g=new T.Group,steel=k.mat('#b9bab2',{metalness:.7,roughness:.4,envMapIntensity:.6}),P=a=>a.map(([x,y])=>[x*s,y*s]),o=k.shape(P([[-35,-32],[35,-32],[35,32],[-35,32]])),h=new T.Path;P([[-27,-23],[-27,14],[-16,25],[16,25],[27,14],[27,-23]]).forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));h.closePath();o.holes.push(h);
  k.put(g,k.box(75*s,70*s,.4*s,b.black()),0,-1*s,.1*s);k.put(g,k.ext(o,5*s,steel,.4*s),0,0,.4*s);k.put(g,k.box(32*s,19*s,3*s,b.body('#3a4044')),0,-1*s,2*s);for(const x of [-7,7])for(const y of [-11,9])k.put(g,k.box(5*s,2.4*s,3*s,b.gold?b.gold():k.mat('#d6a949',{metalness:.8,roughness:.35})),x*s,(y-1+(y>0?1.5:-.5))*s,2.2*s);put(g,263,78.5);part('usbb',g)}
 {const x=io.xlrf(3,1);put(x,735.5,140);part('xlr',x)}
 k.put; put(k.mesh(new T.CircleGeometry(5.6*s,20),b.black()),315,228,-2.6)};
window.WP_BUILD=TMINI_BUILD(WP_MODEL,flaps);
}
