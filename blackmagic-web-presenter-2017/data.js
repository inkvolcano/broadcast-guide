/* First Blackmagic Web Presenter (2017): switches, menus and rear layout.
   Facts: Blackmagic Web Presenter manual, April 2017 (PDF page = printed page). Positions: Blackmagic's size picture in the specification sheet, 819 px = 140 mm, measured from the top left of the housing. */
window.WP_IN=[
 ['Auto','Finds the input by itself. When SDI and HDMI are both connected, it uses SDI.',[14]],
 ['SDI','Uses only the SDI input. The picture is black when the signal is on HDMI.',[14]],
 ['HDMI','Uses only the HDMI input. The picture is black when the signal is on SDI.',[14]]];
window.WP_TR=[['Cut',0,'Changes at once.'],...[.5,1,1.5,2].map(s=>['Mix '+s+' Sec',s,'One picture fades into the other in '+(s==.5?'half a second. This is the default.':s==1?'1 second.':s+' seconds.')]),...[.5,1,1.5].map(s=>['Dip '+s+' Sec',s,'Fades to black and then to the other picture, in '+(s==.5?'half a second.':s==1?'1 second.':s+' seconds.')])];
{const O3=['On','Off','AFV'],O2=['On','Off'],DB='+2.00db',on=n=>`Sound of the ${n} input. On: always in the mix. Off: never in the mix. AFV (audio follows video): only while ${n} is on air.`;
window.WP_AU=[['Master Level',DB,'Volume of the whole mix.',[15]],{h:'Source Inputs'},
 ['SDI Input Level',DB,'Volume of the sound inside the SDI signal.',[15]],['SDI Input',O3,on('SDI'),[15]],
 ['HDMI Input Level',DB,'Volume of the sound inside the HDMI signal.',[15]],['HDMI Input',O3,on('HDMI'),[16]],
 ['XLR Input Level',DB,'Volume of the XLR input.',[16]],['XLR Input',O2,'Switches the XLR input on or off.',[16]],
 ['XLR Input Source',['Mic','Line'],'Mic makes a weak microphone signal stronger. Choose Line for other sound equipment.',[16]],
 ['RCA Input Level',DB,'Volume of the RCA inputs.',[16]],['RCA Input',O2,'Switches the RCA inputs on or off.',[16]]];}
window.WP_SE=[['Software','Version 1.1','Shows which internal software the unit has. The manual shows version 1.1.',[17]],['Factory Default',null,'Puts every setting back to its default. You can cancel or confirm.',[17]]];
window.WP_FMT=['525i59.94 NTSC','625i50 PAL','720p50','720p59.94','720p60','1080i50','1080i59.94','1080i60','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','1080p50','1080p59.94','1080p60','2160p23.98','2160p24','2160p25','2160p29.97','2160p30','2160p50','2160p59.94','2160p60'];
/* rear: [type, x, y, control id, label, options] */
window.WP_MODEL={n:'Web Presenter',px:0,sw0:[0,0,0,0,0,0,0,0],lcd:(x,w,h,L)=>WP_LCD(x,w,h,L||{home:1,src:'HDMI',fmt:'525i59.94 NTSC',a:{src:'HDMI'},lev:.4}),
 rows:[[[['Blackmagic','#f0a020',600]],25,45,30,144],[[['Web','#ffffff',600],['Presenter','#ffffff',600]],25,78.5,36,235.5]],
 R:[['b',366,87,'pgm','SDI PGM OUT',{ly:35}],['b',262,190.5,'sdiin','SDI IN',{ly:242.5}],['b',366,190.5,'loop','SDI LOOP OUT',{ly:242.5}],
  ['h',487.5,89,'hloop','HDMI LOOP OUT',{ly:122}],['h',487.5,192,'hin','HDMI IN',{ly:224.5}],
  ['r',594.5,94,'rcal','',{c:'#d4d6d4'}],['r',594.5,175,'rcar','',{c:'#b3100c'}],['p',594.5,49,'','STEREO IN'],['p',637.5,93.5,'','L'],['p',637.5,175.5,'','R'],
  ['p',735.5,218.5,'','LINE/MIC IN'],['p',263.5,128,'','USB WEBCAM'],['k',564,800,242.5,'ANALOG AUDIO IN'],
  ['w',677.5,82.5],['w',647,135],['w',792,198.5]]};
