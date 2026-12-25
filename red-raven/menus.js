/* RED RAVEN: the settings of this camera for ../red-shared/dsmc2menus.js, dsmc2controls.js, dsmc2device.js and dsmc2body.js.
   Pages: guide 955-0127 v7.1 Rev. N, 2019; the PDF pages are the printed ones. map and fix turn the pages of the DRAGON guide (955-0177) into those of this guide; own, add and rp hold pages of this guide itself.
   formats: resolution, shape, width, height. */
window.DSC={cam:'RAVEN',name:'RAVEN',title:'RED RAVEN',raven:1,legacy:1,isocal:0,flip:1,noana:1,nocap:1,type:'RED RAVEN, DRAGON 4.5K',badge:'RAVEN',side:'RAVEN',small:'DRAGON 4.5K',smallW:40,smallU:25.3,
 map:'9:0 35:2 41:0 53:-2 61:-1 64:0 69:1 72:2 79:1 99:2 112:-1 131:0 133:-1 140:0 153:1 158:2 161:3 162:3 163:4 171:5 187:3 191:2 195:4 208:6 218:8 233:1 235:2',
 fix:{35:[36,37],48:[48,49],51:[50],55:[53],68:[68,69],70:[71,72],71:[72,73],76:[77,78],77:[79],78:[79],84:[85,86],99:[100,101],108:[110],109:[110],110:[110,111],127:[125,126],128:[126,127],129:[127,128],131:[130,131],138:[137],139:[139],149:[148,149],151:[151,152],152:[152,153],158:[159,160],159:[161,162],163:[166,167],187:[190],188:[190,191],189:[190,191],197:[201],204:[208,209],205:[209,210],215:[221,222],217:[224,225],233:[234,235]},ipp:{},
 url:'https://docs.reddigitalcinema.com/955-0127/RED_RAVEN_Operation_Guide_v7_1.pdf',doc:'955-0127, v7.1, Rev. N, July 31, 2019',pnote:'The page numbers in the PDF are the same as the printed ones. RED also has a newer version, 7.4, but only as web pages, so this guide follows the newest PDF.',
 intro:'Small, light cinema camera with the DRAGON 4.5K sensor and a built-in Canon lens mount that records RAW.',
 olpfs:[],sensorSpec:[['Type','RED DRAGON, 9.9 megapixel CMOS'],['Pixels','4608 x 2160'],['Size','23.0 x 10.8 mm'],['Dynamic range','16.5+ stops']],sensor:[23.04,10.8],dTop:197,dBot:198,
 init:{'Image/3D LUT/Select LUT/Creative 3D LUT':'None','Settings/Project/Format/Format/Anamorphic':'Off','Monitoring/Look Around/Look Around':'Off'},
 irisT:'The opening of the lens. With a supported Canon lens you set it here.',
 drop:['mthread','locpin','olpflock','backfocus','t38'],
 own:{
  mount0:{n:'Canon lens mount',what:'Built-in mount for Canon EF and EF-S lenses. You cannot change it for another mount.',use:'To put a lens on: turn the locking ring counter-clockwise, line up the red dots, turn the lens clockwise until it clicks, and turn the locking ring clockwise.',warn:'Use a lens support for a heavy or long lens. Put the mount cap on when there is no lens.',rp:[60,228,229],k:'ef canon attach lens change objectief verwisselen',go:'lens'},
  mpins:{n:'Lens contacts',what:'Contacts inside the mount. They connect the camera to the lens, for the aperture, autofocus and lens information.',use:'If the camera does not see the lens, use Init Lens in the Lens menu.',rp:[139,193],k:'lens data aperture autofocus electronic contacts'},
  olpf:{n:'OLPF, the filter in front of the sensor',what:'Optical low pass filter. It is built into the RAVEN, so you cannot change it.',use:'The OLPF menu shows its type.',warn:null,spec:null,rp:[144],k:'low pass filter moire'},
  sensor:{rp:[145,190]},
  slot:{spec:[['Fits','RED MINI-MAG'],['Speed of the camera','Up to 140 MB/s']],use:null,rp:[18,103,190]},
  ssdlab:{n:'Media opening mark',label:null,what:'The drawing shows stripes and two arrows next to the place of the media. The guide has no text about it.',rp:[195]},
  m3:{spec:[['Thread','M3x0.5'],['Depth','4.5 mm at most']]},
  fanin:{rp:[134,137,197]},
  t14:{n:'Threads on top',what:'Six threaded holes for the handles and for accessories.',label:'1/4-20',spec:[['Thread','1/4"-20'],['Depth','7.5 mm at most']],rp:[15,39,197]},
  m4:{spec:[['Thread','M4x0.7'],['Depth beside the port on top','6 mm at most'],['Depth beside the port on the side','5.5 mm at most']],rp:[15,195,197]},
  exhaust:{rp:[137,194]},
  tri14:{spec:[['Thread','1/4"-20'],['Depth','10 mm at most'],['Place','20.2 mm behind the front']],rp:[51,198]},
  tri381:{spec:[['Thread','3/8"-16'],['Depth','12 mm at most'],['Place','32.7 mm behind the front']],rp:[51,198]},
  tri382:{spec:[['Thread','3/8"-16'],['Depth','12 mm at most'],['Place','57.7 mm behind the front']],rp:[51,198]}},
 add:[
  {id:'lockring',n:'Locking ring of the lens mount',g:'front',what:'Second lock that holds the lens firmly in the mount. The guide calls it the secondary locking ring.',pos:[['Clockwise','Lock'],['Counter-clockwise','Open']],rp:[228],k:'lens lock ring loose play objectief vast'},
  {id:'lensrel',n:'Lens release button',g:'front',what:'Press and hold it while you turn the lens or the mount cap counter-clockwise to take it off.',use:'Open the locking ring first.',rp:[193,228],k:'remove lens unlock detach objectief los'},
  {id:'lpin',n:'Lock pin of the mount',g:'front',what:'Small pin on the face of the mount, next to the release button. The drawings show it, but the guide has no text about it.',rp:[193,195],k:'pin lens lock'}],
 lensTask:{n:'Change the lens',say:'lens, remove lens, attach, canon, ef, lens verwisselen, objectief',steps:['Turn the locking ring counter-clockwise.','Hold the lens release button and turn the lens or the mount cap counter-clockwise until it stops. Take it off.','Line up the red dot of the new lens with the red dot on the mount.','Turn the lens clockwise until it clicks, then turn the locking ring clockwise.','You may do this while the camera is on.'],c:['lockring','lensrel','mount0'],go:'lens',p:[228]},
 dropTasks:['Change the lens'],
 /* pages that do not follow map */
 more:(q,{cut,own})=>{const set=(l,p)=>{(function f(n){n.p=p;(n.kids||[]).forEach(f)})(q(l))};set('Monitoring/Advanced/Touch',[84]);set('Monitoring/Advanced/Genlock Offset',[85]);own('Monitoring/Advanced','',[83,84,85]);own('Monitoring/Advanced/Video/Small Dialogs on 9" LCD','',[83]);own('Overlays/Status/Lens/Rack Show Distance','',[91]);own('Settings/Focus/Mode/Size','',[124]);own('Settings/Focus/Mode/Confirm Style','',[124]);set('Settings/Setup/Communication/Serial',[131]);own('Settings/Setup/Communication/WiFi/SSID','',[133]);set('Settings/Setup/Communication/RCP',[132,237]);set('Settings/Maintenance/System Status/RCP Connections',[144]);
  own('Image','How the picture looks: color space, white balance, ISO, color, gain and curves.');own('Settings/Project/Format/Format/Pixels','Size of the recorded picture in pixels.',[110,111]);own('Settings/Project/Format','',[110]);own('Settings/Maintenance/Rediscover','Looks for all attached parts again, for example when a module does not work.');
  const ol=q('Settings/Maintenance/OLPF');ol.t='Shows which filter is built in.';ol.p=[144];ol.kids=[RedNodes.R('OLPF Type',[144],'The type of the built-in filter. The guide does not say which name you see here, so this copy leaves it empty.','',{go:'olpf',calc:()=>''})];},
 ana:()=>[],anaAll:['Off'],
 gaps:['The guide writes one format as "2.5K 2.1". By its size that is 2:1, so this guide says 2.5K 2:1.','The table of formats has 3.5K and 2.5K, but the technical specifications leave them out.','The Codec page mentions 2K and 4K for Avid files, but the specifications only name 2K. This guide shows 2K.','The cap that the pictures show on the lens mount is not on the model.'],
 unsure:['How deep the sensor, the filter and the lens contacts lie in the mount: the drawings do not show it.','The guide does not point out the lens release button in a picture. On the model it is the ribbed button beside the mount, the only one there in the drawings.'],
 modelNote:'The camera itself is built from the maker’s mechanical drawings in the guide: 125.5 mm wide, 143.9 mm high and 103.2 mm deep, without the lens mount and the module. The modules follow the photos.',
 fmt:'4.5K 2.1:1',
 formats:"4.5K 2.1:1 4608 2160|4.5K 2.4:1 4608 1944|4K FF 4096 2160|4K 2:1 4096 2048|4K 2.4:1 4096 1728|4K 16:9 3840 2160|3.5K FF 3584 1876|3.5K 2:1 3584 1792|3.5K 2.4:1 3584 1512|3.5K 16:9 3456 1944|3K FF 3072 1620|3K 2:1 3072 1536|3K 2.4:1 3072 1296|3K 16:9 2880 1620|3K 3:2 2880 1920|2.5K FF 2560 1340|2.5K 2:1 2560 1280|2.5K 2.4:1 2560 1080|2.5K 16:9 2304 1296|2.5K 3:2 2400 1600|2K FF 2048 1080|2K 2:1 2048 1024|2K 2.4:1 2048 864|2K 16:9 1920 1080|2K 3:2 1920 1280"};
window.DRG=DSMC2_MENUS(DSC);
