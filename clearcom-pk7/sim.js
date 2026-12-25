const SIM={pk7:{pn:'#1f3f5e',rows:[['Front',[['dc','DC output light']]]],s:()=>({p:1,o:0}),on:s=>s.p?{dc:s.o?'r':'g'}:{},
 btn:s=>[['pwr','Adapter in the wall socket',s.p],['ovl','Short or too many stations',s.o]],
 act:{pwr:s=>(s.p^=1)?'There is no power switch: the green light comes on at once.':'No light: there is no power.',ovl:s=>(s.o^=1)?'The light is red and the lines have no power. Take the cables off one by one to find the cause.':'The cause is gone. The light is green again within 4 seconds. If not, unplug the adapter for a moment.'},
 go:{ok:[],ovl:['ovl'],off:['pwr']},ok:'The light is green: the lines have power.',src:'After page 10 of the PK-7 manual.'},
smq1:{pn:'#17181b',rows:[['End of the box',[['mic','Microphone button']]]],s:()=>({m:0}),on:s=>({mic:s.m&&'g'}),btn:s=>[['mic','Microphone',s.m]],act:{mic:s=>(s.m^=1)?'The cap of the button is green: everybody on the line hears you.':'The microphone is off. You still hear the others.'},
 go:{ok:[],on:['mic']},ok:'The microphone is off. You hear the others.',src:'After page 3 of the Que-Com manual.'}};
