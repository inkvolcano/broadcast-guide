/* AK-HRP1005: the parts and jobs of the AK-HRP1015, with the pages and the differences of this manual. */
(()=>{const C=HRP1015_CONTROLS,T=HRP1015_TASKS,c=id=>C.find(x=>x.id==id);for(const x of [...C,...T])x.p=HRP05_P(x.p);
Object.assign(c('slot'),{spec:[['SD','8 MB to 2 GB'],['SDHC','4 to 32 GB'],['SDXC','Not supported']]});delete c('slot').warn;
c('irel').warn='Page 99 of the manual describes SENSE and COARSE another way round than page 41 does.';
c('prev').use='The pin table on page 136 says that pressing the iris lever closes the same contact.';
const k=c('ccu');k.spec.splice(5,0,['Pins 5 to 8','CAM No. A to D']);
c('lan').spec=c('lan').spec.map(s=>s[0]=='Longest cable'?[s[0],'100 m, straight cable, category 5e or better, shielded']:s);
c('lan').what='Network connection to up to 99 CCUs, or to a computer with the setup programs. It can also power the panel (PoE).'})();
