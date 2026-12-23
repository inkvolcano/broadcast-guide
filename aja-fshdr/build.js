// AJA FS-HDR, 3D model. The case is shared with the FS4: ../aja-shared/fs1ru.js. The name on the front and the dark label on the back follow the photos on p. 18 and 25 of the manual.
const build=k=>FS1RU(k,{name:'FS-HDR',badge:(f,TX,P,x,y,back)=>{
 const cx=back?1097:244,cy=back?299.5:267,h=back?6.2:5.6,z=back?.35:.12,sx=X=>x(cx+X)-x(cx);
 if(back)P.put(f,P.rb(27.3,28.2,.3,.3,P.paint('#2b2c30',.7),.05),x(1097),y(275.5),0);
 const put=(t,w,X,W)=>{const m=TX(t,{h,color:'#f2f4f5',w}),b=new THREE.Box3().setFromObject(m),q=b.max.x-b.min.x;m.scale.x=P.u(W)/q;P.put(f,m,x(cx)+X,y(cy),z)};
 const q=back?.92:1;put('FS',700,-9*q,8.4*q);put('HDR',400,7*q,14.2*q);P.put(f,P.flat(P.bx(.28,8.3*q,.03,P.ink('#f2f4f5'))),x(cx)-2.7*q,y(cy),z)}});
