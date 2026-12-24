/* Panasonic AV-HS6000: page set-up. Parts, menus and 3D model are in the other files. */
{
const num=(v,d)=>(+v).toFixed(d).replace('-','−'),O=HS_O,T=HS_T;
const opts=x=>{const [,t,a,d]=x,def=d===''||t=='d'||t=='r'?'':t=='n'?num(d,a[2])+a[3]:d,end=def!==''&&def!=null?` Factory setting: ${def}.`:'';
 if(t=='s')return 'Off or On.'+end;if(t=='r')return 'One of the group.';if(t=='l'){const l=O[a];return (l.length>14?l.slice(0,6).join(', ')+' and '+(l.length-6)+' more':l.join(', '))+'.'+end}
 if(t=='n')return `${num(a[0],a[2])} to ${num(a[1],a[2])}${a[3]}.`+end;if(t=='f')return `${a[0]} to ${a[1]} frames.`+end;if(t=='i')return 'Four numbers from 0 to 255.'+end;return end.trim()};
/* functions, tabs and lines that are the same for several keys, inputs or outputs are listed once */
const span=l=>l.length>1?`${l[0]} to ${l[l.length-1]}`:l[0];
const ABOUT={0:'The two mix effect rows: keys, background transition, wipes and picture effects.',1:'Downstream keys, upstream keys and colour backgrounds.',2:'Stills, clips, shot memories, event memories, macros and key presets.',3:'The system: format, sync, network, control panel, tally, alarms and reset.',4:'Inputs, outputs, converters and colour correctors.',5:'The four multiviewer outputs.',6:'Plug-in software.',7:'Saving and loading everything as a project.',8:'How the control panel works.'};
const tabs=HS_M.map(([b,fs],m)=>{const items=[],byF={};
 fs.forEach(([fn,p,ts],f)=>{const q=JSON.stringify(ts.map(t=>[t[2],t[3]]));(byF[q]??=[]).push([fn,p,ts,f])});
 for(const g of Object.values(byF)){const [,,ts,f]=g[0],fn=span(g.map(x=>x[0])),byT={};
  ts.forEach((t,i)=>{const q=t[2].length?JSON.stringify(t[2]):'x'+t[3];(byT[q]??=[]).push([t,i])});
  for(const h of Object.values(byT)){const [t,i]=h[0],tn=span(h.map(x=>x[0][0]));
   if(!t[2].length){items.push({n:h.length>1?fn:tn,at:h.length>1?tn:fn,what:T[t[3]],p:t[1],go:[m,f,i].join('.'),opts:''});continue}
   const byL={};t[2].forEach((n,l)=>{const q=JSON.stringify(HS_L[n][1]);(byL[q]??=[]).push([HS_L[n][0],l,n])});
   for(const u of Object.values(byL)){const [,l,n]=u[0],ln=span(u.map(x=>x[0]));HS_L[n][1].forEach((x,k)=>{if(!x)return;const y=HS_I[x];items.push({n:y[0],at:[fn,tn,ln].join(', '),what:T[y[4]],p:y[5]==t[1]?t[1]:[y[5],t[1]],go:[m,f,i,l,k].join('.'),opts:opts(y)})})}}}
 return {n:b.length>1?'ME1 and ME2':b[0],p:fs[0][1],what:ABOUT[m]||'',items}});
const common='main frame AV-HS60U2 and menu panel AV-HS60C3. Every button, lever, connector and menu setting is explained from the official manual, with a menu panel you can practise on.';
Guide({title:'Panasonic AV-HS6000',maker:'Panasonic',intro:'Live switcher with two mix effect rows: control panel AV-HS60C2, '+common,example:'chroma key',
 manual:{url:'https://pro-av.panasonic.net/manual/pdf/AV-HS6000(VQT5J51A-8(E)).pdf',name:'AV-HS6000 Operating Guide, VQT5J51A-8(E)',size:'PDF, 206 pages'},
 sources:[{n:'Dimension drawing by the maker (shape and places of the 3D model)',url:'https://pro-av.panasonic.net/en/download/dimension/pdf/hs6000_dimension.pdf'},{n:'Brochure by the maker (photos: colours)',url:'https://pro-av.panasonic.net/en/download/brochure/pdf/av-hs6000.pdf'}],
 dist:30,center:[0,0,0],floor:-1.6,
 models:[{id:'c2',n:'With panel AV-HS60C2',over:{}},{id:'c4',n:'With panel AV-HS60C4',over:{views:HS_VIEWS(1),intro:'Live switcher with two mix effect rows: compact control panel AV-HS60C4, '+common}}],
 views:HS_VIEWS(),
 groups:[{id:'xpt',n:'Crosspoint area',zoom:4.6},{id:'multi',n:'Multi-selection panel',zoom:4.2},{id:'trans',n:'Transition area',zoom:4.2},{id:'keys',n:'KEY and DSK areas',zoom:4.2},{id:'pos',n:'Positioner and memory card',zoom:3.8},{id:'menu',n:'Menu panel',zoom:5.5},{id:'cp',n:'Control panel, front and side',zoom:4.2},{id:'cpr',n:'Control panel, rear',zoom:3},{id:'mf',n:'Main frame, front',zoom:4.5},{id:'mfr',n:'Main frame, rear',zoom:4.5}],
 controls:HS_CONTROLS,tasks:HS_JOBS,
 menus:{title:'Menu panel',intro:'This is a working copy of the touch menu panel AV-HS60C3, with its buttons and dials. The screens follow the pictures on pages 30, 35 to 38, 55 and 64 of the manual. The menus, their order, choices and factory settings come from the table on pages 185 to 201. No picture is changed. Settings that are the same for several keys, inputs or outputs stand once in the list.',frame:'menu.html',tabs},
 modelNote:'The model is measured from Panasonic’s drawings at real proportions: control panel AV-HS60C2 980 × 267 mm, AV-HS60C4 656 × 400 mm, menu panel 290 × 177 mm, main frame 482 × 132 × 418 mm. It shows the units with two power supplies. The main frame AV-HS60U1 and the panel AV-HS60C1 have only power supply 1. How the units stand together is our own arrangement. The lit buttons and the names on the displays are examples, after the maker’s photos and the pictures in the manual. The maker’s logo is left out on purpose.',
 unsure:['The left sides of the control panels and the menu panel. They are shown like the right sides, which the drawing does show.','The left side of the main frame. No official source shows it, so it is left plain.','The undersides.','The stand of the menu panel. The drawing shows only its four fixing holes, 75 mm apart, so the panel leans here without a stand.'],
 gaps:['Two buttons on the menu panel, two small ones beside DISP and one under ME CHG have no print. The manual does not say what they do.','The manual prints the colour palette in grey. It does not say which colour belongs to which hue number, or which eight colours are there from the start.','The manual gives ranges for the numbers but no step for the dials. The practice panel changes the last digit that is printed.','The factory settings of the times are not stated, nor how a time without a colon is read.','The screens for storing, recalling and assigning are not pictured with all their fields. The practice panel explains them in text.','Some pictures in the manual show other tab names than the menu table, such as Flying Key Adjust. This guide follows the table.','Page 53 explains Bus Mode Type and Each Bus Mode, and page 150 a DSKPST setting. The menu table does not have them, so the practice panel does not either.','The menu table prints the name Switcher Mode twice on the Video tab. Page 141 calls the first one Video Format, and so does this guide.'],
 build:HS_BUILD});
}
