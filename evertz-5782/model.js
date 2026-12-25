/* 5782ENC and 5782DEC in a 570FR frame. Frame: ../evertz-shared/f570.js. Module fronts after the frame planner on evertz.com, back plates after p. 15 (5782ENC) and p. 13 (5782DEC). */
function V82Model(k){
 const s=.0235,P=AJAParts(k,s),{u,put,rb,cy,rg,NI2,HOLE,BLK}=P,G=()=>new k.T.Group,F=F570Frame(k,P),{z,scr,bx}=F;F.fc();
 const mod=(n,e,name)=>{const i=e?'e':'d',b=F.rear(n,i+'rp'),add=(id,o,x,y,w)=>{put(b,o,b.X(x),b.Y(y),1.5);k.part(id,o,z(w))};put(b,scr(2.4),b.X(24.5),b.Y(7),1.5);put(b,scr(3.2),b.X(26.5),b.Y(24.5),1.5);put(b,scr(2.4),b.X(24.5),b.Y(308),1.5);
  for(const[y,p]of[[40,1],[130,2]])for(const[x,t]of[[21,'pres'],[33.5,'act']]){const l=G();l.add(rg(1.9,1.4,.4,NI2));l.add(cy(1.4,.35,P.paint('#3b4a3f',.5)));add(i+t+p,l,x,y,26)}
  for(const[y,p]of[[66.5,1],[103.5,2]]){const f=P.sfp(15,11),h=G();f.rotation.z=-Math.PI/2;h.add(f);add(i+'data'+p,h,29,y,44)}
  for(const[y,p]of[[155,'in1'],[194.5,'in2'],[234,'out1'],[273.5,'out2']]){const c=P.bnc(14);c.scale.set(.95,.95,1);add(i+p,c,24,y,44)}
  F.label(b,1,w=>{const v=(t,x,y,h)=>w(t,x,y,h,undefined,'700',-1);v(name,5.2,84,2.1);for(const y of[40,130]){v('PRES',12.5,y,1.8);v('ACT',42.5,y,1.8)}v('DATA 1',11.8,66,2);v('DATA 2',11.8,104,2);for(const[t,y]of[['IN 1',175.5],['IN 2',215],['OUT 1',254.5],['OUT 2',292]])w(t,11,y,2.1);w('evertz',35.5,300,3.4,'#15181a','italic 800')});
  const f=F.front(n,i+'f'),on=(id,o,x,y,w)=>{put(f,o,f.X(x),f.Y(y),1.6);k.part(id,o,z(w))};F.thumb(f,15.5,11,i+'th');put(f,bx(20.6,.4,.3,BLK),0,f.Y(27),1.6);for(const x of[19,36.5])put(f,scr(2.7),f.X(x),f.Y(47),1.6);put(f,scr(2.7),f.X(19),f.Y(276),1.6);
  {const l=G();for(const[y,c]of[[2,'#2f6b3a'],[-2,'#7a1f1a']]){put(l,rb(2.6,2.6,.5,.3,BLK),0,y,0);put(l,rb(1.7,1.7,.2,.3,P.paint(c,.4)),0,y,.5)}on(i+'st',l,15,63.5,26)}
  const c=G();c.add(rb(3,16,.1,.4,HOLE));put(c,rb(1.8,14.5,.7,.3,P.dk('#1b1d1f',.5)),0,0,.02);for(let j=0;j<12;j++)put(c,bx(1,.45,.1,NI2),-.7,-6.5+j*1.2,.7);on(i+'c1',c,15,93,36);
  {const c=G();c.add(rb(3,10.4,.1,.4,HOLE));put(c,rb(2.2,9.6,.6,.2,P.dk('#26282b',.5)),0,0,.02);for(let j=0;j<8;j++)put(c,bx(1.2,.5,.12,P.paint('#e4e1d6',.6)),0,-4.1+j*1.17,.6);on(i+'c2',c,15,130,30)}
  {const c=G();c.add(rb(6.4,10.4,.1,.4,HOLE));put(c,rb(5.8,9.8,1.2,.4,P.dk('#1b1d1f',.5)),0,0,.02);for(let a=0;a<2;a++)for(let j=0;j<3;j++)put(c,bx(.6,.6,1,P.GOLD),(a-.5)*2.54,(j-1)*2.54,1);on(i+'hdr',c,19,161.5,32)}{const c=G();c.add(rb(2.8,10.6,.1,.3,HOLE));put(c,rb(1.8,7.4,1,.3,P.dk('#26282b',.5)),0,0,.02);on(i+'c3',c,35.5,161.5,30)}
  const L=[];for(const y of[74,104,133.5,190,220,249])for(const x of[15,25,35.5])if(!(x==15&&y<140))L.push([x,y]);F.vslots(f,L,i+'v');F.eject(f,i+'ej');F.label(f,0,w=>{w('evertz',26,36,4.8,'#15181a','italic 800');w('STATUS',6,64,1.9,undefined,'700',1);w(name,43.5,164,2,undefined,'700',1)})};
 mod(2,1,'5782ENC-H264HD-IPASI');mod(3,0,'5782DEC-H264HD-IPASI');for(let n=4;n<16;n++)F.blank(n);
}
