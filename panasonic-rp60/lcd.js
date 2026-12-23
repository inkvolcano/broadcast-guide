/* Draws the LCD of the AW-RP60, as pictured in the operating instructions (pages 23 to 26 and 38 to 72).
   RP_LCD.draw(ctx, w, h, state) is used by the practice menu and by the screen on the 3D model. Grid: 1000 x 562. */
window.RP_LCD=(()=>{
const W=1000,H=562,K='#0c0d0e',GR='#c8c8c8',LT='#e4e4e4',YE='#f2d21b',LN='#63646e',GN='#5cc653',RED='#e31b23';
const S0=()=>({on:true,scr:'status',top:0,g:'PAINT',m:0,row:0,v:{},pend:null,sel:null,pg:0,cg:0,pgT:null,reg:[],cur:0,store:0,del:0,shift:0,act:['ND1'],off:0});
const GS=()=>Object.keys(RP_MENU),menu=s=>RP_MENU[s.g].m[s.m],rows=s=>menu(s)[2],key=(s,r,c)=>[s.g,s.m,r,c].join('|');
const val=(s,r,c)=>{const x=rows(s)[r]?.[c],k=key(s,r,c);return x?s.pend?.k==k?s.pend.v:s.v[k]??x[1]:''};
const pages=s=>Math.ceil(rows(s).length/3),user=(s,i)=>s.v[`FUNCTION|0|${i>>2}|${i%4}`]??RP_MENU.FUNCTION.m[0][2][i>>2][i%4][1];
const grp=(i,n)=>`${i*n+1}-${i*n+n}`;
const foot=s=>[grp(s.sel==0?s.tmp:s.pg,10),grp(s.sel==1?s.tmp:s.cg,5),s.sel==2?s.tmp:s.v['PAINT|0|0|0']??'SCENE1',s.sel==3?s.tmp:s.v['PAINT|4|0|0']??'AWB A'];
function draw(c,w,h,st){const s={...S0(),...st};c.save();c.setTransform(w/W,0,0,h/H,0,0);
 const box=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)},t=(q,x,y,z,f='#fff',al='center',max)=>{c.font=`600 ${z}px "Barlow Condensed",Barlow,"Arial Narrow",Arial,sans-serif`;c.fillStyle=f;c.textAlign=al;c.textBaseline='middle';max?c.fillText(q,x,y,max):c.fillText(q,x,y)},sp=(v,f)=>{c.letterSpacing=v+'px';f();c.letterSpacing='0px'},st2=(x,y,a,b,f,l=2)=>{c.strokeStyle=f;c.lineWidth=l;c.strokeRect(x,y,a,b)};
 box(0,0,W,H,K);if(!s.on){c.restore();return}
 sp(3,()=>{t('C001:AW-UE70',14,35,42,'#fff','left');t('TALLY:',925,35,42,'#fff','right')});box(934,16,27,38,RED);box(961,16,27,38,GN);
 s.scr=='status'?status():s.scr=='menu'?cells():list();c.restore();
 function status(){box(0,68,W,2,LN);st2(50,88,212,130,'#ddd',3);sp(2,()=>t('CAM',156,115,40));t('1',156,175,64);
  [['IRIS','C','O'],['ZOOM','W','T'],['FOCUS','N','F']].forEach(([a,b,d],i)=>{const y=107+i*47;sp(4,()=>t(a,335,y,40,'#fff','left'));t(b,505,y,40);st2(538,y-15,382,30,'#bbb');box(541,y-12,188,24,GN);t(d,958,y,40);box(335,y+20,180,1.5,LN)});
  box(0,234,W,2,LN);t('NO',150,330,40);
  for(let i=0;i<4;i++){const u=i+(s.shift?4:0),x=325+(i%2)*330,y=244+(i>>1)*92,f=user(s,u),on=s.act.includes(f);box(x,y,322,38,GR);box(x,y+38,322,44,on?'#f7a62a':LT);st2(x,y,322,82,LN);sp(2,()=>{t('USER'+(u+1),x+161,y+21,36,'#161616');t(f,x+161,y+61,38,'#161616')})}
  const F=foot(s);['PMEM PG','CAM GP','SCENE','AWB'].forEach((n,i)=>{box(i*250+3,432,244,56,LT);sp(3,()=>t(n,i*250+125,461,40,'#161616'));box(i*250,432,1.5,130,LN);if(!(s.sel==i&&s.off))t(F[i],i*250+125,526,42)});if(s.sel!=null)st2(s.sel*250+3,433,244,126,YE,4)}
 function list(){const top=s.scr=='top',L=top?GS():RP_MENU[s.g].m.map(e=>e[0]),i=top?s.top:s.m,a=Math.max(0,Math.min(L.length-6,i-5));sp(3,()=>t(top?'TOP MENU':s.g,14,102,42,'#fff','left'));box(0,68,W,2,LN);box(0,134,W,2,LN);
  for(let r=0;r<6;r++){const n=L[a+r],y=136+r*71;box(0,y+70,W,1.5,'#4a4b52');if(!n)continue;if(top){box(10,y+7,68,56,GR);t(a+r+1,44,y+37,42,'#161616');sp(3,()=>t(n,100,y+37,44,'#fff','left'))}else sp(1,()=>t((s.g=='PAINT'&&a+r<6?101+a+r+' ':'')+(n=='CHROMA'?'CROMA':n),18,y+37,46,'#fff','left'));if(a+r==i)st2(3,y+2,W-6,67,YE,5)}}
 function cells(){const M=menu(s),R=M[2],x=M[3]||{},P=Math.floor(s.row/3),n=pages(s);box(0,68,W,2,LN);t(M[0].replace('/','／'),14,103,52,'#fff','left',820);if(!x.nopage)t(`${P+1}/${n}`,965,103,50,'#fff','right');
  for(let r=0;r<3;r++){const i=P*3+r,y=138+r*142,row=R[i]||[null,null,null,null];let j=0;for(let k=0;k<4&&j<4;k++){const e=row[k],m=e?.[4]||{},a=m.w||1,px=j*250+4,cw=a*250-4;let f=GR;if(m.pre)f=s.cur==m.pre?YE:s.reg.includes(m.pre)?GN:GR;
    box(px,y,cw,86,f);box(px,y+86,cw,48,K);st2(px-2,y-1,cw+2,136,LN,3);
    if(e){const l=e[0].split('|'),ink=m.red&&!s.v['id'+i]?RED:'#161616';l.length>1?(t(l[0],px+cw/2,y+23,40,ink,'center',cw-8),t(l[1],px+cw/2,y+64,40,ink,'center',cw-8)):t(l[0],px+cw/2,y+45,42,ink,'center',cw-8);
     const pend=s.pend?.k==key(s,i,k);let v=val(s,i,k);if(m.txt&&s.ch?.k==key(s,i,k))v+=s.off?'':s.ch.c;if(!(pend&&s.off))t(v,px+cw/2,y+112,44,'#fff','center',cw-8)}
    j+=a}
   if(i==s.row)st2(3,y-1,W-6,137,YE,6)}}}
return {W,H,S0,draw,menu,rows,key,val,pages,user,GS,foot}})();
