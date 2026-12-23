// AJA BRIDGE NDI 3G: how the unit behaves (manual v1.10). Examples of names and addresses are the ones in the manual's figures.
class BNdi{
 constructor(){this.io={sdi:'1080p29.97',ndi:'1080p29.97',m:1,c:1};this.pw=1;this.boot=0;this.t0=Date.now();this.fresh();this.ver='6';
  this.eng=['e','d'];this.src(8,0);this.src(9,1);this.src(10,2);this.src(11,3);[0,1,2,3,4].forEach(i=>this.ch[i].name='HD CH 0'+(i+1))}
 fresh(){this.eng=['e','e'];this.mode=['HD','HD','HD','HD'];this.buf=['Medium','Medium','Medium','Medium'];this.rate=['NTSC Frac','NTSC Frac'];this.ref=['Freerun','Freerun'];
  this.ch=Array.from({length:16},()=>({name:'',en:1,pix:'8 Bit UYVY',black:0,tp:0,pat:'Bars 100%',mute:0,lvl:0,tce:'Auto',tcd:'Non Drop',fs:0,conv:'Actual',src:-1,fd:0}));
  this.nd=Array.from({length:8},(_,i)=>({n:`BRIDGE-NDI-3G (HD CH 0${i+1})`,url:'192.168.1.9'+[':5961',':5962',':5963',':5970',':5965',':5969','',''][i],fav:0}));
  this.max=8;this.scan='All Details';this.recv='Single-TCP';this.disc=0;this.dip='';this.name='tslab-bndi-00333';this.date={tz:'(UTC) Coordinated Universal Time',conf:'Automatic',ntp:'time.aja.com',ntp2:'',set:0};
  this.net=[{type:'DHCP',ip:'172.21.24.26',mask:'255.255.255.0',gw:'172.21.24.1',d1:'172.21.24.1',d2:'',sp:'aja7498.local'},{type:'DHCP',ip:'172.21.24.27',mask:'255.255.255.0',gw:'172.21.24.1',d1:'172.21.24.1',d2:'',sp:'aja7498.local'}]}
 src(c,i){this.ch[c].src=i}
 dir(b){return this.eng[b>>1]}
 // channels or groups of a bank: [{c first channel, n number of connectors, b bank}]
 groups(b){const m=this.mode[b],f=b*4;return m=='HD'?[0,1,2,3].map(i=>({c:f+i,n:1,b})):m=='4K'?[{c:f,n:4,b}]:[{c:f,n:2,b},{c:f+2,n:2,b}]}
 all(){return [0,1,2,3].flatMap(b=>this.groups(b))}
 at(c){return this.all().find(g=>c>=g.c&&c<g.c+g.n)}
 no(g){const p=v=>String(v).padStart(2,'0');return g.n==1?p(g.c+1):p(g.c+1)+' - '+p(g.c+g.n)}
 std(g){return (g.n==1?'HD CH ':g.n==4?'4K GRP ':'V+K GRP ')+this.no(g)}
 label(g){return this.ch[g.c].name||this.std(g)}
 up(f,g){return g.n==4?f.replace('1080p','UHDp'):f}
 // what comes in: SDI cable, or NDI source over the media network
 inp(g){if(this.dir(g.b)=='e')return this.io.sdi=='None'?'':this.up(this.io.sdi,g);return this.ch[g.c].src<0||!this.io.m||this.io.ndi=='None'?'':this.up(this.io.ndi,g)}
 // what goes out. NDI to SDI follows table 2 on p. 52
 out(g){const i=this.inp(g),c=this.ch[g.c];if(!c.en||(!i&&!c.tp))return '';if(this.dir(g.b)=='e')return i;if(!i)return '';const r=this.rate[g.b>>1],[,a,f]=i.match(/^(.*p)([\d.]+)$/),I={'23.98':'24','29.97':'30','59.94':'60'},F={'24':'23.98','30':'29.97','60':'59.94'};if(/^(25|50)$/.test(f))return r=='PAL'?i:'';if(r=='PAL')return '';return r=='NTSC Int'?a+(I[f]||f):a+(F[f]||f)}
 bad(g){return this.dir(g.b)=='d'&&!!this.inp(g)&&this.ch[g.c].en&&!this.out(g)}
 sound(g){return !!this.inp(g)&&!this.ch[g.c].mute&&!!this.ch[g.c].en}
 used(i){return this.all().some(g=>this.dir(g.b)=='d'&&this.ch[g.c].src==i)}
 preset(k,n){if(k==3){const v=[0,20,14][n];this.all().forEach(g=>this.ch[g.c].lvl=v);this.ch.forEach(c=>c.lvl=v);return}
  this.eng=[['e','e'],['d','d'],['e','d']][k].slice();this.mode=(k<2?[['HD','HD','HD','HD'],['4K','4K','4K','4K'],['HD','HD','V+K','V+K'],['HD','HD','4K','4K']]:[['HD','HD','HD','HD'],['4K','4K','4K','4K'],['V+K','V+K','V+K','V+K'],['4K','HD','4K','4K']])[n].slice()}
 lights(){return {pow:this.pw?1:0}}
}
