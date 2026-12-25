/* State and lights of the RTS PAM-16. The dot displays come from rts-dkp-8/lcd.js (K12.draw), which must load first.
   state: {id, d:[16 texts], l:[16 light colors or ''], cw text, src 0 SPKR 1 PRGM, vol [2] 0..16, dim 0..1} */
var P16=(()=>{
const NAMES=['DIR1','AUD1','VID1','MNT','TEL1','TEL2','RDL','ADL0','ADL1','DIR2','AUD2','VID2','MNT','CAM1','CAM2','CAM3'],COL={g:'#5dff3a',r:'#ff3a24',y:'#ffe23a'};
return {NAMES,COL,start:id=>({id,d:NAMES.slice(),l:Array(16).fill(''),cw:'--------',src:0,vol:[8,8],dim:1}),
 key:(g,W,H,s,i)=>K12.draw(g,W,H,(s.d||[])[i],4,{dim:s.dim}),win:(g,W,H,s)=>K12.draw(g,W,H,s.cw,8,{dim:s.dim})}})();
