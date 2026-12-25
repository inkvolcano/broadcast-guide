/* Menus of the JVC TM-1011G and TM-1051DG, from JVC's instructions LCT1989-001A-H (20 pages) and LCT1993-001B-H (24 pages). PDF page = printed page in both.
   n name, t topic (PG turns it into the page of each manual), m only on that model, o values, d value in the manual's own menu pictures, num range, free steps without printed names, s submenu, a action, fix can't be changed.
   sig: 'phase' only NTSC, 'wide' only with a 16:9 picture, 'set' only with CONTROL FORM at SET. */
const IDS=['1011','1051'],NAMES={1011:'TM-1011G',1051:'TM-1051DG'},FILE={1011:'LCT1989-001A-H.pdf',1051:'LCT1993-001B-H.pdf'},COL={1011:0,1051:1};
const PG={safety:[2,2],front:[4,4],front2:[5,5],status:[5,5],rear:[6,6],rear2:[7,7],audio:[7,7],holder:[0,8],basic:[8,9],oper:[9,10],main:[10,11],mark:[0,12],aspect:[10,12],setup:[11,13],func:[12,14],pic:[12,15],size:[13,15],dist:[13,16],stat:[13,16],meter:[0,17],lock:[13,17],ext:[14,18],ext2:[15,19],trouble:[16,20],trouble2:[17,21],spec:[18,22],dim:[19,23]};
const pageOf=(t,m)=>typeof t=='number'?t:PG[t][COL[m]],pagesOf=(t,m)=>[...new Set([t].flat().map(x=>pageOf(x,m)).filter(Boolean))].sort((a,b)=>a-b),urlOf=m=>'https://manuals.jvckenwood.com/download/files/'+FILE[m],offOf=()=>0;
const sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0'),n3=v=>(v<0?'-':v>0?'+':'')+String(Math.abs(v)).padStart(3,'0');
const D5='1051',CTL=m=>m==D5?'MENU control':'MENU/VOLUME control';
const sub=(of,t)=>({n:'sub menu',t:[t,'oper'],a:'sub',what:`Shows the items of ${of} one by one at the edge of the screen, so that you can adjust them while you see the picture.`,w:'sub menu SELECT in the MAIN MENU sets where they show.'}),reset=(of,t)=>({n:'reset',t:[t,'oper'],a:'reset',what:`Puts every item of ${of} back to its factory value. The monitor asks first. Right says yes, and pushing the control in says no.`});
const styT='OFF hides it. LINE draws the outline. HALF dims the part outside it to 50%, and HALF+L adds the outline. BLK. makes that part black, and BLK.+L adds the outline.',RN=' It belongs to the second set, which external control can pick with MA. SEL.';
const mark=R=>{const r=R?'R-':'',x=R?RN:'';return [
 {n:r+'MARKER SELECT',t:'mark',sig:'wide',o:['OFF','LINE','HALF','HALF+L','BLK.','BLK.+L'],d:'OFF',what:'Shows which part of a 16:9 picture has the shape set in '+r+'ASPECT SELECT. '+styT+x},
 {n:r+'ASPECT SELECT',t:'mark',sig:'wide',o:['4:3','13:9','14:9'],d:R?'13:9':'4:3',what:'Picks the shape of the marked area.'+x},
 {n:r+'SAFETY MARKER',t:'mark',o:['OFF','80%','88%','90%'],d:'OFF',what:'Shows the safe area with dotted lines, at 80%, 88% or 90%.'+x,w:'For the safe area of the whole 16:9 picture, set '+r+'MARKER SELECT to OFF.'}]};
