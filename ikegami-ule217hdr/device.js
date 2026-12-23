/* Ikegami ULE-217-HDR monitor. p = printed page = PDF page. */
{
const URL='https://www.ikegami.com/dl/_en/65f364b7b43091d693f2839091f84d8b',c=(id,g,n,p,what,o={})=>({id,g,n,p:[].concat(p),what,...o});
const i=(k,n,what,opts,p,o={})=>({n,what,opts,p:[p],go:k+n,...o}),col=(s,b,w)=>['Red','Green','Blue'].map(x=>i('p',`${x} ${s}`,`${w} of ${x.toLowerCase()}. For Color Temperature on User.`,'0 to '+b,8));
const TABS=[
{n:'Picture',p:[8],items:[i('p','Brightness','Brightness of the picture.','0 to 100',8),i('p','Contrast','Contrast of the picture.','0 to 100',8),i('p','Saturation','Strength of the colors.','0 to 100',8),i('p','Tint','Tint of the colors.','0 to 100',8),i('p','Sharpness','Sharpness of the picture.','0 to 100',8),i('p','Color Temperature','Color of white. With User you set red, green and blue yourself.','6500 K, 7500 K, 9300 K, User',8),...col('Gain',255,'Bright parts'),...col('Offset',511,'Dark parts')]},
{n:'PC',p:[9],what:'Works only with the VGA input.',items:[i('c','Auto','Fits the picture to the screen by itself.','OFF, ON',9),i('c','Phase','Vertical timing of the picture.','0 to 100',9),i('c','Clock','Number of picture points in a line.','0 to 100',9),i('c','H-Position','Moves the picture left and right.','0 to 100',9),i('c','V-Position','Moves the picture up and down.','0 to 100',9)]},
{n:'Function',p:[9],items:[i('f','Aspect','Picture shape.','16:9, 4:3',9),i('f','Display Scan','How the picture fills the screen.','Fullscan, Overscan, Underscan',9),i('f','HDR','Picture setting for HDR signals.','OFF, HLG, HDR10_300, HDR10_1000, HDR10_10000',9)]},
{n:'Audio',p:[10],items:[i('a','Volume','Volume of the monitor.','0 to 100',10),i('a','Mute','Turns the sound off.','OFF, ON',10)]},
{n:'System',p:[10],items:[i('s','Language','Language of the menu.','English, Chinese',10),i('s','OSD Timer','How long the menu stays on the screen.','10, 20, 30 seconds',10),i('s','OSD Transparency','How far you see the picture through the menu.','OFF, LOW, MIDDLE, HIGH',10),i('s','FLIP Image','Mirrors the picture: H is left and right, V is up and down.','OFF, H, V, H/V',10),i('s','Backlight','Backlight, set by you or by itself.','User, Auto',10),i('s','EDID Switch','What the monitor tells the other device about itself.','EDID 2.0, EDID 1.4',10),i('s','FN Configuration','Function of the FN button. It is HDR at first.','HDR, Mute, Image Flip, Display Scan, Aspect',10),i('s','Reset','Sets the monitor back to the factory settings.','OFF, ON',10)]}];
const C=[
c('screen','front','Screen',11,'21.5-inch full HD screen.',{spec:[['Pixels','1920 × 1080'],['Brightness','500 cd/m²'],['Contrast','1000:1 (typical)'],['Shape','16:9']]}),
c('source','btn','SOURCE button',6,'Chooses the input.',{label:'SOURCE'}),
c('menu','btn','MENU button',[6,7],'Opens the menu, confirms a choice and saves a setting.',{label:'MENU'}),
c('arrows','btn','Left and right buttons',[6,7],'Move through the menu and change a value.',{label:'< >',use:'Without the menu they open the volume bar. Press again to change it. Then MENU steps through volume, brightness, contrast, saturation, tint and sharpness.'}),
c('exit','btn','EXIT button',[6,7],'Goes back one step or closes the menu.',{label:'EXIT'}),
c('fn','btn','FN button',[6,7,10],'Works the function that you gave to it. It is HDR at first.',{label:'FN',spec:[['Functions','HDR, Mute, Image Flip, Display Scan, Aspect']],go:'sFN Configuration'}),
c('power','btn','POWER button',6,'Turns the monitor on and off.',{label:'POWER'}),
c('led','btn','Power light',6,'Shows if the monitor is on.',{pos:[['Blue','On'],['Red','Off']]}),
c('sdi','conn','SDI IN and SDI OUT',[5,11,12],'Input for an SDI signal. SDI OUT passes it on.',{label:'SDI IN, SDI OUT',conn:'BNC',spec:[['Signals','3G-SDI (level A and B), HD and SD'],['Largest picture','1080p at 60, 59.94 or 50']]}),
c('usb','conn','USB port',5,'Only for updating the software.',{label:'USB',warn:'The manual says to leave it alone if you are not a professional.'}),
c('hdmi','conn','HDMI input',[5,11,12],'Input for an HDMI signal.',{label:'HDMI',spec:[['Largest signal','4096 × 2160 at 60, 50 or lower']]}),
c('vga','conn','VGA input',[5,12],'Input for a computer.',{label:'VGA',go:'cAuto'}),
c('ain','conn','Audio input',[5,11],'Input for sound.',{label:'AUDIO IN'}),
c('ear','conn','Audio output',[5,11],'Output for sound.',{label:'EAR',warn:'The list in the manual calls it AUDIO OUT. The drawing of the back reads EAR.'}),
c('dc','conn','DC 15V input',[5,11],'Power from the supplied 15 V adapter.',{label:'DC 15V',spec:[['Adapter','15 V, for 100 to 240 V mains'],['Power','30 W or less']]}),
c('speakers','back','Slots in the back',[5,11],'Two groups of slots. The manual does not name them. It says that the monitor has two speakers of 2 W.'),
c('vesa','back','Mounting holes',5,'Four threaded holes in the back. In the drawing they are 100 mm apart in both directions.'),
c('feet','back','Base stand',[1,4],'Two feet, supplied with the monitor.',{spec:[['Size of the monitor','516 × 330 × 43.6 mm'],['Weight','5.6 kg']]}),
];
const t=(n,say,steps,c,p,go)=>({n,say,steps,c,p:[].concat(p),go}),D=['menu','arrows','exit'],S=(pg,row,to)=>['Press MENU.',`Go to ${pg} with < or > and press MENU.`,`Go to ${row} and press MENU.`,`${to||'Change it with < or >.'} Press MENU to save, then EXIT.`];
Guide({
title:'Ikegami ULE-217-HDR',maker:'Ikegami',example:'hdr',
intro:'21.5-inch full HD monitor with HDR modes. It takes 3G-SDI, HDMI and VGA.',
manual:{url:URL,name:'ULE-217-HDR user manual',date:'September 2019',size:'14 pages',offset:0},sources:[],
views:{start:{n:'Overview',az:-26,el:12,d:25,t:[0,-.2,0]},front:{n:'Front',az:0,el:2,d:24,t:[0,-.2,0]},btn:{n:'Buttons',az:0,el:3,d:7,t:[3.6,-3.4,0]},side:{n:'Side',az:-88,el:5,d:22,t:[0,0,0]},rear:{n:'Rear',az:180,el:3,d:24,t:[0,-.2,0]},angle:{n:'Rear angle',az:148,el:14,d:25,t:[0,-.2,0]},conn:{n:'Connectors',az:180,el:-42,d:9.5,t:[0,-1.9,-1]}},
floor:-4.7,
groups:[{id:'front',n:'Screen',zoom:13},{id:'btn',n:'Buttons',zoom:5},{id:'conn',n:'Connectors, facing down',zoom:5},{id:'back',n:'Back and feet',zoom:10}],
controls:C,
menus:{title:'Menu',intro:'The manual lists the menu in tables and does not show what it looks like. So this is a plain list, in the order of the manual.',tabs:TABS},
tasks:[
t('Choose the input','switch source, sdi, hdmi, vga, ingang kiezen',['Press SOURCE.'],['source'],6),
t('Turn HDR on or off','hlg, hdr10, high dynamic range, picture looks grey',['Press FN. It has this function at first.','Or press MENU, go to Function, HDR, and choose OFF, HLG or one of the HDR10 settings.'],['fn','menu','arrows'],[6,7,9],'fHDR'),
t('Change the volume','louder, softer, geluid',['Press < or > while the menu is closed. The volume bar shows.','Press < or > again to change it.'],['arrows'],7,'aVolume'),
t('Turn the sound off','mute, silent',S('Audio','Mute','Choose ON with < or >.'),D,10,'aMute'),
t('Make the picture brighter or darker','brightness, helderheid, lower brightness',['Press < or > while the menu is closed.','Press MENU until brightness shows.','Change it with < or >, then press EXIT.'],D,7,'pBrightness'),
t('Change contrast, color or sharpness','saturation, tint, sharper, kleur, scherpte',['Press < or > while the menu is closed.','Press MENU until contrast, saturation, tint or sharpness shows.','Change it with < or >, then press EXIT.'],D,7,'pContrast'),
t('Choose the color temperature','white balance, 6500 k, 9300 k, too blue',S('Picture','Color Temperature'),D,8,'pColor Temperature'),
t('Adjust red, green and blue','gain, offset, rgb, calibrate',['Set Color Temperature to User.','Change the Gain lines for bright parts and the Offset lines for dark parts.','Press MENU to save, then EXIT.'],D,8,'pRed Gain'),
t('Change the picture shape','aspect, 16:9, 4:3',S('Function','Aspect'),D,9,'fAspect'),
t('Show the whole picture','underscan, overscan, edges are cut off',S('Function','Display Scan','Choose Fullscan or Underscan with < or >.'),D,9,'fDisplay Scan'),
t('Flip the picture','mirror, upside down, spiegelen',S('System','FLIP Image'),D,10,'sFLIP Image'),
t('Fix the place of a VGA picture','auto adjust, picture is shifted, computer',S('PC','Auto','Choose ON with < or >.'),D,9,'cAuto'),
t('Give another function to FN','assign, shortcut, user button',S('System','FN Configuration'),['fn',...D],7,'sFN Configuration'),
t('Go back to the factory settings','reset, default, wrong colors, fabrieksinstellingen',S('System','Reset','Choose ON with < or >.'),D,[10,13],'sReset'),
],
unsure:['The size of the feet and how they are fixed. The model follows the photo on page 1 and the pairs of screws on the back.','The screws on the sides. The photo shows three on one side. The model has them on both sides.','How far the screen lies behind the frame.'],
gaps:['The manual gives no factory values, apart from the function of FN.','The manual does not say how the menu looks, so the screen on the model stays dark.','The numbers differ inside the manual: the menu table gives 0 to 255 for gain and 0 to 511 for offset, the specifications give −128 to +128 for both.','The manual does not say how you move between the menu lines. The steps here use the < and > buttons, because it names no other buttons for that.','The model is built in millimeters from the drawings on pages 5 and 6 and the size on page 11. The maker logo is written in plain letters.'],
build(k){UHDR_BODY(k)}
});
}
