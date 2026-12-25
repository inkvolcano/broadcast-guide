/* RED SCARLET, with the DRAGON or the MYSTERIUM-X sensor: the settings of this camera for ../red-shared/dsmcmenus63.js, epiccontrols.js, epicdevice.js and epicbody.js.
   Pages: guide 955-0020 v6.3 Rev. AF, 2019. formats: resolution, shape, width, height (p. 102 and 103). */
window.EPC={name:'SCARLET',scarlet:1,
 anaT:'SCARLET DRAGON: 2x with 5K 6:5. SCARLET MYSTERIUM-X: 5K FF with 1.3x and 2x, and 5K 1.22:1 with 2x.',
 fmtT:'The default is 4K with MYSTERIUM-X. The guide gives no default for DRAGON.',
 dragon:{fmt:'5K FF',fp:102,ana:(r,a)=>r=='5K'&&a=='6:5'?['2x']:[],maxfps:'DRAGON: 12 fps burst in 6K full format, up to 48 fps in 5K full format and up to 150 fps in 2K 2.4:1',short:[['5K 6:5','2x']],
  formats:"6K FF 6144 3160|6K 3:2 4752 3160|6K 6:5 3792 3160|5K FF 5120 2700|5K 2:1 5120 2560|5K 2.4:1 5120 2160|5K 16:9 4800 2700|5K 6:5 3240 2700|4K FF 4096 2160|4K 2:1 4096 2048|4K 2.4:1 4096 1728|4K 16:9 3840 2160|4K 6:5 2592 2160|3K FF 3072 1620|3K 2:1 3072 1536|3K 2.4:1 3072 1296|3K 16:9 2880 1620|3K 6:5 1944 1620|2K FF 2048 1080|2K 2:1 2048 1024|2K 2.4:1 2048 864|2K 16:9 1920 1080|2K 6:5 1296 1080"},
 mx:{mx:1,fmt:'4K FF',fp:103,formats:RED_MX,ana:(r,a)=>r=='5K'&&a=='FF'?['1.3x','2x']:a=='1.22:1'?['2x']:[],maxfps:'this guide gives no highest value for MYSTERIUM-X',short:[['5K 1.22:1','2x']]}};
window.epicTree=mx=>DSMC_V63({...EPC,...(mx?EPC.mx:EPC.dragon),mx:mx?1:0});window.EPT=epicTree(0);window.EPM=epicTree(1);
