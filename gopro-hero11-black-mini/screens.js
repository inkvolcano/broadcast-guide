/* The status screen of the HERO11 Black Mini: 72 x 32 dots, redrawn from the pictures in the manual (sheets 7, 10, 23, 30 to 32).
   Only screens that the manual pictures are drawn. Every other state shows a plain text notice. */
const SCR=(()=>{
const B={A:'.####. ##..## ##..## ###### ##..## ##..## ##..##',B:'#####. ##..## ##..## #####. ##..## ##..## #####.',C:'.####. ##..## ##.... ##.... ##.... ##..## .####.',D:'#####. ##..## ##..## ##..## ##..## ##..## #####.',E:'##### ##... ##... ####. ##... ##... #####',F:'##### ##... ##... ####. ##... ##... ##...',G:'.####. ##..## ##.... ##.### ##..## ##..## .####.',H:'##..## ##..## ##..## ###### ##..## ##..## ##..##',I:'## ## ## ## ## ## ##',K:'##..## ##..## ##.##. ####.. ##.##. ##..## ##..##',L:'##... ##... ##... ##... ##... ##... #####',M:'##...## ###.### ####### ##.#.## ##...## ##...## ##...##',N:'##..## ###.## ###### ##.### ##..## ##..## ##..##',O:'.####. ##..## ##..## ##..## ##..## ##..## .####.',P:'#####. ##..## ##..## #####. ##.... ##.... ##....',R:'#####. ##..## ##..## #####. ##.##. ##..## ##..##',S:'.####. ##..## ##.... .####. ....## ##..## .####.',T:'###### ..##.. ..##.. ..##.. ..##.. ..##.. ..##..',U:'##..## ##..## ##..## ##..## ##..## ##..## .####.',V:'##..## ##..## ##..## ##..## ##..## .####. ..##..',W:'##...## ##...## ##...## ##.#.## ####### ###.### ##...##',X:'##..## ##..## .####. ..##.. .####. ##..## ##..##',Y:'##..## ##..## .####. ..##.. ..##.. ..##.. ..##..',
0:'.####. ##..## ##..## ##..## ##..## ##..## .####.',1:'.##. ###. .##. .##. .##. .##. ####',3:'.####. ##..## ....## ..###. ....## ##..## .####.',4:'....## ...### ..#### .##.## ###### ....## ....##',5:'###### ##.... #####. ....## ....## ##..## .####.',6:'.####. ##.... ##.... #####. ##..## ##..## .####.',7:'###### ....## ...##. ...##. ..##.. ..##.. ..##..',8:'.####. ##..## ##..## .####. ##..## ##..## .####.',9:'.####. ##..## ##..## .##### ....## ....## .####.','.':'.. .. .. .. .. ## ##',':':'.. ## ## .. ## ## ..','?':'.####. ##..## ....## ..##.. ..##.. ...... ..##..'};
/* thin figures of the recording time */
const H={1:'.# ## .# .# .# .# .# .#',H:'#...# #...# #...# ##### #...# #...# #...# #...#',5:'##### #.... #.... ####. ....# ....# ....# ####.',9:'.###. #...# #...# #...# .#### ....# ....# .###.',':':'. . # . . # . .'};
const X='#.....# ##...## .##.##. ..###.. .##.##. ##...## #.....#',V='........# .......## ......##. ##...##.. .##.##... ..###.... ...#.....';
const W=(t,F)=>[...t].reduce((a,c)=>a+(c==' '?4:F[c].indexOf(' ')+1),-1);
const paint=(g,w,h,f)=>{/* glass with a dot screen in the middle, 80 x 40 dots in all */
 g.fillStyle='#050506';g.fillRect(0,0,w,h);const u=Math.min(w/80,h/40),ox=(w-72*u)/2,oy=(h-32*u)/2;g.save();g.beginPath();g.rect(ox,oy,72*u,32*u);g.clip();
 const px=(x,y,a=1,b=1,c='#fff')=>{g.fillStyle=c;g.fillRect(ox+x*u,oy+y*u,a*u*1.02,b*u*1.02)},bits=(s,x,y,c)=>s.split(' ').forEach((r,j)=>[...r].forEach((q,i)=>q=='#'&&px(x+i,y+j,1,1,c))),
 say=(t,x,y,F=B)=>{for(const c of t){if(c==' '){x+=4;continue}bits(F[c],x,y);x+=F[c].indexOf(' ')+1}},
 mid=(t,y)=>{const a=W(t,B);say(t,a>65?4:Math.round(35.5-a/2),y)};
 f({px,bits,say,mid});g.restore()};
const MODES=['VIDEO','MAX LENS VIDEO','TIMEWARP','MAX LENS TIME','STAR TRAILS','LIGHT PAINTING','VEHICLE LIGHTS','TIME LAPSE','NIGHT LAPSE'],MENU=['SETTINGS','BEEPS','PAIR','FORMAT SD','FACTORY RESET','ABOUT'],ASP=['16:9','4:3','8:7'];
const yn=(q,v)=>{q.px(v?36:0,16,36,16);q.bits(X,14,20,v?'#fff':'#000');q.bits(V,49,20,v?'#000':'#fff')},ok=q=>{q.px(0,16,72,16);q.bits(V,31,20,'#000')};
const D={off:()=>{},
 capture:(q,S)=>{q.say('1H:59',4,5,H);q.px(55,5,11,1);q.px(55,12,11,1);q.px(54,5,1,8);q.px(66,5,1,8);q.px(67,7,1,4);for(const x of [56,58,60])q.px(x,7,1,4);q.say('VIDEO 4K 60 SV',4,21)},
 menu:(q,S)=>{q.mid(MENU[S.i],13);q.bits('#...# .#.#. ..#..',33,27)},
 mode:(q,S)=>{q.mid('MODE',5);q.mid(MODES[S.m],21)},
 aspect:(q,S)=>{q.mid('ASPECT',5);q.mid(ASP[S.a],21)},res:q=>{q.mid('RES',5);q.mid('5.3K',21)},lens:q=>{q.mid('LENS',5);q.mid('WIDE',21)},fps:q=>{q.mid('FPS',5);q.mid('60',21)},
 lang:q=>{q.mid('LANGUAGE',5);q.mid('ENGLISH',21)},eng:(q,S)=>{q.mid('ENGLISH?',5);yn(q,S.y)},terms:(q,S)=>{q.say('BY USING THIS',4,5);yn(q,S.y)},agree:q=>{q.say('TO USE THIS',4,5);ok(q)},upgrade:q=>{q.say('UPGRADE YOUR',4,5);ok(q)}};
const DEF={scr:'capture',i:0,m:0,a:0,y:0,rec:false};
const top=(g,w,h,S)=>{S=S.scr?S:{...DEF,...S};if(D[S.scr])return paint(g,w,h,q=>D[S.scr](q,S));
 g.fillStyle='#2b3033';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let z=h*.13;const t=String(S.note||'');g.font=`700 ${z}px Barlow,Arial,sans-serif`;while(g.measureText(t).width>w*.9){z*=.94;g.font=`700 ${z}px Barlow,Arial,sans-serif`}g.fillText(t,w/2,h*.42);g.font=`500 ${h*.085}px Barlow,Arial,sans-serif`;g.fillStyle='#c9d0d3';g.fillText('The manual does not picture this screen.',w/2,h*.62)};
return {top,DEF,MODES,MENU,ASP}})();