const OO=['OFF','ON'],PORT={1011:['INP. A','INP. B','CO. OFF','ASPECT','TALLY','TA. SEL','STATUS'],1051:['INP. A','INP. B','INP. C','INP. D','CO. OFF','MARKER','ASPECT','MA. SEL','TALLY','TA. SEL','STATUS','L. METER']},PDEF={1011:['INP. A','INP. B','CO. OFF','ASPECT','TALLY','STATUS'],1051:['INP. A','INP. C','MARKER','ASPECT','TALLY','L. METER']};
const N20=[-20,20];
const MENU=[
{n:'MAIN MENU',t:['basic','main'],what:m=>`Push the ${CTL(m)} in to open it.`,s:[
 {n:'APERTURE CONTROL',t:'main',what:'Corrects the frequency response of the brightness signal, which makes the picture sharper or softer.',s:[
  {n:'LEVEL',t:'main',num:[0,10],what:'Sets how strong the correction is.'},
  {n:'CONTROL FREQ.',t:'main',o:['HIGH','LOW','OFF'],d:'HIGH',what:'Picks the frequencies to correct: high or low. OFF means no correction.'},
  sub('APERTURE CONTROL','main'),reset('APERTURE CONTROL','main')]},
 {n:'sub menu SELECT',t:['oper','main'],o:['UPPER1','LOWER2','UPPER2','LOWER1'],d:'LOWER1',what:'Sets where the sub menu shows and what is in it. UPPER is the top of the screen and LOWER the bottom. 1 shows the value with a bar, and 2 shows only the value.'},
 {n:'MARKER',m:D5,t:'mark',what:'Settings for the markers. The MARKER button switches them on and off.',w:'Every function starts at OFF, so set one here before you use the button. With a 4:3 picture only the two safety markers show in this menu.',s:[...mark(0),...mark(1)]},
 {n:'ASPECT',t:'aspect',o:['4:3','16:9'],d:'4:3',what:'Picks the shape of the picture.'},
 {n:'DEGAUSS on',m:D5,t:'mark',a:'degauss',what:'Removes magnetism from the tube. The screen shows Degaussing! while it works.',w:'Wait more than 30 minutes before you do it again, for the best result.'}]},
{n:'SET-UP MENU',t:['basic','setup'],what:m=>`Press CHROMA/PHASE while you move the ${CTL(m)} down to open it.`,s:[
 {n:'FUNCTION SETTING',t:'func',what:m=>m==D5?'Settings for the colour system, sync, start delay, tally lamp, sound groups and external control.':'Settings for the colour system, the tally lamp and external control.',s:[
  {n:'COLOR SYSTEM',t:'func',o:['AUTO','NTSC','PAL'],d:'AUTO',what:'AUTO switches between NTSC and PAL by itself. NTSC and PAL keep one system.',w:'JVC advises AUTO. Pick NTSC or PAL if the picture is not steady.'},
  {n:'SYNC SELECT',m:D5,t:'func',o:['INT.','EXT.'],d:'INT.',what:'INT. uses the sync in the picture signal. EXT. uses the signal on the EXT. SYNC connector.'},
  {n:'RUSH DELAY TIME',m:D5,t:'func',o:['STD.','SLOW'],d:'STD.',what:'The time between pressing the stand-by button and switching on. STD. is about 1 second and SLOW about 3.2 seconds.',w:'Set some monitors to SLOW when you switch many on together. That spreads the current.'},
  {n:'TALLY SELECT',t:'func',o:['GREEN','RED'],d:'GREEN',what:'The colour of the tally lamp.',w:'It is not in the menu when a pin has the function TA. SEL and external control is on.'},
  {n:'REMOTE SYSTEM',t:['func','ext'],nopic:1,what:'Sets how the MAKE/TRIGGER connector works.',w:'The manual lists the items of this page, but does not show the page itself.',s:[
   {n:'CONTROL FORM',t:['func','ext'],o:['MAKE','TRIG.','SET'],d:'MAKE',what:'MAKE needs a contact that stays closed. TRIG. needs a pulse of about 1 second. SET lets you pick the function of pins 1 to 6 yourself.',w:'The manual does not name the factory value.'},
   ...[0,1,2,3,4,5].map(i=>({n:'PORT F'+(i+1),t:['func','ext','ext2'],sig:'set',o:m=>PORT[m],d:m=>PDEF[m][i],port:1,what:`Picks what pin ${i+1} of the MAKE/TRIGGER connector does.`,w:'You can set it only with CONTROL FORM at SET. Two pins can not have the same function.'}))]},
  {n:'E. AUDIO GROUP',m:D5,t:['func','audio'],o:['1G','2G','1-2G'],d:'1G',what:'Picks which embedded sound channels you can choose from with the MENU control. 1G is 1 to 4, 2G is 5 to 8 and 1-2G is all eight.'},
  {n:'HOUR METER X100h',t:'func',o:['000'],d:'000',fix:1,what:'Shows how long the monitor has been used, in steps of 100 hours.',w:'After 655 it starts at 000 again. It does not count parts of an hour.'}]},
 {n:'PICTURE SUB ADJ.',t:'pic',what:'Sets the standard value (00) of the four picture settings.',s:[
  ...['CONTRAST','BRIGHT','CHROMA','PHASE'].map(n=>({n,t:'pic',num:N20,sig:n=='PHASE'?'phase':'',what:`The standard value of ${n}, which you set with the button on the front.`,w:n=='PHASE'?'PHASE works only with NTSC.':''})),
  sub('PICTURE SUB ADJ.','pic'),reset('PICTURE SUB ADJ.','pic')]},
 {n:'COLOR TEMP./BAL.',t:'pic',what:'Picks the colour temperature and adjusts the white balance. The five items under COLOR TEMP. are for matching monitors.',s:[
  {n:'COLOR TEMP.',t:'pic',o:['HIGH','LOW'],d:'HIGH',what:'HIGH is 9300 and LOW is 6500.'},
  ...['BLUE','RED'].map(c=>({n:c+' DRIVE',t:'pic',free:1,lim:[-63,63],what:`Sets the drive level of ${c.toLowerCase()}.`,w:'From MIN through 000 to MAX in 127 steps.'})),
  ...['GREEN','BLUE','RED'].map(c=>({n:c+' CUTOFF',t:c=='GREEN'?'pic':m=>m==D5?15:13,free:1,lim:[0,154],what:`Sets the cut-off point of ${c.toLowerCase()}.`,w:'From MIN to MAX in 155 steps. The manual does not show how the steps between them look.'})),
  sub('COLOR TEMP./BAL.','pic'),reset('COLOR TEMP./BAL.','pic')]},
 {n:'SIZE/POSI. ADJ.',t:'size',what:'Sets the size and the position of the picture.',s:[
  ...[['H. SIZE','Sets the width of the picture. Plus makes it wider.','In under scan you can only go from 00 to +20.'],['H. POSITION','Moves the picture. Minus is left and plus is right.'],['V. SIZE','Sets the height of the picture. Plus makes it higher.'],['V. POSITION','Moves the picture. Minus is down and plus is up.','',10]].map(([n,what,w,r=20])=>({n,t:'size',num:[-r,r],what,w})),
  sub('SIZE/POSI. ADJ.','size'),reset('SIZE/POSI. ADJ.','size')]},
 {n:'DISTORTION ADJ.',t:'dist',what:'Corrects the shape and the tilt of the picture on the tube.',s:[
  {n:'PARALLELOGRAM',t:'dist',num:N20,what:'Corrects a slant. Minus moves the top to the right and the bottom to the left. Plus does the opposite.'},
  {n:'TRAPEZOID',t:'dist',num:N20,what:'Corrects the width of the top. Minus makes it wider and plus makes it narrower.'},
  {n:'ROTATION',t:'dist',num:[-31,31],what:'Turns the picture. Minus is clockwise and plus is counterclockwise.'},
  {n:'PURITY',m:D5,t:'dist',num:[-31,31],what:'Removes uneven colour near the edges, which the magnetism of the earth can cause.'},
  sub('DISTORTION ADJ.','dist'),reset('DISTORTION ADJ.','dist')]},
 {n:'STATUS DISPLAY',t:m=>m==D5?[16,17]:13,what:m=>m==D5?'Settings for the status reading and the audio level meter.':'Setting for the status reading.',s:[
  {n:'STATUS DISPLAY',t:['stat','status'],o:['AUTO','MANUAL','OFF'],d:'AUTO',what:'The status reading shows the signal and the settings for about 3 seconds. At AUTO and MANUAL it comes when you press the button of the current input. At AUTO it also comes when the input or the signal changes.'},
  {n:'LEVEL METER ch',m:D5,t:'stat',o:['OFF','1:2','12:34','31:24','123:456','1-8'],d:'OFF',what:'Picks the sound channels of the level meter. The channels before the colon are on the left of the screen, and the others on the right. 1-8 shows 1 to 4 on the left and 5 to 8 on the right.',w:'It works with embedded sound on input C or D. It is not in the menu when a pin has the function L. METER, CONTROL FORM is at MAKE and external control is on.'},
  {n:'BAR TYPE',m:D5,t:'meter',o:['W.100','W.50','3COLORS'],d:'3COLORS',what:'W.100 is white and W.50 is half see-through white, both with a line at the reference level. 3COLORS is green, yellow from the reference level, and red from the over level.'},
  {n:'BAR BRIGHTNESS',m:D5,t:'meter',o:['HIGH','LOW'],d:'HIGH',what:'The brightness of the level meter.'},
  {n:'REFERENCE LEVEL',m:D5,t:'meter',o:['-20dB','-18dB'],d:'-20dB',what:'The standard level of the sound.'},
  {n:'OVER LEVEL',m:D5,t:'meter',o:['-10dB','-8dB','-6dB','-4dB','-2dB'],d:'-8dB',what:'From this level on the bars are red at 3COLORS.'}]},
 {n:'CONTROL LOCK',t:'lock',o:OO,d:'OFF',what:'Locks the monitor. You can still switch it on and off and open this setting, and external control still works.',w:'If you try to use the monitor, Control lock on! shows on the screen.'},
 {n:'all reset',t:'lock',a:'reset',what:'Puts every setting back to its factory value, also what you set with the buttons on the front. The monitor asks first.'}]}];
const F1=(x,m)=>typeof x=='function'?x(m):x;
const menuOf=m=>{const f=l=>l.filter(i=>!i.m||i.m==m).map(i=>{const c={...i};for(const k of ['o','d','what','w'])c[k]=F1(i[k],m);c.p=pagesOf(F1(i.t,m),m);if(i.s)c.s=f(i.s);return c});return f(MENU)};
const key=i=>i.n,optT=i=>i.num?`${i.num[0]?sg(i.num[0]):'00'} to ${sg(i.num[1])}`:i.o&&!i.fix?i.o.join(', '):'';
function menuTabs(m){return menuOf(m).map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:optT(i),go:[...path,i.n].join('>')});if(i.s)walk(i.s,[...path,i.n])}};walk(t.s,[t.n]);return {n:t.n,what:t.what,p:t.p,items:out}})}
