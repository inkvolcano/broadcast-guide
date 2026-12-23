/* 3D models. MultiView 16: pixels of the size drawing, x from the left, y from the top, z behind the front of the rack ears. The other two use the shared cases. */
window.MV_BUILD=(m,flaps)=>m.N==16?MV16(m):m.badge?TMINI_BUILD({...m,lcd:(x,w,h,L)=>MV_LCD(x,w,h,L||{home:1,fmt:'2160p25',audio:1,grid:2})},flaps):CONV(m);
const MV16=m=>k=>{
 const T=THREE,W=1324,H=121.3,s=11/W,K=2.7435,b=BM(k,s),C=b.io(K),root=k.group(null,0,0,0),D=371.5,zF=D/2,F=k.group(k.face(root,'left',0,0,0),0,0,zF*s),R=k.group(k.face(root,'right',0,0,0),0,0,(D-zF)*s),P=(x,y)=>[(x-W/2)*s,(H/2-y)*s];
 const col='#2a3235',ink='#eef1f1',bulge=6.5,Z=y=>bulge*(1-Math.pow(Math.abs(y-H/2)/(H/2),2.4)),tilt=y=>-Math.atan((Z(y-2)-Z(y+2))/4),keys={};
 const at=(o,x,y,id,z=0,p={})=>{b.put(F,o,P(x,y),z);if(id)k.part(id,o,{zoom:4,...p});return o},ra=(o,x,y,id,z=0)=>{b.put(R,o,P(x,y),z);if(id)k.part(id,o,{zoom:4});return o};
 b.rack(F,P,W,H,[16.8,104.8],col,{d:7,z:-7});k.put(root,k.box(1170*s,(H-.8)*s,(D-9)*s,b.body('#4a4f52')),0,0,0);
 F.add(b.skin({W,H,bulge,d:0,off:bulge,out:{y1:.3,y2:H-.3,L:()=>69,R:()=>1255},c:col}));
 /* printed name */
 {const g=k.group(F,0,0,0);let x=102.3;for(const [t,c,w] of [['Blackmagic MultiView',ink,600],['16','#c9d0d2',500]]){const q=k.text(t,{h:23*s,color:c,align:'left',w}),n=t=='16'?[309,331.5]:[102.3,304];q.scale.x=(n[1]-n[0])*s/q.geometry.parameters.width;b.put(g,q,P(n[0],60.5),Z(60.5)+.5)}}
 /* 21 keys */
 const cx=[581.4,624,666,708,750.5,792.5,834.5],ry=[27.4,60.7,94],nm=[['1','2','3'],['4','5','6'],['7','8','9'],['10','11','12'],['13','14','15'],['16','SOLO','SET'],['SRC','VIEW','MENU']];
 const nums=new T.Group;for(let i=0;i<7;i++)for(let j=0;j<3;j++){const t=nm[i][j],g=new T.Group,mt=new T.MeshBasicMaterial({color:'#8e989b',toneMapped:false});g.add(k.rbox(38*s,28.4*s,1*s,4.4*s,b.body('#1b1f21'),.2*s));const cap=k.rbox(35.4*s,25.8*s,4.4*s,3.6*s,mt,1.2*s);cap.userData.ink=1;k.put(g,cap,0,0,.4*s);k.put(g,k.text(t,{h:7.4*s,color:'#16191b',w:700}),0,0,6.3*s);g.rotation.x=-tilt(ry[j]);keys[t]=mt;
  if(/^\d/.test(t)){b.put(nums,g,P(cx[i],ry[j]),Z(ry[j])-.6)}else at(g,cx[i],ry[j],t.toLowerCase(),Z(ry[j])-.6,{press:1})}
 F.add(nums);k.part('nums',nums,{zoom:3.2});
 const show=st=>{const l=st?.lit||[];for(const t in keys)keys[t].color.set(l.includes(t)?'#ffffff':'#8e989b').convertSRGBToLinear()};k.screens.push(show);show();
 /* display, knob */
 {const g=new T.Group;g.add(k.rbox(130.6*s,98.8*s,2*s,4*s,b.black(),.3*s));k.put(g,k.screen(128*s,96.4*s,960,(c,w,h,st)=>MV_LCD(c,w,h,st?.lcd)),0,0,2.6*s);at(g,942,60.7,'lcd',bulge-1.6,{zoom:3.6})}
 {const g=b.spin(22.6,26);at(g,1057.9,60.6,'knob',bulge-.6,{turn:1})}
 /* rear plate, set in a dark lip */
 b.line(R,P,[[78,3.4],[1246,3.4]],'#15181a',2);for(const x of [78,1246])b.line(R,P,[[x,3.4],[x,118]],'#15181a',2);
 const lb=(t,x,y,h=5.6,al)=>b.text(R,t,P(x,y),h,{c:'#e4e8e8',z:.5,align:al}),ln='#c9cdcd';
 ra(b.iecf(82,93.2,1),131.9,59.9,'ac');k.put(R,b.hole(3),...P(179.3,46.4),.2*s);
 ra(b.bncs([[0,0]],1),200.5,31.6,'ref');lb('REF IN',203,57.6);
 {/* six pin RJ11 socket, all black */const g=new T.Group,o=k.shape([[-16.5,-16.5],[16.5,-16.5],[16.5,16.5],[-16.5,16.5]].map(p=>p.map(v=>v*s))),h=new T.Path;[[-12,-14],[12,-14],[12,5.5],[7.4,5.5],[7.4,10],[4,10],[4,13.6],[-4,13.6],[-4,10],[-7.4,10],[-7.4,5.5],[-12,5.5]].forEach(([x,y],i)=>i?h.lineTo(x*s,y*s):h.moveTo(x*s,y*s));h.closePath();o.holes.push(h);g.add(k.ext(o,5*s,b.body('#0d0f10'),.4*s));k.put(g,k.box(30*s,30*s,.4*s,b.black()),0,0,.4*s);g.add(b.merge([...Array(6)].map((_,i)=>[b.bx(1,7,1.2),(i-2.5)*3*s,-9.6*s,1*s]),k.mat('#e3b34a',{metalness:.8,roughness:.3})));ra(g,243.6,34.2,'rs422',.2);lb('RS-422',243.6,57.6);lb('CNTRL',243.6,63.4)}
 ra(b.rj45(50.5,32),203,84,'eth');lb('ETHERNET',203,108);ra(C.usbm(),245.8,94,'usb',.3);lb('USB',245.8,108);
 const lo=new T.Group,inn=new T.Group,X=i=>281.8+48.95*i,pt=y=>[...Array(16)].map((_,i)=>P(X(i),y));lo.add(b.bncs(pt(31.6),1));inn.add(b.bncs(pt(80.8),1));R.add(lo,inn);k.part('loop',lo,{zoom:2.4});k.part('in',inn,{zoom:2.4});
 for(let i=0;i<16;i++){b.line(R,P,[[X(i)+1,51],[X(i)+1,61]],ln,.9);b.line(R,P,[[X(i)+1,56.4],[X(i)+12,56.4]],ln,.9);lb(''+(i+1),X(i)+17,56.6,5.6)}
 b.bracket(R,P,X(0)+1,X(15)+1,107.5,'SD/HD/3G/6G-SDI IN',{h:5.8,at:649,end:6});lb('LOOP OUT',1058,32.7);lb('IN',1048.5,81);
 ra(C.hdmi(),1090.3,88.2,'hdmi',.3);lb('HDMI OUT',1090.3,107.4);
 for(const [x,id,t] of [[1165.7,'out6g','6G-SDI OUT'],[1214.8,'outhd','HD-SDI OUT']]){const g=new T.Group;g.add(b.bncs([P(x,31.6),P(x,80.8)],1));R.add(g);k.part(id,g,{zoom:4});b.line(R,P,[[x-2,51],[x-2,61]],ln,.9);lb(t,x-2,107.4)}
 /* sides: x = pixels behind the front of the ears */
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,585*s),q=(o,x,y,z=.3)=>b.put(g,o,[(zF-x)*s*n,(H/2-y)*s],z);
  const z=8,cv=document.createElement('canvas');cv.width=148*z;cv.height=78*z;const c=cv.getContext('2d');c.fillStyle='#020303';for(let r=0;r<11;r++)for(let i=0;i<(r%2?17:18);i++){c.beginPath();c.arc((4+i*8.2+(r%2)*4.1)*z,(4+r*7.05)*z,2.7*z,0,7);c.fill()}const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;q(new T.Mesh(new T.PlaneGeometry(148*s,78*s),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false})),189.6,62.2);
  for(const x of [26.7,328.7])q(b.screw(8.6,1,'#1b1e20'),x,102.5)}
};
