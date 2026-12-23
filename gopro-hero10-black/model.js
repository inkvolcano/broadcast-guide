/* Which camera this is, and its manual. P(n) turns printed page numbers into sheets of the PDF, which holds two printed pages on a sheet. */
const V=10,MAN='https://static.gopro.com/content/dam/help/hero10-black/manuals/HERO10Black_UM_ENG_REVB.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))],P=(...a)=>PG(a),SH=(ten,nine)=>[].concat(ten).map(n=>(n>>1)+1);
