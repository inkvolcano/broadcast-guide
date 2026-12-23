/* Practice tasks. Each step: [text, check(sim)]. */
window.GM_TASKS=()=>{const T=[],t=(n,go,src,...s)=>T.push({n,go,src,s});
t('Turn one 12G cable into four 3G cables','Output/out','none',['Under Signals, choose One 12G, 3840x2160p59.94.',s=>s.src=='s12'],['Set 3G-SDI Mode to the level that your device needs, for example Level B-DL.',s=>s.src=='s12'&&s.v.m3=='Level B-DL'],['Set Output Mapping to 2SI.',s=>s.v.om=='2SI'&&s.R.n==4]);
t('Join four 3G cables into one 12G','Input/in','none',['Under Signals, choose Four 3G Level A, 4096x2160p59.94 (SQD).',s=>s.src=='q3a'],['On the Input tab, set Input SDI to Quad Link (SDI 1-4).',s=>s.v.in==GM_IN[7]],['On the Output tab, set Output SDI to Single Link (SDI 1).',s=>s.v.in==GM_IN[7]&&/Single/.test(s.v.out)&&s.R.lk=='12g']);
t('Find out why four cables do not work together','Timing/d','q3a',['Under Signals, tick SDI IN 1 arrives late.',s=>s.late||s.seenT],['Open the Timing tab. Links 2, 3 and 4 are about 60 pixels early.',s=>s.seenT],['Untick it again, as if you repaired the delay before SDI IN 1.',s=>s.seenT&&!s.late]);
t('Send one 12G signal to four devices','Output/da','s12',['Set Output SDI to Single Link (SDI 1).',s=>/Single/.test(s.v.out)],['Set DA Function to On.',s=>s.R.da&&s.R.n==1]);
t('Put two HD pictures on one 3G cable','Input/in','none',['Under Signals, choose Two separate 1.5G, 1920x1080p29.97.',s=>s.src=='ds'],['Set Input SDI to Dual Stream (SDI 1-2).',s=>s.src=='ds'&&/^Dual Stream/.test(s.v.in)]);
t('Take the second picture out of a Dual Stream signal','Input/in','s3d',['Set Input SDI to Data Stream B (SDI 1).',s=>/Stream B/.test(s.v.in)]);
t('Turn p60 into p59.94','Output/fr','s60',['On the Output tab, set Frame Rate to Fractional.',s=>s.v.fr=='Fractional']);
t('Change 3G Level A into Level B','Output/m3','s3a',['Set 3G-SDI Mode to Level B-DL.',s=>s.v.m3=='Level B-DL']);
t('Mark the picture as HLG','HDR Metadata/sdr','s12',['On the HDR Metadata tab, set SDR/HDR to HLG.',s=>s.v.sdr=='HLG'],['Set Colorimetry to BT.2020.',s=>s.v.sdr=='HLG'&&s.v.clm=='BT.2020']);
t('Save your settings and bring them back','Output/out','s12',['Change any setting.',s=>s.preset||JSON.stringify(s.v)!=JSON.stringify(s.fac())],['Click Save Preset As….',s=>s.preset],['Click Revert to Factory Settings.',s=>s.faced],['Click Open Preset….',s=>s.opened&&s.faced]);
t('Give the unit its own name','Info/name','s12',['Type a name and click Set Name.',s=>s.name!='12GM']);
return T};
