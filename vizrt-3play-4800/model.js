/* 3Play 4800 models.
   Control panel in millimetres (layout.js, vizrt-shared/replay.js): 12.7 x 11.7 in. The metal sides, their screws and the two bars are measured in the product photos of the same panel.
   Box in inches (vizrt-shared/oldbox.js and oldtc.js): the case and the back of the TriCaster 8000. Compared part by part with the photos of the front and the back of the 3Play 4800. */
function p3Panel(k){
 R3.s=.0225;R3.tilt=4.6;R3.lift=25.5;R3.init={lit:{ch:[1],stop:[0],link:[]},tb:.55,tc:'#12a8e0',tl:1,jog:0};
 R3.shell=({k,T,s,P,O,top,root,F})=>{const {rb,bx,pl,put}=P,MET=k.mat('#83878b',{metalness:.5,roughness:.42}),BK=P.dark('#0c0d0f',.5);
  {const g=new T.Group;put(g,rb(306,268,3,.6,P.dark('#050608',.16),.2),0,134,-3);put(top,g,0,0,0);k.part('plate',g,{...F,at:[-104*s,222*s,0],zoom:12})}
  /* front bar with a rounded top edge, bar at the back, floor */
  {const g=new T.Group,b=rb(306,24,4,1.6,BK,1.2);put(g,b,0,-12.4,-4.2);put(top,g,0,0,0);k.part('front',g,{...F,at:[60*s,-12*s,0],zoom:12})}
  {const b=rb(306,9,3.4,1,BK,.6);put(top,b,0,272.8,-3)}
  /* sides: profile in depth (from the back) and height, standing on the table */
  const Z0=134,prof=[[-Z0-9,0],[-Z0-9,49.6],[-Z0-6.5,50.4],[Z0+17,28.6],[Z0+22,27.4],[Z0+25,23.6],[Z0+25,9.5],[Z0+23.4,7.4],[Z0+16,7.4],[Z0+16,0]];
  for(const x of [-1,1]){const g=new T.Group,sh=new T.Shape;prof.forEach(([z,y],i)=>i?sh.lineTo(-z*s,y*s):sh.moveTo(-z*s,y*s));const m=k.ext(sh,8.2*s,MET,.7*s);m.rotation.y=Math.PI/2;put(g,m,x>0?153.1:-161.3,0,0);
   for(const [z,y] of [[-96,24],[60,16]]){const q=P.cross(2.6);q.rotation.y=x*Math.PI/2;put(g,q,x*161.2,y,z)}
   root.add(g);k.part('sides',g,{at:[x*158*s,38*s,20*s],n:[x*.6,1,.4],zoom:12,az:x*.6,el:.5})}
  const body=pl([[-153,-Z0-8],[153,-Z0-8],[153,Z0+22],[-153,Z0+22]],20,BK,.4);body.rotation.x=Math.PI/2;const w=new T.Group;put(w,body,0,23,0);root.add(w);{const b=bx(306,40,1,BK);put(root,b,0,24,-Z0-7.6)}const fr=bx(306,14,1.2,BK);put(root,fr,0,14,Z0+22)};
 R3.art=(d,x,y,u,font)=>{const g=d.createLinearGradient(x(-153),y(268),x(60),y(60));g.addColorStop(0,'rgba(190,200,205,.13)');g.addColorStop(1,'rgba(190,200,205,.02)');d.fillStyle=g;d.beginPath();d.moveTo(x(-153),y(268));d.lineTo(x(-20),y(268));d.lineTo(x(-153),y(118));d.fill();
  d.fillStyle='rgba(40,72,92,.34)';for(const [a,b,w,h] of R3.zones)d.fillRect(x(a),y(b+h),w*u,h*u);d.fillStyle='#1c6f8f';d.fillRect(x(R3.line[0]),y(R3.line[1])-.25*u,R3.line[2]*u,.5*u);
  for(const [t,a,b,h,c] of R3.txt){font(d,h*u,500);d.fillStyle=c;d.textAlign='left';d.fillText(t,x(a),y(b))}
  d.fillStyle='#f1f4f5';d.textAlign='left';d.font=`700 ${19*u}px Barlow,Arial,sans-serif`;d.fillText('3Play',x(-129),y(224));
  d.fillStyle='#1d9ad6';d.beginPath();d.ellipse(x(92),y(8.6),3.4*u,4.6*u,.2,0,7);d.fill();d.fillStyle='#fff';d.textAlign='center';d.font=`700 ${6*u}px Barlow,Arial`;d.fillText('N',x(92),y(8.2));d.fillRect(x(97),y(12.6),.4*u,8*u);d.textAlign='left';d.font=`600 ${8.2*u}px Barlow,Arial`;d.fillText('NewTek',x(98.6),y(8.2))};
 R3.rear=o=>VZRear3(k,o,-143.4);
 VZReplay(k,R3)}
const p48Box=k=>tcOld4(k,true,{name:'3Play',sub:'3PXD4800',stick:'3Play 4800'});
