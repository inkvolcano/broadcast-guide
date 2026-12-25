/* Upright connectors and air holes in mm for the first TriCaster Mini and the TriCaster 40 */
/* the stage lights are strong: a colour from a picture is darkened so that it looks right on the model */
const tmD=(h,f=3.6)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.substr(i,2),16)/255,l=(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)/f;return Math.round(255*(l<=.0031308?l*12.92:1.055*l**(1/2.4)-.055)).toString(16).padStart(2,'0')}).join('');
/* many equal air holes in one mesh */
const tmHex=(k,pos,r,m='#08090a',z=.35)=>{const T=k.T,g=new T.CylinderGeometry(r,r,.3,6);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/2);const q=new T.InstancedMesh(g,k.mat(m),pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],z)));return q};
const tmRun=(x,y,n,s)=>[...Array(n)].map((_,i)=>[x,y+i*s]);
function tmBits(k){
 const T=k.T,MET=k.mat('#a9aeb1',{metalness:.75,roughness:.35}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),B='#08090a',o=()=>new T.Group;
 return {MET,GOLD,B,
 /* USB type A, upright: shell, dark opening, tongue */
 usbA(c,w=6.4,h=13.2){const g=o();g.add(k.frame(w,h,1.2,.55,.5,MET));g.add(k.box(w-1,h-1,.4,B));k.put(g,k.box(1.9,h-2.2,.9,tmD(c,2.6)),.9,0,.4);return g},
 usbC(up=1){const g=o(),w=3.4,h=9;g.add(k.frame(w,h,1,.45,1.6,MET));g.add(k.rbox(w-.8,h-.8,.4,1.2,B,0));k.put(g,k.box(.8,h-3,.8,'#3b4043'),0,0,.3);if(!up)g.rotation.z=Math.PI/2;return g},
 /* HDMI and DisplayPort, upright: the slanted corners are on the left, as in the pictures */
 hdmi(){const g=o(),p=[[3,-7.4],[3,7.4],[-1,7.4],[-3,5.2],[-3,-5.2],[-1,-7.4]];g.add(k.plate(p.map(([x,y])=>[x*1.15,y*1.07]),1.1,MET,.15));k.put(g,k.plate(p.map(([x,y])=>[x*.86,y*.93]),.3,B,.05),0,0,1);k.put(g,k.box(1.1,10.6,.5,'#5b6165'),.2,0,1.2);return g},
 dp(){const g=o(),p=[[-3.2,-8],[3.2,-8],[3.2,8],[-.9,8],[-3.2,5.8]];g.add(k.plate(p.map(([x,y])=>[x*1.1,y*1.05]),1.1,MET,.15));k.put(g,k.plate(p.map(([x,y])=>[x*.84,y*.92]),.3,B,.05),0,0,1);k.put(g,k.box(1,11.5,.5,'#5b6165'),.5,0,1.2);return g},
 mdp(){const g=o();g.add(k.frame(6,8.2,1.1,.6,1,MET));g.add(k.rbox(5,7.2,.4,.6,B,0));k.put(g,k.box(1.8,5.6,.9,'#8d8472'),.3,0,.3);return g},
 rj(w=14.5,h=16){const g=o();g.add(k.frame(w,h,1.2,.8,.6,MET));g.add(k.box(w-1.4,h-1.4,.4,'#3f4447'));k.put(g,k.box(w-6,h-3.4,.3,B),-2,0,.3);k.put(g,k.box(3.2,6.4,.3,B),w/2-3.4,0,.3);for(let i=0;i<8;i++)k.put(g,k.box(3,.45,.25,GOLD),-w/2+3,-3.6+i*1.03,.6);for(const y of [-1,1])k.put(g,k.box(2,2.4,.4,y>0?'#a8a23a':'#4d6b3b'),w/2-2,y*(h/2-2.2),.35);return g},
 mini(c){const g=o();g.add(k.ring(4,1.9,1.6,tmD(c,3)));g.add(k.cyl(1.9,.3,B));return g},
 sma(){const g=o();g.add(k.cyl(4.2,2,GOLD,{seg:6}));g.add(k.cyl(3.1,9.5,GOLD));for(let i=0;i<5;i++)k.put(g,k.ring(3.25,2.7,.5,GOLD),0,0,3+i*1.2);k.put(g,k.cyl(2.3,.2,'#e9e4d4'),0,0,9.45);k.put(g,k.cyl(.6,.5,GOLD),0,0,9.5);return g},
 screw(r=3.1){const g=o();g.add(k.cyl(r,.9,'#4a4d50',{top:r*.8}));k.put(g,k.cyl(r*.42,.2,'#0b0c0d',{seg:6}),0,0,.85);return g},
 dc(){const g=o();g.add(k.cyl(5,1.6,MET,{seg:6}));g.add(k.ring(4.3,2.9,3,MET));k.put(g,k.cyl(2.9,.2,B),0,0,1.7);k.put(g,k.cyl(.9,2.2,GOLD),0,0,1.6);return g}}}
