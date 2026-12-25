/* Menu of the RTS PAM-16, user instructions 9350-7771-000 Rev E. p = printed page, + 2 = page of the PDF. */
const P16M=(()=>{
const k=(n,p,w,a)=>({n,p,w,k:a}),a=(n,p,w,go,e)=>({n,p,w,do:go,...e});
const HOW=' Hold SELECT and tap a key to put the name on that key.',L=[['PL',16,'The list of party lines.'],['P-P',16,'The list of ports, point-to-point.'],['IFB',17,'The list of IFBs.'],['IFSL',18,'The list of IFB special lists.'],['ISO',19,'The list of camera ISOs.'],['RLY',19,'The list of relays, for relay outputs on a UIO-256, a GPIO-16 or the frame.'],['SPCL',20,'The list of special lists.'],['UPL',21,'The list of UPL resources.'],['ICOM',16,'Goes to the lists of another intercom system. Only there when systems are linked (trunking).']];
return {n:'',k:[
 {n:'----',p:13,w:'Clears the call waiting window. This is what the window shows by itself.',do:'none'},
 k('DISPLAY',14,'Shows information about the panel on the displays.',[
  a('KEY ICOM',14,'Shows above each key to which intercom system it belongs. With one system you see LOCL, for local.','icom'),
  a('KEY TYPE',14,'Shows above each key what kind it is: PL party line, IFB, IFB SL special list of IFBs, ISO camera ISO, P-P point-to-point, RLY relay, SPCL special list, UPL.','type'),
  a('PORT NUM',15,'Shows the number of the intercom port that the panel is connected to. It is wrong when the address is wrong.','port'),
  a('VERSION',15,'Shows the software version of the panel. AZedit can put in a new version.','ver')]),
 k('KEY ASGN',15,'Puts names on the keys. The intercom system keeps them. The administrator can block changes.',[
  a('COPY',15,'Copies the name of one key to other keys. TAP ORIG asks for the first key, TAP DEST for the others.','copy'),
  a('CLEAR',15,'Takes the name off the keys that you tap.','clear'),
  k('LISTS',16,'All names in the intercom system, by kind.',L.map(([n,p,w])=>a(n,p,w+(n=='ICOM'?'':HOW),'list',{kind:n})))]),
 a('LEVEL',21,'Changes how loud you hear one key. Hold the key and turn SELECT, from \u221299 dB to +6 dB. N/A means that this key has no level to set.','level'),
 ...[1,2,3,4].map(i=>a('PAGE '+i,22,'Puts page '+i+' of the names on the panel, or on an expansion panel. Tap SELECT, then any key on that panel.','page',{pg:i})),
 k('SERVICE',22,'Settings of the panel itself. (SERV) in the window means that it is locked with a code.',[
  a('DIMMER',23,'Brightness of the displays. Turn SELECT and see the result in the window, then tap for all displays.','dim'),
  a('LOCK',23,'Locks the SERVICE menu with a code of four key taps. All displays show stars for a moment, then the panel restarts.','lock'),
  a('MOD ASGN',23,'Gives each group of four keys its module number. Needed after a repair, or when the window shows MD1 at the start.','mod'),
  k('MODE',27,'How the keys work together.',[
   a('MANY',27,'Several keys can be on. While you hold a key for 2 to 3 seconds, the others go off. They come back when you let go.','mode',{v:0}),
   a('MONITOR',27,'Lets you listen to a crosspoint while its key is active. The manual says no more about it.','mode',{v:1}),
   a('ONE',27,'One key is on at a time. A tap on another key switches the first off. A key that you hold for 2 to 3 seconds stays on until you tap it again.','mode',{v:2})]),
  a('RESET',27,'Puts the SERVICE settings back, except MOD ASGN, and the volume to the lowest. The names on the keys stay. Then you must set the address again.','reset'),
  k('SET ADDR',27,'The address of the panel, 1 to 10. It follows from the number of the port, table 1 in the manual.',Array.from({length:10},(_,i)=>a('ADDR '+(i+1),i<10?28:28,'Tap to save address '+(i+1)+'. All displays show stars, then dashes and the names.','addr',{v:i+1}))),
  a('TEST PNL',28,'Tests displays, lights, keys and knobs.','test')])]}})();
function P16_TABS(){const top=P16M.k.filter(n=>n.k),o=n=>n.k?n.k.map(c=>c.n).join(', ').replace(/ADDR 1,.*/,'ADDR 1 to ADDR 10'):'',it=(n,at,go)=>({n:n.n,what:n.w,opts:o(n),at,p:n.p,go});
 return [{n:'Main list',what:'Turn SELECT to go through this list.',p:13,items:P16M.k.map(n=>({...it(n,'',n.n),opts:''}))},...top.map(t=>({n:t.n,what:t.w,p:t.p,items:t.k.map(c=>it(c,t.n,t.n+'|'+c.n))}))]}
if(typeof module!='undefined')module.exports={P16M,P16_TABS};
