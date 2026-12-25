/* AK-HRP1000: draws the display. The screens follow pages 49 to 127 of the manual. Used by the practice screen and by the 3D model. */
window.ROP_LCD=(()=>{const W=960,H=600,M=ROP1000,K='#1b191b',WH='#fff',YE='#fff100',GR='#c3c4c6',COL={r:'#ed1c24',g:'#4bb848',b:'#4fc4f0',n:'#bdbdbf'};
const S0=()=>({scr:'status',sp:0,cm:0,cur:0,m:0,pg:0,row:0,fi:0,v:{},on:{}});
const key=(s,c,r=s.row)=>[s.m,s.pg,r,c].join('.');
function val(s,e,r){const k=key(s,e[0],r);return s.tmp&&k in s.tmp?s.tmp[k]:s.v[k]??e[4]}
const flag=(s,m)=>{const f=M[m].fl;if(!f||!M[m].fr)return f;const [r,c]=M[m].fr.split('.').map(Number);return s.v[[m,r/3|0,r%3,c].join('.')]??f};
/* find a setting by menu and full name */
const loc=(m,n)=>{const i=M.findIndex(x=>x.n==m);for(const [p,g] of M[i].pg.entries())for(const [r,q] of g.entries())for(const e of q.c)if(e[3]==n)return{i,p,r,e,k:[i,p,r,e[0]].join('.')}};
const get=(s,m,n)=>{const l=loc(m,n);return s.v[l.k]??l.e[4]};
const RS='ROP SETTING',ctl=(s,i)=>get(s,RS,'CONTROL(MENU)'+(i+1)),mode=(s,i)=>get(s,RS,'MODE(ON/OFF)'+(i+1));
const SW={FLARE:'FLARE',GAMMA:'GAMMA',KNEE:'KNEE','W.CLIP':'WHITE CLIP','HD.D':'HD DTL','UHD.D':'UHD DTL','SD.D':'SD DTL'},DEF={FLARE:'ON',GAMMA:'OFF',KNEE:'ON','W.CLIP':'ON','HD.D':'ON'};
const swk=n=>SW[n]&&loc('PAINT SWITCH',SW[n]).k,isOn=(s,n)=>{const k=swk(n);return k?(s.v[k]??DEF[n]??get(s,'PAINT SWITCH',SW[n]))=='ON':!!s.on[n]};
function draw(g,w,h,st){const s=st&&st.scr?st:S0();g.save();g.scale(w/W,h/H);g.fillStyle=K;g.fillRect(0,0,W,H);
 const box=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},rr=(x,y,a,b,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath()},fr=(x,y,a,b,c,l=2,r=0)=>{g.strokeStyle=c;g.lineWidth=l;if(r){rr(x,y,a,b,r);g.stroke()}else g.strokeRect(x,y,a,b)};
 const F=z=>`600 ${z}px "Open Sans","Noto Sans",Verdana,Arial,sans-serif`,t=(q,x,y,z,c=WH,al='center',mw,sp=0)=>{g.font=F(z);g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';if('letterSpacing' in g)g.letterSpacing=sp+'px';mw?g.fillText(q,x,y,mw):g.fillText(q,x,y);if('letterSpacing' in g)g.letterSpacing='0px'},tw=(q,z)=>{g.font=F(z);return g.measureText(q).width};
 const head=(q,x0,x1,y,z=31,no)=>{const m=(x0+x1)/2,a=Math.min(tw(q,z)/2+8,(x1-x0)/2);if(!no){box(x0,y-3,m-a-x0,6,WH);box(m+a,y-3,x1-m-a,6,WH)}t(q,m,y,z,WH,'center',x1-x0)};
 /* coloured box: name on the strip, value below */
 const cc=(x,y,a,b,col,name,hh)=>{rr(x,y-hh,a,b+hh,12);g.fillStyle=COL[col];g.fill();g.fillStyle=K;rr(x+5,y,a-10,b-5,7);g.fill();if(name)t(name,x+a/2,y-hh/2+1,30)};
 const iris=y=>{t('C',38,y,32,YE);t('O',730,y,32,YE);for(let i=0;i<16;i++)i==7?box(64+i*40.5,y-20,24,40,YE):box(70+i*40.5,y-13,14,26,'#d5d5d5');box(382,y-20,6,40,WH);box(74,y+15,616,6,'#ed1c24');for(const x of [70,686])box(x,y-2,5,23,'#ed1c24');t('F5.6',846,y,32,WH,'center',0,3)};
 const tabs=(y,md)=>{box(0,y,W,84,GR);for(let i=0;i<6;i++){const x=8+i*174.5,a=i==5?82:166;g.fillStyle=K;rr(x,y-14,a,85,10);g.fill();if(i==5)t(md?'2/2':'1/2',x+a/2,y+36,30);else{const n=md?mode(s,i):ctl(s,i).replace(/^TEMP$/,'C. TEMP');md?(t(n,x+83,y+22,27,WH,'center',156,1),t(isOn(s,n)?'ON':'OFF',x+83,y+50,27,WH,'center',156,1)):t(n,x+83,y+36,32,WH,'center',156,2)}}};
 if(s.scr=='status'){tabs(0,s.cm);
  if(s.sp==0){t('CAM RCV :',20,146,32,WH,'left',196,1);t('CCU RCV :',503,146,32,WH,'left',186,1);box(476,116,2,56,WH);for(let i=0;i<5;i++){box(224+i*48,130,40,40,'#fff25f');box(701+i*48,130,40,40,'#fff25f')}}
  if(s.sp==1){t('C01 : AK-HC5000',30,146,32,WH,'left',430,2);box(478,116,2,56,WH);t('FORMAT',500,128,26,WH,'left');t('1080/50p',936,162,30,WH,'right',0,2)}
  if(s.sp==2)[['SCENE',s.sc||'OFF'],['ND','2'],['CC','A'],['ECC','3200K'],['SHT','1/100']].forEach(([a,b],i)=>{const x=96+i*192;t(a,x,126,28,WH,'center',0,2);t(b,x,164,28,WH,'center',0,2);if(i)box(x-97,112,2,64,WH)});
  if(s.sp==3){t('G/L : INT',232,146,34,WH,'center',0,4);box(477,120,2,54,WH);t('DRS : '+get(s,'PAINT SWITCH','DRS'),708,146,34,WH,'center',0,4)}
  const blk=(y,n,v,n2,v2)=>{head(n,8,714,y,36);head(n2,724,953,y,34);['r','g','b'].forEach((c,i)=>{const x=8+i*237;cc(x,y+72,232,70,c,c.toUpperCase(),42);t(v[i],x+216,y+105,40,WH,'right')});cc(724,y+72,229,70,'n','',42);t(v2,936,y+105,v2.length>2?40:56,WH,'right')};
  blk(214,'GAIN',['+100','0','-31'],get(s,RS,'DTL VOL')+' DTL','+6');blk(391,'PED',['-19','0','+25'],'TEMP','4800');iris(568)}
 else if(s.scr=='assign'){tabs(0,0);box(0,130,W,2,WH);tabs(145,1);const b=(x,l,v)=>{l.forEach((q,i)=>t(q,x+118,306+i*32,29,WH,'center',230,4));fr(x,360,236,84,'#e8e8e8',2,9);t(v,x+118,403,36,WH,'center',224,1)};b(14,['ASSIGN','BUTTON'],get(s,RS,'ASSIGN BUTTON'));b(262,['USER','ASSIGN'],get(s,RS,'USER ASSIGN'))}
 else if(s.scr=='menu'){const p=Math.floor(s.cur/7),n=Math.ceil(M.length/7);t('MENU',42,30,33,WH,'left',0,3);t(`${p+1} / ${n}`,930,30,30,WH,'right');box(8,54,944,2,GR);for(let i=0;i<7;i++){const e=M[p*7+i],y=56+i*77;box(8,y+76,944,2,GR);if(e)t(e.no+' '+e.n,36,y+39,33,WH,'left',880,3)}fr(6,59+(s.cur%7)*77,948,72,YE,5)}
 else if(s.scr=='files'){const p=s.fi<3?2:4,b=s.fi<3?0:6;t('SD CARD LOAD',32,30,33,WH,'left',0,3);t(p+' / 4',940,30,30,WH,'right');box(8,52,944,2,GR);for(let i=0;i<3;i++){const y=54+i*182,k=b+i+1;box(8,y+180,944,2,GR);t('FILE NAME '+k,32,y+60,32,WH,'left');t(`2016/10/0${k} 0${k}:0${k}:0${k}`,32,y+114,32,WH,'left')}fr(6,57+(s.fi%3)*182,948,176,YE,5)}
 else{const m=M[s.m],R=m.pg[s.pg];t(m.n,32,30,33,WH,'left',590,3);t(`${s.pg+1} / ${m.n=='SD CARD LOAD'?4:m.pg.length}`,942,30,30,WH,'right');const f=flag(s,s.m);if(f){if(m.y)box(626,13,96,34,YE);else fr(626,13,96,34,WH,3);t(f,674,31,28,m.y?'#111':WH)}box(8,52,944,2,GR);
  for(let ri=0;ri<3;ri++){const r=R[ri],y=54+ri*182,cx=c=>8+c*251,cw=239;box(8,y+180,944,2,GR);if(!r)continue;for(const [a,b,q,no] of r.g||[])head(q,cx(a),cx(b)+cw,y+(r.c.some(c=>c[7].k)?20:22),31,no);
   for(const e of r.c){const [c,wd,lb,,,,,x7]=e,v=String(val(s,e,ri)),x=cx(c);if(x7.b){t(lb[0],30,y+92,32,WH,'left',380,2);const nm=/^FILE/.test(lb[0]);t(v,nm?500:938,y+92,32,WH,nm?'center':'right',540,2);if(nm&&s.pg==0&&val(s,R[0].c[0],0)=='STORE')t('ENC1 : CHAR  ENC2 : POSITION',938,y+140,28,WH,'right',540);continue}
    const a=wd==3?740:wd==2?(c?490:m.n=='GAMMA'?356:486):cw,gr=(r.g||[]).some(q=>c>=q[0]&&c<=q[1]);
    if(x7.k)cc(x,y+100,a,74,x7.k,lb.at(-1),44),lb.length>1&&t(lb[0],x+a/2,y+32,31);
    else{const l=lb.filter(Boolean);l.forEach((q,i)=>t(q,x+a/2,y+(gr?66:72)-(l.length-1-i)*34,31,WH,'center',a+6,1));fr(x,y+94,a,80,'#e8e8e8',2,9)}
    const num=/^[+-]?\d+(\.\d+)?$/.test(v)&&!/^CAMERA NUM|^STORE NUM|^FILE N/.test(e[3]),yy=y+136;num?t(v,x+a-14,yy,v.length>6?38:46,WH,'right',a-26):t(v,wd==3?x+20:x+a/2,yy,35,x7.i&&/CABLE/.test(e[3])?'#77777a':WH,wd==3?'left':'center',a-12,1)}}
  fr(6,57+s.row*182,948,176,YE,5)}
 g.restore()}
return {W,H,S0,draw,val,key,flag,loc,get,ctl,mode,isOn,swk}})();
