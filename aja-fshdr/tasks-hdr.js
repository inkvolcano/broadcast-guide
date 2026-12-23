// Practice tasks for the FS-HDR: the tasks of the FS4 with the pages of this manual, and HDR tasks from its own examples.
{const P=['25, 42, 57','16, 101','19','80','31, 65, 66','116','117','19, 121, 122','19, 120','42, 67','72, 73','43, 65'];FS_TASKS.forEach((t,i)=>t.p=P[i]);
FS_TASKS[11].s[0][0]='Press CONFIG and turn SELECT to 2 FS-HDR Mode';
const C=(S,i)=>S.get('COLOR',i,'VID1');
FS_TASKS.unshift(
 {n:'Turn an SDR camera into HDR (HLG)',p:'49, 50',s:[['Press VID 1, then FORMAT, and choose 1920x1080p 59.94',S=>S.get('FORMAT','1','VID1')=='1920x1080p 59.94'],['Press COLOR and turn SELECT to 3.0 Transform. It is on Colorfront Engine-Live',S=>S.g=='COLOR'&&S.now().id=='3.0'],['Turn SELECT to 3.1. The input is SDR BT.709 100 Nits, so leave it',S=>S.g=='COLOR'&&S.now().id=='3.1'],['Turn SELECT to 3.2 and choose Hybrid Log Gamma BT.2100',S=>C(S,'3.0')=='Colorfront Engine-Live'&&C(S,'3.2')=='Hybrid Log Gamma BT.2100']]},
 {n:'Check how an HDR output looks in SDR',p:'44, 84, 85',s:[['Press VID 1, then COLOR, and set 3.2 to PQ BT.2020 1000 Nits',S=>C(S,'3.2')=='PQ BT.2020 1000 Nits'],['Set 3.3 SDR Preview to On',S=>C(S,'3.3')=='On'],['Compare on the monitor, and set it back to Off',S=>S.ev.adjust&&C(S,'3.3')=='Off'&&S.now()?.id=='3.3']]},
 {n:'Fine-tune the HDR picture and compare',p:'85, 87',s:[['Press VID 1, then COLOR, and set 4.0 Colorfront Engine to Adjust',S=>C(S,'4.0')=='Adjust'],['Turn SELECT to 4.18 Exposure and change it',S=>C(S,'4.18')],['Go back to 4.0 and choose Default. Your value is kept but not used',S=>C(S,'4.0')=='Default'&&C(S,'4.18')]]},
 {n:'Use a BBC table for HLG to SDR',p:'82, 94, 98',s:[['Press VID 1, then COLOR, and set 3.0 Transform to BBC HLG LUT',S=>C(S,'3.0')=='BBC HLG LUT'],['Turn SELECT to 17.1 and choose #9c, HLG > SDR Display Super',S=>C(S,'3.0')=='BBC HLG LUT'&&/^#9c/.test(C(S,'17.1'))]]})
}
