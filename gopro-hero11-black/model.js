/* Which camera this is, and its manual. P(n) turns printed page numbers into sheets of the PDF, which holds two printed pages on a sheet. */
const V=11,MAN='https://www.lensrentals.com/product-assets/a973267e-9c3a-4546-b02c-c863beb4deda/HERO11Black_UM_en-US_REVA.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))],P=(...a)=>PG(a);
