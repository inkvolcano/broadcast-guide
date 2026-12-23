/* AJA 3GM: facts from the manual v1.5. Read by the guide and by the working copy. */
const G3_LAB=[['MUX','MODE','DA'],['B','OUT MAP','A'],['YCbCr','INPUT','RGB'],['10','INPUT','12'],['LIN','MON TYPE','LOG'],['SMPTE','MON RNG','FULL'],['VID/A','MON SEL','KEY/B'],['AUTO','INP MODE','MAN']];
// practice signals: n name, k kind, c colour type, b bits, key alpha channel, mon format on the monitor output (table 2, p. 8)
const G3_SIG={none:{n:'No signal',k:'off'},sd:{n:'SD on Link A',k:'sd'},hd:{n:'HD, one cable on Link A',k:'hd'},d:{n:'Dual Link 1.5G, 1080p59.94, YCbCr, 10 bit',k:'dl',c:0,b:0,mon:'1080i59.94'},dk:{n:'Dual Link 1.5G, 1080p23.98, RGB with key, 10 bit',k:'dl',c:1,b:0,key:1,mon:'1080p23.98'},a:{n:'3G Level A, 1080p59.94, YCbCr, 10 bit',k:'3g',c:0,b:0,lv:'A',mon:'1080i59.94'},b:{n:'3G Level B, 1080p23.98, RGB, 12 bit',k:'3g',c:1,b:1,lv:'B',mon:'1080p23.98'}};
const G3_MENUS=[{id:'main',n:'Conversion',p:5,what:'Switches 1 and 2 choose what goes out.',items:[
 {n:'Switch 1: mode',what:'MUX changes two cables into one, or one into two. DA keeps the number of cables the same.',opts:'Left: MUX. Right: DA. One HD or SD signal always goes to all three outputs',p:5,go:'dip/1'},
 {n:'Switch 2: 3G output map',what:'Chooses which kind of 3G signal goes out.',opts:'Left: Level B. Right: Level A',p:5,go:'dip/2'}]},
 {id:'inp',n:'Input signal',p:[5,6],what:'Switches 3, 4 and 8 tell the unit what comes in. A signal can carry this itself, in its payload ID.',items:[
 {n:'Switch 3: input colour type',what:'Counts when switch 8 is on MAN, or when the signal has no payload ID.',opts:'Left: YCbCr. Right: RGB',p:5,go:'dip/3'},
 {n:'Switch 4: input bit depth',what:'Counts when switch 8 is on MAN, or when the signal has no payload ID.',opts:'Left: 10 bit. Right: 12 bit',p:5,go:'dip/4'},
 {n:'Switch 8: input mode',what:'Auto reads the payload ID of the signal. Manual always uses switches 3 and 4.',opts:'Left: automatic. Right: manual',p:6,go:'dip/8'}]},
 {id:'mon',n:'Monitor output',p:6,what:'Switches 5, 6 and 7 only change the monitor output, never the main outputs.',items:[
 {n:'Switch 5: monitor type',what:'Tells the unit whether the picture is linear or logarithmic. With LOG it does a 10 bit Cineon to 8 bit linear conversion first.',opts:'Left: linear. Right: log',p:6,go:'dip/5'},
 {n:'Switch 6: monitor range',what:'Tells the unit which colour range the picture has.',opts:'Left: SMPTE (040h to 3ACh). Right: full (004h to 3FBh)',p:6,go:'dip/6'},
 {n:'Switch 7: monitor select',what:'With a key (alpha channel) in the signal it chooses the picture or the key. Without a key it chooses Link A or Link B.',opts:'Left: picture or Link A. Right: key or Link B',p:6,go:'dip/7'}]}];
