/* Menus of the JVC TM-H1950CG, H1750CG, H1900G, H1700G and H150CG, from JVC's instructions:
   1950/1750 LCT1025-003A-H, 1900/1700 LCT1092-003A-H (PDF page = printed + 2), 150 LCT1564-001B-H (PDF page = printed + 1).
   t topic (PG gives the printed page in each manual), n name, what, w note, o values, num [lowest, highest], d first value (table of initial settings),
   m only these models, per 'in' kept per input, 'ct' kept per colour temperature, sig: 'phase' not with PAL or RGB, 'chroma' not with RGB, 'compo' only component or SDI, 'make' only with REMOTE SYSTEM at MAKE. */
const CG=['1950','1750','150'],G2=['1900','1700'],B19=['1950','1750'];
const PG={safety:[2,2,2],burn:[3,3,2],front:[4,4,4],front2:[4,4,5],rear:[5,5,6],mains:[6,6,6],card:[7,0,7],sdi:[7,0,8],inst:[8,0,9],holder:[9,0,0],basic:[10,7,4],vol:[10,7,4],check:[11,8,4],blue:[11,0,5],status:[10,7,14],menu:[12,9,12],setup:[13,10,13],items:[14,11,14],sub:[14,11,13],reset:[15,12,11],conn:[16,13,6],conn2:[17,14,6],ext:[18,15,15],trouble:[19,16,16],trouble2:[19,16,17],spec:[20,17,18],dim:[21,18,19]};
const COL={1950:0,1750:0,1900:1,1700:1,150:2},pageOf=(t,m)=>{const p=PG[t]&&PG[t][COL[m]];if(!p)throw Error('no page for '+t+' in '+m);return p},pagesOf=(t,m)=>[...new Set([t].flat().map(x=>pageOf(x,m)))];
const FILE={1950:'LCT1025-003A-H_EN',1750:'LCT1025-003A-H_EN',1900:'LCT1092-003A-H_EN',1700:'LCT1092-003A-H_EN',150:'LCT1564-001B-H-EN'},urlOf=m=>`https://manuals.jvckenwood.com/download/files/${FILE[m]}.pdf`,offOf=m=>m=='150'?1:2;
const NAMES={1950:'TM-H1950CG',1750:'TM-H1750CG',1900:'TM-H1900G',1700:'TM-H1700G',150:'TM-H150CG'},IDS=['1950','1750','1900','1700','150'];
const sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0'),PB='Kept for each input.',CO=m=>m=='150'?'CUTOFF':'CUT OFF';
const MENU=[
{n:'MENU',t:'menu',what:'Press MENU to open it. It closes by itself after about 5 minutes.',s:[
 {n:'APERTURE',t:'menu',m:CG,num:[0,40],d:0,what:'Sharpens the outlines in the picture. 00 is the least and +40 the most.'},
 {n:'SHARPNESS',t:'menu',m:G2,num:[0,40],d:0,what:'Sharpens the picture. 00 is the least and +40 the most.'},
 {n:'ADJ. BAR POSI.',t:'menu',o:['LOWER','UPPER'],d:'LOWER',what:'Shows the bar for the volume and the picture settings at the bottom or at the top of the screen.'},
 {n:'COLOR TEMP.',t:'menu',o:['6500','9300'],d:m=>m=='150'?'9300':'6500',what:'The colour temperature of white. 9300 is bluer and 6500 is warmer.'},
 {n:'COLOR SYSTEM',t:'menu',o:['AUTO','NTSC','PAL'],ring:[0,1,0,2],d:'AUTO',what:'The colour system of the composite and Y/C inputs. AUTO picks NTSC or PAL from the signal.',w:'JVC advises AUTO. Pick NTSC or PAL if the picture is not steady.'},
 {n:'COMPO. LEVEL',t:'menu',m:CG,sig:'compo',num:[-40,10],d:0,what:'The colour level for a component or SDI signal.',w:'Shows only with a component or SDI signal on input C or D, not with RGB.'},
 {n:'RUSH DELAY',t:'menu',o:['STD.','SLOW'],d:'STD.',what:'The time between the power button and switching on. STD. is about 1 second and SLOW about 3 seconds.',w:'Use it to spread the current when you switch many monitors on together.'},
 {n:'ASPECT RATIO',t:'menu',m:G2,o:['4-3','16-9'],d:'4-3',what:'The shape of the picture. 16-9 makes the picture lower, with a black band above and below it.',w:'It shows REMOTE, and does not change, while an external controller works with MAKE.'}]},
{n:'SET-UP MENU',t:'setup',what:'Hold MENU and press CHROMA/PHASE to open it.',s:[
 {n:'PICTURE SUB ADJ.',t:'sub',what:'Sets the level that belongs to 00 of the four picture settings.',w:PB+' Pick the input first.',s:[
  {n:'CONTRAST',t:'sub',num:[-10,10],per:'in',d:0,what:'The contrast that belongs to 00.',w:PB},
  {n:'BRIGHT',t:'sub',num:[-10,10],per:'in',d:0,what:'The brightness that belongs to 00.',w:PB},
  {n:'CHROMA',t:'sub',num:[-10,10],per:'in',sig:'chroma',d:0,what:'The colour strength that belongs to 00.',w:PB+' Not with an RGB signal.'},
  {n:'PHASE',t:'sub',num:[-10,10],per:'in',sig:'phase',d:0,what:'The hue that belongs to 00.',w:PB+' Not with an RGB or PAL signal.'}]},
 {n:'H. POSITION',t:'sub',num:[-5,5],per:'in',d:0,what:'Moves the picture. Plus moves it to the right and minus to the left.',w:PB},
 {n:'V. POSITION',t:'sub',num:[-5,5],per:'in',d:0,what:'Moves the picture. Plus moves it up and minus down.',w:PB},
 {n:'WHITE BALANCE',t:'items',wb:1,what:'Adjusts white. The - button opens the drive levels and the + button the cut-off points.',w:'Kept for each colour temperature. Pick 6500 or 9300 in the MENU first.',s:[
  ...['R','B'].map(c=>({n:c+'. DRIVE',t:'items',k:'drv',num:[-20,20],per:'ct',d:0,what:`The drive level of ${c=='R'?'red':'blue'}.`,w:'Kept for each colour temperature.'})),
  ...['R','G','B'].map(c=>({n:c+'. CUT OFF',t:'items',k:'cut',num:[-20,20],per:'ct',d:0,what:`The cut-off point of ${{R:'red',G:'green',B:'blue'}[c]}.`,w:'Kept for each colour temperature.'}))]},
 {n:'CONTROL LOCK',t:'items',o:['OFF','ON'],d:'OFF',what:'Locks the buttons on the front. A locked button shows CONTROL LOCK ON! for about 3 seconds.',w:'Power, volume and the SET-UP MENU still work. The lock stays on when you switch the monitor off.'},
 {n:'STATUS DISPLAY',t:'items',o:['OFF','ON'],d:'ON',what:'Shows PAL or NTSC for about 3 seconds when you switch the monitor on or change the input.',w:'It works with COLOR SYSTEM at AUTO.'},
 {n:'REMOTE SYSTEM',t:['items','ext'],o:['MAKE','TRG.'],d:'MAKE',what:'How the REMOTE connector works. MAKE needs a contact that stays closed. TRG. needs a pulse of about 1 second.'},
 {n:'INPUT REMOTE',t:['items','ext'],sig:'make',o:m=>[G2.includes(m)?'A-B':'A-D','A/B'],d:m=>G2.includes(m)?'A-B':'A-D',what:m=>G2.includes(m)?'A-B uses one pin for each input. A/B uses only pin 2: open is input A and closed is input B.':'A-D uses one pin for each input. A/B uses only pin 2: open is input A and closed is input B.',w:'Shows only with REMOTE SYSTEM at MAKE.'}]}];
/* the menu of one model */
const F1=(x,m)=>typeof x=='function'?x(m):x;
const menuOf=m=>{const f=l=>l.filter(i=>!i.m||i.m.includes(m)).map(i=>{const c={...i,n:m=='150'?i.n.replace('CUT OFF','CUTOFF'):i.n};for(const k of ['o','d','what','w'])c[k]=F1(i[k],m);c.p=pagesOf(i.t,m);if(i.s)c.s=f(i.s);return c});return f(MENU)};
const key=i=>i.n,optT=i=>i.num?`${i.num[0]?sg(i.num[0]):'00'} to ${sg(i.num[1])}`:i.o?i.o.join(', '):'';
function menuTabs(m){return menuOf(m).map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:optT(i),go:[...path,i.n].join('>')});if(i.s)walk(i.s,[...path,i.n])}};walk(t.s,[t.n]);return {n:t.n,what:t.what,p:t.p,items:out}})}
