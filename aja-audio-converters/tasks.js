/* Practice tasks per unit. Each step: [text, check(sim)]. */
window.MC_TASKS=S=>{const C=S.C,A=C.aes,big=C.big,T=[],t=(n,go,...s)=>T.push({n,go,s}),R=()=>S.R,dip=(i,x)=>s=>s.dip[i-1]==x,map=(c,k)=>s=>s.R.map[c-1]?.[0]==k,on=['Put switch 1 on REMOTE, so the software may change settings.',s=>s.remote];
if(A){
 t('Add your sound and keep the sound of channels 1 to 8','dip/6',['Put switch 6, EMBD GRP, on 3/4. Your sound now goes to channels 9 to 16.',s=>s.dip[5]&&map(9,'new')(s)&&map(1,'in')(s)]);
 t('Listen to channels 9 to 16 of the signal','dip/7',['Put switch 7, DISEMBD GRP, on 3/4.',s=>s.dip[6]==1]);
 t('Replace only channels 1 and 2','dip/3',['Put switches 3, 4 and 5 on OFF. The other channels of the input stay.',s=>s.dip[2]&&s.dip[3]&&s.dip[4]&&map(1,'new')(s)&&map(3,'in')(s)]);
}else{
 t('Add your sound and keep the sound of channels 1 to 4','dip/4',['Put switch 4, EMBD GRP L, on 1. Your sound now goes to Group 2, channels 5 to 8.',s=>map(5,'new')(s)&&map(1,'in')(s)]);
 t('Put your sound on channels 13 to 16','dip/5',['Put switch 4, EMBD GRP L, on 1.',s=>s.dip[3]],['Put switch 5, EMBD GRP H, on 1.',s=>s.dip[3]&&s.dip[4]&&map(13,'new')(s)]);
 t('Listen to channels 9 to 12 of the signal','dip/7',['Leave switch 6 on 0 and put switch 7, DISEMBD GRP H, on 1.',s=>!s.dip[5]&&s.dip[6]==1])}
t('Send only your own sound','dip/8',['Put switch 8, PASS HANC, on OFF.',s=>s.dip[7]&&s.R.map.filter(x=>x?.[0]=='in').length==0]);
t('Take the sound out and add nothing','dip/2',[`Put switches 2 to ${A?5:3} on OFF. The output now has the same sound as the input.`,s=>s.E.e.every(x=>!x)&&s.E.pass]);
t('Do the same with the software','Audio-1/e1',on,['On the Audio-1 tab, set Ch 1/2 Embed to Off.',s=>s.remote&&s.v.e1=='Off'],[`Set Disembed from to ${A?'Groups 3/4':'Group 3'}.`,s=>s.remote&&s.v.dg==(A?'Groups 3/4':'Group 3')]);
if(A)t('Send Dolby sound through unchanged','Audio-2/s1',['Under Signals, choose Dolby on the AES inputs.',s=>s.aud=='dolby'],on,['On the Audio-2 tab, set all four SRC settings to Off.',s=>[1,2,3,4].every(i=>s.v['s'+i]=='Off')]);
else t('Connect consumer equipment','Audio-2/lev',on,['On the Audio-2 tab, set Full Scale Digital to +12dBu.',s=>s.v.lev=='+12dBu']);
if(big){t('Send sound without a video signal','Input/gen',['Under Signals, set SDI IN to No signal.',s=>s.in=='none'],on,['On the Input tab, set Enable to On.',s=>s.v.gen=='On'],['Set Video Format to 1080i50.',s=>s.v.gf=='1080i50']);
 t('Use the fiber input','Input/ins',['Under Signals, put a receiver in the unit.',s=>s.rx()],['Give OPTICAL IN a signal.',s=>s.opt!='none'],on,['On the Input tab, set Input Select to SFP.',s=>s.v.ins=='SFP'&&s.R.sel=='SFP'&&!s.R.err])}
t('Work with the second picture of a Level B signal',(big?'Input':'Audio-2')+'/lb',['Give SDI IN the 3G Level B signal.',s=>s.in=='lb'],on,['Set 3G-SDI Level B to Stream B.',s=>s.v.lb=='Stream B']);
t('Save your settings and bring them back','Audio-1/eg',on,['Change any setting in the software.',s=>s.preset||JSON.stringify(s.v)!=JSON.stringify(s.fac())],['Click Save Preset As….',s=>s.preset],['Click Revert to Factory Settings.',s=>s.faced],['Click Open Preset….',s=>s.opened&&s.faced]);
t('Give the unit its own name','Info/name',['Open the Info tab, type a name and click Set Name.',s=>s.name!=s.C.name]);
t('Install firmware','Update/go',['Open the Update tab and click Update. Wait for the bar.',s=>/Succ/.test(s.up)]);
return T};
