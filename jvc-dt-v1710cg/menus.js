/* Menus of the JVC DT-V1710CG, from JVC's instructions LCT2014-001A (28 pages, PDF page = printed page).
   n name, p page, what, w note, o values, d value in the manual's own figures (pages 13 and 15), s submenu, a action, fix can't be changed.
   sig: 'rgbx' not with RGB, 'wide' only with a 16:9 picture, 'phase' not with RGB or PAL, 'ntsc' only NTSC, 'sd' only 480/576 signals, 'man' only at MANUAL. */
const URL0='https://manuals.jvckenwood.com/download/files/LCT2014-001A-EN.pdf',OFF=0;
const rng=(a,b,s=1)=>{const l=[];for(let i=a;i<=b;i+=s)l.push(i);return l},sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0'),n3=v=>(v<0?'-':v>0?'+':'')+String(Math.abs(v)).padStart(3,'0');
const STY=['OFF','LINE','HALF','HALF+L','BLK.','BLK.+L'],ASP=['4:3','13:9','14:9'],SAFE=['OFF','80%','88%','90%'],OO=['OFF','ON'],T20=rng(-20,20).map(sg);
const sub=(of,p)=>({n:'sub menu',p:[p,12],a:'sub',what:`Shows the items of ${of} one by one at the edge of the screen, so you can adjust them while you see the picture.`}),reset=(of,p)=>({n:'reset',p:[p,12],a:'reset',what:`Puts every item of ${of} back to its factory value. The monitor asks first. The right arrow says yes and MENU says no.`});
const styT='OFF hides it. LINE draws the outline. HALF dims the part outside it, and HALF+L adds the outline. BLK. makes that part black, and BLK.+L adds the outline.',RN=' It belongs to the second set, which an external controller can pick with pin 12.';
const mark=R=>{const r=R?'R-':'',x=R?RN:'';return [
 {n:r+'MARKER SELECT',p:14,sig:'wide',o:STY,d:'OFF',what:'Shows which part of the picture has the shape in ASPECT SELECT. '+styT+x,w:'HALF and HALF+L do not show with an RGB signal.'},
 {n:r+'ZOOM',p:14,sig:'wide',o:OO,d:'OFF',what:'Enlarges the centre of the marked area.'+x,w:'It does not work in under scan. ZOOM H.SIZE and ZOOM V.SIZE set the size.'},
 {n:r+'ASPECT SELECT',p:14,sig:'wide',o:ASP,d:R?'13:9':'4:3',what:'Picks the shape of the marked area.'+x},
 {n:r+'SAFETY MARKER',p:14,o:SAFE,d:'OFF',what:'Shows the safe area with dotted lines, at 80%, 88% or 90% of the picture.'+x,w:'For the safe area of the whole 16:9 picture, set '+r+'MARKER SELECT to OFF.'}]};
