/* Key names and tallies of the lever key panels, as in the maker's photos. */
window.TPL=(()=>{
const T={k16:[['Edit1 Edit2 Audio Light','News  Floor Paris Pres1'],['ConfA Cams  Prod   Dir ','Tel1  OB 12  RT    QRS ']],k16p:[[' MCR   PA   EDIT1 EDIT2','SloMo Flame TOWER Main '],['EDIT3 ----- Tel1  Tel2 ','cam1  cam2  cam3   QRS ']],k24:Array(3).fill(['Edit1 Edit2 Audio Light','News  Floor Paris Pres1']),
 k32:[['MIUDT PROG  DECT  MIUVP USBCS USBVP FDESK GRP1 ','TEL1  IFBP1 GSM02 GSM03 MAINC MAINL REM01 REM02'],['REM03 REM04 EXT01 MIUVP USBCS USBVP GSM02 GSM02','GSM03 VHF01 VHF02       MIUVP USBCS USBVP <  > ']],k8:[['','']]};
/* lit lights in the photos: key, row, 0 red (speak) or 1 yellow (listen) */
const ON={k16:['0,0,0','2,0,1','2,1,0','4,0,0','4,0,1','7,0,0','5,1,0','5,1,1'],k16p:['0,0,0','2,0,0','6,0,0','7,0,0','5,1,0','6,1,0'],k24:[0,4,8].flatMap(i=>[i+',0,0',i+2+',0,1',i+2+',1,0']),k32:['0,0,0','4,0,0','4,0,1','6,0,0','6,0,1','7,0,0','7,0,1','12,0,0','12,0,1','1,1,0','4,1,0','8,1,0','10,1,0','13,1,0','13,1,1']};
const lcd=(c,w,h,s,id,j)=>{const bl=id=='k8',off=s.pwr===0,g=c.createLinearGradient(0,0,0,h),K=bl?['#1c2f78','#101c52']:id=='k32'?['#0f3a3c','#0a2a2c']:id=='k16p'?['#1c2210','#14180c']:['#2f4a25','#1c3318'];g.addColorStop(0,off?'#0c0f0c':K[0]);g.addColorStop(1,off?'#080a08':K[1]);c.fillStyle=g;c.fillRect(0,0,w,h);if(off)return;
 const t=T[id]?.[j]||[],n=t[0]?.length;if(!n)return;c.fillStyle=id=='k32'?'#7fd8cf':id=='k16p'?'#a9bf3a':'#7be04a';c.font=`700 ${h*.46}px "Liberation Mono",Consolas,monospace`;c.textBaseline='middle';const cw=w*.95/n;c.textAlign='center';t.forEach((l,r)=>[...l].forEach((q,i)=>{c.save();c.translate(w*.025+cw*(i+.5),h*(r?.74:.28));c.scale(Math.min(1.1,cw/(h*.46*.6)),1);c.fillText(q,0,0);c.restore()}))};
/* red and green LED displays of the 10 key panel: no text in any photo */
const seg=(c,w,h,s)=>{c.fillStyle='#050505';c.fillRect(0,0,w,h);const q=w/10,on=s.pwr!==0;for(let i=0;i<10;i++){c.fillStyle=on?(i%2?'#0b4a2c':'#6d100d'):(i%2?'#062015':'#2a0807');c.fillRect(i*q+2,1,q-4,h-2);for(let j=0;j<5;j++){const x=i*q+8+j*(q-16)/5;c.fillStyle=on?(i%2?'#127a48':'#a01c15'):(i%2?'#0a2f20':'#3a0c0a');for(let a=0;a<5;a++)for(let b=0;b<7;b++){c.beginPath();c.arc(x+4+a*(q-16)/5/6.2,h*.14+b*h*.12,1.6,0,7);c.fill()}}}};
const led=(s,id,i,r,t)=>(ON[id]||[]).includes(i+','+r+','+t);
return{T,lcd,seg,led}})();
