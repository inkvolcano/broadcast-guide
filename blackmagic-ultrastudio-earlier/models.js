/* Earlier UltraStudio models and the Intensity Extreme. All sizes in mm. x = place on the connector side from the left, y = height from the middle of that side.
   Connector names and order: connection drawings in the manual of June 2013. Sizes and places: product photos and those drawings, with the connectors as ruler. */
window.USE=[
 {id:'pro',n:'UltraStudio Pro',yr:'2010',pg:82,cable:44,bus:'usb',
  f:{cin:{sdi:1,hdmi:1,comp:1,cvbs:1},cout:{sdi:1,hdmi:1,comp:1,cvbs:1},xlr:1,aes:1,sw:1,ref:1}},
 {id:'sdi',n:'UltraStudio SDI',pg:83,bus:'usb',W:130,D:58,H:24,R:9,con:[['bnc',16.3,0,'ref','REF IN'],['bnc',30.5,0,'sdiin','SDI IN'],['bnc',44.5,0,'sdiout','SDI OUT'],['hdmi',62,-.6,'hdmiout','HDMI OUT'],['db9',88.5,.4,'remote','REMOTE'],['usbb',110.9,.3,'usb','usb'],['hole',119.4,-2.6,'hole']],
  f:{cin:{sdi:1},cout:{sdi:1,hdmi:1},ref:1}},
 {id:'3d',n:'UltraStudio 3D',pg:75,cable:26,bus:'tb',W:182,D:107,H:22,R:7,pock:[[45.4,105,8.2,-7.6,11],[146.3,174.7,7.6,-3.4,5]],
  con:[['dc',11.4,.6,'dc','+12V'],['tb',29.6,-.8,'tb','bolt'],['bnc',53.3,.6,'sdiain','SDI IN A',-10.6],['bnc',67.8,.6,'sdibin','SDI IN B',-10.6],['bnc',82.6,.6,'sdiaout','SDI OUT A',-10.6],['bnc',96.9,.6,'sdibout','SDI OUT B',-10.6],['hdmi',115.7,1.6,'hdmiin','HDMI IN'],['hdmi',137.3,1.6,'hdmiout','HDMI OUT'],['brk',160.5,3,'brko','BREAKOUT',-4.6]],brk:{w:18.6,h:5.6,p:1.85,vp:1.45,scr:12.1,hex:5,L:3},
  f:{cin:{sdi:1,hdmi:1,comp:1,cvbs:1},cout:{sdi:1,hdmi:1,comp:1,cvbs:1},xlr:1,aes:1,ref:1}},
 {id:'express',n:'UltraStudio Express',pg:77,cable:26,bus:'tb',W:164,D:99,H:23,R:9.6,vent:1,pock:[[10.2,52.4,8.6,-7.4,11],[103.3,134.3,8.6,-7.4,11]],
  con:[['brk',31.1,1.4,'brko','BREAKOUT',-9.6],['hdmi',65.6,-1.8,'hdmiin','HDMI IN'],['hdmi',89.6,-1.8,'hdmiout','HDMI OUT'],['bnc',111.4,1.9,'sdiin','SDI IN',-12.6],['bnc',126.8,1.9,'sdiout','SDI OUT',-12.6],['tb',146,1,'tb','bolt'],['hole',153,-5.2,'hole']],brk:{w:24.9,h:8.4,p:2.29,vp:2.1,scr:16.65,hex:5.6,L:6},
  f:{cin:{sdi:1,hdmi:1,comp:1,cvbs:1},cout:{sdi:1,hdmi:1,comp:1,cvbs:1},xlr:1,aes:1,ref:1}},
 {id:'intensity-extreme',n:'Intensity Extreme',pg:68,cable:26,bus:'tb',W:134,D:77,H:23.5,R:9,vent:1,rca:1,
  con:[['brk',33.1,.4,'brko','BREAKOUT',.1],['hdmi',65.7,-1.8,'hdmiout','HDMI OUT'],['hdmi',88.8,-1.8,'hdmiin','HDMI IN'],['tb',111.3,1.2,'tb','bolt'],['hole',119,-5.4,'hole']],brk:{w:24.9,h:8.4,p:2.29,vp:2.1,scr:16.65,hex:5.6,L:6},
  f:{cin:{hdmi:1,comp:1,cvbs:1},cout:{hdmi:1,comp:1,cvbs:1},xlr:1,aes:1,rca:1}},
 ...[1,0].map(r=>({id:r?'mini-recorder':'mini-monitor',n:r?'UltraStudio Mini Recorder':'UltraStudio Mini Monitor',pg:r?81:80,bus:'tb',mini:1,rec:r,f:r?{cin:{sdi:1,hdmi:1}}:{cout:{sdi:1,hdmi:1}}}))];
window.DLK=USE;window.DL_WIN=m=>BP_WIN(m.n,m.f);
