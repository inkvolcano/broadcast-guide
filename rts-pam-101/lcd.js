/* State of the RTS PAM-101, PAM-100 and PAM-102. The dot displays come from rts-dkp-8/lcd.js (K12.draw), which must load first.
   state: {id, p:[A, B]} with A and B = {d:[8 texts], g:[8 green], r:[8 red], xfr, dim, kn:[8 angles], ma, aa} */
var P01=(()=>{const COL={g:'#5dff3a',r:'#ff3a24'},half=()=>({d:Array(8).fill('----'),g:Array(8).fill(0),r:Array(8).fill(0),xfr:0,dim:1,kn:Array(8).fill(0),ma:0,aa:0});
return {COL,start:id=>({id,p:[half(),half()]}),key:(g,W,H,s,h,i)=>K12.draw(g,W,H,s.p[h].d[i],4,{dim:s.p[h].dim})}})();
