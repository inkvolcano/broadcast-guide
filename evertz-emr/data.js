/* Evertz EMR-32x32-3G and EMR-64x64-3G: lights of the card (p. 12 and 13), shared by the 3D model and the working copy.
   Page numbers: EMR-32x32-3G manual as they are, + 1000 EMR-64x64-3G manual, + 2000 EMX frame manual. All are pages of the PDF. */
const EMR={
 U:p=>`https://evertz.com/resources/manuals/?id=${[707,708,674][Math.floor(p/1000)]}#page=${p%1000}`,L:p=>(p>2000?'EMX p. ':p>1000?'64x64 p. ':'p. ')+p%1000,
 /* id, place on the edge in the drawing on p. 14 (1900 px wide), size */
 LED:[['D56',763,1],['D48',705,1],['D51',645,1],['D59',576,0],['D47',540,0],['D46',501,0],['D60',464,0],['D9',428,0],['D109',390,0],['D5',353,0],['D4',168,0],['LD22',1580,0]],
 C:{g:'#3df04f',o:'#ff9d1e',r:'#ff3322',w:'#dfe4e2',y:'#ffd21e',_:'#3a4038'},
 start:{l:{D51:'g',D9:'g',D109:'g',D5:'g',D4:'g',ok:'g',f:'_',ledps:'g',ledps2:'g',ledfr:'_',ledfr2:'_',ledac:'g',leddc:'g',ledac2:'g',leddc2:'g',fledok:'g',fledf:'_'},s:'1'.repeat(64)},
 RP:[['EMR-RP2-32C',32,2,'32 HD-BNC inputs, 32 HD-BNC outputs','C'],['EMR-RP2-32F',32,2,'32 SFP places','F'],['EMR-RP2-16C-16F',32,2,'16 HD-BNC inputs, 16 HD-BNC outputs, 16 SFP places','CF'],['EMR-RP4-64C',64,4,'64 HD-BNC inputs, 64 HD-BNC outputs','C'],['EMR-RP4-64F',64,4,'64 SFP places','F'],['EMR-RP4-32C-32F',64,4,'32 HD-BNC inputs, 32 HD-BNC outputs, 32 SFP places','CF']]};
