/* Ross Ultritouch 3D models. Inches; 1 inch = UT_S units. x right, y up, z to you when you face the screen.
   Front and connector side: Ross's outline drawings in the Ultritouch brochure (p. 3). Back: the photos on Ross's product page
   and figures 4 to 8 of the User Guide. Overall size: the specification tables of the User Guide. */
const UT_S=.5;
const UT_M={
 /* W, H = with and without ears; D = depth; S = depth of the raised part at the back; B = its width */
 hr:{H:3.48,D:2.5,S:1.52,win:[.52,.37,16.53,2.74],scr:[.66,.53,16.26,2.43],hooks:[[2.7,.67],[2.7,1.71],[2.7,2.69]],con:[.35,.91,1.42,1.8,2.35,2.9],cx:1,ss:[[.7,3],[1.22,2],[1.74,2],[2.28,3],[2.8,3]],tx:['PWR 1: 15V 4A','PWR 2: 15V 4A','HDMI','USB','ENET 1','ENET 2'],vents:[6.27,33,[.43,.94,2.54,3.04]],plate:[.75,.14,5.1,3.2],sc:[.29,3.2]},
 u2:{H:3.48,D:2.475,S:1.52,win:[.36,.37,16.53,2.74],scr:[.49,.53,16.26,2.43],spk:[17.14,.38,2.76,.077],hooks:[[3.2,.58],[2.75,1.36],[3.2,2.13],[2.75,2.9]],con:[.35,.91,1.42,1.8,2.35,2.9],cx:1,ss:[[.7,3],[1.22,2],[1.74,2],[2.28,3],[2.8,3]],tx:['PWR 1: 15V @ 4A','PWR 2: 15V @ 4A','HDMI','USB 2.0','ENET 1 (Gb)','ENET 2 (Gb)'],vents:[6.27,33,[.43,.94,2.54,3.04]],plate:[.75,.14,5.1,3.2],sc:[.29,3.2]},
 u4:{H:6.98,D:2.575,S:1.48,win:[.36,.45,16.53,6.06],scr:[.49,.61,16.26,5.75],spk:[17.15,.56,3.13,.12],hooks:[[2.7,1.64],[2.7,2.67],[2.7,3.69]],con:[1.33,1.9,2.41,2.8,3.35,3.93],cx:1.06,ss:[[1.68,3],[2.2,2],[2.74,2],[3.26,3],[3.79,3]],tx:['PWR 1: 15V 4A','PWR 2: 15V 4A','HDMI','USB','ENET 1','ENET 2'],vents:[5.68,35,[.44,.89,6.06,6.52]],plate:[.73,.3,4.78,6.4],sc:[.31,3.5,6.67],phones:4.84,usbf:5.45,vesa:[5.87,10.97,1.97,4.76]}};
