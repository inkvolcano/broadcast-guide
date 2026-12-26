/* NewTek TalkShow. Case: ../vizrt-nc-io/model.js (same size drawing, p. 45). Backs measured in figures 2 and 3 (p. 15), front in figure 17 (p. 27).
   Numbers are dots of the picture of the VS 100; a() turns dots of the VS 4000 picture into those. */
function tkBuild(k,id){
 const L=obLib(k),{T,P,K,Wt,MET,BL}=L,G=()=>new T.Group,R=G(),V4=id=='vs4';R.scale.setScalar(.25);k.scene.add(R);
 const cs=ncCase(k,L,R,{h:1.42,y:.02,name:V4&&[1.4,6.3,.24],draw:(c,A,B)=>{const X=x=>(x-65)/1730*A*1.015-A*.0075,Y=y=>(y-60)/150*B;c.fillStyle='#1c1e20';c.fillRect(0,0,A,B);const gl=c.createLinearGradient(0,Y(136),0,Y(178));gl.addColorStop(0,'rgba(20,170,240,0)');gl.addColorStop(.5,'rgba(20,170,240,.75)');gl.addColorStop(1,'rgba(20,170,240,0)');c.fillStyle=gl;c.fillRect(X(215),Y(136),X(1652)-X(215),Y(178)-Y(136));c.fillStyle='#7af4ff';c.fillRect(X(225),Y(148),X(1642)-X(225),Y(167)-Y(148));L.logo(c,X(240),Y(107),B*.2);
  if(V4){c.textBaseline='middle';c.textAlign='center';c.fillStyle='#5fd0f7';c.font=`700 ${B*.2}px Barlow,Arial`;c.fillText('skype',X(1390),Y(107));c.fillStyle='#f2f4f4';c.font=`500 ${B*.21}px Barlow,Arial`;c.fillText('VS 4000',X(1585),Y(108));c.font=`600 ${B*.15}px Barlow,Arial`;c.fillText('TalkShow',X(1578),Y(191))}}});
 const {W,H,zb}=cs,b=k.put(R,G(),0,0,zb);b.rotation.y=Math.PI;const F=L.side(b,1000,309,118.5),{c,pr,tx,scr}=F,a=(x,y)=>[(x-40)/1.06+108,(y-104)/1.06+309],at=(x,y)=>c(...(V4?a(x,y):[x,y]));
 k.put(b,k.box(W,H,.02,P('#17191b')),0,0,-.008);
 const hx=(rows,r=.1)=>{const g=new T.CylinderGeometry(r,r,.012,6);g.rotateX(Math.PI/2);const p=[];for(const [y,x0,n,s] of rows)for(let i=0;i<n;i++)p.push([...at(x0+i*s,y),.006]);k.put(b,obMany(k,g,p,BL),0,0,.004)};
 const vt=(s,x,y,h=.085)=>{const t=k.text(s,{h,color:Wt});t.rotation.z=Math.PI/2;const p=at(x,y);k.put(b,t,p[0],p[1],.02)},t=(s,x,y,h=.1)=>tx(s,at(x,y),h);
 const ps2=()=>{const g=G();g.add(k.ring(.23,.18,.06,MET));g.add(k.cyl(.18,.03,k.mat('#5fae62')));k.put(g,k.box(.17,.34,.012,k.mat('#8a63c9')),-.09,0,.03);for(let i=0;i<6;i++){const q=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.02,.01,K),Math.cos(q)*.11,Math.sin(q)*.11,.045)}k.put(g,k.box(.05,.12,.01,K),0,.02,.045);return g};
 const usb3=()=>{const g=G();g.add(k.frame(.57,.24,.05,.025,.02,MET));g.add(k.box(.52,.19,.02,K));k.put(g,k.box(.46,.08,.035,k.mat('#1183d6')),0,.03,.01);return g};
 for(const y of [246,364])scr(c(42,y),.1);k.put(b,k.box(.03,1.55,.02,MET),...c(72,309),.004);
 const S=V4?{usb:[40,[58,97]],ps:[41,150],eth:[448,560],ey:57,u3:[114,158],hd:[334,[105,169]],au:[652,711],ay:[34,90,147]}:{usb:[108,[256,292]],ps:[108,346],eth:[501,604],ey:259,u3:[312,354],hd:[393,[306,361]],au:[686,740],ay:[246,298,351]};
 t('USB',S.usb[0]-(V4?2:0),V4?22:232);for(const y of S.usb[1])pr('t-usb2',L.usb(V4?'#1c1e20':'#e9e9e4'),at(S.usb[0],y));pr('t-ps2',ps2(),at(...S.ps));t('PS/2',S.ps[0]-(V4?5:0),V4?191:383);
 if(V4)hx([[30,95,10,33],[58,112,9,33],[86,95,8,33],[114,112,5,33],[142,95,6,33],[170,112,5,33],[30,763,1,33],[58,779,1,33],[86,763,1,33],[114,779,1,33],[142,763,1,33],[170,779,1,33]],.11);
 else{hx([[241,163,9,33],[267,180,9,33],[293,163,6,33],[241,787,2,29],[267,801,1,29],[293,787,2,29],[319,801,1,29],[345,787,2,29],[371,801,1,29]],.11);pr('t-dvi',L.dvi(0,.64),at(246,356));t('DVI',241,323)}
 for(const y of S.hd[1])pr('t-hdmi',L.hdmi(),at(S.hd[0],y));t('HDMI',S.hd[0],V4?139:338);
 for(const x of S.eth){t('ETHERNET',x,V4?20:232);const u=k.rj45();u.scale.set(.98,.95,1);pr('t-eth',u,at(x,S.ey));for(const y of S.u3)pr('t-usb3',usb3(),at(x,y));t('USB 3.0',x,V4?193:386)}
 const [ax,bx]=S.au,[y1,y2,y3]=S.ay;for(const [m,x,y,i,s] of [['#e59a35',ax,y1,'t-mb','C/SUB'],['#2b2e30',ax,y2,'t-mb','REAR'],['#5aa6e8',bx,y1,'t-mb','IN'],['#7fd36a',bx,y2,'t-out','OUT'],['#f06aa8',bx,y3,'t-mic','MIC']]){pr(i,L.mj(m),at(x,y));vt(s,x==ax?x-(V4?37:32):x+(V4?32:31),y)}
 pr('t-spdif',V4?L.mj('#d5d7d7'):L.spdif(),at(ax,y3));vt('SPDIF OUT',ax-(V4?37:32),V4?150:353,.075);
 k.put(b,k.box(.03,1.6,.012,P('#050606')),...at(V4?812:833,V4?104:309),.004);
 if(V4){t('SDI IN',834,12);t('SDI OUT',828,199);[872,966,1060,1154].forEach((x,i)=>{pr('t-in'+(i+1),L.bnc(),at(x,55),.01,{zoom:3});pr('t-out'+(i+1),L.bnc(),at(x,161),.01,{zoom:3});t(i+1+'',x+2,104,.15)});scr(at(830,103),.08)}
 else{t('SDI IN',853,228);t('SDI OUT',858,390);pr('t-in1',L.bnc(),at(891,262),.01,{zoom:3});pr('t-out1',L.bnc(),at(891,359),.01,{zoom:3});scr(at(851,309),.08)}
 {const [x,y]=V4?[1244,55]:[1231,265],[u,v]=at(x,y);k.put(b,k.screen(.66,.68,160,(q,A,B)=>{q.fillStyle='#17191b';q.fillRect(0,0,A,B);q.strokeStyle='#dfe1e1';q.lineWidth=4;for(let i=-B;i<A;i+=14){q.beginPath();q.moveTo(i,B);q.lineTo(i+B,0);q.stroke()}q.fillStyle='#17191b';q.beginPath();q.arc(A/2,B/2,A*.36,0,7);q.fill()}),u,v,.006);pr('t-gen',L.bnc(),[u,v]);t('GENLOCK',x,V4?105:314)}
 {const [x,y]=V4?[1334,57]:[1313,265];pr('t-ph',L.jk(),at(x,y));t('PHONES',x,V4?105:314)}
 {const [x,y]=V4?[1290,160]:[1273,358];const g=L.d15(V4?'#2a2c2e':'#2f62d8');pr('t-tal',g,at(x,y));t('TALLY',x,V4?117:322)}
 const XL=V4?[[1448,100],[1569,100],[1691,100],[1816,100]]:[[1419,303],[1537,303],[1654,303],[1768,303]],nm=V4?['Ch1','Ch2','Ch1','Ch2']:['1a','1b','1a','1b'];
 XL.forEach(([x,y],i)=>{pr(i<2?'t-ain'+(i+1):'t-aout'+(i-1),i<2?L.xf():L.xm(),at(x,y),.01,{zoom:3.4});t(nm[i],x-(V4?47:48),y+60);for(const [p,q] of [[-46,-46],[46,46]])scr(at(x+p,y+q),.06)});
 t('AUDIO IN',V4?1510:1476,V4?21:237);t('AUDIO OUT',V4?1757:1715,V4?21:237);
 {const g=G(),o=[[-.27,-.47],[.12,-.47],[.27,-.32],[.27,.32],[.12,.47],[-.27,.47]].map(([x,y])=>[-x,y]).reverse();g.add(k.rbox(.86,1.2,.14,.05,P('#26292b'),.02));k.put(g,k.plate(o,.012,K,0),0,0,.14);for(const [x,y] of [[-.08,0],[.06,.27],[.06,-.27]])k.put(g,k.box(.14,.05,.05,MET),x,y,.145);pr('t-ac',g,V4?at(1937,110):at(1898,312),.01,{zoom:4})}
 if(V4){tx('CE',at(1905,197),.13)}
 return cs.door}
