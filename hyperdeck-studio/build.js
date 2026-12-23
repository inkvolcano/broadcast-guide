// ---------- 3D model. Real size: 4K Pro and HD Pro 482.6 x 44.2 x 236 mm, HD Plus 210 x 44.2 x 176.8 mm, HD Mini 140 x 44.2 x 176.8 mm,
// depth including dial and connectors. Positions are measured from the maker's square-on front, back and side pictures.
// Scale: s = scene units per millimetre.
function build(k,id){
 const M=HD_MODELS[id],R0=M.panel=='rack',s=R0?.025:M.panel=='plus'?.046:.06,T=k.T,P=HDParts(k,s),{u,put}=P;
 const W=R0?432:M.panel=='plus'?210:140,H=R0?44:42.4,D=R0?202:143,zoom=R0?4.6:6.4;
 const skin=P.dark('#0f1012',.95),face=k.mat('#35373b',{metalness:.35,roughness:.5});
 const root=k.group(null,0,0,0),part=(pid,g,o={})=>k.part(pid,g,{zoom,...o});
 // case: folded cover with a recessed back plate
 const FT=R0?4:6.2; // front panel thickness; its front surface is z = 0
 k.put(root,k.box(u(W),u(H),u(D-1.6),skin),0,0,-u(FT+(D-1.6)/2));
 const F=k.face(root,'left',0,0,-u(FT)),R=k.face(root,'right',0,0,-u(FT+D-1.6)),Z=FT;
 put(R,P.fr(W,H,1.6,1.1,.8,skin));put(R,P.rb(W-3.2,H-3.4,.7,.5,k.mat('#404246',{metalness:.3,roughness:.66})),0,-.4,0);
 for(const x of [-1,1])for(const y of [-1,1])put(R,P.bx(2.2,.6,.3,P.HOLE),x*(W/2-2.4),y*(H/2-1.6),1.3);
 // front panel
 if(R0){const holes=[];for(const x of [-232.8,232.8])for(const y of [-15.9,15.9])holes.push(P.rr(10,7.2,3.6,x,y).reverse());put(F,P.holed(P.shape(P.rr(482.6,44.2,6.4)),holes,FT,face,.35));for(const x of [-216,216])put(F,P.bx(.35,43.4,.06,P.HOLE),x,0,Z)}
 else put(F,P.rb(W,43.9,FT,1.8,face,.7));
 // sides: honeycomb vents, screws, and on the rack models the ear brackets
 for(const sd of ['right','left']){const g=k.group(root,(sd=='right'?1:-1)*u(W/2),0,-u(FT));g.rotation.y=(sd=='right'?1:-1)*Math.PI/2;const X=v=>sd=='right'?v:-v; // v = distance behind the panel
  if(R0){put(g,P.rb(44,43.2,.9,1.5,face,.2),X(20),0,0);for(const y of [-12.4,12.4])put(g,P.cross(4.6),X(34.6),y,.9);put(g,P.vent(133,28.5),X(112),0,.05);for(const y of [-11.8,11.8])put(g,P.cy(2.2,.1,P.HOLE),X(191.5),y,0);put(g,P.cross(2.9),X(191.5),-.6,0)}
  else if(M.panel=='plus'){put(g,P.vent(79,31),X(73.3),-1,.05);for(const v of [27.5,119])put(g,P.cross(3),X(v),-1,0)}
  else{put(g,P.vent(79,28.5),X(74),-.5,.05);for(const v of [28,119])put(g,P.cross(3),X(v),-.5,0);for(const y of [-8.5,8.5])put(g,P.cross(3),X(6),y,0)}}
 if(!R0)for(const x of [-1,1])for(const v of M.panel=='plus'?[33,120]:[28,113]){const f=P.foot(10,3);f.rotation.x=Math.PI/2;put(root,f,x*(W/2-22),-H/2,-(FT+v))}
 // ---- front controls
 const at=(pid,g,x,y,o)=>part(pid,put(F,g,x,y,Z),o),label=(t,x,y,h=1.9)=>put(F,P.text(t,h),x,y,Z+.06);
 const G={off:'#d5d6d7',ic:'#33363a'};
 const deck=(xs,y1,y2,l1,l2)=>[['prev','prev',0,1,'SKIP',G],['rec','rec',1,1,'REC',{off:'#c01a18',on:'#ff241c',ic:'#ffffff',icOn:'#ffffff',lamp:'rec'}],['next','next',2,1,'SKIP',G],['input','',3,1,'INPUT',G],['rew','rew',0,0,'REW',G],['play','play',1,0,'PLAY',{...G,on:'#fff1c9',icOn:'#33363a',lamp:'play'}],['ffwd','ffwd',2,0,'F FWD',G],['stop','stop',3,0,'STOP',{off:'#0c3a68',on:'#1c7fe8',ic:'#ffffff',icOn:'#ffffff',lamp:'stop'}]]
  .forEach(b=>{at(b[0],P.big(b[1],b[5]),xs[b[2]],b[3]?y1:y2,{press:1});label(b[4],xs[b[2]],b[3]?l1:l2)});
 const screen=(x,y,w,h,aw,ah)=>{const g=new T.Group;g.add(P.rb(w,h,.7,1.4,k.mat('#0b0c0d',{roughness:.35}),.25));let S0=new HyperSim(M);
  put(g,k.screen(u(aw),u(ah),640,(c,cw,ch,st)=>{if(st.t!=null)S0=Object.assign(S0,st);c.save();c.scale(cw/640,ch/480);S0.draw(c);c.restore();const L=S0.lights();P.lit.forEach(f=>f(L,S0))}),0,0,.74);at('lcd',g,x,y,{zoom:R0?3.6:5.2,az:0,el:0})};
 const LK={menub:'menu',setb:'set'},keys=(a,w,h)=>a.forEach(b=>at(b[0],P.small(w,h,b[1],{lamp:LK[b[0]]||b[0]}),b[2],b[3],{press:1}));
 const audio=(x,y1,y2,y3)=>{at('spk',P.small(7.3,7.3,'',{sym:'spk',lamp:'spk'}),x,y1,{press:1});at('rem',P.small(7.3,7.3,'REM',{lamp:'rem'}),x,y2,{press:1});at('phones',P.phones(),x,y3)};
 const slit=(x,y)=>{const g=new T.Group;g.add(P.rb(1.5,7.4,.12,.7,P.HOLE));at('speaker',g,x,y)};
 const slot=(key,x,y,ly,round)=>{at(key,P.sd(key),x,y);at(key,P.led(key,round),x,ly)};
 if(R0){audio(-204.7,12.2,2.8,-10.7);slit(-197,7.6);at('ssd1',P.ssd('ssd1'),-149,0,{zoom:4.4});slot('sd1',-99.8,-1.5,15);at('ssd2',P.ssd('ssd2'),-50.7,0,{zoom:4.4});slot('sd2',-1.5,-1.5,15);
  deck([11.8,29.6,47.7,65.8],8.9,-9.1,.5,-17.5);keys([['search','SEARCH',84.1,10.9],['menub','MENU',84.1,-.2],['setb','SET',84.1,-11.1]],13.6,7.6);
  screen(123.3,0,47,35.4,44.9,33.4);keys([['stl','STL',156.4,10.9],['jog','JOG',156.4,-.2],['scr','SCR',156.4,-11.1]],7.3,7.3);at('dial',P.dial(17,19.6,{n:110}),181.9,0,{turn:1})}
 else if(M.panel=='plus'){audio(-93.5,13.6,4.2,-9.2);slit(-85.8,8.9);slot('sd1',-80.1,0,16.5);slot('sd2',-70.6,0,16.5);deck([-57.6,-39.7,-21.6,-3.5],9,-9,.7,-17.4);keys([['search','SEARCH',14.7,11.1],['menub','MENU',14.7,0],['setb','SET',14.7,-11.2]],13.4,7.2);screen(54,0,46.5,35.6,45,34);at('dial',P.dial(9.5,9.7,{n:70}),91.2,0,{turn:1})}
 else{slot('sd1',-62.2,0,16.5,1);slot('sd2',-52.8,0,16.5,1);[['play','',-36.1,13.8],['stop','',-20.7,13.8],['rec','',-36.1,4.6],['search','SEARCH',-20.7,4.6],['prev','',-36.1,-4.6],['next','',-20.7,-4.6],['menub','MENU',-36.1,-13.8],['setb','SET',-20.7,-13.8]].forEach(b=>at(b[0],P.small(13.3,7,b[1],{lamp:LK[b[0]]||b[0],sym:b[1]?0:b[0],f:.85,c:b[0]=='rec'?'#ff1d14':0,on:b[0]=='rec'?'#6d0f0c':0}),b[2],b[3],{press:1}));screen(18.6,0,47.3,36,45,34.2);at('dial',P.dial(9.4,9.7,{n:70}),56,0,{turn:1})}

 // ---- back. x runs left to right as you look at the back.
 const Q=.7,BL=R0?12:16,con=(pid,g,x,y)=>part(pid,put(R,g,x,y,Q)),tag=(t,x,y,h=1.7)=>put(R,P.text(t,h),x,y,Q+.06);
 const bracket=(x1,x2,y)=>{const m=k.mat('#b9bcbe'),c=(x1+x2)/2;for(const x of [x1,x2])put(R,P.bx(.25,2.6,.05,m),x,y+1.3,Q);for(const q of [-1,1]){const e=q<0?x1:x2,i=c+q*5;put(R,P.bx(Math.abs(e-i),.25,.05,m),(e+i)/2,y,Q)}};
 if(R0){const pro=!M.uhd,X=pro?-26.4:0; // the HD Pro has one mains inlet, so everything after it sits further left
  if(pro)con('iec',P.iec(),-195.7,0);else{con('iec',P.iec(),-195.3,0);con('iec',P.iec(),-169,0)}
  con('dc',P.xlr('m4'),-143+X,-1.5);tag('10-14V ⎓ 5A',-142.7+X,-18.6);con('remin',P.de9(),-114.8+X,9.9);con('remout',P.de9(),-77.8+X,9.9);tag('REMOTE IN',-114.8+X,1.3);tag('REMOTE OUT',-77.8+X,1.3);
  con('eth',P.rj45(!pro),-114.8+X,-8.4);tag(pro?'ETHERNET':'10G ETHERNET',-114.8+X,-18.6);const ph=new T.Group;ph.add(P.rg(2.1,1.2,.3,P.BLK));ph.add(P.cy(1.2,.1,P.HOLE));con('pinhole',ph,-95.3+X,-5.8);con('usb',P.usbc(),-95.3+X,-12.5);tag('EXT DISK',-95.3+X,-18.6);
  con('monout',P.bnc(BL),-77.8+X,-8.4);tag('MONITOR OUT',-77.8+X,-18.6);con('refout',P.bnc(BL),-49.6+X,9.3);con('refin',P.bnc(BL),-49.6+X,-8.4);tag('REF OUT',-49.6+X,.45);tag('REF IN',-49.6+X,-18.6);
  con('tcin',P.xlr('f3'),-23.9+X,-1.5);con('tcout',P.xlr('m3'),2.9+X,-1.5);tag('TIMECODE IN',-23.9+X,-18.6);tag('TIMECODE OUT',2.9+X,-18.6);con('hdmiout',P.hdmi(),31.8+X,7.1);con('hdmiin',P.hdmi(),31.8+X,-10.6);tag('HDMI OUT',31.8+X,.45);tag('HDMI IN',31.8+X,-18.6);
  con('sdiout',P.bnc(BL),56.7+X,9.3);con('sdiout',P.bnc(BL),74.6+X,9.3);con('sdiin',P.bnc(BL),56.7+X,-8.4);con('loop',P.bnc(BL),74.6+X,-8.4);tag('A',48.5+X,15.8);tag('B',66.3+X,15.8);tag('SDI OUT',65.6+X,.45);bracket(48.5+X,82.6+X,.45);tag('SDI IN',56.7+X,-18.6);tag('SDI LOOP OUT',74.6+X,-18.6)}
 else if(M.panel=='plus'){con('iec',P.iec(),-90.2,.8);con('dc',P.xlr('m4'),-64.9,-1.1);tag('10-14V ⎓ 5A',-64.9,-16.2);con('remin',P.de9(),-37.8,10.1);con('remout',P.de9(),-2.9,10.1);tag('REMOTE IN',-38,2.2);tag('REMOTE OUT',-2.9,2.2);con('eth',P.rj45(),-38.2,-8);tag('ETHERNET',-38.2,-16.2);con('usb',P.usbc(),-19.9,-12.1);tag('EXT DISK',-19.9,-16.2);con('monout',P.bnc(BL),-2.9,-6.7);tag('MONITOR OUT',-2.9,-16.2);
  [['refout',22,11,'REF OUT'],['refin',22,-6.7,'REF IN'],['tcout',39.3,11,'TIMECODE OUT'],['tcin',39.3,-6.7,'TIMECODE IN'],['sdiout',76.9,11],['sdiout',94.2,11],['sdiin',76.9,-6.7,'SDI IN'],['loop',94.2,-6.7,'SDI LOOP OUT']].forEach(b=>{con(b[0],P.bnc(BL),b[1],b[2]);if(b[3])tag(b[3],b[1],b[2]>0?2.2:-16.2)});con('hdmiout',P.hdmi(),58.1,7.3);con('hdmiin',P.hdmi(),58.1,-10.2);tag('HDMI OUT',58.1,2.2);tag('HDMI IN',58.1,-16.2);tag('A',68.7,16.7);tag('B',85.8,16.7);tag('SDI OUT',85.5,2.2);bracket(68.7,102,2.2)}
 else{con('iec',P.iec(),-54.6,.9);con('remin',P.de9(),-25,10.2);tag('REMOTE IN',-25,1.9);con('dc',P.barrel(),-34.8,-7.2);tag('+12V DC',-34.8,-16.1);con('eth',P.rj45(),-18.5,-7.8);tag('ETHERNET',-18.5,-16.1);
  [['refout',.3,11,'REF OUT'],['refin',.3,-6.6,'REF IN'],['tcout',18.9,11,'TIMECODE OUT'],['tcin',18.9,-6.6,'TIMECODE IN'],['sdiout',57.4,11,'SDI OUT'],['sdiin',57.4,-6.6,'SDI IN']].forEach(b=>{con(b[0],P.bnc(BL),b[1],b[2]);tag(b[3],b[1],b[2]>0?1.9:-16.1)});con('hdmiout',P.hdmi(),38.1,7.5);tag('HDMI OUT',38.1,1.9);con('usb',P.usbc(),38.1,-12.1);tag('EXT DISK',38.1,-16.1)}
 P.backlight(root);P.finish(root);
}
