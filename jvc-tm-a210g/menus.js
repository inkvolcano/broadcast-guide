/* Menus of the JVC TM-A210G, A170G, A101G, A140E and A14E, from JVC's instructions:
   210 LCT1357-002A-H and 101 LCT1024-001C-H (PDF page = printed + 2), 170 LCT1422-002A-H, 14 LCT2141-002A-H and 140 LCT2142-002A-H (PDF page = printed).
   t topic (PG gives the printed page in each manual), n name, what, w note, o values, num [lowest, highest], d first value (table of initial settings),
   m only these models, per 'in' kept per input, 'ct' kept per colour temperature. */
const IDS=['210','170','101','140','14'],NAMES={210:'TM-A210G',170:'TM-A170G',101:'TM-A101G',140:'TM-A140E',14:'TM-A14E'},BIG=['210','170','101'],S7=['140','14'],CT=['210','170'];
const PG={safety:[2,2,2,2],burn:[3,2,3,2],front:[4,4,4,4],rear:[5,5,5,5],mains:[6,6,6,5],basic:[7,7,7,6],menu:[8,8,8,7],setup:[9,9,9,8],items:[10,10,10,9],reset:[11,11,11,10],conn:[12,12,12,11],conn2:[13,13,12,11],ext:[12,14,12,0],trouble:[14,15,13,12],spec:[15,16,14,13],dim:[16,17,15,14]};
const COL={210:0,170:1,101:2,140:3,14:3},pageOf=(t,m)=>{const p=PG[t]&&PG[t][COL[m]];if(!p)throw Error('no page for '+t+' in '+m);return p},pagesOf=(t,m)=>[...new Set([t].flat().map(x=>pageOf(x,m)))];
const FILE={210:'LCT1357-002A-H_EN',170:'LCT1422-002A-H_EN',101:'LCT1024-001C-H',140:'LCT2142-002A-H-EN',14:'LCT2141-002A-H-EN'},urlOf=m=>`https://manuals.jvckenwood.com/download/files/${FILE[m]}.pdf`,offOf=m=>m=='210'||m=='101'?2:0;
const sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0'),is7=m=>S7.includes(m),WBN=m=>m=='170'?20:9,DN=m=>is7(m)?'PHASE':'CHROMA/PHASE';
const MENU=[
{n:'MENU',t:'menu',what:m=>'Press MENU to open it.'+(is7(m)?'':' It closes by itself after about 5 minutes.'),s:[
 {n:'SHARPNESS',t:'menu',num:m=>[0,m=='170'?40:5],d:m=>m=='210'||m=='101'?3:0,what:'Sharpens the picture. 00 is the least.'},
 {n:'COLOR TEMP.',t:'menu',m:['170'],o:['6500','9300'],d:'6500',what:'The colour temperature of white. 9300 is bluer and 6500 is warmer.'},
 {n:'COLOR SYSTEM',t:'menu',o:['AUTO','NTSC','PAL'],ring:m=>m=='170'?[0,1,0,2]:0,d:'AUTO',what:'The colour system of the signal. AUTO picks NTSC or PAL by itself.',w:'JVC advises AUTO. Pick NTSC or PAL if the picture is not good with it.'},
 {n:'ASPECT RATIO',t:'menu',m:BIG,o:['4-3','16-9'],d:'4-3',what:'The shape of the picture. 16-9 makes the picture lower, with a black band above and below it.',w:'It shows REMOTE, and does not change, while ASPECT REMOTE is ON.'},
 {n:'COLOR TEMP.',t:'menu',m:['210'],o:['9300','6500'],d:'6500',what:'The colour temperature of white. 9300 is bluer and 6500 is warmer.'}]},
{n:'SET-UP MENU',t:'setup',what:m=>`Hold MENU and press ${DN(m)} to open it.`,s:[
 {n:'H. POSITION',t:['setup','items'],num:[-5,5],per:'in',d:0,what:'Moves the picture. Plus moves it to the right and minus to the left.',w:m=>m=='170'?'Kept for VIDEO A, VIDEO B and Y/C separately. Pick the input first.':'Kept for each input. Pick the input first.'},
 {n:'V. POSITION',t:['setup','items'],m:['170'],num:[-5,5],per:'in',d:0,what:'Moves the picture. Plus moves it up and minus down.',w:'Kept for VIDEO A, VIDEO B and Y/C separately. Pick the input first.'},
 {n:'WHITE BALANCE',t:['setup','items'],wb:1,what:'Adjusts white. The - button opens the drive levels and the + button the cut-off points.',w:m=>CT.includes(m)?'Kept for each colour temperature. Pick 6500 or 9300 in the MENU first.':'',s:[
  ...['R','B'].map(c=>({n:c+'. DRIVE',t:'items',k:'drv',num:m=>[-WBN(m),WBN(m)],per:m=>CT.includes(m)?'ct':0,d:0,what:`The drive level of ${c=='R'?'red':'blue'}.`,w:m=>CT.includes(m)?'Kept for each colour temperature.':''})),
  ...['R','G','B'].map(c=>({n:c+'. CUT OFF',t:'items',k:'cut',num:m=>[-WBN(m),WBN(m)],per:m=>CT.includes(m)?'ct':0,d:0,what:`The cut-off point of ${{R:'red',G:'green',B:'blue'}[c]}.`,w:m=>CT.includes(m)?'Kept for each colour temperature.':''}))]},
 {n:'CONTROL LOCK',t:'items',o:['OFF','ON'],d:'OFF',what:'Locks the buttons on the front. A locked button shows CONTROL LOCK ON! for about 3 seconds.',w:'Power, volume and the SET-UP MENU still work. The lock stays on when you switch the monitor off.'},
 {n:'STATUS DISPLAY',t:'items',m:BIG,o:['OFF','ON'],d:'ON',what:'Shows PAL or NTSC for about 3 seconds when you switch the monitor on or change the input.',w:'It works with COLOR SYSTEM at AUTO.'},
 {n:'INPUT REMOTE',t:['items','ext'],m:BIG,o:['OFF','ON'],d:'OFF',what:'Lets a contact on the REMOTE connector pick the input: open is input A and closed is input B.',w:'The A and B buttons then show REMOTE ON! for about 3 seconds.'},
 {n:'ASPECT REMOTE',t:['items','ext'],m:BIG,o:['OFF','ON'],d:'OFF',what:'Lets a contact on the REMOTE connector pick the shape: open is 4:3 and closed is 16:9.',w:'ASPECT RATIO in the MENU then shows REMOTE and does not change.'}]}];
/* the menu of one model */
const F1=(x,m)=>typeof x=='function'?x(m):x;
const menuOf=m=>{const f=l=>l.filter(i=>!i.m||i.m.includes(m)).map(i=>{const c={...i};for(const k of ['o','d','what','w','num','per','ring'])c[k]=F1(i[k],m);c.p=pagesOf(i.t,m);if(i.s)c.s=f(i.s);return c});return f(MENU)};
const optT=i=>i.num?`${i.num[0]?sg(i.num[0]):'00'} to ${sg(i.num[1])}`:i.o?i.o.join(', '):'';
function menuTabs(m){return menuOf(m).map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:optT(i),go:[...path,i.n].join('>')});if(i.s)walk(i.s,[...path,i.n])}};walk(t.s,[t.n]);return {n:t.n,what:t.what,p:t.p,items:out}})}
