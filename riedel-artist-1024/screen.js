/* The Info display of the Artist-1024, 176 x 264 dots, drawn after figures 5, 6 and 7 and the two status pictures in manual 8.7, pages 12 and 13.
   Only those pictures are drawn: s.v = 'off', 'main', 'sic' (bay 1) or 'nic' (bay 3). s.bay = chosen bay. The maker's logo is left out: plain letters take its place. */
window.A1K={W:176,H:264,
 draw(x,w,h,s){
  const K='#101010',v=s.v||'main',bay=s.bay||1,q=w/176;x.setTransform(q,0,0,q,0,0);x.fillStyle='#fff';x.fillRect(0,0,176,264);x.strokeStyle=x.fillStyle=K;x.lineWidth=1;x.textBaseline='middle';
  const t=(str,X,Y,a='left',c=K,z=11.5,f=600)=>{x.fillStyle=c;x.font=`${f} ${z}px Arial,Helvetica,sans-serif`;x.textAlign=a;x.fillText(str,X,Y)},box=(X,Y,W,H)=>x.strokeRect(X+.5,Y+.5,W,H),bar=(X,Y,W,H)=>{x.fillStyle=K;x.fillRect(X,Y,W,H)};
  if(v=='off'){t('RIEDEL',88,33,'center',K,30,700);bar(0,68,176,65);bar(0,199,176,65);t('ARTIST-1024',88,104,'center','#fff');t('32 ports licensed',88,169,'center');t('SN: 9999123123123',88,234,'center','#fff')}
  else if(v=='main'){t('R',19,29,'center',K,38,700);t('ARTIST-1024',56,14.5,'left',K,11.4);t('0/32 PORTS',56,31.5,'left',K,11.4);t('IP:192.168.42.218',56,48.5,'left',K,11.4);
   for(let i=0;i<5;i++)for(const y of [63,150])box(4+i*34,y,34,87);
   const card=(i,low,a,b)=>{const X=4+i*34,c=X+17,Y=(y)=>low?300-y:y,r=(y,H)=>low?300-y-H:y;box(X,r(94,36),34,36);t(a,c,low?215:72,'center',K,11);t(b,c,low?228:85,'center',K,11);t('R',c,Y(112),'center',K,18,700);
    for(const d of [2,18]){bar(X+d,r(132,17),15,17);x.strokeStyle='#fff';x.lineWidth=1.6;const y=r(132,17);x.beginPath();x.moveTo(X+d+3,y+3);x.lineTo(X+d+12,y+14);x.moveTo(X+d+12,y+3);x.lineTo(X+d+3,y+14);x.stroke();x.strokeStyle=K;x.lineWidth=1}};
   card(0,0,'AES','67');card(2,0,'FIBR','1K');card(2,1,'FIBR','1K');bar(4+((bay-1)%5)*34,bay<6?57:240,34,3.4)}
  else{const n=v=='nic';box(1,1,173,262);box(3,3,169,31);box(3,3,35,31);t(n?'FIBR':'AES',20.5,12.5,'center',K,11);t(n?'1K':'67',20.5,26,'center',K,11);t(n?'active':'0/32 ports',106,22.5,'center');
   (n?[['Bay','3'],['ArtID','10'],['Node','ARTIST-1024'],['IPv4','192.168.42.218/24'],['GW','0.0.0.0'],['Serial',''],['Node','9999123123123'],['UIC','9999999102030']]:[['Bay','1'],['ArtID','10'],['SIC','UIC 1 - AES67'],['IPv4','192.168.42.200/24'],['Serial','9991020304000']]).forEach(([a,b],i)=>{const y=50+i*20;t(a,46,y,'right',K,11.2);t(':',50,y,'center',K,11.2);t(b,53,y,'left',K,11.2)})}
 }};