const MENU=[
{n:'MAIN MENU',p:[11,13],what:'Press MENU to open it.',s:[
 {n:'APERTURE CONTROL',p:13,sig:'rgbx',what:'Corrects the frequency response of the brightness signal, which makes the picture sharper or softer.',w:'Not with an RGB signal.',s:[
  {n:'LEVEL',p:13,o:rng(0,10).map(x=>String(x).padStart(2,'0')),d:'00',what:'Sets how strong the correction is.'},
  {n:'CONTROL FREQ.',p:13,o:['HIGH','LOW','OFF'],d:'HIGH',what:'Picks the frequencies to correct. OFF means no correction.'},
  sub('APERTURE CONTROL',13),reset('APERTURE CONTROL',13)]},
 {n:'SLOT CONDITION',p:13,what:'Shows which input cards are in the three slots.',info:1,s:[
  ...[['A','VIDEO-1','the first input of the card in SLOT 1'],['B','VIDEO-2','the second input of the card in SLOT 1'],['C','COMPO.','the first input of the card in SLOT 2'],['D','RGB','the second input of the card in SLOT 2'],['E','HDSDI-1**','the first input of the card in SLOT 3'],['F','---','the second input of the card in SLOT 3']].map(([l,v,t])=>({n:'INPUT '+l,p:13,o:[v],d:v,fix:1,what:`Shows ${t}.`,w:l=='E'?'One star means that the card takes embedded sound. Two stars mean that it also has the level meter.':l=='F'?'Three dashes mean that the card has only one input. NO SLOT means that the slot is empty.':'NO SLOT means that the slot is empty.'}))]},
 {n:'sub menu POSI.',p:[12,14],o:['LOWER','UPPER'],d:'LOWER',what:'Shows the sub menu at the bottom or at the top of the screen.'},
 {n:'AREA MARKER',p:14,what:'Settings for the markers and the zoom. The AREA MARKER button switches all of them on and off.',w:'With a 4:3 picture only the two safety markers show in this menu.',s:[...mark(0),...mark(1)]},
 {n:'COLOR MATRIX',p:14,sig:'rgbx',what:'Picks the standard that the monitor uses to turn the signal into red, green and blue.',w:'Not with an RGB signal.',s:[
  {n:'SELECT',p:14,o:['STANDARD','MANUAL'],d:'MANUAL',what:'The standard setting is ITU601 for NTSC, PAL and 480 or 576 lines, and ITU709 for the other signals. MANUAL shows four more items.',w:'The screen shows ITU601 or ITU709 for the standard setting.'},
  {n:'R-Y PHASE',p:14,sig:'man',o:['90','92','94','112'],d:'90',what:'Sets the R-Y phase.',w:'90 in both standards.'},
  {n:'R/B GAIN',p:14,sig:'man',o:['0.56','0.68','0.79','0.86'],d:'0.86',what:'Sets the R/B gain.',w:'0.79 in ITU601 and 0.86 in ITU709.'},
  {n:'G-Y PHASE',p:14,sig:'man',o:['236','240','244','253'],d:'244',what:'Sets the G-Y phase.',w:'244 in both standards.'},
  {n:'G/B GAIN',p:14,sig:'man',o:['0.30','0.34','0.40','0.45'],d:'0.30',what:'Sets the G/B gain.',w:'0.45 in ITU601 and 0.30 in ITU709.'},
  sub('COLOR MATRIX',14),reset('COLOR MATRIX',14)]}]},
{n:'SET-UP MENU',p:[11,12,15],what:'Hold the down arrow and press the left arrow to open it.',s:[
 {n:'FUNCTION SETTING',p:16,what:'Settings for the signals, the tally lamp and external control.',s:[
  {n:'COLOR SYSTEM',p:16,o:['AUTO','NTSC','PAL'],d:'AUTO',what:'The colour system for the video input card. AUTO switches between NTSC and PAL by itself.',w:'JVC advises AUTO. Pick NTSC or PAL if the picture is not steady.'},
  {n:'AUTO INPUT',p:16,o:['ON','OFF'],d:'ON',what:'For one cable that carries HD SDI at one time and SD SDI at another. The monitor finds the type and switches to INPUT A or INPUT C by itself.',w:'It needs an HD SDI card in SLOT 1 and an SDI card in SLOT 2, both made for AUTO INPUT. The item shows only with such a card.'},
  {n:'SYNC SELECT',p:16,o:['INT.','EXT.'],d:'INT.',what:'INT. uses the sync in the picture signal. EXT. uses a signal on the external sync connectors of the input card.'},
  {n:'RUSH DELAY TIME',p:16,o:['STD.','SLOW'],d:'STD.',what:'The time between pressing the power button and switching on. STD. is about 1 second and SLOW about 3.2 seconds.',w:'Set some monitors to SLOW when you switch many on together. That spreads the current.'},
  {n:'TALLY SELECT',p:16,o:['GREEN','RED'],d:'GREEN',what:'The colour of the tally lamp.',w:'The MAKE/TRIGGER terminal switches the lamp on.'},
  {n:'REMOTE SYSTEM',p:[17,21],o:['MAKE','TRG.'],d:'MAKE',what:'How the MAKE/TRIGGER terminal works. MAKE needs a contact that stays closed. TRG. needs a pulse of about one second.'},
  {n:'E.AUDIO GROUP',p:17,o:['1G','2G','1-2G'],d:'1G',what:'Picks which embedded sound channels you can choose from. 1G is 1 to 4, 2G is 5 to 8 and 1-2G is all eight.',w:'Shows only with a card for embedded sound. With 1-2G you can also pick AUTO, which mixes all channels.'},
  {n:'HOUR METER X100h',p:17,o:['000'],d:'000',fix:1,what:'Shows the hours of use, in steps of 100 hours. After 655 it starts at 000 again.'}]},
 {n:'PICTURE SUB ADJ.',p:17,what:'Sets the level that belongs to the middle position of the four picture knobs, and the level of the signal.',s:[
  ...[['CONTRAST'],['BRIGHT'],['CHROMA','rgbx'],['PHASE','phase']].map(([n,sig])=>({n,sig,p:17,o:T20,d:'00',what:`The level that the ${n} knob starts from in its middle position.`,w:sig=='phase'?'Not with an RGB or PAL signal.':sig?'Not with an RGB signal.':''})),
  {n:'NTSC SETUP',p:17,sig:'ntsc',o:['00','7.5'],d:'00',what:'The set-up level of the NTSC signal: 0% or 7.5%.',w:'Shows only with an NTSC signal on the video input card.'},
  {n:'COMPO.LEVEL',p:17,sig:'sd',o:['SMPTE','B00','B75'],d:'SMPTE',what:'The level of a component or SD SDI signal. SMPTE suits M2, and B00 and B75 suit Betacam with 0% and 7.5% set-up.',w:'Shows only with a signal of 480 or 576 lines.'},
  sub('PICTURE SUB ADJ.',17),reset('PICTURE SUB ADJ.',17)]},
 {n:'COLOR TEMP./BAL.',p:18,what:'Picks the colour temperature and adjusts the white balance. The five items under COLOR TEMP. are for matching monitors.',s:[
  {n:'COLOR TEMP.',p:18,o:['HIGH','LOW'],d:'HIGH',what:'HIGH is 9300 and LOW is 6500.'},
  ...['BLUE','RED'].map(c=>({n:c+' DRIVE',p:18,free:1,lim:[-63,63],val:0,what:`Sets the drive level of ${c.toLowerCase()}.`,w:'From MIN through 000 to MAX in 127 steps.'})),
  ...['GREEN','BLUE','RED'].map(c=>({n:c+' CUTOFF',p:18,free:1,lim:[0,204],val:0,what:`Sets the cutoff point of ${c.toLowerCase()}.`,w:'From MIN to MAX in 205 steps. The manual does not show how the steps between them look.'})),
  sub('COLOR TEMP./BAL.',18),reset('COLOR TEMP./BAL.',18)]},
 {n:'SIZE/POSI. ADJ.',p:18,what:'Sets the size and position of the picture.',s:[
  ...[['H.SIZE','Sets the width of the picture.','In under scan you can only go from 00 to +20.'],['H.POSITION','Moves the picture to the left or right.'],['V.SIZE','Sets the height of the picture.'],['V.POSITION','Moves the picture down or up.'],['ZOOM H.SIZE','Sets the width of the zoomed picture.','From -20 to 00.',1],['ZOOM V.SIZE','Sets the height of the zoomed picture.']].map(([n,what,w,z])=>({n,p:18,o:z?rng(-20,0).map(sg):T20,d:'00',what,w})),
  sub('SIZE/POSI. ADJ.',18),reset('SIZE/POSI. ADJ.',18)]},
 {n:'DISTORTION ADJ.',p:19,what:'Corrects the shape and the tilt of the picture on the tube.',s:[
  ...[['PINCUSHION','Corrects both sides together. Minus bends them outwards and plus inwards.'],['PIN.BALANCE','Corrects the difference between the two sides. Minus makes the picture wider on the left and narrower on the right.'],['PARALLELOGRAM','Corrects a slant. Minus moves the top to the right and the bottom to the left.'],['TRAPEZOID','Corrects the width of the top. Minus makes it wider and plus narrower.'],['ROTATION','Turns the picture. Minus turns it clockwise.',31]].map(([n,what,r=20])=>({n,p:19,o:rng(-r,r).map(sg),d:'00',what})),
  sub('DISTORTION ADJ.',19),reset('DISTORTION ADJ.',19)]},
 {n:'STATUS DISPLAY',p:[19,20],what:'Settings for the status reading and the audio level meter.',w:'The items from LEVEL METER ch on show only with a card that has the level meter.',s:[
  {n:'STATUS DISPLAY',p:19,o:OO,d:'ON',what:'Shows the input, the card, the signal format and the colour temperature for about 3 seconds, when you change the input or press the button of the current input again.'},
  {n:'1080/1035',p:20,o:['1080','1035'],d:'1080',what:'The monitor can not tell 1080/60i and 1035/60i apart on the component input. Pick the right one here.'},
  {n:'LEVEL METER ch',p:20,o:['OFF','1:2','12:34','31:24','123:456','1-8'],d:'31:24',what:'Picks the sound channels of the level meter. The channels before the colon are on the left of the screen, and the others on the right. 1-8 shows 1 to 4 on the left and 5 to 8 on the right.'},
  {n:'BAR TYPE',p:20,o:['W.100','W.50','3COLORS'],d:'3COLORS',what:'W.100 is white and W.50 is see-through white. 3COLORS is green, yellow from the reference level, and red from the over level.'},
  {n:'BAR BRIGHTNESS',p:20,o:['HIGH','LOW'],d:'HIGH',what:'The brightness of the level meter.'},
  {n:'REFERENCE LEVEL',p:20,o:['-20dB','-18dB'],d:'-20dB',what:'The standard level of the sound.'},
  {n:'OVER LEVEL',p:20,o:['-10dB','-8dB','-6dB','-4dB','-2dB'],d:'-4dB',what:'From this level on the bars are red at 3COLORS.',w:'-10dB shows only with some cards.'}]},
 {n:'CONTROL LOCK',p:20,o:OO,d:'OFF',what:'Locks the monitor. You can still switch it on and off and open this setting, and external control still works.',w:'A locked button shows Control lock on! on the screen.'},
 {n:'all reset',p:[11,20],a:'reset',what:'Puts every setting back to its factory value, also what you set with the buttons. The monitor asks first.',w:'The positions of the four picture knobs do not change.'}]}];
const key=i=>i.id||i.n,optT=i=>{if(i.free||!i.o||i.fix)return '';return i.o.length>12?i.o[0]+' to '+i.o.at(-1):i.o.join(', ')};
function menuTabs(){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:[i.p].flat(),warn:i.w,opts:optT(i),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:[t.p].flat(),items:out}})}
