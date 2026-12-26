/* Fujinon ZK12x25-F and ZK12x25-M. Controls and tasks: controls.js. Scales: scales.js. Practice panel: menu.html. Model: model.js. */
{const U='https://asset.fujifilm.com/global/files/2021-08/bb8e342ee26a0c8c9a14add255ff35c9/ZK12x25FM.pdf',PG='https://www.fujifilm.com/ph/en/business/cine-and-broadcast/cinelens/zk',ids=ZK12.ids;
const over=id=>({controls:ZK12.controls(id),tasks:ZK12.tasks(id),menus:{frame:'menu.html?m='+id,title:'Turn the rings',intro:'The lens has no motor and no menus. This panel is our own layout. It shows the scales of the lens, and the model turns along.',tabs:ZK12.tabs(id)}});
Guide({title:'Fujinon ZK12x25 cine zoom',maker:'Fujinon',example:'change between feet and metres',
 intro:'A manual 25-300 mm zoom with a PL mount for 35 mm cameras, as ZK12x25-F with a scale in feet and as ZK12x25-M with a scale in metres. Pick the version, turn the model, tap a ring, screw or lever to read what it does.',
 manual:{url:U,name:'ZK12x25-F/M Operation Manual (PDF)',date:'CINE-17T/R3. The pages are in Japanese, English and Chinese next to each other. Parts and drawings: PDF pages 20 to 23',page:p=>U+'#page='+p,label:p=>'PDF p. '+p},
 sources:[{n:'Operation manual of the ZK12x25-F and ZK12x25-M (PDF)',url:U},{n:'Colour photo: the maker’s page of the ZK series',url:PG}],
 models:ids.map(id=>({id,n:ZK12.D[id].s,over:over(id)})),...over(ids[0]),
 dist:27,center:[0,-1,0],floor:-5.8,
 views:{front:{n:'Front',az:38,el:14,d:30},scale:{n:'Scale side',az:90,el:2},rear:{n:'Rear',az:180,el:4,d:18,t:[0,-1,-5]},other:{n:'Other side',az:-90,el:2},top:{n:'Top',az:180,el:84,d:30},under:{n:'Underside',az:0,el:-84,d:30},open:{n:'Rear, at an angle',az:-145,el:32}},
 groups:[{id:'ring',n:'Rings on the lens',zoom:9},{id:'back',n:'Mount, macro and drive unit',zoom:7},{id:'barrel',n:'Barrel and foot',zoom:9},{id:'front',n:'Front',zoom:10}],
 extras:[{id:'lev',n:'Without levers'}],
 unsure:['The drawings show the lens from both sides and from the back. The glass and the inside of the front were judged by eye.','The holes on the top and the underside are placed at equal steps from the ones in the drawings. The number of six is from the manual.','The shape of the cover over the drive unit connector follows its outline from the side and from the back.','The figures at the top and bottom edge of the drawing are hard to read there: 150 mm, '+'10 ft, 4 ft, 3 m and 1.2 m. The 150 was checked in the maker’s photo.'],
 gaps:['The optional drive unit has its own manual and is not in this guide.','The manual does not say what the contacts on the mount carry.','The maker’s name, the approval marks and the print of the label are left out.'],
 modelNote:'Built from the outline drawings in the manual (PDF p. 21 and 23). Rings, scales, holes and levers were measured there. The black finish follows the photo on the maker’s page. The maker’s name is left out.',
 build:(k,m)=>window.ZK12_BUILD(k,m&&m.id||m||ids[0])});}
