/* AK-HRP1010: draws the touch panel. The screens follow pages 49 to 55, 69 to 130 of the manual and the update sheet. Used by the practice screen and by the 3D model. */
window.ROP_LCD=(()=>{const W=945,H=509,L=ROP_LISTS,M=ROP_MENU,K='#050505',GR='#d5d8d7',TL='#6c6b6d',LN='#59585a',WH='#fff',YE='#ffee00',COL={r:'#ff1212',g:'#00a24c',b:'#0a72c8'},GS=Object.keys(L);
const S0=()=>({scr:'status',sp:0,cm:0,g:'PAINT',lp:0,m:'PAINT SW',pg:0,row:0,v:{},on:{}});
const pages=s=>s.scr=='list'?Math.ceil(L[s.g].length/6):M[s.m].pg.length;
const key=(s,c,r=s.row)=>{let k=[s.m,s.pg,r,c].join('|');if(s.m=='MANUAL IP SETTING'&&r)k+='|'+val(s,0,0);return k};
/* value of the cell that starts in column c */
function val(s,c,r=s.row){const e=(M[s.m].pg[s.pg][r]||[]).find(x=>x[0]==c);if(!e)return '';
 if(s.m=='CONNECT SETTING'){if(/^CAM\d/.test(e[2]))return s.con?.[e[2]]||e[3];if(e[2]=='CONNECT MODE'&&!s.tmp?.[key(s,c,r)]){const n=val(s,0,0);return s.con?.[n]||(n=='CAM1'?'Serial':'NON')}}
 const k=key(s,c,r);if(s.tmp&&k in s.tmp)return s.tmp[k];if(k in s.v)return s.v[k];
 if(s.m=='MANUAL IP SETTING'&&r==1&&c==3)return String(19+ +val(s,0,0).slice(3));
 return e[3]}
const FN={GAMMA:3,FLARE:2,KNEE:7,'W.CLIP':6};
const swKey=n=>({GAMMA:'PAINT SW|0|0|3',FLARE:'PAINT SW|0|0|2',KNEE:'PAINT SW|0|1|3','W.CLIP':'PAINT SW|0|1|2','HD.D':'PAINT SW|1|0|0','UHD.D':'PAINT SW|1|0|1','SD.D':'PAINT SW|1|0|2'}[n]);
const at=(k,d,s)=>s.v[k]??d;
const DEFSW={GAMMA:'OFF',FLARE:'ON',KNEE:'OFF','W.CLIP':'OFF','HD.D':'ON','UHD.D':'ON','SD.D':'ON'};
const isOn=(s,n)=>swKey(n)?at(swKey(n),DEFSW[n],s)=='ON':!!s.on[n];
const VB='ROP VOL/BUTTON';
const ctl=(s,i)=>at(`${VB}|0|${i<4?0:1}|${i%4}`,['GAIN','GAMMA','KNEE','UHD.D','MATRIX'][i],s),mode=(s,i)=>at(`${VB}|0|${i<3?1:2}|${i<3?i+1:i-3}`,['FLARE','GAMMA','KNEE','W.CLIP','UHD.D'][i],s);
/* touch areas: [x, y, width, height, action, name] in the 945 x 509 picture */
function areas(s){const a=[];if(s.scr=='status'){a.push([0,82,40,96,'sp-','Page back'],[905,82,40,96,'sp+','Page on']);return a}
 if(s.scr=='assign')return a;
 if(s.scr=='kb'){for(const k of kb(s))a.push(k);return a}
 a.push([848,66,94,54,'back','Back'],[848,124,94,186,'up','Page up'],[848,316,94,190,'dn','Page down']);
 if(s.scr=='top')GS.forEach((g,i)=>a.push([4+(i%2)*421,128+(i>>1)*126,418,123,'g'+i,g]));
 else if(s.scr=='list')L[s.g].slice(s.lp*6,s.lp*6+6).forEach((m,i)=>a.push([4+(i%2)*421,128+(i>>1)*126,418,123,'m'+(s.lp*6+i),m]));
 else if(s.scr=='files')[0,1,2].forEach(i=>a.push([4,128+i*126,838,123,'file'+i,'FILE NAMAE'+(i+1)]));
 else M[s.m].pg[s.pg].forEach((r,i)=>r.length&&a.push([4,128+i*126,838,123,'row'+i,'Row '+(i+1)+': '+r.map(c=>c[2]).filter(Boolean).join(', ')]));
 return a}
const KB={l:['qwertyuiop','asdfghjkl','zxcvbnm'],s:['1234567890','!"#$%^&*(',')-+=[];'],t:['1234567890',"'/,.\\{}:\"",'|<>?`_~']};KB.u=KB.l.map(x=>x.toUpperCase());
function kb(s){const a=[],w=94.5,h=93,y=n=>128+n*95,L=KB[s.kb.p];[...L[0]].forEach((c,i)=>a.push([i*w,y(0),w-4,h-4,'k'+c,c]));[...L[1]].forEach((c,i)=>a.push([(i+.5)*w,y(1),w-4,h-4,'k'+c,c]));
 const sy=s.kb.p=='s'||s.kb.p=='t';a.push([0,y(2),w-4,h-4,sy?'ksym':'kcap',sy?'/?_':'A-a']);[...L[2]].forEach((c,i)=>a.push([(i+1)*w,y(2),w-4,h-4,'k'+c,c]));a.push([9*w-24,y(2),w+20,h-4,'kbs','BS'],[0,y(3),w-4,h-4,'kesc','↩'],[2*w-4,y(3),w*1.5-4,h-4,'knum','123\n!$&'],[3.5*w,y(3),w*1.5-4,h-4,'k ','␣'],[5*w,y(3),w*1.5-4,h-4,'kleft','◀'],[6.5*w,y(3),w*1.5-4,h-4,'kright','▶'],[8*w+30,y(3),2*w-34,h-4,'kent','ENTER']);return a}
function draw(g,w,h,st){const s=st&&st.scr?st:S0();g.save();g.scale(w/W,h/H);g.fillStyle=K;g.fillRect(0,0,W,H);
 const box=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},fr=(x,y,a,b,c,l=2)=>{g.strokeStyle=c;g.lineWidth=l;g.strokeRect(x,y,a,b)};
 const t=(q,x,y,z,c=WH,al='center',mw,sp=0,wt=700)=>{g.font=`${wt} ${z}px Arial,Helvetica,sans-serif`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';if('letterSpacing' in g)g.letterSpacing=sp+'px';mw?g.fillText(q,x,y,mw):g.fillText(q,x,y);if('letterSpacing' in g)g.letterSpacing='0px'};
 const lab=(q,x,y,a,b,c)=>{/* name, on one or two lines, standing on the bottom of its field */const p=q.split(' ');let l=[q];const z=31;g.font=`700 ${z}px Arial,Helvetica,sans-serif`;if(p.length>1&&(a<230||q.length>30)){let B=[1e9];for(let i=1;i<p.length;i++){const u=p.slice(0,i).join(' '),v=p.slice(i).join(' '),m=Math.max(g.measureText(u).width,g.measureText(v).width);if(m<B[0])B=[m,u,v]}if(g.measureText(q).width>a-14||/ (SW|TEMP|LEVEL|FRQ|SHADING|MATRIX|CLIP|GAMMA)$|^(POSI|CONTROL|MODE|H SAW|H PARA|V SAW|V PARA|SAT|PHASE)/.test(q))l=[B[1],B[2]]}
  l.forEach((n,i)=>t(n,x+a/2,y+b-18-(l.length-1-i)*30,z,c,'center',a-8))};
 const head=(ti,pg)=>{t('C01:AK-UC4000',8,31,38,WH,'left',0,4);t(ti,8,95,38,WH,'left',pg?660:0,4);if(pg)t(pg,832,95,38,WH,'right');box(0,60,W,2,'#333');box(848,66,94,54,TL);g.strokeStyle='#ddd';g.lineWidth=4;g.beginPath();g.moveTo(878,86);g.lineTo(908,86);g.arc(908,94,8,-Math.PI/2,Math.PI/2);g.lineTo(880,102);g.moveTo(886,78);g.lineTo(877,86);g.lineTo(886,94);g.stroke();box(848,124,94,186,TL);box(848,316,94,190,TL);t('▲',895,216,30);t('▼',895,412,30);
  /* touch icon of version 1.10 */g.strokeStyle='#ddd';g.lineWidth=3;fr(884,8,24,16,'#ddd',3);g.beginPath();g.moveTo(892,52);g.lineTo(884,40);g.moveTo(893,42);g.lineTo(893,22);g.lineTo(898,22);g.lineTo(898,34);g.lineTo(912,37);g.lineTo(910,54);g.lineTo(892,54);g.stroke()};
 const tile=(i,n)=>{const x=4+(i%2)*421,y=128+(i>>1)*126;box(x,y,418,123,TL);if(!n)return;t(n,x+16,y+28,30,WH,'left',390,3);g.strokeStyle=WH;g.lineWidth=5;g.beginPath();g.moveTo(x+382,y+62);g.lineTo(x+398,y+80);g.lineTo(x+382,y+98);g.stroke()};
 if(s.scr=='status'||s.scr=='assign'){const cell=(i,y,a,b)=>{const x=5+i*169;fr(x,y,164,66,'#777');b?(t(a,x+82,y+20,26,WH,'center',150,3),t(b,x+82,y+48,26,WH,'center',150,3)):t(a,x+82,y+35,29,WH,'center',150,4)};
  const line=(mode_,y)=>{for(let i=0;i<5;i++)mode_?cell(i,y,mode(s,i),isOn(s,mode(s,i))?'ON':'OFF'):cell(i,y,ctl(s,i));fr(850,y,86,66,'#777');t(mode_?'2/2':'1/2',893,y+35,29)};
  if(s.scr=='assign'){line(0,8);line(1,80);const b=(x,y,a,c,v)=>{t(a,x+118,y,26,WH,'center',220,4);if(c)t(c,x+118,y+26,26,WH,'center',220,4);fr(x,y+44,230,52,'#777');t(v,x+115,y+71,29,WH,'center',220,4)};b(4,170,'ASSIGN','BUTTON',at(VB+'|0|2|2','U.CHRM',s));b(240,170,'USER','ASSIGN',at(VB+'|0|2|3','GAIN',s));b(4,332,'SETTING','',s.set||'-')}
  else{line(s.cm,8);box(0,82,38,96,TL);box(907,82,38,96,TL);t('◀',19,131,22);t('▶',926,131,22);
   if(s.sp==0){t('CAM RCV :',64,131,33,WH,'left',0,5);t('CCU RCV :',490,131,33,WH,'left',0,5);for(let i=0;i<5;i++){box(292+i*37,117,28,28,YE);box(712+i*37,117,28,28,YE)}box(473,90,2,80,'#777')}
   if(s.sp==1){t('C01:AK-UC4000',240,131,34,WH,'center',0,4);t('UHD(59.94)',690,113,32,WH,'center',0,4);t('2160/59.94p',690,150,32,WH,'center',0,4);box(473,90,2,80,'#777')}
   if(s.sp==2)[['SCENE','1'],['ND','2'],['CC','A'],['ECC','15000K'],['SHT','1/100']].forEach(([a,b],i)=>{const x=124+i*174;t(a,x,111,31,WH,'center',0,4);t(b,x,154,31,WH,'center',0,4);if(i)box(x-88,90,2,80,'#777')});
   if(s.sp==3){t('G/L : INT',255,131,34,WH,'center',0,4);t('DRS : '+at('PAINT SW|0|1|1','ON',s),700,131,34,WH,'center',0,4);box(473,90,2,80,'#777')}
   const blk=(y,a,vals,b,bv,al)=>{box(8,y,300,1.5,'#777');box(400,y,300,1.5,'#777');t(a,352,y,30,WH,'center',0,5);t(b,825,y,30,WH,'center',0,4);[['R','r'],['G','g'],['B','b']].forEach(([n,c],i)=>{const x=6+i*236;t(n,x+110,y+36,30);box(x,y+58,224,14,COL[c]);fr(x,y+60,224,52,'#777');t(vals[i],x+214,y+92,31,WH,'right',0,4)});box(714,y+58,224,14,'#636264');fr(714,y+60,224,52,'#777');al?t(bv,825,y+92,31,WH,'center',0,4):t(bv,928,y+92,31,WH,'right',0,4)};
   blk(196,'GAIN',['+100','0','-31'],at(VB+'|1|0|1','UHD',s)+' DTL','+6');blk(330,'PED',['-19','0','+25'],'TEMP','3200',1)}
  t('C',10,480,34,YE,'left');t('O',606,480,34,YE,'center');for(let i=0;i<16;i++)i==6?box(258,464,28,34,YE):box(54+i*34,470,13,22,'#929294');t('F9999',845,478,34,WH,'center',0,4)}
 else if(s.scr=='kb'){t(s.kb.t,10,66,38,WH,'left',330,4);const x=s.kb.t.length>10?410:310;fr(x,28,W-x-12,72,'#888',3);t(s.kb.x,x+14,66,40,WH,'left',W-x-40);g.font='700 40px Arial,Helvetica,sans-serif';box(x+14+Math.min(W-x-40,g.measureText(s.kb.x.slice(0,s.kb.c)).width),42,3,46,YE);
  for(const [a,b,c,d,ac,n] of kb(s)){box(a,b,c,d,'#565557');const on=(ac=='kcap'&&s.kb.p=='u')||(ac=='ksym'&&s.kb.p=='t')||(ac=='knum'&&/[st]/.test(s.kb.p));if(on)fr(a+3,b+3,c-6,d-6,YE,5);const q=n.split('\n');q.forEach((z,i)=>t(z,a+c/2,b+d/2+(i-(q.length-1)/2)*32,q.length>1?28:n.length>3?32:38,WH,'center',c-10))}}
 else if(s.scr=='top'){head('MENU','1/1');for(let i=0;i<6;i++)tile(i,GS[i]&&`[${i+1}] ${GS[i]}`)}
 else if(s.scr=='list'){head(s.g,`${s.lp+1}/${pages(s)}`);for(let i=0;i<6;i++){const n=L[s.g][s.lp*6+i];tile(i,n=='BLACK SHADING'?'BLACK':n)}}
 else if(s.scr=='files'){head(s.m,'1/*');for(let i=0;i<3;i++){const y=128+i*126;fr(5,y,836,122,LN);t('FILE NAMAE'+(i+1),16,y+42,32,WH,'left');t('YYYY/MM/DD hh:mm:ss',832,y+88,32,WH,'right')}}
 else{head(s.m,`${s.pg+1}/${s.m=='CAM IP SEARCH'?34:pages(s)}`);const cw=209.5;for(let r=0;r<3;r++){const y=128+r*126,R=M[s.m].pg[s.pg][r]||[];box(4,y,838,78,GR);
   for(let c=1;c<4;c++)if(!R.some(e=>e[0]<c&&e[0]+e[1]>c))box(4+c*cw-1,y,2,120,'#8d8f8e');
   R.forEach(e=>{const f=e[6]||{},x=4+e[0]*cw,a=e[1]*cw;let l=e[2],ink='#111';if(f.k){box(x+1,y+2,a-3,74,COL[f.k]);ink=WH;const q=/^(H|V) (SAW|PARA) (R|G|B)$/.exec(l);if(q){l='';t(q[3],x+a/2,y+58,29,WH);if(q[3]=='G')t(q[1]+' '+q[2],x+a/2,y+20,29,WH);else box(x+6,y+18,a-14,4,WH);if(q[3]=='G'){box(x+2,y+18,32,4,WH);box(x+a-36,y+18,32,4,WH)}}}
    if(/^NEW (ID|PASSWORD)$/.test(l)&&!s.acc)ink='#e00000';if(l)lab(l,x,y,a,78,ink);
    let v=String(val(s,e[0],r));const num=/^[+-]?\d+(\.\d+)?$/.test(v)&&!f.q&&!/^CAM|^UCU/.test(e[2]);if(l=='CAM No.'&&v=='NoAssign')t(v,x+a/2,y+100,31,'#ff8a1e');else if(num)t(v,x+a-8,y+100,31,WH,'right');else t(v,x+a/2,y+100,31,f.i&&/CABLE/.test(l)?'#9a9a9c':WH,'center',a-8)});
   box(4,y+121,838,3,LN)}}
 g.restore()}
return {W,H,S0,draw,areas,val,key,pages,GS,ctl,mode,isOn,swKey,DEFSW}})();
