/* Lights of the Zeus and Zeus II, from the manual. p = printed page. */
const ZN={
 start:{n:'Start',p:['22','23'],what:'STATUS is red for a few moments. Then POWER and STATUS are green, and the first two red lights at the bottom come on.',how:'',o:[['Red light 1','The system is OK'],['Red light 2','The audio is OK']]},
 fault:{n:'STATUS light',p:'6',what:'Shows whether the frame works.',how:'',o:[['Green','Normal'],['Red','Fault, or still starting']]},
 az:{n:'AZedit connected',p:'23',what:'The third red light at the bottom is on while the frame talks to the AZedit software.',how:''},
 uio:{n:'UIO-256 or GPIO-16 connected',p:['6','30'],what:'The fourth red light at the bottom is on while the frame talks to this box.',how:''},
 lcp:{n:'LCP-102 connected',p:['6','31'],what:'The fifth red light at the bottom is on while the frame talks to this panel.',how:''},
 kp:{n:'Keypanel lights',p:'24',what:'The top row has a green light for each port. It is on when a keypanel or a TIF is connected and exchanges data.',how:'',w:'If the light of another port comes on, the ID number of the keypanel is not right.'},
 svc:{n:'Other lights at the bottom',p:'6',what:'Lights 6 to 24 in the bottom row are for service only.',how:''}};
const Z2={ps:{n:'Power supply lights',p:'1 of the Zeus II sheet',what:'PS1 and PS2 show the state of the two power supplies. Each supply has its own power cord.',how:''}};
const ZEUS_START={top:Array(24).fill(0),bot:Array.from({length:24},(_,i)=>+(i<2))};
const Z_TABS=two=>[['Frame','Lights that tell you how the frame is doing.','22',two?['start','fault','ps','svc']:['start','fault','svc']],['Connections','Lights that show what is connected.',['23','24'],['kp','az','uio','lcp']]].map(([n,what,p,l])=>({n,what,p,items:l.map(i=>{const q=ZN[i]||Z2[i];return {n:q.n,what:q.what,opts:q.o&&q.o.map(o=>o.join(' = ')).join('; '),warn:q.w,p:q.p,go:i}})}));
const ZMAN='https://products.rtsintercoms.com/download/98394',ZDIF='https://products.rtsintercoms.com/download/98395',ZP=n=>String(n).endsWith('sheet')?ZDIF+'#page='+parseInt(n):ZMAN+'#page='+(+n+2);
