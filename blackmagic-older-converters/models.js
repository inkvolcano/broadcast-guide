/* Older Blackmagic converters that are no longer in the current manual. Positions: the drawings of the June 2018 Converters manual, pages 79, 81, 87 and 88. */
window.OC_DOC='https://www.adorama.com/col/productManuals/BMMCSG.pdf';window.OC_OLD='https://s3.amazonaws.com/lenspro-media-prod/manuals/2019/04/02/Blackmagic_Converters_Manual.pdf';
window.OC_ASPECT={down:[['Letterbox',0,0,'The whole wide picture fits in a 4:3 picture, with black bars above and below.'],['Anamorphic',0,1,'The wide picture is squeezed into a 4:3 picture.'],['Center Cut',1,1,'The middle of the wide picture is cut out. Both sides are lost.']],up:[['4:3 Pillarbox',0,0,'The 4:3 picture sits in a wide picture, with black bars at the sides.'],['14:9 Pillarbox',0,1,'The 4:3 picture is slightly enlarged. Smaller bars at the sides, and a little is lost above and below.'],['16:9 De-Squeeze',1,1,'A squeezed 4:3 picture is stretched until it fills the wide picture. The base of the unit calls this 16:9 Zoom.']]};
/* input format, then the output for NTSC, PAL, 720p and 1080 (page 82) */
window.OC_TABLE=`525i59.94|720p59.94|1080i59.94
625i50|720p50|1080i50
720p50|720p50|1080i50
720p59.94|720p59.94|1080i59.94
720p60|720p60|1080i60
1080PsF23.98|720p59.94|1080PsF23.98
1080p23.98|720p59.94|1080p23.98
1080PsF24|720p50|1080PsF24
1080p24|720p50|1080p24
1080p25|720p50|1080p25
1080p29.97|720p59.94|1080p29.97
1080p30|720p60|1080p30
1080i50|720p50|1080i50
1080i59.94|720p59.94|1080i59.94
1080i60|720p60|1080i60
1080p50|720p50|1080p50
1080p59.94|720p59.94|1080p59.94
1080p60|720p60|1080p60
2048x1556PsF23.98|2048x1556PsF23.98|2048x1556PsF23.98
2048x1556PsF24|2048x1556PsF24|2048x1556PsF24
2048x1556PsF25|2048x1556PsF25|2048x1556PsF25`.split('\n').map(l=>{const [i,a,b]=l.split('|');return[i,'525i59.94','625i50',a,b]});
/* output format by switches 3 and 2 */
window.OC_FMT=[['PAL',0,0,2],['NTSC',0,1,1],['720p',1,0,3],['1080',1,1,4]];
window.OC_CHARGE=[['Under 10 percent','One flash'],['10 to 50 percent','Two flashes'],['50 to 90 percent','Three flashes'],['100 percent','On without flashing']];
