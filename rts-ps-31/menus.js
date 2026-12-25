/* PS-31 (a), PS-15 (b) and PS-8 (c): what you can set, and the capacity figures. Page numbers are the printed ones. */
const P3_MAN={a:'https://products.rtsintercoms.com/download/98268',b:'https://products.rtsintercoms.com/download/98261',c:'https://products.rtsintercoms.com/download/98260'},P3_WP={'1-1':7,'1-2':8,'1-3':9,'2-1':10,'2-2':11,'3-1':12,'3-2':13,'3-3':14,'3-4':15,'3-5':16,'3-6':17},P3_PDF=(id,n)=>id=='a'?+n+4:id=='c'?P3_WP[n]:+n;
/* PS-31: end points of the four lines in figure 2 (p. 4). b = beltpacks only, s = speaker stations only */
const P3_CAP=[{id:'1',n:'All three channels, stations without call light',b:40,s:20},{id:'2',n:'One channel, stations without call light',b:30,s:15},{id:'3',n:'All three channels, stations with call light',b:26,s:13},{id:'4',n:'One channel, stations with call light',b:20,s:10}];
/* PS-8: the lines in figures 3-3 and 3-4 (p. 3-4, 3-5); the graphs stop at 12 beltpacks */
const P3_CP8=[{id:'1',n:'Up to 150 m (500 feet), stations without call light',b:12.5,s:6.75,mb:12},{id:'2',n:'Up to 150 m (500 feet), stations with call light',b:7.35,s:5,mb:7},{id:'3',n:'Up to 800 m (half a mile), stations without call light',b:12,s:6.75,mb:12},{id:'4',n:'Up to 800 m (half a mile), stations with call light',b:7.35,s:3.8,mb:7}],P3_LN={a:P3_CAP,c:P3_CP8};
/* PS-15: current per station in mA, highest number, distance in m on 22 gauge wire (p. 6) */
const P3_ST=[['BP300',37,27,1531],['BP300L',60,16,944],['BP317',37,27,1531],['BP320',45,22,1259],['BP320L',67,15,846],['BP325',80,11,708],['BP325SM',60,16,944],['SPK300',100,10,567],['SPK300L',125,8,453]];
const P3_SET={a:{
 pwr:{n:'Turn the supply on',p:[5],what:'Turn on POWER. The three CHANNEL STATUS lights must be on, and FAULT and THERMAL OVERLOAD off.'},
 asg:{n:'Choose the channel for the program sound',p:[1,5],what:'Set CHANNEL ASSIGN to 1, 2 or 3. That channel gets the sound from PROGRAM INPUT.'},
 lev:{n:'Make the program sound louder or softer',p:[5],what:'Turn LEVEL. It works on the channel you chose with CHANNEL ASSIGN.'},
 alert:{n:'Turn the alarm sound on or off',p:[2,5],what:'Set AUDIBLE ALERT to ON for a beep when a channel has a fault. The FAULT light flashes in both positions.'},
 z:{n:'Set the impedance of a channel',p:[2,3,5],what:'Set the switch on the back to 200 Ω NORM. Use 400 Ω DUAL only for a channel that is joined to a second PS-31.'}},
b:{z:{n:'Set the impedance',p:[4,5],what:'Set the switch on the back to NORM (200 Ω). Use DUAL (400 Ω) only when two PS-15 supplies are joined.'}},
c:{z:{n:'Set the impedance',p:['1-1','3-1'],what:'Set the switch on the back to NORM (200 Ω). Use DUAL (400 Ω) only when two PS-8 supplies are joined.'}}};
const P3_TABS=id=>id=='a'?[
 {n:'Switches',what:'The PS-31 has no menus. These are the things you can set.',p:[1,2],items:Object.entries(P3_SET.a).map(([k,x])=>({n:x.n,what:x.what,p:x.p,go:k}))},
 {n:'Lights',what:'What the lights tell you.',p:[5],items:[{n:'CHANNEL STATUS is on',what:'The channel works normally.',p:[2,5],go:'ok'},{n:'CHANNEL STATUS is off, FAULT flashes',what:'That channel has a fault: too much current, too much voltage, a short circuit or a deep dip in the mains. It comes back when the fault is gone.',p:[2,5],go:'fault'},{n:'THERMAL OVERLOAD is on',what:'The supply is too hot and has switched itself off. It starts again when it has cooled down.',p:[5],go:'hot'}]},
 {n:'How many stations',what:'The highest numbers from the graph in the manual. Mixed systems: use the calculator under the practice panel.',p:[4],items:P3_CAP.map(c=>({n:c.n,what:`Up to ${c.b} beltpacks, or ${c.s} speaker stations.`,p:[4],go:'cap'+c.id}))}]:id=='c'?[
 {n:'Switch',what:'The PS-8 has no menus and one switch.',p:['3-1','3-3'],items:Object.entries(P3_SET.c).map(([k,x])=>({n:x.n,what:x.what,p:x.p,go:k}))},
 {n:'How many stations',what:'The highest numbers from the graphs in the manual. Mixed systems: use the calculator under the practice panel.',p:['3-4','3-5'],items:P3_CP8.map((c,i)=>({n:c.n,what:`Up to ${c.mb} beltpacks, or ${Math.floor(c.s)} speaker stations.`,p:[i<2?'3-4':'3-5'],go:'cap'+c.id}))}]:[
 {n:'Switch',what:'The PS-15 has no menus and one switch.',p:[4,5],items:Object.entries(P3_SET.b).map(([k,x])=>({n:x.n,what:x.what,p:x.p,go:k}))},
 {n:'How many stations',what:'One type of station on one PS-15. Add up the currents for a mix: the total must stay under 1000 mA.',p:[5,6],items:P3_ST.map(([n,i,q,d])=>({n,what:`Up to ${q} stations, ${i} mA each. One station works up to ${d} m away on 22 gauge wire.`,p:[6],go:'st'+n}))}];
