/* Panasonic AV-HSW10: page set-up. Parts, menus and 3D model are in the other files. */
{
const opts=x=>{const a=x.a,def=x.d==null||x.d===''?'':` Factory setting: ${x.t=='w'?'pattern '+x.d:x.t=='s'?'1 second':String(x.d).replace('-','−')}.`;
 if(x.t=='l')return (a.length>14?a.slice(0,6).join(', ')+' and '+(a.length-6)+' more':a.join(', '))+'.'+def;
 if(x.t=='r')return `${a[0].toFixed(a[2])} to ${a[1].toFixed(a[2])}`.replace(/-/g,'−')+'.'+def;
 if(x.t=='s')return '0 to 999 frames.'+def;if(x.t=='w')return 'Patterns 1 to 16.'+def;if(x.t=='c')return (a?`Up to ${a} characters.`:'Text.')+def;if(x.t=='i')return 'Four numbers from 0 to 255.'+def;return ''};
const walk=(l,path,at,p)=>l.flatMap((x,i)=>{if(x.dup)return[];const go=[...path,i];return x.t=='m'?walk(x.c,go,[...at,x.as||x.n],x.p):[{n:x.as||x.n,at:at.join(', '),what:x.what,p:x.p,go:go.join('.'),opts:opts(x)}]});
const tabs=HSW_M.map((m,i)=>({n:m.n,p:m.p,what:m.what,items:walk(m.c,[i],[],m.p)}));
Guide({title:'Panasonic AV-HSW10',maker:'Panasonic',intro:'Compact live switcher: every button, lever, connector and menu setting explained from the official manual, with an on-screen menu you can practise on.',example:'picture in picture',
 manual:{url:'https://pro-av.panasonic.net/manual/pdf/AV-HSW10PJ.EJ_full(DVQP3077UA)_E.pdf',name:'AV-HSW10 Operating Instructions, DVQP3077UA',size:'PDF, 162 pages'},
 sources:[{n:'Maker drawing (shape and places of the 3D model)',url:'https://pro-av.panasonic.net/en/download/cad/cad_data/AV-HSW10_cad.pdf'},{n:'Maker product page (photos: colours)',url:'https://pro-av.panasonic.net/en/products/av-hsw10/'}],
 dist:20,center:[0,0,0],floor:-1.62,
 views:{hero:{n:'Overview',az:22,el:44,d:20},top:{n:'Panel',az:0,el:76,d:17.5},left:{n:'Buses',az:0,el:66,d:10.5,t:[-1.8,.8,.6]},right:{n:'Transitions',az:0,el:66,d:10.5,t:[2.9,.8,.6]},front:{n:'Front',az:0,el:8,d:22},side:{n:'Fan side',az:90,el:8,d:17},lside:{n:'Power side',az:-90,el:8,d:17},rear:{n:'Rear',az:180,el:10,d:21}},
 groups:[{id:'lamp',n:'Lamps',zoom:7},{id:'fn',n:'Function buttons',zoom:7.5},{id:'osd',n:'Menu control',zoom:7},{id:'dele',n:'AUX bus delegation',zoom:7.5},{id:'xpt',n:'Crosspoint rows',zoom:8.5},{id:'trans',n:'Transitions',zoom:7.5},{id:'rear',n:'Rear panel',zoom:6},{id:'side',n:'Left and right side',zoom:7},{id:'front',n:'Front',zoom:6}],
 controls:HSW_CONTROLS,tasks:HSW_JOBS,
 menus:{title:'On-screen menu',intro:'This is a working copy of the menu that the switcher shows on a monitor, with the buttons and the dial that work it. The screens follow the pictures on pages 26 to 29 and 31 of the manual. The menus, their order, choices and factory settings come from the table on pages 121 to 155. No picture is changed.',frame:'menu.html',tabs},
 modelNote:'The model is measured from Panasonic’s drawing at real proportions: 254 × 67 × 175 mm. The lit buttons are an example, as in the maker’s photos. The maker’s logo and the HDMI logo are left out on purpose. The cable clamp is not fitted, so that its hole is visible.',
 gaps:['The drawing does not show the underside, apart from the feet. It is plain here.',
  'The manual gives ranges for the numbers but no step size. The practice menu changes the last digit that is printed.',
  'The pictures of the System menu on pages 27 and 28 have no lines for IP Mode, Switcher Title and User Auth. The table on page 148 has them. This guide follows the table.',
  'The picture of the status display on page 31 shows Still1V, Still2V and CBAR under crosspoints 10 to 12. The tables on pages 96 and 127 give CBAR, CBGD1 and CBGD2 as factory setting. This guide follows the tables.',
  'The manual does not picture how you enter an IP address, the YES or NO question, or the characters behind the 123#+= key. The practice menu says so and does not invent a screen.',
  'The values of the eight ready-made colours are not printed, so Load does not change the three colour values here.',
  'FS Delay, System Menu Lock, Key Status and the alpha type of an NDI input are in the table without a full explanation.',
  'The manual contradicts itself on a few points. The Source Name of an NDI output is display only in the table, but page 82 lets you type it. The switcher title has 32 or 20 characters. The factory IP address is 192.168.0.8 on pages 99 and 152, and 192.168.0.50 on page 113.',
  'Values that come from an input signal, a camera or a USB memory stay empty, because nothing is connected.'],
 build:HSW_BUILD});
}
