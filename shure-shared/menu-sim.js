// Menu simulator for receivers whose guide lists the menus as text. SET: id -> {n name, p page, what, use, it:[ids] | f:[{l label, o options | min,max,step,u unit, v start, t:1 text}] | info:[lines]}.
// Screens that the guide pictures are drawn by the device (home, special). All others are cards with the words of the guide, marked as such.
class MenuSim{
 constructor(c){Object.assign(this,{on:1,ch:c.multi?0:1,path:[],cur:0,ed:0,old:null,vals:{},ir:0,sch:0,tx:1,scan:0,lvl:0,ev:{},gains:Array(c.n).fill(0),mute:Array(c.n).fill(0),pos:0,flash:0});this.c=c;Object.defineProperty(this,'c',{enumerable:false});
  for(const k in c.SET)(c.SET[k].f||[]).forEach((f,i)=>this.vals[k+i]=f.v??f.o?.[0]??f.min);this.say=c.hello}
 get id(){return this.path[this.path.length-1]}
 get S(){return this.c.SET[this.id]}
 parent(id){for(const k in this.c.SET)if(this.c.SET[k].it?.includes(id))return k}
 chain(id){const p=[];for(let k=id;k;k=this.parent(k))p.unshift(k);return p}
 enter(id){this.path.push(id);this.cur=0;this.ed=0;const s=this.S;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (p. ${[].concat(s.p)[0]})`;this.c.enter?.(this,id)}
 open(go){if(!this.on)this.on=1;this.path=[];this.scan=0;this.ir=0;if(go=='home'){if(this.c.multi)this.ch=0;this.say=this.c.hello;return}if(this.c.go?.(this,go))return;if(!this.c.SET[go])return;if(!this.ch)this.ch=1;const p=this.chain(go);this.path=p.slice(0,-1);this.enter(go)}
 val(i){return this.vals[this.id+i]}
 turn(d){const s=this.S;if(s.it){this.cur=Math.max(0,Math.min(s.it.length-1,this.cur+d));this.say=this.c.SET[s.it[this.cur]].n+': '+this.c.SET[s.it[this.cur]].what;return}
  const F=s.f||[];if(!F.length)return;if(!this.ed){this.cur=Math.max(0,Math.min(F.length-1,this.cur+d));return}
  const f=F[this.cur],k=this.id+this.cur;if(f.o){this.vals[k]=f.o[Math.max(0,Math.min(f.o.length-1,f.o.indexOf(this.vals[k])+d))];if(f.d)this.say=f.d[f.o.indexOf(this.vals[k])]||this.say}else if(f.min!=null)this.vals[k]=Math.max(f.min,Math.min(f.max,+(this.vals[k]+d*(f.step||1)).toFixed(3)));this.c.live?.(this,this.id,this.cur)}
 push(){const s=this.S;if(s.it)return this.enter(s.it[this.cur]);const f=s.f?.[this.cur];if(!f)return;if(f.t){this.say='You choose the letters or digits with the wheel. The practice panel leaves this value as it is.';return}if(this.ed){this.ed=0;this.say='Press ENTER to save, or go to another line.';return}this.ed=1;this.old??={...this.vals};this.say=`Turn the control wheel to change ${f.l||s.n}. ENTER saves, EXIT cancels.`}
 save(){const s=this.S;if(s.it)return this.push();if(!s.f)return;this.ed=0;this.old=null;this.ev['save:'+this.id]=JSON.stringify(s.f.map((_,i)=>this.val(i)));this.say='Saved.';this.c.saved?.(this,this.id)}
 back(){if(this.old){this.vals=this.old;this.old=null;this.ed=0;this.say='Cancelled. The old value is back.';this.c.live?.(this,this.id,this.cur);return}const was=this.path.pop();this.ed=0;this.cur=Math.max(0,this.S?.it?.indexOf(was)??0);this.say=this.S?this.S.n+'.':this.c.home?.(this)||this.c.hello}
 press(a){if(a=='power'){if(this.c.locked?.(this,'power'))return;this.on=this.on?0:1;this.path=[];this.scan=0;this.ir=0;this.old=null;this.ed=0;this.say=this.on?this.c.hello:'The receiver is off.';this.c.boot?.(this);return}
  if(a=='tx'){this.tx=this.tx?0:1;this.say=this.c.txsay(this);return}
  if(!this.on){this.say='The receiver is off. Switch it on first.';return}
  if(this.c.press?.(this,a))return;
  if(a=='exit'){if(this.ir||this.scan){this.ir=0;this.scan=0;this.say=this.S?this.S.n+'.':this.c.home?.(this)||this.c.hello;return}if(this.path.length)return this.back();if(this.c.multi&&this.ch){this.ch=0;this.say=this.c.hello}return}
  if(this.scan||this.ir)return;
  if(!this.path.length)return;if(a=='push')return this.push();if(a=='enter')return this.save();if(a.startsWith('wheel:'))return this.turn(+a.slice(6))}
 // card with the words of the guide, never a copy of a real screen
 card(g,W,H,q){const F=(s,w=600)=>`${w} ${s}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`,bg=q.bg||'#e9ebf6',fg=q.fg||'#1c1a4a',m=W*.035;g.fillStyle=bg;g.fillRect(0,0,W,H);g.textBaseline='middle';g.textAlign='left';
  const T=(t,x,y,s,w,mx)=>{g.font=F(s,w);g.fillText(t,x,y,mx||W-x-m)},u=H/100;g.fillStyle=fg;g.fillRect(0,0,W,u*17);g.fillStyle=bg;T(q.t,m,u*9,u*11);
  const L=q.lines,n=Math.min(L.length,5),o=Math.max(0,Math.min((q.cur||0)-2,L.length-n));L.slice(o,o+n).forEach((l,i)=>{const y=u*(26+i*13),sel=q.sel&&i+o==q.cur;if(sel){g.fillStyle=fg;g.fillRect(m*.5,y-u*6.2,W-m,u*12.4)}g.fillStyle=sel?bg:fg;const [a,b]=[].concat(l);g.font=F(u*9.4);const wb=b!=null?Math.min(W*.6,g.measureText(b).width):0;T(a,m,y+u*.4,u*9.4,600,W-2*m-(wb?wb+m:0));if(b!=null){const x=W-m-wb;if(sel&&q.ed){g.fillStyle=bg;g.fillRect(x-u*2,y-u*5,wb+u*4,u*10);g.fillStyle=fg}g.fillText(b,x,y+u*.4,wb)}});
  g.fillStyle=fg;if(o>0)T('▲',W-m*.9,u*21,u*5);if(o+n<L.length)T('▼',W-m*.9,u*86,u*5);T(q.foot||`Words from the guide, p. ${q.p}. It has no picture of this screen.`,m,u*94,u*6,400)}
 drawMenu(g,W,H){const s=this.S,p=[].concat(s.p)[0],t=s.n;if(s.it)return this.card(g,W,H,{t,p,lines:s.it.map(i=>this.c.SET[i].n),cur:this.cur,sel:1});
  if(s.f)return this.card(g,W,H,{t,p,cur:this.cur,sel:1,ed:this.ed,lines:s.f.map((f,i)=>{const v=this.val(i);return [f.l||t,f.t?f.v||'…':f.min!=null?(f.sg&&v>=0?'+':'')+(f.dp!=null?v.toFixed(f.dp):v)+(f.u?' '+f.u:''):v]})});
  this.card(g,W,H,{t,p,lines:s.info||[]})}
}
