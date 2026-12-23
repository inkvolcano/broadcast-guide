/* Menu screens of the URSA Cine Immersive: the two pictures on page 9 of its guide. */
MENUS.live={order:[8,9],tiles:{skin:'cine',p:[8,9],tabs:['Record','Monitor','Audio','Setup','Presets','LUTs'],nopg:'The guide has no picture of this tab, so it is not drawn here.',pages:()=>{
 const F=['23.98','24','25','29.97','30','50','59.94','60','90'].map(x=>x+' fps'),h=48.8,one='There is only one choice.';
 return [
 {t:'Record',p:[8,9],dots:3,at:1,rows:g=>{const Q=g('Mode')=='Constant Quality';return [[CH(50,'Codec and Quality','Codec and quality',['Blackmagic RAW'],'Blackmagic RAW')],
  [CH(30.7,'Mode','Codec and quality',['Constant Bitrate','Constant Quality'],'Constant Bitrate',{hide:1}),Q?CH(65.7,'Quality','Codec and quality',['Q0','Q1','Q3','Q5'],undefined,{hide:1,join:1,what:'The guide says there are four settings and names Q3. The other three names are from the technical specifications page of the maker.',p:8}):CH(65.7,'Bitrate','Codec and quality',['5:1','8:1','12:1','18:1'],'12:1',{hide:1,join:1})],
  [CH(50,'Resolution','Resolution',[['8K Immersive','8160 x 7200']],'8K Immersive')]]}},
 {t:'Record',p:9,dots:3,at:2,rows:g=>[[ST(35.2,'Project Frame Rate','Project frame rate',F,'90 fps'),SW(22.3,'Off Speed Recording','Off speed recording',false),ST(35.2,'Off Speed Frame Rate','Off speed frame rate',null,'60 fps',{off:!g('Off Speed Recording')&&'Turn off speed recording on first.',why:'The guide gives 90 as the highest rate, but not the lowest rate or the steps.'})],
  [CH(100,'Dynamic Range','Dynamic range',[['Film','Wide Gamut'],['Extended Video','Rec 709'],['Video','Rec 709']],'Film')],
  [SW(22.3,'Gamut Compression','Gamut compression',false),SW(22.3,'Apply LUT in File','Apply LUT in file',true)]]}]}}};
