/* ATEM converters: positions read from Blackmagic's connection drawings (1324 px = 482.6 mm on the rack units) and size pictures. */
const AC_DOC='https://documents.blackmagicdesign.com/UserManuals/ATEMConverters.pdf',AC_DOCM='https://documents.blackmagicdesign.com/UserManuals/ATEM_Microphone_Converter_Manual.pdf',AC_SPEC='https://www.blackmagicdesign.com/products/atemconverters/techspecs',AC_SPECM='https://www.blackmagicdesign.com/products/atemmicrophoneconverter/techspecs';
const AC_MODELS=[
 {id:'camera',n:'ATEM Camera Converter'},
 {id:'studio',n:'ATEM Studio Converter',keys:4,H:122,X0:72.5,X1:1251,L:356,c:'#2c2d2e',side:{v:[110,157,26,53,7.4],s:[32,310,105]},rx:[55.5,1269],
  xlr:[153,67],mic:[198,223],hp:[267,292],ky:[45.5,78.5],k0:543,kp:41.5,pgm:719,br:[525,684,22,101],gr:[761,919],kn:[965,60],
  iec:[113.5,62.5,89,99],rca:[183,224,29.5,51],dc:[186.5,86],usb:[224.5,96.5],aesx:1197,loops:[1121.2,1172.6,1224.2],ly:[33,83]},
 {id:'talkback',n:'ATEM Talkback Converter 4K',keys:8,H:122,X0:70,X1:1254,L:361,c:'#363b3e',side:{v:[78,246,21,95,7.9],s:[26,312,103]},rx:[82,1246],
  xlr:[151.5,61.5],mic:[196,220.5],hp:[280.5,305],ky:[45,78],k0:372,kp:42.1,pgm:717.5,br:[355.5,685,20.5,101.5],gr:[760.5,920],kn:[967,61],
  iec:[138.5,60.5,76,85],rca:[205,243.5,31,52],dc:[207.5,85],usb:[243,93],aesx:1160,loops:[1112,1160,1208.7],ly:[38.7,87.3]},
 {id:'mic',n:'ATEM Microphone Converter'}];
/* signs, 24 x 24 */
const AC_ICON={spk:['M3 9h4l6-5v16l-6-5H3z','M16 8.5q3 3.5 0 7M18.5 6q5 6 0 12'],mute:['M3 9h4l6-5v16l-6-5H3z','M4 21L20 3'],mic:['M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z','M6.5 11a5.5 5.5 0 0 0 11 0M12 17v4M8.5 21h7'],
 power:['','M8 6.5a7.5 7.5 0 1 0 8 0M12 3v8'],hp:['M3.5 14h3.5v6.5H5.5a2 2 0 0 1-2-2zM17 14h3.5v4.500a2 2 0 0 1-2 2H17z','M4 14a8 8 0 0 1 16 0'],bat:['M4 9h8v6H4z','M2.500 7.500h17v9h-17zM19.500 10.500h2v3h-2z'],cam:['M4.500 2.500a3 3 0 1 0 .01 0zM12.500 2.500a3 3 0 1 0 .01 0zM5 10h10v7H5zM15.500 13l4-2.500v6l-4-2.500z','M5 21h4M7 19v4M13 21h4'],usb:['M19 9l4 3-4 3zM2 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0','M4 12h16M8 12l3.500-4.500h3M10 12l3.500 4.500h2.500'],wedge:['M2 17L22 8v9z','']};
const AC_DRAW=(c,n,x,y,z,col)=>{const q=z/24;c.save();c.translate(x-z/2,y-z/2);c.scale(q,q);c.fillStyle=c.strokeStyle=col;c.lineWidth=1.6;const [f,l]=AC_ICON[n];if(f)c.fill(new Path2D(f));if(l)c.stroke(new Path2D(l));c.restore()};
