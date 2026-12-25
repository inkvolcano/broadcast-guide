/* A 9000, AD 9000 and AB 9000. Outside sizes from the specifications (H x W x D): A 9000 250 x 165 x 23, AD 9000 329 x 322 x 23, AB 9000 80 x 64 x 24 mm.
   The outline comes from Sennheiser's product photos (outline.js), the underside from the drawing on PDF page 22 of the manual. */
function buildA9(k,id){
 const U=.02,N=SN(k,U),T=k.T,g=k.group(null,0,0,0);g.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.8,metalness:.1,envMapIntensity:.3,...o}),blk=M('#1d1f20'),pan=M('#17191a',{roughness:.88}),met=M('#c3c7c9',{metalness:.7,roughness:.3,envMapIntensity:.9}),w='#c9cdcf';
 const is=id||'ad',D=is=='ab'?24:23,Z0=is=='ab'?2.2:3;
 /* booster: widths measured in the photo of the AB 9000 */
 const WY=[[0,57.6],[.6,58.6],[10,60.2],[21,61.9],[35,63.1],[50,63.6],[70,64],[78.6,64],[80,62.6]],wid=t=>{for(let i=1;i<WY.length;i++)if(t<=WY[i][0]){const [a,b]=[WY[i-1],WY[i]];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])}return 64};
 const B=k.group(g,0,0,0);
 {const H=D-Z0,R=9.5,prof=[];for(let i=0;i<=1;i++)prof.push([-1,i*(H-R)/1,0]);for(let i=1;i<=10;i++){const a=Math.PI-i*Math.PI/20;prof.push([-1,H-R+R*Math.sin(a),1+Math.cos(a)])}
  const n=56,front=[];for(let i=1;i<n;i++)front.push(i/n);
  const P=[],row=[];const ys=[];for(let j=0;j<=64;j++)ys.push(j<4?j*.35:1.05+(80-1.05)*(j-3)/61);
  for(const t of ys){const W=wid(t)/2,r=[];for(const p of prof)r.push([-W+p[2]*R,p[1]]);for(const f of front)r.push([-W+R+(2*W-2*R)*f,H]);for(const p of [...prof].reverse())r.push([W-p[2]*R,p[1]]);
   for(const q of r){if(q[1]>H-.01){const rr=7.6*Math.pow(Math.max(0,1-t/27),.75),s=rr*rr-q[0]*q[0];if(s>0)q[1]-=Math.sqrt(s)*.95}
    if(t<.6)q[1]=Math.max(0,q[1]-(.6-t)*.8);if(t>79.4)q[1]=Math.max(0,q[1]-(t-79.4)*.9)}
   row.push(r)}
  const c=row[0].length;row.forEach((r,j)=>r.forEach(q=>P.push(q[0],40-ys[j],Z0+q[1])));const I=[];for(let j=0;j<row.length-1;j++)for(let i=0;i<c-1;i++){const a=j*c+i;I.push(a,a+c,a+1,a+1,a+c,a+c+1)}
  const geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals();const m=blk.clone();m.side=T.DoubleSide;const me=new T.Mesh(geo,m);me.castShadow=true;
  const o=new T.Group;o.add(me);for(const [r,y,f] of [[row[0],40,1],[row[row.length-1],-40,-1]]){const s=k.ext(k.shape(r.map(q=>[q[0],q[1]])),.1,blk,0);const h=k.group(o,0,y-f*.05,Z0);h.rotation.x=Math.PI/2;h.add(s)}
  if(is=='ab'){const s=k.ext(k.shape([[-28.8,40],[28.8,40],[30,30],[31.5,10],[32,-10],[32,-40],[-32,-40],[-32,-10],[-31.5,10],[-30,30]]),Z0-.3,blk,.4);o.add(s)}
  B.add(o);k.part('booster',o,{zoom:7,n:[0,0,1]})}
 /* top and bottom: local x to the right as seen from the front, local y towards the front */
 const F=(y,down)=>{const f=k.group(B,0,y,0);f.rotation.x=down?Math.PI/2:-Math.PI/2;if(!down)f.scale.y=1;return f},bot=F(-40,1),top=F(40,0);
 const zb=z=>D-z,bp=(o,x,z,h=0)=>k.put(bot,o,x,zb(z),h);
 const nn=()=>{const o=new T.Group;o.add(k.cyl(8,.5,met));k.put(o,k.cyl(7.4,8.6,met),0,0,.3);k.put(o,k.ring(7,5.6,15.4,met),0,0,.3);for(let i=0;i<5;i++)k.put(o,k.ring(7.4,6.9,.55,met),0,0,9.8+i*1.05);k.put(o,k.cyl(5.7,.3,'#101010'),0,0,8.7);k.put(o,k.cyl(2.9,5,'#e6e3da'),0,0,8.8);k.put(o,k.ring(1.6,.85,6,M('#d9b45a',{metalness:.6})),0,0,8.8);return o};
 {const o=nn();bp(o,-22.3,10.5);k.part('out',o,{zoom:4,n:[0,0,1]})}
 {const o=new T.Group;o.add(k.ring(8.3,7.2,.7,met));for(let i=0;i<4;i++)k.put(o,k.ring(7.2,5.6,.3,met),0,0,.1);k.put(o,k.ring(5.7,4.9,.6,met),0,0,.1);k.put(o,k.cyl(4.9,.15,'#070707'),0,0,.1);for(const s of [1,-1]){const b=k.box(3.4,2.4,.2,'#0b0b0b');b.rotation.z=.6;k.put(o,b,s*6.4*Math.cos(.6),s*6.4*Math.sin(.6),.75)}bp(o,22.4,10.5);k.part('stand',o,{zoom:4,n:[0,0,1]})}
 const tx=(f,t,x,z,h)=>N.t(f,t,x,f==bot?zb(z):0,.15,h,{color:w});
 tx(bot,'RF out',-10,3.2,2);tx(bot,'Com',-9.9,11,2);tx(bot,'on',-10.2,17.2,1.9);tx(bot,'Filter',.2,7.6,2);tx(bot,'1',-3.6,17.6,1.9);tx(bot,'3',-3.8,12.2,1.9);tx(bot,'6',3.4,12.2,1.9);tx(bot,'8',3.4,17.6,1.9);
 {const o=new T.Group;o.add(k.ring(3,2.7,.2,M('#0a0a0a')));k.put(o,k.cyl(2.7,.5,M('#090909')),0,0,0);const a=k.group(o,0,0,.5);a.rotation.z=Math.PI+.55;a.add(k.ext(k.shape([[-2,-.45],[.7,-.45],[.7,-1.1],[2.1,0],[.7,1.1],[.7,.45],[-2,.45]]),.15,k.mat('#d9dddf'),0));for(const [x,y] of [[-4,0],[4,0]])k.put(o,k.box(1.8,.25,.1,w),x,y,.1);for(const e of [1,-1]){const l=k.box(.25,1.8,.1,w);l.rotation.z=-e*.3;k.put(o,l,e*1.2,3.9,.1)}bp(o,0,15.3);k.part('filter',o,{zoom:2.2,n:[0,0,1]})}
 /* lights at both ends */
 const col={blue:'#2f8dff',green:'#35d04c',red:'#ff3b2a',white:'#ffffff'};
 const lamp=(f,x,y,pid)=>{const o=new T.Group;o.add(k.cyl(1.25,.3,M('#0d0d0d')));for(const c in col){const m=new T.MeshBasicMaterial;m.color.set(col[c]).convertSRGBToLinear();const b=new T.Mesh(new T.SphereGeometry(1.15,16,10),m);b.position.z=.35;const h=new T.Group;h.add(b);o.add(h);k.extra('led-'+c,h)}k.put(f,o,x,y,0);k.part(pid,o,{zoom:2.4,n:[0,0,1]})};
 lamp(bot,-9.9,zb(14.4),'led2');
 /* the top face: y of this frame points to the back */
 const tz=z=>-z;lamp(top,16.3,tz(12.5),'led');
 {const t=(s,x,z,h)=>{const q=k.text(s,{h,w:600,color:w});q.rotation.z=Math.PI;k.put(top,q,x,tz(z),.15)};t('Digital 9000',-18.5,12.5,1.7);t('Com',16.3,9.4,1.8);t('on',16.3,15.6,1.7);if(is=='ab')t('RF in',10.4,6,1.8)}
 if(is=='ab'){const o=nn();k.put(top,o,0,tz(13.8),0);k.part('in',o,{zoom:4,n:[0,0,1]})}else k.put(top,k.cyl(7.2,.3,M('#141617')),0,tz(12.6),0);
 /* antenna panels */
 const hole=(s,x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,Math.PI*2,true);s.holes.push(p)},holeRing=(x,y)=>{const o=new T.Group;o.add(k.ring(3.4,2.3,.25,M('#2a2d2f')));k.put(o,k.ring(3.4,2.3,.25,M('#2a2d2f')),0,0,-3.3);k.put(g,o,x,y,3.05);k.part('hole',o,{zoom:4,n:[0,0,1]})};
 if(is=='ad'){const sx=322/383,sy=329/387,X=x=>(x-284.5)*sx,Y=y=>(291.5-y)*sy;const s=k.shape(AD_OUT.map(([x,y])=>[X(x),Y(y)]));hole(s,X(351.3),Y(473.7),2.4);const o=new T.Group;o.add(k.ext(s,3,pan,.4));
  for(const [x,a,b] of [[131.3,228,288],[174.5,209.5,288],[227,186.5,288],[290.8,158.5,288],[369.7,119.5,298],[112.4,295,358],[151.3,308.5,375],[198.7,308.5,396.8],[257,308.5,422.6],[327,308.5,455.8]])k.put(o,k.box(.9,(b-a)*sy,.25,M('#222527')),X(x),Y((a+b)/2),3.05);
  N.t(o,'Digital 9000',X(245.5),Y(342),3.1,11.5,{color:'#aeb3b5'});g.add(o);k.part('panel',o,{zoom:22,n:[0,0,1]});holeRing(X(351.3),Y(473.7));B.position.set(X(475)-32,Y(373)+40,0)}
 if(is=='a'){const sx=165/249,sy=250/363,X=x=>(x-304.5)*sx,Y=y=>(306.5-y)*sy;const s=k.shape(A_OUT.map(([x,y])=>[X(x),Y(y)]));hole(s,X(360.5),Y(466),2.4);const o=new T.Group;o.add(k.ext(s,3,pan,.4));N.t(o,'Digital 9000',X(302),Y(239),3.1,7,{color:'#aeb3b5'});g.add(o);k.part('panel',o,{zoom:17,n:[0,0,1]});holeRing(X(360.5),Y(466));B.position.set(X(303.5),Y(488)+40,0)}
 if(is=='ab'){B.scale.set(1,1,1)}
 return g}
