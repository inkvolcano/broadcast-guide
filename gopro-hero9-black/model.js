/* Which camera this is, and its manual. The shared files give the printed pages of the HERO10 manual. This one has the same chapters on
   other pages, so SHEET turns a sheet of that manual into the sheet of this PDF with the same subject. Both hold two printed pages on a sheet. */
const V=9,MAN='https://static.gopro.com/content/dam/help/hero9-black/manuals/HERO9Black_UM_ENG_REVB.pdf';
const SHEET=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,19,20,21,22,23,24,25,26,26,27,28,29,30,31,32,33,33,34,36,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73];
/* printed pages whose subject is on another sheet than the rest of their sheet */
const PAGE={52:25,71:34,72:34,73:35,74:35,77:37,79:38,88:42,125:60,126:60,129:62};
const PG=a=>[...new Set([].concat(a).map(n=>PAGE[n]||SHEET[(n>>1)+1]))],P=(...a)=>PG(a);
/* SH(pages in the HERO10 manual, pages in this manual) for a subject that differs */
const SH=(ten,nine)=>[].concat(nine??ten).map(n=>(n>>1)+1);
