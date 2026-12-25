/* The three monitors in the SmartView manual of October 2026, and two earlier ones from the manual of May 2021 (k4, hd). Sizes in mm, from Blackmagic's own size drawings and specification sheets.
   one = one screen, keys = the row of 13 buttons. */
window.SV_DOC='https://documents.blackmagicdesign.com/UserManuals/SmartViewManual.pdf';
window.SV_OLD='https://proland.ru/upload/iblock/ceb/56z6nordbyawih3m2v08yc26tbk4eu5v.pdf';window.SV_DOCOF=m=>m.k4||m.hd?SV_OLD:SV_DOC;
window.SVM=[
 {id:'smartview-4k-g3',n:'SmartView 4K G3',g3:1,one:1,keys:1,H:266,D:69.85},
 {id:'smartview-duo',n:'SmartView Duo',H:133.3,D:35.05},
 {id:'smartscope-duo-4k',n:'SmartScope Duo 4K',scope:1,H:133.3,D:32},
 {id:'smartview-4k',n:'SmartView 4K (2014)',k4:1,one:1,keys:1,H:266,D:69.85},
 {id:'smartview-hd',n:'SmartView HD',hd:1,one:1,H:266,D:35.05}];
/* the 13 keys of the SmartView 4K G3 and the SmartView 4K, from left to right: id, printed text */
window.SV_KEYS=[['input','INPUT'],['disp','DISP'],['hv','H/V\nDELAY'],['blue','BLUE\nONLY'],['zoom','ZOOM'],['peak','PEAK'],['lut1','3D\nLUT 1'],['lut2','3D\nLUT 2'],['hmark','H\nMARK'],['vmark','V\nMARK'],['up','△'],['down','▽'],['pwr','⏻']];
