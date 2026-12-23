/* AK-HRP1015: draws the display. The screens follow pages 38 and 42 to 122 of the manual. Used by the practice screen and by the 3D model. */
window.ROP15_LCD=(()=>{const W=960,H=596,M=ROP15,K='#1b191b',WH='#fff',YE='#fff100',GR='#c3c4c6',COL={r:'#ed1c24',g:'#4bb848',b:'#4fc4f0'};
const S0=()=>({scr:'status',sp:0,k1:0,k2:0,cur:0,m:0,pg:0,row:0,v:{},sc:0,cam:{}});
const key=(s,c,r=s.row)=>[s.m,s.pg,r,c].join('.');
const raw=(s,m,pg,r,c)=>{const k=[m,pg,r,c].join('.'),e=M[m].pg[pg]?.[r]?.c.find(x=>x[0]==c);return s.v[k]??e?.[4]??''};
/* value shown in a cell */
function val(s,e,r){const k=key(s,e[0],r);if(s.tmp&&k in s.tmp)return s.tmp[k];const q=/^SCENE(\d)$/.exec(e[3]);if(q&&M[s.m].n=='SCENE')return s.sc==q[1]?'ON':'OFF';return s.v[k]??e[4]}
const flag=(s,m)=>{const f=M[m].fl;if(!f)return '';if(!M[m].fr)return f;const [r,c]=M[m].fr.split('.').map(Number),k=[m,r>>1,r&1,c].join('.');return s.v[k]??f};
const bar=s=>s.scr=='status'?['PAGE\nPREV','SELECT\nKNOB1','SELECT\nKNOB2','','PAGE\nNEXT']:s.scr=='menu'?['PAGE\nPREV','PAGE\nNEXT','EXEC','▲','▼']:['EXIT','','','▲','▼'];
const K1=['GAIN','SKIN','TEMP','GAM'],K2=['PED','FLARE','B.GAM'];
function draw(g,w,h,st){const s=st&&st.scr?st:S0();g.save();g.scale(w/W,h/H);g.fillStyle=K;g.fillRect(0,0,W,H);
 const box=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},rr=(x,y,a,b,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath()},fr=(x,y,a,b,c,l=2,r=0)=>{g.strokeStyle=c;g.lineWidth=l;if(r){rr(x,y,a,b,r);g.stroke()}else g.strokeRect(x,y,a,b)};
 const t=(q,x,y,z,c=WH,al='center',mw,sp=0)=>{g.font=`600 ${z}px "Open Sans","Noto Sans",Verdana,Arial,sans-serif`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';if('letterSpacing' in g)g.letterSpacing=sp+'px';mw?g.fillText(q,x,y,mw):g.fillText(q,x,y);if('letterSpacing' in g)g.letterSpacing='0px'};
 const tw=(q,z)=>{g.font=`600 ${z}px "Open Sans","Noto Sans",Verdana,Arial,sans-serif`;return g.measureText(q).width};
 /* names of the five function buttons */
 box(0,0,W,85,GR);bar(s).forEach((n,i)=>{g.fillStyle=K;rr(14+i*189,-14,178,86,10);g.fill();const q=n.split('\n');q.forEach((l,j)=>t(l,103+i*189,q.length>1?20+j*33:36,/[▲▼]/.test(l)?34:31,WH,'center',170,/[▲▼]/.test(l)?0:2))});
 const head=(q,x0,x1,y,z=33)=>{const m=(x0+x1)/2,a=tw(q,z)/2+10;box(x0,y-3,m-a-x0,6,WH);box(m+a,y-3,x1-m-a,6,WH);t(q,m,y,z)};
 const cell=(x,y,a,b,col,name)=>{if(col){const hh=46;g.save();rr(x,y-hh,a,b+hh,12);g.fillStyle=COL[col];g.fill();g.fillStyle=K;rr(x+6,y,a-12,b-6,7);g.fill();g.restore();t(name,x+a/2,y-hh/2+1,31)}else fr(x,y,a,b,'#e8e8e8',2,9)};
 const iris=()=>{const y=572;t('C',38,y,32,YE);t('O',724,y,32,YE);for(let i=0;i<16;i++)i==8?box(64+i*40,y-20,24,38,YE):box(68+i*40,y-14,14,28,'#d5d5d5');box(72,y+16,622,5,'#ed1c24');t('F5.6',838,y,32,WH,'center',0,4)};
 if(s.scr=='status'){[[14,240],[276,470],[768,180]].forEach(([x,a])=>fr(x,96,a,34,GR));
  if(s.sp==0){t('CAM RCV :',30,164,32,WH,'left',200);t('CCU RCV :',538,164,32,WH,'left',200);for(let i=0;i<5;i++){box(238+i*48,146,40,40,'#fff25f');box(744+i*41,146,35,40,'#fff25f')}}
  if(s.sp==1){t('C01 : AK-HC5000',30,164,32,WH,'left',420,2);box(478,140,2,50,WH);t('FORMAT',500,152,26,WH,'left');t('1080/50p',936,176,30,WH,'right',0,2)}
  if(s.sp==2)[['SCENE',s.sc||'OFF'],['ND','2'],['CC','A'],['ECC','3200K'],['SHT','1/100']].forEach(([a,b],i)=>{const x=96+i*192;t(a,x,152,27,WH,'center',0,2);t(b,x,181,27,WH,'center',0,2);if(i)box(x-97,142,2,48,WH)});
  if(s.sp==3){t('G / L : INT',240,164,32,WH,'center',0,3);box(478,150,2,34,WH);t('DRS : OFF',710,164,32,WH,'center',0,3)}
  [[K1[s.k1],213,['+100','0','-31'],s.k1],[K2[s.k2],384,['-19','0','+25'],s.k2]].forEach(([n,y,v,k])=>{head(n,12,948,y,36);if(k){t('No picture of this in the manual',480,y+82,30,'#9fa3a6');return}['r','g','b'].forEach((c,i)=>{const x=12+i*352;cell(x,y+74,232,62,c,c.toUpperCase());t(v[i],x+212,y+104,42,WH,'right')})});iris()}
 else if(s.scr=='menu'){const p=Math.floor(s.cur/6),n=Math.ceil(M.length/6);t('MENU',36,114,32,WH,'left',0,3);t(`${p+1} / ${n}`,930,114,29,WH,'right');box(8,140,944,2,GR);for(let i=0;i<6;i++){const e=M[p*6+i],y=142+i*75;box(8,y+74,944,2,GR);if(e)t(e.no+' '+e.n,36,y+38,33,WH,'left',880,3)}
  fr(5,143+(s.cur%6)*75,950,72,YE,5)}
 else{const m=M[s.m],R=m.pg[s.pg];t(m.n,34,110,32,WH,'left',560,3);t(`${s.pg+1} / ${m.pg.length}`,936,110,29,WH,'right');const f=flag(s,s.m);if(f){if(m.y)box(674,94,96,34,YE);else fr(674,94,96,34,WH,3);t(f,722,112,28,m.y?'#111':WH)}box(8,134,944,2,GR);
  R.forEach((r,ri)=>{const y=136+ri*204,cx=c=>12+c*350,cw=236;box(8,y+202,944,2,GR);if(!r.c.length)return;(r.g||[]).forEach(([a,b,q])=>head(q,cx(a),cx(b)+cw,y+26));
   r.c.forEach(e=>{const [c,wd,lb,,,,,f]=e,v=String(val(s,e,ri)),x=cx(c);if(f.b){t(lb[0],34,y+104,32,WH,'left',400,3);v=='-'?t(v,560,y+104,32):t(v,930,y+104,32,WH,'right',540,2);return}
    const a=wd==3?690:wd==2?(M[s.m].n=='SD CARD LOAD'?590:350):cw,g1=(r.g||[]).some(q=>c>=q[0]&&c<=q[1]);
    if(f.k){cell(x,y+(lb.length>1?106:98),a,74,f.k,lb.at(-1));if(lb.length>1)t(lb[0],x+a/2,y+38,32)}
    else{const L=lb.filter(Boolean);L.forEach((q,i)=>t(q,x+a/2,y+(g1?72:80)-(L.length-1-i)*32,32,WH,'center',a+40,1));cell(x,y+102,a,78)}
    const num=/^[+-]?\d+(\.\d+)?$/.test(v)&&!/^CAMERA|STORE NUM/.test(e[3]);const yy=y+(f.k&&lb.length>1?142:f.k?134:142);num?t(v,x+a-16,yy,v.length>5?40:50,WH,'right',a-30):t(v,x+(wd==3?22:a/2),yy,34,f.i&&/CABLE/.test(e[3])?'#77777a':WH,wd==3?'left':'center',a-16,1)})});
  fr(5,138+s.row*204,950,200,YE,5);iris()}
 g.restore()}
return {W,H,S0,draw,val,key,flag,bar,K1,K2}})();