function utBuild(k,id){
 const T=k.T,M=UT_M[id],{H,D,S}=M,W=17.57,B=13.45,F=D-S,X0=-W/2,mats={};
 const P=c=>mats[c]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:0x060606,shininess:10});q.color.convertSRGBToLinear();return q})();
 const BODY=P('#1c1d20'),PAN=P('#131416'),BLK=P('#060707'),MET=k.mat('#b4babd',{metalness:.8,roughness:.3}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3});
 const R=new T.Group;R.scale.setScalar(UT_S);k.scene.add(R);const O=k.put(R,new T.Group,0,H/2,0),Y=y=>H/2-y;
 const box=(p,w,h,d,m,x,y,z)=>k.put(p,k.box(w,h,d,m),x,y,z);
 const screw=(p,x,y,z=0,r=.09)=>{k.put(p,k.cyl(r,.025,MET),x,y,z);box(p,r*1.1,.022,.008,BLK,x,y,z+.026);box(p,.022,r*1.1,.008,BLK,x,y,z+.026)};
 /* ---- body: front part over the full width, deeper part on the right side of the device ---- */
 const body=new T.Group;box(body,W,H,F-.09,BODY,0,0,-(F+.09)/2);box(body,B,H,S,BODY,W/2-B/2,0,-F-S/2);O.add(body);k.part('body',body,{at:[2,H/2,-1],n:[0,1,.4],zoom:9});
 /* front plate with the window */
 const [wx,wy,ww,wh]=M.win,[sx,sy,sw,sh]=M.scr,fp=new T.Shape,hole=(x,y,w,h,r)=>{const p=new T.Path;p.moveTo(x+r,y);p.lineTo(x+w-r,y);p.absarc(x+w-r,y+r,r,-Math.PI/2,0);p.lineTo(x+w,y+h-r);p.absarc(x+w-r,y+h-r,r,0,Math.PI/2);p.lineTo(x+r,y+h);p.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);p.lineTo(x,y+r);p.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return p};
 fp.moveTo(X0,-H/2);fp.lineTo(-X0,-H/2);fp.lineTo(-X0,H/2);fp.lineTo(X0,H/2);fp.closePath();fp.holes.push(hole(X0+wx,Y(wy+wh),ww,wh,.1));
 const front=new T.Group;k.put(front,k.mesh(new T.ExtrudeGeometry(fp,{depth:.09,bevelEnabled:false}),PAN),0,0,-.09);box(front,ww,wh,.02,BLK,X0+wx+ww/2,Y(wy+wh/2),-.075);O.add(front);k.part('front',front,{at:[-W/2+1.2,H/2-.2,0],zoom:9});
 k.put(front,k.text('Ultritouch'+(id=='hr'?' HR':''),{h:.2,align:'left'}),X0+.14,Y(.22),.004);
 /* touchscreen: what the menu copy shows, or the picture in the guide */
 const scr=k.screen(sw,sh,id=='u4'?1366:1920,(c,a,b,s)=>utPaint(c,a,b,id=='u4'?'four':s.page&&UT_PAGES[s.page]?.touch?s.page:'info2',s.st));
 k.part('home',k.put(O,scr,X0+sx+sw/2,Y(sy+sh/2),-.05),{at:[sw*.05,0,0],zoom:9});
 /* touch areas of the five toolbar buttons, just in front of the picture */
 const tb=id=='u4'?[.062,[0,.123,.247,.36,.463,.57]]:[.0588,[0,.2,.4,.6,.8,1]];['t-db','t-dev','t-file','t-win','t-lock'].forEach((i,n)=>{const y0=tb[1][n]*sh,y1=tb[1][n+1]*sh,m=k.mesh(new T.PlaneGeometry(tb[0]*sw,y1-y0-.02),new T.MeshBasicMaterial({transparent:true,opacity:.001,depthWrite:false,color:'#ffffff'}));m.castShadow=m.receiveShadow=false;k.part(i,k.put(O,m,X0+sx+tb[0]*sw/2,Y(sy+(y0+y1)/2),-.04),{zoom:3.2})});
 /* speaker holes */
 if(M.spk){const [x,y,h,r]=M.spk,g=new T.Group,st=id=='u4'?.125:.1,q=[],rows=Math.floor(h/(st*.866));for(let j=0;j<=rows;j++)for(let i=0;i<4-(j%2);i++)q.push([x+(i+(j%2)/2)*st,Y(y+j*st*.866)]);const ge=new T.CylinderGeometry(st*.36,st*.36,.01,10);ge.rotateX(Math.PI/2);const im=new T.InstancedMesh(ge,BLK,q.length),m4=new T.Matrix4;q.forEach((p,i)=>im.setMatrixAt(i,m4.makeTranslation(X0+p[0],p[1],.002)));g.add(im);O.add(g);k.part('speaker',g,{at:[X0+x+.15,Y(y+h/2),0],zoom:3.4})}
 if(M.phones){const g=new T.Group;g.add(k.ring(.12,.065,.02,MET));g.add(k.cyl(.065,.006,BLK));k.part('phones',k.put(O,g,X0+17.4,Y(M.phones),0),{zoom:2.6});
  const ic=new T.Group;k.put(ic,k.mesh(new T.TorusGeometry(.055,.012,8,20,Math.PI),k.mat('#e9eceb')),0,0,0);for(const s of [-1,1])box(ic,.03,.06,.012,k.mat('#e9eceb'),s*.055,-.02,0);k.put(O,ic,X0+17.06,Y(M.phones),.006);
  const u=new T.Group;box(u,.24,.54,.012,MET,0,0,.006);box(u,.19,.49,.012,BLK,0,0,.01);box(u,.06,.42,.02,P('#2a6fc0'),-.04,0,.012);k.part('usb-front',k.put(O,u,X0+17.36,Y(M.usbf),0),{zoom:2.6});k.put(O,k.text('USB',{h:.1}),X0+17.06,Y(M.usbf),.004)}
 /* ---- ears ---- */
 const ears=new T.Group;for(const s of [-1,1]){const p=k.shape([[0,-H/2],[.7,-H/2],[.7,H/2],[0,H/2]]);for(const y of [H/2-.23,-H/2+.23]){const h=new T.Path;h.absarc(.33,y,.13,Math.PI/2,Math.PI*1.5);h.absarc(.45,y,.13,-Math.PI/2,Math.PI/2);p.holes.push(h)}const m=k.mesh(new T.ExtrudeGeometry(p,{depth:.07,bevelEnabled:false,curveSegments:10}),BODY);m.material=m.material.clone();m.material.side=T.DoubleSide;k.put(ears,m,s*W/2,0,-.12);if(s<0)m.scale.x=-1}
 O.add(ears);k.part('ears',ears,{at:[W/2+.35,0,-.05],zoom:6});if(id=='u4')k.extra('vesa',ears,true);
 /* ---- screws in the sides and in the top ---- */
 const sL=k.put(O,new T.Group,X0,0,0),sR=k.put(O,new T.Group,W/2,0,0);sL.rotation.y=-Math.PI/2;sR.rotation.y=Math.PI/2;for(const y of M.sc)screw(sL,-F+.13,Y(y));
 const tp=k.put(O,new T.Group,0,H/2,0);tp.rotation.x=-Math.PI/2;for(const [x,y] of [[-7.6,.75],[-3.9,2],[-1.6,2],[2.6,2],[7.4,2]])screw(tp,x,y,-.012,.08);
 /* ---- back, seen from behind; x from the right side of the device ---- */
 const bk=k.put(O,new T.Group,W/2,0,-D);bk.rotation.y=Math.PI;
 {const [x,y,w,h]=M.plate,g=new T.Group;k.put(g,k.rbox(w,h,.03,.08,P('#202226'),.008),x+w/2,Y(y+h/2),0);for(const a of [x+.17,x+w-.17])for(const b of [y+.22,y+h-.22])screw(g,a,Y(b),.03);bk.add(g);k.part('plate',g,{at:[x+w/2,Y(y+h/2),.05]})}
 {const [x,n,rows]=M.vents,q=[],g=new T.Group;rows.forEach((y,j)=>{for(let i=0;i<n;i++){if(id!='u4'&&(j==0||j==3)&&(i==3||i==4||i==28||i==29))continue;q.push([x+i*.15,Y(y)])}});const im=new T.InstancedMesh(new T.BoxGeometry(.055,.37,.01),BLK,q.length),m4=new T.Matrix4;q.forEach((p,i)=>im.setMatrixAt(i,m4.makeTranslation(p[0],p[1],.003)));g.add(im);
  if(id!='u4')for(const j of [0,3])for(const i of [3.5,28.5])screw(g,x+i*.15,Y(rows[j]),0,.05);bk.add(g);k.part('vents',g,{at:[x+2.4,Y(rows[0]),0]})}
 if(id!='u4'){const g=new T.Group;box(g,3.07,1.03,.01,P('#f0f1f1'),7.77,Y(1.74),.005);box(g,1.44,.67,.01,P('#f0f1f1'),10.33,Y(1.74),.005);bk.add(g);k.part('label',g,{at:[8,Y(1.74),0]})}
 M.tx.forEach((t,n)=>k.put(bk,k.text(t,{h:.13,align:'right'}),B-.12,Y(M.con[n]),.004));
 if(M.vesa){const [a,b,c,d]=M.vesa,g=new T.Group;for(const x of [a,b])for(const y of [c,d]){k.put(g,k.ring(.16,.12,.004,P('#f0f1f1')),x,Y(y),0);k.put(g,k.cyl(.11,.006,MET),x,Y(y),0);k.put(g,k.cyl(.055,.009,BLK),x,Y(y),0)}bk.add(g);k.part('vesa-h',g,{at:[a,Y(c),0]});for(const x of [6.2,10.16])for(const y of [1.25,3.83])k.put(bk,k.cyl(.08,.01,MET,{seg:6}),x,Y(y),0);
  const pl=new T.Group;k.put(pl,k.plate([[-2.72,-2.27],[2.72,-2.27],[2.81,-2.18],[2.81,2.18],[2.72,2.27],[-2.72,2.27],[-2.81,2.18],[-2.81,-2.18]],.07,MET,.01),0,0,0);for(const x of [-2.55,2.55])for(const y of [-1.395,1.395])screw(pl,x,y,.065,.12);for(const x of [-1.969,1.969])for(const y of [-1.969,1.969]){k.put(pl,k.cyl(.17,.22,MET),x,y,.07);k.put(pl,k.cyl(.08,.006,BLK),x,y,.288)}
  k.put(bk,pl,(a+b)/2,Y((c+d)/2),.02);k.part('vesa-p',pl);k.extra('vesa',pl)}
 /* ---- recess with the cable hooks ---- */
 const rc=k.put(O,new T.Group,W/2-B,0,-F);rc.rotation.y=Math.PI;{const g=new T.Group;M.hooks.forEach(([x,y])=>{const q=new T.Group;box(q,.12,.3,.14,BODY,-.2,0,.07);box(q,.46,.3,.05,P('#303337'),.03,0,.165);box(q,.44,.26,.004,BLK,.05,0,.002);k.put(g,q,x,Y(y),0)});rc.add(g);k.part('hooks',g,{at:[M.hooks[1][0],Y(M.hooks[1][1]),.2]})}
 /* ---- connector side; x from the back edge towards the front ---- */
 const cs=k.put(O,new T.Group,W/2-B,0,-D);cs.rotation.y=-Math.PI/2;
 const con=(i,o,n,x=M.cx)=>k.part(i,k.put(cs,o,x,Y(M.con[n]),0),{zoom:2.8});
 for(const [i,n] of [['pwr1',0],['pwr2',1]]){const g=new T.Group;g.add(k.cyl(.22,.07,MET,{seg:6}));k.put(g,k.ring(.17,.115,.16,MET),0,0,.05);k.put(g,k.cyl(.115,.01,BLK),0,0,.075);k.put(g,k.cyl(.03,.1,GOLD),0,0,.08);con(i,g,n)}
 {const g=new T.Group;g.add(k.plate([[-.31,.11],[-.31,-.02],[-.23,-.11],[.23,-.11],[.31,-.02],[.31,.11]],.05,MET,.01));k.put(g,k.plate([[-.27,.08],[-.27,-.01],[-.21,-.08],[.21,-.08],[.27,-.01],[.27,.08]],.012,BLK,0),0,0,.045);box(g,.4,.03,.012,GOLD,0,.01,.06);con('hdmi',g,2,M.cx-.02)}
 {const g=new T.Group;box(g,.54,.24,.05,MET,0,0,.025);box(g,.49,.19,.05,BLK,0,0,.028);box(g,.42,.06,.03,P('#e9eceb'),0,.04,.045);con('usb',g,3,M.cx+.05)}
 for(const [i,n] of [['enet1',4],['enet2',5]]){const g=k.rj45();g.scale.set(.96,.96,1);con(i,g,n,M.cx+.05)}
 for(const [y,n] of M.ss)for(let i=0;i<n;i++)box(cs,.06,.36,.01,BLK,.3+i*.105,Y(y),.003);
}
